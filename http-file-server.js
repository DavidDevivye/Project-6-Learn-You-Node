// import the http and fs modules
const http = require('http');
const fs = require('fs');

// get the port and file path from the command line arguments
const port = Number(process.argv[2]);
const filePath = process.argv[3];

// create an HTTP server that serves the contents of the specified file
const server = http.createServer(function (request, response) {
  fs.createReadStream(filePath).pipe(response);
});

// start the server and listen on the specified port
server.listen(port);