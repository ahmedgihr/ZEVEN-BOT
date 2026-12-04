<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#090914">
  <meta name="description" content="ZEVEN - لوحة التحكم الخاصة بإدارة بوت Discord">
  <link rel="canonical" href="https://ahmedgihr.github.io/ZEVEN-BOT/">
  <meta property="og:type" content="website">
  <meta property="og:title" content="ZEVEN — Dashboard">
  <meta property="og:description" content="ZEVEN - لوحة التحكم الخاصة بإدارة بوت Discord">
  <meta property="og:url" content="https://ahmedgihr.github.io/ZEVEN-BOT/">
  <title>ZEVEN — Dashboard</title>
  <link rel="stylesheet" href="style.css">
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    "name": "ZEVEN Dashboard",
    "alternateName": "ZEVEN",
    "description": "لوحة التحكم الخاصة بإدارة بوت Discord",
    "url": "https://ahmedgihr.github.io/ZEVEN-BOT/",
    "inLanguage": "ar"
  }
  </script>
</head>
<body>
  <div class="app-shell">
    <aside class="sidebar" id="sidebar">
      <div class="brand">
        <div class="brand-mark">Z</div>
        <div><strong>ZEVEN</strong><small>لوحة التحكم</small></div>
        <button class="icon-btn close-menu" id="closeMenu" aria-label="إغلاق القائمة">×</button>
      </div>

      <div class="server-card">
        <div class="server-avatar">Z</div>
        <div class="server-info">
          <strong>سيرفرك التجريبي</strong>
          <small>Demo Server</small>
        </div>
        <span class="chevron">⌄</span>
      </div>

      <div class="nav-label">القائمة الرئيسية</div>
      <nav class="nav">
        <button class="nav-item active" data-page="overview"><span>▦</span> نظرة عامة</button>
        <button class="nav-item" data-page="tickets"><span>▤</span> التذاكر والدعم</button>
        <button class="nav-item" data-page="logs"><span>◷</span> سجل الأحداث</button>
        <button class="nav-item" data-page="games"><span>♟</span> الألعاب</button>
        <button class="nav-item" data-page="security"><span>⬡</span> الحماية</button>
        <button class="nav-item" data-page="welcome"><span>✦</span> الترحيب</button>
      </nav>

      <div class="nav-label">النظام</div>
      <nav class="nav">
        <button class="nav-item" data-page="settings"><span>⚙</span> الإعدادات</button>
      </nav>

      <div class="sidebar-bottom">
        <div class="bot-status">
          <i></i>
          <div>
            <strong>وضع العرض التجريبي</strong>
            <small>البيانات محلية وليست من Discord</small>
          </div>
        </div>
        <div class="profile">
          <div class="profile-avatar">Z</div>
          <div>
            <strong>مستخدم تجريبي</strong>
            <small>Demo account</small>
          </div>
          <span class="dots">•••</span>
        </div>
      </div>
    </aside>

    <main class="main">
      <header class="topbar">
        <button class="icon-btn menu-btn" id="menuBtn" aria-label="فتح القائمة">☰</button>
        <div class="breadcrumb">ZEVEN <span>/</span> <b id="crumb">نظرة عامة</b></div>
        <div class="top-actions">
          <span class="demo-pill"><i></i> DEMO MODE</span>
          <button class="icon-btn" title="الإشعارات">♧</button>
          <div class="top-avatar">Z</div>
        </div>
      </header>

      <section class="page active" id="page-overview">
        <div class="welcome-row">
          <div>
            <div class="eyebrow">لوحة إدارة البوت</div>
            <h1>أهلاً بك في <em>ZEVEN</em> 👋</h1>
            <p>تحكم ببوتك، تابع أنظمته، وأدر مجتمعك من مكان واحد.</p>
          </div>
          <button class="primary-btn" data-goto="settings">⚙ تخصيص البوت</button>
        </div>

        <div class="stats-grid">
          <article class="stat-card">
            <div class="stat-top"><span>التذاكر المفتوحة</span><b class="stat-icon violet">▤</b></div>
            <strong>12</strong>
            <small><i class="up">↗ 8.2%</i> عن الأسبوع الماضي</small>
            <div class="mini-bars"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>
          </article>

          <article class="stat-card">
            <div class="stat-top"><span>أعضاء السيرفر</span><b class="stat-icon blue">♙</b></div>
            <strong>2,458</strong>
            <small><i class="up">↗ 12.5%</i> عن الأسبوع الماضي</small>
            <div class="mini-bars blue-bars"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>
          </article>

          <article class="stat-card">
            <div class="stat-top"><span>الأحداث المسجلة</span><b class="stat-icon pink">◷</b></div>
            <strong>846</strong>
            <small><i class="up">↗ 4.3%</i> عن الأسبوع الماضي</small>
            <div class="mini-bars pink-bars"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>
          </article>

          <article class="stat-card">
            <div class="stat-top"><span>حالة البوت</span><b class="stat-icon green">⌁</b></div>
            <strong class="online-text">تجريبي</strong>
            <small><i class="up">● واجهة جاهزة</i> — غير متصل حالياً</small>
            <div class="uptime-line"><span></span></div>
          </article>
        </div>

        <div class="content-grid">
          <article class="panel activity-panel">
            <div class="panel-head">
              <div><h2>آخر النشاطات</h2><p>ملخص الأحداث التجريبية في السيرفر</p></div>
              <button class="text-btn" data-goto="logs">عرض الكل ←</button>
            </div>

            <div class="activity-list">
              <div class="activity">
                <b class="activity-icon green">✓</b>
                <div><strong>تم إغلاق تذكرة الدعم #1024</strong><small>بواسطة Admin · قبل 5 دقائق</small></div>
                <span class="tag success">تذاكر</span>
              </div>
              <div class="activity">
                <b class="activity-icon violet">✦</b>
                <div><strong>انضم عضو جديد: ZevenUser</strong><small>قبل 18 دقيقة</small></div>
                <span class="tag purple">ترحيب</span>
              </div>
              <div class="activity">
                <b class="activity-icon orange">⚑</b>
                <div><strong>تم رصد رابط تجريبي مشبوه</strong><small>نظام الحماية · قبل ساعة</small></div>
                <span class="tag warning">حماية</span>
              </div>
              <div class="activity">
                <b class="activity-icon blue">♟</b>
                <div><strong>بدأت جولة لعبة التخمين</strong><small>في #games · قبل ساعتين</small></div>
                <span class="tag info">ألعاب</span>
              </div>
            </div>
          </article>

          <article class="panel systems-panel">
            <div class="panel-head">
              <div><h2>الأنظمة</h2><p>وحدات البوت المتاحة</p></div>
              <span class="live-dot">● عرض تجريبي</span>
            </div>
            <div class="system-row"><span class="system-symbol violet">▤</span><div><strong>التذاكر</strong><small>الدعم الفني</small></div><span class="status-on">جاهز</span></div>
            <div class="system-row"><span class="system-symbol blue">◷</span><div><strong>اللوقات</strong><small>سجل الأحداث</small></div><span class="status-on">جاهز</span></div>
            <div class="system-row"><span class="system-symbol pink">♟</span><div><strong>الألعاب</strong><small>التسلية والتحديات</small></div><span class="status-on">جاهز</span></div>
            <div class="system-row"><span class="system-symbol green">⬡</span><div><strong>الحماية</strong><small>أمان المجتمع</small></div><span class="status-on">جاهز</span></div>
            <div class="system-row"><span class="system-symbol orange">✦</span><div><strong>الترحيب</strong><small>الأعضاء الجدد</small></div><span class="status-on">جاهز</span></div>
          </article>
        </div>
      </section>

      <section class="page" id="page-tickets">
        <div class="page-heading">
          <div><div class="eyebrow">الدعم الفني</div><h1>التذاكر والدعم</h1><p>خصص نظام استقبال طلبات الأعضاء.</p></div>
          <span class="section-badge">▤ Tickets</span>
        </div>
        <div class="stats-grid compact">
          <article class="stat-card"><small>مفتوحة الآن</small><strong>12</strong></article>
          <article class="stat-card"><small>تم حلها اليوم</small><strong>28</strong></article>
          <article class="stat-card"><small>متوسط الاستجابة</small><strong>4.6 <small>دقيقة</small></strong></article>
        </div>
        <div class="panel form-panel">
          <div class="panel-head"><div><h2>إعدادات التذاكر</h2><p>تحكم برسالة فتح التذكرة والقناة المخصصة.</p></div><span class="status-on">إعداد تجريبي</span></div>
          <label>قناة التذاكر <select><option>#・support</option><option>#・help-desk</option><option>#・tickets</option></select></label>
          <label>عنوان رسالة التذكرة <input value="هل تحتاج إلى مساعدة؟"></label>
          <label>نص الرسالة <textarea rows="3">اضغط على الزر بالأسفل لفتح تذكرة جديدة، وسيقوم فريق الدعم بمساعدتك.</textarea></label>
          <div class="toggle-row"><div><strong>السماح بتذكرة واحدة لكل عضو</strong><small>منع فتح عدة تذاكر في نفس الوقت</small></div><label class="switch"><input type="checkbox" checked><span></span></label></div>
          <button class="primary-btn save-btn">حفظ التغييرات</button>
        </div>
      </section>

      <section class="page" id="page-logs">
        <div class="page-heading">
          <div><div class="eyebrow">مراقبة السيرفر</div><h1>سجل الأحداث</h1><p>راجع الأحداث والإجراءات المسجلة.</p></div>
          <span class="section-badge">◷ Logs</span>
        </div>
        <div class="panel">
          <div class="panel-head"><div><h2>الأحداث الأخيرة</h2><p>بيانات توضيحية للواجهة</p></div><select class="small-select"><option>كل الأحداث</option><option>الدخول والخروج</option><option>الإشراف</option></select></div>
          <div class="table-wrap">
            <table>
              <thead><tr><th>الحدث</th><th>المستخدم</th><th>القناة</th><th>الوقت</th><th>الحالة</th></tr></thead>
              <tbody>
                <tr><td>عضو انضم</td><td>ZevenUser</td><td>#general</td><td>قبل 5 د</td><td><span class="tag success">طبيعي</span></td></tr>
                <tr><td>تم حذف رسالة</td><td>Member_22</td><td>#chat</td><td>قبل 18 د</td><td><span class="tag info">مسجل</span></td></tr>
                <tr><td>تم تحديث رتبة</td><td>Moderator</td><td>#staff</td><td>قبل ساعة</td><td><span class="tag purple">إشراف</span></td></tr>
                <tr><td>رابط محظور</td><td>Guest_09</td><td>#general</td><td>قبل ساعتين</td><td><span class="tag warning">تنبيه</span></td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section class="page" id="page-games">
        <div class="page-heading">
          <div><div class="eyebrow">الترفيه والتفاعل</div><h1>الألعاب</h1><p>إعداد الألعاب التي يمكن للأعضاء استخدامها.</p></div>
          <span class="section-badge">♟ Games</span>
        </div>
        <div class="feature-grid">
          <article class="feature-card"><div class="feature-art purple-art">✧</div><h3>تخمين الرقم</h3><p>يتحدى الأعضاء بعضهم لتخمين الرقم الصحيح.</p><div class="toggle-row"><strong>تفعيل اللعبة</strong><label class="switch"><input type="checkbox" checked><span></span></label></div></article>
          <article class="feature-card"><div class="feature-art blue-art">⌁</div><h3>حجر ورقة مقص</h3><p>لعبة سريعة بين عضوين أو ضد البوت.</p><div class="toggle-row"><strong>تفعيل اللعبة</strong><label class="switch"><input type="checkbox" checked><span></span></label></div></article>
          <article class="feature-card"><div class="feature-art pink-art">✦</div><h3>أسئلة عامة</h3><p>أسئلة متنوعة ونظام نقاط للأعضاء.</p><div class="toggle-row"><strong>تفعيل اللعبة</strong><label class="switch"><input type="checkbox"><span></span></label></div></article>
        </div>
      </section>

      <section class="page" id="page-security">
        <div class="page-heading">
          <div><div class="eyebrow">أمان السيرفر</div><h1>الحماية</h1><p>إعدادات أدوات حماية المجتمع.</p></div>
          <span class="section-badge">⬡ Security</span>
        </div>
        <div class="panel form-panel">
          <div class="toggle-row"><div><strong>مكافحة الروابط المشبوهة</strong><small>رصد الروابط غير المسموحة</small></div><label class="switch"><input type="checkbox" checked><span></span></label></div>
          <div class="toggle-row"><div><strong>مكافحة السبام</strong><small>رصد الرسائل المتكررة بسرعة</small></div><label class="switch"><input type="checkbox" checked><span></span></label></div>
          <div class="toggle-row"><div><strong>حماية من الإشارات الجماعية</strong><small>رصد الإشارات المفرطة للأعضاء</small></div><label class="switch"><input type="checkbox" checked><span></span></label></div>
          <div class="toggle-row"><div><strong>تنبيه فريق الإدارة</strong><small>إرسال تنبيه عند اكتشاف نشاط غير معتاد</small></div><label class="switch"><input type="checkbox"><span></span></label></div>
          <button class="primary-btn save-btn">حفظ إعدادات الحماية</button>
        </div>
      </section>

      <section class="page" id="page-welcome">
        <div class="page-heading">
          <div><div class="eyebrow">الأعضاء الجدد</div><h1>نظام الترحيب</h1><p>جهز رسالة ترحيب تظهر عند انضمام عضو جديد.</p></div>
          <span class="section-badge">✦ Welcome</span>
        </div>
        <div class="content-grid">
          <div class="panel form-panel">
            <div class="panel-head"><div><h2>إعدادات الرسالة</h2><p>خصص القناة والنص.</p></div></div>
            <label>قناة الترحيب <select><option>#・welcome</option><option>#・general</option></select></label>
            <label>رسالة الترحيب <textarea rows="4">أهلاً {user} نورت سيرفرنا! نتمنى لك وقتاً ممتعاً 💜</textarea></label>
            <div class="toggle-row"><div><strong>تفعيل الترحيب</strong><small>إرسال رسالة عند انضمام عضو</small></div><label class="switch"><input type="checkbox" checked><span></span></label></div>
            <button class="primary-btn save-btn">حفظ التغييرات</button>
          </div>
          <div class="panel preview-panel">
            <h2>معاينة الرسالة</h2>
            <p>هكذا ستظهر الرسالة تقريباً داخل Discord.</p>
            <div class="discord-preview">
              <div class="preview-avatar">Z</div>
              <div>
                <strong>ZEVEN <small>BOT</small></strong>
                <p>أهلاً <b>@NewMember</b> نورت سيرفرنا! نتمنى لك وقتاً ممتعاً 💜</p>
                <small>اليوم في 02:26</small>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section class="page" id="page-settings">
        <div class="page-heading">
          <div><div class="eyebrow">التخصيص</div><h1>إعدادات البوت</h1><p>إعدادات عامة ومعلومات الواجهة.</p></div>
          <span class="section-badge">⚙ Settings</span>
        </div>
        <div class="panel form-panel">
          <label>اسم البوت <input id="botName" value="ZEVEN"></label>
          <label>بادئة الأوامر <input value="!"></label>
          <label>لغة لوحة التحكم <select><option>العربية</option><option>English</option></select></label>
          <div class="toggle-row"><div><strong>الوضع الداكن</strong><small>واجهة داكنة مريحة للعين</small></div><label class="switch"><input type="checkbox" checked><span></span></label></div>
          <button class="primary-btn save-btn" id="saveName">حفظ الإعدادات</button>
          <div class="notice">ملاحظة: هذه نسخة واجهة تجريبية. ربط Discord وتسجيل الدخول وحفظ الإعدادات بشكل فعلي سيتم بناؤه لاحقاً.</div>
        </div>
      </section>

      <footer>© 2026 ZEVEN Dashboard <span>صُنع لإدارة مجتمعك 💜</span></footer>
    </main>
  </div>

  <div class="toast" id="toast">تم الحفظ بنجاح</div>
  <div class="overlay" id="overlay"></div>
  <script src="app.js"></script>
</body>
</html>
