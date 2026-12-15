'use client';

import { PrivacyLink } from '../PrivacyLink';
import { FormDone, FormStatus, Honeypot, TextField } from './parts';
import { useLeadForm, type RequiredMessages } from './useLeadForm';

const REQUIRED: RequiredMessages = { email: 'Enter an email address, like name@example.com.' };

export function SubscribeForm() {
  const { errors, failure, done, doneRef, busy, onInput, onSubmit } = useLeadForm('subscribe', REQUIRED);

  if (done) return <FormDone ref={doneRef}>{done}</FormDone>;

  return (
    <form className="form form-sub" data-form="subscribe" noValidate onSubmit={onSubmit} onInput={onInput}>
      <TextField id="s-email" name="email" label="Email address" type="email" inputMode="email" autoComplete="email" maxLength={254} required error={errors.email} />
      <Honeypot />
      <button className="btn btn-gold" type="submit" disabled={busy}>
        {busy ? 'Subscribing…' : 'Subscribe to the Digital Lookbook'}
      </button>
      <p className="fine">By subscribing, you agree to receive Prestige Lookbook emails. <PrivacyLink /></p>
      <FormStatus>{failure}</FormStatus>
    </form>
  );
}
