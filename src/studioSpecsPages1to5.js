export const STUDIO_SPECS_1_TO_5 = {
  "p1-t1": {
    id: "p1-t1-studio",
    titleAr: "الركائز الأربعة لتخطيط العلاج ومتطلبات الطبيب",
    titleEn: "Treatment Planning Overview & Four Essential Pillars",
    imageUrl: "/src/assets/images/ortho_p1_t1_pillars_1797005013457.jpg",
    supportsXray: false,
    mmWidth: 140,
    paramControl: {
      labelAr: "اتزان الخطة بين الجمال والثباتية",
      defaultVal: 55,
      formatVal: (v) => "Balance " + Math.round(v) + "%"
    },
    gizmo: { type: "line", x1: 0.14, y1: 0.84, x2: 0.86, y2: 0.84 },
    getStatus: (_sc, val) => {
      if (val < 30) return { tone: "warn", text: "نقص في جمع السجلات وفحص التوازن" };
      if (val > 78) return { tone: "ok", text: "تخطيط متكامل يحقق الركائز الأربعة" };
      return { tone: "info", text: "مراجعة مهارات العيادة والمعرفة العلمية" };
    },
    targets: [
      {
        id: "p1-t1-records",
        labelAr: "التاريخ والفحص والسجلات",
        titleEn: "History, Examination & Records",
        descIq: "الركيزة الأولى قبل أي سيم هي أخذ تاريخ مرضي دقيق وفحص المريض داخل العيادة وجمع السجلات المناسبة",
        posPct: { x: 16, y: 24 },
        syncKeywords: ["history taking, examination of the patient", "collection of appropriate records"]
      },
      {
        id: "p1-t1-aesthetics",
        labelAr: "ركيزة الجمالية للوجه والأسنان",
        titleEn: "Aesthetics (Facially & Dentally)",
        descIq: "الخطة لازم تضمن نتيجة جميلة للوجه كله والابتسامة مو فقط تصفيط الأسنان",
        posPct: { x: 19, y: 58 },
        syncKeywords: ["Aesthetics: should ensure a good aesthetic result"]
      },
      {
        id: "p1-t1-oral",
        labelAr: "ركيزة صحة الفم",
        titleEn: "Oral Health",
        descIq: "لازم الخطة ما تضر صحة الأسنان واللثة بل تحميها من التسوس والالتهابات",
        posPct: { x: 39, y: 46 },
        syncKeywords: ["Oral health: should not compromise dental health"]
      },
      {
        id: "p1-t1-func",
        labelAr: "ركيزة الوظيفة والإطباق",
        titleEn: "Function",
        descIq: "التقويم الصحيح يجب أن يعزز المضغ والإطباق السليم دون إحداث خلل في علاقة الفكين",
        posPct: { x: 61, y: 46 },
        syncKeywords: ["Function: should promote good function"]
      },
      {
        id: "p1-t1-stab",
        labelAr: "ركيزة الثباتية ومنع الانتكاس",
        titleEn: "Stability & Retention",
        descIq: "لازم النتيجة تبقى مستقرة كد ما نكدر مع التخطيط للـ retention وتجنب الـ relapse",
        posPct: { x: 84, y: 48 },
        syncKeywords: ["Stability: should produce as stable a result", "retention, and relapse"]
      },
      {
        id: "p1-t1-bio",
        labelAr: "النمو وفسيولوجيا حركة السن",
        titleEn: "Growth, Mechanics & Physiology",
        descIq: "فهم النمو والإطباق والمسببات والأجهزة وفسيولوجيا حركة السن ومخاطر وفوائد العلاج",
        posPct: { x: 63, y: 72 },
        syncKeywords: ["growth and development", "physiology of tooth movement"]
      }
    ],
    scenarios: [
      {
        id: "p1t1-sc1",
        labelAr: "أكثر مجال تعقيداً",
        badgeEn: "Complex Planning Core",
        highlightTargetId: "p1-t1-records",
        camera: { xPct: 50, yPct: 48, zoom: 1.0 },
        defaultParam: 35,
        duration: 6.5,
        seeIq: "اللوحة الكاملة تعرض أربعة محاور مترابطة من البروفايل الجمالي لحد استقرار الأسنان بالمثبت",
        whyIq: "تخطيط العلاج هو أكثر جزء معقد بالتقويم لأن أي خطأ بحساب واحد يأثر على الوجه واللثة والمضغ سوية",
        tipIq: "أكثر منطقة معقدة في تقويم الأسنان هي treatment planning ولا تبدأ بوضع جهاز قبل التخطيط",
        tipEn: "Treatment planning is the most complex area in orthodontics."
      },
      {
        id: "p1t1-sc2",
        labelAr: "السجلات والفحص",
        badgeEn: "History & Records",
        highlightTargetId: "p1-t1-records",
        camera: { xPct: 22, yPct: 36, zoom: 1.4 },
        defaultParam: 45,
        duration: 6.5,
        seeIq: "الإضاءة مركزة على الجانب التقييمي الأول لملامح الوجه وجمع المعلومات التشخيصية",
        whyIq: "الطبيب لازم يكون متمكن بأخذ التاريخ المرضي وفحص المريض وجمع السجلات المناسبة قبل أي خطوة",
        tipIq: "الشرط العملي الأول كفاءة الطبيب في history taking و examination و collection of records",
        tipEn: "Be competent in history taking, examination of the patient, and collection of appropriate records."
      },
      {
        id: "p1t1-sc3",
        labelAr: "العلوم الأساسية العشرة",
        badgeEn: "Biology & Mechanics",
        highlightTargetId: "p1-t1-bio",
        camera: { xPct: 62, yPct: 58, zoom: 1.35 },
        defaultParam: 55,
        duration: 7.0,
        seeIq: "التركيز ينتقل للاسنان المتقابلة وحركتها الوظيفية ضمن العظم والأنسجة الداعمة",
        whyIq: "لازم تفهم النمو والتطور والجمالية والإطباق ومسببات سوء الإطباق والأجهزة وفسيولوجيا حركة السن والتثبيت والانتكاس",
        tipIq: "افهم المخاطر والفوائد والـ physiology of tooth movement و retention و relapse قبل وضع الخطة",
        tipEn: "Understand growth and development, facial and dental aesthetics, occlusion, aetiology, appliances, mechanics, physiology, risks/benefits, retention, and relapse."
      },
      {
        id: "p1t1-sc4",
        labelAr: "الركيزة 1 الجمالية",
        badgeEn: "Pillar 1 Aesthetics",
        highlightTargetId: "p1-t1-aesthetics",
        camera: { xPct: 18, yPct: 52, zoom: 1.5 },
        defaultParam: 65,
        duration: 6.5,
        seeIq: "بروفايل الوجه والأسنان الأمامية تحت السبوتلايت لإبراز التناغم بين الشفاه والأسنان",
        whyIq: "مو المهم فقط تصفيط الأسنان المهم تكون النتيجة جميلة على الوجه والابتسامة سوية بدون تسطيح أو بروز",
        tipIq: "الركيزة الأولى تضمن نتيجة جمالية جيدة للوجه وللأسنان معاً facially and dentally",
        tipEn: "Aesthetics: should ensure a good aesthetic result, both facially and dentally."
      },
      {
        id: "p1t1-sc5",
        labelAr: "الركيزة 2 صحة الفم",
        badgeEn: "Pillar 2 Oral Health",
        highlightTargetId: "p1-t1-oral",
        camera: { xPct: 39, yPct: 48, zoom: 1.5 },
        defaultParam: 70,
        duration: 6.5,
        seeIq: "السن السليم محاط بلثة وردية وعظم سليم بدون بقع تكلس أو نزف",
        whyIq: "ما يصير تعالج اعوجاج بسيط وتطلع المريض بتسوس حول البراكيت أو تراجع باللثة وتآكل بالعظم",
        tipIq: "صحة الفم شرط أساسي الخطة لازم ما تضر ولا تساوم على صحة الأسنان",
        tipEn: "Oral health: should not compromise dental health."
      },
      {
        id: "p1t1-sc6",
        labelAr: "الركيزة 3 الوظيفة",
        badgeEn: "Pillar 3 Function",
        highlightTargetId: "p1-t1-func",
        camera: { xPct: 61, yPct: 48, zoom: 1.5 },
        defaultParam: 75,
        duration: 6.5,
        seeIq: "تداخل الضروس العلوية والسفلية مع أسهم القوى الوظيفية للمضغ المريح",
        whyIq: "الإطباق الوظيفي يحمي المفصل الفكي ويوزع قوى العض بالتساوي وما يسبب تماس مبكر مؤذي",
        tipIq: "الركيزة الثالثة تعزيز الوظيفة السليمة والإطباق المريح",
        tipEn: "Function: should promote good function."
      },
      {
        id: "p1t1-sc7",
        labelAr: "الركيزة 4 الثباتية",
        badgeEn: "Pillar 4 Stability",
        highlightTargetId: "p1-t1-stab",
        camera: { xPct: 83, yPct: 50, zoom: 1.5 },
        defaultParam: 88,
        duration: 6.5,
        seeIq: "المثبت الشفاف فوق الأسنان المصطفة يمنع عودة الأسنان لموقعها القديم",
        whyIq: "بدون تخطيط التثبيت والمحافظة على التوازن العضلي ترجع الأسنان تنتكس بعد رفع الجهاز",
        tipIq: "الركيزة الرابعة إنتاج أكثر نتيجة ثابتة ممكنة وتقليل الـ relapse",
        tipEn: "Stability: should produce as stable a result as possible."
      }
    ],
    drawOverlay(ctx, vw, vh, tNorm, state, toPx, h) {
      const pRatio = state.paramVal / 100;
      const sc = state.scenarioIdx;
      const centers = [toPx(0.17, 0.5), toPx(0.39, 0.48), toPx(0.61, 0.48), toPx(0.84, 0.5)];
      const names = ["Aesthetics", "Oral Health", "Function", "Stability"];
      centers.forEach((c, idx) => {
        const isHit = (sc === 3 && idx === 0) || (sc === 4 && idx === 1) || (sc === 5 && idx === 2) || (sc === 6 && idx === 3) || sc === 0;
        if (isHit) {
          h.drawSpotlight(ctx, c.x, c.y, vw * (0.09 + pRatio * 0.04), "rgba(20, 184, 166, 0.30)");
          h.drawShockRings(ctx, c.x, c.y, tNorm, vw * 0.065, "#5eead4", 2);
        }
        h.drawCanvasPill(ctx, c.x, vh * 0.22, names[idx], isHit ? "ok" : "info");
      });
      if (sc <= 2) {
        h.drawFlowTrack(ctx, [centers[0], centers[1], centers[2], centers[3]], tNorm, "#38bdf8", 4);
      }
    }
  },

  "p1-t2": {
    id: "p1-t2-studio",
    titleAr: "أهداف العلاج وفصل المشاكل المرضية عن التنموية الستة",
    titleEn: "Aims of Treatment & Orthodontic Problem List",
    imageUrl: "/src/assets/images/ortho_p1_t2_problems_1797005015402.jpg",
    supportsXray: false,
    mmWidth: 135,
    paramControl: {
      labelAr: "تسلسل السيطرة المرضية قبل التنموية",
      defaultVal: 40,
      formatVal: (v) => "Priority " + Math.round(v) + "%"
    },
    gizmo: { type: "line", x1: 0.18, y1: 0.83, x2: 0.82, y2: 0.83 },
    getStatus: (sc, val) => {
      if (val < 35) return { tone: "warn", text: "أولوية قصوى علاج التسوس وأمراض اللثة أولاً" };
      if (sc && sc.id === "p1t2-sc8") return { tone: "ok", text: "مناقشة الخيارات الواقعية وترك العلاج" };
      return { tone: "info", text: "تصنيف المشاكل التنموية بالمحاور الثلاثة" };
    },
    targets: [
      {
        id: "p1-t2-patho",
        labelAr: "المشاكل المرضية التسوس واللثة",
        titleEn: "Pathological Problems (Caries & Perio)",
        descIq: "التسوس والتهاب اللثة وأنسجتها الداعمة لازم تتعالج بالكامل قبل أي علاج تقويمي",
        posPct: { x: 20, y: 45 },
        syncKeywords: ["Pathological problems: are problems related to disease", "caries and periodontal disease"]
      },
      {
        id: "p1-t2-concern",
        labelAr: "مخاوف المريض وجمال الابتسامة",
        titleEn: "Concerns & Facial Aesthetics",
        descIq: "القسم 1 مخاوف المريض والقسم 2 جماليات الوجه والابتسامة ولازم تتعالج شكوى المريض الرئيسية",
        posPct: { x: 24, y: 70 },
        syncKeywords: ["main complaints are addressed", "Facial and smile aesthetics"]
      },
      {
        id: "p1-t2-align",
        labelAr: "الترتيب والتناسق داخل كل قوس",
        titleEn: "Alignment & Symmetry Within Arch",
        descIq: "القسم 3 يقيم ازدحام أو فراغات الأسنان وتناسقها داخل كل قوس أسنان",
        posPct: { x: 50, y: 47 },
        syncKeywords: ["Alignment and symmetry within each arch"]
      },
      {
        id: "p1-t2-trans",
        labelAr: "المستوى العرضي Transverse Plane",
        titleEn: "Transverse Plane Relationships",
        descIq: "القسم 4 يفحص العلاقات الهيكلية وعلاقات الأسنان بالاتجاه العرضي يمين ويسار",
        posPct: { x: 76, y: 34 },
        syncKeywords: ["Skeletal and dental relationships in the transverse plane"]
      },
      {
        id: "p1-t2-ap",
        labelAr: "المستوى الأمامي الخلفي AP Plane",
        titleEn: "Anteroposterior Plane Relationships",
        descIq: "القسم 5 يفحص بروز أو رجوع الفكين والأسنان بالاتجاه الأمامي الخلفي",
        posPct: { x: 84, y: 50 },
        syncKeywords: ["Skeletal and dental relationships in the anteroposterior plane"]
      },
      {
        id: "p1-t2-vert",
        labelAr: "المستوى العمودي Vertical Plane",
        titleEn: "Vertical Plane Relationships",
        descIq: "القسم 6 يفحص ارتفاع الوجه والعضة العميقة أو المفتوحة بالاتجاه العمودي",
        posPct: { x: 79, y: 69 },
        syncKeywords: ["Skeletal and dental relationships in the vertical plane"]
      }
    ],
    scenarios: [
      {
        id: "p1t2-sc1",
        labelAr: "فصل المشاكل",
        badgeEn: "Addressed vs Accepted",
        highlightTargetId: "p1-t2-align",
        camera: { xPct: 50, yPct: 50, zoom: 1.0 },
        defaultParam: 30,
        duration: 6.5,
        seeIq: "المشهد يوزع المشاكل إلى جانب مرضي يساراً وقوس مزدحم وسطاً وهيكل ثلاثي الأبعاد يميناً",
        whyIq: "بعد جمع المعلومات تقرر يا مشاكل تعالجها ويا مشاكل تقبلها بدون تغيير مثلاً فرق عظمي طفيف",
        tipIq: "الخطوة الأولى بعد السجلات القرار بين المشاكل التي ستُعالج والتي ستُقبل",
        tipEn: "Decide which problems will be addressed and which will be accepted."
      },
      {
        id: "p1t2-sc2",
        labelAr: "المرضية أولاً",
        badgeEn: "Pathological First",
        highlightTargetId: "p1-t2-patho",
        camera: { xPct: 21, yPct: 48, zoom: 1.55 },
        defaultParam: 20,
        duration: 6.5,
        seeIq: "الإضاءة تركز على التسوس العميق وانحسار العظم حول جذر الضرس بالجهة اليسرى",
        whyIq: "جهاز التقويم يجمع البلاك ويفجر التسوس والتهاب اللثة إذا ركبناه قبل علاج الأمراض النشطة",
        tipIq: "أي مشكلة مرضية مثل caries و periodontal disease تُعالج قبل بدء أي تقويم",
        tipEn: "Any pathological problems need to be addressed before any orthodontic treatment is undertaken."
      },
      {
        id: "p1t2-sc3",
        labelAr: "مخاوف المريض",
        badgeEn: "Sections 1 & 2",
        highlightTargetId: "p1-t2-concern",
        camera: { xPct: 25, yPct: 65, zoom: 1.45 },
        defaultParam: 45,
        duration: 6.0,
        seeIq: "التركيز ينزل على الجزء التنموي الأول المتعلق بشكوى المريض وجمال الابتسامة",
        whyIq: "نرتب المشاكل التنموية بالأولوية مع ضمان حل الشكوى الرئيسية التي أتى بسببها المريض",
        tipIq: "القسم 1 هو مخاوف المريض والقسم 2 جماليات الوجه والابتسامة",
        tipEn: "1. The patient's concerns, 2. Facial and smile aesthetics."
      },
      {
        id: "p1t2-sc4",
        labelAr: "ترتيب كل قوس",
        badgeEn: "Section 3 Alignment",
        highlightTargetId: "p1-t2-align",
        camera: { xPct: 50, yPct: 48, zoom: 1.5 },
        defaultParam: 58,
        duration: 6.5,
        seeIq: "القوس الوسطي يظهر ازدحاماً وعدم تناظر بين اليمين واليسار",
        whyIq: "القسم 3 من القائمة التنموية يدرس الازدحام والتناظر داخل كل قوس أسنان على حدة",
        tipIq: "القسم 3 هو Alignment and symmetry within each arch",
        tipEn: "3. Alignment and symmetry within each arch."
      },
      {
        id: "p1t2-sc5",
        labelAr: "المستوى العرضي",
        badgeEn: "4. Transverse Plane",
        highlightTargetId: "p1-t2-trans",
        camera: { xPct: 79, yPct: 44, zoom: 1.5 },
        defaultParam: 70,
        duration: 6.0,
        seeIq: "محور عرضي أفقي يقطع الجمجمة يميناً لقياس التناظر والعرض الفكي",
        whyIq: "يكشف الضيق الفكي والعضة المعكوسة الخلفية بالعظم والأسنان",
        tipIq: "القسم 4 العلاقات الهيكلية وعلاقات الأسنان بالمستوى العرضي",
        tipEn: "4. Skeletal and dental relationships in the transverse plane."
      },
      {
        id: "p1t2-sc6",
        labelAr: "المستوى الأمامي الخلفي",
        badgeEn: "5. Anteroposterior",
        highlightTargetId: "p1-t2-ap",
        camera: { xPct: 81, yPct: 52, zoom: 1.5 },
        defaultParam: 80,
        duration: 6.0,
        seeIq: "سهم أمامي خلفي يفحص بروز الفك العلوي أو السفلي وعلاقات الأصناف",
        whyIq: "يحدد هل سوء الإطباق بالاتجاه الأمامي الخلفي ناتج عن العظم أم عن الأسنان",
        tipIq: "القسم 5 العلاقات بالمستوى الأمامي الخلفي",
        tipEn: "5. Skeletal and dental relationships in the anteroposterior plane."
      },
      {
        id: "p1t2-sc7",
        labelAr: "المستوى العمودي",
        badgeEn: "6. Vertical Plane",
        highlightTargetId: "p1-t2-vert",
        camera: { xPct: 79, yPct: 60, zoom: 1.5 },
        defaultParam: 88,
        duration: 6.0,
        seeIq: "محور عمودي من الأعلى للأسفل على الجمجمة لفحص تطابق القواطع وارتفاع الوجه",
        whyIq: "يقيس العضة العميقة والعضة المفتوحة وارتفاع الثلث السفلي للوجه",
        tipIq: "القسم 6 العلاقات بالمستوى العمودي ويكمل القائمة الستية",
        tipEn: "6. Skeletal and dental relationships in the vertical plane."
      },
      {
        id: "p1t2-sc8",
        labelAr: "الخيارات وترك العلاج",
        badgeEn: "No Treatment Option",
        highlightTargetId: "p1-t2-concern",
        camera: { xPct: 50, yPct: 50, zoom: 1.0 },
        defaultParam: 95,
        duration: 6.5,
        seeIq: "نظرة عامة شاملة توضح تعدد الحلول الواقعية لنفس المشاكل التنموية",
        whyIq: "غالباً أكثر من خطة ممكنة والطبيب ملزم بشرح مخاطر وفوائد كل خيار بما فيها ترك العلاج نهائياً",
        tipIq: "ناقش الخيارات الواقعية مع شرح أثر عدم العلاج إطلاقاً effects of no treatment at all",
        tipEn: "Explain the risks and benefits of each approach, including the effects of no treatment at all."
      }
    ],
    drawOverlay(ctx, vw, vh, tNorm, state, toPx, h) {
      const sc = state.scenarioIdx;
      const pL = toPx(0.21, 0.48);
      const pC = toPx(0.50, 0.48);
      const pR = toPx(0.79, 0.50);

      if (sc <= 1) {
        h.drawShockRings(ctx, pL.x, pL.y, tNorm, vw * 0.08, "#f59e0b", 3);
        h.drawCanvasPill(ctx, pL.x, vh * 0.21, "Pathological FIRST", "warn");
      }
      if (sc === 3 || sc === 0) {
        h.drawOrbitPath(ctx, pC.x, pC.y, vw * 0.09, vh * 0.16, tNorm, "#38bdf8");
        h.drawCanvasPill(ctx, pC.x, vh * 0.21, "Developmental Order", "info");
      }
      if (sc === 4) {
        h.drawFixedGuide(ctx, pR.x - vw * 0.09, pR.y - vh * 0.1, pR.x + vw * 0.09, pR.y - vh * 0.1, "Transverse", "#5eead4");
      } else if (sc === 5) {
        h.drawFlowTrack(ctx, [toPx(0.68, 0.5), toPx(0.90, 0.5)], tNorm, "#facc15", 3);
        h.drawCanvasPill(ctx, pR.x, vh * 0.21, "Anteroposterior", "info");
      } else if (sc === 6) {
        h.drawFixedGuide(ctx, pR.x, vh * 0.28, pR.x, vh * 0.72, "Vertical", "#38bdf8");
      } else if (sc === 7) {
        h.drawFlowTrack(ctx, [pL, pC, pR], tNorm, "#10b981", 4);
        h.drawCanvasPill(ctx, vw * 0.5, vh * 0.21, "Realistic Options + No Treatment", "ok");
      }
    }
  },

  "p2-t1": {
    id: "p2-t1-studio",
    titleAr: "مخاوف المريض وتوقعاته الواقعية وغير الواقعية",
    titleEn: "Patient's Concerns & Realistic Expectations",
    imageUrl: "/src/assets/images/ortho_p2_t1_concerns_1797005015480.jpg",
    supportsXray: false,
    mmWidth: 130,
    paramControl: {
      labelAr: "مستوى واقعية توقعات المريض",
      defaultVal: 72,
      formatVal: (v) => (v < 40 ? "Unrealistic " + Math.round(v) + "%" : "Realistic " + Math.round(v) + "%")
    },
    gizmo: { type: "line", x1: 0.22, y1: 0.84, x2: 0.78, y2: 0.84 },
    getStatus: (_sc, val) => {
      if (val < 40) return { tone: "warn", text: "توقعات غير واقعية يُمنع بدء العلاج" };
      if (val > 70) return { tone: "ok", text: "توقعات واقعية توافق مع خطة الإرشاد" };
      return { tone: "info", text: "مرحلة توعية المريض بالحدود الممكنة" };
    },
    targets: [
      {
        id: "p2-t1-history",
        labelAr: "كشف الشكاوى بالتاريخ المرضي",
        titleEn: "History & Unhappy Features",
        descIq: "التاريخ المرضي يكشف الملامح اللي المريض مو راضي عنها والنتيجة اللي يتمناها",
        posPct: { x: 20, y: 45 },
        syncKeywords: ["An appropriate history should reveal which features they are unhappy with", "hoping for, or expect"]
      },
      {
        id: "p2-t1-real",
        labelAr: "النتيجة الواقعية المحدودة بالعظم",
        titleEn: "What Can Be Achieved",
        descIq: "توعية المريض بالنتائج المتوازنة الممكن تحقيقها ضمن حدود الفك والأنسجة",
        posPct: { x: 48, y: 34 },
        syncKeywords: ["explain what can or cannot be achieved", "satisfied"]
      },
      {
        id: "p2-t1-unreal",
        labelAr: "التصور غير الواقعي المبالغ",
        titleEn: "Unrealistic Perception & Expansion",
        descIq: "توقعات غير واقعية تتجاوز الحدود الحيوية والعظمية لما يمكن تحقيقه",
        posPct: { x: 49, y: 66 },
        syncKeywords: ["perception of their problem or expectations may be unrealistic"]
      },
      {
        id: "p2-t1-stop",
        labelAr: "عدم بدء العلاج عند الإصرار",
        titleEn: "Treatment Should Not Be Undertaken",
        descIq: "إذا ظلت توقعات المريض غير واقعية رغم الإرشاد فيجب عدم بدء العلاج نهائياً",
        posPct: { x: 80, y: 48 },
        syncKeywords: ["expectations are unrealistic, then treatment should not be undertaken"]
      }
    ],
    scenarios: [
      {
        id: "p2t1-sc1",
        labelAr: "الدور الحيوي للمريض",
        badgeEn: "Vital Patient Role",
        highlightTargetId: "p2-t1-history",
        camera: { xPct: 50, yPct: 50, zoom: 1.0 },
        defaultParam: 70,
        duration: 6.5,
        seeIq: "أدوات التشخيص والقالب مع خيار النتيجة الواقعية مقابل الخيالية وإيقاف التركيب",
        whyIq: "دور المريض حيوي بنجاح العلاج فبدونه وبدون رضاه الحقيقي ما ينجح التقويم أبداً",
        tipIq: "دور المريض في نجاح علاج تقويم الأسنان حيوي وأساسي",
        tipEn: "The patient's role in orthodontic treatment success is vital."
      },
      {
        id: "p2t1-sc2",
        labelAr: "شرط رضا المريض",
        badgeEn: "Addressing Troubling Aspects",
        highlightTargetId: "p2-t1-history",
        camera: { xPct: 22, yPct: 48, zoom: 1.5 },
        defaultParam: 75,
        duration: 6.5,
        seeIq: "المرآة الفموية وقالب الأسنان يمثلان الاستماع لشكوى المريض المحددة بدقة",
        whyIq: "المريض ما يقتنع بالنتيجة إلا إذا حلينا الأشياء المحددة بسوء إطباقه اللي فعلاً تضايقه",
        tipIq: "لن يرضى المريض إلا إذا عولجت الجوانب التي تضايقه من سوء الإطباق",
        tipEn: "A patient will only be satisfied if those aspects of their malocclusion which trouble them are addressed."
      },
      {
        id: "p2t1-sc3",
        labelAr: "سؤال التاريخ المرضي",
        badgeEn: "Expected End Result",
        highlightTargetId: "p2-t1-history",
        camera: { xPct: 24, yPct: 54, zoom: 1.4 },
        defaultParam: 68,
        duration: 6.0,
        seeIq: "مقارنة ملامح الابتسامة مع القالب التشخيصي أثناء أخذ التاريخ المرضي",
        whyIq: "نسأل المريض بالضبط شنو الملامح اللي يكرهها وشنو النتيجة اللي يتمناها أو يتوقعها بنهاية العلاج",
        tipIq: "التاريخ المرضي يكشف الملامح المرفوضة والنتيجة المأمولة أو المتوقعة نهاية العلاج",
        tipEn: "Also, the result they are hoping for, or expect, at the end of treatment is important."
      },
      {
        id: "p2t1-sc4",
        labelAr: "التصور غير الواقعي",
        badgeEn: "Unrealistic Expectations",
        highlightTargetId: "p2-t1-unreal",
        camera: { xPct: 49, yPct: 62, zoom: 1.55 },
        defaultParam: 28,
        duration: 6.5,
        seeIq: "القالب السفلي يبرز توسعاً مبالغاً فيه يتعدى الحدود الممكنة للأسنان والعظم",
        whyIq: "بعض المرضى يتصورون إن التقويم يكدر يحقق أي شكل مستحيل بدون قيود تشريحية",
        tipIq: "أحياناً يكون تصور المريض لمشكلته أو توقعاته غير واقعية",
        tipEn: "Occasionally the patient's perception of their problem or expectations may be unrealistic."
      },
      {
        id: "p2t1-sc5",
        labelAr: "واجب الإرشاد والتوعية",
        badgeEn: "Counsel Carefully",
        highlightTargetId: "p2-t1-real",
        camera: { xPct: 49, yPct: 42, zoom: 1.4 },
        defaultParam: 60,
        duration: 6.5,
        seeIq: "التركيز على مقارنة القالب الواقعي السليم في الأعلى مع الخيالي بالأسفل",
        whyIq: "واجب طبيب التقويم يوعي المريض بلطف وحذر ويشرحله بالضبط شنو يصير وشنو مستحيل يصير",
        tipIq: "دور طبيب التقويم توعية المريض وشرح ما يمكن وما لا يمكن تحقيقه",
        tipEn: "The role of the orthodontist is then to counsel the patient carefully to explain what can or cannot be achieved."
      },
      {
        id: "p2t1-sc6",
        labelAr: "رفض البدء عند الإصرار",
        badgeEn: "Do Not Undertake Tx",
        highlightTargetId: "p2-t1-stop",
        camera: { xPct: 80, yPct: 50, zoom: 1.5 },
        defaultParam: 18,
        duration: 6.5,
        seeIq: "صينية البراكيت تبقى جانباً بوضع توقف والأسنان تبقى نظيفة دون لصق",
        whyIq: "إذا بقى المريض مصر على توقعات مستحيلة فالبدء بالعلاج خطأ مؤكد ويجب رفض المباشرة به",
        tipIq: "مهم جداً إذا بقيت التوقعات غير واقعية فيجب عدم البدء بالعلاج",
        tipEn: "If the patient's expectations are unrealistic, then treatment should not be undertaken."
      }
    ],
    drawOverlay(ctx, vw, vh, tNorm, state, toPx, h) {
      const pL = toPx(0.21, 0.50);
      const pTop = toPx(0.49, 0.35);
      const pBot = toPx(0.49, 0.67);
      const pR = toPx(0.80, 0.50);
      const isLow = state.paramVal < 40;
      if (state.scenarioIdx <= 2) {
        h.drawSpotlight(ctx, pL.x, pL.y, vw * 0.13, "rgba(56, 189, 248, 0.26)");
        h.drawCanvasPill(ctx, pL.x, vh * 0.22, "History & Patient Voice", "info");
      }
      if (state.scenarioIdx === 3 || isLow) {
        h.drawShockRings(ctx, pBot.x, pBot.y, tNorm, vw * 0.08, "#f59e0b", 3);
        h.drawCanvasPill(ctx, pBot.x, vh * 0.80, "Unrealistic Limit", "warn");
      }
      if (state.scenarioIdx === 4 || !isLow) {
        h.drawFixedGuide(ctx, pTop.x - vw * 0.06, pTop.y, pTop.x + vw * 0.06, pTop.y, "Achievable", "#10b981");
      }
      if (state.scenarioIdx === 5 || isLow) {
        h.drawShockRings(ctx, pR.x, pR.y, tNorm, vw * 0.08, "#f59e0b", 2);
        h.drawCanvasPill(ctx, pR.x, vh * 0.24, "Do Not Undertake", "warn");
      }
    }
  },

  "p2-t2": {
    id: "p2-t2-studio",
    titleAr: "جماليات الوجه وحالة 12 ملم Overjet وموانع الإرجاع",
    titleEn: "Facial Aesthetics, Proclination Risks & 12 mm Overjet",
    imageUrl: "/src/assets/images/ortho_p2_t2_facial_12mm_1797005016184.jpg",
    supportsXray: false,
    mmWidth: 130,
    paramControl: {
      labelAr: "درجة إمالة القواطع للأمام مقابل الخلف",
      defaultVal: 50,
      formatVal: (v) => (v > 65 ? "Procline +" + (v - 50) : v < 35 ? "Retrocline -" + (50 - v) : "Balanced")
    },
    gizmo: { type: "arc", cx: 0.22, cy: 0.56, r: 0.14, startDeg: -45, endDeg: 45 },
    getStatus: (_sc, val) => {
      if (val > 72) return { tone: "warn", text: "خطر انتكاس وتآكل buccal plate و bony dehiscence" };
      if (val < 28) return { tone: "warn", text: "خطر تسطح بروفيل الوجه في الفك الراجع" };
      return { tone: "ok", text: "توازن القواطع مع دعم الشفة والأنسجة الرخوة" };
    },
    targets: [
      {
        id: "p2-t2-dehisc",
        labelAr: "اختراق الصفيحة الخدية Dehiscence",
        titleEn: "Buccal Plate & Bony Dehiscence",
        descIq: "التوسيع وتقديم القواطع الزايد يخلي الجذر يخترق الـ buccal plate ويسبب bony dehiscence",
        posPct: { x: 20, y: 38 },
        syncKeywords: ["perforating the buccal plate", "bony dehiscence"]
      },
      {
        id: "p2-t2-relapse",
        labelAr: "دفع الشفة والانتكاس",
        titleEn: "Instability & Lip Pushback Relapse",
        descIq: "إمالة القواطع للأمام تنقل السن لمكان غير مستقر فتدفعه الشفة والخد للخلف ويحدث relapse",
        posPct: { x: 24, y: 64 },
        syncKeywords: ["areas of increased instability", "lips and cheeks to push the teeth back", "cause relapse"]
      },
      {
        id: "p2-t2-naso",
        labelAr: "زيادة الزاوية الأنفية الشفوية وكبر الأنف",
        titleEn: "Increased Nasolabial Angle & Large Nose",
        descIq: "ممنوع الإفراط في إرجاع القواطع العلوية عند زاوية nasolabial angle كبيرة وأنف كبير",
        posPct: { x: 52, y: 35 },
        syncKeywords: ["increased nasolabial angle, large nose"]
      },
      {
        id: "p2-t2-12mm",
        labelAr: "بروز 12 ملم وفك سفلي راجع",
        titleEn: "12 mm Overjet & Retrognathic Mandible",
        descIq: "الحالة ذات الـ 12 mm overjet سببها الرئيسي الفك السفلي الراجع retrognathic mandible",
        posPct: { x: 53, y: 63 },
        syncKeywords: ["overjet of 12 mm", "retrognathic mandible"]
      },
      {
        id: "p2-t2-flat",
        labelAr: "تسطح بروفيل الوجه بالإرجاع",
        titleEn: "Flattening of Facial Profile",
        descIq: "تقليل الـ 12 ملم بإرجاع القواطع العلوية فقط يسطح الشفة والبروفيل بشكل سيئ وغير متوقع",
        posPct: { x: 81, y: 49 },
        syncKeywords: ["flattening of the facial profile", "unfavourably flatten the facial profile"]
      }
    ],
    scenarios: [
      {
        id: "p2t2-sc1",
        labelAr: "تصفط الأسنان لا يكفي",
        badgeEn: "Teeth vs Facial Aesthetics",
        highlightTargetId: "p2-t2-naso",
        camera: { xPct: 50, yPct: 50, zoom: 1.0 },
        defaultParam: 50,
        duration: 6.5,
        seeIq: "اللوحة تجمع المقطع العظمي للسن يساراً وبروفيل الـ 12 ملم وسطاً والوجه المسطح يميناً",
        whyIq: "الأسنان المصطفة وحدها لا تصنع جمالاً لازم نحسب موقعها داخل الوجه وأثرها على الشفاه فوقها",
        tipIq: "الأسنان العدلة لا تضمن بالضرورة ابتسامة جميلة وجمال وجه مناسب",
        tipEn: "Straight teeth do not necessarily create a good smile and appropriate facial aesthetics."
      },
      {
        id: "p2t2-sc2",
        labelAr: "تأثير الثقافة والموضة",
        badgeEn: "Protrusive Profile Trend",
        highlightTargetId: "p2-t2-relapse",
        camera: { xPct: 24, yPct: 54, zoom: 1.35 },
        defaultParam: 62,
        duration: 6.0,
        seeIq: "الشفة تتكئ على التاج المائل للأمام طلباً لامتلاء ودعم أكثر للشفاه",
        whyIq: "تقييم الجمال يتأثر بالثقافة والموضة وهناك توجه حديث لبروز خفيف عبر proclination لدعم الشفة",
        tipIq: "الترند الحديث يميل لـ proclination الأسنان العلوية والسفلية لزيادة lip support",
        tipEn: "Recent trend towards more protrusive profiles, with proclination of both the upper and lower dentitions to produce more lip support."
      },
      {
        id: "p2t2-sc3",
        labelAr: "الخطر 1 الانتكاس",
        badgeEn: "Risk 1 Instability & Relapse",
        highlightTargetId: "p2-t2-relapse",
        camera: { xPct: 23, yPct: 60, zoom: 1.55 },
        defaultParam: 80,
        duration: 6.5,
        seeIq: "عضلة الشفة والخد تضغط باتجاه الخلف على القاطع المقدم للأمام",
        whyIq: "الأول في مخاطر الـ proclination نقل القواطع لمنطقة غير مستقرة فتدفعها الشفاه والخدود للخلف فتنتكس",
        tipIq: "أول خطر للـ proclination هو عدم الاستقرار ودفع الشفة والخد للسن نحو الـ relapse",
        tipEn: "Firstly, proclination of incisors may move the teeth into areas of increased instability, with a tendency for the lips and cheeks to push the teeth back and cause relapse."
      },
      {
        id: "p2t2-sc4",
        labelAr: "الخطر 2 Bony Dehiscence",
        badgeEn: "Risk 2 Buccal Perforation",
        highlightTargetId: "p2-t2-dehisc",
        camera: { xPct: 20, yPct: 40, zoom: 1.65 },
        defaultParam: 88,
        duration: 6.5,
        seeIq: "الجذر يخترق الصفيحة العظمية الخدية مسبباً انكشافاً وشقاً عظمياً باللثة",
        whyIq: "ثاني خطر للتوسيع والـ proclination الزائد هو ثقب الـ buccal plate وحدوث bony dehiscence وتضرر اللثة",
        tipIq: "التوسيع والإمالة الزائدة تخترق buccal plate وتسبب bony dehiscence",
        tipEn: "Excess expansion and proclination may lead to teeth perforating the buccal plate, causing bony dehiscence."
      },
      {
        id: "p2t2-sc5",
        labelAr: "موانع الإرجاع الثلاثة",
        badgeEn: "3 Retroclination Contraindications",
        highlightTargetId: "p2-t2-naso",
        camera: { xPct: 52, yPct: 44, zoom: 1.48 },
        defaultParam: 22,
        duration: 7.0,
        seeIq: "رأس ثلاثي الأبعاد يظهر الأنف الكبير وزاوية nasolabial المنفرجة والذقن المتراجع",
        whyIq: "الإفراط بترجيع القواطع العلوية ممنوع خصوصاً مع زيادة nasolabial angle وكبر الأنف ورجوع الفك السفلي",
        tipIq: "موانع إرجاع القواطع العلوية الثلاثة زيادة nasolabial angle وأنف كبير وفك سفلي راجع",
        tipEn: "Particularly contraindicated in patients with an increased nasolabial angle, large nose, and retrognathic mandible."
      },
      {
        id: "p2t2-sc6",
        labelAr: "حالة Overjet 12 mm",
        badgeEn: "12 mm Overjet Case",
        highlightTargetId: "p2-t2-12mm",
        camera: { xPct: 53, yPct: 58, zoom: 1.5 },
        defaultParam: 25,
        duration: 6.5,
        seeIq: "مسافة 12 ملم بين القاطع العلوي والسفلي مع فك سفلي متراجع للخلف",
        whyIq: "رغم شكوى المريض من بروز أسنانه العلوية إلا أن الجزء الأكبر من المشكلة هو الفك السفلي الراجع",
        tipIq: "المريض جاء بـ overjet 12 mm وسبب كبير من المشكلة هو retrognathic mandible",
        tipEn: "Patient presented with a markedly increased overjet of 12 mm. A large proportion of the problem is the retrognathic mandible."
      },
      {
        id: "p2t2-sc7",
        labelAr: "تسطح الوجه السالب",
        badgeEn: "Unfavourable Flattening",
        highlightTargetId: "p2-t2-flat",
        camera: { xPct: 81, yPct: 49, zoom: 1.5 },
        defaultParam: 15,
        duration: 6.5,
        seeIq: "البروفيل الجانبي باليمين يبين انغمار الشفة العلوية للداخل عند سحب القواطع فقط",
        whyIq: "استجابة الأنسجة الرخوة غير مضمونة التوقع وسحب القواطع 12 ملم لوحده يسطح الوجه بشكل غير مرغوب",
        tipIq: "تقليل overjet كبير بترجيع القواطع وحدها يسطح بروفيل الوجه بشكل سيئ",
        tipEn: "Reducing the overjet by reduction of the incisors alone would unfavourably flatten the facial profile."
      }
    ],
    drawOverlay(ctx, vw, vh, tNorm, state, toPx, h) {
      const sc = state.scenarioIdx;
      const pL = toPx(0.21, 0.45);
      const pC = toPx(0.52, 0.48);
      const pR = toPx(0.81, 0.49);
      const angShift = ((state.paramVal - 50) / 50) * 18;
      if (sc <= 3 || state.paramVal > 65) {
        h.drawFixedAngleArc(ctx, pL.x, pL.y + vh * 0.08, vw * 0.06, -110, -70 + angShift, "#f59e0b", "Proclination");
        h.drawShockRings(ctx, pL.x - vw * 0.04, pL.y - vh * 0.06, tNorm, vw * 0.04, "#f59e0b", 2);
      }
      if (sc >= 4 || state.paramVal < 35) {
        h.drawFixedAngleArc(ctx, pC.x - vw * 0.02, pC.y - vh * 0.11, vw * 0.055, -20, 45 - angShift * 0.5, "#38bdf8", "Nasolabial");
        h.drawFixedGuide(ctx, pC.x - vw * 0.04, pC.y + vh * 0.14, pC.x + vw * 0.05, pC.y + vh * 0.14, "12 mm Overjet", "#facc15");
      }
      if (sc === 6) {
        h.drawFlowTrack(ctx, [toPx(0.85, 0.48), toPx(0.75, 0.48)], tNorm, "#f59e0b", 3);
        h.drawCanvasPill(ctx, pR.x, vh * 0.22, "Flattened Profile", "warn");
      }
    }
  },

  "p3-t1": {
    id: "p3-t1-studio",
    titleAr: "تحليل المسافة وتناسق القوسين والعلاقات بالأبعاد الثلاثة",
    titleEn: "Space Analysis, Arch Symmetry & 3D Relationships",
    imageUrl: "/src/assets/images/ortho_p3_t1_space_3d_1797005034467.jpg",
    supportsXray: false,
    mmWidth: 130,
    paramControl: {
      labelAr: "مقدار التفاوت والمسافة المطلوبة",
      defaultVal: 55,
      formatVal: (v) => "Space " + ((v - 50) * 0.2).toFixed(1) + " mm"
    },
    gizmo: { type: "line", x1: 0.14, y1: 0.83, x2: 0.44, y2: 0.83 },
    getStatus: (_sc, val) => {
      if (val < 38) return { tone: "warn", text: "نقص مسافة وازدحام شديد" };
      if (val > 72) return { tone: "info", text: "فراغات أو قواطع مائلة للأمام" };
      return { tone: "ok", text: "تحليل المسافة ومقارنة الأسنان بالهيكل" };
    },
    targets: [
      {
        id: "p3-t1-crowd",
        labelAr: "الازدحام والفراغات والتناظر",
        titleEn: "Crowding, Spacing & Arch Symmetry",
        descIq: "تقييم كمية الازدحام أو الفراغات وشكل وتناظر كل قوس بين اليمين واليسار",
        posPct: { x: 20, y: 40 },
        syncKeywords: ["amount of crowding or spacing in each arch", "shape and symmetry within each arch"]
      },
      {
        id: "p3-t1-tsd",
        labelAr: "تفاوت حجم الأسنان TSD",
        titleEn: "Tooth Size Discrepancies",
        descIq: "تحديد أي تفاوت بأحجام الأسنان مثل صغر القاطع الجانبي الذي يحدد المسافة المطلوبة",
        posPct: { x: 26, y: 63 },
        syncKeywords: ["tooth size discrepancies identified", "space analysis"]
      },
      {
        id: "p3-t1-incl",
        labelAr: "ميلان القواطع العلوية والسفلية",
        titleEn: "Upper & Lower Incisor Inclination",
        descIq: "تقييم زاوية ميلان القواطع لأن تعديلها يستهلك أو يحرر مساحة بالـ space analysis",
        posPct: { x: 50, y: 48 },
        syncKeywords: ["inclination of the upper and lower incisors"]
      },
      {
        id: "p3-t1-3d",
        labelAr: "تمييز عوامل الأسنان عن الهيكلية",
        titleEn: "Dental vs Skeletal in 3 Planes",
        descIq: "تمييز عوامل الأسنان عن العوامل الهيكلية بالمستويات الثلاثة عرضي وأمامي خلفي وعمودي",
        posPct: { x: 80, y: 46 },
        syncKeywords: ["distinguishing between the dental and skeletal factors", "all three dimensions"]
      }
    ],
    scenarios: [
      {
        id: "p3t1-sc1",
        labelAr: "الازدحام والفراغات",
        badgeEn: "Crowding & Spacing",
        highlightTargetId: "p3-t1-crowd",
        camera: { xPct: 22, yPct: 44, zoom: 1.48 },
        defaultParam: 32,
        duration: 6.5,
        seeIq: "القوس الإطباقي باليسار يكشف تراكب الأسنان المزدحمة ووجود فراغ بالجهة الأخرى",
        whyIq: "أول رقم يدخل بحساب الخطة هو كمية الازدحام أو الفراغات الموجودة داخل كل قوس أسنان",
        tipIq: "يجب قياس كمية crowding و spacing في كل قوس قبل تقرير طريقة التصحيح",
        tipEn: "The amount of crowding or spacing in each arch needs to be assessed."
      },
      {
        id: "p3t1-sc2",
        labelAr: "ميلان القواطع",
        badgeEn: "Incisor Inclination",
        highlightTargetId: "p3-t1-incl",
        camera: { xPct: 50, yPct: 48, zoom: 1.55 },
        defaultParam: 55,
        duration: 6.5,
        seeIq: "المقطع الوسطي يوضح محور القاطع العلوي والقاطع السفلي وزاوية ميلانهم",
        whyIq: "إرجاع قواطع بارزة يحتاج مساحة إضافية بينما تعديل قواطع راجعة يوفر مساحة جديدة",
        tipIq: "ميلان القواطع العلوية والسفلية يغير كمية المسافة المطلوبة بالعلاج",
        tipEn: "The inclination of the upper and lower incisors affects the amount of space required."
      },
      {
        id: "p3t1-sc3",
        labelAr: "تفاوت حجم الأسنان",
        badgeEn: "Tooth Size Discrepancy",
        highlightTargetId: "p3-t1-tsd",
        camera: { xPct: 24, yPct: 60, zoom: 1.55 },
        defaultParam: 62,
        duration: 6.0,
        seeIq: "قاطع جانبي صغير الحجم يترك فرقاً في التناسب بين الفكين",
        whyIq: "اكتشاف تفاوت حجم الأسنان ضروري حتى ينقفل الإطباق بتطابق تام بالنهاية",
        tipIq: "يحدد الطبيب أي tooth size discrepancies مع تقييم المسافة",
        tipEn: "Any tooth size discrepancies identified will play a major role in assessing the amount of space required."
      },
      {
        id: "p3t1-sc4",
        labelAr: "تحليل المسافة والتناظر",
        badgeEn: "Space Analysis & Symmetry",
        highlightTargetId: "p3-t1-crowd",
        camera: { xPct: 22, yPct: 48, zoom: 1.38 },
        defaultParam: 50,
        duration: 6.5,
        seeIq: "خط المنتصف يقطع القوس لمقارنة تناسق وشكل اليمين واليسار",
        whyIq: "العملية كلها اسمها space analysis وتقترن بتسجيل شكل القوس وتناسقه",
        tipIq: "عملية تحديد كمية المسافة المطلوبة تُعرف بـ space analysis",
        tipEn: "The process of determining the amount of space required is called 'space analysis'."
      },
      {
        id: "p3t1-sc5",
        labelAr: "الأبعاد الثلاثة للوجه",
        badgeEn: "3D Planes Diagnosis",
        highlightTargetId: "p3-t1-3d",
        camera: { xPct: 79, yPct: 48, zoom: 1.48 },
        defaultParam: 70,
        duration: 6.5,
        seeIq: "جمجمة ثلاثية الأبعاد باليمين تبرز المستويات الثلاثة transverse و AP و vertical",
        whyIq: "هدف الوصف فصل عوامل الأسنان عن العوامل الهيكلية العظمية داخل كل مستوى من المستويات الثلاثة",
        tipIq: "نوصف الإطباق ونميز dental factors عن skeletal factors في كل مستوى",
        tipEn: "Distinguishing between the dental and skeletal factors contributing to the malocclusion in each plane."
      },
      {
        id: "p3t1-sc6",
        labelAr: "الأسنان أسهل من الهيكلي",
        badgeEn: "Dental vs Skeletal Ease",
        highlightTargetId: "p3-t1-3d",
        camera: { xPct: 50, yPct: 50, zoom: 1.0 },
        defaultParam: 80,
        duration: 6.5,
        seeIq: "مقارنة بين حركة الأسنان السهلة وسطاً وتعديل أساس العظم الأصعب يميناً",
        whyIq: "سوء الإطباق الناتج عن مشاكل الأسنان فقط أسهل بالتصحيح من المشاكل المرتبطة بأساس عظمي هيكلي",
        tipIq: "أسهل تصحيح سوء إطباق بالأسنان فقط أما المشاكل الهيكلية الكامنة فأصعب علاجاً",
        tipEn: "Generally, it is easier to correct malocclusions that are due to dental problems alone—underlying skeletal problems are often more difficult to treat."
      }
    ],
    drawOverlay(ctx, vw, vh, tNorm, state, toPx, h) {
      const sc = state.scenarioIdx;
      const pL = toPx(0.22, 0.48);
      const pC = toPx(0.50, 0.48);
      const pR = toPx(0.80, 0.48);
      if (sc === 0 || sc === 2 || sc === 3) {
        h.drawFixedGuide(ctx, pL.x, vh * 0.24, pL.x, vh * 0.74, "Arch Symmetry", "#5eead4");
        h.drawShockRings(ctx, pL.x, pL.y, tNorm, vw * 0.06, "#38bdf8", 2);
      }
      if (sc === 1) {
        const tilt = ((state.paramVal - 50) / 50) * 16;
        h.drawFixedAngleArc(ctx, pC.x, pC.y, vw * 0.075, -110, -70 + tilt, "#facc15", "Inclination");
      }
      if (sc >= 4) {
        h.drawFixedGuide(ctx, pR.x - vw * 0.08, pR.y, pR.x + vw * 0.08, pR.y, "T / AP / V", "#38bdf8");
        h.drawCanvasPill(ctx, pR.x, vh * 0.22, "Dental Easier vs Skeletal", "warn");
      }
    }
  },

  "p3-t2": {
    id: "p3-t2-studio",
    titleAr: "الخيارات الثلاثة لعلاج المشاكل الهيكلية وترتيب الصعوبة",
    titleEn: "Three Skeletal Options: Camouflage, Growth Mod & Surgery",
    imageUrl: "/src/assets/images/ortho_p3_t2_skeletal_3opt_1797005034382.jpg",
    supportsXray: false,
    mmWidth: 140,
    paramControl: {
      labelAr: "شدة الاختلاف الهيكلي وعمر المريض",
      defaultVal: 48,
      formatVal: (v) => (v < 35 ? "Mild Discrepancy" : v < 72 ? "Growing Mod" : "Adult Severe")
    },
    gizmo: { type: "line", x1: 0.16, y1: 0.84, x2: 0.84, y2: 0.84 },
    getStatus: (_sc, val) => {
      if (val < 35) return { tone: "ok", text: "خيار 1 التمويه التقويمي Camouflage" };
      if (val < 72) return { tone: "info", text: "خيار 2 تعديل النمو للنامين فقط" };
      return { tone: "warn", text: "خيار 3 الجراحة التقويمية للبالغين والشديد" };
    },
    targets: [
      {
        id: "p3-t2-camo",
        labelAr: "التمويه التقويمي Camouflage",
        titleEn: "Orthodontic Camouflage",
        descIq: "نقبل الاختلاف الهيكلي مثل ما هو ونحرك الأسنان الأمامية لعلاقة صنف أول Class I",
        posPct: { x: 20, y: 47 },
        syncKeywords: ["Orthodontic camouflage: Treatment with orthodontic camouflage", "Class I relationship"]
      },
      {
        id: "p3-t2-growth",
        labelAr: "تعديل النمو للنامين فقط",
        titleEn: "Growth Modification (Dentofacial Orthopaedics)",
        descIq: "اسمه الثاني dentofacial orthopaedics ويشتغل فقط عند المرضى النامين لإحداث تغيير بسيط بالعظم",
        posPct: { x: 50, y: 47 },
        syncKeywords: ["Growth modification: This type of treatment is also known as dentofacial orthopaedics", "only possible in growing patients"]
      },
      {
        id: "p3-t2-hier",
        labelAr: "هرم السهولة AP ثم V ثم T",
        titleEn: "Hierarchy: AP > Vertical > Transverse",
        descIq: "سواء بالتمويه أو بتعديل النمو فالأسهل AP ثم العمودي وأصعبهم دائماً العرضي Transverse",
        posPct: { x: 35, y: 27 },
        syncKeywords: ["easier to camouflage anteroposterior", "even more difficult to alter transverse"]
      },
      {
        id: "p3-t2-surg",
        labelAr: "العلاج التقويمي الجراحي للبالغين",
        titleEn: "Orthodontic-Surgical Treatment",
        descIq: "تصحيح جراحي للفك مع تقويم للمرضى مكتملي النمو والحالات الشديدة أو عند فشل التمويه جمالياً",
        posPct: { x: 80, y: 48 },
        syncKeywords: ["Orthodontic-surgical treatment", "patients who are fully grown", "compromised facial result"]
      }
    ],
    scenarios: [
      {
        id: "p3t2-sc1",
        labelAr: "خيار 1 التمويه",
        badgeEn: "Option 1 Camouflage",
        highlightTargetId: "p3-t2-camo",
        camera: { xPct: 20, yPct: 48, zoom: 1.5 },
        defaultParam: 24,
        duration: 6.5,
        seeIq: "باليسار نرى الأسنان الأمامية تتعدل إلى Class I بينما القاعدة العظمية تبقى كما هي",
        whyIq: "نقبل فرق العظم ولا نجري جراحة بل نحرك القواطع لعلاقة Class I لإخفاء المشكلة الهيكلية",
        tipIq: "التمويه يعني قبول الفرق الهيكلي وتحريك الأسنان الأمامية إلى Class I",
        tipEn: "Skeletal discrepancy is accepted, but the labial teeth are moved into a Class I relationship."
      },
      {
        id: "p3t2-sc2",
        labelAr: "شرط نجاح التمويه",
        badgeEn: "Smaller Skeletal = Better",
        highlightTargetId: "p3-t2-camo",
        camera: { xPct: 22, yPct: 50, zoom: 1.4 },
        defaultParam: 30,
        duration: 6.0,
        seeIq: "القاعدة العظمية باليسار تبرز أن نجاح التمويه مرهون بصغر الفرق العظمي",
        whyIq: "كل ما كانت مشاركة العظم بسوء الإطباق أصغر كان احتمال نجاح التمويه أكبر",
        tipIq: "كلما صغرت المساهمة الهيكلية زادت إمكانية نجاح الـ orthodontic camouflage",
        tipEn: "The smaller the skeletal contribution to the malocclusion, the more likely that orthodontic camouflage will be possible."
      },
      {
        id: "p3t2-sc3",
        labelAr: "هرم السهولة بالتمويه",
        badgeEn: "Camouflage: AP > V > T",
        highlightTargetId: "p3-t2-hier",
        camera: { xPct: 34, yPct: 40, zoom: 1.35 },
        defaultParam: 32,
        duration: 6.5,
        seeIq: "مسار متدرج يوضح أن الأمامي الخلفي أسهل من العمودي وأصعبهم العرضي",
        whyIq: "تحريك الأسنان للأمام والخلف يتدارك فرق الـ AP بسهولة أكبر من العضة العمودية أو الضيق العرضي",
        tipIq: "أسهل تمويه AP ثم vertical ثم transverse الأصعب إطلاقاً",
        tipEn: "It is easier to camouflage anteroposterior skeletal problems than vertical problems, which in turn are easier to camouflage than transverse problems."
      },
      {
        id: "p3t2-sc4",
        labelAr: "خيار 2 تعديل النمو",
        badgeEn: "Growth Mod (Growing Only)",
        highlightTargetId: "p3-t2-growth",
        camera: { xPct: 50, yPct: 48, zoom: 1.5 },
        defaultParam: 54,
        duration: 6.5,
        seeIq: "بالوسط جمجمة شابة ومفصل نامي مع جهاز وظيفي يوجه نمو الفكين",
        whyIq: "يُسمى dentofacial orthopaedics وهو ممكن فقط لدى المرضى النامين لتعديل نمط العظم قليلاً",
        tipIq: "يُعرف أيضاً بـ dentofacial orthopaedics وممكن فقط بالمرضى النامين",
        tipEn: "This type of treatment is also known as dentofacial orthopaedics, and is only possible in growing patients."
      },
      {
        id: "p3t2-sc5",
        labelAr: "تعديل النمو بالأبعاد",
        badgeEn: "Growth Mod: AP > V > T",
        highlightTargetId: "p3-t2-hier",
        camera: { xPct: 50, yPct: 45, zoom: 1.38 },
        defaultParam: 58,
        duration: 6.5,
        seeIq: "معظم أجهزة تعديل النمو تستهدف البعد الأمامي الخلفي أولاً",
        whyIq: "أغلب تعديل النمو يُستعمل للمشاكل الأمامية الخلفية لأن العمودي أصعب وتعديل العرضي الهيكلي أصعب بعد",
        tipIq: "تعديل النمو يغير النمط الهيكلي قليلاً وغالباً بالـ AP ثم vertical ثم transverse",
        tipEn: "Most growth modification is used to correct anteroposterior discrepancies as it is harder in vertical and even more difficult in transverse."
      },
      {
        id: "p3t2-sc6",
        labelAr: "خيار 3 الجراحة والبالغين",
        badgeEn: "Option 3 Surgical",
        highlightTargetId: "p3-t2-surg",
        camera: { xPct: 80, yPct: 48, zoom: 1.5 },
        defaultParam: 85,
        duration: 6.5,
        seeIq: "باليمين جمجمة مكتملة النمو مع خطوط القطع الجراحي العظمي للفك العلوي والسفلي مع البراكيت",
        whyIq: "للمرضى مكتملي النمو وذوي المشاكل الهيكلية الشديدة أو مشاكل الأسنان وعظم الفك المحيط بالجذور الخارجة عن نطاق التقويم وحده",
        tipIq: "الجراحة التقويمية للبالغين ذوي المشاكل الهيكلية أو مشاكل الأسنان وعظم الفك المحيط بالجذور الشديدة جداً",
        tipEn: "Undertaken on patients who are fully grown, and for patients with severe skeletal or very severe dento-alveolar problems."
      },
      {
        id: "p3t2-sc7",
        labelAr: "فات النمو ويفسد التمويه",
        badgeEn: "When Camouflage Fails Face",
        highlightTargetId: "p3-t2-surg",
        camera: { xPct: 80, yPct: 50, zoom: 1.45 },
        defaultParam: 92,
        duration: 6.5,
        seeIq: "تكامل التقويم قبل الجراحة وبعدها لضبط أجمل تناسق للوجه والأسنان",
        whyIq: "نلجأ للجراحة أيضاً إذا المريض أكبر من عمر تعديل النمو والتمويه التقويمي راح يطلع نتيجة وجهية مشوهة",
        tipIq: "يستطب الجراحي إذا كان المريض أكبر من تعديل النمو والتمويه يسيء لنتيجة الوجه",
        tipEn: "Also indicated if the patient is too old for growth modification, and orthodontic camouflage would produce a compromised facial result."
      }
    ],
    drawOverlay(ctx, vw, vh, tNorm, state, toPx, h) {
      const sc = state.scenarioIdx;
      const c1 = toPx(0.20, 0.48);
      const c2 = toPx(0.50, 0.48);
      const c3 = toPx(0.80, 0.48);
      if (sc <= 2) {
        h.drawSpotlight(ctx, c1.x, c1.y, vw * 0.13, "rgba(16, 185, 129, 0.25)");
        h.drawCanvasPill(ctx, c1.x, vh * 0.22, "Camouflage: AP > V > T", "ok");
      } else if (sc === 3 || sc === 4) {
        h.drawSpotlight(ctx, c2.x, c2.y, vw * 0.13, "rgba(56, 189, 248, 0.28)");
        h.drawFlowTrack(ctx, [toPx(0.45, 0.56), toPx(0.56, 0.46)], tNorm, "#38bdf8", 3);
        h.drawCanvasPill(ctx, c2.x, vh * 0.22, "Dentofacial Orthopaedics", "info");
      } else {
        h.drawSpotlight(ctx, c3.x, c3.y, vw * 0.13, "rgba(245, 158, 11, 0.28)");
        h.drawFixedGuide(ctx, c3.x - vw * 0.05, c3.y - vh * 0.06, c3.x + vw * 0.05, c3.y - vh * 0.06, "Orthognathic", "#facc15");
      }
    }
  },

  "p4-t1": {
    id: "p4-t1-studio",
    titleAr: "صحة الفم والارتكاز على القوس السفلي واستثناءات التحريك",
    titleEn: "Oral Health & Lower Labial Segment Planning",
    imageUrl: "/src/assets/images/ortho_p4_t1_oral_lower_1797005035365.jpg",
    supportsXray: false,
    mmWidth: 130,
    paramControl: {
      labelAr: "اتجاه وميل القواطع السفلية والنظافة",
      defaultVal: 50,
      formatVal: (v) => (v > 64 ? "Procline Lower" : v < 36 ? "Retrocline Lower" : "Neutral Zone")
    },
    gizmo: { type: "arc", cx: 0.80, cy: 0.54, r: 0.14, startDeg: -45, endDeg: 45 },
    getStatus: (_sc, val) => {
      if (val > 68) return { tone: "info", text: "تقديم القواطع السفلية بأربع استثناءات" };
      if (val < 32) return { tone: "warn", text: "إرجاع السفلي Class III أو Bimaxillary" };
      return { tone: "ok", text: "منطقة الاستقرار النسبي بين اللسان والشفة" };
    },
    targets: [
      {
        id: "p4-t1-decalc",
        labelAr: "تكلس المينا والتسوس حول البراكيت",
        titleEn: "Enamel Decalcifications & Caries",
        descIq: "إهمال النظافة مع الجهاز الثابت يسبب بقع بيضاء بالمينا decalcifications وتسوس حول البراكيت",
        posPct: { x: 19, y: 40 },
        syncKeywords: ["enamel decalcifications or caries around the fixed appliance brackets"]
      },
      {
        id: "p4-t1-disease",
        labelAr: "الأمراض النشطة قبل والتيجان بعد",
        titleEn: "Active Disease vs Definitive Restorations",
        descIq: "الأمراض النشطة قبل بدء التقويم بينما التيجان والجسور النهائية بعد صف الأسنان",
        posPct: { x: 24, y: 66 },
        syncKeywords: ["crowns and bridges, may be placed after alignment", "all active disease must be fully treated before"]
      },
      {
        id: "p4-t1-neutral",
        labelAr: "منطقة التوازن بين اللسان والشفاه",
        titleEn: "Lower Labial Segment Neutral Zone",
        descIq: "القواطع السفلية تقع بمنطقة استقرار نسبي بين اللسان داخلياً والشفاه والخدود خارجياً",
        posPct: { x: 51, y: 50 },
        syncKeywords: ["based around the lower labial segment", "between the tongue lingually, and the lips and cheeks labially"]
      },
      {
        id: "p4-t1-proc",
        labelAr: "تقديم القواطع السفلية Procline 4",
        titleEn: "Procline Lower Incisors (4 Cases)",
        descIq: "ازدحام خفيف وعضة عميقة Class II div 2 ومص الإصبع وتقليل overjet كبير بدون جراحة",
        posPct: { x: 80, y: 38 },
        syncKeywords: ["procline the lower incisors", "Class II div 2", "digit-sucking habit"]
      },
      {
        id: "p4-t1-retro",
        labelAr: "إرجاع السفلي Retrocline 2",
        titleEn: "Retrocline Lower Incisors (2 Cases)",
        descIq: "تمويه سوء إطباق Class III وعلاج بروز الأسنان في الفكين bimaxillary dental proclination",
        posPct: { x: 81, y: 66 },
        syncKeywords: ["retroclined to camouflage a Class III", "bimaxillary dental proclination"]
      }
    ],
    scenarios: [
      {
        id: "p4t1-sc1",
        labelAr: "صحة الفم أول خطوة",
        badgeEn: "Oral Health First",
        highlightTargetId: "p4-t1-disease",
        camera: { xPct: 21, yPct: 50, zoom: 1.45 },
        defaultParam: 50,
        duration: 6.5,
        seeIq: "مقارنة بين البراكيت المصاب وبجانبه سن نظيف مرمم وصحي",
        whyIq: "أول بند في أي خطة تقويمية تأسيس صحة الفم والمحافظة عليها قبل أي إجراء متقدم",
        tipIq: "صحة الفم الجيدة إلزامية قبل الشروع بأي علاج أسنان متقدم أو تقويم",
        tipEn: "The first part of any orthodontic treatment plan is to establish and maintain good oral health."
      },
      {
        id: "p4t1-sc2",
        labelAr: "النشط قبل والتاج بعد",
        badgeEn: "Restorations After Alignment",
        highlightTargetId: "p4-t1-disease",
        camera: { xPct: 24, yPct: 60, zoom: 1.55 },
        defaultParam: 48,
        duration: 6.5,
        seeIq: "تاج سليم يركب لاحقاً على سن مصفوف بموضعه الصحيح بعد انتهاء التقويم",
        whyIq: "كل الأمراض النشطة تعالج قبل التقويم أما التركيبات النهائية كالتيجان والجسور فبعد صف الأسنان",
        tipIq: "احفظ الفارق كل active disease قبل التقويم والـ crowns and bridges بعد الـ alignment",
        tipEn: "Definitive restorations, such as crowns and bridges, may be placed after alignment, while all active disease must be treated before."
      },
      {
        id: "p4t1-sc3",
        labelAr: "مخاطر ضعف النظافة",
        badgeEn: "Decalcifications & Caries",
        highlightTargetId: "p4-t1-decalc",
        camera: { xPct: 20, yPct: 40, zoom: 1.6 },
        defaultParam: 52,
        duration: 6.5,
        seeIq: "بقع بيضاء طباشيرية وتسوس تحيط بقاعدة البراكيت المعدني بالجهة اليسرى",
        whyIq: "التفريش الضعيف حول الجهاز الثابت يرفع بشدة خطر تكلس المينا والتسوس الدائم",
        tipIq: "النتيجة المباشرة لسوء نظافة الفم مع الجهاز الثابت enamel decalcifications أو caries",
        tipEn: "Greater risk of inducing either enamel decalcifications or caries around the fixed appliance brackets."
      },
      {
        id: "p4t1-sc4",
        labelAr: "أساس القوس السفلي",
        badgeEn: "Lower Labial Foundation",
        highlightTargetId: "p4-t1-neutral",
        camera: { xPct: 51, yPct: 50, zoom: 1.48 },
        defaultParam: 50,
        duration: 6.5,
        seeIq: "القواطع السفلية بالوسط كمركز تخطيط يبنى حوله باقي الإطباق",
        whyIq: "بمجرد ما نثبت موضع الـ lower labial segment نخطط القوس العلوي وبقية الإطباق حولها",
        tipIq: "التخطيط العلاجي يرتكز تقليدياً على lower labial segment",
        tipEn: "Traditionally, treatment planning has been based around the lower labial segment."
      },
      {
        id: "p4t1-sc5",
        labelAr: "منطقة الاستقرار النسبي",
        badgeEn: "Neutral Zone Equilibrium",
        highlightTargetId: "p4-t1-neutral",
        camera: { xPct: 51, yPct: 52, zoom: 1.55 },
        defaultParam: 50,
        duration: 6.5,
        seeIq: "توازن قوى اللسان من الداخل والشفاه والخدود من الخارج على القواطع السفلية",
        whyIq: "نحافظ غالباً على موقعها لأنها تقع بمنطقة استقرار نسبي وتحريكها المفرط يزيد الانتكاس",
        tipIq: "محصورة بين اللسان lingually والشفاه والخدود labially and buccally",
        tipEn: "Positioned in an area of relative stability between the tongue lingually, and the lips and cheeks labially and buccally."
      },
      {
        id: "p4t1-sc6",
        labelAr: "تقديم السفلي 4 حالات",
        badgeEn: "Procline Lower (4 Cases)",
        highlightTargetId: "p4-t1-proc",
        camera: { xPct: 80, yPct: 42, zoom: 1.5 },
        defaultParam: 80,
        duration: 7.0,
        seeIq: "القاطع المائل للأمام باليمين مع سهم التقدم المحكوم للأربعة استثناءات",
        whyIq: "مسموح نقدم السفلي بالازدحام الخفيف والعضة العميقة Class II div 2 ومص الإصبع وoverjet كبير بدون جراحة",
        tipIq: "أربع حالات procline للأسفل احفظها نصاً للامتحان",
        tipEn: "1. Mild lower anterior crowding, 2. Deep bite esp Class II div 2, 3. Digit-sucking habit, 4. Large overjet when surgery declined."
      },
      {
        id: "p4t1-sc7",
        labelAr: "إرجاع السفلي حالتان",
        badgeEn: "Retrocline Lower (2 Cases)",
        highlightTargetId: "p4-t1-retro",
        camera: { xPct: 80, yPct: 60, zoom: 1.5 },
        defaultParam: 20,
        duration: 6.5,
        seeIq: "القاطع المائل للخلف لتمويه Class III أو علاج بروز الفكين المزدوج",
        whyIq: "نرجع القواطع السفلية فقط عند تمويه Class III أو في علاج الـ bimaxillary dental proclination",
        tipIq: "حالتا إرجاع السفلي تمويه Class III وعلاج bimaxillary dental proclination",
        tipEn: "Lower incisors can also be retroclined to camouflage a Class III malocclusion, or in the treatment of bimaxillary dental proclination."
      },
      {
        id: "p4t1-sc8",
        labelAr: "تحذير الاستقرار والتثبيت",
        badgeEn: "Retention Warning",
        highlightTargetId: "p4-t1-retro",
        camera: { xPct: 78, yPct: 50, zoom: 1.38 },
        defaultParam: 15,
        duration: 6.0,
        seeIq: "مقارنة المحاور الثلاثة Upright مقابل Proclined مقابل Retroclined في العظم",
        whyIq: "التحريك المبالغ لموضع وميل القواطع السفلية يهدد الاستقرار فلازم ينفهم المريض التبعات للـ retention",
        tipIq: "أي تحريك مفرط للـ AP والميل يضر الثبات ويجب مناقشة التثبيت مع المريض",
        tipEn: "If AP position and inclination of lower incisors are moved excessively this may compromise stability and implications for retention discussed."
      }
    ],
    drawOverlay(ctx, vw, vh, tNorm, state, toPx, h) {
      const sc = state.scenarioIdx;
      const pL = toPx(0.21, 0.50);
      const pC = toPx(0.51, 0.50);
      const pR = toPx(0.80, 0.52);
      if (sc <= 2) {
        h.drawShockRings(ctx, pL.x, pL.y - vh * 0.08, tNorm, vw * 0.06, "#f59e0b", 2);
        h.drawCanvasPill(ctx, pL.x, vh * 0.21, "Active Disease Before Tx", "warn");
      }
      if (sc === 3 || sc === 4) {
        h.drawFlowTrack(ctx, [toPx(0.42, 0.50), pC], tNorm, "#38bdf8", 2);
        h.drawFlowTrack(ctx, [toPx(0.60, 0.50), pC], tNorm, "#5eead4", 2);
        h.drawCanvasPill(ctx, pC.x, vh * 0.21, "Neutral Zone Equilibrium", "ok");
      }
      if (sc >= 5) {
        const ang = ((state.paramVal - 50) / 50) * 20;
        h.drawFixedAngleArc(ctx, pR.x, pR.y, vw * 0.07, -110, -70 + ang, "#facc15", state.paramVal > 60 ? "Procline" : "Retrocline");
      }
    }
  },

  "p4-t2": {
    id: "p4-t2-studio",
    titleAr: "تخطيط القوس العلوي وسر علاقة الأنياب Class I",
    titleEn: "Upper Arch Positioning & Canine Class I Secret",
    imageUrl: "/src/assets/images/ortho_p4_t2_upper_canine_1797005036770.jpg",
    supportsXray: false,
    mmWidth: 120,
    paramControl: {
      labelAr: "تقدم سحب الناب العلوي لعلاقة Class I",
      defaultVal: 45,
      formatVal: (v) => "Retract " + ((100 - v) * 0.07).toFixed(1) + " mm"
    },
    gizmo: { type: "line", x1: 0.72, y1: 0.52, x2: 0.88, y2: 0.52 },
    getStatus: (_sc, val) => {
      if (val > 72) return { tone: "ok", text: "الناب بعلاقة Class I والقواطع تنضبط" };
      if (val < 30) return { tone: "warn", text: "مسافة طويلة وحاجة لدعم anchorage قوي" };
      return { tone: "info", text: "تخطيط ذهني لمسافة وحركة وجهاز الناب" };
    },
    targets: [
      {
        id: "p4-t2-env",
        labelAr: "الحدود الهيكلية والرخوة للوجه",
        titleEn: "Skeletal & Soft Tissue Confines",
        descIq: "تموضع القوس العلوي لتحقيق أفضل جمال للوجه والأسنان ضمن حدود العظم والأنسجة الرخوة",
        posPct: { x: 20, y: 47 },
        syncKeywords: ["confines of the existing skeletal and soft tissue environment", "best facial and dental aesthetic"]
      },
      {
        id: "p4-t2-secret",
        labelAr: "سر قواطع Class I بالأنياب",
        titleEn: "Class I Canine = Class I Incisors",
        descIq: "السر لتحقيق علاقة قواطع Class I هو إيصال الأنياب إلى علاقة Class I أولاً",
        posPct: { x: 50, y: 42 },
        syncKeywords: ["secret to achieving a Class I incisor relationship", "canines into a Class I relationship"]
      },
      {
        id: "p4-t2-lower3",
        labelAr: "توقع موقع الناب السفلي",
        titleEn: "Anticipate Lower Canine Position",
        descIq: "بعد صف وتثبيت القواطع السفلية نتوقع مكان الناب السفلي ثم نرجع الناب العلوي فوقه",
        posPct: { x: 51, y: 65 },
        syncKeywords: ["anticipate the position of the lower canine", "mentally reposition the maxillary canine"]
      },
      {
        id: "p4-t2-plan5",
        labelAr: "المسافة والحركة والجهاز والـ Anchorage",
        titleEn: "Space, Distance, Appliance & Anchorage",
        descIq: "هذا التخيل يحدد المسافة المطلوبة ومسافة الحركة ونوع الحركة والجهاز ومتطلبات الـ anchorage",
        posPct: { x: 80, y: 50 },
        syncKeywords: ["how much space will be required", "type of movement", "type of appliance required", "anchorage requirements"]
      }
    ],
    scenarios: [
      {
        id: "p4t2-sc1",
        labelAr: "غلاف الوجه والعظم",
        badgeEn: "Facial Confines",
        highlightTargetId: "p4-t2-env",
        camera: { xPct: 21, yPct: 48, zoom: 1.48 },
        defaultParam: 50,
        duration: 6.5,
        seeIq: "الغلاف الشفاف للبروفيل الوجهي باليسار يحدد السقف الأمامي والخلفي لوضع القوس العلوي",
        whyIq: "لازم نوضع القوس العلوي بأفضل موقع جمالي بدون ما نخرج من حدود البيئة العظمية والرخوة الحالية",
        tipIq: "القوس العلوي يتوضع داخل الوجه ضمن حدود البيئة الهيكلية والأنسجة الرخوة",
        tipEn: "Within the confines of the existing skeletal and soft tissue environment."
      },
      {
        id: "p4t2-sc2",
        labelAr: "السر الذهبي للأنياب",
        badgeEn: "Class I Canine Secret",
        highlightTargetId: "p4-t2-secret",
        camera: { xPct: 50, yPct: 48, zoom: 1.55 },
        defaultParam: 65,
        duration: 6.5,
        seeIq: "الناب العلوي يدخل بالانخفاض الصحيح خلف الناب السفلي فتتصطف القواطع تلقائياً بـ Class I",
        whyIq: "القفل الميكانيكي للأقواس بيد الأنياب فبدون أنياب Class I مستحيل قواطعك تنقفل Class I",
        tipIq: "مهم جداً السر لتحقيق قواطع Class I هو إيصال الأنياب لـ Class I",
        tipEn: "The secret to achieving a Class I incisor relationship is to get the canines into a Class I relationship."
      },
      {
        id: "p4t2-sc3",
        labelAr: "توقع الناب السفلي",
        badgeEn: "Anticipate Lower Canine",
        highlightTargetId: "p4-t2-lower3",
        camera: { xPct: 50, yPct: 58, zoom: 1.55 },
        defaultParam: 55,
        duration: 6.0,
        seeIq: "القوس السفلي المصطف بالوسط يثبت الناب السفلي كمرجع قياس للعلوي",
        whyIq: "بمجرد ما تتصف القواطع السفلية بموقعها السليم نعرف بالضبط وين يوقف الناب السفلي",
        tipIq: "من المفيد توقع مكان الناب السفلي بعد صف lower labial segment",
        tipEn: "Helpful to anticipate the position of the lower canine once the lower labial segment has been aligned."
      },
      {
        id: "p4t2-sc4",
        labelAr: "التموضع الذهني للعلوي",
        badgeEn: "Mental Repositioning",
        highlightTargetId: "p4-t2-secret",
        camera: { xPct: 52, yPct: 48, zoom: 1.45 },
        defaultParam: 70,
        duration: 6.5,
        seeIq: "محاكاة إرجاع الناب العلوي ذهنياً لينزل تماماً في علاقة Class I مع السفلي",
        whyIq: "هذا التمرين الذهني يكشف إلنا خطة القوس العلوي كاملة قبل وضع أي جهاز بالعيادة",
        tipIq: "نتخيل إعادة تموضع الناب العلوي ليكون بعلاقة Class I مع الناب السفلي",
        tipEn: "Mentally reposition the maxillary canine so that it is in a Class I relationship with the lower canine."
      },
      {
        id: "p4t2-sc5",
        labelAr: "المسافة ومسافة السحب",
        badgeEn: "Space & Distance Needed",
        highlightTargetId: "p4-t2-plan5",
        camera: { xPct: 80, yPct: 48, zoom: 1.5 },
        defaultParam: 35,
        duration: 6.5,
        seeIq: "فراغ الضاحك الأول المقلوع باليمين ومسار سحب الناب العلوي للخلف",
        whyIq: "يحدد الطبيب كم مليمتر مساحة نحتاج وشكد مسافة لازم يمشيها الناب العلوي",
        tipIq: "يكشف مقدار المسافة المطلوبة والمسافة التي يتحركها الناب العلوي",
        tipEn: "Gives an idea of how much space will be required and how far the upper canine will need to be moved."
      },
      {
        id: "p4t2-sc6",
        labelAr: "الحركة والجهاز والـ Anchorage",
        badgeEn: "Movement, Appliance & Anchorage",
        highlightTargetId: "p4-t2-plan5",
        camera: { xPct: 80, yPct: 50, zoom: 1.48 },
        defaultParam: 80,
        duration: 6.5,
        seeIq: "البراكيتات على الأضراس الخلفية تثبت المرساة أثناء سحب الناب على الواير",
        whyIq: "إذا كانت الحركة طويلة وجسمية فنحتاج جهاز ثابت وanchorage قوي أما الميلان البسيط فمتحرك",
        tipIq: "النتيجة النهائية تحدد نوع الحركة ونوع الجهاز ومتطلبات الـ anchorage",
        tipEn: "Gives an indication of the type of movement and therefore type of appliance required, as well as anchorage requirements."
      }
    ],
    drawOverlay(ctx, vw, vh, tNorm, state, toPx, h) {
      const sc = state.scenarioIdx;
      const pL = toPx(0.20, 0.47);
      const pC = toPx(0.50, 0.50);
      const pR = toPx(0.80, 0.50);
      if (sc === 0) {
        h.drawSpotlight(ctx, pL.x, pL.y, vw * 0.13, "rgba(56, 189, 248, 0.25)");
        h.drawCanvasPill(ctx, pL.x, vh * 0.22, "Soft Tissue Envelope", "info");
      }
      if (sc >= 1 && sc <= 3) {
        h.drawFlowTrack(ctx, [toPx(0.45, 0.38), pC, toPx(0.53, 0.62)], tNorm, "#10b981", 3);
        h.drawCanvasPill(ctx, pC.x, vh * 0.22, "Class I Canine Lock", "ok");
      }
      if (sc >= 4) {
        h.drawFlowTrack(ctx, [toPx(0.75, 0.48), toPx(0.85, 0.48)], tNorm, "#facc15", 3);
        h.drawCanvasPill(ctx, pR.x, vh * 0.22, "Appliance & Anchorage", "info");
      }
    }
  },

  "p5-t1": {
    id: "p5-t1-studio",
    titleAr: "الضروس الخلفية والدعم الميكانيكي والميكانيكية والتثبيت",
    titleEn: "Buccal Segment, Anchorage, Mechanics & Retention",
    imageUrl: "/src/assets/images/ortho_p5_t1_buccal_anchorage_1797005036153.jpg",
    supportsXray: false,
    mmWidth: 135,
    paramControl: {
      labelAr: "قوة الدعم الميكانيكي Anchorage Control",
      defaultVal: 72,
      formatVal: (v) => "Anchor " + Math.round(v) + "%"
    },
    gizmo: { type: "line", x1: 0.40, y1: 0.52, x2: 0.60, y2: 0.52 },
    getStatus: (_sc, val) => {
      if (val < 40) return { tone: "warn", text: "حركة عكسية غير مرغوبة بالضروس الخلفية" };
      if (val > 72) return { tone: "ok", text: "مقاومة فعالة وحفظ مسافة القلع" };
      return { tone: "info", text: "توازن قوى السحب مع المرساة" };
    },
    targets: [
      {
        id: "p5-t1-molar2",
        labelAr: "قلع علوي ينطي Class II molar",
        titleEn: "Upper Extraction -> Class II Molar",
        descIq: "لو قلعنا أسنان بالقوس العلوي فقط دون السفلي فالضروس تنتهي بعلاقة Class II molar",
        posPct: { x: 20, y: 34 },
        syncKeywords: ["extracted in the upper arch, but not in the lower", "Class II relationship"]
      },
      {
        id: "p5-t1-molar3",
        labelAr: "قلع سفلي ينطي Class III molar",
        titleEn: "Lower Extraction -> Class III Molar",
        descIq: "لو قلعنا أسنان بالقوس السفلي فقط دون العلوي فالضروس تنتهي بعلاقة Class III molar",
        posPct: { x: 20, y: 66 },
        syncKeywords: ["extracted in the lower arch but not in the upper", "Class III relationship"]
      },
      {
        id: "p5-t1-anchor",
        labelAr: "الدعم ومقاومة رد الفعل",
        titleEn: "Anchorage & Equal Reaction",
        descIq: "كل حركة لها رد فعل مساوي ومعاكس فالـ anchorage يمنع الحركة غير المرغوب فيها",
        posPct: { x: 50, y: 49 },
        syncKeywords: ["Anchorage planning is about resisting unwanted tooth movement", "equal and opposite reaction"]
      },
      {
        id: "p5-t1-mech",
        labelAr: "شروط ميكانيكية العلاج الثلاثة",
        titleEn: "3 Criteria for Treatment Mechanics",
        descIq: "كفاءة وموثوقية النتائج وتجنب المخاطر وتقليل التعاون المطلوب من المريض",
        posPct: { x: 52, y: 26 },
        syncKeywords: ["efficient and predictable way", "Avoiding any risks", "Minimizing the compliance"]
      },
      {
        id: "p5-t1-ret",
        labelAr: "التخطيط المبكر للـ Retention",
        titleEn: "Early Retention & Commitment",
        descIq: "كل الحالات تحتاج مثبتات ومناقشة التثبيت والتزام المريض طويل الأمد تبدأ من أول يوم",
        posPct: { x: 80, y: 49 },
        syncKeywords: ["planned for, and discussed at the beginning of treatment", "long-term wearing of retainers"]
      }
    ],
    scenarios: [
      {
        id: "p5t1-sc1",
        labelAr: "الضرس مو شرط Class I",
        badgeEn: "Canine I vs Optional Molar",
        highlightTargetId: "p5-t1-molar2",
        camera: { xPct: 22, yPct: 48, zoom: 1.35 },
        defaultParam: 65,
        duration: 6.5,
        seeIq: "الجزء الخلفي باليسار يقارن إطباق الأضراس بين الحالتين بعد القلع أحادي الفك",
        whyIq: "بينما نسعى دوماً لإيصال الأنياب إلى Class I ليس ضرورياً أن يكون الضرس الأول Class I",
        tipIq: "الهدف عادة علاقة أنياب Class I وليس شرطاً أن تكون الضروس Class I دائماً",
        tipEn: "Although the aim is usually to obtain a Class I canine relationship, it is not necessary to always have a Class I molar relationship."
      },
      {
        id: "p5t1-sc2",
        labelAr: "قلع علوي مقابل سفلي",
        badgeEn: "Upper -> II / Lower -> III",
        highlightTargetId: "p5-t1-molar3",
        camera: { xPct: 20, yPct: 50, zoom: 1.48 },
        defaultParam: 70,
        duration: 7.0,
        seeIq: "المشهد العلوي يظهر Class II molar والمنظر السفلي يظهر Class III molar",
        whyIq: "قلع بالعلوي فقط يعني الضرس العلوي يظل أو يقدم فينتهي Class II وقلع بالسفلي فقط ينطي Class III",
        tipIq: "مهم بالامتحان قلع علوي فقط يساوي Class II molar وقلع سفلي فقط يساوي Class III molar",
        tipEn: "Extracted in the upper arch only -> molars Class II; extracted in the lower arch only -> molars Class III."
      },
      {
        id: "p5t1-sc3",
        labelAr: "قانون رد الفعل للـ Anchorage",
        badgeEn: "Equal & Opposite Reaction",
        highlightTargetId: "p5-t1-anchor",
        camera: { xPct: 50, yPct: 49, zoom: 1.52 },
        defaultParam: 50,
        duration: 6.5,
        seeIq: "سهم سحب الناب للخلف يولّد سهماً معاكساً ومساوياً يدفع الضروس الخلفية للأمام",
        whyIq: "كل تحريك سن يصنع قوة عكسية مساوية فتحرك أسنان ثانية كأثر جانبي إن لم نسيطر عليه",
        tipIq: "الـ Anchorage هو مقاومة حركة الأسنان غير المرغوبة الناتجة عن رد الفعل المساوي والمعاكس",
        tipEn: "Anchorage planning is about resisting unwanted tooth movement. Whenever teeth are moved, there is always an equal and opposite reaction."
      },
      {
        id: "p5t1-sc4",
        labelAr: "تحديد الأسنان الثابتة",
        badgeEn: "Limit Unwanted Movement",
        highlightTargetId: "p5-t1-anchor",
        camera: { xPct: 50, yPct: 50, zoom: 1.5 },
        defaultParam: 85,
        duration: 6.0,
        seeIq: "تدعيم الضروس الخلفية يقلص رد الفعل الأمامي ويحفظ فراغ القلع للناب",
        whyIq: "عند تخطيط الحالة لازم نقرر كيف نحد من حركة الأسنان التي لا نحتاج تحريكها",
        tipIq: "عند التخطيط يجب تقرير كيف نحد من حركة الأسنان غير المطلوب تحريكها",
        tipEn: "When planning a case, it is important to decide how to limit the movement of teeth that do not need to move."
      },
      {
        id: "p5t1-sc5",
        labelAr: "ميكانيكية العلاج الثلاثية",
        badgeEn: "Mechanics 3 Rules",
        highlightTargetId: "p5-t1-mech",
        camera: { xPct: 50, yPct: 42, zoom: 1.38 },
        defaultParam: 76,
        duration: 6.5,
        seeIq: "الواير والحلقة بالوسط يمثلان كفاءة النقل دون الاعتماد المفرط على المريض",
        whyIq: "نختار الميكانيكية الأعلى كفاءة والأكثر توقعاً مع تجنب المخاطر وتقليل اعتمادها على تعاون المريض",
        tipIq: "الشروط الثلاثة كفاءة وتوقع وتجنب المخاطر وتقليل compliance المريض",
        tipEn: "Mechanics that produce desired result efficiently and predictably, avoid risks, and minimize compliance required."
      },
      {
        id: "p5t1-sc6",
        labelAr: "نقاش التثبيت قبل البدء",
        badgeEn: "Retention Planned Early",
        highlightTargetId: "p5-t1-ret",
        camera: { xPct: 80, yPct: 49, zoom: 1.5 },
        defaultParam: 80,
        duration: 6.5,
        seeIq: "المثبت الشفاف والمثبت السلكي اللساني باليمين يمنعان الانتكاس بعد انتهاء العلاج",
        whyIq: "كل حالة تقريباً تحتاج تثبيت لذلك يجب حسابه والتخطيط له ومناقشته مع المريض ببداية العلاج",
        tipIq: "الـ retention لازم يُناقش ويُخطط له منذ بداية العلاج قبل التركيب",
        tipEn: "Retention must be considered, planned for, and discussed at the beginning of treatment."
      },
      {
        id: "p5t1-sc7",
        labelAr: "الرفض عند عدم الالتزام",
        badgeEn: "Unwilling = Unsuitable",
        highlightTargetId: "p5-t1-ret",
        camera: { xPct: 80, yPct: 52, zoom: 1.48 },
        defaultParam: 22,
        duration: 6.0,
        seeIq: "تنبيه أهمية التزام المريض الدائم بالمثبت لمنع عودة سوء الإطباق",
        whyIq: "المريض غير الراغب أو غير القادر على التزام طويل الأمد بالمثبتات قد لا يكون مناسباً للعلاج أصلاً",
        tipIq: "من لا يلتزم بارتداء retainer طويل الأمد بأمان قد لا يكون مناسباً للعلاج",
        tipEn: "Patients who are unwilling or unable to commit to safe long-term wearing of retainers may not be suitable for treatment."
      }
    ],
    drawOverlay(ctx, vw, vh, tNorm, state, toPx, h) {
      const sc = state.scenarioIdx;
      const pLTop = toPx(0.20, 0.34);
      const pLBot = toPx(0.20, 0.66);
      const pC = toPx(0.50, 0.50);
      const pR = toPx(0.80, 0.50);
      if (sc <= 1) {
        h.drawCanvasPill(ctx, pLTop.x, vh * 0.19, "Upper Ext -> Class II", "info");
        h.drawCanvasPill(ctx, pLBot.x, vh * 0.81, "Lower Ext -> Class III", "warn");
      }
      if (sc === 2 || sc === 3 || sc === 4) {
        const leak = (100 - state.paramVal) / 100;
        h.drawFlowTrack(ctx, [pC, toPx(0.41, 0.50)], tNorm, "#10b981", 3);
        h.drawFlowTrack(ctx, [pC, toPx(0.56 + leak * 0.05, 0.50)], tNorm, leak > 0.6 ? "#f59e0b" : "#38bdf8", 3);
        h.drawCanvasPill(ctx, pC.x, vh * 0.21, "Action vs Reaction", leak > 0.6 ? "warn" : "ok");
      }
      if (sc >= 5) {
        h.drawOrbitPath(ctx, pR.x, pR.y, vw * 0.09, vh * 0.16, tNorm, "#5eead4");
        h.drawCanvasPill(ctx, pR.x, vh * 0.21, "Long-Term Retention", "ok");
      }
    }
  },

  "p5-t2": {
    id: "p5-t2-studio",
    titleAr: "اختيار الخطة نوع الحركة المتحرك والثابت وتوقعات المريض",
    titleEn: "Factors 1 & 2: Tooth Movement Type & Patient Expectations",
    imageUrl: "/src/assets/images/ortho_p5_t2_appliances_1797005047955.jpg",
    supportsXray: false,
    mmWidth: 135,
    paramControl: {
      labelAr: "تعقيد الحركة والمتطلب الجمالي",
      defaultVal: 50,
      formatVal: (v) => (v < 35 ? "Simple Tipping" : v < 72 ? "Fixed Labial" : "Ceramic/Lingual")
    },
    gizmo: { type: "line", x1: 0.16, y1: 0.84, x2: 0.84, y2: 0.84 },
    getStatus: (_sc, val) => {
      if (val < 35) return { tone: "info", text: "حركة إمالة بسيطة بجهاز متحرك" };
      if (val < 72) return { tone: "ok", text: "حركات متعددة ومعقدة بجهاز ثابت" };
      return { tone: "ok", text: "خيارات تجميلية خزفية أو لسانية" };
    },
    targets: [
      {
        id: "p5-t2-rem",
        labelAr: "الجهاز المتحرك للإمالة البسيطة",
        titleEn: "Removable: Simple Tipping",
        descIq: "حركات الإمالة البسيطة للتاج simple tipping تتحقق باستخدام الأجهزة المتحركة",
        posPct: { x: 20, y: 49 },
        syncKeywords: ["Simple tipping movements can be achieved using removable appliances"]
      },
      {
        id: "p5-t2-fix",
        labelAr: "الجهاز الثابت للحركات المعقدة",
        titleEn: "Fixed: Multiple Complex Movements",
        descIq: "إذا أردنا حركات متعددة ومعقدة وإنهاء مثالي نلجأ للأجهزة الثابتة",
        posPct: { x: 50, y: 49 },
        syncKeywords: ["multiple, complex tooth movements", "fixed orthodontic appliances"]
      },
      {
        id: "p5-t2-cer",
        labelAr: "الأجهزة الخزفية الشفافة Ceramic",
        titleEn: "Ceramic Aesthetic Appliances",
        descIq: "للمريض ذي التوقعات الجمالية العالية الذي لا يفضل البراكيت المعدني الظاهر",
        posPct: { x: 80, y: 36 },
        syncKeywords: ["ceramic appliances", "concerned about their esthetics"]
      },
      {
        id: "p5-t2-ling",
        labelAr: "الأجهزة اللسانية المخفية Lingual",
        titleEn: "Lingual Appliances",
        descIq: "تُركب على السطح اللساني الداخلي للمرضى الرافضين للأجهزة الشفوية الظاهرة",
        posPct: { x: 81, y: 65 },
        syncKeywords: ["lingual appliances", "labial appliances might not be an option"]
      }
    ],
    scenarios: [
      {
        id: "p5t2-sc1",
        labelAr: "حوار الطبيب والمريض",
        badgeEn: "Discussion & Priorities",
        highlightTargetId: "p5-t2-fix",
        camera: { xPct: 50, yPct: 50, zoom: 1.0 },
        defaultParam: 50,
        duration: 6.5,
        seeIq: "مقارنة بين الجهاز المتحرك يساراً والمعدني الثابت وسطاً والخزفي واللساني يميناً",
        whyIq: "الخطة النهائية تأتي من نقاش الطبيب والمريض وفق أولويات قائمة المشاكل التقويمية",
        tipIq: "الخطة النهائية نتيجة نقاش الطبيب والمريض مع مراعاة أولويات المشاكل",
        tipEn: "The final treatment plan is the result of a discussion between the patient and the orthodontist, keeping priorities in mind."
      },
      {
        id: "p5t2-sc2",
        labelAr: "المتحرك للـ Tipping",
        badgeEn: "Removable = Simple Tipping",
        highlightTargetId: "p5-t2-rem",
        camera: { xPct: 20, yPct: 49, zoom: 1.52 },
        defaultParam: 20,
        duration: 6.5,
        seeIq: "صفيحة أكريلية بمشابك Adams ونابض Z-spring تدفع تاج السن بإمالة بسيطة",
        whyIq: "الجهاز المتحرك يناسب فقط الحركات البسيطة من نوع إمالة التاج ولا يتحكم بالجذر ثلاثياً",
        tipIq: "عامل 1 حركة simple tipping تتحقق بالأجهزة المتحركة",
        tipEn: "Simple tipping movements can be achieved using removable appliances."
      },
      {
        id: "p5t2-sc3",
        labelAr: "الثابت للحركات المعقدة",
        badgeEn: "Fixed = Complex Movements",
        highlightTargetId: "p5-t2-fix",
        camera: { xPct: 50, yPct: 49, zoom: 1.52 },
        defaultParam: 55,
        duration: 6.5,
        seeIq: "البراكيت المعدني والواير يتحكمان بحركة الجذر والتاج والتدوير في الأبعاد الثلاثة",
        whyIq: "عندما تتطلب الحالة حركات متعددة ومعقدة نستخدم الأجهزة الثابتة لا المتحركة",
        tipIq: "للحركات المتعددة والمعقدة يجب استخدام fixed orthodontic appliances",
        tipEn: "If multiple, complex tooth movements are desired, it is advisable to use fixed orthodontic appliances."
      },
      {
        id: "p5t2-sc4",
        labelAr: "عجز المتحرك عن الكمال",
        badgeEn: "High Expectations Limits",
        highlightTargetId: "p5-t2-rem",
        camera: { xPct: 35, yPct: 49, zoom: 1.32 },
        defaultParam: 45,
        duration: 6.0,
        seeIq: "الانتقال من بساطة الجهاز المتحرك لدقة الإنهاء الثابت عند ارتفاع توقعات المريض",
        whyIq: "المرضى ذوو التوقعات العالية ينتظرون إنهاءً مثالياً قد يكون مستحيلاً بالجهاز المتحرك",
        tipIq: "التوقعات العالية والإنهاء المثالي لا يتحققان غالباً بالمتحرك",
        tipEn: "Patients who have high expectations are expecting ideal finishes which might not be possible using removable appliances."
      },
      {
        id: "p5t2-sc5",
        labelAr: "الخيار التجميلي واللساني",
        badgeEn: "Ceramic & Lingual Options",
        highlightTargetId: "p5-t2-ling",
        camera: { xPct: 80, yPct: 49, zoom: 1.52 },
        defaultParam: 85,
        duration: 6.5,
        seeIq: "بالأعلى براكيت خزفي شفاف بلون السن وبالأسفل براكيت لساني مخفي خلف القواطع",
        whyIq: "من يرفض الجهاز المعدني الشفوي حساسيةً للجمال قد يطلب ceramic أو lingual appliances",
        tipIq: "البدائل التجميلية للمهتمين بالمظهر أثناء العلاج lingual أو ceramic appliances",
        tipEn: "Labial appliances might not be an option; they might desire the use of lingual appliances or ceramic appliances."
      },
      {
        id: "p5t2-sc6",
        labelAr: "الصراحة والحل الوسط",
        badgeEn: "Honest Pre-Tx Compromise",
        highlightTargetId: "p5-t2-cer",
        camera: { xPct: 68, yPct: 48, zoom: 1.35 },
        defaultParam: 78,
        duration: 6.5,
        seeIq: "ربط إمكانيات كل جهاز بنتيجته الواقعية قبل بدء أي تركيب فعلي",
        whyIq: "يجب التوصل لحل وسط مع إخبار المريض بدقة ماذا يحقق كل جهاز قبل أن يبدأ العلاج",
        tipIq: "أخبر المريض بدقة ما يمكن تحقيقه بكل جهاز قبل البدء",
        tipEn: "Advise to inform the patient exactly what is achievable with which appliance before commencing the treatment."
      }
    ],
    drawOverlay(ctx, vw, vh, tNorm, state, toPx, h) {
      const sc = state.scenarioIdx;
      const pL = toPx(0.20, 0.49);
      const pC = toPx(0.50, 0.49);
      const pRTop = toPx(0.80, 0.36);
      const pRBot = toPx(0.80, 0.65);
      if (sc === 1 || sc === 3) {
        h.drawFixedAngleArc(ctx, pL.x, pL.y, vw * 0.065, -110, -78, "#38bdf8", "Tipping Only");
      }
      if (sc === 2 || sc === 0) {
        h.drawFlowTrack(ctx, [toPx(0.42, 0.49), toPx(0.58, 0.49)], tNorm, "#10b981", 3);
        h.drawCanvasPill(ctx, pC.x, vh * 0.21, "3D Complex Control", "ok");
      }
      if (sc >= 4) {
        h.drawSpotlight(ctx, pRTop.x, pRTop.y, vw * 0.09, "rgba(56, 189, 248, 0.24)");
        h.drawSpotlight(ctx, pRBot.x, pRBot.y, vw * 0.09, "rgba(250, 204, 21, 0.24)");
        h.drawCanvasPill(ctx, pRTop.x, vh * 0.19, "Ceramic & Lingual Aesthetics", "info");
      }
    }
  }
};
