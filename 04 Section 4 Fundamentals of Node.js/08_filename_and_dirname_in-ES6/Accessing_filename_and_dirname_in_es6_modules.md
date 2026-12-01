# Accessing `__filename` and `__dirname` in ES6 Modules (ESM)

## 1. What is `import.meta`?

`import.meta` is a special JavaScript meta-property that provides metadata about the current module.

It is **not** an `import` object with a `meta` property.

```js
console.log(import.meta);
```

### Important points

- `import.meta` is a special language-level meta-property.
- It is available inside ES Modules (ESM).
- It is not available in CommonJS modules.
- Its properties depend on the JavaScript runtime (Node.js or Browser).

---

## 2. Availability of `import.meta`

### CommonJS (CJS)

```js
console.log(import.meta); // ❌ Not available in CommonJS
```

CommonJS uses:

```js
console.log(__filename);
console.log(__dirname);
```

### ES Modules (ESM)

```js
console.log(import.meta); // ✅ Available
```

To use ES Modules in Node.js, we can:

1. Use the `.mjs` file extension.
2. Add `"type": "module"` to `package.json` and use `.js` files.

---

## 3. What does `import.meta` provide?

### In Browsers

```js
console.log(import.meta.url);
```

The browser provides:

- `import.meta.url` → URL of the current module.

Example:

```text
http://localhost:5500/app.js
```

Browsers do not provide Node.js-specific properties such as `import.meta.filename` or `import.meta.dirname`.

### In Modern Node.js

Node.js provides:

```js
console.log(import.meta.url);
console.log(import.meta.filename);
console.log(import.meta.dirname);
console.log(import.meta.resolve);
```

| Property                | Description                              |
| ----------------------- | ---------------------------------------- |
| `import.meta.url`       | URL of the current module                |
| `import.meta.filename`  | Absolute path of the current module file |
| `import.meta.dirname`   | Directory containing the current module  |
| `import.meta.resolve()` | Resolves a module specifier to a URL     |

> Note: `filename` and `dirname` are Node.js-specific additions. They are not standard browser properties.

---

## 4. Modern Replacement for `__filename` and `__dirname`

In ES Modules, Node.js provides `import.meta.filename` and `import.meta.dirname` as modern alternatives.

```js
const { filename, dirname } = import.meta;

console.log(filename);
console.log(dirname);
```

### Output example

```text
D:\NodeJS\app.js

D:\NodeJS
```

| CommonJS     | ES Modules             |
| ------------ | ---------------------- |
| `__filename` | `import.meta.filename` |
| `__dirname`  | `import.meta.dirname`  |

These provide the equivalent file and directory information in modern Node.js ESM.

---

## 5. Why Doesn't Node.js Reuse `__filename` and `__dirname`?

ES Modules use a different module system from CommonJS.

CommonJS provides module-specific variables such as:

- `require`
- `module`
- `exports`
- `__filename`
- `__dirname`

ES Modules use a different approach through `import` and `export` syntax and module metadata.

Node.js provides module information through `import.meta`, which keeps ESM consistent with the ES Module system.

---

## 6. Is `import.meta` an Object?

Yes, `import.meta` evaluates to an object.

```js
console.log(typeof import.meta); // "object"
```

We can also add custom properties in supported environments:

```js
import.meta.author = "Omkar";

console.log(import.meta.author);
```

Output:

```text
Omkar
```

However, `import.meta` should primarily be used for module metadata. Custom properties are generally unnecessary unless a specific use case requires them.

---

## 7. Why Not Use `process.cwd()`?

`process.cwd()` and `import.meta.dirname` return different information.

### `process.cwd()`

```js
console.log(process.cwd());
```

Returns the current working directory from which the Node.js process is running.

### `import.meta.dirname`

```js
console.log(import.meta.dirname);
```

Returns the directory in which the current module file is located.

### Difference

| Feature                              | `process.cwd()`           | `import.meta.dirname`   |
| ------------------------------------ | ------------------------- | ----------------------- |
| Based on                             | Current working directory | Current module location |
| Depends on where command is executed | Yes                       | No                      |
| Identifies module directory          | No                        | Yes                     |
| Equivalent to `__dirname`            | No                        | Yes                     |

**Important:** Use `import.meta.dirname` when you need the current module's directory, not `process.cwd()`.

---

## 8. Final Summary

- ES Modules do not have `__filename` and `__dirname` globals like CommonJS.
- `import.meta` is a special meta-property, not `import.meta = {}`.
- `import.meta` is available only in ES Modules.
- Node.js provides additional properties through `import.meta`.
- `import.meta.filename` gives the absolute filename.
- `import.meta.dirname` gives the directory of the current module.
- `import.meta.url` gives the module URL.
- `process.cwd()` gives the current working directory, not the module directory.

---

## 9. Recommended Template (Modern Node.js)

```js
const { filename, dirname } = import.meta;

console.log("Filename:", filename);
console.log("Directory:", dirname);
```

### Remember

`__filename` → `import.meta.filename`

`__dirname` → `import.meta.dirname`
