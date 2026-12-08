import { compileStage16x9Html } from './stageShell.js';

function buildFrontendDesignDemoHtml() {
  return `<!DOCTYPE html>
<html lang="tr">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>frontend-design · Millî Mücadele Kongreleri</title>
<style>
  :root {
    --bg: #f7f8fa;
    --paper: #ffffff;
    --ink: #141923;
    --muted: #4b5563;
    --rule: #d8dde6;
    --accent: #1d4ed8;
    --accent-soft: #eff6ff;
    --ok: #166534;
    --ok-soft: #ecfdf5;
    --err: #b91c1c;
    --err-soft: #fef2f2;
  }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body { width: 100%; height: 100%; overflow: hidden; background: #e8ecf3; color: var(--ink); font-family: system-ui, -apple-system, 'Segoe UI', sans-serif; }
  #viewport { width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; }
  #sahne { width: 1280px; height: 720px; background: var(--bg); position: relative; overflow: hidden; display: flex; flex-direction: column; transform-origin: center center; box-shadow: 0 24px 60px rgba(20,25,35,0.14); }
  header { height: 64px; background: var(--paper); border-bottom: 1px solid var(--rule); padding: 0 36px; display: flex; align-items: center; justify-content: space-between; }
  .brand { font-family: Georgia, 'Times New Roman', serif; font-size: 20px; font-weight: 700; letter-spacing: -0.01em; }
  .steps { display: flex; gap: 24px; }
  .step-tab { background: none; border: none; border-bottom: 2px solid transparent; padding: 20px 2px 18px; font-size: 14px; font-weight: 600; color: var(--muted); cursor: pointer; }
  .step-tab.active { color: var(--accent); border-bottom-color: var(--accent); }
  .step-tab.done { color: var(--ok); }
  .score { font-size: 14px; font-weight: 700; color: var(--accent); background: var(--accent-soft); padding: 6px 14px; border-radius: 4px; border: 1px solid #bfdbfe; }
  main { flex: 1; padding: 28px 36px 16px; display: grid; grid-template-columns: 1.45fr 1fr; gap: 28px; min-height: 0; }
  .editorial-stage { background: var(--paper); border: 1px solid var(--rule); padding: 32px 36px; display: flex; flex-direction: column; justify-content: space-between; }
  .eyeline { width: 64px; height: 3px; background: var(--accent); margin-bottom: 14px; }
  h1 { font-family: Georgia, 'Times New Roman', serif; font-size: 34px; line-height: 1.18; font-weight: 700; margin-bottom: 12px; max-width: 24ch; }
  .lead { font-size: 16px; line-height: 1.6; color: var(--muted); max-width: 58ch; }
  .timeline-wrap { margin: 22px 0; padding: 22px; background: #fafbfd; border: 1px solid var(--rule); }
  .timeline-nodes { display: grid; grid-template-columns: repeat(3, 1fr); gap: 14px; }
  .node-card { background: var(--paper); border: 1px solid var(--rule); padding: 14px; cursor: pointer; text-align: left; transition: border-color .15s; }
  .node-card:hover, .node-card.selected { border-color: var(--accent); background: var(--accent-soft); }
  .node-date { font-size: 12px; font-weight: 700; color: var(--accent); margin-bottom: 4px; }
  .node-title { font-family: Georgia, serif; font-size: 17px; font-weight: 700; margin-bottom: 4px; }
  .node-desc { font-size: 13px; color: var(--muted); line-height: 1.45; }
  .rail { display: flex; flex-direction: column; gap: 16px; min-height: 0; }
  .decision-box { flex: 1; background: var(--paper); border: 1px solid var(--rule); padding: 24px; display: flex; flex-direction: column; gap: 12px; overflow-y: auto; }
  .decision-box h2 { font-family: Georgia, serif; font-size: 21px; font-weight: 700; }
  .choice { width: 100%; text-align: left; background: var(--paper); border: 1px solid var(--rule); padding: 13px 16px; font-size: 14.5px; font-weight: 600; color: var(--ink); cursor: pointer; }
  .choice:hover:not(:disabled) { border-color: var(--accent); background: var(--accent-soft); }
  .choice.ok { border-color: var(--ok); background: var(--ok-soft); color: var(--ok); }
  .choice.err { border-color: var(--err); background: var(--err-soft); color: var(--err); }
  .feedback { min-height: 92px; background: var(--paper); border: 1px solid var(--rule); border-left: 4px solid var(--accent); padding: 14px 18px; font-size: 14px; line-height: 1.5; display: flex; align-items: center; }
  .feedback.ok { background: var(--ok-soft); border-color: var(--ok); color: var(--ok); }
  .feedback.err { background: var(--err-soft); border-color: var(--err); color: var(--err); }
  footer { height: 60px; padding: 0 36px 14px; display: flex; align-items: center; justify-content: space-between; }
  .btn { padding: 10px 20px; border: 1px solid var(--rule); background: var(--paper); color: var(--ink); font-weight: 600; font-size: 14px; cursor: pointer; }
  .btn-primary { background: var(--accent); border-color: var(--accent); color: #ffffff; }
  .btn:disabled { opacity: 0.4; cursor: not-allowed; }
</style>
</head>
<body>
<div id="viewport">
  <div id="sahne">
    <header>
      <div class="brand">frontend-design · T.C. İnkılap Tarihi</div>
      <nav class="steps" id="stepNav"></nav>
      <div class="score" id="scoreEl">0 puan</div>
    </header>
    <main>
      <section class="editorial-stage">
        <div>
          <div class="eyeline"></div>
          <h1 id="stageTitle"></h1>
          <p class="lead" id="stageLead"></p>
        </div>
        <div class="timeline-wrap" id="visualArea"></div>
        <div style="font-size:13px;color:var(--muted);" id="stageFoot"></div>
      </section>
      <aside class="rail">
        <div class="decision-box">
          <h2 id="panelTitle"></h2>
          <p style="font-size:14px;color:var(--muted);" id="panelDesc"></p>
          <div id="choices" style="display:flex;flex-direction:column;gap:10px;margin-top:4px;"></div>
        </div>
        <div class="feedback" id="feedback" role="status" aria-live="polite">
          Soldaki tarihî durakları inceleyin veya sağdaki soruyu yanıtlayın.
        </div>
      </aside>
    </main>
    <footer>
      <button type="button" class="btn" id="prevBtn">Önceki adım</button>
      <button type="button" class="btn btn-primary" id="nextBtn">Sonraki adım</button>
    </footer>
  </div>
</div>
<script>
  function scale() {
    const s = Math.min(window.innerWidth / 1280, window.innerHeight / 720, 1);
    document.getElementById('sahne').style.transform = 'scale(' + s + ')';
  }
  window.addEventListener('resize', scale); scale();

  const STAGES = [
    {
      tab: '1. Kongreleri incele',
      title: 'Millî Mücadele’nin Hazırlık Dönemi',
      lead: 'Amasya Genelgesi ile başlayan örgütlenme süreci, Erzurum ve Sivas kongreleriyle ulusal iradeye dönüştü.',
      foot: 'İTA.8.2.3 · Hazırlık dönemindeki kongreleri ve kararları analiz eder.',
      panelTitle: 'Üç durağı karşılaştırın',
      panelDesc: 'Soldaki her durağa tıklayarak temel kararını okuyun.',
      type: 'nodes',
      nodes: [
        { date: '22 Haziran 1919', title: 'Amasya Genelgesi', desc: 'Kurtuluş Savaşı’nın amacı, gerekçesi ve yöntemi ilk kez açıklandı.' },
        { date: '23 Temmuz 1919', title: 'Erzurum Kongresi', desc: '“Millî sınırlar içinde vatan bir bütündür, parçalanamaz” kararı alındı.' },
        { date: '4 Eylül 1919', title: 'Sivas Kongresi', desc: 'Tüm yararlı cemiyetler Anadolu ve Rumeli Müdafaa-i Hukuk Cemiyeti altında birleştirildi.' }
      ]
    },
    {
      tab: '2. Kararı analiz et',
      title: 'Bölgeselden Ulusala Geçiş',
      lead: 'Erzurum Kongresi toplanış bakımından bölgesel olsa da aldığı kararlar bakımından tüm yurdu kapsayan ulusal bir nitelik taşır.',
      foot: 'Kavramsal ayrım: Toplanış amacı ile alınan kararların kapsamı arasındaki ilişki.',
      panelTitle: 'Hangisi Sivas Kongresi’nin sonucudur?',
      panelDesc: 'Yurdun tamamını ilgilendiren en kapsamlı örgütsel kararı seçin.',
      type: 'quiz',
      options: [
        'Tüm millî cemiyetlerin tek çatı altında birleştirilmesi',
        'Sadece Doğu Anadolu illerinin temsil edilmesi',
        'Manda ve himaye fikrinin geçici olarak kabul edilmesi'
      ],
      correct: 0,
      explain: 'Sivas Kongresi tüm cemiyetleri tek merkezde birleştirerek Millî Mücadele’yi ulusal ölçekte yönetilebilir kıldı.'
    },
    {
      tab: '3. Değerlendir',
      title: 'Tam Bağımsızlık İlkesi',
      lead: 'Hem Erzurum hem Sivas kongrelerinde kesin biçimde reddedilen yaklaşım, yeni Türk devletinin tam bağımsızlık temelini belirledi.',
      foot: 'Tebrikler: frontend-design skill standartlarıyla üretilmiş editoryal 16:9 örnek tamamlandı.',
      panelTitle: 'Kesin olarak reddedilen kavram nedir?',
      panelDesc: 'Tam bağımsızlıkla bağdaşmayan yönetim önerisini seçin.',
      type: 'quiz',
      options: ['Manda ve himaye', 'Ulusal egemenlik', 'Temsil Heyeti'],
      correct: 0,
      explain: 'Manda ve himaye ilk kez Erzurum’da, kesin olarak Sivas Kongresi’nde reddedildi.'
    }
  ];

  let idx = 0, score = 0;
  const done = {}, seenNodes = {}, answered = {};

  function setFb(msg, cls = '') {
    const f = document.getElementById('feedback');
    f.className = 'feedback ' + cls;
    f.textContent = msg;
  }

  function render() {
    const st = STAGES[idx];
    const nav = document.getElementById('stepNav');
    nav.innerHTML = '';
    STAGES.forEach((s, i) => {
      const b = document.createElement('button');
      b.className = 'step-tab' + (i === idx ? ' active' : done[i] ? ' done' : '');
      b.textContent = s.tab;
      b.onclick = () => { idx = i; render(); };
      nav.appendChild(b);
    });
    document.getElementById('scoreEl').textContent = score + ' puan';
    document.getElementById('stageTitle').textContent = st.title;
    document.getElementById('stageLead').textContent = st.lead;
    document.getElementById('stageFoot').textContent = st.foot;
    document.getElementById('panelTitle').textContent = st.panelTitle;
    document.getElementById('panelDesc').textContent = st.panelDesc;
    document.getElementById('prevBtn').disabled = idx === 0;
    document.getElementById('nextBtn').textContent = idx === STAGES.length - 1 ? 'Baştan incele' : 'Sonraki adım';

    const vis = document.getElementById('visualArea');
    const ch = document.getElementById('choices');
    vis.innerHTML = ''; ch.innerHTML = '';

    if (st.type === 'nodes') {
      const grid = document.createElement('div');
      grid.className = 'timeline-nodes';
      st.nodes.forEach((n, ni) => {
        const card = document.createElement('button');
        card.className = 'node-card' + (seenNodes[ni] ? ' selected' : '');
        card.innerHTML = '<div class="node-date">' + n.date + '</div><div class="node-title">' + n.title + '</div><div class="node-desc">' + n.desc + '</div>';
        card.onclick = () => {
          seenNodes[ni] = true;
          if (Object.keys(seenNodes).length === 3 && !done[idx]) { done[idx] = true; score += 30; }
          setFb(n.title + ' (' + n.date + '): ' + n.desc, 'ok');
          render();
        };
        grid.appendChild(card);
      });
      vis.appendChild(grid);
      const info = document.createElement('div');
      info.style.cssText = 'font-size:14px;color:var(--muted);line-height:1.6;';
      info.textContent = 'İncelenen durak: ' + Object.keys(seenNodes).length + ' / 3. Her durağa tıklayarak karşılaştırmayı tamamlayın.';
      ch.appendChild(info);
    } else {
      vis.innerHTML = '<div style="font-family:Georgia,serif;font-size:20px;line-height:1.5;color:#141923;">“Millî sınırlar içinde vatan bir bütündür, bölünemez. Yabancı bir devletin koruyuculuğu kabul edilemez.”</div><div style="margin-top:10px;font-size:13px;color:#4b5563;">Erzurum ve Sivas Kongre Kararları Özeti</div>';
      st.options.forEach((opt, oi) => {
        const btn = document.createElement('button');
        btn.className = 'choice';
        if (answered[idx] !== undefined) {
          btn.disabled = true;
          if (oi === st.correct) btn.classList.add('ok');
          else if (oi === answered[idx]) btn.classList.add('err');
        }
        btn.textContent = opt;
        btn.onclick = () => {
          answered[idx] = oi;
          done[idx] = true;
          if (oi === st.correct) { score += 35; setFb('Doğru: ' + st.explain, 'ok'); }
          else { setFb('Açıklama: ' + st.explain, 'err'); }
          render();
        };
        ch.appendChild(btn);
      });
    }
  }

  document.getElementById('prevBtn').onclick = () => { if (idx > 0) { idx--; render(); } };
  document.getElementById('nextBtn').onclick = () => { idx = idx + 1 < STAGES.length ? idx + 1 : 0; render(); };
  render();
</script>
</body>
</html>`;
}

function buildCanvasDesignDemoHtml() {
  return `<!DOCTYPE html>
<html lang="tr">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>canvas-design · Dalga & Harmonik Gözlemevi</title>
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body { width: 100%; height: 100%; overflow: hidden; background: #e5e2d8; color: #1c1d21; font-family: system-ui, -apple-system, sans-serif; }
  #viewport { width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; }
  #sahne { width: 1280px; height: 720px; background: #f4f3ee; padding: 26px; display: flex; flex-direction: column; gap: 16px; transform-origin: center center; box-shadow: 0 24px 60px rgba(28,29,33,0.16); }
  .top-bar { display: flex; justify-content: space-between; align-items: baseline; border-bottom: 1.5px solid #d6d3c9; padding-bottom: 10px; }
  .mono { font-family: ui-monospace, SFMono-Regular, Consolas, monospace; font-size: 13px; letter-spacing: 0.04em; color: #57585f; }
  .title { font-size: 22px; font-weight: 800; letter-spacing: -0.02em; }
  .canvas-frame { flex: 1; background: #fbfaf6; border: 1.5px solid #d6d3c9; position: relative; overflow: hidden; }
  canvas { width: 100%; height: 100%; display: block; }
  .telemetry { position: absolute; top: 14px; right: 18px; font-family: ui-monospace, monospace; font-size: 13px; color: #0369a1; background: rgba(251,250,246,0.9); padding: 6px 12px; border: 1px solid #d6d3c9; }
  .controls { display: grid; grid-template-columns: 1fr 1fr 1fr 1.3fr; gap: 16px; align-items: center; background: #fbfaf6; border: 1.5px solid #d6d3c9; padding: 14px 20px; }
  .ctrl label { display: flex; justify-content: space-between; font-size: 13px; font-weight: 700; margin-bottom: 6px; }
  .ctrl input[type=range] { width: 100%; accent-color: #0369a1; }
  .challenge { display: flex; align-items: center; justify-content: space-between; gap: 12px; }
  .btn { padding: 10px 16px; border: none; background: #1c1d21; color: #fbfaf6; font-weight: 700; font-size: 13px; cursor: pointer; border-radius: 4px; }
  .btn:hover { background: #0369a1; }
  #obsMsg { font-size: 13px; font-weight: 600; color: #15803d; }
</style>
</head>
<body>
<div id="viewport">
  <div id="sahne">
    <div class="top-bar">
      <div>
        <span class="mono">canvas-design · CHROMATIC OBSERVATION · 60 FPS</span>
        <div class="title">Ses ve Dalga Harmonik Gözlemevi (Canlı HTML5 Canvas)</div>
      </div>
      <div class="mono">6. SINIF FEN · SESİN ÖZELLİKLERİ</div>
    </div>
    <div class="canvas-frame">
      <canvas id="obsCanvas"></canvas>
      <div class="telemetry" id="telemetry">f = 2.0 Hz · A = 70 px · T = 0.50 s</div>
    </div>
    <div class="controls">
      <div class="ctrl">
        <label><span>Frekans (Tizlik)</span><span id="fVal">2.0 Hz</span></label>
        <input type="range" id="freq" min="1" max="5" step="0.2" value="2" />
      </div>
      <div class="ctrl">
        <label><span>Genlik (Şiddet)</span><span id="aVal">70 px</span></label>
        <input type="range" id="amp" min="20" max="125" step="5" value="70" />
      </div>
      <div class="ctrl">
        <label><span>Faz Hızı</span><span id="sVal">1.5x</span></label>
        <input type="range" id="spd" min="0" max="4" step="0.2" value="1.5" />
      </div>
      <div class="challenge">
        <div id="obsMsg">Görev: Yüksek şiddetli (A ≥ 100) ve ince (f ≥ 3.6 Hz) ses dalgası oluştur.</div>
        <button type="button" class="btn" id="checkBtn">Kontrol Et</button>
      </div>
    </div>
  </div>
</div>
<script>
  function scale() {
    const s = Math.min(window.innerWidth / 1280, window.innerHeight / 720, 1);
    document.getElementById('sahne').style.transform = 'scale(' + s + ')';
  }
  window.addEventListener('resize', scale); scale();

  const canvas = document.getElementById('obsCanvas');
  const ctx = canvas.getContext('2d');
  const freqEl = document.getElementById('freq');
  const ampEl = document.getElementById('amp');
  const spdEl = document.getElementById('spd');

  function resizeCanvas() {
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    canvas.width = Math.round(rect.width * dpr);
    canvas.height = Math.round(rect.height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resizeCanvas();

  let phase = 0;
  let last = performance.now();

  function draw(now) {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;

    const f = parseFloat(freqEl.value);
    const A = parseFloat(ampEl.value);
    const spd = parseFloat(spdEl.value);
    phase += dt * spd * 3.2;

    document.getElementById('fVal').textContent = f.toFixed(1) + ' Hz';
    document.getElementById('aVal').textContent = A + ' px';
    document.getElementById('sVal').textContent = spd.toFixed(1) + 'x';
    document.getElementById('telemetry').textContent =
      'f = ' + f.toFixed(1) + ' Hz · A = ' + A + ' px · T = ' + (1 / f).toFixed(2) + ' s';

    const w = canvas.clientWidth, h = canvas.clientHeight;
    const cy = h / 2;
    ctx.clearRect(0, 0, w, h);

    // İnce sistematik gözlem ızgarası
    ctx.strokeStyle = '#e7e4db';
    ctx.lineWidth = 1;
    for (let x = 0; x < w; x += 40) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke(); }
    for (let y = 0; y < h; y += 40) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke(); }

    // Faz çemberi (sol)
    const cx = 200;
    ctx.strokeStyle = '#cbd5e1'; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.arc(cx, cy, 125, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = '#0369a1'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(cx, cy, A, 0, Math.PI * 2); ctx.stroke();

    const px = cx + Math.cos(phase) * A;
    const py = cy + Math.sin(phase) * A;

    ctx.strokeStyle = '#c2410c'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(px, py); ctx.stroke();
    ctx.fillStyle = '#c2410c';
    ctx.beginPath(); ctx.arc(px, py, 7, 0, Math.PI * 2); ctx.fill();

    // Yatay eksen + bağlantı çizgisi
    const startX = 365;
    ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(startX, cy); ctx.lineTo(w - 30, cy); ctx.stroke();
    ctx.setLineDash([5, 5]); ctx.strokeStyle = '#c2410c';
    ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(startX, py); ctx.stroke();
    ctx.setLineDash([]);

    // İkincil harmonik (silik)
    ctx.strokeStyle = 'rgba(194, 65, 12, 0.28)'; ctx.lineWidth = 2;
    ctx.beginPath();
    for (let x = 0; x <= w - startX - 30; x += 2) {
      const y = cy + Math.sin(phase - (x / 180) * f * 2) * (A * 0.45);
      if (x === 0) ctx.moveTo(startX + x, y); else ctx.lineTo(startX + x, y);
    }
    ctx.stroke();

    // Ana dalga eğrisi
    ctx.strokeStyle = '#0369a1'; ctx.lineWidth = 3.5;
    ctx.beginPath();
    for (let x = 0; x <= w - startX - 30; x += 2) {
      const y = cy + Math.sin(phase - (x / 160) * f) * A;
      if (x === 0) ctx.moveTo(startX + x, y); else ctx.lineTo(startX + x, y);
    }
    ctx.stroke();

    // Klinik etiketler
    ctx.fillStyle = '#57585f';
    ctx.font = '600 12px ui-monospace, monospace';
    ctx.fillText('FAZ ÇEMBERİ (r = A)', cx - 64, cy + 158);
    ctx.fillText('ZAMAN-GENLİK DALGA PROJEKSİYONU', startX, 34);

    requestAnimationFrame(draw);
  }
  requestAnimationFrame(draw);

  document.getElementById('checkBtn').onclick = () => {
    const f = parseFloat(freqEl.value), A = parseFloat(ampEl.value);
    const msg = document.getElementById('obsMsg');
    if (f >= 3.6 && A >= 100) {
      msg.style.color = '#15803d';
      msg.textContent = '✓ Harika! Yüksek genlik şiddeti, yüksek frekans ise sesin inceliğini artırdı.';
    } else {
      msg.style.color = '#b45309';
      msg.textContent = 'İpucu: Frekansı 3.6 Hz ve üzerine, genliği 100 px ve üzerine çıkarıp tekrar dene.';
    }
  };
</script>
</body>
</html>`;
}

function buildThreeJsDemoHtml() {
  return `<!DOCTYPE html>
<html lang="tr">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>threejs-skills · 3B Atom Modeli</title>
<script type="importmap">
{
  "imports": {
    "three": "/libs/three/build/three.module.js",
    "three/addons/": "/libs/three/examples/jsm/"
  }
}
</script>
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body { width: 100%; height: 100%; overflow: hidden; background: #050814; color: #f8fafc; font-family: system-ui, -apple-system, sans-serif; }
  .layout { width: 100%; height: 100%; display: grid; grid-template-columns: 1.65fr 1fr; }
  #stage3d { position: relative; width: 100%; height: 100%; background: radial-gradient(circle at 45% 45%, #162246 0%, #060a14 100%); overflow: hidden; }
  .hud-tag { position: absolute; top: 16px; left: 16px; background: rgba(12, 39, 72, 0.85); border: 1px solid #38bdf8; color: #7dd3fc; padding: 6px 14px; border-radius: 999px; font: 700 12px ui-monospace, monospace; z-index: 5; }
  .hud-hint { position: absolute; bottom: 14px; left: 50%; transform: translateX(-50%); background: rgba(9, 13, 26, 0.8); border: 1px solid #1e2b4a; color: #cbd5e1; padding: 6px 14px; border-radius: 999px; font-size: 12px; z-index: 5; white-space: nowrap; }
  .panel { background: #0e1629; border-left: 1px solid #1e2b4a; padding: 22px; display: flex; flex-direction: column; gap: 14px; overflow-y: auto; }
  h1 { font-size: 21px; font-weight: 800; color: #f8fafc; }
  .sub { font-size: 13px; color: #94a3b8; }
  .part-btn { width: 100%; text-align: left; padding: 12px 14px; border-radius: 10px; border: 1.5px solid #233356; background: #141f38; color: #f8fafc; font-weight: 700; font-size: 14px; cursor: pointer; transition: all .15s; }
  .part-btn:hover, .part-btn.active { border-color: #38bdf8; background: #0c2748; }
  .info-box { padding: 14px; border-radius: 12px; background: #091326; border: 1.5px solid #1e3a5f; font-size: 14px; line-height: 1.55; color: #e2e8f0; min-height: 96px; }
  .slider-row { display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: #cbd5e1; }
  .quiz-box { margin-top: auto; padding: 14px; border-radius: 12px; background: #111c36; border: 1.5px solid #293c66; display: flex; flex-direction: column; gap: 8px; }
  .q-opt { padding: 9px 12px; border-radius: 8px; border: 1px solid #334a78; background: #172544; color: #f8fafc; font-size: 13px; font-weight: 600; cursor: pointer; text-align: left; }
  .q-opt:hover { border-color: #fbbf24; }
  .q-opt.ok { background: #064e3b; border-color: #34d399; color: #a7f3d0; }
  .q-opt.err { background: #450a0a; border-color: #f87171; color: #fecaca; }
</style>
</head>
<body>
<div class="layout">
  <div id="stage3d">
    <div class="hud-tag">threejs-skills · GERÇEK WebGL 3B</div>
    <div class="hud-hint">Fare ile sürükleyerek 360° döndür · Tekerlek ile yakınlaştır</div>
  </div>
  <aside class="panel">
    <div>
      <h1>3B Atom Yapısı Modeli</h1>
      <div class="sub">7. Sınıf Fen Bilimleri · FB.7.4.1.1 · Yerel Three.js + OrbitControls</div>
    </div>
    <div style="display:flex;flex-direction:column;gap:8px;">
      <button type="button" class="part-btn active" data-part="all">🌐 Genel 3B Görünüm</button>
      <button type="button" class="part-btn" data-part="proton">🔴 Proton (+) — Çekirdek</button>
      <button type="button" class="part-btn" data-part="neutron">⚪ Nötron (0) — Çekirdek</button>
      <button type="button" class="part-btn" data-part="electron">🔵 Elektron (-) — Yörünge</button>
    </div>
    <div class="info-box" id="infoBox">
      <strong>3B Atom Modeli:</strong> Merkezde proton (+) ve nötronlardan (0) oluşan çekirdek, çevresinde yüksek hızla dolanan elektronlar (-) bulunur.
    </div>
    <div class="slider-row">
      <label for="spd">Elektron Yörünge Hızı: <strong id="spdTxt">1.0x</strong></label>
      <input id="spd" type="range" min="0" max="3" step="0.2" value="1" />
    </div>
    <div class="quiz-box">
      <strong style="font-size:13.5px;color:#fbbf24;">Hızlı 3B Kontrol: Atomun çekirdeğinde hangi parçacıklar bulunur?</strong>
      <button type="button" class="q-opt" data-ok="1">Proton (+) ve Nötron (0)</button>
      <button type="button" class="q-opt" data-ok="0">Yalnızca Elektron (-)</button>
      <div id="qMsg" style="font-size:12.5px;color:#94a3b8;"></div>
    </div>
  </aside>
</div>
<script type="module">
  import * as THREE from 'three';
  import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

  const container = document.getElementById('stage3d');
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(48, container.clientWidth / container.clientHeight, 0.1, 100);
  camera.position.set(0, 2.2, 7.2);

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(container.clientWidth, container.clientHeight);
  container.appendChild(renderer.domElement);

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;

  scene.add(new THREE.HemisphereLight(0x93c5fd, 0x0f172a, 1.1));
  const dirLight = new THREE.DirectionalLight(0xffffff, 1.8);
  dirLight.position.set(5, 7, 6);
  scene.add(dirLight);
  const rimLight = new THREE.PointLight(0x38bdf8, 2.2, 20);
  rimLight.position.set(-5, -3, 4);
  scene.add(rimLight);

  // Çekirdek (Protonlar & Nötronlar)
  const nucleusGroup = new THREE.Group();
  const pMat = new THREE.MeshStandardMaterial({ color: 0xef4444, roughness: 0.3, metalness: 0.2 });
  const nMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.35, metalness: 0.15 });
  const sphereGeo = new THREE.SphereGeometry(0.42, 28, 28);
  const offsets = [
    [0.32, 0.22, 0.18, true], [-0.32, -0.18, 0.24, false],
    [0.2, -0.32, -0.22, true], [-0.25, 0.28, -0.2, false],
    [0, 0.05, -0.36, true], [0.05, -0.05, 0.36, false]
  ];
  offsets.forEach(([x, y, z, isProton]) => {
    const m = new THREE.Mesh(sphereGeo, isProton ? pMat : nMat);
    m.position.set(x, y, z);
    nucleusGroup.add(m);
  });
  scene.add(nucleusGroup);

  // 3 Eğimli Elektron Yörüngesi
  const orbitConfigs = [
    { rx: 0.45, ry: 0.2, rz: 0.35, color: 0x38bdf8, radius: 2.7, phase: 0 },
    { rx: -0.65, ry: 0.5, rz: 1.15, color: 0x34d399, radius: 3.0, phase: 2.1 },
    { rx: 1.1, ry: -0.35, rz: -0.5, color: 0xfbbf24, radius: 3.3, phase: 4.2 }
  ];
  const electrons = [];
  orbitConfigs.forEach((cfg) => {
    const grp = new THREE.Group();
    grp.rotation.set(cfg.rx, cfg.ry, cfg.rz);
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(cfg.radius, 0.025, 12, 90),
      new THREE.MeshBasicMaterial({ color: cfg.color, transparent: true, opacity: 0.55 })
    );
    grp.add(ring);
    const elec = new THREE.Mesh(
      new THREE.SphereGeometry(0.18, 20, 20),
      new THREE.MeshStandardMaterial({ color: cfg.color, emissive: cfg.color, emissiveIntensity: 0.6, roughness: 0.2 })
    );
    grp.add(elec);
    scene.add(grp);
    electrons.push({ mesh: elec, radius: cfg.radius, angle: cfg.phase });
  });

  const INFO = {
    all: '<strong>3B Atom Modeli:</strong> Merkezde proton (+) ve nötronlardan (0) oluşan çekirdek, çevresinde yüksek hızla dolanan elektronlar (-) bulunur.',
    proton: '<strong>🔴 Proton (+):</strong> Çekirdekte yer alan pozitif yüklü parçacıktır. Atomun kimliğini (atom numarasını) belirler.',
    neutron: '<strong>⚪ Nötron (0):</strong> Çekirdekte yer alan yüksüz parçacıktır. Protonlarla birlikte atomun kütlesinin büyük bölümünü oluşturur.',
    electron: '<strong>🔵 Elektron (-):</strong> Çekirdek çevresindeki katmanlarda çok hızlı hareket eden negatif yüklü parçacıktır.'
  };
  let targetCam = new THREE.Vector3(0, 2.2, 7.2);
  let speed = 1.0;

  document.querySelectorAll('.part-btn').forEach((btn) => {
    btn.onclick = () => {
      document.querySelectorAll('.part-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const k = btn.dataset.part;
      document.getElementById('infoBox').innerHTML = INFO[k];
      if (k === 'proton' || k === 'neutron') targetCam.set(0.8, 0.8, 3.2);
      else if (k === 'electron') targetCam.set(3.5, 2.6, 5.8);
      else targetCam.set(0, 2.2, 7.2);
    };
  });

  document.getElementById('spd').oninput = (e) => {
    speed = parseFloat(e.target.value);
    document.getElementById('spdTxt').textContent = speed.toFixed(1) + 'x';
  };

  document.querySelectorAll('.q-opt').forEach((btn) => {
    btn.onclick = () => {
      const ok = btn.dataset.ok === '1';
      btn.classList.add(ok ? 'ok' : 'err');
      document.getElementById('qMsg').textContent = ok
        ? '✓ Doğru! Çekirdekte proton (+) ve nötron (0) bulunur; elektronlar yörüngededir.'
        : 'Tekrar incele: Elektronlar çekirdekte değil, dış katmanlarda dolanır.';
    };
  });

  window.addEventListener('resize', () => {
    camera.aspect = container.clientWidth / container.clientHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(container.clientWidth, container.clientHeight);
  });

  let prev = performance.now();
  renderer.setAnimationLoop((now) => {
    const delta = Math.min(0.05, (now - prev) / 1000);
    prev = now;
    nucleusGroup.rotation.y += delta * 0.5 * speed;
    electrons.forEach((e, i) => {
      e.angle += delta * (1.5 + i * 0.35) * speed;
      e.mesh.position.set(Math.cos(e.angle) * e.radius, Math.sin(e.angle) * e.radius, 0);
    });
    camera.position.lerp(targetCam, 0.04);
    controls.update();
    renderer.render(scene, camera);
  });
</script>
</body>
</html>`;
}

function buildMebSvgStageDemoHtml() {
  return compileStage16x9Html({
    stageThemeId: 'skill_meb_svg_stage',
    meta: {
      title: 'Akıllı Şehir ve Bilişim Ekosistemi (meb-svg-stage-design)',
      levelLabel: 'Temel Eğitim',
      grade: '5. Sınıf',
      subject: 'Bilişim Teknolojileri ve Yazılım Dersi',
      topic: '1. Tema: Bilişim Teknolojilerinin Hayatımızdaki Yeri',
      outcome: 'BTY.5.1.1. Günlük yaşamda kullanılan bilişim teknolojilerini sınıflandırabilme'
    },
    data: {
      title: 'Akıllı Şehir ve Bilişim Ekosistemi',
      subtitle: 'meb-svg-stage-design skill standartlarıyla çok katmanlı 16:9 SVG sahnesi',
      stages: [
        {
          id: 'ms1',
          stepLabel: 'Keşfet',
          title: 'Şehirdeki Bilişim Alanlarını Tanı',
          instruction: 'Eğitim, Sağlık ve Ulaşım kartlarına tıklayarak akıllı şehirdeki dijital uygulamaları keşfet.',
          sceneCaption: 'Çok katmanlı vektör sahne: Bilişim teknolojileri hayatın her alanında hız ve kolaylık sağlar.',
          hint: 'Üç alanı da incelediğinde sonraki aşamaya hazır olacaksın.',
          svgScene: `<svg viewBox='0 0 680 420' xmlns='http://www.w3.org/2000/svg'>
            <defs>
              <linearGradient id='msSky' x1='0' y1='0' x2='0' y2='1'><stop offset='0%' stop-color='#ccfbf1'/><stop offset='100%' stop-color='#f0fdfa'/></linearGradient>
            </defs>
            <rect width='680' height='420' rx='18' fill='url(#msSky)'/>
            <circle cx='590' cy='76' r='34' fill='#fde68a'/>
            <rect x='0' y='330' width='680' height='90' fill='#1e3a5f' fill-opacity='0.14'/>
            <rect x='54' y='152' width='156' height='186' rx='14' fill='#1e3a5f'/>
            <rect x='74' y='182' width='36' height='36' rx='6' fill='#99f6e4'/><rect x='154' y='182' width='36' height='36' rx='6' fill='#99f6e4'/>
            <rect x='66' y='118' width='132' height='28' rx='14' fill='#0d9488'/>
            <text x='132' y='137' text-anchor='middle' fill='#ffffff' font-size='14' font-weight='800' font-family='system-ui'>🎓 EĞİTİM (EBA)</text>
            <rect x='262' y='120' width='156' height='218' rx='14' fill='#0f766e'/>
            <rect x='324' y='154' width='32' height='10' rx='3' fill='#ffffff'/><rect x='335' y='143' width='10' height='32' rx='3' fill='#ffffff'/>
            <rect x='274' y='86' width='132' height='28' rx='14' fill='#d97706'/>
            <text x='340' y='105' text-anchor='middle' fill='#ffffff' font-size='14' font-weight='800' font-family='system-ui'>🏥 SAĞLIK (MHRS)</text>
            <rect x='470' y='174' width='156' height='164' rx='14' fill='#0284c7'/>
            <rect x='482' y='140' width='132' height='28' rx='14' fill='#1e3a5f'/>
            <text x='548' y='159' text-anchor='middle' fill='#ffffff' font-size='14' font-weight='800' font-family='system-ui'>🚌 ULAŞIM (GPS)</text>
          </svg>`,
          interactionType: 'explore',
          data: {
            cards: [
              { id: 'a1', label: '🎓 Eğitim Teknolojileri', detail: 'EBA, etkileşimli akıllı tahta ve dijital kütüphaneler öğrenmeyi zenginleştirir.' },
              { id: 'a2', label: '🏥 Sağlık Teknolojileri', detail: 'MHRS randevu sistemi, e-Nabız ve dijital görüntüleme cihazları sağlık hizmetlerini hızlandırır.' },
              { id: 'a3', label: '🚌 Ulaşım Teknolojileri', detail: 'GPS navigasyon, akıllı trafik ışıkları ve temassız ulaşım kartları yolculuğu güvenli kılar.' }
            ]
          }
        },
        {
          id: 'ms2',
          stepLabel: 'Sınıfla',
          title: 'Uygulamaları Doğru Alana Yerleştir',
          instruction: 'Verilen dijital hizmetleri ilgili kullanım alanıyla eşleştir.',
          sceneCaption: 'Her dijital araç günlük yaşamda belirli bir ihtiyacı çözer.',
          hint: 'e-Nabız sağlığa, EBA eğitime, navigasyon ulaşıma aittir.',
          svgScene: `<svg viewBox='0 0 680 420' xmlns='http://www.w3.org/2000/svg'>
            <rect width='680' height='420' rx='18' fill='#f0fdfa'/>
            <rect x='50' y='86' width='174' height='248' rx='16' fill='#ffffff' stroke='#0d9488' stroke-width='3'/>
            <text x='137' y='214' text-anchor='middle' fill='#0f766e' font-size='20' font-weight='800' font-family='system-ui'>🎓 EĞİTİM</text>
            <rect x='253' y='86' width='174' height='248' rx='16' fill='#ffffff' stroke='#d97706' stroke-width='3'/>
            <text x='340' y='214' text-anchor='middle' fill='#b45309' font-size='20' font-weight='800' font-family='system-ui'>🏥 SAĞLIK</text>
            <rect x='456' y='86' width='174' height='248' rx='16' fill='#ffffff' stroke='#1e3a5f' stroke-width='3'/>
            <text x='543' y='214' text-anchor='middle' fill='#1e3a5f' font-size='20' font-weight='800' font-family='system-ui'>🚌 ULAŞIM</text>
          </svg>`,
          interactionType: 'classify',
          data: {
            categories: [
              { id: 'edu', name: '🎓 Eğitim' },
              { id: 'health', name: '🏥 Sağlık' },
              { id: 'trans', name: '🚌 Ulaşım' }
            ],
            items: [
              { id: 's1', text: 'EBA Etkileşimli İçerikler', categoryId: 'edu', reason: 'EBA, MEB’in dijital eğitim platformudur.' },
              { id: 's2', text: 'e-Nabız Tahlil Takibi', categoryId: 'health', reason: 'e-Nabız kişisel sağlık bilgilerini yönetir.' },
              { id: 's3', text: 'GPS Rota Planlayıcı', categoryId: 'trans', reason: 'GPS ulaşımda yön ve trafik bilgisi sunar.' }
            ]
          }
        },
        {
          id: 'ms3',
          stepLabel: 'Değerlendir',
          title: 'Bilinçli Teknoloji Kullanımı',
          instruction: 'Bilişim teknolojilerini kullanırken en doğru yaklaşımı seç.',
          sceneCaption: 'Teknolojiyi verimli, güvenli ve dengeli kullanmak dijital vatandaşlığın temelidir.',
          hint: 'Hem faydayı hem güvenliği gözeten seçeneği seç.',
          svgScene: `<svg viewBox='0 0 680 420' xmlns='http://www.w3.org/2000/svg'>
            <rect width='680' height='420' rx='18' fill='#ccfbf1'/>
            <circle cx='340' cy='210' r='126' fill='#ffffff' stroke='#0d9488' stroke-width='4'/>
            <text x='340' y='200' text-anchor='middle' fill='#0d9488' font-size='44'>✓</text>
            <text x='340' y='246' text-anchor='middle' fill='#1e3a5f' font-size='20' font-weight='800' font-family='system-ui'>BİLİNÇLİ DİJİTAL VATANDAŞ</text>
          </svg>`,
          interactionType: 'quiz',
          data: {
            question: 'Günlük yaşamda bilişim teknolojilerini kullanırken aşağıdakilerden hangisi en doğru davranıştır?',
            options: [
              'Amaca uygun, zamanı dengeli yöneterek ve güvenlik kurallarına uyarak kullanmak',
              'Tüm kişisel bilgileri her sitede paylaşmak',
              'Ekran süresini hiç sınırlamadan kesintisiz kullanmak'
            ],
            correctIndex: 0,
            explanation: 'Teknolojiyi dengeli, güvenli ve bilinçli kullanmak hem sağlığımızı hem verilerimizi korur.'
          }
        }
      ]
    }
  });
}

export function getSkillTemplateDemoHtml(id) {
  if (id === 'skill_frontend_design') return buildFrontendDesignDemoHtml();
  if (id === 'skill_canvas_design') return buildCanvasDesignDemoHtml();
  if (id === 'skill_threejs') return buildThreeJsDemoHtml();
  if (id === 'skill_meb_svg_stage') return buildMebSvgStageDemoHtml();
  return null;
}
