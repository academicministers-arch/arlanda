"use client";
import { useEffect, useRef, useState } from "react";
import { CONTACT, WHATSAPP_GREETING } from "@/lib/contact";

/** The WhatsApp logo mark. */
function WhatsAppIcon({ className = "h-5 w-5" }: { className?: string }) {
  return <svg aria-hidden viewBox="0 0 24 24" className={className} fill="currentColor"><path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.14-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.07.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35zM12.05 21.78h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.89-9.88 2.64 0 5.12 1.03 6.99 2.9a9.82 9.82 0 0 1 2.89 6.99c0 5.45-4.44 9.88-9.88 9.88zM20.52 3.45A11.82 11.82 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.69 1.45h.01c6.55 0 11.89-5.34 11.89-11.89 0-3.18-1.24-6.16-3.43-8.46z"/></svg>;
}
/** A standard telephone handset. */
function PhoneIcon({ className = "h-5 w-5" }: { className?: string }) {
  return <svg aria-hidden viewBox="0 0 24 24" className={className} fill="currentColor"><path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.02-.24c1.12.37 2.33.57 3.57.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1.02l-2.2 2.2z"/></svg>;
}

type Msg = { role: "user" | "assistant"; content: string };
const GREETING = "Hello! Welcome to Arlanda Tours and Travel. How can we help make your experience better today?";
const WA = `${CONTACT.whatsappUrl}?text=${encodeURIComponent(WHATSAPP_GREETING)}`;


function sessionId() {
  try {
    let id = sessionStorage.getItem("rfw-chat");
    if (!id) { id = crypto.randomUUID(); sessionStorage.setItem("rfw-chat", id); }
    return id;
  } catch { return crypto.randomUUID(); }
}

/** Floating support chat. Fixed bottom-right; a bottom sheet on phones. Pages keep bottom padding so it never covers a form's buttons. */
export function SupportWidget() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [unread, setUnread] = useState(true);
  const sid = useRef<string>("");
  const end = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => { sid.current = sessionId(); }, []);
  useEffect(() => { end.current?.scrollIntoView({ block: "end" }); }, [msgs, busy, open]);
  useEffect(() => { if (open) { setUnread(false); setTimeout(() => input.current?.focus(), 50); } }, [open]);
  useEffect(() => {
    const k = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    if (open) document.addEventListener("keydown", k);
    return () => document.removeEventListener("keydown", k);
  }, [open]);

  async function send(e?: React.FormEvent) {
    e?.preventDefault();
    const t = text.trim();
    if (!t || busy) return;
    if (t.length > 600) { setError("Please keep your message under 600 characters."); return; }
    const next: Msg[] = [...msgs, { role: "user", content: t }];
    setMsgs(next); setText(""); setBusy(true); setError(null);
    try {
      const res = await fetch("/api/chat", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ sessionId: sid.current, messages: next }) });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Something went wrong.");
      setMsgs([...next, { role: "assistant", content: data.reply }]);
    } catch (err) {
      setError((err as Error).message === "Failed to fetch" ? "We could not connect. Please check your internet and try again." : (err as Error).message);
    } finally { setBusy(false); }
  }

  if (!open) {
    return (
      <button type="button" onClick={() => setOpen(true)} aria-label="Open customer support chat"
        className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-4 z-50 flex min-h-12 items-center rounded-full bg-forest-800 px-6 text-[11px] font-semibold uppercase tracking-[.16em] text-white shadow-soft transition hover:bg-forest-700 focus-visible:outline">
        Chat with us
        {unread && <span className="absolute right-1 top-1 h-3 w-3 rounded-full border-2 border-white bg-clay-400" aria-hidden />}
      </button>
    );
  }

  return (
    <section role="dialog" aria-label="Customer support" className="fixed inset-x-0 bottom-0 z-50 flex max-h-[85dvh] animate-sheet flex-col overflow-hidden rounded-t-3xl border border-sand-200 bg-white shadow-2xl sm:inset-x-auto sm:bottom-4 sm:right-4 sm:h-[34rem] sm:w-[22rem] sm:rounded-3xl">
      <header className="flex items-center gap-3 bg-forest-800 px-4 py-3 text-white">
        <div className="min-w-0 flex-1"><p className="truncate text-sm font-semibold">Arlanda Tours and Travel Support</p><p className="text-xs text-forest-100">Automated assistant</p></div>
        <button type="button" onClick={() => setOpen(false)} className="rounded-lg px-2 py-1.5 text-xs font-semibold hover:bg-white/15" aria-label="Minimise chat">Minimise</button>
        <button type="button" onClick={() => { setOpen(false); setMsgs([]); setError(null); }} className="rounded-lg px-2 py-1.5 text-xs font-semibold hover:bg-white/15" aria-label="Close chat and clear conversation">Close</button>
      </header>

      <div className="min-h-40 flex-1 space-y-3 overflow-y-auto bg-sand-50 p-4" role="log" aria-live="polite" aria-label="Conversation">
        <Bubble role="assistant">{GREETING}</Bubble>
        {msgs.map((m, i) => <Bubble key={i} role={m.role}>{m.content}</Bubble>)}
        {busy && <div className="flex items-center gap-2 text-xs text-ink-mute" role="status">Typing…</div>}
        {error && <p className="rounded-xl bg-red-50 px-3 py-2 text-xs text-red-800" role="alert">{error}</p>}
        <div ref={end} />
      </div>

      <div className="border-t border-sand-200 bg-white p-3">
        <div className="mb-2 grid grid-cols-2 gap-2">
          <a href={WA} target="_blank" rel="noopener noreferrer" className="flex min-h-10 items-center justify-center gap-1.5 rounded-xl bg-[#128C4A] px-2 text-xs font-semibold text-white hover:bg-[#0f7a40]"><WhatsAppIcon className="h-5 w-5" />WhatsApp us</a>
          <a href={CONTACT.telUrl} className="flex min-h-10 items-center justify-center gap-1.5 rounded-xl bg-clay-600 px-2 text-xs font-semibold text-white hover:bg-clay-700"><PhoneIcon className="h-4 w-4" />Call for urgent help</a>
        </div>
        <form onSubmit={send} className="flex gap-2">
          <label htmlFor="chat-input" className="sr-only">Your message</label>
          <input id="chat-input" ref={input} value={text} onChange={(e) => setText(e.target.value)} maxLength={600} placeholder="Type your question…" autoComplete="off" className="field !py-2" />
          <button type="submit" disabled={busy || !text.trim()} className="btn-primary !min-h-0 !px-3" aria-label="Send message">Send</button>
        </form>
        <p className="mt-2 text-[11px] leading-snug text-ink-mute">Automated answers may be incomplete. Please do not share passwords or payment details. Chats are stored for up to 90 days to improve support.</p>
      </div>
    </section>
  );
}

function Bubble({ role, children }: { role: "user" | "assistant"; children: React.ReactNode }) {
  return <div className={role === "user" ? "ml-auto max-w-[85%] whitespace-pre-line rounded-2xl rounded-br-md bg-forest-700 px-3.5 py-2 text-sm text-white" : "max-w-[85%] whitespace-pre-line rounded-2xl rounded-bl-md bg-white px-3.5 py-2 text-sm text-ink shadow-soft ring-1 ring-sand-200"}>{children}</div>;
}
