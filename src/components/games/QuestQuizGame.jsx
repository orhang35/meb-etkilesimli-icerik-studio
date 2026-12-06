import React, { useState } from 'react';
import { ArrowRight, HelpCircle, RotateCcw } from 'lucide-react';

export default function QuestQuizGame({ payload }) {
  const questions = payload?.questions || [];
  const [index, setIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [showHint, setShowHint] = useState(false);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const current = questions[index];

  const handleSelect = (optIdx) => {
    if (selectedOption !== null) return;
    setSelectedOption(optIdx);
    if (optIdx === current.correctIndex) {
      setScore((s) => s + 1);
    }
  };

  const handleNext = () => {
    if (index + 1 >= questions.length) {
      setFinished(true);
    } else {
      setIndex((i) => i + 1);
      setSelectedOption(null);
      setShowHint(false);
    }
  };

  const handleReset = () => {
    setIndex(0);
    setSelectedOption(null);
    setShowHint(false);
    setScore(0);
    setFinished(false);
  };

  if (questions.length === 0) {
    return <div className="alert alert-error">Bu görev oyununda soru bulunamadı.</div>;
  }

  if (finished) {
    return (
      <div className="game-container">
        <div className="alert alert-success" role="status" aria-live="polite">
          <h3 style={{ margin: '0 0 6px 0' }}>Görev Tamamlandı!</h3>
          <p style={{ margin: 0 }}>
            Toplam <strong>{questions.length}</strong> sorudan <strong>{score}</strong> tanesini doğru yanıtladınız.
          </p>
        </div>
        <div>
          <button type="button" className="btn btn-primary" onClick={handleReset}>
            <RotateCcw size={16} />
            Görevi Tekrar Oyna
          </button>
        </div>
      </div>
    );
  }

  const letters = ['A', 'B', 'C', 'D', 'E'];

  return (
    <div className="game-container">
      {payload?.themeIntro && index === 0 && (
        <div className="alert alert-info">{payload.themeIntro}</div>
      )}

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
        <div>
          <strong>Görev {index + 1} / {questions.length}</strong> • <strong>Puan:</strong> {score}
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          {current.hint && (
            <button type="button" className="btn btn-sm" onClick={() => setShowHint((h) => !h)}>
              <HelpCircle size={16} />
              İpucu
            </button>
          )}
          <button type="button" className="btn btn-sm" onClick={handleReset}>
            <RotateCcw size={16} />
            Baştan Başla
          </button>
        </div>
      </div>

      <h3 style={{ margin: 0, fontSize: '1.15rem' }}>{current.question}</h3>

      {showHint && current.hint && (
        <div className="alert alert-info" role="status">
          <strong>İpucu:</strong> {current.hint}
        </div>
      )}

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {(current.options || []).map((opt, i) => {
          let cls = 'option-btn';
          if (selectedOption !== null) {
            if (i === current.correctIndex) cls += ' correct';
            else if (i === selectedOption) cls += ' wrong';
          }
          return (
            <button
              key={i}
              type="button"
              className={cls}
              disabled={selectedOption !== null}
              onClick={() => handleSelect(i)}
            >
              <span className="pill">{letters[i] || i + 1}</span>
              <span>{opt}</span>
            </button>
          );
        })}
      </div>

      {selectedOption !== null && (
        <div
          className={`alert ${selectedOption === current.correctIndex ? 'alert-success' : 'alert-error'}`}
          role="status"
          aria-live="polite"
        >
          <strong>{selectedOption === current.correctIndex ? 'Doğru! ✓' : 'Tekrar Düşünelim ✕'}</strong>{' '}
          {current.explanation}
        </div>
      )}

      {selectedOption !== null && (
        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <button type="button" className="btn btn-primary" onClick={handleNext}>
            {index + 1 >= questions.length ? 'Sonucu Gör' : 'Sonraki Görev'}
            <ArrowRight size={16} />
          </button>
        </div>
      )}
    </div>
  );
}
