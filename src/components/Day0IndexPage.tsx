import React, { useMemo, useState } from 'react';
import { DayModule } from '../types/syllabus';
import {
  getDifficultyMeta,
  getPhaseNumberFromDay,
  getTopicDifficultyLevel,
  PHASE_OVERVIEW,
} from '../utils/difficultyLevels';

export type Day0Copy = {
  indexHeading: string;
  indexSubheading: string;
  openLevelsCta: string;
  startDay1Cta: string;
  searchPlaceholder: string;
  allPhases: string;
  viewDayAll: string;
  showSubtopics: string;
  hideSubtopics: string;
  levelsCardTitle: string;
  levelsCardDesc: string;
  levelsHeading: string;
  levelsSubheading: string;
  backToIndexCta: string;
  allLevels: string;
  levelSearchPlaceholder: string;
  expandAllSubtopics: string;
  collapseAllSubtopics: string;
};

interface Day0IndexPageProps {
  days: DayModule[];
  copy: Day0Copy;
  onJumpToTopic: (dayNumber: number, topicNumber: number | 'all', sectionAnchor?: string) => void;
  onOpenLevelsPage: () => void;
  onOpenSidebar: () => void;
}

const SECTION_SHORT_LINKS = [
  { key: 'sec-1', label: '§01 Def' },
  { key: 'sec-2', label: '§02 Role' },
  { key: 'sec-3', label: '§03 Math' },
  { key: 'sec-4', label: '§04 4-Layer' },
  { key: 'sec-5', label: '§05 Qiskit' },
  { key: 'sec-6', label: '§06 Use' },
  { key: 'sec-7', label: '§07 Recap' },
];

export const Day0IndexPage: React.FC<Day0IndexPageProps> = ({
  days,
  copy,
  onJumpToTopic,
  onOpenLevelsPage,
  onOpenSidebar,
}) => {
  const [selectedPhase, setSelectedPhase] = useState<number | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [expandedTopicIds, setExpandedTopicIds] = useState<string[]>([]);

  const totalTopics = useMemo(
    () => days.reduce((sum, day) => sum + day.topics.length, 0),
    [days]
  );

  const toggleTopicExpand = (topicId: string) => {
    setExpandedTopicIds((prev) =>
      prev.includes(topicId) ? prev.filter((id) => id !== topicId) : [...prev, topicId]
    );
  };

  const filteredDays = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return days
      .filter((day) => selectedPhase === 'all' || getPhaseNumberFromDay(day.dayNumber) === selectedPhase)
      .map((day) => {
        if (!q) return day;
        const dayMatch =
          `day ${day.dayNumber}`.includes(q) ||
          `day ${String(day.dayNumber).padStart(2, '0')}`.includes(q) ||
          day.dayTheme.toLowerCase().includes(q) ||
          day.phaseTitle.toLowerCase().includes(q);
        if (dayMatch) return day;

        const matchingTopics = day.topics.filter((tp) => {
          const levelLabel = getDifficultyMeta(
            getTopicDifficultyLevel(day.dayNumber, tp.topicNumber)
          ).label.toLowerCase();
          return (
            tp.title.toLowerCase().includes(q) ||
            tp.subtitle.toLowerCase().includes(q) ||
            levelLabel.includes(q) ||
            tp.stepByStepMath.steps.some((st) => st.title.toLowerCase().includes(q)) ||
            tp.definition.keyTerms.some((kt) => kt.term.toLowerCase().includes(q))
          );
        });
        return { ...day, topics: matchingTopics };
      })
      .filter((day) => day.topics.length > 0);
  }, [days, selectedPhase, searchQuery]);

  const matchingTopicCount = useMemo(
    () => filteredDays.reduce((sum, day) => sum + day.topics.length, 0),
    [filteredDays]
  );

  return (
    <div className="space-y-8">
      {/* Home / Index Hero */}
      <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
          <div className="space-y-3 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-slate-500">
              <span>Day 00</span>
              <span aria-hidden="true">·</span>
              <span>Subtopic 0.1</span>
              <span aria-hidden="true">·</span>
              <span>Home Page</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{days.length} Days</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{totalTopics} Topics</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{totalTopics * 7} Subtopics</span>
            </div>

            <h1
              className="font-display text-3xl sm:text-4xl font-bold text-slate-900 leading-tight"
              style={{ textWrap: 'balance' }}
            >
              {copy.indexHeading}
            </h1>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-[68ch]">
              {copy.indexSubheading}
            </p>
          </div>

          <div className="flex flex-wrap lg:flex-col gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onOpenLevelsPage}
              className="px-4 py-2.5 text-xs font-semibold text-white bg-slate-900 rounded-lg hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
            >
              {copy.openLevelsCta}
            </button>
            <button
              type="button"
              onClick={() => onJumpToTopic(1, 1)}
              className="px-4 py-2.5 text-xs font-semibold text-sky-800 bg-sky-50 border border-sky-200 rounded-lg hover:bg-sky-100 transition-colors whitespace-nowrap shrink-0"
            >
              {copy.startDay1Cta}
            </button>
            <button
              type="button"
              onClick={onOpenSidebar}
              className="px-4 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0"
            >
              Toggle Side Slider
            </button>
          </div>
        </div>

        {/* Companion Day 0.2 Callout Row */}
        <button
          type="button"
          onClick={onOpenLevelsPage}
          className="w-full text-left p-4 sm:p-5 bg-slate-50 border border-slate-200 rounded-xl hover:border-sky-300 hover:bg-sky-50/40 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-4"
        >
          <div className="space-y-1">
            <div className="text-xs font-mono text-sky-700">
              Day 0.2 · Companion Index Page
            </div>
            <h2 className="font-display text-lg font-bold text-slate-900">
              {copy.levelsCardTitle}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">{copy.levelsCardDesc}</p>
          </div>
          <span className="text-xs font-semibold text-sky-800 whitespace-nowrap shrink-0">
            Browse Levels →
          </span>
        </button>

        {/* 6-Phase Quick Jump Grid */}
        <div className="space-y-2.5">
          <div className="text-xs font-mono text-slate-500">
            Six Sequential Phases (Click any phase to filter the index below)
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {PHASE_OVERVIEW.map((phase) => {
              const isSelected = selectedPhase === phase.phase;
              return (
                <button
                  key={phase.phase}
                  type="button"
                  onClick={() =>
                    setSelectedPhase((prev) => (prev === phase.phase ? 'all' : phase.phase))
                  }
                  className={`text-left p-3.5 rounded-xl border transition-colors ${
                    isSelected
                      ? 'border-sky-600 bg-sky-50/60'
                      : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/60'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-xs font-mono text-slate-500">
                    <span className={isSelected ? 'text-sky-800 font-semibold' : 'font-semibold text-slate-700'}>
                      {phase.label}
                    </span>
                    <span className="tabular-nums">{phase.range}</span>
                  </div>
                  <div className="text-sm font-semibold text-slate-900 mt-1 leading-snug">
                    {phase.title}
                  </div>
                  <p className="text-xs text-slate-600 mt-1 line-clamp-2 leading-relaxed">
                    {phase.summary}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Search & Phase Filter Bar */}
      <section className="space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 bg-white border border-slate-200 rounded-xl p-3.5">
          <div className="flex-1 min-w-0">
            <label htmlFor="index-search" className="sr-only">
              Search all 45 days, 180 topics, and subtopics
            </label>
            <input
              id="index-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={copy.searchPlaceholder}
              className="w-full text-sm bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-sky-600"
            />
          </div>

          <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg shrink-0">
            <button
              type="button"
              onClick={() => setSelectedPhase('all')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                selectedPhase === 'all'
                  ? 'bg-white text-slate-900 shadow-xs font-semibold'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {copy.allPhases}
            </button>
            {PHASE_OVERVIEW.map((phase) => (
              <button
                key={phase.phase}
                type="button"
                onClick={() => setSelectedPhase(phase.phase)}
                className={`px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 tabular-nums ${
                  selectedPhase === phase.phase
                    ? 'bg-white text-sky-800 shadow-xs font-semibold'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                P{phase.phase}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-slate-500 px-1">
          <span className="tabular-nums">
            Showing {filteredDays.length} days · {matchingTopicCount} topics
          </span>
          {(selectedPhase !== 'all' || searchQuery.trim().length > 0) && (
            <button
              type="button"
              onClick={() => {
                setSelectedPhase('all');
                setSearchQuery('');
              }}
              className="text-sky-700 hover:underline whitespace-nowrap"
            >
              Reset filters
            </button>
          )}
        </div>

        {/* Empty State */}
        {filteredDays.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-xl p-10 text-center space-y-2">
            <p className="text-sm font-semibold text-slate-900">
              No matching days or topics found
            </p>
            <p className="text-xs text-slate-600">
              Try searching a day number (e.g. Day 18), concept (e.g. Bloch, QFT, QEC), or reset filters.
            </p>
          </div>
        ) : (
          /* Complete Day 01–45 Directory */
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
            {filteredDays.map((day) => {
              const phaseNum = getPhaseNumberFromDay(day.dayNumber);
              return (
                <article
                  key={day.dayNumber}
                  className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col gap-4"
                >
                  <div className="flex items-start justify-between gap-3 pb-3 border-b border-slate-200">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-1.5 text-xs font-mono text-slate-500 tabular-nums">
                        <span className="font-semibold text-slate-900">
                          Day {String(day.dayNumber).padStart(2, '0')}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>Phase {phaseNum}</span>
                        <span aria-hidden="true">·</span>
                        <span>{day.topics.length} Topics</span>
                      </div>
                      <h3 className="font-display text-base font-bold text-slate-900 mt-1 leading-snug">
                        {day.dayTheme}
                      </h3>
                    </div>

                    <button
                      type="button"
                      onClick={() => onJumpToTopic(day.dayNumber, 'all')}
                      className="px-2.5 py-1 text-xs font-medium text-sky-800 bg-sky-50 border border-sky-200 rounded-lg hover:bg-sky-100 transition-colors whitespace-nowrap shrink-0"
                    >
                      {copy.viewDayAll}
                    </button>
                  </div>

                  <div className="divide-y divide-slate-100">
                    {day.topics.map((topic) => {
                      const levelMeta = getDifficultyMeta(
                        getTopicDifficultyLevel(day.dayNumber, topic.topicNumber)
                      );
                      const isExpanded = expandedTopicIds.includes(topic.id);

                      return (
                        <div key={topic.id} className="py-2.5 first:pt-0 last:pb-0 space-y-2">
                          <div className="flex items-start justify-between gap-2">
                            <button
                              type="button"
                              onClick={() => onJumpToTopic(day.dayNumber, topic.topicNumber)}
                              className="text-left flex-1 min-w-0 group"
                            >
                              <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                                <span className="text-xs font-mono font-semibold text-sky-700 tabular-nums shrink-0">
                                  {day.dayNumber}.{topic.topicNumber}
                                </span>
                                <span className="text-sm font-semibold text-slate-900 group-hover:text-sky-800 group-hover:underline underline-offset-2 transition-colors">
                                  {topic.title}
                                </span>
                              </div>
                              <div className="text-xs text-slate-500 mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-0.5">
                                <span className="line-clamp-1">{topic.subtitle}</span>
                                <span aria-hidden="true">·</span>
                                <span className={`font-medium ${levelMeta.accentText}`}>
                                  {levelMeta.label}
                                </span>
                              </div>
                            </button>

                            <button
                              type="button"
                              aria-expanded={isExpanded}
                              onClick={() => toggleTopicExpand(topic.id)}
                              className="px-2 py-1 text-[11px] font-mono text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-md transition-colors whitespace-nowrap shrink-0"
                            >
                              {isExpanded ? copy.hideSubtopics : copy.showSubtopics}
                            </button>
                          </div>

                          {isExpanded && (
                            <div className="pl-5 pt-1.5 space-y-2">
                              <div className="space-y-1">
                                {topic.stepByStepMath.steps.map((st) => (
                                  <button
                                    key={st.stepNumber}
                                    type="button"
                                    onClick={() =>
                                      onJumpToTopic(
                                        day.dayNumber,
                                        topic.topicNumber,
                                        `sec-3-${topic.id}`
                                      )
                                    }
                                    className="w-full text-left text-xs text-slate-600 hover:text-sky-800 hover:bg-sky-50/70 rounded px-2 py-1 flex items-start gap-2 transition-colors"
                                  >
                                    <span className="font-mono text-slate-400 tabular-nums shrink-0">
                                      {day.dayNumber}.{topic.topicNumber}.{st.stepNumber}
                                    </span>
                                    <span>{st.title}</span>
                                  </button>
                                ))}
                              </div>
                              <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                                {SECTION_SHORT_LINKS.map((sec) => (
                                  <button
                                    key={sec.key}
                                    type="button"
                                    onClick={() =>
                                      onJumpToTopic(
                                        day.dayNumber,
                                        topic.topicNumber,
                                        `${sec.key}-${topic.id}`
                                      )
                                    }
                                    className="px-2 py-0.5 text-[11px] font-mono text-slate-600 bg-slate-50 border border-slate-200 rounded hover:border-sky-300 hover:text-sky-800 transition-colors whitespace-nowrap"
                                  >
                                    {sec.label}
                                  </button>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
};
