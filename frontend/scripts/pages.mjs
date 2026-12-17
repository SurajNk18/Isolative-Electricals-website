import { readFile, writeFile, mkdir, copyFile } from 'node:fs/promises';
import { loadEnv } from 'vite';

const pages = JSON.parse(await readFile('src/routes.json', 'utf8'));
const template = await readFile('dist/index.html', 'utf8');
const url = loadEnv('production', process.cwd()).VITE_SITE_URL?.trim();
if (url && !/^https:\/\/[a-z0-9.-]+(:\d+)?\/?$/i.test(url)) {
  throw new Error('VITE_SITE_URL must be the HTTPS site origin without a path');
}
const origin = url ? new URL(url).origin : '';
const urls = [];
for (const [path, [name, description]] of Object.entries(pages)) {
  const hidden = ['/admin', '/404'].includes(path);
  const title = name + ' | Isolative Electricals';
  const canonical = origin + path;
  let html = template
    .replace(/<title>.*?<\/title>/, '<title>' + title + '</title>')
    .replace(/(<meta\s+(?:name|property)="(?:og:|twitter:)?description"\s+content=")[^"]*/g, '$1' + description)
    .replace(/(<meta\s+(?:name|property)="(?:og:|twitter:)title" content=")[^"]*/g, '$1' + title)
    .replace('rel="canonical" href="/"', 'rel="canonical" href="' + canonical + '"')
    .replace('property="og:url" content="/"', 'property="og:url" content="' + canonical + '"')
    .replaceAll('content="/share.jpg"', 'content="' + origin + '/share.jpg"');
  if (hidden) html = html.replace('index, follow', 'noindex, nofollow');
  else urls.push(canonical);
  if (path === '/') html = html.replace('</head>', '<link rel="preload" as="image" href="/assets/images/home_hero_substation_commissioning_1792663452657.webp" /></head>');
  if (html.split('content="' + description + '"').length !== 4 || !html.includes('rel="canonical" href="' + canonical + '"')) {
    throw new Error('Missing route metadata for ' + path);
  }
  const dir = path === '/' ? 'dist' : 'dist' + path;
  await mkdir(dir, { recursive: true });
  await writeFile(dir + '/index.html', html);
}
await copyFile('dist/404/index.html', 'dist/404.html');
for (const [alias, target] of [['our-equipment', 'equipment'], ['industries-we-serve', 'industries']]) {
  await mkdir('dist/' + alias, { recursive: true });
  await copyFile('dist/' + target + '/index.html', 'dist/' + alias + '/index.html');
}
let robots = 'User-agent: *\nAllow: /\n';
if (origin) {
  robots += 'Sitemap: ' + origin + '/sitemap.xml\n';
  await writeFile('dist/sitemap.xml', '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
    urls.map(loc => '<url><loc>' + loc + '</loc></url>').join('') + '</urlset>');
} else {
  console.warn('Preview build without sitemap. Set VITE_SITE_URL before public release.');
}
await writeFile('dist/robots.txt', robots);
for (const family of ['public-sans', 'plus-jakarta-sans', 'jetbrains-mono']) {
  await copyFile('node_modules/@fontsource-variable/' + family + '/LICENSE', 'dist/' + family + '-LICENSE.txt');
}
