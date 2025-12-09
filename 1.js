const os = require('os');

function getRamUsage(){
    const total = os.totalmem();
    const free = os.freemem();
    const used = total - free;
    
    const percent = (used / total) * 100;

    return percent.toFixed(2);
}

console.log(`Ram ishlatiliwi: ${getRamUsage()}%`);
