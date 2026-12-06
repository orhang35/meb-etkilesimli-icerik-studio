import JSZip from 'jszip';

function escapeXml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

const SCORM_BRIDGE_SCRIPT = `
<script>
(function () {
  if (window.__MEB_SCORM_BRIDGE__) return;
  window.__MEB_SCORM_BRIDGE__ = true;
  function findApi(win) {
    var tries = 0;
    while (win && !win.API && win.parent && win.parent !== win && tries < 8) {
      win = win.parent;
      tries++;
    }
    return win && win.API ? win.API : null;
  }
  try {
    var api = findApi(window) || (window.opener ? findApi(window.opener) : null);
    if (api) {
      api.LMSInitialize('');
      api.LMSSetValue('cmi.core.lesson_status', 'incomplete');
      api.LMSCommit('');
      window.addEventListener('beforeunload', function () {
        try {
          var status = api.LMSGetValue('cmi.core.lesson_status');
          if (!status || status === 'incomplete' || status === 'not attempted') {
            api.LMSSetValue('cmi.core.lesson_status', 'completed');
          }
          api.LMSCommit('');
          api.LMSFinish('');
        } catch (e) {}
      });
    }
  } catch (e) {}
})();
</script>`;

function buildFallbackTemplateHtml(content) {
  const safeJson = JSON.stringify(content).replace(/</g, '\\u003c');
  return `<!DOCTYPE html>
<html lang="tr">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>${escapeXml(content.title)}</title>
<style>
  body { font-family: system-ui, -apple-system, sans-serif; max-width: 900px; margin: 20px auto; padding: 16px; background: #f4f6fb; color: #111827; line-height: 1.55; }
  .card { background: #fff; border: 1px solid #dde3ee; border-radius: 14px; padding: 20px; margin-bottom: 14px; }
  h1 { margin: 0 0 8px 0; font-size: 1.4rem; }
  .meta { color: #4b5563; font-size: 0.9rem; margin-bottom: 8px; }
</style>
</head>
<body>
  <div class="card">
    <h1>${escapeXml(content.title)}</h1>
    <div class="meta">${escapeXml([content.levelLabel, content.grade, content.subject].filter(Boolean).join(' · '))}</div>
    <p><strong>MEB Öğrenme Çıktısı:</strong> ${escapeXml(content.outcome || '')}</p>
  </div>
  <div id="app" class="card"></div>
  <script>
    const content = ${safeJson};
    const p = content.payload || {};
    document.getElementById('app').innerHTML = '<p>' + (p.instructions || '') + '</p><pre style="white-space:pre-wrap;background:#f8fafc;padding:12px;border-radius:10px;">' + JSON.stringify(p, null, 2) + '</pre>';
  </script>
</body>
</html>`;
}

function buildImsManifest(content) {
  const safeTitle = escapeXml(content.title || 'MEB Etkileşimli Etkinlik');
  const safeDesc = escapeXml(
    [content.levelLabel, content.grade, content.subject, content.outcome].filter(Boolean).join(' - ')
  );
  const idSlug = String(content.id || 'meb-sco').replace(/[^a-zA-Z0-9_-]/g, '_');

  return `<?xml version="1.0" encoding="UTF-8"?>
<manifest identifier="MANIFEST_${idSlug}" version="1.0"
  xmlns="http://www.imsproject.org/xsd/imscp_rootv1p1p2"
  xmlns:adlcp="http://www.adlnet.org/xsd/adlcp_rootv1p2"
  xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">
  <metadata>
    <schema>ADL SCORM</schema>
    <schemaversion>1.2</schemaversion>
  </metadata>
  <organizations default="ORG_${idSlug}">
    <organization identifier="ORG_${idSlug}">
      <title>${safeTitle}</title>
      <item identifier="ITEM_${idSlug}" identifierref="RES_${idSlug}" isvisible="true">
        <title>${safeTitle}</title>
      </item>
    </organization>
  </organizations>
  <resources>
    <resource identifier="RES_${idSlug}" type="webcontent" adlcp:scormtype="sco" href="index_lms.html">
      <file href="index_lms.html" />
    </resource>
  </resources>
</manifest>
<!-- ${safeDesc} -->`;
}

export async function buildScormZipBuffer(content) {
  let html =
    content.mode === 'html5' && content.htmlContent
      ? content.htmlContent
      : buildFallbackTemplateHtml(content);

  // SCORM 1.2 köprüsü yoksa enjekte et
  if (!/LMSInitialize/.test(html)) {
    if (/<\/head>/i.test(html)) {
      html = html.replace(/<\/head>/i, `${SCORM_BRIDGE_SCRIPT}\n</head>`);
    } else {
      html = `${SCORM_BRIDGE_SCRIPT}\n${html}`;
    }
  }

  const zip = new JSZip();
  zip.file('imsmanifest.xml', buildImsManifest(content));
  zip.file('index_lms.html', html);

  return zip.generateAsync({ type: 'nodebuffer', compression: 'DEFLATE' });
}
