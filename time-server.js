// import the net module
const net = require('net');

// function to zero-pad a value to two digits
function zeroFill(value) {
  return String(value).padStart(2, '0');
}

// function to format a date as "YYYY-MM-DD HH:MM"
function formatDate(date) {
  return date.getFullYear() +
    '-' + zeroFill(date.getMonth() + 1) +
    '-' + zeroFill(date.getDate()) +
    ' ' + zeroFill(date.getHours()) +
    ':' + zeroFill(date.getMinutes());
}

// create a TCP server that listens for connections and sends the formatted date to the client
const server = net.createServer(function (socket) {
  socket.end(formatDate(new Date()) + '\n');
});

// start the server and listen on the port specified in the command line argument
server.listen(Number(process.argv[2]));