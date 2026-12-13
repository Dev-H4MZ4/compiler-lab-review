# مراجعة لاب الكومبايلر × معمل فلسفات التصميم (1995–2026)

منصة ويب تفاعلية (Static HTML/CSS/JS بدون أي Build Step) تجمع بين:
1. **مراجعة شاملة لاختبار لاب الكومبايلر**:
   - **السؤال الأول (ص 1–4 / أصل 4, 5, 7, 8):** مراحل الكومبايلر، أوامر `Lex/Yacc`، محدودية `Lex`، جداول التعابير النمطية (Table 1 & Table 2) مع مختبر Regex حي واختبار سريع من 10 أسئلة.
   - **السؤال الثاني (ص 5–7):** محاكي `Leftmost` و `Rightmost Derivations` خطوة بخطوة مع شجرة الإعراب (Parse Tree) لأمثلة الملزمة (`19 + 97 * 8.9`) والسبورة (`6 + 7 / 2`) وأي تعبير حسابي تدخله.
   - **السؤال الثالث (ص 8–9):** محرك `RE → Format → Postfix → NFA → DFA` بنفس صيغة برنامج اللاب مع جداول الانتقال والرسومات التفاعلية المرتبطة بكل صف.
2. **معمل فلسفات التصميم (1995–2026):**
   - محوّل فوري لـ 10 فلسفات تصميم عالمية: `Liquid Glass`, `Web 1.0 (1995)`, `Skeuomorphism`, `Flat Design`, `Material Design`, `Neumorphism`, `Glassmorphism`, `Neo-Brutalism`, `Cyberpunk HUD`, `Bento Minimal`.

## النشر المباشر على GitHub Pages (أو Vercel / Netlify)

المشروع يعمل بملفات ثابتة 100% ولا يحتاج أي بناء (`npm build`):
1. أنشئ مستودعاً جديداً على GitHub وارفع هذه الملفات إليه (`index.html`, `styles.css`, `themes.css`, `data.js`, `compiler-engine.js`, `app.js`).
2. من إعدادات المستودع: **Settings → Pages → Source: Deploy from a branch → `main` / `/ (root)`**.
3. خلال ثوانٍ سيصبح الموقع متاحاً للجميع، ويمكنك مشاركة رابط بتصميم محدد عبر إضافة `?theme=neo-brutalism` أو `?theme=neumorphism` لنهاية الرابط!
"# compiler-lab-review" 
