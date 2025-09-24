const fs = require('fs');
const path = require('path');

const buildDir = './build';
const filesToCopy = [
    'bootstrap.js',
    'chrome.manifest',
    'manifest.json',
    'prefs.js',
    'chrome/',
    'src/'
];

function copyRecursive(src, dest) {
    const stats = fs.statSync(src);
    
    if (stats.isDirectory()) {
        if (!fs.existsSync(dest)) {
            fs.mkdirSync(dest, { recursive: true });
        }
        
        const files = fs.readdirSync(src);
        files.forEach(file => {
            copyRecursive(path.join(src, file), path.join(dest, file));
        });
    } else {
        fs.copyFileSync(src, dest);
    }
}

if (fs.existsSync(buildDir)) {
    fs.rmSync(buildDir, { recursive: true });
}
fs.mkdirSync(buildDir);

filesToCopy.forEach(file => {
    const srcPath = path.resolve(file);
    const destPath = path.resolve(buildDir, file);
    
    if (fs.existsSync(srcPath)) {
        copyRecursive(srcPath, destPath);
        console.log(`Copied ${file}`);
    }
});

console.log('Build complete!');