import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  tag?: string;
  className?: string;
  align?: "left" | "center";
}

export const SectionHeader = ({
  title,
  subtitle,
  tag,
  className,
  align = "left",
}: SectionHeaderProps) => {
  return (
    <div
      className={cn(
        "mb-8",
        align === "center" && "text-center",
        className
      )}
    >
      {tag && (
        <span className="inline-block text-xs font-mono text-primary bg-primary/10 px-3 py-1 rounded-full mb-4">
          {tag}
        </span>
      )}
      <h2 className="section-title text-foreground">{title}</h2>
      {subtitle && (
        <p className="mt-3 text-muted-foreground max-w-2xl">
          {subtitle}
        </p>
      )}
    </div>
  );
};
