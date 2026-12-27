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
  payment: ['برق', 'STC Pay', 'urpay', 'تحويل بنكي'],
  payment_en: ['Barq', 'STC Pay', 'urpay', 'Bank transfer'],
  // ===== الشروط والأحكام وسياسة الخصوصية =====
  // كل قسم: عنوان (h) ونقاط (p). عدّلي النص بين علامتي ' ' فقط.
  policies: {
    updated: '2026-12-27',
    terms: [
      { h: 'الحجز وتأكيده', p: [
        'يُحجز المقعد مؤقتًا لمدة 30 دقيقة من وقت الحجز، لإتمام التحويل ورفع صورة الإيصال من الموقع.',
        'يتأكد الحجز بعد استلام الحوالة في حساب سوندر فقط. صورة الإيصال وحدها لا تؤكد الحجز.',
        'يوصلكِ تأكيد الحجز على الإيميل المسجل بعد التحقق من وصول المبلغ.',
        'إذا انتهت المهلة بدون رفع الإيصال، يُلغى الحجز تلقائيًا ويصير المقعد متاحًا لغيركِ.',
        'اكتبي رقم الحجز في ملاحظة التحويل، وحوّلي المبلغ كاملًا بحسابه الظاهر لكِ عند الحجز.'
      ] },
      { h: 'المقاعد والمجموعات', p: [
        'الحد الأقصى في الحجز الفردي 6 مقاعد للموعد الواحد.',
        'حجوزات المجموعات من 7 إلى 15 شخصًا وحجوزات الشركات والجهات تُعتبر طلبات، ولا تتأكد إلا بعد موافقة سوندر والاتفاق على التفاصيل والسعر.'
      ] },
      { h: 'الإلغاء والتغيير', p: [
        'يمكن إلغاء الحجز حتى 48 ساعة قبل موعد الورشة، ولا يمكن الإلغاء بعد ذلك.',
        'عند الإلغاء خلال المدة المسموحة، يُسترد المبلغ بنفس طريقة الدفع أو يُنقل الحجز لموعد آخر حسب اختياركِ.',
        'عند الإلغاء بعد المدة المسموحة أو عدم الحضور، لا يُسترد المبلغ ولا يُنقل الحجز لموعد آخر أو لشخص آخر.',
        'إذا ألغت سوندر الورشة أو غيّرت موعدها لأي سبب، يُسترد المبلغ كاملًا أو يُنقل الحجز لموعد آخر، والاختيار لكِ.',
        'طلبات الإلغاء والتغيير تُرسل عبر واتساب مع رقم الحجز.'
      ] },
      { h: 'الأسعار والخصومات', p: [
        'الأسعار بالريال السعودي كما تظهر في الموقع وقت الحجز.',
        'لا تُجمع الخصومات مع بعضها، ويُطبق تلقائيًا أفضل سعر متاح لكِ.',
        'أكواد الخصم تخضع لشروطها، مثل تاريخ الانتهاء وعدد مرات الاستخدام.'
      ] },
      { h: 'يوم الورشة', p: [
        'يُرسل لكِ مكان الورشة مع تأكيد الحجز.',
        'تبدأ الورشة في وقتها المحدد، والتأخير لا يمدد وقت الورشة.',
        'الالتزام بالعمر المحدد في وصف الورشة إن وُجد.',
        'استخدام الأدوات حسب تعليمات المدربة. أبلغينا قبل الورشة بأي حساسية أو ظرف صحي يتعلق بالمواد المستخدمة.',
        'نصوّر الأعمال الفنية لنشرها في حسابات سوندر، ولا ننشر صورًا تظهر فيها وجوه المشاركات إلا بموافقتهن.'
      ] },
      { h: 'المسؤولية والسلامة', p: [
        'المشاركة في الورشة على مسؤولية المشاركة في حدود ما يسمح به النظام، مع التزام سوندر بتوفير بيئة آمنة وأدوات مناسبة وشرح طريقة استخدامها.',
        'سوندر غير مسؤولة عن الإصابات أو الأضرار الناتجة عن عدم اتباع التعليمات أو سوء استخدام الأدوات.',
        'سوندر غير مسؤولة عن فقدان المقتنيات الشخصية أو تلفها أثناء الورشة.',
        'من هم دون 18 سنة يشاركون بموافقة ولي الأمر وعلى مسؤوليته، مع الالتزام بالعمر المحدد للورشة.',
        'يحق لسوندر إنهاء مشاركة أي شخص يُخل بالنظام أو يعرّض الآخرين للخطر، بدون استرداد المبلغ.',
        'الإتلاف المتعمد للأدوات أو المكان يتحمل تكلفته من تسبب فيه.'
      ] },
      { h: 'الأعمال والصور والملكية', p: [
        'القطعة اللي تصنعينها في الورشة ملككِ.',
        'الصور في الموقع توضيحية، والنتيجة النهائية لكل قطعة تختلف حسب عمل المشاركة وذوقها، ولا تُعد سببًا لاسترداد المبلغ.',
        'تصاميم سوندر ومحتوى الموقع وصوره وشعاره ملك لسوندر، ولا يجوز نسخها أو استخدامها تجاريًا بدون إذن مكتوب.'
      ] },
      { h: 'أحكام عامة', p: [
        'إتمام الحجز يعني قراءة هذه الشروط والموافقة عليها.',
        'المشاركة مسؤولة عن صحة البيانات اللي تكتبها عند الحجز، وعن تحويل المبلغ كاملًا للحساب الصحيح. التحويل الناقص لا يؤكد الحجز.',
        'لا تتحمل سوندر مسؤولية التأخير أو الإلغاء بسبب ظروف خارجة عن إرادتها، مثل الظروف الجوية أو قرارات الجهات الرسمية، ويُعرض في هذه الحالة استرداد المبلغ أو موعد بديل.',
        'يحق لسوندر تحديث هذه الشروط، وتُطبق على كل حجز الشروط المنشورة وقت إتمامه.',
        'تخضع هذه الشروط لأنظمة المملكة العربية السعودية، وتختص الجهات القضائية المختصة في المملكة بالنظر في أي خلاف.'
      ] },
      { h: 'عن سوندر', p: [
        'سوندر نشاط يعمل بوثيقة عمل حر رقم FL-508993265، ويمكن التحقق منها في منصة العمل الحر.',
        'للاستفسارات والطلبات: واتساب +966 53 844 4309.'
      ] }
    ],
    terms_en: [
      { h: 'Booking and confirmation', p: [
        'Your seat is held for 30 minutes after booking so you can make the transfer and upload the receipt on the website.',
        'A booking is confirmed only once the transfer reaches the SONDER account. A receipt image alone does not confirm a booking.',
        'Your confirmation is sent to your registered email after the transfer is verified.',
        'If the time runs out without a receipt, the booking is cancelled automatically and the seat is released.',
        'Write your booking number in the transfer note and transfer the full amount shown at booking.'
      ] },
      { h: 'Seats and groups', p: [
        'An individual booking can include up to 6 seats per session.',
        'Group bookings of 7 to 15 people and company bookings are requests. They are confirmed only after SONDER approves and the details and price are agreed.'
      ] },
      { h: 'Cancellation and changes', p: [
        'Bookings can be cancelled up to 48 hours before the workshop. Cancellation is not possible after that.',
        'If you cancel within the allowed time, the amount is refunded by the same payment method or the booking is moved to another session, as you choose.',
        'If you cancel after the allowed time or do not attend, the amount is not refunded and the booking cannot be moved to another session or person.',
        'If SONDER cancels or reschedules a workshop for any reason, you get a full refund or a new session, as you choose.',
        'Send cancellation and change requests on WhatsApp with your booking number.'
      ] },
      { h: 'Prices and discounts', p: [
        'Prices are in Saudi riyals as shown on the website at the time of booking.',
        'Discounts cannot be combined. The best available price is applied automatically.',
        'Discount codes are subject to their own terms, such as expiry date and number of uses.'
      ] },
      { h: 'On the day', p: [
        'The location is sent to you with your booking confirmation.',
        'Workshops start on time. Arriving late does not extend the workshop.',
        'Please respect any age limit shown in the workshop description.',
        'Use tools as the instructor explains. Tell us before the workshop about any allergy or health condition related to the materials.',
        'We photograph the artwork to share on SONDER accounts. We do not publish photos showing participants\' faces without their consent.'
      ] },
      { h: 'Liability and safety', p: [
        'Participation is at the participant\'s own responsibility to the extent permitted by law. SONDER provides a safe setting, suitable tools and instructions on how to use them.',
        'SONDER is not responsible for injuries or damage resulting from not following instructions or misusing tools.',
        'SONDER is not responsible for the loss of or damage to personal belongings during the workshop.',
        'Participants under 18 take part with a guardian\'s consent and under the guardian\'s responsibility, and must meet the workshop\'s age limit.',
        'SONDER may end the participation of anyone who disrupts the workshop or puts others at risk, without a refund.',
        'Anyone who deliberately damages tools or the venue bears the cost.'
      ] },
      { h: 'Artwork, photos and ownership', p: [
        'The piece you make in the workshop is yours.',
        'Photos on the website are for illustration. Each final piece varies with the participant\'s own work and taste, and this is not a reason for a refund.',
        'SONDER\'s designs, website content, photos and logo belong to SONDER and may not be copied or used commercially without written permission.'
      ] },
      { h: 'General terms', p: [
        'Completing a booking means you have read and agree to these terms.',
        'Participants are responsible for the accuracy of the details they enter and for transferring the full amount to the correct account. A partial transfer does not confirm a booking.',
        'SONDER is not responsible for delays or cancellations caused by circumstances beyond its control, such as weather or decisions by authorities. In that case a refund or a new session is offered.',
        'SONDER may update these terms. Each booking is governed by the terms published when it was made.',
        'These terms are governed by the laws of the Kingdom of Saudi Arabia, and the competent courts in the Kingdom have jurisdiction over any dispute.'
      ] },
      { h: 'About SONDER', p: [
        'SONDER operates under freelance document no. FL-508993265, which can be verified on the Freelance platform.',
        'For questions and requests: WhatsApp +966 53 844 4309.'
      ] }
    ],
    privacy: [
      { h: 'البيانات اللي نجمعها', p: [
        'عند الحجز: الاسم، رقم الجوال، الإيميل، تفاصيل الحجز، وصورة إيصال التحويل.',
        'عند إنشاء حساب: الإيميل، ويمكنكِ إضافة الاسم ورقم الجوال.',
        'عند التسجيل في العروض: الاسم ورقم الجوال، وبموافقتكِ فقط.',
        'التقييمات والاقتراحات والشكاوى اللي ترسلينها.'
      ] },
      { h: 'لماذا نستخدمها', p: [
        'لإدارة حجزكِ، والتحقق من الدفع، وإرسال تأكيد الحجز ومكان الورشة.',
        'للتواصل معكِ بخصوص حجزكِ أو طلبكِ.',
        'لإرسال العروض والأخبار فقط إذا وافقتِ على ذلك، ويمكنكِ إلغاء الاشتراك في أي وقت.',
        'لتحسين الورش والخدمة.'
      ] },
      { h: 'أين تُحفظ ومن يطلع عليها', p: [
        'تُحفظ البيانات في خدمات Google (جداول البيانات وDrive) تحت حساب سوندر.',
        'إيصالات التحويل تُحفظ في مجلد خاص لا يطلع عليه إلا صاحبة النشاط.',
        'لا نبيع بياناتكِ ولا نشاركها مع أي جهة، إلا إذا طلبها نظام أو جهة رسمية مختصة.'
      ] },
      { h: 'ما يُنشر في الموقع', p: [
        'التقييمات تُنشر بعد مراجعتها، بالاسم كما كتبتيه مع التقييم والتعليق فقط. رقم الجوال والإيميل لا يُنشران أبدًا.'
      ] },
      { h: 'ما يُحفظ في جهازكِ', p: [
        'يحفظ الموقع في متصفحكِ اختيار اللغة، وجلسة تسجيل الدخول، والحجز اللي بانتظار التحويل، ليسهّل عليكِ الرجوع له.',
        'لا نستخدم أدوات إعلانات أو تتبّع. الخطوط في الموقع تُحمَّل من Google Fonts.'
      ] },
      { h: 'مدة الحفظ وحقوقكِ', p: [
        'نحتفظ ببيانات الحجز طوال المدة اللازمة لإدارة الحجوزات والسجلات المالية، وبيانات العروض حتى تلغين اشتراككِ.',
        'من حقكِ الاطلاع على بياناتكِ، وطلب تصحيحها أو حذفها، وسحب موافقتكِ على العروض، وذلك وفق نظام حماية البيانات الشخصية في المملكة العربية السعودية.',
        'لأي طلب يخص بياناتكِ: راسلينا على واتساب +966 53 844 4309.'
      ] }
    ],
    privacy_en: [
      { h: 'What we collect', p: [
        'When you book: your name, mobile number, email, booking details and transfer receipt image.',
        'When you create an account: your email, and optionally your name and mobile number.',
        'When you sign up for offers: your name and mobile number, only with your consent.',
        'Reviews, suggestions and complaints you send us.'
      ] },
      { h: 'Why we use it', p: [
        'To manage your booking, verify payment, and send your confirmation and the workshop location.',
        'To contact you about your booking or request.',
        'To send offers and news only if you agreed. You can unsubscribe at any time.',
        'To improve our workshops and service.'
      ] },
      { h: 'Where it is stored and who sees it', p: [
        'Data is stored in Google services (Sheets and Drive) under the SONDER account.',
        'Transfer receipts are kept in a private folder that only the business owner can access.',
        'We do not sell or share your data with anyone, unless required by law or a competent authority.'
      ] },
      { h: 'What is published', p: [
        'Reviews are published after approval, with the name as you wrote it, the rating and the comment only. Mobile numbers and emails are never published.'
      ] },
      { h: 'What is stored on your device', p: [
        'The website stores your language choice, sign-in session and any booking awaiting transfer in your browser, so you can return to it easily.',
        'We do not use advertising or tracking tools. Website fonts are loaded from Google Fonts.'
      ] },
      { h: 'How long we keep it and your rights', p: [
        'We keep booking data for as long as needed to manage bookings and financial records, and offers data until you unsubscribe.',
        'You have the right to access your data, ask us to correct or delete it, and withdraw your consent to offers, in line with the Saudi Personal Data Protection Law.',
        'For any request about your data: WhatsApp +966 53 844 4309.'
      ] }
    ]
  },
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
    images: ['images/lamp-1.jpg', 'images/mosaic-3.jpg', 'images/flowers-1.jpg']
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
      images: ['images/lamp-1.jpg'],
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
      price: 199,
      salePrice: '',
      saleNote: '',
      images: ['images/felt-2.jpg'],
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
      price: 149,
      salePrice: '',
      saleNote: '',
      images: ['images/frame-2.jpg'],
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
      price: 99,
      salePrice: '',
      saleNote: '',
      images: ['images/mosaic-3.jpg'],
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
      price: 99,
      salePrice: '',
      saleNote: '',
      images: ['images/flowers-1.jpg'],
      keywords: 'ورد ورود زهور زهره باقه بلاستيك اعاده تدوير بيئه بيئة صديق للبيئه استدامه',
      name_en: 'Eco-Friendly Flowers',
      short_en: 'Instead of throwing plastic away, we turn it into elegant, modern flowers.',
      details_en: 'The plastic we throw away stays in the ground for years. In this workshop we give it a second life: we turn it into elegant, modern flowers for your home, and together make a small difference for our planet.',
      duration_en: '',
      age: 'للأعمار 14 سنة فما فوق',
      age_en: 'Ages 14+',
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
    { image: 'images/lamp-1.jpg', caption: 'أباجورة مزيّنة', caption_en: 'Decorated lampshade' },
    { image: 'images/felt-2.jpg', caption: 'إطار نجمة من الجوخ', caption_en: 'Felt star frame' },
    { image: 'images/frame-2.jpg', caption: 'إطار مزيّن بالسدو', caption_en: 'Frame decorated with Sadu fabric' },
    { image: 'images/mosaic-3.jpg', caption: 'قواعد أكواب فسيفساء', caption_en: 'Mosaic coasters' },
    { image: 'images/flowers-1.jpg', caption: 'ورد من البلاستيك', caption_en: 'Flowers made from plastic' }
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
