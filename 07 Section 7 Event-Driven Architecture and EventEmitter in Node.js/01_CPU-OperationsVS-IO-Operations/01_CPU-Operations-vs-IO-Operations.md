# ⚙️ CPU Operations vs I/O Operations in Node.js

## 🧠 1. Introduction

Every task a Node.js server performs either requires the processor to calculate something or waits for an external resource.

Understanding the difference between CPU-bound and I/O-bound operations is important because Node.js is designed around non-blocking I/O.

## 🧮 2. CPU Operations (CPU-Bound)

CPU-bound operations involve calculations and processing performed by the CPU.

The processor spends most of its time executing instructions rather than waiting for external resources.

### Examples:

- ➕ Arithmetic calculations
- 🔎 Searching
- 🔃 Sorting large datasets
- 🔐 Hashing passwords
- 🎨 Resizing images
- 🎬 Video encoding
- 🔢 Data processing using loops and mathematical logic

### Important Points:

- These operations depend on processor speed.
- Heavy CPU operations can block Node.js's main JavaScript thread.
- Blocking the main thread delays other requests, timers, and callbacks.

**Example:**

```js
const start = Date.now();

while (Date.now() - start < 200) {
  // Heavy CPU work for approximately 200 ms
}

console.log("CPU work completed");
```

## 🔌 3. I/O Operations (Input/Output)

I/O-bound operations involve communication with external resources such as files, databases, networks, and other devices.

The program spends most of its time waiting for these operations to complete.

### Examples:

- 📄 Reading and writing files
- 🛢️ Database queries (MongoDB, MySQL, etc.)
- 🌐 Network requests and API calls
- ⌨️ Receiving user input
- 🖥️ Writing output using `console.log()`

### Important Points:

- These operations depend on disk, network, database, or remote server speed.
- Node.js generally handles I/O asynchronously.
- The main JavaScript thread can continue executing other tasks while asynchronous I/O is pending.
- Results are processed when the corresponding callbacks or promise continuations become eligible to run.

## ⚖️ 4. CPU-Bound vs I/O-Bound

| Feature             | CPU-Bound                            | I/O-Bound                            |
| ------------------- | ------------------------------------ | ------------------------------------ |
| Meaning             | Performs calculations                | Waits for external resources         |
| Limited by          | CPU speed                            | Disk, network, database              |
| Examples            | Sorting, hashing, image resizing     | File reading, SQL queries, API calls |
| Node.js suitability | Heavy work can block the main thread | Well suited to asynchronous handling |
| Main concern        | CPU utilization                      | Waiting time                         |

### Real-World Example

Consider a web application with two endpoints:

**1. `/report`**

- Sorts 500,000 numbers using JavaScript.
- Requires significant CPU processing.
- Can block the main JavaScript thread.

**2. `/profile`**

- Fetches a user's information from MongoDB.
- Waits for the database response.
- Can be handled asynchronously without blocking the main thread while waiting.

Therefore, heavy sorting can delay other visitors, whereas an asynchronous database query generally allows Node.js to handle other work while waiting.

## 📞 5. How Node.js Handles I/O Operations

Node.js uses the Event Loop and libuv to manage asynchronous operations.

### Basic Flow:

1. Node.js initiates an I/O operation.
2. The operation is handled by the operating system or libuv, depending on the type of operation.
3. JavaScript continues executing other available work instead of waiting synchronously.
4. When the operation completes, its callback or promise continuation is scheduled for execution.
5. The Event Loop allows the JavaScript callback to run when the main thread is available.

### Important Note

Not every I/O operation runs inside the libuv thread pool.

- Network I/O is generally handled using operating-system asynchronous mechanisms.
- Certain file-system operations and other supported tasks use libuv's thread pool.

## 🖥️ 6. Why Does `console.log()` Count as I/O?

`console.log()` writes output to the standard output stream (stdout).

```js
console.log("Order saved");

console.log("stdout fd:", process.stdout.fd);

// Output:
// Order saved
// stdout fd: 1
```

### What is stdout?

- stdout stands for Standard Output.
- It is a standard output stream used to display program output.
- File descriptor `1` represents stdout in a typical Node.js process.

Since `console.log()` sends data outside the JavaScript program to a terminal or another output destination, it is considered output I/O.

### Important Points:

- Logging involves writing data to an output stream.
- Excessive logging can affect application performance.
- Thousands of log messages in frequently executed code can create significant I/O overhead.

**Remember:** I/O does not only mean reading files or making network requests. Writing output to the terminal is also I/O.

## 🚫 7. Why Does Heavy CPU Work Hurt a Node.js Server?

Node.js executes JavaScript on a main thread by default.

When a CPU-intensive operation occupies this thread, other JavaScript callbacks cannot execute until that operation finishes.

### Example:

```js
setTimeout(() => console.log("Timer ran"), 10);

const start = Date.now();

while (Date.now() - start < 200) {
  // Approximately 200 ms of CPU-intensive work
}

console.log("Loop done");

// Output:
// Loop done
// Timer ran
```

### Explanation:

1. A timer is scheduled with a 10 ms delay.
2. The `while` loop starts executing.
3. The loop occupies the main JavaScript thread for approximately 200 ms.
4. The timer callback cannot execute while the loop is running.
5. After the loop finishes, the timer callback gets an opportunity to execute.

**Important:** The timer does not execute exactly after 10 ms. Its callback becomes eligible after the delay, but actual execution can happen later if the main thread is busy.

### How to Handle Heavy CPU Operations?

- Split heavy work into smaller chunks when appropriate.
- Use `worker_threads` for CPU-intensive JavaScript tasks.
- Use child processes or separate services when appropriate.

Even an `async` function does not automatically move CPU-intensive JavaScript calculations to another thread.

## ⚠️ 8. Common Mistakes to Avoid

### Mistake 1: Thinking async moves CPU calculations off the main thread.

**Incorrect:** An `async` function automatically executes heavy calculations in the background.

**Correct:** An `async` function still executes its JavaScript synchronously on the main thread until it reaches an asynchronous suspension point. Heavy CPU work requires a separate execution strategy, such as `worker_threads`.

### Mistake 2: Assuming I/O means only files and network requests.

**Incorrect:** Only reading files and making API calls are I/O operations.

**Correct:** Writing to stdout using `console.log()` is also output I/O.

## 🧪 9. Practice: Classify Server Tasks

### Problem Statement

Write a function `splitWork(tasks)` where each task is an object containing:

- `name`: Task name.
- `kind`: Type of operation.

Supported task kinds:

**CPU-bound:**

- `sort`
- `hash`
- `resize`

**I/O-bound:**

- `db`
- `http`
- `file`
- `log`

### Expected Output

Return an object containing two arrays:

```js
{
  cpu: [],
  io: []
}
```

Both arrays should preserve the original input order.

## 📝 10. Quick Recap

1. CPU-bound operations involve calculations performed by the processor.
2. I/O-bound operations spend most of their time waiting for external resources.
3. Heavy CPU operations can block Node.js's main JavaScript thread.
4. Node.js handles many I/O operations asynchronously using the Event Loop and libuv.
5. `console.log()` writes to stdout, so it is also an I/O operation.
6. Async functions do not automatically move CPU-intensive work to another thread.
7. `worker_threads` can help execute CPU-intensive JavaScript work separately.

### 🎯 Key Takeaway

**CPU-bound work calculates, while I/O-bound work waits.**

Node.js is particularly well suited to I/O-heavy applications such as web servers, REST APIs, database-driven applications, and real-time applications.

---

**Section:** 07 – Event-Driven Architecture and EventEmitter in Node.js

**Lecture:** 01 – CPU Operations vs I/O Operations

**Status:** Completed ✅
