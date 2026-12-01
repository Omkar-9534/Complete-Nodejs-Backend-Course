# Lecture 01: What Are CPU, Processor, and Cores?

## 1. Why Learn OS Before Node.js?

JavaScript works with different resources depending on its runtime environment.

**In Browser JavaScript:**

- DOM (`document`)
- `localStorage` and `sessionStorage`
- Cookies
- Browser tabs and browser APIs

**In Node.js:**

- File system (reading and writing files)
- Networking
- Environment variables
- Operating system information
- Processes and other system resources

**Key point:** Node.js allows JavaScript to interact with operating system resources through built-in modules such as `fs`, `os`, and `process`.

## 2. What Is a CPU / Processor?

**CPU** stands for _Central Processing Unit_. CPU and processor are commonly used to mean the same thing.

The CPU executes program instructions and performs calculations and logical operations.

**Common misconception:** People often call the computer cabinet a "CPU," but the actual CPU is a small chip installed on the motherboard.

### Main components inside a computer cabinet

- **Motherboard:** The main circuit board connecting computer components.
- **CPU:** Executes program instructions.
- **RAM:** Temporarily stores data and programs currently in use.
- **SSD/HDD:** Stores data permanently.
- **CMOS/RTC battery:** Helps maintain the system clock and certain firmware settings when the computer is powered off.
- **Cooling system:** Helps prevent the CPU from overheating.

## 3. What Is a CPU Core?

A **core** is an independent processing unit within a CPU that can execute instructions.

- **Single-core CPU:** Has one processing core.
- **Multi-core CPU:** Has two or more processing cores.

For example, a CPU with four physical cores can execute instructions on four cores simultaneously.

**Important:** A four-core CPU does not mean the computer can run only four programs. The operating system schedules many processes and threads across the available cores. The actual performance depends on the workload and other hardware factors.

Think of each physical core as an individual worker inside the CPU.

## 4. What Are Physical Cores and Logical Processors?

### Physical cores

These are the actual processing cores built into the CPU.

### Logical processors (logical CPUs)

Some CPUs support technologies such as Intel Hyper-Threading or AMD SMT (Simultaneous Multithreading). These allow one physical core to execute more than one hardware thread.

For example:

| CPU configuration | Physical cores | Logical processors |
| ----------------- | -------------: | -----------------: |
| Example A         |              4 |                  8 |
| Example B         |              6 |                 12 |
| Example C         |              8 |                 16 |

These are examples of CPUs with two hardware threads per physical core. **Logical processors are not additional physical cores**, and doubling the logical processor count does not double performance.

The CPU hardware provides this capability, while the operating system schedules work on the logical processors.

### Check cores in Windows

1. Open Task Manager using `Ctrl + Shift + Esc`.
2. Select **Performance**.
3. Click **CPU**.
4. Check **Cores** and **Logical processors**.

## 5. Checking Available Parallelism in Node.js

Node.js provides the built-in `os` module to access operating system information.

```js
const os = require("node:os");

console.log(os.availableParallelism());
```

Example output:

```text
12
```

This means Node.js reports 12 available parallel execution units for the current process, subject to the operating system's view of available CPU resources.

**Important distinction:**

- `os.availableParallelism()` estimates the parallelism available to the process.
- `os.cpus().length` reports the number of logical CPUs described by the operating system.

These values can differ, for example, when a process runs with CPU restrictions.

## 6. Why Is This Important for Node.js?

Understanding CPU cores helps when learning about:

- Running multiple Node.js processes
- Worker threads and CPU-intensive tasks
- Child processes
- Performance and parallelism
- Operating system resource management

Node.js commonly handles asynchronous I/O efficiently through its event loop, but CPU-intensive JavaScript can block that event loop. Worker threads or multiple processes may help with suitable CPU-heavy workloads.

## 7. Quick Revision for Interviews

- **CPU:** Central Processing Unit; executes program instructions.
- **Processor:** Commonly another name for the CPU.
- **Core:** A physical processing unit within a CPU.
- **Physical core:** An actual hardware core.
- **Logical processor:** A hardware execution context visible to the operating system.
- **Hyper-Threading / SMT:** Technologies that allow a physical core to support multiple hardware threads.
- **`os.availableParallelism()`:** Returns an estimate of the default parallelism available to the current Node.js process.
- **`os` module:** Provides operating system-related utility methods.

## 8. Practice Exercise

Create a file named `cpu-info.js` and run it using Node.js.

```js
const os = require("node:os");

console.log("Available parallelism:", os.availableParallelism());
console.log("Logical CPUs:", os.cpus().length);
console.log("Operating system:", os.platform());
console.log("Architecture:", os.arch());
```

Run:

```bash
node cpu-info.js
```

Compare the output with the CPU information shown in Windows Task Manager.

**Remember:** Physical cores, logical processors, and available parallelism are related concepts, but they do not always have the same value.
