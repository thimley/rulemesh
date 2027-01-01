import path from 'node:path';
import { isIP } from 'node:net';
import { SHARED_DESCRIPTION } from './constants/description';
import { SOURCE_DIR } from './constants/dir';
import { $$fetch } from './lib/fetch-retry';
import { readFileIntoProcessedArray } from './lib/fetch-text-by-line';
import { RulesetOutput } from './lib/rules/ruleset';
import { SpanCategory, task } from './trace';
import { settleBuildWork } from './lib/build-output';

const CIDR = /^([^/]+)\/(\d{1,3})$/;
const OPENAI_VOICE_IP_URL = 'https://openai.com/chatgpt-voice.json';

function parseOpenAIVoiceJSON(data: unknown) {
  if (
    data === null
    || typeof data !== 'object'
    || !('prefixes' in data)
    || !Array.isArray(data.prefixes)
  ) {
    throw new TypeError('Invalid OpenAI Voice IP list: missing prefixes array');
  }

  if (!('creationTime' in data) || typeof data.creationTime !== 'string') {
    throw new TypeError('Invalid OpenAI Voice IP list: missing creationTime');
  }

  const lastUpdated = new Date(data.creationTime);
  if (Number.isNaN(lastUpdated.getTime())) {
    throw new TypeError('Invalid OpenAI Voice IP list: invalid creationTime');
  }

  const cidr4 = new Set<string>();
  const cidr6 = new Set<string>();

  for (let i = 0, len = data.prefixes.length; i < len; i++) {
    const entry = data.prefixes[i];
    if (typeof entry !== 'object' || entry == null) {
      throw new TypeError(`Invalid OpenAI Voice IP list entry at prefixes[${i}]`);
    }

    const fields = Object.entries(entry);
    if (!fields.length) throw new TypeError(`Empty OpenAI Voice prefixes[${i}]`);
    for (let j = 0, count = fields.length; j < count; j++) {
      const [key, value] = fields[j];
      const version = key === 'ipv4Prefix' ? 4 : (key === 'ipv6Prefix' ? 6 : 0);
      const match = typeof value === 'string' && CIDR.exec(value);
      if (!version || !match || isIP(match[1]) !== version || Number(match[2]) < 1 || Number(match[2]) > (version === 4 ? 32 : 128)) {
        throw new TypeError(`Invalid OpenAI Voice prefixes[${i}].${key} from ${OPENAI_VOICE_IP_URL}`);
      }
      (version === 4 ? cidr4 : cidr6).add(match[0]);
    }
  }
  if (!cidr4.size && !cidr6.size) throw new Error(`Empty OpenAI Voice feed: ${OPENAI_VOICE_IP_URL}`);

  return {
    cidr4: Array.from(cidr4),
    cidr6: Array.from(cidr6),
    lastUpdated
  };
}

export const buildAICIDR = task(require.main === module, __filename)(async (span) => {
  const [localRules, { cidr4, cidr6, lastUpdated }] = await settleBuildWork([
    readFileIntoProcessedArray(path.join(SOURCE_DIR, 'ip/ai.conf')),
    span.traceChildAsync('get OpenAI Voice IP ranges', async () => {
      const response = await $$fetch(OPENAI_VOICE_IP_URL);
      return parseOpenAIVoiceJSON(await response.json());
    }, SpanCategory.Network)
  ]);

  // Keep the inherited aggregate subscription intact. The dedicated OpenAI
  // policy must see the same addresses first, including newly added relays.
  const voice = (id: string) => new RulesetOutput(span, id, 'ip')
    .appendDataSource(`${OPENAI_VOICE_IP_URL} (last updated: ${lastUpdated.toISOString()})`)
    .bulkAddCIDR4NoResolve(cidr4)
    .bulkAddCIDR6NoResolve(cidr6);

  return settleBuildWork([
    voice('openai.no-resolve')
      .withTitle('RuleMesh Ruleset - ChatGPT Voice')
      .appendDescription(SHARED_DESCRIPTION, '', 'OpenAI Voice destination prefixes. Matches existing IPs only, without a port restriction.')
      .write(),
    voice('ai')
      .withTitle('Sukka\'s Ruleset - AI IP CIDR')
      .appendDescription(SHARED_DESCRIPTION, '', 'This file contains IP ranges used by AI services, including ChatGPT Voice.')
      .addFromRuleset(localRules)
      .write()
  ]);
});
