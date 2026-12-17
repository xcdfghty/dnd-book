/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useMemo, useState } from 'react';
import { BookmarkRef, ChapterId, ReadingScale } from './types/compendium';
import { RULES_DATA } from './data/rules';
import { SPELLS_DATA } from './data/spells';
import { MONSTERS_DATA } from './data/monsters';
import { CLASSES_DATA } from './data/classes';
import { TopBar } from './components/TopBar';
import { WorkspaceBar } from './components/WorkspaceBar';
import { SearchPalette } from './components/SearchPalette';
import { FrontispieceView } from './components/FrontispieceView';
import { RulesChapter } from './components/RulesChapter';
import { SpellsChapter } from './components/SpellsChapter';
import { MonstersChapter } from './components/MonstersChapter';
import { ClassesChapter } from './components/ClassesChapter';
import { BookmarksChapter } from './components/BookmarksChapter';

const BOOKMARKS_KEY = 'codex_bookmarks_v1';
const SCALE_KEY = 'codex_reading_scale_v1';
const THEME_KEY = 'codex_theme';

export default function App() {
  const [activeChapter, setActiveChapter] = useState<ChapterId>('contents');
  const [selectedRuleId, setSelectedRuleId] = useState<string>(RULES_DATA[0].id);
  const [selectedSpellId, setSelectedSpellId] = useState<string>(
    SPELLS_DATA.find((s) => s.id === 'spell-fireball')?.id ?? SPELLS_DATA[0].id
  );
  const [selectedMonsterId, setSelectedMonsterId] = useState<string>(
    MONSTERS_DATA.find((m) => m.id === 'mon-owlbear')?.id ?? MONSTERS_DATA[0].id
  );
  const [selectedClassId, setSelectedClassId] = useState<string>(CLASSES_DATA[0].id);
  const [searchOpen, setSearchOpen] = useState(false);

  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof document === 'undefined') return false;
    return document.documentElement.classList.contains('dark');
  });

  const [readingScale, setReadingScale] = useState<ReadingScale>(() => {
    try {
      const saved = localStorage.getItem(SCALE_KEY);
      if (saved === 'compact' || saved === 'standard' || saved === 'large') {
        return saved;
      }
    } catch {
      // ignore storage failure
    }
    return 'standard';
  });

  const [bookmarks, setBookmarks] = useState<BookmarkRef[]>(() => {
    try {
      const raw = localStorage.getItem(BOOKMARKS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // ignore storage failure
    }
    return [];
  });

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    try {
      localStorage.setItem(THEME_KEY, isDark ? 'dark' : 'light');
    } catch {
      // ignore storage failure
    }
  }, [isDark]);

  useEffect(() => {
    try {
      localStorage.setItem(SCALE_KEY, readingScale);
    } catch {
      // ignore storage failure
    }
  }, [readingScale]);

  useEffect(() => {
    try {
      localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(bookmarks));
    } catch {
      // ignore storage failure
    }
  }, [bookmarks]);

  // Global Cmd+K / Ctrl+K / '/' shortcut for instant search
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((open) => !open);
        return;
      }
      if (
        e.key === '/' &&
        !searchOpen &&
        !(e.target instanceof HTMLInputElement) &&
        !(e.target instanceof HTMLTextAreaElement) &&
        !(e.target instanceof HTMLSelectElement)
      ) {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [searchOpen]);

  const handleSelectChapter = useCallback((chapter: ChapterId) => {
    setActiveChapter(chapter);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleJumpToEntry = useCallback((chapter: ChapterId, entryId: string) => {
    if (chapter === 'rules') setSelectedRuleId(entryId);
    else if (chapter === 'spells') setSelectedSpellId(entryId);
    else if (chapter === 'monsters') setSelectedMonsterId(entryId);
    else if (chapter === 'classes') setSelectedClassId(entryId);
    setActiveChapter(chapter);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const isBookmarked = useCallback(
    (kind: BookmarkRef['kind'], id: string) =>
      bookmarks.some((b) => b.kind === kind && b.id === id),
    [bookmarks]
  );

  const toggleBookmark = useCallback((kind: BookmarkRef['kind'], id: string) => {
    setBookmarks((prev) => {
      const exists = prev.some((b) => b.kind === kind && b.id === id);
      if (exists) {
        return prev.filter((b) => !(b.kind === kind && b.id === id));
      }
      return [{ kind, id, addedAt: Date.now() }, ...prev];
    });
  }, []);

  const removeBookmark = useCallback((kind: BookmarkRef['kind'], id: string) => {
    setBookmarks((prev) => prev.filter((b) => !(b.kind === kind && b.id === id)));
  }, []);

  const chapterSubtitle = useMemo(() => {
    if (activeChapter === 'rules') {
      return RULES_DATA.find((r) => r.id === selectedRuleId)?.title ?? '';
    }
    if (activeChapter === 'spells') {
      return SPELLS_DATA.find((s) => s.id === selectedSpellId)?.name ?? '';
    }
    if (activeChapter === 'monsters') {
      return MONSTERS_DATA.find((m) => m.id === selectedMonsterId)?.name ?? '';
    }
    if (activeChapter === 'classes') {
      return CLASSES_DATA.find((c) => c.id === selectedClassId)?.name ?? '';
    }
    if (activeChapter === 'bookmarks') {
      return `${bookmarks.length} saved`;
    }
    return 'SRD 5e Tabletop Edition';
  }, [
    activeChapter,
    selectedRuleId,
    selectedSpellId,
    selectedMonsterId,
    selectedClassId,
    bookmarks.length,
  ]);

  return (
    <div className="flex min-h-screen flex-col bg-[#F8F5EE] text-[#1E1B18] transition-colors duration-200 dark:bg-[#11100E] dark:text-[#EAE4D8]">
      <TopBar
        activeChapter={activeChapter}
        onSelectChapter={handleSelectChapter}
        onOpenSearch={() => setSearchOpen(true)}
      />

      <WorkspaceBar
        activeChapter={activeChapter}
        chapterSubtitle={chapterSubtitle}
        bookmarkCount={bookmarks.length}
        isDark={isDark}
        readingScale={readingScale}
        onToggleTheme={() => setIsDark((d) => !d)}
        onChangeScale={setReadingScale}
        onOpenBookmarks={() => handleSelectChapter('bookmarks')}
      />

      <div className="flex-1">
        {activeChapter === 'contents' && (
          <FrontispieceView
            onSelectChapter={handleSelectChapter}
            onJumpToEntry={handleJumpToEntry}
            onOpenSearch={() => setSearchOpen(true)}
          />
        )}

        {activeChapter === 'rules' && (
          <RulesChapter
            selectedId={selectedRuleId}
            onSelectId={setSelectedRuleId}
            readingScale={readingScale}
            isBookmarked={(kind, id) => isBookmarked(kind, id)}
            onToggleBookmark={(kind, id) => toggleBookmark(kind, id)}
          />
        )}

        {activeChapter === 'spells' && (
          <SpellsChapter
            selectedId={selectedSpellId}
            onSelectId={setSelectedSpellId}
            readingScale={readingScale}
            isBookmarked={(kind, id) => isBookmarked(kind, id)}
            onToggleBookmark={(kind, id) => toggleBookmark(kind, id)}
          />
        )}

        {activeChapter === 'monsters' && (
          <MonstersChapter
            selectedId={selectedMonsterId}
            onSelectId={setSelectedMonsterId}
            readingScale={readingScale}
            isBookmarked={(kind, id) => isBookmarked(kind, id)}
            onToggleBookmark={(kind, id) => toggleBookmark(kind, id)}
          />
        )}

        {activeChapter === 'classes' && (
          <ClassesChapter
            selectedId={selectedClassId}
            onSelectId={setSelectedClassId}
            readingScale={readingScale}
            isBookmarked={(kind, id) => isBookmarked(kind, id)}
            onToggleBookmark={(kind, id) => toggleBookmark(kind, id)}
          />
        )}

        {activeChapter === 'bookmarks' && (
          <BookmarksChapter
            bookmarks={bookmarks}
            onNavigate={handleJumpToEntry}
            onRemoveBookmark={removeBookmark}
            onClearAll={() => setBookmarks([])}
            onSelectChapter={handleSelectChapter}
          />
        )}
      </div>

      {/* Quiet Editorial Colophon Footer */}
      <footer className="border-t border-[#DDD5C7] bg-[#F3EFE6] py-6 dark:border-[#2E2A24] dark:bg-[#161411]">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-4 px-4 text-xs text-[#5E564D] dark:text-[#A89F91] sm:px-8">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-display text-sm font-semibold text-[#1E1B18] dark:text-[#EAE4D8]">
              Codex Arcana
            </span>
            <span aria-hidden="true">·</span>
            <span>Fifth Edition SRD Reference Compendium</span>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={() => handleSelectChapter('contents')}
              className="hover:text-[#8B261D] dark:hover:text-[#D95F52]"
            >
              Contents
            </button>
            <button
              type="button"
              onClick={() => handleSelectChapter('rules')}
              className="hover:text-[#8B261D] dark:hover:text-[#D95F52]"
            >
              Rules
            </button>
            <button
              type="button"
              onClick={() => handleSelectChapter('spells')}
              className="hover:text-[#8B261D] dark:hover:text-[#D95F52]"
            >
              Spells
            </button>
            <button
              type="button"
              onClick={() => handleSelectChapter('monsters')}
              className="hover:text-[#8B261D] dark:hover:text-[#D95F52]"
            >
              Monsters
            </button>
            <button
              type="button"
              onClick={() => handleSelectChapter('classes')}
              className="hover:text-[#8B261D] dark:hover:text-[#D95F52]"
            >
              Classes
            </button>
            <span className="hidden font-data text-[11px] sm:inline">Press / or ⌘K to search</span>
          </div>
        </div>
      </footer>

      <SearchPalette
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        onNavigate={handleJumpToEntry}
      />
    </div>
  );
}
