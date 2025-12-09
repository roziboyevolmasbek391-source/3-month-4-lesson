const fs = require('fs');
const os = require('os');

const info = {
    platform: os.platform(),
    cpus: os.cpus(),
    totalmem: os.totalmem()
};

fs.writeFileSync('system-info.json', JSON.stringify(info, null, 2));
