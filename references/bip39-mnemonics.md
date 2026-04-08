# BIP-39 Mnemonic Generation

BIP-39 (Bitcoin Improvement Proposal 39) is the standard for generating mnemonic phrases that can be used as seed phrases for cryptocurrency wallets.

## How It Works

1. **Entropy Generation**: Random bytes are generated (128 bits for 12 words, 256 bits for 24 words)
2. **Checksum**: A checksum is calculated from the entropy
3. **Word Mapping**: The entropy + checksum is mapped to words from a predefined wordlist (2048 words)
4. **Mnemonic**: The resulting words form the mnemonic phrase

## Word Count Options

- **12 words**: 128 bits of entropy + 4 bits checksum = 132 bits total
- **24 words**: 256 bits of entropy + 8 bits checksum = 264 bits total

## Security Considerations

- 12 words provide 128 bits of security (sufficient for most use cases)
- 24 words provide 256 bits of security (maximum security)
- The wordlist is standardized across all BIP-39 implementations
- Mnemonics are case-insensitive

## Example

12-word mnemonic:
```
abandon amount liar amount expire adjust cage candy arch gather drum buyer
```

24-word mnemonic:
```
abandon amount liar amount expire adjust cage candy arch gather drum buyer interest fabric fabric adjust fabric candy wall wall fabric candy drum drum
```

## Best Practices

1. **Write it down**: Store on paper, not digitally
2. **Multiple copies**: Keep in secure, separate locations
3. **Never share**: Your mnemonic is your private key
4. **Verify**: Test with small amounts first
5. **Backup**: Consider using a hardware wallet

## Recovery

If you lose your mnemonic, you CANNOT recover your wallet. The mnemonic is the ONLY way to restore access to your funds.

## Implementation

This wallet uses the `bip39` npm package for mnemonic generation and validation.

```javascript
const bip39 = require('bip39');

// Generate 12-word mnemonic
const mnemonic12 = bip39.generateMnemonic(128);

// Generate 24-word mnemonic
const mnemonic24 = bip39.generateMnemonic(256);

// Validate mnemonic
const isValid = bip39.validateMnemonic(mnemonic12);

// Convert mnemonic to seed
const seed = bip39.mnemonicToSeedSync(mnemonic12);
```

## Wordlist

The BIP-39 wordlist contains 2048 words. Each word represents 11 bits of information.

The wordlist is available in multiple languages:
- English
- Japanese
- Korean
- Spanish
- Chinese (Simplified)
- Chinese (Traditional)
- French
- Italian

This wallet uses the English wordlist by default.
