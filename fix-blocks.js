import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const blocksDir = path.join(__dirname, 'extensions/cart-loyalty/blocks');
const files = fs.readdirSync(blocksDir).filter(f => f.endsWith('.liquid'));

files.forEach(file => {
  if (file === 'loyalty-cart-widget.liquid' || file === 'loyalty-app-embed.liquid') return;
  
  const filePath = path.join(blocksDir, file);
  let content = fs.readFileSync(filePath, 'utf-8');
  
  // Remove {% render 'loyalty-css' %}
  content = content.replace(/\{%\s*render\s+'loyalty-css'\s*%\}\s*\r?\n?/, '');
  
  // Fix incorrect replacement if exists
  content = content.replace(/"target":\s*"section",`n\s*"stylesheet":\s*"loyalty-blocks\.css",/g, '"target": "section",\n  "stylesheet": "loyalty-blocks.css",');
  
  // Add stylesheet if not exists
  if (!content.includes('"stylesheet": "loyalty-blocks.css"')) {
    content = content.replace(/"target":\s*"section",/g, '"target": "section",\n  "stylesheet": "loyalty-blocks.css",');
  }
  
  fs.writeFileSync(filePath, content);
  console.log('Fixed', file);
});
