# Lecture 8: Setting and Using Environment Variables

## 1. What Are Environment Variables?

Environment variables are **key-value pairs** that allow us to change how a program behaves without modifying its source code.

They are commonly used to store configuration information such as:

- Database credentials
- API keys
- Server port
- Application settings

Example:

```js
console.log(process.env.PORT);
```

## 2. Types of Environment Variables

There are three important types:

1. **User Environment Variables:** Available to a specific Windows user.
2. **System Environment Variables:** Available to all users on the computer.
3. **Process Environment Variables:** Available to a running process and its child processes.

Process-level variables can override inherited values without changing the original User or System variables.

## 3. Creating Environment Variables

### A. Temporary Variable in Git Bash

```bash
export MY_NAME="Omkar"
```

Access it:

```bash
echo $MY_NAME
```

These variables are temporary and normally disappear when the shell session ends.

### B. Permanent User Environment Variable (Windows)

```bash
setx MY_NAME "Omkar Patil"
```

This creates a persistent User Environment Variable.

Open a new terminal to access the updated variable.

### C. Permanent System Environment Variable (Windows)

Run PowerShell as Administrator:

```powershell
setx FRIEND "Zaid Bhai" /M
```

`/M` creates a System Environment Variable.

## 4. Viewing Environment Variables

Display environment variables in Git Bash:

```bash
env
```

Display a particular variable:

```bash
echo $MY_NAME
```

## 5. Accessing Environment Variables in Node.js

Node.js provides a global object called `process.env` to access environment variables.

Example:

```js
process.env.MY_NAME = "Omkar";

console.log(process.env.MY_NAME);
```

Output:

```text
Omkar
```

**Important:**

- `process` is a global object in Node.js.
- `env` contains environment variables available to the current process.
- Environment variable values are generally strings.

## 6. What Is a .env File?

A `.env` file is a text file used to store project configuration as key-value pairs.

Example `.env`:

```env
PORT=3000
MY_NAME=Omkar
DB_USER=admin
DB_PASSWORD=mysecretpassword
```

Benefits:

- Keeps configuration separate from source code.
- Makes configuration easier to change.
- Helps protect sensitive credentials when handled correctly.

**Note:** Node.js does not automatically load `.env` files.

## 7. Reading a .env File Using the fs Module

We can manually read a `.env` file and store its variables in `process.env`.

```js
const fs = require("fs");

const fileData = fs.readFileSync("./.env", "utf8");

fileData.split(/\r?\n/).forEach((variable) => {
  const [key, value] = variable.split("=");

  process.env[key] = value;
});
```

### Explanation

1. `require("fs")` imports the File System module.
2. `readFileSync()` reads the `.env` file.
3. `split(/\r?\n/)` separates the file into individual lines.
4. `forEach()` processes each environment variable.
5. `split("=")` separates the key and value.
6. `process.env[key] = value` stores the variable in Node.js.

This is a basic demonstration. It does not handle all `.env` file formats, such as comments, quoted values, or values containing `=`.

## 8. Using dotenv in Real-World Projects

Developers commonly use the `dotenv` package to load `.env` files.

Install:

```bash
npm install dotenv
```

Example `.env`:

```env
PORT=3000
MY_NAME=Omkar
```

Example `index.js`:

```js
require("dotenv").config();

console.log(process.env.PORT);
console.log(process.env.MY_NAME);
```

Output:

```text
3000
Omkar
```

### Alternative: Node.js Built-in Support

Modern Node.js versions support loading `.env` files directly:

```bash
node --env-file=.env index.js
```

This does not require installing `dotenv`.

## 9. Environment Variable Security

Never upload your actual `.env` file containing passwords, API keys, or database credentials to GitHub.

Add the following to `.gitignore`:

```gitignore
.env
```

You can create a separate `.env.example` file with placeholder values for other developers.

## 10. Important Commands and Concepts

| Command / Concept               | Purpose                                    |
| ------------------------------- | ------------------------------------------ |
| `export NAME=value`             | Create a temporary Bash variable           |
| `setx NAME value`               | Create a persistent Windows User variable  |
| `setx NAME value /M`            | Create a persistent System variable        |
| `env`                           | Display environment variables in Bash      |
| `process.env`                   | Access environment variables in Node.js    |
| `.env`                          | Store project configuration                |
| `dotenv`                        | Load `.env` variables into `process.env`   |
| `node --env-file=.env index.js` | Load `.env` using Node.js built-in support |

## Key Takeaways

- Environment variables are key-value pairs.
- They allow configuration changes without modifying source code.
- There are User, System, and Process environment variables.
- Node.js accesses environment variables using `process.env`.
- A `.env` file stores project configuration.
- `dotenv` is commonly used to load `.env` files.
- Modern Node.js also supports the `--env-file` option.
- Never commit sensitive `.env` files to GitHub.
