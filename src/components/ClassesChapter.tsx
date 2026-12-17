import { useMemo, useState } from 'react';
import { Bookmark, ChevronLeft, ChevronRight, Search, X } from 'lucide-react';
import { CLASSES_DATA } from '../data/classes';
import { ReadingScale } from '../types/compendium';

interface ClassesChapterProps {
  selectedId: string;
  onSelectId: (id: string) => void;
  readingScale: ReadingScale;
  isBookmarked: (kind: 'class', id: string) => boolean;
  onToggleBookmark: (kind: 'class', id: string) => void;
}

type RoleFilter = 'All' | 'Martial' | 'Spellcaster' | 'Hybrid';

export function ClassesChapter({
  selectedId,
  onSelectId,
  readingScale,
  isBookmarked,
  onToggleBookmark,
}: ClassesChapterProps) {
  const [query, setQuery] = useState('');
  const [roleFilter, setRoleFilter] = useState<RoleFilter>('All');

  const filteredClasses = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CLASSES_DATA.filter((cls) => {
      const isCaster = Boolean(cls.spellcastingAbility);
      const isHybrid = cls.id === 'class-paladin' || cls.id === 'class-ranger';
      if (roleFilter === 'Martial' && isCaster) return false;
      if (roleFilter === 'Spellcaster' && (!isCaster || isHybrid)) return false;
      if (roleFilter === 'Hybrid' && !isHybrid) return false;
      if (!q) return true;
      const blob = `${cls.name} ${cls.archetype} ${cls.primaryAbility} ${cls.summary} ${cls.features.map((f) => `${f.name} ${f.description}`).join(' ')} ${cls.subclasses.map((sc) => sc.name).join(' ')}`.toLowerCase();
      return blob.includes(q);
    });
  }, [query, roleFilter]);

  const activeClass = useMemo(
    () =>
      filteredClasses.find((c) => c.id === selectedId) ??
      CLASSES_DATA.find((c) => c.id === selectedId) ??
      filteredClasses[0],
    [filteredClasses, selectedId]
  );

  const activeIndex = activeClass ? filteredClasses.findIndex((c) => c.id === activeClass.id) : -1;
  const prevClass = activeIndex > 0 ? filteredClasses[activeIndex - 1] : null;
  const nextClass =
    activeIndex >= 0 && activeIndex < filteredClasses.length - 1 ? filteredClasses[activeIndex + 1] : null;

  const proseSizeClass =
    readingScale === 'compact'
      ? 'text-[14.5px] leading-[1.65]'
      : readingScale === 'large'
      ? 'text-[17.5px] leading-[1.8]'
      : 'text-[16px] leading-[1.72]';

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-6 sm:px-8 sm:py-8">
      {/* Filter Bar */}
      <div className="flex flex-col gap-3 border-b border-[#DDD5C7] pb-5 dark:border-[#2E2A24] lg:flex-row lg:items-center lg:justify-between">
        <div className="relative w-full lg:max-w-md">
          <Search
            className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#7A7167] dark:text-[#8C8376]"
            aria-hidden="true"
          />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter classes or features (e.g. rage, smite, ki, sneak attack)..."
            aria-label="Filter classes"
            className="w-full rounded-md border border-[#CFC5B4] bg-[#FBF9F5] py-2 pr-9 pl-9 text-sm text-[#1E1B18] placeholder-[#7A7167] focus:border-[#8B261D] focus:outline-none dark:border-[#353029] dark:bg-[#1A1815] dark:text-[#EAE4D8] dark:placeholder-[#8C8376] dark:focus:border-[#D95F52]"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear class search"
              className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded p-1 text-[#5E564D] hover:text-[#1E1B18] dark:text-[#A89F91] dark:hover:text-[#EAE4D8]"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter by class role">
          {(['All', 'Martial', 'Spellcaster', 'Hybrid'] as RoleFilter[]).map((role) => (
            <button
              key={role}
              type="button"
              onClick={() => setRoleFilter(role)}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                roleFilter === role
                  ? 'bg-[#1E1B18] text-[#F8F5EE] dark:bg-[#EAE4D8] dark:text-[#11100E]'
                  : 'bg-[#EFEAE0] text-[#5E564D] hover:bg-[#E5DEC9] hover:text-[#1E1B18] dark:bg-[#1B1916] dark:text-[#A89F91] dark:hover:bg-[#24201C] dark:hover:text-[#EAE4D8]'
              }`}
            >
              {role === 'All' ? 'All 12 Classes' : role}
            </button>
          ))}
        </div>
      </div>

      {/* Book Spread */}
      <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left Class Index */}
        <aside className="lg:col-span-4 xl:col-span-3">
          <div className="lg:sticky lg:top-20">
            <div className="mb-3 flex items-center justify-between text-xs text-[#5E564D] dark:text-[#A89F91]">
              <span>Adventurer Classes</span>
              <span className="font-data tabular-nums">
                {filteredClasses.length} of {CLASSES_DATA.length}
              </span>
            </div>

            {filteredClasses.length === 0 ? (
              <div className="border border-[#DDD5C7] bg-[#F3EFE6] p-6 text-center dark:border-[#2E2A24] dark:bg-[#171512]">
                <p className="text-sm text-[#1E1B18] dark:text-[#EAE4D8]">No matching classes.</p>
                <button
                  type="button"
                  onClick={() => {
                    setQuery('');
                    setRoleFilter('All');
                  }}
                  className="mt-3 text-xs font-medium text-[#8B261D] underline underline-offset-4 dark:text-[#D95F52]"
                >
                  Clear Filters
                </button>
              </div>
            ) : (
              <div className="divide-y divide-[#E5DEC9] border border-[#DDD5C7] bg-[#FBF9F5] dark:divide-[#26231E] dark:border-[#2E2A24] dark:bg-[#161411]">
                {filteredClasses.map((cls) => {
                  const active = activeClass?.id === cls.id;
                  return (
                    <button
                      key={cls.id}
                      type="button"
                      onClick={() => onSelectId(cls.id)}
                      className={`flex w-full items-start justify-between gap-3 px-3.5 py-2.5 text-left transition-colors ${
                        active
                          ? 'bg-[#EFEAE0] text-[#1E1B18] dark:bg-[#24201B] dark:text-[#EAE4D8]'
                          : 'text-[#4E473E] hover:bg-[#F3EFE6] dark:text-[#C4BCB0] dark:hover:bg-[#1C1915]'
                      }`}
                    >
                      <div className="min-w-0">
                        <p className={`text-sm font-semibold ${active ? 'text-[#1E1B18] dark:text-[#EAE4D8]' : ''}`}>
                          {cls.name}
                        </p>
                        <p className="mt-0.5 truncate text-[11px] text-[#5E564D] dark:text-[#A89F91]">
                          {cls.hitDie.split(' ')[0]} · {cls.primaryAbility}
                        </p>
                      </div>
                      {isBookmarked('class', cls.id) && (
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

        {/* Right Class Monograph */}
        <main className="lg:col-span-8 xl:col-span-9">
          {activeClass ? (
            <article className="border border-[#DDD5C7] bg-[#FBF9F5] px-5 py-7 dark:border-[#2E2A24] dark:bg-[#161411] sm:px-10 sm:py-10">
              {/* Header */}
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#DDD5C7] pb-6 dark:border-[#2E2A24]">
                <div>
                  <p className="text-xs font-medium text-[#8B261D] dark:text-[#D95F52]">
                    {activeClass.archetype}
                  </p>
                  <h1 className="mt-1.5 font-display text-3xl font-semibold text-[#1E1B18] [text-wrap:balance] dark:text-[#EAE4D8] sm:text-4xl">
                    {activeClass.name}
                  </h1>
                  <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#5E564D] dark:text-[#A89F91]">
                    {activeClass.summary}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onToggleBookmark('class', activeClass.id)}
                  className={`inline-flex items-center gap-1.5 rounded-md border px-3 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    isBookmarked('class', activeClass.id)
                      ? 'border-[#8B261D] bg-[#8B261D] text-[#F8F5EE] dark:border-[#D95F52] dark:bg-[#D95F52] dark:text-[#11100E]'
                      : 'border-[#CFC5B4] bg-[#F3EFE6] text-[#1E1B18] hover:border-[#8B261D]/60 dark:border-[#353029] dark:bg-[#1F1C18] dark:text-[#EAE4D8]'
                  }`}
                >
                  <Bookmark className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{isBookmarked('class', activeClass.id) ? 'Bookmarked' : 'Bookmark'}</span>
                </button>
              </div>

              {/* Proficiencies & Core Stats Grid */}
              <dl className="mt-6 grid grid-cols-1 gap-x-8 gap-y-4 border-b border-[#E5DEC9] pb-6 text-sm dark:border-[#2A2620] sm:grid-cols-2">
                <div>
                  <dt className="text-xs font-medium text-[#5E564D] dark:text-[#A89F91]">Hit Dice</dt>
                  <dd className="mt-0.5 font-data font-medium text-[#1E1B18] dark:text-[#EAE4D8]">
                    {activeClass.hitDie}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-medium text-[#5E564D] dark:text-[#A89F91]">Primary Ability & Saves</dt>
                  <dd className="mt-0.5 font-medium text-[#1E1B18] dark:text-[#EAE4D8]">
                    {activeClass.primaryAbility} · Saves: {activeClass.savingThrows.join(', ')}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-medium text-[#5E564D] dark:text-[#A89F91]">Armor & Weapons</dt>
                  <dd className="mt-0.5 text-[#29241F] dark:text-[#DFD8CA]">
                    {activeClass.armorProficiencies}; {activeClass.weaponProficiencies}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-medium text-[#5E564D] dark:text-[#A89F91]">Skills & Tools</dt>
                  <dd className="mt-0.5 text-[#29241F] dark:text-[#DFD8CA]">
                    {activeClass.skillChoices}. Tools: {activeClass.toolProficiencies}.
                  </dd>
                </div>
                <div className="sm:col-span-2">
                  <dt className="text-xs font-medium text-[#5E564D] dark:text-[#A89F91]">Starting Equipment</dt>
                  <dd className="mt-0.5 text-[#29241F] dark:text-[#DFD8CA]">
                    {activeClass.startingEquipment.join(' · ')}
                  </dd>
                </div>
              </dl>

              {/* Level 1-20 Progression Table */}
              <section className="mt-8">
                <h2 className="font-display text-2xl font-semibold text-[#1E1B18] dark:text-[#EAE4D8]">
                  Level 1–20 Advancement Table
                </h2>
                <div className="mt-3 overflow-x-auto border border-[#DDD5C7] dark:border-[#2E2A24]">
                  <table className="w-full border-collapse text-left text-sm">
                    <thead>
                      <tr className="border-b border-[#DDD5C7] bg-[#EFEAE0] dark:border-[#2E2A24] dark:bg-[#1B1916]">
                        {activeClass.tableHeaders.map((h) => (
                          <th
                            key={h}
                            className="px-3.5 py-2.5 text-xs font-semibold text-[#1E1B18] whitespace-nowrap dark:text-[#EAE4D8]"
                          >
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E5DEC9] font-data text-xs dark:divide-[#26231E]">
                      {activeClass.levelTable.map((row, idx) => (
                        <tr
                          key={idx}
                          className="hover:bg-[#F3EFE6]/70 dark:hover:bg-[#1D1A16]/70"
                        >
                          {row.map((cell, cIdx) => (
                            <td
                              key={cIdx}
                              className={`px-3.5 py-2 tabular-nums ${
                                cIdx === 0
                                  ? 'font-semibold text-[#8B261D] dark:text-[#D95F52]'
                                  : 'text-[#29241F] dark:text-[#DFD8CA]'
                              }`}
                            >
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              {/* Core Features */}
              <section className={`mt-9 max-w-3xl book-prose ${proseSizeClass}`}>
                <h2 className="font-display text-2xl font-semibold text-[#1E1B18] dark:text-[#EAE4D8]">
                  Core Class Features
                </h2>
                <div className="mt-4 space-y-5">
                  {activeClass.features.map((feat) => (
                    <div
                      key={feat.name}
                      className="border-b border-[#E5DEC9] pb-4 last:border-b-0 dark:border-[#2A2620]"
                    >
                      <div className="flex items-baseline gap-2">
                        <span className="font-data text-xs font-medium text-[#8B261D] dark:text-[#D95F52]">
                          Level {feat.level}
                        </span>
                        <h3 className="font-display text-xl font-semibold text-[#1E1B18] dark:text-[#EAE4D8]">
                          {feat.name}
                        </h3>
                      </div>
                      <p className="mt-1.5 text-[#29241F] dark:text-[#DFD8CA]">{feat.description}</p>
                    </div>
                  ))}
                </div>
              </section>

              {/* Subclass Overview */}
              <section className="mt-8 border-t border-[#DDD5C7] pt-7 dark:border-[#2E2A24]">
                <h2 className="font-display text-2xl font-semibold text-[#1E1B18] dark:text-[#EAE4D8]">
                  Featured Subclass
                </h2>
                <div className="mt-4 space-y-4">
                  {activeClass.subclasses.map((sub) => (
                    <div
                      key={sub.name}
                      className="border border-[#DDD5C7] bg-[#F3EFE6] p-5 dark:border-[#2E2A24] dark:bg-[#1B1916]"
                    >
                      <p className="text-xs font-medium text-[#8B261D] dark:text-[#D95F52]">
                        {sub.sourceLabel}
                      </p>
                      <h3 className="mt-1 font-display text-2xl font-semibold text-[#1E1B18] dark:text-[#EAE4D8]">
                        {sub.name}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#4E473E] dark:text-[#C4BCB0]">
                        {sub.summary}
                      </p>
                      <ul className="mt-3 grid grid-cols-1 gap-1.5 text-xs text-[#29241F] dark:text-[#DFD8CA] sm:grid-cols-2">
                        {sub.highlights.map((h) => (
                          <li key={h} className="font-data">
                            · {h}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </section>

              {/* Page-Turn Footer */}
              <div className="mt-10 flex items-center justify-between gap-4 border-t border-[#DDD5C7] pt-6 dark:border-[#2E2A24]">
                {prevClass ? (
                  <button
                    type="button"
                    onClick={() => onSelectId(prevClass.id)}
                    className="inline-flex items-center gap-2 text-left text-xs font-medium text-[#5E564D] transition-colors hover:text-[#8B261D] dark:text-[#A89F91] dark:hover:text-[#D95F52]"
                  >
                    <ChevronLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span className="truncate">{prevClass.name}</span>
                  </button>
                ) : (
                  <span />
                )}

                {nextClass ? (
                  <button
                    type="button"
                    onClick={() => onSelectId(nextClass.id)}
                    className="inline-flex items-center gap-2 text-right text-xs font-medium text-[#5E564D] transition-colors hover:text-[#8B261D] dark:text-[#A89F91] dark:hover:text-[#D95F52]"
                  >
                    <span className="truncate">{nextClass.name}</span>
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
