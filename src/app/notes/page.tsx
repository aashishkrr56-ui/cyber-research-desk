"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  ArrowUpDown,
  NotebookPen,
  Pencil,
  Plus,
  Search,
  Trash2,
  X,
} from "lucide-react";

import { PageHeader } from "@/components/page-header";
import { EmptyState } from "@/components/empty-state";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useStore } from "@/components/store-provider";
import { CATEGORIES, type Category } from "@/lib/categories";
import type { Note } from "@/lib/types";

type SortMode = "updated" | "created" | "title";

export default function NotesPage() {
  return (
    <React.Suspense fallback={<div className="mx-auto h-64 w-full max-w-7xl animate-pulse rounded-xl bg-card/40" />}>
      <NotesContent />
    </React.Suspense>
  );
}

function NotesContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { notes, createNote, updateNote, deleteNote } = useStore();

  const [query, setQuery] = React.useState("");
  const [category, setCategory] = React.useState<Category | "All">("All");
  const [sort, setSort] = React.useState<SortMode>("updated");
  const [editor, setEditor] = React.useState<{ open: boolean; note: Note | null }>({
    open: false,
    note: null,
  });
  const [pendingDelete, setPendingDelete] = React.useState<Note | null>(null);

  const noteParam = searchParams.get("note");
  const [closedHighlight, setClosedHighlight] = React.useState<string | null>(null);

  const linkedNote = noteParam ? (notes.find((n) => n.id === noteParam) ?? null) : null;
  const highlighted = linkedNote && closedHighlight !== noteParam ? linkedNote : null;

  const editorOpen = editor.open || highlighted !== null;
  const editingNote = editor.open ? editor.note : highlighted;

  const closeEditor = () => {
    setEditor({ open: false, note: null });
    if (noteParam) {
      setClosedHighlight(noteParam);
      const params = new URLSearchParams(searchParams.toString());
      params.delete("note");
      const qs = params.toString();
      router.replace(qs ? `/notes?${qs}` : "/notes", { scroll: false });
    }
  };

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = notes.filter((note) => {
      const matchesCategory = category === "All" || note.category === category;
      if (!matchesCategory) return false;
      if (!q) return true;
      return `${note.title} ${note.content}`.toLowerCase().includes(q);
    });
    return list.sort((a, b) => {
      if (sort === "title") return a.title.localeCompare(b.title);
      if (sort === "created") return b.createdAt - a.createdAt;
      return b.updatedAt - a.updatedAt;
    });
  }, [notes, query, category, sort]);

  const openCreate = () => {
    setEditor({ open: true, note: null });
  };

  return (
    <div className="mx-auto w-full max-w-7xl space-y-6">
      <PageHeader
        eyebrow="Research Notes"
        title="Your research notebook"
        description="Capture findings, checklists and write-ups. Notes are stored in this browser's local storage and survive refreshes."
        actions={
          <Button onClick={openCreate}>
            <Plus className="size-4" />
            New note
          </Button>
        }
      />

      <div className="space-y-4 rounded-xl border border-border/70 bg-card/50 p-4">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search notes by title or content…"
            aria-label="Search notes"
            className="h-11 pl-9 pr-9"
          />
          {query ? (
            <button
              type="button"
              aria-label="Clear search"
              onClick={() => setQuery("")}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-muted-foreground transition-colors hover:text-foreground"
            >
              <X className="size-4" />
            </button>
          ) : null}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setCategory("All")}
              aria-pressed={category === "All"}
              className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
                category === "All"
                  ? "border-primary/45 bg-primary/15 text-primary"
                  : "border-border/70 bg-background/40 text-muted-foreground hover:text-foreground"
              }`}
            >
              All
            </button>
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                aria-pressed={category === cat}
                className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
                  category === cat
                    ? "border-primary/45 bg-primary/15 text-primary"
                    : "border-border/70 bg-background/40 text-muted-foreground hover:text-foreground"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <Select value={sort} onValueChange={(value) => setSort(value as SortMode)}>
            <SelectTrigger size="sm" className="w-44" aria-label="Sort notes">
              <ArrowUpDown className="size-3.5" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="updated">Last updated</SelectItem>
              <SelectItem value="created">Date created</SelectItem>
              <SelectItem value="title">Title A–Z</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <p className="text-sm text-muted-foreground">
        <span className="font-semibold text-foreground tabular-nums">{filtered.length}</span>{" "}
        {filtered.length === 1 ? "note" : "notes"}
        {notes.length !== filtered.length ? <span className="opacity-70"> of {notes.length} total</span> : null}
      </p>

      {filtered.length === 0 ? (
        <EmptyState
          icon={<NotebookPen className="size-6" />}
          title={notes.length === 0 ? "No notes yet" : "No notes match your filters"}
          description={
            notes.length === 0
              ? "Start a note to record what you learn from a resource — write-ups, checklists and links all live here."
              : "Adjust the search text or category filter to find the note you are looking for."
          }
          action={
            notes.length === 0 ? (
              <Button onClick={openCreate}>
                <Plus className="size-4" />
                Create your first note
              </Button>
            ) : (
              <Button
                variant="outline"
                onClick={() => {
                  setQuery("");
                  setCategory("All");
                }}
              >
                Reset filters
              </Button>
            )
          }
        />
      ) : (
        <ul className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((note) => (
            <li key={note.id}>
              <article className="flex h-full flex-col rounded-xl border border-border/70 bg-card/60 p-5 transition-colors hover:border-primary/35">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-[15px] font-semibold leading-snug text-foreground">
                    <Link
                      href={`/notes?note=${note.id}`}
                      className="transition-colors hover:text-primary"
                      title="Open note"
                    >
                      {note.title}
                    </Link>
                  </h3>
                </div>
                <p className="mt-2 flex-1 whitespace-pre-wrap text-sm leading-relaxed text-muted-foreground">
                  {note.content || "Empty note"}
                </p>
                <div className="mt-4 flex items-center justify-between gap-2 border-t border-border/60 pt-3.5">
                  <span className="truncate rounded-md bg-primary/10 px-2 py-0.5 text-[11px] font-medium text-primary/90">
                    {note.category}
                  </span>
                  <span className="text-[11px] text-muted-foreground/80">
                    {new Date(note.updatedAt).toLocaleDateString(undefined, {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
                  </span>
                </div>
                <div className="mt-3 flex items-center gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    className="flex-1"
                    onClick={() => {
                      setEditor({ open: true, note });
                    }}
                  >
                    <Pencil className="size-3.5" />
                    Edit
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    className="text-destructive hover:text-destructive/80"
                    onClick={() => setPendingDelete(note)}
                  >
                    <Trash2 className="size-3.5" />
                    Delete
                  </Button>
                </div>
              </article>
            </li>
          ))}
        </ul>
      )}

      <NoteEditor
        key={`${editingNote?.id ?? "new"}-${editorOpen ? "open" : "closed"}`}
        open={editorOpen}
        note={editingNote}
        onOpenChange={(open) => {
          if (!open) closeEditor();
        }}
        onSave={(values) => {
          if (editingNote) updateNote(editingNote.id, values);
          else createNote(values);
          closeEditor();
        }}
      />

      <AlertDialog
        open={pendingDelete !== null}
        onOpenChange={(open) => {
          if (!open) setPendingDelete(null);
        }}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete this note?</AlertDialogTitle>
            <AlertDialogDescription>
              “{pendingDelete?.title}” will be permanently removed from this browser. This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              className="bg-destructive text-white hover:bg-destructive/90"
              onClick={() => {
                if (pendingDelete) deleteNote(pendingDelete.id);
                setPendingDelete(null);
              }}
            >
              Delete note
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}

function NoteEditor({
  open,
  note,
  onOpenChange,
  onSave,
}: {
  open: boolean;
  note: Note | null;
  onOpenChange: (open: boolean) => void;
  onSave: (values: { title: string; content: string; category: Category }) => void;
}) {
  const [title, setTitle] = React.useState(note?.title ?? "");
  const [content, setContent] = React.useState(note?.content ?? "");
  const [category, setCategory] = React.useState<Category>(note?.category ?? CATEGORIES[0]);
  const [error, setError] = React.useState<string | null>(null);

  const submit = () => {
    if (!title.trim() && !content.trim()) {
      setError("Add a title or some content before saving.");
      return;
    }
    onSave({ title: title.trim() || "Untitled note", content, category });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>{note ? "Edit note" : "New note"}</DialogTitle>
          <DialogDescription>
            {note ? "Update the content of this research note." : "Record a finding, checklist or write-up."}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="note-title">Title</Label>
            <Input
              id="note-title"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              placeholder="e.g. ATT&CK mapping for phishing campaign"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="note-category">Category</Label>
            <Select value={category} onValueChange={(value) => setCategory(value as Category)}>
              <SelectTrigger id="note-category" className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {CATEGORIES.map((cat) => (
                  <SelectItem key={cat} value={cat}>
                    {cat}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="note-content">Content</Label>
            <Textarea
              id="note-content"
              value={content}
              onChange={(event) => setContent(event.target.value)}
              placeholder="Write your research notes here…"
              rows={8}
              className="resize-y"
            />
          </div>

          {error ? <p className="text-sm text-destructive">{error}</p> : null}
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={submit}>{note ? "Save changes" : "Create note"}</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
