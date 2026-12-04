"use client";

import Link from "next/link";
import { useLanguage } from "@/lib/i18n/language-context";
import { LanguageSwitcher } from "@/components/language-switcher";

export function Navbar() {
  const { dictionary } = useLanguage();
  const { nav } = dictionary;

  const tabs = [
    { href: "/wines", label: nav.wines },
    { href: "/restaurants", label: nav.restaurants },
    { href: "/caves", label: nav.caves },
    { href: "/about", label: nav.wineWorld },
  ];

  return (
    <header className="border-b-2 border-bacchi-ink">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-6 py-4">
        <div className="flex items-center gap-6">
          <LanguageSwitcher />
          <Link href="/" className="font-display text-3xl tracking-wide text-bacchi-ink">
            BACCHI<span className="text-bacchi-red">.</span>
          </Link>
          <nav className="hidden items-center gap-5 text-sm font-semibold uppercase tracking-wide sm:flex">
            {tabs.map((tab) => (
              <Link key={tab.href} href={tab.href} className="hover:text-bacchi-red">
                {tab.label}
              </Link>
            ))}
          </nav>
        </div>
        <Link
          href="/chat"
          className="rounded-full border-2 border-bacchi-ink px-4 py-1.5 text-sm font-semibold uppercase tracking-wide transition-colors hover:bg-bacchi-ink hover:text-bacchi-cream"
        >
          {nav.askBacchi}
        </Link>
      </div>
    </header>
  );
}
