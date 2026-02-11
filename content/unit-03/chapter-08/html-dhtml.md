---
title: HTML and DHTML
lastUpdated: 2024-02-10
---

# HTML and DHTML

**HTML** (HyperText Markup Language) is the standard markup language for creating web pages. **DHTML** (Dynamic HTML) combines HTML with CSS and JavaScript to create interactive, dynamic web content.

---

## HTML Fundamentals

```
HTML DOCUMENT STRUCTURE
========================

<!DOCTYPE html>
<html>
    <head>
        <!-- Metadata, title, links to CSS/JS -->
    </head>
    <body>
        <!-- Visible content -->
    </body>
</html>


+----------------------------------+
|           <html>                 |
|  +----------------------------+  |
|  |         <head>             |  |
|  |  title, meta, link, style  |  |
|  +----------------------------+  |
|  +----------------------------+  |
|  |         <body>             |  |
|  |  All visible content       |  |
|  |  headings, paragraphs,     |  |
|  |  images, forms, tables     |  |
|  +----------------------------+  |
+----------------------------------+
```

---

## 1. Basic HTML Tags

### Document Structure Tags

```html
<!DOCTYPE html>           <!-- HTML5 declaration -->
<html lang="en">          <!-- Root element -->
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="Page description">
    <meta name="keywords" content="keyword1, keyword2">
    <meta name="author" content="Author Name">
    <title>Page Title</title>
    <link rel="stylesheet" href="style.css">
    <script src="script.js" defer></script>
</head>
<body>
    <!-- Content here -->
</body>
</html>
```

### Text Formatting Tags

```html
<!-- Headings (h1 to h6) -->
<h1>Main Heading</h1>
<h2>Subheading</h2>
<h3>Sub-subheading</h3>

<!-- Paragraphs and line breaks -->
<p>This is a paragraph.</p>
<br>  <!-- Line break -->
<hr>  <!-- Horizontal rule -->

<!-- Text formatting -->
<b>Bold</b>              <strong>Important (semantic bold)</strong>
<i>Italic</i>            <em>Emphasized (semantic italic)</em>
<u>Underlined</u>        <mark>Highlighted</mark>
<small>Small text</small>
<del>Deleted</del>       <ins>Inserted</ins>
<sub>Subscript</sub>     <sup>Superscript</sup>
<code>Code</code>        <pre>Preformatted text</pre>
<blockquote>Quote</blockquote>
<abbr title="HyperText Markup Language">HTML</abbr>
```

### Lists

```html
<!-- Unordered list -->
<ul>
    <li>Item 1</li>
    <li>Item 2</li>
    <li>Item 3</li>
</ul>

<!-- Ordered list -->
<ol type="1">  <!-- type: 1, A, a, I, i -->
    <li>First item</li>
    <li>Second item</li>
    <li>Third item</li>
</ol>

<!-- Definition list -->
<dl>
    <dt>HTML</dt>
    <dd>HyperText Markup Language</dd>
    <dt>CSS</dt>
    <dd>Cascading Style Sheets</dd>
</dl>

<!-- Nested lists -->
<ul>
    <li>Fruits
        <ul>
            <li>Apple</li>
            <li>Banana</li>
        </ul>
    </li>
    <li>Vegetables</li>
</ul>
```

### Links and Images

```html
<!-- Hyperlinks -->
<a href="https://example.com">External Link</a>
<a href="page.html">Internal Link</a>
<a href="#section1">Anchor Link</a>
<a href="mailto:email@example.com">Email Link</a>
<a href="tel:+1234567890">Phone Link</a>
<a href="file.pdf" download>Download Link</a>
<a href="page.html" target="_blank">New Tab</a>

<!-- Images -->
<img src="image.jpg" alt="Description" width="300" height="200">
<img src="image.png" alt="Logo" title="Hover text">

<!-- Image as link -->
<a href="page.html">
    <img src="button.png" alt="Click me">
</a>

<!-- Figure with caption -->
<figure>
    <img src="photo.jpg" alt="Photo">
    <figcaption>Photo caption</figcaption>
</figure>
```

---

## 2. Tables

```html
<table border="1">
    <caption>Student Records</caption>

    <!-- Table header -->
    <thead>
        <tr>
            <th>Roll No</th>
            <th>Name</th>
            <th>Marks</th>
        </tr>
    </thead>

    <!-- Table body -->
    <tbody>
        <tr>
            <td>101</td>
            <td>Alice</td>
            <td>85</td>
        </tr>
        <tr>
            <td>102</td>
            <td>Bob</td>
            <td>92</td>
        </tr>
    </tbody>

    <!-- Table footer -->
    <tfoot>
        <tr>
            <td colspan="2">Average</td>
            <td>88.5</td>
        </tr>
    </tfoot>
</table>

<!-- Cell spanning -->
<table border="1">
    <tr>
        <td rowspan="2">Spans 2 rows</td>
        <td>Cell 1</td>
    </tr>
    <tr>
        <td>Cell 2</td>
    </tr>
    <tr>
        <td colspan="2">Spans 2 columns</td>
    </tr>
</table>
```

### Table Attributes

| Attribute | Purpose |
|-----------|---------|
| `border` | Border width |
| `cellpadding` | Space inside cells |
| `cellspacing` | Space between cells |
| `width` | Table width |
| `align` | Horizontal alignment |
| `valign` | Vertical alignment |
| `colspan` | Span multiple columns |
| `rowspan` | Span multiple rows |

---

## 3. Forms

```html
<form action="/submit" method="POST" enctype="multipart/form-data">
    <!-- Text input -->
    <label for="name">Name:</label>
    <input type="text" id="name" name="name" placeholder="Enter name" required>

    <!-- Password -->
    <input type="password" name="password" minlength="8">

    <!-- Email -->
    <input type="email" name="email" required>

    <!-- Number -->
    <input type="number" name="age" min="1" max="120">

    <!-- Date -->
    <input type="date" name="dob">

    <!-- Radio buttons -->
    <input type="radio" name="gender" value="male" id="male">
    <label for="male">Male</label>
    <input type="radio" name="gender" value="female" id="female">
    <label for="female">Female</label>

    <!-- Checkboxes -->
    <input type="checkbox" name="skills" value="html" id="html">
    <label for="html">HTML</label>
    <input type="checkbox" name="skills" value="css" id="css">
    <label for="css">CSS</label>

    <!-- Select dropdown -->
    <select name="country">
        <option value="" selected disabled>Select Country</option>
        <option value="us">United States</option>
        <option value="uk">United Kingdom</option>
        <option value="in">India</option>
    </select>

    <!-- Multi-select -->
    <select name="languages" multiple size="3">
        <option value="en">English</option>
        <option value="es">Spanish</option>
        <option value="fr">French</option>
    </select>

    <!-- Textarea -->
    <textarea name="message" rows="4" cols="50" placeholder="Enter message"></textarea>

    <!-- File upload -->
    <input type="file" name="document" accept=".pdf,.doc">

    <!-- Hidden field -->
    <input type="hidden" name="userid" value="12345">

    <!-- Buttons -->
    <input type="submit" value="Submit">
    <input type="reset" value="Reset">
    <button type="submit">Submit Button</button>
</form>
```

### HTML5 Input Types

| Type | Description |
|------|-------------|
| `text` | Single-line text |
| `password` | Password (masked) |
| `email` | Email validation |
| `number` | Numeric input |
| `tel` | Phone number |
| `url` | URL validation |
| `date` | Date picker |
| `time` | Time picker |
| `datetime-local` | Date and time |
| `range` | Slider |
| `color` | Color picker |
| `search` | Search field |
| `file` | File upload |

---

## 4. Semantic HTML5 Elements

```
SEMANTIC STRUCTURE
===================

+--------------------------------+
|           <header>             |
|   Logo, Navigation, Title      |
+--------------------------------+
|           <nav>                |
|   Main navigation links        |
+--------------------------------+
|  <aside> |      <main>         |
|  Sidebar |  +---------------+  |
|  Related |  |   <article>   |  |
|  content |  |   Main content|  |
|          |  +---------------+  |
|          |  +---------------+  |
|          |  |   <section>   |  |
|          |  |   Subsection  |  |
|          |  +---------------+  |
+----------+---------------------+
|           <footer>             |
|   Copyright, Links             |
+--------------------------------+
```

```html
<!DOCTYPE html>
<html>
<head>
    <title>Semantic HTML5</title>
</head>
<body>
    <header>
        <h1>Website Title</h1>
        <nav>
            <ul>
                <li><a href="#home">Home</a></li>
                <li><a href="#about">About</a></li>
                <li><a href="#contact">Contact</a></li>
            </ul>
        </nav>
    </header>

    <main>
        <article>
            <header>
                <h2>Article Title</h2>
                <time datetime="2024-02-10">February 10, 2024</time>
            </header>
            <section>
                <h3>Section 1</h3>
                <p>Content...</p>
            </section>
            <section>
                <h3>Section 2</h3>
                <p>More content...</p>
            </section>
            <footer>
                <p>Article footer</p>
            </footer>
        </article>

        <aside>
            <h3>Related Links</h3>
            <ul>
                <li><a href="#">Link 1</a></li>
                <li><a href="#">Link 2</a></li>
            </ul>
        </aside>
    </main>

    <footer>
        <p>&copy; 2024 Company Name</p>
        <address>
            Contact: <a href="mailto:info@example.com">info@example.com</a>
        </address>
    </footer>
</body>
</html>
```

---

## 5. CSS (Cascading Style Sheets)

### CSS Syntax and Selectors

```css
/* Basic syntax */
selector {
    property: value;
}

/* Element selector */
p {
    color: blue;
}

/* Class selector */
.highlight {
    background-color: yellow;
}

/* ID selector */
#header {
    font-size: 24px;
}

/* Attribute selector */
input[type="text"] {
    border: 1px solid gray;
}

/* Descendant selector */
div p {
    margin: 10px;
}

/* Child selector */
div > p {
    padding: 5px;
}

/* Pseudo-classes */
a:hover {
    color: red;
}

a:visited {
    color: purple;
}

/* Pseudo-elements */
p::first-line {
    font-weight: bold;
}

p::first-letter {
    font-size: 2em;
}
```

### CSS Box Model

```
CSS BOX MODEL
==============

+-----------------------------------+
|             MARGIN                |
|  +-----------------------------+  |
|  |          BORDER             |  |
|  |  +-----------------------+  |  |
|  |  |       PADDING         |  |  |
|  |  |  +-----------------+  |  |  |
|  |  |  |    CONTENT      |  |  |  |
|  |  |  |                 |  |  |  |
|  |  |  +-----------------+  |  |  |
|  |  +-----------------------+  |  |
|  +-----------------------------+  |
+-----------------------------------+
```

```css
.box {
    /* Content dimensions */
    width: 200px;
    height: 100px;

    /* Padding (inside border) */
    padding: 10px;           /* All sides */
    padding: 10px 20px;      /* Top/bottom, left/right */
    padding: 5px 10px 15px 20px;  /* Top, right, bottom, left */

    /* Border */
    border: 1px solid black;
    border-radius: 5px;

    /* Margin (outside border) */
    margin: 10px auto;       /* Center horizontally */

    /* Box sizing */
    box-sizing: border-box;  /* Include padding/border in width */
}
```

### Including CSS

```html
<!-- External CSS (recommended) -->
<link rel="stylesheet" href="styles.css">

<!-- Internal CSS -->
<style>
    body {
        font-family: Arial, sans-serif;
    }
</style>

<!-- Inline CSS (avoid) -->
<p style="color: red; font-size: 16px;">Red text</p>
```

---

## 6. DHTML (Dynamic HTML)

DHTML = HTML + CSS + JavaScript + DOM

```
DHTML COMPONENTS
=================

+----------------+
|     HTML       |  Structure
+----------------+
        |
        v
+----------------+
|     CSS        |  Presentation
+----------------+
        |
        v
+----------------+
|   JavaScript   |  Behavior
+----------------+
        |
        v
+----------------+
|     DOM        |  Document Object Model
+----------------+     (Interface)
```

### DOM (Document Object Model)

```
DOM TREE STRUCTURE
===================

                document
                    |
                   html
                 /      \
              head       body
              /          /    \
           title       div     p
             |          |      |
          "Title"     span   "Text"
                        |
                     "Content"
```

### Basic JavaScript DOM Manipulation

```html
<!DOCTYPE html>
<html>
<head>
    <title>DHTML Example</title>
    <style>
        .highlight { background-color: yellow; }
        .hidden { display: none; }
    </style>
</head>
<body>
    <h1 id="title">DHTML Demo</h1>
    <p id="para">This is a paragraph.</p>
    <button onclick="changeContent()">Change Content</button>
    <button onclick="toggleVisibility()">Toggle</button>
    <button onclick="changeStyle()">Change Style</button>

    <script>
        // Get element by ID
        function changeContent() {
            var para = document.getElementById("para");
            para.innerHTML = "Content changed!";
            para.style.color = "red";
        }

        // Toggle visibility
        function toggleVisibility() {
            var para = document.getElementById("para");
            if (para.style.display === "none") {
                para.style.display = "block";
            } else {
                para.style.display = "none";
            }
        }

        // Change CSS class
        function changeStyle() {
            var title = document.getElementById("title");
            title.classList.toggle("highlight");
        }
    </script>
</body>
</html>
```

### Common DOM Methods

| Method | Description |
|--------|-------------|
| `getElementById(id)` | Get element by ID |
| `getElementsByClassName(class)` | Get elements by class |
| `getElementsByTagName(tag)` | Get elements by tag |
| `querySelector(selector)` | Get first matching element |
| `querySelectorAll(selector)` | Get all matching elements |
| `createElement(tag)` | Create new element |
| `appendChild(node)` | Add child element |
| `removeChild(node)` | Remove child element |
| `setAttribute(name, value)` | Set attribute |
| `getAttribute(name)` | Get attribute |

### Event Handling

```html
<!-- Inline event handler -->
<button onclick="handleClick()">Click</button>

<!-- Event listener in JavaScript -->
<button id="btn">Click</button>
<script>
    document.getElementById("btn").addEventListener("click", function() {
        alert("Button clicked!");
    });

    // Mouse events
    element.onmouseover = function() { /* hover in */ };
    element.onmouseout = function() { /* hover out */ };

    // Keyboard events
    document.onkeydown = function(e) {
        console.log("Key pressed: " + e.key);
    };

    // Form events
    form.onsubmit = function(e) {
        e.preventDefault();  // Prevent form submission
        // Validate and process
    };
</script>
```

---

## 7. Frames (Deprecated but may appear in exams)

```html
<!-- Frameset (deprecated in HTML5) -->
<!DOCTYPE html>
<html>
<head><title>Frames</title></head>
<frameset cols="25%,75%">
    <frame src="menu.html" name="menu">
    <frame src="content.html" name="content">
</frameset>
</html>

<!-- iframe (still valid) -->
<iframe src="page.html" width="400" height="300" name="myframe">
    Your browser does not support iframes.
</iframe>

<!-- Target frame -->
<a href="newpage.html" target="myframe">Load in frame</a>
```

---

## Quick Reference Table

| HTML Element | Purpose |
|-------------|---------|
| `<div>` | Block container |
| `<span>` | Inline container |
| `<a>` | Hyperlink |
| `<img>` | Image |
| `<table>` | Table |
| `<form>` | Input form |
| `<input>` | Form input |
| `<select>` | Dropdown |
| `<textarea>` | Multi-line text |
| `<header>` | Page/section header |
| `<nav>` | Navigation |
| `<main>` | Main content |
| `<article>` | Independent content |
| `<section>` | Section |
| `<aside>` | Sidebar |
| `<footer>` | Page/section footer |

---

## Exam Tips

1. **DOCTYPE**: `<!DOCTYPE html>` is required for HTML5. Tells browser the document type.

2. **Semantic Elements**: Know HTML5 semantic elements - `<header>`, `<nav>`, `<main>`, `<article>`, `<section>`, `<aside>`, `<footer>`.

3. **Form Elements**:
   - `method="GET"`: Data in URL (visible, limited)
   - `method="POST"`: Data in body (hidden, unlimited)

4. **Table Attributes**:
   - `colspan`: Span columns horizontally
   - `rowspan`: Span rows vertically

5. **CSS Selectors Priority** (specificity):
   - Inline styles > ID > Class > Element
   - !important overrides all

6. **CSS Box Model**: content + padding + border + margin. Use `box-sizing: border-box` to include padding/border in width.

7. **DHTML Components**: HTML (structure) + CSS (style) + JavaScript (behavior) + DOM (interface).

8. **DOM Methods**: Know `getElementById`, `getElementsByClassName`, `querySelector`.

9. **Event Handlers**: `onclick`, `onmouseover`, `onsubmit`, `onload`, `onkeydown`.

10. **Block vs Inline**:
    - Block: `<div>`, `<p>`, `<h1>`, `<table>` (take full width)
    - Inline: `<span>`, `<a>`, `<img>`, `<strong>` (inline with text)
