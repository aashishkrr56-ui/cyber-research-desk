"use client";

import * as React from "react";
import { toast } from "sonner";
import {
  EMPTY_STATE,
  STORAGE_KEY,
  sanitizeState,
  type ActivityEntry,
  type ActivityType,
  type AppState,
  type Bookmark,
  type Note,
} from "@/lib/types";
import { getResourceById } from "@/lib/resources";
import type { Category } from "@/lib/categories";

interface StoreContextValue extends AppState {
  hydrated: boolean;
  isBookmarked: (resourceId: string) => boolean;
  toggleBookmark: (resourceId: string) => void;
  createNote: (input: { title: string; content: string; category: Category }) => Note;
  updateNote: (id: string, input: { title: string; content: string; category: Category }) => void;
  deleteNote: (id: string) => void;
  logResourceOpened: (resourceId: string) => void;
  clearActivity: () => void;
}

const StoreContext = React.createContext<StoreContextValue | null>(null);

const MAX_ACTIVITY = 40;

interface StoreSnapshot {
  state: AppState;
  hydrated: boolean;
}

const SERVER_SNAPSHOT: StoreSnapshot = { state: EMPTY_STATE, hydrated: false };

let snapshot: StoreSnapshot = SERVER_SNAPSHOT;
const listeners = new Set<() => void>();

function makeId(prefix: string) {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

function readStoredState(): AppState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? sanitizeState(JSON.parse(raw)) : EMPTY_STATE;
  } catch {
    // ignore corrupted storage
    return EMPTY_STATE;
  }
}

function emit(next: StoreSnapshot) {
  snapshot = next;
  for (const listener of Array.from(listeners)) listener();
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  if (!snapshot.hydrated) {
    emit({ state: readStoredState(), hydrated: true });
  }
  return () => {
    listeners.delete(listener);
  };
}

function getSnapshot(): StoreSnapshot {
  return snapshot;
}

function getServerSnapshot(): StoreSnapshot {
  return SERVER_SNAPSHOT;
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const { state, hydrated } = React.useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );

  const update = React.useCallback((updater: (prev: AppState) => AppState) => {
    const next = updater(snapshot.state);
    emit({ state: next, hydrated: snapshot.hydrated });
  }, []);

  React.useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // storage may be unavailable (private mode / quota)
    }
  }, [state, hydrated]);

  const isBookmarked = React.useCallback(
    (resourceId: string) => snapshot.state.bookmarks.some((b) => b.resourceId === resourceId),
    []
  );

  const toggleBookmark = React.useCallback(
    (resourceId: string) => {
      const resource = getResourceById(resourceId);
      if (!resource) return;
      const exists = snapshot.state.bookmarks.some((b) => b.resourceId === resourceId);
      update((prev) => {
        const bookmarks: Bookmark[] = exists
          ? prev.bookmarks.filter((b) => b.resourceId !== resourceId)
          : [{ resourceId, savedAt: Date.now() }, ...prev.bookmarks];
        const activity: ActivityEntry = {
          id: makeId("act"),
          type: exists ? "bookmark_removed" : "bookmark_added",
          title: resource.title,
          detail: resource.source,
          href: `/explorer?resource=${resource.id}`,
          timestamp: Date.now(),
        };
        return {
          ...prev,
          bookmarks,
          activity: [activity, ...prev.activity].slice(0, MAX_ACTIVITY),
        };
      });
      toast.success(exists ? "Removed from bookmarks" : "Saved to bookmarks");
    },
    [update]
  );

  const createNote = React.useCallback(
    (input: { title: string; content: string; category: Category }) => {
      const now = Date.now();
      const note: Note = {
        id: makeId("note"),
        title: input.title.trim() || "Untitled note",
        content: input.content,
        category: input.category,
        createdAt: now,
        updatedAt: now,
      };
      update((prev) => ({
        ...prev,
        notes: [note, ...prev.notes],
        activity: [
          {
            id: makeId("act"),
            type: "note_created" as ActivityType,
            title: note.title,
            detail: note.category,
            href: `/notes?note=${note.id}`,
            timestamp: now,
          },
          ...prev.activity,
        ].slice(0, MAX_ACTIVITY),
      }));
      toast.success("Note created");
      return note;
    },
    [update]
  );

  const updateNote = React.useCallback(
    (id: string, input: { title: string; content: string; category: Category }) => {
      update((prev) => {
        const existing = prev.notes.find((n) => n.id === id);
        if (!existing) return prev;
        const updated: Note = {
          ...existing,
          title: input.title.trim() || "Untitled note",
          content: input.content,
          category: input.category,
          updatedAt: Date.now(),
        };
        return {
          ...prev,
          notes: prev.notes.map((n) => (n.id === id ? updated : n)),
          activity: [
            {
              id: makeId("act"),
              type: "note_updated" as ActivityType,
              title: updated.title,
              detail: updated.category,
              href: `/notes?note=${updated.id}`,
              timestamp: updated.updatedAt,
            },
            ...prev.activity,
          ].slice(0, MAX_ACTIVITY),
        };
      });
      toast.success("Note updated");
    },
    [update]
  );

  const deleteNote = React.useCallback(
    (id: string) => {
      update((prev) => {
        const existing = prev.notes.find((n) => n.id === id);
        if (!existing) return prev;
        return {
          ...prev,
          notes: prev.notes.filter((n) => n.id !== id),
          activity: [
            {
              id: makeId("act"),
              type: "note_deleted" as ActivityType,
              title: existing.title,
              detail: existing.category,
              timestamp: Date.now(),
            },
            ...prev.activity,
          ].slice(0, MAX_ACTIVITY),
        };
      });
      toast.success("Note deleted");
    },
    [update]
  );

  const logResourceOpened = React.useCallback(
    (resourceId: string) => {
      const resource = getResourceById(resourceId);
      if (!resource) return;
      update((prev) => ({
        ...prev,
        activity: [
          {
            id: makeId("act"),
            type: "resource_opened" as ActivityType,
            title: resource.title,
            detail: resource.source,
            href: `/explorer?resource=${resource.id}`,
            timestamp: Date.now(),
          },
          ...prev.activity,
        ].slice(0, MAX_ACTIVITY),
      }));
    },
    [update]
  );

  const clearActivity = React.useCallback(() => {
    update((prev) => ({ ...prev, activity: [] }));
    toast.success("Activity cleared");
  }, [update]);

  const value = React.useMemo<StoreContextValue>(
    () => ({
      ...state,
      hydrated,
      isBookmarked,
      toggleBookmark,
      createNote,
      updateNote,
      deleteNote,
      logResourceOpened,
      clearActivity,
    }),
    [
      state,
      hydrated,
      isBookmarked,
      toggleBookmark,
      createNote,
      updateNote,
      deleteNote,
      logResourceOpened,
      clearActivity,
    ]
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = React.useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used within StoreProvider");
  return ctx;
}
