// import the file system and path modules
const fs = require('fs');
const path = require('path');

// get the folder and extension from the command line arguments
const folder = process.argv[2];
const extension = '.' + process.argv[3];

// read the contents of the folder
fs.readdir(folder, (err, list) => {
    // handle any errors that occur during folder reading
    if (err) {
        console.error(err);
        return;
    }
    // filter the list of files and print those that have the specified extension
    list.forEach(file => {
        if (path.extname(file) === extension) {
            console.log(file);
        }
    });
});