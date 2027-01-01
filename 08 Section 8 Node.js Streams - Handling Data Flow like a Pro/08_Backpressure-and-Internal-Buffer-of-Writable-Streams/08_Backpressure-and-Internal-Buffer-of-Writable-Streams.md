# Backpressure and Internal Buffer of Writable Streams

## 1. What is Backpressure?

**Backpressure** is a mechanism in Node.js streams that tells a fast data producer to slow down when a writable stream cannot process incoming data at the same speed.

It occurs when data arrives faster than the destination can write it, causing the internal buffer to grow in RAM.

### Why Does Backpressure Happen?

- **Slower Disk I/O:** Reading data can be faster than writing it.
- **Network Latency:** A network destination may process data slowly.
- **File System Bottlenecks:** The destination may not be able to handle incoming data quickly.

### Example

Imagine pouring water into a sink:

- Water coming from the tap = Fast producer.
- Sink drain = Slow destination.
- Water collecting in the sink = Internal buffer.

If water enters faster than it drains, the sink starts filling up.

Similarly, when data is written faster than the writable stream can process it, the internal buffer grows.

---

## 2. Internal Buffer of Writable Streams

Every writable stream maintains an internal buffer to temporarily store data waiting to be written to its destination.

### Important Properties

**`writableLength`**

Returns the total number of bytes (or objects in object mode) currently queued in the writable stream's internal buffer.

```js
console.log(writeStream.writableLength);
```

**`writableHighWaterMark`**

Returns the highWaterMark value, which represents the threshold at which the stream signals backpressure.

```js
console.log(writeStream.writableHighWaterMark);
```

**Important:** The internal buffer can exceed `highWaterMark` if the producer continues writing after `write()` returns `false`.

`highWaterMark` is a threshold, not a hard memory limit.

---

## 3. How Does the `.write()` Method Work?

The `.write()` method writes data to a writable stream.

It returns a Boolean value:

- `true` → The internal buffer is still below the backpressure threshold.
- `false` → The internal buffer has reached or exceeded the highWaterMark threshold.

### Example

```js
import fs from "node:fs";

const writeStream = fs.createWriteStream("file.txt", {
  highWaterMark: 10,
});

console.log("9 bytes:", writeStream.write("a".repeat(9)));
console.log("1 byte:", writeStream.write("a"));

console.log("Buffered:", writeStream.writableLength);

writeStream.end();
```

**Expected output:**

```text
9 bytes: true
1 byte: false
Buffered: 10
```

### Explanation

1. First, we write 9 bytes. Since 9 is less than the highWaterMark of 10, `.write()` returns `true`.
2. Next, we write 1 more byte. Now the total buffered data reaches 10 bytes.
3. Since the buffer has reached the highWaterMark, `.write()` returns `false`.
4. All 10 bytes are still accepted and buffered. No data is dropped.

**Important:** When `.write()` returns `false`, stop writing additional data and wait for the `drain` event.

---

## 4. What Happens If We Ignore the Return Value of `.write()`?

If we continue writing data even after `.write()` returns `false`, the internal buffer keeps growing.

This can cause:

- Increased RAM consumption.
- Poor application performance.
- Memory exhaustion.
- Process crashes due to running out of memory.

### Why?

The highWaterMark is only a threshold. It does not prevent additional writes.

Therefore, ignoring backpressure can cause the internal buffer to grow significantly.

**Conclusion:** Always handle the return value of `.write()` when producing data continuously.

---

## 5. What is the `drain` Event?

The `drain` event is emitted by a writable stream when its internal buffer has drained enough for the producer to resume writing.

It is generally used when `.write()` returns `false`.

### Syntax

```js
writeStream.on("drain", () => {
  // Resume writing
});
```

### How Does It Work?

1. Call `.write()` to write data.
2. If it returns `true`, continue writing.
3. If it returns `false`, stop writing additional data.
4. Wait for the `drain` event.
5. When `drain` fires, resume writing.

**Note:** The `drain` event does not necessarily mean that every byte has been written to the destination. It indicates that the stream can accept more data without currently exceeding its backpressure threshold.

---

## 6. Handling Backpressure in a Manual Write Loop

When writing a large amount of data manually, we should use `.once("drain")` to resume writing.

### Example: Writing 100,000 Lines

```js
import fs from "node:fs";

function writeMany(writer, data, count) {
  let i = 0;

  function write() {
    while (i < count) {
      const ok = writer.write(data);
      i++;

      if (!ok) {
        writer.once("drain", write);
        return;
      }
    }

    writer.end();
  }

  write();
}

writeMany(fs.createWriteStream("file.txt"), "Hello\n", 100000);
```

### Explanation

- `writeMany()` writes the specified number of lines.
- The `while` loop continuously writes data.
- `writer.write()` returns a Boolean value.
- If it returns `false`, the loop stops.
- `writer.once("drain", write)` registers a one-time listener to resume writing when the buffer drains.
- After all lines are written, `writer.end()` finishes the writable stream.

**Why use `.once()` instead of `.on()`?**

`.once()` automatically removes the listener after it executes.

Using `.on()` repeatedly inside this recursive writing function can create unnecessary listeners and cause `MaxListenersExceededWarning`.

---

## 7. Handling Backpressure Between Readable and Writable Streams

When copying a large file, a readable stream can produce data faster than a writable stream can consume it.

We can manually handle backpressure using `pause()`, `resume()`, and the `drain` event.

### Example

```js
import fs from "node:fs";

const readStream = fs.createReadStream("big.bin");
const writeStream = fs.createWriteStream("copy.bin");

readStream.on("data", (chunk) => {
  if (!writeStream.write(chunk)) {
    readStream.pause();
  }
});

writeStream.on("drain", () => {
  readStream.resume();
});

readStream.on("end", () => {
  writeStream.end();
});
```

### Explanation

1. The readable stream reads data in chunks.
2. Each chunk is passed to the writable stream using `.write()`.
3. If `.write()` returns `false`, the readable stream is paused.
4. When the writable stream emits `drain`, the readable stream resumes.
5. When the readable stream finishes reading, `writeStream.end()` signals that no more data will be written.

This prevents the writable stream's internal buffer from growing unnecessarily.

---

## 8. Automatic Backpressure Handling: `pipe()` and `pipeline()`

Node.js provides built-in methods to handle backpressure automatically between streams.

### `pipe()`

The `pipe()` method connects a readable stream to a writable stream and automatically manages backpressure.

### `pipeline()`

The `pipeline()` method also handles backpressure automatically and provides better error handling across connected streams.

**Recommendation:** Prefer `pipeline()` for stream-to-stream operations because it handles errors and stream cleanup more effectively.

We will explore these methods in upcoming lectures.

---

## 9. Backpressure in TCP and UDP

- **TCP (`net.Socket`):** `socket.write()` returns `false` when backpressure occurs and emits `drain` when the socket can accept more data.
- **UDP (`dgram`):** UDP does not provide the same automatic end-to-end backpressure mechanism between sender and receiver.

---

## 10. Important Points to Remember

1. Backpressure occurs when data arrives faster than the writable stream can process it.
2. Writable streams maintain an internal buffer.
3. `writableLength` tells us how much data is currently queued.
4. `writableHighWaterMark` gives the buffer threshold.
5. `.write()` returns `true` when the buffer is below the threshold.
6. `.write()` returns `false` when the threshold is reached or exceeded.
7. Returning `false` does not mean the chunk was rejected or dropped.
8. Always pause writing when `.write()` returns `false`.
9. Use the `drain` event to resume writing.
10. Use `.once("drain")` in manual recursive write loops.
11. Ignoring backpressure can cause excessive RAM consumption.
12. `pipe()` and `pipeline()` handle backpressure automatically between streams.

---

## 11. Common Mistakes to Avoid

### Mistake 1: Thinking `write() === false` means data was lost.

**Correction:** The chunk was accepted and buffered. `false` only signals the producer to stop sending additional data temporarily.

### Mistake 2: Ignoring the return value of `.write()`.

**Correction:** Always check the return value to avoid unnecessary buffer growth.

### Mistake 3: Using `.on("drain")` repeatedly inside a recursive write helper.

**Correction:** Use `.once("drain", write)` to avoid accumulating listeners.

### Mistake 4: Thinking highWaterMark is a hard memory limit.

**Correction:** It is a threshold for backpressure, not a strict maximum buffer size.

---

## 12. Practice

**Task: Simulate a Backpressure-Aware Writable Buffer**

Build a function called `createSink(highWaterMark)`.

It should provide the following:

### 1. `write(bytes)`

- Add the given number of bytes to the internal buffer length.
- Return `true` if the new length is less than `highWaterMark`.
- Return `false` if the new length is equal to or greater than `highWaterMark`.

### 2. `flush(bytes)`

- Reduce the internal buffer length by the given number of bytes.
- Do not allow the buffer length to become negative.
- Return `true` if the buffer crosses from at or above `highWaterMark` to below `highWaterMark`.
- Otherwise, return `false`.

### 3. `length`

- Expose the current internal buffer length.

**Goal:** Understand how a writable stream's internal buffer grows, reaches its threshold, and drains to allow more writes.
