# عيادة الأسنان

نسخة تشغيل عربية الاتجاه من برنامج إدارة عيادة أسنان. الاسم الظاهر `عيادة الأسنان` / `Dental Clinic` عنوان عمل مؤقت، وليس علامة مسجّلة. المصدر مبني على DentalPin، ويبقى خاضعًا لرخصته كما هي في الملفات المحتفظ بها. هذه النسخة لا تحمل ترخيصًا مستقلًا ولا تُوصف بأنها غير مقيّدة.

## ما يعمل حاليًا

الواجهة والواجهة البرمجية تغطيان، حسب الوحدات المثبّتة في القاعدة:

- المرضى والمواعيد والتقويم
- مخطط الأسنان وخطط العلاج والملفات السريرية المرفقة بالوحدات المثبتة
- الفوترة والمدفوعات والمستندات
- المساعد داخل العيادة، عند تفعيل إعداداته
- وحدات ضرائب وفوترة قُطرية اختيارية (إسبانيا، إيطاليا، المجر، الهند). ليست مسار عيادة سورية، وتبقى في الشجرة لأن حذفها يكسر نقطة الدخول والاختبارات

لا يوجد إعداد جاهز لعملة سورية أو منطقتها الزمنية. بلد غير معروف، ومنها سورية، يقع على الافتراضي العام (`EUR` و`UTC` في الإعداد المسبق، وافتراض العيادة `Europe/Madrid` و`EUR`).

## التقنية

| الطبقة | التقنية |
| --- | --- |
| الواجهة | Vue 3، Nuxt 4، Nuxt UI، TypeScript |
| الخادم | FastAPI، SQLAlchemy 2، Alembic، Python 3.11+ |
| القاعدة | PostgreSQL 15 |
| الدخول | JWT في كوكيز HttpOnly |
| التشغيل | Docker Compose، وCaddy في ملف الإنتاج |

## المتطلبات

- Docker وDocker Compose
- لمن يبني الواجهة على المضيف: Node.js المتوافق مع `frontend/package.json` (`^20.19.0` أو `>=22.12.0`)
- لمن يشغّل الخادم على المضيف: Python 3.11+ داخل بيئة افتراضية، وPostgreSQL يعمل

## التطوير المحلي

```bash
cp .env.example .env
# عيّن POSTGRES_PASSWORD وSECRET_KEY في .env قبل الإقلاع
docker compose up -d --build
```

الواجهة على المنفذ الذي يحدده `FRONTEND_PORT` (الافتراضي 3000). الواجهة البرمجية على `BACKEND_PORT` (الافتراضي 8000). الصحة: `GET /health` على منفذ الخادم. جذر الخادم ليس صفحة تطبيق.

بعد أول إقلاع بلا مستخدمين تُحوَّل `/` إلى `/setup`. بيانات العرض الاختيارية:

```bash
./scripts/seed-demo.sh
```

دخول العرض بعد البذر: `admin@demo.clinic` / `demo1234`. أعد القاعدة ثم البذر بـ `./scripts/reset-db.sh` ثم `./scripts/seed-demo.sh`.

## متغيرات البيئة

انسخ الأسماء من `.env.example` و`.env.prod.example`. لا تُودع `.env` ولا تُلصق القيم في التذاكر.

| الاسم | الدور |
| --- | --- |
| `POSTGRES_PASSWORD` | كلمة سر قاعدة البيانات. مطلوبة |
| `POSTGRES_USER` `POSTGRES_DB` | المستخدم واسم القاعدة. الافتراضي `dental` و`dental_clinic` |
| `DATABASE_URL` | سلسلة الاتصال التي يقرأها الخادم |
| `SECRET_KEY` | توقيع الجلسات وحقول مشفّرة. مطلوبة، وطولها 32 محرفًا على الأقل |
| `ALLOWED_ORIGINS` | أصل الواجهة المسموح له بالكوكيز |
| `API_BASE_URL` | عنوان الخادم الذي يستدعيه المتصفح |
| `FRONTEND_PORT` `BACKEND_PORT` | منافذ المضيف فقط. الحاوية تبقى على 3000 و8000 |
| `NUXT_PUBLIC_DOCS_URL` | إن بقي فارغًا يختفي رابط المساعدة |
| `EMAIL_FROM_NAME` `EMAIL_FROM_ADDRESS` | اسم المرسل وعنوانه. العنوان الافتراضي في الإعدادات ما زال نطاقًا لا تملكه هذه النسخة |
| `SENTRY_DSN` | اختياري. التتبع لا يعمل إلا عند تعيينه |

داخل Docker، طلبات الخادم من الواجهة تذهب إلى `http://backend:8000` ولا تستخدم منفذ المضيف.

## Docker

التطوير والبناء المحلي:

```bash
docker compose up -d --build
docker compose exec backend python -m app.cli db upgrade
```

الإنتاج يستخدم `docker-compose.prod.yml` و`Caddyfile`. الملف ما زال يسحب صور `ghcr.io/dentalpin/dentalpin-backend` و`ghcr.io/dentalpin/dentalpin-frontend`. هذا اسم سجل المنبع. لم يُغيّر في هذا التنظيف حتى لا يتبدل مسار النشر القائم. قبل استخدامه على نطاق حقيقي راجع `PUBLIC_URL` و`POSTGRES_PASSWORD` و`SECRET_KEY`، ولا تفترض أن سجل المنبع يخدم هذه النسخة.

أمر الفحص بلا تشغيل:

```bash
docker compose config
docker compose -f docker-compose.prod.yml config
```

## الترحيل والنسخ الاحتياطي

عند الإقلاع يشغّل `backend/docker-entrypoint.sh` الأمر `python -m app.cli db upgrade` ما لم يُضبط `RUN_MIGRATIONS=0`.

```bash
docker compose exec -T backend python -m app.cli db backup
```

ينتج تفريغ القاعدة وأرشيف التخزين تحت `/app/storage/backups`. الاستعادة والمخاطر (ومنها أن `SECRET_KEY` الأصلي لازم لفك الحقول المشفّرة) في `docs/workflows/backup-restore.md`.

## الفحص والبناء

```bash
cd backend && ruff check . && ruff format --check .
docker compose exec backend python -m pytest -q
cd frontend && npm run lint
cd frontend && npm run typecheck:layers
cd frontend && npm test
cd frontend && npm run build
```

`typecheck:layers` يعيد كتابة `frontend/modules.json` ثم يسترجعه بـ git. لا تُودع النسخة المؤقتة.

## العربية والاتجاه

اللغة `ar` هي الوحيدة ذات `dir: rtl` في `frontend/nuxt.config.ts`. الافتراضي والاحتياط ما زالا `en`. كوكي اللغة `dentalpin_locale` ومفتاح التخزين `dentalpin:locale` لا يُعاد تسميتهما.

الخط الأساسي Cairo، ثم Inter. المسافات المنطقية (`ms`، `me`، `start`، `end`) هي القاعدة. درج اللغة العربية يفتح من اليمين. محاذاة خلايا الجداول `start`.

دليل المستخدم المولَّد للبوابة ما زال `docs/user-manual/en` و`docs/user-manual/es` لأن فحص التغطية يثبت هاتين المحليتين. لا يوجد مجلد دليل عربي.

## العلامة

عدّل الاسم في مكانين معًا:

- `frontend/app/config/brand.ts` (`nameAr`، `nameLatin`)
- `backend/app/core/branding.py`

ثم طابق المفتاح `app.name` في ملفات `frontend/i18n/locales`. الشعار والرمز في `frontend/public/logo-icon.svg` و`favicon.svg` و`logo-mark.svg` و`logo-horizontal.svg`.

`supportUrl` يبقى فارغًا إلى أن يُوفَّر عنوان حقيقي. لا يُختلق بريد دعم ولا نطاق إنتاج.

سطر الإسناد في الواجهة يذكر DentalPin وDentared ورخصة BSL 1.1. هذا الإسناد يبقى.

## قيود وأمن

- لا إعداد مالي سوري جاهز، ولا وحدة فوترة سورية.
- بعض وحدات الامتثال القُطري ما زالت تسمي النظام «DentalPin» في نصوص قانونية. لا تُستبدل تلك النصوص في تنظيف الملفات.
- عنوان البريد الافتراضي ليس نطاق هذه النسخة. عيّن `EMAIL_FROM_ADDRESS` قبل أي إرسال حقيقي.
- `SECRET_KEY` وكلمة سر القاعدة لا تُشاركان. غيّرهما عن أي مثال.
- الصلاحيات تُفحص على الخادم لكل مسار. المساعد لا يتجاوز صلاحية المستخدم الذي يستدعيه.
- ملفات المرضى في حجم التخزين، والجداول في PostgreSQL. النسخ من أحدهما وحده لا يكفي.
- لا تُنشر هذه النسخة كخدمة استضافة تجارية لإدارة عيادات إن كان ذلك يخالف منحة الاستخدام الإضافية في `LICENSE`. هذا وصف للقيد المكتوب، وليس فتوى بأن استخدامًا بعينه مسموح.

## الترخيص

العمل الأصلي DentalPin مرخّص بـ Business Source License 1.1. النص الكامل في `LICENSE`، بما فيه منحة الاستخدام الإضافية وواجب عرض الرخصة. لا تُحذف شروطه ولا تُعاد صياغتها هنا.

`frontend/LICENSE` إشعار قالب واجهة (MIT، Nuxt UI Templates). أي الرخصتين تحكم الواجهة الحالية لم يُحسم. الملف يبقى.

`backend/app/modules/imaging_ai/NOTICE.md` إسناد لأوزان ونماذج طرف ثالث. يبقى.

جرد أوسع، بلا حكم قانوني نهائي، في `docs/LICENSING_AUDIT.md`.
