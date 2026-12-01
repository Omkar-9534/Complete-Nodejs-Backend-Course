# Publishing a Package on NPM

## 1. What is NPM Publishing?

NPM publishing is the process of uploading our own Node.js package to the NPM registry so that other developers can install and use it.

Official website: https://www.npmjs.com/

## 2. Steps to Publish a Package

1. Create a project folder.
2. Initialize the project using `npm init`.
3. Write the package code.
4. Configure `package.json`.
5. Add the correct entry points and exports.
6. Create a unique package name.
7. Log in to NPM.
8. Publish the package.

## 3. Important Commands

```bash
# Initialize package
npm init

# Login to NPM
npm login

# Check logged-in user
npm whoami

# Publish package
npm publish

# Install your published package
npm install package-name
```

## 4. Important package.json Fields

- `name`: Unique package name on NPM.
- `version`: Current package version.
- `main`: CommonJS entry point (legacy field).
- `module`: Commonly used bundler convention for ESM entry point.
- `exports`: Defines which files are accessible to package consumers and supports conditional exports.
- `type`: Defines how `.js` files are interpreted.

Example:

```json
{
  "name": "your-package-name",
  "version": "1.0.0",
  "main": "./index.cjs",
  "exports": {
    "require": "./index.cjs",
    "import": "./index.mjs"
  }
}
```

## 5. Important Points

- Package names must be unique on NPM.
- A package must have a valid `package.json`.
- You need an NPM account to publish packages.
- Publishing requires appropriate authentication and permissions.
- NPM packages can be installed using `npm install`.
- To publish an update, increase the package version before publishing again.
- Use `.npmignore` or the `files` field to control which files are included in your package.

## 6. Version Management

NPM follows Semantic Versioning (SemVer):

- `MAJOR`: Breaking changes.
- `MINOR`: New backward-compatible features.
- `PATCH`: Backward-compatible bug fixes.

Example:

```bash
npm version patch
npm version minor
npm version major
```

## 7. What I Practically Learned

- Created my own NPM package.
- Configured CommonJS and ES Module entry points.
- Used conditional exports in `package.json`.
- Published my package to NPM.
- Installed the published package in another project.
- Tested whether the package worked correctly.

## Summary

NPM publishing allows developers to share reusable Node.js code with other developers through the NPM registry.

**My takeaway:** I can now create, publish, install, and use my own NPM package.
