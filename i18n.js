(function () {
  'use strict';

  const AR_TITLE = 'بيربل للعمران | عمارة وتصميم داخلي واستشارات هندسية — المزة، دمشق';
  const EN_TITLE = 'Purple Urbanism | Architecture, Interiors & Engineering — Mezzeh, Damascus';
  const AR_DESC = 'بيربل للعمران والاستشارات الهندسية في المزة، بناء الكوين سنتر، دمشق، سوريا: تصميم معماري خارجي وداخلي، تخطيط مدن ومجمعات، مناظر طبيعية، أثاث خاص، المنزل الذكي، من السكيتش للصورة الواقعية.';
  const EN_DESC = 'Purple Urbanism & Engineering in Queen Center Building, Mezzeh, Damascus, Syria: exterior and interior architecture, urban planning, landscape, bespoke furniture, smart homes, from sketch to reality.';

  const D = {
    /* Nav & accessibility */
    'شاشة الترحيب': 'Welcome screen',
    'أهلاً بكم في بيربل للعمران': 'Welcome to Purple Urbanism',
    'المزة · بناء الكوين سنتر · دمشق': 'Queen Center Building · Mezzeh · Damascus',
    'تأسيس المشهد': 'Setting the canvas',
    'تخطي': 'Skip',
    'تخطي إلى المحتوى الرئيسي': 'Skip to main content',
    'بيربل للعمران — الرئيسية': 'Purple Urbanism — Home',
    'شعار بيربل': 'Purple logo',
    'للعمران والاستشارات': 'Urbanism & Consulting',
    'القائمة الرئيسية': 'Main navigation',
    'من نحن': 'About Us',
    'خدماتنا': 'Services',
    'التصميم التجاري': 'Commercial Design',
    'التصميم التجاري والتنفيذي': 'Commercial & Executive',
    'أعمالنا': 'Projects',
    'استوديو التصميم': 'Design Studio',
    'مدارس العمارة': 'Architecture Schools',
    'المواهب': 'Talents',
    'ركن المواهب': 'Talent Corner',
    'من السكيتش للواقع': 'Sketch to Reality',
    'تبديل اللغة': 'Switch language',
    'فتح القائمة': 'Open menu',
    'اطلب استشارة': 'Request Consultation',

    /* Hero */
    'برج معماري حديث من الخرسانة والزجاج — بيربل للعمران': 'Modern concrete and glass tower — Purple Urbanism',
    '— المزة، دمشق · تصميم داخلي وخارجي · مشاريع تجارية': '— MEZZEH, DAMASCUS · INTERIOR & EXTERIOR · COMMERCIAL',
    'نبني ما': 'We build what',
    'يبقى': 'endures',
    'بعدنا.': 'beyond us.',
    'نهتم بأن نصمم لك مكانًا يجذب الأنظار — تصميم داخلي وخارجي للمشاريع التجارية والسكنية، من السكيتش الأول وحتى المخططات التنفيذية وتسليم المفتاح.': 'We care about designing spaces that turn heads — interior & exterior commercial and residential design, from the first sketch to executive drawings and turnkey delivery.',
    'شاهد مشاريعنا': 'View Our Projects',
    'سنة خبرة': 'Years of experience',
    'مشروع منجز': 'Projects delivered',
    'مهندس وفني': 'Engineers & technicians',
    'التزام بالمواعيد': 'On-time delivery',

    /* About */
    'مهندسو بيربل للعمران يراجعون المخططات في الموقع': 'Purple Urbanism engineers reviewing blueprints on site',
    'تأسيس الشركة': 'Founded',
    'الدقة الهندسية': 'Engineering precision',
    'بروح معمارية جريئة.': 'with bold architectural soul.',
    'في بيربل للعمران نبتعد عن القوالب المكررة لنبني عمارة تنتمي لمكانها وإنسانها. نعمل من مكتبنا في المزة بدمشق على المشاريع السكنية والتجارية وصالات البيع والمولات والمجمعات، ونجمع بين قوة الفكرة ووضوح الحساب الهندسي.': 'At Purple Urbanism we step away from generic templates to craft architecture rooted in place and people. From our Mezzeh studio in Damascus we deliver residential, commercial, showroom, mall and urban compound projects — pairing bold concepts with rigorous engineering.',
    'الرؤية': 'Vision',
    'تشكيل معالم عمرانية معاصرة تحمل هوية واضحة وتدوم لعقود.': 'Shaping contemporary landmarks with clear identity built to endure for decades.',
    'الرسالة': 'Mission',
    'تصميم فراغات آمنة وعملية وجاذبة للأنظار من السكيتش حتى التسليم.': 'Designing safe, functional and eye-catching spaces from sketch to handover.',
    'القيم': 'Values',
    'الأصالة، الإتقان، الالتزام بالمواعيد، والشفافية الكاملة.': 'Originality, craftsmanship, punctuality and full transparency.',

    /* Services */
    'حلول عمرانية متكاملة': 'Integrated Urban & Engineering Solutions',
    'من تخطيط المدن والمجمعات حتى أدق تفاصيل الإضاءة والأثاث الخاص — كل التخصصات تحت سقف واحد.': 'From urban and compound masterplanning down to lighting and bespoke furniture — every discipline under one roof.',
    'مكتب مهندس معماري عليه مخططات ومجسم': 'Architect desk with blueprints and scale model',
    'العمارة الخارجية والواجهات': 'Exterior Architecture & Façades',
    'تصميم كتل معمارية وواجهات مميزة للفلل والمجمعات وصالات البيع والمولات.': 'Expressive massing and façades for villas, compounds, showrooms and malls.',
    'تسليح حديد وقوالب خرسانة في موقع إنشاء': 'Steel rebar and concrete formwork on a construction site',
    'تخطيط المدن والمجمعات والإنشائي': 'Urban Planning & Structural Engineering',
    'مخططات عامة للمجمعات السكنية والتجارية مع تصميم إنشائي آمن واقتصادي.': 'Masterplans for residential and commercial developments with safe, economical structural design.',
    'لوحة خامات تصميم داخلي من الرخام والخشب والأقمشة': 'Interior material board with marble, wood and textiles',
    'التصميم الداخلي والأثاث الخاص': 'Interior Architecture & Bespoke Furniture',
    'تخطيط فراغات راقية وتصميم أثاث مفصّل حسب مقاسات كل بيت أو مساحة تجارية.': 'Refined space planning and custom-made furniture tailored to each home or commercial space.',
    'مهندس موقع يتابع هيكلًا خرسانيًا بجهاز لوحي': 'Site engineer inspecting a concrete frame with a tablet',
    'المنزل الذكي والإشراف الهندسي': 'Smart Home & Engineering Supervision',
    'تكامل الإضاءة وأنظمة المنزل الذكي مع متابعة ميدانية يومية لضبط جودة التنفيذ.': 'Integrated lighting and smart-home systems with daily site supervision to safeguard quality.',

    /* Commercial & Executive Design Pack */
    'التصميم الداخلي والخارجي التجاري · المخططات التنفيذية': 'COMMERCIAL INTERIOR & EXTERIOR · EXECUTIVE DRAWINGS',
    'منظومة متكاملة': 'An integrated system',
    'للفراغات التجارية والواجهات.': 'for commercial spaces & façades.',
    'نركز في بيربل على صياغة المشاريع التجارية داخليًا وخارجيًا بأسلوب يعزّز حضور علامتك التجارية ويرفع جاذبية المكان لعملائك، مدعومًا بملف مخططات تنفيذية دقيقة يضمن تنفيذًا مطابقًا للرؤية.': 'At Purple we focus on crafting commercial interiors and exteriors that strengthen brand presence and attract customers, backed by precise executive drawings for faithful on-site delivery.',
    'كادر هندسي متخصص': 'Specialized Engineering Team',
    'مهندسو عمارة وتصميم داخلي وتنفيذ يعملون بانسجام كامل على كل مشروع.': 'Architects, interior designers and site engineers working in full harmony on every project.',
    'حلول إبداعية متجددة': 'Continuous Creative Solutions',
    'أفكار غير تقليدية تمنح نشاطك التجاري بصمة بصرية مختلفة عن المنافسين.': 'Distinctive concepts that give your commercial brand an unmistakable visual edge.',
    'معايير جودة رفيعة': 'High Quality Standards',
    'اختيار مدروس للخامات والإضاءة والتفاصيل الفنية لضمان ديمومة المشروع.': 'Carefully curated materials, lighting and technical detailing built to last.',
    'انضباط تام بالمواعيد': 'Strict Schedule Discipline',
    'جدول زمني واضح لكل مرحلة من الفكرة الأولية حتى تسليم المخططات والموقع.': 'Clear timelines for every stage from initial concept to final handover.',
    'التصميم الداخلي': 'Interior Design',
    'فراغات داخلية بهوية واضحة': 'Interiors with Clear Identity',
    'توزيع مدروس للمساحات التجارية والسكنية يوازن بين حركة الزوار وراحة الاستخدام وجمال التفاصيل.': 'Thoughtful spatial planning balancing visitor flow, comfort and refined detailing.',
    'التصميم الخارجي': 'Exterior Design',
    'واجهات تخطف الأنظار': 'Eye-Catching Façades',
    'ابتكار واجهات تجارية ومعمارية بارزة تحوّل مبناك أو متجرك إلى نقطة جذب واضحة في محيطه.': 'Distinctive commercial and architectural façades that turn your property into a landmark.',
    'المخططات التنفيذية': 'Executive Drawings',
    'رسومات دقيقة للتنفيذ': 'Precision Shop Drawings',
    'إعداد ملف تنفيذي شامل بالمقاسات والمقاطع والتفاصيل لضمان تطبيق التصميم دون أخطاء ميدانية.': 'Complete technical packages with dimensions and sections to prevent on-site errors.',
    'الاستشارات التصميمية': 'Design Consultations',
    'توجيه فني قبل التنفيذ': 'Pre-Build Technical Guidance',
    'جلسات استشارية متخصصة لمراجعة المساحة والميزانية والخامات وتحقيق أفضل استثمار لكل متر مربع.': 'Focused consultations reviewing space, budget and materials to maximize every square meter.',
    'تخصصنا الأساسي · COMMERCIAL PROJECTS': 'CORE FOCUS · COMMERCIAL PROJECTS',
    'المشاريع التجارية': 'Commercial Projects',
    'تصاميم تجارية داخلية وخارجية تترجم شخصية علامتك إلى تجربة حسية متكاملة تشجّع الزائر على الدخول والبقاء وتزيد من قيمة المشروع.': 'Interior and exterior commercial designs that translate your brand into a compelling customer experience.',
    'المطاعم والكافيهات': 'Restaurants & Cafés',
    'توزيع جلسات وإضاءة دافئة ومناطق خدمة تمنح الضيف تجربة لا تُنسى.': 'Seating layouts, warm lighting and service zones crafted for memorable dining.',
    'المتاجر وصالات العرض': 'Retail Stores & Showrooms',
    'واجهات عرض جاذبة ومسارات تسوّق تبرز المنتجات وتدعم المبيعات.': 'Magnetic display fronts and shopping paths designed to elevate products and sales.',
    'المكاتب ومقار الشركات': 'Offices & Corporate HQs',
    'بيئات عمل احترافية تجمع بين الإنتاجية العالية والصورة المؤسسية الراقية.': 'Professional workspaces balancing high productivity with refined brand prestige.',
    'المراكز التجارية والمولات': 'Commercial Centers & Malls',
    'تخطيط محاور حركة وواجهات متعددة الطوابق بحضور معماري لافت.': 'Multi-level circulation and bold architectural façades built for high footfall.',
    'المشاريع السكنية · RESIDENTIAL': 'RESIDENTIAL PROJECTS',
    'المساحات السكنية الخاصة': 'Private Residential Spaces',
    'إلى جانب تخصصنا التجاري، نصمم الفلل والشقق السكنية داخليًا وخارجيًا بتوازن يجمع الفخامة العملية والراحة اليومية للعائلة.': 'Alongside our commercial focus, we design villas and apartments uniting practical luxury with everyday comfort.',
    'الفلل السكنية الفاخرة': 'Luxury Villas',
    'كتل خارجية وحدائق وفراغات داخلية مترابطة.': 'Cohesive exterior massing, gardens and refined interiors.',
    'الشقق العصرية': 'Modern Apartments',
    'استثمار ذكي لكل مساحة مع حلول تخزين وإضاءة مدمجة.': 'Smart space optimization with integrated storage and lighting.',
    'أجنحة المعيشة والنوم': 'Living & Sleeping Suites',
    'خامات هادئة وأثاث مفصّل يعكس ذوق الساكن.': 'Calm materials and custom furniture tailored to each resident.',
    'اطلب عرض سعر لمشروعك': 'Request a Project Quote',
    'EXECUTIVE DRAWINGS · دقة تنفيذية': 'EXECUTIVE DRAWINGS · TECHNICAL PRECISION',
    'تفاصيل دقيقة لتنفيذ مثالي.': 'Fine details for flawless execution.',
    'التصميم الجميل لا يكتمل إلا بمخطط قابل للتنفيذ بدقة في الموقع. نسلّمك حزمة رسومات هندسية شاملة تغطي كل عنصر في المشروع:': 'Great design is only complete when backed by buildable drawings. We deliver a full technical pack covering every element:',
    'المخطط المعماري التنفيذي وتوزيع الفراغات': 'Executive architectural floor plan & layout',
    'تفاصيل الجدران والإكساءات والديكورات': 'Wall paneling, cladding & decorative details',
    'تفاصيل الأسقف المستعارة وتوزيع الإضاءة': 'Suspended ceiling & lighting layout details',
    'تفاصيل الخزائن ووحدات العرض والتخزين': 'Cabinetry, display & storage unit details',
    'تفاصيل الأبواب والنجارة والأعمال المعدنية': 'Door, joinery & metalwork details',
    'مخططات تنفيذية ومعمارية دقيقة لمشاريع بيربل': 'Precise architectural executive drawings by Purple',
    'ملف تنفيذي جاهز للمقاول وورش النجارة والكهرباء': 'Ready-to-build pack for contractors, joinery & MEP teams',

    /* Sketch to Reality */
    'من A إلى Z · من السكيتش للواقع': 'FROM A TO Z · SKETCH TO REALITY',
    'نصمم لك مكانًا': 'We design spaces',
    'يجذب الأنظار.': 'that turn heads.',
    'سواء كان مشروعك شركة تجارية أو صالة بيع أو سوبرماركت أو مولًا أو منزلًا خاصًا، نأخذك في رحلة واضحة تبدأ من أول خط قلم وتصل إلى صورة واقعية نهائية مطابقة لما يُنفَّذ على الأرض.': 'Whether your project is a commercial company, showroom, supermarket, mall or private residence, we guide you clearly from the first pencil line to a final photoreal image built exactly as designed.',
    'رسم سكيتش معماري يدوي لمبنى متعدد الاستخدامات': 'Architectural ink sketch of a mixed-use building',
    'الصورة الواقعية النهائية لنفس المبنى': 'Final photoreal image of the same building',
    '01 · سكيتش معماري': '01 · Sketch',
    '02 · الواقع النهائي': '02 · Reality',
    'اسحب للمقارنة بين السكيتش والواقع النهائي': 'Drag to compare sketch and final reality',
    'اسحب الخط أفقيًا للمقارنة بين الرسم الأولي والنتيجة الواقعية النهائية.': 'Drag the divider horizontally to compare the initial drawing with the final photoreal result.',
    'شركات تجارية': 'Commercial Firms',
    'صالات بيع': 'Showrooms',
    'سوبرماركت': 'Supermarkets',
    'مولات': 'Malls',

    /* Sectors */
    'القطاعات': 'Sectors',
    'خبرة تمتد عبر': 'Experience across',
    'كل أنواع المنشآت': 'every building type',
    'لكل فراغ اشتراطاته وحركته وهويته البصرية — من المسكن الهادئ إلى الصالة التجارية المزدحمة.': 'Every space carries its own codes, circulation and visual identity — from calm homes to busy commercial halls.',
    'المباني والمجمعات السكنية': 'Residential & Compounds',
    'فلل وعمارات ومجمعات بتخطيط يراعي الخصوصية والمساحة والتهوية الطبيعية.': 'Villas, apartment towers and compounds planned for privacy, space and natural ventilation.',
    'التجاري وصالات البيع والمولات': 'Commercial, Showrooms & Malls',
    'معارض وسوبرماركت ومولات ومكاتب بواجهات جاذبة للأنظار وتوزيع مبيعات ذكي.': 'Showrooms, supermarkets, malls and offices with magnetic façades and smart retail flow.',
    'الضيافة والفنادق': 'Hospitality & Hotels',
    'فنادق بوتيك ومقاهٍ ومنتجعات بتجربة حسية متكاملة تجمع الإضاءة والخامات.': 'Boutique hotels, cafés and resorts crafted as sensory journeys uniting light and materiality.',
    'المنشآت الصناعية': 'Industrial Facilities',
    'مصانع ومستودعات بهياكل معدنية اقتصادية ومسارات تشغيل ولوجستيات مدروسة.': 'Factories and warehouses with economical steel frames and streamlined logistics.',
    'الصحة والتعليم': 'Healthcare & Education',
    'عيادات ومراكز طبية ومدارس تلتزم بمعايير السلامة وسهولة الحركة والوصول.': 'Clinics, medical centers and schools built to strict safety and accessibility standards.',
    'الحدائق والمناظر الطبيعية': 'Gardens & Landscape',
    'ساحات خارجية وتراسات ومسطحات خضراء ومائية ترفع قيمة المشروع وجماله.': 'Plazas, terraces, greenery and water courts that elevate property beauty and value.',

    /* Projects */
    'مشاريع مختارة': 'Selected Works',
    'تصفية المشاريع': 'Filter projects',
    'الكل': 'All',
    'سكني': 'Residential',
    'تجاري': 'Commercial',
    'صناعي': 'Industrial',

    /* Case Study */
    'مشروع مميز': 'Featured Project',
    'دراسة حالة': 'Case Study',
    'دراسة حالة · 2025': 'CASE STUDY · 2025',
    'مبنى متعدد الاستخدامات بواجهة خشبية وزجاجية': 'Mixed-use building with timber and glass façade',
    'الواجهة الرئيسية بزعانف خشبية رأسية': 'Main façade with vertical timber louvers',
    'مبنى متعدد الاستخدامات': 'A mixed-use building',
    'بواجهة تتنفس.': 'with a façade that breathes.',
    'صممنا الواجهة بزعانف خشبية رأسية تحجب شمس الظهيرة وتسمح بدخول الضوء الطبيعي الناعم إلى الردهة المزدوجة، مع هيكل خرساني مرن يوفّر فراغات تجارية وإدارية قابلة لإعادة التقسيم.': 'Vertical timber louvers block harsh midday sun while guiding soft natural light into the double-height atrium, supported by a flexible concrete frame suited for adaptable retail and office floors.',
    'الموقع': 'Location',
    'المزة، دمشق': 'Mezzeh, Damascus',
    'المساحة المبنية': 'Built-up area',
    '4,800 م²': '4,800 m²',
    'مدة المشروع': 'Duration',
    '14 شهرًا': '14 months',
    'نطاق العمل': 'Scope',
    'تصميم · إنشائي · إشراف': 'Design · Structural · Supervision',
    'ابدأ مشروعك معنا': 'Start your project with us',

    /* Design Studio Lab */
    'استوديو التصميم الداخلي': 'Interior Design Lab',
    'الضوء والألوان': 'Light, Color',
    'والمنزل الذكي': '& Smart Living',
    'أقسام استوديو التصميم': 'Design studio tabs',
    'المنزل الذكي': 'Smart Home',
    'الضوء المعماري': 'Architectural Light',
    'رحلة الألوان Pantone': 'Pantone Color Journey',
    'الأثاث الخاص': 'Bespoke Furniture',
    'معاينة تفاعلية لمشاهد إضاءة المنزل الذكي': 'Interactive preview of smart-home lighting scenes',
    'المشهد:': 'Scene:',
    'نهاري طبيعي': 'Natural Day',
    'مسائي دافئ': 'Warm Evening',
    'سينمائي ليلي': 'Cinema Night',
    'الشدة:': 'Lux:',
    'الحرارة:': 'Temp:',
    'الستائر:': 'Blinds:',
    'مفتوحة 85%': '85% Open',
    'بيت يستجيب لوقتك ومزاجك.': 'A home attuned to your rhythm and mood.',
    'ندمج أنظمة المنزل الذكي من مرحلة المخطط الكهربائي: إضاءة متدرجة، ستائر آلية، تكييف مبرمج، وحساسات حضور وتوفير طاقة. جرّب تغيير مشهد الغرفة الآن:': 'We integrate smart automation from the electrical schematic onward: dimmable lighting, motorized blinds, climate schedules and occupancy sensors. Try switching the room scene now:',
    'تحكم موحد عبر الهاتف واللوحة الجدارية': 'Unified app & wall-panel control',
    'سيناريوهات إضاءة وتكييف وأمان': 'Lighting, climate & security scenes',
    'إدارة ستائر وزجاج وفق حركة الشمس': 'Sun-responsive blinds & shading',
    'ردهة مزدوجة الارتفاع مضاءة طبيعيًا بدرج نحتي': 'Sunlit double-height atrium with sculptural staircase',
    'الضوء أول خامة معمارية نرسم بها.': 'Light is the first material we design with.',
    'ندرس زاوية الشمس والظل في الصيف والشتاء، ثم نبني 4 طبقات إضاءة صناعية تُظهر جمال الملمس الحجري والخشبي دون وهج مزعج.': 'We study summer and winter sun paths, then layer four artificial lighting tiers that celebrate stone and wood textures without glare.',
    '01 · الضوء الطبيعي': '01 · Natural Daylight',
    'توجيه الفتحات والمناور والكاسرات الشمسية لتبريد الفراغ.': 'Orienting openings, skylights and louvers for passive comfort.',
    '02 · الإضاءة العامة الهادئة': '02 · Ambient Lighting',
    'توزيع متوازن يزيل البقع المظلمة ويبرز ارتفاع السقف.': 'Balanced distribution erasing dark corners and enhancing ceiling height.',
    '03 · الإضاءة الوظيفية': '03 · Task Lighting',
    'دقيقة لمناطق القراءة والمطابخ وعرض البضائع التجارية.': 'Precision illumination for reading, kitchens and retail displays.',
    '04 · الإضاءة التوجيهية (Accent)': '04 · Accent Lighting',
    'لإبراز النحت والدرج والأعمال الفنية والواجهات الليلية.': 'Spotlighting sculpture, staircases, art and dramatic night façades.',
    'اضغط على أي لون لنسخ رمز HEX': 'Click any swatch to copy its HEX code',
    'توزيع نسب الألوان': 'Color proportion bar',
    'مطبخ وأثاث مدمج مصمم خصيصًا من الحجر والبلوط': 'Custom built-in stone and oak kitchen and furniture',
    'أثاث يُصمَّم لبيتك وحده.': 'Furniture engineered for your home alone.',
    'بدل فرض قطع جاهزة على الفراغ، نصمم الخزائن والمطابخ والطاولات والوحدات المدمجة بما يطابق مساحتك وخاماتك وألوان مشروعك بدقة المليمتر.': 'Instead of forcing ready-made pieces into a room, we design wardrobes, kitchens, tables and built-ins to match your dimensions, finishes and palette to the millimeter.',
    'رفع مقاسات الفراغ ومسارات الحركة والتخزين.': 'Exact room measurements, circulation and storage mapping.',
    'اعتماد عينات الخشب الطبيعي والرخام والمعدن والأقمشة.': 'Selecting solid timber, marble, metal and upholstery samples.',
    'مخططات تفصيلية لورش النجارة والتنجيد والحدادة.': 'Shop drawings prepared for carpentry, metal and upholstery workshops.',
    'إشراف على التصنيع والتركيب النهائي بالموقع.': 'Quality supervision during fabrication and final on-site installation.',

    /* Schools */
    'ثقافة معمارية': 'Architectural Culture',
    'التي نستلهم روحها': 'Whose Spirit Inspires Us',
    'مقتطفات معرفية بسيطة عن أبرز سبع مدارس معمارية عالمية ومحلية وكيف توظّفها بيربل برؤية معاصرة.': 'Concise editorial notes on seven global and regional architectural schools and how Purple adapts them today.',
    'الألوان المميزة للمدرسة': 'Signature palette of this school',

    /* Gallery */
    'معرض الصور': 'Gallery',
    'تفاصيل تصنع الفرق': 'Details That Make the Difference',
    'عرض تراس ومسبح': 'Show terrace and pool',
    'تراس فيلا مع مسبح عند الغروب': 'Villa terrace with pool at twilight',
    'تراس ومسبح': 'Terrace & Pool',
    'عرض مطابخ عصرية': 'Show modern kitchens',
    'مطبخ عصري بجزيرة حجرية': 'Modern kitchen with stone island',
    'مطابخ عصرية': 'Modern Kitchens',
    'عرض أبراج وواجهات': 'Show towers and façades',
    'برج من الخرسانة والزجاج': 'Concrete and glass tower',
    'أبراج وواجهات': 'Towers & Façades',
    'عرض مساحات خارجية': 'Show outdoor spaces',
    'فناء مجمع سكني مع أشجار زيتون': 'Residential courtyard with olive trees',
    'مساحات خارجية': 'Outdoor Spaces',

    /* Process */
    'منهجيتنا · رحلة العميل': 'Process · Client Journey',
    'من السكيتش': 'From Sketch',
    'حتى تسليم المفتاح': 'to Final Handover',
    'مدد تقديرية لمرحلة التصميم (تتراوح حسب مساحة المشروع ونطاقه). اضغط على أي محطة لاستعراض مخرجاتها.': 'Indicative durations for the design phase (varies by project scale and scope). Click any milestone to inspect its deliverables.',

    /* Tools */
    'التقنيات': 'Technology',
    'أدوات اليوم': "Today's tools",
    'لمباني الغد': 'for tomorrow’s buildings',
    'نعتمد نمذجة معلومات البناء (BIM) في كل مشروع لنكشف التعارضات بين التخصصات قبل أن تصل إلى الموقع، فنوفّر الوقت والتكلفة.': 'We deploy Building Information Modelling (BIM) on every project to detect clashes between disciplines before they reach the site — saving time and budget.',
    'المخططات التنفيذية': 'Construction drawings',
    'نمذجة BIM': 'BIM modelling',
    'تحليل المباني': 'Building analysis',
    'البلاطات والأساسات': 'Slabs & foundations',
    'كشف التعارضات': 'Clash detection',
    'الجدولة الزمنية': 'Scheduling',

    /* Why Purple */
    'معاييرنا': 'Our Standards',
    'لماذا بيربل؟': 'Why Purple?',
    'ثلاثة مبادئ تحكم عملنا مع كل عميل، من أول مكالمة حتى تسليم المشروع.': 'Three commitments that govern every project, from first call to final handover.',
    'التزام صارم بالمواعيد': 'Strict On-Time Delivery',
    'جداول زمنية واضحة وتقارير متابعة أسبوعية تعرف منها موقع مشروعك خطوة بخطوة.': 'Clear timelines and weekly progress updates showing exactly where your project stands.',
    'شفافية في الكميات والتكلفة': 'Transparent Quantities & Cost',
    'جداول كميات مفصلة وبنود مسعّرة مسبقًا، بلا مفاجآت في الفاتورة النهائية.': 'Detailed BOQs and pre-priced line items — zero surprises on the final invoice.',
    'تصميم متكامل بلا تشتت': 'One Unified Vision',
    'معماري وإنشائي وداخلي وأثاث وكهرباء وميكانيكا في مكتب واحد، برؤية متناسقة ومسؤولية واضحة.': 'Architecture, structure, interiors, furniture and MEP under one roof with clear accountability.',

    /* Team */
    'فريق بيربل للعمران في موقع العمل': 'Purple Urbanism team on site',
    'الفريق': 'Team',
    '60 مهندسًا وفنيًا': '60 engineers & technicians',
    'في خدمة مشروعك.': 'at your project’s service.',
    'فريقنا يجمع الخبرة الميدانية بالتخصص الدقيق، ويعمل بتكامل كامل على الكودات الهندسية وبرامج النمذجة الحديثة.': 'Our team blends field mastery with specialist disciplines, working seamlessly across engineering codes and modern modelling tools.',
    'مهندسون معماريون ومصممو ديكور': 'Architects & interior designers',
    'مهندسون إنشائيون وتخطيط': 'Structural & urban engineers',
    'مهندسو كهرباء وميكانيكا ومنزل ذكي': 'MEP & smart-home engineers',
    'مهندسو موقع ومشرفون': 'Site engineers & supervisors',

    /* Talented Engineers Corner */
    'ركن المهندسين الموهوبين': 'Talented Engineers Corner',
    'مساحة مفتوحة': 'An open space',
    'للموهوبين والموهوبات.': 'for gifted engineers.',
    'نؤمن أن الأفكار المعمارية الاستثنائية تولد من عقول شغوفة. إذا كنت مهندسًا أو مهندسة تمتلك موهبة حقيقية في العمارة أو الديكور أو التصميم الإنشائي أو الإظهار ثلاثي الأبعاد، يسعدنا استقبال أعمالك والتعاون معك.': 'Extraordinary architecture is born from passionate minds. If you are a talented male or female engineer in architecture, interiors, structural design or 3D visualization, we welcome your portfolio.',
    'معماري ومخطط مدن': 'Architect & Urban Planner',
    'مفاهيم · واجهات · BIM': 'Concepts · Façades · BIM',
    'تصميم داخلي وأثاث': 'Interior & Furniture Designer',
    'مساحات · خامات · ألوان': 'Spaces · Materials · Color',
    'هندسة إنشائية وتنفيذ': 'Structural & Site Engineer',
    'حسابات · إشراف · موقع': 'Calculations · Supervision · Site',
    'إظهار معماري 3D': '3D Architectural Visualizer',
    'لقطات واقعية · أنيميشن': 'Photoreal Stills · Animation',
    'أرسل ملف أعمالك': 'Submit Your Portfolio',
    'الاسم الكامل': 'Full name',
    'اسمك الكامل': 'Your full name',
    'التخصص': 'Discipline',
    'هندسة معمارية': 'Architecture',
    'هندسة إنشائية': 'Structural Engineering',
    'كهرباء / منزل ذكي': 'Electrical / Smart Home',
    'سنوات الخبرة': 'Years of experience',
    'مثال: 3 سنوات': 'e.g. 3 years',
    'رابط البورتفوليو (Behance / Drive / LinkedIn)': 'Portfolio URL (Behance / Drive / LinkedIn)',
    'نبذة مختصرة': 'Short note',
    'أخبرنا عن أقوى مشروع عملت عليه': 'Tell us about your strongest project',
    'إرسال عبر واتساب': 'Send via WhatsApp',

    /* FAQ */
    'الأسئلة الشائعة': 'FAQ',
    'قبل أن تبدأ': 'Before You Start',

    /* Contact */
    'تواصل معنا': 'Contact Us',
    'لديك مشروع؟': 'Have a project?',
    'لنبدأ بالحديث.': "Let's start talking.",
    'شاركنا فكرتك أو المساحة التي تريد تصميمها، وسنتواصل معك لتحديد جلسة استشارية أولية في مكتبنا أو عن بُعد.': 'Share your idea or the space you want to design, and we will schedule an initial consultation at our studio or online.',
    'الهاتف': 'Phone',
    'البريد': 'Email',
    'العنوان': 'Address',
    'المزة، بناء الكوين سنتر، دمشق، سوريا': 'Queen Center Building, Mezzeh, Damascus, Syria',
    'المواعيد': 'Hours',
    'السبت – الخميس، 9 ص – 6 م': 'Sat – Thu, 9 AM – 6 PM',
    'الاسم': 'Name',
    'رقم الهاتف أو واتساب': 'Phone or WhatsApp',
    'نوع الخدمة': 'Service type',
    'تصميم معماري خارجي': 'Exterior architectural design',
    'تصميم داخلي وأثاث خاص': 'Interior & bespoke furniture',
    'تخطيط مدن ومجمعات': 'Urban & compound planning',
    'تصميم مناظر طبيعية': 'Landscape design',
    'المنزل الذكي والإضاءة': 'Smart home & lighting',
    'تصميم إنشائي': 'Structural design',
    'إشراف وتنفيذ وإدارة مشاريع': 'Supervision, build & PM',
    'المساحة التقريبية (م²)': 'Approx. area (m²)',
    'مثال: 250': 'e.g. 250',
    'تفاصيل المشروع': 'Project details',
    'صف لنا المشروع أو عدد الغرف أو طبيعة النشاط التجاري': 'Describe the project, rooms or commercial concept',
    'إرسال بالبريد': 'Send via Email',

    /* Footer */
    'روابط سريعة': 'Quick Links',
    'تخصصاتنا': 'Disciplines',
    'عمارة خارجية وداخلية': 'Exterior & Interior',
    'الأثاث الخاص و Pantone': 'Bespoke Furniture & Pantone',
    'مناظر طبيعية وإشراف': 'Landscape & Supervision',
    'المكتب الرئيسي': 'Head Office',
    '© 2026 بيربل للعمران والاستشارات الهندسية. جميع الحقوق محفوظة.': '© 2026 Purple Urbanism & Engineering. All rights reserved.',
    'نهتم بأن نصمم لك مكانًا يجذب الأنظار — من السكيتش الأول وحتى التسليم النهائي.': 'We design spaces that turn heads — from the first sketch to final handover.',
    'العودة للأعلى': 'Back to top',

    /* Modal & floating */
    'إغلاق': 'Close',
    'السابق': 'Previous',
    'التالي': 'Next',
    'اطلب مشروعًا مشابهًا': 'Request a Similar Project',
    'تواصل معنا عبر واتساب': 'Contact us on WhatsApp'
  };

  const ATTRS = ['placeholder', 'alt', 'aria-label', 'title'];

  function walkStatic(lang) {
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode: (n) => {
        const tag = n.parentNode && n.parentNode.nodeName;
        if (tag === 'SCRIPT' || tag === 'STYLE') return NodeFilter.FILTER_REJECT;
        if (n.parentNode && n.parentNode.closest && n.parentNode.closest('#preloader,#mq,#sv,#pg,#case-thumbs,#pan-tabs,#pan-grid,#school-tabs,#pr,#tl-detail,#fq')) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    let node;
    while ((node = walker.nextNode())) {
      const raw = node.nodeValue;
      const key = raw.trim();
      if (!key) continue;
      if (node._ar === undefined && D[key] !== undefined) node._ar = key;
      if (node._ar !== undefined) {
        node.nodeValue = raw.replace(key, lang === 'en' ? D[node._ar] : node._ar);
      }
    }

    document.querySelectorAll('[placeholder],[alt],[aria-label],[title]').forEach((el) => {
      if (el.closest && el.closest('#pg,#case-thumbs,#pan-bar')) return;
      ATTRS.forEach((attr) => {
        if (!el.hasAttribute(attr)) return;
        const prop = '_ar_' + attr;
        const val = el.getAttribute(attr);
        if (el[prop] === undefined && D[val] !== undefined) el[prop] = val;
        if (el[prop] !== undefined) el.setAttribute(attr, lang === 'en' ? D[el[prop]] : el[el[prop]]);
      });
    });
  }

  function setLang(l, updateUrl) {
    const target = l === 'en' ? 'en' : 'ar';
    const h = document.documentElement;
    h.lang = target;
    h.dir = target === 'en' ? 'ltr' : 'rtl';
    document.body.classList.toggle('en', target === 'en');
    document.title = target === 'en' ? EN_TITLE : AR_TITLE;
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute('content', target === 'en' ? EN_DESC : AR_DESC);
    walkStatic(target);
    try { localStorage.setItem('lang', target); } catch (e) {}
    if (updateUrl && window.history && history.replaceState) {
      const u = new URL(location.href);
      if (target === 'en') u.searchParams.set('lang', 'en');
      else u.searchParams.delete('lang');
      history.replaceState(null, '', u.toString());
    }
    window.dispatchEvent(new CustomEvent('langchange', { detail: target }));
  }

  document.querySelectorAll('[data-lang-toggle]').forEach((btn) => {
    btn.addEventListener('click', () => setLang(document.documentElement.lang === 'en' ? 'ar' : 'en', true));
  });

  let saved = 'ar';
  try { saved = localStorage.getItem('lang') || 'ar'; } catch (e) {}
  const q = new URLSearchParams(location.search).get('lang');
  if (q === 'en' || q === 'ar') saved = q;
  if (saved === 'en') setLang('en', false);
})();
