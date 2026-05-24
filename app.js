/* ==========================================================================
   Arab Fortress Trading Company - Premium SPA Engine (app.js)
   ========================================================================== */

// --- 1. MOCK PRODUCT DATABASE ---
const PRODUCTS_DB = [
  {
    id: "rad-es-01",
    nameAr: "رديتر تبريد لكزس ES350 (2012-2018)",
    nameEn: "Lexus ES350 Engine Cooling Radiator (2012-2018)",
    category: "Radiators",
    compatibility: ["ES"],
    price: 680,
    oem: "16400-31540",
    warranty: 2,
    imageType: "radiator",
    inStock: true,
    specAr: { "المادة": "ألومنيوم مقوى + بلاستيك فايبر", "الصناعة": "تايلاندي درجة أولى", "معدل التبريد": "عالي الكفاءة ومصمم للخليج" },
    specEn: { "Material": "Reinforced Aluminum + Fiber Plastic", "Origin": "Thailand - Premium Grade", "Cooling Rate": "High Efficiency - GCC spec" }
  },
  {
    id: "rad-lx-02",
    nameAr: "رديتر ألومنيوم لكزس LX570 (2008-2021) V8",
    nameEn: "Lexus LX570 Heavy Duty Radiator (2008-2021) V8",
    category: "Radiators",
    compatibility: ["LX"],
    price: 1450,
    oem: "16400-38220",
    warranty: 2,
    imageType: "radiator",
    inStock: true,
    specAr: { "المادة": "ألومنيوم بالكامل (ثنائي النواة)", "الصناعة": "ياباني معتمد", "التحمل": "مصمم للمناخ الصحراوي والشرق الأوسط" },
    specEn: { "Material": "Full Aluminum (Dual Core)", "Origin": "Certified Japanese Specs", "Durability": "Heavy Duty Desert Climate Grade" }
  },
  {
    id: "rad-ls-03",
    nameAr: "رديتر تبريد لكزس LS460 (2007-2016)",
    nameEn: "Lexus LS460 Engine Radiator (2007-2016)",
    category: "Radiators",
    compatibility: ["LS"],
    price: 920,
    oem: "16400-38150",
    warranty: 2,
    imageType: "radiator",
    inStock: true,
    specAr: { "المادة": "ألومنيوم + نحاس", "الصناعة": "تايلاندي ممتاز", "سعة التبريد": "فائقة للمحركات الضخمة" },
    specEn: { "Material": "Aluminum + Copper Fins", "Origin": "Premium Thailand", "Cooling Capacity": "Extended heavy V8 capacity" }
  },
  {
    id: "rad-rx-04",
    nameAr: "رديتر تبريد محرك لكزس RX350 (2016-2022)",
    nameEn: "Lexus RX350 Cooling Radiator (2016-2022)",
    category: "Radiators",
    compatibility: ["RX"],
    price: 780,
    oem: "16400-31890",
    warranty: 2,
    imageType: "radiator",
    inStock: true,
    specAr: { "المادة": "ألومنيوم هجين", "الصناعة": "كوري مطور", "التوافق": "متوافق مع فئات RX الهجينة والعادية" },
    specEn: { "Material": "Hybrid Aluminum", "Origin": "Advanced Korean Spec", "Compatibility": "Fits Hybrid & Standard RX models" }
  },
  {
    id: "con-es-05",
    nameAr: "كندنسر مكثف تكييف لكزس ES350 (2013-2018)",
    nameEn: "Lexus ES350 A/C Condenser (2013-2018)",
    category: "Condensers",
    compatibility: ["ES"],
    price: 490,
    oem: "88460-33130",
    warranty: 1,
    imageType: "condenser",
    inStock: true,
    specAr: { "النوع": "مكثف تبريد تكييف الهواء", "الصناعة": "ياباني معتمد", "سائل التبريد": "R134a متوافق بالكامل" },
    specEn: { "Type": "Air Conditioning Condenser", "Origin": "Certified Japanese OEM Specs", "Refrigerant": "R134a fully compatible" }
  },
  {
    id: "con-lx-06",
    nameAr: "مكثف تكييف عالي الأداء لكزس LX570 (2008-2021)",
    nameEn: "Lexus LX570 Premium A/C Condenser (2008-2021)",
    category: "Condensers",
    compatibility: ["LX"],
    price: 880,
    oem: "88460-60430",
    warranty: 1,
    imageType: "condenser",
    inStock: true,
    specAr: { "النوع": "مكثف ثنائي التبريد", "الصناعة": "ياباني درجة أولى", "درجة الكفاءة": "تبريد سريع في درجات الحرارة القصوى" },
    specEn: { "Type": "Dual Air-Cool Condenser", "Origin": "Premium Japanese Grade", "Efficiency": "Rapid Cabin Chill at 50°C+" }
  },
  {
    id: "bod-lx-07",
    nameAr: "مصد أمامي كامل لكزس LX570 بتصميم F-Sport (2016-2021)",
    nameEn: "Lexus LX570 Front Bumper Kit F-Sport style (2016-2021)",
    category: "Body Parts",
    compatibility: ["LX"],
    price: 2400,
    oem: "52119-60A70-K",
    warranty: 0,
    imageType: "bumper",
    inStock: true,
    specAr: { "المادة": "بولي بروبيلين عالي المرونة (PP)", "اللون": "أسود أساسي قابل للطلاء", "الملحقات": "شبك سفلي مع أغطية كشافات" },
    specEn: { "Material": "High-Flex Polypropylene (PP)", "Color": "Primer Black - Ready for Paint", "Includes": "Lower mesh grille + Fog covers" }
  },
  {
    id: "bod-is-08",
    nameAr: "طقم مصابيح أمامية ثلاثية LED لكزس IS300 (2017-2020)",
    nameEn: "Lexus IS300 Triple LED Headlights Assembly (2017-2020)",
    category: "Body Parts",
    compatibility: ["IS"],
    price: 3600,
    oem: "81145-53810-T",
    warranty: 1,
    imageType: "headlight",
    inStock: true,
    specAr: { "التقنية": "عدسات LED ثلاثية مدمجة", "ميزة إضافية": "إشارات تتابعية متحركة وديناميكية", "المقاومة": "مقاوم للغبار والرطوبة والخدش" },
    specEn: { "Technology": "Triple Beam LED Optics", "Special Feature": "Dynamic Sequential Turn Signals", "Resistance": "Anti-Dust, Anti-Fog & Scratch Hardened" }
  },
  {
    id: "bod-rx-09",
    nameAr: "شبك رياضي مغزلي فاخر لكزس RX350 (2020-2022)",
    nameEn: "Lexus RX350 Premium Spindle Grille Chrome (2020-2022)",
    category: "Body Parts",
    compatibility: ["RX"],
    price: 1100,
    oem: "53101-48920",
    warranty: 0,
    imageType: "grille",
    inStock: true,
    specAr: { "المادة": "بلاستيك ABS مقوى بالكروم اللامع", "التصميم": "رياضي مغزلي فاخر", "التوافق": "ملاءمة ممتازة بدون تعديل للصدام" },
    specEn: { "Material": "ABS Plastic + Premium Chrome Plated", "Design": "Sporty Luxury Spindle Wave", "Fitment": "Perfect direct snap-in fit" }
  },
  {
    id: "usd-es-10",
    nameAr: "ناقل حركة قير أوتوماتيكي مستعمل لكزس ES350 V6",
    nameEn: "Used Lexus ES350 Automatic Gearbox Transmission V6",
    category: "Used Parts",
    compatibility: ["ES"],
    price: 4500,
    oem: "30500-33310-U",
    warranty: 0.5,
    imageType: "gearbox",
    inStock: true,
    specAr: { "الحالة": "مستعمل نظيف جداً ومستورد من اليابان", "عدد السرعات": "6 سرعات تيبترونيك", "الضمان": "ضمان تشغيل وفحص شامل لمدة 6 أشهر" },
    specEn: { "Condition": "Premium Low-Mileage JDM Import", "Speeds": "6-Speed Automatic Tiptronic", "Warranty": "6 Months Startup & Performance Warranty" }
  },
  {
    id: "usd-ls-11",
    nameAr: "محرك لكزس LS460 V8 كامل مستعمل (2008-2012)",
    nameEn: "Used Lexus LS460 V8 Engine Block Assembly (2008-2012)",
    category: "Used Parts",
    compatibility: ["LS"],
    price: 12000,
    oem: "19000-38060-U",
    warranty: 0.5,
    imageType: "engine",
    inStock: true,
    specAr: { "السعة": "4.6 لتر V8 تنفس طبيعي", "الحالة": "مفحوص الضغط والسبائك وخالي من العيوب", "الضمان": "6 أشهر كاملة شاملة كراج القطع الشريك" },
    specEn: { "Displacement": "4.6L V8 Natural Aspirated", "Condition": "Fully Pressure & Cylinder Inspected", "Warranty": "6 Months covered by Karaj Al-Qitae" }
  },
  {
    id: "rad-gx-12",
    nameAr: "رديتر تبريد محرك لكزس GX460 (2010-2023)",
    nameEn: "Lexus GX460 Engine Cooling Radiator (2010-2023)",
    category: "Radiators",
    compatibility: ["GX"],
    price: 980,
    oem: "16400-38240",
    warranty: 2,
    imageType: "radiator",
    inStock: false,
    specAr: { "المادة": "ألومنيوم ممتاز + خزانات معززة", "الصناعة": "ياباني معتمد", "الطلب": "متوفر كطلب خاص خلال 3 أيام" },
    specEn: { "Material": "Premium Aluminum + Reinforced Tanks", "Origin": "Japanese Specs Certified", "Order Info": "Available as special order in 3 days" }
  }
];

// --- 2. BILINGUAL TRANSLATION DICTIONARY (I18N) ---
const I18N = {
  ar: {
    "top-hours": "السبت - الخميس: 8:00 صباحاً - 9:00 مساءً",
    "top-phone": "+966 50 343 5296",
    "top-loc": "الرياض، المملكة العربية السعودية",
    "nav-brand-title": "قلعة العرب",
    "nav-brand-subtitle": "لقطع الغيار",
    "link-home": "الرئيسية",
    "link-shop": "المتجر",
    "link-services": "الخدمات والتركيب",
    "link-about": "من نحن",
    "link-contact": "اتصل بنا",
    "headerSearchInput": "ابحث عن قطعة غيار لكزس...",
    "hero-title": "مصدرك الأول والموثوق<br>لـ <span>قطع غيار لكزس الفاخرة</span>",
    "hero-desc": "نوفر تشكيلة متكاملة من قطع الهيكل الخارجي الفاخرة، وأنظمة التبريد عالية الجودة والمصممة خصيصاً لسيارات لكزس في الرياض وكافة دول الخليج بضمان ذهبي ممتد.",
    "hero-cta-shop": "تصفح المتجر الآن",
    "hero-cta-inquire": "طلب تسعيرة",
    "trust1-title": "أعلى درجات الجودة والضمان",
    "trust1-desc": "ضمان ذهبي ممتد لمدة سنتين كاملتين على المبردات (الرديترات) وسنة كاملة على مكثفات التكييف.",
    "trust2-title": "تخصص واحترافية لكزس",
    "trust2-desc": "خبراء متخصصون في توفير كافة قطع غيار سيارات لكزس الفاخرة لجميع الموديلات والفئات بدقة متناهية.",
    "trust3-title": "شحن وتوصيل فائق السرعة",
    "trust3-desc": "توصيل محلي فوري ومضمون داخل الرياض وشحن سريع لجميع مدن المملكة ودول مجلس التعاون الخليجي.",
    "feat-cat-sub": "الأقسام الفاخرة",
    "feat-cat-title": "تصفح حسب تصنيف قطع الغيار",
    "cat1-title": "المبردات والرديترات",
    "cat1-desc": "مبردات تبريد محرك فائقة التحمل تدوم طويلاً بضمان حصري لمدة سنتين ضد عيوب الصناعة.",
    "cat-explore1": "استكشف المبردات",
    "cat2-title": "مكثفات تكييف الهواء",
    "cat2-desc": "مكثفات تبريد عالية الكفاءة متوافقة بالكامل مع نظام تكييف سيارات لكزس بضمان ذهبي لمدة سنة.",
    "cat-explore2": "استكشف المكثفات",
    "cat3-title": "قطع الهيكل الخارجي",
    "cat3-desc": "مجموعات مصدات، شبوك، مرايا، أغطية محركات ومصابيح لجميع موديلات وفئات لكزس الرياضية والفاخرة.",
    "cat-explore3": "استكشف قطع الهيكل",
    "cat4-title": "قطع الغيار المستعملة",
    "cat4-desc": "قطع غيار أصلية مستعملة مجددة ومفحوصة بدقة عالية من كراجات متخصصة بأسعار منافسة وجودة عالية.",
    "cat-explore4": "استكشف المستعمل",
    "reviews-sub": "آراء عملائنا",
    "reviews-title": "ماذا يقولون عن قلعة العرب؟",
    "shop-sub": "معرض المنتجات",
    "shop-title": "كتالوج قطع الغيار المميزة",
    "filter-type-title": "تصنيف القطع",
    "shop-warranty-title": "الضمان الذهبي المعتمد",
    "shop-warranty-desc": "جميع المبردات (الرديترات) والملحقات مكفولة بالكامل لمدة سنتين، ومكثفات التكييف مكفولة لمدة سنة كاملة ضد عيوب الصناعة مع خدمة الاستبدال الفوري.",
    "results-count-label": "منتجات مطابقة",
    "sort-label": "ترتيب حسب:",
    "opt-popular": "الأكثر شعبية",
    "opt-price-asc": "السعر: من الأقل للأعلى",
    "opt-price-desc": "السعر: من الأعلى للأقل",
    "services-page-sub": "خدماتنا الاحترافية",
    "services-page-title": "التركيب الاحترافي والصيانة الشاملة",
    "services-intro-text": "نحن في شركة قلعة العرب التجارية لا نكتفي ببيع قطع الغيار الفاخرة فحسب، بل نؤمن بأن اكتمال التجربة يكمن في دقة التركيب واحترافية الصيانة. لذلك نوفر لعملائنا في الرياض حلولاً متكاملة للتركيب الفني المعتمد.",
    "serv-badge-1": "تركيب فوري",
    "serv1-title": "خدمة تركيب المبردات والرديترات",
    "serv1-desc": "نقوم بتركيب الرديترات والمكثفات لسيارات لكزس في الرياض بوجود طاقم من المهندسين ذوي الكفاءة العالية لضمان جودة الأداء وضبط التبريد بأحدث الأجهزة.",
    "serv1-spec1": "اختبار الضغط وتهريب السوائل",
    "serv1-spec2": "استبدال السائل بسائل تبريد تويوتا الأصلي",
    "serv1-spec3": "ضمان سنتين كاملتين يشمل أجور التركيب",
    "serv-btn-book": "احجز موعد تركيب الآن",
    "serv-badge-2": "كراج شريك متميز",
    "serv2-title": "الصيانة المعتمدة عبر \"كراج القطع\"",
    "serv2-desc": "يسعدنا التعاون الوثيق مع كراج الصيانة الرائد بالرياض \"كراج القطع\" (Karaj Al-Qitae)، لتقديم خدمات الفحص الفني الشامل والتركيبات لقطع الهيكل والكهرباء والقطع المستعملة لسيارتك اللكزس.",
    "serv2-spec1": "فحص كمبيوتر لكزس الشامل مجاناً مع التركيب",
    "serv2-spec2": "صيانة محركات وأنظمة تعليق مدمجة",
    "serv2-spec3": "فريق فني متخصص بالقطع الصعبة والنادرة",
    "serv-btn-wa": "تواصل مع فني الصيانة واتساب",
    "about-page-sub": "قصتنا وقيمنا",
    "about-page-title": "شركة قلعة العرب التجارية",
    "about-story-title": "عقد من الريادة والتميز بقطع الغيار بالرياض",
    "about-story-desc1": "تأسست شركة قلعة العرب التجارية في قلب العاصمة الرياض بالمملكة العربية السعودية، لتضع بصمة رائدة وجديدة كلياً في قطاع توفير قطع غيار السيارات. وعلى مر السنين، تخصصنا وبرعنا في تلبية متطلبات مالكي سيارات لكزس الفاخرة، بالإضافة إلى أنظمة التبريد عالي الأداء للمحركات وتكييف المركبات.",
    "about-story-desc2": "نلتزم بتقديم أعلى مستويات الجودة من خلال شراكاتنا الحصرية مع مصانع عالمية مصنفة تقدم قطع غيار بمواصفات مطابقة أو تفوق معايير المصنع الأصلي (OEM)، كل ذلك بدعم كامل من أنظمتنا الذهبية للضمان وخدمات الدعم الفني المتخصص.",
    "about-mission-title": "رسالتنا",
    "about-mission-desc": "توفير قطع غيار مطابقة لأعلى المعايير العالمية بأسعار عادلة تمنح مالك السيارة الثقة والأمان المطلق على الطريق.",
    "about-vision-title": "رؤيتنا",
    "about-vision-desc": "أن نكون المرجع الأول والأكثر وثوقاً لقطع الغيار الفاخرة وأنظمة التبريد على مستوى المملكة ودول مجلس التعاون الخليجي.",
    "contact-page-sub": "تواصل معنا",
    "contact-page-title": "مستعدون لخدمتكم وتلبية طلباتكم",
    "cinfo-loc-title": "موقعنا بالرياض",
    "cinfo-loc-desc": "صناعية الموسى، طريق الرياض، المملكة العربية السعودية",
    "cinfo-phone-title": "رقم التواصل المباشر",
    "cinfo-mail-title": "البريد الإلكتروني",
    "mdist1": "حي الموسى",
    "mdist2": "طريق الرياض الرئيسي",
    "mapPinBox": "شركة قلعة العرب التجارية",
    "cform-title": "إرسال استفسار سريع",
    "cform-lbl-name": "الاسم الكريم",
    "cform-lbl-phone": "رقم الجوال (مع رمز الدولة)",
    "cform-lbl-model": "موديل سيارة لكزس وسنة الصنع",
    "cform-lbl-part": "نوع قطعة الغيار المطلوبة",
    "cform-opt-rad": "رديتر (مبرد محرك) - ضمان سنتين",
    "cform-opt-con": "مكثف تكييف (كندنسر) - ضمان سنة",
    "cform-opt-body": "قطع هيكل خارجي (مصد، مصابيح، إلخ)",
    "cform-opt-used": "قطع غيار أصلية مستعملة",
    "cform-opt-other": "أخرى / استفسار عام",
    "cform-lbl-msg": "تفاصيل الطلب أو الاستفسار",
    "cform-btn-submit": "إرسال استفسار عبر واتساب المبيعات",
    "drawer-cart-title": "سلة التسوق الخاصة بك",
    "drawer-cart-subtotal": "إجمالي سلة التسوق:",
    "drawer-btn-checkout": "الانتقال لإكمال الطلب",
    "checkout-modal-title": "إتمام الشراء (طلب تجريبي)",
    "lbl-ship-name": "الاسم الثلاثي بالكامل",
    "lbl-ship-phone": "رقم الجوال لتأكيد الشحن",
    "lbl-ship-city": "المدينة",
    "lbl-ship-dist": "الحي / تفاصيل العنوان",
    "city-opt-riy": "الرياض (صناعية الموسى / شحن محلي)",
    "city-opt-jed": "جدة (شحن سريع)",
    "city-opt-dam": "الدمام (شحن سريع)",
    "city-opt-mec": "مكة المكرمة (شحن سريع)",
    "city-opt-med": "المدينة المنورة (شحن سريع)",
    "chk-sum-title": "ملخص المنتجات",
    "chk-sum-delivery": "تكلفة الشحن:",
    "chk-sum-tot": "الإجمالي الكلي:",
    "btn-to-pay": "الذهاب لطريقة الدفع",
    "chk-pay-title": "اختر طريقة الدفع المناسبة",
    "chk-pay-desc": "هذه عملية محاكاة تجريبية بالكامل لعرض تجربة الشراء ولا يتم خصم أي مبالغ حقيقية.",
    "pay-opt-cod": "الدفع نقداً عند الاستلام",
    "pay-opt-mada": "بطاقة مدى / فيزا (عرض تجريبي)",
    "lbl-cnum": "رقم البطاقة",
    "lbl-cexp": "تاريخ الانتهاء",
    "lbl-ccvv": "الرمز السري (CVV)",
    "chk-sum-title2": "تفاصيل الطلب النهائي",
    "chk-sub-sum": "المجموع الفرعي:",
    "chk-del-sum": "الشحن:",
    "chk-tot-sum": "المجموع النهائي:",
    "btn-back-ship": "الرجوع للعنوان",
    "btn-confirm-order": "تأكيد الطلب التجريبي",
    "receipt-success-title": "تم تسجيل طلبك التجريبي بنجاح!",
    "receipt-success-desc": "شكراً لثقتكم بقلعة العرب التجارية. ستصلكم رسالة فورية للتنسيق عبر واتساب.",
    "btn-print": "طباعة الفاتورة",
    "btn-finish": "العودة للموقع",
    "foot-about-title": "قلعة العرب التجارية",
    "foot-about-desc": "الرواد والمتخصصون في توفير وتوريد قطع غيار لكزس المتميزة وأنظمة تبريد محركات السيارات عالية الكفاءة (الرديترات ومكثفات التكيف) في الرياض والمملكة العربية السعودية.",
    "foot-links-title": "روابط سريعة",
    "foot-sup-title": "الدعم والمبيعات",
    "foot-sup-h": "الرياض - صناعية الموسى",
    "foot-sup-ph": "هاتف:",
    "foot-sup-clock": "مفتوح: السبت - الخميس",
    "foot-promise-title": "وعد الجودة والمصداقية",
    "foot-prom-b": "ضماننا الذهبي المكتوب",
    "foot-prom-d": "نضمن لكم الرديترات والمبردات لمدة سنتين كاملتين، ومكثفات التكييف (الكندنسرات) لمدة سنة كاملة. الاستبدال فوري وحقيقي لثقتكم الغالية.",
    "foot-copyright": "جميع الحقوق محفوظة © 2026 شركة قلعة العرب التجارية. تصميم وتنفيذ وتجهيز بالكامل للرفع على Vercel وGitHub.",
    
    // JS Dynamic Strings
    "add-to-cart": "إضافة للسلة",
    "inquire-now": "استفسار مباشر",
    "warranty-years": "ضمان سنتين",
    "warranty-year": "ضمان سنة",
    "warranty-none": "جودة معتمدة",
    "in-stock": "متوفر في المخزن",
    "out-of-stock": "طلب خاص",
    "oem-label": "رقم القطعة OEM",
    "compatibility-label": "الموديلات المتوافقة",
    "all-vehicles": "كل موديلات لكزس",
    "all-parts": "كل أنواع القطع",
    "sar": "ر.س",
    "cart-empty": "سلة التسوق فارغة حالياً",
    "details-btn": "التفاصيل والمواصفات",
    "filter-radiators": "رديترات ومبردات",
    "filter-condensers": "مكثفات تكييف",
    "filter-body": "قطع الهيكل الخارجي",
    "filter-used": "قطع غيار مستعملة",
    "shipping-free": "شحن مجاني",
    "shipping-cost": "35 ر.س",
    "order-id": "رقم الطلب",
    "date-label": "التاريخ",
    "payment-label": "طريقة الدفع",
    "client-label": "العميل",
    "address-label": "العنوان",
    "qty-label": "الكمية",
    "item-label": "القطعة",
    "invoice-title": "فاتورة طلب تجريبية"
  },
  en: {
    "top-hours": "Sat - Thu: 8:00 AM - 9:00 PM",
    "top-phone": "+966 50 343 5296",
    "top-loc": "Riyadh, Saudi Arabia",
    "nav-brand-title": "Arab Fortress",
    "nav-brand-subtitle": "Spare Parts",
    "link-home": "Home",
    "link-shop": "Shop Catalog",
    "link-services": "Fitting & Services",
    "link-about": "About Us",
    "link-contact": "Contact Us",
    "headerSearchInput": "Search Lexus parts...",
    "hero-title": "Your Trusted Source for<br><span>Premium Lexus Spare Parts</span>",
    "hero-desc": "We provide a comprehensive range of premium body parts and high-performance cooling systems (radiators and condensers) specifically tailored for Lexus models in Riyadh and the Gulf region.",
    "hero-cta-shop": "Browse Shop Catalog",
    "hero-cta-inquire": "Get Quote",
    "trust1-title": "Premium Extended Warranty",
    "trust1-desc": "Golden warranty protection of 2 full years on radiators and 1 full year on A/C condensers.",
    "trust2-title": "Lexus Specialization",
    "trust2-desc": "Dedicated automotive specialists ensuring accurate parts sourcing for all Lexus models & generations.",
    "trust3-title": "Super Fast Logistics",
    "trust3-desc": "Instant localized shipping in Riyadh, with rapid express transit across KSA and GCC regions.",
    "feat-cat-sub": "Premium Categories",
    "feat-cat-title": "Browse Automotive Parts by Category",
    "cat1-title": "Engine Radiators",
    "cat1-desc": "Heavy-duty dual core radiators optimized for peak engine performance with 2-year warranty.",
    "cat-explore1": "Explore Radiators",
    "cat2-title": "A/C Condensers",
    "cat2-desc": "Highly efficient multi-flow condensers custom built for Lexus climate setups with 1-year warranty.",
    "cat-explore2": "Explore Condensers",
    "cat3-title": "Premium Body Parts",
    "cat3-desc": "Bumper packages, spindle grilles, headlights, hoods and mirrors for luxury Lexus trims.",
    "cat-explore3": "Explore Body Parts",
    "cat4-title": "Inspected Used Parts",
    "cat4-desc": "Pre-owned genuine parts, completely tested, cleaned and JDM imported with operational warranties.",
    "cat-explore4": "Explore Used Parts",
    "reviews-sub": "Our Reviews",
    "reviews-title": "What Clients Say About Arab Fortress",
    "shop-sub": "Product Showcase",
    "shop-title": "Automotive Spare Parts Catalog",
    "filter-type-title": "Sizing Filters",
    "shop-warranty-title": "Gold Certified Warranties",
    "shop-warranty-desc": "Engine cooling radiators are fully covered for 2 years. A/C condensers are covered for 1 year with instant swap guarantees.",
    "results-count-label": "matching items",
    "sort-label": "Sort By:",
    "opt-popular": "Most Popular",
    "opt-price-asc": "Price: Low to High",
    "opt-price-desc": "Price: High to Low",
    "services-page-sub": "Expert Fitting",
    "services-page-title": "Professional Fitting & Global Diagnostics",
    "services-intro-text": "We don't just sell high-grade parts; we ensure they are fitted to perfection. In Riyadh, we partner with skilled engineers using state-of-the-art facilities to deliver flawless installations.",
    "serv-badge-1": "Instant Fitting",
    "serv1-title": "Lexus Radiator Fitment Services",
    "serv1-desc": "Comprehensive radiator swaps and coolant flushing by master mechanics to ensure absolute thermal thresholds.",
    "serv1-spec1": "Pressure leaks and system block test",
    "serv1-spec2": "Replaced only with Toyota Genuine Long-Life Coolant",
    "serv1-spec3": "Full 2-year warranty covers all structural fitting labor",
    "serv-btn-book": "Book Fitment Now",
    "serv-badge-2": "Elite Workshop Partner",
    "serv2-title": "Certified Care via \"Karaj Al-Qitae\"",
    "serv2-desc": "We cooperate directly with Riyadh's premium Lexus garage \"Karaj Al-Qitae\" to support comprehensive mechanical, frame, electrical and body fittings.",
    "serv2-spec1": "Complimentary vehicle computer diagnosis upon install",
    "serv2-spec2": "V8 engine tuning and complex chassis works",
    "serv2-spec3": "High-end technicians specializing in rare parts",
    "serv-btn-wa": "Chat with Workshop Tech",
    "about-page-sub": "Our Heritage",
    "about-page-title": "Arab Fortress Trading Company",
    "about-story-title": "Decades of Trust Sourcing Luxury Parts in Riyadh",
    "about-story-desc1": "Established in the heart of Riyadh, Saudi Arabia, Arab Fortress Trading has paved a prominent path in the automotive aftermarket sector, specializing in Lexus vehicles, V8 mechanical assemblies and luxury cooling grids.",
    "about-story-desc2": "We stand by our clients through heavy quality control, supplying parts that meet or exceed OEM specs, combined with written warranties and instant sales assistance.",
    "about-mission-title": "Our Mission",
    "about-mission-desc": "To deliver certified premium-grade automotive components that restore safety, performance and trust at fair prices.",
    "about-vision-title": "Our Vision",
    "about-vision-desc": "To be the ultimate leading automotive supplier for Lexus and heavy cooling systems in the Kingdom and GCC.",
    "contact-page-sub": "Contact Us",
    "contact-page-title": "Get Connected With Sourcing Experts",
    "cinfo-loc-title": "Riyadh Head Office",
    "cinfo-loc-desc": "Al-Mousa Industrial Area, Riyadh Highway, Saudi Arabia",
    "cinfo-phone-title": "Hotline Sales Line",
    "cinfo-mail-title": "Email Support",
    "mdist1": "Al-Mousa District",
    "mdist2": "Riyadh Highway",
    "mapPinBox": "Arab Fortress Trading Co.",
    "cform-title": "Submit Quick Inquiry",
    "cform-lbl-name": "Your Name",
    "cform-lbl-phone": "Mobile Number (With Country Code)",
    "cform-lbl-model": "Lexus Model & Build Year",
    "cform-lbl-part": "Spare Part Category Required",
    "cform-opt-rad": "Engine Radiator - 2 Years Warranty",
    "cform-opt-con": "A/C Condenser - 1 Year Warranty",
    "cform-opt-body": "Exterior Body Parts (Bumpers, Lamps, etc)",
    "cform-opt-used": "Inspected Pre-Owned Component",
    "cform-opt-other": "Other / Custom Inquiry",
    "cform-lbl-msg": "Your Message details",
    "cform-btn-submit": "Send Message via WhatsApp Sales",
    "drawer-cart-title": "Your Shopping Cart",
    "drawer-cart-subtotal": "Subtotal Sum:",
    "drawer-btn-checkout": "Proceed to Checkout",
    "checkout-modal-title": "Checkout Flow (Demo)",
    "lbl-ship-name": "Full Three-Word Name",
    "lbl-ship-phone": "Mobile Contact for Delivery",
    "lbl-ship-city": "Delivery City",
    "lbl-ship-dist": "District / Street Address Details",
    "city-opt-riy": "Riyadh (Al-Mousa / Local Pick-Up)",
    "city-opt-jed": "Jeddah (Express Cargo)",
    "city-opt-dam": "Dammam (Express Cargo)",
    "city-opt-mec": "Mecca (Express Cargo)",
    "city-opt-med": "Medina (Express Cargo)",
    "chk-sum-title": "Items Summary",
    "chk-sum-delivery": "Shipping Cost:",
    "chk-sum-tot": "Total Invoice Sum:",
    "btn-to-pay": "Select Payment Method",
    "chk-pay-title": "Select Billing Preference",
    "chk-pay-desc": "This is a full simulated transaction. No credit details will be charged or verified.",
    "pay-opt-cod": "Cash / Card on Delivery",
    "pay-opt-mada": "Mada Card / Credit (Simulation)",
    "lbl-cnum": "Card Number",
    "lbl-cexp": "Expiry Date",
    "lbl-ccvv": "Secure CVV Code",
    "chk-sum-title2": "Final Summary",
    "chk-sub-sum": "Subtotal Amount:",
    "chk-del-sum": "Shipping Fees:",
    "chk-tot-sum": "Grand Total:",
    "btn-back-ship": "Back to Sizing Details",
    "btn-confirm-order": "Confirm Simulated Order",
    "receipt-success-title": "Your Order Registered Successfully!",
    "receipt-success-desc": "Thank you for choosing Arab Fortress. We are now processing your details.",
    "btn-print": "Print Invoice",
    "btn-finish": "Return to Storefront",
    "foot-about-title": "Arab Fortress Trading",
    "foot-about-desc": "Pioneering supplier of first-class Lexus components, cooling systems, and tested pre-owned assemblies across KSA.",
    "foot-links-title": "Quick Navigation",
    "foot-sup-title": "Support & Sales Desk",
    "foot-sup-h": "Riyadh - Al-Mousa Center",
    "foot-sup-ph": "Hotline:",
    "foot-sup-clock": "Open: Sat - Thu",
    "foot-promise-title": "Quality Sourcing Promise",
    "foot-prom-b": "Golden Sourced Warranties",
    "foot-prom-d": "Written 2 years on radiators, 1 year on condensers. We believe in instant replacement and absolute transparency.",
    "foot-copyright": "All Rights Reserved © 2026 Arab Fortress Trading Company. Fully prepared for Git & Vercel deployment.",
    
    // JS Dynamic Strings
    "add-to-cart": "Add to Cart",
    "inquire-now": "Direct Inquiry",
    "warranty-years": "2-Year Warranty",
    "warranty-year": "1-Year Warranty",
    "warranty-none": "OEM Premium",
    "in-stock": "In Stock",
    "out-of-stock": "Special Order",
    "oem-label": "OEM Part No",
    "compatibility-label": "Compatibility Models",
    "all-vehicles": "All Lexus Models",
    "all-parts": "All Category Parts",
    "sar": "SAR",
    "cart-empty": "Your cart is currently empty",
    "details-btn": "Details & Specs",
    "filter-radiators": "Engine Radiators",
    "filter-condensers": "A/C Condensers",
    "filter-body": "Exterior Body",
    "filter-used": "Inspected Pre-Owned",
    "shipping-free": "Free Shipping",
    "shipping-cost": "35 SAR",
    "order-id": "Order Ref",
    "date-label": "Date",
    "payment-label": "Payment Mode",
    "client-label": "Client",
    "address-label": "Destination",
    "qty-label": "Qty",
    "item-label": "Item",
    "invoice-title": "Simulated Purchase Invoice"
  }
};

// --- 3. TESTIMONIAL DATA MOCK ---
const TESTIMONIALS = [
  {
    nameAr: "خالد الحربي (الرياض)",
    nameEn: "Khaled Al-Harbi (Riyadh)",
    commentAr: "اشتريت رديتر لكزس LX570 قبل سنة والسيارة ثلج وحرارتها ممتازة جداً في عز الصيف بصناعية الموسى. تعامل محترم وضمان مكتوب سنتين.",
    commentEn: "Bought a radiator for my Lexus LX570 a year ago. Mechanical temp holds incredibly low in 47°C heat. Very professional written 2-year warranty."
  },
  {
    nameAr: "م. فهد العتيبي - كراج الفخامة",
    nameEn: "Eng. Fahad Al-Otaibi - Luxury Care Garage",
    commentAr: "نتعامل مع قلعة العرب لتوفير قطع الهيكل الخارجي للكزس ومكثفات التبريد. دقة عالية بالقطع وتوفير مطابق لأرقام OEM وسرعة شحن.",
    commentEn: "We source our Lexus bumper kits and condenser grids directly from Arab Fortress. Absolute accuracy in OEM matches and ultra-fast regional delivery."
  },
  {
    nameAr: "ياسر الحربي (جدة)",
    nameEn: "Yasser Al-Harbi (Jeddah)",
    commentAr: "طلبت رديتر لكزس ES350 وجلس يومين فقط ووصل لجدة. التغليف فخم والتوافق رائع. الرديتر ثقيل ومطابق للأصلي تماماً.",
    commentEn: "Ordered a radiator for Lexus ES350. Transited in just 2 days to Jeddah. Highly secured packaging and exact structural alignment."
  }
];

// --- 4. VECTOR SVG RENDER MAP ---
const SVG_TEMPLATES = {
  radiator: `<svg viewBox="0 0 100 100" fill="none" class="product-img-svg" xmlns="http://www.w3.org/2000/svg">
    <rect x="15" y="25" width="70" height="50" rx="3" fill="#334155" stroke="#94a3b8" stroke-width="2"/>
    <path d="M20 30 H80 V70 H20 Z" fill="#1e293b"/>
    <!-- Radiator Fins mesh -->
    <line x1="25" y1="35" x2="25" y2="65" stroke="#475569" stroke-width="1.5"/>
    <line x1="30" y1="35" x2="30" y2="65" stroke="#475569" stroke-width="1.5"/>
    <line x1="35" y1="35" x2="35" y2="65" stroke="#475569" stroke-width="1.5"/>
    <line x1="40" y1="35" x2="40" y2="65" stroke="#475569" stroke-width="1.5"/>
    <line x1="45" y1="35" x2="45" y2="65" stroke="#475569" stroke-width="1.5"/>
    <line x1="50" y1="35" x2="50" y2="65" stroke="#475569" stroke-width="1.5"/>
    <line x1="55" y1="35" x2="55" y2="65" stroke="#475569" stroke-width="1.5"/>
    <line x1="60" y1="35" x2="60" y2="65" stroke="#475569" stroke-width="1.5"/>
    <line x1="65" y1="35" x2="65" y2="65" stroke="#475569" stroke-width="1.5"/>
    <line x1="70" y1="35" x2="70" y2="65" stroke="#475569" stroke-width="1.5"/>
    <line x1="75" y1="35" x2="75" y2="65" stroke="#475569" stroke-width="1.5"/>
    <!-- Inlet Outlet valves -->
    <rect x="10" y="32" width="6" height="8" rx="1" fill="#fbbf24"/>
    <rect x="84" y="58" width="6" height="8" rx="1" fill="#fbbf24"/>
    <!-- Top Cap -->
    <rect x="46" y="20" width="8" height="6" fill="#fbbf24"/>
  </svg>`,
  condenser: `<svg viewBox="0 0 100 100" fill="none" class="product-img-svg" xmlns="http://www.w3.org/2000/svg">
    <rect x="18" y="20" width="64" height="60" fill="#475569" stroke="#94a3b8" stroke-width="1.5"/>
    <!-- Serpentines lines -->
    <path d="M22 26 H78 V32 H22 V38 H78 V44 H22 V50 H78 V56 H22 V62 H78 V68 H22 V74 H78" stroke="#1e293b" stroke-width="2.5" stroke-linecap="round"/>
    <!-- Aluminum mounting side rails -->
    <rect x="14" y="16" width="4" height="68" rx="1" fill="#64748b"/>
    <rect x="82" y="16" width="4" height="68" rx="1" fill="#64748b"/>
    <!-- A/C pipes connections -->
    <circle cx="84" cy="24" r="3" fill="#fbbf24"/>
    <circle cx="84" cy="76" r="3" fill="#fbbf24"/>
  </svg>`,
  bumper: `<svg viewBox="0 0 120 100" fill="none" class="product-img-svg" xmlns="http://www.w3.org/2000/svg">
    <path d="M10 40 L30 36 C50 32 70 32 90 36 L110 40 L115 55 L108 55 L98 48 C78 46 42 46 22 48 L12 55 L5 55 Z" fill="#1e293b" stroke="#fbbf24" stroke-width="2"/>
    <!-- Spindle style chrome mesh lines -->
    <path d="M38 48 L46 72 H74 L82 48" fill="#0f172a" stroke="#94a3b8" stroke-width="1.5"/>
    <line x1="46" y1="54" x2="74" y2="54" stroke="#475569"/>
    <line x1="48" y1="60" x2="72" y2="60" stroke="#475569"/>
    <line x1="50" y1="66" x2="70" y2="66" stroke="#475569"/>
  </svg>`,
  headlight: `<svg viewBox="0 0 100 100" fill="none" class="product-img-svg" xmlns="http://www.w3.org/2000/svg">
    <path d="M10 50 C20 40 50 35 85 45 C90 47 92 52 88 56 C70 70 30 75 10 50 Z" fill="#0f172a" stroke="#94a3b8" stroke-width="2"/>
    <!-- Triple Beams -->
    <circle cx="28" cy="53" r="5" fill="#38bdf8" stroke="#fbbf24" stroke-width="1.5"/>
    <circle cx="48" cy="54" r="5" fill="#38bdf8" stroke="#fbbf24" stroke-width="1.5"/>
    <circle cx="68" cy="55" r="5" fill="#38bdf8" stroke="#fbbf24" stroke-width="1.5"/>
    <!-- L-shaped Nike Lexus day light indicator -->
    <path d="M22 62 L48 64 L78 58" stroke="#ffffff" stroke-width="3" stroke-linecap="round"/>
  </svg>`,
  grille: `<svg viewBox="0 0 100 100" fill="none" class="product-img-svg" xmlns="http://www.w3.org/2000/svg">
    <path d="M15 20 H85 L75 80 H25 Z" fill="#0f172a" stroke="#fbbf24" stroke-width="2.5"/>
    <!-- Spindle waves structure -->
    <path d="M20 25 L50 50 L80 25 M22 35 L50 50 L78 35 M24 45 L50 50 L76 45 M26 55 L50 70 L74 55 M28 65 L50 70 L72 65" stroke="#475569" stroke-width="1.5"/>
  </svg>`,
  gearbox: `<svg viewBox="0 0 100 100" fill="none" class="product-img-svg" xmlns="http://www.w3.org/2000/svg">
    <rect x="25" y="30" width="35" height="40" rx="4" fill="#334155" stroke="#94a3b8" stroke-width="2"/>
    <rect x="60" y="38" width="22" height="24" rx="2" fill="#475569" stroke="#94a3b8" stroke-width="1.5"/>
    <!-- Bell housing -->
    <path d="M15 20 C15 20 22 28 22 35 V65 C22 72 15 80 15 80 Z" fill="#64748b" stroke="#94a3b8" stroke-width="2"/>
    <!-- Torque converter axis -->
    <line x1="8" y1="50" x2="25" y2="50" stroke="#fbbf24" stroke-width="4"/>
  </svg>`,
  engine: `<svg viewBox="0 0 100 100" fill="none" class="product-img-svg" xmlns="http://www.w3.org/2000/svg">
    <rect x="20" y="35" width="60" height="45" rx="5" fill="#334155" stroke="#94a3b8" stroke-width="2.5"/>
    <!-- V8 Valve covers -->
    <rect x="18" y="24" width="26" height="12" rx="2" fill="#475569" stroke="#fbbf24" stroke-width="1.5" transform="rotate(-15 18 24)"/>
    <rect x="56" y="18" width="26" height="12" rx="2" fill="#475569" stroke="#fbbf24" stroke-width="1.5" transform="rotate(15 56 18)"/>
    <!-- Pulley -->
    <circle cx="50" cy="58" r="10" fill="#1e293b" stroke="#e2e8f0" stroke-width="2"/>
    <circle cx="50" cy="58" r="4" fill="#fbbf24"/>
  </svg>`
};

// --- 5. APPLICATION STATE ENGINE ---
class SPAEngine {
  constructor() {
    this.currentLang = "ar";
    this.currentView = "home";
    this.cart = [];
    
    // Default search/sort/filter state
    this.filters = {
      vehicle: "all",
      partType: "all",
      search: ""
    };
    this.sortBy = "default";
    
    // Checkout states
    this.checkoutStep = 1;
    this.paymentMethod = "cod";
  }

  // --- Dynamic Starter Core ---
  init() {
    // 1. Load active hash routes
    this.loadRouteFromHash();
    window.addEventListener("hashchange", () => this.loadRouteFromHash());

    // 2. Render UI pages
    this.translatePage();
    this.renderTestimonials();
    this.renderVehiclePills();
    this.renderPartTypeFilters();
    this.renderCatalog();
    this.renderCart();

    // 3. Scroll effects
    window.addEventListener("scroll", () => {
      const header = document.getElementById("mainHeader");
      if (window.scrollY > 50) {
        header.classList.add("scrolled");
      } else {
        header.classList.remove("scrolled");
      }
    });

    // 4. Fire Lucide icons loader
    lucide.createIcons();
  }

  // --- Localization toggler (ar <-> en) ---
  toggleLanguage() {
    this.currentLang = this.currentLang === "ar" ? "en" : "ar";
    
    // Set HTML Dir and Lang attributes
    const htmlTag = document.documentElement;
    htmlTag.setAttribute("lang", this.currentLang);
    htmlTag.setAttribute("dir", this.currentLang === "ar" ? "rtl" : "ltr");

    // Toggle button layout text
    const langBtn = document.getElementById("langToggleBtn");
    langBtn.querySelector("span").innerText = this.currentLang === "ar" ? "English" : "العربية";

    // Re-translate page elements, rerender products database and tables
    this.translatePage();
    this.renderTestimonials();
    this.renderVehiclePills();
    this.renderPartTypeFilters();
    this.renderCatalog();
    this.renderCart();
    
    // Update active details modals if open
    const modal = document.getElementById("product-detail-modal");
    if (modal.classList.contains("active")) {
      const activeId = modal.dataset.productId;
      if (activeId) this.renderModalDetails(activeId);
    }
  }

  // Iterates DOM elements and swaps their translated equivalents
  translatePage() {
    const dict = I18N[this.currentLang];
    
    // 1. Search tags with dataset elements
    for (const key in dict) {
      // Find element by id
      const el = document.getElementById(key);
      if (el) {
        if (el.tagName === "INPUT" || el.tagName === "TEXTAREA") {
          el.setAttribute("placeholder", dict[key]);
        } else {
          el.innerHTML = dict[key];
        }
      }
    }

    // Adjust specific visual elements depending on language direction
    const bodyClass = document.body.style;
    if (this.currentLang === "en") {
      bodyClass.direction = "ltr";
    } else {
      bodyClass.direction = "rtl";
    }

    lucide.createIcons();
  }

  // --- Client Routing Logic ---
  navigateTo(viewId) {
    window.location.hash = viewId;
  }

  loadRouteFromHash() {
    const hash = window.location.hash.replace("#", "") || "home";
    const allowedRoutes = ["home", "shop", "services", "about", "contact"];
    
    if (allowedRoutes.includes(hash)) {
      this.currentView = hash;
      
      // Update UI active layouts
      document.querySelectorAll(".view-section").forEach(sec => {
        sec.classList.remove("active");
      });
      const activeView = document.getElementById(`view-${this.currentView}`);
      if (activeView) activeView.classList.add("active");

      // Update Navigation styling highlights
      document.querySelectorAll(".nav-link").forEach(link => {
        link.classList.remove("active");
      });
      const activeLink = document.getElementById(`link-${this.currentView}`);
      if (activeLink) activeLink.classList.add("active");

      window.scrollTo({ top: 0, behavior: "smooth" });
      this.closeMobileMenu();
    }
  }

  // --- Dynamic Category shortcut ---
  setFilterAndGo(category) {
    this.filters.partType = category;
    this.filters.vehicle = "all";
    this.filters.search = "";
    
    // Set inputs value blank
    document.getElementById("headerSearchInput").value = "";

    this.renderPartTypeFilters();
    this.renderCatalog();
    this.navigateTo("shop");
  }

  // --- Testimonials Renders ---
  renderTestimonials() {
    const container = document.getElementById("testimonials-container");
    if (!container) return;

    container.innerHTML = TESTIMONIALS.map((t, idx) => `
      <div class="glass-card trust-item" style="flex-direction: column; align-items: stretch; text-align: ${this.currentLang === 'ar' ? 'right' : 'left'};">
        <div style="display: flex; gap: 0.2rem; color: var(--color-gold-light); margin-bottom: 1rem;">
          <i data-lucide="star" fill="var(--color-gold-light)" style="width:16px;height:16px;"></i>
          <i data-lucide="star" fill="var(--color-gold-light)" style="width:16px;height:16px;"></i>
          <i data-lucide="star" fill="var(--color-gold-light)" style="width:16px;height:16px;"></i>
          <i data-lucide="star" fill="var(--color-gold-light)" style="width:16px;height:16px;"></i>
          <i data-lucide="star" fill="var(--color-gold-light)" style="width:16px;height:16px;"></i>
        </div>
        <p style="font-size: 0.9rem; margin-bottom: 1.5rem; flex-grow:1; font-style: italic;">
          "${this.currentLang === 'ar' ? t.commentAr : t.commentEn}"
        </p>
        <h4 style="font-size: 0.95rem; color: var(--color-gold-light); border-top: 1px solid var(--border-glass); padding-top: 0.75rem;">
          ${this.currentLang === 'ar' ? t.nameAr : t.nameEn}
        </h4>
      </div>
    `).join("");

    lucide.createIcons();
  }

  // --- Sizing Filters Renders ---
  renderVehiclePills() {
    const list = document.getElementById("vehiclePillsList");
    if (!list) return;

    const models = ["all", "ES", "GS", "IS", "LS", "RX", "NX", "LX", "GX", "UX", "RC"];
    const t = I18N[this.currentLang];

    list.innerHTML = models.map(m => {
      const active = this.filters.vehicle === m ? "active" : "";
      const label = m === "all" ? t["all-vehicles"] : `Lexus ${m}`;
      return `
        <button class="vehicle-pill ${active}" onclick="app.setVehicleFilter('${m}')">
          ${label}
        </button>
      `;
    }).join("");
  }

  setVehicleFilter(model) {
    this.filters.vehicle = model;
    this.renderVehiclePills();
    this.renderCatalog();
  }

  renderPartTypeFilters() {
    const group = document.getElementById("partTypeFilterGroup");
    const mobileGroup = document.getElementById("mobilePartTypesList");

    const types = [
      { id: "all", labelKey: "all-parts" },
      { id: "Radiators", labelKey: "filter-radiators" },
      { id: "Condensers", labelKey: "filter-condensers" },
      { id: "Body Parts", labelKey: "filter-body" },
      { id: "Used Parts", labelKey: "filter-used" }
    ];

    const t = I18N[this.currentLang];

    const renderHtml = (isActiveMobile) => {
      return types.map(type => {
        const active = this.filters.partType === type.id ? "active" : "";
        
        // Calculate active count
        const count = type.id === "all" 
          ? PRODUCTS_DB.length 
          : PRODUCTS_DB.filter(p => p.category === type.id).length;

        if (isActiveMobile) {
          return `
            <button class="vehicle-pill ${active}" onclick="app.setPartTypeFilter('${type.id}')">
              ${t[type.labelKey]} (${count})
            </button>
          `;
        }

        return `
          <button class="filter-btn-pill ${active}" onclick="app.setPartTypeFilter('${type.id}')">
            <span>${t[type.labelKey]}</span>
            <span class="filter-badge-count">${count}</span>
          </button>
        `;
      }).join("");
    };

    if (group) group.innerHTML = renderHtml(false);
    if (mobileGroup) mobileGroup.innerHTML = renderHtml(true);
  }

  setPartTypeFilter(type) {
    this.filters.partType = type;
    this.renderPartTypeFilters();
    this.renderCatalog();
  }

  // --- Dynamic Search logic ---
  handleSearchInput(event) {
    const val = event.target.value.trim().toLowerCase();
    this.filters.search = val;

    this.renderSearchSuggestions(val);
    this.renderCatalog();
  }

  showSearchSuggestions() {
    const val = document.getElementById("headerSearchInput").value.trim().toLowerCase();
    this.renderSearchSuggestions(val);
  }

  hideSearchSuggestions() {
    // Wait briefly to allow click events to complete on suggestions
    setTimeout(() => {
      const drop = document.getElementById("searchSuggestions");
      if (drop) drop.classList.remove("active");
    }, 200);
  }

  renderSearchSuggestions(val) {
    const drop = document.getElementById("searchSuggestions");
    if (!drop) return;

    if (!val) {
      drop.classList.remove("active");
      return;
    }

    // Filter database titles
    const matches = PRODUCTS_DB.filter(p => {
      const title = this.currentLang === "ar" ? p.nameAr : p.nameEn;
      return title.toLowerCase().includes(val) || p.oem.toLowerCase().includes(val);
    }).slice(0, 5);

    if (matches.length === 0) {
      drop.innerHTML = `<div class="suggestion-item text-muted">${this.currentLang === 'ar' ? 'لا توجد نتائج' : 'No suggestions'}</div>`;
    } else {
      drop.innerHTML = matches.map(p => {
        const title = this.currentLang === "ar" ? p.nameAr : p.nameEn;
        return `
          <div class="suggestion-item" onclick="app.selectSuggestion('${p.id}')">
            <span>${title}</span>
            <strong style="color:var(--color-gold-light);">${p.price} ${I18N[this.currentLang]['sar']}</strong>
          </div>
        `;
      }).join("");
    }

    drop.classList.add("active");
  }

  selectSuggestion(productId) {
    document.getElementById("headerSearchInput").value = "";
    this.filters.search = "";
    this.openProductDetail(productId);
  }

  // --- Sorting Selector ---
  handleSortChange(event) {
    this.sortBy = event.target.value;
    this.renderCatalog();
  }

  // --- Core Catalog Rendering Grids ---
  renderCatalog() {
    const grid = document.getElementById("productGrid");
    if (!grid) return;

    const t = I18N[this.currentLang];

    // Filter Products
    let products = PRODUCTS_DB.filter(p => {
      // 1. Vehicle Fit
      const matchVehicle = this.filters.vehicle === "all" || p.compatibility.includes(this.filters.vehicle);
      
      // 2. Sizing Category
      const matchType = this.filters.partType === "all" || p.category === this.filters.partType;
      
      // 3. Search Key
      const searchKey = this.filters.search;
      const title = this.currentLang === "ar" ? p.nameAr : p.nameEn;
      const matchSearch = !searchKey 
        || title.toLowerCase().includes(searchKey) 
        || p.oem.toLowerCase().includes(searchKey)
        || p.compatibility.some(c => c.toLowerCase().includes(searchKey));

      return matchVehicle && matchType && matchSearch;
    });

    // Sort Products
    if (this.sortBy === "price-asc") {
      products.sort((a, b) => a.price - b.price);
    } else if (this.sortBy === "price-desc") {
      products.sort((a, b) => b.price - a.price);
    }

    // Set matching items label
    document.getElementById("resultsCountText").innerText = products.length;

    if (products.length === 0) {
      grid.innerHTML = `
        <div class="empty-catalog-state" style="grid-column: 1 / -1;">
          <i data-lucide="alert-triangle"></i>
          <h3>${this.currentLang === 'ar' ? 'لم نجد أي قطع غيار مطابقة' : 'No Matching Parts Found'}</h3>
          <p>${this.currentLang === 'ar' ? 'يرجى مراجعة تفاصيل البحث أو فلاتر الموديلات' : 'Try adjusting your search terms or vehicle models.'}</p>
        </div>
      `;
      lucide.createIcons();
      return;
    }

    grid.innerHTML = products.map(p => {
      const name = this.currentLang === "ar" ? p.nameAr : p.nameEn;
      const svg = SVG_TEMPLATES[p.imageType] || "";
      const isRad = p.category === "Radiators";
      const isCon = p.category === "Condensers";
      
      // Warranty badge text
      let warrantyBadge = "";
      if (p.warranty > 0) {
        const key = p.warranty === 2 ? "warranty-years" : "warranty-year";
        const theme = p.warranty === 2 ? "gold-badge" : "";
        warrantyBadge = `<div class="product-badge-warranty ${theme}"><i data-lucide="award"></i> ${t[key]}</div>`;
      } else {
        warrantyBadge = `<div class="product-badge-warranty"><i data-lucide="shield"></i> ${t["warranty-none"]}</div>`;
      }

      const stockBadge = p.inStock 
        ? `<span class="stock-indicator"><span class="stock-dot"></span>${t["in-stock"]}</span>`
        : `<span class="stock-indicator out-of-stock"><span class="stock-dot"></span>${t["out-of-stock"]}</span>`;

      return `
        <div class="glass-card product-card" style="text-align: ${this.currentLang === 'ar' ? 'right' : 'left'};">
          <div class="product-image-container" onclick="app.openProductDetail('${p.id}')" style="cursor:pointer;">
            ${svg}
            ${warrantyBadge}
          </div>
          <div class="product-details-area">
            <span class="product-category-tag">${p.category}</span>
            <h3 class="product-name" onclick="app.openProductDetail('${p.id}')">${name}</h3>
            <div class="product-compat">
              <i data-lucide="car"></i>
              <span>${t["compatibility-label"]}: ${p.compatibility.map(c => `Lexus ${c}`).join(", ")}</span>
            </div>
            
            <div style="margin-bottom:1rem;">
              ${stockBadge}
            </div>

            <div class="product-price-row">
              <div class="product-price-box">
                <span class="price-currency">${t["sar"]}</span>
                <span class="price-amount">${p.price}</span>
              </div>
              <button class="btn btn-primary" style="padding: 0.6rem 1.2rem; font-size: 0.85rem;" onclick="app.addToCart('${p.id}')">
                ${t["add-to-cart"]} <i data-lucide="shopping-cart" style="width:14px;height:14px;"></i>
              </button>
            </div>
          </div>
        </div>
      `;
    }).join("");

    lucide.createIcons();
  }

  // --- Dynamic Detail Modal Generator ---
  openProductDetail(productId) {
    this.renderModalDetails(productId);
    
    const modal = document.getElementById("product-detail-modal");
    modal.dataset.productId = productId;
    modal.classList.add("active");
  }

  closeProductDetail(event) {
    const modal = document.getElementById("product-detail-modal");
    modal.classList.remove("active");
  }

  renderModalDetails(productId) {
    const container = document.getElementById("modalDetailsContainer");
    if (!container) return;

    const p = PRODUCTS_DB.find(prod => prod.id === productId);
    if (!p) return;

    const t = I18N[this.currentLang];
    const svg = SVG_TEMPLATES[p.imageType] || "";
    const name = this.currentLang === "ar" ? p.nameAr : p.nameEn;
    const specs = this.currentLang === "ar" ? p.specAr : p.specEn;
    
    // Specs layout rows
    let specsRows = "";
    for (const specName in specs) {
      specsRows += `
        <tr>
          <td class="spec-name">${specName}</td>
          <td class="spec-value">${specs[specName]}</td>
        </tr>
      `;
    }

    // Warranty string
    let warrantyText = t["warranty-none"];
    if (p.warranty > 0) {
      warrantyText = p.warranty === 2 ? t["warranty-years"] : t["warranty-year"];
    }

    const stockBadge = p.inStock 
      ? `<span class="stock-indicator"><span class="stock-dot"></span>${t["in-stock"]}</span>`
      : `<span class="stock-indicator out-of-stock"><span class="stock-dot"></span>${t["out-of-stock"]}</span>`;

    container.innerHTML = `
      <div class="detail-grid" style="text-align: ${this.currentLang === 'ar' ? 'right' : 'left'};">
        <!-- Gallery -->
        <div class="detail-gallery">
          <div class="main-preview-box">
            ${svg}
          </div>
          <!-- Static multiple view mock angles -->
          <div class="gallery-thumbs">
            <div class="thumb-item active">${svg}</div>
            <div class="thumb-item">${svg}</div>
            <div class="thumb-item">${svg}</div>
          </div>
        </div>

        <!-- Info -->
        <div class="detail-info">
          <span class="product-category-tag">${p.category}</span>
          <h2 style="font-size: 1.8rem; margin-bottom: 0.5rem;">${name}</h2>
          
          <div style="margin-bottom: 1rem;">
            ${stockBadge}
          </div>

          <h3 style="color: var(--color-gold-light); font-size: 1.8rem; font-weight: 800;">
            ${p.price} <span style="font-size: 0.95rem; font-weight: 500; color: var(--text-secondary);">${t["sar"]}</span>
          </h3>

          <table class="specs-table">
            <tr>
              <td class="spec-name">${t["oem-label"]}</td>
              <td class="spec-value" style="font-family: monospace; color: var(--color-gold-light);">${p.oem}</td>
            </tr>
            <tr>
              <td class="spec-name">${this.currentLang === 'ar' ? 'الضمان المعتمد' : 'Certified Warranty'}</td>
              <td class="spec-value">${warrantyText}</td>
            </tr>
            ${specsRows}
          </table>

          <div style="margin-bottom: 1.5rem;">
            <h4 style="margin-bottom: 0.5rem; font-size: 0.95rem;">${t["compatibility-label"]}</h4>
            <div class="detail-compat-list">
              ${p.compatibility.map(c => `<span class="compat-tag">Lexus ${c}</span>`).join("")}
            </div>
          </div>

          <div class="detail-cta-row">
            <button class="btn btn-primary" style="flex: 1.2;" onclick="app.addToCartAndClose('${p.id}')">
              ${t["add-to-cart"]} <i data-lucide="shopping-cart"></i>
            </button>
            <a href="https://wa.me/966503435296?text=${encodeURIComponent(this.getSourcingMessage(p))}" target="_blank" class="btn btn-outline" style="flex: 0.8; text-decoration: none;">
              ${t["inquire-now"]} <i data-lucide="message-circle"></i>
            </a>
          </div>
        </div>
      </div>
    `;

    lucide.createIcons();
  }

  getSourcingMessage(product) {
    const title = this.currentLang === "ar" ? product.nameAr : product.nameEn;
    return this.currentLang === "ar"
      ? `مرحباً قلعة العرب، أرغب بالاستفسار عن توافر وسعر قطعة الغيار هذه:\n- الاسم: ${title}\n- رقم OEM: ${product.oem}\nشكراً لكم.`
      : `Hello Arab Fortress, I'd like to inquire about this Lexus spare part:\n- Title: ${title}\n- OEM Ref: ${product.oem}\nThank you.`;
  }

  // --- Dynamic Cart Engine ---
  addToCart(productId) {
    const p = PRODUCTS_DB.find(prod => prod.id === productId);
    if (!p) return;

    // Check if product is already in cart
    const existing = this.cart.find(item => item.product.id === productId);
    if (existing) {
      existing.quantity += 1;
    } else {
      this.cart.push({ product: p, quantity: 1 });
    }

    this.renderCart();
    this.toggleCartDrawer(true);
  }

  addToCartAndClose(productId) {
    this.addToCart(productId);
    this.closeProductDetail();
  }

  updateCartQty(productId, delta) {
    const item = this.cart.find(i => i.product.id === productId);
    if (!item) return;

    item.quantity += delta;
    if (item.quantity <= 0) {
      this.cart = this.cart.filter(i => i.product.id !== productId);
    }

    this.renderCart();
  }

  removeFromCart(productId) {
    this.cart = this.cart.filter(i => i.product.id !== productId);
    this.renderCart();
  }

  toggleCartDrawer(show) {
    const drawer = document.getElementById("cart-drawer");
    const overlay = document.getElementById("cart-drawer-overlay");
    
    if (show) {
      drawer.classList.add("active");
      overlay.classList.add("active");
    } else {
      drawer.classList.remove("active");
      overlay.classList.remove("active");
    }
  }

  renderCart() {
    const body = document.getElementById("cartDrawerBody");
    const footer = document.getElementById("cartDrawerFooter");
    const badge = document.getElementById("cartCountBadge");
    
    const t = I18N[this.currentLang];

    // Compute total items and price
    const totalQty = this.cart.reduce((sum, item) => sum + item.quantity, 0);
    const subtotal = this.cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);

    badge.innerText = totalQty;
    badge.style.display = totalQty === 0 ? "none" : "flex";

    if (totalQty === 0) {
      body.innerHTML = `
        <div class="empty-cart-state">
          <i data-lucide="shopping-bag"></i>
          <p>${t["cart-empty"]}</p>
        </div>
      `;
      footer.style.display = "none";
      lucide.createIcons();
      return;
    }

    footer.style.display = "block";
    document.getElementById("cartSubtotalValue").innerText = `${subtotal.toFixed(2)} ${t["sar"]}`;

    body.innerHTML = this.cart.map(item => {
      const p = item.product;
      const name = this.currentLang === "ar" ? p.nameAr : p.nameEn;
      const svg = SVG_TEMPLATES[p.imageType] || "";
      const priceTotal = p.price * item.quantity;
      
      return `
        <div class="cart-item" style="text-align: ${this.currentLang === 'ar' ? 'right' : 'left'};">
          <div class="cart-item-img">
            ${svg}
          </div>
          <div class="cart-item-details">
            <h4 class="cart-item-name">${name}</h4>
            <div class="cart-item-compat">OEM: ${p.oem}</div>
            
            <div class="cart-item-controls">
              <!-- Qty selection -->
              <div class="qty-selector">
                <button class="qty-btn" onclick="app.updateCartQty('${p.id}', -1)">-</button>
                <span class="qty-val">${item.quantity}</span>
                <button class="qty-btn" onclick="app.updateCartQty('${p.id}', 1)">+</button>
              </div>

              <div class="cart-item-price">
                ${priceTotal} ${t["sar"]}
              </div>

              <button class="cart-item-remove" onclick="app.removeFromCart('${p.id}')">
                <i data-lucide="trash-2" style="width:16px;height:16px;"></i>
              </button>
            </div>
          </div>
        </div>
      `;
    }).join("");

    lucide.createIcons();
  }

  // --- Checkout multi-step flow ---
  openCheckout() {
    this.toggleCartDrawer(false);
    this.checkoutStep = 1;
    this.setCheckoutStep(1);
    
    // Populate summaries
    this.renderCheckoutSummary();

    document.getElementById("checkout-modal").classList.add("active");
  }

  closeCheckout() {
    document.getElementById("checkout-modal").classList.remove("active");
  }

  setCheckoutStep(step) {
    this.checkoutStep = step;
    
    // Toggle active panels
    document.querySelectorAll(".checkout-panel").forEach((p, idx) => {
      if (idx + 1 === step) {
        p.classList.add("active");
      } else {
        p.classList.remove("active");
      }
    });

    // Toggle nav active steps
    document.querySelectorAll(".checkout-step-nav-item").forEach((item, idx) => {
      const num = idx + 1;
      item.className = "checkout-step-nav-item";
      if (num === step) {
        item.classList.add("active");
      } else if (num < step) {
        item.classList.add("completed");
      }
    });
  }

  renderCheckoutSummary() {
    const list = document.getElementById("checkoutSummaryItems");
    const subtotal = this.cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
    const shipping = this.filters.vehicle === "Riyadh" || subtotal > 1500 ? 0 : 35; // Mock logic: free shipping over 1500 SAR
    const total = subtotal + shipping;

    const t = I18N[this.currentLang];

    // Shipping Label Text
    const shipLabelText = shipping === 0 ? t["shipping-free"] : `${shipping} ${t["sar"]}`;

    document.getElementById("checkoutShippingCost").innerText = shipLabelText;
    document.getElementById("checkoutShippingCost2").innerText = shipLabelText;
    
    document.getElementById("checkoutTotalValue").innerText = `${total} ${t["sar"]}`;
    document.getElementById("checkoutTotalValue2").innerText = `${total} ${t["sar"]}`;
    
    document.getElementById("checkoutSubtotal2").innerText = `${subtotal} ${t["sar"]}`;

    list.innerHTML = this.cart.map(item => {
      const name = this.currentLang === "ar" ? item.product.nameAr : item.product.nameEn;
      return `
        <div class="checkout-summary-row" style="text-align: ${this.currentLang === 'ar' ? 'right' : 'left'}; border-bottom: 1px solid rgba(255,255,255,0.02); padding-bottom: 0.5rem;">
          <span style="font-size: 0.85rem; max-width: 70%;">${name} x ${item.quantity}</span>
          <span style="font-weight: bold; color: var(--text-primary);">${item.product.price * item.quantity} ${t["sar"]}</span>
        </div>
      `;
    }).join("");
  }

  handleCityChange(event) {
    this.renderCheckoutSummary();
  }

  handleShippingSubmit(event) {
    event.preventDefault();
    this.setCheckoutStep(2);
  }

  setPaymentMethod(method) {
    this.paymentMethod = method;
    
    const cardEl = document.getElementById("payCardCard");
    const codEl = document.getElementById("payCardCod");
    const form = document.getElementById("simulatedCardForm");

    if (method === "card") {
      cardEl.classList.add("active");
      codEl.classList.remove("active");
      form.style.display = "flex";
      
      // Make fields required
      document.getElementById("cardNumber").required = true;
      document.getElementById("cardExpiry").required = true;
      document.getElementById("cardCvv").required = true;
    } else {
      codEl.classList.add("active");
      cardEl.classList.remove("active");
      form.style.display = "none";
      
      // Unrequire
      document.getElementById("cardNumber").required = false;
      document.getElementById("cardExpiry").required = false;
      document.getElementById("cardCvv").required = false;
    }
  }

  processDemoOrder() {
    const t = I18N[this.currentLang];
    
    // Capture user details
    const name = document.getElementById("shipName").value;
    const phone = document.getElementById("shipPhone").value;
    const city = document.getElementById("shipCity").selectedOptions[0].text;
    const dist = document.getElementById("shipDistrict").value;

    const subtotal = this.cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
    const shipping = subtotal > 1500 ? 0 : 35;
    const total = subtotal + shipping;

    const orderNum = "AF-" + Math.floor(100000 + Math.random() * 900000);
    const orderDate = new Date().toLocaleDateString(this.currentLang === "ar" ? "ar-SA" : "en-US");

    // Construct print invoice receipt card
    const invoiceHTML = `
      <h3 style="text-align: center; margin-bottom: 1.5rem; text-transform: uppercase; letter-spacing: 0.1em; color: var(--color-gold-light);">
        ${t["invoice-title"]}
      </h3>
      <div class="receipt-invoice-header">
        <div>
          <strong>${t["order-id"]}:</strong> ${orderNum}<br>
          <strong>${t["date-label"]}:</strong> ${orderDate}
        </div>
        <div style="text-align: ${this.currentLang === 'ar' ? 'left' : 'right'};">
          <strong>${t["payment-label"]}:</strong> ${this.paymentMethod === 'cod' ? t['pay-opt-cod'] : t['pay-opt-mada']}
        </div>
      </div>
      
      <div style="border-bottom: 1px solid var(--border-glass); padding-bottom: 0.75rem; margin-bottom: 0.75rem; font-size: 0.85rem;">
        <strong>${t["client-label"]}:</strong> ${name}<br>
        <strong>${t["address-label"]}:</strong> ${city}, ${dist}<br>
        <strong>${t["foot-sup-ph"]}</strong> ${phone}
      </div>

      <table style="width: 100%; font-size: 0.85rem; border-collapse: collapse; margin-bottom: 1rem;">
        <thead>
          <tr style="border-bottom: 1px solid var(--border-glass);">
            <th style="text-align: start; padding: 0.4rem 0;">${t["item-label"]}</th>
            <th style="text-align: center; padding: 0.4rem 0;">${t["qty-label"]}</th>
            <th style="text-align: end; padding: 0.4rem 0;">${t["chk-tot-sum"]}</th>
          </tr>
        </thead>
        <tbody>
          ${this.cart.map(item => {
            const itemName = this.currentLang === 'ar' ? item.product.nameAr : item.product.nameEn;
            return `
              <tr style="border-bottom: 1px dashed rgba(255,255,255,0.05);">
                <td style="padding: 0.4rem 0; max-width: 180px;">${itemName}</td>
                <td style="text-align: center; padding: 0.4rem 0;">${item.quantity}</td>
                <td style="text-align: end; padding: 0.4rem 0;">${item.product.price * item.quantity} ${t["sar"]}</td>
              </tr>
            `;
          }).join("")}
        </tbody>
      </table>

      <div style="font-size: 0.85rem; display: flex; flex-direction: column; gap: 0.35rem; align-items: flex-end;">
        <div>${t["chk-sub-sum"]} ${subtotal} ${t["sar"]}</div>
        <div>${t["chk-del-sum"]} ${shipping === 0 ? t['shipping-free'] : `${shipping} ${t['sar']}`}</div>
        <div style="font-size: 1.1rem; font-weight: 800; color: var(--color-gold-light); border-top: 1px solid var(--border-glass); padding-top: 0.4rem; margin-top: 0.4rem;">
          ${t["chk-tot-sum"]} ${total} ${t["sar"]}
        </div>
      </div>
    `;

    document.getElementById("receiptInvoiceContent").innerHTML = invoiceHTML;

    // Trigger dynamic WhatsApp message format
    this.sendWhatsAppOrder(orderNum, total, name, phone, city);

    // Clear local shopping cart state
    this.cart = [];
    this.renderCart();

    this.setCheckoutStep(3);
  }

  sendWhatsAppOrder(orderId, total, name, phone, city) {
    let msg = "";
    if (this.currentLang === "ar") {
      msg = `مرحباً قلعة العرب التجارية، لقد قمت بإجراء طلب شراء تجريبي عبر موقع المعاينة:\n\n` +
            `- رقم الطلب: ${orderId}\n` +
            `- اسم العميل: ${name}\n` +
            `- رقم الجوال: ${phone}\n` +
            `- المدينة: ${city}\n` +
            `- المجموع الكلي: ${total} ر.س\n\n` +
            `أرجو تأكيد استلام تفاصيل الطلب وتوفير قطع غيار لكزس المطلوبة. شكراً لكم.`;
    } else {
      msg = `Hello Arab Fortress Trading, I have placed a demo order on your preview website:\n\n` +
            `- Order ID: ${orderId}\n` +
            `- Customer: ${name}\n` +
            `- Mobile: ${phone}\n` +
            `- Destination: ${city}\n` +
            `- Grand Total: ${total} SAR\n\n` +
            `Kindly confirm my spare parts sourcing request. Thank you.`;
    }

    // Direct WhatsApp redirect window
    const waUrl = `https://wa.me/966503435296?text=${encodeURIComponent(msg)}`;
    window.open(waUrl, "_blank");
  }

  // --- Dynamic Contact Form Senders ---
  handleContactSubmit(event) {
    event.preventDefault();
    
    const name = document.getElementById("cname").value;
    const phone = document.getElementById("cphone").value;
    const model = document.getElementById("cmodel").value || "غير محدد";
    const partType = document.getElementById("cpart").selectedOptions[0].text;
    const msg = document.getElementById("cmessage").value;

    let waText = "";
    if (this.currentLang === "ar") {
      waText = `استفسار جديد من مبيعات موقع قلعة العرب:\n\n` +
               `• الاسم الكريم: ${name}\n` +
               `• رقم الجوال: ${phone}\n` +
               `• موديل لكزس: ${model}\n` +
               `• القطعة المطلوبة: ${partType}\n` +
               `• تفاصيل الاستفسار: ${msg}`;
    } else {
      waText = `New Spare Part Inquiry - Arab Fortress Website:\n\n` +
               `• Client Name: ${name}\n` +
               `• Mobile No: ${phone}\n` +
               `• Lexus Model: ${model}\n` +
               `• Part Category: ${partType}\n` +
               `• Query Details: ${msg}`;
    }

    const waUrl = `https://wa.me/966503435296?text=${encodeURIComponent(waText)}`;
    window.open(waUrl, "_blank");

    // Reset Form fields
    document.getElementById("contactInquiryForm").reset();
  }

  // --- Mobile Menu responsive control ---
  toggleMobileMenu() {
    const menu = document.getElementById("navMenu");
    const toggleIcon = document.getElementById("mobileMenuToggle").querySelector("i");
    
    if (menu.style.display === "flex") {
      menu.style.display = "none";
      toggleIcon.setAttribute("data-lucide", "menu");
    } else {
      menu.style.display = "flex";
      menu.style.flexDirection = "column";
      menu.style.position = "absolute";
      menu.style.top = "var(--header-height)";
      menu.style.left = "0";
      menu.style.width = "100%";
      menu.style.background = "var(--bg-glass)";
      menu.style.backdropFilter = "blur(20px)";
      menu.style.padding = "2rem";
      menu.style.borderBottom = "1px solid var(--border-glass)";
      menu.style.gap = "1.5rem";
      toggleIcon.setAttribute("data-lucide", "x");
    }
    lucide.createIcons();
  }

  closeMobileMenu() {
    const menu = document.getElementById("navMenu");
    const toggleIcon = document.getElementById("mobileMenuToggle").querySelector("i");
    if (window.innerWidth <= 768) {
      menu.style.display = "none";
      toggleIcon.setAttribute("data-lucide", "menu");
      lucide.createIcons();
    }
  }
}

// Instantiate global app engine
const app = new SPAEngine();
window.addEventListener("DOMContentLoaded", () => app.init());
window.app = app;
