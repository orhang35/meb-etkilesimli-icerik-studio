import React, { useState } from 'react';
import { RotateCcw } from 'lucide-react';

export default function GroupingGame({ payload }) {
  const categories = payload?.categories || [];
  const items = payload?.items || [];

  const [placements, setPlacements] = useState({});
  const [selectedItemId, setSelectedItemId] = useState(null);
  const [feedback, setFeedback] = useState('');
  const [feedbackType, setFeedbackType] = useState('info');

  const unplacedItems = items.filter((it) => !placements[it.id]);
  const isCompleted = items.length > 0 && unplacedItems.length === 0;

  const tryPlaceItem = (itemId, categoryId) => {
    const item = items.find((i) => i.id === itemId);
    const cat = categories.find((c) => c.id === categoryId);
    if (!item || !cat) return;

    if (item.categoryId === categoryId) {
      setPlacements((prev) => ({ ...prev, [item.id]: categoryId }));
      setSelectedItemId(null);
      setFeedback(`Doğru! ✓ "${item.text}" → ${cat.name}. ${item.explanation || ''}`);
      setFeedbackType('success');
    } else {
      setFeedback(`"${item.text}" bu gruba ait değil. Başka bir grubu deneyin.`);
      setFeedbackType('error');
    }
  };

  const handleReset = () => {
    setPlacements({});
    setSelectedItemId(null);
    setFeedback('');
  };

  return (
    <div className="game-container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
        <div>
          <strong>İlerleme:</strong> {Object.keys(placements).length} / {items.length} yerleştirildi
        </div>
        <button type="button" className="btn btn-sm" onClick={handleReset}>
          <RotateCcw size={16} />
          Yeniden Başla
        </button>
      </div>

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
          <strong>Harika!</strong> Tüm öğeleri doğru gruplara yerleştirdiniz.
        </div>
      )}

      {!isCompleted && (
        <div>
          <h3 style={{ margin: '0 0 8px 0', fontSize: '1rem' }}>
            Yerleştirilecek Öğeler (Sürükleyin veya seçip aşağıdan gruba tıklayın)
          </h3>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            {unplacedItems.map((item) => {
              const selected = selectedItemId === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  draggable
                  onDragStart={(e) => {
                    e.dataTransfer.setData('text/plain', item.id);
                    setSelectedItemId(item.id);
                  }}
                  onClick={() => setSelectedItemId(selected ? null : item.id)}
                  aria-pressed={selected}
                  className={`btn ${selected ? 'btn-primary' : ''}`}
                >
                  {item.text}
                </button>
              );
            })}
          </div>
        </div>
      )}

      <div className="categories-grid">
        {categories.map((cat) => {
          const placedHere = items.filter((i) => placements[i.id] === cat.id);
          return (
            <div
              key={cat.id}
              className={`category-box ${selectedItemId ? 'drop-ready' : ''}`}
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                e.preventDefault();
                const draggedId = e.dataTransfer.getData('text/plain');
                if (draggedId) tryPlaceItem(draggedId, cat.id);
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8 }}>
                <div>
                  <h3 style={{ margin: 0, fontSize: '1.05rem' }}>{cat.name}</h3>
                  {cat.description && (
                    <p style={{ margin: '4px 0 0 0', fontSize: '0.84rem', color: 'var(--text-muted)' }}>
                      {cat.description}
                    </p>
                  )}
                </div>
                {selectedItemId && (
                  <button
                    type="button"
                    className="btn btn-sm btn-primary"
                    onClick={() => tryPlaceItem(selectedItemId, cat.id)}
                  >
                    Buraya Koy
                  </button>
                )}
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginTop: 6 }}>
                {placedHere.length === 0 ? (
                  <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Henüz öğe yerleştirilmedi.</span>
                ) : (
                  placedHere.map((it) => (
                    <div
                      key={it.id}
                      style={{
                        padding: '8px 12px',
                        borderRadius: 10,
                        background: 'var(--success-soft)',
                        border: '1px solid var(--success)',
                        color: 'var(--success)',
                        fontWeight: 600
                      }}
                    >
                      ✓ {it.text}
                    </div>
                  ))
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
