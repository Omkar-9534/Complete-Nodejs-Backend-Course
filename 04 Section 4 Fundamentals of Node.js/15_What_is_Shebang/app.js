#!/usr/bin/env node

console.log("hii");

let num = 0;
setInterval(() => {
  console.log(`hii ${num++}`);
  if (num > 15) {
    process.exit();
  }
}, 500);
