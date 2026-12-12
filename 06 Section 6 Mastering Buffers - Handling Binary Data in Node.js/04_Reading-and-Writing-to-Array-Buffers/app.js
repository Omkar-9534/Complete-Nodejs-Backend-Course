const a = new ArrayBuffer(4);
const view = new DataView(a);

view.setInt8(0, 255);
view.setInt8(1, 127);
view.setInt8(2, -128);
view.setInt8(3, 135);

// getInt8 returns a signed 8-bit integer, so 255 is interpreted as -1
console.log(view.getInt8(0)); //-1
console.log(view.getInt8(1)); //127
console.log(view.getInt8(2)); //-128
console.log(view.getInt8(3)); //-121 //

// getUint8 returns an unsigned 8-bit integer, so 255 is interpreted as 255
console.log(view.getUint8(0)); //255
console.log(view.getUint8(1)); //127
console.log(view.getUint8(2)); //128
console.log(view.getUint8(3)); //135

// The setUint8 method will only store the least significant 8 bits of the value, so 260 is stored as 4 (260 % 256 = 4)
view.setUint8(3, 255);
console.log(view.getUint8(3)); //255

// The setUint8 method will only store the least significant 8 bits of the value, so 260 is stored as 4 (260 % 256 = 4)
view.setUint8(3, 260);
console.log(view.getUint8(3)); //4

// The setUint8 method will only store the least significant 8 bits of the value, so 260 is stored as 4 (989898 % 256 = 202)
// it will only store the least significant 8 bits of the value (1100 1010), so 989898 is stored as 74 (989898 % 256 = 202)

view.setUint8(3, 989898); //989898 % 256
console.log(view.getUint8(3)); //202
