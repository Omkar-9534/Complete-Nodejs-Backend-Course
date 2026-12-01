# Section 4 – Lecture 4: Module Object in Node.js

## 1. What is the Module Object?

In Node.js, every CommonJS file has its **own module object**.

The `module` object contains information about the current module and its relationship with other modules.

### Important Properties of the Module Object

### 1. `module.exports`

- The object that is actually returned when another file imports the current module using `require()`.
- Values assigned to `module.exports` are available to the importing file.
- It is the main object used to export values from a module.

Example:

```js
// math.js
module.exports = {
  add: (a, b) => a + b,
};
```

```js
// app.js
const math = require("./math");

console.log(math.add(10, 20)); // 30
```

### 2. `module.children`

- Contains an array of modules directly imported by the current module.
- If the current file imports other local modules, those modules can appear in this array.
- If no child modules are loaded, it is an empty array `[]`.

Example:

```js
// app.js
require("./add");
require("./product");

console.log(module.children);
```

Here, `add.js` and `product.js` are child modules of `app.js`.

### 3. `module.parent`

- Refers to the module that first loaded the current module.
- If a file is loaded by another module, its parent refers to that module.
- If a file is executed directly, its parent is generally `null`.

Example:

```js
// app.js
const math = require("./math");

console.log(module.parent);
```

When `math.js` is loaded by `app.js`, its parent refers to `app.js`.

**Note:** `module.parent` is a legacy property in modern Node.js. Prefer `require.main` or other appropriate module-system checks depending on the requirement.

### 4. `module.isPreloading`

- Its default value is `false`.
- It becomes `true` for a module loaded through the `--require` command-line option.

Example:

```bash
node --require ./math.js app.js
```

Explanation:

- `math.js` is loaded before `app.js` starts executing.
- Node.js preloads `math.js`.
- Inside `math.js`, `module.isPreloading` is `true` during preloading.

### 5. `module.paths`

- Contains an array of paths that Node.js uses to resolve modules.
- These paths are used when searching for modules through `require()`.
- Node.js checks the relevant `node_modules` directories, starting from the current module's directory and moving up through parent directories.

Example:

```js
console.log(module.paths);
```

Example output:

```js
[
  "/home/Omkar/project/node_modules",
  "/home/Omkar/node_modules",
  "/home/node_modules",
  "/node_modules",
];
```

**Why are there multiple paths?**

Suppose we install an external package like `axios`.

Node.js searches the applicable `node_modules` directories to find that package.

It starts with the closest directory and moves towards the root directory.

---

## 2. Why Are These Variables Available in Local Scope?

You may have noticed that variables such as:

- `exports`
- `require`
- `module`
- `__filename`
- `__dirname`

are automatically available inside CommonJS files.

**Reason: Module Wrapper Function**

Node.js internally wraps every CommonJS module inside a function.

```js
(function (exports, require, module, __filename, __dirname) {
  // Your module code goes here
});
```

This function is called the **Module Wrapper Function**.

### Why does Node.js use this wrapper?

1. It provides these variables automatically to each module.
2. It keeps module-level variables inside their own function scope.
3. Each CommonJS file gets its own module context.
4. It helps prevent variables in different modules from conflicting with each other.

---

## 3. Quick Revision

| Property              | Purpose                                                   |
| --------------------- | --------------------------------------------------------- |
| `module.exports`      | Exports values from the current module                    |
| `module.children`     | Contains directly loaded child modules                    |
| `module.parent`       | Refers to the module that first loaded the current module |
| `module.isPreloading` | Indicates whether the module is being preloaded           |
| `module.paths`        | Contains paths used for module resolution                 |

### Important Points to Remember

- Every CommonJS file has its own `module` object.
- `module.exports` is returned by `require()`.
- `module.children` contains child modules.
- `module.parent` represents the parent module that first loaded it.
- `module.isPreloading` is related to the `--require` option.
- `module.paths` helps Node.js resolve modules.
- Node.js uses the Module Wrapper Function to provide CommonJS variables.

**End of Section 4 – Lecture 4**
