// Next.js writes the pages, then the finished ones go to dist, which is what the address serves.
// They have no scripts in the browser at all: words, one stylesheet and one font.
import { execSync } from 'node:child_process';
import { cpSync, mkdirSync, readFileSync as r, readdirSync, rmSync, writeFileSync as w } from 'node:fs';
execSync('npx next build', { stdio: 'inherit', env: { ...process.env, NEXT_TELEMETRY_DISABLED: '1' } });
rmSync('dist', { recursive: true, force: true }); mkdirSync('dist');
for (const f of ['index.html', '404.html'])
  w('dist/' + f, r('out/' + f, 'utf8').replace(/<script[^>]*>[\s\S]*?<\/script>/g, '').replace(/<link[^>]*as="script"[^>]*>/g, '').replace(/<!--[\s\S]*?-->/g, '').replace(/<div hidden="">\s*<\/div>/g, ''));
for (const f of ['icon.svg', 'favicon.ico', 'icon-180.png', 'share.png']) cpSync('out/' + f, 'dist/' + f);
for (const d of ['chunks', 'media']) for (const f of readdirSync('out/_next/static/' + d)) if (!f.endsWith('.js')) cpSync(`out/_next/static/${d}/${f}`, `dist/_next/static/${d}/${f}`);
// Only the real site's build sets SITE_URL. Any other copy asks search engines to stay away.
const live = !!process.env.SITE_URL;
w('dist/robots.txt', `User-agent: *\n${live ? 'Allow' : 'Disallow'}: /\n`);
w('dist/_headers', r('_headers', 'utf8').replace(/  X-Robots-Tag.*\n/, (l) => (live ? '' : l)));
