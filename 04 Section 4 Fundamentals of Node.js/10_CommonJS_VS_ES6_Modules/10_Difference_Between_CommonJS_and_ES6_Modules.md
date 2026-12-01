# Difference Between CommonJS (CJS) and ES6 Modules (ESM)

Node.js supports two major module systems:

1. **CommonJS (CJS)** – Uses `require()` and `module.exports`.
2. **ES6 Modules (ESM)** – Uses `import` and `export`.

---

## 1. CommonJS (CJS)

- Module loading is synchronous when using `require()`.
- Imports are not hoisted like ES module imports.
- Top-level `await` is not supported.
- Multiple values can be exported using `module.exports = {}`.
- Strict mode is not enabled by default.
- File extensions can be omitted in certain `require()` cases.
- Can load supported modules and files using `require()`.
- Conventionally uses the `.cjs` extension.
- `"type": "commonjs"` in `package.json` is optional because CommonJS is the default for `.js` files in Node.js when no other module configuration applies.
- At the top level, `this` refers to `module.exports`.

### Example

```js
// math.cjs

function add(a, b) {
  return a + b;
}

function sub(a, b) {
  return a - b;
}

module.exports = { add, sub };
```

---

## 2. ES6 Modules (ESM)

- Uses an asynchronous module loading and linking system.
- Static imports are hoisted and processed before module execution.
- Top-level `await` is supported.
- Multiple values can be exported using named exports and default exports.
- Strict mode is enabled by default.
- Relative import paths normally require file extensions in Node.js.
- Supports JavaScript modules and other supported module formats, including importing CommonJS modules.
- Conventionally uses the `.mjs` extension.
- `.js` files can be treated as ES modules by setting `"type": "module"` in `package.json`.
- At the top level, `this` is `undefined`.

### Example

```js
// math.js

export function add(a, b) {
  return a + b;
}

export function sub(a, b) {
  return a - b;
}
```

---

## 3. File Extension Rules

### CommonJS

| Extension / Configuration | Meaning                                                 |
| ------------------------- | ------------------------------------------------------- |
| `.cjs`                    | Always treated as CommonJS                              |
| `.js`                     | CommonJS by default, depending on package configuration |
| `"type": "commonjs"`      | Explicitly treats `.js` files as CommonJS               |

### ES Modules

| Extension / Configuration  | Meaning                          |
| -------------------------- | -------------------------------- |
| `.mjs`                     | Always treated as ES Module      |
| `.js` + `"type": "module"` | Treats `.js` files as ES Modules |

Example `package.json`:

```json
{
  "type": "module"
}
```

---

## 4. Difference Between `require()` and `import`

### CommonJS

```js
const { add, sub } = require("./math");

console.log(add(10, 5));
console.log(sub(10, 5));
```

- `require()` is a function call.
- It loads the module synchronously.
- It can be used conditionally and dynamically.

### ES Modules

```js
import { add, sub } from "./math.js";

console.log(add(10, 5));
console.log(sub(10, 5));
```

- Static `import` is a declaration.
- It is processed before normal module execution.
- Static imports cannot be used conditionally inside blocks.
- Dynamic `import()` can be used when conditional or runtime loading is required.

---

## 5. Difference in `this`

### CommonJS

```js
console.log(this === module.exports); // true
```

In CommonJS, top-level `this` refers to `module.exports`.

### ES Modules

```js
console.log(this); // undefined
```

In ES Modules, top-level `this` is `undefined` because ES modules operate in strict mode.

---

## 6. Comparison Table

| Feature                  | CommonJS (CJS)          | ES Modules (ESM)           |
| ------------------------ | ----------------------- | -------------------------- |
| Import syntax            | `require()`             | `import`                   |
| Export syntax            | `module.exports`        | `export`                   |
| Module loading           | Synchronous `require()` | ESM loading/linking system |
| Static import hoisting   | No                      | Yes                        |
| Top-level await          | Not supported           | Supported                  |
| Strict mode              | Not enabled by default  | Enabled by default         |
| Top-level `this`         | `module.exports`        | `undefined`                |
| Common extension         | `.cjs`                  | `.mjs`                     |
| `.js` configuration      | CommonJS by default     | `"type": "module"`         |
| Relative file extensions | Can often be omitted    | Normally required          |
| Dynamic loading          | `require()`             | `import()`                 |

---

## 7. Important Points to Remember

- CommonJS uses `require()` and `module.exports`.
- ES Modules use `import` and `export`.
- `require()` loads modules synchronously.
- Static ES module imports are hoisted.
- ES Modules support top-level `await`.
- ES Modules automatically use strict mode.
- Top-level `this` is `module.exports` in CommonJS and `undefined` in ESM.
- `.cjs` explicitly identifies CommonJS files.
- `.mjs` explicitly identifies ES Module files.
- The `package.json` `"type"` field determines how `.js` files are interpreted within its package scope.

---

## Quick Revision

**CommonJS (CJS):**

```js
const data = require("./file");
module.exports = data;
```

**ES Modules (ESM):**

```js
import data from "./file.js";
export default data;
```
