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
  Network,
  Phone
} from "lucide-react";
import { Button } from "@/components/ui/button";
import grainBg from "@assets/generated_images/minimalist_grain_texture_background.png";
import secPlusLogo from "@assets/WhatsApp_Image_2026-01-05_at_15.40.05_1767645626842.jpeg";

export default function Home() {
  const experiences = [
    {
      company: "Radware",
      role: "Incident Response Network Operations Engineer",
      period: "Oct 2023 — Sep 2025",
      points: [
        "Configured and troubleshot DefensePro to mitigate advanced DDoS and web application attacks, ensuring 99.99% uptime for enterprise clients.",
        "Investigated security events (false positives/negatives) and performed attack/violation analysis, improving detection accuracy by 30%.",
        "Conducted in-depth reviews of HAR files, packet captures, and HTTP headers/requests, identified root causes and resolved performance and web behavior issues.",
        "Analyzed penetration test reports and remediated vulnerabilities (XSS, SQLI, CSRF, IDOR, file upload/inclusion) by deploying custom patterns and policies.",
        "Performed policy reviews and WAF hardening, enabling safe transition of customer apps to block mode with advanced modules (API security, Anti-bot).",
        "Authored and maintained Knowledge Base (KBs), reducing recurring escalations by 40%.",
        "Led customer escalations in Jira, produced rootcause analysis reports using Python, and collaborated with R&D and Customer Success teams.",
        "Trusted to represent Radware onsite with a major client, securing a multi-million-dollar renewal deal.",
        "Received the Rising Star award for outstanding incident resolution, customer escalations, and security engineering across global NOC/IR teams."
      ],
      tags: ["DDoS", "WAF", "Python", "Packet Analysis", "Alteon", "DefensePro"]
    },
    {
      company: "Pione Data Technologies",
      role: "Infrastructure Security Engineer",
      period: "Mar 2022 — Jun 2022",
      points: [
        "Performed vulnerability scans on workstations and servers using Nessus, identified and remediated security flaws, which improved the organization’s security posture.",
        "Secured website domains and generated detailed security reports for technical and non-technical stakeholders."
      ],
      tags: ["Nessus", "Vulnerability Management", "SecOps", "Reporting"]
    },
    {
      company: "Fintags Pvt Ltd",
      role: "Product Engineer Intern",
      period: "May 2020 — Sep 2020",
      points: [
        "Contributed to the core design and development stages of an Energy Efficiency Meter product, enhancing its functionality and user interface.",
        "Collaborated with a cross-functional team to innovate and refine product features, optimizing energy monitoring capabilities for enhanced efficiency and user experience."
      ],
      tags: ["IoT", "Product Design", "UI/UX", "Energy Monitoring"]
    }
  ];

  const certifications = [
    { name: "CompTIA Security+", logo: secPlusLogo },
    { name: "Cisco CCNA", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/08/Cisco_logo_blue_2016.svg/1200px-Cisco_logo_blue_2016.svg.png" },
    { name: "Certified Ethical Hacker (CEH)", logo: "https://upload.wikimedia.org/wikipedia/en/thumb/3/3b/EC-Council_Logo.svg/1200px-EC-Council_Logo.svg.png" },
    { name: "AWS Cloud Practitioner", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/93/Amazon_Web_Services_Logo.svg/1024px-Amazon_Web_Services_Logo.svg.png" },
    { name: "Cysa+", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e0/CompTIA_Security%2B_Logo.svg/512px-CompTIA_Security%2B_Logo.svg.png" },
    { name: "Splunk Core Certified", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c5/Splunk_logo.svg/2560px-Splunk_logo.svg.png" },
    { name: "Ejpt", logo: "https://upload.wikimedia.org/wikipedia/commons/4/4e/Logo_of_eLearnSecurity.png" }
  ];

  const projects = [
    {
      title: "Cyber Breach Predictor",
      tech: "Python • TensorFlow • CNN/RNN",
      desc: "Analyzed large-scale cyber incident datasets to identify patterns and cybersecurity trends. Developed and implemented Convolutional Neural Network (CNN) and Recurrent Neural Network (RNN) algorithms in Python to build a predictive classification model. Utilized machine learning libraries such as TensorFlow and Scikit-learn to train and validate the model's effectiveness in forecasting breach types."
    },
    {
      title: "Advanced WAF",
      tech: "Network Security • Rate Limiting",
      desc: "Engineered custom WAF processing 10,000+ requests/second with real-time threat detection, reducing false positives by 40%. Implemented 15+ signature-based filters detecting SQL injection, XSS, and CSRF attacks with 95% accuracy rate. Deployed rate limiting and IP reputation scoring blocking 500+ malicious IPs, preventing 2,000+ Layer 7 attack attempts."
    },
    {
      title: "CampusRadar",
      tech: "Full Stack • AI Engine",
      desc: "Shipped full-stack platform in 24 hours serving 50,000+ UMD students with map-based incident reporting and UMD SSO authentication. Built AI severity engine analyzing 4+ risk factors (category, keywords, time, location) to auto-route 100+ daily reports to appropriate authorities and Implemented trust scoring and rate limiting preventing 85% of spam reports while maintaining 99% legitimate incident accuracy."
    },
    {
      title: "IoT Weather Forecasting",
      tech: "IoT • Environmental Sensors • IEEE",
      desc: "Designed and developed a low-power, IoT-based weather monitoring system using a network of environmental sensors (e.g., temperature, humidity, pressure). Processed and analyzed real-time environmental data to provide accurate, localized weather forecasts, leading to a published paper with IEEE."
    }
  ];

  const skills = [
    {
      category: "Networking & Security",
      icon: <Shield className="w-6 h-6" />,
      items: ["TCP/IP", "DNS", "DHCP", "Wireshark", "WAF", "CDDOS", "Alteon", "Alcon", "PfSense", "Fortigate", "Fortinet", "Ivanti"],
      color: "border-blue-500/20"
    },
    {
      category: "Tools & Analytics",
      icon: <Terminal className="w-6 h-6" />,
      items: ["Splunk", "Grafana", "Kibana", "Jenkins", "Nessus", "Burp Suite", "Confluence", "Kafka", "Zabbix", "Prometheus"],
      color: "border-purple-500/20"
    },
    {
      category: "Development & Cloud",
      icon: <Code className="w-6 h-6" />,
      items: ["Python", "C", "PHP", "Bash", "Assembly", "JavaScript", "AWS Cloud", "Linux (Ubuntu/Fedora/Arch)"],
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
            <a href="#work" className="hover:text-white transition-colors">Experience</a>
            <a href="#skills" className="hover:text-white transition-colors">Skills</a>
            <a href="#projects" className="hover:text-white transition-colors">Projects</a>
            <a href="#certs" className="hover:text-white transition-colors">Certs</a>
          </nav>
          <Button variant="outline" size="sm" className="rounded-none border-border hover:bg-white hover:text-black transition-all text-[10px] uppercase tracking-widest font-mono" asChild>
            <a href="/resume.pdf" target="_blank">View Resume</a>
          </Button>
        </div>
      </header>

      <main className="px-6 md:px-12 h-full max-w-7xl mx-auto pt-32">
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
                  Currently pursuing M.Eng in Cybersecurity at UMD. Experienced in managing mission-critical NOC/SOC operations and large-scale threat detection.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="rounded-none bg-white text-black hover:invert px-10 h-14 font-mono text-xs uppercase tracking-widest" asChild>
                  <a href="mailto:harshavardhanus.official@gmail.com">Hire Me <ArrowUpRight className="ml-2 w-4 h-4" /></a>
                </Button>
                <div className="flex items-center gap-6 px-4">
                   <a href="https://www.linkedin.com/in/harsha-vardhan-u-s-7547691ab/" target="_blank" rel="noopener noreferrer" className="text-muted-foreground/50 hover:text-white transition-colors"><Linkedin className="w-6 h-6" /></a>
                   <a href="https://github.com/Harsha-Vardhan-cmd" target="_blank" rel="noopener noreferrer" className="text-muted-foreground/50 hover:text-white transition-colors"><Github className="w-6 h-6" /></a>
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
                  <div className="w-12 h-12 flex items-center justify-center grayscale group-hover:grayscale-0 transition-all overflow-hidden bg-white/5 p-1">
                    <img src={cert.logo} alt={cert.name} className="max-w-full max-h-full object-contain" />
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
              <h2 className="sticky top-24 font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">Featured Projects</h2>
            </div>
            <div className="lg:col-span-8 space-y-12 pr-6">
              {projects.map((project, i) => (
                <motion.div 
                  key={i} 
                  {...fadeInUp}
                  className="p-10 border border-white/10 hover:border-white transition-all group bg-background relative"
                >
                  <div className="relative z-10">
                    <div className="flex justify-between items-start mb-4">
                      <h4 className="text-3xl font-heading font-bold">{project.title}</h4>
                      <ArrowUpRight className="w-6 h-6 opacity-20 group-hover:opacity-100 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
                    </div>
                    <p className="text-[10px] font-mono text-emerald-500 uppercase tracking-[0.2em] mb-6">{project.tech}</p>
                    <p className="text-muted-foreground/80 text-base leading-relaxed">{project.desc}</p>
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
        <div className="grid md:grid-cols-2 gap-16 items-start">
          <div className="space-y-8">
            <h2 className="text-5xl md:text-7xl font-heading font-bold tracking-tighter italic">Let's Connect.</h2>
            <p className="text-muted-foreground text-lg max-w-sm">
              Open to <span className="text-white font-medium">Network Security</span>, <span className="text-white font-medium">Security Analyst</span>, <span className="text-white font-medium">Incident Response</span>, and <span className="text-white font-medium">Security Engineering</span> positions.
            </p>
          </div>
          
          <div className="space-y-8 w-full">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-10">
              <a href="mailto:harshavardhanus.official@gmail.com" className="group block min-w-0">
                <p className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground mb-2">Email</p>
                <div className="flex items-center gap-3 group-hover:text-emerald-400 transition-colors">
                  <Mail className="w-5 h-5 shrink-0" />
                  <span className="text-sm font-medium truncate">harshavardhanus.official@gmail.com</span>
                </div>
              </a>
              <div className="group block min-w-0">
                <p className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground mb-2">Phone</p>
                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 shrink-0" />
                  <span className="text-sm font-medium">240 940 5755</span>
                </div>
              </div>
              <a href="https://www.linkedin.com/in/harsha-vardhan-u-s-7547691ab/" target="_blank" rel="noopener noreferrer" className="group block min-w-0">
                <p className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground mb-2">LinkedIn</p>
                <div className="flex items-center gap-3 group-hover:text-emerald-400 transition-colors">
                  <Linkedin className="w-5 h-5 shrink-0" />
                  <span className="text-sm font-medium truncate">/in/harsha-vardhan</span>
                </div>
              </a>
              <a href="https://github.com/Harsha-Vardhan-cmd" target="_blank" rel="noopener noreferrer" className="group block min-w-0">
                <p className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground mb-2">GitHub</p>
                <div className="flex items-center gap-3 group-hover:text-emerald-400 transition-colors">
                  <Github className="w-5 h-5 shrink-0" />
                  <span className="text-sm font-medium truncate">/Harsha-Vardhan-cmd</span>
                </div>
              </a>
            </div>
            
            <div className="pt-12 border-t border-border flex justify-between items-center text-[10px] font-mono uppercase tracking-[0.4em] text-muted-foreground/30">
              <span>© 2026 Harsha Vardhan</span>
              <span>Maryland, USA</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}