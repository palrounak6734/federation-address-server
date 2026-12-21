const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());

const directory = {
  'alice*example.local': {
    account_id: 'GAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAWHF',
    memo_type: 'text',
    memo: 'alice'
  }
};

// SEP-0002 endpoint
app.get('/federation', (req, res) => {
  const { q, type } = req.query;
  if (!q || !type) return res.status(400).json({ detail: 'q and type parameters are required' });

  if (type === 'name') {
    const entry = directory[String(q).toLowerCase()];
    if (!entry) return res.status(404).json({ detail: 'Address not found' });
    return res.json({ stellar_address: q, ...entry });
  }

  if (type === 'id') {
    // TODO(1): Implement reverse lookup (account_id -> stellar_address)
    return res.status(501).json({ detail: 'Reverse lookup (type=id) not implemented' });
  }

  // TODO(2): Support type=txid or forward queries as described in SEP-0002
  return res.status(400).json({ detail: 'Unsupported type' });
});

app.get('/.well-known/stellar.toml', (req, res) => {
  // TODO(3): Serve valid TOML including FEDERATION_SERVER URL and NETWORK_PASSPHRASE
  res.type('text/plain').send('# TODO: Add FEDERATION_SERVER URL here\n');
});

// TODO(4): Add POST /api/register endpoint (with validation) to add new names dynamically
app.listen(3110, () => console.log('SEP-2 Federation Server running on http://localhost:3110'));
