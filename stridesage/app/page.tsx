"use client";

import { useEffect, useState } from "react";
import { getSessions, addSession, Session } from "@/lib/sessionStore";
import { useRouter } from "next/navigation";
import { v4 as uuidv4 } from "uuid";

export default function Home() {
  const [topic, setTopic] = useState("");
  const [sessions, setSessions] = useState<Session[]>([]);
  const router = useRouter();

  useEffect(() => {
    setSessions(getSessions());
  }, []);

  const startNewSession = () => {
    if (!topic.trim()) return;

    const newSession: Session = {
      id: uuidv4(),
      topic,
      progress: 0,
      lastCheckpoint: 0,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };

    addSession(newSession);
    router.push(`/session?id=${newSession.id}`);
  };

  return (
    <main className="min-h-screen bg-black text-white p-6">
      <h1 className="text-3xl font-bold mb-6">StrideSage</h1>

      {/* New Topic */}
      <div className="mb-8">
        <input
          className="w-full p-4 rounded-xl bg-gray-900 text-white"
          placeholder="What do you want to learn?"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
        />
        <button
          onClick={startNewSession}
          className="mt-4 w-full bg-white text-black p-4 rounded-xl font-semibold"
        >
          Start Learning
        </button>
      </div>

      {/* Ongoing Sessions */}
      <h2 className="text-xl mb-4">Continue Learning</h2>

      {sessions.map((s) => (
        <div
          key={s.id}
          onClick={() => router.push(`/session?id=${s.id}`)}
          className="bg-gray-900 p-4 rounded-xl mb-4 cursor-pointer"
        >
          <div className="flex justify-between">
            <span>{s.topic}</span>
            <span>{s.progress}%</span>
          </div>

          <div className="w-full bg-gray-700 h-2 rounded-full mt-2">
            <div
              className="bg-white h-2 rounded-full"
              style={{ width: `${s.progress}%` }}
            />
          </div>
        </div>
      ))}
    </main>
  );
}
