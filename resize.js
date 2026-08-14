import sharp from 'sharp';

async function main() {
  await sharp('src/assets/nazar-3d.png')
    .resize(1024, 1024, {
      fit: 'contain',
      background: { r: 0, g: 0, b: 0, alpha: 0 }
    })
    .toFile('app-icon.png');
}
main();
