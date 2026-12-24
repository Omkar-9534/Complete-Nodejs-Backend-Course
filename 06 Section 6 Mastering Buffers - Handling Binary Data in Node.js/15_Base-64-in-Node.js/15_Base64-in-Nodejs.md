# 🔐 Base64 Encoding in Node.js

## 1. What is Base64?

Base64 is an encoding technique used to convert binary data (such as images, PDFs, audio, and files) into a text-based format.

It is especially useful when data needs to be transmitted or stored in systems that support text-based formats.

### 📦 Base64 Characteristics

- Uses 64 characters:
  - `A–Z`
  - `a–z`
  - `0–9`
  - `+` and `/`
- Uses `=` for padding when required.
- Increases the encoded size by approximately 33% (1.33x).
- Converts binary data into ASCII-compatible text.

### 🧬 Why Do We Need Base64?

Many systems and communication formats are designed to handle text rather than arbitrary binary data.

Base64 makes it possible to represent binary data as text.

**Common use cases:**

- Embedding images in HTML and CSS.
- Sending binary data through JSON APIs.
- Email attachments.
- Encoding authentication credentials.
- JWT tokens and URL-safe data.

---

## 2. Base64 Encoding and Decoding in Node.js

Node.js provides built-in Base64 support through the `Buffer` class.

### 🔡 Encoding: Text to Base64

Use `.toString("base64")` to convert a Buffer into a Base64 string.

```js
console.log(Buffer.from("Man").toString("base64"));

// Output: TWFu
```

### 🔓 Decoding: Base64 to Text

Use `"base64"` as the second argument of `Buffer.from()` to decode a Base64 string.

```js
console.log(Buffer.from("TWFu", "base64").toString());

// Output: Man
```

### 📌 Important Methods

| Operation       | Syntax                                       |
| --------------- | -------------------------------------------- |
| Encode          | `Buffer.from(data).toString("base64")`       |
| Decode          | `Buffer.from(b64, "base64").toString()`      |
| Encode URL-safe | `Buffer.from(data).toString("base64url")`    |
| Decode URL-safe | `Buffer.from(token, "base64url").toString()` |

### ⚠️ Important: Node.js Base64 Decoder

Node.js Base64 decoding is forgiving.

- Padding (`=`) can be omitted.
- Whitespace is ignored.
- Some non-Base64 characters may be tolerated.

For example:

```js
console.log(Buffer.from("aGk", "base64").toString());

// Output: hi
```

If strict Base64 validation is required, validate the input separately before decoding.

---

## 3. Base64url – URL-Safe Base64

Base64url is a URL-safe variation of standard Base64.

It modifies the standard Base64 characters to avoid characters that can have special meanings in URLs.

### 🔄 Base64 vs Base64url

| Base64      | Base64url       |
| ----------- | --------------- |
| `+`         | `-`             |
| `/`         | `_`             |
| `=` padding | Usually omitted |

### Example

```js
const data = "Hello World!";

const token = Buffer.from(data).toString("base64url");

console.log(token);

console.log(Buffer.from(token, "base64url").toString());

// Output: Hello World!
```

### 📌 Where is Base64url Used?

- JWT (JSON Web Tokens).
- URL parameters.
- Web APIs.
- URL-safe encoded data.

### 🔐 JSON Token Example

```js
const token = Buffer.from(JSON.stringify({ id: 42 })).toString("base64url");

console.log(token);

// Decode
const decoded = Buffer.from(token, "base64url").toString();

console.log(decoded);

// Output: {"id":42}
```

**Note:** Base64url encoding does not encrypt or secure the data. Anyone can decode it.

---

## 4. Converting Binary Files into Base64 Safely

When working with binary files such as images and PDFs, always read the file as a raw Buffer.

Do not specify `"utf8"` while reading binary files because this can corrupt binary data.

### 📁 Example: Image to Base64

```js
import fs from "node:fs/promises";

// Read image as raw binary data (Buffer)
const rawBytes = await fs.readFile("photo.png");

// Convert Buffer into Base64 string
const b64 = rawBytes.toString("base64");

console.log(b64);
```

### 📁 Example: Base64 Back to Image

```js
import fs from "node:fs/promises";

const rawBytes = await fs.readFile("photo.png");

const b64 = rawBytes.toString("base64");

// Decode Base64 back into Buffer
const decodedBuffer = Buffer.from(b64, "base64");

// Write the original binary data
await fs.writeFile("copy.png", decodedBuffer);
```

**Important:**

- `fs.readFile("photo.png")` returns a Buffer by default.
- `fs.readFile("photo.png", "utf8")` returns decoded text and can corrupt arbitrary binary data.
- Base64 encoding and decoding preserve the original bytes when used correctly.

---

## 5. Why Buffer is Better Than btoa() for Unicode Text

Node.js provides `Buffer` for encoding binary data and text.

The browser's `btoa()` function has limitations when handling Unicode characters.

### 🔍 Using Buffer

```js
console.log(Buffer.from("₹").toString("base64"));

// Output: 4oK5

console.log(Buffer.from("é").toString("base64"));

// Output: w6k=
```

Buffer correctly encodes the UTF-8 bytes of these characters.

### ⚠️ Using btoa()

```js
console.log(btoa("é"));

// Output: 6Q==
```

This does not represent the UTF-8 encoding of `é`.

```js
console.log(btoa("₹"));

// Throws InvalidCharacterError
```

### 📌 Why Does This Happen?

- `Buffer` encodes strings using UTF-8 by default.
- `btoa()` treats each character as a single byte (Latin-1 range).
- `btoa()` cannot directly handle characters outside the U+00FF range.

💡 **Conclusion:** In Node.js, prefer `Buffer` for Base64 encoding and decoding, especially when working with Unicode text.

---

## 6. Browser Workaround for Unicode Base64

In browsers, `TextEncoder` can convert Unicode text into UTF-8 bytes before encoding.

```js
const text = "₹";

// Convert text into UTF-8 bytes
const bytes = new TextEncoder().encode(text);

// Convert bytes into a binary string
const binaryString = String.fromCharCode(...bytes);

// Encode binary string into Base64
const encoded = btoa(binaryString);

console.log(encoded);

// Output: 4oK5
```

---

## 7. Base64 Data URLs

A Data URL allows small files, such as icons and images, to be embedded directly into HTML or CSS.

### Example

```js
const dataUrl = "data:image/png;base64," + b64;

console.log(dataUrl);
```

You can use this directly in HTML:

```html
<img src="data:image/png;base64,..." alt="Image" />
```

### 📌 Advantages

- Avoids an additional HTTP request for small embedded assets.
- Useful for tiny icons and images.
- Convenient for embedding small binary resources.

### ⚠️ Disadvantages

- Increases the data size by approximately 33%.
- Large Base64 strings increase HTML or CSS size.
- Embedded resources cannot be independently cached like external files.
- Can increase memory usage.

---

## 8. When Should You Use Base64?

### ✅ Good Use Cases

- Tiny inline icons.
- Small images embedded in HTML or CSS.
- Basic Authentication credentials.
- PEM-encoded keys.
- JWT token representation.

### ❌ Bad Use Cases

- Large images stored directly in databases.
- Large files embedded in HTML.
- Large binary files transmitted unnecessarily as Base64.

### 💡 Best Practice

For large files:

1. Store the original binary file in file storage or object storage.
2. Generate a URL for the file.
3. Store the URL in the database.
4. Access the file using that URL.

This approach avoids unnecessary Base64 size overhead and allows independent caching.

**Security Note:** Basic Authentication credentials encoded in Base64 are not encrypted. Always use HTTPS.

---

## 9. Terminal Commands

### 🔡 Encode an Image into Base64

```bash
base64 image.png
```

### 🌐 Generate a Data URL

```bash
echo "data:image/png;base64,$(base64 -w 0 image.png)"
```

`-w 0` prevents line wrapping on GNU/Linux systems.

---

## 10. Common Mistakes to Avoid

### ❌ Mistake 1: Encoding Instead of Decoding

Incorrect:

```js
Buffer.from("YWJj").toString("base64");
```

This encodes the existing text again instead of decoding it.

Correct:

```js
Buffer.from("YWJj", "base64").toString();

// Output: abc
```

### ❌ Mistake 2: Using btoa() for Unicode Text in Node.js

`btoa()` cannot correctly handle arbitrary Unicode text.

Prefer:

```js
Buffer.from("Hello ₹").toString("base64");
```

### ❌ Mistake 3: Reading Binary Files as UTF-8

Incorrect:

```js
const data = await fs.readFile("photo.png", "utf8");
```

Correct:

```js
const data = await fs.readFile("photo.png");
```

Always preserve the original binary bytes before Base64 encoding.

---

## 11. Practice: Encode and Decode a JSON Token

Create two functions:

- `encodeToken(obj)` – Converts a JavaScript object into a Base64url token.
- `decodeToken(token)` – Converts the token back into a JavaScript object.

### Solution

```js
function encodeToken(obj) {
  return Buffer.from(JSON.stringify(obj)).toString("base64url");
}

function decodeToken(token) {
  const decoded = Buffer.from(token, "base64url").toString();

  return JSON.parse(decoded);
}

const user = { id: 42, name: "Omkar" };

const token = encodeToken(user);

console.log(token);

const decodedUser = decodeToken(token);

console.log(decodedUser);
```

**Expected decoded output:**

```js
{ id: 42, name: "Omkar" }
```

---

## 12. Quick Knowledge Check

**Question:** Meera receives the Base64 string `"SGVsbG8="` from an API and wants to get `"Hello"` back in Node.js. Which expression works?

A. `Buffer.from("SGVsbG8=").toString("base64")`

B. `Buffer.from("SGVsbG8=", "hex").toString()`

C. `Buffer.from("SGVsbG8=", "base64").toString()`

**Correct Answer: C**

```js
Buffer.from("SGVsbG8=", "base64").toString();

// Output: Hello
```

---

## 13. Final Recap

1. Base64 converts binary data into a text-based representation.
2. Base64 uses 64 characters and optional `=` padding.
3. Base64 increases the encoded size by approximately 33%.
4. Use `Buffer.from(data).toString("base64")` to encode.
5. Use `Buffer.from(b64, "base64")` to decode.
6. Use `"base64url"` for URL-safe Base64 encoding and decoding.
7. Always read binary files as raw Buffers before encoding.
8. Buffer handles UTF-8 Unicode text correctly, unlike direct `btoa()` usage.
9. Avoid storing large files as Base64 in databases or HTML.
10. Base64 is encoding, NOT encryption.

---

## 🎯 Section 6 Completed!

**Section:** Mastering Buffers – Handling Binary Data in Node.js

**Final Lecture:** Lecture 15 – Base64 in Node.js

With this lecture, Section 6 is officially complete!

Topics covered throughout this section:

- ArrayBuffer
- Typed Arrays
- Node.js Buffer
- Buffer allocation
- Buffer pooling
- Buffer methods and properties
- Practical use cases of Buffers
- Buffer limitations
- Base64 encoding and decoding

🚀 Keep learning, keep experimenting, and keep building!
