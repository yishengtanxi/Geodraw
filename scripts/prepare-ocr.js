import { copyFile, mkdir } from 'node:fs/promises';

const dest = 'public/ocr';
await mkdir(dest, { recursive: true });
for (const stem of ['tesseract-core-lstm', 'tesseract-core-simd-lstm']) {
  for (const extension of ['.wasm.js', '.wasm']) {
    await copyFile(`node_modules/tesseract.js-core/${stem}${extension}`, `${dest}/${stem}${extension}`);
  }
}
await copyFile('node_modules/tesseract.js/dist/worker.min.js', `${dest}/worker.min.js`);
for (const lang of ['chi_sim', 'eng']) {
  await copyFile(`node_modules/@tesseract.js-data/${lang}/4.0.0_best_int/${lang}.traineddata.gz`, `${dest}/${lang}.traineddata.gz`);
}
