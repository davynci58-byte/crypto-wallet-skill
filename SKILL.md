# Crypto Wallet Skill

Multi-chain crypto wallet management for AI agents. Create, import, and manage wallets across Ethereum, Solana, Polygon, Arbitrum, and Base.

## Overview

This skill provides a complete wallet management system that AI agents can use to:
- Create new wallets with BIP-39 mnemonics
- Import existing wallets from mnemonics
- Manage multiple wallets with encrypted storage
- Support for 5+ blockchain networks
- Self-custodial - keys never leave your machine

## Installation

```bash
# Clone the repository
git clone https://github.com/your-username/crypto-wallet-skill.git ~/.openclaw/skills/crypto-wallet

# Install dependencies
cd ~/.openclaw/skills/crypto-wallet
npm install

# Make the CLI executable
chmod +x scripts/wallet.js

# Add to PATH (optional)
echo 'export PATH="$HOME/.openclaw/skills/crypto-wallet/scripts:$PATH"' >> ~/.bashrc
source ~/.bashrc
```

## Quick Start

### Create a New Wallet

```bash
crypto-wallet create --name my-wallet --words 12
```

This will:
1. Prompt for a password (for encryption)
2. Generate a 12-word BIP-39 mnemonic
3. Derive addresses for all supported chains
4. Encrypt and store the wallet securely
5. Display the mnemonic (SAVE THIS!)

### Import Existing Wallet

```bash
crypto-wallet import --name my-wallet
```

This will:
1. Prompt for your mnemonic
2. Prompt for a password (for encryption)
3. Derive addresses for all supported chains
4. Encrypt and store the wallet

### List All Wallets

```bash
crypto-wallet list
```

Shows all wallets with their addresses and creation dates.

### Show Wallet Details

```bash
crypto-wallet show --name my-wallet
```

Prompts for password and shows full wallet details including mnemonic.

### Delete a Wallet

```bash
crypto-wallet delete --name my-wallet
```

Prompts for confirmation before deletion.

## Supported Chains

| Chain | Address Type | RPC |
|-------|-------------|-----|
| Ethereum | EVM | https://eth.llamarpc.com |
| Solana | Native | https://api.mainnet-beta.solana.com |
| Polygon | EVM | https://polygon.llamarpc.com |
| Arbitrum | EVM | https://arbitrum.llamarpc.com |
| Base | EVM | https://base.llamarpc.com |

## Security Features

- **Encrypted Storage**: Mnemonics encrypted with AES-256-GCM
- **Password Protection**: All wallets require password to access
- **Self-Custodial**: Keys never leave your machine
- **No Telemetry**: No analytics or data collection
- **Local Storage**: All data stored in ~/.crypto-wallet-cli/

## Usage Examples

### Example 1: Create a wallet for testing

```bash
# Create wallet
crypto-wallet create --name test-wallet --words 12

# List wallets
crypto-wallet list

# Show details
crypto-wallet show --name test-wallet
```

### Example 2: Import existing wallet

```bash
# Import from mnemonic
crypto-wallet import --name my-main-wallet

# Verify addresses
crypto-wallet show --name my-main-wallet
```

### Example 3: Manage multiple wallets

```bash
# Create separate wallets for different purposes
crypto-wallet create --name trading-wallet
crypto-wallet create --name savings-wallet
crypto-wallet create --name testnet-wallet

# List all
crypto-wallet list
```

## Wallet Storage

Wallets are stored in `~/.crypto-wallet-cli/wallets.json` with the following structure:

```json
{
  "wallet-name": {
    "name": "wallet-name",
    "encryptedMnemonic": {
      "iv": "...",
      "authTag": "...",
      "encrypted": "..."
    },
    "addresses": {
      "ethereum": "0x...",
      "solana": "...",
      "polygon": "0x...",
      "arbitrum": "0x...",
      "base": "0x..."
    },
    "createdAt": "2026-04-08T23:00:00.000Z"
  }
}
```

## Mnemonic Backup

**CRITICAL**: Your mnemonic is the ONLY way to recover your wallet!

When you create a wallet, the mnemonic is displayed ONCE. You must:
1. Write it down on paper
2. Store it in a secure location
3. Never share it with anyone
4. Never store it in plain text digitally
5. Consider using a hardware wallet for large amounts

## Password Security

- Use a strong, unique password for each wallet
- Don't reuse passwords
- Consider using a password manager
- The password is used to encrypt your mnemonic
- If you forget the password, you cannot recover the wallet (unless you have the mnemonic)

## Advanced Usage

### Custom Word Count

```bash
# Create wallet with 24 words (more secure)
crypto-wallet create --name secure-wallet --words 24
```

### Programmatic Access

The wallet data can be accessed programmatically:

```javascript
const fs = require('fs');
const path = require('path');
const os = require('os');

const WALLET_DIR = path.join(os.homedir(), '.crypto-wallet-cli');
const WALLETS_FILE = path.join(WALLET_DIR, 'wallets.json');

const wallets = JSON.parse(fs.readFileSync(WALLETS_FILE, 'utf8'));
console.log(wallets);
```

## Troubleshooting

### Wallet not found

```bash
# List all wallets to find the correct name
crypto-wallet list
```

### Invalid password

The password you entered doesn't match the one used when creating/importing the wallet. You cannot recover the password - you must use the mnemonic to re-import the wallet.

### Permission denied

```bash
# Make the script executable
chmod +x ~/.openclaw/skills/crypto-wallet/scripts/wallet.js
```

## Best Practices

1. **Test First**: Always test with small amounts first
2. **Backup Mnemonic**: Write down your mnemonic on paper
3. **Use Strong Passwords**: Use unique, complex passwords
4. **Separate Wallets**: Use different wallets for different purposes
5. **Regular Backups**: Backup your wallet.json file
6. **Hardware Wallets**: Consider hardware wallets for large amounts
7. **Keep Updated**: Keep dependencies updated for security

## Limitations

- Currently supports wallet creation/import only
- Balance checking and transactions coming soon
- No hardware wallet support yet
- No multi-sig support yet

## Future Features

- [ ] Balance checking across all chains
- [ ] Transaction sending
- [ ] Message signing
- [ ] Transaction history
- [ ] Hardware wallet support
- [ ] Multi-sig wallets
- [ ] Token management (ERC-20, SPL tokens)
- [ ] NFT management

## Security Audit

This code has NOT been audited. Use at your own risk. Before using with real funds:
1. Review the source code
2. Test on testnets first
3. Start with small amounts
4. Keep backups of mnemonics
5. Use hardware wallets for large amounts

## License

MIT License - See LICENSE file for details

## Contributing

Contributions welcome! Please:
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## Support

For issues or questions:
- Open an issue on GitHub
- Check the troubleshooting section
- Review the code documentation

## Disclaimer

This software is provided as-is for educational and experimental purposes. It is not financial advice. Cryptocurrency involves risk of loss. Use at your own risk and only with funds you can afford to lose.
