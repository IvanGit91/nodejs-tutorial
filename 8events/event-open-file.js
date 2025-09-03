const fs = require('fs');
const path = require('path');

const fpath = path.join(__dirname, '..', 'input.txt')

const rs = fs.createReadStream(fpath);
rs.on('open', function () {
  console.log('The file is open');
});