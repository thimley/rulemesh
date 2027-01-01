import path from 'node:path';
import { HostnameTrie } from 'hntrie';
import { MARKER_DOMAIN } from '../../constants/description';
import { PUBLIC_DIR } from '../../constants/dir';
import { readRuleSource } from '../read-rule-source';
import { domainWildcardToRegex } from '../writing-strategy/singbox';
import { clientReferences } from './configuration';

// The merged writer has already pruned CN children covered by a parent.
// match() checks an ancestor, find() catches the opposite containment.
export function domesticConflicts(china: HostnameTrie<string>, rules: string[]) {
  const overlaps = new Set<string>();
  const probes: Array<[string, RegExp]> = [];
  for (let i = 0, len = rules.length; i < len; i++) {
    const line = rules[i];
    const [type, value] = line.split(',', 2);
    if (type === 'DOMAIN-KEYWORD' || type === 'DOMAIN-WILDCARD') {
      probes.push([line, new RegExp(type === 'DOMAIN-KEYWORD' ? RegExp.escape(value) : domainWildcardToRegex(value), 'i')]);
      continue;
    }
    if (type !== 'DOMAIN' && type !== 'DOMAIN-SUFFIX') continue;
    if (value === MARKER_DOMAIN) continue;
    const parent = china.match(value);
    if (parent) overlaps.add(`${parent}\t${line}`);
    if (type === 'DOMAIN-SUFFIX') {
      const children = china.find(value);
      for (let j = 0, count = children.length; j < count; j++) overlaps.add(`${children[j]}\t${line}`);
    }
  }
  // For patterns report concrete root witnesses only, not hypothetical subdomains.
  if (probes.length) {
    const anyProbe = new RegExp(probes.map(([, pattern]) => pattern.source).join('|'), 'i');
    china.dump((host, _suffix, entry) => {
      if (!anyProbe.test(host)) return;
      for (let i = 0, len = probes.length; i < len; i++) {
        const [rule, pattern] = probes[i];
        if (pattern.test(host)) overlaps.add(`${entry}\t${rule}`);
      }
    });
  }
  return overlaps;
}

export async function domesticReview(root = PUBLIC_DIR) {
  const references = (await clientReferences('shadowrocket', true, undefined, root)).filter(ref => ref.partition !== 'ip');
  const index = references.findIndex(ref => ref.partition === 'domainset' && ref.id === 'china');
  if (index < 0 || references.slice(index).some(ref => ref.policy !== 'china' && ref.id !== 'global-tld')) throw new Error('Broad CN set must follow all protected domain policies');
  const source = await readRuleSource(path.join(root, references[index].path));
  if (!source) throw new Error('Missing generated CN domain set');
  const china = new HostnameTrie<string>();
  for (let i = 0, len = source.lines.length; i < len; i++) {
    const line = source.lines[i];
    const [type, host] = line.split(',', 2);
    if (host === MARKER_DOMAIN) continue;
    if (type !== 'DOMAIN' && type !== 'DOMAIN-SUFFIX') throw new Error(`Unexpected CN condition: ${line}`);
    const entry = type === 'DOMAIN' ? host : '.' + host;
    china.add(entry, entry);
  }
  if (!china.size) throw new Error('Empty generated CN domain set');
  const report = ['policy\tresource\tchina\tother-rule\tpriority'];
  for (let i = 0, len = references.length; i < len; i++) {
    const ref = references[i];
    if (ref.policy === 'china') continue;
    // eslint-disable-next-line no-await-in-loop -- release large reject files before reading the next set
    const rules = await readRuleSource(path.join(root, ref.path));
    if (!rules) throw new Error(`Cannot review generated rules: ${ref.path}`);
    const conflicts = [...domesticConflicts(china, rules.lines)].sort();
    for (let j = 0, count = conflicts.length; j < count; j++) report.push(`${ref.policy}\t${ref.partition}/${ref.id}\t${conflicts[j]}\t${i < index ? 'other' : 'china'}`);
  }
  return report;
}
