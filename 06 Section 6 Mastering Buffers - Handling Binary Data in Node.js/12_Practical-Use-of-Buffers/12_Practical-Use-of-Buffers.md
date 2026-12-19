# 📦 Practical Use of Buffers in Node.js

## 1. Introduction

Buffers are used in Node.js to handle binary data efficiently.

They are especially useful when working with:

- Images
- Audio and video files
- PDFs and ZIP files
- Network communication
- File uploads and downloads

A Buffer represents raw binary data as a sequence of bytes.

---

## 2. Reading Files Using Buffers

When we read a file using `fs.readFile()` without specifying an encoding, Node.js returns the file data as a Buffer.

```js
import fs from "node:fs/promises";

// Read file as a Buffer
const data = await fs.readFile("file.txt");

console.log(data); // Buffer containing file data
console.log(data.toString()); // Actual text content
```

**Important:**

- Without an encoding, `fs.readFile()` returns a Buffer.
- With `"utf8"` encoding, it returns a string.
- For binary files such as images and PDFs, keep the data as a Buffer.

---

## 3. Why Does Calling toString() on an Image Buffer Corrupt It?

Images, PDFs, and ZIP files contain binary data, not ordinary text.

When we convert binary data into a UTF-8 string, invalid byte sequences may be replaced with the Unicode replacement character (`U+FFFD`).

### Example

```js
const fakePng = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

const asText = fakePng.toString("utf8");

// Convert the string back into a Buffer
const convertedBuffer = Buffer.from(asText);

console.log(convertedBuffer.equals(fakePng)); // false
```

**Why does this happen?**

The byte `0x89` is not a valid standalone UTF-8 byte. During decoding, it is replaced with a replacement character.

When converted back into a Buffer, the original binary data cannot be recovered.

**Remember:**

Never convert image, PDF, or other binary file Buffers into strings when you need to preserve their original data.

Use the Buffer directly with `fs.writeFile()`.

---

## 4. Receiving Data from Client (Frontend to Backend)

When a client sends data to a Node.js HTTP server, the server receives the request body through a stream.

Each `data` event provides a chunk of data as a Buffer.

We can collect these chunks inside an array and combine them using `Buffer.concat()`.

### Example

```js
import http from "node:http";

const server = http.createServer((req, res) => {
  const chunks = [];

  // Receive incoming data chunks
  req.on("data", (chunk) => {
    chunks.push(chunk);
  });

  // Execute after receiving the complete request body
  req.on("end", () => {
    const fullData = Buffer.concat(chunks);

    // Convert to text only after collecting all chunks
    console.log(fullData.toString());

    res.end("Data received successfully!");
  });
});

server.listen(3000);
```

### Important Events

| Event   | Purpose                                           |
| ------- | ------------------------------------------------- |
| `data`  | Receives incoming data chunks                     |
| `end`   | Indicates that all request data has been received |
| `error` | Handles stream errors                             |

**Important:** This pattern works for both text and binary request bodies. Decode the combined Buffer only when you actually need text.

---

## 5. Why Should We Use Buffer.concat() Instead of String Concatenation?

Consider a multi-byte UTF-8 character such as the Indian Rupee symbol (`₹`).

Its UTF-8 representation uses three bytes:

```text
E2 82 B9
```

Suppose the character is split across two incoming chunks.

### Incorrect Approach

```js
const full = Buffer.from("₹ hi");

const c1 = full.subarray(0, 2);
const c2 = full.subarray(2);

// Incorrect: Each chunk is decoded separately
console.log(c1.toString() + c2.toString());
```

This can produce replacement characters (`U+FFFD`) because each chunk is decoded before the complete character is available.

### Correct Approach

```js
const full = Buffer.from("₹ hi");

const c1 = full.subarray(0, 2);
const c2 = full.subarray(2);

// Combine the original bytes first
const combined = Buffer.concat([c1, c2]);

// Decode only after combining
console.log(combined.toString()); // ₹ hi
```

**Key takeaway:**

Collect Buffer chunks → `Buffer.concat()` → `toString()` (only when text is required).

---

## 6. Practical: Transferring an Image from Client to Server

In this practical, we read an image using Node.js, send it to an HTTP server using `fetch()`, receive it as Buffer chunks, and save it as a new image.

### Client.js

```js
import fs from "node:fs/promises";

// Read the original image as a Buffer
const imagePath =
  "C:\\Users\\Omkar\\Downloads\\WhatsApp Image 2026-12-01 at 5.59.40 PM.jpeg";

const omkarImg = await fs.readFile(imagePath);

// Check original image information
console.log("Original image size:", omkarImg.length);
console.log("Original first 10 bytes:", omkarImg.subarray(0, 10));

// Send image data to the server
const res = await fetch("http://localhost:3000/", {
  method: "POST",
  body: omkarImg,
});

// Read server response
const data = await res.text();

console.log("Server response:", data);
```

### Server.js

```js
import http from "node:http";
import fs from "node:fs/promises";

const server = http.createServer((req, res) => {
  if (req.method === "POST" && req.url === "/") {
    const chunks = [];

    // Receive incoming image data
    req.on("data", (chunk) => {
      chunks.push(chunk);
    });

    // Process the complete request body
    req.on("end", async () => {
      try {
        // Combine all received chunks
        const reqBody = Buffer.concat(chunks);

        console.log("Received file size:", reqBody.length);
        console.log("Received first 10 bytes:", reqBody.subarray(0, 10));

        // Save the image without converting it into a string
        await fs.writeFile("file.jpeg", reqBody);

        console.log("Image saved successfully!");

        res.end("Image received successfully!");
      } catch (error) {
        console.error(error);

        res.statusCode = 500;
        res.end("Error saving image");
      }
    });

    return;
  }

  res.end("Hello from server");
});

server.listen(3000, () => {
  console.log("Listening on http://localhost:3000");
});
```

### How to Run

Open two separate terminals.

**Terminal 1 – Start the server:**

```bash
node server.js
```

**Terminal 2 – Run the client:**

```bash
node client.js
```

### Actual Practical Output

Client terminal:

```text
Original image size: 104600
Original first 10 bytes: <Buffer ff d8 ff e0 00 10 4a 46 49 46>
Server response: Image received successfully!
```

Server terminal:

```text
Listening on http://localhost:3000
Received file size: 104600
Received first 10 bytes: <Buffer ff d8 ff e0 00 10 4a 46 49 46>
Image saved successfully!
```

**Verification:**

- Original image size: `104600` bytes.
- Received image size: `104600` bytes.
- First 10 bytes: Identical.
- Result: Image successfully transferred and saved.

This practical demonstrates how Buffers help transfer binary data between Node.js applications without corrupting the original file.

---

## 7. How to Check a File's Real Type Using Magic Numbers

File extensions and HTTP `Content-Type` headers can be changed or faked.

To identify a file format, we can inspect its opening bytes, commonly called **Magic Numbers** or file signatures.

### Common File Signatures

| File Format      | Opening Bytes (Hex)       |
| ---------------- | ------------------------- |
| PNG              | `89 50 4E 47 0D 0A 1A 0A` |
| JPEG             | `FF D8 FF`                |
| PDF              | `25 50 44 46`             |
| ZIP (DOCX, XLSX) | `50 4B 03 04`             |
| GIF              | `47 49 46 38`             |

### Example: Checking PNG Signature

```js
const PNG = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

const file = Buffer.from([
  0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0, 0, 0, 13, 0x49, 0x48, 0x44,
  0x52, 0, 0, 2, 0x80, 0, 0, 1, 0xe0,
]);

// Compare the first 8 bytes with PNG signature
console.log(file.subarray(0, 8).equals(PNG)); // true
```

### Reading PNG Width and Height

PNG stores its width and height in the IHDR chunk as 4-byte unsigned big-endian integers.

```js
const width = file.readUInt32BE(16);
const height = file.readUInt32BE(20);

console.log("Width:", width); // 640
console.log("Height:", height); // 480
```

### Practice: Create a PNG Header Parser

```js
function parsePngHeader(buf) {
  const PNG = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

  // Check minimum required header size
  if (buf.length < 24) {
    return { valid: false };
  }

  // Verify PNG signature
  if (!buf.subarray(0, 8).equals(PNG)) {
    return { valid: false };
  }

  // Read width and height (big-endian)
  const width = buf.readUInt32BE(16);
  const height = buf.readUInt32BE(20);

  return {
    valid: true,
    width,
    height,
  };
}
```

**Note:** Magic-number checking is a useful first-level format check, not complete file validation. For untrusted uploads, use proper file validation and security checks.

---

## 8. Common Mistakes to Avoid

### Mistake 1: Reading binary files with UTF-8 encoding

Incorrect:

```js
const data = await fs.readFile("photo.jpg", "utf8");
```

Correct:

```js
const data = await fs.readFile("photo.jpg");
```

**Reason:** UTF-8 decoding can replace invalid byte sequences and permanently destroy the original binary data.

### Mistake 2: Converting image Buffers into strings

Incorrect:

```js
const text = imageBuffer.toString();
```

Correct:

```js
await fs.writeFile("photo.jpg", imageBuffer);
```

**Reason:** Images are binary data, not ordinary text.

### Mistake 3: Concatenating request chunks as strings

Incorrect:

```js
let body = "";

req.on("data", (chunk) => {
  body += chunk;
});
```

Correct:

```js
const chunks = [];

req.on("data", (chunk) => {
  chunks.push(chunk);
});

req.on("end", () => {
  const body = Buffer.concat(chunks);
});
```

**Reason:** Decoding individual chunks can break multi-byte UTF-8 characters when they are split across chunks.

---

## 9. Quick Recap

1. `fs.readFile()` without encoding returns a Buffer.
2. Buffers are used to handle binary data such as images, PDFs, and audio.
3. Avoid converting binary Buffers into strings using `toString()`.
4. HTTP request streams deliver data in chunks.
5. Use `Buffer.concat()` to combine incoming chunks.
6. Decode the combined Buffer only when text is required.
7. Use `fs.writeFile()` to save binary data directly.
8. Use magic numbers to identify file formats.
9. Use `readUInt32BE()` to read big-endian integer values.
10. File extensions alone cannot guarantee the actual file format.

---

## 10. Practice Questions

**Q1.** What happens when a multi-byte UTF-8 character such as `₹` is split across two chunks and each chunk is converted separately using `toString()`?

**Answer:** The character can be corrupted and replaced with Unicode replacement characters (`U+FFFD`).

**Q2.** Why should we use `Buffer.concat()` when collecting HTTP request chunks?

**Answer:** It combines the original bytes before decoding, preserving multi-byte characters and binary data.

**Q3.** Why should we avoid `toString()` when transferring images?

**Answer:** Images contain binary data. Converting them into UTF-8 strings can replace invalid byte sequences and corrupt the original data.

**Q4.** What are Magic Numbers?

**Answer:** Magic Numbers are specific byte sequences at the beginning of files that help identify their actual file format.

**Q5.** Which method is used to read a 4-byte unsigned big-endian integer from a Buffer?

**Answer:** `readUInt32BE()`.

---

**Lecture 12 Completed – Practical Use of Buffers in Node.js.** 🚀
