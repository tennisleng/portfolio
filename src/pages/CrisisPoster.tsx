import { PageLayout } from "@/components/PageLayout";
import { SectionHeader } from "@/components/SectionHeader";
import { DocumentEmbed } from "@/components/DocumentEmbed";
import { AlertTriangle, BarChart3, Users, Eye } from "lucide-react";

const CrisisPoster = () => {
  return (
    <PageLayout>
      {/* Hero */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 grid-pattern opacity-30" />
        <div className="absolute top-1/3 right-1/4 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="animate-fade-in">
            <span className="inline-block text-xs font-mono text-primary bg-primary/10 px-3 py-1 rounded-full mb-4">
              Major Project 2
            </span>
          </div>

          <h1 className="text-4xl md:text-5xl font-mono font-bold text-foreground mb-6 animate-slide-up opacity-0 animation-delay-100">
            Technical Communication Crisis Research Poster
          </h1>

          <div className="prose-content max-w-3xl animate-slide-up opacity-0 animation-delay-200">
            <p>
              For Major Project 2, we researched a technical communication crisis: the 2023 aviation safety spike caused by ATC staffing shortages. We analyzed how stakeholders—government agencies, unions, and airlines—communicated about these risks. The project required synthesizing secondary research and primary texts into a 36x48 research poster. We visualized data on runway incursions and staffing trends to argue that communication failures and workforce deficits directly compromised safety. This assignment developed our skills in rhetorical analysis, data visualization, and professional presentation, demonstrating how technical communicators can guide audiences through complex scientific issues.
            </p>
          </div>
        </div>
      </section>

      {/* Assignment Goals */}
      <section className="py-12 bg-card/50 border-y border-border/50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="font-mono font-semibold text-foreground mb-6 flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-primary" />
            Assignment Goals
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-bold text-sm text-foreground mb-1">Rhetoric</h4>
              <p className="text-sm text-muted-foreground">Analyze the impact of rhetorical choices concerning context, audience, and purpose.</p>
            </div>
            <div>
              <h4 className="font-bold text-sm text-foreground mb-1">Process</h4>
              <p className="text-sm text-muted-foreground">Repurpose and revise information for visual (poster) and oral (presentation) modes.</p>
            </div>
            <div>
              <h4 className="font-bold text-sm text-foreground mb-1">Professionalization</h4>
              <p className="text-sm text-muted-foreground">Build skills relevant to conferences, including synthesizing research and preparing presentations.</p>
            </div>
            <div>
              <h4 className="font-bold text-sm text-foreground mb-1">Design</h4>
              <p className="text-sm text-muted-foreground">Develop a multimedia poster that uses data visualization to guide audiences through a complex issue.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Rhetorical Strategy */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            tag="Design"
            title="Visualization Choices"
            subtitle="Chart types we used and why."
          />

          <div className="grid md:grid-cols-3 gap-6">
            <div className="glass-card p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                  <BarChart3 className="w-5 h-5" />
                </div>
                <h3 className="font-mono font-semibold text-foreground text-sm">Bar Charts</h3>
              </div>
              <p className="text-sm text-muted-foreground">
                Showed runway incursions by severity category (A-D).
              </p>
            </div>

            <div className="glass-card p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                  <Eye className="w-5 h-5" />
                </div>
                <h3 className="font-mono font-semibold text-foreground text-sm">Pie Charts</h3>
              </div>
              <p className="text-sm text-muted-foreground">
                Showed proportions of different root causes.
              </p>
            </div>

            <div className="glass-card p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                  <Users className="w-5 h-5" />
                </div>
                <h3 className="font-mono font-semibold text-foreground text-sm">Timeline Graphics</h3>
              </div>
              <p className="text-sm text-muted-foreground">
                Showed staffing trends over time.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Design Choices */}
      <section className="py-16 bg-card/30">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            tag="Design"
            title="Visual Communication Choices"
            subtitle="How design principles enhanced the poster's effectiveness."
          />

          <div className="prose-content">
            <p>
              Design principles used: contrast for hierarchy, alignment to group related data, proximity for cause-effect relationships, and color coding for severity levels.
            </p>
          </div>
        </div>
      </section>

      {/* Document */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            tag="Artifact"
            title="Poster"
            subtitle="Group 9's crisis analysis."
          />

          <div id="poster">
            <DocumentEmbed
              title="ATC Crisis Poster"
              description="Group 9 - Aviation Safety Analysis"
              pdfUrl="/documents/crisis-poster.pdf"
            />
          </div>
        </div>
      </section>

      {/* Reflection */}
      <section className="py-16 bg-card/30">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            tag="Reflection"
            title="Process"
            subtitle="What I learned from this project."
          />

          <div className="prose-content space-y-4">
            <p>
              This project showed that visual data is argumentation, not just decoration. Each chart was a rhetorical choice. Working in a group taught me about negotiating design decisions and maintaining visual consistency.
            </p>
          </div>
        </div>
      </section>
    </PageLayout>
  );
};

export default CrisisPoster;
