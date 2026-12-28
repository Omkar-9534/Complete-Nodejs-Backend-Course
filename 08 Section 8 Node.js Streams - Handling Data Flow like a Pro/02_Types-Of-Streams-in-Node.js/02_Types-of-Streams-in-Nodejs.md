# Types of Streams in Node.js

## 🎯 Introduction

Node.js provides four core types of streams:

1. Readable Streams
2. Writable Streams
3. Duplex Streams
4. Transform Streams

Streams allow us to process data incrementally in smaller chunks instead of loading the entire data into memory at once.

They are particularly useful when working with:

- Large files
- HTTP requests and responses
- Network communication
- Data compression and encryption
- Continuous or slow I/O operations

Every Node.js stream fits into one of these four roles.

---

## 📥 1. Readable Streams

A **Readable Stream** is used to read data from a source and provide it to our application in chunks.

**Think:** "I want to receive data chunk by chunk."

### Examples

- `fs.createReadStream()` – Reads data from a file.
- `req` – Incoming HTTP request.
- `process.stdin` – Reads input from the standard input.

### Example

```js
const fs = require("node:fs");

const rs = fs.createReadStream("chars.txt", {
  highWaterMark: 4,
});

rs.on("data", (chunk) => {
  console.log("read:", chunk.toString());
});
```

**Output** (assuming `chars.txt` contains `abcdefghij`):

```text
read: abcd
read: efgh
read: ij
```

### Important Points

- Readable streams provide data chunks.
- They are used to receive or consume data.
- They emit the `data` event when chunks are available.
- Readable streams can be consumed using events, async iterators, or pipes.
- They start in a paused state and can switch to flowing mode when consumed appropriately.

---

## 📤 2. Writable Streams

A **Writable Stream** is used to write data to a destination in chunks.

**Think:** "I want to send or write data chunk by chunk."

### Examples

- `fs.createWriteStream()` – Writes data into a file.
- `res` – Sends an HTTP response.
- `process.stdout` – Writes data to standard output.

### Example

```js
const fs = require("node:fs");

const ws = fs.createWriteStream("out.txt");

ws.write("Hello ");
ws.end("World\n");

ws.on("finish", () => {
  console.log("saved");
});
```

**Output:**

```text
saved
```

**Content of out.txt:**

```text
Hello World
```

### Important Points

- Writable streams accept data chunks.
- The `.write()` method writes data into the stream.
- The `.end()` method signals that no more data will be written.
- Calling `.end()` allows buffered data to be flushed.
- The `finish` event is emitted when all data has been processed and written.

---

## 🔁 3. Duplex Streams

A **Duplex Stream** is a stream that supports both reading and writing.

It has two independent channels:

- One channel for reading data.
- Another channel for writing data.

**Think:** "I need a two-way communication channel."

### Examples

- `net.Socket` – Used for TCP communication.
- Some WebSocket implementations.

### Concept

```text
        Duplex Stream

   Write  ──────────────►

   Read   ◄──────────────
```

### Important Points

- Duplex streams support both reading and writing.
- Reading and writing happen independently.
- Data written to a Duplex stream does not necessarily become the data read from it.
- They are useful for two-way communication.

**Example:** A TCP socket allows an application to send messages to a server and receive responses from it.

---

## 🔄 4. Transform Streams

A **Transform Stream** is a special type of Duplex Stream that modifies or processes data as it passes through.

It accepts input chunks and produces corresponding output chunks.

**Think:** "I want to transform data while it is streaming."

### Examples

- `zlib.createGzip()` – Compresses data.
- `zlib.createGunzip()` – Decompresses data.
- `crypto.createCipheriv()` – Encrypts data using a cipher.

### Concept

```text
       Transform Stream

Input Data
    |
    ▼
 Transform / Process
    |
    ▼
Output Data
```

### Important Points

- Transform streams support both reading and writing.
- They process incoming data and generate output.
- They are a specialized form of Duplex streams.
- They are useful for compression, decompression, encryption, and data conversion.

---

## ⚖️ 5. Difference Between the Four Stream Types

| Stream Type | Can Read? | Can Write? | Transforms Input? |
| ----------- | --------- | ---------- | ----------------- |
| Readable    | Yes       | No         | No                |
| Writable    | No        | Yes        | No                |
| Duplex      | Yes       | Yes        | No                |
| Transform   | Yes       | Yes        | Yes               |

### Quick Comparison

- **Readable:** Provides data.
- **Writable:** Accepts data.
- **Duplex:** Reads and writes independently.
- **Transform:** Reads, writes, and transforms data.

---

## 💡 6. Important Concept: Duplex vs Transform

Both Duplex and Transform streams support reading and writing, but they work differently.

### Duplex

- Has independent reading and writing channels.
- Written data does not automatically become readable output.
- Example: `net.Socket`.

### Transform

- Processes incoming data and produces transformed output.
- The output is based on the input.
- Example: `zlib.createGzip()`.

**Remember:** Every Transform stream is a Duplex stream, but not every Duplex stream is a Transform stream.

---

## ➕ 7. Go Deeper: PassThrough Stream

A `PassThrough` stream is a special type of Transform stream.

It forwards incoming data to the output without modifying it.

### Uses

- Inspecting data while streaming.
- Counting bytes.
- Monitoring data flow.
- Debugging stream pipelines.

**Note:** Custom Duplex, Transform, and PassThrough streams are covered in Lecture 13.

---

## ⚠️ 8. Common Mistakes to Avoid

### Mistake 1: Calling a TCP socket a Transform stream

A TCP socket is a Duplex stream, not a Transform stream.

**Why?**

It has separate reading and writing channels. It does not automatically transform written data into readable output.

### Mistake 2: Calling `.write()` on a Readable stream

A normal Readable stream is designed to provide data, not accept writes.

### Mistake 3: Listening for `data` on a plain Writable stream

A Writable stream accepts data through `.write()`. It does not provide a readable `data` channel.

**Remember:**

Only Duplex and Transform streams support both reading and writing.

---

## 🧠 9. Recap

1. Node.js has four core stream types: Readable, Writable, Duplex, and Transform.
2. Readable streams provide data chunks from sources such as files and standard input.
3. Writable streams accept data through `.write()` and complete writing through `.end()`.
4. Duplex streams support reading and writing through two independent channels.
5. Transform streams modify incoming data and produce output.
6. `net.Socket` is an example of a Duplex stream.
7. `zlib.createGzip()` is an example of a Transform stream.
8. `PassThrough` forwards data without modifying it.

---

## 🧪 10. Practice: Classify Node.js Streams by Role

### Problem Statement

Write a function `streamCapabilities(kind)` that accepts one of the following stream types:

- `"readable"`
- `"writable"`
- `"duplex"`
- `"transform"`

The function should return an object containing three boolean properties:

- `canRead`
- `canWrite`
- `transformsInput`

For unknown stream types, return `null`.

### Expected Output

```js
streamCapabilities("readable");
// { canRead: true, canWrite: false, transformsInput: false }

streamCapabilities("writable");
// { canRead: false, canWrite: true, transformsInput: false }

streamCapabilities("duplex");
// { canRead: true, canWrite: true, transformsInput: false }

streamCapabilities("transform");
// { canRead: true, canWrite: true, transformsInput: true }

streamCapabilities("unknown");
// null
```

**Try solving this problem yourself before checking any solution.**

---

## 📚 Further Learning

- Lecture 04: Readable Stream Modes.
- Lecture 09: Writable Stream Internals.
- Lecture 13: Building Custom Duplex, Transform, and PassThrough Streams.
- Section 10, Lecture 05: Network Sockets with `net.Socket`.

**Final Takeaway:**

Node.js streams are built around four fundamental roles: reading, writing, two-way communication, and transforming data. Understanding these four types is essential before moving into stream internals and practical implementations.
