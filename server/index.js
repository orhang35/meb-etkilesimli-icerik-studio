import express from 'express';
import cors from 'cors';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import {
  ensureSeedData,
  getSettings,
  saveSettings,
  listContents,
  getContent,
  saveContent,
  updateContent,
  deleteContent
} from './storage.js';
import { buildPrompts } from './prompts.js';
import { compileStage16x9Html } from './stageShell.js';
import { TEMPLATE_DEMOS } from './templateDemos.js';
import { getSkillTemplateDemoHtml } from './skillTemplateDemos.js';
import { buildScormZipBuffer } from './scormExporter.js';
import { listInstalledSkills } from './skillLoader.js';
import { generateWithAI, testProviderConnection, listProviderModels } from './aiService.js';
import { SEED_CONTENTS } from './seedData.js';
import {
  TYMM_KADEMELER,
  getTymmDersler,
  getTymmUniteler,
  getTymmKazanimlar
} from './tymmService.js';
import {
  getBatchStatus,
  previewBatchItems,
  startBatchQueue,
  pauseBatchQueue,
  resumeBatchQueue,
  retryFailedBatchJobs,
  clearBatchQueue
} from './batchService.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const DIST_DIR = path.join(ROOT_DIR, 'dist');

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json({ limit: '5mb' }));

// Yerel 2B/3B kütüphaneleri (çevrimdışı / CDN gerektirmeden çalışır)
app.use('/libs/three', express.static(path.join(ROOT_DIR, 'node_modules', 'three')));
app.use('/libs/matter', express.static(path.join(ROOT_DIR, 'node_modules', 'matter-js', 'build')));

ensureSeedData(SEED_CONTENTS);

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, timestamp: new Date().toISOString() });
});

app.get('/api/skills', (_req, res) => {
  res.json({ skills: listInstalledSkills() });
});

app.get('/api/templates/:id/demo', (req, res) => {
  const id = String(req.params.id || 'eba_classic');
  const customSkillHtml = getSkillTemplateDemoHtml(id);
  if (customSkillHtml) {
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    return res.send(customSkillHtml);
  }
  const demo = TEMPLATE_DEMOS[id] || TEMPLATE_DEMOS.eba_classic;
  const html = compileStage16x9Html({
    meta: demo.meta,
    data: demo.data,
    stageThemeId: id
  });
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.send(html);
});

app.get('/api/tymm/kademeler', (_req, res) => {
  res.json(TYMM_KADEMELER);
});

app.get('/api/tymm/dersler', async (req, res) => {
  try {
    const { kademeId, sinifId } = req.query;
    if (!kademeId || !sinifId) {
      return res.status(400).json({ error: 'kademeId ve sinifId zorunludur.' });
    }
    const dersler = await getTymmDersler(String(kademeId), String(sinifId));
    res.json(dersler);
  } catch (err) {
    res.status(502).json({ error: err.message || 'TYMM ders listesi alınamadı.' });
  }
});

app.get('/api/tymm/uniteler', async (req, res) => {
  try {
    const { dersId, sinifId } = req.query;
    if (!dersId || !sinifId) {
      return res.status(400).json({ error: 'dersId ve sinifId zorunludur.' });
    }
    const uniteler = await getTymmUniteler(String(dersId), String(sinifId));
    res.json(uniteler);
  } catch (err) {
    res.status(502).json({ error: err.message || 'TYMM ünite listesi alınamadı.' });
  }
});

app.get('/api/tymm/kazanimlar', async (req, res) => {
  try {
    const { dersUrl, uniteId } = req.query;
    if (!uniteId) {
      return res.status(400).json({ error: 'uniteId zorunludur.' });
    }
    const data = await getTymmKazanimlar(String(dersUrl || ''), String(uniteId));
    res.json(data);
  } catch (err) {
    res.status(502).json({ error: err.message || 'TYMM öğrenme çıktıları alınamadı.' });
  }
});

app.get('/api/settings', (_req, res) => {
  res.json(getSettings());
});

app.put('/api/settings', (req, res) => {
  try {
    const saved = saveSettings(req.body || {});
    res.json(saved);
  } catch (err) {
    res.status(400).json({ error: err.message || 'Ayarlar kaydedilemedi.' });
  }
});

app.post('/api/settings/test', async (req, res) => {
  try {
    const { provider, config } = req.body || {};
    if (!provider) {
      return res.status(400).json({ error: 'Sağlayıcı belirtilmedi.' });
    }
    const result = await testProviderConnection(provider, config || {});
    res.json(result);
  } catch (err) {
    res.status(400).json({ error: err.message || 'Bağlantı testi başarısız.' });
  }
});

app.post('/api/settings/models', async (req, res) => {
  try {
    const { provider, config } = req.body || {};
    if (!provider) {
      return res.status(400).json({ error: 'Sağlayıcı belirtilmedi.' });
    }
    const models = await listProviderModels(provider, config || {});
    res.json({ models });
  } catch (err) {
    res.status(400).json({ error: err.message || 'Model listesi alınamadı.' });
  }
});

app.get('/api/contents', (_req, res) => {
  res.json(listContents());
});

app.get('/api/contents/:id', (req, res) => {
  const item = getContent(req.params.id);
  if (!item) {
    return res.status(404).json({ error: 'İçerik bulunamadı.' });
  }
  res.json(item);
});

app.get('/api/contents/:id/scorm', async (req, res) => {
  try {
    const item = getContent(req.params.id);
    if (!item) {
      return res.status(404).json({ error: 'İçerik bulunamadı.' });
    }
    const zipBuffer = await buildScormZipBuffer(item);
    const slug = (item.title || 'meb-etkinlik')
      .toLowerCase()
      .replace(/[^a-z0-9]+/gi, '_')
      .replace(/^_+|_+$/g, '')
      .slice(0, 60);
    res.setHeader('Content-Type', 'application/zip');
    res.setHeader('Content-Disposition', `attachment; filename="${slug || 'meb_etkinlik'}_SCORM.zip"`);
    res.send(zipBuffer);
  } catch (err) {
    res.status(500).json({ error: err.message || 'SCORM paketi oluşturulamadı.' });
  }
});

app.post('/api/contents/generate', async (req, res) => {
  try {
    const {
      level,
      levelLabel,
      grade,
      subject,
      topic = '',
      outcome,
      mode = 'template',
      gameType = 'quest',
      title,
      difficulty = 'orta',
      itemCount = 6,
      accessibilityProfile = 'standart',
      visualStyle = 'svg_rich',
      templatePreset = 'none',
      stageTheme = 'eba_classic',
      extraNotes = ''
    } = req.body || {};

    if (!subject || !outcome) {
      return res.status(400).json({ error: 'Ders ve MEB kazanımı alanları zorunludur.' });
    }

    const settings = getSettings();
    const { systemPrompt, userPrompt, expectJson } = buildPrompts({
      level,
      levelLabel,
      grade,
      subject,
      topic,
      outcome,
      mode,
      gameType,
      title,
      difficulty,
      itemCount,
      accessibilityProfile,
      visualStyle,
      templatePreset,
      stageTheme,
      extraNotes
    });

    const generated = await generateWithAI(settings, systemPrompt, userPrompt, expectJson);

    const isStage16x9 = gameType === 'stage16x9';
    const finalTitle =
      (title && title.trim()) ||
      ((mode === 'template' || isStage16x9) && generated?.title) ||
      `${grade} ${subject}${topic ? ` - ${topic}` : ''} Etkinliği`;

    const finalHtml = isStage16x9
      ? compileStage16x9Html({
          meta: { title: finalTitle, levelLabel, grade, subject, topic, outcome },
          data: generated,
          stageThemeId: stageTheme
        })
      : mode === 'html5'
      ? generated
      : null;

    const saved = saveContent({
      title: finalTitle,
      level,
      levelLabel,
      grade,
      subject,
      topic,
      outcome,
      mode: isStage16x9 ? 'html5' : mode,
      gameType,
      difficulty,
      itemCount,
      accessibilityProfile,
      templatePreset,
      provider: settings.activeProvider,
      payload: mode === 'template' && !isStage16x9 ? generated : null,
      htmlContent: finalHtml
    });

    res.status(201).json(saved);
  } catch (err) {
    res.status(500).json({ error: err.message || 'İçerik üretilirken bir hata oluştu.' });
  }
});

app.patch('/api/contents/:id', (req, res) => {
  const { title, favorite } = req.body || {};
  const patch = {};
  if (typeof title === 'string' && title.trim()) {
    patch.title = title.trim();
  }
  if (typeof favorite === 'boolean') {
    patch.favorite = favorite;
  }
  if (Object.keys(patch).length === 0) {
    return res.status(400).json({ error: 'Güncellenecek geçerli bir alan gönderilmedi.' });
  }
  const updated = updateContent(req.params.id, patch);
  if (!updated) {
    return res.status(404).json({ error: 'İçerik bulunamadı.' });
  }
  res.json(updated);
});

app.delete('/api/contents/:id', (req, res) => {
  const deleted = deleteContent(req.params.id);
  if (!deleted) {
    return res.status(404).json({ error: 'İçerik bulunamadı.' });
  }
  res.json({ ok: true });
});

// Toplu Üretim Kuyruğu (Batch Queue) Uç Noktaları
app.get('/api/batch/status', (_req, res) => {
  res.json(getBatchStatus());
});

app.post('/api/batch/preview', async (req, res) => {
  try {
    const { kademeId, sinifId, dersId, scope, uniteId } = req.body || {};
    if (!dersId || !sinifId) {
      return res.status(400).json({ error: 'Önce kademe, sınıf ve ders seçin.' });
    }
    const preview = await previewBatchItems({ kademeId, sinifId, dersId, scope, uniteId });
    res.json(preview);
  } catch (err) {
    res.status(500).json({ error: err.message || 'Kazanımlar taranamadı.' });
  }
});

app.post('/api/batch/start', async (req, res) => {
  try {
    const status = await startBatchQueue(req.body || {});
    res.status(201).json(status);
  } catch (err) {
    res.status(400).json({ error: err.message || 'Toplu üretim başlatılamadı.' });
  }
});

app.post('/api/batch/pause', (_req, res) => {
  res.json(pauseBatchQueue());
});

app.post('/api/batch/resume', (_req, res) => {
  res.json(resumeBatchQueue());
});

app.post('/api/batch/retry-failed', (_req, res) => {
  res.json(retryFailedBatchJobs());
});

app.post('/api/batch/clear', (_req, res) => {
  res.json(clearBatchQueue());
});

if (fs.existsSync(path.join(DIST_DIR, 'index.html'))) {
  app.use(express.static(DIST_DIR));
  app.get('*', (_req, res) => {
    res.sendFile(path.join(DIST_DIR, 'index.html'));
  });
}

app.listen(PORT, () => {
  console.log(`MEB Etkileşimli İçerik Sunucusu çalışıyor: http://localhost:${PORT}`);
});
