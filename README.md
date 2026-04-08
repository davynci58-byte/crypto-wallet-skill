# Crypto Wallet CLI

Multi-chain crypto wallet management for AI agents. Create, import, and manage wallets across Ethereum, Solana, Polygon, Arbitrum, and Base.

## Features

- ✅ Create new wallets with BIP-39 mnemonics
- ✅ Import existing wallets from mnemonics
- ✅ Multi-chain support (Ethereum, Solana, Polygon, Arbitrum, Base)
- ✅ Encrypted storage (AES-256-GCM)
- ✅ Password protection
- ✅ Self-custodial - keys never leave your machine
- ✅ No telemetry or data collection

## Installation

```bash
# Clone the repository
git clone https://github.com/your-username/crypto-wallet-skill.git
cd crypto-wallet-skill

# Install dependencies
npm install

# Make the CLI executable
chmod +x scripts/wallet.js

# Add to PATH (optional)
export PATH="$PWD/scripts:$PATH"
```

## Quick Start

### Create a New Wallet

```bash
crypto-wallet create --name my-wallet --words 12
```

### Import Existing Wallet

```bash
crypto-wallet import --name my-wallet
```

### List All Wallets

```bash
crypto-wallet list
```

### Show Wallet Details

```bash
crypto-wallet show --name my-wallet
```

### Delete a Wallet

```bash
crypto-wallet delete --name my-wallet
```

## Supported Chains

| Chain | Address Type |
|-------|-------------|
| Ethereum | EVM |
| Solana | Native |
| Polygon | EVM |
| Arbitrum | EVM |
| Base | EVM |

## Security

- **Encrypted Storage**: Mnemonics encrypted with AES-256-GCM
- **Password Protection**: All wallets require password to access
- **Self-Custodial**: Keys never leave your machine
- **No Telemetry**: No analytics or data collection

## Usage with OpenClaw

This skill is designed for use with OpenClaw AI agents. Install it as a skill:

```bash
# Install in OpenClaw skills directory
git clone https://github.com/your-username/crypto-wallet-skill.git ~/.openclaw/skills/crypto-wallet

# Install dependencies
cd ~/.openclaw/skills/crypto-wallet
npm install
```

Then reference the SKILL.md file in your OpenClaw configuration.

## Development

```bash
# Run tests
npm test

# Start the CLI
npm start
```

## License

MIT License

## Disclaimer

This software is provided as-is for educational and experimental purposes. It is not financial advice. Cryptocurrency involves risk of loss. Use at your own risk and only with funds you can afford to lose.
