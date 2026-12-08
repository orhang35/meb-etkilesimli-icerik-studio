import React, { useState } from 'react';
import { Check, Palette, Play, Sparkles, X } from 'lucide-react';
import { STAGE_THEMES } from '../../shared/stageThemes';

const DEMO_LABELS = {
  eba_classic: '5. Sınıf Fen · Güneş, Dünya ve Ay',
  cyber_lab: '5. Sınıf Bilişim · Donanım & Yazılım',
  science_nature: '4. Sınıf Fen · Maddenin Hâlleri',
  warm_story: '7. Sınıf Sosyal · Empati ve İletişim',
  math_studio: '4. Sınıf Matematik · Kesirler',
  skill_frontend_design: '8. Sınıf İnkılap · Millî Mücadele (Editoryal)',
  skill_canvas_design: '6. Sınıf Fen · Canlı 60 FPS Dalga Gözlemevi',
  skill_threejs: '7. Sınıf Fen · Gerçek 3B WebGL Atom Modeli',
  skill_meb_svg_stage: '5. Sınıf Bilişim · Çok Katmanlı Akıllı Şehir SVG'
};

export default function TemplateGallery({ selectedThemeId, onSelectTheme }) {
  const [demoTheme, setDemoTheme] = useState(null);

  return (
    <div className="card">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12, marginBottom: 18, flexWrap: 'wrap' }}>
        <div>
          <h1 style={{ margin: '0 0 6px 0', fontSize: '1.45rem', display: 'flex', alignItems: 'center', gap: 10 }}>
            <Palette size={24} />
            Sahne Şablonları Galerisi (5 Klasik + 4 Skill Şablonu)
          </h1>
          <p style={{ margin: 0, color: 'var(--text-muted)' }}>
            Her şablonun <strong>▶ Canlı Örneği Dene</strong> butonuna tıklayarak içerik üretmeden önce birebir oynanabilir 16:9 demosunu deneyebilir, beğendiğinizi seçip üretime geçebilirsiniz.
          </p>
        </div>
        <span className="pill pill-primary">{STAGE_THEMES.length} Canlı Demolu Şablon</span>
      </div>

      <div className="template-gallery-grid">
        {STAGE_THEMES.map((theme) => {
          const isSelected = selectedThemeId === theme.id;
          return (
            <article
              key={theme.id}
              className={`template-gallery-card ${isSelected ? 'is-selected' : ''}`}
            >
              <div
                className="template-svg-preview"
                onClick={() => setDemoTheme(theme)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setDemoTheme(theme);
                  }
                }}
                title="Canlı oynanabilir örneği açmak için tıklayın"
                aria-label={`${theme.name} canlı örneğini aç`}
                dangerouslySetInnerHTML={{ __html: theme.previewSvg }}
              />

              <div className="template-card-body">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                  <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                    {theme.skillName && <span className="pill" style={{ background: '#fef3c7', borderColor: '#f59e0b', color: '#92400e' }}>★ SKILL</span>}
                    <span className="pill pill-primary">{theme.layoutLabel}</span>
                  </div>
                  <div className="palette-dots" aria-label="Renk paleti">
                    {theme.palette.map((hex, i) => (
                      <span
                        key={i}
                        className="palette-dot"
                        style={{ backgroundColor: hex }}
                        title={hex}
                      />
                    ))}
                  </div>
                </div>

                <h2 style={{ margin: '6px 0 4px 0', fontSize: '1.08rem' }}>{theme.name}</h2>
                <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--primary)', marginBottom: 4 }}>
                  Hazır Örnek: {DEMO_LABELS[theme.id] || 'MEB Canlı Demo'}
                </div>
                <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--text-muted)', flex: 1 }}>
                  {theme.description}
                </p>

                <div style={{ display: 'flex', gap: 8, marginTop: 10 }}>
                  <button
                    type="button"
                    className="btn btn-sm"
                    onClick={() => setDemoTheme(theme)}
                  >
                    <Play size={15} />
                    Canlı Örneği Dene
                  </button>
                  <button
                    type="button"
                    className="btn btn-sm btn-primary"
                    style={{ flex: 1 }}
                    onClick={() => onSelectTheme(theme.id, true)}
                  >
                    {isSelected ? <Check size={15} /> : <Sparkles size={15} />}
                    {isSelected ? 'Seçili — Üretime Geç' : 'Bu Şablonu Seç'}
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {demoTheme && (
        <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label={`${demoTheme.name} Canlı Demo`}>
          <div className="modal-card" style={{ maxWidth: 1120, width: '96vw' }}>
            <div className="modal-header">
              <div>
                <h2 style={{ margin: 0, display: 'flex', alignItems: 'center', gap: 8 }}>
                  <Play size={18} />
                  {demoTheme.name} — Canlı Oynanabilir Örnek
                </h2>
                <div style={{ fontSize: '0.86rem', color: 'var(--text-muted)', marginTop: 2 }}>
                  {demoTheme.layoutLabel} • {DEMO_LABELS[demoTheme.id]} (API kullanmadan anında oynayabilirsiniz)
                </div>
              </div>
              <button
                type="button"
                className="btn btn-icon"
                onClick={() => setDemoTheme(null)}
                aria-label="Canlı örneği kapat"
              >
                <X size={18} />
              </button>
            </div>

            <iframe
              key={demoTheme.id}
              title={`${demoTheme.name} canlı örnek`}
              src={`/api/templates/${encodeURIComponent(demoTheme.id)}/demo`}
              className="demo-16x9-frame"
            />

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
              <span style={{ fontSize: '0.86rem', color: 'var(--text-muted)' }}>
                Yeni içerik ürettiğinizde birebir bu renk paleti ve sahne yerleşimi kullanılır.
              </span>
              <div style={{ display: 'flex', gap: 8 }}>
                <button type="button" className="btn" onClick={() => setDemoTheme(null)}>
                  Kapat
                </button>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => {
                    onSelectTheme(demoTheme.id, true);
                    setDemoTheme(null);
                  }}
                >
                  <Check size={16} />
                  Bu Şablonu Seç ve Üretime Geç
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
