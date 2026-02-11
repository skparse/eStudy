---
title: XML
lastUpdated: 2024-02-10
---

# XML (Extensible Markup Language)

**XML** is a markup language designed to store and transport data in a format that is both human-readable and machine-readable. Unlike HTML which defines how data looks, XML defines what data means through custom tags.

---

## XML vs HTML

```
XML vs HTML COMPARISON
=======================

+------------------------+------------------------+
|          XML           |          HTML          |
+------------------------+------------------------+
| Extensible (custom     | Fixed tags             |
| tags)                  |                        |
+------------------------+------------------------+
| Data description       | Data presentation      |
+------------------------+------------------------+
| Case sensitive         | Case insensitive       |
+------------------------+------------------------+
| Strict syntax          | Lenient syntax         |
+------------------------+------------------------+
| Must be well-formed    | Browsers fix errors    |
+------------------------+------------------------+
| Closing tags required  | Some tags self-close   |
+------------------------+------------------------+
```

---

## 1. XML Syntax and Structure

### Basic XML Document

```xml
<?xml version="1.0" encoding="UTF-8"?>
<!-- This is a comment -->
<bookstore>
    <book category="fiction">
        <title lang="en">The Great Gatsby</title>
        <author>F. Scott Fitzgerald</author>
        <year>1925</year>
        <price>10.99</price>
    </book>
    <book category="non-fiction">
        <title lang="en">A Brief History of Time</title>
        <author>Stephen Hawking</author>
        <year>1988</year>
        <price>15.99</price>
    </book>
</bookstore>
```

### XML Declaration

```xml
<?xml version="1.0" encoding="UTF-8" standalone="yes"?>

<!-- Components: -->
<!-- version: XML version (1.0 or 1.1) -->
<!-- encoding: Character encoding (UTF-8, UTF-16, ISO-8859-1) -->
<!-- standalone: yes/no - whether document needs external DTD -->
```

### XML Syntax Rules

```
XML SYNTAX RULES
=================

1. SINGLE ROOT ELEMENT
   <root>...</root>           Correct
   <a>...</a><b>...</b>       Incorrect (two roots)

2. PROPER NESTING
   <a><b></b></a>             Correct
   <a><b></a></b>             Incorrect

3. CLOSING TAGS REQUIRED
   <element>content</element>  Correct
   <element>content            Incorrect
   <br/>                       Self-closing OK

4. CASE SENSITIVE
   <Name> != <name> != <NAME>

5. ATTRIBUTE VALUES IN QUOTES
   <book id="1">              Correct
   <book id=1>                Incorrect

6. SPECIAL CHARACTERS (ENTITY REFERENCES)
   &lt;    <     Less than
   &gt;    >     Greater than
   &amp;   &     Ampersand
   &apos;  '     Apostrophe
   &quot;  "     Quotation mark

7. WHITESPACE IS PRESERVED
   In element content, spaces are significant
```

---

## 2. XML Elements and Attributes

### Elements

```xml
<!-- Simple element -->
<name>John Doe</name>

<!-- Empty element -->
<br/>
<image src="photo.jpg"/>

<!-- Nested elements -->
<person>
    <name>John</name>
    <age>30</age>
    <address>
        <city>New York</city>
        <country>USA</country>
    </address>
</person>

<!-- Element with mixed content -->
<paragraph>
    This is <bold>important</bold> text.
</paragraph>
```

### Attributes

```xml
<!-- Single attribute -->
<book isbn="978-0-13-468599-1">...</book>

<!-- Multiple attributes -->
<product id="P001" category="electronics" status="available">
    <name>Laptop</name>
</product>

<!-- When to use elements vs attributes -->

<!-- Use ELEMENTS for: -->
<person>
    <address>
        <street>123 Main St</street>
        <city>Boston</city>
    </address>
</person>

<!-- Use ATTRIBUTES for: -->
<!-- - Simple, atomic values -->
<!-- - IDs and references -->
<!-- - Metadata about elements -->
<file name="document.pdf" size="1024" type="application/pdf"/>
```

### Elements vs Attributes

| Aspect | Elements | Attributes |
|--------|----------|------------|
| Structure | Can contain other elements | Single values only |
| Multiple values | Allowed | Not allowed |
| Order | Significant | Not significant |
| Expandability | Easy to extend | Hard to extend |
| Readability | Better for complex data | Better for metadata |

---

## 3. DTD (Document Type Definition)

DTD defines the structure and legal elements of an XML document.

### Internal DTD

```xml
<?xml version="1.0"?>
<!DOCTYPE note [
    <!ELEMENT note (to, from, heading, body)>
    <!ELEMENT to (#PCDATA)>
    <!ELEMENT from (#PCDATA)>
    <!ELEMENT heading (#PCDATA)>
    <!ELEMENT body (#PCDATA)>
]>
<note>
    <to>Alice</to>
    <from>Bob</from>
    <heading>Reminder</heading>
    <body>Meeting at 3 PM</body>
</note>
```

### External DTD

```xml
<!-- File: note.dtd -->
<!ELEMENT note (to, from, heading, body)>
<!ELEMENT to (#PCDATA)>
<!ELEMENT from (#PCDATA)>
<!ELEMENT heading (#PCDATA)>
<!ELEMENT body (#PCDATA)>

<!-- File: note.xml -->
<?xml version="1.0"?>
<!DOCTYPE note SYSTEM "note.dtd">
<note>
    <to>Alice</to>
    <from>Bob</from>
    <heading>Reminder</heading>
    <body>Meeting at 3 PM</body>
</note>
```

### DTD Element Declarations

```dtd
<!-- Empty element -->
<!ELEMENT br EMPTY>

<!-- Any content -->
<!ELEMENT container ANY>

<!-- Text only -->
<!ELEMENT name (#PCDATA)>

<!-- Children (sequence) -->
<!ELEMENT book (title, author, price)>

<!-- Children (choice) -->
<!ELEMENT payment (cash | credit | check)>

<!-- Mixed content -->
<!ELEMENT paragraph (#PCDATA | bold | italic)*>

<!-- Cardinality indicators -->
<!ELEMENT library (book+)>    <!-- One or more -->
<!ELEMENT cart (item*)>       <!-- Zero or more -->
<!ELEMENT order (item?)>      <!-- Zero or one -->
```

### DTD Attribute Declarations

```dtd
<!ATTLIST element_name
    attribute_name type default_value
>

<!-- Attribute types -->
<!ATTLIST book
    isbn CDATA #REQUIRED          <!-- Required text -->
    category CDATA #IMPLIED       <!-- Optional text -->
    status CDATA "available"      <!-- Default value -->
    id ID #REQUIRED               <!-- Unique identifier -->
    ref IDREF #IMPLIED            <!-- Reference to ID -->
    type (fiction|non-fiction) "fiction"  <!-- Enumeration -->
>

<!-- Examples -->
<!ATTLIST person
    id ID #REQUIRED
    gender (male|female) #REQUIRED
    nationality CDATA "Unknown"
>
```

---

## 4. XML Schema (XSD)

XML Schema is more powerful than DTD, supports data types, and is written in XML.

### Basic Schema Structure

```xml
<?xml version="1.0"?>
<xs:schema xmlns:xs="http://www.w3.org/2001/XMLSchema">

    <!-- Simple element -->
    <xs:element name="name" type="xs:string"/>
    <xs:element name="age" type="xs:integer"/>
    <xs:element name="price" type="xs:decimal"/>
    <xs:element name="date" type="xs:date"/>

    <!-- Complex element -->
    <xs:element name="book">
        <xs:complexType>
            <xs:sequence>
                <xs:element name="title" type="xs:string"/>
                <xs:element name="author" type="xs:string"/>
                <xs:element name="year" type="xs:integer"/>
                <xs:element name="price" type="xs:decimal"/>
            </xs:sequence>
            <xs:attribute name="isbn" type="xs:string" use="required"/>
        </xs:complexType>
    </xs:element>

</xs:schema>
```

### XML Schema Data Types

| Category | Types |
|----------|-------|
| String | xs:string, xs:normalizedString, xs:token |
| Numeric | xs:integer, xs:decimal, xs:float, xs:double |
| Date/Time | xs:date, xs:time, xs:dateTime |
| Boolean | xs:boolean |
| Binary | xs:base64Binary, xs:hexBinary |
| URI | xs:anyURI |
| ID | xs:ID, xs:IDREF |

### Schema Restrictions

```xml
<!-- String with length restriction -->
<xs:element name="password">
    <xs:simpleType>
        <xs:restriction base="xs:string">
            <xs:minLength value="8"/>
            <xs:maxLength value="20"/>
        </xs:restriction>
    </xs:simpleType>
</xs:element>

<!-- Integer with range -->
<xs:element name="age">
    <xs:simpleType>
        <xs:restriction base="xs:integer">
            <xs:minInclusive value="0"/>
            <xs:maxInclusive value="120"/>
        </xs:restriction>
    </xs:simpleType>
</xs:element>

<!-- Pattern (regex) -->
<xs:element name="phone">
    <xs:simpleType>
        <xs:restriction base="xs:string">
            <xs:pattern value="\d{3}-\d{3}-\d{4}"/>
        </xs:restriction>
    </xs:simpleType>
</xs:element>

<!-- Enumeration -->
<xs:element name="size">
    <xs:simpleType>
        <xs:restriction base="xs:string">
            <xs:enumeration value="small"/>
            <xs:enumeration value="medium"/>
            <xs:enumeration value="large"/>
        </xs:restriction>
    </xs:simpleType>
</xs:element>
```

---

## 5. XPath (XML Path Language)

XPath is used to navigate through elements and attributes in XML documents.

```
XPATH SYNTAX
=============

/       Root or child separator
//      Descendant (any level)
.       Current node
..      Parent node
@       Attribute
*       Wildcard (any element)
@*      Any attribute
[]      Predicate (filter)
|       Union (OR)
```

### XPath Examples

```xml
<!-- Sample XML -->
<bookstore>
    <book category="fiction">
        <title lang="en">Harry Potter</title>
        <price>29.99</price>
    </book>
    <book category="non-fiction">
        <title lang="en">Learning XML</title>
        <price>39.95</price>
    </book>
</bookstore>
```

| XPath Expression | Result |
|-----------------|--------|
| `/bookstore` | Root bookstore element |
| `/bookstore/book` | All book children of bookstore |
| `//title` | All title elements anywhere |
| `/bookstore/book[1]` | First book element |
| `/bookstore/book[last()]` | Last book element |
| `//book[@category]` | Books with category attribute |
| `//book[@category='fiction']` | Fiction books |
| `//title[@lang='en']` | Titles with lang="en" |
| `//book/title \| //book/price` | All title and price elements |
| `//book[price>30]` | Books with price > 30 |
| `/bookstore/book/title/text()` | Text content of titles |

---

## 6. XSLT (XSL Transformations)

XSLT transforms XML documents into other formats (HTML, text, another XML).

### Basic XSLT Structure

```xml
<?xml version="1.0"?>
<xsl:stylesheet version="1.0"
    xmlns:xsl="http://www.w3.org/1999/XSL/Transform">

    <!-- Match root -->
    <xsl:template match="/">
        <html>
            <body>
                <h1>Book List</h1>
                <xsl:apply-templates select="bookstore/book"/>
            </body>
        </html>
    </xsl:template>

    <!-- Match book elements -->
    <xsl:template match="book">
        <div>
            <h2><xsl:value-of select="title"/></h2>
            <p>Author: <xsl:value-of select="author"/></p>
            <p>Price: $<xsl:value-of select="price"/></p>
        </div>
    </xsl:template>

</xsl:stylesheet>
```

### Common XSLT Elements

```xml
<!-- Output value -->
<xsl:value-of select="xpath-expression"/>

<!-- Apply templates -->
<xsl:apply-templates select="xpath-expression"/>

<!-- For-each loop -->
<xsl:for-each select="//book">
    <tr>
        <td><xsl:value-of select="title"/></td>
        <td><xsl:value-of select="price"/></td>
    </tr>
</xsl:for-each>

<!-- Sorting -->
<xsl:for-each select="//book">
    <xsl:sort select="price" data-type="number" order="ascending"/>
    <xsl:value-of select="title"/>
</xsl:for-each>

<!-- Conditional -->
<xsl:if test="price &gt; 30">
    <span class="expensive">Expensive!</span>
</xsl:if>

<!-- Choose (if-else) -->
<xsl:choose>
    <xsl:when test="price &lt; 20">Cheap</xsl:when>
    <xsl:when test="price &lt; 40">Moderate</xsl:when>
    <xsl:otherwise>Expensive</xsl:otherwise>
</xsl:choose>
```

---

## 7. XML Namespaces

Namespaces prevent naming conflicts when combining XML documents from different sources.

```xml
<?xml version="1.0"?>
<root xmlns:h="http://www.w3.org/TR/html4/"
      xmlns:f="http://www.example.com/furniture">

    <!-- HTML table -->
    <h:table>
        <h:tr>
            <h:td>Cell</h:td>
        </h:tr>
    </h:table>

    <!-- Furniture table -->
    <f:table>
        <f:name>Coffee Table</f:name>
        <f:width>80</f:width>
        <f:length>120</f:length>
    </f:table>

</root>

<!-- Default namespace -->
<table xmlns="http://www.w3.org/TR/html4/">
    <tr><td>Cell</td></tr>
</table>
```

---

## 8. XML Parsing

```
XML PARSING APPROACHES
=======================

+------------------+     +------------------+
|       DOM        |     |       SAX        |
+------------------+     +------------------+
| Tree-based       |     | Event-based      |
| Loads entire doc |     | Sequential read  |
| Random access    |     | Forward only     |
| Memory intensive |     | Memory efficient |
| Read/write       |     | Read only        |
+------------------+     +------------------+
```

### DOM Parsing (JavaScript Example)

```javascript
// Parse XML string
var parser = new DOMParser();
var xmlDoc = parser.parseFromString(xmlString, "text/xml");

// Access elements
var titles = xmlDoc.getElementsByTagName("title");
for (var i = 0; i < titles.length; i++) {
    console.log(titles[i].childNodes[0].nodeValue);
}

// Access attributes
var books = xmlDoc.getElementsByTagName("book");
var category = books[0].getAttribute("category");

// Create new element
var newBook = xmlDoc.createElement("book");
var newTitle = xmlDoc.createElement("title");
newTitle.appendChild(xmlDoc.createTextNode("New Book"));
newBook.appendChild(newTitle);
xmlDoc.documentElement.appendChild(newBook);
```

---

## XML Applications

| Application | Description |
|-------------|-------------|
| **XHTML** | XML-based HTML |
| **RSS** | Really Simple Syndication (news feeds) |
| **SOAP** | Simple Object Access Protocol (web services) |
| **SVG** | Scalable Vector Graphics |
| **MathML** | Mathematical Markup Language |
| **WSDL** | Web Services Description Language |
| **XAML** | Windows application markup |

---

## Quick Reference Table

| Concept | Syntax/Example |
|---------|----------------|
| Declaration | `<?xml version="1.0" encoding="UTF-8"?>` |
| Comment | `<!-- comment -->` |
| Element | `<name>content</name>` |
| Empty element | `<br/>` |
| Attribute | `<book id="1">` |
| Entity reference | `&lt;`, `&gt;`, `&amp;` |
| CDATA section | `<![CDATA[content]]>` |
| DTD internal | `<!DOCTYPE root [...]>` |
| DTD external | `<!DOCTYPE root SYSTEM "file.dtd">` |
| Namespace | `xmlns:prefix="URI"` |

---

## Exam Tips

1. **Well-Formed XML**: Must have single root, proper nesting, closed tags, quoted attributes, case-sensitive.

2. **Valid XML**: Well-formed AND conforms to DTD/Schema.

3. **Entity References**: Know the five predefined entities - `&lt;`, `&gt;`, `&amp;`, `&apos;`, `&quot;`.

4. **DTD vs Schema**:
   - DTD: Simpler, not XML syntax, limited data types
   - Schema: More powerful, XML syntax, rich data types

5. **DTD Cardinality**:
   - `+` : One or more
   - `*` : Zero or more
   - `?` : Zero or one
   - (none): Exactly one

6. **XPath Navigation**:
   - `/` : Child
   - `//` : Descendant
   - `@` : Attribute
   - `[]` : Predicate

7. **XSLT Elements**:
   - `<xsl:value-of>` : Output value
   - `<xsl:for-each>` : Loop
   - `<xsl:if>` : Condition
   - `<xsl:apply-templates>` : Apply templates

8. **Namespaces**: Prevent naming conflicts; prefix:localname format.

9. **DOM vs SAX**:
   - DOM: Tree-based, random access, memory-heavy
   - SAX: Event-based, sequential, memory-efficient

10. **CDATA Section**: `<![CDATA[...]]>` - Content not parsed, can contain special characters.
