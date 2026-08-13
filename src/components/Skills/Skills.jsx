import React from "react";
import "./Skills.scss";

const skills = [
  { name: "HTML", version: "^5.0.0", note: "بنية الصفحات" },
  { name: "CSS", version: "^3.0.0", note: "التنسيق والتخطيط" },
  { name: "Sass", version: "^1.71.0", note: "متغيرات وmixins" },
  { name: "JavaScript", version: "^ES2023", note: "المنطق والتفاعل" },
  { name: "React", version: "^18.2.0", note: "بناء الواجهات" },
  { name: "Bootstrap", version: "^5.3.3", note: "شبكة وتصميم متجاوب" },
  { name: "Git", version: "^2.44.0", note: "إدارة الإصدارات" },
  { name: "GitHub", version: "cloud", note: "استضافة وتعاون" },
];

export default function Skills() {
  return (
    <section id="skills" className="skills">
      <div className="container">
        <p className="section-eyebrow mono">02 — الأدوات</p>
        <h2 className="section-title">المهارات</h2>

        <div className="skills-file">
          <div className="file-titlebar mono">package.json</div>
          <pre className="file-body mono">
{"{\n  \"dependencies\": {\n"}
{skills
  .map((s) => `    "${s.name.toLowerCase()}": "${s.version}"`)
  .join(",\n")}
{"\n  }\n}"}
          </pre>
        </div>

        <div className="skills-grid">
          {skills.map((s) => (
            <div className="skill-card" key={s.name}>
              <span className="skill-name mono">{s.name}</span>
              <span className="skill-note">{s.note}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
