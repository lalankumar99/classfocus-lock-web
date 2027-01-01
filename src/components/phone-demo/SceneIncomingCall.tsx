"use client";

interface SceneIncomingCallProps {
  progress: number;
  onCallFinish?: () => void;
}

export default function SceneIncomingCall({
  progress,
  onCallFinish,
}: SceneIncomingCallProps) {
  const isTappingAccept = progress >= 36 && progress < 52;
  const isConnected = progress >= 52 && progress < 88;
  const isEnding = progress >= 88;

  // Deterministic active call timer tied to progress (00:01 -> 00:12)
  const callSeconds = isConnected
    ? Math.max(1, Math.min(12, Math.floor(((progress - 52) / 36) * 12) + 1))
    : 12;

  return (
    <div className="relative h-full w-full overflow-hidden bg-gradient-to-b from-[#071126] via-[#0f1f3d] to-[#081020] text-white p-4 flex flex-col justify-between animate-fadeIn">
      {/* Ambient Emerald / Blue Call Glow */}
      <div
        className={`pointer-events-none absolute top-14 left-1/2 -translate-x-1/2 w-56 h-56 rounded-full blur-3xl transition-colors duration-500 ${
          isEnding
            ? "bg-blue-500/20"
            : isConnected
            ? "bg-emerald-500/25"
            : "bg-teal-400/25"
        }`}
      />

      {/* Top Whitelist Exception Pill */}
      <div className="relative z-10 flex flex-col items-center space-y-1.5 pt-1">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 border border-emerald-400/35 px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-emerald-300">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          Incoming Call Whitelisted
        </span>
        <p className="text-[10px] font-semibold text-slate-400">
          {isEnding
            ? "Call ended • Restoring study lock..."
            : isConnected
            ? "ClassFocus Lock paused during call"
            : "Urgent calls ring normally in lock mode"}
        </p>
      </div>

      {/* Center Caller Avatar & Live Call Status */}
      <div className="relative z-10 flex flex-col items-center text-center space-y-3 my-auto">
        <div className="relative flex items-center justify-center">
          {/* Ringing / Talking Pulse Rings */}
          {!isEnding && (
            <>
              <span className="absolute w-28 h-28 rounded-full border border-emerald-400/30 animate-ping" />
              <span className="absolute w-24 h-24 rounded-full bg-emerald-500/15" />
            </>
          )}
          <div className="relative w-20 h-20 rounded-full bg-gradient-to-br from-emerald-400 via-teal-500 to-cyan-600 flex items-center justify-center text-2xl font-extrabold text-white shadow-[0_12px_30px_rgba(16,185,129,0.4)] border-2 border-white/25">
            H
          </div>
        </div>

        <div className="space-y-0.5">
          <h3 className="text-xl font-extrabold tracking-tight text-white">
            Home (Urgent)
          </h3>
          <p className="text-xs font-semibold text-slate-300">
            +91 98XXX XXXXX • Mobile
          </p>
        </div>

        {/* Call Timer / Ringing Pill */}
        <div
          className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-xs font-extrabold tabular-nums border ${
            isEnding
              ? "bg-blue-500/20 border-blue-400/40 text-blue-200"
              : isConnected
              ? "bg-emerald-500/20 border-emerald-400/40 text-emerald-300"
              : "bg-white/10 border-white/15 text-slate-200"
          }`}
        >
          <span
            className={`w-1.5 h-1.5 rounded-full ${
              isEnding
                ? "bg-blue-400"
                : isConnected
                ? "bg-emerald-400 animate-pulse"
                : "bg-amber-400 animate-ping"
            }`}
          />
          <span>
            {isEnding
              ? "Call Ended"
              : isConnected
              ? `00:${String(callSeconds).padStart(2, "0")} • Connected`
              : "Incoming Call..."}
          </span>
        </div>

        {/* Active Call Quick Controls Grid (Visible once connected) */}
        {isConnected && (
          <div className="grid grid-cols-3 gap-2.5 pt-2 w-full max-w-[210px] animate-fadeIn">
            {[
              { label: "Mute", active: false },
              { label: "Keypad", active: false },
              { label: "Speaker", active: true },
            ].map((ctrl) => (
              <div
                key={ctrl.label}
                className={`rounded-2xl py-2 px-1.5 border text-center ${
                  ctrl.active
                    ? "bg-white/20 border-white/35 text-white"
                    : "bg-white/5 border-white/10 text-slate-300"
                }`}
              >
                <p className="text-[10px] font-extrabold">{ctrl.label}</p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Bottom Action Area (Accept at x≈72%, y≈80% during ringing) */}
      <div className="relative z-10 pb-3">
        {!isConnected && !isEnding ? (
          <div className="grid grid-cols-2 items-center gap-6 px-4">
            {/* Decline Button */}
            <button
              type="button"
              onClick={onCallFinish}
              className="flex flex-col items-center gap-1.5"
            >
              <span className="w-13 h-13 w-14 h-14 rounded-full bg-gradient-to-b from-rose-500 to-rose-600 flex items-center justify-center shadow-[0_8px_22px_rgba(244,63,94,0.45)] border border-white/20">
                <svg
                  className="w-6 h-6 text-white"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </span>
              <span className="text-[10px] font-bold text-slate-300">
                Decline
              </span>
            </button>

            {/* Accept Button (Aligned with finger tap) */}
            <button
              type="button"
              onClick={onCallFinish}
              className="flex flex-col items-center gap-1.5"
            >
              <span
                className={`w-14 h-14 rounded-full bg-gradient-to-b from-emerald-400 to-emerald-600 flex items-center justify-center shadow-[0_8px_24px_rgba(16,185,129,0.55)] border border-white/30 transition-transform duration-150 ${
                  isTappingAccept ? "scale-90 ring-4 ring-emerald-300/50" : "animate-bounce"
                }`}
              >
                <svg
                  className="w-6 h-6 text-white"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                  />
                </svg>
              </span>
              <span className="text-[10px] font-extrabold text-emerald-300">
                {isTappingAccept ? "Accepting..." : "Accept"}
              </span>
            </button>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-2">
            <button
              type="button"
              onClick={onCallFinish}
              className={`w-14 h-14 rounded-full flex items-center justify-center border border-white/25 transition-all ${
                isEnding
                  ? "bg-[#2563eb] shadow-[0_8px_22px_rgba(37,99,235,0.5)] scale-95"
                  : "bg-gradient-to-b from-rose-500 to-rose-600 shadow-[0_8px_22px_rgba(244,63,94,0.45)]"
              }`}
            >
              {isEnding ? (
                <svg
                  className="w-6 h-6 text-white"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              ) : (
                <svg
                  className="w-6 h-6 text-white"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              )}
            </button>
            <span className="text-[10px] font-bold text-slate-300">
              {isEnding ? "Returning to Study App..." : "End Call"}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
