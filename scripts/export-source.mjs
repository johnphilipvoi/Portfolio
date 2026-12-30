import { readdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const exclude = new Set(['node_modules', 'dist', '.git', 'SOURCE_CODE.md', 'package-lock.json']);
const extensions = { '.jsx': 'jsx', '.js': 'javascript', '.mjs': 'javascript', '.css': 'css', '.html': 'html', '.svg': 'svg', '.json': 'json', '.md': 'markdown' };
const files = [];
async function collect(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    if (exclude.has(entry.name) || (entry.name.startsWith('.env') && entry.name !== '.env.example')) continue;
    const full = path.join(directory, entry.name);
    if (entry.isDirectory()) await collect(full);
    else if (extensions[path.extname(entry.name)] || ['.gitignore', '.env.example'].includes(entry.name)) files.push(full);
  }
}
await collect(root);
let output = '# Full project source\n\nSee `README.md` for install, EmailJS, customization, and deployment steps.\n\n';
for (const file of files.sort()) {
  const relative = path.relative(root, file).split(path.sep).join('/');
  const source = await readFile(file, 'utf8');
  const fence = '`'.repeat(Math.max(4, ...[...source.matchAll(/`+/g)].map((match) => match[0].length + 1)));
  output += `## \`${relative}\`\n\n${fence}${extensions[path.extname(file)] || 'text'}\n${source.trimEnd()}\n${fence}\n\n`;
}
await writeFile(path.join(root, 'SOURCE_CODE.md'), output);
console.log(`Exported ${files.length} full source files to SOURCE_CODE.md`);
