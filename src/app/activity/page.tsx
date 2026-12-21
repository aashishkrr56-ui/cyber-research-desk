"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  BookmarkCheck,
  BookmarkMinus,
  FilePlus2,
  FileText,
  History,
  Pencil,
  Trash2,
} from "lucide-react";

import { PageHeader } from "@/components/page-header";
import { EmptyState } from "@/components/empty-state";
import { Button } from "@/components/ui/button";
import { useStore } from "@/components/store-provider";
import type { ActivityType } from "@/lib/types";

const TYPE_META: Record<ActivityType, { label: string; icon: React.ReactNode; tone: string }> = {
  resource_opened: {
    label: "Resource opened",
    icon: <ArrowUpRight className="size-4" />,
    tone: "text-primary",
  },
  note_created: {
    label: "Note created",
    icon: <FilePlus2 className="size-4" />,
    tone: "text-emerald-400",
  },
  note_updated: {
    label: "Note edited",
    icon: <Pencil className="size-4" />,
    tone: "text-sky-400",
  },
  note_deleted: {
    label: "Note deleted",
    icon: <Trash2 className="size-4" />,
    tone: "text-destructive",
  },
  bookmark_added: {
    label: "Bookmarked",
    icon: <BookmarkCheck className="size-4" />,
    tone: "text-amber-400",
  },
  bookmark_removed: {
    label: "Bookmark removed",
    icon: <BookmarkMinus className="size-4" />,
    tone: "text-muted-foreground",
  },
};

export default function ActivityPage() {
  const { activity, clearActivity, hydrated } = useStore();

  return (
    <div className="mx-auto w-full max-w-5xl space-y-6">
      <PageHeader
        eyebrow="Recent Activity"
        title="What you have been working on"
        description="Resources you opened and notes you created, edited or removed. New events are recorded automatically as you use the desk."
        actions={
          activity.length > 0 ? (
            <Button variant="outline" onClick={clearActivity}>
              Clear activity
            </Button>
          ) : undefined
        }
      />

      {activity.length === 0 ? (
        <EmptyState
          icon={<History className="size-6" />}
          title="No activity recorded yet"
          description="Open a learning resource, bookmark it, or write a research note — each action is logged here so you can retrace your path."
          action={
            <Button asChild>
              <Link href="/explorer">Open the explorer</Link>
            </Button>
          }
        />
      ) : (
        <ol className="relative space-y-3 border-l border-border/70 pl-6">
          {activity.map((entry) => {
            const meta = TYPE_META[entry.type];
            const content = (
              <>
                <span
                  className={`absolute -left-[31px] flex size-8 items-center justify-center rounded-full border border-border/70 bg-card ${meta.tone}`}
                >
                  {meta.icon}
                </span>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground/80">
                    {meta.label}
                  </span>
                  <span className="text-[11px] text-muted-foreground/60">
                    {formatRelative(entry.timestamp)}
                  </span>
                </div>
                <p className="mt-1 text-sm font-medium text-foreground">{entry.title}</p>
                {entry.detail ? <p className="mt-0.5 text-xs text-muted-foreground">{entry.detail}</p> : null}
              </>
            );

            return (
              <li key={entry.id}>
                {entry.href ? (
                  <Link
                    href={entry.href}
                    className="block rounded-lg border border-border/70 bg-card/50 p-4 transition-colors hover:border-primary/35 hover:bg-card/80"
                  >
                    {content}
                  </Link>
                ) : (
                  <div className="rounded-lg border border-border/70 bg-card/50 p-4 opacity-70">{content}</div>
                )}
              </li>
            );
          })}
        </ol>
      )}

      {!hydrated ? (
        <p className="flex items-center justify-center gap-2 text-xs text-muted-foreground/70">
          <FileText className="size-3.5" />
          Restoring your local activity…
        </p>
      ) : null}
    </div>
  );
}

function formatRelative(timestamp: number) {
  const diff = Date.now() - timestamp;
  const minutes = Math.floor(diff / 60000);
  if (minutes < 1) return "just now";
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 7) return `${days}d ago`;
  return new Date(timestamp).toLocaleDateString(undefined, {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}
