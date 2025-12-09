const path = require('path');

function makeAbsolute (...parts) {
    return path.resolve("/home/user", ...parts);
}

const absPath = makeAbsolute("project","src","utils","helper.js");
console.log(absPath);
