'use client';

import { useState } from 'react';
import { InlineWidget, useCalendlyEventListener } from 'react-calendly';
import { IconCalendar, IconCheck, IconChevronRight, IconEdit } from '@tabler/icons-react';

const CALENDLY_URL = 'https://calendly.com/revvknew/new-meeting-1';

export default function ScheduleMeeting() {
  const [firstName, setFirstName] = useState('');
  const [businessEmail, setBusinessEmail] = useState('');
  const [errors, setErrors] = useState({});
  const [step, setStep] = useState('form');

  useCalendlyEventListener({
    onEventScheduled: () => {
      setStep('success');
    },
  });

  const validate = () => {
    const newErrors = {};

    if (!firstName.trim()) {
      newErrors.firstName = 'First name is required';
    }

    if (!businessEmail.trim()) {
      newErrors.businessEmail = 'Business email is required';
    } else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(businessEmail)) {
      newErrors.businessEmail = 'Invalid email address';
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleContinue = () => {
    if (!validate()) return;

    setStep('calendar');
  };

  // STEP 1: USER DETAILS
  if (step === 'form') {
    return (
      <div className="space-y-10">
        <div>
          <h3 className="mb-7 flex items-center gap-3 border-b border-border pb-4 text-lg font-semibold text-foreground">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-sm font-bold text-primary">
              1
            </span>
            Your Details
          </h3>

          <div className="grid grid-cols-1 gap-x-7 gap-y-7 sm:grid-cols-2">
            {/* FIRST NAME */}
            <div>
              <label
                htmlFor="sched-firstName"
                className="mb-2 block text-sm font-medium text-foreground"
              >
                First Name <span className="text-primary">*</span>
              </label>

              <input
                type="text"
                id="sched-firstName"
                value={firstName}
                onChange={(e) => {
                  setFirstName(e.target.value);
                  if (errors.firstName) {
                    setErrors((prev) => ({
                      ...prev,
                      firstName: '',
                    }));
                  }
                }}
                placeholder="Enter your first name"
                autoComplete="given-name"
                className={`w-full rounded-xl border bg-background px-4 py-3 text-sm text-foreground transition-all outline-none placeholder:text-muted-foreground/70 focus:border-primary focus:ring-2 focus:ring-primary/10 ${
                  errors.firstName ? 'border-destructive' : 'border-border'
                }`}
              />

              {errors.firstName && (
                <p className="mt-2 text-xs text-destructive">{errors.firstName}</p>
              )}
            </div>

            {/* BUSINESS EMAIL */}
            <div>
              <label
                htmlFor="sched-businessEmail"
                className="mb-2 block text-sm font-medium text-foreground"
              >
                Business Email <span className="text-primary">*</span>
              </label>

              <input
                type="email"
                id="sched-businessEmail"
                value={businessEmail}
                onChange={(e) => {
                  setBusinessEmail(e.target.value);
                  if (errors.businessEmail) {
                    setErrors((prev) => ({
                      ...prev,
                      businessEmail: '',
                    }));
                  }
                }}
                placeholder="Enter your business email"
                autoComplete="email"
                className={`w-full rounded-xl border bg-background px-4 py-3 text-sm text-foreground transition-all outline-none placeholder:text-muted-foreground/70 focus:border-primary focus:ring-2 focus:ring-primary/10 ${
                  errors.businessEmail ? 'border-destructive' : 'border-border'
                }`}
              />

              {errors.businessEmail && (
                <p className="mt-2 text-xs text-destructive">{errors.businessEmail}</p>
              )}
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="flex flex-col items-center justify-between gap-5 rounded-2xl border border-border bg-muted/60 p-5 sm:flex-row sm:p-6">
          <button
            type="button"
            onClick={handleContinue}
            className="inline-flex w-full items-center justify-center rounded-xl bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground transition-all hover:bg-primary/90 sm:w-auto"
          >
            Choose a Time
            <IconChevronRight size={18} className="ml-2" />
          </button>

          <p className="max-w-xs text-center text-xs leading-relaxed text-muted-foreground sm:text-right">
            Your details will be pre-filled in the booking form.
          </p>
        </div>
      </div>
    );
  }

  // STEP 2: CALENDLY CALENDAR
  if (step === 'calendar') {
    return (
      <div className="space-y-7">
        <div>
          <h3 className="mb-5 flex items-center gap-3 border-b border-border pb-4 text-lg font-semibold text-foreground">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-sm font-bold text-primary">
              2
            </span>
            Pick a Time
          </h3>

          {/* USER DETAILS SUMMARY */}
          <div className="mb-6 flex flex-wrap items-center gap-3 rounded-xl border border-border bg-muted/60 p-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <IconCalendar size={21} stroke={1.8} />
            </div>

            <div className="min-w-0 flex-1">
              <p className="text-xs text-muted-foreground">Booking as</p>

              <p className="text-sm font-semibold break-all text-foreground">{firstName}</p>

              <p className="text-xs break-all text-muted-foreground">{businessEmail}</p>
            </div>

            <button
              type="button"
              onClick={() => setStep('form')}
              className="inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold text-primary transition-colors hover:text-primary/80"
            >
              <IconEdit size={15} />
              Edit
            </button>
          </div>
        </div>

        {/* CALENDLY WIDGET */}
        <div className="min-h-187.5 w-full overflow-hidden rounded-xl border border-border bg-background">
          <InlineWidget
            url={CALENDLY_URL}
            prefill={{
              name: firstName,
              email: businessEmail,
            }}
            pageSettings={{
              hideGdprBanner: true,
            }}
            styles={{
              height: '900px',
              width: '100%',
            }}
          />
        </div>
      </div>
    );
  }

  // STEP 3: SUCCESS
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center sm:py-24">
      <div className="mb-7 flex h-20 w-20 items-center justify-center rounded-full border border-green-500/20 bg-green-500/10 text-green-600 dark:text-green-400">
        <IconCheck size={38} stroke={2} />
      </div>

      <span className="section-eyebrow">Meeting confirmed</span>

      <h3 className="mt-3 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
        You&apos;re booked!
      </h3>

      <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground sm:text-base">
        Your meeting has been scheduled. A confirmation has been sent to{' '}
        <span className="font-semibold text-foreground">{businessEmail}</span>. We look forward to
        speaking with you.
      </p>

      <button
        type="button"
        onClick={() => {
          setStep('form');
          setFirstName('');
          setBusinessEmail('');
          setErrors({});
        }}
        className="mt-8 inline-flex items-center gap-2 rounded-xl border border-border bg-background px-5 py-3 text-sm font-semibold text-foreground transition-colors hover:border-primary hover:text-primary"
      >
        Book Another Meeting
        <IconChevronRight size={17} />
      </button>
    </div>
  );
}
