// ─── Project Case Study Type System ───

export interface CodeExample {
  language: string;
  label: string;
  code: string;
  explanation: string;
}

export interface TechnicalSection {
  title: string;
  content: string[];
  codeExample?: CodeExample;
}

export interface ArchitectureNode {
  label: string;
  description?: string;
}

export interface ArchitectureFlow {
  title: string;
  nodes: ArchitectureNode[];
}

export interface EREntity {
  id: string;
  name: string;
  kind: 'User' | 'Frontend' | 'Service' | 'Database' | 'External' | 'AI Model';
  summary: string;
  occupiedBy: string[];
}

export interface ERRelation {
  from: string;
  to: string;
  cardinality: string;
  action: string;
}

export interface ERArchitecture {
  plainEnglishSummary: string;
  entities: EREntity[];
  relations: ERRelation[];
}

export interface EngineeringDecision {
  question: string;
  answer: string;
}

export interface Challenge {
  challenge: string;
  solution: string;
}

export interface FlowStep {
  label: string;
  description?: string;
}

export interface TechCategory {
  category: string;
  items: string[];
}

export interface ArchitectureTreeNode {
  name: string;
  badge?: string;
  description?: string;
  children?: ArchitectureTreeNode[];
}

export interface Project {
  id: number;
  slug: string;
  title: string;
  subtitle: string;
  role: string;
  domain: string;
  platform: string;
  stackSummary: string;
  heroImage?: string;
  github?: string;
  liveDemo?: string;

  plainEnglishOverview?: string;
  overview: string[];
  problem: string[];
  goals: string[];
  myRole: string[];

  erArchitecture?: ERArchitecture;
  architectureFlows: ArchitectureFlow[];
  architectureDescription?: string;
  architectureTree?: ArchitectureTreeNode;

  technicalSections: TechnicalSection[];
  engineeringDecisions: EngineeringDecision[];
  challenges: Challenge[];

  endToEndFlow: FlowStep[];

  techStack: TechCategory[];

  outcome: string[];
  learnings: string[];
}
