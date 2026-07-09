export const site = {
  name: "AI Starter Hub",
  tagline: "Learn AI. Apply it to your business.",
  description:
    "The unified platform where beginners master AI basics and business owners launch AI onboarding, automation, and ROI-ready workflows—built for learners and SMEs across the Philippines and Asia.",
  url: "https://aistarterhub.app",
  locale: "en-PH",
  contactEmail: "hello@aistarterhub.app",
  regions: ["Philippines", "Southeast Asia", "Global remote"],
};

export const navLinks = [
  { href: "/learn", label: "Learn" },
  { href: "/business", label: "Business" },
  { href: "/community", label: "Community" },
  { href: "/pricing", label: "Pricing" },
] as const;

export const mobileTabs = [
  { href: "/", label: "Home", icon: "home" },
  { href: "/learn", label: "Learn", icon: "learn" },
  { href: "/business", label: "Biz", icon: "biz" },
  { href: "/community", label: "Community", icon: "community" },
  { href: "/pricing", label: "Plans", icon: "plans" },
] as const;
