import { cn } from "@/lib/utils";
import { Badge } from "./Badge";

interface SectionHeadingProps {
  badge?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  className?: string;
  titleClassName?: string;
}

export function SectionHeading({
  badge,
  title,
  subtitle,
  align = "center",
  className,
  titleClassName,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-4",
        { "items-center text-center": align === "center", "items-start": align === "left" },
        className
      )}
    >
      {badge && <Badge>{badge}</Badge>}
      <h2
        className={cn(
          "font-display text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight",
          titleClassName
        )}
        dangerouslySetInnerHTML={{ __html: title }}
      />
      {subtitle && (
        <p className="text-slate-400 text-lg max-w-2xl leading-relaxed">{subtitle}</p>
      )}
    </div>
  );
}
