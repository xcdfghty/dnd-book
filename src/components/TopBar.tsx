import { Search } from 'lucide-react';
import { ChapterId } from '../types/compendium';

interface TopBarProps {
  activeChapter: ChapterId;
  onSelectChapter: (chapter: ChapterId) => void;
  onOpenSearch: () => void;
}

const NAV_ITEMS: { id: ChapterId; label: string }[] = [
  { id: 'contents', label: 'Contents' },
  { id: 'rules', label: 'Rules' },
  { id: 'spells', label: 'Spells' },
  { id: 'monsters', label: 'Monsters' },
  { id: 'classes', label: 'Classes' },
];

export function TopBar({ activeChapter, onSelectChapter, onOpenSearch }: TopBarProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-[#DDD5C7] bg-[#F8F5EE]/95 backdrop-blur-sm dark:border-[#2E2A24] dark:bg-[#11100E]/95">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-4 py-3 sm:gap-8 sm:px-8 sm:py-3.5">
        {/* Zone 1: Single-element Wordmark */}
        <button
          type="button"
          onClick={() => onSelectChapter('contents')}
          className="font-display text-xl font-bold tracking-tight text-[#1E1B18] transition-colors hover:text-[#8B261D] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8B261D] dark:text-[#EAE4D8] dark:hover:text-[#D95F52] dark:focus-visible:outline-[#D95F52] whitespace-nowrap shrink-0 sm:text-2xl"
        >
          Codex Arcana
        </button>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label="Book Chapters"
          className="flex items-center gap-4 overflow-x-auto sm:gap-7"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeChapter === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectChapter(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-1.5 text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8B261D] dark:focus-visible:outline-[#D95F52] ${
                  isActive
                    ? 'text-[#8B261D] dark:text-[#D95F52]'
                    : 'text-[#5E564D] hover:text-[#1E1B18] dark:text-[#A89F91] dark:hover:text-[#EAE4D8]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-[1px] h-[2px] bg-[#8B261D] dark:bg-[#D95F52]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onOpenSearch}
            className="inline-flex items-center gap-2 rounded-md border border-[#CFC5B4] bg-[#EFEAE0] px-3 py-2 text-xs font-medium text-[#1E1B18] transition-colors hover:border-[#8B261D]/50 hover:bg-[#E7E0D3] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B261D] dark:border-[#353029] dark:bg-[#1B1916] dark:text-[#EAE4D8] dark:hover:border-[#D95F52]/50 dark:hover:bg-[#24201C] whitespace-nowrap shrink-0 sm:px-4"
          >
            <Search className="h-3.5 w-3.5 text-[#8B261D] dark:text-[#D95F52]" aria-hidden="true" />
            <span>Search Book</span>
            <kbd className="hidden rounded border border-[#CFC5B4] bg-[#F8F5EE] px-1.5 py-0.5 font-data text-[10px] text-[#5E564D] dark:border-[#353029] dark:bg-[#11100E] dark:text-[#A89F91] md:inline-block">
              ⌘K
            </kbd>
          </button>
        </div>
      </div>
    </header>
  );
}
