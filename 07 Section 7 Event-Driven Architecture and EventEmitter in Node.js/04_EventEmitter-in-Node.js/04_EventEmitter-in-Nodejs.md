# 📢 EventEmitter in Node.js

## 1. What is EventEmitter?

Node.js provides a built-in `EventEmitter` class to implement **Event-Driven Architecture (EDA)**.

It allows objects to:

- Emit named events.
- Register event listeners.
- Execute listener functions when an event occurs.
- Communicate between different parts of an application.

EventEmitter comes from Node.js's built-in `events` module.

### Importing EventEmitter

**ES Modules:**

```js
import EventEmitter from "node:events";
```

**CommonJS:**

```js
const EventEmitter = require("node:events");
```

---

## 2. Important EventEmitter Methods

| Method                     | Purpose                                                                |
| -------------------------- | ---------------------------------------------------------------------- |
| `on(name, fn)`             | Registers a listener that executes every time the event is emitted.    |
| `emit(name, ...args)`      | Triggers an event and executes its registered listeners synchronously. |
| `once(name, fn)`           | Registers a listener that executes only once.                          |
| `off(name, fn)`            | Removes a specific listener using its exact function reference.        |
| `removeListener(name, fn)` | Removes a specific listener.                                           |
| `setMaxListeners(n)`       | Changes the maximum listener warning threshold for an emitter.         |

**Important:** `off()` is an alias for `removeListener()`.

---

## 3. How Do `on()` and `emit()` Work?

- `on()` registers an event listener.
- `emit()` triggers the event.
- All registered listeners execute synchronously.
- Listeners execute in the order in which they were registered.

### Example

```js
import EventEmitter from "node:events";

const emitter = new EventEmitter();

emitter.on("x", () => {
  console.log("A");
});

emitter.on("x", () => {
  console.log("B");
});

console.log("start");

emitter.emit("x");

console.log("end");
```

**Output:**

```text
start
A
B
end
```

### Explanation

1. First, `"start"` is printed.
2. `emit("x")` triggers the `"x"` event.
3. Both listeners execute immediately in registration order.
4. Finally, `"end"` is printed.

💡 **Important:** `emit()` is synchronous. It does not execute listeners in the background. A slow listener blocks the execution of the code that follows `emit()`.

---

## 4. How Does EventEmitter Store Listeners Internally?

EventEmitter internally maintains event listeners using an internal `_events` object.

- Event names are used as keys.
- Listener functions are stored as values.
- Multiple listeners for the same event are maintained together.

### Example

```js
import EventEmitter from "node:events";

const emitter = new EventEmitter();

emitter.on("abc", () => {
  console.log("abc event fired 1");
});

emitter.on("abc", () => {
  console.log("abc event fired 2");
});

emitter.on("x", () => {
  console.log("x event fired");
});

emitter.on("y", () => {
  console.log("y event fired");
});

emitter.emit("x");
```

**Output:**

```text
x event fired
```

### Explanation

- The `"abc"` event has two registered listeners.
- The `"x"` event has one registered listener.
- The `"y"` event has one registered listener.
- Only the `"x"` listener executes because we emitted `"x"`.

💡 Internally, Node.js can store a single listener directly and multiple listeners in an array. This is an implementation detail; avoid depending on `_events` directly.

---

## 5. How Do `once()` and `off()` Control Listener Lifetime?

### A. once()

The `once()` method registers a listener that executes only one time.

After execution, Node.js automatically removes that listener.

**Example:**

```js
import EventEmitter from "node:events";

const emitter = new EventEmitter();

emitter.once("ping", () => {
  console.log("pong");
});

console.log(emitter.emit("ping"));
console.log(emitter.emit("ping"));
```

**Output:**

```text
pong
true
false
```

**Explanation:**

- First `emit("ping")`: Listener executes and returns `true`.
- Second `emit("ping")`: No listener exists, so it returns `false`.

### B. off()

The `off()` method removes a previously registered listener.

**Example:**

```js
import EventEmitter from "node:events";

const emitter = new EventEmitter();

function onData() {
  console.log("got data");
}

emitter.on("data", onData);

emitter.off("data", onData);

console.log("after off:", emitter.emit("data"));
```

**Output:**

```text
after off: false
```

**Important:** `off()` requires the exact same function reference that was originally registered.

### Common Mistake

```js
emitter.on("save", () => console.log("saved"));

emitter.off("save", () => console.log("saved"));

emitter.emit("save");
```

**Output:**

```text
saved
```

Why?

Both arrow functions look identical, but they are two different function objects in memory. Therefore, `off()` cannot remove the originally registered listener.

---

## 6. Why Is the "error" Event Special?

In Node.js, the `"error"` event has special behaviour.

If an EventEmitter emits an `"error"` event without having a registered `"error"` listener, Node.js throws the error.

This can terminate the application if the error is not handled.

### Example: Handling an Error

```js
import EventEmitter from "node:events";

const emitter = new EventEmitter();

emitter.on("error", (err) => {
  console.log("Handled:", err.message);
});

emitter.emit("error", new Error("Boom"));
```

**Output:**

```text
Handled: Boom
```

### Without an Error Listener

```js
import EventEmitter from "node:events";

const emitter = new EventEmitter();

emitter.emit("error", new Error("DB down"));
```

**Result:** Node.js throws the error. If uncaught, the process exits.

💡 **Best Practice:** Attach appropriate `"error"` listeners to EventEmitter instances, streams, and servers where errors may be emitted.

---

## 7. What Is MaxListenersExceededWarning?

By default, Node.js warns when more than **10 listeners** are registered for the same event on an EventEmitter instance.

Example warning:

```text
MaxListenersExceededWarning:
Possible EventEmitter memory leak detected.
11 data listeners added to [EventEmitter].
MaxListeners is 10.
```

### Why Does This Warning Occur?

It may indicate that listeners are repeatedly registered without being removed.

For example:

- Adding a new listener inside every HTTP request.
- Registering listeners inside a loop.
- Forgetting to remove listeners after they are no longer required.

This warning does not stop the listeners from executing.

### Changing the Listener Limit

```js
import EventEmitter from "node:events";

const emitter = new EventEmitter();

emitter.setMaxListeners(20);
```

To disable the warning limit:

```js
emitter.setMaxListeners(0);
```

⚠️ **Important:** Increasing or disabling the limit does not fix a memory leak. First investigate why listeners are accumulating.

---

## 8. Why Extend EventEmitter in Your Own Classes?

We can extend the built-in EventEmitter class to create our own event-driven classes.

This allows our classes to use methods such as:

- `on()`
- `emit()`
- `once()`
- `off()`

### Example: OrderService

```js
import EventEmitter from "node:events";

class OrderService extends EventEmitter {
  place(order) {
    this.emit("order:placed", order);
  }
}

const orders = new OrderService();

orders.on("order:placed", (order) => {
  console.log("Send email for", order.id);
});

orders.place({ id: 101 });
```

**Output:**

```text
Send email for 101
```

### Explanation

1. `OrderService` extends `EventEmitter`.
2. The `place()` method emits an `"order:placed"` event.
3. The registered listener receives the order object.
4. The listener performs the required operation.

**Real-world use cases:**

- Sending order confirmation emails.
- Logging user activities.
- Notifying other application components.
- Handling payment events.
- Processing background-related notifications.

### Node.js Built-in Examples

Several Node.js APIs extend or use EventEmitter:

- `http.Server`
- Streams
- `process`

This allows developers to listen for events generated by these objects.

---

## 9. Understanding `this` Inside Event Listeners

The value of `this` depends on the type of function used.

### Regular Function

```js
emitter.on("test", function () {
  console.log(this === emitter);
});
```

**Output:**

```text
true
```

A regular listener function receives the emitter as its `this` value.

### Arrow Function

```js
emitter.on("test", () => {
  console.log(this);
});
```

An arrow function does not have its own `this`. It inherits `this` lexically from the surrounding scope.

---

## 10. Common Mistakes to Avoid

| Mistake                                    | Correct Understanding                      |
| ------------------------------------------ | ------------------------------------------ |
| Assuming `emit()` is asynchronous.         | `emit()` executes listeners synchronously. |
| Passing a new arrow function to `off()`.   | Use the exact original function reference. |
| Ignoring the `"error"` event.              | Register an appropriate error listener.    |
| Increasing the listener limit immediately. | First investigate possible listener leaks. |
| Assuming `once()` runs every time.         | It executes only once and removes itself.  |

---

## 11. Practice: Guard Errors and Run Once

### Problem Statement

Write a function `wireSafeEmitter(emitter, log)` using EventEmitter listeners.

Requirements:

1. Attach a `once("boot", ...)` listener that pushes `"boot"` into the `log` array.
2. Attach an `"error"` listener that pushes `err.message` into the `log` array.
3. Emitting `"error"` should not crash the application because the error is handled.

### Expected Behaviour

```js
const log = [];

emitter.emit("boot");
emitter.emit("boot");

emitter.emit("error", new Error("Something went wrong"));

console.log(log);
```

**Expected Output:**

```js
["boot", "Something went wrong"];
```

---

## 12. Quick Revision

- EventEmitter is a built-in Node.js class available through the `events` module.
- `on()` registers an event listener.
- `emit()` triggers an event and executes listeners synchronously.
- Multiple listeners execute in registration order.
- `once()` executes a listener only once.
- `off()` removes a listener using its exact function reference.
- `emit()` returns `true` if the event had listeners and `false` otherwise.
- An unhandled `"error"` event throws an error.
- More than 10 listeners for an event triggers `MaxListenersExceededWarning` by default.
- `setMaxListeners()` changes the warning threshold.
- Extending EventEmitter allows custom classes to emit their own events.
- Regular listener functions receive the emitter as `this`; arrow functions retain lexical `this`.

**🎯 Main Takeaway:** EventEmitter is one of the core building blocks of Event-Driven Architecture in Node.js. It allows different parts of an application to communicate through events without tightly coupling their logic.
