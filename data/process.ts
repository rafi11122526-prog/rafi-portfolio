export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  detail: string;
}

export const processSteps: ProcessStep[] = [
  {
    number: "01",
    title: "Understand",
    description: "Understand the business problem and requirements.",
    detail:
      "Map current workflows, data sources, pain points, and operational constraints before writing code or formulas.",
  },
  {
    number: "02",
    title: "Plan",
    description: "Design an appropriate technical solution.",
    detail:
      "Select the right tool—whether Excel automation, Power BI, Python desktop software, AI integration, or a web stack.",
  },
  {
    number: "03",
    title: "Develop",
    description: "Build the application or automation system.",
    detail:
      "Implement clean, modular logic, structured data models, and intuitive interfaces built for everyday reliability.",
  },
  {
    number: "04",
    title: "Test",
    description: "Validate functionality, usability, and reliability.",
    detail:
      "Verify edge cases, calculation accuracy, responsiveness, and workflow usability against real business scenarios.",
  },
  {
    number: "05",
    title: "Deliver",
    description: "Provide a working solution and support.",
    detail:
      "Hand over a production-ready system with clear documentation and practical support for smooth adoption.",
  },
];
