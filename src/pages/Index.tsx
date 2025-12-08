import { PageLayout } from "@/components/PageLayout";
import { ProjectCard } from "@/components/ProjectCard";
import { SectionHeader } from "@/components/SectionHeader";
import { Briefcase, AlertTriangle, Users, ArrowRight, Github, Linkedin, Mail, BookOpen, Pen } from "lucide-react";
import { Link } from "react-router-dom";

const Index = () => {
  return (
    <PageLayout>
      {/* Hero Section */}
      <section className="relative min-h-[85vh] flex items-center overflow-hidden">
        {/* Subtle background */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-card/20 to-transparent" />

        {/* Soft ambient orbs */}
        <div className="absolute top-1/4 right-1/3 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/3 left-1/4 w-80 h-80 bg-accent/5 rounded-full blur-3xl" />

        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="max-w-3xl">
            {/* Status Tag */}
            <div className="animate-fade-in opacity-0">
              <span className="inline-flex items-center gap-2 text-sm text-muted-foreground bg-card/50 px-4 py-2 rounded-full border border-border/40 backdrop-blur-sm">
                <BookOpen className="w-3.5 h-3.5 text-primary" />
                Technical Communication Portfolio
              </span>
            </div>

            {/* Main Heading */}
            <h1 className="mt-8 text-5xl sm:text-6xl md:text-7xl font-medium tracking-tight animate-slide-up opacity-0 animation-delay-100">
              Andrew Leng
            </h1>

            {/* Subtitle with more narrative focus */}
            <p className="mt-6 text-xl text-muted-foreground animate-slide-up opacity-0 animation-delay-200">
              LMC 3403 Technical Communication Portfolio
            </p>

            <div className="mt-8 text-base text-muted-foreground animate-slide-up opacity-0 animation-delay-300">
              <p>
                This portfolio shows my work in technical communication: professional documents, data visualization, and instructional design.
              </p>
            </div>

            {/* CTAs */}
            <div className="mt-10 flex flex-wrap gap-4 animate-slide-up opacity-0 animation-delay-400">
              <Link
                to="/job-portfolio"
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-primary text-primary-foreground font-medium rounded-xl hover:bg-primary/90 transition-all shadow-lg hover:shadow-xl hover:scale-[1.02]"
              >
                Explore Projects
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="mailto:aleng6@gatech.edu"
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-card/60 text-foreground font-medium rounded-xl hover:bg-card transition-all border border-border/60 hover:border-border backdrop-blur-sm"
              >
                <Mail className="w-4 h-4" />
                Get in Touch
              </a>
            </div>

            {/* Social Links */}
            <div className="mt-8 flex items-center gap-5 animate-fade-in opacity-0 animation-delay-500">
              <a
                href="mailto:aleng6@gatech.edu"
                className="text-muted-foreground/70 hover:text-primary transition-all"
                aria-label="Email"
              >
                <Mail className="w-5 h-5" />
              </a>
              <a
                href="https://github.com/tennisleng"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground/70 hover:text-primary transition-all"
                aria-label="GitHub"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href="https://linkedin.com/in/andrewleng"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground/70 hover:text-primary transition-all"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Decorative divider */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="decorative-line" />
      </div>



      {/* Projects Section */}
      <section className="py-24 bg-card/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            tag="Projects"
            title="Course Work"
            subtitle="Three major projects for LMC 3403."
          />

          <div className="grid md:grid-cols-3 gap-8 mt-12">
            <ProjectCard
              title="Job Application Package"
              description="Resume, cover letter, and reflection for a robotics engineering position."
              icon={<Briefcase className="w-6 h-6" />}
              path="/job-portfolio"
              tag="MP1"
            />
            <ProjectCard
              title="Aviation Safety Crisis Poster"
              description="Data visualization analyzing the 2023 aviation near-miss incidents."
              icon={<AlertTriangle className="w-6 h-6" />}
              path="/crisis-poster"
              tag="MP2"
            />
            <ProjectCard
              title="PACE-ICE Tutorial"
              description="Instructional guide for Georgia Tech students using the SLURM HPC cluster."
              icon={<Users className="w-6 h-6" />}
              path="/community-toolkit"
              tag="MP3"
            />
          </div>
        </div>
      </section>

      {/* Context Section */}
      <section className="py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="glass-card p-10 md:p-12">
            <div className="flex items-start gap-4 mb-6">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
                <Pen className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-2xl font-medium text-foreground mb-2">About This Portfolio</h3>
                <p className="text-muted-foreground text-base">
                  Created for LMC 3403: Technical Communication
                </p>
              </div>
            </div>

            <div className="prose-content">
              <p>
                This portfolio contains three major projects showing my development in technical communication: professional documents, data visualization, and instructional design.
              </p>
            </div>
          </div>
        </div>
      </section>
    </PageLayout>
  );
};

export default Index;
