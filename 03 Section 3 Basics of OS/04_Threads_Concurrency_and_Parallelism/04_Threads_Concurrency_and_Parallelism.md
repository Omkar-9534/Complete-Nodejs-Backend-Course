# Lecture 04: Threads, Concurrency and Parallelism

## 1. What is a Thread?

A **Thread** is the smallest unit of execution within a process.

- A process can have one or multiple threads.
- Threads within the same process share memory and resources.
- Each thread has its own execution state, stack and registers.
- Threads allow a process to perform multiple tasks.

**Example:**

A browser process can use different threads for:

- Handling user interactions.
- Loading web pages.
- Processing background tasks.

## 2. Process vs Thread

| Process                                            | Thread                                         |
| -------------------------------------------------- | ---------------------------------------------- |
| A program in execution.                            | A unit of execution inside a process.          |
| Has its own memory space.                          | Shares process memory with other threads.      |
| Creating a process generally takes more resources. | Creating a thread is generally less expensive. |
| Processes are isolated from each other.            | Threads can share data with each other.        |

**Important:** Thread creation is faster and less expensive than process creation in general, but it still takes some time and resources.

## 3. Concurrency

**Concurrency** means handling multiple tasks during overlapping periods of time.

The CPU switches between tasks, allowing multiple tasks to make progress.

**Example:**

- Listening to music.
- Downloading a file.
- Browsing the internet.

These tasks can make progress concurrently, even if they are not executing at exactly the same moment.

## 4. Parallelism

**Parallelism** means executing multiple tasks at exactly the same time using multiple CPU cores.

**Example:**

If a CPU has 4 available cores, it can execute 4 independent threads simultaneously, assuming those cores are available.

## 5. Concurrency vs Parallelism

| Concurrency                                            | Parallelism                                  |
| ------------------------------------------------------ | -------------------------------------------- |
| Multiple tasks make progress over overlapping periods. | Multiple tasks execute at the same time.     |
| Can happen on a single core.                           | Requires multiple execution cores.           |
| CPU can switch between tasks.                          | Tasks run simultaneously on different cores. |

## 6. Physical Cores and Logical Processors

A CPU can have physical cores and logical processors.

Example:

- Physical cores: 6
- Logical processors: 12

This means the operating system sees 12 logical processors.

With all logical processors available, the CPU can execute up to 12 threads simultaneously.

**Important:** 12 logical processors are not equal to 12 physical cores. Two logical processors on the same physical core share physical execution resources.

Also, a single process is NOT restricted to one CPU core. If a process has multiple runnable threads, the operating system can schedule them across multiple CPU cores.

## 7. Viewing Threads in Windows

We can observe processes and their threads using:

1. **Task Manager**

   - Press `Ctrl + Shift + Esc`.
   - Open the Details tab.
   - Right-click a column heading and select threads if available.

2. **System Informer**
   - Provides detailed information about processes and their threads.
   - We can inspect individual threads and their properties.

## 8. Threads in Node.js

Node.js provides the `worker_threads` module to create and manage worker threads.

Worker threads are useful for CPU-intensive tasks.

They allow us to execute JavaScript code on multiple threads and potentially use multiple CPU cores.

**Import Worker:**

```javascript
const { Worker } = require("worker_threads");
```

### Creating Worker Threads

Main file:

```javascript
const { Worker } = require("worker_threads");

debugger;

for (let i = 0; i < 10000000000; i++) {
  if (i % 4000000000 === 0) {
    console.log(`Running loop 1 ${i}`);
  } 
}

new Worker("./a.js");
new Worker("./b.js");
new Worker("./c.js");
```

Worker file example (`a.js`):

```javascript
const { workerData, parentPort, threadId } = require("worker_threads");

console.log("a file started");

console.time("Worker Execution");

debugger;

for (let i = 0; i < 10000000000; i++) {
  if (i % 4000000000 === 0) {
    console.log(`Running loop 1 ${i}`);
  }
}

console.timeEnd("Worker Execution");
```

The same worker code can be used in `b.js` and `c.js`.

### Important Code Observation

In the main file, the first `for` loop runs synchronously.

Therefore, the three workers are created only after that loop finishes.

To run the main task and worker tasks concurrently, create the workers before starting the long-running main-thread loop.

Also, worker threads have separate JavaScript execution environments. They can exchange data using messages, and explicitly share memory using mechanisms such as `SharedArrayBuffer`.

## Key Takeaways

- Thread = Unit of execution inside a process.
- One process can have multiple threads.
- Threads share process memory.
- Thread creation is generally cheaper than process creation.
- Concurrency = Multiple tasks making progress over overlapping periods.
- Parallelism = Multiple tasks executing simultaneously.
- Multiple threads of one process can run on multiple CPU cores.
- Node.js provides the `worker_threads` module for CPU-intensive tasks.
