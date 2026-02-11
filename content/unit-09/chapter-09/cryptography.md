---
title: Cryptography
lastUpdated: 2024-01-15
---

# Cryptography

## Overview

**Cryptography** secures communication through encoding techniques.

```
Plaintext --> [Encryption] --> Ciphertext --> [Decryption] --> Plaintext
                 (Key)                           (Key)
```

---

## Types of Cryptography

| Type | Keys | Speed | Use |
|------|------|-------|-----|
| Symmetric | Single shared | Fast | Bulk data |
| Asymmetric | Public/Private pair | Slow | Key exchange, signatures |

---

## Symmetric Key Cryptography

Same key for encryption and decryption.

### DES (Data Encryption Standard)

| Feature | Description |
|---------|-------------|
| Block Size | 64 bits |
| Key Size | 56 bits |
| Rounds | 16 |
| Status | Deprecated |

### 3DES (Triple DES)

- Encrypt-Decrypt-Encrypt
- Effective key: 112 or 168 bits

### AES (Advanced Encryption Standard)

| Feature | Description |
|---------|-------------|
| Block Size | 128 bits |
| Key Size | 128, 192, or 256 bits |
| Rounds | 10, 12, or 14 |
| Status | Current standard |

### Block Cipher Modes

| Mode | Description |
|------|-------------|
| ECB | Electronic Codebook (insecure) |
| CBC | Cipher Block Chaining |
| CTR | Counter Mode |
| GCM | Galois/Counter Mode |

---

## Asymmetric Key Cryptography

### RSA

**Key Generation**:
1. Choose primes p, q
2. n = p x q
3. phi(n) = (p-1)(q-1)
4. Choose e (public exponent)
5. Compute d (private exponent)

**Encryption**: C = M^e mod n
**Decryption**: M = C^d mod n

### Diffie-Hellman

Key exchange over insecure channel.

**Process**: A = g^a mod p, B = g^b mod p
**Shared**: K = g^(ab) mod p

---

## Digital Signatures

**Signing**: Hash --> Encrypt with private key
**Verification**: Decrypt with public key --> Compare hash

Provides: Authentication, Integrity, Non-repudiation

---

## Hash Functions

| Algorithm | Output | Status |
|-----------|--------|--------|
| MD5 | 128 bits | Broken |
| SHA-1 | 160 bits | Deprecated |
| SHA-256 | 256 bits | Current |
| SHA-3 | Variable | Latest |

**Properties**: One-way, deterministic, collision-resistant

---

## Previous Year Questions

> **UGC-NET 2023**: AES block size:
>
> **Answer**: **128 bits**

> **UGC-NET 2022**: DES key size:
>
> **Answer**: **56 bits**

---

*Add your own notes below:*
