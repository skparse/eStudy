---
title: "System Threats"
lastUpdated: "2026-02-10"
---

# System Threats

## Introduction to System Threats

**System threats** are potential dangers that can compromise the security, integrity, or availability of computer systems and their data.

```
+----------------------------------------------------------+
|                    THREAT LANDSCAPE                       |
+----------------------------------------------------------+
|                                                          |
|  +------------------+  +------------------+              |
|  | External Threats |  | Internal Threats |              |
|  +------------------+  +------------------+              |
|  | - Hackers        |  | - Malicious      |              |
|  | - Malware        |  |   insiders       |              |
|  | - DoS attacks    |  | - Accidental     |              |
|  | - Phishing       |  |   errors         |              |
|  +------------------+  +------------------+              |
|                                                          |
|  Security Goals Under Threat:                            |
|  +-------------+  +-------------+  +-------------+       |
|  |Confidential-|  | Integrity   |  |Availability |       |
|  |    ity      |  |             |  |             |       |
|  +-------------+  +-------------+  +-------------+       |
|                                                          |
+----------------------------------------------------------+
```

## Classification of Threats

### By Target

```
+------------------+------------------+------------------+
| CONFIDENTIALITY  |   INTEGRITY      |  AVAILABILITY    |
+------------------+------------------+------------------+
| Unauthorized     | Unauthorized     | Denial of        |
| disclosure       | modification     | service          |
|                  |                  |                  |
| - Data theft     | - Data tampering | - System crash   |
| - Eavesdropping  | - Malware        | - Resource       |
| - Interception   | - Man-in-middle  |   exhaustion     |
+------------------+------------------+------------------+
```

### Threat Categories

```
+----------------------------------------------------------+
|               THREAT CATEGORIES                           |
+----------------------------------------------------------+
|                                                          |
|  1. PROGRAM THREATS                                      |
|     - Malicious code that exploits system vulnerabilities|
|     - Examples: Virus, Worm, Trojan, Ransomware          |
|                                                          |
|  2. SYSTEM THREATS                                       |
|     - Attacks on system services and resources           |
|     - Examples: DoS, Buffer overflow, Privilege escalation|
|                                                          |
|  3. NETWORK THREATS                                      |
|     - Attacks via network communication                  |
|     - Examples: MITM, Sniffing, Spoofing                 |
|                                                          |
+----------------------------------------------------------+
```

## Program Threats (Malware)

### 1. Virus

```
+----------------------------------------------------------+
|                        VIRUS                              |
+----------------------------------------------------------+
|                                                          |
|  A virus attaches itself to legitimate programs and      |
|  replicates when the host program executes.              |
|                                                          |
|  Infection Process:                                      |
|                                                          |
|  Clean Program          Infected Program                 |
|  +----------+           +----------+                     |
|  |  Code    |           |  Virus   | <-- Virus code      |
|  |          |   --->    |  Code    |                     |
|  |          |           +----------+                     |
|  |          |           |  Original|                     |
|  +----------+           |  Code    |                     |
|                         +----------+                     |
|                                                          |
|  Virus Lifecycle:                                        |
|  1. Dormant Phase - Idle, waiting for trigger            |
|  2. Propagation Phase - Copying to other programs        |
|  3. Triggering Phase - Activation by event               |
|  4. Execution Phase - Payload delivery                   |
|                                                          |
+----------------------------------------------------------+
```

**Types of Viruses:**

| Type | Description | Hiding Location |
|------|-------------|-----------------|
| Boot Sector | Infects boot record | MBR/Boot sector |
| File Infector | Attaches to executables | .exe, .com files |
| Macro Virus | Infects documents | Word, Excel macros |
| Polymorphic | Changes signature | Self-modifying |
| Metamorphic | Rewrites itself | Completely changes |
| Stealth | Hides from detection | Intercepts system calls |

### 2. Worm

```
+----------------------------------------------------------+
|                        WORM                               |
+----------------------------------------------------------+
|                                                          |
|  A worm is self-replicating malware that spreads         |
|  independently through networks without host program.     |
|                                                          |
|  Propagation:                                            |
|                                                          |
|  +------+    Network    +------+    Network    +------+  |
|  |System| ------------> |System| ------------> |System|  |
|  |  A   |    Worm       |  B   |    Worm       |  C   |  |
|  +------+    Spreads    +------+    Spreads    +------+  |
|     |                      |                      |      |
|     v                      v                      v      |
|  Infected              Infected              Infected    |
|                                                          |
|  Unlike virus:                                           |
|  - Does NOT need host program                            |
|  - Spreads automatically via network                     |
|  - Exploits vulnerabilities                              |
|                                                          |
+----------------------------------------------------------+
```

**Virus vs Worm:**

| Feature | Virus | Worm |
|---------|-------|------|
| Host needed | Yes | No |
| Spread method | User action | Automatic |
| Network use | Optional | Primary |
| Speed | Slow | Fast |
| Example | Melissa | Morris Worm |

### 3. Trojan Horse

```
+----------------------------------------------------------+
|                    TROJAN HORSE                           |
+----------------------------------------------------------+
|                                                          |
|  A Trojan disguises as legitimate software but contains  |
|  hidden malicious functionality.                         |
|                                                          |
|  User Perspective:        Actual Contents:               |
|  +----------------+       +----------------+             |
|  |   Free Game    |       |   Free Game    |             |
|  |    Download    |       |  + Keylogger   |             |
|  |                |       |  + Backdoor    |             |
|  |  Looks normal! |       |  + Spyware     |             |
|  +----------------+       +----------------+             |
|                                                          |
|  Common Trojan Types:                                    |
|  - RAT (Remote Access Trojan): Gives attacker control    |
|  - Banking Trojan: Steals financial credentials          |
|  - Downloader: Downloads other malware                   |
|  - Dropper: Installs malware on system                   |
|                                                          |
+----------------------------------------------------------+
```

### 4. Ransomware

```
+----------------------------------------------------------+
|                     RANSOMWARE                            |
+----------------------------------------------------------+
|                                                          |
|  Ransomware encrypts victim's data and demands payment.  |
|                                                          |
|  Attack Flow:                                            |
|                                                          |
|  1. INFECTION                                            |
|     +-------------+                                      |
|     | Phishing    |                                      |
|     | Exploit     |                                      |
|     | Download    |                                      |
|     +-------------+                                      |
|            |                                             |
|            v                                             |
|  2. ENCRYPTION                                           |
|     +-------------+                                      |
|     | Files  ---> | Encrypted |                          |
|     | Documents   | Data      |                          |
|     | Database    | $%#@!     |                          |
|     +-------------+                                      |
|            |                                             |
|            v                                             |
|  3. RANSOM DEMAND                                        |
|     +-----------------------------+                      |
|     | YOUR FILES ARE ENCRYPTED!   |                      |
|     | Pay 2 BTC to recover        |                      |
|     | Deadline: 72 hours          |                      |
|     +-----------------------------+                      |
|                                                          |
|  Examples: WannaCry, NotPetya, Locky, CryptoLocker       |
|                                                          |
+----------------------------------------------------------+
```

### 5. Spyware and Adware

```
Spyware:
+---------------------------+
| Monitors user activity    |
| - Keystrokes              |
| - Browsing history        |
| - Personal information    |
| - Screen captures         |
+---------------------------+

Adware:
+---------------------------+
| Displays unwanted ads     |
| - Pop-ups                 |
| - Banner ads              |
| - Redirects               |
| May collect browsing data |
+---------------------------+
```

### 6. Rootkit

```
+----------------------------------------------------------+
|                       ROOTKIT                             |
+----------------------------------------------------------+
|                                                          |
|  A rootkit hides malware presence by modifying system    |
|  components at deep levels.                              |
|                                                          |
|  Types by Level:                                         |
|                                                          |
|  +------------------------+                              |
|  | Application Level     | - Modifies applications      |
|  +------------------------+                              |
|  | Library Level         | - Intercepts library calls   |
|  +------------------------+                              |
|  | Kernel Level          | - Modifies kernel            |
|  +------------------------+                              |
|  | Boot Level (Bootkit)  | - Infects boot process       |
|  +------------------------+                              |
|  | Firmware Level        | - Persists in BIOS/UEFI      |
|  +------------------------+                              |
|                                                          |
|  Detection is difficult at lower levels                  |
|                                                          |
+----------------------------------------------------------+
```

## System Threats

### 1. Buffer Overflow

```
+----------------------------------------------------------+
|                   BUFFER OVERFLOW                         |
+----------------------------------------------------------+
|                                                          |
|  Buffer overflow occurs when data exceeds buffer size    |
|  and overwrites adjacent memory.                         |
|                                                          |
|  Normal Operation:        Buffer Overflow:               |
|  +---------------+        +---------------+              |
|  | Return Addr   |        | Malicious Addr| <-- Modified |
|  +---------------+        +---------------+              |
|  | Saved EBP     |        |  Overwritten  |              |
|  +---------------+        +---------------+              |
|  | Buffer[8]     |        | AAAAAAAAAAAAA |              |
|  | "Hello"       |        | AAAAAAAAAAAAA | <-- Overflow |
|  +---------------+        +---------------+              |
|                                                          |
|  Vulnerable Code:                                        |
|  char buffer[8];                                         |
|  gets(buffer);  // No bounds checking!                   |
|                                                          |
|  Input: "AAAAAAAAAAAAAAAAAAAAAAAA" (24 A's)             |
|  Result: Overwrites return address                       |
|                                                          |
+----------------------------------------------------------+
```

**Types of Buffer Overflow:**

| Type | Target | Example |
|------|--------|---------|
| Stack Overflow | Stack memory | Local variables |
| Heap Overflow | Heap memory | Dynamic allocation |
| Integer Overflow | Integer bounds | Counter wraparound |
| Format String | printf() | %n write |

**Protection Mechanisms:**
- Stack canaries (stack protector)
- ASLR (Address Space Layout Randomization)
- DEP/NX (Data Execution Prevention)
- Safe functions (strncpy vs strcpy)

### 2. Privilege Escalation

```
+----------------------------------------------------------+
|               PRIVILEGE ESCALATION                        |
+----------------------------------------------------------+
|                                                          |
|  Gaining higher privileges than authorized               |
|                                                          |
|  Horizontal:              Vertical:                      |
|  Same level, different    Lower to higher privilege      |
|  user's access                                           |
|                                                          |
|  +-------+    +-------+   +-------+                      |
|  | User A| -> | User B|   | User  | ---> | Admin |       |
|  +-------+    +-------+   +-------+      +-------+       |
|                           Low privilege  High privilege  |
|                                                          |
|  Methods:                                                |
|  - Exploiting vulnerabilities                            |
|  - Misconfigured permissions                             |
|  - Password attacks                                      |
|  - Social engineering                                    |
|                                                          |
+----------------------------------------------------------+
```

### 3. Code Injection

```
+----------------------------------------------------------+
|                   CODE INJECTION                          |
+----------------------------------------------------------+
|                                                          |
|  SQL Injection:                                          |
|  +------------------------------------------+            |
|  | Login Form:                              |            |
|  | Username: admin' OR '1'='1              |            |
|  | Password: anything                       |            |
|  +------------------------------------------+            |
|                                                          |
|  Query becomes:                                          |
|  SELECT * FROM users WHERE                               |
|  username='admin' OR '1'='1' AND password='anything'     |
|                                                          |
|  '1'='1' is always true - bypasses authentication!       |
|                                                          |
|  Command Injection:                                      |
|  +------------------------------------------+            |
|  | Ping utility:                            |            |
|  | Host: 8.8.8.8; rm -rf /                 |            |
|  +------------------------------------------+            |
|                                                          |
|  Executes: ping 8.8.8.8; rm -rf /                       |
|                                                          |
+----------------------------------------------------------+
```

### 4. Denial of Service (DoS)

```
+----------------------------------------------------------+
|                DENIAL OF SERVICE (DoS)                    |
+----------------------------------------------------------+
|                                                          |
|  Goal: Make system/service unavailable to legitimate     |
|  users by overwhelming resources.                        |
|                                                          |
|  Simple DoS:                                             |
|    Attacker                    Server                    |
|    +------+                    +------+                  |
|    |      | ----Flood---->    |      |                  |
|    |      |     Requests      | Down |                  |
|    +------+                    +------+                  |
|                                                          |
|  Distributed DoS (DDoS):                                 |
|    Botnet                                                |
|    +------+                                              |
|    | Bot1 |---+                                          |
|    +------+   |                                          |
|    +------+   |    +------+                              |
|    | Bot2 |---+--->|Server| <-- Overwhelmed              |
|    +------+   |    +------+                              |
|    +------+   |                                          |
|    | Bot3 |---+                                          |
|    +------+                                              |
|                                                          |
+----------------------------------------------------------+
```

**DoS Attack Types:**

| Type | Method | Target |
|------|--------|--------|
| SYN Flood | TCP SYN packets | Connection table |
| UDP Flood | UDP packets | Bandwidth |
| HTTP Flood | HTTP requests | Web server |
| Ping of Death | Oversized ICMP | IP stack |
| Smurf Attack | ICMP broadcast | Network bandwidth |
| Slowloris | Slow HTTP | Web server connections |

## Network Threats

### 1. Man-in-the-Middle (MITM)

```
+----------------------------------------------------------+
|              MAN-IN-THE-MIDDLE ATTACK                     |
+----------------------------------------------------------+
|                                                          |
|  Normal Communication:                                   |
|  +--------+  <---------------->  +--------+              |
|  | Client |     Direct link      | Server |              |
|  +--------+                       +--------+              |
|                                                          |
|  MITM Attack:                                            |
|  +--------+   +----------+   +--------+                  |
|  | Client |<->| Attacker |<->| Server |                  |
|  +--------+   +----------+   +--------+                  |
|      |             |              |                      |
|      |  Thinks     |  Intercepts  |                      |
|      |  talking    |  Modifies    |                      |
|      |  to server  |  Relays      |                      |
|                                                          |
|  Attacker can:                                           |
|  - Read all communication                                |
|  - Modify messages                                       |
|  - Inject malicious content                              |
|                                                          |
+----------------------------------------------------------+
```

### 2. Spoofing Attacks

```
+----------------------------------+
| IP Spoofing                      |
| - Fake source IP address         |
| - Bypass IP-based authentication |
+----------------------------------+

+----------------------------------+
| MAC Spoofing                     |
| - Fake MAC address               |
| - Bypass MAC filtering           |
+----------------------------------+

+----------------------------------+
| ARP Spoofing                     |
| - Fake ARP responses             |
| - Redirect traffic               |
+----------------------------------+

+----------------------------------+
| DNS Spoofing                     |
| - Fake DNS responses             |
| - Redirect to malicious sites    |
+----------------------------------+

+----------------------------------+
| Email Spoofing                   |
| - Fake sender address            |
| - Phishing attacks               |
+----------------------------------+
```

### 3. Packet Sniffing

```
+----------------------------------------------------------+
|                   PACKET SNIFFING                         |
+----------------------------------------------------------+
|                                                          |
|  Network Segment                                         |
|  +----------------------------------------------------+ |
|  |                                                    | |
|  |   +------+  +------+  +------+  +------+          | |
|  |   | PC1  |  | PC2  |  | PC3  |  |Sniffer|         | |
|  |   +------+  +------+  +------+  +------+          | |
|  |      |         |         |          |             | |
|  |   ---+----+----+----+----+----+-----+---         | |
|  |           Network Hub/Switch                     | |
|  +----------------------------------------------------+ |
|                                                          |
|  Sniffer captures all packets in promiscuous mode        |
|                                                          |
|  Captured Data:                                          |
|  - Passwords (unencrypted)                               |
|  - Email content                                         |
|  - Web traffic                                           |
|  - Session tokens                                        |
|                                                          |
+----------------------------------------------------------+
```

## Social Engineering

```
+----------------------------------------------------------+
|                  SOCIAL ENGINEERING                       |
+----------------------------------------------------------+
|                                                          |
|  Manipulating people to divulge confidential info        |
|                                                          |
|  PHISHING:                                               |
|  +---------------------------------------------+         |
|  | From: security@bank-secure.com (fake)       |         |
|  | Subject: Urgent: Verify your account        |         |
|  |                                             |         |
|  | Click here to verify: [malicious link]      |         |
|  +---------------------------------------------+         |
|                                                          |
|  PRETEXTING:                                             |
|  - Creating fake scenario to extract info                |
|  - "I'm from IT, need your password for update"          |
|                                                          |
|  BAITING:                                                |
|  - Leaving infected USB drives                           |
|  - Promising free downloads                              |
|                                                          |
|  TAILGATING:                                             |
|  - Following authorized person into secure area          |
|                                                          |
+----------------------------------------------------------+
```

## Threat Mitigation

```
+----------------------------------------------------------+
|                 THREAT MITIGATION                         |
+----------------------------------------------------------+
|                                                          |
|  PREVENTION:                                             |
|  +------------------------+------------------------+     |
|  | Firewalls              | Antivirus/Antimalware |     |
|  | Access controls        | Encryption             |     |
|  | Security patches       | Input validation       |     |
|  | Security awareness     | Least privilege        |     |
|  +------------------------+------------------------+     |
|                                                          |
|  DETECTION:                                              |
|  +------------------------+------------------------+     |
|  | IDS/IPS                | Log monitoring         |     |
|  | SIEM systems           | Anomaly detection      |     |
|  | File integrity check   | Network monitoring     |     |
|  +------------------------+------------------------+     |
|                                                          |
|  RESPONSE:                                               |
|  +------------------------+------------------------+     |
|  | Incident response plan | Forensic analysis      |     |
|  | Backup/Recovery        | Patch management       |     |
|  | User notification      | Isolation/Quarantine   |     |
|  +------------------------+------------------------+     |
|                                                          |
+----------------------------------------------------------+
```

## Exam Tips

1. **Virus** needs host program; **Worm** spreads independently
2. **Trojan** disguises as legitimate software
3. **Buffer Overflow** overwrites adjacent memory
4. **DoS** makes services unavailable
5. **MITM** intercepts communication between parties
6. **Social Engineering** manipulates humans, not systems

**Common Questions:**
- Differentiate virus, worm, and Trojan
- Explain buffer overflow attack
- What is a DDoS attack?
- Types of spoofing attacks

## Summary

```
+----------------------------------------------------------+
|                 SYSTEM THREATS SUMMARY                    |
+----------------------------------------------------------+
|                                                          |
|  MALWARE:                                                |
|  - Virus: Self-replicating, needs host                   |
|  - Worm: Self-propagating via network                    |
|  - Trojan: Disguised malicious software                  |
|  - Ransomware: Encrypts data for ransom                  |
|  - Rootkit: Hides at system level                        |
|                                                          |
|  SYSTEM ATTACKS:                                         |
|  - Buffer Overflow: Memory corruption                    |
|  - Privilege Escalation: Gaining higher access           |
|  - Code Injection: SQL, Command injection                |
|  - DoS/DDoS: Service unavailability                      |
|                                                          |
|  NETWORK ATTACKS:                                        |
|  - MITM: Intercepting communication                      |
|  - Spoofing: Faking identity                             |
|  - Sniffing: Capturing network traffic                   |
|                                                          |
+----------------------------------------------------------+
```

## Key Takeaways

1. **Malware** includes viruses, worms, Trojans, ransomware, and rootkits
2. **Viruses** need host programs; **worms** spread automatically
3. **Buffer overflow** exploits memory management errors
4. **DoS attacks** overwhelm system resources
5. **MITM attacks** intercept and potentially modify communications
6. **Social engineering** targets human vulnerabilities
7. **Defense in depth** combines multiple security layers
8. Regular updates and user awareness are critical
