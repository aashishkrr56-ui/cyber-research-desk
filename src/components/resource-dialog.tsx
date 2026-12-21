"use client";

import * as React from "react";
import { ArrowUpRight, Bookmark, BookmarkCheck, ExternalLink } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { CategoryBadge, OriginBadge } from "@/components/badges";
import { useStore } from "@/components/store-provider";
import { getResourceById } from "@/lib/resources";

export function ResourceDialog({
  resourceId,
  open,
  onOpenChange,
}: {
  resourceId: string | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const { isBookmarked, toggleBookmark, logResourceOpened } = useStore();
  const resource = resourceId ? getResourceById(resourceId) : undefined;

  if (!resource) return null;
  const saved = isBookmarked(resource.id);

  const openSource = () => {
    logResourceOpened(resource.id);
    window.open(resource.url, "_blank", "noopener,noreferrer");
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-xl">
        <DialogHeader>
          <div className="mb-2 flex flex-wrap items-center gap-2">
            <CategoryBadge category={resource.category} />
            <OriginBadge origin={resource.origin} />
          </div>
          <DialogTitle className="text-xl">{resource.title}</DialogTitle>
          <DialogDescription>{resource.description}</DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div className="rounded-lg border border-border/70 bg-background/50 p-3.5">
            <p className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">Source</p>
            <p className="mt-1 text-sm font-medium text-foreground">{resource.source}</p>
            <a
              href={resource.url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={openSource}
              className="mt-1.5 inline-flex items-center gap-1.5 break-all font-mono text-xs text-primary/90 underline-offset-4 hover:underline"
            >
              {resource.url}
              <ExternalLink className="size-3 shrink-0" />
            </a>
          </div>

          <div>
            <p className="mb-2 text-[11px] font-medium uppercase tracking-wider text-muted-foreground">Keywords</p>
            <div className="flex flex-wrap gap-1.5">
              {resource.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md bg-muted/70 px-2 py-0.5 font-mono text-[10.5px] text-muted-foreground"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <p className="text-xs leading-relaxed text-muted-foreground">
            {resource.origin === "verified"
              ? "Verified source: an established primary reference (standards body, vendor documentation or recognised research organisation)."
              : "Sample / starter reference: a genuine live community resource included for practice and orientation, not independently audited."}
          </p>
        </div>

        <DialogFooter className="sm:justify-between">
          <Button variant="outline" onClick={() => toggleBookmark(resource.id)}>
            {saved ? <BookmarkCheck className="size-4 text-primary" /> : <Bookmark className="size-4" />}
            {saved ? "Remove bookmark" : "Bookmark"}
          </Button>
          <Button onClick={openSource}>
            Open source
            <ArrowUpRight className="size-4" />
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
