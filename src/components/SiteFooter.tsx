import Link from "next/link";
import { navLinks, siblingProducts, site } from "@/data/site";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-line bg-ink text-paper">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 md:grid-cols-[1.4fr_1fr_1fr] md:px-6">
        <div>
          <p className="font-display text-2xl font-semibold">{site.name}</p>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/70">
            {site.tagline} Self-paced training packs for beginners and SME
            owners — not a live tutor, and not shop automation setup.
          </p>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white/45">
            Explore
          </p>
          <ul className="mt-3 space-y-2 text-sm text-white/80">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-white">
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/privacy" className="hover:text-white">
                Privacy
              </Link>
            </li>
            <li>
              <Link href="/terms" className="hover:text-white">
                Terms
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white/45">
            Family
          </p>
          <ul className="mt-3 space-y-2 text-sm text-white/80">
            {siblingProducts.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="hover:text-white">
                  {item.name}
                </a>
                <span className="block text-xs text-white/45">{item.note}</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-white/80">
            <a
              href={`mailto:${site.contactEmail}`}
              className="hover:text-white"
            >
              Contact
            </a>
          </p>
          <p className="mt-1 text-xs text-white/45">{site.contactEmail}</p>
        </div>
      </div>
      <div className="border-t border-white/10 px-4 py-4 text-center text-xs text-white/45 md:px-6">
        © {new Date().getFullYear()} {site.name}. Separate product from Cognos
        Academy / Cognitive Frontier.
      </div>
    </footer>
  );
}
