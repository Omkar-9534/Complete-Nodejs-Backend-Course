# Section 4: Fundamentals of Node.js

## Lecture 12: NPM Modules (Node.js Packages)

## 1. What is NPM?

**NPM (Node Package Manager)** is the default package manager for Node.js. It helps us install, manage, update, and remove packages that we want to use in our Node.js applications.

NPM consists of:

- **npm CLI** – A command-line tool used to manage packages.
- **npm Registry** – An online repository containing thousands of reusable JavaScript packages.
- **Packages** – Reusable code that developers can install and use in their projects.

Examples of popular NPM packages:

- `chalk` – Adds colors and styling to terminal output.
- `axios` – Makes HTTP requests to APIs.
- `express` – Helps build web servers and APIs.
- `nodemon` – Automatically restarts the application when files change.

---

## 2. What is an NPM Package?

An NPM package is reusable code distributed in a package format that can be used in different projects.

Instead of writing everything from scratch, we can install existing packages and use their functionality.

For example, instead of manually implementing HTTP requests, we can use Axios.

```bash
npm install axios
```

After installation, the package becomes available inside the project's `node_modules` directory.

---

## 3. Installing NPM Packages

### Install a package

```bash
npm install chalk
```

Or use the shorter command:

```bash
npm i chalk
```

### Install multiple packages

```bash
npm install chalk axios express
```

NPM installs all specified packages and their required dependencies.

### Install a specific version

```bash
npm install chalk@4
```

### Install a package globally

```bash
npm install -g nodemon
```

Global packages are generally installed to a system-wide npm location and can be used from the terminal.

---

## 4. What is `node_modules`?

`node_modules` is the directory where NPM installs packages and their dependencies for a project.

Example:

```text
my-project/
│
├── app.js
├── package.json
├── package-lock.json
│
└── node_modules/
    ├── chalk/
    ├── axios/
    └── ...
```

### Important points

- It contains installed packages.
- Packages can contain JavaScript files, `package.json`, and other resources.
- A package can have its own dependencies.
- Dependencies may also install their own dependencies, resulting in nested or hoisted package structures.
- We generally don't manually modify installed packages inside `node_modules`.
- `node_modules` is usually excluded from Git using `.gitignore`.

---

## 5. How Node.js Finds a Package

When we write:

```javascript
const chalk = require("chalk");
```

Node.js searches for the requested package using its module resolution mechanism.

For a bare package name like `chalk`, Node generally searches for `node_modules` directories starting from the current module's directory and moving upward through parent directories.

For example:

```text
my-project/
│
├── app.js
│
└── node_modules/
    └── chalk/
```

Node.js finds the `chalk` package inside `node_modules`.

When a package has a `package.json`, Node.js uses its package configuration and entry-point rules to determine which file to load.

---

## 6. Creating a Package Manually Inside `node_modules`

We can also create a package manually inside `node_modules`, without downloading it from the NPM registry.

Example:

```text
my-project/
│
├── node_modules/
│   └── maths/
│       ├── math.cjs
│       ├── math.mjs
│       └── package.json
│
└── app.js
```

Here:

- `maths` is the package name.
- `math.cjs` is the CommonJS entry file.
- `math.mjs` is the ES Module entry file.
- `package.json` defines the package configuration and export rules.

Because `maths` exists inside `node_modules`, we can import it using its package name:

```javascript
require("maths");
```

We don't need to specify the relative file path.

> A package doesn't have to be downloaded from the NPM registry to be resolved by its name. A manually created package inside `node_modules` can also be resolved by Node.js.

---

## 7. The `package.json` Inside a Package

A package can have its own `package.json`, which defines metadata and configuration for that package.

Example:

```json
{
  "main": "maths.js",
  "module": "maths.cjs",
  "exports": {
    "import": "./maths.js",
    "require": "./maths.cjs"
  }
}
```

### `main`

The `main` field traditionally specifies the package's default entry point.

```json
{
  "main": "./maths.cjs"
}
```

It is mainly used as a fallback entry point when the package doesn't provide a matching `exports` configuration.

### `module`

The `module` field is commonly used by bundlers to indicate an ES Module entry point.

It is not a standard Node.js package resolution condition in the same way as `main` or `exports`.

### `exports`

The `exports` field defines which entry points are exposed by the package and how Node.js resolves them.

It can support different entry points for different module systems.

---

## 8. Conditional Exports

Conditional exports allow a package to provide different files depending on how the package is accessed.

Example:

```json
{
  "exports": {
    "import": "./math.mjs",
    "require": "./math.cjs"
  }
}
```

Here:

| Condition | Entry file | Module type |
| --------- | ---------- | ----------- |
| `import`  | `math.mjs` | ES Module   |
| `require` | `math.cjs` | CommonJS    |

Node.js selects the appropriate entry point based on the loading mechanism.

- `import` uses the `import` condition.
- `require()` uses the `require` condition.

This allows a package to support both CommonJS and ES Modules.

---

## 9. CommonJS Package Example

### `math.cjs`

```javascript
const num = 100;
const myName = "Omkar";

module.exports = {
  num,
  myName,
};
```

This file uses the CommonJS module system.

### CommonJS characteristics

- Uses `require()` to import modules.
- Uses `module.exports` or `exports` to export values.
- Commonly uses the `.cjs` extension.
- `require()` loads CommonJS modules.

---

## 10. ES Module Package Example

### `math.mjs`

```javascript
export const num = 200;
export const myName = "Omkar";
```

This file uses the ES Module system.

### ES Module characteristics

- Uses `import` to import modules.
- Uses `export` to export values.
- Commonly uses the `.mjs` extension.
- Supports named exports and default exports.

---

## 11. Importing the Package Using CommonJS

### `app.js`

```javascript
const { num, myName } = require("maths");

console.log(num);
console.log(myName);
```

Output:

```text
100
Omkar
```

When Node.js executes:

```javascript
require("maths");
```

It resolves the package and selects the entry point associated with the `require` condition.

In our example:

```json
{
  "exports": {
    "import": "./math.mjs",
    "require": "./math.cjs"
  }
}
```

Therefore, `require("maths")` loads `math.cjs`.

---

## 12. Importing the Package Using ES Modules

```javascript
import { num, myName } from "maths";

console.log(num);
console.log(myName);
```

When Node.js executes this import, it selects the entry point associated with the `import` condition.

In our example:

```json
{
  "exports": {
    "import": "./math.mjs",
    "require": "./math.cjs"
  }
}
```

Therefore, the ES Module import loads `math.mjs`.

---

## 13. Why Do We Need Conditional Exports?

A package developer may want to support applications using both CommonJS and ES Modules.

Instead of maintaining only one entry point, the package can expose different files for different module systems.

```text
                  maths package
                       │
                 package.json
                       │
              ┌────────┴────────┐
              │                 │
           import             require
              │                 │
           math.mjs          math.cjs
              │                 │
          ES Modules         CommonJS
```

This makes a package compatible with consumers using different module systems.

---

## 14. What is `package-lock.json`?

`package-lock.json` is automatically generated and maintained by NPM.

It records the exact dependency tree and resolved package versions installed in the project.

### Why is it important?

- Helps install consistent dependency versions.
- Records resolved versions of packages and their dependencies.
- Helps developers reproduce the same dependency tree across environments.
- Should generally be committed to Git for applications.

---

## 15. `package.json` vs `package-lock.json`

| `package.json`                                 | `package-lock.json`                        |
| ---------------------------------------------- | ------------------------------------------ |
| Defines project metadata and dependencies      | Records the resolved dependency tree       |
| Contains version ranges                        | Records exact resolved package versions    |
| Created or maintained by the developer and npm | Automatically generated and updated by npm |
| Describes what the project needs               | Helps reproduce what was installed         |

---

## 16. Useful NPM Commands

| Command                  | Purpose                                            |
| ------------------------ | -------------------------------------------------- |
| `npm init`               | Creates `package.json` interactively               |
| `npm init -y`            | Creates `package.json` with default values         |
| `npm install chalk`      | Installs a package                                 |
| `npm i axios`            | Short form of installing a package                 |
| `npm install`            | Installs dependencies defined in `package.json`    |
| `npm uninstall chalk`    | Removes a package                                  |
| `npm update`             | Updates dependencies within allowed version ranges |
| `npm list`               | Displays installed packages                        |
| `npm list --depth=0`     | Displays direct project dependencies               |
| `npm install -g nodemon` | Installs a package globally                        |
| `npm install chalk@4`    | Installs a specific major version                  |

---

## 17. Important Terminology

| Term                | Meaning                                                   |
| ------------------- | --------------------------------------------------------- |
| NPM                 | Node Package Manager                                      |
| Package             | Reusable code distributed for use in applications         |
| NPM Registry        | Online package repository                                 |
| `node_modules`      | Directory containing installed packages                   |
| `package.json`      | Package and project configuration file                    |
| `package-lock.json` | Lock file recording resolved dependency versions          |
| Dependency          | External package required by a project                    |
| CommonJS (CJS)      | Module system using `require()` and `module.exports`      |
| ES Modules (ESM)    | Module system using `import` and `export`                 |
| `exports`           | Defines package entry points and access rules             |
| Conditional exports | Select different entry points based on loading conditions |

---

## 18. Final Summary

- NPM is the default package manager for Node.js.
- NPM packages allow us to reuse existing code.
- Packages can be installed from the NPM registry.
- NPM installs packages into `node_modules`.
- Packages can be created manually inside `node_modules`.
- Node.js resolves packages using their package name.
- A package can contain a `package.json` file.
- The `exports` field defines package entry points and can support conditional exports.
- CommonJS uses `require()` and `module.exports`.
- ES Modules use `import` and `export`.
- Conditional exports allow a package to support both CJS and ESM.
- `package-lock.json` records the resolved dependency tree.

**The most important concept from this lecture:**

> NPM packages are reusable modules. Node.js resolves packages by their names, and a package's `package.json` can control which file is loaded using `exports` and conditional exports.
