const path = require('path');

function resultNormalize (filePath) {
    return path.normalize(filePath)
}

console.log(resultNormalize("users//jakhongir///desktop/project//index.js"));
