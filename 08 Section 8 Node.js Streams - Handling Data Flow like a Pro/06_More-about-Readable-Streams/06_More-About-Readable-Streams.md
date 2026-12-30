# More About Readable Streams in Node.js

Readable streams provide several methods and events to control how data is read, decoded, and consumed.

They allow us to handle large amounts of data efficiently without loading the entire file into memory.

## 1. Common Readable Stream Methods

### 1.1 `readStream.setEncoding(encoding)`

- Sets the character encoding of the readable stream.
- Returns chunks as strings instead of Buffers.
- Supports encodings such as `"utf8"`, `"hex"`, and `"base64"`.
- Safely handles multi-byte characters split across chunks.

**Example:**

```js
import fs from "node:fs";

const readStream = fs.createReadStream("chars.txt");

readStream.setEncoding("utf8");

readStream.on("data", (chunk) => {
  console.log(typeof chunk); // string
  console.log(chunk);
});
```

**Important:** `setEncoding("utf8")` uses an internal StringDecoder to prevent incomplete multi-byte UTF-8 characters from being decoded incorrectly.

We can also specify the encoding directly:

```js
const readStream = fs.createReadStream("chars.txt", {
  encoding: "utf8",
});
```

### 1.2 `readStream.destroy([error])`

- Manually destroys the readable stream.
- Stops reading data and releases the underlying resources.
- Emits the `close` event.
- If an error is passed, the `error` event is also emitted.
- Does not emit the `end` event when destroyed before reading finishes.

**Example:**

```js
import fs from "node:fs";

const readStream = fs.createReadStream("chars.txt");

readStream.on("end", () => {
  console.log("End event");
});

readStream.on("error", (err) => {
  console.log("Error:", err.message);
});

readStream.on("close", () => {
  console.log("Close event");
});

readStream.destroy(new Error("Stop reading"));
```

**Output:**

```text
Error: Stop reading
Close event
```

**Important:** Calling `destroy()` without an error does not emit an `error` event.

---

## 2. Important Readable Stream Events

| Event      | Description                                                     |
| ---------- | --------------------------------------------------------------- |
| `open`     | Emitted when the underlying file descriptor is opened.          |
| `ready`    | Emitted when the stream is ready to be used.                    |
| `readable` | Emitted when data is available to be read using `.read()`.      |
| `data`     | Emitted when chunks are consumed in flowing mode.               |
| `end`      | Emitted when all available data has been consumed.              |
| `close`    | Emitted when the stream and its underlying resource are closed. |
| `error`    | Emitted when an error occurs during stream operations.          |

**Note:** The `open` event is specific to file streams. Other readable streams may not emit it.

### 2.1 Order of Readable Stream Events

For a successfully opened file stream consumed completely in flowing mode, the typical order is:

```text
open → ready → data → data → end → close
```

**Example:**

```js
import fs from "node:fs";

const readStream = fs.createReadStream("chars.txt", {
  highWaterMark: 5,
});

const log = [];

readStream.on("open", (fd) => log.push("open:" + typeof fd));

readStream.on("ready", () => log.push("ready"));

readStream.on("data", (chunk) => log.push("data:" + chunk.length));

readStream.on("end", () => log.push("end"));

readStream.on("close", () => {
  console.log(log.concat("close").join(" -> "));
});
```

**Possible output:**

```text
open:number -> ready -> data:5 -> data:5 -> end -> close
```

**Explanation:**

1. `open`: The file is opened, and its numeric file descriptor is provided.
2. `ready`: The stream is ready for reading.
3. `data`: Data chunks are emitted as they are consumed.
4. `end`: All data has been consumed.
5. `close`: The underlying file resource is closed.

**Important difference:**

- `end` means all data has been consumed.
- `close` means the underlying resource has been closed.

The `error` event can occur at different stages if something goes wrong.

---

## 3. Why Use `setEncoding("utf8")` Instead of `chunk.toString()`?

Some UTF-8 characters require multiple bytes.

For example, the Indian Rupee symbol `₹` requires 3 bytes in UTF-8.

If a character is divided between two chunks, calling `chunk.toString()` separately can produce incorrect characters.

### Example: Without setEncoding()

```js
import fs from "node:fs";

// rupee.txt contains "₹₹"
const readStream = fs.createReadStream("rupee.txt", {
  highWaterMark: 2,
});

readStream.on("data", (chunk) => {
  process.stdout.write(chunk.toString() + "|");
});
```

Decoding each chunk independently can produce replacement characters (`�`) because the chunks may contain incomplete UTF-8 characters.

### Example: With setEncoding()

```js
import fs from "node:fs";

const readStream = fs.createReadStream("rupee.txt", {
  highWaterMark: 2,
});

readStream.setEncoding("utf8");

readStream.on("data", (chunk) => {
  process.stdout.write(chunk + "|");
});
```

**Output:**

```text
₹|₹|
```

**Explanation:**

`setEncoding("utf8")` internally uses StringDecoder to hold incomplete multi-byte characters until the remaining bytes arrive.

Therefore, it safely decodes characters even when they are split across chunks.

---

## 4. What is StringDecoder?

`StringDecoder` is a built-in Node.js module that safely decodes multi-byte character encodings across multiple Buffer chunks.

It prevents incomplete characters from being decoded incorrectly.

**Example:**

```js
import { StringDecoder } from "node:string_decoder";

const bytes = Buffer.from("₹");

// Divide the character into two parts
const part1 = bytes.subarray(0, 2);
const part2 = bytes.subarray(2);

// Without StringDecoder
console.log(part1.toString() + part2.toString());
// Output: ��

// With StringDecoder
const decoder = new StringDecoder("utf8");

console.log(decoder.write(part1) + decoder.write(part2) + decoder.end());

// Output: ₹
```

**Important methods:**

- `decoder.write(buffer)`: Decodes the Buffer and safely handles incomplete characters.
- `decoder.end()`: Flushes any remaining buffered data.

**Remember:** Use `StringDecoder` or `setEncoding("utf8")` whenever multi-byte text arrives in chunks.

---

## 5. Reading Streams Using for await...of

Readable streams are asynchronous iterables.

We can use `for await...of` to read chunks one by one using async/await syntax.

**Example:**

```js
import fs from "node:fs";

async function main() {
  const readStream = fs.createReadStream("chars.txt", {
    highWaterMark: 4,
    encoding: "utf8",
  });

  try {
    for await (const chunk of readStream) {
      console.log("First:", chunk);
      break;
    }

    console.log("Destroyed:", readStream.destroyed);
  } catch (error) {
    console.log("Error:", error.message);
  }
}

main();
```

**Possible output:**

```text
First: abcd
Destroyed: true
```

**Explanation:**

1. `for await...of` reads data asynchronously.
2. Each iteration receives one chunk.
3. The loop waits for the current iteration to finish before requesting the next chunk.
4. When `break` is used, the stream is automatically destroyed.
5. Stream errors can be handled using `try...catch`.

**Important:** `for await...of` provides natural backpressure because the next chunk is requested only when the loop continues.

---

## 6. Important Difference Between end and close Events

| end                                                         | close                                                           |
| ----------------------------------------------------------- | --------------------------------------------------------------- |
| Emitted when all data is consumed.                          | Emitted when the stream and its underlying resource are closed. |
| Does not fire if the stream is destroyed before completion. | Normally fires when the stream is destroyed and closed.         |
| Indicates reading completion.                               | Indicates resource closure.                                     |

**Remember:** Never depend only on the `end` event for resource cleanup because a stream may be destroyed before reading is completed.

---

## 7. Common Mistakes to Avoid

### Mistake 1: Waiting for end after destroy()

Calling `destroy()` before reading finishes does not emit `end`.

Use the `close` event when you need to know that the stream has closed.

### Mistake 2: Using chunk.toString() for multi-byte text

Decoding every Buffer independently can corrupt UTF-8 characters split across chunks.

Use `setEncoding("utf8")` or `StringDecoder`.

### Mistake 3: Assuming ready means highWaterMark is filled

The `ready` event indicates that the stream is ready for use. It does not guarantee that the internal buffer is completely filled to `highWaterMark`.

---

## 8. Quick Revision

1. `setEncoding()` converts Buffer chunks into strings using the specified encoding.
2. `destroy()` manually stops a stream and closes its underlying resource.
3. `open` provides the file descriptor for a file stream.
4. `ready` indicates that the stream is ready to be used.
5. `readable` indicates that data is available for manual reading.
6. `data` is emitted when chunks are consumed in flowing mode.
7. `end` indicates that all data has been consumed.
8. `close` indicates that the stream has been closed.
9. `StringDecoder` prevents multi-byte characters from breaking across chunks.
10. `for await...of` allows asynchronous iteration over readable streams.
11. Breaking out of a `for await...of` loop destroys the readable stream.

## 9. Practice

**Exercise: Decode UTF-8 Bytes Split Across Chunks**

Using `StringDecoder` from `node:string_decoder`, write a function named `decodeChunks(chunks)`.

Requirements:

1. Accept an array of Buffer chunks.
2. Use `StringDecoder` with UTF-8 encoding.
3. Decode each chunk using `decoder.write()`.
4. Call `decoder.end()` to flush remaining data.
5. Return an array of decoded strings without breaking multi-byte characters.

**Hint:**

```js
import { StringDecoder } from "node:string_decoder";
```

Try implementing this exercise yourself before checking the solution.

---

**End of Lecture 06 – More About Readable Streams**
