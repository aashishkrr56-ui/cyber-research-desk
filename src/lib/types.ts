import type { Category } from "./categories";

export interface Note {
  id: string;
  title: string;
  content: string;
  category: Category;
  createdAt: number;
  updatedAt: number;
}

export interface Bookmark {
  resourceId: string;
  savedAt: number;
}

export type ActivityType = "resource_opened" | "note_created" | "note_updated" | "note_deleted" | "bookmark_added" | "bookmark_removed";

export interface ActivityEntry {
  id: string;
  type: ActivityType;
  title: string;
  detail?: string;
  href?: string;
  timestamp: number;
}

export interface AppState {
  notes: Note[];
  bookmarks: Bookmark[];
  activity: ActivityEntry[];
}

export const EMPTY_STATE: AppState = {
  notes: [],
  bookmarks: [],
  activity: [],
};

export const STORAGE_KEY = "cyber-research-desk:v1";

export function sanitizeState(raw: unknown): AppState {
  if (!raw || typeof raw !== "object") return { ...EMPTY_STATE };
  const obj = raw as Partial<AppState>;

  const notes = Array.isArray(obj.notes)
    ? obj.notes
        .filter((n): n is Note => !!n && typeof n === "object" && typeof n.id === "string")
        .map((n) => ({
          id: n.id,
          title: String(n.title ?? "Untitled note"),
          content: String(n.content ?? ""),
          category: (n.category ?? "Threat Intelligence") as Category,
          createdAt: Number(n.createdAt ?? Date.now()),
          updatedAt: Number(n.updatedAt ?? Date.now()),
        }))
    : [];

  const bookmarks = Array.isArray(obj.bookmarks)
    ? obj.bookmarks
        .filter((b): b is Bookmark => !!b && typeof b === "object" && typeof b.resourceId === "string")
        .map((b) => ({ resourceId: b.resourceId, savedAt: Number(b.savedAt ?? Date.now()) }))
    : [];

  const activity = Array.isArray(obj.activity)
    ? obj.activity
        .filter((a): a is ActivityEntry => !!a && typeof a === "object" && typeof a.id === "string")
        .map((a) => ({
          id: a.id,
          type: a.type as ActivityType,
          title: String(a.title ?? ""),
          detail: a.detail ? String(a.detail) : undefined,
          href: a.href ? String(a.href) : undefined,
          timestamp: Number(a.timestamp ?? Date.now()),
        }))
    : [];

  return { notes, bookmarks, activity };
}
