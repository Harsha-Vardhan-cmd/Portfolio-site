import { motion } from "framer-motion";
import { 
  Github, 
  Linkedin, 
  Mail, 
  FileText, 
  Terminal, 
  Server, 
  Shield, 
  Cpu, 
  Code,
  ExternalLink,
  ChevronRight,
  Download
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import heroBg from "@assets/generated_images/abstract_dark_tech_grid_background.png";

export default function Home() {
  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5 }
  };

  const stagger = {
    animate: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-primary/20">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 glass border-b border-white/5">
        <div className="container mx-auto px-6 h-16 flex items-center justify-between">
          <div className="text-xl font-heading font-bold tracking-tighter flex items-center gap-2">
            <Terminal className="w-5 h-5 text-primary" />
            <span>HARSHA<span className="text-muted-foreground">.DEV</span></span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
            <a href="#about" className="hover:text-primary transition-colors">About</a>
            <a href="#experience" className="hover:text-primary transition-colors">Experience</a>
            <a href="#projects" className="hover:text-primary transition-colors">Projects</a>
            <a href="#skills" className="hover:text-primary transition-colors">Skills</a>
          </div>
          <Button variant="outline" size="sm" className="hidden md:flex gap-2 border-primary/20 hover:bg-primary/10 hover:text-primary" asChild>
            <a href="/resume.pdf" target="_blank">
              <Download className="w-4 h-4" /> Resume
            </a>
          </Button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center pt-16 overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src={heroBg} 
            alt="Background" 
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-linear-to-b from-background/80 via-background/50 to-background" />
        </div>

        <div className="container relative z-10 px-6">
          <motion.div 
            initial="initial"
            animate="animate"
            variants={stagger}
            className="max-w-4xl"
          >
            <motion.div variants={fadeInUp} className="flex items-center gap-3 mb-6">
              <Badge variant="outline" className="px-4 py-1 text-xs border-primary/50 text-primary bg-primary/10 font-mono tracking-widest uppercase">
                Available for hire
              </Badge>
            </motion.div>
            
            <motion.h1 variants={fadeInUp} className="text-5xl md:text-8xl font-heading font-bold tracking-tight mb-6 leading-[1.1]">
              Securing the <br />
              <span className="text-transparent bg-clip-text bg-linear-to-r from-primary via-purple-400 to-accent animate-pulse">
                Digital Infrastructure
              </span>
            </motion.h1>
            
            <motion.p variants={fadeInUp} className="text-lg md:text-xl text-muted-foreground max-w-2xl mb-10 leading-relaxed">
              I'm <span className="text-foreground font-semibold">Harsha Vardhan U S</span>, a Security & Network Engineer transforming complex network challenges into robust, secure architectures. Specializing in Incident Response, Threat Detection, and Cloud Security.
            </motion.p>
            
            <motion.div variants={fadeInUp} className="flex flex-wrap gap-4">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-white border-0 shadow-lg shadow-primary/25">
                View Projects
              </Button>
              <Button size="lg" variant="outline" className="border-white/10 hover:bg-white/5 backdrop-blur-xs">
                Contact Me
              </Button>
            </motion.div>

            <motion.div variants={fadeInUp} className="mt-20 flex items-center gap-8 text-muted-foreground/50">
              <div className="flex items-center gap-2">
                <Shield className="w-5 h-5" />
                <span className="text-xs font-mono uppercase tracking-wider">Cyber Security</span>
              </div>
              <div className="w-px h-4 bg-border" />
              <div className="flex items-center gap-2">
                <Server className="w-5 h-5" />
                <span className="text-xs font-mono uppercase tracking-wider">Network Eng</span>
              </div>
              <div className="w-px h-4 bg-border" />
              <div className="flex items-center gap-2">
                <Code className="w-5 h-5" />
                <span className="text-xs font-mono uppercase tracking-wider">DevOps</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-24 bg-background/50 relative">
        <div className="container px-6 mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6"
          >
            <div>
              <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">Professional Experience</h2>
              <p className="text-muted-foreground max-w-md">
                A timeline of my journey in safeguarding enterprise networks and mitigating threats.
              </p>
            </div>
            <Button variant="ghost" className="text-primary hover:text-primary/80 group">
              Download Full Resume <ChevronRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
          </motion.div>

          <div className="grid gap-8 relative">
            {/* Vertical Line */}
            <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-linear-to-b from-transparent via-border to-transparent hidden md:block" />

            {/* Job 1 */}
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="grid md:grid-cols-2 gap-8 md:gap-16 items-start"
            >
              <div className="md:text-right">
                <h3 className="text-xl font-bold text-foreground">Incident Response Network Engineer</h3>
                <p className="text-primary font-mono text-sm mb-2">Radware | Oct 2023 - Sep 2025</p>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Led IR teams, ensuring 99.99% uptime for enterprise clients. Improved detection accuracy by 30% through advanced analysis of security events. Authored KBs reducing escalations by 40%.
                </p>
              </div>
              <div className="relative pl-8 md:pl-0">
                <div className="absolute left-0 md:-left-[5px] top-2 w-2.5 h-2.5 rounded-full bg-primary ring-4 ring-background" />
                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary" className="text-xs">DDoS Mitigation</Badge>
                  <Badge variant="secondary" className="text-xs">WAF Tuning</Badge>
                  <Badge variant="secondary" className="text-xs">Python</Badge>
                  <Badge variant="secondary" className="text-xs">Packet Analysis</Badge>
                </div>
              </div>
            </motion.div>

            {/* Job 2 */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="grid md:grid-cols-2 gap-8 md:gap-16 items-start"
            >
              <div className="order-2 md:order-1 relative pl-8 md:pl-0 md:text-right">
                 <div className="absolute left-0 md:hidden top-2 w-2.5 h-2.5 rounded-full bg-muted-foreground ring-4 ring-background" />
                 <div className="hidden md:block absolute -right-[5px] top-2 w-2.5 h-2.5 rounded-full bg-muted-foreground ring-4 ring-background" />
                 <div className="flex flex-wrap gap-2 md:justify-end">
                  <Badge variant="secondary" className="text-xs">Nessus</Badge>
                  <Badge variant="secondary" className="text-xs">Vulnerability Mgmt</Badge>
                  <Badge variant="secondary" className="text-xs">Reporting</Badge>
                </div>
              </div>
              <div className="order-1 md:order-2">
                <h3 className="text-xl font-bold text-foreground">Infrastructure Security Engineer</h3>
                <p className="text-primary font-mono text-sm mb-2">Pione Data Technologies | Mar 2022 - Jun 2022</p>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Conducted vulnerability scans, secured website domains, and generated detailed security reports for stakeholders. Remediated critical flaws to improve organizational security posture.
                </p>
              </div>
            </motion.div>

             {/* Job 3 */}
             <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="grid md:grid-cols-2 gap-8 md:gap-16 items-start"
            >
              <div className="md:text-right">
                <h3 className="text-xl font-bold text-foreground">Product Engineer Intern</h3>
                <p className="text-primary font-mono text-sm mb-2">Fintags Pvt Ltd | May 2020 - Sep 2020</p>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Contributed to core design of Energy Efficiency Meter. Collaborated with cross-functional teams to optimize energy monitoring capabilities.
                </p>
              </div>
              <div className="relative pl-8 md:pl-0">
                <div className="absolute left-0 md:-left-[5px] top-2 w-2.5 h-2.5 rounded-full bg-muted-foreground ring-4 ring-background" />
                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary" className="text-xs">IoT</Badge>
                  <Badge variant="secondary" className="text-xs">Product Design</Badge>
                  <Badge variant="secondary" className="text-xs">UI/UX</Badge>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section id="projects" className="py-24 container px-6 mx-auto">
        <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16"
          >
          <h2 className="text-3xl md:text-4xl font-heading font-bold mb-6">Featured Projects</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            
            {/* Project 1 */}
            <Card className="bg-card/50 backdrop-blur-sm border-white/5 hover:border-primary/50 transition-colors group overflow-hidden">
              <CardHeader>
                <div className="flex justify-between items-start mb-2">
                  <Cpu className="w-8 h-8 text-primary mb-2" />
                  <ExternalLink className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <CardTitle className="leading-snug">Cyber Breach Predictor</CardTitle>
                <CardDescription className="font-mono text-xs">Python • TensorFlow • CNN/RNN</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  Developed a predictive classification model using Deep Learning to analyze large-scale cyber incident datasets and identify attack patterns.
                </p>
              </CardContent>
            </Card>

            {/* Project 2 */}
            <Card className="bg-card/50 backdrop-blur-sm border-white/5 hover:border-primary/50 transition-colors group overflow-hidden">
              <CardHeader>
                <div className="flex justify-between items-start mb-2">
                  <Shield className="w-8 h-8 text-accent mb-2" />
                  <ExternalLink className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <CardTitle className="leading-snug">Advanced Custom WAF</CardTitle>
                <CardDescription className="font-mono text-xs">Network Security • Rate Limiting</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  Engineered a WAF processing 10k+ req/sec with real-time threat detection. Implemented signature filters for SQLi, XSS, and CSRF with 95% accuracy.
                </p>
              </CardContent>
            </Card>

            {/* Project 3 */}
            <Card className="bg-card/50 backdrop-blur-sm border-white/5 hover:border-primary/50 transition-colors group overflow-hidden">
              <CardHeader>
                <div className="flex justify-between items-start mb-2">
                  <Server className="w-8 h-8 text-blue-400 mb-2" />
                  <ExternalLink className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <CardTitle className="leading-snug">CampusRadar Platform</CardTitle>
                <CardDescription className="font-mono text-xs">Full Stack • AI Engine • Map-based</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  Shipped a safety platform for 50k+ students in 24 hours. Built an AI severity engine to auto-route incidents and prevent spam reports.
                </p>
              </CardContent>
            </Card>

             {/* Project 4 */}
             <Card className="bg-card/50 backdrop-blur-sm border-white/5 hover:border-primary/50 transition-colors group overflow-hidden">
              <CardHeader>
                <div className="flex justify-between items-start mb-2">
                  <Code className="w-8 h-8 text-purple-400 mb-2" />
                  <ExternalLink className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <CardTitle className="leading-snug">IoT Weather Forecasting</CardTitle>
                <CardDescription className="font-mono text-xs">IoT • Sensors • IEEE Paper</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  Designed a low-power weather monitoring system. Analyzed real-time data for localized forecasts, leading to a published IEEE paper.
                </p>
              </CardContent>
            </Card>

          </div>
        </motion.div>
      </section>

      {/* Skills Section (Bento Grid Style) */}
      <section id="skills" className="py-24 bg-secondary/20 border-y border-white/5">
        <div className="container px-6 mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="md:col-span-1">
              <h2 className="text-3xl font-heading font-bold mb-4">Technical <br/>Arsenal</h2>
              <p className="text-muted-foreground text-sm">
                A comprehensive toolkit built over years of hands-on engineering and research.
              </p>
            </div>

            {/* Networking & Security */}
            <Card className="md:col-span-2 bg-background border-border/50">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Shield className="w-5 h-5 text-primary" /> Networking & Security
                </CardTitle>
              </CardHeader>
              <CardContent className="flex flex-wrap gap-2">
                {["TCP/IP", "DNS", "DHCP", "Wireshark", "WAF", "DDoS Mitigation", "Splunk", "Burp Suite", "Nessus", "PfSense", "Fortigate"].map((skill) => (
                  <Badge key={skill} variant="secondary" className="bg-secondary/50 hover:bg-primary/20 hover:text-primary transition-colors cursor-default">
                    {skill}
                  </Badge>
                ))}
              </CardContent>
            </Card>

            {/* Languages */}
            <Card className="md:col-span-1 bg-background border-border/50">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Code className="w-5 h-5 text-accent" /> Languages
                </CardTitle>
              </CardHeader>
              <CardContent className="flex flex-wrap gap-2">
                 {["Python", "C", "PHP", "Bash", "JavaScript", "Assembly"].map((skill) => (
                  <Badge key={skill} variant="outline" className="border-border hover:border-accent hover:text-accent transition-colors cursor-default">
                    {skill}
                  </Badge>
                ))}
              </CardContent>
            </Card>

            {/* Tools & Cloud */}
            <Card className="md:col-span-3 md:col-start-2 bg-background border-border/50">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Server className="w-5 h-5 text-purple-400" /> Tools, Cloud & OS
                </CardTitle>
              </CardHeader>
              <CardContent className="flex flex-wrap gap-2">
                 {["AWS Cloud", "Linux (Ubuntu/Fedora/Arch)", "Grafana", "Kibana", "Jenkins", "Kafka", "Zabbix", "Prometheus", "Docker", "Git"].map((skill) => (
                  <Badge key={skill} variant="secondary" className="bg-secondary/50 hover:bg-purple-500/20 hover:text-purple-400 transition-colors cursor-default">
                    {skill}
                  </Badge>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Education & Contact Footer */}
      <footer className="py-24 container px-6 mx-auto">
        <div className="grid md:grid-cols-2 gap-16">
          <div>
             <h2 className="text-2xl font-heading font-bold mb-8 flex items-center gap-3">
                <span className="w-8 h-px bg-primary"></span> Education
             </h2>
             <div className="space-y-8">
                <div>
                  <h3 className="font-bold text-lg">Master of Engineering, Cybersecurity</h3>
                  <p className="text-muted-foreground">University of Maryland College Park, MD</p>
                  <p className="text-sm text-primary font-mono mt-1">Sep 2025 - Present</p>
                </div>
                <div>
                  <h3 className="font-bold text-lg">Bachelor of Engineering, Computer Science</h3>
                  <p className="text-muted-foreground">Sri Sairam Engineering College, Chennai</p>
                  <p className="text-sm text-primary font-mono mt-1">Jul 2019 - Jul 2023</p>
                  <p className="text-sm text-muted-foreground mt-1">GPA: 3.7/4.0</p>
                </div>
             </div>
          </div>

          <div>
            <h2 className="text-2xl font-heading font-bold mb-8 flex items-center gap-3">
                <span className="w-8 h-px bg-accent"></span> Let's Connect
             </h2>
             <p className="text-muted-foreground mb-8 text-lg">
               Currently looking for internships and full-time opportunities in Security Engineering, SOC/NOC, and Cloud Security.
             </p>
             
             <div className="flex flex-col gap-4">
               <a href="mailto:harsha09@umd.edu" className="flex items-center gap-4 p-4 rounded-lg border border-border hover:bg-secondary/30 transition-colors group">
                 <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                   <Mail className="w-5 h-5" />
                 </div>
                 <div>
                   <p className="text-sm text-muted-foreground">Email</p>
                   <p className="font-medium text-foreground">harsha09@umd.edu</p>
                 </div>
               </a>

               <div className="flex items-center gap-4 p-4 rounded-lg border border-border hover:bg-secondary/30 transition-colors group">
                 <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center text-accent group-hover:scale-110 transition-transform">
                   <FileText className="w-5 h-5" />
                 </div>
                 <div>
                   <p className="text-sm text-muted-foreground">Phone</p>
                   <p className="font-medium text-foreground">(240) 940-5755</p>
                 </div>
               </div>
               
               {/* Note: LinkedIn/Github links were not in the snippet, using placeholders */}
               <div className="flex gap-4 mt-4">
                 <Button variant="outline" size="icon" className="rounded-full hover:text-primary hover:border-primary/50">
                    <Linkedin className="w-5 h-5" />
                 </Button>
                 <Button variant="outline" size="icon" className="rounded-full hover:text-primary hover:border-primary/50">
                    <Github className="w-5 h-5" />
                 </Button>
               </div>
             </div>
          </div>
        </div>
        
        <Separator className="my-16 opacity-20" />
        
        <div className="text-center text-muted-foreground text-sm font-mono">
          <p>© 2026 Harsha Vardhan U S. Built with React & Tailwind.</p>
        </div>
      </footer>
    </div>
  );
}