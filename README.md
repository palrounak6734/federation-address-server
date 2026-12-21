# Federation Address Server (SEP-0002)

A **SEP-0002 Stellar Federation Server** mapping human-readable addresses (such as `alice*example.local`) to Stellar public keys and optional memos. Supports forward and reverse lookups, serves `/.well-known/stellar.toml`, provides dynamic registration, and persists entries to JSON.

## Features
- Forward lookup (`type=name`) and reverse lookup (`type=id`) on `GET /federation`
- Serves a valid `/.well-known/stellar.toml` with `NETWORK_PASSPHRASE` and `FEDERATION_SERVER`
- Dynamic address registration via `POST /api/register` with format and Ed25519 key validation plus duplicate detection
- Persists registered records in `directory.json`

## Project Structure
- `server.js` — Express SEP-0002 server and JSON directory storage
- `package.json` — Project dependencies and scripts

## Setup & Run
```bash
npm install
npm start
```
Server listens on `http://localhost:3110`.

## API Endpoints
- `GET /federation?q=alice*example.local&type=name` — Forward lookup
- `GET /federation?q=G...&type=id` — Reverse lookup
- `GET /.well-known/stellar.toml` — Stellar TOML discovery file
- `POST /api/register` — Body: `{ "stellar_address": "bob*example.local", "account_id": "G...", "memo_type": "text", "memo": "bob" }`

## Network
- **Passphrase:** `Test SDF Network ; September 2015`
