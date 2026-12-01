# Lecture 3: Navigating the File System (`cd`)

## 1. What is `cd`?

`cd` stands for **Change Directory**. It is used to navigate between folders in the terminal.

```bash
cd folder_name
```

## 2. Move into a Folder

Use `cd` followed by the folder name to enter a directory.

```bash
cd Documents
```

## 3. Move to the Parent Directory

Use `cd ..` to move one level up from the current directory.

```bash
cd ..
```

To move up two levels:

```bash
cd ../..
```

## 4. Use Tab Autocomplete

Press the `Tab` key while typing a folder name to autocomplete it.

Example:

```bash
cd Doc<Tab>
```

If a matching folder exists, Git Bash can complete its name. If multiple folders match, press `Tab` again to see the available options.

## 5. Go to the Home Directory

Use `cd ~` to navigate to your user's home directory.

```bash
cd ~
```

In Git Bash, this is usually the home directory associated with your Windows user account.

## 6. Go to the Root Directory

Use `cd /` to navigate to the root of the Git Bash filesystem.

```bash
cd /
```

In Git Bash on Windows, `/` represents the root of the Git Bash environment, not necessarily the root of your Windows `C:` drive.

## 7. Go to a Specific Directory

Use an absolute path to navigate directly to a directory.

```bash
cd "/d/Anurag Web Dev"
```

Quotes are useful when a path contains spaces.

## 8. Check Your Current Location

Use `pwd` to display your current working directory.

```bash
pwd
```

## Quick Revision

| Command          | Purpose                                  |
|------------------|------------------------------------------|
| `cd folder_name` | Enter a folder                           |
| `cd ..`          | Move one level up                        |
| `cd ../..`       | Move up two levels                       |
| `cd ~`           | Go to the home directory                 |
| `cd /`           | Go to the Git Bash root directory        |
| `cd -`           | Return to the previous working directory |
| `cd "path"`      | Navigate to a path containing spaces     |
| `pwd`            | Display the current directory            |
| `cd Doc<Tab>`    | Autocomplete a folder name               |

## Key Takeaway

The `cd` command helps you navigate the file system. Use `pwd` to check where you are and `Tab` to autocomplete folder names.