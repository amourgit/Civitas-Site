import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  className?: string;
  variant?: "default" | "outline";
}

export function Badge({ children, className, variant = "default" }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 px-3 py-1 text-xs font-semibold tracking-wider uppercase rounded-full",
        {
          "bg-amber-400/10 text-amber-400 border border-amber-400/20": variant === "default",
          "border border-slate-600 text-slate-400": variant === "outline",
        },
        className
      )}
    >
      {children}
    </span>
  );
}
