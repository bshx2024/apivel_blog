#!/usr/bin/env node
/**
 * Ping Bing / Yandex IndexNow API for one or more blog slugs or full URLs.
 * Usage:
 *   bun scripts/ping_indexnow.cjs gpt-6-3-astra-api-pricing-specs-guide
 *   bun scripts/ping_indexnow.cjs https://apivel.com/blog/muse-ember-1-1-api-pricing-benchmarks-guide/
 */

const fs = require('fs');
const path = require('path');

function findIndexNowKey() {
  if (process.env.INDEXNOW_KEY) return process.env.INDEXNOW_KEY.trim();
  const publicDir = path.resolve(process.cwd(), 'public');
  const files = fs.readdirSync(publicDir);
  const match = files.find((f) => /^[a-f0-9]{32}\.txt$/i.test(f));
  if (!match) {
    throw new Error('No 32-char hex IndexNow key file (<key>.txt) found in public/.');
  }
  return fs.readFileSync(path.join(publicDir, match), 'utf8').trim();
}

function normalizeUrl(arg) {
  const s = arg.trim();
  if (s.startsWith('http://') || s.startsWith('https://')) {
    return s.endsWith('/') ? s : `${s}/`;
  }
  const cleanSlug = s.replace(/^\/?(blog\/)?/, '').replace(/\/$/, '');
  return `https://apivel.com/blog/${cleanSlug}/`;
}

async function main() {
  const args = process.argv.slice(2);
  if (args.length === 0) {
    console.error('Usage: bun scripts/ping_indexnow.cjs <slug-or-url> [...]');
    process.exit(1);
  }

  const key = findIndexNowKey();
  const keyLocation = `https://apivel.com/blog/${key}.txt`;
  const urlList = [...new Set(args.map(normalizeUrl))];

  const payload = {
    host: 'apivel.com',
    key,
    keyLocation,
    urlList,
  };

  console.log('Pinging IndexNow:', JSON.stringify(payload, null, 2));

  const res = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify(payload),
  });

  const text = await res.text();
  console.log(`IndexNow Response: HTTP ${res.status} ${res.statusText}`);
  if (text) console.log('Body:', text);

  if (res.status !== 200 && res.status !== 202) {
    process.exit(1);
  }
  console.log('✅ IndexNow submission accepted!');
}

main().catch((err) => {
  console.error('❌ IndexNow error:', err.message);
  process.exit(1);
});

