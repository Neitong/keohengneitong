"use client";

import { useLanguage } from "@/contexts/LanguageContext";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef } from "react";
import { Button } from "./ui/Button";

// folding: the letter goes into its envelope
// flying: the plane stays in the air until the server answers
export type FlightPhase = "folding" | "flying" | "delivered" | "failed";

export const FOLD_MS = 2100;
export const MIN_FLIGHT_MS = 1500;
export const CRASH_MS = 1000;

interface Props {
  phase: FlightPhase;
  name: string;
  email: string;
  message: string;
  onDone: () => void;
}

const CLOUDS = [
  { top: "12%", width: 120, duration: 2.6, delay: 0 },
  { top: "30%", width: 76, duration: 1.9, delay: -0.8 },
  { top: "56%", width: 140, duration: 2.2, delay: -1.5 },
  { top: "76%", width: 92, duration: 1.6, delay: -0.4 },
];

const CONFETTI_COLORS = ["#f43f5e", "#fbbf24", "#22c55e", "#3b82f6", "#a855f7"];
const CONFETTI = Array.from({ length: 28 }, (_, index) => {
  const angle = (index / 28) * Math.PI * 2;
  const distance = 90 + (index % 4) * 34;
  return {
    x: Math.cos(angle) * distance,
    y: Math.sin(angle) * distance - 40,
    rotate: index * 67,
    color: CONFETTI_COLORS[index % CONFETTI_COLORS.length],
  };
});

// Covers the contact form while a message is on its way
export default function MailFlight({
  phase,
  name,
  email,
  message,
  onDone,
}: Props) {
  const { t } = useLanguage();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    ref.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  }, []);

  const airborne = phase !== "folding";
  const delivered = phase === "delivered";

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="absolute inset-0 z-10 overflow-hidden rounded-2xl bg-gradient-to-b from-sky-500 to-sky-200 dark:from-indigo-950 dark:to-sky-800"
    >
      <AnimatePresence>
        {airborne && !delivered && <Clouds key="clouds" />}
      </AnimatePresence>

      <div aria-hidden className="absolute left-1/2 top-[44%]">
        <AnimatePresence>
          {phase === "folding" && (
            <Letter key="letter" name={name} message={message} />
          )}
          {delivered && <Mailbox key="mailbox" />}
          {airborne && <Plane key="plane" phase={phase} />}
        </AnimatePresence>
      </div>

      {delivered && (
        <motion.div
          aria-hidden
          className="absolute -inset-x-[20%] bottom-0 h-[43%] rounded-t-[50%_22%] bg-lime-300 dark:bg-emerald-900"
          initial={{ y: "100%" }}
          animate={{ y: 0 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
        />
      )}

      <div
        role="status"
        className="absolute inset-x-4 bottom-6 flex flex-col items-center gap-3 text-center text-slate-950 dark:text-white"
      >
        {delivered ? (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.15, duration: 0.4 }}
            className="flex flex-col items-center gap-3"
          >
            <p className="font-serif text-2xl">
              {t(`Thank you, ${name}!`, `សូមអរគុណ ${name}!`)}
            </p>
            <p className="text-pretty break-words text-sm [overflow-wrap:anywhere]">
              {t(
                "Your message arrived. I'll reply to",
                "សាររបស់អ្នកបានមកដល់ហើយ។ ខ្ញុំនឹងឆ្លើយតបទៅ",
              )}{" "}
              <b>{email}</b>
            </p>
            <Button type="button" autoFocus onClick={onDone}>
              {t("Write another", "សរសេរម្តងទៀត")}
            </Button>
          </motion.div>
        ) : (
          <p className="font-semibold">
            {phase === "failed"
              ? t("It could not be delivered…", "មិនអាចបញ្ជូនបានទេ…")
              : t("Sending your message…", "កំពុងផ្ញើសាររបស់អ្នក…")}
          </p>
        )}
      </div>
    </motion.div>
  );
}

function Letter({ name, message }: { name: string; message: string }) {
  return (
    <motion.div
      className="absolute -left-[110px] -top-[70px] h-[140px] w-[220px] [perspective:700px]"
      initial={{ y: 60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      // Folds itself up into the plane that takes over
      exit={{ scale: 0.2, rotate: -25, opacity: 0 }}
      transition={{ duration: 0.35 }}
    >
      <div className="absolute inset-0 rounded-md bg-amber-200" />
      <motion.div
        className="absolute inset-x-3 top-0 h-[126px] overflow-hidden rounded-sm bg-white p-3 text-left text-[11px] leading-[18px] text-slate-700 shadow-lg"
        initial={{ y: -105, scale: 1.2 }}
        animate={{ y: [-105, -118, 6], scale: [1.2, 1.2, 0.97] }}
        transition={{ duration: 1.1, times: [0, 0.4, 1], ease: "easeInOut" }}
      >
        <p className="truncate text-sm font-semibold text-slate-950">{name}</p>
        <p className="line-clamp-4 break-words">{message}</p>
      </motion.div>
      <svg viewBox="0 0 220 140" className="absolute inset-0">
        <path
          d="M0 6L110 84L220 6V134a6 6 0 0 1-6 6H6a6 6 0 0 1-6-6Z"
          fill="#fde68a"
        />
        <path
          d="M2 138L92 72M218 138L128 72"
          stroke="#f0c14b"
          strokeWidth="2"
        />
      </svg>
      <motion.svg
        viewBox="0 0 220 90"
        className="absolute inset-x-0 top-0 origin-top"
        initial={{ rotateX: 180 }}
        animate={{ rotateX: 0 }}
        transition={{ delay: 1.1, duration: 0.4 }}
      >
        <path d="M0 4Q0 0 6 0H214Q220 0 220 4L110 88Z" fill="#fcd34d" />
      </motion.svg>
      <motion.div
        className="absolute left-[90px] top-[64px] grid size-10 place-items-center rounded-full bg-rose-600 font-serif text-lg text-white shadow-md"
        initial={{ scale: 0 }}
        animate={{ scale: [0, 1.5, 1] }}
        transition={{ delay: 1.5, duration: 0.35 }}
      >
        N
      </motion.div>
    </motion.div>
  );
}

const planeMoves = {
  flying: {
    opacity: 1,
    scale: 1,
    x: [-14, 16, -14],
    y: [10, -16, 10],
    rotate: [-5, 6, -5],
    transition: {
      scale: { duration: 0.4 },
      default: { duration: 1.8, repeat: Infinity, ease: "easeInOut" },
    },
  },
  // A loop up and back, then down into the mailbox
  delivered: {
    x: [0, 70, 30, -90, -60, 0],
    y: [0, -60, -120, -90, -50, -18],
    rotate: [0, -50, -170, -300, -335, -345],
    scale: [1, 1, 0.9, 0.8, 0.6, 0.12],
    opacity: [1, 1, 1, 1, 1, 0],
    transition: { duration: 1.1, ease: "easeInOut" },
  },
  failed: {
    x: [0, 30, 60],
    y: [0, -30, 190],
    rotate: [0, 40, 400],
    opacity: [1, 1, 0],
    transition: { duration: 0.9, ease: "easeIn" },
  },
} as const;

function Plane({ phase }: { phase: Exclude<FlightPhase, "folding"> }) {
  return (
    <motion.svg
      viewBox="0 0 120 90"
      className="absolute -left-[65px] -top-[48px] w-[130px] overflow-visible drop-shadow-xl"
      initial={{ opacity: 0, scale: 0.2 }}
      variants={planeMoves as any}
      animate={phase}
    >
      <path d="M2 40L118 4L52 56Z" fill="#fff" />
      <path d="M52 56L118 4L78 84Z" fill="#dbeafe" />
      <path d="M52 56L118 4L42 48L46 80Z" fill="#93c5fd" />
      <path d="M46 80L52 56L62 66Z" fill="#60a5fa" />
    </motion.svg>
  );
}

function Clouds() {
  return (
    <motion.div
      aria-hidden
      className="absolute inset-0"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      {CLOUDS.map(({ top, width, duration, delay }) => (
        <div
          key={top}
          className="cloud-drift absolute inset-x-0"
          style={{
            top,
            animationDuration: `${duration}s`,
            animationDelay: `${delay}s`,
          }}
        >
          <svg viewBox="0 0 120 50" width={width} className="fill-white/80">
            <path d="M22 48a20 20 0 0 1 2-38 26 26 0 0 1 48 4 18 18 0 0 1 26 34Z" />
          </svg>
        </div>
      ))}
    </motion.div>
  );
}

function Mailbox() {
  return (
    <>
      <motion.svg
        viewBox="0 0 180 210"
        className="absolute -left-[90px] -top-[70px] w-[180px] overflow-visible"
        initial={{ y: 320 }}
        animate={{ y: 0 }}
        transition={{ type: "spring", stiffness: 170, damping: 17 }}
      >
        <rect x="80" y="104" width="20" height="200" fill="#8b5a2b" />
        <motion.g
          // A little jolt as the plane goes in
          animate={{ scaleX: [1, 1.1, 0.96, 1], scaleY: [1, 0.9, 1.05, 1] }}
          transition={{ delay: 1.05, duration: 0.45 }}
          style={{ transformOrigin: "90px 110px" }}
        >
          <path d="M60 22H130a36 36 0 0 1 36 36V112H60Z" fill="#e11d48" />
          <path d="M14 58a30 36 0 0 1 60 0V112H14Z" fill="#be123c" />
          <path d="M22 60a22 27 0 0 1 44 0V104H22Z" fill="#4c0519" />
          <motion.g
            initial={{ rotate: 90 }}
            animate={{ rotate: 0 }}
            transition={{
              delay: 1.15,
              type: "spring",
              stiffness: 260,
              damping: 9,
            }}
            style={{ transformOrigin: "124px 72px" }}
          >
            <rect x="120" y="14" width="8" height="62" rx="3" fill="#fbbf24" />
            <path d="M124 14h34v22h-34Z" fill="#fbbf24" />
          </motion.g>
        </motion.g>
      </motion.svg>
      {CONFETTI.map(({ x, y, rotate, color }) => (
        <motion.i
          key={`${x}${y}`}
          className="absolute h-3 w-2 rounded-[1px]"
          style={{ backgroundColor: color }}
          initial={{ opacity: 0, x: 0, y: 0 }}
          animate={{
            opacity: [0, 1, 1, 0],
            x: [0, x, x * 1.15],
            y: [0, y, y + 120],
            rotate: [0, rotate, rotate * 2],
          }}
          transition={{ delay: 1.1, duration: 1.7, ease: "easeOut" }}
        />
      ))}
    </>
  );
}
