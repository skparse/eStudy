---
title: "Authentication"
lastUpdated: "2026-02-10"
---

# Authentication

## Introduction to Authentication

**Authentication** is the process of verifying the identity of a user, process, or device. It answers the question: "Are you who you claim to be?"

```
+----------------------------------------------------------+
|                    AUTHENTICATION                         |
+----------------------------------------------------------+
|                                                          |
|  User Claims: "I am Alice"                               |
|                    |                                     |
|                    v                                     |
|          +------------------+                            |
|          | Authentication   |                            |
|          | System           |                            |
|          +------------------+                            |
|                    |                                     |
|          +--------+--------+                             |
|          |                 |                             |
|       SUCCESS           FAILURE                          |
|       (Identity          (Identity                       |
|       verified)          not verified)                   |
|                                                          |
+----------------------------------------------------------+
```

## Authentication vs Authorization vs Accounting (AAA)

```
+----------------------------------------------------------+
|                    AAA FRAMEWORK                          |
+----------------------------------------------------------+
|                                                          |
|  +----------------+  +----------------+  +----------------+|
|  | AUTHENTICATION |  | AUTHORIZATION  |  | ACCOUNTING    ||
|  +----------------+  +----------------+  +----------------+|
|  | WHO are you?   |  | WHAT can you   |  | WHAT did you  ||
|  |                |  | do?            |  | do?           ||
|  | Identity       |  | Permissions    |  | Audit trail   ||
|  | verification   |  | Access rights  |  | Logging       ||
|  +----------------+  +----------------+  +----------------+|
|         |                   |                   |         |
|         +---------> Flow -->+---------> Flow -->+         |
|                                                          |
+----------------------------------------------------------+
```

## Authentication Factors

```
+----------------------------------------------------------+
|                AUTHENTICATION FACTORS                     |
+----------------------------------------------------------+
|                                                          |
|  +-------------------+                                   |
|  | Something You     |  Passwords, PINs, Security        |
|  | KNOW              |  questions, Passphrases           |
|  +-------------------+                                   |
|                                                          |
|  +-------------------+                                   |
|  | Something You     |  Smart cards, Tokens, USB keys,   |
|  | HAVE              |  Mobile phones, Badges            |
|  +-------------------+                                   |
|                                                          |
|  +-------------------+                                   |
|  | Something You     |  Fingerprints, Face recognition,  |
|  | ARE               |  Iris scan, Voice recognition     |
|  +-------------------+                                   |
|                                                          |
|  +-------------------+                                   |
|  | Something You     |  Typing patterns, Gait,           |
|  | DO                |  Mouse movements                  |
|  +-------------------+                                   |
|                                                          |
|  +-------------------+                                   |
|  | Somewhere You     |  GPS location, IP address,        |
|  | ARE               |  Network location                 |
|  +-------------------+                                   |
|                                                          |
+----------------------------------------------------------+
```

## Password-Based Authentication

### Password Storage

```
+----------------------------------------------------------+
|               PASSWORD STORAGE METHODS                    |
+----------------------------------------------------------+
|                                                          |
|  BAD: Plain Text                                         |
|  +------------------+                                    |
|  | username:password|  Easily stolen if DB compromised   |
|  | alice:secret123  |                                    |
|  +------------------+                                    |
|                                                          |
|  BETTER: Encrypted                                       |
|  +------------------+                                    |
|  | username:E(pass) |  Can be decrypted with key         |
|  | alice:x7y9z2     |                                    |
|  +------------------+                                    |
|                                                          |
|  BEST: Hashed with Salt                                  |
|  +------------------------+                              |
|  | username:salt:H(salt+p)|  Cannot reverse hash         |
|  | alice:r4nd:a5b7c9d1e3  |  Salt prevents rainbow tables|
|  +------------------------+                              |
|                                                          |
+----------------------------------------------------------+
```

### Password Hashing Process

```
Registration:
+----------+    +------+    +------------------+
| Password |----| Salt |--->| Hash(Salt+Pass)  |
| "secret" |    |"r4nd"|    | = "a5b7c9d1e3"   |
+----------+    +------+    +------------------+
                                    |
                            Store: salt:hash

Login:
+----------+    +--------+    +---------+
| Password |--->| Hash   |--->| Compare |
| "secret" |    | with   |    | with    |
+----------+    | stored |    | stored  |
                | salt   |    | hash    |
                +--------+    +---------+
                                  |
                          Match? --> Authenticated
```

### Password Attacks

```
+----------------------------------------------------------+
|                  PASSWORD ATTACKS                         |
+----------------------------------------------------------+
|                                                          |
|  BRUTE FORCE:                                            |
|  Try all possible combinations                           |
|  a, b, c, ... aa, ab, ... aaa, aab, ...                 |
|  Time: O(c^n) where c=charset, n=length                  |
|                                                          |
|  DICTIONARY ATTACK:                                      |
|  Try common passwords/words                              |
|  password, 123456, qwerty, admin, ...                    |
|  Faster than brute force                                 |
|                                                          |
|  RAINBOW TABLE:                                          |
|  Pre-computed hash lookup table                          |
|  +----------+-------------------+                        |
|  | Password | Hash              |                        |
|  | password | 5f4d...           |                        |
|  | 123456   | e10a...           |                        |
|  +----------+-------------------+                        |
|  Defeated by salting                                     |
|                                                          |
|  CREDENTIAL STUFFING:                                    |
|  Use leaked credentials from other breaches              |
|  Works due to password reuse                             |
|                                                          |
|  PHISHING:                                               |
|  Trick user into revealing password                      |
|  Fake login pages                                        |
|                                                          |
+----------------------------------------------------------+
```

### Password Policies

```
+----------------------------------------------------------+
|                PASSWORD BEST PRACTICES                    |
+----------------------------------------------------------+
|                                                          |
|  COMPLEXITY REQUIREMENTS:                                |
|  +----------------------------------------------+        |
|  | - Minimum 8-12 characters                    |        |
|  | - Mix of uppercase, lowercase, numbers       |        |
|  | - Special characters (!@#$%^&*)              |        |
|  | - No dictionary words                        |        |
|  | - No personal information                    |        |
|  +----------------------------------------------+        |
|                                                          |
|  ACCOUNT LOCKOUT:                                        |
|  +----------------------------------------------+        |
|  | - Lock after N failed attempts (e.g., 5)     |        |
|  | - Lockout duration (e.g., 30 minutes)        |        |
|  | - Progressive delays (1s, 2s, 4s, 8s, ...)   |        |
|  +----------------------------------------------+        |
|                                                          |
|  MODERN RECOMMENDATIONS (NIST):                          |
|  +----------------------------------------------+        |
|  | - Focus on length over complexity            |        |
|  | - Use passphrases                            |        |
|  | - Don't require frequent changes             |        |
|  | - Screen against common/breached passwords   |        |
|  +----------------------------------------------+        |
|                                                          |
+----------------------------------------------------------+
```

## Biometric Authentication

### Types of Biometrics

```
+----------------------------------------------------------+
|                    BIOMETRICS                             |
+----------------------------------------------------------+
|                                                          |
|  PHYSIOLOGICAL (What you are):                           |
|  +------------------+------------------+                 |
|  | Fingerprint      | Most common      |                 |
|  | Face recognition | Contactless      |                 |
|  | Iris scan        | High accuracy    |                 |
|  | Retina scan      | Most secure      |                 |
|  | Palm/Hand geometry| Medium accuracy |                 |
|  | DNA              | Forensic use     |                 |
|  +------------------+------------------+                 |
|                                                          |
|  BEHAVIORAL (What you do):                               |
|  +------------------+------------------+                 |
|  | Typing dynamics  | Keystroke pattern|                 |
|  | Voice recognition| Speaker identity |                 |
|  | Signature        | Writing pattern  |                 |
|  | Gait analysis    | Walking pattern  |                 |
|  +------------------+------------------+                 |
|                                                          |
+----------------------------------------------------------+
```

### Biometric Process

```
ENROLLMENT:
+----------+    +-----------+    +----------+    +--------+
| Capture  |--->| Feature   |--->| Template |--->| Store  |
| Biometric|    | Extraction|    | Creation |    |in DB   |
+----------+    +-----------+    +----------+    +--------+

VERIFICATION:
+----------+    +-----------+    +----------+    +--------+
| Capture  |--->| Feature   |--->| Matching |--->| Result |
| Biometric|    | Extraction|    | Algorithm|    |        |
+----------+    +-----------+    +----------+    +--------+
                                      ^
                               Stored Template
```

### Biometric Accuracy Metrics

```
+----------------------------------------------------------+
|              BIOMETRIC ACCURACY METRICS                   |
+----------------------------------------------------------+
|                                                          |
|  FAR (False Acceptance Rate):                            |
|  Probability of accepting an impostor                    |
|  FAR = Impostor accepted / Total impostor attempts       |
|                                                          |
|  FRR (False Rejection Rate):                             |
|  Probability of rejecting legitimate user                |
|  FRR = Legitimate rejected / Total legitimate attempts   |
|                                                          |
|  EER (Equal Error Rate):                                 |
|  Point where FAR = FRR (used to compare systems)         |
|                                                          |
|       Rate                                               |
|         |  \                                             |
|         |   \  FRR                                       |
|         |    \                                           |
|     EER |-----X------                                    |
|         |    / \                                         |
|         |   /   \  FAR                                   |
|         |  /                                             |
|         +---------------- Threshold                      |
|                                                          |
|  Lower EER = Better system                               |
|                                                          |
+----------------------------------------------------------+
```

### Biometric Comparison

| Method | Accuracy | User Acceptance | Cost |
|--------|----------|-----------------|------|
| Fingerprint | High | High | Low |
| Face | Medium | High | Medium |
| Iris | Very High | Medium | High |
| Retina | Very High | Low | High |
| Voice | Medium | High | Low |

## Multi-Factor Authentication (MFA)

```
+----------------------------------------------------------+
|            MULTI-FACTOR AUTHENTICATION                    |
+----------------------------------------------------------+
|                                                          |
|  Single Factor (Weak):                                   |
|  +------------+                                          |
|  | Password   | ---> Authentication                      |
|  +------------+                                          |
|                                                          |
|  Two-Factor (2FA) - Stronger:                            |
|  +------------+   +------------+                         |
|  | Password   | + | OTP Token  | ---> Authentication     |
|  | (Know)     |   | (Have)     |                         |
|  +------------+   +------------+                         |
|                                                          |
|  Three-Factor (Most Secure):                             |
|  +------------+   +------------+   +-------------+       |
|  | Password   | + | Smart Card | + | Fingerprint |       |
|  | (Know)     |   | (Have)     |   | (Are)       |       |
|  +------------+   +------------+   +-------------+       |
|                           |                              |
|                           v                              |
|                   Authentication                         |
|                                                          |
+----------------------------------------------------------+
```

### Common MFA Methods

```
1. SMS OTP:
   Phone receives: "Your code is 847293"
   User enters code on website

2. TOTP (Time-based OTP):
   +------------+
   | Auth App   |
   | 847 293    | Changes every 30 seconds
   | [======  ] | Based on shared secret + time
   +------------+

3. Hardware Tokens:
   +------------+
   | RSA Token  |
   | 847293     | Hardware device
   +------------+

4. Push Notification:
   +------------+
   | Approve?   |
   | [ YES ]    | User confirms on mobile
   | [ NO  ]    |
   +------------+

5. FIDO2/WebAuthn:
   Hardware security keys (YubiKey)
   Biometric authenticators
```

## Single Sign-On (SSO)

```
+----------------------------------------------------------+
|                 SINGLE SIGN-ON (SSO)                      |
+----------------------------------------------------------+
|                                                          |
|  Without SSO:                                            |
|  +------+   Login   +-------+                            |
|  | User | --------> | App 1 | (Username/Password)        |
|  +------+   Login   +-------+                            |
|     |    --------> | App 2 | (Different credentials)     |
|     |      Login   +-------+                            |
|     +    --------> | App 3 | (Yet another password)      |
|                    +-------+                            |
|  User remembers multiple passwords                       |
|                                                          |
|  With SSO:                                               |
|  +------+  Single   +-------+                            |
|  | User | --------> |  SSO  | (One login)                |
|  +------+  Login    +-------+                            |
|                         |                                |
|              +----------+----------+                     |
|              |          |          |                     |
|          +-------+  +-------+  +-------+                |
|          | App 1 |  | App 2 |  | App 3 |                |
|          +-------+  +-------+  +-------+                |
|          (Automatic access to all apps)                  |
|                                                          |
+----------------------------------------------------------+
```

### SSO Protocols

```
SAML (Security Assertion Markup Language):
+------+    +-----+    +------+    +-----+
| User |--->| SP  |--->| IdP  |--->| User|
+------+    +-----+    +------+    +-----+
   |    Request    Redirect   Assertion
   |    Service    to IdP     Response
   |                              |
   +--------- Authenticated ------+

OAuth 2.0 (Authorization):
+------+    +--------+    +-------+
| User |--->| Client |--->| Auth  |
+------+    | App    |    | Server|
            +--------+    +-------+
                 |            |
                 | Token      |
                 v            |
            +--------+        |
            |Resource|<-------+
            | Server |  Validate
            +--------+

OpenID Connect (Authentication + OAuth):
- Adds identity layer on top of OAuth 2.0
- ID Token contains user information
```

## Kerberos

```
+----------------------------------------------------------+
|                      KERBEROS                             |
+----------------------------------------------------------+
|                                                          |
|  Network authentication protocol using symmetric keys    |
|                                                          |
|  Components:                                             |
|  +----------------+                                      |
|  | Client (C)     | - User/process requesting service    |
|  +----------------+                                      |
|  | Auth Server(AS)| - Verifies user identity             |
|  +----------------+                                      |
|  | TGS            | - Issues service tickets             |
|  +----------------+                                      |
|  | Service (S)    | - Resource being accessed            |
|  +----------------+                                      |
|                                                          |
|  KDC = AS + TGS (Key Distribution Center)                |
|                                                          |
+----------------------------------------------------------+

Kerberos Authentication Flow:

1. Client --> AS: Request TGT (Ticket Granting Ticket)
   +--------+                        +--------+
   | Client | -------- ID_C -------> |   AS   |
   +--------+                        +--------+

2. AS --> Client: TGT + Session Key
   +--------+                        +--------+
   | Client | <------ TGT, K_C,TGS --|   AS   |
   +--------+  (encrypted with K_C)  +--------+

3. Client --> TGS: Request Service Ticket
   +--------+                        +--------+
   | Client | ----- TGT, Auth ----> |  TGS   |
   +--------+                        +--------+

4. TGS --> Client: Service Ticket
   +--------+                        +--------+
   | Client | <---- Ticket_S, K_C,S-|  TGS   |
   +--------+                        +--------+

5. Client --> Service: Access with Service Ticket
   +--------+                        +--------+
   | Client | ---- Ticket_S, Auth -->| Service|
   +--------+                        +--------+

6. Service --> Client: Service Response
   +--------+                        +--------+
   | Client | <---- Response --------| Service|
   +--------+                        +--------+
```

### Kerberos Tickets

```
TGT (Ticket Granting Ticket):
+----------------------------------+
| Client ID                        |
| TGS ID                           |
| Timestamp                        |
| Lifetime                         |
| Session Key (Client-TGS)         |
+----------------------------------+
Encrypted with TGS secret key

Service Ticket:
+----------------------------------+
| Client ID                        |
| Service ID                       |
| Timestamp                        |
| Lifetime                         |
| Session Key (Client-Service)     |
+----------------------------------+
Encrypted with Service secret key
```

## Certificate-Based Authentication

```
+----------------------------------------------------------+
|           CERTIFICATE-BASED AUTHENTICATION                |
+----------------------------------------------------------+
|                                                          |
|  Digital Certificate (X.509):                            |
|  +----------------------------------------+              |
|  | Version: 3                             |              |
|  | Serial Number: 1234567890              |              |
|  | Signature Algorithm: SHA256-RSA        |              |
|  | Issuer: CN=ExampleCA, O=Example        |              |
|  | Validity: 2024-01-01 to 2025-01-01     |              |
|  | Subject: CN=Alice, O=Company           |              |
|  | Public Key: RSA 2048-bit               |              |
|  | Extensions:                            |              |
|  |   - Key Usage: Digital Signature       |              |
|  |   - Subject Alt Name: alice@company    |              |
|  | Signature: [CA's digital signature]    |              |
|  +----------------------------------------+              |
|                                                          |
|  Authentication Process:                                 |
|  1. Client presents certificate                          |
|  2. Server verifies certificate chain                    |
|  3. Server challenges client with random data            |
|  4. Client signs challenge with private key              |
|  5. Server verifies signature with public key            |
|                                                          |
+----------------------------------------------------------+
```

## Exam Tips

1. **Authentication Factors:**
   - Know (password)
   - Have (token)
   - Are (biometrics)

2. **Password Security:**
   - Hash with salt
   - Never store plain text

3. **Biometrics:**
   - FAR = False Accept Rate
   - FRR = False Reject Rate
   - EER = Equal Error Rate

4. **MFA:** Combines multiple factors for stronger security

5. **Kerberos:** Uses tickets, symmetric keys, KDC (AS+TGS)

6. **SSO:** Single login for multiple applications

## Summary

```
+----------------------------------------------------------+
|               AUTHENTICATION SUMMARY                      |
+----------------------------------------------------------+
|                                                          |
|  FACTORS:                                                |
|  - Something you KNOW (password, PIN)                    |
|  - Something you HAVE (token, smart card)                |
|  - Something you ARE (biometrics)                        |
|                                                          |
|  PASSWORDS:                                              |
|  - Store as salted hashes                                |
|  - Use strong policies                                   |
|  - Implement account lockout                             |
|                                                          |
|  BIOMETRICS:                                             |
|  - Physiological (fingerprint, iris)                     |
|  - Behavioral (typing, voice)                            |
|  - Measure FAR, FRR, EER                                 |
|                                                          |
|  MFA: Combine 2+ factors                                 |
|  SSO: Single login, multiple apps                        |
|  KERBEROS: Ticket-based network authentication           |
|                                                          |
+----------------------------------------------------------+
```

## Key Takeaways

1. **Authentication** verifies identity; **Authorization** grants access
2. Use **multiple authentication factors** for better security
3. **Store passwords** as salted hashes, never plain text
4. **Biometric accuracy** measured by FAR, FRR, and EER
5. **MFA** significantly improves security
6. **SSO** improves user experience while maintaining security
7. **Kerberos** uses symmetric keys and tickets for network auth
8. **Certificates** provide strong authentication with PKI
