import { PageLayout } from "@/components/PageLayout";
import { SectionHeader } from "@/components/SectionHeader";
import { DocumentEmbed } from "@/components/DocumentEmbed";
import { Briefcase, Target, FileText, Quote, Globe, ExternalLink } from "lucide-react";

const JobPortfolio = () => {
  return (
    <PageLayout>
      {/* Hero */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-card/20 to-transparent" />
        <div className="absolute top-1/3 left-1/4 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="animate-fade-in">
            <span className="inline-block text-sm text-primary bg-primary/10 px-4 py-1.5 rounded-full mb-4">
              Major Project 1
            </span>
          </div>

          <h1 className="text-4xl md:text-5xl font-medium text-foreground mb-6 animate-slide-up opacity-0 animation-delay-100">
            Career Portfolio
          </h1>

          {/* Required 100-150 word introduction for external audiences */}
          <div className="prose-content max-w-3xl animate-slide-up opacity-0 animation-delay-200">
            <p>
              Major Project 1, the Career Portfolio, challenged me to develop a professional application package that demonstrates command of technical communication principles. The assignment required a tailored résumé, a cover letter, and a website portfolio showcasing my work. I targeted Hadrian, an autonomous manufacturing company, to construct a rhetorical argument that bridges my experience in high-frequency trading with my goals in robotics. By tailoring these materials, I aimed to meet the project's core goals: responding to recruiter expectations (Audience), practicing iterative revision (Process), establishing a professional online presence (Professionalization), and creating accessible, visually engaging documents (Design).
            </p>
          </div>
        </div>
      </section>

      {/* Project Goals */}
      <section className="py-12 bg-card/50 border-y border-border/50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="font-mono font-semibold text-foreground mb-6 flex items-center gap-2">
            <Target className="w-5 h-5 text-primary" />
            Assignment Goals
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-bold text-sm text-foreground mb-1">Audience</h4>
              <p className="text-sm text-muted-foreground">Showcase technical communication skills by responding to recruiter expectations.</p>
            </div>
            <div>
              <h4 className="font-bold text-sm text-foreground mb-1">Process</h4>
              <p className="text-sm text-muted-foreground">Practice revision cycles and update materials based on peer review and feedback.</p>
            </div>
            <div>
              <h4 className="font-bold text-sm text-foreground mb-1">Professionalization</h4>
              <p className="text-sm text-muted-foreground">Build skills needed to apply to jobs and maintain a professional online presence.</p>
            </div>
            <div>
              <h4 className="font-bold text-sm text-foreground mb-1">Design</h4>
              <p className="text-sm text-muted-foreground">Develop an accessible and visually pleasing multimodal portfolio.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Rhetorical Strategy */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            tag="Rhetoric"
            title="Approach"
            subtitle="How I framed my diverse background."
          />

          <div className="glass-card p-6 mb-8">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary shrink-0">
                <Quote className="w-5 h-5" />
              </div>
              <div className="prose-content">
                <p className="text-foreground italic mb-4">
                  "My primary rhetorical choice was to construct a narrative to combine my diverse technical backgrounds. My experiences span quantitative trading, large scale backend systems, AI data curation, and academic robotics research. The main challenge was to present these loosely connected fields not as a lack of singular focus, but as a unique qualification."
                </p>
                <p className="text-sm text-muted-foreground">
                  — From Project 1 Reflection Memo
                </p>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="glass-card p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                  <Briefcase className="w-5 h-5" />
                </div>
                <h3 className="font-mono font-semibold text-foreground">Dual Expertise Framing</h3>
              </div>
              <p className="text-sm text-muted-foreground">
                Framed trading and robotics as complementary expertise in high-performance systems.
              </p>
            </div>

            <div className="glass-card p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                  <Target className="w-5 h-5" />
                </div>
                <h3 className="font-mono font-semibold text-foreground">Mission Alignment</h3>
              </div>
              <p className="text-sm text-muted-foreground">
                Connected my interest in physical systems with Hadrian's manufacturing mission.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Documents */}
      <section className="py-16 bg-card/30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            tag="Artifacts"
            title="Documents"
            subtitle="Cover letter and resume for the Hadrian application."
          />

          <div className="grid lg:grid-cols-2 gap-8">
            <div id="cover-letter">
              <DocumentEmbed
                title="Cover Letter"
                description="Letter to Hadrian"
                pdfUrl="/documents/cover-letter.pdf"
              />
            </div>
            <div id="resume">
              <DocumentEmbed
                title="Resume"
                description="Technical resume"
                pdfUrl="/documents/resume.pdf"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Process Highlight */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            tag="Process"
            title="Reflection"
            subtitle="Process notes on developing these materials."
          />

          <div className="glass-card p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                <FileText className="w-5 h-5" />
              </div>
              <h3 className="font-mono font-semibold text-foreground">From the Reflection Memo</h3>
            </div>

            <div className="prose-content space-y-4">
              <p>
                Each document served a different purpose: the resume summarized achievements, the cover letter built a narrative for Hadrian, and the website provided evidence.
              </p>
            </div>
          </div>

          <div className="mt-8">
            <div id="reflection-memo">
              <DocumentEmbed
                title="Reflection Memo"
                description="Full process reflection"
                pdfUrl="/documents/memo.pdf"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Project Website Embed */}
      <section className="py-16 bg-card/30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            tag="Website Portfolio"
            title="Interactive Portfolio Site"
            subtitle="The required website component of the Career Portfolio."
          />

          <div className="relative w-full h-[500px] rounded-xl overflow-hidden border border-border group cursor-pointer shadow-2xl">
            <img
              src="/images/ros-portfolio-preview.png"
              alt="Project Website Preview"
              className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors flex flex-col items-center justify-center p-6 text-center backdrop-blur-[2px]">
              <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                <div className="w-16 h-16 mx-auto bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center text-white mb-6 shadow-xl border border-white/20">
                  <Globe className="w-8 h-8" />
                </div>
                <h3 className="text-3xl font-bold text-white mb-3 tracking-tight">Interactive Project Website</h3>
                <p className="text-white/80 mb-8 max-w-md mx-auto text-lg">
                  Click to explore the full ROS & Robotics portfolio hosted on Google Sites.
                </p>
                <a
                  href="https://sites.google.com/view/andrewlengportfolio/ros"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-white text-black rounded-full font-bold hover:bg-white/90 transition-all shadow-lg hover:shadow-white/25 hover:scale-105"
                >
                  Open Website <ExternalLink className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>

          <p className="text-sm text-muted-foreground mt-6 text-center">
            Note: Google Sites does not support direct embedding. Click above to view the full site.
          </p>

        </div>
      </section>
    </PageLayout>
  );
};

export default JobPortfolio;
