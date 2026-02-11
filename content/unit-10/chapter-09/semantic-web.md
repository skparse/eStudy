---
title: "Semantic Web"
lastUpdated: "2024-02-10"
---

# Semantic Web

## Introduction

The **Semantic Web** is an extension of the World Wide Web that enables machines to understand and interpret the meaning (semantics) of information, rather than just displaying it. It was proposed by Tim Berners-Lee to transform the web from a document repository to a knowledge base.

> **Vision**: "A web of data that can be processed directly and indirectly by machines" - Tim Berners-Lee

## Semantic Web Architecture

### Layer Cake (Stack)

```
Semantic Web Layer Cake:

+--------------------------------------------------+
|                    TRUST                          |
+--------------------------------------------------+
|                    PROOF                          |
+--------------------------------------------------+
|              LOGIC / RULES (RIF)                  |
+--------------------------------------------------+
|        ONTOLOGY (OWL)         |    SPARQL        |
+--------------------------------------------------+
|           TAXONOMY (RDFS)     |                  |
+--------------------------------------------------+
|              DATA (RDF)                          |
+--------------------------------------------------+
|          SYNTAX (XML, JSON)                      |
+--------------------------------------------------+
|         IDENTIFIERS (URI/IRI)                    |
+--------------------------------------------------+
|            CHARACTER SET (Unicode)               |
+--------------------------------------------------+

Each layer builds on lower layers:
- URI: Unique identification
- XML: Syntax for data exchange
- RDF: Data model
- RDFS: Schema/vocabulary
- OWL: Ontology language
- SPARQL: Query language
- Rules: Inference
- Proof/Trust: Verification
```

## URI and IRI

### Uniform Resource Identifier

```
URI (Uniform Resource Identifier):

Unique global identifier for resources on the web.

Structure:
scheme://authority/path?query#fragment

Examples:
http://example.org/person/john
http://dbpedia.org/resource/Albert_Einstein
http://xmlns.com/foaf/0.1/Person

IRI (Internationalized Resource Identifier):
- Extends URI to support Unicode characters
- http://example.org/person/\u00E9mile  (Emile with accent)

Purpose:
- Globally unique naming
- Dereferenceable (can retrieve information)
- Enables linking across datasets
```

## RDF (Resource Description Framework)

### Basic Concepts

```
RDF Triple (Statement):

+---------+     +-----------+     +---------+
| Subject |---->| Predicate |---->| Object  |
+---------+     +-----------+     +---------+
 (Resource)      (Property)       (Resource or Literal)

Example:
Subject:   http://example.org/person/John
Predicate: http://xmlns.com/foaf/0.1/name
Object:    "John Smith"

This triple states: John has name "John Smith"

RDF Graph:
              +--------+
              | John   |
              +---+----+
                  |
        name      |      age
        +---------+-----------+
        |                     |
        v                     v
  "John Smith"               35

       knows
  John -------> Mary
```

### RDF Serialization Formats

```
1. RDF/XML:
<rdf:RDF xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#"
         xmlns:foaf="http://xmlns.com/foaf/0.1/">
  <rdf:Description rdf:about="http://example.org/person/John">
    <foaf:name>John Smith</foaf:name>
    <foaf:age rdf:datatype="http://www.w3.org/2001/XMLSchema#integer">35</foaf:age>
  </rdf:Description>
</rdf:RDF>


2. Turtle (Terse RDF Triple Language):
@prefix foaf: <http://xmlns.com/foaf/0.1/> .
@prefix ex: <http://example.org/person/> .

ex:John foaf:name "John Smith" ;
        foaf:age 35 ;
        foaf:knows ex:Mary .


3. N-Triples (One triple per line):
<http://example.org/person/John> <http://xmlns.com/foaf/0.1/name> "John Smith" .
<http://example.org/person/John> <http://xmlns.com/foaf/0.1/age> "35"^^<http://www.w3.org/2001/XMLSchema#integer> .


4. JSON-LD:
{
  "@context": {
    "foaf": "http://xmlns.com/foaf/0.1/"
  },
  "@id": "http://example.org/person/John",
  "foaf:name": "John Smith",
  "foaf:age": 35
}
```

### RDF Components

| Component | Description | Example |
|-----------|-------------|---------|
| **Resource** | Anything with a URI | ex:John |
| **Property** | Relation between resources | foaf:knows |
| **Literal** | Data value | "John Smith", 35 |
| **Blank Node** | Anonymous resource | _:node1 |
| **Statement** | Subject-Predicate-Object | ex:John foaf:name "John" |

## RDFS (RDF Schema)

### Vocabulary Definition

```
RDFS extends RDF with schema vocabulary:

Class Hierarchy:
rdfs:Class     - Defines a class
rdfs:subClassOf - Class inheritance

     +--------+
     | Thing  |
     +---+----+
         |
    +----+----+
    |         |
+-------+ +-------+
|Person | |Animal |
+---+---+ +-------+
    |
+-------+
|Student|
+-------+


Property Hierarchy:
rdfs:Property    - Defines a property
rdfs:subPropertyOf - Property inheritance
rdfs:domain      - Subject type
rdfs:range       - Object type

Example:
foaf:Person rdfs:subClassOf foaf:Agent .
foaf:knows rdfs:domain foaf:Person .
foaf:knows rdfs:range foaf:Person .
```

### RDFS Example

```
RDFS Schema Definition (Turtle):

@prefix rdfs: <http://www.w3.org/2000/01/rdf-schema#> .
@prefix ex: <http://example.org/schema#> .

# Classes
ex:Person a rdfs:Class ;
          rdfs:label "Person" ;
          rdfs:comment "A human being" .

ex:Student a rdfs:Class ;
           rdfs:subClassOf ex:Person ;
           rdfs:label "Student" .

# Properties
ex:name a rdfs:Property ;
        rdfs:domain ex:Person ;
        rdfs:range rdfs:Literal ;
        rdfs:label "name" .

ex:studiesAt a rdfs:Property ;
             rdfs:domain ex:Student ;
             rdfs:range ex:University ;
             rdfs:label "studies at" .
```

## SPARQL

### Query Language for RDF

```
SPARQL (SPARQL Protocol and RDF Query Language):

Basic Query Structure:
PREFIX foaf: <http://xmlns.com/foaf/0.1/>
PREFIX ex: <http://example.org/>

SELECT ?name ?age
WHERE {
  ?person foaf:name ?name .
  ?person foaf:age ?age .
  FILTER (?age > 25)
}
ORDER BY ?name
LIMIT 10

Query Types:
+------------------+----------------------------------------+
| SELECT           | Return variable bindings               |
| CONSTRUCT        | Create new RDF graph                   |
| ASK              | Return yes/no                          |
| DESCRIBE         | Return RDF about resource              |
+------------------+----------------------------------------+
```

### SPARQL Examples

```
Example 1: Find all people and their names
SELECT ?person ?name
WHERE {
  ?person a foaf:Person .
  ?person foaf:name ?name .
}


Example 2: Find friends of friends
SELECT ?person ?fof
WHERE {
  ?person foaf:knows ?friend .
  ?friend foaf:knows ?fof .
  FILTER (?person != ?fof)
}


Example 3: Count people by age group
SELECT ?ageGroup (COUNT(?person) AS ?count)
WHERE {
  ?person foaf:age ?age .
  BIND(IF(?age < 30, "Young", "Senior") AS ?ageGroup)
}
GROUP BY ?ageGroup


Example 4: OPTIONAL pattern (left join)
SELECT ?person ?name ?email
WHERE {
  ?person foaf:name ?name .
  OPTIONAL { ?person foaf:mbox ?email }
}
```

## Linked Data

### Principles

```
Linked Data Principles (Tim Berners-Lee):

1. Use URIs as names for things
   ✓ http://dbpedia.org/resource/Paris
   ✗ "Paris"

2. Use HTTP URIs so people can look up those names
   ✓ Dereferenceable URIs
   ✗ Non-HTTP URIs (urn:isbn:...)

3. When someone looks up a URI, provide useful information
   using standards (RDF, SPARQL)
   ✓ Return RDF description
   ✗ Return error or unstructured text

4. Include links to other URIs to discover more things
   ✓ owl:sameAs, rdfs:seeAlso links
   ✗ Isolated data islands

Linked Data Cloud:
+----------+     +----------+
| DBpedia  |<--->| Wikidata |
+----+-----+     +-----+----+
     |                 |
     v                 v
+----------+     +----------+
| GeoNames |<--->| FOAF     |
+----------+     +----------+
```

### 5-Star Linked Data

```
5-Star Deployment Scheme:

★         Data available on web (any format)
          e.g., PDF, image

★★        Structured data (machine-readable)
          e.g., Excel spreadsheet

★★★       Non-proprietary format
          e.g., CSV instead of Excel

★★★★      Use URIs for identification
          e.g., RDF data

★★★★★     Link to other data
          e.g., Linked Open Data

Goal: Move toward 5-star data!
```

## Knowledge Graphs

### Concept

```
Knowledge Graph:

A knowledge graph represents real-world entities and their
relationships in a graph structure.

Example Knowledge Graph:
                    +----------+
                    | Einstein |
                    +----+-----+
                         |
        birthPlace       |    occupation
        +----------------+--------+
        |                         |
        v                         v
   +--------+                +-----------+
   |Germany |                | Physicist |
   +--------+                +-----------+
        |                         |
        | capital                 | field
        v                         v
   +--------+                +---------+
   | Berlin |                | Physics |
   +--------+                +---------+

Applications:
- Google Knowledge Graph
- Facebook Social Graph
- Amazon Product Graph
- Enterprise knowledge management
```

## Summary

| Concept | Description |
|---------|-------------|
| **Semantic Web** | Web of machine-understandable data |
| **URI** | Unique identifier for resources |
| **RDF** | Data model using triples |
| **RDFS** | Schema/vocabulary for RDF |
| **SPARQL** | Query language for RDF |
| **Linked Data** | Connected RDF datasets |
| **Knowledge Graph** | Graph of entities and relations |

## Key Standards

```
URI/IRI: Identification
RDF: Data model (Subject-Predicate-Object)
RDFS: Schema (Class, Property, domain, range)
OWL: Ontology (see Ontologies topic)
SPARQL: Query language

RDF Serialization:
- RDF/XML (verbose, XML-based)
- Turtle (human-readable)
- N-Triples (simple, one per line)
- JSON-LD (JSON compatible)
```

## Exam Tips

1. **RDF Triple**: Subject-Predicate-Object, know the structure

2. **SPARQL basics**: SELECT, WHERE, FILTER, OPTIONAL

3. **Linked Data principles**: Use URIs, HTTP, RDF, Link to others

4. **RDFS vocabulary**: rdfs:Class, rdfs:subClassOf, rdfs:domain, rdfs:range

5. **Serialization formats**: Know differences between Turtle, N-Triples, RDF/XML

6. **5-star scheme**: Progressive levels of data openness

## Practice Questions

1. **Write an RDF triple** in Turtle format for "John works at IBM".

2. **Write a SPARQL query** to find all people who know someone named "Mary".

3. **Explain the four principles** of Linked Data.

4. **What is the difference** between RDF and RDFS?

5. **Draw a simple RDF graph** representing a book with title, author, and publisher.

6. **Convert the following** N-Triples to Turtle format:
   ```
   <http://ex.org/John> <http://foaf.org/name> "John" .
   <http://ex.org/John> <http://foaf.org/knows> <http://ex.org/Mary> .
   ```
