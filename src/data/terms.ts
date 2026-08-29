import { site } from "./site";

export const terms = {
  title: "Terms",
  updated: "29 August 2026",
  intro:
    "Short rules for buying and using AI Starter Hub training packs in the Philippines.",
  sections: [
    {
      heading: "What you are buying",
      body: [
        "Self-paced PDF packs, an overview video, and related decks. This is not live tutoring, not a chatbot that talks to your customers, and not Fix Now Automations shop setup.",
        "AI Foundations is a free preview. Other packs unlock after a ₱50 one-time payment is verified.",
        "Practice questions and written tips on this site are examples. They are not a live class or a live Q&A board.",
      ],
    },
    {
      heading: "Payment",
      body: [
        "Sign in with Gmail, scan the GCash, BPI, or BDO QR, send ₱50, then tap I’ve paid.",
        "Tapping I’ve paid does not unlock packs. We match the transfer by hand and email you when downloads open.",
        "Send the amount shown on Account. Wrong amount or missing reference can delay verification.",
      ],
    },
    {
      heading: "Refunds",
      body: [
        "The free Foundations pack does not need a refund.",
        "After we mark your account paid and unlock downloads, the ₱50 is not refundable. These are digital files.",
        `If we cannot match your transfer, we do not unlock. Email ${site.contactEmail} and we will look again. If we never unlock, you may ask for the ₱50 back.`,
      ],
    },
    {
      heading: "Your use",
      body: [
        "Packs are for your own learning or your own small team. Do not resell the PDFs.",
        "Follow the ethics notes in the packs: do not paste other people’s private data into public AI tools.",
      ],
    },
  ],
};
