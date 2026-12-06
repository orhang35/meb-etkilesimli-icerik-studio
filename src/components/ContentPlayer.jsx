import React, { useMemo } from 'react';
import MatchingGame from './games/MatchingGame';
import GroupingGame from './games/GroupingGame';
import QuestQuizGame from './games/QuestQuizGame';
import StoryChoiceGame from './games/StoryChoiceGame';
import Html5Sandbox from './games/Html5Sandbox';
import { GAME_TYPES } from '../data/mebData';

export function buildSpeechText(content) {
  if (!content) return '';
  const parts = [content.title];
  if (content.outcome) parts.push(`Kazanım: ${content.outcome}`);
  if (content.payload?.instructions) parts.push(content.payload.instructions);
  if (content.payload?.themeIntro) parts.push(content.payload.themeIntro);
  return parts.filter(Boolean).join('. ');
}

export default function ContentPlayer({ content, a11y }) {
  const renderedGame = useMemo(() => {
    if (!content) return null;
    if (content.mode === 'html5') {
      return <Html5Sandbox htmlContent={content.htmlContent} title={content.title} a11y={a11y} />;
    }
    switch (content.gameType) {
      case 'matching':
        return <MatchingGame key={content.id} payload={content.payload} />;
      case 'grouping':
        return <GroupingGame key={content.id} payload={content.payload} />;
      case 'quest':
        return <QuestQuizGame key={content.id} payload={content.payload} />;
      case 'story':
        return <StoryChoiceGame key={content.id} payload={content.payload} />;
      default:
        return <div className="alert alert-error">Desteklenmeyen etkinlik türü: {content.gameType}</div>;
    }
  }, [content, a11y]);

  if (!content) return null;

  return (
    <article className="card" aria-label={content.title}>
      <header className="game-header">
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 8 }}>
          <span className="pill pill-primary">{content.subject}</span>
          {content.topic && <span className="pill">{content.topic}</span>}
          <span className="pill">{content.levelLabel}</span>
          {content.grade && <span className="pill">{content.grade}</span>}
          <span className="pill">
            {GAME_TYPES.find((g) => g.id === content.gameType)?.name ||
              (content.mode === 'html5' ? 'Etkileşimli HTML5' : 'Erişilebilir Şablon')}
          </span>
        </div>
        <h1 style={{ fontSize: '1.45rem' }}>{content.title}</h1>
        {content.outcome && (
          <p style={{ margin: '4px 0', fontSize: '0.92rem', color: 'var(--text-muted)' }}>
            <strong>MEB Kazanımı:</strong> {content.outcome}
          </p>
        )}
        {content.payload?.instructions && (
          <p style={{ margin: '8px 0 0 0', fontWeight: 500 }}>{content.payload.instructions}</p>
        )}
      </header>

      <div style={{ marginTop: 18 }}>{renderedGame}</div>
    </article>
  );
}
