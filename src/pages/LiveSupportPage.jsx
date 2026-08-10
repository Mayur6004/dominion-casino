import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ChevronLeft,
  Clock,
  CreditCard,
  Gamepad2,
  Gift,
  Headset,
  Info,
  LifeBuoy,
  Paperclip,
  Search,
  Send,
  ShieldCheck,
  Wrench,
  X,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext.jsx';
import { useToast } from '@/context/ToastContext.jsx';

const CATEGORIES = [
  { id: 'all', label: 'All', icon: LifeBuoy },
  { id: 'account', label: 'Account', icon: ShieldCheck },
  { id: 'payments', label: 'Coins & Payments', icon: CreditCard },
  { id: 'games', label: 'Games', icon: Gamepad2 },
  { id: 'bonuses', label: 'Bonuses & VIP', icon: Gift },
  { id: 'technical', label: 'Technical', icon: Wrench },
];

const QUICK_REPLIES = [
  "I can't claim my daily reward",
  'My coins balance looks wrong',
  'A game failed to load',
  'How do I reach the next VIP tier?',
];

const now = () =>
  new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });

const INITIAL_CONVERSATIONS = [
  {
    id: 'c1',
    subject: 'Daily reward not credited',
    category: 'bonuses',
    status: 'open',
    unread: 0,
    updated: '2:14 PM',
    messages: [
      { id: 'm1', from: 'agent', text: 'Hi! Thanks for reaching out to DOMINION support. How can I help today?', time: '2:10 PM' },
      { id: 'm2', from: 'user', text: 'My daily reward chest didn’t add coins this morning.', time: '2:12 PM' },
      { id: 'm3', from: 'agent', text: 'I’m sorry about that — let me check your reward log. Can you confirm your username?', time: '2:14 PM' },
    ],
  },
  {
    id: 'c2',
    subject: 'Slots game stuck on loading',
    category: 'technical',
    status: 'pending',
    unread: 2,
    updated: 'Yesterday',
    messages: [
      { id: 'm1', from: 'user', text: 'Bow of Artemis won’t load past 80%.', time: 'Yesterday' },
      { id: 'm2', from: 'agent', text: 'Thanks for reporting. Could you try a hard refresh (Ctrl+Shift+R)?', time: 'Yesterday' },
    ],
  },
  {
    id: 'c3',
    subject: 'How does VIP cashback work?',
    category: 'bonuses',
    status: 'resolved',
    unread: 0,
    updated: 'Mon',
    messages: [
      { id: 'm1', from: 'user', text: 'How is Monday VIP cashback calculated?', time: 'Mon' },
      { id: 'm2', from: 'agent', text: 'It’s up to 15% back on net losses, credited every Monday. 🎉', time: 'Mon' },
    ],
  },
];

const AGENT = { name: 'Ava · Support', online: true, avgResponse: '~2 min' };

const STATUS_STYLES = {
  open: 'bg-green-500/15 text-green-400',
  pending: 'bg-gold/15 text-gold',
  resolved: 'bg-bg-chip text-text-muted',
};

function cannedReply(text) {
  const t = text.toLowerCase();
  if (t.includes('reward') || t.includes('bonus'))
    return 'I’ve flagged your reward log for review — any missing coins are usually credited within a few minutes. I’ll confirm shortly.';
  if (t.includes('coin') || t.includes('balance'))
    return 'Let me reconcile your balance. Balances refresh on the server; could you tell me the amount you expected to see?';
  if (t.includes('load') || t.includes('game'))
    return 'Sorry about the game issue. A hard refresh (Ctrl+Shift+R) fixes most loading hiccups — can you try that and let me know?';
  if (t.includes('vip') || t.includes('tier'))
    return 'You climb VIP tiers by wagering with coins — each tier unlocks better cashback and rewards. You’re close to the next one!';
  return 'Thanks for the details — I’m looking into this now and will get right back to you.';
}

/* ───────────────────────── Conversations list ───────────────────────── */

function ConversationList({ conversations, activeId, onSelect, search, setSearch, filter, setFilter, onNew }) {
  return (
    <div className="flex h-full flex-col">
      <div className="border-b border-line p-4">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-base font-semibold text-text">Conversations</h2>
          <button
            type="button"
            onClick={onNew}
            className="rounded-lg bg-accent px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-accent-hover"
          >
            New chat
          </button>
        </div>
        <div className="flex items-center gap-2 rounded-lg border border-line bg-bg-chip px-3 py-2">
          <Search size={15} className="text-text-muted" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search conversations…"
            aria-label="Search conversations"
            className="w-full bg-transparent text-sm text-text outline-none placeholder:text-text-dim"
          />
        </div>
        <div className="mt-3 flex gap-1.5 overflow-x-auto pb-1">
          {CATEGORIES.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setFilter(c.id)}
              className={`whitespace-nowrap rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                filter === c.id ? 'bg-accent text-white' : 'bg-bg-chip text-text-muted hover:text-text'
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto" role="list">
        {conversations.length === 0 ? (
          <p className="p-6 text-center text-sm text-text-muted">No conversations match your search.</p>
        ) : (
          conversations.map((c) => {
            const last = c.messages[c.messages.length - 1];
            const isActive = c.id === activeId;
            return (
              <button
                key={c.id}
                type="button"
                role="listitem"
                onClick={() => onSelect(c.id)}
                className={`flex w-full flex-col gap-1 border-b border-line/60 px-4 py-3 text-left transition-colors ${
                  isActive ? 'bg-bg-chip' : 'hover:bg-bg-chip/50'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="truncate text-sm font-medium text-text">{c.subject}</span>
                  <span className="shrink-0 text-[11px] text-text-dim">{c.updated}</span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="truncate text-xs text-text-muted">
                    {last.from === 'user' ? 'You: ' : ''}
                    {last.text}
                  </span>
                  {c.unread > 0 && (
                    <span className="grid size-5 shrink-0 place-items-center rounded-full bg-promo-red text-[10px] font-bold text-white">
                      {c.unread}
                    </span>
                  )}
                </div>
                <span
                  className={`mt-0.5 w-fit rounded-full px-2 py-0.5 text-[10px] font-semibold capitalize ${STATUS_STYLES[c.status]}`}
                >
                  {c.status}
                </span>
              </button>
            );
          })
        )}
      </div>
    </div>
  );
}

/* ───────────────────────── Chat panel ───────────────────────── */

function MessageBubble({ msg }) {
  const isUser = msg.from === 'user';
  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
      <div
        className={`max-w-[78%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
          isUser
            ? 'rounded-br-sm bg-accent text-white'
            : 'rounded-bl-sm border border-line bg-bg-chip text-text'
        }`}
      >
        {msg.attachment && (
          <div className="mb-1.5 flex items-center gap-2 rounded-lg bg-black/20 px-2 py-1 text-xs">
            <Paperclip size={12} /> {msg.attachment}
          </div>
        )}
        {msg.text}
        <div className={`mt-1 text-[10px] ${isUser ? 'text-white/70' : 'text-text-dim'}`}>{msg.time}</div>
      </div>
    </div>
  );
}

function TypingIndicator() {
  return (
    <div className="flex justify-start">
      <div className="flex items-center gap-1 rounded-2xl rounded-bl-sm border border-line bg-bg-chip px-4 py-3">
        {[0, 150, 300].map((d) => (
          <span
            key={d}
            className="size-1.5 animate-bounce rounded-full bg-text-muted"
            style={{ animationDelay: `${d}ms` }}
          />
        ))}
      </div>
    </div>
  );
}

function ChatPanel({ conversation, onSend, onAttach, typing, onBack, onEscalate, onToggleDetails }) {
  const [text, setText] = useState('');
  const scrollRef = useRef(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [conversation?.messages, typing]);

  if (!conversation) {
    return (
      <div className="flex h-full flex-col items-center justify-center gap-3 p-8 text-center">
        <div className="grid size-16 place-items-center rounded-full bg-bg-chip">
          <Headset size={28} className="text-accent-soft" />
        </div>
        <p className="text-base font-semibold text-text">Select a conversation</p>
        <p className="max-w-xs text-sm text-text-muted">
          Choose a chat on the left or start a new one — our team typically replies in {AGENT.avgResponse}.
        </p>
      </div>
    );
  }

  const submit = (e) => {
    e.preventDefault();
    const value = text.trim();
    if (!value) return;
    onSend(value);
    setText('');
  };

  return (
    <div className="flex h-full flex-col">
      {/* header */}
      <div className="flex items-center justify-between gap-3 border-b border-line p-4">
        <div className="flex min-w-0 items-center gap-3">
          <button
            type="button"
            onClick={onBack}
            className="grid size-9 place-items-center rounded-lg text-text-muted hover:bg-bg-chip lg:hidden"
            aria-label="Back to conversations"
          >
            <ChevronLeft size={18} />
          </button>
          <div className="relative shrink-0">
            <div className="grid size-10 place-items-center rounded-full bg-accent-gradient text-sm font-bold text-white">
              A
            </div>
            <span
              className={`absolute -bottom-0.5 -right-0.5 size-3 rounded-full border-2 border-bg-card ${
                AGENT.online ? 'bg-green-500' : 'bg-text-dim'
              }`}
            />
          </div>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-text">{AGENT.name}</p>
            <p className="text-xs text-text-muted">
              {AGENT.online ? 'Online' : 'Offline'} · responds in {AGENT.avgResponse}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="hidden items-center gap-1.5 rounded-full bg-green-500/15 px-2.5 py-1 text-[11px] font-semibold text-green-400 sm:flex">
            <Clock size={12} /> SLA: under 5 min
          </span>
          <button
            type="button"
            onClick={onEscalate}
            className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-bg-chip px-3 py-1.5 text-xs font-semibold text-text hover:bg-bg-elevated"
          >
            <AlertTriangle size={14} /> Escalate
          </button>
          <button
            type="button"
            onClick={onToggleDetails}
            className="grid size-9 place-items-center rounded-lg text-text-muted hover:bg-bg-chip xl:hidden"
            aria-label="Toggle details"
          >
            <Info size={18} />
          </button>
        </div>
      </div>

      {/* messages */}
      <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto p-4" role="log" aria-live="polite">
        {conversation.messages.map((m) => (
          <MessageBubble key={m.id} msg={m} />
        ))}
        {typing && <TypingIndicator />}
      </div>

      {/* quick replies */}
      <div className="flex gap-2 overflow-x-auto border-t border-line px-4 pt-3">
        {QUICK_REPLIES.map((q) => (
          <button
            key={q}
            type="button"
            onClick={() => onSend(q)}
            className="whitespace-nowrap rounded-full border border-line bg-bg-chip px-3 py-1.5 text-xs text-text-muted transition-colors hover:text-text"
          >
            {q}
          </button>
        ))}
      </div>

      {/* composer */}
      <form onSubmit={submit} className="flex items-center gap-2 p-4">
        <button
          type="button"
          onClick={onAttach}
          className="grid size-10 shrink-0 place-items-center rounded-lg border border-line bg-bg-chip text-text-muted hover:text-text"
          aria-label="Attach file"
        >
          <Paperclip size={18} />
        </button>
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type your message…"
          aria-label="Message"
          className="h-11 flex-1 rounded-lg border border-line bg-bg-chip px-4 text-sm text-text outline-none transition-colors placeholder:text-text-dim focus:ring-1 focus:ring-accent"
        />
        <button
          type="submit"
          disabled={!text.trim()}
          className="grid size-11 shrink-0 place-items-center rounded-lg bg-accent text-white transition-colors hover:bg-accent-hover disabled:opacity-40"
          aria-label="Send message"
        >
          <Send size={18} />
        </button>
      </form>
    </div>
  );
}

/* ───────────────────────── Details panel ───────────────────────── */

function DetailsPanel({ user, conversation, onClose, className = '' }) {
  const category = CATEGORIES.find((c) => c.id === conversation?.category);
  return (
    <div className={`flex h-full flex-col ${className}`}>
      <div className="flex items-center justify-between border-b border-line p-4">
        <h2 className="text-base font-semibold text-text">Details</h2>
        {onClose && (
          <button type="button" onClick={onClose} aria-label="Close details" className="text-text-muted hover:text-text xl:hidden">
            <X size={18} />
          </button>
        )}
      </div>
      <div className="flex-1 space-y-5 overflow-y-auto p-4">
        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-text-dim">Account</p>
          <div className="space-y-2 rounded-card border border-line bg-bg-chip p-3 text-sm">
            <Detail label="Username" value={user?.username || 'Guest'} />
            <Detail label="Email" value={user?.email || '—'} />
            <Detail label="VIP tier" value="Bronze III" />
            <Detail label="Member since" value="Dec 2025" />
          </div>
        </div>
        {conversation && (
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-text-dim">Ticket</p>
            <div className="space-y-2 rounded-card border border-line bg-bg-chip p-3 text-sm">
              <Detail label="Ref" value={`#${conversation.id.toUpperCase()}-2026`} />
              <Detail label="Category" value={category?.label || '—'} />
              <Detail label="Status" value={conversation.status} capitalize />
              <Detail label="Priority" value="Normal" />
            </div>
          </div>
        )}
        <div className="rounded-card border border-line bg-bg-chip p-3">
          <p className="text-xs font-semibold text-text">Need urgent help?</p>
          <p className="mt-1 text-xs text-text-muted">
            For account security issues, email <span className="text-accent-soft">security@dominion.gg</span>.
          </p>
        </div>
      </div>
    </div>
  );
}

function Detail({ label, value, capitalize }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <span className="text-text-muted">{label}</span>
      <span className={`font-medium text-text ${capitalize ? 'capitalize' : ''}`}>{value}</span>
    </div>
  );
}

/* ───────────────────────── Page ───────────────────────── */

export default function LiveSupportPage() {
  const { currentUser } = useAuth();
  const { toast } = useToast();

  const [conversations, setConversations] = useState(INITIAL_CONVERSATIONS);
  const [activeId, setActiveId] = useState('c1');
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');
  const [typing, setTyping] = useState(false);
  const [mobileView, setMobileView] = useState('list'); // list | chat
  const [showDetails, setShowDetails] = useState(false);

  const filtered = useMemo(() => {
    return conversations.filter((c) => {
      const matchesFilter = filter === 'all' || c.category === filter;
      const matchesSearch =
        !search ||
        c.subject.toLowerCase().includes(search.toLowerCase()) ||
        c.messages.some((m) => m.text.toLowerCase().includes(search.toLowerCase()));
      return matchesFilter && matchesSearch;
    });
  }, [conversations, filter, search]);

  const active = conversations.find((c) => c.id === activeId) || null;

  const selectConversation = (id) => {
    setActiveId(id);
    setMobileView('chat');
    setConversations((cs) => cs.map((c) => (c.id === id ? { ...c, unread: 0 } : c)));
  };

  const uid = (p) => `${p}${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;

  const appendTo = (targetId, msg) =>
    setConversations((cs) =>
      cs.map((c) =>
        c.id === targetId
          ? { ...c, updated: now(), messages: [...c.messages, msg] }
          : c,
      ),
    );

  const handleSend = (text) => {
    const value = (text || '').trim();
    if (!value || !activeId) return;
    const targetId = activeId;
    appendTo(targetId, { id: uid('u'), from: 'user', text: value, time: now() });
    setTyping(true);
    setTimeout(() => {
      setTyping(false);
      appendTo(targetId, { id: uid('a'), from: 'agent', text: cannedReply(value), time: now() });
      toast('New message from support');
    }, 1600);
  };

  const handleAttach = () => {
    if (!activeId) return;
    appendTo(activeId, {
      id: uid('u'),
      from: 'user',
      text: 'Here is a screenshot of the issue.',
      attachment: 'screenshot.png',
      time: now(),
    });
    toast('Attachment sent');
  };

  const startNew = () => {
    const id = `c${Date.now()}`;
    const conv = {
      id,
      subject: 'New support request',
      category: 'all',
      status: 'open',
      unread: 0,
      updated: now(),
      messages: [
        { id: 'm1', from: 'agent', text: `Hi ${currentUser?.username || 'there'}! You're chatting with DOMINION support. What can we help with?`, time: now() },
      ],
    };
    setConversations((cs) => [conv, ...cs]);
    setActiveId(id);
    setMobileView('chat');
    toast('Started a new conversation');
  };

  const escalate = () => {
    setConversations((cs) => cs.map((c) => (c.id === activeId ? { ...c, status: 'pending' } : c)));
    toast('Conversation escalated to a ticket');
  };

  return (
    <div className="flex h-[calc(100dvh-116px)] min-h-[460px] flex-col gap-4">
      <header className="shrink-0">
        <h1 className="font-base-runner text-[30px] capitalize leading-none text-white sm:text-[40px]">
          Live Support
        </h1>
        <p className="mt-1 text-sm text-text-muted">
          Chat with our team in real time — we typically reply in {AGENT.avgResponse}.
        </p>
      </header>

      <div className="grid min-h-0 flex-1 grid-cols-1 overflow-hidden rounded-card border border-line bg-bg-card lg:grid-cols-[320px_1fr] xl:grid-cols-[320px_1fr_300px]">
        {/* Conversations */}
        <div className={`min-h-0 overflow-hidden border-line lg:border-r ${mobileView === 'chat' ? 'hidden lg:block' : 'block'}`}>
          <ConversationList
            conversations={filtered}
            activeId={activeId}
            onSelect={selectConversation}
            search={search}
            setSearch={setSearch}
            filter={filter}
            setFilter={setFilter}
            onNew={startNew}
          />
        </div>

        {/* Chat */}
        <div className={`relative min-h-0 overflow-hidden ${mobileView === 'list' ? 'hidden lg:block' : 'block'}`}>
          <ChatPanel
            conversation={active}
            onSend={handleSend}
            onAttach={handleAttach}
            typing={typing}
            onBack={() => setMobileView('list')}
            onEscalate={escalate}
            onToggleDetails={() => setShowDetails((v) => !v)}
          />

          {/* Mobile/tablet details overlay */}
          {showDetails && (
            <div className="absolute inset-0 z-10 bg-bg-card xl:hidden">
              <DetailsPanel user={currentUser} conversation={active} onClose={() => setShowDetails(false)} />
            </div>
          )}
        </div>

        {/* Details (xl+) */}
        <DetailsPanel
          user={currentUser}
          conversation={active}
          className="hidden border-l border-line xl:flex"
        />
      </div>
    </div>
  );
}
