# Closing Writable Streams in Node.js

## 1. What is Closing a Writable Stream?

A writable stream should be properly closed when there is no more data to write.

Calling `end()` tells the stream that no more chunks will be written. It then flushes the buffered data and finishes the writing process.

If a stream is left open, its underlying resources, such as a file descriptor, may remain in use unnecessarily. This can also prevent operations such as renaming or deleting a file on some operating systems.

## 2. How to Close a Writable Stream

Use the `end()` method:

```js
writeStream.end();
```

After calling `end()`, you must not call `write()` on that stream again.

### Passing final data to `end()`

The `end()` method can optionally accept a final chunk:

```js
writeStream.end("Final data here");
```

This is equivalent to:

```js
writeStream.write("Final data here");
writeStream.end();
```

Use this when you want to write the final piece of data and close the stream in one step.

## 3. Important Events After Calling `end()`

Two important writable-stream events are `finish` and `close`.

### 3.1 `finish` Event

The `finish` event is emitted after:

- `end()` has been called.
- All chunks that were written before `end()` have been flushed to the underlying system.

Example:

```js
writeStream.on("finish", () => {
  console.log("Finished writing");
});
```

**Remember:** Wait for `finish` before assuming that all queued data has been written.

### 3.2 `close` Event

The `close` event is emitted when the stream and its underlying resources, such as a file descriptor, have been closed.

Example:

```js
writeStream.on("close", () => {
  console.log("Stream closed");
});
```

For a normal `fs.createWriteStream()` using its default automatic-close behaviour, `close` usually occurs after `finish`.

However, `close` is not guaranteed to follow `finish` in every situation. For example, if a writable stream is destroyed before it finishes, it can emit `close` without emitting `finish`.

## 4. Example: Closing a Writable Stream Properly

```js
import fs from "node:fs";

const writeStream = fs.createWriteStream("greet.txt");

writeStream.write("Hello ");

writeStream.end("World\n");

writeStream.on("finish", () => {
  console.log("finish");
});

writeStream.on("close", () => {
  console.log("close");
});
```

**Expected file content:**

```text
Hello World
```

**Typical event output:**

```text
finish
close
```

The `end()` call sends the final chunk (`"World\n"`) and signals that no more data will be written.

> Register event listeners before calling `end()` so you do not miss the events.

## 5. Difference Between `finish` and `close`

| `finish`                                                                         | `close`                                                                |
| -------------------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| Emitted when all queued writable data has been flushed to the underlying system. | Emitted when the stream and its underlying resources have been closed. |
| Indicates that the writing process has finished.                                 | Indicates that the stream's resources have been closed.                |
| Normally occurs before `close` for a file write stream.                          | May occur without `finish` if the stream is destroyed early.           |

**Important:** `finish` does not necessarily mean the data has been physically committed to storage. It means the stream has handed off all queued data to the underlying system.

## 6. Why Should We Always Call `end()`?

Calling `end()` when writing is complete allows the stream to:

- Flush its buffered data.
- Emit the `finish` event after writing is complete.
- Close its underlying resources automatically when automatic closing is enabled.
- Release the file descriptor so it can be used by other operations.

If you do not call `end()` or otherwise destroy the stream, it may remain open and keep its file descriptor occupied.

For example, on Windows, an open file handle can prevent the file from being renamed or deleted.

Leaving too many file descriptors open can also contribute to errors such as `EMFILE` (too many open files).

## 7. Common Mistakes to Avoid

### Mistake 1: Listening for `end` on a writable stream

Writable streams use the `finish` event to indicate that writing has completed.

- Readable streams emit `end` when no more data can be read.
- Writable streams emit `finish` when all queued data has been flushed.

### Mistake 2: Assuming data is written immediately after `end()` returns

Calling `end()` starts the process of finishing the stream. It does not mean that all queued data has already been flushed.

Wait for the `finish` event before reading back the file or assuming the writing operation is complete.

### Mistake 3: Calling `write()` after `end()`

Once `end()` has been called, no more writes are allowed.

Attempting to write after the stream has ended can result in an error.

## 8. Additional Notes

- `readable` streams emit `end`.
- `writable` streams emit `finish`.
- Duplex and Transform streams can emit both `end` and `finish`, because they have readable and writable sides.
- Calling `destroy()` before a writable stream finishes can cause `close` to be emitted without `finish`.
- When using `pipe()` or `pipeline()`, the destination writable stream is normally ended automatically when the source completes, unless configured otherwise.

## 9. Practice

**Task: Emit `finish` and then `close` on stream end.**

Using `require("node:events").EventEmitter`, build a `createClosableWriter()` function that extends `EventEmitter`.

The writer should implement:

1. `write(chunk)` — records the chunks that are written.
2. `end(last)` — optionally appends the final chunk if one is provided.
3. Emit the `finish` event after all chunks have been recorded.
4. Emit the `close` event asynchronously using `setImmediate()` or `queueMicrotask()`.

This practice helps demonstrate the difference between finishing the writing process and closing the stream.

## 10. Quick Recap

- Call `writeStream.end()` when no more chunks are coming.
- You can pass an optional final chunk to `end()`.
- `finish` is emitted after all queued data has been flushed to the underlying system.
- `close` is emitted when the stream and its underlying resources are closed.
- For a normal file write stream, `finish` usually occurs before `close`.
- Do not use the writable stream's `end` event to detect writing completion; use `finish`.
- Do not call `write()` after calling `end()`.

---

**Lecture 9 – Closing Writable Streams: Completed.**
