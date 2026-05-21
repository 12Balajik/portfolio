"use client";

import { motion } from "framer-motion";
import { Award, ExternalLink, Github, GraduationCap, Send, X } from "lucide-react";
import { certifications, contactLinks, education, experience, projects, SectionId, skillGroups } from "@/lib/portfolio-data";
import { useEffect, useState } from "react";

export function SectionPanel({ section, onBack }: { section: SectionId; onBack?: () => void }) {
  return (
    <motion.div
      key={section}
      initial={{ opacity: 0, x: -48, filter: "blur(16px)" }}
      animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="glass scanline relative max-h-[78vh] overflow-y-auto rounded-lg p-5 md:p-7"
    >
      {onBack && (
        <button onClick={onBack} className="mb-5 rounded-full border border-cyanx/30 bg-cyanx/10 px-4 py-2 text-sm font-bold text-cyanx hover:bg-cyanx/20">
          Back to robot menu
        </button>
      )}
      {section === "about" && <AboutPanel />}
      {section === "experience" && <ExperiencePanel />}
      {section === "projects" && <ProjectsPanel />}
      {section === "skills" && <SkillsPanel />}
      {section === "certifications" && <CertificationsPanel />}
      {section === "education" && <EducationPanel />}
      {section === "contact" && <ContactPanel />}
    </motion.div>
  );
}

function PanelTitle({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="mb-6">
      <p className="mb-2 text-xs font-bold uppercase tracking-[0.28em] text-cyanx">{eyebrow}</p>
      <h2 className="holo-text text-3xl font-black md:text-5xl">{title}</h2>
    </div>
  );
}

function AboutPanel() {
  return (
    <div>
      <PanelTitle eyebrow="Control Center" title="Designing useful futures." />
      <p className="text-base leading-8 text-white/76">
        I design user-centered digital products across web and mobile platforms, connecting research, prototyping, design systems, analytics, and accessibility. My work has increased engagement by 42%, improved conversions by 30%, and reduced design-to-development handoff time by 40%.
      </p>
      <div className="mt-7 grid gap-3 sm:grid-cols-2">
        {["Research synthesis", "High-fidelity prototyping", "Design systems", "WCAG 2.1 AA accessibility"].map((item) => (
          <div key={item} className="rounded-lg border border-white/10 bg-white/[0.045] p-4 text-sm text-white/82">
            {item}
          </div>
        ))}
      </div>
    </div>
  );
}

function ExperiencePanel() {
  return (
    <div>
      <PanelTitle eyebrow="Trajectory" title="Experience timeline" />
      <div className="relative space-y-5 before:absolute before:left-3 before:top-2 before:h-[calc(100%-1rem)] before:w-px before:bg-cyanx/30">
        {experience.map((job, index) => (
          <motion.article
            key={job.company}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="relative ml-9 rounded-lg border border-white/10 bg-white/[0.045] p-4"
          >
            <span className="absolute -left-[2.15rem] top-5 h-3 w-3 rounded-full bg-cyanx shadow-glow" />
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-bold text-white">{job.role}</h3>
              <span className="rounded-full border border-cyanx/25 bg-cyanx/10 px-3 py-1 text-xs text-cyanx">{job.period}</span>
            </div>
            <p className="mb-3 text-sm text-violex">{job.company} · {job.place}</p>
            <ul className="space-y-2 text-sm leading-6 text-white/72">
              {job.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
            </ul>
          </motion.article>
        ))}
      </div>
    </div>
  );
}

function ProjectsPanel() {
  const [active, setActive] = useState<(typeof projects)[number] | null>(null);
  const [figmaProject, setFigmaProject] = useState<(typeof projects)[number] | null>(null);

  // Lock all scroll (native + Lenis) while Figma viewer is open
  useEffect(() => {
    if (figmaProject) {
      window.dispatchEvent(new Event("scroll-lock"));
      document.documentElement.style.overflow = "hidden";
      document.body.style.overflow = "hidden";
      document.body.style.touchAction = "none";
    } else {
      window.dispatchEvent(new Event("scroll-unlock"));
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
      document.body.style.touchAction = "";
    }
    return () => {
      window.dispatchEvent(new Event("scroll-unlock"));
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
      document.body.style.touchAction = "";
    };
  }, [figmaProject]);

  return (
    <div>
      <PanelTitle eyebrow="Showcase" title="Project missions" />
      <div className="grid gap-4">
        {projects.map((project) => (
          <button key={project.title} onClick={() => setActive(project)} className="tilt-card group overflow-hidden rounded-lg border border-white/10 bg-gradient-to-br from-white/[0.09] to-white/[0.025] p-0 text-left hover:border-cyanx/50 hover:shadow-glow">
            <div className="h-2 bg-gradient-to-r from-cyanx via-mintx to-violex" />
            <div className="p-5">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <p className="rounded-full border border-cyanx/25 bg-cyanx/10 px-3 py-1 text-xs font-bold uppercase tracking-[0.18em] text-cyanx">{project.tag}</p>
                <span className="text-xs text-white/45">
                  {"figmaUrl" in project ? "✦ Live prototype" : "Open case study"}
                </span>
              </div>
              <h3 className="mb-3 text-2xl font-black text-white group-hover:text-cyanx">{project.title}</h3>
              <p className="mb-5 text-sm leading-7 text-white/68">{project.description}</p>
              <div className="mb-5 grid gap-2 sm:grid-cols-3">
                {project.metrics.map((metric) => <span key={metric} className="rounded-lg bg-white/10 px-3 py-2 text-xs font-bold text-white/78">{metric}</span>)}
              </div>
              <div className="flex flex-wrap gap-2">
                {project.stack.map((tool) => <span key={tool} className="rounded-full border border-white/10 px-3 py-1 text-xs text-white/58">{tool}</span>)}
              </div>
            </div>
          </button>
        ))}
      </div>

      {/* ── Detail modal ── */}
      {active && (
        <motion.div
          className="fixed inset-0 z-[70] grid place-items-center bg-black/70 p-4 backdrop-blur-xl"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          onClick={() => setActive(null)}
        >
          <motion.div
            className="glass w-full max-w-2xl rounded-lg p-6"
            initial={{ scale: 0.9, y: 30 }} animate={{ scale: 1, y: 0 }}
            onClick={(e) => e.stopPropagation()}
          >
            <p className="text-xs uppercase tracking-[0.24em] text-cyanx">{active.tag}</p>
            <h3 className="mt-2 text-3xl font-black">{active.title}</h3>
            <p className="mt-4 leading-7 text-white/74">{active.description}</p>
            <div className="mt-5 grid gap-2 sm:grid-cols-3">
              {active.metrics.map((metric) => <div key={metric} className="rounded-lg bg-cyanx/10 p-3 text-sm text-cyanx">{metric}</div>)}
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              {"figmaUrl" in active && (
                <button
                  onClick={() => { setFigmaProject(active); setActive(null); }}
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyanx to-violex px-5 py-3 text-sm font-bold text-void shadow-glow"
                >
                  <ExternalLink size={16} /> View Prototype
                </button>
              )}
              <button className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-3 text-sm font-bold text-white/70">
                <Github size={16} /> GitHub
              </button>
              <button onClick={() => setActive(null)} className="ml-auto rounded-full border border-white/15 px-5 py-3 text-sm text-white/80">
                Close
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}

      {/* ── Figma prototype fullscreen viewer ── */}
      {figmaProject && "figmaUrl" in figmaProject && (() => {
        const rawUrl = (figmaProject as typeof projects[number] & { figmaUrl: string }).figmaUrl;
        // Figma blocks direct proto URLs in iframes — must use the official embed wrapper
        const embedUrl = `https://www.figma.com/embed?embed_host=share&url=${encodeURIComponent(rawUrl)}`;
        return (
          <motion.div
            className="fixed inset-0 z-[80] flex flex-col bg-[#0a0a12]"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          >
            {/* Header bar */}
            <div className="flex h-14 shrink-0 items-center justify-between border-b border-white/10 bg-black/40 px-4 backdrop-blur-md">
              <div className="flex items-center gap-3">
                <span className="rounded-full border border-cyanx/30 bg-cyanx/10 px-3 py-1 text-xs font-bold uppercase tracking-widest text-cyanx">
                  {figmaProject.tag}
                </span>
                <span className="hidden text-sm font-bold text-white/80 sm:block">{figmaProject.title}</span>
              </div>
              <div className="flex items-center gap-2">
                {/* Fallback: open in new tab if iframe is still blocked */}
                <a
                  href={rawUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 rounded-full border border-cyanx/30 bg-cyanx/10 px-4 py-2 text-sm font-bold text-cyanx transition hover:bg-cyanx/20"
                >
                  <ExternalLink size={14} /> Open in Figma
                </a>
                <button
                  onClick={() => setFigmaProject(null)}
                  className="flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-2 text-sm font-bold text-white/80 transition hover:border-white/40 hover:bg-white/10"
                >
                  <X size={16} /> Close
                </button>
              </div>
            </div>

            {/* Figma embed iframe — uses official embed wrapper URL */}
            <iframe
              src={embedUrl}
              className="h-full w-full border-none"
              allow="fullscreen"
              title={figmaProject.title}
            />
          </motion.div>
        );
      })()}
    </div>
  );
}

function SkillsPanel() {
  return (
    <div>
      <PanelTitle eyebrow="Stack Map" title="Skill constellations" />
      <div className="grid gap-4 sm:grid-cols-2">
        {skillGroups.map((group, index) => (
          <motion.div key={group.name} className="rounded-lg border border-white/10 bg-white/[0.05] p-4" whileHover={{ y: -5, borderColor: "rgba(88,230,255,.55)" }}>
            <div className="mb-3 flex items-center justify-between">
              <h3 className="font-bold">{group.name}</h3>
              <span className="text-sm text-cyanx">{group.level}%</span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-white/10">
              <motion.div className="h-full rounded-full bg-gradient-to-r from-cyanx to-violex" initial={{ width: 0 }} whileInView={{ width: `${group.level}%` }} viewport={{ once: true }} transition={{ duration: 1, delay: index * 0.06 }} />
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {group.skills.map((skill) => <span key={skill} className="rounded-full border border-white/10 bg-black/20 px-3 py-1 text-xs text-white/70">{skill}</span>)}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function CertificationsPanel() {
  return (
    <div>
      <PanelTitle eyebrow="Credentials" title="Certified signals" />
      <div className="grid gap-3">
        {certifications.map((cert) => (
          <div key={cert} className="flex items-center gap-4 rounded-lg border border-white/10 bg-white/[0.05] p-4">
            <Award className="text-cyanx" />
            <span className="text-white/80">{cert}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function EducationPanel() {
  return (
    <div>
      <PanelTitle eyebrow="Foundation" title="Education" />
      <div className="grid gap-4">
        {education.map((item) => (
          <div key={item.degree} className="rounded-lg border border-white/10 bg-white/[0.05] p-5">
            <GraduationCap className="mb-4 text-cyanx" />
            <h3 className="text-xl font-bold">{item.degree}</h3>
            <p className="mt-2 text-white/68">{item.school}</p>
            <p className="mt-3 text-sm text-violex">{item.period}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function ContactPanel() {
  return (
    <div>
      <PanelTitle eyebrow="Open Channel" title="Let's build clarity." />
      <form className="grid gap-4">
        <input className="rounded-lg border border-white/10 bg-white/[0.06] px-4 py-4 outline-none transition focus:border-cyanx/60" placeholder="Your name" />
        <input className="rounded-lg border border-white/10 bg-white/[0.06] px-4 py-4 outline-none transition focus:border-cyanx/60" placeholder="Email address" type="email" />
        <textarea className="min-h-32 rounded-lg border border-white/10 bg-white/[0.06] px-4 py-4 outline-none transition focus:border-cyanx/60" placeholder="Tell me about the mission" />
        <button type="button" className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-cyanx to-violex px-6 py-4 font-black text-void shadow-glow">
          <Send size={18} /> Submit Signal
        </button>
      </form>
      <div className="mt-6 grid gap-2 sm:grid-cols-2">
        {contactLinks.map((link) => (
          <a key={link.label} href={link.href} className="rounded-lg border border-white/10 bg-white/[0.045] p-3 text-sm text-white/72 hover:border-cyanx/50 hover:text-cyanx">
            {link.label}: {link.value}
          </a>
        ))}
      </div>
    </div>
  );
}
