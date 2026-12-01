# Section 3 -- Basics of OS

## Lecture 12: Managing File Permissions

### 1. What are file permissions?

File permissions control what actions users can perform on files and
directories.

The three basic permissions are:

Permission Symbol Numeric value Meaning for a file

---

Read `r` 4 View file contents
Write `w` 2 Modify file contents
Execute `x` 1 Run the file as a program or script

Linux assigns permissions to three categories:

- **Owner (`u`)** -- the user who owns the file.
- **Group (`g`)** -- users belonging to the file's group.
- **Others (`o`)** -- all other users.
- **All (`a`)** -- owner, group and others together.

---

### 2. Checking permissions in Windows

To inspect a file's permissions using File Explorer:

1.  Create a file in VS Code.
2.  Open the file's location in File Explorer.
3.  Right-click the file and select **Properties**.
4.  Open the **Security** tab.
5.  Inspect the permissions listed for each user or group.

The permissions interface may show rights such as Read, Write and Read &
execute.

**Important:** Windows access rights are not identical to Linux
permission bits. Disabling execute permission does not universally
disable read permission; these rights are separate, although Windows
execution behavior can depend on the file type and other security rules.

---

### 3. Understanding Linux permissions with `ls -l`

Use:

```bash
ls -l
```

Example:

```text
drwxr-xr-x 2 omkar omkar 4096 Nov 13 07:08 12_file-permissions
-rw-r--r-- 1 omkar omkar  491 Nov 13 07:28 Notex.txt
-rw-r--r-- 1 omkar omkar   28 Nov 13 06:24 abc
-rw-r--r-- 1 omkar omkar   24 Nov 13 06:34 xyz
```

The output fields are:

1.  **File type and permissions** -- for example, `-rw-r--r--`.
2.  **Number of hard links** -- for a regular file, the number of hard
    links; for a directory, the link count.
3.  **Owner** -- for example, `omkar`.
4.  **Group** -- for example, `omkar`.
5.  **Size** -- size in bytes for a regular file. A directory's reported
    size is directory metadata, not the total size of its contents.
6.  **Modification date and time**.
7.  **File or directory name**.

#### The 10-character permission string

Example:

```text
-rwxr-xr--
```

- Character 1: file type.
  - `-` = regular file
  - `d` = directory
  - `l` = symbolic link
- Characters 2--4: owner permissions (`rwx`).
- Characters 5--7: group permissions (`r-x`).
- Characters 8--10: others permissions (`r--`).

For example, `-rw-r--r--` means:

- Owner: read and write.
- Group: read only.
- Others: read only.

---

### 4. Changing permissions with `chmod`

`chmod` changes file and directory permissions. It supports symbolic and
numeric methods.

#### A. Symbolic method

The main symbols are:

Symbol Meaning

---

`u` Owner
`g` Group
`o` Others
`a` All
`+` Add permission
`-` Remove permission
`=` Set exact permissions

Examples:

```bash
chmod u+x script.sh
chmod g-w file.txt
chmod o=rwx mydir
chmod a+r file.txt
chmod u=rw,go=r myfile
```

**Important distinction:**

```bash
chmod +w filename
```

Adds write permission to owner, group and others.

```bash
chmod u+w filename
```

Adds write permission only to the owner.

Other examples:

```bash
chmod g+w filename
chmod o+w filename
chmod a-w filename
```

#### B. Numeric (octal) method

Permission values:

- Read (`r`) = 4
- Write (`w`) = 2
- Execute (`x`) = 1
- No permission (`-`) = 0

Add the values for each category to get its digit.

    Number Permissions   Meaning

---

         0 `---`         No permission
         1 `--x`         Execute only
         2 `-w-`         Write only
         3 `-wx`         Write and execute
         4 `r--`         Read only
         5 `r-x`         Read and execute
         6 `rw-`         Read and write
         7 `rwx`         Read, write and execute

Examples:

```bash
chmod 755 filename
chmod 644 filename
chmod 600 filename
chmod 666 filename
```

Interpretation:

- `755` = owner `rwx`, group `r-x`, others `r-x`.
- `644` = owner `rw-`, group `r--`, others `r--`.
- `600` = owner `rw-`, group `---`, others `---`.
- `666` = owner, group and others all get `rw-`.

For example:

```bash
chmod 666 abc
```

Results in:

```text
-rw-rw-rw-
```

---

### 5. Checking numeric permissions with `stat`

To inspect permissions in symbolic and numeric form:

```bash
stat -c "%A %a %n" filename
```

Example output:

```text
-rw-r--r-- 644 abc
```

- `%A` = permissions in symbolic form.
- `%a` = permissions in octal form.
- `%n` = file name.

You can also run:

```bash
stat filename
```

for more detailed file statistics.

---

### 6. How Git handles file permissions

Git does not track every Linux permission (such as all read/write
permissions for owner, group and others). For regular files, it
primarily tracks the executable bit.

Common Git modes:

Git mode Meaning

---

`100644` Regular, non-executable file
`100755` Regular, executable file
`120000` Symbolic link
`160000` Submodule

Useful commands:

```bash
# Show file modes stored in Git's index
git ls-files --stage

# Show permission changes in the working tree
git diff --summary

# Show mode information in commit history
git log --stat --summary
```

To make a file executable and have Git track that change:

```bash
chmod +x script.sh
git add script.sh
git commit -m "Make script executable"
```

Alternatively, update the executable bit directly in Git's index:

```bash
git update-index --chmod=+x script.sh
git commit -m "Make script executable"
```

To remove the executable bit from Git's index:

```bash
git update-index --chmod=-x script.sh
```

---

### 7. Important practical notes

- Use `ls -l` to inspect permissions.
- Use `stat -c "%A %a %n" filename` to see symbolic and numeric
  permissions.
- Use `chmod` to change permissions.
- Be careful with broad permissions such as `chmod 777` or
  `chmod 666`; they may grant more access than necessary.
- A directory's permissions have different effects from a file's
  permissions:
  - Directory `r`: list its contents.
  - Directory `w`: create, delete or rename entries, subject to
    other rules.
  - Directory `x`: traverse/access entries when the path and other
    permissions allow it.
- In WSL, Windows-mounted files (such as files under `/mnt/c`) can
  have permission behavior that differs from files in the Linux
  filesystem. Avoid assuming Linux permission changes will behave
  identically on both.

---

### 8. Quick revision

1.  `r = 4`, `w = 2`, `x = 1`.
2.  Linux permission categories are owner, group and others.
3.  `ls -l` displays file type and permissions.
4.  `chmod` changes permissions.
5.  `stat` displays detailed file information.
6.  Git primarily tracks the executable bit for regular files.
7.  `git diff --summary` helps identify file mode changes.

**Lecture 12 complete -- Managing File Permissions.**
