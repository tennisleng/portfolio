import { PageLayout } from "@/components/PageLayout";
import { SectionHeader } from "@/components/SectionHeader";
import { Users, Terminal, BookOpen, ExternalLink, Server, Code, Cpu } from "lucide-react";

const CommunityToolkit = () => {
  return (
    <PageLayout>
      {/* Hero */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 grid-pattern opacity-30" />
        <div className="absolute top-1/3 left-1/4 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="animate-fade-in">
            <span className="inline-block text-xs font-mono text-primary bg-primary/10 px-3 py-1 rounded-full mb-4">
              Major Project 3
            </span>
          </div>

          <h1 className="text-4xl md:text-5xl font-mono font-bold text-foreground mb-6 animate-slide-up opacity-0 animation-delay-100">
            Technical Communication Toolkit
          </h1>

          <div className="prose-content max-w-3xl animate-slide-up opacity-0 animation-delay-200">
            <p>
              For Major Project 3, I developed a Technical Communication Toolkit for the Georgia Tech student community using PACE-ICE. The project required creating at least two deliverables and a recommendation report to address a specific community need. I chose to create an interactive web-based instructional guide and a video tutorial to help students navigate the complex High-Performance Computing cluster. This project focused on lowering the barrier to entry for research computing by translating technical specifications into accessible, user-friendly instructions. The accompanying recommendation report outlined the goals, design rationale, and future scalability of these resources, ensuring they could be maintained and expanded by the community.
            </p>
          </div>
        </div>
      </section>

      {/* Assignment Goals */}
      <section className="py-12 bg-card/50 border-y border-border/50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="font-mono font-semibold text-foreground mb-6 flex items-center gap-2">
            <Server className="w-5 h-5 text-primary" />
            Assignment Goals
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-bold text-sm text-foreground mb-1">Collaboration</h4>
              <p className="text-sm text-muted-foreground">Build team writing skills by working in a timely and responsible manner.</p>
            </div>
            <div>
              <h4 className="font-bold text-sm text-foreground mb-1">Audience</h4>
              <p className="text-sm text-muted-foreground">Craft and present information tailored for different audiences and stakeholders.</p>
            </div>
            <div>
              <h4 className="font-bold text-sm text-foreground mb-1">Reciprocity</h4>
              <p className="text-sm text-muted-foreground">Create deliverables that benefit both student goals and the community partner's goals.</p>
            </div>
            <div>
              <h4 className="font-bold text-sm text-foreground mb-1">Professionalization</h4>
              <p className="text-sm text-muted-foreground">Create professional-quality documentation reflecting community values and brand guidelines.</p>
            </div>
            <div>
              <h4 className="font-bold text-sm text-foreground mb-1">Accessibility</h4>
              <p className="text-sm text-muted-foreground">Ensure deliverables follow best practices for diverse audiences and future users.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Rhetorical Strategy */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            tag="Approach"
            title="Design Choices"
            subtitle="How I made this guide accessible for beginners."
          />

          <div className="grid md:grid-cols-2 gap-6">
            <div className="glass-card p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                  <BookOpen className="w-5 h-5" />
                </div>
                <h3 className="font-mono font-semibold text-foreground">Progressive Disclosure</h3>
              </div>
              <p className="text-sm text-muted-foreground">
                Organized from basic to advanced (SSH &rarr; job scripts) to build understanding incrementally.
              </p>
            </div>

            <div className="glass-card p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                  <Code className="w-5 h-5" />
                </div>
                <h3 className="font-mono font-semibold text-foreground">Contextual Examples</h3>
              </div>
              <p className="text-sm text-muted-foreground">
                Commands include "Why?" explanations to teach purpose, not just syntax.
              </p>
            </div>

            <div className="glass-card p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                  <Terminal className="w-5 h-5" />
                </div>
                <h3 className="font-mono font-semibold text-foreground">Visual Code Blocks</h3>
              </div>
              <p className="text-sm text-muted-foreground">
                Syntax-highlighted code with copy buttons and comments explaining each line.
              </p>
            </div>

            <div className="glass-card p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                  <Users className="w-5 h-5" />
                </div>
                <h3 className="font-mono font-semibold text-foreground">Student-First Tone</h3>
              </div>
              <p className="text-sm text-muted-foreground">
                Addresses common mistakes and frustrations students encounter, unlike official docs.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Live Demo */}
      <section className="py-16 bg-card/30">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            tag="Artifact"
            title="The Guide"
            subtitle="Web-based toolkit for Georgia Tech students."
          />

          <div className="glass-card overflow-hidden">
            <div className="p-4 border-b border-border/50 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                  <Cpu className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-mono font-medium text-foreground">PACE-ICE SLURM Guide</h4>
                  <p className="text-xs text-muted-foreground">pace-ice-slurm.lovable.app</p>
                </div>
              </div>
              <a
                href="https://pace-ice-slurm.lovable.app/getting-started"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground text-sm font-medium rounded-lg hover:bg-primary/90 transition-all"
              >
                <span>Visit Site</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>

            <div className="aspect-video bg-muted/30">
              <iframe
                src="https://pace-ice-slurm.lovable.app/getting-started"
                className="w-full h-full border-0"
                title="PACE-ICE SLURM Guide"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Video Tutorial */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            tag="Tutorial"
            title="Video Tutorial"
            subtitle="Step-by-step guide for PACE-ICE."
          />

          <div id="video-tutorial" className="glass-card overflow-hidden">
            <div className="p-4 border-b border-border/50">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                  <Terminal className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-mono font-medium text-foreground">PACE Getting Started Tutorial</h4>
                  <p className="text-xs text-muted-foreground">Complete walkthrough of initial setup and first job submission</p>
                </div>
              </div>
            </div>

            <div className="aspect-video bg-muted/30 flex items-center justify-center">
              <iframe
                src="https://drive.google.com/file/d/1kp2hDdGVtOFDJqnf7zuB2oeluqcInHyl/preview"
                className="w-full h-full border-0"
                allow="autoplay"
                title="PACE Getting Started Tutorial"
              />
            </div>

            <div className="p-4 border-t border-border/50 bg-card/50">
              <p className="text-sm text-muted-foreground text-center">
                If the video doesn't play, you can{' '}
                <a
                  href="https://drive.google.com/file/d/1kp2hDdGVtOFDJqnf7zuB2oeluqcInHyl/view?usp=sharing"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:underline font-medium"
                >
                  view it on Google Drive
                </a>
                .
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Guide Features */}
      <section className="py-16 bg-card/30">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            tag="Features"
            title="Contents"
            subtitle="Key sections of the guide."
          />

          <div className="space-y-4">
            {[
              {
                title: "Getting Started",
                desc: "SSH connections, first-time setup, and file system organization",
              },
              {
                title: "SLURM Basics",
                desc: "Understanding job queues, resource allocation, and scheduler concepts",
              },
              {
                title: "Job Submission",
                desc: "Writing job scripts, batch vs interactive jobs, resource requests",
              },
              {
                title: "Examples",
                desc: "Real-world job scripts for common coursework scenarios (Python, MATLAB, etc.)",
              },
            ].map((item, index) => (
              <div key={index} className="glass-card p-4 flex items-center gap-4">
                <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary font-mono font-bold text-sm">
                  {index + 1}
                </div>
                <div>
                  <h4 className="font-mono font-medium text-foreground">{item.title}</h4>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reflection */}
      <section className="py-16 bg-card/30">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            tag="Reflection"
            title="Reflection"
            subtitle="Instructional technical communication."
          />

          <div className="glass-card p-6">
            <div className="prose-content space-y-4">
              <p>
                This project shifted from a corporate audience to a student audience, requiring a tone of accessibility and patience. It demonstrates creating functional technical artifacts (interactive web guide) and synthesizing technical skills with communication principles.
              </p>
            </div>
          </div>
        </div>
      </section>
    </PageLayout>
  );
};

export default CommunityToolkit;
