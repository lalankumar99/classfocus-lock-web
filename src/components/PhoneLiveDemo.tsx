"use client";

import { useState, useEffect, useRef, useMemo } from "react";
import { DEMO_SCENES, TOTAL_VIDEO_MS } from "./phone-demo/types";
import PhoneChassis from "./phone-demo/PhoneChassis";
import SceneReminder from "./phone-demo/SceneReminder";
import SceneLiveClass from "./phone-demo/SceneLiveClass";
import SceneAppSwitch from "./phone-demo/SceneAppSwitch";
import SceneBlockOverlay from "./phone-demo/SceneBlockOverlay";
import SceneIncomingCall from "./phone-demo/SceneIncomingCall";
import SceneAutoResume from "./phone-demo/SceneAutoResume";
import VideoControls from "./phone-demo/VideoControls";

const SPEEDS = [1, 1.5, 0.75] as const;

const SCENE_CLOCKS: Record<string, string> = {
  reminder: "08:00",
  "live-class": "08:04",
  "app-switch": "08:09",
  "block-overlay": "08:09",
  "incoming-call": "08:12",
  "auto-resume": "08:13",
};

export default function PhoneLiveDemo() {
  const [elapsedMs, setElapsedMs] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [speedIndex, setSpeedIndex] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(2538); // 42:18 live class countdown
  const lastFrameRef = useRef<number | null>(null);

  const speed = SPEEDS[speedIndex];

  // Precompute start timestamp (ms) of each scene
  const sceneStartOffsets = useMemo(() => {
    let acc = 0;
    return DEMO_SCENES.map((scene) => {
      const start = acc;
      acc += scene.durationMs;
      return start;
    });
  }, []);

  // 60fps smooth video playback clock
  useEffect(() => {
    if (!isPlaying) {
      lastFrameRef.current = null;
      return;
    }

    let rafId = 0;

    const tick = (now: number) => {
      if (lastFrameRef.current !== null) {
        const delta = Math.min(100, now - lastFrameRef.current) * speed;
        setElapsedMs((prev) => (prev + delta) % TOTAL_VIDEO_MS);
      }
      lastFrameRef.current = now;
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      lastFrameRef.current = null;
    };
  }, [isPlaying, speed]);

  // Live ticking class countdown timer inside the phone
  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 60 ? prev - 1 : 2538));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [isPlaying]);

  // Derive active scene index and 0-100 progress from elapsedMs
  let activeIndex = DEMO_SCENES.length - 1;
  let sceneProgress = 100;

  for (let i = 0; i < DEMO_SCENES.length; i++) {
    const start = sceneStartOffsets[i];
    const end = start + DEMO_SCENES[i].durationMs;
    if (elapsedMs < end || i === DEMO_SCENES.length - 1) {
      activeIndex = i;
      sceneProgress = Math.max(
        0,
        Math.min(100, ((elapsedMs - start) / DEMO_SCENES[i].durationMs) * 100)
      );
      break;
    }
  }

  const activeScene = DEMO_SCENES[activeIndex];

  const jumpToScene = (index: number) => {
    const safeIdx = Math.max(0, Math.min(DEMO_SCENES.length - 1, index));
    setElapsedMs(sceneStartOffsets[safeIdx] + 20);
  };

  const handleSeekMs = (ms: number) => {
    const clamped = Math.max(0, Math.min(TOTAL_VIDEO_MS - 1, ms));
    setElapsedMs(clamped);
  };

  const handleReplay = () => {
    setElapsedMs(0);
    setIsPlaying(true);
  };

  const handleCycleSpeed = () => {
    setSpeedIndex((prev) => (prev + 1) % SPEEDS.length);
  };

  return (
    <div
      id="live-demo"
      className="w-full max-w-[340px] mx-auto flex flex-col items-center space-y-4 scroll-mt-24"
    >
      {/* Top Real-Demo Live Pill */}
      <div className="w-full max-w-[306px] flex items-center justify-between gap-2 rounded-2xl bg-white/90 backdrop-blur-md border border-slate-200/90 px-3.5 py-2 shadow-sm">
        <div className="flex items-center gap-2 min-w-0">
          <span
            className={`w-2 h-2 rounded-full shrink-0 ${
              isPlaying ? "bg-rose-500 animate-pulse" : "bg-slate-400"
            }`}
          />
          <span className="text-[11px] font-extrabold text-[#0f172a] truncate">
            Real App Walkthrough
          </span>
        </div>
        <span
          className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full border shrink-0 ${activeScene.badgeClass}`}
        >
          {activeScene.chapter} / 06
        </span>
      </div>

      {/* 3D Smartphone Frame + Active Scene */}
      <PhoneChassis
        statusTheme={activeScene.statusTheme}
        sceneProgress={sceneProgress}
        tap={activeScene.tap}
        isPlaying={isPlaying}
        clockLabel={SCENE_CLOCKS[activeScene.id] ?? "08:02"}
      >
        {activeScene.id === "reminder" && (
          <SceneReminder
            progress={sceneProgress}
            onJumpToClass={() => jumpToScene(1)}
          />
        )}

        {activeScene.id === "live-class" && (
          <SceneLiveClass
            progress={sceneProgress}
            secondsLeft={secondsLeft}
            onAttemptSwitch={() => jumpToScene(2)}
          />
        )}

        {activeScene.id === "app-switch" && (
          <SceneAppSwitch
            progress={sceneProgress}
            onTriggerBlock={() => jumpToScene(3)}
          />
        )}

        {activeScene.id === "block-overlay" && (
          <SceneBlockOverlay
            progress={sceneProgress}
            secondsLeft={secondsLeft}
            onReturnToClass={() => jumpToScene(4)}
          />
        )}

        {activeScene.id === "incoming-call" && (
          <SceneIncomingCall
            progress={sceneProgress}
            onCallFinish={() => jumpToScene(5)}
          />
        )}

        {activeScene.id === "auto-resume" && (
          <SceneAutoResume
            progress={sceneProgress}
            secondsLeft={secondsLeft}
            onReplay={handleReplay}
          />
        )}
      </PhoneChassis>

      {/* Bottom Real Video Player Scrubber + Chapter Switcher */}
      <VideoControls
        scenes={DEMO_SCENES}
        activeIndex={activeIndex}
        elapsedMs={elapsedMs}
        totalMs={TOTAL_VIDEO_MS}
        isPlaying={isPlaying}
        speed={speed}
        onTogglePlay={() => setIsPlaying((prev) => !prev)}
        onCycleSpeed={handleCycleSpeed}
        onReplay={handleReplay}
        onSeekMs={handleSeekMs}
        onJumpScene={jumpToScene}
      />
    </div>
  );
}
