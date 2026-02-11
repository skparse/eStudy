---
title: "Natural Language Processing Basics"
lastUpdated: "2026-02-10"
---

# Natural Language Processing Basics

## Introduction

**Natural Language Processing (NLP)** is a field of AI that focuses on enabling computers to understand, interpret, and generate human language.

```
NLP Goal: Bridge the gap between human communication and computer understanding

Human Language                    Computer Processing
┌─────────────┐                   ┌─────────────┐
│  "Hello,    │                   │  Structured │
│   how are   │ ──── NLP ────▶   │  Data and   │
│   you?"     │                   │  Actions    │
└─────────────┘                   └─────────────┘
```

## NLP Pipeline

### Standard Pipeline

```
Raw Text Input
      │
      ▼
┌─────────────────┐
│  Tokenization   │  Split text into tokens (words, punctuation)
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  Normalization  │  Lowercase, stemming, lemmatization
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  Stop Word      │  Remove common words (the, is, a)
│  Removal        │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  POS Tagging    │  Part-of-speech labels
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  Named Entity   │  Identify names, places, organizations
│  Recognition    │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  Parsing        │  Syntactic structure
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  Semantic       │  Meaning and intent
│  Analysis       │
└────────┬────────┘
         │
         ▼
   NLP Application
```

## Tokenization

### Concept

**Tokenization** splits text into meaningful units called tokens.

### Types

```
Word Tokenization:
Input:  "Hello, how are you?"
Output: ["Hello", ",", "how", "are", "you", "?"]

Sentence Tokenization:
Input:  "Hello! How are you? I'm fine."
Output: ["Hello!", "How are you?", "I'm fine."]

Subword Tokenization (BPE, WordPiece):
Input:  "unhappiness"
Output: ["un", "happiness"] or ["un", "hap", "pi", "ness"]
```

### Challenges

```
Challenge Examples:

1. Contractions:
   "don't" → ["do", "n't"] or ["don't"]?

2. Hyphenated words:
   "well-known" → ["well-known"] or ["well", "-", "known"]?

3. Numbers and dates:
   "01/15/2024" → One token or multiple?

4. Languages without spaces:
   Chinese: "我爱你" (no spaces between words)

5. Named entities:
   "New York" → ["New", "York"] or ["New York"]?
```

## Text Normalization

### Lowercasing

```
Input:  "The Quick Brown Fox"
Output: "the quick brown fox"

Caution: May lose information
  "US" (country) vs "us" (pronoun)
  "IT" (department) vs "it" (pronoun)
```

### Stemming

```
Stemming: Reduce words to their stem/root form
         (crude, rule-based, may not be real words)

Porter Stemmer Examples:
  "running"   → "run"
  "computers" → "comput"
  "studies"   → "studi"
  "happiness" → "happi"

Algorithm (simplified):
  Step 1: Remove plural suffixes (s, es)
  Step 2: Remove -ed, -ing
  Step 3: Remove -ational, -ize
  ...

Pros: Fast, simple
Cons: Produces non-words, over/under-stemming
```

### Lemmatization

```
Lemmatization: Reduce words to dictionary form (lemma)
              (uses vocabulary and morphological analysis)

Examples:
  "running"  → "run"      (same as stemming)
  "better"   → "good"     (different from stemming!)
  "studies"  → "study"    (proper word)
  "are"      → "be"       (verb conjugation)
  "mice"     → "mouse"    (irregular plural)

Requires:
  • Part-of-speech information
  • Dictionary lookup
  • Morphological rules

Pros: Produces real words, more accurate
Cons: Slower, requires more resources
```

### Stemming vs Lemmatization

| Word | Stem (Porter) | Lemma |
|------|---------------|-------|
| studies | studi | study |
| studying | studi | study |
| better | better | good |
| running | run | run |
| was | wa | be |
| geese | gees | goose |

## Stop Words

### Concept

**Stop words** are common words that typically don't contribute to meaning.

```
Common English Stop Words:
the, a, an, is, are, was, were, be, been,
have, has, had, do, does, did, will, would,
could, should, can, may, might, of, in, to,
for, with, on, at, by, from, or, and, but,
if, then, so, as, this, that, these, those...

Example:
Before: "The quick brown fox jumps over the lazy dog"
After:  "quick brown fox jumps lazy dog"
```

### Considerations

```
When to Keep Stop Words:
• Phrase detection: "to be or not to be"
• Sentiment analysis: "not good" vs "good"
• Question answering: "who", "what", "where"
• Machine translation: Grammar matters

Custom Stop Words:
• Domain-specific: "et al." in academic papers
• Application-specific: Remove based on needs
```

## Part-of-Speech (POS) Tagging

### Concept

POS tagging assigns grammatical categories to each word.

### Common POS Tags (Penn Treebank)

```
+--------+------------------+------------------+
| Tag    | Description      | Example          |
+--------+------------------+------------------+
| NN     | Noun, singular   | dog, city        |
| NNS    | Noun, plural     | dogs, cities     |
| NNP    | Proper noun      | John, London     |
| VB     | Verb, base form  | run, eat         |
| VBD    | Verb, past tense | ran, ate         |
| VBG    | Verb, gerund     | running, eating  |
| VBZ    | Verb, 3rd person | runs, eats       |
| JJ     | Adjective        | big, green       |
| RB     | Adverb           | quickly, very    |
| IN     | Preposition      | in, of, by       |
| DT     | Determiner       | the, a, an       |
| PRP    | Personal pronoun | I, you, he       |
| CC     | Conjunction      | and, but, or     |
+--------+------------------+------------------+

Example:
"The quick brown fox jumps over the lazy dog"

The/DT quick/JJ brown/JJ fox/NN jumps/VBZ over/IN the/DT lazy/JJ dog/NN
```

### POS Tagging Methods

```
1. Rule-based:
   IF word ends in "-ing" AND previous is "is/are"
   THEN tag as VBG

2. Statistical (HMM):
   P(tag|word) × P(tag|previous_tag)
   Viterbi algorithm for best sequence

3. Neural (Modern):
   BiLSTM + CRF
   Transformer-based

Example Ambiguity:
"I fish" (fish = verb)
"a fish" (fish = noun)
Context determines correct tag.
```

## Named Entity Recognition (NER)

### Concept

NER identifies and classifies named entities in text.

### Common Entity Types

```
+--------+------------------+------------------+
| Type   | Description      | Examples         |
+--------+------------------+------------------+
| PER    | Person           | John, Dr. Smith  |
| ORG    | Organization     | Google, UN       |
| LOC    | Location         | Paris, Mt. Everest|
| GPE    | Geo-political    | France, Texas    |
| DATE   | Date/Time        | Monday, 2024     |
| MONEY  | Monetary value   | $100, 50 euros   |
| PERCENT| Percentage       | 20%, one-third   |
+--------+------------------+------------------+

Example:
"Apple Inc. was founded by Steve Jobs in Cupertino, California."

[Apple Inc.]/ORG was founded by [Steve Jobs]/PER
in [Cupertino]/LOC, [California]/GPE.
```

### BIO Tagging Scheme

```
BIO Format for NER:
B = Beginning of entity
I = Inside entity (continuation)
O = Outside (not an entity)

Example:
"New   York   City   is    great"
 B-LOC I-LOC  I-LOC  O     O

"John  Smith  works  at    Google"
 B-PER I-PER  O      O     B-ORG
```

## Syntactic Parsing

### Constituency Parsing

```
Parse tree shows hierarchical phrase structure:

Sentence: "The cat sat on the mat"

                    S
                   /│\
                  / │ \
                NP  VP  .
               /│   │\
              / │   │ \
            DT  NN  V  PP
            │   │   │  │\
           The cat sat │ \
                      IN NP
                       │ /\
                      on DT NN
                         │  │
                        the mat

NP = Noun Phrase
VP = Verb Phrase
PP = Prepositional Phrase
DT = Determiner
NN = Noun
V = Verb
IN = Preposition
```

### Dependency Parsing

```
Shows grammatical relationships between words:

"The cat sat on the mat"

     sat
    / | \
   ↓  ↓  ↓
  cat (nsubj)   on (prep)
   │             │
   ↓             ↓
  The (det)     mat (pobj)
                 │
                 ↓
                The (det)

Relations:
• nsubj: nominal subject
• det: determiner
• prep: preposition
• pobj: prepositional object

Dependency Tree:
sat ──┬── cat ────── The
      │
      └── on ────── mat ────── the
```

## Semantic Analysis

### Word Sense Disambiguation (WSD)

```
Problem: Words have multiple meanings

Example: "bank"
  - Financial institution: "I went to the bank"
  - River side: "I sat on the river bank"
  - Verb (to rely): "You can bank on it"

Approaches:
1. Context clues: Words nearby
2. Selectional restrictions: What fits grammatically
3. WordNet hierarchy: Synsets and relations
4. Neural embeddings: Similar contexts = similar meanings
```

### Semantic Role Labeling (SRL)

```
Identify "who did what to whom, when, where, how"

Example: "John gave Mary a book in the library yesterday"

Predicate: gave
Arguments:
  • Agent (A0): John (who gave)
  • Recipient (A1): Mary (to whom)
  • Theme (A2): a book (what was given)
  • Location (AM-LOC): in the library
  • Time (AM-TMP): yesterday

Frame:
┌──────────────────────────────────────────────────┐
│  give.01                                          │
│  A0: John           (giver)                       │
│  A1: Mary           (recipient)                   │
│  A2: a book         (thing given)                 │
│  AM-LOC: library    (location)                    │
│  AM-TMP: yesterday  (time)                        │
└──────────────────────────────────────────────────┘
```

## Text Representation

### Bag of Words (BoW)

```
Represent text as word frequency vector:

Documents:
D1: "I love cats"
D2: "I love dogs"
D3: "Dogs and cats are great"

Vocabulary: [I, love, cats, dogs, and, are, great]

BoW vectors:
D1: [1, 1, 1, 0, 0, 0, 0]
D2: [1, 1, 0, 1, 0, 0, 0]
D3: [0, 0, 1, 1, 1, 1, 1]

Limitations:
• Loses word order
• Large sparse vectors
• No semantic similarity
```

### TF-IDF

```
Term Frequency - Inverse Document Frequency

TF(t,d) = count(t in d) / total words in d

IDF(t) = log(N / df(t))
  where N = total documents
        df(t) = documents containing t

TF-IDF(t,d) = TF(t,d) × IDF(t)

Example:
3 documents, word "the" in all 3, word "rare" in 1

IDF("the") = log(3/3) = 0     (common, low importance)
IDF("rare") = log(3/1) = 1.1  (rare, high importance)

TF-IDF highlights distinctive words.
```

### Word Embeddings

```
Dense vector representations capturing semantics:

Word2Vec (Skip-gram / CBOW):
  • Train to predict context words
  • Similar words → similar vectors

          king - man + woman ≈ queen

GloVe (Global Vectors):
  • Based on word co-occurrence statistics
  • Combines global and local context

Example vectors (simplified 2D):
    king:  [0.9, 0.1]
    queen: [0.9, -0.1]
    man:   [0.2, 0.1]
    woman: [0.2, -0.1]

Properties:
  • Semantic similarity: cos(king, queen) is high
  • Analogies: king - man + woman ≈ queen
  • Clustering: Similar words cluster together
```

## Sentiment Analysis

### Concept

Determine the emotional tone of text (positive, negative, neutral).

### Approaches

```
1. Lexicon-based:
   • Use sentiment dictionaries
   • Score based on positive/negative word counts

   Positive words: good, great, love, excellent
   Negative words: bad, hate, terrible, awful

   "The movie was great but the ending was terrible"
   Positive: 1 (great)
   Negative: 1 (terrible)
   Overall: Neutral

2. Machine Learning:
   • Train classifier on labeled data
   • Features: BoW, TF-IDF, word embeddings

3. Deep Learning:
   • RNN/LSTM for sequence modeling
   • Transformers (BERT) for contextual understanding

   Handles: "not good" → negative (context matters)
```

### Sentiment Levels

```
Document Level:
  "This product is amazing!" → Positive

Sentence Level:
  "The camera is great, but battery life is poor."
  Sentence 1: Positive
  Sentence 2: Negative

Aspect Level:
  "The camera is great, but battery life is poor."
  Camera aspect: Positive
  Battery aspect: Negative
```

## Text Classification

### Applications

```
┌────────────────────────────────────────────────────────┐
│             TEXT CLASSIFICATION TASKS                   │
├────────────────────────────────────────────────────────┤
│ Spam Detection:    Email → Spam / Not Spam             │
│ Topic Categorization: Article → Sports/Politics/Tech   │
│ Language Detection: Text → English/Spanish/French      │
│ Intent Recognition: Query → Search/Buy/Navigate        │
│ Sentiment Analysis: Review → Positive/Negative/Neutral │
└────────────────────────────────────────────────────────┘
```

### Classification Pipeline

```
          Text                    Label
           │                        ▲
           ▼                        │
     ┌───────────┐           ┌───────────┐
     │ Preprocess│           │  Output   │
     │ (tokenize,│           │  Class    │
     │  clean)   │           └─────┬─────┘
     └─────┬─────┘                 │
           │                       │
           ▼                       │
     ┌───────────┐           ┌───────────┐
     │  Feature  │           │ Classifier│
     │ Extraction│──────────▶│ (NB, SVM, │
     │ (BoW,     │           │  NN)      │
     │  TF-IDF)  │           └───────────┘
     └───────────┘
```

## Machine Translation

### Statistical Machine Translation

```
Source language → Target language

Noisy Channel Model:
argmax P(target|source) = argmax P(source|target) × P(target)
                                  ───────────────────
                                   Translation Model  Language Model

Translation Model: How likely source came from target
Language Model: How fluent is target

Phrase-based MT:
  Source: "I am going home"
  Align phrases:
    "I am" ↔ "Je suis"
    "going home" ↔ "rentrer chez moi"
  Output: "Je suis rentrer chez moi"
```

### Neural Machine Translation (NMT)

```
Encoder-Decoder with Attention:

Source: "I love you"
         │  │   │
         ▼  ▼   ▼
      ┌──────────┐
      │ Encoder  │ (Bidirectional LSTM/Transformer)
      └────┬─────┘
           │
      [Attention]
           │
           ▼
      ┌──────────┐
      │ Decoder  │ (Generates one word at a time)
      └────┬─────┘
           │
           ▼
Target: "Je t'aime"

Advantages over SMT:
• End-to-end training
• Better handling of context
• Fluent output
```

## Question Answering

### Types

```
1. Factoid QA:
   Q: "Who wrote Hamlet?"
   A: "William Shakespeare"

2. Extractive QA:
   Given context, extract answer span
   Context: "Paris is the capital of France..."
   Q: "What is the capital of France?"
   A: "Paris"

3. Generative QA:
   Generate answer (may not be in text)
   Q: "Why is the sky blue?"
   A: "Due to Rayleigh scattering..."

4. Open-domain QA:
   Answer from large knowledge base
   Retrieve relevant passages, then extract answer
```

### Extractive QA Pipeline

```
Question: "When was Einstein born?"

1. Document Retrieval:
   Find relevant documents/passages

2. Reading Comprehension:
   Context: "Albert Einstein was born on March 14, 1879,
            in Ulm, Germany..."

3. Answer Extraction:
   Predict start and end positions
   Answer span: "March 14, 1879"
```

## Modern NLP with Transformers

### BERT (Bidirectional Encoder)

```
BERT Architecture:

       [CLS] token → Classification
          │
    ┌─────┴─────┐
    │           │
    │  BERT     │ ← 12/24 Transformer layers
    │  Encoder  │
    │           │
    └─────┬─────┘
          │
    [CLS] [Token1] [Token2] ... [SEP]

Pre-training Tasks:
1. Masked Language Model (MLM):
   "The [MASK] sat on the mat" → predict "cat"

2. Next Sentence Prediction (NSP):
   Is sentence B the next sentence after A?

Fine-tuning for tasks:
• Classification: Use [CLS] token
• NER: Use all token outputs
• QA: Predict start/end positions
```

### GPT (Generative Pre-trained Transformer)

```
GPT Architecture (Decoder-only):

    Input: "The cat sat"
              │
              ▼
    ┌─────────────────┐
    │  Transformer    │
    │  Decoder Stack  │
    │  (masked self-  │
    │   attention)    │
    └────────┬────────┘
             │
             ▼
    Output: "on" (next token prediction)

Auto-regressive generation:
"The" → "The cat" → "The cat sat" → "The cat sat on" → ...

GPT-3/4 capabilities:
• Few-shot learning
• Text generation
• Code completion
• Reasoning
```

## Summary

| Component | Function |
|-----------|----------|
| **Tokenization** | Split text into tokens |
| **Normalization** | Standardize text (stemming, lemmatization) |
| **POS Tagging** | Assign grammatical categories |
| **NER** | Identify named entities |
| **Parsing** | Analyze syntactic structure |
| **Semantic Analysis** | Extract meaning and intent |
| **Embeddings** | Dense vector representations |
| **Transformers** | State-of-the-art NLP models |

## Key Formulas

```
TF-IDF:
TF-IDF(t,d) = TF(t,d) × log(N/df(t))

Cosine Similarity:
cos(A,B) = (A·B)/(||A|| × ||B||)

Attention:
Attention(Q,K,V) = softmax(QKᵀ/√dₖ)V

Perplexity (Language Model):
PP = 2^(-1/N × Σ log₂ P(wᵢ))
```

## Practice Questions

1. **Tokenize and POS tag** the sentence: "The quick brown fox jumps over the lazy dog."

2. **Compare stemming and lemmatization** for the words: "running", "better", "studies", "geese".

3. **Perform Named Entity Recognition** on: "Apple CEO Tim Cook visited Paris on Monday."

4. **Design a sentiment analysis system** for movie reviews. What features would you extract?

5. **Explain the attention mechanism** in neural machine translation with an example.

6. **Compare BERT and GPT** architectures. What are their key differences and use cases?
