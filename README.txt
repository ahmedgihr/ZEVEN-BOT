Rox Bot Dashboard — Demo UI
============================

هذه واجهة أمامية تجريبية عربية ومتجاوبة. لا تتصل حالياً بـ Discord ولا تغيّر إعدادات بوت حقيقي.
تتضمن: نظرة عامة، التذاكر، اللوقات، الألعاب، الحماية، الترحيب، والإعدادات.

التشغيل على Android / Termux:
1) ثبّت Termux من مصدر موثوق.
2) فك ضغط ملف Rox-Bot-Dashboard.zip.
3) افتح Termux وانتقل إلى مجلد المشروع. مثال إذا كان داخل Download:
   cd ~/storage/downloads/rox-bot-dashboard
   (قد يختلف المسار حسب مكان فك الضغط)
4) امنح Termux صلاحية الملفات عند الحاجة:
   termux-setup-storage
5) شغّل خادم المعاينة:
   python -m http.server 8080
6) افتح المتصفح على:
   http://127.0.0.1:8080

إذا لم يكن Python مثبتاً:
   pkg update
   pkg install python

ملاحظات:
- أوقف الخادم من Termux باستخدام Ctrl+C.
- يمكن فتح index.html مباشرة أحياناً، لكن تشغيل خادم محلي أفضل.
- أزرار الحفظ والتبديل تحفظ الحالة للمعاينة فقط، ولا ترسلها إلى Discord.
- ربط تسجيل الدخول الحقيقي يحتاج Discord OAuth2 وBackend آمن.
- لا تضع Bot Token داخل ملفات HTML أو JavaScript التي تصل للمتصفح.
