# Lecture 8: Configuring Our Terminal Using `.bashrc` File

## 1. What Is `.bashrc`?

- `.bashrc` is a configuration file used by Bash.
- It runs when an interactive, non-login Bash shell starts.
- It allows us to customize our terminal environment.

## 2. Why Do We Use `.bashrc`?

We can use `.bashrc` to:
- Customize the terminal prompt using `PS1`.
- Create aliases for frequently used commands.
- Set environment variables and configure shell behavior.

## 3. Example: Customize the Terminal Prompt

Add the following line to your `~/.bashrc` file:

```bash
PS1="Omkar $ "
```

This changes your primary terminal prompt to `Omkar $ `.

## 4. Apply Changes

After saving `.bashrc`, run this command in Git Bash:

```bash
source ~/.bashrc
```

This reloads the configuration file without requiring you to restart the terminal.

## 5. Important Notes

- Changes made to `.bashrc` generally persist across new interactive, non-login Bash sessions.
- `~` represents your home directory.
- Always save the file after making changes.
