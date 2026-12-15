'use client';

import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Download, MessageCircle, Search, X } from 'lucide-react';
import {
  CATEGORIES,
  PRODUCTS,
  SHOWCASE_GROUPS,
  STORE_DETAILS,
  UI_COPY,
  type CategoryId,
  type ProductItem,
} from '@/src/data/boutique';
import { SafeImage } from '@/src/components/SafeImage';
import {
  useAppPreferences,
  type CategoryFilter,
} from '@/src/components/AppPreferencesProvider';

const FOCUS =
  'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1B4D3E] dark:focus-visible:outline-[#86C5AA]';
const FOCUS_SM =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4D3E] dark:focus-visible:outline-[#86C5AA]';

export function BoutiqueCatalog() {
  const { lang, activeCategory, setActiveCategory } = useAppPreferences();
  const copy = UI_COPY[lang];
  const [searchQuery, setSearchQuery] = useState('');
  const [selected, setSelected] = useState<ProductItem | null>(null);
  const [zoomed, setZoomed] = useState<ProductItem | null>(null);

  useEffect(() => {
    if (!selected && !zoomed) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      if (zoomed) setZoomed(null);
      else setSelected(null);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [selected, zoomed]);

  const filterTabs = useMemo(
    () => [
      { value: 'all' as CategoryFilter, label: copy.catalogAll, count: PRODUCTS.length },
      ...CATEGORIES.map((category) => ({
        value: category.id as CategoryFilter,
        label: category.label[lang],
        count: PRODUCTS.filter((item) => item.category === category.id).length,
      })),
    ],
    [copy.catalogAll, lang],
  );

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return PRODUCTS.filter((item) => {
      const matchesCategory =
        activeCategory === 'all' || item.category === activeCategory;
      const categoryLabel =
        CATEGORIES.find((category) => category.id === item.category)?.label[lang] ?? '';
      const matchesSearch =
        query === '' ||
        item.name[lang].toLowerCase().includes(query) ||
        item.description[lang].toLowerCase().includes(query) ||
        categoryLabel.toLowerCase().includes(query);
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery, lang]);

  const handleSelectCategory = (category: CategoryId) => {
    setActiveCategory(category);
    document.getElementById('produits')?.scrollIntoView({ behavior: 'smooth' });
  };

  const downloadProductSheet = async (product: ProductItem) => {
    const clean = (text: string) =>
      text.replace(/[’‘]/g, "'").replace(/œ/g, 'oe').replace(/Œ/g, 'OE');
    try {
      const { jsPDF } = await import('jspdf');
      const doc = new jsPDF({ unit: 'mm', format: 'a4' });

      doc.setFillColor(27, 77, 62);
      doc.rect(0, 0, 210, 32, 'F');
      doc.setTextColor(255, 255, 255);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(22);
      doc.text('PamPam', 15, 14);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(10);
      doc.text(clean(`${STORE_DETAILS.addressLine1}, ${STORE_DETAILS.addressLine2}`), 15, 22);
      doc.text(
        `${lang === 'fr' ? 'Téléphone / WhatsApp' : 'Phone / WhatsApp'} : ${STORE_DETAILS.phoneDisplay}`,
        15,
        27.5,
      );

      let y = 40;
      try {
        const response = await fetch(product.imageSrc);
        const blob = await response.blob();
        const dataUrl = await new Promise<string>((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = () => resolve(reader.result as string);
          reader.onerror = reject;
          reader.readAsDataURL(blob);
        });
        const props = doc.getImageProperties(dataUrl);
        const ratio = Math.min(180 / props.width, 115 / props.height);
        const width = props.width * ratio;
        const height = props.height * ratio;
        doc.addImage(
          dataUrl,
          blob.type.includes('png') ? 'PNG' : 'JPEG',
          (210 - width) / 2,
          y,
          width,
          height,
        );
        y += height + 9;
      } catch {
        // Image optionnelle : la fiche texte est quand même générée.
      }

      doc.setTextColor(23, 25, 22);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(18);
      const nameLines = doc.splitTextToSize(clean(product.name[lang]), 180);
      doc.text(nameLines, 15, y);
      y += nameLines.length * 8 + 3;

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(11);
      doc.setTextColor(90, 94, 85);
      const categoryLabel =
        CATEGORIES.find((c) => c.id === product.category)?.label[lang] ?? product.category;
      doc.text(
        clean(
          `${categoryLabel} · ${product.availability[lang]} · ${product.unit[lang]}`,
        ),
        15,
        y,
      );
      y += 8;

      doc.setTextColor(23, 25, 22);
      doc.setFontSize(12);
      const descriptionLines = doc.splitTextToSize(clean(product.description[lang]), 180);
      doc.text(descriptionLines, 15, y);
      y += descriptionLines.length * 6 + 4;

      doc.setFontSize(11);
      for (const [term, value] of product.specs[lang]) {
        const termText = clean(`${term} :`);
        const valueLines = doc.splitTextToSize(clean(value), 120);
        doc.setFont('helvetica', 'bold');
        doc.text(termText, 15, y);
        doc.setFont('helvetica', 'normal');
        doc.text(valueLines, 60, y);
        y += Math.max(1, valueLines.length) * 5.5 + 1.5;
      }

      y += 6;
      doc.setDrawColor(27, 77, 62);
      doc.line(15, y, 195, y);
      y += 7;
      doc.setFontSize(10);
      doc.setTextColor(90, 94, 85);
      doc.text(
        clean(
          lang === 'fr'
            ? 'Disponibilité et prix confirmés en boutique ou par WhatsApp.'
            : 'Availability and price confirmed in store or by WhatsApp.',
        ),
        15,
        y,
      );

      doc.save(`${product.id}-pampam.pdf`);
    } catch {
      const link = document.createElement('a');
      link.href = product.imageSrc;
      link.download = `${product.id}.jpg`;
      document.body.appendChild(link);
      link.click();
      link.remove();
    }
  };

  const featured = SHOWCASE_GROUPS.slice(0, 2);
  const secondary = SHOWCASE_GROUPS.slice(2);

  return (
    <>
      <section id="rayons" className="w-full px-[clamp(1.25rem,6vw,6.25rem)] py-16 md:py-24">
        <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#1B4D3E] dark:text-[#86C5AA]">
              {copy.rayonsKicker}
            </p>
            <h2 className="mt-2 font-display text-3xl font-medium tracking-[-0.02em] text-[#171916] text-balance md:text-4xl dark:text-[#F4F3EE]">
              {copy.rayonsTitle}
            </h2>
          </div>
          <p className="max-w-md text-base leading-relaxed text-[#5A5E55] dark:text-[#A5AA9F]">
            {copy.rayonsSubtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {featured.map((showcase, index) => {
            const category = CATEGORIES.find((c) => c.id === showcase.categoryId);
            if (!category) return null;
            return (
              <article
                key={showcase.categoryId}
                className={`group flex flex-col justify-between border-b border-[#EAEAEA] pb-8 dark:border-[#262A25] ${
                  index === 0 ? 'lg:col-span-7' : 'lg:col-span-5'
                }`}
              >
                <div>
                  <div
                    className={`w-full overflow-hidden rounded-xl bg-[#F5F5F5] dark:bg-[#151815] ${
                      index === 0 ? 'aspect-[16/10]' : 'aspect-[4/3]'
                    }`}
                  >
                    <SafeImage
                      src={showcase.imageSrc}
                      alt={showcase.imageAlt[lang]}
                      fallbackLabel={category.label[lang]}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </div>
                  <p className="mt-5 text-xs font-medium text-[#5A5E55] dark:text-[#A5AA9F]">
                    {category.subtitle[lang]}
                  </p>
                  <h3 className="mt-1.5 font-display text-2xl font-medium text-[#171916] dark:text-[#F4F3EE]">
                    {category.label[lang]}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#5A5E55] dark:text-[#A5AA9F]">
                    {category.description[lang]}
                  </p>
                </div>
                <div className="mt-6 flex items-center justify-between gap-4">
                  <span className="text-xs font-medium text-[#1B4D3E] dark:text-[#86C5AA]">
                    {category.highlight[lang]}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleSelectCategory(category.id)}
                    className={`inline-flex items-center gap-1.5 text-sm font-semibold text-[#171916] underline-offset-4 hover:text-[#1B4D3E] hover:underline whitespace-nowrap shrink-0 dark:text-[#F4F3EE] dark:hover:text-[#86C5AA] ${FOCUS}`}
                  >
                    <span>{copy.viewCategoryItems}</span>
                    <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-10 grid grid-cols-1 gap-x-12 gap-y-8 md:grid-cols-2">
          {secondary.map((showcase) => {
            const category = CATEGORIES.find((c) => c.id === showcase.categoryId);
            if (!category) return null;
            return (
              <article
                key={showcase.categoryId}
                className="group flex flex-col gap-5 border-b border-[#EAEAEA] pb-8 sm:flex-row sm:items-start dark:border-[#262A25]"
              >
                <div className="aspect-[4/3] w-full shrink-0 overflow-hidden rounded-lg bg-[#F5F5F5] sm:w-48 dark:bg-[#151815]">
                  <SafeImage
                    src={showcase.imageSrc}
                    alt={showcase.imageAlt[lang]}
                    fallbackLabel={category.label[lang]}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between">
                  <div>
                    <p className="text-xs text-[#5A5E55] dark:text-[#A5AA9F]">
                      {category.subtitle[lang]}
                    </p>
                    <h3 className="mt-1 font-display text-xl font-medium text-[#171916] dark:text-[#F4F3EE]">
                      {category.label[lang]}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#5A5E55] dark:text-[#A5AA9F]">
                      {category.description[lang]}
                    </p>
                  </div>
                  <div className="mt-4 flex items-center justify-between gap-4">
                    <span className="text-xs font-medium text-[#1B4D3E] dark:text-[#86C5AA]">
                      {category.highlight[lang]}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleSelectCategory(category.id)}
                      className={`inline-flex items-center gap-1 text-xs font-semibold text-[#171916] underline-offset-4 hover:text-[#1B4D3E] hover:underline whitespace-nowrap shrink-0 dark:text-[#F4F3EE] dark:hover:text-[#86C5AA] ${FOCUS}`}
                    >
                      <span>{copy.viewCategoryItems}</span>
                      <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section
        id="produits"
        className="border-y border-[#EAEAEA] bg-white py-16 md:py-24 dark:border-[#262A25] dark:bg-[#141714]"
      >
        <div className="w-full px-[clamp(1.25rem,6vw,6.25rem)]">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-xl">
              <p className="text-sm font-medium text-[#1B4D3E] dark:text-[#86C5AA]">
                {copy.catalogKicker}
              </p>
              <h2 className="mt-2 font-display text-3xl font-medium tracking-[-0.02em] text-[#171916] text-balance md:text-4xl dark:text-[#F4F3EE]">
                {copy.catalogTitle}
              </h2>
            </div>

            <div className="relative w-full lg:max-w-sm">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5A5E55] dark:text-[#A5AA9F]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={copy.searchPlaceholder}
                aria-label={copy.searchAria}
                className="h-11 w-full rounded-lg border border-[#EAEAEA] bg-[#FAFAFA] pl-10 pr-9 text-sm text-[#171916] placeholder:text-[#5A5E55] focus:border-[#1B4D3E] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1B4D3E]/20 dark:border-[#262A25] dark:bg-[#151815] dark:text-[#F4F3EE] dark:placeholder:text-[#A5AA9F] dark:focus:border-[#86C5AA] dark:focus:ring-[#86C5AA]/20"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label={copy.clearSearch}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-[#5A5E55] hover:text-[#171916] dark:text-[#A5AA9F] dark:hover:text-[#F4F3EE]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>

          <div
            role="tablist"
            aria-label={copy.navRayons}
            className="mt-8 flex flex-wrap items-center gap-2 border-b border-[#EAEAEA] pb-4 dark:border-[#262A25]"
          >
            {filterTabs.map((tab) => {
              const isActive = activeCategory === tab.value;
              return (
                <button
                  key={tab.value}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(tab.value)}
                  className={`rounded-md px-3.5 py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${FOCUS_SM} ${
                    isActive
                      ? 'bg-[#1B4D3E] text-white dark:bg-[#2D6A54]'
                      : 'border border-[#EAEAEA] bg-white text-[#5A5E55] hover:bg-[#FAFAFA] hover:text-[#171916] dark:border-[#262A25] dark:bg-[#151815] dark:text-[#A5AA9F] dark:hover:bg-[#222621] dark:hover:text-[#F4F3EE]'
                  }`}
                >
                  {tab.label} · <span className="tabular-nums">{tab.count}</span>
                </button>
              );
            })}
          </div>

          {filteredProducts.length === 0 ? (
            <div className="mt-8 rounded-xl border border-[#EAEAEA] bg-white p-10 text-center dark:border-[#262A25] dark:bg-[#151815]">
              <p className="text-base font-medium text-[#171916] dark:text-[#F4F3EE]">
                {copy.emptyTitle}
              </p>
              <p className="mt-2 text-sm text-[#5A5E55] dark:text-[#A5AA9F]">
                {copy.emptyBody}
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveCategory('all');
                  setSearchQuery('');
                }}
                className="mt-6 inline-flex items-center justify-center rounded-md border border-[#EAEAEA] bg-[#FAFAFA] px-4 py-2 text-sm font-medium text-[#171916] hover:bg-[#F5F5F5] dark:border-[#262A25] dark:bg-[#0E100E] dark:text-[#F4F3EE] dark:hover:bg-[#222621]"
              >
                {copy.emptyReset}
              </button>
            </div>
          ) : (
            <div className="mt-4 grid grid-cols-1 gap-x-12 md:grid-cols-2">
              {filteredProducts.map((product) => {
                const categoryLabel =
                  CATEGORIES.find((c) => c.id === product.category)?.label[lang] ?? product.category;
                return (
                  <div
                    key={product.id}
                    className="group flex flex-col gap-4 border-b border-[#EAEAEA] py-6 transition-colors duration-150 sm:flex-row sm:items-start sm:gap-5 dark:border-[#262A25]"
                  >
                    <button
                      type="button"
                      onClick={() => setZoomed(product)}
                      className="aspect-[4/3] w-full shrink-0 cursor-zoom-in overflow-hidden rounded-lg bg-[#F5F5F5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4D3E] sm:w-48 dark:bg-[#1E221D]"
                      aria-label={`${copy.zoomImage} — ${product.name[lang]}`}
                    >
                      <SafeImage
                        src={product.imageSrc}
                        alt={product.imageAlt[lang]}
                        fallbackLabel={product.name[lang]}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    </button>
                    <div className="flex min-w-0 flex-1 flex-col justify-between">
                      <div>
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[#5A5E55] dark:text-[#A5AA9F]">
                            <span>{categoryLabel}</span>
                            <span aria-hidden="true">·</span>
                            <span className="font-medium text-[#1B4D3E] dark:text-[#86C5AA]">
                              {product.availability[lang]}
                            </span>
                          </div>
                        </div>
                        <h3 className="mt-1.5 text-base font-semibold text-[#171916] dark:text-[#F4F3EE]">
                          <button
                            type="button"
                            onClick={() => setSelected(product)}
                            className={`text-left hover:text-[#1B4D3E] hover:underline underline-offset-4 dark:hover:text-[#86C5AA] ${FOCUS_SM}`}
                          >
                            {product.name[lang]}
                          </button>
                        </h3>
                        <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-[#5A5E55] dark:text-[#A5AA9F]">
                          {product.description[lang]}
                        </p>
                      </div>
                      <div className="mt-3 flex items-center justify-between gap-3">
                        <p className="text-xs text-[#5A5E55] dark:text-[#A5AA9F]">
                          {product.unit[lang]}
                        </p>
                        <button
                          type="button"
                          onClick={() => setSelected(product)}
                          className={`text-xs font-semibold text-[#1B4D3E] underline-offset-4 hover:underline whitespace-nowrap shrink-0 dark:text-[#86C5AA] ${FOCUS_SM}`}
                        >
                          {copy.viewDetails}
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          <p className="mt-8 text-xs text-[#5A5E55] dark:text-[#A5AA9F]">
            {copy.catalogDisclaimer}
          </p>
        </div>
      </section>

      <AnimatePresence>
        {selected && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="PamPam-product-modal-title"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              onClick={() => setSelected(null)}
              className="fixed inset-0 bg-black/60 backdrop-blur-xs"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 6 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 w-full max-w-2xl overflow-hidden rounded-xl border border-[#EAEAEA] bg-white shadow-xl dark:border-[#262A25] dark:bg-[#151815]"
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label={copy.modalClose}
                className="absolute right-4 top-4 z-20 inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#EAEAEA] bg-white/95 text-[#171916] hover:bg-[#F5F5F5] dark:border-[#262A25] dark:bg-[#0E100E]/95 dark:text-[#F4F3EE] dark:hover:bg-[#222621]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
              <div className="grid grid-cols-1 sm:grid-cols-12">
                <div className="aspect-[4/3] bg-[#F5F5F5] sm:aspect-auto sm:col-span-5 dark:bg-[#222621]">
                  <SafeImage
                    src={selected.imageSrc}
                    alt={selected.imageAlt[lang]}
                    fallbackLabel={selected.name[lang]}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="p-6 sm:col-span-7">
                  <p className="text-xs font-medium text-[#1B4D3E] dark:text-[#86C5AA]">
                    {copy.modalKicker} ·{' '}
                    {CATEGORIES.find((c) => c.id === selected.category)?.label[lang]}
                  </p>
                  <h3
                    id="PamPam-product-modal-title"
                    className="mt-2 font-display text-2xl font-medium text-[#171916] dark:text-[#F4F3EE]"
                  >
                    {selected.name[lang]}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#5A5E55] dark:text-[#A5AA9F]">
                    {selected.description[lang]}
                  </p>
                  <dl className="mt-5 space-y-2 text-sm">
                    {selected.specs[lang].map(([term, value]) => (
                      <div
                        key={term}
                        className="flex items-start justify-between gap-4"
                      >
                        <dt className="text-[#5A5E55] dark:text-[#A5AA9F]">{term}</dt>
                        <dd className="text-right font-medium text-[#171916] dark:text-[#F4F3EE]">
                          {value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <a
                      href={`${STORE_DETAILS.whatsappHref}?text=${encodeURIComponent(
                        lang === 'fr'
                          ? `Bonjour PamPam, je souhaite connaître la disponibilité pour : ${selected.name.fr}`
                          : `Hello PamPam, could you share availability for: ${selected.name.en}`,
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-md bg-[#1B4D3E] px-4 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#133A2E] dark:bg-[#2D6A54] dark:hover:bg-[#245644]"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>{copy.modalContactCta}</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => void downloadProductSheet(selected)}
                      className={`inline-flex items-center gap-2 rounded-md border border-[#EAEAEA] px-4 py-2.5 text-sm font-medium text-[#171916] hover:bg-[#F5F5F5] dark:border-[#262A25] dark:bg-[#0E100E] dark:text-[#F4F3EE] dark:hover:bg-[#222621] ${FOCUS_SM}`}
                    >
                      <Download className="h-4 w-4" aria-hidden="true" />
                      <span>{copy.downloadProduct}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setSelected(null)}
                      className="rounded-md border border-[#EAEAEA] px-4 py-2.5 text-sm font-medium text-[#171916] hover:bg-[#F5F5F5] dark:border-[#262A25] dark:text-[#F4F3EE] dark:hover:bg-[#222621]"
                    >
                      {copy.modalClose}
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {zoomed && (
          <div
            className="fixed inset-0 z-[60] flex items-center justify-center p-2 sm:p-4"
            role="dialog"
            aria-modal="true"
            aria-label={`${copy.zoomImage} — ${zoomed.name[lang]}`}
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              onClick={() => setZoomed(null)}
              className="fixed inset-0"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              onClick={() => setZoomed(null)}
              className="relative z-10 cursor-zoom-out"
            >
              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation();
                  void downloadProductSheet(zoomed);
                }}
                aria-label={copy.downloadProduct}
                title={copy.downloadProduct}
                className={`absolute left-3 top-3 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#1B4D3E] text-white hover:bg-[#133A2E] ${FOCUS_SM}`}
              >
                <Download className="h-5 w-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setZoomed(null)}
                aria-label={copy.modalClose}
                className={`absolute right-3 top-3 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#1B4D3E] text-white hover:bg-[#133A2E] ${FOCUS_SM}`}
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
              <SafeImage
                src={zoomed.imageSrc}
                alt={zoomed.imageAlt[lang]}
                fallbackLabel={zoomed.name[lang]}
                className="max-h-[94vh] w-auto max-w-[96vw] cursor-zoom-out rounded-md object-contain"
              />
              <p className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-black/55 px-3.5 py-1.5 text-center text-sm font-medium whitespace-nowrap text-white">
                {zoomed.name[lang]}
              </p>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
