class MyEventEmitter {
  constructor() {
    this.events = {};
  }

  // Register an event listener
  on(name, listener) {
    if (!this.events[name]) {
      this.events[name] = [];
    }

    this.events[name].push(listener);

    return this;
  }

  // Trigger an event
  emit(name, ...args) {
    const listeners = this.events[name];

    if (!listeners || listeners.length === 0) {
      return false;
    }

    // Iterate over a copy to avoid modification issues
    for (const listener of [...listeners]) {
      listener.apply(this, args);
    }

    return true;
  }

  // Remove an event listener
  off(name, listener) {
    const listeners = this.events[name];

    if (listeners) {
      this.events[name] = listeners.filter(
        (l) => l !== listener && l.original !== listener,
      );
    }

    return this;
  }

  // Execute an event listener only once
  once(name, listener) {
    const wrapper = (...args) => {
      this.off(name, wrapper);

      listener.apply(this, args);
    };

    // Store the original listener reference
    wrapper.original = listener;

    return this.on(name, wrapper);
  }
}

// Create an instance
const emitter = new MyEventEmitter();

// Normal listener
function greet(name) {
  console.log(`Hello ${name}!`);
}

// Another listener
function welcome(name) {
  console.log(`Welcome ${name}!`);
}

// Register multiple listeners
emitter.on("hello", greet);
emitter.on("hello", welcome);

// Emit event
console.log("Normal Event:");
console.log("Emitted:", emitter.emit("hello", "Omkar"));

// Remove a listener
emitter.off("hello", greet);

console.log("\nAfter Removing greet:");
console.log("Emitted:", emitter.emit("hello", "Omkar"));

// Once listener
function sayBye(name) {
  console.log(`Goodbye ${name}!`);
}

emitter.once("bye", sayBye);

console.log("\nOnce Event:");
console.log("First Emit:", emitter.emit("bye", "Omkar"));
console.log("Second Emit:", emitter.emit("bye", "Omkar"));

// Cancel a pending once listener
function pendingListener() {
  console.log("This should not execute!");
}

emitter.once("pending", pendingListener);
emitter.off("pending", pendingListener);

console.log("\nCancel Once Listener:");
console.log("Emitted:", emitter.emit("pending"));

// Unknown event
console.log("\nUnknown Event:");
console.log("Emitted:", emitter.emit("unknown"));

// Method chaining
emitter
  .on("chain", () => console.log("First chained listener"))
  .on("chain", () => console.log("Second chained listener"));

console.log("\nMethod Chaining:");
emitter.emit("chain");
