export interface EmailAngle {
  name: string;
  description: string;
  openingLine: string;
  subjectLine: string;
}

export interface QuickWin {
  title: string;
  description: string;
}

export interface AnalysisResult {
  company: string;
  productDescription: string;
  targetAudience: string;
  valueProposition: string;
  angles: EmailAngle[];
  quickWins: QuickWin[];
}

export interface LoadingStep {
  text: string;
  completed: boolean;
}
