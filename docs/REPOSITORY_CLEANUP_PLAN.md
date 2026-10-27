# خطة تنظيف المستودع

تاريخ التدقيق: 2026-10-28. نُفّذ في اليوم نفسه ما صُنّف «آمن بعد التأكيد»: ترجمات README الجذر، `CODE_OF_CONDUCT.md`، `FUNDING.yml`، `.github/workflows/health.yml`، `frontend/.github/workflows/ci.yml`، `monitoring/uptime-kuma.coolify.yml`، وسكربتات العرض وDPMF. الصفوف أدناه تبقى سجل القرار. لا تُعاد محاولة حذف ما أُبقي.

التصنيفات:

- **آمن بعد التأكيد:** لا مرجع من CI أو Docker أو الاختبارات أو بوابة الوثائق. يبقى قرار الحذف بشريًا.
- **إبقاء:** الحذف يكسر بناءًا أو اختبارًا أو تشغيلًا أو سجل إصدار.
- **استبدال بتوثيق خاص:** الملف ما زال لازمًا كدور (صفحة أمان، دليل مساهمة، قالب طلب سحب)، ونص DentalPin الحالي لا يناسب المنتج السوري.
- **يحتاج تحقيقًا:** الملف مربوط بنقطة دخول أو كتالوج أو اختبار، حتى لو لم تُثبَّت الوحدة لعيادة سورية.

**تعارض مع فحص التخطيط:** هذا الملف و`docs/LICENSING_AUDIT.md` موضوعان في جذر `docs/` لأن مرحلة التدقيق طلبت هذين المسارين. `scripts/check_docs_layout.py` (`ROOT_FILES_ALLOWED`) سيرفضهما. قبل أي دمج، إما إضافتهما إلى القائمة المسموحة أو نقلهما إلى `docs/technical/`. هذا الصف نفسه مصنّف «يحتاج تحقيقًا» إلى أن يُختار أحد المسارين. لا يُحذف الفاحص لتمرير الملفين.

## ما لا يُحذف لمجرد أنه ليس سوريًا

وحدات الضرائب والفوترة القُطرية اختيارية (`auto_install: False`، `removable: True`) ومسجّلة في `backend/pyproject.toml` تحت مجموعة الدخول `dentalpin.modules`، وموجودة في `frontend/modules.json` حيث للوحدة واجهة. وظيفة CI `modules-json-freshness` ترفض انحراف `modules.json`. `backend/scripts/check_docs_coverage.py` يثبت المحليتين `en` و`es`. حذف مجلد وحدة دون فك هذا السلسلة يكسر CI حتى لو العيادة لن تثبّتها.

| الوحدة | ما تثبته الملفات | التصنيف |
| --- | --- | --- |
| `verifactu` | إسبانيا (AEAT). `depends`: billing, catalog. غير قابلة للحذف من الواجهة بعد إرسال سجلات مالية. اختبارات تحت `backend/tests/modules/verifactu/`. أدلة `docs/user-manual/{en,es}/verifactu/`. إشعار في `LICENSE` أسطر 27–42 | يحتاج تحقيقًا. الترك غير المثبَّت هو المسار الآمن |
| `sdi_it` | إيطاليا (FatturaPA/SDI). `depends`: billing. نقطة دخول وطبقة واجهة واختبارات `backend/tests/modules/sdi_it/` | يحتاج تحقيقًا |
| `sistema_ts` | إيطاليا. `depends`: billing, patients, catalog, payments. لا يستورد `sdi_it` في `depends` | يحتاج تحقيقًا |
| `nav_online` | المجر. `depends`: billing. مهمة مجدولة `nav_online_submissions` في `backend/app/core/scheduler.py` فقط إن كانت الوحدة نشطة | يحتاج تحقيقًا |
| `india_gst` | الهند. `depends`: billing, catalog. `backend/scripts/seed_demo.py` يستوردها عند `--country in` أو لغات `ta` / `te` / `hi` | يحتاج تحقيقًا. البذرة الإسبانية في CI (`scripts/seed-demo.sh --lang es`) لا تمر من هذا الفرع |
| `razorpay` | الهند. `depends`: `payment_gateways`. حذفها دون `payment_gateways` يترك بوابة دفع بلا مزوّد هندي، والعكس يكسر البيان | يحتاج تحقيقًا |

`payment_gateways` و`suppliers` و`supplier_items` و`supplier_ratings` و`inventory_reorder` و`gdpr` و`integrations` بلا طبقة Nuxt، وهي نقاط دخول. `razorpay` يعتمد `payment_gateways`. أوامر الشراء تعتمد `suppliers`. لا تُحذف لغياب `frontend/nuxt.config.ts`.

الوحدات الرسمية غير القابلة للإزالة (`removable` الافتراضي أو المصرّح به كـ false) — patients، agenda، billing، catalog، odontogram، وما يجاورها في الجدول المعماري — جزء من منتج العيادة. إبقاؤها هو الافتراض.

## ملفات المجتمع والصفحة الرئيسية

| المسار | التصنيف | الدليل | الأثر إن حُذف الآن |
| --- | --- | --- | --- |
| `README.md` | استبدال بتوثيق خاص | صفحة المستودع. الشارات تشير إلى `README.*.md`. يذكر سكربتات البذرة. بوابة VitePress تقرأ `docs/` (`docs/portal`) ولا تبني من README الجذر. CI لا يفحص نصه | تختفي تعليمات الإقلاع. يُعاد كتابته للمنتج السوري مع الإبقاء على الإحالة إلى `LICENSE` كما هو |
| `README.de.md` `README.es.md` `README.fr.md` `README.hi.md` `README.hu.md` `README.it.md` `README.pl.md` `README.pt.md` `README.ta.md` `README.te.md` | آمن بعد التأكيد | ترجمات الصفحة نفسها. المراجع المتبادلة داخل ملفات README. لا CI ولا Docker ولا بوابة | تُحذف الشارات من `README.md` في الالتزام نفسه حتى لا تبقى روابط مكسورة |
| `CONTRIBUTING.md` | استبدال بتوثيق خاص | مذكور من README و`MAINTAINERS.md` و`.github/CODEOWNERS` | كسر روابط إلى أن يُستبدل النص |
| `CODE_OF_CONDUCT.md` | آمن بعد التأكيد | Contributor Covenant. مذكور من `CONTRIBUTING.md`. GitHub يعرضه إن وُجد. لا CI | يُحدَّث الرابط في دليل المساهمة إن بقي |
| `SECURITY.md` | استبدال بتوثيق خاص | يحيل إلى `github.com/dentalpin/dentalpin/security/advisories`. محمي في CODEOWNERS. `ISSUE_TEMPLATE/config.yml` يشير للمسار نفسه | صفحة الأمان في GitHub تضيع. تُستبدل جهة الإبلاغ ولا يُحذف الدور |
| `MAINTAINERS.md` | استبدال بتوثيق خاص | أسماء ومقابض upstream. مذكور من `CONTRIBUTING.md` | صفحة مراجعين ليست لفريق المنتج الجديد |
| `COLLABORATORS.md` | استبدال بتوثيق خاص | سياسة DentalPin / Dentaltix. مذكور من `MAINTAINERS.md` فقط | نص مجتمع المنظمة الأصلية |
| `.github/CODEOWNERS` | استبدال بتوثيق خاص | مالكو مسارات لحسابات upstream، ومنها `LICENSE` و`SECURITY.md` | مراجعات GitHub الإجبارية تبقى مربوطة بتلك الحسابات إن فُعّلت حماية الفروع |
| `.github/FUNDING.yml` | آمن بعد التأكيد | `custom: https://www.dentalpin.com/en/pricing`. لا مراجع في الكود أو CI | يختفي زر الرعاية |
| `.github/ISSUE_TEMPLATE/bug_report.yml` | استبدال بتوثيق خاص | نقاشات `dentalpin/dentalpin` و`t.me/dentalpin` | القوالب تبقى باسم المنظمة الأصلية |
| `.github/ISSUE_TEMPLATE/feature_request.yml` | استبدال بتوثيق خاص | وصف DentalPin ورابط الكتالوج | نفس الأثر |
| `.github/ISSUE_TEMPLATE/config.yml` | استبدال بتوثيق خاص | يعطّل issues الفارغة ويحوّل الأمان إلى DentalPin | نفس الأثر |
| `.github/PULL_REQUEST_TEMPLATE.md` | استبدال بتوثيق خاص | قائمة الفحص (ruff، lint، Conventional Commits) مفيدة. الترويسة باسم DentalPin | الإبقاء على الفحص وتغيير الاسم |
| `CHANGELOG.md` | إبقاء | `.github/workflows/release.yml` يقص قسم الإصدار إلى ملاحظات GitHub Release | إصدار بلا ملاحظات، وضياع سجل الترقية من 2.9.0 وما قبله |
| `LICENSE` | إبقاء | واجب العرض في الأسطر 65–66. لا يُعاد كتابته ولا يُستبدل في هذه الخطة | مخالفة لنص الرخصة كما هو مكتوب، وهذا سؤال قانوني لا يُحسم هنا |
| `frontend/LICENSE` | إبقاء إلى أن يُحسم تعارض MIT/BSL | إشعار Nuxt UI Templates | حذفه قبل الجرد يزيل إشعارًا قائمًا |
| `backend/app/modules/imaging_ai/NOTICE.md` | إبقاء | إسناد nnU-Net وأوزان DentalSegmentator وتحذير أوزان S3 | حذف الإسناد يخالف ما يقوله الإشعار نفسه |
| `CLAUDE.md` | استبدال بتوثيق خاص لاحقًا، لا حذفًا أعمى | عقد العمل للوكلاء: الوحدات، RBAC، سياسة `docs/`. يشير إلى سكربتات حية | حذفه يفقد تعليمات الوحدات. يُحدَّث الاسم والروابط بعد قرار المنتج |

`GOVERNANCE.md` غير موجود. لا ملفات Grafana أو Prometheus. لا `.pre-commit-config.yaml` ولا Husky.

## التكامل المستمر والمراقبة

| المسار | التصنيف | الدليل | الأثر |
| --- | --- | --- | --- |
| `.github/workflows/ci.yml` | إبقاء | ruff، `uv lock --check`، pytest، دورة Alembic، اختبارات شرق UTC، manifests، `modules.json`، صورة Node، الكتالوجات، `scripts/check_docs_layout.py`، بوابة VitePress، ESLint، vue-tsc، Vitest، ثم E2E مع `scripts/seed-demo.sh --lang es` | المستودع يفقد بوابة الدمج |
| `.github/workflows/release.yml` | يحتاج تحقيقًا | بناء صور GHCR لمعماريتين ونشر Release من `CHANGELOG.md`. اسم الصورة من `github.repository` | الحذف يوقف نشر الصور. يُبقى إن بقي التوزيع بالصور |
| `.github/workflows/health.yml` | آمن بعد التأكيد | فحص يومي لسحب `ghcr.io/<repo>-backend` و`-frontend:latest`. التعليق يذكر `status.dentalpin.com`. لا يستدعيه Compose | إن لم تُنشر `:latest`، الكرون يفشل ويفتح issues |
| `frontend/.github/workflows/ci.yml` | آمن بعد التأكيد | قالب pnpm. GitHub يشغّل فقط `.github/workflows` في الجذر. الجذر يستخدم npm (`frontend/package-lock.json`) | لا أثر على CI الفعلي |
| `monitoring/uptime-kuma.coolify.yml` | آمن بعد التأكيد | Compose منفصل. غير مضموم في `docker-compose.yml` ولا `docker-compose.prod.yml` ولا `docker-compose.coolify.yml` | تختفي وصفة صفحة الحالة |
| تكامل Sentry | إبقاء | `SENTRY_DSN` في `backend/app/config.py` و`backend/app/main.py` و`backend/app/core/log_context.py`. اختبارات `backend/tests/test_error_tracking.py` و`backend/tests/test_env_unknown_keys.py`. الأمثلة `.env.example` و`.env.prod.example` وملفات Compose الإنتاجية. التفعيل فقط عند تعيين المتغير | إزالة الحزمة تكسر الاختبارات. الإبقاء اختياريًا سليم |

## سكربتات وأدوات

| المسار | التصنيف | الدليل | الأثر |
| --- | --- | --- | --- |
| `scripts/check_docs_layout.py` | إبقاء | وظيفة `docs-layout` في `ci.yml`. موثّق في `docs/README.md` و`CLAUDE.md` | CI التوثيق يسقط |
| `scripts/reset-db.sh` | إبقاء | `CLAUDE.md`، README، `scripts/setup-demo.sh`، `scripts/e2e-fresh.sh`، `docs/user-manual/{en,es}/demo.md` | تضيع إعادة تهيئة قاعدة التطوير |
| `scripts/seed-demo.sh` | إبقاء | خطوة E2E في `ci.yml`. يغلّف `backend/scripts/seed_demo.py` | E2E بلا بيانات |
| `scripts/setup-demo.sh` | إبقاء | reset ثم seed. README وأدلة `demo.md` | يختفي أمر التجهيز الواحد |
| `scripts/e2e.sh` | إبقاء | غلاف Playwright المحلي. CI يشغّل Playwright داخل workflow ولا يستدعي هذا الملف بالضرورة، والوثيقة `docs/technical/e2e-testing.md` تشير إليه | يضيع التشغيل المحلي |
| `scripts/e2e-fresh.sh` | إبقاء | قاعدة نظيفة ثم `e2e.sh`. مذكور في دليل E2E | يضيع مسار القاعدة النظيفة |
| `scripts/dentalpin-reset-demo.sh` و`scripts/dentalpin-reset-demo.cron` | آمن بعد التأكيد | كل ملف يذكر الآخر. لا CI ولا Compose ولا `docs/` | تختفي وصفة كرون العرض العام |
| `scripts/seed-demo-photos.sh` | آمن بعد التأكيد | لا إحالة لاسم الملف من ملفات أخرى في هذا المسح | تختفي أداة صور تجريبية. وحدة media تبقى |
| `scripts/fab_dpmf.py` و`scripts/subset_dpmf.py` | آمن بعد التأكيد | مولّد عيّنات DPMF لـ `migration_import`. التوثيق داخل الملفين. لا CI | تختفي أدوات العيّنات. الوحدة تبقى |
| `bin/dentalpin` | إبقاء | غلاف `docker compose exec backend python -m app.cli`. تعليق داخله يذكر وحدة `clinical` غير الموجودة. التعليق قديم، والغلاف حي | يضيع أمر التطوير |
| Ruff في `backend/pyproject.toml` | إبقاء | وظيفة `backend-lint` | فحص بايثون يسقط |
| `frontend/eslint.config.mjs` | إبقاء | `npm run lint` ووظيفة `frontend-lint`. يغطي `module_layers` | فحص الواجهة يسقط |
| `frontend/modules.json` | إبقاء | `extends` في `frontend/nuxt.config.ts`. CI `modules-json-freshness`. يعاد كتابته عند تثبيت الوحدات عبر `backend/app/core/plugins/frontend_layers.py` | Nuxt لا يحمّل الطبقات |
| `frontend/module_layers` | إبقاء | وصلة رمزية متتبعة إلى `../backend/app/modules`. ESLint و`typecheck:layers` وDocker يعتمدون الهدف | كسر الطبقات داخل الحاوية |
| `frontend/modules/i18n-consolidate.ts` | إبقاء | وحدة Nuxt محلية تدمج لغات الطبقات. اختبار `frontend/tests/i18n-consolidate.test.ts` | بناء Nitro يعود لمشكلة الذاكرة الموثّقة |
| `frontend/scripts/modules-json.mjs` | إبقاء | `frontend/Dockerfile.prod` وCI و`typecheck:layers` | صورة الإنتاج بلا طبقات |
| `docs/user-manual/en/` و`docs/user-manual/es/` | إبقاء إلى أن تُغيَّر قائمة المحليتين | `LOCALES = ("en", "es")` في `backend/scripts/check_docs_coverage.py`. البوابة تعيد تسمية دليليهما. لا مجلد `docs/user-manual/ar/` | حذف `es/` أو `en/` يُسقط CI. إضافة العربية تتطلب تغيير `LOCALES` والبوابة، لا حذف الإسبانية أولًا |
| `docs/events-catalog.md` و`docs/modules-catalog.md` | إبقاء | مولَّدان بـ `backend/scripts/generate_catalogs.py`. CI `catalog-freshness` | يُعاد توليدها، لا يُحذفان يدويًا |
| `backend/alembic/versions/0001`–`0009` | إبقاء | سلسلة النواة. تعليق «clinical» في `backend/alembic/env.py` تاريخي ولا يبرر حذف المراجعات | قاعدة البيانات لا تُرقّى |
| `backend/docker-entrypoint.sh` | إبقاء | يشغّل `python -m app.cli db upgrade` ما لم يكن `RUN_MIGRATIONS=0` | الإقلاع بلا ترحيل |

## معرّفات تُكسر إن عُوملت كعلامة تجارية

لا تُحذف هذه الأسماء في موجة تنظيف الملفات. تغييرها قرار لاحق مع خطة ترحيل:

| المعرّف | المكان | الخطر |
| --- | --- | --- |
| اسم الحزمة `dentalpin` ومجموعة `dentalpin.modules` | `backend/pyproject.toml` | كسر اكتشاف الوحدات |
| كوكي `dentalpin_locale` | `frontend/nuxt.config.ts` | جلسات لغة قائمة |
| مفتاح `dentalpin:locale` | `frontend/app/constants/storage.ts` | تفضيل محفوظ في المتصفح |
| ترويسة `X-DentalPin-Signature` | `backend/app/core/webhooks/signing.py` | عقد تكاملات خارجية |
| `UID` على `@dentalpin.com` و`PRODID` | `backend/app/modules/agenda/ics.py` | تكرار أحداث التقويم |
| `EMAIL_FROM_ADDRESS` الافتراضي `noreply@dentalpin.com` | `backend/app/config.py` | بريد يخرج من نطاق لا يملكه المشغّل الجديد إن لم يُستبدل المتغير |
| خدمة Docker `db` / `backend` / `frontend` وقاعدة `dental_clinic` | Compose | ليست اسم المنتج. تغييرها يكسر الشبكات الصحية دون فائدة للعلامة |

## ترتيب مقترح بعد الموافقة

1. إبقاء `LICENSE` و`frontend/LICENSE` و`NOTICE.md` وكل سلاسل Alembic.
2. حسم مسار ملفي التدقيق مع `check_docs_layout.py`.
3. استبدال نصوص GitHub والمجتمع (`SECURITY.md`، القوالب، CODEOWNERS، README) من دون حذف أدوارها.
4. تأكيد حذف ترجمات README الجذرية و`FUNDING.yml` وworkflow الصحة وقالب CI داخل `frontend/.github` وسكربتات العرض العام وDPMF، كلٌ على حدة.
5. ترك وحدات الدول غير مثبَّتة. لا حذف لمجلداتها قبل فك نقطة الدخول والكتالوج والاختبارات.
6. عدم مس `modules.json` ولا الوصلة `module_layers` ولا `i18n-consolidate.ts`.

## خط أساس قبل أي حذف لاحق

```bash
python scripts/check_docs_layout.py
docker compose exec backend ruff check .
docker compose exec backend python -m pytest -q
cd frontend && npm run lint && npm run typecheck:layers
```

هذه الأوامر توثّق الحالة الحالية. لم تُشغَّل كلها في مرحلة التدقيق هذه.
