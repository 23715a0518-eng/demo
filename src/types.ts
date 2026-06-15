export type ThemeStatus = 'Not Started' | 'In Progress' | 'Completed';

export type PnLRow = {
  id: string;
  description: string;
  quantity: number;
  unitPrice: number;
};

export type ActivityEvidence = {
  id: string;
  label: string;
  completed: boolean;
  response: string;
  attachment?: string;
};

export type ThemeState = {
  id: string;
  title: string;
  tagline: string;
  level: number;
  category: string;
  xp: number;
  description: string;
  status: ThemeStatus;
  progress: number;
  introduction: string;
  objectives: string[];
  outcomes: string[];
  instructions: string[];
  resources: { label: string; url: string }[];
  overviewCompleted: boolean;
  activitiesCompleted: boolean;
  pnlCompleted: boolean;
  reflectionCompleted: boolean;
  parentReviewCompleted: boolean;
  overview: {
    notes: string;
    checked: boolean;
  };
  activities: {
    items: ActivityEvidence[];
  };
  pnl: {
    income: PnLRow[];
    expenses: PnLRow[];
    notes: string;
  };
  reflection: {
    proud: string;
    challenging: string;
    differently: string;
    lesson: string;
    skills: string[];
  };
  parentReview: {
    score: number;
    rating: number;
    money: number;
    customMoney: string;
    date: string;
    signature: string;
    feedback: string;
    approved: boolean;
  };
};

export type EducationStore = {
  themes: ThemeState[];
  totalXp: number;
  setTheme: (id: string, patch: Partial<ThemeState>) => void;
  updateTheme: (id: string, callback: (theme: ThemeState) => ThemeState) => void;
  recalculateProgress: (id: string) => void;
  reset: () => void;
  saveAll: () => void;
};
