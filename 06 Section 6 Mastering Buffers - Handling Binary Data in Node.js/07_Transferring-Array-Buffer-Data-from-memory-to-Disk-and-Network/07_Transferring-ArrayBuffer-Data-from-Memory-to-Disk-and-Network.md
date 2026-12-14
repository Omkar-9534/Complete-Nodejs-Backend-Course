# Section 6 -- Mastering Buffers: Handling Binary Data in Node.js

## Lecture 7: Transferring ArrayBuffer Data from Memory to Disk and Network

### 1. Why do we transfer binary data?

Binary data is initially stored in memory (RAM). In real applications,
we often need to:

-   Save binary data to a file on disk.
-   Send binary data over a network using HTTP or sockets.

Node.js APIs generally work with `Buffer` or typed-array views when
handling binary data.

------------------------------------------------------------------------

## 2. Writing binary data to a file

The `fs.writeFile()` method from `node:fs/promises` can write a
`Buffer`, `TypedArray`, or `DataView` to a file.

### Example: Write a `Uint8Array` to a file

``` js
import fs from "node:fs/promises";

// The ASCII bytes for "Omkar" (5 bytes)
const bytes = new Uint8Array([0x4f, 0x6d, 0x6b, 0x61, 0x72]);

await fs.writeFile("omkar.txt", bytes);

console.log("Data written to file successfully.");
```

The file contains the five bytes representing the text `Omkar`.

### Reading the file back

``` js
const fileData = await fs.readFile("omkar.txt");

console.log(fileData); // <Buffer 4f 6d 6b 61 72>
console.log(fileData.toString("utf-8")); // Omkar
```

When `fs.readFile()` is called without an encoding, it returns a
`Buffer`. A Node.js `Buffer` is a subclass of `Uint8Array`.

------------------------------------------------------------------------

## 3. Why can't we pass a bare `ArrayBuffer` to `fs.writeFile()`?

A bare `ArrayBuffer` is the underlying memory allocation.
`fs.writeFile()` expects data such as a `Buffer`, `TypedArray`, or
`DataView`.

``` js
const arrayBuffer = new ArrayBuffer(5);

await fs.writeFile("data.bin", arrayBuffer);
// Throws TypeError: ERR_INVALID_ARG_TYPE
```

To write its bytes, create a view over the `ArrayBuffer`:

``` js
await fs.writeFile("data.bin", new Uint8Array(arrayBuffer));
```

You can also use a Node.js `Buffer`:

``` js
await fs.writeFile("data.bin", Buffer.from(arrayBuffer));
```

**Remember:** `Uint8Array` and `Buffer` are commonly used to pass binary
data to Node.js file and stream APIs.

------------------------------------------------------------------------

## 4. Writing the same data using `DataView`

`DataView` is also accepted by `fs.writeFile()`.

``` js
const bytes = new Uint8Array([0x4f, 0x6d, 0x6b, 0x61, 0x72]);

const view = new DataView(
  bytes.buffer,
  bytes.byteOffset,
  bytes.byteLength
);

await fs.writeFile("omkar-dataview.txt", view);
```

The `DataView` refers to the same five bytes. The `byteOffset` and
`byteLength` arguments ensure that the view covers only the intended
portion of the underlying buffer.

------------------------------------------------------------------------

## 5. Files store exact bytes

A file stores the bytes supplied to it. Node.js does not automatically
convert binary data into text.

``` js
const bytes = new Uint8Array([78, 111, 100, 101, 0]);

await fs.writeFile("name.bin", bytes);

const stats = await fs.stat("name.bin");
console.log(stats.size); // 5
```

The bytes represent:

-   `78` → `N`
-   `111` → `o`
-   `100` → `d`
-   `101` → `e`
-   `0` → a null byte (`0x00`)

Even though the last byte is not a printable character, it is still a
real byte. Therefore, the file size is **5 bytes**, not 4.

------------------------------------------------------------------------

## 6. Sending binary data over an HTTP response

Node.js HTTP responses can send binary data using a `Uint8Array` or
`Buffer`.

### Example: Send `Omkar` to the browser

``` js
import http from "node:http";

const responseData = new Uint8Array([
  0x4f, // O
  0x6d, // m
  0x6b, // k
  0x61, // a
  0x72, // r
]);

const server = http.createServer((req, res) => {
  if (req.url === "/favicon.ico") {
    res.writeHead(204);
    res.end();
    return;
  }

  res.setHeader("Content-Type", "text/plain; charset=utf-8");
  res.end(responseData);
});

server.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});
```

Open `http://localhost:3000` in a browser. The browser displays:

``` text
Omkar
```

The HTTP response sends the five bytes directly. Because the response
content type is plain text with UTF-8 encoding, the browser displays
those bytes as text.

### Important: A bare `ArrayBuffer` is not accepted by `res.end()`

``` js
const arrayBuffer = new ArrayBuffer(2);

res.end(arrayBuffer); // Throws ERR_INVALID_ARG_TYPE
```

Pass a typed-array view or a `Buffer` instead:

``` js
res.end(new Uint8Array(arrayBuffer));
```

------------------------------------------------------------------------

## 7. ArrayBuffer in Node.js APIs vs. Fetch

Different APIs accept different binary-data types:

-   `fs.writeFile()` accepts `Buffer`, `TypedArray`, and `DataView`; a
    bare `ArrayBuffer` is rejected.
-   Node.js HTTP response methods such as `res.end()` accept `Buffer` or
    `Uint8Array` data; a bare `ArrayBuffer` is rejected.
-   The Fetch API accepts an `ArrayBuffer` as a request body.

Always check the data types accepted by the API you are using.

------------------------------------------------------------------------

## 8. Key takeaways

-   `ArrayBuffer` represents a fixed-length raw memory area.
-   A typed array or `DataView` provides a way to access the bytes in an
    `ArrayBuffer`.
-   `fs.writeFile()` can write a `Buffer`, `TypedArray`, or `DataView`.
-   A bare `ArrayBuffer` must be wrapped in a view, such as
    `new Uint8Array(arrayBuffer)`, before passing it to
    `fs.writeFile()`.
-   Files store exact bytes, including non-printable bytes such as
    `0x00`.
-   Node.js HTTP response methods can send binary data using a
    `Uint8Array` or `Buffer`.
-   A Node.js `Buffer` is a subclass of `Uint8Array`.

------------------------------------------------------------------------

## 9. Practice

Write a function named `toWritableView(ab, extraByte)` that:

1.  Accepts an `ArrayBuffer` and an additional byte.
2.  Creates a new `Uint8Array` with a length of `ab.byteLength + 1`.
3.  Copies all bytes from the original `ArrayBuffer` into the new typed
    array.
4.  Appends `extraByte` at the end.
5.  Returns the new `Uint8Array`.

Example:

``` js
function toWritableView(ab, extraByte) {
  const result = new Uint8Array(ab.byteLength + 1);
  result.set(new Uint8Array(ab));
  result[ab.byteLength] = extraByte;

  return result;
}
```

This function returns a writable typed-array view that can be passed to
APIs such as `fs.writeFile()`.
