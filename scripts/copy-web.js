// 웹앱 파일을 www/ 로 복사합니다 (Capacitor가 www/ 를 앱에 담습니다).
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..'), out = path.join(root, 'www');
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });
for (const f of ['index.html', 'app.js', 'words.js', 'style.css', 'manifest.json', 'sw.js'])
  fs.copyFileSync(path.join(root, f), path.join(out, f));
fs.cpSync(path.join(root, 'icons'), path.join(out, 'icons'), { recursive: true });
console.log('www/ 준비 완료');
