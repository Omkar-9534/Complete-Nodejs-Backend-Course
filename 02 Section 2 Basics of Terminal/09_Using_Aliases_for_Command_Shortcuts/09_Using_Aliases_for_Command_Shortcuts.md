# Lecture 9: Using Aliases for Command Shortcuts (`alias`)

## What I Learned

- The `alias` command allows us to create shortcuts for frequently used commands.
- We can store aliases in the `~/.bashrc` file so they remain available in future Git Bash sessions.

### Example

```bash
alias source="source ~/.bashrc"
```

This creates an alias named `source` that runs `source ~/.bashrc`, reloading the Bash configuration file.

**Note:** The command above is valid, but using `source` as an alias for `source ~/.bashrc` is unnecessary because `source` is already a built-in Bash command.

### Useful Commands

```bash
alias
```
Displays currently defined aliases.

```bash
alias ll="ls -la"
```
Creates a shortcut to list all files, including hidden files, with detailed information.

To make an alias permanent, add it to `~/.bashrc` and reload the file:

```bash
source ~/.bashrc
```

**Key Takeaway:** Aliases help us save time by shortening frequently used terminal commands.
