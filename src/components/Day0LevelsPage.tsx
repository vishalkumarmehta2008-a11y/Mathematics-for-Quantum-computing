import React, { useMemo, useState } from 'react';
import { DayModule } from '../types/syllabus';
import {
  categorizeTopicsByDifficulty,
  DIFFICULTY_LEVELS,
  DifficultyLevelId,
  getPhaseNumberFromDay,
} from '../utils/difficultyLevels';
import { Day0Copy } from './Day0IndexPage';

interface Day0LevelsPageProps {
  days: DayModule[];
  copy: Day0Copy;
  onJumpToTopic: (dayNumber: number, topicNumber: number | 'all', sectionAnchor?: string) => void;
  onBackToIndex: () => void;
}

export const Day0LevelsPage: React.FC<Day0LevelsPageProps> = ({
  days,
  copy,
  onJumpToTopic,
  onBackToIndex,
}) => {
  const [activeLevel, setActiveLevel] = useState<DifficultyLevelId | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [expandedTopicIds, setExpandedTopicIds] = useState<string[]>([]);

  const categorized = useMemo(() => categorizeTopicsByDifficulty(days), [days]);

  const toggleTopicExpand = (topicId: string) => {
    setExpandedTopicIds((prev) =>
      prev.includes(topicId) ? prev.filter((id) => id !== topicId) : [...prev, topicId]
    );
  };

  const visibleLevels = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return DIFFICULTY_LEVELS.filter(
      (meta) => activeLevel === 'all' || meta.id === activeLevel
    ).map((meta) => {
      const items = categorized[meta.id].filter((entry) => {
        if (!q) return true;
        return (
          entry.topic.title.toLowerCase().includes(q) ||
          entry.topic.subtitle.toLowerCase().includes(q) ||
          entry.dayTheme.toLowerCase().includes(q) ||
          `day ${entry.dayNumber}`.includes(q) ||
          `day ${String(entry.dayNumber).padStart(2, '0')}`.includes(q) ||
          meta.label.toLowerCase().includes(q) ||
          entry.topic.stepByStepMath.steps.some((st) => st.title.toLowerCase().includes(q)) ||
          entry.topic.definition.keyTerms.some((kt) => kt.term.toLowerCase().includes(q))
        );
      });
      return { meta, items };
    });
  }, [activeLevel, categorized, searchQuery]);

  const visibleTopicIds = useMemo(
    () => visibleLevels.flatMap((group) => group.items.map((item) => item.topic.id)),
    [visibleLevels]
  );

  const totalMatchingTopics = visibleTopicIds.length;

  return (
    <div className="space-y-8">
      {/* Header Section */}
      <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-5">
          <div className="space-y-3 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-slate-500">
              <span>Day 00</span>
              <span aria-hidden="true">·</span>
              <span>Subtopic 0.2</span>
              <span aria-hidden="true">·</span>
              <span>Progressive Learning Path</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">4 Levels</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">180 Topics</span>
            </div>

            <h1
              className="font-display text-3xl sm:text-4xl font-bold text-slate-900 leading-tight"
              style={{ textWrap: 'balance' }}
            >
              {copy.levelsHeading}
            </h1>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-[68ch]">
              {copy.levelsSubheading}
            </p>
          </div>

          <button
            type="button"
            onClick={onBackToIndex}
            className="px-4 py-2.5 text-xs font-semibold text-slate-800 bg-slate-100 border border-slate-300 rounded-lg hover:bg-slate-200 transition-colors whitespace-nowrap shrink-0 self-start"
          >
            {copy.backToIndexCta}
          </button>
        </div>

        {/* 4-Level Overview Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3">
          {DIFFICULTY_LEVELS.map((meta) => {
            const count = categorized[meta.id].length;
            const isSelected = activeLevel === meta.id;
            return (
              <button
                key={meta.id}
                type="button"
                onClick={() => setActiveLevel((prev) => (prev === meta.id ? 'all' : meta.id))}
                className={`text-left p-4 rounded-xl border transition-colors flex flex-col justify-between gap-2 ${
                  isSelected
                    ? `${meta.accentBorder} ${meta.accentBg}`
                    : 'border-slate-200 bg-slate-50/50 hover:border-slate-300 hover:bg-slate-50'
                }`}
              >
                <div className="space-y-1">
                  <div className="flex items-center justify-between gap-2 text-xs font-mono">
                    <span className={`font-semibold ${meta.accentText}`}>
                      0{meta.order}. {meta.label}
                    </span>
                    <span className="text-slate-500 tabular-nums">{count} topics</span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">
                    {meta.summary}
                  </p>
                </div>
                <div className="text-[11px] font-mono text-slate-500 tabular-nums">
                  {count * 7} subtopics
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Filter & Search Toolbar */}
      <section className="space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 bg-white border border-slate-200 rounded-xl p-3.5">
          <div className="flex-1 min-w-0">
            <label htmlFor="levels-search" className="sr-only">
              Search topics and subtopics by difficulty level
            </label>
            <input
              id="levels-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={copy.levelSearchPlaceholder}
              className="w-full text-sm bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-sky-600"
            />
          </div>

          <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg shrink-0">
            <button
              type="button"
              onClick={() => setActiveLevel('all')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                activeLevel === 'all'
                  ? 'bg-white text-slate-900 shadow-xs font-semibold'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {copy.allLevels}
            </button>
            {DIFFICULTY_LEVELS.map((meta) => (
              <button
                key={meta.id}
                type="button"
                onClick={() => setActiveLevel(meta.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  activeLevel === meta.id
                    ? 'bg-white text-slate-900 shadow-xs font-semibold'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {meta.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-slate-500 px-1">
          <span className="tabular-nums">Showing {totalMatchingTopics} topics across {visibleLevels.filter((g) => g.items.length > 0).length} levels</span>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setExpandedTopicIds(visibleTopicIds)}
              className="text-sky-700 hover:underline whitespace-nowrap"
            >
              {copy.expandAllSubtopics}
            </button>
            <button
              type="button"
              onClick={() => setExpandedTopicIds([])}
              className="text-slate-600 hover:underline whitespace-nowrap"
            >
              {copy.collapseAllSubtopics}
            </button>
          </div>
        </div>

        {/* Grouped Level Sections */}
        {totalMatchingTopics === 0 ? (
          <div className="bg-white border border-slate-200 rounded-xl p-10 text-center space-y-2">
            <p className="text-sm font-semibold text-slate-900">
              No matching topics or subtopics at this level
            </p>
            <p className="text-xs text-slate-600">
              Switch back to All Levels or clear the search input.
            </p>
          </div>
        ) : (
          <div className="space-y-8">
            {visibleLevels
              .filter((group) => group.items.length > 0)
              .map(({ meta, items }) => (
                <section
                  key={meta.id}
                  id={`level-section-${meta.id}`}
                  className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-7 space-y-5"
                >
                  <div className="pb-4 border-b border-slate-200 space-y-2">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h2 className="font-display text-2xl font-bold text-slate-900">
                        {meta.shortLabel}
                      </h2>
                      <span className="text-xs font-mono text-slate-500 tabular-nums">
                        {items.length} Topics · {items.length * 7} Subtopics
                      </span>
                    </div>
                    <p className="text-sm text-slate-600 max-w-[75ch]">{meta.summary}</p>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500 pt-1">
                      <span>
                        <strong className="font-semibold text-slate-700">Prerequisites:</strong>{' '}
                        {meta.prerequisites}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>
                        <strong className="font-semibold text-slate-700">Goal:</strong>{' '}
                        {meta.targetGoal}
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-3.5">
                    {items.map(({ dayNumber, topic }) => {
                      const isExpanded = expandedTopicIds.includes(topic.id);
                      const phaseNum = getPhaseNumberFromDay(dayNumber);
                      return (
                        <article
                          key={topic.id}
                          className="border border-slate-200 rounded-xl p-4 bg-slate-50/40 hover:border-sky-300 transition-colors space-y-2.5"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <button
                              type="button"
                              onClick={() => onJumpToTopic(dayNumber, topic.topicNumber)}
                              className="text-left flex-1 min-w-0 group"
                            >
                              <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-mono text-slate-500 tabular-nums">
                                <span className={`font-semibold ${meta.accentText}`}>
                                  {meta.label}
                                </span>
                                <span aria-hidden="true">·</span>
                                <span>Day {String(dayNumber).padStart(2, '0')}</span>
                                <span aria-hidden="true">·</span>
                                <span>Topic {topic.topicNumber}</span>
                                <span aria-hidden="true">·</span>
                                <span>Phase {phaseNum}</span>
                              </div>
                              <h3 className="text-sm font-semibold text-slate-900 group-hover:text-sky-800 group-hover:underline underline-offset-2 mt-1 leading-snug">
                                {dayNumber}.{topic.topicNumber} {topic.title}
                              </h3>
                              <p className="text-xs text-slate-600 mt-0.5 line-clamp-2">
                                {topic.subtitle}
                              </p>
                            </button>

                            <button
                              type="button"
                              aria-expanded={isExpanded}
                              onClick={() => toggleTopicExpand(topic.id)}
                              className="px-2 py-1 text-[11px] font-mono text-slate-600 bg-white border border-slate-200 rounded-md hover:bg-slate-100 whitespace-nowrap shrink-0"
                            >
                              {isExpanded ? '−' : '+'}
                            </button>
                          </div>

                          {/* Subtopics always expandable, showing core derivation steps & direct section jump */}
                          {isExpanded ? (
                            <div className="pt-2.5 border-t border-slate-200 space-y-1.5">
                              <div className="text-[10px] font-mono text-slate-500">
                                Subtopics (click any item to open directly)
                              </div>
                              {topic.stepByStepMath.steps.map((st) => (
                                <button
                                  key={st.stepNumber}
                                  type="button"
                                  onClick={() =>
                                    onJumpToTopic(dayNumber, topic.topicNumber, `sec-3-${topic.id}`)
                                  }
                                  className="w-full text-left text-xs text-slate-700 hover:text-sky-800 hover:bg-white rounded px-2 py-1 flex items-start gap-2 transition-colors"
                                >
                                  <span className="font-mono text-slate-400 tabular-nums shrink-0">
                                    {dayNumber}.{topic.topicNumber}.{st.stepNumber}
                                  </span>
                                  <span>{st.title}</span>
                                </button>
                              ))}
                              <div className="flex flex-wrap items-center gap-1.5 pt-1">
                                <button
                                  type="button"
                                  onClick={() =>
                                    onJumpToTopic(dayNumber, topic.topicNumber, `sec-1-${topic.id}`)
                                  }
                                  className="px-2 py-0.5 text-[11px] font-mono text-slate-700 bg-white border border-slate-200 rounded hover:border-sky-300 hover:text-sky-800"
                                >
                                  §01 Definition
                                </button>
                                <button
                                  type="button"
                                  onClick={() =>
                                    onJumpToTopic(dayNumber, topic.topicNumber, `sec-4-${topic.id}`)
                                  }
                                  className="px-2 py-0.5 text-[11px] font-mono text-slate-700 bg-white border border-slate-200 rounded hover:border-sky-300 hover:text-sky-800"
                                >
                                  §04 4-Layer Solution
                                </button>
                                <button
                                  type="button"
                                  onClick={() =>
                                    onJumpToTopic(dayNumber, topic.topicNumber, `sec-5-${topic.id}`)
                                  }
                                  className="px-2 py-0.5 text-[11px] font-mono text-slate-700 bg-white border border-slate-200 rounded hover:border-sky-300 hover:text-sky-800"
                                >
                                  §05 Qiskit Code
                                </button>
                              </div>
                            </div>
                          ) : (
                            <div className="pt-2 border-t border-slate-200/70 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500">
                              <span className="truncate">
                                {topic.stepByStepMath.steps.map((s) => s.title).slice(0, 2).join(' · ')}
                              </span>
                              <button
                                type="button"
                                onClick={() => onJumpToTopic(dayNumber, topic.topicNumber)}
                                className="font-semibold text-sky-700 hover:underline whitespace-nowrap shrink-0"
                              >
                                Open topic →
                              </button>
                            </div>
                          )}
                        </article>
                      );
                    })}
                  </div>
                </section>
              ))}
          </div>
        )}
      </section>
    </div>
  );
};
