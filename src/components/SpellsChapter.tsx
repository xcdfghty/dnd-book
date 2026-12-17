import { useEffect, useMemo, useState } from 'react';
import { Bookmark, ChevronLeft, ChevronRight, Search, X } from 'lucide-react';
import { SPELLS_DATA } from '../data/spells';
import { ReadingScale, SpellClass, SpellSchool } from '../types/compendium';

interface SpellsChapterProps {
  selectedId: string;
  onSelectId: (id: string) => void;
  readingScale: ReadingScale;
  isBookmarked: (kind: 'spell', id: string) => boolean;
  onToggleBookmark: (kind: 'spell', id: string) => void;
}

const SCHOOLS: ('All' | SpellSchool)[] = [
  'All',
  'Abjuration',
  'Conjuration',
  'Divination',
  'Enchantment',
  'Evocation',
  'Illusion',
  'Necromancy',
  'Transmutation',
];

const CLASSES: ('All' | SpellClass)[] = [
  'All',
  'Bard',
  'Cleric',
  'Druid',
  'Paladin',
  'Ranger',
  'Sorcerer',
  'Warlock',
  'Wizard',
];

function formatLevelLabel(level: number): string {
  if (level === 0) return 'Cantrip';
  if (level === 1) return '1st-level';
  if (level === 2) return '2nd-level';
  if (level === 3) return '3rd-level';
  return `${level}th-level`;
}

export function SpellsChapter({
  selectedId,
  onSelectId,
  readingScale,
  isBookmarked,
  onToggleBookmark,
}: SpellsChapterProps) {
  const [query, setQuery] = useState('');
  const [levelFilter, setLevelFilter] = useState<number | 'all'>('all');
  const [schoolFilter, setSchoolFilter] = useState<'All' | SpellSchool>('All');
  const [classFilter, setClassFilter] = useState<'All' | SpellClass>('All');
  const [onlyConcentration, setOnlyConcentration] = useState(false);
  const [onlyRitual, setOnlyRitual] = useState(false);

  const hasActiveFilters =
    query.trim() !== '' ||
    levelFilter !== 'all' ||
    schoolFilter !== 'All' ||
    classFilter !== 'All' ||
    onlyConcentration ||
    onlyRitual;

  const clearFilters = () => {
    setQuery('');
    setLevelFilter('all');
    setSchoolFilter('All');
    setClassFilter('All');
    setOnlyConcentration(false);
    setOnlyRitual(false);
  };

  const filteredSpells = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SPELLS_DATA.filter((spell) => {
      if (levelFilter !== 'all' && spell.level !== levelFilter) return false;
      if (schoolFilter !== 'All' && spell.school !== schoolFilter) return false;
      if (classFilter !== 'All' && !spell.classes.includes(classFilter)) return false;
      if (onlyConcentration && !spell.concentration) return false;
      if (onlyRitual && !spell.ritual) return false;
      if (!q) return true;
      const blob = `${spell.name} ${spell.school} ${spell.classes.join(' ')} ${spell.description.join(' ')} ${spell.material || ''}`.toLowerCase();
      return blob.includes(q);
    }).sort((a, b) => a.level - b.level || a.name.localeCompare(b.name));
  }, [query, levelFilter, schoolFilter, classFilter, onlyConcentration, onlyRitual]);

  useEffect(() => {
    if (filteredSpells.length > 0 && !filteredSpells.some((s) => s.id === selectedId)) {
      onSelectId(filteredSpells[0].id);
    }
  }, [filteredSpells, selectedId, onSelectId]);

  const activeSpell = useMemo(
    () =>
      filteredSpells.find((s) => s.id === selectedId) ??
      SPELLS_DATA.find((s) => s.id === selectedId) ??
      filteredSpells[0],
    [filteredSpells, selectedId]
  );

  const activeIndex = activeSpell ? filteredSpells.findIndex((s) => s.id === activeSpell.id) : -1;
  const prevSpell = activeIndex > 0 ? filteredSpells[activeIndex - 1] : null;
  const nextSpell = activeIndex >= 0 && activeIndex < filteredSpells.length - 1 ? filteredSpells[activeIndex + 1] : null;

  const proseSizeClass =
    readingScale === 'compact'
      ? 'text-[14.5px] leading-[1.65]'
      : readingScale === 'large'
      ? 'text-[17.5px] leading-[1.8]'
      : 'text-[16px] leading-[1.72]';

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-6 sm:px-8 sm:py-8">
      {/* Multi-Facet Filter Bar */}
      <div className="space-y-3 border-b border-[#DDD5C7] pb-5 dark:border-[#2E2A24]">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          {/* Search Input */}
          <div className="relative w-full lg:max-w-sm">
            <Search
              className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#7A7167] dark:text-[#8C8376]"
              aria-hidden="true"
            />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search spells by name, effect, or material..."
              aria-label="Search spells"
              className="w-full rounded-md border border-[#CFC5B4] bg-[#FBF9F5] py-2 pr-9 pl-9 text-sm text-[#1E1B18] placeholder-[#7A7167] focus:border-[#8B261D] focus:outline-none dark:border-[#353029] dark:bg-[#1A1815] dark:text-[#EAE4D8] dark:placeholder-[#8C8376] dark:focus:border-[#D95F52]"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear spell search"
                className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded p-1 text-[#5E564D] hover:text-[#1E1B18] dark:text-[#A89F91] dark:hover:text-[#EAE4D8]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          {/* Dropdowns & Toggles */}
          <div className="flex flex-wrap items-center gap-2">
            <select
              aria-label="Filter by spell school"
              value={schoolFilter}
              onChange={(e) => setSchoolFilter(e.target.value as 'All' | SpellSchool)}
              className="rounded-md border border-[#CFC5B4] bg-[#FBF9F5] px-3 py-2 text-xs font-medium text-[#1E1B18] focus:border-[#8B261D] focus:outline-none dark:border-[#353029] dark:bg-[#1A1815] dark:text-[#EAE4D8]"
            >
              {SCHOOLS.map((sch) => (
                <option key={sch} value={sch}>
                  {sch === 'All' ? 'All Schools' : sch}
                </option>
              ))}
            </select>

            <select
              aria-label="Filter by spellcasting class"
              value={classFilter}
              onChange={(e) => setClassFilter(e.target.value as 'All' | SpellClass)}
              className="rounded-md border border-[#CFC5B4] bg-[#FBF9F5] px-3 py-2 text-xs font-medium text-[#1E1B18] focus:border-[#8B261D] focus:outline-none dark:border-[#353029] dark:bg-[#1A1815] dark:text-[#EAE4D8]"
            >
              {CLASSES.map((cls) => (
                <option key={cls} value={cls}>
                  {cls === 'All' ? 'All Classes' : cls}
                </option>
              ))}
            </select>

            <button
              type="button"
              aria-pressed={onlyConcentration}
              onClick={() => setOnlyConcentration((v) => !v)}
              className={`rounded-md border px-3 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                onlyConcentration
                  ? 'border-[#8B261D] bg-[#8B261D] text-[#F8F5EE] dark:border-[#D95F52] dark:bg-[#D95F52] dark:text-[#11100E]'
                  : 'border-[#CFC5B4] bg-[#EFEAE0] text-[#5E564D] hover:text-[#1E1B18] dark:border-[#353029] dark:bg-[#1B1916] dark:text-[#A89F91] dark:hover:text-[#EAE4D8]'
              }`}
            >
              Concentration
            </button>

            <button
              type="button"
              aria-pressed={onlyRitual}
              onClick={() => setOnlyRitual((v) => !v)}
              className={`rounded-md border px-3 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                onlyRitual
                  ? 'border-[#8B261D] bg-[#8B261D] text-[#F8F5EE] dark:border-[#D95F52] dark:bg-[#D95F52] dark:text-[#11100E]'
                  : 'border-[#CFC5B4] bg-[#EFEAE0] text-[#5E564D] hover:text-[#1E1B18] dark:border-[#353029] dark:bg-[#1B1916] dark:text-[#A89F91] dark:hover:text-[#EAE4D8]'
              }`}
            >
              Ritual
            </button>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={clearFilters}
                className="px-2.5 py-2 text-xs font-medium text-[#8B261D] underline underline-offset-4 dark:text-[#D95F52] whitespace-nowrap shrink-0"
              >
                Clear Filters
              </button>
            )}
          </div>
        </div>

        {/* Level Filter Segmented Strip */}
        <div className="flex flex-wrap items-center gap-1" role="group" aria-label="Filter by spell level">
          <button
            type="button"
            onClick={() => setLevelFilter('all')}
            className={`rounded px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
              levelFilter === 'all'
                ? 'bg-[#1E1B18] text-[#F8F5EE] dark:bg-[#EAE4D8] dark:text-[#11100E]'
                : 'bg-[#EFEAE0] text-[#5E564D] hover:text-[#1E1B18] dark:bg-[#1B1916] dark:text-[#A89F91] dark:hover:text-[#EAE4D8]'
            }`}
          >
            All Levels
          </button>
          {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((lvl) => {
            const active = levelFilter === lvl;
            return (
              <button
                key={lvl}
                type="button"
                onClick={() => setLevelFilter(lvl)}
                className={`rounded px-2.5 py-1 font-data text-xs font-medium transition-colors tabular-nums whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#1E1B18] text-[#F8F5EE] dark:bg-[#EAE4D8] dark:text-[#11100E]'
                    : 'bg-[#EFEAE0] text-[#5E564D] hover:text-[#1E1B18] dark:bg-[#1B1916] dark:text-[#A89F91] dark:hover:text-[#EAE4D8]'
                }`}
              >
                {lvl === 0 ? 'Cantrip' : `${lvl}`}
              </button>
            );
          })}
        </div>
      </div>

      {/* Grimoire Master-Detail Spread */}
      <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left Spell Index */}
        <aside className="lg:col-span-4 xl:col-span-4">
          <div className="lg:sticky lg:top-20">
            <div className="mb-3 flex items-center justify-between text-xs text-[#5E564D] dark:text-[#A89F91]">
              <span>Grimoire Index</span>
              <span className="font-data tabular-nums">
                {filteredSpells.length} of {SPELLS_DATA.length} spells
              </span>
            </div>

            {filteredSpells.length === 0 ? (
              <div className="border border-[#DDD5C7] bg-[#F3EFE6] p-6 text-center dark:border-[#2E2A24] dark:bg-[#171512]">
                <p className="text-sm text-[#1E1B18] dark:text-[#EAE4D8]">
                  No spells match the current filters.
                </p>
                <button
                  type="button"
                  onClick={clearFilters}
                  className="mt-3 text-xs font-medium text-[#8B261D] underline underline-offset-4 dark:text-[#D95F52]"
                >
                  Clear Filters
                </button>
              </div>
            ) : (
              <div className="max-h-[40vh] overflow-y-auto divide-y divide-[#E5DEC9] border border-[#DDD5C7] bg-[#FBF9F5] dark:divide-[#26231E] dark:border-[#2E2A24] dark:bg-[#161411] lg:max-h-[calc(100vh-15rem)]">
                {filteredSpells.map((spell) => {
                  const active = activeSpell?.id === spell.id;
                  return (
                    <button
                      key={spell.id}
                      type="button"
                      onClick={() => onSelectId(spell.id)}
                      className={`flex w-full items-start justify-between gap-3 px-3.5 py-2.5 text-left transition-colors ${
                        active
                          ? 'bg-[#EFEAE0] text-[#1E1B18] dark:bg-[#24201B] dark:text-[#EAE4D8]'
                          : 'text-[#4E473E] hover:bg-[#F3EFE6] dark:text-[#C4BCB0] dark:hover:bg-[#1C1915]'
                      }`}
                    >
                      <div className="min-w-0">
                        <p className={`text-sm font-semibold ${active ? 'text-[#1E1B18] dark:text-[#EAE4D8]' : ''}`}>
                          {spell.name}
                        </p>
                        <div className="mt-0.5 flex flex-wrap items-center gap-1.5 text-[11px] text-[#5E564D] dark:text-[#A89F91]">
                          <span className="text-[#8B261D] dark:text-[#D95F52]">
                            {spell.level === 0 ? 'Cantrip' : `Lvl ${spell.level}`}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{spell.school}</span>
                          {spell.concentration && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span>Conc.</span>
                            </>
                          )}
                          {spell.ritual && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span>Ritual</span>
                            </>
                          )}
                        </div>
                      </div>
                      {isBookmarked('spell', spell.id) && (
                        <Bookmark
                          className="mt-1 h-3.5 w-3.5 shrink-0 fill-[#8B261D] text-[#8B261D] dark:fill-[#D95F52] dark:text-[#D95F52]"
                          aria-label="Bookmarked"
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </aside>

        {/* Right Spell Folio */}
        <main className="lg:col-span-8 xl:col-span-8">
          {activeSpell ? (
            <article className="border border-[#DDD5C7] bg-[#FBF9F5] px-5 py-7 dark:border-[#2E2A24] dark:bg-[#161411] sm:px-10 sm:py-10">
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#DDD5C7] pb-6 dark:border-[#2E2A24]">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#8B261D] dark:text-[#D95F52]">
                    <span>{formatLevelLabel(activeSpell.level)}</span>
                    <span aria-hidden="true">·</span>
                    <span>{activeSpell.school}</span>
                    {activeSpell.ritual && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span>Ritual</span>
                      </>
                    )}
                    {activeSpell.concentration && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span>Concentration</span>
                      </>
                    )}
                  </div>
                  <h1 className="mt-2 font-display text-3xl font-semibold text-[#1E1B18] [text-wrap:balance] dark:text-[#EAE4D8] sm:text-4xl">
                    {activeSpell.name}
                  </h1>
                </div>

                <button
                  type="button"
                  onClick={() => onToggleBookmark('spell', activeSpell.id)}
                  className={`inline-flex items-center gap-1.5 rounded-md border px-3 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    isBookmarked('spell', activeSpell.id)
                      ? 'border-[#8B261D] bg-[#8B261D] text-[#F8F5EE] dark:border-[#D95F52] dark:bg-[#D95F52] dark:text-[#11100E]'
                      : 'border-[#CFC5B4] bg-[#F3EFE6] text-[#1E1B18] hover:border-[#8B261D]/60 dark:border-[#353029] dark:bg-[#1F1C18] dark:text-[#EAE4D8]'
                  }`}
                >
                  <Bookmark className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{isBookmarked('spell', activeSpell.id) ? 'Bookmarked' : 'Bookmark'}</span>
                </button>
              </div>

              {/* Structured Casting Properties */}
              <dl className="mt-6 grid grid-cols-1 gap-x-8 gap-y-3 border-b border-[#E5DEC9] pb-6 text-sm dark:border-[#2A2620] sm:grid-cols-2">
                <div>
                  <dt className="text-xs font-medium text-[#5E564D] dark:text-[#A89F91]">Casting Time</dt>
                  <dd className="mt-0.5 font-medium text-[#1E1B18] dark:text-[#EAE4D8]">{activeSpell.castingTime}</dd>
                </div>
                <div>
                  <dt className="text-xs font-medium text-[#5E564D] dark:text-[#A89F91]">Range</dt>
                  <dd className="mt-0.5 font-medium text-[#1E1B18] dark:text-[#EAE4D8]">{activeSpell.range}</dd>
                </div>
                <div>
                  <dt className="text-xs font-medium text-[#5E564D] dark:text-[#A89F91]">Components</dt>
                  <dd className="mt-0.5 font-medium text-[#1E1B18] dark:text-[#EAE4D8]">
                    {activeSpell.components}
                    {activeSpell.material ? (
                      <span className="font-normal text-[#5E564D] dark:text-[#A89F91]"> ({activeSpell.material})</span>
                    ) : null}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-medium text-[#5E564D] dark:text-[#A89F91]">Duration</dt>
                  <dd className="mt-0.5 font-medium text-[#1E1B18] dark:text-[#EAE4D8]">{activeSpell.duration}</dd>
                </div>
                <div className="sm:col-span-2">
                  <dt className="text-xs font-medium text-[#5E564D] dark:text-[#A89F91]">Spell Lists</dt>
                  <dd className="mt-0.5 text-[#1E1B18] dark:text-[#EAE4D8]">
                    {activeSpell.classes.join(' · ')}
                  </dd>
                </div>
              </dl>

              {/* Spell Description */}
              <div className={`mt-6 max-w-2xl space-y-4 book-prose text-[#29241F] dark:text-[#DFD8CA] ${proseSizeClass}`}>
                {activeSpell.description.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}

                {activeSpell.higherLevels && (
                  <div className="border-t border-[#E5DEC9] pt-4 dark:border-[#2A2620]">
                    <p>
                      <strong className="font-semibold text-[#8B261D] dark:text-[#D95F52]">
                        At Higher Levels:{' '}
                      </strong>
                      {activeSpell.higherLevels}
                    </p>
                  </div>
                )}
              </div>

              {/* Page-Turn Footer */}
              <div className="mt-10 flex items-center justify-between gap-4 border-t border-[#DDD5C7] pt-6 dark:border-[#2E2A24]">
                {prevSpell ? (
                  <button
                    type="button"
                    onClick={() => onSelectId(prevSpell.id)}
                    className="inline-flex items-center gap-2 text-left text-xs font-medium text-[#5E564D] transition-colors hover:text-[#8B261D] dark:text-[#A89F91] dark:hover:text-[#D95F52]"
                  >
                    <ChevronLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span className="truncate">{prevSpell.name}</span>
                  </button>
                ) : (
                  <span />
                )}

                {nextSpell ? (
                  <button
                    type="button"
                    onClick={() => onSelectId(nextSpell.id)}
                    className="inline-flex items-center gap-2 text-right text-xs font-medium text-[#5E564D] transition-colors hover:text-[#8B261D] dark:text-[#A89F91] dark:hover:text-[#D95F52]"
                  >
                    <span className="truncate">{nextSpell.name}</span>
                    <ChevronRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </button>
                ) : (
                  <span />
                )}
              </div>
            </article>
          ) : null}
        </main>
      </div>
    </div>
  );
}
