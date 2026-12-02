/* ==========================================================
   Abdulrahman Mohamed - Personal Portfolio
   Language (EN / AR), theme (light / dark), rendering & interactivity
   ========================================================== */

/* ---------- UI strings ---------- */
const T = {
  en: {
    brand_name: 'Abdulrahman Mohamed',
    brand_sub: 'Youth Leader & Sports Science',
    nav_home: 'Home', nav_about: 'About', nav_education: 'Education', nav_experience: 'Experience',
    nav_leadership: 'Leadership', nav_sports: 'Sports', nav_projects: 'Projects', nav_community: 'Community',
    nav_tech: 'Tech & AI', nav_media: 'Media', nav_skills: 'Skills', nav_certs: 'Certificates',
    nav_gallery: 'Gallery', nav_contact: 'Contact', nav_cv: 'Download CV',
    hero_badge: 'Leadership • Sports Science • Applied AI',
    hero_first: 'Abdulrahman', hero_last: 'Mohamed',
    hero_role: 'Youth Leader | Sports Science Student | Sports Management Enthusiast | Technology & AI Enthusiast | Content Creator',
    principle_label: 'Guiding principle', principle: 'No feelings, just goals.',
    principle_upper: 'NO FEELINGS, JUST GOALS.', tagline: 'Building Ideas Into Impact',
    btn_cv: 'Download CV (PDF)', btn_contact: 'Contact Me',
    float1_t: 'Sports Science & Tech', float1_s: 'Applied Biometrics • AI',
    float2_t: 'Fayoum University', float2_s: 'Faculty of Sports Sciences',
    about_eyebrow: 'Executive Overview', about_title: 'About Me',
    about_text: 'Abdulrahman Mohamed is a dedicated sports science student and youth leader at Fayoum University, driving impact through athletic management, community initiatives and AI-enabled innovation. His academic and extracurricular path brings together athletic physiology, collegiate representation and digital strategy.',
    vision_label: 'Vision & Strategic Objective',
    vision_text: '"Empowering youth through sports science, ethical athletic leadership, and modern technological solutions to bridge community gaps."',
    interests_label: 'Core interests',
    edu_eyebrow: 'Academic Foundation', edu_title: 'Education & Academic Background',
    exp_eyebrow: 'Applied Practicum', exp_title: 'Experience',
    lead_eyebrow: 'Civic & Student Representation', lead_title: 'Leadership & Youth Work',
    sport_eyebrow: 'Professional Domain', sport_title: 'Sports Career & Specializations',
    proj_eyebrow: 'Strategic Portfolio', proj_title: 'Featured Projects',
    comm_eyebrow: 'Social Footprint', comm_title: 'Community Impact',
    metrics_title: 'Impact Metrics', metrics_note: 'Figures will be added once verified.',
    tech_eyebrow: 'Applied Computational Methods', tech_title: 'Technology & AI',
    spot_label: 'Methodology spotlight', spot_title: 'AI Integration in Sports Video Analysis',
    spot_text: 'Bridging collegiate physical training with computational telemetry: computer-vision-assisted frame reviews help coaches track sprint acceleration phases, identify joint angle deviations and reduce injury risk.',
    media_eyebrow: 'Creative Communication', media_title: 'Media & Creative Design',
    works_title: 'Selected works',
    skills_eyebrow: 'Categorical Inventory', skills_title: 'Skills & Competencies',
    cert_eyebrow: 'Credentials', cert_title: 'Certificates',
    gal_eyebrow: 'Achievements & Gallery', gal_title: 'Achievements & Gallery',
    filter_all: 'All',
    contact_eyebrow: 'Direct Engagement', contact_title: 'Get in Touch',
    f_name: 'Your full name', ph_name: 'e.g. Abdulrahman Mohamed',
    f_email: 'Email address', ph_email: 'name@example.com',
    f_subject: 'Subject', ph_subject: 'Inquiry regarding a sports initiative or keynote',
    f_message: 'Message', ph_message: 'Describe your collaboration proposal, conference invitation or objective...',
    send: 'Send Message', channels: 'Direct Channels',
    ch_email: 'Email', ch_phone: 'Phone', ch_whatsapp: 'WhatsApp', ch_facebook: 'Facebook',
    ch_location: 'Location', ch_loc_val: 'Fayoum / Cairo, Egypt',
    cv_eyebrow: 'Academic & Leadership CV', cv_title: 'Complete Portfolio Dossier',
    cv_text: 'Download the full CV including academic background, leadership appointments and certified accolades.',
    cv_btn: 'Download CV (PDF)',
    footer_text: 'Collegiate leadership, athletic biomechanics, and applied artificial intelligence. Dedicated to institutional excellence and systematic rigor.',
    footer_nav: 'Navigation', footer_more: 'Explore', footer_connect: 'Connect',
    rights: 'All rights reserved.', back_top: 'Back to top',
    status: 'Status', role: 'Role', goals: 'Goals', stages: 'Implementation stages',
    results: 'Results', view_details: 'View Project Dossier', close: 'Close',
    cert_view: 'View', photo_placeholder: 'Photo placeholder', image_placeholder: 'Image placeholder',
    results_placeholder: 'To be added after verification',
    form_name_err: 'Please enter your name.', form_email_err: 'Please enter a valid email address.',
    form_subject_err: 'Please enter a subject.', form_message_err: 'Please write a short message.',
    form_ok: 'Your email app will open with your message. Thank you!'
  },
  ar: {
    brand_name: 'عبدالرحمن محمد',
    brand_sub: 'قائد شبابي وعلوم رياضية',
    nav_home: 'الرئيسية', nav_about: 'عني', nav_education: 'التعليم', nav_experience: 'الخبرات',
    nav_leadership: 'القيادة', nav_sports: 'الرياضة', nav_projects: 'المشاريع', nav_community: 'المجتمع',
    nav_tech: 'التقنية', nav_media: 'الإعلام', nav_skills: 'المهارات', nav_certs: 'الشهادات',
    nav_gallery: 'المعرض', nav_contact: 'تواصل', nav_cv: 'تحميل السيرة',
    hero_badge: 'القيادة • علوم الرياضة • الذكاء الاصطناعي التطبيقي',
    hero_first: 'عبدالرحمن', hero_last: 'محمد',
    hero_role: 'قائد شبابي | طالب علوم رياضية | مهتم بالإدارة الرياضية | متحمس للتكنولوجيا والذكاء الاصطناعي | صانع محتوى',
    principle_label: 'المبدأ الموجّه', principle: 'لا مشاعر... أهداف فقط.',
    principle_upper: 'لا مشاعر... أهداف فقط.', tagline: 'نحوّل الأفكار إلى أثر',
    btn_cv: 'تحميل السيرة الذاتية (PDF)', btn_contact: 'تواصل معي',
    float1_t: 'علوم الرياضة والتقنية', float1_s: 'القياسات الحيوية • الذكاء الاصطناعي',
    float2_t: 'جامعة الفيوم', float2_s: 'كلية علوم الرياضة',
    about_eyebrow: 'نظرة عامة', about_title: 'نبذة عني',
    about_text: 'عبدالرحمن محمد طالب علوم رياضية وقائد شبابي في جامعة الفيوم، يسعى لإحداث أثر من خلال الإدارة الرياضية والمبادرات المجتمعية والابتكار المدعوم بالذكاء الاصطناعي. يجمع مساره الأكاديمي والطلابي بين فسيولوجيا الرياضة والتمثيل الطلابي والاستراتيجية الرقمية.',
    vision_label: 'الرؤية والهدف الاستراتيجي',
    vision_text: '"تمكين الشباب من خلال علوم الرياضة والقيادة الرياضية الأخلاقية والحلول التقنية الحديثة لسد الفجوات المجتمعية."',
    interests_label: 'الاهتمامات الأساسية',
    edu_eyebrow: 'الأساس الأكاديمي', edu_title: 'التعليم والخلفية الأكاديمية',
    exp_eyebrow: 'التدريب العملي', exp_title: 'الخبرات المهنية',
    lead_eyebrow: 'التمثيل المدني والطلابي', lead_title: 'القيادة والعمل الشبابي',
    sport_eyebrow: 'المجال المهني', sport_title: 'المسيرة الرياضية والتخصصات',
    proj_eyebrow: 'المحفظة الاستراتيجية', proj_title: 'المشاريع المميزة',
    comm_eyebrow: 'الأثر المجتمعي', comm_title: 'الأثر المجتمعي',
    metrics_title: 'مؤشرات الأثر', metrics_note: 'سيتم إضافة الأرقام بعد التحقق منها.',
    tech_eyebrow: 'المنهجيات الحسابية التطبيقية', tech_title: 'التقنية والذكاء الاصطناعي',
    spot_label: 'تسليط الضوء على المنهجية', spot_title: 'دمج الذكاء الاصطناعي في تحليل الفيديو الرياضي',
    spot_text: 'ربط التدريب البدني الجامعي بالقياس الحسابي: مراجعات الإطارات بمساعدة الرؤية الحاسوبية تساعد المدربين على تتبع مراحل تسارع العدو، ورصد انحرافات زوايا المفاصل، وتقليل احتمالات الإصابة.',
    media_eyebrow: 'التواصل الإبداعي', media_title: 'الإعلام والتصميم الإبداعي',
    works_title: 'أعمال مختارة',
    skills_eyebrow: 'قائمة المهارات', skills_title: 'المهارات والكفاءات',
    cert_eyebrow: 'الاعتمادات', cert_title: 'الشهادات',
    gal_eyebrow: 'الإنجازات والمعرض', gal_title: 'الإنجازات والمعرض',
    filter_all: 'الكل',
    contact_eyebrow: 'التواصل المباشر', contact_title: 'تواصل معي',
    f_name: 'الاسم الكامل', ph_name: 'مثال: عبدالرحمن محمد',
    f_email: 'البريد الإلكتروني', ph_email: 'name@example.com',
    f_subject: 'الموضوع', ph_subject: 'استفسار حول مبادرة رياضية أو كلمة رئيسية',
    f_message: 'الرسالة', ph_message: 'اكتب تفاصيل مقترح التعاون أو دعوة المؤتمر أو الهدف...',
    send: 'إرسال الرسالة', channels: 'قنوات التواصل',
    ch_email: 'البريد الإلكتروني', ch_phone: 'الهاتف', ch_whatsapp: 'واتساب', ch_facebook: 'فيسبوك',
    ch_location: 'الموقع', ch_loc_val: 'الفيوم / القاهرة، مصر',
    cv_eyebrow: 'السيرة الأكاديمية والقيادية', cv_title: 'ملف الأعمال الكامل',
    cv_text: 'حمّل السيرة الكاملة التي تشمل الخلفية الأكاديمية والتكليفات القيادية والتكريمات المعتمدة.',
    cv_btn: 'تحميل السيرة الذاتية (PDF)',
    footer_text: 'القيادة الجامعية والميكانيكا الحيوية الرياضية والذكاء الاصطناعي التطبيقي. ملتزم بالتميز المؤسسي والدقة المنهجية.',
    footer_nav: 'التنقل', footer_more: 'استكشف', footer_connect: 'تواصل',
    rights: 'جميع الحقوق محفوظة.', back_top: 'للأعلى',
    status: 'الحالة', role: 'الدور', goals: 'الأهداف', stages: 'مراحل التنفيذ',
    results: 'النتائج', view_details: 'عرض ملف المشروع', close: 'إغلاق',
    cert_view: 'عرض', photo_placeholder: 'مكان الصورة', image_placeholder: 'مكان الصورة',
    results_placeholder: 'سيتم إضافتها بعد التحقق',
    form_name_err: 'يرجى إدخال الاسم.', form_email_err: 'يرجى إدخال بريد إلكتروني صحيح.',
    form_subject_err: 'يرجى إدخال الموضوع.', form_message_err: 'يرجى كتابة رسالة قصيرة.',
    form_ok: 'سيُفتح تطبيق البريد برسالتك. شكراً لك!'
  }
};

/* ---------- Content data (bilingual) ---------- */
const D = {
  interests: [
    { en: 'Sports Physiology', ar: 'فسيولوجيا الرياضة' },
    { en: 'Youth Empowerment', ar: 'تمكين الشباب' },
    { en: 'AI in Athletics', ar: 'الذكاء الاصطناعي في الرياضة' },
    { en: 'Community Organizing', ar: 'التنظيم المجتمعي' },
    { en: 'Content Creation', ar: 'صناعة المحتوى' },
    { en: 'Event Strategy', ar: 'استراتيجية الفعاليات' }
  ],
  values: [
    { n: '01', title: { en: 'Discipline & Grit', ar: 'الانضباط والإصرار' },
      text: { en: 'Relentless consistency and metric-driven execution.', ar: 'استمرارية لا تتوقف وتنفيذ قائم على القياس.' } },
    { n: '02', title: { en: 'Youth Leadership', ar: 'القيادة الشبابية' },
      text: { en: 'Mentoring peers and building pathways for collaborative growth.', ar: 'توجيه الزملاء وبناء مسارات للنمو الجماعي.' } },
    { n: '03', title: { en: 'Continuous Tech', ar: 'التطور التقني المستمر' },
      text: { en: 'Adopting AI, automation and biomechanical analytics.', ar: 'تبني الذكاء الاصطناعي والأتمتة والتحليل الحيوي.' } },
    { n: '04', title: { en: 'Community Impact', ar: 'الأثر المجتمعي' },
      text: { en: 'Grassroots empowerment, local enterprise and civic awareness.', ar: 'تمكين القاعدة الشعبية ودعم المشروعات المحلية.' } }
  ],
  education: [
    { tag: { en: 'Candidate', ar: 'طالب' }, period: { en: '2021 – Present', ar: '2021 – الآن' },
      title: { en: 'Fayoum University • Faculty of Sports Sciences', ar: 'جامعة الفيوم • كلية علوم الرياضة' },
      sub: { en: "Bachelor's Degree Candidate • Sports Management & Athletic Training", ar: 'طالب بكالوريوس • تخصص الإدارة الرياضية والتدريب الرياضي' },
      text: { en: 'Coursework in athletic biomechanics, physical conditioning, sports organization and physiological assessment.', ar: 'مقررات في الميكانيكا الحيوية الرياضية والإعداد البدني والتنظيم الرياضي والتقييم الفسيولوجي.' } },
    { tag: { en: 'Research', ar: 'بحث' }, period: { en: 'Academic Project', ar: 'مشروع أكاديمي' },
      title: { en: 'Applied Athletic Performance & Biometric Analytics', ar: 'تحليل الأداء الرياضي والقياسات الحيوية التطبيقية' },
      sub: { en: 'Research slot', ar: 'مساحة بحثية' },
      text: { en: 'Youth performance tracking, biometric monitoring and leadership development across collegiate competitive leagues.', ar: 'متابعة أداء الشباب والمراقبة الحيوية وتطوير القيادة ضمن الدوريات الجامعية التنافسية.' } },
    { tag: { en: 'Honors', ar: 'تقدير' }, period: { en: 'Recognition', ar: 'تقدير' },
      title: { en: 'Academic Excellence & Departmental Leadership', ar: 'التميز الأكاديمي والقيادة القسمية' },
      sub: { en: 'Official commendation', ar: 'شهادة تقدير رسمية' },
      text: { en: 'Recognized for student leadership and inter-faculty championship coordination within university sports committees.', ar: 'تقدير لقيادته الطلابية وتنسيقه لبطولات بين الكليات ضمن لجان الرياضة الجامعية.' } }
  ],
  experience: [
    { icon: '01', tag: { en: 'Management', ar: 'الإدارة' }, title: { en: 'Administrative & Institutional Governance', ar: 'الإدارة المؤسسية والحوكمة' },
      text: { en: 'Departmental coordination, student union management, collegiate tournament logistics and structured reporting.', ar: 'التنسيق القسمي وإدارة الاتحاد الطلابي وتنظيم لوجستيات البطولات الجامعية والتقارير المنظمة.' },
      meta: [{ en: 'Fayoum University Campus', ar: 'حرم جامعة الفيوم' }, { en: 'Active Practicum', ar: 'تدريب عملي نشط' }] },
    { icon: '02', tag: { en: 'Athletics', ar: 'الرياضة' }, title: { en: 'Sports Training & Coaching', ar: 'التدريب والتوجيه الرياضي' },
      text: { en: 'Strength & conditioning coaching, youth athletic camp instruction and individualized performance analysis.', ar: 'تدريب القوة والإعداد البدني، وتدريب معسكرات الشباب الرياضية، وتحليل الأداء الفردي.' },
      meta: [{ en: 'Academy & Team Formations', ar: 'الأكاديميات والفرق' }, { en: 'Field Instruction', ar: 'تدريب ميداني' }] },
    { icon: '03', tag: { en: 'Media & Comms', ar: 'الإعلام والتواصل' }, title: { en: 'Media, Journalism & Content Strategy', ar: 'الإعلام والصحافة واستراتيجية المحتوى' },
      text: { en: 'Digital campaign production, athletic journalism, video editing and social media management.', ar: 'إنتاج الحملات الرقمية، والصحافة الرياضية، ومونتاج الفيديو، وإدارة وسائل التواصل.' },
      meta: [{ en: 'Multi-channel Reach', ar: 'وصول متعدد القنوات' }, { en: 'Strategy & Visuals', ar: 'الاستراتيجية والمرئيات' }] },
    { icon: '04', tag: { en: 'Operations', ar: 'التشغيل' }, title: { en: 'Large-Scale Event Organization', ar: 'تنظيم الفعاليات الكبرى' },
      text: { en: 'University sports tournaments, youth summits, cross-faculty conferences and volunteer task force leadership.', ar: 'بطولات الجامعة الرياضية، وقمم الشباب، والمؤتمرات بين الكليات، وقيادة فرق التطوع.' },
      meta: [{ en: 'Regional Summits', ar: 'القمم الإقليمية' }, { en: 'Execution Lead', ar: 'قائد التنفيذ' }] }
  ],
  leadership: [
    { icon: 'YP', title: { en: 'Youth Participation', ar: 'المشاركة الشبابية' }, text: { en: 'Representing collegiate student voices in youth advisory assemblies and national dialogues.', ar: 'تمثيل صوت الطلاب الجامعيين في مجالس الشباب والحوارات الوطنية.' } },
    { icon: 'SU', title: { en: 'Student Union Action', ar: 'العمل النقابي الطلابي' }, text: { en: 'Directing sports committees, drafting campus athletic resolutions and fostering camaraderie.', ar: 'توجيه اللجان الرياضية، وصياغة قرارات الأنشطة الجامعية، وتعزيز روح الزمالة.' } },
    { icon: 'CT', title: { en: 'Collaborative Teams', ar: 'الفرق التعاونية' }, text: { en: 'Assembling multidisciplinary project crews across tech, logistics and media domains.', ar: 'تشكيل فرق مشاريع متعددة التخصصات في التقنية واللوجستيات والإعلام.' } },
    { icon: 'CS', title: { en: 'Conferences & Summits', ar: 'المؤتمرات والقمم' }, text: { en: 'Keynote panel participation, youth policy workshops and delegate representation.', ar: 'المشاركة في جلسات المتحدثين، وورش سياسات الشباب، وتمثيل الوفود.' } }
  ],
  leadershipPhotos: [
    { en: 'Youth Sports Assembly • Fayoum', ar: 'جمعية الشباب الرياضية • الفيوم' },
    { en: 'Regional Leadership Summit', ar: 'قمة القيادة الإقليمية' },
    { en: 'Championship Field Taskforce', ar: 'فريق البطولات الميداني' },
    { en: 'Inter-faculty Sports Dialogue', ar: 'حوار رياضي بين الكليات' },
    { en: 'University Honors Delegation', ar: 'وفد تكريم الجامعة' },
    { en: 'Grassroots Community Sports Day', ar: 'يوم رياضي مجتمعي' }
  ],
  sports: [
    { title: { en: 'Personal Training', ar: 'التدريب الشخصي' }, text: { en: 'Customized fitness programming, biomechanical gait and posture assessments, periodized strength regimes and client progression monitoring.', ar: 'برامج لياقة مخصصة، وتقييم المشي والوضعية الحيوية، وخطط القوة المتدرجة، ومتابعة تقدم المتدربين.' }, tag: { en: 'Biomechanical Focus', ar: 'تركيز ميكانيكي حيوي' } },
    { title: { en: 'Sports Training', ar: 'التدريب الرياضي' }, text: { en: 'Youth academy drill design, tactical agility drills, kinetic speed mechanics and performance conditioning for squad competition.', ar: 'تصميم تمارين الأكاديميات، وتدريبات الرشاقة التكتيكية، وميكانيكا السرعة، والإعداد للمنافسة.' }, tag: { en: 'Academy Drills & Agility', ar: 'تمارين الأكاديميات والرشاقة' } },
    { title: { en: 'Sports Management', ar: 'الإدارة الرياضية' }, text: { en: 'Athletic program structuring, campus facility resource allocation, tournament regulations enforcement and institutional sponsorship coordination.', ar: 'هيكلة البرامج الرياضية، وتوزيع موارد المرافق، وتطبيق لوائح البطولات، وتنسيق الرعاية المؤسسية.' }, tag: { en: 'Strategic Operations', ar: 'العمليات الاستراتيجية' } },
    { title: { en: 'Fitness & Conditioning', ar: 'اللياقة والإعداد البدني' }, text: { en: 'Cardiovascular endurance testing, VO2 max estimation, functional hypertrophy protocols, neuromuscular recovery science and injury mitigation.', ar: 'اختبار تحمل القلب والأوعية، وتقدير VO2 max، وبروتوكولات التضخم الوظيفي، والتعافي العصبي العضلي.' }, tag: { en: 'Physiological Rigor', ar: 'الدقة الفسيولوجية' } },
    { title: { en: 'Sports Development', ar: 'تطوير الرياضة' }, text: { en: 'Grassroots talent scouting, creating competitive pathways for rural youth athletes, organizing inter-village athletic tournaments and fostering lifelong physical literacy.', ar: 'اكتشاف المواهب من القاعدة، وخلق مسارات تنافسية للشباب في الريف، وتنظيم بطولات بين القرى.' }, tag: { en: 'Grassroots & Rural Impact', ar: 'القاعدة والأثر الريفي' } }
  ],
  projects: [
    { title: 'Aurion Sports Academy', status: 'progress', statusLabel: { en: 'In Progress', ar: 'قيد التنفيذ' }, icon: '▲',
      desc: { en: 'A cutting-edge sports academy combining athletic training with technology and AI biometric analytics.', ar: 'أكاديمية رياضية متطورة تجمع بين التدريب الرياضي والتكنولوجيا وتحليل القياسات الحيوية بالذكاء الاصطناعي.' },
      role: { en: 'Co-founder & Head of Athletic Protocols', ar: 'شريك مؤسس ورئيس البروتوكولات الرياضية' },
      goals: { en: ['Deliver structured athletic training for youth', 'Integrate AI-based performance analytics'], ar: ['تقديم تدريب رياضي منظم للشباب', 'دمج تحليلات الأداء بالذكاء الاصطناعي'] },
      stages: { en: ['Concept & curriculum design', 'Pilot training cohort', 'Analytics platform integration', 'Full academy launch'], ar: ['تصميم الفكرة والمنهج', 'تجربة مجموعة تدريبية أولى', 'دمج منصة التحليل', 'الإطلاق الكامل للأكاديمية'] } },
    { title: 'النزلة ثانية بثانية', status: 'active', statusLabel: { en: 'Active', ar: 'نشط' }, icon: '◉',
      desc: { en: 'A community media project dedicated to Al-Nazla village news, civic awareness and local empowerment.', ar: 'مشروع إعلامي مجتمعي يهتم بأخبار قرية النزلة والتوعية المدنية وتمكين الأهالي.' },
      role: { en: 'Editor-in-Chief & Media Director', ar: 'رئيس التحرير والمدير الإعلامي' },
      goals: { en: ['Highlight the needs of residents', 'Spotlight local community initiatives'], ar: ['إبراز احتياجات الأهالي', 'تسليط الضوء على المبادرات المحلية'] },
      stages: { en: ['Community listening sessions', 'Content production', 'Regular publishing schedule'], ar: ['جلسات الاستماع للمجتمع', 'إنتاج المحتوى', 'جدول نشر منتظم'] } },
    { title: 'جابر عثرات الكرام', status: 'done', statusLabel: { en: 'Completed', ar: 'مكتمل' }, icon: '■',
      desc: { en: 'A social impact campaign supporting local small businesses and encouraging community commerce.', ar: 'حملة لدعم أصحاب المشروعات الصغيرة وتشجيع المجتمع على الشراء المحلي.' },
      role: { en: 'Initiative Lead & Campaign Coordinator', ar: 'قائد المبادرة ومنسق الحملة' },
      goals: { en: ['Support small local enterprises', 'Encourage buying from local producers'], ar: ['دعم المشروعات الصغيرة المحلية', 'تشجيع الشراء من المنتجين المحليين'] },
      stages: { en: ['Business outreach', 'Awareness campaign', 'Community engagement'], ar: ['التواصل مع أصحاب المشروعات', 'حملة توعية', 'إشراك المجتمع'] } },
    { title: 'كلية بتكمل كلية', status: 'done', statusLabel: { en: 'Completed', ar: 'مكتمل' }, icon: '✓',
      desc: { en: 'An awareness initiative illustrating how Fayoum University faculties collaborate and integrate interdisciplinary expertise.', ar: 'مبادرة توعوية توضح كيف تتعاون كليات جامعة الفيوم وتتكامل خبراتها.' },
      role: { en: 'Project Designer & Campus Ambassador', ar: 'مصمم المشروع وسفير الحرم الجامعي' },
      goals: { en: ['Show the value of cross-faculty collaboration', 'Raise student awareness of community service'], ar: ['إبراز قيمة التعاون بين الكليات', 'رفع وعي الطلاب بخدمة المجتمع'] },
      stages: { en: ['Faculty interviews', 'Visual identity design', 'Campus awareness events'], ar: ['مقابلات مع الكليات', 'تصميم الهوية البصرية', 'فعاليات توعوية بالحرم'] } },
    { title: 'Sport Leaders Fayoum', status: 'active', statusLabel: { en: 'Active', ar: 'نشط' }, icon: '◆',
      desc: { en: 'A premier student leadership team focused on athletic administration, university championships and student mentorship.', ar: 'فريق قيادة طلابي متميز يركز على الإدارة الرياضية وبطولات الجامعة وتوجيه الطلاب.' },
      role: { en: 'Founding Team Leader', ar: 'قائد الفريق المؤسس' },
      goals: { en: ['Develop sports leadership among students', 'Organize university championships'], ar: ['تطوير القيادة الرياضية بين الطلاب', 'تنظيم بطولات الجامعة'] },
      stages: { en: ['Team formation', 'Leadership training', 'Championship organization'], ar: ['تشكيل الفريق', 'تدريب القيادة', 'تنظيم البطولات'] } },
    { title: 'رجال الفجر', status: 'concept', statusLabel: { en: 'Concept', ar: 'فكرة' }, icon: '○',
      desc: { en: 'A community initiative concept featuring organized youth volunteer participation and a registration platform.', ar: 'فكرة مبادرة مجتمعية تتضمن تنظيم مشاركة الشباب التطوعية ومنصة للتسجيل والانضمام.' },
      role: { en: 'Conceptual Architect & Strategist', ar: 'المهندس المفاهيمي والاستراتيجي' },
      goals: { en: ['Organize youth volunteering', 'Build a simple sign-up platform'], ar: ['تنظيم التطوع الشبابي', 'بناء منصة تسجيل بسيطة'] },
      stages: { en: ['Concept validation', 'Partner identification', 'Platform prototype'], ar: ['اعتماد الفكرة', 'تحديد الشركاء', 'نموذج أولي للمنصة'] } }
  ],
  community: [
    { title: { en: 'Community Initiatives', ar: 'المبادرات المجتمعية' }, text: { en: 'Launching volunteer programs that unite local youth around shared challenges.', ar: 'إطلاق برامج تطوعية توحد الشباب المحلي حول تحديات مشتركة.' } },
    { title: { en: 'Village Development', ar: 'تطوير القرى' }, text: { en: 'Civic awareness and media visibility projects for Al-Nazla and regional villages.', ar: 'مشروعات توعية مدنية وإبراز إعلامي لقرية النزلة والقرى المجاورة.' } },
    { title: { en: 'Small Enterprises', ar: 'المشروعات الصغيرة' }, text: { en: 'Empowering local micro-business owners through spotlight campaigns.', ar: 'تمكين أصحاب المشروعات المتناهية الصغر عبر حملات التسليط الإعلامي.' } },
    { title: { en: 'Awareness & Services', ar: 'التوعية والخدمات' }, text: { en: 'Public health advisories, literacy campaigns and civic responsibility education.', ar: 'نشرات توعية صحية، وحملات محو الأمية، وتعليم المسؤولية المدنية.' } },
    { title: { en: 'Grassroots Sports', ar: 'الرياضة الشعبية' }, text: { en: 'Neighborhood soccer leagues, open athletic days and youth athletic discovery.', ar: 'دوريات كرة قدم أحياء، وأيام رياضية مفتوحة، واكتشاف المواهب الشابة.' } }
  ],
  metrics: [
    { en: 'Initiatives launched', ar: 'مبادرات أُطلقت' },
    { en: 'Youth impacted', ar: 'شباب تأثروا' },
    { en: 'Workshops conducted', ar: 'ورش نُفذت' },
    { en: 'Local partners', ar: 'شركاء محليون' }
  ],
  tech: [
    { title: { en: 'Python (Learning & Applied Scripting)', ar: 'بايثون (تعلم وبرمجة تطبيقية)' }, text: { en: 'Data manipulation for athletic metrics, automation scripts and preliminary machine learning concepts.', ar: 'معالجة بيانات القياسات الرياضية، وسكربتات الأتمتة، ومفاهيم أولية في تعلم الآلة.' }, icon: '</>' },
    { title: { en: 'AI Models & Prompt Engineering', ar: 'نماذج الذكاء الاصطناعي وهندسة الأوامر' }, text: { en: 'Leveraging AI assistants for curriculum structuring, design generation and strategic documentation.', ar: 'توظيف مساعدي الذكاء الاصطناعي في هيكلة المناهج وتوليد التصاميم والتوثيق الاستراتيجي.' }, icon: 'AI' },
    { title: { en: 'Gemini API & Automation Workflows', ar: 'واجهة Gemini وسيناريوهات الأتمتة' }, text: { en: 'Integrating multimodal reasoning into sports telemetry and administrative workflow dispatching.', ar: 'دمج الاستدلال متعدد الوسائط في قياسات الأداء الرياضي وإدارة سير العمل الإداري.' }, icon: '⚙' },
    { title: { en: 'AI-Powered Content & Media Production', ar: 'إنتاج المحتوى والإعلام بالذكاء الاصطناعي' }, text: { en: 'Automated transcription, smart video cut-downs, dynamic subtitling and contextual graphic synthesis.', ar: 'تفريغ تلقائي، وتقطيع ذكي للفيديو، وترجمة نصية ديناميكية، وتصميم جرافيك سياقي.' }, icon: '▶' }
  ],
  specs: [
    { en: 'Frame extraction', ar: 'استخراج الإطارات', val: '30 / 60 fps telemetry' },
    { en: 'Pose estimation', ar: 'تقدير الوضعية', val: 'OpenPose / MediaPipe' },
    { en: 'Biometric vectoring', ar: 'متجهات القياس الحيوي', val: 'Angular velocity' }
  ],
  media: [
    { en: 'Graphic Design', ar: 'التصميم الجرافيكي', icon: 'GD' },
    { en: 'Social Media', ar: 'وسائل التواصل', icon: 'SM' },
    { en: 'Content Strategy', ar: 'استراتيجية المحتوى', icon: 'CS' },
    { en: 'Media Direction', ar: 'الإخراج الإعلامي', icon: 'MD' },
    { en: 'Visual Identity', ar: 'الهوية البصرية', icon: 'VI' },
    { en: 'Digital Marketing', ar: 'التسويق الرقمي', icon: 'DM' }
  ],
  works: [
    { cat: { en: 'Branding • Sports', ar: 'هوية • رياضة' }, title: { en: 'Championship Identity Kit', ar: 'حزمة هوية البطولة' } },
    { cat: { en: 'Media • Al-Nazla', ar: 'إعلام • النزلة' }, title: { en: 'Civic Awareness Feed Series', ar: 'سلسلة التوعية المدنية' } },
    { cat: { en: 'Video Production', ar: 'إنتاج فيديو' }, title: { en: 'Aurion Academy Launch Teaser', ar: 'إعلان إطلاق أكاديمية أوريون' } }
  ],
  skills: [
    { title: { en: 'Sports & Kinesiological Science', ar: 'علوم الرياضة وعلم الحركة' }, tags: [
      { en: 'Biomechanical Motion Analysis', ar: 'تحليل الحركة الميكانيكية' }, { en: 'Sports Psychology', ar: 'علم النفس الرياضي' },
      { en: 'Exercise Physiology', ar: 'فسيولوجيا التمرين' }, { en: 'Injury Prevention & Taping', ar: 'الوقاية من الإصابات والتيب' },
      { en: 'Tactical Game Analysis', ar: 'تحليل التكتيك' }, { en: 'Periodization Design', ar: 'تصميم الدورات التدريبية' }] },
    { title: { en: 'Leadership & Institutional Governance', ar: 'القيادة والحوكمة المؤسسية' }, tags: [
      { en: 'Team Coordination', ar: 'تنسيق الفرق' }, { en: 'Strategic Planning', ar: 'التخطيط الاستراتيجي' }, { en: 'Public Speaking', ar: 'الإلقاء والتحدث' },
      { en: 'Crisis Management', ar: 'إدارة الأزمات' }, { en: 'Conflict Resolution', ar: 'حل النزاعات' }, { en: 'Youth Mentorship', ar: 'توجيه الشباب' }] },
    { title: { en: 'Technology & Creative Tooling', ar: 'التقنية والأدوات الإبداعية' }, tags: [
      { en: 'AI Prompt Engineering', ar: 'هندسة الأوامر للذكاء الاصطناعي' }, { en: 'Python Basics', ar: 'أساسيات بايثون' },
      { en: 'Adobe Creative Suite', ar: 'Adobe Creative Suite' }, { en: 'Canva Pro', ar: 'Canva Pro' },
      { en: 'Video Post-Production', ar: 'ما بعد الإنتاج المرئي' }, { en: 'Workflow Automation', ar: 'أتمتة سير العمل' }] }
  ],
  languages: [
    { name: { en: 'Arabic', ar: 'العربية' }, level: { en: 'Native', ar: 'لغة أم' }, note: { en: 'First language / academic eloquence', ar: 'اللغة الأم / الفصاحة الأكاديمية' } },
    { name: { en: 'English', ar: 'الإنجليزية' }, level: { en: 'Working proficiency', ar: 'مستوى عملي' }, note: { en: 'Professional & academic inquiries', ar: 'للاستفسارات المهنية والأكاديمية' } }
  ],
  certs: [
    { title: { en: 'Personal Trainer', ar: 'مدرب شخصي' } },
    { title: { en: 'First Aid', ar: 'الإسعافات الأولية' } },
    { title: { en: 'Programming', ar: 'البرمجة' } },
    { title: { en: 'AI Integration', ar: 'تكامل الذكاء الاصطناعي' } },
    { title: { en: 'Graphic Design', ar: 'التصميم الجرافيكي' } },
    { title: { en: 'Soft Skills', ar: 'المهارات الشخصية' } }
  ],
  gallery: [
    { cat: 'certs', label: { en: 'Certificates', ar: 'الشهادات' } },
    { cat: 'part', label: { en: 'Participation', ar: 'المشاركات' } },
    { cat: 'events', label: { en: 'Events', ar: 'الفعاليات' } },
    { cat: 'photos', label: { en: 'Official Photos', ar: 'الصور الرسمية' } },
    { cat: 'designs', label: { en: 'Designs', ar: 'التصميمات' } },
    { cat: 'works', label: { en: 'Works & Projects', ar: 'الأعمال والمشروعات' } }
  ]
};

/* ---------- Helpers ---------- */
let lang = localStorage.getItem('lang') || 'en';
let theme = localStorage.getItem('theme') || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');

const t = (key) => (T[lang][key] ?? T.en[key] ?? key);
const L = (obj) => (typeof obj === 'string' ? obj : (obj[lang] ?? obj.en));
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];
const esc = (s) => String(s).replace(/[&<>"']/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));

/* ---------- Theme & language ---------- */
function setTheme(th) {
  theme = th;
  document.documentElement.dataset.theme = th;
  localStorage.setItem('theme', th);
}

function setLang(l) {
  lang = l;
  localStorage.setItem('lang', l);
  applyLang();
}

function applyLang() {
  const html = document.documentElement;
  html.lang = lang;
  html.dir = lang === 'ar' ? 'rtl' : 'ltr';
  $$('[data-i18n]').forEach((el) => { el.textContent = t(el.dataset.i18n); });
  $$('[data-i18n-ph]').forEach((el) => { el.placeholder = t(el.dataset.i18nPh); });
  $('#langToggle').textContent = lang === 'ar' ? 'English' : 'العربية';
  $('#themeToggle').setAttribute('aria-label', lang === 'ar' ? 'تبديل الوضع الداكن والفاتح' : 'Toggle dark and light mode');
  renderAll();
  observeReveal();
}

/* ---------- Renderers ---------- */
function renderInterests() {
  $('#interests').innerHTML = D.interests.map((i) => `<span class="chip">${esc(L(i))}</span>`).join('');
}

function renderValues() {
  $('#values').innerHTML = D.values.map((v) => `
    <div class="card value-card reveal visible">
      <div class="card-icon">${v.n}</div>
      <h3>${esc(L(v.title))}</h3>
      <p>${esc(L(v.text))}</p>
    </div>`).join('');
}

function renderEducation() {
  $('#education-list').innerHTML = D.education.map((e) => `
    <article class="tl-item reveal">
      <div class="card">
        <div class="tl-top">
          <span class="tag">${esc(L(e.tag))}</span>
          <span class="tl-period">${esc(L(e.period))}</span>
        </div>
        <h3>${esc(L(e.title))}</h3>
        <p class="tl-sub">${esc(L(e.sub))}</p>
        <p>${esc(L(e.text))}</p>
      </div>
    </article>`).join('');
}

function renderExperience() {
  $('#experience-list').innerHTML = D.experience.map((e) => `
    <article class="card reveal">
      <div class="tl-top">
        <div class="card-icon">${e.icon}</div>
        <span class="tag">${esc(L(e.tag))}</span>
      </div>
      <h3>${esc(L(e.title))}</h3>
      <p>${esc(L(e.text))}</p>
      <div class="card-meta"><span>${esc(L(e.meta[0]))}</span><b>${esc(L(e.meta[1]))}</b></div>
    </article>`).join('');
}

function renderLeadership() {
  $('#leadership-list').innerHTML = D.leadership.map((c) => `
    <article class="card reveal">
      <div class="card-icon">${c.icon}</div>
      <h3>${esc(L(c.title))}</h3>
      <p>${esc(L(c.text))}</p>
    </article>`).join('');
}

function renderSports() {
  $('#sports-list').innerHTML = D.sports.map((s) => `
    <article class="card reveal">
      <div class="card-icon">${s.tag ? '◎' : ''}</div>
      <h3>${esc(L(s.title))}</h3>
      <p>${esc(L(s.text))}</p>
      <div class="card-meta"><b>✓ ${esc(L(s.tag))}</b></div>
    </article>`).join('');
}

function renderProjects() {
  const statusClass = { progress: 'status-progress', active: 'status-active', done: 'status-done', concept: 'status-concept' };
  $('#projects-list').innerHTML = D.projects.map((p, i) => `
    <article class="panel project-card reveal">
      <div class="project-top">
        <span class="status ${statusClass[p.status]}">${esc(L(p.statusLabel))}</span>
        <span class="card-icon" style="margin:0;width:42px;height:42px;font-size:1rem">${p.icon}</span>
      </div>
      <h3>${esc(p.title)}</h3>
      <p>${esc(L(p.desc))}</p>
      <div class="project-role"><b>${esc(t('role'))}:</b> ${esc(L(p.role))}</div>
      <button class="btn btn-gold" data-project="${i}">${esc(t('view_details'))}</button>
    </article>`).join('');
}

function renderCommunity() {
  $('#community-list').innerHTML = D.community.map((c) => `
    <article class="card reveal">
      <h3>${esc(L(c.title))}</h3>
      <p>${esc(L(c.text))}</p>
    </article>`).join('');

  $('#metrics').innerHTML = D.metrics.map((m) => `
    <div class="metric">
      <div class="metric-num">00</div>
      <div class="metric-label">${esc(L(m))}</div>
    </div>`).join('');
}

function renderTech() {
  $('#tech-list').innerHTML = `<div class="tech-list">${D.tech.map((c) => `
    <div class="tech-item">
      <div class="card-icon">${c.icon}</div>
      <div>
        <h3>${esc(L(c.title))}</h3>
        <p>${esc(L(c.text))}</p>
      </div>
    </div>`).join('')}</div>`;

  $('#spec-list').innerHTML = D.specs.map((s) => `
    <li><span>${esc(L(s))}</span><span>${esc(s.val)}</span></li>`).join('');
}

function renderMedia() {
  $('#media-list').innerHTML = D.media.map((m) => `
    <div class="card reveal">
      <div class="card-icon">${m.icon}</div>
      <h3>${esc(L(m))}</h3>
    </div>`).join('');

}

function renderSkills() {
  const groups = D.skills.map((g) => `
    <div class="panel skill-group reveal">
      <h3>${esc(L(g.title))}</h3>
      <div class="chips">${g.tags.map((tg) => `<span class="chip">${esc(L(tg))}</span>`).join('')}</div>
    </div>`).join('');

  const langs = `
    <div class="panel skill-group reveal">
      <h3>${esc(lang === 'ar' ? 'اللغات' : 'Languages')}</h3>
      ${D.languages.map((l) => `
        <div class="lang-row">
          <strong>${esc(L(l.name))}</strong>
          <span class="level">${esc(L(l.level))}</span>
          <small>${esc(L(l.note))}</small>
        </div>`).join('')}
    </div>`;

  $('#skills-list').innerHTML = groups + langs;
}



function renderAll() {
  renderInterests();
  renderValues();
  renderEducation();
  renderExperience();
  renderLeadership();
  renderSports();
  renderProjects();
  renderCommunity();
  renderTech();
  renderMedia();
  renderSkills();
  $('#formStatus').textContent = '';
}

/* ---------- Modals ---------- */
function openModal(el) { el.classList.add('open'); el.setAttribute('aria-hidden', 'false'); document.body.style.overflow = 'hidden'; }
function closeModal(el) { el.classList.remove('open'); el.setAttribute('aria-hidden', 'true'); document.body.style.overflow = ''; }

function openProject(index) {
  const p = D.projects[index];
  const list = (arr) => `<ul>${arr.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>`;
  const stageList = `<ol>${L(p.stages).map((x) => `<li>${esc(x)}</li>`).join('')}</ol>`;
  $('#modalContent').innerHTML = `
    <span class="status ${({ progress: 'status-progress', active: 'status-active', done: 'status-done', concept: 'status-concept' })[p.status]}">${esc(L(p.statusLabel))}</span>
    <h3 style="margin-top:.8rem">${esc(p.title)}</h3>
    <p style="color:var(--muted)">${esc(L(p.desc))}</p>
    <div class="modal-block"><h4>${esc(t('role'))}</h4><p>${esc(L(p.role))}</p></div>
    <div class="modal-block"><h4>${esc(t('goals'))}</h4>${list(L(p.goals))}</div>
    <div class="modal-block"><h4>${esc(t('stages'))}</h4>${stageList}</div>
    <div class="modal-block"><h4>${esc(t('status'))}</h4><p>${esc(L(p.statusLabel))}</p></div>
    <div class="modal-block"><h4>${esc(t('results'))}</h4><p style="color:var(--muted)">${esc(t('results_placeholder'))}</p></div>
    <div class="modal-grid">
      <figure class="photo" data-lightbox data-caption-en="${esc(p.title)}" data-caption-ar="${esc(p.title)}" data-src="assets/images/project-${index + 1}.jpg"><span>${esc(t('image_placeholder'))}</span></figure>
      <figure class="photo" data-lightbox data-caption-en="${esc(p.title)}" data-caption-ar="${esc(p.title)}" data-src="assets/images/project-${index + 1}-b.jpg"><span>${esc(t('image_placeholder'))}</span></figure>
    </div>`;
  openModal($('#projectModal'));
}

function openLightbox(el) {
  const src = el.dataset.src;
  const caption = lang === 'ar' ? el.dataset.captionAr : el.dataset.captionEn;
  $('#lbMedia').innerHTML = `<img src="${esc(src)}" alt="${esc(caption)}" onerror="this.remove()"><span>${esc(t('image_placeholder'))}</span>`;
  $('#lbCaption').textContent = caption;
  openModal($('#lightbox'));
}

/* ---------- Reveal on scroll ---------- */
let revealObserver;
function observeReveal() {
  if (!revealObserver) {
    revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('visible');
          revealObserver.unobserve(e.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  }
  $$('.reveal:not(.visible)').forEach((el) => revealObserver.observe(el));
}

/* ---------- Contact form ---------- */
function handleForm(e) {
  e.preventDefault();
  const form = e.target;
  const status = $('#formStatus');
  const data = Object.fromEntries(new FormData(form).entries());
  const checks = [
    ['name', data.name.trim().length > 1, t('form_name_err')],
    ['email', /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim()), t('form_email_err')],
    ['subject', data.subject.trim().length > 2, t('form_subject_err')],
    ['message', data.message.trim().length > 5, t('form_message_err')]
  ];
  $$('input, textarea', form).forEach((f) => f.classList.remove('invalid'));
  const failed = checks.find(([field, ok]) => !ok);
  if (failed) {
    form.querySelector(`[name="${failed[0]}"]`).classList.add('invalid');
    status.textContent = failed[2];
    status.className = 'form-status error';
    return;
  }
  const body = `${data.message}\n\n— ${data.name} (${data.email})`;
  window.location.href = `mailto:abdulrhmanm221@gmail.com?subject=${encodeURIComponent(data.subject)}&body=${encodeURIComponent(body)}`;
  status.textContent = t('form_ok');
  status.className = 'form-status ok';
  form.reset();
}

/* ---------- Init ---------- */
document.addEventListener('DOMContentLoaded', () => {
  $('#year').textContent = new Date().getFullYear();
  setTheme(theme);

  // Theme
  $('#themeToggle').addEventListener('click', () => setTheme(theme === 'dark' ? 'light' : 'dark'));

  // Language
  $('#langToggle').addEventListener('click', () => setLang(lang === 'ar' ? 'en' : 'ar'));

  // Mobile menu
  const menuBtn = $('#menuBtn');
  const navLinks = $('#navLinks');
  menuBtn.addEventListener('click', () => {
    const open = navLinks.classList.toggle('open');
    menuBtn.classList.toggle('open', open);
    menuBtn.setAttribute('aria-expanded', open);
  });
  $$('#navLinks a').forEach((a) => a.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuBtn.classList.remove('open');
  }));

  // Scroll effects: navbar shadow, back-to-top, active link
  const navbar = $('#navbar');
  const toTop = $('#toTop');
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 10);
    toTop.classList.toggle('show', window.scrollY > 600);
  }, { passive: true });
  toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  const sectionIds = ['about', 'education', 'experience', 'leadership', 'sports', 'projects', 'community', 'tech', 'media', 'skills', 'contact'];
  const activeObserver = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) {
        $$('#navLinks a').forEach((a) => a.classList.toggle('active', a.getAttribute('href') === `#${en.target.id}`));
      }
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  sectionIds.forEach((id) => { const s = document.getElementById(id); if (s) activeObserver.observe(s); });

  // Delegated events: project modal, lightbox, gallery filters, modal close
  document.addEventListener('click', (e) => {
    const projectBtn = e.target.closest('[data-project]');
    if (projectBtn) { openProject(Number(projectBtn.dataset.project)); return; }

    const lb = e.target.closest('[data-lightbox]');
    if (lb) { openLightbox(lb); return; }


    if (e.target.matches('.modal')) { closeModal(e.target); return; }
    if (e.target.closest('[data-close]')) { closeModal(e.target.closest('.modal')); }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') $$('.modal.open').forEach(closeModal);
    if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('[data-lightbox]')) {
      e.preventDefault();
      openLightbox(e.target);
    }
  });

  $('#contactForm').addEventListener('submit', handleForm);

  applyLang();
});
