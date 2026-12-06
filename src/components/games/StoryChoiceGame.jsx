import React, { useState } from 'react';
import { ArrowLeft, RotateCcw } from 'lucide-react';

export default function StoryChoiceGame({ payload }) {
  const nodes = payload?.nodes || {};
  const startId = payload?.startNodeId || Object.keys(nodes)[0];

  const [currentId, setCurrentId] = useState(startId);
  const [history, setHistory] = useState([]);
  const [lastNote, setLastNote] = useState(null);

  const node = nodes[currentId];

  const handleChoice = (choice) => {
    setHistory((h) => [...h, currentId]);
    setLastNote({
      text: choice.note,
      optimal: choice.isOptimal
    });
    if (choice.nextNodeId && nodes[choice.nextNodeId]) {
      setCurrentId(choice.nextNodeId);
    }
  };

  const handleBack = () => {
    if (history.length === 0) return;
    const prev = history[history.length - 1];
    setHistory((h) => h.slice(0, -1));
    setCurrentId(prev);
    setLastNote(null);
  };

  const handleReset = () => {
    setCurrentId(startId);
    setHistory([]);
    setLastNote(null);
  };

  if (!node) {
    return <div className="alert alert-error">Hikâye sahnesi bulunamadı.</div>;
  }

  return (
    <div className="game-container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
        <div>
          <strong>Adım:</strong> {history.length + 1}
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          {history.length > 0 && (
            <button type="button" className="btn btn-sm" onClick={handleBack}>
              <ArrowLeft size={16} />
              Önceki Sahne
            </button>
          )}
          <button type="button" className="btn btn-sm" onClick={handleReset}>
            <RotateCcw size={16} />
            Baştan Başla
          </button>
        </div>
      </div>

      {lastNote?.text && (
        <div
          className={`alert ${lastNote.optimal ? 'alert-success' : 'alert-info'}`}
          role="status"
          aria-live="polite"
        >
          <strong>Geri Bildirim:</strong> {lastNote.text}
        </div>
      )}

      <div
        style={{
          padding: 20,
          borderRadius: 12,
          border: '1px solid var(--border)',
          background: 'var(--surface-alt)'
        }}
      >
        <h3 style={{ margin: '0 0 10px 0', fontSize: '1.2rem' }}>{node.title}</h3>
        <p style={{ margin: 0, fontSize: '1.05rem', lineHeight: 1.65 }}>{node.text}</p>
      </div>

      {node.isEnding ? (
        <div
          className={`alert ${node.endingType === 'success' ? 'alert-success' : 'alert-info'}`}
          role="status"
          aria-live="polite"
        >
          <strong>{node.endingType === 'success' ? 'Başarılı Sonuç! ✓' : 'Farklı Bir Yol Dene'}</strong>
          <p style={{ margin: '6px 0 0 0' }}>{node.feedback}</p>
          <div style={{ marginTop: 12 }}>
            <button type="button" className="btn btn-primary" onClick={handleReset}>
              <RotateCcw size={16} />
              Hikâyeyi Yeniden Oyna
            </button>
          </div>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <strong style={{ fontSize: '0.95rem' }}>Kararınızı Seçin:</strong>
          {(node.choices || []).map((ch, idx) => (
            <button key={idx} type="button" className="option-btn" onClick={() => handleChoice(ch)}>
              <span className="pill">{idx + 1}</span>
              <span>{ch.text}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
