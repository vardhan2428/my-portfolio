import Image from "next/image";
import {
  ArrowUpRight,
  BriefcaseBusiness,
  Cloud,
  Code2,
  Database,
  Download,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
  Server,
  ShieldCheck,
  Smartphone,
  Sparkles
} from "lucide-react";
import ThemeToggle from "./components/ThemeToggle";

const skills = [
  ["Languages", "Java, TypeScript, JavaScript, Python, SQL, HTML5, CSS3"],
  ["Frontend", "React.js, Next.js, Tailwind CSS, Redux"],
  ["Backend", "Java, Spring Boot, Spring Security, REST APIs, JWT, JPA, Hibernate"],
  ["Databases", "PostgreSQL, Firebase Firestore, SQL"],
  ["Cloud & Deployment", "AWS, Vercel, Firebase, Cloudinary"],
  ["Tools", "Git, GitHub, Maven, Postman, VS Code, IntelliJ"]
];

const projects = [
  {
    title: "Property Listing & Management Application",
    product: "V Associates",
    description:
      "A full-stack property platform for publishing, verifying and managing property listings, with an SEO-friendly frontend and secure backend services.",
    stack: ["Next.js", "TypeScript", "Spring Boot", "PostgreSQL"],
    points: [
      "Built responsive interfaces with Next.js, TypeScript and Tailwind CSS.",
      "Developed REST APIs for property, user and requirement management.",
      "Implemented Spring Security with JWT access and refresh tokens.",
      "Integrated PostgreSQL with JPA/Hibernate and Cloudinary for images.",
      "Deployed frontend on Vercel and backend on AWS Lightsail."
    ],
    icon: BriefcaseBusiness,
    href: "https://www.vassociates.online"
  },
  {
    title: "Template-Based Document Generation Application",
    product: "Mee Document",
    description:
      "An offline document preparation application built around reusable templates and form-driven workflows for structured legal and property documents.",
    stack: ["React", "TypeScript", "Redux", "Dexie.js", "IndexedDB"],
    points: [
      "Designed reusable template workflows for multiple document types.",
      "Used Redux for centralized application state management.",
      "Implemented local offline storage with Dexie.js and IndexedDB.",
      "Built the UI with Tailwind CSS and shadcn/ui."
    ],
    icon: Code2
  },
  {
    title: "Offline Legal Document Intelligence Application",
    product: "SmartShelf",
    description:
      "An offline application for processing and organizing registration-related documents using local OCR and database storage.",
    stack: ["Flutter", "Python", "Tesseract OCR", "SQLite"],
    points: [
      "Built an offline Flutter interface for document registration and management.",
      "Integrated Tesseract OCR for extracting text from scanned documents.",
      "Used SQLite for local document metadata and storage."
    ],
    icon: Smartphone
  }
];

const strengths = [
  { icon: Server, title: "Backend Engineering", text: "Java, Spring Boot, REST APIs and database-driven services." },
  { icon: ShieldCheck, title: "Secure Applications", text: "Spring Security, JWT authentication and authorization." },
  { icon: Database, title: "Data & APIs", text: "PostgreSQL, JPA/Hibernate and structured API design." },
  { icon: Cloud, title: "Deployment", text: "Hands-on application deployment with AWS and Vercel." }
];

export default function Home() {
  return (
    <main>
      <nav className="fixed top-0 z-50 w-full border-b border-white/10 bg-[#050b16]/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">

          {/* Logo */}
          <a href="#" className="font-bold tracking-tight">
            VD<span className="text-blue-400">.</span>
          </a>

          {/* Navigation */}
          <div className="hidden gap-7 text-sm text-slate-300 md:flex">
            <a href="#about" className="transition hover:text-white">
              About
            </a>

            <a href="#skills" className="transition hover:text-white">
              Skills
            </a>

            <a href="#projects" className="transition hover:text-white">
              Projects
            </a>

            <a href="#education" className="transition hover:text-white">
              Education
            </a>

            <a href="#contact" className="transition hover:text-white">
              Contact
            </a>

            <a
              href="/Vardhan Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="transition hover:text-white"
            >
              View Resume
            </a>
          </div>

          {/* Right side */}
          <div className="flex items-center gap-3">
            <a
              href="/Vardhan Resume.pdf"
              download
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-300 transition hover:bg-white/10 hover:text-white"
            >
              <Download className="w-4 h-4"/>
            </a>

            <ThemeToggle />

            <a
              href="mailto:vardhan.debariki@gmail.com"
              className="rounded-full border border-blue-400/40 px-4 py-2 text-sm font-medium text-blue-300 transition hover:bg-blue-500/10"
            >
              Let&apos;s talk
            </a>
          </div>
        </div>
      </nav>

      <section className="grid-bg relative overflow-hidden pt-32">
        <div className="absolute left-1/2 top-20 h-72 w-72 -translate-x-1/2 rounded-full bg-blue-600/15 blur-3xl" />
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 pb-24 md:grid-cols-[1.35fr_.65fr] md:pt-12">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-500/10 px-4 py-2 text-sm text-blue-300">
              <Sparkles size={15} />
              Full Stack Developer
            </div>
            <h1 className="max-w-4xl text-5xl font-black leading-[1.02] tracking-tight md:text-7xl">
              Building modern web applications with{" "}
              <span className="gradient-text">Java & Spring Boot.</span>
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-400">
              Full Stack Developer focused on secure backend services, responsive
              interfaces, REST APIs and database-driven applications using Java,
              Spring Boot, React, Next.js, TypeScript and PostgreSQL.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href="#projects" className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-semibold hover:bg-blue-500">
                View my work <ArrowUpRight size={18} />
              </a>
              <a href="mailto:vardhan.debariki@gmail.com" className="inline-flex items-center gap-2 rounded-xl border border-white/15 px-5 py-3 font-semibold hover:bg-white/5">
                <Mail size={18} /> Contact me
              </a>
            </div>
            <div className="mt-8 flex flex-wrap gap-5 text-sm text-slate-400">
              <span className="inline-flex items-center gap-2"><Code2 size={16} /> Java / Spring Boot</span>
              <span className="inline-flex items-center gap-2"><Database size={16} /> PostgreSQL</span>
              <span className="inline-flex items-center gap-2"><Cloud size={16} /> AWS / Vercel</span>
            </div>
          </div>

          <div className="glass relative mx-auto w-full max-w-sm overflow-hidden rounded-3xl p-2 shadow-glow">
            <div className="relative aspect-square overflow-hidden rounded-2xl bg-slate-900">
              <Image
                src="/profile.png"
                alt="Vardhan Debariki"
                fill
                priority
                className="object-cover object-top"
              />
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="mx-auto max-w-6xl px-5 py-24">
        <p className="section-label">About</p>
        <h2 className="section-title">A developer who likes building end-to-end.</h2>
        <div className="mt-8 grid gap-8 md:grid-cols-[1.5fr_1fr]">
          <div className="text-slate-400">
            <p className="text-lg leading-8">
              I&apos;m a Full Stack Developer with hands-on experience building and
              deploying web applications across the frontend, backend, database and
              deployment layers.
            </p>
            <p className="mt-5 leading-7">
              My primary focus is Java and Spring Boot backend development, complemented
              by React and Next.js for modern user interfaces. I enjoy turning real-world
              requirements into clean APIs, maintainable application architecture and
              responsive user experiences.
            </p>
          </div>
          <div className="glass rounded-2xl p-6">
            <p className="text-sm font-semibold text-slate-300">Currently focused on</p>
            <div className="mt-4 space-y-3 text-sm text-slate-400">
              <p>• Java & Spring Boot backend development</p>
              <p>• REST API design and secure authentication</p>
              <p>• PostgreSQL and JPA/Hibernate</p>
              <p>• React / Next.js full-stack applications</p>
              <p>• Cloud deployment and application delivery</p>
            </div>
          </div>
        </div>
      </section>

      <section id="skills" className="border-y border-white/5 bg-white/[0.015]">
        <div className="mx-auto max-w-6xl px-5 py-24">
          <p className="section-label">Technical Skills</p>
          <h2 className="section-title">Tools I use to build.</h2>
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {skills.map(([label, value]) => (
              <div key={label} className="glass rounded-2xl p-6">
                <p className="font-semibold text-white">{label}</p>
                <p className="mt-2 leading-7 text-slate-400">{value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-24">
        <div className="grid gap-5 md:grid-cols-4">
          {strengths.map(({ icon: Icon, title, text }) => (
            <div key={title} className="rounded-2xl border border-white/10 bg-white/[0.02] p-5">
              <Icon className="text-blue-400" size={24} />
              <h3 className="mt-5 font-semibold">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-400">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="projects" className="mx-auto max-w-6xl px-5 py-24">
        <p className="section-label">Selected Projects</p>
        <h2 className="section-title">Projects that demonstrate real development work.</h2>
        <div className="mt-10 space-y-6">
          {projects.map((project) => {
            const Icon = project.icon;
            return (
              <article key={project.title} className="glass rounded-3xl p-7 md:p-8">
                <div className="flex flex-col gap-6 md:flex-row md:justify-between">
                  <div className="max-w-3xl">
                    <div className="flex md:items-center gap-3">
                      <div className="rounded-xl bg-blue-500/10 p-3 text-blue-400"><Icon size={22} /></div>
                      <div>
                        <h3 className="text-xl font-bold">{project.title}</h3>
                        <p className="mt-1 text-sm text-blue-400">{project.product}</p>
                      </div>
                    </div>
                    <p className="mt-5 leading-7 text-slate-400">{project.description}</p>
                    <ul className="mt-5 space-y-2 text-sm leading-6 text-slate-400">
                      {project.points.map((point) => <li key={point}>• {point}</li>)}
                    </ul>
                    <div className="mt-6 flex flex-wrap gap-2">
                      {project.stack.map((tech) => (
                        <span key={tech} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-300">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                  {project.href && (
                    <div className="shrink-0">
                      <a href={project.href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-xl border border-blue-400/30 px-4 py-2 text-sm font-semibold text-blue-300 hover:bg-blue-500/10">
                        Live project <ArrowUpRight size={16} />
                      </a>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section id="education" className="border-y border-white/5 bg-white/[0.015]">
        <div className="mx-auto max-w-6xl px-5 py-24">
          <p className="section-label">Education & Certifications</p>
          <div>
            <div className="glass rounded-2xl p-7">
              <GraduationCap className="text-blue-400" />
              <h3 className="mt-5 text-xl font-bold">B.Tech — Electronics & Communication Engineering</h3>
              <p className="mt-2 text-slate-400">Rajiv Gandhi University of Knowledge and Technologies, Srikakulam</p>
              <p className="mt-4 text-sm text-slate-500">2022 – 2026</p>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="mx-auto max-w-6xl px-5 py-24">
        <div className="overflow-hidden rounded-3xl border border-blue-400/20 bg-gradient-to-br from-blue-600/15 to-cyan-500/5 p-8 md:p-12">
          <p className="section-label">Contact</p>
          <h2 className="max-w-2xl text-4xl font-bold tracking-tight md:text-5xl">
            Let&apos;s build something useful.
          </h2>
          <p className="mt-5 max-w-xl leading-7 text-slate-400">
            I&apos;m open to opportunities as a Java Developer, Java Full Stack Developer,
            Backend Developer or Software Developer.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="mailto:vardhan.debariki@gmail.com" className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-semibold hover:bg-blue-500">
              <Mail size={18} /> Email me
            </a>
            <a href="https://www.linkedin.com/in/vardhan-debariki-6b2914289/" className="inline-flex items-center gap-2 rounded-xl border border-white/15 px-5 py-3 font-semibold hover:bg-white/5">
              <Linkedin size={18} /> LinkedIn
            </a>
            {/* <a href="#" className="inline-flex items-center gap-2 rounded-xl border border-white/15 px-5 py-3 font-semibold hover:bg-white/5">
              <Github size={18} /> GitHub
            </a> */}
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-8 text-sm text-slate-500 md:flex-row md:items-center md:justify-between">
          <p>© 2026 Vardhan Debariki.</p>
          <p className="inline-flex items-center gap-2"><MapPin size={14} /> India</p>
        </div>
      </footer>
    </main>
  );
}