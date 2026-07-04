const fs = require('fs');
const path = require('path');

function replaceInFile(filePath) {
    let content = fs.readFileSync(filePath, 'utf8');
    
    // Replace text Doner Kebab / Sakura
    content = content.replace(/Doner Kebab/g, 'Street Döner');
    content = content.replace(/DONER KEBAB/g, 'STREET DÖNER');
    content = content.replace(/doner\.kebab\.kz/g, 'street.doner.kz');
    content = content.replace(/sakura\.sushi\.kz/g, 'street.doner.kz');
    content = content.replace(/Sakura Sushi/g, 'Street Döner');
    content = content.replace(/SAKURA SUSHI/g, 'STREET DÖNER');
    content = content.replace(/Premium shawarma/g, 'Premium Street Food');

    fs.writeFileSync(filePath, content, 'utf8');
}

function processDirectory(dirPath) {
    const entries = fs.readdirSync(dirPath, { withFileTypes: true });
    for (const entry of entries) {
        const fullPath = path.join(dirPath, entry.name);
        if (entry.isDirectory()) {
            processDirectory(fullPath);
        } else if (entry.isFile() && (fullPath.endsWith('.tsx') || fullPath.endsWith('.ts') || fullPath.endsWith('.css'))) {
            replaceInFile(fullPath);
        }
    }
}

processDirectory(path.join(__dirname, 'app'));
console.log('Text replacement complete.');
