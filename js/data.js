/* ===== بيانات النظام (عدّلها أو اربطها بالـ API لاحقاً) ===== */
window.ARDI_DATA = {
  months: ['نوفمبر','ديسمبر','يناير','فبراير','مارس','أبريل'],
  sales:  [15,21,17,29,25,36],
  sus:    [3,7,4,6,6,5],
  govs:   [['الخليل',34],['نابلس',26],['رام الله',21],['جنين',16],['طولكرم',11]],
  suspicious: 31,
  normal: 112,
  totals: { sales:143, suspicious:31, leaks:12, watchedOwners:89, parcels:12640 },
  aiAlerts: [
    {level:'high', title:'نمط بيع متكرر لقطع أراضٍ متجاورة', place:'الخليل', score:94, time:'قبل 12 دقيقة', inv:'INV-501'},
    {level:'high', title:'تغيّر مفاجئ بالملكية قبل المعاملة بأيام', place:'نابلس', score:88, time:'قبل ساعة', inv:'INV-502'},
    {level:'mid',  title:'فرق كبير بين سعر البيع والتقدير الرسمي', place:'رام الله', score:76, time:'قبل 3 ساعات', inv:'INV-503'},
    {level:'mid',  title:'مالك لديه 4 معاملات خلال 30 يوماً', place:'جنين', score:69, time:'أمس', inv:'INV-504'},
    {level:'low',  title:'عدم تطابق بيانات الوكيل مع السجل', place:'طولكرم', score:61, time:'أمس', inv:'INV-505'}
  ],
  parcels: [
    {id:'P-1042', basin:'حوض 12', plot:'قطعة 7', area:4.8, gov:'الخليل', loc:'حلحول', use:'سكنية', owner:'طرف تجريبي 07', watched:true, history:[
      {date:'12 أبريل 2019', owner:'طرف تجريبي 01', note:'انتقال بالإرث'},
      {date:'2 أبريل 2026', owner:'طرف تجريبي 07', note:'عقد بيع'}
    ]},
    {id:'P-1043', basin:'حوض 12', plot:'قطعة 8', area:3.2, gov:'الخليل', loc:'حلحول', use:'سكنية', owner:'طرف تجريبي 22', watched:true, history:[
      {date:'3 يونيو 2016', owner:'طرف تجريبي 16', note:'تسجيل أولي'},
      {date:'4 أبريل 2026', owner:'طرف تجريبي 22', note:'بيع عبر وكالة'}
    ]},
    {id:'P-1044', basin:'حوض 3', plot:'قطعة 15', area:6.1, gov:'الخليل', loc:'دورا', use:'زراعية', owner:'طرف تجريبي 07', watched:true, history:[
      {date:'1 سبتمبر 2021', owner:'طرف تجريبي 07', note:'شراء من طرف سابق'},
      {date:'28 مارس 2026', owner:'طرف تجريبي 07', note:'طلب تحويل إلى طرف تجريبي 22 ما زال قيد المراجعة'}
    ]},
    {id:'P-1102', basin:'حوض 8', plot:'قطعة 2', area:5.0, gov:'نابلس', loc:'بيتا', use:'سكنية', owner:'طرف تجريبي 23', watched:true, history:[
      {date:'19 يناير 2014', owner:'طرف تجريبي 33', note:'إرث'},
      {date:'11 أبريل 2026', owner:'طرف تجريبي 23', note:'نقل ملكية قبل البيع بثلاثة أيام'}
    ]},
    {id:'P-1188', basin:'حوض 5', plot:'قطعة 19', area:2.4, gov:'رام الله', loc:'البيرة', use:'تجارية', owner:'طرف تجريبي 24', watched:false, history:[
      {date:'20 يناير 2026', owner:'طرف تجريبي 24', note:'بيع من البلدية'}
    ]},
    {id:'P-1210', basin:'حوض 2', plot:'قطعة 11', area:8.7, gov:'جنين', loc:'قباطية', use:'زراعية', owner:'طرف تجريبي 32', watched:false, history:[
      {date:'1 أبريل 2026', owner:'طرف تجريبي 32', note:'بيع عادي'}
    ]},
    {id:'P-1304', basin:'حوض 6', plot:'قطعة 4', area:3.9, gov:'طولكرم', loc:'عنبتا', use:'سكنية', owner:'طرف تجريبي 18', watched:true, history:[
      {date:'2 مارس 2026', owner:'طرف تجريبي 18', note:'تحويل بوكالة'}
    ]},
    {id:'P-1411', basin:'حوض 9', plot:'قطعة 21', area:12.0, gov:'رام الله', loc:'بيرزيت', use:'استثمارية', owner:'طرف تجريبي 02', watched:true, history:[
      {date:'14 نوفمبر 2025', owner:'طرف تجريبي 15', note:'ملكية سابقة'},
      {date:'22 مارس 2026', owner:'طرف تجريبي 02', note:'بيع بسعر دون التقدير'}
    ]}
  ],
  owners: [
    {id:'O-221', name:'طرف تجريبي 07', nid:'DEMO-ID', city:'الخليل', parcels:2, tx:3, watched:true, phone:'غير متاح'},
    {id:'O-222', name:'طرف تجريبي 22', nid:'DEMO-ID', city:'الخليل', parcels:1, tx:2, watched:true, phone:'غير متاح'},
    {id:'O-223', name:'طرف تجريبي 24', nid:'DEMO-ID', city:'رام الله', parcels:1, tx:2, watched:false, phone:'غير متاح'},
    {id:'O-224', name:'طرف تجريبي 23', nid:'DEMO-ID', city:'نابلس', parcels:1, tx:1, watched:true, phone:'غير متاح'},
    {id:'O-225', name:'طرف تجريبي 32', nid:'DEMO-ID', city:'جنين', parcels:1, tx:2, watched:false, phone:'غير متاح'},
    {id:'O-226', name:'طرف تجريبي 18', nid:'DEMO-ID', city:'طولكرم', parcels:1, tx:1, watched:true, phone:'غير متاح'},
    {id:'O-227', name:'طرف تجريبي 02', nid:'DEMO-ID', city:'رام الله', parcels:1, tx:2, watched:true, phone:'غير متاح'},
    {id:'O-228', name:'طرف تجريبي 15', nid:'DEMO-ID', city:'رام الله', parcels:1, tx:2, watched:false, phone:'غير متاح'}
  ],
  transactions: [
    {id:'T-8831', type:'بيع', parcel:'P-1042', gov:'الخليل', seller:'طرف تجريبي 01', buyer:'طرف تجريبي 07', amount:185000, iso:'2026-04-02', date:'2 أبريل 2026', status:'suspicious', note:'السعر أقل من التقدير الرسمي للحوض بنسبة 34%.'},
    {id:'T-8832', type:'بيع', parcel:'P-1043', gov:'الخليل', seller:'طرف تجريبي 04', buyer:'طرف تجريبي 22', amount:142000, iso:'2026-04-04', date:'4 أبريل 2026', status:'suspicious', note:'قطعة مجاورة بيعت خلال يومين لنفس شبكة الأطراف.'},
    {id:'T-8833', type:'تحويل', parcel:'P-1044', gov:'الخليل', seller:'طرف تجريبي 07', buyer:'طرف تجريبي 22', amount:210000, iso:'2026-03-28', date:'28 مارس 2026', status:'review', note:'التحويل بين طرفين ظهرا معاً في أكثر من عقد.'},
    {id:'T-8844', type:'بيع', parcel:'P-1102', gov:'نابلس', seller:'طرف تجريبي 33', buyer:'طرف تجريبي 23', amount:260000, iso:'2026-02-14', date:'14 فبراير 2026', status:'suspicious', note:'تغيّرت الملكية قبل إتمام البيع بثلاثة أيام.'},
    {id:'T-8850', type:'بيع', parcel:'P-1188', gov:'رام الله', seller:'طرف تجريبي 12', buyer:'طرف تجريبي 24', amount:310000, iso:'2026-01-20', date:'20 يناير 2026', status:'normal', note:'مطابقة للتقدير الرسمي ولا يوجد أطراف مرتبطة.'},
    {id:'T-8861', type:'بيع', parcel:'P-1210', gov:'جنين', seller:'طرف تجريبي 25', buyer:'طرف تجريبي 32', amount:175000, iso:'2026-04-01', date:'1 أبريل 2026', status:'normal', note:'معاملة مكتملة المستندات.'},
    {id:'T-8870', type:'تحويل', parcel:'P-1304', gov:'طولكرم', seller:'طرف تجريبي 21', buyer:'طرف تجريبي 18', amount:98000, iso:'2026-03-02', date:'2 مارس 2026', status:'review', note:'بيانات الوكيل لا تطابق سجل الوكالات.'},
    {id:'T-8888', type:'بيع', parcel:'P-1411', gov:'رام الله', seller:'طرف تجريبي 15', buyer:'طرف تجريبي 02', amount:540000, iso:'2026-03-22', date:'22 مارس 2026', status:'suspicious', note:'الفرق عن التقدير الرسمي يتجاوز الحد المعتمد.'},
    {id:'T-8891', type:'بيع', parcel:'P-1210', gov:'جنين', seller:'طرف تجريبي 02', buyer:'طرف تجريبي 32', amount:190000, iso:'2025-12-20', date:'20 ديسمبر 2025', status:'suspicious', note:'رابع معاملة للمشتري المؤسسي خلال 30 يوماً.'},
    {id:'T-8902', type:'تحويل', parcel:'P-1188', gov:'رام الله', seller:'طرف تجريبي 24', buyer:'طرف تجريبي 15', amount:305000, iso:'2025-11-12', date:'12 نوفمبر 2025', status:'normal', note:'تحويل عائلي مستوفى الشروط.'}
  ],
  leaks: [
    {id:'L-01', title:'تجزئة غير مرخّصة في حوض 4', gov:'الخليل', loc:'حلحول', area:12.5, status:'prosecution', iso:'2026-03-18', date:'18 مارس 2026', owner:'طرف تجريبي 07', legal:'أُحيل الملف إلى النيابة في 2 أبريل 2026.'},
    {id:'L-02', title:'بيع خارج المخطط التنظيمي', gov:'الخليل', loc:'دورا', area:6.1, status:'investigation', iso:'2026-04-06', date:'6 أبريل 2026', owner:'طرف تجريبي 22', legal:'التحقيق الميداني لم يُغلق بعد.'},
    {id:'L-03', title:'نقل ملكية قبل حصر الإرث', gov:'نابلس', loc:'بيتا', area:5.0, status:'court', iso:'2026-02-20', date:'20 فبراير 2026', owner:'طرف تجريبي 23', legal:'الدعوى منظورة أمام محكمة البداية.'},
    {id:'L-04', title:'تقدير سعر صوري لعقد استثماري', gov:'رام الله', loc:'بيرزيت', area:12.0, status:'prosecution', iso:'2026-03-25', date:'25 مارس 2026', owner:'طرف تجريبي 02', legal:'النيابة تطلب خبرة مالية إضافية.'},
    {id:'L-05', title:'وكالة لا تطابق السجل', gov:'طولكرم', loc:'عنبتا', area:3.9, status:'investigation', iso:'2026-04-03', date:'3 أبريل 2026', owner:'طرف تجريبي 18', legal:'بانتظار رد سجل الوكالات.'},
    {id:'L-06', title:'إفراز قطع دون موافقة التنظيم', gov:'جنين', loc:'قباطية', area:8.7, status:'ruled', iso:'2026-01-15', date:'15 يناير 2026', owner:'طرف تجريبي 32', legal:'صدر قرار بإعادة الحال. التنفيذ قيد المتابعة.'},
    {id:'L-07', title:'إخفاء شريك في عقد البيع', gov:'رام الله', loc:'البيرة', area:2.4, status:'closed', iso:'2025-11-28', date:'28 نوفمبر 2025', owner:'طرف تجريبي 24', legal:'أُغلق الملف بعد استكمال الإفصاح. لا مخالفة.'},
    {id:'L-08', title:'تكرار بيع الحوض نفسه خلال أسبوع', gov:'الخليل', loc:'حلحول', area:8.0, status:'investigation', iso:'2026-04-09', date:'9 أبريل 2026', owner:'طرف تجريبي 07', legal:'رُبط بتنبيه الذكاء الاصطناعي INV-501.'},
    {id:'L-09', title:'بناء على أرض مصنّفة زراعية', gov:'جنين', loc:'يعبد', area:4.2, status:'prosecution', iso:'2026-02-02', date:'2 فبراير 2026', owner:'طرف تجريبي 17', legal:'محضر ضبط محفوظ في ملف النيابة.'},
    {id:'L-10', title:'تغيير استعمال دون رسم', gov:'نابلس', loc:'عصيرة', area:7.3, status:'court', iso:'2025-12-11', date:'11 ديسمبر 2025', owner:'طرف تجريبي 20', legal:'جلسة قادمة بعد استكمال الخبرة.'},
    {id:'L-11', title:'عقد بيع بلا سند تسجيل حديث', gov:'طولكرم', loc:'طولكرم', area:1.8, status:'investigation', iso:'2026-03-30', date:'30 مارس 2026', owner:'طرف تجريبي 04', legal:'طُلب سند قيد جديد من دائرة الأراضي.'},
    {id:'L-12', title:'مراجعة تناسق تواريخ وثائق الملكية', gov:'رام الله', loc:'رام الله', area:0.6, status:'ruled', iso:'2026-01-08', date:'8 يناير 2026', owner:'طرف تجريبي 30', legal:'اكتملت مراجعة الوثائق في المثال.'}
  ],
  investigations: [
    {id:'INV-501', title:'نمط بيع متكرر لقطع أراضٍ متجاورة', gov:'الخليل', score:94, status:'open', opened:'11 أبريل 2026', tx:'T-8831', parties:['طرف تجريبي 07','طرف تجريبي 22','طرف تجريبي 04'], docs:[{name:'عقد البيع P-1042', ok:true},{name:'عقد البيع P-1043', ok:true},{name:'سند التسجيل', ok:false}], timeline:[{t:'11 أبريل · 09:12', e:'فُتح الملف آلياً من تنبيه الذكاء الاصطناعي'},{t:'11 أبريل · 09:40', e:'رُبطت المعاملتان T-8831 و T-8832'}]},
    {id:'INV-502', title:'تغيّر مفاجئ بالملكية قبل المعاملة بأيام', gov:'نابلس', score:88, status:'review', opened:'10 أبريل 2026', tx:'T-8844', parties:['طرف تجريبي 23','طرف تجريبي 33'], docs:[{name:'سند الملكية السابق', ok:true},{name:'حجة حصر الإرث', ok:false}], timeline:[{t:'10 أبريل · 14:05', e:'فُتح الملف من تنبيه AI'},{t:'11 أبريل · 08:20', e:'طُلب سند حصر الإرث من المحكمة'}]},
    {id:'INV-503', title:'فرق كبير بين سعر البيع والتقدير الرسمي', gov:'رام الله', score:76, status:'open', opened:'11 أبريل 2026', tx:'T-8888', parties:['طرف تجريبي 02','طرف تجريبي 15'], docs:[{name:'عقد البيع', ok:true},{name:'كتاب التقدير', ok:true}], timeline:[{t:'11 أبريل · 07:55', e:'فُتح الملف لأن الفرق تجاوز حد النموذج'}]},
    {id:'INV-504', title:'مالك لديه 4 معاملات خلال 30 يوماً', gov:'جنين', score:69, status:'review', opened:'9 أبريل 2026', tx:'T-8891', parties:['طرف تجريبي 02','طرف تجريبي 32'], docs:[{name:'كشف المعاملات', ok:true},{name:'إفصاح المستفيد', ok:false}], timeline:[{t:'9 أبريل · 16:10', e:'رُصدت أربع معاملات لنفس المالك المؤسسي'}]},
    {id:'INV-505', title:'عدم تطابق بيانات الوكيل مع السجل', gov:'طولكرم', score:61, status:'closed', opened:'8 أبريل 2026', tx:'T-8870', parties:['طرف تجريبي 18','طرف تجريبي 04'], docs:[{name:'صورة الوكالة', ok:true},{name:'رد سجل الوكالات', ok:true}], timeline:[{t:'8 أبريل · 11:00', e:'فُتح الملف'},{t:'10 أبريل · 13:30', e:'أُغلق بعد مطابقة الوكالة المحدّثة'}]}
  ],
  users: [
    {id:'U-1', name:'مدير النظام', user:'admin', role:'مدير النظام', email:'admin@example.invalid', status:'active', last:'الآن', self:true},
    {id:'U-2', name:'مستخدم تجريبي 2', user:'demo_user_2', role:'محقق', email:'demo_user_2@example.invalid', status:'active', last:'قبل ساعة'},
    {id:'U-3', name:'مستخدم تجريبي 3', user:'demo_user_3', role:'محلل بيانات', email:'demo_user_3@example.invalid', status:'active', last:'أمس'},
    {id:'U-4', name:'مستخدم تجريبي 4', user:'demo_user_4', role:'مشاهد', email:'demo_user_4@example.invalid', status:'active', last:'قبل 3 أيام'},
    {id:'U-5', name:'مستخدم تجريبي 5', user:'demo_user_5', role:'محقق', email:'demo_user_5@example.invalid', status:'suspended', last:'قبل شهر'},
    {id:'U-6', name:'مستخدم تجريبي 6', user:'demo_user_6', role:'محلل بيانات', email:'demo_user_6@example.invalid', status:'active', last:'قبل يومين'}
  ],
  roles: {
    'مدير النظام': ['لوحة التحكم','التحقيق','البيانات','التقارير','المستخدمون','الإعدادات'],
    'محقق': ['التحقيق','المعاملات','الحالات المحددة للمراجعة','قطع الأراضي'],
    'محلل بيانات': ['التقارير','اللوحة المخصصة','النماذج','مصادر البيانات'],
    'مشاهد': ['عرض اللوحات والتقارير دون تعديل']
  },
  sources: [
    {id:'S-1', name:'سجل دائرة الأراضي', type:'سجل رسمي', status:'ok', synced:'قبل 8 دقائق', records:'126,430 قيد'},
    {id:'S-2', name:'التقدير المالي', type:'سجل رسمي', status:'ok', synced:'قبل ساعة', records:'98,110 تقدير'},
    {id:'S-3', name:'ملف الملكيات 2026', type:'ملف', status:'ok', synced:'اليوم 07:40', records:'14,902 صف'},
    {id:'S-4', name:'واجهة البلديات', type:'API', status:'warn', synced:'أمس 18:12', records:'استجابة متقطعة'},
    {id:'S-5', name:'سجل الوكالات', type:'API', status:'bad', synced:'فشل قبل يومين', records:'غير متاح'}
  ],
  models: [
    {id:'M-1', name:'Isolation Forest', ver:'مقترح', acc:null, status:'beta', trained:'لم يبدأ', samples:'10,000–15,000 معاملة مستهدفة', desc:'كشف الشذوذ متعدد الأبعاد باستخدام العزل العشوائي.'},
    {id:'M-2', name:'Local Outlier Factor (novelty)', ver:'مقترح', acc:null, status:'beta', trained:'لم يبدأ', samples:'نفس التقسيم الزمني', desc:'كشف الانحرافات المحلية بعد التدريب على البيانات المرجعية.'},
    {id:'M-3', name:'Rule-Based Baseline', ver:'مقترح', acc:null, status:'beta', trained:'لم يبدأ', samples:'نفس مجموعة الاختبار', desc:'مقارنة مرجعية بقواعد عبر الأبعاد الستة، دون إثبات احتيال.'}
  ],
  audit: [
    {id:'A-01', time:'11 أبريل · 09:12', user:'النظام', action:'إنشاء تنبيه AI', target:'INV-501'},
    {id:'A-02', time:'11 أبريل · 08:02', user:'admin', action:'تسجيل دخول', target:'لوحة التحكم'},
    {id:'A-03', time:'10 أبريل · 13:30', user:'demo_user_2', action:'إغلاق تحقيق', target:'INV-505'},
    {id:'A-04', time:'10 أبريل · 11:15', user:'demo_user_3', action:'تصدير تقرير', target:'المعاملات المحددة للمراجعة · الخليل'},
    {id:'A-05', time:'9 أبريل · 16:40', user:'admin', action:'إيقاف حساب', target:'demo_user_5'},
    {id:'A-06', time:'9 أبريل · 09:05', user:'النظام', action:'فشل مزامنة', target:'سجل الوكالات'},
    {id:'A-07', time:'8 أبريل · 18:22', user:'demo_user_6', action:'مراجعة خطة التقييم', target:'Isolation Forest'},
    {id:'A-08', time:'8 أبريل · 07:40', user:'النظام', action:'استيراد ملف', target:'ملف الملكيات 2026'}
  ]
};

/* سجلات توضيحية للواجهة؛ ليست مجموعة بيانات التجربة البحثية. */
(function fillArdi(D) {
  let seed = 481516234;
  const rnd = () => (seed = (seed * 48271) % 2147483647) / 2147483647;
  const pick = a => a[Math.floor(rnd() * a.length)];
  const towns = {
    'الخليل': ['حلحول','دورا','يطا','إذنا','سعير','الظاهرية'],
    'نابلس': ['بيتا','عصيرة الشمالية','قبلان','روجيب','بيت فوريك','حوارة'],
    'رام الله': ['البيرة','بيرزيت','بيتونيا','سردا','رام الله','أبو قش'],
    'جنين': ['قباطية','يعبد','عرابة','جنين','اليامون'],
    'طولكرم': ['عنبتا','باقة الشرقية','ذنابة','طولكرم','شويكة'],
    'بيت لحم': ['بيت جالا','الخضر','بيت لحم','بيت ساحور','الدهيشة'],
    'أريحا': ['أريحا','العوجا','النويعمة'],
    'قلقيلية': ['قلقيلية','عزون','حبلة','كفر ثلث'],
    'سلفيت': ['سلفيت','بديا','كفل حارس']
  };
  const monthAr = {'11':'نوفمبر','12':'ديسمبر','01':'يناير','02':'فبراير','03':'مارس','04':'أبريل'};
  const arDate = iso => { const [y,m,d] = iso.split('-'); return `${+d} ${monthAr[m]} ${y}`; };
  const FIRST = ['مازن','فادي','رنا','باسل','سارة','يوسف','لينا','طارق','هبة','محمد','دينا','كريم','نادية','إبراهيم','سجى','وليد','أمين','رانيا','حسام','لمى','علاء','ميسر','تالا','جواد','رهف','بلال','آية','نزار','غادة','إياد','مرام','قصي','هديل','راغب','سلمى','فارس','بيان','أنس','ليان','مهند','رولا','عاهد','شيماء','باسم','ملك','ثائر','دانا','لؤي','هناء','ياسر'];
  const LAST = ['التميمي','جرار','عمايرة','دويك','عواد','قبها','شحادة','حلاحلة','قاسم','أبو عيشة','العيسة','أبو سنينة','أبو حلاوة','زيد','الجعبري','برقاوي','السعدي','الحروب','معمر','الريماوي','الخياط','نعنع','الزيتاوي','عبد الهادي','صيام','الخطيب','حمودة','العزة','أبو خالد','النتشة','قفيشة'];
  const uses = ['سكنية','زراعية','تجارية','استثمارية'];
  const notesSus = [
    'السعر أقل من التقدير الرسمي للحوض بأكثر من الحد المعتمد.',
    'تكررت أطراف العقد في أكثر من بيع خلال ثلاثين يوماً.',
    'تغيّرت الملكية قبل تسجيل العقد بأيام قليلة.',
    'الوكالة المرفقة لا تطابق آخر قيد في سجل الوكالات.',
    'القطعة مجاورة لبيع آخر رُصد على نفس الشبكة.'
  ];
  const notesOk = [
    'المستندات مكتملة والسعر ضمن هامش التقدير.',
    'لا يوجد ارتباط سابق بين البائع والمشتري في السجل.',
    'التحويل العائلي مستوفٍ لشروط الحوض.',
    'طُبق رسم التسجيل وسُجّل السند في نفس اليوم.'
  ];
  const pairs = [];
  FIRST.forEach(f => LAST.forEach(l => pairs.push(f + ' ' + l)));
  for (let i = pairs.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); const t = pairs[i]; pairs[i] = pairs[j]; pairs[j] = t; }
  const used = new Set(D.owners.map(o => o.name));
  const names = pairs.filter(n => !used.has(n));
  let nameI = 0;
  const nextName = () => 'طرف مولّد ' + (++nameI);

  const govPlan = [
    ['الخليل',31],['نابلس',25],['رام الله',18],['جنين',14],['طولكرم',10],
    ['بيت لحم',10],['أريحا',10],['قلقيلية',10],['سلفيت',5]
  ];
  const addOwner = (gov, watched) => {
    const name = nextName();
    const o = {
      id: 'O-' + (400 + D.owners.length),
      name, nid: 'DEMO-' + (400 + D.owners.length),
      city: gov, parcels: 1, tx: 0, watched,

      phone: 'غير متاح'
    };
    D.owners.push(o);
    const area = +(1.4 + rnd() * 12).toFixed(1);
    D.parcels.push({
      id: 'P-' + (3000 + D.parcels.length),
      basin: 'حوض ' + (1 + Math.floor(rnd() * 24)),
      plot: 'قطعة ' + (1 + Math.floor(rnd() * 48)),
      area, gov, loc: pick(towns[gov]), use: pick(uses), owner: name, watched,
      history: [
        {date: '18 يونيو 2017', owner: 'ورثة ' + name.split(' ').slice(-1)[0], note: 'قيد إرث قديم'},
        {date: '9 سبتمبر 2022', owner: name, note: 'تثبيت الملكية في السجل'}
      ]
    });
    return o;
  };

  let madeW = D.owners.filter(o => o.watched).length;
  let madeN = D.owners.filter(o => !o.watched).length;
  govPlan.forEach(([gov, n]) => {
    for (let i = 0; i < n; i++) {
      const watched = madeW < 89;
      if (watched) madeW++; else madeN++;
      addOwner(gov, watched);
    }
  });
  while (madeN < 24) { addOwner(pick(Object.keys(towns)), false); madeN++; }

  const monthLeft = {'2025-11':15,'2025-12':21,'2026-01':17,'2026-02':29,'2026-03':25,'2026-04':36};
  const susLeft = {'2025-11':3,'2025-12':7,'2026-01':4,'2026-02':6,'2026-03':6,'2026-04':5};
  const govLeft = {'الخليل':34,'نابلس':26,'رام الله':21,'جنين':16,'طولكرم':11,'بيت لحم':10,'أريحا':10,'قلقيلية':10,'سلفيت':5};
  D.transactions.forEach(t => {
    const ym = t.iso.slice(0, 7);
    if (monthLeft[ym] > 0) monthLeft[ym]--;
    if (t.status === 'suspicious' && susLeft[ym] > 0) susLeft[ym]--;
    if (govLeft[t.gov] > 0) govLeft[t.gov]--;
  });
  const ownersIn = gov => D.owners.filter(o => o.city === gov);
  let seq = 9100, reviews = D.transactions.filter(t => t.status === 'review').length;
  const yms = Object.keys(monthLeft);
  while (yms.some(k => monthLeft[k] > 0)) {
    const openM = yms.filter(k => monthLeft[k] > 0);
    const ym = openM[Math.floor(rnd() * openM.length)];
    const openG = Object.keys(govLeft).filter(k => govLeft[k] > 0);
    const gov = openG[Math.floor(rnd() * openG.length)];
    const pool = ownersIn(gov);
    const buyers = pool.filter(o => o.watched);
    const buyer = (susLeft[ym] > 0 && buyers.length ? pick(buyers) : pick(pool)).name;
    let seller;
    do { seller = rnd() < 0.28 ? 'ورثة ' + pick(pool).name.split(' ').slice(-1)[0] : pick(pool).name; } while (seller === buyer);
    const parcel = D.parcels.find(p => p.owner === buyer && p.gov === gov) || D.parcels.find(p => p.gov === gov);
    const suspicious = susLeft[ym] > 0;
    let status = 'normal';
    if (suspicious) status = 'suspicious';
    else if (reviews < 16 && rnd() < 0.18) { status = 'review'; reviews++; }
    const day = 1 + Math.floor(rnd() * 27);
    const iso = ym + '-' + String(day).padStart(2, '0');
    const amount = Math.round((parcel ? parcel.area : 4) * (30000 + rnd() * 36000) / 1000) * 1000;
    D.transactions.push({
      id: 'T-' + (seq++), type: rnd() < 0.22 ? 'تحويل' : 'بيع', parcel: parcel ? parcel.id : 'P-0000',
      gov, seller, buyer, amount, iso, date: arDate(iso), status,
      note: suspicious ? pick(notesSus) : status === 'review' ? 'بانتظار مطابقة السند مع دائرة الأراضي.' : pick(notesOk)
    });
    monthLeft[ym]--; govLeft[gov]--; if (suspicious) susLeft[ym]--;
  }

  D.owners.forEach(o => {
    o.parcels = D.parcels.filter(p => p.owner === o.name).length || o.parcels;
    o.tx = D.transactions.filter(t => t.buyer === o.name || t.seller === o.name).length;
  });
  const byGov = {};
  D.transactions.forEach(t => { byGov[t.gov] = (byGov[t.gov] || 0) + 1; });
  D.govs = Object.entries(byGov).sort((a, b) => b[1] - a[1]).slice(0, 5);
  D.transactions.sort((a, b) => b.iso.localeCompare(a.iso));
  D.owners.sort((a, b) => (b.watched - a.watched) || a.id.localeCompare(b.id));

  const linked = new Set(D.investigations.map(i => i.tx));
  D.transactions.filter(t => t.status === 'suspicious' && !linked.has(t.id)).slice(0, 4).forEach((t, i) => {
    const id = 'INV-' + (506 + i);
    D.investigations.push({
      id, title: 'مراجعة معاملة ' + t.id + ' في ' + t.gov, gov: t.gov,
      score: 70 + Math.floor(rnd() * 20), status: i % 2 ? 'review' : 'open', opened: t.date, tx: t.id,
      parties: [t.seller, t.buyer],
      docs: [{name:'عقد ' + t.id, ok:true},{name:'سند التسجيل', ok: i !== 0},{name:'كتاب التقدير', ok:true}],
      timeline: [{t: t.date, e:'فُتح الملف لأن المعاملة ظهرت ضمن المعاملات المحددة للمراجعة'},{t:'11 أبريل · 10:00', e:'أُضيفت أطراف العقد إلى ملف المتابعة'}]
    });
    D.aiAlerts.push({
      level: i < 2 ? 'high' : 'mid',
      title: (t.type === 'تحويل' ? 'تحويل يحتاج مراجعة' : 'بيع يحتاج مراجعة') + ' · ' + t.id,
      place: t.gov,
      score: 72 + i * 4, time: i === 0 ? 'قبل 25 دقيقة' : 'قبل ' + (i + 2) + ' ساعات', inv: id
    });
  });

  [
    ['L-01','المساحة المفرزة 12.5 دونم خارج المخطط، وطُلب وقف البيع لحين قرار النيابة.'],
    ['L-02','المعاينة الميدانية في دورا سجّلت حدوداً تختلف عن سند القيد.'],
    ['L-03','حجة حصر الإرث لم تُبرز، والدعوى ما زالت أمام محكمة بداية نابلس.'],
    ['L-04','الخبرة المالية الأولية قدّرت الفرق بأكثر من ثلث قيمة الحوض.'],
    ['L-05','رقم الوكالة في العقد لا يطابق السجل، وبانتظار كتاب وزارة العدل.'],
    ['L-06','قرار إعادة الحال صادر، ووحدة التنفيذ تتابع إزالة الإفراز.'],
    ['L-07','بعد الإفصاح عن الشريك أُغلق الملف دون مخالفة قائمة.'],
    ['L-08','القضية مربوطة بالملف INV-501 وقطعتين متجاورتين في حلحول.'],
    ['L-09','محضر الضبط يصف بناءً على أرض مصنّفة زراعية في يعبد.'],
    ['L-10','الخبرة المساحية لم تكتمل، والجلسة مؤجلة لحين ورودها.'],
    ['L-11','طُلب سند قيد حديث لأن آخر سند في الملف يعود لسنة 2014.'],
    ['L-12','أُغلق ملف المراجعة التوضيحي.']
  ].forEach(([id, extra]) => { const l = D.leaks.find(x => x.id === id); if (l) l.legal += ' ' + extra; });

  [
    {id:'U-7', name:'مستخدم تجريبي 7', user:'demo_user_7', role:'محقق', email:'demo_user_7@example.invalid', status:'active', last:'قبل 4 ساعات'},
    {id:'U-8', name:'مستخدم تجريبي 8', user:'demo_user_8', role:'محلل بيانات', email:'demo_user_8@example.invalid', status:'active', last:'اليوم 08:10'},
    {id:'U-9', name:'مستخدم تجريبي 9', user:'demo_user_9', role:'مشاهد', email:'demo_user_9@example.invalid', status:'active', last:'قبل أسبوع'},
    {id:'U-10', name:'مستخدم تجريبي 10', user:'demo_user_10', role:'محقق', email:'demo_user_10@example.invalid', status:'active', last:'أمس'},
    {id:'U-11', name:'مستخدم تجريبي 11', user:'demo_user_11', role:'محلل بيانات', email:'demo_user_11@example.invalid', status:'suspended', last:'قبل شهرين'},
    {id:'U-12', name:'مستخدم تجريبي 12', user:'demo_user_12', role:'مشاهد', email:'demo_user_12@example.invalid', status:'active', last:'قبل 5 أيام'}
  ].forEach(u => D.users.push(u));

  [
    {id:'S-6', name:'سجل المحاكم', type:'سجل رسمي', status:'ok', synced:'قبل 20 دقيقة', records:'6,420 دعوى'},
    {id:'S-7', name:'ضريبة الأملاك', type:'API', status:'ok', synced:'اليوم 06:15', records:'41,208 تكليف'},
    {id:'S-8', name:'مخططات التنظيم', type:'ملف', status:'warn', synced:'قبل 3 أيام', records:'تحديث جزئي'}
  ].forEach(s => D.sources.push(s));

  const auditMore = [
    ['11 أبريل · 07:50','admin','فتح لوحة التحكم','نظرة عامة'],
    ['11 أبريل · 09:18','demo_user_2','فتح تحقيق','INV-501'],
    ['11 أبريل · 09:41','demo_user_2','ربط معاملة','T-8832'],
    ['10 أبريل · 15:02','demo_user_3','عرض تقرير','آخر 6 أشهر · كل المحافظات'],
    ['10 أبريل · 12:11','demo_user_6','مزامنة مصدر','سجل دائرة الأراضي'],
    ['9 أبريل · 17:20','admin','تغيير دور','demo_user_4 ← مشاهد'],
    ['9 أبريل · 11:08','النظام','تنبيه AI','فرق سعر · رام الله'],
    ['8 أبريل · 16:44','demo_user_10','تحديث قضية','L-05'],
    ['7 أبريل · 09:30','النظام','استيراد ملف','مخططات التنظيم'],
    ['6 أبريل · 13:12','demo_user_7','ملاحظة تحقيق','INV-502'],
    ['5 أبريل · 10:05','admin','حفظ الإعدادات','مهلة الجلسة 45 دقيقة'],
    ['4 أبريل · 08:40','النظام','فشل مزامنة','سجل الوكالات'],
    ['2 أبريل · 19:15','demo_user_8','تصدير Excel','المعاملات المحددة للمراجعة'],
    ['28 مارس · 14:22','demo_user_3','مراجعة خطة التقييم','Local Outlier Factor'],
    ['20 مارس · 09:00','admin','إضافة مستخدم','demo_user_12']
  ];
  auditMore.forEach((a, i) => D.audit.push({id:'A-' + (20 + i), time:a[0], user:a[1], action:a[2], target:a[3]}));

  D.suspicious = D.transactions.filter(t => t.status === 'suspicious').length;
  D.normal = D.transactions.length - D.suspicious;
  D.totals.sales = D.transactions.length;
  D.totals.leaks = D.leaks.length;
  D.totals.watchedOwners = D.owners.filter(o => o.watched).length;
  D.totals.parcels = 12640;
})(window.ARDI_DATA);

// Demo records are not a training dataset or a real registry.
(function(D){
 D.owners.forEach((o,i)=>{o.nid='DEMO-'+String(i+1).padStart(3,'0');o.phone='غير متاح';});
 D.users.forEach((u,i)=>{if(!u.self){u.name='مستخدم تجريبي '+i;u.email='demo'+i+'@example.invalid';}});
 D.sources.forEach(s=>{s.synced='غير متصل فعلياً';s.records='بيانات توضيحية';});
 D.totals.parcels=D.parcels.length;
 D.owners.forEach(o=>{delete o.risk;});
 const dimensions=['جغرافي / زمني','ملكية','مالي','سلوكي','إداري'];
 D.aiAlerts.forEach((a,i)=>{a.dimension=i<5?dimensions[i]:'متعدد الأبعاد';a.level=a.score>=90?'critical':a.score>=80?'high':a.score>=70?'mid':'low';});
 D.leaks.forEach(l=>{l.legal='ملاحظة توضيحية: '+l.legal;});
 D.models.forEach(m=>{delete m.acc;});

})(ARDI_DATA);
