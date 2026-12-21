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

function makeId(prefix: string) {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = React.useState<AppState>(EMPTY_STATE);
  const [hydrated, setHydrated] = React.useState(false);

  React.useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) setState(sanitizeState(JSON.parse(raw)));
    } catch {
      // ignore corrupted storage
    }
    setHydrated(true);
  }, []);

  React.useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // storage may be unavailable (private mode / quota)
    }
  }, [state, hydrated]);

  const pushActivity = React.useCallback(
    (entry: Omit<ActivityEntry, "id" | "timestamp">) => {
      setState((prev) => {
        const next: ActivityEntry = {
          ...entry,
          id: makeId("act"),
          timestamp: Date.now(),
        };
        return { ...prev, activity: [next, ...prev.activity].slice(0, MAX_ACTIVITY) };
      });
    },
    []
  );

  const isBookmarked = React.useCallback(
    (resourceId: string) => state.bookmarks.some((b) => b.resourceId === resourceId),
    [state.bookmarks]
  );

  const toggleBookmark = React.useCallback(
    (resourceId: string) => {
      const resource = getResourceById(resourceId);
      if (!resource) return;
      setState((prev) => {
        const exists = prev.bookmarks.some((b) => b.resourceId === resourceId);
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
      toast.success(isBookmarked(resourceId) ? "Removed from bookmarks" : "Saved to bookmarks");
    },
    [isBookmarked]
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
      setState((prev) => ({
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
    []
  );

  const updateNote = React.useCallback(
    (id: string, input: { title: string; content: string; category: Category }) => {
      setState((prev) => {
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
    []
  );

  const deleteNote = React.useCallback((id: string) => {
    setState((prev) => {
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
  }, []);

  const logResourceOpened = React.useCallback((resourceId: string) => {
    const resource = getResourceById(resourceId);
    if (!resource) return;
    setState((prev) => ({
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
  }, []);

  const clearActivity = React.useCallback(() => {
    setState((prev) => ({ ...prev, activity: [] }));
    toast.success("Activity cleared");
  }, []);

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
    [state, hydrated, isBookmarked, toggleBookmark, createNote, updateNote, deleteNote, logResourceOpened, clearActivity]
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = React.useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used within StoreProvider");
  return ctx;
}
