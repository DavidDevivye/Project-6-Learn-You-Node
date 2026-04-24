// import the http module
const http = require('http');

// get the URLs from the command line arguments
const urls = process.argv.slice(2, 5);
const results = [];
let completed = 0;

// function to print the results in the correct order
function printResults() {
  results.forEach(function (result) {
    console.log(result);
  });
}

// function to make an HTTP GET request for a given index
function collect(index) {
    // make an HTTP GET request to the URL at the specified index
  http.get(urls[index], function (response) {
    // set the response encoding to UTF-8
    response.setEncoding('utf8');

    let body = '';

    // log the response data to the console as it is received
    response.on('data', function (chunk) {
      body += chunk;
    });

    // when the response has ended, store the result and check if all requests have completed
    response.on('end', function () {
      results[index] = body;
      completed += 1;

      // if all requests have completed, print the results
      if (completed === urls.length) {
        printResults();
      }
    });

    // handle any errors that occur during the response
    response.on('error', function (err) {
      console.error('Response error:', err.message);
    });
  }).on('error', function (err) {
    console.error('Request error:', err.message);
  });
}

// loop through the URLs and call the collect function for each index
for (let index = 0; index < urls.length; index += 1) {
  collect(index);
}