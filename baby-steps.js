let sum = 0;
//skip the first two arguments, which are 'node' and the file path
for (let i = 2; i < process.argv.length; i++) {
    sum += Number(process.argv[i]);
}
console.log(sum);