# Lecture 22: More File Operations

## Introduction

Node.js provides several filesystem methods through the `node:fs/promises` module.

These methods help us create, read, write, copy, move, rename, and delete files and directories.

We don't need to memorize every filesystem method. We should understand commonly used operations and refer to the official Node.js documentation whenever required.

**Importing methods:**

```js
import {
  writeFile,
  readFile,
  appendFile,
  rename,
  copyFile,
  cp,
  unlink,
  rm,
  rmdir,
  mkdir,
  readdir,
  stat,
  statfs,
} from "node:fs/promises";
```

---

## 1. rename(oldPath, newPath)

### Why use it?

- To rename an existing file or directory.
- To move a file or directory to another location.

### Definition

Changes the name or path of an existing file or directory.

### Practical Example

```js
import { rename } from "node:fs/promises";

// Rename a file
await rename("data.txt", "info.txt");

// Move a file
await rename("info.txt", "./backup/info.txt");
```

**Real-life use case:** Organizing uploaded files or moving processed files into another directory.

**Important:** Moving files across different filesystem devices can throw an `EXDEV` error. In that situation, copy the file and then delete the original.

---

## 2. copyFile(src, dest)

### Why use it?

To create a copy of an existing file.

### Definition

Copies a source file to the specified destination.

### Practical Example

```js
import { copyFile } from "node:fs/promises";

await copyFile("data.txt", "data-copy.txt");

console.log("File copied successfully!");
```

**Real-life use case:** Creating backups of configuration files or documents.

---

## 3. cp(src, dest, options)

### Why use it?

To copy an entire directory, including its files and subdirectories.

### Definition

Copies files and directories from one location to another.

### Practical Example

```js
import { cp } from "node:fs/promises";

await cp("./project", "./project-backup", {
  recursive: true,
});

console.log("Directory copied successfully!");
```

**Real-life use case:** Creating project backups or copying directory structures.

**Important:** Use `recursive: true` when copying directories and their contents.

---

## 4. unlink(path)

### Why use it?

To delete an individual file.

### Definition

Removes a file from the filesystem.

### Practical Example

```js
import { unlink } from "node:fs/promises";

await unlink("./temp.txt");

console.log("File deleted successfully!");
```

**Real-life use case:** Deleting temporary files after processing an upload.

**Important:** `unlink()` is for files, not directories. Deletion is not automatically reversible.

---

## 5. rmdir(path)

### Why use it?

To remove an empty directory.

### Definition

Removes an existing empty directory.

### Practical Example

```js
import { rmdir } from "node:fs/promises";

await rmdir("./empty-folder");

console.log("Directory removed successfully!");
```

**Real-life use case:** Removing empty temporary directories.

**Important:** The directory must be empty. The recursive option of `rmdir()` is deprecated. Use `rm()` for recursive removal.

---

## 6. rm(path, options)

### Why use it?

To delete a file or an entire directory with its contents.

### Definition

Removes files and directories. It can recursively remove directories and their contents.

### Practical Example

```js
import { rm } from "node:fs/promises";

await rm("./old-project", {
  recursive: true,
  force: true,
});

console.log("Directory deleted successfully!");
```

**Real-life use case:** Cleaning up temporary folders or removing unwanted project files.

**Important:** Be very careful when using `rm()` with `recursive: true` because it can permanently remove an entire directory structure.

---

## 7. mkdir(path, options)

### Why use it?

To create a new directory or folder.

### Definition

Creates a new directory at the specified path.

### Practical Example

```js
import { mkdir } from "node:fs/promises";

await mkdir("./uploads");

console.log("Directory created successfully!");
```

**Creating nested directories:**

```js
await mkdir("./public/images", {
  recursive: true,
});
```

**Real-life use case:** Creating upload folders, user-specific directories, or project folders.

---

## 8. writeFile(path, data)

### Why use it?

To create a new file or write data into an existing file.

### Definition

Writes data to a file. If the file does not exist, it creates one. If it already exists, its content is overwritten by default.

### Practical Example

```js
import { writeFile } from "node:fs/promises";

await writeFile("./user.txt", "Hello, Omkar!");

console.log("File created successfully!");
```

**Real-life use case:** Saving application configuration, generated reports, or text data.

**Important:** To create an empty file, pass an empty string as the data.

```js
await writeFile("./empty.txt", "");
```

---

## 9. readFile(path, options)

### Why use it?

To read the contents of a file.

### Definition

Reads the complete content of a file.

### Practical Example

```js
import { readFile } from "node:fs/promises";

const data = await readFile("./user.txt", "utf-8");

console.log(data);
```

**Real-life use case:** Reading configuration files or stored text data.

**Important:** Use `"utf-8"` to get a string instead of a Buffer.

---

## 10. appendFile(path, data)

### Why use it?

To add new content to an existing file without overwriting its previous content.

### Definition

Appends data to the end of a file. If the file doesn't exist, it creates one.

### Practical Example

```js
import { appendFile } from "node:fs/promises";

await appendFile("./logs.txt", "New user logged in\n");

console.log("Data appended successfully!");
```

**Real-life use case:** Maintaining application logs or adding records to a text file.

---

## 11. readdir(path)

### Why use it?

To get the list of files and directories inside a folder.

### Definition

Reads the contents of a directory and returns its entries.

### Practical Example

```js
import { readdir } from "node:fs/promises";

const files = await readdir("./uploads");

console.log(files);
```

**Real-life use case:** Displaying uploaded files or listing available documents.

---

## 12. stat(path)

### Why use it?

To get information about a particular file or directory.

### Definition

Returns metadata such as file size, creation time, modification time, and file type.

### Practical Example

```js
import { stat } from "node:fs/promises";

const stats = await stat("./user.txt");

console.log("File size:", stats.size);
console.log("Is File:", stats.isFile());
console.log("Is Directory:", stats.isDirectory());
console.log("Created:", stats.birthtime);
console.log("Modified:", stats.mtime);
```

**Real-life use case:** Checking uploaded file sizes or validating files before processing them.

---

## 13. statfs(path)

### Why use it?

To get information about the filesystem where a particular path exists.

### Definition

Returns information about the filesystem, such as block size and available storage blocks.

### Practical Example

```js
import { statfs } from "node:fs/promises";

const stats = await statfs("./");

console.log(stats);
```

**Real-life use case:** Checking available filesystem storage for storage monitoring.

**Important difference:**

- `stat()` provides information about a specific file or directory.
- `statfs()` provides information about the filesystem.

---

## 14. watch(path)

### Why use it?

To monitor a file or directory for changes.

### Definition

Watches for filesystem events such as file modifications, renaming, or deletion.

### Practical Example

```js
import { watch } from "node:fs";

watch("./file.txt", (eventType, filename) => {
  console.log("Event:", eventType);
  console.log("Filename:", filename);
});

console.log("Watching for file changes...");
```

**Events:**

- `change`: File content or metadata changed.
- `rename`: File or directory was renamed, created, or deleted.

**Real-life use case:** File monitoring, development tools, and automatic reload systems.

**Important:** `watch()` in this example is imported from `node:fs`, not `node:fs/promises`. The promise-based API also provides an async iterator.

---

## Summary Table

| Method         | Purpose                              |
| -------------- | ------------------------------------ |
| `rename()`     | Rename or move a file/directory      |
| `copyFile()`   | Copy an individual file              |
| `cp()`         | Copy files and directories           |
| `unlink()`     | Delete a file                        |
| `rmdir()`      | Delete an empty directory            |
| `rm()`         | Delete files/directories recursively |
| `mkdir()`      | Create a directory                   |
| `writeFile()`  | Create or overwrite a file           |
| `readFile()`   | Read file content                    |
| `appendFile()` | Append data to a file                |
| `readdir()`    | Read directory contents              |
| `stat()`       | Get file/directory information       |
| `statfs()`     | Get filesystem information           |
| `watch()`      | Monitor filesystem changes           |

## Important Learning Points

1. `rename()` can rename or move files and directories.
2. `copyFile()` copies an individual file, whereas `cp()` can copy complete directory structures.
3. `unlink()` deletes files, whereas `rm()` can remove files and directories.
4. `mkdir()` creates directories.
5. `writeFile()` creates a file if it doesn't exist and overwrites it by default if it does.
6. `appendFile()` adds data without overwriting existing content.
7. `stat()` and `statfs()` provide different types of filesystem information.
8. Always be careful when deleting files or directories.

## Conclusion

Node.js provides many filesystem operations through the `fs` module and its promise-based API.

We don't need to memorize every method. We should understand the commonly used operations and refer to the official documentation whenever we need additional functionality.

**Official Documentation:** https://nodejs.org/api/fs.html
