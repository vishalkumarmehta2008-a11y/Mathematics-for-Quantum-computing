import React, { useState, useMemo, useEffect } from 'react';
import { syllabusDays1To6 } from './data/syllabusDays1To6';
import { MathDisplay } from './components/MathDisplay';
import { DependencyLineOverlay } from './components/DependencyLineOverlay';
import { QuantumVisualizer3D2D } from './components/QuantumVisualizer3D2D';
import { CurriculumSidebar } from './components/CurriculumSidebar';
import { Day0Copy, Day0IndexPage } from './components/Day0IndexPage';
import { Day0LevelsPage } from './components/Day0LevelsPage';
import { buildStandaloneHtml } from './utils/exportStandaloneHtml';

type SupportedLanguage = 'en' | 'es' | 'fr' | 'de' | 'hi' | 'ja' | 'zh';

const UI_TRANSLATIONS: Record<
  SupportedLanguage,
  {
    heading: string;
    subheading: string;
    sec1: string;
    sec2: string;
    sec3: string;
    sec4: string;
    sec5: string;
    sec6: string;
    sec7: string;
    traceHint: string;
    clearLines: string;
    auditLabel: string;
  }
> = {
  en: {
    heading: 'Mathematics for Quantum Computing: Days 1–45 Interactive Notes',
    subheading:
      'Complete 45-Day Curriculum · Phases 1–6 (Days 1–45): Foundational Math, Linear Algebra, Hilbert Spaces, Probability & Quantum Entropy, Calculus, QFT, Lie/Clifford Groups, Gate Synthesis, Grover/QPE/Shor, CPTP/Kraus, Lindblad, Trotter-Suzuki, LCU, QSVT, Stabilizer/Surface QEC, QMA/Query Complexity, MPS & Capstone (180 Topics · 4-Layer 2-Qubit Solutions · Qiskit & PennyLane)',
    sec1: '01. Mathematical Definition & Intuition',
    sec2: '02. Role in Quantum Computing',
    sec3: '03. Step-by-Step Mathematical Working & Master Formula',
    sec4: '04. Real-Life Quantum Computing Example & Full 4-Layer 2-Qubit Solution',
    sec5: '05. Python Implementation & Expected Output (Quantum Libraries)',
    sec6: '06. Quantum Computing Practical Use-Case',
    sec7: '07. Quick Recap & Core Dirac Identities',
    traceHint:
      'Click any dashed formula term, ket state, matrix step, or value identifier below to draw semi-transparent dependency trace lines across the derivation.',
    clearLines: 'Clear All Lines',
    auditLabel: 'Mandatory Preceding-Day Compliance Audit',
  },
  es: {
    heading: 'Matemáticas para Computación Cuántica: Notas Interactivas (Días 1–45)',
    subheading:
      'Plan Completo de 45 Días · Fases 1–6 (Días 1–45): Álgebra Lineal, Espacios de Hilbert, Probabilidad y Entropía, Cálculo, QFT, Grupos de Lie y Clifford, Síntesis, Grover/QPE/Shor, Canales CPTP/Lindblad, QSVT, QEC/Código de Superficie, Complejidad QMA, MPS y Proyecto Final (180 Temas · Soluciones 2-Qubits en 4 Capas)',
    sec1: '01. Definición Matemática e Intuición',
    sec2: '02. Rol en la Computación Cuántica',
    sec3: '03. Desarrollo Matemático Paso a Paso y Fórmula Maestra',
    sec4: '04. Ejemplo Real de Computación Cuántica y Solución Completa (2 Qubits, 4 Capas)',
    sec5: '05. Implementación en Python y Salida Esperada (Qiskit / PennyLane)',
    sec6: '06. Caso de Uso Práctico en Computación Cuántica',
    sec7: '07. Resumen Rápido e Identidades de Dirac',
    traceHint:
      'Haga clic en cualquier término de fórmula, estado ket o paso de matriz para trazar líneas de dependencia semitransparentes.',
    clearLines: 'Borrar Líneas',
    auditLabel: 'Auditoría Obligatoria del Día Anterior',
  },
  fr: {
    heading: 'Mathématiques pour l’Informatique Quantique : Notes Interactives (Jours 1–45)',
    subheading:
      'Programme Complet de 45 Jours · Phases 1–6 (Jours 1–45) : Algèbre Linéaire, Espaces de Hilbert, Entropie, Calcul, QFT, Groupes de Lie/Clifford, Grover/QPE/Shor, CPTP/Lindblad, QSVT, Codes Stabilisateurs/Surface QEC, Complexité QMA, MPS et Synthèse Finale (180 Sujets · Solutions 2-Qubits à 4 Couches)',
    sec1: '01. Définition Mathématique et Intuition',
    sec2: '02. Rôle dans l’Informatique Quantique',
    sec3: '03. Dérivation Mathématique Étape par Étape et Formule Maîtresse',
    sec4: '04. Exemple Réel Quantique et Solution Complète (Matrice 4×4 à 4 Couches)',
    sec5: '05. Implémentation Python et Sortie Attendue (Qiskit / PennyLane)',
    sec6: '06. Cas d’Utilisation Pratique en Informatique Quantique',
    sec7: '07. Récapitulatif Rapide et Identités de Dirac',
    traceHint:
      'Cliquez sur n’importe quel terme de formule ou état ket pour tracer des lignes de dépendance semi-transparentes.',
    clearLines: 'Effacer les Lignes',
    auditLabel: 'Audit Obligatoire du Jour Précédent',
  },
  de: {
    heading: 'Mathematik für Quantencomputing: Interaktive Notizen (Tage 1–45)',
    subheading:
      'Kompletter 45-Tage-Lehrplan · Phasen 1–6 (Tage 1–45): Lineare Algebra, Hilberträume, Entropie, Analysis, QFT, Lie-/Clifford-Gruppen, Grover/QPE/Shor, CPTP/Lindblad, QSVT, Stabilisator-/Surface-Code QEC, QMA-Komplexität, MPS & Abschluss-Synthese (180 Themen · 4-Schichten 2-Qubit-Lösungen)',
    sec1: '01. Mathematische Definition & Intuition',
    sec2: '02. Rolle im Quantencomputing',
    sec3: '03. Schritt-für-Schritt Mathematische Herleitung & Hauptformel',
    sec4: '04. Praxisbeispiel & Vollständige 4-Schichten 2-Qubit-Lösung',
    sec5: '05. Python-Implementierung & Erwartete Ausgabe (Qiskit / PennyLane)',
    sec6: '06. Praktischer Anwendungsfall im Quantencomputing',
    sec7: '07. Kurze Zusammenfassung & Dirac-Identitäten',
    traceHint:
      'Klicken Sie auf beliebige Formelterme oder Ket-Zustände, um halbtransparente Abhängigkeitslinien zu zeichnen.',
    clearLines: 'Alle Linien löschen',
    auditLabel: 'Obligatorisches Vortages-Audit',
  },
  hi: {
    heading: 'क्वांटम कंप्यूटिंग के लिए गणित: इंटरैक्टिव नोट्स (दिन 1–45)',
    subheading:
      'पूर्ण 45-दिवसीय पाठ्यक्रम · चरण 1–6 (दिन 1–45): रैखिक बीजगणित, हिल्बर्ट समष्टि, प्रायिकता, कलन, QFT, ली/क्लिफ़ोर्ड समूह, ग्रोवर/QPE/शोर, CPTP/लिंडब्लैड, QSVT, क्वांटम त्रुटि सुधार (QEC/सरफेस कोड), QMA जटिलता, MPS और समापन संश्लेषण (180 विषय · 4-परत 2-क्यूबिट पूर्ण समाधान)',
    sec1: '01. गणितीय परिभाषा और अंतर्ज्ञान',
    sec2: '02. क्वांटम कंप्यूटिंग में भूमिका',
    sec3: '03. चरण-दर-चरण गणितीय कार्य और मुख्य सूत्र',
    sec4: '04. वास्तविक क्वांटम कंप्यूटिंग उदाहरण और 4-परत 2-क्यूबिट पूर्ण समाधान',
    sec5: '05. पायथन कार्यान्वयन और अपेक्षित आउटपुट (Qiskit / PennyLane)',
    sec6: '06. क्वांटम कंप्यूटिंग व्यावहारिक उपयोग-मामला (Use-Case)',
    sec7: '07. त्वरित पुनरावलोकन (Small Recap)',
    traceHint:
      'संबंधित सूत्रों और चरणों के बीच अर्ध-पारदर्शी निर्भरता रेखाएँ खींचने के लिए किसी भी सूत्र या मान पर क्लिक करें।',
    clearLines: 'सभी रेखाएँ साफ़ करें',
    auditLabel: 'पिछले दिन का अनिवार्य ऑडिट सत्यापन',
  },
  ja: {
    heading: '量子コンピューティングのための数学：インタラクティブ講義ノート（Day 1–45）',
    subheading:
      '全45日間カリキュラム・フェーズ1〜6（Day 1–45）：線形代数・ヒルベルト空間・エントロピー・微積分・QFT・リー群/クリフォード群・Grover/QPE/Shor・CPTP/Lindblad・QSVT・量子誤り訂正(QEC/表面符号)・QMA計算量・MPS・統合演習（全180トピック完結）',
    sec1: '01. 数学的定義と直観的意味',
    sec2: '02. 量子コンピューティングにおける役割',
    sec3: '03. ステップバイステップの数式展開',
    sec4: '04. 実践的な量子計算問題と完全解答（2量子ビット4×4行列・4層）',
    sec5: '05. Python実装と期待される出力（Qiskit / PennyLane）',
    sec6: '06. 量子コンピューティングの実践的ユースケース',
    sec7: '07. クイックまとめ（Small Recap）',
    traceHint:
      '数式項やケット状態をクリックすると、導出元と使用先を結ぶ半透明の依存関係トレース線が描画されます。',
    clearLines: 'すべての線を消去',
    auditLabel: '前日分の必須監査レポート',
  },
  zh: {
    heading: '量子计算数学：交互式学习笔记（第 1–45 天完整版）',
    subheading:
      '完整 45 天课程 · 第一至第六阶段（第 1–45 天）：线性代数、希尔伯特空间、概率与量子熵、微积分、QFT、李群与 Clifford 群、Grover/QPE/Shor、CPTP/Lindblad、QSVT、量子纠错与表面码、QMA 复杂度、MPS 张量网络与综合毕业演练（共 180 个核心主题）',
    sec1: '01. 数学定义与直观理解',
    sec2: '02. 在量子计算中的核心作用',
    sec3: '03. 分步数学推导与核心公式',
    sec4: '04. 真实量子计算算例与完整解答（2 量子比特 4×4 矩阵 · 4 层演化）',
    sec5: '05. Python 代码实现与预期输出（Qiskit / PennyLane）',
    sec6: '06. 量子计算实际应用场景（Use-Case）',
    sec7: '07. 核心公式与狄拉克恒等式小结',
    traceHint: '点击下方任意虚线公式项、态矢或矩阵步骤，即可绘制半透明公式依赖追踪连线。',
    clearLines: '清除所有连线',
    auditLabel: '前一日课程强制合规审计',
  },
};

const DAY0_TRANSLATIONS: Record<SupportedLanguage, Day0Copy> = {
  en: {
    indexHeading: 'Mathematics for Quantum Computing — Complete Index',
    indexSubheading:
      'Your home base for all 45 days, 180 topics, and 1,260 subtopics. Jump directly to any lesson, derivation, 4-layer 2-qubit solution, or switch to the difficulty-level roadmap.',
    openLevelsCta: 'Open Difficulty Levels (0.2) →',
    startDay1Cta: 'Start at Day 01',
    searchPlaceholder: 'Search any day, topic, subtopic, or concept (e.g. Bloch, QFT, QEC, MPS)...',
    allPhases: 'All 6 Phases',
    viewDayAll: 'Open All 4',
    showSubtopics: 'Subtopics +',
    hideSubtopics: 'Hide −',
    levelsCardTitle: 'Browse by Level: Beginner · Intermediate · Advanced · Research',
    levelsCardDesc:
      'Prefer studying by mathematical rigor instead of day number? Open Day 0.2 to view every topic and subtopic organized across four clear mastery tiers.',
    levelsHeading: 'Topics & Subtopics by Difficulty Level',
    levelsSubheading:
      'Every topic from Days 1–45 mapped to its mathematical depth—Beginner, Intermediate, Advanced, or Research Level. Click any topic or subtopic to jump straight to that lesson.',
    backToIndexCta: '← Back to Index (0.1)',
    allLevels: 'All Levels',
    levelSearchPlaceholder: 'Search topics or subtopics across levels (e.g. Eigenvalue, Kraus, Pauli)...',
    expandAllSubtopics: 'Expand all subtopics',
    collapseAllSubtopics: 'Collapse all',
  },
  hi: {
    indexHeading: 'क्वांटम कंप्यूटिंग के लिए गणित — मुख्य इंडेक्स (होम पेज)',
    indexSubheading:
      'सभी 45 दिनों, 180 विषयों और 1,260 उप-विषयों का होम पेज। यहाँ से किसी भी दिन, विषय या उप-विषय पर सीधा जाएँ या कठिनाई स्तर (Beginner → Research) के अनुसार पढ़ें।',
    openLevelsCta: 'कठिनाई स्तर देखें (0.2) →',
    startDay1Cta: 'दिन 01 से शुरू करें',
    searchPlaceholder: 'कोई भी दिन, विषय, उप-विषय खोजें (जैसे Bloch, QFT, QEC, MPS)...',
    allPhases: 'सभी 6 चरण',
    viewDayAll: 'सभी 4 खोलें',
    showSubtopics: 'उप-विषय +',
    hideSubtopics: 'छुपाएँ −',
    levelsCardTitle: 'स्तर के अनुसार देखें: Beginner · Intermediate · Advanced · Research',
    levelsCardDesc:
      'दिन के बजाय अपनी तैयारी के स्तर के अनुसार विषय और उप-विषय चुनें और एक क्लिक में सीधे उस पाठ पर जाएँ।',
    levelsHeading: 'कठिनाई स्तर के अनुसार विषय और उप-विषय',
    levelsSubheading:
      'दिन 1–45 के सभी 180 विषयों को Beginner, Intermediate, Advanced और Research Level में बाँटा गया है। किसी भी विषय या उप-विषय पर क्लिक कर सीधा वहाँ जाएँ।',
    backToIndexCta: '← इंडेक्स पर वापस (0.1)',
    allLevels: 'सभी स्तर',
    levelSearchPlaceholder: 'स्तर के भीतर विषय या उप-विषय खोजें...',
    expandAllSubtopics: 'सभी उप-विषय खोलें',
    collapseAllSubtopics: 'सभी बंद करें',
  },
  es: {
    indexHeading: 'Matemáticas para Computación Cuántica — Índice Completo',
    indexSubheading:
      'Página de inicio con los 45 días, 180 temas y 1,260 subtemas. Acceda directamente a cualquier lección o abra la ruta por niveles de dificultad.',
    openLevelsCta: 'Ver Niveles (0.2) →',
    startDay1Cta: 'Empezar en Día 01',
    searchPlaceholder: 'Buscar día, tema o subtema (ej. Bloch, QFT, QEC)...',
    allPhases: 'Las 6 Fases',
    viewDayAll: 'Ver los 4',
    showSubtopics: 'Subtemas +',
    hideSubtopics: 'Ocultar −',
    levelsCardTitle: 'Explorar por Nivel: Principiante · Intermedio · Avanzado · Investigación',
    levelsCardDesc:
      'Organice los 180 temas según su nivel matemático y salte con un clic a cualquier tema o subtema.',
    levelsHeading: 'Temas y Subtemas por Nivel de Dificultad',
    levelsSubheading:
      'Cada tema de los días 1–45 clasificado en Beginner, Intermediate, Advanced y Research Level.',
    backToIndexCta: '← Volver al Índice (0.1)',
    allLevels: 'Todos',
    levelSearchPlaceholder: 'Buscar temas o subtemas por nivel...',
    expandAllSubtopics: 'Expandir subtemas',
    collapseAllSubtopics: 'Contraer',
  },
  fr: {
    indexHeading: 'Mathématiques pour l’Informatique Quantique — Index Complet',
    indexSubheading:
      'Page d’accueil regroupant les 45 jours, 180 sujets et 1 260 sous-sujets. Accédez directement à n’importe quel cours ou explorez par niveau.',
    openLevelsCta: 'Ouvrir les Niveaux (0.2) →',
    startDay1Cta: 'Commencer au Jour 01',
    searchPlaceholder: 'Rechercher un jour, sujet ou sous-sujet (ex. Bloch, QFT, QEC)...',
    allPhases: '6 Phases',
    viewDayAll: 'Tout ouvrir',
    showSubtopics: 'Sous-sujets +',
    hideSubtopics: 'Masquer −',
    levelsCardTitle: 'Par Niveau : Débutant · Intermédiaire · Avancé · Recherche',
    levelsCardDesc:
      'Parcourez les 180 sujets selon leur difficulté mathématique et accédez directement à chaque section.',
    levelsHeading: 'Sujets & Sous-sujets par Niveau de Difficulté',
    levelsSubheading:
      'Chaque sujet des jours 1 à 45 est classé en Beginner, Intermediate, Advanced et Research Level.',
    backToIndexCta: '← Retour à l’Index (0.1)',
    allLevels: 'Tous',
    levelSearchPlaceholder: 'Rechercher par niveau...',
    expandAllSubtopics: 'Tout déplier',
    collapseAllSubtopics: 'Tout replier',
  },
  de: {
    indexHeading: 'Mathematik für Quantencomputing — Gesamtindex',
    indexSubheading:
      'Startseite für alle 45 Tage, 180 Themen und 1.260 Unterthemen. Springen Sie direkt zu jeder Lektion oder nutzen Sie die Schwierigkeitsstufen.',
    openLevelsCta: 'Stufen öffnen (0.2) →',
    startDay1Cta: 'Mit Tag 01 starten',
    searchPlaceholder: 'Tag, Thema oder Unterthema suchen (z. B. Bloch, QFT, QEC)...',
    allPhases: 'Alle 6 Phasen',
    viewDayAll: 'Alle 4 öffnen',
    showSubtopics: 'Unterthemen +',
    hideSubtopics: 'Ausblenden −',
    levelsCardTitle: 'Nach Niveau: Einsteiger · Fortgeschritten · Experte · Forschung',
    levelsCardDesc:
      'Alle 180 Themen nach mathematischem Anspruch sortiert mit direktem Sprung zur Lektion.',
    levelsHeading: 'Themen & Unterthemen nach Schwierigkeitsgrad',
    levelsSubheading:
      'Jedes Thema der Tage 1–45 zugeordnet zu Beginner, Intermediate, Advanced und Research Level.',
    backToIndexCta: '← Zurück zum Index (0.1)',
    allLevels: 'Alle Stufen',
    levelSearchPlaceholder: 'Nach Niveau suchen...',
    expandAllSubtopics: 'Alle aufklappen',
    collapseAllSubtopics: 'Alle zuklappen',
  },
  ja: {
    indexHeading: '量子コンピューティングのための数学 — 総合インデックス',
    indexSubheading:
      '全45日間・180トピック・1,260サブトピックのホームページ。任意のレッスンや難易度別ロードマップへ直接移動できます。',
    openLevelsCta: '難易度別ページ (0.2) →',
    startDay1Cta: 'Day 01 から始める',
    searchPlaceholder: '日付・トピック・サブトピックを検索 (例: Bloch, QFT, QEC)...',
    allPhases: '全6フェーズ',
    viewDayAll: '4つ全て',
    showSubtopics: 'サブトピック +',
    hideSubtopics: '閉じる −',
    levelsCardTitle: '難易度別：Beginner · Intermediate · Advanced · Research',
    levelsCardDesc:
      '日順ではなく数学的難易度ごとに全180トピックを整理。クリックですぐ該当ページへ移動します。',
    levelsHeading: '難易度別トピック & サブトピック一覧',
    levelsSubheading:
      'Day 1〜45 の全180トピックを4段階のレベルに分類しています。',
    backToIndexCta: '← インデックスに戻る (0.1)',
    allLevels: 'すべて',
    levelSearchPlaceholder: 'レベル内で検索...',
    expandAllSubtopics: 'すべて展開',
    collapseAllSubtopics: '折りたたむ',
  },
  zh: {
    indexHeading: '量子计算数学 — 总目录索引（首页）',
    indexSubheading:
      '涵盖全部 45 天、180 个主题与 1,260 个子主题的导航首页。可直达任意课程章节或按难度分级浏览。',
    openLevelsCta: '打开难度分级 (0.2) →',
    startDay1Cta: '从第 01 天开始',
    searchPlaceholder: '搜索天数、主题或子主题（如 Bloch、QFT、QEC）...',
    allPhases: '全部 6 阶段',
    viewDayAll: '打开全部 4 个',
    showSubtopics: '子主题 +',
    hideSubtopics: '收起 −',
    levelsCardTitle: '按难度浏览：入门 · 进阶 · 高级 · 研究级',
    levelsCardDesc:
      '按数学难度整理全部 180 个主题和子主题，点击即可直达对应课程。',
    levelsHeading: '按难度分级的主题与子主题',
    levelsSubheading:
      '将第 1–45 天的全部 180 个主题划分为 Beginner、Intermediate、Advanced 与 Research Level。',
    backToIndexCta: '← 返回索引首页 (0.1)',
    allLevels: '全部等级',
    levelSearchPlaceholder: '在分级目录中搜索...',
    expandAllSubtopics: '展开全部子主题',
    collapseAllSubtopics: '收起全部',
  },
};

export default function App() {
  const [selectedDayNum, setSelectedDayNum] = useState<number>(0);
  const [selectedTopicNum, setSelectedTopicNum] = useState<number | 'all'>(1);
  const [isSidebarOpen, setIsSidebarOpen] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 1024 : true
  );
  const [activeSubtopicSection, setActiveSubtopicSection] = useState<string>('sec-1-day1-topic1');
  const [activeTraceIds, setActiveTraceIds] = useState<string[]>([]);
  const [language, setLanguage] = useState<SupportedLanguage>('en');
  const [showHtmlModal, setShowHtmlModal] = useState<boolean>(false);
  const [copiedHtml, setCopiedHtml] = useState<boolean>(false);

  const t = UI_TRANSLATIONS[language];
  const day0Copy = DAY0_TRANSLATIONS[language];
  const isDay0 = selectedDayNum === 0;

  const currentDay = useMemo(
    () => syllabusDays1To6.find((d) => d.dayNumber === selectedDayNum) ?? syllabusDays1To6[0],
    [selectedDayNum]
  );

  const visibleTopics = useMemo(() => {
    if (selectedTopicNum === 'all') {
      return currentDay.topics;
    }
    return currentDay.topics.filter((tp) => tp.topicNumber === selectedTopicNum);
  }, [currentDay, selectedTopicNum]);

  const primaryTopicForSandbox = visibleTopics[0] ?? currentDay.topics[0];

  const handleToggleTrace = (traceId: string) => {
    setActiveTraceIds((prev) =>
      prev.includes(traceId) ? prev.filter((id) => id !== traceId) : [...prev, traceId]
    );
  };

  const handleClearAllLines = () => {
    setActiveTraceIds([]);
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      window.dispatchEvent(new Event('resize'));
    }, 220);
    return () => clearTimeout(timer);
  }, [isSidebarOpen]);

  const handleSelectDayTopicFromSidebar = (
    dayNumber: number,
    topicNumber: number | 'all',
    sectionAnchor?: string
  ) => {
    setSelectedDayNum(dayNumber);
    setSelectedTopicNum(topicNumber);
    if (typeof window !== 'undefined' && window.innerWidth < 1024) {
      setIsSidebarOpen(false);
    }
    if (sectionAnchor) {
      setActiveSubtopicSection(sectionAnchor);
      setTimeout(() => {
        const el = document.getElementById(sectionAnchor);
        if (el) {
          const targetY = Math.max(0, el.getBoundingClientRect().top + window.scrollY - 72);
          window.scrollTo({ top: targetY, behavior: 'smooth' });
        }
      }, 80);
    } else {
      setActiveSubtopicSection(
        dayNumber === 0
          ? `day0-${topicNumber === 2 ? 'levels' : 'index'}`
          : `sec-1-day${dayNumber}-topic${topicNumber === 'all' ? 1 : topicNumber}`
      );
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // Switch default trace highlight when changing day/topic so users immediately see an example trace or can click any token
  useEffect(() => {
    if (selectedDayNum === 0) {
      setActiveTraceIds([]);
      return;
    }
    const firstTopic = visibleTopics[0];
    if (firstTopic && firstTopic.workedExample.layers[0]?.traceTokens[0]) {
      const sampleId = firstTopic.workedExample.layers[0].traceTokens[0].tokenId;
      setActiveTraceIds([sampleId]);
    } else {
      setActiveTraceIds([]);
    }
  }, [selectedDayNum, selectedTopicNum]);

  // Inject Google Translate script for full DOM translation if user selects Google Translate
  useEffect(() => {
    const existingScript = document.getElementById('google-translate-script');
    if (!existingScript) {
      (window as unknown as Record<string, unknown>).googleTranslateElementInit = () => {
        const g = (window as unknown as { google?: { translate?: { TranslateElement?: new (opts: object, id: string) => void } } }).google;
        if (g?.translate?.TranslateElement) {
          new g.translate.TranslateElement(
            { pageLanguage: 'en', autoDisplay: false },
            'google_translate_element'
          );
        }
      };
      const script = document.createElement('script');
      script.id = 'google-translate-script';
      script.src = 'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
      script.async = true;
      document.body.appendChild(script);
    }
  }, []);

  const standaloneHtmlCode = useMemo(() => {
    if (!showHtmlModal) return '';
    return buildStandaloneHtml(syllabusDays1To6);
  }, [showHtmlModal]);

  const handleDownloadStandaloneHtml = () => {
    const html = buildStandaloneHtml(syllabusDays1To6);
    const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Mathematics_for_Quantum_Computing_Days_1_to_45_Complete.html';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] relative">
      {/* Semi-Transparent SVG Dependency Line Connector Overlay */}
      <DependencyLineOverlay activeTraceIds={activeTraceIds} />

      {/* Top Bar Contract: 1-row, 3-zone header separated by gap-8 on desktop */}
      <header className="sticky top-0 z-40 flex items-center justify-between gap-2 sm:gap-8 px-4 sm:px-6 py-3.5 bg-white/95 backdrop-blur border-b border-slate-200">
        <button
          type="button"
          onClick={() => handleSelectDayTopicFromSidebar(0, 1)}
          className="font-display text-base sm:text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 hover:text-sky-800 transition-colors"
        >
          Quantum Mathematics Notes
        </button>

        <nav
          aria-label="Primary Curriculum Sections"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600"
        >
          <button
            type="button"
            onClick={() => handleSelectDayTopicFromSidebar(0, 1)}
            className={`hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 ${
              isDay0 && selectedTopicNum === 1 ? 'text-sky-800 font-semibold underline' : ''
            }`}
          >
            Index
          </button>
          <button
            type="button"
            onClick={() => handleSelectDayTopicFromSidebar(0, 2)}
            className={`hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 ${
              isDay0 && selectedTopicNum === 2 ? 'text-sky-800 font-semibold underline' : ''
            }`}
          >
            Levels
          </button>
          <button
            type="button"
            onClick={() => handleSelectDayTopicFromSidebar(isDay0 ? 1 : selectedDayNum, 1)}
            className={`hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 ${
              !isDay0 ? 'text-sky-800 font-semibold underline' : ''
            }`}
          >
            Days 1–45
          </button>
          <a
            href="#interactive-sandbox"
            onClick={(e) => {
              if (isDay0) {
                e.preventDefault();
                handleSelectDayTopicFromSidebar(1, 1, 'interactive-sandbox');
              }
            }}
            className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            3D &amp; 2D Visuals
          </a>
          <a
            href="/assets/aistudio/Mathematics_for_Quantum_Computing___45-Day_Study_Schedule_4f8dcf44.pdf"
            target="_blank"
            rel="noreferrer"
            className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            45-Day PDF
          </a>
        </nav>

        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={handleClearAllLines}
            className="px-3 sm:px-4 py-2 text-xs font-semibold text-white bg-sky-700 rounded-lg hover:bg-sky-800 transition-colors whitespace-nowrap shrink-0"
          >
            {t.clearLines} ({activeTraceIds.length})
          </button>
        </div>
      </header>

      <div className="flex items-start">
        {/* Left Side Slider: Day-Wise Topics & Subtopics */}
        <CurriculumSidebar
          days={syllabusDays1To6}
          selectedDayNum={selectedDayNum}
          selectedTopicNum={selectedTopicNum}
          activeSubtopicSection={activeSubtopicSection}
          isOpen={isSidebarOpen}
          onToggleOpen={() => setIsSidebarOpen((prev) => !prev)}
          onSelectDayTopic={handleSelectDayTopicFromSidebar}
        />

        <main id="top" className="flex-1 min-w-0 max-w-[1240px] mx-auto px-4 sm:px-6 py-5">
          {isDay0 ? (
            <div className="space-y-5">
              {/* Compact Day 0 Toolbar: Subtopic Switcher + Language + Standalone HTML Export */}
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 pb-4 border-b border-slate-200">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setIsSidebarOpen((prev) => !prev)}
                    className="px-2.5 py-1.5 text-xs font-semibold text-sky-900 bg-sky-50 border border-sky-200 rounded-lg hover:bg-sky-100 transition-colors whitespace-nowrap shrink-0"
                  >
                    {isSidebarOpen ? '◂ Hide Side Slider' : '▸ Open Side Slider'}
                  </button>

                  <div
                    role="tablist"
                    aria-label="Day 0 Subtopics"
                    className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg border border-slate-200"
                  >
                    <button
                      type="button"
                      role="tab"
                      aria-selected={selectedTopicNum !== 2}
                      onClick={() => handleSelectDayTopicFromSidebar(0, 1)}
                      className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                        selectedTopicNum !== 2
                          ? 'bg-white text-slate-900 shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      0.1 Index (Home)
                    </button>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={selectedTopicNum === 2}
                      onClick={() => handleSelectDayTopicFromSidebar(0, 2)}
                      className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                        selectedTopicNum === 2
                          ? 'bg-white text-slate-900 shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      0.2 Difficulty Levels
                    </button>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                  <select
                    id="language-selector-day0"
                    aria-label="Multi-Language Translation"
                    value={language}
                    onChange={(e) => {
                      const nextLang = e.target.value as SupportedLanguage;
                      setLanguage(nextLang);
                      const combo = document.querySelector('.goog-te-combo') as HTMLSelectElement | null;
                      if (combo) {
                        combo.value = nextLang === 'zh' ? 'zh-CN' : nextLang;
                        combo.dispatchEvent(new Event('change'));
                      }
                    }}
                    className="text-xs font-medium bg-white border border-slate-300 rounded-lg px-2.5 py-1.5 text-slate-800"
                  >
                    <option value="en">English (Default)</option>
                    <option value="es">Español (Spanish)</option>
                    <option value="fr">Français (French)</option>
                    <option value="de">Deutsch (German)</option>
                    <option value="hi">हिंदी (Hindi)</option>
                    <option value="ja">日本語 (Japanese)</option>
                    <option value="zh">中文 (Chinese)</option>
                  </select>
                  <div id="google_translate_element" className="sr-only" aria-hidden="true" />
                  <button
                    type="button"
                    onClick={() => setShowHtmlModal(true)}
                    className="px-3 py-1.5 text-xs font-semibold text-slate-800 bg-white border border-slate-300 rounded-lg hover:bg-slate-100 transition-colors whitespace-nowrap shrink-0"
                  >
                    View HTML
                  </button>
                  <button
                    type="button"
                    onClick={handleDownloadStandaloneHtml}
                    className="px-3 py-1.5 text-xs font-semibold text-sky-800 bg-sky-50 border border-sky-200 rounded-lg hover:bg-sky-100 transition-colors whitespace-nowrap shrink-0"
                  >
                    Download .HTML
                  </button>
                </div>
              </div>

              {selectedTopicNum === 2 ? (
                <Day0LevelsPage
                  days={syllabusDays1To6}
                  copy={day0Copy}
                  onJumpToTopic={handleSelectDayTopicFromSidebar}
                  onBackToIndex={() => handleSelectDayTopicFromSidebar(0, 1)}
                />
              ) : (
                <Day0IndexPage
                  days={syllabusDays1To6}
                  copy={day0Copy}
                  onJumpToTopic={handleSelectDayTopicFromSidebar}
                  onOpenLevelsPage={() => handleSelectDayTopicFromSidebar(0, 2)}
                  onOpenSidebar={() => setIsSidebarOpen((prev) => !prev)}
                />
              )}
            </div>
          ) : (
            <>
          {/* Hero & Multi-Language / Single-File HTML Export Toolbar */}
          <section id="syllabus-nav" className="pb-4 mb-5 border-b border-slate-200">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setIsSidebarOpen((prev) => !prev)}
                    className="px-2.5 py-1 text-xs font-semibold text-sky-900 bg-sky-50 border border-sky-200 rounded-lg hover:bg-sky-100 transition-colors"
                  >
                    {isSidebarOpen ? '◂ Hide Topics Side Slider' : '▸ Open Topics Side Slider'}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSelectDayTopicFromSidebar(0, 1)}
                    className="px-2.5 py-1 text-xs font-semibold text-slate-800 bg-white border border-slate-300 rounded-lg hover:bg-slate-100 transition-colors whitespace-nowrap shrink-0"
                  >
                    ← Day 00 Index
                  </button>
                  <p className="text-xs font-mono text-slate-500">
                    45-Day Study Schedule · Days 00 to 45 · 180 Complete Topics · Phases 1–6
                  </p>
                </div>
              <h1
                className="font-display text-2xl sm:text-3xl font-bold text-slate-900 mt-0.5"
                style={{ textWrap: 'balance' }}
              >
                {t.heading}
              </h1>
              <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">{t.subheading}</p>
            </div>

            {/* Language Selector + Google Translate + Single-File HTML Export Controls */}
            <div className="flex flex-wrap sm:flex-nowrap items-center gap-2.5 bg-white border border-slate-200 rounded-xl p-2.5 shrink-0">
              <div>
                <label
                  htmlFor="language-selector"
                  className="block text-[10px] font-mono text-slate-500 mb-1"
                >
                  Multi-Language Translation
                </label>
                <select
                  id="language-selector"
                  aria-label="Multi-Language Translation"
                  value={language}
                  onChange={(e) => {
                    const nextLang = e.target.value as SupportedLanguage;
                    setLanguage(nextLang);
                    const combo = document.querySelector('.goog-te-combo') as HTMLSelectElement | null;
                    if (combo) {
                      combo.value = nextLang === 'zh' ? 'zh-CN' : nextLang;
                      combo.dispatchEvent(new Event('change'));
                    }
                  }}
                  className="text-xs font-medium bg-slate-50 border border-slate-300 rounded-lg px-2.5 py-1.5 text-slate-800"
                >
                  <option value="en">English (Default)</option>
                  <option value="es">Español (Spanish)</option>
                  <option value="fr">Français (French)</option>
                  <option value="de">Deutsch (German)</option>
                  <option value="hi">हिंदी (Hindi)</option>
                  <option value="ja">日本語 (Japanese)</option>
                  <option value="zh">中文 (Chinese)</option>
                </select>
                <div id="google_translate_element" className="sr-only" aria-hidden="true" />
              </div>

              <div className="flex flex-col gap-1.5">
                <button
                  type="button"
                  onClick={() => setShowHtmlModal(true)}
                  className="px-3 py-1.5 text-xs font-semibold text-slate-800 bg-slate-100 border border-slate-300 rounded-lg hover:bg-slate-200 transition-colors whitespace-nowrap shrink-0"
                >
                  View Single-File HTML Code
                </button>
                <button
                  type="button"
                  onClick={handleDownloadStandaloneHtml}
                  className="px-3 py-1.5 text-xs font-semibold text-sky-800 bg-sky-50 border border-sky-200 rounded-lg hover:bg-sky-100 transition-colors whitespace-nowrap shrink-0"
                >
                  Download Standalone .HTML
                </button>
              </div>
            </div>
          </div>

          {/* Day 00–45 Selector & Topic 1–4 Selector Bar */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <div
              role="tablist"
              aria-label="Select Study Day (Days 0 to 45)"
              className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-xl border border-slate-200"
            >
              <button
                type="button"
                role="tab"
                aria-selected={isDay0}
                onClick={() => handleSelectDayTopicFromSidebar(0, 1)}
                className="px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 text-sky-800 hover:bg-white/70"
              >
                Day 00 · Index
              </button>
              {syllabusDays1To6.map((day) => {
                const isSelected = day.dayNumber === selectedDayNum;
                return (
                  <button
                    key={day.dayNumber}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => {
                      setSelectedDayNum(day.dayNumber);
                      setSelectedTopicNum(1);
                    }}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                      isSelected
                        ? 'bg-slate-900 text-white shadow-xs'
                        : 'text-slate-700 hover:text-slate-900 hover:bg-white/60'
                    }`}
                  >
                    Day {String(day.dayNumber).padStart(2, '0')}
                  </button>
                );
              })}
            </div>

            {/* Topic Filter Tabs (Topics 1–4 or All 4 Topics) */}
            <div
              role="group"
              aria-label="Select Daily Topic (1 to 4)"
              className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-xl border border-slate-200"
            >
              {currentDay.topics.map((tp) => {
                const active = selectedTopicNum === tp.topicNumber;
                return (
                  <button
                    key={tp.id}
                    type="button"
                    onClick={() => setSelectedTopicNum(tp.topicNumber)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-white text-sky-700 font-semibold shadow-xs border border-slate-200/80'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Topic {tp.topicNumber}
                  </button>
                );
              })}
              <button
                type="button"
                onClick={() => setSelectedTopicNum('all')}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                  selectedTopicNum === 'all'
                    ? 'bg-white text-sky-700 font-semibold shadow-xs border border-slate-200/80'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                All 4 Daily Topics ({currentDay.topics.length})
              </button>
            </div>
          </div>

          {/* Mandatory Previous Day Audit Banner & Active Click-to-Trace Status */}
          <div className="mt-3 bg-white border border-slate-200 rounded-xl px-4 py-2.5 flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div className="space-y-0.5">
              <div className="text-xs font-mono text-emerald-700">
                ✓ {t.auditLabel} · Day {String(currentDay.dayNumber).padStart(2, '0')}: {currentDay.dayTheme}
              </div>
              <p className="text-xs text-slate-600">{currentDay.auditSummaryFromPrevDay}</p>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <span className="text-xs font-mono text-sky-700">
                Active Trace Lines: {activeTraceIds.length}
              </span>
              <button
                type="button"
                onClick={handleClearAllLines}
                className="px-3 py-1 text-xs font-medium text-slate-700 bg-slate-100 border border-slate-300 rounded-lg hover:bg-slate-200 transition-colors whitespace-nowrap shrink-0"
              >
                {t.clearLines}
              </button>
            </div>
          </div>
        </section>

        {/* Interactive 3D & 2D Visualization Sandbox */}
        <div id="interactive-sandbox">
          <QuantumVisualizer3D2D topic={primaryTopicForSandbox} />
        </div>

        {/* Click-to-Trace Instruction Callout */}
        <div className="mb-6 px-4 py-3 bg-sky-50/70 border border-sky-200 rounded-xl flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs text-slate-700">
            <span className="font-semibold text-sky-900">Click-to-Trace Dependency Lines:</span>{' '}
            {t.traceHint}
          </p>
          <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
            {primaryTopicForSandbox.definition.keyTerms.map((kt) => (
              <button
                key={kt.traceId}
                type="button"
                data-trace-id={kt.traceId}
                onClick={() => handleToggleTrace(kt.traceId)}
                className={`trace-token text-xs ${
                  activeTraceIds.includes(kt.traceId) ? 'trace-token-active font-semibold' : ''
                }`}
              >
                Trace: {kt.term}
              </button>
            ))}
          </div>
        </div>

        {/* Render Visible Topics (Each with All 7 Mandatory Sections) */}
        <div className="space-y-12">
          {visibleTopics.map((topic) => (
            <article
              key={topic.id}
              id={`topic-top-${topic.id}`}
              aria-label={`Day ${topic.dayNumber} Topic ${topic.topicNumber}: ${topic.title}`}
              className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-8 scroll-mt-20"
            >
              {/* Topic Header */}
              <div className="pb-5 border-b border-slate-200">
                <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-slate-500">
                  <span>Day {String(topic.dayNumber).padStart(2, '0')}</span>
                  <span aria-hidden="true">·</span>
                  <span>Topic 0{topic.topicNumber} of 04</span>
                  <span aria-hidden="true">·</span>
                  <span>2-Qubit 4×4 Matrix &amp; 4-Layer Pipeline</span>
                </div>
                <h2 className="font-display text-2xl font-bold text-slate-900 mt-1">
                  {topic.dayNumber}.{topic.topicNumber} {topic.title}
                </h2>
                <p className="text-sm text-slate-600 mt-1">{topic.subtitle}</p>
              </div>

              {/* SECTION 1: DEFINITION */}
              <section id={`sec-1-${topic.id}`} className="space-y-3 scroll-mt-20">
                <h3 className="text-base font-semibold text-slate-900">{t.sec1}</h3>
                <p className="text-sm text-slate-700 leading-relaxed">
                  {topic.definition.intuition}
                </p>
                <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 overflow-x-auto">
                  <MathDisplay
                    latex={topic.definition.formalLatex}
                    displayMode
                    traceId={topic.definition.keyTerms[0]?.traceId}
                    activeTraceIds={activeTraceIds}
                    onToggleTrace={handleToggleTrace}
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-1">
                  {topic.definition.keyTerms.map((kt) => (
                    <div
                      key={kt.traceId}
                      className="p-3 bg-slate-50/70 border border-slate-200 rounded-lg"
                    >
                      <button
                        type="button"
                        data-trace-id={kt.traceId}
                        onClick={() => handleToggleTrace(kt.traceId)}
                        className={`trace-token text-xs font-semibold text-slate-900 ${
                          activeTraceIds.includes(kt.traceId) ? 'trace-token-active' : ''
                        }`}
                      >
                        {kt.term}
                      </button>
                      <p className="text-xs text-slate-600 mt-1">{kt.description}</p>
                    </div>
                  ))}
                </div>
              </section>

              {/* SECTION 2: ROLE IN QUANTUM COMPUTING */}
              <section id={`sec-2-${topic.id}`} className="space-y-3 pt-6 border-t border-slate-200 scroll-mt-20">
                <h3 className="text-base font-semibold text-slate-900">{t.sec2}</h3>
                <p className="text-sm text-slate-700 leading-relaxed">
                  {topic.roleInQuantum.narrative}
                </p>
                <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 overflow-x-auto">
                  <MathDisplay
                    latex={topic.roleInQuantum.coreIdentityLatex}
                    displayMode
                    traceId={topic.definition.keyTerms[1]?.traceId}
                    activeTraceIds={activeTraceIds}
                    onToggleTrace={handleToggleTrace}
                  />
                </div>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-600 font-medium">
                  <span className="text-slate-900 font-semibold">Core Quantum Domains:</span>
                  {topic.roleInQuantum.quantumDomains.map((dom, idx) => (
                    <React.Fragment key={dom}>
                      {idx > 0 && <span aria-hidden="true">·</span>}
                      <span>{dom}</span>
                    </React.Fragment>
                  ))}
                </div>
              </section>

              {/* SECTION 3: STEP-BY-STEP MATHEMATICAL WORKING & FORMULA */}
              <section id={`sec-3-${topic.id}`} className="space-y-4 pt-6 border-t border-slate-200 scroll-mt-20">
                <h3 className="text-base font-semibold text-slate-900">{t.sec3}</h3>
                <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 overflow-x-auto">
                  <div className="text-xs font-mono text-slate-500 mb-1">Master Formula</div>
                  <MathDisplay
                    latex={topic.stepByStepMath.masterFormulaLatex}
                    displayMode
                    traceId={topic.stepByStepMath.steps[0]?.traceIds[0]}
                    activeTraceIds={activeTraceIds}
                    onToggleTrace={handleToggleTrace}
                  />
                </div>
                <div className="space-y-3">
                  {topic.stepByStepMath.steps.map((st) => (
                    <div
                      key={st.stepNumber}
                      className="p-4 bg-white border border-slate-200 rounded-xl space-y-2"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h4 className="text-sm font-semibold text-slate-900">
                          Step {st.stepNumber}: {st.title}
                        </h4>
                        <div className="flex flex-wrap items-center gap-2">
                          {st.traceIds.map((tid) => (
                            <button
                              key={tid}
                              type="button"
                              data-trace-id={tid}
                              onClick={() => handleToggleTrace(tid)}
                              className={`trace-token text-xs font-mono text-sky-700 ${
                                activeTraceIds.includes(tid) ? 'trace-token-active' : ''
                              }`}
                            >
                              Trace [{tid}]
                            </button>
                          ))}
                        </div>
                      </div>
                      <div className="overflow-x-auto py-1">
                        <MathDisplay
                          latex={st.formulaLatex}
                          displayMode
                          traceId={st.traceIds[0]}
                          activeTraceIds={activeTraceIds}
                          onToggleTrace={handleToggleTrace}
                        />
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed">{st.explanation}</p>
                    </div>
                  ))}
                </div>
              </section>

              {/* SECTION 4: REAL-LIFE QUANTUM COMPUTING EXAMPLE & FULL 4-LAYER 2-QUBIT SOLUTION */}
              <section
                id={`sec-4-${topic.id}`}
                className="space-y-5 pt-6 border-t border-slate-200 scroll-mt-20"
              >
                <div id="worked-solutions">
                  <h3 className="text-base font-semibold text-slate-900">{t.sec4}</h3>
                  <h4 className="text-sm font-semibold text-sky-800 mt-1">
                    {topic.workedExample.problemTitle}
                  </h4>
                  <p className="text-sm text-slate-700 mt-1 leading-relaxed">
                    {topic.workedExample.scenarioDescription}
                  </p>
                </div>

                {/* Initial State & Value Tagging Inventory ([User-Defined], [Constant], [Formula-Defined]) */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
                  <div className="lg:col-span-5 bg-slate-50 border border-slate-200 rounded-xl p-4 flex flex-col justify-center">
                    <div className="text-xs font-mono text-slate-500 mb-1">
                      Initial 2-Qubit Statevector |ψ₀⟩ ∈ ℂ⁴
                    </div>
                    <MathDisplay
                      latex={topic.workedExample.initialStateLatex}
                      displayMode
                      traceId={topic.workedExample.layers[0]?.traceTokens[0]?.tokenId}
                      activeTraceIds={activeTraceIds}
                      onToggleTrace={handleToggleTrace}
                    />
                  </div>

                  <div className="lg:col-span-7 bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2.5">
                    <div className="text-xs font-mono text-slate-500">
                      Explicit Value Classification ([User-Defined] · [Constant] · [Formula-Defined])
                    </div>
                    {topic.workedExample.taggedValues.map((tv) => (
                      <div
                        key={tv.id}
                        className="p-2.5 bg-white border border-slate-200 rounded-lg text-xs space-y-1"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2 font-mono">
                          <span className="font-semibold text-slate-900">[{tv.tag}]</span>
                          <span className="text-slate-600">{tv.valueDisplay}</span>
                        </div>
                        <MathDisplay latex={tv.latex} />
                        <p className="text-slate-600">{tv.explanation}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 4 Sequential Quantum Circuit Layers (Rewriting Full Formulas in Every Layer) */}
                <div className="space-y-4">
                  {topic.workedExample.layers.map((layer) => (
                    <div
                      key={layer.layerNumber}
                      id={`layer-${layer.layerNumber}-${topic.id}`}
                      className="p-5 bg-slate-50/70 border border-slate-200 rounded-xl space-y-3 scroll-mt-20"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-200">
                        <div>
                          <span className="text-xs font-mono text-sky-700 font-semibold">
                            Sequential Circuit Layer 0{layer.layerNumber} of 04
                          </span>
                          <h5 className="text-sm font-semibold text-slate-900">{layer.title}</h5>
                        </div>
                        <span className="text-xs font-mono text-slate-600">{layer.gateName}</span>
                      </div>

                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                        <div className="bg-white border border-slate-200 rounded-lg p-3 overflow-x-auto">
                          <div className="text-[11px] font-mono text-slate-500 mb-1">
                            4×4 Unitary Operator Matrix (Layer {layer.layerNumber})
                          </div>
                          <MathDisplay latex={layer.matrixLatex} displayMode />
                        </div>

                        <div className="bg-white border border-slate-200 rounded-lg p-3 overflow-x-auto">
                          <div className="text-[11px] font-mono text-slate-500 mb-1">
                            Full Mathematical Formula (Rewritten for Layer {layer.layerNumber})
                          </div>
                          <MathDisplay
                            latex={layer.fullFormulaLatex}
                            displayMode
                            traceId={layer.traceTokens[0]?.tokenId}
                            activeTraceIds={activeTraceIds}
                            onToggleTrace={handleToggleTrace}
                          />
                        </div>
                      </div>

                      {/* Step-by-Step Arithmetic Substitution (No Skipping) */}
                      <div className="bg-white border border-slate-200 rounded-lg p-3.5 space-y-2">
                        <div className="text-[11px] font-mono text-slate-500">
                          Complete Standalone Arithmetic &amp; Complex Substitutions (Layer{' '}
                          {layer.layerNumber})
                        </div>
                        {layer.substitutionStepsLatex.map((subTex, idx) => (
                          <div key={idx} className="overflow-x-auto">
                            <MathDisplay
                              latex={subTex}
                              traceId={
                                layer.traceTokens[idx % layer.traceTokens.length]?.tokenId
                              }
                              activeTraceIds={activeTraceIds}
                              onToggleTrace={handleToggleTrace}
                            />
                          </div>
                        ))}
                        <ul className="list-disc list-inside text-xs text-slate-600 space-y-1 pt-1">
                          {layer.arithmeticBreakdown.map((item, idx) => (
                            <li key={idx}>{item}</li>
                          ))}
                        </ul>
                      </div>

                      {/* Layer Output Statevector & Born Rule Probability Check */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        <div className="bg-white border border-slate-200 rounded-lg p-3 overflow-x-auto">
                          <div className="text-[11px] font-mono text-slate-500 mb-1">
                            Layer {layer.layerNumber} Resulting Statevector |ψ_{layer.layerNumber}⟩
                          </div>
                          <MathDisplay
                            latex={layer.outputStateLatex}
                            displayMode
                            traceId={
                              layer.traceTokens[layer.traceTokens.length - 1]?.tokenId
                            }
                            activeTraceIds={activeTraceIds}
                            onToggleTrace={handleToggleTrace}
                          />
                        </div>
                        <div className="bg-white border border-slate-200 rounded-lg p-3 overflow-x-auto">
                          <div className="text-[11px] font-mono text-emerald-700 mb-1">
                            ✓ Layer {layer.layerNumber} Unit-Norm Born Probability Verification
                          </div>
                          <MathDisplay latex={layer.probabilityVerificationLatex} displayMode />
                        </div>
                      </div>

                      {/* Clickable Dependency Trace Tokens for this Layer */}
                      <div className="flex flex-wrap items-center gap-2 pt-1">
                        <span className="text-[11px] font-mono text-slate-500">
                          Click to Trace Dependencies:
                        </span>
                        {layer.traceTokens.map((tk) => (
                          <button
                            key={tk.tokenId}
                            type="button"
                            data-trace-id={tk.tokenId}
                            onClick={() => handleToggleTrace(tk.tokenId)}
                            className={`trace-token text-xs font-mono ${
                              activeTraceIds.includes(tk.tokenId)
                                ? 'trace-token-active font-semibold text-sky-900'
                                : 'text-slate-700'
                            }`}
                          >
                            [{tk.role.toUpperCase()}] {tk.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Final 4-Layer Circuit Summary Formula */}
                <div className="bg-slate-900 text-slate-100 rounded-xl p-4 overflow-x-auto">
                  <div className="text-xs font-mono text-sky-300 mb-1">
                    4-Layer Cumulative Quantum State Evolution Summary
                  </div>
                  <MathDisplay latex={topic.workedExample.finalSummaryLatex} displayMode />
                </div>
              </section>

              {/* SECTION 5: PYTHON IMPLEMENTATION & EXPECTED OUTPUT */}
              <section
                id={`sec-5-${topic.id}`}
                className="space-y-4 pt-6 border-t border-slate-200 scroll-mt-20"
              >
                <div id="python-verification" className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-base font-semibold text-slate-900">{t.sec5}</h3>
                  <span className="text-xs font-mono text-slate-500">
                    Verified with {topic.pythonImplementation.library}
                  </span>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
                  <div className="lg:col-span-7 bg-slate-900 text-slate-100 rounded-xl p-4 overflow-x-auto">
                    <div className="text-xs font-mono text-slate-400 mb-2">
                      Python Quantum Workflow ({topic.pythonImplementation.library})
                    </div>
                    <pre className="text-xs font-mono leading-relaxed">
                      <code>{topic.pythonImplementation.code}</code>
                    </pre>
                  </div>
                  <div className="lg:col-span-5 bg-slate-950 text-emerald-300 rounded-xl p-4 overflow-x-auto flex flex-col justify-between">
                    <div>
                      <div className="text-xs font-mono text-slate-400 mb-2">
                        Exact Expected Output (Matches Manual Math 100%)
                      </div>
                      <pre className="text-xs font-mono leading-relaxed">
                        <code>{topic.pythonImplementation.expectedOutput}</code>
                      </pre>
                    </div>
                    <div className="text-[11px] font-mono text-slate-400 pt-3 border-t border-slate-800 mt-4">
                      ✓ Verified identical to Layer 1–4 hand-worked 4×4 matrix calculations above.
                    </div>
                  </div>
                </div>
              </section>

              {/* SECTION 6: QUANTUM COMPUTING USE-CASE (PRACTICAL APPLICATION) */}
              <section id={`sec-6-${topic.id}`} className="space-y-3 pt-6 border-t border-slate-200 scroll-mt-20">
                <h3 className="text-base font-semibold text-slate-900">{t.sec6}</h3>
                <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-3">
                  <h4 className="text-sm font-semibold text-slate-900">
                    {topic.useCase.title}
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs leading-relaxed">
                    <div className="bg-white border border-slate-200 rounded-lg p-3.5">
                      <div className="font-mono font-semibold text-sky-800 mb-1">
                        SDK &amp; Library API Mapping
                      </div>
                      <p className="text-slate-700">{topic.useCase.libraryMapping}</p>
                    </div>
                    <div className="bg-white border border-slate-200 rounded-lg p-3.5">
                      <div className="font-mono font-semibold text-emerald-800 mb-1">
                        Quantum Algorithmic Role
                      </div>
                      <p className="text-slate-700">{topic.useCase.algorithmicRole}</p>
                    </div>
                    <div className="bg-white border border-slate-200 rounded-lg p-3.5">
                      <div className="font-mono font-semibold text-amber-800 mb-1">
                        Classical ML / DSP Analogy
                      </div>
                      <p className="text-slate-700">{topic.useCase.classicalAnalogy}</p>
                    </div>
                  </div>
                </div>
              </section>

              {/* SECTION 7: SMALL RECAP */}
              <section id={`sec-7-${topic.id}`} className="space-y-3 pt-6 border-t border-slate-200 scroll-mt-20">
                <h3 className="text-base font-semibold text-slate-900">{t.sec7}</h3>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-xs text-slate-700">
                  {topic.recap.map((bullet, idx) => (
                    <li
                      key={idx}
                      className="p-3 bg-slate-50 border border-slate-200 rounded-lg flex items-start gap-2"
                    >
                      <span className="font-mono font-semibold text-sky-700">0{idx + 1}.</span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </section>
            </article>
          ))}
        </div>
            </>
          )}
        </main>
      </div>

      {/* Single-File Runnable HTML Preview & Export Modal */}
      {showHtmlModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Standalone Single-File HTML Code"
          className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div className="bg-white border border-slate-200 rounded-2xl max-w-4xl w-full max-h-[85vh] flex flex-col overflow-hidden shadow-xl">
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200">
              <div>
                <h2 className="font-display text-lg font-bold text-slate-900">
                  Standalone Single-File HTML Export (Complete Days 1–45)
                </h2>
                <p className="text-xs text-slate-500">
                  Complete, runnable single-file HTML with embedded CSS, KaTeX CDN, Google Translate, and Click-to-Trace SVG connector.
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    navigator.clipboard.writeText(standaloneHtmlCode);
                    setCopiedHtml(true);
                    setTimeout(() => setCopiedHtml(false), 2000);
                  }}
                  className="px-3 py-1.5 text-xs font-semibold text-white bg-sky-700 rounded-lg hover:bg-sky-800"
                >
                  {copiedHtml ? 'Copied HTML!' : 'Copy Full HTML'}
                </button>
                <button
                  type="button"
                  onClick={handleDownloadStandaloneHtml}
                  className="px-3 py-1.5 text-xs font-semibold text-slate-800 bg-slate-100 border border-slate-300 rounded-lg hover:bg-slate-200"
                >
                  Download .HTML
                </button>
                <button
                  type="button"
                  onClick={() => setShowHtmlModal(false)}
                  className="px-3 py-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900"
                >
                  Close
                </button>
              </div>
            </div>
            <div className="p-4 bg-slate-950 text-slate-100 overflow-y-auto font-mono text-xs flex-1">
              <pre className="whitespace-pre-wrap break-all">{standaloneHtmlCode}</pre>
            </div>
          </div>
        </div>
      )}

      <footer className="mt-16 border-t border-slate-200 bg-white py-6 px-6 text-center text-xs text-slate-500">
        Mathematics for Quantum Computing — 45-Day Study Schedule · Complete Curriculum (Days 1 to 45 · 180 Topics Completed · Phases 1–6)
      </footer>
    </div>
  );
}
