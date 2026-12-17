import { useEffect, useMemo, useState } from 'react';
import { Bookmark, ChevronLeft, ChevronRight, Search, X } from 'lucide-react';
import { RULES_DATA } from '../data/rules';
import { ReadingScale, RuleCategory } from '../types/compendium';

interface RulesChapterProps {
  selectedId: string;
  onSelectId: (id: string) => void;
  readingScale: ReadingScale;
  isBookmarked: (kind: 'rule', id: string) => boolean;
  onToggleBookmark: (kind: 'rule', id: string) => void;
}

const CATEGORIES: ('All' | RuleCategory)[] = [
  'All',
  'Core Mechanics',
  'Combat',
  'Damage & Death',
  'Conditions',
  'Spellcasting',
  'Adventuring & Rest',
];

export function RulesChapter({
  selectedId,
  onSelectId,
  readingScale,
  isBookmarked,
  onToggleBookmark,
}: RulesChapterProps) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<'All' | RuleCategory>('All');

  const filteredRules = useMemo(() => {
    const q = query.trim().toLowerCase();
    return RULES_DATA.filter((rule) => {
      if (category !== 'All' && rule.category !== category) return false;
      if (!q) return true;
      const text = `${rule.title} ${rule.category} ${rule.summary} ${rule.keywords.join(' ')} ${rule.sections
        .map((s) => `${s.heading} ${s.paragraphs.join(' ')} ${(s.bullets || []).join(' ')}`)
        .join(' ')}`.toLowerCase();
      return text.includes(q);
    });
  }, [query, category]);

  useEffect(() => {
    if (filteredRules.length > 0 && !filteredRules.some((r) => r.id === selectedId)) {
      onSelectId(filteredRules[0].id);
    }
  }, [filteredRules, selectedId, onSelectId]);

  const activeRule = useMemo(
    () => filteredRules.find((r) => r.id === selectedId) ?? RULES_DATA.find((r) => r.id === selectedId) ?? filteredRules[0],
    [filteredRules, selectedId]
  );

  const activeIndex = activeRule ? filteredRules.findIndex((r) => r.id === activeRule.id) : -1;
  const prevRule = activeIndex > 0 ? filteredRules[activeIndex - 1] : null;
  const nextRule = activeIndex >= 0 && activeIndex < filteredRules.length - 1 ? filteredRules[activeIndex + 1] : null;

  const proseSizeClass =
    readingScale === 'compact'
      ? 'text-[14.5px] leading-[1.65]'
      : readingScale === 'large'
      ? 'text-[17.5px] leading-[1.8]'
      : 'text-[16px] leading-[1.72]';

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-6 sm:px-8 sm:py-8">
      {/* Chapter Filter & Search Toolbar */}
      <div className="border-b border-[#DDD5C7] pb-5 dark:border-[#2E2A24]">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full lg:max-w-md">
            <Search
              className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#7A7167] dark:text-[#8C8376]"
              aria-hidden="true"
            />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter rules & conditions (e.g. grapple, death, cover, exhaustion)..."
              aria-label="Filter rules and conditions"
              className="w-full rounded-md border border-[#CFC5B4] bg-[#FBF9F5] py-2 pr-9 pl-9 text-sm text-[#1E1B18] placeholder-[#7A7167] focus:border-[#8B261D] focus:outline-none dark:border-[#353029] dark:bg-[#1A1815] dark:text-[#EAE4D8] dark:placeholder-[#8C8376] dark:focus:border-[#D95F52]"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear rules filter"
                className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded p-1 text-[#5E564D] hover:text-[#1E1B18] dark:text-[#A89F91] dark:hover:text-[#EAE4D8]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Rule category filter">
            {CATEGORIES.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#1E1B18] text-[#F8F5EE] dark:bg-[#EAE4D8] dark:text-[#11100E]'
                      : 'bg-[#EFEAE0] text-[#5E564D] hover:bg-[#E5DEC9] hover:text-[#1E1B18] dark:bg-[#1B1916] dark:text-[#A89F91] dark:hover:bg-[#24201C] dark:hover:text-[#EAE4D8]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Book Spread: Left Index + Right Folio */}
      <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left Chapter Index */}
        <aside className="lg:col-span-4 xl:col-span-3">
          <div className="lg:sticky lg:top-20">
            <div className="mb-3 flex items-center justify-between text-xs text-[#5E564D] dark:text-[#A89F91]">
              <span>Chapter Index</span>
              <span className="font-data tabular-nums">
                {filteredRules.length} of {RULES_DATA.length}
              </span>
            </div>

            {filteredRules.length === 0 ? (
              <div className="border border-[#DDD5C7] bg-[#F3EFE6] p-6 text-center dark:border-[#2E2A24] dark:bg-[#171512]">
                <p className="text-sm text-[#1E1B18] dark:text-[#EAE4D8]">No matching rule entries.</p>
                <button
                  type="button"
                  onClick={() => {
                    setQuery('');
                    setCategory('All');
                  }}
                  className="mt-3 text-xs font-medium text-[#8B261D] underline underline-offset-4 dark:text-[#D95F52]"
                >
                  Clear Filters
                </button>
              </div>
            ) : (
              <div className="max-h-[38vh] overflow-y-auto divide-y divide-[#E5DEC9] border border-[#DDD5C7] bg-[#FBF9F5] dark:divide-[#26231E] dark:border-[#2E2A24] dark:bg-[#161411] lg:max-h-[calc(100vh-14rem)]">
                {filteredRules.map((rule) => {
                  const active = activeRule?.id === rule.id;
                  return (
                    <button
                      key={rule.id}
                      type="button"
                      onClick={() => onSelectId(rule.id)}
                      className={`flex w-full items-start justify-between gap-3 px-3.5 py-3 text-left transition-colors ${
                        active
                          ? 'bg-[#EFEAE0] text-[#1E1B18] dark:bg-[#24201B] dark:text-[#EAE4D8]'
                          : 'text-[#4E473E] hover:bg-[#F3EFE6] dark:text-[#C4BCB0] dark:hover:bg-[#1C1915]'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 text-[11px] text-[#5E564D] dark:text-[#A89F91]">
                          <span className="font-data text-[#8B261D] dark:text-[#D95F52]">{rule.chapterNumber}</span>
                          <span aria-hidden="true">·</span>
                          <span className="truncate">{rule.category}</span>
                        </div>
                        <p className={`mt-0.5 text-sm font-medium ${active ? 'text-[#1E1B18] dark:text-[#EAE4D8]' : ''}`}>
                          {rule.title}
                        </p>
                      </div>
                      {isBookmarked('rule', rule.id) && (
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

        {/* Right Reading Folio */}
        <main className="lg:col-span-8 xl:col-span-9">
          {activeRule ? (
            <article className="border border-[#DDD5C7] bg-[#FBF9F5] px-5 py-7 dark:border-[#2E2A24] dark:bg-[#161411] sm:px-10 sm:py-10">
              {/* Entry Header */}
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#DDD5C7] pb-6 dark:border-[#2E2A24]">
                <div>
                  <div className="flex items-center gap-2 text-xs text-[#5E564D] dark:text-[#A89F91]">
                    <span className="font-data text-[#8B261D] dark:text-[#D95F52]">{activeRule.chapterNumber}</span>
                    <span aria-hidden="true">·</span>
                    <span>{activeRule.category}</span>
                  </div>
                  <h1 className="mt-2 font-display text-3xl font-semibold text-[#1E1B18] [text-wrap:balance] dark:text-[#EAE4D8] sm:text-4xl">
                    {activeRule.title}
                  </h1>
                  <p className="mt-2 max-w-2xl text-sm italic text-[#5E564D] dark:text-[#A89F91]">
                    {activeRule.summary}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onToggleBookmark('rule', activeRule.id)}
                  className={`inline-flex items-center gap-1.5 rounded-md border px-3 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    isBookmarked('rule', activeRule.id)
                      ? 'border-[#8B261D] bg-[#8B261D] text-[#F8F5EE] dark:border-[#D95F52] dark:bg-[#D95F52] dark:text-[#11100E]'
                      : 'border-[#CFC5B4] bg-[#F3EFE6] text-[#1E1B18] hover:border-[#8B261D]/60 dark:border-[#353029] dark:bg-[#1F1C18] dark:text-[#EAE4D8]'
                  }`}
                >
                  <Bookmark className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{isBookmarked('rule', activeRule.id) ? 'Bookmarked' : 'Bookmark'}</span>
                </button>
              </div>

              {/* Sections */}
              <div className={`mt-8 max-w-3xl space-y-9 book-prose text-[#29241F] dark:text-[#DFD8CA] ${proseSizeClass}`}>
                {activeRule.sections.map((section, sIdx) => (
                  <section key={section.heading}>
                    <h2 className="font-display text-2xl font-semibold text-[#1E1B18] dark:text-[#EAE4D8]">
                      {section.heading}
                    </h2>

                    <div className="mt-3 space-y-4">
                      {section.paragraphs.map((p, pIdx) => (
                        <p
                          key={pIdx}
                          className={
                            sIdx === 0 && pIdx === 0
                              ? 'first-letter:float-left first-letter:mr-2.5 first-letter:mt-1 first-letter:font-display first-letter:text-5xl first-letter:font-bold first-letter:leading-[0.82] first-letter:text-[#8B261D] dark:first-letter:text-[#D95F52]'
                              : ''
                          }
                        >
                          {p}
                        </p>
                      ))}
                    </div>

                    {section.bullets && section.bullets.length > 0 && (
                      <ul className="mt-4 space-y-2.5 border-y border-[#E5DEC9] py-4 dark:border-[#2A2620]">
                        {section.bullets.map((bullet, bIdx) => {
                          const colonIdx = bullet.indexOf(':');
                          const hasLead = colonIdx > 0 && colonIdx < 36;
                          return (
                            <li key={bIdx} className="flex items-start gap-2.5">
                              <span
                                aria-hidden="true"
                                className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-[#8B261D] dark:bg-[#D95F52]"
                              />
                              <span>
                                {hasLead ? (
                                  <>
                                    <strong className="font-semibold text-[#1E1B18] dark:text-[#EAE4D8]">
                                      {bullet.slice(0, colonIdx + 1)}
                                    </strong>
                                    {bullet.slice(colonIdx + 1)}
                                  </>
                                ) : (
                                  bullet
                                )}
                              </span>
                            </li>
                          );
                        })}
                      </ul>
                    )}

                    {section.table && (
                      <div className="mt-5 overflow-x-auto border border-[#DDD5C7] dark:border-[#2E2A24]">
                        <table className="w-full border-collapse text-left text-sm">
                          {section.table.caption && (
                            <caption className="border-b border-[#DDD5C7] bg-[#F3EFE6] px-4 py-2 text-left text-xs font-medium text-[#5E564D] dark:border-[#2E2A24] dark:bg-[#1D1A16] dark:text-[#A89F91]">
                              {section.table.caption}
                            </caption>
                          )}
                          <thead>
                            <tr className="border-b border-[#DDD5C7] bg-[#EFEAE0] dark:border-[#2E2A24] dark:bg-[#1B1916]">
                              {section.table.headers.map((h, i) => (
                                <th
                                  key={i}
                                  className="px-4 py-2.5 text-xs font-semibold text-[#1E1B18] dark:text-[#EAE4D8]"
                                >
                                  {h}
                                </th>
                              ))}
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-[#E5DEC9] font-data text-xs dark:divide-[#26231E]">
                            {section.table.rows.map((row, rIdx) => (
                              <tr
                                key={rIdx}
                                className="hover:bg-[#F3EFE6]/70 dark:hover:bg-[#1D1A16]/70"
                              >
                                {row.map((cell, cIdx) => (
                                  <td
                                    key={cIdx}
                                    className="px-4 py-2.5 text-[#29241F] tabular-nums dark:text-[#DFD8CA]"
                                  >
                                    {cell}
                                  </td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
                  </section>
                ))}
              </div>

              {/* Page-Turn Footer */}
              <div className="mt-12 flex items-center justify-between gap-4 border-t border-[#DDD5C7] pt-6 dark:border-[#2E2A24]">
                {prevRule ? (
                  <button
                    type="button"
                    onClick={() => onSelectId(prevRule.id)}
                    className="inline-flex items-center gap-2 text-left text-xs font-medium text-[#5E564D] transition-colors hover:text-[#8B261D] dark:text-[#A89F91] dark:hover:text-[#D95F52]"
                  >
                    <ChevronLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span className="truncate">{prevRule.title}</span>
                  </button>
                ) : (
                  <span />
                )}

                {nextRule ? (
                  <button
                    type="button"
                    onClick={() => onSelectId(nextRule.id)}
                    className="inline-flex items-center gap-2 text-right text-xs font-medium text-[#5E564D] transition-colors hover:text-[#8B261D] dark:text-[#A89F91] dark:hover:text-[#D95F52]"
                  >
                    <span className="truncate">{nextRule.title}</span>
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
