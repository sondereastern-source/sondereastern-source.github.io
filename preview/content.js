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
  api: '',

  /* ---------- التواصل ---------- */
  contact: {
    whatsapp: 'https://wa.me/966538444309',
    whatsappNumber: '+966 53 844 4309',
    tiktok: 'https://www.tiktok.com/@sonder.eastern',
    tiktokHandle: '@sonder.eastern',
    instagram: '',
    email: 'info@sondereastern.com'
  },

  /* ---------- الدفع والتوثيق ---------- */
  // شعارات طرق الدفع: برق وSTC Bank وurpay تظهر بالشعار بس، والتحويل البنكي بأيقونة وكلمة
  payLogos: { barq: 'images/pay-barq.png', stc: 'images/pay-stcbank.png', urpay: 'images/pay-urpay.png', iban: '' },
  payment: ['برق', 'STC Bank', 'urpay', 'تحويل بنكي'],
  // بيانات التحويل الاحتياطية: تطلع لو الجدول ما رد. البيانات الأساسية تُعدَّل من لوحة التحكم ← الدفع والإعدادات
  pay: [
    { id: 'barq', name: 'برق', name_en: 'Barq', value: '0501219722', holder: 'Hadeel Alhamadi' },
    { id: 'stc', name: 'STC Bank', name_en: 'STC Bank', value: '0501219722', holder: 'Hadeel Alhamadi' },
    { id: 'urpay', name: 'urpay', name_en: 'urpay', value: '0501219722', holder: 'Hadeel Alhamadi' },
    { id: 'iban', name: 'تحويل بنكي – الراجحي أعمال', name_en: 'Bank transfer – Al Rajhi Business', value: 'SA6880000503608016214563', holder: 'Hadeel Alhamadi' }
  ],
  payment_en: ['Barq', 'STC Bank', 'urpay', 'Bank transfer'],

  /* ---------- تتبع الإعلانات (مجاني، اختياري) ---------- */
  // الصقي المعرّف بين علامتي التنصيص. إذا الخانة فاضية ما يشتغل شي.
  // Google Analytics 4 مثل: G-XXXXXXXXXX · Meta Pixel: رقم البكسل · TikTok Pixel: معرّف البكسل
  tracking: { ga4: '', metaPixel: '', tiktokPixel: '' },

  /* ---------- الورشة الخاصة والأحساء ---------- */
  materials: 'طقم كامل من الخامات يكفي القطعة من البداية للنهاية 🤍',
  materials_en: 'A full kit of materials, enough for your piece from start to finish 🤍',
  ahsa: 'يسعدنا القدوم إليكم في الأحساء بورش خاصة للعائلات والمجموعات، ابتداءً من 7 مشاركين، للأبجورات والجوخ والإطارات. وللأعداد التي تزيد على 6، يُرجى توفير طاولات وكراسٍ.',
  ahsa_en: 'We are happy to come to you in Al-Ahsa with private workshops for families and groups, from 7 guests, for lampshades, felt and frames. For groups larger than 6, please provide tables and chairs.',
  ahsaShort: 'ورش الأحساء للمجموعات: من 7 مشاركين فأكثر، لورش الأبجورات والجوخ والإطارات.',
  ahsaShort_en: 'Al-Ahsa workshops are for groups: from 7 guests, for lampshades, felt and frames.',
  // ===== الشروط والأحكام وسياسة الخصوصية =====
  // كل قسم: عنوان (h) ونقاط (p). عدّلي النص بين علامتي ' ' فقط.
  policies: {
    updated: '2026-12-30',
    terms: [
      { h: 'الحجز وتأكيده', p: [
        'يتم اختيار اليوم والورشة ووقت البداية، ويُحجز المقعد مؤقتًا لمدة 30 دقيقة لإتمام التحويل ورفع صورة الإيصال من الموقع.',
        'يتأكد الحجز بعد وصول المبلغ إلى حساب Sonder فقط، ولا تؤكد صورة الإيصال وحدها الحجز.',
        'يُرسل تأكيد الحجز إلى البريد الإلكتروني المسجّل بعد التحقق من وصول المبلغ، متضمنًا المكان والوقت.',
        'عند انتهاء المهلة دون رفع الإيصال، يُلغى الحجز تلقائيًا ويصبح المقعد متاحًا.',
        'يُرجى كتابة رقم الحجز في ملاحظة التحويل، وتحويل المبلغ كاملًا كما يظهر عند الحجز.',
        'يُغلق الحجز لكل وقت قبل بدايته بساعة، وقد لا يُقبل الحجز الفردي المتأخر في يوم لم يكتمل فيه الحد الأدنى للحجوزات.'
      ] },
      { h: 'الطاولة المفتوحة والمقاعد', p: [
        'الطاولة المفتوحة متاحة في الدمام والخبر، وتجمع أكثر من ورشة في الوقت نفسه، وتتسع لـ 6 مقاعد.',
        'الحد الأقصى في الحجز الواحد 6 مقاعد.',
        'يُحدَّد المكان حسب الطقس ويُرسل قبل الموعد، وفي حال تغييره يُرسل إشعار عبر البريد الإلكتروني.'
      ] },
      { h: 'الورش الخاصة والمخصّصة', p: [
        'الورشة الخاصة والمخصّصة طلب، ولا تتأكد إلا بعد موافقة Sonder والاتفاق على التفاصيل والسعر.',
        'الحد الأدنى في الدمام والخبر: 4 أشخاص للأبجورات والجوخ والإطارات، و5 أشخاص للفسيفساء والزهور.',
        'في الأحساء: الأبجورات والجوخ والإطارات فقط، بحد أدنى 7 أشخاص.',
        'إذا كان العدد أقل من الحد الأدنى، يُحتسب سعر الحد الأدنى.',
        'نوفّر طاولة لـ 6 أشخاص، وتحتاج الأعداد الأكبر إلى توفّر طاولات وكراسٍ في المكان.',
        'لا تُقبل طلبات الورش الخاصة في المنازل والاستراحات للمجموعات المكوّنة من رجال فقط، ويُشترط أن تضم المجموعة نساءً.'
      ] },
      { h: 'الورش في المنازل والاستراحات', p: [
        'تُقام الورشة في المكان الذي يحدده العميل، ويُرسل العنوان كاملًا مع رابط الموقع على الخريطة عند تقديم الطلب.',
        'يُشترط حضور إحدى السيدات من أصحاب المكان أو من المجموعة طوال مدة الورشة.',
        'يُرجى توفير مساحة مناسبة وإضاءة كافية، وطاولات وكراسٍ إذا زاد العدد على 6 أشخاص.',
        'يصل فريق Sonder قبل الموعد بـ 30 دقيقة للتجهيز، وتبدأ الورشة وتنتهي في الوقت المتفق عليه.',
        'يكون الأطفال تحت إشراف ذويهم طوال الورشة.',
        'يُرجى إبعاد القطع الثمينة عن منطقة العمل، ولا تتحمل Sonder مسؤولية أي أضرار ناتجة عن عدم الالتزام بذلك.',
        'يحق لـ Sonder الاعتذار عن إقامة الورشة إذا لم تتوفر هذه الشروط عند الوصول، ولا يُسترد المبلغ في هذه الحالة.'
      ] },
      { h: 'الاحترام والسلامة', p: [
        'تلتزم Sonder ببيئة آمنة ومحترمة، ولا تتسامح مع أي سلوك غير لائق أو تحرّش بأي شكل، سواء كان لفظيًا أو جسديًا أو كتابيًا أو إلكترونيًا.',
        'يحق لـ Sonder إيقاف الورشة ومغادرة المكان فورًا عند حدوث أي سلوك غير لائق أو أي موقف يهدد سلامة الفريق أو المشاركين، ولا يُسترد المبلغ في هذه الحالة.',
        'يُشترط أن تطابق المجموعة الحاضرة ما ورد في الطلب من حيث العدد والتكوين، ويحق لـ Sonder الاعتذار عن إقامة الورشة عند الوصول إذا اختلفت، دون استرداد المبلغ.',
        'يُمنع تصوير المدرّبة أو فريق Sonder، أو نشر أي صور أو مقاطع لهم، دون موافقتهم.',
        'يُمنع أي نشاط مخالف للأنظمة أثناء الورشة، ويحق لـ Sonder إنهاء الورشة فورًا عند حدوثه.',
        'يحق لـ Sonder رفض أي طلبات مستقبلية من الأشخاص أو الجهات التي خالفت هذه الشروط.',
        'تحتفظ Sonder ببيانات الطلب (الاسم ورقم الجوال والعنوان)، ويحق لها إبلاغ الجهات المختصة عند الحاجة.'
      ] },
      { h: 'التأجيل والإلغاء', p: [
        'لا يُسترد المبلغ بعد تأكيد الحجز.',
        'يمكن تأجيل الموعد من الحساب في الموقع قبل موعد الورشة بـ 48 ساعة على الأقل، على أن يكون الموعد الجديد خلال 30 يومًا من الموعد الأصلي وفي وقت تتوفر فيه مقاعد.',
        'عند الإبلاغ قبل الموعد بأقل من 48 ساعة أو عدم الحضور، لا يُسترد المبلغ ولا يُنقل الحجز.',
        'إذا ألغت Sonder الورشة أو غيّرت موعدها لأي سبب، يُتاح الاختيار بين استرداد المبلغ كاملًا أو موعد جديد.'
      ] },
      { h: 'بطاقات الهدايا', p: [
        'بطاقة الهدية لورشة محددة وعدد أشخاص محدد، وصالحة لمدة شهرين من تاريخ الشراء.',
        'تتأكد الهدية بعد وصول المبلغ، وتُرسل البطاقة إلى المُهدى إليه عبر الواتساب.',
        'الهدية غير مستردة، وبعد حجز موعدها تنطبق عليها سياسة التأجيل نفسها.',
        'يحق للمُهدي إرسال الهدية دون إظهار اسمه للمُهدى إليه.',
        'لا يُسترد مبلغ الهدية إذا رفضها المُهدى إليه أو لم يستخدمها خلال مدة صلاحيتها.'
      ] },
      { h: 'الأسعار والخصومات والخامات', p: [
        'الأسعار بالريال السعودي كما تظهر في الموقع وقت الحجز.',
        'يشمل سعر الورشة جميع الخامات والأدوات اللازمة لها.',
        'الخامات مخصّصة للاستخدام داخل الورشة، ويمكن طلب قطع إضافية بسعر رمزي.',
        'لا تُجمع الخصومات، ويُطبَّق تلقائيًا أفضل سعر متاح.',
        'تخضع أكواد الخصم لشروطها، مثل تاريخ الانتهاء وعدد مرات الاستخدام.'
      ] },
      { h: 'يوم الورشة', p: [
        'تُقام الورش في أماكن مفتوحة، ويُنصح بارتداء ملابس دافئة في أيام البرد.',
        'تبدأ الورشة في وقتها المحدد، ولا يمدّد التأخير وقتها.',
        'يُرجى الالتزام بالعمر المحدد في وصف الورشة إن وُجد.',
        'يُرجى استخدام الأدوات وفق تعليمات المدرّب، وإبلاغنا قبل الورشة بأي حساسية أو ظرف صحي يتعلق بالمواد المستخدمة.',
        'نصوّر الأعمال الفنية لنشرها في حسابات Sonder، ولا ننشر صورًا تظهر فيها وجوه المشاركين إلا بموافقتهم.'
      ] },
      { h: 'التقييمات', p: [
        'التقييم متاح لمن حضر الورشة، برقم الحجز والبريد الإلكتروني المسجّل.',
        'يظهر أول حرف من البريد الإلكتروني فقط، ولا تُنشر الملاحظة الخاصة.',
        'تُنشر الصور المرفقة بالتقييم بعد مراجعتها، بحد أقصى 3 صور لكل تقييم.',
        'نحتفظ بحق عدم نشر أي محتوى مسيء أو مخالف.'
      ] },
      { h: 'المسؤولية والسلامة', p: [
        'المشاركة في الورشة على مسؤولية المشارك في حدود ما يسمح به النظام، مع التزام Sonder بتوفير بيئة آمنة وأدوات مناسبة وشرح طريقة استخدامها.',
        'تتضمن بعض الورش استخدام أدوات مثل المقصات ومسدس الغراء الحراري والإبر، وبإتمام الحجز يُقرّ المشارك بعلمه بذلك وبالتزامه بتعليمات المدرّب وإرشادات السلامة.',
        'تُخلي Sonder مسؤوليتها عن أي إصابات أو أضرار يتعرّض لها المشارك أثناء الورشة، ما لم تكن ناتجة عن تقصير مباشر من Sonder.',
        'لا تتحمل Sonder مسؤولية الإصابات أو الأضرار الناتجة عن عدم اتباع التعليمات أو سوء استخدام الأدوات.',
        'لا تتحمل Sonder مسؤولية فقدان المقتنيات الشخصية أو تلفها أثناء الورشة.',
        'يشارك من هم دون 18 عامًا بموافقة ولي الأمر وعلى مسؤوليته، مع الالتزام بالعمر المحدد للورشة.',
        'يحق لـ Sonder إنهاء مشاركة أي شخص يُخلّ بالنظام أو يعرّض الآخرين للخطر، دون استرداد المبلغ.',
        'يتحمّل من يتسبّب في إتلاف متعمّد للأدوات أو المكان تكلفةَ ذلك.'
      ] },
      { h: 'الأعمال والصور والملكية', p: [
        'القطعة المصنوعة في الورشة ملك لصاحبها.',
        'الصور في الموقع توضيحية، وتختلف النتيجة النهائية لكل قطعة حسب عمل المشارك وذوقه، ولا يُعد ذلك سببًا لاسترداد المبلغ.',
        'تصاميم Sonder ومحتوى الموقع وصوره وشعاره ملك لـ Sonder، ولا يجوز نسخها أو استخدامها تجاريًا دون إذن مكتوب.'
      ] },
      { h: 'أحكام عامة', p: [
        'إتمام الحجز يعني قراءة هذه الشروط والموافقة عليها.',
        'يتحمّل المشارك مسؤولية صحة البيانات المدخلة عند الحجز، وتحويل المبلغ كاملًا إلى الحساب الصحيح، ولا يؤكد التحويل الناقص الحجز.',
        'لا تتحمل Sonder مسؤولية التأخير أو الإلغاء بسبب ظروف خارجة عن إرادتها، مثل الظروف الجوية أو قرارات الجهات الرسمية، ويُعرض في هذه الحالة استرداد المبلغ أو موعد بديل.',
        'يحق لـ Sonder تحديث هذه الشروط، وتُطبَّق على كل حجز الشروط المنشورة وقت إتمامه.',
        'تخضع هذه الشروط لأنظمة المملكة العربية السعودية، وتختص الجهات القضائية في المملكة بالنظر في أي خلاف.'
      ] },
      { h: 'عن Sonder', p: [
        'يعمل Sonder بوثيقة عمل حر رقم FL-508993265، ويمكن التحقق منها عبر منصة العمل الحر.',
        'للاستفسارات: واتساب +966 53 844 4309 أو info@sondereastern.com'
      ] }
    ],
    terms_en: [
      { h: 'Booking and confirmation', p: [
        'Choose the day, workshop and start time, and your seat is held for 30 minutes to complete the transfer and upload the receipt on the website.',
        'A booking is confirmed only once the amount reaches Sonder\'s account; the receipt image alone does not confirm it.',
        'The confirmation, with the location and time, is sent to the registered email after the amount is verified.',
        'If the time runs out without a receipt, the booking is cancelled automatically and the seat becomes available.',
        'Please write the booking number in the transfer note, and transfer the full amount shown at booking.',
        'Booking for each time closes one hour before it starts, and a late individual booking may not be accepted on a day that has not reached the minimum.'
      ] },
      { h: 'The open table and seats', p: [
        'The open table is available in Dammam and Khobar, brings more than one workshop together at the same time, and has 6 seats.',
        'A single booking can include up to 6 seats.',
        'The location is set by the weather and sent before the workshop; if it changes, a notice is sent by email.'
      ] },
      { h: 'Private and custom workshops', p: [
        'Private and custom workshops are requests, confirmed only after Sonder approves and the details and price are agreed.',
        'The minimum in Dammam and Khobar: 4 people for lampshades, felt and frames, and 5 people for mosaic and flowers.',
        'In Al-Ahsa: lampshades, felt and frames only, with a minimum of 7 people.',
        'If the group is smaller than the minimum, the minimum price applies.',
        'We provide a table for 6; larger groups need tables and chairs at the venue.',
        'Private workshops at homes and rest houses are not accepted for men-only groups; the group must include women.'
      ] },
      { h: 'Workshops at homes and rest houses', p: [
        'The workshop takes place at the location the customer chooses; the full address and a map link are sent with the request.',
        'A woman from the hosts or the group must be present for the whole workshop.',
        'Please provide a suitable space with enough light, and tables and chairs for groups larger than 6.',
        'The Sonder team arrives 30 minutes early to set up, and the workshop starts and ends at the agreed time.',
        'Children stay under their parents’ supervision throughout the workshop.',
        'Please keep valuable items away from the work area; Sonder is not responsible for damage resulting from not doing so.',
        'Sonder may decline to hold the workshop if these requirements are not met on arrival, and the amount is not refunded in that case.'
      ] },
      { h: 'Respect and safety', p: [
        'Sonder is committed to a safe and respectful environment and does not tolerate inappropriate behaviour or harassment of any kind, whether verbal, physical, written or online.',
        'Sonder may stop the workshop and leave immediately if any inappropriate behaviour occurs or the safety of the team or participants is at risk; the amount is not refunded in that case.',
        'The group present must match the request in number and makeup; Sonder may decline to hold the workshop on arrival if it does not, without a refund.',
        'Photographing the instructor or the Sonder team, or publishing photos or videos of them, is not allowed without their consent.',
        'Any activity that breaks the law is not allowed during the workshop, and Sonder may end the workshop immediately if it occurs.',
        'Sonder may refuse future requests from people or organisations that broke these terms.',
        'Sonder keeps the request details (name, phone number and address) and may report to the competent authorities when needed.'
      ] },
      { h: 'Postponement and cancellation', p: [
        'The amount is not refunded after the booking is confirmed.',
        'You can move your booking from your account on the website at least 48 hours before the workshop, to a date within 30 days of the original one with free seats.',
        'With less than 48 hours\' notice, or if you do not attend, the amount is not refunded and the booking cannot be moved.',
        'If Sonder cancels or reschedules the workshop for any reason, you can choose a full refund or a new date.'
      ] },
      { h: 'Gift cards', p: [
        'A gift card is for a specific workshop and number of people, and is valid for two months from purchase.',
        'The gift is confirmed once the amount arrives, and the card is sent to the recipient on WhatsApp.',
        'Gifts are non-refundable, and once a date is booked the same postponement policy applies.',
        'The giver may send the gift without showing their name to the recipient.',
        'The gift amount is not refunded if the recipient declines it or does not use it within its validity.'
      ] },
      { h: 'Prices, discounts and materials', p: [
        'Prices are in Saudi riyals as shown on the website at the time of booking.',
        'The workshop price includes all the materials and tools needed.',
        'Materials are for use during the workshop; extra pieces can be requested for a small fee.',
        'Discounts cannot be combined; the best available price is applied automatically.',
        'Discount codes are subject to their conditions, such as expiry date and number of uses.'
      ] },
      { h: 'On the day', p: [
        'Workshops take place outdoors; warm clothes are recommended on cold days.',
        'The workshop starts on time, and late arrival does not extend it.',
        'Please respect any age stated in the workshop description.',
        'Please use the tools as the instructor explains, and tell us before the workshop about any allergy or health condition related to the materials.',
        'We photograph the artworks to share on Sonder\'s accounts, and do not publish photos showing participants\' faces without their consent.'
      ] },
      { h: 'Reviews', p: [
        'Reviews are open to those who attended, using the booking number and registered email.',
        'Only the first letter of the email is shown, and private notes are never published.',
        'Photos attached to a review are published after review, up to 3 photos per review.',
        'We reserve the right not to publish offensive or inappropriate content.'
      ] },
      { h: 'Responsibility and safety', p: [
        'Participation is at the participant\'s own responsibility to the extent permitted by law, with Sonder committed to a safe environment, suitable tools and explaining how to use them.',
        'Some workshops involve tools such as scissors, hot glue guns and needles; by booking, the participant acknowledges this and agrees to follow the instructor\'s directions and safety guidance.',
        'Sonder is not liable for any injury or damage to the participant during the workshop, unless caused by Sonder\'s direct negligence.',
        'Sonder is not liable for injury or damage resulting from not following instructions or misusing tools.',
        'Sonder is not liable for the loss of or damage to personal belongings during the workshop.',
        'Those under 18 take part with a guardian\'s consent and under the guardian\'s responsibility, respecting the workshop\'s age.',
        'Sonder may end the participation of anyone who disrupts the workshop or puts others at risk, without a refund.',
        'Anyone who deliberately damages the tools or venue bears the cost.'
      ] },
      { h: 'Work, photos and ownership', p: [
        'The piece made in the workshop belongs to its maker.',
        'Photos on the website are illustrative; each final piece differs with the participant\'s work and taste, and this is not a reason for a refund.',
        'Sonder\'s designs, website content, photos and logo belong to Sonder and may not be copied or used commercially without written permission.'
      ] },
      { h: 'General', p: [
        'Completing a booking means you have read and accepted these terms.',
        'The participant is responsible for the accuracy of the details entered and for transferring the full amount to the correct account; a partial transfer does not confirm the booking.',
        'Sonder is not responsible for delays or cancellations due to circumstances beyond its control, such as weather or official decisions; in that case a refund or another date is offered.',
        'Sonder may update these terms; each booking is governed by the terms published when it was made.',
        'These terms are governed by the laws of Saudi Arabia, and the courts of the Kingdom have jurisdiction over any dispute.'
      ] },
      { h: 'About Sonder', p: [
        'Sonder operates under Freelance Document No. FL-508993265, which can be verified on the Freelance platform.',
        'For enquiries: WhatsApp +966 53 844 4309 or info@sondereastern.com'
      ] }
    ],
    privacy: [
      { h: 'البيانات التي نجمعها', p: [
        'عند الحجز: الاسم، ورقم الجوال، والبريد الإلكتروني، والمنطقة، وتفاصيل الحجز، وصورة إيصال التحويل.',
        'عند شراء هدية: بيانات المُهدي (الاسم والجوال والبريد الإلكتروني)، واسم المُهدى إليه ورقم جواله لإرسال البطاقة عبر الواتساب. ويحق للمُهدي عدم إظهار اسمه للمُهدى إليه، فتصل البطاقة دون ذكر اسمه، وتبقى بياناته محفوظة لدى Sonder لإدارة الهدية فقط.',
        'عند إنشاء حساب: البريد الإلكتروني، مع إمكانية إضافة الاسم ورقم الجوال.',
        'عند التسجيل في العروض: الاسم ورقم الجوال، وبالموافقة فقط.',
        'التقييمات وصورها، والاقتراحات والشكاوى، وطلبات الورش الخاصة.'
      ] },
      { h: 'أغراض الاستخدام', p: [
        'إدارة الحجز، والتحقق من الدفع، وإرسال تأكيد الحجز ومكان الورشة.',
        'التواصل بخصوص الحجز أو الطلب.',
        'إرسال العروض والأخبار عند الموافقة فقط، مع إمكانية إلغاء الاشتراك في أي وقت.',
        'تحسين الورش والخدمة، ومعرفة المناطق التي يأتي منها المشاركون.'
      ] },
      { h: 'أين تُحفظ ومن يطّلع عليها', p: [
        'تُحفظ البيانات في خدمات Google (جداول البيانات وDrive والتقويم) تحت حساب Sonder.',
        'تُحفظ إيصالات التحويل في مجلد خاص لا يطّلع عليه إلا صاحب النشاط.',
        'لا نبيع البيانات ولا نشاركها مع أي جهة، إلا إذا طلبها نظام أو جهة رسمية مختصة.'
      ] },
      { h: 'ما يُنشر في الموقع', p: [
        'تُنشر التقييمات بأول حرف من البريد الإلكتروني فقط، مع التقييم والتعليق العام والصور بعد مراجعتها. ولا يُنشر البريد الإلكتروني كاملًا ولا رقم الجوال ولا الملاحظة الخاصة أبدًا.'
      ] },
      { h: 'ما يُحفظ في الجهاز', p: [
        'يحفظ الموقع في المتصفح اختيار اللغة، وجلسة تسجيل الدخول، والحجز الذي بانتظار التحويل، لتسهيل الرجوع إليه.',
        'قد نستخدم أدوات قياس الإعلانات (Google Analytics وMeta Pixel وTikTok Pixel) لمعرفة عدد الزيارات وفعالية الإعلانات، دون أي بيانات تعرّف بالاسم أو الجوال. وتُحمَّل خطوط الموقع من Google Fonts.'
      ] },
      { h: 'مدة الحفظ والحقوق', p: [
        'نحتفظ ببيانات الحجز طوال المدة اللازمة لإدارة الحجوزات والسجلات المالية، وببيانات العروض حتى إلغاء الاشتراك.',
        'يحق لصاحب البيانات الاطلاع عليها، وطلب تصحيحها أو حذفها، وسحب الموافقة على العروض، وفق نظام حماية البيانات الشخصية في المملكة العربية السعودية.',
        'لأي طلب يخص البيانات: واتساب +966 53 844 4309 أو info@sondereastern.com'
      ] }
    ],
    privacy_en: [
      { h: 'Data we collect', p: [
        'When you book: name, mobile number, email, area, booking details and transfer receipt image.',
        'When you buy a gift: the giver\'s name, mobile and email, and the recipient\'s name and mobile number to send the card on WhatsApp. The giver may hide their name from the recipient; the card then arrives without it, and the giver\'s details are kept by Sonder only to manage the gift.',
        'When you create an account: your email, and optionally your name and mobile number.',
        'When you sign up for offers: name and mobile number, with consent only.',
        'Reviews and their photos, suggestions and complaints, and private workshop requests.'
      ] },
      { h: 'How we use it', p: [
        'To manage the booking, verify payment, and send the confirmation and workshop location.',
        'To contact you about your booking or request.',
        'To send offers and news only with consent; you can unsubscribe at any time.',
        'To improve the workshops and service, and know which areas participants come from.'
      ] },
      { h: 'Where it is stored and who sees it', p: [
        'Data is stored in Google services (Sheets, Drive and Calendar) under Sonder\'s account.',
        'Transfer receipts are kept in a private folder that only the business owner can access.',
        'We do not sell or share data with anyone, unless required by law or a competent authority.'
      ] },
      { h: 'What appears on the website', p: [
        'Reviews are published with only the first letter of the email, the rating, the public comment and photos after review. Full emails, mobile numbers and private notes are never published.'
      ] },
      { h: 'What is stored on your device', p: [
        'The website stores your language choice, login session, and any booking awaiting transfer in your browser, so you can return to it.',
        'We may use ad measurement tools (Google Analytics, Meta Pixel and TikTok Pixel) to count visits and measure ads, without any data identifying your name or mobile. The website fonts load from Google Fonts.'
      ] },
      { h: 'Retention and your rights', p: [
        'We keep booking data for as long as needed to manage bookings and financial records, and offers data until you unsubscribe.',
        'You can access your data, ask to correct or delete it, and withdraw consent for offers, under Saudi Arabia\'s Personal Data Protection Law.',
        'For any data request: WhatsApp +966 53 844 4309 or info@sondereastern.com'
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
    title: 'اصنع شيئًا يشبه عالمك',
    eyebrow: 'ورش فنية وتجارب إبداعية في الدمام والخبر، ونأتي إلى الأحساء حسب الطلب.',
    title_en: 'Make something that feels like your world',
    eyebrow_en: 'Art workshops and creative experiences in Dammam and Khobar, and in Al-Ahsa on request.',
    images: ['images/lamp-1.jpg', 'images/felt-2.jpg', 'images/frame-2.jpg', 'images/mosaic-3.jpg', 'images/flowers-1.jpg', 'images/custom-1.jpg', 'images/gift-1.jpg']
  },
  intro: [
    'تجارب فنية عملية لا تحتاج إلى خبرة سابقة، الخامات والتوجيه علينا، والقطعة التي تصنعها لك.',
    'بدأت فكرة Sonder من إيمانٍ شخصي بأن الفن ليس مجرد هواية أو مهارة تحتاج إلى إتقان، بل هو مساحة للهروب من ضجيج الحياة، والتعبير عن الذات، واكتشاف جوانب جديدة فينا.',
    'بالنسبة لنا، الفن ليس حكرًا على الفنانين، ولا يحتاج إلى موهبة مسبقة. كل شخص لديه جانب إبداعي يستحق أن يجد المساحة التي تسمح له بالظهور.',
    'ونؤمن أن جودة الحياة لا تُقاس فقط بما ننجزه، بل أيضًا بالتجارب التي نعيشها، والأشخاص الذين نلتقي بهم، والوقت الذي نمنحه لأنفسنا.'
  ],
  intro_en: [
    'Hands-on art experiences with no experience needed: the materials and guidance are on us, and the piece you make is yours.',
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
    { id: 'decor',   name: 'تزيين', name_en: 'Decorating' },
    { id: 'upcycle', name: 'فنّ مُعاد', name_en: 'Upcycled Art' },
    { id: 'craft',   name: 'حِرف يدوية', name_en: 'Handcrafts' },
    { id: 'other',   name: 'أخرى', name_en: 'Other' }
  ],

  workshops: [
    {
      id: 'lamp',
      minutes: 120, minPrivate: 4, minAhsa: 7, lampTypes: { plastic: true, fabric: true },
      name: 'ورشة تزيين الأبجورات',
      category: 'decor',
      short: 'حوّل أبجورتك إلى قطعة ديكور تعكس ذوقك!',
      details: 'تخيّل أن يكون الضوء في غرفتك من صنع يديك. خلال ساعتين من الإبداع، تختار أبجورتك (بلاستيك أو قماش)، وتختار ألوانك وتصميمك، وتتعلّم الرسم والتلوين عليها لتحوّل أبجورة عادية إلى قطعة ديكور فريدة تشبه ذوقك وتحمل لمستك الخاصة.\n\nتجربة عملية تشمل الخامات والأدوات والتوجيه خطوة بخطوة، لتخرج في نهايتها بقطعة من صنع يدك.',
      duration: 'ساعتان',
      seats: '6 مقاعد',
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
      seats_en: '6 seats',
      place_en: 'Location set by the weather',
      keywords_en: "",
      visible: true
    },
    {
      id: 'felt',
      minutes: 120, minPrivate: 4, minAhsa: 7,
      name: 'ورشة فنون الجوخ',
      category: 'craft',
      short: 'يمكنك صناعة ما يشبهك باستخدام خامة الجوخ.',
      details: 'خيالك هو نقطة البداية. في هذه الورشة تتعلّم أساسيات العمل بالجوخ: القص، والتشكيل، واللصق، وغرزات الخياطة اليدوية البسيطة. ثم تطبّق ما تعلّمته لتحوّل فكرتك إلى قطعة فنية من تصميمك، سواء كانت إطارًا صغيرًا، أو معلّقة زينة، أو أي تصميم آخر تختاره.\n\nتجربة عملية تشمل جميع الخامات والأدوات، مع التوجيه خطوة بخطوة، لتخرج في نهايتها بقطعة من صنع يدك.',
      duration: 'ساعتان',
      seats: '6 مقاعد',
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
      seats_en: '6 seats',
      place_en: 'Location set by the weather',
      keywords_en: "",
      visible: true
    },
    {
      id: 'frame',
      minutes: 90, minPrivate: 4, minAhsa: 7,
      name: 'ورشة تزيين الإطارات',
      category: 'upcycle',
      short: 'صورتك المفضلة تستحق إطارًا مميزًا!',
      details: 'اكتشف طرق تنسيق الأقمشة والشرائط والصوف، وتعلّم تقنيات اللف والتغليف والتزيين لتصميم إطار فني باستخدام الورق المقوّى، وتحويله إلى قطعة ديكور فريدة تحمل ذوقك ولمستك الخاصة.\n\nتجربة إبداعية تشمل مجموعة متنوعة من الخامات والأدوات، مع التوجيه خطوة بخطوة، لتخرج في نهايتها بقطعة من صنع يدك.',
      duration: 'ساعة ونصف',
      seats: '6 مقاعد',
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
      seats_en: '6 seats',
      place_en: 'Location set by the weather',
      keywords_en: "",
      visible: true
    },
    {
      id: 'mosaic',
      minutes: 60, minPrivate: 5, minAhsa: 0,
      name: 'ورشة بديل الفسيفساء بالورق المقوى',
      category: 'upcycle',
      short: 'اكتشف كيف تتحول الخطوط والألوان إلى عمل فني بتفاصيل بارزة ولمعة تشبه الفسيفساء!',
      details: 'في هذه الورشة تتعلّم تقنيات تشكيل الورق المقوى وإضافة العمق للتصميم، ثم تطبيق طبقة لامعة تمنحه مظهرًا فنيًا مميزًا. تجربة عملية تجمع بين التشكيل والتنسيق والتفاصيل، وتشمل جميع الخامات والأدوات والتوجيه خطوة بخطوة، لتخرج في نهايتها بقطعة من صنع يدك.',
      duration: 'ساعة',
      seats: '6 مقاعد',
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
      seats_en: '6 seats',
      place_en: 'Location set by the weather',
      keywords_en: "",
      visible: true
    },
    {
      id: 'flowers',
      minutes: 60, minPrivate: 5, minAhsa: 0,
      name: 'ورشة صناعة الزهور بالخامات البلاستيكية',
      category: 'upcycle',
      short: 'نحوّل البلاستيك إلى فن، ونصنع من البساطة زهرة تدوم.',
      details: 'اكتشف فن تشكيل الزهور واصنع قطعة فنية مستوحاة من جمال الطبيعة!\n\nفي هذه التجربة، نتعلم كيف نشكّل البتلات ونضيف لها الانحناءات والتفاصيل باستخدام تقنيات القص والتشكيل الحراري والتلوين. سنستخدم خامات بلاستيكية ونعيد توظيفها بطريقة فنية مبتكرة لنصنع زهرة بتصميم وألوان تعكس ذوقك الخاص.\n\nتجربة تجمع بين الإبداع والتجريب، وتمنحك فرصة لتعلّم مهارة جديدة، لتخرج في نهايتها بقطعة من صنع يدك.',
      duration: 'ساعة',
      seats: '6 مقاعد',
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
      seats_en: '6 seats',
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

  // معرض أعمال المشاركين (صور حقيقية). تقدرين تضيفين أكثر من لوحة التحكم ← صور الموقع
  gallery: [
    { image: 'images/work-lamps.jpg', caption: 'ورشة تزيين الأبجورات', caption_en: 'Lampshade Decorating Workshop' },
    { image: 'images/work-felt-star.jpg', caption: 'ورشة فنون الجوخ', caption_en: 'Felt Arts Workshop' },
    { image: 'images/work-frame.jpg', caption: 'ورشة تزيين الإطارات', caption_en: 'Frame Decorating Workshop' },
    { image: 'images/work-mosaic.jpg', caption: 'ورشة بديل الفسيفساء بالورق المقوى', caption_en: 'Cardboard Mosaic Alternative Workshop' },
    { image: 'images/work-flowers.jpg', caption: 'ورشة صناعة الزهور بالخامات البلاستيكية', caption_en: 'Flowers from Plastic Workshop' },
    { image: 'images/work-felt-bear.jpg', caption: 'ورشة فنون الجوخ', caption_en: 'Felt Arts Workshop' }
  ],

  about: {
    mission: 'نصنع تجارب فنية واجتماعية تجمع الناس حول الإبداع، وتمنحهم فرصة لتجربة أشياء جديدة، وتكوين علاقات وذكريات تتجاوز حدود الحياة اليومية.',
    vision: 'أن نكون جزءًا من ثقافة مجتمعية تجعل الفن والتجارب الإبداعية جزءًا من أسلوب الحياة، وتدعم المواهب المحلية، وتساهم في تنمية الاقتصاد الإبداعي في المملكة العربية السعودية.',
    different: 'أينما تكونون نأتي: مكان مفتوح، أو مكان تختارونه، أو مؤسسة ومدرسة ومهرجان، بورش متنوعة وخامات مشمولة، ودون الحاجة إلى أي خبرة.',
    mission_en: 'We create artistic and social experiences that bring people together around creativity, give them a chance to try new things, and build connections and memories beyond everyday life.',
    vision_en: 'To be part of a community culture that makes art and creative experiences part of everyday life, supports local talent, and contributes to growing the creative economy in Saudi Arabia.',
    different_en: 'Wherever you are, we come: an open space, a place you choose, or an organization, school or festival, with varied workshops, materials included, and no experience needed.',
    // قسم «التعفن الدماغي» تحت «عن SONDER». احذفي title لإخفائه.
    screen: {
      title: 'أنقِذ ذهنك من التعفن الدماغي',
      text: 'أصبحنا محاطين بالشاشات وسرعة الحياة وتدفّق المحتوى الذي لا يتوقف، حتى صار كثيرٌ منا يعيش ما يُعرف بـ«التعفن الدماغي»: ذهنٌ مشتّت ومُرهَق من كثرة التمرير.\n\nولم يعد المصطلح مجرد مزحة على الإنترنت؛ فقد اختارته قواميس أكسفورد كلمةَ عام 2024. وفي مراجعة علمية نُشرت عام 2025 شملت 71 دراسة وأكثر من 98 ألف مشارك من المراهقين والبالغين، ارتبط الإكثار من مشاهدة المقاطع القصيرة بضعف الانتباه والقدرة على ضبط النفس، وبارتفاع القلق والتوتر. وتوصي منظمة الصحة العالمية في إرشاداتها لعام 2020 بتقليل الجلوس الطويل لكل الأعمار من 5 سنوات فما فوق، وتخصّ الأطفال واليافعين من 5 إلى 17 سنة بالحدّ من وقت الشاشات الترفيهي.\n\nفي المقابل، وجدت دراسة من جامعة دريكسل أن 45 دقيقة من العمل الفني خفّضت هرمون التوتر لدى 75٪ من المشاركين، مهما كانت خبرتهم في الفن.\n\nوهذا ما نقدّمه في Sonder: وقت بعيد عن الشاشة، تنشغل فيه اليدان، ويتجه التركيز إلى قطعة من صنع اليد.',
      sources: [
        { label: 'أكسفورد', label_en: 'Oxford', url: 'https://www.pbs.org/newshour/world/brain-rot-is-oxfords-word-of-the-year' },
        { label: 'المراجعة العلمية', label_en: 'Scientific review', url: 'https://doi.org/10.1037/bul0000498' },
        { label: 'منظمة الصحة العالمية', label_en: 'WHO', url: 'https://www.ncbi.nlm.nih.gov/books/NBK566048/' },
        { label: 'دراسة دريكسل', label_en: 'Drexel study', url: 'https://pubmed.ncbi.nlm.nih.gov/27695158/' }
      ],
      points: [
        'تركيز على عمل واحد، بدل التنقّل بين مئات المقاطع.',
        'إبداع باليد، بدل المشاهدة فقط.',
        'حديث حقيقي مع الآخرين، بدل الإشعارات.',
        'قطعة ملموسة تبقى ذكرى لوقت مميز.'
      ],
      title_en: 'Save your mind from "brain rot"',
      text_en: 'We are surrounded by screens, a fast pace of life and endless content, until many of us live with what is called \"brain rot\": a scattered mind worn out by scrolling.\n\nThe term is no longer just an internet joke: Oxford chose it as its 2024 word of the year. A scientific review published in 2025, covering 71 studies and more than 98,000 teenagers and adults, linked heavy short-video watching with weaker attention and self-control, and with higher anxiety and stress. In its 2020 guidelines, the World Health Organization recommends limiting long periods of sitting for everyone aged 5 and over, and asks children and teenagers aged 5 to 17 to limit recreational screen time.\n\nOn the other hand, a Drexel University study found that 45 minutes of making art lowered the stress hormone in 75% of participants, whatever their art experience.\n\nThat is what we offer at Sonder: time away from the screen, busy hands, and focus on a piece made by hand.',
      points_en: [
        'Focus on one piece of work, instead of jumping between hundreds of videos.',
        'Create with your hands, instead of only watching.',
        'Real conversation with others, instead of notifications.',
        'A real piece that stays as a memory of a special time.'
      ]
    }
  }
};
