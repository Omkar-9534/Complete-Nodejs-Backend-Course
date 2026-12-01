# Deep Dive into package.json

## 1. What is package.json?

`package.json` is the **manifest file** of a Node.js project. It stores important information about the project, such as:

- Project metadata (name, version, description)
- Dependencies and devDependencies
- Scripts
- Entry points
- Package configuration

It helps npm manage the project, its dependencies, scripts, and lifecycle.

---

## 2. Creating package.json

### Interactive initialization

```bash
npm init
```

- Asks questions about the project.
- Creates `package.json` based on your answers.

### Default initialization

```bash
npm init -y
```

- Creates `package.json` with default values.
- Skips interactive questions.

---

## 3. Important Fields

| Field             | Purpose                                  |
| ----------------- | ---------------------------------------- |
| `name`            | Package name                             |
| `version`         | Current package version                  |
| `description`     | Short description of the project         |
| `main`            | Package entry point                      |
| `scripts`         | Custom npm commands                      |
| `keywords`        | Search keywords for npm                  |
| `author`          | Package author                           |
| `license`         | License type                             |
| `dependencies`    | Packages required to run the application |
| `devDependencies` | Packages required during development     |

### Example

```json
{
  "name": "my-node-app",
  "version": "1.0.0",
  "description": "My Node.js application",
  "main": "server.js",
  "scripts": {
    "start": "node server.js",
    "dev": "nodemon server.js"
  },
  "author": "Omkar",
  "license": "ISC"
}
```

---

## 4. npm Scripts

The `scripts` field allows us to create custom commands.

```json
{
  "scripts": {
    "start": "node app.js",
    "dev": "nodemon app.js",
    "test": "jest",
    "build": "vite build"
  }
}
```

Execute scripts using:

```bash
npm run dev
npm run test
npm run build
```

For the special `start`, `test`, `stop`, `restart`, and other supported lifecycle scripts, npm allows commands such as:

```bash
npm start
npm test
```

---

## 5. dependencies

`dependencies` contains packages required by the application to run.

Install a package:

```bash
npm install express
```

Example:

```json
{
  "dependencies": {
    "express": "^5.0.0"
  }
}
```

Examples: Express, Mongoose, Axios.

---

## 6. devDependencies

`devDependencies` contains packages needed for development, testing, or building the project but not normally needed at runtime.

Install using:

```bash
npm install -D nodemon
```

or

```bash
npm install --save-dev nodemon
```

Examples:

- Nodemon
- ESLint
- Prettier
- Jest
- Babel
- Webpack

---

## 7. Semantic Versioning (SemVer)

Package versions follow:

`MAJOR.MINOR.PATCH`

Example: `1.2.3`

| Version | Meaning                          |
| ------- | -------------------------------- |
| MAJOR   | Breaking/incompatible changes    |
| MINOR   | New backward-compatible features |
| PATCH   | Backward-compatible bug fixes    |

Example:

`1.2.3 → 2.0.0` = Breaking changes

`1.2.3 → 1.3.0` = New features

`1.2.3 → 1.2.4` = Bug fixes

---

## 8. Dependency Version Symbols

| Symbol | Meaning                                                      | Example  |
| ------ | ------------------------------------------------------------ | -------- |
| `^`    | Allows compatible updates without changing the major version | `^1.2.3` |
| `~`    | Allows patch updates within the same minor version           | `~1.2.3` |
| `*`    | Allows any version                                           | `*`      |

### Examples

- `^1.2.3` → `>=1.2.3` and `<2.0.0`
- `~1.2.3` → `>=1.2.3` and `<1.3.0`
- `1.2.3` → Exact version

> Version ranges determine which versions are allowed. The actual installed version is resolved and recorded in `package-lock.json`.

---

## 9. package-lock.json

`package-lock.json` is automatically generated and maintained by npm.

It stores:

- Exact installed package versions
- Dependency tree
- Transitive dependencies
- Dependency resolution information

### Benefits

- Reproducible installations
- Consistent dependencies across machines
- Prevents unexpected dependency changes
- Helps avoid the "works on my machine" problem

Use:

```bash
npm install
```

For clean, lockfile-based installations, especially in CI/CD:

```bash
npm ci
```

---

## 10. main – Entry Point

The `main` field specifies the entry file of a package.

```json
{
  "main": "server.js"
}
```

When running:

```bash
node .
```

Node.js generally resolves the directory to its entry file using `package.json`'s `main` field (or applicable default resolution rules).

If no `main` field is provided, Node.js generally falls back to `index.js` for directory entry resolution.

> `main` is primarily a package entry-point field. It does not control every Node.js application startup scenario.

---

## 11. How npm Scripts Work

Example:

```json
{
  "scripts": {
    "start": "node app.js",
    "dev": "nodemon app.js"
  }
}
```

When we run:

```bash
npm run start
```

The process is:

1. npm reads `package.json`.
2. npm finds the `start` script.
3. npm executes `node app.js`.
4. Node.js runs the application.

### Responsibility

- **npm** → Manages packages and runs scripts.
- **Node.js** → Executes JavaScript code.
- **Nodemon** → Monitors files and restarts the application during development.

---

## 12. Production vs Development Installation

Install production dependencies:

```bash
npm install --omit=dev
```

This skips packages listed in `devDependencies`.

Use this when installing packages for a production environment where development tools aren't required.

---

## 13. .gitignore

`.gitignore` is a file used by Git to specify which files and folders should not be tracked or committed to the repository.

In Node.js projects, we generally ignore the `node_modules` folder because it contains installed packages and can be recreated using `package.json` and `package-lock.json`.

### Example `.gitignore`

```gitignore
node_modules/
.env
```

- `node_modules/` → Prevents installed packages from being committed to Git.
- `.env` → Prevents sensitive environment variables, such as passwords, API keys, and database credentials, from being committed.

### Why ignore node_modules?

- It can contain thousands of files and consume significant disk space.
- Dependencies can be reinstalled using `npm install`.
- `package.json` defines dependencies.
- `package-lock.json` records the resolved dependency versions.

### Important

`.gitignore` only prevents Git from tracking files that are not already tracked. If `node_modules` has already been committed, adding it to `.gitignore` alone will not remove it from Git tracking.

---

## Quick Revision

- `package.json` → Project manifest.
- `npm init` → Interactive setup.
- `npm init -y` → Default setup.
- `dependencies` → Required at runtime.
- `devDependencies` → Development and build tools.
- `scripts` → Custom npm commands.
- `main` → Package entry point.
- `package-lock.json` → Locks dependency resolution.
- `SemVer` → MAJOR.MINOR.PATCH.
- `^` → Compatible updates within allowed major version.
- `~` → Patch updates within allowed minor version.
- `npm ci` → Clean installation from lockfile.
- `npm install --omit=dev` → Install without devDependencies.

---

**Lecture:** Section 4 – Fundamentals of Node.js  
**Lecture No.:** 14 – Understanding package.json File in Depth
