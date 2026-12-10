'use client';

import { useEffect, useState } from 'react';
import { InlineWidget, useCalendlyEventListener } from 'react-calendly';
import { IconCheck, IconX } from '@tabler/icons-react';

const CALENDLY_URL = 'https://calendly.com/revvknew/new-meeting-1';

export default function ScheduleMeetingModal({ isOpen, onClose, prefill = {} }) {
  const [isBooked, setIsBooked] = useState(false);

  useCalendlyEventListener({
    onEventScheduled: () => setIsBooked(true),
  });

  const handleClose = () => {
    setIsBooked(false);
    onClose();
  };

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') handleClose();
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  });

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="schedule-modal-title"
      onClick={handleClose}
    >
      <div
        className="relative flex w-full max-w-xl flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
       

        <div className="overflow-y-auto">
          {!isBooked ? (
            <InlineWidget
              url={CALENDLY_URL}
              prefill={{
                name: prefill.name || '',
                email: prefill.email || '',
              }}
              pageSettings={{
                hideGdprBanner: true,
                backgroundColor: 'f5f8fb',
                textColor: '000000',
                primaryColor: 'c92d6a',
              }}
              styles={{ height: '600px', width: '100%' }}
            />
          ) : (
            <div className="flex flex-col items-center px-6 py-14 text-center">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-chart-1/15 text-chart-1">
                <IconCheck size={28} stroke={2.5} />
              </div>
              <h4 className="text-xl font-semibold text-sidebar-foreground">Meeting Confirmed!</h4>
              <p className="mt-2 max-w-sm text-sm text-muted-foreground">
                Your meeting has been scheduled. Check your inbox for the calendar invitation.
              </p>
              <button
                type="button"
                onClick={handleClose}
                className="mt-6 rounded-xl bg-sidebar-primary px-6 py-2.5 text-sm font-semibold text-sidebar-primary-foreground transition-colors hover:opacity-90"
              >
                Done
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}