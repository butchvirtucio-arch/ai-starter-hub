export const site = {
  name: "AI Starter Hub",
  tagline: "Learn AI. Apply it to your business.",
  description:
    "AI Starter Hub on Fix Now Help: beginner AI training packs for learners and SMEs in the Philippines and Southeast Asia. Download AI Foundations free, then unlock chatbot, automation, and business playbooks for ₱50.",
  url: "https://aistarterhub.fixnowhelp.com",
  locale: "en-PH",
  contactEmail: "hello@fixnowhelp.com",
  regions: ["Philippines", "Southeast Asia", "Global remote"],
};

export const siblingProducts = [
  {
    name: "Fix Now Help",
    href: "https://fixnowhelp.com",
    note: "Parent brand",
  },
  {
    name: "Fix Now Automations",
    href: "https://automations.fixnowhelp.com",
    note: "Shop setup — separate product",
  },
] as const;

export const navLinks = [
  { href: "/learn", label: "Learn" },
  { href: "/business", label: "Business" },
  { href: "/materials", label: "Materials" },
  { href: "/community", label: "Practice" },
  { href: "/pricing", label: "Pricing" },
  { href: "/account", label: "Account" },
] as const;

export const mobileTabs = [
  { href: "/", label: "Home", icon: "home" },
  { href: "/learn", label: "Learn", icon: "learn" },
  { href: "/materials", label: "PDFs", icon: "plans" },
  { href: "/business", label: "Biz", icon: "biz" },
  { href: "/community", label: "Practice", icon: "community" },
] as const;
