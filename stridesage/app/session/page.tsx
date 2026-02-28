"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { getSessions, updateSession, Session } from "@/lib/sessionStore";

export default function SessionPage() {
  const searchParams = useSearchParams();
  const id = searchParams.get("id");

  const [session, setSession] = useState<Session | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    if (!id) return;

    const sessions = getSessions();
    const found = sessions.find((s) => s.id === id);
    if (found) setSession(found);
  }, [id]);

  if (!session) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        Loading...
      </div>
    );
  }

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  const simulateProgress = () => {
    if (!session) return;

    const newProgress = Math.min(session.progress + 5, 100);

    const updatedSession = {
      ...session,
      progress: newProgress,
      lastCheckpoint: session.lastCheckpoint + 30,
      updatedAt: Date.now(),
    };

    setSession(updatedSession);
    updateSession(updatedSession);
  };

  return (
    <main className="min-h-screen bg-black text-white flex flex-col items-center justify-between py-16 px-6">

      {/* Top Section */}
      <div className="text-center">
        <h1 className="text-2xl font-semibold">{session.topic}</h1>
        <p className="text-gray-400 mt-2">
          {session.progress}% complete
        </p>

        {/* Progress Bar */}
        <div className="w-64 bg-gray-800 h-2 rounded-full mt-4">
          <div
            className="bg-white h-2 rounded-full transition-all duration-500"
            style={{ width: `${session.progress}%` }}
          />
        </div>
      </div>

      {/* Center Glow Animation */}
      <div className="relative flex items-center justify-center">

        <div className="absolute w-72 h-72 bg-white opacity-5 rounded-full animate-pulse" />

        <button
          onClick={simulateProgress}
          className="relative z-10 w-32 h-32 rounded-full bg-white text-black text-4xl flex items-center justify-center shadow-lg active:scale-95 transition"
        >
          🎙
        </button>
      </div>

      {/* Bottom Controls */}
      <div className="flex gap-10 items-center">
        <button
          onClick={togglePlay}
          className="text-gray-300 text-lg"
        >
          {isPlaying ? "Pause" : "Resume"}
        </button>

        <button className="text-gray-300 text-lg">
          Settings
        </button>
      </div>
    </main>
  );
}
