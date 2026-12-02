const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '..', 'docs', 'api', 'libretranslate-api.info.mdx');

if (fs.existsSync(filePath)) {
  const content = fs.readFileSync(filePath, 'utf8');
  const updated = content.replace(/sidebar_label:\s*["']?Introduction["']?/, 'sidebar_label: Обзор API');
  fs.writeFileSync(filePath, updated, 'utf8');
  console.log('Локализация Introduction -> Обзор API выполнена.');
}
