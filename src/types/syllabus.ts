export type ValueTagType = 'User-Defined' | 'Constant' | 'Formula-Defined';

export interface TaggedValue {
  id: string;
  symbol: string;
  latex: string;
  valueDisplay: string;
  tag: ValueTagType;
  explanation: string;
}

export interface SolutionLayer {
  layerNumber: number;
  title: string;
  gateName: string;
  matrixLatex: string;
  fullFormulaLatex: string;
  substitutionStepsLatex: string[];
  arithmeticBreakdown: string[];
  outputStateLatex: string;
  probabilityVerificationLatex: string;
  traceTokens: {
    tokenId: string;
    label: string;
    latex: string;
    role: 'input' | 'operator' | 'intermediate' | 'output';
  }[];
}

export interface WorkedExample {
  problemTitle: string;
  scenarioDescription: string;
  initialStateLatex: string;
  taggedValues: TaggedValue[];
  layers: SolutionLayer[];
  finalSummaryLatex: string;
}

export interface SyllabusTopic {
  id: string;
  dayNumber: number;
  topicNumber: number;
  title: string;
  subtitle: string;
  definition: {
    intuition: string;
    formalLatex: string;
    keyTerms: { term: string; traceId: string; description: string }[];
  };
  roleInQuantum: {
    narrative: string;
    quantumDomains: string[];
    coreIdentityLatex: string;
  };
  stepByStepMath: {
    masterFormulaLatex: string;
    steps: {
      stepNumber: number;
      title: string;
      formulaLatex: string;
      explanation: string;
      traceIds: string[];
    }[];
  };
  workedExample: WorkedExample;
  pythonImplementation: {
    library: string;
    code: string;
    expectedOutput: string;
  };
  useCase: {
    title: string;
    libraryMapping: string;
    algorithmicRole: string;
    classicalAnalogy: string;
  };
  recap: string[];
  visualizationConfig: {
    mode: 'bloch-complex' | 'unit-circle-phase' | 'argand-arithmetic' | 'euler-roots' | 'reversible-modular' | 'shor-periodicity';
    defaultTheta: number;
    defaultPhi: number;
    defaultRadius: number;
    modBase?: number;
    modN?: number;
    caption: string;
  };
}

export interface DayModule {
  dayNumber: number;
  phaseTitle: string;
  dayTheme: string;
  auditSummaryFromPrevDay: string;
  topics: SyllabusTopic[];
}
