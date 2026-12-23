'use client';

import { useEffect, useState } from 'react';
import { contactOptions, type ContactVariant } from '@/lib/contact-options';

const defaults: Record<ContactVariant, string> = {
  general: 'custom',
  security: 'security',
  web: 'sites',
  development: 'development',
  graphic: 'graphic-help',
  production: 'content-help',
};

// Preserve the service selected by a page CTA without adding a visible form field.
export function ContactPlan({ variant }: { variant: ContactVariant }) {
  const [plan, setPlan] = useState(defaults[variant]);
  useEffect(() => {
    const select = (event: Event) => {
      const value = (event as CustomEvent<string>).detail;
      if (contactOptions[variant].some((option) => option.value === value)) setPlan(value);
    };
    document.addEventListener('site:plan', select);
    return () => document.removeEventListener('site:plan', select);
  }, [variant]);
  return <input type="hidden" name="plan" value={plan} />;
}
