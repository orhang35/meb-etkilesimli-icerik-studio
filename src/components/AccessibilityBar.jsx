import React, { useState } from 'react';
import {
  Contrast,
  Download,
  Maximize2,
  Minimize2,
  Package,
  Pencil,
  Trash2,
  Type,
  Volume2,
  VolumeX
} from 'lucide-react';
import { isTtsSupported, speakTurkish, stopSpeaking } from '../utils/tts';
import { downloadContentAsHtml } from '../utils/exportHtml';

export default function AccessibilityBar({
  a11y,
  setA11y,
  content,
  speechText,
  isFullscreen,
  onToggleFullscreen,
  onRename,
  onDelete
}) {
  const [speaking, setSpeaking] = useState(false);

  const handleSpeak = () => {
    if (speaking) {
      stopSpeaking();
      setSpeaking(false);
      return;
    }
    if (!speechText) return;
    setSpeaking(true);
    speakTurkish(speechText, () => setSpeaking(false));
  };

  const handleRenameClick = () => {
    if (!content) return;
    const nextTitle = window.prompt('İçeriğin yeni adını yazın:', content.title);
    if (nextTitle && nextTitle.trim() && nextTitle.trim() !== content.title) {
      onRename(content.id, nextTitle.trim());
    }
  };

  const handleDeleteClick = () => {
    if (!content) return;
    if (window.confirm(`"${content.title}" içeriğini silmek istediğinize emin misiniz?`)) {
      onDelete(content.id);
    }
  };

  return (
    <div className="a11y-bar" role="region" aria-label="Erişilebilirlik ve içerik araç çubuğu">
      <div className="a11y-group">
        {isTtsSupported() && (
          <button
            type="button"
            className={`btn btn-sm ${speaking ? 'btn-primary' : ''}`}
            onClick={handleSpeak}
            aria-pressed={speaking}
            title="Metni Türkçe sesli oku"
          >
            {speaking ? <VolumeX size={16} /> : <Volume2 size={16} />}
            {speaking ? 'Durdur' : 'Sesli Oku'}
          </button>
        )}

        <button
          type="button"
          className="btn btn-sm"
          onClick={() => setA11y((p) => ({ ...p, fontSize: Math.max(14, p.fontSize - 2) }))}
          aria-label="Yazı boyutunu küçült"
          title="Yazı boyutunu küçült"
        >
          A-
        </button>
        <button
          type="button"
          className="btn btn-sm"
          onClick={() => setA11y((p) => ({ ...p, fontSize: Math.min(24, p.fontSize + 2) }))}
          aria-label="Yazı boyutunu büyült"
          title="Yazı boyutunu büyült"
        >
          A+
        </button>

        <button
          type="button"
          className={`btn btn-sm ${a11y.highContrast ? 'btn-primary' : ''}`}
          onClick={() => setA11y((p) => ({ ...p, highContrast: !p.highContrast }))}
          aria-pressed={a11y.highContrast}
          title="Yüksek kontrast modu"
        >
          <Contrast size={16} />
          Kontrast
        </button>

        <button
          type="button"
          className={`btn btn-sm ${a11y.dyslexiaFont ? 'btn-primary' : ''}`}
          onClick={() => setA11y((p) => ({ ...p, dyslexiaFont: !p.dyslexiaFont }))}
          aria-pressed={a11y.dyslexiaFont}
          title="Disleksi dostu yazı tipi"
        >
          <Type size={16} />
          Disleksi Font
        </button>
      </div>

      {content && (
        <div className="a11y-group">
          <button type="button" className="btn btn-sm" onClick={onToggleFullscreen} title="Tam ekran aç/kapat">
            {isFullscreen ? <Minimize2 size={16} /> : <Maximize2 size={16} />}
            {isFullscreen ? 'Çık' : 'Tam Ekran'}
          </button>
          <button
            type="button"
            className="btn btn-sm"
            onClick={() => downloadContentAsHtml(content)}
            title="Tek dosya HTML olarak indir"
          >
            <Download size={16} />
            HTML İndir
          </button>
          <a
            href={`/api/contents/${encodeURIComponent(content.id)}/scorm`}
            className="btn btn-sm btn-primary"
            style={{ textDecoration: 'none' }}
            title="EBA / Moodle uyumlu SCORM 1.2 (.zip) paketi olarak indir"
          >
            <Package size={16} />
            SCORM (.zip)
          </a>
          <button type="button" className="btn btn-sm" onClick={handleRenameClick} title="İçeriği yeniden adlandır">
            <Pencil size={15} />
            Adlandır
          </button>
          <button type="button" className="btn btn-sm btn-danger" onClick={handleDeleteClick} title="İçeriği sil">
            <Trash2 size={15} />
            Sil
          </button>
        </div>
      )}
    </div>
  );
}
