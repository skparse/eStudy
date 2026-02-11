---
title: FTP and TELNET
lastUpdated: 2024-01-15
---

# FTP and TELNET

## FTP (File Transfer Protocol)

### Overview

| Feature | Description |
|---------|-------------|
| Control Port | 21 |
| Data Port | 20 (active mode) |
| Transport | TCP |
| Connections | Two (control + data) |

### FTP Architecture

```
Client                         Server
+--------+                    +--------+
|        |===Control (21)===>| Control|
|  FTP   |    Commands       |   PI   |
| Client |                   +--------+
|        |===Data (20)======>|  Data  |
|        |    File transfer  |   DTP  |
+--------+                    +--------+
```

### FTP Modes

**Active Mode**:
- Client sends PORT command
- Server connects to client on specified port
- Problem: Client firewall may block

**Passive Mode**:
- Client sends PASV command
- Server provides port number
- Client connects to server
- Better for firewalls

### FTP Commands

| Command | Description |
|---------|-------------|
| USER | Username |
| PASS | Password |
| LIST | List files |
| RETR | Download file |
| STOR | Upload file |
| DELE | Delete file |
| MKD | Make directory |
| PWD | Print directory |
| QUIT | Close connection |
| PORT | Active mode port |
| PASV | Passive mode |

### FTP Response Codes

| Code | Description |
|------|-------------|
| 1xx | Positive preliminary |
| 2xx | Positive completion |
| 3xx | Positive intermediate |
| 4xx | Transient negative |
| 5xx | Permanent negative |

---

## SFTP and FTPS

| Protocol | Security |
|----------|----------|
| FTP | None (plain text) |
| FTPS | FTP over SSL/TLS |
| SFTP | FTP over SSH (port 22) |

---

## TELNET

### Overview

| Feature | Description |
|---------|-------------|
| Port | 23 |
| Transport | TCP |
| Function | Remote terminal access |
| Security | None (plain text) |

### TELNET Operation

```
Client                         Server
+--------+                    +--------+
|Terminal|<====TCP (23)=====>| Server |
| Client |                    |  App   |
+--------+                    +--------+
```

### TELNET Commands

| Command | Description |
|---------|-------------|
| open | Connect to host |
| close | Close connection |
| quit | Exit telnet |
| send | Send special characters |

---

## SSH (Secure Shell)

Secure alternative to TELNET.

| Feature | SSH |
|---------|-----|
| Port | 22 |
| Encryption | Yes (AES, etc.) |
| Authentication | Password, Public key |
| Features | Remote login, file transfer, tunneling |

### SSH vs TELNET

| Feature | TELNET | SSH |
|---------|--------|-----|
| Port | 23 | 22 |
| Security | None | Encrypted |
| Authentication | Basic | Strong |
| Use | Legacy/Internal | Standard |

---

## TFTP (Trivial FTP)

| Feature | Description |
|---------|-------------|
| Port | 69 |
| Transport | UDP |
| Features | Simple, no auth, no directory listing |
| Use Case | Network booting, firmware updates |

### FTP vs TFTP

| Feature | FTP | TFTP |
|---------|-----|------|
| Transport | TCP | UDP |
| Authentication | Yes | No |
| Directory listing | Yes | No |
| File size | Any | Small |

---

## Previous Year Questions

> **UGC-NET 2022**: FTP uses how many connections?
>
> **Answer**: **Two** (control on 21, data on 20)

> **GATE 2022**: Secure alternative to TELNET:
>
> **Answer**: **SSH**

> **UGC-NET 2021**: TFTP uses which transport?
>
> **Answer**: **UDP** (port 69)

---

*Add your own notes below:*
