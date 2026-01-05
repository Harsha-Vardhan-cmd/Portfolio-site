import { motion } from "framer-motion";
import { 
  ArrowUpRight, 
  Terminal, 
  Mail, 
  Linkedin, 
  Github,
  Code,
  Shield,
  CheckCircle2,
  Globe,
  Lock,
  Network
} from "lucide-react";
import { Button } from "@/components/ui/button";
import grainBg from "@assets/generated_images/minimalist_grain_texture_background.png";

export default function Home() {
  const experiences = [
    {
      company: "Radware",
      role: "Incident Response Network Operations Engineer",
      period: "Oct 2023 — Sep 2025",
      points: [
        "Configured DefensePro to mitigate advanced DDoS, ensuring 99.99% uptime.",
        "Improved detection accuracy by 30% through deep attack/violation analysis.",
        "Resolved vulnerabilities (XSS, SQLI, CSRF) by deploying custom WAF patterns.",
        "Trusted onsite for a major client, securing a multi-million-dollar renewal deal."
      ],
      tags: ["DDoS", "WAF", "Python", "Packet Analysis", "Alteon"]
    },
    {
      company: "Pione Data Technologies",
      role: "Infrastructure Security Engineer",
      period: "Mar 2022 — Jun 2022",
      points: [
        "Performed vulnerability scans using Nessus, improving security posture.",
        "Secured website domains and generated detailed stakeholder security reports."
      ],
      tags: ["Nessus", "Vulnerability Management", "SecOps"]
    },
    {
      company: "Fintags Pvt Ltd",
      role: "Product Engineer Intern",
      period: "May 2020 — Sep 2020",
      points: [
        "Developed core design for an Energy Efficiency Meter product.",
        "Optimized energy monitoring capabilities for enhanced user experience."
      ],
      tags: ["IoT", "Product Design", "UI/UX"]
    }
  ];

  const certifications = [
    { name: "CompTIA Security+", icon: <Shield className="w-5 h-5 text-[#FF6600]" /> },
    { name: "Cisco CCNA", icon: <Network className="w-5 h-5 text-[#00BCEB]" /> },
    { name: "Certified Ethical Hacker (CEH)", icon: <Lock className="w-5 h-5 text-[#A2D33C]" /> },
    { name: "AWS Cloud Practitioner", icon: <Globe className="w-5 h-5 text-[#FF9900]" /> },
    { name: "Cysa+", icon: <Shield className="w-5 h-5 text-[#FF6600]" /> },
    { name: "Splunk Core Certified", icon: <Terminal className="w-5 h-5 text-[#ED1C24]" /> },
    { name: "Ejpt", icon: <Lock className="w-5 h-5 text-[#000000]" /> }
  ];

  const projects = [
    {
      title: "Cyber Breach Predictor",
      tech: "Python • TensorFlow • CNN/RNN",
      desc: "Developed a predictive classification model using Deep Learning to analyze large-scale cyber incident datasets."
    },
    {
      title: "Advanced WAF",
      tech: "Network Security • Rate Limiting",
      desc: "Engineered custom WAF processing 10,000+ requests/second with 95% accuracy in threat detection."
    },
    {
      title: "CampusRadar",
      tech: "Full Stack • AI Engine",
      desc: "Safety reporting platform for 50,000+ UMD students with AI-driven severity routing."
    }
  ];

  const skills = [
    {
      category: "Networking & Security",
      icon: <Shield className="w-6 h-6" />,
      items: ["TCP/IP", "DNS", "Wireshark", "WAF", "PfSense", "Fortigate", "DDoS Mitigation"],
      color: "border-blue-500/20"
    },
    {
      category: "Tools & Analytics",
      icon: <Terminal className="w-6 h-6" />,
      items: ["Splunk", "Grafana", "Kibana", "Jenkins", "Nessus", "Burp Suite", "Zabbix"],
      color: "border-purple-500/20"
    },
    {
      category: "Development & Cloud",
      icon: <Code className="w-6 h-6" />,
      items: ["Python", "C", "Bash", "JavaScript", "AWS", "Linux (Ubuntu/Arch)", "Kafka"],
      color: "border-emerald-500/20"
    }
  ];

  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] }
  };

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-white selection:text-black font-sans">
      <div 
        className="fixed inset-0 pointer-events-none opacity-20 z-50 mix-blend-overlay"
        style={{ backgroundImage: `url(${grainBg})` }}
      />

      <header className="fixed top-0 left-0 right-0 z-40 bg-background/80 backdrop-blur-md border-b border-border/50">
        <div className="px-6 md:px-12 h-16 max-w-7xl mx-auto flex justify-between items-center">
          <div className="font-heading font-bold text-xl tracking-tighter uppercase">HV.</div>
          <nav className="hidden md:flex gap-8 text-[10px] font-mono uppercase tracking-[0.2em] text-muted-foreground">
            <a href="#work" className="hover:text-foreground transition-colors">Experience</a>
            <a href="#skills" className="hover:text-foreground transition-colors">Skills</a>
            <a href="#projects" className="hover:text-foreground transition-colors">Projects</a>
            <a href="#certs" className="hover:text-foreground transition-colors">Certs</a>
          </nav>
          <Button variant="outline" size="sm" className="rounded-none border-border hover:bg-white hover:text-black transition-all text-[10px] uppercase tracking-widest font-mono" asChild>
            <a href="/resume.pdf" target="_blank">View Resume</a>
          </Button>
        </div>
      </header>

      <main className="px-6 md:px-12 max-w-7xl mx-auto pt-32">
        <section className="py-24 md:py-32">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="flex items-center gap-3 mb-8">
              <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
              <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-emerald-500 font-bold">
                Actively seeking new opportunities
              </span>
            </div>
            
            <h1 className="text-6xl md:text-[10rem] font-heading font-bold tracking-tighter leading-[0.8] mb-12">
              HARSHA <br /> VARDHAN
            </h1>
            
            <div className="grid md:grid-cols-2 gap-12 items-end">
              <div className="space-y-6">
                <p className="text-muted-foreground text-2xl md:text-3xl leading-[1.1] text-balance font-medium text-white">
                  Security & Network Engineer specializing in Incident Response and threat mitigation.
                </p>
                <p className="text-muted-foreground text-lg leading-relaxed max-w-lg">
                  Currently pursuing M.Eng in Cybersecurity at UMD. Looking for roles in SOC Engineering, Network Security, and Infrastructure Defense.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="rounded-none bg-white text-black hover:invert px-10 h-14 font-mono text-xs uppercase tracking-widest" asChild>
                  <a href="mailto:harsha09@umd.edu">Hire Me <ArrowUpRight className="ml-2 w-4 h-4" /></a>
                </Button>
                <div className="flex items-center gap-6 px-4">
                   <a href="#" className="text-muted-foreground/50 hover:text-white transition-colors"><Linkedin className="w-6 h-6" /></a>
                   <a href="#" className="text-muted-foreground/50 hover:text-white transition-colors"><Github className="w-6 h-6" /></a>
                </div>
              </div>
            </div>
          </motion.div>
        </section>

        <section id="skills" className="py-32 border-t border-border">
          <div className="grid lg:grid-cols-12 gap-12">
            <div className="lg:col-span-12 mb-12">
              <h2 className="font-mono text-[10px] uppercase tracking-[0.4em] text-muted-foreground mb-4">Core Competencies</h2>
              <p className="text-4xl md:text-6xl font-heading font-bold">Technical Arsenal.</p>
            </div>
            <div className="lg:col-span-12 grid md:grid-cols-3 gap-6">
              {skills.map((skillGroup, i) => (
                <motion.div 
                  key={i}
                  {...fadeInUp}
                  className={`p-10 border ${skillGroup.color} bg-white/[0.02] backdrop-blur-sm group hover:bg-white/[0.04] transition-all`}
                >
                  <div className="mb-8 p-3 w-fit bg-white/5 rounded-full text-white">
                    {skillGroup.icon}
                  </div>
                  <h3 className="text-2xl font-heading font-bold mb-6">{skillGroup.category}</h3>
                  <div className="flex flex-wrap gap-2">
                    {skillGroup.items.map(skill => (
                      <span key={skill} className="px-3 py-1.5 border border-white/10 text-[10px] font-mono uppercase tracking-wider text-muted-foreground group-hover:text-white transition-colors">
                        {skill}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section id="work" className="py-24 border-t border-border">
          <div className="grid lg:grid-cols-12 gap-12">
            <div className="lg:col-span-4">
              <h2 className="sticky top-24 font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">Professional History</h2>
            </div>
            <div className="lg:col-span-8 space-y-20">
              {experiences.map((exp, i) => (
                <motion.div key={i} {...fadeInUp} className="group border-b border-border pb-12 last:border-0">
                  <div className="flex flex-col md:flex-row justify-between items-start gap-4 mb-8">
                    <div>
                      <h3 className="text-3xl font-heading font-bold mb-1 group-hover:text-emerald-400 transition-colors">{exp.company}</h3>
                      <p className="text-lg text-muted-foreground font-medium">{exp.role}</p>
                    </div>
                    <span className="font-mono text-xs text-muted-foreground tabular-nums">{exp.period}</span>
                  </div>
                  <ul className="space-y-4 mb-8">
                    {exp.points.map((point, idx) => (
                      <li key={idx} className="text-muted-foreground/80 leading-relaxed flex gap-3 text-sm">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 mt-1 shrink-0" />
                        {point}
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap gap-2">
                    {exp.tags.map(tag => (
                      <span key={tag} className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground/40 bg-white/5 px-2 py-1">
                        {tag}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section id="certs" className="py-32 border-t border-border">
          <div className="grid lg:grid-cols-12 gap-12">
            <div className="lg:col-span-4">
              <h2 className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">Accreditation</h2>
            </div>
            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {certifications.map((cert, i) => (
                <motion.div 
                  key={i} 
                  {...fadeInUp}
                  className="flex items-center gap-5 p-6 border border-white/5 hover:border-white/20 hover:bg-white/5 transition-all group"
                >
                  <div className="grayscale group-hover:grayscale-0 transition-all scale-125">
                    {cert.icon}
                  </div>
                  <span className="text-xs font-mono uppercase tracking-widest text-muted-foreground group-hover:text-white transition-colors">{cert.name}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section id="projects" className="py-24 border-t border-border bg-white/[0.01]">
          <div className="grid lg:grid-cols-12 gap-12">
            <div className="lg:col-span-4 px-6">
              <h2 className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">Featured Projects</h2>
            </div>
            <div className="lg:col-span-8 grid md:grid-cols-2 gap-6 pr-6">
              {projects.map((project, i) => (
                <motion.div 
                  key={i} 
                  {...fadeInUp}
                  className="p-10 border border-white/10 hover:border-white transition-all group bg-background"
                >
                  <div className="relative z-10">
                    <h4 className="text-2xl font-heading font-bold mb-4">{project.title}</h4>
                    <p className="text-[10px] font-mono text-muted-foreground uppercase tracking-[0.2em] mb-6">{project.tech}</p>
                    <p className="text-muted-foreground/70 text-sm leading-relaxed mb-8">{project.desc}</p>
                    <ArrowUpRight className="w-5 h-5 absolute top-0 right-0 opacity-20 group-hover:opacity-100 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-24 border-t border-border">
           <div className="grid lg:grid-cols-12 gap-12">
             <div className="lg:col-span-4">
               <h2 className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">Academic</h2>
             </div>
             <div className="lg:col-span-8 space-y-12">
                <div className="group">
                   <h4 className="text-2xl font-heading font-bold group-hover:text-emerald-400 transition-colors">M.Eng Cybersecurity</h4>
                   <p className="text-muted-foreground">University of Maryland College Park • 2025—Present</p>
                </div>
                <div className="group">
                   <h4 className="text-2xl font-heading font-bold group-hover:text-emerald-400 transition-colors">B.Eng Computer Science</h4>
                   <p className="text-muted-foreground">Sri Sairam Engineering College • 2019—2023</p>
                   <p className="text-xs font-mono mt-2 text-muted-foreground/50 uppercase tracking-widest">GPA: 3.7 / 4.0</p>
                </div>
             </div>
           </div>
        </section>
      </main>

      <footer className="py-32 px-6 md:px-12 max-w-7xl mx-auto border-t border-border mt-24">
        <div className="flex flex-col md:flex-row justify-between items-end gap-12">
          <div className="max-w-xl">
            <h2 className="text-6xl md:text-8xl font-heading font-bold tracking-tighter mb-8 italic">Let's work.</h2>
            <a href="mailto:harsha09@umd.edu" className="text-2xl md:text-3xl text-muted-foreground hover:text-emerald-400 transition-all underline underline-offset-[12px] decoration-border hover:decoration-emerald-400">harsha09@umd.edu</a>
          </div>
          <div className="font-mono text-[10px] uppercase tracking-[0.4em] text-muted-foreground/30">
            © 2026 Harsha Vardhan
          </div>
        </div>
      </footer>
    </div>
  );
}