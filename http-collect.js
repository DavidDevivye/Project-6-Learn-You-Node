// import the http module
const http = require('http');

// get the URL from the command line arguments
const url = process.argv[2];

// make an HTTP GET request to the specified URL
http.get(url, function (response) {
    // set the response encoding to UTF-8
  response.setEncoding('utf8');

  let body = '';

  // log the response data to the console as it is received
  response.on('data', function (chunk) {
    body += chunk;
  });

  // when the response has ended, print the length of the response body and the body itself
  response.on('end', function () {
    console.log(body.length);
    console.log(body);
  });

  // handle any errors that occur during the response
  response.on('error', function (err) {
    console.error('Response error:', err.message);
  });
}).on('error', function (err) {
  console.error('Request error:', err.message);
});