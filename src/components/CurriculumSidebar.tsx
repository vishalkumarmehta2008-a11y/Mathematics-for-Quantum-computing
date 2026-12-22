import React, { useState, useMemo } from 'react';
import { DayModule, SyllabusTopic } from '../types/syllabus';

interface CurriculumSidebarProps {
  days: DayModule[];
  selectedDayNum: number;
  selectedTopicNum: number | 'all';
  activeSubtopicSection: string;
  isOpen: boolean;
  onToggleOpen: () => void;
  onSelectDayTopic: (dayNumber: number, topicNumber: number | 'all', sectionAnchor?: string) => void;
}

const SUBTOPIC_SECTIONS = [
  { key: 'sec-1', code: '01', label: 'Definition & Key Concepts' },
  { key: 'sec-2', code: '02', label: 'Role in Quantum Computing' },
  { key: 'sec-3', code: '03', label: 'Master Formula & Derivation' },
  { key: 'sec-4', code: '04', label: '4-Layer 2-Qubit Worked Solution' },
  { key: 'sec-5', code: '05', label: 'Python (Qiskit / PennyLane)' },
  { key: 'sec-6', code: '06', label: 'Practical Quantum Use-Case' },
  { key: 'sec-7', code: '07', label: 'Quick Recap & Dirac Identities' },
];

export const CurriculumSidebar: React.FC<CurriculumSidebarProps> = ({
  days,
  selectedDayNum,
  selectedTopicNum,
  activeSubtopicSection,
  isOpen,
  onToggleOpen,
  onSelectDayTopic,
}) => {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [expandedDays, setExpandedDays] = useState<number[]>([0, 1]);
  const [expandedTopicIds, setExpandedTopicIds] = useState<string[]>(['day1-topic1']);

  const toggleDayExpand = (dayNumber: number) => {
    setExpandedDays((prev) =>
      prev.includes(dayNumber) ? prev.filter((d) => d !== dayNumber) : [...prev, dayNumber]
    );
  };

  const toggleTopicExpand = (topicId: string) => {
    setExpandedTopicIds((prev) =>
      prev.includes(topicId) ? prev.filter((id) => id !== topicId) : [...prev, topicId]
    );
  };

  const showDay0InSearch = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      'day 0'.includes(q) ||
      'day 00'.includes(q) ||
      'index'.includes(q) ||
      'home'.includes(q) ||
      'level'.includes(q) ||
      'beginner'.includes(q) ||
      'intermediate'.includes(q) ||
      'advanced'.includes(q) ||
      'research'.includes(q)
    );
  }, [searchQuery]);

  const filteredDays = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return days;

    return days
      .map((day) => {
        const dayMatches =
          `day ${String(day.dayNumber).padStart(2, '0')}`.includes(q) ||
          `day ${day.dayNumber}`.includes(q) ||
          day.dayTheme.toLowerCase().includes(q);

        const matchingTopics = day.topics.filter((tp) => {
          if (dayMatches) return true;
          const titleMatch =
            tp.title.toLowerCase().includes(q) || tp.subtitle.toLowerCase().includes(q);
          const keyTermMatch = tp.definition.keyTerms.some(
            (kt) =>
              kt.term.toLowerCase().includes(q) || kt.description.toLowerCase().includes(q)
          );
          const stepMatch = tp.stepByStepMath.steps.some((st) =>
            st.title.toLowerCase().includes(q)
          );
          return titleMatch || keyTermMatch || stepMatch;
        });

        return {
          ...day,
          topics: matchingTopics,
        };
      })
      .filter((d) => d.topics.length > 0);
  }, [days, searchQuery]);

  const handleTopicClick = (dayNumber: number, topic: SyllabusTopic) => {
    if (!expandedTopicIds.includes(topic.id)) {
      setExpandedTopicIds((prev) => [...prev, topic.id]);
    }
    onSelectDayTopic(dayNumber, topic.topicNumber);
  };

  const isDay0Active = selectedDayNum === 0;
  const isDay0Expanded = expandedDays.includes(0) || searchQuery.trim().length > 0;

  return (
    <>
      {/* Floating Side-Slider Open Tab when Collapsed */}
      {!isOpen && (
        <button
          type="button"
          onClick={onToggleOpen}
          aria-label="Open Day-Wise Topics & Subtopics Side Slider"
          className="fixed left-0 top-20 z-30 bg-slate-900 text-white px-3 py-2.5 rounded-r-xl shadow-md border border-l-0 border-slate-700 text-xs font-semibold flex items-center gap-1.5 hover:bg-sky-800 transition-colors"
        >
          <span>☰ Days &amp; Topics Slider</span>
        </button>
      )}

      {/* Mobile Backdrop Overlay when Open on Small Screens */}
      {isOpen && (
        <div
          aria-hidden="true"
          onClick={onToggleOpen}
          className="fixed inset-0 z-30 bg-slate-900/40 backdrop-blur-xs lg:hidden"
        />
      )}

      {/* Side Slider / Curriculum Navigation Drawer */}
      <aside
        aria-label="Day-Wise Topics and Subtopics Navigation Slider"
        className={`${
          isOpen
            ? 'fixed lg:sticky top-[57px] left-0 z-30 w-80 sm:w-88 h-[calc(100vh-57px)] translate-x-0'
            : 'fixed top-[57px] left-0 z-30 w-0 -translate-x-full overflow-hidden'
        } shrink-0 bg-white border-r border-slate-200 flex flex-col transition-all duration-200`}
      >
        {/* Sidebar Header & Search Filter */}
        <div className="p-3.5 border-b border-slate-200 bg-slate-50/80 space-y-2.5 shrink-0">
          <div className="flex items-center justify-between gap-2">
            <div>
              <div className="text-[11px] font-mono font-semibold text-sky-700">
                Curriculum Side Slider
              </div>
              <h2 className="text-xs font-bold text-slate-900">
                Day-Wise Topics &amp; Subtopics (Days 0–45)
              </h2>
            </div>
            <button
              type="button"
              onClick={onToggleOpen}
              aria-label="Collapse Side Slider"
              className="px-2.5 py-1 text-xs font-medium text-slate-600 bg-white border border-slate-300 rounded-lg hover:bg-slate-100 hover:text-slate-900 transition-colors shrink-0"
            >
              Hide ✕
            </button>
          </div>

          {/* Search Input for Days, Topics & Subtopics */}
          <div>
            <label htmlFor="sidebar-topic-search" className="sr-only">
              Filter Days, Topics, and Subtopics
            </label>
            <input
              id="sidebar-topic-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Index, Levels, Day, Topic or Subtopic..."
              className="w-full text-xs bg-white border border-slate-300 rounded-lg px-2.5 py-1.5 text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-sky-600"
            />
          </div>

          {/* Expand / Collapse All Days Quick Controls */}
          <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1 text-[10px] font-mono text-slate-500 tabular-nums">
            <span className="whitespace-nowrap">Day 0 + 45d · 180 Topics</span>
            <div className="flex items-center gap-1.5 shrink-0 ml-auto">
              <button
                type="button"
                onClick={() =>
                  setExpandedDays([
                    0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21,
                    22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41,
                    42, 43, 44, 45,
                  ])
                }
                className="text-sky-700 hover:underline whitespace-nowrap"
              >
                Expand All
              </button>
              <span>·</span>
              <button
                type="button"
                onClick={() => setExpandedDays([0, selectedDayNum])}
                className="text-slate-600 hover:underline whitespace-nowrap"
              >
                Current
              </button>
            </div>
          </div>
        </div>

        {/* Scrollable Day-Wise Topics & Subtopics Tree */}
        <div className="flex-1 overflow-y-auto p-3 space-y-3">
          {/* DAY 00: Index (Home Page) & Difficulty Levels */}
          {showDay0InSearch && (
            <div
              className={`rounded-xl border transition-colors ${
                isDay0Active ? 'border-sky-300 bg-sky-50/40' : 'border-slate-200 bg-slate-50/60'
              }`}
            >
              <div className="p-2.5 flex items-start justify-between gap-2 border-b border-slate-200/80">
                <button
                  type="button"
                  onClick={() => {
                    toggleDayExpand(0);
                    if (!isDay0Active) {
                      onSelectDayTopic(0, 1);
                    }
                  }}
                  aria-expanded={isDay0Expanded}
                  className="text-left flex-1 min-w-0 group"
                >
                  <div className="flex items-center gap-1.5">
                    <span
                      className={`text-xs font-mono font-bold tabular-nums ${
                        isDay0Active ? 'text-sky-800' : 'text-slate-900'
                      }`}
                    >
                      {isDay0Expanded ? '▾' : '▸'} Day 00
                    </span>
                    <span className="text-[10px] font-mono text-slate-500">
                      (Home · 2 Subtopics)
                    </span>
                  </div>
                  <p className="text-xs font-medium text-slate-700 group-hover:text-slate-900 mt-0.5">
                    Master Index &amp; Difficulty Levels
                  </p>
                </button>
              </div>

              {isDay0Expanded && (
                <div className="p-2 space-y-1.5">
                  <button
                    type="button"
                    onClick={() => onSelectDayTopic(0, 1)}
                    className={`w-full text-left p-2 rounded-lg border transition-colors ${
                      isDay0Active && selectedTopicNum === 1
                        ? 'border-sky-300 bg-white shadow-2xs'
                        : 'border-transparent hover:border-slate-200 hover:bg-white'
                    }`}
                  >
                    <div className="flex items-center gap-1.5">
                      <span
                        className={`text-[11px] font-mono font-bold tabular-nums ${
                          isDay0Active && selectedTopicNum === 1 ? 'text-sky-700' : 'text-slate-600'
                        }`}
                      >
                        0.1
                      </span>
                      <span className="text-xs font-semibold text-slate-900">
                        Index (Home Page)
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500 mt-0.5">
                      Jump directly to any Day (1–45) or Topic
                    </p>
                  </button>

                  <button
                    type="button"
                    onClick={() => onSelectDayTopic(0, 2)}
                    className={`w-full text-left p-2 rounded-lg border transition-colors ${
                      isDay0Active && selectedTopicNum === 2
                        ? 'border-sky-300 bg-white shadow-2xs'
                        : 'border-transparent hover:border-slate-200 hover:bg-white'
                    }`}
                  >
                    <div className="flex items-center gap-1.5">
                      <span
                        className={`text-[11px] font-mono font-bold tabular-nums ${
                          isDay0Active && selectedTopicNum === 2 ? 'text-sky-700' : 'text-slate-600'
                        }`}
                      >
                        0.2
                      </span>
                      <span className="text-xs font-semibold text-slate-900">
                        Difficulty Levels
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500 mt-0.5">
                      Beginner · Intermediate · Advanced · Research
                    </p>
                  </button>
                </div>
              )}
            </div>
          )}

          {filteredDays.map((day) => {
            const isDayActive = day.dayNumber === selectedDayNum;
            const isDayExpanded =
              expandedDays.includes(day.dayNumber) || searchQuery.trim().length > 0;

            return (
              <div
                key={day.dayNumber}
                className={`rounded-xl border transition-colors ${
                  isDayActive
                    ? 'border-sky-300 bg-sky-50/30'
                    : 'border-slate-200 bg-white'
                }`}
              >
                {/* Day Accordion Header */}
                <div className="p-2.5 flex items-start justify-between gap-2 border-b border-slate-200/80">
                  <button
                    type="button"
                    onClick={() => {
                      toggleDayExpand(day.dayNumber);
                      if (day.dayNumber !== selectedDayNum) {
                        onSelectDayTopic(day.dayNumber, 1);
                      }
                    }}
                    aria-expanded={isDayExpanded}
                    className="text-left flex-1 min-w-0 group"
                  >
                    <div className="flex items-center gap-1.5">
                      <span
                        className={`text-xs font-mono font-bold ${
                          isDayActive ? 'text-sky-800' : 'text-slate-800'
                        }`}
                      >
                        {isDayExpanded ? '▾' : '▸'} Day {String(day.dayNumber).padStart(2, '0')}
                      </span>
                      <span className="text-[10px] font-mono text-slate-500">
                        ({day.topics.length} Topics)
                      </span>
                    </div>
                    <p className="text-xs font-medium text-slate-700 group-hover:text-slate-900 mt-0.5 line-clamp-2">
                      {day.dayTheme}
                    </p>
                  </button>

                  <button
                    type="button"
                    onClick={() => onSelectDayTopic(day.dayNumber, 'all')}
                    className={`px-2 py-1 text-[10px] font-mono font-semibold rounded-md border shrink-0 transition-colors ${
                      isDayActive && selectedTopicNum === 'all'
                        ? 'bg-slate-900 text-white border-slate-900'
                        : 'bg-white text-slate-600 border-slate-300 hover:bg-slate-100'
                    }`}
                  >
                    All 4
                  </button>
                </div>

                {/* Day's 4 Topics & Their Subtopics */}
                {isDayExpanded && (
                  <div className="p-2 space-y-1.5">
                    {day.topics.map((topic) => {
                      const isTopicSelected =
                        isDayActive &&
                        (selectedTopicNum === topic.topicNumber || selectedTopicNum === 'all');
                      const isTopicSingleActive =
                        isDayActive && selectedTopicNum === topic.topicNumber;
                      const isSubtreeOpen =
                        isTopicSingleActive ||
                        expandedTopicIds.includes(topic.id) ||
                        searchQuery.trim().length > 0;

                      return (
                        <div
                          key={topic.id}
                          className={`rounded-lg border transition-colors ${
                            isTopicSingleActive
                              ? 'border-sky-300 bg-white shadow-2xs'
                              : isTopicSelected
                              ? 'border-slate-200 bg-white'
                              : 'border-transparent hover:border-slate-200 hover:bg-slate-50/70'
                          }`}
                        >
                          {/* Topic Row */}
                          <div className="flex items-start justify-between gap-1 p-2">
                            <button
                              type="button"
                              onClick={() => handleTopicClick(day.dayNumber, topic)}
                              className="text-left flex-1 min-w-0"
                            >
                              <div className="flex items-center gap-1.5">
                                <span
                                  className={`text-[11px] font-mono font-bold ${
                                    isTopicSingleActive ? 'text-sky-700' : 'text-slate-600'
                                  }`}
                                >
                                  {topic.dayNumber}.{topic.topicNumber}
                                </span>
                                <span
                                  className={`text-xs font-semibold leading-snug ${
                                    isTopicSingleActive ? 'text-slate-900' : 'text-slate-800'
                                  }`}
                                >
                                  {topic.title}
                                </span>
                              </div>
                              <p className="text-[11px] text-slate-500 mt-0.5 line-clamp-1">
                                {topic.subtitle}
                              </p>
                            </button>

                            <button
                              type="button"
                              aria-label={`Toggle subtopics for ${topic.title}`}
                              aria-expanded={isSubtreeOpen}
                              onClick={() => toggleTopicExpand(topic.id)}
                              className="px-1.5 py-0.5 text-[11px] font-mono text-slate-500 hover:text-slate-900 rounded"
                            >
                              {isSubtreeOpen ? '−' : '+'}
                            </button>
                          </div>

                          {/* Nested Subtopics & 7 Pedagogical Sections */}
                          {isSubtreeOpen && (
                            <div className="px-2.5 pb-2.5 pt-1 border-t border-slate-100 space-y-2">
                              {/* Core Mathematical Sub-Concepts */}
                              <div>
                                <div className="text-[10px] font-mono text-slate-400 uppercase tracking-wider mb-1">
                                  Core Math Subtopics
                                </div>
                                <div className="space-y-1">
                                  {topic.stepByStepMath.steps.map((st) => (
                                    <button
                                      key={st.stepNumber}
                                      type="button"
                                      onClick={() =>
                                        onSelectDayTopic(
                                          day.dayNumber,
                                          topic.topicNumber,
                                          `sec-3-${topic.id}`
                                        )
                                      }
                                      className="w-full text-left text-[11px] text-slate-600 hover:text-sky-800 hover:bg-sky-50/70 rounded px-1.5 py-1 flex items-start gap-1.5 transition-colors"
                                    >
                                      <span className="font-mono text-slate-400 shrink-0">
                                        {topic.dayNumber}.{topic.topicNumber}.{st.stepNumber}
                                      </span>
                                      <span className="line-clamp-1">{st.title}</span>
                                    </button>
                                  ))}
                                </div>
                              </div>

                              {/* 7 Mandatory Syllabus Sections Jump Links */}
                              <div>
                                <div className="text-[10px] font-mono text-slate-400 uppercase tracking-wider mb-1">
                                  7 Pedagogical Sections &amp; 4 Layers
                                </div>
                                <div className="space-y-0.5">
                                  {SUBTOPIC_SECTIONS.map((sec) => {
                                    const sectionAnchor = `${sec.key}-${topic.id}`;
                                    const isSecActive = activeSubtopicSection === sectionAnchor;
                                    return (
                                      <div key={sec.key}>
                                        <button
                                          type="button"
                                          onClick={() =>
                                            onSelectDayTopic(
                                              day.dayNumber,
                                              topic.topicNumber,
                                              sectionAnchor
                                            )
                                          }
                                          className={`w-full text-left text-[11px] rounded px-1.5 py-1 flex items-center gap-1.5 transition-colors ${
                                            isSecActive
                                              ? 'bg-sky-100/80 text-sky-900 font-semibold'
                                              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/70'
                                          }`}
                                        >
                                          <span className="font-mono text-[10px] text-sky-700 shrink-0">
                                            §{sec.code}
                                          </span>
                                          <span className="truncate">{sec.label}</span>
                                        </button>

                                        {/* Quick 4-Layer Circuit Jumps under Section 04 */}
                                        {sec.key === 'sec-4' && (
                                          <div className="grid grid-cols-4 gap-1 pl-5 pr-1 py-1">
                                            {topic.workedExample.layers.map((layer) => (
                                              <button
                                                key={layer.layerNumber}
                                                type="button"
                                                onClick={() =>
                                                  onSelectDayTopic(
                                                    day.dayNumber,
                                                    topic.topicNumber,
                                                    `layer-${layer.layerNumber}-${topic.id}`
                                                  )
                                                }
                                                className="px-1.5 py-0.5 text-[10px] font-mono text-center bg-slate-100 hover:bg-sky-100 text-slate-700 hover:text-sky-900 rounded border border-slate-200 transition-colors"
                                              >
                                                L0{layer.layerNumber}
                                              </button>
                                            ))}
                                          </div>
                                        )}
                                      </div>
                                    );
                                  })}
                                </div>
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </aside>
    </>
  );
};
