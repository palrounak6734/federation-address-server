# 10. Federation Address Server (SEP-0002)

> **Status:** Incomplete / Starter Project (Intentional TODOs for developers to complete)  
> **Network:** Stellar Testnet (`https://horizon-testnet.stellar.org`)  
> **Faucet:** `https://friendbot.stellar.org?addr=<PUBLIC_KEY>`

## Overview
Minimal Stellar Federation server mapping human-readable addresses like `alice*example.local` to Stellar public keys.

## Project Structure
- `server.js`
- `package.json`

## Setup & Run
```bash
npm install
npm start
```

## Incomplete Parts / Known Issues (Developer Tasks)
Please inspect the codebase and resolve the following items to complete this project:

1. **Implement reverse lookup (`type=id`)** — `server.js`
   - Find a directory record matching `account_id === q` and return `stellar_address`.
2. **Complete `/.well-known/stellar.toml`** — `server.js`
   - Return valid TOML containing `FEDERATION_SERVER` and Testnet `NETWORK_PASSPHRASE`.
3. **Add dynamic registration API** — `server.js`
   - Create `POST /api/register` with Stellar key validation and duplicate-name rejection.
4. **Persist directory to JSON/SQLite** — `server.js`
   - Replace the hardcoded in-memory `directory` object.

## Optional Stretch Goals
- Add basic UI to search and register federation addresses
