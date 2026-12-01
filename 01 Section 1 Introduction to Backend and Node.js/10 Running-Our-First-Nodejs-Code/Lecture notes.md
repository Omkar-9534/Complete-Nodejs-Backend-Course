# Lecture 10: Running Our First Node.js Code

## What I Learned

In this lecture, I learned how to execute my first Node.js program and read a file stored on my local computer.

### 1. Reading a Local File

Node.js provides a built-in module called `fs` (File System) to work with files.

```js
const fs = require("fs");

const text = fs.readFileSync(
  "C:\\Users\\Omkar\\Desktop\\Dummy file.txt"
);

console.log(text.toString());
console.log("End");
```

**Key points:**
- `require("fs")` imports the File System module.
- `readFileSync()` reads a file synchronously.
- `toString()` converts the returned Buffer into readable text.
- `console.log()` displays the output in the terminal.
- The `End` message appears after the file-reading operation finishes.

### 2. Understanding the Global Object

Node.js provides a global object called `global`. It allows access to global properties and functions.

In web browsers, `window` represents the browser's window and provides access to browser-specific features.

The `global` object in Node.js and the `window` object in browsers are different. `globalThis` is the standard way to access the global object across JavaScript environments.

### Key Takeaways
- Node.js can access and read local files.
- `fs` is a built-in module.
- Synchronous file operations block execution until they finish.
- File paths must be written correctly.
- Node.js and browsers provide different runtime environments and global objects.