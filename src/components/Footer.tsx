import { Github, Linkedin, Mail, ExternalLink } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="border-t border-border/50 bg-card/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <h3 className="font-mono font-semibold text-foreground mb-3">
              Andrew<span className="text-primary">.</span>Leng
            </h3>
            <p className="text-sm text-muted-foreground">
              Software Engineer, Robotics & High-Performance Computing.
              Bridging the gap between bits and atoms.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-mono font-semibold text-foreground mb-3 text-sm">
              Portfolio
            </h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <a href="/self-assessment" className="hover:text-primary transition-colors">
                  Self-Assessment Analysis
                </a>
              </li>
              <li>
                <a href="/job-portfolio" className="hover:text-primary transition-colors">
                  Job Portfolio
                </a>
              </li>
              <li>
                <a href="/crisis-poster" className="hover:text-primary transition-colors">
                  Crisis Poster
                </a>
              </li>
              <li>
                <a href="/community-toolkit" className="hover:text-primary transition-colors">
                  Community Toolkit
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-mono font-semibold text-foreground mb-3 text-sm">
              Connect
            </h4>
            <div className="flex gap-3">
              <a
                href="mailto:aleng6@gatech.edu"
                className="w-9 h-9 rounded-md bg-muted/50 flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-primary/10 transition-all"
              >
                <Mail className="w-4 h-4" />
              </a>
              <a
                href="https://github.com/tennisleng"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-md bg-muted/50 flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-primary/10 transition-all"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href="https://linkedin.com/in/andrewleng"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-md bg-muted/50 flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-primary/10 transition-all"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
            <p className="text-sm text-muted-foreground mt-4">
              aleng6@gatech.edu
            </p>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-border/50 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-muted-foreground">
            © 2025 Andrew Leng. Georgia Institute of Technology.
          </p>
          <p className="text-xs text-muted-foreground">
            LMC 3403 Final Portfolio
          </p>
        </div>
      </div>
    </footer>
  );
};
