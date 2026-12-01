// Беремо оригінали з src/images/source і робимо AVIF + WebP + JPG різної ширини
// у public/img. Запуск: npm run images
import { readdir, mkdir } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const SOURCE = 'src/images/source';
const OUTPUT = 'public/img';
// ці ширини мають збігатися зі списком у src/pug/mixins/picture.pug
const WIDTHS = [480, 960, 1600];

await mkdir(OUTPUT, { recursive: true });

const files = (await readdir(SOURCE)).filter((f) => /\.(jpe?g|png)$/i.test(f));

for (const file of files) {
  const name = path.parse(file).name;

  for (const width of WIDTHS) {
    const image = sharp(path.join(SOURCE, file)).resize({ width });

    await image.clone().avif({ quality: 55 }).toFile(`${OUTPUT}/${name}-${width}.avif`);
    await image.clone().webp({ quality: 75 }).toFile(`${OUTPUT}/${name}-${width}.webp`);
    await image
      .clone()
      .jpeg({ quality: 78, mozjpeg: true })
      .toFile(`${OUTPUT}/${name}-${width}.jpg`);
  }
  console.log('done:', file);
}
