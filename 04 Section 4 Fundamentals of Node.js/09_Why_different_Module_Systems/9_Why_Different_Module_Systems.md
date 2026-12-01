# Section 4 – Lecture 9: Why Different Module Systems?

## 1. Why Do We Have Different Module Systems?

JavaScript has different module systems because JavaScript originally did not have a built-in module system.

When Node.js was introduced in 2009, JavaScript lacked a native way to organize code into separate modules. Node.js needed a module system to build complex and scalable applications.

That's why Node.js adopted **CommonJS (CJS)**.

Later, JavaScript introduced its own standardized native module system called **ES Modules (ESM)**.

---

## 2. Important Facts

- Node.js was introduced in **2009**.
- At that time, JavaScript did not have a built-in module system.
- Node.js was designed for building complex and scalable applications.
- To organize code into modules, Node.js adopted **CommonJS (CJS)**.
- CommonJS provides `require()` and `module.exports`.
- JavaScript later introduced its native module system called **ES Modules (ESM)**.
- ES Modules use `import` and `export`.

---

## 3. Different Module Systems

### CommonJS (CJS)

CommonJS is a module system used by Node.js before JavaScript had a standardized native module system.

```js
const math = require("./math.js");

module.exports = math;
```

### ES Modules (ESM)

ES Modules are the standardized native module system of JavaScript.

```js
import { sum } from "./math.js";

export { sum };
```

---

## 4. Timeline

- **2009:** Node.js introduced CommonJS support to organize JavaScript code into modules.
- **2015:** ES6 (ECMAScript 2015) introduced the standardized ES Module syntax.

---

## 5. Core Understanding

JavaScript originally had no native module system. Node.js needed modules to organize large applications, so it adopted CommonJS. Later, JavaScript introduced its own standardized module system, ES Modules.

Therefore, we have different module systems because CommonJS came before JavaScript's native module system.

---

## 6. Quick Revision

| CommonJS (CJS)        | ES Modules (ESM)                |
| --------------------- | ------------------------------- |
| `require()`           | `import`                        |
| `module.exports`      | `export`                        |
| Node.js module system | Native JavaScript module system |
| Introduced before ESM | Standardized in ES6 (2015)      |

**Remember:** CommonJS was adopted by Node.js when JavaScript had no native module system. ES Modules were introduced later as the standard module system for JavaScript.
