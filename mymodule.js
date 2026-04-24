// imort file system and path modules
const fs = require('fs');
const path = require('path');

//function that takes a directory, an extension, and a callback function
module.exports = function (directory, extension, callback) {
    // read the contents of the directory
	fs.readdir(directory, function (err, files) {
        // handle any errors that occur during directory reading
		if (err) {
			callback(err);
			return;
		}
        // filter the list of files to include only those with the specified extension
		 files = files.filter(function (file) {
			return path.extname(file) === '.' + extension;
		});
        // call the callback with the filtered list of files
		callback(null, files);
	});
};
