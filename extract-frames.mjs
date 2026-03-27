import ffmpegPath from 'ffmpeg-static';
import { execSync } from 'child_process';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const videoPath = path.join(__dirname, 'public', 'poster_reveal.mp4');
const outDir = path.join(__dirname, 'public', 'poster_reveal');

if (!fs.existsSync(outDir)) {
  fs.mkdirSync(outDir);
}

// Clean old files (both .jpg and .webp)
const oldFiles = fs.readdirSync(outDir);
for (const file of oldFiles) {
  fs.unlinkSync(path.join(outDir, file));
}

console.log('Extracting pristine WebP frames via FFmpeg (this may take a minute depending on video length)...');
// -q:v 85 = Great webp quality
// -lossless 0 = Lossy compression (smaller)
// -c:v libwebp = WebP encoder
try {
  execSync(`"${ffmpegPath}" -i "${videoPath}" -vcodec libwebp -lossless 0 -qscale 80 -preset default -loop 0 -an -vsync 0 "${path.join(outDir, '%05d.webp')}"`, { stdio: 'inherit' });
} catch (e) {
  console.error('Error extracting frames', e);
}

const extracted = fs.readdirSync(outDir).filter(f => f.endsWith('.webp'));
console.log(`\n✅ Successfully extracted ${extracted.length} high-quality frames into public/poster_reveal/`);
