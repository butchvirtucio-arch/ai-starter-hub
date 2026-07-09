export type CommunityPost = {
  id: string;
  author: string;
  role: "learner" | "owner" | "expert";
  title: string;
  body: string;
  tags: string[];
  replies: number;
};

export type Webinar = {
  id: string;
  title: string;
  host: string;
  date: string;
  minutes: number;
  audience: string;
};

export type SharedTemplate = {
  id: string;
  title: string;
  author: string;
  category: string;
  downloads: number;
  summary: string;
};

export const posts: CommunityPost[] = [
  {
    id: "p1",
    author: "Maya R.",
    role: "learner",
    title: "How do I know if my prompt is good enough for school work?",
    body: "I keep getting vague answers for my research summary. What checklist do you use?",
    tags: ["prompting", "beginners"],
    replies: 12,
  },
  {
    id: "p2",
    author: "Carlo T.",
    role: "owner",
    title: "Shared our HR welcome bot flow for a 12-person cafe team",
    body: "Cut day-1 questions by half. Happy to share the Taglish script if useful.",
    tags: ["hr", "templates", "PH"],
    replies: 28,
  },
  {
    id: "p3",
    author: "Dr. Aisha K.",
    role: "expert",
    title: "Webinar notes: keeping humans in the loop for customer refunds",
    body: "Automation is great until money moves. Here’s a simple escalation rule set.",
    tags: ["customer-service", "ethics"],
    replies: 19,
  },
];

export const webinars: Webinar[] = [
  {
    id: "w1",
    title: "AI for First-Time Business Owners",
    host: "Lina Mercado",
    date: "Jul 18, 2026 · 7:00 PM PHT",
    minutes: 45,
    audience: "Business",
  },
  {
    id: "w2",
    title: "Ethics Checkpoint Workshop",
    host: "Dr. Aisha K.",
    date: "Jul 25, 2026 · 6:30 PM PHT",
    minutes: 40,
    audience: "Learners + teams",
  },
];

export const sharedTemplates: SharedTemplate[] = [
  {
    id: "st1",
    title: "Taglish FAQ bot for food delivery",
    author: "Carlo T.",
    category: "Customer Service",
    downloads: 214,
    summary: "Intent list + reply drafts for late orders and refunds.",
  },
  {
    id: "st2",
    title: "Weekly promo pack for retail SMEs",
    author: "Bea S.",
    category: "Marketing",
    downloads: 167,
    summary: "Caption formulas and approval checklist in English + Filipino.",
  },
];
