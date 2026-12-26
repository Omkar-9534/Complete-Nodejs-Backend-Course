import EventEmitter from "events";

const emitter = new EventEmitter();

// heair we can set maxlisteners
emitter.setMaxListeners = 2;

emitter.on("abc", () => {
  console.log("abc event fired first");
});

emitter.on("abc", () => {
  console.log("abc event fired second");
});

// heari only warning is come code run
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

// heari we call once y event it will only run 1 thime
console.log(emitter._events);
emitter.emit("y");
console.log(emitter._events); // heari y will be deleted in output
emitter.emit("y"); // it will ignor the this
emitter.emit("y"); // it will ignor the this
