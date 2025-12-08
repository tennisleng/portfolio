import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface ProjectCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  path: string;
  tag: string;
  className?: string;
}

export const ProjectCard = ({
  title,
  description,
  icon,
  path,
  tag,
  className,
}: ProjectCardProps) => {
  return (
    <Link
      to={path}
      className={cn(
        "group block glass-card p-6 hover:border-primary/50 transition-all duration-300",
        "hover:shadow-[0_0_30px_hsl(199_89%_48%/0.1)]",
        className
      )}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary/20 transition-colors">
          {icon}
        </div>
        <span className="text-xs font-mono text-muted-foreground bg-muted/50 px-2 py-1 rounded">
          {tag}
        </span>
      </div>

      <h3 className="font-mono font-semibold text-lg text-foreground mb-2 group-hover:text-primary transition-colors">
        {title}
      </h3>

      <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
        {description}
      </p>

      <div className="flex items-center gap-2 text-sm text-primary font-medium">
        <span>View Project</span>
        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
      </div>
    </Link>
  );
};
