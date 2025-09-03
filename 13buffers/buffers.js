const buffer = require('buffer')

// Diverse dichiarazioni

let buf = new Buffer(10); //1
buf = new Buffer([10, 20, 30, 40, 50]); //2
buf = new Buffer("Simply Easy Learning", "utf-8"); //3

// write
buf = new Buffer(256);
len = buf.write("Simply Easy Learning");
console.log("Octets written : "+  len);

//read
buf = new Buffer(26);
for (let i = 0 ; i < 26 ; i++) {
  buf[i] = i + 97;
}

console.log( buf.toString('ascii'));       // outputs: abcdefghijklmnopqrstuvwxyz
console.log( buf.toString('ascii',0,5));   // outputs: abcde
console.log( buf.toString('utf8',0,5));    // outputs: abcde
console.log( buf.toString(undefined,0,5)); // encoding defaults to 'utf8', outputs abcde

// Creates a zero-filled Buffer of length 10.
const buf1 = Buffer.alloc(10);

// Creates an uninitialized buffer of length 10.
const buf2 = Buffer.allocUnsafe(10);

// Creates a Buffer containing array
const buf3 = Buffer.from([1, 2, 3]);

// creates a buffer from string
const buf4 = Buffer.from('hello world', 'utf8');

// toJson
buf.toJSON();

// concat
//Buffer.concat(list[, totalLength])

// compare
//buf.compare(otherBuffer);

// copy
//buf.copy(targetBuffer[, targetStart][, sourceStart][, sourceEnd])