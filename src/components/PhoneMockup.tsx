"use client";

import * as React from "react";
import {
  CheckCheck,
  Mic,
  MoreVertical,
  Paperclip,
  RotateCcw,
  Sheet,
  Smile,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type Msg =
  | { id: number; kind: "patient" | "tiggy"; text: string; time: string }
  | { id: number; kind: "summary"; service: string; day: string; time: string };

type MsgInput =
  | { kind: "patient" | "tiggy"; text: string }
  | { kind: "summary"; service: string; day: string };

type Stage = "menu" | "afterInfo" | "service" | "priceFollow" | "day" | "done";

const MENU_OPTIONS = ["Book an appointment", "Prices & treatments", "Clinic timings"];
const SERVICE_OPTIONS = ["Consultation", "Check-up", "Other enquiry"];
const DAY_OPTIONS = ["Tomorrow morning", "Tomorrow afternoon", "This weekend"];

const INITIAL_MESSAGES: Msg[] = [
  {
    id: 1,
    kind: "patient",
    text: "Hi, I'd like to enquire about an appointment this week.",
    time: "9:41 AM",
  },
  {
    id: 2,
    kind: "tiggy",
    text: "Hello, and welcome to Maple Clinic. I can help with appointments, treatment information and clinic timings. What would you like to do?",
    time: "9:41 AM",
  },
];

function now() {
  return new Date().toLocaleTimeString("en-GB", { hour: "numeric", minute: "2-digit" });
}

/**
 * Interactive demonstration of a Tiggy conversation with a fictional clinic.
 * Clicking an option advances the structured flow, exactly as a patient would.
 */
export function PhoneMockup() {
  const [messages, setMessages] = React.useState<Msg[]>(INITIAL_MESSAGES);
  const [stage, setStage] = React.useState<Stage>("menu");
  const [options, setOptions] = React.useState<string[]>(MENU_OPTIONS);
  const [intent, setIntent] = React.useState<"book" | "price">("book");
  const [service, setService] = React.useState("Consultation");
  const [typing, setTyping] = React.useState(false);
  const idRef = React.useRef(3);
  const scrollRef = React.useRef<HTMLDivElement>(null);
  const timerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  React.useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [messages, typing, options]);

  React.useEffect(
    () => () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    },
    []
  );

  const reset = React.useCallback(() => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setMessages(INITIAL_MESSAGES);
    setStage("menu");
    setOptions(MENU_OPTIONS);
    setIntent("book");
    setService("Consultation");
    setTyping(false);
    idRef.current = 3;
  }, []);

  const push = (msg: MsgInput) => {
    const id = idRef.current++;
    setMessages((prev) => [...prev, { ...msg, id, time: now() } as Msg]);
  };

  const choose = (label: string) => {
    if (typing || stage === "done") return;
    push({ kind: "patient", text: label });
    setOptions([]);
    setTyping(true);

    timerRef.current = setTimeout(() => {
      setTyping(false);
      respond(label);
    }, 750);
  };

  const respond = (label: string) => {
    if (stage === "menu" || stage === "afterInfo") {
      if (label === "Book an appointment") {
        setIntent("book");
        push({ kind: "tiggy", text: "Of course. Which service is this enquiry for?" });
        setStage("service");
        setOptions(SERVICE_OPTIONS);
      } else if (label === "Prices & treatments") {
        setIntent("price");
        push({
          kind: "tiggy",
          text: "I can share the information this clinic has configured. Which service would you like to know about?",
        });
        setStage("service");
        setOptions(SERVICE_OPTIONS);
      } else if (label === "Clinic timings") {
        push({
          kind: "tiggy",
          text: "This demonstration clinic is open Monday to Friday, 9:00 AM – 6:00 PM, and Saturday, 9:00 AM – 1:00 PM.",
        });
        setStage("afterInfo");
        setOptions(["Book an appointment", "That's all, thanks"]);
      } else {
        push({
          kind: "tiggy",
          text: "You're welcome. If anything else comes up, just message us here.",
        });
        setStage("done");
        setOptions([]);
      }
      return;
    }

    if (stage === "service") {
      setService(label);
      if (intent === "book") {
        push({
          kind: "tiggy",
          text: `Thank you. When would you prefer your ${label.toLowerCase()}?`,
        });
        setStage("day");
        setOptions(DAY_OPTIONS);
      } else {
        push({
          kind: "tiggy",
          text: `For a ${label.toLowerCase()}, the clinic team can confirm exact fees and next steps. Would you like to request an appointment?`,
        });
        setStage("priceFollow");
        setOptions(["Yes, please", "No, thanks"]);
      }
      return;
    }

    if (stage === "priceFollow") {
      if (label === "Yes, please") {
        setIntent("book");
        push({ kind: "tiggy", text: "When would you prefer?" });
        setStage("day");
        setOptions(DAY_OPTIONS);
      } else {
        push({
          kind: "tiggy",
          text: "No problem at all. Feel free to message the clinic any time.",
        });
        setStage("done");
        setOptions([]);
      }
      return;
    }

    if (stage === "day") {
      push({
        kind: "tiggy",
        text: "Perfect — thank you. I've captured your appointment request for the clinic team to review.",
      });
      push({ kind: "summary", service, day: label });
      setStage("done");
      setOptions([]);
    }
  };

  return (
    <div className="relative mx-auto w-full max-w-[384px]">
      {/* Phone frame */}
      <div className="relative rounded-[2.75rem] bg-ink p-[10px] shadow-phone">
        <div className="relative flex h-[555px] flex-col overflow-hidden rounded-[2.1rem] bg-whatsapp-chat sm:h-[624px]">
          {/* Notch */}
          <div
            aria-hidden="true"
            className="absolute left-1/2 top-2 z-20 h-[22px] w-24 -translate-x-1/2 rounded-full bg-ink"
          />

          {/* Chat header */}
          <header className="z-10 flex items-center gap-3 bg-whatsapp-header px-4 pb-3 pt-11 text-white">
            <span
              aria-hidden="true"
              className="grid size-10 shrink-0 place-items-center rounded-full bg-brand-200 text-[15px] font-bold text-brand-900"
            >
              M
            </span>
            <div className="min-w-0 flex-1 leading-tight">
              <p className="truncate text-[15px] font-semibold">Maple Clinic</p>
              <p className="text-[12px] text-cream/70">Business account · demo</p>
            </div>
            <MoreVertical className="size-5 shrink-0 text-cream/80" aria-hidden="true" />
          </header>

          {/* Messages */}
          <div
            ref={scrollRef}
            className="chat-bg no-scrollbar flex-1 space-y-2 overflow-y-auto px-3 py-4"
            aria-live="polite"
          >
            <p className="mx-auto w-fit rounded-md bg-white/90 px-2.5 py-1 text-[11px] font-medium text-muted shadow-sm">
              Today
            </p>
            <p className="mx-auto max-w-[80%] rounded-lg bg-sand px-3 py-2 text-center text-[11px] leading-snug text-[#7a6a4f] shadow-sm">
              Demonstration only —
              <br />a fictional clinic,
              <br />
              not a live WhatsApp connection.
            </p>

            {messages.map((msg) => {
              if (msg.kind === "summary") {
                return (
                  <div
                    key={msg.id}
                    className="ml-auto w-[86%] animate-msg-in rounded-xl border border-line bg-white p-3 shadow-soft"
                    role="status"
                  >
                    <p className="flex items-center gap-2 text-[13px] font-semibold text-ink">
                      <span className="grid size-6 place-items-center rounded-md bg-brand-100 text-brand-700">
                        <Sheet className="size-3.5" aria-hidden="true" />
                      </span>
                      Appointment request captured
                    </p>
                    <dl className="mt-2.5 space-y-1 text-[13px]">
                      <div className="flex justify-between gap-3">
                        <dt className="text-muted">Service</dt>
                        <dd className="font-medium text-ink">{msg.service}</dd>
                      </div>
                      <div className="flex justify-between gap-3">
                        <dt className="text-muted">Preferred time</dt>
                        <dd className="font-medium text-ink">{msg.day}</dd>
                      </div>
                    </dl>
                    <p className="mt-2.5 border-t border-dashed border-line pt-2 text-[12px] text-muted">
                      Added to the clinic&apos;s enquiry sheet for the team to review.
                    </p>
                  </div>
                );
              }
              const outgoing = msg.kind === "tiggy";
              return (
                <div
                  key={msg.id}
                  className={cn(
                    "max-w-[84%] animate-msg-in rounded-lg px-3 py-2 shadow-sm",
                    outgoing
                      ? "ml-auto rounded-tr-none bg-whatsapp-out"
                      : "mr-auto rounded-tl-none bg-white"
                  )}
                >
                  <p className="text-[14px] leading-snug text-ink">{msg.text}</p>
                  <p className="mt-1 flex items-center justify-end gap-1 text-[11px] text-muted">
                    {msg.time}
                    {outgoing ? (
                      <CheckCheck className="size-3.5 text-brand-600" aria-hidden="true" />
                    ) : null}
                  </p>
                </div>
              );
            })}

            {typing ? (
              <div
                className="mr-auto flex animate-msg-in items-center gap-1.5 rounded-lg rounded-tl-none bg-white px-3.5 py-3 shadow-sm"
                aria-label="Tiggy is typing"
              >
                {[0, 1, 2].map((i) => (
                  <span
                    key={i}
                    className="size-1.5 animate-bounce rounded-full bg-muted"
                    style={{ animationDelay: `${i * 160}ms` }}
                  />
                ))}
              </div>
            ) : null}
          </div>

          {/* Quick-reply options */}
          {options.length > 0 ? (
            <div className="chat-bg px-3 pb-2 pt-1">
              <div className="overflow-hidden rounded-xl border border-line bg-white shadow-sm">
                {options.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => choose(opt)}
                    disabled={typing}
                    className="block w-full border-b border-line px-4 py-3 text-center text-[14px] font-medium text-brand-700 transition-colors last:border-b-0 hover:bg-brand-50 disabled:opacity-50"
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          ) : null}

          {/* Fake message composer */}
          <div className="flex items-center gap-2 bg-[#efe9db] px-3 py-2.5">
            <div className="flex h-10 flex-1 items-center gap-2 rounded-full bg-white px-3 text-[14px] text-muted shadow-sm">
              <Smile className="size-5 shrink-0" aria-hidden="true" />
              <span className="flex-1">Message</span>
              <Paperclip className="size-[18px] shrink-0" aria-hidden="true" />
            </div>
            <span
              aria-hidden="true"
              className="grid size-10 shrink-0 place-items-center rounded-full bg-whatsapp-accent text-charcoal-deep shadow-sm"
            >
              <Mic className="size-5" />
            </span>
          </div>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-center gap-3">
        <Button
          type="button"
          variant="secondary"
          size="sm"
          onClick={reset}
          className="bg-white/80"
        >
          <RotateCcw aria-hidden="true" />
          Replay demo
        </Button>
        <p className="text-xs text-muted">Try the buttons in the chat.</p>
      </div>
    </div>
  );
}
