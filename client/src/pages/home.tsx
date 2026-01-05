import { motion } from "framer-motion";
import { 
  ArrowUpRight, 
  Shield, 
  Terminal, 
  Globe, 
  Mail, 
  Linkedin, 
  Github,
  Download
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import grainBg from "@assets/generated_images/minimalist_grain_texture_background.png";

export default function Home() {
  const experiences = [
    {
      company: "Radware",
      role: "Incident Response Network Engineer",
      period: "2023 — 2025",
      description: "Securing mission-critical infrastructure for enterprise clients. Improved detection accuracy by 30%."
    },
    {
      company: "Pione Data Technologies",
      role: "Infrastructure Security Engineer",
      period: "2022",
      description: "Vulnerability management and posture improvement using Nessus."
    }
  ];

  const projects = [
    {
      title: "Cyber Breach Predictor",
      tech: "Python / Deep Learning",
      desc: "Predictive classification model using CNN/RNN algorithms."
    },
    {
      title: "Advanced WAF",
      tech: "Network Security",
      desc: "Custom engine processing 10k+ req/sec with real-time detection."
    }
  ];

  return (
    <div className="min-h-screen bg-background selection:bg-white selection:text-black">
      {/* Texture Overlay */}
      <div 
        className="fixed inset-0 pointer-events-none opacity-20 z-50 mix-blend-overlay"
        style={{ backgroundImage: `url(${grainBg})` }}
      />

      <header className="py-12 px-6 md:px-12 max-w-5xl mx-auto flex justify-between items-center">
        <div className="font-heading font-bold text-xl tracking-tighter uppercase">HV.</div>
        <nav className="hidden md:flex gap-8 text-xs font-mono uppercase tracking-widest text-muted-foreground">
          <a href="#work" className="hover:text-foreground transition-colors">Work</a>
          <a href="#projects" className="hover:text-foreground transition-colors">Projects</a>
          <a href="mailto:harsha09@umd.edu" className="hover:text-foreground transition-colors">Contact</a>
        </nav>
        <Button variant="outline" className="rounded-full border-border text-xs px-6 uppercase tracking-widest font-mono" asChild>
          <a href="/resume.pdf" target="_blank">Resume</a>
        </Button>
      </header>

      <main className="px-6 md:px-12 max-w-5xl mx-auto">
        {/* Hero */}
        <section className="py-24 md:py-40">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <h1 className="text-5xl md:text-8xl font-heading font-medium tracking-tight leading-[0.9] text-balance mb-8">
              Securing the future <br /> 
              <span className="text-muted-foreground">of digital infrastructure.</span>
            </h1>
            <p className="text-muted-foreground text-lg md:text-xl max-w-xl leading-relaxed mb-12">
              Harsha Vardhan U S — Security Engineer based in Maryland. Specializing in Incident Response and Threat Detection.
            </p>
            <div className="flex gap-4">
              <a href="mailto:harsha09@umd.edu" className="group flex items-center gap-2 font-mono text-xs uppercase tracking-widest border-b border-border pb-1 hover:border-foreground transition-colors">
                Get in touch <ArrowUpRight className="w-3 h-3 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
            </div>
          </motion.div>
        </section>

        {/* Experience */}
        <section id="work" className="py-24 border-t border-border">
          <div className="grid md:grid-cols-4 gap-12">
            <div className="md:col-span-1">
              <h2 className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Selected Work</h2>
            </div>
            <div className="md:col-span-3 space-y-24">
              {experiences.map((exp, i) => (
                <div key={i} className="group">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-2xl md:text-4xl font-heading font-medium">{exp.company}</h3>
                    <span className="font-mono text-xs text-muted-foreground">{exp.period}</span>
                  </div>
                  <p className="text-muted-foreground text-lg mb-2">{exp.role}</p>
                  <p className="text-muted-foreground/60 max-w-lg">{exp.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="py-24 border-t border-border">
          <div className="grid md:grid-cols-4 gap-12">
            <div className="md:col-span-1">
              <h2 className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Projects</h2>
            </div>
            <div className="md:col-span-3 grid md:grid-cols-2 gap-8">
              {projects.map((project, i) => (
                <div key={i} className="p-8 border border-border hover:bg-muted transition-colors group">
                  <h4 className="text-xl font-heading font-medium mb-2">{project.title}</h4>
                  <p className="text-xs font-mono text-muted-foreground uppercase tracking-wider mb-4">{project.tech}</p>
                  <p className="text-muted-foreground text-sm leading-relaxed">{project.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="py-24 px-6 md:px-12 max-w-5xl mx-auto border-t border-border mt-24">
        <div className="flex flex-col md:flex-row justify-between items-start gap-12">
          <div>
            <h2 className="text-3xl font-heading font-medium mb-4">Let's talk.</h2>
            <a href="mailto:harsha09@umd.edu" className="text-xl text-muted-foreground hover:text-foreground transition-colors underline underline-offset-8 decoration-border">harsha09@umd.edu</a>
          </div>
          <div className="flex gap-8 font-mono text-xs uppercase tracking-widest text-muted-foreground">
            <a href="#" className="hover:text-foreground">LinkedIn</a>
            <a href="#" className="hover:text-foreground">GitHub</a>
            <a href="#" className="hover:text-foreground">Twitter</a>
          </div>
        </div>
        <p className="mt-24 text-xs font-mono text-muted-foreground opacity-40 uppercase tracking-[0.2em]">
          © 2026 Harsha Vardhan. All rights reserved.
        </p>
      </footer>
    </div>
  );
}