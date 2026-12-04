import { defineConfig } from 'vite';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const ocrFiles = {
  'ocr/worker.min.js': 'node_modules/tesseract.js/dist/worker.min.js',
  ...Object.fromEntries(['tesseract-core-lstm.wasm.js', 'tesseract-core-simd-lstm.wasm.js'].map(name =>
    [`ocr/core/${name}`, `node_modules/tesseract.js-core/${name}`])),
  ...Object.fromEntries(['chi_sim', 'eng'].map(lang =>
    [`ocr/lang/${lang}.traineddata.gz`, `node_modules/@tesseract.js-data/${lang}/4.0.0/${lang}.traineddata.gz`]))
};

export default defineConfig({
  base: './',
  plugins: [{
    name: 'local-ocr-assets',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const file = ocrFiles[decodeURIComponent(req.url.split('?')[0]).replace(/^\//, '')];
        if (!file) return next();
        res.setHeader('Content-Type', file.endsWith('.js') ? 'text/javascript' : 'application/octet-stream');
        res.end(readFileSync(resolve(file)));
      });
    },
    generateBundle() {
      for (const [fileName, path] of Object.entries(ocrFiles)) {
        this.emitFile({ type: 'asset', fileName, source: readFileSync(resolve(path)) });
      }
    }
  }]
});
