import React, { useState } from 'react';
import { CheckCircle2, Loader2, RefreshCw, Save, X } from 'lucide-react';
import { PROVIDERS } from '../data/mebData';

export default function SettingsModal({ settings, onClose, onSaved }) {
  const [draft, setDraft] = useState(() => structuredClone(settings));
  const [saving, setSaving] = useState(false);
  const [testing, setTesting] = useState(false);
  const [loadingModels, setLoadingModels] = useState(false);
  const [liveModels, setLiveModels] = useState([]);
  const [status, setStatus] = useState(null);

  const activeProviderMeta = PROVIDERS.find((p) => p.id === draft.activeProvider) || PROVIDERS[0];
  const providerConfig = draft.providers[draft.activeProvider] || {};

  const updateProviderField = (field, value) => {
    setDraft((prev) => ({
      ...prev,
      providers: {
        ...prev.providers,
        [prev.activeProvider]: {
          ...prev.providers[prev.activeProvider],
          [field]: value
        }
      }
    }));
  };

  const handleFetchModels = async () => {
    setLoadingModels(true);
    setStatus(null);
    try {
      const res = await fetch('/api/settings/models', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          provider: draft.activeProvider,
          config: providerConfig
        })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Modeller alınamadı.');
      const list = data.models || [];
      setLiveModels(list);
      if (list.length > 0) {
        setStatus({
          type: 'success',
          text: `API anahtarınızda erişilebilir ${list.length} model bulundu. Aşağıdan istediğinizi seçip Kaydet diyebilirsiniz.`
        });
      } else {
        setStatus({ type: 'error', text: 'Bu anahtar için uyumlu model bulunamadı.' });
      }
    } catch (err) {
      setStatus({ type: 'error', text: err.message });
    } finally {
      setLoadingModels(false);
    }
  };

  const handleSave = async () => {
    setSaving(true);
    setStatus(null);
    try {
      const res = await fetch('/api/settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(draft)
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Ayarlar kaydedilemedi.');
      onSaved(data);
      setStatus({ type: 'success', text: 'API ayarları yerel olarak kaydedildi.' });
    } catch (err) {
      setStatus({ type: 'error', text: err.message });
    } finally {
      setSaving(false);
    }
  };

  const handleTest = async () => {
    setTesting(true);
    setStatus(null);
    try {
      const res = await fetch('/api/settings/test', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          provider: draft.activeProvider,
          config: providerConfig
        })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Bağlantı başarısız.');
      setStatus({ type: 'success', text: 'Bağlantı testi başarılı! API yanıt veriyor.' });
    } catch (err) {
      setStatus({ type: 'error', text: err.message });
    } finally {
      setTesting(false);
    }
  };

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="settings-title">
      <div className="modal-card">
        <div className="modal-header">
          <h2 id="settings-title">Yapay Zeka API Ayarları</h2>
          <button type="button" className="btn btn-icon" onClick={onClose} aria-label="Pencereyi kapat">
            <X size={18} />
          </button>
        </div>

        <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-muted)' }}>
          Kullanmak istediğiniz yapay zeka sağlayıcısını seçin. Anahtarlarınız yalnızca kendi bilgisayarınızdaki <code>data/settings.json</code> dosyasında saklanır.
        </p>

        <div className="field">
          <label htmlFor="provider-select">Aktif API Sağlayıcısı</label>
          <select
            id="provider-select"
            value={draft.activeProvider}
            onChange={(e) => {
              setStatus(null);
              setLiveModels([]);
              setDraft((prev) => ({ ...prev, activeProvider: e.target.value }));
            }}
          >
            {PROVIDERS.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>
        </div>

        {activeProviderMeta.needsBaseUrl && (
          <div className="field">
            <label htmlFor="base-url-input">API Base URL (OpenAI Uyumlu)</label>
            <input
              id="base-url-input"
              type="url"
              value={providerConfig.baseUrl || ''}
              onChange={(e) => updateProviderField('baseUrl', e.target.value)}
              placeholder="http://localhost:11434/v1"
            />
          </div>
        )}

        <div className="field">
          <label htmlFor="api-key-input">API Anahtarı</label>
          <input
            id="api-key-input"
            type="password"
            value={providerConfig.apiKey || ''}
            onChange={(e) => updateProviderField('apiKey', e.target.value)}
            placeholder={activeProviderMeta.keyPlaceholder}
            autoComplete="off"
          />
        </div>

        <div className="field">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
            <label htmlFor="model-input">Model Adı</label>
            <button
              type="button"
              className="btn btn-sm"
              onClick={handleFetchModels}
              disabled={loadingModels}
            >
              {loadingModels ? <Loader2 size={14} className="spin" /> : <RefreshCw size={14} />}
              Anahtarımdaki Modelleri Getir
            </button>
          </div>

          {liveModels.length > 0 && (
            <select
              aria-label="API anahtarındaki güncel modeller"
              value={liveModels.some((m) => m.id === providerConfig.model) ? providerConfig.model : ''}
              onChange={(e) => {
                if (e.target.value) updateProviderField('model', e.target.value);
              }}
            >
              <option value="">-- Anahtarınızdan gelen model seçin ({liveModels.length} model) --</option>
              {liveModels.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.displayName !== m.id ? `${m.displayName} (${m.id})` : m.id}
                </option>
              ))}
            </select>
          )}

          <input
            id="model-input"
            type="text"
            value={providerConfig.model || ''}
            onChange={(e) => updateProviderField('model', e.target.value)}
            placeholder={activeProviderMeta.defaultModel}
          />
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 4 }}>
            {activeProviderMeta.suggestedModels.map((m) => (
              <button
                key={m}
                type="button"
                className="btn btn-sm"
                onClick={() => updateProviderField('model', m)}
              >
                {m}
              </button>
            ))}
          </div>
        </div>

        {status && (
          <div className={`alert ${status.type === 'success' ? 'alert-success' : 'alert-error'}`} role="status">
            {status.text}
          </div>
        )}

        <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10 }}>
          <button type="button" className="btn" onClick={handleTest} disabled={testing}>
            {testing ? <Loader2 size={16} className="spin" /> : <CheckCircle2 size={16} />}
            Bağlantıyı Test Et
          </button>

          <div style={{ display: 'flex', gap: 8 }}>
            <button type="button" className="btn" onClick={onClose}>
              Kapat
            </button>
            <button type="button" className="btn btn-primary" onClick={handleSave} disabled={saving}>
              {saving ? <Loader2 size={16} className="spin" /> : <Save size={16} />}
              Kaydet
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
