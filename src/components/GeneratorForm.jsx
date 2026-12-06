import React, { useEffect, useMemo, useState } from 'react';
import {
  BookMarked,
  ChevronRight,
  ExternalLink,
  Layers,
  Loader2,
  Settings,
  Sparkles,
  Wand2
} from 'lucide-react';
import { GAME_TYPES } from '../data/mebData';
import {
  SUBJECT_TEMPLATES,
  getMatchingTemplatesForSubject,
  getTemplateById
} from '../../shared/subjectTemplates';

export default function GeneratorForm({ onGenerated, onOpenSettings, activeProvider, hasApiKey }) {
  // 1. Kademe / Sınıf (TYMM)
  const [kademeler, setKademeler] = useState([]);
  const [selectedKademeSinif, setSelectedKademeSinif] = useState('2::5'); // Varsayılan: Temel Eğitim :: 4. Sınıf

  // 2. Dersler (TYMM)
  const [dersler, setDersler] = useState([]);
  const [loadingDersler, setLoadingDersler] = useState(false);
  const [selectedDersId, setSelectedDersId] = useState('');
  const [customSubject, setCustomSubject] = useState('');

  // 3. Konular / Üniteler (TYMM)
  const [uniteler, setUniteler] = useState([]);
  const [loadingUniteler, setLoadingUniteler] = useState(false);
  const [selectedUniteId, setSelectedUniteId] = useState('');
  const [customTopic, setCustomTopic] = useState('');

  // 4. Öğrenme Çıktıları / Kazanımlar (TYMM)
  const [kazanimData, setKazanimData] = useState({
    sourceUrl: null,
    outcomes: [],
    keywords: '',
    contentFramework: ''
  });
  const [loadingKazanimlar, setLoadingKazanimlar] = useState(false);
  const [selectedOutcomeIdx, setSelectedOutcomeIdx] = useState('0');
  const [customOutcome, setCustomOutcome] = useState('');

  const [tymmError, setTymmError] = useState('');

  // Stüdyo Ayarları
  const [gameTypeId, setGameTypeId] = useState('auto');
  const [difficulty, setDifficulty] = useState('orta');
  const [itemCount, setItemCount] = useState(6);
  const [accessibilityProfile, setAccessibilityProfile] = useState('standart');
  const [visualStyle, setVisualStyle] = useState('svg_rich');
  const [templatePreset, setTemplatePreset] = useState('none');
  const [title, setTitle] = useState('');
  const [extraNotes, setExtraNotes] = useState('');

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Seçili Kademe & Sınıf bilgilerini çöz
  const [kademeId, sinifId] = selectedKademeSinif.split('::');

  const currentKademe = useMemo(
    () => kademeler.find((k) => k.id === kademeId) || null,
    [kademeler, kademeId]
  );

  const currentSinif = useMemo(
    () => currentKademe?.siniflar?.find((s) => s.id === sinifId) || null,
    [currentKademe, sinifId]
  );

  const isCustomDers = selectedDersId === '__custom__';
  const isCustomUnite = isCustomDers || selectedUniteId === '__custom__';
  const isCustomOutcome = isCustomUnite || selectedOutcomeIdx === '__custom__';

  const currentDers = useMemo(
    () => dersler.find((d) => d.id === selectedDersId) || null,
    [dersler, selectedDersId]
  );

  const currentUnite = useMemo(
    () => uniteler.find((u) => u.id === selectedUniteId) || null,
    [uniteler, selectedUniteId]
  );

  const currentOutcomeObj = useMemo(() => {
    if (isCustomOutcome) return null;
    const idx = Number(selectedOutcomeIdx);
    return kazanimData.outcomes?.[idx] || null;
  }, [kazanimData, selectedOutcomeIdx, isCustomOutcome]);

  // 1) Kademeleri yükle
  useEffect(() => {
    fetch('/api/tymm/kademeler')
      .then((r) => r.json())
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          setKademeler(data);
        }
      })
      .catch(() => setTymmError('Kademe listesi yüklenemedi.'));
  }, []);

  // 2) Kademe/Sınıf değişince Dersleri TYMM'den yükle
  useEffect(() => {
    if (!kademeId || !sinifId) return;
    let cancelled = false;

    setLoadingDersler(true);
    setTymmError('');
    setDersler([]);
    setSelectedDersId('');
    setUniteler([]);
    setSelectedUniteId('');
    setKazanimData({ sourceUrl: null, outcomes: [], keywords: '', contentFramework: '' });

    fetch(`/api/tymm/dersler?kademeId=${encodeURIComponent(kademeId)}&sinifId=${encodeURIComponent(sinifId)}`)
      .then(async (r) => {
        const d = await r.json();
        if (!r.ok) throw new Error(d.error || 'Dersler alınamadı.');
        return d;
      })
      .then((list) => {
        if (cancelled) return;
        setDersler(list);
        if (list.length > 0) {
          setSelectedDersId(list[0].id);
        } else {
          setSelectedDersId('__custom__');
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setTymmError(err.message);
          setSelectedDersId('__custom__');
        }
      })
      .finally(() => {
        if (!cancelled) setLoadingDersler(false);
      });

    return () => {
      cancelled = true;
    };
  }, [kademeId, sinifId]);

  // 3) Ders değişince Üniteleri/Konuları TYMM'den yükle
  useEffect(() => {
    if (!selectedDersId || selectedDersId === '__custom__' || !sinifId) {
      setUniteler([]);
      setSelectedUniteId(selectedDersId === '__custom__' ? '__custom__' : '');
      return;
    }

    let cancelled = false;
    setLoadingUniteler(true);
    setTymmError('');
    setUniteler([]);
    setSelectedUniteId('');
    setKazanimData({ sourceUrl: null, outcomes: [], keywords: '', contentFramework: '' });

    fetch(`/api/tymm/uniteler?dersId=${encodeURIComponent(selectedDersId)}&sinifId=${encodeURIComponent(sinifId)}`)
      .then(async (r) => {
        const d = await r.json();
        if (!r.ok) throw new Error(d.error || 'Konular/üniteler alınamadı.');
        return d;
      })
      .then((list) => {
        if (cancelled) return;
        setUniteler(list);
        if (list.length > 0) {
          setSelectedUniteId(list[0].id);
        } else {
          setSelectedUniteId('__custom__');
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setTymmError(err.message);
          setSelectedUniteId('__custom__');
        }
      })
      .finally(() => {
        if (!cancelled) setLoadingUniteler(false);
      });

    return () => {
      cancelled = true;
    };
  }, [selectedDersId, sinifId]);

  // 4) Ünite değişince Öğrenme Çıktılarını (Kazanımları) TYMM'den yükle
  useEffect(() => {
    if (!selectedUniteId || selectedUniteId === '__custom__') {
      setKazanimData({ sourceUrl: null, outcomes: [], keywords: '', contentFramework: '' });
      setSelectedOutcomeIdx('__custom__');
      return;
    }

    const uniteObj = uniteler.find((u) => u.id === selectedUniteId);
    if (!uniteObj) return;

    let cancelled = false;
    setLoadingKazanimlar(true);
    setTymmError('');

    fetch(
      `/api/tymm/kazanimlar?dersUrl=${encodeURIComponent(uniteObj.url || '')}&uniteId=${encodeURIComponent(uniteObj.id)}`
    )
      .then(async (r) => {
        const d = await r.json();
        if (!r.ok) throw new Error(d.error || 'Öğrenme çıktıları alınamadı.');
        return d;
      })
      .then((data) => {
        if (cancelled) return;
        setKazanimData(data);
        if (data.outcomes && data.outcomes.length > 0) {
          setSelectedOutcomeIdx('0');
        } else {
          setSelectedOutcomeIdx('__custom__');
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setTymmError(err.message);
          setSelectedOutcomeIdx('__custom__');
        }
      })
      .finally(() => {
        if (!cancelled) setLoadingKazanimlar(false);
      });

    return () => {
      cancelled = true;
    };
  }, [selectedUniteId, uniteler]);

  const displaySubject = isCustomDers ? customSubject.trim() || 'Özel Ders' : currentDers?.dersAdi || '';
  const displayTopic = isCustomUnite ? customTopic.trim() || 'Özel Konu' : currentUnite?.title || '';
  const displayOutcome = isCustomOutcome ? customOutcome.trim() : currentOutcomeObj?.text || '';

  const recommendedTemplates = useMemo(
    () => getMatchingTemplatesForSubject(displaySubject),
    [displaySubject]
  );
  const activeTemplateObj = useMemo(
    () => (templatePreset !== 'none' ? getTemplateById(templatePreset) : null),
    [templatePreset]
  );
  const templateGroups = useMemo(() => {
    const groups = {};
    for (const t of SUBJECT_TEMPLATES) {
      if (!groups[t.subjectGroup]) groups[t.subjectGroup] = [];
      groups[t.subjectGroup].push(t);
    }
    return groups;
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    const finalSubject = isCustomDers ? customSubject.trim() : currentDers?.dersAdi || '';
    const finalTopic = isCustomUnite ? customTopic.trim() : currentUnite?.title || '';
    const finalOutcome = isCustomOutcome ? customOutcome.trim() : currentOutcomeObj?.text || '';

    if (!finalSubject) {
      setError('Lütfen bir ders seçin veya ders adı yazın.');
      return;
    }
    if (!finalOutcome) {
      setError('Lütfen bir MEB öğrenme çıktısı / kazanımı seçin veya yazın.');
      return;
    }

    const selectedGame = GAME_TYPES.find((g) => g.id === gameTypeId) || GAME_TYPES[0];
    const levelKey = currentSinif?.levelKey || 'ortaokul';

    // Süreç bileşenleri ve anahtar kavramları da yapay zekaya aktar
    const enrichedNotes = [
      extraNotes.trim(),
      currentOutcomeObj?.components?.length
        ? `Süreç Bileşenleri: ${currentOutcomeObj.components.join(' ')}`
        : '',
      kazanimData.keywords ? `Anahtar Kavramlar: ${kazanimData.keywords}` : ''
    ]
      .filter(Boolean)
      .join(' | ');

    setLoading(true);
    try {
      const res = await fetch('/api/contents/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          level: levelKey,
          levelLabel: currentKademe?.name || 'MEB',
          grade: currentSinif?.seviye || '',
          subject: finalSubject,
          topic: finalTopic,
          outcome: finalOutcome,
          mode: selectedGame.mode,
          gameType: selectedGame.id,
          title: title.trim(),
          difficulty,
          itemCount: Number(itemCount),
          accessibilityProfile,
          visualStyle,
          templatePreset,
          extraNotes: enrichedNotes
        })
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data.error || 'İçerik üretimi sırasında bir hata oluştu.');
      }
      onGenerated(data);
    } catch (err) {
      setError(err.message || 'Sunucuya bağlanılamadı.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12, marginBottom: 16, flexWrap: 'wrap' }}>
        <div>
          <h1 style={{ margin: '0 0 6px 0', fontSize: '1.45rem', display: 'flex', alignItems: 'center', gap: 10 }}>
            <Wand2 size={24} />
            MEB TYMM Etkileşimli İçerik Stüdyosu
          </h1>
          <p style={{ margin: 0, color: 'var(--text-muted)' }}>
            Türkiye Yüzyılı Maarif Modeli (<code>tymm.meb.gov.tr</code>) kademe, ders, ünite/konu ve öğrenme çıktılarını canlı çekerek erişilebilir eğitsel oyunlar üretin.
          </p>
        </div>
      </div>

      {!hasApiKey && activeProvider !== 'custom' && (
        <div
          className="alert alert-info"
          style={{ marginBottom: 16, display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}
        >
          <span>
            Otomatik üretim için <strong>Ayarlar</strong> ekranından API anahtarınızı (Gemini, OpenAI, Claude veya Yerel) girmeniz gerekir.
          </span>
          <button type="button" className="btn btn-sm btn-primary" onClick={onOpenSettings}>
            <Settings size={15} /> API Ayarlarını Aç
          </button>
        </div>
      )}

      {(error || tymmError) && (
        <div className="alert alert-error" role="alert" style={{ marginBottom: 16 }}>
          {error || tymmError}
        </div>
      )}

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
        {/* BÖLÜM 1: DERSLER VE 4 AÇILIR MENÜLÜ TYMM MÜFREDAT SEÇİCİ */}
        <section className="studio-section" aria-labelledby="curriculum-heading">
          <div className="section-title-row">
            <h2 id="curriculum-heading" style={{ margin: 0, fontSize: '1.1rem', display: 'flex', alignItems: 'center', gap: 8 }}>
              <BookMarked size={20} />
              Dersler ve TYMM Müfredat Seçimi (4 Açılır Menü)
            </h2>
            <span className="pill pill-primary">
              {loadingDersler || loadingUniteler || loadingKazanimlar
                ? 'TYMM verisi yükleniyor...'
                : `${dersler.length} Ders • ${uniteler.length} Konu/Ünite • ${kazanimData.outcomes.length} Öğrenme Çıktısı`}
            </span>
          </div>

          <div className="cascade-grid">
            {/* 1. Açılır Menü: Kademe / Sınıf */}
            <div className="cascade-step">
              <div className="step-label">
                <span className="step-num">1</span>
                <label htmlFor="kademe-sinif-select">Kademe ve Sınıf</label>
              </div>
              <select
                id="kademe-sinif-select"
                value={selectedKademeSinif}
                onChange={(e) => setSelectedKademeSinif(e.target.value)}
              >
                {kademeler.map((k) => (
                  <optgroup key={k.id} label={k.name}>
                    {k.siniflar.map((s) => (
                      <option key={`${k.id}::${s.id}`} value={`${k.id}::${s.id}`}>
                        {k.name} — {s.seviye}
                      </option>
                    ))}
                  </optgroup>
                ))}
              </select>
            </div>

            {/* 2. Açılır Menü: Dersler */}
            <div className="cascade-step">
              <div className="step-label">
                <span className="step-num">2</span>
                <label htmlFor="subject-select">Dersler</label>
                {loadingDersler && <Loader2 size={15} className="spin" />}
              </div>
              <select
                id="subject-select"
                value={selectedDersId}
                onChange={(e) => setSelectedDersId(e.target.value)}
                disabled={loadingDersler}
              >
                {loadingDersler && <option value="">TYMM dersleri yükleniyor...</option>}
                {dersler.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.dersAdi}
                  </option>
                ))}
                <option value="__custom__">+ Diğer / Özel Ders Yaz</option>
              </select>
            </div>

            {/* 3. Açılır Menü: Konular / Üniteler */}
            <div className="cascade-step">
              <div className="step-label">
                <span className="step-num">3</span>
                <label htmlFor="topic-select">Konular / Üniteler</label>
                {loadingUniteler && <Loader2 size={15} className="spin" />}
              </div>
              <select
                id="topic-select"
                value={selectedUniteId}
                onChange={(e) => setSelectedUniteId(e.target.value)}
                disabled={isCustomDers || loadingUniteler}
              >
                {loadingUniteler && <option value="">Konular / üniteler yükleniyor...</option>}
                {uniteler.map((u) => (
                  <option key={u.id} value={u.id}>
                    {u.duzeyAd ? `[${u.duzeyAd}] ${u.title}` : u.title}
                  </option>
                ))}
                <option value="__custom__">+ Diğer / Özel Konu Yaz</option>
              </select>
            </div>

            {/* 4. Açılır Menü: MEB Kazanımları / Öğrenme Çıktıları */}
            <div className="cascade-step">
              <div className="step-label">
                <span className="step-num">4</span>
                <label htmlFor="outcome-select">MEB Öğrenme Çıktıları (Kazanımlar)</label>
                {loadingKazanimlar && <Loader2 size={15} className="spin" />}
              </div>
              <select
                id="outcome-select"
                value={selectedOutcomeIdx}
                onChange={(e) => setSelectedOutcomeIdx(e.target.value)}
                disabled={isCustomUnite || loadingKazanimlar}
              >
                {loadingKazanimlar && <option value="">Öğrenme çıktıları yükleniyor...</option>}
                {kazanimData.outcomes.map((o, idx) => (
                  <option key={idx} value={String(idx)}>
                    {o.text}
                  </option>
                ))}
                <option value="__custom__">+ Kendi Kazanımımı Yaz / Yapıştır</option>
              </select>
            </div>
          </div>

          {/* Özel Ders / Konu / Kazanım Giriş Alanları */}
          {(isCustomDers || isCustomUnite) && (
            <div className="form-grid" style={{ marginTop: 12 }}>
              {isCustomDers && (
                <div className="field">
                  <label htmlFor="custom-subject">Özel Ders Adı</label>
                  <input
                    id="custom-subject"
                    type="text"
                    value={customSubject}
                    onChange={(e) => setCustomSubject(e.target.value)}
                    placeholder="Örn: Robotik Kodlama, Seçmeli Ders..."
                  />
                </div>
              )}
              {isCustomUnite && (
                <div className="field">
                  <label htmlFor="custom-topic">Özel Konu / Ünite Adı</label>
                  <input
                    id="custom-topic"
                    type="text"
                    value={customTopic}
                    onChange={(e) => setCustomTopic(e.target.value)}
                    placeholder="Örn: Algoritmik Düşünme..."
                  />
                </div>
              )}
            </div>
          )}

          {isCustomOutcome && (
            <div className="field" style={{ marginTop: 12 }}>
              <label htmlFor="custom-outcome">Özel MEB Kazanımı / Öğrenme Çıktısı</label>
              <textarea
                id="custom-outcome"
                value={customOutcome}
                onChange={(e) => setCustomOutcome(e.target.value)}
                placeholder="MEB kazanım kodunu ve metnini buraya yazın veya yapıştırın..."
              />
            </div>
          )}

          {/* Seçim Yolu Özeti + Süreç Bileşenleri + Anahtar Kavramlar */}
          <div className="breadcrumb-box" aria-live="polite">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
              <div className="breadcrumb-trail">
                <span>{currentKademe?.name || 'Kademe'}</span>
                <ChevronRight size={14} aria-hidden="true" />
                <span>{currentSinif?.seviye || 'Sınıf'}</span>
                <ChevronRight size={14} aria-hidden="true" />
                <span>{displaySubject || 'Ders'}</span>
                <ChevronRight size={14} aria-hidden="true" />
                <span>{displayTopic || 'Konu'}</span>
              </div>

              {kazanimData.sourceUrl && !isCustomUnite && (
                <a
                  href={kazanimData.sourceUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-sm"
                  style={{ textDecoration: 'none' }}
                >
                  <ExternalLink size={14} />
                  TYMM Resmi Sayfası
                </a>
              )}
            </div>

            <div className="breadcrumb-outcome">
              <strong>Seçili Öğrenme Çıktısı:</strong>{' '}
              {displayOutcome || <span style={{ color: 'var(--text-muted)' }}>Henüz öğrenme çıktısı seçilmedi</span>}
            </div>

            {currentOutcomeObj?.components?.length > 0 && (
              <details style={{ fontSize: '0.86rem', marginTop: 2 }}>
                <summary style={{ cursor: 'pointer', fontWeight: 600 }}>
                  Süreç Bileşenleri ({currentOutcomeObj.components.length} madde — otomatik olarak yapay zekaya aktarılır)
                </summary>
                <ul style={{ margin: '6px 0 0 18px', padding: 0 }}>
                  {currentOutcomeObj.components.map((c, i) => (
                    <li key={i}>{c}</li>
                  ))}
                </ul>
              </details>
            )}

            {kazanimData.keywords && !isCustomUnite && (
              <div style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
                <strong>Anahtar Kavramlar:</strong> {kazanimData.keywords}
              </div>
            )}
          </div>
        </section>

        {/* BÖLÜM 2: ETKİNLİK TÜRÜ VE PEDAGOJİK AYARLAR */}
        <section className="studio-section" aria-labelledby="pedagogy-heading">
          <div className="section-title-row">
            <h2 id="pedagogy-heading" style={{ margin: 0, fontSize: '1.1rem', display: 'flex', alignItems: 'center', gap: 8 }}>
              <Layers size={20} />
              Etkinlik Türü ve Pedagojik Ayarlar
            </h2>
          </div>

          <div className="form-grid" style={{ marginBottom: 14 }}>
            <div className="field">
              <label htmlFor="difficulty-select">Zorluk Düzeyi</label>
              <select id="difficulty-select" value={difficulty} onChange={(e) => setDifficulty(e.target.value)}>
                <option value="kolay">Kolay (Temel Kavrama)</option>
                <option value="orta">Orta (Kavrama + Uygulama)</option>
                <option value="zor">Zor (Analiz & Problem Çözme)</option>
              </select>
            </div>

            <div className="field">
              <label htmlFor="count-select">Soru / Öğe / Sahne Sayısı</label>
              <select id="count-select" value={itemCount} onChange={(e) => setItemCount(Number(e.target.value))}>
                <option value={4}>4 Öğe (Kısa / Hızlı)</option>
                <option value={6}>6 Öğe (Standart)</option>
                <option value={8}>8 Öğe (Kapsamlı)</option>
                <option value={10}>10 Öğe (Derinlemesine)</option>
              </select>
            </div>

            <div className="field">
              <label htmlFor="a11y-profile-select">Erişilebilirlik Profili</label>
              <select
                id="a11y-profile-select"
                value={accessibilityProfile}
                onChange={(e) => setAccessibilityProfile(e.target.value)}
              >
                <option value="standart">Standart (WCAG 2.1 AA)</option>
                <option value="sade_dil">Sade Dil / Özel Eğitim & Disleksi</option>
                <option value="sesli_odakli">Sesli Okuma / Ekran Okuyucu Odaklı</option>
                <option value="ileri_duzey">Zenginleştirilmiş / Üst Düzey</option>
              </select>
            </div>

            <div className="field">
              <label htmlFor="visual-style-select">Görsel Zenginlik ve Tasarım Stili</label>
              <select
                id="visual-style-select"
                value={visualStyle}
                onChange={(e) => setVisualStyle(e.target.value)}
              >
                <option value="svg_rich">Zengin SVG İllüstrasyonlu (Önerilen)</option>
                <option value="canvas_rich">Canlı Canvas & Hareketli Sahne</option>
                <option value="minimal_focus">Yüksek Odak / Sade (Özel Eğitim)</option>
              </select>
            </div>
          </div>

          <div className="field" style={{ marginBottom: 14 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
              <label htmlFor="template-preset-select">
                Ders Şablon Örneği (Bilişim, Fen ve Matematik Hazır Şablonları)
              </label>
              {activeTemplateObj ? (
                <span className="pill pill-primary">{activeTemplateObj.badge} Şablonu</span>
              ) : recommendedTemplates.length > 0 ? (
                <span className="pill pill-primary">
                  Bu ders için {recommendedTemplates.length} hazır şablon öneriliyor
                </span>
              ) : null}
            </div>

            <select
              id="template-preset-select"
              value={templatePreset}
              onChange={(e) => {
                const next = e.target.value;
                setTemplatePreset(next);
                // Zengin ders şablonu seçildiyse ve sade JSON şablon modundaysa HTML5 Otomatik moda al
                if (next !== 'none') {
                  const g = GAME_TYPES.find((item) => item.id === gameTypeId);
                  if (g && g.mode === 'template') {
                    setGameTypeId('auto');
                  }
                }
              }}
            >
              <option value="none">Standart (Şablonsuz / Serbest Tasarım)</option>
              {recommendedTemplates.length > 0 && (
                <optgroup label={`⭐ ${displaySubject} İçin Önerilen Şablonlar`}>
                  {recommendedTemplates.map((t) => (
                    <option key={`rec-${t.id}`} value={t.id}>
                      {t.name}
                    </option>
                  ))}
                </optgroup>
              )}
              {Object.entries(templateGroups).map(([groupName, items]) => (
                <optgroup key={groupName} label={`${groupName} Şablonları`}>
                  {items.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.name}
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>

            {activeTemplateObj && (
              <div
                style={{
                  marginTop: 6,
                  padding: '10px 12px',
                  borderRadius: 10,
                  border: '1px solid var(--border)',
                  borderLeft: `4px solid ${activeTemplateObj.accentColor}`,
                  background: 'var(--surface)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 6
                }}
              >
                <div style={{ fontSize: '0.88rem' }}>{activeTemplateObj.summary}</div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                  {activeTemplateObj.features.map((f, i) => (
                    <span key={i} className="pill">
                      ✓ {f}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="field" style={{ marginBottom: 14 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
              <label htmlFor="game-type-select">Etkinlik / Oyun Motoru (22 Seçenek — 2B / 3B / Animasyon / Oyun)</label>
              {(() => {
                const activeGame = GAME_TYPES.find((g) => g.id === gameTypeId) || GAME_TYPES[0];
                return <span className="pill pill-primary">{activeGame.badge}</span>;
              })()}
            </div>
            <select
              id="game-type-select"
              value={gameTypeId}
              onChange={(e) => setGameTypeId(e.target.value)}
            >
              {GAME_TYPES.map((g) => (
                <option key={g.id} value={g.id}>
                  {g.name}
                </option>
              ))}
            </select>
            <div style={{ fontSize: '0.86rem', color: 'var(--text-muted)', marginTop: 2 }}>
              {(GAME_TYPES.find((g) => g.id === gameTypeId) || GAME_TYPES[0]).description}
            </div>
          </div>

          <div className="form-grid">
            <div className="field">
              <label htmlFor="content-title">İçerik Adı (İsteğe Bağlı)</label>
              <input
                id="content-title"
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Boş bırakırsanız öğrenme çıktısına uygun başlık otomatik üretilir"
              />
            </div>

            <div className="field">
              <label htmlFor="extra-notes">Öğretmen / Senaryo Notu (İsteğe Bağlı)</label>
              <input
                id="extra-notes"
                type="text"
                value={extraNotes}
                onChange={(e) => setExtraNotes(e.target.value)}
                placeholder="Örn: Günlük yaşam örnekleri bol olsun, görsel ipuçları ekle..."
              />
            </div>
          </div>
        </section>

        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
          <button type="submit" className="btn btn-primary" disabled={loading} style={{ padding: '12px 24px', fontSize: '1rem' }}>
            {loading ? (
              <>
                <Loader2 size={18} className="spin" />
                İçerik Üretiliyor...
              </>
            ) : (
              <>
                <Sparkles size={18} />
                Etkileşimli İçeriği Üret ve Kaydet
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
