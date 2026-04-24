// import the file system module
const fs = require('fs');
// read the file specified in the command line argument
let data = fs.readFileSync(process.argv[2]);
// convert the data to a string, split it by newlines, and count the number of lines
let lines = data.toString().split('\n');
console.log(lines.length - 1);