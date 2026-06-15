import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { EducationStore, ThemeState } from '../types';

const defaultThemes: ThemeState[] = [
  {
    id: 'tutoring',
    title: 'Online Tutoring Service',
    tagline: 'Teach what you know!',
    level: 16,
    category: 'Education',
    xp: 110,
    description: 'Launch a student tutoring business by planning lessons, tracking income, and reflecting on your learning.',
    status: 'Not Started',
    progress: 0,
    introduction: 'Build an online tutoring service that helps students improve their grades with structured lessons.',
    objectives: ['Design your tutoring offer', 'Track your customer and income plan', 'Reflect on learning outcomes'],
    outcomes: ['Develop teaching confidence', 'Practice planning and communication', 'Build financial awareness'],
    instructions: ['Read the theme introduction', 'Complete the activity checklist', 'Open the P&L calculator and record your numbers', 'Answer the reflection questions', 'Invite a parent to review your work'],
    resources: [
      { label: 'Tutor lesson planner', url: 'https://example.com/tutor-planner.pdf' },
      { label: 'Tutoring checklist', url: 'https://example.com/checklist.pdf' },
      { label: 'Savings tracker', url: 'https://example.com/savings-guide.pdf' },
    ],
    overviewCompleted: false,
    activitiesCompleted: false,
    pnlCompleted: false,
    reflectionCompleted: false,
    parentReviewCompleted: false,
    overview: {
      notes: '',
      checked: false,
    },
    activities: {
      items: [
        { id: 'activity-1', label: 'Write your tutoring subject and target student profile', completed: false, response: '' },
        { id: 'activity-2', label: 'Plan your first lesson outline', completed: false, response: '' },
        { id: 'activity-3', label: 'Share your tutoring plan or notes', completed: false, response: '' },
      ],
    },
    pnl: {
      income: [
        { id: 'income-1', description: 'Lesson session', quantity: 0, unitPrice: 0 },
      ],
      expenses: [
        { id: 'expense-1', description: 'Materials', quantity: 0, unitPrice: 0 },
      ],
      notes: '',
    },
    reflection: {
      proud: '',
      challenging: '',
      differently: '',
      lesson: '',
      skills: [],
    },
    parentReview: {
      score: 75,
      rating: 3,
      money: 200,
      customMoney: '',
      date: new Date().toISOString().split('T')[0],
      signature: '',
      feedback: '',
      approved: false,
    },
  },
  {
    id: 'cooking',
    title: 'Cooking Class Studio',
    tagline: 'Cook, teach, earn!',
    level: 28,
    category: 'Education',
    xp: 115,
    description: 'Create a cooking class business experience, manage costs, and share your learning with families.',
    status: 'Not Started',
    progress: 0,
    introduction: 'Build a cooking class studio theme that helps you practice planning and profit tracking.',
    objectives: ['Choose a recipe offering', 'Calculate menu costs', 'Gather feedback from your class'],
    outcomes: ['Improve creativity', 'Strengthen planning skills', 'Use financial tools to measure success'],
    instructions: ['Review the class studio steps', 'Complete the activity checklist', 'Add income and expenses in the P&L statement', 'Reflect on your class results', 'Bring a parent review to completion'],
    resources: [
      { label: 'Recipe cost calculator', url: 'https://example.com/recipe-calculator.pdf' },
      { label: 'Class promotion guide', url: 'https://example.com/promotion-tips.pdf' },
    ],
    overviewCompleted: false,
    activitiesCompleted: false,
    pnlCompleted: false,
    reflectionCompleted: false,
    parentReviewCompleted: false,
    overview: {
      notes: '',
      checked: false,
    },
    activities: {
      items: [
        { id: 'activity-1', label: 'Describe your cooking class concept', completed: false, response: '' },
        { id: 'activity-2', label: 'List the ingredients and equipment required', completed: false, response: '' },
        { id: 'activity-3', label: 'Share a photo or plan from your recipe preparation', completed: false, response: '' },
      ],
    },
    pnl: {
      income: [{ id: 'income-1', description: 'Class ticket', quantity: 0, unitPrice: 0 }],
      expenses: [{ id: 'expense-1', description: 'Ingredients', quantity: 0, unitPrice: 0 }],
      notes: '',
    },
    reflection: {
      proud: '',
      challenging: '',
      differently: '',
      lesson: '',
      skills: [],
    },
    parentReview: {
      score: 75,
      rating: 3,
      money: 200,
      customMoney: '',
      date: new Date().toISOString().split('T')[0],
      signature: '',
      feedback: '',
      approved: false,
    },
  },
  {
    id: 'language',
    title: 'Language & Communication',
    tagline: 'Speak it, earn it!',
    level: 31,
    category: 'Education',
    xp: 105,
    description: 'Develop a communication skill theme with lessons, resources, and a review system.',
    status: 'Not Started',
    progress: 0,
    introduction: 'Create a language and communication theme that teaches others through structured activities.',
    objectives: ['Choose a language skill focus', 'Plan activities to help other learners', 'Collect feedback and reflect'],
    outcomes: ['Improve communication skills', 'Practice planning and teaching', 'Explore leadership through learning design'],
    instructions: ['Read the introduction carefully', 'Complete the activities and evidence items', 'Use the financial tab to model costs and value', 'Answer the reflection prompts', 'Finish with a parent review'],
    resources: [
      { label: 'Language lesson template', url: 'https://example.com/language-template.pdf' },
      { label: 'Communication checklist', url: 'https://example.com/communication-checklist.pdf' },
    ],
    overviewCompleted: false,
    activitiesCompleted: false,
    pnlCompleted: false,
    reflectionCompleted: false,
    parentReviewCompleted: false,
    overview: {
      notes: '',
      checked: false,
    },
    activities: {
      items: [
        { id: 'activity-1', label: 'Define your language or communication lesson goal', completed: false, response: '' },
        { id: 'activity-2', label: 'Write a short script or activity plan', completed: false, response: '' },
        { id: 'activity-3', label: 'Share your teaching plan or notes', completed: false, response: '' },
      ],
    },
    pnl: {
      income: [{ id: 'income-1', description: 'Lesson package', quantity: 0, unitPrice: 0 }],
      expenses: [{ id: 'expense-1', description: 'Materials', quantity: 0, unitPrice: 0 }],
      notes: '',
    },
    reflection: {
      proud: '',
      challenging: '',
      differently: '',
      lesson: '',
      skills: [],
    },
    parentReview: {
      score: 75,
      rating: 3,
      money: 200,
      customMoney: '',
      date: new Date().toISOString().split('T')[0],
      signature: '',
      feedback: '',
      approved: false,
    },
  },
];

const calculateProgress = (theme: ThemeState): number => {
  const count = [
    theme.overviewCompleted,
    theme.activitiesCompleted,
    theme.pnlCompleted,
    theme.reflectionCompleted,
    theme.parentReviewCompleted,
  ].filter(Boolean).length;
  return Math.round((count / 5) * 100);
};

const getStatus = (theme: ThemeState): ThemeState['status'] => {
  if (theme.overviewCompleted && theme.activitiesCompleted && theme.pnlCompleted && theme.reflectionCompleted && theme.parentReviewCompleted) {
    return 'Completed';
  }
  if (theme.progress > 0) {
    return 'In Progress';
  }
  return 'Not Started';
};

export const useEducationStore = create<EducationStore>()(
  persist(
    (set, get) => ({
      themes: defaultThemes.map((theme) => ({ ...theme, progress: 0, status: 'Not Started' })),
      totalXp: 0,
      setTheme: (id, patch) =>
        set((state) => ({
          themes: state.themes.map((theme) => (theme.id === id ? { ...theme, ...patch } : theme)),
        })),
      updateTheme: (id, callback) =>
        set((state) => ({
          themes: state.themes.map((theme) => (theme.id === id ? callback(theme) : theme)),
        })),
      recalculateProgress: (id) => {
        set((state) => {
          const themes = state.themes.map((theme) => {
            if (theme.id !== id) return theme;
            const updated = {
              ...theme,
              progress: calculateProgress(theme),
              status: getStatus(theme),
            };
            return updated;
          });
          const totalXp = themes.reduce((sum, theme) => sum + (theme.status === 'Completed' ? theme.xp : 0), 0);
          return { themes, totalXp };
        });
      },
      reset: () => ({ themes: defaultThemes.map((theme) => ({ ...theme, progress: 0, status: 'Not Started' })), totalXp: 0 }),
      saveAll: () => {
        const state = get();
        localStorage.setItem('education-app-state', JSON.stringify({ themes: state.themes, totalXp: state.totalXp }));
      },
    }),
    {
      name: 'education-app-state',
      partialize: (state) => ({ themes: state.themes, totalXp: state.totalXp }),
    }
  )
);
