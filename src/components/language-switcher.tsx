"use client";

import { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/lib/i18n/language-context";
import { LANGUAGES } from "@/lib/i18n/dictionaries";

export function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (!containerRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const current = LANGUAGES.find((l) => l.code === language) ?? LANGUAGES[0];

  return (
    <div ref={containerRef} className="relative">
      <button
        onClick={() => setOpen((value) => !value)}
        className="flex items-center gap-1 rounded-full border-2 border-bacchi-ink px-3 py-1 text-sm font-semibold"
      >
        {current.label}
        <span className="text-xs">▾</span>
      </button>
      {open && (
        <div className="absolute left-0 z-10 mt-2 flex flex-col overflow-hidden rounded-lg border-2 border-bacchi-ink bg-bacchi-cream shadow-md">
          {LANGUAGES.filter((l) => l.code !== language).map(({ code, label }) => (
            <button
              key={code}
              onClick={() => {
                setLanguage(code);
                setOpen(false);
              }}
              className="px-4 py-2 text-left text-sm font-semibold hover:bg-bacchi-ink hover:text-bacchi-cream"
            >
              {label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
