import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import crypto from 'crypto';
import {
  ensureDirectories,
  getSettings,
  listContents,
  saveContent
} from './storage.js';
import { buildPrompts } from './prompts.js';
import { compileStage16x9Html } from './stageShell.js';
import { generateWithAI } from './aiService.js';
import { getTymmUniteler, getTymmKazanimlar } from './tymmService.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const QUEUE_FILE = path.resolve(__dirname, '..', 'data', 'batch-queue.json');

const EMPTY_QUEUE = {
  status: 'idle', // 'idle' | 'running' | 'paused' | 'completed'
  delaySeconds: 15,
  skipExisting: true,
  createdAt: null,
  startedAt: null,
  updatedAt: null,
  currentJobId: null,
  waitingUntil: null,
  lastMessage: '',
  jobs: []
};

let queueState = loadQueueFromDisk();
let workerActive = false;
let sleepTimer = null;
let sleepResolver = null;

function loadQueueFromDisk() {
  ensureDirectories();
  if (!fs.existsSync(QUEUE_FILE)) {
    return structuredClone(EMPTY_QUEUE);
  }
  try {
    const parsed = JSON.parse(fs.readFileSync(QUEUE_FILE, 'utf-8'));
    const jobs = Array.isArray(parsed.jobs) ? parsed.jobs : [];
    // Sunucu yeniden başladıysa yarıda kalan 'running' işleri 'pending' yap ve kuyruğu duraklat
    for (const job of jobs) {
      if (job.status === 'running') {
        job.status = 'pending';
      }
    }
    const status = parsed.status === 'running' ? 'paused' : parsed.status || 'idle';
    return {
      ...structuredClone(EMPTY_QUEUE),
      ...parsed,
      status,
      currentJobId: null,
      waitingUntil: null,
      lastMessage:
        parsed.status === 'running'
          ? 'Sunucu yeniden başlatıldığı için kuyruk duraklatıldı. "Devam Et" ile kaldığınız yerden sürdürebilirsiniz.'
          : parsed.lastMessage || '',
      jobs
    };
  } catch {
    return structuredClone(EMPTY_QUEUE);
  }
}

function persistQueue() {
  ensureDirectories();
  queueState.updatedAt = new Date().toISOString();
  fs.writeFileSync(QUEUE_FILE, JSON.stringify(queueState, null, 2), 'utf-8');
}

function interruptibleSleep(ms) {
  return new Promise((resolve) => {
    sleepResolver = resolve;
    sleepTimer = setTimeout(() => {
      sleepTimer = null;
      sleepResolver = null;
      resolve();
    }, ms);
  });
}

function wakeWorker() {
  if (sleepTimer) {
    clearTimeout(sleepTimer);
    sleepTimer = null;
  }
  if (sleepResolver) {
    const fn = sleepResolver;
    sleepResolver = null;
    fn();
  }
}

function summarizeQueue() {
  const counts = {
    total: queueState.jobs.length,
    pending: 0,
    running: 0,
    done: 0,
    skipped: 0,
    failed: 0
  };
  for (const j of queueState.jobs) {
    if (counts[j.status] !== undefined) counts[j.status]++;
  }
  return {
    ...queueState,
    counts
  };
}

export function getBatchStatus() {
  return summarizeQueue();
}

export async function previewBatchItems({
  kademeId,
  sinifId,
  dersId,
  scope = 'course', // 'unit' | 'course'
  uniteId = ''
}) {
  const allUnits = await getTymmUniteler(String(dersId), String(sinifId));
  const targetUnits =
    scope === 'unit' && uniteId
      ? allUnits.filter((u) => String(u.id) === String(uniteId))
      : allUnits;

  const items = [];
  for (const unit of targetUnits) {
    try {
      const kData = await getTymmKazanimlar(unit.url || '', unit.id);
      for (const o of kData.outcomes || []) {
        items.push({
          uniteId: unit.id,
          topic: unit.duzeyAd ? `[${unit.duzeyAd}] ${unit.title}` : unit.title,
          outcome: o.text,
          components: o.components || [],
          keywords: kData.keywords || ''
        });
      }
    } catch {
      // Tek bir ünite alınamazsa diğer üniteleri taramaya devam et
    }
  }

  return {
    unitsCount: targetUnits.length,
    outcomesCount: items.length,
    items
  };
}

function parseRetrySeconds(errMsg = '') {
  const m = String(errMsg).match(/retry in\s+(\d+(?:\.\d+)?)s/i);
  if (m) return Math.ceil(Number(m[1]));
  const mMin = String(errMsg).match(/retry in\s+(\d+)m(\d+(?:\.\d+)?)s/i);
  if (mMin) return Number(mMin[1]) * 60 + Math.ceil(Number(mMin[2]));
  return null;
}

function isDailyQuotaError(errMsg = '') {
  const s = String(errMsg).toLowerCase();
  return s.includes('per day') || s.includes('limit: 0') || s.includes('billing');
}

function isRateLimitError(errMsg = '') {
  const s = String(errMsg).toLowerCase();
  return s.includes('quota') || s.includes('rate limit') || s.includes('429') || s.includes('too many requests');
}

function alreadyExists(job) {
  const existing = listContents();
  return existing.some(
    (c) =>
      c.subject === job.subject &&
      c.grade === job.grade &&
      c.outcome === job.outcome &&
      c.gameType === job.gameType
  );
}

async function runWorkerLoop() {
  if (workerActive) return;
  workerActive = true;

  try {
    while (queueState.status === 'running') {
      const nextJob = queueState.jobs.find((j) => j.status === 'pending');
      if (!nextJob) {
        queueState.status = 'completed';
        queueState.currentJobId = null;
        queueState.waitingUntil = null;
        queueState.lastMessage = 'Tüm toplu üretim kuyruğu tamamlandı!';
        persistQueue();
        break;
      }

      if (queueState.skipExisting && alreadyExists(nextJob)) {
        nextJob.status = 'skipped';
        nextJob.updatedAt = new Date().toISOString();
        queueState.lastMessage = `Atlandı (zaten kütüphanede var): ${nextJob.outcome.slice(0, 70)}`;
        persistQueue();
        continue;
      }

      nextJob.status = 'running';
      nextJob.error = null;
      nextJob.attempts = (nextJob.attempts || 0) + 1;
      nextJob.updatedAt = new Date().toISOString();
      queueState.currentJobId = nextJob.id;
      queueState.waitingUntil = null;
      queueState.lastMessage = `Üretiliyor: ${nextJob.topic} — ${nextJob.outcome.slice(0, 70)}`;
      persistQueue();

      try {
        const settings = getSettings();
        const { systemPrompt, userPrompt, expectJson } = buildPrompts({
          level: nextJob.level,
          levelLabel: nextJob.levelLabel,
          grade: nextJob.grade,
          subject: nextJob.subject,
          topic: nextJob.topic,
          outcome: nextJob.outcome,
          mode: nextJob.mode,
          gameType: nextJob.gameType,
          title: '',
          difficulty: nextJob.difficulty,
          itemCount: nextJob.itemCount,
          accessibilityProfile: nextJob.accessibilityProfile,
          visualStyle: nextJob.visualStyle,
          templatePreset: nextJob.templatePreset,
          stageTheme: nextJob.stageTheme || 'eba_classic',
          extraNotes: nextJob.extraNotes
        });

        const generated = await generateWithAI(settings, systemPrompt, userPrompt, expectJson);

        const isStage16x9 = nextJob.gameType === 'stage16x9';
        const codeMatch = nextJob.outcome.match(/^([A-ZÇĞİÖŞÜ0-9.]+)/);
        const codePrefix = codeMatch ? `${codeMatch[1]} ` : '';
        const finalTitle =
          ((nextJob.mode === 'template' || isStage16x9) && generated?.title) ||
          `${codePrefix}${nextJob.grade} ${nextJob.subject} — ${nextJob.topic}`.slice(0, 110);

        const finalHtml = isStage16x9
          ? compileStage16x9Html({
              meta: {
                title: finalTitle,
                levelLabel: nextJob.levelLabel,
                grade: nextJob.grade,
                subject: nextJob.subject,
                topic: nextJob.topic,
                outcome: nextJob.outcome
              },
              data: generated,
              stageThemeId: nextJob.stageTheme || 'eba_classic'
            })
          : nextJob.mode === 'html5'
          ? generated
          : null;

        const saved = saveContent({
          title: finalTitle,
          level: nextJob.level,
          levelLabel: nextJob.levelLabel,
          grade: nextJob.grade,
          subject: nextJob.subject,
          topic: nextJob.topic,
          outcome: nextJob.outcome,
          mode: isStage16x9 ? 'html5' : nextJob.mode,
          gameType: nextJob.gameType,
          difficulty: nextJob.difficulty,
          itemCount: nextJob.itemCount,
          accessibilityProfile: nextJob.accessibilityProfile,
          templatePreset: nextJob.templatePreset,
          provider: settings.activeProvider,
          payload: nextJob.mode === 'template' && !isStage16x9 ? generated : null,
          htmlContent: finalHtml
        });

        nextJob.status = 'done';
        nextJob.contentId = saved.id;
        nextJob.title = saved.title;
        nextJob.updatedAt = new Date().toISOString();
        queueState.currentJobId = null;
        queueState.lastMessage = `Tamamlandı: ${saved.title}`;
        persistQueue();
      } catch (err) {
        const msg = err?.message || 'Bilinmeyen üretim hatası';

        if (isDailyQuotaError(msg)) {
          nextJob.status = 'pending';
          nextJob.error = msg;
          queueState.status = 'paused';
          queueState.currentJobId = null;
          queueState.waitingUntil = null;
          queueState.lastMessage =
            'Günlük API kotası dolduğu için kuyruk otomatik duraklatıldı. Kota yenilenince "Devam Et" ile sürdürebilirsiniz.';
          persistQueue();
          break;
        }

        if (isRateLimitError(msg) && nextJob.attempts < 3) {
          const waitSec = Math.min(120, Math.max(20, (parseRetrySeconds(msg) || 35) + 5));
          nextJob.status = 'pending';
          nextJob.error = `Hız sınırı — ${waitSec} sn sonra tekrar denenecek`;
          queueState.currentJobId = null;
          queueState.waitingUntil = new Date(Date.now() + waitSec * 1000).toISOString();
          queueState.lastMessage = `API hız sınırı nedeniyle ${waitSec} saniye bekleniyor...`;
          persistQueue();
          await interruptibleSleep(waitSec * 1000);
          queueState.waitingUntil = null;
          persistQueue();
          continue;
        }

        nextJob.status = 'failed';
        nextJob.error = msg;
        nextJob.updatedAt = new Date().toISOString();
        queueState.currentJobId = null;
        queueState.lastMessage = `Hata (${nextJob.outcome.slice(0, 45)}): ${msg}`;
        persistQueue();
      }

      // Sonraki iş öncesi belirlenen bekleme süresi
      const hasMore = queueState.jobs.some((j) => j.status === 'pending');
      if (queueState.status === 'running' && hasMore && queueState.delaySeconds > 0) {
        queueState.waitingUntil = new Date(Date.now() + queueState.delaySeconds * 1000).toISOString();
        queueState.lastMessage = `Sonraki kazanım için ${queueState.delaySeconds} saniye bekleniyor...`;
        persistQueue();
        await interruptibleSleep(queueState.delaySeconds * 1000);
        queueState.waitingUntil = null;
        persistQueue();
      }
    }
  } finally {
    workerActive = false;
  }
}

export async function startBatchQueue({
  kademeId,
  sinifId,
  dersId,
  scope = 'course',
  uniteId = '',
  level,
  levelLabel,
  grade,
  subject,
  mode,
  gameType,
  difficulty = 'orta',
  itemCount = 6,
  accessibilityProfile = 'standart',
  visualStyle = 'svg_rich',
  templatePreset = 'none',
  stageTheme = 'eba_classic',
  extraNotes = '',
  delaySeconds = 15,
  skipExisting = true
}) {
  const preview = await previewBatchItems({ kademeId, sinifId, dersId, scope, uniteId });
  if (preview.items.length === 0) {
    throw new Error('Seçilen kapsamda üretilecek MEB öğrenme çıktısı bulunamadı.');
  }

  const now = new Date().toISOString();
  const jobs = preview.items.map((it) => {
    const enrichedNotes = [
      extraNotes,
      it.components?.length ? `Süreç Bileşenleri: ${it.components.join(' ')}` : '',
      it.keywords ? `Anahtar Kavramlar: ${it.keywords}` : ''
    ]
      .filter(Boolean)
      .join(' | ');

    return {
      id: crypto.randomUUID(),
      status: 'pending',
      level,
      levelLabel,
      grade,
      subject,
      topic: it.topic,
      outcome: it.outcome,
      mode,
      gameType,
      difficulty,
      itemCount: Number(itemCount) || 6,
      accessibilityProfile,
      visualStyle,
      templatePreset,
      stageTheme,
      extraNotes: enrichedNotes,
      contentId: null,
      title: null,
      error: null,
      attempts: 0,
      updatedAt: now
    };
  });

  queueState = {
    status: 'running',
    delaySeconds: Math.max(3, Math.min(180, Number(delaySeconds) || 15)),
    skipExisting: Boolean(skipExisting),
    createdAt: now,
    startedAt: now,
    updatedAt: now,
    currentJobId: null,
    waitingUntil: null,
    lastMessage: `${jobs.length} kazanımlık toplu üretim kuyruğu başlatıldı.`,
    jobs
  };
  persistQueue();
  wakeWorker();
  runWorkerLoop();
  return summarizeQueue();
}

export function pauseBatchQueue() {
  if (queueState.status === 'running') {
    queueState.status = 'paused';
    queueState.waitingUntil = null;
    queueState.lastMessage = 'Kuyruk kullanıcı tarafından duraklatıldı.';
    persistQueue();
    wakeWorker();
  }
  return summarizeQueue();
}

export function resumeBatchQueue() {
  const hasPending = queueState.jobs.some((j) => j.status === 'pending');
  if (!hasPending) {
    queueState.status = 'completed';
    queueState.lastMessage = 'Bekleyen kazanım kalmadı.';
    persistQueue();
    return summarizeQueue();
  }
  queueState.status = 'running';
  queueState.lastMessage = 'Kuyruk kaldığı yerden devam ettiriliyor...';
  persistQueue();
  runWorkerLoop();
  return summarizeQueue();
}

export function retryFailedBatchJobs() {
  let resetCount = 0;
  for (const job of queueState.jobs) {
    if (job.status === 'failed') {
      job.status = 'pending';
      job.error = null;
      job.attempts = 0;
      resetCount++;
    }
  }
  if (resetCount > 0) {
    queueState.status = 'running';
    queueState.lastMessage = `${resetCount} hatalı kazanım tekrar kuyruğa alındı.`;
    persistQueue();
    runWorkerLoop();
  }
  return summarizeQueue();
}

export function clearBatchQueue() {
  queueState = structuredClone(EMPTY_QUEUE);
  persistQueue();
  wakeWorker();
  return summarizeQueue();
}
