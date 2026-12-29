/**
 * Verifies that no translation value contains an unescaped "@".
 *
 * vue-i18n parses "@" as the start of a linked message (e.g. "@:key"), so a
 * literal "@" must be written as the literal interpolation {'@'}.
 * A backslash escape such as "\@" does NOT work.
 */

const { describe, test } = require('node:test');
const assert = require('node:assert/strict');
const { getLocales, getYamlFiles, loadYaml } = require('./utils/locales.cjs');

const ESCAPED_AT = /\{'@'\}/g;

function findUnescapedAt(obj, prefix = '') {
  if (typeof obj === 'string') {
    return obj.replace(ESCAPED_AT, '').includes('@') ? [`${prefix}: ${JSON.stringify(obj)}`] : [];
  }
  if (obj === null || typeof obj !== 'object') return [];
  return Object.entries(obj).flatMap(([k, v]) => findUnescapedAt(v, prefix ? `${prefix}.${k}` : k));
}

describe('Locale special characters', () => {
  for (const locale of getLocales()) {
    describe(locale, () => {
      for (const file of getYamlFiles(locale)) {
        test(`${file} has no unescaped @`, () => {
          const offenders = findUnescapedAt(loadYaml(locale, file));
          assert.ok(
            offenders.length === 0,
            `${locale}/${file} has an unescaped "@". Write it as {'@'} ` +
            `(in a single-quoted YAML string: {''@''}):\n  ${offenders.join('\n  ')}`
          );
        });
      }
    });
  }
});
