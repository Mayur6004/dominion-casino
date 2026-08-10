import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Pencil, Trash2, Plus, X } from 'lucide-react';
import { useCatalog } from '@/context/CatalogContext.jsx';
import { useToast } from '@/context/ToastContext.jsx';
import { coverByIndex } from '@/assets/images/index.js';
import { ROUTES } from '@/constants/routes.js';

const blankForm = {
  title: '',
  objective: '',
  prize: '250',
  expires: 'In 1 month',
};

/* ───────────────────────── primitives ───────────────────────── */

const inputClass =
  'h-10 w-full rounded-lg border border-line bg-bg-chip px-3 text-sm text-text outline-none transition-colors placeholder:text-text-dim focus:ring-1 focus:ring-accent';

function Field({ label, required, error, children }) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-xs font-medium text-text-muted">
        {label} {required && <span className="text-promo-red">*</span>}
      </span>
      {children}
      {error && <span className="text-xs text-promo-red">{error}</span>}
    </label>
  );
}

/* ───────────────────────── add / edit drawer ───────────────────────── */

function ChallengeDrawer({ open, onClose, onSave, editing }) {
  const [form, setForm] = useState(blankForm);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (open) {
      setForm(
        editing
          ? {
              ...blankForm,
              title: editing.title ?? '',
              objective: editing.objective ?? '',
              prize: String(editing.prize ?? 0),
              expires: editing.expires ?? '',
            }
          : blankForm,
      );
      setErrors({});
    }
  }, [open, editing]);

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    if (open) document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const validate = () => {
    const next = {};
    if (!form.title.trim()) next.title = 'Challenge title is required';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const submit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    onSave({
      title: form.title.trim(),
      objective: form.objective.trim(),
      prize: Number(form.prize) || 0,
      expires: form.expires.trim(),
    });
  };

  const isValid = form.title.trim();

  return (
    <div className={`fixed inset-0 z-50 ${open ? '' : 'pointer-events-none'}`} aria-hidden={!open}>
      <div
        onClick={onClose}
        className={`absolute inset-0 bg-black/60 transition-opacity ${open ? 'opacity-100' : 'opacity-0'}`}
      />
      <aside
        role="dialog"
        aria-label={editing ? 'Edit challenge' : 'Add new challenge'}
        className={`absolute right-0 top-0 flex h-full w-full max-w-[440px] flex-col bg-bg-surface shadow-card transition-transform duration-300 ${
          open ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <header className="flex items-center justify-between border-b border-line px-5 py-4">
          <h2 className="text-base font-semibold text-text">
            {editing ? 'Edit Challenge' : 'Add New Challenge'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="grid size-9 place-items-center rounded-lg text-text-muted hover:bg-bg-chip hover:text-text"
          >
            <X size={18} />
          </button>
        </header>

        <form onSubmit={submit} className="flex-1 space-y-4 overflow-y-auto p-5" noValidate>
          <Field label="Challenge Title" required error={errors.title}>
            <input className={inputClass} value={form.title} onChange={set('title')} placeholder="e.g. Big Wild Buffalo" />
          </Field>
          <Field label="Objective">
            <textarea
              rows={3}
              className={`${inputClass} h-auto resize-none py-2`}
              value={form.objective}
              onChange={set('objective')}
              placeholder="e.g. First to get 2500x with a min. bet of 0.20 D1 Chips"
            />
          </Field>
          <div className="grid grid-cols-2 gap-4">
            <Field label="Prize">
              <input className={inputClass} type="number" step="0.01" value={form.prize} onChange={set('prize')} placeholder="250" />
            </Field>
            <Field label="Expires">
              <input className={inputClass} value={form.expires} onChange={set('expires')} placeholder="In 1 month" />
            </Field>
          </div>
        </form>

        <footer className="flex items-center gap-3 border-t border-line px-5 py-4">
          <button
            type="button"
            onClick={onClose}
            className="h-11 flex-1 rounded-lg border border-line bg-bg-chip text-sm font-semibold text-text hover:bg-bg-elevated"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={submit}
            disabled={!isValid}
            className="h-11 flex-1 rounded-lg bg-accent text-sm font-semibold text-white hover:bg-accent-hover disabled:opacity-50"
          >
            {editing ? 'Save changes' : 'Add challenge'}
          </button>
        </footer>
      </aside>
    </div>
  );
}

/* ───────────────────────── page ───────────────────────── */

export default function AdminChallengesPage() {
  const { challenges, addChallenge, updateChallenge, removeChallenge } = useCatalog();
  const { toast } = useToast();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [editing, setEditing] = useState(null);

  const openAdd = () => {
    setEditing(null);
    setDrawerOpen(true);
  };
  const openEdit = (ch) => {
    setEditing(ch);
    setDrawerOpen(true);
  };
  const closeDrawer = () => {
    setDrawerOpen(false);
    setEditing(null);
  };

  const saveChallenge = (patch) => {
    if (editing) {
      updateChallenge(editing.id, patch);
      toast(`Updated "${patch.title}".`);
    } else {
      addChallenge({
        id: `ch-${Date.now()}`,
        cover: coverByIndex(challenges.length),
        ...patch,
      });
      toast(`Added "${patch.title}".`);
    }
    closeDrawer();
  };

  const handleDelete = (ch) => {
    removeChallenge(ch.id);
    toast(`Removed "${ch.title}".`);
    if (editing?.id === ch.id) closeDrawer();
  };

  return (
    <div className="mx-auto max-w-8xl">
      <Link
        to={ROUTES.ADMIN}
        className="mb-4 inline-flex items-center gap-1.5 text-sm text-text-muted hover:text-text"
      >
        <ArrowLeft size={16} /> Back to dashboard
      </Link>

      <div className="mb-6 flex items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-text">Challenges</h1>
          <p className="text-sm text-text-muted">{challenges.length} active challenges.</p>
        </div>
        <button
          type="button"
          onClick={openAdd}
          className="inline-flex h-10 items-center gap-2 rounded-lg bg-accent px-4 text-sm font-semibold text-white hover:bg-accent-hover"
        >
          <Plus size={16} /> Add New Challenge
        </button>
      </div>

      <div className="overflow-x-auto rounded-xl border border-line bg-bg-surface">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead>
            <tr className="border-b border-line text-text-muted">
              <th className="px-4 py-3 font-medium">Title</th>
              <th className="px-4 py-3 font-medium">Objective</th>
              <th className="px-4 py-3 font-medium">Prize</th>
              <th className="px-4 py-3 font-medium">Expires</th>
              <th className="px-4 py-3 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {challenges.map((ch) => (
              <tr key={ch.id} className="border-b border-line/60 last:border-0">
                <td className="px-4 py-3 font-medium text-text">{ch.title}</td>
                <td className="max-w-xs truncate px-4 py-3 text-text-muted">{ch.objective}</td>
                <td className="px-4 py-3 text-text-muted">{ch.prize}</td>
                <td className="px-4 py-3 text-text-muted">{ch.expires}</td>
                <td className="px-4 py-3">
                  <div className="flex justify-end gap-1.5">
                    <button
                      type="button"
                      onClick={() => openEdit(ch)}
                      className="inline-flex items-center gap-1 rounded-md border border-line px-2.5 py-1.5 text-xs text-text-muted hover:bg-bg-chip hover:text-text"
                    >
                      <Pencil size={14} /> Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(ch)}
                      className="inline-flex items-center gap-1 rounded-md border border-line px-2.5 py-1.5 text-xs text-promo-red hover:bg-promo-red/10"
                    >
                      <Trash2 size={14} /> Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <ChallengeDrawer open={drawerOpen} editing={editing} onClose={closeDrawer} onSave={saveChallenge} />
    </div>
  );
}
