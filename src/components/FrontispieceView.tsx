import { ArrowRight, BookOpen, Compass, Search, Shield, Sparkles, Swords } from 'lucide-react';
import { ChapterId } from '../types/compendium';
import { RULES_DATA } from '../data/rules';
import { SPELLS_DATA } from '../data/spells';
import { MONSTERS_DATA } from '../data/monsters';
import { CLASSES_DATA } from '../data/classes';

interface FrontispieceViewProps {
  onSelectChapter: (chapter: ChapterId) => void;
  onJumpToEntry: (chapter: ChapterId, entryId: string) => void;
  onOpenSearch: () => void;
}

export function FrontispieceView({
  onSelectChapter,
  onJumpToEntry,
  onOpenSearch,
}: FrontispieceViewProps) {
  const quickConditions = RULES_DATA.filter((r) => r.category === 'Conditions');

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-8 sm:px-8 sm:py-12">
      {/* Frontispiece Two-Column Opening Spread */}
      <section className="grid grid-cols-1 items-stretch gap-8 border-b border-[#DDD5C7] pb-12 dark:border-[#2E2A24] lg:grid-cols-12 lg:gap-12">
        <div className="flex flex-col justify-between lg:col-span-7">
          <div>
            <p className="text-xs font-medium tracking-widest text-[#8B261D] dark:text-[#D95F52]">
              Fifth Edition Tabletop Reference Compendium
            </p>
            <h1 className="mt-3 font-display text-4xl font-semibold leading-[1.08] tracking-tight text-[#1E1B18] [text-wrap:balance] dark:text-[#EAE4D8] sm:text-5xl lg:text-[3.5rem]">
              The Complete Book of Rules, Magic, Monsters & Classes
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#4E473E] book-prose dark:text-[#C4BCB0]">
              Built for rapid lookup at the table and comfortable late-night campaign reading. Browse
              full mechanical rules, all fifteen conditions, spell descriptions from cantrips to
              ninth-level arcana, full monster stat blocks, and complete twenty-level class
              progressions.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onSelectChapter('rules')}
              className="inline-flex items-center gap-2 rounded-md bg-[#8B261D] px-5 py-2.5 text-sm font-medium text-[#F8F5EE] transition-colors hover:bg-[#721E16] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B261D] dark:bg-[#D95F52] dark:text-[#11100E] dark:hover:bg-[#E37266] whitespace-nowrap shrink-0"
            >
              <span>Read Core Rules</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={onOpenSearch}
              className="inline-flex items-center gap-2 rounded-md border border-[#CFC5B4] bg-[#EFEAE0] px-5 py-2.5 text-sm font-medium text-[#1E1B18] transition-colors hover:border-[#8B261D]/50 hover:bg-[#E5DEC9] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B261D] dark:border-[#353029] dark:bg-[#1B1916] dark:text-[#EAE4D8] dark:hover:border-[#D95F52]/50 dark:hover:bg-[#24201C] whitespace-nowrap shrink-0"
            >
              <Search className="h-4 w-4 text-[#8B261D] dark:text-[#D95F52]" aria-hidden="true" />
              <span>Instant Index Search</span>
            </button>
          </div>
        </div>

        {/* Archival Typographic & Geometric Frontispiece Plate (Pure Vector & Data) */}
        <div className="flex flex-col justify-between border border-[#D8CEBC] bg-[#FBF9F5] p-6 dark:border-[#2E2A24] dark:bg-[#161411] lg:col-span-5">
          <div className="flex items-center justify-between border-b border-[#E5DEC9] pb-3 text-xs text-[#5E564D] dark:border-[#26231E] dark:text-[#A89F91]">
            <span className="font-data">FOLIO I · EDITION SRD 5.1</span>
            <span className="font-data text-[#8B261D] dark:text-[#D95F52]">TABLETOP READY</span>
          </div>

          <div className="my-5 flex items-center justify-center">
            <svg
              viewBox="0 0 260 150"
              aria-hidden="true"
              className="h-36 w-full max-w-[260px] text-[#1E1B18] dark:text-[#EAE4D8]"
            >
              {/* Astrolabe & Icosahedron Geometric Line Engraving */}
              <circle
                cx="130"
                cy="75"
                r="62"
                fill="none"
                stroke="currentColor"
                strokeOpacity="0.22"
                strokeWidth="1"
              />
              <circle
                cx="130"
                cy="75"
                r="52"
                fill="none"
                stroke="currentColor"
                strokeOpacity="0.16"
                strokeDasharray="3 3"
                strokeWidth="1"
              />
              <line x1="40" y1="75" x2="220" y2="75" stroke="currentColor" strokeOpacity="0.16" strokeWidth="1" />
              <line x1="130" y1="6" x2="130" y2="144" stroke="currentColor" strokeOpacity="0.16" strokeWidth="1" />

              {/* Outer d20 hexagon */}
              <polygon
                points="130,22 176,48 176,102 130,128 84,102 84,48"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.4"
              />
              {/* Inner equilateral triangle */}
              <polygon
                points="130,36 164,95 96,95"
                fill="none"
                className="stroke-[#8B261D] dark:stroke-[#D95F52]"
                strokeWidth="1.4"
              />
              {/* Facet lines */}
              <line x1="130" y1="22" x2="130" y2="36" stroke="currentColor" strokeWidth="1.1" />
              <line x1="176" y1="48" x2="130" y2="36" stroke="currentColor" strokeWidth="1.1" />
              <line x1="84" y1="48" x2="130" y2="36" stroke="currentColor" strokeWidth="1.1" />
              <line x1="176" y1="48" x2="164" y2="95" stroke="currentColor" strokeWidth="1.1" />
              <line x1="84" y1="48" x2="96" y2="95" stroke="currentColor" strokeWidth="1.1" />
              <line x1="176" y1="102" x2="164" y2="95" stroke="currentColor" strokeWidth="1.1" />
              <line x1="84" y1="102" x2="96" y2="95" stroke="currentColor" strokeWidth="1.1" />
              <line x1="130" y1="128" x2="164" y2="95" stroke="currentColor" strokeWidth="1.1" />
              <line x1="130" y1="128" x2="96" y2="95" stroke="currentColor" strokeWidth="1.1" />
              <text
                x="130"
                y="81"
                textAnchor="middle"
                className="fill-[#8B261D] font-data text-[15px] font-semibold dark:fill-[#D95F52]"
              >
                20
              </text>
            </svg>
          </div>

          <div className="grid grid-cols-3 gap-3 border-t border-[#E5DEC9] pt-3.5 text-center font-data text-xs dark:border-[#26231E]">
            <div>
              <div className="text-[11px] text-[#5E564D] dark:text-[#A89F91]">Prof. Lv 1–4</div>
              <div className="mt-0.5 font-semibold text-[#1E1B18] tabular-nums dark:text-[#EAE4D8]">+2</div>
            </div>
            <div>
              <div className="text-[11px] text-[#5E564D] dark:text-[#A89F91]">Prof. Lv 9–12</div>
              <div className="mt-0.5 font-semibold text-[#1E1B18] tabular-nums dark:text-[#EAE4D8]">+4</div>
            </div>
            <div>
              <div className="text-[11px] text-[#5E564D] dark:text-[#A89F91]">Prof. Lv 17–20</div>
              <div className="mt-0.5 font-semibold text-[#1E1B18] tabular-nums dark:text-[#EAE4D8]">+6</div>
            </div>
          </div>
        </div>
      </section>

      {/* Four-Volume Table of Contents */}
      <section className="border-b border-[#DDD5C7] py-12 dark:border-[#2E2A24]">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-medium tracking-wider text-[#5E564D] dark:text-[#A89F91]">
              Table of Contents
            </p>
            <h2 className="mt-1 font-display text-3xl font-semibold text-[#1E1B18] dark:text-[#EAE4D8]">
              Four Reference Chapters
            </h2>
          </div>
          <p className="text-xs text-[#5E564D] dark:text-[#A89F91]">
            <span className="font-data tabular-nums">
              {RULES_DATA.length + SPELLS_DATA.length + MONSTERS_DATA.length + CLASSES_DATA.length}
            </span>{' '}
            indexed entries across the book
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {/* Chapter I: Rules */}
          <button
            type="button"
            onClick={() => onSelectChapter('rules')}
            className="group flex flex-col border border-[#DDD5C7] bg-[#F3EFE6] p-5 text-left transition-colors hover:border-[#8B261D]/60 hover:bg-[#EFEAE0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B261D] dark:border-[#2E2A24] dark:bg-[#171512] dark:hover:border-[#D95F52]/60 dark:hover:bg-[#1E1B17]"
          >
            <div className="flex aspect-[4/3] w-full flex-col justify-between border border-[#D8CEBC] bg-[#F8F5EE] p-4 dark:border-[#2E2A24] dark:bg-[#11100E]">
              <div className="flex items-center justify-between text-xs text-[#5E564D] dark:text-[#A89F91]">
                <span className="font-data">CHAPTER I</span>
                <Compass className="h-4 w-4 text-[#8B261D] dark:text-[#D95F52]" aria-hidden="true" />
              </div>
              <div className="space-y-1.5 font-data text-[11px] text-[#4E473E] dark:text-[#B8B0A4]">
                <div className="flex justify-between border-b border-[#E5DEC9] pb-1 dark:border-[#26231E]">
                  <span>DC Easy / Med</span>
                  <span className="tabular-nums">10 / 15</span>
                </div>
                <div className="flex justify-between border-b border-[#E5DEC9] pb-1 dark:border-[#26231E]">
                  <span>Half / 3-Qtr Cover</span>
                  <span className="tabular-nums">+2 / +5 AC</span>
                </div>
                <div className="flex justify-between">
                  <span>Conditions</span>
                  <span className="tabular-nums">15 Rules</span>
                </div>
              </div>
            </div>
            <div className="mt-4 flex items-center justify-between gap-2">
              <span className="font-display text-2xl font-semibold text-[#1E1B18] group-hover:text-[#8B261D] dark:text-[#EAE4D8] dark:group-hover:text-[#D95F52]">
                Core Rules
              </span>
              <span className="font-data text-xs text-[#5E564D] dark:text-[#A89F91] tabular-nums">
                {RULES_DATA.length}
              </span>
            </div>
            <p className="mt-1.5 text-sm leading-relaxed text-[#5E564D] dark:text-[#A89F91]">
              Ability checks, combat actions, death saves, spellcasting geometry, resting, and all 15 conditions.
            </p>
          </button>

          {/* Chapter II: Spells */}
          <button
            type="button"
            onClick={() => onSelectChapter('spells')}
            className="group flex flex-col border border-[#DDD5C7] bg-[#F3EFE6] p-5 text-left transition-colors hover:border-[#8B261D]/60 hover:bg-[#EFEAE0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B261D] dark:border-[#2E2A24] dark:bg-[#171512] dark:hover:border-[#D95F52]/60 dark:hover:bg-[#1E1B17]"
          >
            <div className="flex aspect-[4/3] w-full flex-col justify-between border border-[#D8CEBC] bg-[#F8F5EE] p-4 dark:border-[#2E2A24] dark:bg-[#11100E]">
              <div className="flex items-center justify-between text-xs text-[#5E564D] dark:text-[#A89F91]">
                <span className="font-data">CHAPTER II</span>
                <Sparkles className="h-4 w-4 text-[#8B261D] dark:text-[#D95F52]" aria-hidden="true" />
              </div>
              <div className="space-y-1.5 font-data text-[11px] text-[#4E473E] dark:text-[#B8B0A4]">
                <div className="flex justify-between border-b border-[#E5DEC9] pb-1 dark:border-[#26231E]">
                  <span>Schools of Magic</span>
                  <span className="tabular-nums">8 Schools</span>
                </div>
                <div className="flex justify-between border-b border-[#E5DEC9] pb-1 dark:border-[#26231E]">
                  <span>Spell Tiers</span>
                  <span className="tabular-nums">0 – 9th Lvl</span>
                </div>
                <div className="flex justify-between">
                  <span>Spell Lists</span>
                  <span className="tabular-nums">8 Classes</span>
                </div>
              </div>
            </div>
            <div className="mt-4 flex items-center justify-between gap-2">
              <span className="font-display text-2xl font-semibold text-[#1E1B18] group-hover:text-[#8B261D] dark:text-[#EAE4D8] dark:group-hover:text-[#D95F52]">
                Spell Grimoire
              </span>
              <span className="font-data text-xs text-[#5E564D] dark:text-[#A89F91] tabular-nums">
                {SPELLS_DATA.length}
              </span>
            </div>
            <p className="mt-1.5 text-sm leading-relaxed text-[#5E564D] dark:text-[#A89F91]">
              Filterable spells from cantrips to 9th level by school, class, ritual, and concentration.
            </p>
          </button>

          {/* Chapter III: Monsters */}
          <button
            type="button"
            onClick={() => onSelectChapter('monsters')}
            className="group flex flex-col border border-[#DDD5C7] bg-[#F3EFE6] p-5 text-left transition-colors hover:border-[#8B261D]/60 hover:bg-[#EFEAE0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B261D] dark:border-[#2E2A24] dark:bg-[#171512] dark:hover:border-[#D95F52]/60 dark:hover:bg-[#1E1B17]"
          >
            <div className="flex aspect-[4/3] w-full flex-col justify-between border border-[#D8CEBC] bg-[#F8F5EE] p-4 dark:border-[#2E2A24] dark:bg-[#11100E]">
              <div className="flex items-center justify-between text-xs text-[#5E564D] dark:text-[#A89F91]">
                <span className="font-data">CHAPTER III</span>
                <Swords className="h-4 w-4 text-[#8B261D] dark:text-[#D95F52]" aria-hidden="true" />
              </div>
              <div className="space-y-1.5 font-data text-[11px] text-[#4E473E] dark:text-[#B8B0A4]">
                <div className="flex justify-between border-b border-[#E5DEC9] pb-1 dark:border-[#26231E]">
                  <span>Challenge Span</span>
                  <span className="tabular-nums">CR 1/8 – 30</span>
                </div>
                <div className="flex justify-between border-b border-[#E5DEC9] pb-1 dark:border-[#26231E]">
                  <span>Creature Types</span>
                  <span className="tabular-nums">14 Types</span>
                </div>
                <div className="flex justify-between">
                  <span>Stat Blocks</span>
                  <span className="tabular-nums">Full Actions</span>
                </div>
              </div>
            </div>
            <div className="mt-4 flex items-center justify-between gap-2">
              <span className="font-display text-2xl font-semibold text-[#1E1B18] group-hover:text-[#8B261D] dark:text-[#EAE4D8] dark:group-hover:text-[#D95F52]">
                Monster Bestiary
              </span>
              <span className="font-data text-xs text-[#5E564D] dark:text-[#A89F91] tabular-nums">
                {MONSTERS_DATA.length}
              </span>
            </div>
            <p className="mt-1.5 text-sm leading-relaxed text-[#5E564D] dark:text-[#A89F91]">
              Complete stat blocks from CR 1/8 goblins to CR 30 titans, sorted by challenge rating and type.
            </p>
          </button>

          {/* Chapter IV: Classes */}
          <button
            type="button"
            onClick={() => onSelectChapter('classes')}
            className="group flex flex-col border border-[#DDD5C7] bg-[#F3EFE6] p-5 text-left transition-colors hover:border-[#8B261D]/60 hover:bg-[#EFEAE0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B261D] dark:border-[#2E2A24] dark:bg-[#171512] dark:hover:border-[#D95F52]/60 dark:hover:bg-[#1E1B17]"
          >
            <div className="flex aspect-[4/3] w-full flex-col justify-between border border-[#D8CEBC] bg-[#F8F5EE] p-4 dark:border-[#2E2A24] dark:bg-[#11100E]">
              <div className="flex items-center justify-between text-xs text-[#5E564D] dark:text-[#A89F91]">
                <span className="font-data">CHAPTER IV</span>
                <Shield className="h-4 w-4 text-[#8B261D] dark:text-[#D95F52]" aria-hidden="true" />
              </div>
              <div className="space-y-1.5 font-data text-[11px] text-[#4E473E] dark:text-[#B8B0A4]">
                <div className="flex justify-between border-b border-[#E5DEC9] pb-1 dark:border-[#26231E]">
                  <span>Core Classes</span>
                  <span className="tabular-nums">All 12</span>
                </div>
                <div className="flex justify-between border-b border-[#E5DEC9] pb-1 dark:border-[#26231E]">
                  <span>Advancement</span>
                  <span className="tabular-nums">Levels 1 – 20</span>
                </div>
                <div className="flex justify-between">
                  <span>Hit Dice Range</span>
                  <span className="tabular-nums">d6 – d12</span>
                </div>
              </div>
            </div>
            <div className="mt-4 flex items-center justify-between gap-2">
              <span className="font-display text-2xl font-semibold text-[#1E1B18] group-hover:text-[#8B261D] dark:text-[#EAE4D8] dark:group-hover:text-[#D95F52]">
                Adventurer Classes
              </span>
              <span className="font-data text-xs text-[#5E564D] dark:text-[#A89F91] tabular-nums">
                {CLASSES_DATA.length}
              </span>
            </div>
            <p className="mt-1.5 text-sm leading-relaxed text-[#5E564D] dark:text-[#A89F91]">
              All twelve core classes with proficiencies, full 1–20 advancement tables, and subclass highlights.
            </p>
          </button>
        </div>
      </section>

      {/* At-the-Table Quick Reference Strip */}
      <section className="py-12">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-medium tracking-wider text-[#5E564D] dark:text-[#A89F91]">
              DM Screen Appendix
            </p>
            <h2 className="mt-1 font-display text-3xl font-semibold text-[#1E1B18] dark:text-[#EAE4D8]">
              Instant Campaign Reference
            </h2>
          </div>
          <span className="text-xs text-[#5E564D] dark:text-[#A89F91]">
            Click any condition below to open its full rule entry
          </span>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {/* Combat Actions Quick Card */}
          <div className="border-t border-b border-[#DDD5C7] py-5 dark:border-[#2E2A24]">
            <div className="flex items-center gap-2 text-xs font-medium text-[#8B261D] dark:text-[#D95F52]">
              <Swords className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Standard Combat Actions</span>
            </div>
            <dl className="mt-4 space-y-2.5 text-sm">
              <div className="flex justify-between gap-4">
                <dt className="font-semibold text-[#1E1B18] dark:text-[#EAE4D8]">Dodge</dt>
                <dd className="text-right text-[#5E564D] dark:text-[#A89F91]">Attackers have disadv.; adv. on DEX saves</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="font-semibold text-[#1E1B18] dark:text-[#EAE4D8]">Disengage</dt>
                <dd className="text-right text-[#5E564D] dark:text-[#A89F91]">Movement provokes no opportunity attacks</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="font-semibold text-[#1E1B18] dark:text-[#EAE4D8]">Grapple / Shove</dt>
                <dd className="text-right text-[#5E564D] dark:text-[#A89F91]">Replaces 1 attack; Athletics vs Athletics/Acro</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="font-semibold text-[#1E1B18] dark:text-[#EAE4D8]">Concentration</dt>
                <dd className="text-right font-data text-xs text-[#5E564D] dark:text-[#A89F91]">CON save DC 10 or ½ damage</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="font-semibold text-[#1E1B18] dark:text-[#EAE4D8]">Death Saves</dt>
                <dd className="text-right font-data text-xs text-[#5E564D] dark:text-[#A89F91]">10+ pass · 1 = 2 fails · 20 = 1 HP</dd>
              </div>
            </dl>
          </div>

          {/* Difficulty & Cover Quick Card */}
          <div className="border-t border-b border-[#DDD5C7] py-5 dark:border-[#2E2A24]">
            <div className="flex items-center gap-2 text-xs font-medium text-[#8B261D] dark:text-[#D95F52]">
              <Shield className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Difficulty Classes & Cover</span>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2 text-sm">
              <div className="flex justify-between border-b border-[#E5DEC9] pb-1 dark:border-[#26231E]">
                <span className="text-[#5E564D] dark:text-[#A89F91]">Very Easy</span>
                <span className="font-data font-medium text-[#1E1B18] dark:text-[#EAE4D8]">DC 5</span>
              </div>
              <div className="flex justify-between border-b border-[#E5DEC9] pb-1 dark:border-[#26231E]">
                <span className="text-[#5E564D] dark:text-[#A89F91]">Hard</span>
                <span className="font-data font-medium text-[#1E1B18] dark:text-[#EAE4D8]">DC 20</span>
              </div>
              <div className="flex justify-between border-b border-[#E5DEC9] pb-1 dark:border-[#26231E]">
                <span className="text-[#5E564D] dark:text-[#A89F91]">Easy</span>
                <span className="font-data font-medium text-[#1E1B18] dark:text-[#EAE4D8]">DC 10</span>
              </div>
              <div className="flex justify-between border-b border-[#E5DEC9] pb-1 dark:border-[#26231E]">
                <span className="text-[#5E564D] dark:text-[#A89F91]">Very Hard</span>
                <span className="font-data font-medium text-[#1E1B18] dark:text-[#EAE4D8]">DC 25</span>
              </div>
              <div className="flex justify-between border-b border-[#E5DEC9] pb-1 dark:border-[#26231E]">
                <span className="text-[#5E564D] dark:text-[#A89F91]">Medium</span>
                <span className="font-data font-medium text-[#1E1B18] dark:text-[#EAE4D8]">DC 15</span>
              </div>
              <div className="flex justify-between border-b border-[#E5DEC9] pb-1 dark:border-[#26231E]">
                <span className="text-[#5E564D] dark:text-[#A89F91]">Impossible</span>
                <span className="font-data font-medium text-[#1E1B18] dark:text-[#EAE4D8]">DC 30</span>
              </div>
            </div>
            <div className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-xs text-[#5E564D] dark:text-[#A89F91]">
              <span>Half Cover: <strong className="font-data text-[#1E1B18] dark:text-[#EAE4D8]">+2 AC/DEX</strong></span>
              <span>3/4 Cover: <strong className="font-data text-[#1E1B18] dark:text-[#EAE4D8]">+5 AC/DEX</strong></span>
              <span>Standing Up: <strong className="font-data text-[#1E1B18] dark:text-[#EAE4D8]">½ Speed</strong></span>
            </div>
          </div>

          {/* All 15 Conditions Quick Jump */}
          <div className="border-t border-b border-[#DDD5C7] py-5 dark:border-[#2E2A24]">
            <div className="flex items-center gap-2 text-xs font-medium text-[#8B261D] dark:text-[#D95F52]">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>All Fifteen Conditions</span>
            </div>
            <div className="mt-4 grid grid-cols-3 gap-x-3 gap-y-1.5">
              {quickConditions.map((cond) => {
                const shortName = cond.title.replace('Condition: ', '');
                return (
                  <button
                    key={cond.id}
                    type="button"
                    onClick={() => onJumpToEntry('rules', cond.id)}
                    className="flex items-center gap-1 py-1 text-left text-xs font-medium text-[#4E473E] underline decoration-[#CFC5B4] underline-offset-4 transition-colors hover:text-[#8B261D] hover:decoration-[#8B261D] dark:text-[#C4BCB0] dark:decoration-[#353029] dark:hover:text-[#D95F52] dark:hover:decoration-[#D95F52] whitespace-nowrap shrink-0"
                  >
                    <BookOpen className="h-3 w-3 shrink-0 opacity-60" aria-hidden="true" />
                    <span className="truncate">{shortName}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
