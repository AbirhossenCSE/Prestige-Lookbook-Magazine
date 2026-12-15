'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import { FormRequestError, isConnected, isEmail, sendForm, type FormKind, type FormValues } from '@/lib/forms';

interface FormCopy {
  done: string;
  off: string;
  fail: string;
  already?: string;
}

const COPY: Record<FormKind, FormCopy> = {
  inquiry: {
    done: 'Thank you. Your inquiry has been received, and we’ll be in touch about advertising in Prestige Lookbook.',
    off: 'Online inquiries aren’t open yet, so your message was not sent.',
    fail: 'Your inquiry didn’t go through. Your details are still here, so please try again.',
  },
  subscribe: {
    done: 'Thank you. You’re on the list for the digital Lookbook.',
    already: 'This address is already on the list.',
    off: 'Subscriptions aren’t open yet, so your address was not saved.',
    fail: 'We couldn’t add your address. Please try again.',
  },
};

/** Error message for each required field, by field name. */
export type RequiredMessages = Partial<Record<keyof FormValues, string>>;
export type FieldErrors = Partial<Record<string, string>>;

function readValues(form: HTMLFormElement): FormValues & { website?: string } {
  const values: Record<string, string | boolean> = {};
  for (const el of form.elements) {
    if (el instanceof HTMLInputElement && el.type === 'checkbox') values[el.name] = el.checked;
    else if (el instanceof HTMLInputElement || el instanceof HTMLSelectElement || el instanceof HTMLTextAreaElement) {
      values[el.name] = el.value.trim();
    }
  }
  return values;
}

function validate(values: FormValues, required: RequiredMessages): FieldErrors {
  const errors: FieldErrors = {};
  for (const [name, message] of Object.entries(required)) {
    const value = values[name as keyof FormValues];
    if (!value || (name === 'email' && !isEmail(String(value)))) errors[name] = message;
  }
  return errors;
}

/** Validation, sending and status for both forms. Success shows only after the server confirms. */
export function useLeadForm(kind: FormKind, required: RequiredMessages) {
  const copy = COPY[kind];
  const [errors, setErrors] = useState<FieldErrors>({});
  const [failure, setFailure] = useState('');
  const [done, setDone] = useState('');
  const [busy, setBusy] = useState(false);
  const sending = useRef(false);
  const doneRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const el = doneRef.current;
    if (!done || !el) return;
    el.focus({ preventScroll: true });
    const { top } = el.getBoundingClientRect();
    if (top < 100 || top > window.innerHeight - 80) el.scrollIntoView({ block: 'center' });
  }, [done]);

  // Once a field shows an error, re-check it as the visitor corrects it.
  function onInput(e: FormEvent<HTMLFormElement>) {
    const name = (e.target as HTMLInputElement).name;
    if (!errors[name]) return;
    const next = validate(readValues(e.currentTarget), required);
    setErrors((current) => ({ ...current, [name]: next[name] }));
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (sending.current) return;
    const form = e.currentTarget;
    const { website, ...values } = readValues(form);
    delete (values as Record<string, unknown>)['']; // the submit button has no name

    setFailure('');
    const found = validate(values, required);
    setErrors(found);
    const firstBad = Array.from(form.elements).find((el) => found[(el as HTMLInputElement).name]);
    if (firstBad) {
      (firstBad as HTMLElement).focus();
      return;
    }
    if (website) { // a hidden field that only bots fill in
      setFailure(copy.fail);
      return;
    }
    if (!isConnected(kind)) {
      setFailure(copy.off);
      console.warn(`[Prestige Lookbook] The "${kind}" form is not connected. Set it up in lib/config.ts.`);
      return;
    }

    sending.current = true;
    setBusy(true);
    try {
      await sendForm(kind, values);
      setDone(copy.done);
    } catch (err) {
      if (err instanceof FormRequestError && err.status === 409 && copy.already) {
        setDone(copy.already);
      } else {
        console.error(err);
        setFailure(copy.fail);
      }
    } finally {
      sending.current = false;
      setBusy(false);
    }
  }

  return { errors, failure, done, doneRef, busy, onInput, onSubmit };
}
