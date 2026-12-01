# Lecture 4: Listing Directory Contents (`ls`)

## 1. What is `ls`?

The `ls` command lists files and directories in the current directory.

```bash
ls
```

## 2. Common `ls` Commands

### `ls -a` — Show All Files

Displays all files and directories, including hidden ones (names beginning with `.`).

```bash
ls -a
```

### `ls -l` — Long Listing Format

Displays detailed information, including permissions, owner, size, and modification date.

```bash
ls -l
```

### `ls -la` — Show All Files with Details

Combines `-l` and `-a` to display hidden files along with detailed information.

```bash
ls -la
```

### `ls -h` — Human-Readable File Sizes

Makes file sizes easier to read when used with a long listing.

```bash
ls -lh
```

### `ls -R` — List Recursively

Lists the contents of the current directory and its subdirectories.

```bash
ls -R
```

### `ls folder_name` — List a Specific Directory

Displays the contents of the specified directory without changing your current location.

```bash
ls Documents
```

### `ls ..` — List the Parent Directory

Displays the contents of the directory one level above your current directory.

```bash
ls ..
```

## 3. Quick Revision

| Command          | Purpose                                             |
|------------------|-----------------------------------------------------|
| `ls`             | List files and directories                          |
| `ls -a`          | Include hidden files                                |
| `ls -l`          | Show detailed information                           |
| `ls -la`         | Show all files with details                         |
| `ls -lh`         | Show detailed information with readable file sizes  |
| `ls -R`          | List contents recursively                           |
| `ls folder_name` | List a specific directory                           |
| `ls ..`          | List the parent directory                           |

## Key Takeaway

- `ls` helps you explore directory contents.
- `-a` includes hidden files.
- `-l` displays detailed information.
- Options can be combined, such as `ls -la`.

**Practice:** Run `ls`, `ls -a`, `ls -l`, and `ls -la` in Git Bash. Compare the outputs to understand the differences.