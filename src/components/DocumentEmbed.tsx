import { useState, useEffect } from "react";
import { FileText, Download, ExternalLink } from "lucide-react";

interface DocumentEmbedProps {
  title: string;
  description: string;
  pdfUrl: string;
}

export const DocumentEmbed = ({ title, description, pdfUrl }: DocumentEmbedProps) => {
  // Force re-render key - changes when component mounts to ensure PDF reloads
  const [renderKey, setRenderKey] = useState(0);
  
  // Re-render the PDF object when the component mounts or pdfUrl changes
  useEffect(() => {
    setRenderKey(prev => prev + 1);
  }, [pdfUrl]);
  
  // Resolve the URL with the base path for GitHub Pages
  const resolvedUrl = pdfUrl.startsWith('/') 
    ? `${import.meta.env.BASE_URL}${pdfUrl.slice(1)}` 
    : pdfUrl;
  
  // Add cache buster to force reload
  const pdfUrlWithCacheBuster = `${resolvedUrl}?v=${renderKey}#toolbar=1&navpanes=0&view=FitH`;
  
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
      {/* PDF Viewer using object tag with fallback - key forces re-render on navigation */}
      <div className="relative w-full bg-muted/20" style={{ height: '800px' }}>
        <object
          key={renderKey}
          data={pdfUrlWithCacheBuster}
          type="application/pdf"
          className="absolute inset-0 w-full h-full"
          aria-label={title}
        >
          {/* Fallback for browsers that can't display PDF in object tag */}
          <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center">
            <FileText className="w-16 h-16 text-muted-foreground mb-4" />
            <p className="text-muted-foreground mb-4">
              Unable to display PDF inline. Click below to view or download.
            </p>
            <div className="flex gap-3">
              <a
                href={resolvedUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
              >
                <ExternalLink className="w-4 h-4" />
                Open PDF
              </a>
              <a
                href={resolvedUrl}
                download
                className="inline-flex items-center gap-2 px-4 py-2 bg-secondary text-secondary-foreground rounded-lg hover:bg-secondary/80 transition-colors"
              >
                <Download className="w-4 h-4" />
                Download
              </a>
            </div>
          </div>
        </object>
      </div>
    </div>
  );
};

