# Supported Blockchain Networks

This wallet supports multiple blockchain networks, each with its own address format and RPC endpoints.

## Ethereum (ETH)

### Details
- **Type**: EVM (Ethereum Virtual Machine)
- **Address Format**: 0x followed by 40 hex characters
- **Native Token**: ETH
- **RPC**: https://eth.llamarpc.com
- **Chain ID**: 1

### Address Example
```
0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb
```

### Derivation Path
```
m/44'/60'/0'/0/0
```

### Supported Tokens
- ERC-20 tokens
- ERC-721 NFTs
- ERC-1155 multi-tokens

## Solana (SOL)

### Details
- **Type**: Native
- **Address Format**: Base58 encoded 32-byte public key
- **Native Token**: SOL
- **RPC**: https://api.mainnet-beta.solana.com
- **Chain ID**: N/A (Solana doesn't use chain IDs)

### Address Example
```
7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU
```

### Derivation Path
```
m/44'/501'/0'/0'
```

### Supported Tokens
- SPL tokens
- NFTs (Metaplex standard)

## Polygon (MATIC)

### Details
- **Type**: EVM (Layer 2)
- **Address Format**: Same as Ethereum (0x + 40 hex chars)
- **Native Token**: MATIC
- **RPC**: https://polygon.llamarpc.com
- **Chain ID**: 137

### Address Example
```
0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb
```

### Derivation Path
```
m/44'/60'/0'/0/0
```

### Supported Tokens
- ERC-20 tokens (same as Ethereum)
- ERC-721 NFTs
- ERC-1155 multi-tokens

## Arbitrum (ARB)

### Details
- **Type**: EVM (Layer 2)
- **Address Format**: Same as Ethereum (0x + 40 hex chars)
- **Native Token**: ETH
- **RPC**: https://arbitrum.llamarpc.com
- **Chain ID**: 42161

### Address Example
```
0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb
```

### Derivation Path
```
m/44'/60'/0'/0/0
```

### Supported Tokens
- ERC-20 tokens (same as Ethereum)
- ERC-721 NFTs
- ERC-1155 multi-tokens

## Base (BASE)

### Details
- **Type**: EVM (Layer 2)
- **Address Format**: Same as Ethereum (0x + 40 hex chars)
- **Native Token**: ETH
- **RPC**: https://base.llamarpc.com
- **Chain ID**: 8453

### Address Example
```
0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb
```

### Derivation Path
```
m/44'/60'/0'/0/0
```

### Supported Tokens
- ERC-20 tokens (same as Ethereum)
- ERC-721 NFTs
- ERC-1155 multi-tokens

## Address Reuse

### EVM Chains (Ethereum, Polygon, Arbitrum, Base)
- **Same Address**: All EVM chains use the same address
- **Same Private Key**: One private key works on all EVM chains
- **Separate Balances**: Each chain has separate token balances

### Solana
- **Different Address**: Solana uses a different address format
- **Different Private Key**: Requires separate derivation
- **Separate Balances**: Solana has its own token ecosystem

## RPC Endpoints

### Public RPCs
The wallet uses public RPC endpoints by default:

| Chain | RPC URL |
|-------|---------|
| Ethereum | https://eth.llamarpc.com |
| Solana | https://api.mainnet-beta.solana.com |
| Polygon | https://polygon.llamarpc.com |
| Arbitrum | https://arbitrum.llamarpc.com |
| Base | https://base.llamarpc.com |

### Custom RPCs
You can configure custom RPC endpoints in your application:

```javascript
const provider = new ethers.JsonRpcProvider('https://your-custom-rpc.com');
```

### RPC Providers
Consider using these RPC providers for better reliability:
- Alchemy
- Infura
- QuickNode
- Chainstack
- Ankr

## Gas Fees

### EVM Chains
- **Ethereum**: Highest gas fees
- **Polygon**: Low gas fees
- **Arbitrum**: Low gas fees
- **Base**: Low gas fees

### Solana
- **Transaction Fees**: Very low (typically < $0.01)
- **Rent**: Account rent for storage

## Block Explorers

### Ethereum
- **Etherscan**: https://etherscan.io
- **Blockchair**: https://blockchair.com/ethereum

### Solana
- **Solscan**: https://solscan.io
- **Solana Beach**: https://solanabeach.io

### Polygon
- **PolygonScan**: https://polygonscan.com

### Arbitrum
- **Arbiscan**: https://arbiscan.io

### Base
- **Basescan**: https://basescan.org

## Testnets

### Ethereum Testnet
- **Sepolia**: https://sepolia.llamarpc.com
- **Chain ID**: 11155111
- **Faucet**: https://sepoliafaucet.com

### Solana Testnet
- **Devnet**: https://api.devnet.solana.com
- **Faucet**: https://faucet.solana.com

### Polygon Testnet
- **Amoy**: https://rpc-amoy.polygon.technology
- **Chain ID**: 80002
- **Faucet**: https://faucet.polygon.technology

### Arbitrum Testnet
- **Sepolia**: https://sepolia-rollup.arbitrum.io/rpc
- **Chain ID**: 421614
- **Faucet**: https://faucet.quicknode.com/arbitrum/sepolia

### Base Testnet
- **Sepolia**: https://sepolia.base.org
- **Chain ID**: 84532
- **Faucet**: https://sepoliafaucet.com

## Network Configuration

When using this wallet with applications, you may need to configure the network:

```javascript
// Ethereum
const ethProvider = new ethers.JsonRpcProvider('https://eth.llamarpc.com');

// Solana
const solConnection = new Connection('https://api.mainnet-beta.solana.com');

// Polygon
const polygonProvider = new ethers.JsonRpcProvider('https://polygon.llamarpc.com');

// Arbitrum
const arbProvider = new ethers.JsonRpcProvider('https://arbitrum.llamarpc.com');

// Base
const baseProvider = new ethers.JsonRpcProvider('https://base.llamarpc.com');
```

## Best Practices

1. **Test First**: Always test on testnets before mainnet
2. **Check Network**: Verify you're on the correct network
3. **Gas Prices**: Check current gas prices before transactions
4. **Block Explorers**: Use block explorers to verify transactions
5. **RPC Reliability**: Consider using paid RPC providers for production

## Future Support

Planned support for additional networks:
- [ ] Optimism
- [ ] Avalanche
- [ ] Binance Smart Chain
- [ ] Cosmos
- [ ] Near
- [ ] Aptos
