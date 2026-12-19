import type { InputHTMLAttributes, ReactNode, Ref } from 'react';

/** Accessibility attributes that tie a control to its error message. */
export function errorProps(id: string, error: string | undefined) {
  return error ? { 'aria-invalid': true, 'aria-describedby': `${id}-err` } : {};
}

export function FieldError({ id, error }: { id: string; error: string | undefined }) {
  return error ? <p className="err" id={`${id}-err`}>{error}</p> : null;
}

interface TextFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  id: string;
  label: string;
  error?: string;
}

export function TextField({ id, label, error, required, ...input }: TextFieldProps) {
  return (
    <div className="field">
      <label htmlFor={id}>{label} {required ? <span className="req" aria-hidden="true">*</span> : <span className="opt">Optional</span>}</label>
      <input id={id} required={required} {...input} {...errorProps(id, error)} />
      <FieldError id={id} error={error} />
    </div>
  );
}

/** Hidden from people; anything typed here came from a bot. */
export function Honeypot() {
  return (
    <div className="hp" aria-hidden="true">
      <label>Leave this empty <input type="text" name="website" tabIndex={-1} autoComplete="off" /></label>
    </div>
  );
}

export function FormStatus({ children }: { children: ReactNode }) {
  return <p className={`form-status${children ? ' bad' : ''}`} role="status">{children}</p>;
}

export function FormDone({ ref, children }: { ref: Ref<HTMLParagraphElement>; children: ReactNode }) {
  return <p className="form-done" role="status" tabIndex={-1} ref={ref}>{children}</p>;
}
