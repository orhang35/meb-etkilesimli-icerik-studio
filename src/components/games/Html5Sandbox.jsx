import React, { useMemo } from 'react';

export default function Html5Sandbox({ htmlContent, title, a11y }) {
  const enhancedHtml = useMemo(() => {
    if (!htmlContent) return '';
    const origin = typeof window !== 'undefined' ? window.location.origin : 'http://localhost:3001';

    // Yapay zekanın kendi eklediği çakışan importmap veya base etiketlerini temizle
    const cleanedHtml = htmlContent
      .replace(/<script[^>]*type=["']importmap["'][^>]*>[\s\S]*?<\/script>/gi, '')
      .replace(/<base[^>]*>/gi, '');

    const localRuntimeHead = `
<base href="${origin}/" />
<script type="importmap">
{
  "imports": {
    "three": "${origin}/libs/three/build/three.module.js",
    "three/addons/": "${origin}/libs/three/examples/jsm/"
  }
}
</script>
<script>
  window.addEventListener('error', function (e) {
    var box = document.getElementById('__runtime_err__');
    if (!box) {
      box = document.createElement('div');
      box.id = '__runtime_err__';
      box.style.cssText = 'position:fixed;bottom:12px;left:12px;right:12px;z-index:99999;background:#fee2e2;color:#991b1b;border:2px solid #dc2626;border-radius:10px;padding:10px 14px;font:600 13px system-ui,sans-serif;';
      document.body && document.body.appendChild(box);
    }
    box.textContent = 'Etkinlik çalışma hatası: ' + (e.message || 'Bilinmeyen hata');
  });
</script>
<style>
  html, body {
    font-size: ${a11y.fontSize}px !important;
    ${a11y.dyslexiaFont ? "font-family: 'Comic Sans MS', 'Trebuchet MS', Verdana, sans-serif !important; letter-spacing: 0.04em !important; word-spacing: 0.14em !important;" : ''}
    ${a11y.highContrast ? 'background: #000000 !important; color: #ffffff !important;' : ''}
  }
  ${
    a11y.highContrast
      ? '* { border-color: #facc15 !important; } button, input, select { background: #111 !important; color: #facc15 !important; border: 2px solid #facc15 !important; }'
      : ''
  }
</style>`;

    if (/<head[^>]*>/i.test(cleanedHtml)) {
      return cleanedHtml.replace(/<head[^>]*>/i, (match) => `${match}\n${localRuntimeHead}`);
    }
    return `${localRuntimeHead}\n${cleanedHtml}`;
  }, [htmlContent, a11y.fontSize, a11y.dyslexiaFont, a11y.highContrast]);

  return (
    <iframe
      title={title || 'Etkileşimli HTML5 / 2B / 3B Etkinlik'}
      srcDoc={enhancedHtml}
      className="html5-frame"
      sandbox="allow-scripts allow-forms allow-same-origin"
    />
  );
}
