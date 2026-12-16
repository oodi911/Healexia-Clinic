const departments = {
  management: {
    title: "الإدارة", enTitle: "Management", icon: "▣", eyebrow: "MANAGEMENT",
    description: "متابعة عمليات العيادة وتنظيم الخدمات وتجربة المراجعين وأداء الفروع.",
    enDescription: "Oversee clinic operations, services, patient experience and branch performance.",
    color: "sage",
    modules: [
      ["إدارة الفروع","إعداد بيانات الفروع والمواقع وساعات العمل.","Branch management","Manage branch details, locations and opening hours.","⌖"],
      ["المرضى والمراجعين","ملفات المراجعين والبيانات الإدارية مع ضوابط خصوصية صارمة.","Patients & visitors","Patient profiles and administrative records with strict privacy controls.","♙"],
      ["المواعيد والحجوزات","إدارة المواعيد والطلبات والتأكيد والإلغاء.","Appointments & bookings","Manage appointments, requests, confirmations and cancellations.","▦"],
      ["الخدمات والتخصصات","تنظيم الخدمات والتخصصات ومدد الجلسات.","Services & specialties","Organize services, specialties and session durations.","✳"],
      ["تجربة العملاء","متابعة الاستفسارات والملاحظات والشكاوى.","Customer experience","Track enquiries, feedback and complaints.","♡"],
      ["العمليات اليومية","إجراءات التشغيل وقوائم المتابعة ومؤشرات الأداء.","Daily operations","Operating procedures, follow-up lists and performance indicators.","⌁"]
    ]
  },
  marketing: {
    title: "التسويق", enTitle: "Marketing", icon: "◈", eyebrow: "MARKETING",
    description: "تخطيط الحملات التسويقية وإدارة المحتوى والقنوات وتحليل النتائج.",
    enDescription: "Plan campaigns, manage content and channels, and measure results.",
    color: "rose",
    modules: [
      ["الحملات الإعلانية","تخطيط الحملات والميزانيات والنتائج.","Advertising campaigns","Plan campaigns, budgets and performance.","◈"],
      ["منصات التواصل","جدولة المحتوى ومتابعة قنوات التواصل.","Social media","Schedule content and manage social channels.","◎"],
      ["العملاء المحتملون","تسجيل الاستفسارات ومصادر العملاء ومراحل المتابعة.","Leads","Capture enquiries, lead sources and follow-up stages.","♧"],
      ["العروض والباقات","إدارة العروض والحملات الموسمية والباقات.","Offers & packages","Manage offers, seasonal campaigns and packages.","◇"],
      ["المحتوى التسويقي","خطة المحتوى والنصوص والمواد الإبداعية.","Marketing content","Content plans, copy and creative assets.","▤"],
      ["تحليلات التسويق","قياس الوصول والتحويل وتكلفة اكتساب العميل.","Marketing analytics","Measure reach, conversion and customer acquisition cost.","⌁"]
    ]
  },
  finance: {
    title: "المالية", enTitle: "Finance", icon: "◉", eyebrow: "FINANCE",
    description: "إدارة الإيرادات والمصروفات والفواتير والتدفقات والتقارير المالية.",
    enDescription: "Manage revenue, expenses, invoices, cash flow and financial reporting.",
    color: "gold",
    modules: [
      ["الإيرادات","متابعة الإيرادات حسب الخدمة والفرع والفترة.","Revenue","Track revenue by service, branch and period.","↗"],
      ["المصروفات","تسجيل المصروفات وتصنيفها ومراجعتها.","Expenses","Record, categorize and review expenses.","↘"],
      ["الفواتير والمدفوعات","الفواتير والتحصيل وحالات الدفع.","Invoices & payments","Invoices, collections and payment status.","▤"],
      ["الميزانيات","تخطيط الميزانية ومقارنة الفعلي بالمخطط.","Budgets","Plan budgets and compare actuals with forecasts.","▥"],
      ["الرواتب والمستحقات","مستحقات الموظفين بالتنسيق مع الموارد البشرية.","Payroll & dues","Employee payroll and dues in coordination with HR.","＄"],
      ["التقارير المالية","تقارير الأداء المالي والتدفقات النقدية.","Financial reports","Financial performance and cash-flow reports.","▦"]
    ]
  },
  hr: {
    title: "الموارد البشرية", enTitle: "Human Resources", icon: "♧", eyebrow: "HUMAN RESOURCES",
    description: "إدارة دورة حياة الموظف من التوظيف وحتى تقييم الأداء والمستحقات.",
    enDescription: "Manage the employee lifecycle from recruitment to performance and payroll.",
    color: "blue",
    modules: [
      ["ملفات الموظفين","البيانات الوظيفية والعقود والمستندات.","Employee records","Employment details, contracts and documents.","♙"],
      ["التوظيف","الوظائف الشاغرة والمرشحون ومراحل المقابلات.","Recruitment","Vacancies, candidates and interview stages.","⌕"],
      ["الحضور والانصراف","سجلات الدوام والتأخير وساعات العمل.","Attendance","Attendance records, lateness and working hours.","◷"],
      ["الإجازات","طلبات الإجازات والأرصدة والاعتمادات.","Leave management","Leave requests, balances and approvals.","▣"],
      ["الأداء والتقييم","الأهداف والتقييمات وخطط التطوير.","Performance & reviews","Goals, reviews and development plans.","✧"],
      ["التدريب والتطوير","برامج التدريب والمهارات والشهادات.","Learning & development","Training programs, skills and certifications.","◇"]
    ]
  },
  website: {
    title: "الموقع الإلكتروني", enTitle: "Website", icon: "◎", eyebrow: "WEBSITE",
    description: "إدارة الموقع المعتمد ومحتواه وصفحاته وخدماته ووسائل التواصل والحجوزات.",
    enDescription: "Manage the approved website, pages, services, contact channels and bookings.",
    color: "sage",
    modules: [
      ["محتوى الصفحات","تعديل نصوص وأقسام صفحات الموقع باللغتين.","Page content","Edit website copy and page sections in both languages.","▤"],
      ["الخدمات والأطباء","إدارة الخدمات والاختصاصيين والملفات التعريفية.","Services & clinicians","Manage services, clinicians and profile information.","✳"],
      ["الصور والوسائط","إدارة الصور والملفات والمواد البصرية.","Images & media","Manage images, files and visual assets.","▧"],
      ["الصفحة الرئيسية","إدارة الواجهة الرئيسية والعناوين والأزرار.","Homepage","Manage the homepage, headlines and calls to action.","⌂"],
      ["طلبات التواصل","متابعة رسائل واستفسارات زوار الموقع.","Contact enquiries","Manage messages and enquiries from website visitors.","✉"],
      ["إعدادات الظهور وSEO","عناوين الصفحات والوصف ومحركات البحث.","SEO & visibility","Page titles, descriptions and search visibility.","⌕"]
    ]
  },
  technology: {
    title: "التكنولوجيا", enTitle: "Technology", icon: "⌘", eyebrow: "TECHNOLOGY",
    description: "إدارة الأنظمة والأجهزة والأمان والصلاحيات والدعم التقني والبنية الرقمية.",
    enDescription: "Manage systems, devices, security, permissions, technical support and infrastructure.",
    color: "slate",
    modules: [
      ["إدارة المستخدمين","إنشاء الحسابات وتفعيلها وتعطيلها.","User management","Create, activate and deactivate accounts.","♙"],
      ["الأدوار والصلاحيات","تحديد الوصول حسب الدور والقسم.","Roles & permissions","Control access by role and department.","⚿"],
      ["الأجهزة والأصول","جرد الأجهزة والتراخيص والأصول التقنية.","Devices & assets","Track devices, licenses and technology assets.","▣"],
      ["الأمن والحماية","سياسات كلمات المرور والجلسات والحماية.","Security","Password, session and protection policies.","⛨"],
      ["النسخ الاحتياطي","خطط النسخ والاستعادة والتحقق من سلامتها.","Backups","Backup and recovery plans with integrity checks.","⤓"],
      ["الدعم الفني","طلبات الدعم والأعطال ومتابعة الحلول.","IT support","Support requests, incidents and resolutions.","⚒"]
    ]
  }
};

const navButtons = [...document.querySelectorAll("[data-section]")];
const overviewPanel = document.getElementById("overviewPanel");
const departmentPanel = document.getElementById("departmentPanel");
const settingsPanel = document.getElementById("settingsPanel");
const breadcrumbCurrent = document.getElementById("breadcrumbCurrent");
const pageTitle = document.getElementById("pageTitle");
const pageSubtitle = document.getElementById("pageSubtitle");
const departmentGrid = document.getElementById("departmentGrid");
const moduleGrid = document.getElementById("moduleGrid");
let currentSection = "overview";
let currentLanguage = "ar";

const descriptions = {
  management: ["إدارة العمليات والمرضى والمواعيد والخدمات.","Operations, patients, appointments and services."],
  marketing: ["الحملات والمحتوى والقنوات وتحليل الأداء.","Campaigns, content, channels and performance analytics."],
  finance: ["الإيرادات والمصروفات والفواتير والتقارير.","Revenue, expenses, invoices and reporting."],
  hr: ["الموظفون والتوظيف والحضور والإجازات.","Employees, recruitment, attendance and leave."],
  website: ["إدارة الموقع الإلكتروني ومحتواه المنشور.","Manage the website and its published content."],
  technology: ["الأنظمة والأمن والمستخدمون والبنية التقنية.","Systems, security, users and technical infrastructure."]
};

const fixedText = {
  ".workspace-card small":["مساحة العمل","WORKSPACE"],
  ".workspace-card strong":["هيلكسيا كلينك","Healexia Clinic"],
  ".nav-label:nth-of-type(1)":["الرئيسية","MAIN"],
  ".nav-label:nth-of-type(2)":["الإدارات","DEPARTMENTS"],
  ".nav-label-bottom":["النظام","SYSTEM"],
  ".nav-item[data-section='overview'] span:nth-child(2)":["نظرة عامة","Overview"],
  ".nav-item[data-section='management'] span:nth-child(2)":["الإدارة","Management"],
  ".nav-item[data-section='marketing'] span:nth-child(2)":["التسويق","Marketing"],
  ".nav-item[data-section='finance'] span:nth-child(2)":["المالية","Finance"],
  ".nav-item[data-section='hr'] span:nth-child(2)":["الموارد البشرية","Human Resources"],
  ".nav-item[data-section='website'] span:nth-child(2)":["الموقع الإلكتروني","Website"],
  ".nav-item[data-section='technology'] span:nth-child(2)":["التكنولوجيا","Technology"],
  ".nav-item[data-section='settings'] span:nth-child(2)":["الإعدادات والصلاحيات","Settings & permissions"],
  ".sidebar-footer strong":["مساحة عمل خاصة","Private workspace"],
  ".sidebar-footer small":["سيتم تفعيل تسجيل الدخول الآمن","Secure sign-in will be enabled"],
  ".breadcrumb span":["هيلكسيا كلينك","Healexia Clinic"],
  ".environment":["بيئة تأسيسية","Foundation preview"],
  ".user-details strong":["المدير العام","General Manager"],
  "#pageTitle":["مركز التحكم الرئيسي","Control Center"],
  "#pageSubtitle":["إدارة أعمال هيلكسيا كلينك من مساحة عمل موحّدة.","Manage Healexia Clinic from one unified workspace."],
  "#todayLabel":["لوحة تأسيسية","Foundation preview"],
  ".setup-banner strong":["تم تأسيس الهيكل الرئيسي للوحة التحكم","The control center structure is in place"],
  ".setup-banner p":["الأقسام جاهزة للتطوير. البيانات والعمليات الفعلية ستُفعّل بعد تجهيز الخادم وقاعدة البيانات والصلاحيات الآمنة.","Departments are ready for development. Live data and operations will be enabled after the backend, database and secure permissions are implemented."],
  ".banner-tag":["المرحلة 1","PHASE 1"],
  "#siteAnalyticsTitle":["إحصائيات الموقع الإلكتروني","Website analytics"],
  ".analytics-section:nth-of-type(1) .analytics-heading p:last-child":["مؤشرات أداء الموقع والزوار وطلبات التواصل.","Website performance, visitor and contact enquiry metrics."],
  ".analytics-section:nth-of-type(1) .data-state":["بانتظار ربط التحليلات","Awaiting analytics connection"],
  "#controlAnalyticsTitle":["إحصائيات لوحة التحكم","Control center analytics"],
  ".control-analytics .analytics-heading p:last-child":["المستخدمون والنشاط والمهام والتنبيهات داخل النظام الإداري.","Users, activity, tasks and alerts across the management system."],
  ".control-analytics .data-state":["بانتظار تفعيل النظام","Awaiting system activation"],
  ".section-heading .eyebrow":["WORKSPACE OVERVIEW","WORKSPACE OVERVIEW"],
  ".section-heading h2":["أقسام هيلكسيا","Healexia departments"],
  ".section-heading p:last-child":["اختر الإدارة التي تريد العمل عليها.","Choose a department to get started."],
  ".next-steps .surface-heading h3":["مراحل بناء النظام","System delivery roadmap"],
  ".next-steps .soft-badge":["قيد التنفيذ","In progress"],
  ".system-summary .surface-heading h3":["حالة التأسيس","Foundation status"],
  ".milestone:nth-child(1) strong":["تأسيس الهيكل العام","Core structure"],
  ".milestone:nth-child(1) small":["القائمة الرئيسية والأقسام الستة","Main navigation and six departments"],
  ".milestone:nth-child(1) em":["مكتمل","Complete"],
  ".milestone:nth-child(2) strong":["تطوير وحدات كل إدارة","Department modules"],
  ".milestone:nth-child(2) small":["الشاشات والعمليات وسير العمل","Screens, processes and workflows"],
  ".milestone:nth-child(2) em":["التالي","Next"],
  ".milestone:nth-child(3) strong":["تجهيز قاعدة البيانات والخادم","Backend and database"],
  ".milestone:nth-child(3) small":["تخزين مركزي وربط آمن","Centralized storage and secure integration"],
  ".milestone:nth-child(3) em":["لاحقاً","Later"],
  ".milestone:nth-child(4) strong":["تسجيل الدخول والصلاحيات","Authentication and permissions"],
  ".milestone:nth-child(4) small":["حساب المدير العام ثم حسابات الموظفين","General manager account, followed by staff accounts"],
  ".milestone:nth-child(4) em":["لاحقاً","Later"],
  ".summary-row:nth-child(1) span":["الأقسام الرئيسية","Main departments"],
  ".summary-row:nth-child(2) span":["حسابات المستخدمين","User accounts"],
  ".summary-row:nth-child(2) strong":["تصميم مبدئي","Planned"],
  ".summary-row:nth-child(3) span":["ربط الموقع","Website integration"],
  ".summary-row:nth-child(3) strong":["لم يبدأ","Not started"],
  ".summary-row:nth-child(4) span":["البيانات التشغيلية","Operational data"],
  ".summary-row:nth-child(4) strong":["غير مفعّلة","Not active"],
  ".summary-note":["لا تُدخل بيانات مرضى أو بيانات مالية حقيقية في هذه النسخة التأسيسية.","Do not enter real patient or financial information in this foundation preview."],
  ".department-intro .soft-badge":["وحدات مخططة","Planned modules"],
  ".module-toolbar h3":["الوحدات التابعة للقسم","Department modules"],
  ".module-toolbar p":["هذه الوحدات تمثل نطاق العمل المقترح للقسم.","These modules represent the proposed scope for this department."],
  ".department-note p":["هذه واجهة تأسيسية وليست نظاماً تشغيلياً بعد. لن يتم حفظ أو عرض بيانات فعلية قبل اكتمال الربط الآمن.","This is a foundation interface, not an operational system. Live data will not be stored or displayed until secure integration is complete."],
  "#settingsPanel .section-heading h2":["الإعدادات والصلاحيات","Settings & permissions"],
  "#settingsPanel .section-heading p:last-child":["إعداد بنية المستخدمين والتحكم بالوصول.","Configure users and access control."],
  ".settings-card:nth-child(1) h3":["حساب المدير العام","General manager account"],
  ".settings-card:nth-child(1) p":["سيكون أول حساب في النظام بصلاحية كاملة على الأقسام الستة.","The first account will have full access to all six departments."],
  ".settings-card:nth-child(1) .soft-badge":["إعداد المصادقة لاحقاً","Authentication setup pending"],
  ".settings-card:nth-child(2) h3":["حسابات الموظفين","Staff accounts"],
  ".settings-card:nth-child(2) p":["إضافة الموظفين لاحقاً وربط كل مستخدم بقسمه وصلاحياته.","Add staff later and assign each user to a department and permission set."],
  ".settings-card:nth-child(2) .soft-badge":["مخطط","Planned"],
  ".settings-card:nth-child(3) h3":["الأدوار والصلاحيات","Roles & permissions"],
  ".settings-card:nth-child(3) p":["مدير عام، مدير قسم، وموظف بصلاحيات محددة.","General manager, department manager and staff roles with scoped access."],
  ".settings-card:nth-child(3) .soft-badge":["مخطط","Planned"],
  ".settings-card:nth-child(4) h3":["سجل التدقيق","Audit log"],
  ".settings-card:nth-child(4) p":["تسجيل عمليات الدخول والتعديلات والإجراءات الإدارية المهمة.","Record sign-ins, changes and important administrative actions."],
  ".settings-card:nth-child(4) .soft-badge":["مخطط","Planned"],
  "#settingsPanel .department-note p":["بيانات الدخول التي زودتنا بها لن تُخزّن في الواجهة أو GitHub. سيتم إعداد الحساب الأول من خلال آلية تهيئة آمنة على الخادم، مع تغيير كلمة المرور المؤقتة قبل الاستخدام الفعلي.","Your supplied login details will not be stored in the interface or GitHub. The first account will be provisioned securely on the server, with a password change required before operational use."],
  ".main-footer span:last-child":["إصدار تأسيسي — غير متصل ببيانات تشغيلية","Foundation preview — not connected to live operational data"]
};

function applyFixedText() {
  Object.entries(fixedText).forEach(([selector, values]) => {
    const node = document.querySelector(selector);
    if (node) node.textContent = values[currentLanguage === "ar" ? 0 : 1];
  });
  const statLabels = currentLanguage === "ar"
    ? [["زيارات الموقع","بانتظار مصدر البيانات"],["الزوار الفريدون","بانتظار مصدر البيانات"],["طلبات التواصل","بانتظار ربط النماذج"],["معدل التحويل","يُحسب بعد الربط"],["المستخدمون النشطون","بعد تفعيل الحسابات"],["الجلسات الحالية","بعد تفعيل تسجيل الدخول"],["العمليات المنفذة","بعد تفعيل سجل النشاط"],["المهام والتنبيهات المفتوحة","بعد تفعيل وحدات العمل"]]
    : [["Website visits","Awaiting data source"],["Unique visitors","Awaiting data source"],["Contact enquiries","Awaiting form integration"],["Conversion rate","Calculated after integration"],["Active users","After accounts are enabled"],["Current sessions","After sign-in is enabled"],["Actions performed","After activity logging is enabled"],["Open tasks & alerts","After work modules are enabled"]];
  document.querySelectorAll(".metric-card").forEach((card, i) => {
    card.querySelector("small").textContent = statLabels[i][0];
    card.querySelector("em").textContent = statLabels[i][1];
  });
  document.querySelectorAll(".analytics-section .eyebrow").forEach((node, i) => {
    node.textContent = currentLanguage === "ar"
      ? (i === 0 ? "WEBSITE ANALYTICS" : "CONTROL CENTER ANALYTICS")
      : (i === 0 ? "WEBSITE ANALYTICS" : "CONTROL CENTER ANALYTICS");
  });
  document.querySelectorAll(".nav-label").forEach((node, i) => {
    const ar = ["الرئيسية","الإدارات","النظام"];
    const en = ["MAIN","DEPARTMENTS","SYSTEM"];
    node.textContent = currentLanguage === "ar" ? ar[i] : en[i];
  });
  const toggle = document.getElementById("languageToggle");
  toggle.textContent = currentLanguage === "ar" ? "EN" : "عربي";
  toggle.setAttribute("aria-label", currentLanguage === "ar" ? "Switch language to English" : "التبديل إلى اللغة العربية");
  document.documentElement.lang = currentLanguage;
  document.documentElement.dir = currentLanguage === "ar" ? "rtl" : "ltr";
  document.body.dir = document.documentElement.dir;
  const search = document.getElementById("moduleSearch");
  search.placeholder = currentLanguage === "ar" ? "ابحث عن وحدة..." : "Search modules...";
  search.setAttribute("aria-label", search.placeholder);
}

function renderDepartmentSubmenus() {
  Object.entries(departments).forEach(([key, item]) => {
    const trigger = document.querySelector(`.nav-item[data-section="${key}"]`);
    if (!trigger) return;
    let menu = document.getElementById(`submenu-${key}`);
    if (!menu) {
      menu = document.createElement("div");
      menu.className = "nav-submenu";
      menu.id = `submenu-${key}`;
      menu.setAttribute("role", "group");
      trigger.insertAdjacentElement("afterend", menu);
    }
    menu.setAttribute("aria-label", currentLanguage === "ar" ? item.title : item.enTitle);
    menu.innerHTML = item.modules.map((module, index) => `
      <button type="button" class="nav-subitem" data-subsection="${key}" data-module-index="${index}">
        <span class="nav-subitem-dot"></span>
        <span>${currentLanguage === "ar" ? module[0] : module[2]}</span>
      </button>`).join("");
  });
}

function renderDepartmentCards() {
  departmentGrid.innerHTML = Object.entries(departments).map(([key, item]) => `
    <button class="department-card ${item.color}" data-open-department="${key}">
      <span class="card-top"><span class="department-symbol">${item.icon}</span><span class="card-arrow">↖</span></span>
      <span class="card-title">${currentLanguage === "ar" ? item.title : item.enTitle}</span>
      <span class="card-description">${descriptions[key][currentLanguage === "ar" ? 0 : 1]}</span>
      <span class="card-bottom"><span>${currentLanguage === "ar" ? "استعراض الوحدات" : "View modules"}</span><span class="module-count">${String(item.modules.length).padStart(2,"0")} ${currentLanguage === "ar" ? "وحدات" : "modules"}</span></span>
    </button>`).join("");
  departmentGrid.querySelectorAll("[data-open-department]").forEach(button => {
    button.addEventListener("click", () => navigate(button.dataset.openDepartment));
  });
}

function renderModules(key, query = "") {
  const list = departments[key].modules.filter(module => {
    const name = currentLanguage === "ar" ? module[0] : module[2];
    const desc = currentLanguage === "ar" ? module[1] : module[3];
    return (name + " " + desc).toLocaleLowerCase().includes(query.trim().toLocaleLowerCase());
  });
  moduleGrid.innerHTML = list.length ? list.map(module => `
    <article class="module-card">
      <span class="module-icon">${module[4]}</span>
      <div class="module-copy"><h4>${currentLanguage === "ar" ? module[0] : module[2]}</h4><p>${currentLanguage === "ar" ? module[1] : module[3]}</p></div>
      <span class="module-status">${currentLanguage === "ar" ? "مخطط" : "Planned"}</span>
    </article>`).join("") : `<div class="no-results">${currentLanguage === "ar" ? "لا توجد وحدات تطابق البحث." : "No modules match your search."}</div>`;
}

function animatePageContent() {
  const content = document.querySelector(".page-content");
  if (!content) return;
  content.classList.remove("page-enter");
  void content.offsetWidth;
  content.classList.add("page-enter");
}

function navigate(section) {
  currentSection = section;
  animatePageContent();
  navButtons.forEach(button => button.classList.toggle("active", button.dataset.section === section));
  const isOverview = section === "overview";
  const isSettings = section === "settings";
  overviewPanel.hidden = !isOverview;
  departmentPanel.hidden = isOverview || isSettings;
  settingsPanel.hidden = !isSettings;
  document.getElementById("sidebar").classList.remove("open");

  if (isOverview) {
    pageTitle.textContent = currentLanguage === "ar" ? "مركز التحكم الرئيسي" : "Control Center";
    pageSubtitle.textContent = currentLanguage === "ar" ? "إدارة أعمال هيلكسيا كلينك من مساحة عمل موحّدة." : "Manage Healexia Clinic from one unified workspace.";
    breadcrumbCurrent.textContent = currentLanguage === "ar" ? "نظرة عامة" : "Overview";
  } else if (isSettings) {
    pageTitle.textContent = currentLanguage === "ar" ? "الإعدادات والصلاحيات" : "Settings & permissions";
    pageSubtitle.textContent = currentLanguage === "ar" ? "إعداد بنية المستخدمين والتحكم بالوصول." : "Configure users and access control.";
    breadcrumbCurrent.textContent = pageTitle.textContent;
  } else {
    const item = departments[section];
    pageTitle.textContent = currentLanguage === "ar" ? item.title : item.enTitle;
    pageSubtitle.textContent = currentLanguage === "ar" ? item.description : item.enDescription;
    breadcrumbCurrent.textContent = pageTitle.textContent;
    document.getElementById("departmentIcon").textContent = item.icon;
    document.getElementById("departmentEyebrow").textContent = item.eyebrow;
    document.getElementById("departmentTitle").textContent = pageTitle.textContent;
    document.getElementById("departmentDescription").textContent = pageSubtitle.textContent;
    document.getElementById("moduleSearch").value = "";
    renderModules(section);
  }
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function setLanguage(language) {
  currentLanguage = language;
  applyFixedText();
  renderDepartmentCards();
  document.querySelectorAll(".nav-dropdown").forEach(menu => {
    const key = menu.id.replace("submenu-","");
    const item = departments[key];
    menu.innerHTML = item.modules.map((module,index) => `
      <button type="button" class="nav-subitem" data-subsection="${key}" data-module-index="${index}">${currentLanguage === "ar" ? module[0] : module[2]}</button>`).join("");
  });
  document.querySelectorAll(".nav-subitem").forEach(button => button.addEventListener("click", () => {
    const key=button.dataset.subsection, index=Number(button.dataset.moduleIndex);
    navigate(key);
    document.querySelectorAll(".nav-subitem").forEach(node=>node.classList.remove("active"));
    button.classList.add("active");
    const target=moduleGrid.children[index];
    if(target){target.classList.add("module-selected");target.scrollIntoView({behavior:"smooth",block:"center"});}
  }));
  if (departments[currentSection]) renderModules(currentSection);
  renderDepartmentSubmenus();
  navigate(currentSection);
  try { localStorage.setItem("healexia-dashboard-language", language); } catch (_) {}
}

renderDepartmentSubmenus();
navButtons.forEach(button => button.addEventListener("click", () => navigate(button.dataset.section)));
document.querySelector(".primary-nav").addEventListener("click", event => {
  const branch = event.target.closest(".nav-subitem");
  if (!branch) return;
  const key = branch.dataset.subsection;
  const index = Number(branch.dataset.moduleIndex);
  navigate(key);
  document.querySelectorAll(".nav-subitem").forEach(node => node.classList.remove("active"));
  branch.classList.add("active");
  requestAnimationFrame(() => {
    const target = moduleGrid.children[index];
    if (target) {
      target.classList.add("module-selected");
      target.scrollIntoView({behavior:"smooth",block:"center"});
    }
  });
});
const moduleSearchInput = document.getElementById("moduleSearch");
const globalSearchInput = document.getElementById("globalSearch");
moduleSearchInput?.addEventListener("input", event => {
  if (departments[currentSection]) renderModules(currentSection, event.target.value);
});
globalSearchInput?.addEventListener("input", event => {
  if (departments[currentSection]) {
    if (moduleSearchInput) moduleSearchInput.value = event.target.value;
    renderModules(currentSection, event.target.value);
  } else {
    const firstDepartment = Object.keys(departments)[0];
    navigate(firstDepartment);
    if (moduleSearchInput) moduleSearchInput.value = event.target.value;
    renderModules(firstDepartment, event.target.value);
  }
});
document.addEventListener("keydown", event => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    globalSearchInput?.focus();
  }
});
document.getElementById("mobileMenu").addEventListener("click", () => {
  document.getElementById("sidebar").classList.toggle("open");
});
document.getElementById("languageToggle").addEventListener("click", () => {
  setLanguage(currentLanguage === "ar" ? "en" : "ar");
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape") document.getElementById("sidebar").classList.remove("open");
});

let savedLanguage = "ar";
try { savedLanguage = localStorage.getItem("healexia-dashboard-language") || "ar"; } catch (_) {}
setLanguage(savedLanguage === "en" ? "en" : "ar");

/* Auto-hide the floating glass navbar while scrolling down; reveal on upward intent. */
(() => {
  const bar = document.querySelector(".topbar");
  if (!bar) return;
  let previousY = window.scrollY;
  let ticking = false;
  const threshold = 7;
  const update = () => {
    const currentY = window.scrollY;
    const delta = currentY - previousY;
    if (currentY <= 24) {
      bar.classList.remove("topbar-hidden");
    } else if (delta > threshold) {
      bar.classList.add("topbar-hidden");
    } else if (delta < -threshold) {
      bar.classList.remove("topbar-hidden");
    }
    previousY = currentY;
    ticking = false;
  };
  window.addEventListener("scroll", () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(update);
    }
  }, {passive:true});
})();
