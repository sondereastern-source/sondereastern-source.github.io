/* =====================================================================
   إعدادات موقع SONDER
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
  api: 'https://script.google.com/macros/s/AKfycbz68inChAzbwecfKhy3-9DT1djej8RG04h-PW3RzGy9GgVmEXfZ0NWhRdaAW7V732n8UA/exec',

  /* ---------- التواصل ---------- */
  contact: {
    whatsapp: 'https://wa.me/message/KRWJOJL5WTKZE1',
    whatsappNumber: '+966 53 844 4309',
    tiktok: 'https://www.tiktok.com/@sonder.eastern',
    tiktokHandle: '@sonder.eastern',
    instagram: '',
    email: 'sondereastern@gmail.com'
  },

  /* ---------- الدفع والتوثيق ---------- */
  // شعارات طرق الدفع: برق وSTC Bank وurpay تظهر بالشعار بس، والتحويل البنكي بأيقونة وكلمة
  payLogos: { barq: 'images/pay-barq.png', stc: 'images/pay-stcbank.png', urpay: 'images/pay-urpay.png', iban: '' },
  payment: ['برق', 'STC Bank', 'urpay', 'تحويل بنكي'],
  payment_en: ['Barq', 'STC Bank', 'urpay', 'Bank transfer'],

  /* ---------- تتبع الإعلانات (مجاني، اختياري) ---------- */
  // الصقي المعرّف بين علامتي التنصيص. إذا الخانة فاضية ما يشتغل شي.
  // Google Analytics 4 مثل: G-XXXXXXXXXX · Meta Pixel: رقم البكسل · TikTok Pixel: معرّف البكسل
  tracking: { ga4: '', metaPixel: '', tiktokPixel: '' },

  /* ---------- الورشة الخاصة والأحساء ---------- */
  materials: 'جهّزنا لكِ طقمًا كاملًا يكفي قطعتكِ من البداية للنهاية 🤍',
  materials_en: 'We prepare a full kit for you, enough for your piece from start to finish 🤍',
  ahsa: 'تبين Sonder في الأحساء؟ جمّعي صديقاتكِ أو عائلتكِ، ونجيكم! تبدأ ورش الأحساء من 7 مشاركات، وتشمل الأبجورات والجوخ والإطارات. ونحتاج منكم بس طاولات وكراسي إذا زاد العدد عن 6.',
  ahsa_en: 'Want Sonder in Al-Ahsa? Gather your friends or family and we come to you! Al-Ahsa workshops start from 7 guests and include lampshades, felt and frames. We only need tables and chairs from you if you are more than 6.',
  ahsaShort: 'ورش الأحساء للمجموعات: من 7 مشاركات، للأبجورات والجوخ والإطارات.',
  ahsaShort_en: 'Al-Ahsa workshops are for groups: from 7 guests, for lampshades, felt and frames.',
  // ===== الشروط والأحكام وسياسة الخصوصية =====
  // كل قسم: عنوان (h) ونقاط (p). عدّلي النص بين علامتي ' ' فقط.
  policies: {
    updated: '2026-12-28',
    terms: [
      { h: 'الحجز وتأكيده', p: [
        'تختارين اليوم والورشة ووقت البداية، ويُحجز مقعدكِ مؤقتًا لمدة 30 دقيقة لإتمام التحويل ورفع صورة الإيصال من الموقع.',
        'يتأكد الحجز بعد وصول الحوالة إلى حساب Sonder فقط. صورة الإيصال وحدها لا تؤكد الحجز.',
        'يوصلكِ تأكيد الحجز على الإيميل المسجل بعد التحقق من وصول المبلغ، ومعه المكان والوقت.',
        'إذا انتهت المهلة بدون رفع الإيصال، يُلغى الحجز تلقائيًا ويصير المقعد متاحًا لغيركِ.',
        'اكتبي رقم الحجز في ملاحظة التحويل، وحوّلي المبلغ كاملًا كما يظهر لكِ عند الحجز.',
        'يُغلق الحجز لكل وقت قبل بدايته بساعة. وقد لا يُقبل الحجز الفردي المتأخر في يوم ما اكتمل فيه الحد الأدنى للحجوزات.'
      ] },
      { h: 'الطاولة المفتوحة والمقاعد', p: [
        'الطاولة المفتوحة متاحة في الدمام والخبر، وتجمع أكثر من ورشة في نفس الوقت، وتتسع لـ 6 مقاعد في نفس الوقت.',
        'الحد الأقصى في الحجز الواحد 6 مقاعد.',
        'المكان يتحدد حسب الطقس، ويوصلكِ قبل الموعد. وإذا تغيّر المكان نبلّغكِ على الإيميل.'
      ] },
      { h: 'الورش الخاصة والمخصّصة', p: [
        'الورشة الخاصة والمخصّصة طلب، ولا تتأكد إلا بعد موافقة Sonder والاتفاق على التفاصيل والسعر.',
        'الحد الأدنى في الدمام والخبر: 4 أشخاص للأبجورات والجوخ والإطارات، و5 أشخاص للفسيفساء والزهور.',
        'في الأحساء: الأبجورات والجوخ والإطارات فقط، بحد أدنى 7 أشخاص.',
        'إذا كان العدد أقل من الحد الأدنى، يُحتسب سعر الحد الأدنى.',
        'نوفر طاولة لـ 6 أشخاص، وللأعداد الأكبر نحتاج وجود طاولات وكراسي في المكان.'
      ] },
      { h: 'التأجيل والإلغاء', p: [
        'لا يُسترد المبلغ بعد تأكيد الحجز.',
        'يمكنكِ تأجيل موعدكِ من حسابكِ في الموقع إذا أبلغتِنا قبل موعد الورشة بـ 48 ساعة على الأقل، والموعد الجديد يكون خلال 30 يومًا من الموعد الأصلي، وفي وقت فيه مقاعد متاحة.',
        'إذا كان التبليغ قبل الموعد بأقل من 48 ساعة، أو لم تحضري، لا يُسترد المبلغ ولا يُنقل الحجز.',
        'إذا ألغت Sonder الورشة أو غيّرت موعدها لأي سبب، تختارين بين استرداد المبلغ كاملًا أو موعد جديد.'
      ] },
      { h: 'بطاقات الهدايا', p: [
        'بطاقة الهدية لورشة محددة وعدد أشخاص محدد، وصالحة لمدة شهرين من تاريخ الشراء.',
        'تتأكد الهدية بعد وصول الحوالة، وتصل بطاقتها للمهدى لها على الواتساب.',
        'الهدية غير مستردة، وبعد حجز موعدها تنطبق عليها سياسة التأجيل نفسها.'
      ] },
      { h: 'الأسعار والخصومات والخامات', p: [
        'الأسعار بالريال السعودي كما تظهر في الموقع وقت الحجز.',
        'سعر الورشة يشمل جميع الخامات والأدوات اللازمة لها.',
        'الخامات للاستخدام داخل الورشة، ويمكن طلب قطع إضافية بسعر رمزي.',
        'لا تُجمع الخصومات مع بعضها، ويُطبق تلقائيًا أفضل سعر متاح لكِ.',
        'أكواد الخصم تخضع لشروطها، مثل تاريخ الانتهاء وعدد مرات الاستخدام.'
      ] },
      { h: 'يوم الورشة', p: [
        'الورش في أماكن مفتوحة، فالبسي ملابس دافية في أيام البرد.',
        'تبدأ الورشة في وقتها المحدد، والتأخير لا يمدد وقت الورشة.',
        'الالتزام بالعمر المحدد في وصف الورشة إن وُجد.',
        'استخدام الأدوات حسب تعليمات المدربة. أبلغينا قبل الورشة بأي حساسية أو ظرف صحي يتعلق بالمواد المستخدمة.',
        'نصوّر الأعمال الفنية لنشرها في حسابات Sonder، ولا ننشر صورًا تظهر فيها وجوه المشاركات إلا بموافقتهن.'
      ] },
      { h: 'التقييمات', p: [
        'التقييم متاح لمن حضرت الورشة، برقم الحجز والإيميل المسجل.',
        'يظهر من الإيميل أول حرف فقط، والملاحظة الخاصة لا تُنشر.',
        'نحتفظ بحق عدم نشر أي محتوى مسيء أو مخالف.'
      ] },
      { h: 'المسؤولية والسلامة', p: [
        'المشاركة في الورشة على مسؤولية المشاركة في حدود ما يسمح به النظام، مع التزام Sonder بتوفير بيئة آمنة وأدوات مناسبة وشرح طريقة استخدامها.',
        'Sonder غير مسؤولة عن الإصابات أو الأضرار الناتجة عن عدم اتباع التعليمات أو سوء استخدام الأدوات.',
        'Sonder غير مسؤولة عن فقدان المقتنيات الشخصية أو تلفها أثناء الورشة.',
        'من هم دون 18 سنة يشاركون بموافقة ولي الأمر وعلى مسؤوليته، مع الالتزام بالعمر المحدد للورشة.',
        'يحق لـ Sonder إنهاء مشاركة أي شخص يُخل بالنظام أو يعرّض الآخرين للخطر، بدون استرداد المبلغ.',
        'الإتلاف المتعمد للأدوات أو المكان يتحمل تكلفته من تسبب فيه.'
      ] },
      { h: 'الأعمال والصور والملكية', p: [
        'القطعة اللي تصنعينها في الورشة ملككِ.',
        'الصور في الموقع توضيحية، والنتيجة النهائية لكل قطعة تختلف حسب عمل المشاركة وذوقها، ولا تُعد سببًا لاسترداد المبلغ.',
        'تصاميم Sonder ومحتوى الموقع وصوره وشعاره ملك لـ Sonder، ولا يجوز نسخها أو استخدامها تجاريًا بدون إذن مكتوب.'
      ] },
      { h: 'أحكام عامة', p: [
        'إتمام الحجز يعني قراءة هذه الشروط والموافقة عليها.',
        'المشاركة مسؤولة عن صحة البيانات اللي تكتبها عند الحجز، وعن تحويل المبلغ كاملًا للحساب الصحيح. التحويل الناقص لا يؤكد الحجز.',
        'لا تتحمل Sonder مسؤولية التأخير أو الإلغاء بسبب ظروف خارجة عن إرادتها، مثل الظروف الجوية أو قرارات الجهات الرسمية، ويُعرض في هذه الحالة استرداد المبلغ أو موعد بديل.',
        'يحق لـ Sonder تحديث هذه الشروط، وتُطبق على كل حجز الشروط المنشورة وقت إتمامه.',
        'تخضع هذه الشروط لأنظمة المملكة العربية السعودية، وتختص الجهات القضائية المختصة في المملكة بالنظر في أي خلاف.'
      ] },
      { h: 'عن Sonder', p: [
        'Sonder نشاط يعمل بوثيقة عمل حر رقم FL-508993265، ويمكن التحقق منها في منصة العمل الحر.',
        'للاستفسارات: واتساب +966 53 844 4309 أو sondereastern@gmail.com'
      ] }
    ],
    terms_en: [
      { h: 'Booking and confirmation', p: [
        'You choose the day, the workshop and your start time, and your seat is held for 30 minutes so you can make the transfer and upload the receipt on the website.',
        'A booking is confirmed only once the transfer reaches the Sonder account. A receipt image alone does not confirm a booking.',
        'Your confirmation, with the location and time, is sent to your registered email after the transfer is verified.',
        'If the time runs out without a receipt, the booking is cancelled automatically and the seat is released.',
        'Write your booking number in the transfer note and transfer the full amount shown at booking.',
        'Booking for each time closes one hour before it starts. A late individual booking may not be accepted on a day that has not reached its minimum bookings.'
      ] },
      { h: 'The open table and seats', p: [
        'The open table is available in Dammam and Khobar. It hosts several workshops at the same time and seats 6 at a time.',
        'One booking can include up to 6 seats.',
        'The location is set by the weather and sent to you before the workshop. If it changes, we email you.'
      ] },
      { h: 'Private and custom workshops', p: [
        'Private and custom workshops are requests. They are confirmed only after Sonder approves and the details and price are agreed.',
        'Minimum in Dammam and Khobar: 4 people for lampshades, felt and frames, and 5 people for mosaic and flowers.',
        'In Al-Ahsa: lampshades, felt and frames only, from 7 people.',
        'If you are fewer than the minimum, the minimum price applies.',
        'We bring a table for 6. For larger groups, the venue needs to have tables and chairs.'
      ] },
      { h: 'Postponing and cancelling', p: [
        'The amount is not refundable after your booking is confirmed.',
        'You can postpone from your account if you tell us at least 48 hours before the workshop. The new date must be within 30 days of the original one, at a time with free seats.',
        'With less than 48 hours\' notice, or if you do not attend, the amount is not refunded and the booking cannot be moved.',
        'If Sonder cancels or reschedules a workshop for any reason, you choose a full refund or a new date.'
      ] },
      { h: 'Gift cards', p: [
        'A gift card is for a specific workshop and number of people, and is valid for two months from purchase.',
        'The gift is confirmed once the transfer is received, and its card is sent to the recipient on WhatsApp.',
        'Gifts are not refundable. Once booked, the same postponing policy applies.'
      ] },
      { h: 'Prices, discounts and materials', p: [
        'Prices are in Saudi riyals as shown on the website at the time of booking.',
        'The workshop price includes all the materials and tools needed.',
        'Materials are for use during the workshop. Extra pieces can be requested for a small price.',
        'Discounts cannot be combined. The best available price is applied automatically.',
        'Discount codes are subject to their own terms, such as expiry date and number of uses.'
      ] },
      { h: 'On the day', p: [
        'Workshops are outdoors, so dress warm on cold days.',
        'Workshops start on time. Arriving late does not extend the workshop.',
        'Please respect any age limit shown in the workshop description.',
        'Use tools as the instructor explains. Tell us before the workshop about any allergy or health condition related to the materials.',
        'We photograph the artwork to share on Sonder accounts. We do not publish photos showing participants\' faces without their consent.'
      ] },
      { h: 'Reviews', p: [
        'Reviews are open to guests who attended, using their booking number and registered email.',
        'Only the first letter of the email is shown, and private notes are never published.',
        'We may choose not to publish offensive or inappropriate content.'
      ] },
      { h: 'Liability and safety', p: [
        'Participation is at the participant\'s own responsibility to the extent permitted by law. Sonder provides a safe setting, suitable tools and instructions on how to use them.',
        'Sonder is not responsible for injuries or damage resulting from not following instructions or misusing tools.',
        'Sonder is not responsible for the loss of or damage to personal belongings during the workshop.',
        'Participants under 18 take part with a guardian\'s consent and under the guardian\'s responsibility, and must meet the workshop\'s age limit.',
        'Sonder may end the participation of anyone who disrupts the workshop or puts others at risk, without a refund.',
        'Anyone who deliberately damages tools or the venue bears the cost.'
      ] },
      { h: 'Artwork, photos and ownership', p: [
        'The piece you make in the workshop is yours.',
        'Photos on the website are for illustration. Each final piece varies with the participant\'s own work and taste, and this is not a reason for a refund.',
        'Sonder\'s designs, website content, photos and logo belong to Sonder and may not be copied or used commercially without written permission.'
      ] },
      { h: 'General terms', p: [
        'Completing a booking means you have read and agree to these terms.',
        'Participants are responsible for the accuracy of the details they enter and for transferring the full amount to the correct account. A partial transfer does not confirm a booking.',
        'Sonder is not responsible for delays or cancellations caused by circumstances beyond its control, such as weather or decisions by authorities. In that case a refund or a new date is offered.',
        'Sonder may update these terms. Each booking is governed by the terms published when it was made.',
        'These terms are governed by the laws of the Kingdom of Saudi Arabia, and the competent courts in the Kingdom have jurisdiction over any dispute.'
      ] },
      { h: 'About Sonder', p: [
        'Sonder operates under freelance document no. FL-508993265, which can be verified on the Freelance platform.',
        'Questions: WhatsApp +966 53 844 4309 or sondereastern@gmail.com'
      ] }
    ],
    privacy: [
      { h: 'البيانات اللي نجمعها', p: [
        'عند الحجز: الاسم، رقم الجوال، الإيميل، المنطقة، تفاصيل الحجز، وصورة إيصال التحويل.',
        'عند شراء هدية: اسمكِ وجوالكِ وإيميلكِ، واسم المهدى لها ورقم جوالها لإرسال البطاقة لها على الواتساب.',
        'عند إنشاء حساب: الإيميل، ويمكنكِ إضافة الاسم ورقم الجوال.',
        'عند التسجيل في العروض: الاسم ورقم الجوال، وبموافقتكِ فقط.',
        'التقييمات والاقتراحات والشكاوى وطلبات الورش الخاصة اللي ترسلينها.'
      ] },
      { h: 'لماذا نستخدمها', p: [
        'لإدارة حجزكِ، والتحقق من الدفع، وإرسال تأكيد الحجز ومكان الورشة.',
        'للتواصل معكِ بخصوص حجزكِ أو طلبكِ.',
        'لإرسال العروض والأخبار فقط إذا وافقتِ على ذلك، ويمكنكِ إلغاء الاشتراك في أي وقت.',
        'لتحسين الورش والخدمة، ومعرفة المناطق اللي تجي منها عميلاتنا.'
      ] },
      { h: 'أين تُحفظ ومن يطلع عليها', p: [
        'تُحفظ البيانات في خدمات Google (جداول البيانات وDrive والتقويم) تحت حساب Sonder.',
        'إيصالات التحويل تُحفظ في مجلد خاص لا يطلع عليه إلا صاحبة النشاط.',
        'لا نبيع بياناتكِ ولا نشاركها مع أي جهة، إلا إذا طلبها نظام أو جهة رسمية مختصة.'
      ] },
      { h: 'ما يُنشر في الموقع', p: [
        'التقييمات تُنشر بأول حرف من الإيميل فقط، مع التقييم والتعليق العام. الإيميل كاملًا ورقم الجوال والملاحظة الخاصة لا تُنشر أبدًا.'
      ] },
      { h: 'ما يُحفظ في جهازكِ', p: [
        'يحفظ الموقع في متصفحكِ اختيار اللغة، وجلسة تسجيل الدخول، والحجز اللي بانتظار التحويل، ليسهّل عليكِ الرجوع له.',
        'قد نستخدم أدوات قياس الإعلانات (Google Analytics وMeta Pixel وTikTok Pixel) لمعرفة عدد الزيارات وفعالية الإعلانات، بدون أي بيانات تعرّف عليكِ بالاسم أو الجوال. الخطوط في الموقع تُحمَّل من Google Fonts.'
      ] },
      { h: 'مدة الحفظ وحقوقكِ', p: [
        'نحتفظ ببيانات الحجز طوال المدة اللازمة لإدارة الحجوزات والسجلات المالية، وبيانات العروض حتى تلغين اشتراككِ.',
        'من حقكِ الاطلاع على بياناتكِ، وطلب تصحيحها أو حذفها، وسحب موافقتكِ على العروض، وذلك وفق نظام حماية البيانات الشخصية في المملكة العربية السعودية.',
        'لأي طلب يخص بياناتكِ: راسلينا على واتساب +966 53 844 4309 أو sondereastern@gmail.com'
      ] }
    ],
    privacy_en: [
      { h: 'What we collect', p: [
        'When you book: your name, mobile number, email, area, booking details and transfer receipt image.',
        'When you buy a gift: your name, mobile and email, and the recipient\'s name and mobile number so we can send them the card on WhatsApp.',
        'When you create an account: your email, and optionally your name and mobile number.',
        'When you sign up for offers: your name and mobile number, only with your consent.',
        'Reviews, suggestions, complaints and private workshop requests you send us.'
      ] },
      { h: 'Why we use it', p: [
        'To manage your booking, verify payment, and send your confirmation and the workshop location.',
        'To contact you about your booking or request.',
        'To send offers and news only if you agreed. You can unsubscribe at any time.',
        'To improve our workshops and service, and to know which areas our guests come from.'
      ] },
      { h: 'Where it is stored and who sees it', p: [
        'Data is stored in Google services (Sheets, Drive and Calendar) under the Sonder account.',
        'Transfer receipts are kept in a private folder that only the business owner can access.',
        'We do not sell or share your data with anyone, unless required by law or a competent authority.'
      ] },
      { h: 'What is published', p: [
        'Reviews are published with only the first letter of the email, the rating and the public comment. Full emails, mobile numbers and private notes are never published.'
      ] },
      { h: 'What is stored on your device', p: [
        'The website stores your language choice, sign-in session and any booking awaiting transfer in your browser, so you can return to it easily.',
        'We may use ad measurement tools (Google Analytics, Meta Pixel and TikTok Pixel) to count visits and measure ads, without data that identifies you by name or mobile. Website fonts are loaded from Google Fonts.'
      ] },
      { h: 'How long we keep it and your rights', p: [
        'We keep booking data for as long as needed to manage bookings and financial records, and offers data until you unsubscribe.',
        'You have the right to access your data, ask us to correct or delete it, and withdraw your consent to offers, in line with the Saudi Personal Data Protection Law.',
        'For any request about your data: WhatsApp +966 53 844 4309 or sondereastern@gmail.com'
      ] }
    ]
  },
  freelance: {
    number: 'FL-508993265',
    verifyUrl: 'https://freelance.sa',
    logo: 'images/freelance-logo.png'
  },

  logo: '',

  /* ---------- البداية ---------- */
  hero: {
    title: 'اصنعي شيئًا يشبه عالمكِ',
    eyebrow: 'ورش فنية وتجارب إبداعية في الدمام والخبر، ونجيكِ في الأحساء حسب الطلب.',
    title_en: 'Make something that feels like your world',
    eyebrow_en: 'Art workshops and creative experiences in Dammam and Khobar, and in Al-Ahsa on request.',
    images: ['images/lamp-1.jpg', 'images/mosaic-3.jpg', 'images/flowers-1.jpg']
  },
  intro: [
    'في عالمٍ أصبحنا فيه محاطين بالشاشات، وسرعة الحياة، وضغوط العمل، وتدفق المحتوى الذي لا يتوقف، صار كثيرٌ منا يعيش ما يُعرف بـ«التعفن الدماغي»: ذهنٌ مشتّت ومُرهَق من كثرة التمرير. لذلك نحتاج اليوم، أكثر من أي وقت مضى، إلى مساحة نتوقف فيها قليلًا، ونعيد اكتشاف أنفسنا، ونتواصل مع العالم من حولنا بطريقة حقيقية.',
    'بدأت فكرة Sonder من إيمانٍ شخصي بأن الفن ليس مجرد هواية أو مهارة تحتاج إلى إتقان، بل هو مساحة للهروب من ضجيج الحياة، والتعبير عن الذات، واكتشاف جوانب جديدة فينا.',
    'بالنسبة لنا، الفن ليس حكرًا على الفنانين، ولا يحتاج إلى موهبة مسبقة. كل شخص لديه جانب إبداعي يستحق أن يجد المساحة التي تسمح له بالظهور.',
    'ونؤمن أن جودة الحياة لا تُقاس فقط بما ننجزه، بل أيضًا بالتجارب التي نعيشها، والأشخاص الذين نلتقي بهم، والوقت الذي نمنحه لأنفسنا.'
  ],
  intro_en: [
    'In a world where we are surrounded by screens, a fast pace of life, work pressure and endless content, many of us now live with what is called "brain rot": a scattered mind worn out by scrolling. So today, more than ever, we need a space to pause for a moment, rediscover ourselves, and connect with the world around us in a real way.',
    'Sonder began from a personal belief that art is not just a hobby or a skill to master, but a space to escape the noise of life, express ourselves and discover new sides of who we are.',
    'For us, art does not belong only to artists, and it needs no prior talent. Everyone has a creative side that deserves the space to show itself.',
    'And we believe that quality of life is not measured only by what we achieve, but also by the experiences we live, the people we meet, and the time we give ourselves.'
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
      minutes: 120, minPrivate: 4, minAhsa: 7, lampTypes: { plastic: true, fabric: true },
      name: 'ورشة تزيين الأبجورات',
      category: 'decor',
      short: 'حوّلي أبجورتكِ إلى قطعة ديكور تعكس ذوقكِ!',
      details: 'تخيّلي أن يكون الضوء في غرفتكِ من صنع يديكِ. خلال ساعتين من الإبداع، تختارين أبجورتكِ (بلاستيك أو قماش)، وتختارين ألوانكِ وتصميمكِ، وتتعلّمين الرسم والتلوين عليها لتحوّلي أبجورة عادية إلى قطعة ديكور فريدة تشبه ذوقكِ وتحمل لمستكِ الخاصة.\n\nتجربة عملية تشمل الخامات والأدوات والتوجيه خطوة بخطوة، وفي نهايتها تأخذين معكِ قطعة صنعتِها بنفسكِ.',
      duration: 'ساعتان',
      seats: 'حتى 6 مشاركات',
      place: 'المكان يُحدَّد حسب الطقس',
      price: 299,
      salePrice: '',
      saleNote: '',
      saleNote_en: '',
      images: ['images/lamp-1.jpg'],
      keywords: 'اباجوره ابجوره اباجورة لمبه لمبة اضاءه إضاءة نور ضوء انارة مصباح غرفه ديكور تلوين رسم قماش بلاستيك',
      name_en: 'Lampshade Decorating Workshop',
      short_en: 'Turn your lampshade into a decor piece that reflects your taste!',
      details_en: 'Imagine the light in your room made by your own hands. In two creative hours you choose your lampshade (plastic or fabric), pick your colours and design, and learn to paint it, turning an ordinary lampshade into a unique decor piece that matches your taste and carries your personal touch.\n\nA hands-on experience that includes all materials, tools and step-by-step guidance, and at the end you take home a piece you made yourself.',
      duration_en: '2 hours',
      seats_en: 'Up to 6 guests',
      place_en: 'Location set by the weather',
      keywords_en: "",
      visible: true
    },
    {
      id: 'felt',
      minutes: 120, minPrivate: 4, minAhsa: 7,
      name: 'ورشة فنون الجوخ',
      category: 'craft',
      short: 'عندكِ فكرة في بالك؟ خلّيها تصير حقيقة بالجوخ!',
      details: 'خيالكِ هو نقطة البداية. في هذه الورشة تتعلّمين أساسيات العمل بالجوخ: القص، والتشكيل، واللصق، وغرزات الخياطة اليدوية البسيطة. ثم تطبّقين ما تعلّمتِه لتحوّلي فكرتكِ إلى قطعة فنية من تصميمكِ، سواء كانت إطارًا صغيرًا، أو معلّقة زينة، أو أي تصميم آخر تختارينه.\n\nتجربة عملية تشمل جميع الخامات والأدوات، مع التوجيه خطوة بخطوة، لتخرجي في نهايتها بقطعة صنعتِها بنفسكِ.',
      duration: 'ساعتان',
      seats: 'حتى 6 مشاركات',
      place: 'المكان يُحدَّد حسب الطقس',
      price: 199,
      salePrice: '',
      saleNote: '',
      images: ['images/felt-2.jpg'],
      keywords: 'جوخ لباد قماش خياطه خياطة قص لصق تشكيل تطريز',
      name_en: 'Felt Arts Workshop',
      short_en: 'Have an idea in mind? Make it real with felt!',
      details_en: 'Your imagination is the starting point. In this workshop you learn the basics of working with felt: cutting, shaping, gluing and simple hand stitches. Then you apply what you learned to turn your idea into an art piece of your own design, whether a small frame, a hanging decoration or any other design you choose.\n\nA hands-on experience that includes all materials and tools, with step-by-step guidance, so you leave with a piece you made yourself.',
      duration_en: '2 hours',
      seats_en: 'Up to 6 guests',
      place_en: 'Location set by the weather',
      keywords_en: "",
      visible: true
    },
    {
      id: 'frame',
      minutes: 90, minPrivate: 4, minAhsa: 7,
      name: 'ورشة تزيين الإطارات',
      category: 'decor',
      short: 'صورتكِ المفضلة تستاهل إطارًا مميزًا!',
      details: 'اكتشفي طرق تنسيق الأقمشة والشرائط والصوف، وتعلّمي تقنيات اللف والتغليف والتزيين لتصميم إطار فني باستخدام الورق المقوّى، وتحويله إلى قطعة ديكور فريدة تحمل ذوقكِ ولمستكِ الخاصة.\n\nتجربة إبداعية تشمل مجموعة متنوعة من الخامات والأدوات، مع التوجيه خطوة بخطوة، لتخرجي في نهايتها بإطار مميز صنعته يداكِ.',
      duration: 'ساعة ونصف',
      seats: 'حتى 6 مشاركات',
      place: 'المكان يُحدَّد حسب الطقس',
      price: 149,
      salePrice: '',
      saleNote: '',
      images: ['images/frame-2.jpg'],
      keywords: 'اطار إطار برواز براويز صور ذكريات شرائط صوف اقمشه هديه',
      name_en: 'Frame Decorating Workshop',
      short_en: 'Your favourite photo deserves a special frame!',
      details_en: 'Discover how to combine fabrics, ribbons and wool, and learn wrapping, covering and decorating techniques to design an art frame from cardboard and turn it into a unique decor piece with your own taste and touch.\n\nA creative experience that includes a variety of materials and tools, with step-by-step guidance, so you leave with a special frame made by your own hands.',
      duration_en: '1.5 hours',
      seats_en: 'Up to 6 guests',
      place_en: 'Location set by the weather',
      keywords_en: "",
      visible: true
    },
    {
      id: 'mosaic',
      minutes: 60, minPrivate: 5, minAhsa: 0,
      name: 'ورشة بديل الفسيفساء بالورق المقوى',
      category: 'diy',
      short: 'اكتشفي كيف تتحول الخطوط والألوان إلى عمل فني بتفاصيل بارزة ولمعة تشبه الفسيفساء!',
      details: 'في هذه الورشة تتعلّمين تقنيات تشكيل الورق المقوى وإضافة العمق للتصميم، ثم تطبيق طبقة لامعة تمنحه مظهرًا فنيًا مميزًا. تجربة عملية تجمع بين التشكيل والتنسيق والتفاصيل، تشمل جميع الخامات والأدوات والتوجيه خطوة بخطوة، لتصنعي لوحة فنية بتصميمكِ الخاص.',
      duration: 'ساعة',
      seats: 'حتى 6 مشاركات',
      place: 'المكان يُحدَّد حسب الطقس',
      price: 99,
      salePrice: '',
      saleNote: '',
      images: ['images/mosaic-3.jpg'],
      keywords: 'فسيفساء موزاييك موزايك قاعده كوب كوستر كرتون ورق لوحه اطار',
      name_en: 'Cardboard Mosaic Alternative Workshop',
      short_en: 'Discover how lines and colours become an artwork with raised details and a mosaic-like shine!',
      details_en: 'In this workshop you learn techniques for shaping cardboard and adding depth to your design, then applying a glossy layer that gives it a distinctive artistic look. A hands-on experience that combines shaping, arranging and detail, and includes all materials, tools and step-by-step guidance, so you create an art piece of your own design.',
      duration_en: '1 hour',
      seats_en: 'Up to 6 guests',
      place_en: 'Location set by the weather',
      keywords_en: "",
      visible: true
    },
    {
      id: 'flowers',
      minutes: 60, minPrivate: 5, minAhsa: 0,
      name: 'ورشة صناعة الزهور بالخامات البلاستيكية',
      category: 'eco',
      short: 'نحوّل البلاستيك إلى فن، ونصنع من البساطة زهرة تدوم.',
      details: 'اكتشفي فن تشكيل الزهور واصنعي قطعة فنية مستوحاة من جمال الطبيعة!\n\nفي هذه التجربة، نتعلم كيف نشكّل البتلات ونضيف لها الانحناءات والتفاصيل باستخدام تقنيات القص والتشكيل الحراري والتلوين. سنستخدم خامات بلاستيكية ونعيد توظيفها بطريقة فنية مبتكرة لنصنع زهرة بتصميم وألوان تعكس ذوقك الخاص.\n\nتجربة تجمع بين الإبداع والتجريب، وتمنحك فرصة لتتعلمي مهارة جديدة وتأخذي معك قطعة فنية من صنع يديكِ.',
      duration: 'ساعة',
      seats: 'حتى 6 مشاركات',
      place: 'المكان يُحدَّد حسب الطقس',
      price: 99,
      salePrice: '',
      saleNote: '',
      images: ['images/flowers-1.jpg'],
      keywords: 'ورد ورود زهور زهره باقه بلاستيك اعاده تدوير بيئه بيئة صديق للبيئه استدامه',
      name_en: 'Flowers from Plastic Workshop',
      short_en: 'We turn plastic into art, and make from simple things a flower that lasts.',
      details_en: 'Discover the art of shaping flowers and make an art piece inspired by the beauty of nature!\n\nIn this experience we learn how to shape petals and add curves and details using cutting, heat-shaping and colouring techniques. We reuse plastic materials in a creative way to make a flower with a design and colours that reflect your own taste.\n\nAn experience that combines creativity and experimentation, gives you the chance to learn a new skill, and lets you take home an art piece made by your own hands.',
      duration_en: '1 hour',
      age: 'للأعمار 14 سنة فما فوق',
      age_en: 'Ages 14+',
      seats_en: 'Up to 6 guests',
      place_en: 'Location set by the weather',
      keywords_en: "",
      visible: true
    }
  ],

  /* ---------- جدول الشهر (يظهر قبل الربط فقط، وبعد الربط يجي من الجدول) ---------- */
  // الأحد–الأربعاء 5:30–8:30 م، والخميس–السبت 1:00–8:30 م. المكان مبدئي حسب توقعات الطقس
  days: [
    { date: '2027-01-04', place: 'بحر الراكة', note: 'توقع قريب: مطر خفيف محتمل مساءً' },
    { date: '2027-01-05', place: 'جبل الشعلة' },
    { date: '2027-01-06', place: 'بحر الراكة' },
    { date: '2027-01-07', place: 'جبل الشعلة' },
    { date: '2027-01-08', place: 'بحر الراكة' },
    { date: '2027-01-09', place: 'جبل الشعلة' },
    { date: '2027-01-10', place: 'جبل المريكبات', note: 'احتمال مطر' },
    { date: '2027-01-11', place: 'جبل المريكبات' },
    { date: '2027-01-12', place: 'بحر الراكة' },
    { date: '2027-01-13', place: 'جبل الشعلة' },
    { date: '2027-01-14', place: 'جبل المريكبات' },
    { date: '2027-01-15', place: 'بحر الراكة' },
    { date: '2027-01-16', place: 'جبل الشعلة' },
    { date: '2027-01-17', place: 'بحر الراكة' },
    { date: '2027-01-18', place: 'جبل الشعلة' },
    { date: '2027-01-19', place: 'جبل المريكبات', note: 'احتمال مطر' },
    { date: '2027-01-20', place: 'جبل المريكبات' },
    { date: '2027-01-21', place: 'جبل المريكبات' },
    { date: '2027-01-22', place: 'بحر الراكة' },
    { date: '2027-01-23', place: 'جبل الشعلة' },
    { date: '2027-01-24', place: 'بحر الراكة' },
    { date: '2027-01-25', place: 'جبل الشعلة' },
    { date: '2027-01-26', place: 'بحر الراكة', note: 'احتمال مطر' },
    { date: '2027-01-27', place: 'جبل المريكبات' },
    { date: '2027-01-28', place: 'يُحدد حسب الطقس' },
    { date: '2027-01-29', place: 'يُحدد حسب الطقس' },
    { date: '2027-01-30', place: 'يُحدد حسب الطقس' },
    { date: '2027-01-31', place: 'يُحدد حسب الطقس' }
  ],

  gallery: [
    { image: 'images/lamp-1.jpg', caption: 'أباجورة مزيّنة', caption_en: 'Decorated lampshade' },
    { image: 'images/felt-2.jpg', caption: 'إطار نجمة من الجوخ', caption_en: 'Felt star frame' },
    { image: 'images/frame-2.jpg', caption: 'إطار مزيّن بالسدو', caption_en: 'Frame decorated with Sadu fabric' },
    { image: 'images/mosaic-3.jpg', caption: 'قواعد أكواب فسيفساء', caption_en: 'Mosaic coasters' },
    { image: 'images/flowers-1.jpg', caption: 'ورد من البلاستيك', caption_en: 'Flowers made from plastic' }
  ],

  about: {
    mission: 'نصنع تجارب فنية واجتماعية تجمع الناس حول الإبداع، وتمنحهم فرصة لتجربة أشياء جديدة، وتكوين علاقات وذكريات تتجاوز حدود الحياة اليومية.',
    vision: 'أن نكون جزءًا من ثقافة مجتمعية تجعل الفن والتجارب الإبداعية جزءًا من أسلوب الحياة، وتدعم المواهب المحلية، وتساهم في تنمية الاقتصاد الإبداعي في المملكة العربية السعودية.',
    different: 'أينما تكونين نأتي: مكان مفتوح، أو مكان تختارينه، أو مؤسسة ومدرسة ومهرجان، بورش متنوعة وخامات مشمولة، وبدون أي خبرة.',
    mission_en: 'We create artistic and social experiences that bring people together around creativity, give them a chance to try new things, and build connections and memories beyond everyday life.',
    vision_en: 'To be part of a community culture that makes art and creative experiences part of everyday life, supports local talent, and contributes to growing the creative economy in Saudi Arabia.',
    different_en: 'Wherever you are, we come: an open space, a place you choose, or an organization, school or festival, with varied workshops, materials included, and no experience needed.',
    // قسم «التعفن الدماغي» تحت «عن SONDER». احذفي title لإخفائه.
    screen: {
      title: 'ودّك تنقذ مخّك من التعفن الدماغي؟',
      text: '«التعفن الدماغي» لم يعد مجرد مزحة على الإنترنت؛ فقد اختارته قواميس أكسفورد كلمةَ عام 2024. وفي مراجعة علمية نُشرت عام 2025 شملت 71 دراسة وأكثر من 98 ألف مشارك من المراهقين والبالغين، ارتبط الإكثار من مشاهدة المقاطع القصيرة بضعف الانتباه والقدرة على ضبط النفس، وبارتفاع القلق والتوتر. وتوصي منظمة الصحة العالمية بأن يبتعد الرضّع دون السنة عن الشاشات تمامًا، وألا يتجاوز وقتها ساعةً واحدة يوميًا للأطفال حتى الرابعة.\n\nفي المقابل، وجدت دراسة من جامعة دريكسل أن 45 دقيقة من العمل الفني خفّضت هرمون التوتر لدى 75٪ من المشاركين، مهما كانت خبرتهم في الفن.\n\nوهذا ما نقدّمه في Sonder: وقت بعيد عن الشاشة، يداكِ مشغولتان، وتركيزكِ في قطعة تصنعينها بنفسكِ.',
      sources: [
        { label: 'أكسفورد', label_en: 'Oxford', url: 'https://www.pbs.org/newshour/world/brain-rot-is-oxfords-word-of-the-year' },
        { label: 'المراجعة العلمية', label_en: 'Scientific review', url: 'https://doi.org/10.1037/bul0000498' },
        { label: 'منظمة الصحة العالمية', label_en: 'WHO', url: 'https://www.who.int/news/item/24-04-2019-to-grow-up-healthy-children-need-to-sit-less-and-play-more' },
        { label: 'دراسة دريكسل', label_en: 'Drexel study', url: 'https://pubmed.ncbi.nlm.nih.gov/27695158/' }
      ],
      points: [
        'تركيز على عمل واحد، بدل التنقّل بين عشرات المقاطع.',
        'إبداع بيديكِ، بدل المشاهدة فقط.',
        'حديث حقيقي مع ناس حولكِ، بدل الإشعارات.',
        'قطعة ملموسة ترجعين فيها للبيت، تذكّركِ بوقت كان لكِ.'
      ],
      title_en: 'Want to save your brain from "brain rot"?',
      text_en: '"Brain rot" is no longer just an internet joke: Oxford chose it as its 2024 word of the year. A scientific review published in 2025, covering 71 studies and more than 98,000 teenagers and adults, linked heavy short-video watching with weaker attention and self-control, and with higher anxiety and stress. The World Health Organization recommends no screen time at all for babies under one, and no more than one hour a day for children up to four.\n\nOn the other hand, a Drexel University study found that 45 minutes of making art lowered the stress hormone in 75% of participants, whatever their art experience.\n\nThat is what we offer at Sonder: time away from the screen, your hands busy, and your focus on a piece you make yourself.',
      points_en: [
        'Focus on one piece of work, instead of jumping between dozens of videos.',
        'Create with your hands, instead of only watching.',
        'Real conversation with people around you, instead of notifications.',
        'A real piece to take home, a reminder of time that was yours.'
      ]
    }
  }
};
