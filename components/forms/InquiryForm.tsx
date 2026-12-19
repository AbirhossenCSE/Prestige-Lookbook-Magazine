'use client';

import { PrivacyLink } from '../PrivacyLink';
import { INTERESTS, useSite, type Interest } from '../SiteProvider';
import { errorProps, FieldError, FormDone, FormStatus, Honeypot, TextField } from './parts';
import { useLeadForm, type RequiredMessages } from './useLeadForm';

const REQUIRED: RequiredMessages = {
  fullName: 'Enter your full name.',
  businessName: 'Enter your business name.',
  email: 'Enter an email address, like name@example.com.',
  consent: 'Tick the box so we can reply to you.',
};

export function InquiryForm() {
  const { interest, setInterest } = useSite();
  const { errors, failure, done, doneRef, busy, onInput, onSubmit } = useLeadForm('inquiry', REQUIRED);

  if (done) return <FormDone ref={doneRef}>{done}</FormDone>;

  return (
    <form className="form" data-form="inquiry" noValidate onSubmit={onSubmit} onInput={onInput}>
      <p className="form-note field-wide">Fields marked <span className="req" aria-hidden="true">*</span> are required.</p>
      <TextField id="f-name" name="fullName" label="Full name" type="text" autoComplete="name" maxLength={120} required error={errors.fullName} />
      <TextField id="f-business" name="businessName" label="Business name" type="text" autoComplete="organization" maxLength={160} required error={errors.businessName} />
      <TextField id="f-email" name="email" label="Email address" type="email" inputMode="email" autoComplete="email" maxLength={254} required error={errors.email} />
      <TextField id="f-phone" name="phone" label="Phone number" type="tel" inputMode="tel" autoComplete="tel" maxLength={40} />
      <div className="field field-wide">
        <label htmlFor="f-interest">Advertising interest <span className="opt">Optional</span></label>
        <select id="f-interest" name="interest" value={interest} onChange={(e) => setInterest(e.target.value as Interest)}>
          <option value="">Choose one</option>
          {INTERESTS.map((option) => <option key={option}>{option}</option>)}
        </select>
      </div>
      <div className="field field-wide">
        <label htmlFor="f-message">Message <span className="opt">Optional</span></label>
        <textarea id="f-message" name="message" rows={4} maxLength={3000} />
      </div>
      <div className="field field-wide check">
        <input id="f-consent" name="consent" type="checkbox" required {...errorProps('f-consent', errors.consent)} />
        <label htmlFor="f-consent">I agree to be contacted about my inquiry. <PrivacyLink /></label>
        <FieldError id="f-consent" error={errors.consent} />
      </div>
      <Honeypot />
      <div className="field-wide form-end">
        <button className="btn btn-navy" type="submit" disabled={busy}>
          {busy ? 'Sending…' : 'Request Advertising Information'}
        </button>
        <FormStatus>{failure}</FormStatus>
      </div>
    </form>
  );
}
