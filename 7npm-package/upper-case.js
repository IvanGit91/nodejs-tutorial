const http = require('http');
http.createServer(async function (req, res) {
  const { upperCase } = await import("upper-case");
  res.writeHead(200, {'Content-Type': 'text/html'});
  res.write(upperCase("Hello World!"));
  res.end();
}).listen(8080);