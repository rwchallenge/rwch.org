import assert from 'node:assert/strict';
import { existsSync, globSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const pages = globSync('**/*.html', { cwd: 'dist' });
const sitemap = readFileSync('dist/sitemap-0.xml', 'utf8');

assert.match(
  readFileSync('dist/robots.txt', 'utf8'),
  /Sitemap: https:\/\/rwch\.org\/sitemap-index\.xml/,
);

for (const path of [
  'index.html',
  'teams/football/index.html',
  'resources/people/index.html',
  'actions/2023/smokeonthewater/index.html',
]) {
  assert.ok(existsSync(join('dist', path)), path);
}

for (const path of pages) {
  const html = readFileSync(join('dist', path), 'utf8');

  if (!html.includes('<main')) {
    continue;
  }

  const url =
    'https://rwch.org/' +
    path.replaceAll('\\', '/').replace(/index\.html$/, '');

  assert.ok(html.includes('rel="canonical" href="' + url + '"'), path);
  assert.ok(sitemap.includes('<loc>' + url + '</loc>'), path);

  assert.doesNotMatch(
    html,
    /<meta property="og:title" content="(?:undefined)?"/,
  );

  for (const [, src] of html.matchAll(/<img\b[^>]*?\ssrc="(\/[^"]+)"/g)) {
    assert.ok(
      existsSync(join('dist', decodeURIComponent(src.split('?')[0]))),
      path + ' → ' + src,
    );
  }
}
