const fs = require("fs");
const zlib = require('zlib');
const path = require('path');

const fpath = path.join(__dirname, '..', 'input.txt')

// Compress the file input.txt to input.txt.gz
fs.createReadStream(fpath)
   .pipe(zlib.createGzip())
   .pipe(fs.createWriteStream('input.txt.gz'));
  
console.log("File Compressed.");