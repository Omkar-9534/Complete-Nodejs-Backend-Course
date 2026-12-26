function splitWork(tasks) {
  const cpu = [];
  const io = [];

  for (const task of tasks) {
    if (["sort", "hash", "resize"].includes(task.kind)) {
      cpu.push(task.name);
    } else if (["db", "http", "file", "log"].includes(task.kind)) {
      io.push(task.name);
    }
  }

  return { cpu, io };
}

// Input
const tasks = [
  { name: "Sort Users", kind: "sort" },
  { name: "Fetch Profile", kind: "db" },
  { name: "Resize Image", kind: "resize" },
  { name: "API Request", kind: "http" },
  { name: "Hash Password", kind: "hash" },
  { name: "Read File", kind: "file" },
  { name: "Write Logs", kind: "log" },
];

// Function call
console.log(splitWork(tasks));