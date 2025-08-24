import { Play, Pause, RotateCcw, Zap, Atom, BookOpen, ChevronRight, ChevronLeft } from 'lucide-react';

export const elements = {
  hydrogen: { protons: 1, neutrons: 0, electrons: 1, name: 'Hydrogen', symbol: 'H' },
  helium: { protons: 2, neutrons: 2, electrons: 2, name: 'Helium', symbol: 'He' },
  lithium: { protons: 3, neutrons: 4, electrons: 3, name: 'Lithium', symbol: 'Li' },
  carbon: { protons: 6, neutrons: 6, electrons: 6, name: 'Carbon', symbol: 'C' },
  oxygen: { protons: 8, neutrons: 8, electrons: 8, name: 'Oxygen', symbol: 'O' },
  neon: { protons: 10, neutrons: 10, electrons: 10, name: 'Neon', symbol: 'Ne' }
};

export const sections = [
  { title: 'Introduction to Atoms', icon: BookOpen },
  { title: 'Atomic Components', icon: Atom },
  { title: 'Interactive Atom Builder', icon: Zap },
  { title: 'Knowledge Check', icon: BookOpen }
];

export const quizQuestions = [
  {
    question: "What is the charge of a proton?",
    options: ["Positive", "Negative", "Neutral", "Variable"],
    correct: 0
  },
  {
    question: "Where are electrons located in an atom?",
    options: ["In the nucleus", "Around the nucleus", "Inside protons", "Inside neutrons"],
    correct: 1
  },
  {
    question: "What determines the atomic number of an element?",
    options: ["Number of neutrons", "Number of electrons", "Number of protons", "Total mass"],
    correct: 2
  }
];
