# Section 3 – Lecture 13: How Commands Get Executed

## 1. Introduction

When we type a command in the terminal and press Enter, the shell (Bash or Zsh) determines what the command represents and how to execute it.

The shell follows a command lookup mechanism to find the correct command.

For example:

```bash
node
cd
ls
pwd
```

## 2. Five Command Lookup Categories

### 1. Alias

An alias is a shortcut or custom name for an existing command.

Example:

```bash
alias ll='ls -alF'
```

Now executing:

```bash
ll
```

is equivalent to executing:

```bash
ls -alF
```

Aliases are expanded by the shell during command parsing.

### 2. Function

A shell function is a group of commands stored under a specific name.

Example:

```bash
greet() {
    echo "Hello Omkar!"
}
```

Execute:

```bash
greet
```

Output:

```text
Hello Omkar!
```

Functions can accept arguments, use variables, and contain loops and conditions.

### 3. Builtin

Builtin commands are part of the shell itself.

They do not require a separate executable file to run.

Examples:

- cd
- pwd
- echo
- export
- alias

Example:

```bash
cd /home/omkar
```

The shell executes the `cd` builtin directly.

### 4. Hash

Bash maintains a hash table containing the locations of previously found external commands.

When an external command is executed, Bash can remember its location.

For subsequent executions, Bash can use the cached location instead of searching every PATH directory again.

Commands:

```bash
hash
```

Display cached command locations.

```bash
hash -r
```

Clear the hash table.

**Important:** Hash is not an actual command category like alias, function, or builtin. It is a command-location caching mechanism.

### 5. Executables

Executables are external programs or scripts that the shell can execute.

Examples:

- node
- python
- git
- npm

These programs are generally located in directories listed in the PATH environment variable.

For example:

```bash
node --version
```

The shell locates the Node.js executable and executes it.

## 3. Command Lookup Priority in Bash

The general command lookup order is:

1. Alias expansion
2. Shell functions
3. Shell builtins
4. Hashed external commands
5. PATH search

The first applicable command definition is used.

Note: Alias expansion occurs during parsing. Bash also has some special lookup rules for commands containing a slash.

## 4. How to Check Command Types

We can use the `type` command.

```bash
type cd
type ll
type node
```

Examples of possible outputs:

```text
cd is a shell builtin
ll is aliased to `ls -alF'
node is /usr/bin/node
```

To display all definitions and matches:

```bash
type -a cd
type -a node
```

We can also use:

```bash
command -v node
which node
```

## 5. Example: Function Overriding a Builtin

Let's create a function with the same name as the `cd` builtin.

```bash
cd() {
    echo "Hello from cd function"
}
```

Now execute:

```bash
cd
```

Output:

```text
Hello from cd function
```

Why?

Because Bash gives functions priority over builtins during command lookup.

To execute the original builtin:

```bash
builtin cd
```

To remove the function:

```bash
unset -f cd
```

## 6. Understanding PATH

PATH is an environment variable containing directories where the shell searches for executable programs.

Check PATH:

```bash
echo $PATH
```

In Linux/macOS, directories are separated by a colon (`:`).

In Windows, directories are separated by a semicolon (`;`).

Example Linux PATH:

```text
/usr/local/bin:/usr/bin:/bin
```

The shell searches these directories from left to right.

If multiple executable files with the same name exist, the first matching executable found is generally selected.

## 7. Node.js Executable Example

Suppose Node.js is installed at:

```text
C:\Program Files\nodejs\node.exe
```

Our current working directory is:

```text
F:\my_project
```

When we execute:

```bash
node.exe
```

The shell performs command lookup.

If the Node.js installation directory is included in PATH, the executable can be found and launched even when the current working directory is `F:\my_project`.

If it is not available through PATH or another applicable lookup mechanism, we need to specify its full path.

For example, in Windows PowerShell:

```powershell
& "C:\Program Files\nodejs\node.exe" --version
```

**Important:** The exact command syntax and executable lookup rules depend on the shell being used (Bash, Git Bash, PowerShell, or CMD).

## 8. Important Commands for Revision

| Command           | Purpose                  |
| ----------------- | ------------------------ |
| `type cd`         | Check command type       |
| `type -a node`    | Show all command matches |
| `command -v node` | Locate command           |
| `which node`      | Show executable location |
| `echo $PATH`      | Display PATH             |
| `hash`            | Display cached commands  |
| `hash -r`         | Clear hash cache         |
| `alias`           | Display aliases          |
| `unset -f name`   | Remove a function        |

## 9. Key Takeaways

1. The shell determines how a command should be executed.
2. Aliases are expanded during command parsing.
3. Functions take precedence over builtins in Bash lookup.
4. Builtins are executed directly by the shell.
5. Hashing caches locations of external commands.
6. PATH tells the shell where to search for executables.
7. PATH allows us to execute installed programs from different working directories.
8. Different shells can have different command lookup rules.

**Conclusion:** Command execution is the process through which the shell identifies a command, resolves its location or definition, and executes it.
