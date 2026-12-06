function escapeHtml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function downloadContentAsHtml(content) {
  if (!content) return;

  let html = '';
  if (content.mode === 'html5' && content.htmlContent) {
    html = content.htmlContent;
  } else {
    const safeJson = JSON.stringify(content).replace(/</g, '\\u003c');
    html = `<!DOCTYPE html>
<html lang="tr">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>${escapeHtml(content.title)}</title>
<style>
  body { font-family: system-ui, -apple-system, sans-serif; max-width: 860px; margin: 24px auto; padding: 16px; background: #f8fafc; color: #0f172a; line-height: 1.6; }
  .card { background: #fff; border: 1px solid #e2e8f0; border-radius: 14px; padding: 20px; margin-bottom: 16px; box-shadow: 0 2px 8px rgba(15,23,42,.05); }
  .meta { font-size: 0.9rem; color: #475569; margin-bottom: 12px; }
  button { padding: 10px 16px; border-radius: 10px; border: 1px solid #cbd5e1; background: #fff; cursor: pointer; font-size: 1rem; margin: 4px; }
  button:hover, button:focus-visible { border-color: #2563eb; outline: 3px solid rgba(37,99,235,.25); }
  .primary { background: #2563eb; color: #fff; border-color: #2563eb; }
  .ok { background: #dcfce7; border-color: #16a34a; color: #166534; }
  .bad { background: #fee2e2; border-color: #dc2626; color: #991b1b; }
</style>
</head>
<body>
  <div class="card">
    <h1>${escapeHtml(content.title)}</h1>
    <div class="meta">${escapeHtml(content.levelLabel || '')} • ${escapeHtml(content.grade || '')} • ${escapeHtml(content.subject || '')}</div>
    <p><strong>MEB Kazanımı:</strong> ${escapeHtml(content.outcome || '')}</p>
  </div>
  <div id="app" class="card"></div>
  <script>
    const content = ${safeJson};
    const app = document.getElementById('app');
    const p = content.payload || {};
    app.innerHTML = '<p>' + (p.instructions || '') + '</p><pre style="white-space:pre-wrap;background:#f1f5f9;padding:12px;border-radius:8px;">' + JSON.stringify(p, null, 2) + '</pre>';
  </script>
</body>
</html>`;
  }

  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  const slug = (content.title || 'etkinlik')
    .toLowerCase()
    .replace(/[^a-z0-9ğüşıöç]+/gi, '-')
    .replace(/^-+|-+$/g, '');
  a.href = url;
  a.download = `${slug || 'etkinlik'}.html`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
