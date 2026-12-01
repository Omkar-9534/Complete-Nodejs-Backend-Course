# Lecture 7: CLI vs. GUI

CLI (Command-Line Interface) and GUI (Graphical User Interface) are two different ways of interacting with a computer or software.

## 1. What Is CLI?

**CLI (Command-Line Interface)** is a text-based interface that allows users to interact with a computer by typing commands.

### How It Works

- Users type commands into a terminal or command-line application.
- The system interprets and executes the commands.
- The result is displayed as text.

### Examples

- Windows Command Prompt (CMD)
- PowerShell
- macOS Terminal
- Linux Terminal

### Example Command

```bash
node --version
```

This command displays the installed Node.js version.

## 2. What Is GUI?

**GUI (Graphical User Interface)** is a visual interface that allows users to interact with a computer through graphical elements such as windows, icons, buttons, and menus.

### How It Works

- Users interact with graphical elements.
- They perform actions using a mouse, touchpad, keyboard, or touchscreen.
- The system performs the requested task and displays the result visually.

### Examples

- Windows desktop
- macOS desktop
- Ubuntu Desktop

## 3. Difference Between CLI and GUI

| Feature        | CLI                                       | GUI                                                        |
| -------------- | ----------------------------------------- | ---------------------------------------------------------- |
| Full form      | Command-Line Interface                    | Graphical User Interface                                   |
| Interaction    | Typing commands                           | Using graphical elements                                   |
| Input          | Primarily text commands                   | Mouse, touch, keyboard, and visual controls                |
| Output         | Primarily text                            | Visual elements and text                                   |
| Learning curve | Requires knowledge of commands            | Often easier for beginners                                 |
| Automation     | Easy to automate with scripts             | Automation is possible but often requires additional tools |
| Resource usage | Often lower for simple command-line tasks | Often higher due to graphical elements                     |
| Example        | PowerShell                                | Windows desktop                                            |

## 4. Why Is CLI Important for Node.js?

As a backend developer, you will frequently use the CLI to:

- Check the Node.js and npm versions.
- Run JavaScript files using Node.js.
- Install packages using npm.
- Create and navigate project directories.
- Start development servers.
- Run tests and build applications.
- Use Git commands to manage your code.

### Useful Commands

```bash
node --version
npm --version
node app.js
npm install
```

- `node --version` — displays the Node.js version.
- `npm --version` — displays the npm version.
- `node app.js` — executes the `app.js` file using Node.js.
- `npm install` — installs project dependencies listed in `package.json`, when present.

## 5. Summary

- **CLI:** Interact with a computer by entering text commands.
- **GUI:** Interact with a computer through graphical elements.
- CLI is especially useful for development, automation, and server management.
- GUI is convenient for visual tasks and everyday computer usage.
- Developers commonly use both interfaces.

### Key Takeaway

**GUI helps you interact visually; CLI lets you control your system through commands. Both are useful tools for a developer.**
