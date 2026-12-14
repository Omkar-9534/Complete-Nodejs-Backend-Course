import http from "http";

// const a = new ArrayBuffer(8);
// const uint8Array = new Uint8Array(a)
const uint8Array = new Uint8Array(5);

uint8Array[0] = 0x4f;
uint8Array[1] = 0x6d;
uint8Array[2] = 0x6b;
uint8Array[3] = 0x61;
uint8Array[4] = 0x72;
startServer(uint8Array);

function startServer(responseData) {
  const server = http.createServer((req, res) => {
    res.setHeader("Content-Type", "text/txt; charset=utf-8");
    res.setHeader("Access-Control-Allow-Origin", "*");
    if (req.url === "/favicon.ico") {
      res.end();
      return;
    }
    res.end(Buffer.from(responseData.buffer));
  });

  server.listen(3000, () => {
    console.log("Listening on http://localhost:3000");
  });
}
