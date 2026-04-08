#!/usr/bin/env node

const { Command } = require('commander');
const chalk = require('chalk');
const inquirer = require('inquirer');
const crypto = require('crypto');
const fs = require('fs');
const path = require('path');
const os = require('os');

const program = new Command();

// Wallet storage directory
const WALLET_DIR = path.join(os.homedir(), '.crypto-wallet-cli');
const WALLETS_FILE = path.join(WALLET_DIR, 'wallets.json');

// Ensure wallet directory exists
if (!fs.existsSync(WALLET_DIR)) {
  fs.mkdirSync(WALLET_DIR, { recursive: true });
}

// Encryption helpers
function encrypt(text, password) {
  const algorithm = 'aes-256-gcm';
  const key = crypto.scryptSync(password, 'salt', 32);
  const iv = crypto.randomBytes(16);
  const cipher = crypto.createCipheriv(algorithm, key, iv);

  let encrypted = cipher.update(text, 'utf8', 'hex');
  encrypted += cipher.final('hex');

  const authTag = cipher.getAuthTag();

  return {
    iv: iv.toString('hex'),
    authTag: authTag.toString('hex'),
    encrypted: encrypted
  };
}

function decrypt(encryptedData, password) {
  const algorithm = 'aes-256-gcm';
  const key = crypto.scryptSync(password, 'salt', 32);
  const iv = Buffer.from(encryptedData.iv, 'hex');
  const authTag = Buffer.from(encryptedData.authTag, 'hex');

  const decipher = crypto.createDecipheriv(algorithm, key, iv);
  decipher.setAuthTag(authTag);

  let decrypted = decipher.update(encryptedData.encrypted, 'hex', 'utf8');
  decrypted += decipher.final('utf8');

  return decrypted;
}

// Load wallets from storage
function loadWallets() {
  if (!fs.existsSync(WALLETS_FILE)) {
    return {};
  }
  try {
    const data = fs.readFileSync(WALLETS_FILE, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    console.error(chalk.red('Error loading wallets:', error.message));
    return {};
  }
}

// Save wallets to storage
function saveWallets(wallets) {
  try {
    fs.writeFileSync(WALLETS_FILE, JSON.stringify(wallets, null, 2));
  } catch (error) {
    console.error(chalk.red('Error saving wallets:', error.message));
  }
}

// Generate mnemonic
function generateMnemonic(wordCount = 12) {
  const bip39 = require('bip39');
  const strength = wordCount === 24 ? 256 : 128;
  return bip39.generateMnemonic(strength);
}

// Derive Ethereum address from mnemonic
function deriveEthereumAddress(mnemonic, accountIndex = 0) {
  const bip39 = require('bip39');
  const { HDKey } = require('hdkey');

  const seed = bip39.mnemonicToSeedSync(mnemonic);
  const hdkey = HDKey.fromMasterSeed(seed);

  const derivationPath = `m/44'/60'/${accountIndex}'/0/0`;
  const addrNode = hdkey.derive(derivationPath);

  return {
    address: '0x' + addrNode.publicKey.toString('hex').slice(-40),
    privateKey: '0x' + addrNode.privateKey.toString('hex')
  };
}

// Derive Solana address from mnemonic
function deriveSolanaAddress(mnemonic, accountIndex = 0) {
  const bip39 = require('bip39');
  const { Keypair } = require('@solana/web3.js');

  const seed = bip39.mnemonicToSeedSync(mnemonic);
  const seedBytes = seed.slice(0, 32);

  // Derive keypair for account index
  const derivedSeed = Buffer.alloc(32);
  for (let i = 0; i < 32; i++) {
    derivedSeed[i] = seedBytes[i] ^ accountIndex;
  }

  const keypair = Keypair.fromSeed(derivedSeed);

  return {
    address: keypair.publicKey.toString(),
    privateKey: Buffer.from(keypair.secretKey).toString('hex')
  };
}

// Create wallet
function createWallet(name, password, wordCount = 12) {
  const mnemonic = generateMnemonic(wordCount);
  const ethWallet = deriveEthereumAddress(mnemonic, 0);
  const solWallet = deriveSolanaAddress(mnemonic, 0);

  const wallet = {
    name,
    mnemonic,
    addresses: {
      ethereum: ethWallet.address,
      solana: solWallet.address,
      polygon: ethWallet.address, // Same as Ethereum
      arbitrum: ethWallet.address, // Same as Ethereum
      base: ethWallet.address // Same as Ethereum
    },
    createdAt: new Date().toISOString()
  };

  // Encrypt mnemonic
  const encrypted = encrypt(mnemonic, password);
  wallet.encryptedMnemonic = encrypted;

  // Save wallet
  const wallets = loadWallets();
  wallets[name] = wallet;
  saveWallets(wallets);

  return wallet;
}

// Import wallet from mnemonic
function importWallet(name, password, mnemonic) {
  const ethWallet = deriveEthereumAddress(mnemonic, 0);
  const solWallet = deriveSolanaAddress(mnemonic, 0);

  const wallet = {
    name,
    mnemonic,
    addresses: {
      ethereum: ethWallet.address,
      solana: solWallet.address,
      polygon: ethWallet.address,
      arbitrum: ethWallet.address,
      base: ethWallet.address
    },
    createdAt: new Date().toISOString()
  };

  // Encrypt mnemonic
  const encrypted = encrypt(mnemonic, password);
  wallet.encryptedMnemonic = encrypted;

  // Save wallet
  const wallets = loadWallets();
  wallets[name] = wallet;
  saveWallets(wallets);

  return wallet;
}

// List wallets
function listWallets() {
  const wallets = loadWallets();
  const walletNames = Object.keys(wallets);

  if (walletNames.length === 0) {
    console.log(chalk.yellow('No wallets found. Create one with: crypto-wallet create'));
    return;
  }

  console.log(chalk.green('\n📋 Available Wallets:\n'));
  walletNames.forEach(name => {
    const wallet = wallets[name];
    console.log(chalk.cyan(`  ${name}`));
    console.log(chalk.gray(`    Ethereum: ${wallet.addresses.ethereum}`));
    console.log(chalk.gray(`    Solana: ${wallet.addresses.solana}`));
    console.log(chalk.gray(`    Created: ${wallet.createdAt}`));
    console.log();
  });
}

// Get wallet details
function getWallet(name, password) {
  const wallets = loadWallets();
  const wallet = wallets[name];

  if (!wallet) {
    console.error(chalk.red(`Wallet '${name}' not found`));
    return null;
  }

  // Decrypt mnemonic
  try {
    const mnemonic = decrypt(wallet.encryptedMnemonic, password);
    return { ...wallet, mnemonic };
  } catch (error) {
    console.error(chalk.red('Invalid password'));
    return null;
  }
}

// Delete wallet
function deleteWallet(name) {
  const wallets = loadWallets();

  if (!wallets[name]) {
    console.error(chalk.red(`Wallet '${name}' not found`));
    return;
  }

  delete wallets[name];
  saveWallets(wallets);
  console.log(chalk.green(`Wallet '${name}' deleted successfully`));
}

// CLI commands
program
  .name('crypto-wallet')
  .description('Multi-chain crypto wallet CLI for AI agents')
  .version('1.0.0');

program
  .command('create')
  .description('Create a new wallet')
  .option('-n, --name <name>', 'Wallet name', 'default')
  .option('-w, --words <count>', 'Word count (12 or 24)', '12')
  .action(async (options) => {
    const { name, words } = options;

    if (words !== '12' && words !== '24') {
      console.error(chalk.red('Word count must be 12 or 24'));
      process.exit(1);
    }

    const answers = await inquirer.prompt([
      {
        type: 'password',
        name: 'password',
        message: 'Enter wallet password:',
        mask: '*'
      },
      {
        type: 'password',
        name: 'confirmPassword',
        message: 'Confirm password:',
        mask: '*'
      }
    ]);

    if (answers.password !== answers.confirmPassword) {
      console.error(chalk.red('Passwords do not match'));
      process.exit(1);
    }

    const wallet = createWallet(name, answers.password, parseInt(words));

    console.log(chalk.green('\n✅ Wallet created successfully!\n'));
    console.log(chalk.cyan(`Name: ${wallet.name}`));
    console.log(chalk.cyan(`Ethereum Address: ${wallet.addresses.ethereum}`));
    console.log(chalk.cyan(`Solana Address: ${wallet.addresses.solana}`));
    console.log(chalk.yellow('\n⚠️  SAVE YOUR MNEMONIC SECURELY:'));

    console.log(chalk.bold.white(`\n${wallet.mnemonic}\n`));
    console.log(chalk.red('This is the ONLY way to recover your wallet!'));
  });

program
  .command('import')
  .description('Import an existing wallet from mnemonic')
  .option('-n, --name <name>', 'Wallet name', 'default')
  .action(async (options) => {
    const { name } = options;

    const answers = await inquirer.prompt([
      {
        type: 'input',
        name: 'mnemonic',
        message: 'Enter your mnemonic (12 or 24 words):'
      },
      {
        type: 'password',
        name: 'password',
        message: 'Enter wallet password:',
        mask: '*'
      },
      {
        type: 'password',
        name: 'confirmPassword',
        message: 'Confirm password:',
        mask: '*'
      }
    ]);

    if (answers.password !== answers.confirmPassword) {
      console.error(chalk.red('Passwords do not match'));
      process.exit(1);
    }

    const wallet = importWallet(name, answers.password, answers.mnemonic);

    console.log(chalk.green('\n✅ Wallet imported successfully!\n'));
    console.log(chalk.cyan(`Name: ${wallet.name}`));
    console.log(chalk.cyan(`Ethereum Address: ${wallet.addresses.ethereum}`));
    console.log(chalk.cyan(`Solana Address: ${wallet.addresses.solana}`));
  });

program
  .command('list')
  .description('List all wallets')
  .action(() => {
    listWallets();
  });

program
  .command('show')
  .description('Show wallet details')
  .requiredOption('-n, --name <name>', 'Wallet name')
  .action(async (options) => {
    const { name } = options;

    const answers = await inquirer.prompt([
      {
        type: 'password',
        name: 'password',
        message: 'Enter wallet password:',
        mask: '*'
      }
    ]);

    const wallet = getWallet(name, answers.password);

    if (wallet) {
      console.log(chalk.green('\n📋 Wallet Details:\n'));
      console.log(chalk.cyan(`Name: ${wallet.name}`));
      console.log(chalk.cyan(`Ethereum: ${wallet.addresses.ethereum}`));
      console.log(chalk.cyan(`Solana: ${wallet.addresses.solana}`));
      console.log(chalk.cyan(`Polygon: ${wallet.addresses.polygon}`));
      console.log(chalk.cyan(`Arbitrum: ${wallet.addresses.arbitrum}`));
      console.log(chalk.cyan(`Base: ${wallet.addresses.base}`));
      console.log(chalk.cyan(`Created: ${wallet.createdAt}`));
      console.log(chalk.yellow('\n⚠️  Mnemonic (keep secret!):'));
      console.log(chalk.bold.white(`\n${wallet.mnemonic}\n`));
    }
  });

program
  .command('delete')
  .description('Delete a wallet')
  .requiredOption('-n, --name <name>', 'Wallet name')
  .action(async (options) => {
    const { name } = options;

    const answers = await inquirer.prompt([
      {
        type: 'confirm',
        name: 'confirm',
        message: `Are you sure you want to delete wallet '${name}'? This cannot be undone!`,
        default: false
      }
    ]);

    if (answers.confirm) {
      deleteWallet(name);
    } else {
      console.log(chalk.yellow('Deletion cancelled'));
    }
  });

program.parse();
