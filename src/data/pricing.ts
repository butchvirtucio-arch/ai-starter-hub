export type Plan = {
  id: string;
  name: string;
  price: string;
  period: string;
  description: string;
  cta: string;
  featured?: boolean;
  features: string[];
};

export const plans: Plan[] = [
  {
    id: "starter",
    name: "Starter",
    price: "Free",
    period: "forever",
    description: "Beginner courses, one practice lab, and community read access.",
    cta: "Start learning free",
    features: [
      "AI Foundations path",
      "Weekly microlearning cards",
      "Community Q&A (read)",
      "1 automation demo",
    ],
  },
  {
    id: "pro",
    name: "Pro",
    price: "$15",
    period: "/month",
    description: "Full learner + business toolkit for solo operators and small teams.",
    cta: "Go Pro",
    featured: true,
    features: [
      "All courses, labs, and quizzes",
      "AI tutor companion",
      "Business templates (HR, CS, marketing)",
      "ROI calculator + analytics snapshot",
      "Community posting + template sharing",
    ],
  },
  {
    id: "enterprise",
    name: "Enterprise",
    price: "Custom",
    period: "quote",
    description: "Multi-team portals, localized content, and guided rollout for SMEs.",
    cta: "Talk to us",
    features: [
      "Role-based learning paths",
      "Custom onboarding workflows",
      "PH/SEA localization pack",
      "Admin analytics & SSO options",
      "Expert webinar seats",
    ],
  },
];
