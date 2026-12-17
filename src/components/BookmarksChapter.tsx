import { ArrowRight, Bookmark, Trash2 } from 'lucide-react';
import { BookmarkRef, ChapterId } from '../types/compendium';
import { RULES_DATA } from '../data/rules';
import { SPELLS_DATA } from '../data/spells';
import { MONSTERS_DATA } from '../data/monsters';
import { CLASSES_DATA } from '../data/classes';

interface BookmarksChapterProps {
  bookmarks: BookmarkRef[];
  onNavigate: (chapter: ChapterId, entryId: string) => void;
  onRemoveBookmark: (kind: BookmarkRef['kind'], id: string) => void;
  onClearAll: () => void;
  onSelectChapter: (chapter: ChapterId) => void;
}

interface ResolvedBookmark {
  ref: BookmarkRef;
  chapter: ChapterId;
  title: string;
  meta: string;
  summary: string;
}

export function BookmarksChapter({
  bookmarks,
  onNavigate,
  onRemoveBookmark,
  onClearAll,
  onSelectChapter,
}: BookmarksChapterProps) {
  const resolved: ResolvedBookmark[] = bookmarks
    .map((ref): ResolvedBookmark | null => {
      if (ref.kind === 'rule') {
        const r = RULES_DATA.find((item) => item.id === ref.id);
        if (!r) return null;
        return {
          ref,
          chapter: 'rules',
          title: r.title,
          meta: `Rule · ${r.category} · ${r.chapterNumber}`,
          summary: r.summary,
        };
      }
      if (ref.kind === 'spell') {
        const s = SPELLS_DATA.find((item) => item.id === ref.id);
        if (!s) return null;
        return {
          ref,
          chapter: 'spells',
          title: s.name,
          meta: `Spell · ${s.level === 0 ? 'Cantrip' : `Level ${s.level}`} ${s.school}`,
          summary: `${s.castingTime} · ${s.range} · ${s.duration}`,
        };
      }
      if (ref.kind === 'monster') {
        const m = MONSTERS_DATA.find((item) => item.id === ref.id);
        if (!m) return null;
        return {
          ref,
          chapter: 'monsters',
          title: m.name,
          meta: `Monster · CR ${m.cr} · ${m.size} ${m.type}`,
          summary: `AC ${m.armorClass} · HP ${m.hitPoints} · ${m.speed}`,
        };
      }
      const c = CLASSES_DATA.find((item) => item.id === ref.id);
      if (!c) return null;
      return {
        ref,
        chapter: 'classes',
        title: c.name,
        meta: `Class · ${c.archetype}`,
        summary: `${c.hitDie} · Primary: ${c.primaryAbility}`,
      };
    })
    .filter((x): x is ResolvedBookmark => x !== null);

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-8 sm:px-8 sm:py-10">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#DDD5C7] pb-6 dark:border-[#2E2A24]">
        <div>
          <p className="text-xs font-medium text-[#8B261D] dark:text-[#D95F52]">
            Campaign Session Shelf
          </p>
          <h1 className="mt-1 font-display text-3xl font-semibold text-[#1E1B18] dark:text-[#EAE4D8] sm:text-4xl">
            Saved Bookmarks
          </h1>
          <p className="mt-1.5 text-sm text-[#5E564D] dark:text-[#A89F91]">
            Pin frequently checked rules, prepared spells, encounter monsters, and party classes for instant table access.
          </p>
        </div>

        {resolved.length > 0 && (
          <button
            type="button"
            onClick={onClearAll}
            className="inline-flex items-center gap-1.5 rounded-md border border-[#CFC5B4] bg-[#EFEAE0] px-3 py-2 text-xs font-medium text-[#5E564D] transition-colors hover:border-[#8B261D] hover:text-[#8B261D] dark:border-[#353029] dark:bg-[#1B1916] dark:text-[#A89F91] dark:hover:border-[#D95F52] dark:hover:text-[#D95F52] whitespace-nowrap shrink-0"
          >
            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Clear All Bookmarks</span>
          </button>
        )}
      </div>

      {resolved.length === 0 ? (
        <div className="mt-10 border border-[#DDD5C7] bg-[#FBF9F5] px-6 py-16 text-center dark:border-[#2E2A24] dark:bg-[#161411]">
          <Bookmark className="mx-auto h-7 w-7 text-[#8B261D] dark:text-[#D95F52]" aria-hidden="true" />
          <h2 className="mt-4 font-display text-2xl font-semibold text-[#1E1B18] dark:text-[#EAE4D8]">
            No bookmarks saved yet
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-[#5E564D] dark:text-[#A89F91]">
            Click the Bookmark button on any rule, spell, monster stat block, or class entry to keep it pinned here for your campaign.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => onSelectChapter('spells')}
              className="rounded-md bg-[#8B261D] px-4 py-2 text-xs font-medium text-[#F8F5EE] hover:bg-[#721E16] dark:bg-[#D95F52] dark:text-[#11100E]"
            >
              Browse Spells
            </button>
            <button
              type="button"
              onClick={() => onSelectChapter('monsters')}
              className="rounded-md border border-[#CFC5B4] bg-[#EFEAE0] px-4 py-2 text-xs font-medium text-[#1E1B18] dark:border-[#353029] dark:bg-[#1B1916] dark:text-[#EAE4D8]"
            >
              Browse Monsters
            </button>
          </div>
        </div>
      ) : (
        <div className="mt-6 divide-y divide-[#E5DEC9] border border-[#DDD5C7] bg-[#FBF9F5] dark:divide-[#26231E] dark:border-[#2E2A24] dark:bg-[#161411]">
          {resolved.map((item) => (
            <div
              key={`${item.ref.kind}-${item.ref.id}`}
              className="flex flex-col justify-between gap-4 px-5 py-4 transition-colors hover:bg-[#F3EFE6] dark:hover:bg-[#1C1915] sm:flex-row sm:items-center"
            >
              <button
                type="button"
                onClick={() => onNavigate(item.chapter, item.ref.id)}
                className="min-w-0 flex-1 text-left"
              >
                <p className="text-xs text-[#8B261D] dark:text-[#D95F52]">{item.meta}</p>
                <h2 className="mt-0.5 font-display text-2xl font-semibold text-[#1E1B18] dark:text-[#EAE4D8]">
                  {item.title}
                </h2>
                <p className="mt-0.5 font-data text-xs text-[#5E564D] dark:text-[#A89F91]">
                  {item.summary}
                </p>
              </button>

              <div className="flex items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() => onNavigate(item.chapter, item.ref.id)}
                  className="inline-flex items-center gap-1.5 rounded-md border border-[#CFC5B4] bg-[#EFEAE0] px-3 py-1.5 text-xs font-medium text-[#1E1B18] hover:border-[#8B261D]/60 dark:border-[#353029] dark:bg-[#1F1C18] dark:text-[#EAE4D8]"
                >
                  <span>Open Entry</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onRemoveBookmark(item.ref.kind, item.ref.id)}
                  aria-label={`Remove bookmark for ${item.title}`}
                  className="rounded p-2 text-[#5E564D] hover:text-[#8B261D] dark:text-[#A89F91] dark:hover:text-[#D95F52]"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
