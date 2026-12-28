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

const cards = [...home.matchAll(/href="(\/ai\/topics\/[a-z0-9-]+\/)"/g)];
if (!cards.length) throw new Error('Missing AI topic index');
for (const [, path] of cards) {
  const topic = readFileSync('dist' + path + 'index.html', 'utf8');
  for (const [, url, hash] of topic.matchAll(/href="(\/ai\/[a-z0-9-]+\/)(?:#([^"]+))?"/g)) {
    const article = readFileSync('dist' + url + 'index.html', 'utf8');
    if (hash && !article.includes('id="' + decodeURIComponent(hash) + '"')) {
      throw new Error('Broken reading link in ' + path + ': ' + url + '#' + hash);
    }
  }
}
