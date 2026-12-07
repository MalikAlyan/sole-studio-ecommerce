const fs = require('fs');
const path = require('path');

// On Vercel the deployed code is read-only, so the bundled JSON data is copied
// to the writable /tmp folder on first use. Demo data resets on each cold start.
const SEED_DIR = path.join(__dirname, '..', 'data');
const DATA_DIR = process.env.VERCEL ? path.join('/tmp', 'sole-studio-data') : SEED_DIR;
if (process.env.VERCEL && !fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  if (fs.existsSync(SEED_DIR)) {
    for (const f of fs.readdirSync(SEED_DIR)) {
      if (f.endsWith('.json')) fs.copyFileSync(path.join(SEED_DIR, f), path.join(DATA_DIR, f));
    }
  }
}

function filePath(name) {
  return path.join(DATA_DIR, `${name}.json`);
}

function readData(name) {
  const file = filePath(name);
  if (!fs.existsSync(file)) return [];
  const raw = fs.readFileSync(file, 'utf-8');
  return raw ? JSON.parse(raw) : [];
}

function writeData(name, data) {
  const file = filePath(name);
  fs.writeFileSync(file, JSON.stringify(data, null, 2), 'utf-8');
}

function nextId(collection) {
  return collection.reduce((max, item) => Math.max(max, item.id || 0), 0) + 1;
}

module.exports = { readData, writeData, nextId };
