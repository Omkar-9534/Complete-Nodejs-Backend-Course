# Shebang (`#!`) in Node.js

## 1. What is a Shebang?

A **shebang** is a special line at the beginning of a script that tells the operating system which interpreter should execute the file.

It allows us to run a script directly without explicitly typing the interpreter command.

```bash
node app.js
```

With a shebang and executable permission:

```bash
./app.js
```

---

## 2. Shebang Syntax

```bash
#!/path/to/interpreter
```

- `#!` identifies the shebang.
- The remaining part specifies the interpreter.

The shebang must be placed on the **first line of the file**.

---

## 3. Common Shebangs

| Language | Shebang                  |
| -------- | ------------------------ |
| Node.js  | `#!/usr/bin/env node`    |
| Python   | `#!/usr/bin/env python3` |
| Bash     | `#!/bin/bash`            |
| Shell    | `#!/usr/bin/env sh`      |

---

## 4. Why Use `/usr/bin/env`?

Instead of specifying the interpreter's absolute path:

```bash
#!/usr/bin/node
```

We can use:

```bash
#!/usr/bin/env node
```

`env` searches for Node.js in the system's `PATH`.

This makes the script more portable across systems where Node.js might be installed in different locations.

---

## 5. Example: Node.js Script

**app.js**

```javascript
#!/usr/bin/env node

console.log("Hello World");
```

Now the OS knows that this script should be executed using Node.js.

---

## 6. Making the File Executable

A shebang alone is not enough. On Linux and macOS, we also need to give the file execute permission.

```bash
chmod +x app.js
```

Then run it directly:

```bash
./app.js
```

Output:

```text
Hello World
```

---

## 7. Important Rules

- Shebang must be on the first line.
- No characters or spaces should appear before `#!`.
- The interpreter must be available.
- The file must have executable permission to run directly on Unix-like systems.
- Use the correct interpreter path.
- `#!/usr/bin/env node` is commonly preferred for Node.js CLI scripts.

---

## 8. Common Errors

### Permission denied

The file does not have executable permission.

```bash
chmod +x app.js
```

### Interpreter not found

Use the correct interpreter or:

```bash
#!/usr/bin/env node
```

### Shebang not working

Check whether:

- The shebang is on the first line.
- The interpreter is installed.
- The file has executable permission.
- The shebang is written correctly.

---

## 9. Does Shebang Work on Windows?

Windows does not natively use the Unix shebang mechanism in the same way Linux and macOS do.

However, you can use scripts with shebangs in environments such as:

- Git Bash
- WSL (Windows Subsystem for Linux)

Node.js CLI packages also commonly use shebangs, with npm handling command execution across platforms.

---

## 10. Where Is Shebang Used?

- CLI tools
- Node.js command-line applications
- npm packages that expose executable commands
- Shell scripts
- Automation scripts
- Server startup scripts

---

## Key Takeaways

- `#!` is called a shebang.
- It tells the operating system which interpreter to use.
- It must appear at the beginning of the script.
- `#!/usr/bin/env node` is commonly used for Node.js scripts.
- `chmod +x` gives executable permission on Unix-like systems.
- Shebangs are commonly used in CLI tools and executable scripts.
