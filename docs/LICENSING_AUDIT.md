# تدقيق الترخيص والملكية الفكرية

تاريخ التدقيق: 2026-10-28. قراءة فقط: لم يُحذف ولم يُعدَّل أي إشعار ترخيص أو حقوق نشر موجود.

هذا المستند يسجّل ما هو مكتوب داخل المستودع. ليس رأيًا قانونيًا، ولا يُعلن أن استخدامًا معيّنًا مباح أو محظور. الخانات التي تقول «يحتاج تحققًا» تعني أن النص داخل المستودع لا يكفي للحسم.

**تعارض مع فحص التخطيط:** `scripts/check_docs_layout.py` يسمح في جذر `docs/` فقط بـ `README.md` و`glossary.md` و`events-catalog.md` و`modules-catalog.md`. هذا الملف وُضع هنا لأن مرحلة التدقيق طلبت المسار `docs/LICENSING_AUDIT.md` صراحة. تشغيل فحص التخطيط سيفشل إلى أن يُضاف الملف إلى القائمة المسموحة أو يُنقل إلى `docs/technical/`. لم يُغيَّر الفاحص في هذه المرحلة.

## طريقة القراءة

- قُرئ `LICENSE` و`frontend/LICENSE` بالكامل.
- قُرئ رأس `backend/pyproject.toml`. البحث عن السلسلة `license` في `backend/uv.lock` أعاد صفر نتائج.
- حقول `license` في `frontend/package-lock.json` موجودة (أكثر من ألف ظهور). الجدول أدناه يقتصر على التبعيات المباشرة التي ظهرت في هذا المسح، لا على شجرة npm كلها.
- لم تُجلب صفحات PyPI أو npm أو تراخيص صور Docker من الشبكة. غياب حقل الترخيص لا يُفسَّر على أنه إباحة تجارية.

## وقائع جوهرية في رخصة الجذر

الملف `LICENSE` هو نص Business Source License 1.1 كاملًا.

| البند | النص الموجود في الملف |
| --- | --- |
| المرخّص | Dentared Odontology Services S.L. |
| العمل المرخّص | DentalPin |
| حقوق النشر | `(c) 2026 Dentared Odontology Services S.L. and contributors` |
| تاريخ التغيير | `Four years from the date the Licensed Work is published` — لا تاريخ تقويمي داخل المستودع |
| رخصة التغيير | Apache License, Version 2.0 |
| حقوق نص الرخصة | `(c) 2017 MariaDB Corporation Ab, All Rights Reserved` |
| العلامة على اسم الرخصة | `"Business Source License" is a trademark of MariaDB Corporation Ab` |

منح الاستخدام الإضافي، كما هو مكتوب في الأسطر 7–10:

```text
Additional Use Grant: You may make production use of the Licensed Work,
provided that you do not use it to provide a commercial Software-as-a-Service
(SaaS) offering for dental clinic management where the primary value is
substantially derived from the Licensed Work.
```

إشارات قيد أخرى مكتوبة في الملف نفسه، من دون استنتاج ما إذا كان نشر عيادة سورية بعينها يندرج تحتها:

- الأسطر 20–22: الرخصة «is not an Open Source license».
- الأسطر 46–48: الحق الممنوح يشمل النسخ والتعديل والأعمال المشتقة وإعادة التوزيع و«non-production use»، والاستخدام الإنتاجي مشروط بالمنح الإضافي.
- الأسطر 50–53: في تاريخ التغيير، أو في الذكرى الرابعة لأول توزيع علني لتلك النسخة، أيهما أسبق، تسري Change License وتنتهي حقوق الفقرة السابقة.
- الأسطر 55–58: الاستخدام غير المطابق يتطلب شراء رخصة تجارية من المرخّص أو الجهات التابعة أو الموزعين المعتمدين، أو الامتناع عن الاستخدام.
- الأسطر 60–63: الرخصة تنطبق على النسخ الأصلية والمعدّلة والأعمال المشتقة، وبشكل منفصل لكل إصدار، وقد يختلف تاريخ التغيير بين الإصدارات.
- الأسطر 65–66: «You must conspicuously display this License on each original or modified copy of the Licensed Work.»
- الأسطر 70–72: الاستخدام المخالف ينهي الحقوق تلقائيًا للإصدار الحالي ولكل الإصدارات الأخرى.
- الأسطر 74–76: الرخصة لا تمنح حقًا في أي علامة أو شعار للمرخّص أو الجهات التابعة.

إنشاء مستودع خاص، أو تغيير اسم المنتج، أو إعادة كتابة الواجهة، أو تشغيل نسخ منفصلة، غير مذكور في النص بوصفه مسقطًا لهذه البنود. ما إذا كان تشغيل المنتج لعيادات في سوريا «SaaS تجاريًا» بالمعنى المكتوب أعلاه سؤال لم يُحسم من الملفات.

الأسطر 27–42 إشعار تنظيمي إسباني عن Veri*Factu / «productor del SIF». هو جزء من ملف `LICENSE`، وليس معرف SPDX ثانيًا. النص يقول إن دور المنتج لا ينتقل مع الشيفرة، وإن من ينشر البرنامج ويشغّله لإصدار فواتير حقيقية في إسبانيا هو المسؤول. هذا وصف مكتوب في المستودع، لا فتوى عن القانون الإسباني.

## تعارض صياغة داخل المستودع

`backend/pyproject.toml` السطر 8 يصف المشروع بأنه «Open source dental clinic management software». `LICENSE` الأسطر 20–22 تقول إن BSL ليست رخصة مفتوحة المصدر. `docs/adr/` وملفات README الجذرية تتحدث أيضًا عن المصدر المفتوح وعن التحويل إلى Apache 2.0 بعد أربع سنوات. README الإنجليزي يلخّص منح الاستخدام باختصار أسقط عبارة «where the primary value is substantially derived from the Licensed Work». النص الكامل في `LICENSE` هو المرجع الموجود في المستودع، لا الملخصات.

`frontend/LICENSE` رخصة MIT لصالح «Copyright (c) 2025 Nuxt UI Templates»، وتشترط إدراج إشعار حقوق النشر وإشعار الإذن في كل النسخ أو الأجزاء الجوهرية. `frontend/README.md` ما زال يصف المشروع كقالب Nuxt UI Templates. أي الرخصتين تحكم ملفات الواجهة الحالية — BSL الجذر أم MIT القالب — غير محسوم من وجود الملفين معًا.

## الجدول

خانة «الإبقاء على الإشعار» تسجّل ما يقوله النص إن وُجد. «سؤال» تعني أن المستودع لا يثبت طريقة العرض المطلوبة عند التوزيع.

| المكوّن | الترخيص أو الإشعار | صاحب الحق إن ظهر في المستودع | الإبقاء على الإشعار | إشارات تقييد الاستخدام التجاري أو إعادة التوزيع | المتابعة | المصدر |
| --- | --- | --- | --- | --- | --- | --- |
| العمل ككل (DentalPin) | BSL 1.1؛ رخصة التغيير Apache-2.0؛ تاريخ التغيير غير مقوَّم | Dentared Odontology Services S.L. and contributors، 2026 | النص يلزم بعرض هذه الرخصة على كل نسخة أصلية أو معدّلة (أسطر 65–66). كيفية العرض عند بناء خاص سؤال تطبيقي | «not an Open Source license»؛ قيد SaaS لإدارة عيادات الأسنان حين تكون القيمة الأساسية مستمدة إلى حد كبير من العمل المرخّص؛ وإلا شراء رخصة تجارية أو الامتناع؛ لا حق في العلامة أو الشعار | تحديد تاريخ أول نشر علني لكل إصدار يُوزَّع؛ مراجعة بشرية للمنح الإضافي قبل أي عرض تجاري لعيادات أخرى | `LICENSE` |
| نص رخصة BSL نفسه | حقوق على نص الرخصة، منفصلة عن العمل | MariaDB Corporation Ab، 2017؛ «All Rights Reserved»؛ الاسم علامة لـ MariaDB | الإشعار موجود داخل `LICENSE` الذي يُعرض مع العمل. شروط إعادة نشر نص الرخصة لدى MariaDB غير موجودة كملف مستقل هنا | «All Rights Reserved» على نص الرخصة | التحقق من شروط MariaDB لإعادة نشر نص BSL 1.1 | `LICENSE` أسطر 24–25 |
| إشعار Veri*Factu داخل `LICENSE` | إشعار مسؤولية منظم، لا حقل SPDX | المرخّص والمساهمون «do not act as producer» للنشرات التي لا يشغّلونها | السؤال مفتوح لأنه جزء من الملف الذي يُعرض | المشغّل هو «productor del SIF» للفواتير الإسبانية الحقيقية | مراجعة تنظيمية منفصلة عن SPDX. غير ذي صلة بعيادة لا تصدر فواتير إسبانية، ما دام النص باقيًا في الملف | `LICENSE` أسطر 27–42؛ `backend/app/modules/verifactu/README.md` |
| واجهة `frontend/LICENSE` | MIT | Nuxt UI Templates، 2025 | نص MIT يشترط الإبقاء على الإشعار في النسخ والأجزاء الجوهرية، إن انطبقت هذه الرخصة | MIT تسمح بالبيع مع الإبقاء على الإشعار. هذا يتعارض ظاهرًا مع قيد SaaS في BSL. التعارض غير محسوم هنا | جرد الملفات المشتقة من القالب مقابل كود DentalPin قبل حذف `frontend/LICENSE` أو دمجه | `frontend/LICENSE`؛ `frontend/README.md` |
| `frontend/package.json` | حقل `license` غير موجود | غير مذكور | لا يُستنتج شيء من الغياب | لا قيد مكتوب في البيان | عدم معاملة الغياب كإباحة | `frontend/package.json` |
| `docs/portal/package.json` | حقل `license` غير موجود. القفل يذكر vitepress وmarkdown-it كـ MIT | غير مذكور في البيان | شرط MIT للحزم المقفلة سؤال إلى أن يُقرأ نص الإشعار المرفق بالحزمة | لا قيد في حقل القفل لهاتين الحزمتين المباشرتين | قراءة إشعار كل حزمة عند `npm ci` | `docs/portal/package.json`؛ `docs/portal/package-lock.json` |
| تبعيات npm المباشرة للواجهة | معرفات في القفل، لا نصوص الرخص: `@nuxt/ui` 4.6.0 MIT؛ `nuxt` 4.4.2 MIT؛ `@nuxtjs/i18n` 9.5.6 MIT؛ `tailwindcss` 4.2.2 MIT؛ `marked` 18.0.5 MIT؛ `isomorphic-dompurify` 3.16.0 MIT؛ `nprogress` 0.2.0 MIT؛ `vue-draggable-plus` 0.6.1 MIT؛ `@iconify-json/lucide` 1.2.100 ISC؛ `@fontsource-variable/cairo` 5.3.0 OFL-1.1؛ `@fontsource-variable/inter` 5.2.8 OFL-1.1. أدوات التطوير: `typescript` 5.9.3 Apache-2.0؛ `@playwright/test` 1.59.1 Apache-2.0؛ `eslint` 10.1.0 MIT؛ `vitest` 3.2.4 MIT | صاحب الحق غير مذكور في صف القفل؛ المعرف فقط | نصوص OFL وMIT وApache وISC غير مضمَّنة كملفات في الشجرة. الإبقاء المطلوب عادةً في تلك الرخص سؤال إلى أن تُستخرج ملفات NOTICE من `node_modules` | لا قيد تجاري ظاهر في حقول التبعيات المباشرة هذه. المعرف وحده لا يكفي للقول إن الاستخدام التجاري مباح | استخراج الإشعارات من الحزم المثبّتة قبل أي توزيع للبناء | `frontend/package-lock.json` |
| تبعيات npm غير مباشرة ذات معرف غير اعتيادي | من حقول القفل: `dompurify` 3.4.8 `(MPL-2.0 OR Apache-2.0)`؛ `lightningcss` 1.32.0 `MPL-2.0`؛ `node-forge` 1.4.0 `(BSD-3-Clause OR GPL-2.0)`؛ `caniuse-lite` `CC-BY-4.0`؛ `spdx-exceptions` `CC-BY-3.0` | غير مذكور هنا | سؤال. الاختيار في الرخص المزدوجة غير موثّق في المستودع | ظهور `GPL-2.0` كطرف في رخصة مزدوجة لـ `node-forge` يحتاج قراءة نص الاختيار، لا افتراض أن الطرف BSD هو الساري | تأكيد أي طرف يُختار عند التوزيع؛ قراءة نص MPL للربط الثابت | `frontend/package-lock.json` |
| `tosource` و`vaul-vue` | حقل `license` غائب في القفل حسب مسح هذه المرحلة | غير معروف من المستودع | لا يُستنتج شيء من الغياب | غير معروف | التحقق من سجل الحزمة قبل التوزيع | `frontend/package-lock.json` |
| تبعيات بايثون المباشرة وغير المباشرة | غير معلنة في المستودع. أمثلة إصدارات مقفلة من المسح: fastapi 0.141.1، sqlalchemy 2.0.52، uvicorn 0.52.4، weasyprint 69.0، cryptography 50.0.1، python-jose 3.5.0، sentry-sdk 2.69.1، pillow 12.3.0، babel 2.18.0، apscheduler 3.11.3، pydantic 2.13.5، asyncpg 0.31.0، alembic 1.19.1. القائمة الكاملة في `uv.lock` (نحو 102 حزمة) | غير معروف من المستودع | سؤال حتى تُقرأ رخصة كل إصدار مقفول | لا اقتباس ممكن من المستودع. الغياب ليس إباحة | قراءة حقل license أو classifiers من كل sdist مطابق للقفل | `backend/pyproject.toml`؛ `backend/uv.lock` |
| كود التطبيق `.py` / `.vue` / `.ts` | لا ترويسات `Copyright` ولا `SPDX-License-Identifier` في الشجرة التي فُحصت | يُنسب العمل ككل في `LICENSE` فقط | هل عرض `LICENSE` في الجذر يفي بعبارة «conspicuously display» سؤال | قيد BSL على العمل ككل، لا على ملف بعينه | عدم إضافة ترويسات تزيل الإشعار الأصلي أو تستبدله | شجرة `backend/` و`frontend/` |
| شعارات SVG | لا تعليق ترخيص داخل الملفات. `aria-label` هو DentalPin | غير مذكور في SVG. BSL تنفي منح حق العلامة | سؤال | أسطر 74–76 من `LICENSE` | توثيق صاحب الرسم قبل إعادة استخدام الشعار أو استبداله. عدم الادعاء بملكية الشعار الحالي | `frontend/public/favicon.svg`؛ `logo-icon.svg`؛ `logo-horizontal.svg`؛ `logo-mark.svg` |
| خطوط Fontsource (Inter وCairo) | OFL-1.1 في القفل فقط. لا ملفات `.ttf` / `.otf` / `.woff` في الشجرة؛ الاستيراد من الحزمة | غير مذكور في المستودع | نص OFL غير مضمَّن هنا. OFL عادةً تُبقي الإشعار؛ التحقق عند التثبيت | المعرف إشارة، لا نص الرخصة | التأكد أن الحزمة المنشورة تحمل `OFL.txt` داخل `node_modules` قبل التوزيع | `frontend/package-lock.json`؛ `frontend/app/assets/css/main.css` |
| أيقونات Lucide عبر Iconify | ISC في القفل | غير مذكور | سؤال | المعرف ISC فقط | إبقاء إشعار ISC عند توزيع الأيقونات المضمَّنة في البناء | `@iconify-json/lucide` في `frontend/package-lock.json` |
| `imaging_ai` | إشعار داخلي: nnU-Net Apache-2.0؛ أوزان DentalSegmentator CC-BY-4.0؛ كود dental-pano-ai MIT؛ ultralytics AGPL-3.0؛ أوزان S3 «carries no stated terms» | الإشعار يقول إن الكود غير منسوخ إلى المستودع | الإشعار يطلب الإبقاء على الإسناد هنا. الالتزام عند التشغيل الفعلي سؤال | «License warning: the S3 weights tarball carries no stated terms»؛ «treat pano runs as evaluation-only» | عدم تفعيل التشغيل الإنتاجي لأوزان pano قبل تأكيد رخصتها. AGPL لـ ultralytics تخص بيئة خارج الصورة حسب الإشعار | `backend/app/modules/imaging_ai/NOTICE.md` |
| OHIF | غير موجود في الشجرة الحالية. سجل `imaging_viewer` يذكر بناءً سابقًا ثم استبداله | لا ملف إشعار حالي | لا إشعار OHIF قائم ليُحذف | لا نص رخصة OHIF في الشجرة | التأكد عند توزيع تاريخ git ألا تُشحن أصول `dist` قديمة غير متتبعة | `backend/app/modules/imaging_viewer/` (لا `NOTICE.md`؛ لا مجلد `frontend/public/ohif/`) |
| CDT / X12 | غير مشحون حسب ADR 0035. الاقتباسات عن رخصة ADA وX12 موجودة في الوثيقة فقط | ADA لـ CDT؛ X12 حسب الاقتباس في ADR | لا محتوى مرخّص في المستودع حسب ADR | اقتباس ADR: إعادة توزيع CDT وحدها غير مسموحة | إن بُني لاحقًا مرمّز مطالبات أمريكي، مراجعة نص الرخصة الأصلي. ADR لا يغني عنه | `docs/adr/0035-united-states-dental-claims-and-hipaa-position.md` |
| صور Docker وخطوط النظام | غير موجودة كنصوص رخصة في المستودع | غير معروف من المستودع | سؤال خارجي | لا نص | التحقق من تراخيص Debian/Alpine للصورة، وPostgreSQL، وCaddy، وnginx، وNoto، وuv | `backend/Dockerfile` (`python:3.11-slim` مثبت بملخص، `fonts-noto-core`، `ghcr.io/astral-sh/uv:0.12.9`)؛ `frontend/Dockerfile` و`frontend/Dockerfile.prod` (`node:22-alpine` مثبت بملخص)؛ `docs/portal/Dockerfile` (`nginx:alpine` بلا ملخص)؛ `docker-compose.yml` (`postgres:15-alpine`)؛ `docker-compose.prod.yml` (`caddy:2-alpine` وصور `ghcr.io/dentalpin/...`)؛ `monitoring/uptime-kuma.coolify.yml` (`louislam/uptime-kuma:1`) |
| مراجع خارجية ممسوحة | جدول في وثيقة تصميم، ليست ملفات رخصة مضمَّنة | أسماء مشاريع في الجدول كمرجع فقط | الوثيقة تقول: MIT/Apache مع الإشعار؛ GPL أو بلا رخصة يعني عدم النسخ | «no license file = all rights reserved = no code copied» | إعادة التحقق؛ التاريخ المكتوب 2026-09-03. الوثيقة لا تثبت أن الكود نُسخ أو لم يُنسخ | `docs/technical/external-repos-sweep.md` |
| مساهمات | `CONTRIBUTING.md` يقول إن المساهمات تُرخَّص تحت BSL 1.1. ADR يذكر CLA والملف غير موجود في الشجرة | المساهمون مذكورون إجمالًا في سطر حقوق `LICENSE` | سؤال | «Prohibited to host as a competing commercial SaaS» صياغة في دليل المساهمة، أضيق من جملة المنح الحرفية | عدم معاملة دليل المساهمة كبديل عن `LICENSE` | `CONTRIBUTING.md`؛ `LICENSE` |

## أسئلة لم تُحسم من الملفات

1. هل تشغيل المنتج لعيادات سورية، باسم مستقل، يقع داخل منح الاستخدام الإضافي أم خارجه؟
2. ما التاريخ التقويمي لأول نشر علني لكل إصدار سيُوزَّع، ومتى تسري Apache-2.0 على ذلك الإصدار؟
3. أي رخصة تحكم ملفات الواجهة: BSL الجذر أم MIT في `frontend/LICENSE`؟
4. ما رخصة كل إصدار مقفول في `uv.lock`؟ الحقل غير موجود في القفل.
5. هل تُوزَّع إشعارات OFL وMIT وApache وISC وMPL مع بناء الواجهة؟
6. هل إبقاء `LICENSE` في جذر المستودع يفي بواجب العرض البارز على النسخة المعدّلة؟
7. من يملك رسم الشعارات في `frontend/public/`، وهل استخدامها بعد تغيير الاسم ما زال «استخدامًا لعلامة المرخّص»؟
8. رخصة أوزان pano على S3، كما يحذّر `imaging_ai/NOTICE.md`.

## ما لم يُفعل

لم تُحذف إشعارات. لم تُعدَّل `LICENSE` ولا `frontend/LICENSE` ولا `NOTICE.md`. لم تُجلب تراخيص من سجلات الحزم. لم يُعلَن أن حزمة بلا حقل ترخيص آمنة للاستخدام التجاري.
