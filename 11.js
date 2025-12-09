const fs = require('fs');
const path = require('path');

const filePath = path.join('data','info.txt');

if (!fs.existsSync('data')) fs.mkdirSync('data');

if (!fs.existsSync(filePath)){
    fs.writeFileSync(filePath,'Hello Node.js');
}


const text = fs.readFileSync(filePath,'utf-8')
console.log(text);

console.log(path.dirname(filePath));

