# 🔄 Async I/O in Node.js

## 🧠 1. What is Async I/O?

**Asynchronous I/O (Input/Output)** allows Node.js to start an I/O operation and continue executing other JavaScript code without waiting for that operation to finish.

When the operation completes, Node.js receives the result and processes it through a callback, Promise, or event.

### Key Characteristics of Node.js

- Single-threaded JavaScript execution.
- Event-driven architecture.
- Non-blocking I/O.
- Asynchronous operations.
- Designed for scalable, I/O-intensive applications.

### Common I/O-bound Operations

- 📄 File handling
- 🌐 Network requests
- 🗄️ Database operations
- 🔐 Some cryptographic operations

---

## 🧱 2. Synchronous vs Asynchronous I/O

### Synchronous I/O (Blocking)

A synchronous operation blocks the JavaScript thread until the operation completes.

```js
const fs = require("node:fs");

console.log("A");

const data = fs.readFileSync("notes.txt", "utf8");

console.log(data);
console.log("B");
```

**Execution order:**

1. Prints A.
2. Reads the file and waits until completion.
3. Prints file content.
4. Prints B.

### Asynchronous I/O (Non-blocking)

An asynchronous operation starts the task and returns control immediately, allowing JavaScript to execute other code.

```js
const fs = require("node:fs");

console.log("A");

fs.readFile("notes.txt", "utf8", (err, data) => {
  if (err) {
    console.error(err);
    return;
  }

  console.log(data);
});

console.log("C");
```

**Execution order:**

```text
A
C
File content
```

**Important:** The callback executes after the synchronous JavaScript code finishes and the I/O result is ready.

### Comparison

| Synchronous I/O      | Asynchronous I/O     |
| -------------------- | -------------------- |
| Blocking             | Non-blocking         |
| Waits for completion | Continues executing  |
| Can block JavaScript | Allows other JS work |
| `readFileSync()`     | `readFile()`         |

---

## 🍕 3. Real-World Analogy

Imagine ordering a pizza.

**Synchronous approach:**

- Order the pizza.
- Stand at the door and wait.
- Do nothing until it arrives.

**Asynchronous approach:**

- Order the pizza.
- Continue watching Netflix.
- When the pizza arrives, the doorbell rings.

This is how asynchronous operations help Node.js avoid unnecessary waiting.

---

## 🔁 4. How Does Async I/O Execute?

Consider this example:

```js
const fs = require("node:fs");

console.log("A");

fs.readFile("notes.txt", "utf8", () => {
  console.log("B");
});

console.log("C");
```

**Output:**

```text
A
C
B
```

### Execution Flow

1. JavaScript executes `console.log("A")`.
2. `fs.readFile()` starts the asynchronous file-reading operation.
3. JavaScript continues executing without waiting.
4. `console.log("C")` executes.
5. Once the file-reading operation completes, its callback becomes eligible to execute.
6. The event loop eventually executes the callback.
7. `console.log("B")` executes.

**Remember:** The callback does not interrupt currently running synchronous JavaScript code.

---

## ⚙️ 5. Who Handles I/O While JavaScript Continues?

Node.js uses **libuv**, a C library that provides its event loop and asynchronous I/O capabilities.

The JavaScript thread does not personally wait for every I/O operation.

### Simplified Architecture

```text
       JavaScript Main Thread
                |
                v
              libuv
                |
        +-------+-------+
        |               |
        v               v
   Network I/O       File I/O
        |               |
        v               v
    OS Kernel       Thread Pool
  (epoll/kqueue/       (4 threads
      IOCP)            by default)
        |               |
        +-------+-------+
                |
                v
          I/O Completed
                |
                v
         Event Loop Queue
                |
                v
       JavaScript Main Thread
                |
                v
          Run Callback
```

### A. Network I/O

Network operations generally use the operating system's asynchronous I/O facilities.

Examples:

- Linux: `epoll`
- macOS: `kqueue`
- Windows: `IOCP`

This allows Node.js to manage many network connections without assigning a separate JavaScript thread to each connection.

### B. File I/O

File system operations such as `fs.readFile()` generally use libuv's thread pool.

**Important facts:**

- Default libuv thread pool size: 4 threads.
- Can be configured using `UV_THREADPOOL_SIZE`.
- Used for file system operations, `dns.lookup()`, and certain crypto and zlib operations.

Example:

```bash
UV_THREADPOOL_SIZE=8 node app.js
```

This configures the thread pool to use 8 threads when set before Node.js starts.

**Note:** Network socket I/O generally does not use the libuv thread pool.

---

## 👥 6. How Can One JavaScript Thread Handle Thousands of Users?

Traditional thread-per-request architectures may allocate a separate operating-system thread for each request or connection.

This can increase:

- Memory consumption.
- Thread management overhead.
- CPU context switching.

### Traditional Thread-per-Request Model

```text
User 1 ---> Thread 1 (waiting for I/O)
User 2 ---> Thread 2 (waiting for I/O)
User 3 ---> Thread 3 (waiting for I/O)
User 4 ---> Thread 4 (waiting for I/O)
```

### Node.js Async I/O Model

```text
User 1 ---+
User 2 ---+
User 3 ---+----> Node.js
User 4 ---+         |
                    v
              Delegate I/O
                    |
                    v
              Serve next user
```

Node.js delegates waiting operations to the OS or libuv's thread pool and continues handling other JavaScript work.

**Important:** One JavaScript thread can coordinate many concurrent I/O operations, but that does not mean Node.js performs all work on one thread.

### CPU-bound vs I/O-bound

- I/O-bound tasks spend most of their time waiting for external operations.
- CPU-bound tasks spend most of their time performing calculations.

Heavy CPU-bound JavaScript can block the event loop and delay other users' requests.

---

## 📬 7. Three Ways to Receive Async Results

Node.js supports different ways of handling asynchronous results.

| Channel  | Example                       |
| -------- | ----------------------------- |
| Callback | `fs.readFile(path, callback)` |
| Promise  | `await fsp.readFile(path)`    |
| Event    | `stream.on("data", callback)` |

### Callback

```js
fs.readFile("notes.txt", "utf8", (err, data) => {
  if (err) {
    console.error(err);
    return;
  }

  console.log(data);
});
```

### Promise

```js
import fs from "node:fs/promises";

const data = await fs.readFile("notes.txt", "utf8");

console.log(data);
```

### Event

```js
import fs from "node:fs";

const stream = fs.createReadStream("notes.txt");

stream.on("data", (chunk) => {
  console.log(chunk.toString());
});
```

---

## ⚠️ 8. Mistakes to Avoid

### Mistake 1: Thinking Single-threaded Means One I/O Operation at a Time

Incorrect understanding:

Node.js can perform only one operation at a time.

Correct understanding:

JavaScript execution happens on one main thread, but the OS and libuv thread pool can handle multiple I/O operations concurrently.

### Mistake 2: Mixing Asynchronous and Synchronous Operations on the Same File

Consider:

```js
fs.readFile("file.md", (err, data) => {
  console.log(data);
});

fs.unlinkSync("file.md");
```

**Problem:**

`unlinkSync()` executes immediately without waiting for the asynchronous read operation.

Depending on timing and the operating system, the file could be deleted before it is opened for reading, causing the read to fail.

**Correct approach:**

```js
fs.readFile("file.md", (err, data) => {
  if (err) {
    console.error(err);
    return;
  }

  console.log(data);

  fs.unlink("file.md", (deleteErr) => {
    if (deleteErr) {
      console.error(deleteErr);
      return;
    }

    console.log("File deleted successfully");
  });
});
```

Now deletion starts only after the read completes.

---

## 🧠 9. Important Concepts to Remember

| Concept          | Meaning                                                 |
| ---------------- | ------------------------------------------------------- |
| Blocking I/O     | Stops JavaScript execution until completion             |
| Non-blocking I/O | Returns control without waiting                         |
| Async I/O        | Allows other work while I/O is pending                  |
| libuv            | Provides event loop and asynchronous I/O facilities     |
| Event loop       | Coordinates execution of callbacks and other tasks      |
| Thread pool      | Background worker threads used for selected operations  |
| Concurrent I/O   | Multiple I/O operations can remain in progress together |
| CPU-bound        | Work requiring substantial CPU calculations             |
| I/O-bound        | Work that spends most of its time waiting for I/O       |

---

## 📝 10. Lecture Recap

1. Synchronous I/O blocks the JavaScript thread.
2. Asynchronous I/O allows JavaScript to continue executing other code.
3. Async callbacks execute after synchronous code finishes and their operations complete.
4. Node.js uses libuv to coordinate asynchronous operations.
5. Network I/O generally relies on OS kernel facilities.
6. File I/O generally uses the libuv thread pool.
7. The libuv thread pool defaults to 4 threads.
8. One JavaScript thread can coordinate thousands of concurrent connections.
9. Heavy CPU-bound JavaScript can block the event loop.
10. Avoid mixing asynchronous and synchronous operations when execution order matters.

---

## 🧪 11. Practice: Read Two Files Without Blocking

### Problem Statement

Write a function `readBoth(paths, onDone)` using `fs.readFile()` instead of `fs.readFileSync()`.

**Requirements:**

1. Accept an array containing two file paths.
2. Start reading both files immediately.
3. Do not block the JavaScript thread.
4. Return file contents in the same order as the input paths.
5. Call `onDone(null, [firstText, secondText])` when both reads succeed.
6. If either read fails, call `onDone(err)` exactly once.

### Expected Behavior

```js
readBoth(["first.txt", "second.txt"], (err, results) => {
  if (err) {
    console.error(err);
    return;
  }

  console.log(results);
});
```

**Expected output:**

```text
[
  "Content of first.txt",
  "Content of second.txt"
]
```

### Key Learning

Both file-reading operations should start without waiting for one another.

Use:

- `fs.readFile()`
- Callback functions
- An array to preserve result order
- A counter to track completed operations
- An error flag to prevent multiple error callbacks

---

## 🎯 Final Takeaway

**Node.js does not make JavaScript execute multiple tasks simultaneously on its main thread. Instead, it avoids waiting for I/O operations by delegating them to the operating system or libuv thread pool.**

That is one of the main reasons Node.js is effective for I/O-heavy backend applications.
