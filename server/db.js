const fs = require('fs');
const path = require('path');

const dataDir = path.join(__dirname, 'data');
const dbFile = path.join(dataDir, 'students.json');

function ensureDB() {
  if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });
  if (!fs.existsSync(dbFile)) fs.writeFileSync(dbFile, JSON.stringify([]), 'utf8');
}

function readDB() {
  ensureDB();
  try {
    const raw = fs.readFileSync(dbFile, 'utf8');
    return JSON.parse(raw || '[]');
  } catch (err) {
    console.error('Failed to read DB', err);
    return [];
  }
}

function writeDB(data) {
  ensureDB();
  fs.writeFileSync(dbFile, JSON.stringify(data, null, 2), 'utf8');
}

module.exports = { readDB, writeDB };
