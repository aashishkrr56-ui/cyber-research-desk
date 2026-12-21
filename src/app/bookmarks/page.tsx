"use client";

import * as React from "react";
import Link from "next/link";
import { Bookmark, Compass, Search, X } from "lucide-react";

import { PageHeader } from "@/components/page-header";
import { EmptyState } from "@/components/empty-state";
import { ResourceCard } from "@/components/resource-card";
import { ResourceDialog } from "@/components/resource-dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useStore } from "@/components/store-provider";
import { getResourceById } from "@/lib/resources";

export default function BookmarksPage() {
  const { bookmarks } = useStore();
  const [query, setQuery] = React.useState("");
  const [openResource, setOpenResource] = React.useState<string | null>(null);

  const saved = React.useMemo(
    () =>
      bookmarks
        .map((b) => getResourceById(b.resourceId))
        .filter((r): r is NonNullable<typeof r> => Boolean(r)),
    [bookmarks]
  );

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return saved;
    return saved.filter((r) =>
      `${r.title} ${r.description} ${r.source} ${r.category} ${r.tags.join(" ")}`.toLowerCase().includes(q)
    );
  }, [saved, query]);

  return (
    <div className="mx-auto w-full max-w-7xl space-y-6">
      <PageHeader
        eyebrow="Bookmarks"
        title="Saved resources"
        description="Resources you bookmarked from the Research Explorer. Bookmarks are unique per resource and persist in this browser."
        actions={
          <Button asChild variant="outline">
            <Link href="/explorer">
              <Compass className="size-4" />
              Browse resources
            </Link>
          </Button>
        }
      />

      {saved.length > 0 ? (
        <div className="relative max-w-xl">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Filter saved resources…"
            aria-label="Filter saved resources"
            className="h-11 pl-9 pr-9"
          />
          {query ? (
            <button
              type="button"
              aria-label="Clear filter"
              onClick={() => setQuery("")}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-muted-foreground transition-colors hover:text-foreground"
            >
              <X className="size-4" />
            </button>
          ) : null}
        </div>
      ) : null}

      {saved.length === 0 ? (
        <EmptyState
          icon={<Bookmark className="size-6" />}
          title="No bookmarks yet"
          description="Bookmark a resource from the Research Explorer to keep it here for quick access. You can open the source or remove the bookmark at any time."
          action={
            <Button asChild>
              <Link href="/explorer">
                <Compass className="size-4" />
                Explore resources
              </Link>
            </Button>
          }
        />
      ) : filtered.length === 0 ? (
        <EmptyState
          icon={<Search className="size-6" />}
          title="No bookmarks match your filter"
          description="Try a different keyword or clear the filter to see all saved resources."
          action={
            <Button variant="outline" onClick={() => setQuery("")}>
              Clear filter
            </Button>
          }
        />
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {filtered.map((resource) => (
            <ResourceCard
              key={resource.id}
              resource={resource}
              onViewDetails={(r) => setOpenResource(r.id)}
            />
          ))}
        </div>
      )}

      <ResourceDialog
        resourceId={openResource}
        open={openResource !== null}
        onOpenChange={(open) => {
          if (!open) setOpenResource(null);
        }}
      />
    </div>
  );
}
