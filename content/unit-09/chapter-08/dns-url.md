---
title: DNS and URL
lastUpdated: 2024-01-15
---

# DNS and URL

## Domain Name System (DNS)

### Overview

DNS translates domain names to IP addresses.

| Feature | Description |
|---------|-------------|
| Port | 53 |
| Transport | UDP (queries), TCP (zone transfers) |
| Structure | Hierarchical, distributed |

---

## DNS Hierarchy

```
                 . (Root)
                    |
    +------+--------+--------+------+
    |      |        |        |      |
   com    net      org      edu   (TLDs)
    |
  google
    |
   www
```

---

## DNS Record Types

| Type | Description | Example |
|------|-------------|---------|
| A | IPv4 address | google.com -> 142.250.x.x |
| AAAA | IPv6 address | IPv6 mapping |
| CNAME | Canonical name (alias) | www -> server |
| MX | Mail exchanger | Mail server |
| NS | Name server | DNS server |
| PTR | Reverse lookup | IP -> hostname |
| TXT | Text record | SPF, DKIM |
| SOA | Start of Authority | Zone info |

---

## DNS Resolution Process

1. Client queries Local DNS
2. Local DNS queries Root servers
3. Root refers to TLD servers
4. TLD refers to authoritative servers
5. Authoritative returns IP
6. Local DNS caches and returns to client

---

## DNS Caching

**TTL (Time To Live)**: How long to cache response

---

## URL (Uniform Resource Locator)

### URL Structure

```
protocol://hostname:port/path?query#fragment

Example:
https://www.example.com:443/page?id=123#section
```

| Component | Description |
|-----------|-------------|
| Protocol | http, https, ftp |
| Hostname | Domain name |
| Port | Optional (default 80/443) |
| Path | Resource location |
| Query | Parameters |
| Fragment | Page section |

---

## URI vs URL vs URN

| Term | Description |
|------|-------------|
| URI | Uniform Resource Identifier (superset) |
| URL | Uniform Resource Locator (location) |
| URN | Uniform Resource Name (name) |

---

## Previous Year Questions

> **GATE 2023**: DNS uses which port?
>
> **Answer**: **53**

> **UGC-NET 2021**: DNS 'A' record maps:
>
> **Answer**: **Domain name to IPv4 address**

---

*Add your own notes below:*
