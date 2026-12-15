const departments = {
  management: {
    title: "الإدارة", icon: "▣", eyebrow: "MANAGEMENT",
    description: "متابعة عمليات العيادة وتنظيم الخدمات وتجربة المراجعين وأداء الفروع.",
    color: "sage",
    modules: [
      ["إدارة الفروع","إعداد بيانات الفروع والمواقع وساعات العمل.","⌖"],
      ["المرضى والمراجعين","ملفات المراجعين والبيانات الإدارية مع ضوابط خصوصية صارمة.","♙"],
      ["المواعيد والحجوزات","إدارة المواعيد والطلبات والتأكيد والإلغاء.","▦"],
      ["الخدمات والتخصصات","تنظيم الخدمات والتخصصات ومدد الجلسات.","✳"],
      ["تجربة العملاء","متابعة الاستفسارات والملاحظات والشكاوى.","♡"],
      ["العمليات اليومية","إجراءات التشغيل وقوائم المتابعة ومؤشرات الأداء.","⌁"]
    ]
  },
  marketing: {
    title: "التسويق", icon: "◈", eyebrow: "MARKETING",
    description: "تخطيط الحملات التسويقية وإدارة المحتوى والقنوات وتحليل النتائج.",
    color: "rose",
    modules: [
      ["الحملات الإعلانية","تخطيط الحملات والميزانيات والنتائج.","◈"],
      ["منصات التواصل","جدولة المحتوى ومتابعة قنوات التواصل.","◎"],
      ["العملاء المحتملون","تسجيل الاستفسارات ومصادر العملاء ومراحل المتابعة.","♧"],
      ["العروض والباقات","إدارة العروض والحملات الموسمية والباقات.","◇"],
      ["المحتوى التسويقي","خطة المحتوى والنصوص والمواد الإبداعية.","▤"],
      ["تحليلات التسويق","قياس الوصول والتحويل وتكلفة اكتساب العميل.","⌁"]
    ]
  },
  finance: {
    title: "المالية", icon: "◉", eyebrow: "FINANCE",
    description: "إدارة الإيرادات والمصروفات والفواتير والتدفقات والتقارير المالية.",
    color: "gold",
    modules: [
      ["الإيرادات","متابعة الإيرادات حسب الخدمة والفرع والفترة.","↗"],
      ["المصروفات","تسجيل المصروفات وتصنيفها ومراجعتها.","↘"],
      ["الفواتير والمدفوعات","الفواتير والتحصيل وحالات الدفع.","▤"],
      ["الميزانيات","تخطيط الميزانية ومقارنة الفعلي بالمخطط.","▥"],
      ["الرواتب والمستحقات","مستحقات الموظفين بالتنسيق مع الموارد البشرية.","＄"],
      ["التقارير المالية","تقارير الأداء المالي والتدفقات النقدية.","▦"]
    ]
  },
  hr: {
    title: "الموارد البشرية", icon: "♧", eyebrow: "HUMAN RESOURCES",
    description: "إدارة دورة حياة الموظف من التوظيف وحتى تقييم الأداء والمستحقات.",
    color: "blue",
    modules: [
      ["ملفات الموظفين","البيانات الوظيفية والعقود والمستندات.","♙"],
      ["التوظيف","الوظائف الشاغرة والمرشحون ومراحل المقابلات.","⌕"],
      ["الحضور والانصراف","سجلات الدوام والتأخير وساعات العمل.","◷"],
      ["الإجازات","طلبات الإجازات والأرصدة والاعتمادات.","▣"],
      ["الأداء والتقييم","الأهداف والتقييمات وخطط التطوير.","✧"],
      ["التدريب والتطوير","برامج التدريب والمهارات والشهادات.","◇"]
    ]
  },
  website: {
    title: "الموقع الإلكتروني", icon: "◎", eyebrow: "WEBSITE",
    description: "إدارة الموقع المعتمد ومحتواه وصفحاته وخدماته ووسائل التواصل والحجوزات.",
    color: "sage",
    modules: [
      ["محتوى الصفحات","تعديل نصوص وأقسام صفحات الموقع باللغتين.","▤"],
      ["الخدمات والأطباء","إدارة الخدمات والاختصاصيين والملفات التعريفية.","✳"],
      ["الصور والوسائط","إدارة الصور والملفات والمواد البصرية.","▧"],
      ["الصفحة الرئيسية","إدارة الواجهة الرئيسية والعناوين والأزرار.","⌂"],
      ["طلبات التواصل","متابعة رسائل واستفسارات زوار الموقع.","✉"],
      ["إعدادات الظهور وSEO","عناوين الصفحات والوصف ومحركات البحث.","⌕"]
    ]
  },
  technology: {
    title: "التكنولوجيا", icon: "⌘", eyebrow: "TECHNOLOGY",
    description: "إدارة الأنظمة والأجهزة والأمان والصلاحيات والدعم التقني والبنية الرقمية.",
    color: "slate",
    modules: [
      ["إدارة المستخدمين","إنشاء الحسابات وتفعيلها وتعطيلها.","♙"],
      ["الأدوار والصلاحيات","تحديد الوصول حسب الدور والقسم.","⚿"],
      ["الأجهزة والأصول","جرد الأجهزة والتراخيص والأصول التقنية.","▣"],
      ["الأمن والحماية","سياسات كلمات المرور والجلسات والحماية.","⛨"],
      ["النسخ الاحتياطي","خطط النسخ والاستعادة والتحقق من سلامتها.","⤓"],
      ["الدعم الفني","طلبات الدعم والأعطال ومتابعة الحلول.","⚒"]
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

const descriptions = {
  management: "إدارة العمليات والمرضى والمواعيد والخدمات.",
  marketing: "الحملات والمحتوى والقنوات وتحليل الأداء.",
  finance: "الإيرادات والمصروفات والفواتير والتقارير.",
  hr: "الموظفون والتوظيف والحضور والإجازات.",
  website: "إدارة الموقع الإلكتروني ومحتواه المنشور.",
  technology: "الأنظمة والأمن والمستخدمون والبنية التقنية."
};

function renderDepartmentCards() {
  departmentGrid.innerHTML = Object.entries(departments).map(([key, item], index) => `
    <button class="department-card ${item.color}" data-open-department="${key}">
      <span class="card-top"><span class="department-symbol">${item.icon}</span><span class="card-arrow">↖</span></span>
      <span class="card-title">${item.title}</span>
      <span class="card-description">${descriptions[key]}</span>
      <span class="card-bottom"><span>استعراض الوحدات</span><span class="module-count">0${item.modules.length} وحدات</span></span>
    </button>`).join("");
  departmentGrid.querySelectorAll("[data-open-department]").forEach(button => {
    button.addEventListener("click", () => navigate(button.dataset.openDepartment));
  });
}

function renderModules(key, query = "") {
  const list = departments[key].modules.filter(module =>
    (module[0] + " " + module[1]).toLocaleLowerCase("ar").includes(query.trim().toLocaleLowerCase("ar"))
  );
  moduleGrid.innerHTML = list.length ? list.map(module => `
    <article class="module-card">
      <span class="module-icon">${module[2]}</span>
      <div class="module-copy"><h4>${module[0]}</h4><p>${module[1]}</p></div>
      <span class="module-status">مخطط</span>
    </article>`).join("") : '<div class="no-results">لا توجد وحدات تطابق البحث.</div>';
}

function navigate(section) {
  currentSection = section;
  navButtons.forEach(button => button.classList.toggle("active", button.dataset.section === section));
  const isOverview = section === "overview";
  const isSettings = section === "settings";
  overviewPanel.hidden = !isOverview;
  departmentPanel.hidden = isOverview || isSettings;
  settingsPanel.hidden = !isSettings;
  document.getElementById("sidebar").classList.remove("open");

  if (isOverview) {
    pageTitle.textContent = "مركز التحكم الرئيسي";
    pageSubtitle.textContent = "إدارة أعمال هيلكسيا كلينك من مساحة عمل موحّدة.";
    breadcrumbCurrent.textContent = "نظرة عامة";
  } else if (isSettings) {
    pageTitle.textContent = "الإعدادات والصلاحيات";
    pageSubtitle.textContent = "إعداد بنية المستخدمين والتحكم بالوصول.";
    breadcrumbCurrent.textContent = "الإعدادات والصلاحيات";
  } else {
    const item = departments[section];
    pageTitle.textContent = item.title;
    pageSubtitle.textContent = item.description;
    breadcrumbCurrent.textContent = item.title;
    document.getElementById("departmentIcon").textContent = item.icon;
    document.getElementById("departmentEyebrow").textContent = item.eyebrow;
    document.getElementById("departmentTitle").textContent = item.title;
    document.getElementById("departmentDescription").textContent = item.description;
    document.getElementById("moduleSearch").value = "";
    renderModules(section);
  }
  window.scrollTo({ top: 0, behavior: "smooth" });
}

navButtons.forEach(button => button.addEventListener("click", () => navigate(button.dataset.section)));
document.getElementById("moduleSearch").addEventListener("input", event => {
  if (departments[currentSection]) renderModules(currentSection, event.target.value);
});
document.getElementById("mobileMenu").addEventListener("click", () => {
  document.getElementById("sidebar").classList.toggle("open");
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape") document.getElementById("sidebar").classList.remove("open");
});

renderDepartmentCards();
