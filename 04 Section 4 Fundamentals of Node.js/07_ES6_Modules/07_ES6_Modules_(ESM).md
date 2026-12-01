# ES6 Modules (ESM) in Node.js

## 1. Named Exports

In ES6 Modules, we can export variables, functions, constants, and other values using their names. This is called a **Named Export**.

### Exporting

```js
// math.js
export const num = 5;

export const sum = (a, b) => a + b;
```

### Importing

To import named exports, we use curly braces `{}` and the exact exported name.

```js
// index.js
import { num, sum } from "./math.js";

console.log(num);
console.log(sum(10, 20));
```

**Important:**

- Named imports use curly braces `{}`.
- Names must match the exported names.
- Named exports can be imported together.
- ES Modules require the file extension when importing local files in Node.js.

---

## 2. File Extension Rule (ESM vs CommonJS)

### CommonJS (CJS)

CommonJS uses `require()`. Node.js supports extension resolution for certain file imports.

```js
const data = require("./file");
```

Node.js may automatically resolve the file extension in CommonJS.

### ES6 Modules (ESM)

ES Modules require the exact file path and extension for relative imports.

```js
import data from "./file.js";
```

❌ Incorrect:

```js
import data from "./file";
```

✅ Correct:

```js
import data from "./file.js";
```

**Note:** For relative and absolute ESM imports, Node.js generally requires the file extension to be specified.

---

## 3. Enabling ES6 Modules in Node.js

Node.js supports ES Modules in two main ways.

### Method 1: Using `.mjs`

Use the `.mjs` file extension.

```text
index.mjs
math.mjs
```

Node.js automatically treats `.mjs` files as ES Modules.

### Method 2: Using `package.json`

Add the following property to `package.json`:

```json
{
  "type": "module"
}
```

Now Node.js treats `.js` files in that package scope as ES Modules.

---

## 4. Missing CommonJS Globals in ES Modules

In CommonJS, we can directly use certain variables and functions:

```js
require();
__dirname;
__filename;
```

These are not directly available in ES Modules.

| CommonJS         | ES Modules                  |
| ---------------- | --------------------------- |
| `require()`      | Not available directly      |
| `__dirname`      | Not available directly      |
| `__filename`     | Not available directly      |
| `module.exports` | `export` / `export default` |

ES Modules use a different module system, so CommonJS-specific variables are not available directly.

---

## 5. Scope Difference (Very Important)

### CommonJS

CommonJS modules are not automatically in strict mode.

```js
b = 8;
```

In non-strict CommonJS code, assigning to an undeclared variable may create a global variable.

### ES Modules

ES Modules automatically use **Strict Mode**.

```js
b = 8;
```

❌ This throws a `ReferenceError` because `b` has not been declared.

Correct:

```js
const b = 8;
```

### Key Points

- ES Modules automatically use strict mode.
- Variables must be declared using `let`, `const`, or `var`.
- Top-level variables are module-scoped, not global.
- Each ES Module has its own scope.

---

## 6. Default Export

A module can export one default value using `export default`.

### Exporting

```js
// user.js
const name = "Omkar";

export default name;
```

### Importing

```js
// index.js
import name from "./user.js";

console.log(name);
```

### Renaming a Default Import

We can use any name while importing a default export.

```js
import username from "./user.js";
```

**Key Points:**

- Default imports do not use curly braces.
- The importing name can be different from the exported variable name.
- A module can have only one default export.

---

## 7. Named Export and Default Export Together

ES Modules allow us to use named exports and a default export in the same file.

### Exporting

```js
// utils.js

export const sum = (a, b) => a + b;

export default function multiply(a, b) {
  return a * b;
}
```

### Importing

```js
// index.js

import multiply, { sum } from "./utils.js";

console.log(sum(10, 20));
console.log(multiply(10, 20));
```

### Import Syntax

- Default import → `multiply`
- Named import → `{ sum }`

The default import is written outside the curly braces, while named imports are written inside them.

---

## 8. CommonJS vs ES Modules Export Behavior

### CommonJS

```js
exports.sum = 7;

module.exports = sum;
```

Here, `module.exports = sum` replaces the existing exported object.

If we assign a new value to `module.exports`, the previous object containing `exports.sum` is no longer the final exported value.

### ES Modules

ES Modules provide a structured export system that supports:

- Multiple named exports
- One default export
- Clear import and export syntax
- Static module structure

Example:

```js
export const num = 5;
export const sum = (a, b) => a + b;

export default function multiply(a, b) {
  return a * b;
}
```

---

# 9. CommonJS vs ES Modules – Quick Revision

| Feature                   | CommonJS (CJS)                      | ES Modules (ESM)                           |
| ------------------------- | ----------------------------------- | ------------------------------------------ |
| Export                    | `module.exports`, `exports`         | `export`, `export default`                 |
| Import                    | `require()`                         | `import`                                   |
| Default system in Node.js | Traditionally CJS                   | Enabled using `.mjs` or `"type": "module"` |
| File extension            | Often optional for local resolution | Required for relative imports              |
| Strict Mode               | Not automatic                       | Automatically enabled                      |
| `require`                 | Available                           | Not directly available                     |
| `__dirname`               | Available                           | Not directly available                     |
| Named exports             | Through exported objects            | Native named exports                       |
| Default export            | Via `module.exports`                | `export default`                           |

---

# 10. Important Points to Remember

1. ES Modules use `import` and `export`.
2. Named imports require curly braces `{}`.
3. Named imports must match the exported names.
4. Relative ESM imports in Node.js generally require file extensions.
5. `.mjs` files are automatically treated as ES Modules.
6. Adding `"type": "module"` to `package.json` enables ESM for `.js` files in that package scope.
7. ES Modules automatically use Strict Mode.
8. CommonJS globals such as `require`, `__dirname`, and `__filename` are not directly available in ESM.
9. A module can have multiple named exports.
10. A module can have only one default export.
11. Named exports and a default export can be used together.

---

## One-Line Revision

**CommonJS uses `require()` and `module.exports`, whereas ES Modules use `import` and `export`, with native named and default exports and automatic strict mode.**
