# 🔐 Base64 Encoding in JavaScript and Node.js

## 🧠 1. What is Base64?

Base64 is an encoding technique that converts binary data (raw bytes) into a text-based representation using 64 characters.

It allows binary data, such as images, files, and buffers, to be safely transmitted through text-based systems.

**Common use cases:**

- 📧 Email attachments
- 🌐 JSON payloads and APIs
- 🖼️ HTML Data URLs
- 🔐 Authentication tokens
- HTTP headers

**Important:** Base64 is encoding, not encryption or compression.

## 🔢 2. Base64 Character Set

Base64 uses 64 characters:

| Characters | Index Range |
| ---------- | ----------- |
| A–Z        | 0–25        |
| a–z        | 26–51       |
| 0–9        | 52–61       |
| +          | 62          |
| /          | 63          |

- Each Base64 character represents 6 bits.
- 2⁶ = 64 possible values.
- The `=` character is used for padding and is not part of the 64-character alphabet.

## 📦 3. Why Do We Need Base64?

Raw binary data contains arbitrary byte values, such as `0x00` and `0xFF`.

However, text-based formats and communication channels are designed primarily to handle text.

Base64 converts binary bytes into printable ASCII characters so they can travel safely through these systems.

**Example:**

- Raw binary data → Buffer
- Base64 encoding → Text string
- Receiver → Base64 decoding → Original bytes

Base64 preserves the exact original bytes after decoding.

## ⚙️ 4. How Does Base64 Work?

Base64 processes binary data in groups of 3 bytes.

- 1 byte = 8 bits
- 3 bytes = 24 bits
- 24 bits ÷ 6 = 4 Base64 characters

**Example:**

The word `"Man"` contains 3 ASCII bytes.

```text
M = 01001101
a = 01100001
n = 01101110

Combined:
01001101 01100001 01101110

Split into 6-bit groups:

010011 = 19 → T
010110 = 22 → W
000101 = 5  → F
101110 = 46 → u

Final Base64 output: TWFu
```

## 📏 5. Base64 Padding

Base64 always processes 3-byte groups. If the input contains fewer than 3 bytes in the final group, padding is added using `=`.

| Input | Number of Bytes | Base64 Output | Padding |
| ----- | --------------: | ------------- | ------: |
| Man   |               3 | TWFu          |       0 |
| Ma    |               2 | TWE=          |       1 |
| M     |               1 | TQ==          |       2 |

**Remember:**

- 3 bytes → No padding.
- 2 bytes → One `=`.
- 1 byte → Two `=`.

Padding ensures that the encoded output length is a multiple of 4.

## 🌐 6. Base64 in JavaScript (Browser)

JavaScript provides two built-in functions:

| Function | Purpose                                      |
| -------- | -------------------------------------------- |
| `btoa()` | Converts a binary string into Base64         |
| `atob()` | Decodes a Base64 string into a binary string |

**Example:**

```javascript
const encoded = btoa("ABC");
console.log(encoded); // QUJD

const decoded = atob(encoded);
console.log(decoded); // ABC
```

**Limitation:**

`btoa()` and `atob()` operate on binary strings, not arbitrary Unicode text or raw `ArrayBuffer` objects directly.

For Unicode text, convert it to UTF-8 bytes first.

## 🟢 7. Base64 Encoding in Node.js

Node.js provides built-in Base64 support through the Buffer class.

**Example:**

```javascript
import { Buffer } from "node:buffer";

const buffer = Buffer.from("ABC");

const encoded = buffer.toString("base64");
console.log(encoded); // QUJD

const decoded = Buffer.from(encoded, "base64");
console.log(decoded.toString()); // ABC
```

**Important Buffer methods:**

```javascript
buffer.toString("base64"); // Encode
Buffer.from(encoded, "base64"); // Decode
```

Unlike browser `btoa()` and `atob()`, Node.js Buffer works directly with binary data.

## 📐 8. Base64 Output Length

For an input containing `n` bytes:

**With padding:**

```javascript
4 * Math.ceil(n / 3);
```

**Without padding (Base64URL):**

```javascript
Math.ceil((n * 8) / 6);
```

Example:

```javascript
const byteCount = 6;

const outputLength = 4 * Math.ceil(byteCount / 3);

console.log(outputLength); // 8
```

## 🔄 9. Base64 vs Encryption vs Compression

| Feature     | Base64         | Encryption                     | Compression       |
| ----------- | -------------- | ------------------------------ | ----------------- |
| Purpose     | Encoding       | Protecting data                | Reducing size     |
| Secret key  | No             | Usually required               | No                |
| Security    | No secrecy     | Yes, when properly implemented | No                |
| Output size | Increases ~33% | Depends on algorithm           | Usually decreases |

**Important:** Base64 is not encryption. Anyone can decode a Base64 string without a secret key.

Never use Base64 alone to protect passwords, authentication tokens, or sensitive information.

## 🔗 10. Base64URL Encoding

Standard Base64 uses `+` and `/`, which can cause problems in URLs.

Base64URL solves this by replacing:

| Standard Base64 | Base64URL       |
| --------------- | --------------- |
| `+`             | `-`             |
| `/`             | `_`             |
| `=`             | Usually omitted |

**Node.js example:**

```javascript
import { Buffer } from "node:buffer";

const bytes = Buffer.from([0xfb, 0xff, 0xfe]);

console.log(bytes.toString("base64"));
// +//+

console.log(bytes.toString("base64url"));
// -__-
```

**Where is Base64URL used?**

- JWT (JSON Web Tokens)
- OAuth tokens
- Password-reset tokens
- URL-safe identifiers

Base64URL makes encoded data safer to place inside URLs and cookies.

## ⚠️ 11. Common Mistakes to Avoid

1. Treating Base64 as encryption.
   - Anyone can decode Base64 without a key.
   - Use proper encryption and HTTPS when confidentiality is required.

2. Using standard Base64 directly in URL query parameters.
   - `+` can be interpreted as a space in form-style URL encoding.
   - Use Base64URL or properly URL-encode the value.

3. Assuming Base64 reduces file size.
   - Base64 increases encoded data size by approximately 33%.

4. Assuming `btoa()` supports every Unicode character.
   - It expects a binary string with character values in the byte range.

## 🧪 12. Practice: Predict Base64 Output Length

Write a function that calculates the Base64 output length.

```javascript
function base64Length(byteCount, withPadding = true) {
  if (withPadding) {
    return 4 * Math.ceil(byteCount / 3);
  }

  return Math.ceil((byteCount * 8) / 6);
}

console.log(base64Length(6)); // 8
console.log(base64Length(6, false)); // 8
console.log(base64Length(4)); // 8
console.log(base64Length(4, false)); // 6
```

## 📝 13. Quick Recap

- Base64 converts binary data into text representation.
- It uses 64 characters.
- Each character represents 6 bits.
- Every 3 bytes produce 4 Base64 characters.
- `=` is used for padding.
- Base64 increases data size by approximately 33%.
- Base64 is encoding, not encryption or compression.
- Node.js Buffer supports Base64 encoding and decoding.
- Base64URL replaces `+` with `-` and `/` with `_`, usually removing padding.

---

**🎯 Final Takeaway:**

Base64 makes binary data safe to transmit through text-based systems while preserving the original bytes. It is widely used in APIs, emails, HTML Data URLs, and authentication tokens.
