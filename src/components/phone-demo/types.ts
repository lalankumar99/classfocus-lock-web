export type DemoSceneId =
  | "reminder"
  | "live-class"
  | "app-switch"
  | "block-overlay"
  | "incoming-call"
  | "auto-resume";

export interface TapTarget {
  /** Percentage from left (0-100) inside phone screen */
  x: number;
  /** Percentage from top (0-100) inside phone screen */
  y: number;
  /** Show tap between these scene progress percentages (0-100) */
  startPct: number;
  endPct: number;
  label?: string;
}

export interface DemoSceneConfig {
  id: DemoSceneId;
  chapter: string;
  shortTitle: string;
  caption: string;
  durationMs: number;
  statusTheme: "light" | "dark";
  badgeClass: string;
  tap?: TapTarget;
}

export const DEMO_SCENES: DemoSceneConfig[] = [
  {
    id: "reminder",
    chapter: "01",
    shortTitle: "Class Reminder",
    caption: "08:00 PM hote hi high-priority class reminder pop-up aata hai — tap karte hi study app khul jata hai.",
    durationMs: 4200,
    statusTheme: "dark",
    badgeClass: "bg-blue-50 text-[#2563eb] border-blue-200",
    tap: { x: 50, y: 24, startPct: 58, endPct: 92, label: "Tap Alert" },
  },
  {
    id: "live-class",
    chapter: "02",
    shortTitle: "Live Class",
    caption: "Live class smooth chalti rehti hai — ClassFocus Lock timer aur DND background me distractions rokta hai.",
    durationMs: 5000,
    statusTheme: "dark",
    badgeClass: "bg-sky-50 text-sky-700 border-sky-200",
    tap: { x: 50, y: 95, startPct: 78, endPct: 98, label: "Swipe Home" },
  },
  {
    id: "app-switch",
    chapter: "03",
    shortTitle: "Opens Instagram",
    caption: "Class ke beech user Instagram kholne ki koshish karta hai — splash screen aate hi lock engine detect kar leta hai.",
    durationMs: 4400,
    statusTheme: "dark",
    badgeClass: "bg-pink-50 text-pink-600 border-pink-200",
    tap: { x: 74, y: 54, startPct: 26, endPct: 56, label: "Tap Instagram" },
  },
  {
    id: "block-overlay",
    chapter: "04",
    shortTitle: "Instagram Blocked",
    caption: "0.5 second se kam me ClassFocus Lock screen aa jati hai aur Instagram block hokar study app par wapas bhejti hai.",
    durationMs: 5000,
    statusTheme: "light",
    badgeClass: "bg-rose-50 text-rose-600 border-rose-200",
    tap: { x: 50, y: 81, startPct: 70, endPct: 95, label: "Return to Class" },
  },
  {
    id: "incoming-call",
    chapter: "05",
    shortTitle: "Call Allowed",
    caption: "Zaroori phone call aane par ClassFocus Lock pause hota hai — call aaram se ring aur connect hoti hai.",
    durationMs: 5200,
    statusTheme: "dark",
    badgeClass: "bg-emerald-50 text-emerald-700 border-emerald-200",
    tap: { x: 72, y: 80, startPct: 36, endPct: 62, label: "Accept Call" },
  },
  {
    id: "auto-resume",
    chapter: "06",
    shortTitle: "Auto-Resume",
    caption: "Call katte hi focus lock apne aap wapas live class par lag jata hai — zero missed lecture, zero distraction.",
    durationMs: 4200,
    statusTheme: "light",
    badgeClass: "bg-indigo-50 text-indigo-600 border-indigo-200",
  },
];

export const TOTAL_VIDEO_MS = DEMO_SCENES.reduce(
  (sum, scene) => sum + scene.durationMs,
  0
);

export function formatVideoClock(ms: number): string {
  const totalSec = Math.max(0, Math.floor(ms / 1000));
  const mins = Math.floor(totalSec / 60);
  const secs = totalSec % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

export function formatCountdown(totalSec: number): string {
  const mins = Math.floor(totalSec / 60);
  const secs = totalSec % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}
