"use client";

import * as React from "react";
import { ArrowUpRight, Bookmark, BookmarkCheck } from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { CategoryBadge, OriginBadge } from "@/components/badges";
import { useStore } from "@/components/store-provider";
import type { Resource } from "@/lib/categories";

export function ResourceCard({
  resource,
  onViewDetails,
}: {
  resource: Resource;
  onViewDetails?: (resource: Resource) => void;
}) {
  const { isBookmarked, toggleBookmark, logResourceOpened } = useStore();
  const saved = isBookmarked(resource.id);

  const openSource = () => {
    logResourceOpened(resource.id);
    window.open(resource.url, "_blank", "noopener,noreferrer");
  };

  return (
    <article
      className={cn(
        "group flex min-w-0 flex-col rounded-xl border border-border/70 bg-card/60 p-5 transition-all",
        "hover:border-primary/35 hover:bg-card/80"
      )}
    >
      <div className="flex flex-wrap items-center gap-2">
        <CategoryBadge category={resource.category} />
        <OriginBadge origin={resource.origin} />
      </div>

      <h3 className="mt-3.5 text-[15px] font-semibold leading-snug text-foreground">
        {onViewDetails ? (
          <button
            type="button"
            onClick={() => onViewDetails(resource)}
            className="text-left hover:text-primary transition-colors"
          >
            {resource.title}
          </button>
        ) : (
          resource.title
        )}
      </h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{resource.description}</p>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {resource.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-md bg-muted/70 px-2 py-0.5 font-mono text-[10.5px] text-muted-foreground"
          >
            {tag}
          </span>
        ))}
      </div>

      <div className="mt-5 flex items-center justify-between gap-3 border-t border-border/60 pt-4">
        <span className="min-w-0 truncate text-xs text-muted-foreground">
          Source: <span className="text-foreground/80">{resource.source}</span>
        </span>
        <div className="flex items-center gap-1.5">
          <Button
            variant="ghost"
            size="icon-sm"
            aria-label={saved ? `Remove ${resource.title} from bookmarks` : `Bookmark ${resource.title}`}
            aria-pressed={saved}
            onClick={() => toggleBookmark(resource.id)}
            className={saved ? "text-primary" : "text-muted-foreground hover:text-primary"}
          >
            {saved ? <BookmarkCheck className="size-4" /> : <Bookmark className="size-4" />}
          </Button>
          <Button size="sm" onClick={openSource}>
            Open source
            <ArrowUpRight className="size-3.5" />
          </Button>
        </div>
      </div>
    </article>
  );
}
