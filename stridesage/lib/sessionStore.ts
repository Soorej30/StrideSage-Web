export type Session = {
  id: string;
  topic: string;
  progress: number;
  lastCheckpoint: number;
  createdAt: number;
  updatedAt: number;
};

const STORAGE_KEY = "stridesage_sessions";

export function getSessions(): Session[] {
  if (typeof window === "undefined") return [];
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
}

export function saveSessions(sessions: Session[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(sessions));
}

export function addSession(session: Session) {
  const sessions = getSessions();
  sessions.push(session);
  saveSessions(sessions);
}

export function updateSession(updated: Session) {
  const sessions = getSessions().map((s) =>
    s.id === updated.id ? updated : s
  );
  saveSessions(sessions);
}
