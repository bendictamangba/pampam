'use client';

import { useEffect, useState, type FormEvent } from 'react';
import { STORE_DETAILS, UI_COPY } from '@/src/data/boutique';
import { useAppPreferences } from '@/src/components/AppPreferencesProvider';

const INPUT_CLASS =
  'mt-1.5 h-11 w-full rounded-lg border border-[#EAEAEA] bg-[#FAFAFA] px-3.5 text-sm text-[#171916] placeholder:text-[#5A5E55]/70 focus:border-[#1B4D3E] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1B4D3E]/20 dark:border-[#262A25] dark:bg-[#0E100E] dark:text-[#F4F3EE] dark:placeholder:text-[#A5AA9F]/60 dark:focus:border-[#76B89D] dark:focus:bg-[#191C18]';
const LABEL_CLASS = 'block text-sm font-medium text-[#171916] dark:text-[#F4F3EE]';

export function ContactForm() {
  const { lang } = useAppPreferences();
  const copy = UI_COPY[lang];
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [subject, setSubject] = useState<string>(copy.subjects[0]);
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setSubject(UI_COPY[lang].subjects[0]);
    setError(null);
  }, [lang]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);

    if (name.trim().length < 2) {
      setError(
        lang === 'en'
          ? 'Please enter your full name.'
          : 'Veuillez indiquer votre nom complet.',
      );
      return;
    }

    const trimmedContact = contact.trim();
    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedContact);
    const isPhone = /^[0-9+\s().-]{7,20}$/.test(trimmedContact);
    if (!isEmail && !isPhone) {
      setError(
        lang === 'en'
          ? 'Please enter a valid email address or phone number.'
          : 'Veuillez saisir une adresse e-mail ou un téléphone valide.',
      );
      return;
    }

    if (message.trim().length < 10) {
      setError(
        lang === 'en'
          ? 'Your message must be at least 10 characters long.'
          : 'Votre message doit contenir au moins 10 caractères.',
      );
      return;
    }

    const text =
      lang === 'fr'
        ? `Bonjour PamPam, je suis ${name.trim()} (${trimmedContact}).\nSujet : ${subject}\n${message.trim()}`
        : `Hello PamPam, I am ${name.trim()} (${trimmedContact}).\nSubject: ${subject}\n${message.trim()}`;
    window.open(
      `${STORE_DETAILS.whatsappHref}?text=${encodeURIComponent(text)}`,
      '_blank',
      'noopener,noreferrer',
    );
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-xl border border-[#EAEAEA] bg-white p-6 md:p-8 dark:border-[#262A25] dark:bg-[#151815]"
    >
      <h3 className="font-display text-2xl font-semibold text-[#171916] dark:text-[#F4F3EE]">
        {copy.formTitle}
      </h3>
      <p className="mt-1.5 text-sm text-[#5A5E55] dark:text-[#A5AA9F]">
        {copy.formSubtitle}
      </p>

      {error && (
        <div
          role="alert"
          className="mt-5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800 dark:border-red-900/50 dark:bg-red-950/50 dark:text-red-200"
        >
          {error}
        </div>
      )}

      <div className="mt-6 space-y-4">
        <div>
          <label htmlFor="pam-name" className={LABEL_CLASS}>
            {copy.formName}
          </label>
          <input
            id="pam-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={copy.formNamePh}
            required
            className={INPUT_CLASS}
          />
        </div>
        <div>
          <label htmlFor="pam-contact" className={LABEL_CLASS}>
            {copy.formContact}
          </label>
          <input
            id="pam-contact"
            type="text"
            value={contact}
            onChange={(e) => setContact(e.target.value)}
            placeholder={copy.formContactPh}
            required
            className={INPUT_CLASS}
          />
        </div>
        <div>
          <label htmlFor="pam-subject" className={LABEL_CLASS}>
            {copy.formSubject}
          </label>
          <select
            id="pam-subject"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className={INPUT_CLASS}
          >
            {copy.subjects.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="pam-message" className={LABEL_CLASS}>
            {copy.formMessage}
          </label>
          <textarea
            id="pam-message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder={copy.formMessagePh}
            required
            rows={4}
            className="mt-1.5 w-full rounded-lg border border-[#EAEAEA] bg-[#FAFAFA] p-3.5 text-sm text-[#171916] placeholder:text-[#5A5E55]/70 focus:border-[#1B4D3E] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1B4D3E]/20 dark:border-[#262A25] dark:bg-[#0E100E] dark:text-[#F4F3EE] dark:placeholder:text-[#A5AA9F]/60 dark:focus:border-[#76B89D] dark:focus:bg-[#191C18]"
          />
        </div>
      </div>

      <button
        type="submit"
        className="mt-6 inline-flex h-11 w-full items-center justify-center rounded-md bg-[#1B4D3E] px-5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#133A2E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4D3E] dark:bg-[#2D6A54] dark:hover:bg-[#245644]"
      >
        {copy.formSubmit}
      </button>
    </form>
  );
}
