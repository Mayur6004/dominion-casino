import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext.jsx';
import { useWallet } from '@/context/WalletContext.jsx';
import { useLocalStorage } from '@/hooks/useLocalStorage.js';
import { games, challenges } from '@/data/games.js';
import { generateReply, getGreeting } from '@/services/assistantEngine.js';

const AssistantContext = createContext(null);

const HISTORY_KEY = 'suprex:assistant:history';

let seq = 0;
const uid = (p = 'm') => `${p}-${Date.now().toString(36)}-${(seq++).toString(36)}`;

export function AssistantProvider({ children }) {
  const navigate = useNavigate();
  const { currentUser, isAdmin, users } = useAuth();
  const { openWallet } = useWallet();

  const [open, setOpen] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);
  const [typing, setTyping] = useState(false);
  const [unread, setUnread] = useState(0);
  const [messages, setMessages] = useLocalStorage(HISTORY_KEY, []);

  const timerRef = useRef(null);
  const lastUserRef = useRef(currentUser?.email ?? null);

  // Shared context handed to the engine on every turn.
  const engineCtx = useMemo(
    () => ({ user: currentUser, isAdmin, users, games, challenges }),
    [currentUser, isAdmin, users],
  );

  const greet = useCallback(
    () => [{ id: uid('a'), role: 'assistant', text: getGreeting(engineCtx), ts: Date.now() }],
    [engineCtx],
  );

  // Reset the conversation when the signed-in user changes (role-appropriate greeting).
  useEffect(() => {
    const email = currentUser?.email ?? null;
    if (email !== lastUserRef.current) {
      lastUserRef.current = email;
      setMessages(greet());
      setUnread(0);
    }
  }, [currentUser, greet, setMessages]);

  // Seed a greeting the first time the panel is opened on a fresh history.
  useEffect(() => {
    if (open && messages.length === 0) setMessages(greet());
  }, [open, messages.length, greet, setMessages]);

  useEffect(() => () => clearTimeout(timerRef.current), []);

  const openPanel = useCallback(() => {
    setOpen(true);
    setUnread(0);
  }, []);
  const closePanel = useCallback(() => {
    setOpen(false);
    setFullscreen(false);
  }, []);
  const toggleFullscreen = useCallback(() => setFullscreen((f) => !f), []);

  const clearChat = useCallback(() => {
    setMessages(greet());
  }, [greet, setMessages]);

  const send = useCallback(
    (rawText) => {
      const text = (rawText || '').trim();
      if (!text) return;

      const userMsg = { id: uid('u'), role: 'user', text, ts: Date.now() };
      setMessages((prev) => [...prev, userMsg]);
      setTyping(true);

      clearTimeout(timerRef.current);
      timerRef.current = setTimeout(
        () => {
          const reply = generateReply(text, engineCtx);
          const botMsg = {
            id: uid('a'),
            role: 'assistant',
            text: reply.text,
            chips: reply.chips,
            list: reply.list,
            escalate: reply.escalate,
            ts: Date.now(),
          };
          setTyping(false);
          setMessages((prev) => [...prev, botMsg]);
          setUnread((u) => (open ? 0 : u + 1));

          // Side effects: smart navigation & wallet.
          if (reply.walletAction) openWallet();
          if (reply.navigateTo) navigate(reply.navigateTo);
        },
        600 + Math.min(text.length * 12, 700),
      );
    },
    [engineCtx, navigate, openWallet, open, setMessages],
  );

  // Handle a chip/quick-action click: either send text, navigate, or open wallet.
  const runChip = useCallback(
    (chip) => {
      if (!chip) return;
      if (chip.walletAction) {
        openWallet();
        return;
      }
      if (chip.to) {
        if (chip.to.startsWith('mailto:')) window.location.href = chip.to;
        else navigate(chip.to);
        return;
      }
      if (chip.send) send(chip.send);
      else if (chip.label) send(chip.label);
    },
    [navigate, openWallet, send],
  );

  const value = useMemo(
    () => ({
      open,
      fullscreen,
      typing,
      unread,
      messages,
      openPanel,
      closePanel,
      toggleFullscreen,
      send,
      runChip,
      clearChat,
      isAdmin,
    }),
    [open, fullscreen, typing, unread, messages, openPanel, closePanel, toggleFullscreen, send, runChip, clearChat, isAdmin],
  );

  return <AssistantContext.Provider value={value}>{children}</AssistantContext.Provider>;
}

export function useAssistant() {
  const ctx = useContext(AssistantContext);
  if (!ctx) throw new Error('useAssistant must be used within AssistantProvider');
  return ctx;
}
