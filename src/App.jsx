import React, { useEffect, useRef, useState } from 'react';
import Sidebar from './components/Sidebar';
import GeneratorForm from './components/GeneratorForm';
import ContentPlayer, { buildSpeechText } from './components/ContentPlayer';
import AccessibilityBar from './components/AccessibilityBar';
import SettingsModal from './components/SettingsModal';
import BatchQueueModal from './components/BatchQueueModal';
import TemplateGallery from './components/TemplateGallery';
import { stopSpeaking } from './utils/tts';

export default function App() {
  const [contents, setContents] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const [activeContent, setActiveContent] = useState(null);
  const [activeView, setActiveView] = useState('generator'); // 'generator' | 'templates' | 'player'
  const [selectedStageTheme, setSelectedStageTheme] = useState('eba_classic');
  const [loadingContent, setLoadingContent] = useState(false);

  const [settings, setSettings] = useState({
    activeProvider: 'gemini',
    providers: {
      gemini: { apiKey: '', model: 'gemini-2.5-flash' },
      openai: { apiKey: '', model: 'gpt-4o-mini' },
      claude: { apiKey: '', model: 'claude-sonnet-4-20250514' },
      custom: { apiKey: '', baseUrl: 'http://localhost:11434/v1', model: 'llama3.2' }
    }
  });
  const [showSettings, setShowSettings] = useState(false);
  const [showBatchModal, setShowBatchModal] = useState(false);
  const [batchStatus, setBatchStatus] = useState(null);
  const [batchDraftContext, setBatchDraftContext] = useState(null);
  const lastDoneCountRef = useRef(0);

  const [a11y, setA11y] = useState({
    fontSize: 16,
    highContrast: false,
    dyslexiaFont: false
  });
  const [isFullscreen, setIsFullscreen] = useState(false);
  const mainRef = useRef(null);

  useEffect(() => {
    document.documentElement.style.setProperty('--base-size', `${a11y.fontSize}px`);
    document.documentElement.classList.toggle('high-contrast', a11y.highContrast);
    document.documentElement.classList.toggle('dyslexia-font', a11y.dyslexiaFont);
  }, [a11y]);

  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const fetchContentsList = async () => {
    try {
      const cRes = await fetch('/api/contents');
      if (cRes.ok) {
        const list = await cRes.json();
        setContents(list);
      }
    } catch {
      // sessizce geç
    }
  };

  const fetchInitialData = async () => {
    try {
      const [cRes, sRes, bRes] = await Promise.all([
        fetch('/api/contents'),
        fetch('/api/settings'),
        fetch('/api/batch/status')
      ]);
      if (cRes.ok) {
        const list = await cRes.json();
        setContents(list);
      }
      if (sRes.ok) {
        const sData = await sRes.json();
        setSettings(sData);
      }
      if (bRes.ok) {
        const bData = await bRes.json();
        setBatchStatus(bData);
        lastDoneCountRef.current = bData?.counts?.done || 0;
      }
    } catch {
      // Sunucu henüz hazır değilse sessizce geç
    }
  };

  useEffect(() => {
    fetchInitialData();
  }, []);

  // Toplu kuyruk çalışırken her 3 saniyede bir durumu güncelle ve yeni içerik gelince sol listeyi tazele
  useEffect(() => {
    if (batchStatus?.status !== 'running') return;
    const timer = setInterval(async () => {
      try {
        const res = await fetch('/api/batch/status');
        if (!res.ok) return;
        const data = await res.json();
        setBatchStatus(data);
        const doneCount = data?.counts?.done || 0;
        if (doneCount !== lastDoneCountRef.current) {
          lastDoneCountRef.current = doneCount;
          fetchContentsList();
        }
      } catch {
        // sessizce geç
      }
    }, 3000);
    return () => clearInterval(timer);
  }, [batchStatus?.status]);

  const handleSelectContent = async (id) => {
    stopSpeaking();
    setSelectedId(id);
    setActiveView('player');
    setLoadingContent(true);
    try {
      const res = await fetch(`/api/contents/${encodeURIComponent(id)}`);
      if (res.ok) {
        const full = await res.json();
        setActiveContent(full);
      }
    } finally {
      setLoadingContent(false);
    }
  };

  const handleGenerated = (newContent) => {
    setContents((prev) => [
      {
        id: newContent.id,
        title: newContent.title,
        level: newContent.level,
        levelLabel: newContent.levelLabel,
        grade: newContent.grade,
        subject: newContent.subject,
        outcome: newContent.outcome,
        mode: newContent.mode,
        gameType: newContent.gameType,
        createdAt: newContent.createdAt,
        updatedAt: newContent.updatedAt,
        provider: newContent.provider
      },
      ...prev
    ]);
    setSelectedId(newContent.id);
    setActiveContent(newContent);
    setActiveView('player');
  };

  const handleRename = async (id, newTitle) => {
    const res = await fetch(`/api/contents/${encodeURIComponent(id)}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: newTitle })
    });
    if (res.ok) {
      const updated = await res.json();
      setContents((prev) => prev.map((c) => (c.id === id ? { ...c, title: updated.title } : c)));
      if (activeContent?.id === id) {
        setActiveContent(updated);
      }
    }
  };

  const handleToggleFavorite = async (id, nextFavorite) => {
    const res = await fetch(`/api/contents/${encodeURIComponent(id)}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ favorite: nextFavorite })
    });
    if (res.ok) {
      const updated = await res.json();
      setContents((prev) => prev.map((c) => (c.id === id ? { ...c, favorite: Boolean(updated.favorite) } : c)));
      if (activeContent?.id === id) {
        setActiveContent(updated);
      }
    }
  };

  const handleDelete = async (id) => {
    const res = await fetch(`/api/contents/${encodeURIComponent(id)}`, { method: 'DELETE' });
    if (res.ok) {
      setContents((prev) => prev.filter((c) => c.id !== id));
      if (selectedId === id) {
        setSelectedId(null);
        setActiveContent(null);
        setActiveView('generator');
      }
    }
  };

  const handleToggleFullscreen = () => {
    if (!document.fullscreenElement && mainRef.current) {
      mainRef.current.requestFullscreen?.();
    } else {
      document.exitFullscreen?.();
    }
  };

  const activeProviderConfig = settings.providers?.[settings.activeProvider] || {};
  const hasApiKey = Boolean(activeProviderConfig.apiKey && activeProviderConfig.apiKey.trim());

  return (
    <>
      <a href="#main-content" className="skip-link">
        Ana içeriğe geç
      </a>

      <div className="app-shell">
        <Sidebar
          contents={contents}
          selectedId={selectedId}
          activeView={activeView}
          onSelectContent={handleSelectContent}
          onToggleFavorite={handleToggleFavorite}
          onOpenGenerator={() => {
            stopSpeaking();
            setActiveView('generator');
          }}
          onOpenTemplates={() => {
            stopSpeaking();
            setActiveView('templates');
          }}
          onOpenSettings={() => setShowSettings(true)}
          onOpenBatch={() => setShowBatchModal(true)}
          batchStatus={batchStatus}
          activeProvider={settings.activeProvider}
        />

        <main id="main-content" className="main-area" ref={mainRef}>
          <AccessibilityBar
            a11y={a11y}
            setA11y={setA11y}
            content={activeView === 'player' ? activeContent : null}
            speechText={
              activeView === 'player'
                ? buildSpeechText(activeContent)
                : 'MEB Etkileşimli İçerik Stüdyosu. Kademe, ders ve kazanım seçerek yeni eğitsel oyun üretebilirsiniz.'
            }
            isFullscreen={isFullscreen}
            onToggleFullscreen={handleToggleFullscreen}
            onRename={handleRename}
            onDelete={handleDelete}
          />

          {activeView === 'generator' ? (
            <GeneratorForm
              onGenerated={handleGenerated}
              onOpenSettings={() => setShowSettings(true)}
              onOpenTemplates={() => setActiveView('templates')}
              selectedStageTheme={selectedStageTheme}
              onOpenBatch={(ctx) => {
                setBatchDraftContext(ctx);
                setShowBatchModal(true);
              }}
              activeProvider={settings.activeProvider}
              hasApiKey={hasApiKey}
            />
          ) : activeView === 'templates' ? (
            <TemplateGallery
              selectedThemeId={selectedStageTheme}
              onSelectTheme={(themeId, goGenerator) => {
                setSelectedStageTheme(themeId);
                if (goGenerator) setActiveView('generator');
              }}
            />
          ) : loadingContent ? (
            <div className="card">İçerik yükleniyor...</div>
          ) : (
            <ContentPlayer content={activeContent} a11y={a11y} />
          )}
        </main>
      </div>

      {showSettings && (
        <SettingsModal
          settings={settings}
          onClose={() => setShowSettings(false)}
          onSaved={(saved) => setSettings(saved)}
        />
      )}

      {showBatchModal && (
        <BatchQueueModal
          batchStatus={batchStatus}
          onStatusChange={(next) => {
            setBatchStatus(next);
            lastDoneCountRef.current = next?.counts?.done || 0;
            fetchContentsList();
          }}
          draftContext={batchDraftContext}
          onOpenContent={handleSelectContent}
          onClose={() => setShowBatchModal(false)}
        />
      )}
    </>
  );
}
