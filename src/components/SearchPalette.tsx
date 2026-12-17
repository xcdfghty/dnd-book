import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, BookOpen, Search, X } from 'lucide-react';
import { RULES_DATA } from '../data/rules';
import { SPELLS_DATA } from '../data/spells';
import { MONSTERS_DATA } from '../data/monsters';
import { CLASSES_DATA } from '../data/classes';
import { ChapterId } from '../types/compendium';

export interface SearchHit {
  kind: 'rule' | 'spell' | 'monster' | 'class';
  id: string;
  title: string;
  meta: string;
  snippet: string;
  searchBlob: string;
}

interface SearchPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (chapter: ChapterId, entryId: string) => void;
}

type ScopeFilter = 'all' | 'rule' | 'spell' | 'monster' | 'class';

export function SearchPalette({ isOpen, onClose, onNavigate }: SearchPaletteProps) {
  const [query, setQuery] = useState('');
  const [scope, setScope] = useState<ScopeFilter>('all');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const allEntries = useMemo<SearchHit[]>(() => {
    const ruleHits: SearchHit[] = RULES_DATA.map((r) => ({
      kind: 'rule',
      id: r.id,
      title: r.title,
      meta: `Rule · ${r.category} · ${r.chapterNumber}`,
      snippet: r.summary,
      searchBlob: `${r.title} ${r.category} ${r.summary} ${r.keywords.join(' ')} ${r.sections
        .map((s) => `${s.heading} ${s.paragraphs.join(' ')} ${(s.bullets || []).join(' ')}`)
        .join(' ')}`.toLowerCase(),
    }));

    const spellHits: SearchHit[] = SPELLS_DATA.map((s) => ({
      kind: 'spell',
      id: s.id,
      title: s.name,
      meta: `Spell · ${s.level === 0 ? 'Cantrip' : `Level ${s.level}`} ${s.school}${s.concentration ? ' · Concentration' : ''}${s.ritual ? ' · Ritual' : ''}`,
      snippet: s.description[0] ?? '',
      searchBlob: `${s.name} ${s.school} level ${s.level} ${s.level === 0 ? 'cantrip' : ''} ${s.classes.join(' ')} ${s.description.join(' ')} ${s.material || ''}`.toLowerCase(),
    }));

    const monsterHits: SearchHit[] = MONSTERS_DATA.map((m) => ({
      kind: 'monster',
      id: m.id,
      title: m.name,
      meta: `Monster · CR ${m.cr} · ${m.size} ${m.type}`,
      snippet: `AC ${m.armorClass} · HP ${m.hitPoints} · ${m.speed}`,
      searchBlob: `${m.name} ${m.type} ${m.subtype || ''} ${m.size} cr ${m.cr} ${m.alignment} ${m.languages} ${(m.traits || []).map((t) => `${t.name} ${t.description}`).join(' ')} ${m.actions.map((a) => `${a.name} ${a.description}`).join(' ')}`.toLowerCase(),
    }));

    const classHits: SearchHit[] = CLASSES_DATA.map((c) => ({
      kind: 'class',
      id: c.id,
      title: c.name,
      meta: `Class · ${c.archetype} · ${c.hitDie}`,
      snippet: c.summary,
      searchBlob: `${c.name} ${c.archetype} ${c.primaryAbility} ${c.summary} ${c.features.map((f) => `${f.name} ${f.description}`).join(' ')} ${c.subclasses.map((sc) => `${sc.name} ${sc.summary}`).join(' ')}`.toLowerCase(),
    }));

    return [...ruleHits, ...spellHits, ...monsterHits, ...classHits];
  }, []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const scoped = scope === 'all' ? allEntries : allEntries.filter((e) => e.kind === scope);
    if (!q) {
      return scoped.slice(0, 18);
    }
    const terms = q.split(/\s+/).filter(Boolean);
    const matched = scoped
      .map((entry) => {
        const titleLower = entry.title.toLowerCase();
        const matchesAll = terms.every((t) => entry.searchBlob.includes(t));
        if (!matchesAll) return null;
        let score = 0;
        if (titleLower === q) score += 100;
        else if (titleLower.startsWith(q)) score += 60;
        else if (titleLower.includes(q)) score += 35;
        return { entry, score };
      })
      .filter((x): x is { entry: SearchHit; score: number } => x !== null)
      .sort((a, b) => b.score - a.score || a.entry.title.localeCompare(b.entry.title));

    return matched.slice(0, 30).map((m) => m.entry);
  }, [allEntries, query, scope]);

  useEffect(() => {
    if (isOpen) {
      setActiveIndex(0);
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [isOpen]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query, scope]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((prev) => (results.length === 0 ? 0 : (prev + 1) % results.length));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((prev) =>
          results.length === 0 ? 0 : (prev - 1 + results.length) % results.length
        );
      } else if (e.key === 'Enter' && results[activeIndex]) {
        e.preventDefault();
        const target = results[activeIndex];
        const chapterMap: Record<SearchHit['kind'], ChapterId> = {
          rule: 'rules',
          spell: 'spells',
          monster: 'monsters',
          class: 'classes',
        };
        onNavigate(chapterMap[target.kind], target.id);
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, results, activeIndex, onClose, onNavigate]);

  if (!isOpen) return null;

  const chapterMap: Record<SearchHit['kind'], ChapterId> = {
    rule: 'rules',
    spell: 'spells',
    monster: 'monsters',
    class: 'classes',
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Search the Compendium"
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/55 px-4 pt-14 pb-8 backdrop-blur-xs sm:pt-20"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl overflow-hidden rounded-lg border border-[#CFC5B4] bg-[#F8F5EE] shadow-2xl dark:border-[#353029] dark:bg-[#191714]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input Row */}
        <div className="flex items-center gap-3 border-b border-[#DDD5C7] px-4 py-3.5 dark:border-[#2E2A24]">
          <Search className="h-4 w-4 shrink-0 text-[#8B261D] dark:text-[#D95F52]" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search rules, conditions, spells, monsters, or classes (e.g. grapple, fireball, cr 5)..."
            className="w-full bg-transparent text-sm text-[#1E1B18] placeholder-[#7A7167] focus:outline-none dark:text-[#EAE4D8] dark:placeholder-[#8C8376]"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear search query"
              className="rounded p-1 text-[#5E564D] hover:bg-[#EFEAE0] hover:text-[#1E1B18] dark:text-[#A89F91] dark:hover:bg-[#24201C] dark:hover:text-[#EAE4D8]"
            >
              <X className="h-4 w-4" />
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            className="rounded border border-[#CFC5B4] px-2 py-1 font-data text-[11px] text-[#5E564D] hover:text-[#1E1B18] dark:border-[#353029] dark:text-[#A89F91] dark:hover:text-[#EAE4D8]"
          >
            Esc
          </button>
        </div>

        {/* Scope Filters */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E5DEC9] bg-[#F3EFE6] px-4 py-2 dark:border-[#24211C] dark:bg-[#141210]">
          <div className="flex items-center gap-1">
            {(
              [
                { id: 'all', label: 'All Chapters' },
                { id: 'rule', label: 'Rules' },
                { id: 'spell', label: 'Spells' },
                { id: 'monster', label: 'Monsters' },
                { id: 'class', label: 'Classes' },
              ] as { id: ScopeFilter; label: string }[]
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setScope(tab.id)}
                className={`rounded px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  scope === tab.id
                    ? 'bg-[#1E1B18] text-[#F8F5EE] dark:bg-[#EAE4D8] dark:text-[#11100E]'
                    : 'text-[#5E564D] hover:text-[#1E1B18] dark:text-[#A89F91] dark:hover:text-[#EAE4D8]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
          <span className="font-data text-[11px] text-[#5E564D] dark:text-[#A89F91] tabular-nums">
            {results.length} {results.length === 1 ? 'entry' : 'entries'}
          </span>
        </div>

        {/* Results List */}
        <div className="max-h-[58vh] overflow-y-auto divide-y divide-[#E5DEC9] dark:divide-[#26231E]">
          {results.length === 0 ? (
            <div className="px-6 py-12 text-center">
              <BookOpen className="mx-auto mb-3 h-6 w-6 text-[#8C8376]" aria-hidden="true" />
              <p className="text-sm font-medium text-[#1E1B18] dark:text-[#EAE4D8]">
                No entries matched “{query}”
              </p>
              <p className="mt-1 text-xs text-[#5E564D] dark:text-[#A89F91]">
                Try a condition name, spell school, creature type, or rule keyword.
              </p>
            </div>
          ) : (
            results.map((hit, idx) => {
              const selected = idx === activeIndex;
              return (
                <button
                  key={`${hit.kind}-${hit.id}`}
                  type="button"
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => {
                    onNavigate(chapterMap[hit.kind], hit.id);
                    onClose();
                  }}
                  className={`flex w-full items-start justify-between gap-4 px-4 py-3 text-left transition-colors ${
                    selected
                      ? 'bg-[#EFEAE0] dark:bg-[#23201B]'
                      : 'hover:bg-[#F3EFE6] dark:hover:bg-[#1D1A16]'
                  }`}
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-baseline gap-2">
                      <span className="font-display text-lg font-semibold text-[#1E1B18] dark:text-[#EAE4D8]">
                        {hit.title}
                      </span>
                      <span className="text-xs text-[#8B261D] dark:text-[#D95F52]">
                        {hit.meta}
                      </span>
                    </div>
                    <p className="mt-0.5 line-clamp-1 text-xs text-[#5E564D] dark:text-[#A89F91]">
                      {hit.snippet}
                    </p>
                  </div>
                  <ArrowRight
                    className={`mt-1.5 h-4 w-4 shrink-0 transition-opacity ${
                      selected
                        ? 'text-[#8B261D] opacity-100 dark:text-[#D95F52]'
                        : 'opacity-0'
                    }`}
                    aria-hidden="true"
                  />
                </button>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
