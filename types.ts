
export enum Language {
  BLOCKS = 'Blocks',
  PYTHON = 'Python',
  C = 'C',
  CPP = 'C++',
  JAVA = 'Java',
  HTML = 'HTML',
  CSS = 'CSS',
  JS = 'JavaScript',
  REACT = 'React'
}

export interface User {
  name: string;
  avatarColor: string;
  avatarAccessory: string;
  avatarEyes: string;
  avatarMouth: string;
  xp: number;
  level: number;
  streak: number;
  coins: number;
  completedLessons: string[];
  friends: string[];
  lastSpinDate: string | null; // ISO Date string
  championshipWins: number;
  themePreference: 'light' | 'dark';
  isMuted: boolean;
}

export interface Lesson {
  id: string;
  title: string;
  language: Language;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced' | 'Master';
  description: string;
  conceptHTML: string; // Educational content before the task
  initialCode: string;
  solutionCriteria: string; // Plain text description for the AI to check
  solutionCode: string; // The correct code
  xpReward: number;
  coinReward: number;
}

export interface RobotState {
  emotion: 'happy' | 'thinking' | 'confused' | 'excited' | 'idle';
  message: string;
  isVisible: boolean;
}

export interface LeaderboardEntry {
  id: string;
  name: string;
  xp: number;
  avatarColor: string;
  isFriend: boolean;
}
