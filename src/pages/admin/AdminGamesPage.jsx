import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Pencil, Trash2, Plus, X } from 'lucide-react';
import { useCatalog } from '@/context/CatalogContext.jsx';
import { useToast } from '@/context/ToastContext.jsx';
import { coverByIndex } from '@/assets/images/index.js';
import { ROUTES } from '@/constants/routes.js';

const GENRES = [
  'slots', 'live-casino', 'blackjack', 'baccarat', 'roulette',
  'game-shows', 'originals', 'poker',
];

const blankForm = {
  title: '',
  genre: GENRES[0],
  provider: '',
  rtp: '96.0',
  price: '0',
  rating: '4.5',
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

function GameDrawer({ open, onClose, onSave, editing }) {
  const [form, setForm] = useState(blankForm);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (open) {
      setForm(
        editing
          ? {
              ...blankForm,
              title: editing.title ?? '',
              genre: editing.genre ?? GENRES[0],
              provider: editing.provider ?? '',
              rtp: String(editing.rtp ?? ''),
              price: String(editing.price ?? 0),
              rating: String(editing.rating ?? ''),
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
    if (!form.title.trim()) next.title = 'Game title is required';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const submit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    onSave({
      title: form.title.trim(),
      genre: form.genre,
      provider: form.provider.trim(),
      rtp: Number(form.rtp) || 0,
      price: Number(form.price) || 0,
      rating: Number(form.rating) || 0,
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
        aria-label={editing ? 'Edit game' : 'Add new game'}
        className={`absolute right-0 top-0 flex h-full w-full max-w-[440px] flex-col bg-bg-surface shadow-card transition-transform duration-300 ${
          open ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <header className="flex items-center justify-between border-b border-line px-5 py-4">
          <h2 className="text-base font-semibold text-text">{editing ? 'Edit Game' : 'Add New Game'}</h2>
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
          <Field label="Game Title" required error={errors.title}>
            <input className={inputClass} value={form.title} onChange={set('title')} placeholder="e.g. Big Wild Buffalo" />
          </Field>
          <Field label="Provider">
            <input className={inputClass} value={form.provider} onChange={set('provider')} placeholder="e.g. Pragmatic Play" />
          </Field>
          <div className="grid grid-cols-2 gap-4">
            <Field label="Genre">
              <select className={`${inputClass} cursor-pointer`} value={form.genre} onChange={set('genre')}>
                {GENRES.map((g) => (
                  <option key={g} value={g} className="bg-bg-elevated">{g}</option>
                ))}
              </select>
            </Field>
            <Field label="RTP %">
              <input className={inputClass} type="number" step="0.1" value={form.rtp} onChange={set('rtp')} placeholder="96.0" />
            </Field>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Field label="Price">
              <input className={inputClass} type="number" step="0.01" value={form.price} onChange={set('price')} placeholder="0" />
            </Field>
            <Field label="Rating">
              <input className={inputClass} type="number" step="0.1" min="0" max="5" value={form.rating} onChange={set('rating')} placeholder="4.5" />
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
            {editing ? 'Save changes' : 'Add game'}
          </button>
        </footer>
      </aside>
    </div>
  );
}

/* ───────────────────────── page ───────────────────────── */

export default function AdminGamesPage() {
  const { games, addGame, updateGame, removeGame } = useCatalog();
  const { toast } = useToast();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [editing, setEditing] = useState(null);

  const openAdd = () => {
    setEditing(null);
    setDrawerOpen(true);
  };
  const openEdit = (game) => {
    setEditing(game);
    setDrawerOpen(true);
  };
  const closeDrawer = () => {
    setDrawerOpen(false);
    setEditing(null);
  };

  const saveGame = (patch) => {
    if (editing) {
      updateGame(editing.id, patch);
      toast(`Updated "${patch.title}".`);
    } else {
      addGame({
        id: `game-${Date.now()}`,
        cover: coverByIndex(games.length),
        tags: [],
        isOwned: false,
        isWishlisted: false,
        isNew: true,
        jackpot: null,
        isLive: false,
        ...patch,
      });
      toast(`Added "${patch.title}".`);
    }
    closeDrawer();
  };

  const handleDelete = (game) => {
    removeGame(game.id);
    toast(`Removed "${game.title}".`);
    if (editing?.id === game.id) closeDrawer();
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
          <h1 className="text-2xl font-bold text-text">Games</h1>
          <p className="text-sm text-text-muted">{games.length} games in the catalog.</p>
        </div>
        <button
          type="button"
          onClick={openAdd}
          className="inline-flex h-10 items-center gap-2 rounded-lg bg-accent px-4 text-sm font-semibold text-white hover:bg-accent-hover"
        >
          <Plus size={16} /> Add New Game
        </button>
      </div>

      <div className="overflow-x-auto rounded-xl border border-line bg-bg-surface">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead>
            <tr className="border-b border-line text-text-muted">
              <th className="px-4 py-3 font-medium">Title</th>
              <th className="px-4 py-3 font-medium">Genre</th>
              <th className="px-4 py-3 font-medium">Provider</th>
              <th className="px-4 py-3 font-medium">RTP</th>
              <th className="px-4 py-3 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {games.map((game) => (
              <tr key={game.id} className="border-b border-line/60 last:border-0">
                <td className="px-4 py-3 font-medium text-text">{game.title}</td>
                <td className="px-4 py-3 text-text-muted">{game.genre}</td>
                <td className="px-4 py-3 text-text-muted">{game.provider}</td>
                <td className="px-4 py-3 text-text-muted">{game.rtp}%</td>
                <td className="px-4 py-3">
                  <div className="flex justify-end gap-1.5">
                    <button
                      type="button"
                      onClick={() => openEdit(game)}
                      className="inline-flex items-center gap-1 rounded-md border border-line px-2.5 py-1.5 text-xs text-text-muted hover:bg-bg-chip hover:text-text"
                    >
                      <Pencil size={14} /> Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(game)}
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

      <GameDrawer open={drawerOpen} editing={editing} onClose={closeDrawer} onSave={saveGame} />
    </div>
  );
}
