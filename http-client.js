// import the http module
const http = require('http');

// get the URL from the command line arguments
const url = process.argv[2];

// make an HTTP GET request to the specified URL
http.get(url, (response) => {
    // set the response encoding to UTF-8
    response.setEncoding('utf8');

    // log the response data to the console as it is received
    response.on('data', console.log);

    // handle any errors that occur during the response
    response.on('error', console.error);
}).on('error', console.error);
