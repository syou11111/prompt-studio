import React, { useMemo, useState } from 'react';
import { Tags, Search } from 'lucide-react';
import { CATEGORY_META, TAG_LIBRARY } from '../data/tags';
import type { TagCategory, TagItem } from '../types/prompt';

interface TagLibraryProps {
  selectedIds: Set<string>;
  onToggleTag: (tag: TagItem) => void;
}

export const TagLibrary: React.FC<TagLibraryProps> = ({ selectedIds, onToggleTag }) => {
  const [activeCategory, setActiveCategory] = useState<TagCategory>('style');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredTags = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (q) {
      return TAG_LIBRARY.filter(
        (tag) =>
          tag.ja.toLowerCase().includes(q) ||
          tag.en.toLowerCase().includes(q)
      );
    }
    return TAG_LIBRARY.filter((tag) => tag.category === activeCategory);
  }, [activeCategory, searchQuery]);

  return (
    <section className="panel" aria-labelledby="tag-library-title">
      <div className="panel-header">
        <div className="panel-title-group">
          <Tags size={16} />
          <h2 id="tag-library-title" className="panel-title">
            2. カテゴリ別タグライブラリ
          </h2>
          <span className="panel-badge">{TAG_LIBRARY.length}種</span>
        </div>

        <div style={{ position: 'relative', width: '210px', maxWidth: '50%' }}>
          <Search
            size={14}
            style={{
              position: 'absolute',
              left: '0.6rem',
              top: '50%',
              transform: 'translateY(-50%)',
              color: 'var(--text-muted)',
              pointerEvents: 'none',
            }}
          />
          <input
            id="input-tag-search"
            type="text"
            className="input input-sm"
            style={{ paddingLeft: '1.9rem' }}
            placeholder="日本語 / 英語で検索..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      <div className="panel-body">
        {!searchQuery.trim() && (
          <div className="category-tabs" role="tablist" aria-label="タグカテゴリ">
            {CATEGORY_META.map((cat) => (
              <button
                key={cat.id}
                id={`tab-cat-${cat.id}`}
                type="button"
                role="tab"
                aria-selected={activeCategory === cat.id}
                className={`category-tab ${cat.id === 'negative' ? 'negative' : ''} ${
                  activeCategory === cat.id ? 'active' : ''
                }`}
                onClick={() => setActiveCategory(cat.id)}
              >
                {cat.label}
              </button>
            ))}
          </div>
        )}

        <div className="tag-grid">
          {filteredTags.length === 0 ? (
            <div className="empty-state" style={{ width: '100%' }}>
              一致するタグが見つかりませんでした。
            </div>
          ) : (
            filteredTags.map((tag) => {
              const isSelected = selectedIds.has(tag.id);
              const isNeg = tag.category === 'negative';
              return (
                <button
                  key={tag.id}
                  id={`tag-btn-${tag.id}`}
                  type="button"
                  className={`tag-item ${isNeg ? 'negative' : ''} ${isSelected ? 'selected' : ''}`}
                  onClick={() => onToggleTag(tag)}
                >
                  <span className="tag-ja">{tag.ja}</span>
                  <span className="tag-en">{tag.en}</span>
                </button>
              );
            })
          )}
        </div>
      </div>
    </section>
  );
};
