# ANAN Gym · Project Progress

## Current status

**The C1 Design System and Navbar are complete and approved.** The localized homepage contains the approved Navbar and Hero, followed by the completed C1 Marquee, Services, Classes, Trainers, and Plans sections. Later Home sections have not been started. Stack: Next.js App Router, React, strict TypeScript, Tailwind CSS v4, and `next-intl` locale routing.

## Completed

- Captured verified C1 color, theme, typography, spacing, radius, layout, and component specifications in `DESIGN_SYSTEM.md`.
- Added semantic Dark/Light theme tokens, C1 typography variables, Tailwind theme aliases, and a locale-independent theme preference provider.
- Added EN/AR routing and RTL document direction.
- Added focused C1 foundations: Button, Logo slot, SocialButton, WhatsAppButton, NavigationItem, and Marquee.
- Added project rules, Figma source references, and a manual asset checklist.
- At the end of the foundation phase, no website page, Hero, composed Navbar, or C2/C3 implementation existed. The C1 Navbar was built in the separate Phase 2 section below.

## Known inputs still needed

- Remaining social/contact vector assets: see `ASSETS_NEEDED.md`. The user-supplied brand mark is now integrated into the Navbar.
- Remaining user-supplied photography and brand vector assets are listed in ASSETS_NEEDED.md.
- C1 does not specify the default locale, mobile page gutter, shared container width, or a responsive grid. These remain open design decisions.

## Verification

- `npm run lint` — passed.
- `npx tsc --noEmit` — passed with strict TypeScript enabled.
- At the initial foundation checkpoint, `npm run build` passed with only `/_not-found` and the locale proxy because no page route had been approved yet. The Phase 2 production build now includes `/en` and `/ar`.
- EN/AR and Dark/Light are wired as independent document locale/direction and theme variables. Four-state browser verification is recorded below.

## Visual QA — التحقق البصري من نظام التصميم

- أُنشئت معاينة مؤقتة للمطور فقط على `/[locale]/design-system-preview`. لا يوجد رابط لها في التنقل أو خريطة الموقع، وتعيد 404 خارج بيئة التطوير عبر حارس `NODE_ENV`.
- اختُبرت الحالات الأربع في المتصفح باستخدام مكوّنات C1 الفعلية: EN + Light، EN + Dark، AR + Light، AR + Dark. تبديل اللغة لم يبدّل الثيم، وتبديل الثيم لم يبدّل اللغة.
- القيم المقروءة من CSS وقت التشغيل: Dark `--bg-base: #0c0c0c` و`--text-primary: #fcfcfc`؛ Light `--bg-base: #f4f4f1` و`--text-primary: #0c0c0c`.
- وثائق HTML تطابق اللغة: الإنجليزية `lang="en" dir="ltr"`، والعربية `lang="ar" dir="rtl"`. أُبلغ عن تحميل خطوط العرض والمتن بنجاح في الحالات الأربع. إعداد الخطوط: Archivo (EN display)، Roboto (EN body)، Space Grotesk (EN labels)، Alexandria (AR display)، Readex Pro (AR body)، وInter (واجهة خاصة). ظهرت العربية بمحاذاة RTL وارتفاع السطر المحدد في المتغيرات.
- ظهرت أزرار Primary وOutline وInverse، وعناصر التنقل وحالاتها، وأزرار التواصل، وMarquee، وعينات الخطوط والألوان والأسطح والحدود وأنصاف الأقطار. قياس زر `Join now` في المعاينة: قرابة 162 × 55 بكسل، نصف قطر 999 بكسل، وفجوة 10 بكسل بين النص والسهم.
- في مرحلة QA الأصلية قورنت لقطات المعاينة بإطارات C1 Design System وHi-Fi EN/AR الفاتحة والداكنة المسترجعة من Figma MCP. آنذاك كان الشعار وأيقونات التواصل غير متوفرين؛ أُضيف شعار المستخدم لاحقًا في مرحلة Navbar، وبقيت أصول التواصل موثقة في `ASSETS_NEEDED.md`.
- أُصلح عيبان خاصان بالمعاينة: مسار بدأ بـ`__qa` وكان Next.js يعامله كمجلد خاص فيعيد 404، ولوحة تحكم كانت بلا تنسيق. المسار الحالي يعمل في التطوير، ولوحة التحكم تستخدم متغيرات C1.
- لقطات الحالات الأربع عُرضت أثناء جلسة QA. لا توجد ملفات لقطات محفوظة في المشروع.
- `npm run lint` و`npx tsc --noEmit` — نجحا بعد تعديلات QA. فشل `npm run build` حتى بعد إعادة المحاولة خارج العزل؛ تعذّر على عمليات Turbopack الفرعية الاتصال عبر loopback (`EACCES 127.0.0.1`). فحص إنتاج Next.js لم يكتمل؛ صفحة المعاينة محمية بكود التطوير لكن لم يمكن تأكيدها عبر build. لم تُعدّل ملفات الخطوط أو الأصول.
- لم تُنشأ صفحة موقع في مرحلة QA الأصلية ولم يتغير ملف Figma؛ أصبح Navbar الآن على مسار الموقع الفعلي كما هو موثق في Phase 2.

## Approval status and ongoing workflow

The Design System and Navbar are approved and should be preserved unless a task explicitly requests a change. New work belongs in the actual website structure; do not add standalone previews or temporary demo pages. For implementation tasks, inspect the real website in a browser, try the available interactions, and fix obvious issues. The user performs manual testing and final acceptance. Keep reports limited to the current task instead of repeating these project rules.

## Phase 2 — C1 Navbar / Header

- نُفّذ مكوّن Navbar قابل لإعادة الاستخدام في `src/components/layout/navbar.tsx` بالاعتماد على Button وNavigationItem وLogo ونظام ThemeProvider و`next-intl` الموجود.
- أُضيف تبديل EN/AR عبر مسار الصفحة الحالي، مع بقاء الثيم محفوظًا ومستقلًا عن اللغة، واتجاه HTML مطابقًا للغة (`en/ltr` و`ar/rtl`). الروابط المستخدمة أقسام داخل صفحة واحدة حسب خريطة Figma: `#about`, `#classes`, `#trainers`, `#plans`, `#app`, `#faq`.
- نُفّذت نسخة سطح المكتب 1440×96 ونسخة الهاتف 390×64، مع قائمة C1 المحمولة. أضيف breakpoint عند 1099px لقائمة الهاتف، وضُبط تخطيط سطح المكتب المتوسط حتى 1240px لتجنب تداخل روابط التنقل والإجراءات؛ تصميم Figma المرجعي عند 1440px لم يتغير.
- بعد توجيه المستخدم بإكمال مرحلة المعاينة، أُزيل مسار `/[locale]/navbar-preview` ووُضع الهيدر على مسار الصفحة الرئيسية الفعلي `/[locale]` من دون Hero أو أقسام أخرى.
- اختُبرت الحالات الأربع بالمتصفح على المكتب والهاتف، والتُقطت ثماني صور للحالات EN/AR × Light/Dark على 1440×900 و390×844. عُرضت الصور أثناء جلسة QA ولم تُحفظ كملفات. قيم CSS المرصودة: dark `--bg-base: #0c0c0c` و`--text-primary: #fcfcfc`؛ light `--bg-base: #f4f4f1` و`--text-primary: #0c0c0c`. تم تغيير اللغة مع حفظ الثيم، والعكس، وظهر `lang/dir` الصحيحان.
- قورنت أبعاد ومواقع العناصر في 1440px مع رؤوس C1 Hi-Fi EN/AR. تحقق عدم وجود overflow عند 1440px و390px، وفُحصت المقاسات المتوسطة 1024px و768px والصغيرة 320px. الخطوط EN وAR اللازمة تحققت عبر `document.fonts.check` في المتصفح. استُخدم Prototype للتحقق من عناصر القائمة.
- اختُبرت القائمة بلوحة المفاتيح والماوس: عند الفتح ينتقل التركيز إلى زر الإغلاق، وعند Escape تُغلق وتعود نقطة التركيز لزر القائمة؛ حُبس Tab ضمن الحوار وأُخفي الهيدر عن قارئات الشاشة أثناء الفتح وعُطّل تمرير الصفحة. تحترم حركة الانتقال إعداد تقليل الحركة.
- `npm run lint` — نجح دون أخطاء أو تحذيرات. `npx tsc --noEmit` — نجح. تعذّر بناء Turbopack بسبب loopback (`EACCES`) في البيئة. كشف بناء Webpack selector عام غير مسموح في CSS module للمعاينة السابقة؛ قُيّدت selectors بسياق `.preview` دون تغيير مظهر المعاينة، ثم نجح `npm run build -- --webpack` خارج العزل. اكتمل التحسين الإنتاجي مع routes للمعاينات التطويرية فقط و`/_not-found`، ولم تُضف صفحات موقع. ظهرت مشكلة DNS لـ`fonts.googleapis.com` فقط في أول محاولة معزولة، ولم تُعدّل إعدادات الخطوط.
- أُضيف ملف الشعار الذي قدّمه المستخدم `public/brand/anan-gym-mark.svg`، وعُرض الاسم كسطرين نصيين `ANAN` و`SUSTAINABILITY` بدل wordmark SVG. يظهر الرمز الأسود كما هو في Light ويُعكس إلى أبيض في Dark. أُضيفت أيقونات Lucide للشمس/القمر والحساب وX؛ واستُبدلت علامة الإغلاق السابقة بزر X واضح داخل الدائرة.
- أُعيد فحص الصفحة الرئيسية الفعلية بصريًا في EN/AR وLight/Dark؛ بقي تبديل الثيم مستقلًا عن اللغة وظهر الرمز مقروءًا في الثيمين. لقطة المتصفح عند عرض متوسط أكدت زوال التداخل بين FAQ ومبدّل اللغة.
- لم تعد معاينة Navbar المؤقتة موجودة؛ أصبح المكوّن على مسار الصفحة الرئيسية الفعلي. بقيت مسارات Log in/Join now غير محددة في sitemap، لذلك تظل callbacks قابلة للتوصيل بدل اختراع صفحات أو مسارات.

## Home Page · Hero

- Implemented only the C1 Hero on `/en` and `/ar`, using the actual locale-specific copy, heading layout, typography, stat groups, CTA visuals, desktop/mobile composition, image overlays, and fades. The Hero’s verified dark Figma assignments are scoped locally across both theme variants; the approved Navbar remains theme-aware and unchanged.
- Figma frame and layer sources are documented in `DESIGN_REFERENCES.md`. Eight recursive Prototype motion queries returned no Hero motion nodes, so no extra animation was added. Figma Prototype did not expose CTA routes/actions; the visual CTA buttons remain unbound pending approved behavior.
- One user-supplied shared Hero image is still needed at `public/images/home/hero.webp`; the same source is used for both locales and all screen sizes. Without it, the photo/overlay treatment is omitted to avoid a broken image request.
- Browser inspection used the already-running local site at `http://localhost:3000` at desktop, intermediate, and mobile sizes. EN/AR and Light/Dark were changed independently; HTML `lang`/`dir`, fonts, Hero content, and horizontal overflow were checked. The Arabic desktop heading was corrected after visual inspection. Browser console returned no warnings/errors; the image count was zero because the supplied photography is still outstanding.
- `npm run lint` and `npx tsc --noEmit` passed after the Hero changes. `npm run build -- --webpack` could not finish because Windows returned `EPERM` creating `.next/static/chunks/next/dist/client` while the development server was already using the project build directory.
- At that checkpoint the Hero was the last completed section; the following Marquee and Services sections are now recorded below. The user is responsible for manual testing and final acceptance.

الحالة الحالية: **نظام التصميم وNavbar معتمدان.**

## Home Page · Marquee + Services

- أُضيف Marquee الموجود في نظام التصميم بعد Hero، مع تكبير/تصغير أبعاده إلى 90px على الهاتف مثل إطار Figma، وعكس اتجاه الحركة للعربية. حافظت الحركة على CSS الموجودة في مكوّن C1؛ استدعاءات Prototype عبر `get_motion_context` لأمثلة الخدمات EN/AR لم تعرض عقد حركة (`nodes: []`).
- نُفذ قسم Services بترتيب ونسخ C1 الإنجليزية والعربية، بتخطيط 3 أعمدة على سطح المكتب وعمودين على الهاتف، وبأسعار وCTA مكتبي وألوان Light/Dark من متغيرات المشروع. لم تُنسخ منطق الثيم أو اللغة.
- الصور غير المتوفرة تترك مساحة الصورة محفوظة بلا طلب لصورة مفقودة. صورة كل بطاقة تُعرض بـ`object-fit: cover` و`object-position: center top` على عنصر الصورة.
- الصور الست ورمز الريال الرسمي موثقة بمساراتها وأبعاد إطار Figma في `ASSETS_NEEDED.md`؛ ولم يُنشأ أو يُحمّل أو يُستبدل أي أصل بصري.
- تمت مراجعة بنية Figma والنسخ والأبعاد عبر MCP. لم يُشغّل خادم تطوير، ولم يُفتح الموقع في متصفح، ولم تُلتقط صور، وفق قاعدة الاختبار اليدوي الجديدة.
- الحالة: Marquee وServices مكتملان على الصفحة الرئيسية الفعلية. الأقسام التالية لم تبدأ؛ التنفيذ متوقف بانتظار مراجعة المستخدم.

الحالة الحالية: **Marquee وServices مكتملان ضمن صفحة Home الفعلية EN/AR. الصور الأصلية لم تُسلّم بعد؛ لا توجد أقسام لاحقة قيد التنفيذ. المستخدم سيفتح الموقع ويختبره يدوياً.**

## Home Page · Classes

- أُضيف قسم Classes فقط بعد Services في الصفحة الرئيسية الفعلية، بالإنجليزية والعربية وباتجاه LTR/RTL. دعم Light/Dark عبر متغيرات التصميم العامة دون تغيير الثيم أو الأقسام المعتمدة.
- نُفذت بطاقات تفاعلية على سطح المكتب تتمدد عند التركيز أو مرور المؤشر وتكشف بياناتها، ودوّارة بطاقات قابلة للسحب والاختيار على الهاتف مع نقاط تنقل، ومحدد أيام وجدول الأحد الموثق في Figma. الحركة محصورة بالقسم وتحترم `prefers-reduced-motion`.
- المصدر لا يحدد بيانات جداول الإثنين إلى السبت، أو مسارات/آلية الحجز؛ لا تُعرض بيانات مختلقة. تظهر رسالة عند اختيار يوم بلا جدول موثق، وأزرار الحجز/قائمة الانتظار مرئية بلا وجهة تنفيذية.
- صور البطاقات الأربع مطلوبة يدويًا في `public/images/home/classes/`؛ المسارات، الأغراض، ومقاسات الإطارات الموصى بها موثقة في `ASSETS_NEEDED.md`. تُستخدم قاعدة `object-fit: cover; object-position: center top`.
- مراجع C1 EN/AR وLight/Dark للهاتف وسطح المكتب، عقد Prototype، ودليل Classes موثقة في `DESIGN_REFERENCES.md`.
- لم يُشغّل خادم التطوير ولم يُفتح المتصفح ولم تُنشأ لقطات، وفق قواعد المشروع. فحوص lint وTypeScript تُسجّل بعد معالجة نتائجها.

الحالة الحالية: **Classes منفذ على الصفحة الرئيسية؛ الصور الأصلية غير متوفرة بعد. لا تبدأ أقسام Home أخرى قبل موافقة المستخدم.**

## Home Page · Trainers + Plans

- أُضيف قسما Trainers وPlans بعد Classes في الصفحة الرئيسية الفعلية فقط. تمت مطابقة تسمية Figma: مكوّنات `Coaches` هي بطاقات المدربين الخمسة داخل قسم `Trainers`، وليست قسمًا مختلفًا.
- قسم المدربين يتضمن خمس بطاقات مترجمة بمسميات وأدوار وخبرة Figma، شريط صور أفقي، نقاط انتقال، واستجابة للمس. أضيف سحب بالماوس على سطح المكتب وتحريك هادئ للبطاقات عند المرور، مع احترام تقليل الحركة.
- قسم الخطط يتضمن الباقات الأربع ومزاياها وأسعارها الشهرية من Figma، باقة Pro المميزة، ومبدل شهري/سنوي بخصم 15%، شريطًا أفقيًا ونقاط انتقال. مسارات أزرار اختيار الخطط غير محددة في Prototype، لذلك بقيت الأزرار دون وجهات مخترعة.
- المحتوى يدعم EN/AR وLight/Dark. عولجت محاذاة محتوى الخطط العربية إلى اليمين وأضيف فراغ قبل أزرارها. لا توجد صور في بطاقات الخطط. صور المدربين الخمس ومساراتها ومقاساتها موثقة في `ASSETS_NEEDED.md` وتنتظر إضافتها من المستخدم.
- متابعة ملاحظات المستخدم: عُكس اتجاه السحب وscroll للكاروسيل في RTL، وزيد التباعد بين عنوان الخطط ومبدل الفوترة على الهاتف وسطح المكتب، وصُغّر رمز الريال عند عرض السعر السنوي الطويل. صور ملفات المدربين نفسها ما زالت غير موجودة في `public/images/home/trainers/`، ولا يمكن إصلاح تركيبها المرئي قبل إضافتها.
- مراجع Hi-Fi وPrototype الخاصة بـC1 فقط موثقة في `DESIGN_REFERENCES.md`. لم يُشغّل الخادم أو المتصفح ولم تُلتقط لقطات. نتائج ESLint وTypeScript بعد التعديلات مدونة عند إكمال الفحوص.

الحالة الحالية: **Trainers وPlans منفذان ضمن الصفحة الرئيسية. صور المدربين الأصلية مطلوبة يدويًا؛ لا تبدأ القسم التالي قبل ملاحظات المستخدم.**

## Home Page · App + Reviews + FAQ · Global CTA + Footer

- أُضيفت أقسام App وReviews وFAQ بعد Plans ضمن الصفحة الرئيسية الفعلية، وأُزيل تركيب Navbar من الصفحة ونُقل إلى التخطيط المشترك.
- أصبح ترتيب التخطيط المشترك Navbar ثم محتوى الصفحة ثم CTA ثم Footer. الـCTA والتذييل يركبان مرة واحدة من `src/app/[locale]/layout.tsx` لكل صفحة ضمن تخطيط اللغة.
- نُفذت واجهة تطبيق مركبة من عناصر UI، ودوّارة مراجعات قابلة للسحب، وFAQ تفاعلي. أُضيف CTA مشترك بتسمياته EN/AR، وتذييل بأعمدة الروابط ومعلومات التواصل وشبكات التواصل والدفع وفق المحتوى المتاح من C1.
- حدود المصدر: Figma يعرض إجابة واحدة من ستة أسئلة؛ الصفوف الأخرى غير قابلة للفتح دون نص موثق. لا تتوفر روابط لحسابات التواصل أو صفحات الشروط/الخصوصية أو وجهات زري CTA. لا توجد جداول حركة قابلة للاستخراج من Prototype؛ لم تُخترع إجابات أو وجهات.
- أصول CTA والتذييل التي تحتاجها يدويًا موثقة بمسارات وأحجام موصى بها في `ASSETS_NEEDED.md`. App لا يحتاج صورة منفصلة، وملف الشعار الموجود يعاد استخدامه.
- المراجع: C1 Hi-Fi EN/AR وDesign System وPrototype؛ أُدرجت IDs المتغيرات لكل المقاسات واللغات والسمات في `DESIGN_REFERENCES.md`. لم تُستخدم C2/C3 ولم تُلتقط screenshots أو يُفتح المتصفح أو يُشغّل الخادم.
- الفحوص: TypeScript (`npx tsc --noEmit`) وESLint (`npm run lint`) نجحا. تعذر `npm run build` مع Turbopack لأن sandbox منع اتصال loopback المطلوب لعمال PostCSS (`EACCES 127.0.0.1`). محاولة بديلة عبر `npx next build --webpack` توقفت عند إنشاء مخرجات `.next` بخطأ صلاحية `EPERM`؛ لا توجد نتيجة build ناجحة.

الحالة الحالية: **App وReviews وFAQ والـCTA والتذييل المشترك منفذة؛ يلزم إضافة أصول CTA وأيقونات التذييل يدويًا، وبقيت إجابة FAQ والروابط غير المتوفرة في Figma خارج التنفيذ.**

## Follow-up · RTL, carousels, FAQ, and Footer

- عولج تداخل عنوان المدربين العربي بزيادة ارتفاع السطر والمسافة قبل الكاروسيل. أُصلح ترتيب عناصر App العربية باستخدام اتجاه الصف الطبيعي مع `dir=rtl` ومحاذاة inline-start، وزيد الفراغ بين عنوان App والـeyebrow.
- استُبدل سحب المدربين والخطط والمراجعات بخطاف مشترك يطبّع موضع inline-start عبر نماذج `scrollLeft` المختلفة في RTL، ويستخدم Pointer Capture مع تنظيف `pointerup` و`pointercancel` و`lostpointercapture` وwindow blur. سحب اللمس والفأرة يتبعان اتجاه السحب مع احترام `touch-action: pan-y`.
- زيدت المسافة بين مبدل الباقة وبطاقاتها، وزيد فراغ عنوان Reviews العربي عن البطاقات، مع line-height عربية أوضح.
- أضيفت إجابات FAQ محلية لكل سؤال؛ الإجابات غير الواردة في المصدر تكتفي بتوجيه المستخدم لفريق النادي للتأكيد، دون افتراض ساعات أو طرق دفع أو سياسات. أصبحت كل الصفوف قابلة للفتح والإغلاق، والرسوم المتحركة تستخدم محتوى داخليًا قابلًا للانكماش.
- صحح ترتيب RTL في التذييل بالاعتماد على flex-start وtext-align:start والخصائص المنطقية. تحوّل شعار العلامة الأحادي اللون وأيقونات الشبكات الاجتماعية إلى masks بلون متغيرات النص؛ شعارات الدفع متعددة الألوان لا تُفلتر. فحص ملفات SVG كشف أن أسماء بعض ملفات التواصل لا تطابق محتواها، وسُجلت الحاجة لملف Instagram صحيح في `ASSETS_NEEDED.md`.
- أضيفت قواعد دائمة عن ارتفاعات الخط العربي، الاتجاه RTL، سحب الشرائح، مسافات العناوين، اكتمال إجابات FAQ، وSVG إلى `AGENTS.md`.
- نتائج الفحوص: `npm run lint` و`npx tsc --noEmit` ناجحان. `npm run build` تعذر: sandbox منع اتصالات loopback التي يحتاجها Turbopack/PostCSS (`EACCES 127.0.0.1`)، كما منع وصول `next/font` إلى `fonts.googleapis.com`. لم يُشغل الخادم أو المتصفح.

## Follow-up · Arabic slider gesture and pagination

- ضُبط اتجاه السحب المعياري حسب الطلب في RTL: تحريك المؤشر من اليسار إلى اليمين يقدّم الشرائح إلى التسلسل التالي. بقي سلوك LTR الطبيعي كما هو.
- استُبدل تنقل نقاط Trainers وPlans المعتمد على `scrollIntoView` بمساعد مشترك يحرك مساحة السلايدر نفسها إلى محاذاة البطاقة. تستمد النقطة النشطة الآن موقعها من البطاقة الأقرب إلى بداية مساحة التمرير، فتتزامن مع السحب والـsnap.
- نجح `npm run lint` و`npx tsc --noEmit`. تعذر `npm run build` بسبب منع sandbox لاتصال Turbopack المحلي (`EACCES 127.0.0.1`) وللوصول إلى Google Fonts. لم يُفتح المتصفح ولم يُشغّل الخادم؛ التأكيد اليدوي متروك للمستخدم.

## Follow-up · Plans toggle spacing

- زيد ارتفاع ترويسة Plans العربية على الهاتف حتى يبقى المبدّل في مكانه ويبدأ شريط البطاقات بمسافة أوضح تحته. التباعد أصبح قريبًا من فراغ المبدّل والبطاقات في النسخة الإنجليزية.

## Follow-up · Arabic App overlap

- أزيلت مواضع `inset-inline-end` المتعارضة مع RTL في App. كتلة النص والعنوان والفوائد تعتمد الآن `inset-inline-start`، أي حافة اليمين في العربية، وتبقى واجهة الهاتف بمحاذاة اليسار كما في C1.
- نجح `npm run lint` و`npx tsc --noEmit`. لم يُشغّل الخادم أو المتصفح.

## Follow-up · App outlined headline and benefits spacing

- أضيف حدّ نصي ظاهر لسطر العنوان ذي التعبئة الشفافة (`اهتم`/`FUEL YOUR`) ليتوافق مع نمط العنوان المحدد في C1 بدل أن يختفي.
- أُنزِلت قائمة الميزات العربية على سطح المكتب إلى أسفل لتأمين فراغ واضح بينها وبين سطر `بغذائك`.

## Follow-up · Reviews and FAQ Arabic heading scale

- ضُبط عنوانا Reviews وFAQ العربيان على 62px على سطح المكتب بدل وراثة 104px الإنجليزية، مع تصغير تدريجي للأحجام المتوسطة. يمنع ذلك تداخل العنوان مع بطاقات المراجعات ووصف FAQ.
