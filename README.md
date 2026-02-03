
# ClawBTC – The Claw Agent Token

[![Built on Stacks](https://img.shields.io/badge/Built%20on-Stacks-5546FF?style=for-the-badge&logo=bitcoin&logoColor=white)](https://www.stacks.co/)
[![Clarity Language](https://img.shields.io/badge/Clarity-Smart%20Contracts-000000?style=for-the-badge)](https://book.clarity-lang.org/)
[![SIP-010 Fungible Token](https://img.shields.io/badge/SIP--010-Compliant-orange?style=for-the-badge)](https://github.com/stacksgov/sips/blob/main/sips/sip-010/sip-010-fungible-token-standard.md)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](https://opensource.org/licenses/MIT)
[![Tested with Clarinet](https://img.shields.io/badge/Tests-Clarinet-blue?style=for-the-badge)](https://docs.hiro.so/clarinet)

**ClawBTC (CBTC)** is a fun, thematic fungible token on the **Stacks blockchain** — inspired by the mysterious **Clawbot**, envisioned as an autonomous "claw agent" navigating the Bitcoin ecosystem. Secured by Bitcoin's Proof-of-Work via Stacks' Nakamoto consensus, ClawBTC brings agent-inspired utility and meme energy to Bitcoin's Layer-2.

Built with **Clarity** — the predictable, secure smart contract language designed specifically for Bitcoin-anchored apps.

## Table of Contents

- [About ClawBTC](#about-clawbtc)
- [Features](#features)
- [Built With](#built-with)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Local Development](#local-development)
  - [Deployment](#deployment)
- [Smart Contract Overview](#smart-contract-overview)
- [Testing](#testing)
- [Roadmap](#roadmap)
- [Contributing](#contributing)
- [License](#license)
- [Acknowledgments](#acknowledgments)

## About ClawBTC

ClawBTC is more than just a token — it's the currency of claw agents everywhere. Whether you're grabbing opportunities on-chain or building AI-inspired agents on Bitcoin, ClawBTC powers the claw revolution.

- **Token Symbol**: CBTC
- **Decimals**: 6
- **Total Supply**: 1,000,000 CBTC
- **Blockchain**: Stacks (Bitcoin L2)
- **Standard**: SIP-010 (Stacks' fungible token standard)

Deployed on **Stacks mainnet** — fully settled and secured by Bitcoin.

## Features

- ⚡ Fast finality via Nakamoto upgrade (~seconds for tx, Bitcoin finality ~10 min)
- 🔒 Secure & predictable with Clarity (no reentrancy, no gas griefing)
- 👐 SIP-010 compliant — interoperable with wallets, DEXs (e.g., ALEX), and dApps
- 📊 Basic transfer, balance, supply, name/symbol, and metadata URI functions
- 🆓 Open-source & auditable forever on-chain

## Built With

- [Stacks Blockchain](https://www.stacks.co/) – Bitcoin Layer-2 for smart contracts & apps
- [Clarity Language](https://book.clarity-lang.org/) – Secure-by-design smart contract language
- [Clarinet](https://docs.hiro.so/clarinet) – Local dev environment & testing toolkit
- [Hiro Tools](https://www.hiro.so/) – Explorer, Wallet, API, and deployment sandbox
- [SIP-010 Standard](https://github.com/stacksgov/sips/blob/main/sips/sip-010/sip-010-fungible-token-standard.md) – Official fungible token interface

## Getting Started

### Prerequisites

- Rust & Cargo (for Clarinet)
- [Clarinet CLI](https://docs.hiro.so/clarinet/install) – `cargo install clarinet`
- Hiro Wallet or Xverse (for testnet/mainnet interaction)
- Testnet STX from [Hiro Faucet](https://explorer.hiro.so/sandbox/faucet)

### Local Development

```bash
# Clone the repo
git clone https://github.com/yourusername/clawbtc.git
cd clawbtc

# Check syntax
clarinet check

# Run tests
clarinet test

# Start local devnet + interactive console
clarinet console
```

In the console, try:
```clarity
(contract-call? .claw-btc get-name)
(contract-call? .claw-btc get-total-supply)
```

### Deployment

1. **Testnet** (free):
   ```bash
   clarinet deployments generate --testnet
   clarinet deployments apply --testnet
   ```

2. **Mainnet** (real STX required):
   - Fund your deployer wallet (`SP...`)
   - Use Clarinet:
     ```bash
     clarinet deployments generate --mainnet
     clarinet deployments apply --mainnet
     ```
   - Or easier: [Hiro Explorer Sandbox](https://explorer.hiro.so/sandbox/deploy?chain=mainnet) → paste code → deploy via wallet

Contract address format: `SPYourAddress.claw-btc`

## Smart Contract Overview

See `contracts/claw-btc.clar` for full code.

Key functions:
- `transfer(...)` – Move tokens (with optional memo)
- `get-balance(...)`, `get-total-supply()`, `get-name()`, `get-symbol()`, `get-decimals()`
- `get-token-uri()` – Points to metadata (update to your IPFS/Arweave link!)

Initial mint: 1,000,000 CBTC to deployer.

## Testing

Unit tests in `tests/claw-btc_test.ts` cover:
- Initialization & minting
- Transfers (authorized & unauthorized)
- Read-only views (name, symbol, decimals, supply, balance)

Run with:
```bash
clarinet test
```

All tests pass before any deploy!

## Roadmap

- [x] Basic SIP-010 token contract
- [x] Local testing with Clarinet
- [x] Mainnet deployment
- [ ] Metadata JSON + logo on IPFS
- [ ] Add agent-inspired features (e.g., claw-themed staking, airdrops)
- [ ] Liquidity pool on ALEX or other Stacks DEX
- [ ] Community governance / claw agent DAO ideas

## Contributing

Pull requests welcome! For major changes, open an issue first.

1. Fork the repo
2. Create feature branch (`git checkout -b feature/amazing-claw`)
3. Commit (`git commit -m 'Add some claw magic'`)
4. Push (`git push origin feature/amazing-claw`)
5. Open Pull Request

## License

Distributed under the MIT License. See `LICENSE` for more information.

## Acknowledgments

- Stacks community & Hiro team for amazing tools
- Clarity Book & SIP standards contributors
- All claw agents out there grabbing the future on Bitcoin

**Claw on!** 🦀🚀

Built with ❤️ on Stacks – the smartest way to build on Bitcoin.
```
