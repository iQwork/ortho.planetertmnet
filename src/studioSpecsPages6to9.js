export const STUDIO_SPECS_6_TO_9 = {
  "p6-t1": {
    id: "p6-t1-studio",
    titleAr: "عوامل اختيار الخطة النمو والنظافة والتكلفة ومهارة الطبيب والنقاش",
    titleEn: "Factors 3-7: Growth, Oral Hygiene, Cost, Skills & Co-Decision",
    imageUrl: "/src/assets/images/ortho_p6_t1_factors3to7_1797005050096.jpg",
    supportsXray: false,
    mmWidth: 140,
    paramControl: {
      labelAr: "اتزان النمو مع النظافة والتكلفة والمهارة",
      defaultVal: 55,
      formatVal: (v) => "Care Fit " + Math.round(v) + "%"
    },
    gizmo: { type: "line", x1: 0.16, y1: 0.84, x2: 0.84, y2: 0.84 },
    getStatus: (sc, val) => {
      if (sc && sc.id === "p6t1-sc1") return { tone: "warn", text: "تنبيه نمو Class III قد يسبب انتكاساً" };
      if (val < 38) return { tone: "warn", text: "ضعف النظافة أو الكلفة يفرض الجهاز المتحرك" };
      return { tone: "ok", text: "قرار مشترك بين الطبيب والمريض" };
    },
    targets: [
      {
        id: "p6-t1-growth",
        labelAr: "النمو ومخاطر انتكاس Class III",
        titleEn: "Growth Potential & Class III Relapse",
        descIq: "النتائج خلال النمو أكثر ثباتاً لكن عودة نمط نمو سيئ تسبب انتكاساً خاصة بحالات Class III الهيكلي",
        posPct: { x: 20, y: 48 },
        syncKeywords: ["Growth potential of the patient", "especially true for Class III skeletal pattern"]
      },
      {
        id: "p6-t1-hyg",
        labelAr: "قدرة النظافة الفموية والمقايضة",
        titleEn: "Oral Hygiene Ability & Compromise",
        descIq: "العاجز عن التنظيف بالثابت يعالج بمتحرك مع قبول نتائج متنازل عنها مقارنة بالمثالي",
        posPct: { x: 50, y: 38 },
        syncKeywords: ["maintain adequate oral hygiene with fixed appliance", "compromised treatment results"]
      },
      {
        id: "p6-t1-cost",
        labelAr: "تكلفة الثابت مقابل المتحرك",
        titleEn: "Fixed vs Removable Cost",
        descIq: "العلاج الثابت أعلى كلفة من المتحرك ويجب شرح التبعات المالية عند اختيار الخطة",
        posPct: { x: 51, y: 66 },
        syncKeywords: ["Fixed orthodontic treatment is more costly", "financial implications"]
      },
      {
        id: "p6-t1-skill",
        labelAr: "مهارة الطبيب والجهاز الأنسب للحالة",
        titleEn: "Clinician Skills & Appropriate Appliance",
        descIq: "الصدق ضمن الإمكانيات واختيار جهاز مناسب للحالة لا للطبيب مع تطوير المهارات بالتكنولوجيا",
        posPct: { x: 80, y: 40 },
        syncKeywords: ["work within your means", "appropriate for the particular case and not just appropriate for the clinician"]
      },
      {
        id: "p6-t1-codec",
        labelAr: "المريض شريك بالقرار والموافقة",
        titleEn: "Co-Decision Maker & Risks/No Tx",
        descIq: "المريض شريك بالقرار ومن الواجب الأخلاقي والقانوني شرح المخاطر والفوائد والبدائل وترك العلاج",
        posPct: { x: 81, y: 67 },
        syncKeywords: ["co-decision makers", "legal and moral duty", "risks of no treatment at all"]
      }
    ],
    scenarios: [
      {
        id: "p6t1-sc1",
        labelAr: "النمو وميزة الثبات",
        badgeEn: "Growth Advantage",
        highlightTargetId: "p6-t1-growth",
        camera: { xPct: 21, yPct: 48, zoom: 1.45 },
        defaultParam: 65,
        duration: 6.5,
        seeIq: "مفصل الفك السفلي النامي باليسار يظهر فرصة توجيه النمو خلال مرحلة الطفولة",
        whyIq: "النمو يمكن اعتباره ميزة أو عيباً لأن النتائج المحققة أثناء النمو تكون غالباً أكثر ثباتاً",
        tipIq: "النتائج المنجزة خلال النمو أكثر ثباتاً لكنها تتطلب متابعة كافية",
        tipEn: "Growing patients can be considered as advantage or disadvantage. Results achieved during growth are more stable."
      },
      {
        id: "p6t1-sc2",
        labelAr: "خطر انتكاس Class III",
        badgeEn: "Class III Skeletal Relapse",
        highlightTargetId: "p6-t1-growth",
        camera: { xPct: 20, yPct: 52, zoom: 1.55 },
        defaultParam: 28,
        duration: 6.5,
        seeIq: "الفك السفلي المتقدم بالاتجاه الأمامي مع نمو مستمر قد يفشل التثبيت بعد التقويم",
        whyIq: "عودة نمط نمو غير مرغوب بعد انتهاء العلاج تسبب الانتكاس وخاصة في Class III skeletal pattern",
        tipIq: "مهم جداً تخطيط ومتابعة النمو في Class III لأن عودة النمو تسبب الانتكاس",
        tipEn: "Return of un-favorable growth pattern following completion of treatment can result in relapse, especially true for Class III skeletal pattern."
      },
      {
        id: "p6t1-sc3",
        labelAr: "نظافة الفم والبديل المتحرك",
        badgeEn: "Poor Hygiene -> Removable",
        highlightTargetId: "p6-t1-hyg",
        camera: { xPct: 50, yPct: 44, zoom: 1.5 },
        defaultParam: 34,
        duration: 6.5,
        seeIq: "مقارنة التجمع البلاكي حول البراكيت الثابت مقابل السن النظيف تحت الجهاز المتحرك",
        whyIq: "بعض الفئات العمرية تعجز عن الحفاظ على نظافة كافية مع الثابت فنعالجهم بمتحرك بنتائج متنازل عنها",
        tipIq: "إهمال نظافة الفم مع الثابت يبرر التحول لجهاز متحرك مع compromised results",
        tipEn: "Patients unable to maintain adequate oral hygiene with fixed appliance can be treated using removable appliances with compromised treatment results."
      },
      {
        id: "p6t1-sc4",
        labelAr: "كلفة العلاج والتوضيح المالي",
        badgeEn: "Cost Implications",
        highlightTargetId: "p6-t1-cost",
        camera: { xPct: 50, yPct: 56, zoom: 1.45 },
        defaultParam: 42,
        duration: 6.0,
        seeIq: "مقارنة فرق التكلفة والعتاد بين الخيار الثابت المثالي والخيار المتحرك الأبسط",
        whyIq: "التقويم الثابت أغلى من المتحرك فيجب شرح التبعات المالية عند اختيار الخطة المناسبة",
        tipIq: "العلاج الثابت أكثر كلفة من المتحرك ويجب توضيح التبعات المالية عند الاختيار",
        tipEn: "Fixed orthodontic treatment is more costly as compared to removable appliance therapy. The financial implications should be explained."
      },
      {
        id: "p6t1-sc5",
        labelAr: "الشغل ضمن الإمكانيات والصدق",
        badgeEn: "Work Within Means",
        highlightTargetId: "p6-t1-skill",
        camera: { xPct: 80, yPct: 44, zoom: 1.45 },
        defaultParam: 72,
        duration: 6.5,
        seeIq: "طاولة الاستشارة باليمين تجمع قالب التشخيص مع خيارات الأجهزة لاختيار خطة مقدور عليها",
        whyIq: "الأفضل دائماً الشغل ضمن إمكانياتك فأن تكون صادقاً قبل العلاج خير من الندم بعده",
        tipIq: "اعمل ضمن قدراتك ولا يمكن لكل طبيب إتقان كل شيء فالصدق المسبق أفضل من الندم",
        tipEn: "Always better to work within your means and be truthful to the patient before treatment than sorry following treatment."
      },
      {
        id: "p6t1-sc6",
        labelAr: "الجهاز للحالة لا للطبيب",
        badgeEn: "Appliance Fits Case",
        highlightTargetId: "p6-t1-skill",
        camera: { xPct: 80, yPct: 48, zoom: 1.5 },
        defaultParam: 82,
        duration: 6.5,
        seeIq: "المقارنة بين نموذج الثابت ونموذج المتحرك تؤكد تغليب مصلحة الحالة على راحة الطبيب",
        whyIq: "واجب الطبيب اختيار الجهاز الملائم للحالة ذاتها وليس الملائم فقط لعادات الطبيب مع مواكبة التطور",
        tipIq: "مهم جداً اختر جهازاً يناسب الحالة لا ما اعتاده الطبيب مع تحديث المهارات باستمرار",
        tipEn: "Choose an appliance that is appropriate for the particular case and not just appropriate for the clinician, and upgrade skills."
      },
      {
        id: "p6t1-sc7",
        labelAr: "المريض شريك بالقرار",
        badgeEn: "Co-Decision Maker Duty",
        highlightTargetId: "p6-t1-codec",
        camera: { xPct: 80, yPct: 60, zoom: 1.45 },
        defaultParam: 90,
        duration: 6.5,
        seeIq: "نماذج الحالة والبدائل تعرض للمريض ليختار بصفته شريكاً حقيقياً في القرار العلاجي",
        whyIq: "المريض اليوم شريك بالقرار ومن الواجب القانوني والأخلاقي شرح الفوائد والمخاطر والبدائل وعدم العلاج",
        tipIq: "المريض co-decision maker وواجب قانوني وأخلاقي شرح البدائل ومخاطر ترك العلاج",
        tipEn: "Patient today acts as co-decision makers; orthodontist legal and moral duty to discuss risk/benefit, alternatives, and risks of no treatment at all."
      }
    ],
    drawOverlay(ctx, vw, vh, tNorm, state, toPx, h) {
      const sc = state.scenarioIdx;
      const pL = toPx(0.20, 0.48);
      const pC = toPx(0.50, 0.50);
      const pR = toPx(0.80, 0.50);
      if (sc <= 1) {
        h.drawFlowTrack(ctx, [toPx(0.15, 0.58), toPx(0.26, 0.58)], tNorm, sc === 1 ? "#f59e0b" : "#38bdf8", 3);
        h.drawCanvasPill(ctx, pL.x, vh * 0.21, sc === 1 ? "Class III Growth Relapse" : "Growth Stability", sc === 1 ? "warn" : "info");
      }
      if (sc === 2 || sc === 3) {
        h.drawSpotlight(ctx, pC.x, pC.y, vw * 0.13, "rgba(245, 158, 11, 0.26)");
        h.drawCanvasPill(ctx, pC.x, vh * 0.21, sc === 2 ? "Hygiene Compromise" : "Fixed > Cost", "warn");
      }
      if (sc >= 4) {
        h.drawSpotlight(ctx, pR.x, pR.y, vw * 0.13, "rgba(16, 185, 129, 0.25)");
        h.drawCanvasPill(ctx, pR.x, vh * 0.21, "Co-Decision & Case First", "ok");
      }
    }
  },

  "p6-t2": {
    id: "p6-t2-studio",
    titleAr: "الموافقة المستنيرة والعناصر الخمسة وسن الأهلية 16 سنة",
    titleEn: "Informed Consent, 5 Elements & Legal Competence Age",
    imageUrl: "/src/assets/images/ortho_p6_t2_consent_1797005050708.jpg",
    supportsXray: false,
    mmWidth: 140,
    paramControl: {
      labelAr: "عمر المريض وفهمه والتزامه بالعلاج",
      defaultVal: 72,
      formatVal: (v) => (v >= 65 ? "16+ Competent" : v >= 40 ? "Young + Understands" : "Child Refuses")
    },
    gizmo: { type: "line", x1: 0.44, y1: 0.84, x2: 0.86, y2: 0.84 },
    getStatus: (_sc, val) => {
      if (val < 38) return { tone: "warn", text: "الطفل يرفض والأهل يريدون يُفضل التأجيل" };
      if (val < 65) return { tone: "info", text: "أصغر من 16 سنة يوافق بشرط الفهم الكامل" };
      return { tone: "ok", text: "عمر 16 سنة فما فوق مؤهل قانونياً للموافقة" };
    },
    targets: [
      {
        id: "p6-t2-maloc",
        labelAr: "فهم سوء الإطباق والبدائل",
        titleEn: "Malocclusion, Proposed Tx & Alternatives",
        descIq: "إعطاء المريض معلومات لفهم سوء الإطباق والعلاج المقترح والبدائل المتاحة",
        posPct: { x: 18, y: 40 },
        syncKeywords: ["Malocclusion", "Proposed treatment and alternatives"]
      },
      {
        id: "p6-t2-commit",
        labelAr: "الالتزام والمدة والتكلفة",
        titleEn: "Commitment, Duration & Cost",
        descIq: "فهم حجم الالتزام المطلوب ومدة العلاج المتوقعة والتبعات المالية الكاملة",
        posPct: { x: 22, y: 68 },
        syncKeywords: ["Commitment required", "Duration of treatment", "Cost implications"]
      },
      {
        id: "p6-t2-16plus",
        labelAr: "سن الأهلية 16 سنة فأكثر",
        titleEn: "16 Years or Older Competence",
        descIq: "المرضى بعمر 16 سنة أو أكثر يُفترض أنهم يملكون الأهلية لإعطاء الموافقة بأنفسهم",
        posPct: { x: 50, y: 47 },
        syncKeywords: ["16 years or older are presumed to have competence", "consent for themselves"]
      },
      {
        id: "p6-t2-young",
        labelAr: "الأصغر سناً بشرط الفهم الكامل",
        titleEn: "Younger Than 16 With Full Understanding",
        descIq: "كثير من مرضى التقويم أصغر من 16 ويمكنهم الموافقة بشرط فهمهم العملية كاملة",
        posPct: { x: 75, y: 38 },
        syncKeywords: ["younger than this, but provided that they fully understand", "give consent"]
      },
      {
        id: "p6-t2-delay",
        labelAr: "رفض الطفل مقابل رغبة الأهل",
        titleEn: "Parent Wants vs Child Refuses -> Delay",
        descIq: "إذا أراد الوالدان العلاج ورفض الطفل فالأفضل عدم المباشرة وتأجيل العلاج لحين التزامه",
        posPct: { x: 83, y: 66 },
        syncKeywords: ["parent wants the treatment, but the child does not", "best to delay"]
      }
    ],
    scenarios: [
      {
        id: "p6t2-sc1",
        labelAr: "معنى الموافقة المستنيرة",
        badgeEn: "Informed Consent Meaning",
        highlightTargetId: "p6-t2-maloc",
        camera: { xPct: 22, yPct: 48, zoom: 1.45 },
        defaultParam: 75,
        duration: 6.5,
        seeIq: "مجموعة القوالب والساعة الرملية باليسار تجسد شرح تفاصيل الحالة والزمن قبل التوقيع",
        whyIq: "الموافقة المستنيرة تعني تزويد المريض بالمعلومات الكافية ليفهم حقيقة علاجه قبل البدء",
        tipIq: "الهدف من informed consent تمكين المريض من فهم خمس نقاط رئيسية",
        tipEn: "Informed consent in orthodontics means the patient are given information to help them to understand five items."
      },
      {
        id: "p6t2-sc2",
        labelAr: "العنصران 1 و 2",
        badgeEn: "Malocclusion & Alternatives",
        highlightTargetId: "p6-t2-maloc",
        camera: { xPct: 19, yPct: 44, zoom: 1.55 },
        defaultParam: 72,
        duration: 6.0,
        seeIq: "قالب سوء الإطباق بجانب نموذج الخيار الثابت ونموذج الخيار المتحرك",
        whyIq: "أول عنصرين يشرحان طبيعة سوء الإطباق والعلاج المقترح وكل البدائل الممكنة",
        tipIq: "أول عنصرين هما Malocclusion و Proposed treatment and alternatives",
        tipEn: "1. Malocclusion, 2. Proposed treatment and alternatives."
      },
      {
        id: "p6t2-sc3",
        labelAr: "العناصر 3 و 4 و 5",
        badgeEn: "Commitment, Duration, Cost",
        highlightTargetId: "p6-t2-commit",
        camera: { xPct: 22, yPct: 62, zoom: 1.55 },
        defaultParam: 70,
        duration: 6.5,
        seeIq: "الساعة الرملية بالأسفل اليسار تعبر عن مدة العلاج والتزام المريض وتكلفته",
        whyIq: "لا يكفي شرح الجهاز لازم يفهم حجم الالتزام المطلوب والمدة الزمنية والتكلفة المالية",
        tipIq: "العناصر الثلاثة الباقية Commitment required و Duration of treatment و Cost implications",
        tipEn: "3. Commitment required, 4. Duration of treatment, 5. Cost implications."
      },
      {
        id: "p6t2-sc4",
        labelAr: "القاعدة القانونية 16+",
        badgeEn: "Age 16+ Presumed Competent",
        highlightTargetId: "p6-t2-16plus",
        camera: { xPct: 50, yPct: 48, zoom: 1.52 },
        defaultParam: 85,
        duration: 6.5,
        seeIq: "اليافع في الوسط يتفحص قالب الأسنان المضيء بوعي كامل واستقلالية بالقرار",
        whyIq: "المرضى بعمر 16 سنة أو أكثر يُفترض قانونياً أنهم يملكون الأهلية للموافقة لأنفسهم",
        tipIq: "مهم جداً بالامتحان سن الأهلية القانونية لإعطاء الموافقة المستنيرة هو 16 سنة فأكثر",
        tipEn: "Patients who are 16 years or older are presumed to have competence to give consent for themselves."
      },
      {
        id: "p6t2-sc5",
        labelAr: "الأصغر من 16 والفهم",
        badgeEn: "Younger if Fully Understand",
        highlightTargetId: "p6-t2-young",
        camera: { xPct: 75, yPct: 44, zoom: 1.45 },
        defaultParam: 52,
        duration: 6.0,
        seeIq: "الأهل يستمعون برفقة الابن الصغير للتحقق من استيعابه التام لخطوات العلاج",
        whyIq: "الأصغر من 16 سنة يقدرون يعطون موافقتهم بشرط أنهم فهموا العملية بالكامل",
        tipIq: "المرضى الأصغر من 16 سنة يوافقون بشرط فهم العملية بالكامل",
        tipEn: "Many orthodontic patients are younger than this, but provided that they fully understand the process, they can give consent."
      },
      {
        id: "p6t2-sc6",
        labelAr: "رفض الطفل وتأجيل العلاج",
        badgeEn: "Child Refuses -> Delay",
        highlightTargetId: "p6-t2-delay",
        camera: { xPct: 80, yPct: 56, zoom: 1.52 },
        defaultParam: 22,
        duration: 6.5,
        seeIq: "الطالب الصغير باليمين متردد وغير مستعد فتُرك القالب غير مركب لحين نضوج التزامه",
        whyIq: "لو الأهل مصرون والطفل رافض فالتقويم يحتاج التزاماً كبيراً لذا الأفضل التأجيل لوقت استعداده",
        tipIq: "مهم جداً إذا أراد الأهل العلاج ورفض الطفل الأفضل عدم البدء وتأجيل العلاج",
        tipEn: "If the parent wants the treatment, but the child does not—then it is best not to proceed and best to delay until totally committed."
      }
    ],
    drawOverlay(ctx, vw, vh, tNorm, state, toPx, h) {
      const sc = state.scenarioIdx;
      const pL = toPx(0.20, 0.50);
      const pC = toPx(0.50, 0.48);
      const pR = toPx(0.80, 0.50);
      if (sc <= 2) {
        h.drawOrbitPath(ctx, pL.x, pL.y, vw * 0.09, vh * 0.18, tNorm, "#38bdf8");
        h.drawCanvasPill(ctx, pL.x, vh * 0.21, "5 Elements of Consent", "info");
      }
      if (sc === 3) {
        h.drawSpotlight(ctx, pC.x, pC.y, vw * 0.13, "rgba(16, 185, 129, 0.26)");
        h.drawCanvasPill(ctx, pC.x, vh * 0.21, "Age 16+ Competent", "ok");
      }
      if (sc >= 4) {
        h.drawShockRings(ctx, pR.x, pR.y, tNorm, vw * 0.07, state.paramVal < 38 ? "#f59e0b" : "#38bdf8", 2);
        h.drawCanvasPill(ctx, pR.x, vh * 0.21, state.paramVal < 38 ? "Delay Until Committed" : "Understands Process", state.paramVal < 38 ? "warn" : "info");
      }
    }
  },

  "p7-t1": {
    id: "p7-t1-studio",
    titleAr: "ملخص توقعات المريض والمراحل الثلاث لخطة التقويم",
    titleEn: "Patient Commitment Summary & 3 Phases of Orthodontic Plan",
    imageUrl: "/src/assets/images/ortho_p7_t1_summary_phases_1797005051283.jpg",
    supportsXray: false,
    mmWidth: 140,
    paramControl: {
      labelAr: "الانتقال عبر مراحل الخطة التقويمية الثلاث",
      defaultVal: 50,
      formatVal: (v) => (v < 34 ? "1 Preventive" : v < 68 ? "2 Interceptive" : "3 Corrective")
    },
    gizmo: { type: "line", x1: 0.18, y1: 0.84, x2: 0.82, y2: 0.84 },
    getStatus: (_sc, val) => {
      if (val < 34) return { tone: "ok", text: "المرحلة 1 التقويم الوقائي Preventive" };
      if (val < 68) return { tone: "info", text: "المرحلة 2 التقويم الاعتراضي Interceptive" };
      return { tone: "warn", text: "المرحلة 3 التقويم التصحيحي Corrective" };
    },
    targets: [
      {
        id: "p7-t1-basics",
        labelAr: "النظافة والغذاء والحضور المنتظم",
        titleEn: "Hygiene, Diet & Regular Attendance",
        descIq: "إعطاء المريض ملخصاً مكتوباً لمتطلبات نظافة الفم والغذاء المناسب والالتزام بالمواعيد",
        posPct: { x: 18, y: 66 },
        syncKeywords: ["summary of exactly what is expected", "good oral hygiene, appropriate diet, and regular attendance"]
      },
      {
        id: "p7-t1-spec",
        labelAr: "أجهزة خاصة Headgear و Screws و Elastics",
        titleEn: "Headgear, Expansion Screws & Elastics",
        descIq: "المتطلبات الخاصة كلبس headgear وتدوير expansion screws ولبس elastics والمخاطر الخاصة",
        posPct: { x: 20, y: 38 },
        syncKeywords: ["headgear wear, turning expansion screws and elastic wear", "risks that are particularly important"]
      },
      {
        id: "p7-t1-prev",
        labelAr: "المرحلة 1 و 2 وقائي واعتراضي",
        titleEn: "Preventive & Interceptive Phases",
        descIq: "المرحلة الأولى Preventive Orthodontics والثانية Interceptive Orthodontics بالإطباق المبكر",
        posPct: { x: 50, y: 49 },
        syncKeywords: ["1- Preventive Orthodontics", "2- Interceptive Orthodontics"]
      },
      {
        id: "p7-t1-corr",
        labelAr: "المرحلة 3 التقويم التصحيحي",
        titleEn: "Corrective Orthodontics",
        descIq: "المرحلة الثالثة Corrective Orthodontics باستخدام الأجهزة التصحيحية الكاملة",
        posPct: { x: 80, y: 49 },
        syncKeywords: ["3- Corrective Orthodontics"]
      }
    ],
    scenarios: [
      {
        id: "p7t1-sc1",
        labelAr: "ملخص الواجبات الأساسية",
        badgeEn: "Hygiene, Diet & Attendance",
        highlightTargetId: "p7-t1-basics",
        camera: { xPct: 21, yPct: 56, zoom: 1.45 },
        defaultParam: 25,
        duration: 6.5,
        seeIq: "أدوات التفريش ما بين الأسنان باليسار تذكر بأهمية النظافة والغذاء السليم والمواعيد",
        whyIq: "إعطاء المريض ملخصاً واضحاً لما يتوقع منه بالنظافة والغذاء والحضور يضاعف نجاح التقويم",
        tipIq: "الملخص يشمل نظافة الفم الجيدة والغذاء المناسب والحضور المنتظم للمواعيد",
        tipEn: "Information about good oral hygiene, appropriate diet, and regular attendance."
      },
      {
        id: "p7t1-sc2",
        labelAr: "متطلبات الأجهزة الخاصة",
        badgeEn: "Headgear, Screws, Elastics",
        highlightTargetId: "p7-t1-spec",
        camera: { xPct: 20, yPct: 40, zoom: 1.52 },
        defaultParam: 30,
        duration: 6.5,
        seeIq: "الـ headgear ومفتاح برغي التوسيع expansion screw وحلقات المطاط elastics بالزاوية العليا",
        whyIq: "يجب إبلاغ المريض بالمتطلبات الخاصة بحالته من أجهزة ومخاطر معينة تخصه قبل البداية",
        tipIq: "يشمل الملخص headgear وتدوير expansion screws ولبس elastics والمخاطر الخاصة بالمريض",
        tipEn: "Specific requirements relevant to their case, such as headgear wear, turning expansion screws and elastic wear, and patient-specific risks."
      },
      {
        id: "p7t1-sc3",
        labelAr: "أثر التحضير على النجاح",
        badgeEn: "Prepared = Successful Tx",
        highlightTargetId: "p7-t1-basics",
        camera: { xPct: 24, yPct: 50, zoom: 1.35 },
        defaultParam: 45,
        duration: 6.0,
        seeIq: "تجهيز المريض بوضوح بالمهام والمدة يحوله لشريك منضبط بالعيادة",
        whyIq: "المريض المهيأ بالكامل والملتزم يكون احتمال نجاح علاجه التقويمي أعلى بكثير",
        tipIq: "المريض المستعد والملتزم بالكامل يحقق علاجاً تقويمياً أكثر نجاحاً",
        tipEn: "A fully prepared and committed patient is more likely to result in more successful orthodontic treatment."
      },
      {
        id: "p7t1-sc4",
        labelAr: "المرحلة 1 التقويم الوقائي",
        badgeEn: "Phase 1 Preventive",
        highlightTargetId: "p7-t1-prev",
        camera: { xPct: 50, yPct: 49, zoom: 1.48 },
        defaultParam: 18,
        duration: 6.5,
        seeIq: "القوس النامي السليم بالوسط يرمز لحماية التطور الطبيعي ومنع تشوه الإطباق قبل حدوثه",
        whyIq: "المرحلة الأولى من خطة التقويم تبدأ بحماية الإطباق السليم أثناء النمو",
        tipIq: "المرحلة 1 هي Preventive Orthodontics",
        tipEn: "1- Preventive Orthodontics."
      },
      {
        id: "p7t1-sc5",
        labelAr: "المرحلة 2 التقويم الاعتراضي",
        badgeEn: "Phase 2 Interceptive",
        highlightTargetId: "p7-t1-prev",
        camera: { xPct: 50, yPct: 50, zoom: 1.48 },
        defaultParam: 52,
        duration: 6.5,
        seeIq: "مراقبة الإطباق المختلط للتدخل فور بدء علامات سوء الإطباق بالظهور",
        whyIq: "المرحلة الثانية تتدخل لإيقاف تطور سوء إطباق بدأت ملامحه بالظهور",
        tipIq: "المرحلة 2 هي Interceptive Orthodontics",
        tipEn: "2- Interceptive Orthodontics."
      },
      {
        id: "p7t1-sc6",
        labelAr: "المرحلة 3 التقويم التصحيحي",
        badgeEn: "Phase 3 Corrective",
        highlightTargetId: "p7-t1-corr",
        camera: { xPct: 80, yPct: 49, zoom: 1.5 },
        defaultParam: 86,
        duration: 6.5,
        seeIq: "الجهاز الثابت باليمين يصف الأسنان بدقة بعد استكمال البزوغ في المرحلة التصحيحية",
        whyIq: "المرحلة الثالثة تعالج سوء الإطباق المستقر بأجهزة تصحيحية فعالة",
        tipIq: "المراحل الثلاث بالترتيب Preventive ثم Interceptive ثم Corrective",
        tipEn: "Orthodontic treatment plan phases: 1- Preventive, 2- Interceptive, 3- Corrective Orthodontics."
      }
    ],
    drawOverlay(ctx, vw, vh, tNorm, state, toPx, h) {
      const sc = state.scenarioIdx;
      const pL = toPx(0.20, 0.50);
      const pC = toPx(0.50, 0.50);
      const pR = toPx(0.80, 0.50);
      if (sc <= 2) {
        h.drawSpotlight(ctx, pL.x, pL.y, vw * 0.13, "rgba(56, 189, 248, 0.25)");
        h.drawCanvasPill(ctx, pL.x, vh * 0.21, "Expectation Summary", "info");
      } else if (sc <= 4) {
        h.drawSpotlight(ctx, pC.x, pC.y, vw * 0.13, "rgba(16, 185, 129, 0.25)");
        h.drawFlowTrack(ctx, [pL, pC], tNorm, "#10b981", 3);
        h.drawCanvasPill(ctx, pC.x, vh * 0.21, sc === 3 ? "Phase 1 Preventive" : "Phase 2 Interceptive", "ok");
      } else {
        h.drawFlowTrack(ctx, [pC, pR], tNorm, "#facc15", 3);
        h.drawCanvasPill(ctx, pR.x, vh * 0.21, "Phase 3 Corrective", "warn");
      }
    }
  },

  "p7-t2": {
    id: "p7-t2-studio",
    titleAr: "التقويم الوقائي الإجراءات 1 إلى 8 والحلمة والضرس المحصور",
    titleEn: "Preventive Orthodontics (Measures 1-8)",
    imageUrl: "/src/assets/images/ortho_p7_t2_preventive1to8_1797005063773.jpg",
    supportsXray: false,
    mmWidth: 130,
    paramControl: {
      labelAr: "مقدار التعديل الوقائي Proximal Stripping",
      defaultVal: 55,
      formatVal: (v) => "Strip " + (v * 0.01).toFixed(2) + " mm"
    },
    gizmo: { type: "line", x1: 0.72, y1: 0.50, x2: 0.88, y2: 0.50 },
    getStatus: (sc, val) => {
      if (sc && sc.id === "p7t2-sc3") return { tone: "warn", text: "تجنب الرضاعة طوال الليل وحلمة تقليدية" };
      if (val > 70) return { tone: "ok", text: "تحرير الضرس الدائمي الأول من الانحصار" };
      return { tone: "info", text: "حماية الإطباق الطبيعي أثناء النمو" };
    },
    targets: [
      {
        id: "p7-t2-nipple",
        labelAr: "الحلمة الفسيولوجية مقابل التقليدية",
        titleEn: "Physiologic vs Conventional Nipple",
        descIq: "بالرضاعة الاصطناعية نستخدم physiologic nipple لتقليد الرضاعة الطبيعية لا الحلمة التقليدية",
        posPct: { x: 19, y: 48 },
        syncKeywords: ["physiologic nipple", "not the conventional nipple", "avoid nursing during all the night"]
      },
      {
        id: "p7-t2-ank",
        labelAr: "الالتصاق العظمي وبقاء اللبني",
        titleEn: "Ankylosis & Prolonged Retention",
        descIq: "متابعة جدول التبديل وعلاج الفقدان المبكر والتصاق السن اللبني ankylosis وبقائه طويلاً",
        posPct: { x: 48, y: 38 },
        syncKeywords: ["ankylosis of deciduous teeth", "Prolonged retention of deciduous teeth", "premature loss"]
      },
      {
        id: "p7-t2-super",
        labelAr: "الأسنان الزائدة والعادات الفموية",
        titleEn: "Supernumerary Teeth & Oral Habits",
        descIq: "قلع الأسنان الزائدة supernumerary teeth وإدارة العادات الفموية قبل إحداث تشوه",
        posPct: { x: 52, y: 66 },
        syncKeywords: ["Extraction of Supernumerary Teeth", "Management of Oral Habits"]
      },
      {
        id: "p7-t2-locked",
        labelAr: "انحصار الضرس الدائمي الأول وبرد E",
        titleEn: "Deeply Locked 1st Molar & Proximal Stripping",
        descIq: "انحصار الضرس الدائمي تحت crest of contour للضرس اللبني الثاني يُمنع ببرد mesial و distal",
        posPct: { x: 80, y: 49 },
        syncKeywords: ["deeply locked first permanent molars", "crest of contour", "proximal stripping to a certain extent on mesial and distal"]
      }
    ],
    scenarios: [
      {
        id: "p7t2-sc1",
        labelAr: "تعريف الوقائي قبل الخراب",
        badgeEn: "Preserve Normal Occlusion",
        highlightTargetId: "p7-t2-nipple",
        camera: { xPct: 50, yPct: 50, zoom: 1.0 },
        defaultParam: 50,
        duration: 6.5,
        seeIq: "اللوحة تجمع رعاية الرضيع يساراً وعيوب التبديل وسطاً وتخليص الضرس الدائمي يميناً",
        whyIq: "التقويم الوقائي يُجرى لحفظ سلامة إطباق ينمو بشكل طبيعي ومنع كل ما يعيق نموه",
        tipIq: "الوقائي يحفظ سلامة إطباق ينمو طبيعياً بالوقاية والحماية المسبقة",
        tipEn: "Procedures undertaken to preserve the integrity of normally developing occlusion by protecting current conditions."
      },
      {
        id: "p7t2-sc2",
        labelAr: "تثقيف الأم والحلمة الفسيولوجية",
        badgeEn: "1a-b Nutrition & Physiologic Nipple",
        highlightTargetId: "p7-t2-nipple",
        camera: { xPct: 20, yPct: 48, zoom: 1.5 },
        defaultParam: 58,
        duration: 7.0,
        seeIq: "المقارنة باليسار بين الحلمة الفسيولوجية التي تشغل عضلات الفك والحلمة التقليدية",
        whyIq: "التوعية تبدأ قبل الولادة بتغذية الأم الحامل ثم استخدام physiologic nipple لتقليد الرضاعة الطبيعية",
        tipIq: "مهم جداً للطفل المعتمد على الزجاجة يُنصح بـ physiologic nipple لا التقليدية",
        tipEn: "Mother educated before birth on nutrition; after birth advised on use of physiologic nipple and not the conventional nipple."
      },
      {
        id: "p7t2-sc3",
        labelAr: "نظافة الفم ومنع رضاعة الليل",
        badgeEn: "1c Avoid All-Night Nursing",
        highlightTargetId: "p7-t2-nipple",
        camera: { xPct: 22, yPct: 58, zoom: 1.48 },
        defaultParam: 28,
        duration: 6.0,
        seeIq: "التركيز على الأسنان اللبنية النظيفة المحمية من الحليب المتراكم ليلاً",
        whyIq: "يجب توعية الأهل بالنظافة الفموية وتجنب إرضاع الطفل طوال الليل لمنع التسوس المبكر",
        tipIq: "توعية الأهل على نظافة فم الطفل وتجنب الرضاعة طوال الليل",
        tipEn: "Parents educated on need for maintaining good oral hygiene of child's oral cavity and avoid nursing during all the night."
      },
      {
        id: "p7t2-sc4",
        labelAr: "التبديل والفقدان المبكر",
        badgeEn: "2-3 Timetable & Early Loss",
        highlightTargetId: "p7-t2-ank",
        camera: { xPct: 48, yPct: 42, zoom: 1.45 },
        defaultParam: 50,
        duration: 6.0,
        seeIq: "السن اللبني بالوسط يوضح أهمية مراقبة جدول السقوط والبزوغ الصحيح",
        whyIq: "الحفاظ على جدول التبديل وعلاج الفقدان المبكر للأسنان اللبنية يمنع زحف الأسنان وضياع المكان",
        tipIq: "الإجراء 2 جدول التبديل والإجراء 3 علاج الفقدان المبكر للأسنان اللبنية",
        tipEn: "2- Maintenance of shedding and eruption timetable. 3- Management of premature loss of deciduous teeth."
      },
      {
        id: "p7t2-sc5",
        labelAr: "التصاق اللبني وبقاؤه طويلاً",
        badgeEn: "4-5 Ankylosis & Retained",
        highlightTargetId: "p7-t2-ank",
        camera: { xPct: 50, yPct: 40, zoom: 1.55 },
        defaultParam: 45,
        duration: 6.5,
        seeIq: "السن اللبني الملتصق بالوسط غاطس تحت مستوى الإطباق مانعاً بزوغ السن الدائمي تحته",
        whyIq: "كل من ankylosis وبقاء السن اللبني بعد وقته يسدان طريق الدائمي ويحرفان مساره",
        tipIq: "الإجراء 4 علاج ankylosis والإجراء 5 بقاء السن اللبني طويلاً",
        tipEn: "4- Management of ankylosis of deciduous teeth. 5- Prolonged retention of deciduous teeth."
      },
      {
        id: "p7t2-sc6",
        labelAr: "الأسنان الزائدة والعادات",
        badgeEn: "6-7 Supernumerary & Habits",
        highlightTargetId: "p7-t2-super",
        camera: { xPct: 52, yPct: 62, zoom: 1.52 },
        defaultParam: 55,
        duration: 6.0,
        seeIq: "السن الإضافي المخروطي بالأسفل يعيق البزوغ الطبيعي للقواطع المجاورة",
        whyIq: "قلع الأسنان الزائدة مبكراً وإدارة العادات الفموية يمنعان تطور سوء إطباق معقد لاحقاً",
        tipIq: "الإجراء 6 قلع supernumerary teeth والإجراء 7 إدارة العادات الفموية",
        tipEn: "6- Extraction of Supernumerary Teeth. 7- Management of Oral Habits."
      },
      {
        id: "p7t2-sc7",
        labelAr: "تحرير الضرس الدائمي المحصور",
        badgeEn: "8. Locked 1st Molar & Stripping",
        highlightTargetId: "p7-t2-locked",
        camera: { xPct: 80, yPct: 49, zoom: 1.55 },
        defaultParam: 82,
        duration: 7.0,
        seeIq: "باليمين الضرس الدائمي الأول محصور تحت crest of contour للثاني اللبني وتظهر مناطق البرد mesial و distal",
        whyIq: "ميلان الثاني اللبني لجهة distal يحجز الدائمي الأول والوقاية ببرد mesial و distal للثاني اللبني",
        tipIq: "مهم جداً لمنع انحصار الضرس الدائمي الأول نعمل proximal stripping على mesial و distal للثاني اللبني",
        tipEn: "Re approximation / proximal stripping to a certain extent on mesial and distal surface of second deciduous molar will guide eruption of deeply locked first permanent molar."
      }
    ],
    drawOverlay(ctx, vw, vh, tNorm, state, toPx, h) {
      const sc = state.scenarioIdx;
      const pL = toPx(0.19, 0.48);
      const pC = toPx(0.50, 0.50);
      const pR = toPx(0.80, 0.49);
      if (sc === 1 || sc === 2) {
        h.drawSpotlight(ctx, pL.x, pL.y, vw * 0.13, "rgba(16, 185, 129, 0.25)");
        h.drawCanvasPill(ctx, pL.x, vh * 0.21, sc === 1 ? "Physiologic Nipple" : "No All-Night Nursing", sc === 1 ? "ok" : "warn");
      }
      if (sc >= 3 && sc <= 5) {
        h.drawShockRings(ctx, pC.x, pC.y, tNorm, vw * 0.06, "#38bdf8", 2);
        h.drawCanvasPill(ctx, pC.x, vh * 0.20, "Ankylosis / Supernumerary", "info");
      }
      if (sc === 6 || sc === 0) {
        h.drawFixedGuide(ctx, pR.x - vw * 0.06, vh * 0.34, pR.x - vw * 0.06, vh * 0.64, "Mesial", "#5eead4");
        h.drawFixedGuide(ctx, pR.x + vw * 0.02, vh * 0.34, pR.x + vw * 0.02, vh * 0.64, "Distal Strip", "#facc15");
        h.drawFlowTrack(ctx, [toPx(0.86, 0.62), toPx(0.83, 0.36)], tNorm, "#10b981", 3);
      }
    }
  },

  "p8-t1": {
    id: "p8-t1-studio",
    titleAr: "الوقائي التماس الإطباقي المبكر واللجام وحافظات المسافة",
    titleEn: "Preventive Measures 9-11: Prematurities, Frenum & Maintainers",
    imageUrl: "/src/assets/images/ortho_p8_t1_prematurities_1797005064218.jpg",
    supportsXray: false,
    mmWidth: 130,
    paramControl: {
      labelAr: "انزلاق الفك الأمامي Pseudo Class III",
      defaultVal: 35,
      formatVal: (v) => (v < 45 ? "Normal Path" : "Forward Slide")
    },
    gizmo: { type: "line", x1: 0.14, y1: 0.68, x2: 0.34, y2: 0.68 },
    getStatus: (_sc, val) => {
      if (val >= 50) return { tone: "warn", text: "تماس مبكر يدفع الفك نحو Pseudo Class III" };
      return { tone: "ok", text: "إصلاح الحشوة والسحل يمنع الانزلاق" };
    },
    targets: [
      {
        id: "p8-t1-prem",
        labelAr: "الحشوة الغلط والسحل والتماس المبكر",
        titleEn: "Over/Underfilled Restoration & Attrition",
        descIq: "تماس إطباقي مبكر من حشوة عالية أو ناقصة أو سحل غير متساوي uneven attrition",
        posPct: { x: 19, y: 36 },
        syncKeywords: ["Occlusal prematurities due to over or underfilled restoration", "uneven attrition of teeth"]
      },
      {
        id: "p8-t1-pseudo",
        labelAr: "تقدم الفك لـ Pseudo Class III",
        titleEn: "Forward Mandible -> Pseudo Class III",
        descIq: "يسبب ميلاً لتقديم الفك السفلي للأمام وبالتالي صنف ثالث كاذب pseudo class III",
        posPct: { x: 24, y: 66 },
        syncKeywords: ["forward placement of mandible", "pseudo class III malocclusion"]
      },
      {
        id: "p8-t1-fix",
        labelAr: "تصحيح الحشوة وحشوة الـ Composite",
        titleEn: "Fix Restoration & Composite Attrition",
        descIq: "الوقاية بتصحيح الحشوة غير المناسبة ومعالجة السحل بحشوة composite",
        posPct: { x: 50, y: 49 },
        syncKeywords: ["Correcting the improper restoration", "Treatment of attrition by composite restoration"]
      },
      {
        id: "p8-t1-fren",
        labelAr: "علاج اللجام غير الطبيعي Frenum",
        titleEn: "Abnormal Frenum Attachment",
        descIq: "الإجراء 10 معالجة الارتباط غير الطبيعي للجام الشفة المسبب للفراغ بين القواطع",
        posPct: { x: 80, y: 37 },
        syncKeywords: ["Management of abnormal frenum attachment"]
      },
      {
        id: "p8-t1-maint",
        labelAr: "حافظات المسافة Space Maintainers",
        titleEn: "Space Maintainers",
        descIq: "الإجراء 11 استخدام حافظات المسافة بعد الفقدان المبكر قبل انغلاق الفراغ",
        posPct: { x: 80, y: 66 },
        syncKeywords: ["Space maintainers"]
      }
    ],
    scenarios: [
      {
        id: "p8t1-sc1",
        labelAr: "سبب التماس المبكر",
        badgeEn: "Over/Underfilled & Attrition",
        highlightTargetId: "p8-t1-prem",
        camera: { xPct: 21, yPct: 44, zoom: 1.48 },
        defaultParam: 72,
        duration: 6.5,
        seeIq: "الحشوة العالية أو غير المضبوطة والأسنان المسحولة غير المتساوية تخلق نقطة اصطدام مبكر",
        whyIq: "نقاط التماس المبكرة تنشأ عن حشوة عالية أو ناقصة أو سحل غير متساوي للأسنان",
        tipIq: "أسباب occlusal prematurities حشوة overfilled أو underfilled أو uneven attrition",
        tipEn: "Occlusal prematurities due to over or underfilled restoration or uneven attrition of teeth."
      },
      {
        id: "p8t1-sc2",
        labelAr: "الانزلاق إلى Pseudo Class III",
        badgeEn: "Forward Placement -> Pseudo III",
        highlightTargetId: "p8-t1-pseudo",
        camera: { xPct: 22, yPct: 58, zoom: 1.52 },
        defaultParam: 85,
        duration: 6.5,
        seeIq: "الفك السفلي ينزلق للأمام هرباً من نقطة التصادم فتظهر علاقة Class III كاذبة",
        whyIq: "التماس المبكر يجبر الفك على التحرك للأمام تلقائياً فيصنع pseudo class III malocclusion",
        tipIq: "مهم جداً سببها التماس المبكر وتؤدي إلى تقديم الفك وتكوّن pseudo class III",
        tipEn: "Cause a tendency of forward placement of mandible. This may lead to pseudo class III malocclusion."
      },
      {
        id: "p8t1-sc3",
        labelAr: "الحل أ تصحيح الحشوة",
        badgeEn: "a- Correct Improper Restoration",
        highlightTargetId: "p8-t1-fix",
        camera: { xPct: 50, yPct: 49, zoom: 1.5 },
        defaultParam: 28,
        duration: 6.0,
        seeIq: "الضرسان في الوسط بترميم دقيق متناغم يستعيد الإطباق المركزي السليم",
        whyIq: "أول إجراء وقائي لتجنب الـ pseudo Class III هو تعديل وتصحيح الحشوة غير المناسبة",
        tipIq: "الوقاية أ تعديل الحشوة غير المضبوطة فوراً لإلغاء التماس المبكر",
        tipEn: "To prevent that: a- Correcting the improper restoration."
      },
      {
        id: "p8t1-sc4",
        labelAr: "الحل ب حشوة Composite",
        badgeEn: "b- Composite for Attrition",
        highlightTargetId: "p8-t1-fix",
        camera: { xPct: 51, yPct: 50, zoom: 1.52 },
        defaultParam: 25,
        duration: 6.0,
        seeIq: "تعويض الجزء المتآكل من السن بحشوة composite بيضاء تتوازن مع الجهة المقابلة",
        whyIq: "ثاني إجراء وقائي هو معالجة السحل غير المتساوي باستخدام حشوة الكومبوزت",
        tipIq: "الوقاية ب علاج الـ attrition بواسطة composite restoration",
        tipEn: "b- Treatment of attrition by composite restoration."
      },
      {
        id: "p8t1-sc5",
        labelAr: "الإجراء 10 اللجام الفموي",
        badgeEn: "10. Abnormal Frenum",
        highlightTargetId: "p8-t1-fren",
        camera: { xPct: 80, yPct: 39, zoom: 1.52 },
        defaultParam: 35,
        duration: 6.5,
        seeIq: "شريط اللجام المنخفض بالأعلى يميناً ينغرس بين القاطعين المركزيين مسبباً فراغاً",
        whyIq: "الارتباط غير الطبيعي للـ frenum يمنع تقارب القواطع العلوية ويجب تدبيره وقائياً",
        tipIq: "الإجراء العاشر بالتقويم الوقائي تدبير abnormal frenum attachment",
        tipEn: "10- Management of abnormal frenum attachment."
      },
      {
        id: "p8t1-sc6",
        labelAr: "الإجراء 11 حافظات المسافة",
        badgeEn: "11. Space Maintainers",
        highlightTargetId: "p8-t1-maint",
        camera: { xPct: 80, yPct: 62, zoom: 1.52 },
        defaultParam: 30,
        duration: 6.5,
        seeIq: "حافظة المسافة band-and-loop بالأسفل يميناً تمنع ميل الضروس المجاورة نحو الفراغ",
        whyIq: "الحافظة تمنع إغلاق مسافة السن اللبني المقلوع مبكراً وهي إجراء وقائي قبل ضياع المسافة",
        tipIq: "الحادي عشر حافظات المسافة space maintainers وهي ضمن الوقائي قبل ضياع المسافة",
        tipEn: "11- Space maintainers."
      }
    ],
    drawOverlay(ctx, vw, vh, tNorm, state, toPx, h) {
      const sc = state.scenarioIdx;
      const pL = toPx(0.21, 0.50);
      const pC = toPx(0.50, 0.50);
      const pR = toPx(0.80, 0.50);
      if (sc <= 1 || state.paramVal >= 50) {
        h.drawShockRings(ctx, pL.x, vh * 0.42, tNorm, vw * 0.055, "#f59e0b", 3);
        h.drawFlowTrack(ctx, [toPx(0.15, 0.62), toPx(0.28, 0.62)], tNorm, "#f59e0b", 3);
        h.drawCanvasPill(ctx, pL.x, vh * 0.20, "Pseudo Class III Slide", "warn");
      }
      if (sc === 2 || sc === 3) {
        h.drawSpotlight(ctx, pC.x, pC.y, vw * 0.12, "rgba(16, 185, 129, 0.28)");
        h.drawCanvasPill(ctx, pC.x, vh * 0.20, "Restorative Correction", "ok");
      }
      if (sc >= 4) {
        h.drawSpotlight(ctx, pR.x, vh * 0.37, vw * 0.09, "rgba(56, 189, 248, 0.24)");
        h.drawSpotlight(ctx, pR.x, vh * 0.66, vw * 0.09, "rgba(20, 184, 166, 0.26)");
        h.drawCanvasPill(ctx, pR.x, vh * 0.19, "Frenum & Maintainer", "info");
      }
    }
  },

  "p8-t2": {
    id: "p8-t2-studio",
    titleAr: "التقويم الاعتراضي والفرق عن الوقائي والإجراءات الثمانية",
    titleEn: "Interceptive Orthodontics: Timing & 8 Procedures",
    imageUrl: "/src/assets/images/ortho_p8_t2_interceptive8_1797005065678.jpg",
    supportsXray: false,
    mmWidth: 135,
    paramControl: {
      labelAr: "كشف أكبر قطر للتاج ومدة الضماد",
      defaultVal: 60,
      formatVal: (v) => (v > 65 ? "Greatest Dia + 2 wks" : "Developing Stage")
    },
    gizmo: { type: "radial", cx: 0.80, cy: 0.50, angleDeg: -35, minR: 0.04, maxR: 0.16 },
    getStatus: (_sc, val) => {
      if (val > 70) return { tone: "ok", text: "كشف أكبر قطر للتاج وضماد أسبوعين" };
      return { tone: "info", text: "اعتراض علامات سوء الإطباق النامي" };
    },
    targets: [
      {
        id: "p8-t2-timing",
        labelAr: "فارق التوقيت بين الوقائي والاعتراضي",
        titleEn: "Timing Difference vs Preventive",
        descIq: "الوقائي على إطباق طبيعي تماماً بينما الاعتراضي عند ظهور علامات سوء إطباق متطور",
        posPct: { x: 19, y: 36 },
        syncKeywords: ["difference between preventive and interceptive orthodontics lies in the timing", "signs and symptoms of a developing malocclusion"]
      },
      {
        id: "p8-t2-habits",
        labelAr: "العادات الضارة الثلاث والعضلات",
        titleEn: "Thumb, Tongue, Mouth & Muscles",
        descIq: "علاج مص الإبهام ودفع اللسان والتنفس الفموي إضافة لتمارين توازن orofacial musculature",
        posPct: { x: 22, y: 66 },
        syncKeywords: ["Thumb sucking", "Tongue thrusting", "Mouth breathing", "orofacial musculature"]
      },
      {
        id: "p8-t2-serial",
        labelAr: "القلع التسلسلي وتصحيح Cross-bite",
        titleEn: "Serial Extraction & Cross-Bites",
        descIq: "الإجراء 1 serial extraction وتوجيه الإطباق والإجراء 2 تصحيح developing cross-bites",
        posPct: { x: 48, y: 37 },
        syncKeywords: ["Serial extraction/guidance of occlusion", "Correction of developing cross-bites"]
      },
      {
        id: "p8-t2-regain",
        labelAr: "البرد والاسترجاع Space Regaining",
        titleEn: "Proximal Stripping, Skeletal & Space Regaining",
        descIq: "برد الأسنان اللبنية واعتراض العلاقات الهيكلية واسترجاع المسافة المفقودة space regaining",
        posPct: { x: 52, y: 65 },
        syncKeywords: ["Proximal stripping of deciduous teeth", "Interception of skeletal mal-relations", "Space regaining"]
      },
      {
        id: "p8-t2-surg",
        labelAr: "كشف التاج أكبر قطر وضماد أسبوعين",
        titleEn: "Greatest Diameter & 2 Weeks Cement",
        descIq: "إزالة اللثة والعظم لكشف greatest diameter للتاج مع وضع cement dressing لمدة two weeks",
        posPct: { x: 80, y: 49 },
        syncKeywords: ["greatest diameter of the crown", "cement dressing for a period of two weeks", "Corrective treatment"]
      }
    ],
    scenarios: [
      {
        id: "p8t2-sc1",
        labelAr: "تعريف التقويم الاعتراضي",
        badgeEn: "Already Developing Malocclusion",
        highlightTargetId: "p8-t2-timing",
        camera: { xPct: 50, yPct: 50, zoom: 1.0 },
        defaultParam: 50,
        duration: 6.5,
        seeIq: "اللوحة تقسم التدخل من بداية البروز غير السوي يساراً لاسترجاع المسافة وسطاً والكشف الجراحي يميناً",
        whyIq: "التقويم الاعتراضي يتدخل في وقت قد تكوّن فيه سوء الإطباق فعلاً أو هو في طور التكوين",
        tipIq: "الاعتراضي ينفذ عندما يكون سوء الإطباق متطوراً بالفعل أو قيد التكوين",
        tipEn: "Interceptive Orthodontics is undertaken at a time when malocclusion has already developed or developing."
      },
      {
        id: "p8t2-sc2",
        labelAr: "سر الفرق بالتوقيت Timing",
        badgeEn: "Timing Preventive vs Interceptive",
        highlightTargetId: "p8-t2-timing",
        camera: { xPct: 21, yPct: 44, zoom: 1.48 },
        defaultParam: 55,
        duration: 7.0,
        seeIq: "باليسار تبدو بدايات البروز والعضة المعكوسة كإشارات واضحة لتدخل الاعتراض",
        whyIq: "الفرق الجوهري هو التوقيت فالوقائي لإطباق طبيعي تماماً أما الاعتراضي فلعلامات واضحة تتكون",
        tipIq: "مهم جداً للامتحان الفرق بين الوقائي والاعتراضي يكمن في توقيت تقديم الخدمة timing",
        tipEn: "The difference between preventive and interceptive orthodontics lies in the timing of the services rendered."
      },
      {
        id: "p8t2-sc3",
        labelAr: "1 و 2 القلع والعضة المعكوسة",
        badgeEn: "1- Serial Ext & 2- Cross-Bites",
        highlightTargetId: "p8-t2-serial",
        camera: { xPct: 49, yPct: 40, zoom: 1.45 },
        defaultParam: 58,
        duration: 6.5,
        seeIq: "منظر الإطباق الوسطي يوضح توجيه البزوغ بالقلع التسلسلي وتصحيح العضات المعكوسة",
        whyIq: "تتضمن الخطوتان 1 و 2 القلع التسلسلي وتوجيه الإطباق وعلاج developing cross-bites",
        tipIq: "الإجراءان الأولان بالاعتراضي serial extraction و developing cross-bites",
        tipEn: "1- Serial extraction/guidance of occlusion. 2- Correction of developing cross-bites."
      },
      {
        id: "p8t2-sc4",
        labelAr: "3 العادات الضارة الثلاث",
        badgeEn: "3- Thumb, Tongue, Mouth",
        highlightTargetId: "p8-t2-habits",
        camera: { xPct: 22, yPct: 60, zoom: 1.5 },
        defaultParam: 45,
        duration: 6.5,
        seeIq: "اندفاع القواطع وغلاف العضلات باليسار يعكسان ضغط الإبهام ودفع اللسان والتنفس الفموي",
        whyIq: "يجب إيقاف ثلاث عادات فموية ضارة وهي مص الإبهام ودفع اللسان والتنفس الفموي",
        tipIq: "الثلاث عادات الضارة بالترتيب Thumb sucking و Tongue thrusting و Mouth breathing",
        tipEn: "Correction of deleterious oral habits, such as: a. Thumb sucking. b. Tongue thrusting. c. Mouth breathing."
      },
      {
        id: "p8t2-sc5",
        labelAr: "4 و 5 و 6 استرجاع المسافة",
        badgeEn: "4- Stripping 5- Skeletal 6- Regaining",
        highlightTargetId: "p8-t2-regain",
        camera: { xPct: 51, yPct: 58, zoom: 1.5 },
        defaultParam: 62,
        duration: 6.5,
        seeIq: "بالوسط نابض استرجاع المسافة space regainer يدفع الضرس المائل ليفتح مكان الضاحك",
        whyIq: "تشمل برد الأسنان اللبنية لتسهيل بزوغ الدائمي واعتراض الخلل الهيكلي وspace regaining بعد ضياع المسافة",
        tipIq: "انتبه الحافظة maintainer وقائية أما مسترجعة المسافة regainer فهي اعتراضية",
        tipEn: "4- Proximal stripping of deciduous teeth, 5- Interception of skeletal mal-relations, 6- Space regaining."
      },
      {
        id: "p8t2-sc6",
        labelAr: "7 تمارين العضلات والتوازن",
        badgeEn: "7- Orofacial Musculature",
        highlightTargetId: "p8-t2-habits",
        camera: { xPct: 24, yPct: 64, zoom: 1.48 },
        defaultParam: 68,
        duration: 6.5,
        seeIq: "غلاف العضلات المحيط بالأسنان باليسار يحتاج توازناً لحفظ شكل القوس الطبيعي",
        whyIq: "الإطباق الطبيعي يعتمد على توازن orofacial musculature والتمارين تصلح النشاط العضلي الشاذ",
        tipIq: "الأسنان محاطة بغلاف orofacial musculature وتمارين العضلات تحسن النشاط الشاذ",
        tipEn: "Dentoalveolar structures are surrounded by soft tissue envelop made of orofacial musculature; muscle exercises help improve aberrant activity."
      },
      {
        id: "p8t2-sc7",
        labelAr: "8 الجراحة وأكبر قطر للتاج",
        badgeEn: "8- Greatest Crown Diameter",
        highlightTargetId: "p8-t2-surg",
        camera: { xPct: 80, yPct: 48, zoom: 1.55 },
        defaultParam: 85,
        duration: 7.0,
        seeIq: "باليمين إزالة العظم واللثة المغطية لتاج السن المطمور حتى يظهر أوسع عرض للتاج",
        whyIq: "مدى الإزالة الجراحية يجب أن يكشف greatest diameter للتاج ليبرز السن بلا أي عائق",
        tipIq: "مهم جداً بالامتحان مقدار الإزالة الجراحية حتى يبرز greatest diameter للتاج بسهولة",
        tipEn: "The extent of soft tissue and bone removal should be such that the greatest diameter of the crown should easily emerge."
      },
      {
        id: "p8t2-sc8",
        labelAr: "الضماد أسبوعين ثم التصحيحي",
        badgeEn: "2-Week Cement Dressing",
        highlightTargetId: "p8-t2-surg",
        camera: { xPct: 80, yPct: 52, zoom: 1.5 },
        defaultParam: 92,
        duration: 6.0,
        seeIq: "الضماد الجراحي الوردي cement dressing يغطي الحافة اللثوية حول السن المكشوف",
        whyIq: "يوضع ضماد إسمنتي فوق الجرح لمدة أسبوعين لمنع التئام اللثة من جديد قبل بزوغ السن",
        tipIq: "الرقم الامتحاني الأكيد وضع cement dressing على الجرح لمدة two weeks والعلاج التصحيحي لاحقاً",
        tipEn: "The surgical wound is given a cement dressing for a period of two weeks. Corrective treatment will be discussed later."
      }
    ],
    drawOverlay(ctx, vw, vh, tNorm, state, toPx, h) {
      const sc = state.scenarioIdx;
      const pL = toPx(0.20, 0.50);
      const pC = toPx(0.50, 0.50);
      const pR = toPx(0.80, 0.50);
      if (sc <= 1 || sc === 3 || sc === 5) {
        h.drawSpotlight(ctx, pL.x, pL.y, vw * 0.13, "rgba(56, 189, 248, 0.25)");
        h.drawCanvasPill(ctx, pL.x, vh * 0.20, sc === 1 ? "Timing Difference" : "Habits & Musculature", "info");
      }
      if (sc === 2 || sc === 4) {
        h.drawFlowTrack(ctx, [toPx(0.45, 0.65), toPx(0.55, 0.65)], tNorm, "#10b981", 3);
        h.drawCanvasPill(ctx, pC.x, vh * 0.20, sc === 2 ? "Serial Ext / Crossbite" : "Space Regaining", "ok");
      }
      if (sc >= 6) {
        const rad = vw * (0.04 + (state.paramVal / 100) * 0.05);
        h.drawShockRings(ctx, pR.x, pR.y, tNorm, rad, "#facc15", 3);
        h.drawCanvasPill(ctx, pR.x, vh * 0.20, "Greatest Dia + 2 Weeks", "warn");
      }
    }
  },

  "p9-t1": {
    id: "p9-t1-studio",
    titleAr: "مخطط تسلسل التشخيص والتخطيط ومصادر المحاضرة",
    titleEn: "Diagnostic Flowchart, Proffit Sequence & References",
    imageUrl: "/src/assets/images/ortho_p9_t1_proffit_flow_1797005067483.jpg",
    supportsXray: false,
    mmWidth: 145,
    paramControl: {
      labelAr: "الانتقال عبر تسلسل التشخيص إلى خطة العلاج",
      defaultVal: 45,
      formatVal: (v) => (v < 34 ? "DATA BASE" : v < 68 ? "Control Pathology" : "Priority -> Plan")
    },
    gizmo: { type: "line", x1: 0.14, y1: 0.84, x2: 0.86, y2: 0.84 },
    getStatus: (_sc, val) => {
      if (val < 34) return { tone: "info", text: "جمع البيانات لبناء قاعدة البيانات DATA BASE" };
      if (val < 68) return { tone: "warn", text: "نهاية التشخيص فصل المرضي للسيطرة قبل العلاج" };
      return { tone: "ok", text: "بداية التخطيط ترتيب الأولويات ثم الموافقة ثم الخطة" };
    },
    targets: [
      {
        id: "p9-t1-db",
        labelAr: "المقابلة والفحص والسجلات DATA BASE",
        titleEn: "Interview, Exam, Records -> DATA BASE",
        descIq: "المقابلة والفحص السريري وتحليل السجلات العلاجية تصب بقاعدة البيانات التي تولد التشخيص",
        posPct: { x: 19, y: 49 },
        syncKeywords: ["Interview, Clinical Exam, and Analysis of Tx Records feed into the DATA BASE", "Problem List = DIAGNOSIS"]
      },
      {
        id: "p9-t1-path",
        labelAr: "فصل الأمراض للسيطرة قبل العلاج",
        titleEn: "Pathology -> Control Before Tx",
        descIq: "نهاية التشخيص فصل المشاكل المرضية للسيطرة عليها قبل التقويم وحفظ الصفات الإيجابية",
        posPct: { x: 50, y: 39 },
        syncKeywords: ["Pathology must be directed to Control before tx", "final step in diagnosis"]
      },
      {
        id: "p9-t1-pos",
        labelAr: "الصفات الإيجابية تحفظ أثناء العلاج",
        titleEn: "Positive Attributes -> Maintain During Tx",
        descIq: "الحفاظ على النقاط الإيجابية للمريض طوال العلاج بينما تتجه قائمة التشخيص للأولويات",
        posPct: { x: 50, y: 66 },
        syncKeywords: ["Positive Attributes are directed to maintain during tx"]
      },
      {
        id: "p9-t1-plan",
        labelAr: "الأولوية والحلول والنقاش والموافقة والخطة",
        titleEn: "Priority -> Solutions -> Consent -> Plan",
        descIq: "أول خطوة بالتخطيط ترتيب المشاكل بالأولوية ثم الحلول والنقاش والموافقة المستنيرة فخطة العلاج",
        posPct: { x: 80, y: 48 },
        syncKeywords: ["first step in treatment planning is placing the orthodontic problems in priority", "Possible Solutions, then Patient-Parent Discussion, then Informed Consent, and finally the Treatment Plan"]
      }
    ],
    scenarios: [
      {
        id: "p9t1-sc1",
        labelAr: "مصادر بناء الـ DATA BASE",
        badgeEn: "Data Collection -> DATA BASE",
        highlightTargetId: "p9-t1-db",
        camera: { xPct: 20, yPct: 49, zoom: 1.48 },
        defaultParam: 22,
        duration: 6.5,
        seeIq: "المرآة الفموية والقالب التشخيصي والسجلات الطبية باليسار تجتمع لتكوين ملف البيانات",
        whyIq: "المقابلة والفحص السريري وتحليل السجلات العلاجية هي المصادر الثلاثة التي تغذي الـ DATA BASE",
        tipIq: "الـ DATA BASE يتغذى من Interview و Clinical Exam و Analysis of Tx Records",
        tipEn: "Data Collection: Interview, Clinical Exam, and Analysis of Tx Records feed into the DATA BASE."
      },
      {
        id: "p9t1-sc2",
        labelAr: "التشخيص والصفات الإيجابية",
        badgeEn: "Problem List & Positives",
        highlightTargetId: "p9-t1-pos",
        camera: { xPct: 36, yPct: 54, zoom: 1.35 },
        defaultParam: 32,
        duration: 6.5,
        seeIq: "قاعدة البيانات تفرز مخرجين قائمة المشاكل التي تمثل التشخيص وبجانبها الصفات الإيجابية",
        whyIq: "من الـ DATA BASE تخرج قائمة المشاكل المساوية للتشخيص ومعها الصفات الإيجابية لنحافظ عليها",
        tipIq: "قاعدة البيانات تنتج Problem List تساوي DIAGNOSIS إلى جانب Positive Attributes",
        tipEn: "The DATA BASE generates the Problem List = DIAGNOSIS alongside Positive Attributes."
      },
      {
        id: "p9t1-sc3",
        labelAr: "نهاية التشخيص فصل المرضي",
        badgeEn: "Final Diagnosis Step: Pathology",
        highlightTargetId: "p9-t1-path",
        camera: { xPct: 50, yPct: 42, zoom: 1.52 },
        defaultParam: 52,
        duration: 7.0,
        seeIq: "الضرس المصاب بالتسوس والتهاب اللثة بالأعلى الوسط مفصول عن القوس السليم بالأسفل",
        whyIq: "كنهاية لخطوة التشخيص نفصل الحالات المرضية عن التنموية حتى نسيطر عليها قبل بدء التقويم",
        tipIq: "مهم جداً بالامتحان آخر خطوة بالتشخيص فصل المرضية عن التنموية للسيطرة عليها قبل التقويم",
        tipEn: "As a final step in diagnosis, pathologic conditions should be separated from developmental problems so pathologic issues can be brought under control before orthodontic treatment begins."
      },
      {
        id: "p9t1-sc4",
        labelAr: "حفظ الصفات الإيجابية",
        badgeEn: "Maintain Positive Attributes",
        highlightTargetId: "p9-t1-pos",
        camera: { xPct: 50, yPct: 62, zoom: 1.5 },
        defaultParam: 58,
        duration: 6.0,
        seeIq: "الأسنان السليمة بالأسفل الوسط تبرز ما يجب الحفاظ عليه دون إضرار أثناء العلاج",
        whyIq: "الصفـات الإيجابية للمريض توجَّه باستمرار للحفاظ عليها طوال فترة العلاج التقويمي",
        tipIq: "المرضي يذهب إلى Control before tx والإيجابي يذهب إلى maintain during tx",
        tipEn: "Pathology must be directed to Control before tx, while Positive Attributes are directed to maintain during tx."
      },
      {
        id: "p9t1-sc5",
        labelAr: "بداية التخطيط ترتيب الأولويات",
        badgeEn: "First Step in Plan: Priority",
        highlightTargetId: "p9-t1-plan",
        camera: { xPct: 76, yPct: 48, zoom: 1.45 },
        defaultParam: 74,
        duration: 6.5,
        seeIq: "القوالب باليمين تصطف بتسلسل منطقي من المشاكل إلى ترتيب الأولوية فالنتيجة المخططة",
        whyIq: "أول خطوة بعملية تخطيط العلاج هي ترتيب المشاكل التقويمية حسب الأولوية بعد فصل المرضي",
        tipIq: "مهم جداً لا تخلط أول خطوة بتخطيط العلاج وضع المشاكل التقويمية في Priority Order",
        tipEn: "The first step in treatment planning is placing the orthodontic problems in priority."
      },
      {
        id: "p9t1-sc6",
        labelAr: "الحلول والنقاش والموافقة والخطة",
        badgeEn: "Solutions -> Discussion -> Consent -> Plan",
        highlightTargetId: "p9-t1-plan",
        camera: { xPct: 81, yPct: 49, zoom: 1.5 },
        defaultParam: 88,
        duration: 7.0,
        seeIq: "الوصول للنموذج النهائي المكتمل يمثل اعتماد خطة العلاج بعد النقاش والموافقة المستنيرة",
        whyIq: "بعد ترتيب الأولوية نستعرض الحلول الممكنة ثم نقاش المريض والأهل ثم الموافقة المستنيرة ثم الخطة النهائية",
        tipIq: "احفظ الترتيب Priority Order ثم Possible Solutions ثم Discussion ثم Informed Consent ثم Treatment Plan",
        tipEn: "Sequence moves to Orthodontic Problems in PRIORITY ORDER, then Possible Solutions, then Patient-Parent Discussion, then Informed Consent, and finally the Treatment Plan."
      },
      {
        id: "p9t1-sc7",
        labelAr: "المصادر العلمية الثلاثة",
        badgeEn: "Proffit 2025 & References",
        highlightTargetId: "p9-t1-plan",
        camera: { xPct: 50, yPct: 50, zoom: 1.0 },
        defaultParam: 96,
        duration: 6.0,
        seeIq: "التدفق الشامل من جمع البيانات حتى خطة العلاج مستند لأهم المراجع العالمية بالتقويم",
        whyIq: "مخطط تسلسل التخطيط معتمد على Proffit et al 2025 مع Littlewood & Mitchell 2019 و Phulari 2017",
        tipIq: "المصادر المعتمدة ثلاث Littlewood & Mitchell 2019 و Phulari 2017 و Proffit 2025",
        tipEn: "Proffit et al. Contemporary Orthodontics 7th ed 2025; Littlewood & Mitchell 5th ed 2019; Phulari 2nd ed 2017."
      }
    ],
    drawOverlay(ctx, vw, vh, tNorm, state, toPx, h) {
      const sc = state.scenarioIdx;
      const pL = toPx(0.20, 0.50);
      const pC = toPx(0.50, 0.50);
      const pR = toPx(0.80, 0.50);
      h.drawFlowTrack(ctx, [pL, pC, pR], tNorm, sc >= 4 ? "#10b981" : "#38bdf8", 4);
      if (sc <= 1) {
        h.drawCanvasPill(ctx, pL.x, vh * 0.21, "DATA BASE -> DIAGNOSIS", "info");
      } else if (sc === 2 || sc === 3) {
        h.drawShockRings(ctx, pC.x, vh * 0.39, tNorm, vw * 0.055, "#f59e0b", 2);
        h.drawCanvasPill(ctx, pC.x, vh * 0.20, "Separate Pathology Before Tx", "warn");
      } else {
        h.drawSpotlight(ctx, pR.x, pR.y, vw * 0.13, "rgba(16, 185, 129, 0.28)");
        h.drawCanvasPill(ctx, pR.x, vh * 0.21, "Priority -> Consent -> Plan", "ok");
      }
    }
  }
};
