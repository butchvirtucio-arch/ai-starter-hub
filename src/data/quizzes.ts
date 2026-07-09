export type QuizQuestion = {
  id: string;
  prompt: string;
  choices: string[];
  answerIndex: number;
  explanation: string;
};

export const foundationsQuiz: QuizQuestion[] = [
  {
    id: "q1",
    prompt: "What is the safest first step when using AI for customer replies?",
    choices: [
      "Auto-send every draft immediately",
      "Review drafts against approved knowledge before sending",
      "Share full customer databases with the model",
      "Disable human escalation",
    ],
    answerIndex: 1,
    explanation:
      "Human review (or clear guardrails) keeps quality and trust intact—especially for refunds and complaints.",
  },
  {
    id: "q2",
    prompt: "Which prompt is usually more effective?",
    choices: [
      "Write something good.",
      "Fix this.",
      "You are a cafe manager. Draft a polite 3-sentence reply to a late-order complaint. Keep it under 60 words.",
      "Make it viral.",
    ],
    answerIndex: 2,
    explanation:
      "Role, task, constraints, and length give the model a clear target to hit.",
  },
  {
    id: "q3",
    prompt: "AI ethics basics include all of the following except:",
    choices: [
      "Respecting privacy",
      "Being transparent when AI is used",
      "Assuming AI is always correct",
      "Avoiding harmful or biased outputs",
    ],
    answerIndex: 2,
    explanation:
      "Over-trusting AI is a risk. Always verify important facts and decisions.",
  },
];
