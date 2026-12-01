# Lecture 5: Creating, Copying, Moving, and Deleting Files and Directories

## 1. Creating Files — `touch`

**Create a file:**

**`touch notes.txt` means if `notes.txt` does not exist, it creates a new empty file. If the file already exists, it updates its modification timestamp without deleting its existing content.**

```bash
touch notes.txt
```

## 2. Creating Directories — `mkdir`

**Create a directory:**

**`mkdir myFolder` means it creates a new directory named `myFolder`. If the directory already exists, it shows an error.**

```bash
mkdir myFolder
```

**Create nested directories:**

**`mkdir -p parent/child` means it creates the `parent` directory and the `child` directory inside it. It also creates any missing parent directories.**

```bash
mkdir -p parent/child
```

## 3. Copying Files and Directories — `cp`

**Copy a file:**

**`cp notes.txt backup.txt` means it copies the contents of `notes.txt` into `backup.txt`. If `backup.txt` does not exist, it creates it. If it already exists, its contents are overwritten.**

```bash
cp notes.txt backup.txt
```

**Copy a file into a directory:**

**`cp notes.txt myFolder/` means it copies `notes.txt` into the `myFolder` directory.**

```bash
cp notes.txt myFolder/
```

**Copy a directory:**

**`cp -r myFolder backupFolder` means it copies the `myFolder` directory and all its contents into a new directory named `backupFolder`.**

```bash
cp -r myFolder backupFolder
```

**Here, `-r` means recursive, which allows the command to copy directories and their contents.**

## 4. Moving and Renaming — `mv`

**Move a file:**

**`mv notes.txt myFolder/` means it moves `notes.txt` into the `myFolder` directory. The file is moved from its original location.**

```bash
mv notes.txt myFolder/
```

**Rename a file:**

**`mv old.txt new.txt` means it renames `old.txt` to `new.txt` in the same directory.**

```bash
mv old.txt new.txt
```

**Rename a directory:**

**`mv oldFolder newFolder` means it renames the directory `oldFolder` to `newFolder`, provided the destination does not cause a naming conflict.**

```bash
mv oldFolder newFolder
```

## 5. Deleting Files and Directories — `rm`

**Delete a file:**

**`rm notes.txt` means it permanently removes `notes.txt` from the filesystem in the usual case. It may be difficult or impossible to recover.**

```bash
rm notes.txt
```

**Delete multiple files:**

**`rm file1.txt file2.txt` means it deletes both `file1.txt` and `file2.txt`.**

```bash
rm file1.txt file2.txt
```

**Delete a directory and its contents:**

**`rm -r myFolder` means it removes the `myFolder` directory along with its files and subdirectories. Use this command carefully.**

```bash
rm -r myFolder
```

**Here, `-r` means recursive, allowing the command to remove a directory and its contents.**

## 6. Deleting Empty Directories — `rmdir`

**Delete an empty directory:**

**`rmdir myFolder` means it deletes `myFolder` only if the directory is empty. If it contains files or subdirectories, the command fails.**

```bash
rmdir myFolder
```

## Quick Revision

| Command | Purpose                                      |
| ------- | -------------------------------------------- |
| `touch` | Create an empty file or update its timestamp |
| `mkdir` | Create a directory                           |
| `cp`    | Copy files and directories                   |
| `mv`    | Move or rename files and directories         |
| `rm`    | Remove files or directories using options    |
| `rmdir` | Remove an empty directory                    |

## Practice Exercise

1. Create a directory named `practice`.
2. Navigate into it using `cd practice`.
3. Create a file named `hello.txt`.
4. Copy it into `hello-copy.txt`.
5. Rename `hello-copy.txt` to `welcome.txt`.
6. Delete `hello.txt`.
7. Navigate to the parent directory and remove `practice` using `rmdir`, after confirming it is empty.
