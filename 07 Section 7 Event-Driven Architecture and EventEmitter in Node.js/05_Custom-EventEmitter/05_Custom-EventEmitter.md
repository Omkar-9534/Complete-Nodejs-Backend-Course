# Custom EventEmitter in Node.js

## 1. Introduction

A Custom EventEmitter is an implementation of the EventEmitter pattern created manually without importing Node.js's built-in `events` module.

Building an EventEmitter yourself is essentially managing an object that stores event names as keys and arrays of listener functions as values.

### Example: Event Storage

```javascript
this.events = {
  hi: [greet, logHi],
  bye: [cleanup],
};
```

- **Key:** Event name.
- **Value:** Array of listener functions.
- Multiple listeners can be registered for the same event.

## 2. Implementing MyEventEmitter Class

We will implement four important methods:

1. `on(name, listener)` – Register an event listener.
2. `emit(name, ...args)` – Trigger an event.
3. `off(name, listener)` – Remove an event listener.
4. `once(name, listener)` – Execute a listener only once.

## 3. Constructor

```javascript
constructor() {
  this.events = {};
}
```

The constructor initializes an empty object to store all event names and their listeners.

Initially, there are no registered events.

## 4. on() Method

The `on()` method registers a listener function for a particular event.

```javascript
on(name, listener) {
  if (!this.events[name]) {
    this.events[name] = [];
  }

  this.events[name].push(listener);

  return this;
}
```

### Explanation

- Checks whether the event already exists.
- If it doesn't exist, creates an empty array.
- Adds the listener using `push()`.
- Returns `this` to support method chaining.

### Method Chaining

```javascript
emitter
  .on("hello", greet)
  .on("hello", sayHello);
```

Both listeners are registered for the same event.

## 5. emit() Method

The `emit()` method triggers an event and executes all registered listeners.

```javascript
emit(name, ...args) {
  const listeners = this.events[name];

  if (!listeners || listeners.length === 0) {
    return false;
  }

  for (const listener of [...listeners]) {
    listener.apply(this, args);
  }

  return true;
}
```

### Explanation

- Retrieves the listeners associated with the event.
- If the event doesn't exist or has no listeners, returns `false`.
- Iterates over a copy of the listeners array.
- Executes every listener.
- Returns `true` if listeners were available.

### Why use [...listeners]?

We use the spread operator to create a shallow copy of the listeners array.

This prevents modifications to the original array during event execution from causing listeners to be skipped.

For example, a `once()` listener removes itself during execution. Iterating over the original array directly can shift indexes and skip the next listener.

### Understanding apply()

```javascript
listener.apply(this, args);
```

- `this` binds the listener's `this` value to the emitter instance.
- `args` forwards all arguments passed to `emit()`.

Example:

```javascript
emitter.emit("sum", 10, 20);
```

The listener receives `10` and `20`.

## 6. off() Method

The `off()` method removes a registered listener from an event.

```javascript
off(name, listener) {
  const listeners = this.events[name];

  if (listeners) {
    this.events[name] = listeners.filter(
      (l) => l !== listener && l.original !== listener
    );
  }

  return this;
}
```

### Explanation

- Retrieves the listeners for the specified event.
- Uses `filter()` to create a new array.
- Removes the matching listener.
- Also checks `l.original !== listener` to remove a wrapper created by `once()`.
- Returns `this` to support method chaining.

### Why check l.original?

The `once()` method stores a wrapper function instead of the original listener.

Therefore, checking only `l !== listener` cannot remove a pending once listener.

The `l.original !== listener` condition solves this problem.

## 7. once() Method

The `once()` method registers a listener that executes only one time.

```javascript
once(name, listener) {
  const wrapper = (...args) => {
    this.off(name, wrapper);
    listener.apply(this, args);
  };

  wrapper.original = listener;

  return this.on(name, wrapper);
}
```

### Explanation

1. Creates a wrapper function around the original listener.
2. Removes the wrapper before executing the original listener.
3. Executes the original listener using `apply()`.
4. Stores the original listener reference in `wrapper.original`.
5. Registers the wrapper using `on()`.

### Why remove before executing?

Consider a listener that triggers the same event again.

```javascript
emitter.once("hello", () => {
  console.log("Hello");

  emitter.emit("hello");
});
```

If the wrapper is removed after executing the original listener, the nested `emit()` can execute it again.

Removing the wrapper before execution prevents this problem.

## 8. Complete Implementation

Our custom EventEmitter supports:

| Method | Purpose | Return value |
|---|---|---|
| `on()` | Register a listener | Emitter instance |
| `emit()` | Execute listeners | `true` or `false` |
| `off()` | Remove a listener | Emitter instance |
| `once()` | Execute a listener once | Emitter instance |

## 9. Important Mistakes to Avoid

### Mistake 1: Checking only the original listener

Incorrect:

```javascript
listeners.filter((l) => l !== listener);
```

Correct:

```javascript
listeners.filter(
  (l) => l !== listener && l.original !== listener
);
```

**Reason:** `once()` registers a wrapper, not the original function.

### Mistake 2: Removing the once wrapper after execution

Incorrect approach:

```javascript
listener.apply(this, args);
this.off(name, wrapper);
```

Correct approach:

```javascript
this.off(name, wrapper);
listener.apply(this, args);
```

**Reason:** Removing the wrapper first prevents nested event emissions from executing it more than once.

### Mistake 3: Iterating over the original array

Incorrect:

```javascript
for (const listener of listeners) {
  listener.apply(this, args);
}
```

Correct:

```javascript
for (const listener of [...listeners]) {
  listener.apply(this, args);
}
```

**Reason:** A listener might modify the original array while the event is being emitted.

## 10. Important Observations

- One event can have multiple listeners.
- Listeners execute in registration order.
- An unknown event should return `false`, not throw an error.
- `emit()` forwards multiple arguments.
- `on()`, `off()`, and `once()` support method chaining.
- `once()` removes its wrapper before executing the original listener.
- This is a simplified custom implementation, not a complete replacement for Node.js's built-in EventEmitter.

## 11. Practice Task

Build your own `MyEventEmitter` class without importing `node:events`.

Implement the following methods:

- `on(name, fn)`
- `emit(name, ...args)`
- `off(name, fn)`
- `once(name, fn)`

### Test Cases

1. Register multiple listeners for one event.
2. Emit an event with multiple arguments.
3. Emit an unknown event.
4. Remove a normal listener.
5. Execute a once listener twice and verify it runs only once.
6. Remove a pending once listener using the original function.
7. Test nested event emission inside a once listener.
8. Test method chaining.

---

**Lecture 5 Completed – Custom EventEmitter in Node.js**

**Section 7 Completed – Event-Driven Architecture and EventEmitter in Node.js** 🎉