# Lecture 6: Viewing and Editing Files with Commands

```

To display multiple files:

```bash
cat file1.txt file2.txt
```

## 2. `nano` — Edit Files

Nano is a simple, terminal-based text editor.

```bash
nano file.txt
```

- **Save:** `Ctrl + O`, then press `Enter`.
- **Exit:** `Ctrl + X`.

If the file doesn't exist, Nano can create it when you save.

## 3. `vim` — Edit Files

Vim is a powerful terminal-based text editor.

```bash
vim file.txt
```

Basic Vim commands:

- **Insert mode:** Press `i` to start editing.
- **Return to normal mode:** Press `Esc`.
- **Save and quit:** Type `:wq` and press `Enter`.
- **Quit without saving:** Type `:q!` and press `Enter`.
- **Save without quitting:** Type `:w` and press `Enter`.

## Quick Summary

| Command | Purpose              |
| ------- | -------------------- |
| `cat`   | View file contents   |
| `nano`  | Edit files easily    |
| `vim`   | Edit files using Vim |

**Remember:** `cat` is mainly for displaying file contents, while Nano and Vim are text editors.

