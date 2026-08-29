export type SampleQuestion = {
  id: string;
  pack: string;
  title: string;
  body: string;
  tags: string[];
};

export type SampleTemplate = {
  id: string;
  title: string;
  pack: string;
  category: string;
  summary: string;
};

/** Written examples from the packs — not a live forum. */
export const sampleQuestions: SampleQuestion[] = [
  {
    id: "p1",
    pack: "AI Foundations",
    title: "How do I know if my prompt is good enough?",
    body: "Give a role, the task, and a constraint. Example: “You are a café supervisor. Draft a 60-word Messenger reply. Do not promise a cash refund.”",
    tags: ["prompting", "beginners"],
  },
  {
    id: "p2",
    pack: "Business playbooks",
    title: "What should a small shop automate first?",
    body: "Hours, prices, and location replies — not refunds or medical advice. Keep a named person for money and complaints.",
    tags: ["sme", "PH"],
  },
  {
    id: "p3",
    pack: "AI Ethics",
    title: "When must a human review an AI draft?",
    body: "If the reply could move money, grades, health, or legal standing — a person approves it before it is sent.",
    tags: ["ethics", "customer-service"],
  },
];

export const sampleTemplates: SampleTemplate[] = [
  {
    id: "st1",
    title: "Taglish FAQ outline for food pickup",
    pack: "Business playbooks",
    category: "Customer service",
    summary: "Intent list (hours, late order, refund) plus which lines stay human-only.",
  },
  {
    id: "st2",
    title: "Weekly promo caption checklist",
    pack: "Business playbooks",
    category: "Marketing",
    summary: "Short English + Filipino caption formula and an approval tick before posting.",
  },
];
