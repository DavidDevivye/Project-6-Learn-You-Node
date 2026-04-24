// import the http and through2-map modules
const http = require('http');
const map  = require('through2-map');

// get the port from the command line arguments
const port = Number(process.argv[2]);

// create an HTTP server that listens for POST requests and transforms the request body to uppercase
const server = http.createServer(function (request, response) {
  if (request.method !== 'POST') {
    return response.end('send me a POST\n');
  }

    // create a through2-map stream that converts the input to uppercase
    const uppercaser = map(function (chunk) {
    return chunk.toString().toUpperCase();
  });

  // pipe the request through the uppercaser stream and then to the response
  request.pipe(uppercaser).pipe(response);
});
// start the server and listen on the specified port
server.listen(port);