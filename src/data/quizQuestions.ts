export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctIndex: number;
}

export const quizQuestions: QuizQuestion[] = [
  {
    id: 1,
    question: "What does HTML stand for?",
    options: [
      "Hyper Text Markup Language",
      "High Tech Modern Language",
      "Hyper Transfer Markup Language",
      "Home Tool Markup Language",
    ],
    correctIndex: 0,
  },
  {
    id: 2,
    question: "Which CSS property controls the text size?",
    options: ["text-style", "font-size", "text-size", "font-style"],
    correctIndex: 1,
  },
  {
    id: 3,
    question: "Which language runs in a web browser?",
    options: ["Java", "C", "Python", "JavaScript"],
    correctIndex: 3,
  },
  {
    id: 4,
    question: "What does CSS stand for?",
    options: [
      "Creative Style Sheets",
      "Cascading Style Sheets",
      "Computer Style Sheets",
      "Colorful Style Sheets",
    ],
    correctIndex: 1,
  },
  {
    id: 5,
    question: "Which HTML element is used for the largest heading?",
    options: ["<heading>", "<h6>", "<head>", "<h1>"],
    correctIndex: 3,
  },
  {
    id: 6,
    question: "What is the correct syntax for referring to an external script?",
    options: [
      '<script href="app.js">',
      '<script name="app.js">',
      '<script src="app.js">',
      '<script file="app.js">',
    ],
    correctIndex: 2,
  },
  {
    id: 7,
    question: "Which operator is used to assign a value in JavaScript?",
    options: ["==", "=", "-", "*"],
    correctIndex: 1,
  },
  {
    id: 8,
    question: "Which HTML attribute specifies an alternate text for an image?",
    options: ["title", "src", "alt", "longdesc"],
    correctIndex: 2,
  },
  {
    id: 9,
    question: "How do you create a function in JavaScript?",
    options: [
      "function = myFunction()",
      "function myFunction()",
      "function:myFunction()",
      "create myFunction()",
    ],
    correctIndex: 1,
  },
  {
    id: 10,
    question: "Which property is used to change the background color in CSS?",
    options: ["bgcolor", "color", "background-color", "background"],
    correctIndex: 2,
  },
];
