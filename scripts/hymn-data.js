// Loads src/data/seedData.js from plain Node: require('…') calls become paths.
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.join(__dirname, '..');
const DATA_DIR = path.join(ROOT, 'src/data');

function loadSeedData() {
  const source = fs
    .readFileSync(path.join(DATA_DIR, 'seedData.js'), 'utf8')
    .replace('export const seedData', 'module.exports');
  const sandbox = {
    module: {},
    require: (file) => path.join(DATA_DIR, file),
  };
  vm.runInNewContext(source, sandbox, { filename: 'seedData.js' });
  return sandbox.module.exports;
}

module.exports = { ROOT, DATA_DIR, loadSeedData };
