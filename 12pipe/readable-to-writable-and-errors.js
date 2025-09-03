const fs = require('fs')
const path = require('path');

const fpath = path.join(__dirname, '..', 'input.txt')

const readable = fs.createReadStream(fpath)
const writable = fs.createWriteStream('file2.txt')

readable.pipe(writable) // returns writable

readable.on('error', console.error)
writable.on('error', console.error)