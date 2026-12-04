
const pages = [...document.querySelectorAll('.page')];
const navItems = [...document.querySelectorAll('.nav-item')];

const crumb = document.getElementById('crumb');
const sidebar = document.getElementById('sidebar');
const overlay = document.getElementById('overlay');
const toast = document.getElementById('toast');

const languageScreen = document.getElementById('languageScreen');
const appShell = document.getElementById('appShell');
const languageButtons = [...document.querySelectorAll('.language-option')];

const LANGUAGES = {
  ar: {
    chooseLanguage: 'اختر اللغة التي تفضلها',
    languageNote: 'اختر لغتك للانتقال إلى ZEVEN',
    dashboardSubtitle: 'لوحة تحكم بوت ديسكورد',
    demoServer: 'سيرفر تجريبي',
    mainMenu: 'القائمة الرئيسية',
    overview: 'نظرة عامة',
    tickets: 'التذاكر والدعم',
    logs: 'سجل الأحداث',
    games: 'الألعاب',
    security: 'الحماية',
    welcome: 'الترحيب',
    system: 'النظام',
    settings: 'الإعدادات',
    demoMode: 'الوضع التجريبي',
    localData: 'بيانات محلية، غير متصل بديسكورد',
    demoUser: 'مستخدم تجريبي',
    demoAccount: 'حساب تجريبي',
    hello: 'مرحباً بك في',
    overviewDescription: 'تحكم بالبوت وراقب أنظمته وأدر مجتمعك.',
    customizeBot: '⚙ تخصيص البوت',
    openTickets: 'التذاكر المفتوحة',
    serverMembers: 'أعضاء السيرفر',
    recordedEvents: 'الأحداث المسجلة',
    botStatus: 'حالة البوت',
    demo: 'تجريبي',
    interfaceReady: 'الواجهة جاهزة',
    notConnected: 'غير متصل',
    lastWeek: 'مقارنة بالأسبوع الماضي',
    recentActivity: 'النشاط الأخير',
    activitySummary: 'ملخص نشاط السيرفر التجريبي',
    viewAll: 'عرض الكل ←',
    activityTicket: 'تم إغلاق تذكرة الدعم رقم #1024',
    activityFiveMinutes: 'بواسطة المشرف · قبل 5 دقائق',
    activityMember: 'انضم عضو جديد: ZevenUser',
    activityEighteenMinutes: 'قبل 18 دقيقة',
    activityLink: 'تم اكتشاف رابط تجريبي مشبوه',
    activitySecurityTime: 'نظام الحماية · قبل ساعة',
    activityGame: 'بدأت لعبة التخمين',
    activityGameTime: 'في قناة الألعاب · قبل ساعتين',
    systems: 'الأنظمة',
    availableModules: 'وحدات البوت المتاحة',
    demoView: '● عرض تجريبي',
    technicalSupport: 'الدعم الفني',
    ready: 'جاهز',
    funChallenges: 'المرح والتحديات',
    eventHistory: 'سجل الأحداث',
    communitySafety: 'حماية المجتمع',
    newMembers: 'الأعضاء الجدد',
    ticketsTitle: 'التذاكر والدعم',
    ticketsDescription: 'إعداد نظام دعم أعضاء السيرفر.',
    currentlyOpen: 'مفتوحة حالياً',
    resolvedToday: 'تم حلها اليوم',
    averageResponse: 'متوسط وقت الرد',
    minutes: 'دقائق',
    ticketSettings: 'إعدادات التذاكر',
    ticketSettingsDescription: 'إعداد رسالة التذكرة والقناة.',
    demoSetting: 'إعداد تجريبي',
    ticketChannel: 'قناة التذاكر',
    ticketTitleLabel: 'عنوان رسالة التذكرة',
    ticketTitlePlaceholder: 'هل تحتاج إلى مساعدة؟',
    ticketMessage: 'رسالة التذكرة',
    ticketMessagePlaceholder: 'اضغط على الزر أدناه لفتح تذكرة جديدة. سيساعدك فريق الدعم.',
    oneTicket: 'تذكرة واحدة لكل عضو',
    oneTicketDescription: 'منع فتح عدة تذاكر في الوقت نفسه',
    saveChanges: 'حفظ التغييرات',
    serverMonitoring: 'مراقبة السيرفر',
    logsTitle: 'سجل الأحداث',
    logsDescription: 'راجع الأحداث والإجراءات المسجلة.',
    recentEvents: 'الأحداث الأخيرة',
    sampleData: 'بيانات واجهة تجريبية',
    allEvents: 'كل الأحداث',
    joinsLeaves: 'الدخول والمغادرة',
    moderation: 'الإشراف',
    event: 'الحدث',
    user: 'المستخدم',
    channel: 'القناة',
    time: 'الوقت',
    status: 'الحالة',
    memberJoined: 'انضمام عضو',
    messageDeleted: 'حذف رسالة',
    roleUpdated: 'تحديث رتبة',
    blockedLink: 'حظر رابط',
    fiveMinutesAgo: 'قبل 5 دقائق',
    eighteenMinutesAgo: 'قبل 18 دقيقة',
    oneHourAgo: 'قبل ساعة',
    twoHoursAgo: 'قبل ساعتين',
    normal: 'طبيعي',
    logged: 'مسجل',
    alert: 'تنبيه',
    funInteraction: 'المرح والتفاعل',
    gamesTitle: 'الألعاب',
    gamesDescription: 'إعداد الألعاب المتاحة لأعضاء السيرفر.',
    guessNumber: 'خمن الرقم',
    guessDescription: 'تحدَّ الأعضاء لتخمين الرقم الصحيح.',
    enableGame: 'تفعيل اللعبة',
    rockPaperScissors: 'حجر ورقة مقص',
    rpsDescription: 'لعبة سريعة بين عضوين أو ضد البوت.',
    generalQuestions: 'أسئلة عامة',
    questionsDescription: 'أسئلة متنوعة ونظام نقاط للأعضاء.',
    serverSafety: 'أمان السيرفر',
    securityTitle: 'الحماية',
    securityDescription: 'إعداد أدوات حماية المجتمع.',
    suspiciousLinks: 'الحماية من الروابط المشبوهة',
    suspiciousLinksDescription: 'اكتشاف الروابط غير المصرح بها',
    antiSpam: 'مكافحة السبام',
    antiSpamDescription: 'اكتشاف الرسائل المتكررة بسرعة',
    massMentions: 'الحماية من المنشن الجماعي',
    massMentionsDescription: 'اكتشاف الإشارات المفرطة للأعضاء',
    adminAlerts: 'تنبيهات الإدارة',
    adminAlertsDescription: 'إبلاغ المشرفين عن النشاط غير المعتاد',
    saveSecurity: 'حفظ إعدادات الحماية',
    welcomeTitle: 'نظام الترحيب',
    welcomeDescription: 'أنشئ رسالة ترحيب للأعضاء الجدد.',
    messageSettings: 'إعدادات الرسالة',
    messageSettingsDescription: 'خصص القناة والرسالة.',
    welcomeChannel: 'قناة الترحيب',
    welcomeMessage: 'رسالة الترحيب',
    welcomeMessagePlaceholder: 'مرحباً {user}! سعداء بانضمامك إلى سيرفرنا! 🩵',
    enableWelcome: 'تفعيل الترحيب',
    enableWelcomeDescription: 'إرسال رسالة عند انضمام عضو جديد',
    messagePreview: 'معاينة الرسالة',
    previewDescription: 'هكذا قد تظهر الرسالة في ديسكورد.',
    previewWelcome: 'مرحباً @NewMember! سعداء بوجودك معنا! 🩵',
    previewTime: 'اليوم الساعة 02:26',
    customization: 'التخصيص',
    settingsTitle: 'إعدادات البوت',
    settingsDescription: 'الإعدادات العامة وتفضيلات الواجهة.',
    botName: 'اسم البوت',
    commandPrefix: 'بادئة الأوامر',
    dashboardLanguage: 'لغة لوحة التحكم',
    darkMode: 'الوضع الداكن',
    darkModeDescription: 'واجهة داكنة مريحة للعين',
    saveSettings: 'حفظ الإعدادات',
    demoNotice: 'ملاحظة: هذه واجهة تجريبية. ستتم إضافة ربط ديسكورد وتسجيل الدخول الحقيقي وحفظ الإعدادات لاحقاً.',
    footerText: 'صُنع لمجتمعك 🩵',
    savedSuccessfully: 'تم الحفظ بنجاح',
    saved: 'تم حفظ التغييرات في الوضع التجريبي',
    updated: 'تم تحديث اسم البوت في المعاينة',
    option: 'تم تحديث الخيار في المعاينة'
  },

  en: {
    chooseLanguage: 'Choose your preferred language',
    languageNote: 'Select your language to continue to ZEVEN',
    dashboardSubtitle: 'Discord Bot Dashboard',
    demoServer: 'Demo Server',
    mainMenu: 'MAIN MENU',
    overview: 'Overview',
    tickets: 'Tickets & Support',
    logs: 'Activity Logs',
    games: 'Games',
    security: 'Security',
    welcome: 'Welcome',
    system: 'SYSTEM',
    settings: 'Settings',
    demoMode: 'DEMO MODE',
    localData: 'Local data, not connected to Discord',
    demoUser: 'Demo User',
    demoAccount: 'Demo account',
    hello: 'Welcome to',
    overviewDescription: 'Control your bot, monitor its systems and manage your community.',
    customizeBot: '⚙ Customize Bot',
    openTickets: 'Open Tickets',
    serverMembers: 'Server Members',
    recordedEvents: 'Recorded Events',
    botStatus: 'Bot Status',
    demo: 'Demo',
    interfaceReady: 'Interface Ready',
    notConnected: 'Not connected',
    lastWeek: 'from last week',
    recentActivity: 'Recent Activity',
    activitySummary: 'Demo server activity summary',
    viewAll: 'View All →',
    activityTicket: 'Support ticket #1024 was closed',
    activityFiveMinutes: 'By Admin · 5 minutes ago',
    activityMember: 'New member joined: ZevenUser',
    activityEighteenMinutes: '18 minutes ago',
    activityLink: 'Suspicious demo link detected',
    activitySecurityTime: 'Security System · 1 hour ago',
    activityGame: 'Guessing game started',
    activityGameTime: 'In #games · 2 hours ago',
    systems: 'Systems',
    availableModules: 'Available bot modules',
    demoView: '● Demo View',
    technicalSupport: 'Technical Support',
    ready: 'Ready',
    funChallenges: 'Fun & Challenges',
    eventHistory: 'Event History',
    communitySafety: 'Community Safety',
    newMembers: 'New Members',
    ticketsTitle: 'Tickets & Support',
    ticketsDescription: 'Configure the member support system.',
    currentlyOpen: 'Currently Open',
    resolvedToday: 'Resolved Today',
    averageResponse: 'Average Response',
    minutes: 'minutes',
    ticketSettings: 'Ticket Settings',
    ticketSettingsDescription: 'Configure the ticket message and channel.',
    demoSetting: 'Demo Setting',
    ticketChannel: 'Ticket Channel',
    ticketTitleLabel: 'Ticket Message Title',
    ticketTitlePlaceholder: 'Do you need help?',
    ticketMessage: 'Ticket Message',
    ticketMessagePlaceholder: 'Click the button below to open a new ticket. Our support team will help you.',
    oneTicket: 'One ticket per member',
    oneTicketDescription: 'Prevent multiple open tickets',
    saveChanges: 'Save Changes',
    serverMonitoring: 'Server Monitoring',
    logsTitle: 'Activity Logs',
    logsDescription: 'Review recorded events and actions.',
    recentEvents: 'Recent Events',
    sampleData: 'Sample interface data',
    allEvents: 'All Events',
    joinsLeaves: 'Joins & Leaves',
    moderation: 'Moderation',
    event: 'Event',
    user: 'User',
    channel: 'Channel',
    time: 'Time',
    status: 'Status',
    memberJoined: 'Member Joined',
    messageDeleted: 'Message Deleted',
    roleUpdated: 'Role Updated',
    blockedLink: 'Blocked Link',
    fiveMinutesAgo: '5 min ago',
    eighteenMinutesAgo: '18 min ago',
    oneHourAgo: '1 hour ago',
    twoHoursAgo: '2 hours ago',
    normal: 'Normal',
    logged: 'Logged',
    alert: 'Alert',
    funInteraction: 'Fun & Interaction',
    gamesTitle: 'Games',
    gamesDescription: 'Configure games available to server members.',
    guessNumber: 'Guess the Number',
    guessDescription: 'Challenge members to guess the correct number.',
    enableGame: 'Enable Game',
    rockPaperScissors: 'Rock Paper Scissors',
    rpsDescription: 'A quick game between two members or against the bot.',
    generalQuestions: 'Trivia Questions',
    questionsDescription: 'Various questions and a points system for members.',
    serverSafety: 'Server Safety',
    securityTitle: 'Security',
    securityDescription: 'Configure community protection tools.',
    suspiciousLinks: 'Suspicious Link Protection',
    suspiciousLinksDescription: 'Detect unauthorized links',
    antiSpam: 'Anti-Spam',
    antiSpamDescription: 'Detect repeated messages sent quickly',
    massMentions: 'Mass Mention Protection',
    massMentionsDescription: 'Detect excessive member mentions',
    adminAlerts: 'Admin Alerts',
    adminAlertsDescription: 'Notify staff about unusual activity',
    saveSecurity: 'Save Security Settings',
    welcomeTitle: 'Welcome System',
    welcomeDescription: 'Create a welcome message for new members.',
    messageSettings: 'Message Settings',
    messageSettingsDescription: 'Customize the channel and message.',
    welcomeChannel: 'Welcome Channel',
    welcomeMessage: 'Welcome Message',
    welcomeMessagePlaceholder: 'Welcome {user}! We are happy to have you in our server! 🩵',
    enableWelcome: 'Enable Welcome',
    enableWelcomeDescription: 'Send a message when a member joins',
    messagePreview: 'Message Preview',
    previewDescription: 'This is how the message may appear in Discord.',
    previewWelcome: 'Welcome @NewMember! We are happy to have you here! 🩵',
    previewTime: 'Today at 02:26',
    customization: 'Customization',
    settingsTitle: 'Bot Settings',
    settingsDescription: 'General settings and interface preferences.',
    botName: 'Bot Name',
    commandPrefix: 'Command Prefix',
    dashboardLanguage: 'Dashboard Language',
    darkMode: 'Dark Mode',
    darkModeDescription: 'A comfortable dark interface',
    saveSettings: 'Save Settings',
    demoNotice: 'Note: This is a demo interface. Discord integration, real login and persistent settings will be added later.',
    footerText: 'Made for your community 🩵',
    savedSuccessfully: 'Saved successfully',
    saved: 'Changes saved in demo mode',
    updated: 'Bot name updated in preview',
    option: 'Option updated in preview'
  },

  zh: {
    chooseLanguage: '请选择您喜欢的语言',
    languageNote: '选择语言以进入 ZEVEN',
    dashboardSubtitle: 'Discord 机器人控制面板',
    demoServer: '演示服务器',
    mainMenu: '主菜单',
    overview: '总览',
    tickets: '工单与支持',
    logs: '活动日志',
    games: '游戏',
    security: '安全防护',
    welcome: '欢迎',
    system: '系统',
    settings: '设置',
    demoMode: '演示模式',
    localData: '本地数据，尚未连接 Discord',
    demoUser: '演示用户',
    demoAccount: '演示账户',
    hello: '欢迎来到',
    overviewDescription: '管理机器人、监控系统并管理您的社区。',
    customizeBot: '⚙ 自定义机器人',
    openTickets: '未关闭工单',
    serverMembers: '服务器成员',
    recordedEvents: '记录的事件',
    botStatus: '机器人状态',
    demo: '演示',
    interfaceReady: '界面已就绪',
    notConnected: '未连接',
    lastWeek: '较上周',
    recentActivity: '最近活动',
    activitySummary: '演示服务器活动摘要',
    viewAll: '查看全部 →',
    activityTicket: '支持工单 #1024 已关闭',
    activityFiveMinutes: '管理员 · 5 分钟前',
    activityMember: '新成员加入：ZevenUser',
    activityEighteenMinutes: '18 分钟前',
    activityLink: '检测到可疑演示链接',
    activitySecurityTime: '安全系统 · 1 小时前',
    activityGame: '猜数字游戏已开始',
    activityGameTime: '在 #games · 2 小时前',
    systems: '系统',
    availableModules: '可用机器人模块',
    demoView: '● 演示视图',
    technicalSupport: '技术支持',
    ready: '就绪',
    funChallenges: '娱乐与挑战',
    eventHistory: '事件记录',
    communitySafety: '社区安全',
    newMembers: '新成员',
    ticketsTitle: '工单与支持',
    ticketsDescription: '配置服务器成员支持系统。',
    currentlyOpen: '当前未关闭',
    resolvedToday: '今日已解决',
    averageResponse: '平均响应时间',
    minutes: '分钟',
    ticketSettings: '工单设置',
    ticketSettingsDescription: '配置工单消息和频道。',
    demoSetting: '演示设置',
    ticketChannel: '工单频道',
    ticketTitleLabel: '工单消息标题',
    ticketTitlePlaceholder: '您需要帮助吗？',
    ticketMessage: '工单消息',
    ticketMessagePlaceholder: '点击下方按钮创建新工单，我们的支持团队将为您提供帮助。',
    oneTicket: '每位成员只能有一个工单',
    oneTicketDescription: '防止同时创建多个未关闭工单',
    saveChanges: '保存更改',
    serverMonitoring: '服务器监控',
    logsTitle: '活动日志',
    logsDescription: '查看已记录的事件和操作。',
    recentEvents: '最近事件',
    sampleData: '示例界面数据',
    allEvents: '所有事件',
    joinsLeaves: '加入与离开',
    moderation: '管理操作',
    event: '事件',
    user: '用户',
    channel: '频道',
    time: '时间',
    status: '状态',
    memberJoined: '成员加入',
    messageDeleted: '消息已删除',
    roleUpdated: '角色已更新',
    blockedLink: '链接已拦截',
    fiveMinutesAgo: '5 分钟前',
    eighteenMinutesAgo: '18 分钟前',
    oneHourAgo: '1 小时前',
    twoHoursAgo: '2 小时前',
    normal: '正常',
    logged: '已记录',
    alert: '警告',
    funInteraction: '娱乐与互动',
    gamesTitle: '游戏',
    gamesDescription: '配置服务器成员可玩的游戏。',
    guessNumber: '猜数字',
    guessDescription: '挑战成员猜出正确数字。',
    enableGame: '启用游戏',
    rockPaperScissors: '石头剪刀布',
    rpsDescription: '两位成员之间或与机器人进行快速游戏。',
    generalQuestions: '知识问答',
    questionsDescription: '为成员提供各种问题和积分系统。',
    serverSafety: '服务器安全',
    securityTitle: '安全防护',
    securityDescription: '配置社区保护工具。',
    suspiciousLinks: '可疑链接保护',
    suspiciousLinksDescription: '检测未经授权的链接',
    antiSpam: '防刷屏',
    antiSpamDescription: '检测短时间内重复发送的消息',
    massMentions: '大量提及保护',
    massMentionsDescription: '检测过多的成员提及',
    adminAlerts: '管理员警报',
    adminAlertsDescription: '异常活动时通知工作人员',
    saveSecurity: '保存安全设置',
    welcomeTitle: '欢迎系统',
    welcomeDescription: '为新成员创建欢迎消息。',
    messageSettings: '消息设置',
    messageSettingsDescription: '自定义频道和消息。',
    welcomeChannel: '欢迎频道',
    welcomeMessage: '欢迎消息',
    welcomeMessagePlaceholder: '欢迎 {user}！很高兴您加入我们的服务器！🩵',
    enableWelcome: '启用欢迎功能',
    enableWelcomeDescription: '成员加入时发送消息',
    messagePreview: '消息预览',
    previewDescription: '消息在 Discord 中可能显示的样式。',
    previewWelcome: '欢迎 @NewMember！很高兴您来到这里！🩵',
    previewTime: '今天 02:26',
    customization: '自定义',
    settingsTitle: '机器人设置',
    settingsDescription: '常规设置和界面偏好。',
    botName: '机器人名称',
    commandPrefix: '命令前缀',
    dashboardLanguage: '控制面板语言',
    darkMode: '深色模式',
    darkModeDescription: '舒适的深色界面',
    saveSettings: '保存设置',
    demoNotice: '注意：这是一个演示界面。Discord 集成、真实登录和持久化设置将在以后添加。',
    footerText: '为您的社区打造 🩵',
    savedSuccessfully: '保存成功',
    saved: '演示模式下更改已保存',
    updated: '机器人名称已更新',
    option: '选项已更新'
  },

  fr: {
    chooseLanguage: 'Choisissez votre langue préférée',
    languageNote: 'Choisissez votre langue pour accéder à ZEVEN',
    dashboardSubtitle: 'Tableau de bord du bot Discord',
    demoServer: 'Serveur de démonstration',
    mainMenu: 'MENU PRINCIPAL',
    overview: 'Vue générale',
    tickets: 'Tickets et support',
    logs: 'Journal d’activité',
    games: 'Jeux',
    security: 'Sécurité',
    welcome: 'Bienvenue',
    system: 'SYSTÈME',
    settings: 'Paramètres',
    demoMode: 'MODE DÉMO',
    localData: 'Données locales, non connecté à Discord',
    demoUser: 'Utilisateur démo',
    demoAccount: 'Compte démo',
    hello: 'Bienvenue sur',
    overviewDescription: 'Contrôlez votre bot, surveillez ses systèmes et gérez votre communauté.',
    customizeBot: '⚙ Personnaliser le bot',
    openTickets: 'Tickets ouverts',
    serverMembers: 'Membres du serveur',
    recordedEvents: 'Événements enregistrés',
    botStatus: 'État du bot',
    demo: 'Démo',
    interfaceReady: 'Interface prête',
    notConnected: 'Non connecté',
    lastWeek: 'par rapport à la semaine dernière',
    recentActivity: 'Activité récente',
    activitySummary: 'Résumé de l’activité du serveur démo',
    viewAll: 'Tout voir →',
    activityTicket: 'Le ticket d’assistance #1024 a été fermé',
    activityFiveMinutes: 'Par Admin · il y a 5 minutes',
    activityMember: 'Nouveau membre : ZevenUser',
    activityEighteenMinutes: 'Il y a 18 minutes',
    activityLink: 'Lien de démonstration suspect détecté',
    activitySecurityTime: 'Système de sécurité · il y a 1 heure',
    activityGame: 'Le jeu de devinettes a commencé',
    activityGameTime: 'Dans #games · il y a 2 heures',
    systems: 'Systèmes',
    availableModules: 'Modules du bot disponibles',
    demoView: '● Vue démo',
    technicalSupport: 'Assistance technique',
    ready: 'Prêt',
    funChallenges: 'Jeux et défis',
    eventHistory: 'Historique des événements',
    communitySafety: 'Sécurité de la communauté',
    newMembers: 'Nouveaux membres',
    ticketsTitle: 'Tickets et support',
    ticketsDescription: 'Configurez le système d’assistance des membres.',
    currentlyOpen: 'Actuellement ouverts',
    resolvedToday: 'Résolus aujourd’hui',
    averageResponse: 'Réponse moyenne',
    minutes: 'minutes',
    ticketSettings: 'Paramètres des tickets',
    ticketSettingsDescription: 'Configurez le message et le salon des tickets.',
    demoSetting: 'Paramètre démo',
    ticketChannel: 'Salon des tickets',
    ticketTitleLabel: 'Titre du message du ticket',
    ticketTitlePlaceholder: 'Avez-vous besoin d’aide ?',
    ticketMessage: 'Message du ticket',
    ticketMessagePlaceholder: 'Cliquez sur le bouton ci-dessous pour ouvrir un ticket. Notre équipe vous aidera.',
    oneTicket: 'Un ticket par membre',
    oneTicketDescription: 'Empêcher plusieurs tickets ouverts',
    saveChanges: 'Enregistrer les modifications',
    serverMonitoring: 'Surveillance du serveur',
    logsTitle: 'Journal d’activité',
    logsDescription: 'Consultez les événements et les actions enregistrés.',
    recentEvents: 'Événements récents',
    sampleData: 'Données de démonstration',
    allEvents: 'Tous les événements',
    joinsLeaves: 'Arrivées et départs',
    moderation: 'Modération',
    event: 'Événement',
    user: 'Utilisateur',
    channel: 'Salon',
    time: 'Heure',
    status: 'Statut',
    memberJoined: 'Membre arrivé',
    messageDeleted: 'Message supprimé',
    roleUpdated: 'Rôle modifié',
    blockedLink: 'Lien bloqué',
    fiveMinutesAgo: 'Il y a 5 min',
    eighteenMinutesAgo: 'Il y a 18 min',
    oneHourAgo: 'Il y a 1 heure',
    twoHoursAgo: 'Il y a 2 heures',
    normal: 'Normal',
    logged: 'Enregistré',
    alert: 'Alerte',
    funInteraction: 'Divertissement et interaction',
    gamesTitle: 'Jeux',
    gamesDescription: 'Configurez les jeux disponibles pour les membres.',
    guessNumber: 'Devinez le nombre',
    guessDescription: 'Défiez les membres pour trouver le bon nombre.',
    enableGame: 'Activer le jeu',
    rockPaperScissors: 'Pierre, feuille, ciseaux',
    rpsDescription: 'Un jeu rapide entre deux membres ou contre le bot.',
    generalQuestions: 'Questions de culture générale',
    questionsDescription: 'Des questions variées et un système de points.',
    serverSafety: 'Sécurité du serveur',
    securityTitle: 'Sécurité',
    securityDescription: 'Configurez les outils de protection de la communauté.',
    suspiciousLinks: 'Protection contre les liens suspects',
    suspiciousLinksDescription: 'Détecter les liens non autorisés',
    antiSpam: 'Anti-spam',
    antiSpamDescription: 'Détecter les messages répétés rapidement',
    massMentions: 'Protection contre les mentions multiples',
    massMentionsDescription: 'Détecter les mentions excessives',
    adminAlerts: 'Alertes administrateur',
    adminAlertsDescription: 'Avertir le personnel en cas d’activité inhabituelle',
    saveSecurity: 'Enregistrer les paramètres de sécurité',
    welcomeTitle: 'Système de bienvenue',
    welcomeDescription: 'Créez un message de bienvenue pour les nouveaux membres.',
    messageSettings: 'Paramètres du message',
    messageSettingsDescription: 'Personnalisez le salon et le message.',
    welcomeChannel: 'Salon de bienvenue',
    welcomeMessage: 'Message de bienvenue',
    welcomeMessagePlaceholder: 'Bienvenue {user} ! Nous sommes ravis de vous accueillir ! 🩵',
    enableWelcome: 'Activer le bienvenue',
    enableWelcomeDescription: 'Envoyer un message lorsqu’un membre arrive',
    messagePreview: 'Aperçu du message',
    previewDescription: 'Voici comment le message peut apparaître sur Discord.',
    previewWelcome: 'Bienvenue @NewMember ! Ravi de vous accueillir ! 🩵',
    previewTime: 'Aujourd’hui à 02:26',
    customization: 'Personnalisation',
    settingsTitle: 'Paramètres du bot',
    settingsDescription: 'Paramètres généraux et préférences de l’interface.',
    botName: 'Nom du bot',
    commandPrefix: 'Préfixe des commandes',
    dashboardLanguage: 'Langue du tableau de bord',
    darkMode: 'Mode sombre',
    darkModeDescription: 'Une interface sombre et confortable',
    saveSettings: 'Enregistrer les paramètres',
    demoNotice: 'Remarque : ceci est une interface de démonstration. L’intégration Discord, la connexion réelle et la sauvegarde permanente seront ajoutées plus tard.',
    footerText: 'Créé pour votre communauté 🩵',
    savedSuccessfully: 'Enregistré avec succès',
    saved: 'Modifications enregistrées en mode démo',
    updated: 'Nom du bot mis à jour',
    option: 'Option mise à jour'
  },

  de: {
    chooseLanguage: 'Wählen Sie Ihre bevorzugte Sprache',
    languageNote: 'Wählen Sie Ihre Sprache, um ZEVEN zu öffnen',
    dashboardSubtitle: 'Discord-Bot-Dashboard',
    demoServer: 'Demo-Server',
    mainMenu: 'HAUPTMENÜ',
    overview: 'Übersicht',
    tickets: 'Tickets & Support',
    logs: 'Aktivitätsprotokoll',
    games: 'Spiele',
    security: 'Sicherheit',
    welcome: 'Willkommen',
    system: 'SYSTEM',
    settings: 'Einstellungen',
    demoMode: 'DEMOMODUS',
    localData: 'Lokale Daten, nicht mit Discord verbunden',
    demoUser: 'Demo-Benutzer',
    demoAccount: 'Demo-Konto',
    hello: 'Willkommen bei',
    overviewDescription: 'Steuere deinen Bot, überwache seine Systeme und verwalte deine Community.',
    customizeBot: '⚙ Bot anpassen',
    openTickets: 'Offene Tickets',
    serverMembers: 'Servermitglieder',
    recordedEvents: 'Aufgezeichnete Ereignisse',
    botStatus: 'Bot-Status',
    demo: 'Demo',
    interfaceReady: 'Oberfläche bereit',
    notConnected: 'Nicht verbunden',
    lastWeek: 'im Vergleich zur Vorwoche',
    recentActivity: 'Letzte Aktivitäten',
    activitySummary: 'Aktivitätsübersicht des Demo-Servers',
    viewAll: 'Alle anzeigen →',
    activityTicket: 'Support-Ticket #1024 wurde geschlossen',
    activityFiveMinutes: 'Von Admin · vor 5 Minuten',
    activityMember: 'Neues Mitglied beigetreten: ZevenUser',
    activityEighteenMinutes: 'Vor 18 Minuten',
    activityLink: 'Verdächtiger Demo-Link erkannt',
    activitySecurityTime: 'Sicherheitssystem · vor 1 Stunde',
    activityGame: 'Ratespiel gestartet',
    activityGameTime: 'In #games · vor 2 Stunden',
    systems: 'Systeme',
    availableModules: 'Verfügbare Bot-Module',
    demoView: '● Demo-Ansicht',
    technicalSupport: 'Technischer Support',
    ready: 'Bereit',
    funChallenges: 'Spaß und Herausforderungen',
    eventHistory: 'Ereignisverlauf',
    communitySafety: 'Community-Sicherheit',
    newMembers: 'Neue Mitglieder',
    ticketsTitle: 'Tickets & Support',
    ticketsDescription: 'Konfiguriere das Supportsystem für Mitglieder.',
    currentlyOpen: 'Derzeit offen',
    resolvedToday: 'Heute gelöst',
    averageResponse: 'Durchschnittliche Antwortzeit',
    minutes: 'Minuten',
    ticketSettings: 'Ticket-Einstellungen',
    ticketSettingsDescription: 'Konfiguriere die Ticketnachricht und den Kanal.',
    demoSetting: 'Demo-Einstellung',
    ticketChannel: 'Ticket-Kanal',
    ticketTitleLabel: 'Titel der Ticketnachricht',
    ticketTitlePlaceholder: 'Brauchst du Hilfe?',
    ticketMessage: 'Ticketnachricht',
    ticketMessagePlaceholder: 'Klicke auf die Schaltfläche unten, um ein Ticket zu öffnen. Unser Support-Team hilft dir.',
    oneTicket: 'Ein Ticket pro Mitglied',
    oneTicketDescription: 'Mehrere offene Tickets verhindern',
    saveChanges: 'Änderungen speichern',
    serverMonitoring: 'Serverüberwachung',
    logsTitle: 'Aktivitätsprotokoll',
    logsDescription: 'Überprüfe aufgezeichnete Ereignisse und Aktionen.',
    recentEvents: 'Letzte Ereignisse',
    sampleData: 'Beispieldaten der Oberfläche',
    allEvents: 'Alle Ereignisse',
    joinsLeaves: 'Beitritte und Austritte',
    moderation: 'Moderation',
    event: 'Ereignis',
    user: 'Benutzer',
    channel: 'Kanal',
    time: 'Zeit',
    status: 'Status',
    memberJoined: 'Mitglied beigetreten',
    messageDeleted: 'Nachricht gelöscht',
    roleUpdated: 'Rolle aktualisiert',
    blockedLink: 'Link blockiert',
    fiveMinutesAgo: 'Vor 5 Min.',
    eighteenMinutesAgo: 'Vor 18 Min.',
    oneHourAgo: 'Vor 1 Stunde',
    twoHoursAgo: 'Vor 2 Stunden',
    normal: 'Normal',
    logged: 'Protokolliert',
    alert: 'Warnung',
    funInteraction: 'Spaß und Interaktion',
    gamesTitle: 'Spiele',
    gamesDescription: 'Konfiguriere Spiele für Servermitglieder.',
    guessNumber: 'Zahl erraten',
    guessDescription: 'Fordere Mitglieder heraus, die richtige Zahl zu erraten.',
    enableGame: 'Spiel aktivieren',
    rockPaperScissors: 'Schere, Stein, Papier',
    rpsDescription: 'Ein schnelles Spiel zwischen zwei Mitgliedern oder gegen den Bot.',
    generalQuestions: 'Wissensfragen',
    questionsDescription: 'Verschiedene Fragen und ein Punktesystem für Mitglieder.',
    serverSafety: 'Serversicherheit',
    securityTitle: 'Sicherheit',
    securityDescription: 'Konfiguriere Schutzwerkzeuge für die Community.',
    suspiciousLinks: 'Schutz vor verdächtigen Links',
    suspiciousLinksDescription: 'Nicht autorisierte Links erkennen',
    antiSpam: 'Anti-Spam',
    antiSpamDescription: 'Schnell wiederholte Nachrichten erkennen',
    massMentions: 'Schutz vor Massen-Erwähnungen',
    massMentionsDescription: 'Übermäßige Mitglieder-Erwähnungen erkennen',
    adminAlerts: 'Admin-Benachrichtigungen',
    adminAlertsDescription: 'Team über ungewöhnliche Aktivitäten informieren',
    saveSecurity: 'Sicherheitseinstellungen speichern',
    welcomeTitle: 'Begrüßungssystem',
    welcomeDescription: 'Erstelle eine Begrüßungsnachricht für neue Mitglieder.',
    messageSettings: 'Nachrichteneinstellungen',
    messageSettingsDescription: 'Passe Kanal und Nachricht an.',
    welcomeChannel: 'Begrüßungskanal',
    welcomeMessage: 'Begrüßungsnachricht',
    welcomeMessagePlaceholder: 'Willkommen {user}! Schön, dass du auf unserem Server bist! 🩵',
    enableWelcome: 'Begrüßung aktivieren',
    enableWelcomeDescription: 'Nachricht senden, wenn ein Mitglied beitritt',
    messagePreview: 'Nachrichtenvorschau',
    previewDescription: 'So könnte die Nachricht in Discord aussehen.',
    previewWelcome: 'Willkommen @NewMember! Schön, dass du hier bist! 🩵',
    previewTime: 'Heute um 02:26',
    customization: 'Anpassung',
    settingsTitle: 'Bot-Einstellungen',
    settingsDescription: 'Allgemeine Einstellungen und Oberflächenpräferenzen.',
    botName: 'Bot-Name',
    commandPrefix: 'Befehlspräfix',
    dashboardLanguage: 'Dashboard-Sprache',
    darkMode: 'Dunkelmodus',
    darkModeDescription: 'Eine angenehme dunkle Oberfläche',
    saveSettings: 'Einstellungen speichern',
    demoNotice: 'Hinweis: Dies ist eine Demo-Oberfläche. Discord-Integration, echte Anmeldung und dauerhafte Einstellungen werden später hinzugefügt.',
    footerText: 'Für deine Community erstellt 🩵',
    savedSuccessfully: 'Erfolgreich gespeichert',
    saved: 'Änderungen im Demomodus gespeichert',
    updated: 'Botname wurde aktualisiert',
    option: 'Option wurde aktualisiert'
  },

  ja: {
    chooseLanguage: '使用する言語を選択してください',
    languageNote: '言語を選択して ZEVEN に進んでください',
    dashboardSubtitle: 'Discord ボットダッシュボード',
    demoServer: 'デモサーバー',
    mainMenu: 'メインメニュー',
    overview: '概要',
    tickets: 'チケットとサポート',
    logs: 'アクティビティログ',
    games: 'ゲーム',
    security: 'セキュリティ',
    welcome: 'ウェルカム',
    system: 'システム',
    settings: '設定',
    demoMode: 'デモモード',
    localData: 'ローカルデータ・Discord未接続',
    demoUser: 'デモユーザー',
    demoAccount: 'デモアカウント',
    hello: 'ようこそ',
    overviewDescription: 'ボットを管理し、システムを監視してコミュニティを運営します。',
    customizeBot: '⚙ ボットをカスタマイズ',
    openTickets: '未対応チケット',
    serverMembers: 'サーバーメンバー',
    recordedEvents: '記録されたイベント',
    botStatus: 'ボットの状態',
    demo: 'デモ',
    interfaceReady: '画面の準備完了',
    notConnected: '未接続',
    lastWeek: '先週との比較',
    recentActivity: '最近のアクティビティ',
    activitySummary: 'デモサーバーの活動概要',
    viewAll: 'すべて表示 →',
    activityTicket: 'サポートチケット #1024 が閉じられました',
    activityFiveMinutes: '管理者 · 5分前',
    activityMember: '新しいメンバーが参加しました：ZevenUser',
    activityEighteenMinutes: '18分前',
    activityLink: '不審なデモリンクを検出しました',
    activitySecurityTime: 'セキュリティシステム · 1時間前',
    activityGame: '数字当てゲームが開始されました',
    activityGameTime: '#games · 2時間前',
    systems: 'システム',
    availableModules: '利用可能なボット機能',
    demoView: '● デモ表示',
    technicalSupport: 'テクニカルサポート',
    ready: '準備完了',
    funChallenges: 'ゲームとチャレンジ',
    eventHistory: 'イベント履歴',
    communitySafety: 'コミュニティの安全',
    newMembers: '新しいメンバー',
    ticketsTitle: 'チケットとサポート',
    ticketsDescription: 'メンバーサポートシステムを設定します。',
    currentlyOpen: '現在対応中',
    resolvedToday: '本日の解決数',
    averageResponse: '平均応答時間',
    minutes: '分',
    ticketSettings: 'チケット設定',
    ticketSettingsDescription: 'チケットのメッセージとチャンネルを設定します。',
    demoSetting: 'デモ設定',
    ticketChannel: 'チケットチャンネル',
    ticketTitleLabel: 'チケットメッセージのタイトル',
    ticketTitlePlaceholder: 'お困りですか？',
    ticketMessage: 'チケットメッセージ',
    ticketMessagePlaceholder: '下のボタンをクリックしてチケットを作成してください。サポートチームがお手伝いします。',
    oneTicket: 'メンバーごとにチケット1件',
    oneTicketDescription: '複数の未完了チケットを防止します',
    saveChanges: '変更を保存',
    serverMonitoring: 'サーバー監視',
    logsTitle: 'アクティビティログ',
    logsDescription: '記録されたイベントと操作を確認します。',
    recentEvents: '最近のイベント',
    sampleData: 'サンプルデータ',
    allEvents: 'すべてのイベント',
    joinsLeaves: '参加と退出',
    moderation: 'モデレーション',
    event: 'イベント',
    user: 'ユーザー',
    channel: 'チャンネル',
    time: '時間',
    status: '状態',
    memberJoined: 'メンバーが参加',
    messageDeleted: 'メッセージを削除',
    roleUpdated: 'ロールを更新',
    blockedLink: 'リンクをブロック',
    fiveMinutesAgo: '5分前',
    eighteenMinutesAgo: '18分前',
    oneHourAgo: '1時間前',
    twoHoursAgo: '2時間前',
    normal: '正常',
    logged: '記録済み',
    alert: '警告',
    funInteraction: 'ゲームと交流',
    gamesTitle: 'ゲーム',
    gamesDescription: 'サーバーメンバーが利用できるゲームを設定します。',
    guessNumber: '数字当て',
    guessDescription: '正しい数字を当てるゲームです。',
    enableGame: 'ゲームを有効にする',
    rockPaperScissors: 'じゃんけん',
    rpsDescription: 'メンバー同士、またはボットと対戦できます。',
    generalQuestions: 'クイズ',
    questionsDescription: 'さまざまな問題とポイントシステムを提供します。',
    serverSafety: 'サーバーの安全',
    securityTitle: 'セキュリティ',
    securityDescription: 'コミュニティ保護機能を設定します。',
    suspiciousLinks: '不審なリンクの保護',
    suspiciousLinksDescription: '許可されていないリンクを検出します',
    antiSpam: 'スパム対策',
    antiSpamDescription: '短時間に繰り返されるメッセージを検出します',
    massMentions: '大量メンション対策',
    massMentionsDescription: '過剰なメンションを検出します',
    adminAlerts: '管理者アラート',
    adminAlertsDescription: '異常な動作をスタッフに通知します',
    saveSecurity: 'セキュリティ設定を保存',
    welcomeTitle: 'ウェルカムシステム',
    welcomeDescription: '新しいメンバーへの歓迎メッセージを作成します。',
    messageSettings: 'メッセージ設定',
    messageSettingsDescription: 'チャンネルとメッセージを設定します。',
    welcomeChannel: 'ウェルカムチャンネル',
    welcomeMessage: 'ウェルカムメッセージ',
    welcomeMessagePlaceholder: '{user} さん、ようこそ！サーバーへの参加を歓迎します！🩵',
    enableWelcome: 'ウェルカムを有効にする',
    enableWelcomeDescription: 'メンバー参加時にメッセージを送信します',
    messagePreview: 'メッセージプレビュー',
    previewDescription: 'Discord でのメッセージ表示例です。',
    previewWelcome: '@NewMember さん、ようこそ！参加してくれて嬉しいです！🩵',
    previewTime: '今日 02:26',
    customization: 'カスタマイズ',
    settingsTitle: 'ボット設定',
    settingsDescription: '一般設定と画面表示の設定。',
    botName: 'ボット名',
    commandPrefix: 'コマンドプレフィックス',
    dashboardLanguage: 'ダッシュボードの言語',
    darkMode: 'ダークモード',
    darkModeDescription: '目に優しい暗い画面',
    saveSettings: '設定を保存',
    demoNotice: '注意：これはデモ画面です。Discord連携、実際のログイン、設定の永続保存は後で追加されます。',
    footerText: 'あなたのコミュニティのために 🩵',
    savedSuccessfully: '保存しました',
    saved: 'デモモードで変更を保存しました',
    updated: 'ボット名を更新しました',
    option: '設定を更新しました'
  },

  ru: {
    chooseLanguage: 'Выберите предпочитаемый язык',
    languageNote: 'Выберите язык, чтобы перейти в ZEVEN',
    dashboardSubtitle: 'Панель управления Discord-ботом',
    demoServer: 'Демо-сервер',
    mainMenu: 'ГЛАВНОЕ МЕНЮ',
    overview: 'Обзор',
    tickets: 'Тикеты и поддержка',
    logs: 'Журнал событий',
    games: 'Игры',
    security: 'Безопасность',
    welcome: 'Приветствие',
    system: 'СИСТЕМА',
    settings: 'Настройки',
    demoMode: 'ДЕМО-РЕЖИМ',
    localData: 'Локальные данные, нет подключения к Discord',
    demoUser: 'Демо-пользователь',
    demoAccount: 'Демо-аккаунт',
    hello: 'Добро пожаловать в',
    overviewDescription: 'Управляйте ботом, следите за его системами и развивайте сообщество.',
    customizeBot: '⚙ Настроить бота',
    openTickets: 'Открытые тикеты',
    serverMembers: 'Участники сервера',
    recordedEvents: 'Записанные события',
    botStatus: 'Статус бота',
    demo: 'Демо',
    interfaceReady: 'Интерфейс готов',
    notConnected: 'Не подключён',
    lastWeek: 'по сравнению с прошлой неделей',
    recentActivity: 'Последняя активность',
    activitySummary: 'Сводка активности демо-сервера',
    viewAll: 'Показать все →',
    activityTicket: 'Тикет поддержки #1024 закрыт',
    activityFiveMinutes: 'Администратор · 5 минут назад',
    activityMember: 'Новый участник присоединился: ZevenUser',
    activityEighteenMinutes: '18 минут назад',
    activityLink: 'Обнаружена подозрительная демо-ссылка',
    activitySecurityTime: 'Система безопасности · 1 час назад',
    activityGame: 'Началась игра «Угадай число»',
    activityGameTime: 'В #games · 2 часа назад',
    systems: 'Системы',
    availableModules: 'Доступные модули бота',
    demoView: '● Демо-режим',
    technicalSupport: 'Техническая поддержка',
    ready: 'Готово',
    funChallenges: 'Развлечения и испытания',
    eventHistory: 'История событий',
    communitySafety: 'Безопасность сообщества',
    newMembers: 'Новые участники',
    ticketsTitle: 'Тикеты и поддержка',
    ticketsDescription: 'Настройте систему поддержки участников.',
    currentlyOpen: 'Сейчас открыто',
    resolvedToday: 'Решено сегодня',
    averageResponse: 'Среднее время ответа',
    minutes: 'минут',
    ticketSettings: 'Настройки тикетов',
    ticketSettingsDescription: 'Настройте сообщение и канал тикетов.',
    demoSetting: 'Демо-настройка',
    ticketChannel: 'Канал тикетов',
    ticketTitleLabel: 'Заголовок сообщения тикета',
    ticketTitlePlaceholder: 'Вам нужна помощь?',
    ticketMessage: 'Сообщение тикета',
    ticketMessagePlaceholder: 'Нажмите кнопку ниже, чтобы открыть тикет. Наша команда поддержки поможет вам.',
    oneTicket: 'Один тикет на участника',
    oneTicketDescription: 'Запретить несколько открытых тикетов',
    saveChanges: 'Сохранить изменения',
    serverMonitoring: 'Мониторинг сервера',
    logsTitle: 'Журнал событий',
    logsDescription: 'Просматривайте записанные события и действия.',
    recentEvents: 'Последние события',
    sampleData: 'Пример данных интерфейса',
    allEvents: 'Все события',
    joinsLeaves: 'Входы и выходы',
    moderation: 'Модерация',
    event: 'Событие',
    user: 'Пользователь',
    channel: 'Канал',
    time: 'Время',
    status: 'Статус',
    memberJoined: 'Участник присоединился',
    messageDeleted: 'Сообщение удалено',
    roleUpdated: 'Роль обновлена',
    blockedLink: 'Ссылка заблокирована',
    fiveMinutesAgo: '5 мин. назад',
    eighteenMinutesAgo: '18 мин. назад',
    oneHourAgo: '1 час назад',
    twoHoursAgo: '2 часа назад',
    normal: 'Нормально',
    logged: 'Записано',
    alert: 'Предупреждение',
    funInteraction: 'Развлечения и общение',
    gamesTitle: 'Игры',
    gamesDescription: 'Настройте игры для участников сервера.',
    guessNumber: 'Угадай число',
    guessDescription: 'Предложите участникам угадать правильное число.',
    enableGame: 'Включить игру',
    rockPaperScissors: 'Камень, ножницы, бумага',
    rpsDescription: 'Быстрая игра между двумя участниками или против бота.',
    generalQuestions: 'Викторина',
    questionsDescription: 'Различные вопросы и система очков для участников.',
    serverSafety: 'Безопасность сервера',
    securityTitle: 'Безопасность',
    securityDescription: 'Настройте инструменты защиты сообщества.',
    suspiciousLinks: 'Защита от подозрительных ссылок',
    suspiciousLinksDescription: 'Обнаружение неразрешённых ссылок',
    antiSpam: 'Антиспам',
    antiSpamDescription: 'Обнаружение повторяющихся сообщений',
    massMentions: 'Защита от массовых упоминаний',
    massMentionsDescription: 'Обнаружение чрезмерных упоминаний участников',
    adminAlerts: 'Оповещения администрации',
    adminAlertsDescription: 'Уведомлять персонал о необычной активности',
    saveSecurity: 'Сохранить настройки безопасности',
    welcomeTitle: 'Система приветствия',
    welcomeDescription: 'Создайте приветственное сообщение для новых участников.',
    messageSettings: 'Настройки сообщения',
    messageSettingsDescription: 'Настройте канал и сообщение.',
    welcomeChannel: 'Канал приветствия',
    welcomeMessage: 'Приветственное сообщение',
    welcomeMessagePlaceholder: 'Добро пожаловать, {user}! Рады видеть вас на нашем сервере! 🩵',
    enableWelcome: 'Включить приветствие',
    enableWelcomeDescription: 'Отправлять сообщение при входе участника',
    messagePreview: 'Предпросмотр сообщения',
    previewDescription: 'Так сообщение может выглядеть в Discord.',
    previewWelcome: 'Добро пожаловать, @NewMember! Рады видеть вас здесь! 🩵',
    previewTime: 'Сегодня в 02:26',
    customization: 'Настройка',
    settingsTitle: 'Настройки бота',
    settingsDescription: 'Общие настройки и параметры интерфейса.',
    botName: 'Имя бота',
    commandPrefix: 'Префикс команд',
    dashboardLanguage: 'Язык панели управления',
    darkMode: 'Тёмный режим',
    darkModeDescription: 'Комфортный тёмный интерфейс',
    saveSettings: 'Сохранить настройки',
    demoNotice: 'Примечание: это демонстрационный интерфейс. Интеграция с Discord, реальный вход и постоянное сохранение настроек будут добавлены позже.',
    footerText: 'Создано для вашего сообщества 🩵',
    savedSuccessfully: 'Успешно сохранено',
    saved: 'Изменения сохранены в демо-режиме',
    updated: 'Имя бота обновлено',
    option: 'Настройка обновлена'
  }
};


/* LANGUAGE STATE */

const LANGUAGE_KEY = 'zeven-language';
const FIRST_VISIT_KEY = 'zeven-language-selected';

let currentLanguage = localStorage.getItem(LANGUAGE_KEY) || 'en';
let toastTimer = null;

if (!LANGUAGES[currentLanguage]) {
  currentLanguage = 'en';
}

function t(key) {
  return LANGUAGES[currentLanguage]?.[key] ??
         LANGUAGES.en[key] ??
         key;
}


/* TRANSLATION */

function translatePage() {
  document.querySelectorAll('[data-i18n]').forEach(element => {
    const key = element.dataset.i18n;
    const translation = t(key);

    if (translation !== key) {
      element.textContent = translation;
    }
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach(element => {
    const key = element.dataset.i18nPlaceholder;
    const translation = t(key);

    if (translation !== key) {
      element.placeholder = translation;
    }
  });

  const languageSelect = document.getElementById('dashboardLanguage');

  if (languageSelect) {
    languageSelect.value = currentLanguage;
  }

  languageButtons.forEach(button => {
    button.classList.toggle(
      'selected',
      button.dataset.lang === currentLanguage
    );
  });

  const isArabic = currentLanguage === 'ar';

  document.documentElement.lang = currentLanguage;
  document.documentElement.dir = isArabic ? 'rtl' : 'ltr';

  document.body.classList.toggle('rtl', isArabic);
  document.body.classList.toggle('ltr', !isArabic);

  const activePage = document.querySelector('.page.active');

  if (activePage && crumb) {
    const pageName = activePage.id.replace('page-', '');
    crumb.textContent = t(pageName);
  }

  document.title = `ZEVEN — ${t('dashboardSubtitle')}`;
}


/* SHOW / HIDE SCREENS */

function showLanguageScreen() {
  if (languageScreen) {
    languageScreen.hidden = false;
    languageScreen.classList.remove('hidden');
  }

  if (appShell) {
    appShell.hidden = true;
    appShell.classList.remove('visible');
  }
}

function showDashboard() {
  if (languageScreen) {
    languageScreen.hidden = true;
    languageScreen.classList.add('hidden');
  }

  if (appShell) {
    appShell.hidden = false;
    appShell.classList.add('visible');
  }
}


/* APPLY LANGUAGE */

function applyLanguage(language) {
  if (!LANGUAGES[language]) return;

  currentLanguage = language;

  localStorage.setItem(LANGUAGE_KEY, language);

  translatePage();
}


/* FIRST LANGUAGE SELECTION */

function selectLanguage(language) {
  if (!LANGUAGES[language]) return;

  applyLanguage(language);

  localStorage.setItem(FIRST_VISIT_KEY, 'yes');

  showDashboard();
  showPage('overview');
}


/* LANGUAGE BUTTONS */

languageButtons.forEach(button => {
  button.addEventListener('click', () => {
    selectLanguage(button.dataset.lang);
  });
});


/* INITIAL SCREEN */

function initializeScreen() {
  const alreadySelected =
    localStorage.getItem(FIRST_VISIT_KEY) === 'yes';

  if (alreadySelected && LANGUAGES[currentLanguage]) {
    applyLanguage(currentLanguage);
    showDashboard();
    showPage('overview');
  } else {
    showLanguageScreen();
  }
}


/* SIDEBAR */

function openSidebar() {
  if (!sidebar || !overlay) return;

  sidebar.classList.add('open');
  overlay.classList.add('show');
  document.body.classList.add('menu-open');
}

function closeSidebar() {
  sidebar?.classList.remove('open');
  overlay?.classList.remove('show');
  document.body.classList.remove('menu-open');
}

function toggleSidebar() {
  if (sidebar?.classList.contains('open')) {
    closeSidebar();
  } else {
    openSidebar();
  }
}

const menuBtn = document.getElementById('menuBtn');
const closeMenu = document.getElementById('closeMenu');

menuBtn?.addEventListener('click', event => {
  event.preventDefault();
  event.stopPropagation();
  toggleSidebar();
});

closeMenu?.addEventListener('click', event => {
  event.preventDefault();
  closeSidebar();
});

overlay?.addEventListener('click', closeSidebar);


/* NAVIGATION */

function showPage(name) {
  const targetPage = document.getElementById(`page-${name}`);

  if (!targetPage) return;

  pages.forEach(page => {
    page.classList.toggle('active', page === targetPage);
  });

  navItems.forEach(button => {
    button.classList.toggle('active', button.dataset.page === name);
  });

  if (crumb) {
    crumb.textContent = t(name);
  }

  closeSidebar();

  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
}

navItems.forEach(button => {
  button.addEventListener('click', () => {
    showPage(button.dataset.page);
  });
});

document.querySelectorAll('[data-goto]').forEach(button => {
  button.addEventListener('click', () => {
    showPage(button.dataset.goto);
  });
});


/* TOAST */

function notify(message = t('saved')) {
  if (!toast) return;

  toast.textContent = message;
  toast.classList.add('show');

  clearTimeout(toastTimer);

  toastTimer = setTimeout(() => {
    toast.classList.remove('show');
  }, 2400);
}


/* SAVE BUTTONS */

document.querySelectorAll('.save-btn:not(#saveName)').forEach(button => {
  button.addEventListener('click', () => {
    notify(t('saved'));
  });
});


/* BOT NAME */

document.getElementById('saveName')?.addEventListener('click', () => {
  const name =
    document.getElementById('botName')?.value.trim() || 'ZEVEN';

  const brandName = document.querySelector('.brand strong');

  if (brandName) {
    brandName.textContent = name;
  }

  notify(t('updated'));
});


/* SWITCHES */

document.querySelectorAll('.switch input').forEach(input => {
  input.addEventListener('change', () => {
    notify(t('option'));
  });
});


/* SETTINGS LANGUAGE */

document.getElementById('dashboardLanguage')?.addEventListener('change', event => {
  const newLanguage = event.target.value;

  if (!LANGUAGES[newLanguage]) return;

  applyLanguage(newLanguage);
  notify(t('saved'));
});


/* START */

initializeScreen();
