export const SUBJECTS = [
  { key: "aptitude", label: "Aptitude", max: 100, accent: "bg-sky-500" },
  { key: "maths", label: "Mathematics", max: 60, accent: "bg-emerald-500" },
  { key: "physics", label: "Physics", max: 20, accent: "bg-amber-500" },
  { key: "chemistry", label: "Chemistry", max: 20, accent: "bg-rose-500" }
];

export const SUBJECT_DISTRIBUTION = {
  aptitude: 0.4,
  maths: 0.3,
  physics: 0.15,
  chemistry: 0.15
};

export const MODE_PRESETS = {
  easy: { totalQuestions: 50, difficulty: "easy" },
  medium: { totalQuestions: 100, difficulty: "medium" },
  hard: { totalQuestions: 200, difficulty: "hard" },
  mixed: { totalQuestions: 100, difficulty: "mixed" }
};

export const STUDY_MATERIALS = [
  {
    key: "aptitude",
    label: "Aptitude",
    files: [
      {
        id: "apt-1",
        title: "500 Campus Interview Aptitude Questions",
        file: "/pdfs/APTITUDE/500 campus interview aptitude questions with answers (1).pdf"
      }
    ]
  },
  {
    key: "maths",
    label: "Maths",
    files: [
      {
        id: "math-1",
        title: "JEE Mains 28 January 2025 Morning Shift",
        file: "/pdfs/JEEE 2021 and 2025/JEE Mains Question Paper 28 January 2025 Morning Shift – PDF with Solution.pdf"
      },
      {
        id: "math-2",
        title: "JEE Mains 29 January 2025 Morning Shift",
        file: "/pdfs/JEEE 2021 and 2025 (2)/JEE Mains Question Paper 29 January 2025 Morning Shift – PDF with Solution.pdf"
      },
      {
        id: "math-3",
        title: "JEE Mains 04 April 2025 Morning Shift",
        file: "/pdfs/JEEE 2025/JEE Mains Question Paper 04 April 2025 Morning Shift – PDF with Solution.pdf"
      }
    ]
  },
  {
    key: "physics",
    label: "Physics",
    files: [
      {
        id: "phy-1",
        title: "JEE Mains 27 August 2021 Evening Shift",
        file: "/pdfs/JEEE 2021 and 2025/JEE Mains Question Paper 27 August 2021 Evening Shift – PDF with Solution.pdf"
      },
      {
        id: "phy-2",
        title: "JEE Mains 31 August 2021 Evening Shift",
        file: "/pdfs/JEEE 2021 and 2025 (2)/JEE Mains Question Paper 31 August 2021 Evening Shift – PDF with Solution.pdf"
      },
      {
        id: "phy-3",
        title: "JEE Mains 22 January 2025 Evening Shift",
        file: "/pdfs/JEEE 2025/JEE Mains Question Paper 22 January 2025 Evening Shift – PDF with Solution.pdf"
      }
    ]
  },
  {
    key: "chemistry",
    label: "Chemistry",
    files: [
      {
        id: "chem-1",
        title: "JEE Mains 26 August 2021 Morning Shift",
        file: "/pdfs/JEEE 2021 and 2025/JEE Mains Question Paper 26 August 2021 Morning Shift – PDF with Solution.pdf"
      },
      {
        id: "chem-2",
        title: "JEE Mains 31 August 2021 Morning Shift",
        file: "/pdfs/JEEE 2021 and 2025 (2)/JEE Mains Question Paper 31 August 2021 Morning Shift – PDF with Solution.pdf"
      },
      {
        id: "chem-3",
        title: "JEE Mains 24 January 2025 Morning Shift",
        file: "/pdfs/JEEE 2025/JEE Mains Question Paper 24 January 2025 Morning Shift – PDF with Solution.pdf"
      }
    ]
  }
];
