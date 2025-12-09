const path = require('path');

function fileInfo(filePath) {
    return {
        fileName: path.basename(filePath),
        namenoExt: path.parse(filePath),
        extension: path.extname(filePath),
        locatedFolder: path.dirname(filePath)
    }
}

const result = fileInfo("C:/projects/app/index.js");
console.log(result);

