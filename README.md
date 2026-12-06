# Golden Royale — Virtual Casino

منصة ترفيهية أصلية باللغة العربية، تعمل بنقاط افتراضية فقط. لا توجد إيداعات أو سحوبات أو جوائز مالية.

## الروابط
- واجهة اللاعبين: https://laroularou1111-cpu.github.io/Golden-casino/
- لوحة المدير المنفصلة: https://laroularou1111-cpu.github.io/Golden-casino/admin.html

## البنية المعتمدة
- الواجهة: `index.html`
- لوحة المدير: `admin.html`
- قاعدة البيانات والإجراءات الآمنة: `supabase/setup.sql`
- وظيفة إنشاء حساب لاعب من المدير: `supabase/functions/admin-create-player/index.ts`
- إصلاح تعارض مشغلات التسجيل القديمة: `supabase/fix-auth-profile-trigger.sql`

## إصلاح خطأ إنشاء الحساب
كان المشروع يحتوي على مسارين قديمين/حاليين لإنشاء ملف اللاعب عند التسجيل. إذا بقي مشغّل `on_auth_user_created_virtual_player` من النسخة القديمة إلى جانب `on_auth_user_created_casino`، فقد يحاول الاثنان إدراج الملف نفسه، فتظهر رسالة Supabase العامة `Database error creating new user`.

بعد نشر التعديلات، افتح Supabase SQL Editor ونفّذ مرة واحدة محتوى الملف:
`supabase/fix-auth-profile-trigger.sql`

هذا الملف يحافظ على دالة `create_casino_profile()` ويزيل المشغّل القديم المعروف ثم ينشئ مشغّلاً واحداً فقط.

## توحيد لوحة المدير
لوحة المدير أصبحت تستخدم جداول وإجراءات `setup.sql` الحالية:
- سجل العمليات: `casino_transactions`
- التعبئة: `admin_add_casino_points`
- تحديد الرصيد أو إفراغه: `admin_set_casino_points`
- إنشاء اللاعب: Edge Function باسم `admin-create-player`

## إعداد Supabase المطلوب
إذا لم تكن قد نفّذت النسخة الحالية من `supabase/setup.sql` على المشروع، نفّذها أولاً في SQL Editor. ثم تأكد من نشر Edge Function `admin-create-player` مع الأسرار التالية على الخادم فقط:
- `SUPABASE_URL`
- `SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`

لا تضع مفتاح service-role في ملفات الواجهة أو في GitHub.

## الألعاب والرصيد
واجهة اللاعب تستدعي `play_casino_round` لحسم الجولات المدعومة في قاعدة البيانات وتحديث الرصيد من الخادم. الرصيد لا يمكن للاعب إعادته محلياً أو تغييره من المتصفح. أسماء مزوّدي الألعاب الظاهرة في المكتبة لا تعني أن ألعابهم الأصلية متصلة؛ يلزم ترخيص وتكامل رسمي من المزوّد لإتاحتها.

## التحقق
نشر GitHub Pages يثبت نشر ملفات الموقع فقط. لا يُعد ذلك اختباراً لاتصال Supabase أو نجاح تسجيل الدخول أو إنشاء الحسابات؛ يجب اختبار هذه العمليات على مشروع Supabase الفعلي.
