# Section 4 - Lecture 1: Module System in Node.js

## 1. What is a Module?

A module is simply a reusable piece of code that can be used in different files.

Node.js supports two main module systems:

1. **CommonJS (CJS)** – Traditional Node.js module system.
2. **ES Modules (ESM)** – Modern JavaScript module system.

## 2. Variable Scope in Browser vs Node.js

Consider:

```js
var a = 5;
```

### In Browser (JavaScript)

- When `var` is declared at the top level of a classic browser script, it becomes a property of the global object (`window`).
- Therefore, it can be accessed using `window.a`.

### In Node.js (CommonJS)

- When `var` is declared at the top level of a file, it belongs to that module's local scope.
- It does not become a property of the global object.

## 3. Creating Global Variables in Node.js

Node.js provides a global object called `global`.

We can create a global property using:

```js
global.num1 = 10;

console.log(global.num1);
```

**Output:**

```text
10
```

We can also access the global property without writing `global.`:

```js
console.log(num1);
```

**Output:**

```text
10
```

This works in normal CommonJS code because Node.js can resolve global object properties as identifiers.

## 4. Browser vs Node.js

| Browser JavaScript                                                | Node.js (CommonJS)                         |
| ----------------------------------------------------------------- | ------------------------------------------ |
| Global object is `window`                                         | Global object is `global`                  |
| Top-level `var` becomes a property of `window` in classic scripts | Top-level `var` is module-local            |
| Access global property using `window.a`                           | Access global property using `global.num1` |

## 5. Important Points to Remember

1. Top-level `var` in a classic browser script becomes global.
2. Top-level `var` in a CommonJS file is module-local.
3. Node.js provides the `global` object.
4. Use `global.variableName` to create a global property.
5. Avoid unnecessary global variables in applications.

### Quick Revision

- Browser → `window`
- Node.js → `global`
- `var a = 5` → Module-local in CommonJS.
- `global.num1 = 10` → Global property in Node.js.
