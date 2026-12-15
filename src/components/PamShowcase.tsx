'use client';

import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowUp,
  Check,
  Clock,
  Copy,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import {
  CATEGORIES,
  COMMITMENTS,
  HERO_MEDIA,
  STORE_DETAILS,
  STORE_HOURS,
  UI_COPY,
} from '@/src/data/boutique';
import { Navbar } from '@/src/components/Navbar';
import { SafeImage } from '@/src/components/SafeImage';
import { BoutiqueCatalog } from '@/src/components/BoutiqueCatalog';
import { ContactForm } from '@/src/components/ContactForm';
import { FaqSection } from '@/src/components/FaqSection';
import { useAppPreferences } from '@/src/components/AppPreferencesProvider';

interface OpenStatus {
  isOpen: boolean;
  timeText: string;
}

function computeOpenStatus(): OpenStatus {
  const now = new Date();
  const day = now.getUTCDay();
  const minutes = 60 * now.getUTCHours() + now.getUTCMinutes();
  if (day === 0) {
    const isOpen = minutes >= 540 && minutes < 1260;
    return { isOpen, timeText: isOpen ? '21:00' : '07:00' };
  }
  const isOpen = minutes >= 420 && minutes < 1290;
  return {
    isOpen,
    timeText: isOpen ? '21:30' : day === 6 && minutes >= 1290 ? '09:00' : '07:00',
  };
}

export function PamShowcase() {
  const { lang, mounted, setActiveCategory } = useAppPreferences();
  const copy = UI_COPY[lang];
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState<OpenStatus | null>(null);

  useEffect(() => {
    setStatus(computeOpenStatus());
  }, []);

  const copyAddress = async () => {
    const text = `${STORE_DETAILS.addressLine1}, ${STORE_DETAILS.addressLine2}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Presse-papiers indisponible.
    }
  };

  const handleFooterCategory = (categoryId: (typeof CATEGORIES)[number]['id']) => {
    setActiveCategory(categoryId);
    document.getElementById('produits')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-white text-[#171916] transition-colors duration-200 dark:bg-[#0E100E] dark:text-[#F4F3EE]">
      <Navbar />

      <main>
        {/* Section 1 : Hero vitrine de la boutique PamPam */}
        <section className="w-full px-[clamp(1.25rem,6vw,6.25rem)] pt-12 pb-16 md:pt-16 md:pb-24">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-14">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col justify-between lg:col-span-5"
            >
              <div>
                <p className="text-xs font-semibold tracking-[0.06em] text-[#1B4D3E] dark:text-[#86C5AA]">
                  {copy.heroLocation}
                </p>

                <h1 className="mt-4 font-display text-[clamp(2.25rem,4vw,3.5rem)] font-medium leading-[1.06] tracking-[-0.02em] text-[#171916] text-balance dark:text-[#F4F3EE]">
                  {copy.heroHeadline}
                </h1>

                <p className="mt-6 text-base leading-relaxed text-[#5A5E55] dark:text-[#A5AA9F]">
                  {copy.heroLead}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <a
                    href="#rayons"
                    className="inline-flex h-11 items-center justify-center rounded-md bg-[#1B4D3E] px-6 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#133A2E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4D3E] dark:bg-[#2D6A54] dark:hover:bg-[#245644]"
                  >
                    {copy.heroPrimaryCta}
                  </a>
                  <a
                    href="#horaires"
                    className="inline-flex h-11 items-center justify-center px-3 text-sm font-semibold text-[#171916] underline-offset-4 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#1B4D3E] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4D3E] dark:text-[#F4F3EE] dark:hover:text-[#86C5AA] dark:focus-visible:outline-[#86C5AA]"
                  >
                    {copy.heroSecondaryCta}
                  </a>
                </div>
              </div>

              <div className="mt-10 border-t border-[#EAEAEA] pt-5 text-xs text-[#5A5E55] dark:border-[#262A25] dark:text-[#A5AA9F]">
                <span>{STORE_DETAILS.addressLine1}</span>
                <span className="mx-2" aria-hidden="true">
                  ·
                </span>
                <span>{STORE_DETAILS.addressLine2}</span>
                <span className="mx-2" aria-hidden="true">
                  ·
                </span>
                <span className="tabular-nums">{STORE_DETAILS.phoneDisplay}</span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7"
            >
              <div className="aspect-[16/9] h-full w-full overflow-hidden rounded-xl border border-[#EAEAEA] bg-[#F5F5F5] dark:border-[#262A25] dark:bg-[#151815]">
                <SafeImage
                  src={HERO_MEDIA.src}
                  alt={HERO_MEDIA.alt[lang]}
                  fallbackLabel="Boutique d'alimentation générale PamPam"
                  className="h-full w-full object-cover"
                />
              </div>
            </motion.div>
          </div>

          {/* Bandeau factuel 4 colonnes sous le Hero */}
          <div className="mt-14 grid grid-cols-1 gap-6 border-y border-[#EAEAEA] py-7 sm:grid-cols-2 lg:grid-cols-4 dark:border-[#262A25]">
            {copy.facts.map((fact) => (
              <div key={fact.label}>
                <p className="text-xs font-medium text-[#5A5E55] dark:text-[#A5AA9F]">
                  {fact.label}
                </p>
                <p className="mt-1.5 text-base font-semibold tabular-nums text-[#171916] dark:text-[#F4F3EE]">
                  {fact.value}
                </p>
                <p className="mt-0.5 text-sm text-[#5A5E55] dark:text-[#A5AA9F]">
                  {fact.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Section 2 & 3 : Nos Rayons et Sélection en Boutique */}
        <BoutiqueCatalog />

        {/* Section 4 : La Boutique & Engagements */}
        <section id="boutique" className="w-full px-[clamp(1.25rem,6vw,6.25rem)] py-16 md:py-24">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-sm font-medium text-[#1B4D3E] dark:text-[#86C5AA]">
                {copy.aboutKicker}
              </p>
              <h2 className="mt-2 font-display text-3xl font-medium tracking-[-0.02em] text-[#171916] text-balance md:text-4xl dark:text-[#F4F3EE]">
                {copy.aboutTitle}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#5A5E55] dark:text-[#A5AA9F]">
                {copy.aboutBody}
              </p>
            </div>

            <div className="space-y-8 lg:col-span-7">
              {COMMITMENTS.map((item) => (
                <div
                  key={item.number}
                  className="border-b border-[#EAEAEA] pb-8 last:border-b-0 last:pb-0 dark:border-[#262A25]"
                >
                  <h3 className="font-display text-xl font-medium text-[#171916] dark:text-[#F4F3EE]">
                    <span className="mr-2.5 tabular-nums text-[#1B4D3E] dark:text-[#86C5AA]">
                      {item.number}
                    </span>
                    {item.title[lang]}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#5A5E55] dark:text-[#A5AA9F]">
                    {item.description[lang]}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <FaqSection />

        {/* Section 5 : Horaires, Informations pratiques & Contact */}
        <section
          id="horaires"
          className="border-t border-[#EAEAEA] bg-white py-16 md:py-24 dark:border-[#262A25] dark:bg-[#141714]"
        >
          <div className="w-full px-[clamp(1.25rem,6vw,6.25rem)]">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <p className="text-sm font-medium text-[#1B4D3E] dark:text-[#86C5AA]">
                  {copy.hoursKicker}
                </p>
                <h2 className="mt-2 font-display text-3xl font-medium tracking-[-0.02em] text-[#171916] text-balance md:text-4xl dark:text-[#F4F3EE]">
                  {copy.hoursTitle}
                </h2>

                <div className="mt-8 rounded-xl border border-[#EAEAEA] bg-white p-6 dark:border-[#262A25] dark:bg-[#151815]">
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EAEAEA] pb-4 dark:border-[#262A25]">
                    <div className="flex items-center gap-2.5">
                      <Clock
                        className="h-5 w-5 text-[#1B4D3E] dark:text-[#86C5AA]"
                        aria-hidden="true"
                      />
                      <h3 className="text-base font-semibold text-[#171916] dark:text-[#F4F3EE]">
                        {copy.hoursCardTitle}
                      </h3>
                    </div>
                    {mounted && status && (
                      <p className="text-xs font-medium tabular-nums text-[#5A5E55] dark:text-[#A5AA9F]">
                        <span
                          className={
                            status.isOpen
                              ? 'font-semibold text-[#1B4D3E] dark:text-[#86C5AA]'
                              : 'font-semibold text-[#171916] dark:text-[#F4F3EE]'
                          }
                        >
                          {status.isOpen ? copy.statusOpen : copy.statusClosed}
                        </span>{' '}
                        <span aria-hidden="true">·</span>{' '}
                        <span>
                          {status.isOpen ? copy.statusUntil : copy.statusOpensAt}{' '}
                          {status.timeText}
                        </span>
                      </p>
                    )}
                  </div>

                  <dl className="mt-4 divide-y divide-[#EAEAEA]/70 text-sm dark:divide-[#262A25]">
                    {STORE_HOURS.map((row) => (
                      <div
                        key={row.day.fr}
                        className="flex items-center justify-between gap-4 py-3"
                      >
                        <dt className="font-medium text-[#171916] dark:text-[#F4F3EE]">
                          {row.day[lang]}
                          <span className="ml-2 text-xs font-normal text-[#5A5E55] dark:text-[#A5AA9F]">
                            ({row.note[lang]})
                          </span>
                        </dt>
                        <dd className="font-semibold tabular-nums text-[#171916] dark:text-[#F4F3EE]">
                          {row.hours}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>

                <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="flex flex-col justify-between rounded-xl border border-[#EAEAEA] bg-white p-5 dark:border-[#262A25] dark:bg-[#151815]">
                    <div>
                      <div className="flex items-center gap-2 text-sm font-semibold text-[#171916] dark:text-[#F4F3EE]">
                        <MapPin
                          className="h-4 w-4 text-[#1B4D3E] dark:text-[#86C5AA]"
                          aria-hidden="true"
                        />
                        <span>{copy.addressTitle}</span>
                      </div>
                      <p className="mt-2 text-sm text-[#171916] dark:text-[#F4F3EE]">
                        {STORE_DETAILS.addressLine1}
                        <br />
                        {STORE_DETAILS.addressLine2}
                      </p>
                    </div>
                    <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
                      <button
                        type="button"
                        onClick={copyAddress}
                        className="inline-flex items-center gap-1.5 self-start text-xs font-semibold text-[#1B4D3E] underline-offset-4 hover:underline dark:text-[#86C5AA]"
                      >
                        {copied ? (
                          <>
                            <Check className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>{copy.copiedAddress}</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>{copy.copyAddress}</span>
                          </>
                        )}
                      </button>
                      <a
                        href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${STORE_DETAILS.addressLine1}, ${STORE_DETAILS.addressLine2}`)}`}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 self-start text-xs font-semibold text-[#1B4D3E] underline-offset-4 hover:underline dark:text-[#86C5AA]"
                      >
                        <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{copy.mapsLink}</span>
                      </a>
                    </div>
                  </div>

                  <div className="flex flex-col justify-between rounded-xl border border-[#EAEAEA] bg-white p-5 dark:border-[#262A25] dark:bg-[#151815]">
                    <div>
                      <div className="flex items-center gap-2 text-sm font-semibold text-[#171916] dark:text-[#F4F3EE]">
                        <Phone
                          className="h-4 w-4 text-[#1B4D3E] dark:text-[#86C5AA]"
                          aria-hidden="true"
                        />
                        <span>{copy.phoneTitle}</span>
                      </div>
                      <p className="mt-2 text-sm font-medium tabular-nums text-[#171916] dark:text-[#F4F3EE]">
                        <a
                          href={STORE_DETAILS.phoneHref}
                          className="hover:text-[#1B4D3E] hover:underline underline-offset-4 dark:hover:text-[#86C5AA]"
                        >
                          {STORE_DETAILS.phoneDisplay}
                        </a>
                      </p>
                    </div>
                    <a
                      href={STORE_DETAILS.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex items-center gap-1.5 self-start text-xs font-semibold text-[#1B4D3E] underline-offset-4 hover:underline dark:text-[#86C5AA]"
                    >
                      <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{copy.whatsappButton}</span>
                    </a>
                  </div>
                </div>
              </div>

              <div id="contact" className="lg:col-span-6">
                <ContactForm />
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#143B2F] bg-[#1B4D3E] pt-16 pb-10 text-white transition-colors duration-200 dark:border-[#243E35] dark:bg-[#11211B]">
        <div className="w-full px-[clamp(1.25rem,6vw,6.25rem)]">
          <div className="grid grid-cols-1 gap-10 pb-12 sm:grid-cols-2 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <a
                href="#"
                className="font-display text-3xl font-medium tracking-[-0.03em] text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                PamPam
              </a>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/80">
                {copy.footerDesc}
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href={STORE_DETAILS.phoneHref}
                  className="inline-flex h-10 items-center gap-2 rounded-md border border-white/25 bg-white/10 px-3.5 text-xs font-semibold tabular-nums text-white transition-colors duration-150 hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{STORE_DETAILS.phoneDisplay}</span>
                </a>
                <a
                  href={STORE_DETAILS.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center gap-2 rounded-md bg-white px-3.5 text-xs font-semibold text-[#1B4D3E] transition-colors duration-150 hover:bg-[#F0F5F2] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-3">
              <h3 className="text-xs font-semibold tracking-[0.06em] text-white">
                {copy.footerColCategories}
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-white/80">
                {CATEGORIES.map((category) => (
                  <li key={category.id}>
                    <button
                      type="button"
                      onClick={() => handleFooterCategory(category.id)}
                      className="text-left transition-colors duration-150 hover:text-white hover:underline underline-offset-4"
                    >
                      {category.label[lang]}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-2">
              <h3 className="text-xs font-semibold tracking-[0.06em] text-white">
                {copy.footerColNav}
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-white/80">
                <li>
                  <a href="#rayons" className="transition-colors duration-150 hover:text-white hover:underline underline-offset-4">
                    {copy.navRayons}
                  </a>
                </li>
                <li>
                  <a href="#produits" className="transition-colors duration-150 hover:text-white hover:underline underline-offset-4">
                    {copy.navCatalog}
                  </a>
                </li>
                <li>
                  <a href="#boutique" className="transition-colors duration-150 hover:text-white hover:underline underline-offset-4">
                    {copy.navAbout}
                  </a>
                </li>
                <li>
                  <a href="#faq" className="transition-colors duration-150 hover:text-white hover:underline underline-offset-4">
                    {copy.footerFaq}
                  </a>
                </li>
                <li>
                  <a href="#horaires" className="transition-colors duration-150 hover:text-white hover:underline underline-offset-4">
                    {copy.navHours}
                  </a>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-3">
              <h3 className="text-xs font-semibold tracking-[0.06em] text-white">
                {copy.footerColInfo}
              </h3>
              <div className="mt-4 space-y-3 text-sm text-white/80">
                <p className="leading-relaxed">
                  {STORE_DETAILS.addressLine1}
                  <br />
                  {STORE_DETAILS.addressLine2}
                </p>
                <div className="space-y-1 border-t border-white/15 pt-3">
                  {STORE_HOURS.map((row) => (
                    <p
                      key={row.day.fr}
                      className="flex items-center justify-between gap-2 text-xs"
                    >
                      <span>{row.day[lang]}</span>
                      <span className="font-semibold tabular-nums text-white">
                        {row.hours}
                      </span>
                    </p>
                  ))}
                </div>
                <p className="border-t border-white/15 pt-3 text-xs font-medium text-[#B8E6D1]">
                  {copy.footerPayments}
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-6 text-xs text-white/75">
            <p>{copy.footerRights}</p>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="inline-flex items-center gap-1.5 font-medium text-white transition-colors duration-150 hover:text-[#B8E6D1] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              <span>{copy.footerBackTop}</span>
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
