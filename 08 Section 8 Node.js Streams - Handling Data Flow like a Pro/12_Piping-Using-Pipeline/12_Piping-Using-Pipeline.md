# Piping Using Pipeline in Node.js

## What is pipeline()?

In Node.js, `pipeline()` is a recommended way to connect multiple streams together.

It transfers data between streams while handling backpressure, forwarding errors to a single callback, and automatically destroying all connected streams if an error occurs.

It is available from the `node:stream` module.

## 1. What does pipeline() fix that pipe() misses?

Both `pipe()` and `pipeline()` support backpressure, but they differ in error handling and resource cleanup.

### pipe()

- Connects streams and handles backpressure.
- Does not automatically forward errors from every stream to one central callback.
- Streams may remain open when an error occurs in the middle of a pipeline.
- Requires additional error-handling and cleanup logic.

### pipeline()

- Connects multiple streams.
- Handles backpressure.
- Forwards errors to a single callback.
- Automatically destroys connected streams if any stream fails.
- Helps prevent resource leaks, such as open file descriptors.

**Example:**

Think of `pipe()` as connecting garden hoses manually. If one hose breaks, the water supply may continue.

`pipeline()` acts like a system with an automatic shut-off valve. If something goes wrong, the entire pipeline shuts down.

## 2. How to use callback pipeline()?

Import `pipeline` from the `node:stream` module.

```js
import { pipeline } from "node:stream";
import fs from "node:fs";
import zlib from "node:zlib";

const readStream = fs.createReadStream("input.txt");
const gzipStream = zlib.createGzip();
const writeStream = fs.createWriteStream("output.txt.gz");

pipeline(readStream, gzipStream, writeStream, (err) => {
  if (err) {
    console.error("Pipeline failed:", err);
  } else {
    console.log("Pipeline completed successfully!");
  }
});
```

### Explanation

1. `readStream` reads data from the input file.
2. `gzipStream` compresses the incoming data.
3. `writeStream` writes compressed data into the output file.
4. `pipeline()` connects all three streams.
5. The callback executes when the pipeline completes or encounters an error.

If an error occurs in any stream, the callback receives the error and all connected streams are destroyed.

**Example of error handling:**

```js
import fs from "node:fs";
import { pipeline } from "node:stream";

const readStream = fs.createReadStream("missing.txt");
const writeStream = fs.createWriteStream("output.txt");

pipeline(readStream, writeStream, (err) => {
  if (err) {
    console.log("Failed:", err.code);
    console.log(readStream.destroyed);
    console.log(writeStream.destroyed);
  } else {
    console.log("Done");
  }
});
```

Possible output:

```text
Failed: ENOENT
true
true
```

Here, `ENOENT` indicates that the source file does not exist.

Both streams are destroyed automatically.

**Important:** When all streams finish successfully, the callback executes without an error (`err` is `undefined`).

## 3. Why is pipeline() important in HTTP servers?

`pipeline()` is particularly useful when sending large files, videos, or other streamed data to clients.

**Example:**

```js
import http from "node:http";
import fs from "node:fs";
import { pipeline } from "node:stream";

const server = http.createServer((req, res) => {
  res.setHeader("Content-Type", "video/mp4");

  const readStream = fs.createReadStream("video.mp4");

  pipeline(readStream, res, (err) => {
    if (err) {
      console.log("Download stopped:", err.code);
    } else {
      console.log("Download completed!");
    }
  });
});

server.listen(3000, () => {
  console.log("Server running on port 3000");
});
```

### Why use pipeline() here?

Imagine a user starts downloading a video but closes the browser before the download finishes.

- The HTTP response stream closes.
- `pipeline()` detects the premature closure.
- The file read stream is automatically destroyed.
- This helps release resources and prevents unnecessary file operations.

Without proper cleanup, an unfinished file stream may remain open.

A possible error is `ERR_STREAM_PREMATURE_CLOSE`.

## 4. Callback vs Promise-based pipeline()

Node.js provides two ways to use `pipeline()`:

| Module                 | Usage                   |
| ---------------------- | ----------------------- |
| `node:stream`          | Callback-based pipeline |
| `node:stream/promises` | Promise-based pipeline  |

Callback-based:

```js
import { pipeline } from "node:stream";

pipeline(source, destination, (err) => {
  if (err) console.error(err);
  else console.log("Done");
});
```

Promise-based:

```js
import { pipeline } from "node:stream/promises";

await pipeline(source, destination);

console.log("Done");
```

The Promise-based version will be covered separately.

## 5. Practice: Destroy all stages on pipeline failure

**Task:** Write `runPipeline(stages, onDone)`.

Requirements:

1. Each stage must have a `run(input)` method.
2. Each stage must have a `destroy()` method.
3. Execute stages sequentially.
4. Pass the output of one stage as input to the next stage.
5. If any stage throws an error:
   - Destroy every stage.
   - Call `onDone(err)`.
6. If all stages execute successfully, call `onDone()`.

## Important Points to Remember

- `pipeline()` is recommended for safer stream handling.
- Both `pipe()` and `pipeline()` handle backpressure.
- `pipeline()` centralizes error handling.
- It automatically destroys connected streams when an error occurs.
- Use `pipeline(source, ...transforms, destination, callback)`.
- For HTTP downloads, it helps clean up streams when clients disconnect.
- Import callback-based `pipeline()` from `node:stream`.
- Import Promise-based `pipeline()` from `node:stream/promises`.

## Conclusion

`pipeline()` makes stream handling safer and easier by combining stream piping, centralized error handling, backpressure management, and automatic resource cleanup.
