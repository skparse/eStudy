# UGC-NET Computer Science Study Website - Implementation Plan

## Context
You're preparing for the UGC-NET Computer Science exam and need a mobile-friendly study website to organize notes by Subject → Unit → Chapter → Subtopic. The solution uses plain HTML/CSS/JS with JSON structure and Markdown content files - no build step required.

---

## Folder Structure

```
eStudy/
├── index.html                    # Main entry point
├── css/
│   ├── main.css                  # Mobile-first styles + responsive breakpoints
│   └── content.css               # Markdown content styling
├── js/
│   ├── app.js                    # Main application controller
│   ├── search.js                 # Search functionality
│   └── markdown-renderer.js      # Markdown processing wrapper
├── lib/
│   ├── marked.min.js             # Markdown parser library
│   └── highlight.min.js          # Code syntax highlighting
├── data/
│   ├── syllabus.json             # Master syllabus structure (10 units)
│   └── units/
│       ├── unit-01.json          # Unit 1: Discrete Structures
│       ├── unit-02.json          # Unit 2: Computer Architecture
│       └── ... (unit-03 to unit-10)
├── content/
│   ├── unit-01/
│   │   ├── chapter-01/
│   │   │   ├── subtopic-01.md    # Markdown notes
│   │   │   └── images/           # Chapter images/diagrams
│   │   └── chapter-02/
│   └── ... (unit-02 to unit-10)
└── docs/                         # Syllabus PDF (existing)
```

---

## Key Features

### 1. Compact Dashboard View
- Grid layout showing all 10 units at once (2 cols mobile, 5 cols tablet, 10 cols desktop)
- Color-coded unit cards with unit number and short title
- Toggle between compact/expanded view

### 2. Hierarchical Navigation
- Collapsible sidebar with Unit → Chapter → Subtopic hierarchy
- Off-canvas sidebar on mobile (hamburger menu)
- Breadcrumb navigation showing current location

### 3. Search
- Instant search across all units/chapters/subtopics
- Search by title and keywords
- Results grouped by unit with quick navigation

### 4. Rich Content Support
- Markdown rendering with frontmatter support
- Code syntax highlighting
- Images and diagrams (relative paths)
- Tables, lists, and formatted text

### 5. Mobile-First Design
- Touch-friendly tap targets
- Responsive typography
- Bottom navigation for prev/next topic
- Swipe-friendly sidebar

---

## UGC-NET CS Syllabus (10 Units)

| Unit | Title |
|------|-------|
| 1 | Discrete Structures and Optimization |
| 2 | Computer System Architecture |
| 3 | Programming Languages and Computer Graphics |
| 4 | Database Management Systems |
| 5 | System Software and Operating System |
| 6 | Software Engineering |
| 7 | Data Structures and Algorithms |
| 8 | Theory of Computation and Compilers |
| 9 | Data Communication and Computer Networks |
| 10 | Artificial Intelligence |

---

## Data Structure

### syllabus.json (Master)
```json
{
  "title": "UGC-NET Computer Science",
  "units": [
    {
      "id": "unit-01",
      "number": 1,
      "title": "Discrete Structures and Optimization",
      "shortTitle": "Discrete Structures",
      "color": "#4A90D9",
      "chaptersFile": "data/units/unit-01.json"
    }
  ]
}
```

### unit-XX.json (Per Unit)
```json
{
  "unitId": "unit-01",
  "chapters": [
    {
      "id": "ch-01",
      "title": "Sets, Relations and Functions",
      "subtopics": [
        {
          "id": "st-01",
          "title": "Set Theory Basics",
          "contentPath": "content/unit-01/chapter-01/subtopic-01.md",
          "keywords": ["sets", "subsets", "power set"]
        }
      ]
    }
  ]
}
```

### Markdown Content Template
```markdown
---
title: Set Theory Basics
lastUpdated: 2024-01-15
---

# Set Theory Basics

## Definition
A **set** is a well-defined collection...

![Venn Diagram](images/venn.svg)

## Key Formulas
- |A ∪ B| = |A| + |B| - |A ∩ B|
```

---

## Files to Create

| File | Purpose |
|------|---------|
| `index.html` | Main HTML with header, sidebar, content area |
| `css/main.css` | Mobile-first responsive styles, CSS variables |
| `css/content.css` | Markdown content styling (headings, tables, code) |
| `js/app.js` | App controller, navigation, content loading |
| `js/search.js` | Search index building and querying |
| `js/markdown-renderer.js` | Marked.js wrapper with frontmatter parsing |
| `data/syllabus.json` | Master syllabus with 10 units |
| `data/units/unit-01.json` to `unit-10.json` | Chapter/subtopic structure per unit |

---

## Third-Party Libraries (to download to /lib)

1. **marked.min.js** - Markdown to HTML (~45KB)
   - https://cdn.jsdelivr.net/npm/marked/marked.min.js

2. **highlight.min.js** - Code highlighting (~50KB)
   - https://cdnjs.cloudflare.com/ajax/libs/highlight.js/11.9.0/highlight.min.js

---

## Implementation Steps

1. **Create folder structure** - Set up all directories
2. **Download libraries** - Get marked.js and highlight.js
3. **Create index.html** - Header, sidebar, content area layout
4. **Create CSS files** - Mobile-first styles with responsive breakpoints
5. **Create syllabus.json** - Define all 10 units
6. **Create unit JSON files** - Define chapters and subtopics for each unit
7. **Implement app.js** - Navigation, content loading, sidebar toggle
8. **Implement search.js** - Build index, search functionality
9. **Implement markdown-renderer.js** - Render markdown with frontmatter
10. **Create sample content** - Add a few markdown files to test
11. **Test on mobile** - Verify responsive design works

---

## How to Use (After Implementation)

### Running the Site
```bash
# Option 1: Python server
python -m http.server 8000

# Option 2: Node.js
npx serve

# Then open http://localhost:8000
```

### Adding New Notes
1. Create markdown file: `content/unit-XX/chapter-YY/subtopic-ZZ.md`
2. Add entry to `data/units/unit-XX.json`
3. Refresh browser

---

## Verification

1. Open site on mobile device - verify compact view shows all 10 units
2. Tap a unit - verify chapters expand
3. Tap a subtopic - verify markdown renders correctly
4. Test search - type a keyword and verify results appear
5. Test images - add an image to markdown and verify it displays
6. Test code blocks - add code snippet and verify syntax highlighting
