# Readable Stream States in Node.js

Readable streams in Node.js have different states depending on how data is consumed and controlled.

Understanding these states helps us manage data flow efficiently and avoid unnecessary memory usage.

## 1. Modes of a Readable Stream

Node.js tracks the flow state of a readable stream using the `readableFlowing` property.

It has three possible values:

- `null` – Initial state
- `true` – Flowing mode
- `false` – Paused mode

### 1.1 Initial State (`null`)

- The stream is created, but no consumer has started reading data.
- No `data` events have been emitted.
- The stream has not entered flowing or paused mode.

**Properties:**

```js
readableFlowing: null
readableEnded: false
isPaused(): false
```

### 1.2 Flowing State (`true`)

- The stream actively reads data and emits `data` events.
- Data chunks are automatically delivered to registered listeners.
- The stream continues emitting data as it becomes available.

**Properties:**

```js
readableFlowing: true
readableEnded: false
isPaused(): false
```

### 1.3 Paused State (`false`)

- The stream stops emitting `data` events.
- Incoming chunks remain in the internal buffer.
- Data flow can be restarted using `resume()`.

**Properties:**

```js
readableFlowing: false
readableEnded: false
isPaused(): true
```

### 1.4 Ended State

- All available data has been consumed.
- The `end` event is emitted after the data has been completely read.
- No more data can be consumed from the stream.

**Properties (after the `end` event):**

```js
readableFlowing: true
readableEnded: true
isPaused(): false
```

**Important:** `readableFlowing` can remain `true` even after the stream ends. Always use `readableEnded` to check whether the stream has finished.

## 2. What Switches a Stream into Flowing Mode?

Three actions can switch a readable stream into flowing mode:

1. Attaching a `data` event listener.
2. Calling `resume()`.
3. Calling `pipe()`.

### Example: Attaching a Data Listener

```js
import fs from "node:fs";

const rs = fs.createReadStream("chars.txt", {
  highWaterMark: 4,
});

console.log("Initial:", rs.readableFlowing);
// null

rs.on("data", () => {});

console.log("After data listener:", rs.readableFlowing);
// true
```

**Explanation:**

Initially, `readableFlowing` is `null`. When a `data` listener is attached, the stream switches to flowing mode (`true`).

## 3. How Do pause() and resume() Control Data Flow?

Node.js provides two methods to control the flow of readable streams:

- `pause()` – Stops the stream from emitting `data` events.
- `resume()` – Restarts the stream and allows it to emit `data` events again.

These methods are useful when the consumer processes data more slowly than the source produces it.

### Example: Using pause() and resume()

```js
import fs from "node:fs";

const rs = fs.createReadStream("chars.txt", {
  highWaterMark: 4,
});

rs.on("data", (chunk) => {
  console.log("Chunk:", chunk.toString());

  rs.pause();

  setTimeout(() => {
    rs.resume();
  }, 50);
});
```

**Explanation:**

1. The stream reads and emits a chunk.
2. `pause()` temporarily stops data events.
3. `setTimeout()` schedules `resume()` after 50 milliseconds.
4. `resume()` restarts the data flow.
5. This process continues until all data is consumed.

**Note:** If `pause()` is called and `resume()` is never called, the stream can remain paused and the `end` event will not fire.

## 4. How to Check Whether a Stream Has Finished?

Use the `readableEnded` property to check whether the stream has finished reading all data.

### Example: Checking Stream Completion

```js
import fs from "node:fs";

const rs = fs.createReadStream("chars.txt");

rs.on("data", () => {});

rs.on("end", () => {
  console.log("Ended:", rs.readableEnded);
  console.log("Flowing:", rs.readableFlowing);
});

// Output:
// Ended: true
// Flowing: true
```

**Explanation:**

- `readableEnded` becomes `true` after the `end` event is emitted.
- `readableFlowing` can remain `true` even after the stream ends.

Therefore, use `readableEnded` instead of `readableFlowing` to check whether all data has been consumed.

## 5. Important Properties and Methods

| Property / Method | Description                                                             |
| ----------------- | ----------------------------------------------------------------------- |
| `readableFlowing` | Returns `null`, `true`, or `false` depending on the stream's flow mode. |
| `readableEnded`   | Indicates whether the `end` event has been emitted.                     |
| `isPaused()`      | Checks whether the stream is currently paused.                          |
| `pause()`         | Stops emitting `data` events.                                           |
| `resume()`        | Restarts data flow.                                                     |
| `pipe()`          | Connects a readable stream to a writable stream.                        |

## 6. Common Mistakes to Avoid

**Mistake 1: Using readableFlowing to check completion**

```js
if (rs.readableFlowing === true) {
  console.log("Stream is still reading");
}
```

This is incorrect for checking completion because `readableFlowing` may remain `true` even after the stream ends.

**Correct approach:**

```js
if (rs.readableEnded) {
  console.log("Stream has finished reading.");
}
```

**Mistake 2: Calling pause() without resuming**

If `pause()` is called and nothing calls `resume()`, the stream can remain paused indefinitely.

Always ensure that the stream is resumed when more data needs to be consumed.

## 7. Practice

Build a `createStreamState()` function that returns an object containing:

- `readableFlowing` (initially `null`)
- `readableEnded` (initially `false`)
- `onData()` – Switches the stream to flowing mode.
- `pause()` – Switches the stream to paused mode.
- `resume()` – Switches the stream to flowing mode.
- `end()` – Marks the stream as ended.

**Important:** After calling `end()`, `readableFlowing` should remain `true` if the stream was flowing.

## 8. Quick Recap

- A readable stream starts with `readableFlowing: null`.
- Adding a `data` listener, calling `resume()`, or calling `pipe()` switches it to flowing mode.
- `pause()` stops data events, while `resume()` restarts them.
- `readableFlowing` can be `null`, `true`, or `false`.
- `readableEnded` indicates that the stream has finished reading.
- Never use `readableFlowing` alone to determine whether a stream has ended.
