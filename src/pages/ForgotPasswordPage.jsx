import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Loader2, MailCheck, AlertTriangle } from 'lucide-react';
import AuthLayout from '@/components/features/auth/AuthLayout.jsx';
import FormInput from '@/components/features/auth/FormInput.jsx';
import { ROUTES } from '@/constants/routes.js';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const RESEND_COOLDOWN = 30; // seconds — demonstrates server-side rate limiting

/** Masks an email for display without confirming the account exists. */
function maskEmail(email) {
  const [user, domain] = email.split('@');
  if (!domain) return email;
  const head = user.slice(0, 2);
  return `${head}${'•'.repeat(Math.max(user.length - 2, 1))}@${domain}`;
}

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [status, setStatus] = useState('idle'); // idle | loading | success | error
  const [serverError, setServerError] = useState('');
  const [cooldown, setCooldown] = useState(0);
  const submittedEmail = useRef('');

  const isValid = EMAIL_RE.test(email.trim());

  // Resend rate-limit countdown.
  useEffect(() => {
    if (cooldown <= 0) return undefined;
    const t = setTimeout(() => setCooldown((c) => c - 1), 1000);
    return () => clearTimeout(t);
  }, [cooldown]);

  const validate = () => {
    const value = email.trim();
    if (!value) return 'Email address is required';
    if (!EMAIL_RE.test(value)) return 'Enter a valid email address';
    return '';
  };

  const sendResetLink = async (isResend = false) => {
    setServerError('');
    setStatus('loading');
    try {
      // Simulated request. In production this POSTs to /auth/forgot-password with
      // a CSRF token; the server ALWAYS returns 200 with a generic message so an
      // attacker cannot tell whether an account exists (email-enumeration safe),
      // and rate-limits repeated requests per IP/email.
      await new Promise((resolve, reject) => {
        setTimeout(() => {
          // Demo hook for the error UI without leaking account existence:
          if (email.trim().toLowerCase().endsWith('@error.test')) {
            reject(new Error('network'));
          } else {
            resolve();
          }
        }, 1200);
      });

      submittedEmail.current = email.trim();
      setStatus('success');
      setCooldown(RESEND_COOLDOWN);
      if (isResend) {
        // keep success view; cooldown restarted above
      }
    } catch {
      setStatus('error');
      setServerError(
        'We couldn’t send the reset link right now. Please check your connection and try again.',
      );
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const next = validate();
    setError(next);
    if (next) return;
    sendResetLink(false);
  };

  /* ───────────── Success state ───────────── */
  if (status === 'success') {
    return (
      <AuthLayout>
        <div className="animate-slide-up text-center" role="status" aria-live="polite">
          <div className="mx-auto mb-6 grid size-[88px] place-items-center rounded-full bg-accent/15">
            <div className="grid size-[64px] place-items-center rounded-full bg-accent/25">
              <MailCheck size={32} className="text-accent-soft" />
            </div>
          </div>

          <h2 className="text-[32px] font-bold leading-tight text-white md:text-[40px]">
            Check your email
          </h2>
          <p className="mx-auto mt-4 max-w-[420px] text-sm text-text-muted md:text-base">
            Password reset instructions have been sent to your registered email address
            {submittedEmail.current && (
              <>
                {' '}
                <span className="font-medium text-white">{maskEmail(submittedEmail.current)}</span>
              </>
            )}
            . The link expires in 30 minutes.
          </p>

          <div className="mt-9 space-y-3">
            <button
              type="button"
              onClick={() => sendResetLink(true)}
              disabled={cooldown > 0 || status === 'loading'}
              className="relative h-[58px] w-full rounded-[10px] bg-[#7717FF] text-[18px] font-semibold text-white transition-colors hover:bg-[#8a30ff] focus-visible:ring-2 focus-visible:ring-accent-soft disabled:cursor-not-allowed disabled:opacity-60 md:text-[20px]"
            >
              {cooldown > 0 ? `Resend email in ${cooldown}s` : 'Resend email'}
            </button>
            <Link
              to={ROUTES.LOGIN}
              className="flex h-[58px] w-full items-center justify-center gap-2 rounded-[10px] border border-line bg-bg-chip text-[16px] font-semibold text-text transition-colors hover:bg-bg-elevated"
            >
              <ArrowLeft size={18} /> Back to Login
            </Link>
          </div>

          <p className="mt-6 text-xs text-text-dim">
            Didn’t get it? Check your spam folder or make sure you entered the right address.
          </p>
        </div>
      </AuthLayout>
    );
  }

  /* ───────────── Form state ───────────── */
  const loading = status === 'loading';

  return (
    <AuthLayout>
      <Link
        to={ROUTES.LOGIN}
        className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-text-muted transition-colors hover:text-white"
      >
        <ArrowLeft size={16} /> Back to Login
      </Link>

      <h2 className="text-[32px] font-bold capitalize leading-none text-white md:text-[44px]">
        Forgot Password?
      </h2>
      <p className="mt-4 max-w-[440px] text-sm text-text-muted md:text-base">
        Enter your email address and we’ll send you a password reset link.
      </p>

      {serverError && (
        <div
          role="alert"
          className="mt-6 flex items-start gap-2 rounded-[8px] border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-300"
        >
          <AlertTriangle size={16} className="mt-0.5 shrink-0" />
          {serverError}
        </div>
      )}

      <form onSubmit={handleSubmit} className="mt-8 space-y-6" noValidate>
        <FormInput
          label="Email Address*"
          name="email"
          type="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (error) setError('');
            if (serverError) setServerError('');
          }}
          onBlur={() => setError(validate())}
          placeholder="Enter your email address"
          autoComplete="email"
          error={error}
        />

        <button
          type="submit"
          disabled={!isValid || loading}
          className="relative flex h-[58px] w-full items-center justify-center gap-2 rounded-[10px] bg-[#7717FF] text-[18px] font-semibold text-white shadow-[0_8px_24px_rgba(119,23,255,0.35)] transition-colors hover:bg-[#8a30ff] focus-visible:ring-2 focus-visible:ring-accent-soft disabled:cursor-not-allowed disabled:opacity-50 md:text-[20px]"
        >
          {loading ? (
            <>
              <Loader2 size={20} className="animate-spin" /> Sending…
            </>
          ) : (
            'Send Reset Link'
          )}
        </button>
      </form>

      <p className="mt-8 text-center text-sm text-text-muted md:text-[15px]">
        Remember your password?{' '}
        <Link
          to={ROUTES.LOGIN}
          className="font-semibold text-accent-soft transition-colors hover:text-white"
        >
          Log In
        </Link>
      </p>
    </AuthLayout>
  );
}
