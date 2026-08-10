import { useState } from 'react';
import { AlertCircle, Loader2, Send } from 'lucide-react';
import { useToast } from '@/context/ToastContext.jsx';

export const CONTACT_CATEGORIES = [
  { value: 'account', label: 'Account Issues' },
  { value: 'payments', label: 'Payments' },
  { value: 'bonuses', label: 'Bonuses' },
  { value: 'technical', label: 'Technical Support' },
  { value: 'responsible-gaming', label: 'Responsible Gaming' },
  { value: 'other', label: 'Other' },
];

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const EMPTY = { fullName: '', email: '', subject: '', category: '', message: '' };

function validate(values) {
  const errors = {};
  if (!values.fullName.trim()) errors.fullName = 'Please enter your full name.';
  else if (values.fullName.trim().length < 2) errors.fullName = 'Name must be at least 2 characters.';

  if (!values.email.trim()) errors.email = 'Please enter your email address.';
  else if (!EMAIL_RE.test(values.email.trim())) errors.email = 'Enter a valid email address.';

  if (!values.subject.trim()) errors.subject = 'Please enter a subject.';

  if (!values.category) errors.category = 'Please select a category.';

  if (!values.message.trim()) errors.message = 'Please enter a message.';
  else if (values.message.trim().length < 10) errors.message = 'Message must be at least 10 characters.';

  return errors;
}

const fieldBase =
  'w-full rounded-lg border bg-bg-chip px-4 py-2.5 text-sm text-text outline-none transition-colors placeholder:text-text-dim focus:ring-1 focus:ring-accent';

/**
 * Reusable contact form with client-side validation, loading and error states.
 * Submission is mocked (no backend in this app) and resolves via a short timeout.
 *
 * @param {{ onSubmitted?: (values: object) => void, className?: string }} props
 */
export default function ContactForm({ onSubmitted, className = '' }) {
  const { toast } = useToast();

  const [values, setValues] = useState({ ...EMPTY });
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState('idle'); // idle | submitting | success | error

  const setField = (name, value) => {
    setValues((v) => ({ ...v, [name]: value }));
    if (touched[name]) {
      setErrors((e) => ({ ...e, [name]: validate({ ...values, [name]: value })[name] }));
    }
  };

  const handleBlur = (name) => {
    setTouched((t) => ({ ...t, [name]: true }));
    setErrors((e) => ({ ...e, [name]: validate(values)[name] }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    setTouched({ fullName: true, email: true, subject: true, category: true, message: true });
    if (Object.keys(nextErrors).length > 0) {
      setStatus('idle');
      return;
    }

    setStatus('submitting');
    try {
      // Mock async submission — no backend exists in this prototype.
      await new Promise((resolve, reject) =>
        setTimeout(() => (Math.random() < 0.95 ? resolve() : reject(new Error('network'))), 1200),
      );
      setStatus('success');
      toast('Message sent — our team will reply soon.');
      onSubmitted?.(values);
      setValues({ ...EMPTY });
      setTouched({});
    } catch {
      setStatus('error');
    }
  };

  const FieldError = ({ name }) =>
    errors[name] ? (
      <p id={`${name}-error`} className="mt-1.5 flex items-center gap-1 text-xs text-promo-red">
        <AlertCircle size={13} aria-hidden="true" /> {errors[name]}
      </p>
    ) : null;

  const invalid = (name) => (errors[name] ? 'border-promo-red' : 'border-line');
  const describedBy = (name) => (errors[name] ? `${name}-error` : undefined);

  return (
    <form onSubmit={handleSubmit} noValidate className={`space-y-5 ${className}`}>
      {status === 'error' && (
        <div
          role="alert"
          className="flex items-center gap-2 rounded-lg border border-promo-red/40 bg-promo-red/10 px-4 py-3 text-sm text-promo-red"
        >
          <AlertCircle size={16} aria-hidden="true" />
          Something went wrong sending your message. Please try again.
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="fullName" className="mb-1.5 block text-sm font-medium text-text">
            Full Name
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            autoComplete="name"
            value={values.fullName}
            onChange={(e) => setField('fullName', e.target.value)}
            onBlur={() => handleBlur('fullName')}
            aria-invalid={!!errors.fullName}
            aria-describedby={describedBy('fullName')}
            placeholder="Enter full Name"
            className={`${fieldBase} ${invalid('fullName')}`}
          />
          <FieldError name="fullName" />
        </div>

        <div>
          <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-text">
            Email Address
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={(e) => setField('email', e.target.value)}
            onBlur={() => handleBlur('email')}
            aria-invalid={!!errors.email}
            aria-describedby={describedBy('email')}
            placeholder="Enter your email"
            className={`${fieldBase} ${invalid('email')}`}
          />
          <FieldError name="email" />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="subject" className="mb-1.5 block text-sm font-medium text-text">
            Subject
          </label>
          <input
            id="subject"
            name="subject"
            type="text"
            value={values.subject}
            onChange={(e) => setField('subject', e.target.value)}
            onBlur={() => handleBlur('subject')}
            aria-invalid={!!errors.subject}
            aria-describedby={describedBy('subject')}
            placeholder="How can we help?"
            className={`${fieldBase} ${invalid('subject')}`}
          />
          <FieldError name="subject" />
        </div>

        <div>
          <label htmlFor="category" className="mb-1.5 block text-sm font-medium text-text">
            Category
          </label>
          <select
            id="category"
            name="category"
            value={values.category}
            onChange={(e) => setField('category', e.target.value)}
            onBlur={() => handleBlur('category')}
            aria-invalid={!!errors.category}
            aria-describedby={describedBy('category')}
            className={`${fieldBase} ${invalid('category')} ${values.category ? 'text-text' : 'text-text-dim'}`}
          >
            <option value="" disabled>
              Select a category
            </option>
            {CONTACT_CATEGORIES.map((c) => (
              <option key={c.value} value={c.value} className="text-text">
                {c.label}
              </option>
            ))}
          </select>
          <FieldError name="category" />
        </div>
      </div>

      <div>
        <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-text">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          value={values.message}
          onChange={(e) => setField('message', e.target.value)}
          onBlur={() => handleBlur('message')}
          aria-invalid={!!errors.message}
          aria-describedby={describedBy('message')}
          placeholder="Tell us a bit more about what's going on…"
          className={`${fieldBase} ${invalid('message')} resize-y`}
        />
        <FieldError name="message" />
      </div>

      <button
        type="submit"
        disabled={status === 'submitting'}
        className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-accent px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
      >
        {status === 'submitting' ? (
          <>
            <Loader2 size={16} className="animate-spin" aria-hidden="true" /> Sending…
          </>
        ) : (
          <>
            <Send size={16} aria-hidden="true" /> Submit
          </>
        )}
      </button>
    </form>
  );
}
