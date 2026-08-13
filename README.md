# Dev Portfolio — بورتفوليو شخصي

مشروع بورتفوليو بسيط يجمع كل ما تعلمته: **HTML, CSS, JavaScript, Sass, React, Bootstrap, Git, GitHub**.

## 🗂️ هيكل الملفات

```
portfolio/
├── index.html               → ملف HTML الأساسي (نقطة الدخول، يستدعي src/main.jsx مباشرة)
├── vite.config.js           → إعدادات Vite (المنفذ، الـ plugins)
├── src/
│   ├── main.jsx              → نقطة دخول React، يستورد Bootstrap والـ Sass العام
│   ├── App.jsx               → يجمع كل الـ components في صفحة واحدة
│   ├── styles/
│   │   ├── _variables.scss   → متغيرات Sass (ألوان، خطوط، مسافات)
│   │   ├── _mixins.scss      → mixins Sass قابلة لإعادة الاستخدام
│   │   └── global.scss       → أنماط عامة على مستوى الصفحة
│   └── components/
│       ├── Navbar/           → شريط التنقل (Navbar.jsx + Navbar.scss)
│       ├── Hero/              → القسم الرئيسي بتأثير "Terminal" حي
│       ├── About/             → قسم "عني" بشكل ملف كود معلّق
│       ├── Skills/            → المهارات بشكل package.json تفاعلي
│       ├── Projects/          → بطاقات المشاريع (Bootstrap grid)
│       ├── Contact/           → نموذج تواصل بشكل Terminal
│       └── Footer/             → تذييل الصفحة
├── package.json
└── .gitignore
```

كل **component** له مجلد خاص يحتوي على ملف `.jsx` (المنطق والـ JSX) وملف `.scss` مخصص له فقط، حتى تبقى الأنماط منظمة ومعزولة عن بعضها (نفس مبدأ الـ Sass modules).

## ▶️ التشغيل محليًا

هذا المشروع مبني بـ **Vite**.

```bash
npm install
npm run dev
```

سيفتح الموقع تلقائيًا على `http://localhost:3000`.

أوامر أخرى مفيدة:

```bash
npm run build     # بناء نسخة الإنتاج داخل مجلد dist/
npm run preview   # معاينة نسخة الإنتاج محليًا بعد البناء
```

## 🧵 خطوات رفع المشروع على Git وGitHub

```bash
# 1. تهيئة مستودع Git داخل المشروع
git init

# 2. إضافة كل الملفات لمرحلة التتبع
git add .

# 3. أول Commit
git commit -m "Initial commit: dev portfolio with React, Sass, Bootstrap"

# 4. إنشاء مستودع فارغ على GitHub (من الموقع)، ثم ربطه
git remote add origin https://github.com/USERNAME/REPO-NAME.git

# 5. رفع الفرع الرئيسي
git branch -M main
git push -u origin main
```

بعد أي تعديل لاحق:

```bash
git add .
git commit -m "وصف التعديل"
git push
```

## ✏️ تخصيص المحتوى

- استبدل `[ضع اسمك هنا]` في `Hero.jsx` باسمك الحقيقي.
- عدّل نص `About.jsx` ليعكس قصتك الشخصية.
- في `Projects.jsx`، استبدل بيانات `projects` بمشاريعك الفعلية وروابط الـ GitHub/Demo.
- في `Contact.jsx` اربط النموذج بخدمة إرسال حقيقية مثل EmailJS أو Formspree.

## 🎨 لماذا هذا التصميم؟

الواجهة مصممة على شكل "محرر أكواد / طرفية" (Terminal & Code Editor) لأن المحتوى نفسه عن البرمجة، والألوان مستوحاة من واجهة GitHub الداكنة (أخضر = commit، بنفسجي = merge) لتعزيز الهوية البصرية المرتبطة بالأدوات المستخدمة في المشروع.
