// Content library: jobs with ready lines, and the English to Arabic word list.
// Line format: [English, Arabic, Malayalam meaning]. "#" is a number the person fills in.
const JOBS = [
  { id: 'accountant', en: 'Accountant', ar: 'محاسب', f: 'محاسبة', ml: 'അക്കൗണ്ടന്റ്', skills: ['Tally', 'Microsoft Excel', 'VAT returns', 'Bank reconciliation', 'Payroll'], lines: [
    ['Recorded daily sales, purchases and expenses', 'تسجيل المبيعات والمشتريات والمصروفات اليومية', 'ദിവസേനയുള്ള വിൽപ്പനയും വാങ്ങലും ചെലവും രേഖപ്പെടുത്തി'],
    ['Reconciled bank statements every month', 'إجراء التسويات البنكية شهريًا', 'എല്ലാ മാസവും ബാങ്ക് കണക്കുകൾ ഒത്തുനോക്കി'],
    ['Prepared VAT returns and supporting documents', 'إعداد الإقرارات الضريبية لضريبة القيمة المضافة ومستنداتها', 'VAT റിട്ടേണും അനുബന്ധ രേഖകളും തയ്യാറാക്കി'],
    ['Processed monthly salaries for # employees', 'إعداد الرواتب الشهرية لعدد # من الموظفين', '# ജീവനക്കാരുടെ മാസശമ്പളം തയ്യാറാക്കി'],
    ['Followed up customer payments and supplier invoices', 'متابعة تحصيل مستحقات العملاء وفواتير الموردين', 'ഉപഭോക്താക്കളുടെ പണമടവും വിതരണക്കാരുടെ ബില്ലുകളും പിന്തുടർന്നു'] ] },
  { id: 'sales', en: 'Sales Assistant', ar: 'مساعد مبيعات', f: 'مساعدة مبيعات', ml: 'സെയിൽസ് അസിസ്റ്റന്റ്', skills: ['Customer service', 'Product display', 'Stock checking', 'POS system', 'Teamwork'], lines: [
    ['Helped customers choose products and answered their questions', 'مساعدة العملاء في اختيار المنتجات والإجابة عن استفساراتهم', 'സാധനങ്ങൾ തിരഞ്ഞെടുക്കാൻ ഉപഭോക്താക്കളെ സഹായിച്ചു, സംശയങ്ങൾക്ക് മറുപടി നൽകി'],
    ['Served about # customers a day', 'خدمة نحو # من العملاء يوميًا', 'ദിവസം ഏകദേശം # ഉപഭോക്താക്കൾക്ക് സേവനം നൽകി'],
    ['Arranged shelves and kept prices up to date', 'ترتيب الرفوف وتحديث بطاقات الأسعار', 'ഷെൽഫുകൾ അടുക്കി, വിലവിവരം പുതുക്കി വെച്ചു'],
    ['Checked stock and reported items running low', 'متابعة المخزون والإبلاغ عن الأصناف التي أوشكت على النفاد', 'സ്റ്റോക്ക് പരിശോധിച്ചു, തീരാറായവ അറിയിച്ചു'],
    ['Handled returns and complaints politely', 'التعامل مع المرتجعات والشكاوى بلباقة', 'തിരിച്ചുനൽകലും പരാതികളും മര്യാദയോടെ കൈകാര്യം ചെയ്തു'] ] },
  { id: 'cashier', en: 'Cashier', ar: 'أمين صندوق', f: 'أمينة صندوق', ml: 'കാഷ്യർ', skills: ['Cash handling', 'POS system', 'Customer service', 'Billing', 'Accuracy'], lines: [
    ['Handled cash and card payments at the counter', 'استلام المدفوعات النقدية والمدفوعات بالبطاقات', 'കൗണ്ടറിൽ പണവും കാർഡ് പേയ്‌മെന്റും കൈകാര്യം ചെയ്തു'],
    ['Balanced the cash drawer at the end of each shift', 'مطابقة رصيد الصندوق في نهاية كل وردية', 'ഓരോ ഷിഫ്റ്റിന്റെയും അവസാനം പണം എണ്ണി ഒത്തുനോക്കി'],
    ['Processed about # bills a day', 'إصدار نحو # من الفواتير يوميًا', 'ദിവസം ഏകദേശം # ബില്ലുകൾ ചെയ്തു'],
    ['Issued receipts, refunds and exchanges', 'إصدار الإيصالات وتنفيذ عمليات الاسترجاع والاستبدال', 'രസീത്, റീഫണ്ട്, മാറ്റിനൽകൽ എന്നിവ ചെയ്തു'] ] },
  { id: 'driver', en: 'Driver', ar: 'سائق', f: 'سائقة', ml: 'ഡ്രൈവർ', skills: ['Safe driving', 'Route planning', 'Google Maps', 'Basic vehicle care', 'Punctuality'], lines: [
    ['Drove passengers and goods safely and on time', 'نقل الركاب والبضائع بأمان وفي المواعيد المحددة', 'യാത്രക്കാരെയും സാധനങ്ങളെയും സുരക്ഷിതമായി, സമയത്ത് എത്തിച്ചു'],
    ['Completed about # deliveries a day', 'تنفيذ نحو # من عمليات التوصيل يوميًا', 'ദിവസം ഏകദേശം # ഡെലിവറികൾ പൂർത്തിയാക്കി'],
    ['Checked oil, tyres and brakes before each trip', 'فحص الزيت والإطارات والمكابح قبل كل رحلة', 'ഓരോ യാത്രയ്ക്കും മുമ്പ് ഓയിൽ, ടയർ, ബ്രേക്ക് പരിശോധിച്ചു'],
    ['Kept trip, fuel and delivery records', 'حفظ سجلات الرحلات والوقود والتسليم', 'യാത്ര, ഇന്ധനം, ഡെലിവറി രേഖകൾ സൂക്ഷിച്ചു'],
    ['Drove for # years without an accident', 'القيادة دون حوادث (عدد السنوات: #)', '# വർഷം അപകടമില്ലാതെ വണ്ടിയോടിച്ചു'] ] },
  { id: 'electrician', en: 'Electrician', ar: 'كهربائي', f: 'كهربائية', ml: 'ഇലക്ട്രീഷ്യൻ', skills: ['House wiring', 'Panel boards', 'Fault finding', 'Reading drawings', 'Electrical safety'], lines: [
    ['Installed wiring, switches and lighting in homes and shops', 'تركيب التمديدات والمفاتيح والإنارة في المنازل والمحلات', 'വീടുകളിലും കടകളിലും വയറിങ്, സ്വിച്ച്, ലൈറ്റ് എന്നിവ സ്ഥാപിച്ചു'],
    ['Found and repaired electrical faults', 'تحديد الأعطال الكهربائية وإصلاحها', 'വൈദ്യുതി തകരാറുകൾ കണ്ടെത്തി നന്നാക്കി'],
    ['Fitted and tested distribution boards', 'تركيب لوحات التوزيع واختبارها', 'ഡിസ്ട്രിബ്യൂഷൻ ബോർഡുകൾ ഘടിപ്പിച്ച് പരിശോധിച്ചു'],
    ['Worked from electrical drawings', 'تنفيذ الأعمال وفق المخططات الكهربائية', 'ഇലക്ട്രിക്കൽ ഡ്രോയിങ് നോക്കി ജോലി ചെയ്തു'],
    ['Followed site safety rules at all times', 'الالتزام الدائم بقواعد السلامة في الموقع', 'സൈറ്റിലെ സുരക്ഷാ നിയമങ്ങൾ എപ്പോഴും പാലിച്ചു'] ] },
  { id: 'plumber', en: 'Plumber', ar: 'سباك', f: 'سباكة', ml: 'പ്ലംബർ', skills: ['Pipe fitting', 'Leak repair', 'Water heaters', 'Drainage', 'Reading drawings'], lines: [
    ['Installed water supply and drainage pipes', 'تركيب أنابيب المياه والصرف', 'വെള്ളത്തിന്റെയും ഡ്രെയിനേജിന്റെയും പൈപ്പുകൾ സ്ഥാപിച്ചു'],
    ['Repaired leaks, taps and blocked drains', 'إصلاح التسربات والصنابير والمصارف المسدودة', 'ചോർച്ച, ടാപ്പ്, അടഞ്ഞ ഡ്രെയിൻ എന്നിവ നന്നാക്കി'],
    ['Fitted bathrooms, kitchens and water heaters', 'تجهيز الحمامات والمطابخ وتركيب سخانات المياه', 'ബാത്ത്റൂം, അടുക്കള, വാട്ടർ ഹീറ്റർ എന്നിവ ഘടിപ്പിച്ചു'],
    ['Tested pipe pressure before handover', 'اختبار ضغط الأنابيب قبل التسليم', 'കൈമാറുന്നതിന് മുമ്പ് പൈപ്പ് പ്രഷർ പരിശോധിച്ചു'] ] },
  { id: 'ac', en: 'AC Technician', ar: 'فني تكييف', f: 'فنية تكييف', ml: 'എ.സി. ടെക്നീഷ്യൻ', skills: ['Split AC installation', 'Gas charging', 'Preventive maintenance', 'Fault finding', 'Ducting'], lines: [
    ['Installed split and window AC units', 'تركيب مكيفات السبليت والشباك', 'സ്പ്ലിറ്റ്, വിൻഡോ എ.സി.കൾ സ്ഥാപിച്ചു'],
    ['Cleaned and serviced AC units on schedule', 'تنظيف وحدات التكييف وصيانتها وفق جدول دوري', 'സമയക്രമമനുസരിച്ച് എ.സി. വൃത്തിയാക്കി സർവീസ് ചെയ്തു'],
    ['Charged refrigerant gas and repaired leaks', 'تعبئة غاز التبريد وإصلاح التسربات', 'ഗ്യാസ് നിറച്ചു, ചോർച്ച നന്നാക്കി'],
    ['Handled about # service calls a week', 'تنفيذ نحو # من طلبات الصيانة أسبوعيًا', 'ആഴ്ചയിൽ ഏകദേശം # സർവീസ് കോളുകൾ ചെയ്തു'] ] },
  { id: 'cook', en: 'Cook', ar: 'طباخ', f: 'طباخة', ml: 'പാചകക്കാരൻ / പാചകക്കാരി', skills: ['Indian cuisine', 'Arabic cuisine', 'Food hygiene', 'Menu planning', 'Kitchen stock'], lines: [
    ['Prepared Indian and Arabic dishes to order', 'إعداد الأطباق الهندية والعربية حسب الطلب', 'ഓർഡർ അനുസരിച്ച് ഇന്ത്യൻ, അറബിക് വിഭവങ്ങൾ ഉണ്ടാക്കി'],
    ['Cooked for about # guests a day', 'الطبخ لنحو # من الضيوف يوميًا', 'ദിവസം ഏകദേശം # പേർക്ക് ഭക്ഷണം ഉണ്ടാക്കി'],
    ['Kept the kitchen clean and followed food safety rules', 'الحفاظ على نظافة المطبخ والالتزام بقواعد سلامة الغذاء', 'അടുക്കള വൃത്തിയായി സൂക്ഷിച്ചു, ഭക്ഷ്യസുരക്ഷാ നിയമങ്ങൾ പാലിച്ചു'],
    ['Checked ingredients and ordered supplies', 'فحص المكونات وطلب المستلزمات', 'ചേരുവകൾ പരിശോധിച്ച് ആവശ്യമുള്ളവ ഓർഡർ ചെയ്തു'] ] },
  { id: 'waiter', en: 'Waiter', ar: 'نادل', f: 'نادلة', ml: 'വെയിറ്റർ', en_f: 'Waitress', skills: ['Table service', 'Order taking', 'Customer service', 'Food hygiene', 'Teamwork'], lines: [
    ['Welcomed guests and took their orders', 'استقبال الضيوف وتسجيل طلباتهم', 'അതിഥികളെ സ്വീകരിച്ച് ഓർഡർ എടുത്തു'],
    ['Served food and drinks quickly and correctly', 'تقديم الطعام والمشروبات بسرعة ودقة', 'ഭക്ഷണവും പാനീയവും വേഗത്തിലും കൃത്യമായും വിളമ്പി'],
    ['Looked after # tables in each shift', 'خدمة # من الطاولات في كل وردية', 'ഓരോ ഷിഫ്റ്റിലും # മേശകൾ നോക്കി'],
    ['Prepared bills and took payments', 'إعداد الفواتير واستلام المدفوعات', 'ബിൽ തയ്യാറാക്കി പണം വാങ്ങി'] ] },
  { id: 'office', en: 'Office Assistant', ar: 'مساعد إداري', f: 'مساعدة إدارية', ml: 'ഓഫീസ് അസിസ്റ്റന്റ്', skills: ['Microsoft Word', 'Microsoft Excel', 'Email writing', 'Filing', 'Typing'], lines: [
    ['Answered calls and emails and welcomed visitors', 'الرد على المكالمات والرسائل الإلكترونية واستقبال الزوار', 'ഫോണിനും ഇമെയിലിനും മറുപടി നൽകി, സന്ദർശകരെ സ്വീകരിച്ചു'],
    ['Prepared letters, reports and quotations', 'إعداد الخطابات والتقارير وعروض الأسعار', 'കത്ത്, റിപ്പോർട്ട്, ക്വട്ടേഷൻ എന്നിവ തയ്യാറാക്കി'],
    ['Organised paper and digital files', 'تنظيم الملفات الورقية والإلكترونية', 'പേപ്പർ, ഡിജിറ്റൽ ഫയലുകൾ ക്രമീകരിച്ചു'],
    ['Arranged meetings and appointments', 'تنسيق الاجتماعات والمواعيد', 'മീറ്റിങ്ങുകളും അപ്പോയിന്റ്മെന്റുകളും ഒരുക്കി'],
    ['Followed up visa and government paperwork', 'متابعة معاملات التأشيرات والمعاملات الحكومية', 'വിസ, സർക്കാർ രേഖകൾ പിന്തുടർന്നു'] ] },
  { id: 'store', en: 'Storekeeper', ar: 'أمين مستودع', f: 'أمينة مستودع', ml: 'സ്റ്റോർകീപ്പർ', skills: ['Stock control', 'Microsoft Excel', 'Goods receiving', 'Labelling', 'Barcode scanning'], lines: [
    ['Received goods and checked them against delivery notes', 'استلام البضائع ومطابقتها مع سندات التسليم', 'സാധനങ്ങൾ സ്വീകരിച്ച് ഡെലിവറി നോട്ടുമായി ഒത്തുനോക്കി'],
    ['Kept stock records for # items', 'حفظ سجلات المخزون لعدد # من الأصناف', '# ഇനങ്ങളുടെ സ്റ്റോക്ക് രേഖ സൂക്ഷിച്ചു'],
    ['Issued materials and recorded each movement', 'صرف المواد وتسجيل كل حركة', 'സാധനങ്ങൾ നൽകുകയും ഓരോന്നും രേഖപ്പെടുത്തുകയും ചെയ്തു'],
    ['Carried out monthly stock counts', 'إجراء الجرد الشهري للمخزون', 'എല്ലാ മാസവും സ്റ്റോക്ക് എണ്ണി'] ] },
  { id: 'civil', en: 'Civil Engineer', ar: 'مهندس مدني', f: 'مهندسة مدنية', ml: 'സിവിൽ എൻജിനീയർ', skills: ['AutoCAD', 'Quantity take-off', 'Site supervision', 'Primavera P6', 'Quality control'], lines: [
    ['Supervised site work and checked it against drawings', 'الإشراف على أعمال الموقع ومطابقتها مع المخططات', 'സൈറ്റ് ജോലി മേൽനോട്ടം വഹിച്ചു, ഡ്രോയിങ്ങുമായി ഒത്തുനോക്കി'],
    ['Prepared quantity estimates and material requests', 'إعداد حصر الكميات وطلبات المواد', 'അളവുകളുടെ എസ്റ്റിമേറ്റും മെറ്റീരിയൽ അപേക്ഷയും തയ്യാറാക്കി'],
    ['Coordinated a team of # workers and subcontractors', 'تنسيق عمل فريق من # من العمال ومقاولي الباطن', '# തൊഴിലാളികളും സബ് കോൺട്രാക്ടർമാരുമുള്ള സംഘത്തെ ഏകോപിപ്പിച്ചു'],
    ['Wrote daily progress reports', 'كتابة تقارير سير العمل اليومية', 'ദിവസേനയുള്ള പുരോഗതി റിപ്പോർട്ട് എഴുതി'],
    ['Checked concrete, steel and finishing quality', 'فحص جودة الخرسانة والحديد وأعمال التشطيب', 'കോൺക്രീറ്റ്, സ്റ്റീൽ, ഫിനിഷിങ് ഗുണനിലവാരം പരിശോധിച്ചു'] ] },
  { id: 'nurse', en: 'Staff Nurse', ar: 'ممرض', f: 'ممرضة', ml: 'സ്റ്റാഫ് നഴ്സ്', skills: ['Patient care', 'Giving medication', 'Vital signs', 'Infection control', 'Patient records'], lines: [
    ['Cared for about # patients in each shift', 'رعاية نحو # من المرضى في كل وردية', 'ഓരോ ഷിഫ്റ്റിലും ഏകദേശം # രോഗികളെ പരിചരിച്ചു'],
    ['Gave medicines and injections as prescribed', 'إعطاء الأدوية والحقن حسب الوصفة الطبية', 'ഡോക്ടറുടെ നിർദേശപ്രകാരം മരുന്നും കുത്തിവെപ്പും നൽകി'],
    ['Monitored vital signs and updated patient records', 'متابعة العلامات الحيوية وتحديث سجلات المرضى', 'രോഗികളുടെ വൈറ്റൽ സൈൻസ് നിരീക്ഷിച്ച് രേഖ പുതുക്കി'],
    ['Followed infection control rules', 'الالتزام بقواعد مكافحة العدوى', 'അണുബാധ നിയന്ത്രണ നിയമങ്ങൾ പാലിച്ചു'],
    ['Explained care instructions to patients and families', 'شرح تعليمات الرعاية للمرضى وذويهم', 'രോഗികൾക്കും കുടുംബത്തിനും പരിചരണ നിർദേശങ്ങൾ വിശദീകരിച്ചു'] ] },
  { id: 'teacher', en: 'Teacher', ar: 'معلم', f: 'معلمة', ml: 'അധ്യാപകൻ / അധ്യാപിക', skills: ['Lesson planning', 'Classroom management', 'Online teaching', 'Student assessment', 'Parent communication'], lines: [
    ['Planned and taught lessons for classes of about # students', 'إعداد الدروس وتدريسها لفصول تضم نحو # من الطلاب', 'ഏകദേശം # കുട്ടികളുള്ള ക്ലാസുകൾക്ക് പാഠം തയ്യാറാക്കി പഠിപ്പിച്ചു'],
    ['Prepared tests and tracked each student’s progress', 'إعداد الاختبارات ومتابعة تقدم كل طالب', 'പരീക്ഷകൾ തയ്യാറാക്കി, ഓരോ കുട്ടിയുടെയും പുരോഗതി നോക്കി'],
    ['Met parents to discuss learning and behaviour', 'التواصل مع أولياء الأمور بشأن التعلم والسلوك', 'പഠനവും പെരുമാറ്റവും രക്ഷിതാക്കളുമായി സംസാരിച്ചു'],
    ['Taught online classes', 'تقديم دروس عبر الإنترنت', 'ഓൺലൈൻ ക്ലാസുകൾ എടുത്തു'] ] },
  { id: 'quran', en: 'Quran and Islamic Studies Teacher', ar: 'معلم قرآن ودراسات إسلامية', f: 'معلمة قرآن ودراسات إسلامية', ml: 'ഖുർആൻ, ഇസ്‌ലാമിക പഠന അധ്യാപകൻ / അധ്യാപിക', skills: ['Tajweed', 'Quran memorisation', 'Arabic language', 'Lesson planning', 'Online teaching'], lines: [
    ['Taught Quran recitation with tajweed', 'تعليم تلاوة القرآن الكريم مع أحكام التجويد', 'തജ്‌വീദോടെ ഖുർആൻ പാരായണം പഠിപ്പിച്ചു'],
    ['Guided # students in memorising the Quran', 'متابعة # من الطلاب في حفظ القرآن الكريم', '# വിദ്യാർഥികൾക്ക് ഖുർആൻ മനഃപാഠത്തിന് മാർഗനിർദേശം നൽകി'],
    ['Taught Islamic studies and basic Arabic', 'تدريس الدراسات الإسلامية ومبادئ اللغة العربية', 'ഇസ്‌ലാമിക പഠനവും അടിസ്ഥാന അറബിയും പഠിപ്പിച്ചു'],
    ['Organised Quran and Islamic knowledge competitions', 'تنظيم مسابقات القرآن الكريم والثقافة الإسلامية', 'ഖുർആൻ, ഇസ്‌ലാമിക വിജ്ഞാന മത്സരങ്ങൾ സംഘടിപ്പിച്ചു'] ] },
  { id: 'security', en: 'Security Guard', ar: 'حارس أمن', f: 'حارسة أمن', ml: 'സെക്യൂരിറ്റി ഗാർഡ്', skills: ['Access control', 'CCTV monitoring', 'Report writing', 'First aid', 'Emergency response'], lines: [
    ['Controlled entry and kept visitor records', 'مراقبة الدخول وحفظ سجلات الزوار', 'പ്രവേശനം നിയന്ത്രിച്ചു, സന്ദർശകരുടെ രേഖ സൂക്ഷിച്ചു'],
    ['Monitored CCTV and patrolled the building', 'متابعة كاميرات المراقبة والقيام بجولات في المبنى', 'CCTV നിരീക്ഷിച്ചു, കെട്ടിടത്തിൽ റോന്തുചുറ്റി'],
    ['Reported incidents and helped in emergencies', 'الإبلاغ عن الحوادث والمساعدة في حالات الطوارئ', 'സംഭവങ്ങൾ റിപ്പോർട്ട് ചെയ്തു, അടിയന്തര ഘട്ടങ്ങളിൽ സഹായിച്ചു'] ] },
  { id: 'cleaner', en: 'Housekeeping Staff', ar: 'عامل تنظيف', f: 'عاملة تنظيف', ml: 'ഹൗസ്‌കീപ്പിങ് ജീവനക്കാർ', skills: ['Room cleaning', 'Laundry', 'Safe use of chemicals', 'Attention to detail', 'Teamwork'], lines: [
    ['Cleaned and prepared # rooms a day', 'تنظيف وتجهيز # من الغرف يوميًا', 'ദിവസം # മുറികൾ വൃത്തിയാക്കി ഒരുക്കി'],
    ['Changed linen and refilled supplies', 'تغيير المفروشات وتعبئة المستلزمات', 'വിരികൾ മാറ്റി, ആവശ്യസാധനങ്ങൾ നിറച്ചു'],
    ['Used cleaning chemicals and machines safely', 'استخدام مواد التنظيف وآلاته بأمان', 'ക്ലീനിങ് കെമിക്കലുകളും മെഷീനുകളും സുരക്ഷിതമായി ഉപയോഗിച്ചു'],
    ['Reported damage and lost items', 'الإبلاغ عن الأضرار والمفقودات', 'കേടുപാടുകളും കളഞ്ഞുകിട്ടിയ സാധനങ്ങളും അറിയിച്ചു'] ] },
  { id: 'dev', en: 'Software Developer', ar: 'مطور برمجيات', f: 'مطورة برمجيات', ml: 'സോഫ്റ്റ്‌വെയർ ഡെവലപ്പർ', skills: ['JavaScript', 'Python', 'SQL', 'Git', 'Problem solving'], lines: [
    ['Built and maintained web applications', 'تطوير تطبيقات الويب وصيانتها', 'വെബ് ആപ്ലിക്കേഷനുകൾ നിർമിച്ച് പരിപാലിച്ചു'],
    ['Fixed faults and improved loading speed', 'إصلاح الأخطاء وتحسين سرعة التحميل', 'തകരാറുകൾ പരിഹരിച്ചു, വേഗത കൂട്ടി'],
    ['Reviewed code and wrote tests', 'مراجعة الشيفرة البرمجية وكتابة الاختبارات', 'കോഡ് പരിശോധിച്ചു, ടെസ്റ്റുകൾ എഴുതി'],
    ['Worked with a team of # on client projects', 'العمل ضمن فريق من # أعضاء على مشاريع العملاء', '# പേരുള്ള ടീമിനൊപ്പം ക്ലയന്റ് പ്രോജക്ടുകളിൽ പ്രവർത്തിച്ചു'] ] },
];

// Fixed choices: value: [English, Arabic, Arabic feminine or null, Malayalam]
const PICK = {
  visa: {
    transferable: ['Residence visa, transferable', 'إقامة قابلة للتحويل', null, 'റെസിഡൻസ് വിസ, മാറ്റാവുന്നത്'],
    noc: ['Residence visa, NOC needed', 'إقامة، تتطلب شهادة عدم ممانعة', null, 'റെസിഡൻസ് വിസ, NOC വേണം'],
    visit: ['Visit visa', 'تأشيرة زيارة', null, 'വിസിറ്റ് വിസ'],
    family: ['Family visa', 'إقامة عائلية', null, 'ഫാമിലി വിസ'],
    cancelled: ['Cancelled visa', 'تأشيرة ملغاة', null, 'ക്യാൻസൽ ചെയ്ത വിസ'],
    need: ['Needs employment visa', 'يحتاج إلى تأشيرة عمل', 'تحتاج إلى تأشيرة عمل', 'തൊഴിൽ വിസ വേണം'],
    gcc: ['GCC citizen', 'مواطن خليجي', 'مواطنة خليجية', 'GCC പൗരൻ'],
  },
  notice: {
    now: ['Immediately', 'فورًا', null, 'ഉടൻ'],
    w2: ['In 2 weeks', 'خلال أسبوعين', null, '2 ആഴ്ചയ്ക്കുള്ളിൽ'],
    m1: ['In 1 month', 'خلال شهر', null, '1 മാസത്തിനുള്ളിൽ'],
    m2: ['In 2 months', 'خلال شهرين', null, '2 മാസത്തിനുള്ളിൽ'],
    m3: ['In 3 months', 'خلال ثلاثة أشهر', null, '3 മാസത്തിനുള്ളിൽ'],
  },
  licence: {
    ksa: ['Saudi licence', 'رخصة سعودية', null, 'സൗദി ലൈസൻസ്'],
    uae: ['UAE licence', 'رخصة إماراتية', null, 'യു.എ.ഇ. ലൈസൻസ്'],
    qat: ['Qatar licence', 'رخصة قطرية', null, 'ഖത്തർ ലൈസൻസ്'],
    kwt: ['Kuwait licence', 'رخصة كويتية', null, 'കുവൈത്ത് ലൈസൻസ്'],
    omn: ['Oman licence', 'رخصة عمانية', null, 'ഒമാൻ ലൈസൻസ്'],
    bhr: ['Bahrain licence', 'رخصة بحرينية', null, 'ബഹ്റൈൻ ലൈസൻസ്'],
    ind: ['Indian licence', 'رخصة هندية', null, 'ഇന്ത്യൻ ലൈസൻസ്'],
    home: ['Home country licence', 'رخصة من بلد الجنسية', null, 'സ്വന്തം രാജ്യത്തെ ലൈസൻസ്'],
  },
  marital: {
    single: ['Single', 'أعزب', 'عزباء', 'അവിവാഹിത(ൻ)'],
    married: ['Married', 'متزوج', 'متزوجة', 'വിവാഹിത(ൻ)'],
  },
  level: {
    arabic: ['Arabic language programme', 'برنامج اللغة العربية', null, 'അറബി ഭാഷാ കോഴ്സ്'],
    diploma: ['Diploma', 'الدبلوم', null, 'ഡിപ്ലോമ'],
    bachelor: ['Bachelor’s degree', 'البكالوريوس', null, 'ബിരുദം'],
    master: ['Master’s degree', 'الماجستير', null, 'ബിരുദാനന്തര ബിരുദം'],
    phd: ['PhD', 'الدكتوراه', null, 'പി.എച്ച്.ഡി.'],
  },
  fluency: {
    native: ['Native', 'اللغة الأم', null, 'മാതൃഭാഷ'],
    fluent: ['Fluent', 'بطلاقة', null, 'നന്നായി അറിയാം'],
    good: ['Good', 'جيد', null, 'സാമാന്യം അറിയാം'],
    basic: ['Basic', 'مبتدئ', null, 'കുറച്ച് അറിയാം'],
  },
};

// Nationalities follow the masculine or feminine choice: [English, Arabic, feminine]
const NATIONS = [['Indian', 'هندي'], ['Pakistani', 'باكستاني'], ['Bangladeshi', 'بنغلاديشي'], ['Sri Lankan', 'سريلانكي'], ['Nepali', 'نيبالي'], ['Filipino', 'فلبيني'], ['Indonesian', 'إندونيسي'], ['Egyptian', 'مصري'], ['Jordanian', 'أردني'], ['Syrian', 'سوري'], ['Lebanese', 'لبناني'], ['Sudanese', 'سوداني'], ['Yemeni', 'يمني'], ['Moroccan', 'مغربي'], ['Tunisian', 'تونسي'], ['Algerian', 'جزائري'], ['Palestinian', 'فلسطيني'], ['Iraqi', 'عراقي'], ['Saudi', 'سعودي'], ['Emirati', 'إماراتي'], ['Qatari', 'قطري'], ['Kuwaiti', 'كويتي'], ['Omani', 'عماني'], ['Bahraini', 'بحريني'], ['Nigerian', 'نيجيري'], ['Kenyan', 'كيني'], ['Ethiopian', 'إثيوبي'], ['Ugandan', 'أوغندي'], ['Ghanaian', 'غاني'], ['Somali', 'صومالي'], ['Malaysian', 'ماليزي'], ['Maldivian', 'مالديفي'], ['Turkish', 'تركي'], ['British', 'بريطاني'], ['American', 'أمريكي'], ['Canadian', 'كندي'], ['Afghan', 'أفغاني'], ['South African', 'جنوب أفريقي', 'جنوب أفريقية']].map(n => [n[0], n[1], n[2] || n[1] + 'ة']);

const GULF = ['saudi arabia', 'ksa', 'uae', 'united arab emirates', 'qatar', 'kuwait', 'oman', 'bahrain', 'dubai', 'abu dhabi', 'sharjah', 'ajman', 'riyadh', 'jeddah', 'dammam', 'doha', 'muscat', 'manama', 'makkah', 'madinah', 'kuwait city', 'salalah', 'al khobar', 'ras al khaimah', 'fujairah', 'al ain'];

const PLACES = `India=الهند|Saudi Arabia=المملكة العربية السعودية|KSA=المملكة العربية السعودية|UAE=الإمارات العربية المتحدة|United Arab Emirates=الإمارات العربية المتحدة|Qatar=قطر|Kuwait=الكويت|Oman=عُمان|Bahrain=البحرين|Pakistan=باكستان|Bangladesh=بنغلاديش|Sri Lanka=سريلانكا|Nepal=نيبال|Egypt=مصر|Jordan=الأردن|Malaysia=ماليزيا|Indonesia=إندونيسيا|Philippines=الفلبين|Turkey=تركيا|United Kingdom=المملكة المتحدة|UK=المملكة المتحدة|Kerala=كيرالا|Karnataka=كارناتاكا|Tamil Nadu=تاميل نادو|Kannur=كانور|Kozhikode=كاليكوت|Calicut=كاليكوت|Malappuram=مالابورام|Kasaragod=كاساراغود|Wayanad=واياناد|Palakkad=بالاكاد|Thrissur=تريشور|Ernakulam=إرناكولام|Kochi=كوتشي|Kottayam=كوتايام|Alappuzha=ألابوزا|Kollam=كولام|Pathanamthitta=باتانامتيتا|Idukki=إيدوكي|Thiruvananthapuram=تريفاندرم|Trivandrum=تريفاندرم|Mangalore=مانغالور|Bangalore=بنغالور|Bengaluru=بنغالور|Chennai=تشيناي|Coimbatore=كويمباتور|Mumbai=مومباي|Delhi=دلهي|New Delhi=نيودلهي|Hyderabad=حيدر آباد|Lucknow=لكناو|Kolkata=كولكاتا|Riyadh=الرياض|Jeddah=جدة|Dammam=الدمام|Al Khobar=الخبر|Makkah=مكة المكرمة|Madinah=المدينة المنورة|Buraydah=بريدة|Tabuk=تبوك|Abha=أبها|Dubai=دبي|Abu Dhabi=أبوظبي|Sharjah=الشارقة|Ajman=عجمان|Al Ain=العين|Fujairah=الفجيرة|Ras Al Khaimah=رأس الخيمة|Doha=الدوحة|Kuwait City=مدينة الكويت|Muscat=مسقط|Salalah=صلالة|Manama=المنامة|Cairo=القاهرة|Dhaka=دكا|Karachi=كراتشي|Lahore=لاهور|Colombo=كولومبو|Kathmandu=كاتماندو|Manila=مانيلا`;

const DEGREES = `SSLC=شهادة الثانوية (الصف العاشر)|10th Standard=شهادة الصف العاشر|Plus Two=الثانوية العامة|Plus Two, Science=الثانوية العامة، القسم العلمي|Plus Two, Commerce=الثانوية العامة، القسم التجاري|Plus Two, Humanities=الثانوية العامة، القسم الأدبي|Higher Secondary=الثانوية العامة|High School=الثانوية العامة|Diploma=دبلوم|ITI=معهد التدريب الصناعي (ITI)|ITI Electrician=دبلوم صناعي، كهرباء|B.Com=بكالوريوس تجارة|BCom=بكالوريوس تجارة|Bachelor of Commerce=بكالوريوس تجارة|BBA=بكالوريوس إدارة أعمال|BA=بكالوريوس آداب|BA Arabic=بكالوريوس اللغة العربية|BA English=بكالوريوس اللغة الإنجليزية|B.Sc=بكالوريوس علوم|B.Sc Nursing=بكالوريوس تمريض|GNM Nursing=دبلوم التمريض العام|BCA=بكالوريوس تطبيقات الحاسوب|B.Tech Civil Engineering=بكالوريوس هندسة مدنية|B.Tech Computer Science=بكالوريوس علوم الحاسوب|B.Tech Electrical Engineering=بكالوريوس هندسة كهربائية|B.Tech Mechanical Engineering=بكالوريوس هندسة ميكانيكية|B.Ed=بكالوريوس تربية|D.El.Ed=دبلوم التعليم الابتدائي|M.Com=ماجستير تجارة|MBA=ماجستير إدارة أعمال|MA Arabic=ماجستير اللغة العربية|MA English=ماجستير اللغة الإنجليزية|M.Sc=ماجستير علوم|MCA=ماجستير تطبيقات الحاسوب|Hotel Management Diploma=دبلوم إدارة الفنادق|Afzal-ul-Ulama=شهادة أفضل العلماء`;

const LANGS = `English=الإنجليزية|Arabic=العربية|Malayalam=المالايالامية|Hindi=الهندية|Urdu=الأردية|Tamil=التاميلية|Kannada=الكنادية|Telugu=التيلوغوية|Bengali=البنغالية|Nepali=النيبالية|Sinhala=السنهالية|Filipino=الفلبينية|Indonesian=الإندونيسية|Persian=الفارسية|Turkish=التركية|French=الفرنسية|Punjabi=البنجابية|Pashto=البشتوية|Marathi=الماراثية|Gujarati=الغوجاراتية|Swahili=السواحيلية|Amharic=الأمهرية|Somali=الصومالية`;

const SKILLS = `Tally=برنامج تالي (Tally)|Microsoft Excel=مايكروسوفت إكسل|Microsoft Word=مايكروسوفت وورد|Microsoft Office=مايكروسوفت أوفيس|VAT returns=إقرارات ضريبة القيمة المضافة|Bank reconciliation=التسويات البنكية|Payroll=إعداد الرواتب|Customer service=خدمة العملاء|Product display=عرض المنتجات|Stock checking=متابعة المخزون|POS system=نظام نقاط البيع|Teamwork=العمل الجماعي|Cash handling=التعامل مع النقد|Billing=إصدار الفواتير|Accuracy=الدقة|Safe driving=القيادة الآمنة|Route planning=تخطيط المسارات|Google Maps=خرائط جوجل|Basic vehicle care=العناية الأساسية بالمركبة|Punctuality=الالتزام بالمواعيد|House wiring=تمديدات المنازل الكهربائية|Panel boards=اللوحات الكهربائية|Fault finding=اكتشاف الأعطال|Reading drawings=قراءة المخططات|Electrical safety=السلامة الكهربائية|Pipe fitting=تركيب الأنابيب|Leak repair=إصلاح التسربات|Water heaters=سخانات المياه|Drainage=الصرف|Split AC installation=تركيب مكيفات السبليت|Gas charging=تعبئة غاز التبريد|Preventive maintenance=الصيانة الوقائية|Ducting=مجاري الهواء|Indian cuisine=المطبخ الهندي|Arabic cuisine=المطبخ العربي|Food hygiene=سلامة الغذاء|Menu planning=إعداد قوائم الطعام|Kitchen stock=مخزون المطبخ|Table service=خدمة الطاولات|Order taking=تسجيل الطلبات|Email writing=كتابة الرسائل الإلكترونية|Filing=تنظيم الملفات|Typing=الطباعة|Stock control=مراقبة المخزون|Goods receiving=استلام البضائع|Labelling=وضع الملصقات|Barcode scanning=مسح الباركود|AutoCAD=أوتوكاد|Quantity take-off=حصر الكميات|Site supervision=الإشراف على المواقع|Primavera P6=بريمافيرا P6|Quality control=مراقبة الجودة|Patient care=رعاية المرضى|Giving medication=إعطاء الأدوية|Vital signs=العلامات الحيوية|Infection control=مكافحة العدوى|Patient records=سجلات المرضى|Lesson planning=إعداد الدروس|Classroom management=إدارة الصف|Online teaching=التعليم عبر الإنترنت|Student assessment=تقييم الطلاب|Parent communication=التواصل مع أولياء الأمور|Tajweed=التجويد|Quran memorisation=حفظ القرآن الكريم|Arabic language=اللغة العربية|Access control=مراقبة الدخول|CCTV monitoring=متابعة كاميرات المراقبة|Report writing=كتابة التقارير|First aid=الإسعافات الأولية|Emergency response=الاستجابة للطوارئ|Room cleaning=تنظيف الغرف|Laundry=غسيل الملابس|Safe use of chemicals=الاستخدام الآمن للمواد الكيميائية|Attention to detail=الاهتمام بالتفاصيل|JavaScript=JavaScript|Python=Python|SQL=SQL|Git=Git|Problem solving=حل المشكلات|Communication=التواصل|Leadership=القيادة|Time management=إدارة الوقت|Research=البحث|Public speaking=الإلقاء|Photoshop=فوتوشوب|Volunteering=العمل التطوعي|Reading=القراءة|Writing=الكتابة`;

const OTHER = `Trading=التجارة|Self-employed=عمل حر|Freelance=عمل حر|Senior Accountant=محاسب أول|Junior Accountant=محاسب مبتدئ|Computer Science=علوم الحاسوب|Islamic Studies=الدراسات الإسلامية|Sharia=الشريعة|Quran Studies=الدراسات القرآنية|Hadith Studies=دراسات الحديث|Arabic Literature=الأدب العربي|Engineering=الهندسة|Civil Engineering=الهندسة المدنية|Medicine=الطب|Business Administration=إدارة الأعمال|Economics=الاقتصاد|Education=التربية|Law=القانون|Media=الإعلام|Calicut University=جامعة كاليكوت|University of Calicut=جامعة كاليكوت|Kannur University=جامعة كانور|University of Kerala=جامعة كيرالا|Kerala University=جامعة كيرالا|Mahatma Gandhi University=جامعة المهاتما غاندي|Jamia Millia Islamia=الجامعة الملية الإسلامية|Aligarh Muslim University=جامعة عليكرة الإسلامية|First Class=جيد جدًا|Distinction=امتياز`;

// Common given and family names. A name is filled in only when every part is known.
const NAMES = `muhammed=محمد|mohammed=محمد|muhammad=محمد|mohamed=محمد|mohammad=محمد|ahmed=أحمد|ahammed=أحمد|ahmad=أحمد|abdul=عبد|abdulla=عبد الله|abdullah=عبد الله|abdulrahman=عبد الرحمن|abdurahman=عبد الرحمن|abdurrahman=عبد الرحمن|rahman=الرحمن|rahiman=الرحمن|raheem=الرحيم|rahim=الرحيم|kareem=الكريم|karim=الكريم|salam=السلام|azeez=العزيز|aziz=العزيز|nazar=الناصر|nasar=الناصر|latheef=اللطيف|latif=اللطيف|hameed=الحميد|majeed=المجيد|jabbar=الجبار|gafoor=الغفور|razak=الرزاق|rasheed=رشيد|rashid=راشد|ali=علي|hassan=حسن|hasan=حسن|hussain=حسين|hussein=حسين|umar=عمر|omar=عمر|usman=عثمان|abubacker=أبو بكر|aboobacker=أبو بكر|ibrahim=إبراهيم|ismail=إسماعيل|yousuf=يوسف|yusuf=يوسف|yoosuf=يوسف|moosa=موسى|musa=موسى|isa=عيسى|khalid=خالد|bilal=بلال|hamza=حمزة|anas=أنس|zaid=زيد|salman=سلمان|sulaiman=سليمان|suhail=سهيل|shafi=شافعي|ashraf=أشرف|anwar=أنور|faisal=فيصل|fahad=فهد|saleem=سليم|salim=سالم|nizar=نزار|irfan=عرفان|imran=عمران|junaid=جنيد|jamal=جمال|kamal=كمال|basheer=بشير|noushad=نوشاد|shihab=شهاب|siraj=سراج|sameer=سمير|hashim=هاشم|haris=حارث|harris=حارث|adil=عادل|amir=أمير|ameer=أمير|asif=آصف|arif=عارف|fathima=فاطمة|fatima=فاطمة|aysha=عائشة|ayisha=عائشة|aisha=عائشة|khadeeja=خديجة|khadija=خديجة|maryam=مريم|mariyam=مريم|zainab=زينب|safiya=صفية|hafsa=حفصة|asma=أسماء|sumayya=سمية|amina=آمنة|ameena=أمينة|sara=سارة|sarah=سارة|noora=نورة|salma=سلمى|ruqayya=رقية|shifa=شفاء|hiba=هبة|jameela=جميلة|raihana=ريحانة|thomas=توماس|joseph=جوزيف|john=جون|george=جورج|mathew=ماثيو|jacob=جاكوب|paul=بول|peter=بيتر|david=ديفيد|mary=ماري|anna=آنا|nair=ناير|menon=مينون|kumar=كومار|krishnan=كريشنان|rajesh=راجيش|suresh=سوريش|ramesh=راميش|anil=أنيل|sunil=سونيل|vinod=فينود|manoj=مانوج|priya=بريا|anjali=أنجالي|lakshmi=لاكشمي|khan=خان|shaikh=شيخ|sheikh=شيخ|sayed=سيد|syed=سيد`;

const AR = {};
const addWords = s => s.split('|').forEach(p => { const i = p.indexOf('='); AR[p.slice(0, i).toLowerCase()] = p.slice(i + 1); });
[PLACES, DEGREES, LANGS, SKILLS, OTHER].forEach(addWords);
const NAME = Object.fromEntries(NAMES.split('|').map(p => p.split('=')));
const words = s => s.split('|').map(p => p.split('=')[0]);
const LISTS = {
  jobs: JOBS.map(j => j.en), nations: NATIONS.map(n => n[0]), places: words(PLACES), degrees: words(DEGREES), langs: words(LANGS), skills: words(SKILLS),
  fields: ['Islamic Studies', 'Sharia', 'Quran Studies', 'Hadith Studies', 'Arabic Literature', 'Arabic language', 'Computer Science', 'Engineering', 'Medicine', 'Business Administration', 'Economics', 'Education', 'Law', 'Media'],
};
const MONTHS = [['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'], ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر']];

// Finds the Arabic for a known English word, or '' when it is not in the list.
function arabicFor(text, kind, fem) {
  const t = (text || '').trim(), k = t.toLowerCase();
  if (!t) return '';
  if (kind === 'name') {
    const parts = k.replace(/[.\-']/g, ' ').split(/\s+/).filter(Boolean).map(p => NAME[p]);
    if (!parts.length || !parts.every(Boolean)) return '';
    // "Abdul Raheem" keeps the article; "Raheem" on its own is written without it.
    return parts.map((p, i) => parts[i - 1] === 'عبد' ? (p.startsWith('ال') ? p : 'ال' + p) : p.replace(/^ال/, '')).join(' ');
  }
  if (kind === 'job') { const j = JOBS.find(j => j.en.toLowerCase() === k || (j.en_f || '').toLowerCase() === k); if (j) return fem ? j.f : j.ar; }
  if (kind === 'nation') { const n = NATIONS.find(n => n[0].toLowerCase() === k); if (n) return fem ? n[2] : n[1]; }
  if (AR[k]) return AR[k];
  for (const j of JOBS) for (const l of j.lines) if (l[0].toLowerCase() === k) return l[1];
  if (t.includes(',')) { const p = t.split(',').map(s => AR[s.trim().toLowerCase()]); if (p.every(Boolean)) return p.join('، '); }
  return '';
}
