# Encryption and Security

This wallet uses industry-standard encryption to protect your mnemonics and private keys.

## Encryption Algorithm

- **Algorithm**: AES-256-GCM (Advanced Encryption Standard - 256-bit - Galois/Counter Mode)
- **Key Derivation**: scrypt with salt
- **Authentication**: GCM authentication tag

## How It Works

### 1. Password to Key Derivation

```javascript
const key = crypto.scryptSync(password, 'salt', 32);
```

- **scrypt**: Password-based key derivation function
- **Salt**: Fixed salt 'salt' (in production, use random salt per wallet)
- **Output**: 256-bit (32 bytes) encryption key

### 2. Encryption Process

```javascript
const iv = crypto.randomBytes(16);           // Initialization vector
const cipher = crypto.createCipheriv('aes-256-gcm', key, iv);

let encrypted = cipher.update(text, 'utf8', 'hex');
encrypted += cipher.final('hex');

const authTag = cipher.getAuthTag();
```

- **IV**: 128-bit random initialization vector
- **Cipher**: AES-256-GCM cipher
- **Auth Tag**: 128-bit authentication tag for integrity verification

### 3. Decryption Process

```javascript
const decipher = crypto.createDecipheriv('aes-256-gcm', key, iv);
decipher.setAuthTag(authTag);

let decrypted = decipher.update(encrypted, 'hex', 'utf8');
decrypted += decipher.final('utf8');
```

## Security Properties

### Confidentiality
- AES-256 is considered secure against brute-force attacks
- 256-bit key space: 2^256 possible keys
- Even with all computing power on Earth, would take billions of years

### Integrity
- GCM mode provides authentication
- Any modification to ciphertext is detected
- Auth tag verification prevents tampering

### Key Derivation
- scrypt is memory-hard, resistant to GPU/ASIC attacks
- Slows down brute-force attempts
- Makes password cracking expensive

## Best Practices

### Password Security

1. **Use Strong Passwords**
   - Minimum 12 characters
   - Mix of uppercase, lowercase, numbers, symbols
   - Avoid common words or patterns

2. **Unique Passwords**
   - Don't reuse passwords across wallets
   - Consider using a password manager

3. **Password Storage**
   - Never store passwords in plain text
   - Don't share passwords
   - Use password managers for long-term storage

### Mnemonic Security

1. **Write It Down**
   - Store on paper, not digitally
   - Keep in a secure location
   - Make multiple copies

2. **Never Share**
   - Your mnemonic is your private key
   - Anyone with the mnemonic can access your funds
   - Be wary of phishing attempts

3. **Test First**
   - Test with small amounts
   - Verify you can recover the wallet
   - Keep a backup before using with real funds

### Storage Security

1. **File Permissions**
   - Set restrictive permissions on wallet files
   - Only allow owner read/write access
   - Consider encrypting the entire directory

2. **Backups**
   - Backup encrypted wallet files
   - Store backups in separate locations
   - Test backup restoration

3. **Environment**
   - Don't use on public computers
   - Be careful with shared systems
   - Consider using a dedicated machine

## Limitations

### Current Implementation

- Fixed salt 'salt' (should be random per wallet)
- No hardware acceleration
- No key rotation
- No multi-factor authentication

### Future Improvements

- Random salt per wallet
- Hardware security module (HSM) support
- Biometric authentication
- Multi-factor authentication
- Key rotation support

## Threat Model

### Protected Against

- ✅ Unauthorized access to wallet files
- ✅ Brute-force password attacks (with strong passwords)
- ✅ Tampering with encrypted data
- ✅ Offline attacks on stored data

### Not Protected Against

- ❌ Weak passwords (use strong passwords!)
- ❌ Phishing attacks (be careful what you enter)
- ❌ Malware on your machine (use secure environment)
- ❌ Physical access to your machine (use full-disk encryption)
- ❌ Social engineering (be skeptical of requests)

## Recommendations

1. **Use Strong Passwords**: Minimum 12 characters, mixed case, numbers, symbols
2. **Write Down Mnemonics**: Store on paper in secure locations
3. **Test First**: Always test with small amounts
4. **Keep Backups**: Backup encrypted wallet files
5. **Use Secure Environment**: Don't use on public/shared computers
6. **Consider Hardware Wallets**: For large amounts, use hardware wallets
7. **Stay Updated**: Keep dependencies updated for security patches

## Audit

This code has NOT been audited. Before using with real funds:
1. Review the source code
2. Test on testnets first
3. Start with small amounts
4. Consider using hardware wallets for large amounts

## Disclaimer

This encryption implementation is provided as-is. No warranty is given for its security. Use at your own risk.
