export type Difficulty = 'beginner' | 'intermediate' | 'advanced';

export type Puzzle = {
  id: string;
  title: string;
  theme: string;
  difficulty: Difficulty;
  fen: string;
  solution: string[];
  description: string;
  hint?: string;
};

export type LessonSection = {
  heading: string;
  body: string;
};

export type Lesson = {
  id: string;
  title: string;
  summary: string;
  difficulty: Difficulty;
  durationMinutes: number;
  sections: LessonSection[];
};
