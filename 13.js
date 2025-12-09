const fs = require('fs');

fs.readdir("logs", (err, files) => {
    if (err) return console.log("Papkani topib bo‘lmadi");
    console.log(files.length);
});
