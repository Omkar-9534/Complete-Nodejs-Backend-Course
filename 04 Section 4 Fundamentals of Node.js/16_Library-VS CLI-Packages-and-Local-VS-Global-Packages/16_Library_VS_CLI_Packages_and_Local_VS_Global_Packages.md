# Lecture 16 – Library vs CLI Packages & Local vs Global Packages

## 1. Library Packages

A **library** is reusable code that we use inside our JavaScript application.

We import it and use its functions, methods, or features.

**Examples:**

- `axios` – Makes HTTP requests / API calls.
- `lodash` – Provides utility functions.
- `react` – Helps build user interfaces.

```js
import axios from "axios";

axios.get("https://api.example.com/users");
```

**Key Points:**

- Used inside JavaScript code.
- Imported using `import` or `require()`.
- Adds functionality to our application.
- Generally not executed directly from the terminal.

---

## 2. CLI Packages (Command-Line Packages)

A **CLI package** is a package that provides commands that we can execute directly from the terminal.

**Examples:**

- `vite` – Creates and manages development environments.
- `nodemon` – Automatically restarts the server when files change.
- `eslint` – Analyzes code for errors and coding issues.

```bash
npx vite
```

**Key Points:**

- Used through the terminal.
- Performs specific tasks using commands.
- Usually not imported into JavaScript files.
- Helps automate development tasks.

---

## 3. Library vs CLI Packages

| Feature | Library                      | CLI Package                     |
| ------- | ---------------------------- | ------------------------------- |
| Used in | JavaScript code              | Terminal                        |
| Purpose | Adds functionality to an app | Performs tasks through commands |
| Import  | Yes, generally               | Usually no                      |
| Example | Axios, React                 | Vite, ESLint                    |

---

## 4. Local Packages

A **local package** is installed inside a particular project and is available to that project.

### Install a package locally

```bash
npm install axios
```

### Where is it stored?

- Inside the project's `node_modules/` folder.
- Dependency information is recorded in `package.json`.
- Exact installed versions are recorded in `package-lock.json`.

**Key Points:**

- Belongs to a particular project.
- Different projects can use different package versions.
- Default installation method in npm.
- Recommended for libraries and project-specific development tools.

---

## 5. Global Packages

A **global package** is installed globally on the system, allowing its CLI commands to be used from different project directories.

### Install globally

```bash
npm install -g nodemon
```

Now we can use Nodemon from different directories:

```bash
nodemon app.js
```

**Key Points:**

- Installed globally on the system.
- Mainly used for CLI tools.
- Can be accessed from different project directories.
- May cause version conflicts if projects require different versions.

---

## 6. Local vs Global Packages

| Feature         | Local                     | Global               |
| --------------- | ------------------------- | -------------------- |
| Scope           | Specific project          | Entire system        |
| Install command | `npm install pkg`         | `npm install -g pkg` |
| Location        | Project's `node_modules`  | Global npm directory |
| Best for        | Libraries & project tools | CLI tools            |
| Version         | Project-specific          | Shared globally      |

---

## Quick Revision 🧠

- **Library** → Used inside JavaScript code.
- **CLI** → Used through terminal commands.
- **Local** → Installed for a particular project.
- **Global** → Installed system-wide.

### Important Concept

These are two different classifications:

- **Library vs CLI** → How we use a package.
- **Local vs Global** → Where a package is installed.

A CLI package can be installed locally or globally.

For example, `nodemon` can be installed locally in a project or globally on the system.
