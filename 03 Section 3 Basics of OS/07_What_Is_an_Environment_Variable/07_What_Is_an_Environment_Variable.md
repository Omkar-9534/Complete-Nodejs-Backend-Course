# Lecture 7: What Is an Environment Variable?

## 1. What Is an Environment Variable?

An environment variable is a **key-value pair** stored as a string that provides configuration or information to a running process.

Example:

```bash
Omkar=59
```

Here:

- `Omkar` → Key (Variable name)
- `59` → Value (String)

Environment variables are commonly used to store configuration settings, paths, API keys, and application settings.

## 2. Types of Environment Variables

There are three main types:

1. **User Environment Variables:** Available to applications running under a particular user account.
2. **System Environment Variables:** Available system-wide to processes.
3. **Process Environment Variables:** Available to a specific running process and its child processes.

## 3. PATH Environment Variable

`PATH` is one of the most important environment variables.

It contains directories where the operating system searches for executable programs.

For example, when we execute:

```bash
node -v
```

The operating system uses the `PATH` variable to locate the Node.js executable.

**Windows:** PATH entries are separated by semicolons (`;`).

**Linux/macOS/Git Bash:** PATH entries are separated by colons (`:`).

## 4. Creating Environment Variables in Bash

We use the `export` keyword to create an environment variable.

Example:

```bash
export Omkar=59
```

Now we can access it using:

```bash
echo $Omkar
```

Output:

```text
59
```

Without `export`, a normal shell variable is not automatically passed to child processes.

## 5. Temporary vs Permanent Environment Variables

### Temporary Environment Variable

When we create a variable directly in the terminal:

```bash
export Omkar=59
```

It remains available in the current shell session and its child processes.

After closing the shell, it will not automatically be available in a new session.

### Permanent Environment Variable

To make the variable available in future Bash sessions, add it to the `.bashrc` file.

Open the file:

```bash
nano ~/.bashrc
```

Add:

```bash
export Omkar=59
```

Save the file and reload it:

```bash
source ~/.bashrc
```

Now the variable will be available in new Bash sessions.

## 6. Environment Variables in Node.js

Node.js provides access to environment variables through:

```javascript
process.env;
```

Example:

```javascript
console.log(process.env.Omkar);
```

Output:

```text
59
```

`process.env` allows Node.js applications to access environment variables.

## 7. Parent and Child Processes

When a process creates a child process, the child generally inherits a copy of the parent's environment variables.

The child process can access inherited environment variables.

Changes made to the child's environment do not automatically modify the parent's environment.

## 8. Environment Variable Priority

When Windows resolves environment variables, variables can exist at different scopes:

- User
- System
- Process

A process has its own environment block, which is typically inherited from its parent.

The process environment can contain values that differ from the user or system settings.

## 9. PATH Updates

When updating PATH, we often append a new directory instead of replacing the existing PATH.

Example in Bash:

```bash
export PATH="$PATH:/new/directory"
```

This keeps the existing PATH entries and adds a new directory.

## 10. Key Takeaways

- Environment variables are key-value string pairs.
- There are three common scopes: User, System, and Process.
- `PATH` helps the operating system locate executable programs.
- Windows PATH entries use semicolons (`;`).
- Linux/macOS PATH entries use colons (`:`).
- Child processes generally inherit environment variables.
- Use `export` to create environment variables in Bash.
- Temporary variables exist for the current shell session.
- Add exports to `.bashrc` for future Bash sessions.
- Node.js accesses environment variables using `process.env`.
- Process environment values can differ from user and system values.
- PATH updates should preserve existing entries when appending directories.

---

**Lecture 7 Status: Completed ✅**
