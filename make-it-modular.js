// import the custom module
const mymodule = require('./mymodule');

// get the directory and extension from the command line arguments
const directory = process.argv[2];
const extension = process.argv[3];

// call the module function with the directory, extension, and a callback to handle the results
mymodule(directory, extension, function (err, files) {
	if (err) {
		return console.error('Error:', err);
	}
// print the list of files that match the specified extension
	files.forEach(function (file) {
		console.log(file);
	});
});
