---
title: XML and Internet Databases
lastUpdated: 2024-01-15
---

# XML and Internet Databases

## Introduction to XML

**XML (eXtensible Markup Language)** is a markup language designed for storing and transporting structured data in a human-readable and machine-readable format.

### XML vs HTML

| Aspect | HTML | XML |
|--------|------|-----|
| **Purpose** | Display data | Store/transport data |
| **Tags** | Predefined | User-defined |
| **Case Sensitivity** | Case-insensitive | Case-sensitive |
| **Closing Tags** | Optional (some) | Required |
| **Focus** | Presentation | Content structure |

---

## XML Document Structure

### Well-Formed XML

```xml
<?xml version="1.0" encoding="UTF-8"?>
<!-- Root element -->
<bookstore>
    <!-- Child elements -->
    <book category="fiction">
        <title lang="en">The Great Novel</title>
        <author>John Smith</author>
        <year>2023</year>
        <price>29.99</price>
    </book>
    <book category="non-fiction">
        <title lang="en">Learning XML</title>
        <author>Jane Doe</author>
        <year>2022</year>
        <price>39.99</price>
    </book>
</bookstore>
```

### XML Rules for Well-Formedness

```
+--------------------------------------------------+
|           Well-Formed XML Rules                  |
+--------------------------------------------------+
| 1. Must have exactly one root element            |
| 2. All elements must have closing tags           |
| 3. Tags are case-sensitive                       |
| 4. Elements must be properly nested              |
| 5. Attribute values must be quoted               |
| 6. Special characters must be escaped            |
+--------------------------------------------------+

Special Characters:
&lt;    <
&gt;    >
&amp;   &
&apos;  '
&quot;  "
```

---

## XML Schema (XSD)

### Purpose of Schema

```
+------------------+     +-----------------+
| XML Document     | --> | Schema (XSD)    |
| (Instance)       |     | (Blueprint)     |
+------------------+     +-----------------+
        |                        |
        v                        v
+--------------------------------------------------+
|              Validation                          |
| Is the XML document valid according to schema?   |
+--------------------------------------------------+
```

### XML Schema Example

```xml
<?xml version="1.0"?>
<xs:schema xmlns:xs="http://www.w3.org/2001/XMLSchema">

    <!-- Define complex type for book -->
    <xs:element name="bookstore">
        <xs:complexType>
            <xs:sequence>
                <xs:element name="book" maxOccurs="unbounded">
                    <xs:complexType>
                        <xs:sequence>
                            <xs:element name="title" type="xs:string"/>
                            <xs:element name="author" type="xs:string"/>
                            <xs:element name="year" type="xs:integer"/>
                            <xs:element name="price" type="xs:decimal"/>
                        </xs:sequence>
                        <xs:attribute name="category" type="xs:string" use="required"/>
                    </xs:complexType>
                </xs:element>
            </xs:sequence>
        </xs:complexType>
    </xs:element>

</xs:schema>
```

### XSD Data Types

| Category | Types |
|----------|-------|
| **String** | string, normalizedString, token |
| **Numeric** | integer, decimal, float, double |
| **Date/Time** | date, time, dateTime, duration |
| **Boolean** | boolean |
| **Binary** | base64Binary, hexBinary |

---

## DTD (Document Type Definition)

### DTD Example

```xml
<!DOCTYPE bookstore [
    <!ELEMENT bookstore (book+)>
    <!ELEMENT book (title, author, year, price)>
    <!ELEMENT title (#PCDATA)>
    <!ELEMENT author (#PCDATA)>
    <!ELEMENT year (#PCDATA)>
    <!ELEMENT price (#PCDATA)>
    <!ATTLIST book category CDATA #REQUIRED>
]>
```

### DTD vs XSD

| Feature | DTD | XSD |
|---------|-----|-----|
| **Syntax** | SGML-based | XML-based |
| **Data Types** | Limited | Rich type system |
| **Namespaces** | No support | Full support |
| **Extensibility** | Limited | Highly extensible |
| **Readability** | Less | More (XML syntax) |

---

## XPath

**XPath** is a query language for selecting nodes from XML documents.

### XPath Expressions

```xml
<!-- Sample XML -->
<bookstore>
    <book category="fiction">
        <title>Novel A</title>
        <price>25.00</price>
    </book>
    <book category="tech">
        <title>XML Guide</title>
        <price>45.00</price>
    </book>
</bookstore>
```

### XPath Syntax

| Expression | Description | Example |
|------------|-------------|---------|
| `/` | Root node | `/bookstore` |
| `//` | Any descendant | `//title` |
| `.` | Current node | `.//price` |
| `..` | Parent node | `../author` |
| `@` | Attribute | `@category` |
| `*` | Any element | `/bookstore/*` |
| `[]` | Predicate | `book[1]` |

### XPath Examples

```xpath
# Select all book titles
/bookstore/book/title

# Select all titles (anywhere in document)
//title

# Select the first book
/bookstore/book[1]

# Select books with category='fiction'
/bookstore/book[@category='fiction']

# Select books with price > 30
/bookstore/book[price > 30]

# Select title of fiction books
/bookstore/book[@category='fiction']/title

# Select last book
/bookstore/book[last()]

# Select first two books
/bookstore/book[position() <= 2]
```

### XPath Axes

```
Axis Relationships:
                    ancestor
                       |
        preceding  <- self -> following
                       |
                   descendant

ancestor::      - All ancestors
descendant::    - All descendants
following::     - Everything after closing tag
preceding::     - Everything before opening tag
parent::        - Parent node
child::         - Child nodes
sibling::       - Same-level nodes
```

---

## XQuery

**XQuery** is a query language designed to query XML data, similar to SQL for relational databases.

### XQuery Syntax (FLWOR)

```
FLWOR Expression:
- For: Iterate over sequences
- Let: Bind variables
- Where: Filter results
- Order by: Sort results
- Return: Construct output
```

### XQuery Examples

```xquery
(: Select all book titles :)
for $book in doc("bookstore.xml")//book
return $book/title

(: Select fiction books with price < 30 :)
for $book in doc("bookstore.xml")//book
where $book/@category = "fiction"
  and $book/price < 30
return $book/title

(: Construct new XML :)
<result>
{
  for $book in doc("bookstore.xml")//book
  where $book/price > 20
  order by $book/price descending
  return
    <item>
      <name>{data($book/title)}</name>
      <cost>{data($book/price)}</cost>
    </item>
}
</result>

(: Aggregation :)
let $prices := doc("bookstore.xml")//book/price
return <stats>
    <count>{count($prices)}</count>
    <sum>{sum($prices)}</sum>
    <avg>{avg($prices)}</avg>
</stats>
```

### XQuery Functions

| Function | Description |
|----------|-------------|
| `count()` | Number of items |
| `sum()` | Sum of values |
| `avg()` | Average value |
| `min()`, `max()` | Minimum/Maximum |
| `string()` | Convert to string |
| `data()` | Extract typed value |
| `concat()` | Concatenate strings |
| `contains()` | String contains |

---

## XSLT (XSL Transformations)

**XSLT** transforms XML documents into other formats (HTML, text, another XML).

### XSLT Architecture

```
+----------------+     +----------------+     +----------------+
| XML Document   | --> |     XSLT       | --> | Output         |
| (Source)       |     | (Stylesheet)   |     | (HTML/XML/Text)|
+----------------+     +----------------+     +----------------+
```

### XSLT Example

```xml
<?xml version="1.0"?>
<xsl:stylesheet version="1.0"
    xmlns:xsl="http://www.w3.org/1999/XSL/Transform">

    <xsl:template match="/">
        <html>
            <body>
                <h2>Book Catalog</h2>
                <table border="1">
                    <tr>
                        <th>Title</th>
                        <th>Price</th>
                    </tr>
                    <xsl:for-each select="bookstore/book">
                        <tr>
                            <td><xsl:value-of select="title"/></td>
                            <td><xsl:value-of select="price"/></td>
                        </tr>
                    </xsl:for-each>
                </table>
            </body>
        </html>
    </xsl:template>

</xsl:stylesheet>
```

### XSLT Elements

| Element | Purpose |
|---------|---------|
| `<xsl:template>` | Define transformation rule |
| `<xsl:value-of>` | Extract node value |
| `<xsl:for-each>` | Iterate over nodes |
| `<xsl:if>` | Conditional processing |
| `<xsl:choose>` | Multiple conditions |
| `<xsl:sort>` | Sort nodes |
| `<xsl:apply-templates>` | Apply templates recursively |

---

## XML Databases

### Types of XML Databases

```
+--------------------------------------------------+
|             XML Database Types                    |
+--------------------------------------------------+
|                                                   |
|  +------------------+    +------------------+     |
|  | Native XML DB    |    | XML-Enabled RDBMS|     |
|  |                  |    |                  |     |
|  | - Store XML      |    | - Store XML in   |     |
|  |   natively       |    |   relational     |     |
|  | - XML query      |    |   columns        |     |
|  |   languages      |    | - SQL + XML      |     |
|  |                  |    |   extensions     |     |
|  +------------------+    +------------------+     |
|                                                   |
+--------------------------------------------------+
```

### Native XML Databases

| Database | Description |
|----------|-------------|
| **MarkLogic** | Enterprise NoSQL with XML |
| **eXist-db** | Open source XML database |
| **BaseX** | XQuery processor and database |
| **Sedna** | Free native XML DBMS |

### XML in Relational Databases

```sql
-- SQL Server: XML data type
CREATE TABLE Documents (
    doc_id INT PRIMARY KEY,
    doc_data XML
);

-- Insert XML
INSERT INTO Documents VALUES (
    1,
    '<book><title>XML Guide</title><price>29.99</price></book>'
);

-- Query XML with XQuery
SELECT doc_data.query('/book/title') AS Title
FROM Documents
WHERE doc_id = 1;

-- Query XML with value()
SELECT doc_data.value('(/book/price)[1]', 'decimal(10,2)') AS Price
FROM Documents;
```

### XML Storage Strategies

| Strategy | Description | Pros | Cons |
|----------|-------------|------|------|
| **CLOB/BLOB** | Store as text | Simple | No query support |
| **Shredded** | Map to tables | SQL queries | Complex mapping |
| **Native** | DOM/tree storage | XML queries | Specialized |
| **Hybrid** | Combination | Flexible | Complex |

---

## SQL/XML Standard

### XML Functions in SQL

```sql
-- XMLELEMENT: Create XML element
SELECT XMLELEMENT(NAME "book",
    XMLELEMENT(NAME "title", title),
    XMLELEMENT(NAME "author", author)
) FROM books;

-- XMLAGG: Aggregate XML
SELECT XMLAGG(
    XMLELEMENT(NAME "book",
        XMLELEMENT(NAME "title", title))
) FROM books;

-- XMLFOREST: Create multiple elements
SELECT XMLELEMENT(NAME "book",
    XMLFOREST(title, author, price)
) FROM books;

-- XMLQUERY: Execute XQuery
SELECT XMLQUERY('/bookstore/book/title'
    PASSING xml_column
    RETURNING CONTENT
) FROM documents;
```

---

## Internet Databases

### Web Database Architecture

```
+----------------+     +----------------+     +----------------+
|    Browser     | --> | Web Server     | --> | Database       |
|    (Client)    |     | (Apache/Nginx) |     | (MySQL/Oracle) |
+----------------+     +----------------+     +----------------+
        |                     |                      |
        |               +----------------+           |
        |               | App Server     |           |
        |               | (PHP/Java/.NET)|           |
        |               +----------------+           |
        |                     |                      |
        +<--------------------+<---------------------+
                 HTTP Response
```

### Three-Tier Architecture

```
+--------------------------------------------------+
|              Presentation Tier                    |
|  - Web browser                                   |
|  - Mobile app                                    |
|  - Desktop client                               |
+--------------------------------------------------+
                      |
+--------------------------------------------------+
|              Application Tier                     |
|  - Business logic                                |
|  - API endpoints                                 |
|  - Session management                            |
+--------------------------------------------------+
                      |
+--------------------------------------------------+
|              Data Tier                            |
|  - Database server                               |
|  - Data storage                                  |
|  - Query processing                              |
+--------------------------------------------------+
```

### RESTful APIs and Databases

```
REST Operations mapped to Database:
+--------+----------+----------------------+
| HTTP   | SQL      | Description          |
+--------+----------+----------------------+
| GET    | SELECT   | Retrieve data        |
| POST   | INSERT   | Create new record    |
| PUT    | UPDATE   | Update entire record |
| PATCH  | UPDATE   | Update partial       |
| DELETE | DELETE   | Remove record        |
+--------+----------+----------------------+
```

---

## JSON vs XML

### Comparison

```json
// JSON
{
  "bookstore": {
    "book": [
      {
        "category": "fiction",
        "title": "Novel A",
        "price": 25.00
      }
    ]
  }
}
```

```xml
<!-- XML -->
<bookstore>
    <book category="fiction">
        <title>Novel A</title>
        <price>25.00</price>
    </book>
</bookstore>
```

| Aspect | JSON | XML |
|--------|------|-----|
| **Readability** | More compact | Verbose |
| **Schema** | JSON Schema | XSD, DTD |
| **Data Types** | Native types | All strings |
| **Comments** | Not supported | Supported |
| **Namespaces** | Not supported | Supported |
| **Processing** | Fast | Slower |
| **Use Case** | APIs, web | Documents, configs |

---

## Previous Year Questions

> **UGC-NET 2023**: Which XPath expression selects all book elements?
>
> **Answer**: //book

> **UGC-NET 2022**: XSLT is used for:
>
> **Answer**: Transforming XML documents into other formats

> **GATE 2021**: The FLWOR expression in XQuery stands for:
>
> **Answer**: For, Let, Where, Order by, Return

> **UGC-NET 2020**: DTD is used for:
>
> **Answer**: Defining the structure and rules of an XML document

---

## Key Points to Remember

1. **XML** is extensible and self-describing
2. **XSD** provides rich data type validation
3. **XPath** selects nodes using path expressions
4. **XQuery** is SQL-equivalent for XML (FLWOR)
5. **XSLT** transforms XML to other formats
6. **Native XML databases** store XML in tree structure
7. **SQL/XML** integrates XML with relational databases
8. **JSON** is preferred for APIs due to simplicity

---

*Add your own notes below:*

