---
title: JavaScript
lastUpdated: 2024-02-10
---

# JavaScript

**JavaScript** is a high-level, interpreted programming language that enables interactive web pages. It runs in browsers and, with Node.js, on servers. JavaScript is essential for client-side web development and modern web applications.

---

## JavaScript Basics

```
JAVASCRIPT IN WEB DEVELOPMENT
==============================

+------------------+
|       HTML       |  Structure
+------------------+
         |
         v
+------------------+
|       CSS        |  Presentation
+------------------+
         |
         v
+------------------+
|   JavaScript     |  Behavior / Interactivity
+------------------+
```

---

## 1. Including JavaScript

```html
<!-- Inline JavaScript -->
<button onclick="alert('Hello!')">Click Me</button>

<!-- Internal JavaScript -->
<script>
    function greet() {
        alert('Hello, World!');
    }
</script>

<!-- External JavaScript (recommended) -->
<script src="script.js"></script>

<!-- Defer loading (after HTML parsed) -->
<script src="script.js" defer></script>

<!-- Async loading (parallel download) -->
<script src="script.js" async></script>

<!-- Script placement -->
<!-- In <head>: Loads before page content -->
<!-- At end of <body>: Loads after page content (traditional) -->
<!-- With defer: Modern approach, loads after parsing -->
```

---

## 2. Variables and Data Types

### Variable Declaration

```javascript
// var - function scoped, hoisted
var name = "John";

// let - block scoped (ES6+)
let age = 25;

// const - block scoped, cannot reassign (ES6+)
const PI = 3.14159;

// Variable naming rules:
// - Start with letter, underscore, or $
// - Case-sensitive
// - Cannot use reserved words
```

### Data Types

```javascript
// Primitive types
let str = "Hello";           // String
let num = 42;                // Number
let float = 3.14;            // Number (no separate float type)
let bool = true;             // Boolean
let nothing = null;          // Null
let undef;                   // Undefined
let sym = Symbol("id");      // Symbol (ES6)
let bigInt = 9007199254740991n; // BigInt (ES2020)

// Reference types
let arr = [1, 2, 3];         // Array
let obj = {name: "John"};    // Object
let func = function() {};     // Function
let date = new Date();       // Date object

// typeof operator
console.log(typeof str);      // "string"
console.log(typeof num);      // "number"
console.log(typeof bool);     // "boolean"
console.log(typeof arr);      // "object" (arrays are objects)
console.log(typeof null);     // "object" (historical bug)
console.log(typeof undef);    // "undefined"
```

---

## 3. Operators

```javascript
// Arithmetic
let sum = 5 + 3;        // 8
let diff = 5 - 3;       // 2
let prod = 5 * 3;       // 15
let quot = 5 / 3;       // 1.666...
let mod = 5 % 3;        // 2
let exp = 5 ** 3;       // 125 (ES6)

// Assignment
let x = 10;
x += 5;                 // x = 15
x -= 3;                 // x = 12
x *= 2;                 // x = 24

// Comparison
5 == "5"                // true (loose equality, type coercion)
5 === "5"               // false (strict equality, no coercion)
5 != "5"                // false
5 !== "5"               // true

// Logical
true && false           // false (AND)
true || false           // true (OR)
!true                   // false (NOT)

// Ternary
let result = (age >= 18) ? "Adult" : "Minor";

// Nullish coalescing (ES2020)
let value = null ?? "default";  // "default"

// Optional chaining (ES2020)
let city = user?.address?.city; // undefined if path doesn't exist
```

---

## 4. Control Structures

### Conditional Statements

```javascript
// if-else
if (score >= 90) {
    grade = "A";
} else if (score >= 80) {
    grade = "B";
} else if (score >= 70) {
    grade = "C";
} else {
    grade = "F";
}

// switch
switch (day) {
    case 0:
        dayName = "Sunday";
        break;
    case 1:
        dayName = "Monday";
        break;
    default:
        dayName = "Unknown";
}
```

### Loops

```javascript
// for loop
for (let i = 0; i < 5; i++) {
    console.log(i);
}

// while loop
let i = 0;
while (i < 5) {
    console.log(i);
    i++;
}

// do-while loop
let j = 0;
do {
    console.log(j);
    j++;
} while (j < 5);

// for...of (arrays, strings - ES6)
let arr = [1, 2, 3];
for (let value of arr) {
    console.log(value);
}

// for...in (object properties)
let obj = {a: 1, b: 2, c: 3};
for (let key in obj) {
    console.log(key + ": " + obj[key]);
}

// break and continue
for (let i = 0; i < 10; i++) {
    if (i === 3) continue;  // Skip 3
    if (i === 7) break;     // Stop at 7
    console.log(i);
}
```

---

## 5. Functions

```javascript
// Function declaration (hoisted)
function add(a, b) {
    return a + b;
}

// Function expression
const multiply = function(a, b) {
    return a * b;
};

// Arrow function (ES6)
const subtract = (a, b) => a - b;

const square = x => x * x;  // Single parameter, no parentheses

const greet = () => console.log("Hello!");

// Default parameters (ES6)
function greet(name = "Guest") {
    return "Hello, " + name;
}

// Rest parameters (ES6)
function sum(...numbers) {
    return numbers.reduce((a, b) => a + b, 0);
}
sum(1, 2, 3, 4);  // 10

// Spread operator (ES6)
const arr1 = [1, 2, 3];
const arr2 = [...arr1, 4, 5];  // [1, 2, 3, 4, 5]

// Callback function
function processArray(arr, callback) {
    for (let item of arr) {
        callback(item);
    }
}
processArray([1, 2, 3], console.log);

// Immediately Invoked Function Expression (IIFE)
(function() {
    console.log("Executed immediately!");
})();
```

---

## 6. Arrays

```javascript
// Creating arrays
let arr = [1, 2, 3, 4, 5];
let arr2 = new Array(3);  // Array with 3 empty slots

// Accessing elements
arr[0];        // 1
arr[arr.length - 1];  // 5

// Array methods
arr.push(6);           // Add to end: [1,2,3,4,5,6]
arr.pop();             // Remove from end: [1,2,3,4,5]
arr.unshift(0);        // Add to beginning: [0,1,2,3,4,5]
arr.shift();           // Remove from beginning: [1,2,3,4,5]

arr.indexOf(3);        // 2 (index of element)
arr.includes(3);       // true (ES6)
arr.slice(1, 3);       // [2, 3] (copy portion)
arr.splice(2, 1);      // Remove 1 element at index 2

arr.concat([6, 7]);    // [1,2,3,4,5,6,7]
arr.join("-");         // "1-2-3-4-5"
arr.reverse();         // [5,4,3,2,1]
arr.sort();            // Sort alphabetically

// Array iteration methods (ES5+)
arr.forEach(x => console.log(x));
let doubled = arr.map(x => x * 2);
let evens = arr.filter(x => x % 2 === 0);
let sum = arr.reduce((acc, x) => acc + x, 0);
let found = arr.find(x => x > 3);
let index = arr.findIndex(x => x > 3);
let allPositive = arr.every(x => x > 0);
let anyNegative = arr.some(x => x < 0);
```

---

## 7. Objects

```javascript
// Object literal
let person = {
    name: "John",
    age: 30,
    greet: function() {
        return "Hello, " + this.name;
    },
    // Shorthand method (ES6)
    sayBye() {
        return "Bye!";
    }
};

// Accessing properties
person.name;           // "John"
person["age"];         // 30
person.greet();        // "Hello, John"

// Adding/modifying properties
person.email = "john@example.com";
person.age = 31;

// Deleting properties
delete person.email;

// Object methods
Object.keys(person);        // ["name", "age", "greet", "sayBye"]
Object.values(person);      // ["John", 30, function, function]
Object.entries(person);     // [["name","John"], ["age",30], ...]

// Object destructuring (ES6)
let {name, age} = person;
let {name: n, age: a} = person;  // Rename

// Spread operator for objects (ES2018)
let clone = {...person};
let merged = {...obj1, ...obj2};

// Constructor function
function Person(name, age) {
    this.name = name;
    this.age = age;
}
let john = new Person("John", 30);

// ES6 Class
class Animal {
    constructor(name) {
        this.name = name;
    }

    speak() {
        console.log(this.name + " makes a sound.");
    }
}

class Dog extends Animal {
    speak() {
        console.log(this.name + " barks.");
    }
}

let dog = new Dog("Rex");
dog.speak();  // "Rex barks."
```

---

## 8. DOM Manipulation

```javascript
// Selecting elements
document.getElementById("myId");
document.getElementsByClassName("myClass");
document.getElementsByTagName("p");
document.querySelector(".myClass");        // First match
document.querySelectorAll(".myClass");     // All matches

// Creating elements
let div = document.createElement("div");
div.innerHTML = "<p>New content</p>";
div.textContent = "Plain text";
div.setAttribute("class", "newClass");
div.classList.add("anotherClass");
div.classList.remove("oldClass");
div.classList.toggle("active");

// Adding to DOM
document.body.appendChild(div);
parent.insertBefore(newNode, referenceNode);
parent.removeChild(child);
element.remove();  // Modern way

// Modifying content
element.innerHTML = "<strong>Bold</strong>";  // Parses HTML
element.textContent = "Plain text";            // No HTML parsing
element.innerText = "Visible text";            // Respects CSS

// Modifying styles
element.style.color = "red";
element.style.backgroundColor = "blue";
element.style.fontSize = "20px";

// Getting/setting attributes
element.getAttribute("href");
element.setAttribute("href", "https://example.com");
element.removeAttribute("href");

// Data attributes
// <div data-user-id="123" data-name="John">
element.dataset.userId;  // "123"
element.dataset.name;    // "John"
```

---

## 9. Events

```javascript
// Event handlers
element.onclick = function() {
    console.log("Clicked!");
};

// Event listeners (preferred)
element.addEventListener("click", function(event) {
    console.log("Clicked!");
    console.log(event.target);  // Element that triggered event
});

element.removeEventListener("click", handlerFunction);

// Common events
// Mouse: click, dblclick, mouseenter, mouseleave, mouseover, mouseout
// Keyboard: keydown, keyup, keypress
// Form: submit, change, input, focus, blur
// Window: load, resize, scroll, DOMContentLoaded

// Event object
element.addEventListener("click", function(e) {
    e.preventDefault();       // Prevent default action
    e.stopPropagation();      // Stop event bubbling
    e.target;                 // Element that triggered
    e.currentTarget;          // Element with listener
    e.type;                   // Event type
});

// Event delegation
document.getElementById("parent").addEventListener("click", function(e) {
    if (e.target.matches(".child")) {
        console.log("Child clicked");
    }
});

// Form events
form.addEventListener("submit", function(e) {
    e.preventDefault();
    let formData = new FormData(form);
    // Process form data
});

input.addEventListener("input", function(e) {
    console.log("Value: " + e.target.value);
});
```

---

## 10. AJAX and Fetch

```javascript
// XMLHttpRequest (traditional)
let xhr = new XMLHttpRequest();
xhr.open("GET", "https://api.example.com/data", true);
xhr.onreadystatechange = function() {
    if (xhr.readyState === 4 && xhr.status === 200) {
        let data = JSON.parse(xhr.responseText);
        console.log(data);
    }
};
xhr.send();

// Fetch API (modern)
fetch("https://api.example.com/data")
    .then(response => response.json())
    .then(data => console.log(data))
    .catch(error => console.error("Error:", error));

// Fetch with options
fetch("https://api.example.com/data", {
    method: "POST",
    headers: {
        "Content-Type": "application/json"
    },
    body: JSON.stringify({name: "John", age: 30})
})
.then(response => response.json())
.then(data => console.log(data));

// Async/Await (ES2017)
async function fetchData() {
    try {
        let response = await fetch("https://api.example.com/data");
        let data = await response.json();
        console.log(data);
    } catch (error) {
        console.error("Error:", error);
    }
}
fetchData();
```

---

## 11. Error Handling

```javascript
// try-catch-finally
try {
    // Code that might throw an error
    let result = riskyOperation();
} catch (error) {
    console.error("Error:", error.message);
} finally {
    // Always executes
    cleanup();
}

// Throwing errors
function divide(a, b) {
    if (b === 0) {
        throw new Error("Division by zero");
    }
    return a / b;
}

// Custom error
class ValidationError extends Error {
    constructor(message) {
        super(message);
        this.name = "ValidationError";
    }
}

throw new ValidationError("Invalid input");
```

---

## 12. Promises

```javascript
// Creating a promise
let promise = new Promise((resolve, reject) => {
    // Async operation
    setTimeout(() => {
        if (success) {
            resolve("Success!");
        } else {
            reject("Error!");
        }
    }, 1000);
});

// Using promises
promise
    .then(result => console.log(result))
    .catch(error => console.error(error))
    .finally(() => console.log("Done"));

// Promise.all - Wait for all
Promise.all([promise1, promise2, promise3])
    .then(results => console.log(results));

// Promise.race - First to complete
Promise.race([promise1, promise2])
    .then(result => console.log(result));

// Promise.allSettled - Wait for all, regardless of status
Promise.allSettled([promise1, promise2])
    .then(results => console.log(results));
```

---

## Quick Reference Table

| Concept | Syntax |
|---------|--------|
| Variable | `let x = 5;` or `const y = 10;` |
| Function | `function name(params) { }` |
| Arrow function | `(params) => expression` |
| Array | `[1, 2, 3]` |
| Object | `{key: value}` |
| Template literal | `` `Hello ${name}` `` |
| Destructuring | `let {a, b} = obj;` |
| Spread | `[...arr]` or `{...obj}` |
| Class | `class Name { constructor() {} }` |
| Promise | `new Promise((resolve, reject) => {})` |
| Async/Await | `async function() { await promise; }` |

---

## Exam Tips

1. **var vs let vs const**:
   - var: function-scoped, hoisted
   - let: block-scoped, not hoisted
   - const: block-scoped, cannot reassign

2. **== vs ===**:
   - ==: loose equality (type coercion)
   - ===: strict equality (no coercion)
   - Always prefer === for comparisons

3. **this Keyword**: Refers to different things based on context - the object calling the method, the global object, or undefined in strict mode.

4. **Hoisting**: var declarations and function declarations are moved to top of scope. let/const are not hoisted.

5. **Closures**: Inner function retains access to outer function's variables even after outer function returns.

6. **DOM Methods**: Know getElementById, querySelector, createElement, appendChild, addEventListener.

7. **Event Propagation**:
   - Bubbling: Event goes from target to ancestors
   - Capturing: Event goes from ancestors to target
   - Use stopPropagation() to stop bubbling

8. **AJAX**: Asynchronous JavaScript and XML - for making HTTP requests without page reload. Modern approach uses Fetch API.

9. **Promises**: Represent eventual completion or failure of async operation. Use .then() for success, .catch() for error.

10. **Array Methods**: map() transforms, filter() selects, reduce() accumulates, forEach() iterates.
