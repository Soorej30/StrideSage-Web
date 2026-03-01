"use client";

import { useEffect, useState, useRef } from "react";
import { useSearchParams } from "next/navigation";
import { getSessions, updateSession, Session } from "@/lib/sessionStore";
import { useAudioPlayer } from "@/hooks/useAudioPlayer";

export default function SessionPage() {
  const searchParams = useSearchParams();
  const id = searchParams.get("id");

  const [session, setSession] = useState<Session | null>(null);
  const hasInitialized = useRef(false); // prevents repeat auto-seek

  // Load session from localStorage
  useEffect(() => {
    if (!id) return;
    const sessions = getSessions();
    const found = sessions.find((s) => s.id === id);
    if (found) setSession(found);
  }, [id]);

  const audioSrc = "/sample.mp3";

  const { play, pause, seek, isPlaying } = useAudioPlayer(
    audioSrc,
    (current, duration) => {
      setSession((prev) => {
        if (!prev) return prev;

        const percent = Math.floor((current / duration) * 100);

        const updated = {
          ...prev,
          progress: percent,
          lastCheckpoint: current,
          updatedAt: Date.now(),
        };

        updateSession(updated);
        return updated;
      });
    }
  );

  // Only auto-resume ONCE after initial load
  useEffect(() => {
    if (session && !hasInitialized.current) {
      seek(session.lastCheckpoint);
      play();
      hasInitialized.current = true;
    }
  }, [session, seek, play]);

  if (!session) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        Loading...
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-black text-white flex flex-col items-center justify-between py-16 px-6">
      <div className="text-center">
        <h1 className="text-2xl font-semibold">{session.topic}</h1>
        <p className="text-gray-400 mt-2">
          {session.progress}% complete
        </p>

        <div className="w-64 bg-gray-800 h-2 rounded-full mt-4">
          <div
            className="bg-white h-2 rounded-full transition-all duration-300"
            style={{ width: `${session.progress}%` }}
          />
        </div>
      </div>

      <button
        onClick={() => (isPlaying ? pause() : play())}
        className="w-32 h-32 rounded-full bg-white text-black text-3xl flex items-center justify-center shadow-lg active:scale-95 transition"
      >
        {isPlaying ? "⏸" : "▶"}
      </button>
    </main>
  );
}
