# Lecture 19 - Introduction to FS Module

## 1. What is the FS Module?

The `fs` (File System) module in Node.js allows us to interact with
the file system.

Using the FS module, we can:

- Read files
- Write files
- Update files
- Delete files
- Work with directories
- Handle text files and binary files

We can import the module using:

```js
import fs from "node:fs";
```

The FS module contains many methods and properties. We do not need to
memorize all of them. We can learn and use them according to our
requirements.

---

## 2. Types of File System Operations

Many FS operations have two versions:

### Synchronous operations

These operations block the main JavaScript thread until the operation
completes.

Example:

- `readFileSync()`

### Asynchronous operations

These operations do not block the main JavaScript thread while waiting
for file I/O to complete.

They can be implemented using:

- Callbacks
- Promises

---

## 3. Reading Files Using readFileSync()

The `readFileSync()` method reads a file synchronously.

```js
import fs from "node:fs";

const contentBuffer = fs.readFileSync("./index.html");

console.log(contentBuffer);
```

By default, if we do not specify an encoding, the method returns a
Buffer.

We can convert the Buffer into a string using `toString()`.

```js
const contentBuffer = fs.readFileSync("./index.html");

const content = contentBuffer.toString();

console.log(content);
```

### Specifying encoding

We can specify the encoding directly to get a string instead of a Buffer.

```js
const content = fs.readFileSync("./index.html", "utf-8");

console.log(content);
```

### Important

`readFileSync()` blocks the main JavaScript thread until the file is
read.

It is useful in some situations, but we generally avoid using it for
file operations that could block the execution of an application.

---

## 4. Reading Files Using Callback-Based readFile()

We can read a file asynchronously using `readFile()` from `node:fs`.

```js
import fs from "node:fs";

fs.readFile("./index.html", (err, data) => {
  if (err) {
    console.error(err);
    return;
  }

  const content = data.toString();

  console.log(content);
});

console.log("End");
```

### How it works

- `readFile()` starts the file-reading operation asynchronously.
- The main thread can continue executing other code.
- When the file reading operation completes, the callback is executed.
- If an error occurs, it can be handled through the `err` parameter.

We can also specify encoding:

```js
fs.readFile("./index.html", "utf-8", (err, content) => {
  if (err) {
    console.error(err);
    return;
  }

  console.log(content);
});
```

When encoding is specified, the file data is returned as a string.

---

## 5. Reading Files Using Promises

Node.js also provides a promise-based FS module.

```js
import fs from "node:fs/promises";
```

It provides promise-based versions of file system operations.

Example:

```js
import fs from "node:fs/promises";

const content = await fs.readFile("./Notes.txt");

console.log(content.toString());

console.log("Reading done");
console.log("End");
```

When we use `await`, the execution of the current async module or
function pauses until the promise settles.

However, it does not block the main JavaScript thread while waiting
for the file I/O operation.

### Specifying encoding

```js
import fs from "node:fs/promises";

const content = await fs.readFile("./Notes.txt", "utf-8");

console.log(content);
```

With the encoding specified, `readFile()` returns a string directly.

---

## 6. Comparing the Three Methods

| Method                              | Type         | Blocks main thread? |
| ----------------------------------- | ------------ | ------------------- |
| `readFileSync()`                    | Synchronous  | Yes                 |
| `fs.readFile()` with callback       | Asynchronous | No                  |
| `fs/promises.readFile()` with await | Asynchronous | No                  |

Both callback-based and promise-based methods are asynchronous.

The promise-based approach is generally preferred in modern
JavaScript because `async/await` provides cleaner code and makes
error handling and sequential asynchronous operations easier to manage.

---

## 7. Experiment with setInterval()

We used `setInterval()` to understand the difference between
blocking and non-blocking file operations.

### With readFileSync()

The synchronous file-reading operation blocks the main thread.

Therefore, the scheduled interval callbacks cannot execute until
the file-reading operation completes.

The output demonstrates that file reading can delay other JavaScript
operations.

### With fs/promises and await

The asynchronous file-reading operation allows the event loop to
continue processing other tasks while waiting for the file I/O to
complete.

Therefore, the interval callbacks can execute before the file
reading finishes.

### Conclusion of the experiment

Synchronous file reading can block the main thread and delay other
operations.

Asynchronous file reading allows Node.js to remain responsive while
waiting for file I/O.

---

## 8. Conclusion

- The FS module is used to interact with files and directories.
- It supports reading and writing text as well as binary data.
- `readFileSync()` is synchronous and blocks execution.
- `readFile()` with a callback is asynchronous.
- `fs/promises.readFile()` returns a Promise and can be used with
  `async/await`.
- Promise-based file operations are not necessarily faster than
  callback-based operations.
- In modern Node.js applications, asynchronous methods are generally
  preferred over synchronous methods for regular file I/O.
- `async/await` makes asynchronous code easier to read and maintain.

In this lecture, we learned how to read files using synchronous,
callback-based, and promise-based methods. We also experimented with
`setInterval()` to observe how synchronous operations block the main
thread, while asynchronous file operations allow other tasks to run.
