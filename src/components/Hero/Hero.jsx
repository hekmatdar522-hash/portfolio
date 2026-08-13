import React, { useEffect, useState } from "react";
import "./Hero.scss";

const COMMAND = "my skills";
const OUTPUT = [
  "> اسمي: [حكمت درويشو]",
  "> التخصص: مطوّر واجهات أمامية",
  "> الأدوات: HTML · CSS · Sass · JS · React · Bootstrap · Git/GitHub",
];

export default function Hero() {
  const [typed, setTyped] = useState("");
  const [showOutput, setShowOutput] = useState(false);

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      i += 1;
      setTyped(COMMAND.slice(0, i));
      if (i >= COMMAND.length) {
        clearInterval(interval);
        setTimeout(() => setShowOutput(true), 300);
      }
    }, 70);
    return () => clearInterval(interval);
  }, []);

  return (
    <header id="hero" className="hero">
      <div className="container hero-grid">
        <div className="hero-text">
          <p className="section-eyebrow mono">git commit -m "hello world"</p>
          <h1>
            أبني واجهات ويب <span className="accent">نظيفة وسريعة</span>
          </h1>
          <p className="hero-desc">
            مطوّر واجهات أمامية، أتعامل مع HTML وCSS وSass وJavaScript وReact
            وBootstrap، وأدير مشاريعي عبر Git وGitHub.
          </p>
          <div className="hero-actions">
            <a href="#projects" className="btn btn-primary-dev">
              شاهد مشاريعي
            </a>
            <a href="#contact" className="btn btn-outline-dev">
              تواصل معي
            </a>
          </div>
        </div>

        <div className="hero-terminal" aria-hidden="false">
          <div className="terminal-titlebar">
            <span className="dot dot-red" />
            <span className="dot dot-yellow" />
            <span className="dot dot-green" />
            <span className="terminal-path mono">bash — 80x24</span>
          </div>
          <div className="terminal-body mono">
            <p>
              <span className="prompt">$</span> {typed}
              <span className="cursor" />
            </p>
            {showOutput &&
              OUTPUT.map((line) => (
                <p key={line} className="output-line">
                  {line}
                </p>
              ))}
          </div>
        </div>
      </div>
    </header>
  );
}
