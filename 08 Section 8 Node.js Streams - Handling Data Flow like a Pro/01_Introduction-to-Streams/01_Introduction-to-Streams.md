# Introduction to Streams in Node.js

## 1. What is a Stream?

A **Stream** in Node.js is a way of handling data piece by piece (in small chunks) instead of loading the entire data into memory at once.

A stream works like a pipeline through which data continuously flows from one place to another.

Streams are especially useful when working with large amounts of data.

### Common Use Cases

- Reading and writing large files.
- Handling audio and video data.
- Uploading and downloading files.
- Transferring data over networks.
- Processing real-time input/output data.
- Handling large logs and data files.

## 2. Why Do We Need Streams?

Imagine reading a large 5 GB video file using `fs.readFile()`.

The entire file needs to be loaded into memory before the callback receives the data.

If multiple users download large files simultaneously, memory consumption can increase significantly.

For example:

- One user downloading a 5 GB file may require approximately 5 GB of file-buffer memory.
- Ten users downloading the same file could require approximately 50 GB of file-buffer memory.

This can cause high memory consumption and potentially crash the application.

### Without Streams: fs.readFile()

- Loads the entire file into memory.
- Requires memory proportional to the file size.
- Processing starts after the complete file has been read.
- Not ideal for large files or multiple concurrent downloads.

### With Streams: fs.createReadStream()

- Reads data in smaller chunks.
- Processes each chunk as it becomes available.
- Reuses memory as chunks are consumed.
- Helps keep memory consumption relatively low.

**Important:** Asynchronous `fs.readFile()` does not block the event loop while waiting for file I/O. However, it still buffers the complete file in memory.

## 3. Real-Life Analogy of Streams

Imagine a zipline carrying small baskets of apples from one house to another.

Suppose you need to transfer 10 GB of data.

Instead of carrying everything in one trip:

1. Divide the data into smaller chunks.
2. Send each chunk through the pipeline.
3. The receiver processes each chunk as it arrives.
4. Continue until all chunks are transferred.

Here:

- Zipline = Stream.
- Each basket = Chunk of data.
- Apples = Actual data.
- Receiver = Data consumer.

### Advantages

- Reduces memory consumption.
- Allows processing before all data arrives.
- Makes handling large files more efficient.
- Supports continuous data transfer.

## 4. How to Read a File Using a Read Stream

Node.js provides `fs.createReadStream()` to read files in chunks.

### Example

```js
const fs = require("node:fs");

const stream = fs.createReadStream("big200k.bin");

const sizes = [];

stream.on("data", (chunk) => {
  sizes.push(chunk.length);
});

stream.on("end", () => {
  console.log("chunks:", sizes);
});
```

### Output

```text
chunks: [65536, 65536, 65536, 3392]
```

### Explanation

- `fs.createReadStream()` creates a readable stream.
- The `data` event is emitted when a chunk of data is available.
- `chunk.length` gives the size of the current chunk in bytes.
- The `end` event is emitted when all data has been consumed.

In this example, the file contains 200,000 bytes.

The default `highWaterMark` for a regular file read stream is 64 KiB (65,536 bytes).

Therefore:

- First chunk: 65,536 bytes.
- Second chunk: 65,536 bytes.
- Third chunk: 65,536 bytes.
- Fourth chunk: 3,392 bytes.

Total:

```text
65536 + 65536 + 65536 + 3392 = 200000 bytes
```

**Note:** `highWaterMark` controls the stream's buffering threshold. It is not a guarantee that every chunk will always have exactly that size.

## 5. Streams and EventEmitter

Streams in Node.js are built around the EventEmitter system.

As we learned in Section 7, EventEmitter allows objects to emit events and listeners to respond to those events.

Similarly, streams emit events during data processing.

### Important Stream Events

| Event   | Description                                                      |
| ------- | ---------------------------------------------------------------- |
| `data`  | Emitted when a chunk of data is available.                       |
| `end`   | Emitted when no more data is available to read.                  |
| `error` | Emitted when an error occurs.                                    |
| `close` | Emitted when the stream and its underlying resources are closed. |

**Important:** The `end` event indicates that a readable stream has finished providing data. The `close` event relates to resource closure and does not necessarily mean that the stream ended successfully.

## 6. Handling Stream Errors

Always handle errors when working with streams.

For example, if we try to read a file that does not exist, Node.js generates an error.

### Example

```js
const fs = require("node:fs");

const stream = fs.createReadStream("missing.txt");

stream.on("error", (err) => {
  console.log("caught:", err.code);
});
```

### Output

```text
caught: ENOENT
```

### Explanation

- `fs.createReadStream()` attempts to open the file.
- Since the file does not exist, an error occurs.
- The `error` event is emitted.
- The error listener catches the error.
- `err.code` provides the error code (`ENOENT`).

**Why is error handling important?**

In Node.js, an unhandled `error` event on an EventEmitter causes the error to be thrown, which can terminate the process if it is not handled.

Always attach an appropriate error handler or use `pipeline()` where suitable.

We will learn more about `pipeline()` in a later lecture.

## 7. When Should We Use Streams?

### Use Streams When:

- Reading large files.
- Uploading and downloading files.
- Processing audio and video.
- Transferring data over networks.
- Working with large logs.
- Handling continuous or real-time data.

### Avoid Streams When:

- Working with small configuration files.
- Working with small amounts of data already available in memory.
- A simple `fs.readFile()` operation is sufficient.

Streams introduce additional event handling and complexity. Therefore, they are not necessary for every file operation.

## 8. Practice: Split a Buffer into Fixed-Size Chunks

### Problem Statement

Write a function `splitChunks(buffer, chunkSize)` that divides a Buffer into smaller chunks.

### Requirements

1. Accept a Buffer and a chunk size.
2. Return an array of smaller Buffer objects.
3. Each chunk must contain at most `chunkSize` bytes.
4. Return an empty array if the input Buffer is empty.
5. Avoid converting Buffer data into strings.

### Example

```js
const buffer = Buffer.from("OmkarPatil");

console.log(splitChunks(buffer, 3));
```

Expected chunk contents:

```text
["Omk", "arP", "ati", "l"]
```

**Hint:** Explore the `Buffer.subarray()` method.

It creates a view of the original Buffer without copying the underlying memory.

## 9. Important Points to Remember

- A stream handles data piece by piece instead of loading everything at once.
- Each piece of data is called a chunk.
- Streams help reduce memory consumption when processing large files.
- `fs.createReadStream()` creates a readable file stream.
- The `data` event delivers chunks.
- The `end` event indicates that reading has finished.
- Streams use the EventEmitter event system.
- Always handle stream errors.
- The default `highWaterMark` for regular file read streams is 64 KiB.
- Streams are useful for large files, uploads, downloads and real-time data processing.
- For small files, `fs.readFile()` is often simpler.

## 10. Lecture Summary

Streams are an important feature of Node.js that allow applications to process data efficiently without loading the entire dataset into memory.

Instead of waiting for a complete file, streams deliver data in smaller chunks, allowing the application to process data as it becomes available.

This makes streams especially useful for building scalable backend applications that handle large files and multiple concurrent users.

**Next:** Understanding different types of streams in Node.js.
