const fs = require("fs");
const path = require('path');

const fpath = path.join(__dirname, '..', 'input.txt')

// Create a readable stream
const readerStream = fs.createReadStream(fpath);

// Create a writable stream
const writerStream = fs.createWriteStream('output.txt');

// Pipe the read and write operations
// read input.txt and write data to output.txt
readerStream.pipe(writerStream);

console.log("Program Ended");