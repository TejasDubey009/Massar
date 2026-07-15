import { Heart } from "lucide-react";
import { useSaved } from "@/context/SavedContext";
import { cn } from "@/lib/utils";

export function SaveButton({ id, className }: { id: string; className?: string }) {
  const saved = useSaved();
  const active = saved.has(id);
  return (
    <button
      type="button"
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        saved.toggle(id);
      }}
      aria-label={active ? "Remove from saved" : "Save"}
      aria-pressed={active}
      className={cn(
        "grid h-9 w-9 place-items-center rounded-full border bg-white/90 backdrop-blur transition",
        active
          ? "border-red-200 text-red-500"
          : "border-sand-200 text-ink-muted hover:border-red-200 hover:text-red-500",
        className
      )}
    >
      <Heart size={17} className={cn("transition", active && "fill-red-500")} />
    </button>
  );
}
