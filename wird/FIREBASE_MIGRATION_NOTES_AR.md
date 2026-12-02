# ملاحظات ربط وِرد بمشروع Firebase الحالي

تم تحديث إعدادات نسخة المشروع لتشير إلى مشروع Firebase التالي:

- Project ID: `wird-5e2a7`
- Hosting URL الافتراضي المتوقع: `https://wird-5e2a7.web.app`
- Firebase Auth domain: `wird-5e2a7.firebaseapp.com`

## التغييرات المنفذة

1. استبدال إعدادات Firebase Web SDK بالقيم التي زوّد بها مالك المشروع.
2. تغيير `.firebaserc` ليستخدم `wird-5e2a7` كمشروع افتراضي.
3. إزالة معرّف Firestore الخاص بمشروع AI Studio القديم من إعدادات Firebase، وجعل التطبيق يستخدم قاعدة Firestore الافتراضية (`(default)`).
4. إزالة اختيار قاعدة البيانات المسماة القديمة من `firebase.json`، مع الإبقاء على ملف القواعد `firestore.rules` كما هو.
5. تحديث روابط التطبيق الافتراضية وروابط CORS الخاصة بـ Cloudflare Worker إلى نطاقات Firebase الخاصة بـ `wird-5e2a7`.

## يلزم التحقق قبل النشر

- تأكد من Firebase Console أن قاعدة Cloud Firestore الافتراضية `(default)` موجودة في المشروع `wird-5e2a7` وأنها تحتوي البيانات المطلوبة. لم يتم نسخ أو نقل أي بيانات بين قواعد البيانات.
- تأكد من تفعيل Google Authentication وإضافة نطاقات `wird-5e2a7.web.app` و`wird-5e2a7.firebaseapp.com` إلى Authorized domains إذا كان تسجيل الدخول بجوجل مستخدمًا.
- لم يتم إنشاء GitHub Actions أو نشر Hosting من هذه الحزمة؛ يلزم إعداد صلاحية نشر آمنة في GitHub قبل النشر.
- لم يتم تغيير إعدادات Cloudflare السرية. ملف `worker/wrangler.toml` ما زال يحتاج قيمة `database_id` الصحيحة لقاعدة D1، كما يجب إعداد أسرار VAPID وCRON عبر Wrangler Secrets، وليس داخل Git.
- لم يتم اختبار اتصال الخدمات الحية أو تنفيذ Deploy. فحص ملفات JSON وإعدادات المشروع لا يثبت وحده أن الخدمات مفعّلة في Firebase Console.

## تنبيه أمني

إعداد Firebase Web SDK مخصص للواجهة الأمامية، ووجود `apiKey` فيه أمر معتاد؛ لكنه لا يحل محل قواعد Firestore وقيود API key. لا تضع Service Account JSON أو VAPID private key أو CRON secret في المستودع.
