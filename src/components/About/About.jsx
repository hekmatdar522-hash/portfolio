import React from "react";
import "./About.scss";

export default function About() {
  return (
    <section id="about" className="about">
      <div className="container">
        <p className="section-eyebrow mono">01 — من أنا</p>
        <h2 className="section-title">عني</h2>

        <div className="about-file">
          <div className="file-titlebar mono">about.md</div>
          <div className="file-body">
            <p>
              أنا مطوّر واجهات أمامية شغوف ببناء مواقع نظيفة وسريعة الاستجابة.
              تعلّمت أساسيات الويب عبر <strong>HTML</strong> و<strong>CSS</strong>،
              ثم انتقلت إلى تنظيم الأنماط باستخدام <strong>Sass</strong>،
              وبناء صفحات ديناميكية بـ <strong>JavaScript</strong> و
              <strong> React</strong>، مع تسريع التصميم عبر{" "}
              <strong>Bootstrap</strong>.
            </p>
            <p>
              أستخدم <strong>Git</strong> و<strong>GitHub</strong> لإدارة
              الإصدارات والتعاون على المشاريع، وأحرص على كتابة كود منظم
              وقابل لإعادة الاستخدام عبر تقسيمه إلى Components واضحة.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
