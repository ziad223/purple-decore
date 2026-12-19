(function () {
  'use strict';

  const WA = '963932222841';
  const EMAIL = 'hello@purpleartagency.net';
  const $ = (id) => document.getElementById(id);
  const lang = () => (document.documentElement.lang === 'en' ? 'en' : 'ar');
  const T = (o) => (typeof o === 'string' ? o : o[lang()] || o.ar);

  /* ---------- DATA ---------- */
  const MARQUEE = [
    { ar: 'نصمم لك مكانًا يجذب الأنظار', en: 'Spaces Designed to Turn Heads' },
    { ar: 'من السكيتش للصورة الواقعية', en: 'From Sketch to Reality' },
    { ar: 'تخطيط مدن ومجمعات', en: 'Urban & Compound Planning' },
    { ar: 'عمارة خارجية وداخلية', en: 'Exterior & Interior Architecture' },
    { ar: 'المنزل الذكي', en: 'Smart Home' },
    { ar: 'أثاث خاص حسب الطلب', en: 'Bespoke Furniture' },
    { ar: 'مناظر طبيعية', en: 'Landscape Design' },
    { ar: 'PURPLE', en: 'PURPLE' }
  ];

  const EXTRA_SERVICES = [
    { n: '05', t: { ar: 'تصميم المناظر الطبيعية', en: 'Landscape Architecture' }, d: { ar: 'حدائق وساحات وممرات مائية وخضراء تتناغم مع الكتلة المعمارية والمناخ.', en: 'Gardens, plazas, water features and pathways harmonized with the architecture and climate.' } },
    { n: '06', t: { ar: 'استشارات تصميمية', en: 'Design Consultations' }, d: { ar: 'دراسات جدوى وفحص مواقع وتوجيه معماري وهندسي قبل البدء بالبناء.', en: 'Feasibility studies, site evaluations and architectural guidance before construction begins.' } },
    { n: '07', t: { ar: 'إدارة المشاريع', en: 'Project Management' }, d: { ar: 'تخطيط وجدولة وضبط الجودة والتكلفة عبر تقارير متابعة دورية واضحة.', en: 'Planning, scheduling, cost and quality control with clear periodic progress reports.' } },
    { n: '08', t: { ar: 'الكميات والمقايسات', en: 'Quantities & Estimates' }, d: { ar: 'حصر كميات دقيق وجداول بنود مسعّرة تمنع المفاجآت المالية أثناء التنفيذ.', en: 'Accurate quantity take-offs and priced bills of quantities that prevent budget surprises.' } }
  ];

  const PROJECTS = [
    {
      id: 'p1', img: 'images/p1.webp', cat: 'res',
      t: { ar: 'فيلا سكنية فاخرة', en: 'Luxury Private Villa' },
      sub: { ar: 'تصميم خارجي وتنفيذ', en: 'Exterior Design & Build' },
      loc: { ar: 'دمشق، سوريا', en: 'Damascus, Syria' },
      area: { ar: '680 م²', en: '680 m²' },
      year: '2025',
      service: 'arch',
      desc: { ar: 'كتلة معمارية معاصرة توازن بين الخصوصية والانفتاح على الحديقة عبر فتحات زجاجية عميقة وإضاءة مسائية دافئة.', en: 'A contemporary residence balancing privacy with garden openness through deep glazing and warm dusk lighting.' },
      tags: [{ ar: 'عمارة خارجية', en: 'Exterior' }, { ar: 'إضاءة معمارية', en: 'Lighting' }, { ar: 'مناظر طبيعية', en: 'Landscape' }]
    },
    {
      id: 'p2', img: 'images/p2.webp', cat: 'com',
      t: { ar: 'مجمع تجاري وصالات عرض', en: 'Commercial Complex & Showrooms' },
      sub: { ar: 'تصميم معماري يجذب الأنظار', en: 'Statement Commercial Architecture' },
      loc: { ar: 'دمشق، سوريا', en: 'Damascus, Syria' },
      area: { ar: '3,400 م²', en: '3,400 m²' },
      year: '2025',
      service: 'arch',
      desc: { ar: 'واجهة بكاسرات شمسية برونزية رأسية تصنع حضورًا بصريًا لافتًا للشركات التجارية وصالات البيع مع حركة زوار مدروسة.', en: 'Vertical bronze louvers shape a bold street presence for showrooms and commercial brands with intuitive visitor circulation.' },
      tags: [{ ar: 'صالات بيع', en: 'Showrooms' }, { ar: 'مجمع تجاري', en: 'Retail' }, { ar: 'واجهات', en: 'Façade' }]
    },
    {
      id: 'p3', img: 'images/p3.webp', cat: 'res',
      t: { ar: 'صالة معيشة بأثاث خاص', en: 'Bespoke Living Interior' },
      sub: { ar: 'تصميم داخلي وتشطيب كامل', en: 'Interior Design & Full Fit-out' },
      loc: { ar: 'المزة، دمشق', en: 'Mezzeh, Damascus' },
      area: { ar: '240 م²', en: '240 m²' },
      year: '2024',
      service: 'int',
      desc: { ar: 'تكسيات بلوط مضلّع وأرضيات خشبية بنقشة هيرينغبون وطاولة حجر طبيعي مصممة خصيصًا لتتفاعل مع ضوء النهار الناعم.', en: 'Fluted oak paneling, herringbone wood floors and a custom stone table composed to capture diffused natural daylight.' },
      tags: [{ ar: 'أثاث خاص', en: 'Bespoke Furniture' }, { ar: 'تشطيب فاخر', en: 'Fit-out' }, { ar: 'ألوان هادئة', en: 'Palette' }]
    },
    {
      id: 'p4', img: 'images/p4.webp', cat: 'ind',
      t: { ar: 'منشأ معدني وهيكلي', en: 'Structural Steel Facility' },
      sub: { ar: 'تصميم إنشائي وإشراف', en: 'Structural Design & Supervision' },
      loc: { ar: 'ريف دمشق، سوريا', en: 'Rural Damascus, Syria' },
      area: { ar: '5,200 م²', en: '5,200 m²' },
      year: '2024',
      service: 'struct',
      desc: { ar: 'هيكل فولاذي ببحور واسعة يوفّر مرونة تشغيلية عالية مع حسابات دقيقة تخفّض استهلاك الفولاذ دون التنازل عن معاملات الأمان.', en: 'Wide-span steel framing offering high operational flexibility with optimized tonnage and full structural safety compliance.' },
      tags: [{ ar: 'إنشائي', en: 'Structural' }, { ar: 'فولاذ', en: 'Steel' }, { ar: 'إشراف', en: 'Supervision' }]
    },
    {
      id: 'p5', img: 'images/p5.webp', cat: 'com',
      t: { ar: 'بهو مبنى إداري', en: 'Corporate HQ Lobby' },
      sub: { ar: 'تصميم داخلي وتنفيذ', en: 'Interior Design & Delivery' },
      loc: { ar: 'المزة، دمشق', en: 'Mezzeh, Damascus' },
      area: { ar: '420 م²', en: '420 m²' },
      year: '2025',
      service: 'int',
      desc: { ar: 'رخام متناظر مع شرائح جوز خشبية وأرضيات تيرازو تصوغ استقبالًا رسميًا يعبّر عن هوية المؤسسة من اللحظة الأولى.', en: 'Book-matched marble, slatted walnut and terrazzo floors form a refined welcome aligned with corporate identity.' },
      tags: [{ ar: 'إداري', en: 'Corporate' }, { ar: 'رخام وخشب', en: 'Materiality' }, { ar: 'إضاءة', en: 'Lighting' }]
    },
    {
      id: 'p6', img: 'images/p6.webp', cat: 'res',
      t: { ar: 'تخطيط مجمع وأبراج سكنية', en: 'Residential Tower Compound' },
      sub: { ar: 'تخطيط مدن ومجمعات', en: 'Urban & Compound Planning' },
      loc: { ar: 'دمشق، سوريا', en: 'Damascus, Syria' },
      area: { ar: '18,000 م²', en: '18,000 m²' },
      year: '2024',
      service: 'urban',
      desc: { ar: 'تخطيط عمراني يوزّع الأبراج حول ساحات خضراء ومسارات مشاة مترابطة لتحسين التهوية الطبيعية وخصوصية الوحدات.', en: 'A masterplan organizing towers around landscaped courts and pedestrian spines to maximize airflow and privacy.' },
      tags: [{ ar: 'تخطيط مجمعات', en: 'Masterplan' }, { ar: 'سكني', en: 'Residential' }, { ar: 'ساحات خضراء', en: 'Landscape' }]
    },
    {
      id: 'p7', img: 'images/p7.webp', cat: 'com',
      t: { ar: 'استقبال فندق بوتيك', en: 'Boutique Hotel Reception' },
      sub: { ar: 'ضيافة وتصميم داخلي', en: 'Hospitality & Interiors' },
      loc: { ar: 'دمشق القديمة، سوريا', en: 'Old Damascus, Syria' },
      area: { ar: '360 م²', en: '360 m²' },
      year: '2024',
      service: 'int',
      desc: { ar: 'جدران حجرية دافئة وكونتر جوز مخصص وإضاءة مخفية تمنح الزائر تجربة ضيافة هادئة بلمسة شرقية معاصرة.', en: 'Textured limestone walls, custom walnut millwork and concealed warm lighting evoke contemporary Eastern hospitality.' },
      tags: [{ ar: 'ضيافة', en: 'Hospitality' }, { ar: 'أثاث خاص', en: 'Custom Millwork' }, { ar: 'ضوء دافئ', en: 'Warm Light' }]
    },
    {
      id: 'p8', img: 'images/p8.webp', cat: 'ind',
      t: { ar: 'مصنع ومستودعات حديثة', en: 'Modern Factory & Warehouse' },
      sub: { ar: 'تصميم وتنفيذ متكامل', en: 'Turnkey Design & Build' },
      loc: { ar: 'عدرا الصناعية، سوريا', en: 'Adra Industrial City, Syria' },
      area: { ar: '6,500 م²', en: '6,500 m²' },
      year: '2023',
      service: 'sup',
      desc: { ar: 'توزيع مدروس لأرصفة التحميل والإضاءة العلوية الطبيعية يرفع كفاءة التشغيل ويخفض استهلاك الطاقة اليومي.', en: 'Smart loading-bay sequencing and clerestory daylighting elevate operational throughput while cutting energy use.' },
      tags: [{ ar: 'صناعي', en: 'Industrial' }, { ar: 'تنفيذ', en: 'Execution' }, { ar: 'توفير طاقة', en: 'Daylighting' }]
    }
  ];

  const CASE_MEDIA = [
    { src: 'images/feat1.webp', w: 1280, h: 720, cap: { ar: 'الواجهة الرئيسية بزعانف خشبية رأسية', en: 'Main façade with vertical timber louvers' }, alt: { ar: 'مبنى متعدد الاستخدامات بواجهة خشبية وزجاجية', en: 'Mixed-use building with timber and glass façade' } },
    { src: 'images/feat2.webp', w: 864, h: 1152, cap: { ar: 'تفصيل زاوية الواجهة والظلال المعمارية', en: 'Façade corner reveal and shadow articulation' }, alt: { ar: 'تفصيل معماري لزاوية الواجهة', en: 'Architectural detail of the façade corner' } },
    { src: 'images/feat3.webp', w: 1152, h: 864, cap: { ar: 'البهو المزدوج والدرج النحتي بإضاءة طبيعية', en: 'Double-height atrium and sculptural staircase' }, alt: { ar: 'ردهة مضاءة بدرج نحتي من الخرسانة والخشب', en: 'Sunlit atrium with concrete and oak sculptural staircase' } }
  ];

  const PROCESS = [
    {
      when: { ar: 'اليوم 1 – 3', en: 'Day 1 – 3' },
      t: { ar: 'الدراسة والمعاينة', en: 'Brief & Site Study' },
      d: { ar: 'تحليل الأرض أو الفراغ وفهم طبيعة الاستخدام والميزانية والأهداف.', en: 'Analyzing the plot or space, functional goals, brand identity and target budget.' },
      out: [{ ar: 'زيارة موقع ورفع قياسات', en: 'Site visit & survey' }, { ar: 'ملخص متطلبات وهوية', en: 'Design brief' }, { ar: 'خارطة زمنية أولية', en: 'Initial roadmap' }]
    },
    {
      when: { ar: 'الأسبوع 1 – 2', en: 'Week 1 – 2' },
      t: { ar: 'السكيتش والفكرة', en: 'Sketch & Concept' },
      d: { ar: 'رسومات أولية وحلول توزيع جريئة تحول الرؤية إلى تكوين واضح.', en: 'Hand sketches and spatial studies shaping the core architectural concept.' },
      out: [{ ar: 'مخططات توزيع بديلة', en: 'Concept floorplans' }, { ar: 'سكيتش كتل وواجهات', en: 'Massing sketches' }, { ar: 'دراسة حركة الزوار', en: 'Circulation study' }]
    },
    {
      when: { ar: 'الأسبوع 3 – 5', en: 'Week 3 – 5' },
      t: { ar: 'التصميم ثلاثي الأبعاد', en: '3D & Realism' },
      d: { ar: 'لقطات واقعية واختيار خامات وألوان Pantone قبل بدء أي عمل بالموقع.', en: 'Photoreal renders, material boards and Pantone palettes prior to construction.' },
      out: [{ ar: 'لقطات واقعية 3D', en: 'Photoreal renders' }, { ar: 'لوحة خامات وألوان Pantone', en: 'Material & Pantone board' }, { ar: 'دراسة إضاءة وأثاث خاص', en: 'Lighting & bespoke specs' }]
    },
    {
      when: { ar: 'الأسبوع 6 – 8', en: 'Week 6 – 8' },
      t: { ar: 'المخططات والتنفيذ', en: 'BIM & BOQ' },
      d: { ar: 'مخططات تنفيذية كاملة وجداول كميات مسعّرة تمنع الأخطاء والمفاجآت بالموقع.', en: 'Complete BIM drawings and priced BOQs eliminating clashes and cost surprises.' },
      out: [{ ar: 'ملف BIM ومخططات تنفيذية', en: 'BIM drawing set' }, { ar: 'جداول كميات ومقايسات', en: 'Itemized BOQ' }, { ar: 'تفاصيل كهرباء ومنزل ذكي', en: 'MEP & smart-home plans' }]
    },
    {
      when: { ar: 'التنفيذ والتسليم', en: 'Build & Handover' },
      t: { ar: 'الإشراف والتسليم', en: 'Supervision & Care' },
      d: { ar: 'إشراف ميداني يومي وفحص نهائي وتشغيل الإضاءة والمنزل الذكي بضمان ومتابعة.', en: 'Daily site supervision, final inspection and smart-system commissioning with warranty.' },
      out: [{ ar: 'تقارير متابعة أسبوعية', en: 'Weekly site reports' }, { ar: 'فحص جودة وتشغيل الأنظمة', en: 'QA & commissioning' }, { ar: 'تسليم المفتاح وضمان', en: 'Handover & support' }]
    }
  ];

  const PANTONE = [
    {
      id: 'bed', label: { ar: 'غرف النوم الهادئة', en: 'Serene Bedrooms' },
      desc: { ar: 'توازن لوني ناعم يخفض الإجهاد البصري ويمنح الغرفة عمقًا ودفئًا مع الإضاءة الليلية.', en: 'Soft tonal balance designed to lower visual noise and create calm warmth under night lighting.' },
      colors: [
        { code: 'PANTONE 13-1105', name: { ar: 'حجر دافئ', en: 'Warm Sand' }, hex: '#E6DDD0', pct: 45 },
        { code: 'PANTONE 15-4306', name: { ar: 'غبار اللافندر', en: 'Muted Lilac' }, hex: '#B8A8BA', pct: 25 },
        { code: 'PANTONE 17-1210', name: { ar: 'رمادي كشمير', en: 'Taupe Stone' }, hex: '#8F817B', pct: 20 },
        { code: 'PANTONE 19-3617', name: { ar: 'باذنجاني عميق', en: 'Deep Plum' }, hex: '#3D2C45', pct: 10 }
      ]
    },
    {
      id: 'nat', label: { ar: 'غرف الطبيعة', en: 'Nature Rooms' },
      desc: { ar: 'ألوان مستمدة من الزيتون والصلصال والكتان الطبيعي، مثالية لغرف المعيشة والحدائق الداخلية.', en: 'Tones drawn from olive leaf, clay and raw linen — ideal for living areas and biophilic rooms.' },
      colors: [
        { code: 'PANTONE 12-0703', name: { ar: 'كتان نقي', en: 'Raw Linen' }, hex: '#EAE5D9', pct: 40 },
        { code: 'PANTONE 16-0213', name: { ar: 'أخضر زيتوني هادئ', en: 'Sage Olive' }, hex: '#8C947C', pct: 30 },
        { code: 'PANTONE 17-1327', name: { ar: 'طين محروق', en: 'Terracotta Clay' }, hex: '#A9785D', pct: 20 },
        { code: 'PANTONE 19-0419', name: { ar: 'جوز داكن', en: 'Dark Walnut' }, hex: '#3D372F', pct: 10 }
      ]
    },
    {
      id: 'com', label: { ar: 'صالات العرض التجارية', en: 'Commercial Showrooms' },
      desc: { ar: 'تباين راقٍ يلفت النظر من الشارع ويوجه عين الزائر نحو المنتجات دون فوضى بصرية.', en: 'High-contrast pairings built to pull street attention and frame products without clutter.' },
      colors: [
        { code: 'PANTONE 11-0602', name: { ar: 'أبيض معماري', en: 'Chalk White' }, hex: '#F3F1EE', pct: 45 },
        { code: 'PANTONE 19-3908', name: { ar: 'فحمي مطفي', en: 'Matte Charcoal' }, hex: '#28262C', pct: 25 },
        { code: 'PANTONE 18-3531', name: { ar: 'أرجواني بيربل', en: 'Purple Signature' }, hex: '#6D3FB0', pct: 15 },
        { code: 'PANTONE 16-1324', name: { ar: 'برونز مصقول', en: 'Brushed Bronze' }, hex: '#9A7853', pct: 15 }
      ]
    },
    {
      id: 'dam', label: { ar: 'العمارة الدمشقية العصرية', en: 'Modern Damascene' },
      desc: { ar: 'إعادة قراءة الأبلق الدمشقي والياسمين والنحاس المعتّق بنسب معمارية هادئة ومعاصرة.', en: 'A calm contemporary reading of Damascene ablaq stone, jasmine white and aged brass.' },
      colors: [
        { code: 'PANTONE 12-0104', name: { ar: 'حجر أبيض شامي', en: 'Jasmine Limestone' }, hex: '#EDE8DF', pct: 40 },
        { code: 'PANTONE 19-3911', name: { ar: 'بازلت أبلق', en: 'Basalt Ablaq' }, hex: '#353238', pct: 25 },
        { code: 'PANTONE 17-1044', name: { ar: 'نحاس قديم', en: 'Aged Brass' }, hex: '#A8824B', pct: 20 },
        { code: 'PANTONE 18-4116', name: { ar: 'أزرق بحيرة', en: 'Courtyard Tile' }, hex: '#49687D', pct: 15 }
      ]
    }
  ];

  const SCHOOLS = [
    {
      id: 'it',
      name: { ar: 'المدرسة الإيطالية', en: 'Italian School' },
      era: { ar: 'التوازن · الرخام · النِسب الذهبية', en: 'Proportion · Marble · Classical Calm' },
      body: { ar: 'تقوم على النِسب الدقيقة والأقواس الرشيقة وحوار الرخام الطبيعي مع الضوء المباشر. توظفها بيربل في المداخل الرسمية والواجهات الحجرية والأثاث النحيف.', en: 'Defined by harmonious ratios, graceful arches and marble playing against clear daylight. Purple applies its discipline to refined entries, stone façades and sculptural furniture.' },
      mats: [{ ar: 'رخام كالاكاتا', en: 'Calacatta marble' }, { ar: 'جوز إيطالي', en: 'Italian walnut' }, { ar: 'ترافرتين', en: 'Travertine' }],
      sw: ['#EDE7DE', '#B9A389', '#6B5642', '#26211F'],
      svg: '<svg viewBox="0 0 240 160" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M20 140h200M30 140V70M210 140V70M22 70h196M22 58h196M35 58L120 20l85 38"/><path d="M55 140V96a20 20 0 0 1 40 0v44M100 140V96a20 20 0 0 1 40 0v44M145 140V96a20 20 0 0 1 40 0v44"/><circle cx="120" cy="43" r="6" stroke="#c9afe8"/></svg>'
    },
    {
      id: 'es',
      name: { ar: 'المدرسة الإسبانية', en: 'Spanish School' },
      era: { ar: 'الفناء · الدفء · الأقواس الأندلسية', en: 'Courtyards · Terracotta · Andalusian Arches' },
      body: { ar: 'تجمع بين دفء التيراكوتا والجبس الأبيض والأقواس الأندلسية مع أفنية داخلية مظللة تلطف المناخ. نستلهمها في الفلل الساحلية والمنتجعات والحدائق.', en: 'Pairs sun-baked terracotta and white lime plaster with horseshoe arches and shaded courtyards. An ideal influence for coastal villas, resorts and garden terraces.' },
      mats: [{ ar: 'تيراكوتا', en: 'Terracotta' }, { ar: 'جير أبيض', en: 'Lime plaster' }, { ar: 'خزف ملوّن', en: 'Zellige tile' }],
      sw: ['#F2ECE1', '#B96F4B', '#4C6459', '#3B2822'],
      svg: '<svg viewBox="0 0 240 160" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M24 140h192M40 140V56h160v84M32 56h176M36 56l10-18h148l10 18"/><path d="M90 140v-38c0-20 12-30 30-30s30 10 30 30v38"/><path d="M84 102c-8-18 8-40 36-40s44 22 36 40" stroke="#c9afe8"/><path d="M52 100v20h20v-20zM168 100v20h20v-20z"/></svg>'
    },
    {
      id: 'fr',
      name: { ar: 'المدرسة الفرنسية', en: 'French School' },
      era: { ar: 'التناظر · البواكي · القوالب الجصية', en: 'Symmetry · Moldings · Parisian Poise' },
      body: { ar: 'تتميّز بالتناظر الكلاسيكي والأسقف العالية والقوالب الجصية الرقيقة مع الأرضيات الخشبية المتداخلة. نكيّفها بنسخة حديثة هادئة بعيدة عن المبالغة.', en: 'Recognized for crisp symmetry, tall ceilings, delicate boiserie moldings and parquet floors. We reinterpret it with restrained modern proportions free of excess.' },
      mats: [{ ar: 'خشب بلوط', en: 'Parquet oak' }, { ar: 'بوازي جصي', en: 'Boiserie plaster' }, { ar: 'نحاس مطفي', en: 'Matte brass' }],
      sw: ['#F4F0E9', '#D6CCBE', '#7A7578', '#2F2C38'],
      svg: '<svg viewBox="0 0 240 160" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M24 140h192M36 140V56l20-30h128l20 30v84M30 56h180M96 26v30M144 26v30"/><rect x="52" y="72" width="24" height="54"/><rect x="108" y="72" width="24" height="54"/><rect x="164" y="72" width="24" height="54"/><path d="M46 108h36M102 108h36M158 108h36" stroke="#c9afe8"/><circle cx="120" cy="40" r="8"/></svg>'
    },
    {
      id: 'en',
      name: { ar: 'المدرسة الإنجليزية', en: 'English School' },
      era: { ar: 'الرصانة · النوافذ الواسعة · الأخشاب الداكنة', en: 'Heritage · Bay Windows · Crafted Wood' },
      body: { ar: 'تجمع بين الدفء الرصين والمكتبات الخشبية ونوافذ الإطلالات العريضة والتفاصيل الجورجية المتوازنة. مثالية للمكاتب التنفيذية وغرف المعيشة الهادئة.', en: 'Combines understated warmth, timber libraries, expansive bay windows and Georgian order — ideal for executive offices and timeless family living rooms.' },
      mats: [{ ar: 'طوب كلاسيكي', en: 'Heritage brick' }, { ar: 'سنديان مدخّن', en: 'Smoked oak' }, { ar: 'مخمل أخضر', en: 'Forest velvet' }],
      sw: ['#EAE4DC', '#7E4A3B', '#2F463D', '#232024'],
      svg: '<svg viewBox="0 0 240 160" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M20 140h200M34 140V46l86-22 86 22v94M28 46h184"/><rect x="54" y="64" width="34" height="44"/><line x1="71" y1="64" x2="71" y2="108"/><line x1="54" y1="86" x2="88" y2="86"/><rect x="152" y="64" width="34" height="44"/><line x1="169" y1="64" x2="169" y2="108"/><line x1="152" y1="86" x2="186" y2="86"/><path d="M104 140V84a16 16 0 0 1 32 0v56" stroke="#c9afe8"/></svg>'
    },
    {
      id: 'or',
      name: { ar: 'المدرسة الشرقية', en: 'Eastern / Oriental School' },
      era: { ar: 'المشربية · الضوء المفلتر · الهندسة', en: 'Mashrabiya · Filtered Light · Geometry' },
      body: { ar: 'تحوّل الشمس القوية إلى ظلال هندسية شاعرية عبر المشربيات والشاشات المخرّمة، مما يحقق الخصوصية والتبريد الطبيعي بجمالية عالية.', en: 'Transforms harsh sun into poetic geometric shadows through mashrabiya screens — achieving privacy, passive cooling and unmistakable cultural identity.' },
      mats: [{ ar: 'خشب مخرّم', en: 'Carved lattice' }, { ar: 'نحاس منقوش', en: 'Engraved brass' }, { ar: 'حجر رملي', en: 'Sandstone' }],
      sw: ['#ECE2D2', '#C59A5E', '#4F354D', '#1F1624'],
      svg: '<svg viewBox="0 0 240 160" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M30 140h180M44 140V36h152v104M72 140V76c0-24 22-38 48-38s48 14 48 38v64"/><path d="M120 52l22 22-22 22-22-22zM120 74l22 22-22 22-22-22z" stroke="#c9afe8"/><line x1="90" y1="74" x2="150" y2="74"/><line x1="120" y1="52" x2="120" y2="124"/></svg>'
    },
    {
      id: 'eg',
      name: { ar: 'العمارة المصرية', en: 'Egyptian Architecture' },
      era: { ar: 'الكتلة · الأعمدة · الخلود الهندسي', en: 'Monolith · Columns · Enduring Mass' },
      body: { ar: 'تلهمنا بصلابة كتلها ونقاء هندستها المعمارية ونِسب الأعمدة المهيبة، فنقتبس روحها الصرحية في مبانٍ خرسانية وحجرية معاصرة تفرض حضورها.', en: 'Inspires through monolithic poise, crisp massing and stately column rhythms — distilled into contemporary stone and concrete forms with commanding presence.' },
      mats: [{ ar: 'حجر رملي ذهبي', en: 'Golden sandstone' }, { ar: 'غرانيت', en: 'Granite' }, { ar: 'خرسانة مكشوفة', en: 'Fair-faced concrete' }],
      sw: ['#E5D2B2', '#B79362', '#5F5548', '#24201C'],
      svg: '<svg viewBox="0 0 240 160" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M22 140h196M36 140l14-96h52l6 96M204 140l-14-96h-52l-6 96M44 44h152"/><path d="M104 140v-44h32v44"/><path d="M74 44l10-16h72l10 16" stroke="#c9afe8"/><line x1="60" y1="90" x2="88" y2="90"/><line x1="152" y1="90" x2="180" y2="90"/></svg>'
    },
    {
      id: 'dm',
      name: { ar: 'العمارة الدمشقية', en: 'Damascene Architecture' },
      era: { ar: 'الأبلق · أرض الديار · البحرة والياسمين', en: 'Ablaq · Courtyard · Water & Jasmine' },
      body: { ar: 'إرث بيتنا في المزة ودمشق: تعاقب الحجر الأبيض والبازلت الأسود، والفناء الداخلي الذي يحتضن البحرة والظل والماء. نُحييه اليوم بلمسة عصرية راقية.', en: 'Our own heritage in Mezzeh and Damascus: alternating white limestone and dark basalt (ablaq), inward-looking courtyards, water and shade reimagined for modern living.' },
      mats: [{ ar: 'حجر أبلق', en: 'Ablaq limestone & basalt' }, { ar: 'خشب شامي', en: 'Damascene timber' }, { ar: 'رخام بحرة', en: 'Fountain marble' }],
      sw: ['#EFEAE1', '#3B363C', '#A68352', '#4D6D7D'],
      svg: '<svg viewBox="0 0 240 160" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M24 140h192M40 140V40h160v100"/><path d="M76 140V92c0-26 20-40 44-40s44 14 44 40v48"/><path d="M40 72h38M162 72h38M40 100h36M164 100h36" stroke="#c9afe8" stroke-dasharray="10 6"/><path d="M100 128c10-6 30-6 40 0M120 120V98M112 104c4-6 12-6 16 0"/></svg>'
    }
  ];

  const FAQ = [
    { q: { ar: 'كم تستغرق مرحلة التصميم من السكيتش للتسليم ثلاثي الأبعاد؟', en: 'How long does design take from sketch to 3D visuals?' }, a: { ar: 'من 3 إلى 8 أسابيع حسب مساحة المشروع وتعقيده، مع جلسات مراجعة واضحة في كل مرحلة.', en: 'Between 3 and 8 weeks depending on scale and complexity, with structured review checkpoints.' } },
    { q: { ar: 'هل تتولون تصميم الأثاث الخاص والمنزل الذكي؟', en: 'Do you handle custom furniture and smart home systems?' }, a: { ar: 'نعم، نصمم الأثاث حسب مقاسات الفراغ ونضع مخططات المنزل الذكي والإضاءة المعمارية ضمن نفس الملف التنفيذي.', en: 'Yes — bespoke furniture, smart-home automation and lighting plans are integrated into one unified package.' } },
    { q: { ar: 'هل تعملون مع المحلات التجارية والمولات وصالات العرض؟', en: 'Do you design retail stores, showrooms and malls?' }, a: { ar: 'بالتأكيد، نركز على تصميم فراغات تجارية جاذبة للأنظار توازن بين هوية العلامة وسلاسة حركة الزوار.', en: 'Absolutely. We specialize in attention-grabbing commercial spaces balancing brand storytelling with smooth visitor flow.' } },
    { q: { ar: 'هل يمكن تنفيذ التصميم لدى مقاول آخر؟', en: 'Can the design be built by another contractor?' }, a: { ar: 'نعم، نسلّم مخططات تنفيذية كاملة وجداول كميات، ويمكننا أيضًا الإشراف الهندسي على التنفيذ.', en: 'Yes. We deliver complete construction drawings and BOQs, and can supervise the contractor on site.' } },
    { q: { ar: 'كيف يتم تحديد التكلفة؟', en: 'How is project cost determined?' }, a: { ar: 'بعد المعاينة وفهم المتطلبات نقدّم عرضًا واضحًا ومفصلًا قبل بدء أي مرحلة، بلا تكاليف خفية.', en: 'After reviewing the site and brief, we issue a clear itemized proposal before work begins — no hidden fees.' } },
    { q: { ar: 'كيف يمكن للمهندسين الموهوبين التقديم للانضمام؟', en: 'How can talented engineers apply to join Purple?' }, a: { ar: 'من خلال «ركن المهندسين الموهوبين» أدناه، عبر إرسال التخصص ورابط الأعمال (Behance أو Drive أو LinkedIn) مباشرة.', en: 'Through the Talented Engineers Corner below by submitting your discipline and portfolio link directly.' } }
  ];

  /* ---------- RENDERERS ---------- */
  function renderMarquee() {
    const items = MARQUEE.map((m) => `<span class="px-7">${T(m)}<span class="opacity-45 ps-7">◆</span></span>`).join('');
    $('mq').innerHTML = items + items;
  }

  function renderExtraServices() {
    $('sv').innerHTML = EXTRA_SERVICES.map((s) =>
      `<div class="bg-pur-950 p-8 hover:bg-pur-800 transition"><span class="text-pur-300 text-xs tracking-widest">${s.n}</span><h3 class="text-lg font-semibold mt-4">${T(s.t)}</h3><p class="text-white/65 mt-2.5 text-sm leading-7">${T(s.d)}</p></div>`
    ).join('');
  }

  // Zero-gap 12-column layout map per result count
  function spanFor(len, i) {
    if (len === 8) return i === 0 ? 'md:col-span-7' : i === 1 ? 'md:col-span-5' : 'md:col-span-4';
    if (len === 4) return i === 0 || i === 3 ? 'md:col-span-7' : 'md:col-span-5';
    if (len === 3) return 'md:col-span-4';
    if (len === 2) return i === 0 ? 'md:col-span-7' : 'md:col-span-5';
    if (len === 1) return 'md:col-span-12';
    return 'md:col-span-4';
  }

  let currentFilter = 'all';
  let filteredProjects = PROJECTS;
  let activeModalIdx = 0;
  let lastTrigger = null;

  function renderProjects(filter) {
    currentFilter = filter;
    filteredProjects = PROJECTS.filter((p) => filter === 'all' || p.cat === filter);
    $('pg').innerHTML = filteredProjects.map((p, i) => `
      <button type="button" data-pidx="${i}" style="animation-delay:${i * 55}ms" class="card-stagger zoom group text-start relative overflow-hidden block w-full ${spanFor(filteredProjects.length, i)} h-[320px] md:h-[340px] cursor-pointer focus-visible:outline-pur-400">
        <img src="${p.img}" loading="lazy" decoding="async" width="1152" height="864" alt="${T(p.t)}" class="w-full h-full object-cover">
        <div class="absolute inset-0 bg-gradient-to-t from-pur-950/90 via-pur-950/20 to-transparent flex items-end justify-between p-6 text-white">
          <div>
            <span class="text-[11px] tracking-widest text-pur-200 block mb-1">${p.year} · ${T(p.loc)}</span>
            <b class="text-xl font-bold block">${T(p.t)}</b>
            <p class="text-sm text-white/75 mt-0.5">${T(p.sub)}</p>
          </div>
          <span class="w-10 h-10 shrink-0 border border-white/40 grid place-items-center text-white group-hover:bg-pur-500 group-hover:border-pur-500 transition"><span class="flip-dir">←</span></span>
        </div>
      </button>
    `).join('');

    $('pg').querySelectorAll('[data-pidx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        lastTrigger = btn;
        openModal(Number(btn.dataset.pidx));
      });
    });
  }

  function openModal(idx) {
    activeModalIdx = (idx + filteredProjects.length) % filteredProjects.length;
    const p = filteredProjects[activeModalIdx];
    const m = $('pmodal');
    $('pm-img').src = p.img;
    $('pm-img').alt = T(p.t);
    $('pm-meta').textContent = `${p.year} · ${T(p.loc)} · ${T(p.area)}`;
    $('pm-title').textContent = T(p.t);
    $('pm-sub').textContent = T(p.sub);
    $('pm-desc').textContent = T(p.desc);
    $('pm-tags').innerHTML = p.tags.map((tg) => `<span class="px-3 py-1 text-xs border border-pur-300/35 text-pur-200">${T(tg)}</span>`).join('');
    $('pm-count').textContent = `${activeModalIdx + 1} / ${filteredProjects.length}`;
    $('pm-cta').dataset.service = p.service;
    m.classList.remove('hidden');
    m.classList.add('flex');
    document.body.classList.add('modal-open');
    $('pm-close').focus();
  }

  function closeModal() {
    const m = $('pmodal');
    if (m.classList.contains('hidden')) return;
    m.classList.add('hidden');
    m.classList.remove('flex');
    document.body.classList.remove('modal-open');
    if (lastTrigger) lastTrigger.focus();
  }

  function renderCaseThumbs() {
    const thumbs = $('case-thumbs');
    if (!thumbs) return;
    thumbs.innerHTML = CASE_MEDIA.map((c, i) => `
      <button type="button" data-ci="${i}" class="relative overflow-hidden border-2 ${i === activeCaseIdx ? 'border-pur-300' : 'border-white/15 opacity-70 hover:opacity-100'} transition aspect-[4/3]">
        <img src="${c.src}" loading="lazy" decoding="async" width="${c.w}" height="${c.h}" alt="${T(c.alt)}" class="w-full h-full object-cover">
      </button>
    `).join('');
    thumbs.querySelectorAll('[data-ci]').forEach((b) => {
      b.addEventListener('click', () => {
        activeCaseIdx = Number(b.dataset.ci);
        updateCaseMain();
        renderCaseThumbs();
      });
    });
  }

  let activeCaseIdx = 0;
  function updateCaseMain() {
    const c = CASE_MEDIA[activeCaseIdx];
    const main = $('case-main');
    main.classList.remove('case-fade');
    void main.offsetWidth;
    main.src = c.src;
    main.alt = T(c.alt);
    main.classList.add('case-fade');
    $('case-cap').textContent = T(c.cap);
  }

  let activePantoneIdx = 0;
  function renderPantone() {
    const tabs = $('pan-tabs');
    if (!tabs) return;
    tabs.innerHTML = PANTONE.map((p, i) => `
      <button type="button" data-pi="${i}" class="tab px-4 py-2 text-sm border border-pur-900/20 ${i === activePantoneIdx ? 'on' : ''}">${T(p.label)}</button>
    `).join('');
    tabs.querySelectorAll('[data-pi]').forEach((b) => {
      b.addEventListener('click', () => { activePantoneIdx = Number(b.dataset.pi); renderPantone(); });
    });

    const pal = PANTONE[activePantoneIdx];
    $('pan-desc').textContent = T(pal.desc);
    $('pan-bar').innerHTML = pal.colors.map((c) => `<div style="width:${c.pct}%;background:${c.hex}" title="${c.name[lang()]} (${c.pct}%)"></div>`).join('');
    $('pan-grid').classList.remove('panel-anim');
    void $('pan-grid').offsetWidth;
    $('pan-grid').classList.add('panel-anim');
    $('pan-grid').innerHTML = pal.colors.map((c) => `
      <button type="button" data-hex="${c.hex}" class="swatch bg-white border border-pur-900/12 text-start overflow-hidden cursor-pointer">
        <div class="h-28 w-full" style="background:${c.hex}"></div>
        <div class="p-4">
          <span class="block text-[10px] tracking-widest text-pur-900/50 font-latin">${c.code}</span>
          <b class="block mt-1 text-sm font-semibold text-pur-900">${T(c.name)}</b>
          <span class="flex items-center justify-between mt-2 text-xs text-pur-500 font-latin">
            <span>${c.hex}</span>
            <span>${c.pct}%</span>
          </span>
        </div>
      </button>
    `).join('');

    $('pan-grid').querySelectorAll('[data-hex]').forEach((b) => {
      b.addEventListener('click', () => {
        const hex = b.dataset.hex;
        if (navigator.clipboard) navigator.clipboard.writeText(hex).catch(() => {});
        showToast(lang() === 'en' ? `Copied ${hex}` : `تم نسخ اللون ${hex}`);
      });
    });
  }

  let activeSchoolIdx = 6; // Default highlight: Damascene Architecture (home in Mezzeh, Damascus!)
  function renderSchools() {
    const tabs = $('school-tabs');
    if (!tabs) return;
    tabs.innerHTML = SCHOOLS.map((s, i) => `
      <button type="button" data-si="${i}" class="tab-dark px-4 py-2.5 text-sm ${i === activeSchoolIdx ? 'on' : ''}">${T(s.name)}</button>
    `).join('');
    tabs.querySelectorAll('[data-si]').forEach((b) => {
      b.addEventListener('click', () => { activeSchoolIdx = Number(b.dataset.si); renderSchools(); });
    });

    const s = SCHOOLS[activeSchoolIdx];
    $('school-no').textContent = `0${activeSchoolIdx + 1} / 0${SCHOOLS.length}`;
    $('school-svg').innerHTML = s.svg;
    $('school-title').textContent = T(s.name);
    $('school-era').textContent = T(s.era);
    $('school-body').textContent = T(s.body);
    $('school-mats').innerHTML = s.mats.map((m) => `<span class="px-3.5 py-1.5 text-xs border border-white/20 text-white/85">${T(m)}</span>`).join('');
    $('school-sw').innerHTML = s.sw.map((hex) => `<span class="w-9 h-9 border border-white/25 inline-block" style="background:${hex}" title="${hex}"></span>`).join('');
    const sc = $('school-title').closest('.grid');
    if (sc) { sc.classList.remove('panel-anim'); void sc.offsetWidth; sc.classList.add('panel-anim'); }
  }

  let activeStepIdx = 0;
  function renderProcess() {
    $('pr').innerHTML = PROCESS.map((s, i) => `
      <button type="button" data-step="${i}" class="tl-node ${i === activeStepIdx ? 'act' : ''}">
        <span class="tl-dot">0${i + 1}</span>
        <span class="tl-badge">${T(s.when)}</span>
        <h3 class="font-bold text-lg mt-3 text-pur-950">${T(s.t)}</h3>
        <p class="text-pur-900/72 mt-2 leading-7 text-sm">${T(s.d)}</p>
      </button>
    `).join('');
    $('pr').querySelectorAll('[data-step]').forEach((b) => {
      b.addEventListener('click', () => { activeStepIdx = Number(b.dataset.step); renderProcess(); });
    });

    const cur = PROCESS[activeStepIdx];
    const det = $('tl-detail');
    if (det) {
      det.classList.remove('panel-anim');
      void det.offsetWidth;
      det.classList.add('panel-anim');
      const label = lang() === 'en' ? 'KEY DELIVERABLES' : 'مخرجات هذه المرحلة';
      det.innerHTML = `
        <div>
          <span class="text-xs font-bold tracking-widest text-pur-500">${T(cur.when)} · ${label}</span>
          <b class="block text-xl font-bold mt-1 text-pur-950">${T(cur.t)}</b>
        </div>
        <div class="flex flex-wrap gap-2.5">
          ${cur.out.map((o) => `<span class="px-4 py-2 text-sm border border-pur-500/25 bg-pur-50 text-pur-900 font-medium">${T(o)}</span>`).join('')}
        </div>
      `;
    }
  }

  function renderFaq() {
    $('fq').innerHTML = FAQ.map((q) => `
      <details class="faq border-b border-pur-900/15 py-6">
        <summary class="flex justify-between items-center gap-4 cursor-pointer text-lg font-medium list-none">
          <span>${T(q.q)}</span>
          <span class="pl shrink-0 text-3xl text-pur-500 transition">+</span>
        </summary>
        <p class="mt-4 text-pur-900/75 leading-8 max-w-3xl">${T(q.a)}</p>
      </details>
    `).join('');
  }

  function showToast(msg) {
    const el = $('toast');
    el.textContent = msg;
    el.classList.remove('opacity-0', 'pointer-events-none', 'translate-y-4');
    clearTimeout(window._tt);
    window._tt = setTimeout(() => el.classList.add('opacity-0', 'pointer-events-none', 'translate-y-4'), 2200);
  }

  function renderAllDynamic() {
    renderMarquee();
    renderExtraServices();
    renderProjects(currentFilter);
    renderCaseThumbs();
    updateCaseMain();
    renderPantone();
    renderSchools();
    renderProcess();
    renderFaq();
    syncSmartMoodLabel();
  }

  /* ---------- SMART HOME MOOD ---------- */
  const MOODS = {
    day: { cls: 'smart-mood-day', lux: '480 lx', temp: '4600 K', blind: { ar: 'مفتوحة 85%', en: '85% Open' }, scene: { ar: 'نهاري طبيعي', en: 'Natural Day' } },
    eve: { cls: 'smart-mood-eve', lux: '210 lx', temp: '2700 K', blind: { ar: 'نصف مغلقة 40%', en: '40% Shaded' }, scene: { ar: 'مسائي دافئ', en: 'Warm Evening' } },
    cin: { cls: 'smart-mood-cin', lux: '45 lx', temp: '2200 K', blind: { ar: 'مغلقة 100%', en: '100% Closed' }, scene: { ar: 'سينمائي ليلي', en: 'Cinema Night' } }
  };
  let curMood = 'day';
  function syncSmartMoodLabel() {
    const m = MOODS[curMood];
    const box = $('smart-box');
    if (!box) return;
    box.classList.remove('smart-mood-day', 'smart-mood-eve', 'smart-mood-cin');
    box.classList.add(m.cls);
    $('sm-lux').textContent = m.lux;
    $('sm-temp').textContent = m.temp;
    $('sm-blind').textContent = T(m.blind);
    $('sm-scene').textContent = T(m.scene);
  }

  /* ---------- WIRE EVENTS ---------- */
  // Project filters
  document.querySelectorAll('#tabs .tab').forEach((b) => {
    b.addEventListener('click', () => {
      document.querySelectorAll('#tabs .tab').forEach((x) => x.classList.remove('on'));
      b.classList.add('on');
      renderProjects(b.dataset.f);
    });
  });

  // Modal controls
  $('pm-close').addEventListener('click', closeModal);
  $('pm-prev').addEventListener('click', () => openModal(activeModalIdx - 1));
  $('pm-next').addEventListener('click', () => openModal(activeModalIdx + 1));
  $('pmodal').addEventListener('click', (e) => { if (e.target === $('pmodal')) closeModal(); });
  $('pm-cta').addEventListener('click', () => {
    const svc = $('pm-cta').dataset.service;
    closeModal();
    if (svc && $('c-service')) $('c-service').value = svc;
    $('contact').scrollIntoView({ behavior: 'smooth' });
  });

  // Studio tabs with smooth fade/slide transition
  document.querySelectorAll('[data-studio-tab]').forEach((b) => {
    b.addEventListener('click', () => {
      const id = b.dataset.studioTab;
      document.querySelectorAll('[data-studio-tab]').forEach((x) => x.classList.toggle('on', x === b));
      document.querySelectorAll('[data-studio-panel]').forEach((p) => {
        const show = p.dataset.studioPanel === id;
        p.classList.toggle('hidden', !show);
        if (show) { p.classList.remove('panel-anim'); void p.offsetWidth; p.classList.add('panel-anim'); }
      });
    });
  });

  // Smart mood buttons
  document.querySelectorAll('[data-mood]').forEach((b) => {
    b.addEventListener('click', () => {
      curMood = b.dataset.mood;
      document.querySelectorAll('[data-mood]').forEach((x) => x.classList.toggle('on', x === b));
      syncSmartMoodLabel();
    });
  });

  // Before / After Sketch-to-Reality slider
  const baRange = $('ba-range');
  const baAfter = $('ba-after');
  const baLine = $('ba-line');
  const baKnob = $('ba-knob');
  function setBA(v) {
    const pct = Math.max(0, Math.min(100, Number(v)));
    baAfter.style.clipPath = `inset(0 0 0 ${pct}%)`;
    baLine.style.left = pct + '%';
    baKnob.style.left = pct + '%';
  }
  if (baRange) {
    setBA(baRange.value);
    baRange.addEventListener('input', (e) => setBA(e.target.value));
  }

  // Expanding gallery (hover + click + keyboard)
  document.querySelectorAll('#xg > div').forEach((d) => {
    const activate = () => {
      document.querySelectorAll('#xg > div').forEach((x) => x.classList.remove('act'));
      d.classList.add('act');
    };
    d.addEventListener('mouseenter', () => { if (matchMedia('(hover:hover)').matches) activate(); });
    d.addEventListener('click', activate);
    d.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); activate(); } });
  });

  // Contact form -> real WhatsApp or Email handoff
  function buildContactMsg(form) {
    const fd = new FormData(form);
    const svcEl = $('c-service');
    const svcLabel = svcEl ? svcEl.options[svcEl.selectedIndex].text : '';
    const isEn = lang() === 'en';
    const lines = isEn
      ? ['Hello Purple Engineering,', `Name: ${fd.get('name')}`, `Phone: ${fd.get('phone')}`, `Service: ${svcLabel}`, fd.get('area') ? `Approx. Area: ${fd.get('area')} m²` : '', fd.get('details') ? `Details: ${fd.get('details')}` : '']
      : ['مرحباً بيربل للعمران،', `الاسم: ${fd.get('name')}`, `الهاتف: ${fd.get('phone')}`, `الخدمة: ${svcLabel}`, fd.get('area') ? `المساحة التقريبية: ${fd.get('area')} م²` : '', fd.get('details') ? `التفاصيل: ${fd.get('details')}` : ''];
    return lines.filter(Boolean).join('\n');
  }

  const cForm = $('contact-form');
  if (cForm) {
    cForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!cForm.checkValidity()) { cForm.reportValidity(); return; }
      const msg = buildContactMsg(cForm);
      window.open(`https://wa.me/${WA}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
      $('c-status').textContent = lang() === 'en' ? 'WhatsApp opened with your project brief.' : 'تم فتح واتساب مع تفاصيل مشروعك.';
      $('c-status').classList.remove('hidden');
    });
    $('c-email-btn').addEventListener('click', () => {
      if (!cForm.checkValidity()) { cForm.reportValidity(); return; }
      const msg = buildContactMsg(cForm);
      const subj = lang() === 'en' ? 'New Project Consultation — Purple' : 'طلب استشارة مشروع جديد — بيربل';
      location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subj)}&body=${encodeURIComponent(msg)}`;
    });
  }

  // Talented Engineers application form -> WhatsApp or Email
  const tForm = $('talent-form');
  if (tForm) {
    tForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!tForm.checkValidity()) { tForm.reportValidity(); return; }
      const fd = new FormData(tForm);
      const roleEl = $('t-role');
      const roleLabel = roleEl ? roleEl.options[roleEl.selectedIndex].text : '';
      const isEn = lang() === 'en';
      const msg = (isEn
        ? ['Talent Application — Purple:', `Name: ${fd.get('tname')}`, `Discipline: ${roleLabel}`, `Experience: ${fd.get('texp')}`, `Portfolio: ${fd.get('tport')}`, fd.get('tnote') ? `Note: ${fd.get('tnote')}` : '']
        : ['طلب انضمام — ركن المهندسين الموهوبين:', `الاسم: ${fd.get('tname')}`, `التخصص: ${roleLabel}`, `الخبرة: ${fd.get('texp')}`, `رابط الأعمال: ${fd.get('tport')}`, fd.get('tnote') ? `ملاحظة: ${fd.get('tnote')}` : '']
      ).filter(Boolean).join('\n');
      window.open(`https://wa.me/${WA}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
      $('t-status').textContent = isEn ? 'WhatsApp opened with your portfolio details.' : 'تم فتح واتساب مع بياناتك ورابط أعمالك.';
      $('t-status').classList.remove('hidden');
    });
  }

  // Nav solid + scroll progress bar
  const nav = $('nav');
  const prog = $('progress');
  const onScroll = () => {
    nav.classList.toggle('nav-solid', scrollY > 56);
    const max = document.documentElement.scrollHeight - innerHeight;
    prog.style.width = (max > 0 ? Math.min(100, (scrollY / max) * 100) : 0) + '%';
  };
  onScroll();
  addEventListener('scroll', onScroll, { passive: true });

  // Mobile menu
  const mb = $('mb'), mm = $('mm'), ic = $('ic');
  const closeMenu = () => {
    mm.classList.add('hidden');
    mb.setAttribute('aria-expanded', 'false');
    ic.setAttribute('d', 'M4 7h16M4 12h16M4 17h16');
  };
  mb.addEventListener('click', () => {
    const open = mm.classList.toggle('hidden') === false;
    nav.classList.add('nav-solid');
    mb.setAttribute('aria-expanded', String(open));
    ic.setAttribute('d', open ? 'M6 6l12 12M18 6L6 18' : 'M4 7h16M4 12h16M4 17h16');
  });
  mm.querySelectorAll('a').forEach((a) => a.addEventListener('click', closeMenu));

  // Keyboard shortcuts (Esc closes modal/menu; Left/Right navigate modal)
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { closeModal(); closeMenu(); }
    if (!$('pmodal').classList.contains('hidden')) {
      if (e.key === 'ArrowRight') openModal(lang() === 'ar' ? activeModalIdx - 1 : activeModalIdx + 1);
      if (e.key === 'ArrowLeft') openModal(lang() === 'ar' ? activeModalIdx + 1 : activeModalIdx - 1);
    }
  });

  // Scrollspy active nav highlight
  const spyLinks = [...document.querySelectorAll('#nav nav a[href^="#"]')];
  const spySections = spyLinks.map((a) => document.querySelector(a.getAttribute('href'))).filter(Boolean);
  if ('IntersectionObserver' in window) {
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          const id = '#' + en.target.id;
          spyLinks.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === id));
        }
      });
    }, { rootMargin: '-38% 0px -55% 0px' });
    spySections.forEach((s) => spy.observe(s));

    // Reveal animations
    const io = new IntersectionObserver((entries) => {
      entries.forEach((x) => {
        if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); }
      });
    }, { threshold: 0.08 });
    document.querySelectorAll('.reveal').forEach((el) => io.observe(el));
  } else {
    document.querySelectorAll('.reveal').forEach((el) => el.classList.add('in'));
  }

  // Hero stat counter (HTML already holds final SEO value; triggered when welcome screen parts)
  let countersStarted = false;
  function startHeroCounters() {
    if (countersStarted) return;
    countersStarted = true;
    document.querySelectorAll('[data-n]').forEach((el) => {
      const target = Number(el.dataset.n);
      const start = performance.now();
      const dur = 1200;
      const tick = (now) => {
        const k = Math.min(1, (now - start) / dur);
        const eased = 1 - Math.pow(1 - k, 3);
        el.textContent = Math.round(target * eased);
        if (k < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
  }

  // Back to top button
  const btt = $('back-top');
  if (btt) btt.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  // Architectural Welcome Screen (~3.8s choreographed entrance, skippable)
  const preloader = $('preloader');
  if (preloader && !preloader.classList.contains('gone')) {
    const isEnBoot = (new URLSearchParams(location.search).get('lang') || (function () { try { return localStorage.getItem('lang'); } catch (e) { return 'ar'; } })() || 'ar') === 'en';
    const phases = isEnBoot
      ? ['Setting the canvas', 'Drafting lines', 'Tuning light & color', 'Welcome']
      : ['تأسيس المشهد', 'رسم الخطوط المعمارية', 'ضبط الضوء والألوان', 'مرحبًا بكم'];
    if (isEnBoot) {
      $('pl-greet').textContent = 'Welcome to Purple Urbanism';
      $('pl-sub').textContent = 'Queen Center Building · Mezzeh · Damascus';
      $('pl-skip-txt').textContent = 'Skip';
    }
    const bar = $('pl-bar'), pctEl = $('pl-pct'), phaseEl = $('pl-phase');
    const DURATION = 3600;
    const startT = performance.now();
    let closed = false, rafId = 0;

    const dismiss = () => {
      if (closed) return;
      closed = true;
      cancelAnimationFrame(rafId);
      document.body.classList.remove('splashing');
      preloader.classList.add('done');
      setTimeout(startHeroCounters, 350);
      setTimeout(() => preloader.classList.add('gone'), 980);
    };

    const tickSplash = (now) => {
      if (closed) return;
      const p = Math.min(1, (now - startT) / DURATION);
      const eased = 1 - Math.pow(1 - p, 2.2);
      const pct = Math.round(eased * 100);
      if (bar) bar.style.width = pct + '%';
      if (pctEl) pctEl.textContent = String(pct).padStart(2, '0') + '%';
      if (phaseEl) {
        const idx = p < 0.28 ? 0 : p < 0.58 ? 1 : p < 0.88 ? 2 : 3;
        phaseEl.textContent = phases[idx];
      }
      if (p < 1) rafId = requestAnimationFrame(tickSplash);
      else setTimeout(dismiss, 240);
    };
    rafId = requestAnimationFrame(tickSplash);

    const skipBtn = $('pl-skip');
    if (skipBtn) skipBtn.addEventListener('click', dismiss);
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !closed) dismiss(); });
    // Hard failsafe
    setTimeout(dismiss, 5200);
  } else {
    startHeroCounters();
  }

  // Gentle GPU parallax layers (desktop + non-reduced-motion)
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const pLayers = [...document.querySelectorAll('[data-parallax]')];
  if (!reduced && pLayers.length) {
    let ticking = false;
    const updateParallax = () => {
      const vh = innerHeight;
      pLayers.forEach((el) => {
        const speed = Number(el.dataset.parallax) || 0.1;
        const host = el.parentElement;
        const r = host.getBoundingClientRect();
        if (r.bottom < -120 || r.top > vh + 120) return;
        const offset = (r.top + r.height * 0.5 - vh * 0.5) * -speed;
        const isPhoto = el.tagName === 'IMG';
        el.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)${isPhoto ? ' scale(1.12)' : ''}`;
      });
      ticking = false;
    };
    addEventListener('scroll', () => {
      if (!ticking) { ticking = true; requestAnimationFrame(updateParallax); }
    }, { passive: true });
    updateParallax();
  }

  // Architectural Custom Cursor (fine-pointer desktops only)
  const curEl = $('acursor');
  if (curEl && matchMedia('(hover: hover) and (pointer: fine)').matches) {
    const lblEl = curEl.querySelector('.acursor-label');
    let tx = -100, ty = -100, cx = -100, cy = -100, visible = false;
    const loop = () => {
      cx += (tx - cx) * 0.18;
      cy += (ty - cy) * 0.18;
      const hw = curEl.offsetWidth / 2;
      const hh = curEl.offsetHeight / 2;
      curEl.style.transform = `translate3d(${(cx - hw).toFixed(1)}px, ${(cy - hh).toFixed(1)}px, 0)`;
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);

    document.addEventListener('pointermove', (e) => {
      tx = e.clientX;
      ty = e.clientY;
      if (!visible) { visible = true; curEl.classList.remove('is-hidden'); }
      const target = e.target;
      const isEn = lang() === 'en';
      let mode = '', label = '';
      if (target.closest && target.closest('.ba-wrap')) { mode = 'is-label'; label = isEn ? 'DRAG' : 'اسحب'; }
      else if (target.closest && target.closest('#pg button')) { mode = 'is-label'; label = isEn ? 'VIEW' : 'استعراض'; }
      else if (target.closest && target.closest('#xg > div:not(.act)')) { mode = 'is-label'; label = isEn ? 'OPEN' : 'افتح'; }
      else if (target.closest && target.closest('[data-hex]')) { mode = 'is-label'; label = isEn ? 'COPY' : 'نسخ'; }
      else if (target.closest && target.closest('a,button,summary,select,input,textarea')) { mode = 'is-link'; }

      curEl.classList.toggle('is-label', mode === 'is-label');
      curEl.classList.toggle('is-link', mode === 'is-link');
      if (label) lblEl.textContent = label;
    }, { passive: true });
    document.addEventListener('pointerleave', () => { visible = false; curEl.classList.add('is-hidden'); });
  }

  // Re-render dynamic UI on language change
  window.addEventListener('langchange', renderAllDynamic);

  // Initial render
  renderAllDynamic();
})();
