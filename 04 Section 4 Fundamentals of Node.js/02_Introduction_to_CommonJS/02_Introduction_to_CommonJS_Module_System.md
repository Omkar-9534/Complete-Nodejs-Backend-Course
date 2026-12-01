# Section 4 – Lecture 2: Introduction to CommonJS Module System

## 1. What is a Module?

A **module is a file containing reusable JavaScript code**.

In Node.js, every JavaScript file is treated as a separate module under the CommonJS module system (unless another module system, such as ES Modules, is configured).

Modules help us:

- Organize code properly.
- Avoid lengthy and messy files.
- Reuse code in multiple places.
- Make code easier to maintain.
- Separate responsibilities.

This is similar to React, where we organize our code into separate components and files.

---

## 2. Why Do We Use Modules?

If we write all functions and logic in one file, the code becomes:

- Hard to read.
- Hard to maintain.
- Difficult to debug.
- Difficult to reuse.

Instead, we divide our code into smaller files and keep related functionality together.

---

## 3. Example – Creating Functions

Suppose we have two functions: `sum()` and `product()`.

```js
function sum(...nums) {
  return nums.reduce((curr, accu) => curr + accu);
}

function product(...nums) {
  return nums.reduce((curr, accu) => curr * accu);
}
```

Keeping all functions in a single file might become messy as the project grows.

Instead, we can separate them into individual modules.

### Project Structure

```text
02_Introduction_to_CommonJS/
│
├── sum.js
├── product.js
└── app.js
```

---

## 4. Exporting a Single Value from a Module

To make code available outside a module, CommonJS provides `module.exports`.

### sum.js

```js
function sum(...nums) {
  return nums.reduce((curr, accu) => curr + accu);
}

module.exports = sum;
```

Here:

- `sum` is our function.
- `module.exports` is used to define what the module exposes to other files.
- We assign the `sum` function to `module.exports`.

This makes the `sum` function available to other modules.

### product.js

```js
function product(...nums) {
  return nums.reduce((curr, accu) => curr * accu);
}

module.exports = product;
```

Similarly, here we export the `product` function.

---

## 5. Importing a Module Using `require()`

In CommonJS, we use `require()` to load another module.

### app.js

```js
const sum = require("./sum");
const product = require("./product");

console.log(sum(1, 2, 3, 4)); // 10
console.log(product(1, 2, 3, 4)); // 24
```

### Understanding the Paths

| Path        | Meaning                                              |
| ----------- | ---------------------------------------------------- |
| `./sum`     | Load the `sum` module from the current directory     |
| `./product` | Load the `product` module from the current directory |

Node.js resolves these paths and loads the corresponding modules.

In many CommonJS cases, we can omit the `.js` extension when using `require()`.

```js
require("./sum");
```

Instead of:

```js
require("./sum.js");
```

---

## 6. Understanding `require()` Clearly

`require()` is a function provided by the CommonJS module system.

It:

1. Accepts a module identifier, usually a path string.
2. Resolves the requested module.
3. Loads and executes the module if needed.
4. Returns the value of that module's `module.exports`.

### Example

**file.js**

```js
module.exports = "hello";
```

**app.js**

```js
const data = require("./file");

console.log(data);
```

**Output:**

```text
hello
```

### Why?

Because we assigned `"hello"` to `module.exports`.

Therefore, `require("./file")` returns `"hello"`.

> Whatever value a module assigns to `module.exports` is the value that `require()` returns when that module is loaded.

---

## 7. Exporting Multiple Values from One Module

Instead of creating separate files for every function, we can export multiple functions from a single module.

### math.js

```js
function sum(...nums) {
  return nums.reduce((a, b) => a + b);
}

function product(...nums) {
  return nums.reduce((a, b) => a * b);
}

module.exports = { sum, product };
```

Here, we export both functions together inside an object.

This is equivalent to:

```js
module.exports = {
  sum: sum,
  product: product,
};
```

Because JavaScript supports object property shorthand, we can write:

```js
{
  sum, product;
}
```

instead of:

```js
{ sum: sum, product: product }
```

---

## 8. Importing Multiple Values Using Destructuring

### app.js

```js
const { sum, product } = require("./math");

console.log(sum(1, 2, 3, 4)); // 10
console.log(product(1, 2, 3, 4)); // 24
```

Here, `require("./math")` returns an object containing the `sum` and `product` functions.

We use object destructuring to extract the `sum` and `product` properties into separate variables.

We can also import the complete object without destructuring:

```js
const math = require("./math");

console.log(math.sum(1, 2, 3, 4));
console.log(math.product(1, 2, 3, 4));
```

---

## 9. Why Can't We Export Multiple Values Directly?

Technically, `module.exports` can hold only one value at a time.

For example:

```js
module.exports = sum;
module.exports = product;
```

The second assignment replaces the first one.

Therefore, the module will export only `product`.

However, that single exported value can itself be an object or an array containing multiple values.

### Exporting using an object

```js
module.exports = { sum, product };
```

### Exporting using an array

```js
module.exports = [sum, product];
```

Both are valid.

---

## 10. Default Value of `module.exports`

Node.js initializes `module.exports` as an empty object.

```js
console.log(module.exports);
```

**Initial Output:**

```js
{
}
```

This is why we can directly add properties to it.

---

## 11. Different Ways to Export Modules in CommonJS

In CommonJS, we can export multiple functions in different ways.

### Method 1 – Export Multiple Functions Using an Object

```js
// math.js

function fun1() {
  console.log("Function 1");
}

function fun2() {
  console.log("Function 2");
}

module.exports = { fun1, fun2 };
```

Here, we export both functions together as an object.

**Import using destructuring:**

```js
// app.js

const { fun1, fun2 } = require("./math");

fun1();
fun2();
```

---

### Method 2 – Add Functions Directly to `module.exports`

```js
// math.js

function fun1() {
  console.log("Function 1");
}

function fun2() {
  console.log("Function 2");
}

module.exports.fun1 = fun1;
module.exports.fun2 = fun2;
```

Here, `module.exports` is already an object by default, so we can directly add properties to it.

We can also write:

```js
module.exports.fun1 = function () {
  console.log("Function 1");
};

module.exports.fun2 = function () {
  console.log("Function 2");
};
```

---

### Method 3 – Using `exports`

CommonJS also provides a shorthand reference called `exports`.

```js
// math.js

exports.add = (a, b) => a + b;

module.exports.sub = (a, b) => a - b;

exports.mul = (a, b) => a * b;
```

All three exports work because `exports` initially refers to the same object as `module.exports`.

We can import them like this:

```js
// app.js

const { add, sub, mul } = require("./math");

console.log(add(10, 5)); // 15
console.log(sub(10, 5)); // 5
console.log(mul(10, 5)); // 50
```

---

## 12. Why `exports = {}` Doesn't Work

```js
// math.js

exports.add = (a, b) => a + b;
module.exports.sub = (a, b) => a - b;

exports = { hijacked: true };
```

The first two lines work, but the last line does not export `{ hijacked: true }`.

### Why?

Initially, Node.js creates a reference relationship like this:

```text
exports ────────┐
                ├────> Same Object
module.exports ─┘
```

When we write:

```js
exports = { hijacked: true };
```

We are only assigning a new object to the local `exports` variable.

We are not changing `module.exports`.

Therefore, Node.js still exports the original object containing `add` and `sub`.

### Remember

- `exports.add = value` → Works
- `module.exports.add = value` → Works
- `module.exports = { add, sub }` → Works
- `exports = { add, sub }` → Does not replace the exported value

---

## 13. Two Ways to Export Multiple Values

### Method 1 – Replace the Object

```js
module.exports = {
  sum,
  product,
};
```

Here, we replace the original empty object with a new object containing both functions.

### Method 2 – Add Properties to the Existing Object

```js
module.exports.sum = sum;
module.exports.product = product;
```

Here, we attach properties to the existing `module.exports` object.

Both approaches are valid and commonly used.

---

## 14. CommonJS Module Flow

```text
math.js
   │
   │ Defines sum() and product()
   ▼
module.exports
   │
   │ Exports the functions inside an object
   ▼
require("./math")
   │
   │ Loads the module and returns its exports
   ▼
app.js
   │
   │ Uses the imported functions
   ▼
Application Output
```

---

## 15. Quick Revision Table

| Syntax                            | Works? | Meaning                                 |
| --------------------------------- | ------ | --------------------------------------- |
| `module.exports = { fun1, fun2 }` | Yes    | Replaces exported object                |
| `module.exports.fun1 = fun1`      | Yes    | Adds property to exported object        |
| `module.exports.fun2 = fun2`      | Yes    | Adds another property                   |
| `exports.fun1 = fun1`             | Yes    | Adds property using shorthand reference |
| `exports = { fun1, fun2 }`        | No     | Reassigns local `exports` variable only |

---

## 16. Final Summary

- A module is a separate file containing JavaScript code.
- Node.js uses modules to organize and reuse code.
- CommonJS is one of the module systems supported by Node.js.
- `module.exports` is used to export values from a module.
- `require()` is used to load another module.
- `require()` returns the value assigned to `module.exports`.
- `module.exports` is initially an empty object `{}`.
- We can export a function, string, number, object, array, or other value.
- To export multiple functions, we commonly use an object.
- We can import object properties using destructuring.
- `exports` is initially a reference to `module.exports`.
- Adding properties to `exports` works.
- Reassigning `exports` does not change `module.exports`.

### Most Important Lines to Remember

```js
module.exports = something;
```

This defines what another file receives when it loads the module using:

```js
const something = require("./file");
```

**Remember:** `module.exports` is the actual exported value. `exports` is initially just a reference to it. You can add properties using `exports`, but if you want to replace the entire exported value, use `module.exports`.
