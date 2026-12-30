# LingoLand

**پلتفرم یادگیری تطبیقی و قابل‌اندازه‌گیری زبان انگلیسی ویژه دانش‌آموزان پایه هشتم — پروژه جشنواره خوارزمی**

LingoLand یک «بازی» نیست؛ یک سیستم یادگیری با چرخه **یادگیری ← تمرین ← سازگاری با اشتباه‌ها ← سنجش** است: «از یادگیری لغت تا استفاده واقعی از زبان». محتوا هم‌راستا با کتاب درسی **Prospect 2** است و هر بخش فراتر از کتاب، صریحاً «تقویتی / فراتر از کتاب» برچسب خورده است (جدول تطبیق کامل در صفحه «درباره پروژه» سایت).

## بخش‌های سایت

- **شهر LingoLand (صفحه اول):** شهر، خودِ داشبورد است؛ هر مهارت یک ساختمان با رنگ و آیکن خودش (واژگان فیروزه‌ای، گرامر کهربایی، شنیداری آبی، مکالمه صورتی، داستان نارنجی، تمرین بنفش، باشگاه اشتباه قرمز، آزمون سبز) و چراغ‌هایش با پیشرفت واقعی روشن می‌شود. برج وسط شهر همان برج «سیگنال گمشده» است: تا داستان تمام نشود خاموش می‌ماند. مه فقط روی ساختمانی می‌نشیند که اشتباه فعال در آن رخ داده و ساختمانِ «تمرین بعدی پیشنهادی» هاله زرد دارد. زیر شهر دکمه‌های دوستونه (موبایل) با نام و درصد هر بخش هست.
- **لغت‌های زنده و شهر جمله‌ها:** با یادگرفتن لغت‌هایی مثل rainy و bridge شهر زنده تغییر می‌کند؛ در «شهر را با جمله بساز» دانش‌آموز با جمله انگلیسی (نوشتاری یا گفتاری) شهر می‌سازد و غلط املایی، ساختمان کج می‌سازد تا اصلاحش کند.
- **لحظه داور:** دموی سه‌سؤالی (واژگان، گرامر، شنیداری با پخش واقعی صدا و گزینه‌های تصادفی) برای ارائه؛ کاملاً از داده دانش‌آموز جداست و پاسخ‌هایش وارد کارنامه، تسلط یا باشگاه اشتباه‌ها نمی‌شود.
- **کپسول زمان صوتی:** ضبط صدای شروع و پایانی با رضایت صریح، فقط در IndexedDB همان دستگاه؛ مقایسه بعد از آزمون پایانی باز می‌شود.
- **داشبورد یادگیری:** تفکیک **تکمیل** (چه مقدار محتوا انجام شده) از **تسلط** (درصد پاسخ درست واقعی)؛ تا وقتی برای یک مهارت دست‌کم ۳ پاسخ ثبت نشده باشد، به‌جای عدد ساختگی «داده کافی نیست» نمایش داده می‌شود. تمرین بعدی بر اساس سررسید مرور، اشتباه‌ها و ضعیف‌ترین تسلط پیشنهاد می‌شود.
- **واژگان:** ۷۲ لغت در ۶ موضوع؛ هر بار یک موضوع نمایش داده می‌شود، فلش‌کارت کار اصلی است و کارت‌ها فشرده‌اند (جمله مثال در بخش بازشونده). معنی فارسی، فونتیک و تلفظ صوتی لغت و جمله دارد.
- **مرور فاصله‌دار درجه‌بندی‌شده:** معنی لغت ابتدا پنهان است (بازیابی فعال)؛ دانش‌آموز صادقانه انتخاب می‌کند: «فراموش کردم» (بازنشانی مرحله، مرور فردا)، «با تلاش یادم آمد» (همان فاصله) یا «آسان بود» (فاصله بیشتر: ۱، ۳، ۷، ۱۴، ۳۰ روز).
- **گرامر:** ۶ درس با قاعده، جدول مثال، تلفظ و تست فوری با توضیح پاسخ. حال ساده، can/must/should و صفت تفضیلی/عالی هم‌راستا با Prospect 2 هستند؛ گذشته ساده، حال استمراری و آینده تقویتی/فراتر از کتاب‌اند.
- **شنیداری:** ۱۲ تمرین با پخش عادی و آهسته، سؤال درک مطلب و متن شنیداری (Transcript) پس از پاسخ.
- **مکالمه:** ۱۲ جمله با تمرین میکروفون و نمره صادقانه «تطابق گفتار با متن» (تشخیص گفتار مرورگر، نه ارزیابی دقیق تلفظ) + ۴ مکالمه روزمره با پخش صوتی. خودارزیابی به‌عنوان تسلط شمرده نمی‌شود.
- **داستان تعاملی «سیگنال گمشده»:** دانش‌آموز با نام خودش شخصیت اصلی می‌شود؛ در ۲۰ صحنه انتخاب می‌کند و مسیر/پایان با انتخاب او تغییر می‌کند؛ سؤال‌های لغت و گرامر در دل داستان است.
- **تمرین‌های تعاملی:** ۵ تمرین — تطبیق لغت و معنی، حافظه، حدس لغت، جمله‌سازی و چالش زمان‌دار ۶۰ ثانیه‌ای.
- **باشگاه اشتباه‌ها:** هر اشتباه با مهارت، سختی، تعداد تلاش و زمان مرور ذخیره می‌شود. با پاسخ درست **حذف نمی‌شود**؛ به وضعیت «اصلاح‌شده، در انتظار بازآزمایی» می‌رود و فقط پس از بازآزمایی درست از فهرست خارج می‌شود؛ بازآزمایی اشتباه آن را به فهرست فعال برمی‌گرداند.
- **آزمون قبل و بعد:** آزمون ورودی و پایانی هرکدام ۱۵ سؤال. **آزمون پایانی تا قبل از آزمون ورودی قفل است.** نمره کلی، نمره هر مهارت (واژگان/گرامر) و تاریخ هر آزمون ذخیره و تغییر نمره (نمره و واحد درصد، کلی و به تفکیک مهارت) در گزارش نمایش داده می‌شود.
- **پیشرفت من و کارنامه:** امتیاز، سطح، مأموریت، نشان و گزارش یادگیری قابل چاپ شامل تکمیل/تسلط هر مهارت، نتایج مهارتی آزمون‌ها و وضعیت اشتباه‌ها.
- **درباره پروژه:** مسئله، راه‌حل، مبنای علمی، جدول تطبیق با Prospect 2، منابع با لینک و محدودیت‌های صادقانه پروژه.

## طراحی

- تم روشن و رنگی با پایه بنفش (`#6D28D9`)؛ زرد (`#FFD84D`) فقط برای دکمه اصلی و هاله «تمرین بعدی». هر بخش رنگ ساختمان خودش را در شهر، کارت‌ها و عنوان بخش دارد.
- شهر در همان صفحه اول و بالای داشبورد است؛ تیتر، شهر و یک دکمه اصلی («آزمون ورودی را شروع کن») اول دیده می‌شوند و آمار و داشبورد پایین‌ترند.
- ناوبری دسکتاپ گروه‌بندی‌شده (یادگیری / تمرین / سنجش / پروژه) و در موبایل نوار پایین ثابت: شهر، یادگیری، تمرین، سنجش، بیشتر. هر بخش آدرس خودش را دارد (مثل `#vocab`) و دکمه برگشت گوشی به بخش قبلی برمی‌گردد.
- فونت وزیرمتن به‌صورت زیرمجموعه (woff2) داخل خود فایل جاسازی شده تا بدون اینترنت هم همان ظاهر را داشته باشد.
- رابط فارسی راست‌چین (RTL) با اعداد فارسی، واکنش‌گرا برای موبایل و PC، هدف لمسی حداقل ۴۴px، فوکوس قابل مشاهده با صفحه‌کلید و پشتیبانی از `prefers-reduced-motion`.

## منابع و محدودیت‌ها

- کتاب درسی Prospect 2 پایه هشتم — سازمان پژوهش و برنامه‌ریزی آموزشی: https://chap.sch.ir/
- تلفظ و تشخیص گفتار با Web Speech API مرورگر — مستندات MDN: https://developer.mozilla.org/en-US/docs/Web/API/Web_Speech_API
- دسترس‌پذیری بر پایه اصول WCAG: https://www.w3.org/WAI/standards-guidelines/wcag/
- مبنای علمی صف مرور و بازآزمایی: مرور فاصله‌دار و بازیابی فعال.
- **محدودیت‌ها:** داده‌ها فقط در همان مرورگر/دستگاه ذخیره می‌شوند (`localStorage`)؛ حساب کاربری و همگام‌سازی ابری وجود ندارد. نمره مکالمه تطابق گفتار با متن است، نه سنجش دقیق تلفظ. سایت جایگزین رسمی کتاب درسی نیست. اثربخشی باید با اجرای آزمایشی روی ۱۰ تا ۱۵ دانش‌آموز واقعی (پیش‌آزمون، ۵ تا ۷ روز تمرین، پس‌آزمون هم‌سطح و آزمون تأخیری) سنجیده شود و هیچ عدد نمونه‌ای نباید به‌عنوان نتیجه واقعی ارائه شود.

## ویژگی‌های فنی و اجرا

- اکوسیستم چندفایلی و خودکفا (`index.html` + `assets/`) — بدون CDN؛ روی GitHub Pages یا سرور محلی اجرا می‌شود. داده‌های نسخه‌های قبلی به‌صورت خودکار به ساختار جدید مهاجرت می‌کنند.
- اجرای محلی: فایل `index.html` را در مرورگر باز کنید، یا `python3 -m http.server` در پوشه پروژه اجرا کنید.
- انتشار روی GitHub Pages: مخزن عمومی بسازید، `index.html` و `README.md` را آپلود کنید و در Settings ← Pages شاخه `main` و پوشه ریشه را انتخاب کنید. نسخه منتشرشده: https://mashaiiiooob-bot.github.io/lingoland/

## نتیجه مورد انتظار

ابزاری آموزشی که مهارت‌های زبان انگلیسی (لغت، گرامر، شنیداری و مکالمه) و انگیزه دانش‌آموزان پایه هشتم را تقویت کند و پیشرفتشان با آزمون قبل/بعد، داشبورد تکمیل/تسلط و گزارش یادگیری قابل اندازه‌گیری و ارائه باشد.


## v7 — multi-file ecosystem (llV7Ecosystem)

Static multi-file build for GitHub Pages (repo root): `index.html` + `assets/css/*`
(fonts, tokens, layout, components, sections, city, ecosystem, utilities, responsive,
accessibility) + `assets/js/*` (core, data, state, router, vocab, mistakes, grammar,
listening, speaking, story, games, tests, progress, report, capsule, init,
living-vocab, city2d, judge, city3d, ecosystem, motion) + `assets/vendor/*`
(actual GSAP, Lucide, Motion, Three.js + addons, vendored locally — no CDN) +
`assets/fonts/*` (Fontsource Vazirmatn/Inter variable woff2).
Saved-data compatibility preserved: `lingoland2` (schema v2), `lingoland-world-v1`,
`lingoland-judge-demo-v1` (isolated), `lingoland-plan-v6`, capsule IndexedDB
`lingoland-capsule` (on-device only). Rebuild: `python3 build_v7.py`.

## v7 effects/function fix (llV7EffectsFix)

Full mobile (390px) + desktop (1366px) Playwright audit and fix: fixed 3D city
stage collapse/resize loop, judge-demo crash, sentence-world space key, initial
hash routing, Motion section entrance, feedback colors and missing CSS classes,
card tilt/shine, real-data skill chart, replayable counters/hero entrance,
touch+keyboard study-plan drag, capsule state preservation, double-submit
locks, scramble-keep, timed-game cleanup, district subtitles, About demo
buttons, reduced-motion switch stopping canvas/GSAP/Motion/Three, lazy 3D
init, and cache-busting asset URLs (`?v=8`). Saved-data keys/shape unchanged.

## v7 floating top navigation (llV7TopNav)

Removed the desktop left sidebar. Desktop now uses a centered floating glass
pill header with compact icon+label navigation for the main sections and a
«بیشتر» overflow panel for story, mistakes and about. Mobile keeps the 64px
bottom dock; its «بیشتر» sheet contains only the non-dock destinations.
Content reclaims the sidebar width (centered, max 1240px). Hash routing,
active/`aria-current` states, keyboard arrows/Escape/focus return and
reduced-motion behavior are preserved. Changed assets use `?v=10`.

## v7 luxury-minimal delight (llV7LuxuryDelight)

Calm ivory/ink/deep-plum palette with restrained gold, hairline borders,
soft layered shadows, floating glass top navigation (no left sidebar),
64px mobile dock, tactile ripple/press states, magnetic primary controls,
card glass highlight and restrained tilt, signal-wave canvas, sparkles,
points float, animated HUD, feedback pills, mission/badge/level
celebrations, a code-drawn signal-keeper mascot for milestones only,
empty/loading states, scroll reveal and reduced-motion/sound-choice respect.
Changed/new assets use `?v=11`.

### 43 design skills/references — concrete use

Actual packages: GSAP (hero entrance), Three.js + postprocessing addons
(3D city/bloom/vignette), Motion/motiondivision (section/district entrance),
Lucide (line icons), Fontsource (Vazirmatn/Inter), Playwright (390/1366
tests/screenshots), axe-core (WCAG 2A/AA audits).
Native patterns/principles: affectui + affectui.com (polished cards/sheet),
animate-ui (press/switch/spring), bezier-easing (custom curves),
canvas-design (aurora/signal canvas), copywriting (feedback/empty microcopy),
dnd-kit (study-plan drag), emil-kowalski-skills + emilkowalski-skills
(micro-interactions/toast), frontend-design (editorial composition),
gsap-skills (stagger/reduced-motion), impeccable (hierarchy/spacing),
liquid-glass-react (glass header/sheet/cards), magicui (marquee/CTA glow,
restrained), motion-design (timing), motionmaxxing (hero reveal, calmed),
muse-animated-short-film (three-scene city story), number-flow (counters/HUD),
react-bits + reactbits.dev (split eyebrow/highlights), reanimate (signal wave),
recharts (skill chart), remotion (frame-timed counters/celebration),
shadcn-ui (tokens/variants), sonner (toast), storybook (component states in
About), tailwindcss (spacing/breakpoints), taste-skill (anti-template palette),
ui-toolkit (unified local toolkit), ui-ux-pro-max (UX hierarchy),
design.recordmee.com (layout/interaction reference), 3d.recordmee.com
(3D city reference), lounchpad.com (identity restraint), cta.gallery
(primary CTA), landingfolio.com (landing structure), tympanus.net/codrops
(arc/grain creative details).

### 15 alive-UI repos — idea mapping

recordmee.com: living 3D city. motion-canvas: signal-wave canvas scene.
gifenc: not used directly; GIF export is unnecessary weight for learning.
motiondivision: actual Motion package entrances. CreateJS Tween: local
tween utility/easing. remotion: frame-timed counters/celebrations.
two.js: lightweight 2D signal drawing pattern. lottie: vector sparkles/
keeper instead of heavy animation files. ola: smooth interpolation for
HUD/tilt/magnetic controls. ManimCommunity: animated chart/counter rhythm.
konva: capped interactive canvas overlay pattern. blender: 3D city depth/
material restraint (no Blender asset pipeline needed).
jeremyckahn/sh…: link truncated in the post, not guessed or claimed.
lume: city/nav as living components. juliangarnier/…: link truncated;
only generic tween/easing idea applied locally, package not claimed.

### 7 libraries — idea mapping

affectui.com: micro-interactions. grainient.supply: subtle grain and
restrained gradients. bencho.dev: tabular, benchmark-like stat polish.
horizonx.so: layered horizon depth in hero/city. transitions.dev: view,
sheet and feedback transitions. uiarc.dev: arc geometry in district/empty
states. boardui.com: calm board organization for dashboard/missions/cards.

Stickman Studio / 3D toon ideas: translated into a minimal code-drawn
signal-keeper line mascot that appears only for milestones; no childish
permanent mascot and no untrusted code execution.


## v7 designer resources (llV7DesignerResources)

19 resources applied as ideas only, no copied code/assets: designbookmark.com
(curated landing hierarchy), slidshift.com (presentation rhythm), neaticons.com
+ icones.js.org + svgrepo.com (consistent 1.8px line icons, no new icon assets),
shotreel.app + djectstudio.com (framed dashboard preview), tweakcn.com
(semantic theme tokens), lapa.ninja (landing composition), huemint.com +
colorhunt.co (harmonious ivory/plum/gold palette and accessible muted text),
easings.net + animista.net (named quint/expo/quart/back easings, Doherty-fast
view transitions), collletttivo.it (type restraint/measure), lawsofux.com
(Fitts 48px targets, Hick restraint, Von Restorff primary CTA, Jakob top nav,
Zeigarnik progress, peak-end feedback), checklist.design (focus, contrast,
reduced-motion, touch and hierarchy QA), blobmaker.app (organic hero blob),
storyset.com (restrained empty-state illustration language, no stock asset),
squoosh.app (asset economy: local woff2, no raster images, content-visibility).
Changed asset uses `?v=12`.

## v7 caption fix (llV7CaptionFix)

The bilingual judge-tour caption (`#ll-caption`) was appended unstyled at the
end of `<body>`, flush with the viewport edge, so its first glyph could clip
on desktop. It is now a padded, wrapping, centered glass caption fixed clear
of the viewport edges and the mobile dock, and judge-panel text wraps without
clipping at its inline start. No features, content, or stored data changed.

## v7 city redesign (llV7CityRedesign)

Deep redesign of the 3D signal city with a small core skill set used properly:
actual Three.js (physical clearcoat stone, gold cornices, island plaza with
rings/trees/lamps/moon, additive signal beams, layered mistake mist, bloom),
actual GSAP (staggered building rise), actual Lucide-style line icons in a
liquid-glass control bar, dusk gradient sky with stars, ivory glass labels
clamped inside the stage (no clipped labels), compact icon controls on
mobile, and explicit RTL-safe padding for the judge panel caption line.
Changed assets use `?v=14`. No features, content, or stored data changed.
