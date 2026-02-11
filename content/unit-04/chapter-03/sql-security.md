---
title: SQL Injection and Security
lastUpdated: 2024-01-15
---

# SQL Injection and Security

## Introduction to Database Security

Database security involves protecting database integrity, confidentiality, and availability from unauthorized access, malicious attacks, and data breaches.

### Security Objectives (CIA Triad)

```
+------------------+
|  Confidentiality |  Only authorized users can access data
+------------------+
        |
+------------------+
|    Integrity     |  Data remains accurate and consistent
+------------------+
        |
+------------------+
|   Availability   |  Data accessible when needed
+------------------+
```

---

## SQL Injection Attacks

**SQL Injection** is a code injection technique that exploits vulnerabilities in applications by inserting malicious SQL statements through user input fields.

### How SQL Injection Works

```
Normal Query:
SELECT * FROM Users WHERE username = 'john' AND password = 'secret123'

Injected Query (Malicious Input: ' OR '1'='1):
SELECT * FROM Users WHERE username = '' OR '1'='1' AND password = '' OR '1'='1'

Result: Returns ALL users (bypasses authentication)
```

### Types of SQL Injection

| Type | Description | Example |
|------|-------------|---------|
| **In-band SQLi** | Attacker receives results in same channel | Error-based, Union-based |
| **Blind SQLi** | No visible error messages | Boolean-based, Time-based |
| **Out-of-band SQLi** | Results sent to external server | DNS, HTTP requests |

---

## In-band SQL Injection

### Error-Based SQL Injection

Exploits database error messages to extract information.

```sql
-- Attacker input
' AND 1=CONVERT(int, (SELECT TOP 1 table_name FROM information_schema.tables))--

-- Error message reveals table name
Conversion failed when converting the nvarchar value 'Users' to data type int.
```

### Union-Based SQL Injection

Uses UNION operator to combine results from injected query.

```sql
-- Original query
SELECT name, price FROM Products WHERE id = 1

-- Injected query
SELECT name, price FROM Products WHERE id = 1
UNION SELECT username, password FROM Users--

-- Result: Product data + User credentials
```

### Union Attack Requirements

1. Number of columns must match
2. Data types must be compatible
3. Know the table and column names

---

## Blind SQL Injection

### Boolean-Based Blind SQLi

Infers information from true/false responses.

```sql
-- Test if first character of admin password is 'a'
' AND (SELECT SUBSTRING(password,1,1) FROM Users WHERE username='admin')='a'--

-- If page loads normally: first character IS 'a'
-- If page shows error: first character is NOT 'a'
```

### Time-Based Blind SQLi

Uses time delays to extract information.

```sql
-- MySQL: If admin exists, wait 5 seconds
' OR IF((SELECT COUNT(*) FROM Users WHERE username='admin')>0, SLEEP(5), 0)--

-- SQL Server
'; IF (SELECT COUNT(*) FROM Users WHERE username='admin')>0 WAITFOR DELAY '0:0:5'--
```

---

## SQL Injection Attack Scenarios

### Authentication Bypass

```sql
-- Login form vulnerable query
SELECT * FROM Users WHERE username = '$user' AND password = '$pass'

-- Attacker input for username: admin'--
-- Resulting query
SELECT * FROM Users WHERE username = 'admin'--' AND password = 'anything'

-- Comment (--) ignores password check
```

### Data Extraction

```sql
-- Extract database version
' UNION SELECT NULL, @@version--

-- Extract table names
' UNION SELECT NULL, table_name FROM information_schema.tables--

-- Extract column names
' UNION SELECT NULL, column_name FROM information_schema.columns WHERE table_name='Users'--
```

### Data Modification

```sql
-- Delete all records
'; DELETE FROM Users;--

-- Modify data
'; UPDATE Users SET role='admin' WHERE username='attacker';--

-- Drop table
'; DROP TABLE Users;--
```

---

## SQL Injection Prevention

### 1. Parameterized Queries (Prepared Statements)

**Most Effective Defense**

```java
// Vulnerable code
String query = "SELECT * FROM Users WHERE id = " + userId;

// Secure code (Java)
PreparedStatement stmt = conn.prepareStatement(
    "SELECT * FROM Users WHERE id = ?"
);
stmt.setInt(1, userId);
ResultSet rs = stmt.executeQuery();
```

```python
# Secure code (Python)
cursor.execute(
    "SELECT * FROM Users WHERE id = %s",
    (user_id,)
)
```

```csharp
// Secure code (C#)
SqlCommand cmd = new SqlCommand(
    "SELECT * FROM Users WHERE id = @id", conn
);
cmd.Parameters.AddWithValue("@id", userId);
```

### 2. Stored Procedures

```sql
-- Create secure stored procedure
CREATE PROCEDURE GetUser(@userId INT)
AS
BEGIN
    SELECT * FROM Users WHERE id = @userId
END

-- Call procedure (parameter automatically sanitized)
EXEC GetUser @userId = 5
```

### 3. Input Validation

```
+----------------------------------+
|       Input Validation           |
+----------------------------------+
| - Whitelist allowed characters   |
| - Validate data types            |
| - Check length limits            |
| - Reject special characters      |
| - Use regular expressions        |
+----------------------------------+
```

```python
# Example: Validate numeric input
import re

def validate_user_id(user_id):
    if re.match(r'^\d+$', user_id):
        return int(user_id)
    raise ValueError("Invalid user ID")
```

### 4. Escaping User Input

```php
// PHP: mysqli_real_escape_string
$username = mysqli_real_escape_string($conn, $_POST['username']);

// Note: Escaping is less secure than parameterized queries
```

### 5. Least Privilege Principle

```sql
-- Create restricted database user
CREATE USER 'app_user'@'localhost' IDENTIFIED BY 'password';

-- Grant only necessary permissions
GRANT SELECT, INSERT ON mydb.products TO 'app_user'@'localhost';
-- Don't grant DELETE, DROP, ALTER, etc.
```

---

## Database Security Best Practices

### Defense-in-Depth Strategy

```
+----------------------------------------+
|          Application Layer             |
|  - Input validation                    |
|  - Parameterized queries               |
+----------------------------------------+
              |
+----------------------------------------+
|          Database Layer                |
|  - Least privilege                     |
|  - Encryption                          |
+----------------------------------------+
              |
+----------------------------------------+
|          Network Layer                 |
|  - Firewall                            |
|  - VPN access                          |
+----------------------------------------+
              |
+----------------------------------------+
|          Physical Layer                |
|  - Secure data center                  |
|  - Access controls                     |
+----------------------------------------+
```

### Authentication and Authorization

| Mechanism | Description |
|-----------|-------------|
| **Strong Passwords** | Enforce complexity requirements |
| **Multi-Factor Auth** | Password + Token/Biometric |
| **Role-Based Access** | Permissions based on user role |
| **Row-Level Security** | Users see only their own data |

```sql
-- Role-Based Access Control (RBAC)
CREATE ROLE data_analyst;
GRANT SELECT ON sales_data TO data_analyst;

CREATE ROLE data_admin;
GRANT ALL PRIVILEGES ON sales_data TO data_admin;

-- Assign role to user
GRANT data_analyst TO john_doe;
```

### Data Encryption

```
+------------------+----------------------------------+
|    At Rest       |    In Transit                    |
+------------------+----------------------------------+
| - TDE            | - SSL/TLS connections            |
| - Column-level   | - Encrypted backups              |
| - Disk encryption| - VPN tunnels                    |
+------------------+----------------------------------+
```

```sql
-- SQL Server: Transparent Data Encryption (TDE)
CREATE DATABASE ENCRYPTION KEY
WITH ALGORITHM = AES_256
ENCRYPTION BY SERVER CERTIFICATE MyServerCert;

ALTER DATABASE MyDB SET ENCRYPTION ON;

-- Column-level encryption
CREATE SYMMETRIC KEY SSN_Key
WITH ALGORITHM = AES_256
ENCRYPTION BY CERTIFICATE MyCert;

UPDATE Users
SET SSN_Encrypted = ENCRYPTBYKEY(KEY_GUID('SSN_Key'), SSN);
```

---

## Auditing and Monitoring

### Database Audit Logs

```sql
-- SQL Server: Create audit
CREATE SERVER AUDIT SecurityAudit
TO FILE (FILEPATH = 'C:\Audits\');

CREATE DATABASE AUDIT SPECIFICATION AuditSpec
FOR SERVER AUDIT SecurityAudit
ADD (SELECT, INSERT, UPDATE, DELETE ON Users BY PUBLIC);
```

### Key Audit Events

| Event Type | Description |
|------------|-------------|
| Login attempts | Successful and failed logins |
| Schema changes | DDL operations (CREATE, ALTER, DROP) |
| Data access | Sensitive data queries |
| Permission changes | GRANT, REVOKE operations |
| Privilege escalation | Role modifications |

---

## Web Application Firewalls (WAF)

### WAF Detection Rules

```
+------------------------------------------+
|            WAF Rule Examples             |
+------------------------------------------+
| Block requests containing:               |
| - UNION SELECT                           |
| - OR 1=1                                 |
| - ' OR '                                 |
| - DROP TABLE                             |
| - --  (SQL comment)                      |
| - /*  */ (Block comment)                 |
| - EXEC xp_                               |
| - information_schema                     |
+------------------------------------------+
```

---

## Security Testing

### SQL Injection Testing Tools

| Tool | Purpose |
|------|---------|
| **SQLMap** | Automated SQL injection detection |
| **Burp Suite** | Web vulnerability scanner |
| **OWASP ZAP** | Security testing proxy |
| **Havij** | SQL injection exploitation |

### Manual Testing Payloads

```sql
-- Basic tests
'
''
`
"
;
' OR '1'='1
' OR '1'='1'--
' OR 1=1--
" OR ""="
' AND '1'='2

-- Time-based tests
'; WAITFOR DELAY '0:0:5'--
' OR SLEEP(5)--
```

---

## Comparison: Security Measures

| Measure | Protection Level | Implementation Effort |
|---------|------------------|----------------------|
| Parameterized Queries | High | Low |
| Stored Procedures | High | Medium |
| Input Validation | Medium | Medium |
| WAF | Medium | Low |
| Escaping | Low | Low |

---

## Common Vulnerabilities and Exposures

### OWASP Top 10 (Database Related)

| Rank | Vulnerability | Prevention |
|------|---------------|------------|
| 1 | Injection | Parameterized queries |
| 2 | Broken Authentication | MFA, session management |
| 3 | Sensitive Data Exposure | Encryption |
| 7 | Cross-Site Scripting | Input sanitization |

---

## Security Compliance Standards

| Standard | Focus Area |
|----------|------------|
| **PCI DSS** | Payment card data protection |
| **HIPAA** | Healthcare data privacy |
| **GDPR** | Personal data protection (EU) |
| **SOX** | Financial data integrity |
| **ISO 27001** | Information security management |

---

## Quick Reference: Security Checklist

```
[ ] Use parameterized queries for all database operations
[ ] Implement input validation on all user inputs
[ ] Apply least privilege principle for database users
[ ] Enable encryption for sensitive data (at rest and in transit)
[ ] Configure database audit logging
[ ] Keep database software updated with security patches
[ ] Use secure network configurations (firewall, VPN)
[ ] Implement Web Application Firewall (WAF)
[ ] Regular security assessments and penetration testing
[ ] Have incident response plan ready
```

---

## Previous Year Questions

> **UGC-NET 2023**: Which of the following is the most effective method to prevent SQL injection attacks?
>
> **Answer**: Parameterized queries (Prepared statements)

> **UGC-NET 2022**: SQL injection attacks can be prevented by:
>
> **Answer**: Using prepared statements, input validation, and stored procedures

> **GATE 2021**: A SQL injection attack occurs when:
>
> **Answer**: User input is directly concatenated into SQL queries without proper sanitization

> **UGC-NET 2020**: The OWASP Top 10 lists which vulnerability as most critical?
>
> **Answer**: Injection vulnerabilities (including SQL injection)

---

## Key Points to Remember

1. **SQL Injection** is the most common database attack vector
2. **Parameterized queries** provide the strongest defense
3. **Defense-in-depth** uses multiple security layers
4. **Least privilege** limits damage from successful attacks
5. **Encryption** protects data confidentiality
6. **Auditing** enables detection and forensic analysis
7. **Regular testing** identifies vulnerabilities before attackers

---

*Add your own notes below:*

