---
title: "Agent Communication"
lastUpdated: "2024-02-10"
---

# Agent Communication

## Introduction

**Agent Communication** enables intelligent agents to exchange information, coordinate actions, and negotiate with each other. Effective communication is essential for multi-agent systems where agents must cooperate or compete.

> **Key Concept**: Agents communicate using structured languages that define not just what is said, but the intent behind the message (speech acts).

## Speech Act Theory

### Foundation of Agent Communication

```
Speech Act Theory (Austin & Searle):

When we speak, we perform ACTIONS, not just convey information.

Components of a Speech Act:
+----------------------------------------------------------+
| LOCUTIONARY ACT  | The physical utterance itself          |
|                  | "It's cold in here"                    |
+------------------+-----------------------------------------+
| ILLOCUTIONARY ACT| The intended meaning/force             |
|                  | Request to close window                |
+------------------+-----------------------------------------+
| PERLOCUTIONARY   | The effect on the listener             |
| ACT              | Listener closes the window             |
+----------------------------------------------------------+
```

### Performatives (Illocutionary Acts)

```
Types of Performatives in Agent Communication:

+------------------+----------------------------------------+
| Performative     | Description                            |
+------------------+----------------------------------------+
| INFORM           | Tell another agent something           |
+------------------+----------------------------------------+
| REQUEST          | Ask agent to perform action            |
+------------------+----------------------------------------+
| QUERY            | Ask for information                    |
+------------------+----------------------------------------+
| PROMISE          | Commit to future action                |
+------------------+----------------------------------------+
| AGREE            | Accept a proposal/request              |
+------------------+----------------------------------------+
| REFUSE           | Reject a proposal/request              |
+------------------+----------------------------------------+
| PROPOSE          | Suggest a deal/action                  |
+------------------+----------------------------------------+
| CONFIRM          | Verify information                     |
+------------------+----------------------------------------+
| CANCEL           | Withdraw previous commitment           |
+------------------+----------------------------------------+
```

## KQML (Knowledge Query and Manipulation Language)

### Structure

```
KQML Message Structure:

(performative
  :sender      <agent-name>
  :receiver    <agent-name>
  :content     <message-content>
  :language    <content-language>
  :ontology    <ontology-name>
  :reply-with  <identifier>
  :in-reply-to <identifier>
)

Example:
(ask-one
  :sender      buyer-agent
  :receiver    seller-agent
  :content     (PRICE laptop123)
  :language    KIF
  :ontology    electronics-market
  :reply-with  query01
)
```

### KQML Performatives

```
KQML Performative Categories:

INFORMATION PASSING:
+------------------+----------------------------------------+
| tell             | Inform that content is true            |
| untell           | Inform that content is no longer true  |
| deny             | Inform that content is false           |
+------------------+----------------------------------------+

QUERIES:
+------------------+----------------------------------------+
| ask-if           | Ask if content is true                 |
| ask-all          | Ask for all matching answers           |
| ask-one          | Ask for one matching answer            |
| stream-all       | Multiple responses over time           |
+------------------+----------------------------------------+

RESPONSES:
+------------------+----------------------------------------+
| reply            | Response to previous message           |
| sorry            | Cannot provide answer                  |
+------------------+----------------------------------------+

MULTI-AGENT ACTIONS:
+------------------+----------------------------------------+
| achieve          | Request to make content true           |
| subscribe        | Request ongoing notifications          |
| advertise        | Announce capability                    |
| broker           | Find agent with capability             |
| recommend        | Suggest an agent                       |
| recruit          | Find agents for a task                 |
+------------------+----------------------------------------+
```

### KQML Example Dialogue

```
Agent A (Buyer) wants to find best price for a laptop:

Message 1: A -> B (Broker)
(broker-one
  :sender      buyer-A
  :receiver    broker-B
  :content     (ask-one :content (PRICE laptop-X))
  :language    KQML
  :ontology    e-commerce
)

Message 2: B -> A
(reply
  :sender      broker-B
  :receiver    buyer-A
  :content     seller-C
  :in-reply-to msg1
)

Message 3: A -> C (Seller)
(ask-one
  :sender      buyer-A
  :receiver    seller-C
  :content     (PRICE laptop-X)
  :language    KIF
  :ontology    e-commerce
  :reply-with  price-query
)

Message 4: C -> A
(tell
  :sender      seller-C
  :receiver    buyer-A
  :content     (= (PRICE laptop-X) 899.99)
  :language    KIF
  :ontology    e-commerce
  :in-reply-to price-query
)
```

## FIPA ACL (Agent Communication Language)

### FIPA Standard

```
FIPA ACL (Foundation for Intelligent Physical Agents):

Standardized ACL widely adopted in agent systems.

Message Structure:
+----------------------------------------------------------+
| Parameter        | Description                            |
+----------------------------------------------------------+
| performative     | Type of communicative act              |
| sender           | Agent sending message                  |
| receiver         | Agent(s) receiving message             |
| content          | Message content                        |
| language         | Content language (e.g., FIPA-SL)       |
| encoding         | Content encoding                       |
| ontology         | Vocabulary used                        |
| protocol         | Interaction protocol                   |
| conversation-id  | Conversation identifier                |
| reply-with       | Expression for reference               |
| in-reply-to      | Reference to earlier message           |
| reply-by         | Deadline for reply                     |
+----------------------------------------------------------+
```

### FIPA Performatives

```
FIPA ACL Communicative Acts:

INFORMING:
  inform        - Share information
  confirm       - Confirm truth of proposition
  disconfirm    - Deny truth of proposition
  inform-if     - Inform whether proposition is true
  inform-ref    - Inform about a reference

REQUESTING:
  request       - Request action
  request-when  - Conditional request
  request-whenever - Repeated conditional request

NEGOTIATING:
  propose       - Make a proposal
  accept-proposal - Accept a proposal
  reject-proposal - Reject a proposal
  cfp           - Call for proposals

QUERYING:
  query-if      - Ask if proposition is true
  query-ref     - Ask for object satisfying description

OTHER:
  agree         - Agree to perform action
  refuse        - Refuse to perform action
  failure       - Report action failure
  cancel        - Cancel previous request
  not-understood - Report comprehension failure
  subscribe     - Subscribe to information
```

### FIPA Example

```
Contract Net Protocol using FIPA ACL:

Manager wants to assign task to best contractor:

1. Call for Proposals (Manager -> All Contractors)
(cfp
  :sender      manager
  :receiver    (set contractor1 contractor2 contractor3)
  :content     "deliver 100 widgets by March 1"
  :protocol    fipa-contract-net
  :conversation-id task-001
  :reply-by    2024-02-15
)

2. Proposals (Contractors -> Manager)
(propose
  :sender      contractor1
  :receiver    manager
  :content     "price: $5000, delivery: Feb 28"
  :protocol    fipa-contract-net
  :conversation-id task-001
)

3. Accept (Manager -> Winner)
(accept-proposal
  :sender      manager
  :receiver    contractor1
  :content     "agreed to proposal"
  :protocol    fipa-contract-net
  :conversation-id task-001
)

4. Reject (Manager -> Others)
(reject-proposal
  :sender      manager
  :receiver    (set contractor2 contractor3)
  :content     "better offer received"
  :protocol    fipa-contract-net
  :conversation-id task-001
)
```

## Interaction Protocols

### Contract Net Protocol

```
Contract Net Protocol (Smith, 1980):

+----------+                           +-------------+
|  MANAGER |                           | CONTRACTORS |
+----------+                           +-------------+
     |                                       |
     |  1. Announce Task (CFP)               |
     |-------------------------------------->|
     |                                       |
     |  2. Submit Bids (Proposals)           |
     |<--------------------------------------|
     |                                       |
     |  3. Award Contract (Accept/Reject)    |
     |-------------------------------------->|
     |                                       |
     |  4. Report Results                    |
     |<--------------------------------------|
     |                                       |

States:
Manager: Announce -> Collect -> Award -> Monitor
Contractor: Idle -> Bid -> (Work if won) -> Report
```

### Request Interaction Protocol

```
FIPA Request Protocol:

  Initiator                         Participant
      |                                  |
      | request                          |
      |--------------------------------->|
      |                                  |
      |          refuse                  |
      |<---------------------------------|
      |                                  |
      |          agree (optional)        |
      |<---------------------------------|
      |                                  |
      |          failure                 |
      |<---------------------------------|
      |                                  |
      |          inform-done             |
      |<---------------------------------|
      |                                  |
      |          inform-result           |
      |<---------------------------------|
      |                                  |
```

### Query Protocol

```
FIPA Query Protocol:

  Initiator                         Participant
      |                                  |
      | query-if / query-ref             |
      |--------------------------------->|
      |                                  |
      |          refuse                  |
      |<---------------------------------|
      |                                  |
      |          failure                 |
      |<---------------------------------|
      |                                  |
      |          inform-tf (true/false)  |
      |<---------------------------------|
      |                                  |
      |          inform-result           |
      |<---------------------------------|
      |                                  |
```

## Negotiation

### Types of Negotiation

```
Negotiation Types:

1. DISTRIBUTIVE (Zero-Sum):
   - Fixed pie to divide
   - One wins, other loses
   - Example: Price negotiation

2. INTEGRATIVE (Win-Win):
   - Create value together
   - Both can benefit
   - Example: Joint venture terms

3. MULTI-ATTRIBUTE:
   - Multiple issues negotiated
   - Trade-offs possible
   - Example: Price + delivery + warranty
```

### Negotiation Protocol Example

```
Alternating Offers Protocol:

Buyer                              Seller
  |                                  |
  | offer($400)                      |
  |--------------------------------->|
  |                                  |
  |         counter($600)            |
  |<---------------------------------|
  |                                  |
  | counter($450)                    |
  |--------------------------------->|
  |                                  |
  |         counter($550)            |
  |<---------------------------------|
  |                                  |
  | accept($500)                     |
  |--------------------------------->|
  |                                  |
  |         confirm                  |
  |<---------------------------------|
  |                                  |

Negotiation Space:
|---|---|---|---|---|---|---|---|---|---|
$400                   $500           $600
Buyer's              Agreement       Seller's
Ideal                               Ideal
```

## Coordination Mechanisms

### Types of Coordination

| Mechanism | Description | Example |
|-----------|-------------|---------|
| **Organizational** | Predefined structure/roles | Hierarchy |
| **Contract-based** | Dynamic task allocation | Contract Net |
| **Market-based** | Auction/bidding | E-commerce |
| **Social Laws** | Conventions agents follow | Traffic rules |
| **Planning-based** | Joint plan construction | Partial Global Planning |

### Auction Types

```
Common Auction Types:

1. ENGLISH (Open Ascending):
   - Bids increase openly
   - Highest bidder wins
   - Winner pays highest bid

2. DUTCH (Open Descending):
   - Price decreases until bid
   - First bidder wins
   - Fast resolution

3. SEALED-BID FIRST-PRICE:
   - Secret bids
   - Highest bid wins
   - Winner pays own bid

4. VICKREY (Second-Price):
   - Secret bids
   - Highest bid wins
   - Winner pays SECOND highest bid
   - Encourages truthful bidding
```

## Summary

| Concept | Description |
|---------|-------------|
| **Speech Act** | Utterance as action with intent |
| **Performative** | Type of communicative act |
| **KQML** | Early agent communication language |
| **FIPA ACL** | Standard agent communication language |
| **Contract Net** | Protocol for task allocation |
| **Negotiation** | Process of reaching agreement |

## Key Concepts

```
KQML vs FIPA ACL:
- KQML: Earlier, less formal semantics
- FIPA ACL: Standard, formal semantics, widely adopted

Message Components:
- Performative: What type of speech act
- Content: What is being communicated
- Ontology: Shared vocabulary
- Protocol: Interaction pattern

Negotiation Process:
1. Propose
2. Counter-propose
3. Accept/Reject
4. Confirm
```

## Exam Tips

1. **Speech acts**: Know locutionary, illocutionary, perlocutionary

2. **Performatives**: Memorize common ones (inform, request, query, propose, agree, refuse)

3. **KQML vs FIPA**: FIPA is the standard; know basic structure

4. **Contract Net**: Classic protocol - manager, contractors, cfp, propose, award

5. **Auction types**: English (ascending), Dutch (descending), Vickrey (second-price)

6. **Protocol diagrams**: Be able to draw interaction sequences

## Practice Questions

1. **What is a speech act?** Explain the three components with an example.

2. **Write a FIPA ACL message** for requesting the price of a product.

3. **Describe the Contract Net Protocol** with a diagram.

4. **Compare KQML and FIPA ACL**. Which is more widely used and why?

5. **What is a Vickrey auction?** Why does it encourage truthful bidding?

6. **Design an interaction protocol** for hotel room booking between a customer agent and hotel agent.
