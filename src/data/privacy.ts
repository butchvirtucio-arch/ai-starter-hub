import { site } from "./site";

export const privacy = {
  title: "Privacy",
  updated: "29 August 2026",
  intro:
    "Plain list of what AI Starter Hub stores when you browse packs, sign in with Gmail, or send a ₱50 unlock payment. We sell self-paced training PDFs — not a live AI tutor and not Fix Now Automations shop setup.",
  sections: [
    {
      heading: "What we collect",
      body: [
        "Gmail sign-in: name, email, and profile photo from Google.",
        "Account record: whether packs are locked, pending, or paid.",
        "Payment claim: method (GCash, BPI, BDO, or others we show), optional reference, and pending/paid status. We do not store your GCash PIN or bank password.",
        "Optional analytics (page views) if this build has Google Analytics or a Meta Pixel on. We do not sell your account to other products.",
      ],
    },
    {
      heading: "What we do not collect",
      body: [
        "Your chats with ChatGPT, Gemini, or other AI tools. Practice happens in those apps; we only host the packs.",
        "Customer lists, shop Messenger inboxes, or Automations kit data. Hub and Fix Now Automations stay separate.",
        "A live community forum. The Community page shows sample questions from the packs, not other users’ posts.",
      ],
    },
    {
      heading: "How we use it",
      body: [
        "To unlock paid PDFs and decks after we match your transfer by hand.",
        "To email you when a claim is received or when downloads are approved. Emails do not pitch Automations or resume services.",
        "To show you the right locked/unlocked state on Account and Materials.",
      ],
    },
    {
      heading: "Who sees it",
      body: [
        "You (your own account).",
        "The operator who verifies ₱50 transfers (admin).",
        "Google (sign-in). Cloudflare (site + optional transactional email). Firebase (client records, if this build has it on).",
      ],
    },
    {
      heading: "How long / how to delete",
      body: [
        "We keep your account while you may need the packs, or until you ask us to delete it.",
        `Email ${site.contactEmail} to delete your Gmail profile and payment-claim record. Files you already downloaded stay on your device.`,
      ],
    },
  ],
};
