const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const StellarSdk = require('@stellar/stellar-sdk');

const app = express();
app.use(cors());
app.use(express.json());

const DB_FILE = path.join(__dirname, 'directory.json');
const DEFAULT_DIR = {
  'alice*example.local': {
    account_id: 'GAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAWHF',
    memo_type: 'text',
    memo: 'alice'
  }
};

function loadDir() {
  if (!fs.existsSync(DB_FILE)) {
    fs.writeFileSync(DB_FILE, JSON.stringify(DEFAULT_DIR, null, 2));
    return { ...DEFAULT_DIR };
  }
  try { return JSON.parse(fs.readFileSync(DB_FILE, 'utf8')); } catch { return { ...DEFAULT_DIR }; }
}
function saveDir(dir) {
  fs.writeFileSync(DB_FILE, JSON.stringify(dir, null, 2));
}

app.get('/federation', (req, res) => {
  const { q, type } = req.query;
  if (!q || !type) return res.status(400).json({ detail: 'q and type parameters are required' });

  const dir = loadDir();
  if (type === 'name') {
    const key = String(q).toLowerCase();
    const entry = dir[key];
    if (!entry) return res.status(404).json({ detail: 'Address not found' });
    return res.json({ stellar_address: key, ...entry });
  }

  if (type === 'id') {
    const match = Object.entries(dir).find(([, v]) => v.account_id === String(q));
    if (!match) return res.status(404).json({ detail: 'Account ID not found' });
    return res.json({ stellar_address: match[0], ...match[1] });
  }

  return res.status(400).json({ detail: 'Unsupported type (use name or id)' });
});

app.get('/.well-known/stellar.toml', (req, res) => {
  const host = req.get('host') || 'localhost:3110';
  const toml = `NETWORK_PASSPHRASE="${StellarSdk.Networks.TESTNET}"
FEDERATION_SERVER="http://${host}/federation"
`;
  res.type('text/plain').send(toml);
});

app.post('/api/register', (req, res) => {
  const { stellar_address, account_id, memo_type, memo } = req.body || {};
  if (!stellar_address || !String(stellar_address).includes('*')) {
    return res.status(400).json({ detail: 'stellar_address must be in name*domain format' });
  }
  if (!account_id || !StellarSdk.StrKey.isValidEd25519PublicKey(String(account_id))) {
    return res.status(400).json({ detail: 'Invalid Stellar account_id' });
  }

  const key = String(stellar_address).toLowerCase();
  const dir = loadDir();
  if (dir[key]) return res.status(409).json({ detail: 'Address already registered' });

  dir[key] = { account_id, ...(memo ? { memo_type: memo_type || 'text', memo: String(memo) } : {}) };
  saveDir(dir);
  res.status(201).json({ stellar_address: key, ...dir[key] });
});

app.listen(3110, () => console.log('SEP-2 Federation Server running on http://localhost:3110'));
