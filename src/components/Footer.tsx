import Link from "next/link";
import { siteConfig } from "@/config/site";

export function Footer() {
  const year = siteConfig.brand.copyrightYear;

  return (
    <footer className="border-t border-[var(--color-border)] bg-[var(--color-primary-dark)] text-white">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <p className="text-lg font-semibold">{siteConfig.brand.name}</p>
            <p className="mt-2 text-sm text-white/80">{siteConfig.brand.tagline}</p>
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-white/60">Contact</p>
            <p className="mt-3 text-sm">
              <a
                href={`mailto:${siteConfig.brand.contactEmail}`}
                className="text-white underline-offset-4 hover:underline"
              >
                {siteConfig.brand.contactEmail}
              </a>
            </p>
            <p className="mt-2 text-sm text-white/80">{siteConfig.brand.location}</p>
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-white/60">On this page</p>
            <ul className="mt-3 space-y-2 text-sm">
              {[
                { href: "#how-it-works", label: "How it works" },
                { href: "#early-access", label: "Request a demo" },
                { href: "#faq", label: "FAQ" },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-white/90 hover:text-white hover:underline">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <p className="mt-10 border-t border-white/10 pt-8 text-center text-xs text-white/60">
          © {year} {siteConfig.brand.legalName}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}