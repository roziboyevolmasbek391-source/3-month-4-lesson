const fs = require('fs');

const dir = 'storage/images';

if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
    console.log("Papkalar yaratildi");
} else {
    console.log("Papkalar mavjud");
}
