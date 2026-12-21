"use client";

import * as React from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Search, SlidersHorizontal, X } from "lucide-react";

import { PageHeader } from "@/components/page-header";
import { EmptyState } from "@/components/empty-state";
import { ResourceCard } from "@/components/resource-card";
import { ResourceDialog } from "@/components/resource-dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { RESOURCES } from "@/lib/resources";
import { CATEGORIES, type Category } from "@/lib/categories";
import { cn } from "@/lib/utils";

export default function ExplorerPage() {
  return (
    <React.Suspense fallback={<ExplorerSkeleton />}>
      <ExplorerContent />
    </React.Suspense>
  );
}

function ExplorerSkeleton() {
  return (
    <div className="mx-auto w-full max-w-7xl">
      <div className="mb-6 h-10 w-64 animate-pulse rounded-lg bg-muted/50" />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="h-56 animate-pulse rounded-xl bg-card/50" />
        ))}
      </div>
    </div>
  );
}

function ExplorerContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const categoryParam = searchParams.get("category");
  const initialCategory = (CATEGORIES as readonly string[]).includes(categoryParam ?? "")
    ? (categoryParam as Category)
    : "All";

  const [query, setQuery] = React.useState("");
  const [category, setCategory] = React.useState<Category | "All">(initialCategory);
  const [openResource, setOpenResource] = React.useState<string | null>(null);

  React.useEffect(() => {
    const next = searchParams.get("category");
    setCategory((CATEGORIES as readonly string[]).includes(next ?? "") ? (next as Category) : "All");
  }, [searchParams]);

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return RESOURCES.filter((resource) => {
      const matchesCategory = category === "All" || resource.category === category;
      if (!matchesCategory) return false;
      if (!q) return true;
      const haystack = [
        resource.title,
        resource.description,
        resource.source,
        resource.category,
        ...resource.tags,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [query, category]);

  const counts = React.useMemo(() => {
    const map = new Map<string, number>();
    for (const resource of RESOURCES) {
      map.set(resource.category, (map.get(resource.category) ?? 0) + 1);
    }
    return map;
  }, []);

  const setActiveCategory = (next: Category | "All") => {
    setCategory(next);
    const params = new URLSearchParams(searchParams.toString());
    if (next === "All") params.delete("category");
    else params.set("category", next);
    const queryString = params.toString();
    router.replace(queryString ? `/explorer?${queryString}` : "/explorer", { scroll: false });
  };

  return (
    <div className="mx-auto w-full max-w-7xl space-y-6">
      <PageHeader
        eyebrow="Research Explorer"
        title="Cybersecurity resource library"
        description="Search real, live learning and research sources across six security domains. Verified resources are established primary references; sample resources are genuine community starters."
      />

      <div className="space-y-4 rounded-xl border border-border/70 bg-card/50 p-4">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search by title, keyword, source or tag…"
            aria-label="Search resources"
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

        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
            <SlidersHorizontal className="size-3.5" />
            Category
          </span>
          <FilterChip active={category === "All"} onClick={() => setActiveCategory("All")}>
            All <span className="opacity-60">({RESOURCES.length})</span>
          </FilterChip>
          {CATEGORIES.map((cat) => (
            <FilterChip key={cat} active={category === cat} onClick={() => setActiveCategory(cat)}>
              {cat} <span className="opacity-60">({counts.get(cat) ?? 0})</span>
            </FilterChip>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between gap-3 text-sm text-muted-foreground">
        <p>
          Showing <span className="font-semibold text-foreground tabular-nums">{filtered.length}</span> of{" "}
          {RESOURCES.length} resources
          {category !== "All" ? (
            <>
              {" "}
              in <span className="font-medium text-foreground">{category}</span>
            </>
          ) : null}
        </p>
        {query || category !== "All" ? (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              setQuery("");
              setActiveCategory("All");
            }}
          >
            Reset filters
          </Button>
        ) : null}
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon={<Search className="size-6" />}
          title="No resources match your search"
          description="Try a broader keyword such as 'detection', 'llm', 'cve' or 'cloud', or switch the category filter back to All."
          action={
            <Button
              variant="outline"
              onClick={() => {
                setQuery("");
                setActiveCategory("All");
              }}
            >
              Reset filters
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

function FilterChip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "rounded-full border px-3 py-1.5 text-xs font-medium transition-colors",
        active
          ? "border-primary/45 bg-primary/15 text-primary"
          : "border-border/70 bg-background/40 text-muted-foreground hover:border-primary/30 hover:text-foreground"
      )}
    >
      {children}
    </button>
  );
}
