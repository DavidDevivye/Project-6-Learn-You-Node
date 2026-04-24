// import the http module
const http = require('http');

// get the port from the command line arguments
function parseTime(time) {
  return {
    hour: time.getHours(),
    minute: time.getMinutes(),
    second: time.getSeconds()
  };
}

// function to convert a Date object to a JSON object with the unixtime property
function unixTime(time) {
  return {
    unixtime: time.getTime()
  };
}

// function to write a JSON response with the specified payload
function writeJson(response, payload) {
  response.writeHead(200, { 'Content-Type': 'application/json' });
  response.end(JSON.stringify(payload));
}

// create an HTTP server that listens for requests and responds with JSON data based on the request URL
const server = http.createServer(function (request, response) {
  const parsedUrl = new URL(request.url, 'http://example.com');
  const iso = parsedUrl.searchParams.get('iso');
  const time = new Date(iso);
  let result;

  // determine the response based on the request URL
  if (parsedUrl.pathname === '/api/parsetime') {
    result = parseTime(time);
  } else if (parsedUrl.pathname === '/api/unixtime') {
    result = unixTime(time);
  }

  // if a valid response was generated, write it as JSON; otherwise, respond with a 404 status code
  if (result) {
    writeJson(response, result);
    return;
  }

  // if the request URL did not match any of the expected paths, respond with a 404 status code
  response.writeHead(404);
  response.end();
});

// start the server and listen on the specified port
server.listen(Number(process.argv[2]));