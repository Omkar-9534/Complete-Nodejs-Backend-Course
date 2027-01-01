# 11. Piping Streams in Node.js

## 1. What is Piping?

Piping is a mechanism in Node.js that connects a **Readable Stream** to a **Writable Stream**.

It allows data to flow directly from one stream to another without manually handling each chunk.

### Syntax

```js
readStream.pipe(writeStream);
```

- `readStream`: Source stream from which data is read.
- `writeStream`: Destination stream into which data is written.

**Key advantage:** `pipe()` automatically handles backpressure, helping prevent excessive memory consumption.

## 2. Basic Example

```js
import fs from "node:fs";

// Create a readable stream.
const readStream = fs.createReadStream("input.txt");

// Create a writable stream.
const writeStream = fs.createWriteStream("output.txt");

// Pipe data from the readable stream to the writable stream.
readStream.pipe(writeStream);
```

### How does it work?

1. The readable stream reads data in chunks.
2. Each chunk is automatically forwarded to the writable stream.
3. If the writable stream cannot accept more data, the readable stream is paused.
4. When the writable stream is ready again, the readable stream resumes.

This process automatically manages backpressure.

## 3. How Does pipe() Handle Backpressure?

Without `pipe()`, we would need to manually manage:

- `write()`
- `pause()`
- `drain` event
- `resume()`

The `pipe()` method handles this flow control internally.

**Important:** Backpressure management prevents the writable stream from being overwhelmed when the readable stream produces data faster than the destination can consume it.

## 4. Return Value of pipe()

The `pipe()` method returns the destination (writable) stream.

```js
import fs from "node:fs";

const readStream = fs.createReadStream("input.txt");
const writeStream = fs.createWriteStream("output.txt");

console.log(readStream.pipe(writeStream) === writeStream);

// true
```

This allows us to chain streams together.

### Example: Chaining Streams

```js
import fs from "node:fs";
import zlib from "node:zlib";

const readStream = fs.createReadStream("input.txt");
const gzip = zlib.createGzip();
const writeStream = fs.createWriteStream("output.txt.gz");

readStream.pipe(gzip).pipe(writeStream);
```

Here:

1. The readable stream reads data from `input.txt`.
2. The Gzip transform stream compresses the data.
3. The writable stream writes the compressed data into `output.txt.gz`.

**Note:** Chaining works because a Transform stream is both Readable and Writable.

A normal Writable stream cannot be used as the source of another `.pipe()` call.

## 5. pipe and unpipe Events

The `pipe` and `unpipe` events are emitted on the **destination (writable) stream**, not on the source readable stream.

### Example

```js
import fs from "node:fs";

const readStream = fs.createReadStream("input.txt");
const writeStream = fs.createWriteStream("output.txt");

writeStream.on("pipe", (source) => {
  console.log("Piping started!");
});

writeStream.on("unpipe", (source) => {
  console.log("Piping stopped!");
});

readStream.pipe(writeStream);
```

- `pipe`: Emitted when a readable stream is piped into the writable stream.
- `unpipe`: Emitted when the readable stream is detached from the writable stream.

## 6. Unpiping Streams

The `unpipe()` method disconnects a readable stream from its destination.

### Syntax

```js
readStream.unpipe(writeStream);
```

### Example

```js
import fs from "node:fs";

const readStream = fs.createReadStream("input.txt");
const writeStream = fs.createWriteStream("output.txt");

readStream.pipe(writeStream);

// Stop piping after 1 second.
setTimeout(() => {
  readStream.unpipe(writeStream);
}, 1000);
```

**Important:** `unpipe()` stops the data flow between streams, but it does not automatically close or destroy the writable stream.

The destination remains writable.

## 7. Keeping the Destination Stream Open

By default, when the readable stream ends, `pipe()` automatically calls `end()` on the destination writable stream.

However, we can prevent this behavior using `{ end: false }`.

### Example

```js
import fs from "node:fs";

const readStream = fs.createReadStream("input.txt");
const writeStream = fs.createWriteStream("output.txt");

readStream.pipe(writeStream, { end: false });

readStream.on("end", () => {
  console.log(writeStream.writableEnded); // false

  writeStream.end("-TAIL");
});
```

Here:

- `{ end: false }` prevents `pipe()` from automatically ending the destination.
- The destination remains open after the readable stream ends.
- We can write additional data using `writeStream.end()`.

**Use case:** When we want to append additional data or pipe multiple readable streams into one writable stream.

## 8. Error Handling in pipe()

One important limitation of `pipe()` is that it does not automatically forward errors across the entire stream chain.

Consider this example:

```js
import fs from "node:fs";
import zlib from "node:zlib";

fs.createReadStream("missing.txt")
  .pipe(zlib.createGzip())
  .pipe(fs.createWriteStream("output.gz"))
  .on("error", (err) => {
    console.log("Error:", err);
  });
```

### What is the problem?

If `missing.txt` does not exist:

1. The readable stream encounters an `ENOENT` error.
2. The error is not automatically forwarded to the final writable stream.
3. The error listener at the end of the chain cannot catch the readable stream's error.
4. Node.js may terminate the process because of an unhandled error.

### Correct approach with pipe()

Attach error listeners to each stream individually.

```js
import fs from "node:fs";
import zlib from "node:zlib";

const readStream = fs.createReadStream("input.txt");
const gzip = zlib.createGzip();
const writeStream = fs.createWriteStream("output.gz");

readStream.on("error", console.error);
gzip.on("error", console.error);
writeStream.on("error", console.error);

readStream.pipe(gzip).pipe(writeStream);
```

**Important:** For production code, prefer `pipeline()` because it provides better error handling and stream cleanup.

We will study `pipeline()` in the next lecture.

## 9. Advantages of Piping

1. Simplifies stream operations.
2. Automatically manages backpressure.
3. Reduces manual code for handling chunks.
4. Helps transfer large amounts of data efficiently.
5. Supports stream chaining with Transform streams.

### Common Use Cases

- File copying
- File compression
- Data processing
- Streaming file uploads and downloads
- Logging and data transfer

## 10. Important Methods and Concepts

| Method / Concept | Description                                                        |
| ---------------- | ------------------------------------------------------------------ |
| `pipe()`         | Connects a readable stream to a writable stream.                   |
| `unpipe()`       | Disconnects a readable stream from its destination.                |
| `write()`        | Writes data into a writable stream.                                |
| `end()`          | Signals that no more data will be written.                         |
| `pause()`        | Pauses a readable stream.                                          |
| `resume()`       | Resumes a readable stream.                                         |
| `drain`          | Indicates that a writable stream can accept more data.             |
| `end: false`     | Prevents pipe from automatically ending the destination.           |
| Backpressure     | Controls data flow when the destination is slower than the source. |

## 11. Key Takeaways

- `readStream.pipe(writeStream)` connects readable and writable streams.
- `pipe()` automatically handles backpressure.
- `pipe()` returns the destination stream, allowing chaining.
- The `pipe` and `unpipe` events are emitted on the destination stream.
- `unpipe()` disconnects streams without automatically closing the destination.
- By default, `pipe()` ends the destination when the source ends.
- `{ end: false }` keeps the destination open.
- `pipe()` does not automatically forward errors across a stream chain.
- Prefer `pipeline()` for better error handling and cleanup.

---

**Lecture 11 Completed – Piping Streams in Node.js** 🚀
