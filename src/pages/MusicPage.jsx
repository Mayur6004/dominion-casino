import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  Download,
  Eye,
  Music2,
  Pause,
  Pencil,
  Plus,
  RefreshCw,
  Search,
  Trash2,
  Upload,
  Users,
  X,
} from 'lucide-react';
import { useToast } from '@/context/ToastContext.jsx';
import { coverByIndex } from '@/assets/images/index.js';

const GENRES = ['Lofi', 'Synthwave', 'House', 'Hip-Hop', 'Ambient', 'Jazz', 'EDM', 'Rock'];

const SEED = [
  { title: 'Neon Mirage', artist: 'Nova Pulse', album: 'Afterglow', genre: 'Synthwave', duration: '3:42', status: 'active', uploadDate: '2026-01-12' },
  { title: 'Midnight Reels', artist: 'Luna Vega', album: 'High Roller', genre: 'House', duration: '4:05', status: 'active', uploadDate: '2026-01-20' },
  { title: 'Golden Hour', artist: 'The Aces', album: 'Jackpot', genre: 'Lofi', duration: '2:58', status: 'inactive', uploadDate: '2025-12-30' },
  { title: 'Velvet Spin', artist: 'Marco Reyes', album: 'Afterglow', genre: 'Jazz', duration: '5:12', status: 'active', uploadDate: '2026-02-02' },
  { title: 'Dragon Beat', artist: 'Nova Pulse', album: 'Wildfire', genre: 'EDM', duration: '3:18', status: 'active', uploadDate: '2026-02-14' },
  { title: 'Lucky Streak', artist: 'Sienna Cole', album: 'Jackpot', genre: 'Hip-Hop', duration: '3:30', status: 'inactive', uploadDate: '2026-01-05' },
  { title: 'Deep Current', artist: 'Aria Storm', album: 'Tides', genre: 'Ambient', duration: '6:01', status: 'active', uploadDate: '2026-02-21' },
  { title: 'Royal Flush', artist: 'The Aces', album: 'High Roller', genre: 'Rock', duration: '4:44', status: 'active', uploadDate: '2026-03-01' },
  { title: 'Sunset Drive', artist: 'Luna Vega', album: 'Afterglow', genre: 'Synthwave', duration: '3:55', status: 'active', uploadDate: '2026-03-08' },
  { title: 'Cold Cards', artist: 'Marco Reyes', album: 'Wildfire', genre: 'House', duration: '4:20', status: 'inactive', uploadDate: '2025-12-18' },
  { title: 'Star Dealer', artist: 'Sienna Cole', album: 'Tides', genre: 'Lofi', duration: '2:46', status: 'active', uploadDate: '2026-03-15' },
  { title: 'Adrenaline', artist: 'Aria Storm', album: 'Jackpot', genre: 'EDM', duration: '3:09', status: 'active', uploadDate: '2026-03-22' },
  { title: 'Smoke & Mirrors', artist: 'Nova Pulse', album: 'High Roller', genre: 'Hip-Hop', duration: '3:51', status: 'inactive', uploadDate: '2026-02-26' },
  { title: 'Aurora', artist: 'Luna Vega', album: 'Tides', genre: 'Ambient', duration: '5:33', status: 'active', uploadDate: '2026-04-01' },
];

const PAGE_SIZE = 8;

const initialMusic = SEED.map((m, i) => ({ id: i + 1, thumb: coverByIndex(i), ...m }));

const blankForm = {
  title: '',
  artist: '',
  album: '',
  genre: GENRES[0],
  description: '',
  duration: '',
  status: 'active',
  thumb: null,
  audioName: '',
};

function formatDate(iso) {
  const d = new Date(`${iso}T00:00:00`);
  return d.toLocaleDateString(undefined, { day: '2-digit', month: 'short', year: 'numeric' });
}

/* ───────────────────────── primitives ───────────────────────── */

const inputClass =
  'h-10 w-full rounded-lg border border-line bg-bg-chip px-3 text-sm text-text outline-none transition-colors placeholder:text-text-dim focus:ring-1 focus:ring-accent';

function StatCard({ icon: Icon, label, value, tint }) {
  return (
    <div className="flex items-center gap-4 rounded-card border border-line bg-bg-card p-5">
      <div className={`grid size-12 shrink-0 place-items-center rounded-xl ${tint}`}>
        <Icon size={22} />
      </div>
      <div className="min-w-0">
        <p className="text-sm text-text-muted">{label}</p>
        <p className="text-2xl font-bold text-text">{value}</p>
      </div>
    </div>
  );
}

function StatusBadge({ status }) {
  const active = status === 'active';
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold capitalize ${
        active ? 'bg-green-500/15 text-green-400' : 'bg-bg-chip text-text-muted'
      }`}
    >
      <span className={`size-1.5 rounded-full ${active ? 'bg-green-400' : 'bg-text-dim'}`} />
      {status}
    </span>
  );
}

function Toggle({ checked, onChange, label }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors ${
        checked ? 'bg-accent' : 'border border-line bg-bg-chip'
      }`}
    >
      <span
        className={`inline-block size-4 rounded-full bg-white transition-transform ${
          checked ? 'translate-x-6' : 'translate-x-1'
        }`}
      />
    </button>
  );
}

function IconButton({ icon: Icon, label, onClick, danger }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      title={label}
      className={`grid size-8 place-items-center rounded-lg border border-line bg-bg-chip transition-colors ${
        danger ? 'text-text-muted hover:bg-promo-red/15 hover:text-promo-red' : 'text-text-muted hover:bg-bg-elevated hover:text-text'
      }`}
    >
      <Icon size={15} />
    </button>
  );
}

/* ───────────────────────── table skeleton ───────────────────────── */

function TableSkeleton() {
  return (
    <div className="space-y-2 p-4">
      {Array.from({ length: 6 }).map((_, i) => (
        <div key={i} className="flex animate-pulse items-center gap-4">
          <div className="size-12 rounded-lg bg-bg-chip" />
          <div className="h-3 flex-1 rounded bg-bg-chip" />
          <div className="hidden h-3 w-24 rounded bg-bg-chip sm:block" />
          <div className="hidden h-3 w-16 rounded bg-bg-chip md:block" />
          <div className="h-6 w-16 rounded-full bg-bg-chip" />
        </div>
      ))}
    </div>
  );
}

/* ───────────────────────── add / edit drawer ───────────────────────── */

function MusicDrawer({ open, onClose, onSave, editing }) {
  const [form, setForm] = useState(blankForm);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (open) {
      setForm(editing ? { ...blankForm, ...editing } : blankForm);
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
    if (!form.title.trim()) next.title = 'Music title is required';
    if (!form.artist.trim()) next.artist = 'Artist name is required';
    if (form.duration && !/^\d{1,2}:\d{2}$/.test(form.duration.trim()))
      next.duration = 'Use mm:ss format';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleThumb = (e) => {
    const file = e.target.files?.[0];
    if (file) setForm((f) => ({ ...f, thumb: URL.createObjectURL(file) }));
  };
  const handleAudio = (e) => {
    const file = e.target.files?.[0];
    if (file) setForm((f) => ({ ...f, audioName: file.name }));
  };

  const submit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    onSave(form);
  };

  const isValid = form.title.trim() && form.artist.trim();

  return (
    <div className={`fixed inset-0 z-50 ${open ? '' : 'pointer-events-none'}`} aria-hidden={!open}>
      <div
        onClick={onClose}
        className={`absolute inset-0 bg-black/60 transition-opacity ${open ? 'opacity-100' : 'opacity-0'}`}
      />
      <aside
        role="dialog"
        aria-label={editing ? 'Edit music' : 'Add new music'}
        className={`absolute right-0 top-0 flex h-full w-full max-w-[440px] flex-col bg-bg-surface shadow-card transition-transform duration-300 ${
          open ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <header className="flex items-center justify-between border-b border-line px-5 py-4">
          <h2 className="text-base font-semibold text-text">{editing ? 'Edit Music' : 'Add New Music'}</h2>
          <button type="button" onClick={onClose} aria-label="Close" className="grid size-9 place-items-center rounded-lg text-text-muted hover:bg-bg-chip hover:text-text">
            <X size={18} />
          </button>
        </header>

        <form onSubmit={submit} className="flex-1 space-y-4 overflow-y-auto p-5" noValidate>
          <Field label="Music Title" required error={errors.title}>
            <input className={inputClass} value={form.title} onChange={set('title')} placeholder="e.g. Neon Mirage" />
          </Field>
          <Field label="Artist Name" required error={errors.artist}>
            <input className={inputClass} value={form.artist} onChange={set('artist')} placeholder="e.g. Nova Pulse" />
          </Field>
          <div className="grid grid-cols-2 gap-4">
            <Field label="Album">
              <input className={inputClass} value={form.album} onChange={set('album')} placeholder="Album" />
            </Field>
            <Field label="Genre">
              <select className={`${inputClass} cursor-pointer`} value={form.genre} onChange={set('genre')}>
                {GENRES.map((g) => (
                  <option key={g} value={g} className="bg-bg-elevated">{g}</option>
                ))}
              </select>
            </Field>
          </div>
          <Field label="Description">
            <textarea
              rows={3}
              className={`${inputClass} h-auto resize-none py-2`}
              value={form.description}
              onChange={set('description')}
              placeholder="Short description…"
            />
          </Field>
          <div className="grid grid-cols-2 gap-4">
            <Field label="Duration" error={errors.duration}>
              <input className={inputClass} value={form.duration} onChange={set('duration')} placeholder="mm:ss" />
            </Field>
            <div className="flex flex-col gap-1.5">
              <span className="text-xs font-medium text-text-muted">Status</span>
              <div className="flex h-10 items-center gap-2">
                <Toggle
                  label="Status"
                  checked={form.status === 'active'}
                  onChange={(v) => setForm((f) => ({ ...f, status: v ? 'active' : 'inactive' }))}
                />
                <span className="text-sm capitalize text-text">{form.status}</span>
              </div>
            </div>
          </div>

          <Field label="Audio File">
            <label className="flex cursor-pointer items-center gap-2 rounded-lg border border-dashed border-line bg-bg-chip px-3 py-2.5 text-sm text-text-muted hover:border-accent/50">
              <Upload size={15} />
              {form.audioName || 'Choose audio file (mp3, wav)'}
              <input type="file" accept="audio/*" onChange={handleAudio} className="sr-only" />
            </label>
          </Field>
          <Field label="Thumbnail Image">
            <div className="flex items-center gap-3">
              <div className="size-14 shrink-0 overflow-hidden rounded-lg bg-bg-chip">
                {form.thumb && <img src={form.thumb} alt="" className="size-full object-cover" />}
              </div>
              <label className="flex flex-1 cursor-pointer items-center gap-2 rounded-lg border border-dashed border-line bg-bg-chip px-3 py-2.5 text-sm text-text-muted hover:border-accent/50">
                <Upload size={15} /> Upload image
                <input type="file" accept="image/*" onChange={handleThumb} className="sr-only" />
              </label>
            </div>
          </Field>
        </form>

        <footer className="flex items-center gap-3 border-t border-line px-5 py-4">
          <button type="button" onClick={onClose} className="h-11 flex-1 rounded-lg border border-line bg-bg-chip text-sm font-semibold text-text hover:bg-bg-elevated">
            Cancel
          </button>
          <button
            type="button"
            onClick={submit}
            disabled={!isValid}
            className="h-11 flex-1 rounded-lg bg-accent text-sm font-semibold text-white hover:bg-accent-hover disabled:opacity-50"
          >
            {editing ? 'Save changes' : 'Add music'}
          </button>
        </footer>
      </aside>
    </div>
  );
}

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

/* ───────────────────────── preview modal ───────────────────────── */

function PreviewModal({ track, onClose }) {
  const [playing, setPlaying] = useState(false);
  if (!track) return null;
  return (
    <div className="fixed inset-0 z-50 grid place-items-center p-4" role="dialog" aria-label="Music preview">
      <div className="absolute inset-0 bg-black/65" onClick={onClose} />
      <div className="relative w-full max-w-md overflow-hidden rounded-card border border-line bg-bg-card shadow-card">
        <button type="button" onClick={onClose} aria-label="Close" className="absolute right-3 top-3 z-10 grid size-9 place-items-center rounded-lg bg-black/40 text-white hover:bg-black/60">
          <X size={18} />
        </button>
        <div className="relative aspect-video w-full">
          <img src={track.thumb} alt={track.title} className="size-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-bg-card via-transparent to-transparent" />
        </div>
        <div className="space-y-4 p-5">
          <div>
            <h3 className="text-xl font-bold text-text">{track.title}</h3>
            <p className="text-sm text-text-muted">{track.artist} · {track.album}</p>
          </div>

          {/* audio player shell (bind src to a real audio URL when available) */}
          <div className="flex items-center gap-3 rounded-xl border border-line bg-bg-chip p-3">
            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              aria-label={playing ? 'Pause' : 'Play'}
              className="grid size-11 shrink-0 place-items-center rounded-full bg-accent text-white hover:bg-accent-hover"
            >
              {playing ? <Pause size={18} fill="currentColor" /> : <Music2 size={18} />}
            </button>
            <div className="min-w-0 flex-1">
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-bg-elevated">
                <div className={`h-full rounded-full bg-accent ${playing ? 'w-1/3' : 'w-0'} transition-all duration-500`} />
              </div>
              <div className="mt-1.5 flex justify-between text-[11px] text-text-dim">
                <span>{playing ? '1:14' : '0:00'}</span>
                <span>{track.duration}</span>
              </div>
            </div>
          </div>

          <dl className="grid grid-cols-2 gap-3 text-sm">
            <Info label="Genre" value={track.genre} />
            <Info label="Duration" value={track.duration} />
            <Info label="Uploaded" value={formatDate(track.uploadDate)} />
            <Info label="Status" value={track.status} capitalize />
          </dl>
        </div>
      </div>
    </div>
  );
}

function Info({ label, value, capitalize }) {
  return (
    <div className="rounded-lg border border-line bg-bg-chip px-3 py-2">
      <dt className="text-xs text-text-dim">{label}</dt>
      <dd className={`text-sm font-medium text-text ${capitalize ? 'capitalize' : ''}`}>{value}</dd>
    </div>
  );
}

/* ───────────────────────── confirm delete ───────────────────────── */

function ConfirmDelete({ track, onCancel, onConfirm }) {
  if (!track) return null;
  return (
    <div className="fixed inset-0 z-50 grid place-items-center p-4" role="alertdialog" aria-label="Confirm delete">
      <div className="absolute inset-0 bg-black/65" onClick={onCancel} />
      <div className="relative w-full max-w-sm rounded-card border border-line bg-bg-card p-6 text-center shadow-card">
        <div className="mx-auto mb-4 grid size-12 place-items-center rounded-full bg-promo-red/15">
          <AlertTriangle size={24} className="text-promo-red" />
        </div>
        <h3 className="text-lg font-semibold text-text">Delete this track?</h3>
        <p className="mt-1.5 text-sm text-text-muted">
          “{track.title}” by {track.artist} will be permanently removed. This can’t be undone.
        </p>
        <div className="mt-6 flex gap-3">
          <button type="button" onClick={onCancel} className="h-11 flex-1 rounded-lg border border-line bg-bg-chip text-sm font-semibold text-text hover:bg-bg-elevated">
            Cancel
          </button>
          <button type="button" onClick={onConfirm} className="h-11 flex-1 rounded-lg bg-promo-red text-sm font-semibold text-white hover:bg-promo-red/85">
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

/* ───────────────────────── page ───────────────────────── */

export default function MusicPage() {
  const { toast } = useToast();
  const [music, setMusic] = useState(initialMusic);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);

  const [title, setTitle] = useState('');
  const [artist, setArtist] = useState('');
  const [genre, setGenre] = useState('all');
  const [status, setStatus] = useState('all');
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [preview, setPreview] = useState(null);
  const [deleting, setDeleting] = useState(null);
  const nextId = useRef(initialMusic.length + 1);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 550);
    return () => clearTimeout(t);
  }, []);

  const filtered = useMemo(() => {
    return music.filter((m) => {
      if (title && !m.title.toLowerCase().includes(title.toLowerCase())) return false;
      if (artist && !m.artist.toLowerCase().includes(artist.toLowerCase())) return false;
      if (genre !== 'all' && m.genre !== genre) return false;
      if (status !== 'all' && m.status !== status) return false;
      if (from && m.uploadDate < from) return false;
      if (to && m.uploadDate > to) return false;
      return true;
    });
  }, [music, title, artist, genre, status, from, to]);

  // Reset to first page whenever the filtered set changes size.
  useEffect(() => {
    setPage(1);
  }, [title, artist, genre, status, from, to]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const pageItems = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const stats = useMemo(
    () => ({
      total: music.length,
      active: music.filter((m) => m.status === 'active').length,
      inactive: music.filter((m) => m.status === 'inactive').length,
      artists: new Set(music.map((m) => m.artist)).size,
    }),
    [music],
  );

  const hasFilters = title || artist || genre !== 'all' || status !== 'all' || from || to;
  const resetFilters = () => {
    setTitle('');
    setArtist('');
    setGenre('all');
    setStatus('all');
    setFrom('');
    setTo('');
  };

  const refresh = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toast('Music list refreshed');
    }, 500);
  };

  const saveTrack = (form) => {
    if (editing) {
      setMusic((list) => list.map((m) => (m.id === editing.id ? { ...m, ...form } : m)));
      toast('Track updated');
    } else {
      const id = nextId.current++;
      setMusic((list) => [
        { id, thumb: form.thumb || coverByIndex(id), uploadDate: new Date().toISOString().slice(0, 10), ...form },
        ...list,
      ]);
      toast('New track added');
    }
    setDrawerOpen(false);
    setEditing(null);
  };

  const confirmDelete = () => {
    setMusic((list) => list.filter((m) => m.id !== deleting.id));
    toast('Track deleted');
    setDeleting(null);
  };

  const openAdd = () => {
    setEditing(null);
    setDrawerOpen(true);
  };
  const openEdit = (m) => {
    setEditing(m);
    setDrawerOpen(true);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="font-base-runner text-[32px] capitalize leading-none text-white sm:text-[40px]">
            Music 
          </h1>
          <p className="mt-1 text-sm text-text-muted">Manage the soundtracks players hear across DOMINION.</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button type="button" onClick={() => toast('Import dialog opened')} className="inline-flex h-10 items-center gap-2 rounded-lg border border-line bg-bg-chip px-3.5 text-sm font-semibold text-text hover:bg-bg-elevated">
            <Upload size={16} /> Import
          </button>
          <button type="button" onClick={() => toast('Exporting music data…')} className="inline-flex h-10 items-center gap-2 rounded-lg border border-line bg-bg-chip px-3.5 text-sm font-semibold text-text hover:bg-bg-elevated">
            <Download size={16} /> Export
          </button>
          <button type="button" onClick={refresh} aria-label="Refresh" className="inline-flex size-10 items-center justify-center rounded-lg border border-line bg-bg-chip text-text-muted hover:bg-bg-elevated hover:text-text">
            <RefreshCw size={16} className={loading ? 'animate-spin' : ''} />
          </button>
          <button type="button" onClick={openAdd} className="inline-flex h-10 items-center gap-2 rounded-lg bg-accent px-4 text-sm font-semibold text-white hover:bg-accent-hover">
            <Plus size={16} /> Add New Music
          </button>
        </div>
      </div>

      {/* dashboard cards */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard icon={Music2} label="Total Songs" value={stats.total} tint="bg-accent/15 text-accent-soft" />
        <StatCard icon={Music2} label="Active Songs" value={stats.active} tint="bg-green-500/15 text-green-400" />
        <StatCard icon={Music2} label="Inactive Songs" value={stats.inactive} tint="bg-gold/15 text-gold" />
        <StatCard icon={Users} label="Total Artists" value={stats.artists} tint="bg-promo-red/15 text-promo-red" />
      </div>

      {/* filters */}
      <div className="grid grid-cols-1 gap-3 rounded-card border border-line bg-bg-card p-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        <div className="relative">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
          <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Search title" aria-label="Search by title" className={`${inputClass} pl-9`} />
        </div>
        <div className="relative">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
          <input value={artist} onChange={(e) => setArtist(e.target.value)} placeholder="Search artist" aria-label="Search by artist" className={`${inputClass} pl-9`} />
        </div>
        <select value={genre} onChange={(e) => setGenre(e.target.value)} aria-label="Filter by genre" className={`${inputClass} cursor-pointer`}>
          <option value="all" className="bg-bg-elevated">All genres</option>
          {GENRES.map((g) => (<option key={g} value={g} className="bg-bg-elevated">{g}</option>))}
        </select>
        <select value={status} onChange={(e) => setStatus(e.target.value)} aria-label="Filter by status" className={`${inputClass} cursor-pointer`}>
          <option value="all" className="bg-bg-elevated">All status</option>
          <option value="active" className="bg-bg-elevated">Active</option>
          <option value="inactive" className="bg-bg-elevated">Inactive</option>
        </select>
        <input type="date" value={from} onChange={(e) => setFrom(e.target.value)} aria-label="From date" className={`${inputClass} cursor-pointer`} />
        <div className="flex gap-2">
          <input type="date" value={to} onChange={(e) => setTo(e.target.value)} aria-label="To date" className={`${inputClass} cursor-pointer`} />
          <button type="button" onClick={resetFilters} disabled={!hasFilters} title="Reset filters" aria-label="Reset filters" className="grid size-10 shrink-0 place-items-center rounded-lg border border-line bg-bg-chip text-text-muted hover:bg-bg-elevated hover:text-text disabled:opacity-40">
            <X size={16} />
          </button>
        </div>
      </div>

      {/* table */}
      <div className="overflow-hidden rounded-card border border-line bg-bg-card">
        {loading ? (
          <TableSkeleton />
        ) : filtered.length === 0 ? (
          <div className="flex flex-col items-center gap-3 px-6 py-16 text-center">
            <div className="grid size-14 place-items-center rounded-full bg-bg-chip">
              <Music2 size={26} className="text-text-muted" />
            </div>
            <p className="text-base font-semibold text-text">No music found</p>
            <p className="max-w-sm text-sm text-text-muted">
              {hasFilters ? 'No tracks match your filters.' : 'Add your first track to get started.'}
            </p>
            {hasFilters ? (
              <button type="button" onClick={resetFilters} className="mt-1 rounded-lg border border-line bg-bg-chip px-4 py-2 text-sm font-semibold text-text hover:bg-bg-elevated">
                Reset filters
              </button>
            ) : (
              <button type="button" onClick={openAdd} className="mt-1 inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-white hover:bg-accent-hover">
                <Plus size={16} /> Add New Music
              </button>
            )}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-left text-sm">
              <thead>
                <tr className="border-b border-line text-xs uppercase tracking-wide text-text-dim">
                  <th className="px-4 py-3 font-medium">ID</th>
                  <th className="px-4 py-3 font-medium">Track</th>
                  <th className="hidden px-4 py-3 font-medium lg:table-cell">Album</th>
                  <th className="hidden px-4 py-3 font-medium md:table-cell">Genre</th>
                  <th className="px-4 py-3 font-medium">Duration</th>
                  <th className="px-4 py-3 font-medium">Status</th>
                  <th className="hidden px-4 py-3 font-medium xl:table-cell">Uploaded</th>
                  <th className="px-4 py-3 text-right font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {pageItems.map((m) => (
                  <tr key={m.id} className="border-b border-line/60 transition-colors last:border-0 hover:bg-bg-chip/40">
                    <td className="px-4 py-3 text-text-muted">#{String(m.id).padStart(3, '0')}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <img src={m.thumb} alt="" className="size-11 shrink-0 rounded-lg object-cover" />
                        <div className="min-w-0">
                          <p className="truncate font-semibold text-text">{m.title}</p>
                          <p className="truncate text-xs text-text-muted">{m.artist}</p>
                        </div>
                      </div>
                    </td>
                    <td className="hidden px-4 py-3 text-text-muted lg:table-cell">{m.album}</td>
                    <td className="hidden px-4 py-3 md:table-cell">
                      <span className="rounded-full bg-bg-chip px-2.5 py-1 text-xs text-text-muted">{m.genre}</span>
                    </td>
                    <td className="px-4 py-3 text-text-muted">{m.duration}</td>
                    <td className="px-4 py-3"><StatusBadge status={m.status} /></td>
                    <td className="hidden px-4 py-3 text-text-muted xl:table-cell">{formatDate(m.uploadDate)}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-end gap-1.5">
                        <IconButton icon={Eye} label="View" onClick={() => setPreview(m)} />
                        <IconButton icon={Pencil} label="Edit" onClick={() => openEdit(m)} />
                        <IconButton icon={Trash2} label="Delete" danger onClick={() => setDeleting(m)} />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* pagination */}
        {!loading && filtered.length > 0 && (
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line px-4 py-3 text-sm">
            <p className="text-text-muted">
              Showing {(page - 1) * PAGE_SIZE + 1}–{Math.min(page * PAGE_SIZE, filtered.length)} of {filtered.length}
            </p>
            <div className="flex items-center gap-1">
              <button type="button" onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={page === 1} className="rounded-lg border border-line bg-bg-chip px-3 py-1.5 font-medium text-text disabled:opacity-40">
                Prev
              </button>
              {Array.from({ length: totalPages }).map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setPage(i + 1)}
                  className={`size-8 rounded-lg text-sm font-medium ${page === i + 1 ? 'bg-accent text-white' : 'border border-line bg-bg-chip text-text-muted hover:text-text'}`}
                >
                  {i + 1}
                </button>
              ))}
              <button type="button" onClick={() => setPage((p) => Math.min(totalPages, p + 1))} disabled={page === totalPages} className="rounded-lg border border-line bg-bg-chip px-3 py-1.5 font-medium text-text disabled:opacity-40">
                Next
              </button>
            </div>
          </div>
        )}
      </div>

      <MusicDrawer
        open={drawerOpen}
        editing={editing}
        onClose={() => {
          setDrawerOpen(false);
          setEditing(null);
        }}
        onSave={saveTrack}
      />
      <PreviewModal track={preview} onClose={() => setPreview(null)} />
      <ConfirmDelete track={deleting} onCancel={() => setDeleting(null)} onConfirm={confirmDelete} />
    </div>
  );
}
