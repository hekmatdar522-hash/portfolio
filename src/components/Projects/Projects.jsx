import React from "react";
import "./Projects.scss";

const projects = [
  {
    name: "project-one",
    desc: "وصف مختصر للمشروع الأول: ما المشكلة التي يحلها وأهم مميزاته.",
    stack: ["HTML", "CSS", "JS"],
    repo: "#",
    demo: "#",
  },
  {
    name: "project-two",
    desc: "وصف مختصر للمشروع الثاني، مبني بـ React وBootstrap.",
    stack: ["React", "Bootstrap"],
    repo: "#",
    demo: "#",
  },
  {
    name: "project-three",
    desc: "وصف مختصر للمشروع الثالث، مع تنظيم الأنماط عبر Sass.",
    stack: ["React", "Sass"],
    repo: "#",
    demo: "#",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="projects">
      <div className="container">
        <p className="section-eyebrow mono">03 — الأعمال</p>
        <h2 className="section-title">المشاريع</h2>

        <div className="projects-grid">
          {projects.map((p) => (
            <article className="project-card" key={p.name}>
              <div className="card-titlebar mono">
                <span className="folder-icon">📁</span> {p.name}
              </div>
              <div className="card-body">
                <p className="card-desc">{p.desc}</p>
                <div className="stack-tags mono">
                  {p.stack.map((tech) => (
                    <span key={tech} className="tag">
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="card-links mono">
                  <a href={p.repo}>GitHub →</a>
                  <a href={p.demo}>Live Demo →</a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
