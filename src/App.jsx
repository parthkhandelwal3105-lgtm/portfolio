import React, { useState, useEffect } from "react";
import {
  Github,
  Linkedin,
  Mail,
  Phone,
  BookOpen,
  Briefcase,
  Code2,
  Award,
  ArrowUpRight,
  Menu,
  X,
  ExternalLink,
  ChevronRight,
  Sparkles,
  Terminal,
  Layers,
  MapPin,
  Calendar
} from "lucide-react";

function App() {
  const [activeSection, setActiveSection] = useState("hero");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [copiedText, setCopiedText] = useState("");

  const copyToClipboard = (text, label) => {
    navigator.clipboard.writeText(text);
    setCopiedText(label);
    setTimeout(() => setCopiedText(""), 2000);
  };

  useEffect(() => {
    const handleScroll = () => {
      const sections = ["hero", "about", "skills", "projects", "certifications", "education", "contact"];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-indigo-500 selection:text-white">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-[500px] bg-gradient-to-b from-indigo-900/10 via-transparent to-transparent pointer-events-none" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-2/3 right-1/4 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl pointer-events-none" />

      {/* Header / Navbar */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-slate-950/80 border-b border-slate-900/80 transition-all duration-300">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <a href="#hero" className="flex items-center gap-2 group">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center font-display font-bold text-lg text-white shadow-lg shadow-indigo-500/10 transition-transform group-hover:scale-110">
              PK
            </div>
            <span className="font-display font-bold tracking-tight text-slate-100 group-hover:text-indigo-400 transition-colors">
              Parth Khandelwal
            </span>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-1">
            {[
              { id: "about", label: "About" },
              { id: "skills", label: "Skills" },
              { id: "projects", label: "Projects" },
              { id: "certifications", label: "Certifications" },
              { id: "education", label: "Education" },
              { id: "contact", label: "Contact" }
            ].map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                  activeSection === item.id
                    ? "bg-indigo-500/10 text-indigo-400 border border-indigo-500/20"
                    : "text-slate-400 hover:text-slate-100 hover:bg-slate-900"
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg text-slate-400 hover:text-slate-100 hover:bg-slate-900 focus:outline-none"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden border-b border-slate-950 bg-slate-950/95 backdrop-blur-lg animate-in fade-in slide-in-from-top-4 duration-200">
            <nav className="px-4 pt-2 pb-6 flex flex-col gap-2">
              {[
                { id: "about", label: "About" },
                { id: "skills", label: "Skills" },
                { id: "projects", label: "Projects" },
                { id: "certifications", label: "Certifications" },
                { id: "education", label: "Education" },
                { id: "contact", label: "Contact" }
              ].map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`px-4 py-3 rounded-lg text-base font-medium transition-all ${
                    activeSection === item.id
                      ? "bg-indigo-500/10 text-indigo-400"
                      : "text-slate-400 hover:text-slate-100 hover:bg-slate-900"
                  }`}
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>
        )}
      </header>

      {/* Main Content Area */}
      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-32">
        
        {/* Hero Section */}
        <section
          id="hero"
          className="min-h-[75vh] flex flex-col justify-center items-center text-center space-y-8 pt-8"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-indigo-500/30 bg-indigo-500/5 text-indigo-400 text-xs font-semibold tracking-wide animate-pulse">
            <Sparkles size={12} />
            AVAILABLE FOR OPPORTUNITIES
          </div>

          <div className="space-y-4 max-w-3xl">
            <h1 className="text-4xl sm:text-6xl font-extrabold font-display tracking-tight text-white leading-tight">
              Designing Digital Solutions With{" "}
              <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                Clean Code
              </span>
            </h1>
            <p className="text-lg sm:text-xl text-slate-400 font-light max-w-2xl mx-auto leading-relaxed">
              Hi, I'm <span className="text-white font-medium">Parth Khandelwal</span>. 
              An aspiring software developer focused on building scalable, performant front-end technologies and interactive web ecosystems.
            </p>
          </div>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center w-full max-w-md">
            <a
              href="#projects"
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-medium hover:from-indigo-600 hover:to-purple-700 hover:shadow-lg hover:shadow-indigo-500/20 transition-all duration-300 flex items-center justify-center gap-2 group"
            >
              Explore Projects
              <ChevronRight size={18} className="transform group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#contact"
              className="w-full sm:w-auto px-8 py-4 rounded-xl border border-slate-800 bg-slate-900/40 text-slate-200 hover:text-white hover:bg-slate-900 hover:border-slate-700 transition-all duration-300 flex items-center justify-center gap-2"
            >
              Get In Touch
              <ArrowUpRight size={18} />
            </a>
          </div>

          {/* Quick Contact Chips */}
          <div className="flex flex-wrap gap-4 justify-center pt-8 text-slate-400 text-sm">
            <a
              href="mailto:parthkhandelwal86@gmail.com"
              className="flex items-center gap-2 hover:text-indigo-400 transition-colors"
            >
              <Mail size={16} />
              parthkhandelwal86@gmail.com
            </a>
            <span className="hidden sm:inline text-slate-800">•</span>
            <a
              href="tel:+919425196599"
              className="flex items-center gap-2 hover:text-indigo-400 transition-colors"
            >
              <Phone size={16} />
              +91 94251 96599
            </a>
            <span className="hidden sm:inline text-slate-800">•</span>
            <a
              href="https://www.linkedin.com/in/parth-khandelwal-0531p0299"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 hover:text-indigo-400 transition-colors"
            >
              <Linkedin size={16} />
              LinkedIn Profile
            </a>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="scroll-mt-24 space-y-12">
          <div className="flex flex-col md:flex-row gap-8 items-start justify-between">
            <div className="space-y-4 max-w-xl">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-indigo-500/10 text-indigo-400">
                  <Terminal size={20} />
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold font-display tracking-tight text-white">About Me</h2>
              </div>
              <p className="text-slate-400 leading-relaxed text-lg font-light">
                I am an ambitious Software Developer pursuing my B.Tech in Computer Science (2023 - 2027). 
                I have developed a strong foundation in Data Structures and Algorithms (DSA) alongside hands-on 
                experience implementing frontend applications. 
              </p>
              <p className="text-slate-400 leading-relaxed text-lg font-light">
                Currently, I am learning the MERN stack (MongoDB, Express, React, Node.js) to bridge the gap between frontend design 
                and backend robustness, ensuring end-to-end efficiency in the products I construct.
              </p>
            </div>

            {/* Quick Cards Grid */}
            <div className="w-full md:w-auto grid grid-cols-1 sm:grid-cols-2 gap-4 flex-1">
              <div className="p-6 rounded-2xl bg-slate-900/40 border border-slate-900 glow-card hover:border-slate-800">
                <span className="text-indigo-400 font-display text-3xl font-bold">DSA</span>
                <h3 className="text-slate-200 font-semibold mt-1">Core Base</h3>
                <p className="text-xs text-slate-400 mt-2">Proficient in structure implementation & algorithmic problem-solving.</p>
              </div>
              <div className="p-6 rounded-2xl bg-slate-900/40 border border-slate-900 glow-card hover:border-slate-800">
                <span className="text-purple-400 font-display text-3xl font-bold">MERN</span>
                <h3 className="text-slate-200 font-semibold mt-1">Full-Stack Focus</h3>
                <p className="text-xs text-slate-400 mt-2">Progressively mastering end-to-end modern web applications.</p>
              </div>
              <div className="p-6 rounded-2xl bg-slate-900/40 border border-slate-900 glow-card hover:border-slate-800">
                <span className="text-pink-400 font-display text-3xl font-bold">React</span>
                <h3 className="text-slate-200 font-semibold mt-1">PWA Dev</h3>
                <p className="text-xs text-slate-400 mt-2">Experience building offline-first Progressive Web Apps with React.</p>
              </div>
              <div className="p-6 rounded-2xl bg-slate-900/40 border border-slate-900 glow-card hover:border-slate-800">
                <span className="text-emerald-400 font-display text-3xl font-bold">AWS</span>
                <h3 className="text-slate-200 font-semibold mt-1">Cloud Ready</h3>
                <p className="text-xs text-slate-400 mt-2">Certified Cloud Practitioner ready to deploy scalable systems.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="scroll-mt-24 space-y-12">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-indigo-500/10 text-indigo-400">
                <Code2 size={20} />
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold font-display tracking-tight text-white">Skills Matrix</h2>
            </div>
            <p className="text-slate-400 text-sm max-w-md">
              A breakdown of my technical capabilities and the technologies I work with daily.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Programming Languages */}
            <div className="p-6 rounded-2xl border border-slate-900 bg-slate-900/20 backdrop-blur-sm space-y-6">
              <h3 className="text-slate-200 font-semibold text-lg flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
                Programming
              </h3>
              <div className="space-y-4">
                {[
                  { name: "JavaScript", val: "85%" },
                  { name: "C++", val: "80%" },
                  { name: "Python", val: "75%" },
                  { name: "C", val: "70%" }
                ].map((item) => (
                  <div key={item.name} className="space-y-1.5">
                    <div className="flex justify-between text-xs font-medium">
                      <span className="text-slate-300">{item.name}</span>
                      <span className="text-slate-500">{item.val}</span>
                    </div>
                    <div className="h-1 bg-slate-900 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full"
                        style={{ width: item.val }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Web Technologies */}
            <div className="p-6 rounded-2xl border border-slate-900 bg-slate-900/20 backdrop-blur-sm space-y-6">
              <h3 className="text-slate-200 font-semibold text-lg flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-purple-500" />
                Web & Frontend
              </h3>
              <div className="flex flex-wrap gap-2">
                {[
                  "HTML5",
                  "CSS3",
                  "JavaScript (ES6+)",
                  "React.js",
                  "jQuery",
                  "Tailwind CSS",
                  "Node.js",
                  "MongoDB",
                  "PWA (Progressive Web Apps)"
                ].map((tech) => (
                  <span
                    key={tech}
                    className="px-3.5 py-1.5 rounded-xl border border-slate-900 bg-slate-900/60 hover:bg-slate-900 hover:border-slate-800 text-slate-300 hover:text-slate-100 text-xs transition-colors"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Core Concepts */}
            <div className="p-6 rounded-2xl border border-slate-900 bg-slate-900/20 backdrop-blur-sm space-y-6">
              <h3 className="text-slate-200 font-semibold text-lg flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-pink-500" />
                Core Computer Science
              </h3>
              <ul className="space-y-3">
                {[
                  "Data Structures",
                  "Algorithms Analysis",
                  "DOM Manipulation",
                  "Responsive UI/UX Design",
                  "State Management",
                  "JSON Data Handling"
                ].map((concept) => (
                  <li key={concept} className="flex items-center gap-2.5 text-slate-400 text-sm">
                    <span className="w-1 h-1 rounded-full bg-slate-700" />
                    {concept}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="scroll-mt-24 space-y-12">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-indigo-500/10 text-indigo-400">
                  <Layers size={20} />
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold font-display tracking-tight text-white">Featured Projects</h2>
              </div>
              <p className="text-slate-400 text-sm max-w-md">
                Selected work showcasing user experience design, logic structure, and technical capabilities.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            
            {/* Project Card: TripVault */}
            <div className="group relative p-8 rounded-2xl border border-slate-900 bg-slate-900/30 backdrop-blur-sm hover:border-slate-800/80 transition-all flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="flex justify-between items-start">
                  <div className="space-y-1">
                    <h3 className="text-xl font-bold text-slate-100 group-hover:text-indigo-400 transition-colors">
                      TripVault
                    </h3>
                    <p className="text-xs text-slate-500">Progressive Web Application (PWA)</p>
                  </div>
                  <div className="flex gap-2 text-xs font-semibold px-2.5 py-1 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/25">
                    React & MongoDB
                  </div>
                </div>

                <p className="text-sm text-slate-400 leading-relaxed font-light">
                  A comprehensive travel planning platform structured as a Progressive Web App (PWA), offering day-to-day itinerary management and offline reliability.
                </p>

                <div className="space-y-2.5">
                  {[
                    "Day-wise itinerary builder and secure visual user dashboards",
                    "Integrated multi-currency expense tracker to monitor travel budgets",
                    "Offline functionality, storage caching, and instant responsive layouts"
                  ].map((feat, i) => (
                    <div key={i} className="flex items-start gap-2 text-xs text-slate-400">
                      <ChevronRight size={14} className="text-indigo-500 flex-shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-4 pt-4 border-t border-slate-900/60">
                <div className="flex flex-wrap gap-1.5">
                  {["React", "Node.js", "MongoDB", "PWA", "Tailwind CSS"].map((tag) => (
                    <span key={tag} className="px-2 py-0.5 text-[10px] rounded bg-slate-900 text-slate-400 border border-slate-900">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Project Card: Coin Flip Game */}
            <div className="group relative p-8 rounded-2xl border border-slate-900 bg-slate-900/30 backdrop-blur-sm hover:border-slate-800/80 transition-all flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="flex justify-between items-start">
                  <div className="space-y-1">
                    <h3 className="text-xl font-bold text-slate-100 group-hover:text-indigo-400 transition-colors">
                      Coin Flip Game
                    </h3>
                    <p className="text-xs text-slate-500">Interactive Web Game</p>
                  </div>
                  <div className="flex gap-2 text-xs font-semibold px-2.5 py-1 rounded-full bg-purple-500/10 text-purple-400 border border-purple-500/25">
                    Frontend & DOM
                  </div>
                </div>

                <p className="text-sm text-slate-400 leading-relaxed font-light">
                  An interactive, lightweight browser game focusing on smooth events, clean aesthetics, and immediate visual status response.
                </p>

                <div className="space-y-2.5">
                  {[
                    "Randomization simulation logic replicating natural toss probability",
                    "Scoreboard tracking heads vs tails count seamlessly in the UI",
                    "DOM manipulation & optimized events utilizing HTML, CSS, & jQuery"
                  ].map((feat, i) => (
                    <div key={i} className="flex items-start gap-2 text-xs text-slate-400">
                      <ChevronRight size={14} className="text-purple-500 flex-shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-4 pt-4 border-t border-slate-900/60">
                <div className="flex flex-wrap gap-1.5">
                  {["HTML5", "CSS3", "JavaScript", "jQuery"].map((tag) => (
                    <span key={tag} className="px-2 py-0.5 text-[10px] rounded bg-slate-900 text-slate-400 border border-slate-900">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* Certifications Section */}
        <section id="certifications" className="scroll-mt-24 space-y-12">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-indigo-500/10 text-indigo-400">
                <Award size={20} />
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold font-display tracking-tight text-white">Certifications</h2>
            </div>
            <p className="text-slate-400 text-sm max-w-md">
              Industry credentials demonstrating continuous education and core software mastery.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: "AWS Certified Cloud Practitioner",
                issuer: "AWS Academy",
                year: "2026",
                color: "from-amber-500/20 to-orange-500/20",
                textCol: "text-amber-400"
              },
              {
                title: "PCAP: Python Programming Essentials",
                issuer: "Cisco Networking Academy",
                year: "2025",
                color: "from-blue-500/20 to-indigo-500/20",
                textCol: "text-blue-400"
              },
              {
                title: "CPA: Programming Essentials in C++ 1&2",
                issuer: "Cisco Networking Academy",
                year: "2025",
                color: "from-teal-500/20 to-emerald-500/20",
                textCol: "text-teal-400"
              }
            ].map((cert, index) => (
              <div
                key={index}
                className="group p-6 rounded-2xl border border-slate-900 bg-slate-900/10 hover:border-slate-800 transition-all flex flex-col justify-between space-y-6 relative overflow-hidden"
              >
                <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${cert.color} blur-2xl opacity-40 group-hover:opacity-70 transition-opacity`} />
                
                <div className="space-y-4 relative z-10">
                  <div className="flex justify-between items-start">
                    <span className="text-slate-500 text-xs font-mono">{cert.year}</span>
                    <span className={`text-[10px] font-bold tracking-wider px-2 py-0.5 rounded-full bg-slate-900 border border-slate-800 ${cert.textCol}`}>
                      ACTIVE
                    </span>
                  </div>
                  <h3 className="font-bold text-slate-100 group-hover:text-indigo-400 transition-colors leading-snug">
                    {cert.title}
                  </h3>
                </div>

                <div className="relative z-10 pt-4 border-t border-slate-900/60 text-slate-400 text-xs font-light">
                  Issued by <span className="font-semibold text-slate-300">{cert.issuer}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Education Section */}
        <section id="education" className="scroll-mt-24 space-y-12">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-indigo-500/10 text-indigo-400">
                <BookOpen size={20} />
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold font-display tracking-tight text-white">Education</h2>
            </div>
          </div>

          <div className="relative border-l border-slate-900 pl-6 ml-4 space-y-8">
            {/* Timeline item */}
            <div className="relative group">
              {/* timeline point */}
              <div className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full border-2 border-slate-950 bg-indigo-500 group-hover:bg-purple-500 transition-colors" />
              
              <div className="p-6 rounded-2xl border border-slate-900 bg-slate-900/20 hover:border-slate-800 transition-all space-y-4">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
                  <div>
                    <span className="px-2.5 py-0.5 text-xs font-semibold rounded bg-slate-900 border border-slate-800 text-indigo-400">
                      B.Tech in Computer Science
                    </span>
                    <h3 className="text-lg font-bold text-slate-100 mt-2">
                      Gyan Ganga Institute of Technology and Sciences
                    </h3>
                  </div>
                  <div className="flex items-center gap-2 text-slate-500 text-xs font-mono">
                    <Calendar size={14} />
                    Aug 2023 – May 2027
                  </div>
                </div>
                <p className="text-slate-400 text-sm font-light leading-relaxed">
                  Focusing on core Computer Science areas including Object-Oriented Programming, Data Structures & Algorithms, Operating Systems, Database Management Systems, and Software Engineering methodologies.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="scroll-mt-24 space-y-12 pb-24">
          <div className="text-center space-y-4 max-w-2xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-bold font-display tracking-tight text-white">Let's Connect</h2>
            <p className="text-slate-400 text-sm font-light">
              Interested in discussing software projects, job opportunities, or development workflows? Reach out through any of these networks.
            </p>
          </div>

          <div className="max-w-xl mx-auto grid grid-cols-1 gap-4">
            
            {/* Contact details */}
            <div className="p-6 rounded-2xl border border-slate-900 bg-slate-900/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-indigo-400">
                  <Mail size={22} />
                </div>
                <div>
                  <h4 className="text-xs text-slate-500 font-semibold tracking-wider">EMAIL</h4>
                  <p className="text-slate-200 text-sm font-mono mt-0.5">parthkhandelwal86@gmail.com</p>
                </div>
              </div>
              <button
                onClick={() => copyToClipboard("parthkhandelwal86@gmail.com", "Email")}
                className="px-4 py-2 rounded-lg bg-slate-900 hover:bg-slate-850 border border-slate-800 text-xs font-medium text-slate-300 transition-colors"
              >
                {copiedText === "Email" ? "Copied!" : "Copy"}
              </button>
            </div>

            <div className="p-6 rounded-2xl border border-slate-900 bg-slate-900/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-indigo-400">
                  <Phone size={22} />
                </div>
                <div>
                  <h4 className="text-xs text-slate-500 font-semibold tracking-wider">PHONE</h4>
                  <p className="text-slate-200 text-sm font-mono mt-0.5">+91 94251 96599</p>
                </div>
              </div>
              <button
                onClick={() => copyToClipboard("+919425196599", "Phone")}
                className="px-4 py-2 rounded-lg bg-slate-900 hover:bg-slate-850 border border-slate-800 text-xs font-medium text-slate-300 transition-colors"
              >
                {copiedText === "Phone" ? "Copied!" : "Copy"}
              </button>
            </div>

            <div className="p-6 rounded-2xl border border-slate-900 bg-slate-900/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-indigo-400">
                  <Linkedin size={22} />
                </div>
                <div>
                  <h4 className="text-xs text-slate-500 font-semibold tracking-wider">LINKEDIN</h4>
                  <p className="text-slate-200 text-sm font-mono mt-0.5">/in/parth-khandelwal-0531p0299</p>
                </div>
              </div>
              <a
                href="https://www.linkedin.com/in/parth-khandelwal-0531p0299"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-lg bg-indigo-500/10 hover:bg-indigo-500/20 border border-indigo-500/30 text-xs font-semibold text-indigo-400 transition-all flex items-center gap-1.5 justify-center"
              >
                Connect <ExternalLink size={12} />
              </a>
            </div>

          </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="border-t border-slate-900/80 bg-slate-950 py-8">
        <div className="max-w-5xl mx-auto px-4 text-center text-xs text-slate-600 space-y-2">
          <p>© {new Date().getFullYear()} Parth Khandelwal. Built with React, Vite, and Tailwind CSS.</p>
          <p className="font-light">Design inspired by modern developer themes.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
