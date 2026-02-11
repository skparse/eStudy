---
title: "Ontologies"
lastUpdated: "2024-02-10"
---

# Ontologies

## Introduction

An **Ontology** in computer science is a formal, explicit specification of a shared conceptualization. It defines concepts, relationships, and constraints in a domain, enabling knowledge sharing and reasoning.

> **Definition**: "An ontology is an explicit specification of a conceptualization" - Tom Gruber (1993)

## What is an Ontology?

### Components

```
Ontology Components:

+----------------------------------------------------------+
|                       ONTOLOGY                            |
+----------------------------------------------------------+
|                                                          |
|  CONCEPTS (Classes)                                      |
|    - Person, Animal, Vehicle                             |
|                                                          |
|  RELATIONS (Properties)                                  |
|    - worksFor, hasParent, locatedIn                      |
|                                                          |
|  INSTANCES (Individuals)                                 |
|    - John, IBM, Paris                                    |
|                                                          |
|  AXIOMS (Constraints)                                    |
|    - Person and Animal are disjoint                      |
|    - hasParent is transitive                             |
|                                                          |
+----------------------------------------------------------+

Visual Representation:
         +----------+
         |  Thing   |  (Top concept)
         +----+-----+
              |
     +--------+--------+
     |                 |
+----+----+       +----+----+
| Animal  |       | Person  |
+----+----+       +----+----+
     |                 |
+----+----+       +----+----+
|   Dog   |       | Student |
+---------+       +---------+
```

### Ontology vs Other Knowledge Structures

| Structure | Formality | Reasoning | Example |
|-----------|-----------|-----------|---------|
| **Glossary** | Low | No | Word definitions |
| **Taxonomy** | Medium | Limited | Classification hierarchy |
| **Thesaurus** | Medium | Limited | Synonyms, related terms |
| **Ontology** | High | Yes | OWL ontology |

## Types of Ontologies

### Classification by Scope

```
Types by Generality:

1. UPPER (Top-level) ONTOLOGIES
   - Very general concepts
   - Domain-independent
   - Examples: SUMO, DOLCE, BFO

   +------------+
   | Entity     |
   +------+-----+
          |
   +------+------+
   |             |
+--+--+       +--+--+
|Phys.|       |Abst.|
+-----+       +-----+

2. DOMAIN ONTOLOGIES
   - Specific domain knowledge
   - Examples: Gene Ontology, SNOMED CT (medical)

   +------------+
   | Disease    |
   +------+-----+
          |
   +------+------------+
   |                   |
+--+--------+   +------+------+
|Infectious |   |Non-infectious|
+-----------+   +-------------+

3. TASK ONTOLOGIES
   - Specific task knowledge
   - Examples: Planning ontology, Diagnosis ontology

4. APPLICATION ONTOLOGIES
   - Specific application
   - Most specific level
```

## OWL (Web Ontology Language)

### OWL Overview

```
OWL (Web Ontology Language):

Standard ontology language for the Semantic Web.
Built on RDF/RDFS with additional expressivity.

OWL Variants:
+----------------------------------------------------------+
| OWL Lite    | Simple constraints, easy to implement       |
+----------------------------------------------------------+
| OWL DL      | Maximum expressivity with decidability      |
|             | (Description Logic based)                   |
+----------------------------------------------------------+
| OWL Full    | Maximum expressivity, undecidable           |
+----------------------------------------------------------+

OWL 2 Profiles:
+----------------------------------------------------------+
| OWL 2 EL    | Polynomial reasoning, large ontologies      |
+----------------------------------------------------------+
| OWL 2 QL    | Query answering, databases                  |
+----------------------------------------------------------+
| OWL 2 RL    | Rule-based reasoning                        |
+----------------------------------------------------------+
```

### OWL Constructs

```
OWL Class Constructs:

1. Class Declaration:
   :Person rdf:type owl:Class .

2. Subclass:
   :Student rdfs:subClassOf :Person .

3. Equivalent Classes:
   :Human owl:equivalentClass :Person .

4. Disjoint Classes:
   :Male owl:disjointWith :Female .

5. Union (OR):
   :Parent owl:equivalentClass [
     owl:unionOf (:Mother :Father)
   ] .

6. Intersection (AND):
   :WorkingStudent owl:equivalentClass [
     owl:intersectionOf (:Student :Employee)
   ] .

7. Complement (NOT):
   :NonStudent owl:equivalentClass [
     owl:complementOf :Student
   ] .
```

### OWL Property Constructs

```
OWL Property Types:

1. Object Property (relates individuals):
   :hasParent rdf:type owl:ObjectProperty .

2. Datatype Property (relates to literals):
   :hasAge rdf:type owl:DatatypeProperty .

3. Annotation Property (metadata):
   :comment rdf:type owl:AnnotationProperty .


Property Characteristics:
+------------------+----------------------------------------+
| Functional       | At most one value                      |
|                  | :hasMother a owl:FunctionalProperty    |
+------------------+----------------------------------------+
| Inverse          | Reverse relationship                   |
| Functional       | :isMotherOf a owl:InverseFunctional    |
+------------------+----------------------------------------+
| Transitive       | If a-b and b-c, then a-c               |
|                  | :hasAncestor a owl:TransitiveProperty  |
+------------------+----------------------------------------+
| Symmetric        | If a-b then b-a                        |
|                  | :hasSibling a owl:SymmetricProperty    |
+------------------+----------------------------------------+
| Asymmetric       | If a-b then NOT b-a                    |
|                  | :hasChild a owl:AsymmetricProperty     |
+------------------+----------------------------------------+
| Reflexive        | a-a for all a                          |
|                  | :knows a owl:ReflexiveProperty         |
+------------------+----------------------------------------+
| Irreflexive      | NOT a-a for all a                      |
|                  | :hasParent a owl:IrreflexiveProperty   |
+------------------+----------------------------------------+
```

### OWL Restrictions

```
Property Restrictions:

1. EXISTENTIAL (someValuesFrom):
   :Parent owl:equivalentClass [
     owl:intersectionOf (
       :Person
       [rdf:type owl:Restriction ;
        owl:onProperty :hasChild ;
        owl:someValuesFrom :Person]
     )
   ] .
   "A Parent is a Person that has at least one child"

2. UNIVERSAL (allValuesFrom):
   :VegetarianPizza owl:equivalentClass [
     owl:intersectionOf (
       :Pizza
       [rdf:type owl:Restriction ;
        owl:onProperty :hasTopping ;
        owl:allValuesFrom :VegetableTopping]
     )
   ] .
   "A VegetarianPizza has only vegetable toppings"

3. CARDINALITY:
   [rdf:type owl:Restriction ;
    owl:onProperty :hasChild ;
    owl:minCardinality 2] .
   "Has at least 2 children"

   [rdf:type owl:Restriction ;
    owl:onProperty :hasParent ;
    owl:maxCardinality 2] .
   "Has at most 2 parents"

   [rdf:type owl:Restriction ;
    owl:onProperty :hasBirthplace ;
    owl:cardinality 1] .
   "Has exactly 1 birthplace"

4. HAS VALUE:
   [rdf:type owl:Restriction ;
    owl:onProperty :nationality ;
    owl:hasValue :Indian] .
   "Has Indian nationality"
```

## Ontology Example

### Pizza Ontology (Simplified)

```
Pizza Ontology in OWL (Turtle):

@prefix : <http://example.org/pizza#> .
@prefix owl: <http://www.w3.org/2002/07/owl#> .
@prefix rdfs: <http://www.w3.org/2000/01/rdf-schema#> .

# Classes
:Pizza a owl:Class .
:PizzaTopping a owl:Class .
:MeatTopping a owl:Class ;
    rdfs:subClassOf :PizzaTopping .
:VegetableTopping a owl:Class ;
    rdfs:subClassOf :PizzaTopping .

# Disjoint classes
:MeatTopping owl:disjointWith :VegetableTopping .

# Properties
:hasTopping a owl:ObjectProperty ;
    rdfs:domain :Pizza ;
    rdfs:range :PizzaTopping .

# Defined Classes
:VegetarianPizza a owl:Class ;
    owl:equivalentClass [
        owl:intersectionOf (
            :Pizza
            [a owl:Restriction ;
             owl:onProperty :hasTopping ;
             owl:allValuesFrom :VegetableTopping]
        )
    ] .

:MeatyPizza a owl:Class ;
    owl:equivalentClass [
        owl:intersectionOf (
            :Pizza
            [a owl:Restriction ;
             owl:onProperty :hasTopping ;
             owl:someValuesFrom :MeatTopping]
        )
    ] .

# Individuals
:Margherita a :VegetarianPizza ;
    :hasTopping :Tomato, :Mozzarella .

:Pepperoni a :MeatyPizza ;
    :hasTopping :PepperoniSausage, :Tomato .
```

### Ontology Visualization

```
Pizza Ontology Hierarchy:

                    +--------+
                    | Thing  |
                    +----+---+
                         |
         +---------------+---------------+
         |                               |
    +----+----+                     +----+----+
    |  Pizza  |                     | Topping |
    +----+----+                     +----+----+
         |                               |
    +----+----+                 +--------+--------+
    |         |                 |                 |
+---+---+ +---+---+       +-----+-----+     +-----+-----+
|Veggie | |Meaty  |       |   Meat    |     | Vegetable |
|Pizza  | |Pizza  |       |  Topping  |     |  Topping  |
+-------+ +-------+       +-----------+     +-----------+
                               |                 |
                          +----+----+       +----+----+
                          |Pepperoni|       | Tomato  |
                          +---------+       +---------+
```

## Ontology Reasoning

### Inference Types

```
Types of Ontological Inference:

1. SUBSUMPTION:
   If Student is subClassOf Person, and John is Student,
   Then John is Person.

2. CLASSIFICATION:
   Given: MyPizza hasTopping only VegetableTopping
   Infer: MyPizza is VegetarianPizza

3. CONSISTENCY CHECKING:
   Check if ontology has no contradictions.
   Example: X cannot be both Male and Female if disjoint.

4. INSTANCE CHECKING:
   Is individual X an instance of class C?

5. PROPERTY INFERENCE:
   If hasAncestor is transitive,
   and John hasAncestor Mary, Mary hasAncestor Tom,
   Then John hasAncestor Tom.
```

### Description Logic

```
Description Logic (DL):

Family of formal knowledge representation languages.
OWL DL is based on SHOIN(D) description logic.

Basic DL Syntax:
+------------------+----------------------------------------+
| DL Syntax        | OWL Equivalent                         |
+------------------+----------------------------------------+
| C ⊓ D            | owl:intersectionOf                     |
| C ⊔ D            | owl:unionOf                            |
| ¬C               | owl:complementOf                       |
| ∃R.C             | owl:someValuesFrom                     |
| ∀R.C             | owl:allValuesFrom                      |
| ≥n R             | owl:minCardinality                     |
| ≤n R             | owl:maxCardinality                     |
| C ⊑ D            | rdfs:subClassOf                        |
| C ≡ D            | owl:equivalentClass                    |
+------------------+----------------------------------------+

Example:
Parent ≡ Person ⊓ ∃hasChild.Person
"A Parent is a Person that has some child who is a Person"
```

## Ontology Development

### Methodology

```
Ontology Development Process:

1. DETERMINE SCOPE
   - What domain?
   - What questions should it answer?

2. CONSIDER REUSE
   - Existing ontologies?
   - Upper ontologies?

3. ENUMERATE TERMS
   - List important concepts
   - List relationships

4. DEFINE CLASSES
   - Create class hierarchy
   - Disjoint constraints

5. DEFINE PROPERTIES
   - Object properties
   - Datatype properties
   - Characteristics

6. DEFINE RESTRICTIONS
   - Domain and range
   - Cardinality
   - Value restrictions

7. CREATE INSTANCES
   - Populate with individuals

8. EVALUATE
   - Consistency check
   - Competency questions
```

### Best Practices

| Practice | Description |
|----------|-------------|
| **Reuse** | Use existing ontologies when possible |
| **Modularity** | Break into smaller, focused ontologies |
| **Documentation** | Add labels, comments, definitions |
| **Naming** | Consistent naming conventions |
| **Testing** | Use reasoner to check consistency |
| **Versioning** | Track ontology versions |

## Summary

| Concept | Description |
|---------|-------------|
| **Ontology** | Formal specification of domain concepts |
| **Class** | Category/type of things |
| **Property** | Relationship between things |
| **Individual** | Instance of a class |
| **Axiom** | Constraint or rule |
| **OWL** | Standard ontology language |
| **Reasoning** | Automatic inference from ontology |

## Key OWL Constructs

```
Classes:
owl:Class, rdfs:subClassOf, owl:equivalentClass,
owl:disjointWith, owl:unionOf, owl:intersectionOf

Properties:
owl:ObjectProperty, owl:DatatypeProperty,
owl:FunctionalProperty, owl:TransitiveProperty,
owl:SymmetricProperty, owl:inverseOf

Restrictions:
owl:someValuesFrom, owl:allValuesFrom,
owl:minCardinality, owl:maxCardinality,
owl:hasValue
```

## Exam Tips

1. **Ontology definition**: "Formal, explicit specification of shared conceptualization"

2. **OWL variants**: Know OWL Lite < OWL DL < OWL Full (expressivity)

3. **Property characteristics**: Functional, Transitive, Symmetric - know meanings

4. **Restrictions**: someValuesFrom (existential), allValuesFrom (universal)

5. **Reasoning**: Subsumption, classification, consistency checking

6. **Common question**: Define simple ontology in OWL/Turtle format

## Practice Questions

1. **What is an ontology?** How does it differ from a taxonomy?

2. **Define an OWL class** "Parent" as a Person with at least one child.

3. **What does it mean** for a property to be transitive? Give an example.

4. **Write OWL axioms** to express that Male and Female are disjoint subclasses of Person.

5. **What inference** can be made from: Student subClassOf Person, John type Student?

6. **Compare OWL DL and OWL Full**. Which is decidable and why does it matter?
