"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Bookmark,
  BrainCircuit,
  Bug,
  Cloud,
  Compass,
  Network,
  NotebookPen,
  Radar,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

import { PageHeader } from "@/components/page-header";
import { EmptyState } from "@/components/empty-state";
import { ResourceCard } from "@/components/resource-card";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useStore } from "@/components/store-provider";
import { RESOURCES, getResourceById } from "@/lib/resources";

const CATEGORY_META = [
  { name: "Threat Intelligence", icon: Radar, href: "/explorer?category=Threat+Intelligence" },
  { name: "AI Security", icon: BrainCircuit, href: "/explorer?category=AI+Security" },
  { name: "Network Security", icon: Network, href: "/explorer?category=Network+Security" },
  { name: "Cloud Security", icon: Cloud, href: "/explorer?category=Cloud+Security" },
  { name: "Security Operations (SOC)", icon: ShieldCheck, href: "/explorer?category=Security+Operations+(SOC)" },
  { name: "Vulnerability Management", icon: Bug, href: "/explorer?category=Vulnerability+Management" },
] as const;

export default function DashboardPage() {
  const { notes, bookmarks, activity, hydrated } = useStore();

  const recentResources = React.useMemo(() => {
    const seen = new Set<string>();
    const list: string[] = [];
    for (const entry of activity) {
      if (entry.type !== "resource_opened") continue;
      const match = entry.href?.match(/resource=([^&]+)/);
      const id = match?.[1];
      if (!id || seen.has(id)) continue;
      if (!getResourceById(id)) continue;
      seen.add(id);
      list.push(id);
      if (list.length >= 4) break;
    }
    return list.map((id) => getResourceById(id)!).filter(Boolean);
  }, [activity]);

  const recentNotes = React.useMemo(() => notes.slice(0, 3), [notes]);

  const greeting = React.useMemo(() => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good morning";
    if (hour < 18) return "Good afternoon";
    return "Good evening";
  }, []);

  return (
    <div className="mx-auto w-full max-w-7xl space-y-8">
      <PageHeader
        eyebrow="Dashboard"
        title={`${greeting}, researcher`}
        description="Your cybersecurity workspace for discovering vetted resources, capturing research notes and tracking what you have explored."
        actions={
          <>
            <Button asChild variant="outline">
              <Link href="/notes">
                <NotebookPen className="size-4" />
                New note
              </Link>
            </Button>
            <Button asChild>
              <Link href="/explorer">
                <Compass className="size-4" />
                Explore resources
              </Link>
            </Button>
          </>
        }
      />

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          icon={<Bookmark className="size-5" />}
          label="Saved resources"
          value={bookmarks.length}
          hint="Bookmarked from the explorer"
          href="/bookmarks"
        />
        <StatCard
          icon={<NotebookPen className="size-5" />}
          label="Research notes"
          value={notes.length}
          hint="Stored locally in this browser"
          href="/notes"
        />
        <StatCard
          icon={<Compass className="size-5" />}
          label="Catalog resources"
          value={RESOURCES.length}
          hint="Across 6 research categories"
          href="/explorer"
        />
        <StatCard
          icon={<Sparkles className="size-5" />}
          label="Activity events"
          value={activity.length}
          hint="Recently viewed and edited"
          href="/activity"
        />
      </section>

      <section className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader className="flex-row items-start justify-between gap-4">
            <div>
              <CardTitle>Recently viewed resources</CardTitle>
              <CardDescription>The last resources you opened from the explorer.</CardDescription>
            </div>
            <Button asChild variant="ghost" size="sm">
              <Link href="/explorer">
                View all
                <ArrowRight className="size-3.5" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent>
            {recentResources.length === 0 ? (
              <EmptyState
                icon={<Compass className="size-6" />}
                title="No resources viewed yet"
                description="Open a learning resource in the Research Explorer and it will show up here, along with your recent notes."
                action={
                  <Button asChild size="sm">
                    <Link href="/explorer">Browse resources</Link>
                  </Button>
                }
              />
            ) : (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {recentResources.map((resource) => (
                  <ResourceCard key={resource.id} resource={resource} />
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Latest notes</CardTitle>
            <CardDescription>Your most recently updated research notes.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {recentNotes.length === 0 ? (
              <EmptyState
                icon={<NotebookPen className="size-6" />}
                title="No notes yet"
                description="Capture what you learn while researching — notes stay in this browser."
                action={
                  <Button asChild size="sm">
                    <Link href="/notes">Create a note</Link>
                  </Button>
                }
                className="py-10"
              />
            ) : (
              recentNotes.map((note) => (
                <Link
                  key={note.id}
                  href={`/notes?note=${note.id}`}
                  className="block rounded-lg border border-border/70 bg-background/40 p-3.5 transition-colors hover:border-primary/35"
                >
                  <p className="truncate text-sm font-medium text-foreground">{note.title}</p>
                  <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                    {note.content || "Empty note"}
                  </p>
                  <p className="mt-2 text-[11px] text-muted-foreground/80">{note.category}</p>
                </Link>
              ))
            )}
          </CardContent>
        </Card>
      </section>

      <section>
        <div className="mb-4">
          <h2 className="text-lg font-semibold tracking-tight">Research categories</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Jump straight into a domain. Every link points to a genuine, live source.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {CATEGORY_META.map((cat) => {
            const count = RESOURCES.filter((r) => r.category === cat.name).length;
            return (
              <Link
                key={cat.name}
                href={cat.href}
                className="group flex items-center gap-4 rounded-xl border border-border/70 bg-card/50 p-4 transition-all hover:border-primary/40 hover:bg-card/80"
              >
                <span className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary ring-1 ring-primary/20 transition-colors group-hover:bg-primary/15">
                  <cat.icon className="size-5" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-semibold text-foreground">{cat.name}</span>
                  <span className="block text-xs text-muted-foreground">{count} resources</span>
                </span>
                <ArrowRight className="size-4 shrink-0 text-muted-foreground/50 transition-transform group-hover:translate-x-0.5 group-hover:text-primary" />
              </Link>
            );
          })}
        </div>
      </section>

      {!hydrated ? (
        <p className="text-center text-xs text-muted-foreground/70">Restoring your local workspace…</p>
      ) : null}
    </div>
  );
}

function StatCard({
  icon,
  label,
  value,
  hint,
  href,
}: {
  icon: React.ReactNode;
  label: string;
  value: number;
  hint: string;
  href: string;
}) {
  return (
    <Link
      href={href}
      className="group rounded-xl border border-border/70 bg-card/60 p-5 transition-all hover:border-primary/35 hover:bg-card/80"
    >
      <div className="flex items-center justify-between">
        <span className="flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary ring-1 ring-primary/20">
          {icon}
        </span>
        <ArrowRight className="size-4 text-muted-foreground/40 transition-transform group-hover:translate-x-0.5 group-hover:text-primary" />
      </div>
      <p className="mt-4 text-3xl font-semibold tabular-nums tracking-tight text-foreground">{value}</p>
      <p className="mt-1 text-sm font-medium text-foreground/90">{label}</p>
      <p className="mt-0.5 text-xs text-muted-foreground">{hint}</p>
    </Link>
  );
}
