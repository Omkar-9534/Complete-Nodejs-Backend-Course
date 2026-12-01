# L11 - What Are Executable Files?

## Agenda

1. What are executable files?
2. How do we create executable files using Node.js?
3. What is the purpose of executable files?

---

## 1. What Are Executable Files?

An executable file is a file that the operating system can execute as a program.

There are two broad categories:

1. Script Executable Files
2. Binary Executable Files

---

## 2. Script Executable Files

Script executable files contain human-readable instructions written in scripting languages such as Bash, Python, or JavaScript.

### A. Script Execution in Windows (Git Bash)

We can create a file named `Notes.txt` and write Bash commands inside it.

Example:

```bash
#!/bin/bash

echo "Hello Omi"
pwd
ls
```

We can execute this script using:

```bash
bash Notes.txt
```

**Important points:**

- Bash reads and interprets the commands inside the file.
- A `.sh` extension is a convention, not a requirement.
- A script can also have no extension.
- The `#!/bin/bash` line is called a shebang. It specifies the interpreter.
- HTML files do not automatically execute Bash commands.

### B. Script Execution in Linux / WSL

If we try to execute a script directly:

```bash
./script.sh
```

We may get a `Permission denied` error because the file does not have executable permission.

To grant executable permission:

```bash
chmod +x script.sh
```

Now execute it:

```bash
./script.sh
```

**Important commands:**

| Command            | Purpose                                    |
| ------------------ | ------------------------------------------ |
| `chmod +x file.sh` | Adds executable permission                 |
| `./file.sh`        | Executes a file from the current directory |
| `bash file.sh`     | Executes the script through Bash           |

Note: We can run a script using `bash file.sh` even without executable permission.

---

## 3. Binary Executable Files

Binary executable files contain machine-level instructions in a format that the operating system can load and execute.

Unlike script files, their contents are generally not human-readable.

### A. Binary Executable Files in Windows

Windows commonly uses the `.exe` extension for executable files.

Examples:

```text
C:\Windows\System32\cmd.exe
C:\Windows\System32\notepad.exe
```

We can execute a Windows program from PowerShell using:

```powershell
& "C:\Windows\System32\notepad.exe"
```

**Important points:**

- `.exe` files commonly use the PE (Portable Executable) format.
- Their contents contain binary data.
- We cannot normally read them like a regular text file.
- The `&` symbol in PowerShell is called the call operator.
- The call operator executes the specified command or executable.

### B. Creating Executable Files Using Node.js

We can package a Node.js application into an executable file using packaging tools.

Example `package.json`:

```json
{
  "name": "timer",
  "bin": "app.js",
  "scripts": {
    "build": "pkg -t node16-win-x64 ."
  },
  "devDependencies": {
    "pkg": "^5.8.1"
  }
}
```

**Explanation:**

| Property          | Purpose                            |
| ----------------- | ---------------------------------- |
| `name`            | Defines the project name           |
| `bin`             | Defines the executable entry point |
| `scripts`         | Defines project commands           |
| `build`           | Runs the packaging command         |
| `devDependencies` | Stores development dependencies    |

To build the executable:

```bash
npm run build
```

**Understanding the build command:**

```bash
pkg -t node16-win-x64 .
```

- `pkg`: Node.js packaging tool.
- `node16`: Targets Node.js 16 runtime.
- `win`: Targets Windows OS.
- `x64`: Targets 64-bit architecture.
- `.`: Represents the current project directory.

**Important:** The target changes depending on the operating system and architecture.

Note: `pkg` is now deprecated, and Node.js 16 is end-of-life. This example is useful for understanding the lecture, but it is not a recommended choice for new production projects.

---

## 4. Executing Windows Binary Files in WSL

WSL supports Windows interoperability, which allows us to execute Windows `.exe` files directly from the Linux terminal.

Examples:

```bash
node.exe
git.exe
notepad.exe
```

**Important points:**

- WSL can execute Windows applications when interoperability is enabled.
- Windows executables can be launched from the Ubuntu terminal.
- Windows and Linux use different executable formats.
- Windows commonly uses PE, whereas Linux commonly uses ELF.

### Renaming Executable Files

We can rename files using the `mv` command:

```bash
mv oldname.exe newname.exe
```

We do not need `sudo` if we already have the required permissions.

We should use `sudo` only when elevated permissions are genuinely required.

---

## 5. PATH Environment Variable

PATH is an environment variable that contains directories where the shell searches for executable commands.

To display PATH:

```bash
echo $PATH
```

Example:

```text
/usr/local/bin:/usr/bin:/bin
```

When we execute:

```bash
node
```

The shell searches the directories listed in PATH to locate the Node.js executable.

### Experiment: Empty PATH

If we execute:

```bash
PATH=""
```

The shell will no longer find commands through the PATH variable.

However, we can still execute a program using its absolute path:

```bash
/usr/bin/node
```

**Important points:**

- PATH helps the shell locate executable commands.
- Empty PATH does not delete executable files.
- It does not remove executable permissions.
- Absolute paths can still be used to execute programs.

---

## 6. What Is the Purpose of Executable Files?

Executable files allow the operating system to start and run programs.

Examples:

| Executable    | Purpose                       |
| ------------- | ----------------------------- |
| `node.exe`    | Runs JavaScript using Node.js |
| `git.exe`     | Executes Git commands         |
| `code.exe`    | Starts Visual Studio Code     |
| `notepad.exe` | Opens Notepad                 |
| `bash`        | Starts the Bash shell         |

### Script Execution vs Packaged Executable

**Script execution:**

```bash
node app.js
```

Here, the Node.js executable interprets and executes the JavaScript file.

**Packaged executable:**

```text
app.exe
```

A packaging tool bundles the application with a Node.js runtime so it can run as an executable without requiring a separately installed Node.js runtime, depending on the packaging method.

---

## 7. Important Differences

| Script Executable                    | Binary Executable                          |
| ------------------------------------ | ------------------------------------------ |
| Contains human-readable instructions | Contains binary machine-level instructions |
| Requires an interpreter or runtime   | Loaded and executed by the OS              |
| Examples: `.sh`, `.py`, `.js`        | Examples: `.exe`, Linux ELF binaries       |
| Usually easier to inspect and modify | Not normally human-readable                |

## 8. Important Takeaways

1. Executable files allow the operating system to run programs.
2. Script files contain instructions interpreted by an interpreter.
3. Binary executables contain machine-level instructions.
4. `.sh` is a convention, not a compulsory extension.
5. `chmod +x` grants executable permission in Linux.
6. Windows commonly uses the PE executable format.
7. Linux commonly uses the ELF executable format.
8. Node.js applications can be packaged into executable files.
9. WSL supports running Windows executables through interoperability.
10. PATH helps the shell locate executable commands.

---

## 9. Commands Revision

| Command              | Description                                   |
| -------------------- | --------------------------------------------- |
| `bash script.sh`     | Executes a Bash script                        |
| `chmod +x script.sh` | Grants executable permission                  |
| `./script.sh`        | Runs a script from the current directory      |
| `mv old new`         | Renames or moves a file                       |
| `echo $PATH`         | Displays PATH                                 |
| `PATH=""`            | Clears PATH for the current shell environment |
| `npm run build`      | Runs the build script from package.json       |

---

**End of Lecture 11 - What Are Executable Files?**
