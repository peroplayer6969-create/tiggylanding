"use client";

import * as React from "react";
import {
  Check,
  Mic,
  Phone,
  PhoneOff,
  Play,
  RotateCcw,
  Sheet,
  Volume2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type Speaker = "caller" | "tiggy";

const SCRIPT: { speaker: Speaker; text: string }[] = [
  { speaker: "caller", text: "Hi, is Dr. Rao free tomorrow at 5 PM for a checkup?" },
  {
    speaker: "tiggy",
    text: "Hello! Yes, Dr. Ananya Rao has 5:00 PM open tomorrow. Consultation is ₹500. May I book that under your name?",
  },
  { speaker: "caller", text: "Yes, Rohan Sharma, 98450 12345." },
  {
    speaker: "tiggy",
    text: "Confirmed for tomorrow at 5:00 PM, Rohan. See you at SmileCare Dental!",
  },
];

/** When each line appears (ms from call start), and when the call wraps up. */
const LINE_DELAYS = [700, 2600, 5000, 6900];
const FINISH_AT = 8600;

const BAR_COUNT = 28;
const BAR_HEIGHTS = Array.from({ length: BAR_COUNT }, (_, i) => 8 + ((i * 7) % 5) * 5);

function formatSeconds(total: number) {
  const m = Math.floor(total / 60);
  const s = total % 60;
  return `${m}:${String(s).padStart(2, "0")}`;
}

/**
 * Interactive demonstration of a Tiggy Voice call with a fictional clinic.
 * Pressing "Start Sample Call" animates a voice waveform and plays a short
 * booking transcript, ending with the booking saved to Google Sheets.
 */
export function PhoneMockup() {
  const [linesShown, setLinesShown] = React.useState(0);
  const [playing, setPlaying] = React.useState(false);
  const [finished, setFinished] = React.useState(false);
  const [seconds, setSeconds] = React.useState(0);
  const timersRef = React.useRef<ReturnType<typeof setTimeout>[]>([]);
  const intervalRef = React.useRef<ReturnType<typeof setInterval> | null>(null);
  const scrollRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [linesShown, finished]);

  React.useEffect(
    () => () => {
      timersRef.current.forEach(clearTimeout);
      if (intervalRef.current) clearInterval(intervalRef.current);
    },
    []
  );

  const clearTimers = () => {
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  };

  const startCall = () => {
    if (playing) return;
    clearTimers();
    setLinesShown(0);
    setFinished(false);
    setSeconds(0);
    setPlaying(true);

    intervalRef.current = setInterval(() => setSeconds((s) => s + 1), 1000);
    LINE_DELAYS.forEach((delay, i) => {
      timersRef.current.push(setTimeout(() => setLinesShown(i + 1), delay));
    });
    timersRef.current.push(
      setTimeout(() => {
        if (intervalRef.current) clearInterval(intervalRef.current);
        intervalRef.current = null;
        setPlaying(false);
        setFinished(true);
      }, FINISH_AT)
    );
  };

  const nextSpeaker: Speaker | undefined = SCRIPT[linesShown]?.speaker;
  const activeSpeaker: Speaker = finished
    ? "tiggy"
    : playing
      ? (nextSpeaker ?? "tiggy")
      : "caller";

  const statusText = finished
    ? "Call ended · Booking saved"
    : playing
      ? nextSpeaker === "tiggy"
        ? "Tiggy Voice is speaking…"
        : "Caller is speaking…"
      : "Tap Start Sample Call below";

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

          {/* Call header */}
          <header className="z-10 flex items-center gap-3 bg-whatsapp-header px-4 pb-3 pt-11 text-white">
            <span
              aria-hidden="true"
              className="grid size-10 shrink-0 place-items-center rounded-full bg-brand-200 text-[15px] font-bold text-brand-900"
            >
              S
            </span>
            <div className="min-w-0 flex-1 leading-tight">
              <p className="truncate text-[15px] font-semibold">SmileCare Dental Clinic</p>
              <p className="text-[12px] text-cream/70">Voice call · demo</p>
            </div>
            <Phone className="size-5 shrink-0 text-cream/80" aria-hidden="true" />
          </header>

          {/* Live call status + waveform */}
          <div className="chat-bg flex flex-col items-center px-4 pb-3 pt-4">
            <span className="relative inline-flex">
              {playing ? (
                <span
                  aria-hidden="true"
                  className="absolute inset-0 animate-ping rounded-full bg-brand-500/30"
                  style={{ animationDuration: "1.8s" }}
                />
              ) : null}
              <span
                aria-hidden="true"
                className="relative grid size-14 place-items-center rounded-full bg-charcoal font-serif text-2xl italic text-cream shadow-soft"
              >
                S
              </span>
            </span>
            <p className="mt-2.5 text-[15px] font-semibold leading-tight text-ink">
              SmileCare Dental Clinic
            </p>
            <p className="mt-0.5 text-[13px] text-muted" aria-live="polite">
              {statusText}
              {playing || finished ? ` · ${formatSeconds(seconds)}` : ""
              }
            </p>

            {/* Voice waveform */}
            <div
              aria-hidden="true"
              className="mt-2.5 flex h-9 items-center gap-[3px]"
            >
              {BAR_HEIGHTS.map((h, i) => (
                <span
                  key={i}
                  className={cn(
                    "w-[3px] origin-center rounded-full",
                    playing
                      ? cn(
                          "animate-eq",
                          activeSpeaker === "tiggy" ? "bg-brand-500" : "bg-taupe"
                        )
                      : "bg-taupe/50"
                  )}
                  style={{
                    height: `${h}px`,
                    animationDelay: `${(i % 7) * 90}ms`,
                    animationDuration: `${0.7 + (i % 3) * 0.15}s`,
                  }}
                />
              ))}
            </div>

            <div className="mt-1.5 flex items-center gap-1.5" aria-label="Languages: English, Hindi, Kannada, and 8 more Indian languages">
              {["English", "Hindi", "ಕನ್ನಡ", "+8 more"].map((lang) => (
                <span
                  key={lang}
                  className="rounded-full border border-line bg-white/80 px-2.5 py-0.5 text-[11px] font-medium text-ink/70 shadow-sm"
                >
                  {lang}
                </span>
              ))}
            </div>
          </div>

          {/* Live transcript */}
          <div
            ref={scrollRef}
            className="chat-bg no-scrollbar flex-1 space-y-2 overflow-y-auto px-3 py-3"
            aria-live="polite"
          >
            <p className="mx-auto w-fit rounded-md bg-white/90 px-2.5 py-1 text-[11px] font-medium text-muted shadow-sm">
              Today
            </p>
            <p className="mx-auto max-w-[80%] rounded-lg bg-sand px-3 py-2 text-center text-[11px] leading-snug text-[#7a6a4f] shadow-sm">
              Demonstration only —
              <br />a fictional clinic,
              <br />
              not a live phone line.
            </p>

            {linesShown === 0 && !finished ? (
              <div className="mx-auto mt-3 max-w-[85%] rounded-xl border border-dashed border-taupe/60 bg-white/60 px-4 py-3 text-center text-[13px] leading-snug text-muted">
                Press &ldquo;Start Sample Call&rdquo; to hear how a patient
                booking sounds.
              </div>
            ) : null}

            {SCRIPT.slice(0, linesShown).map((line, i) => {
              const outgoing = line.speaker === "tiggy";
              return (
                <div
                  key={i}
                  className={cn(
                    "max-w-[86%] animate-msg-in rounded-lg px-3 py-2 shadow-sm",
                    outgoing
                      ? "ml-auto rounded-tr-none bg-whatsapp-out"
                      : "mr-auto rounded-tl-none bg-white"
                  )}
                >
                  <p
                    className={cn(
                      "mb-0.5 text-[10px] font-bold uppercase tracking-wider",
                      outgoing ? "text-brand-700" : "text-taupe-dark"
                    )}
                  >
                    {outgoing ? "Tiggy Voice" : "Caller"}
                  </p>
                  <p className="text-[14px] leading-snug text-ink">{line.text}</p>
                </div>
              );
            })}

            {finished ? (
              <div
                className="mx-auto w-[92%] animate-msg-in rounded-xl border border-line bg-white p-3 shadow-soft"
                role="status"
              >
                <div className="flex flex-wrap items-center gap-2">
                  <p className="flex flex-1 items-center gap-2 text-[13px] font-semibold text-ink">
                    <span className="grid size-6 place-items-center rounded-md bg-brand-100 text-brand-700">
                      <Sheet className="size-3.5" aria-hidden="true" />
                    </span>
                    Booking confirmed
                  </p>
                  <span className="inline-flex items-center gap-1 rounded-full bg-brand-100 px-2.5 py-0.5 text-[11px] font-semibold text-brand-800">
                    <Check className="size-3" aria-hidden="true" />
                    Added to Google Sheet
                  </span>
                </div>
                <dl className="mt-2.5 space-y-1 text-[13px]">
                  <div className="flex justify-between gap-3">
                    <dt className="text-muted">Patient</dt>
                    <dd className="font-medium text-ink">Rohan Sharma · 98450 12345</dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt className="text-muted">Doctor</dt>
                    <dd className="font-medium text-ink">Dr. Ananya Rao</dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt className="text-muted">When</dt>
                    <dd className="font-medium text-ink">Tomorrow · 5:00 PM</dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt className="text-muted">Consultation</dt>
                    <dd className="font-medium text-ink">₹500</dd>
                  </div>
                </dl>
                <p className="mt-2.5 border-t border-dashed border-line pt-2 text-[12px] text-muted">
                  Call transcript and summary saved for your team.
                </p>
              </div>
            ) : null}
          </div>

          {/* Call controls (decorative) */}
          <div
            aria-hidden="true"
            className="flex items-center justify-center gap-5 bg-[#efe9db] px-3 py-3"
          >
            <span className="grid size-11 place-items-center rounded-full border border-line bg-white text-ink/70 shadow-sm">
              <Mic className="size-5" />
            </span>
            <span
              className={cn(
                "grid size-14 place-items-center rounded-full shadow-soft transition-colors",
                playing
                  ? "bg-brand-500 text-charcoal-deep"
                  : "bg-charcoal text-cream"
              )}
            >
              <PhoneOff className="size-6 rotate-[135deg]" />
            </span>
            <span className="grid size-11 place-items-center rounded-full border border-line bg-white text-ink/70 shadow-sm">
              <Volume2 className="size-5" />
            </span>
          </div>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
        <Button
          type="button"
          onClick={startCall}
          disabled={playing}
          aria-live="off"
        >
          {playing ? (
            <>
              <Phone aria-hidden="true" />
              Call in progress…
            </>
          ) : finished ? (
            <>
              <RotateCcw aria-hidden="true" />
              Replay Call
            </>
          ) : (
            <>
              <Play aria-hidden="true" />
              Start Sample Call
            </>
          )}
        </Button>
        <p className="text-xs text-muted">
          {playing
            ? "Listening to the sample call…"
            : finished
              ? "Booking saved to Google Sheet."
              : "Hear a patient booking by voice."}
        </p>
      </div>
    </div>
  );
}
