import { copyFileSync, mkdirSync } from 'node:fs';
import { dirname } from 'node:path';

// Publish only the browser runtime; exclude upstream demos, tests and servers.
const files = [
  'LICENSE', 'dist/reset.css', 'dist/reveal.css', 'dist/reveal.js',
  'dist/theme/moon.css',
  'dist/theme/fonts/league-gothic/league-gothic.css',
  'dist/theme/fonts/league-gothic/league-gothic.eot',
  'dist/theme/fonts/league-gothic/league-gothic.ttf',
  'dist/theme/fonts/league-gothic/league-gothic.woff',
  'plugin/markdown/markdown.js', 'plugin/highlight/highlight.js',
  'plugin/highlight/monokai.css', 'plugin/notes/notes.js',
  'plugin/notes/speaker-view.html'
];
for (const file of files) {
  const target = `assets/reveal/${file}`;
  mkdirSync(dirname(target), { recursive: true });
  copyFileSync(`node_modules/reveal.js/${file}`, target);
}
