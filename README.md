# Prompt Generator — مولّد البرومبتات الاحترافي

بيئة عمل ويب ثنائية اللغة (عربي RTL / إنجليزي LTR) لهندسة البرومبتات، مع إضافة Chrome (Manifest V3)، تحوّل الأفكار المقتضبة إلى برومبتات منظمة مكيّفة مع النموذج المستهدف.

**🌐 جرّبه حيًا:** [mokashreef.github.io/Prompt-Generator](https://mokashreef.github.io/Prompt-Generator/)

## كيف يعمل فعلًا

- **مزودات ذكاء اصطناعي حقيقية** عبر طبقة تجريد موحدة (`js/ai/`): Pollinations، وواجهات OpenAI-compatible (Groq / OpenRouter / DeepSeek / OpenAI بمفتاح المستخدم)، وOllama المحلي، مع اكتشاف ديناميكي للنماذج المتاحة.
- **محرك احتياطي محلي حتمي** (Deterministic Fallback) يعمل دون اتصال أو مفاتيح عند فشل المزودات، مع وسم صريح لمصدر كل ناتج (نموذج حقيقي + اسم المزود/النموذج، أو المحرك المحلي) — لا يُقدَّم ناتج القواعد على أنه ذكاء اصطناعي.
- **7 أنماط توليد**: سريع، مفصّل، احترافي، خبير/معقّد، تحسين برومبت موجود، توليد بدائل، وتقييم تشخيصي.
- **14 ملف مهمة متخصصًا** (برمجة، تصحيح أخطاء، معمارية، كتابة، تسويق…) و**تكييف حسب المنصة المستهدفة** (Markdown لـ ChatGPT، وسوم XML لـ Claude، JSON لـ Gemini، بارامترات لـ Midjourney…).
- **مقيّم جودة معايَر** من 0–100% عبر 6 أبعاد موزونة مع خصومات للأنماط المضادة.
- **خصوصية**: مفاتيح API والسجل والمفضلة تُحفظ في `localStorage` متصفح المستخدم فقط؛ لا خادم وسيط ولا حساب.
- **PWA**: `manifest.json` و`service-worker.js` للعمل دون اتصال بعد التحميل الأول.

## إضافة Chrome

في `extension/` إضافة Manifest V3 (لوحة جانبية، نافذة منبثقة، قائمة سياق «تحسين البرومبت»، استبدال نص داخل الصفحات)، وحزمة جاهزة `prompt-generator-extension.zip` في جذر المستودع. سياسة الخصوصية في `extension/PRIVACY.md`.

## البنية والتقنيات

JavaScript خام (ES Modules) دون أطر: `js/app.js` و`js/ai/` (المزودات) و`js/engine/` و`js/data/` و`js/ui/`، مع `css/` و`assets/` و`docs/` و`ARCHITECTURE.md`. اختبارات في `tests/` (5 مجموعات: engine, evaluator, pipeline, providers, quality_suite) تُشغَّل بـ `npm test`، وخادم تطوير محلي بـ `npm run dev` (منفذ 8080).

## التشغيل محليًا

```bash
git clone https://github.com/mokashreef/Prompt-Generator.git
cd Prompt-Generator
npm test        # الاختبارات
npm run dev     # http://localhost:8080
```

## الترخيص

MIT — انظر [`LICENSE`](LICENSE).

---

*تطوير: محمد أبو خشريف (mohammad abu kashreef) — [GitHub](https://github.com/mokashreef) · منظومة كود التطور*
