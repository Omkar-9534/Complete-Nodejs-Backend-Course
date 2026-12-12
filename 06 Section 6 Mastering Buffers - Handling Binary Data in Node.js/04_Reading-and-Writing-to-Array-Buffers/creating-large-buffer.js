const a = new ArrayBuffer(1.99 * 1024 * 1024 * 1024); // 1.99 GB
const b = new ArrayBuffer(1.99 * 1024 * 1024 * 1024); // 1.99 GB
const c = new ArrayBuffer(1.99 * 1024 * 1024 * 1024); // 1.99 GB
const d = new ArrayBuffer(1.99 * 1024 * 1024 * 1024); // 1.99 GB

const view = new DataView(a);
const view1 = new DataView(b);
const view2 = new DataView(c);
const view3 = new DataView(d);

for (let i = 0; i < view.byteLength; i++) {
  view1.setInt8(i, i + 1);
  view2.setInt8(i, i + 1);
  view3.setInt8(i, i + 1);
  view.setInt8(i, i + 1);
}

const used = process.memoryUsage();

console.log({
  rss: (used.rss / 1024 ** 3).toFixed(2) + " GB",
  arrayBuffers: (used.arrayBuffers / 1024 ** 3).toFixed(2) + " GB",
  external: (used.external / 1024 ** 3).toFixed(2) + " GB",
  heapUsed: (used.heapUsed / 1024 ** 3).toFixed(2) + " GB",
});

setInterval(() => {
  console.log("Running");
}, 100000);
