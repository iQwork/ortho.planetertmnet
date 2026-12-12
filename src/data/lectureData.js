// Complete 9-Page Orthodontics Lecture 11 (Treatment Planning) Data
// 100% 1:1 data-pair parity between enHtml and iqHtml across all 9 highlight layers

const ACADEMY_PAGES = [
  {
    pageNumber: 1,
    titleAr: "أساسيات تخطيط العلاج وأهدافه وقائمة المشاكل التقويمية",
    titleEn: "Treatment Planning Overview, Aims & Orthodontic Problem List",
    subtitle: "الصفحة 1 من 9 · Lecture 11 · أ.د. محمد ناهض الربيعي",
    topics: [
      {
        id: "p1-t1",
        indexLabel: "الموضوع 1 صفحة 1",
        titleEn: "Treatment Planning Overview & Key Considerations",
        titleAr: "نظرة عامة على خطة العلاج والركائز الأربعة للتخطيط",
        simId: "p1-t1-studio",
        simMode: "shell",
        simTitle: "استوديو تشريحي تفاعلي 4 طبقات · محرك السيناريوهات",
        segments: [
          {
            enHtml:
              '<h4>Treatment planning</h4><p><mark class="hl-def" data-pair="1">Treatment planning is the most complex area in orthodontics.</mark> <mark class="hl-cause" data-pair="2">In order to formulate an appropriate treatment plan the clinician needs to</mark></p><ul><li><mark class="hl-func" data-pair="3">be competent in history taking, examination of the patient, and collection of appropriate records.</mark></li><li><mark class="hl-class" data-pair="4">understand growth and development, facial and dental aesthetics, occlusion, the aetiology of malocclusion, different orthodontic appliances and mechanics, the physiology of tooth movement, the risks and benefits of treatment, retention, and relapse.</mark></li></ul>',
            iqHtml:
              '<h4>تخطيط العلاج</h4><p><mark class="hl-def" data-pair="1">تخطيط العلاج أو treatment planning هو أكثر جزء معقد بعلم تقويم الأسنان</mark>. <mark class="hl-explain"><strong>شنو المقصود عملياً</strong><br>تخطيط العلاج معناه ترسم خطة طبية كاملة لحركة الأسنان وعلاقة الفكين وشكل الوجه قبل ما تخلي أي جهاز بحلك المريض. أي خطأ بالتقدير بهاي المرحلة ممكن يطول العلاج أو يطلع نتيجة مو مستقرة أو يضر الأنسجة اللي حول السن.<br><strong>مثال بالعيادة</strong><br>الطبيب يقيس علاقة الفكين والأشعة والمسافة الموجودة بقوس الأسنان قبل ما يقرر قلع ضواحك أو توسيع.</mark> <mark class="hl-cause" data-pair="2">وحتى يرتب الطبيب خطة علاج مناسبة لازم</mark></p><ul><li><mark class="hl-func" data-pair="3">يكون متمكن بأخذ التاريخ المرضي وفحص المريض وجمع السجلات المناسبة</mark>. <mark class="hl-explain"><strong>شلون نطبقها بالعيادة</strong><br>السجلات المناسبة يعني صور الأشعة والقوالب الجبسية أو الرقمية للأسنان والصور الفوتوغرافية للوجه والأسنان. إذا بدأت تحرك الأسنان قبل ما تجمع هاي السجلات فالمريض يتعرض لمضاعفات مو محسوبة.<br><strong>مثال بالعيادة</strong><br>صور الأشعة تكشفلك وجود سن مطمور بالعظم أو ذوبان بالجذور قبل ما تبدي تحرك الأسنان الظاهرة.</mark></li><li><mark class="hl-class" data-pair="4">يفهم النمو والتطور وجماليات الوجه والأسنان والإطباق ومسببات سوء الإطباق وأجهزة التقويم المختلفة وميكانيكيتها وفسيولوجيا حركة السن ومخاطر وفوائد العلاج والتثبيت والانتكاس</mark>. <mark class="hl-explain"><strong>شرح المصطلحات من الصفر</strong><br><strong>الاسم Occlusion و Malocclusion</strong><br>مصطلح occlusion معناه شلون الأسنان العلوية والسفلية تطبق وتقعد ويا بعض لمن يسد المريض حلكه. أما malocclusion فكلمة mal معناها خلل يعني إطباق مخربط أو مو منتظم. وكلمة aetiology معناها السبب الأصلي اللي خلى هذا الخلل يصير سواء وراثة بحجم الفك أو عادة فموية.<br><strong>الاسم Physiology of tooth movement</strong><br>معناه شلون السن يتحرك فعلياً داخل عظم الفك. السن مكلب بالعظم بأربطة دقيقة ومن تشده بجهاز التقويم يصير ضغط على جهة من العظم فيذوب شوية حتى يعبر السن وبالجهة الثانية يبني عظم جديد وراه.<br><strong>الاسم Retention و Relapse</strong><br>كلمة retention معناها تثبيت الأسنان بجهاز مثبت بعد ما تشيل التقويم حتى العظم والأربطة تثبت بالمكان الجديد. أما relapse فهو الانتكاس يعني الأسنان تحاول ترجع لمكانها القديم إذا أهملت التثبيت أو حركتها لمكان مو مستقر.</mark></li></ul>'
          },
          {
            enHtml:
              '<p><mark class="hl-exam" data-pair="1">When planning orthodontic treatment, the following areas need to be considered:</mark></p><ul><li><mark class="hl-func" data-pair="2">Aesthetics: should ensure a good aesthetic result, both facially and dentally</mark></li><li><mark class="hl-func" data-pair="3">Oral health: should not compromise dental health</mark></li><li><mark class="hl-func" data-pair="4">Function: should promote good function</mark></li><li><mark class="hl-func" data-pair="5">Stability: should produce as stable a result as possible</mark></li></ul>',
            iqHtml:
              '<p><mark class="hl-exam" data-pair="1">من نخطط لعلاج تقويم الأسنان لازم نخلي هاي المجالات بالحسبان</mark>. <mark class="hl-explain"><strong>ركائز الخطة الأربعة</strong><br>هاي النقاط الأربعة أساسية بكل خطة تقويم ناجحة ولازم توازن بينها كلها مو تركز على وحدة وتضر الباقيات.</mark></p><ul><li><mark class="hl-func" data-pair="2">الجمالية لازم تضمن نتيجة حلوة ومرتبة على مستوى الوجه وعلى مستوى الأسنان سوية</mark>. <mark class="hl-explain"><strong>التطبيق العملي</strong><br>مو كافي تصفط الأسنان عدل إذا السحب الزايد خلى الشفة ترجع لجوة وتفقد دعمها ويتغير شكل الوجه الجانبي. الجمال ينقاس للابتسامة وللوجه الجانبي سوية.</mark></li><li><mark class="hl-func" data-pair="3">صحة الفم لازم ما تضر أو تساوم على صحة الأسنان</mark>. <mark class="hl-explain"><strong>التطبيق العملي</strong><br>لازم العلاج ما يسبب تسوس بالمينا أو التهاب باللثة أو ذوبان بالعظم والجذور.</mark></li><li><mark class="hl-func" data-pair="4">الوظيفة لازم تعزز وظيفة المضغ والإطباق الزينة</mark>. <mark class="hl-explain"><strong>التطبيق العملي</strong><br>الضروس العلوية والسفلية لازم تطبق بشكل مريح ومتوازن حتى تسهل الأكل بدون ضغط على مفصل الفك.</mark></li><li><mark class="hl-func" data-pair="5">الثباتية لازم تطلع نتيجة ثابتة كد ما نكدر</mark>. <mark class="hl-explain"><strong>التطبيق العملي</strong><br>نخلي الأسنان بمنطقة متوازنة بين اللسان والشفة والخد ويا خطة تثبيت واضحة حتى تبقى بمكانها بعد ما نشيل الجهاز.</mark></li></ul>'
          }
        ],
        review: {
          simpleWay:
            'تخطيط العلاج هو أعقد خطوة بالتقويم ويعتمد على <mark class="hl-func">شطارة الطبيب بالفحص والسجلات</mark> وفهم النمو والإطباق وحركة السن ويرتكز على أربع ركائز <mark class="hl-exam">الجمالية للوجه والأسنان وصحة الفم والوظيفة والثباتية</mark> <mark class="hl-explain">النجاح يعني توازن بين كل الأربعة ويا خطة تثبيت واضحة</mark>',
          focusPoints: [
            '<mark class="hl-def">تخطيط العلاج</mark> هو الجزء الأكثر تعقيداً بتقويم الأسنان <mark class="hl-explain">يجمع التشخيص والميكانيك والبايولوجي والجمال</mark>',
            'لازم الطبيب يكون متمكن من <mark class="hl-func">التاريخ المرضي والفحص وجمع السجلات</mark> قبل ما يرسم أي خطة',
            'أربع ركائز لازم نراعيها بكل خطة <mark class="hl-exam">الجمالية للوجه والأسنان وصحة الفم والوظيفة والثباتية</mark>'
          ],
          terms: [
            {
              en: "Relapse",
              iq: 'رجوع الأسنان باتجاه وضعها القديم بعد ما يخلص التقويم <mark class="hl-explain">يصير إذا أهملنا التثبيت أو حركنا السن لمكان مو مستقر</mark>'
            },
            {
              en: "Retention",
              iq: 'مرحلة تثبيت الأسنان بمثبتات بعد ما نشيل جهاز التقويم <mark class="hl-explain">حتى نحافظ على النتيجة ويثبت العظم والأربطة حول الجذور</mark>'
            },
            {
              en: "Aetiology of malocclusion",
              iq: 'السبب الأصلي اللي سوى سوء الإطباق سواء وراثة أو عادات فموية أو قلع من وكت <mark class="hl-explain">معرفة السبب تمنع رجعة المشكلة بعدين</mark>'
            }
          ],
          compare: {
            title: "مهارات العيادة مقابل المعرفة العلمية بالتخطيط",
            aLabel: "المهارة السريرية المباشرة",
            aText: 'أخذ التاريخ المرضي وفحص المريض داخل العيادة وجمع السجلات التشخيصية <mark class="hl-explain">البيانات اللي تجمعها من المريض على الكرسي</mark>',
            bLabel: "المعرفة العلمية المطلوبة",
            bText: 'النمو والتطور والإطباق والجمالية والأجهزة وفسيولوجيا حركة السن والمخاطر والتثبيت <mark class="hl-explain">العلم اللي تحلل بيه البيانات</mark>'
          }
        }
      },
      {
        id: "p1-t2",
        indexLabel: "الموضوع 2 صفحة 1",
        titleEn: "Aims of Orthodontic Treatment & Orthodontic Problem List",
        titleAr: "أهداف علاج التقويم وقائمة المشاكل المرضية والتنموية",
        simId: "p1-t2-studio",
        simMode: "shell",
        simTitle: "استوديو تشريحي تفاعلي 4 طبقات · محرك السيناريوهات",
        segments: [
          {
            enHtml:
              '<h4>Aims of orthodontic treatment</h4><p><mark class="hl-func" data-pair="1">After collecting the information from history, examination, diagnostic records, the next stage is to decide which problems will be addressed and which will be accepted.</mark> <mark class="hl-exam" data-pair="2">Any pathological problems need to be addressed, while the developmental problems should be put in priority order, ensuring that the patient’s main complaints are addressed.</mark> <mark class="hl-cause" data-pair="3">There is often more than one treatment plan possible for each patient.</mark> <mark class="hl-func" data-pair="4">The clinician must discuss the realistic options available to the patient, explaining the risks and benefits of each approach, including the effects of no treatment at all.</mark></p>',
            iqHtml:
              '<h4>أهداف علاج تقويم الأسنان</h4><p><mark class="hl-func" data-pair="1">بعد ما نجمع المعلومات من التاريخ المرضي والفحص والسجلات التشخيصية المرحلة الجاية هي نقرر يا مشاكل راح نعالجها ويا مشاكل راح نقبلها مثل ما هي</mark>. <mark class="hl-explain"><strong>التطبيق العملي</strong><br>مو كل فرق بسيط بشكل الفك يحتاج جراحة معقدة. مرات نقبل اختلاف خفيف بعرض الفك ما يأثر على الوظيفة ونركز على تعديل الأسنان الظاهرة.</mark> <mark class="hl-exam" data-pair="2">أي مشاكل مرضية لازم تتعالج بينما المشاكل التنموية لازم تترتب بالأولوية ويا ضمان معالجة الشكاوى الرئيسية للمريض</mark>. <mark class="hl-explain"><strong>القاعدة السريرية الإلزامية</strong><br>إذا خليت تقويم على سن بيه تسوس أو لثة ملتهبة فأنت تزيد تجمع البكتيريا وتكبر المشكلة. أما المشاكل التنموية فنرتبها بالأولوية ونخلي شكوى المريض الرئيسية بالبداية حتى ما نعدل الضروس الخلفية وننسى السن الأمامي اللي جاي المريض يشتكي منه.</mark> <mark class="hl-cause" data-pair="3">غالباً اكو أكثر من خطة علاج وحدة ممكنة لكل مريض</mark>. <mark class="hl-func" data-pair="4">لازم الطبيب يناقش الخيارات الواقعية الموجودة ويا المريض ويشرح مخاطر وفوائد كل طريقة ومن ضمنها تأثيرات عدم العلاج نهائياً</mark>. <mark class="hl-explain"><strong>مثال بالعيادة</strong><br>تشرح للمريض خيار التوسيع بدون قلع مقابل خيار قلع الضاحك وهم توضحله شراح يصير إذا عاف الحالة بدون علاج مثل استمرار الازدحام وصعوبة التفريش.</mark></p>'
          },
          {
            enHtml:
              '<h4>Orthodontic problem list</h4><p><mark class="hl-def" data-pair="1">The clinician can draw up a problem list that will help to provide the information needed to form the treatment plan.</mark> <mark class="hl-class" data-pair="2">Problems can be divided into:</mark></p><p><mark class="hl-exam" data-pair="3">Pathological problems: are problems related to disease, such as caries and periodontal disease that should be addressed before any orthodontic treatment is undertaken.</mark></p><p><mark class="hl-def" data-pair="4">Developmental problems: are those factors related to the malocclusion and make up the orthodontic problem list.</mark> <mark class="hl-class" data-pair="5">It can be classified into six sections:</mark></p><ol><li><mark class="hl-class" data-pair="6">The patient’s concerns</mark></li><li><mark class="hl-class" data-pair="7">Facial and smile aesthetics</mark></li><li><mark class="hl-class" data-pair="8">Alignment and symmetry within each arch</mark></li><li><mark class="hl-class" data-pair="9">Skeletal and dental relationships in the transverse plane</mark></li><li><mark class="hl-class" data-pair="10">Skeletal and dental relationships in the anteroposterior plane</mark></li><li><mark class="hl-class" data-pair="11">Skeletal and dental relationships in the vertical plane</mark></li></ol>',
            iqHtml:
              '<h4>قائمة المشاكل التقويمية</h4><p><mark class="hl-def" data-pair="1">يكدر الطبيب يجهز قائمة مشاكل تساعده بتوفير المعلومات المطلوبة حتى يكون خطة العلاج</mark>. <mark class="hl-class" data-pair="2">المشاكل تنقسم إلى</mark></p><p><mark class="hl-exam" data-pair="3">المشاكل المرضية Pathological problems هي المشاكل اللي الها علاقة بالمرض مثل التسوس وأمراض الأنسجة الداعمة للأسنان واللي لازم تتعالج قبل ما نبدأ بأي علاج تقويمي</mark>. <mark class="hl-explain"><strong>شرح Periodontal disease من الصفر</strong><br>كلمة perio معناها حول و dontal معناها سن. فهي الأنسجة اللي تحيط بالسن وتثبته بالعظم واللي هي اللثة والعظم والأربطة الدقيقة اللي حول الجذر. من تلتهب وتنزف أو ينزل العظم حول الجذر ممنوع تركب أسلاك تقويم قبل ما تطيب لأن قوى الشد تسرع ذوبان العظم المريض.</mark></p><p><mark class="hl-def" data-pair="4">المشاكل التنموية Developmental problems هي العوامل المرتبطة بسوء الإطباق وتكون قائمة المشاكل التقويمية</mark>. <mark class="hl-class" data-pair="5">وتتصنف إلى ستة أقسام</mark>.</p><ol><li><mark class="hl-class" data-pair="6">مخاوف وشكاوى المريض</mark></li><li><mark class="hl-class" data-pair="7">جماليات الوجه والابتسامة</mark></li><li><mark class="hl-class" data-pair="8">ترتيب الأسنان وتناسقها داخل كل قوس من أقواس الأسنان</mark></li><li><mark class="hl-class" data-pair="9">العلاقات الهيكلية العظمية وعلاقات الأسنان بالمستوى العرضي transverse plane</mark>. <mark class="hl-explain"><strong>شرح Transverse plane</strong><br>المستوى العرضي معناه تقيس عرض الفك من اليمين لليسار. مثلاً إذا الفك العلوي ضيق لدرجة ضروسه تطبق جوه الضروس السفلية بدل ما تغطيها من برة فهاي عضة معكوسة بالعرض.</mark></li><li><mark class="hl-class" data-pair="10">العلاقات الهيكلية العظمية وعلاقات الأسنان بالمستوى الأمامي الخلفي anteroposterior plane</mark>. <mark class="hl-explain"><strong>تفكيك اسم Anteroposterior plane</strong><br>كلمة antero يعني كدام و posterior يعني ورا. فالمعنى علاقة الفك والأسنان لكدام أو لورا مثل بروز الأسنان العلوية لكدام أو رجوع الفك السفلي لورا.</mark></li><li><mark class="hl-class" data-pair="11">العلاقات الهيكلية العظمية وعلاقات الأسنان بالمستوى العمودي vertical plane</mark>. <mark class="hl-explain"><strong>شرح Vertical plane</strong><br>المستوى العمودي معناه من فوك ليجوه. نشوف هل الأسنان الأمامية تغطي السفلية زايد وتعض على اللثة أو ما تلتقي أصلاً وتترك فتحة بالنص من يسد المريض حلكه.</mark></li></ol>'
          }
        ],
        review: {
          simpleWay:
            'بعد ما نجمع البيانات نفصل <mark class="hl-exam">المشاكل المرضية مثل التسوس وأمراض الأنسجة الداعمة</mark> ونعالجها أول شي قبل التقويم بعدين نرتب <mark class="hl-class">المشاكل التنموية الستة</mark> حسب الأولوية <mark class="hl-explain">تبدأ بمخاوف المريض وتنتهي بالأبعاد الثلاثة العرضي والأمامي الخلفي والعمودي</mark>',
          focusPoints: [
            'لازم نناقش <mark class="hl-func">الخيارات الواقعية ومخاطر وفوائد كل خيار ومن ضمنها ترك العلاج نهائياً</mark>',
            '<mark class="hl-exam">المشاكل المرضية</mark> مثل التسوس وأمراض اللثة والأنسجة الداعمة تتعالج بالكامل قبل أي تقويم',
            '<mark class="hl-class">قائمة المشاكل التنموية</mark> بيها 6 أقسام مخاوف المريض والجمالية وترتيب قوس الأسنان والأبعاد الثلاثة'
          ],
          terms: [
            {
              en: "Pathological problems",
              iq: 'أمراض مثل التسوس وأمراض الأنسجة الداعمة للأسنان تتعالج قبل ما نحط جهاز التقويم <mark class="hl-explain">لأن الجهاز يصعب التفريش ويزيد المرض</mark>'
            },
            {
              en: "Developmental problems",
              iq: 'الاختلالات التكوينية المرتبطة بسوء الإطباق وتتصنف لستة أقسام <mark class="hl-explain">وهي اللي نبني منها قائمة أولويات التقويم</mark>'
            },
            {
              en: "Transverse / Anteroposterior / Vertical planes",
              iq: 'المستويات الثلاثة للفحص عرضي يمين ويسار وأمامي خلفي لكدام ولورا وعمودي من فوك ليجوه <mark class="hl-explain">تحدد مكان الفك والأسنان بالاتجاهات الثلاثة</mark>'
            }
          ],
          compare: {
            title: "المشاكل المرضية مقابل المشاكل التنموية",
            aLabel: "Pathological Problems",
            aText: 'تسوس وأمراض الأنسجة الداعمة لازم تتعالج وتنضبط قبل أي علاج تقويمي <mark class="hl-explain">أولوية طبية إجبارية قبل الأسلاك</mark>',
            bLabel: "Developmental Problems",
            bText: 'عوامل سوء الإطباق الستة وتنحط بترتيب الأولوية حسب خطة التقويم <mark class="hl-explain">تتشكل منها خطة التقويم الرئيسية</mark>'
          }
        }
      }
    ]
  },
  {
    pageNumber: 2,
    titleAr: "مخاوف المريض وجماليات الوجه والابتسامة وتأثير الأنسجة الرخوة",
    titleEn: "Patient's Concerns, Facial & Smile Aesthetics & Clinical Case",
    subtitle: "الصفحة 2 من 9 · Lecture 11 · أ.د. محمد ناهض الربيعي",
    topics: [
      {
        id: "p2-t1",
        indexLabel: "الموضوع 1 صفحة 2",
        titleEn: "Patient's Concerns & Realistic Expectations",
        titleAr: "دور المريض وتوقعاته الواقعية ودور الطبيب بالإرشاد",
        simId: "p2-t1-studio",
        simMode: "shell",
        simTitle: "استوديو تشريحي تفاعلي 4 طبقات · محرك السيناريوهات",
        segments: [
          {
            enHtml:
              '<h4>Patient\'s concerns:</h4><p><mark class="hl-func" data-pair="1">The patient’s role in orthodontic treatment success is vital.</mark> <mark class="hl-cause" data-pair="2">A patient will only be satisfied if those aspects of their malocclusion which trouble them are addressed.</mark> <mark class="hl-func" data-pair="3">An appropriate history should reveal which features they are unhappy with.</mark> <mark class="hl-def" data-pair="4">Also, the result they are hoping for, or expect, at the end of treatment is important.</mark> <mark class="hl-warn" data-pair="5">However, occasionally the patient’s perception of their problem or expectations may be unrealistic.</mark> <mark class="hl-func" data-pair="6">The role of the orthodontist is then to counsel the patient carefully to explain what can or cannot be achieved.</mark> <mark class="hl-exam" data-pair="7">If the patient’s expectations are unrealistic, then treatment should not be undertaken.</mark></p>',
            iqHtml:
              '<h4>مخاوف المريض</h4><p><mark class="hl-func" data-pair="1">دور المريض بنجاح علاج تقويم الأسنان كلش مهم وأساسي</mark>. <mark class="hl-cause" data-pair="2">المريض ما يكون راضي إلا إذا عالجنا الجوانب اللي مضوجته من سوء الإطباق</mark>. <mark class="hl-explain"><strong>مثال بالعيادة</strong><br>إذا جاك مريض يشتكي من بروز واحد من قواطعه الأمامية بالابتسامة وإنت رتبت الأضراس الخلفية بدون ما تعالج هذا البروز فالمريض ما راح يقتنع بالنتيجة حتى لو الإطباق الخلفي مثالي.</mark> <mark class="hl-func" data-pair="3">التاريخ المرضي المضبوط لازم يكشف شنو الملامح اللي مو راضي عنها المريض</mark>. <mark class="hl-def" data-pair="4">وهم النتيجة اللي يتمناها أو يتوقعها بنهاية العلاج مهمة</mark>. <mark class="hl-warn" data-pair="5">بس مرات تصور المريض لمشكلته أو توقعاته تكون مو واقعية</mark>. <mark class="hl-explain"><strong>مثال بالعيادة</strong><br>مرات المريض يطلب نتيجة ما تناسب بنية عظم فكه بمدة كلش قصيرة وبدون قلع أو جراحة رغم عظم فكه ضيق أو راجع لورا.</mark> <mark class="hl-func" data-pair="6">دور طبيب تقويم الأسنان هنا يوعّي المريض ويرشده بحذر حتى يشرحله شنو اللي نكدر نحققه وشنو اللي ما نكدر نحققه</mark>. <mark class="hl-exam" data-pair="7">وإذا بقت توقعات المريض مو واقعية فلازم ما نبدأ بالعلاج نهائياً</mark>. <mark class="hl-explain"><strong>الخلاصة بالعيادة</strong><br>إذا بقت توقعات المريض مستحيلة بيولوجياً حتى بعد الشرح فلا تبدأ بالعلاج حتى ما تفشل الخطة داخل العيادة.</mark></p>'
          }
        ],
        review: {
          simpleWay:
            'رضا المريض مربوط بحل <mark class="hl-cause">المشكلة اللي تضايقه فعلاً</mark> وإذا كانت توقعاته <mark class="hl-warn">مو واقعية</mark> واجبك تشرحله الحدود وإذا بقت مو واقعية <mark class="hl-exam">لا تبدأ بالعلاج نهائياً</mark>',
          focusPoints: [
            '<mark class="hl-func">التاريخ المرضي</mark> يكشف الملامح اللي تزعج المريض والنتيجة اللي يتوقعها بنهاية العلاج',
            'من تصير <mark class="hl-warn">توقعات مو واقعية</mark> لازم نرشد المريض ونوضحله شنو الممكن وشنو المستحيل',
            '<mark class="hl-exam">إذا بقت التوقعات مو واقعية لازم ما نبدأ العلاج</mark>'
          ],
          terms: [
            {
              en: "Patient's perception",
              iq: 'طريقة نظرة المريض وفهمه لمشكلته وشكل أسنانه <mark class="hl-explain">مرات يبالغ أو يتوقع شي فوق طاقة العظم واللثة فلازم توضحله قبل ما تبدأ</mark>'
            },
            {
              en: "Counsel the patient",
              iq: 'إرشاد وتوعية المريض بهدوء ووضوح على الحدود الواقعية للعلاج <mark class="hl-explain">قبل ما يتفق على خطة العمل</mark>'
            }
          ],
          compare: null
        }
      },
      {
        id: "p2-t2",
        indexLabel: "الموضوع 2 صفحة 2",
        titleEn: "Facial and Smile Aesthetics & 12 mm Overjet Case",
        titleAr: "جماليات الوجه والابتسامة ومخاطر تقديم وتأخير القواطع",
        simId: "p2-t2-studio",
        simMode: "shell",
        simTitle: "استوديو تشريحي تفاعلي 4 طبقات · محرك السيناريوهات",
        segments: [
          {
            enHtml:
              '<h4>Facial and smile aesthetics:</h4><p><mark class="hl-diff" data-pair="1">Straight teeth do not necessarily create a good smile and appropriate facial aesthetics.</mark> <mark class="hl-cause" data-pair="2">The position of the teeth within the face, and the effects of tooth movements on the overlying soft tissues of the lips, need to be considered.</mark> <mark class="hl-def" data-pair="3">This is a complex area for a number of reasons. The perception of facial aesthetics is affected by personal and cultural factors and also by fashions and trends.</mark> <mark class="hl-class" data-pair="4">There has been a recent trend towards more protrusive profiles, with proclination of both the upper and lower dentitions to produce more lip support.</mark> <mark class="hl-warn" data-pair="5">However, it does come with some potential risks. Firstly, proclination of incisors may move the teeth into areas of increased instability, with a tendency for the lips and cheeks to push the teeth back and cause relapse.</mark> <mark class="hl-warn" data-pair="6">Secondly, excess expansion and proclination may lead to teeth perforating the buccal plate, causing bony dehiscence and possibly compromising future periodontal health.</mark> <mark class="hl-exam" data-pair="7">However, care must be taken in cases where excessive retroclination of the upper labial segment is being considered, to avoid flattening of the facial profile. This would be particularly contraindicated in patients with an increased nasolabial angle, large nose, and retrognathic mandible.</mark></p>',
            iqHtml:
              '<h4>جماليات الوجه والابتسامة</h4><p><mark class="hl-diff" data-pair="1">الأسنان العدلة مو بالضرورة تسوي ابتسامة حلوة وجمال وجه مناسب</mark>. <mark class="hl-cause" data-pair="2">موقع الأسنان جوه الوجه وتأثير حركة الأسنان على الأنسجة الرخوة مال الشفاه اللي فوكاها لازم ينحط بالحسبان</mark>. <mark class="hl-explain"><strong>العلاقة بين الأسنان والشفة</strong><br>الشفاه العلوية والسفلية تسند على الوجه الأمامي للقواطع. كل ما تحرك القواطع لكدام أو تسحبها لورا الشفة تتبعها ويتغير دعمها وشكل الوجه من الجانب.</mark> <mark class="hl-def" data-pair="3">هذا الموضوع معقد لعدة أسباب لأن نظرة الناس لجمال الوجه تتأثر بعوامل شخصية وثقافية وهم بالموضة والتوجهات</mark>. <mark class="hl-class" data-pair="4">بالفترة الأخيرة صار توجه نحو ملامح جانبية بارزة أكثر ويا إمالة الأسنان العلوية والسفلية لكدام proclination حتى تنطي دعم أكثر للشفة</mark>. <mark class="hl-explain"><strong>شنو يعني Proclination مقابل Retroclination</strong><br>كلمة proclination معناها تميل تيجان الأسنان الأمامية لكدام باتجاه الشفة فتنطيها دعم وامتلاء أكثر. أما عكسها retroclination فمعناها تميل الأسنان الأمامية لورا باتجاه اللسان وسقف الحلك.</mark> <mark class="hl-warn" data-pair="5">بس هذا الشي يجي ويا مخاطر محتملة. أولاً إمالة القواطع لكدام ممكن تنقل الأسنان لمناطق استقرارها أقل ويا ميل الشفاه والخدود تدفع الأسنان لورا وتسوي انتكاس</mark>. <mark class="hl-explain"><strong>ليش الشفة والخد تدفعها لورا</strong><br>الأسنان كاعدة بمنطقة توازن محدودة بين عضلة اللسان من جوه وعضلات الشفة والخد من برة. إذا طلعت القواطع لكدام أكثر من اللازم الشفة والخد تضغط عليها وترجعها لورا فتنتكس بعد ما نشيل الجهاز.</mark> <mark class="hl-warn" data-pair="6">ثانياً التوسيع الزايد والإمالة لكدام الزايدة ممكن تخلي الأسنان تخترق الصفيحة العظمية الخدية buccal plate وتسوي شق عظمي مكشوف bony dehiscence وممكن تضر صحة اللثة والأنسجة الداعمة بالمستقبل</mark>. <mark class="hl-explain"><strong>شرح Buccal plate و Bony dehiscence من الصفر</strong><br><strong>الاسم Buccal plate</strong><br>جذور الأسنان مغروسة جوه حوض عظمي بالفك. الحايط العظمي الخارجي الرقيق اللي يغطي الجذر من جهة الخد والشفة نسميه buccal plate لأن كلمة buccal معناها جهة الخد.<br><strong>الاسم Bony dehiscence</strong><br>من توسع الأسنان أو تميلها لكدام خارج حدود هذا الجدار العظمي الرقيق الجذر يثقب العظم الخارجي ويطلع برة العظم فيترك فجوة عمودية بدون عظم على طول الجذر نسميها bony dehiscence.<br><strong>الأثر بالعيادة</strong><br>يبين عند المريض على شكل نزول باللثة وانكشاف قسم من الجذر ويا حساسية بسبب غياب الغطاء العظمي.</mark> <mark class="hl-exam" data-pair="7">ومع ذلك لازم ناخذ حذر بالحالات اللي نفكر بيها بإرجاع الجزء الشفوي العلوي هواية لورا retroclination حتى نتجنب تسطح شكل الوجه الجانبي. ويكون هذا ممنوع بشكل خاص عند المرضى اللي عدهم زاوية أنفية شفوية مفتوحة ومتسعة nasolabial angle وخشم جبير وفك سفلي راجع لورا retrognathic mandible</mark>. <mark class="hl-explain"><strong>شرح المصطلحات التشريحية الثلاثة</strong><br><strong>1 الاسم Nasolabial angle</strong><br>كلمة naso معناها خشم أو أنف و labial معناها شفة. هي الزاوية الجانبية المحصورة بين قاعدة الأنف من جوه والشفة العلوية. إذا هاي الزاوية أصلاً كبيرة ومفتوحة ورجعت القواطع العلوية لورا الشفة تنسحب لجوة والزاوية تكبر أكثر فتطلع الشفة مسطحة وفاقدة لدعمها ويبين الأنف أكبر.<br><strong>2 الاسم Upper labial segment</strong><br>هي الأسنان الأمامية العلوية اللي تسند الشفة العلوية.<br><strong>3 الاسم Retrognathic mandible</strong><br>كلمة mandible معناها الفك السفلي وهو العظم المتحرك اللي يشيل الأسنان السفلية والذقن وكلمة retro معناها لورا و gnathic معناها فك يعني فك سفلي صغير أو راجع لورا مقارنة بالفك العلوي.</mark></p>'
          },
          {
            enHtml:
              '<h4>Figure: Clinical Profile & Overjet Analysis</h4><p><mark class="hl-def" data-pair="1">Figure: Consideration of facial aesthetics in orthodontic treatment planning.</mark> <mark class="hl-num" data-pair="2">Patient presented with a markedly increased overjet of 12 mm.</mark> <mark class="hl-cause" data-pair="3">Although the patient complained about the prominent upper teeth, a large proportion of the problem is the retrognathic mandible.</mark> <mark class="hl-warn" data-pair="4">Simply retracting the upper labial segment would reduce the overjet, but this would have an unfavourable effect on the facial profile.</mark> <mark class="hl-exam" data-pair="5">The soft tissue response to dental movement is unpredictable, but in this case, with such a large dental movement required and the retrognathic mandible, reducing the overjet by reduction of the incisors alone would unfavourably flatten the facial profile (Mitchell and Littlewood 2019).</mark></p>',
            iqHtml:
              '<h4>الشكل التوضيحي تحليل المظهر الجانبي والبروز الأفقي</h4><p><mark class="hl-def" data-pair="1">الشكل التوضيحي مراعاة جماليات الوجه بتخطيط علاج تقويم الأسنان</mark>. <mark class="hl-num" data-pair="2">اجا المريض وعنده زيادة واضحة كلش بالمسافة الأفقية الأمامية overjet مقدارها 12 ملم</mark>. <mark class="hl-explain"><strong>شنو يعني Overjet من الصفر</strong><br>من يسد المريض أسنانه طبيعياً القواطع العلوية تتقدم أفقياً على السفلية بمسافة صغيرة حوالي 2 إلى 4 ملم. هاي المسافة الأفقية بين حد القاطع العلوي وسطح القاطع السفلي اسمها overjet. بهذا المريض كانت المسافة 12 ملم يعني فراغ أفقي كلش جبير.<br><strong>الفرق عن Overbite</strong><br>المسافة العمودية من فوك ليجوه اسمها overbite بينما المسافة الأفقية لكدام ولورا اسمها overjet.</mark> <mark class="hl-cause" data-pair="3">رغم إن المريض اشتكى من بروز الأسنان العلوية بس قسم جبير من المشكلة هو الفك السفلي الراجع لورا retrognathic mandible</mark>. <mark class="hl-warn" data-pair="4">مجرد سحب الجزء الشفوي العلوي لورا يقلل البروز الأفقي بس هذا يترك أثر مو حلو على المظهر الجانبي للوجه</mark>. <mark class="hl-exam" data-pair="5">استجابة الأنسجة الرخوة لحركة الأسنان مو مضمونة التنبؤ بس بهاي الحالة ويا وجود حركة أسنان جبيرة مطلوبة والفك السفلي الراجع تقليل البروز بتحريك القواطع وحدها يسطح شكل الوجه الجانبي بطريقة مو زينة وحسب مصدر Mitchell and Littlewood 2019</mark>. <mark class="hl-explain"><strong>مثال بالعيادة</strong><br>المريض يشوف أسنانه العلوية طالعة لكدام فيتصور الحل بس نرجع العلوي 12 ملم. بس السبب الحقيقي هو الفك السفلي الصغير الراجع لورا فإذا سحبنا العلوي كله لورا تتسطح الشفة العلوية ويخرب شكل الوجه الجمالي.</mark></p>'
          }
        ],
        review: {
          simpleWay:
            'صفط الأسنان وحده ما يكفي للجمال. <mark class="hl-warn">تقديم الأسنان لكدام proclination</mark> يسوي انتكاس وتآكل بالعظم الخارجي <mark class="hl-warn">bony dehiscence</mark> بينما <mark class="hl-exam">إرجاعها لورا retroclination</mark> يسطح الوجه وممنوع ويا <mark class="hl-exam">nasolabial angle متسعة وخشم جبير وفك سفلي راجع</mark>',
          focusPoints: [
            'مخاطر زيادة الـ <mark class="hl-warn">proclination</mark> ثنين عدم الاستقرار والانتكاس بدفع الشفاه والخدود وثانياً اختراق <mark class="hl-warn">buccal plate</mark> وحدوث <mark class="hl-warn">bony dehiscence</mark>',
            'ممنوع الإفراط بـ <mark class="hl-exam">retroclination</mark> للأسنان الأمامية العلوية من تكون nasolabial angle متسعة وأنف كبير وretrognathic mandible',
            'بحالة <mark class="hl-num">overjet 12 mm</mark> ويا فك سفلي راجع سحب القواطع وحدها يسطح شكل الوجه الجانبي بطريقة مو زينة'
          ],
          terms: [
            {
              en: "Bony dehiscence",
              iq: 'ثقب بالصفيحة العظمية الخارجية الـ buccal plate بسبب توسيع أو إمالة الأسنان لكدام <mark class="hl-explain">فيبقى جذر السن مكشوف بدون غطاء عظمي جوه اللثة</mark>'
            },
            {
              en: "Nasolabial angle",
              iq: 'الزاوية الجانبية المحصورة بين قاعدة الأنف والشفة العلوية <mark class="hl-explain">تكبر أكثر وتفقد الشفة امتلاءها إذا سحبنا القواطع العلوية لورا هواية</mark>'
            },
            {
              en: "Retrognathic mandible",
              iq: 'فك سفلي متراجع أو متأخر لورا بالنسبة للوجه والفك العلوي <mark class="hl-explain">يبين كأن العلوي بارز بس النقص الأصلي بحجم أو مكان الفك السفلي</mark>'
            }
          ],
          compare: {
            title: "مخاطر الإفراط في Proclination مقابل الإفراط في Retroclination",
            aLabel: "Excess Proclination إمالة زايدة لكدام",
            aText: 'عدم استقرار وانتكاس بدفع الشفة والخد إضافة لاختراق buccal plate وحدوث bony dehiscence <mark class="hl-explain">السن يطلع برة الجدار العظمي وتدفعه الشفة لورا</mark>',
            bLabel: "Excess Retroclination إرجاع زايد لورا",
            bText: 'تسطح المظهر الجانبي للوجه وممنوع خاصة من تكبر nasolabial angle وكبر الأنف ورجوع الفك السفلي <mark class="hl-explain">الشفة تفقد دعمها ويبين الأنف أكبر</mark>'
          }
        }
      }
    ]
  },
  {
    pageNumber: 3,
    titleAr: "تناسق قوس الأسنان والعلاقات ثلاثية الأبعاد وخيارات علاج المشاكل الهيكلية",
    titleEn: "Arch Symmetry, 3D Relationships & Skeletal Treatment Options",
    subtitle: "الصفحة 3 من 9 · Lecture 11 · أ.د. محمد ناهض الربيعي",
    topics: [
      {
        id: "p3-t1",
        indexLabel: "الموضوع 1 صفحة 3",
        titleEn: "Alignment, Symmetry & 3D Skeletal vs Dental Relationships",
        titleAr: "تحليل المسافة وتناسق قوسي الأسنان والعلاقات بالأبعاد الثلاثة",
        simId: "p3-t1-studio",
        simMode: "shell",
        simTitle: "استوديو تشريحي تفاعلي 4 طبقات · محرك السيناريوهات",
        segments: [
          {
            enHtml:
              '<h4>Alignment and symmetry in each arch</h4><p><mark class="hl-func" data-pair="1">The amount of crowding or spacing in each arch needs to be assessed, as well as the inclination of the upper and lower incisors and any tooth size discrepancies identified.</mark> <mark class="hl-cause" data-pair="2">This will play a major role in assessing the amount of space required to treat the case.</mark> <mark class="hl-def" data-pair="3">The process of determining the amount of space required is called ‘space analysis’.</mark> <mark class="hl-func" data-pair="4">The shape and symmetry within each arch is also noted.</mark></p>',
            iqHtml:
              '<h4>الانتظام والتناسق بكل قوس أسنان</h4><p><mark class="hl-func" data-pair="1">لازم نقيم شكد اكو ازدحام أو فراغات بكل قوس من أقواس الأسنان وهم ميلان القواطع العلوية والسفلية ونحدد أي تفاوت بأحجام الأسنان</mark>. <mark class="hl-explain"><strong>شرح Tooth size discrepancies من الصفر</strong><br>بالوضع الطبيعي لازم مجموع عرض الأسنان العلوية يتناسب هندسياً ويا مجموع عرض الأسنان السفلية حتى ينقفل الفكين بدون فراغات أو تزاحم. مرات يطلع واحد من القواطع الجانبية العلوية رفيع وصغير. هاي الحالة اسمها tooth size discrepancy يعني اختلاف بالحجم بين الأسنان يمنع تطابقها المضبوط إلا إذا حسبناه بالخطة.<br><strong>مثال بالعيادة</strong><br>نرتب الأسنان الأمامية السفلية عدل بس القاطع الجانبي العلوي صغير فنترك فراغ بسيط حوله حتى نعوض عرضه بحشوة تجميلية.</mark> <mark class="hl-cause" data-pair="2">وهذا اله دور رئيسي بتقدير شكد نحتاج مسافة حتى نعالج الحالة</mark>. <mark class="hl-def" data-pair="3">عملية تحديد كمية المسافة المطلوبة اسمها تحليل المسافة space analysis</mark>. <mark class="hl-explain"><strong>ليش نحتاج Space analysis قبل ما نبدأ</strong><br>هو حساب دقيق بالمليمتر يجمع مساحة الازدحام المطلوبة وتصحيح ميلان القواطع وتفاوت الحجم حتى يقرر الطبيب هل الفراغ الموجود بالعظم يكفي لصفط الأسنان لو نحتاج توسيع أو برد بسيط أو قلع أسنان.</mark> <mark class="hl-func" data-pair="4">وهم نسجل شكل وتناسق كل قوس من أقواس الأسنان بين الجانبين</mark>.</p>'
          },
          {
            enHtml:
              '<h4>Skeletal and dental relationships in all three dimensions (transverse, anteroposterior, vertical):</h4><p><mark class="hl-func" data-pair="1">The aim is to describe the occlusion, distinguishing between the dental and skeletal factors contributing to the malocclusion in each plane.</mark> <mark class="hl-diff" data-pair="2">Generally, it is easier to correct malocclusions that are due to dental problems alone—if there are underlying skeletal problems, these are often more difficult to treat.</mark></p>',
            iqHtml:
              '<h4>العلاقات الهيكلية وعلاقات الأسنان بالأبعاد الثلاثة العرضي والأمامي الخلفي والعمودي</h4><p><mark class="hl-func" data-pair="1">الهدف هو نوصف الإطباق ونميز بين العوامل اللي بالأسنان والعوامل الهيكلية بالعظم اللي تساهم بسوء الإطباق بكل مستوى</mark>. <mark class="hl-explain"><strong>الفرق بين Dental factor و Skeletal factor</strong><br>كلمة dental معناها المشكلة بس بزاوية ومكان الأسنان نفسها وعظم الفكين طبيعي. أما skeletal فمعناها المشكلة موجودة بحجم أو مكان عظم الفك العلوي أو السفلي نفسه مثل فك صغير أو مايل.<br><strong>مثال بالعيادة</strong><br>إذا الفك السفلي حجمه طبيعي بس القواطع مايلة لورا فهذا سبب بالأسنان. أما إذا عظم الفك السفلي نفسه جبير ومتقدم لكدام فهذا عامل هيكلي عظمي.</mark> <mark class="hl-diff" data-pair="2">بشكل عام أسهل نصحيح سوء الإطباق اللي سببه مشاكل بالأسنان وحدها وإذا اكو مشاكل هيكلية جوة بالعظم فغالباً تكون أصعب بالعلاج</mark>.</p>'
          }
        ],
        review: {
          simpleWay:
            'نحسب المسافة المطلوبة بـ <mark class="hl-def">space analysis</mark> بعد ما نفحص الازدحام وميلان القواطع وحجم الأسنان بعدين نفرق بالأبعاد الثلاثة بين مشاكل الأسنان الأسهل والمشاكل <mark class="hl-diff">الهيكلية العظمية الأصعب</mark>',
          focusPoints: [
            '<mark class="hl-def">Space analysis</mark> هي عملية تحديد كمية المسافة المطلوبة لعلاج الحالة',
            'تقييم قوس الأسنان يشمل الازدحام والفراغات وميلان القواطع وتفاوت حجم الأسنان وشكل القوس وتناسقه',
            '<mark class="hl-diff">سوء الإطباق اللي سببه الأسنان وحدها أسهل بالتصحيح</mark> من اللي وياه خلل هيكلي بالعظم'
          ],
          terms: [
            {
              en: "Space analysis",
              iq: 'حساب كمية المسافة المطلوبة بكل قوس من أقواس الأسنان لتعديل الازدحام وميلان القواطع وتفاوت الحجوم <mark class="hl-explain">هو اللي يقرر هل المساحة تكفي لو نحتاج قلع</mark>'
            },
            {
              en: "Tooth size discrepancy",
              iq: 'عدم تناسق عرض الأسنان العلوية ويا السفلية <mark class="hl-explain">يمنع تطابق القواطع والأنياب بدقة بدون تعويض العرض الناقص</mark>'
            }
          ],
          compare: null
        }
      },
      {
        id: "p3-t2",
        indexLabel: "الموضوع 2 صفحة 3",
        titleEn: "Three Options for Underlying Skeletal Problems",
        titleAr: "الخيارات الثلاثة لعلاج المشاكل الهيكلية التمويه وتعديل النمو والجراحة",
        simId: "p3-t2-studio",
        simMode: "shell",
        simTitle: "استوديو تشريحي تفاعلي 4 طبقات · محرك السيناريوهات",
        segments: [
          {
            enHtml:
              '<h4>Skeletal problems and treatment planning:</h4><p><mark class="hl-class" data-pair="1">There are three options for treating malocclusions with underlying skeletal problems:</mark></p><p><mark class="hl-def" data-pair="2">Orthodontic camouflage: Treatment with orthodontic camouflage means that the skeletal discrepancy is accepted, but the labial teeth are moved into a Class I relationship.</mark> <mark class="hl-cause" data-pair="3">The smaller the skeletal contribution to the malocclusion, the more likely that orthodontic camouflage will be possible.</mark> <mark class="hl-exam" data-pair="4">It is easier to camouflage anteroposterior skeletal problems than vertical problems, which in turn are easier to camouflage than transverse problems.</mark></p>',
            iqHtml:
              '<h4>المشاكل الهيكلية وتخطيط العلاج</h4><p><mark class="hl-class" data-pair="1">اكو ثلاث خيارات لعلاج حالات سوء الإطباق اللي وياها مشاكل هيكلية جوة بالعظم</mark></p><p><mark class="hl-def" data-pair="2">التمويه التقويمي Orthodontic camouflage العلاج بالتمويه التقويمي معناه نقبل التفاوت الهيكلي بالعظم مثل ما هو بس نحرك الأسنان الأمامية الشفوية labial teeth لعلاقة صنف أول Class I</mark>. <mark class="hl-explain"><strong>شرح Labial teeth و Orthodontic camouflage</strong><br>كلمة labial معناها جهة الشفة فيكون المقصود بـ labial teeth الأسنان الأمامية المقابلة للشفة وهي القواطع والأنياب. معنى التمويه التقويمي إننا ما نكدر نغير مكان عظم الفك نفسه بدون جراحة فنقبل فرق العظم البسيط ونميل الأسنان الأمامية حتى تطبق عدل وتغطي التفاوت العظمي.<br><strong>مثال بالعيادة</strong><br>مريض بالغ عنده فك علوي متقدم شوية عن السفلي فنقلع ضواحك علوية ونسحب القواطع العلوية لورا حتى تطبق بعلاقة Class I ويا السفلية بينما عظم الفك يبقى بمكانه.</mark> <mark class="hl-cause" data-pair="3">كل ما كانت مساهمة العظم بسوء الإطباق أصغر تزيد احتمالية إن التمويه التقويمي يكون ممكن</mark>. <mark class="hl-exam" data-pair="4">الأسهل نسوي تمويه للمشاكل الهيكلية الأمامية الخلفية anteroposterior مقارنة بالمشاكل العمودية vertical والعمودية بدورها أسهل بالتمويه من المشاكل العرضية transverse</mark>. <mark class="hl-explain"><strong>بالمختصر شنو المقصود بالترتيب</strong><br>الأسهل كلش بالتمويه هو البعد الأمامي الخلفي لأن حركة الأسنان لكدام ولورا أوسع جوه العظم. وراه يجي البعد العمودي للعضة العميقة والمفتوحة. وأصعب شي للتمويه هو العرضي مثل ضيق سقف الفك الشديد.</mark></p>'
          },
          {
            enHtml:
              '<p><mark class="hl-def" data-pair="1">Growth modification: This type of treatment is also known as dentofacial orthopaedics, and is only possible in growing patients.</mark> <mark class="hl-func" data-pair="2">By use of certain orthodontic appliances, minor changes can be made to the skeletal pattern.</mark> <mark class="hl-exam" data-pair="3">Most growth modification is used to correct anteroposterior discrepancies as it is harder to make changes in the vertical dimension and even more difficult to alter transverse skeletal discrepancies.</mark></p><p><mark class="hl-def" data-pair="4">Orthodontic-surgical treatment: This involves surgical correction of the jaw discrepancy in combination with orthodontics, to position the dentition to produce optimum dental and facial aesthetics.</mark> <mark class="hl-cause" data-pair="5">This is undertaken on patients who are fully grown, and for patients with severe skeletal or very severe dento-alveolar problems, who are beyond the scope of orthodontics alone.</mark> <mark class="hl-cause" data-pair="6">It is also sometimes indicated if the patient is too old for growth modification, and orthodontic camouflage would produce a compromised facial result.</mark></p>',
            iqHtml:
              '<p><mark class="hl-def" data-pair="1">تعديل النمو Growth modification هذا النوع من العلاج ينعرف هم بتقويم عظام الوجه والفكين dentofacial orthopaedics وهو ممكن بس عند المرضى اللي بعدهم بمرحلة النمو</mark>. <mark class="hl-explain"><strong>تفكيك اسم Dentofacial orthopaedics</strong><br>كلمة dento معناها أسنان و facial معناها وجه و orthopaedics معناها تقويم العظام. يعني ما نحرك الأسنان بس بل نوجه اتجاه نمو عظام الفكين والوجه عند الطفل أو المراهق قبل ما تلتحم مراكز النمو مثل الغضروف المفصلي للفك السفلي ودرزات سقف الفك.<br><strong>الفرق عن التمويه التقويمي</strong><br>التمويه يحرك الأسنان ويقبل العظم. تعديل النمو يغير شكل ومكان العظم نفسه بس شرط المريض بعده ينمو.</mark> <mark class="hl-func" data-pair="2">وباستخدام أجهزة تقويمية معينة نكدر نسوي تغييرات بسيطة بالنمط الهيكلي للعظم</mark>. <mark class="hl-exam" data-pair="3">أغلب تعديل النمو نستعمله لتصحيح الفروقات الأمامية الخلفية anteroposterior لأن الأصعب نسوي تغييرات بالبعد العمودي vertical والأصعب بعد أكثر نغير الفروقات الهيكلية العرضية transverse</mark>.</p><p><mark class="hl-def" data-pair="4">العلاج التقويمي الجراحي Orthodontic surgical treatment هذا يشمل تصحيح جراحي لتفاوت الفك ويا تقويم الأسنان حتى نحط الأسنان بمكان ينطي أحسن جمال للأسنان وللوجه</mark>. <mark class="hl-explain"><strong>شرح Dento-alveolar</strong><br>كلمة dento معناها السن وكلمة alveolar معناها العظم السنخي اللي هو الجزء العظمي الإسفنجي من الفك العلوي والسفلي اللي يحيط مباشرة بجذور الأسنان ويمسكها. يعني الجراحة مطلوبة للمشاكل الشديدة بعظم الفك نفسه أو بالجزء العظمي الحامل للأسنان اللي تعجز عنها الأسلاك وحدها.</mark> <mark class="hl-cause" data-pair="5">هذا ينشغل على المرضى اللي اكتمل نموهم وللمرضى اللي عدهم مشاكل هيكلية شديدة أو مشاكل شديدة كلش بالأسنان وعظم الفك المحيط بالجذور واللي يتجاوزون قدرة التقويم وحده</mark>. <mark class="hl-cause" data-pair="6">وهم مرات ينطلب إذا المريض أكبر عمراً من تعديل النمو والتمويه التقويمي راح يطلع نتيجة ناقصة لجمال الوجه</mark>. <mark class="hl-explain"><strong>مثال بالعيادة</strong><br>شاب عمره 22 سنة عنده فك سفلي راجع بشدة. تعديل النمو ما يشتغل لاكتمال العظم وإذا سوينا تمويه بسحب العلوي يتسطح وجهه هواية فيكون الحل جراحة لتقديم الفك السفلي ويا تقويم.</mark></p>'
          }
        ],
        review: {
          simpleWay:
            'ثلاث حلول للمشكلة الهيكلية <mark class="hl-def">تمويه camouflage</mark> للفروقات البسيطة و<mark class="hl-def">تعديل نمو dentofacial orthopaedics</mark> بس للي بعدهم ينمون و<mark class="hl-def">جراحة ويا تقويم</mark> للبالغين ذوي المشاكل الشديدة <mark class="hl-exam">وترتيب السهولة بالتمويه والنمو AP بعدين عمودي بعدين عرضي</mark>',
          focusPoints: [
            '<mark class="hl-def">Orthodontic camouflage</mark> تقبل العظم مثل ما هو وتحرك الأسنان الأمامية الشفوية لـ Class I من تكون المشكلة الهيكلية خفيفة',
            '<mark class="hl-def">Growth modification</mark> ينعرف بـ <mark class="hl-exam">dentofacial orthopaedics</mark> وممكن بس بمرحلة النمو',
            'الترتيب من الأسهل للأصعب بكل من التمويه وتعديل النمو <mark class="hl-exam">anteroposterior أسهل من vertical بعدين transverse</mark>',
            '<mark class="hl-cause">Orthodontic-surgical</mark> لمكتملي النمو بالحالات الشديدة أو من التمويه يسيء لجمال الوجه'
          ],
          terms: [
            {
              en: "Orthodontic camouflage",
              iq: 'تحريك الأسنان الأمامية حتى نغطي فرق عظمي بسيط مقبول بدون جراحة <mark class="hl-explain">ممكن بس بالمشاكل الهيكلية الخفيفة</mark>'
            },
            {
              en: "Dentofacial orthopaedics",
              iq: 'تقويم عظام الوجه والفكين والمصطلح المرادف لتعديل النمو عند الأطفال والمراهقين <mark class="hl-explain">يوجه نمو العظم قبل ما يوقف النمو</mark>'
            }
          ],
          compare: {
            title: "مقارنة الخيارات الثلاثة للمشاكل الهيكلية",
            aLabel: "Camouflage مقابل Growth Modification",
            aText: 'التمويه يقبل العظم ويحرك الأسنان لـ Class I بينما تعديل النمو يغير نمط العظم عند الصغار النامين بس <mark class="hl-explain">الأول يرتب الأسنان على العظم والثاني يوجه العظم أثناء النمو</mark>',
            bLabel: "Orthodontic-Surgical",
            bText: 'جراحة تقويمية لمكتمل النمو بالحالات الهيكلية الشديدة أو من التمويه يضر جمال الوجه <mark class="hl-explain">يرجع عظم الفك لمكانه الطبيعي جراحياً ويا التقويم</mark>'
          }
        }
      }
    ]
  },
  {
    pageNumber: 4,
    titleAr: "المبادئ الأساسية صحة الفم وتخطيط قوس الأسنان السفلي والعلوي",
    titleEn: "Basic Principles: Oral Health, Lower Arch & Upper Arch Planning",
    subtitle: "الصفحة 4 من 9 · Lecture 11 · أ.د. محمد ناهض الربيعي",
    topics: [
      {
        id: "p4-t1",
        indexLabel: "الموضوع 1 صفحة 4",
        titleEn: "Oral Health & Lower Arch Treatment Planning",
        titleAr: "صحة الفم وتأسيس خطة العلاج حول قوس الأسنان السفلي واستثناءاته",
        simId: "p4-t1-studio",
        simMode: "shell",
        simTitle: "استوديو تشريحي تفاعلي 4 طبقات · محرك السيناريوهات",
        segments: [
          {
            enHtml:
              '<h4>Basic principles in orthodontic treatment planning</h4><p><mark class="hl-exam" data-pair="1">Oral health: The first part of any orthodontic treatment plan is to establish and maintain good oral health.</mark> <mark class="hl-func" data-pair="2">It is essential that a good standard of oral health exists before the provision of any advanced dental treatment.</mark> <mark class="hl-diff" data-pair="3">While definitive restorations, such as crowns and bridges, may be placed after alignment of the teeth, all active disease must be fully treated before beginning any orthodontic treatment.</mark></p><p><mark class="hl-warn" data-pair="4">The risk of undertaking complex orthodontic treatment in an individual who has poor oral hygiene is that there is a greater risk of inducing either enamel decalcifications or caries around the fixed appliance brackets.</mark></p>',
            iqHtml:
              '<h4>المبادئ الأساسية بتخطيط علاج تقويم الأسنان</h4><p><mark class="hl-exam" data-pair="1">صحة الفم أول جزء بأي خطة علاج تقويمي هو تأسيس والحفاظ على صحة فم زينة</mark>. <mark class="hl-func" data-pair="2">ضروري كلش يتوفر مستوى زين من صحة الفم قبل ما نقدم أي رعاية متقدمة للأسنان</mark>. <mark class="hl-diff" data-pair="3">بينما نكدر نخلي الترميمات النهائية مثل التيجان crowns والجسور bridges بعد صفط الأسنان بس كل الأمراض النشطة لازم تتعالج بالكامل قبل ما نبدأ أي علاج تقويمي</mark>. <mark class="hl-explain"><strong>الفرق بين Definitive restorations والأمراض النشطة</strong><br>التيجان crowns وهي التغليف الصناعي الكامل لتاج السن المتضرر والجسور bridges اللي تعوض سن مفقود تتأجل إلى ورا ما يخلص التقويم حتى تنفصل على القياس النهائي المضبوط للأسنان المصفوطة. أما التسوس النشط والتهابات اللثة فنعالجهم فوراً قبل ما نركب حاصرات التقويم.</mark></p><p><mark class="hl-warn" data-pair="4">خطر نسوي علاج تقويمي معقد عند شخص نظافة فمه ضعيفة هو إن اكو خطر أكبر يصير بقع ذوبان الكالسيوم من المينا enamel decalcifications أو تسوس حول حاصرات الجهاز الثابت brackets</mark>. <mark class="hl-explain"><strong>شرح Enamel decalcifications من الصفر</strong><br>طبقة المينا enamel هي القشرة الزجاجية الصلبة الخارجية اللي تغطي تاج السن. كلمة decalcification تتفكك إلى de يعني إزالة و calcification يعني الكالسيوم. من يتجمع البلاك والأحماض حول الحاصرة المثبتة على السن يذوب الكالسيوم من سطح المينا فيترك بقع بيضة طباشيرية تبقى ثابتة وبعدين تتحول لنخر وتسوس واضح.</mark></p>'
          },
          {
            enHtml:
              '<p><mark class="hl-exam" data-pair="1">Lower arch: Traditionally, treatment planning has been based around the lower labial segment.</mark> <mark class="hl-func" data-pair="2">Once the position of the lower labial segment is determined, the rest of the occlusion can be planned around this.</mark> <mark class="hl-cause" data-pair="3">In most cases it is advisable to maintain the current position of the lower labial segment. This is because it is positioned in an area of relative stability between the tongue lingually, and the lips and cheeks labially and buccally.</mark> <mark class="hl-warn" data-pair="4">Any excessive movement of the lower labial segment would increase the risk of relapse.</mark></p>',
            iqHtml:
              '<p><mark class="hl-exam" data-pair="1">قوس الأسنان السفلي تقليدياً تخطيط العلاج ينبني حول الجزء الأمامي الشفوي السفلي lower labial segment</mark>. <mark class="hl-func" data-pair="2">بمجرد ما نحدد مكان الجزء الأمامي الشفوي السفلي نكدر نخطط بقية الإطباق حوله</mark>. <mark class="hl-cause" data-pair="3">بأغلب الحالات ننصح نحافظ على المكان الحالي للجزء الأمامي الشفوي السفلي وهذا لأنه كاعد بمنطقة استقرار نسبي محصورة بين اللسان من جهة اللسان lingually والشفاه والخدود من جهة الشفة labially ومن جهة الخد buccally</mark>. <mark class="hl-explain"><strong>شرح الاتجاهات التشريحية الثلاثة من الصفر</strong><br><strong>1 الاسم Lingually</strong><br>جاي من lingua يعني لسان ويشير للجهة الداخلية للأسنان المقابلة للسان جوه الحلك.<br><strong>2 الاسم Labially</strong><br>جاي من labium يعني شفة ويشير للجهة الأمامية الخارجية للقواطع والأنياب المقابلة للشفة السفلى والعليا.<br><strong>3 الاسم Buccally</strong><br>جاي من bucca يعني خد ويشير للجهة الخارجية للأضراس الخلفية الملامسة لجدار الخد.<br><strong>توضيح المكان تشريحياً</strong><br>القواطع السفلية الأربعة واكفة بالنص مثل حايط محصور بين قوة دفع اللسان من جوه وقوة ضغط عضلة الشفة من برة وعضلات الخد على الجوانب فهذا الممر المتوازن اسمه منطقة الاستقرار النسبي.</mark> <mark class="hl-warn" data-pair="4">أي تحريك زايد للجزء الأمامي الشفوي السفلي راح يزيد خطر الانتكاس</mark>.</p>'
          },
          {
            enHtml:
              '<p><mark class="hl-class" data-pair="1">However, exceptions do exist when the lower labial segment can be either proclined or retroclined. Here are some examples of where it may be appropriate to procline the lower incisors:</mark></p><ol><li><mark class="hl-exam" data-pair="2">Mild lower anterior crowding cases.</mark></li><li><mark class="hl-exam" data-pair="3">Deep bite cases, particularly Class II div 2.</mark></li><li><mark class="hl-exam" data-pair="4">Patients who had a digit-sucking habit (where the lower incisors have been held back from their natural position by the habit).</mark></li><li><mark class="hl-exam" data-pair="5">To prevent unfavorable profile changes in reduction of large overjet when surgery is not indicated or declined.</mark></li></ol><p><mark class="hl-class" data-pair="6">The lower incisors can also be retroclined to camouflage a Class III malocclusion, or in the treatment of bimaxillary dental proclination.</mark> <mark class="hl-warn" data-pair="7">If the anteroposterior position and inclination of lower incisors are moved excessively this may compromise stability. The patient must be aware of this and implications for retention discussed.</mark></p>',
            iqHtml:
              '<p><mark class="hl-class" data-pair="1">بس اكو استثناءات نكدر بيها نميل الجزء الأمامي الشفوي السفلي لكدام proclined أو لورا retroclined. وهاي بعض الأمثلة اللي يكون بيها مناسب نميل القواطع السفلية لكدام</mark>.</p><ol><li><mark class="hl-exam" data-pair="2">حالات الازدحام الأمامي السفلي الخفيف</mark>. <mark class="hl-explain"><strong>ليش تفيد هنا</strong><br>تقديم بسيط للقواطع السفلية يوسع محيط قوس الأسنان شوية ويوفر المليمترات القليلة المطلوبة بدون ما نحتاج نقلع أي سن.</mark></li><li><mark class="hl-exam" data-pair="3">حالات العضة العميقة deep bite وخصوصاً الصنف الثاني قسم 2 Class II div 2</mark>. <mark class="hl-explain"><strong>شنو يعني Class II div 2 و Deep bite</strong><br>كلمة deep bite معناها القواطع العلوية تنزل عمودياً وتغطي القواطع السفلية زايد عن الطبيعي. وبالصنف الثاني قسم 2 القواطع العلوية والسفلية تكون مايلة لجوه لورا فتصحيح القواطع السفلية بإمالتها لكدام يفك القفل العميق.</mark></li><li><mark class="hl-exam" data-pair="4">المرضى اللي كانت عدهم عادة مص الإصبع digit sucking habit حيث القواطع السفلية تكون انحبست لورا عن مكانها الطبيعي بسبب العادة</mark>. <mark class="hl-explain"><strong>شلون تصير الميكانيكية</strong><br>أثناء مص الإبهام يضغط الإصبع على القواطع العلوية لكدام وبنفس الوكت يضغط على القواطع السفلية لورا فيحبسها ورا مكانها المتوازن. من يترك المريض العادة ترجع القواطع السفلية لكدام لمكانها الصحيح.</mark></li><li><mark class="hl-exam" data-pair="5">حتى نمنع تغيرات الشكل الجانبي المو زينة للوجه من نقلل بروز أفقي جبير overjet من تكون الجراحة غير مطلوبة أو مرفوضة</mark>. <mark class="hl-explain"><strong>مثال بالعيادة</strong><br>بدل ما نسحب القواطع العلوية كلها لورا ونسطح الشفة نقدم القواطع السفلية شوية لكدام حتى نقلل المسافة الأفقية بأمان وتوازن.</mark></li></ol><p><mark class="hl-class" data-pair="6">وهم نكدر نميل القواطع السفلية لورا retroclined حتى نموه سوء إطباق الصنف الثالث Class III أو بعلاج بروز الأسنان الأمامية بالفكين سوية bimaxillary dental proclination</mark>. <mark class="hl-explain"><strong>تفكيك اسم Bimaxillary dental proclination</strong><br>كلمة bi معناها اثنين و maxillary معناها الفكين العلوي والسفلي سوية و proclination يعني ميلان لكدام. إذن هي حالة بروز وميلان الأسنان الأمامية بالفكين العلوي والسفلي باتجاه الشفاه فنرجع المجموعتين لورا.</mark> <mark class="hl-warn" data-pair="7">إذا حركنا المكان الأمامي الخلفي وميلان القواطع السفلية هواية فهذا ممكن يضر بالاستقرار ولازم المريض يكون يدري بهذا الشي ونناقش وياه تبعات التثبيت</mark>.</p>'
          }
        ],
        review: {
          simpleWay:
            'نبدأ بعلاج <mark class="hl-exam">كل الأمراض النشطة قبل التقويم</mark> ونأجل التيجان والجسور لورا الصفط بعدين نثبت خطتنا حول <mark class="hl-exam">lower labial segment</mark> الكاعدة بمنطقة التوازن بين اللسان والشفاه والخدود وما نحركها إلا بالاستثناءات المحددة',
          focusPoints: [
            'كل الأمراض النشطة تتعالج قبل التقويم أما <mark class="hl-diff">crowns and bridges</mark> فتنحط بعد صفط الأسنان',
            'ضعف نظافة الفم ويا الجهاز الثابت يسوي <mark class="hl-warn">enamel decalcifications و caries</mark> حول الحاصرات',
            'تخطيط التقويم ينبني تقليدياً حول <mark class="hl-exam">lower labial segment</mark> بين اللسان lingually والشفاه والخدود labially و buccally',
            'حالات <mark class="hl-exam">proclination للسفلي</mark> ازدحام خفيف و deep bite خاصة Class II div 2 ومص الإصبع وتقليل overjet كبير بدون جراحة',
            'حالات <mark class="hl-class">retroclination للسفلي</mark> تمويه Class III وعلاج bimaxillary dental proclination'
          ],
          terms: [
            {
              en: "Enamel decalcifications",
              iq: 'ذوبان الكالسيوم من قشرة المينا الخارجية على شكل بقع بيضة طباشيرية حول حاصرات التقويم <mark class="hl-explain">بسبب تجمع البلاك والأحماض وهي أول مراحل التسوس الدائم</mark>'
            },
            {
              en: "Bimaxillary dental proclination",
              iq: 'ميلان الأسنان الأمامية العلوية والسفلية سوية لكدام باتجاه الشفاه <mark class="hl-explain">يتعالج بإرجاع القواطع السفلية والعلوية لورا</mark>'
            }
          ],
          compare: {
            title: "شوكت نميل القواطع السفلية لكدام مقابل لورا",
            aLabel: "Procline لكدام 4 حالات",
            aText: 'ازدحام أمامي خفيف وعضة عميقة Class II div 2 وعادة مص الإصبع وتقليل overjet كبير بدون جراحة <mark class="hl-explain">فك ازدحام أو رجوع السن لمكانه الطبيعي</mark>',
            bLabel: "Retrocline لورا حالتين",
            bText: 'تمويه سوء إطباق Class III وعلاج بروز الأسنان الأمامية بالفكين سوية bimaxillary proclination <mark class="hl-explain">سحب لجوه ويا ضرورة مناقشة التثبيت المستمر</mark>'
          }
        }
      },
      {
        id: "p4-t2",
        indexLabel: "الموضوع 2 صفحة 4",
        titleEn: "Upper Arch Positioning & Canine-Guided Planning",
        titleAr: "تخطيط قوس الأسنان العلوي وأهمية علاقة الأنياب من الصنف الأول",
        simId: "p4-t2-studio",
        simMode: "shell",
        simTitle: "استوديو تشريحي تفاعلي 4 طبقات · محرك السيناريوهات",
        segments: [
          {
            enHtml:
              '<h4>Upper arch:</h4><p><mark class="hl-func" data-pair="1">The upper arch should be positioned within the face to provide the best facial and dental aesthetic result, within the confines of the existing skeletal and soft tissue environment.</mark> <mark class="hl-exam" data-pair="2">The secret to achieving a Class I incisor relationship is to get the canines into a Class I relationship.</mark> <mark class="hl-func" data-pair="3">It is helpful to anticipate the position of the lower canine once the lower labial segment has been aligned and positioned appropriately.</mark> <mark class="hl-func" data-pair="4">It is then possible to mentally reposition the maxillary canine so that it is in a Class I relationship with the lower canine.</mark> <mark class="hl-cause" data-pair="5">This gives the clinician an idea of how much space will be required and how far the upper canine will need to be moved. This will also give an indication of the type of movement and therefore type of appliance required, as well as providing information about anchorage requirements.</mark></p>',
            iqHtml:
              '<h4>قوس الأسنان العلوي</h4><p><mark class="hl-func" data-pair="1">لازم قوس الأسنان العلوي يقعد جوه الوجه حتى ينطي أحسن نتيجة جمالية للوجه وللأسنان ضمن حدود البيئة الهيكلية والأنسجة الرخوة الموجودة</mark>. <mark class="hl-exam" data-pair="2">السر حتى نوصل لعلاقة قواطع من الصنف الأول Class I هو ندخل الأنياب بعلاقة الصنف الأول Class I</mark>. <mark class="hl-explain"><strong>توضيح Class I canine relationship من الصفر</strong><br>علاقة الصنف الأول للأنياب معناها الراس المدبب للناب العلوي يقعد مباشرة بالفراغ المثلثي الصاير ورا الناب السفلي يعني بين الناب السفلي والضاحك الأول السفلي. لأن طول الناب ومحيط القوس مضبوطين إذا قعد الناب العلوي بهذا الانخفاض بدقة فالقواطع الأربعة اللي كدامه تنقفل تلقائياً بعلاقة Class I طبيعية.</mark> <mark class="hl-func" data-pair="3">من المفيد نتوقع مكان الناب السفلي بمجرد ما نرتب الجزء الأمامي الشفوي السفلي ونخليه بمكانه الصحيح</mark>. <mark class="hl-func" data-pair="4">وعندها نكدر نعيد تموضع الناب العلوي maxillary canine ذهنياً بحيث يصير بعلاقة Class I ويا الناب السفلي</mark>. <mark class="hl-explain"><strong>ليش سميناه Maxillary canine</strong><br>عظم الفك العلوي الثابت بالوجه اسمه maxilla ولذلك أي سن يطلع بيه ينسب اله باسم maxillary.</mark> <mark class="hl-cause" data-pair="5">هذا ينطي للطبيب فكرة عن شكد نحتاج مسافة وشكد لازم يتحرك الناب العلوي. وهم ينطي مؤشر عن نوع الحركة وبالتالي نوع الجهاز المطلوب إضافة إلى توفير معلومات عن متطلبات الدعم الميكانيكي anchorage</mark>. <mark class="hl-explain"><strong>شنو يحدد هذا الحساب الذهني عملياً</strong><br>إذا الناب العلوي محتاج بس إمالة تاج بسيطة يرجع مليمترات قليلة فيكفي جهاز متحرك. أما إذا محتاج يرجع مسافة طويلة بكامل تاجه وجذره جوه العظم فهذا يتطلب جهاز ثابت ودعم ميكانيكي قوي للضروس الخلفية.</mark></p>'
          }
        ],
        review: {
          simpleWay:
            'السر لإطباق قواطع <mark class="hl-exam">Class I</mark> هو نخلي الأنياب بعلاقة <mark class="hl-exam">Class I</mark> ومن نتخيل مكان الناب العلوي ويا السفلي نحدد المسافة المطلوبة ومسافة الحركة ونوع الحركة والجهاز ومتطلبات الـ <mark class="hl-cause">anchorage</mark>',
          focusPoints: [
            '<mark class="hl-exam">السر حتى نحقق Class I incisor relationship</mark> هو نخلي الأنياب بعلاقة Class I',
            'نتوقع مكان الناب السفلي بعد صفط القواطع السفلية بعدين نتخيل رجوع الناب العلوي لعلاقة Class I',
            'إعادة تموضع الناب العلوي ذهنياً تحدد <mark class="hl-cause">المسافة المطلوبة ومسافة حركة الناب ونوع الحركة والجهاز ومتطلبات الـ anchorage</mark>'
          ],
          terms: [
            {
              en: "Class I canine relationship",
              iq: 'كعود قمة الناب العلوي بالفراغ المثلثي الصاير ورا الناب السفلي وبين الناب السفلي والضاحك الأول <mark class="hl-explain">وهي المفتاح الهندسي حتى نحصل قواطع من الصنف الأول</mark>'
            }
          ],
          compare: null
        }
      }
    ]
  },
  {
    pageNumber: 5,
    titleAr: "الجزء الخلفي والـ Anchorage وميكانيكية العلاج والتثبيت وعوامل اختيار الخطة",
    titleEn: "Buccal Segment, Anchorage, Mechanics, Retention & Plan Factors (1-2)",
    subtitle: "الصفحة 5 من 9 · Lecture 11 · أ.د. محمد ناهض الربيعي",
    topics: [
      {
        id: "p5-t1",
        indexLabel: "الموضوع 1 صفحة 5",
        titleEn: "Buccal Segment, Anchorage, Treatment Mechanics & Retention",
        titleAr: "الجزء الخلفي والدعم الميكانيكي وأسس اختيار الميكانيكية والتثبيت",
        simId: "p5-t1-studio",
        simMode: "shell",
        simTitle: "استوديو تشريحي تفاعلي 4 طبقات · محرك السيناريوهات",
        segments: [
          {
            enHtml:
              '<h4>Buccal segment & Anchorage:</h4><p><mark class="hl-diff" data-pair="1">Buccal segment: Although the aim is usually to obtain a Class I canine relationship, it is not necessary to always have a Class I molar relationship.</mark> <mark class="hl-exam" data-pair="2">If teeth are extracted in the upper arch, but not in the lower, the molars will be in a Class II relationship. If teeth are extracted in the lower arch but not in the upper, the molars will be in a Class III relationship.</mark></p><p><mark class="hl-def" data-pair="3">Anchorage: Anchorage planning is about resisting unwanted tooth movement.</mark> <mark class="hl-cause" data-pair="4">Whenever teeth are moved, there is always an equal and opposite reaction.</mark> <mark class="hl-warn" data-pair="5">This means that when teeth are moved there is often a side effect of unwanted tooth movement of other teeth in the arch.</mark> <mark class="hl-func" data-pair="6">When planning a case, it is therefore important to decide how to limit the movement of teeth that do not need to move.</mark></p>',
            iqHtml:
              '<h4>الجزء الخلفي والدعم الميكانيكي</h4><p><mark class="hl-diff" data-pair="1">الجزء الخلفي buccal segment رغم إن الهدف عادة هو نحصل على علاقة أنياب من الصنف الأول Class I بس مو ضروري تكون الأرحاء الضروس دائماً بعلاقة الصنف الأول Class I</mark>. <mark class="hl-explain"><strong>شنو يعني Buccal segment من الصفر</strong><br>مصطلح buccal segment يشمل الأسنان الخلفية الموجودة يم الخد وهي الضواحك والأضراس الخلفية اللي تطحن الأكل مقابل الجزء الشفوي الأمامي. الناب لازم يخلص Class I بس الضرس الأول مسموح يخلص بعلاقة Class II أو Class III إذا قلعنا من فك واحد بس.</mark> <mark class="hl-exam" data-pair="2">إذا انقلعت أسنان بقوس الأسنان العلوي وما انقلعت بالسفلي فالأرحاء راح تكون بعلاقة الصنف الثاني Class II. وإذا انقلعت أسنان بقوس الأسنان السفلي وما انقلعت بالعلوي فالأرحاء راح تكون بعلاقة الصنف الثالث Class III</mark>. <mark class="hl-explain"><strong>التفسير التشريحي</strong><br>من تقلع ضاحك علوي بس يتقدم الضرس العلوي الأول أو يثبت ورا قوس أقصر بالنسبة للضرس السفلي الكامل فتتقدم حافته نسبة للسفلي وهي علاقة Class II. والعكس تماماً إذا قلعنا من السفلي بس.</mark></p><p><mark class="hl-def" data-pair="3">الدعم الميكانيكي Anchorage التخطيط للـ anchorage يدور حول مقاومة حركة الأسنان اللي ما نريدها تتحرك</mark>. <mark class="hl-cause" data-pair="4">كل ما نحرك أسنان اكو دائماً ردة فعل مساوية بالمقدار ومعاكسة بالاتجاه</mark>. <mark class="hl-warn" data-pair="5">وهذا معناه من تتحرك الأسنان غالباً يصير أثر جانبي بحركة مو مرغوبة لأسنان ثانية جوه قوس الأسنان</mark>. <mark class="hl-func" data-pair="6">لذلك من نخطط أي حالة مهم نقرر شلون نحد من حركة الأسنان اللي ما تحتاج تتحرك</mark>. <mark class="hl-explain"><strong>مثال بالعيادة</strong><br>من نستخدم سيم أو مطاط حتى نسحب الناب العلوي لورا باتجاه مكان ضاحك مقلوع القوة تسحب الضرس الخلفي الأول لكدام بنفس اللحظة كرد فعل عكسي. حتى نحمي مكان القلع ونمنع الضرس يتقدم نثبت الضرس الخلفي بربطه بأضراس ثانية أو قوس حنكي أو دعامة عظمية صغيرة.</mark></p>'
          },
          {
            enHtml:
              '<h4>Treatment mechanics & Retention:</h4><p><mark class="hl-func" data-pair="1">Treatment mechanics: Once the aims of treatment are clear, in many cases the final result could be achieved using different types of appliances and treatment mechanics.</mark> <mark class="hl-cause" data-pair="2">When there is a lack of high-quality evidence to support the choice of a particular type of appliance, the choice of treatment mechanics is often determined by the clinician’s expertise and experience with different techniques.</mark> <mark class="hl-exam" data-pair="3">The clinician should utilize mechanics that:</mark></p><ol><li><mark class="hl-func" data-pair="4">Produce the desired result in the most efficient and predictable way.</mark></li><li><mark class="hl-func" data-pair="5">Avoiding any risks or undesirable side effects.</mark></li><li><mark class="hl-func" data-pair="6">Minimizing the compliance required from the patient.</mark></li></ol><p><mark class="hl-exam" data-pair="7">Retention: At the end of orthodontic treatment almost every case needs to be retained to prevent relapse back towards the original malocclusion. It is vital that retention must be considered, planned for, and discussed at the beginning of treatment.</mark> <mark class="hl-warn" data-pair="8">Wearing retainers requires commitment from the patient and they should be made aware of the need for these retainers before treatment begins. Patients who are unwilling or unable to commit to safe long-term wearing of retainers may not be suitable for treatment.</mark></p>',
            iqHtml:
              '<h4>ميكانيكية العلاج والتثبيت</h4><p><mark class="hl-func" data-pair="1">ميكانيكية العلاج بمجرد ما تصير أهداف العلاج واضحة بكثير من الحالات نكدر نوصل للنتيجة النهائية باستخدام أنواع مختلفة من الأجهزة وميكانيكيات العلاج</mark>. <mark class="hl-cause" data-pair="2">ومن يغيب دليل علمي عالي الجودة يدعم اختيار نوع محدد من الأجهزة غالباً يتحدد اختيار ميكانيكية العلاج بخبرة الطبيب وممارسته للتقنيات المختلفة</mark>. <mark class="hl-exam" data-pair="3">لازم الطبيب يستخدم ميكانيكية تحقق</mark></p><ol><li><mark class="hl-func" data-pair="4">تطلع النتيجة المطلوبة بأكثر طريقة فعالة ومضمونة التوقع</mark>.</li><li><mark class="hl-func" data-pair="5">تجنب أي مخاطر أو آثار جانبية مو مرغوب بيها</mark>.</li><li><mark class="hl-func" data-pair="6">تقليل مقدار التعاون والالتزام المطلوب من المريض</mark>. <mark class="hl-explain"><strong>تفسير Compliance عملياً</strong><br>ميكانيكية ما تعتمد على تذكر المريض يحط مطاط أو أجهزة خارجية متحركة تنطي نتيجة مضمونة أكثر لأن نسيان المريض يأخر أو يعطل خط السحب.</mark></li></ol><p><mark class="hl-exam" data-pair="7">التثبيت Retention بنهاية علاج تقويم الأسنان كل حالة تقريباً تحتاج تثبيت حتى نمنع الانتكاس والرجعة نحو سوء الإطباق الأصلي ومن الضروري جداً ينحسب حساب التثبيت ونخططله ونناقشه ببداية العلاج</mark>. <mark class="hl-explain"><strong>شرح الأنسجة وراء Retention</strong><br>بعد ما نشيل الجهاز تبقى الألياف المطاطية باللثة حول عنق السن مشدودة لفترة وعظم الفك يحتاج وكت حتى يتصلب بالكامل حول الجذور. المثبت يمسك الأسنان طوال هاي الفترة وبعدها.</mark> <mark class="hl-warn" data-pair="8">لبس المثبتات يحتاج التزام من المريض ولازم نبلغه بالحاجة لهاي المثبتات قبل ما يبدأ العلاج. والمرضى اللي ما عدهم استعداد أو قدرة يلتزمون بلبس المثبتات بأمان على المدى الطويل ممكن ما يكونون مناسبين للعلاج</mark>.</p>'
          }
        ],
        review: {
          simpleWay:
            'الضروس مو شرط تخلص Class I فممكن <mark class="hl-exam">تخلص Class II بقلع علوي بس أو Class III بقلع سفلي بس</mark>. والـ <mark class="hl-def">anchorage</mark> يقاوم رد الفعل العكسي. والميكانيكية تقلل الاعتماد على تعاون المريض والـ <mark class="hl-exam">retention</mark> يتناقش من البداية',
          focusPoints: [
            '<mark class="hl-exam">قلع علوي بس</mark> ينطي Class II molar و<mark class="hl-exam">قلع سفلي بس</mark> ينطي Class III molar ويا بقاء الأنياب Class I',
            '<mark class="hl-def">Anchorage</mark> هو مقاومة حركة الأسنان اللي ما نريدها الناتجة عن رد الفعل المساوي والمعاكس',
            'ميكانيكية العلاج المثالية <mark class="hl-func">فعالة ومضمونة وتتجنب المخاطر وتقلل الحاجة لتعاون المريض</mark>',
            '<mark class="hl-exam">Retention</mark> يتناقش من البداية واللي ما يلتزم بيه طويل الأمد بأمان ممكن ما يكون مناسب للعلاج'
          ],
          terms: [
            {
              en: "Anchorage",
              iq: 'مقاومة حركة الأسنان المو مرغوبة الناتجة عن رد الفعل المساوي والمعاكس <mark class="hl-explain">حماية الأسنان الخلفية من الزحف لكدام أثناء سحب الأمامية</mark>'
            },
            {
              en: "Retention",
              iq: 'استخدام مثبتات بعد ما يخلص العلاج حتى نمنع الانتكاس <mark class="hl-explain">شرط أساسي نتفق عليه قبل ما نبدأ العلاج</mark>'
            }
          ],
          compare: {
            title: "نتيجة علاقة الأرحاء من نقلع من فك واحد بس",
            aLabel: "قلع بقوس الأسنان العلوي بس",
            aText: 'الأرحاء تصير بعلاقة Class II ويا بقاء الأنياب Class I <mark class="hl-explain">لأن المسافة بالعلوي بس</mark>',
            bLabel: "قلع بقوس الأسنان السفلي بس",
            bText: 'الأرحاء تصير بعلاقة Class III ويا بقاء الأنياب Class I <mark class="hl-explain">لأن المسافة بالسفلي بس</mark>'
          }
        }
      },
      {
        id: "p5-t2",
        indexLabel: "الموضوع 2 صفحة 5",
        titleEn: "Factors Affecting Choice of Treatment Plan (Factors 1 & 2)",
        titleAr: "العوامل المؤثرة باختيار الخطة نوع الحركة وتوقعات المريض",
        simId: "p5-t2-studio",
        simMode: "shell",
        simTitle: "استوديو تشريحي تفاعلي 4 طبقات · محرك السيناريوهات",
        segments: [
          {
            enHtml:
              '<h4>Factors affecting the choice of a specific treatment plan</h4><p><mark class="hl-def" data-pair="1">The final treatment plan is the result of a discussion between the patient and the orthodontist. It is designed keeping in mind the priorities given to the various problems in the problem list. The choice of a specific treatment plan is based upon:</mark></p><ol><li><mark class="hl-diff" data-pair="2">The type of tooth movements required: Simple tipping movements can be achieved using removable appliances. If multiple, complex tooth movements are desired, it is advisable to use one of the available fixed orthodontic appliances.</mark></li><li><mark class="hl-cause" data-pair="3">Patient’s expectations: Patients who have high expectations are expecting ideal finishes which might not be possible using removable appliances. Such patients are concerned about their esthetics to such an extent that the labial appliances might not be an option; they might desire the use of lingual appliances or ceramic appliances. A compromise might need to be arrived at regarding treatment results and the patient’s expectations; it is advised to inform the patient exactly what is achievable with which appliance, to the best of the clinician’s ability before commencing the treatment.</mark></li></ol>',
            iqHtml:
              '<h4>العوامل المؤثرة باختيار خطة علاج محددة</h4><p><mark class="hl-def" data-pair="1">خطة العلاج النهائية هي نتيجة نقاش بين المريض وطبيب تقويم الأسنان وتتصمم واحنا ماخذين بالحسبان الأولويات المعطاة للمشاكل المختلفة بقائمة المشاكل. اختيار خطة علاج محددة يعتمد على</mark></p><ol><li><mark class="hl-diff" data-pair="2">نوع حركات الأسنان المطلوبة نكدر نحقق حركات الإمالة البسيطة simple tipping باستخدام الأجهزة المتحركة removable appliances. أما إذا نريد حركات أسنان متعددة ومعقدة فالأحسن نستخدم واحد من أجهزة تقويم الأسنان الثابتة الموجودة</mark>. <mark class="hl-explain"><strong>الفرق بين Tipping والجهاز الثابت من الصفر</strong><br>كلمة simple tipping معناها سيم الجهاز المتحرك يدفع تاج السن من نقطة وحدة فيميل التاج باتجاه بينما يظل راس الجذر جوه العظم بمكانه تقريباً مثل حركة البندول. أما الجهاز الثابت فيمسك كل سن بحاصرة وسلك ثلاثي الأبعاد فيحرك التاج والجذر سوية ويدور السن ويرفعه أو ينزله بدقة.</mark></li><li><mark class="hl-cause" data-pair="3">توقعات المريض المرضى اللي توقعاتهم عالية ينتظرون إنهاء مثالي ممكن ما يصير باستخدام الأجهزة المتحركة. هذولة المرضى يهتمون بجمالهم لدرجة إن الأجهزة الأمامية على سطح الشفة labial appliances ممكن ما تكون خيار مناسب الهم فممكن يريدون الأجهزة اللسانية المخفية lingual appliances أو الأجهزة الخزفية ceramic appliances. وممكن نحتاج نوصل لحل وسط بين نتائج العلاج وتوقعات المريض وننصح نبلغ المريض بدقة شنو اللي نكدر نحققه وبأي جهاز بأحسن ما يكدر الطبيب قبل ما نبدأ العلاج</mark>. <mark class="hl-explain"><strong>شرح Lingual و Ceramic appliances من الصفر</strong><br><strong>1 الاسم Labial appliances</strong><br>الحاصرات المعدنية التقليدية اللي تنلصق على السطح الخارجي للأسنان المقابل للشفاه وتبين من يبتسم المريض.<br><strong>2 الاسم Ceramic appliances</strong><br>حاصرات مصنوعة من مادة خزفية بلون قريب كلش من لون السن الطبيعي فما تلفت النظر من بعيد.<br><strong>3 الاسم Lingual appliances</strong><br>حاصرات معدنية خاصة تنلصق على السطح الداخلي للأسنان المقابل للسان جوه الحلك فتكون ما مبينة أبد من برة.</mark></li></ol>'
          }
        ],
        review: {
          simpleWay:
            'الخطة تتحدد بنقاش الطبيب والمريض وأول عاملين هم <mark class="hl-diff">نوع الحركة إمالة بسيطة بالمتحرك مقابل حركات معقدة بالثابت</mark> و<mark class="hl-cause">توقعات المريض وخيارات الأجهزة الخزفية واللسانية المخفية</mark>',
          focusPoints: [
            '<mark class="hl-diff">Simple tipping</mark> ينجز بالأجهزة المتحركة بينما <mark class="hl-diff">multiple complex movements</mark> تحتاج أجهزة تقويم ثابتة',
            'أصحاب التوقعات الجمالية العالية ممكن يرفضون labial appliances ويفضلون <mark class="hl-cause">lingual أو ceramic appliances</mark>'
          ],
          terms: [
            {
              en: "Simple tipping movement",
              iq: 'حركة إمالة بسيطة لتاج السن حول محور جوه الجذر <mark class="hl-explain">يسويها الجهاز المتحرك وما يكدر يسيطر ثلاثي الأبعاد على الجذر</mark>'
            },
            {
              en: "Lingual / Ceramic appliances",
              iq: 'أجهزة ثابتة لسانية ورا الأسنان أو خزفية بلون السن <mark class="hl-explain">خيارات جمالية للمرضى اللي ما يريدون الحاصرات المعدنية تبين</mark>'
            }
          ],
          compare: {
            title: "الأجهزة المتحركة مقابل الأجهزة الثابتة حسب نوع الحركة",
            aLabel: "Removable Appliances",
            aText: 'للحركات البسيطة الـ simple tipping والإنهاء المثالي الكامل ممكن ما يصير بيها <mark class="hl-explain">تدفع التاج بإمالة بس</mark>',
            bLabel: "Fixed Appliances",
            bText: 'للحركات المتعددة والمعقدة والإنهاء المثالي للأسنان <mark class="hl-explain">تتحكم بالتاج والجذر بالاتجاهات الثلاثة</mark>'
          }
        }
      }
    ]
  },
  {
    pageNumber: 6,
    titleAr: "بقية عوامل اختيار الخطة والموافقة المستنيرة وأهلية المريض",
    titleEn: "Plan Choice Factors (3-7) & Informed Consent",
    subtitle: "الصفحة 6 من 9 · Lecture 11 · أ.د. محمد ناهض الربيعي",
    topics: [
      {
        id: "p6-t1",
        indexLabel: "الموضوع 1 صفحة 6",
        titleEn: "Factors Affecting Plan Choice (Growth, Hygiene, Cost, Skills, Consent)",
        titleAr: "النمو ونظافة الفم والتكلفة ومهارة الطبيب والنقاش المشترك",
        simId: "p6-t1-studio",
        simMode: "shell",
        simTitle: "استوديو تشريحي تفاعلي 4 طبقات · محرك السيناريوهات",
        segments: [
          {
            enHtml:
              '<ol start="3"><li><mark class="hl-diff" data-pair="1">Growth potential of the patient: Growing patients can be considered as advantage or disadvantage.</mark> <mark class="hl-func" data-pair="2">Results achieved during growth are more stable</mark> <mark class="hl-warn" data-pair="3">yet sometimes the return of un-favorable growth pattern following completion of treatment can result in relapse of the treatment results. This is especially true for Class III skeletal pattern cases. Sufficient planning and follow up is advised in growing patients.</mark></li><li><mark class="hl-cause" data-pair="4">Patient’s ability to maintain oral hygiene: Certain age groups or patients might not be able to maintain adequate oral hygiene with fixed appliance therapy. Such patients can be treated using removable appliances with compromised treatment results.</mark></li><li><mark class="hl-cause" data-pair="5">The cost of the treatment: Fixed orthodontic treatment is more costly as compared to removable appliance therapy. Sometimes the patient might not be able to afford costly yet ideal treatment plans. The financial implications of the treatment should be considered and explained to the patient at the time of deciding upon a particular treatment plan.</mark></li></ol>',
            iqHtml:
              '<ol start="3"><li><mark class="hl-diff" data-pair="1">قابلية النمو عند المريض نكدر نعتبر المرضى اللي بعدهم بمرحلة النمو ميزة أو عيب</mark>. <mark class="hl-func" data-pair="2">النتائج اللي تتحقق أثناء النمو تكون أكثر ثبات</mark> <mark class="hl-warn" data-pair="3">بس مرات رجعة نمط نمو مو مرغوب بيه بعد ما يخلص العلاج ممكن تسوي انتكاس بنتائج العلاج وهذا ينطبق بشكل خاص على حالات النمط الهيكلي من الصنف الثالث Class III skeletal pattern لذلك ننصح بالتخطيط الكافي والمتابعة عند المرضى اللي بعدهم ينمون</mark>. <mark class="hl-explain"><strong>شرح Class III skeletal pattern من الصفر</strong><br>النمط الهيكلي من الصنف الثالث معناه عظم الفك السفلي mandible متقدم أو أطول مقارنة بعظم الفك العلوي maxilla. المشكلة السريرية هنا إن عظم الفك السفلي يستمر ينمو لكدام فترة أطول ممكن تمتد لنهاية المراهقة وبداية العشرينات. فإذا خلصت تقويم مريض بعمر 14 سنة بعدين رجع الفك السفلي ينمو زايد ورا ما شلنا الجهاز العضة الأمامية ترجع تنكلب ويصير انتكاس.</mark></li><li><mark class="hl-cause" data-pair="4">قدرة المريض على الحفاظ على نظافة الفم بعض الفئات العمرية أو بعض المرضى ممكن ما يكدرون يحافظون على نظافة فم كافية ويا العلاج بالأجهزة الثابتة. هذولة المرضى نكدر نعالجهم باستخدام الأجهزة المتحركة ويا قبول نتائج علاجية متنازل عنها مقارنة بالمثالية</mark>. <mark class="hl-explain"><strong>ليش نختار جهاز متحرك هنا</strong><br>الجهاز الثابت ينلصق على سطح السن وما ينشال فتتجمع بقايا الأكل والبكتيريا حول الحاصرات والأسلاك. إذا المريض ما فرّش بدقة تصير بقع تسوس وذوبان معادن بالمينا. الجهاز المتحرك ينشال وكت الأكل والتفريش فيحمي الأسنان رغم إنه ينطي سيطرة أقل على حركة الجذور.</mark></li><li><mark class="hl-cause" data-pair="5">تكلفة العلاج علاج التقويم الثابت تكلفته أعلى مقارنة بالعلاج بالأجهزة المتحركة ومرات المريض ما يكدر يتحمل تكلفة خطط العلاج المثالية الغالية. لازم ناخذ التبعات المالية للعلاج بالحسبان ونشرحها للمريض بوكت اتخاذ القرار على خطة علاج محددة</mark>.</li></ol>'
          },
          {
            enHtml:
              '<ol start="6"><li><mark class="hl-func" data-pair="1">The skills of the treating clinician: a. It is always better to work within your means and to present treatment plans that can be achieved. It is not possible for every clinician to be good at everything he/she does. Being truthful to the patient before treatment is better than being sorry for him/her following treatment.</mark> <mark class="hl-exam" data-pair="2">b. It is the duty of the clinician to choose an appliance that is appropriate for the particular case and not just appropriate for the clinician. If one has to continue to treat cases, the clinicians need to upgrade their knowledge and skills with the change in developing technology.</mark></li><li><mark class="hl-def" data-pair="3">Discussion with the patient and patient consent: Patient today acts as co-decision makers. Hence, it is the orthodontist legal and moral duty to discuss the risk/benefit of the treatment and alternatives as well as the risks of no treatment at all.</mark></li></ol>',
            iqHtml:
              '<ol start="6"><li><mark class="hl-func" data-pair="1">مهارات الطبيب المعالج. أ دائماً أحسن تشتغل ضمن إمكانياتك وتقدم خطط علاج تكدر تحققها لأنه مو ممكن كل طبيب يكون شاطر بكل شي يسويه وإنك تكون صريح ويا المريض قبل العلاج أحسن من ما تندم وتتأسف عليه ورا العلاج</mark>. <mark class="hl-exam" data-pair="2">ب من واجب الطبيب يختار جهاز مناسب لهذيج الحالة بالذات مو بس جهاز مناسب ومريح للطبيب نفسه. وإذا يريد الطبيب يستمر بعلاج الحالات فلازم الأطباء يطورون معلوماتهم ومهاراتهم ويا تغير التكنولوجيا المتطورة</mark>. <mark class="hl-explain"><strong>المقصود بالعيادة</strong><br>ما يصير تفرض جهاز متحرك أو نوع واحد من الحاصرات على كل المرضى بس لأن الطبيب متعود عليه بل تختار الأداة حسب الحاجة البيولوجية لكل حالة أو تحيل المريض لاختصاصي عنده التقنية المناسبة.</mark></li><li><mark class="hl-def" data-pair="3">المناقشة ويا المريض وموافقة المريض. المريض اليوم يشتغل كشريك باتخاذ القرار co-decision maker ولذلك من الواجب القانوني والأخلاقي على طبيب تقويم الأسنان يناقش مخاطر وفوائد العلاج والبدائل وهم مخاطر عدم العلاج نهائياً</mark>. <mark class="hl-explain"><strong>شرح Co-decision maker</strong><br>يعني الطبيب يشرح الحقائق والمريض يشارك بالقرار على أساس فهمه فما تفرض خطة بدون ما تشرح البدائل ومخاطر ترك الحالة.</mark></li></ol>'
          }
        ],
        review: {
          simpleWay:
            'النمو سلاح ذو حدين خاصة بـ <mark class="hl-warn">Class III الهيكلي</mark> والمهمل بالنظافة أو إمكانيته المادية محدودة ممكن يتجه إلى <mark class="hl-cause">removable</mark> والطبيب يختار <mark class="hl-exam">الجهاز المناسب للحالة مو لنفسه</mark> والمريض شريك بالقرار',
          focusPoints: [
            'النمو ينطي ثبات بس رجعة نمط نمو مو مرغوب تسوي انتكاس خاصة بـ <mark class="hl-warn">Class III skeletal pattern</mark>',
            'المرضى اللي ما يكدرون ينظفون الجهاز الثابت يتعالجون بـ <mark class="hl-cause">removable appliances</mark> بنتائج compromised',
            '<mark class="hl-exam">واجب الطبيب</mark> يختار الجهاز المناسب للحالة مو بس المناسب للطبيب ويا تطوير مهاراته باستمرار',
            'المريض اليوم <mark class="hl-def">co-decision maker</mark> ولازم نشرحله المخاطر والفوائد والبدائل ومخاطر عدم العلاج'
          ],
          terms: [
            {
              en: "Co-decision maker",
              iq: 'المريض شريك فعلي ويا الطبيب باختيار خطة العلاج <mark class="hl-explain">ما يصير تفرض خطة بدون فهم وموافقة مبنية على البدائل والمخاطر</mark>'
            },
            {
              en: "Compromised treatment results",
              iq: 'نتائج علاجية مقبولة ومتنازل عنها مقارنة بالخطة المثالية <mark class="hl-explain">نلجأ الها مثلاً باستخدام الجهاز المتحرك إذا نظافة الفم ما تسمح بالثابت</mark>'
            }
          ],
          compare: null
        }
      },
      {
        id: "p6-t2",
        indexLabel: "الموضوع 2 صفحة 6",
        titleEn: "Informed Consent & Legal Competence Age",
        titleAr: "الموافقة المستنيرة وعناصرها الخمسة وسن الأهلية القانونية",
        simId: "p6-t2-studio",
        simMode: "shell",
        simTitle: "استوديو تشريحي تفاعلي 4 طبقات · محرك السيناريوهات",
        segments: [
          {
            enHtml:
              '<h4>Informed consent:</h4><p><mark class="hl-def" data-pair="1">Informed consent in orthodontics means the patient are given information to help them to understand the:</mark></p><ul><li><mark class="hl-class" data-pair="2">Malocclusion.</mark></li><li><mark class="hl-class" data-pair="3">Proposed treatment and alternatives.</mark></li><li><mark class="hl-class" data-pair="4">Commitment required.</mark></li><li><mark class="hl-class" data-pair="5">Duration of treatment.</mark></li><li><mark class="hl-class" data-pair="6">Cost implications.</mark></li></ul><p><mark class="hl-num" data-pair="7">Patients who are 16 years or older are presumed to have competence to give consent for themselves.</mark> <mark class="hl-func" data-pair="8">Many orthodontic patients are younger than this, but provided that they fully understand the process, they can give consent.</mark> <mark class="hl-exam" data-pair="9">If the parent wants the treatment, but the child does not—then it is best not to proceed. Orthodontic treatment requires a great deal of compliance, and unless the patient is totally committed, it is best to delay until such time as they are.</mark></p>',
            iqHtml:
              '<h4>الموافقة المستنيرة</h4><p><mark class="hl-def" data-pair="1">الموافقة المستنيرة informed consent بتقويم الأسنان معناها ننطي للمريض معلومات تساعده يفهم</mark></p><ul><li><mark class="hl-class" data-pair="2">سوء الإطباق الموجود عنده</mark>.</li><li><mark class="hl-class" data-pair="3">العلاج المقترح والبدائل الموجودة</mark>.</li><li><mark class="hl-class" data-pair="4">الالتزام المطلوب منه</mark>.</li><li><mark class="hl-class" data-pair="5">مدة العلاج</mark>.</li><li><mark class="hl-class" data-pair="6">التبعات المالية والتكلفة</mark>.</li></ul><p><mark class="hl-num" data-pair="7">المرضى اللي أعمارهم 16 سنة أو أكثر يُفترض إنهم يمتلكون الأهلية القانونية حتى ينطون الموافقة لأنفسهم</mark>. <mark class="hl-explain"><strong>التركيز الامتحاني</strong><br>عمر 16 سنة فوك هو سن الأهلية المفترضة لإعطاء الموافقة المستقلة.</mark> <mark class="hl-func" data-pair="8">هواية من مرضى تقويم الأسنان أصغر من هذا العمر بس بشرط يفهمون العملية بالكامل يكدرون ينطون الموافقة هم</mark>. <mark class="hl-exam" data-pair="9">إذا الأهل يريدون العلاج بس الطفل ما يريده فالأحسن ما نمشي بالعلاج. علاج تقويم الأسنان يحتاج قدر كلش جبير من الالتزام والتعاون وإذا المريض مو ملتزم بالكامل فالأحسن نأجل لحد الوكت اللي يصير بيه ملتزم</mark>. <mark class="hl-explain"><strong>السبب السريري لقرار التأجيل</strong><br>نجاح تقويم الأسنان يعتمد يومياً على تعاون الطفل بتنظيف الحاصرات وتجنب الأكل الصلب والالتزام بالمواعيد ولبس المطاط والمثبتات. إذا بدأ العلاج بإجبار من الأهل بدون رغبة الطفل راح يتعرض لانتكاس أو تسوس وتلف الأسنان وكسر الجهاز فالتأجيل هو القرار الطبي الصحيح.</mark></p>'
          }
        ],
        review: {
          simpleWay:
            'الموافقة المستنيرة تشرح للمريض 5 أمور <mark class="hl-class">سوء الإطباق والعلاج والبدائل والالتزام والمدة والكلفة</mark>. بعمر <mark class="hl-num">16 سنة فأكثر</mark> يملك الأهلية للموافقة وإذا <mark class="hl-exam">رادوا الأهل العلاج ورفض الطفل فلا تمشي بالعلاج وأجل</mark>',
          focusPoints: [
            'عناصر الموافقة المستنيرة 5 <mark class="hl-class">سوء الإطباق والعلاج والبدائل والالتزام والمدة والكلفة</mark>',
            '<mark class="hl-num">16 سنة أو أكثر</mark> يُفترض امتلاكه للأهلية حتى ينطي الموافقة بنفسه والأصغر يوافق إذا فهم العملية كاملة',
            '<mark class="hl-exam">إذا الأهل رادوا العلاج ورفض الطفل</mark> يفضل ما نمشي بالعلاج ونأجله لحد ما يلتزم بالكامل'
          ],
          terms: [
            {
              en: "Informed consent",
              iq: 'موافقة المريض المبنية على فهم كامل للمشكلة والعلاج والبدائل والالتزام والمدة والكلفة <mark class="hl-explain">أساس أخلاقي وقانوني قبل ما نبدأ العلاج</mark>'
            },
            {
              en: "Competence (16 years)",
              iq: 'سن الأهلية المفترضة حتى ينطي الموافقة المستقلة بالتقويم <mark class="hl-explain">وللأصغر يشترط الفهم الكامل للعملية</mark>'
            }
          ],
          compare: null
        }
      }
    ]
  },
  {
    pageNumber: 7,
    titleAr: "ملخص التزامات المريض ومراحل العلاج والتقويم الوقائي 1 إلى 8",
    titleEn: "Patient Commitment Summary, Treatment Phases & Preventive Orthodontics (1-8)",
    subtitle: "الصفحة 7 من 9 · Lecture 11 · أ.د. محمد ناهض الربيعي",
    topics: [
      {
        id: "p7-t1",
        indexLabel: "الموضوع 1 صفحة 7",
        titleEn: "Patient Expectation Summary & Three Phases of Orthodontic Plan",
        titleAr: "تزويد المريض بملخص الالتزامات ومراحل خطة علاج التقويم الثلاث",
        simId: "p7-t1-studio",
        simMode: "shell",
        simTitle: "استوديو تشريحي تفاعلي 4 طبقات · محرك السيناريوهات",
        segments: [
          {
            enHtml:
              '<p><mark class="hl-func" data-pair="1">It is useful to give the patient a summary of exactly what is expected from them. This involves not only information about good oral hygiene, appropriate diet, and regular attendance, but also any specific requirements relevant to their case, such as headgear wear, turning expansion screws and elastic wear, and any risks that are particularly important to that particular patient.</mark> <mark class="hl-cause" data-pair="2">A fully prepared and committed patient is more likely to result in more successful orthodontic treatment.</mark></p><h4>Orthodontic treatment plan phases:</h4><ol><li><mark class="hl-class" data-pair="3">1- Preventive Orthodontics</mark></li><li><mark class="hl-class" data-pair="4">2- Interceptive Orthodontics</mark></li><li><mark class="hl-class" data-pair="5">3- Corrective Orthodontics</mark></li></ol>',
            iqHtml:
              '<p><mark class="hl-func" data-pair="1">يفيد هواية ننطي للمريض ملخص مكتوب يوضح بالضبط شنو المطلوب منه. هذا ما يشمل بس معلومات عن نظافة الفم الزينة والأكل المناسب والحضور المنتظم للمواعيد بل هم أي متطلبات خاصة تخص حالته مثل لبس جهاز الشد الخارجي headgear وتدوير براغي التوسيع expansion screws ولبس المطاط elastic wear وأي مخاطر مهمة بشكل خاص لهذا المريض بالذات</mark>. <mark class="hl-explain"><strong>شرح الأجهزة الثلاثة المذكورة من الصفر</strong><br><strong>1 الاسم Headgear</strong><br>جهاز يثبت برة الفم حول الراس أو الركبة ويرتبط بقوس معدني داخل الفم يكلب بالضروس الخلفية العلوية حتى يثبتها أو يرجعها لورا أو يعدل نمو الفك العلوي.<br><strong>2 الاسم Expansion screws</strong><br>برغي معدني ينحط بنص جهاز يلامس سقف الحلك الصلب palate والمريض أو أهله يفرونه بمفتاح خاص حتى يفتح نصفي الجهاز شوية شوية ويوسع عظم الفك العلوي.<br><strong>3 الاسم Elastic wear</strong><br>لاصقات مطاطية صغار يعلقها المريض يومياً بين حاصرات الفك العلوي والسفلي حتى يعدل تطابق الفكين ويوجه الإطباق.</mark> <mark class="hl-cause" data-pair="2">المريض اللي مهيأ بالكامل وملتزم يكون أكثر احتمالاً إنه يطلع بنتيجة علاج تقويم ناجحة أكثر</mark>.</p><h4>مراحل خطة علاج تقويم الأسنان</h4><ol><li><mark class="hl-class" data-pair="3">أولاً التقويم الوقائي Preventive Orthodontics</mark></li><li><mark class="hl-class" data-pair="4">ثانياً التقويم الاعتراضي Interceptive Orthodontics</mark></li><li><mark class="hl-class" data-pair="5">ثالثاً التقويم التصحيحي Corrective Orthodontics</mark></li></ol>'
          }
        ],
        review: {
          simpleWay:
            'ننطي للمريض ملخص عن واجباته مثل النظافة والأكل والمواعيد ولبس الـ <mark class="hl-func">headgear وتدوير expansion screws ولبس elastic wear</mark> ومراحل الخطة ثلاث <mark class="hl-class">وقائي واعتراضي وتصحيحي</mark>',
          focusPoints: [
            'ملخص المطلوب من المريض يشمل <mark class="hl-func">نظافة الفم والغذاء والحضور والـ headgear وتدوير expansion screws والـ elastic wear والمخاطر الخاصة</mark>',
            'مراحل خطة التقويم ثلاث <mark class="hl-class">Preventive و Interceptive و Corrective</mark>'
          ],
          terms: [
            {
              en: "Expansion screws",
              iq: 'برغي توسيع معدني داخل جهاز التقويم يفره المريض بمفتاح خاص حتى يوسع الفك العلوي تدريجياً <mark class="hl-explain">يحتاج التزام مضبوط بمواعيد الفر</mark>'
            },
            {
              en: "Headgear",
              iq: 'جهاز شد برة الفم يلبسه المريض حتى يوجه النمو أو يثبت الضروس الخلفية <mark class="hl-explain">نجاحه يعتمد على عدد ساعات اللبس باليوم</mark>'
            }
          ],
          compare: null
        }
      },
      {
        id: "p7-t2",
        indexLabel: "الموضوع 2 صفحة 7",
        titleEn: "Preventive Orthodontics (Measures 1 to 8)",
        titleAr: "التقويم الوقائي تعريفه وإجراءاته من 1 إلى 8 والرضاعة والضرس المحصور",
        simId: "p7-t2-studio",
        simMode: "shell",
        simTitle: "استوديو تشريحي تفاعلي 4 طبقات · محرك السيناريوهات",
        segments: [
          {
            enHtml:
              '<h4>Preventive Orthodontics:</h4><p><mark class="hl-def" data-pair="1">Includes all those procedures undertaken to preserve the integrity of normally developing occlusion by protecting current conditions or preventing situations that would interfere with growth by the following measures:</mark></p><ol><li><mark class="hl-class" data-pair="2">1- Parent education: a. Should ideally begin much before the birth of the child. The expecting mother should be educated on matters such as nutrition to provide an ideal environment for the developing fetus.</mark> <mark class="hl-exam" data-pair="3">b. Soon after the birth, the mother should be educated on proper nursing and care of the child. In case the child is being bottle fed, the other is advised on the use of physiologic nipple (designed to permit suckling of milk, which more or less resembles normal functional activity as in breastfeeding) and not the conventional nipple.</mark> <mark class="hl-warn" data-pair="4">c. The parents should also be educated on the need for maintaining good oral hygiene of the child\'s oral cavity (avoid nursing during all the night)</mark></li><li><mark class="hl-class" data-pair="5">2- Maintenance of shedding and eruption timetable.</mark></li><li><mark class="hl-class" data-pair="6">3- Management of premature loss of deciduous teeth.</mark></li><li><mark class="hl-class" data-pair="7">4- Management of ankylosis of deciduous teeth.</mark></li><li><mark class="hl-class" data-pair="8">5- Prolonged retention of deciduous teeth.</mark></li><li><mark class="hl-class" data-pair="9">6- Extraction of Supernumerary Teeth.</mark></li><li><mark class="hl-class" data-pair="10">7- Management of Oral Habits.</mark></li><li><mark class="hl-exam" data-pair="11">8- Management of deeply locked first permanent molars. Occasionally, the first permanent molar may get deeply locked under the crest of contour of the distal surface of deciduous second molar due to distal inclination of the latter tooth. To Prevent that: Re approximation /proximal stripping to a certain extent on mesial and distal surface of second deciduous molar will guide the eruption of deeply locked first permanent molar.</mark></li></ol>',
            iqHtml:
              '<h4>التقويم الوقائي</h4><p><mark class="hl-def" data-pair="1">يشمل كل الإجراءات اللي نسويها حتى نحافظ على سلامة الإطباق اللي ينمو بشكل طبيعي من خلال حماية الوضع الحالي أو منع الحالات اللي تعرقل النمو عن طريق التدابير التالية</mark>. <mark class="hl-explain"><strong>المعنى الأساسي للتقويم الوقائي</strong><br>بهاي المرحلة تكون الأسنان والإطباق سليمين تماماً وقت الفحص والهدف هو نحميهم قبل ما يصير أي خلل مستقبلي أثناء النمو.</mark></p><ol><li><mark class="hl-class" data-pair="2">أولاً تثقيف الأهل. أ المفروض يبدأ بالشكل المضبوط قبل ولادة الطفل بوكت طويل يعني لازم نوعي الأم الحامل على أمور مثل التغذية حتى توفر بيئة مثالية للجنين اللي دا ينمو</mark>. <mark class="hl-exam" data-pair="3">ب بعد الولادة بشوية لازم نوعي الأم على الرضاعة الصحيحة والعناية بالطفل وإذا الطفل يرضع بالممة ننصح الأم تستعمل الحلمة الفسيولوجية physiologic nipple المصممة حتى تسمح بمص الحليب بطريقة تشبه تقريباً الشغل العضلي الطبيعي بالرضاعة الطبيعية مو الحلمة التقليدية العادية conventional nipple</mark>. <mark class="hl-explain"><strong>شرح Physiologic nipple مقابل Conventional nipple من الصفر</strong><br>بالرضاعة الطبيعية الطفل يضطر يشغل عضلات لسانه وشفافه وفكه السفلي بحركة عصر ومص قوية ومنتظمة وهذا الجهد العضلي يدفع الفك السفلي ينمو لكدام. أما حلمة الممة العادية فبيها فتحة جبيرة ينزل منها الحليب بسهولة فيكسل اللسان وتضعف العضلات بينما الحلمة الفسيولوجية مصممة بشكل يطابق شغل الرضاعة الطبيعية حتى تنشط عضلات الحلك ونمو الفك.</mark> <mark class="hl-warn" data-pair="4">ج وهم لازم نوعي الأهل على ضرورة المحافظة على نظافة زينة لتجويف حلك الطفل وتجنب الرضاعة طول الليل</mark>. <mark class="hl-explain"><strong>ليش نمنع الرضاعة طول الليل</strong><br>بالليل من ينام الطفل يقل اللعاب اللي ينظف الحلك فإذا بقى الحليب والسكريات متجمعة على أسنان الطفل طول الليل تتخمر البكتيريا وتدمر الأسنان اللبنية بتسوس من وكت يضيع مساحتها.</mark></li><li><mark class="hl-class" data-pair="5">ثانياً المحافظة على الجدول الزمني لتبديل وبزوغ الأسنان shedding and eruption timetable</mark>. <mark class="hl-explain"><strong>شرح Shedding و Eruption</strong><br>كلمة shedding معناها وكعة السن اللبني بوكته الطبيعي وكلمة eruption معناها طلعة وبزوغ السن الدائمي من داخل العظم حتى يقعد بمكانه.</mark></li><li><mark class="hl-class" data-pair="6">ثالثاً التعامل ويا الفقدان المبكر للأسنان اللبنية premature loss of deciduous teeth</mark>. <mark class="hl-explain"><strong>مثال بالعيادة</strong><br>إذا انقلع ضرس لبني قبل موعده بسنين فالأسنان اللي بصفه تزحف نحو الفراغ وتسد المكان المحجوز للسن الدائمي اللي راح يطلع تحته.</mark></li><li><mark class="hl-class" data-pair="7">رابعاً التعامل ويا التصاق الأسنان اللبنية بالعظم ankylosis of deciduous teeth</mark>. <mark class="hl-explain"><strong>شرح Ankylosis من الصفر</strong><br>السن الطبيعي يثبت بالعظم عن طريق أربطة دقيقة تسمحله يتحرك شوية ويوكع طبيعي من يكبر الطفل. بحالة ankylosis تختفي هاي الأربطة ويلحم جذر السن مباشرة بعظم الفك فيوكف السن اللبني عن الصعود ويبين غاطس جوه مستوى الأسنان اللي بصفه ويمنع السن الدائمي يطلع.</mark></li><li><mark class="hl-class" data-pair="8">خامساً بقاء الأسنان اللبنية أطول من موعدها prolonged retention of deciduous teeth</mark>.</li><li><mark class="hl-class" data-pair="9">سادساً قلع الأسنان الزائدة supernumerary teeth</mark>. <mark class="hl-explain"><strong>شرح Supernumerary teeth من الصفر</strong><br>كلمة super معناها زايد و numerary معناها عدد. يعني أسنان إضافية تطلع فوك العدد الطبيعي للأسنان بالفك مثل سن زايد بين القاطعين العلويين يعطل طلعة الأسنان الدائمية أو يفتح فراغ بيناتهم.</mark></li><li><mark class="hl-class" data-pair="10">سابعاً التعامل ويا العادات الفموية management of oral habits</mark>.</li><li><mark class="hl-exam" data-pair="11">ثامناً التعامل ويا الضروس الدائمية الأولى المحصورة بعمق deeply locked first permanent molars. مرات ينحصر الضرس الدائمي الأول لجوه تحت أبرز تحدب crest of contour للسطح الخلفي distal surface للضرس اللبني الثاني بسبب ميلان هذا الأخير لورا distal inclination. وحتى نمنع هذا نسوي إعادة تقريب أو برد جانبي ملاصق proximal stripping بقدر معين على السطح الأمامي mesial والسطح الخلفي distal للضرس اللبني الثاني حتى يوجه طلعة الضرس الدائمي الأول المحصور بعمق</mark>. <mark class="hl-explain"><strong>شرح التشريح والمصطلحات من الصفر</strong><br><strong>1 الاسم Mesial surface و Distal surface</strong><br>تخيل خط عمودي يقسم وجهك وأسنانك لنصين بالوسط بين القاطعين. وجه السن القريب لخط النص نسميه mesial أما وجه السن البعيد عنه باتجاه لورا يم البلعوم فنسميه distal.<br><strong>2 الاسم Crest of contour</strong><br>صفح الضرس الجانبي مو عدل مثل المسطرة بل يطلع لبرة بنقطة معينة هي أعرض وأبرز بروز بمحيط التاج نسميها crest of contour.<br><strong>3 شلون ينحصر الضرس وشنو الحل</strong><br>الضرس الدائمي الأول يطلع ورا الضرس اللبني الثاني فإذا مال الضرس اللبني الثاني لورا distal inclination يعلق تاج الضرس الدائمي جوه هذا البروز وما يكدر يصعد. وكتها نبرد وننعم طبقة خفيفة من السطح الملاصق الأمامي mesial والخلفي distal للضرس اللبني الثاني proximal stripping حتى نفتح مجال كدام الضرس الدائمي ويطلع عدل.</mark></li></ol>'
          }
        ],
        review: {
          simpleWay:
            'التقويم الوقائي نسويه والوضع <mark class="hl-def">سليم وطبيعي</mark> حتى نمنع يصير سوء إطباق. وأهم نقاطه <mark class="hl-exam">physiologic nipple</mark> بالرضاعة ومنع رضاعة الليل وبرد السطحين <mark class="hl-exam">mesial و distal للضرس اللبني الثاني</mark> حتى يتحرر الضرس الدائمي الأول المحصور',
          focusPoints: [
            '<mark class="hl-def">Preventive orthodontics</mark> يحافظ على إطباق ينمو طبيعي ويمنع أي شي يعرقل النمو',
            'تثقيف الأهل يبدأ <mark class="hl-class">قبل الولادة بتغذية الأم الحامل</mark> وبعدين الرضاعة بـ <mark class="hl-exam">physiologic nipple</mark> وتجنب الرضاعة طول الليل',
            'من ينحصر <mark class="hl-exam">first permanent molar</mark> تحت crest of contour للسطح الـ distal للضرس اللبني الثاني نسوي <mark class="hl-exam">proximal stripping على mesial و distal للثاني اللبني</mark>'
          ],
          terms: [
            {
              en: "Physiologic nipple",
              iq: 'حلمة رضاعة مصممة حتى تقلد الشغل العضلي الطبيعي للرضاعة الطبيعية بدل الحلمة العادية <mark class="hl-explain">تنشط عضلات اللسان والشفاه ونمو الفك</mark>'
            },
            {
              en: "Ankylosis of deciduous teeth",
              iq: 'التحام جذر السن اللبني مباشرة بعظم الفك بعد ما تختفي الأربطة المحيطة <mark class="hl-explain">يبقى السن غاطس جوه مستوى الإطباق ويعطل طلعة السن الدائمي</mark>'
            },
            {
              en: "Crest of contour",
              iq: 'أبرز نقطة تحدب على السطح الخلفي للضرس اللبني الثاني <mark class="hl-explain">ممكن ينحشر جواها تاج الضرس الدائمي الأول وهو دا يطلع</mark>'
            }
          ],
          compare: null
        }
      }
    ]
  },
  {
    pageNumber: 8,
    titleAr: "تتمة التقويم الوقائي 9 إلى 11 والتقويم الاعتراضي وإجراءاته الثمانية",
    titleEn: "Preventive (9-11) & Interceptive Orthodontics Procedures",
    subtitle: "الصفحة 8 من 9 · Lecture 11 · أ.د. محمد ناهض الربيعي",
    topics: [
      {
        id: "p8-t1",
        indexLabel: "الموضوع 1 صفحة 8",
        titleEn: "Preventive Orthodontics (Measures 9 to 11): Occlusal Prematurities, Frenum & Space Maintainers",
        titleAr: "نقاط التماس الإطباقية المبكرة واللجام وحافظات المسافة",
        simId: "p8-t1-studio",
        simMode: "shell",
        simTitle: "استوديو تشريحي تفاعلي 4 طبقات · محرك السيناريوهات",
        segments: [
          {
            enHtml:
              '<ol start="9"><li><mark class="hl-exam" data-pair="1">9- Treatment of Occlusal Prematurities: Occlusal prematurities due to over or underfilled restoration or uneven attrition of teeth cause a tendency of forward placement of mandible. This may lead to pseudo class III malocclusion.</mark> <mark class="hl-func" data-pair="2">To prevent that: a- Correcting the improper restoration. b- Treatment of attrition by composite restoration.</mark></li><li><mark class="hl-class" data-pair="3">10- Management of abnormal frenum attachment.</mark></li><li><mark class="hl-class" data-pair="4">11- Space maintainers.</mark></li></ol>',
            iqHtml:
              '<ol start="9"><li><mark class="hl-exam" data-pair="1">تاسعاً علاج التماسات الإطباقية المبكرة Occlusal Prematurities التماسات المبكرة اللي تصير من ورة حشوة عالية overfilled أو حشوة ناقصة underfilled أو تآكل مو متساوي بالأسنان uneven attrition تسوي ميل إن الفك السفلي يتقدم لكدام وهذا ممكن يؤدي إلى سوء إطباق الصنف الثالث الكاذب pseudo class III malocclusion</mark>. <mark class="hl-explain"><strong>شرح Occlusal prematurities و Pseudo Class III من الصفر</strong><br><strong>1 الاسم Occlusal prematurities و Uneven attrition</strong><br>من يسد المريض حلكه لازم الأسنان العلوية والسفلية تلتقي سوية بتوازن. إذا اكو حشوة عالية أو ناقصة أو تآكلت بعض الأسنان اللبنية بشكل مو متساوي uneven attrition فراح يطخ سن واحد بمقابله قبل باقي الأسنان وهذا نسميه occlusal prematurity.<br><strong>2 الاسم Pseudo Class III malocclusion</strong><br>كلمة pseudo معناها كاذب أو مو حقيقي. حتى يتفادى الطفل الطخة المزعجة أو الوجع على هاي النقطة يدفع فكه السفلي لا إرادياً لكدام من يطبق فتطلع القواطع السفلية كدام العلوية كأنها Class III بس بالحقيقة العظم مو كبير وإنما مجرد زحلة وظيفية.</mark> <mark class="hl-func" data-pair="2">وحتى نمنع هذا أ نعدل الحشوة المو مناسبة ب نعالج التآكل السطحي attrition بحشوة بيضاء مركبة composite restoration</mark>.</li><li><mark class="hl-class" data-pair="3">عاشراً التعامل ويا ارتباط لجام الفم غير الطبيعي abnormal frenum attachment</mark>. <mark class="hl-explain"><strong>شرح Frenum من الصفر</strong><br>هذا رباط رفيع من نسيج مخاطي ليفي يربط بطن الشفة أو جوه اللسان باللثة وعظم الفك. إذا كان لجام الشفة العلوية ثخين ونازل ليجوه بين القاطعين الأماميين فراح يمنعهم يتقاربون ويخلي فراغ بنصهم.</mark></li><li><mark class="hl-class" data-pair="4">حادي عشر حافظات المسافة space maintainers</mark>. <mark class="hl-explain"><strong>شرح Space maintainers</strong><br>أجهزة تنحط بعد ما يضيع سن لبني من وكت حتى تمنع الأسنان اللي بصفه تميل وتزحف للفراغ فتبقي المكان محفوظ لطلعة السن الدائمي الجاي.</mark></li></ol>'
          }
        ],
        review: {
          simpleWay:
            'نقطة التماس المبكرة من حشوة عالية أو ناقصة أو تآكل مو متساوي تخلي الطفل يقدم فكه لكدام فتسوي <mark class="hl-exam">pseudo Class III</mark> ونمنعها بتعديل الحشوة وحشوة <mark class="hl-func">composite</mark> للتآكل إضافة لعلاج الـ frenum وحافظات المسافة',
          focusPoints: [
            '<mark class="hl-exam">Occlusal prematurities</mark> بسبب حشوة overfilled أو underfilled أو uneven attrition تدفع الفك لكدام وتسوي <mark class="hl-exam">pseudo Class III</mark>',
            'الوقاية من occlusal prematurities بتعديل الحشوة الغلط وعلاج التآكل بحشوة <mark class="hl-func">composite</mark>',
            'آخر إجراءين بالوقائي هما <mark class="hl-class">abnormal frenum attachment</mark> و <mark class="hl-class">space maintainers</mark>'
          ],
          terms: [
            {
              en: "Pseudo Class III malocclusion",
              iq: 'تقدم وظيفي لكدام للفك السفلي بسبب طخة إطباقية مبكرة تجبر الفك يزحل لكدام <mark class="hl-explain">يفرق عن الهيكلي الحقيقي ويروح من نعدل الطخة المبكرة</mark>'
            },
            {
              en: "Space maintainers",
              iq: 'أجهزة تحفظ الفراغ اللي صار من فقدان سن لبني قبل موعده <mark class="hl-explain">تمنع زحف الأسنان اللي بصفه وتبقي طريق السن الدائمي مفتوح</mark>'
            }
          ],
          compare: null
        }
      },
      {
        id: "p8-t2",
        indexLabel: "الموضوع 2 صفحة 8",
        titleEn: "Interceptive Orthodontics & Its 8 Procedures",
        titleAr: "التقويم الاعتراضي والفرق الجوهري عن الوقائي وإجراءاته الثمانية",
        simId: "p8-t2-studio",
        simMode: "shell",
        simTitle: "استوديو تشريحي تفاعلي 4 طبقات · محرك السيناريوهات",
        segments: [
          {
            enHtml:
              '<h4>Interceptive Orthodontics:</h4><p><mark class="hl-def" data-pair="1">Interceptive Orthodontics: is undertaken at a time when malocclusion has already developed or developing.</mark> <mark class="hl-diff" data-pair="2">The difference between preventive and interceptive orthodontics lies in the timing of the services rendered. Preventive orthodontic procedures are undertaken when the dentition and occlusion are perfectly normal, while the interceptive procedures are carried out when signs and symptoms of a developing malocclusion are evident.</mark></p><p><mark class="hl-class" data-pair="3">Interceptive orthodontic procedures may include:</mark></p><ol><li><mark class="hl-class" data-pair="4">1- Serial extraction/guidance of occlusion:</mark></li><li><mark class="hl-class" data-pair="5">2- Correction of developing cross-bites</mark></li><li><mark class="hl-class" data-pair="6">3- Control of abnormal oral habits: Correction of deleterious oral habits, such as: a. Thumb sucking. b. Tongue thrusting. c. Mouth breathing.</mark></li><li><mark class="hl-class" data-pair="7">4- Proximal stripping of deciduous teeth to facilitate the eruption of adjacent permanent teeth.</mark></li><li><mark class="hl-class" data-pair="8">5- Interception of skeletal mal-relations.</mark></li><li><mark class="hl-class" data-pair="9">6- Space regaining:</mark></li></ol>',
            iqHtml:
              '<h4>التقويم الاعتراضي</h4><p><mark class="hl-def" data-pair="1">التقويم الاعتراضي Interceptive Orthodontics نسويه بوكت يكون بيه سوء الإطباق متكون أصلاً أو دا يتكون حالياً</mark>. <mark class="hl-diff" data-pair="2">الفرق بين التقويم الوقائي والتقويم الاعتراضي هو بالتوقيت اللي تنقدم بيه الخدمة. إجراءات التقويم الوقائي نسويها من تكون الأسنان والإطباق طبيعيين تماماً بينما الإجراءات الاعتراضية نسويها من تكون علامات وأعراض سوء إطباق دا يتطور واضحة كدامنا</mark>. <mark class="hl-explain"><strong>الخلاصة الامتحانية للتفريق</strong><br>كلمة السر هي التوقيت timing. الوقائي نطبقه والإطباق بعده سليم حتى نحميه أما الاعتراضي فنطبقه ورا ما تطلع أولى علامات الخلل حتى نوكفه قبل ما يكبر.</mark></p><p><mark class="hl-class" data-pair="3">إجراءات التقويم الاعتراضي ممكن تشمل</mark></p><ol><li><mark class="hl-class" data-pair="4">أولاً القلع التسلسلي وتوجيه الإطباق serial extraction</mark>. <mark class="hl-explain"><strong>شرح Serial extraction</strong><br>خطة مبرمجة نقلع بيها أسنان لبنية وبعدين دائمة بتسلسل زمني مدروس حتى نوجه طلعة الأسنان بأقواس الأسنان المزدحمة من وكت.</mark></li><li><mark class="hl-class" data-pair="5">ثانياً تعديل العضات المعكوسة اللي دا تتطور developing cross-bites</mark>.</li><li><mark class="hl-class" data-pair="6">ثالثاً السيطرة على العادات الفموية الغلط يعني تصحيح العادات الضارة مثل أ مص الإبهام thumb sucking ب دفع اللسان tongue thrusting ج التنفس من الحلك mouth breathing</mark>. <mark class="hl-explain"><strong>التأثير التشريحي للعادات الثلاث من الصفر</strong><br>مص الإبهام يدفع القواطع العلوية لكدام والسفلية لورا. دفع اللسان يزك اللسان بين الأسنان الأمامية بالبلع فيمنع العضة تنسد. التنفس من الحلك المزمن يجبر اللسان ينزل لكاع الفم فيفقد سقف الفك العلوي دعمه ويضيق قوس الأسنان العلوي من ضغط عضلات الخد.</mark></li><li><mark class="hl-class" data-pair="7">رابعاً البرد الجانبي للأسنان اللبنية حتى نسهل طلعة الأسنان الدائمية اللي بصفها</mark>.</li><li><mark class="hl-class" data-pair="8">خامساً اعتراض العلاقات الهيكلية المختلة interception of skeletal mal-relations</mark>.</li><li><mark class="hl-class" data-pair="9">سادساً استرجاع المسافة space regaining</mark>. <mark class="hl-explain"><strong>الفرق الدقيق عن حافظة المسافة</strong><br>بالوقائي نحط space maintainer قبل ما تضيع المسافة. أما بالاعتراضي فالمسافة ضاعت أصلاً من ورة زحف الأسنان اللي بصفها فنحط جهاز يرجع الأسنان الزاحفة لورا حتى نرجع الفراغ الضائع.</mark></li></ol>'
          },
          {
            enHtml:
              '<ol start="7"><li><mark class="hl-func" data-pair="1">7- Muscle exercises: Dentoalveolar structures are surrounded on sides by the soft tissue envelop made of orofacial musculature. Development and maintenance of normal occlusion depends on presence of normal oro-facial muscular balance. Muscle exercises help in improving aberrant muscle activity.</mark></li><li><mark class="hl-exam" data-pair="2">8- Removal of soft tissue and bony barriers: Removal of soft tissue and bony barrier is a surgical interceptive orthodontic procedure, which involves excision of the soft tissue and removal of bone, covering the crown of the unerupted. Tooth, to create the space so that the tooth can erupt without any hindrance.</mark> <mark class="hl-num" data-pair="3">The extent of soft tissue and bone removal should be such that the greatest diameter of the crown of the tooth should be able to easily emerge. The surgical wound is given a cement dressing for a period of two weeks.</mark></li></ol><p><mark class="hl-def" data-pair="4">Corrective treatment will be discussed later.</mark></p>',
            iqHtml:
              '<ol start="7"><li><mark class="hl-func" data-pair="1">سابعاً تمارين العضلات تراكيب الأسنان وعظم الفك المحيط بجذورها dentoalveolar structures محاطة من الصفاح بغلاف من الأنسجة الرخوة متكون من عضلات الفم والوجه orofacial musculature. وتطور وبقاء الإطباق الطبيعي يعتمد على وجود توازن عضلي فموي وجهي طبيعي وتمارين العضلات تساعد بتحسين النشاط العضلي الشاذ</mark>. <mark class="hl-explain"><strong>شرح Dentoalveolar structures و Orofacial musculature من الصفر</strong><br><strong>1 الاسم Dentoalveolar structures</strong><br>كلمة dento معناها الأسنان و alveolar معناها الحفر العظمية السطحية بالفك اللي تغرس بيها الجذور. يعني المصطلح يخص الأسنان ويا حافة العظم الحاضنة الها.<br><strong>2 الاسم Orofacial musculature</strong><br>كلمة oro معناها الفم و facial معناها الوجه. يعني عضلات الشفاه والخدود من برة وعضلات اللسان من جوة اللي تحيط بالأسنان من الصفحتين مثل غلاف يثبتها بالتوازن.</mark></li><li><mark class="hl-exam" data-pair="2">ثامناً شيل الحواجز اللثوية والعظمية. إزالة الحاجز اللثوي الرخو والعظمي هي إجراء تقويمي اعتراضي جراحي يتضمن قص النسيج الرخو وشيل العظم اللي مغطي تاج السن الما طالع حتى نفتح مجال ويطلع السن بدون أي عائق</mark>. <mark class="hl-num" data-pair="3">مدى قص اللثة وشيل العظم لازم يكون بقدر يخلي أكبر قطر لتاج السن greatest diameter يطلع بسهولة ونخلي فوق الجرح الجراحي ضماد إسمنتي cement dressing لمدة أسبوعين</mark>. <mark class="hl-explain"><strong>شرح Greatest diameter و Cement dressing من الصفر</strong><br>مرات اللثة الثخينة الليفية أو طبقة عظم خفيفة ما تنفتح فوك تاج سن دائمي جاهز يطلع. الجراح يقص هاي اللثة ويشيل العظم اللي مغطي التاج بفتحة أوسع من أكبر عرض أفقي لتاج السن حتى يعبر التاج بسهولة وما ينحبس من جديد. وبعدها نخلي ضماد جراحي إسمنتي cement dressing فوك الفتحة لمدة أسبوعين حتى يحمي الجرح ويمنع اللثة تلحم وتسد الطريق فوك السن مرة ثانية.</mark></li></ol><p><mark class="hl-def" data-pair="4">أما العلاج التصحيحي corrective treatment فراح نشرحه بعدين</mark>.</p>'
          }
        ],
        review: {
          simpleWay:
            'الفرق الجوهري <mark class="hl-diff">التوقيت</mark> الوقائي والإطباق سليم والاعتراضي بعد ما تطلع العلامات. وأشهر إجراءاته <mark class="hl-class">serial extraction و cross bites و العادات الثلاث و space regaining</mark> وشيل الحواجز بمقدار <mark class="hl-num">أكبر قطر للتاج وضماد أسبوعين</mark>',
          focusPoints: [
            'الفرق بين الوقائي والاعتراضي هو <mark class="hl-diff">التوقيت timing</mark> الوقائي على إطباق طبيعي تماماً والاعتراضي ويا علامات وأعراض سوء إطباق دا يتطور',
            'العادات الفموية الضارة الثلاث <mark class="hl-class">thumb sucking و tongue thrusting و mouth breathing</mark>',
            'تمارين العضلات ترجع توازن <mark class="hl-func">orofacial musculature</mark> المحيطة بالأسنان وعظم الفك الحاضن للجذور',
            'شيل الحواجز الجراحي يخلي <mark class="hl-num">greatest diameter للتاج</mark> يطلع وينحط <mark class="hl-num">cement dressing لمدة two weeks</mark>'
          ],
          terms: [
            {
              en: "Space regaining vs Space maintainer",
              iq: 'الحافظة وقائية قبل ما تضيع المسافة والمسترجعة اعتراضية بعد زحف الأسنان وضيق المسافة <mark class="hl-explain">الفرق بيناتهم يعتمد على مرحلة التدخل والتوقيت</mark>'
            },
            {
              en: "Cement dressing (2 weeks)",
              iq: 'ضماد جراحي إسمنتي ينحط فوك الجرح بعد كشف تاج السن الما طالع لمدة أسبوعين <mark class="hl-explain">يحمي الجرح ويمنع اللثة تنسد فوك التاج</mark>'
            }
          ],
          compare: {
            title: "التقويم الوقائي مقابل التقويم الاعتراضي",
            aLabel: "Preventive Orthodontics",
            aText: 'نسويه من تكون الأسنان والإطباق طبيعيين تماماً مثل <mark class="hl-class">space maintainers</mark> <mark class="hl-explain">حماية قبل ما تطلع المشكلة</mark>',
            bLabel: "Interceptive Orthodontics",
            bText: 'نسويه من توضح علامات وأعراض سوء إطباق دا يتطور مثل <mark class="hl-class">space regaining و serial extraction</mark> <mark class="hl-explain">اعتراض المشكلة أثناء تطورها</mark>'
          }
        }
      }
    ]
  },
  {
    pageNumber: 9,
    titleAr: "مخطط تسلسل التشخيص وتخطيط العلاج والمصادر العلمية",
    titleEn: "Diagnostic & Treatment Planning Flowchart & References",
    subtitle: "الصفحة 9 من 9 · Lecture 11 · أ.د. محمد ناهض الربيعي",
    topics: [
      {
        id: "p9-t1",
        indexLabel: "الموضوع 1 صفحة 9",
        titleEn: "Diagnostic Flowchart, Proffit Sequence & Lecture References",
        titleAr: "خريطة طريق التشخيص إلى خطة العلاج وفصل الأمراض عن التنموية والمصادر",
        simId: "p9-t1-studio",
        simMode: "shell",
        simTitle: "استوديو تشريحي تفاعلي 4 طبقات · محرك السيناريوهات",
        segments: [
          {
            enHtml:
              '<h4>Treatment Planning Sequence Diagram</h4><p><mark class="hl-class" data-pair="1">Data Collection: Interview, Clinical Exam, and Analysis of Tx Records feed into the DATA BASE.</mark> <mark class="hl-def" data-pair="2">The DATA BASE generates the Problem List = DIAGNOSIS alongside Positive Attributes.</mark> <mark class="hl-exam" data-pair="3">Pathology must be directed to Control before tx, while Positive Attributes are directed to maintain during tx.</mark> <mark class="hl-func" data-pair="4">From the Problem List = DIAGNOSIS, the sequence moves to Orthodontic Problems in PRIORITY ORDER, then Possible Solutions, then Patient-Parent Discussion, then Informed Consent, and finally the Treatment Plan.</mark></p>',
            iqHtml:
              '<h4>مخطط تسلسل تخطيط العلاج</h4><p><mark class="hl-class" data-pair="1">جمع البيانات يعني المقابلة الشخصية والفحص السريري وتحليل سجلات العلاج كلها تصب بقاعدة البيانات DATA BASE</mark>. <mark class="hl-explain"><strong>محتوى هاي الخطوة</strong><br>الأسئلة المباشرة للمريض وفحص الحلك والوجه وبعدين دراسة الأشعة والقوالب والصور الفوتوغرافية حتى تتجمع قاعدة بيانات كاملة للمريض.</mark> <mark class="hl-def" data-pair="2">قاعدة البيانات تطلع النا قائمة المشاكل اللي تساوي التشخيص DIAGNOSIS بصفها الصفات الإيجابية Positive Attributes</mark>. <mark class="hl-explain"><strong>شرح Positive Attributes</strong><br>هي الشغلات السليمة والمميزات الحلوة أو الوظيفية الموجودة عند المريض مثل تطابق خط نص الأسنان أو توازن عضلات الوجه أو صحة اللثة الزينة اللي لازم نحافظ عليها طول فترة التصحيح.</mark> <mark class="hl-exam" data-pair="3">الأمراض لازم تتوجه للسيطرة عليها قبل ما يبدي العلاج بينما الصفات الإيجابية تتوجه للحفاظ عليها أثناء العلاج</mark>. <mark class="hl-func" data-pair="4">ومن قائمة المشاكل اللي تساوي التشخيص يمشي التسلسل للمشاكل التقويمية بترتيب الأولوية وبعدين الحلول الممكنة وبعدين نقاش المريض والأهل وبعدين الموافقة المستنيرة وآخر شي خطة العلاج</mark>. <mark class="hl-explain"><strong>تسلسل الخطوات</strong><br>تجي الموافقة المستنيرة مباشرة بعد نقاش المريض والأهل وقبل اعتماد خطة العلاج التنفيذية.</mark></p>'
          },
          {
            enHtml:
              '<h4>Figure & References</h4><p><mark class="hl-exam" data-pair="1">Figure: As a final step in diagnosis, the patient’s problems related to pathologic conditions should be separated from the developmental problems so that the pathologic issues can be brought under control before orthodontic treatment begins.</mark> <mark class="hl-func" data-pair="2">The first step in treatment planning is placing the orthodontic problems in priority, and the treatment planning sequence follows (Proffit et al., 2025).</mark></p><h4>References:</h4><ol><li><mark class="hl-class" data-pair="3">1) Littlewood S, Mitchell L. An Introduction to Orthodontics. 5th ed, 2019.</mark></li><li><mark class="hl-class" data-pair="4">2) Phulari BS. Orthodontics: Principles and Practice. 2nd ed, 2017.</mark></li><li><mark class="hl-class" data-pair="5">3) Proffit et al. Contemporary Orthodontics. 7th ed, 2025.</mark></li></ol>',
            iqHtml:
              '<h4>الشكل التوضيحي والمصادر</h4><p><mark class="hl-exam" data-pair="1">الشكل التوضيحي كآخر خطوة بالتشخيص لازم نفصل مشاكل المريض المرتبطة بالحالات المرضية عن المشاكل التنموية حتى نكدر نسيطر على القضايا المرضية قبل ما يبدي علاج تقويم الأسنان</mark>. <mark class="hl-func" data-pair="2">وأول خطوة بتخطيط العلاج هي ترتيب المشاكل التقويمية حسب الأولوية وبعدها يمشي تسلسل تخطيط العلاج حسب مصدر Proffit et al 2025</mark>. <mark class="hl-explain"><strong>نقطة امتحان أساسية</strong><br>آخر خطوة بالتشخيص هي فصل المشاكل المرضية عن التنموية للسيطرة على المرض أما أول خطوة بتخطيط العلاج فهي ترتيب المشاكل التقويمية حسب الأولوية.</mark></p><h4>المصادر</h4><ol><li><mark class="hl-class" data-pair="3">المصدر الأول Littlewood S و Mitchell L كتاب An Introduction to Orthodontics الطبعة الخامسة سنة 2019</mark></li><li><mark class="hl-class" data-pair="4">المصدر الثاني Phulari BS كتاب Orthodontics Principles and Practice الطبعة الثانية سنة 2017</mark></li><li><mark class="hl-class" data-pair="5">المصدر الثالث Proffit et al كتاب Contemporary Orthodontics الطبعة السابعة سنة 2025</mark></li></ol>'
          }
        ],
        review: {
          simpleWay:
            'التسلسل القياسي يمشي من المقابلة والفحص والسجلات إلى <mark class="hl-def">DATA BASE</mark> وبعدين <mark class="hl-def">DIAGNOSIS</mark> وفصل <mark class="hl-exam">pathology للسيطرة قبل العلاج</mark> وأول خطوة بالتخطيط هي <mark class="hl-func">ترتيب المشاكل التقويمية بالأولوية</mark> وبعدين الحلول والنقاش والموافقة وبعدين خطة العلاج',
          focusPoints: [
            '<mark class="hl-exam">آخر خطوة بالتشخيص</mark> فصل المشاكل المرضية عن التنموية حتى نسيطر على المرض قبل ما يبدي التقويم',
            '<mark class="hl-func">أول خطوة بتخطيط العلاج</mark> ترتيب المشاكل التقويمية حسب الأولوية',
            'ترتيب الخطوات بعد الأولوية <mark class="hl-func">Possible Solutions وبعدين Patient-Parent Discussion وبعدين Informed Consent وبعدين Treatment Plan</mark>',
            'الصفات الإيجابية الـ <mark class="hl-exam">Positive Attributes</mark> نحافظ عليها طول فترة العلاج'
          ],
          terms: [
            {
              en: "DATA BASE",
              iq: 'قاعدة البيانات اللي تتجمع من المقابلة والفحص السريري وتحليل السجلات العلاجية <mark class="hl-explain">هي المصدر اللي تطلع منه قائمة المشاكل والصفات الإيجابية</mark>'
            },
            {
              en: "Positive Attributes",
              iq: 'الشغلات السليمة والصفات الزينة عند المريض اللي نحافظ عليها أثناء العلاج <mark class="hl-explain">حتى التقويم ما يخرب ميزة سليمة موجودة أصلاً</mark>'
            }
          ],
          compare: {
            title: "آخر خطوة بالتشخيص مقابل أول خطوة بتخطيط العلاج",
            aLabel: "الخطوة الأخيرة في التشخيص",
            aText: 'فصل المشاكل المرضية عن التنموية للسيطرة على الأمراض قبل ما يبدي التقويم <mark class="hl-explain">علاج الأمراض النشطة أول شي</mark>',
            bLabel: "الخطوة الأولى في تخطيط العلاج",
            bText: 'ترتيب المشاكل التقويمية التنموية بقائمة الأولوية وبعدين اقتراح الحلول الممكنة <mark class="hl-explain">بداية خطة التنفيذ</mark>'
          }
        }
      }
    ]
  }
];

const PAGE_REVIEWS = {
  1: {
    title: "مراجعة الصفحة 1 أساسيات تخطيط العلاج وقائمة المشاكل",
    simpleWay:
      'تخطيط العلاج أعقد جزء بالتقويم ويرتكز على <mark class="hl-exam">الجمالية وصحة الفم والوظيفة والثباتية</mark> ونفصل <mark class="hl-exam">الأمراض قبل التقويم</mark> عن <mark class="hl-class">المشاكل التنموية الستة</mark>',
    takeaways: [
      '<mark class="hl-def">Treatment planning</mark> يحتاج إتقان أخذ التاريخ المرضي والفحص والسجلات وفهم النمو والإطباق والأجهزة وفسيولوجيا حركة السن والانتكاس',
      'المشاكل تنقسم إلى <mark class="hl-exam">pathological</mark> مثل التسوس وأمراض الأنسجة الداعمة و <mark class="hl-class">developmental</mark> بستة أقسام',
      'لازم نناقش <mark class="hl-func">الخيارات الواقعية</mark> ومخاطر وفوائد كل خيار ومن ضمنها تأثير ترك العلاج نهائياً'
    ],
    traps: [
      'مهم وراد بالامتحان المحاور الأربعة للتخطيط Aesthetics و Oral health و Function و Stability',
      'مهم وراد بالامتحان الأمراض المرضية تتعالج أول شي قبل التقويم والتنموية تنحط بالأولوية ويا حل شكوى المريض',
      'مهم وراد بالامتحان الأقسام الستة لقائمة المشاكل التنموية تخلص بالمستويات الثلاثة transverse و anteroposterior و vertical'
    ]
  },
  2: {
    title: "مراجعة الصفحة 2 مخاوف المريض وجماليات الوجه وحالة 12 mm Overjet",
    simpleWay:
      'لا تبلش بعلاج إذا بقت <mark class="hl-exam">توقعات المريض مو واقعية</mark>. صف الأسنان وحدة ما يكفي للجمال. <mark class="hl-warn">proclination</mark> يسوي انتكاس وتآكل buccal plate و <mark class="hl-exam">retroclination</mark> يسطح الوجه',
    takeaways: [
      'رضا المريض مرتبط بعلاج الشغلة اللي تزعجه وإذا بقت توقعاته مستحيلة <mark class="hl-exam">لا تبلش بالعلاج</mark>',
      'مخاطر <mark class="hl-warn">proclination</mark> زيادة عدم الاستقرار ودفع الشفة للانتكاس واختراق <mark class="hl-warn">buccal plate</mark> وحدوث <mark class="hl-warn">bony dehiscence</mark>',
      'بحالة <mark class="hl-num">12 mm overjet</mark> ويا <mark class="hl-cause">retrognathic mandible</mark> سحب القواطع وحدها يسطح الوجه'
    ],
    traps: [
      'مهم وراد بالامتحان ممنوع المبالغة بـ retroclination العلوي ويا increased nasolabial angle و large nose و retrognathic mandible',
      'مهم وراد بالامتحان استجابة الأنسجة الرخوة لحركة الأسنان unpredictable بس السحب الجبير بوجود فك سفلي راجع يسطح الوجه'
    ]
  },
  3: {
    title: "مراجعة الصفحة 3 تحليل المسافة والخيارات الثلاثة للمشاكل الهيكلية",
    simpleWay:
      'نحسب الفراغ المطلوب بـ <mark class="hl-def">space analysis</mark> والمشاكل اللي تخص الأسنان أسهل من الهيكلية. الحلول الهيكلية <mark class="hl-class">تمويه أو تعديل نمو أو جراحة</mark> والأسهل دايماً <mark class="hl-exam">AP وبعدين عمودي وبعدين عرضي</mark>',
    takeaways: [
      '<mark class="hl-def">Space analysis</mark> يعتمد على الازدحام والفراغات وميلان القواطع وفرق حجم الأسنان',
      '<mark class="hl-def">Growth modification</mark> ينعرف بـ <mark class="hl-exam">dentofacial orthopaedics</mark> وما يفيد إلا ويا المرضى اللي بعدهم ينمون',
      '<mark class="hl-cause">Orthodontic-surgical</mark> لمكتملي النمو اللي عدهم مشاكل شديدة أو من التمويه يخرب جمال الوجه'
    ],
    traps: [
      'مهم وراد بالامتحان ترتيب السهولة بالتمويه وبتعديل النمو anteroposterior أسهل من vertical وبعدين transverse',
      'مهم وراد بالامتحان التمويه يقبل الاختلاف الهيكلي ويحرك الأسنان الأمامية إلى Class I'
    ]
  },
  4: {
    title: "مراجعة الصفحة 4 صحة الفم وقوس الأسنان السفلي وقوس الأسنان العلوي",
    simpleWay:
      'الأمراض النشطة قبل التقويم والتيجان بعده. التخطيط يرتكز على <mark class="hl-exam">lower labial segment</mark> وسر إطباق القواطع Class I هو <mark class="hl-exam">Class I canine relationship</mark>',
    takeaways: [
      'سوء نظافة الفم ويا الجهاز الثابت يسوي <mark class="hl-warn">enamel decalcifications و caries</mark> حول الحاصرات',
      '<mark class="hl-exam">Lower labial segment</mark> كاعدة بمنطقة استقرار نسبي بين اللسان والشفاه والخدود',
      'تقعيد <mark class="hl-func">maxillary canine</mark> بالخيال بـ Class I يحدد المسافة والحركة والجهاز والـ anchorage'
    ],
    traps: [
      'مهم وراد بالامتحان الأربع حالات لتقديم السفلي ازدحام خفيف و deep bite Class II div 2 ومص الإصبع وتقليل overjet جبير بدون جراحة',
      'مهم وراد بالامتحان حالتين لإرجاع السفلي تمويه Class III وعلاج bimaxillary dental proclination'
    ]
  },
  5: {
    title: "مراجعة الصفحة 5 الضروس والـ Anchorage والميكانيكية والتثبيت والعوامل 1 و 2",
    simpleWay:
      'مو شرط الضرس يصير Class I. الـ <mark class="hl-def">anchorage</mark> يقاوم رد الفعل العكسي. الميكانيكية تقلل الحاجة لتعاون المريض و<mark class="hl-exam">retention</mark> نناقشه من البداية',
    takeaways: [
      'ميكانيكية العلاج تطلع النتيجة بكفاءة وتتفادى المخاطر وتقلل <mark class="hl-func">compliance</mark> المريض',
      '<mark class="hl-diff">Simple tipping</mark> بالمتحرك بينما <mark class="hl-diff">complex movements</mark> بالثابت',
      'اللي عدهم اهتمام جمالي عالي يختارون <mark class="hl-cause">lingual أو ceramic appliances</mark>'
    ],
    traps: [
      'مهم وراد بالامتحان قلع علوي بس ينطي Class II molar وقلع سفلي بس ينطي Class III molar',
      'مهم وراد بالامتحان اللي ما يلتزم يلبس retainer لفترة طويلة ممكن ما يكون مناسب للعلاج'
    ]
  },
  6: {
    title: "مراجعة الصفحة 6 العوامل 3 إلى 7 والموافقة المستنيرة",
    simpleWay:
      'النمو يفيد بالثبات بس مرات يرجع ينتكس بحالات <mark class="hl-warn">Class III</mark>. الطبيب يختار <mark class="hl-exam">الجهاز الأنسب للحالة</mark> والموافقة المستنيرة بيها 5 عناصر وعمر <mark class="hl-num">16 سنة</mark>',
    takeaways: [
      'ضعف النظافة مرات يخلينا نستعمل جهاز متحرك بنتائج أقل مثالية وكلفة الثابت أعلى من المتحرك',
      'عناصر <mark class="hl-def">informed consent</mark> 5 سوء الإطباق والعلاج والبدائل والالتزام والمدة والكلفة',
      'الأصغر من 16 سنة يكدر يوافق إذا افتهم العملية كلها'
    ],
    traps: [
      'مهم وراد بالامتحان رجعة نمط النمو المو زين تسوي انتكاس خاصة بحالات Class III skeletal pattern',
      'مهم وراد بالامتحان إذا الأهل يريدون العلاج والطفل رافضه الأفضل ما نبلش ونأجل العلاج'
    ]
  },
  7: {
    title: "مراجعة الصفحة 7 ملخص المريض ومراحل الخطة والتقويم الوقائي من 1 إلى 8",
    simpleWay:
      'ننطي ملخص مكتوب للمطلوب من المريض ومراحل الخطة ثلاث <mark class="hl-class">وقائي واعتراضي وتصحيحي</mark> وبالوقائي نركز على <mark class="hl-exam">physiologic nipple</mark> والضرس الأول المحصور',
    takeaways: [
      'تثقيف الأهل يبدأ قبل الولادة بتغذية الأم الحامل وبعدين بعد الولادة بالرضاعة والنظافة وتجنب الرضاعة طول الليل',
      'الإجراءات 2 إلى 7 تشمل جدول التبديل والفقدان المبكر و ankylosis وبقاء اللبني مدة طويلة والأسنان الزائدة والعادات'
    ],
    traps: [
      'مهم وراد بالامتحان استعمال physiologic nipple مو الحلمة العادية حتى نقلد الشغل الطبيعي للرضاعة',
      'مهم وراد بالامتحان انحصار الضرس الدائمي الأول تحت crest of contour لسطح distal للثاني اللبني نمنعه بـ proximal stripping على mesial و distal للثاني اللبني'
    ]
  },
  8: {
    title: "مراجعة الصفحة 8 تتمة الوقائي من 9 إلى 11 والاعتراضي وإجراءاته الثمانية",
    simpleWay:
      'الفرق بين الوقائي والاعتراضي هو <mark class="hl-diff">التوقيت</mark>. طخة مبكرة تسوي <mark class="hl-exam">pseudo Class III</mark> وبالاعتراضي نعالج العادات والـ space regaining والجراحة بقدر <mark class="hl-num">أكبر قطر وضماد أسبوعين</mark>',
    takeaways: [
      'الوقائي ويا إطباق طبيعي تماماً بينما الاعتراضي ويا علامات وأعراض سوء إطباق دا يتطور',
      'الاعتراضي يشمل serial extraction و cross bites والعادات الثلاث و proximal stripping و space regaining و muscle exercises والجراحة'
    ],
    traps: [
      'مهم وراد بالامتحان occlusal prematurities من حشوة عالية أو ناقصة أو تآكل مو متساوي تسوي pseudo Class III وتتعالج بتعديل الحشوة و composite للتآكل',
      'مهم وراد بالامتحان كشف السن الما طالع جراحياً يشيل الأنسجة حتى يطلع greatest diameter للتاج ونخلي cement dressing لمدة two weeks'
    ]
  },
  9: {
    title: "مراجعة الصفحة 9 مخطط التشخيص والتخطيط والمصادر",
    simpleWay:
      'المقابلة والفحص والسجلات تصنع <mark class="hl-def">DATA BASE</mark> وبعدين <mark class="hl-def">DIAGNOSIS</mark> وفصل الأمراض قبل التقويم وبعدين <mark class="hl-func">ترتيب الأولويات</mark> فالحلول والنقاش والموافقة وبعدين خطة العلاج',
    takeaways: [
      '<mark class="hl-exam">Pathology</mark> تتوجه إلى Control before tx بينما <mark class="hl-func">Positive Attributes</mark> تنحفظ maintain during tx',
      'المصادر الثلاثة Littlewood و Mitchell 2019 و Phulari 2017 و Proffit et al 2025'
    ],
    traps: [
      'مهم وراد بالامتحان آخر خطوة بالتشخيص فصل المرضية عن التنموية وأول خطوة بالتخطيط ترتيب المشاكل التقويمية بالأولوية',
      'مهم وراد بالامتحان تسلسل التخطيط المضبوط حسب Proffit 2025 يخلص بـ Discussion وبعدين Informed Consent وبعدين Treatment Plan'
    ]
  }
};

const HIGH_YIELD_REVIEW = [
  {
    id: "hy-p1-1",
    page: 1,
    topicId: "p1-t1",
    sourcePair: 1,
    sourceKeywords: ["Aesthetics", "Oral health", "Function", "Stability"],
    isTrap: true,
    rankLabel: "مهم وراد بالامتحان",
    category: "أساسيات التخطيط",
    titleAr: "الأربعة مجالات الأساسية عند تخطيط علاج تقويم الأسنان",
    titleEn: "Four Essential Areas to Consider in Orthodontic Treatment Planning",
    enHtml:
      '<p><mark class="hl-exam" data-pair="1">When planning orthodontic treatment, the following areas need to be considered:</mark></p><ul><li><mark class="hl-func" data-pair="2">Aesthetics: should ensure a good aesthetic result, both facially and dentally</mark></li><li><mark class="hl-func" data-pair="3">Oral health: should not compromise dental health</mark></li><li><mark class="hl-func" data-pair="4">Function: should promote good function</mark></li><li><mark class="hl-func" data-pair="5">Stability: should produce as stable a result as possible</mark></li></ul>',
    iqHtml:
      '<p><mark class="hl-exam" data-pair="1">من نخطط لعلاج تقويم الأسنان لازم نخلي هاي المجالات بالحسبان</mark>. <mark class="hl-explain">مهم وراد بالامتحان يجي سؤال تعداد أو اختيار أي عنصر برة المحاور الأربعة</mark></p><ul><li><mark class="hl-func" data-pair="2">الجمالية لازم تضمن نتيجة حلوة ومرتبة على مستوى الوجه والأسنان سوية</mark></li><li><mark class="hl-func" data-pair="3">صحة الفم لازم ما تضر بصحة الأسنان واللثة</mark></li><li><mark class="hl-func" data-pair="4">الوظيفة لازم تعزز الوظيفة الزينة بالمضغ والإطباق</mark></li><li><mark class="hl-func" data-pair="5">الثباتية لازم تطلع نتيجة ثابتة كد ما نكدر</mark>. <mark class="hl-explain">المحاور الأربعة الأساسية Aesthetics و Oral health و Function و Stability</mark></li></ul>'
  },
  {
    id: "hy-p1-2",
    page: 1,
    topicId: "p1-t2",
    sourcePair: 3,
    sourceKeywords: ["Pathological problems", "Developmental problems"],
    isTrap: true,
    rankLabel: "مهم وراد بالامتحان",
    category: "قائمة المشاكل",
    titleAr: "الفرق بين المشاكل المرضية والمشاكل التنموية وأقسامها الستة",
    titleEn: "Pathological Problems vs Six-Section Developmental Problem List",
    enHtml:
      '<p><mark class="hl-exam" data-pair="1">Pathological problems: are problems related to disease, such as caries and periodontal disease that should be addressed before any orthodontic treatment is undertaken.</mark></p><p><mark class="hl-def" data-pair="2">Developmental problems: are those factors related to the malocclusion and make up the orthodontic problem list.</mark> <mark class="hl-class" data-pair="3">It can be classified into six sections: 1. The patient’s concerns, 2. Facial and smile aesthetics, 3. Alignment and symmetry within each arch, 4. Skeletal and dental relationships in the transverse plane, 5. Skeletal and dental relationships in the anteroposterior plane, 6. Skeletal and dental relationships in the vertical plane.</mark></p>',
    iqHtml:
      '<p><mark class="hl-exam" data-pair="1">المشاكل المرضية الها علاقة بالمرض مثل التسوس وأمراض الأنسجة الداعمة للأسنان ولازم تتعالج قبل ما نبلش بأي علاج تقويمي</mark>. <mark class="hl-explain">مهم وراد بالامتحان دايماً تتقدم المشاكل المرضية على المشاكل التنموية</mark></p><p><mark class="hl-def" data-pair="2">المشاكل التنموية هي العوامل المرتبطة بسوء الإطباق وتكون قائمة المشاكل التقويمية</mark>. <mark class="hl-class" data-pair="3">وتتصنف إلى ستة أقسام هي مخاوف المريض وجماليات الوجه والابتسامة والترتيب والتناسق داخل كل قوس أسنان والعلاقات الهيكلية وعلاقات الأسنان بالمستوى العرضي والمستوى الأمامي الخلفي والمستوى العمودي</mark>. <mark class="hl-explain">لا تخربط بين أقسام المشاكل التنموية الستة وبين المحاور الأربعة للتخطيط</mark></p>'
  },
  {
    id: "hy-p1-3",
    page: 1,
    topicId: "p1-t2",
    sourcePair: 4,
    sourceKeywords: ["effects of no treatment at all", "realistic options"],
    isTrap: false,
    rankLabel: "أخلاقي ومهم",
    category: "أهداف العلاج",
    titleAr: "واجب مناقشة الخيارات الواقعية ومخاطر ترك العلاج نهائياً",
    titleEn: "Discussing Realistic Options Including Effects of No Treatment",
    enHtml:
      '<p><mark class="hl-cause" data-pair="1">There is often more than one treatment plan possible for each patient.</mark> <mark class="hl-func" data-pair="2">The clinician must discuss the realistic options available to the patient, explaining the risks and benefits of each approach, including the effects of no treatment at all.</mark></p>',
    iqHtml:
      '<p><mark class="hl-cause" data-pair="1">غالباً اكو أكثر من خطة علاج وحدة ممكنة لكل مريض</mark>. <mark class="hl-func" data-pair="2">لازم الطبيب يناقش الخيارات الواقعية الموجودة ويا المريض ويشرح مخاطر وفوائد كل طريقة ومن ضمنها تأثيرات عدم العلاج نهائياً</mark>. <mark class="hl-explain">مهم وراد بالامتحان لازم نشرح خيار عدم العلاج حتى يفتهم المريض شراح يصير إذا عاف الحالة</mark></p>'
  },
  {
    id: "hy-p2-1",
    page: 2,
    topicId: "p2-t1",
    sourcePair: 7,
    sourceKeywords: ["unrealistic", "not be undertaken"],
    isTrap: true,
    rankLabel: "مهم وراد بالامتحان",
    category: "مخاوف المريض",
    titleAr: "القاعدة الحاسمة عند إصرار المريض على توقعات غير واقعية",
    titleEn: "When Patient Expectations Remain Unrealistic",
    enHtml:
      '<p><mark class="hl-warn" data-pair="1">However, occasionally the patient’s perception of their problem or expectations may be unrealistic.</mark> <mark class="hl-func" data-pair="2">The role of the orthodontist is then to counsel the patient carefully to explain what can or cannot be achieved.</mark> <mark class="hl-exam" data-pair="3">If the patient’s expectations are unrealistic, then treatment should not be undertaken.</mark></p>',
    iqHtml:
      '<p><mark class="hl-warn" data-pair="1">مرات يكون فهم المريض لمشكلته أو توقعاته مو واقعية</mark>. <mark class="hl-func" data-pair="2">دور طبيب التقويم وكتها إنه ينصح المريض ويفهمه بعناية شنو نكدر نحققه وشنو ما نكدر نحققه</mark>. <mark class="hl-exam" data-pair="3">وإذا بقت توقعات المريض مو واقعية فلازم ما نبدي بالعلاج نهائياً</mark>. <mark class="hl-explain">مهم وراد بالامتحان لا تباشر بالعلاج إذا التوقعات مستحيلة بايولوجياً</mark></p>'
  },
  {
    id: "hy-p2-2",
    page: 2,
    topicId: "p2-t2",
    sourcePair: 5,
    sourceKeywords: ["instability", "buccal plate", "bony dehiscence"],
    isTrap: true,
    rankLabel: "مهم وراد بالامتحان",
    category: "جماليات الوجه",
    titleAr: "الخطران الأساسيان عند إمالة القواطع للأمام والتوسيع الزائد",
    titleEn: "Two Potential Risks of Excess Proclination and Expansion",
    enHtml:
      '<p><mark class="hl-warn" data-pair="1">Firstly, proclination of incisors may move the teeth into areas of increased instability, with a tendency for the lips and cheeks to push the teeth back and cause relapse.</mark> <mark class="hl-warn" data-pair="2">Secondly, excess expansion and proclination may lead to teeth perforating the buccal plate, causing bony dehiscence and possibly compromising future periodontal health.</mark></p>',
    iqHtml:
      '<p><mark class="hl-warn" data-pair="1">أولاً إمالة القواطع لكدام ممكن تودي الأسنان لمناطق عدم استقرار زايدة ويا ميل الشفاه والخدود إنها تدفع الأسنان لورا وتسوي انتكاس</mark>. <mark class="hl-warn" data-pair="2">ثانياً التوسيع والإمالة لكدام الزايدين ممكن يخلون الأسنان تخترق الصفيحة العظمية الخدية buccal plate وتسوي انكشاف عظمي bony dehiscence وممكن تضر صحة اللثة والأنسجة الداعمة بالمستقبل</mark>. <mark class="hl-explain">مهم وراد بالامتحان حفظ النتيجتين عدم استقرار وانتكاس وثانياً اختراق buccal plate وحدوث bony dehiscence</mark></p>'
  },
  {
    id: "hy-p2-3",
    page: 2,
    topicId: "p2-t2",
    sourcePair: 7,
    sourceKeywords: ["retroclination", "nasolabial angle", "large nose", "retrognathic mandible"],
    isTrap: true,
    rankLabel: "مهم وراد بالامتحان",
    category: "جماليات الوجه",
    titleAr: "موانع الإفراط في إرجاع القواطع العلوية الثلاثة وحالة 12 ملم",
    titleEn: "Contraindications to Excess Upper Retroclination & 12 mm Overjet Case",
    enHtml:
      '<p><mark class="hl-exam" data-pair="1">However, care must be taken in cases where excessive retroclination of the upper labial segment is being considered, to avoid flattening of the facial profile. This would be particularly contraindicated in patients with an increased nasolabial angle, large nose, and retrognathic mandible.</mark> <mark class="hl-num" data-pair="2">Patient presented with a markedly increased overjet of 12 mm.</mark> <mark class="hl-warn" data-pair="3">Reducing the overjet by reduction of the incisors alone would unfavourably flatten the facial profile.</mark></p>',
    iqHtml:
      '<p><mark class="hl-exam" data-pair="1">لازم ننتبه زين من نفكر نرجع الجزء الشفوي العلوي لورا بشكل مبالغ بيه حتى نتجنب تسطح ملامح الوجه الجانبية وهذا يكون ممنوع خصوصاً ويا المرضى اللي عدهم زاوية nasolabial angle مفتوحة وخشم جبير وفك سفلي راجع retrognathic mandible</mark>. <mark class="hl-num" data-pair="2">اجانا المريض وعنده زيادة واضحة بالـ overjet مقدارها 12 ملم</mark>. <mark class="hl-warn" data-pair="3">تقليل البروز بترجيع القواطع وحدها راح يسطح ملامح الوجه الجانبية بشكل مو حلو</mark>. <mark class="hl-explain">مهم وراد بالامتحان الموانع الثلاثة لترجيع القواطع العلوية زاوية أنفية شفوية متسعة وخشم جبير وفك سفلي راجع</mark></p>'
  },
  {
    id: "hy-p3-1",
    page: 3,
    topicId: "p3-t1",
    sourcePair: 3,
    sourceKeywords: ["space analysis", "crowding", "tooth size discrepancies"],
    isTrap: false,
    rankLabel: "مصطلح أساسي",
    category: "تحليل قوس الأسنان",
    titleAr: "تعريف تحليل المسافة Space Analysis وعناصره الأربعة",
    titleEn: "Space Analysis Definition and Evaluated Parameters",
    enHtml:
      '<p><mark class="hl-func" data-pair="1">The amount of crowding or spacing in each arch needs to be assessed, as well as the inclination of the upper and lower incisors and any tooth size discrepancies identified.</mark> <mark class="hl-def" data-pair="2">The process of determining the amount of space required is called ‘space analysis’.</mark></p>',
    iqHtml:
      '<p><mark class="hl-func" data-pair="1">لازم نقيم مقدار الازدحام أو الفراغات بكل قوس أسنان وهم ميلان القواطع العلوية والسفلية ونحدد أي اختلافات بأحجام الأسنان</mark>. <mark class="hl-def" data-pair="2">عملية تحديد مقدار المسافة المطلوبة اسمها تحليل المسافة space analysis</mark>. <mark class="hl-explain">مهم وراد بالامتحان بالتعاريف وتعداد العوامل الأربعة الداخلة بحساب المسافة</mark></p>'
  },
  {
    id: "hy-p3-2",
    page: 3,
    topicId: "p3-t2",
    sourcePair: 4,
    sourceKeywords: ["Orthodontic camouflage", "anteroposterior", "vertical", "transverse"],
    isTrap: true,
    rankLabel: "مهم وراد بالامتحان",
    category: "المشاكل الهيكلية",
    titleAr: "ترتيب سهولة التمويه وتعديل النمو بالأبعاد الثلاثة",
    titleEn: "Difficulty Hierarchy in Camouflage and Growth Modification",
    enHtml:
      '<p><mark class="hl-exam" data-pair="1">It is easier to camouflage anteroposterior skeletal problems than vertical problems, which in turn are easier to camouflage than transverse problems.</mark> <mark class="hl-exam" data-pair="2">Most growth modification is used to correct anteroposterior discrepancies as it is harder to make changes in the vertical dimension and even more difficult to alter transverse skeletal discrepancies.</mark></p>',
    iqHtml:
      '<p><mark class="hl-exam" data-pair="1">أسهل نموه المشاكل الهيكلية الأمامية الخلفية anteroposterior مقارنة بالمشاكل العمودية vertical واللي هي بدورها أسهل بالتمويه من المشاكل العرضية transverse</mark>. <mark class="hl-exam" data-pair="2">أغلب تعديل النمو نستعمله حتى نعدل الفروقات الأمامية الخلفية لأن التغيير بالبعد العمودي أصعب وتغيير الفروقات الهيكلية العرضية أصعب بهواية</mark>. <mark class="hl-explain">مهم وراد بالامتحان الترتيب متطابق بـ camouflage وبـ growth modification الأمامي الخلفي أسهل من العمودي وأسهل من العرضي</mark></p>'
  },
  {
    id: "hy-p3-3",
    page: 3,
    topicId: "p3-t2",
    sourcePair: 1,
    sourceKeywords: ["dentofacial orthopaedics", "growing patients", "fully grown"],
    isTrap: true,
    rankLabel: "مهم وراد بالامتحان",
    category: "خيارات الهيكل العظمي",
    titleAr: "تعديل النمو للنامين فقط مقابل الجراحة لمكتملي النمو",
    titleEn: "Growth Modification (Dentofacial Orthopaedics) vs Surgical Treatment",
    enHtml:
      '<p><mark class="hl-def" data-pair="1">Growth modification: This type of treatment is also known as dentofacial orthopaedics, and is only possible in growing patients.</mark> <mark class="hl-cause" data-pair="2">Orthodontic-surgical treatment is undertaken on patients who are fully grown, and for patients with severe skeletal or very severe dento-alveolar problems, who are beyond the scope of orthodontics alone, or if the patient is too old for growth modification and camouflage would produce a compromised facial result.</mark></p>',
    iqHtml:
      '<p><mark class="hl-def" data-pair="1">تعديل النمو ينعرف هم بتقويم عظام الوجه والفكين dentofacial orthopaedics ويصير بس ويا المرضى اللي بعدهم بمرحلة النمو</mark>. <mark class="hl-cause" data-pair="2">العلاج التقويمي الجراحي نسويه للمرضى اللي خلص نموهم وللمرضى اللي عدهم مشاكل هيكلية شديدة أو مشاكل شديدة جداً بالأسنان وعظم الفك المحيط بالجذور اللي تعبر قدرة التقويم وحده أو إذا المريض كبير على تعديل النمو والتمويه راح يطلع نتيجة وجه مو حلوة</mark>. <mark class="hl-explain">مهم وراد بالامتحان المرادف العلمي dentofacial orthopaedics وشرط استمرار النمو</mark></p>'
  },
  {
    id: "hy-p4-1",
    page: 4,
    topicId: "p4-t1",
    sourcePair: 3,
    sourceKeywords: ["definitive restorations", "active disease", "enamel decalcifications"],
    isTrap: true,
    rankLabel: "مهم وراد بالامتحان",
    category: "صحة الفم",
    titleAr: "توقيت التركيبات النهائية مقابل علاج الأمراض النشطة ومخاطر الإهمال",
    titleEn: "Timing of Definitive Restorations vs Active Disease & Decalcification Risk",
    enHtml:
      '<p><mark class="hl-diff" data-pair="1">While definitive restorations, such as crowns and bridges, may be placed after alignment of the teeth, all active disease must be fully treated before beginning any orthodontic treatment.</mark> <mark class="hl-warn" data-pair="2">Poor oral hygiene brings a greater risk of inducing either enamel decalcifications or caries around the fixed appliance brackets.</mark></p>',
    iqHtml:
      '<p><mark class="hl-diff" data-pair="1">بينما نكدر نخلي الترميمات النهائية مثل التيجان والجسور بعد ما نرتب الأسنان لازم نعالج كل الأمراض النشطة بالكامل قبل ما نبلش بأي علاج تقويمي</mark>. <mark class="hl-warn" data-pair="2">سوء نظافة الفم يجيب خطر جبير يسوي زوال تكلس المينا enamel decalcifications أو تسوس حول حاصرات الجهاز الثابت</mark>. <mark class="hl-explain">مهم وراد بالامتحان علاج المرض النشط قبل التقويم والترميمات النهائية التجميلية بعد رصف الأسنان</mark></p>'
  },
  {
    id: "hy-p4-2",
    page: 4,
    topicId: "p4-t1",
    sourcePair: 1,
    sourceKeywords: ["lower labial segment", "relative stability", "tongue"],
    isTrap: true,
    rankLabel: "مهم وراد بالامتحان",
    category: "قوس الأسنان السفلي",
    titleAr: "ارتكاز التخطيط على القواطع السفلية ومنطقة الاستقرار النسبي",
    titleEn: "Lower Labial Segment as Foundation & Neutral Zone Stability",
    enHtml:
      '<p><mark class="hl-exam" data-pair="1">Traditionally, treatment planning has been based around the lower labial segment.</mark> <mark class="hl-cause" data-pair="2">In most cases it is advisable to maintain the current position of the lower labial segment because it is positioned in an area of relative stability between the tongue lingually, and the lips and cheeks labially and buccally.</mark> <mark class="hl-warn" data-pair="3">Any excessive movement of the lower labial segment would increase the risk of relapse.</mark></p>',
    iqHtml:
      '<p><mark class="hl-exam" data-pair="1">تقليدياً تخطيط العلاج يرتكز حول الجزء الأمامي الشفوي السفلي lower labial segment</mark>. <mark class="hl-cause" data-pair="2">بأغلب الحالات ننصح نبقي هذا الجزء بمكانه الحالي لأنه كاعد بمنطقة استقرار نسبي بين اللسان من جهة اللسان والشفاه والخدود من جهة الشفة والخد</mark>. <mark class="hl-warn" data-pair="3">أي تحريك زايد للجزء الأمامي الشفوي السفلي راح يزيد خطر الانتكاس</mark>. <mark class="hl-explain">مهم وراد بالامتحان قوس الأسنان السفلي هو القاعدة اللي نخطط حولها باقي الإطباق</mark></p>'
  },
  {
    id: "hy-p4-3",
    page: 4,
    topicId: "p4-t1",
    sourcePair: 2,
    sourceKeywords: ["procline the lower incisors", "Class II div 2", "digit-sucking", "retroclined"],
    isTrap: true,
    rankLabel: "مهم وراد بالامتحان",
    category: "استثناءات السفلي",
    titleAr: "الأربع حالات لتقديم القواطع السفلية وحالتا إرجاعها",
    titleEn: "Indications to Procline (4) vs Retrocline (2) Lower Incisors",
    enHtml:
      '<p><mark class="hl-exam" data-pair="1">Appropriate to procline lower incisors: 1) Mild lower anterior crowding cases, 2) Deep bite cases, particularly Class II div 2, 3) Patients who had a digit-sucking habit, 4) To prevent unfavorable profile changes in reduction of large overjet when surgery is not indicated or declined.</mark> <mark class="hl-class" data-pair="2">Lower incisors can also be retroclined to camouflage a Class III malocclusion, or in the treatment of bimaxillary dental proclination.</mark></p>',
    iqHtml:
      '<p><mark class="hl-exam" data-pair="1">الحالات المناسبة حتى نميل القواطع السفلية لكدام أربع حالات الازدحام الأمامي السفلي الخفيف وحالات العضة العميقة وخصوصاً الصنف الثاني القسم الثاني Class II div 2 والمرضى اللي كانت عدهم عادة مص الإصبع وحتى نمنع تغيرات مو حلوة بالوجه من نقلل بروز أفقي جبير وكت ما تكون الجراحة مو مطلوبة أو مرفوضة</mark>. <mark class="hl-class" data-pair="2">ونكدر هم نرجع القواطع السفلية لورا حتى نموه سوء إطباق الصنف الثالث Class III أو بعلاج بروز الأسنان بالفكين bimaxillary dental proclination</mark>. <mark class="hl-explain">مهم وراد بالامتحان حفظ الحالات الأربع لتقديم القواطع السفلية والحالتين لترجيعها لورا</mark></p>'
  },
  {
    id: "hy-p4-4",
    page: 4,
    topicId: "p4-t2",
    sourcePair: 2,
    sourceKeywords: ["Class I incisor relationship", "canines", "anchorage requirements"],
    isTrap: true,
    rankLabel: "مهم وراد بالامتحان",
    category: "قوس الأسنان العلوي",
    titleAr: "سر الوصول لقواطع Class I عبر الأنياب وفوائد التموضع الذهني للناب",
    titleEn: "Canine Class I Secret & Mental Repositioning Planning",
    enHtml:
      '<p><mark class="hl-exam" data-pair="1">The secret to achieving a Class I incisor relationship is to get the canines into a Class I relationship.</mark> <mark class="hl-cause" data-pair="2">Mentally repositioning the maxillary canine into Class I with the lower canine gives an idea of space required, distance upper canine moves, type of movement, type of appliance required, and anchorage requirements.</mark></p>',
    iqHtml:
      '<p><mark class="hl-exam" data-pair="1">السر حتى نوصل لعلاقة قواطع من الصنف الأول Class I هو إن نخلي الأنياب تقعد بعلاقة الصنف الأول Class I</mark>. <mark class="hl-cause" data-pair="2">تحريك الناب العلوي بالخيال لعلاقة Class I ويا الناب السفلي ينطينا فكرة عن المسافة المطلوبة والمسافة اللي يتحركها الناب العلوي ونوع الحركة ونوع الجهاز المطلوب ومتطلبات الدعم الميكانيكي anchorage</mark>. <mark class="hl-explain">مهم وراد بالامتحان الناب هو المفتاح الهندسي لتصميم الجهاز والدعم الميكانيكي</mark></p>'
  },
  {
    id: "hy-p5-1",
    page: 5,
    topicId: "p5-t1",
    sourcePair: 2,
    sourceKeywords: ["Class II relationship", "Class III relationship", "extracted in the upper"],
    isTrap: true,
    rankLabel: "مهم وراد بالامتحان",
    category: "الجزء الخلفي",
    titleAr: "تأثير قلع الأسنان بفك واحد على علاقة الضروس النهائية",
    titleEn: "Single-Arch Extraction Effect on Final Molar Relationship",
    enHtml:
      '<p><mark class="hl-diff" data-pair="1">Although the aim is usually to obtain a Class I canine relationship, it is not necessary to always have a Class I molar relationship.</mark> <mark class="hl-exam" data-pair="2">If teeth are extracted in the upper arch, but not in the lower, the molars will be in a Class II relationship. If teeth are extracted in the lower arch but not in the upper, the molars will be in a Class III relationship.</mark></p>',
    iqHtml:
      '<p><mark class="hl-diff" data-pair="1">رغم إن الهدف بالعادة هو نحصل علاقة أنياب Class I بس مو ضروري دايماً تكون الضروس الخلفية بعلاقة Class I</mark>. <mark class="hl-exam" data-pair="2">إذا انقلعت أسنان بقوس الأسنان العلوي بس مو بالسفلي فالضروس راح تصير بعلاقة Class II وإذا انقلعت أسنان بقوس الأسنان السفلي بس مو بالعلوي فالضروس راح تصير بعلاقة Class III</mark>. <mark class="hl-explain">مهم وراد بالامتحان القلع بفك واحد بس يغير علاقة الضروس الخلفية</mark></p>'
  },
  {
    id: "hy-p5-2",
    page: 5,
    topicId: "p5-t1",
    sourcePair: 3,
    sourceKeywords: ["Anchorage", "equal and opposite reaction", "compliance", "retention"],
    isTrap: false,
    rankLabel: "أساسي بالعيادة",
    category: "الميكانيكية والتثبيت",
    titleAr: "تعريف Anchorage وأهداف الميكانيكية والتثبيت من البداية",
    titleEn: "Anchorage Definition, Mechanics Goals & Early Retention Planning",
    enHtml:
      '<p><mark class="hl-def" data-pair="1">Anchorage planning is about resisting unwanted tooth movement.</mark> <mark class="hl-func" data-pair="2">Mechanics should produce the result efficiently and predictably, avoid risks or undesirable side effects, and minimize compliance required from the patient.</mark> <mark class="hl-exam" data-pair="3">Retention must be considered, planned for, and discussed at the beginning of treatment; patients unwilling or unable to commit to safe long-term wearing of retainers may not be suitable for treatment.</mark></p>',
    iqHtml:
      '<p><mark class="hl-def" data-pair="1">تخطيط الـ anchorage معناه مقاومة حركة الأسنان اللي ما نريدها تتحرك</mark>. <mark class="hl-func" data-pair="2">الميكانيكية لازم تطلع النتيجة بكفاءة وبشكل مضمون نتوقعه وتتفادى المخاطر والآثار الجانبية المو زينة وتقلل التعاون المطلوب من المريض</mark>. <mark class="hl-exam" data-pair="3">التثبيت لازم ينحط بالحسبان ونخططله ونناقشه من بداية العلاج والمرضى اللي ما يريدون أو ما يكدرون يلتزمون بلبس المثبتات بأمان لمدة طويلة ممكن ما يكونون مناسبين للعلاج</mark>. <mark class="hl-explain">مهم وراد بالامتحان الميكانيكية تقلل الاعتماد على تعاون المريض والتثبيت شرط نناقشه قبل ما نبلش</mark></p>'
  },
  {
    id: "hy-p5-3",
    page: 5,
    topicId: "p5-t2",
    sourcePair: 2,
    sourceKeywords: ["Simple tipping", "fixed orthodontic appliances", "lingual appliances"],
    isTrap: true,
    rankLabel: "مهم وراد بالامتحان",
    category: "اختيار الجهاز",
    titleAr: "الفرق بين الجهاز المتحرك والثابت والأجهزة التجميلية",
    titleEn: "Removable vs Fixed vs Lingual and Ceramic Appliances",
    enHtml:
      '<p><mark class="hl-diff" data-pair="1">Simple tipping movements can be achieved using removable appliances. If multiple, complex tooth movements are desired, it is advisable to use one of the available fixed orthodontic appliances.</mark> <mark class="hl-cause" data-pair="2">Patients highly concerned about esthetics where labial appliances are not an option may desire lingual appliances or ceramic appliances.</mark></p>',
    iqHtml:
      '<p><mark class="hl-diff" data-pair="1">حركات الإمالة البسيطة نكدر نسويها بالأجهزة المتحركة بس إذا نريد حركات أسنان متعددة ومعقدة فالأفضل نستعمل واحد من أجهزة التقويم الثابتة المتوفرة</mark>. <mark class="hl-cause" data-pair="2">المرضى المهتمين كلش بالجمالية وما يريدون أجهزة شفوية ظاهرة ممكن يفضلون الأجهزة اللسانية المخفية lingual appliances أو الأجهزة الخزفية ceramic appliances</mark>. <mark class="hl-explain">مهم وراد بالامتحان حدود الجهاز المتحرك بس للإمالة البسيطة simple tipping</mark></p>'
  },
  {
    id: "hy-p6-1",
    page: 6,
    topicId: "p6-t1",
    sourcePair: 3,
    sourceKeywords: ["Class III skeletal pattern", "appropriate for the particular case"],
    isTrap: true,
    rankLabel: "مهم وراد بالامتحان",
    category: "عوامل الخطة",
    titleAr: "انتكاس النمو في الصنف الثالث الهيكلي وواجب الطبيب تجاه الجهاز",
    titleEn: "Unfavorable Growth Relapse in Class III & Clinician Appliance Duty",
    enHtml:
      '<p><mark class="hl-warn" data-pair="1">The return of unfavorable growth pattern following completion of treatment can result in relapse, especially true for Class III skeletal pattern cases.</mark> <mark class="hl-exam" data-pair="2">It is the duty of the clinician to choose an appliance that is appropriate for the particular case and not just appropriate for the clinician.</mark></p>',
    iqHtml:
      '<p><mark class="hl-warn" data-pair="1">رجعة نمط نمو مو مرغوب بعد ما يخلص العلاج ممكن تسوي انتكاس وهذا يصير بشكل خاص بحالات النمط الهيكلي من الصنف الثالث Class III skeletal pattern</mark>. <mark class="hl-exam" data-pair="2">ومن واجب الطبيب يختار الجهاز المناسب لهذي الحالة بالذات مو بس الجهاز السهل أو المناسب للطبيب</mark>. <mark class="hl-explain">مهم وراد بالامتحان حالات Class III أكثر عرضة للانتكاس بسبب استمرار نمو الفك السفلي</mark></p>'
  },
  {
    id: "hy-p6-2",
    page: 6,
    topicId: "p6-t2",
    sourcePair: 7,
    sourceKeywords: ["16 years", "Malocclusion", "parent wants the treatment"],
    isTrap: true,
    rankLabel: "مهم وراد بالامتحان",
    category: "الموافقة المستنيرة",
    titleAr: "العناصر الخمسة للموافقة المستنيرة وعمر 16 سنة ورفض الطفل",
    titleEn: "5 Informed Consent Elements, Age 16 Competence & Child Refusal",
    enHtml:
      '<p><mark class="hl-class" data-pair="1">Informed consent covers: Malocclusion, Proposed treatment and alternatives, Commitment required, Duration of treatment, Cost implications.</mark> <mark class="hl-num" data-pair="2">Patients who are 16 years or older are presumed to have competence to give consent for themselves; younger patients can give consent provided they fully understand the process.</mark> <mark class="hl-exam" data-pair="3">If the parent wants the treatment, but the child does not—then it is best not to proceed and delay until they are totally committed.</mark></p>',
    iqHtml:
      '<p><mark class="hl-class" data-pair="1">الموافقة المستنيرة تغطي خمس عناصر هي سوء الإطباق والعلاج المقترح والبدائل والالتزام المطلوب ومدة العلاج والتبعات المالية</mark>. <mark class="hl-num" data-pair="2">المرضى اللي عمرهم 16 سنة وفوك نفترض عدهم الأهلية حتى ينطون الموافقة بنفسهم والأصغر بالعمر يكدرون يوافقون بشرط يفتهمون العملية كلها</mark>. <mark class="hl-exam" data-pair="3">وإذا الأهل يريدون العلاج بس الطفل ما يريده فالأحسن ما نكمل ونأجل حتى يصير ملتزم بالكامل</mark>. <mark class="hl-explain">مهم وراد بالامتحان الرقم 16 سنة وموقف رفض الطفل رغم رغبة الأهل</mark></p>'
  },
  {
    id: "hy-p7-1",
    page: 7,
    topicId: "p7-t1",
    sourcePair: 3,
    sourceKeywords: ["Preventive Orthodontics", "Interceptive Orthodontics", "Corrective Orthodontics"],
    isTrap: false,
    rankLabel: "هيكل المنهج",
    category: "مراحل العلاج",
    titleAr: "ملخص واجبات المريض ومراحل خطة علاج التقويم الثلاث",
    titleEn: "Patient Commitment Summary & 3 Phases of Orthodontic Plan",
    enHtml:
      '<p><mark class="hl-func" data-pair="1">Give the patient a summary of oral hygiene, diet, attendance, headgear wear, turning expansion screws, elastic wear, and specific risks.</mark> <mark class="hl-class" data-pair="2">Orthodontic treatment plan phases: 1- Preventive Orthodontics, 2- Interceptive Orthodontics, 3- Corrective Orthodontics.</mark></p>',
    iqHtml:
      '<p><mark class="hl-func" data-pair="1">ننطي للمريض ملخص عن نظافة الفم والأكل والحضور المنتظم ولبس headgear وتدوير براغي التوسيع expansion screws ولبس المطاط elastic wear والمخاطر الخاصة</mark>. <mark class="hl-class" data-pair="2">مراحل خطة علاج تقويم الأسنان ثلاث هي التقويم الوقائي والتقويم الاعتراضي والتقويم التصحيحي</mark>. <mark class="hl-explain">أساسيات التنظيم السريري لمراحل العلاج التقويمي الثلاث</mark></p>'
  },
  {
    id: "hy-p7-2",
    page: 7,
    topicId: "p7-t2",
    sourcePair: 3,
    sourceKeywords: ["physiologic nipple", "avoid nursing during all the night"],
    isTrap: true,
    rankLabel: "مهم وراد بالامتحان",
    category: "التقويم الوقائي",
    titleAr: "الحلمة الفسيولوجية وتوعية الأم قبل الولادة وتجنب رضاعة الليل",
    titleEn: "Parent Education, Physiologic Nipple & Night Nursing Prevention",
    enHtml:
      '<p><mark class="hl-class" data-pair="1">Parent education begins before birth with expecting mother nutrition.</mark> <mark class="hl-exam" data-pair="2">If bottle fed, advise use of physiologic nipple (designed to permit suckling of milk resembling breastfeeding functional activity) and not the conventional nipple.</mark> <mark class="hl-warn" data-pair="3">Educate parents to maintain oral hygiene and avoid nursing during all the night.</mark></p>',
    iqHtml:
      '<p><mark class="hl-class" data-pair="1">تثقيف الأهل يبدأ قبل الولادة بتغذية الأم الحامل</mark>. <mark class="hl-exam" data-pair="2">وإذا الرضاعة بالممة فننصح يستعملون الحلمة الفسيولوجية physiologic nipple المصممة حتى تقلد الشغل الوظيفي للرضاعة الطبيعية مو الحلمة العادية</mark>. <mark class="hl-warn" data-pair="3">ونوعي الأهل يحافظون على نظافة الفم ويتجنبون الرضاعة طول الليل</mark>. <mark class="hl-explain">مهم وراد بالامتحان الحلمة الفسيولوجية تنشط عضلات الحلك مثل الرضاعة الطبيعية</mark></p>'
  },
  {
    id: "hy-p7-3",
    page: 7,
    topicId: "p7-t2",
    sourcePair: 11,
    sourceKeywords: ["deeply locked", "crest of contour", "mesial and distal"],
    isTrap: true,
    rankLabel: "مهم وراد بالامتحان",
    category: "التقويم الوقائي",
    titleAr: "معالجة انحصار الضرس الدائمي الأول تحت الضرس اللبني الثاني",
    titleEn: "Management of Deeply Locked First Permanent Molar",
    enHtml:
      '<p><mark class="hl-exam" data-pair="1">Occasionally, the first permanent molar may get deeply locked under the crest of contour of the distal surface of deciduous second molar due to distal inclination of the latter tooth. To Prevent that: Re approximation /proximal stripping to a certain extent on mesial and distal surface of second deciduous molar will guide the eruption of deeply locked first permanent molar.</mark></p>',
    iqHtml:
      '<p><mark class="hl-exam" data-pair="1">مرات ينحصر الضرس الدائمي الأول لجوه تحت أبرز تحدب crest of contour للسطح الخلفي distal للضرس اللبني الثاني بسبب ميلانه لورا وحتى نمنع هذا نسوي إعادة تقريب أو برد جانبي proximal stripping بقدر معين على السطح الأمامي mesial والخلفي distal للضرس اللبني الثاني حتى نوجه طلعة الضرس الدائمي الأول المحصور</mark>. <mark class="hl-explain">مهم وراد بالامتحان السن اللي نبرده هو الضرس اللبني الثاني على سطحيه mesial و distal</mark></p>'
  },
  {
    id: "hy-p8-1",
    page: 8,
    topicId: "p8-t1",
    sourcePair: 1,
    sourceKeywords: ["Occlusal prematurities", "pseudo class III", "composite restoration"],
    isTrap: true,
    rankLabel: "مهم وراد بالامتحان",
    category: "التقويم الوقائي",
    titleAr: "نقاط التماس الإطباقية المبكرة وحدوث الصنف الثالث الكاذب وعلاجه",
    titleEn: "Occlusal Prematurities Causing Pseudo Class III & Prevention",
    enHtml:
      '<p><mark class="hl-exam" data-pair="1">Occlusal prematurities due to over or underfilled restoration or uneven attrition of teeth cause a tendency of forward placement of mandible. This may lead to pseudo class III malocclusion.</mark> <mark class="hl-func" data-pair="2">To prevent that: a- Correcting the improper restoration. b- Treatment of attrition by composite restoration.</mark></p>',
    iqHtml:
      '<p><mark class="hl-exam" data-pair="1">التماسات الإطباقية المبكرة occlusal prematurities من ورة حشوة عالية overfilled أو ناقصة underfilled أو تآكل مو متساوي بالأسنان تسوي ميل إن الفك السفلي يتقدم لكدام وممكن تسبب سوء إطباق الصنف الثالث الكاذب pseudo class III malocclusion</mark>. <mark class="hl-func" data-pair="2">وحتى نمنع هذا نعدل الحشوة المو مناسبة ونعالج التآكل بحشوة مركبة composite restoration</mark>. <mark class="hl-explain">مهم وراد بالامتحان الحشوة العالية أو الناقصة والتآكل المو متساوي تسبب زحلة الفك السفلي لكدام</mark></p>'
  },
  {
    id: "hy-p8-2",
    page: 8,
    topicId: "p8-t2",
    sourcePair: 2,
    sourceKeywords: ["timing", "perfectly normal", "Thumb sucking", "Tongue thrusting", "Mouth breathing"],
    isTrap: true,
    rankLabel: "مهم وراد بالامتحان",
    category: "التقويم الاعتراضي",
    titleAr: "الفرق بالتوقيت بين الوقائي والاعتراضي والعادات الضارة الثلاث",
    titleEn: "Preventive vs Interceptive Timing Difference & Three Deleterious Habits",
    enHtml:
      '<p><mark class="hl-diff" data-pair="1">The difference between preventive and interceptive orthodontics lies in the timing of the services rendered. Preventive orthodontic procedures are undertaken when the dentition and occlusion are perfectly normal, while the interceptive procedures are carried out when signs and symptoms of a developing malocclusion are evident.</mark> <mark class="hl-class" data-pair="2">Deleterious oral habits include: a. Thumb sucking, b. Tongue thrusting, c. Mouth breathing.</mark></p>',
    iqHtml:
      '<p><mark class="hl-diff" data-pair="1">الفرق بين التقويم الوقائي والاعتراضي هو بتوقيت الخدمة اللي ننطيها فالوقائي نسويه من تكون الأسنان والإطباق طبيعيين تماماً بينما الاعتراضي نسويه من تكون علامات وأعراض سوء إطباق دا يتطور واضحة</mark>. <mark class="hl-class" data-pair="2">والعادات الفموية الضارة تشمل مص الإبهام thumb sucking ودفع اللسان tongue thrusting والتنفس من الحلك mouth breathing</mark>. <mark class="hl-explain">مهم وراد بالامتحان المعيار الفاصل بين الوقائي والاعتراضي هو التوقيت timing</mark></p>'
  },
  {
    id: "hy-p8-3",
    page: 8,
    topicId: "p8-t2",
    sourcePair: 2,
    sourceKeywords: ["bony barriers", "greatest diameter", "two weeks", "cement dressing"],
    isTrap: true,
    rankLabel: "مهم وراد بالامتحان",
    category: "الجراحة الاعتراضية",
    titleAr: "الإزالة الجراحية للحواجز اللثوية والعظمية ومدى الفتح والضماد",
    titleEn: "Surgical Removal of Soft Tissue & Bony Barriers (Extent & Dressing)",
    enHtml:
      '<p><mark class="hl-exam" data-pair="1">Removal of soft tissue and bony barrier is a surgical interceptive orthodontic procedure, involving excision of the soft tissue and removal of bone covering the crown of the unerupted tooth.</mark> <mark class="hl-num" data-pair="2">The extent of soft tissue and bone removal should be such that the greatest diameter of the crown of the tooth should be able to easily emerge. The surgical wound is given a cement dressing for a period of two weeks.</mark></p>',
    iqHtml:
      '<p><mark class="hl-exam" data-pair="1">شيل الحاجز اللثوي الرخو والعظمي إجراء تقويمي اعتراضي جراحي يتضمن قص النسيج الرخو وشيل العظم المغطي لتاج السن الما طالع</mark>. <mark class="hl-num" data-pair="2">مدى الشيل لازم يسمح لأكبر قطر لتاج السن greatest diameter يطلع بسهولة ونخلي فوك الجرح الجراحي ضماد إسمنتي cement dressing لمدة أسبوعين two weeks</mark>. <mark class="hl-explain">مهم وراد بالامتحان تحديد greatest diameter والضماد الإسمنتي لمدة أسبوعين</mark></p>'
  },
  {
    id: "hy-p9-1",
    page: 9,
    topicId: "p9-t1",
    sourcePair: 1,
    sourceKeywords: ["final step in diagnosis", "first step in treatment planning", "Proffit"],
    isTrap: true,
    rankLabel: "مهم وراد بالامتحان",
    category: "تسلسل المخطط",
    titleAr: "آخر خطوة بالتشخيص وأول خطوة بالتخطيط وتسلسل مخطط بروفيت 2025",
    titleEn: "Final Diagnosis Step, First Planning Step & Proffit Flowchart Sequence",
    enHtml:
      '<p><mark class="hl-exam" data-pair="1">As a final step in diagnosis, the patient’s problems related to pathologic conditions should be separated from the developmental problems so that the pathologic issues can be brought under control before orthodontic treatment begins.</mark> <mark class="hl-func" data-pair="2">The first step in treatment planning is placing the orthodontic problems in priority, and the treatment planning sequence follows: Possible Solutions, Patient-Parent Discussion, Informed Consent, Treatment Plan (Proffit et al., 2025).</mark></p>',
    iqHtml:
      '<p><mark class="hl-exam" data-pair="1">كآخر خطوة بالتشخيص لازم نفصل مشاكل المريض المرتبطة بالحالات المرضية عن المشاكل التنموية حتى نكدر نسيطر على القضايا المرضية قبل ما يبدي علاج تقويم الأسنان</mark>. <mark class="hl-func" data-pair="2">وأول خطوة بتخطيط العلاج هي ترتيب المشاكل التقويمية حسب الأولوية وبعدها يمشي تسلسل تخطيط العلاج الحلول الممكنة وبعدين مناقشة المريض والأهل وبعدين الموافقة المستنيرة وبعدين خطة العلاج حسب مصدر Proffit et al 2025</mark>. <mark class="hl-explain">مهم وراد بالامتحان التمييز الدقيق بين آخر خطوة بالتشخيص وأول خطوة بتخطيط العلاج</mark></p>'
  }
];

export { ACADEMY_PAGES, PAGE_REVIEWS, HIGH_YIELD_REVIEW };

