# Lecture 10: Understanding the Path System – Windows vs Linux

## 1. Absolute Path and Relative Path

A path represents the location of a file or directory.

**Absolute Path:**

- Complete path starting from the root or drive.
- Does not depend on the current directory.

Examples:

```text
Windows: D:\Projects\NodeJS\app.js
Linux:   /home/omkar/projects/app.js
```

**Relative Path:**

- Path specified relative to the current working directory.

Examples:

```bash
cd projects
cd ../
```

## 2. Windows vs Linux Path System

| Feature          | Windows             | Linux            |
| ---------------- | ------------------- | ---------------- |
| Path separator   | `\`                 | `/`              |
| Root             | `C:\`               | `/`              |
| Drive letters    | C:, D:              | No drive letters |
| Home directory   | `C:\Users\Omkar`    | `/home/omkar`    |
| Case sensitivity | Usually insensitive | Sensitive        |

In WSL, Windows drives are accessible through `/mnt/`.

Examples:

```bash
/mnt/c/
/mnt/d/
```

## 3. Converting Linux Paths to Windows Paths

When working with Windows paths from Bash, path conversion may be required.

**Using double backslashes:**

```bash
D:\\Projects\\NodeJS
```

**Using cygpath (Git Bash/MSYS):**

```bash
cygpath -w "/path/"
```

Converts a Unix-style path into a Windows-style path.

**Using WSL:**

```bash
wslpath -w "/home/omkar"
```

Converts a WSL path into a Windows-style path.

**Opening a location in Windows Explorer:**

```bash
explorer.exe .
```

You can also provide a specific path:

```bash
explorer.exe "/mnt/d/Projects"
```

## 4. File Types in Linux

Use `ls -l` to display detailed file information.

The first character indicates the file type:

| Symbol | Meaning       |
| ------ | ------------- |
| `-`    | Regular file  |
| `d`    | Directory     |
| `l`    | Symbolic link |

Example:

```bash
ls -l
```

## 5. Directory Navigation Using cd

The `cd` command stands for Change Directory.

| Command          | Purpose                          |
| ---------------- | -------------------------------- |
| `cd`             | Go to home directory             |
| `cd ~`           | Go to home directory             |
| `cd /`           | Go to root directory             |
| `cd ..`          | Go to parent directory           |
| `cd .`           | Stay in current directory        |
| `cd -`           | Return to previous directory     |
| `cd /home/omkar` | Navigate to a specific directory |

## 6. Installing Node.js in WSL

Node.js was installed inside the Ubuntu (WSL) environment.

Verify installation:

```bash
node -v
npm -v
```

Create a JavaScript file:

```bash
nano app.js
```

Example:

```javascript
console.log("Hello, Omkar! Learning Node.js in WSL");
```

Run the JavaScript file:

```bash
node app.js
```

## 7. Key Takeaways

- A path represents the location of a file or directory.
- Two types of paths: Absolute and Relative.
- Windows uses `\`; Linux uses `/`.
- WSL accesses Windows drives through `/mnt/`.
- `ls -l` identifies file types using `-`, `d`, and `l`.
- `cd` is used for directory navigation.
- Node.js can run directly inside the WSL Ubuntu environment.
