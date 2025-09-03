const path = require('path');

// callback function
setTimeout(function () {
  console.log('This prints after 1000 ms');
}, 1000);

const fpath = path.join(__dirname, '..', 'input.txt')

// blocking code
const fs = require("fs");
const data = fs.readFileSync(fpath);

console.log(data.toString());

let i = 1;
while (i <=5) {
  console.log("The number is " + i);
  i++;
}

// non blocking code
fs.readFile(fpath, function (err, data) {
  if (err) return console.error(err);
  console.log(data.toString());
});