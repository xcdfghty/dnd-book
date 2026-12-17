import { Bookmark, Moon, Sun } from 'lucide-react';
import { ChapterId, ReadingScale } from '../types/compendium';

interface WorkspaceBarProps {
  activeChapter: ChapterId;
  chapterSubtitle: string;
  bookmarkCount: number;
  isDark: boolean;
  readingScale: ReadingScale;
  onToggleTheme: () => void;
  onChangeScale: (scale: ReadingScale) => void;
  onOpenBookmarks: () => void;
}

const CHAPTER_LABELS: Record<ChapterId, string> = {
  contents: 'Frontispiece & Table of Contents',
  rules: 'Chapter I · Core Rules & Conditions',
  spells: 'Chapter II · The Grimoire of Spells',
  monsters: 'Chapter III · Bestiary of Monsters',
  classes: 'Chapter IV · Adventurer Classes',
  bookmarks: 'Campaign Folio · Saved Bookmarks',
};

export function WorkspaceBar({
  activeChapter,
  chapterSubtitle,
  bookmarkCount,
  isDark,
  readingScale,
  onToggleTheme,
  onChangeScale,
  onOpenBookmarks,
}: WorkspaceBarProps) {
  return (
    <div className="border-b border-[#E5DEC9] bg-[#F3EFE6] dark:border-[#24211C] dark:bg-[#171512]">
      <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-3 px-4 py-2 sm:px-8">
        {/* Reading Locator */}
        <div className="flex min-w-0 items-center gap-2 text-xs text-[#5E564D] dark:text-[#A89F91]">
          <span className="font-medium text-[#1E1B18] dark:text-[#EAE4D8] truncate">
            {CHAPTER_LABELS[activeChapter]}
          </span>
          {chapterSubtitle && (
            <>
              <span aria-hidden="true">·</span>
              <span className="truncate">{chapterSubtitle}</span>
            </>
          )}
        </div>

        {/* Reading Controls: Bookmarks, Font Scale, Light/Dark Mode */}
        <div className="flex items-center gap-2 sm:gap-4">
          <button
            type="button"
            onClick={onOpenBookmarks}
            className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B261D] ${
              activeChapter === 'bookmarks'
                ? 'bg-[#8B261D] text-[#F8F5EE] dark:bg-[#D95F52] dark:text-[#11100E]'
                : 'text-[#5E564D] hover:bg-[#E7E0D3] hover:text-[#1E1B18] dark:text-[#A89F91] dark:hover:bg-[#24201C] dark:hover:text-[#EAE4D8]'
            }`}
          >
            <Bookmark className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Bookmarks</span>
            <span className="font-data tabular-nums opacity-80">({bookmarkCount})</span>
          </button>

          <div
            role="group"
            aria-label="Reading text size"
            className="hidden items-center rounded-md border border-[#D8CEBC] bg-[#F8F5EE] p-0.5 dark:border-[#2E2A24] dark:bg-[#11100E] sm:flex"
          >
            {(['compact', 'standard', 'large'] as ReadingScale[]).map((scale) => {
              const label = scale === 'compact' ? 'S' : scale === 'standard' ? 'M' : 'L';
              const active = readingScale === scale;
              return (
                <button
                  key={scale}
                  type="button"
                  onClick={() => onChangeScale(scale)}
                  aria-pressed={active}
                  title={`Text size: ${scale}`}
                  className={`rounded px-2 py-1 text-[11px] font-medium transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#1E1B18] text-[#F8F5EE] dark:bg-[#EAE4D8] dark:text-[#11100E]'
                      : 'text-[#5E564D] hover:text-[#1E1B18] dark:text-[#A89F91] dark:hover:text-[#EAE4D8]'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            className="inline-flex items-center gap-1.5 rounded-md border border-[#D8CEBC] bg-[#F8F5EE] px-2.5 py-1.5 text-xs font-medium text-[#1E1B18] transition-colors hover:border-[#8B261D]/50 hover:bg-[#EFEAE0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B261D] dark:border-[#2E2A24] dark:bg-[#11100E] dark:text-[#EAE4D8] dark:hover:border-[#D95F52]/50 dark:hover:bg-[#221F1B] whitespace-nowrap shrink-0"
          >
            {isDark ? (
              <>
                <Sun className="h-3.5 w-3.5 text-[#D49B4B]" aria-hidden="true" />
                <span>Light Mode</span>
              </>
            ) : (
              <>
                <Moon className="h-3.5 w-3.5 text-[#8B261D]" aria-hidden="true" />
                <span>Dark Mode</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
