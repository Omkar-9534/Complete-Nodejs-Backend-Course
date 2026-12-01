# Section 4 – Lecture 20: Word Counter CLI Project

## 1. Project Overview

**Project Name:** WordPulse  
**Type:** Command-Line Interface (CLI) Tool  
**Package Name:** `wordpulse`  
**Version:** `1.0.3`

WordPulse is a lightweight CLI tool built using Node.js that reads a text file, counts the frequency of each word, and optionally searches for the frequency of specific words provided by the user.

### Features

- Reads text files using Node.js File System (FS) module.
- Counts the frequency of every word in a file.
- Performs case-insensitive word counting.
- Searches for specific words provided through command-line arguments.
- Returns `0` for words that are not present in the file.
- Handles file errors using `try...catch`.
- Can be installed and executed as a CLI command.

---

## 2. Shebang

```js
#!/usr/bin/env node
```

The **shebang** tells the operating system to execute the file using Node.js.

- `#!` – identifies the shebang.
- `/usr/bin/env` – locates the executable through the system's environment.
- `node` – specifies the Node.js runtime.

It allows the JavaScript file to run as an executable CLI command.

---

## 3. Importing the FS Module

```js
import { readFile } from "node:fs/promises";
```

Node.js provides the `fs` module to interact with the file system.

Here, we import `readFile` from `node:fs/promises`, which allows us to read files asynchronously using Promises.

### Why use `fs/promises`?

- It supports asynchronous file operations.
- It allows us to use `async/await`.
- It avoids blocking the main thread while waiting for file reading to complete.

---

## 4. Command-Line Arguments – `process.argv`

```js
const filePath = process.argv[2];
const searchWords = process.argv.slice(3);
```

`process.argv` is an array containing command-line arguments passed to the Node.js process.

### Example

```bash
wordpulse sample.txt javascript node react
```

Conceptually, the arguments are:

| Index             | Value                   |
| ----------------- | ----------------------- |
| `process.argv[0]` | Node.js executable path |
| `process.argv[1]` | Script path             |
| `process.argv[2]` | `sample.txt`            |
| `process.argv[3]` | `javascript`            |
| `process.argv[4]` | `node`                  |
| `process.argv[5]` | `react`                 |

### Extracting arguments

```js
const filePath = process.argv[2];
```

Gets the file path provided by the user.

```js
const searchWords = process.argv.slice(3);
```

Gets all arguments from index `3` onward and stores them as an array.

`slice(3)` returns a new array without modifying the original `process.argv`.

---

## 5. Validating the File Path

```js
if (!filePath) {
  console.log("Usage: wordpulse <filePath> [words...]");
  process.exit(1);
}
```

If the user does not provide a file path, the program displays instructions.

### `process.exit(1)`

Terminates the Node.js process.

- `process.exit(0)` – successful termination.
- `process.exit(1)` – termination indicating an error.

The usage message tells the user how to run the program correctly.

```bash
wordpulse <filePath> [words...]
```

- `<filePath>` – required argument.
- `[words...]` – optional arguments.

---

## 6. Reading a File

```js
const fileContent = await readFile(filePath, "utf-8");
```

The `readFile()` function reads the contents of the file.

### Parameters

- `filePath` – location of the file to read.
- `"utf-8"` – encoding used to convert the file content into a readable string.

Without specifying an encoding, `readFile()` returns a Buffer instead of a string.

Because `readFile()` is asynchronous, we use `await` to wait until the file reading operation completes.

---

## 7. Normalizing and Extracting Words

```js
const wordInFile = fileContent.toLowerCase().split(/\W+/).filter(Boolean);
```

This is the core step for extracting words from the file.

### Step 1: Convert to lowercase

```js
.toLowerCase()
```

Converts the entire text into lowercase.

This makes the word count case-insensitive.

For example:

```text
Node node NODE
```

Becomes:

```text
node node node
```

All variations are treated as the same word.

### Step 2: Split the text

```js
.split(/\W+/)
```

`\W` matches characters that are not word characters.

`+` means one or more consecutive non-word characters.

This splits text using spaces, punctuation, and other non-word characters.

### Step 3: Remove empty strings

```js
.filter(Boolean)
```

Removes falsy values from the resulting array, including empty strings.

This prevents empty strings from being included in the word-count process.

---

## 8. Creating the Word Count Object

```js
const wordCount = {};
```

Creates an empty object to store each word and its frequency.

### Example

Input file:

```text
Node.js is powerful.
Node.js is popular.
Node is powerful.
```

After normalization and splitting:

```js
[
  "node",
  "js",
  "is",
  "powerful",
  "node",
  "js",
  "is",
  "popular",
  "node",
  "is",
  "powerful",
];
```

The word count object will look like:

```js
{
  node: 3,
  js: 2,
  is: 3,
  powerful: 2,
  popular: 1
}
```

---

## 9. Counting Word Frequency

```js
wordInFile.forEach((word) => {
  wordCount[word] = (wordCount[word] || 0) + 1;
});
```

This loop iterates through every word in the array and increments its count.

### Understanding the logic

```js
wordCount[word] || 0;
```

If the word already exists in the object, its current count is used.

If the word doesn't exist, `0` is used as the initial value.

Then:

```js
+1;
```

increments the count by one.

### Example

First occurrence:

```js
wordCount["node"] = (undefined || 0) + 1;
```

Result:

```js
wordCount.node = 1;
```

Second occurrence:

```js
wordCount["node"] = (1 || 0) + 1;
```

Result:

```js
wordCount.node = 2;
```

Third occurrence:

```js
wordCount["node"] = (2 || 0) + 1;
```

Result:

```js
wordCount.node = 3;
```

---

## 10. Conditional Search Functionality

```js
if (searchWords.length > 0) {
```

Checks whether the user provided additional words to search for.

- If search words are provided, only their frequencies are displayed.
- If no search words are provided, the complete word-count object is displayed.

---

## 11. Searching Specific Words

```js
const result = {};

searchWords.forEach((word) => {
  word = word.toLowerCase();
  result[word] = wordCount[word] || 0;
});

console.log(result);
```

### How it works

1. Creates an empty result object.
2. Iterates through each search word.
3. Converts the search word to lowercase.
4. Looks up its frequency in `wordCount`.
5. If the word is unavailable, returns `0`.
6. Displays the final result.

### Example

```bash
wordpulse sample.txt node react javascript
```

Output:

```js
{
  node: 5,
  react: 0,
  javascript: 3
}
```

This allows users to search for specific words without displaying the entire word-count object.

---

## 12. Displaying All Word Counts

```js
} else {
  console.log(wordCount);
}
```

If no search words are provided, the program displays the frequency of every word present in the file.

### Example

```bash
wordpulse sample.txt
```

Output:

```js
{
  node: 5,
  react: 2,
  javascript: 3,
  powerful: 4
}
```

---

## 13. Error Handling – `try...catch`

```js
try {
  const fileContent = await readFile(filePath, "utf-8");

  // Remaining program logic
} catch (error) {
  console.error(`Error: ${error.message}`);
  process.exit(1);
}
```

The `try...catch` block handles errors that may occur while reading or processing the file.

### Possible errors

- File does not exist.
- Incorrect file path.
- Permission denied.
- File cannot be accessed.
- Other file system errors.

If an error occurs:

```js
console.error(`Error: ${error.message}`);
```

Displays the error message.

```js
process.exit(1);
```

Terminates the process with an error status.

This prevents the program from crashing with an unhandled error.

---

## 14. Publishing a CLI Tool Using npm

### `package.json`

```json
{
  "name": "wordpulse",
  "version": "1.0.3",
  "description": "A lightweight CLI tool to count words in files and search word frequencies",
  "type": "module",
  "main": "app.js",
  "bin": {
    "wordpulse": "./app.js"
  },
  "keywords": ["word-counter", "word-count", "cli", "nodejs", "text-analysis"],
  "author": "Omkar",
  "license": "MIT"
}
```

### Important fields

| Property      | Purpose                                                    |
| ------------- | ---------------------------------------------------------- |
| `name`        | Name of the npm package                                    |
| `version`     | Package version                                            |
| `description` | Brief explanation of the package                           |
| `type`        | Defines the module system; `module` enables ESM by default |
| `main`        | Package entry point for imports                            |
| `bin`         | Registers an executable CLI command                        |
| `keywords`    | Helps users discover the package on npm                    |
| `author`      | Package author                                             |
| `license`     | Defines the package license                                |

### Understanding the `bin` field

```json
"bin": {
  "wordpulse": "./app.js"
}
```

This maps the command:

```bash
wordpulse
```

to the executable file:

```text
app.js
```

When users install the package globally, npm creates the appropriate executable link so that they can run the command from their terminal.

The shebang at the beginning of `app.js` tells the operating system to execute the script with Node.js.

---

## 15. Installing and Using the CLI

### Install globally

```bash
npm install -g wordpulse
```

### Count all words

```bash
wordpulse sample.txt
```

### Search for specific words

```bash
wordpulse sample.txt node react javascript
```

### Example output

```js
{
  node: 5,
  react: 2,
  javascript: 3
}
```

---

## 16. Important Node.js Concepts Learned

Through this project, we used:

- Node.js CLI development
- ES Modules
- `import`
- `node:fs/promises`
- Asynchronous file reading
- `async/await`
- `process.argv`
- `process.exit()`
- Command-line argument handling
- String manipulation
- `toLowerCase()`
- `split()`
- Regular expressions
- `filter(Boolean)`
- Arrays and `forEach()`
- Objects as key-value storage
- Frequency counting
- Conditional logic
- `try...catch`
- npm package configuration
- `package.json`
- `bin` field
- Shebang
- npm publishing

---

## 17. Project Workflow

```text
User runs CLI command
        ↓
Read command-line arguments
        ↓
Validate file path
        ↓
Read file using fs/promises
        ↓
Convert text to lowercase
        ↓
Split text into words
        ↓
Remove empty strings
        ↓
Count word frequencies
        ↓
Search specific words?
   ↙             ↘
 Yes               No
  ↓                 ↓
Show searched     Show complete
word counts       word counts
```

---

## 18. Final Takeaway

WordPulse demonstrates how Node.js can be used to build practical command-line applications.

Instead of running a JavaScript file manually, we created an npm package that can be installed and executed directly through a terminal command.

This project combines file handling, asynchronous programming, command-line arguments, JavaScript data structures, error handling, and npm package publishing into one practical application.

**Project:** WordPulse  
**npm package:** `wordpulse`  
**Version:** `1.0.3`
