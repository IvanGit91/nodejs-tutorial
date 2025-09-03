const fs = require('fs');
const path = require('path');

const fpath = path.join(__dirname, '..', 'input.txt')

console.log("Reading synchronously");
data = fs.readFileSync(fpath);
console.log(data.toString());

console.log("Reading asynchronously");
fs.readFile(fpath, function (err, data) {
  if (err) {
    return console.error(err);
  }
  console.log("Asynchronous read: " + data.toString());
});
console.log('Read operation complete.');