'use client';

import { useState, type FormEvent } from 'react';
import { Mail, MapPin, Phone } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { motion, useReducedMotion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { cn } from '@/lib/utils';

const EASE = [0.22, 1, 0.36, 1] as const;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type FieldErrors = {
  name?: string;
  email?: string;
  message?: string;
};

type FormStatus = 'idle' | 'submitting' | 'success' | 'error';

export function ContactSection() {
  const t = useTranslations('contact');
  const locale = useLocale();
  const reduceMotion = useReducedMotion();
  const isBn = locale === 'bn';

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<FormStatus>('idle');

  const phoneDisplay = t('phone');
  const phoneHref = `tel:${phoneDisplay.replace(/[\s-]/g, '')}`;
  const emailAddress = t('email');
  const address = t('address');
  // Stable Latin address for maps (bn copy uses Bengali numerals/place names)
  const mapsQuery =
    'Banani Corporate Area (Banani C/A), Banani, Dhaka-1213, Bangladesh';
  const mapsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapsQuery)}`;

  const reveal = (delay = 0) =>
    reduceMotion
      ? {
          initial: false as const,
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
        }
      : {
          initial: { opacity: 0, y: 24 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.25 },
          transition: { duration: 0.65, delay, ease: EASE },
        };

  function validate(): FieldErrors {
    const next: FieldErrors = {};
    if (!name.trim()) {
      next.name = isBn ? 'নাম প্রয়োজন।' : 'Name is required.';
    }
    if (!email.trim()) {
      next.email = isBn ? 'ইমেইল প্রয়োজন।' : 'Email is required.';
    } else if (!EMAIL_RE.test(email.trim())) {
      next.email = isBn
        ? 'সঠিক ইমেইল ঠিকানা দিন।'
        : 'Enter a valid email address.';
    }
    if (!message.trim()) {
      next.message = isBn ? 'মেসেজ প্রয়োজন।' : 'Message is required.';
    } else if (message.trim().length < 10) {
      next.message = isBn
        ? 'মেসেজ কমপক্ষে ১০ অক্ষরের হতে হবে।'
        : 'Message must be at least 10 characters.';
    }
    return next;
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setStatus('idle');
      return;
    }

    setStatus('submitting');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          message: message.trim(),
        }),
      });

      if (!res.ok) throw new Error('Request failed');

      setStatus('success');
      setName('');
      setEmail('');
      setMessage('');
      setErrors({});
    } catch {
      setStatus('error');
    }
  }

  const labelClass = cn(
    'mb-1.5 block text-sm font-medium text-navy-900',
    isBn ? 'font-bn-sans' : 'font-ui',
  );
  const fieldClass =
    'h-11 rounded-lg border-blue-100 bg-white px-3 text-base text-ink md:text-base';

  return (
    <section
      id="contact"
      className="relative scroll-mt-20 bg-transparent"
      aria-labelledby="contact-title"
    >
      <div className="mx-auto max-w-[1536px] px-4 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
        <div className="max-w-2xl">
          <motion.div
            {...reveal(0)}
            className="mb-5 h-1 w-12 rounded-full bg-gradient-to-r from-navy-900 to-blue-600"
            aria-hidden="true"
          />
          <motion.h2
            id="contact-title"
            {...reveal(0.05)}
            className={cn(
              'text-balance text-3xl font-bold leading-tight text-navy-900 sm:text-4xl lg:text-[2.75rem]',
              isBn
                ? 'font-bn-sans tracking-tight'
                : 'font-display tracking-tight uppercase',
            )}
          >
            {t('title')}
          </motion.h2>
          <motion.p
            {...reveal(0.1)}
            className={cn(
              'mt-4 text-pretty text-lg leading-relaxed text-ink-muted sm:mt-5 sm:text-xl',
              isBn ? 'font-bn-serif' : 'font-body',
            )}
          >
            {t('subtitle')}
          </motion.p>
        </div>

        <div className="mt-12 grid gap-12 lg:mt-16 lg:grid-cols-12 lg:gap-16">
          {/* Contact details */}
          <motion.div
            {...reveal(0.12)}
            className="space-y-6 lg:col-span-5"
          >
            <ContactLink
              href={phoneHref}
              label={t('phoneLabel')}
              value={phoneDisplay}
              icon={Phone}
              isBn={isBn}
            />
            <ContactLink
              href={`mailto:${emailAddress}`}
              label={t('emailLabel')}
              value={emailAddress}
              icon={Mail}
              isBn={isBn}
            />
            <ContactLink
              href={mapsHref}
              label={t('addressLabel')}
              value={address}
              icon={MapPin}
              isBn={isBn}
              external
            />
          </motion.div>

          {/* Form */}
          <motion.div {...reveal(0.18)} className="lg:col-span-7">
            <form
              onSubmit={onSubmit}
              className="space-y-5 rounded-xl border border-blue-100 bg-white p-5 sm:p-7"
              noValidate
            >
              <div>
                <label htmlFor="contact-name" className={labelClass}>
                  {t('formName')}
                </label>
                <Input
                  id="contact-name"
                  name="name"
                  autoComplete="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  aria-invalid={!!errors.name}
                  aria-describedby={errors.name ? 'contact-name-error' : undefined}
                  className={fieldClass}
                />
                {errors.name ? (
                  <p
                    id="contact-name-error"
                    className="mt-1.5 text-sm text-red-600"
                  >
                    {errors.name}
                  </p>
                ) : null}
              </div>

              <div>
                <label htmlFor="contact-email" className={labelClass}>
                  {t('formEmail')}
                </label>
                <Input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  aria-invalid={!!errors.email}
                  aria-describedby={
                    errors.email ? 'contact-email-error' : undefined
                  }
                  className={fieldClass}
                />
                {errors.email ? (
                  <p
                    id="contact-email-error"
                    className="mt-1.5 text-sm text-red-600"
                  >
                    {errors.email}
                  </p>
                ) : null}
              </div>

              <div>
                <label htmlFor="contact-message" className={labelClass}>
                  {t('formMessage')}
                </label>
                <Textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  aria-invalid={!!errors.message}
                  aria-describedby={
                    errors.message ? 'contact-message-error' : undefined
                  }
                  className="min-h-32 rounded-lg border-blue-100 bg-white px-3 py-2.5 text-base text-ink md:text-base"
                />
                {errors.message ? (
                  <p
                    id="contact-message-error"
                    className="mt-1.5 text-sm text-red-600"
                  >
                    {errors.message}
                  </p>
                ) : null}
              </div>

              {status === 'success' ? (
                <p
                  className={cn(
                    'text-sm text-blue-600',
                    isBn ? 'font-bn-sans' : 'font-ui',
                  )}
                  role="status"
                >
                  {isBn
                    ? 'ধন্যবাদ — আমরা শীঘ্রই যোগাযোগ করব।'
                    : "Thanks — we'll get back to you soon."}
                </p>
              ) : null}
              {status === 'error' ? (
                <p
                  className={cn(
                    'text-sm text-red-600',
                    isBn ? 'font-bn-sans' : 'font-ui',
                  )}
                  role="alert"
                >
                  {isBn
                    ? 'কিছু সমস্যা হয়েছে। আবার চেষ্টা করুন।'
                    : 'Something went wrong. Please try again.'}
                </p>
              ) : null}

              <Button
                type="submit"
                size="lg"
                disabled={status === 'submitting'}
                className={cn(
                  'h-11 w-full bg-blue-600 px-6 text-base text-white hover:bg-blue-600/90 sm:w-auto',
                  isBn ? 'font-bn-sans' : 'font-ui',
                )}
              >
                {status === 'submitting'
                  ? isBn
                    ? 'পাঠানো হচ্ছে…'
                    : 'Sending…'
                  : t('formSubmit')}
              </Button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function ContactLink({
  href,
  label,
  value,
  icon: Icon,
  isBn,
  external,
}: {
  href: string;
  label: string;
  value: string;
  icon: typeof Phone;
  isBn: boolean;
  external?: boolean;
}) {
  return (
    <div className="flex gap-4">
      <span
        className="mt-0.5 flex size-10 shrink-0 items-center justify-center rounded-lg bg-blue-100 text-blue-600"
        aria-hidden="true"
      >
        <Icon className="size-5" strokeWidth={1.75} />
      </span>
      <div className="min-w-0">
        <p
          className={cn(
            'text-sm font-medium text-ink-muted',
            isBn ? 'font-bn-sans' : 'font-ui',
          )}
        >
          {label}
        </p>
        <a
          href={href}
          className={cn(
            'mt-1 block text-pretty text-base font-medium text-navy-900 transition-colors hover:text-blue-600',
            'rounded-sm focus-visible:ring-3 focus-visible:ring-blue-600/50 focus-visible:ring-offset-2 focus-visible:outline-none',
            isBn ? 'font-bn-sans' : 'font-ui',
          )}
          {...(external
            ? { target: '_blank', rel: 'noopener noreferrer' }
            : {})}
        >
          {value}
        </a>
      </div>
    </div>
  );
}

