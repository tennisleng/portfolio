import { FileText, Download, ExternalLink } from "lucide-react";

interface DocumentEmbedProps {
  title: string;
  description: string;
  pdfUrl: string;
}

export const DocumentEmbed = ({ title, description, pdfUrl }: DocumentEmbedProps) => {
  // Resolve the URL with the base path for GitHub Pages
  const resolvedUrl = pdfUrl.startsWith('/') 
    ? `${import.meta.env.BASE_URL}${pdfUrl.slice(1)}` 
    : pdfUrl;
  
  return (
    <div className="glass-card overflow-hidden">
      <div className="p-5 border-b border-border/40 flex items-center justify-between bg-card/40">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center text-primary border border-primary/20">
            <FileText className="w-5 h-5" />
          </div>
          <div>
            <h4 className="font-serif text-lg font-medium text-foreground">{title}</h4>
            <p className="text-sm text-muted-foreground mt-0.5">{description}</p>
          </div>
        </div>
        <div className="flex gap-2">
          <a
            href={resolvedUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2.5 rounded-lg bg-card/60 text-muted-foreground hover:text-primary hover:bg-primary/10 transition-all border border-border/30 hover:border-primary/40"
            aria-label={`Open ${title} in new tab`}
          >
            <ExternalLink className="w-4 h-4" />
          </a>
          <a
            href={resolvedUrl}
            download
            className="p-2.5 rounded-lg bg-card/60 text-muted-foreground hover:text-primary hover:bg-primary/10 transition-all border border-border/30 hover:border-primary/40"
            aria-label={`Download ${title}`}
          >
            <Download className="w-4 h-4" />
          </a>
        </div>
      </div>
      {/* PDF Viewer with better aspect ratio and minimal empty space */}
      <div className="relative w-full bg-muted/20" style={{ height: '800px' }}>
        <iframe
          src={`${resolvedUrl}#view=FitH&toolbar=1&navpanes=0`}
          className="absolute inset-0 w-full h-full"
          title={title}
          style={{
            border: 'none',
            display: 'block'
          }}
        />
      </div>
    </div>
  );
};

