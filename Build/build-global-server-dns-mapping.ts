import { appendArrayInPlace } from 'foxts/append-array-in-place';
import { GLOBAL } from '../Source/non_ip/global';
import { createGetDnsMappingRule } from './lib/dns-mapping';
import { SOURCE_DIR } from './constants/dir';
import { task } from './trace';
import path from 'node:path';
import { readFileIntoProcessedArray } from './lib/fetch-text-by-line';
import { SHARED_DESCRIPTION } from './constants/description';
import { DomainsetOutput } from './lib/rules/domainset';
import { readRuleSource } from './lib/read-rule-source';
import { settleBuildWork } from './lib/build-output';
import { RulesetOutput } from './lib/rules/ruleset';

async function getGlobalRuleset() {
  const globals = await readFileIntoProcessedArray(path.join(SOURCE_DIR, 'non_ip/global.conf'));
  const getDnsMappingRuleWithWildcard = createGetDnsMappingRule(true);

  [GLOBAL].forEach((item) => {
    Object.values(item).forEach(({ domains }) => {
      appendArrayInPlace(globals, domains.flatMap(getDnsMappingRuleWithWildcard));
    });
  });

  return [globals] as const;
}

export const buildGlobalRuleset = task(require.main === module, __filename)(async (span) => {
  const [globals] = await getGlobalRuleset();
  // Leave the standalone global subscription intact. Complete profiles need
  // separate positions for named services and catch-all country/TLD suffixes.
  const source = await readRuleSource(path.join(SOURCE_DIR, 'domainset/global.conf'));
  if (!source) throw new Error('Missing international domains in Source/domainset/global.conf');
  const services: string[] = [];
  const tlds: string[] = [];
  for (let i = 0, len = source.lines.length; i < len; i++) {
    const entry = source.lines[i];
    if (entry[0] === '.' && !entry.includes('.', 1)) tlds.push(entry);
    else services.push(entry);
  }
  const view = (id: string, domains: string[]) => new DomainsetOutput(span, id)
    .withTitle(`RuleMesh Ruleset - ${id}`)
    .appendDescription(SHARED_DESCRIPTION, '', ...source.descriptions)
    .addFromDomainset(domains)
    .write();
  return settleBuildWork([
    view('global-services', services),
    view('global-tld', tlds),
    new RulesetOutput(span, 'global', 'non_ip')
      .withTitle('Sukka\'s Ruleset - General Global Services')
      .appendDescription(
        SHARED_DESCRIPTION,
        '',
        'This file contains rules for services that are NOT available inside the Mainland China.'
      )
      .addFromRuleset(globals)
      .write()
  ]);
});
