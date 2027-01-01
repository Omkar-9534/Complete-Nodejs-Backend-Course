# States of Writable Streams

Writable streams in Node.js have internal state properties that help us
understand whether a stream can accept data, is buffering writes, has
been told to end, or has finished writing.

## 1. Writing (Open) State

A writable stream is initially open and can accept data through
`.write()`.

``` js
console.log(writeStream.writable);
// true = the stream can accept writes
```

The `writable` property becomes `false` after `.end()` is called or when
the stream is no longer writable.

## 2. Corked State

Calling `.cork()` temporarily holds write data in the stream's internal
buffer instead of passing it onward immediately. This can be useful for
batching several small writes.

``` js
writeStream.cork();

writeStream.write("one ");
writeStream.write("two");

console.log(writeStream.writableCorked);
// 1 = one active cork()
```

Call `.uncork()` to release the buffered writes:

``` js
writeStream.uncork();
```

Important points:

-   `writableCorked` is the number of active `.cork()` calls.
-   Each `.cork()` should be balanced by an `.uncork()`, unless `.end()`
    is called.
-   Corking is an optional buffering mode, not a separate final
    lifecycle stage.

## 3. Ended State

Calling `.end()` tells the writable stream that no more data will be
written.

``` js
writeStream.end("bye");

console.log(writeStream.writableEnded);
// true = end() has been called
```

The stream may still have buffered data waiting to be flushed after
`writableEnded` becomes `true`.

## 4. Finished State

The stream reaches the finished state after all data has been flushed to
the underlying system. At this point, the `'finish'` event is emitted.

``` js
writeStream.on("finish", () => {
  console.log("All writes are complete.");
  console.log(writeStream.writableFinished); // true
});
```

The `writableFinished` property indicates that the stream has completed
its writing process.

## `writableEnded` vs. `writableFinished`

These properties do not mean the same thing:

-   `writableEnded` becomes `true` as soon as `.end()` has been called.
-   `writableFinished` becomes `true` after the buffered data has been
    flushed and the stream has finished.

``` js
const fs = require("node:fs");

const ws = fs.createWriteStream("state.txt");

ws.on("finish", () => {
  console.log("finish:", ws.writableEnded, ws.writableFinished);
});

ws.end("bye");

console.log("now:", ws.writableEnded, ws.writableFinished);

// Typical output:
// now: true false
// finish: true true
```

The first log runs immediately after `.end()`. The `'finish'` listener
runs later, once writing is complete.

## What Do `cork()` and `uncork()` Do?

`.cork()` holds writes in the stream's internal buffer. `.uncork()`
releases the buffered writes so they can be processed together.

``` js
const fs = require("node:fs");

const ws = fs.createWriteStream("cork.txt");

ws.cork();
ws.write("one ");
ws.write("two");

console.log("queued:", ws.writableLength);
console.log("corked:", ws.writableCorked);

ws.uncork();
ws.end();

// Typical output before uncork():
// queued: 7
// corked: 1
```

If `.cork()` is called more than once, `writableCorked` increases.
Matching `.uncork()` calls are needed to reduce the count to zero.
Calling `.end()` also completes the stream and releases pending writes.

## What Happens If We Call `write()` After `end()`?

Once `.end()` has been called, the stream does not accept additional
writes. Calling `.write()` after that causes an
`ERR_STREAM_WRITE_AFTER_END` error.

``` js
const fs = require("node:fs");

const ws = fs.createWriteStream("cork.txt");

ws.on("error", (err) => {
  console.log("err:", err.code);
});

ws.end();

console.log("writable:", ws.writable);
ws.write("more");

// Typical output:
// writable: false
// err: ERR_STREAM_WRITE_AFTER_END
```

Always avoid calling `.write()` after `.end()`. If the stream may
already have ended, check its state before writing and handle errors
appropriately.

## Important Writable Stream Properties

  -----------------------------------------------------------------------
  Property                            Meaning
  ----------------------------------- -----------------------------------
  `writable`                          Whether the stream can currently
                                      accept writes.

  `writableEnded`                     Whether `.end()` has been called.

  `writableFinished`                  Whether all data has been flushed
                                      and the stream has finished.

  `writableCorked`                    Number of active `.cork()` calls.

  `writableLength`                    Number of bytes or objects queued
                                      for writing, depending on the
                                      stream.

  `writableNeedDrain`                 Whether the stream is waiting for
                                      its buffer to drain after
                                      `.write()` returned `false`.
  -----------------------------------------------------------------------

## Common Mistakes to Avoid

1.  **Writing after `.end()`**\
    This causes `ERR_STREAM_WRITE_AFTER_END`. Do not write more data
    after ending the stream.

2.  **Forgetting to uncork**\
    If `.cork()` is called and the stream is not ended, remember to call
    the matching `.uncork()` calls. Otherwise, buffered writes can
    remain held.

3.  **Confusing ended with finished**\
    `writableEnded` means `.end()` was called. `writableFinished` means
    the writing process has completed.

## Practice: Track Writable Stream State Flags

Implement a `createWritableState()` function with the following
properties and methods:

-   `writable`: initially `true`.
-   `writableEnded`: initially `false`.
-   `writableCorked`: initially `0`.
-   `buffer`: initially an empty array.
-   `cork()`: increases the cork counter.
-   `uncork()`: decreases the counter and flushes buffered chunks when
    the counter reaches zero.
-   `write(chunk)`: throws an error if the stream has ended; otherwise
    queues the chunk while corked or flushes it when not corked.
-   `end()`: marks the stream as ended and flushes any remaining
    buffered chunks.

## Recap

-   A writable stream starts in an open state and accepts `.write()`
    calls.
-   `.cork()` temporarily buffers writes; `.uncork()` releases them.
-   `.end()` signals that no more data will be written and sets
    `writableEnded` to `true`.
-   `writableFinished` becomes `true` only after all pending data has
    been flushed and the `'finish'` event is emitted.
-   Calling `.write()` after `.end()` causes
    `ERR_STREAM_WRITE_AFTER_END`.

**Key takeaway:** `writableEnded` tells us that ending has been
requested, while `writableFinished` tells us that writing has actually
completed.
