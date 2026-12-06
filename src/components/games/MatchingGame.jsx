import React, { useMemo, useState } from 'react';
import { HelpCircle, RotateCcw } from 'lucide-react';

function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export default function MatchingGame({ payload }) {
  const pairs = payload?.pairs || [];
  const [rightOrder, setRightOrder] = useState(() => shuffleArray(pairs));
  const [selectedLeft, setSelectedLeft] = useState(null);
  const [matchedIds, setMatchedIds] = useState([]);
  const [feedback, setFeedback] = useState('');
  const [feedbackType, setFeedbackType] = useState('info');
  const [attempts, setAttempts] = useState(0);
  const [showHint, setShowHint] = useState(false);

  const isCompleted = pairs.length > 0 && matchedIds.length === pairs.length;

  const selectedPair = useMemo(
    () => pairs.find((p) => p.id === selectedLeft) || null,
    [pairs, selectedLeft]
  );

  const handleRightClick = (rightPair) => {
    if (matchedIds.includes(rightPair.id)) return;
    if (!selectedLeft) {
      setFeedback('Önce sol sütundan bir kart seçin, sonra sağdaki eşini seçin.');
      setFeedbackType('info');
      return;
    }

    setAttempts((a) => a + 1);
    if (selectedLeft === rightPair.id) {
      setMatchedIds((prev) => [...prev, rightPair.id]);
      setSelectedLeft(null);
      setShowHint(false);
      setFeedback(`Doğru eşleştirme! ✓ "${rightPair.left}" ↔ "${rightPair.right}"`);
      setFeedbackType('success');
    } else {
      setFeedback('Bu eşleşme doğru değil. İsterseniz ipucu butonunu kullanıp tekrar deneyebilirsiniz.');
      setFeedbackType('error');
    }
  };

  const handleReset = () => {
    setRightOrder(shuffleArray(pairs));
    setSelectedLeft(null);
    setMatchedIds([]);
    setAttempts(0);
    setFeedback('');
    setShowHint(false);
  };

  return (
    <div className="game-container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
        <div>
          <strong>İlerleme:</strong> {matchedIds.length} / {pairs.length} eşleştirildi • <strong>Deneme:</strong> {attempts}
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          {selectedPair?.hint && (
            <button type="button" className="btn btn-sm" onClick={() => setShowHint((s) => !s)}>
              <HelpCircle size={16} />
              İpucu
            </button>
          )}
          <button type="button" className="btn btn-sm" onClick={handleReset}>
            <RotateCcw size={16} />
            Yeniden Başla
          </button>
        </div>
      </div>

      {showHint && selectedPair?.hint && (
        <div className="alert alert-info" role="status">
          <strong>İpucu:</strong> {selectedPair.hint}
        </div>
      )}

      {feedback && (
        <div
          className={`alert ${
            feedbackType === 'success' ? 'alert-success' : feedbackType === 'error' ? 'alert-error' : 'alert-info'
          }`}
          role="status"
          aria-live="polite"
        >
          {feedback}
        </div>
      )}

      {isCompleted && (
        <div className="alert alert-success" role="status" aria-live="polite">
          <strong>Tebrikler!</strong> Tüm kavramları başarıyla eşleştirdiniz ({attempts} denemede).
        </div>
      )}

      <div className="matching-grid">
        <div className="match-col" role="group" aria-label="Sol sütun kartları">
          <h3 style={{ margin: '0 0 4px 0', fontSize: '1rem' }}>1. Kartı Seç</h3>
          {pairs.map((pair) => {
            const matched = matchedIds.includes(pair.id);
            const selected = selectedLeft === pair.id;
            return (
              <button
                key={pair.id}
                type="button"
                className={`match-card ${matched ? 'matched' : selected ? 'selected' : ''}`}
                disabled={matched}
                aria-pressed={selected}
                onClick={() => {
                  setSelectedLeft(pair.id);
                  setShowHint(false);
                }}
              >
                {matched ? '✓ ' : ''}
                {pair.left}
              </button>
            );
          })}
        </div>

        <div className="match-col" role="group" aria-label="Sağ sütun eşleşme kartları">
          <h3 style={{ margin: '0 0 4px 0', fontSize: '1rem' }}>2. Eşini Seç</h3>
          {rightOrder.map((pair) => {
            const matched = matchedIds.includes(pair.id);
            return (
              <button
                key={pair.id}
                type="button"
                className={`match-card ${matched ? 'matched' : ''}`}
                disabled={matched}
                onClick={() => handleRightClick(pair)}
              >
                {matched ? '✓ ' : ''}
                {pair.right}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
