const path = require('path');

function checkAbsolute (filePath) {
    return path.isAbsolute(filePath);
}

console.log(checkAbsolute("/users/test/a.js" ));
console.log(checkAbsolute("users/test/a.js"));
