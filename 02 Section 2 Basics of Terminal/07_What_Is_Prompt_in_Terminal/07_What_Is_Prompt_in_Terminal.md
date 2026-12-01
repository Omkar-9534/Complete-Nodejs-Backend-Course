# Lecture 7: What Is a Prompt in the Terminal?

## 1. What Is a Terminal Prompt?
A **terminal prompt** is the text displayed in the terminal that indicates it is ready to accept a command.

Example:
```bash
Omkar@DESKTOP-NM2Q3P8 MINGW64 ~
$
```

## 2. PS1 — Primary Prompt
- `PS1` defines the primary prompt displayed when the terminal is ready for a new command.
- We can temporarily change it using:

```bash
PS1="Omkar $ "
```

## 3. PS2 — Secondary Prompt
- `PS2` defines the secondary prompt displayed when the shell expects more input to complete a command.
- Its default value in Bash is usually `>`.
- We can temporarily change it using:

```bash
PS2="Continue > "
```

## 4. Temporary vs Permanent Changes
Changes made using `PS1` and `PS2` in the terminal usually last only for the current shell session.

In the next lecture, we will learn how to configure the prompt permanently for future terminal sessions.
