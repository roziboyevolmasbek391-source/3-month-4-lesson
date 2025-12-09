const os = require('os');

function getCpuModels() {
    const cpus = os.cpus();
    return cpus.map(cpu => cpu.model);
}

console.log("CPU Models:", getCpuModels());