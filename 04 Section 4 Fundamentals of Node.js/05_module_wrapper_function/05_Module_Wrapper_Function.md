# Section 4 – Lecture 5: Module Wrapper Function

## 1. What is the Module Wrapper Function?

In Node.js, every JavaScript file is treated as a module (in the CommonJS module system).

Before executing a CommonJS module, Node.js wraps its code inside a function called the **Module Wrapper Function**.

This wrapper is created internally by Node.js. We do not need to write it manually.

### Basic Module Wrapper Structure

```js
(function (exports, require, module, __filename, __dirname) {
  // Your module code goes here
});
```

This wrapper provides a separate scope for every module and makes important module-related variables available.

---

## 2. What Happens When We Run a File?

When we execute:

```bash
node app.js
```

Node.js internally performs the following steps:

1. Reads the code inside `app.js`.
2. Wraps the module code inside the Module Wrapper Function.
3. Provides the required wrapper parameters.
4. Executes the wrapped function.

### Internal Representation

Suppose `app.js` contains:

```js
console.log("Hello from Node.js");

const x = 10;

console.log(x);
```

Internally, Node.js executes the code approximately like this:

```js
(function (exports, require, module, __filename, __dirname) {
  console.log("Hello from Node.js");

  const x = 10;

  console.log(x);
});
```

Node.js handles the wrapping and execution internally.

---

## 3. Why Does Node.js Use a Module Wrapper Function?

### A. To Avoid Global Scope Pollution

Because the code executes inside a function, variables declared inside a module remain local to that module.

```js
let x = 10;
```

Here, `x` is local to the current module and does not automatically become a global variable.

This helps prevent naming conflicts between different files.

### B. To Provide Module-Specific Variables

The wrapper function provides five important parameters:

| Parameter    | Purpose                                                    |
| ------------ | ---------------------------------------------------------- |
| `exports`    | Shortcut used to export values from a module               |
| `require`    | Used to import other modules                               |
| `module`     | Represents the current module                              |
| `__filename` | Absolute path of the current file                          |
| `__dirname`  | Absolute path of the directory containing the current file |

These variables may look like global variables, but in CommonJS modules they are actually provided as parameters to the wrapper function.

---

## 4. How Does `require()` Work With the Module Wrapper?

Suppose we import another file:

```js
const data = require("./test");
```

Node.js internally performs the following operations:

1. Resolves the module path.
2. Finds the required module.
3. Wraps the module's code inside its own Module Wrapper Function.
4. Creates a module object for that module.
5. Executes the wrapped module code.
6. Returns the module's `module.exports` value.

If the module has already been loaded and cached, Node.js generally returns its cached exports instead of executing it again.

---

## 5. Each Module Gets Its Own Wrapper

Suppose we have the following files:

```text
project/
│
├── app.js
├── a.js
└── b.js
```

### Module Dependency Structure

```text
app.js
  └── a.js
        └── b.js
```

If `app.js` requires `a.js`, and `a.js` requires `b.js`:

- `app.js` gets its own Module Wrapper Function.
- `a.js` gets its own Module Wrapper Function.
- `b.js` gets its own Module Wrapper Function.
- Each module has its own local scope.
- Each module has its own module object.

Each module is wrapped and executed independently.

This is module isolation, not recursion.

---

## 6. Important Relationship Between `exports` and `module.exports`

Inside the Module Wrapper Function, `exports` initially refers to the same object as `module.exports`.

```js
exports === module.exports; // true initially
```

Example:

```js
exports.name = "Node.js";

module.exports.age = 24;
```

Both work because they modify the same object.

However, reassignment behaves differently:

```js
exports = {
  name: "Node.js",
};
```

This only changes the local `exports` reference. It does not replace `module.exports`.

Since `require()` returns `module.exports`, reassigning `exports` alone will not change the exported value.

---

## 7. Key Points to Remember

- Node.js wraps CommonJS module code inside a Module Wrapper Function.
- We do not manually write the wrapper in normal Node.js development.
- Every CommonJS module has its own scope.
- Variables declared inside a module do not automatically become global variables.
- The wrapper provides five parameters: `exports`, `require`, `module`, `__filename`, and `__dirname`.
- Each module gets its own module object.
- `require()` returns `module.exports`.
- CommonJS modules are cached after they are successfully loaded.
- Each module is wrapped independently; this is module isolation, not recursion.

---

## 8. One-Line Summary

The **Module Wrapper Function** is an internal function used by Node.js to wrap and execute every CommonJS module, providing its own scope and the special module-related parameters.
