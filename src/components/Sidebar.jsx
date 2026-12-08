import React, { useMemo, useState } from 'react';
import {
  BookOpen,
  ChevronDown,
  ChevronRight,
  Folder,
  FolderOpen,
  List,
  Palette,
  Plus,
  Search,
  Settings,
  Sparkles,
  Star,
  Zap
} from 'lucide-react';
import { LEVELS, GAME_TYPES } from '../data/mebData';

function formatShortDate(iso) {
  if (!iso) return '';
  try {
    return new Intl.DateTimeFormat('tr-TR', { day: 'numeric', month: 'short' }).format(new Date(iso));
  } catch {
    return '';
  }
}

export default function Sidebar({
  contents,
  selectedId,
  activeView,
  onSelectContent,
  onToggleFavorite,
  onOpenGenerator,
  onOpenTemplates,
  onOpenSettings,
  onOpenBatch,
  batchStatus,
  activeProvider
}) {
  const [search, setSearch] = useState('');
  const [levelFilter, setLevelFilter] = useState('all');
  const [subjectFilter, setSubjectFilter] = useState('all');
  const [onlyFavorites, setOnlyFavorites] = useState(false);
  const [viewMode, setViewMode] = useState('folders'); // 'folders' | 'list'
  const [collapsedFolders, setCollapsedFolders] = useState({});

  const gameTypeLabels = useMemo(() => {
    const map = {};
    for (const g of GAME_TYPES) map[g.id] = g.name;
    return map;
  }, []);

  const availableSubjects = useMemo(() => {
    const set = new Set();
    for (const c of contents) {
      if (c.subject) set.add(c.subject);
    }
    return [...set].sort((a, b) => a.localeCompare(b, 'tr'));
  }, [contents]);

  const favoriteCount = useMemo(() => contents.filter((c) => c.favorite).length, [contents]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return contents.filter((item) => {
      if (onlyFavorites && !item.favorite) return false;
      if (levelFilter !== 'all' && item.level !== levelFilter) return false;
      if (subjectFilter !== 'all' && item.subject !== subjectFilter) return false;
      if (!q) return true;
      return (
        (item.title || '').toLowerCase().includes(q) ||
        (item.subject || '').toLowerCase().includes(q) ||
        (item.topic || '').toLowerCase().includes(q) ||
        (item.grade || '').toLowerCase().includes(q) ||
        (item.outcome || '').toLowerCase().includes(q)
      );
    });
  }, [contents, search, levelFilter, subjectFilter, onlyFavorites]);

  const groupedBySubject = useMemo(() => {
    const map = new Map();
    for (const item of filtered) {
      const key = item.subject || 'Diğer İçerikler';
      if (!map.has(key)) map.set(key, []);
      map.get(key).push(item);
    }
    return [...map.entries()].sort((a, b) => a[0].localeCompare(b[0], 'tr'));
  }, [filtered]);

  const toggleFolder = (subjectName) => {
    setCollapsedFolders((prev) => ({ ...prev, [subjectName]: !prev[subjectName] }));
  };

  const renderContentCard = (item, showSubjectPill = true) => {
    const isSelected = activeView === 'player' && selectedId === item.id;
    return (
      <div
        key={item.id}
        className={`content-item-wrap ${isSelected ? 'active' : ''}`}
      >
        <button
          type="button"
          className="content-item-main"
          onClick={() => onSelectContent(item.id)}
          aria-current={isSelected ? 'page' : undefined}
        >
          <div className="content-item-title">{item.title}</div>
          <div className="content-item-meta">
            {showSubjectPill && <span className="pill pill-primary">{item.subject}</span>}
            <span className="pill">{item.grade || item.levelLabel}</span>
            <span className="pill">{gameTypeLabels[item.gameType] || item.gameType}</span>
            {item.createdAt && (
              <span style={{ marginLeft: 'auto', fontSize: '0.73rem', opacity: 0.8 }}>
                {formatShortDate(item.createdAt)}
              </span>
            )}
          </div>
        </button>
        <button
          type="button"
          className={`fav-btn ${item.favorite ? 'is-fav' : ''}`}
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite(item.id, !item.favorite);
          }}
          title={item.favorite ? 'Favorilerden çıkar' : 'Favorilere ekle'}
          aria-label={item.favorite ? `${item.title} favorilerden çıkar` : `${item.title} favorilere ekle`}
          aria-pressed={Boolean(item.favorite)}
        >
          <Star size={15} fill={item.favorite ? 'currentColor' : 'none'} />
        </button>
      </div>
    );
  };

  return (
    <aside className="sidebar" aria-label="İçerik Kütüphanesi">
      <div className="sidebar-header">
        <div className="brand-row">
          <div className="brand-title">
            <span className="brand-badge" aria-hidden="true">
              <BookOpen size={18} />
            </span>
            <div>
              <div>MEB İçerik Stüdyosu</div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 500 }}>
                Aktif API: {activeProvider ? activeProvider.toUpperCase() : 'Seçilmedi'}
              </div>
            </div>
          </div>
          <button
            type="button"
            className="btn btn-icon"
            onClick={onOpenSettings}
            title="API Ayarları"
            aria-label="API Ayarlarını Aç"
          >
            <Settings size={18} />
          </button>
        </div>

        <div className="sidebar-actions" style={{ flexDirection: 'column' }}>
          <button
            type="button"
            className={`btn ${activeView === 'generator' ? 'btn-primary' : ''}`}
            style={{ width: '100%' }}
            onClick={onOpenGenerator}
            aria-current={activeView === 'generator' ? 'page' : undefined}
          >
            <Plus size={18} />
            Yeni İçerik Üret
          </button>

          <button
            type="button"
            className={`btn ${activeView === 'templates' ? 'btn-primary' : ''}`}
            style={{ width: '100%' }}
            onClick={onOpenTemplates}
            aria-current={activeView === 'templates' ? 'page' : undefined}
          >
            <Palette size={17} />
            Şablonlar (9 Sahne)
          </button>

          {batchStatus && batchStatus.jobs && batchStatus.jobs.length > 0 && (
            <button
              type="button"
              className="btn btn-sm"
              style={{ width: '100%', justifyContent: 'space-between' }}
              onClick={onOpenBatch}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <Zap size={14} />
                {batchStatus.status === 'running'
                  ? 'Kuyruk Çalışıyor'
                  : batchStatus.status === 'paused'
                  ? 'Kuyruk Duraklatıldı'
                  : 'Kuyruk Tamamlandı'}
              </span>
              <span className="pill pill-primary">
                {(batchStatus.counts?.done || 0) + (batchStatus.counts?.skipped || 0)}/{batchStatus.counts?.total || 0}
              </span>
            </button>
          )}
        </div>
      </div>

      <div className="sidebar-filters">
        <div className="search-box">
          <Search size={16} aria-hidden="true" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="İçerik, ders, konu veya kazanım ara..."
            aria-label="İçeriklerde ara"
          />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6 }}>
          <select
            value={levelFilter}
            onChange={(e) => setLevelFilter(e.target.value)}
            aria-label="Kademeye göre filtrele"
            className="sidebar-select"
          >
            <option value="all">Tüm Kademeler</option>
            {LEVELS.map((lvl) => (
              <option key={lvl.id} value={lvl.id}>
                {lvl.shortLabel || lvl.label}
              </option>
            ))}
          </select>

          <select
            value={subjectFilter}
            onChange={(e) => setSubjectFilter(e.target.value)}
            aria-label="Derse göre filtrele"
            className="sidebar-select"
          >
            <option value="all">Tüm Dersler</option>
            {availableSubjects.map((subj) => (
              <option key={subj} value={subj}>
                {subj}
              </option>
            ))}
          </select>
        </div>

        <div className="library-toolbar">
          <button
            type="button"
            className={`btn btn-sm ${onlyFavorites ? 'btn-primary' : ''}`}
            onClick={() => setOnlyFavorites((prev) => !prev)}
            aria-pressed={onlyFavorites}
            style={{ flex: 1 }}
          >
            <Star size={14} fill={onlyFavorites ? 'currentColor' : 'none'} />
            Favoriler ({favoriteCount})
          </button>

          <div className="view-toggle" role="group" aria-label="Liste görünüm modu">
            <button
              type="button"
              className={`btn btn-sm ${viewMode === 'folders' ? 'btn-primary' : ''}`}
              onClick={() => setViewMode('folders')}
              title="Ders klasörleri görünümü"
              aria-pressed={viewMode === 'folders'}
            >
              <Folder size={14} />
            </button>
            <button
              type="button"
              className={`btn btn-sm ${viewMode === 'list' ? 'btn-primary' : ''}`}
              onClick={() => setViewMode('list')}
              title="Düz liste görünümü"
              aria-pressed={viewMode === 'list'}
            >
              <List size={14} />
            </button>
          </div>
        </div>
      </div>

      <nav className="content-list" aria-label="Üretilen içerikler">
        <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', padding: '0 4px 4px', display: 'flex', justifyContent: 'space-between' }}>
          <span>{filtered.length} içerik listeleniyor</span>
          <span>{viewMode === 'folders' ? 'Klasör Görünümü' : 'Tarih Sıralı'}</span>
        </div>

        {filtered.length === 0 ? (
          <div style={{ padding: '20px 12px', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
            <Sparkles size={24} style={{ marginBottom: 8, opacity: 0.6 }} />
            <div>{onlyFavorites ? 'Henüz favori içeriğiniz yok.' : 'Eşleşen içerik bulunamadı.'}</div>
            <div style={{ marginTop: 4 }}>
              {onlyFavorites
                ? 'İçeriklerin yanındaki yıldız simgesine tıklayıp favorileyebilirsiniz.'
                : 'Yukarıdan yeni bir eğitsel oyun üretebilirsiniz.'}
            </div>
          </div>
        ) : viewMode === 'list' ? (
          filtered.map((item) => renderContentCard(item, true))
        ) : (
          groupedBySubject.map(([subjectName, items]) => {
            const isCollapsed = Boolean(collapsedFolders[subjectName]);
            return (
              <div key={subjectName} className="folder-group">
                <button
                  type="button"
                  className="folder-header"
                  onClick={() => toggleFolder(subjectName)}
                  aria-expanded={!isCollapsed}
                >
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, minWidth: 0 }}>
                    {isCollapsed ? <ChevronRight size={15} /> : <ChevronDown size={15} />}
                    {isCollapsed ? <Folder size={15} /> : <FolderOpen size={15} />}
                    <span className="folder-name">{subjectName}</span>
                  </span>
                  <span className="pill">{items.length}</span>
                </button>

                {!isCollapsed && (
                  <div className="folder-items">
                    {items.map((item) => renderContentCard(item, false))}
                  </div>
                )}
              </div>
            );
          })
        )}
      </nav>
    </aside>
  );
}
