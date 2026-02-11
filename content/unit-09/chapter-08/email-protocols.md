---
title: Email Protocols
lastUpdated: 2024-01-15
---

# Email Protocols

## Overview

Email uses different protocols for sending and receiving.

```
Sender -> [SMTP] -> Mail Server A -> [SMTP] -> Mail Server B -> [POP3/IMAP] -> Receiver
```

---

## SMTP (Simple Mail Transfer Protocol)

### Overview

| Feature | Description |
|---------|-------------|
| Port | 25 (plain), 587 (submission), 465 (SSL) |
| Transport | TCP |
| Function | Push protocol (sending mail) |

### SMTP Commands

| Command | Description |
|---------|-------------|
| HELO/EHLO | Identify sender |
| MAIL FROM | Sender address |
| RCPT TO | Recipient address |
| DATA | Start message body |
| QUIT | End session |

### SMTP Session

```
Client: HELO client.com
Server: 250 Hello

Client: MAIL FROM:<a@client.com>
Server: 250 OK

Client: RCPT TO:<b@server.com>
Server: 250 OK

Client: DATA
Server: 354 Start mail input
Client: Subject: Test
Client: Message body
Client: .
Server: 250 Message accepted

Client: QUIT
Server: 221 Bye
```

---

## POP3 (Post Office Protocol v3)

### Overview

| Feature | Description |
|---------|-------------|
| Port | 110 (plain), 995 (SSL) |
| Transport | TCP |
| Function | Download and delete |

### POP3 Commands

| Command | Description |
|---------|-------------|
| USER | Username |
| PASS | Password |
| STAT | Mailbox status |
| LIST | List messages |
| RETR | Retrieve message |
| DELE | Delete message |
| QUIT | End session |

---

## IMAP (Internet Message Access Protocol)

### Overview

| Feature | Description |
|---------|-------------|
| Port | 143 (plain), 993 (SSL) |
| Transport | TCP |
| Function | Server-side storage, sync |

### POP3 vs IMAP

| Feature | POP3 | IMAP |
|---------|------|------|
| Storage | Local | Server |
| Multiple devices | Difficult | Easy |
| Folders | No | Yes |
| Partial download | No | Yes |
| Offline access | Yes | Limited |

---

## MIME (Multipurpose Internet Mail Extensions)

Extends email for:
- Non-ASCII text
- Attachments
- Multiple parts
- Different content types

### MIME Headers

| Header | Description |
|--------|-------------|
| Content-Type | Media type |
| Content-Transfer-Encoding | Encoding method |
| Content-Disposition | Attachment info |

---

## Email Architecture

```
MUA (Mail User Agent)     -> Email client
MSA (Mail Submission Agent) -> Receives from MUA
MTA (Mail Transfer Agent)  -> Transfers between servers
MDA (Mail Delivery Agent)  -> Delivers to mailbox
```

---

## Previous Year Questions

> **GATE 2022**: Protocol for sending email:
>
> **Answer**: **SMTP**

> **UGC-NET 2022**: IMAP port:
>
> **Answer**: **143** (or 993 for IMAPS)

---

*Add your own notes below:*
