import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { FileText, Download, ExternalLink } from "lucide-react";

interface DocumentEmbedProps {
  title: string;
  description: string;
  pdfUrl: string;
}

export const DocumentEmbed = ({ title, description, pdfUrl }: DocumentEmbedProps) => {
  const location = useLocation();
  const [isLoading, setIsLoading] = useState(true);
  const [iframeKey, setIframeKey] = useState(Date.now());
  
  // Resolve the URL with the base path for GitHub Pages
  const resolvedUrl = pdfUrl.startsWith('/') 
    ? `${import.meta.env.BASE_URL}${pdfUrl.slice(1)}` 
    : pdfUrl;
  
  // Force remount when location changes or component mounts
  useEffect(() => {
    setIsLoading(true);
    setIframeKey(Date.now());
    
    // Small delay to ensure DOM updates before showing iframe
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 100);
    
    return () => clearTimeout(timer);
  }, [location.pathname, pdfUrl]);
  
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
      {/* PDF Viewer - conditionally render to force complete remount */}
      <div className="relative w-full bg-muted/20" style={{ height: '800px' }}>
        {isLoading ? (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="animate-pulse text-muted-foreground">Loading PDF...</div>
          </div>
        ) : (
          <iframe
            key={iframeKey}
            src={`${resolvedUrl}?t=${iframeKey}#toolbar=1&navpanes=0&view=FitH`}
            className="absolute inset-0 w-full h-full border-0"
            title={title}
          />
        )}
        {/* Fallback buttons always visible at bottom */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-3 z-10">
          <a
            href={resolvedUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 bg-primary/90 backdrop-blur text-primary-foreground rounded-lg hover:bg-primary transition-colors text-sm shadow-lg"
          >
            <ExternalLink className="w-4 h-4" />
            Open in New Tab
          </a>
          <a
            href={resolvedUrl}
            download
            className="inline-flex items-center gap-2 px-4 py-2 bg-secondary/90 backdrop-blur text-secondary-foreground rounded-lg hover:bg-secondary transition-colors text-sm shadow-lg"
          >
            <Download className="w-4 h-4" />
            Download
          </a>
        </div>
      </div>
    </div>
  );
};
