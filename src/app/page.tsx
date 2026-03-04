"use client";

import { useState } from "react";

// ─── Icons ────────────────────────────────────────────────────────────────────

function IconLinkedIn() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5" aria-hidden="true">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

function IconGitHub() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5" aria-hidden="true">
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  );
}

function IconEmail() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5" aria-hidden="true">
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
}

function IconMap() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4" aria-hidden="true">
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

function IconBriefcase() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4" aria-hidden="true">
      <rect width="20" height="14" x="2" y="7" rx="2" />
      <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
    </svg>
  );
}

function IconChart() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4" aria-hidden="true">
      <line x1="18" x2="18" y1="20" y2="10" />
      <line x1="12" x2="12" y1="20" y2="4" />
      <line x1="6" x2="6" y1="20" y2="14" />
    </svg>
  );
}

function IconExternalLink() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4" aria-hidden="true">
      <path d="M15 3h6v6" />
      <path d="M10 14 21 3" />
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
    </svg>
  );
}

function IconArrow() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4" aria-hidden="true">
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  );
}

function IconCheck() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5" aria-hidden="true">
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

// ─── Data ─────────────────────────────────────────────────────────────────────

const skills = [
  { category: "Analytics & BI", items: ["Power BI", "Tableau", "Excel", "SQL", "Google Analytics"] },
  { category: "Data & Databases", items: ["PostgreSQL", "MySQL", "BigQuery", "Python (pandas)", "R"] },
  { category: "Process & PM", items: ["Jira", "Confluence", "MS Project", "Visio", "Miro"] },
  { category: "Methods", items: ["Agile / Scrum", "BPMN", "SWOT Analysis", "Stakeholder Mapping", "UAT"] },
];

const projects = [
  {
    title: "Revenue Dashboard",
    description: "End-to-end Power BI dashboard for sales performance tracking across 5 regions, enabling real-time C-suite decisions.",
    tags: ["Power BI", "SQL", "DAX"],
    metric: "40% faster reporting",
    wide: true,
  },
  {
    title: "Process Optimization",
    description: "Re-mapped onboarding workflow using BPMN, reducing manual touchpoints and cutting processing time by 35%.",
    tags: ["BPMN", "Visio", "Agile"],
    metric: "35% time saved",
    wide: false,
  },
  {
    title: "Customer Churn Analysis",
    description: "Predictive churn model with Python & SQL identifying high-risk segments, resulting in targeted retention campaigns.",
    tags: ["Python", "SQL", "Tableau"],
    metric: "12% churn reduction",
    wide: false,
  },
  {
    title: "ERP Migration Planning",
    description: "Led requirements gathering and data mapping for a 6-month ERP migration covering 3 business units and 500+ users.",
    tags: ["Jira", "Confluence", "UAT"],
    metric: "On-time delivery",
    wide: false,
  },
];

const stats = [
  { value: "3+", label: "Years Experience" },
  { value: "20+", label: "Projects Delivered" },
  { value: "95%", label: "Stakeholder Satisfaction" },
];

// ─── Navbar ───────────────────────────────────────────────────────────────────

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const navLinks = ["About", "Skills", "Projects", "Contact"];

  return (
    <nav
      className="fixed top-4 left-4 right-4 z-50 flex items-center justify-between px-5 py-3 rounded-2xl bg-zinc-900/80 backdrop-blur-md border border-zinc-800"
      aria-label="Main navigation"
    >
      <span className="font-semibold text-zinc-50 tracking-tight">
        <span className="gradient-text">BA</span>.portfolio
      </span>

      {/* Desktop links */}
      <ul className="hidden md:flex items-center gap-1" role="list">
        {navLinks.map((link) => (
          <li key={link}>
            <a
              href={`#${link.toLowerCase()}`}
              className="px-3 py-1.5 text-sm text-zinc-400 hover:text-zinc-50 rounded-lg hover:bg-zinc-800 transition-colors duration-150 cursor-pointer"
            >
              {link}
            </a>
          </li>
        ))}
      </ul>

      <a
        href="#contact"
        className="hidden md:inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-zinc-950 text-sm font-semibold transition-colors duration-150 cursor-pointer"
      >
        Hire Me
      </a>

      {/* Mobile menu button */}
      <button
        className="md:hidden p-2 rounded-lg text-zinc-400 hover:text-zinc-50 hover:bg-zinc-800 transition-colors cursor-pointer"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle menu"
        aria-expanded={menuOpen}
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
          {menuOpen ? (
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
          ) : (
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
          )}
        </svg>
      </button>

      {/* Mobile dropdown */}
      {menuOpen && (
        <div className="absolute top-full left-0 right-0 mt-2 p-2 rounded-2xl bg-zinc-900 border border-zinc-800 md:hidden">
          {navLinks.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="block px-4 py-2.5 text-sm text-zinc-400 hover:text-zinc-50 hover:bg-zinc-800 rounded-xl transition-colors cursor-pointer"
              onClick={() => setMenuOpen(false)}
            >
              {link}
            </a>
          ))}
          <div className="mt-2 pt-2 border-t border-zinc-800">
            <a
              href="#contact"
              className="block px-4 py-2.5 text-sm font-semibold text-zinc-950 bg-emerald-500 hover:bg-emerald-400 rounded-xl transition-colors text-center cursor-pointer"
              onClick={() => setMenuOpen(false)}
            >
              Hire Me
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}

// ─── Hero Section ─────────────────────────────────────────────────────────────

function HeroSection() {
  return (
    <section id="about" className="pt-28 pb-16 px-4 max-w-6xl mx-auto" aria-label="Hero">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

        {/* Main identity card */}
        <div className="bento-card md:col-span-2 bg-zinc-900 border border-zinc-800 rounded-3xl p-8 flex flex-col justify-between min-h-[280px] relative overflow-hidden">
          <div className="absolute -top-16 -right-16 w-64 h-64 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" aria-hidden="true" />

          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-medium mb-5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" aria-hidden="true" />
              Available for new opportunities
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-zinc-50 leading-tight mb-2">
              Hi, I&apos;m <span className="gradient-text">Alex Nguyen</span>
            </h1>
            <p className="text-lg text-zinc-400 font-medium">Business Analyst · Data Strategist</p>
          </div>

          <p className="text-zinc-400 text-sm leading-relaxed mt-4 max-w-md">
            I bridge the gap between business needs and data-driven solutions — turning complex requirements into clear insights and actionable strategies.
          </p>

          <div className="flex flex-wrap gap-3 mt-6">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-zinc-950 text-sm font-semibold transition-colors duration-150 cursor-pointer"
            >
              View Projects <IconArrow />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-50 text-sm font-medium transition-colors duration-150 cursor-pointer border border-zinc-700"
            >
              Contact Me
            </a>
          </div>
        </div>

        {/* Stats card */}
        <div className="bento-card bg-zinc-900 border border-zinc-800 rounded-3xl p-6 flex flex-col gap-6 justify-center">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col">
              <span className="text-3xl font-bold gradient-text">{stat.value}</span>
              <span className="text-xs text-zinc-500 mt-0.5">{stat.label}</span>
            </div>
          ))}
        </div>

        {/* Info card */}
        <div className="bento-card bg-zinc-900 border border-zinc-800 rounded-3xl p-6 flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-zinc-800 flex items-center justify-center text-emerald-400 flex-shrink-0">
              <IconMap />
            </div>
            <div>
              <p className="text-xs text-zinc-500">Location</p>
              <p className="text-sm text-zinc-300 font-medium">Ho Chi Minh City, VN</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-zinc-800 flex items-center justify-center text-emerald-400 flex-shrink-0">
              <IconBriefcase />
            </div>
            <div>
              <p className="text-xs text-zinc-500">Current Role</p>
              <p className="text-sm text-zinc-300 font-medium">Senior BA at FinTech Co.</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-zinc-800 flex items-center justify-center text-emerald-400 flex-shrink-0">
              <IconChart />
            </div>
            <div>
              <p className="text-xs text-zinc-500">Specialization</p>
              <p className="text-sm text-zinc-300 font-medium">Data Analysis · BPMN</p>
            </div>
          </div>
        </div>

        {/* Social links card */}
        <div className="bento-card md:col-span-2 bg-zinc-900 border border-zinc-800 rounded-3xl p-6">
          <p className="text-xs text-zinc-500 uppercase tracking-widest mb-4">Connect</p>
          <div className="flex flex-wrap gap-3">
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 text-zinc-300 hover:text-zinc-50 text-sm font-medium transition-colors duration-150 cursor-pointer"
              aria-label="LinkedIn profile"
            >
              <IconLinkedIn />
              LinkedIn
            </a>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 text-zinc-300 hover:text-zinc-50 text-sm font-medium transition-colors duration-150 cursor-pointer"
              aria-label="GitHub profile"
            >
              <IconGitHub />
              GitHub
            </a>
            <a
              href="mailto:alex@example.com"
              className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 text-zinc-300 hover:text-zinc-50 text-sm font-medium transition-colors duration-150 cursor-pointer"
              aria-label="Send email"
            >
              <IconEmail />
              Email
            </a>
          </div>
          <p className="text-xs text-zinc-600 mt-4 pt-4 border-t border-zinc-800">
            Open to full-time roles, consulting, and freelance projects in business analysis &amp; data strategy.
          </p>
        </div>

      </div>
    </section>
  );
}

// ─── Skills Section ───────────────────────────────────────────────────────────

function SkillsSection() {
  return (
    <section id="skills" className="py-16 px-4 max-w-6xl mx-auto" aria-labelledby="skills-heading">
      <div className="mb-10">
        <p className="text-xs text-emerald-400 uppercase tracking-widest mb-2 font-medium">Expertise</p>
        <h2 id="skills-heading" className="text-3xl font-bold text-zinc-50">Skills &amp; Tech Stack</h2>
        <p className="text-zinc-400 mt-2 text-sm max-w-lg">
          A curated set of tools and methodologies I use to deliver analytical and strategic outcomes.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {skills.map((group) => (
          <div
            key={group.category}
            className="bento-card bg-zinc-900 border border-zinc-800 rounded-3xl p-6"
          >
            <h3 className="text-sm font-semibold text-zinc-300 mb-4">{group.category}</h3>
            <div className="flex flex-wrap gap-2">
              {group.items.map((skill) => (
                <span
                  key={skill}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-zinc-800 border border-zinc-700 text-zinc-300 text-xs font-medium"
                >
                  <span className="text-emerald-400">
                    <IconCheck />
                  </span>
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

// ─── Projects Section ─────────────────────────────────────────────────────────

function ProjectsSection() {
  return (
    <section id="projects" className="py-16 px-4 max-w-6xl mx-auto" aria-labelledby="projects-heading">
      <div className="mb-10">
        <p className="text-xs text-emerald-400 uppercase tracking-widest mb-2 font-medium">Work</p>
        <h2 id="projects-heading" className="text-3xl font-bold text-zinc-50">Featured Projects</h2>
        <p className="text-zinc-400 mt-2 text-sm max-w-lg">
          A selection of analysis and strategy projects that delivered measurable business value.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {projects.map((project) => (
          <div
            key={project.title}
            className={`bento-card bg-zinc-900 border border-zinc-800 rounded-3xl p-6 flex flex-col justify-between group cursor-pointer${project.wide ? " md:col-span-2" : ""}`}
          >
            <div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-medium mb-4">
                {project.metric}
              </div>
              <h3 className="text-lg font-semibold text-zinc-50 mb-2 group-hover:text-emerald-400 transition-colors duration-150">
                {project.title}
              </h3>
              <p className="text-zinc-400 text-sm leading-relaxed">{project.description}</p>
            </div>
            <div className="flex items-center justify-between mt-6 pt-4 border-t border-zinc-800">
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span key={tag} className="text-xs text-zinc-500 px-2 py-1 rounded-md bg-zinc-800">
                    {tag}
                  </span>
                ))}
              </div>
              <span className="text-zinc-600 group-hover:text-emerald-400 transition-colors duration-150 flex-shrink-0 ml-2">
                <IconExternalLink />
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

// ─── Contact Section ──────────────────────────────────────────────────────────

function ContactSection() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <section id="contact" className="py-16 px-4 max-w-6xl mx-auto" aria-labelledby="contact-heading">
      <div className="mb-10">
        <p className="text-xs text-emerald-400 uppercase tracking-widest mb-2 font-medium">Get In Touch</p>
        <h2 id="contact-heading" className="text-3xl font-bold text-zinc-50">Let&apos;s Work Together</h2>
        <p className="text-zinc-400 mt-2 text-sm max-w-lg">
          Have a project in mind or want to discuss business analysis opportunities? I&apos;d love to hear from you.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Contact form */}
        <div className="bento-card bg-zinc-900 border border-zinc-800 rounded-3xl p-6">
          {submitted ? (
            <div className="flex flex-col items-center justify-center h-full py-12 text-center">
              <div className="w-12 h-12 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 mb-4">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
                  <path d="M20 6 9 17l-5-5" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-zinc-50 mb-1">Message Sent!</h3>
              <p className="text-zinc-400 text-sm">Thanks for reaching out. I&apos;ll get back to you within 24 hours.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
              <div>
                <label htmlFor="name" className="block text-xs font-medium text-zinc-400 mb-1.5">
                  Your Name
                </label>
                <input
                  id="name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Alex Tran"
                  className="w-full px-4 py-2.5 rounded-xl bg-zinc-800 border border-zinc-700 text-zinc-50 text-sm placeholder:text-zinc-600 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/20 transition-colors"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-xs font-medium text-zinc-400 mb-1.5">
                  Email Address
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="you@example.com"
                  className="w-full px-4 py-2.5 rounded-xl bg-zinc-800 border border-zinc-700 text-zinc-50 text-sm placeholder:text-zinc-600 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/20 transition-colors"
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-xs font-medium text-zinc-400 mb-1.5">
                  Message
                </label>
                <textarea
                  id="message"
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Tell me about your project or opportunity..."
                  className="w-full px-4 py-2.5 rounded-xl bg-zinc-800 border border-zinc-700 text-zinc-50 text-sm placeholder:text-zinc-600 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/20 transition-colors resize-none"
                />
              </div>
              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-zinc-950 text-sm font-semibold transition-colors duration-150 cursor-pointer"
              >
                Send Message
              </button>
            </form>
          )}
        </div>

        {/* Quick info */}
        <div className="flex flex-col gap-4">
          <div className="bento-card bg-zinc-900 border border-zinc-800 rounded-3xl p-6">
            <h3 className="text-sm font-semibold text-zinc-300 mb-4">Direct Contact</h3>
            <div className="flex flex-col gap-3">
              <a
                href="mailto:alex@example.com"
                className="flex items-center gap-3 text-zinc-400 hover:text-emerald-400 transition-colors duration-150 cursor-pointer group"
                aria-label="Send email"
              >
                <div className="w-8 h-8 rounded-xl bg-zinc-800 flex items-center justify-center group-hover:bg-emerald-500/10 transition-colors">
                  <IconEmail />
                </div>
                <span className="text-sm">alex@example.com</span>
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-zinc-400 hover:text-emerald-400 transition-colors duration-150 cursor-pointer group"
                aria-label="LinkedIn"
              >
                <div className="w-8 h-8 rounded-xl bg-zinc-800 flex items-center justify-center group-hover:bg-emerald-500/10 transition-colors">
                  <IconLinkedIn />
                </div>
                <span className="text-sm">linkedin.com/in/alexnguyen</span>
              </a>
            </div>
          </div>

          <div className="bento-card bg-zinc-900 border border-zinc-800 rounded-3xl p-6">
            <h3 className="text-sm font-semibold text-zinc-300 mb-3">Response Time</h3>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" aria-hidden="true" />
              <span className="text-sm text-zinc-400">
                Typically replies within <span className="text-zinc-200 font-medium">24 hours</span>
              </span>
            </div>
            <p className="text-xs text-zinc-600 mt-3">Available Mon–Fri, 9AM–6PM ICT (UTC+7)</p>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────────

function Footer() {
  return (
    <footer className="py-8 px-4 max-w-6xl mx-auto border-t border-zinc-800 mt-4">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-xs text-zinc-600">
          © {new Date().getFullYear()} Alex Nguyen · Business Analyst
        </p>
        <div className="flex items-center gap-4">
          <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-zinc-600 hover:text-zinc-400 transition-colors cursor-pointer" aria-label="LinkedIn">
            <IconLinkedIn />
          </a>
          <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-zinc-600 hover:text-zinc-400 transition-colors cursor-pointer" aria-label="GitHub">
            <IconGitHub />
          </a>
          <a href="mailto:alex@example.com" className="text-zinc-600 hover:text-zinc-400 transition-colors cursor-pointer" aria-label="Email">
            <IconEmail />
          </a>
        </div>
      </div>
    </footer>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function Home() {
  return (
    <main>
      <Navbar />
      <HeroSection />
      <SkillsSection />
      <ProjectsSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
