import { mkdir, readFile, rename, writeFile } from 'node:fs/promises';
import { createHash, randomUUID } from 'node:crypto';
import sharp from 'sharp';

const [, , file, caption] = process.argv;
const title = caption?.trim();
if (!file || !title || title.length > 64) {
  throw new Error('Usage: npm run feed:publish -- "photo.jpg" "Caption up to 64 characters"');
}

const posts = JSON.parse(await readFile('public/feed.json', 'utf8'));
const photo = sharp(file);
const { format } = await photo.metadata();
if (!['jpeg', 'png', 'webp'].includes(format)) throw new Error('Use a JPEG, PNG or WebP photo.');
const bytes = await photo.rotate().resize(1440, 1440, { fit: 'inside', withoutEnlargement: true })
  .webp({ quality: 85 }).toBuffer();
const id = createHash('sha256').update(bytes).digest('hex').slice(0, 24);
const image = '/feed/' + id + '.webp';
await mkdir('public/feed', { recursive: true });
await writeFile('public' + image, bytes);
const next = [{ title, image }, ...posts.filter(post => post.image !== image)].slice(0, 5);
const temp = 'public/feed-' + randomUUID() + '.tmp';
await writeFile(temp, JSON.stringify(next, null, 2) + '\n');
await rename(temp, 'public/feed.json');
console.log('Local feed updated. Deploy public/feed.json and public' + image + ' with the storefront.');
