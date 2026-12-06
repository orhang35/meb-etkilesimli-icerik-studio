import React, { useState } from 'react';
import { Check, Eye, Palette, Sparkles, X } from 'lucide-react';
import { STAGE_THEMES } from '../../shared/stageThemes';

export default function TemplateGallery({ selectedThemeId, onSelectTheme }) {
  const [previewTheme, setPreviewTheme] = useState(null);

  return (
    <div className="card">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12, marginBottom: 18, flexWrap: 'wrap' }}>
        <div>
          <h1 style={{ margin: '0 0 6px 0', fontSize: '1.45rem', display: 'flex', alignItems: 'center', gap: 10 }}>
            <Palette size={24} />
            Sahne Şablonları Galerisi (5 Farklı Renk & Yerleşim)
          </h1>
          <p style={{ margin: 0, color: 'var(--text-muted)' }}>
            Beğendiğiniz 16:9 sahne yerleşimini ve renk tonunu görsel önizlemelere bakarak seçin. Ürettiğiniz yeni içerikler doğrudan seçtiğiniz bu sahne düzeni ve renk paletiyle oluşturulur.
          </p>
        </div>
        <span className="pill pill-primary">{STAGE_THEMES.length} Hazır 16:9 Sahne Şablonu</span>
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
                onClick={() => setPreviewTheme(theme)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setPreviewTheme(theme);
                  }
                }}
                title="Büyük önizlemek için tıklayın"
                aria-label={`${theme.name} şablonunu büyüt`}
                dangerouslySetInnerHTML={{ __html: theme.previewSvg }}
              />

              <div className="template-card-body">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                  <span className="pill pill-primary">{theme.layoutLabel}</span>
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
                <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--text-muted)', flex: 1 }}>
                  {theme.description}
                </p>

                <div style={{ display: 'flex', gap: 8, marginTop: 10 }}>
                  <button
                    type="button"
                    className="btn btn-sm"
                    onClick={() => setPreviewTheme(theme)}
                  >
                    <Eye size={15} />
                    Büyük Gör
                  </button>
                  <button
                    type="button"
                    className={`btn btn-sm ${isSelected ? 'btn-primary' : 'btn-primary'}`}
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

      {previewTheme && (
        <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label={previewTheme.name}>
          <div className="modal-card" style={{ maxWidth: 920 }}>
            <div className="modal-header">
              <div>
                <h2 style={{ margin: 0 }}>{previewTheme.name}</h2>
                <div style={{ fontSize: '0.86rem', color: 'var(--text-muted)', marginTop: 2 }}>
                  {previewTheme.layoutLabel}
                </div>
              </div>
              <button
                type="button"
                className="btn btn-icon"
                onClick={() => setPreviewTheme(null)}
                aria-label="Önizlemeyi kapat"
              >
                <X size={18} />
              </button>
            </div>

            <div
              className="template-svg-preview large"
              dangerouslySetInnerHTML={{ __html: previewTheme.previewSvg }}
            />

            <p style={{ margin: 0, fontSize: '0.92rem', color: 'var(--text-muted)' }}>
              {previewTheme.description}
            </p>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
              <button type="button" className="btn" onClick={() => setPreviewTheme(null)}>
                Kapat
              </button>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => {
                  onSelectTheme(previewTheme.id, true);
                  setPreviewTheme(null);
                }}
              >
                <Check size={16} />
                Bu Şablonu Seç ve Üretime Geç
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
