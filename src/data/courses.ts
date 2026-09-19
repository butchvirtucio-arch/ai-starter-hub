export type CourseLevel = "beginner" | "intermediate" | "applied";

export type Lesson = {
  id: string;
  title: string;
  minutes: number;
  type: "lesson" | "lab" | "quiz";
};

export type Course = {
  slug: string;
  title: string;
  summary: string;
  level: CourseLevel;
  minutes: number;
  modules: number;
  tags: string[];
  objectives: string[];
  lessons: Lesson[];
  ethicsNote?: string;
};

export const courses: Course[] = [
  {
    slug: "ai-foundations",
    title: "AI Foundations for Anyone",
    summary:
      "Plain-language intro to models, prompts, and responsible use—no coding required.",
    level: "beginner",
    minutes: 90,
    modules: 5,
    tags: ["basics", "ethics", "prompting"],
    objectives: [
      "Explain what generative AI can and cannot do",
      "Write clear prompts for everyday tasks",
      "Spot common risks: bias, privacy, and over-reliance",
    ],
    ethicsNote: "Includes a short ethics checkpoint before the final quiz.",
    lessons: [
      { id: "af-1", title: "What AI actually is", minutes: 12, type: "lesson" },
      { id: "af-2", title: "Prompt practice lab", minutes: 18, type: "lab" },
      { id: "af-3", title: "Ethics & safety basics", minutes: 15, type: "lesson" },
      { id: "af-4", title: "Chatbot practice", minutes: 20, type: "lab" },
      { id: "af-5", title: "Foundations quiz", minutes: 10, type: "quiz" },
    ],
  },
  {
    slug: "chatbot-practice",
    title: "Chatbot Practice Studio",
    summary:
      "Guided conversations that teach you to brief, refine, and evaluate AI answers.",
    level: "beginner",
    minutes: 60,
    modules: 4,
    tags: ["chatbots", "practice", "microlearning"],
    objectives: [
      "Structure a useful AI conversation",
      "Iterate when answers miss the mark",
      "Evaluate quality for school or work use",
    ],
    lessons: [
      { id: "cp-1", title: "Briefing an AI assistant", minutes: 10, type: "lesson" },
      { id: "cp-2", title: "Role-play: customer reply", minutes: 15, type: "lab" },
      { id: "cp-3", title: "Role-play: study coach", minutes: 15, type: "lab" },
      { id: "cp-4", title: "Quality checklist quiz", minutes: 8, type: "quiz" },
    ],
  },
  {
    slug: "automation-demos",
    title: "Drag-and-Drop Automation Demos",
    summary:
      "See how simple workflows connect forms, messages, and AI steps—no engineer required.",
    level: "intermediate",
    minutes: 75,
    modules: 4,
    tags: ["automation", "no-code", "workflows"],
    objectives: [
      "Map a process into trigger → action → review",
      "Build a demo onboarding flow",
      "Know when to keep a human in the loop",
    ],
    lessons: [
      { id: "ad-1", title: "Workflow thinking", minutes: 12, type: "lesson" },
      { id: "ad-2", title: "Demo: lead follow-up", minutes: 20, type: "lab" },
      { id: "ad-3", title: "Demo: FAQ triage", minutes: 20, type: "lab" },
      { id: "ad-4", title: "Automation readiness quiz", minutes: 10, type: "quiz" },
    ],
  },
  {
    slug: "ai-ethics-asia",
    title: "AI Ethics for Asia SMEs",
    summary:
      "Practical guardrails for privacy, consent, and customer trust in PH and SEA markets.",
    level: "applied",
    minutes: 55,
    modules: 3,
    tags: ["ethics", "SME", "Philippines"],
    objectives: [
      "Apply a lightweight AI use policy",
      "Handle customer data with care",
      "Communicate AI use clearly to staff and clients",
    ],
    ethicsNote: "Localized examples for retail, BPO, and services teams.",
    lessons: [
      { id: "ae-1", title: "Trust & transparency", minutes: 15, type: "lesson" },
      { id: "ae-2", title: "Policy starter kit", minutes: 20, type: "lab" },
      { id: "ae-3", title: "Ethics scenarios quiz", minutes: 12, type: "quiz" },
    ],
  },
];

export function getCourse(slug: string) {
  return courses.find((course) => course.slug === slug);
}

export const learningPaths = [
  {
    id: "starter",
    title: "7-Day AI Starter",
    audience: "learner" as const,
    description: "Microlearning cards for absolute beginners.",
    courseSlugs: ["ai-foundations", "chatbot-practice"],
  },
  {
    id: "owner-apply",
    title: "Owner → Operator Path",
    audience: "business" as const,
    description: "Learn the basics, then launch one business workflow.",
    courseSlugs: ["ai-foundations", "automation-demos", "ai-ethics-asia"],
  },
];
