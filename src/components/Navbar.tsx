'use client';

import { useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { UI_COPY } from '@/src/data/boutique';
import { useAppPreferences } from '@/src/components/AppPreferencesProvider';

const FOCUS =
  'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1B4D3E] dark:focus-visible:outline-[#86C5AA]';

export function Navbar() {
  const { lang, setLang, theme, toggleTheme } = useAppPreferences();
  const copy = UI_COPY[lang];
  const [mobileOpen, setMobileOpen] = useState(false);

  const links = [
    { href: '#rayons', label: copy.navRayons },
    { href: '#produits', label: copy.navCatalog },
    { href: '#boutique', label: copy.navAbout },
    { href: '#horaires', label: copy.navHours },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-[#DCE6E0] bg-[#F2F6F4]/95 text-[#171916] backdrop-blur-md transition-colors duration-200 dark:border-[#232D28] dark:bg-[#141A17]/95 dark:text-[#F4F3EE]">
      <div className="flex w-full items-center justify-between gap-6 px-[clamp(1.25rem,6vw,6.25rem)] py-4">
        <a
          href="#"
          className={`font-display text-[1.75rem] font-medium tracking-[-0.03em] text-[#171916] whitespace-nowrap shrink-0 dark:text-[#F4F3EE] ${FOCUS}`}
        >
          PamPam
        </a>

        <nav
          aria-label="Navigation principale"
          className="hidden md:flex items-center gap-8 text-sm font-medium text-[#4A554E] dark:text-[#A5AA9F]"
        >
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`whitespace-nowrap shrink-0 py-1 transition-colors duration-150 hover:text-[#1B4D3E] hover:underline hover:underline-offset-8 dark:hover:text-[#F4F3EE] ${FOCUS}`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5 shrink-0">
          <div className="flex items-center gap-2 shrink-0">
            <div
              role="group"
              aria-label={copy.langAria}
              className="inline-flex h-9 items-center rounded-md border border-[#EAEAEA] bg-white p-0.5 dark:border-[#262A25] dark:bg-[#151815]"
            >
              {(['fr', 'en'] as const).map((code) => (
                <button
                  key={code}
                  type="button"
                  aria-pressed={lang === code}
                  onClick={() => setLang(code)}
                  className={`inline-flex h-full items-center justify-center rounded-[4px] px-2.5 text-[11px] font-semibold tracking-wider uppercase whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4D3E] dark:focus-visible:outline-[#86C5AA] ${
                    lang === code
                      ? 'bg-[#171916] text-white dark:bg-[#F4F3EE] dark:text-[#0E100E]'
                      : 'text-[#5A5E55] hover:text-[#171916] dark:text-[#A5AA9F] dark:hover:text-[#F4F3EE]'
                  }`}
                >
                  {code.toUpperCase()}
                </button>
              ))}
            </div>
            <button
              type="button"
              aria-label={copy.themeAria}
              aria-pressed={theme === 'dark'}
              title={theme === 'dark' ? copy.themeLight : copy.themeDark}
              onClick={toggleTheme}
              className={`inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#EAEAEA] bg-white text-[#171916] shrink-0 transition-colors duration-150 hover:bg-[#F5F5F5] dark:border-[#262A25] dark:bg-[#151815] dark:text-[#F4F3EE] dark:hover:bg-[#1E221D] ${FOCUS}`}
            >
              {theme === 'dark' ? (
                <Sun className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Moon className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>

          <a
            href="#contact"
            className="hidden sm:inline-flex h-9 items-center justify-center rounded-md bg-[#1B4D3E] px-4 text-xs font-semibold tracking-wide text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#133A2E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4D3E] dark:bg-[#2D6A54] dark:hover:bg-[#245644] dark:focus-visible:outline-[#86C5AA]"
          >
            {copy.navCta}
          </a>

          <button
            type="button"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            onClick={() => setMobileOpen((open) => !open)}
            className={`inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#DCE6E0] bg-white text-[#171916] transition-colors duration-150 hover:bg-[#E8EFEA] md:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4D3E] dark:border-[#232D28] dark:bg-[#151815] dark:text-[#F4F3EE] dark:hover:bg-[#1E221D] dark:focus-visible:outline-[#86C5AA]`}
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Navigation mobile"
          className="border-t border-[#DCE6E0] px-6 py-4 md:hidden dark:border-[#232D28]"
        >
          <ul className="space-y-1 text-sm font-medium text-[#4A554E] dark:text-[#A5AA9F]">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block py-2 transition-colors duration-150 hover:text-[#1B4D3E] dark:hover:text-[#F4F3EE]"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-flex h-9 items-center justify-center rounded-md bg-[#1B4D3E] px-4 text-xs font-semibold tracking-wide text-white transition-colors duration-150 hover:bg-[#133A2E] dark:bg-[#2D6A54] dark:hover:bg-[#245644]"
              >
                {copy.navCta}
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
