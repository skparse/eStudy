---
title: Application Protocols
lastUpdated: 2024-01-15
---

# Application Layer Protocols

## Overview

Application layer protocols provide network services directly to end-user applications.

---

## HTTP (Hypertext Transfer Protocol)

| Feature | Description |
|---------|-------------|
| Port | 80 (HTTP), 443 (HTTPS) |
| Transport | TCP |
| Type | Request-Response, Stateless |

### HTTP Methods

| Method | Description | Idempotent |
|--------|-------------|------------|
| GET | Retrieve resource | Yes |
| POST | Submit data | No |
| PUT | Update resource | Yes |
| DELETE | Remove resource | Yes |

### HTTP Status Codes

| Code | Description |
|------|-------------|
| 200 | OK |
| 301 | Moved Permanently |
| 400 | Bad Request |
| 401 | Unauthorized |
| 403 | Forbidden |
| 404 | Not Found |
| 500 | Internal Server Error |

### HTTP Versions

| Version | Features |
|---------|----------|
| HTTP/1.0 | Non-persistent |
| HTTP/1.1 | Persistent, pipelining |
| HTTP/2 | Binary, multiplexing |
| HTTP/3 | QUIC (UDP-based) |

---

## World Wide Web (WWW)

**Components**:
- Web browser (client)
- Web server
- HTTP/HTTPS protocol
- HTML documents
- URL addressing

---

## Previous Year Questions

> **UGC-NET 2023**: HTTP status 404 means:
>
> **Answer**: **Not Found**

> **GATE 2023**: HTTP uses:
>
> **Answer**: **TCP** (port 80/443)

---

*Add your own notes below:*
