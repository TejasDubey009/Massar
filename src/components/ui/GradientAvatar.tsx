import { cn } from "@/lib/utils";

/** Institution "logo" placeholder — initials on the brand gradient. */
export function GradientAvatar({
  name,
  gradient,
  size = "md",
  className,
}: {
  name: string;
  gradient: [string, string];
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
}) {
  const initials = name
    .replace(/[^\p{L}\s]/gu, "")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join("");

  const sizes = {
    sm: "h-9 w-9 text-xs rounded-lg",
    md: "h-12 w-12 text-sm rounded-xl",
    lg: "h-16 w-16 text-lg rounded-2xl",
    xl: "h-20 w-20 text-2xl rounded-2xl",
  } as const;

  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center justify-center font-display font-extrabold text-white shadow-inner",
        sizes[size],
        className
      )}
      style={{ backgroundImage: `linear-gradient(135deg, ${gradient[0]}, ${gradient[1]})` }}
      aria-hidden
    >
      {initials}
    </span>
  );
}
