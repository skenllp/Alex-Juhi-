#!/usr/bin/env node
/* Usage: node set-site-url.js https://your-final-domain.com
   Rewrites the deployment URL used by canonical / Open Graph / Twitter tags in index.html. */
const fs = require('fs');
const next = (process.argv[2] || '').replace(/\/+$/, '');
if (!/^https?:\/\/[^\s/]+/.test(next)) { console.error('Provide a full URL, e.g. https://alexandjuhi.com'); process.exit(1); }
let html = fs.readFileSync('index.html', 'utf8');
const m = html.match(/<link rel="canonical" href="([^"]+?)\/">/);
if (!m) { console.error('canonical tag not found'); process.exit(1); }
html = html.split(m[1]).join(next);
fs.writeFileSync('index.html', html);
console.log('Site URL updated: ' + m[1] + ' -> ' + next);
