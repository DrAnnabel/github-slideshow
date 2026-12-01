import { copyFileSync, mkdirSync, rmSync } from 'node:fs';
import { dirname } from 'node:path';

// Publish only the browser runtime; exclude upstream demos, tests and servers.
// Version 6 bundles fonts and the speaker view into the distribution assets.
const files = [
  'LICENSE', 'dist/reset.css', 'dist/reveal.css', 'dist/reveal.js',
  'dist/theme/moon.css', 'dist/plugin/markdown.js',
  'dist/plugin/highlight.js', 'dist/plugin/highlight/monokai.css',
  'dist/plugin/notes.js'
];
rmSync('assets/reveal', { recursive: true, force: true });
for (const file of files) {
  const target = `assets/reveal/${file}`;
  mkdirSync(dirname(target), { recursive: true });
  copyFileSync(`node_modules/reveal.js/${file}`, target);
}
