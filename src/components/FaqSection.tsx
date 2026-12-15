'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS, UI_COPY } from '@/src/data/boutique';
import { useAppPreferences } from '@/src/components/AppPreferencesProvider';

export function FaqSection() {
  const { lang } = useAppPreferences();
  const copy = UI_COPY[lang];
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  return (
    <section
      id="faq"
      className="w-full border-t border-[#EAEAEA] px-[clamp(1.25rem,6vw,6.25rem)] py-16 md:py-24 dark:border-[#262A25]"
    >
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="text-sm font-medium text-[#1B4D3E] dark:text-[#86C5AA]">
            {copy.faqKicker}
          </p>
          <h2 className="mt-2 font-display text-3xl font-medium tracking-[-0.02em] text-[#171916] text-balance md:text-4xl dark:text-[#F4F3EE]">
            {copy.faqTitle}
          </h2>
        </div>
        <div className="divide-y divide-[#EAEAEA] border-y border-[#EAEAEA] lg:col-span-8 dark:divide-[#262A25] dark:border-[#262A25]">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id} className="py-5">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  className="flex w-full items-center justify-between gap-4 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1B4D3E] dark:focus-visible:outline-[#86C5AA]"
                >
                  <span className="font-display text-lg font-medium text-[#171916] dark:text-[#F4F3EE]">
                    {item.question[lang]}
                  </span>
                  <motion.span
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                    className="shrink-0 text-[#5A5E55] dark:text-[#A5AA9F]"
                  >
                    <ChevronDown className="h-5 w-5" aria-hidden="true" />
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                      className="pt-3 pr-8 text-sm leading-relaxed text-[#5A5E55] dark:text-[#A5AA9F]"
                    >
                      {item.answer[lang]}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
