const fs = require('fs');
const path = require('path');

const root = process.cwd();
const dist = path.join(root, 'dist');

function removeDir(dir) {
  if (!fs.existsSync(dir)) return;
  for (const entry of fs.readdirSync(dir)) {
    const entryPath = path.join(dir, entry);
    const stat = fs.statSync(entryPath);
    if (stat.isDirectory()) {
      removeDir(entryPath);
    } else {
      fs.unlinkSync(entryPath);
    }
  }
  fs.rmdirSync(dir);
}

function copyDirectory(source, target) {
  if (!fs.existsSync(source)) return;
  fs.mkdirSync(target, { recursive: true });

  for (const entry of fs.readdirSync(source)) {
    const srcPath = path.join(source, entry);
    const destPath = path.join(target, entry);
    const stat = fs.statSync(srcPath);

    if (stat.isDirectory()) {
      copyDirectory(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

function build() {
  if (fs.existsSync(dist)) {
    removeDir(dist);
  }

  fs.mkdirSync(dist, { recursive: true });
  fs.copyFileSync(path.join(root, 'index.html'), path.join(dist, 'index.html'));
  copyDirectory(path.join(root, 'css'), path.join(dist, 'css'));
  copyDirectory(path.join(root, 'js'), path.join(dist, 'js'));
  console.log('Build complete: dist/');
}

build();
