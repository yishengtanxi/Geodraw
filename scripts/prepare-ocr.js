import { copyFile, mkdir } from 'node:fs/promises';

const dest = 'public/ocr';
await mkdir(dest, { recursive: true });
for (const name of ['tesseract-core-lstm.wasm.js', 'tesseract-core-simd-lstm.wasm.js']) {
  await copyFile(`node_modules/tesseract.js-core/${name}`, `${dest}/${name}`);
}
await copyFile('node_modules/tesseract.js/dist/worker.min.js', `${dest}/worker.min.js`);
for (const lang of ['chi_sim', 'eng']) {
  await copyFile(`node_modules/@tesseract.js-data/${lang}/4.0.0_best_int/${lang}.traineddata.gz`, `${dest}/${lang}.traineddata.gz`);
}
