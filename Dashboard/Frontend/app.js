const $ = (id) => document.getElementById(id);
const iconSet = {management:"▣",marketing:"◈",finance:"◉",hr:"♧",website:"◎",technology:"⌘"};
const departments = [
 {id:"management",ar:"الإدارة",en:"Operations",descAr:"إدارة التشغيل اليومي وتجربة المراجعين والفروع والخدمات.",descEn:"Run clinic operations, patient experience, branches and services.",modules:[
  ["branches","إدارة الفروع","Branch management","بيانات الفروع والمواقع وساعات العمل والطاقة التشغيلية.","Branch details, locations, opening hours and capacity.","⌖"],
  ["patients","المرضى والمراجعين","Patients & visitors","سجل المراجعين والملفات الإدارية ومتابعة رحلة المراجع.","Patient directory, administrative profiles and journey tracking.","♙"],
  ["appointments","المواعيد والحجوزات","Appointments","تقويم المواعيد وطلبات الحجز والتأكيد وإعادة الجدولة.","Appointment calendar, booking requests, confirmations and rescheduling.","▦"],
  ["services","الخدمات والتخصصات","Services & specialties","كتالوج الخدمات والتخصصات ومدد الجلسات والأسعار المعتمدة.","Service catalogue, specialties, session lengths and approved pricing.","✳"],
  ["experience","تجربة العملاء","Client experience","الاستفسارات والملاحظات والشكاوى وقياس رضا المراجعين.","Enquiries, feedback, complaints and patient satisfaction.","♡"],
  ["daily","العمليات اليومية","Daily operations","قوائم التشغيل والمتابعة ومؤشرات أداء الفروع.","Operating checklists, follow-ups and branch performance.","⌁"]
 ]},
 {id:"marketing",ar:"التسويق",en:"Marketing",descAr:"تخطيط الحملات وإدارة المحتوى والعملاء المحتملين وقياس النتائج.",descEn:"Plan campaigns, manage content and leads, and measure results.",modules:[
  ["campaigns","الحملات الإعلانية","Campaigns","تخطيط الحملات والقنوات والميزانيات ومراحل التنفيذ.","Campaign planning, channels, budgets and delivery stages.","◈"],
  ["social","منصات التواصل","Social media","تقويم المحتوى وجدولة المنشورات ومتابعة القنوات.","Content calendar, scheduled posts and channel management.","◎"],
  ["leads","العملاء المحتملون","Leads & enquiries","إدارة الاستفسارات ومصادر العملاء ومراحل التحويل والمتابعة.","Enquiries, lead sources, conversion stages and follow-ups.","♧"],
  ["offers","العروض والباقات","Offers & packages","إدارة العروض والباقات وشروطها وفترات سريانها.","Offers, packages, terms and validity periods.","◇"],
  ["content","المحتوى التسويقي","Marketing content","مكتبة المحتوى والنصوص والمواد الإبداعية والموافقات.","Content library, copy, creative assets and approvals.","▤"],
  ["marketingAnalytics","تحليلات التسويق","Marketing analytics","تحليل الوصول والتفاعل والتحويل وتكلفة اكتساب العميل.","Reach, engagement, conversion and acquisition analysis.","⌁"]
 ]},
 {id:"finance",ar:"المالية",en:"Finance",descAr:"متابعة الإيرادات والمصروفات والفواتير والميزانيات والتقارير.",descEn:"Monitor revenue, expenses, invoices, budgets and reports.",modules:[
  ["revenue","الإيرادات","Revenue","متابعة الإيرادات حسب الفرع والخدمة والفترة وطريقة الدفع.","Revenue by branch, service, period and payment method.","↗"],
  ["expenses","المصروفات","Expenses","تسجيل المصروفات وتصنيفها ومراجعتها وربطها بالموافقات.","Expense entry, categorization, review and approvals.","↘"],
  ["invoices","الفواتير والمدفوعات","Invoices & payments","الفواتير والتحصيل والمدفوعات المستحقة والمتأخرة.","Invoices, collections, due payments and overdue balances.","▤"],
  ["budgets","الميزانيات","Budgets","تخطيط الميزانيات ومقارنة المصروف الفعلي بالمخطط.","Budget planning and actual-versus-plan tracking.","▥"],
  ["payroll","الرواتب والمستحقات","Payroll & dues","ملخص الرواتب والاستحقاقات والبدلات والخصومات.","Payroll summaries, dues, allowances and deductions.","＄"],
  ["financialReports","التقارير المالية","Financial reports","تقارير الأداء المالي والتدفقات النقدية والإقفال.","Financial performance, cash flow and close reports.","▦"]
 ]},
 {id:"hr",ar:"الموارد البشرية",en:"Human Resources",descAr:"إدارة الموظفين والتوظيف والحضور والإجازات والتطوير.",descEn:"Manage employees, recruitment, attendance, leave and development.",modules:[
  ["employees","ملفات الموظفين","Employee records","الملفات الوظيفية والعقود والمستندات والبيانات الأساسية.","Employee profiles, contracts, documents and core information.","♙"],
  ["recruitment","التوظيف","Recruitment","الوظائف الشاغرة والمرشحون والمقابلات وعروض العمل.","Vacancies, candidates, interviews and offers.","⌕"],
  ["attendance","الحضور والانصراف","Attendance","سجلات الدوام والتأخير وساعات العمل والورديات.","Attendance, lateness, working hours and shifts.","◷"],
  ["leave","الإجازات","Leave management","طلبات الإجازات والأرصدة ومسارات الاعتماد.","Leave requests, balances and approval workflows.","▣"],
  ["performance","الأداء والتقييم","Performance reviews","الأهداف والتقييمات الدورية وخطط التطوير الفردية.","Goals, periodic reviews and individual development plans.","✧"],
  ["training","التدريب والتطوير","Learning & development","البرامج التدريبية والمهارات والشهادات ومتابعة الإنجاز.","Training programs, skills, certifications and completion.","◇"]
 ]},
 {id:"website",ar:"الموقع الإلكتروني",en:"Website",descAr:"إدارة صفحات الموقع ومحتواه وخدماته ووسائل التواصل والظهور.",descEn:"Manage website pages, content, services, enquiries and visibility.",modules:[
  ["pages","محتوى الصفحات","Page content","تحرير محتوى الصفحات العربية والإنجليزية وإدارة المسودات.","Edit Arabic and English page content and manage drafts.","▤"],
  ["clinicians","الخدمات والأطباء","Services & clinicians","ملفات الأطباء والتخصصات والخدمات المعروضة للزوار.","Clinician profiles, specialties and public-facing services.","✚"],
  ["media","الصور والوسائط","Media library","مكتبة الصور والملفات والمواد البصرية المستخدمة بالموقع.","Images, files and visual assets used on the website.","▧"],
  ["homepage","الصفحة الرئيسية","Homepage","ترتيب أقسام الصفحة الرئيسية والعناوين وأزرار الإجراء.","Homepage sections, headlines and calls to action.","⌂"],
  ["contacts","طلبات التواصل","Contact enquiries","رسائل الزوار وتصنيفها وحالات الرد والمتابعة.","Visitor messages, categorization, response and follow-up.","✉"],
  ["seo","إعدادات الظهور وSEO","SEO & visibility","عناوين الصفحات والوصف والروابط وإعدادات الفهرسة.","Page titles, metadata, URLs and indexing settings.","⌕"]
 ]},
 {id:"technology",ar:"التكنولوجيا",en:"Technology",descAr:"إدارة المستخدمين والصلاحيات والأجهزة والأمن والدعم التقني.",descEn:"Manage users, permissions, devices, security and IT support.",modules:[
  ["users","إدارة المستخدمين","User management","حسابات المستخدمين وحالاتها وربطها بالأقسام والأدوار.","User accounts, status, departments and roles.","♙"],
  ["roles","الأدوار والصلاحيات","Roles & permissions","الأدوار ومصفوفة الصلاحيات ومبدأ أقل وصول لازم.","Roles, permission matrix and least-privilege access.","⚿"],
  ["assets","الأجهزة والأصول","Devices & assets","سجل الأجهزة والتراخيص والأصول التقنية ومواعيد الصيانة.","Devices, licenses, IT assets and maintenance dates.","▣"],
  ["security","الأمن والحماية","Security","سياسات الدخول والجلسات ومراجعات الأمان وسجل التنبيهات.","Sign-in policies, sessions, security reviews and alerts.","⛨"],
  ["backups","النسخ الاحتياطي","Backups & recovery","خطط النسخ الاحتياطي والاستعادة والتحقق من سلامة النسخ.","Backup schedules, recovery plans and integrity checks.","⤓"],
  ["support","الدعم الفني","IT support","طلبات الدعم والأعطال والأولويات واتفاقيات مستوى الخدمة.","Support tickets, incidents, priorities and service levels.","⚒"]
 ]}
];
let language="ar", activeDept="overview", activeModule=null, globalQuery="", toastTimer=null;
const demoRows = {
 management:[["فرع المعادي","القاهرة","نشط","08:00 – 22:00"],["فرع مدينة نصر","القاهرة","نشط","09:00 – 21:00"],["العيادة الأونلاين","رقمي","نشط","طوال اليوم"],["فرع التجمع","القاهرة","قيد التجهيز","قريباً"]],
 marketing:[["حملة التوعية الصحية","Instagram","قيد التشغيل","18 ديسمبر"],["محتوى التغذية الشتوي","Organic","مجدول","20 ديسمبر"],["حملة التعريف بالخدمات","Meta Ads","مسودة","22 ديسمبر"],["رسائل إعادة التفاعل","Email","قيد المراجعة","24 ديسمبر"]],
 finance:[["مصروفات تشغيلية","فرع المعادي","قيد المراجعة","EGP 8,400"],["فاتورة خدمات","فرع مدينة نصر","مدفوعة","EGP 12,000"],["مستحق مورد","المشتريات","مستحق","EGP 4,250"],["تسوية شهرية","الإدارة","مسودة","EGP 6,800"]],
 hr:[["سارة أحمد","أخصائية تغذية","على رأس العمل","دوام كامل"],["مريم خالد","خدمة عملاء","على رأس العمل","دوام كامل"],["عمر محمود","استقبال","إجازة","دوام كامل"],["نور علي","تسويق","فترة تجربة","دوام كامل"]],
 website:[["الصفحة الرئيسية","AR / EN","منشور","آخر تحديث تجريبي"],["صفحة الخدمات","AR / EN","مسودة","تحتاج مراجعة"],["من نحن","AR / EN","منشور","آخر تحديث تجريبي"],["تواصل معنا","AR / EN","منشور","آخر تحديث تجريبي"]],
 technology:[["حساب مدير النظام","Admin","نشط","صلاحية كاملة تجريبية"],["جهاز استقبال 01","Windows","سليم","فرع المعادي"],["نسخة احتياطية تجريبية","Storage","مجدولة","—"],["طلب دعم #104","IT Support","مفتوح","أولوية متوسطة"]]
};
const tableHeaders = {
 management:["العنصر","الموقع / الفئة","الحالة","التفاصيل"],
 marketing:["المبادرة","القناة","الحالة","الموعد"],
 finance:["البند","القسم","الحالة","القيمة"],
 hr:["الاسم","المسمى / الفريق","الحالة","نوع الدوام"],
 website:["الصفحة / الأصل","اللغة","حالة النشر","التحديث"],
 technology:["الأصل / الطلب","النوع","الحالة","التفاصيل"]
};
const pageMetrics = {
 management:[["مواعيد اليوم","18","+8%","calendar"],["طلبات بانتظار المتابعة","07","تحتاج مراجعة","inbox"],["الخدمات النشطة","12","موزعة على الفروع","services"],["رضا المراجعين","—","بانتظار ربط الاستبيانات","heart"]],
 marketing:[["الحملات النشطة","04","+1 هذا الشهر","campaign"],["عملاء محتملون","128","+12.4%","users"],["معدل التفاعل","6.8%","+0.8%","engagement"],["ميزانية الشهر","—","بانتظار الربط المالي","wallet"]],
 finance:[["إجمالي الإيرادات","—","بانتظار ربط النظام المالي","wallet"],["المصروفات","—","بانتظار إدخال البيانات","receipt"],["فواتير مستحقة","07","بيانات عرض","invoice"],["صافي التدفق","—","يحسب بعد الربط","trend"]],
 hr:[["إجمالي الفريق","24","بيانات تجريبية","users"],["حاضرون اليوم","19","من أصل 24","check"],["طلبات إجازة","03","بانتظار الاعتماد","calendar"],["وظائف مفتوحة","02","تجريبية","briefcase"]],
 website:[["الصفحات المنشورة","08","بيانات عرض","web"],["مسودات قيد المراجعة","03","تحتاج اعتماد","draft"],["طلبات التواصل","12","بيانات تجريبية","mail"],["صحة SEO","—","بانتظار فحص فعلي","search"]],
 technology:[["حسابات المستخدمين","08","بيانات عرض فقط","users"],["الأجهزة المسجلة","16","بيانات تجريبية","device"],["التنبيهات الأمنية","02","للمراجعة","shield"],["حالة النسخ الاحتياطي","—","غير متصل","backup"]]
};
const activities = {
 management:[["تم تحديث ساعات عمل فرع المعادي","قبل 18 دقيقة","✓"],["طلب حجز جديد بانتظار المراجعة","قبل 42 دقيقة","＋"],["تمت مراجعة قائمة الخدمات","أمس","↗"]],
 marketing:[["تمت جدولة منشور توعوي","قبل 25 دقيقة","◈"],["تم تحديث مرحلة عميل محتمل","قبل ساعة","↗"],["مسودة حملة جديدة قيد المراجعة","أمس","＋"]],
 finance:[["تم إنشاء مسودة مصروف تشغيلي","قبل 35 دقيقة","＋"],["فاتورة تجريبية تم تغيير حالتها","قبل ساعتين","↗"],["تم إعداد تقرير شهري تجريبي","أمس","▤"]],
 hr:[["تم تسجيل حضور تجريبي","قبل 12 دقيقة","✓"],["طلب إجازة بانتظار الاعتماد","قبل 50 دقيقة","◷"],["تم تحديث ملف موظف تجريبي","أمس","↗"]],
 website:[["تم حفظ مسودة الصفحة الرئيسية","قبل 20 دقيقة","▤"],["طلب تواصل جديد في صندوق العرض","قبل ساعة","✉"],["تم تحديث وصف صفحة الخدمات","أمس","↗"]],
 technology:[["تمت مراجعة صلاحيات دور تجريبي","قبل 15 دقيقة","⚿"],["طلب دعم فني جديد","قبل 48 دقيقة","⚒"],["تم تسجيل أصل تقني تجريبي","أمس","▣"]]
};
const t = (ar,en) => language==="ar" ? ar : en;
const esc = (v) => String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const dept = (id) => departments.find(d=>d.id===id);
const moduleById = (id) => { for(const d of departments){const m=d.modules.find(x=>x[0]===id);if(m)return {dept:d,module:m};} return null; };
function toast(message){const node=$("toastRegion");node.textContent=message;node.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>node.classList.remove("show"),2600);}
function navMarkup(){
 const labels={overview:t("نظرة عامة","Overview"),management:t("الإدارة","Operations"),marketing:t("التسويق","Marketing"),finance:t("المالية","Finance"),hr:t("الموارد البشرية","Human Resources"),website:t("الموقع الإلكتروني","Website"),technology:t("التكنولوجيا","Technology")};
 return `<p class="nav-label">${t("مساحة العمل","WORKSPACE")}</p><button class="nav-item ${activeDept==="overview"?"active":""}" data-go="overview"><span class="nav-icon">▦</span><span>${labels.overview}</span></button><p class="nav-label nav-label-departments">${t("الإدارات الرئيسية","DEPARTMENTS")}</p>`+
 departments.map(d=>`<div class="nav-group"><button class="nav-item nav-department ${activeDept===d.id?"active":""}" data-go="${d.id}"><span class="nav-icon">${iconSet[d.id]}</span><span>${language==="ar"?d.ar:d.en}</span><small>${String(d.modules.length).padStart(2,"0")}</small></button><div class="nav-branches">${d.modules.map(m=>`<button class="nav-subitem ${activeModule===m[0]?"active":""}" data-module="${m[0]}"><i></i><span>${language==="ar"?m[1]:m[2]}</span></button>`).join("")}</div></div>`).join("")+
 `<p class="nav-label nav-label-bottom">${t("النظام","SYSTEM")}</p><button class="nav-item" data-go="settings"><span class="nav-icon">⚙</span><span>${t("الإعدادات والصلاحيات","Settings & access")}</span></button>`;
}
function renderNav(){$("primaryNav").innerHTML=navMarkup();}
function shellTitle(title,sub,eyebrow){return `<div class="page-heading"><div><div class="breadcrumbs"><span>HEALEXIA CLINIC OS</span><b>/</b><span>${esc(eyebrow)}</span></div><h1>${title}</h1><p>${sub}</p></div><div class="heading-actions"><span class="sample-tag">✳ ${t("بيانات عيادة تجريبية · للعرض فقط","Sample clinic data · visual preview")}</span><button class="secondary-button" data-action="date">◷ ${t("هذا الشهر","This month")}⌄</button></div></div>`;}
function metricCard(item,index){return `<article class="metric-card metric-${index}"><div class="metric-top"><span>${item[0]}</span><i>${["↗","◷","▤","✧"][index]}</i></div><strong>${item[1]}</strong><small><span>${item[2]}</span></small><div class="metric-spark">${[34,51,42,67,55,78,62,91].map((v,i)=>`<i style="--v:${v}%"></i>`).join("")}</div></article>`;}
function chartMarkup(title,sub){
 const vals=[34,48,42,64,57,73,69,86,78,96,88,100];
 return `<article class="glass-panel chart-panel"><div class="panel-heading"><div><h3>${title}</h3><p>${sub}</p></div><button class="text-button" data-action="chart-period">${t("آخر 12 أسبوعاً","Last 12 weeks")}⌄</button></div><div class="chart-legend"><span><i></i>${t("الأداء","Performance")}</span><small>${t("مؤشر توضيحي غير متصل","Illustrative metric · not connected")}</small></div><div class="area-chart"><div class="chart-y-labels"><span>100</span><span>75</span><span>50</span><span>25</span><span>0</span></div><div class="chart-plot"><div class="chart-gridlines"><i></i><i></i><i></i><i></i><i></i></div><div class="chart-bars">${vals.map((v,i)=>`<div class="chart-bar-wrap"><i style="--v:${v}%"></i><small>${t(["أ","ث","ر","خ","ج","س","أ","ث","ر","خ","ج","س"][i],["W1","W2","W3","W4","W5","W6","W7","W8","W9","W10","W11","W12"][i])}</small></div>`).join("")}</div></div></div></article>`;
}
function rowsFor(id){return (demoRows[id]||demoRows.management).map(r=>r.slice());}
const tableHeadersEn={management:["Item","Location / category","Status","Details"],marketing:["Initiative","Channel","Status","Schedule"],finance:["Item","Department","Status","Value"],hr:["Name","Role / team","Status","Work type"],website:["Page / asset","Language","Publish status","Updated"],technology:["Asset / request","Type","Status","Details"]};
const demoRowsEn={
 management:[["Maadi branch","Cairo","Active","08:00 – 22:00"],["Nasr City branch","Cairo","Active","09:00 – 21:00"],["Online clinic","Digital","Active","All day"],["New Cairo branch","Cairo","In setup","Coming soon"]],
 marketing:[["Health awareness campaign","Instagram","Running","18 Dec"],["Winter nutrition content","Organic","Scheduled","20 Dec"],["Service introduction campaign","Meta Ads","Draft","22 Dec"],["Re-engagement messages","Email","In review","24 Dec"]],
 finance:[["Operating expenses","Maadi branch","In review","EGP 8,400"],["Service invoice","Nasr City","Paid","EGP 12,000"],["Supplier payable","Purchasing","Due","EGP 4,250"],["Monthly settlement","Management","Draft","EGP 6,800"]],
 hr:[["Sara Ahmed","Nutritionist","Active","Full-time"],["Mariam Khaled","Client services","Active","Full-time"],["Omar Mahmoud","Reception","On leave","Full-time"],["Nour Ali","Marketing","Probation","Full-time"]],
 website:[["Homepage","AR / EN","Published","Demo update"],["Services page","AR / EN","Draft","Review needed"],["About us","AR / EN","Published","Demo update"],["Contact us","AR / EN","Published","Demo update"]],
 technology:[["System admin account","Admin","Active","Demo full access"],["Reception device 01","Windows","Healthy","Maadi branch"],["Demo backup","Storage","Scheduled","—"],["Support ticket #104","IT Support","Open","Medium priority"]]
};
function tableMarkup(id,compact=false){
 const heads=language==="ar"?(tableHeaders[id]||tableHeaders.management):(tableHeadersEn[id]||tableHeadersEn.management), rows=language==="ar"?rowsFor(id):(demoRowsEn[id]||demoRowsEn.management);
 return `<article class="glass-panel table-panel"><div class="panel-heading"><div><h3>${t("آخر السجلات","Recent records")}</h3><p>${t("بيانات تجريبية لتوضيح شكل الجدول والتفاعل.","Sample records to demonstrate layout and interactions.")}</p></div><button class="text-button" data-action="view-all">${t("عرض الكل","View all")} ←</button></div><div class="table-tools"><label class="table-search">⌕ <input type="search" placeholder="${t("ابحث في السجلات...","Search records...")}" data-table-search></label><button class="secondary-button" data-action="filter">☷ ${t("تصفية","Filter")}</button><button class="secondary-button" data-action="export">↓ ${t("تصدير CSV","Export CSV")}</button></div><div class="table-scroll"><table><thead><tr>${heads.map(h=>`<th>${h}</th>`).join("")}</tr></thead><tbody>${rows.map((r,i)=>`<tr>${r.map((cell,j)=>`<td>${j===0?`<strong>${esc(cell)}</strong>`:j===2?`<span class="status-chip status-${i%3}">${esc(cell)}</span>`:esc(cell)}</td>`).join("")}</tr>`).join("")}</tbody></table></div><div class="table-foot"><span>${t("عرض 4 سجلات تجريبية","Showing 4 sample records")}</span><span>01 / 01</span></div></article>`;
}
function activityMarkup(id){
 const items=activities[id]||activities.management;
 const itemsEn={
 management:[["Maadi branch opening hours updated","18 minutes ago","✓"],["New booking request awaiting review","42 minutes ago","＋"],["Service catalogue reviewed","Yesterday","↗"]],
 marketing:[["Health education post scheduled","25 minutes ago","◈"],["Lead stage updated","1 hour ago","↗"],["New campaign draft awaiting review","Yesterday","＋"]],
 finance:[["Demo operating expense draft created","35 minutes ago","＋"],["Demo invoice status changed","2 hours ago","↗"],["Demo monthly report prepared","Yesterday","▤"]],
 hr:[["Demo attendance recorded","12 minutes ago","✓"],["Leave request awaiting approval","50 minutes ago","◷"],["Demo employee profile updated","Yesterday","↗"]],
 website:[["Homepage draft saved","20 minutes ago","▤"],["New visitor enquiry in demo inbox","1 hour ago","✉"],["Services page description updated","Yesterday","↗"]],
 technology:[["Demo role permissions reviewed","15 minutes ago","⚿"],["New IT support request","48 minutes ago","⚒"],["Demo IT asset registered","Yesterday","▣"]]
 }[id]||[];
 const visibleItems=language==="ar"?items:itemsEn;
 return `<article class="glass-panel activity-panel"><div class="panel-heading"><div><h3>${t("آخر النشاطات","Recent activity")}</h3><p>${t("سجل توضيحي للتفاعلات داخل القسم","Illustrative department activity feed")}</p></div><span class="live-label"><i></i>${t("تجريبي","DEMO")}</span></div><div class="activity-list">${visibleItems.map(a=>`<div class="activity-row"><span class="activity-icon">${a[2]}</span><div><strong>${a[0]}</strong><small>${a[1]}</small></div><b>•••</b></div>`).join("")}</div></article>`;
}
function departmentHome(id){
 const d=dept(id), m=pageMetrics[id];
 const actions=d.modules.slice(0,4).map(x=>`<button class="quick-tile" data-module="${x[0]}"><span>${x[5]}</span><strong>${language==="ar"?x[1]:x[2]}</strong><i>↖</i></button>`).join("");
 return shellTitle(language==="ar"?d.ar:d.en,language==="ar"?d.descAr:d.descEn,language==="ar"?d.ar:d.en)+
 `<div class="department-banner glass-panel"><div class="department-banner-icon">${iconSet[id]}</div><div><span class="eyebrow">${t("لوحة القسم","DEPARTMENT OVERVIEW")}</span><h2>${t("مرحباً بك في","Welcome to ")}${language==="ar"?d.ar:d.en}</h2><p>${t("هذه مساحة العمل الرئيسية للقسم، ومنها تصل إلى وحداته ومتابعاته.","Your department workspace: access modules, tasks and updates from here.")}</p></div><span class="banner-side-note">${t("6 وحدات متاحة","6 modules available")}</span></div>
 <div class="metrics-grid">${m.map(metricCard).join("")}</div>
 <div class="content-grid-main">${chartMarkup(t("مؤشر النشاط","Activity overview"),t("اتجاه توضيحي لأغراض المعاينة فقط","Illustrative trend for preview only"))}${activityMarkup(id)}</div>
 <section class="quick-section"><div class="section-title"><div><span class="eyebrow">${t("الوصول السريع","QUICK ACCESS")}</span><h2>${t("وحدات القسم","Department modules")}</h2></div><span>${t("اختر وحدة لفتح صفحتها","Select a module to open its page")}</span></div><div class="quick-grid">${actions}</div></section>${tableMarkup(id)}`;
}
function detailPage(d,m){
 const id=d.id, title=language==="ar"?m[1]:m[2], desc=language==="ar"?m[3]:m[4];
 const metricLabels={
  management:language==="ar"?["إجمالي السجلات","نشط حالياً","بانتظار الإجراء","مكتمل هذا الشهر"]:["Total records","Active","Pending action","Completed this month"],
  marketing:language==="ar"?["إجمالي العناصر","قيد التشغيل","مسودات","نتائج هذا الشهر"]:["Total items","Running","Drafts","This month"],
  finance:language==="ar"?["إجمالي البنود","معتمد","قيد المراجعة","مستحق"]:["Total entries","Approved","In review","Due"],
  hr:language==="ar"?["إجمالي الملفات","على رأس العمل","طلبات معلقة","هذا الشهر"]:["Total profiles","Active staff","Pending requests","This month"],
  website:language==="ar"?["إجمالي المحتوى","منشور","مسودات","يحتاج مراجعة"]:["Total content","Published","Drafts","Needs review"],
  technology:language==="ar"?["إجمالي الأصول","سليم","تحتاج متابعة","آخر 30 يوماً"]:["Total assets","Healthy","Needs attention","Last 30 days"]
 }[id];
 const nums=id==="finance"?["—","—","07","—"]:id==="hr"?["24","19","03","06"]:id==="marketing"?["32","04","08","128"]:id==="website"?["18","08","03","02"]:id==="technology"?["24","21","03","05"]:["86","72","07","18"];
 const actions=language==="ar"?["إضافة جديد","تصدير البيانات","إعدادات الوحدة"]:["Add new","Export data","Module settings"];
 return shellTitle(title,desc,language==="ar"?d.ar:d.en)+
 `<div class="module-context"><button class="back-link" data-go="${id}">← ${t("العودة إلى لوحة القسم","Back to department")}</button><span class="sample-tag">✳ ${t("بيانات تجريبية","Sample data")}</span></div>
 <div class="module-hero glass-panel"><div class="module-hero-icon">${m[5]}</div><div><span class="eyebrow">${language==="ar"?d.ar:d.en} / ${t("إدارة الوحدة","MODULE WORKSPACE")}</span><h2>${title}</h2><p>${desc}</p></div><div class="hero-actions"><button class="primary-action" data-action="add">＋ ${actions[0]}</button><button class="secondary-button" data-action="export">↓ ${actions[1]}</button></div></div>
 <div class="metrics-grid detail-metrics">${metricLabels.map((label,i)=>metricCard([label,nums[i],t("بيانات عرض وليست مباشرة","Illustrative · not live"),""] ,i)).join("")}</div>
 <div class="content-grid-main">${chartMarkup(t("ملخص الأداء","Performance summary"),t("بيانات شكلية لمعاينة الرسوم والتخطيط","Illustrative data for chart layout preview"))}${activityMarkup(id)}</div>
 <div class="section-title detail-section-title"><div><span class="eyebrow">${t("إدارة البيانات","DATA MANAGEMENT")}</span><h2>${t("السجلات","Records")}</h2></div><div class="inline-actions"><button class="secondary-button" data-action="filter">☷ ${t("تصفية","Filter")}</button><button class="primary-action" data-action="add">＋ ${actions[0]}</button></div></div>
 ${tableMarkup(id)}`;
}
function overviewPage(){
 return shellTitle(t("صباح الخير، هيلكسيا","Good morning, Healexia"),t("نظرة تنفيذية موحدة على إدارات العيادة وأعمالها.","A unified executive view across clinic departments and operations."),t("النظرة التنفيذية","EXECUTIVE OVERVIEW"))+
 `<div class="executive-grid"><section class="glass-panel executive-main"><div class="panel-heading"><div><span class="eyebrow">${t("مؤشرات عامة","EXECUTIVE METRICS")}</span><h3>${t("نظرة عامة على الأداء","Performance at a glance")}</h3><p>${t("مؤشرات توضيحية — لا توجد مصادر بيانات متصلة بعد.","Illustrative indicators — no live data sources connected.")}</p></div><span class="period-chip">${t("نظرة تجريبية","DEMO VIEW")} ⌄</span></div><div class="executive-stats">${[[t("حجوزات اليوم","Today's bookings"),"—"],[t("إيرادات الشهر","Monthly revenue"),"—"],[t("المراجعون النشطون","Active patients"),"—"],[t("أفراد الفريق","Team members"),"—"]].map((x,i)=>`<div><small>${x[0]}</small><strong>${x[1]}</strong><em>${t("بانتظار ربط المصدر","Awaiting data connection")}</em></div>`).join("")}</div>${chartMarkup(t("مؤشر أداء العيادة","Clinic performance trend"),t("عرض تجريبي بدون بيانات فعلية","Illustrative preview — no live records"))}</section><section class="glass-panel executive-side"><div class="panel-heading"><div><span class="eyebrow">${t("مركز المتابعة","FOLLOW-UP CENTER")}</span><h3>${t("أولويات اليوم","Today's priorities")}</h3></div><span class="priority-count">04</span></div><div class="priority-list">${[[t("مراجعة طلبات الحجز","Review booking requests"),t("الإدارة","Operations"),"7"],[t("اعتماد مسودة محتوى","Approve content draft"),t("الموقع الإلكتروني","Website"),"2"],[t("متابعة طلبات الإجازة","Review leave requests"),t("الموارد البشرية","HR"),"3"],[t("مراجعة تنبيهات النظام","Review system alerts"),t("التكنولوجيا","Technology"),"2"]].map((x,i)=>`<button class="priority-item" data-go="${["management","website","hr","technology"][i]}"><span class="priority-index">0${i+1}</span><span><strong>${x[0]}</strong><small>${x[1]}</small></span><b>${x[2]}</b></button>`).join("")}</div><p class="demo-disclaimer">${t("قائمة أولويات افتراضية قابلة للتخصيص عند ربط النظام.","Sample priorities; live tasks will appear after system integration.")}</p></section></div>
 <div class="section-title"><div><span class="eyebrow">${t("مساحات العمل","WORKSPACES")}</span><h2>${t("إدارات هيلكسيا","Healexia departments")}</h2></div><span>${t("6 إدارات · 36 وحدة","6 departments · 36 modules")}</span></div>
 <div class="department-grid">${departments.map(d=>`<button class="department-card" data-go="${d.id}"><span class="department-card-top"><i>${iconSet[d.id]}</i><b>↖</b></span><strong>${language==="ar"?d.ar:d.en}</strong><p>${language==="ar"?d.descAr:d.descEn}</p><span class="department-card-bottom">${t("فتح لوحة القسم","Open department")} <small>06 ${t("وحدات","modules")}</small></span></button>`).join("")}</div>
 <div class="content-grid-main overview-lower">${activityMarkup("management")}<article class="glass-panel readiness-panel"><div class="panel-heading"><div><span class="eyebrow">${t("جاهزية النظام","SYSTEM READINESS")}</span><h3>${t("حالة التأسيس","Foundation status")}</h3></div><span class="readiness-ring">UI</span></div><div class="readiness-item"><span>${t("واجهة المستخدم","User interface")}</span><b class="state-done">${t("مبنية","Built")}</b></div><div class="readiness-item"><span>${t("قاعدة البيانات","Database")}</span><b>${t("غير متصلة","Not connected")}</b></div><div class="readiness-item"><span>${t("تسجيل الدخول","Authentication")}</span><b>${t("غير مفعّل","Not enabled")}</b></div><div class="readiness-item"><span>${t("مصادر البيانات","Data sources")}</span><b>${t("تجريبية فقط","Demo only")}</b></div><p class="demo-disclaimer">${t("لا تستخدم هذه النسخة لتخزين بيانات مرضى أو معاملات مالية حقيقية.","Do not use this preview to store real patient or financial records.")}</p></article></div>`;
}
function settingsPage(){
 return shellTitle(t("إعدادات مساحة العمل","Workspace settings"),t("إعدادات العرض واللغة والأدوار المقترحة للنظام.","Display, language and planned system roles."),t("الإعدادات","SETTINGS"))+`
 <div class="settings-grid">
 <article class="glass-panel settings-card"><span class="settings-icon">🌐</span><h3>${t("اللغة والاتجاه","Language & direction")}</h3><p>${t("تبديل كامل بين العربية RTL والإنجليزية LTR.","Switch between Arabic RTL and English LTR.")}</p><button class="secondary-button" id="settingsLanguage">${t("تغيير اللغة","Change language")}</button></article>
 <article class="glass-panel settings-card"><span class="settings-icon">♙</span><h3>${t("المستخدمون والأدوار","Users & roles")}</h3><p>${t("تخطيط أدوار المدير العام ومديري الأقسام والموظفين.","Planned roles for super admin, department managers and staff.")}</p><span class="soft-badge">${t("بانتظار المصادقة الآمنة","Awaiting secure authentication")}</span></article>
 <article class="glass-panel settings-card"><span class="settings-icon">⚿</span><h3>${t("مصفوفة الصلاحيات","Permission matrix")}</h3><p>${t("تحديد الصلاحيات حسب الدور والقسم ومبدأ أقل وصول.","Permissions by role and department, following least privilege.")}</p><button class="secondary-button" data-action="permissions">${t("معاينة الأدوار","Preview roles")}</button></article>
 <article class="glass-panel settings-card"><span class="settings-icon">⛨</span><h3>${t("الأمان وسجل التدقيق","Security & audit log")}</h3><p>${t("تسجيل الدخول وتغييرات الصلاحيات والإجراءات الحساسة.","Sign-ins, permission changes and sensitive actions.")}</p><span class="soft-badge">${t("مخطط للتطوير","Planned")}</span></article>
 </div><div class="glass-panel security-note"><h3>${t("ملاحظة أمنية مهمة","Important security note")}</h3><p>${t("هذه واجهة أمامية تجريبية. لا يوجد تسجيل دخول أو صلاحيات فعلية أو قاعدة بيانات. لا تدخل بيانات شخصية أو سريرية أو مالية حقيقية. سيتم بناء المصادقة والتحكم بالوصول على الخادم قبل التشغيل.","This is a frontend preview only. There is no real sign-in, authorization or database. Do not enter personal, clinical or financial information. Server-side authentication and access control must be implemented before operational use.")}</p></div>`;
}
function render(){
 renderNav();
 const root=$("viewRoot");
 root.innerHTML=activeDept==="overview"?overviewPage():activeDept==="settings"?settingsPage():activeModule?detailPage(dept(activeDept),dept(activeDept).modules.find(m=>m[0]===activeModule)):departmentHome(activeDept);
 root.classList.remove("page-enter");void root.offsetWidth;root.classList.add("page-enter");
 $("sidebar").classList.remove("open");
 if(globalQuery){const input=$("globalSearch");if(input)input.value=globalQuery;}
}
function go(id){activeDept=id;activeModule=null;globalQuery="";$("globalSearch").value="";window.scrollTo({top:0,behavior:"smooth"});render();}
function openModule(id){const found=moduleById(id);if(!found)return;activeDept=found.dept.id;activeModule=id;globalQuery="";$("globalSearch").value="";window.scrollTo({top:0,behavior:"smooth"});render();}
function setLanguage(next){language=next;try{localStorage.setItem("healexia-dashboard-language",next);}catch{}document.documentElement.lang=next;document.documentElement.dir=next==="ar"?"rtl":"ltr";document.body.dir=document.documentElement.dir;document.querySelectorAll("[data-i18n]").forEach(el=>{const key=el.dataset.i18n;const dict={workspace:["مساحة العمل","WORKSPACE"],activeRole:["الدور النشط","ACTIVE ROLE"],adminName:["مدير النظام","System Admin"],preview:["معاينة ببيانات تجريبية","Sample data preview"],quickAction:["إجراء سريع","Quick action"],footer:["نسخة تصميمية تجريبية · لا تتصل ببيانات العيادة","Design preview · not connected to clinic data"]};if(dict[key])el.textContent=dict[key][next==="ar"?0:1];});$("languageToggle").textContent=next==="ar"?"EN":"عربي";$("globalSearch").placeholder=next==="ar"?"ابحث في الصفحات والوحدات...":"Search pages and modules...";render();}
function showModal(title,desc,label,confirmText,callback){$("modalTitle").textContent=title;$("modalDescription").textContent=desc;$("modalFieldLabel").textContent=label;$("modalConfirm").textContent=confirmText;$("modalInput").value="";$("modalBackdrop").hidden=false;$("modalInput").focus();$("modalConfirm").onclick=()=>{const value=$("modalInput").value.trim();if(!value){toast(t("يرجى إدخال قيمة أولاً","Please enter a value first"));return;}callback(value);$("modalBackdrop").hidden=true;};}
function exportCurrent(){const d=dept(activeDept);const rows=rowsFor(activeDept);const headers=tableHeaders[activeDept]||tableHeaders.management;const csv=[headers,...rows].map(row=>row.map(x=>'"'+String(x).replace(/"/g,'""')+'"').join(",")).join("\n");const blob=new Blob(["\ufeff"+csv],{type:"text/csv;charset=utf-8"});const url=URL.createObjectURL(blob);const a=document.createElement("a");a.href=url;a.download=(d?.id||"healexia") + "-demo-export.csv";a.click();URL.revokeObjectURL(url);toast(t("تم تجهيز ملف CSV تجريبي","Demo CSV export prepared"));}
$("primaryNav").addEventListener("click",e=>{const module=e.target.closest("[data-module]");if(module){openModule(module.dataset.module);return;}const target=e.target.closest("[data-go]");if(target)go(target.dataset.go);});
$("viewRoot").addEventListener("click",e=>{const module=e.target.closest("[data-module]");if(module){openModule(module.dataset.module);return;}const target=e.target.closest("[data-go]");if(target){go(target.dataset.go);return;}const action=e.target.closest("[data-action]")?.dataset.action;if(!action)return;if(action==="add")showModal(t("إضافة عنصر تجريبي","Add demo item"),t("سيتم عرض نجاح العملية فقط؛ لا يتم حفظ البيانات.","This is an interaction preview only; nothing is persisted."),t("اسم العنصر","Item name"),t("إضافة للمعاينة","Add to preview"),v=>toast(t("تمت إضافة «","Added “")+v+t("» للمعاينة فقط","” to the preview only")));else if(action==="export")exportCurrent();else if(action==="filter"||action==="date"||action==="chart-period")toast(t("أدوات التصفية ستتصل بمصادر البيانات عند بناء الخلفية.","Filters will connect to live data when the backend is built."));else if(action==="view-all")toast(t("أنت تشاهد كامل السجلات التجريبية المتاحة حالياً.","You are viewing all sample records currently available."));else if(action==="permissions")toast(t("مصفوفة الصلاحيات ستكون تفاعلية بعد بناء المصادقة الخلفية.","The permission matrix will become active after backend authentication is built."));});
$("viewRoot").addEventListener("click",e=>{if(e.target.closest("#settingsLanguage"))setLanguage(language==="ar"?"en":"ar");});
$("viewRoot").addEventListener("input",e=>{if(e.target.matches("[data-table-search]")){const q=e.target.value.toLowerCase();document.querySelectorAll("tbody tr").forEach(row=>row.hidden=!row.textContent.toLowerCase().includes(q));}});
$("globalSearch").addEventListener("input",e=>{globalQuery=e.target.value.trim().toLowerCase();if(!globalQuery)return;const found=departments.flatMap(d=>d.modules.map(m=>({d,m}))).find(x=>(x.m[1]+" "+x.m[2]+" "+x.m[3]+" "+x.m[4]+" "+x.d.ar+" "+x.d.en).toLowerCase().includes(globalQuery));if(found){activeDept=found.d.id;activeModule=found.m[0];render();}});
$("globalSearch").addEventListener("keydown",e=>{if(e.key==="Enter"&&globalQuery){const found=departments.flatMap(d=>d.modules.map(m=>({d,m}))).find(x=>(x.m[1]+" "+x.m[2]+" "+x.d.ar+" "+x.d.en).toLowerCase().includes(globalQuery));if(found)openModule(found.m[0]);}});
document.addEventListener("keydown",e=>{if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==="k"){e.preventDefault();$("globalSearch").focus();}if(e.key==="Escape"){$("sidebar").classList.remove("open");$("modalBackdrop").hidden=true;}});
$("languageToggle").addEventListener("click",()=>setLanguage(language==="ar"?"en":"ar"));
$("brandHome").addEventListener("click",e=>{e.preventDefault();go("overview");});
$("mobileMenu").addEventListener("click",()=>$("sidebar").classList.toggle("open"));
$("sidebarScrim").addEventListener("click",()=>$("sidebar").classList.remove("open"));
$("topAction").addEventListener("click",()=>showModal(t("إجراء سريع جديد","New quick action"),t("هذه معاينة للتفاعل فقط ولا تنشئ سجلاً حقيقياً.","Interaction preview only; no real record is created."),t("عنوان الإجراء","Action title"),t("متابعة","Continue"),v=>toast(t("تم تجهيز الإجراء: ","Action prepared: ")+v)));
$("notificationButton").addEventListener("click",()=>toast(t("لا توجد إشعارات فعلية — هذه بيانات معاينة.","No live notifications — preview data only.")));
$("themeHint").addEventListener("click",()=>toast(t("تم اعتماد المظهر الزجاجي الفاتح للمعاينة.","Light liquid-glass appearance is active.")));
$("modalClose").addEventListener("click",()=>$("modalBackdrop").hidden=true);
$("modalCancel").addEventListener("click",()=>$("modalBackdrop").hidden=true);
let lastY=window.scrollY,scrollFrame=false;window.addEventListener("scroll",()=>{if(scrollFrame)return;scrollFrame=true;requestAnimationFrame(()=>{const y=window.scrollY,bar=$("topbar");if(y<24||y<lastY-6)bar.classList.remove("topbar-hidden");else if(y>lastY+6)bar.classList.add("topbar-hidden");lastY=y;scrollFrame=false;});},{passive:true});
let saved="ar";try{saved=localStorage.getItem("healexia-dashboard-language")||"ar";}catch{}setLanguage(saved==="en"?"en":"ar");
try{localStorage.setItem("healexia-dashboard-preview","all-pages-v1");}catch{}
