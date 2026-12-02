# Section 4 – Lecture 21: Writing to a File

## 1. Introduction to File System (fs)

Node.js provides a built-in module called `node:fs/promises` that allows us to perform file operations using Promises and `async/await`.

```js
import fs from "node:fs/promises";
```

We can use this module to:

- Create files.
- Write content into files.
- Append content to existing files.
- Read files.
- Copy files.
- Handle file-related errors.

## 2. writeFile()

The `writeFile()` method writes content into a file.

- If the file does not exist, Node.js creates it.
- If the file already exists, its previous content is overwritten by default.

```js
import fs from "node:fs/promises";

await fs.writeFile("file-1.txt", "Hello, Omkar");
```

**Important:** By default, `writeFile()` uses the `w` flag, which creates a new file or truncates an existing file before writing.

## 3. appendFile()

The `appendFile()` method adds new content at the end of an existing file.

- If the file exists, content is appended to it.
- If the file does not exist, Node.js creates it.

```js
await fs.appendFile("file-1.txt", " This content is added at the end.");
```

**Difference between writeFile() and appendFile():**

| writeFile()                             | appendFile()                 |
| --------------------------------------- | ---------------------------- |
| Writes content to a file.               | Adds content at the end.     |
| Overwrites existing content by default. | Preserves existing content.  |
| Creates file if unavailable.            | Creates file if unavailable. |

## 4. readFile()

The `readFile()` method reads the complete contents of a file.

### Reading a text file

We can use `"utf-8"` to receive the file content as a readable string instead of a Buffer.

```js
const fileContent = await fs.readFile(
  "C:\\Users\\Omkar\\Desktop\\notes.md",
  "utf-8",
);

await fs.writeFile("file-2.txt", fileContent);
```

Here, we:

1. Read `notes.md` from the Desktop.
2. Store its content in `fileContent`.
3. Write the same content into `file-2.txt`.

## 5. Understanding Buffer

When we read a file without specifying an encoding, Node.js returns a Buffer.

A Buffer represents binary data in memory.

It is useful when working with:

- JPEG and PNG images.
- MP4 videos.
- PDF files.
- Audio files.
- Other binary files.

Example:

```js
const fileContent = await fs.readFile("./Omkar.jpeg");

await fs.writeFile("C:\\Users\\Omkar\\Desktop\\Omkar_image.jpeg", fileContent);
```

Here, `fileContent` contains the image's binary data in a Buffer.

We can write this Buffer into another file to create a copy of the image.

**Remember:** Buffer is not simply a hexadecimal file format. It is a Node.js object that represents binary data.

## 6. Updating Local Time in a File

We can use `setInterval()` to execute a function repeatedly after a specified time interval.

Example:

```js
setInterval(async () => {
  await fs.writeFile("file-2.txt", new Date().toLocaleTimeString());
}, 500);
```

Explanation:

- `setInterval()` executes the callback repeatedly.
- `new Date()` creates the current date and time.
- `toLocaleTimeString()` converts the time into a readable local format.
- `writeFile()` updates the file content.
- `500` means the interval is 500 milliseconds (half a second).

**Important:** `writeFile()` replaces the previous content each time. Also, the displayed time usually changes only once per second, even though the function runs every 500 milliseconds.

## 7. Error Handling Using try...catch

File operations can fail for several reasons:

- The file does not exist.
- The file path is incorrect.
- Permission is denied.
- The destination directory does not exist.

We can handle these errors using `try...catch`.

```js
try {
  const fileContent = await fs.readFile("./Omkar.jpegddd");

  await fs.writeFile(
    "C:\\Users\\Omkar\\Desktop\\Omkar_image.jpeg",
    fileContent,
  );
} catch (err) {
  console.error("Error reading or writing file:", err);

  await fs.appendFile(
    "error-log.txt",
    `${new Date().toLocaleString()}
Error: ${err.message}
${err.stack}\n\n`,
  );
}
```

### How does try...catch work?

- `try`: Contains code that might generate an error.
- `catch`: Executes when an error occurs inside the try block.
- `err.message`: Provides a readable error message.
- `err.stack`: Provides information about where the error occurred.
- `new Date().toLocaleString()`: Records the date and time of the error.

**Important:** Always use `await` for Promise-based operations inside `try...catch` when you want their errors to be caught.

## 8. Important: readFile() and Large Files

The `readFile()` method reads the entire file into memory (RAM).

For example, when reading a 2 GB file, Node.js needs memory to hold the file contents.

This can create high memory usage, especially when handling multiple large files.

For large files, Node.js provides **Streams**.

Streams allow us to process data in smaller chunks instead of loading the entire file into memory.

We will learn about Streams in upcoming lectures.

---

## 9. Practical Task: Create a File Copy CLI

**Objective:** Create a CLI application that copies a file from one location to another.

Example command:

```bash
node app.js ./nodejs.png ./backup/nodejs.png
```

### Using fs.copyFile()

Node.js provides a built-in `copyFile()` method.

```js
import fs from "node:fs/promises";

const source = process.argv[2];
const destination = process.argv[3];

if (!source || !destination) {
  console.log("Usage: node app.js <source> <destination>");
  process.exit(1);
}

try {
  await fs.copyFile(source, destination);

  console.log("File copied successfully!");
} catch (err) {
  console.error("Error copying file:", err.message);
}
```

### Understanding the code

**1. process.argv**

`process.argv` provides command-line arguments passed to the Node.js application.

For example:

```bash
node app.js ./nodejs.png ./backup/nodejs.png
```

- `process.argv[0]`: Node.js executable path.
- `process.argv[1]`: Application file path (`app.js`).
- `process.argv[2]`: Source file path.
- `process.argv[3]`: Destination file path.

**2. fs.copyFile()**

```js
await fs.copyFile(source, destination);
```

Copies the source file to the destination.

It works with different file types, including images, videos, PDFs and text files.

**Note:** The destination directory must already exist. `copyFile()` does not automatically create missing parent directories.

### Using package.json

To make this application available as a CLI command, configure `package.json`:

```json
{
  "name": "file-copy-cli",
  "version": "1.0.0",
  "type": "module",
  "bin": {
    "filecopy": "./app.js"
  }
}
```

Add the shebang at the beginning of `app.js`:

```js
#!/usr/bin/env node
```

Now you can link the package locally:

```bash
npm link
```

After linking, you can execute:

```bash
filecopy ./nodejs.png ./backup/nodejs.png
```

**Why do we use package.json and npm link?**

- `package.json` defines the package configuration.
- `bin` defines the CLI command and its executable file.
- The shebang tells the operating system to execute the script using Node.js.
- `npm link` makes the CLI command available globally on your local development machine.

---

## 10. Key Takeaways

- `writeFile()` creates or overwrites a file.
- `appendFile()` adds content at the end of a file.
- `readFile()` reads the complete file into memory.
- `"utf-8"` returns readable text.
- Reading without encoding returns a Buffer.
- `setInterval()` executes a function repeatedly.
- `try...catch` handles errors from awaited asynchronous operations.
- `copyFile()` copies files from one location to another.
- Streams are better suited for processing large files.

**Next Learning Topic:** Node.js Streams and handling large files.
