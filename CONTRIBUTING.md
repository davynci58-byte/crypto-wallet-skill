# Contributing to Crypto Wallet CLI

Thank you for your interest in contributing to Crypto Wallet CLI!

## How to Contribute

### Reporting Bugs

Before creating bug reports, please check the existing issues to avoid duplicates.

When creating a bug report, please include:
- A clear and descriptive title
- Steps to reproduce the issue
- Expected behavior
- Actual behavior
- Screenshots or logs if applicable
- Your environment (OS, Node.js version, etc.)

### Suggesting Enhancements

Enhancement suggestions are welcome! Please:
- Use a clear and descriptive title
- Provide a detailed description of the proposed enhancement
- Explain why this enhancement would be useful
- If possible, include examples or mockups

### Pull Requests

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Make your changes
4. Commit your changes (`git commit -m 'Add some amazing feature'`)
5. Push to the branch (`git push origin feature/amazing-feature`)
6. Open a Pull Request

### Code Style

- Use 2 spaces for indentation
- Follow existing code style
- Add comments for complex logic
- Write meaningful commit messages
- Update documentation as needed

### Testing

- Test your changes thoroughly
- Ensure all existing tests pass
- Add tests for new features
- Test on multiple platforms if possible

## Development Setup

```bash
# Clone the repository
git clone https://github.com/your-username/crypto-wallet-skill.git
cd crypto-wallet-skill

# Install dependencies
npm install

# Run tests
npm test

# Start the CLI
npm start
```

## Project Structure

```
crypto-wallet-skill/
├── scripts/
│   └── wallet.js          # Main CLI script
├── references/
│   ├── bip39-mnemonics.md
│   ├── encryption-security.md
│   └── supported-networks.md
├── SKILL.md              # OpenClaw skill documentation
├── README.md             # Project README
├── package.json          # Node.js dependencies
├── LICENSE               # MIT License
└── .gitignore           # Git ignore rules
```

## Security Considerations

This project deals with cryptocurrency wallets and private keys. Please:

- Never commit private keys or mnemonics
- Never commit wallet data
- Review security implications of changes
- Report security vulnerabilities privately
- Follow security best practices

## License

By contributing, you agree that your contributions will be licensed under the MIT License.

## Questions?

Feel free to open an issue for any questions!
