import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

interface GradeProps {
  grade: string;
  className?: string;
  size?: "sm" | "md" | "lg";
}

export function Grade({ grade, className, size = "md" }: GradeProps) {
  const getColors = (g: string) => {
    if (g.startsWith("A")) return "bg-green-500 text-white";
    if (g.startsWith("B")) return "bg-blue-300 text-white"; // B is typically light blue on Niche
    if (g.startsWith("C")) return "bg-yellow-500 text-white";
    return "bg-gray-400 text-white";
  };

  const sizeClasses = {
    sm: "w-8 h-8 text-sm",
    md: "w-10 h-10 text-base",
    lg: "w-16 h-16 text-2xl font-bold",
  };

  return (
    <div
      className={twMerge(
        "flex items-center justify-center rounded-full font-bold shadow-sm shrink-0",
        getColors(grade),
        sizeClasses[size],
        className
      )}
    >
      {grade}
    </div>
  );
}
