/**
 * Shared helpers for reading the locale YAML files in tests.
 */

const fs = require('fs');
const path = require('path');
const yaml = require('js-yaml');

const LOCALES_DIR = path.join(__dirname, '..', '..', 'locales');
const REFERENCE_LOCALE = 'en';

function getLocales() {
  return fs.readdirSync(LOCALES_DIR).filter(
    f => fs.statSync(path.join(LOCALES_DIR, f)).isDirectory()
  );
}

function getYamlFiles(locale) {
  return fs.readdirSync(path.join(LOCALES_DIR, locale))
    .filter(f => f.endsWith('.yaml'))
    .sort();
}

function loadYaml(locale, file) {
  return yaml.load(fs.readFileSync(path.join(LOCALES_DIR, locale, file), 'utf8'));
}

module.exports = { LOCALES_DIR, REFERENCE_LOCALE, getLocales, getYamlFiles, loadYaml };
