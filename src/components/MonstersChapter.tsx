import { useEffect, useMemo, useState } from 'react';
import { Bookmark, ChevronLeft, ChevronRight, Search, X } from 'lucide-react';
import { MONSTERS_DATA } from '../data/monsters';
import { CreatureSize, MonsterType, ReadingScale } from '../types/compendium';

interface MonstersChapterProps {
  selectedId: string;
  onSelectId: (id: string) => void;
  readingScale: ReadingScale;
  isBookmarked: (kind: 'monster', id: string) => boolean;
  onToggleBookmark: (kind: 'monster', id: string) => void;
}

type CrTier = 'all' | '0-1' | '2-4' | '5-10' | '11+';
type SortOption = 'cr-asc' | 'cr-desc' | 'name';

const MONSTER_TYPES: ('All' | MonsterType)[] = [
  'All',
  'Aberration',
  'Beast',
  'Celestial',
  'Construct',
  'Dragon',
  'Elemental',
  'Fey',
  'Fiend',
  'Giant',
  'Humanoid',
  'Monstrosity',
  'Ooze',
  'Plant',
  'Undead',
];

const SIZES: ('All' | CreatureSize)[] = ['All', 'Tiny', 'Small', 'Medium', 'Large', 'Huge', 'Gargantuan'];

function formatMod(score: number): string {
  const mod = Math.floor((score - 10) / 2);
  return mod >= 0 ? `+${mod}` : `${mod}`;
}

export function MonstersChapter({
  selectedId,
  onSelectId,
  readingScale,
  isBookmarked,
  onToggleBookmark,
}: MonstersChapterProps) {
  const [query, setQuery] = useState('');
  const [crTier, setCrTier] = useState<CrTier>('all');
  const [typeFilter, setTypeFilter] = useState<'All' | MonsterType>('All');
  const [sizeFilter, setSizeFilter] = useState<'All' | CreatureSize>('All');
  const [sortBy, setSortBy] = useState<SortOption>('cr-asc');

  const hasActiveFilters =
    query.trim() !== '' || crTier !== 'all' || typeFilter !== 'All' || sizeFilter !== 'All';

  const clearFilters = () => {
    setQuery('');
    setCrTier('all');
    setTypeFilter('All');
    setSizeFilter('All');
  };

  const filteredMonsters = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = MONSTERS_DATA.filter((m) => {
      if (typeFilter !== 'All' && m.type !== typeFilter) return false;
      if (sizeFilter !== 'All' && m.size !== sizeFilter) return false;
      if (crTier === '0-1' && m.crNumeric > 1) return false;
      if (crTier === '2-4' && (m.crNumeric < 2 || m.crNumeric > 4)) return false;
      if (crTier === '5-10' && (m.crNumeric < 5 || m.crNumeric > 10)) return false;
      if (crTier === '11+' && m.crNumeric < 11) return false;
      if (!q) return true;
      const blob = `${m.name} ${m.type} ${m.subtype || ''} ${m.size} cr ${m.cr} ${m.alignment} ${m.languages} ${(m.traits || []).map((t) => `${t.name} ${t.description}`).join(' ')} ${m.actions.map((a) => `${a.name} ${a.description}`).join(' ')}`.toLowerCase();
      return blob.includes(q);
    });

    return list.sort((a, b) => {
      if (sortBy === 'name') return a.name.localeCompare(b.name);
      if (sortBy === 'cr-desc') return b.crNumeric - a.crNumeric || a.name.localeCompare(b.name);
      return a.crNumeric - b.crNumeric || a.name.localeCompare(b.name);
    });
  }, [query, crTier, typeFilter, sizeFilter, sortBy]);

  useEffect(() => {
    if (filteredMonsters.length > 0 && !filteredMonsters.some((m) => m.id === selectedId)) {
      onSelectId(filteredMonsters[0].id);
    }
  }, [filteredMonsters, selectedId, onSelectId]);

  const activeMonster = useMemo(
    () =>
      filteredMonsters.find((m) => m.id === selectedId) ??
      MONSTERS_DATA.find((m) => m.id === selectedId) ??
      filteredMonsters[0],
    [filteredMonsters, selectedId]
  );

  const activeIndex = activeMonster ? filteredMonsters.findIndex((m) => m.id === activeMonster.id) : -1;
  const prevMonster = activeIndex > 0 ? filteredMonsters[activeIndex - 1] : null;
  const nextMonster =
    activeIndex >= 0 && activeIndex < filteredMonsters.length - 1 ? filteredMonsters[activeIndex + 1] : null;

  const proseSizeClass =
    readingScale === 'compact'
      ? 'text-[14px] leading-[1.6]'
      : readingScale === 'large'
      ? 'text-[16.5px] leading-[1.75]'
      : 'text-[15px] leading-[1.68]';

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-6 sm:px-8 sm:py-8">
      {/* Bestiary Filter Bar */}
      <div className="space-y-3 border-b border-[#DDD5C7] pb-5 dark:border-[#2E2A24]">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full lg:max-w-sm">
            <Search
              className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#7A7167] dark:text-[#8C8376]"
              aria-hidden="true"
            />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search monsters by name, trait, attack, or sense..."
              aria-label="Search monsters"
              className="w-full rounded-md border border-[#CFC5B4] bg-[#FBF9F5] py-2 pr-9 pl-9 text-sm text-[#1E1B18] placeholder-[#7A7167] focus:border-[#8B261D] focus:outline-none dark:border-[#353029] dark:bg-[#1A1815] dark:text-[#EAE4D8] dark:placeholder-[#8C8376] dark:focus:border-[#D95F52]"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear monster search"
                className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded p-1 text-[#5E564D] hover:text-[#1E1B18] dark:text-[#A89F91] dark:hover:text-[#EAE4D8]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <select
              aria-label="Filter by creature type"
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value as 'All' | MonsterType)}
              className="rounded-md border border-[#CFC5B4] bg-[#FBF9F5] px-3 py-2 text-xs font-medium text-[#1E1B18] focus:border-[#8B261D] focus:outline-none dark:border-[#353029] dark:bg-[#1A1815] dark:text-[#EAE4D8]"
            >
              {MONSTER_TYPES.map((t) => (
                <option key={t} value={t}>
                  {t === 'All' ? 'All Creature Types' : t}
                </option>
              ))}
            </select>

            <select
              aria-label="Filter by creature size"
              value={sizeFilter}
              onChange={(e) => setSizeFilter(e.target.value as 'All' | CreatureSize)}
              className="rounded-md border border-[#CFC5B4] bg-[#FBF9F5] px-3 py-2 text-xs font-medium text-[#1E1B18] focus:border-[#8B261D] focus:outline-none dark:border-[#353029] dark:bg-[#1A1815] dark:text-[#EAE4D8]"
            >
              {SIZES.map((s) => (
                <option key={s} value={s}>
                  {s === 'All' ? 'All Sizes' : s}
                </option>
              ))}
            </select>

            <select
              aria-label="Sort creatures"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="rounded-md border border-[#CFC5B4] bg-[#FBF9F5] px-3 py-2 text-xs font-medium text-[#1E1B18] focus:border-[#8B261D] focus:outline-none dark:border-[#353029] dark:bg-[#1A1815] dark:text-[#EAE4D8]"
            >
              <option value="cr-asc">Sort: CR Low to High</option>
              <option value="cr-desc">Sort: CR High to Low</option>
              <option value="name">Sort: A to Z</option>
            </select>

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

        {/* CR Tier Buttons */}
        <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter by Challenge Rating tier">
          {(
            [
              { id: 'all', label: 'All CR' },
              { id: '0-1', label: 'CR 0–1 (Tier 1 Skirmish)' },
              { id: '2-4', label: 'CR 2–4 (Local Threats)' },
              { id: '5-10', label: 'CR 5–10 (Realm Champions)' },
              { id: '11+', label: 'CR 11+ (Legendary & Apex)' },
            ] as { id: CrTier; label: string }[]
          ).map((tier) => (
            <button
              key={tier.id}
              type="button"
              onClick={() => setCrTier(tier.id)}
              className={`rounded px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                crTier === tier.id
                  ? 'bg-[#1E1B18] text-[#F8F5EE] dark:bg-[#EAE4D8] dark:text-[#11100E]'
                  : 'bg-[#EFEAE0] text-[#5E564D] hover:text-[#1E1B18] dark:bg-[#1B1916] dark:text-[#A89F91] dark:hover:text-[#EAE4D8]'
              }`}
            >
              {tier.label}
            </button>
          ))}
        </div>
      </div>

      {/* Bestiary Spread */}
      <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left Creature List */}
        <aside className="lg:col-span-4 xl:col-span-4">
          <div className="lg:sticky lg:top-20">
            <div className="mb-3 flex items-center justify-between text-xs text-[#5E564D] dark:text-[#A89F91]">
              <span>Bestiary Index</span>
              <span className="font-data tabular-nums">
                {filteredMonsters.length} of {MONSTERS_DATA.length} creatures
              </span>
            </div>

            {filteredMonsters.length === 0 ? (
              <div className="border border-[#DDD5C7] bg-[#F3EFE6] p-6 text-center dark:border-[#2E2A24] dark:bg-[#171512]">
                <p className="text-sm text-[#1E1B18] dark:text-[#EAE4D8]">No creatures match those filters.</p>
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
                {filteredMonsters.map((monster) => {
                  const active = activeMonster?.id === monster.id;
                  return (
                    <button
                      key={monster.id}
                      type="button"
                      onClick={() => onSelectId(monster.id)}
                      className={`flex w-full items-start justify-between gap-3 px-3.5 py-2.5 text-left transition-colors ${
                        active
                          ? 'bg-[#EFEAE0] text-[#1E1B18] dark:bg-[#24201B] dark:text-[#EAE4D8]'
                          : 'text-[#4E473E] hover:bg-[#F3EFE6] dark:text-[#C4BCB0] dark:hover:bg-[#1C1915]'
                      }`}
                    >
                      <div className="min-w-0">
                        <p className={`text-sm font-semibold ${active ? 'text-[#1E1B18] dark:text-[#EAE4D8]' : ''}`}>
                          {monster.name}
                        </p>
                        <div className="mt-0.5 flex flex-wrap items-center gap-1.5 text-[11px] text-[#5E564D] dark:text-[#A89F91]">
                          <span className="font-data text-[#8B261D] dark:text-[#D95F52] tabular-nums">
                            CR {monster.cr}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{monster.size} {monster.type}</span>
                        </div>
                      </div>
                      {isBookmarked('monster', monster.id) && (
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

        {/* Right Monster Stat Block Folio */}
        <main className="lg:col-span-8 xl:col-span-8">
          {activeMonster ? (
            <article className="border border-[#DDD5C7] bg-[#FBF9F5] px-5 py-7 dark:border-[#2E2A24] dark:bg-[#161411] sm:px-10 sm:py-10">
              {/* Header */}
              <div className="flex flex-wrap items-start justify-between gap-4 border-b-2 border-[#8B261D] pb-5 dark:border-[#D95F52]">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#5E564D] dark:text-[#A89F91]">
                    <span>
                      {activeMonster.size} {activeMonster.type}
                      {activeMonster.subtype ? ` (${activeMonster.subtype})` : ''}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{activeMonster.alignment}</span>
                  </div>
                  <h1 className="mt-1.5 font-display text-3xl font-semibold text-[#1E1B18] [text-wrap:balance] dark:text-[#EAE4D8] sm:text-4xl">
                    {activeMonster.name}
                  </h1>
                </div>

                <button
                  type="button"
                  onClick={() => onToggleBookmark('monster', activeMonster.id)}
                  className={`inline-flex items-center gap-1.5 rounded-md border px-3 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    isBookmarked('monster', activeMonster.id)
                      ? 'border-[#8B261D] bg-[#8B261D] text-[#F8F5EE] dark:border-[#D95F52] dark:bg-[#D95F52] dark:text-[#11100E]'
                      : 'border-[#CFC5B4] bg-[#F3EFE6] text-[#1E1B18] hover:border-[#8B261D]/60 dark:border-[#353029] dark:bg-[#1F1C18] dark:text-[#EAE4D8]'
                  }`}
                >
                  <Bookmark className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{isBookmarked('monster', activeMonster.id) ? 'Bookmarked' : 'Bookmark'}</span>
                </button>
              </div>

              {/* Combat Vitals */}
              <dl className="grid grid-cols-1 gap-2 border-b border-[#8B261D]/40 py-4 text-sm dark:border-[#D95F52]/40 sm:grid-cols-3">
                <div>
                  <dt className="text-xs font-medium text-[#8B261D] dark:text-[#D95F52]">Armor Class</dt>
                  <dd className="mt-0.5 font-data text-sm font-medium text-[#1E1B18] dark:text-[#EAE4D8]">
                    {activeMonster.armorClass}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-medium text-[#8B261D] dark:text-[#D95F52]">Hit Points</dt>
                  <dd className="mt-0.5 font-data text-sm font-medium text-[#1E1B18] dark:text-[#EAE4D8]">
                    {activeMonster.hitPoints}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-medium text-[#8B261D] dark:text-[#D95F52]">Speed</dt>
                  <dd className="mt-0.5 font-data text-sm font-medium text-[#1E1B18] dark:text-[#EAE4D8]">
                    {activeMonster.speed}
                  </dd>
                </div>
              </dl>

              {/* Six Ability Scores */}
              <div className="grid grid-cols-3 gap-2 border-b border-[#8B261D]/40 py-4 text-center dark:border-[#D95F52]/40 sm:grid-cols-6">
                {(
                  [
                    ['STR', activeMonster.abilities.str],
                    ['DEX', activeMonster.abilities.dex],
                    ['CON', activeMonster.abilities.con],
                    ['INT', activeMonster.abilities.int],
                    ['WIS', activeMonster.abilities.wis],
                    ['CHA', activeMonster.abilities.cha],
                  ] as const
                ).map(([label, score]) => (
                  <div
                    key={label}
                    className="border border-[#E5DEC9] bg-[#F3EFE6] px-2 py-2 dark:border-[#2A2620] dark:bg-[#1B1916]"
                  >
                    <div className="font-data text-[11px] font-semibold text-[#8B261D] dark:text-[#D95F52]">
                      {label}
                    </div>
                    <div className="mt-0.5 font-data text-sm font-semibold text-[#1E1B18] tabular-nums dark:text-[#EAE4D8]">
                      {score} ({formatMod(score)})
                    </div>
                  </div>
                ))}
              </div>

              {/* Defenses, Senses, CR */}
              <dl className="space-y-1.5 border-b border-[#8B261D]/40 py-4 text-sm dark:border-[#D95F52]/40">
                {activeMonster.savingThrows && (
                  <div className="flex flex-wrap gap-x-2">
                    <dt className="font-semibold text-[#1E1B18] dark:text-[#EAE4D8]">Saving Throws</dt>
                    <dd className="font-data text-[#4E473E] dark:text-[#C4BCB0]">{activeMonster.savingThrows}</dd>
                  </div>
                )}
                {activeMonster.skills && (
                  <div className="flex flex-wrap gap-x-2">
                    <dt className="font-semibold text-[#1E1B18] dark:text-[#EAE4D8]">Skills</dt>
                    <dd className="font-data text-[#4E473E] dark:text-[#C4BCB0]">{activeMonster.skills}</dd>
                  </div>
                )}
                {activeMonster.damageVulnerabilities && (
                  <div className="flex flex-wrap gap-x-2">
                    <dt className="font-semibold text-[#1E1B18] dark:text-[#EAE4D8]">Damage Vulnerabilities</dt>
                    <dd className="text-[#4E473E] dark:text-[#C4BCB0]">{activeMonster.damageVulnerabilities}</dd>
                  </div>
                )}
                {activeMonster.damageResistances && (
                  <div className="flex flex-wrap gap-x-2">
                    <dt className="font-semibold text-[#1E1B18] dark:text-[#EAE4D8]">Damage Resistances</dt>
                    <dd className="text-[#4E473E] dark:text-[#C4BCB0]">{activeMonster.damageResistances}</dd>
                  </div>
                )}
                {activeMonster.damageImmunities && (
                  <div className="flex flex-wrap gap-x-2">
                    <dt className="font-semibold text-[#1E1B18] dark:text-[#EAE4D8]">Damage Immunities</dt>
                    <dd className="text-[#4E473E] dark:text-[#C4BCB0]">{activeMonster.damageImmunities}</dd>
                  </div>
                )}
                {activeMonster.conditionImmunities && (
                  <div className="flex flex-wrap gap-x-2">
                    <dt className="font-semibold text-[#1E1B18] dark:text-[#EAE4D8]">Condition Immunities</dt>
                    <dd className="text-[#4E473E] dark:text-[#C4BCB0]">{activeMonster.conditionImmunities}</dd>
                  </div>
                )}
                <div className="flex flex-wrap gap-x-2">
                  <dt className="font-semibold text-[#1E1B18] dark:text-[#EAE4D8]">Senses</dt>
                  <dd className="text-[#4E473E] dark:text-[#C4BCB0]">{activeMonster.senses}</dd>
                </div>
                <div className="flex flex-wrap gap-x-2">
                  <dt className="font-semibold text-[#1E1B18] dark:text-[#EAE4D8]">Languages</dt>
                  <dd className="text-[#4E473E] dark:text-[#C4BCB0]">{activeMonster.languages}</dd>
                </div>
                <div className="flex flex-wrap gap-x-2">
                  <dt className="font-semibold text-[#1E1B18] dark:text-[#EAE4D8]">Challenge</dt>
                  <dd className="font-data font-medium text-[#8B261D] tabular-nums dark:text-[#D95F52]">
                    {activeMonster.cr} ({activeMonster.xp.toLocaleString()} XP)
                  </dd>
                </div>
              </dl>

              {/* Traits, Actions, Reactions, Legendary */}
              <div className={`mt-6 space-y-7 book-prose text-[#29241F] dark:text-[#DFD8CA] ${proseSizeClass}`}>
                {activeMonster.traits && activeMonster.traits.length > 0 && (
                  <section className="space-y-3">
                    {activeMonster.traits.map((trait) => (
                      <p key={trait.name}>
                        <strong className="font-semibold italic text-[#1E1B18] dark:text-[#EAE4D8]">
                          {trait.name}.{' '}
                        </strong>
                        {trait.description}
                      </p>
                    ))}
                  </section>
                )}

                <section>
                  <h2 className="border-b border-[#DDD5C7] pb-1.5 font-display text-2xl font-semibold text-[#8B261D] dark:border-[#2E2A24] dark:text-[#D95F52]">
                    Actions
                  </h2>
                  <div className="mt-3 space-y-3">
                    {activeMonster.actions.map((action) => (
                      <p key={action.name}>
                        <strong className="font-semibold italic text-[#1E1B18] dark:text-[#EAE4D8]">
                          {action.name}.{' '}
                        </strong>
                        {action.description}
                      </p>
                    ))}
                  </div>
                </section>

                {activeMonster.reactions && activeMonster.reactions.length > 0 && (
                  <section>
                    <h2 className="border-b border-[#DDD5C7] pb-1.5 font-display text-2xl font-semibold text-[#8B261D] dark:border-[#2E2A24] dark:text-[#D95F52]">
                      Reactions
                    </h2>
                    <div className="mt-3 space-y-3">
                      {activeMonster.reactions.map((reaction) => (
                        <p key={reaction.name}>
                          <strong className="font-semibold italic text-[#1E1B18] dark:text-[#EAE4D8]">
                            {reaction.name}.{' '}
                          </strong>
                          {reaction.description}
                        </p>
                      ))}
                    </div>
                  </section>
                )}

                {activeMonster.legendaryActions && (
                  <section>
                    <h2 className="border-b border-[#DDD5C7] pb-1.5 font-display text-2xl font-semibold text-[#8B261D] dark:border-[#2E2A24] dark:text-[#D95F52]">
                      Legendary Actions
                    </h2>
                    <p className="mt-3 text-sm text-[#5E564D] dark:text-[#A89F91]">
                      {activeMonster.legendaryActions.intro}
                    </p>
                    <div className="mt-3 space-y-3">
                      {activeMonster.legendaryActions.options.map((opt) => (
                        <p key={opt.name}>
                          <strong className="font-semibold italic text-[#1E1B18] dark:text-[#EAE4D8]">
                            {opt.name}.{' '}
                          </strong>
                          {opt.description}
                        </p>
                      ))}
                    </div>
                  </section>
                )}

                {activeMonster.lore && (
                  <section className="border-t border-[#E5DEC9] pt-4 text-sm italic text-[#5E564D] dark:border-[#2A2620] dark:text-[#A89F91]">
                    <p>{activeMonster.lore}</p>
                  </section>
                )}
              </div>

              {/* Page-Turn Footer */}
              <div className="mt-10 flex items-center justify-between gap-4 border-t border-[#DDD5C7] pt-6 dark:border-[#2E2A24]">
                {prevMonster ? (
                  <button
                    type="button"
                    onClick={() => onSelectId(prevMonster.id)}
                    className="inline-flex items-center gap-2 text-left text-xs font-medium text-[#5E564D] transition-colors hover:text-[#8B261D] dark:text-[#A89F91] dark:hover:text-[#D95F52]"
                  >
                    <ChevronLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span className="truncate">{prevMonster.name}</span>
                  </button>
                ) : (
                  <span />
                )}

                {nextMonster ? (
                  <button
                    type="button"
                    onClick={() => onSelectId(nextMonster.id)}
                    className="inline-flex items-center gap-2 text-right text-xs font-medium text-[#5E564D] transition-colors hover:text-[#8B261D] dark:text-[#A89F91] dark:hover:text-[#D95F52]"
                  >
                    <span className="truncate">{nextMonster.name}</span>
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
