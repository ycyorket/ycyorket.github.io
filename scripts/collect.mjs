import { cpSync, existsSync, readFileSync } from 'node:fs';

for (const entry of ['portal', 'asset', 'blogs', 'script', 'style', 'archive.html', 'bloglist.html']) {
  cpSync(entry, 'dist/' + entry, { recursive: true });
}
const home = readFileSync('dist/index.html', 'utf8');
for (const marker of ['AI 观察', '旅行', 'data-feed="ai"', 'data-feed="travel"', '/archive.html']) {
  if (!home.includes(marker)) throw new Error('Missing homepage element: ' + marker);
}
for (const page of readFileSync('bloglist.html', 'utf8').matchAll(/href="(blogs\/[^"]+)"/g)) {
  if (!existsSync('dist/' + page[1])) throw new Error('Missing archive page: ' + page[1]);
}
