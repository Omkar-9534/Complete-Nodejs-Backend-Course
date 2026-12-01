# Different Types of Modules in Node.js

In Node.js, modules are mainly divided into **three types**:

1. User Modules (Custom Modules)
2. Core Modules (Native Modules)
3. NPM Modules (Third-Party Modules)

---

## 1. User Modules (Custom Modules)

User modules are modules that **we create ourselves** to organize and reuse our code.

- We create our own JavaScript files.
- We export functions, variables, objects, or classes from these files.
- We import them into other files whenever required.
- No installation is required.

### Example

**math.js**

```javascript
export const add = (a, b) => a + b;
```

**app.js**

```javascript
import { add } from "./math.js";

console.log(add(10, 20)); // 30
```

Since `math.js` is created by us, it is called a **User Module (Custom Module)**.

---

## 2. Core Modules (Native Modules)

Core modules are **built-in modules provided by Node.js**.

- They come with Node.js.
- No separate installation is required.
- They provide functionality for working with files, operating systems, paths, HTTP servers, and more.

### Examples of Core Modules

| Module   | Purpose                                 |
| -------- | --------------------------------------- |
| `fs`     | Work with files and directories         |
| `path`   | Handle file and directory paths         |
| `http`   | Create HTTP servers and handle requests |
| `os`     | Access operating system information     |
| `events` | Work with the EventEmitter system       |

### Example

```javascript
import fs from "fs";
```

We can also import core modules using the `node:` prefix:

```javascript
import fs from "node:fs";
```

The `node:` prefix explicitly indicates that the module belongs to Node.js.

**Good Practice:** Using the `node:` prefix makes the source of the module clear and avoids ambiguity with external packages.

---

## 3. NPM Modules (Third-Party Modules)

NPM modules are modules developed and published by external developers or organizations.

- They are not built into Node.js.
- We generally install them using npm.
- They help us avoid writing everything from scratch.
- They provide reusable functionality for our applications.

### Example: Installing Axios

Install the package:

```bash
npm install axios
```

Import it into our JavaScript file:

```javascript
import axios from "axios";
```

Here, `axios` is a third-party module because it is developed externally and installed through npm.

### Some Popular NPM Modules

| Package    | Purpose                                |
| ---------- | -------------------------------------- |
| `axios`    | Making HTTP requests                   |
| `express`  | Building web servers and APIs          |
| `mongoose` | Working with MongoDB                   |
| `dotenv`   | Managing environment variables         |
| `cors`     | Handling Cross-Origin Resource Sharing |

---

## Summary

| Type of Module | Source                              | Installation Required? |
| -------------- | ----------------------------------- | ---------------------- |
| User Module    | Created by us                       | No                     |
| Core Module    | Built into Node.js                  | No                     |
| NPM Module     | External developers / organizations | Usually yes            |

### Quick Revision

- **User Module** → Created by us.
- **Core Module** → Provided by Node.js.
- **NPM Module** → Created by others and installed using npm.
