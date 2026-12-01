import { defineConfig } from 'vite';
import pug from 'pug';
import * as content from './src/data/content.js';

// index.html у корені майже порожній, весь HTML збирається з pug.
// Цей маленький плагін підміняє вміст index.html на результат компіляції pug.
function pugPage() {
  return {
    name: 'pug-page',
    transformIndexHtml: {
      order: 'pre',
      handler() {
        return pug.renderFile('src/pug/index.pug', { ...content });
      },
    },
    // щоб при зміні .pug файлів сторінка перезавантажувалась
    handleHotUpdate({ file, server }) {
      if (file.endsWith('.pug')) {
        server.ws.send({ type: 'full-reload' });
      }
    },
  };
}

export default defineConfig({
  // назва репозиторію для GitHub Pages
  base: '/landing-bose/',
  plugins: [pugPage()],
  build: {
    // щоб esbuild не "понижував" @layer
    cssTarget: ['chrome99', 'safari15.4', 'firefox97'],
  },
});
