# Section 4 – Lecture 6: Custom Require Function

## 1. Introduction

In this lecture, we created a custom module-loading function called `loadModule()` to understand how a module can be loaded from another file and how its exported values can be returned.

Instead of using Node.js's built-in module loading mechanism for our own files, we manually:

1. Read the file using the `fs` module.
2. Execute the file content using `eval()`.
3. Store functions or values inside an object called `send`.
4. Return that object from the function.

---

## 2. Custom Module Loader

```javascript
const b = loadModule("./math.js");
const { sum } = loadModule("./sum.js");

console.log(b);
console.log(sum(1, 2, 3, 4));

function loadModule(path) {
  const fs = require("fs");
  const fileContent = fs.readFileSync(path, "utf-8").toString();

  return (function (send) {
    eval(fileContent);
    return send;
  })({});
}
```

---

## 3. Understanding `loadModule()`

### Step 1: Import the `fs` Module

```javascript
const fs = require("fs");
```

- `fs` is a built-in Node.js module.
- It is used to interact with the file system.
- Here, it is used to read the content of another JavaScript file.

### Step 2: Read the File Content

```javascript
const fileContent = fs.readFileSync(path, "utf-8").toString();
```

- `readFileSync()` reads the file synchronously.
- `path` specifies the file to read.
- `"utf-8"` returns the file content as a readable string.

### Step 3: Execute the File Content

```javascript
eval(fileContent);
```

- `eval()` executes JavaScript code stored inside a string.
- The code from the loaded file is executed inside the function's scope.
- The loaded file can access the `send` object.

### Step 4: Return the `send` Object

```javascript
return send;
```

- Returns the object containing the functions or values attached by the loaded file.
- This object can be used in the file that called `loadModule()`.

---

## 4. Understanding the IIFE

```javascript
return (function (send) {
  eval(fileContent);
  return send;
})({});
```

This is an **IIFE (Immediately Invoked Function Expression)**.

- A function is created and executed immediately.
- `{}` is passed as an argument to the function.
- The empty object becomes the `send` parameter.
- The loaded file adds properties or functions to `send`.
- Finally, the modified `send` object is returned.

Initially:

```javascript
send = {};
```

After executing the loaded file, it may contain functions or values.

---

## 5. Example: `sum.js`

```javascript
send.sum = (...nums) => nums.reduce((acc, curr) => acc + curr, 0);
```

- `send.sum` adds a `sum` function to the `send` object.
- `...nums` accepts multiple arguments.
- `reduce()` adds all the numbers and returns the total.

When loaded, the returned object looks like:

```javascript
{
  sum: [Function];
}
```

---

## 6. Using the Loaded Module

```javascript
const { sum } = loadModule("./sum.js");

console.log(sum(1, 2, 3, 4));
```

Using object destructuring, we extract the `sum` function from the returned object.

**Output:**

```text
10
```

---

## 7. Key Takeaways

- A custom `loadModule()` function can load JavaScript code from another file.
- `fs.readFileSync()` reads the file content.
- `eval()` executes the loaded JavaScript code.
- `send` is an object used to store functions and values.
- The IIFE creates a separate function scope and executes immediately.
- `loadModule()` returns the modified `send` object.
- This is a simplified educational example of module loading, not the actual internal implementation of Node.js `require()`.
