# Why Do We Need Node.js, and How Is It Different from JavaScript in the Browser?

## 1. What Is Node.js?

**Node.js** is a JavaScript runtime environment that allows JavaScript code to run outside a web browser, such as on a computer or server.

JavaScript originally became popular for adding interactivity to web pages in browsers. Node.js makes it possible to use JavaScript for backend development and other system-level tasks.

> **Key idea:** JavaScript is the programming language; Node.js is one environment in which JavaScript can run.

## 2. Why Do We Need Node.js?

Browser JavaScript runs in a restricted environment designed to protect the user's device. Node.js provides additional APIs that allow JavaScript programs to work with files, create servers, and interact with the operating system.

### 2.1 File System Access

- **Node.js:** Provides APIs through modules such as `node:fs` to read, write, rename, and delete files and directories when the process has the necessary permissions.
- **Browser JavaScript:** Cannot freely read or change arbitrary files on a user's device. It can work with files that the user explicitly selects or grants access to, subject to browser security rules.

Example in Node.js:

```js
const fs = require("node:fs");

fs.writeFileSync("message.txt", "Hello from Node.js!");
```

This writes text to a file named `message.txt` in the current working directory.

### 2.2 Networking Capabilities

- **Node.js:** Can create web servers and work with network protocols using built-in modules such as `node:http`, `node:net`, and `node:dgram`.
- **Browser JavaScript:** Can send requests to servers using APIs such as `fetch()` and `XMLHttpRequest`, but it cannot create a general-purpose listening server or use unrestricted low-level networking APIs.

Example: creating a simple HTTP server in Node.js

```js
const http = require("node:http");

const server = http.createServer((request, response) => {
  response.end("Hello from the server!");
});

server.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});
```

Save this as `server.js`, then run `node server.js` in the terminal and open `http://localhost:3000` in your browser.

### 2.3 Process Management

- **Node.js:** Can start child processes using modules such as `node:child_process`. It also supports worker threads for certain kinds of parallel work.
- **Browser JavaScript:** Runs under browser-managed security and resource restrictions. Web Workers can run JavaScript in background threads, but browser code does not have Node.js-style access to general operating-system processes.

### 2.4 Interacting with the Operating System

- **Node.js:** Can access environment variables, inspect process information, work with paths, and perform other operating-system tasks, subject to permissions and the environment in which it runs.
- **Browser JavaScript:** Has limited access to the operating system. It mainly uses browser-provided APIs and cannot freely inspect environment variables or manage system processes.

Example in Node.js:

```js
console.log("Node.js version:", process.version);
console.log("Current folder:", process.cwd());
```

### 2.5 Backend Development

Node.js is commonly used to build backend applications that:

- Receive and respond to HTTP requests.
- Create REST APIs.
- Connect to databases through suitable drivers or libraries.
- Handle authentication and business logic.
- Serve data to frontend applications.

Frameworks such as **Express** can make building web servers and APIs easier.

## 3. Node.js vs. Browser JavaScript

| Feature | Node.js | Browser JavaScript |
|---|---|---|
| Where it runs | Outside the browser, often on a server or local computer | Inside a web browser |
| Main use cases | Backend services, command-line tools, automation, file processing | Web-page interactivity and browser-based applications |
| File access | Uses file-system APIs, subject to OS permissions | Restricted; user selection or explicit permission may be required |
| Creating a server | Can create HTTP and other supported network servers | Cannot create a general-purpose listening server |
| HTTP requests | Can make requests using available APIs and libraries | Can make requests using `fetch()` and other browser APIs |
| Operating-system access | Has access to Node.js and OS APIs, subject to permissions | Restricted to browser-provided capabilities |
| Background work | Supports child processes and worker threads | Supports Web Workers, within browser restrictions |
| Browser DOM | No built-in browser DOM such as `document` | Usually has access to the page DOM, such as `document` |
| Global objects | Includes Node.js globals such as `process` | Includes browser globals such as `window` and `document` |

## 4. Important Concepts to Remember

1. **JavaScript is a language.** Node.js and web browsers are different environments that can execute JavaScript.
2. **Node.js is not a different programming language.** It runs JavaScript using the V8 JavaScript engine and provides additional APIs.
3. **Browser JavaScript is sandboxed for security.** This helps prevent websites from freely accessing a user's files and operating system.
4. **Node.js is not limited to backend development.** It can also be used for command-line tools, build tools, scripts, and automation.
5. **JavaScript can run in both places.** Frontend code runs in the browser, while backend code can run in Node.js.

## 5. Quick Revision

- **Why Node.js?** To run JavaScript outside the browser and use APIs for server-side and system-level tasks.
- **Can browser JavaScript send HTTP requests?** Yes, for example with `fetch()`.
- **Can Node.js create an HTTP server?** Yes, using modules such as `node:http`.
- **Can Node.js access any file automatically?** No. File access is still subject to operating-system permissions and the process's environment.
- **Is Node.js the same as JavaScript?** No. JavaScript is the language; Node.js is a runtime environment for executing it.

## 6. Practice Questions

Try answering these without looking at the notes:

1. What is Node.js?
2. What is the difference between a programming language and a runtime environment?
3. Why is browser JavaScript restricted from accessing arbitrary files?
4. Can browser JavaScript make HTTP requests? Name one API.
5. Which built-in Node.js module can be used to create an HTTP server?
6. What is one difference between a Web Worker and a Node.js child process?
7. Name two tasks for which Node.js is commonly used.

---

**Lecture topic:** Introduction to Node.js  
**Main takeaway:** Node.js lets developers use JavaScript beyond the browser, especially for backend services and system-level tasks.
