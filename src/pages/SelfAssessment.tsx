import { Link } from "react-router-dom";
import { PageLayout } from "@/components/PageLayout";
import { SectionHeader } from "@/components/SectionHeader";
import { Target, RefreshCw, Layers, Layout, CheckCircle, Quote } from "lucide-react";

const SelfAssessment = () => {
  return (
    <PageLayout>
      {/* Hero */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 grid-pattern opacity-30" />
        <div className="absolute top-1/3 right-1/4 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="animate-fade-in">
            <span className="inline-block text-xs font-mono text-primary bg-primary/10 px-3 py-1 rounded-full mb-4">
              Final Analysis
            </span>
          </div>

          <h1 className="text-4xl md:text-5xl font-mono font-bold text-foreground mb-6 animate-slide-up opacity-0 animation-delay-100">
            Final Portfolio & Analysis
          </h1>

          <div className="prose-content max-w-3xl animate-slide-up opacity-0 animation-delay-200">
            <p>
              The Final Portfolio & Analysis serves as the culminating project for LMC 3403, requiring a critical self-assessment of my development as a technical communicator. This analysis constructs a rhetorical argument for my final grade, supported by WOVEN (Written, Oral, Visual, Electronic, Nonverbal) evidence from my work this semester. By reflecting on my progress across the course outcomes—Rhetoric, Process, Modes & Media, and Design—I demonstrate how I have met my personal goals from my initial Letter to the Instructor. This portfolio not only showcases my major projects but also illustrates the rationale behind my communication choices, proving my readiness to apply these skills in professional contexts.
            </p>
          </div>
        </div>
      </section>

      {/* Assignment Goals */}
      <section className="py-12 bg-card/50 border-y border-border/50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="font-mono font-semibold text-foreground mb-6 flex items-center gap-2">
            <Target className="w-5 h-5 text-primary" />
            Assignment Goals
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-bold text-sm text-foreground mb-1">Rhetoric</h4>
              <p className="text-sm text-muted-foreground">Construct a rhetorical argument for development using WOVEN evidence.</p>
            </div>
            <div>
              <h4 className="font-bold text-sm text-foreground mb-1">Process</h4>
              <p className="text-sm text-muted-foreground">Reflect on the communication process and revise materials to showcase design skills.</p>
            </div>
            <div>
              <h4 className="font-bold text-sm text-foreground mb-1">Modes & Media</h4>
              <p className="text-sm text-muted-foreground">Synthesize WOVEN modes and utilize multimedia approaches in a portfolio website.</p>
            </div>
            <div>
              <h4 className="font-bold text-sm text-foreground mb-1">Design</h4>
              <p className="text-sm text-muted-foreground">Present work in a visually engaging, accessible way with professional document design.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">

          {/* Rhetoric Section */}
          <div className="glass-card p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                <Target className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-2xl font-mono font-bold text-foreground">Rhetoric</h2>
                <p className="text-sm text-muted-foreground">Audience & Purpose</p>
              </div>
            </div>

            <div className="prose-content space-y-4">
              <p>
                <strong>Evidence:</strong> <Link to="/job-portfolio#cover-letter" className="text-primary hover:underline">MP1 Cover Letter</Link> & Letter to the Instructor.
              </p>

              <p>
                My initial <strong>Letter to the Instructor</strong> set a goal to unify my fragmented experiences. In MP1, I tailored my narrative for Hadrian, a company valuing both speed and precision.
              </p>

              <p>
                Instead of listing generic skills, I used the specific language of "low-latency optimization" to bridge high-frequency trading and robotics. This rhetorical choice turned a potential disconnect into a unique value proposition, directly addressing the audience's need for specialized engineering talent.
              </p>
            </div>
          </div>

          {/* Process Section */}
          <div className="glass-card p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                <RefreshCw className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-2xl font-mono font-bold text-foreground">Process</h2>
                <p className="text-sm text-muted-foreground">Revision & Iteration</p>
              </div>
            </div>

            <div className="prose-content space-y-4">
              <p>
                <strong>Evidence:</strong> <Link to="/job-portfolio#reflection-memo" className="text-primary hover:underline">MP1 Reflection Memo</Link>.
              </p>

              <p>
                My revision process focused on distinguishing document purposes. Early drafts of my cover letter merely repeated my resume.
              </p>

              <p>
                I revised the cover letter to tell a story—the "why"—while leaving the resume to handle the "what." The Reflection Memo documents this shift, showing how I moved from redundancy to complementary documents that reinforce each other without repetition.
              </p>
            </div>
          </div>

          {/* Modes & Media Section */}
          <div className="glass-card p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                <Layers className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-2xl font-mono font-bold text-foreground">Modes & Media</h2>
                <p className="text-sm text-muted-foreground">Visuals & Format</p>
              </div>
            </div>

            <div className="prose-content space-y-4">
              <p>
                <strong>Evidence:</strong> <Link to="/crisis-poster#poster" className="text-primary hover:underline">MP2 Crisis Poster</Link> & <Link to="/community-toolkit#video-tutorial" className="text-primary hover:underline">MP3 Video Tutorial</Link>.
              </p>

              <p>
                I synthesized visual and electronic modes to enhance understanding. In MP2, I used color-coded bar charts to visually represent the severity of runway incursions, making the data instantly scannable compared to a text table.
              </p>

              <p>
                For MP3, I embedded a video tutorial directly alongside the text guide. This multimedia approach accommodates different learning styles, allowing users to watch the process (visual/oral) while following the written steps (textual).
              </p>
            </div>
          </div>

          {/* Design Section */}
          <div className="glass-card p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                <Layout className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-2xl font-mono font-bold text-foreground">Design</h2>
                <p className="text-sm text-muted-foreground">Layout & Accessibility</p>
              </div>
            </div>

            <div className="prose-content space-y-4">
              <p>
                <strong>Evidence:</strong> <Link to="/job-portfolio#resume" className="text-primary hover:underline">Resume Layout</Link> & <Link to="/" className="text-primary hover:underline">Portfolio UI</Link>.
              </p>

              <p>
                I prioritized accessibility and hierarchy. On my resume, I used consistent whitespace and bold typography to guide the reader's eye to key achievements.
              </p>

              <p>
                For this portfolio website, I implemented a responsive "glassmorphism" aesthetic with high-contrast text and clear navigation headers. This ensures the content is not only visually engaging but also accessible across devices, meeting professional web standards.
              </p>
            </div>
          </div>

          {/* Conclusion */}
          <div className="glass-card p-8 border-primary/30 bg-primary/5">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center text-primary">
                <CheckCircle className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-2xl font-mono font-bold text-foreground">Conclusion & Grade Request</h2>
                <p className="text-sm text-muted-foreground">Final Assessment</p>
              </div>
            </div>

            <div className="prose-content space-y-4">
              <p>
                I have:
              </p>

              <ul className="list-disc list-inside space-y-2 ml-4">

                <li>Attended class and participated</li>
                <li>Completed all 3 major projects</li>
                <li>Developed a professional identity</li>
              </ul>

              <div className="mt-6 p-4 bg-primary/10 border border-primary/30 rounded-lg">
                <p className="text-foreground font-medium text-center">
                  I believe I met the requirements for an <span className="text-primary font-bold text-xl">A</span>.
                </p>
              </div>
            </div>
          </div>

        </div>
      </section>
    </PageLayout >
  );
};

export default SelfAssessment;

