# 🎯 What is Event-Driven Architecture (EDA)?

## 🧠 1. Introduction

**Event-Driven Architecture (EDA)** is a software design pattern in which the flow of a program is determined by events.

Instead of one part of an application directly calling other parts to perform actions, it announces that something has happened through an event. Other interested parts listen for that event and react independently.

### 💡 Simple Example

Consider an e-commerce application:

When a customer places an order:

- An email notification must be sent.
- The stock quantity must be updated.
- An invoice must be generated.

**Without EDA:**

The `placeOrder()` function directly calls all these functions.

**With EDA:**

The `placeOrder()` function emits an `order:placed` event. Other components listen for this event and perform their respective tasks.

This makes the application more loosely coupled.

## 🔁 2. What Problem Does EDA Solve?

EDA helps reduce **tight coupling** between different parts of an application.

### ❌ Without Event-Driven Architecture

```js
function placeOrder() {
  sendEmail();
  updateStock();
  generateInvoice();
}
```

Here, `placeOrder()` knows about every function that needs to run.

If we want to add another operation, such as sending an SMS, we must modify `placeOrder()`.

### ✅ With Event-Driven Architecture

```js
function placeOrder() {
  console.log("Order placed");

  // Emit an event
  orderEmitter.emit("order:placed");
}
```

Other components can independently listen for the event:

```js
orderEmitter.on("order:placed", sendEmail);
orderEmitter.on("order:placed", updateStock);
orderEmitter.on("order:placed", generateInvoice);
```

Now, we can add new listeners without modifying the `placeOrder()` function.

### ⭐ Key Concept: Loose Coupling

The emitter does not need to know who is listening to its events.

New reactions can be added independently without changing the event emitter.

## 🔁 3. Core Components of Event-Driven Architecture

There are three important components:

### 1. Event Emitter

The component responsible for announcing or emitting an event.

Example:

```js
orderEmitter.emit("order:placed");
```

### 2. Event Listener

The registration that tells the emitter which event a function wants to listen for.

Example:

```js
orderEmitter.on("order:placed", handler);
```

### 3. Event Handler

The callback function containing the actual logic that executes when the event occurs.

Example:

```js
function handler() {
  console.log("Order notification sent!");
}
```

### 📊 Event Flow

```text
       Event Emitter
             |
             | Emits "order:placed"
             |
             ▼
       Event Listener
             |
             | Event occurs
             |
             ▼
       Event Handler
             |
             ▼
       Executes Logic
```

**Remember:** People often use listener and handler interchangeably. Technically, the listener registration connects an event to its callback handler.

## 🌍 4. Real-Life Examples of EDA

EDA is used in many applications:

1. **Node.js:** Handles asynchronous operations and event-based communication.
2. **Browser DOM:** Handles events such as clicks, keyboard input, and mouse movements.
3. **Chat Applications:** React when a new message is received.
4. **Operating Systems:** Respond to keyboard and mouse input.
5. **YouTube:** Handles notifications and user interactions.
6. **Payment Systems:** React to payment success or failure events.

### 📻 Radio Analogy

Think of a radio station.

- Radio station = Event Emitter
- Radio frequency = Event
- Radio receiver = Event Listener
- Listener's reaction = Event Handler

The radio station broadcasts without knowing who is listening.

Similarly, an event emitter announces an event without needing to know which components will react.

## 💻 5. EDA in Browser JavaScript

Browser DOM events follow the event-driven pattern.

### Example: Click Event

```js
const h1 = document.querySelector("h1");

h1.addEventListener("click", () => {
  console.log("h1 clicked");
});
```

### Explanation

- `h1` = Event Emitter (the DOM element).
- `addEventListener()` = Registers an event listener.
- Callback function = Event Handler.
- `"click"` = Event name.

When the user clicks the heading, the browser triggers the event and executes the callback function.

## 🟢 6. EDA in Node.js

Node.js also uses the event-driven pattern.

For example, an HTTP server emits a `"request"` event whenever it receives an incoming HTTP request.

### Example: HTTP Server

```js
const http = require("node:http");

const server = http.createServer();

server.on("request", (req, res) => {
  console.log("request event:", req.url);

  res.end("Hello");
});

server.listen(3000);
```

### Explanation

- `server` = Event Emitter.
- `.on("request", ...)` = Registers an event listener.
- Callback function = Event Handler.
- `"request"` = Event name.

When a client sends an HTTP request, Node.js emits the `"request"` event and executes the registered handler.

**Important:** We never manually call the handler in this example. Node.js triggers it when a request arrives.

### 💡 Shortcut

We can also write:

```js
const server = http.createServer((req, res) => {
  console.log("Request received:", req.url);
  res.end("Hello");
});
```

Passing a callback directly to `http.createServer()` is a shortcut for registering the request handler.

## ⚖️ 7. When Should We Use or Avoid Events?

Events are useful when multiple independent components need to react to something happening.

However, they are not suitable for every situation.

| Good Fit ✅                    | Poor Fit ❌                                         |
| ------------------------------ | --------------------------------------------------- |
| Notifications                  | Simple sequential operations                        |
| User interactions              | Operations requiring an immediate return value      |
| I/O-related events             | Direct function-to-function workflows               |
| Multiple independent reactions | When one step depends on the previous step's result |

### Example: Direct Function Call

```js
function calculatePrice() {
  return 500;
}

function placeOrder() {
  const price = calculatePrice();

  console.log("Total price:", price);
}
```

Here, `placeOrder()` needs the return value from `calculatePrice()`.

A direct function call is more appropriate than using events.

### Key Difference

- **Direct function calls:** Use when you need a return value or sequential execution.
- **Event-driven architecture:** Use when components need to react independently to something that has happened.

## ⚠️ 8. Common Mistakes in EDA

### 1. Registering a Listener Too Late

Events are not automatically stored for future listeners.

If an event is emitted before a listener is registered, that listener will miss the event.

**Solution:** Register listeners before triggering the action that emits the event.

### 2. Using Events for Simple Sequential Logic

Using events when one function needs another function's return value makes the code harder to understand and debug.

**Solution:** Use direct function calls for simple sequential operations.

### 3. Slow Event Handlers

In Node.js, synchronous event handlers execute on the main JavaScript thread.

A slow synchronous handler can block the event loop and delay other operations.

**Solution:** Avoid long-running synchronous work in event handlers.

### 4. Memory Leaks Due to Unremoved Listeners

If listeners are registered unnecessarily and never removed, they can retain references to variables and objects in memory.

**Solution:** Remove listeners when they are no longer needed using methods such as `.off()` or `.removeListener()`.

## 🧪 9. Practice: Decouple Order Notifications

### Problem Statement

Create a function called `createOrderBus()` using Node.js's `EventEmitter` from the `node:events` module.

It should return an object containing:

- `onPlaced(fn)`: Registers a function to listen for the `"order:placed"` event.
- `placeOrder(id)`: Emits the `"order:placed"` event with the order ID.

### Expected Behaviour

When `placeOrder(id)` is called, all registered handlers should receive the order ID.

New handlers should be added without modifying the `placeOrder()` function.

## 📝 10. Quick Recap

1. Event-Driven Architecture is a software design pattern where program flow is determined by events.
2. EDA reduces tight coupling between different application components.
3. An emitter announces an event.
4. A listener registers interest in an event.
5. A handler executes the reaction when the event occurs.
6. Browser DOM events and Node.js HTTP servers follow the same event pattern.
7. Use direct function calls when you need return values or simple sequential execution.
8. Events are not queued for listeners that register after emission.
9. Slow synchronous event handlers can block the Node.js event loop.
10. Unremoved listeners can contribute to memory leaks.

## 🎯 11. Check Your Understanding

**Q1.** In the following code, which component is the event emitter?

```js
process.on("exit", logExit);
```

A. `process`

B. `logExit`

C. `.on("exit", ...)`

**Answer:** A. `process`

**Q2.** What is the main advantage of Event-Driven Architecture?

**Answer:** It reduces coupling by allowing components to react to events independently without requiring the emitter to know about every listener.

**Q3.** Should we use events when one function needs the return value of another function?

**Answer:** No. A direct function call is more appropriate.

---

**End of Lecture 3 – What is Event-Driven Architecture?** 🚀
