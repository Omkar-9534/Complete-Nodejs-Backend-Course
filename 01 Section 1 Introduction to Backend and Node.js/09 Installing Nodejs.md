# Lecture 9: Installing and Debugging Node.js

## 1. Installing Node.js

Node.js can be installed on a laptop by downloading it from the official website.

**Official website:** https://nodejs.org/

### Installation Steps

1. Open the official Node.js website.
2. Download the appropriate version for your operating system.
3. Run the installer.
4. Follow the installation instructions.
5. Complete the installation.

**Note:** Choose an appropriate LTS (Long-Term Support) version for a stable development environment.

## 2. Verifying the Node.js Installation

After installation, verify that Node.js and npm are working correctly.

Open Command Prompt (CMD) or a terminal and run:

```bash
node -v
```

This displays the installed Node.js version.

To check npm, run:

```bash
npm -v
```

This displays the installed npm version.

### What is npm?

npm stands for Node Package Manager. It is used to install and manage packages and dependencies in JavaScript projects.

## 3. Opening the Terminal in VS Code

There are two ways to open the integrated terminal in Visual Studio Code.

### Method 1: Keyboard Shortcut

On Windows:

```text
Ctrl + `
```

The backtick (`) key is generally located below the Esc key.

### Method 2: Manually

1. Open VS Code.
2. Click **Terminal** in the top menu.
3. Select **New Terminal**.

The integrated terminal opens inside VS Code.

## 4. Running a Node.js File

Create a JavaScript file named `app.js`.

Add the following code:

```javascript
console.log("Hello, Node.js!");
```

Save the file and run this command in the terminal:

```bash
node app.js
```

Expected output:

```text
Hello, Node.js!
```

This confirms that Node.js can execute your JavaScript file.

## 5. Debugging Node.js in VS Code

Debugging helps identify and fix errors in a program by allowing you to inspect how the code executes.

### Steps to Debug

1. Open your Node.js project in VS Code.
2. Open the JavaScript file you want to debug.
3. Click beside a line number to set a **breakpoint**.
4. Open the **Run and Debug** panel.
5. Select the Node.js debugging option or start debugging.
6. Use the debugging controls to inspect program execution.

### Important Debugging Features

- **Breakpoint:** Pauses execution at a specific line.
- **Continue:** Resumes execution until the next breakpoint.
- **Step Over:** Executes the current line without stepping into function calls.
- **Step Into:** Enters a function to inspect its execution.
- **Step Out:** Finishes the current function and returns to its caller.
- **Variables:** Displays the current values of variables.
- **Watch:** Lets you monitor specific expressions.
- **Call Stack:** Shows the sequence of function calls leading to the current point.

## 6. Quick Revision

| Command or Feature | Purpose                              |
| ------------------ | ------------------------------------ |
| `node -v`          | Checks the Node.js version           |
| `npm -v`           | Checks the npm version               |
| `node app.js`      | Executes a JavaScript file           |
| `Ctrl + \``        | Opens or closes the VS Code terminal |
| Breakpoint         | Pauses execution at a chosen line    |
| Run and Debug      | Starts a debugging session           |

## Practice Task

1. Verify your Node.js and npm versions.
2. Create an `app.js` file.
3. Print your name and a message using `console.log()`.
4. Execute the file from the VS Code terminal.
5. Set a breakpoint and debug the program.

**Lecture 9 complete:** Node.js installation, version verification, terminal usage, JavaScript execution, and debugging with VS Code.
