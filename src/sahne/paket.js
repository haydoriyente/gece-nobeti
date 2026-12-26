// npm run sahne: karakter ağlarını public/js/kar.bin dosyasına yazar
import { writeFileSync } from 'node:fs';
import { paketle } from './karakter.js';
const b = Buffer.from(paketle()); writeFileSync('public/js/kar.bin', b); console.log('kar.bin', (b.length / 1024).toFixed(0), 'KB');
