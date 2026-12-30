# Internal Buffer of Readable Streams

## 1. What is an Internal Buffer?

A **Readable Stream** in Node.js reads data ahead from its source and temporarily stores it in an internal buffer until the consumer reads it.

For example, when reading a file using `fs.createReadStream()`, Node.js does not load the entire file into memory. Instead, it reads data in chunks and stores unread chunks in the internal buffer.

### How it works

1. The stream reads data from the source (e.g., a file).
2. The data is stored in the internal buffer.
3. The buffer holds unread chunks until the consumer reads them.
4. When the consumer reads data, the buffer space becomes available.
5. The stream can read more data into the buffer.

**Important:** The internal buffer helps control memory usage when processing large files.

## 2. What is highWaterMark?

`highWaterMark` is a threshold that determines how much data a Readable Stream should read ahead before pausing further reading.

For file streams, the default `highWaterMark` is **64 KiB (65,536 bytes)**.

Example:

```js
const fs = require("node:fs");

const rs = fs.createReadStream("chars.txt", {
  highWaterMark: 4,
});

rs.once("readable", () => {
  console.log("Buffered:", rs.readableLength);
  console.log("Flowing:", rs.readableFlowing);
});
```

**Output:**

```text
Buffered: 4
Flowing: false
```

### Explanation

- `highWaterMark: 4` means the stream reads ahead up to approximately 4 bytes before waiting for the consumer.
- `readableLength` tells us how many bytes are currently available in the internal buffer.
- `readableFlowing: false` indicates that the stream is in paused mode.

**Important Points:**

- `highWaterMark` is a read-ahead threshold, not the maximum file size.
- It does not limit how large a file the stream can read.
- It helps prevent the stream from unnecessarily reading large amounts of data ahead of the consumer.
- It is a threshold, not an absolute memory limit in every stream situation.

## 3. readableLength Property

The `readableLength` property returns the number of bytes currently available in the internal buffer for a Buffer-based Readable Stream.

Example:

```js
const fs = require("node:fs");

const rs = fs.createReadStream("chars.txt", {
  highWaterMark: 4,
});

rs.on("readable", () => {
  console.log(rs.readableLength);
});
```

If the internal buffer contains 4 bytes:

```text
4
```

After consuming 2 bytes, the remaining buffer length becomes 2.

## 4. Reading Data Manually Using read()

We can use the `readable` event and `read()` method to manually consume data from the internal buffer.

Example:

```js
const fs = require("node:fs");

// chars.txt = "abcdefghij"

const rs = fs.createReadStream("chars.txt", {
  highWaterMark: 4,
});

rs.on("readable", () => {
  let chunk;

  while ((chunk = rs.read()) !== null) {
    console.log(chunk.toString());
  }
});
```

**Output:**

```text
abcd
efgh
ij
```

### Explanation

- The `readable` event is emitted when data becomes available for reading.
- `rs.read()` retrieves available data from the internal buffer.
- Every successful read consumes the returned data.
- The `readableLength` decreases as data is consumed.
- `read()` returns `null` when no data is currently available.

**Important:** In paused mode, use a loop to read all currently available chunks until `read()` returns `null`.

## 5. Reading an Exact Number of Bytes Using read(size)

We can pass a size argument to `read()` to request a specific number of bytes from the internal buffer.

Example:

```js
const fs = require("node:fs");

// chars.txt = "abcdefghij"

const rs = fs.createReadStream("chars.txt", {
  highWaterMark: 6,
});

rs.on("readable", () => {
  let chunk;

  while ((chunk = rs.read(4)) !== null) {
    console.log(chunk.toString(), "left:", rs.readableLength);
  }
});
```

**Output:**

```text
abcd left: 2
efgh left: 2
ij left: 0
```

### Explanation

1. Initially, the stream buffers 6 bytes.
2. `rs.read(4)` consumes the first 4 bytes (`abcd`).
3. The remaining 2 bytes stay in the internal buffer.
4. The stream reads more data when needed.
5. At the end of the file, `rs.read(4)` can return the remaining 2 bytes (`ij`).

**Important:** If fewer than the requested number of bytes are available and the stream has not reached EOF, `read(size)` may return `null` and wait for more data. At EOF, it can return the final shorter chunk.

## 6. Different Reading Styles

Node.js Readable Streams support different ways of consuming data:

- `data` event – Automatically consumes data in flowing mode.
- `readable` event with `read()` – Manually consumes data in paused mode.
- `pipe()` – Transfers data to a writable stream.
- `for await...of` – Consumes stream data using asynchronous iteration.

**Important:** Pick one reading style per stream.

Avoid mixing `data`, `readable`, `pipe()`, and `for await...of` on the same stream because mixing consumption methods can cause unexpected behavior.

## 7. Practice: Pull Fixed Slices from a Buffered Queue

### Problem Statement

Build a function called `createPullBuffer(data, highWaterMark)`.

It should implement a simple internal buffer with the following methods:

1. `fill()` – Copies data from the source into the internal buffer, up to the available `highWaterMark` capacity.
2. `read(size)` – Returns a Buffer containing up to the requested number of bytes. Returns `null` when the internal buffer is empty and no source data remains.
3. `length` – Tracks the number of bytes currently stored in the internal buffer.

### Solution

```js
function createPullBuffer(data, highWaterMark) {
  const source = Buffer.from(data);

  const buffer = Buffer.alloc(highWaterMark);

  let sourceOffset = 0;
  let length = 0;

  function fill() {
    const availableSpace = highWaterMark - length;

    const remainingSource = source.length - sourceOffset;

    const bytesToCopy = Math.min(availableSpace, remainingSource);

    if (bytesToCopy <= 0) return;

    source.copy(buffer, length, sourceOffset, sourceOffset + bytesToCopy);

    sourceOffset += bytesToCopy;
    length += bytesToCopy;
  }

  function read(size) {
    if (!Number.isInteger(size) || size <= 0) {
      throw new RangeError("size must be a positive integer");
    }

    if (length === 0) {
      fill();
    }

    if (length === 0) return null;

    const bytesToRead = Math.min(size, length);

    const chunk = Buffer.from(buffer.subarray(0, bytesToRead));

    // Shift the remaining bytes to the beginning.
    buffer.copy(buffer, 0, bytesToRead, length);

    length -= bytesToRead;

    return chunk;
  }

  return {
    fill,
    read,

    get length() {
      return length;
    },
  };
}

// Example usage

const pullBuffer = createPullBuffer("abcdefghij", 6);

pullBuffer.fill();

console.log("Initial length:", pullBuffer.length);

console.log(pullBuffer.read(4).toString());
console.log("Remaining:", pullBuffer.length);

console.log(pullBuffer.read(4).toString());
console.log("Remaining:", pullBuffer.length);

pullBuffer.fill();

console.log("After fill:", pullBuffer.length);

console.log(pullBuffer.read(4).toString());
console.log("Remaining:", pullBuffer.length);

console.log(pullBuffer.read(4));
```

### Output

```text
Initial length: 6
abcd
Remaining: 2
ef
Remaining: 0
After fill: 6
ghij
Remaining: 2
<Buffer ...>
```

**Note:** The final `read(4)` returns the remaining 2 bytes (`ij`), not `null`. A subsequent read returns `null` because no source data remains.

### How the Solution Works

- `Buffer.from(data)` converts the source data into a Buffer.
- `Buffer.alloc(highWaterMark)` creates the internal buffer.
- `sourceOffset` tracks how much source data has already been copied.
- `length` tracks the currently buffered bytes.
- `fill()` copies data only into the available buffer space.
- `read(size)` retrieves up to the requested number of bytes.
- `buffer.copy()` shifts unread bytes to the beginning of the internal buffer.

This demonstrates how a pull-based buffer manages incoming data and allows the consumer to read it in smaller chunks.

## 8. Important Interview Points

1. **What is an internal buffer?**

   It is temporary memory used by a Readable Stream to store data read from its source but not yet consumed.

2. **What is highWaterMark?**

   It is a threshold that controls how much data a stream reads ahead before pausing.

3. **What is the default highWaterMark for file streams?**

   64 KiB (65,536 bytes).

4. **What does readableLength return?**

   The number of bytes currently available in the internal buffer for a Buffer-based stream.

5. **Why use the readable event?**

   It allows us to manually consume available data using `read()`.

6. **What happens when read() returns null?**

   No data is currently available to read. More data may arrive later unless the stream has ended.

7. **What is the difference between read() and read(size)?**

   `read()` retrieves available data, whereas `read(size)` requests a specified number of bytes.

8. **Does highWaterMark limit file size?**

   No. It controls the read-ahead threshold, not the total file size.

## 9. Quick Revision

| Concept         | Description                         |
| --------------- | ----------------------------------- |
| Internal Buffer | Stores unread chunks                |
| highWaterMark   | Read-ahead threshold                |
| readableLength  | Current buffered bytes              |
| readable event  | Signals data availability           |
| read()          | Reads available data                |
| read(size)      | Requests a specific number of bytes |
| Paused Mode     | Consumer controls reading           |
| Flowing Mode    | Data is consumed automatically      |

**Final Takeaway:**

A Readable Stream uses an internal buffer to store incoming data temporarily. The `highWaterMark` controls how much data it reads ahead, while `readableLength` tells us how much data is currently available. Using `readable` with `read()` gives us manual control over consuming data in chunks.
