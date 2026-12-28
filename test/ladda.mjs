import fs from 'fs'; import { PNG } from 'pngjs'; import { setData } from '../src/bana.js'; const u = f => new URL('../public/bana/' + f, import.meta.url);
const h = PNG.sync.read(fs.readFileSync(u('hojd.png'))), k = PNG.sync.read(fs.readFileSync(u('klass.png'))), n = h.width * h.height, a = new Uint8Array(n), b = new Uint8Array(n), c = new Uint8Array(k.width * k.height); for (let i = 0; i < n; i++) { a[i] = h.data[i * 4]; b[i] = h.data[i * 4 + 1]; } for (let i = 0; i < c.length; i++) c[i] = k.data[i * 4];
setData(a, b, c, JSON.parse(fs.readFileSync(u('trad.json'))));
