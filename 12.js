const fs = require('fs');
const path = require('path');
const os = require('os');

const home = os.homedir();
const setingsPath = path.join(home, 'settings.json'); 

fs.writeFileSync(setingsPath,JSON.stringify({ theme: "dark" }, null, 2))

console.log(path.extname("example.backup.data.txt"));
console.log(home);




