# Duplex, Transform and Passthrough Streams

## 1. Introduction

In Node.js, some streams support both reading and writing. These streams are useful when we need to read data, write data, or process data while it is flowing through a stream.

There are three important types of streams:

1. **Duplex Stream**
2. **Transform Stream**
3. **PassThrough Stream**

All three support both readable and writable operations, but they differ in how they handle data.

## 2. Duplex Stream

A **Duplex Stream** is a stream that supports both reading and writing independently.

It has two separate operations:

- **Readable side:** Reads or produces data.
- **Writable side:** Accepts or receives data.

Both operations work independently of each other.

**Example:** A TCP socket (`net.Socket`) allows two-way communication between a client and a server. Both sides can send and receive data.

**Remember:** Duplex streams have independent readable and writable sides. Data written to the stream does not automatically become its readable output.

## 3. Transform Stream

A **Transform Stream** is a special type of Duplex Stream that modifies or processes data while it passes through the stream.

It takes input from its writable side, processes that data, and produces the result through its readable side.

**Examples:**

- `zlib.createGzip()` – Compresses data.
- `zlib.createGunzip()` – Decompresses data.
- Crypto cipher streams – Encrypt data.

**Remember:** Transform streams take input, process it, and generate modified output.

## 4. PassThrough Stream

A **PassThrough Stream** is a special type of Transform Stream that passes data through without modifying it.

The input data and output data remain unchanged.

It is useful when we want to observe or monitor data flowing through a stream without changing the actual data.

**Common uses:**

- Counting bytes.
- Logging stream activity.
- Monitoring data flowing through a pipeline.
- Testing stream operations.

**Remember:** PassThrough forwards data unchanged, but allows us to observe or inspect it.

## 5. Difference Between Duplex, Transform and PassThrough

| Feature                 | Duplex          | Transform                    | PassThrough                    |
| ----------------------- | --------------- | ---------------------------- | ------------------------------ |
| Reading                 | Yes             | Yes                          | Yes                            |
| Writing                 | Yes             | Yes                          | Yes                            |
| Modifies data           | Not necessarily | Yes, can modify              | No                             |
| Input-output connection | Independent     | Connected through processing | Connected without modification |
| Example                 | `net.Socket`    | `zlib.createGzip()`          | `PassThrough`                  |

## 6. Important Points to Remember

- All three streams support both reading and writing.
- Duplex streams have independent readable and writable sides.
- Transform streams process input data and produce output data.
- PassThrough streams forward data without modifying it.
- Transform and PassThrough are special types of Duplex streams.

## 7. Quick Revision

**Duplex:** Independent reading and writing.

**Transform:** Reads input, processes it, and produces output.

**PassThrough:** Reads input and forwards the same data unchanged.

### One-Line Summary

Duplex connects two independent streams; Transform modifies data passing through; PassThrough forwards data unchanged for inspection.
