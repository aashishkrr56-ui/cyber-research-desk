import * as React from "react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { Category, ResourceOrigin } from "@/lib/categories";

export function CategoryBadge({ category, className }: { category: Category; className?: string }) {
  return (
    <Badge
      variant="outline"
      className={cn(
        "border-primary/25 bg-primary/10 text-[11px] font-medium text-primary/90 hover:bg-primary/15",
        className
      )}
    >
      {category}
    </Badge>
  );
}

export function OriginBadge({ origin, className }: { origin: ResourceOrigin; className?: string }) {
  const verified = origin === "verified";
  return (
    <Badge
      variant="outline"
      className={cn(
        "text-[11px] font-medium",
        verified
          ? "border-emerald-400/30 bg-emerald-400/10 text-emerald-300/90"
          : "border-amber-400/30 bg-amber-400/10 text-amber-300/90",
        className
      )}
    >
      {verified ? "Verified source" : "Sample / starter"}
    </Badge>
  );
}
