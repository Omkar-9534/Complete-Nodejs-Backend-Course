# Writable Streams in Node.js

Writable streams allow us to write data in chunks to a destination, such as a file, HTTP response, or socket.

## 1. Creating a Writable Stream

```js
const fs = require("fs");

const writeStream = fs.createWriteStream("output.txt", {
  highWaterMark: 16 * 1024,
});
```

### Syntax

```js
fs.createWriteStream(path, options);
```

- Creates a new file if it doesn't exist.
- Similar to `fs.writeFile()` but works in a streaming manner.
- Opens the file once and writes data through the stream.
- More efficient than repeatedly using `appendFile()` for continuous writes.

## 2. Buffer Size (`highWaterMark`)

By default, Node.js uses a `highWaterMark` of 16 KB (16384 bytes) for writable streams on Windows.

You can access it using:

```js
writeStream.writableHighWaterMark;
```

`highWaterMark` defines the threshold used to control the amount of data buffered internally by the writable stream.

## 3. Writing Data

We can write data using the `.write()` method.

```js
writeStream.write("Hello World!");
```

- The first `.write()` call writes data to the file.
- Subsequent `.write()` calls write additional data to the same file.
- By default, opening an existing file with `createWriteStream()` overwrites its previous content.

## 4. RAM Usage and Backpressure

Writing large amounts of data continuously can consume a lot of RAM.

If data is written faster than the destination can handle it, the internal buffer can keep growing and consume more memory.

This can lead to excessive memory usage.

**Backpressure** helps control the flow of data and prevent unnecessary memory consumption. It will be covered in the next lecture.

## Summary

- Writable streams write data in chunks to a destination.
- `fs.createWriteStream()` creates a writable stream.
- The default writable `highWaterMark` on Windows is 16 KB (16384 bytes).
- Use `.write()` to write data into the stream.
- Opening an existing file in the default mode overwrites its previous content.
- Continuous writing can consume RAM, so backpressure is important.
