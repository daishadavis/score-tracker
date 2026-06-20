import fs from 'fs';

//Without Callback
console.log('Start');
fs.readFile('test.txt', 'utf-8', (err, res) => {
    err ? console.log(err) : console.log(res.toString());
})
console.log("End")

