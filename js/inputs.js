/* 文字输入保持原流程；图片使用浏览器本地 Tesseract OCR。
 * 平台契约未提供语音转写，语音入口已停用。
 */
(function () {
  'use strict';

  function createVoice() {
    return { supported: false, toggle: function () {} };
  }

  function ocrImage(file, onProgress) {
    return import('tesseract.js').then(function (module) {
      return module.default.recognize(file, 'chi_sim+eng', {
        workerPath: new URL(import.meta.env.BASE_URL + 'ocr/worker.min.js', window.location.href).href,
        corePath: new URL(import.meta.env.BASE_URL + 'ocr/core', window.location.href).href,
        langPath: new URL(import.meta.env.BASE_URL + 'ocr/lang', window.location.href).href,
        logger: function (m) {
          if (m.status === 'recognizing text') onProgress(Math.round(m.progress * 100));
          else onProgress(-1);
        }
      });
    }).then(function (res) {
      return res.data.text
        .replace(/\n{2,}/g, '\n')
        .replace(/[ \t]+/g, ' ')
        .trim();
    });
  }

  window.GEO_INPUTS = { createVoice: createVoice, ocrImage: ocrImage };
})();
