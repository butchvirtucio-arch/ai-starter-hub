export type TemplateCategory = "hr" | "customer-service" | "marketing" | "ops";

export type AutomationTemplate = {
  slug: string;
  title: string;
  category: TemplateCategory;
  summary: string;
  timeToLaunch: string;
  steps: string[];
  integrations: string[];
  roiHint: string;
  localizedNote?: string;
};

export const templates: AutomationTemplate[] = [
  {
    slug: "hr-new-hire",
    title: "HR New-Hire Onboarding",
    category: "hr",
    summary:
      "Welcome message, document checklist, and day-1 FAQ bot for new team members.",
    timeToLaunch: "1–2 days",
    steps: [
      "Collect hire details in a simple form",
      "Send welcome pack + policy links",
      "Schedule manager check-ins",
      "Answer common HR questions with a guided bot",
    ],
    integrations: ["Email", "Google Drive / Sheets", "Slack / Viber"],
    roiHint: "Typical savings: 3–6 hours per hire in admin follow-ups.",
    localizedNote: "Includes Taglish welcome copy samples for PH teams.",
  },
  {
    slug: "cs-intake",
    title: "Customer Service Intake",
    category: "customer-service",
    summary:
      "Triage inbound questions, draft replies, and escalate edge cases to humans.",
    timeToLaunch: "2–3 days",
    steps: [
      "Capture channel (chat, email, form)",
      "Classify intent with AI assist",
      "Draft reply from approved knowledge",
      "Route VIP or refund cases to staff",
    ],
    integrations: ["Email", "Messenger / WhatsApp", "Helpdesk CSV"],
    roiHint: "Cut first-response time by 30–50% on repetitive FAQs.",
  },
  {
    slug: "marketing-campaign",
    title: "Marketing Campaign Starter",
    category: "marketing",
    summary:
      "Brief → draft posts → approval checklist for weekly SME marketing.",
    timeToLaunch: "1 day",
    steps: [
      "Enter offer, audience, and channel",
      "Generate draft captions and subject lines",
      "Human review against brand voice",
      "Schedule and log results",
    ],
    integrations: ["Canva export notes", "Meta Business", "Email"],
    roiHint: "Ship a weekly campaign pack in under 90 minutes.",
    localizedNote: "Examples tuned for retail and food SMEs in Metro Manila.",
  },
  {
    slug: "client-onboarding",
    title: "Client Onboarding Flow",
    category: "ops",
    summary:
      "Kickoff questionnaire, kickoff summary, and milestone reminders for service firms.",
    timeToLaunch: "2 days",
    steps: [
      "Send intake questionnaire",
      "Summarize goals with AI assist",
      "Confirm scope and next steps",
      "Automate milestone nudges",
    ],
    integrations: ["Email", "Notion / Docs", "Calendar"],
    roiHint: "Reduce kickoff lag from days to hours for small agencies.",
  },
];

export function getTemplate(slug: string) {
  return templates.find((template) => template.slug === slug);
}

export const categoryLabels: Record<TemplateCategory, string> = {
  hr: "HR",
  "customer-service": "Customer Service",
  marketing: "Marketing",
  ops: "Operations",
};
