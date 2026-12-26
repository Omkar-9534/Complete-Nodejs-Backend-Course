import EventEmitter from "events";

const emitter = new EventEmitter();

// Here we can set the maximum number of listeners
emitter.setMaxListeners(2);

emitter.on("abc", () => {
  console.log("abc event fired first");
});

emitter.on("abc", () => {
  console.log("abc event fired second");
});

// Here only a warning will appear, but the code will still run
emitter.on("abc", () => {
  console.log("abc event fired third");
});

emitter.on("x", () => {
  console.log("x event fired");
});

emitter.once("y", () => {
  console.log("y event fired");
});

// console.log(emitter);

// emitter.emit("abc");

// Here we call the "y" event using once(), so it will execute only one time
console.log(emitter._events);

emitter.emit("y");

console.log(emitter._events); // Here the "y" listener will be removed

emitter.emit("y"); // It will ignore this call because the listener has already been removed
emitter.emit("y"); // It will ignore this call as well
