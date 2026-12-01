# 14. Important Methods and Properties of Process Object

## 1. What is the Process Object?

- The `process` object is a built-in global object in Node.js.
- It provides information about the currently running Node.js process.
- It allows us to interact with and control the current process.
- We don't need to import or require it because it is globally available.

```js
console.log(process);
```

## 2. Important Process Properties

Properties provide information about the currently running process.

| Property           | Description                             |
| ------------------ | --------------------------------------- |
| `process.argv`     | Returns command-line arguments          |
| `process.env`      | Accesses environment variables          |
| `process.pid`      | Returns the current process ID          |
| `process.ppid`     | Returns the parent process ID           |
| `process.platform` | Returns the operating system platform   |
| `process.version`  | Returns the Node.js version             |
| `process.versions` | Returns Node.js and dependency versions |
| `process.arch`     | Returns processor architecture          |

### Example

```js
console.log(process.argv);
console.log(process.env);
console.log(process.pid);
console.log(process.ppid);
console.log(process.platform);
console.log(process.version);
console.log(process.versions);
console.log(process.arch);
```

## 3. Important Process Methods

Methods allow us to perform different operations on the current process.

| Method                  | Description                                   |
| ----------------------- | --------------------------------------------- |
| `process.cwd()`         | Returns the current working directory         |
| `process.chdir(path)`   | Changes the current working directory         |
| `process.memoryUsage()` | Returns memory usage information              |
| `process.uptime()`      | Returns how long the process has been running |
| `process.exit(code)`    | Terminates the current process                |
| `process.kill(pid)`     | Sends a signal to a process                   |
| `process.emitWarning()` | Emits a custom warning                        |

### Example

```js
// Current working directory
console.log(process.cwd());

// Change working directory
process.chdir("/tmp");

// Memory usage
console.log(process.memoryUsage());

// Process uptime
console.log(process.uptime());

// Exit the process
// process.exit(0);

// Kill the current process
// process.kill(process.pid);
```

**Note:**

- `process.exit(0)` terminates the process with a successful exit code.
- `process.kill(process.pid)` sends a signal to the current process. By default, it sends `SIGTERM`.

## 4. Emit Warning

We can generate custom warnings using `process.emitWarning()`.

```js
process.emitWarning("This is a custom warning message!", {
  code: "MY_WARNING_CODE",
  detail: "This is some additional warning detail.",
});
```

- First argument: Warning message.
- `code`: Custom warning code.
- `detail`: Additional warning information.

## 5. Standard Streams: stdin, stdout and stderr

Node.js provides three standard streams.

| Stream   | Full Form       | Purpose                 |
| -------- | --------------- | ----------------------- |
| `stdin`  | Standard Input  | Receives input          |
| `stdout` | Standard Output | Displays normal output  |
| `stderr` | Standard Error  | Displays error messages |

### Example

```js
process.stdout.write("Hello, stdout!\n");

process.stderr.write("Hello, stderr!\n");
```

## 6. process.nextTick()

- `process.nextTick()` schedules a callback to execute after the current operation completes, before the event loop continues to its next phase.

### Example

```js
console.log("Start");

process.nextTick(() => {
  console.log("Next Tick");
});

console.log("End");
```

**Output:**

```text
Start
End
Next Tick
```

## 7. Registering Event Listeners

We can listen to different process events using `process.on()`.

### A. Exit Event

```js
process.on("exit", (code) => {
  console.log("Process is about to exit with code:", code);
});
```

- Executes when the Node.js process is about to exit.
- Only synchronous operations can be performed reliably inside this event.

### B. Warning Event

```js
process.on("warning", (warning) => {
  console.log(warning.name);
  console.log(warning.message);
});
```

- Listens for process warnings.
- Allows us to handle warning information.

### C. Stdin Data Event

```js
process.stdin.on("data", (data) => {
  console.log("You entered:", data.toString());
});
```

- Listens for incoming data from standard input.
- `data.toString()` converts the received Buffer into a string.

---

## 8. Quick Revision

### Process Properties

- `argv` → Command-line arguments
- `env` → Environment variables
- `pid` → Current process ID
- `ppid` → Parent process ID
- `platform` → Operating system platform
- `version` → Node.js version
- `versions` → Node.js and dependency versions
- `arch` → Processor architecture

### Process Methods

- `cwd()` → Current working directory
- `chdir()` → Change working directory
- `memoryUsage()` → Memory consumption
- `uptime()` → Process running time
- `exit()` → Terminate process
- `kill()` → Send a signal to a process
- `emitWarning()` → Generate a custom warning

### Other Important Concepts

- `stdin` → Standard Input
- `stdout` → Standard Output
- `stderr` → Standard Error
- `nextTick()` → Schedule a callback for the next tick
- `on()` → Register event listeners

## 9. Practical Exercise

Create a file named `process.js` and execute the following code:

```js
console.log("Process ID:", process.pid);

console.log("Node Version:", process.version);

console.log("Platform:", process.platform);

console.log("Architecture:", process.arch);

console.log("Current Directory:", process.cwd());

console.log("Process Uptime:", process.uptime());

console.log("Memory Usage:", process.memoryUsage());
```

Run the file:

```bash
node process.js
```

Observe and understand the output of each property.

---

**End of Section 3 – Basics of OS**
