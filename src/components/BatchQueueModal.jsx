import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  Layers,
  Loader2,
  Pause,
  Play,
  RotateCcw,
  Search,
  Trash2,
  X,
  XCircle,
  Zap
} from 'lucide-react';

export default function BatchQueueModal({
  batchStatus,
  onStatusChange,
  draftContext,
  onOpenContent,
  onClose
}) {
  const [scope, setScope] = useState('course'); // 'course' | 'unit'
  const [delaySeconds, setDelaySeconds] = useState(15);
  const [skipExisting, setSkipExisting] = useState(true);

  const [scanning, setScanning] = useState(false);
  const [starting, setStarting] = useState(false);
  const [preview, setPreview] = useState(null);
  const [error, setError] = useState('');
  const [nowMs, setNowMs] = useState(Date.now());

  useEffect(() => {
    const t = setInterval(() => setNowMs(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);

  const hasQueue = batchStatus && batchStatus.jobs && batchStatus.jobs.length > 0;
  const counts = batchStatus?.counts || { total: 0, done: 0, skipped: 0, failed: 0, pending: 0, running: 0 };
  const finishedCount = counts.done + counts.skipped;
  const progressPct = counts.total > 0 ? Math.round((finishedCount / counts.total) * 100) : 0;

  const remainingWaitSec = batchStatus?.waitingUntil
    ? Math.max(0, Math.ceil((new Date(batchStatus.waitingUntil).getTime() - nowMs) / 1000))
    : 0;

  const canPlan = Boolean(draftContext && draftContext.dersId && draftContext.dersId !== '__custom__');

  const handleScan = async () => {
    if (!canPlan) {
      setError('Toplu tarama için önce TYMM listesinden geçerli bir kademe, sınıf ve ders seçin.');
      return;
    }
    setError('');
    setScanning(true);
    setPreview(null);
    try {
      const res = await fetch('/api/batch/preview', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          kademeId: draftContext.kademeId,
          sinifId: draftContext.sinifId,
          dersId: draftContext.dersId,
          scope,
          uniteId: draftContext.uniteId
        })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Kazanımlar taranamadı.');
      setPreview(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setScanning(false);
    }
  };

  const handleStart = async () => {
    if (!canPlan) return;
    setError('');
    setStarting(true);
    try {
      const res = await fetch('/api/batch/start', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...draftContext,
          scope,
          delaySeconds: Number(delaySeconds),
          skipExisting
        })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Toplu üretim başlatılamadı.');
      onStatusChange(data);
      setPreview(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setStarting(false);
    }
  };

  const callAction = async (endpoint) => {
    setError('');
    try {
      const res = await fetch(endpoint, { method: 'POST' });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'İşlem başarısız.');
      onStatusChange(data);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="batch-title">
      <div className="modal-card" style={{ maxWidth: 740 }}>
        <div className="modal-header">
          <h2 id="batch-title" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Zap size={20} />
            Toplu Üretim Kuyruğu (Gece Modu)
          </h2>
          <button type="button" className="btn btn-icon" onClick={onClose} aria-label="Pencereyi kapat">
            <X size={18} />
          </button>
        </div>

        {error && (
          <div className="alert alert-error" role="alert">
            {error}
          </div>
        )}

        {/* MEVCUT KUYRUK TAKİP PANELİ */}
        {hasQueue ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div className="batch-summary-card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span className="pill pill-primary">
                    {batchStatus.status === 'running'
                      ? '⚙️ Üretim Sürüyor'
                      : batchStatus.status === 'paused'
                      ? '⏸️ Duraklatıldı'
                      : '✅ Tamamlandı'}
                  </span>
                  <strong>
                    {finishedCount} / {counts.total} (%{progressPct})
                  </strong>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, fontSize: '0.82rem' }}>
                  <span className="pill">✅ {counts.done} Üretildi</span>
                  <span className="pill">⏭️ {counts.skipped} Atlandı</span>
                  <span className="pill">⏳ {counts.pending + counts.running} Kalan</span>
                  {counts.failed > 0 && (
                    <span className="pill" style={{ borderColor: 'var(--danger)', color: 'var(--danger)' }}>
                      ❌ {counts.failed} Hatalı
                    </span>
                  )}
                </div>
              </div>

              <div className="batch-progress-track" role="progressbar" aria-valuenow={progressPct} aria-valuemin={0} aria-valuemax={100}>
                <div className="batch-progress-fill" style={{ width: `${progressPct}%` }} />
              </div>

              <div style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>
                {batchStatus.lastMessage}
                {remainingWaitSec > 0 && ` (Kalan bekleme: ${remainingWaitSec} sn)`}
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {batchStatus.status === 'running' ? (
                  <button type="button" className="btn btn-sm" onClick={() => callAction('/api/batch/pause')}>
                    <Pause size={15} /> Duraklat
                  </button>
                ) : counts.pending > 0 ? (
                  <button type="button" className="btn btn-sm btn-primary" onClick={() => callAction('/api/batch/resume')}>
                    <Play size={15} /> Kaldığı Yerden Devam Et
                  </button>
                ) : null}

                {counts.failed > 0 && (
                  <button type="button" className="btn btn-sm" onClick={() => callAction('/api/batch/retry-failed')}>
                    <RotateCcw size={15} /> Hatalıları Tekrar Dene ({counts.failed})
                  </button>
                )}

                <button
                  type="button"
                  className="btn btn-sm btn-danger"
                  onClick={() => {
                    if (window.confirm('Mevcut kuyruk listesini temizlemek istiyor musunuz? (Üretilmiş içerikler kütüphanede kalır.)')) {
                      callAction('/api/batch/clear');
                    }
                  }}
                >
                  <Trash2 size={15} /> Kuyruğu Temizle / Yeni Planla
                </button>
              </div>
            </div>

            <div className="batch-job-list">
              {batchStatus.jobs.map((job, idx) => (
                <div key={job.id} className={`batch-job-row status-${job.status}`}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, minWidth: 0, flex: 1 }}>
                    <span className="pill" style={{ flexShrink: 0 }}>{idx + 1}</span>
                    {job.status === 'running' && <Loader2 size={16} className="spin" style={{ flexShrink: 0 }} />}
                    {job.status === 'done' && <CheckCircle2 size={16} style={{ color: 'var(--success)', flexShrink: 0 }} />}
                    {job.status === 'failed' && <XCircle size={16} style={{ color: 'var(--danger)', flexShrink: 0 }} />}
                    {(job.status === 'pending' || job.status === 'skipped') && (
                      <Clock size={16} style={{ color: 'var(--text-muted)', flexShrink: 0 }} />
                    )}
                    <div style={{ minWidth: 0 }}>
                      <div style={{ fontWeight: 600, fontSize: '0.88rem', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                        {job.outcome}
                      </div>
                      <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                        {job.topic}
                        {job.status === 'skipped' ? ' • Zaten kütüphanede var (atlandı)' : ''}
                        {job.error ? ` • ${job.error}` : ''}
                      </div>
                    </div>
                  </div>

                  {job.status === 'done' && job.contentId && (
                    <button
                      type="button"
                      className="btn btn-sm"
                      onClick={() => {
                        onOpenContent(job.contentId);
                        onClose();
                      }}
                    >
                      <ExternalLink size={14} /> Aç
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        ) : (
          /* YENİ TOPLU ÜRETİM PLANLAMA PANELİ */
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div className="alert alert-info">
              <strong>Seçili Ders:</strong>{' '}
              {canPlan
                ? `${draftContext.levelLabel} › ${draftContext.grade} › ${draftContext.subject}`
                : 'Henüz TYMM listesinden ders seçilmedi.'}
              <div style={{ fontSize: '0.85rem', marginTop: 4 }}>
                Üretim ayarları (Etkinlik Motoru, Ders Şablonu, Zorluk, Görsel Stil) formdaki mevcut seçimlerinden otomatik alınır. Her içerik üretildikçe diske kaydedilir; kesinti veya API hız sınırında otomatik bekleyip kaldığı yerden devam eder.
              </div>
            </div>

            <div className="form-grid">
              <div className="field">
                <label htmlFor="batch-scope-select">Üretim Kapsamı</label>
                <select
                  id="batch-scope-select"
                  value={scope}
                  onChange={(e) => {
                    setScope(e.target.value);
                    setPreview(null);
                  }}
                >
                  <option value="course">Bu dersteki TÜM ünite ve kazanımlar (Gece Modu)</option>
                  <option value="unit">Sadece seçili ünitedeki tüm kazanımlar</option>
                </select>
              </div>

              <div className="field">
                <label htmlFor="batch-delay-select">İki Üretim Arası Bekleme (API Koruması)</label>
                <select
                  id="batch-delay-select"
                  value={delaySeconds}
                  onChange={(e) => setDelaySeconds(Number(e.target.value))}
                >
                  <option value={8}>8 saniye (Hızlı / Ücretli API)</option>
                  <option value={15}>15 saniye (Önerilen Dengeli)</option>
                  <option value={30}>30 saniye (Ücretsiz API Güvenli)</option>
                  <option value={60}>60 saniye (Çok Güvenli Gece Modu)</option>
                </select>
              </div>
            </div>

            <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer', fontSize: '0.92rem' }}>
              <input
                type="checkbox"
                checked={skipExisting}
                onChange={(e) => setSkipExisting(e.target.checked)}
              />
              Daha önce aynı ders/kazanım ve türde üretilmiş içerikleri atla (kota tasarrufu)
            </label>

            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <button
                type="button"
                className="btn"
                onClick={handleScan}
                disabled={scanning || !canPlan}
              >
                {scanning ? <Loader2 size={16} className="spin" /> : <Search size={16} />}
                TYMM Kazanımlarını Tara (Önizle)
              </button>

              <button
                type="button"
                className="btn btn-primary"
                onClick={handleStart}
                disabled={starting || !canPlan}
              >
                {starting ? <Loader2 size={16} className="spin" /> : <Zap size={16} />}
                Toplu Üretimi Başlat
              </button>
            </div>

            {preview && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                <div style={{ fontWeight: 700, fontSize: '0.92rem', display: 'flex', alignItems: 'center', gap: 6 }}>
                  <Layers size={16} />
                  Bulunan: {preview.unitsCount} ünite, toplam {preview.outcomesCount} MEB öğrenme çıktısı
                </div>
                <div className="batch-job-list" style={{ maxHeight: 240 }}>
                  {preview.items.map((it, i) => (
                    <div key={i} className="batch-job-row">
                      <span className="pill">{i + 1}</span>
                      <div style={{ minWidth: 0 }}>
                        <div style={{ fontWeight: 600, fontSize: '0.86rem' }}>{it.outcome}</div>
                        <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>{it.topic}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
