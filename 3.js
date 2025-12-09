const os = require('os');

function formatUptime() {
    const totalseconds = os.uptime();

    const hours = Math.floor(totalseconds / 3600);
    const minutes = Math.floor((totalseconds % 3600) / 60 );
    const seconds = Math.floor(totalseconds % 60);

    const hh = String(hours).padStart(2, '0');
    const mm = String(minutes).padStart(2, '0');
    const ss = String(seconds).padStart(2, '0');

    return `${hh}:${mm}:${ss}`;
}

console.log("Uptime:",formatUptime);
