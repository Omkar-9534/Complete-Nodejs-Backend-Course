# Readable Streams in Node.js

## 1. Introduction to Readable Streams

A **Readable Stream** in Node.js is used to read data piece by piece (in chunks) instead of loading the entire file into memory at once.

Streams are especially useful when working with large files because they provide better memory efficiency.

### Why Do We Need Streams?

**Limitations of Buffers:**

- Buffers are useful for handling binary data, but loading an entire large file into memory can consume significant RAM.
- Reading large files completely into memory can cause memory pressure.
- A single Buffer cannot exceed Node.js's maximum Buffer size (`buffer.constants.MAX_LENGTH`).

**Streams to the Rescue:**

- Streams process data in smaller chunks.
- They avoid loading the entire file into memory.
- They are useful for handling large files efficiently.
- They help maintain relatively stable memory usage.

---

## 2. Creating a Readable Stream

In Node.js, we use `fs.createReadStream()` to create a readable stream.

It belongs to the `node:fs` module, not `node:fs/promises`.

### Example:

```js
import fs from "node:fs";

// Creating a readable stream
const rs = fs.createReadStream("./big200k.bin");

// Listening for data events
rs.on("data", (chunk) => {
  console.log(chunk.length);
});

// Listening for end event
rs.on("end", () => {
  console.log("File reading completed!");
});
```

### Output:

```text
65536
65536
65536
3392
File reading completed!
```

**Explanation:**

- `createReadStream()` reads the file in chunks.
- Every time a chunk is available, the stream emits a `"data"` event.
- The final chunk may be smaller than the previous chunks.
- When all the file data has been consumed, the stream emits an `"end"` event.

Here, the file size is 200 KB (204,800 bytes).

The chunks are:

- First chunk: 65,536 bytes
- Second chunk: 65,536 bytes
- Third chunk: 65,536 bytes
- Fourth chunk: 3,392 bytes

Total = 204,800 bytes.

---

## 3. What is highWaterMark?

`highWaterMark` is an option that controls the stream's internal buffering threshold.

For a file readable stream, its default value is **64 KiB (65,536 bytes)**.

It determines the size of chunks under normal flowing-mode reading.

### Example:

Consider a file named `chars.txt` containing:

```text
abcdefghij
```

Code:

```js
import fs from "node:fs";

// Creating a readable stream with 4-byte chunks
const rs = fs.createReadStream("./chars.txt", {
  highWaterMark: 4,
});

// Checking the default highWaterMark
console.log(
  "Default:",
  fs.createReadStream("./chars.txt").readableHighWaterMark,
);

rs.on("data", (chunk) => {
  console.log(chunk.toString());
});
```

### Output:

```text
Default: 65536
abcd
efgh
ij
```

**Explanation:**

- The file contains 10 bytes.
- We set `highWaterMark` to 4 bytes.
- The stream reads approximately 4 bytes per chunk.
- The final chunk contains the remaining 2 bytes.

### Important Properties

```js
rs.readableHighWaterMark;
```

Returns the configured highWaterMark value.

**Remember:** `highWaterMark` is not the maximum file size a stream can read. It controls the internal buffer threshold, not the total file size.

---

## 4. Why Does Each Chunk Arrive as a Buffer?

By default, readable streams created using `fs.createReadStream()` emit chunks as Buffer objects.

This is because files can contain binary data, not just text.

### Example 1: Receiving Buffer Chunks

```js
import fs from "node:fs";

const raw = fs.createReadStream("./chars.txt", {
  highWaterMark: 4,
});

raw.on("data", (chunk) => {
  console.log(chunk);
});
```

### Output:

```text
<Buffer 61 62 63 64>
<Buffer 65 66 67 68>
<Buffer 69 6a>
```

### Example 2: Receiving String Chunks

We can pass an encoding option to receive decoded strings instead of Buffer objects.

```js
import fs from "node:fs";

const text = fs.createReadStream("./chars.txt", {
  highWaterMark: 4,
  encoding: "utf8",
});

text.on("data", (chunk) => {
  console.log(chunk);
});
```

### Output:

```text
abcd
efgh
ij
```

**Explanation:**

- Without encoding, chunks are Buffer objects.
- With `encoding: "utf8"`, chunks are decoded strings.
- UTF-8 decoding also handles multi-byte characters correctly across chunk boundaries.

**Important:** Calling `chunk.toString()` separately on arbitrary Buffer chunks can corrupt characters if a multi-byte UTF-8 character is split between chunks. Using `encoding: "utf8"` or `setEncoding("utf8")` handles this correctly.

---

## 5. Why Do Readable Streams Use Less Memory?

Let's compare `fs.readFile()` and `fs.createReadStream()`.

### Using fs.readFile()

```js
import fs from "node:fs";

fs.readFile("./large-file.bin", (err, data) => {
  if (err) throw err;

  console.log(data.length);
});
```

- Loads the complete file into memory.
- A 100 MB file requires approximately 100 MB of Buffer memory, in addition to other application memory.

### Using fs.createReadStream()

```js
import fs from "node:fs";

const rs = fs.createReadStream("./large-file.bin");

rs.on("data", (chunk) => {
  console.log(chunk.length);
});

rs.on("end", () => {
  console.log("Done!");
});
```

- Reads the file incrementally.
- Processes smaller chunks.
- Does not require the entire file to be loaded into memory.
- Memory usage is generally much lower for large files.

**Key takeaway:** Readable streams make it possible to process files of different sizes without loading the entire file into RAM.

Note: A stream does not necessarily allocate only one buffer forever. Its actual memory usage also depends on buffering, chunk processing, and downstream backpressure.

---

## 6. Common Mistakes to Avoid

### Mistake 1: Thinking highWaterMark Is the Maximum File Size

Incorrect understanding:

`highWaterMark` limits how large a file can be read.

Correct understanding:

It controls the internal buffering threshold. A stream can read files much larger than its highWaterMark by processing multiple chunks.

### Mistake 2: Using appendFileSync() Inside a Data Event

Avoid:

```js
rs.on("data", (chunk) => {
  fs.appendFileSync("./output.bin", chunk);
});
```

Why?

- Synchronous operations block the event loop.
- The destination file is repeatedly opened and closed.
- It is inefficient for large files.

**Better approach:** Use `pipe()` with a writable stream. We will explore this in upcoming lectures.

---

## 7. Practice: Simulate Chunked Buffer Reading

### Problem

Write a function `readInChunks(buf, highWaterMark, onChunk)` that:

1. Accepts a Buffer.
2. Divides it into smaller chunks based on `highWaterMark`.
3. Uses `Buffer.subarray()` to create each chunk.
4. Calls `onChunk()` synchronously for every chunk.
5. Returns the total number of chunks emitted.

### Solution

```js
function readInChunks(buf, highWaterMark, onChunk) {
  let totalChunks = 0;

  for (let i = 0; i < buf.length; i += highWaterMark) {
    const chunk = buf.subarray(i, i + highWaterMark);

    onChunk(chunk);
    totalChunks++;
  }

  return totalChunks;
}

// Creating a Buffer
const buf = Buffer.from("OmkarPatil");

// Reading in chunks of 3 bytes
const total = readInChunks(buf, 3, (chunk) => {
  console.log(chunk.toString());
});

console.log("Total chunks:", total);
```

### Output

```text
Omk
arP
ati
l
Total chunks: 4
```

**Explanation:**

- `Buffer.subarray()` creates a view of the original Buffer without copying the underlying bytes.
- The loop processes the Buffer in chunks of the specified size.
- The function returns the total number of chunks.

---

## 8. Important Points to Remember

1. `fs.createReadStream()` creates a readable stream.
2. It belongs to `node:fs`, not `node:fs/promises`.
3. A readable stream emits `"data"` events for incoming chunks.
4. The `"end"` event fires when all data has been consumed.
5. The default `highWaterMark` for file read streams is 64 KiB (65,536 bytes).
6. `highWaterMark` controls the internal buffering threshold, not the maximum file size.
7. Chunks are Buffer objects by default.
8. Use `encoding: "utf8"` to receive decoded string chunks.
9. Streams help reduce memory usage when processing large files.
10. Use streams instead of loading an entire large file into memory whenever incremental processing is suitable.

---

## 9. Conclusion

Readable Streams are an important feature of Node.js that allow us to process data incrementally rather than loading an entire file into memory.

By using `fs.createReadStream()`, `highWaterMark`, and stream events such as `"data"` and `"end"`, we can efficiently handle large files while keeping memory usage relatively low.

**Next:** Learn more about Readable Streams and how they work in paused mode and manage their internal buffers.
