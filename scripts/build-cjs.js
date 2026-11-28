// Pravi CommonJS verziju (dist/index.cjs) iz src/index.js, za require().
import fs from 'node:fs';
const src = fs.readFileSync(new URL('../src/index.js', import.meta.url), 'utf8');
const imena = [...src.matchAll(/^export (?:function|const) (\w+)/gm)].map(m => m[1]);
const cjs = src.replace(/^export (function|const) /gm, '$1 ') + `\nmodule.exports = { ${imena.join(', ')} };\n`;
fs.mkdirSync(new URL('../dist/', import.meta.url), { recursive: true });
fs.writeFileSync(new URL('../dist/index.cjs', import.meta.url), cjs);
console.log('dist/index.cjs:', imena.join(', '));
