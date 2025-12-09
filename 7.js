const path = require('path');

function fileInfo(filePath) {
    return {
        namenoExt: path.parse(filePath),
    }
}

const result = fileInfo("/home/user/test/data.txt");
console.log(result);

