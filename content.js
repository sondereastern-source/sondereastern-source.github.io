/* =====================================================================
   إعدادات موقع سوندر
   =====================================================================
   • بعد ربط الموقع بجدول التحكم (Google Sheet)، تُدار الورش والأسعار والجدول
     والتقييمات من الجدول مباشرة، ولا تحتاجين تعديل هذا الملف إلا نادرًا.
   • قبل الربط، يعرض الموقع البيانات المكتوبة هنا.
   • غيّري الكلام بين علامتي التنصيص ' ' فقط، ولا تحذفي الفواصل والأقواس.
   • كل حقل ينتهي بـ _en هو نسخته الإنجليزية، تظهر لمن تتصفح الموقع بالإنجليزي.
   ===================================================================== */

window.SONDER = {

  /* ---------- رابط جدول التحكم ---------- */
  // بعد نشر Apps Script ضعي الرابط هنا (ينتهي بـ /exec)
  api: '',

  /* ---------- التواصل ---------- */
  contact: {
    whatsapp: 'https://wa.me/message/KRWJOJL5WTKZE1',
    whatsappNumber: '+966 53 844 4309',
    tiktok: 'https://www.tiktok.com/@sonder.eastern',
    tiktokHandle: '@sonder.eastern',
    instagram: '',
    email: ''
  },

  /* ---------- الدفع والتوثيق ---------- */
  payment: ['برق', 'STC Pay', 'تحويل بنكي'],
  payment_en: ['Barq', 'STC Pay', 'Bank transfer'],
  freelance: {
    number: 'FL-508993265',
    verifyUrl: 'https://freelance.sa'
  },

  logo: '',

  /* ---------- البداية ---------- */
  hero: {
    title: 'وقت لكِ، وشيء يبقى منكِ',
    eyebrow: 'ورش فنية وتجارب إبداعية في المنطقة الشرقية',
    title_en: 'Time for you, and something that stays',
    eyebrow_en: 'Art workshops and creative experiences in the Eastern Province',
    images: ['', '', '']
  },
  intro: [
    'وسط انشغالات الأيام، نحتاج أحيانًا إلى مساحة نكون فيها على مهل، نبتعد فيها قليلًا عن ضجيج الحياة، ونمنح أنفسنا وقتًا لشيء نحبه.',
    'في سوندر، نؤمن أن لكل إنسان عالمًا لا يشبه سواه، وأفكارًا ومشاعر قد لا تجد دائمًا فرصة لتظهر.',
    'لذلك صنعنا مساحة تجمع هذه العوالم حول طاولة واحدة؛ نلتقي، نتشارك الأحاديث والضحكات، ونجرب بأيدينا أشياء جديدة.',
    'لا تحتاجين إلى خبرة، ولا إلى فكرة مكتملة. يكفي أن تأتي كما أنتِ، وتتركي ليديكِ حرية التعبير، وللحظة أن تأخذكِ إلى مكان جميل.',
    'فنحن لا نبحث عن الكمال فيما نصنعه، بل عن الجمال في التجربة نفسها، وعن تلك التفاصيل الصغيرة التي تجعل لكل قطعة حكاية تشبه صاحبتها.',
    'هنا، نصنع أشياء بأيدينا، ونمنح أنفسنا لحظات تبقى معنا.'
  ],
  intro_en: [
    'Amid busy days, we sometimes need a space to slow down, step a little away from the noise of life, and give ourselves time for something we love.',
    'At SONDER, we believe every person carries a world unlike any other, with thoughts and feelings that do not always get a chance to show.',
    'So we made a space that brings these worlds together around one table: we meet, share conversation and laughter, and try new things with our hands.',
    'You do not need experience, or a finished idea. Just come as you are, let your hands express themselves freely, and let the moment take you somewhere beautiful.',
    'We are not looking for perfection in what we make, but for beauty in the experience itself, and in the small details that give every piece a story that resembles its maker.',
    'Here, we make things with our hands, and give ourselves moments that stay with us.'
  ],

  /* ---------- خصم عام على كل الورش (اختياري) ---------- */
  // اكتبي رقمًا مثل 10 لخصم 10٪ على كل الورش، أو 0 لإيقافه
  discount: { percent: 0, label: '', label_en: '' },
  announcement: '',
  announcement_en: '',   // سطر إعلان يظهر أعلى الموقع، مثل: خصم الافتتاح حتى نهاية يناير

  categories: [
    { id: 'decor', name: 'تزيين', name_en: 'Decorating' },
    { id: 'craft', name: 'حِرف يدوية', name_en: 'Handcrafts' },
    { id: 'diy',   name: 'اصنعيها بنفسك', name_en: 'DIY' },
    { id: 'eco',   name: 'صديقة للبيئة', name_en: 'Eco-friendly' }
  ],

  workshops: [
    {
      id: 'lamp',
      name: 'تزيين الأباجورة',
      category: 'decor',
      short: 'كلما أضأتِ غرفتكِ، أضاء معها شيءٌ صنعتِه بيدكِ.',
      details: 'الضوء الذي يملأ غرفتكِ يمكن أن يحكي حكايتكِ. في ساعتين من الهدوء والضحك، تزيّنين أباجورتكِ بالألوان أو القماش حتى تخرج قطعة لا تشبه إلا صاحبتها. وفي كل مرة تفتحين النور، تتذكرين تلك اللحظات الجميلة، وأنكِ أنتِ من صنعتِ هذا الدفء.',
      duration: 'ساعتان',
      seats: 'حتى 6 مشاركات',
      place: 'المكان يُحدَّد عند الحجز',
      price: 299,
      salePrice: 219,
      saleNote: 'سعر خاص لأول 6 عميلات',
      saleNote_en: 'Special price for the first 6 guests',
      images: ['', ''],
      keywords: 'اباجوره ابجوره اباجورة لمبه لمبة اضاءه إضاءة نور ضوء انارة مصباح غرفه ديكور تلوين قماش',
      name_en: 'Lampshade Decorating',
      short_en: 'Every time you light your room, something you made lights up with it.',
      details_en: 'The light that fills your room can tell your story. In two calm, joyful hours, you decorate your lampshade with paint or fabric until it becomes a piece like no other. And every time you switch on the light, you will remember those beautiful moments, and that you made this warmth yourself.',
      duration_en: '2 hours',
      seats_en: 'Up to 6 guests',
      place_en: 'Location confirmed when you book',
      keywords_en: "",
      visible: true
    },
    {
      id: 'felt',
      name: 'فن الجوخ',
      category: 'craft',
      short: 'قصّي وشكّلي وألصقي أو خيطي قماش الجوخ، واصنعي قطعة ناعمة تشبهكِ.',
      details: 'ورشة تعتمد على قصّ قماش الجوخ وتشكيله ولصقه أو خياطته، لتصنعي قطعة فنية دافئة بتصميمكِ. مناسبة تمامًا لمن تجرّب لأول مرة.',
      duration: 'ساعتان',
      seats: 'حتى 6 مشاركات',
      place: 'المكان يُحدَّد عند الحجز',
      price: '',
      salePrice: '',
      saleNote: '',
      images: ['', ''],
      keywords: 'جوخ لباد قماش خياطه خياطة قص لصق تشكيل تطريز',
      name_en: 'Felt Art',
      short_en: 'Cut, shape, glue or stitch felt into a soft piece that feels like you.',
      details_en: 'A workshop built on cutting, shaping, gluing or stitching felt to create a warm piece of art in your own design. Perfect if it is your first time.',
      duration_en: '2 hours',
      seats_en: 'Up to 6 guests',
      place_en: 'Location confirmed when you book',
      keywords_en: "",
      visible: true
    },
    {
      id: 'frame',
      name: 'تزيين الإطار',
      category: 'decor',
      short: 'اصنعي إطارًا لذكرياتكِ بالأقمشة والشرائط والصوف وغيرها.',
      details: 'نستخدم خامات متنوعة مثل الأقمشة والشرائط والصوف وغيرها لتزيين إطار يحتضن صورة تحبينها أو ذكرى غالية، أو أي فكرة تحبين أن تصنعيها بنفسكِ.',
      duration: '',
      seats: 'حتى 6 مشاركات',
      place: 'المكان يُحدَّد عند الحجز',
      price: '',
      salePrice: '',
      saleNote: '',
      images: ['', ''],
      keywords: 'اطار إطار برواز براويز صور ذكريات شرائط صوف اقمشه هديه',
      name_en: 'Frame Decorating',
      short_en: 'Make a frame for your memories with fabric, ribbon, yarn and more.',
      details_en: 'We use different materials, such as fabric, ribbon and yarn, to decorate a frame for a photo you love, a precious memory, or any idea you would like to make yourself.',
      duration_en: '',
      seats_en: 'Up to 6 guests',
      place_en: 'Location confirmed when you book',
      keywords_en: "",
      visible: true
    },
    {
      id: 'mosaic',
      name: 'فسيفساء الورق والكرتون',
      category: 'diy',
      short: 'اصنعي قاعدة لكوبكِ، أو إطارًا، أو لوحة… من قصاصات الورق والكرتون.',
      details: 'تختارين ما تصنعين: قاعدة كوب، أو إطار، أو لوحة صغيرة، ثم نرتّب معًا قصاصات الورق أو الكرتون الملوّنة في تصميم فسيفساء من اختياركِ.',
      duration: 'ساعة',
      seats: 'حتى 6 مشاركات',
      place: 'المكان يُحدَّد عند الحجز',
      price: '',
      salePrice: '',
      saleNote: '',
      images: ['', ''],
      keywords: 'فسيفساء موزاييك موزايك قاعده كوب كوستر كرتون ورق لوحه اطار',
      name_en: 'Paper & Cardboard Mosaic',
      short_en: 'Make a coaster for your cup, a frame or a picture from paper and cardboard pieces.',
      details_en: 'You choose what to make: a coaster, a frame or a small picture. Then we arrange colored paper or cardboard pieces into a mosaic design of your choice.',
      duration_en: '1 hour',
      seats_en: 'Up to 6 guests',
      place_en: 'Location confirmed when you book',
      keywords_en: "",
      visible: true
    },
    {
      id: 'flowers',
      name: 'ورد صديق للبيئة',
      category: 'eco',
      short: 'بدل أن يُرمى البلاستيك… نحوّله إلى ورد راقٍ وعصري.',
      details: 'قطعة البلاستيك التي نرميها تبقى في الأرض سنوات طويلة. في هذه الورشة نمنحها حياة ثانية: نحوّلها إلى ورد راقٍ وعصري يزيّن بيتكِ، ونصنع معًا فرقًا صغيرًا لأرضنا.',
      duration: '',
      seats: 'حتى 6 مشاركات',
      place: 'المكان يُحدَّد عند الحجز',
      price: '',
      salePrice: '',
      saleNote: '',
      images: ['', ''],
      keywords: 'ورد ورود زهور زهره باقه بلاستيك اعاده تدوير بيئه بيئة صديق للبيئه استدامه',
      name_en: 'Eco-Friendly Flowers',
      short_en: 'Instead of throwing plastic away, we turn it into elegant, modern flowers.',
      details_en: 'The plastic we throw away stays in the ground for years. In this workshop we give it a second life: we turn it into elegant, modern flowers for your home, and together make a small difference for our planet.',
      duration_en: '',
      seats_en: 'Up to 6 guests',
      place_en: 'Location confirmed when you book',
      keywords_en: "",
      visible: true
    }
  ],

  /* ---------- جدول الشهر (قبل الربط فقط) ---------- */
  // { date: '2027-01-10', time: '4:00 م', workshop: 'lamp', place: 'الخبر', place_en: 'Khobar', capacity: 6 }
  schedule: [],

  gallery: [
    { image: '', caption: 'أباجورة مزيّنة', caption_en: 'Decorated lampshade' },
    { image: '', caption: 'لوحة جوخ', caption_en: 'Felt art piece' },
    { image: '', caption: 'إطار مزيّن', caption_en: 'Decorated frame' },
    { image: '', caption: 'فسيفساء ورق', caption_en: 'Paper mosaic' },
    { image: '', caption: 'لحظة من الورشة', caption_en: 'A moment from a workshop' },
    { image: '', caption: 'جلسة في الحوش', caption_en: 'A session in the courtyard' },
    { image: '', caption: 'ورشة على الجبل', caption_en: 'A workshop on the mountain' },
    { image: '', caption: 'ورد من البلاستيك', caption_en: 'Flowers from plastic' }
  ],

  about: {
    mission: 'أن يصير الفن جزءًا من الحياة اليومية، ومساحة يبتعد فيها الناس عن الضغط ويكتشفون أنفسهم.',
    vision: 'أن تكون سوندر الوجهة الأولى في المنطقة الشرقية لمن يبحث عن تجربة إبداعية دافئة.',
    different: 'نأتي إليكِ في أماكن مفتوحة وإطلالات جميلة، والورش متنوعة ولا تحتاج أي خبرة.',
    mission_en: 'To make art part of everyday life, and a space where people step away from pressure and discover themselves.',
    vision_en: 'To be the first choice in the Eastern Province for anyone looking for a warm creative experience.',
    different_en: 'We come to you in open spaces with beautiful views, our workshops are varied, and no experience is needed.'
  }
};
