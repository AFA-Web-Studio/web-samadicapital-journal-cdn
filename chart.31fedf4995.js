/* SamadiCapital Journal — نمودار و تحلیل
   v26.37 (فاز ۱): نمودارِ زنده روی Hyperliquid، SoDEX و Bybit (جای بایننس) + ذخیره‌ی تحلیلِ هر نفر برای هر نماد
   (کلیدِ sc_chart_<uid>؛ یکی روی همه‌ی دستگاه‌ها).
   v26.38 (درخواستِ مالک ۱۴۰۵/۰۹/۰۳: «سخت‌گیرانه عینِ TradingView»): جعبه‌ابزارِ کامل با همان گروه‌ها و نام‌ها،
   آهنربای دوحالته‌ی واقعی (ضعیف/قوی، Ctrl = برعکس)، نوارِ شکلِ انتخاب‌شده (رنگ/ضخامت/خط‌چین/تنظیمات/قفل/کپی/حذف)،
   برگرداندن و دوباره‌انجام، فهرستِ شکل‌ها، خط‌کش، پاک‌کن، «ماندن در حالتِ رسم»، قفل و پنهانِ همه.
   موتور: KLineChart 9.8.12 (Apache-2.0، klinecharts.min.js کنارِ همین فایل). همه‌ی شکل‌ها اختصاصی‌اند (نام‌ها با sc)
   تا آهنربا، محدوده‌ی لمس، برچسب‌ها و رفتار دقیقاً در اختیارِ خودمان باشد. سه ایرادِ خودِ کتابخانه این‌جا جبران شده:
     ۱) آهنربای «ضعیفِ» کتابخانه زیرِ کفِ کندل هرگز نمی‌چسبید و درونِ کندل همیشه می‌چسبید ⇒ آهنربای خودمان؛
     ۲) راست‌کلیک روی شکل آن را بی‌پرسش پاک می‌کرد ⇒ منوی شکل؛
     ۳) دو کلیک/ضربه‌ی سریع وسطِ رسم، شکل را با نقطه‌های ناقص «تمام» می‌کرد ⇒ همان ضربه یک نقطه می‌گذارد.
   v26.39 (درخواستِ مالک ۱۴۰۵/۰۹/۰۴: «انگلیسی هم مثلِ TradingView باشد و فارسی هم بشود انتخاب کرد»): زبانِ نمودار
   فارسی (پیش‌فرض) یا English با همان نام‌های TradingView؛ دکمه‌ی «فا | EN» در سرِ نمودار، ذخیره در prefs.lang.
   v26.40 (درخواستِ مالک ۱۴۰۵/۰۹/۰۴: «صفحه‌ی نمودار را حرفه‌ای و اصولی بزرگ کن مثلِ بقیه»): حالتِ تمام‌صفحه مثلِ TradingView
   (دکمه‌ی کنارِ اندیکاتور و Shift+F): کلاسِ ch-max روی <html> همه‌ی پنجره را به نمودار می‌دهد و اگر مرورگر اجازه دهد
   Fullscreen API نوارهای مرورگر را هم پنهان می‌کند (گوشیِ اندروید: چرخش به افقی هم آزاد می‌شود). Esc، دکمه‌ی «بازگشت»ِ
   گوشی یا رفتن به صفحه‌ی دیگر از آن بیرون می‌آورد.
   v26.40 (همان روز: «هر تنظیمی که هر دانشجو می‌زند روی نمودارش بماند»): مثلِ TradingView آخرین ظاهرِ هر ابزار
   (رنگ/ضخامت/نوعِ خط/گزینه‌ها مثلِ سطوحِ فیبو) پیش‌فرضِ شکلِ بعدیِ همان ابزار می‌شود (prefs.td، با «بازگشت به پیش‌فرض»)؛
   زوم (prefs.bs)، ارتفاعِ پنلِ اندیکاتور (prefs.ph)، دوره‌های اندیکاتور (prefs.ip، پنجره‌ی تنظیمات) و «پنهانِ همه» (prefs.hid)
   هم ذخیره می‌شوند — همه در sc_chart_<uid>، روی همه‌ی دستگاه‌ها.
   v26.41 (همان روز: «مثلِ TradingView، راحت‌تر؛ تنظیماتِ فیبو یک‌جا؛ برچسبِ فیبو سمتِ راست؛ حجم پاک نمی‌شود؛ تمِ تیره/روشن»):
   پنجره‌ی تنظیماتِ چهار زبانه‌ای (ظاهر/متن/مختصات/نمایش) با پیش‌نمایشِ زنده، جدولِ ۲۴ سطحِ فیبو با مقدار و رنگ (x.lvl)،
   جای برچسب (چپ/راست، بالا/وسط/پایین)، نمایش روی تایم‌فریم‌های انتخابی (x.vis)، دکمه‌های ⚙ و ✕ کنارِ نامِ هر اندیکاتور،
   و تمِ روشن به سبکِ TradingView (prefs.theme).
   v26.42 (مالک: «از همه لحاظ با سخت‌گیریِ خیلی بیشتر مثلِ TradingView؛ کاربرپسندتر؛ خودت منتشر کن»): تایم‌فریمِ ۳۰m و 1W
   (گوشی: فهرستِ کشویی مثلِ اپِ TradingView)، نوعِ نمودار (شمعی/توخالی/میله‌ای/خطی/ناحیه‌ای/هیکن‌آشی)، مقیاسِ لگاریتمی و درصدی،
   دکمه‌ی «بازگشت به آخرین کندل» و Alt+R، عکسِ نمودار، تنظیماتِ نمودار (رنگِ شمع‌ها، خطِ وضعیت، خطِ قیمت، سقف/کف، شبکه)،
   هفت اندیکاتورِ تازه با جست‌وجو، کپی/چسباندنِ شکل (Ctrl+C/V) و نامِ نقطه‌های ابزارِ پوزیشن.
   v26.43 (مالک: «حالتِ واچ‌لیست هم کامل داشته باشم»): واچ‌لیستِ کامل مثلِ TradingView — پنلِ کنارِ نمودار (دسکتاپ) /
   کشوی رویِ نمودار (گوشی)، چند لیستِ نام‌دار، قیمت و تغییرِ ۲۴ساعته‌ی زنده (/api/chart/quotes)، چشمکِ تغییرِ قیمت،
   افزودن/حذف، جابه‌جایی با کشیدن، مرتب‌سازیِ ستون‌ها، ↑↓ برای نمادِ بعدی؛ در prefs.wl.
   v26.44 (مالک: «لبه‌های قیمت و زمانِ نمودار با اسکرولِ موس تغییر نمی‌کند»): چرخِ موس روی محورِ قیمت = زومِ عمودی،
   روی محورِ زمان = زومِ زمان (مثلِ TradingView).
   v26.45: دسته‌ی نقطه‌ها حلقه‌ی نازکِ توخالی (نه دایره‌ی رنگیِ پُر)؛ هنگامِ رسم زیرِ نشانگر فقط یک حلقه‌ی ریز.
   v26.46 (مالک: «در تریدینگ‌ویو وسطِ رسم راست‌کلیک کنی شکلِ نیمه‌کاره پاک می‌شود»): راست‌کلیک وسطِ رسم = لغو
   (مثلِ Esc؛ قبلاً منوی راست‌کلیکِ شکلِ نیمه‌کاره باز می‌شد)؛ در قلم‌مو هم؛ دکمه‌ی ✕ در نوارِ راهنما برای گوشی.
   v26.47 (مالک: «جابه‌جاییِ لانگ و شورت و… با کیبورد انجام نمی‌شود»): شکلِ انتخاب‌شده با کلیدهای جهت جابه‌جا می‌شود،
   مثلِ TradingView: ←/→ یک کندل، ↑/↓ یک واحدِ قیمت (کوچک‌ترین رقمِ قیمت)؛ Shift = ده برابر؛ نگه‌داشتنِ کلید = یک «برگرداندن».
   v26.48 (مالک: «تنظیماتِ RSI کامل نیست» + «لانگ و شورت در TradingView سه رنگ است»): RSI عینِ TradingView — یک خطِ ۱۴ با
   میانگینِ RSI، باندهای ۷۰/۵۰/۳۰ با پس‌زمینه، سایه‌ی اشباعِ خرید/فروش، واگرایی و پنجره‌ی «ورودی‌ها / ظاهر» با پیش‌نمایشِ زنده
   (prefs.ip.RSI = فقط تفاوت با پیش‌فرض؛ آرایه‌ی قدیمی = طولِ RSI). پوزیشن: ورود خاکستری، حدِ سود سبز، حدِ ضرر قرمز
   (دسته‌ها، برچسب‌ها و نوارهای محورِ قیمت؛ محورِ زمان خاکستری) — دیگر همه آبی نیستند.
   v26.49 (مالک: «شمارشگرِ بسته شدنِ کندل هم مثلِ TradingView باشد روی هر تایم‌فریمی»): زیرِ برچسبِ قیمتِ آخر روی محور،
   در همان جعبه و همان رنگ، زمانِ باقی‌مانده تا بسته شدنِ کندل — هر ثانیه: «mm:ss»، از یک ساعت «hh:mm:ss»، از دو روز «Xd Yh».
   در «تنظیماتِ نمودار ← مقیاسِ قیمت» خاموش/روشن می‌شود (prefs.cs.cd)؛ محورِ قیمت برای جا شدنش پهن‌تر می‌شود اگر لازم باشد.
   v26.49 (مالک: «روی گوشی نمودار از نظرِ زمانی باز و بسته می‌شود ولی از نظرِ قیمتی تکان نمی‌خورد»): کتابخانه کشیدنِ انگشت روی
   محورها را اصلاً نمی‌شناخت و دوانگشتی فقط زمان را زوم می‌کرد. حالا مثلِ اپِ TradingView: کشیدنِ انگشت روی محورِ قیمت = فشرده/کشیده
   شدنِ قیمت (پایین = فشرده، بالا = کشیده؛ «A» خاموش)، روی محورِ زمان = زومِ زمان؛ دوانگشتیِ عمودی (انگشت‌ها بالا و پایینِ هم) = زومِ
   قیمت دورِ همان نقطه، دوانگشتیِ افقی = زومِ زمان مثلِ قبل. دکمه‌ی «A» یا تغییرِ نماد/تایم‌فریم مقیاسِ خودکار را برمی‌گرداند.
   v26.50 (مالک: «همه‌ی بخش‌ها را با TradingView مقایسه کن… تایم‌فریمِ ماهانه، صرافی‌های دیگر، فارکس، طلا، نفت، نقره، مس…؛
   برگرداندن و دوباره‌انجام را از پایین بیاور بالا»): ↶ ↷ در نوارِ بالا (مثلِ TradingView)؛ تایم‌فریم‌های 3m، 2H، 12H و 1M با
   «تایم‌فریم‌های محبوب» (ستاره، prefs.tff) و فهرستِ کامل؛ منبع‌ها: Hyperliquid، SoDEX، Bybit، MEXC، BingX و «بازارهای جهانی»
   (فارکس، فلزات، انرژی، شاخص‌ها، سهام، کشاورزی از Yahoo) با انتخابگرِ دسته‌دار، نامِ فارسی/انگلیسی، رقمِ اعشارِ درستِ هر بازار
   (EURUSD پنج رقم)، واچ‌لیستِ جدا (prefs.wlg) و آخرین نمادِ جدا برای کریپتو و بازارهای جهانی (prefs.lastk).
   v26.51 (همان درخواست: «RSI، مکدی و … مثلِ TradingView، کامل‌تر و کاربرپسندتر»): چارچوبِ مشترکِ اندیکاتور (SPECS) — فرمولِ Pine، رنگ و سبکِ
   پیش‌فرضِ TradingView، پنجره‌ی «ورودی‌ها / ظاهر» با پیش‌نمایشِ زنده برای MACD، حجم، MA، EMA، بولینگر و تازه‌ها: استوکاستیک، استوکاستیکِ RSI،
   ATR، VWAP (نشست/هفته/ماه با باند)، سوپرترند و ابرِ ایچیموکو (دهانه‌ها ۲۵ کندل جلو تا آینده). prefs.ip[name] = فقط تفاوت با پیش‌فرض.
   v26.52 (همان درخواست: ابزارهای رسمِ کامل‌تر مثلِ TradingView): پروفایلِ حجمِ بازه‌ی ثابت (FRVP: ۲۴ ردیف، POC، ناحیه‌ی ارزشِ ۷۰٪،
   حجمِ خرید/فروش)، VWAPِ لنگردار (با باندِ ±σ)، بادبزنِ سرعتِ فیبوناچی، بادبزنِ گن (۱/۸ تا ۸/۱)، زمانِ فیبوناچیِ روندی، چنگالِ شیف و
   شیفِ اصلاح‌شده، مستطیلِ چرخان و الگوی مثلث.
   v26.53 (مالک: پیشنهادهای ۲ و ۶ — «هشدار روی خودِ نمودار» و «انتخابِ منطقه‌ی زمانی»): مثلِ TradingView — راست‌کلیک روی نمودار
   «افزودنِ هشدار در این قیمت»، Alt+A، دکمه‌ی زنگ و زنگِ نوارِ خطِ افقی ⇒ پنجره‌ی هشدار (شرط، قیمت، لحظه‌ای/بسته شدنِ کندل، تکرار، اعلان)
   روی همان سیستمِ هشدارِ اپ؛ هشدارها خطِ نارنجیِ کشیدنی روی نمودارند (کشیدن = قیمتِ تازه، کلیک = ویرایش/توقف/حذف). ساعتِ زنده پایینِ
   نمودار با UTC±، کلیک = فهرستِ منطقه‌های زمانی (تهران، UTC، نیویورک، لندن…؛ prefs.tz) — محورِ زمان، برچسب‌ها و ابزارها همه با همان.
   v26.54 (مالک: «همه را» — اولی: بازپخشِ بازار): Bar Replay مثلِ TradingView — انتخابِ کندلِ شروع با خطِ قرمز (یا تصادفی)، پخش/مکث،
   یک کندل جلو (Shift+→)، سرعتِ ۰٫۵ تا ۱۰ کندل در ثانیه، تغییرِ تایم‌فریم همان لحظه را نگه می‌دارد؛ معامله‌ی تمرینی (خرید/فروش/بستن،
   ۱٬۰۰۰ دلار، سود و زیانِ زنده، تعداد/درصدِ برد/جمع) با نشانه روی نمودار. خروج = برگشت به داده‌ی زنده.
   v26.55 (مالک: «همه را» — دومی): بازارهای سهام و کالای خودِ Hyperliquid (HIP-3، trade.xyz؛ طلا، نقره، نفت، مس، یورو/ین، S&P 500، نزدک،
   سهام) به‌عنوانِ منبعِ «سهام و کالا (HL)» — ۲۴ساعته، واچ‌لیست و آخرین نمادِ جدا (prefs.wlx، lastk.x، rx)؛ و «مقایسه‌ی نماد» مثلِ TradingView:
   تا ۳ نماد از هر منبع به‌صورتِ خطِ رنگی روی نمودار، مقیاسِ درصدیِ خودکار و هم‌مبدأ از اولین کندلِ دیده‌شده (prefs.cmp).
   v26.56 (مالک: «همه را» — سومی): چند نمونه از یک اندیکاتور مثلِ TradingView — RSI و همه‌ی اندیکاتورهای چارچوبِ SPECS (MACD، EMA،
   بولینگر، استوکاستیک، ATR، VWAP، سوپرترند، …) تا ۳ نمونه با تنظیماتِ جدا (شناسه‌ی نمونه «RSI~2»؛ prefs.ind و prefs.ip با همان شناسه).
   دکمه‌ی «+» در فهرستِ اندیکاتورها، «×» در راهنما فقط همان نمونه را برمی‌دارد؛ سطرِ فهرست همه‌ی نمونه‌ها را خاموش/روشن می‌کند.
   v26.57 (مالک: «همه را» — آخری: ابزارهای باقی‌مانده): جعبه‌ی گن (سطوحِ ۰ تا ۱ روی قیمت و زمان، قطرها اختیاری)، الگوی سایفر،
   الگوی سه‌درایو، و «مسیر» و «چندضلعی» با تعدادِ نقطه‌ی دلخواه (۲ تا ۸؛ دوبار کلیک، Enter، Esc، راست‌کلیک یا ✓ = پایان).
   مسیرِ کوتاه‌تر از ۸ نقطه با تکرارِ نقطه‌ی آخر ذخیره می‌شود و x.n تعدادِ واقعی است (سرور همان ۸ نقطه را می‌پذیرد).
   v26.58 (مالک: «همه را» — چند نمودار کنارِ هم): چیدمانِ ۱، ۲ (کنارِ هم/زیرِ هم)، ۳ و ۴ نمودار مثلِ TradingView (فقط دسکتاپ ≥۹۰۰px).
   نمودارِ اصلی همان نمودارِ کامل است (رسم، اندیکاتور، هشدار…)؛ بقیه نمودارِ کندل + حجم با نماد/منبع/تایم‌فریمِ خودشان (پیش‌فرض: همان نماد
   در تایم‌فریم‌های دیگر)، به‌روزرسانیِ زنده، نشانگرِ هم‌زمان (زمانِ مشترک) و «⤢» = جابه‌جایی با نمودارِ اصلی. prefs.lay = { m, c: [...] }.
   v26.61 (مالک: «طلا، نقره، سکه، دلار و تتر در ایران — حرفه‌ای، با چند منبع»): منبعِ «بازارِ ایران (تومان)»: طلای ۱۸ و ۲۴، مثقال،
   سکه‌ها، دلار/یورو/پوند/درهم/لیر، نقره‌ی ۹۹۹ و ۹۲۵ از TGJU (درون‌روزی فقط امروز ⇒ پیامِ پایینِ نمودار) و تتر/USDC/رمزارزها به تومان
   از Bitpin ⇐ Tabdeal ⇐ نوبیتکس؛ منبعی که جواب داد پایینِ نمودار نوشته می‌شود. واچ‌لیست/آخرین نماد/اخیرِ جدا (wlr، lastk.r، rr).
   v26.62 (ویدیوی یکی از دانشجوها: «کانال با جابه‌جاییِ نمودار از وسط قطع می‌شود»): خطوطِ موازیِ کانال، کانالِ فیبو، سقف/کفِ صاف و
   چنگال دیگر از نقطه‌ی بریده‌شده‌ی خطِ پایه ساخته نمی‌شوند؛ همه یک بازه‌ی مشترک دارند (نوارِ کلِ شکل با قاب، extPar) و پرکردنِ
   بادبزن‌ها گوشه‌ی قاب را هم می‌پوشاند (sectorPts). کشیدنِ نمودار دیگر «کشیدن و رها کردنِ» مرورگر را راه نمی‌اندازد (🚫 و قفل‌شدنِ
   نمودار وقتی جایی از صفحه انتخاب شده بود): ناحیه‌ی نمودار انتخاب‌نشدنی است و dragstart در آن لغو می‌شود.
   v26.63 (حسام، با ویس: «در TradingView کانال را پویا می‌کشیدی و شکل را پیش از ثبتِ نقطه‌ها می‌دیدی؛ این‌جا باید سه نقطه را کور
   بزنی»): روی گوشی، وقتی ابزارِ رسم فعال است، کشیدنِ انگشت نقطه‌ی بعدی را جابه‌جا می‌کند و کلِ شکل زنده همراهش می‌آید؛ رها کردن =
   ثبت. کشیدنِ اول از نقطه‌ی اول تا دوم یک‌جا (مثلِ TradingView موبایل)؛ ضربه‌ی تنها مثلِ قبل همان‌جا نقطه می‌گذارد (touchDraw).
   v26.64 (بابک: «بازارِ ایران زیرِ ۴ ساعته فقط چند کندلِ آخر را نشان می‌دهد»): TGJU تیکِ روزهای گذشته را نمی‌دهد ⇒ سرور خودش هر ۱۵ دقیقه
   ثبت می‌کند و درون‌روزی = روزهای ثبت‌شده + امروز. پایینِ نمودار: «درون‌روزی از <تاریخ>» (irSince) یا «از امروز ثبت می‌شود» (todayOnly).
   v26.65 (مالک: «ابزارها و آن مثلثِ کوچکِ کنارشان، مثلاً ضعیف/قویِ آهنربا، با موس به‌زور کلیک می‌شوند؛ هشدار متمایز و بزرگ‌تر؛ اعدادِ قیمت
   واضح‌تر»): نوارِ ابزارِ دسکتاپ پهن‌تر با آیکونِ بزرگ‌تر و مثلثِ «بیشتر» به‌صورتِ نوارِ تمام‌قدِ جدا کنارِ هر دکمه (مثلِ TradingView)؛
   دکمه‌ی هشدار نارنجی و بزرگ‌تر، برچسبِ هشدار روی نمودار با زنگوله‌ی رسم‌شده؛ اعدادِ محورها روشن‌تر و ۱۲ پیکسل، قیمتِ آخر درشت‌تر.
   نقطه‌ی بیرون از کندل‌ها (آینده/پیش از تاریخچه): patchTimeScale زمان را با طولِ تایم‌فریم امتداد می‌دهد.
   از index.html برمی‌دارد: apiFetch, esc, SESSION, L, showToast, uiConfirm, closeSheet, coinLogo, jsArg. */
(function () {
  'use strict';
  const SOURCES = [{ id: 'hl', name: 'Hyperliquid' }, { id: 'sodex', name: 'SoDEX' }, { id: 'bybit', name: 'Bybit' }, { id: 'mexc', name: 'MEXC' }, { id: 'bingx', name: 'BingX' },
    { id: 'yahoo', name: 'Global markets', fa: 'بازارهای جهانی', g: true }, { id: 'hlx', name: 'Stocks & commodities (HL)', fa: 'سهام و کالا (HL)', g: true },
    { id: 'ir', name: 'Iran market (Toman)', fa: 'بازارِ ایران (تومان)', g: true }];
  const isG = (src = S.src) => src === 'yahoo' || src === 'hlx' || src === 'ir';   // غیرِ کریپتو (فارکس، فلزات، سهام…) — بقیه کریپتو
  const isY = (src = S.src) => src === 'yahoo';   // Yahoo: ساعتِ بازار دارد (تعطیلی ⇒ کندلِ زنده نیست)؛ HIP-3 ۲۴ساعته است
  const kindOf = (src = S.src) => src === 'yahoo' ? 'g' : src === 'hlx' ? 'x' : src === 'ir' ? 'r' : 'c';
  const hasHours = (src = S.src) => src === 'yahoo' || src === 'ir';   // بازارِ بسته (شب/تعطیل) ⇒ شمارشگرِ کندلِ زنده نه
  const KIND_DEF = { c: 'BTC', g: 'GOLD', x: 'GOLD', r: 'GOLD18' };   // واچ‌لیست/آخرین نماد/اخیر جدا برای هر نوع
  // ترتیبِ TFS ثابت است (بیتِ x.vis)؛ تایم‌فریمِ تازه فقط آخرِ فهرست
  const TFS = [
    { id: '1m', l: '1m', ms: 6e4, poll: 4000 }, { id: '5m', l: '5m', ms: 3e5, poll: 5000 }, { id: '15m', l: '15m', ms: 9e5, poll: 8000 },
    { id: '1h', l: '1H', ms: 36e5, poll: 10000 }, { id: '4h', l: '4H', ms: 144e5, poll: 15000 }, { id: '1d', l: '1D', ms: 864e5, poll: 30000 },
    { id: '30m', l: '30m', ms: 18e5, poll: 9000 }, { id: '1w', l: '1W', ms: 6048e5, poll: 60000 },
    { id: '3m', l: '3m', ms: 18e4, poll: 4000 }, { id: '2h', l: '2H', ms: 72e5, poll: 12000 }, { id: '12h', l: '12H', ms: 432e5, poll: 20000 }, { id: '1M', l: '1M', ms: 2592e6, poll: 60000 }
  ];
  const TF_VIEW = ['1m', '3m', '5m', '15m', '30m', '1h', '2h', '4h', '12h', '1d', '1w', '1M'].map(id => TFS.find(t => t.id === id));
  const TF_FAV = ['1m', '5m', '15m', '30m', '1h', '4h', '1d', '1w', '1M'];   // پیش‌فرضِ «محبوب‌ها» در نوارِ بالا (مثلِ ستاره‌ی TradingView)
  const ALL_TF = (1 << TFS.length) - 1;
  const tfName = t => ({ '1m': tr('۱ دقیقه', '1 minute'), '5m': tr('۵ دقیقه', '5 minutes'), '15m': tr('۱۵ دقیقه', '15 minutes'), '30m': tr('۳۰ دقیقه', '30 minutes'),
    '1h': tr('۱ ساعت', '1 hour'), '4h': tr('۴ ساعت', '4 hours'), '1d': tr('۱ روز', '1 day'), '1w': tr('۱ هفته', '1 week'),
    '3m': tr('۳ دقیقه', '3 minutes'), '2h': tr('۲ ساعت', '2 hours'), '12h': tr('۱۲ ساعت', '12 hours'), '1M': tr('۱ ماه', '1 month') }[t.id] || t.l);
  const GOLD = '#C8A84B', UP = '#22C97A', DOWN = '#E8505B';
  // رنگ‌های پیش‌فرضِ TradingView
  const C = { blue: '#2962FF', red: '#F23645', green: '#089981', orange: '#FF9800', purple: '#9C27B0', gray: '#787B86', cyan: '#00BCD4',
    pink: '#E91E63', yellow: '#FFEB3B', lime: '#4CAF50', violet: '#673AB7' };
  // v26.84 (مالک: «رنگ‌ها را در همه‌ی بخش‌های ابزارهای تحلیل بیشتر و متنوع‌تر کن»): یک پالتِ مشترکِ ۸۰ رنگیِ ۱۰ ستونه مثلِ TradingView
  // (خاکستری‌ها، رنگ‌های اصلی، سه ردیفِ روشن‌تر، دو ردیفِ تیره‌تر، ردیفِ رنگ‌های معامله و برند) + رنگ‌های دلخواهِ اخیر و «+» برای هر رنگی.
  // همه‌ی پنجره‌های رنگ (ابزارِ رسم، تنظیماتِ ابزار، اندیکاتورها، تنظیماتِ نمودار) همین را نشان می‌دهند.
  const PAL_GRID = [
    '#FFFFFF', '#D1D4DC', '#B2B5BE', '#9598A1', '#787B86', '#5D606B', '#434651', '#2A2E39', '#131722', '#000000',
    '#F23645', '#FF9800', '#FFEB3B', '#4CAF50', '#089981', '#00BCD4', '#2962FF', '#673AB7', '#9C27B0', '#E91E63',
    '#FCCBCD', '#FFE0B2', '#FFF9C4', '#C8E6C9', '#ACE5DC', '#B2EBF2', '#BBD9FB', '#D1C4E9', '#E1BEE7', '#F8BBD0',
    '#FAA1A4', '#FFCC80', '#FFF59D', '#A5D6A7', '#70CCBD', '#80DEEA', '#90BFF9', '#B39DDB', '#CE93D8', '#F48FB1',
    '#F77C80', '#FFB74D', '#FFF176', '#81C784', '#42BDA8', '#4DD0E1', '#5B9CF6', '#9575CD', '#BA68C8', '#F06292',
    '#B22833', '#F57C00', '#FBC02D', '#388E3C', '#056656', '#0097A7', '#1848CC', '#512DA8', '#7B1FA2', '#C2185B',
    '#801922', '#E65100', '#F57F17', '#1B5E20', '#00332A', '#006064', '#0C3299', '#311B92', '#4A148C', '#880E4F',
    '#5ECFB6', '#2E8C78', GOLD, '#F7B924', '#FF6D00', UP, '#26A69A', DOWN, '#EF5350', '#7E57C2'
  ];
  const PAL_SET = new Set(PAL_GRID);
  const HEX6 = /^#[0-9A-F]{6}$/;
  const ccGet = () => { const a = L.g('sc_ch_cc'); return Array.isArray(a) ? a.map(x => String(x).toUpperCase()).filter(x => HEX6.test(x) && !PAL_SET.has(x)).slice(0, 9) : []; };
  function ccAdd(c) { c = String(c || '').toUpperCase(); if (HEX6.test(c) && !PAL_SET.has(c)) L.s('sc_ch_cc', [c, ...ccGet().filter(x => x !== c)].slice(0, 9)); }
  // attr = 'pc' (دیالوگ‌ها، کلیکِ واگذارشده) یا 'c' (منوی نوارِ ابزار با SCCHART.color)
  function palHTML(now, attr = 'pc', extra = []) {
    now = String(now || '').toUpperCase();
    const dot = c => `<button type="button" class="ch-dot${c === now ? ' on' : ''}" style="--c:${c}" data-${attr}="${c}" aria-label="${tr('رنگ', 'Color')} ${c}"${attr === 'c' ? ` onclick="SCCHART.color('${c}')"` : ''}></button>`;
    const own = [...new Set([now, ...extra.map(x => String(x || '').toUpperCase()), ...ccGet()])].filter(x => HEX6.test(x) && !PAL_SET.has(x)).slice(0, 9);
    return `<div class="ch-pal ch-grid">${PAL_GRID.map(dot).join('')}${own.map(dot).join('')}`
      + `<label class="ch-dot ch-cc" title="${tr('رنگِ دلخواه', 'Custom color')}"><input type="color" value="${HEX6.test(now) ? now.toLowerCase() : '#5ecfb6'}" data-cc="${attr}" aria-label="${tr('رنگِ دلخواه', 'Custom color')}"></label>`
      + `<button type="button" hidden data-ccb data-${attr}="#000000"${attr === 'c' ? ' onclick="SCCHART.color(this.dataset.c)"' : ''}></button></div>`;
  }
  // رنگِ دلخواه: پس از بسته شدنِ انتخابگرِ سیستم، مثلِ کلیک روی یک خانه‌ی پالت اعمال می‌شود
  if (typeof document !== 'undefined') document.addEventListener('change', ev => {
    const i = ev.target; if (!i?.matches?.('input[data-cc]')) return;
    const v = String(i.value || '').toUpperCase(); if (!HEX6.test(v)) return;
    ccAdd(v); const b = i.closest('.ch-pal')?.querySelector('[data-ccb]'); if (!b) return;
    b.dataset[i.dataset.cc === 'c' ? 'c' : 'pc'] = v; b.click();
  });
  const POPULAR = ['BTC', 'ETH', 'SOL', 'HYPE', 'XRP', 'BNB', 'DOGE', 'SUI', 'LINK', 'AVAX'];
  const POPULAR_G = ['GOLD', 'SILVER', 'USOIL', 'UKOIL', 'EURUSD', 'GBPUSD', 'USDJPY', 'DXY', 'SPX', 'NDX', 'US100', 'COPPER'];
  const POPULAR_X = ['GOLD', 'SILVER', 'CL', 'BRENTOIL', 'SP500', 'XYZ100', 'NVDA', 'TSLA', 'EUR', 'JPY', 'COPPER', 'NATGAS'];
  const POPULAR_R = ['GOLD18', 'SEKEE', 'USDIRT', 'USDTIRT', 'EURIRT', 'SILVER999', 'MESGHAL', 'GOLD24', 'NIM', 'ROB', 'BTCIRT', 'PAXGIRT'];
  const popularOf = src => src === 'hlx' ? POPULAR_X : src === 'ir' ? POPULAR_R : isG(src) ? POPULAR_G : POPULAR;
  const popular = () => popularOf(S.src);
  // دسته‌های بازارهای جهانی (مثلِ زبانه‌های جست‌وجوی TradingView)
  const GCATS = [['fx', 'فارکس', 'Forex'], ['metal', 'فلزات', 'Metals'], ['energy', 'انرژی', 'Energy'], ['index', 'شاخص‌ها', 'Indices'], ['stock', 'سهام و ETF', 'Stocks & ETFs'], ['agri', 'کشاورزی', 'Agriculture'],
    ['coin', 'سکه', 'Gold coins'], ['crypto', 'رمزارز به تومان', 'Crypto (Toman)']];
  const MAX_DRAWINGS = 200, BARS = 400, MAX_PATH = 400;
  const MONO = 'JetBrains Mono, Estedad, monospace', SANS = 'Estedad, Vazirmatn, system-ui, sans-serif';
  const LEGACY = { segment: 'scTrend', rayLine: 'scRay', straightLine: 'scExtended', horizontalStraightLine: 'scHLine', horizontalRayLine: 'scHRay',
    verticalStraightLine: 'scVLine', parallelStraightLine: 'scChannel', priceChannelLine: 'scChannel', priceLine: 'scHRay' };

  const S = {
    chart: null, root: null, src: 'hl', coin: 'BTC', tf: '1h', data: [], more: true, poll: null, pollBusy: false,
    tool: 'cursor', recs: new Map(), selected: null, drawingId: null, hidden: false, mag: 1, magLast: 1, stay: false, lockAll: false,
    hist: [], redo: [], store: null, rev: null, loadedStore: false, saveTimer: null, saving: false, saveAgain: false, panes: {}, symbols: {}, gen: 0,
    quiet: false, ctrl: false, lastPtr: null, measureId: null, fly: null, pop: null, touch: false, tol: 6, magTol: 16, stroke: null,
    debug: false, lastFigs: new Map(), lastHandles: new Map(), figErr: [], lang: 'fa', saveState: null, hintArgs: null, max: false, tz: 'Asia/Tehran', alerts: null, cmp: []
  };
  const readOnly = () => !!SESSION?.isViewOnly;
  const storeKey = () => 'sc_chart_' + (SESSION?.uid || 'guest');
  const cacheKey = () => 'sc_chart_cache_' + (SESSION?.uid || 'guest');
  const tfOf = id => TFS.find(t => t.id === id) || TFS[3];
  const tfMs = () => tfOf(S.tf).ms;
  const isNum = v => typeof v === 'number' && Number.isFinite(v);
  const $ = id => document.getElementById(id);
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const fa = n => Number(n).toLocaleString('fa-IR');
  // زبانِ نمودار: tr(فارسی، English) — متن‌های روی خودِ نمودار مثلِ TradingView همیشه انگلیسی‌اند
  const EN = () => S.lang === 'en';
  const tr = (f, e) => EN() ? e : f;
  const num = n => EN() ? Number(n).toLocaleString('en-US') : fa(n);
  const nm = d => EN() ? d.en : d.fa;
  const dirOf = () => EN() ? 'ltr' : 'rtl';
  const hexA = (hex, a) => { const n = parseInt(String(hex).slice(1), 16); return `rgba(${n >> 16 & 255},${n >> 8 & 255},${n & 255},${a})`; };
  const ink = hex => { const n = parseInt(String(hex).slice(1), 16); return ((n >> 16 & 255) * 0.299 + (n >> 8 & 255) * 0.587 + (n & 255) * 0.114) > 160 ? '#131722' : '#FFFFFF'; };
  function precisionOf(p) { p = Math.abs(+p) || 0; return p >= 1000 ? 1 : p >= 100 ? 2 : p >= 1 ? 3 : p >= 0.1 ? 4 : p >= 0.01 ? 5 : p >= 0.0001 ? 6 : 8; }
  const prec = () => S.chart?.getPriceVolumePrecision?.()?.price ?? 2;
  const fmt = (v, p = prec()) => isNum(v) ? v.toLocaleString('en-US', { minimumFractionDigits: p, maximumFractionDigits: p }) : '-';
  const fmtP = v => { if (!isNum(v)) return '-'; const d = isG() ? (isNum(S.prec) ? S.prec : precisionOf(v)) : precisionOf(v); return v.toLocaleString('en-US', { minimumFractionDigits: Math.min(d, 2), maximumFractionDigits: d }); };
  const sgn = v => v > 0 ? '+' : v < 0 ? '−' : '';
  const fmtS = v => sgn(v) + fmt(Math.abs(v));
  const pct = (a, b) => (b - a) / a * 100;
  const fmtPct = v => isNum(v) ? sgn(v) + Math.abs(v).toFixed(2) + '%' : '';
  const fmtVol = v => !isNum(v) ? '-' : v >= 1e9 ? (v / 1e9).toFixed(2) + 'B' : v >= 1e6 ? (v / 1e6).toFixed(2) + 'M' : v >= 1e3 ? (v / 1e3).toFixed(2) + 'K' : v.toFixed(2);
  function fmtDur(ms) {
    const m = Math.round(Math.abs(ms) / 6e4), d = Math.floor(m / 1440), h = Math.floor(m % 1440 / 60), mm = m % 60;
    return d ? `${d}d${h ? ' ' + h + 'h' : ''}` : h ? `${h}h${mm ? ' ' + mm + 'm' : ''}` : `${mm}m`;
  }
  const mkDtf = z => new Intl.DateTimeFormat('en-GB', { timeZone: z, day: '2-digit', month: 'short', year: '2-digit', hour: '2-digit', minute: '2-digit', hour12: false });
  let dtf = mkDtf('Asia/Tehran');   // v26.53: با منطقه‌ی زمانیِ انتخابی عوض می‌شود
  const fmtDate = t => isNum(t) ? dtf.format(new Date(t)).replace(',', '') : '';
  const newId = () => 'd' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);

  // ── هندسه ──
  const distSeg = (p, a, b) => { const dx = b.x - a.x, dy = b.y - a.y, l = dx * dx + dy * dy; let t = l ? ((p.x - a.x) * dx + (p.y - a.y) * dy) / l : 0; t = clamp(t, 0, 1); return Math.hypot(p.x - a.x - t * dx, p.y - a.y - t * dy); };
  function inPoly(p, c) { let r = false; for (let i = 0, j = c.length - 1; i < c.length; j = i++) if ((c[i].y > p.y) !== (c[j].y > p.y) && p.x < (c[j].x - c[i].x) * (p.y - c[i].y) / (c[j].y - c[i].y) + c[i].x) r = !r; return r; }
  // بازه‌ی t که خطِ بی‌نهایتِ a→b درونِ قاب است (Liang–Barsky).
  // v26.62: با oLo/oHi بازه‌ی «نوار» حساب می‌شود: همه‌ی خطوطِ موازیِ y + o برای o در [oLo, oHi] (کانال‌ها)؛ ±Infinity = نیم‌صفحه
  function lineBox(a, b, W, H, oLo = 0, oHi = 0) {
    const dx = b.x - a.x, dy = b.y - a.y; let lo = -Infinity, hi = Infinity;
    const clip = (p, q) => { if (Math.abs(p) < 1e-12) return q >= 0; const r = q / p; if (p < 0) { if (r > hi) return false; if (r > lo) lo = r; } else { if (r < lo) return false; if (r < hi) hi = r; } return true; };
    if (!clip(-dx, a.x + 2) || !clip(dx, W + 2 - a.x) || !clip(-dy, a.y + oHi + 2) || !clip(dy, H + 2 - a.y - oLo)) return null;
    return [lo, hi];
  }
  // امتدادِ پاره‌خط: el = آن‌سوی نقطه‌ی اول، er = آن‌سوی نقطه‌ی دوم (مثلِ «Extend left/right» در TradingView)
  function ext(a, b, W, H, el, er) {
    if ((!el && !er) || (Math.abs(a.x - b.x) < 1e-9 && Math.abs(a.y - b.y) < 1e-9)) return [a, b];
    const box = lineBox(a, b, W, H); if (!box) return [a, b];
    const t0 = el ? Math.min(0, box[0]) : 0, t1 = er ? Math.max(1, box[1]) : 1;
    const P = t => ({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t });
    return [P(t0), P(t1)];
  }
  // v26.62: امتدادِ چند خطِ موازی با یک بازه‌ی مشترک. قبلاً فقط خطِ پایه با قاب بریده می‌شد و خطوطِ دیگر از همان دو سرِ بریده
  // ساخته می‌شدند ⇒ وقتی خطِ پایه از بالا/پایینِ قاب بیرون می‌زد، کلِ کانال همان‌جا قطع می‌شد (و با کشیدنِ نمودار «جابه‌جا» می‌شد).
  // offs = جابه‌جاییِ عمودیِ هر خط نسبت به a→b؛ بازه = جایی که نوارِ میانِ کم‌ترین و بیش‌ترینِ آن‌ها با قاب هم‌پوشانی دارد.
  // خروجی: L(d) = دو سرِ خطِ موازی با جابه‌جاییِ d (هر خط هم‌طول و هم‌راستا ⇒ پرکردنِ میانِ دو خط درست می‌ماند)
  function extPar(a, b, W, H, el, er, offs = [0]) {
    let t0 = 0, t1 = 1;
    if ((el || er) && Math.hypot(b.x - a.x, b.y - a.y) > 1e-9) {
      const box = lineBox(a, b, W, H, Math.min(0, ...offs), Math.max(0, ...offs));
      if (box) { if (el) t0 = Math.min(0, box[0]); if (er) t1 = Math.max(1, box[1]); }
    }
    const P = (t, d) => ({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t + d });
    return (d = 0) => [P(t0, d), P(t1, d)];
  }
  // v26.62: پرکردنِ قطاعِ میانِ دو پرتو از نقطه‌ی a تا بیرونِ قاب. قبلاً مثلثِ میانِ دو سرِ بریده‌شده بود ⇒ وقتی یک پرتو از بالا و
  // دیگری از راستِ قاب بیرون می‌رفت، گوشه‌ی قاب خالی می‌ماند. شعاع ۱٫۵ برابرِ دورترین گوشه + نیم‌ساز ⇒ وتر همیشه بیرونِ قاب است.
  function sectorPts(a, q1, q2, W, H) {
    const u = q => { const dx = q.x - a.x, dy = q.y - a.y, l = Math.hypot(dx, dy) || 1; return { x: dx / l, y: dy / l }; };
    const u1 = u(q1), u2 = u(q2), bx = u1.x + u2.x, by = u1.y + u2.y, bl = Math.hypot(bx, by);
    const R = Math.max(...[[-2, -2], [W + 2, -2], [-2, H + 2], [W + 2, H + 2]].map(([x, y]) => Math.hypot(x - a.x, y - a.y))) * 1.5 + 10;
    const at = v => ({ x: a.x + v.x * R, y: a.y + v.y * R });
    return bl < 1e-9 ? [a, at(u1), at(u2)] : [a, at(u1), at({ x: bx / bl, y: by / bl }), at(u2)];
  }
  const yOnLine = (a, b, x) => Math.abs(b.x - a.x) < 1e-9 ? a.y : a.y + (b.y - a.y) * (x - a.x) / (b.x - a.x);
  const rectPts = (x0, y0, x1, y1) => [{ x: x0, y: y0 }, { x: x1, y: y0 }, { x: x1, y: y1 }, { x: x0, y: y1 }];
  function arrowHead(from, to, size) {
    const g = Math.atan2(to.y - from.y, to.x - from.x), a1 = g + Math.PI * 0.82, a2 = g - Math.PI * 0.82;
    return [{ x: to.x, y: to.y }, { x: to.x + size * Math.cos(a1), y: to.y + size * Math.sin(a1) }, { x: to.x + size * Math.cos(a2), y: to.y + size * Math.sin(a2) }];
  }
  // ساده‌سازیِ مسیرِ قلم (Ramer–Douglas–Peucker)
  function rdp(pts, eps) {
    if (pts.length < 3) return pts.slice();
    let idx = 0, max = 0; const a = pts[0], b = pts[pts.length - 1];
    for (let i = 1; i < pts.length - 1; i++) { const d = distSeg(pts[i], a, b); if (d > max) { max = d; idx = i; } }
    if (max <= eps) return [a, b];
    const l = rdp(pts.slice(0, idx + 1), eps), r = rdp(pts.slice(idx), eps);
    return l.slice(0, -1).concat(r);
  }

  // ── اندازه‌ی متن (برای کادرِ برچسب‌ها) ──
  let mctx0 = null; const mctx = () => mctx0 || (mctx0 = document.createElement('canvas').getContext('2d'));
  const RTL = /[֐-ࣿיִ-﷿ﹰ-﻿]/;
  function textBox(a) {
    if (a._b) return a._b;
    const size = a.size || 11, lh = Math.round(size * 1.38), pad = a.bg || a.border ? (a.pad ?? 5) : (a.pad ?? 0), iw = a.bell ? Math.round(size * 1.25) + 3 : 0;
    const m = mctx(); m.font = `${a.weight || 500} ${size}px ${a.family || MONO}`;
    const w = Math.max(1, ...a.lines.map(l => m.measureText(l).width)) + pad * 2 + iw, h = a.lines.length * lh + (pad ? pad * 2 - (lh - size) * 0.5 : 0);
    let x = a.align === 'right' ? a.x - w : a.align === 'center' ? a.x - w / 2 : a.x;
    let y = a.base === 'bottom' ? a.y - h : a.base === 'middle' ? a.y - h / 2 : a.y;
    if (a.cw) x = clamp(x, 2, Math.max(2, a.cw - w - 2));
    if (a.ch) y = clamp(y, 2, Math.max(2, a.ch - h - 2));
    return (a._b = { x, y, w, h, lh, pad, size, iw });
  }
  // v26.65: زنگوله‌ی هشدار (برداری، هم‌رنگِ متن) — مرکز (cx, cy)، اندازه‌ی s
  function bellIcon(ctx, cx, cy, s, col) {
    const w = s * 0.74, h = s * 0.6, top = cy - h * 0.6, bot = top + h;
    ctx.save(); ctx.fillStyle = col; ctx.beginPath();
    ctx.moveTo(cx - w / 2, bot);
    ctx.bezierCurveTo(cx - w * 0.36, bot - h * 0.3, cx - w * 0.44, top, cx, top);
    ctx.bezierCurveTo(cx + w * 0.44, top, cx + w * 0.36, bot - h * 0.3, cx + w / 2, bot);
    ctx.closePath(); ctx.fill();
    ctx.fillRect(cx - w * 0.6, bot - s * 0.03, w * 1.2, s * 0.1);
    ctx.beginPath(); ctx.arc(cx, bot + s * 0.17, s * 0.1, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(cx, top - s * 0.03, s * 0.075, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  // ── سازنده‌های شکل (figure) ──
  const lineSt = (color, w = 1, s = 0) => s ? { style: 'dashed', dashedValue: s === 2 ? [Math.max(1, w), w * 2 + 1.5] : [w * 4 + 2, w * 3], size: w, color } : { style: 'solid', size: w, color };
  const F = {
    line: (pts, color, w, s) => ({ type: 'line', ignoreEvent: true, attrs: { coordinates: pts }, styles: lineSt(color, w, s) }),
    poly: (pts, fill) => ({ type: 'polygon', ignoreEvent: true, attrs: { coordinates: pts }, styles: { style: 'fill', color: fill } }),
    shape: (pts, fill, border, w, s) => ({ type: 'polygon', ignoreEvent: true, attrs: { coordinates: pts },
      styles: { style: fill && border ? 'stroke_fill' : fill ? 'fill' : 'stroke', color: fill || 'rgba(0,0,0,0)', borderColor: border || 'rgba(0,0,0,0)', borderSize: w || 1,
        borderStyle: s ? 'dashed' : 'solid', borderDashedValue: s === 2 ? [Math.max(1, w), w * 2 + 1.5] : [w * 4 + 2, w * 3] } }),
    hit: (pts, area) => ({ type: 'scHit', attrs: { coordinates: pts, area: !!area } }),
    ell: (x, y, rx, ry, fill, border, w, s, area) => ({ type: 'scEll', attrs: { x, y, rx: Math.abs(rx), ry: Math.abs(ry), area: !!area }, styles: { fill, border, w, s } }),
    arc: (x, y, r, a0, a1, color, w) => ({ type: 'arc', ignoreEvent: true, attrs: { x, y, r, startAngle: a0, endAngle: a1 }, styles: { style: 'solid', size: w || 1, color } }),
    dot: (x, y, r, color) => ({ type: 'circle', ignoreEvent: true, attrs: { x, y, r }, styles: { style: 'fill', color } }),
    path: (pts, color, w) => ({ type: 'scPath', ignoreEvent: true, attrs: { coordinates: pts }, styles: { color, w } }),
    // متن با جهتِ درستِ فارسی، چندخطی، با کادرِ اختیاری؛ o.ev = قابلِ کلیک
    txt: (x, y, text, o = {}) => ({ type: 'scTxt', ignoreEvent: !o.ev, attrs: { x, y, lines: Array.isArray(text) ? text : String(text).split('\n'), ...o } })
  };
  const label = (k, x, y, lines, color, o = {}) => F.txt(x, y, lines, { color: o.fg || ink(color), bg: color, size: 11, weight: 600, align: 'center', base: 'middle', cw: k.W, ch: k.H, radius: 3, ...o });

  // ── سطوح فیبوناچی (رنگ‌های پیش‌فرضِ TradingView) ──
  const LV = [0, 0.236, 0.382, 0.5, 0.618, 0.786, 1, 1.618, 2.618, 3.618, 4.236];
  const LV_COL = ['#787B86', '#F23645', '#FF9800', '#4CAF50', '#089981', '#00BCD4', '#787B86', '#2962FF', '#F23645', '#9C27B0', '#E91E63'];
  const LV_ON = [0, 1, 2, 3, 4, 5, 6, 7];
  // v26.41: همان ۲۴ سطحِ پنجره‌ی Fib در TradingView (۱۱ سطحِ اول همان سطوحِ قبلی‌اند)؛ هر سطر = [مقدار، روشن، رنگ]
  const LV_TV = LV.map((l, i) => [l, LV_COL[i]]).concat([[1.272, '#FF9800'], [1.414, '#F23645'], [2, '#089981'], [2.272, '#FF9800'], [2.414, '#4CAF50'],
    [3, '#00BCD4'], [3.272, '#787B86'], [3.414, '#2962FF'], [4, '#F23645'], [4.272, '#9C27B0'], [4.414, '#E91E63'], [4.618, '#FF9800'], [4.764, '#089981']]);
  function levelRows(x) {
    if (Array.isArray(x?.lvl) && x.lvl.length) return x.lvl.map(r => [+r[0], r[1] ? 1 : 0, /^#[0-9A-Fa-f]{6}$/.test(r[2] || '') ? r[2] : C.gray]);
    const on = Array.isArray(x?.lv) ? x.lv : LV_ON;   // داده‌ی پیش از v26.41: شماره‌ی سطوحِ روشن از ۱۱ سطحِ اول
    return LV_TV.map(([l, c], i) => [l, i < LV.length && on.includes(i) ? 1 : 0, c]);
  }
  function levels(k) {
    const one = !!k.x.oc || (!Array.isArray(k.x.lvl) && !!k.m.c);   // «یک رنگ برای همه»؛ داده‌ی قدیم: رنگِ شکل = همه‌ی سطوح
    return levelRows(k.x).filter(r => r[1] && isNum(r[0])).map(([l, , c]) => ({ l, col: one ? k.col : c })).sort((a, b) => a.l - b.l);
  }
  // شفافیتِ پس‌زمینه (x.fo = درصد، از پنجره‌ی تنظیمات)؛ پیش‌فرضِ هر ابزار همان قبلی
  const fillA = (k, d) => isNum(k.x.fo) ? clamp(k.x.fo, 0, 100) / 100 : d;
  function levelFigs(k, out, yAt, valAt, x0, x1, opt = {}) {
    const lv = levels(k);
    if (k.x.f !== false) for (let i = 0; i + 1 < lv.length; i++) out.push(F.poly(rectPts(x0, yAt(lv[i].l), x1, yAt(lv[i + 1].l)), hexA(lv[i + 1].col, fillA(k, 0.12))));
    const center = k.x.lpos === 2, right = k.x.lpos === 1, outside = center ? false : right ? x1 + 130 < k.W : x0 > 104;
    const vp = [0, 1, 2].includes(k.x.lvp) ? k.x.lvp : (outside ? 1 : 0), dy = [-2, 0, 2][vp], base = ['bottom', 'middle', 'top'][vp];
    for (const o of lv) {
      const y = yAt(o.l), t = opt.noPrice || k.x.lp === false ? String(o.l) : `${o.l} (${fmt(valAt(o.l))})`;
      out.push(F.line([{ x: x0, y }, { x: x1, y }], o.col, k.w, k.s), F.hit([{ x: x0, y }, { x: x1, y }]));
      if (k.x.lb === false) continue;
      if (center) out.push(F.txt((x0 + x1) / 2, y + dy, t, { color: o.col, align: 'center', base, size: 11 }));
      else if (right) out.push(F.txt(outside ? x1 + 6 : x1 - 4, y + dy, t, { color: o.col, align: outside ? 'left' : 'right', base, size: 11 }));
      else out.push(F.txt(outside ? x0 - 6 : x0 + 4, y + dy, t, { color: o.col, align: outside ? 'right' : 'left', base, size: 11 }));
    }
    if (k.x.f !== false && lv.length > 1) out.push(F.hit(rectPts(x0, yAt(lv[0].l), x1, yAt(lv[lv.length - 1].l)), true));
    return out;
  }
  const isPeak = (c, i) => { const n = [c[i - 1], c[i + 1]].filter(Boolean); return !n.length || n.every(p => c[i].y <= p.y); };
  const ptLabel = (k, i, text, color) => { const up = isPeak(k.c, i); return F.txt(k.c[i].x, k.c[i].y + (up ? -8 : 8), text, { color: color || k.col, align: 'center', base: up ? 'bottom' : 'top', size: 12, weight: 700 }); };
  const ratio = (num, den) => { const r = Math.abs(num) / Math.abs(den); return isNum(r) ? r.toFixed(3) : '-'; };
  const midPt = (a, b) => ({ x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 });

  // ── سازنده‌ی شکل‌های هر ابزار ──
  function trendFigs(k, el, er, stats) {
    const [a, b] = k.c; if (!b) return [];
    const [p, q] = ext(a, b, k.W, k.H, el || k.x.el, er || k.x.er);
    const out = [F.line([p, q], k.col, k.w, k.s), F.hit([p, q])];
    if (stats || k.x.st) out.push(...infoFigs(k, a, b));
    return out;
  }
  function infoFigs(k, a, b) {
    const [v0, v1] = k.v, [t0, t1] = k.t; if (!isNum(v0) || !isNum(v1) || !isNum(t0) || !isNum(t1)) return [];
    const bars = Math.round((t1 - t0) / tfMs()), ang = Math.atan2(a.y - b.y, b.x - a.x) * 180 / Math.PI;
    const lines = [`${fmtS(v1 - v0)} (${fmtPct(pct(v0, v1))})`, `${bars} bars, ${fmtDur(t1 - t0)}`, `∠ ${ang.toFixed(2)}°`];
    const right = b.x + 150 < k.W;
    return [F.txt(b.x + (right ? 12 : -12), b.y, lines, { color: '#D1D4DC', bg: 'rgba(19,23,34,.92)', border: hexA(k.col, 0.7), size: 11, align: right ? 'left' : 'right', base: 'middle', cw: k.W, ch: k.H, pad: 6 })];
  }
  function angleFigs(k) {
    const [a, b] = k.c; if (!b) return [];
    const out = [F.line([a, b], k.col, k.w, k.s), F.hit([a, b])];
    const len = Math.max(40, Math.min(140, Math.abs(b.x - a.x)));
    const dir = b.x >= a.x ? 1 : -1;
    out.push(F.line([a, { x: a.x + len * dir, y: a.y }], k.col, 1, 1));
    const g = Math.atan2(b.y - a.y, b.x - a.x), base = dir > 0 ? 0 : Math.PI;
    const r = clamp(len * 0.55, 26, 64), lo = Math.min(base, g), hi = Math.max(base, g);
    if (Math.abs(hi - lo) <= Math.PI) out.push(F.arc(a.x, a.y, r, lo, hi, k.col, 1));
    const deg = Math.atan2(a.y - b.y, Math.abs(b.x - a.x)) * 180 / Math.PI, mid = (lo + hi) / 2;
    out.push(F.txt(a.x + Math.cos(mid) * (r + 10), a.y + Math.sin(mid) * (r + 10), `${deg.toFixed(2)}°`, { color: '#D1D4DC', bg: 'rgba(19,23,34,.9)', border: hexA(k.col, 0.7), align: dir > 0 ? 'left' : 'right', base: 'middle', size: 11, weight: 600, cw: k.W, ch: k.H }));
    return out;
  }
  const axisY = (k, i = 0) => (k.x.ax === false || !k.c[i]) ? [] : [{ type: 'text', ignoreEvent: true, attrs: { x: 0, y: k.c[i].y, text: fmt(k.v[i]), align: 'left', baseline: 'middle' },
    styles: { style: 'fill', color: ink(k.col), size: 12, family: MONO, weight: 600, backgroundColor: k.col, borderColor: k.col, borderSize: 1, borderRadius: 2, paddingLeft: 4, paddingRight: 4, paddingTop: 3, paddingBottom: 3 } }];
  const axisX = (k, i = 0) => (k.x.ax === false || !k.c[i] || !isNum(k.t[i])) ? [] : [{ type: 'text', ignoreEvent: true, attrs: { x: k.c[i].x, y: 2, text: fmtDate(k.t[i]), align: 'center', baseline: 'top' },
    styles: { style: 'fill', color: ink(k.col), size: 11, family: MONO, weight: 600, backgroundColor: k.col, borderColor: k.col, borderSize: 1, borderRadius: 2, paddingLeft: 4, paddingRight: 4, paddingTop: 3, paddingBottom: 3 } }];
  function hlineFigs(k, ray) {
    const a = k.c[0]; if (!a) return [];
    const p = { x: ray ? a.x : 0, y: a.y }, q = { x: k.W, y: a.y };
    const out = [F.line([p, q], k.col, k.w, k.s), F.hit([p, q])];
    if (k.x.text) {
      const left = k.x.lpos === 0, mid = k.x.lpos === 2, vp = [0, 1, 2].includes(k.x.lvp) ? k.x.lvp : 0;
      out.push(F.txt(mid ? ((ray ? a.x : 0) + k.W) / 2 : left ? (ray ? a.x + 8 : 10) : k.W - 10, a.y + [-4, 0, 4][vp], k.x.text, { color: k.col, align: mid ? 'center' : left ? 'left' : 'right', base: ['bottom', 'middle', 'top'][vp], size: 12, family: SANS, weight: 600,
        ...(vp === 1 ? { bg: TH().bg, pad: 3 } : {}) }));
    }
    return out;
  }
  function vlineFigs(k) { const a = k.c[0]; if (!a) return []; const p = { x: a.x, y: 0 }, q = { x: a.x, y: k.H }; return [F.line([p, q], k.col, k.w, k.s), F.hit([p, q])]; }
  function crossFigs(k) {
    const a = k.c[0]; if (!a) return [];
    const h = [{ x: 0, y: a.y }, { x: k.W, y: a.y }], v = [{ x: a.x, y: 0 }, { x: a.x, y: k.H }];
    return [F.line(h, k.col, k.w, k.s), F.line(v, k.col, k.w, k.s), F.hit(h), F.hit(v)];
  }
  function channelFigs(k) {
    const [a, b, c] = k.c; if (!b) return [];
    const dy = c ? c.y - yOnLine(a, b, c.x) : 0, L = extPar(a, b, k.W, k.H, k.x.el, k.x.er, [0, dy]), [p, q] = L(0), out = [];
    if (c) {
      const [p2, q2] = L(dy);
      if (k.x.f !== false) out.push(F.poly([p, q, q2, p2], hexA(k.col, fillA(k, 0.15))), F.hit([p, q, q2, p2], true));
      if (k.x.mid !== false) out.push(F.line(L(dy / 2), k.col, 1, 1));
      out.push(F.line([p2, q2], k.col, k.w, k.s), F.hit([p2, q2]));
    }
    out.push(F.line([p, q], k.col, k.w, k.s), F.hit([p, q]));
    return out;
  }
  function flatFigs(k) {
    const [a, b, c] = k.c; if (!b) return [];
    // v26.62: ناحیه‌ی میانِ خطِ روند و خطِ افقیِ c.y هر جا که بخشی از آن در قاب است (خطِ افقیِ درونِ قاب ⇒ تمامِ پهنا)
    const oLo = !c || c.y <= k.H + 2 ? -Infinity : 0, oHi = !c || c.y >= -2 ? Infinity : 0;
    const [p, q] = c ? extPar(a, b, k.W, k.H, k.x.el, k.x.er, [oLo, oHi])() : ext(a, b, k.W, k.H, k.x.el, k.x.er), out = [];
    if (c) {
      const h0 = { x: p.x, y: c.y }, h1 = { x: q.x, y: c.y };
      if (k.x.f !== false) out.push(F.poly([p, q, h1, h0], hexA(k.col, fillA(k, 0.15))), F.hit([p, q, h1, h0], true));
      out.push(F.line([h0, h1], k.col, k.w, k.s), F.hit([h0, h1]));
    }
    out.push(F.line([p, q], k.col, k.w, k.s), F.hit([p, q]));
    return out;
  }
  function pitchforkFigs(k) {
    const [a, b, c] = k.c; if (!b) return [];
    if (!c) return [F.line([a, b], k.col, k.w, k.s), F.hit([a, b])];
    const m = midPt(b, c), d = { x: m.x - a.x, y: m.y - a.y };
    if (Math.hypot(d.x, d.y) < 1) return [F.line([b, c], k.col, k.w, k.s), F.hit([b, c])];
    // v26.62: پرتوها موازی‌اند ⇒ همه تا یک x (جایی که نوارِ میانِ بیرونی‌ترین پرتوها از قاب بیرون می‌رود)؛ قبلاً هر پرتو جدا بریده
    // می‌شد و پرکردنِ میانِ دو پرتو که از دو لبه‌ی مختلفِ قاب بیرون می‌رفتند، گوشه را خالی می‌گذاشت.
    let ray = from => ext(from, { x: from.x + d.x, y: from.y + d.y }, k.W, k.H, false, true);
    if (Math.abs(d.x) > 1e-9) {
      const off = P => P.y - yOnLine(a, m, P.x), offs = [b, c].map(off), box = lineBox(a, m, k.W, k.H, Math.min(0, ...offs), Math.max(0, ...offs));
      const xE = box ? a.x + d.x * box[1] : null;
      ray = from => { const s = xE == null ? 1 : Math.max(1, (xE - from.x) / d.x); return [from, { x: from.x + d.x * s, y: from.y + d.y * s }]; };
    }
    const med = ray(a), up = ray(b), dn = ray(c), h1 = ray(midPt(b, m)), h2 = ray(midPt(c, m));
    const out = [];
    const fp = fillA(k, 0.1);
    if (k.x.f !== false) out.push(F.poly([up[0], up[1], h1[1], h1[0]], hexA(k.col, fp)), F.poly([h1[0], h1[1], h2[1], h2[0]], hexA(k.col, Math.min(1, fp * 1.6))),
      F.poly([h2[0], h2[1], dn[1], dn[0]], hexA(k.col, fp)), F.hit([up[0], up[1], dn[1], dn[0]], true));
    out.push(F.line(h1, k.col, 1, 1), F.line(h2, k.col, 1, 1));
    for (const L of [med, up, dn]) out.push(F.line(L, k.col, k.w, k.s), F.hit(L));
    out.push(F.line([b, c], k.col, k.w, k.s), F.hit([b, c]), F.line([a, m], k.col, 1, 1));
    return out;
  }
  // رگرسیون روی قیمتِ بسته‌شدن، با انحرافِ معیار (مثلِ Regression Trend در TradingView)
  function idxAt(t) {
    const list = S.chart?.getDataList?.() || []; let lo = 0, hi = list.length - 1;
    if (hi < 0 || !isNum(t)) return -1;
    if (t <= list[0].timestamp) return 0; if (t >= list[hi].timestamp) return hi;
    while (lo < hi) { const m = (lo + hi + 1) >> 1; if (list[m].timestamp <= t) lo = m; else hi = m - 1; }
    return lo;
  }
  function regression(t0, t1) {
    const list = S.chart?.getDataList?.() || [];
    let i0 = idxAt(Math.min(t0, t1)), i1 = idxAt(Math.max(t0, t1));
    if (i0 < 0 || i1 - i0 < 2) return null;
    let n = 0, sx = 0, sy = 0, sxx = 0, sxy = 0, syy = 0;
    for (let i = i0; i <= i1; i++) { const x = i - i0, y = list[i].close; n++; sx += x; sy += y; sxx += x * x; sxy += x * y; syy += y * y; }
    const den = n * sxx - sx * sx; if (!den) return null;
    const slope = (n * sxy - sx * sy) / den, icpt = (sy - slope * sx) / n;
    let ss = 0; for (let i = i0; i <= i1; i++) { const r = list[i].close - (icpt + slope * (i - i0)); ss += r * r; }
    const vy = n * syy - sy * sy, r = vy > 0 ? (n * sxy - sx * sy) / Math.sqrt(den * vy) : 0;
    return { i0, i1, slope, icpt, sd: Math.sqrt(ss / n), r };
  }
  function regressionFigs(k) {
    const [a, b] = k.c; if (!b) return [];
    const R = isNum(k.t[0]) && isNum(k.t[1]) ? regression(k.t[0], k.t[1]) : null;
    if (!R) return [F.line([a, b], k.col, k.w, 1), F.hit([a, b])];
    const dev = isNum(k.x.dev) ? k.x.dev : 2, X = i => k.xAxis.convertToPixel(i), Y = v => k.yAxis.convertToPixel(v);
    const iE = k.x.er ? Math.max(R.i1, k.xAxis.convertFromPixel(k.W)) : R.i1;
    const P = (i, off) => ({ x: X(i), y: Y(R.icpt + R.slope * (i - R.i0) + off) });
    const up = [P(R.i0, dev * R.sd), P(iE, dev * R.sd)], mid = [P(R.i0, 0), P(iE, 0)], dn = [P(R.i0, -dev * R.sd), P(iE, -dev * R.sd)];
    const out = [];
    if (k.x.f !== false) out.push(F.poly([up[0], up[1], mid[1], mid[0]], hexA(k.col, fillA(k, 0.12))), F.poly([mid[0], mid[1], dn[1], dn[0]], hexA(C.red, fillA(k, 0.12) * 0.85)));
    out.push(F.line(up, k.col, k.w, k.s), F.line(dn, k.col, k.w, k.s), F.line(mid, C.red, k.w, 1), F.hit([up[0], up[1], dn[1], dn[0]], true));
    out.push(F.txt(dn[0].x, dn[0].y + 6, `Pearson's R ${R.r.toFixed(3)}`, { color: k.col, align: 'left', base: 'top', size: 11 }));
    return out;
  }
  function regressionMove({ points }) {
    if (points.length < 2) return;
    const t = points.map(tsOfPoint); if (!isNum(t[0]) || !isNum(t[1])) return;
    const R = regression(t[0], t[1]); if (!R) return;
    const vAt = tt => R.icpt + R.slope * (idxAt(tt) - R.i0);
    points[0].value = vAt(t[0]); points[1].value = vAt(t[1]);
  }
  function fibFigs(k) {
    const [a, b] = k.c; if (!b) return [];
    const rv = !!k.x.rv, A = rv ? b : a, B = rv ? a : b, vA = rv ? k.v[1] : k.v[0], vB = rv ? k.v[0] : k.v[1];
    let x0 = Math.min(a.x, b.x), x1 = Math.max(a.x, b.x); if (k.x.el) x0 = 0; if (k.x.er) x1 = k.W;
    const out = k.x.tl === false ? [] : [F.line([a, b], C.gray, 1, 1)];
    return levelFigs(k, out, L => B.y + (A.y - B.y) * L, L => vB + (vA - vB) * L, x0, x1);
  }
  function fibExtFigs(k) {
    const [a, b, c] = k.c; if (!b) return [];
    const tl = k.x.tl !== false, out = [...(tl ? [F.line([a, b], C.gray, 1, 1)] : []), F.hit([a, b])]; if (!c) return out;
    out.push(...(tl ? [F.line([b, c], C.gray, 1, 1)] : []), F.hit([b, c]));
    let x0 = c.x, x1 = c.x + Math.max(60, Math.abs(b.x - a.x)); if (k.x.el) x0 = 0; if (k.x.er) x1 = k.W;
    return levelFigs(k, out, L => c.y + (b.y - a.y) * L, L => k.v[2] + (k.v[1] - k.v[0]) * L, x0, x1);
  }
  function fibChannelFigs(k) {
    const [a, b, c] = k.c; if (!b) return [];
    if (!c) return [F.line([a, b], k.col, k.w, k.s), F.hit([a, b])];
    const dy = c.y - yOnLine(a, b, c.x), lv = levels(k), [p, q] = extPar(a, b, k.W, k.H, k.x.el, k.x.er, [0, ...lv.map(o => dy * o.l)])(), out = [];
    const at = (pt, L) => ({ x: pt.x, y: pt.y + dy * L });
    if (k.x.f !== false) for (let i = 0; i + 1 < lv.length; i++) out.push(F.poly([at(p, lv[i].l), at(q, lv[i].l), at(q, lv[i + 1].l), at(p, lv[i + 1].l)], hexA(lv[i + 1].col, fillA(k, 0.12))));
    for (const o of lv) {
      const L = [at(p, o.l), at(q, o.l)];
      out.push(F.line(L, o.col, k.w, k.s), F.hit(L));
      if (k.x.lb !== false) out.push(k.x.lpos === 2 ? F.txt((L[0].x + L[1].x) / 2, L[0].y / 2 + L[1].y / 2 - 2, String(o.l), { color: o.col, align: 'center', base: 'bottom', size: 11 }) : k.x.lpos === 1
        ? F.txt(L[1].x + (L[1].x + 40 < k.W ? 4 : -4), L[1].y, String(o.l), { color: o.col, align: L[1].x + 40 < k.W ? 'left' : 'right', base: 'middle', size: 11 })
        : F.txt(L[0].x - 4, L[0].y, String(o.l), { color: o.col, align: 'right', base: 'middle', size: 11 }));
    }
    return out;
  }
  const FIB_N = [0, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144];
  function fibTimeFigs(k) {
    const [a, b] = k.c; if (!b) return [];
    const dx = b.x - a.x, out = [F.line([a, b], C.gray, 1, 1)];
    if (Math.abs(dx) < 0.5) return out;
    FIB_N.forEach((n, i) => {
      const x = a.x + dx * n; if (x < -2 || x > k.W + 2) return;
      const col = k.m.c ? k.col : LV_COL[(i + 1) % LV_COL.length], L = [{ x, y: 0 }, { x, y: k.H }];
      out.push(F.line(L, col, k.w, k.s), F.hit(L));
      if (k.x.lb !== false) out.push(F.txt(x + 4, k.H - 6, String(n), { color: col, align: 'left', base: 'bottom', size: 11, weight: 600 }));
    });
    return out;
  }
  function xabcdFigs(k) {
    const c = k.c, v = k.v, col = k.col, out = [];
    if (k.x.f !== false) { if (c.length >= 3) out.push(F.poly([c[0], c[1], c[2]], hexA(col, 0.18))); if (c.length >= 5) out.push(F.poly([c[2], c[3], c[4]], hexA(col, 0.18))); }
    if (c.length > 1) out.push(F.line(c, col, k.w, k.s), F.hit(c));
    const rl = (i, j, txt) => { out.push(F.line([c[i], c[j]], col, 1, 1)); if (k.x.lb !== false) out.push(label(k, midPt(c[i], c[j]).x, midPt(c[i], c[j]).y, txt, col, { size: 10 })); };
    if (c.length >= 3) rl(0, 2, ratio(v[2] - v[1], v[1] - v[0]));
    if (c.length >= 4) rl(1, 3, ratio(v[3] - v[2], v[2] - v[1]));
    if (c.length >= 5) { rl(2, 4, ratio(v[4] - v[3], v[3] - v[2])); rl(0, 4, ratio(v[4] - v[1], v[1] - v[0])); }
    ['X', 'A', 'B', 'C', 'D'].forEach((n, i) => { if (c[i]) out.push(ptLabel(k, i, n)); });
    return out;
  }
  // v26.57: سایفر — XABCD با نسبت‌های خودش: B از XA، C امتدادِ XA (از X)، D بازگشتِ XC
  function cypherFigs(k) {
    const c = k.c, v = k.v, col = k.col, out = [];
    if (k.x.f !== false) { if (c.length >= 3) out.push(F.poly([c[0], c[1], c[2]], hexA(col, 0.18))); if (c.length >= 5) out.push(F.poly([c[0], c[3], c[4]], hexA(col, 0.18))); }
    if (c.length > 1) out.push(F.line(c, col, k.w, k.s), F.hit(c));
    const rl = (i, j, txt) => { out.push(F.line([c[i], c[j]], col, 1, 1)); if (k.x.lb !== false) out.push(label(k, midPt(c[i], c[j]).x, midPt(c[i], c[j]).y, txt, col, { size: 10 })); };
    if (c.length >= 3) rl(0, 2, ratio(v[2] - v[1], v[1] - v[0]));
    if (c.length >= 4) rl(1, 3, ratio(v[3] - v[0], v[1] - v[0]));
    if (c.length >= 5) rl(0, 4, ratio(v[4] - v[3], v[3] - v[0]));
    ['X', 'A', 'B', 'C', 'D'].forEach((n, i) => { if (c[i]) out.push(ptLabel(k, i, n)); });
    return out;
  }
  // v26.57: سه‌درایو — شروع، درایوِ ۱، A، درایوِ ۲، B، درایوِ ۳؛ بازگشت‌ها (A، B) و امتدادها (۲، ۳)
  function threeDrivesFigs(k) {
    const c = k.c, v = k.v, col = k.col, out = [];
    if (c.length > 1) out.push(F.line(c, col, k.w, k.s), F.hit(c));
    const rl = (i, j, txt) => { out.push(F.line([c[i], c[j]], col, 1, 1)); if (k.x.lb !== false) out.push(label(k, midPt(c[i], c[j]).x, midPt(c[i], c[j]).y, txt, col, { size: 10 })); };
    if (c.length >= 3) rl(0, 2, ratio(v[2] - v[1], v[1] - v[0]));
    if (c.length >= 4) rl(1, 3, ratio(v[3] - v[2], v[1] - v[2]));
    if (c.length >= 5) rl(2, 4, ratio(v[4] - v[3], v[3] - v[2]));
    if (c.length >= 6) rl(3, 5, ratio(v[5] - v[4], v[3] - v[4]));
    ['', '1', 'A', '2', 'B', '3'].forEach((n, i) => { if (c[i] && n) out.push(ptLabel(k, i, n)); });
    return out;
  }
  function abcdFigs(k) {
    const c = k.c, v = k.v, col = k.col, out = [];
    if (c.length > 1) out.push(F.line(c, col, k.w, k.s), F.hit(c));
    const rl = (i, j, txt) => { out.push(F.line([c[i], c[j]], col, 1, 1)); if (k.x.lb !== false) out.push(label(k, midPt(c[i], c[j]).x, midPt(c[i], c[j]).y, txt, col, { size: 10 })); };
    if (c.length >= 3) rl(0, 2, ratio(v[2] - v[1], v[1] - v[0]));
    if (c.length >= 4) rl(1, 3, ratio(v[3] - v[2], v[2] - v[1]));
    ['A', 'B', 'C', 'D'].forEach((n, i) => { if (c[i]) out.push(ptLabel(k, i, n)); });
    return out;
  }
  function hsFigs(k) {
    const c = k.c, col = k.col, out = [];
    if (k.x.f !== false) for (const [i, j, l] of [[0, 1, 2], [2, 3, 4], [4, 5, 6]]) if (c[l]) out.push(F.poly([c[i], c[j], c[l]], hexA(col, 0.16)));
    if (c.length > 1) out.push(F.line(c, col, k.w, k.s), F.hit(c));
    if (c[4]) {
      const x0 = c[0].x, x1 = (c[6] || c[4]).x, L = [{ x: x0, y: yOnLine(c[2], c[4], x0) }, { x: x1, y: yOnLine(c[2], c[4], x1) }];
      out.push(F.line(L, col, k.w, 1), F.hit(L));
    }
    [[1, 'Left Shoulder'], [3, 'Head'], [5, 'Right Shoulder']].forEach(([i, n]) => { if (c[i]) out.push(ptLabel(k, i, n)); });
    return out;
  }
  const waveFigs = names => k => {
    const c = k.c, out = [];
    if (c.length > 1) out.push(F.line(c, k.col, k.w, k.s), F.hit(c));
    c.forEach((p, i) => { if (names[i]) out.push(ptLabel(k, i, names[i])); });
    return out;
  };
  // پوزیشن: نقطه‌ها = [ورود، هدف، حد ضرر]؛ هدف و حد ضرر هم‌ستون‌اند و لبه‌ی راستِ جعبه را می‌سازند
  function posDefaults(entry, long, ex) {
    const list = S.chart.getDataList(), vr = S.chart.getVisibleRange?.() || { from: 0, to: list.length };
    let hi = -Infinity, lo = Infinity;
    for (let i = Math.max(0, Math.floor(vr.from)); i < Math.min(list.length, Math.ceil(vr.to)); i++) { hi = Math.max(hi, list[i].high); lo = Math.min(lo, list[i].low); }
    const r = isNum(hi - lo) && hi > lo ? (hi - lo) * 0.11 : Math.abs(entry) * 0.01;
    // پهنا: ~۲۳۰px، ولی هرگز بیرون از قابِ نمودار (روی گوشی جعبه از لبه‌ی راست بیرون می‌زد و دیگر گرفته نمی‌شد)
    const bs = S.chart.getBarSpace?.() || 6, paneW = S.chart.getSize?.('candle_pane', 'main')?.width || $('ch-canvas')?.clientWidth || 600;
    const room = isNum(ex) ? paneW - ex - 14 : 230, px = clamp(Math.min(230, room), 56, 230), bars = clamp(Math.round(px / bs), 2, 120);
    return { tp: long ? entry + 2 * r : entry - 2 * r, sl: long ? entry - r : entry + r, bars };
  }
  function posFigs(k, long) {
    const e = k.c[0]; if (!e || !isNum(k.v[0])) return [];
    const ev = k.v[0];
    let tv, sv, ty, sy, xr;
    if (k.c.length >= 3 && isNum(k.v[1]) && isNum(k.v[2])) { tv = k.v[1]; sv = k.v[2]; ty = k.c[1].y; sy = k.c[2].y; xr = k.c[1].x; }
    else { const d = posDefaults(ev, long, e.x); tv = d.tp; sv = d.sl; ty = k.yAxis.convertToPixel(tv); sy = k.yAxis.convertToPixel(sv); xr = e.x + d.bars * k.bs; }
    const xa = Math.min(e.x, xr), xb = Math.max(e.x, xr, xa + 24), mid = (xa + xb) / 2;
    const prof = rectPts(xa, e.y, xb, ty), stop = rectPts(xa, e.y, xb, sy);
    const gain = Math.abs(tv - ev), loss = Math.abs(ev - sv), rr = loss > 0 ? gain / loss : null;
    const tUp = ty < e.y, sUp = sy < e.y;
    return [
      F.poly(prof, 'rgba(8,153,129,.22)'), F.poly(stop, 'rgba(242,54,69,.22)'),
      F.line([{ x: xa, y: e.y }, { x: xb, y: e.y }], C.gray, 1, 0),
      F.hit(prof, true), F.hit(stop, true),
      label(k, mid, ty + (tUp ? -12 : 12), `Target: ${fmt(tv)} (${Math.abs(pct(ev, tv)).toFixed(2)}%) ${fmt(gain)}`, C.green),
      label(k, mid, sy + (sUp ? -12 : 12), `Stop: ${fmt(sv)} (${Math.abs(pct(ev, sv)).toFixed(2)}%) ${fmt(loss)}`, C.red),
      label(k, mid, e.y, rr ? `Risk/Reward Ratio: ${rr.toFixed(2)}` : (long ? 'Long' : 'Short'), C.gray)
    ];
  }
  // v26.48: مثلِ TradingView سه رنگ — ورود خاکستری، حدِ سود سبز، حدِ ضرر قرمز (دسته‌ها، برچسب و نوارِ محورِ قیمت)؛ محورِ زمان خاکستری.
  const POS_SET = new Set(['scLong', 'scShort']), POS_C = [C.gray, C.green, C.red];
  const posShow = k => k.o.id === S.selected || k.o.id === S.drawingId;
  function posAxisY(k) {
    if (!posShow(k)) return [];
    const out = [], e = k.c[0];
    for (const i of [1, 2]) { const p = k.c[i]; if (e && p) out.push({ type: 'rect', ignoreEvent: true, attrs: { x: 0, y: Math.min(e.y, p.y), width: k.W, height: Math.abs(p.y - e.y) }, styles: { style: 'fill', color: hexA(POS_C[i], 0.2) } }); }
    for (const i of [1, 2, 0]) if (k.c[i] && isNum(k.v[i])) out.push(...axisY({ ...k, col: POS_C[i], x: {} }, i));
    return out;
  }
  function posAxisX(k) {
    if (!posShow(k) || !k.c[0]) return [];
    const g = { ...k, col: C.gray, x: {} }, out = [];
    if (k.c[1] && isNum(k.t[1]) && k.t[1] !== k.t[0]) out.push({ type: 'rect', ignoreEvent: true, attrs: { x: Math.min(k.c[0].x, k.c[1].x), y: 0, width: Math.abs(k.c[1].x - k.c[0].x), height: k.H }, styles: { style: 'fill', color: hexA(C.gray, 0.2) } }, ...axisX(g, 1));
    out.push(...axisX(g, 0));
    return out;
  }
  function posMove({ points, performPointIndex }) {
    if (points.length < 3) return;
    const src = performPointIndex === 2 ? points[2] : points[1], dst = src === points[1] ? points[2] : points[1];
    if (performPointIndex === 1 || performPointIndex === 2) { dst.timestamp = src.timestamp; dst.dataIndex = src.dataIndex; }
  }
  function rangeFigs(k, mode) {
    const [a, b] = k.c; if (!b) return [];
    const [v0, v1] = k.v, [t0, t1] = k.t, up = v1 >= v0;
    const col = k.m.c ? k.col : (mode === 'd' ? C.blue : up ? C.blue : C.red);
    const x0 = Math.min(a.x, b.x), x1 = Math.max(a.x, b.x), y0 = Math.min(a.y, b.y), y1 = Math.max(a.y, b.y);
    const box = rectPts(x0, y0, x1, y1), out = [F.poly(box, hexA(col, 0.18)), F.hit(box, true)];
    const lines = [];
    if (mode !== 'd') {
      out.push(F.line([{ x: x0, y: a.y }, { x: x1, y: a.y }], col, 1, 0), F.line([{ x: x0, y: b.y }, { x: x1, y: b.y }], col, 1, 0));
      const mx = (x0 + x1) / 2, s = { x: mx, y: a.y }, e = { x: mx, y: b.y };
      out.push(F.line([s, e], col, k.w, 0)); if (Math.abs(b.y - a.y) > 8) out.push(F.poly(arrowHead(s, e, 7 + k.w), col));
      lines.push(`${fmtS(v1 - v0)} (${fmtPct(pct(v0, v1))})`);
    }
    if (mode !== 'p') {
      out.push(F.line([{ x: a.x, y: y0 }, { x: a.x, y: y1 }], col, 1, 0), F.line([{ x: b.x, y: y0 }, { x: b.x, y: y1 }], col, 1, 0));
      const my = (y0 + y1) / 2, s = { x: a.x, y: my }, e = { x: b.x, y: my };
      out.push(F.line([s, e], col, k.w, 0)); if (Math.abs(b.x - a.x) > 8) out.push(F.poly(arrowHead(s, e, 7 + k.w), col));
      if (isNum(t0) && isNum(t1)) {
        const bars = Math.round((t1 - t0) / tfMs());
        lines.push(`${bars} bars, ${fmtDur(t1 - t0)}`);
        const list = S.chart.getDataList(), i0 = idxAt(Math.min(t0, t1)), i1 = idxAt(Math.max(t0, t1)); let vol = 0;
        for (let i = Math.max(0, i0); i <= i1 && i < list.length; i++) vol += list[i].volume || 0;
        lines.push(`Vol ${fmtVol(vol)}`);
      }
    }
    const below = y1 + 70 < k.H;
    out.push(F.txt((x0 + x1) / 2, below ? y1 + 8 : y0 - 8, lines, { color: '#FFFFFF', bg: hexA(col, 0.9), size: 11, weight: 600, align: 'center', base: below ? 'top' : 'bottom', cw: k.W, ch: k.H, pad: 6 }));
    return out;
  }
  function arrowFigs(k) {
    const [a, b] = k.c; if (!b) return [];
    const size = 13 + k.w * 3, d = Math.hypot(b.x - a.x, b.y - a.y);
    const tip = d > size ? { x: b.x - (b.x - a.x) / d * size * 0.6, y: b.y - (b.y - a.y) / d * size * 0.6 } : b;
    return [F.line([a, tip], k.col, k.w, k.s), F.poly(arrowHead(a, b, size), k.col), F.hit([a, b])];
  }
  // v26.57: جعبه‌ی گن — سطوحِ ۰، ۰٫۲۵، ۰٫۳۸۲، ۰٫۵، ۰٫۶۱۸، ۰٫۷۵، ۱ هم روی قیمت و هم روی زمان (رنگ‌های TradingView)
  const GB = [0, 0.25, 0.382, 0.5, 0.618, 0.75, 1], GB_COL = ['#787B86', '#FF9800', '#00BCD4', '#4CAF50', '#089981', '#2962FF', '#787B86'];
  function gannBoxFigs(k) {
    const [a, b] = k.c; if (!b) return [];
    const out = [], xL = Math.min(a.x, b.x), xR = Math.max(a.x, b.x), yT = Math.min(a.y, b.y), yB = Math.max(a.y, b.y);
    const yAt = l => a.y + (b.y - a.y) * l, xAt = l => a.x + (b.x - a.x) * l, colOf = i => k.m.c ? k.col : GB_COL[i];
    if (k.x.f !== false) for (let i = 0; i < GB.length - 1; i++) out.push(F.poly(rectPts(xL, yAt(GB[i]), xR, yAt(GB[i + 1])), hexA(colOf(i + 1), fillA(k, 0.08))));
    GB.forEach((l, i) => {
      const y = yAt(l), x = xAt(l), col = colOf(i);
      out.push(F.line([{ x: xL, y }, { x: xR, y }], col, k.w, k.s), F.line([{ x, y: yT }, { x, y: yB }], col, k.w, k.s));
      if (k.x.lb !== false) out.push(F.txt(xL - 4, y, String(l), { color: col, align: 'right', base: 'middle', size: 10, weight: 600 }), F.txt(x, yB + 4, String(l), { color: col, align: 'center', base: 'top', size: 10, weight: 600 }));
    });
    if (k.x.ang) out.push(F.line([a, b], k.col, 1, 1), F.line([{ x: a.x, y: b.y }, { x: b.x, y: a.y }], k.col, 1, 1));
    out.push(F.hit(rectPts(xL, yT, xR, yB), k.x.f !== false));
    return out;
  }
  // v26.57: مسیر (با سرِ فلش) و چندضلعی (بسته) — تا x.n نقطه‌ی واقعی؛ بقیه تکرارِ نقطه‌ی آخرند
  const pathN = (m, def) => def?.multi && isNum(m?.x?.n) && m.x.n >= 2 ? Math.min(m.x.n, def.pts) : def?.pts;
  function pathFigs(k, closed) {
    let c = k.c.slice(0, isNum(k.x.n) && k.x.n >= 2 ? k.x.n : k.c.length);
    c = c.filter((p, i) => i === 0 || Math.hypot(p.x - c[i - 1].x, p.y - c[i - 1].y) > 0.5);
    if (c.length < 2) return [];
    if (closed && c.length >= 3) return [F.shape(c, k.x.f !== false ? hexA(k.col, fillA(k, 0.2)) : null, k.col, k.w, k.s), F.hit([...c, c[0]], k.x.f !== false)];
    const out = [F.line(c, k.col, k.w, k.s), F.hit(c)];
    if (!closed) { const p = c[c.length - 2], q = c[c.length - 1]; if (Math.hypot(q.x - p.x, q.y - p.y) > 6) out.push(F.poly(arrowHead(p, q, 11 + k.w * 3), k.col)); }
    return out;
  }
  // کشیدنِ نقطه‌ی آخرِ مسیرِ کوتاه ⇒ نقطه‌های تکراری هم با آن (this = خودِ شکل در KLineChart)
  function pathMove(arg) {
    const n = this?.extendData?.x?.n, P = arg?.points, i = arg?.performPointIndex;
    if (!isNum(n) || n < 2 || !Array.isArray(P) || !(i >= n - 1)) return;
    for (let j = n - 1; j < P.length; j++) if (j !== i && P[i]) P[j] = { ...P[i] };
  }
  function rectFigs(k) {
    const [a, b] = k.c; if (!b) return [];
    let x0 = Math.min(a.x, b.x), x1 = Math.max(a.x, b.x); if (k.x.el) x0 = 0; if (k.x.er) x1 = k.W;
    const box = rectPts(x0, a.y, x1, b.y), out = [F.shape(box, k.x.f !== false ? hexA(k.col, fillA(k, 0.2)) : null, k.col, k.w, k.s), F.hit(box, k.x.f !== false)];
    if (k.x.m) out.push(F.line([{ x: x0, y: (a.y + b.y) / 2 }, { x: x1, y: (a.y + b.y) / 2 }], k.col, 1, 1));
    return out;
  }
  function circleFigs(k) {
    const [a, b] = k.c; if (!b) return [];
    const r = Math.hypot(b.x - a.x, b.y - a.y);
    return [F.ell(a.x, a.y, r, r, k.x.f !== false ? hexA(k.col, fillA(k, 0.2)) : null, k.col, k.w, k.s, k.x.f !== false)];
  }
  function ellipseFigs(k) {
    const [a, b] = k.c; if (!b) return [];
    return [F.ell((a.x + b.x) / 2, (a.y + b.y) / 2, (b.x - a.x) / 2, (b.y - a.y) / 2, k.x.f !== false ? hexA(k.col, fillA(k, 0.2)) : null, k.col, k.w, k.s, k.x.f !== false)];
  }
  function triangleFigs(k) {
    const c = k.c; if (c.length < 2) return [];
    if (c.length < 3) return [F.line(c, k.col, k.w, k.s)];
    return [F.shape(c.slice(0, 3), k.x.f !== false ? hexA(k.col, fillA(k, 0.2)) : null, k.col, k.w, k.s), F.hit(c.slice(0, 3), k.x.f !== false)];
  }
  // قلم: نقطه‌ی ۱ لنگر است؛ مسیر = [فاصله‌ی زمانی (ms)، فاصله‌ی قیمت] از لنگر ⇒ با جابه‌جایی و تایم‌فریمِ دیگر درست می‌ماند
  function brushFigs(k, hl) {
    const a = k.c[0], d = Array.isArray(k.x.d) ? k.x.d : []; if (!a || !d.length || !isNum(k.v[0])) return [];
    const tf = tfMs(), pts = d.map(([dt, dv]) => ({ x: a.x + dt / tf * k.bs, y: k.yAxis.convertToPixel(k.v[0] + dv) }));
    return [F.path(pts, hl ? hexA(k.col, 0.38) : k.col, hl ? 10 + k.w * 4 : k.w + 0.5), F.hit(pts)];
  }
  const fontOf = k => ({ size: clamp(+k.x.fs || 14, 8, 48), weight: k.x.b ? 700 : 500 });
  function textFigs(k) {
    const a = k.c[0]; if (!a) return [];
    const { size, weight } = fontOf(k);
    return [F.txt(a.x, a.y, k.x.text || 'Text', { ev: true, color: k.col, size, weight, family: SANS, align: 'left', base: 'bottom', bg: k.x.bg ? 'rgba(19,23,34,.88)' : null, border: k.x.bg ? hexA(k.col, 0.6) : null, pad: k.x.bg ? 7 : 2, radius: 5 })];
  }
  function calloutFigs(k) {
    const [a, b] = k.c; if (!a) return [];
    if (!b) return [F.dot(a.x, a.y, 3, k.col)];
    const { size, weight } = fontOf(k);
    const t = F.txt(b.x, b.y - 2, k.x.text || 'Callout', { ev: true, color: ink(k.col), bg: k.col, size, weight, family: SANS, align: 'center', base: 'bottom', pad: 8, radius: 6 });
    const bx = textBox(t.attrs), cx = bx.x + bx.w / 2, cy = bx.y + bx.h / 2;
    // دنباله از لبه‌ی کادر تا نقطه‌ی اشاره
    const dx = a.x - cx, dy = a.y - cy, s = Math.min(Math.abs(dx) > 1e-9 ? (bx.w / 2) / Math.abs(dx) : Infinity, Math.abs(dy) > 1e-9 ? (bx.h / 2) / Math.abs(dy) : Infinity);
    const edge = s < 1 ? { x: cx + dx * s, y: cy + dy * s } : { x: cx, y: cy };
    return [F.line([edge, a], k.col, Math.max(1.5, k.w), 0), F.dot(a.x, a.y, 3.5, k.col), F.hit([edge, a]), t];
  }
  function priceLabelFigs(k) {
    const a = k.c[0]; if (!a || !isNum(k.v[0])) return [];
    const t = F.txt(a.x, a.y - 10, fmt(k.v[0]), { ev: true, color: ink(k.col), bg: k.col, size: 12, weight: 700, align: 'center', base: 'bottom', pad: 6, radius: 4 });
    return [F.poly([{ x: a.x - 6, y: a.y - 10.5 }, { x: a.x + 6, y: a.y - 10.5 }, { x: a.x, y: a.y - 2 }], k.col), F.dot(a.x, a.y, 2.5, k.col), t];
  }
  function markFigs(k, up) {
    const a = k.c[0]; if (!a) return [];
    const s = 1 + (k.w - 1) * 0.3, d = up ? 1 : -1, hh = 10 * s, hw = 9 * s, sw = 3.6 * s, sl = 13 * s;
    const pts = [{ x: a.x, y: a.y }, { x: a.x + hw, y: a.y + d * hh }, { x: a.x + sw, y: a.y + d * hh }, { x: a.x + sw, y: a.y + d * (hh + sl) },
      { x: a.x - sw, y: a.y + d * (hh + sl) }, { x: a.x - sw, y: a.y + d * hh }, { x: a.x - hw, y: a.y + d * hh }];
    const out = [F.poly(pts, k.col), F.hit(pts, true)];
    if (k.x.text) out.push(F.txt(a.x, a.y + d * (hh + sl + 6), k.x.text, { color: k.col, size: 12, weight: 600, family: SANS, align: 'center', base: up ? 'top' : 'bottom' }));
    return out;
  }

  // ── فهرستِ ابزارها: نام‌ها و ترتیب مثلِ TradingView ──
  const svg = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const dot = (x, y) => `<circle cx="${x}" cy="${y}" r="1.7" fill="currentColor" stroke="none"/>`;
  const P2 = ['نقطه‌ی اول', 'نقطه‌ی دوم'];
  // ── v26.52: ابزارهای تازه مثلِ TradingView ──
  // چنگالِ شیف (دسته وسطِ قیمتیِ A و B) و شیفِ اصلاح‌شده (دسته وسطِ A و B)
  function pitchforkVariant(k, mode) {
    const [a, b, c] = k.c; if (!b || !c) return pitchforkFigs(k);
    const a2 = mode === 'schiff' ? { x: a.x, y: (a.y + b.y) / 2 } : midPt(a, b);
    return pitchforkFigs({ ...k, c: [a2, b, c] }).concat([F.line([a, a2], k.col, 1, 1)]);
  }
  // بادبزنِ گن: ۱/۸ تا ۸/۱؛ خطِ ۱/۱ از نقطه‌ی دوم می‌گذرد
  const GANN = [[1, 8], [1, 4], [1, 3], [1, 2], [1, 1], [2, 1], [3, 1], [4, 1], [8, 1]];
  const GANN_COL = ['#FF9800', '#089981', '#00BCD4', '#4CAF50', '#787B86', '#2962FF', '#9C27B0', '#E91E63', '#F23645'];
  function gannFanFigs(k) {
    const [a, b] = k.c; if (!b) return [];
    const dx = b.x - a.x, dy = b.y - a.y, out = []; if (Math.hypot(dx, dy) < 1) return [];
    const rays = GANN.map(([p, t], i) => { const q = { x: a.x + dx, y: a.y + dy * p / t }; return { q, L: ext(a, q, k.W, k.H, false, true), col: k.m.c ? k.col : GANN_COL[i], lab: `${p}/${t}` }; });
    if (k.x.f !== false) for (let i = 0; i + 1 < rays.length; i++) out.push(F.poly(sectorPts(a, rays[i].q, rays[i + 1].q, k.W, k.H), hexA(rays[i + 1].col, fillA(k, 0.06))));
    for (const r of rays) { out.push(F.line(r.L, r.col, k.w, k.s), F.hit(r.L)); if (k.x.lb !== false) out.push(F.txt(r.q.x + 4, r.q.y, r.lab, { color: r.col, align: 'left', base: 'middle', size: 10, weight: 600, cw: k.W, ch: k.H })); }
    return out;
  }
  // بادبزنِ سرعت/مقاومتِ فیبوناچی: خطوطِ قیمتی و زمانیِ ۰٫۲۵ تا ۰٫۷۵ از نقطه‌ی اول، با شبکه‌ی کادر
  const SPEED = [0.25, 0.382, 0.5, 0.618, 0.75, 1];
  function fibFanFigs(k) {
    const [a, b] = k.c; if (!b) return [];
    const dx = b.x - a.x, dy = b.y - a.y, out = []; if (Math.hypot(dx, dy) < 1) return [];
    const col = i => k.m.c ? k.col : LV_COL[(i + 1) % LV_COL.length];
    out.push(F.shape(rectPts(Math.min(a.x, b.x), Math.min(a.y, b.y), Math.max(a.x, b.x), Math.max(a.y, b.y)), null, hexA(k.col, 0.45), 1, 1));
    for (const l of SPEED.slice(0, -1)) { const y = a.y + dy * l, x = a.x + dx * l; out.push(F.line([{ x: a.x, y }, { x: b.x, y }], hexA(k.col, 0.3), 1, 2), F.line([{ x, y: a.y }, { x, y: b.y }], hexA(k.col, 0.3), 1, 2)); }
    const pr = SPEED.map((l, i) => { const q = { x: b.x, y: a.y + dy * l }; return { q, L: ext(a, q, k.W, k.H, false, true), col: col(i), l }; });
    const tm = SPEED.slice(0, -1).map((l, i) => { const q = { x: a.x + dx * l, y: b.y }; return { q, L: ext(a, q, k.W, k.H, false, true), col: col(i), l }; });
    if (k.x.f !== false) for (let i = 0; i + 1 < pr.length; i++) out.push(F.poly(sectorPts(a, pr[i].q, pr[i + 1].q, k.W, k.H), hexA(pr[i + 1].col, fillA(k, 0.07))));
    for (const r of [...pr, ...tm]) { out.push(F.line(r.L, r.col, k.w, k.s), F.hit(r.L)); if (k.x.lb !== false) out.push(F.txt(r.q.x + 3, r.q.y, String(r.l), { color: r.col, align: 'left', base: 'middle', size: 10, cw: k.W, ch: k.H })); }
    return out;
  }
  // زمانِ فیبوناچیِ روندی: طولِ زمانیِ A→B از نقطه‌ی C با ضریب‌های فیبوناچی
  const FIB_TT = [0, 0.382, 0.5, 0.618, 1, 1.382, 1.618, 2, 2.382, 2.618, 3, 4.236];
  function fibTrendTimeFigs(k) {
    const [a, b, c] = k.c; if (!b) return [];
    const out = [F.line([a, b], C.gray, 1, 1)]; if (!c) return out;
    out.push(F.line([b, c], C.gray, 1, 1));
    const dx = b.x - a.x; if (Math.abs(dx) < 0.5) return out;
    FIB_TT.forEach((l, i) => {
      const x = c.x + dx * l; if (x < -2 || x > k.W + 2) return;
      const col = k.m.c ? k.col : LV_COL[(i + 1) % LV_COL.length], L = [{ x, y: 0 }, { x, y: k.H }];
      out.push(F.line(L, col, k.w, k.s), F.hit(L));
      if (k.x.lb !== false) out.push(F.txt(x + 4, k.H - 6, String(l), { color: col, align: 'left', base: 'bottom', size: 11, weight: 600 }));
    });
    return out;
  }
  // مستطیلِ چرخان: A–B یک ضلع، نقطه‌ی سوم پهنا (فاصله‌ی عمود)
  function rotRectFigs(k) {
    const [a, b, c] = k.c; if (!b) return [];
    if (!c) return [F.line([a, b], k.col, k.w, k.s), F.hit([a, b])];
    const dx = b.x - a.x, dy = b.y - a.y, len = Math.hypot(dx, dy); if (len < 1) return [];
    const nx = -dy / len, ny = dx / len, d = (c.x - a.x) * nx + (c.y - a.y) * ny;
    const P = [a, b, { x: b.x + nx * d, y: b.y + ny * d }, { x: a.x + nx * d, y: a.y + ny * d }];
    return [F.shape(P, k.x.f !== false ? hexA(k.col, fillA(k, 0.2)) : null, k.col, k.w, k.s), F.hit(P, k.x.f !== false), F.hit([...P, P[0]])];
  }
  // الگوی مثلث: A-B-C-D و دو ضلعِ همگرا (A–C و B–D) تا نقطه‌ی تلاقی
  const xLines = (p1, p2, p3, p4) => { const d = (p1.x - p2.x) * (p3.y - p4.y) - (p1.y - p2.y) * (p3.x - p4.x); if (Math.abs(d) < 1e-9) return null; const t = ((p1.x - p3.x) * (p3.y - p4.y) - (p1.y - p3.y) * (p3.x - p4.x)) / d; return { x: p1.x + t * (p2.x - p1.x), y: p1.y + t * (p2.y - p1.y) }; };
  function triPatternFigs(k) {
    const c = k.c, out = []; if (c.length < 2) return [];
    out.push(F.line(c, k.col, k.w, k.s), F.hit(c));
    if (c.length >= 4) {
      const X = xLines(c[0], c[2], c[1], c[3]), conv = X && X.x > Math.max(c[2].x, c[3].x) && X.x < k.W * 4;
      const e1 = conv ? [c[0], X] : ext(c[0], c[2], k.W, k.H, false, true), e2 = conv ? [c[1], X] : ext(c[1], c[3], k.W, k.H, false, true);
      if (k.x.f !== false && conv) out.push(F.poly([c[0], X, c[1]], hexA(k.col, fillA(k, 0.15))));
      out.push(F.line(e1, k.col, 1, 1), F.line(e2, k.col, 1, 1));
    }
    ['A', 'B', 'C', 'D'].forEach((n, i) => { if (c[i]) out.push(ptLabel(k, i, n)); });
    return out;
  }
  // VWAPِ لنگردار: از کندلِ لنگر تا آخرین کندل؛ باندِ ±۱ انحرافِ معیار اختیاری
  function avwapFigs(k) {
    const a = k.c[0]; if (!a || !isNum(k.t[0])) return [];
    const list = S.chart?.getDataList?.() || [], i0 = idxAt(k.t[0]); if (i0 < 0) return [];
    const vr = S.chart.getVisibleRange?.() || { from: 0, to: list.length }, from = Math.max(i0, Math.floor(vr.from) - 1), to = Math.min(list.length - 1, Math.ceil(vr.to) + 1);
    let sv = 0, sp = 0, s2 = 0; const pts = [], up = [], dn = [];
    for (let i = i0; i <= to; i++) {
      const c = list[i], p = (c.high + c.low + c.close) / 3, v = c.volume || 0; sv += v; sp += p * v; s2 += p * p * v;
      if (i < from || !(sv > 0)) continue;
      const w = sp / sv, x = k.xAxis.convertToPixel(i); pts.push({ x, y: k.yAxis.convertToPixel(w) });
      if (k.x.bd) { const sd = Math.sqrt(Math.max(0, s2 / sv - w * w)); up.push({ x, y: k.yAxis.convertToPixel(w + sd) }); dn.push({ x, y: k.yAxis.convertToPixel(w - sd) }); }
    }
    const out = [F.line([{ x: a.x, y: a.y - 7 }, { x: a.x, y: a.y + 7 }], k.col, 2, 0), F.hit([{ x: a.x, y: a.y - 7 }, { x: a.x, y: a.y + 7 }])];
    if (!(sv > 0)) return out.concat([F.txt(a.x + 6, a.y, tr('این نماد حجم ندارد', 'No volume data'), { color: k.col, align: 'left', base: 'middle', size: 11, cw: k.W })]);
    if (up.length > 1) { if (k.x.f !== false) out.push(F.poly([...up, ...dn.slice().reverse()], hexA(k.col, fillA(k, 0.06)))); out.push(F.line(up, hexA(k.col, 0.65), 1, 1), F.line(dn, hexA(k.col, 0.65), 1, 1)); }
    if (pts.length > 1) out.push(F.line(pts, k.col, k.w, k.s), F.hit(pts));
    if (k.x.lb !== false && pts.length) { const e = pts[pts.length - 1]; out.push(F.txt(e.x + 4, e.y, 'VWAP', { color: k.col, align: 'left', base: 'middle', size: 10, weight: 600, cw: k.W, ch: k.H })); }
    return out;
  }
  // پروفایلِ حجمِ بازه‌ی ثابت (FRVP): حجمِ هر کندل به نسبتِ هم‌پوشانی میانِ ردیف‌های قیمت پخش می‌شود؛ خرید (آبی) / فروش (زرد)،
  // POC قرمز، ناحیه‌ی ارزشِ ۷۰٪ پررنگ‌تر — مثلِ TradingView (پهنای پروفایل ۳۰٪ بازه، از لبه‌ی چپ)
  function frvpCalc(t0, t1, rows) {
    const list = S.chart?.getDataList?.() || [], i0 = idxAt(Math.min(t0, t1)), i1 = idxAt(Math.max(t0, t1));
    if (i0 < 0 || i1 < i0) return null;
    let hi = -Infinity, lo = Infinity; for (let i = i0; i <= i1; i++) { if (list[i].high > hi) hi = list[i].high; if (list[i].low < lo) lo = list[i].low; }
    if (!(hi > lo)) return null;
    const N = rows, step = (hi - lo) / N, up = new Array(N).fill(0), dn = new Array(N).fill(0);
    for (let i = i0; i <= i1; i++) {
      const c = list[i], v = c.volume || 0; if (!v) continue;
      const j0 = clamp(Math.floor((c.low - lo) / step), 0, N - 1), j1 = clamp(Math.floor((c.high - lo) / step), 0, N - 1), span = c.high - c.low, arr = c.close >= c.open ? up : dn;
      for (let j = j0; j <= j1; j++) { const bl = lo + j * step, bh = bl + step; arr[j] += span > 0 ? v * Math.max(0, Math.min(c.high, bh) - Math.max(c.low, bl)) / span : v / (j1 - j0 + 1); }
    }
    const tot = up.map((u, j) => u + dn[j]), sum = tot.reduce((x, y) => x + y, 0); if (!(sum > 0)) return { lo, hi, step, N, up, dn, tot, sum: 0 };
    let poc = 0; tot.forEach((t, j) => { if (t > tot[poc]) poc = j; });
    let vaL = poc, vaH = poc, acc = tot[poc];
    while (acc < sum * 0.7 && (vaL > 0 || vaH < N - 1)) { const d = vaL > 0 ? tot[vaL - 1] : -1, u = vaH < N - 1 ? tot[vaH + 1] : -1; if (u >= d) acc += tot[++vaH]; else acc += tot[--vaL]; }
    return { lo, hi, step, N, up, dn, tot, sum, poc, vaL, vaH, i0, i1 };
  }
  function frvpFigs(k) {
    const [a, b] = k.c; if (!a) return [];
    if (!b || !isNum(k.t[1])) return [F.line([{ x: a.x, y: 0 }, { x: a.x, y: k.H }], hexA(k.col, 0.5), 1, 1)];
    const p = frvpCalc(k.t[0], k.t[1], 24); if (!p) return [F.line([a, b], hexA(k.col, 0.5), 1, 1), F.hit([a, b])];
    const xL = Math.min(a.x, b.x), xR = Math.max(a.x, b.x), Y = v => k.yAxis.convertToPixel(v), out = [];
    out.push(F.line([{ x: xL, y: 0 }, { x: xL, y: k.H }], hexA(k.col, 0.35), 1, 1), F.line([{ x: xR, y: 0 }, { x: xR, y: k.H }], hexA(k.col, 0.35), 1, 1));
    if (!p.sum) return out.concat([F.txt(xL + 6, Y((p.hi + p.lo) / 2), tr('این نماد حجم ندارد', 'No volume data'), { color: k.col, align: 'left', base: 'middle', size: 11 }), F.hit(rectPts(xL, Y(p.hi), xR, Y(p.lo)), true)]);
    const Wd = Math.max(24, (xR - xL) * 0.3), maxT = p.tot[p.poc];
    for (let j = 0; j < p.N; j++) {
      if (!p.tot[j]) continue;
      const y0 = Y(p.lo + j * p.step), y1 = Y(p.lo + (j + 1) * p.step), top = Math.min(y0, y1) + 0.5, h = Math.max(1, Math.abs(y1 - y0) - 1), va = k.x.va !== false && j >= p.vaL && j <= p.vaH;
      const wu = Wd * p.up[j] / maxT, wd = Wd * p.dn[j] / maxT;
      if (wu > 0) out.push(F.poly(rectPts(xL, top, xL + wu, top + h), hexA('#2962FF', va ? 0.5 : 0.22)));
      if (wd > 0) out.push(F.poly(rectPts(xL + wu, top, xL + wu + wd, top + h), hexA('#FBC02D', va ? 0.5 : 0.22)));
    }
    const pv = p.lo + (p.poc + 0.5) * p.step, yp = Y(pv);
    if (k.x.va !== false) for (const v of [p.lo + (p.vaH + 1) * p.step, p.lo + p.vaL * p.step]) { const y = Y(v); out.push(F.line([{ x: xL, y }, { x: xR, y }], hexA('#2962FF', 0.6), 1, 1)); }
    out.push(F.line([{ x: xL, y: yp }, { x: xR, y: yp }], '#F23645', 2, 0), F.hit(rectPts(xL, Y(p.hi), xR, Y(p.lo)), true));
    if (k.x.lb !== false) out.push(F.txt(xR + 4, yp, `POC ${fmt(pv)}`, { color: '#F23645', align: 'left', base: 'middle', size: 10, weight: 600, cw: k.W, ch: k.H }));
    return out;
  }
  const PN_EN = { 'لنگر': 'Anchor', 'نقطه‌ی اول': 'Point 1', 'نقطه‌ی دوم': 'Point 2', 'قیمت': 'Price', 'شروع': 'Start', 'زمان': 'Time', 'نقطه': 'Point',
    'شروعِ خط': 'Line start', 'پایانِ خط': 'Line end', 'پهنای کانال': 'Channel width', 'شروعِ بازه': 'Range start', 'پایانِ بازه': 'Range end',
    'شروعِ خطِ روند': 'Trend line start', 'پایانِ خطِ روند': 'Trend line end', 'سطحِ افقی': 'Flat level', 'دسته': 'Handle',
    'سقف/کفِ اول': 'First pivot', 'سقف/کفِ دوم': 'Second pivot', 'شروعِ موج (سطحِ ۱)': 'Swing start (level 1)', 'پایانِ موج (سطحِ ۰)': 'Swing end (level 0)',
    'شروعِ موج (A)': 'Swing start (A)', 'پایانِ موج (B)': 'Swing end (B)', 'پایانِ اصلاح (C)': 'Retracement end (C)', 'پهنا': 'Width',
    'یک واحدِ زمانی': 'One time unit', 'شانه‌ی چپ': 'Left shoulder', 'خطِ گردن ۱': 'Neckline 1', 'سر': 'Head', 'خطِ گردن ۲': 'Neckline 2',
    'شانه‌ی راست': 'Right shoulder', 'پایان': 'End', 'قیمتِ ورود': 'Entry price', 'حدِ سود': 'Target', 'حدِ ضرر': 'Stop', 'گوشه': 'Corner', 'گوشه‌ی مقابل': 'Opposite corner',
    'مرکز': 'Center', 'لبه': 'Edge', 'درایوِ ۱': 'Drive 1', 'درایوِ ۲': 'Drive 2', 'درایوِ ۳': 'Drive 3', 'رأسِ اول': 'Vertex 1', 'رأسِ دوم': 'Vertex 2', 'رأسِ سوم': 'Vertex 3', 'جای متن': 'Text position', 'نقطه‌ی اشاره': 'Pointer' };
  const SEC_EN = { 'خطوط': 'Lines', 'کانال‌ها': 'Channels', 'چنگال': 'Pitchforks', 'الگوها': 'Chart patterns', 'امواجِ الیوت': 'Elliott waves',
    'پیش‌بینی': 'Forecasting', 'اندازه‌گیری': 'Measurers', 'قلم‌ها': 'Brushes', 'اشکال': 'Shapes', 'حجم': 'Volume-based', 'گن': 'Gann' };
  // نامِ نقطه‌ی i ام (p2 = برای ابزارِ دو‌نقطه‌ای بی‌نام، «نقطه‌ی اول/دوم»)
  function ptName(def, i, p2) {
    const s = (def.pn || (p2 ? P2 : null))?.[i];
    return s ? tr(s, PN_EN[s] ?? s) : tr('نقطه‌ی ' + fa(i + 1), 'Point ' + (i + 1));
  }
  const T = {};
  const TOOL_LIST = [
    { id: 'cursor', g: 'cur', fa: 'نشانگرِ صلیبی', en: 'Cross', special: true, ic: svg('<path d="M12 3v18M3 12h18"/>') },
    { id: 'eraser', g: 'cur', fa: 'پاک‌کن', en: 'Eraser', special: true, ic: svg('<path d="M9 20h11"/><path d="M4.6 15.4l9.2-9.2a2 2 0 0 1 2.8 0l2.2 2.2a2 2 0 0 1 0 2.8L12 18H8.2z"/><path d="M9 11l4 4"/>') },
    { id: 'scTrend', g: 'lines', sec: 'خطوط', fa: 'خطِ روند', en: 'Trend Line', key: 'Alt+T', pts: 2, color: C.blue, opts: ['el', 'er', 'st'], ic: svg(`<path d="M5 19L19 5"/>${dot(5, 19)}${dot(19, 5)}`), figs: k => trendFigs(k) },
    { id: 'scRay', g: 'lines', sec: 'خطوط', fa: 'ری', en: 'Ray', pts: 2, color: C.blue, opts: ['st'], ic: svg(`<path d="M5 19L21 3"/>${dot(5, 19)}${dot(12, 12)}`), figs: k => trendFigs(k, false, true) },
    { id: 'scInfo', g: 'lines', sec: 'خطوط', fa: 'خطِ اطلاعات', en: 'Info Line', pts: 2, color: C.blue, opts: ['el', 'er'], ic: svg(`<path d="M4 20L13 11"/>${dot(4, 20)}${dot(13, 11)}<rect x="14" y="3" width="7" height="6" rx="1"/>`), figs: k => trendFigs(k, false, false, true) },
    { id: 'scExtended', g: 'lines', sec: 'خطوط', fa: 'خطِ ممتد', en: 'Extended Line', pts: 2, color: C.blue, opts: ['st'], ic: svg(`<path d="M2 22L22 2"/>${dot(8, 16)}${dot(16, 8)}`), figs: k => trendFigs(k, true, true) },
    { id: 'scAngle', g: 'lines', sec: 'خطوط', fa: 'زاویه‌ی روند', en: 'Trend Angle', pts: 2, color: C.blue, ic: svg(`<path d="M4 19h16" stroke-dasharray="2 2"/><path d="M4 19L18 6"/><path d="M11 19a7 7 0 0 0-2-5"/>${dot(4, 19)}`), figs: angleFigs },
    { id: 'scHLine', g: 'lines', sec: 'خطوط', fa: 'خطِ افقی', en: 'Horizontal Line', key: 'Alt+H', pts: 1, color: C.blue, opts: ['ax', 'text', 'lpos', 'lvp'], pn: ['قیمت'], ic: svg(`<path d="M2 12h20"/>${dot(12, 12)}`), figs: k => hlineFigs(k), y: k => axisY(k) },
    { id: 'scHRay', g: 'lines', sec: 'خطوط', fa: 'ریِ افقی', en: 'Horizontal Ray', key: 'Alt+J', pts: 1, color: C.blue, opts: ['ax', 'text', 'lpos', 'lvp'], pn: ['شروع'], ic: svg(`<path d="M7 12h15"/>${dot(6, 12)}`), figs: k => hlineFigs(k, true), y: k => axisY(k) },
    { id: 'scVLine', g: 'lines', sec: 'خطوط', fa: 'خطِ عمودی', en: 'Vertical Line', key: 'Alt+V', pts: 1, color: C.blue, opts: ['ax'], pn: ['زمان'], ic: svg(`<path d="M12 2v20"/>${dot(12, 12)}`), figs: vlineFigs, x: k => axisX(k) },
    { id: 'scCross', g: 'lines', sec: 'خطوط', fa: 'خطِ متقاطع', en: 'Cross Line', key: 'Alt+C', pts: 1, color: C.blue, opts: ['ax'], pn: ['نقطه'], ic: svg(`<path d="M12 2v20M2 12h20"/>${dot(12, 12)}`), figs: crossFigs, y: k => axisY(k), x: k => axisX(k) },
    { id: 'scChannel', g: 'lines', sec: 'کانال‌ها', fa: 'کانالِ موازی', en: 'Parallel Channel', pts: 3, color: C.blue, opts: ['f', 'mid', 'el', 'er'], pn: ['شروعِ خط', 'پایانِ خط', 'پهنای کانال'], ic: svg('<path d="M3 15L15 3M9 21L21 9"/><path d="M6 18L18 6" stroke-dasharray="2 2.5"/>'), figs: channelFigs },
    { id: 'scRegression', g: 'lines', sec: 'کانال‌ها', fa: 'روندِ رگرسیون', en: 'Regression Trend', pts: 2, color: C.blue, opts: ['f', 'dev', 'er'], pn: ['شروعِ بازه', 'پایانِ بازه'], noMag: true, ic: svg('<path d="M3 16L21 8" stroke-dasharray="2 2.5"/><path d="M3 12L21 4M3 20L21 12"/>'), figs: regressionFigs, move: regressionMove },
    { id: 'scFlat', g: 'lines', sec: 'کانال‌ها', fa: 'سقف/کفِ صاف', en: 'Flat Top/Bottom', pts: 3, color: C.blue, opts: ['f', 'el', 'er'], pn: ['شروعِ خطِ روند', 'پایانِ خطِ روند', 'سطحِ افقی'], ic: svg('<path d="M3 19L21 11"/><path d="M3 6h18"/>'), figs: flatFigs },
    { id: 'scPitchfork', g: 'lines', sec: 'چنگال', fa: 'چنگالِ اندروز', en: 'Pitchfork', pts: 3, color: C.orange, opts: ['f'], pn: ['دسته', 'سقف/کفِ اول', 'سقف/کفِ دوم'], ic: svg(`<path d="M3 12h18M9 5h12M9 19h12M9 5v14"/>${dot(3, 12)}`), figs: pitchforkFigs },
    { id: 'scSchiff', g: 'lines', sec: 'چنگال', fa: 'چنگالِ شیف', en: 'Schiff Pitchfork', pts: 3, color: C.orange, opts: ['f'], pn: ['دسته', 'سقف/کفِ اول', 'سقف/کفِ دوم'], ic: svg(`<path d="M3 15h18M9 8h12M9 19h12M9 8v11"/><path d="M3 15l6-7" stroke-dasharray="2 2"/>${dot(3, 15)}`), figs: k => pitchforkVariant(k, 'schiff') },
    { id: 'scModSchiff', g: 'lines', sec: 'چنگال', fa: 'چنگالِ شیفِ اصلاح‌شده', en: 'Modified Schiff Pitchfork', pts: 3, color: C.orange, opts: ['f'], pn: ['دسته', 'سقف/کفِ اول', 'سقف/کفِ دوم'], ic: svg(`<path d="M6 13h15M10 6h11M10 19h11M10 6v13"/><path d="M2 17l4-4" stroke-dasharray="2 2"/>${dot(6, 13)}`), figs: k => pitchforkVariant(k, 'mod') },
    { id: 'scFib', g: 'fib', fa: 'فیبوناچیِ اصلاحی', en: 'Fib Retracement', key: 'Alt+F', pts: 2, color: C.gray, opts: ['lv', 'tl', 'f', 'lb', 'lp', 'lpos', 'lvp', 'rv', 'el', 'er'], pn: ['شروعِ موج (سطحِ ۱)', 'پایانِ موج (سطحِ ۰)'], ic: svg('<path d="M3 4h18M3 9h18M3 14h18M3 20h18"/><path d="M5 20L19 4" stroke-dasharray="2 2.5"/>'), figs: fibFigs },
    { id: 'scFibExt', g: 'fib', fa: 'فیبوناچیِ گسترشی', en: 'Trend-Based Fib Extension', pts: 3, color: C.gray, opts: ['lv', 'tl', 'f', 'lb', 'lp', 'lpos', 'lvp', 'el', 'er'], pn: ['شروعِ موج (A)', 'پایانِ موج (B)', 'پایانِ اصلاح (C)'], ic: svg('<path d="M3 20L8 9l4 6" stroke-dasharray="2 2"/><path d="M13 4h8M13 9h8M13 14h8M13 19h8"/>'), figs: fibExtFigs },
    { id: 'scFibChannel', g: 'fib', fa: 'کانالِ فیبوناچی', en: 'Fib Channel', pts: 3, color: C.gray, opts: ['lv', 'f', 'lb', 'lpos', 'el', 'er'], pn: ['شروعِ خط', 'پایانِ خط', 'پهنا'], ic: svg('<path d="M3 13L13 3M5 17L17 5M8 21L21 8"/>'), figs: fibChannelFigs },
    { id: 'scFibFan', g: 'fib', fa: 'بادبزنِ سرعتِ فیبوناچی', en: 'Fib Speed Resistance Fan', pts: 2, color: C.gray, opts: ['f', 'lb'], pn: ['نقطه‌ی اول', 'نقطه‌ی دوم'], ic: svg(`<path d="M3 21L21 3M3 21L21 9M3 21L21 15M3 21L15 3M3 21L9 3"/>${dot(3, 21)}`), figs: fibFanFigs },
    { id: 'scFibTrendTime', g: 'fib', fa: 'زمانِ فیبوناچیِ روندی', en: 'Trend-Based Fib Time', pts: 3, color: C.gray, opts: ['lb'], pn: ['شروعِ موج (A)', 'پایانِ موج (B)', 'پایانِ اصلاح (C)'], noMag: true, ic: svg('<path d="M3 4v16M9 4v16M13 4v16M21 4v16"/><path d="M3 16l4-8 4 6" stroke-dasharray="2 2"/>'), figs: fibTrendTimeFigs },
    { id: 'scGannFan', g: 'fib', sec: 'گن', fa: 'بادبزنِ گن', en: 'Gann Fan', pts: 2, color: C.gray, opts: ['f', 'lb'], pn: ['نقطه‌ی اول', 'نقطه‌ی دوم'], ic: svg(`<path d="M3 21L21 3M3 21L21 12M3 21L12 3M3 21L21 17M3 21L7 3"/>${dot(3, 21)}`), figs: gannFanFigs },
    { id: 'scGannBox', g: 'fib', sec: 'گن', fa: 'جعبه‌ی گن', en: 'Gann Box', pts: 2, color: C.gray, opts: ['f', 'lb', 'ang'], pn: ['گوشه', 'گوشه‌ی مقابل'], ic: svg('<rect x="3" y="3" width="18" height="18" rx="1"/><path d="M3 9h18M3 15h18M9 3v18M15 3v18" stroke-dasharray="2 2"/>'), figs: gannBoxFigs },
    { id: 'scFibTime', g: 'fib', fa: 'منطقه‌ی زمانیِ فیبوناچی', en: 'Fib Time Zone', pts: 2, color: C.gray, opts: ['lb'], pn: ['شروع', 'یک واحدِ زمانی'], noMag: true, ic: svg('<path d="M3 3v18M6 3v18M9 3v18M14 3v18M21 3v18"/>'), figs: fibTimeFigs },
    { id: 'scXABCD', g: 'patterns', sec: 'الگوها', fa: 'الگوی XABCD', en: 'XABCD Pattern', pts: 5, color: C.blue, opts: ['f', 'lb'], pn: ['X', 'A', 'B', 'C', 'D'], ic: svg('<path d="M2 17L7 6l4 8 5-10 6 14"/>'), figs: xabcdFigs },
    { id: 'scCypher', g: 'patterns', sec: 'الگوها', fa: 'الگوی سایفر', en: 'Cypher Pattern', pts: 5, color: C.blue, opts: ['f', 'lb'], pn: ['X', 'A', 'B', 'C', 'D'], ic: svg('<path d="M2 18L7 7l4 6 5-10 6 12"/><path d="M2 18l14-15" stroke-dasharray="2 2"/>'), figs: cypherFigs },
    { id: 'scABCD', g: 'patterns', sec: 'الگوها', fa: 'الگوی ABCD', en: 'ABCD Pattern', pts: 4, color: C.green, opts: ['lb'], pn: ['A', 'B', 'C', 'D'], ic: svg('<path d="M3 18L9 6l5 8 7-10"/>'), figs: abcdFigs },
    { id: 'scHS', g: 'patterns', sec: 'الگوها', fa: 'سر و شانه', en: 'Head and Shoulders', pts: 7, color: C.blue, opts: ['f'], pn: ['شروع', 'شانه‌ی چپ', 'خطِ گردن ۱', 'سر', 'خطِ گردن ۲', 'شانه‌ی راست', 'پایان'], ic: svg('<path d="M2 18l4-6 3 4 3-11 3 11 3-4 4 6"/><path d="M4 16h16" stroke-dasharray="2 2"/>'), figs: hsFigs },
    { id: 'scTriPattern', g: 'patterns', sec: 'الگوها', fa: 'الگوی مثلث', en: 'Triangle Pattern', pts: 4, color: C.purple, opts: ['f'], pn: ['A', 'B', 'C', 'D'], ic: svg('<path d="M3 5l5 13 5-9 4 6"/><path d="M3 5l18 8M8 18l13-5" stroke-dasharray="2 2"/>'), figs: triPatternFigs },
    { id: 'scThreeDrives', g: 'patterns', sec: 'الگوها', fa: 'الگوی سه‌درایو', en: 'Three Drives Pattern', pts: 6, color: C.blue, opts: ['lb'], pn: ['شروع', 'درایوِ ۱', 'A', 'درایوِ ۲', 'B', 'درایوِ ۳'], ic: svg('<path d="M2 20l4-7 3 3 4-7 3 3 6-9"/>'), figs: threeDrivesFigs },
    { id: 'scEWImpulse', g: 'patterns', sec: 'امواجِ الیوت', fa: 'موجِ ضربه‌ایِ الیوت', en: 'Elliott Impulse Wave (12345)', pts: 6, color: C.blue, pn: ['شروع', '(1)', '(2)', '(3)', '(4)', '(5)'], ic: svg('<path d="M2 20l4-7 3 3 5-12 3 6 5-7"/>'), figs: waveFigs(['', '(1)', '(2)', '(3)', '(4)', '(5)']) },
    { id: 'scEWCorrection', g: 'patterns', sec: 'امواجِ الیوت', fa: 'موجِ اصلاحیِ الیوت', en: 'Elliott Correction Wave (ABC)', pts: 4, color: C.blue, pn: ['شروع', '(A)', '(B)', '(C)'], ic: svg('<path d="M3 5l6 11 4-6 8 10"/>'), figs: waveFigs(['', '(A)', '(B)', '(C)']) },
    { id: 'scEWTriangle', g: 'patterns', sec: 'امواجِ الیوت', fa: 'موجِ مثلثیِ الیوت', en: 'Elliott Triangle Wave (ABCDE)', pts: 6, color: C.orange, pn: ['شروع', '(A)', '(B)', '(C)', '(D)', '(E)'], ic: svg('<path d="M2 5l4 14 4-10 4 7 4-5 4 3"/>'), figs: waveFigs(['', '(A)', '(B)', '(C)', '(D)', '(E)']) },
    { id: 'scEWCombo', g: 'patterns', sec: 'امواجِ الیوت', fa: 'ترکیبیِ دوگانه‌ی الیوت', en: 'Elliott Double Combo Wave (WXY)', pts: 4, color: C.green, pn: ['شروع', '(W)', '(X)', '(Y)'], ic: svg('<path d="M3 6l6 12 5-7 7 9"/>'), figs: waveFigs(['', '(W)', '(X)', '(Y)']) },
    { id: 'scLong', g: 'measure', sec: 'پیش‌بینی', fa: 'پوزیشنِ خرید', en: 'Long Position', pts: 3, steps: 1, cls: 'up', pn: ['قیمتِ ورود', 'حدِ سود', 'حدِ ضرر'], ic: svg('<path d="M4 13h16"/><rect x="4" y="4" width="16" height="9" rx="1" fill="currentColor" fill-opacity=".18"/><rect x="4" y="13" width="16" height="6" rx="1" stroke-dasharray="2 2"/>'), figs: k => posFigs(k, true), move: posMove, done: o => posDone(o, true), y: posAxisY, x: posAxisX, ownAx: true },
    { id: 'scShort', g: 'measure', sec: 'پیش‌بینی', fa: 'پوزیشنِ فروش', en: 'Short Position', pts: 3, steps: 1, cls: 'down', pn: ['قیمتِ ورود', 'حدِ سود', 'حدِ ضرر'], ic: svg('<path d="M4 11h16"/><rect x="4" y="11" width="16" height="9" rx="1" fill="currentColor" fill-opacity=".18"/><rect x="4" y="5" width="16" height="6" rx="1" stroke-dasharray="2 2"/>'), figs: k => posFigs(k, false), move: posMove, done: o => posDone(o, false), y: posAxisY, x: posAxisX, ownAx: true },
    { id: 'scPriceRange', g: 'measure', sec: 'اندازه‌گیری', fa: 'بازه‌ی قیمت', en: 'Price Range', pts: 2, color: C.blue, pn: ['شروع', 'پایان'], ic: svg('<path d="M5 4h14M5 20h14M12 7v11"/><path d="M9 10l3-3 3 3"/>'), figs: k => rangeFigs(k, 'p') },
    { id: 'scDateRange', g: 'measure', sec: 'اندازه‌گیری', fa: 'بازه‌ی زمان', en: 'Date Range', pts: 2, color: C.blue, pn: ['شروع', 'پایان'], noMag: true, ic: svg('<path d="M4 5v14M20 5v14M7 12h11"/><path d="M15 9l3 3-3 3"/>'), figs: k => rangeFigs(k, 'd') },
    { id: 'scDPRange', g: 'measure', sec: 'اندازه‌گیری', fa: 'بازه‌ی زمان و قیمت', en: 'Date and Price Range', pts: 2, color: C.blue, pn: ['شروع', 'پایان'], ic: svg('<rect x="4" y="5" width="16" height="14" rx="1"/><path d="M12 8v8M8 12h8"/>'), figs: k => rangeFigs(k, 'dp') },
    { id: 'scAVWAP', g: 'measure', sec: 'حجم', fa: 'VWAPِ لنگردار', en: 'Anchored VWAP', pts: 1, color: C.blue, opts: ['bd', 'f', 'lb'], pn: ['لنگر'], ic: svg('<path d="M4 18c3-1 4-8 8-8s5 5 8 2"/><path d="M4 14v8"/>'), figs: avwapFigs },
    { id: 'scFRVP', g: 'measure', sec: 'حجم', fa: 'پروفایلِ حجمِ بازه (FRVP)', en: 'Fixed Range Volume Profile', pts: 2, color: C.blue, opts: ['va', 'lb'], pn: ['شروعِ بازه', 'پایانِ بازه'], noMag: true, ic: svg('<path d="M4 3v18M20 3v18"/><path d="M4 6h6M4 9h10M4 12h14M4 15h8M4 18h5"/>'), figs: frvpFigs },
    { id: 'scMeasure', g: 'ruler', fa: 'خط‌کش (اندازه‌گیریِ موقت)', en: 'Measure', pts: 2, color: C.blue, transient: true, pn: ['شروع', 'پایان'], ic: svg('<path d="M3 17L17 3l4 4L7 21z"/><path d="M7 13l2 2M10 10l2 2M13 7l2 2"/>'), figs: k => rangeFigs(k, 'dp') },
    { id: 'scBrush', g: 'shapes', sec: 'قلم‌ها', fa: 'قلم', en: 'Brush', pts: 1, pad: true, color: C.blue, noHandles: true, ic: svg('<path d="M4 20c2.5 0 4-1.2 4-3.5a2.5 2.5 0 0 0-5 0"/><path d="M8.6 14.6l10-10a1.6 1.6 0 0 1 2.3 2.3l-10 10"/>'), figs: k => brushFigs(k, false) },
    { id: 'scHighlighter', g: 'shapes', sec: 'قلم‌ها', fa: 'ماژیک', en: 'Highlighter', pts: 1, pad: true, color: C.yellow, noHandles: true, ic: svg('<path d="M9 15l-4 4h6l2-2"/><path d="M9 15l8.5-8.5 3 3L12 18z"/>'), figs: k => brushFigs(k, true) },
    { id: 'scArrow', g: 'shapes', sec: 'اشکال', fa: 'فلش', en: 'Arrow', pts: 2, color: C.blue, ic: svg('<path d="M5 19L18 6"/><path d="M10 6h8v8"/>'), figs: arrowFigs },
    { id: 'scRect', g: 'shapes', sec: 'اشکال', fa: 'مستطیل', en: 'Rectangle', key: 'Alt+Shift+R', pts: 2, color: C.purple, opts: ['f', 'm', 'el', 'er'], pn: ['گوشه', 'گوشه‌ی مقابل'], ic: svg('<rect x="4" y="6" width="16" height="12" rx="1"/>'), figs: rectFigs },
    { id: 'scCircle', g: 'shapes', sec: 'اشکال', fa: 'دایره', en: 'Circle', pts: 2, color: C.orange, opts: ['f'], pn: ['مرکز', 'لبه'], noMag: true, ic: svg('<circle cx="12" cy="12" r="8"/>'), figs: circleFigs },
    { id: 'scEllipse', g: 'shapes', sec: 'اشکال', fa: 'بیضی', en: 'Ellipse', pts: 2, color: C.pink, opts: ['f'], pn: ['گوشه', 'گوشه‌ی مقابل'], noMag: true, ic: svg('<ellipse cx="12" cy="12" rx="9" ry="6"/>'), figs: ellipseFigs },
    { id: 'scRotRect', g: 'shapes', sec: 'اشکال', fa: 'مستطیلِ چرخان', en: 'Rotated Rectangle', pts: 3, color: C.purple, opts: ['f'], pn: ['رأسِ اول', 'رأسِ دوم', 'پهنا'], ic: svg('<path d="M4 15L13 4l7 6-9 11z"/>'), figs: rotRectFigs },
    { id: 'scPathLine', g: 'shapes', sec: 'اشکال', fa: 'مسیر', en: 'Path', pts: 8, multi: true, color: C.blue, ic: svg('<path d="M3 19l5-9 5 5 7-10"/><path d="M15 5h5v5"/>'), figs: k => pathFigs(k, false), move2: pathMove },
    { id: 'scPolyline', g: 'shapes', sec: 'اشکال', fa: 'چندضلعی', en: 'Polyline', pts: 8, multi: true, color: C.purple, opts: ['f'], ic: svg('<path d="M4 17l3-12 9-1 5 8-8 8z"/>'), figs: k => pathFigs(k, true), move2: pathMove },
    { id: 'scTriangle', g: 'shapes', sec: 'اشکال', fa: 'مثلث', en: 'Triangle', pts: 3, color: C.green, opts: ['f'], pn: ['رأسِ اول', 'رأسِ دوم', 'رأسِ سوم'], ic: svg('<path d="M12 4l9 16H3z"/>'), figs: triangleFigs },
    { id: 'scText', g: 'notes', fa: 'متن', en: 'Text', pts: 1, color: C.blue, text: true, opts: ['text', 'fs', 'b', 'bg'], pn: ['جای متن'], noMag: true, ic: svg('<path d="M5 6.5V4.5h14v2M12 4.5v15M9 19.5h6"/>'), figs: textFigs },
    { id: 'scCallout', g: 'notes', fa: 'بالونِ متن', en: 'Callout', pts: 2, color: C.blue, text: true, opts: ['text', 'fs', 'b'], pn: ['نقطه‌ی اشاره', 'جای متن'], ic: svg('<path d="M4 4h16v11h-9l-5 5v-5H4z"/>'), figs: calloutFigs },
    { id: 'scPriceLabel', g: 'notes', fa: 'برچسبِ قیمت', en: 'Price Label', pts: 1, color: C.blue, pn: ['قیمت'], ic: svg('<path d="M4 5h16v10h-6l-2 3-2-3H4z"/><path d="M8 10h8"/>'), figs: priceLabelFigs },
    { id: 'scArrowUp', g: 'notes', fa: 'علامتِ فلشِ بالا', en: 'Arrow Mark Up', pts: 1, color: C.green, opts: ['text'], pn: ['نقطه'], ic: svg('<path d="M12 4l6 7h-3.5v9h-5v-9H6z"/>'), figs: k => markFigs(k, true) },
    { id: 'scArrowDown', g: 'notes', fa: 'علامتِ فلشِ پایین', en: 'Arrow Mark Down', pts: 1, color: C.red, opts: ['text'], pn: ['نقطه'], ic: svg('<path d="M12 20l6-7h-3.5V4h-5v9H6z"/>'), figs: k => markFigs(k, false) }
  ];
  for (const t of TOOL_LIST) T[t.id] = t;
  // نسخه‌ی قدیم (v26.37) با همین نام‌ها ذخیره کرده بود — فقط برای بارگذاری
  T.scFib.legacy = T.scRect.legacy = T.scText.legacy = T.scLong.legacy = T.scShort.legacy = true;
  const GROUPS = [
    { id: 'cur', fa: 'نشانگر', en: 'Cursors' }, { id: 'lines', fa: 'خطوط و کانال‌ها', en: 'Trend line tools' }, { id: 'fib', fa: 'فیبوناچی', en: 'Fibonacci tools' },
    { id: 'patterns', fa: 'الگوها و امواج', en: 'Patterns' }, { id: 'measure', fa: 'پیش‌بینی و اندازه‌گیری', en: 'Prediction and measurement tools' },
    { id: 'shapes', fa: 'اشکالِ هندسی', en: 'Geometric shapes' }, { id: 'notes', fa: 'متن و یادداشت', en: 'Annotation tools' }
  ].map(g => ({ ...g, tools: TOOL_LIST.filter(t => t.g === g.id).map(t => t.id) }));
  const OPT = {
    el: ['bool', 'امتداد به چپ (آن‌سوی نقطه‌ی اول)', 'Extend left'], er: ['bool', 'امتداد به راست (آن‌سوی نقطه‌ی دوم)', 'Extend right'],
    st: ['bool', 'نمایشِ آمار: تغییرِ قیمت، درصد، تعدادِ کندل، زاویه', 'Stats: price change, percent, bars, angle'],
    ax: ['boolOn', 'برچسبِ قیمت/زمان روی محور', 'Price/time label on axis'], text: ['text', 'متن', 'Text'], f: ['boolOn', 'پس‌زمینه', 'Background'],
    mid: ['boolOn', 'خطِ میانی', 'Middle line'], m: ['bool', 'خطِ میانی', 'Middle line'], dev: ['dev', 'انحرافِ معیار', 'Deviation'],
    lb: ['boolOn', 'برچسبِ سطوح', 'Labels'], rv: ['bool', 'معکوس (سطحِ ۰ روی نقطه‌ی اول)', 'Reverse (level 0 on point 1)'], lv: ['levels', 'سطوح', 'Levels'],
    fs: ['fs', 'اندازه‌ی قلم', 'Font size'], b: ['bool', 'درشت (Bold)', 'Bold'], bg: ['bool', 'کادر و پس‌زمینه', 'Border and background'],
    tl: ['boolOn', 'خطِ روند', 'Trend line'], lp: ['boolOn', 'قیمت در برچسب‌ها', 'Prices in labels'],
    lpos: ['lpos', 'جای برچسب‌ها (افقی)', 'Labels position'], lvp: ['lvp', 'جای برچسب‌ها (عمودی)', 'Labels vertical position'],
    bd: ['bool', 'باندهای ±۱ انحرافِ معیار', '±1 standard deviation bands'], ang: ['bool', 'زاویه‌ها (قطرهای جعبه)', 'Angles (box diagonals)'], va: ['boolOn', 'ناحیه‌ی ارزش (۷۰٪) و خطوطِ VAH/VAL', 'Value area (70%) and VAH/VAL']
  };
  const ICON = {
    tri: '<svg viewBox="0 0 6 6" aria-hidden="true"><path d="M6 0v6H0z" fill="currentColor"/></svg>',
    magnet: svg('<path d="M6 4v8a6 6 0 0 0 12 0V4h-4v8a2 2 0 0 1-4 0V4z"/><path d="M6 8h4M14 8h4"/>'),
    magnetS: svg('<path d="M6 4v8a6 6 0 0 0 12 0V4h-4v8a2 2 0 0 1-4 0V4z" fill="currentColor" fill-opacity=".35"/><path d="M6 8h4M14 8h4"/>'),
    stay: svg('<path d="M13.5 5.5l4 4L9 18H5v-4z"/><rect x="15" y="15" width="6" height="5" rx="1"/><path d="M16.5 15v-1.3a1.5 1.5 0 0 1 3 0V15"/>'),
    lock: svg('<rect x="5" y="11" width="14" height="9" rx="1.5"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>'),
    unlock: svg('<rect x="5" y="11" width="14" height="9" rx="1.5"/><path d="M8 11V8a4 4 0 0 1 7.6-1.8"/>'),
    eye: svg('<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>'),
    eyeOff: svg('<path d="M3 3l18 18M10.6 5.1A10 10 0 0 1 12 5c6.4 0 10 7 10 7a17 17 0 0 1-3.2 4M6.6 6.6C3.7 8.3 2 12 2 12s3.6 7 10 7a9.6 9.6 0 0 0 5.4-1.6"/>'),
    trash: svg('<path d="M4 7h16M9 7V4h6v3M6.5 7l1 13h9l1-13"/>'),
    undo: svg('<path d="M9 14L4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/>'),
    bell: svg('<path d="M6 16v-5a6 6 0 0 1 12 0v5l1.5 2h-15z"/><path d="M10 20.5a2 2 0 0 0 4 0"/>'),
    cmp: svg('<circle cx="12" cy="12" r="8.5"/><path d="M12 8v8M8 12h8"/>'),
    replay: svg('<path d="M4 12a8 8 0 1 0 2.4-5.7"/><path d="M4 4.5v4h4"/><path d="M10.5 9.2l4.5 2.8-4.5 2.8z" fill="currentColor"/>'),
    play: svg('<path d="M8 5.5l11 6.5-11 6.5z" fill="currentColor"/>'), pause: svg('<path d="M8 5v14M16 5v14" stroke-width="3"/>'),
    stepF: svg('<path d="M6 5.5l9 6.5-9 6.5z" fill="currentColor"/><path d="M18 5v14" stroke-width="2.4"/>'),
    rpSel: svg('<path d="M12 3v18" stroke-dasharray="2.5 2.5"/><path d="M5 12h4M15 12h4"/><path d="M7 9l-3 3 3 3M17 9l3 3-3 3"/>'),
    dice: svg('<rect x="4" y="4" width="16" height="16" rx="3"/><circle cx="9" cy="9" r="1.2" fill="currentColor"/><circle cx="15" cy="15" r="1.2" fill="currentColor"/><circle cx="15" cy="9" r="1.2" fill="currentColor"/><circle cx="9" cy="15" r="1.2" fill="currentColor"/>'),
    redo: svg('<path d="M15 14l5-5-5-5"/><path d="M20 9H9.5a5.5 5.5 0 0 0 0 11H13"/>'),
    tree: svg('<path d="M4 6h3M4 12h3M4 18h3M10 6h10M10 12h10M10 18h10"/>'),
    gear: svg('<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>'),
    clone: svg('<rect x="8" y="8" width="12" height="12" rx="1.5"/><path d="M16 8V5.5A1.5 1.5 0 0 0 14.5 4h-9A1.5 1.5 0 0 0 4 5.5v9A1.5 1.5 0 0 0 5.5 16H8"/>'),
    width: svg('<path d="M4 6h16" stroke-width="1"/><path d="M4 11.5h16" stroke-width="2.2"/><path d="M4 18h16" stroke-width="3.6"/>'),
    style: svg('<path d="M3 7h18"/><path d="M3 12h3M9 12h3M15 12h3" /><path d="M3 17h1M7 17h1M11 17h1M15 17h1M19 17h1"/>'),
    textEdit: svg('<path d="M5 6.5V4.5h14v2M12 4.5v15M9 19.5h6"/>'),
    ind: svg('<path d="M3 17l5-6 4 3 6-8 3 3"/>'),
    chev: svg('<path d="M6 9l6 6 6-6"/>'),
    close: svg('<path d="M6 6l12 12M18 6L6 18"/>'),
    full: svg('<path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/>'),
    wl: svg('<path d="M4 6h10M4 12h10M4 18h7"/><path d="M18 13.5l1.4 2.8 3.1.5-2.2 2.1.5 3.1-2.8-1.5-2.8 1.5.5-3.1-2.2-2.1 3.1-.5z"/>'),
    plus: svg('<path d="M12 5v14M5 12h14"/>'),
    pen: svg('<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/>'),
    grip: svg('<circle cx="9" cy="6" r="1.2" fill="currentColor"/><circle cx="15" cy="6" r="1.2" fill="currentColor"/><circle cx="9" cy="12" r="1.2" fill="currentColor"/><circle cx="15" cy="12" r="1.2" fill="currentColor"/><circle cx="9" cy="18" r="1.2" fill="currentColor"/><circle cx="15" cy="18" r="1.2" fill="currentColor"/>'),
    camera: svg('<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>'),
    rt: svg('<path d="M6 7l5 5-5 5M13 7l5 5-5 5"/>'),
    sun: svg('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>'),
    moon: svg('<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/>'),
    unfull: svg('<path d="M9 4v5H4M20 9h-5V4M15 20v-5h5M4 15h5v5"/>')
  };

  // ── ثبتِ شکل‌ها در موتور ──
  let registered = false;
  function registerOverlays() {
    if (registered) return; registered = true;
    const kc = window.klinecharts;
    registerRSI(kc); registerSpecs(kc); registerCompare(kc);
    for (const [name, fn] of [['scRpMark', a => rpMarkFigs(a)], ['scRpPos', a => rpPosFigs(a)]])
      kc.registerOverlay({ name, totalStep: 2, needDefaultPointFigure: false, needDefaultXAxisFigure: false, needDefaultYAxisFigure: false, createPointFigures: arg => { try { return fn(arg); } catch (_) { return []; } } });
    kc.registerOverlay({ name: 'scAlertLine', totalStep: 2, needDefaultPointFigure: false, needDefaultXAxisFigure: false, needDefaultYAxisFigure: false,
      createPointFigures: arg => { try { const f = alertFigs(alertCtx(arg)); if (S.debug) S.lastFigs.set(arg.overlay.id, f.slice()); return f; } catch (_) { return []; } },
      createYAxisFigures: arg => { try { return alertAxis(alertCtx(arg)); } catch (_) { return []; } } });
    kc.registerFigure({ name: 'scHit', draw: () => {}, checkEventOn: (p, a) => {
      const c = a.coordinates || [], tol = S.tol;
      if (a.area && c.length > 2 && inPoly(p, c)) return true;
      for (let i = 1; i < c.length; i++) if (distSeg(p, c[i - 1], c[i]) <= tol) return true;
      if (a.area && c.length > 2 && distSeg(p, c[c.length - 1], c[0]) <= tol) return true;
      return c.length === 1 && Math.hypot(p.x - c[0].x, p.y - c[0].y) <= tol;
    } });
    kc.registerFigure({ name: 'scEll', draw: (ctx, a, s) => {
      ctx.beginPath(); ctx.ellipse(a.x, a.y, Math.max(0.5, a.rx), Math.max(0.5, a.ry), 0, 0, Math.PI * 2);
      if (s.fill) { ctx.fillStyle = s.fill; ctx.fill(); }
      if (s.border) { ctx.lineWidth = s.w || 1; ctx.strokeStyle = s.border; ctx.setLineDash(s.s ? (s.s === 2 ? [Math.max(1, s.w), s.w * 2 + 1.5] : [s.w * 4 + 2, s.w * 3]) : []); ctx.stroke(); ctx.setLineDash([]); }
    }, checkEventOn: (p, a) => {
      const rx = Math.max(1, a.rx), ry = Math.max(1, a.ry), r = Math.hypot((p.x - a.x) / rx, (p.y - a.y) / ry);
      return a.area ? r <= 1 + S.tol / Math.min(rx, ry) : Math.abs(r - 1) * Math.min(rx, ry) <= S.tol;
    } });
    kc.registerFigure({ name: 'scPath', draw: (ctx, a, s) => {
      const c = a.coordinates || []; if (c.length < 2) return;
      ctx.save(); ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.lineWidth = s.w || 1; ctx.strokeStyle = s.color;
      ctx.beginPath(); ctx.moveTo(c[0].x, c[0].y);
      for (let i = 1; i < c.length - 1; i++) { const m = midPt(c[i], c[i + 1]); ctx.quadraticCurveTo(c[i].x, c[i].y, m.x, m.y); }
      ctx.lineTo(c[c.length - 1].x, c[c.length - 1].y); ctx.stroke(); ctx.restore();
    }, checkEventOn: () => false });
    kc.registerFigure({ name: 'scTxt', draw: (ctx, a) => {
      const b = textBox(a);
      ctx.save();
      if (a.bg || a.border) {
        ctx.beginPath(); const r = Math.min(a.radius ?? 3, b.h / 2);
        if (ctx.roundRect) ctx.roundRect(b.x, b.y, b.w, b.h, r); else ctx.rect(b.x, b.y, b.w, b.h);
        if (a.bg) { ctx.fillStyle = a.bg; ctx.fill(); }
        if (a.border) { ctx.lineWidth = 1; ctx.strokeStyle = a.border; ctx.stroke(); }
      }
      ctx.font = `${a.weight || 500} ${b.size}px ${a.family || MONO}`; ctx.fillStyle = a.color || '#D1D4DC'; ctx.textBaseline = 'middle';
      if (b.iw) bellIcon(ctx, b.x + b.pad + (b.iw - 3) / 2, b.y + b.h / 2, b.size * 1.15, a.color || '#D1D4DC');
      const x0 = b.x + b.iw;   // متن بعد از زنگوله
      a.lines.forEach((l, i) => {
        const rtl = RTL.test(l), y = b.y + (b.pad ? b.pad - (b.lh - b.size) * 0.25 : 0) + b.lh * i + b.lh / 2;
        ctx.direction = rtl ? 'rtl' : 'ltr';
        if (a.align === 'center') { ctx.textAlign = 'center'; ctx.fillText(l, x0 + (b.w - b.iw) / 2, y); }
        else if (rtl || a.align === 'right') { ctx.textAlign = 'right'; ctx.fillText(l, b.x + b.w - b.pad, y); }
        else { ctx.textAlign = 'left'; ctx.fillText(l, x0 + b.pad, y); }
      });
      ctx.restore();
    }, checkEventOn: (p, a) => { const b = textBox(a); return p.x >= b.x - 2 && p.x <= b.x + b.w + 2 && p.y >= b.y - 2 && p.y <= b.y + b.h + 2; } });
    const ctxOf = arg => {
      const o = arg.overlay, m = o.extendData || {}, def = T[o.name];
      return { o, m, def, c: arg.coordinates || [], W: arg.bounding.width, H: arg.bounding.height, bs: arg.barSpace?.bar || S.chart?.getBarSpace?.() || 6,
        xAxis: arg.xAxis, yAxis: arg.yAxis, col: m.c || def.color || C.blue, w: clamp(+m.w || 1, 1, 4), s: +m.s || 0, x: m.x || {},
        v: (o.points || []).map(p => p.value), t: (o.points || []).map(tsOfPoint) };
    };
    // دسته‌ها مثلِ TradingView: حلقه‌ی نازکِ توخالی روی نقطه‌ها، فقط وقتی شکل انتخاب‌شده، زیرِ موس یا در حالِ رسم است
    const handleFigs = k => {
      const id = k.o.id, drawing = id === S.drawingId || !!k.o.isDrawing?.();
      if (readOnly() || !(drawing || id === S.selected || id === S.hoverId)) return [];
      // نقطه‌ای که الان با نشانگر جابه‌جا می‌شود (فقط اگر واقعاً حرکتی بوده؛ با انگشت تا ضربه‌ی بعد چنین نقطه‌ای نیست)
      const step = k.o.currentStep || 0, moving = drawing && k.o.points?.length >= step ? step - 1 : -1;
      const r = S.touch ? 6 : 4.5, out = [];
      k.c.forEach((c, i) => {
        if (!c || !isNum(c.x) || !isNum(c.y)) return;
        const cur = i === moving;   // زیرِ نشانگر: فقط حلقه‌ی ریز، تا کندل و قیمت دیده شود
        out.push({ type: 'scEll', ignoreEvent: true, attrs: { x: c.x, y: c.y, rx: cur ? 2.5 : r, ry: cur ? 2.5 : r, area: false, handle: true }, styles: { fill: null, border: POS_SET.has(k.o.name) ? POS_C[i] || k.col : k.col, w: cur ? 1 : 1.5, s: 0 } });
      });
      return out;
    };
    const run = (fn, arg) => {
      const k = ctxOf(arg);
      try {
        const f = fn(k) || [];
        if (fn === k.def.figs) { if (S.debug) S.lastFigs.set(k.o.id, f.slice()); if (!k.def.noHandles) { const h = handleFigs(k); if (S.debug) S.lastHandles.set(k.o.id, h); f.push(...h); } }
        return f;
      }
      catch (e) { if (S.figErr.length < 50) S.figErr.push(k.o.name + ': ' + (e?.message || e)); return []; }
    };
    for (const def of TOOL_LIST) {
      if (def.special) continue;
      const hook = arg => { if (!S.quiet && !def.noMag) magnetize(arg.performPoint); if (def.move) def.move(arg); };
      kc.registerOverlay({
        name: def.id, totalStep: (def.steps || def.pts) + 1, needDefaultPointFigure: !def.noHandles, needDefaultXAxisFigure: !def.pad && !def.ownAx && def.pts <= 3, needDefaultYAxisFigure: !def.pad && !def.ownAx,
        createPointFigures: arg => run(def.figs, arg),
        createYAxisFigures: def.y ? arg => run(def.y, arg) : null,
        createXAxisFigures: def.x ? arg => run(def.x, arg) : null,
        performEventMoveForDrawing: hook, performEventPressedMove: def.move2 ? function (arg) { hook(arg); def.move2.call(this, arg); } : hook
      });
    }
  }

  // ── آهنربا: ضعیف = فقط نزدیکِ OHLC، قوی = همیشه نزدیک‌ترین OHLC؛ Ctrl موقتاً برعکسش می‌کند ──
  const magMode = () => S.ctrl ? (S.mag ? 0 : (S.magLast || 1)) : S.mag;
  function magnetize(pt) {
    const m = magMode(); if (!m || !pt || !isNum(pt.value) || !isNum(pt.dataIndex) || !S.chart) return;
    const k = S.chart.getDataList()[pt.dataIndex]; if (!k) return;
    const yOf = v => S.chart.convertToPixel({ dataIndex: pt.dataIndex, value: v }, { paneId: 'candle_pane' })?.y;
    const y = yOf(pt.value); if (!isNum(y)) return;
    let best = null, bd = Infinity;
    for (const v of [k.open, k.high, k.low, k.close]) { const d = Math.abs(yOf(v) - y); if (d < bd) { bd = d; best = v; } }
    if (m === 2 || bd <= S.magTol) pt.value = best;
  }
  // v26.93: آهنربا خط‌چینِ افقی و برچسبِ قیمت را هم به همان سقف/کف/باز/بسته می‌چسباند (مثلِ TradingView)، نه فقط نقطه‌ی شکل را.
  // همان قاعده‌ی magnetize: ضعیف = فقط نزدیکِ قیمتِ کندل (S.magTol پیکسل)، قوی = همیشه نزدیک‌ترین.
  function magSnapY(ch, i, y) {
    const m = magMode(); if (!m || !ch || !isNum(i) || !isNum(y)) return null;
    const k = ch.getDataList()[i]; if (!k) return null;
    let best = null, bd = Infinity;
    for (const v of [k.open, k.high, k.low, k.close]) {
      const py = ch.convertToPixel({ dataIndex: i, value: v }, { paneId: 'candle_pane' })?.y;
      if (!isNum(py)) continue;
      const d = Math.abs(py - y); if (d < bd) { bd = d; best = py; }
    }
    return best != null && (m === 2 || bd <= S.magTol) ? best : null;
  }
  // جای خالیِ آینده (راستِ آخرین کندل) کندلی ندارد ⇒ نمی‌چسبد. executeAction رویدادِ تازه نمی‌سازد، پس حلقه نمی‌شود.
  function magCross(ch, d) {
    if (!d || d.paneId !== 'candle_pane' || !isNum(d.x) || !isNum(d.y) || !isNum(d.dataIndex) || d.realDataIndex !== d.dataIndex) return;
    const y = magSnapY(ch, d.dataIndex, d.y);
    if (y == null || Math.abs(y - d.y) < 0.5) return;
    ch.executeAction('onCrosshairChange', { x: d.x, y, paneId: 'candle_pane' });
  }
  // v26.93: نشانگرِ موس مثلِ TradingView — روی شکل = دست، روی نقطه‌ی شکل = جابه‌جایی، هنگامِ کشیدن = چنگ، جای خالی = «+».
  // کتابخانه فقط هنگامِ عوض شدنِ شکل خبر می‌دهد (نه بدنه ⇄ نقطه)، پس وضعیتِ هاورِ خودش را بعد از هر حرکت می‌خوانیم.
  function curPick(ch) {
    if (!ch || S.touch || readOnly()) return 'crosshair';
    let os, ts; try { os = ch._chartStore?.getOverlayStore?.(); ts = ch._chartStore?.getTooltipStore?.(); } catch (_) { return null; }
    if (!os?.getHoverInstanceInfo) return null;
    if (ts?.getActiveIcon?.()) return null;   // آیکونِ راهنمای اندیکاتور: خودِ کتابخانه دست می‌گذارد
    if (S.drawingId || (S.tool && S.tool !== 'cursor' && S.tool !== 'eraser')) return 'crosshair';
    const mine = info => info?.instance && S.recs.has(info.instance.id) ? S.recs.get(info.instance.id) : null;
    const pr = os.getPressedInstanceInfo?.(), pm = mine(pr);
    if (pm && S.tool !== 'eraser' && !lockOf(pm)) return 'grabbing';
    const hv = os.getHoverInstanceInfo(), hm = mine(hv);
    if (!hm) return 'crosshair';
    if (S.tool === 'eraser') return 'pointer';
    return String(hv.figureKey || '').includes('point_') && !lockOf(hm) ? 'move' : 'pointer';
  }
  function curApply() {
    const ch = S.chart, c = curPick(ch); if (!c) return;
    const el = ch.getDom('candle_pane', 'main');
    if (el && el.style.cursor !== c) el.style.cursor = c;
  }
  function curHook(root) {
    if (!root || root._scCur) return;
    root._scCur = 1;
    const later = () => setTimeout(curApply, 0);
    root.addEventListener('mousemove', curApply);
    root.addEventListener('mousedown', later);
    root.addEventListener('mouseup', later);
    root.addEventListener('mouseleave', later);
  }

  // ── شمارشِ معکوسِ بسته شدنِ کندل (v26.49، مثلِ TradingView) ──
  const cdOn = () => !!S.chart && S.cs?.cd !== false && S.cs?.last !== false;
  // زمانِ باقی‌مانده تا بسته شدنِ کندلی که در `open` باز شده؛ اگر کندلِ تازه هنوز نرسیده، تا بسته شدنِ کندلِ بعدی
  function cdText(open, tf = tfMs(), now = Date.now()) {
    if (!isNum(open) || !(tf > 0)) return '';
    let end = open + tf;
    if (tf >= 28 * 864e5) { const d = new Date(open), nx = mo => Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + mo, 1); let k = 1; end = nx(k); while (end <= now && k < 600) end = nx(++k); }
    if (end <= now) end += Math.ceil((now - end + 1) / tf) * tf;
    let s = Math.max(0, Math.floor((end - now) / 1000));
    const d = Math.floor(s / 86400); s -= d * 86400;
    const h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), sec = s % 60, p = n => String(n).padStart(2, '0');
    if (tf >= 2 * 864e5 && d > 0) return `${d}d ${h}h`;
    const hh = h + d * 24;
    return hh > 0 ? `${p(hh)}:${p(m)}:${p(sec)}` : `${p(m)}:${p(sec)}`;
  }
  function cdLabel() {
    if (!cdOn()) return '';
    const L = S.chart.getDataList?.() || [], k = L[L.length - 1];
    if (k && hasHours() && tfMs() < 28 * 864e5 && Date.now() >= k.timestamp + tfMs()) return '';   // بازارِ بسته: کندلِ زنده‌ای نیست
    if (rpOn()) return '';   // بازپخش: کندلِ «زنده» نیست
    return k ? cdText(k.timestamp) : '';
  }
  // نمونه‌ی پهن‌ترین متن برای این تایم‌فریم (تا پهنای محور با گذرِ زمان نپرد)
  const cdSample = () => { const tf = tfMs(); return tf >= 2 * 864e5 ? '6d 23h' : tf > 36e5 ? '00:00:00' : '00:00'; };
  // یک جعبه با دو خط مثلِ TradingView: قیمتِ آخر و زیرش زمانِ باقی‌مانده، همان رنگ
  // v26.58: هر نمودار شمارشگرِ تایم‌فریمِ خودش را دارد (نمودارهای کناریِ چیدمان هم)
  function cdLabelFor(ch) {
    if (!ch || ch === S.chart) return cdLabel();
    const cell = (S.cells || []).find(c => c.chart === ch); if (!cell || !cdOn()) return '';
    const L = ch.getDataList?.() || [], k = L[L.length - 1], ms = tfOf(cell.tf).ms; if (!k) return '';
    if (hasHours(cell.s) && ms < 28 * 864e5 && Date.now() >= k.timestamp + ms) return '';
    return cdText(k.timestamp, ms);
  }
  function cdBox(ctx, cap, cd, main = true) {
    const a = cap.attrs || {}, st = cap.styles || {};
    const size = st.size || 11, fam = st.family || MONO, wt = st.weight || 600;
    const pl = st.paddingLeft ?? 4, pr = st.paddingRight ?? 4, pt = st.paddingTop ?? 4, pb = st.paddingBottom ?? 4;
    ctx.save(); ctx.font = `${wt} ${size}px ${fam}`;
    const t1 = String(a.text ?? ''), W = Math.max(ctx.measureText(t1).width, ctx.measureText(cd).width) + pl + pr;
    const top = a.y - size / 2 - pt, H = 2 * size + pt + pb + 3, x0 = a.align === 'right' ? a.x - W : a.x;
    ctx.fillStyle = st.backgroundColor || C.blue; ctx.beginPath();
    if (ctx.roundRect) ctx.roundRect(x0, top, W, H, st.borderRadius ?? 2); else ctx.rect(x0, top, W, H);
    ctx.fill();
    ctx.fillStyle = st.color || '#FFFFFF'; ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
    ctx.fillText(t1, x0 + pl, a.y);
    ctx.fillText(cd, x0 + pl, a.y + size + 3);
    ctx.restore();
    if (main) { S.cdShown = cd; S.cdBox = { x: x0, y: top, w: W, h: H }; }
  }
  function cdTick() {
    paintClock();
    if (!S.chart || !cdOn() || document.hidden || !$('screen-chart')?.classList.contains('active')) return;
    try { S.chart.getDrawPaneById?.('candle_pane')?.getYAxisWidget?.()?.update?.(0); } catch (_) {}   // فقط بومِ اصلیِ محورِ قیمت
  }

  // ── وصله‌ها روی خودِ موتور (یک بار) ──
  let patched = false;
  function patchEngine(chart) {
    // v26.49: برچسبِ قیمتِ آخر + شمارشِ معکوس در یک جعبه. متن و رنگِ قیمت را از خودِ کتابخانه می‌گیریم
    // (همان قالب‌بندی، درصد/لگاریتم، رنگِ صعودی/نزولی) و فقط جعبه را دو خطی می‌کشیم.
    try {
      const cp = chart.getDrawPaneById?.('candle_pane'), view = cp?.getYAxisWidget?.()?._candleLastPriceLabelView, proto = view && Object.getPrototypeOf(view);
      if (proto && typeof proto.drawImp === 'function' && !proto.__scCd) {
        const draw = proto.drawImp; proto.__scCd = true;
        proto.drawImp = function (ctx) {
          let cd = '', main = true;
          try { const pane = this.getWidget().getPane(), ch = pane.getChart?.(); main = !ch || ch === S.chart; if (pane.getId() === 'candle_pane') cd = cdLabelFor(ch); } catch (_) {}
          if (!cd) { if (main) S.cdShown = ''; return draw.call(this, ctx); }
          const own = Object.prototype.hasOwnProperty.call(this, 'createFigure'), cf = this.createFigure;
          let cap = null;
          this.createFigure = (o, e) => { if (!cap && o && o.name === 'text') { cap = o; return null; } return cf.call(this, o, e); };
          try { draw.call(this, ctx); } finally { if (own) this.createFigure = cf; else delete this.createFigure; }
          if (cap) { try { cdBox(ctx, cap, cd, main); } catch (_) { cf.call(this, cap)?.draw?.(ctx); } }
        };
      }
      // محورِ قیمت دست‌کم به پهنای شمارشگر (مثلاً نمادهای ارزان که عددِ محور کوتاه است)
      const ax = cp?.getAxisComponent?.();
      if (ax && typeof ax.getAutoSize === 'function' && !ax.__scCd) {
        const size = ax.getAutoSize.bind(ax); ax.__scCd = true;
        ax.getAutoSize = () => {
          const v = size();
          if (!cdOn() || typeof v !== 'number') return v;
          const st = chart.getStyles?.()?.candle?.priceMark?.last?.text || {}, c = document.createElement('canvas').getContext('2d');
          c.font = `${st.weight || 600} ${st.size || 11}px ${st.family || MONO}`;
          return Math.max(v, Math.ceil(c.measureText(cdSample()).width + (st.paddingLeft ?? 4) + (st.paddingRight ?? 4) + 2));
        };
      }
    } catch (_) {}
    // v26.40: رسم و کشیدنِ شکل همیشه روی پنلِ اصلی. کتابخانه شکل را به پنلی می‌برد که اولین ضربه آن‌جا بود
    // (حجم/RSI ⇒ «قیمتِ» نقطه عددِ حجم می‌شد) و ضربه‌ی بعدی در پنلِ دیگر را نادیده می‌گرفت ⇒ شکلِ نیمه‌کاره.
    // حالا وسطِ رسم/کشیدن، اشاره روی پنلِ اندیکاتور = همان قیمت آن‌سوی لبه‌ی پایینِ نمودارِ اصلی.
    const ce = chart._chartEvent;
    if (ce && typeof ce._findWidgetByEvent === 'function' && !ce.__scPane) {
      const find = ce._findWidgetByEvent.bind(ce); ce.__scPane = true;
      ce._findWidgetByEvent = e => {
        const r = find(e);
        try {
          if (r?.pane && r.pane.getId() !== 'candle_pane' && r.widget && r.widget === r.pane.getMainWidget()) {
            const os = chart.getChartStore().getOverlayStore();
            if (os.getProgressInstanceInfo() || os.getPressedInstanceInfo()?.instance) {
              const cp = chart.getDrawPaneById('candle_pane'); if (cp) return { pane: cp, widget: cp.getMainWidget() };
            }
          }
        } catch (_) {}
        return r;
      };
    }
    // v26.41: نمودار از وسط بالا/پایین هم می‌رود (مثلِ TradingView): کشیدنِ عمودی روی نمودارِ اصلی مقیاسِ خودکارِ قیمت را
    // خاموش می‌کند تا کتابخانه همان کشیدن را جابه‌جاییِ عمودی کند؛ دکمه‌ی «A» گوشه‌ی محورِ قیمت آن را برمی‌گرداند.
    if (ce && typeof ce.pressedMouseMoveEvent === 'function' && !ce.__scPan) {
      const pm = ce.pressedMouseMoveEvent.bind(ce); ce.__scPan = true;
      ce.pressedMouseMoveEvent = e => {
        try {
          const w = ce._mouseDownWidget, st = ce._startScrollCoordinate, os = chart.getChartStore().getOverlayStore();
          if (w && st && w.getName() === 'main' && w.getPane().getId() === 'candle_pane' && !os.getPressedInstanceInfo()?.instance && !os.getProgressInstanceInfo() && !T[S.tool]?.pad) {
            const ax = w.getPane().getAxisComponent(), b = w.getBounding(), dy = e.y - b.top - st.y, dx = e.x - b.left - st.x;
            if (ax.getAutoCalcTickFlag() && Math.abs(dy) > 10 && Math.abs(dy) > Math.abs(dx) * 0.5) { ax.setAutoCalcTickFlag(false); setTimeout(paintAuto, 0); }
          }
        } catch (_) {}
        return pm(e);
      };
    }
    // v26.44: چرخِ موس روی محورها (مثلِ TradingView) — روی محورِ قیمت = زومِ عمودیِ همان پنل (و «A» خاموش)،
    // روی محورِ زمان = زومِ زمان دورِ همان نقطه. کتابخانه چرخ را فقط روی خودِ نمودار می‌شناخت.
    if (ce && typeof ce.mouseWheelVertEvent === 'function' && !ce.__scWheel) {
      const mw = ce.mouseWheelVertEvent.bind(ce); ce.__scWheel = true;
      ce.mouseWheelVertEvent = (e, scale) => {
        try {
          const f = ce._findWidgetByEvent(e), w = f.widget, pane = f.pane, name = w?.getName?.();
          if (name === 'yAxis' && pane) {
            const ax = pane.getAxisComponent(), r = ax.getRange();
            if (r && isNum(r.range) && ax.getScrollZoomEnabled()) {
              const range = r.range * (1 - clamp(scale, -1, 1) * 0.12), d = (range - r.range) / 2, from = r.from - d, to = r.to + d;
              const rf = ax.convertToRealValue(from), rt = ax.convertToRealValue(to);
              ax.setRange({ from, to, range, realFrom: rf, realTo: rt, realRange: rt - rf });
              chart.adjustPaneViewport(false, true, true, true);
              if (pane.getId() === 'candle_pane') setTimeout(paintAuto, 0);
              return true;
            }
          }
          if (name === 'xAxis' && w) { const b = w.getBounding(); chart.getChartStore().getTimeScaleStore().zoom(scale, { x: e.x - b.left, y: 0 }); return true; }
        } catch (_) {}
        return mw(e, scale);
      };
    }
    // لمس: کتابخانه کشیدنِ انگشت را فقط افقی می‌کند؛ همان جابه‌جاییِ عمودیِ موس این‌جا برای انگشت هم ساخته شده
    if (ce && typeof ce.touchMoveEvent === 'function' && typeof ce.touchStartEvent === 'function' && !ce.__scTouchPan) {
      const tsE = ce.touchStartEvent.bind(ce), tmE = ce.touchMoveEvent.bind(ce); ce.__scTouchPan = true;
      ce.touchStartEvent = e => {
        ce.__scRange = null; ce.__scY = null; ce.__scAx = null; ce.__scPinched = false;
        try {   // v26.49: انگشت روی محورِ قیمت/زمان ⇒ مقیاس (کتابخانه این را فقط برای موس داشت)
          const f = ce._findWidgetByEvent(e), w = f.widget, pane = f.pane, n = w?.getName?.();
          if (n === 'yAxis' && pane) { const ax = pane.getAxisComponent(), r = ax?.getRange?.(); if (r && isNum(r.range) && ax.getScrollZoomEnabled()) ce.__scAx = { n, pane, r: { ...r }, y: e.y }; }
          else if (n === 'xAxis') ce.__scAx = { n, x: e.x, bs: chart.getBarSpace() };
        } catch (_) {}
        return tsE(e);
      };
      const teE = typeof ce.touchEndEvent === 'function' ? ce.touchEndEvent.bind(ce) : null;
      if (teE) ce.touchEndEvent = e => { ce.__scAx = null; return teE(e); };
      ce.touchMoveEvent = e => {
        const A = ce.__scAx;
        if (A) {
          try {
            if (A.n === 'yAxis') {   // پایین کشیدن = فشرده (بازه‌ی بزرگ‌تر)، بالا = کشیده؛ وسطِ بازه سرِ جایش
              const ax = A.pane.getAxisComponent(), range = A.r.range * Math.exp((e.y - A.y) / 200), d = (range - A.r.range) / 2, from = A.r.from - d, to = A.r.to + d;
              const rf = ax.convertToRealValue(from), rt = ax.convertToRealValue(to);
              ax.setRange({ from, to, range, realFrom: rf, realTo: rt, realRange: rt - rf });
              chart.adjustPaneViewport(false, true, true, true);
              if (A.pane.getId() === 'candle_pane') setTimeout(paintAuto, 0);
            } else { chart.setBarSpace(clamp(A.bs * Math.exp((e.x - A.x) / 150), 1, 50)); saveZoomSoon(); }
            return true;
          } catch (_) {}
        }
        try {
          const st = ce._startScrollCoordinate, os = chart.getChartStore().getOverlayStore(), f = ce._findWidgetByEvent(e), w = f.widget, pane = f.pane;
          if (st && ce._touchCoordinate == null && w && pane && w.getName() === 'main' && pane.getId() === 'candle_pane' && !os.getPressedInstanceInfo()?.instance && !os.getProgressInstanceInfo() && !T[S.tool]?.pad) {
            const ax = pane.getAxisComponent(), b = w.getBounding(), x = e.x - b.left, y = e.y - b.top;
            let go = !ax.getAutoCalcTickFlag();
            if (!go && Math.abs(y - st.y) > 10 && Math.abs(y - st.y) >= Math.abs(x - st.x) * 0.5) { ax.setAutoCalcTickFlag(false); go = true; setTimeout(paintAuto, 0); }
            if (go) {
              if (!ce.__scRange) { ce.__scRange = { ...ax.getRange() }; ce.__scY = y; }
              const { from, range } = ce.__scRange, dist = ax.isReverse() ? ce.__scY - y : y - ce.__scY, nf = from + range * dist / b.height, nt = nf + range;
              const rf = ax.convertToRealValue(nf), rt = ax.convertToRealValue(nt);
              ax.setRange({ from: nf, to: nt, range, realFrom: rf, realTo: rt, realRange: rt - rf });
              chart.getChartStore().getTimeScaleStore().scroll(x - st.x);   // بازرسمِ همه + حرکتِ افقیِ هم‌زمان (مثلِ موس)
              return true;
            }
          }
        } catch (_) {}
        return tmE(e);
      };
    }
    if (ce && typeof ce.pinchEvent === 'function' && !ce.__scPinch) {
      const pe = ce.pinchEvent.bind(ce); ce.__scPinch = true;
      ce.pinchEvent = (pt, scale) => {
        ce.__scPinched = true;
        const P = S.pinch;
        if (P?.vert && isNum(scale) && scale > 0) {
          try {
            if (!P.pane) {
              const f = ce._findWidgetByEvent(pt), pane = f.pane, w = f.widget;
              if (!pane || w?.getName?.() !== 'main') { P.vert = false; return pe(pt, scale); }
              const ax = pane.getAxisComponent(), b = w.getBounding(), r = ax.getRange();
              if (!r || !isNum(r.range) || !ax.getScrollZoomEnabled()) { P.vert = false; return pe(pt, scale); }
              const t = clamp((pt.y - b.top) / b.height, 0, 1);   // سهمِ نقطه‌ی وسطِ دو انگشت از بالای پنل
              P.pane = pane; P.r = { ...r }; P.t = ax.isReverse() ? 1 - t : t;
            }
            const ax = P.pane.getAxisComponent(), r = P.r, range = r.range / scale, anchor = r.to - r.range * P.t;   // همان قیمتِ زیرِ انگشت‌ها می‌ماند
            const to = anchor + range * P.t, from = to - range, rf = ax.convertToRealValue(from), rt = ax.convertToRealValue(to);
            ax.setRange({ from, to, range, realFrom: rf, realTo: rt, realRange: rt - rf });
            chart.adjustPaneViewport(false, true, true, true);
            if (P.pane.getId() === 'candle_pane') setTimeout(paintAuto, 0);
            return true;
          } catch (_) {}
        }
        return pe(pt, scale);
      };
    }
    // v26.63: کتابخانه بلند شدنِ انگشت‌ها بعد از زومِ دوانگشتی را «ضربه» می‌شمارد (در حالتِ زوم، ضربه هیچ‌وقت لغو نمی‌شود) ⇒ وسطِ رسم
    // یک نقطه‌ی ناخواسته ثبت می‌شد و بیرون از رسم شکلی انتخاب/رها می‌شد. ضربه‌ای که پایانِ همان لمسِ دوانگشتی است، نادیده.
    if (ce && typeof ce.tapEvent === 'function' && !ce.__scTap) {
      const tp = ce.tapEvent.bind(ce); ce.__scTap = true;
      ce.tapEvent = e => { if (ce.__scPinched) { ce.__scPinched = false; return true; } return tp(e); };
      if (typeof ce.pinchStartEvent === 'function') { const ps = ce.pinchStartEvent.bind(ce); ce.pinchStartEvent = (...a) => { ce.__scPinched = true; return ps(...a); }; }
    }
    if (patched) return;
    const ts = chart.getChartStore?.()?.getTimeScaleStore?.();
    const OvProto = Object.getPrototypeOf(window.klinecharts.getOverlayClass('scTrend')?.prototype || {});
    if (!ts || !OvProto || typeof OvProto.forceComplete !== 'function') return;
    patched = true;
    // زمان ⇄ جایگاه، بیرون از محدوده‌ی کندل‌ها هم (با طولِ تایم‌فریم)
    const proto = Object.getPrototypeOf(ts), t2i = proto.timestampToDataIndex, i2t = proto.dataIndexToTimestamp;
    proto.timestampToDataIndex = function (t) {
      const list = this._chartStore?.getDataList?.() || [], n = list.length, step = tfMs();
      if (n && isNum(t)) {
        if (t > list[n - 1].timestamp) return n - 1 + Math.round((t - list[n - 1].timestamp) / step);
        if (t < list[0].timestamp) return Math.round((t - list[0].timestamp) / step);
      }
      return t2i.call(this, t);
    };
    proto.dataIndexToTimestamp = function (i) {
      const list = this._chartStore?.getDataList?.() || [], n = list.length, step = tfMs();
      if (n && isNum(i)) {
        if (i > n - 1) return list[n - 1].timestamp + (i - (n - 1)) * step;
        if (i < 0) return list[0].timestamp + i * step;
      }
      return i2t.call(this, i);
    };
    // دو ضربه‌ی سریع وسطِ رسم: کتابخانه شکل را ناقص «تمام» می‌کرد؛ این‌جا همان ضربه نقطه‌ی بعدی را می‌گذارد
    const fc = OvProto.forceComplete, ns = OvProto.nextStep;
    OvProto.forceComplete = function () {
      if (!T[this.name] || !this.isDrawing()) return fc.call(this);
      const lp = S.lastPtr, prev = this.points[this.currentStep - 2];
      if (!lp || !S.chart) return;
      const pt = S.chart.convertFromPixel([{ x: lp.x, y: lp.y }], { paneId: 'candle_pane' })?.[0];
      if (!pt || !isNum(pt.value)) return;
      const pp = prev ? S.chart.convertToPixel({ timestamp: tsOfPoint(prev), value: prev.value }, { paneId: 'candle_pane' }) : null;
      if (pp && isNum(pp.x) && Math.hypot(pp.x - lp.x, pp.y - lp.y) < 6) return;     // دوبار-کلیکِ واقعی روی همان نقطه
      this.eventMoveForDrawing(pt); this.nextStep();
    };
    OvProto.nextStep = function () { ns.call(this); if (T[this.name] && this.id === S.drawingId) setTimeout(() => { if (this.isDrawing() && this.id === S.drawingId) hint(this.name, this.currentStep); }, 0); };
  }

  // ── ظاهر: تمِ تیره (رنگ‌های خودِ اپ) و روشن (همان رنگ‌های TradingView) ──
  const THEME = {
    dark: { bg: '#08181b', txt: '#869793', ax: '#d4e1de', line: '#23464d', grid: 'rgba(255,255,255,.035)', up: UP, down: DOWN, tip: '#afbbb8', cross: 'rgba(75,200,173,.45)', crossBg: '#345860', crossTxt: '#E7EBEA', icon: '#869793', iconOn: '#E7EBEA', iconBg: 'rgba(255,255,255,.12)' },
    light: { bg: '#FFFFFF', txt: '#131722', ax: '#131722', line: '#E0E3EB', grid: '#F0F3FA', up: '#089981', down: '#F23645', tip: '#131722', cross: '#9598A1', crossBg: '#131722', crossTxt: '#FFFFFF', icon: '#787B86', iconOn: '#131722', iconBg: 'rgba(19,23,34,.08)' }
  };
  const TH = () => THEME[S.theme] || THEME.dark;
  const ICON_FONT = "'Segoe UI Symbol','Apple Symbols','Noto Sans Symbols 2','Noto Sans Symbols',sans-serif";
  function stylesFor() {
    const t = TH(), rule = S.phone ? 'follow_cross' : 'always';
    // ⚙ و ✕ کنارِ نامِ هر اندیکاتور (مثلِ TradingView): تنظیمات و حذف
    const ic = (id, icon, ml) => ({ id, position: 'middle', marginLeft: ml, marginTop: 0, marginRight: 0, marginBottom: 0, paddingLeft: 3, paddingTop: 1, paddingRight: 3, paddingBottom: 1,
      size: 12, color: t.icon, activeColor: t.iconOn, backgroundColor: 'rgba(0,0,0,0)', activeBackgroundColor: t.iconBg, fontFamily: ICON_FONT, icon });
    const tick = { color: t.ax || t.txt, size: 13, family: MONO, weight: 600 };   // v26.65: اعدادِ محور واضح‌تر؛ v26.85: درشت‌تر و پررنگ‌تر، صفرِ توخالی (tools/fonts/hollow_zero.py)
    const cs = S.cs || {}, up = /^#[0-9A-Fa-f]{6}$/.test(cs.up || '') ? cs.up : t.up, down = /^#[0-9A-Fa-f]{6}$/.test(cs.down || '') ? cs.down : t.down;
    const ctype = { hollow: 'candle_up_stroke', bars: 'ohlc', line: 'area', area: 'area' }[S.ct] || 'candle_solid';
    const fill = S.ct === 'line' ? ['rgba(41,98,255,0)', 'rgba(41,98,255,0)'] : ['rgba(41,98,255,0.01)', 'rgba(41,98,255,0.24)'];
    const crossText = { backgroundColor: t.crossBg, borderColor: t.crossBg, family: MONO, size: 13, weight: 600, color: t.crossTxt };
    return {
      grid: { show: cs.grid !== false, horizontal: { color: t.grid }, vertical: { color: t.grid } },
      candle: {
        type: ctype,
        bar: { upColor: up, downColor: down, noChangeColor: t.txt, upBorderColor: up, downBorderColor: down, noChangeBorderColor: t.txt, upWickColor: up, downWickColor: down, noChangeWickColor: t.txt },
        area: { lineSize: 2, lineColor: '#2962FF', smooth: false, value: 'close', backgroundColor: [{ offset: 0, color: fill[0] }, { offset: 1, color: fill[1] }], point: { show: false } },
        priceMark: { show: true, high: { show: cs.hl !== false, color: t.ax || t.txt, textFamily: MONO, textSize: 11.5 }, low: { show: cs.hl !== false, color: t.ax || t.txt, textFamily: MONO, textSize: 11.5 },
          last: { show: cs.last !== false, upColor: up, downColor: down, text: { family: MONO, size: 13, weight: 700 } } },
        tooltip: { showRule: cs.legend === false ? 'none' : rule, showType: 'standard', text: { color: t.tip, size: 11, family: MONO, marginLeft: 6, marginRight: 6 } }
      },
      indicator: { tooltip: { showRule: cs.legend === false ? 'none' : rule, text: { color: t.tip, size: 11, family: MONO }, icons: readOnly() ? [] : [ic('set', '⚙', 8), ic('del', '✕', 2)] } },
      xAxis: { axisLine: { color: t.line }, tickLine: { color: t.line }, tickText: tick },
      yAxis: { type: S.ys === 'log' ? 'log' : S.ys === 'pct' ? 'percentage' : 'normal', axisLine: { color: t.line }, tickLine: { color: t.line }, tickText: tick },
      separator: { color: t.line },
      crosshair: { horizontal: { line: { color: t.cross }, text: crossText }, vertical: { line: { color: t.cross }, text: crossText } },
      overlay: { text: { family: MONO, size: 11 }, rect: { color: 'rgba(41,98,255,.12)' } }
    };
  }
  // v26.45 (مالک: «موقعِ کشیدن، دایره‌ی رنگیِ زیرِ نشانگر نمی‌گذارد درست ببینیم»): کتابخانه هر دسته را دو دایره‌ی پُر می‌کشید
  // (در حالِ رسم یک لکه‌ی رنگیِ ۱۹ پیکسلی روی کندل). حالا دایره‌ی کتابخانه نامرئی است و فقط برای گرفتن/کشیدن می‌ماند؛
  // حلقه‌ی نازک و توخالی را خودمان می‌کشیم (handleFigs) و نقطه‌ی زیرِ نشانگر هنگامِ رسم فقط یک حلقه‌ی ریز است.
  const NONE = 'rgba(0,0,0,0)';
  const ovStyles = col => ({
    point: { color: NONE, borderColor: NONE, borderSize: 2, radius: S.touch ? 8 : 5, activeColor: NONE, activeBorderColor: NONE, activeBorderSize: 2, activeRadius: S.touch ? 8 : 5 },
    text: { color: ink(col), backgroundColor: col, borderColor: col, family: MONO, size: 11 },
    rect: { color: hexA(col, 0.12) }
  });

  // ── داده ──
  const toK = c => ({ timestamp: c.t, open: c.o, high: c.h, low: c.l, close: c.c, volume: c.v });
  // هیکن‌آشی (مثلِ TradingView): از کلِ تاریخچه‌ی بارشده ساخته می‌شود؛ داده‌ی خام (S.data) دست نمی‌خورد
  function toHA(list) {
    const out = []; let po = null, pc = null;
    for (const k of list) {
      const c = (k.open + k.high + k.low + k.close) / 4, o = po == null ? (k.open + k.close) / 2 : (po + pc) / 2;
      out.push({ ...k, open: o, close: c, high: Math.max(k.high, o, c), low: Math.min(k.low, o, c) }); po = o; pc = c;
    }
    return out;
  }
  const viewData = list => S.ct === 'ha' ? toHA(list) : list;
  const fetchCandles = (o = {}) => fetchSeries(S.src, S.coin, S.tf, o);
  async function fetchSeries(src, coin, tf, { before = 0, limit = BARS } = {}) {
    const q = `src=${src}&coin=${encodeURIComponent(coin)}&tf=${tf}&limit=${limit}` + (before ? `&before=${before}` : '');
    const r = await apiFetch('/api/chart/candles?' + q, {}, { retries: 1 });
    if (!r) return { ok: false, err: 'offline' };
    const d = await r.json().catch(() => ({}));
    if (!r.ok) return { ok: false, err: d.error || 'http_' + r.status, status: r.status };
    return { ok: true, list: (d.candles || []).map(toK), more: !!d.more, prec: isNum(d.prec) ? d.prec : null, via: typeof d.via === 'string' ? d.via : null, todayOnly: !!d.todayOnly, irSince: isNum(d.irSince) ? d.irSince : null };
  }
  async function loadSeries() {
    const gen = ++S.gen;
    stopPoll(); msg(tr('در حالِ بارگذاری…', 'Loading…'), 'load');
    const res = await fetchCandles(rpOn() && S.rpPendT ? { before: S.rpPendT + tfMs() * 150 } : {});
    if (gen !== S.gen) return;
    if (!res.ok) {
      S.data = []; cancelDrawing(); clearOverlays(); S.chart.clearData();
      msg(res.status === 404 ? tr(`${S.coin} در ${srcName()} پیدا نشد؛ منبعِ دیگری را امتحان کن.`, `${S.coin} was not found on ${srcName()}. Try another source.`)
        : res.err === 'offline' ? tr('اینترنت در دسترس نیست. با اتصال دوباره، نمودار بارگذاری می‌شود.', 'No internet connection. The chart will load when you are back online.')
        : tr(`${srcName()} الان پاسخ نمی‌دهد؛ منبعِ دیگری را امتحان کن.`, `${srcName()} is not responding. Try another source.`), 'err');
      paintHead(); return;
    }
    S.data = res.list; S.more = res.more;
    if (S.store) { const rk = recentKey(); S.store[rk] = [S.coin, ...(S.store[rk] || []).filter(x => x !== S.coin)].slice(0, 10); }
    const last = S.data[S.data.length - 1];
    if (isG() && !S.symMeta?.[S.src]) { const src = S.src; symbolsOf(src).then(() => { if (S.src === src) { paintHead(); paintWL(); } }); }
    S.via = res.via; S.todayOnly = res.todayOnly; S.irSince = res.irSince;   // v26.61/64: بازارِ ایران — منبعِ واقعی، «فقط امروز» یا «از کِی ثبت شده»
    S.prec = isNum(res.prec) ? res.prec : null;   // بازارهای جهانی: رقمِ اعشارِ خودِ بازار (EURUSD پنج رقم، ین سه رقم)
    S.chart.setPriceVolumePrecision(isNum(S.prec) ? S.prec : precisionOf(last?.close), 2);
    for (const [n, pane] of Object.entries(S.panes)) if (['MACD', 'ATR'].includes(baseOf(n))) { const p = specPrec(baseOf(n)); try { S.chart.overrideIndicator({ name: n, precision: p }, pane); } catch (_) {} }
    { const a = candleAxis(); if (a && !a.getAutoCalcTickFlag()) a.setAutoCalcTickFlag(true); }   // نماد/تایم‌فریمِ تازه = مقیاسِ خودکار
    S.chart.applyNewData(viewData(S.data), S.more);
    setTimeout(() => { paintAuto(); updRT(); }, 0);
    const bs = S.store?.prefs?.bs; if (isNum(bs) && bs >= 1 && bs <= 50) S.chart.setBarSpace(bs);   // زومِ خودِ دانشجو
    msg('');
    restoreDrawings(); paintAlerts();
    if (rpOn() && S.rpPendT) {   // بازپخش + تایم‌فریمِ تازه: همان لحظه (آخرین کندلِ کامل تا آن زمان)
      const R = S.rp, t = S.rpPendT; S.rpPendT = null;
      R.all = S.data.slice(); R.end = false;
      let i = -1; for (let j = 0; j < R.all.length; j++) if (R.all[j].timestamp + tfMs() <= t + 1) i = j;
      if (i < 0) for (let j = 0; j < R.all.length; j++) if (R.all[j].timestamp <= t) i = j;
      R.idx = Math.max(1, i); R.t = R.all[R.idx].timestamp;
      S.data = R.all.slice(0, R.idx + 1); S.chart.applyNewData(viewData(S.data), S.more);
      rpPaintPos(); paintRP();
    }
    paintHead();
    if (!rpOn()) startPoll();
    if (S.cmp.length) cmpRefresh();
  }
  function onLoadData({ type, data, callback }) {
    if (type !== 'forward' || !data) { callback([], false); return; }
    const gen = S.gen;
    fetchCandles({ before: data.timestamp }).then(res => {
      if (gen !== S.gen) { callback([], false); return; }
      if (!res.ok) { callback([], true); return; }
      S.data = res.list.concat(S.data); if (S.rp?.all) { S.rp.all = res.list.concat(S.rp.all); S.rp.idx += res.list.length; } callback(S.ct === 'ha' ? toHA(S.data).slice(0, res.list.length) : res.list, res.more && res.list.length > 0);
      if (S.cmp.length) setTimeout(cmpOlder, 0);
    });
  }
  function startPoll() {
    stopPoll();
    S.poll = setInterval(async () => {
      if (S.pollBusy || document.hidden || !$('screen-chart')?.classList.contains('active') || !S.data.length) return;
      S.pollBusy = true; const gen = S.gen;
      try {
        const res = await fetchCandles({ limit: 3 });
        if (gen !== S.gen || !res.ok) return;
        const lastT = S.data[S.data.length - 1].timestamp;
        for (const k of res.list) {
          if (k.timestamp < lastT) continue;
          if (k.timestamp === S.data[S.data.length - 1].timestamp) S.data[S.data.length - 1] = k; else S.data.push(k);
          S.chart.updateData(S.ct === 'ha' ? toHA(S.data.slice(-300)).pop() : k);
        }
        paintHead(); updRT(); cmpPoll();
      } finally { S.pollBusy = false; }
    }, tfOf(S.tf).poll);
  }
  function stopPoll() { if (S.poll) clearInterval(S.poll); S.poll = null; }

  // ── ذخیره ──
  const emptyPrefs = () => ({ ind: ['VOL'], mag: 1, magLast: 1, gl: {} });
  function emptyStore() { return { v: 2, last: { src: S.src, coin: S.coin, tf: S.tf }, prefs: emptyPrefs(), layouts: {} }; }
  // v26.37 ⇒ v26.38: نام‌های قدیمی، رنگِ طلاییِ پیش‌فرضِ آن نسخه، فیبوی تا لبه‌ی راست و متنِ کادردار حفظ می‌شود
  const GOLD_DEFAULT = new Set(['segment', 'rayLine', 'straightLine', 'horizontalStraightLine', 'horizontalRayLine', 'verticalStraightLine', 'parallelStraightLine', 'priceChannelLine', 'priceLine', 'scRect', 'scText']);
  function migrateRec(r) {
    const n = LEGACY[r.n] || r.n, out = { ...r, n };
    if (GOLD_DEFAULT.has(r.n) && !r.c) out.c = GOLD;
    if (r.n === 'scFib') out.x = { er: true, ...(r.x || {}) };
    if (r.n === 'scText') out.x = { bg: true, fs: 13, b: true, ...(r.x || {}) };
    return out;
  }
  function migrate(store) {
    if (!store || (+store.v || 1) >= 2) return store;
    for (const lay of Object.values(store.layouts || {})) if (Array.isArray(lay?.d)) lay.d = lay.d.map(migrateRec);
    const p = store.prefs || {};
    store.prefs = { ...emptyPrefs(), ...p, mag: p.mag ?? (p.magnet === false ? 0 : 1) }; delete store.prefs.magnet;
    store.v = 2;
    return store;
  }
  async function loadStore() {
    S.store = migrate(L.g(cacheKey()) || null);
    const r = await apiFetch('/api/kv/' + storeKey(), {}, { retries: 1 });
    if (r && r.ok) {
      const d = await r.json().catch(() => ({}));
      S.rev = d.revision || null;
      if (d.value && typeof d.value === 'object') { const sv = migrate(d.value); S.store = S.store ? merge(S.store, sv) : sv; }
      S.loadedStore = true;
    }
    if (!S.store) S.store = emptyStore();
    S.store.v = 2; S.store.layouts = S.store.layouts || {}; S.store.prefs = { ...emptyPrefs(), ...(S.store.prefs || {}) };
  }
  function merge(local, server) {
    const out = { ...server, layouts: { ...(server.layouts || {}) } };
    for (const [coin, lay] of Object.entries(local.layouts || {}))
      if (!out.layouts[coin] || (+lay.u || 0) > (+out.layouts[coin].u || 0)) out.layouts[coin] = lay;
    out.last = local.last || server.last; out.prefs = local.prefs || server.prefs; out.v = 2;
    return out;
  }
  function scheduleSave() {
    if (readOnly()) return;
    L.s(cacheKey(), S.store);
    clearTimeout(S.saveTimer); S.saveTimer = setTimeout(save, 1200);
    status('saving');
  }
  async function save() {
    if (readOnly()) return;
    if (S.saving) { S.saveAgain = true; return; }
    S.saving = true;
    try {
      for (let i = 0; i < 3; i++) {
        const r = await apiFetch('/api/kv/' + storeKey(), { method: 'PUT', headers: S.rev ? { 'If-Match': S.rev } : {}, body: JSON.stringify({ value: S.store }) }, { retries: 1 });
        if (!r) { status('local'); return; }
        const d = await r.json().catch(() => ({}));
        if (r.ok) { S.rev = d.revision || null; L.s(cacheKey(), S.store); status('saved'); return; }
        if (r.status === 409 && d.value) { S.store = merge(S.store, migrate(d.value)); S.rev = d.revision || null; continue; }
        if (r.status === 413 || r.status === 422) { status('full'); return; }
        status('local'); return;
      }
    } finally {
      S.saving = false;
      if (S.saveAgain) { S.saveAgain = false; save(); }
    }
  }
  function status(k) {
    S.saveState = k;
    const el = $('ch-save'); if (!el) return;
    if (readOnly()) { el.textContent = tr('فقط‌خواندنی (نمای ناظر)', 'Read-only (mentor view)'); el.className = 'ch-save'; return; }
    const m = { saving: [tr('در حالِ ذخیره…', 'Saving…'), ''], saved: [tr('✓ ذخیره شد', '✓ Saved'), 'ok'],
      local: [tr('روی همین دستگاه ذخیره شد؛ با اتصال همگام می‌شود', 'Saved on this device; will sync when online'), 'warn'],
      full: [tr('حجمِ تحلیل‌ها از سقف گذشت؛ چند شکلِ قدیمی را پاک کن', 'Drawing storage is full; remove some old drawings'), 'warn'] }[k] || ['', ''];
    el.textContent = m[0]; el.className = 'ch-save ' + m[1];
  }

  // ── شکل‌ها ──
  function tsOfPoint(pt) {
    if (isNum(pt?.timestamp)) return pt.timestamp;
    const list = S.chart?.getDataList?.() || S.data;
    if (isNum(pt?.dataIndex) && list.length) {
      const n = list.length - 1, step = tfMs();
      if (pt.dataIndex > n) return list[n].timestamp + (pt.dataIndex - n) * step;
      if (pt.dataIndex < 0) return list[0].timestamp + pt.dataIndex * step;
      return list[pt.dataIndex]?.timestamp ?? null;
    }
    return null;
  }
  const metaOf = r => ({ n: r.n, c: r.c || null, w: clamp(+r.w || 1, 1, 4), s: [0, 1, 2].includes(+r.s) ? +r.s : 0, k: !!r.k, h: !!r.h, x: r.x && typeof r.x === 'object' ? JSON.parse(JSON.stringify(r.x)) : {} });
  function callbacks() {
    return {
      onDrawEnd: e => { onDrawn(e.overlay); return false; },
      onMouseEnter: e => { S.hoverId = e.overlay.id; return false; },
      onMouseLeave: e => { if (S.hoverId === e.overlay.id) S.hoverId = null; return false; },
      onPressedMoveEnd: () => { commit(); return false; },
      onSelected: e => { if (S.tool !== 'eraser') { S.selected = e.overlay.id; paintSel(); } return false; },
      onDeselected: e => { if (S.selected === e.overlay.id) { S.selected = null; paintSel(); } return false; },
      onClick: e => { if (S.tool === 'eraser' && !readOnly()) { const id = e.overlay.id; setTimeout(() => removeId(id), 0); } return false; },
      onDoubleClick: e => { if (!readOnly() && S.recs.has(e.overlay.id) && e.overlay.id !== S.drawingId) openSettings(e.overlay.id); return false; },
      onRightClick: e => {   // true = کتابخانه شکل را پاک نکند
        if (S.drawingId) { S.ctxAt = Date.now(); if (!pathFinish()) startTool('cursor'); return true; }   // وسطِ رسم (روی هر شکلی) = لغو، مثلِ TradingView (نه منوی شکلِ نیمه‌کاره)
        if (S.recs.has(e.overlay.id)) openCtx(e.overlay.id, e); return true; },
      onRemoved: e => { const id = e.overlay.id; if (S.recs.has(id) && id !== S.drawingId) { S.recs.delete(id); commit(); } return false; }
    };
  }
  const lockOf = m => readOnly() || S.lockAll || !!m.k;
  // x.vis = تایم‌فریم‌هایی که شکل روی‌شان دیده می‌شود (بیتِ i = TFS[i])؛ نبودنش = همه
  // v26.50: ۱۲ تایم‌فریم. نقابِ تازه نشانِ VIS2 دارد؛ نقابِ قدیمی (۸ بیت) ⇒ روی تایم‌فریم‌های تازه دیده می‌شود
  const VIS2 = 0x1000;
  const visMask = m => !isNum(m.x?.vis) ? ALL_TF : m.x.vis & VIS2 ? m.x.vis & ALL_TF : (m.x.vis & 0xFF) | (ALL_TF & ~0xFF);
  const visOn = m => !isNum(m.x?.vis) || !!(visMask(m) & (1 << Math.max(0, TFS.findIndex(t => t.id === S.tf))));
  // آخرین ظاهرِ هر ابزار = پیش‌فرضِ شکلِ بعدی (مثلِ TradingView). متنِ هر شکل و مسیرِ قلم مالِ خودِ همان شکل‌اند.
  const TD_X = new Set(['el', 'er', 'st', 'ax', 'f', 'mid', 'm', 'dev', 'lb', 'rv', 'lv', 'fs', 'b', 'bg', 'fo', 'tl', 'lp', 'lpos', 'lvp', 'oc', 'lvl', 'ang']);
  function styleFor(n) {
    const td = S.store?.prefs?.td?.[n]; if (!td || typeof td !== 'object') return {};
    const out = {};
    if (/^#[0-9A-Fa-f]{6}$/.test(td.c || '')) out.c = td.c;
    if ([2, 3, 4].includes(td.w)) out.w = td.w;
    if ([1, 2].includes(td.s)) out.s = td.s;
    if (td.x && typeof td.x === 'object') { const x = {}; for (const [k, v] of Object.entries(td.x)) if (TD_X.has(k)) x[k] = Array.isArray(v) ? v.slice() : v; if (Object.keys(x).length) out.x = x; }
    return out;
  }
  // ابزارِ سطح‌دارِ تازه (فیبوی اصلاحی/گسترشی/کانال) با همان سطوحِ پیش‌فرضِ TradingView: ۱۱ سطح تا ۴٫۲۳۶ (پیش‌تر فقط تا ۱٫۶۱۸)؛
  // شکل‌های ذخیره‌شده‌ی قبلی دست نمی‌خورند. اگر دانشجو سطوحِ خودش را ساخته باشد (td)، همان می‌آید.
  function newStyle(id) {
    const st = styleFor(id);
    if (T[id]?.opts?.includes('lv') && !st.x?.lvl && !st.x?.lv) st.x = { ...(st.x || {}), lvl: LV_TV.map(([l, c], i) => [l, i < LV.length ? 1 : 0, c]) };
    return st;
  }
  function rememberStyle(id) {
    const m = S.recs.get(id); if (!m || readOnly() || !S.store) return;
    const def = T[m.n]; if (!def || def.transient) return;
    const x = {}; for (const [k, v] of Object.entries(m.x || {})) if (TD_X.has(k)) x[k] = Array.isArray(v) ? v.slice() : v;
    const td = { ...(m.c ? { c: m.c } : {}), ...(m.w > 1 ? { w: m.w } : {}), ...(m.s ? { s: m.s } : {}), ...(Object.keys(x).length ? { x } : {}) };
    const all = { ...(S.store.prefs.td || {}) };
    if (Object.keys(td).length) all[m.n] = td; else delete all[m.n];
    S.store.prefs.td = all;
  }
  function makeOverlay(rec, drawing) {
    const def = T[rec.n]; if (!def || def.special) return null;
    const m = metaOf(rec);
    const o = { id: rec.id, name: rec.n, mode: 'normal', visible: !S.hidden && !m.h && visOn(m), lock: lockOf(m), extendData: { ...m }, styles: ovStyles(m.c || def.color || C.blue), ...callbacks() };
    if (!drawing) o.points = rec.p.map(([t, v]) => ({ timestamp: t, value: v }));
    S.quiet = !drawing; let id = null;
    try { id = S.chart.createOverlay(o); } finally { S.quiet = false; }
    if (id) S.recs.set(id, m);
    return id;
  }
  function refresh(id) {
    const m = S.recs.get(id); if (!m) return;
    S.quiet = true;
    try { S.chart.overrideOverlay({ id, extendData: { ...m }, styles: ovStyles(m.c || T[m.n].color || C.blue), lock: lockOf(m), visible: !S.hidden && !m.h && visOn(m) }); }
    finally { S.quiet = false; }
  }
  function setPoints(id, points) { S.quiet = true; try { S.chart.overrideOverlay({ id, points }); } finally { S.quiet = false; } }
  function serialize() {
    const d = [];
    for (const [id, m] of S.recs) {
      if (id === S.drawingId) continue;
      const def = T[m.n]; if (!def || def.transient) continue;
      const o = S.chart.getOverlayById(id);
      if (!o) { S.recs.delete(id); continue; }
      const p = (o.points || []).map(pt => [tsOfPoint(pt), pt.value]).filter(([t, v]) => isNum(t) && isNum(v)).map(([t, v]) => [Math.round(t), +(+v).toPrecision(10)]);
      if (p.length < def.pts) continue;   // مسیرِ کوتاه هم همیشه ۸ نقطه دارد (تکرارِ آخری)
      const rec = { id, n: m.n, p: p.slice(0, def.pts) };
      if (m.c) rec.c = m.c;
      if (m.w > 1) rec.w = m.w;
      if (m.s) rec.s = m.s;
      if (m.k) rec.k = true;
      if (m.h) rec.h = true;
      if (m.x && Object.keys(m.x).length) rec.x = m.x;
      d.push(rec);
    }
    return d;
  }
  function commit({ history = true } = {}) {
    if (readOnly() || !S.store) return;
    const prev = S.store.layouts[S.coin]?.d || [];
    const d = serialize();
    if (JSON.stringify(prev) === JSON.stringify(d)) { paintTools(); return; }
    if (history) { S.hist.push(prev); if (S.hist.length > 60) S.hist.shift(); S.redo = []; }
    S.store.layouts[S.coin] = { d, u: Date.now() };
    paintTools(); paintTree(); scheduleSave();
  }
  function clearOverlays() {
    const ids = [...S.recs.keys()]; S.recs.clear();
    for (const id of ids) S.chart.removeOverlay(id);
    if (S.drawingId) { const id = S.drawingId; S.drawingId = null; S.chart.removeOverlay(id); }
    S.measureId = null; S.selected = null; paintSel();
  }
  function restoreDrawings() {
    clearOverlays();
    for (const raw of S.store?.layouts?.[S.coin]?.d || []) {
      const rec = LEGACY[raw?.n] ? migrateRec(raw) : raw;
      if (T[rec?.n] && Array.isArray(rec.p) && rec.p.length >= T[rec.n].pts) makeOverlay(rec, false);
    }
    paintTools(); paintTree();
  }
  function cancelDrawing() {
    if (S.drawingId) { const id = S.drawingId; S.drawingId = null; S.recs.delete(id); S.chart.removeOverlay(id); }
    pad(false); hint(null);
  }
  function dropMeasure() { if (S.measureId) { const id = S.measureId; S.measureId = null; S.recs.delete(id); S.chart.removeOverlay(id); } }
  function startTool(id) {
    if (readOnly()) return;
    closeFly(); closePop(); closeCtx(); dropMeasure();
    cancelDrawing();
    const def = T[id]; if (!def) return;
    if (def.special) { S.tool = id; paintTools(); if (id === 'eraser') { deselect(); hint('eraser'); } return; }
    if (!def.transient && S.recs.size >= MAX_DRAWINGS) { showToast(tr(`حداکثر ${fa(MAX_DRAWINGS)} شکل برای هر نماد؛ چند تا را پاک کن`, `Up to ${MAX_DRAWINGS} drawings per symbol. Remove a few first`)); S.tool = 'cursor'; paintTools(); return; }
    if (S.hidden) toggleHidden();
    S.tool = id; if (def.g && def.g !== 'ruler') S.store.prefs.gl = { ...(S.store.prefs.gl || {}), [def.g]: id };
    deselect(); paintTools();
    if (def.pad) { pad(true); hint(id, 1); return; }
    S.drawingId = makeOverlay({ id: newId(), n: id, p: [], ...newStyle(id) }, true);
    hint(id, 1);
  }
  function onDrawn(o) {
    const def = T[o.name]; if (!def) return;
    if (S.drawingId === o.id) S.drawingId = null;
    hint(null);
    setTimeout(() => refresh(o.id), 0);   // دسته‌ها همان لحظه از «در حالِ رسم» به حالتِ عادی برگردند
    if (def.done) def.done(o);
    if (def.transient) { S.measureId = o.id; S.tool = 'cursor'; paintTools(); return; }
    if (def.text) setTimeout(() => editText(o.id, true), 0);
    commit();
    if (S.stay && !def.text) setTimeout(() => { if (S.tool === def.id && !S.drawingId) startTool(def.id); }, 0);
    else {
      S.tool = 'cursor'; paintTools();
      // مثلِ TradingView: شکلِ تازه انتخاب‌شده می‌ماند تا نوارش (رنگ/ضخامت/…) همان‌جا دمِ دست باشد.
      // (کتابخانه «انتخاب» را در کلیکِ اولِ رسم می‌فرستد؛ آن موقع هنوز در حالِ رسم بود و نوار پنهان ماند)
      setTimeout(() => { if (S.recs.has(o.id) && !S.drawingId && S.tool === 'cursor') selectId(o.id); }, 0);
    }
  }
  function posDone(o, long) {
    const e = o.points[0]; if (!e || !isNum(e.value)) return;
    const ex = S.chart.convertToPixel({ timestamp: tsOfPoint(e), value: e.value }, { paneId: 'candle_pane' })?.x;
    const d = posDefaults(e.value, long, ex), t = tsOfPoint(e) + d.bars * tfMs();
    setPoints(o.id, [{ timestamp: tsOfPoint(e), value: e.value }, { timestamp: t, value: d.tp }, { timestamp: t, value: d.sl }]);
  }
  function removeId(id, silent) {
    if (!S.recs.has(id)) return;
    S.recs.delete(id); S.chart.removeOverlay(id);
    if (S.selected === id) { S.selected = null; paintSel(); }
    if (!silent) commit();
  }
  function selectId(id) {
    const ov = id ? S.chart.getOverlayById(id) : null, store = S.chart.getChartStore?.()?.getOverlayStore?.();
    try { store?.setClickInstanceInfo({ paneId: 'candle_pane', instance: ov || null, figureType: ov ? 2 : 0, figureKey: '', figureIndex: ov ? 0 : -1, attrsIndex: ov ? 0 : -1 }); } catch (_) {}
    S.selected = ov ? id : null; paintSel();
  }
  const deselect = () => { if (S.selected) selectId(null); };
  function cloneSel(id = S.selected) {
    const m = S.recs.get(id), o = id && S.chart.getOverlayById(id); if (!m || !o || readOnly()) return;
    if (S.recs.size >= MAX_DRAWINGS) { showToast(tr(`حداکثر ${fa(MAX_DRAWINGS)} شکل برای هر نماد`, `Up to ${MAX_DRAWINGS} drawings per symbol`)); return; }
    const shift = 3 * tfMs();
    const rec = { id: newId(), n: m.n, p: o.points.map(pt => [tsOfPoint(pt) + shift, pt.value]), c: m.c, w: m.w, s: m.s, x: JSON.parse(JSON.stringify(m.x || {})) };
    const nid = makeOverlay(rec, false); commit(); closeCtx(); if (nid) selectId(nid);
  }
  function setMeta(id, patch) {
    const m = S.recs.get(id); if (!m || readOnly()) return;
    Object.assign(m, patch); refresh(id); commit(); paintSel();
  }
  function toggleLock(id = S.selected) { const m = S.recs.get(id); if (m) setMeta(id, { k: !m.k }); closeCtx(); }
  function toggleHideOne(id = S.selected) { const m = S.recs.get(id); if (!m) return; setMeta(id, { h: !m.h }); if (m.h && S.selected === id) deselect(); closeCtx(); }
  async function clearAll() {
    closePop();
    if (!S.recs.size) return;
    // انگلیسی: هر خط داخلِ جداسازِ چپ‌به‌راست (U+2066…U+2069) تا علامت‌ها در پنجره‌ی راست‌چینِ اپ جابه‌جا نشوند
    const q = EN() ? `\u2066Remove all ${S.recs.size} drawings on ${S.coin}?\u2069\n\n\u2066You can bring them back with Undo (Ctrl+Z).\u2069`
      : `همه‌ی ${fa(S.recs.size)} شکلِ ${S.coin} پاک شود؟\n\nبا «برگرداندن» (Ctrl+Z) می‌شود پس گرفت.`;
    if (!await uiConfirm(q, EN() ? { ok: 'Remove', cancel: 'Cancel' } : undefined)) return;
    cancelDrawing(); clearOverlays(); commit();
  }
  function undo() {
    if (!S.hist.length || readOnly()) return;
    cancelDrawing(); dropMeasure();
    S.redo.push(S.store.layouts[S.coin]?.d || []);
    S.store.layouts[S.coin] = { d: S.hist.pop(), u: Date.now() };
    restoreDrawings(); scheduleSave();
  }
  function redo() {
    if (!S.redo.length || readOnly()) return;
    cancelDrawing(); dropMeasure();
    S.hist.push(S.store.layouts[S.coin]?.d || []);
    S.store.layouts[S.coin] = { d: S.redo.pop(), u: Date.now() };
    restoreDrawings(); scheduleSave();
  }
  function toggleHidden() {
    S.hidden = !S.hidden;
    if (S.store) { S.store.prefs.hid = S.hidden; scheduleSave(); }
    if (S.hidden) { cancelDrawing(); deselect(); }
    for (const id of S.recs.keys()) refresh(id);
    paintTools();
  }
  function toggleLockAll() {
    S.lockAll = !S.lockAll; S.store.prefs.lock = S.lockAll;
    for (const id of S.recs.keys()) refresh(id);
    paintTools(); scheduleSave();
    showToast(S.lockAll ? tr('همه‌ی شکل‌ها قفل شدند، جابه‌جا نمی‌شوند', 'All drawings locked; they can no longer be moved') : tr('قفلِ شکل‌ها باز شد', 'All drawings unlocked'));
  }
  function toggleStay() {
    S.stay = !S.stay; S.store.prefs.stay = S.stay; paintTools(); scheduleSave();
    showToast(S.stay ? tr('ماندن در حالتِ رسم: ابزار بعد از هر شکل فعال می‌ماند', 'Stay in drawing mode: the tool stays active after each drawing')
      : tr('بعد از هر شکل، به نشانگر برمی‌گردد', 'Back to the cursor after each drawing'));
  }
  function setMagnet(mode) {
    mode = [0, 1, 2].includes(mode) ? mode : (S.mag ? 0 : (S.magLast || 1));
    S.mag = mode; if (mode) S.magLast = mode;
    S.store.prefs.mag = S.mag; S.store.prefs.magLast = S.magLast;
    closePop(); paintTools(); scheduleSave();
    showToast((EN() ? ['Magnet off', 'Weak magnet: snaps when you are near a candle\'s open, high, low or close', 'Strong magnet: always snaps to the nearest candle price']
      : ['آهنربا خاموش', 'آهنربای ضعیف: نزدیکِ سقف/کف/باز/بسته‌ی کندل که باشی، می‌چسبد', 'آهنربای قوی: همیشه به نزدیک‌ترین قیمتِ کندل می‌چسبد'])[S.mag]);
  }

  // ── قلم و ماژیک: کشیدنِ آزاد روی لایه‌ی رویِ نمودار ──
  function pad(on) {
    const el = $('ch-pad'); if (!el) return;
    el.hidden = !on;
    if (on) { const cv = el.querySelector('canvas'), r = el.getBoundingClientRect(), dpr = window.devicePixelRatio || 1; cv.width = r.width * dpr; cv.height = r.height * dpr; cv.getContext('2d').setTransform(dpr, 0, 0, dpr, 0, 0); }
  }
  function padEvents(el) {
    const cv = el.querySelector('canvas'), g = () => cv.getContext('2d');
    const pos = e => { const r = el.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
    el.addEventListener('contextmenu', e => e.preventDefault());
    el.addEventListener('pointerdown', e => {
      if (!T[S.tool]?.pad) return;
      if (e.button !== 0) { e.preventDefault(); if (e.button === 2 && !S.stroke) { S.ctxAt = Date.now(); startTool('cursor'); } return; }   // راست‌کلیک = لغو؛ دکمه‌ی وسط خط نکشد
      e.preventDefault(); el.setPointerCapture?.(e.pointerId);
      S.stroke = [pos(e)];
      const def = T[S.tool], col = styleFor(S.tool).c || S.store.prefs?.pc?.[S.tool] || def.color, ctx = g();
      ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.strokeStyle = def.id === 'scHighlighter' ? hexA(col, 0.38) : col; ctx.lineWidth = def.id === 'scHighlighter' ? 14 : 1.5;
    });
    el.addEventListener('pointermove', e => {
      if (!S.stroke) return; const p = pos(e), q = S.stroke[S.stroke.length - 1];
      if (Math.hypot(p.x - q.x, p.y - q.y) < 1.5) return;
      S.stroke.push(p); const ctx = g(); ctx.beginPath(); ctx.moveTo(q.x, q.y); ctx.lineTo(p.x, p.y); ctx.stroke();
    });
    const end = () => { if (!S.stroke) return; const pts = S.stroke; S.stroke = null; const r = el.getBoundingClientRect(); g().clearRect(0, 0, r.width, r.height); finishStroke(pts); };
    el.addEventListener('pointerup', end); el.addEventListener('pointercancel', end);
  }
  function finishStroke(pts) {
    const id = S.tool, def = T[id]; if (!def?.pad || pts.length < 2) return;
    let eps = 0.8, path = rdp(pts, eps); while (path.length > MAX_PATH) { eps *= 1.6; path = rdp(pts, eps); }
    const first = S.chart.convertFromPixel([{ x: path[0].x, y: path[0].y }], { paneId: 'candle_pane' })?.[0];
    if (!first || !isNum(first.value) || !isNum(first.dataIndex)) return;
    const anchor = S.chart.convertToPixel({ dataIndex: first.dataIndex, value: first.value }, { paneId: 'candle_pane' });
    const bs = S.chart.getBarSpace() || 6, tf = tfMs();
    const d = path.map(p => { const v = S.chart.convertFromPixel([{ x: p.x, y: p.y }], { paneId: 'candle_pane' })?.[0]?.value; return [Math.round((p.x - anchor.x) / bs * tf), isNum(v) ? +(v - first.value).toPrecision(8) : 0]; });
    const t0 = tsOfPoint(first), st = styleFor(id), col = st.c || S.store.prefs?.pc?.[id] || null;
    const nid = makeOverlay({ id: newId(), n: id, p: [[t0, first.value]], c: col, x: { ...(st.x || {}), d } }, false);
    commit();
    if (!S.stay) { pad(false); S.tool = 'cursor'; hint(null); paintTools(); if (nid) selectId(nid); }
  }

  // ── رابط ──
  const srcLabel = s => s ? (s.g ? tr(s.fa, s.name) : s.name) : '';
  const srcName = (src = S.src) => srcLabel(SOURCES.find(s => s.id === src)) || src;
  const gMeta = (c, src = S.src) => S.symMeta?.[isG(src) ? src : 'yahoo']?.[c] || null;   // [دسته، نامِ انگلیسی، نامِ فارسی]
  // نامِ دسته؛ در بازارِ ایران «ارز» به‌جای «فارکس»
  const catName = k => { if (S.src === 'ir' && k === 'fx') return tr('ارز', 'Currency'); const g = GCATS.find(x => x[0] === k); return g ? tr(g[1], g[2]) : ''; };
  const recentKey = () => ({ x: 'rx', r: 'rr' })[kindOf()] || 'recent';
  const gName = c => { const m = gMeta(c); return m ? tr(m[2], m[1]) : ''; };
  const irDate = t => { try { return new Intl.DateTimeFormat(EN() ? 'en-GB' : 'fa-IR-u-ca-persian', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Tehran' }).format(new Date(t)); } catch (_) { return ''; } };
  const quoteOf = () => S.src === 'ir' ? tr(' تومان', ' IRT') : isG() ? '' : S.src === 'bybit' || S.src === 'mexc' || S.src === 'bingx' ? '/USDT' : '/USD';
  // نشانِ نماد: کریپتو = لوگو؛ بازارهای جهانی = نشانِ دسته (Au، Ag، FX، …)
  const G_BADGE = { GOLD: 'Au', SILVER: 'Ag', COPPER: 'Cu', PLATINUM: 'Pt', PALLADIUM: 'Pd', USOIL: 'WTI', UKOIL: 'BRN', NATGAS: 'NG', HEATOIL: 'HO', GASOLINE: 'RB',
    US100: 'NQ', US500: 'ES', US30: 'YM', US10Y: '10Y', NI225: 'NKY', CAC40: 'CAC', CL: 'WTI', BRENTOIL: 'BRN', HO: 'HO', SP500: 'SPX', XYZ100: 'NDX',
    JP225: 'NKY', KR200: 'KS2', NIFTY: 'NIF', GOLD18: '18', GOLD24: '24', MESGHAL: 'MQ', SILVER999: 'Ag', SILVER925: 'Ag', SEKEE: 'IMM', SEKEB: 'BHR',
    NIM: '½', ROB: '¼', GERAMI: 'GR', USDIRT: '$', EURIRT: '€', GBPIRT: '£', AEDIRT: 'AED', TRYIRT: '₺' };
  function symLogo(c, src = S.src) {
    if (!isG(src)) return typeof coinLogo === 'function' ? coinLogo(c) : '';
    const cat = gMeta(c, src)?.[0] || (/^[A-Z]{6}$/.test(c) ? 'fx' : 'stock');
    if (cat === 'crypto' && typeof coinLogo === 'function') return coinLogo(c.replace(/IRT$/, ''));
    return `<div class="t-icon coin-ico ch-gico" data-k="${cat}">${esc(G_BADGE[c] || (cat === 'fx' ? c.slice(0, 3) : c.slice(0, 3)))}</div>`;
  }
  function msg(text, kind) { const el = $('ch-msg'); if (!el) return; el.textContent = text || ''; el.className = 'ch-msg' + (kind ? ' ' + kind : ''); el.hidden = !text; }
  function hint(id, step) {
    const el = $('ch-hint'); if (!el) return;
    S.hintArgs = id ? [id, step] : null;
    if (!id) { el.hidden = true; el.textContent = ''; return; }
    const put = (t, x) => {
      el.textContent = ''; const sp = document.createElement('span'); sp.textContent = t; el.append(sp);
      const b = document.createElement('button'); b.type = 'button'; b.className = 'ch-hintx'; b.innerHTML = ICON.close;
      b.title = x; b.setAttribute('aria-label', x); b.addEventListener('click', ev => { ev.stopPropagation(); startTool('cursor'); }); el.append(b); el.hidden = false; };
    if (id === 'eraser') { put(tr('پاک‌کن: روی هر شکل بزنی پاک می‌شود؛ Esc یا نشانگر برای خروج', 'Eraser: tap a drawing to remove it; Esc or the cursor to exit'), tr('خروج از پاک‌کن', 'Exit the eraser')); return; }
    const def = T[id]; if (!def) return;
    let t;
    if (def.pad) t = `${nm(def)}: ${tr('روی نمودار بکش', 'draw on the chart')}`;
    else {
      const n = def.steps || def.pts, i = clamp((step || 1) - 1, 0, n - 1);
      t = def.multi ? `${nm(def)}: ${ptName(def, i)}` + (i >= 2 ? tr('؛ دوبار کلیک، Enter یا ✓ = پایان', '; double-click, Enter or ✓ to finish') : '')
        : `${nm(def)}: ${ptName(def, i, n === 2)}` + (n > 1 ? tr(` (${fa(i + 1)} از ${fa(n)})`, ` (${i + 1} of ${n})`) : '');
      if (def.steps === 1 && def.pts > 1) t += tr('، بعد هدف و حد ضرر را بکش', ', then drag the target and stop');
    }
    put(t + (S.touch ? (def.pad ? '' : tr('؛ بکش و رها کن', '; drag, then lift')) : def.multi ? '' : tr('؛ Esc یا راست‌کلیک = لغو', '; Esc or right-click to cancel')), tr('لغوِ رسم', 'Cancel drawing'));
    if (def.multi && (step || 1) >= 3) {   // دکمه‌ی پایان (برای گوشی که دوبار-ضربه ندارد)
      const ok = document.createElement('button'); ok.type = 'button'; ok.className = 'ch-hintx ch-hintok'; ok.textContent = '✓';
      ok.title = tr('پایانِ رسم', 'Finish drawing'); ok.setAttribute('aria-label', ok.title);
      ok.addEventListener('click', ev => { ev.stopPropagation(); pathFinish(); }); el.append(ok);
    }
  }
  // v26.57: پایانِ مسیر/چندضلعی پیش از ۸ نقطه: شکلِ نیمه‌کاره برداشته و شکلِ کامل با همان نقطه‌ها ساخته می‌شود
  function pathFinish() {
    const id = S.drawingId, m = id && S.recs.get(id), def = m && T[m.n]; if (!def?.multi || !S.chart) return false;
    const o = S.chart.getOverlayById(id), step = o?.currentStep || 0;
    const px = p => S.chart.convertToPixel({ timestamp: p[0], value: p[1] }, { paneId: 'candle_pane' });
    let pts = (o?.points || []).slice(0, Math.max(0, step - 1)).map(p => [tsOfPoint(p), p.value]).filter(([t, v]) => isNum(t) && isNum(v));
    pts = pts.filter((p, i) => { if (!i) return true; const a = px(pts[i - 1]), b = px(p); return !(a && b && Math.hypot(a.x - b.x, a.y - b.y) < 5); });   // دوبار کلیک ⇒ دو نقطه‌ی یکسان
    if (pts.length < 2) { startTool('cursor'); return true; }
    const n = pts.length; while (pts.length < def.pts) pts.push(pts[n - 1].slice());
    const rec = { id: newId(), n: m.n, p: pts.map(([t, v]) => [Math.round(t), +(+v).toPrecision(10)]), x: { ...(m.x || {}), n } };
    if (m.c) rec.c = m.c; if (m.w > 1) rec.w = m.w; if (m.s) rec.s = m.s;
    cancelDrawing();
    const nid = makeOverlay(rec, false); commit();
    if (S.stay) setTimeout(() => { if (S.tool === def.id && !S.drawingId) startTool(def.id); }, 0);
    else { S.tool = 'cursor'; paintTools(); setTimeout(() => { if (nid && S.recs.has(nid) && !S.drawingId) selectId(nid); }, 0); }
    return true;
  }
  function paintHead() {
    const last = S.data[S.data.length - 1];
    const coinEl = $('ch-coinname'); if (coinEl) coinEl.textContent = S.coin;
    const quote = $('ch-quote'); if (quote) quote.textContent = quoteOf();
    const lastEl = $('ch-last'), chg = $('ch-chg');
    if (lastEl) lastEl.textContent = last ? fmtP(last.close) : '-';
    if (chg) {
      let ref = null;
      if (last) { const from = last.timestamp - 864e5; ref = S.data.find(k => k.timestamp >= from) || null; }
      const p = last && ref ? pct(ref.open, last.close) : null;
      chg.textContent = isNum(p) ? `${p >= 0 ? '+' : '−'}${Math.abs(p).toFixed(2)}% (24h)` : '';
      chg.className = 'ch-chg ' + (isNum(p) ? (p >= 0 ? 'up' : 'down') : '');
    }
    const sb = $('ch-srcb'); if (sb) { sb.innerHTML = `<span>${esc(srcName())}</span>${ICON.chev}`; sb.title = tr('منبعِ داده: ', 'Data source: ') + srcName(); }
    paintTfs();
    const tl = $('ch-tfl'); if (tl) tl.textContent = tfOf(S.tf).l;
    const cs = $('ch-csrc'); if (cs) cs.textContent = isG() ? (gName(S.coin) || srcName()) : srcName();
    const logo = $('ch-logo'); if (logo) logo.innerHTML = symLogo(S.coin);
    const IR_VIA = { tgju: 'TGJU', bitpin: tr('بیت‌پین (Bitpin)', 'Bitpin'), tabdeal: tr('تبدیل (Tabdeal)', 'Tabdeal'), nobitex: tr('نوبیتکس (Nobitex)', 'Nobitex') };
    const info = $('ch-srcinfo'); if (info) info.textContent = S.src === 'ir'
      ? tr(`داده: ${IR_VIA[S.via] || 'TGJU'}، قیمت به تومان`, `Data: ${IR_VIA[S.via] || 'TGJU'}, prices in Toman`)
        + (S.todayOnly ? tr('؛ تاریخچه‌ی درون‌روزی از امروز ثبت می‌شود؛ روزهای قبل با تایم‌فریمِ روزانه', '; intraday history is recorded from today on; use 1D for earlier days')
          : S.irSince ? tr(`؛ درون‌روزی از ${irDate(S.irSince)}؛ پیش از آن با تایم‌فریمِ روزانه`, `; intraday since ${irDate(S.irSince)}; use 1D before that`) : '')
      : S.src === 'hlx'
      ? tr('داده: Hyperliquid، بازارهای HIP-3 (trade.xyz)، ۲۴ساعته؛ بیرون از ساعتِ بورس قیمت از اوراکل', 'Data: Hyperliquid HIP-3 markets (trade.xyz), 24/7; oracle-priced outside exchange hours')
      : isG() ? tr('داده: Yahoo Finance (آتی‌ها و شاخص‌ها ممکن است چند دقیقه تأخیر داشته باشند)', 'Data: Yahoo Finance (futures and indices may be delayed)')
      : tr(`داده: ${srcName()}${S.src === 'bybit' ? ' (به‌جای بایننس)' : ''}`, `Data: ${srcName()}${S.src === 'bybit' ? ' (Binance stand-in)' : ''}`);
    paintClock();
    const cb = $('ch-cmpb'); if (cb) { cb.classList.toggle('on', S.cmp.length > 0); cb.setAttribute('aria-pressed', S.cmp.length > 0); cb.title = tr('مقایسه‌ی نماد', 'Compare symbol'); cb.setAttribute('aria-label', cb.title); }
    const ab = $('ch-alertb'); if (ab) { ab.disabled = isG(); ab.title = isG() ? tr('هشدار فقط برای رمزارزها', 'Alerts: crypto symbols only') : tr('افزودنِ هشدار (Alt+A)', 'Create alert (Alt+A)'); ab.setAttribute('aria-label', ab.title); }

  }
  const groupTool = g => { const last = S.store?.prefs?.gl?.[g.id]; return g.tools.includes(last) ? last : g.tools[0]; };
  const btn = (cls, title, onclick, inner, extra = '') => `<button type="button" class="ch-tool${cls}" title="${esc(title)}" aria-label="${esc(title)}" onclick="${onclick}"${extra}>${inner}</button>`;
  function paintTools() {
    const box = $('ch-tools'); if (!box) return;
    const ro = readOnly();
    let h = '';
    if (!ro) {
      for (const g of GROUPS) {
        const cur = g.tools.includes(S.tool) ? S.tool : groupTool(g), d = T[cur], on = g.tools.includes(S.tool);
        h += `<div class="ch-gw">${btn(`${on ? ' on' : ''}${d.cls ? ' ' + d.cls : ''}`, `${EN() ? d.en : d.fa + ' / ' + d.en}${d.key ? ' (' + d.key + ')' : ''}`, `SCCHART.gclick('${g.id}',this)`, d.ic, ` data-g="${g.id}" aria-pressed="${on}"`)}`
          + `<button type="button" class="ch-garr" aria-label="${esc(tr('ابزارهای ' + g.fa, g.en))}" onclick="SCCHART.fly('${g.id}',this)">${ICON.tri}</button></div>`;
      }
      h += '<span class="ch-sep"></span>';
      h += btn(S.tool === 'scMeasure' || S.measureId ? ' on' : '', tr('خط‌کش: اندازه‌گیریِ موقت (Shift + کلیک)', 'Measure (Shift + Click)'), "SCCHART.tool('scMeasure')", T.scMeasure.ic, ' data-t="ruler"');
      h += btn('', isG() ? tr('هشدار فقط برای رمزارزها', 'Alerts: crypto symbols only') : tr('افزودنِ هشدار (Alt+A)', 'Create alert (Alt+A)'), 'SCCHART.alert()', ICON.bell, ` data-t="alert"${isG() ? ' disabled' : ''}`);
      h += btn(rpOn() ? ' on' : '', tr('بازپخشِ بازار (تمرین روی گذشته)', 'Bar replay'), 'SCCHART.replay()', ICON.replay, ' data-t="replay"');
      h += '<span class="ch-sep"></span>';
      h += `<div class="ch-gw">${btn(S.mag ? ' on' : '', S.mag === 2 ? tr('آهنربای قوی', 'Strong magnet') : S.mag ? tr('آهنربای ضعیف', 'Weak magnet') : tr('آهنربا (خاموش)', 'Magnet mode (off)'), 'SCCHART.magBtn(this)', S.mag === 2 ? ICON.magnetS : ICON.magnet, ` data-t="magnet" aria-pressed="${!!S.mag}"`)}`
        + `<button type="button" class="ch-garr" aria-label="${tr('حالتِ آهنربا', 'Magnet mode')}" onclick="SCCHART.magMenu(this)">${ICON.tri}</button></div>`;
      h += btn(S.stay ? ' on' : '', tr('ماندن در حالتِ رسم', 'Stay in drawing mode'), 'SCCHART.stay()', ICON.stay, ` data-t="stay" aria-pressed="${S.stay}"`);
      h += btn(S.lockAll ? ' on' : '', S.lockAll ? tr('باز کردنِ قفلِ همه‌ی شکل‌ها', 'Unlock all drawings') : tr('قفلِ همه‌ی شکل‌ها', 'Lock all drawings'), 'SCCHART.lockAll()', S.lockAll ? ICON.lock : ICON.unlock, ` data-t="lockall" aria-pressed="${S.lockAll}"`);
    }
    h += btn(S.hidden ? ' on' : '', S.hidden ? tr('نمایشِ شکل‌ها', 'Show all drawings') : tr('پنهان کردنِ همه‌ی شکل‌ها', 'Hide all drawings'), 'SCCHART.hide()', S.hidden ? ICON.eyeOff : ICON.eye, ` data-t="hide" aria-pressed="${S.hidden}"`);
    if (!ro) {
      h += btn('', tr('پاک کردنِ همه‌ی شکل‌های این نماد', 'Remove all drawings'), 'SCCHART.clear()', ICON.trash, ` data-t="clear"${S.recs.size ? '' : ' disabled'}`);
    }
    h += btn($('ch-tree') && !$('ch-tree').hidden ? ' on' : '', tr('فهرستِ شکل‌ها', 'Object tree'), 'SCCHART.tree()', ICON.tree, ' data-t="tree"');
    box.innerHTML = h;
    paintUR();
  }
  // v26.50: برگرداندن / دوباره‌انجام در نوارِ بالا، مثلِ TradingView (پیش‌تر ته نوارِ ابزار بود و دیده نمی‌شد)
  function paintUR() {
    const set = (id, on, t) => { const b = $(id); if (!b) return; b.disabled = !on; b.title = t; b.setAttribute('aria-label', t); };
    set('ch-undo', S.hist.length > 0, tr('برگرداندن (Ctrl+Z)', 'Undo (Ctrl+Z)'));
    set('ch-redo', S.redo.length > 0, tr('دوباره انجام دادن (Ctrl+Y)', 'Redo (Ctrl+Y)'));
  }
  // ── تایم‌فریم‌ها: «محبوب‌ها» در نوار (ستاره در فهرست، مثلِ TradingView) + تایم‌فریمِ فعلی اگر محبوب نیست + ▾ = فهرستِ کامل ──
  const tfFavs = () => { const f = S.store?.prefs?.tff; return Array.isArray(f) && f.length && f.every(id => TFS.some(t => t.id === id)) ? f : TF_FAV; };
  function paintTfs() {
    const box = $('ch-tfs'); if (!box) return;
    const fav = tfFavs(), ids = TF_VIEW.map(t => t.id).filter(id => fav.includes(id) || id === S.tf);
    box.innerHTML = ids.map(id => { const t = tfOf(id), on = id === S.tf; return `<button type="button" data-tf="${id}" class="${on ? 'on' : ''}${fav.includes(id) ? '' : ' ch-tfx'}" aria-pressed="${on}" title="${esc(tfName(t))}" onclick="SCCHART.tf('${id}')">${t.l}</button>`; }).join('')
      + `<button type="button" class="ch-tfm" id="ch-tfmore" onclick="SCCHART.tfMenu(this)" aria-haspopup="true" title="${tr('همه‌ی تایم‌فریم‌ها', 'All time intervals')}" aria-label="${tr('همه‌ی تایم‌فریم‌ها', 'All time intervals')}">${ICON.chev}</button>`;
  }
  function tfFav(id) {
    if (!TFS.some(t => t.id === id) || !S.store) return;
    const f = new Set(tfFavs()); if (f.has(id)) { if (f.size > 1) f.delete(id); } else f.add(id);
    const list = TF_VIEW.map(t => t.id).filter(x => f.has(x));
    if (JSON.stringify(list) === JSON.stringify(TF_FAV)) delete S.store.prefs.tff; else S.store.prefs.tff = list;
    scheduleSave(); paintTfs();
    const m = $('ch-pop'); if (m && S.pop === 'tf') m.querySelectorAll('[data-fav]').forEach(b => { const on = list.includes(b.dataset.fav); b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); b.textContent = on ? '★' : '☆'; });
  }
  // ── منبع (مثلِ انتخابِ صرافی در TradingView): کریپتو و بازارهای جهانی ──
  function srcMenu(el) {
    const row = s => `<button type="button" class="ch-popi${s.id === S.src ? ' on' : ''}" data-src="${s.id}" onclick="SCCHART.src('${s.id}');SCCHART.closePop()"><i></i><span><b>${esc(srcLabel(s))}</b>`
      + (s.id === 'ir' ? `<small>${tr('طلا، سکه، دلار، تتر و نقره به تومان', 'Gold, coins, dollar, Tether, silver in Toman')}</small>`
        : s.id === 'hlx' ? `<small>${tr('طلا، نفت، شاخص‌ها و سهام روی Hyperliquid، ۲۴ساعته', 'Gold, oil, indices and stocks on Hyperliquid, 24/7')}</small>`
        : s.g ? `<small>${tr('فارکس، طلا، نقره، نفت، شاخص‌ها، سهام', 'Forex, gold, silver, oil, indices, stocks')}</small>` : s.id === 'bybit' ? `<small>${tr('به‌جای بایننس', 'Binance stand-in')}</small>` : '') + '</span></button>';
    openPop('src', el, `<div class="ch-poph">${tr('صرافی‌های کریپتو', 'Crypto exchanges')}</div>` + SOURCES.filter(s => !s.g).map(row).join('')
      + `<div class="ch-poph">${tr('بازارهای جهانی', 'Global markets')}</div>` + SOURCES.filter(s => s.g).map(row).join(''));
  }
  // گروهِ ابزار: دسکتاپ = آخرین ابزارِ گروه فعال می‌شود، فلش = فهرست؛ گوشی = همیشه فهرست (مثلِ اپِ TradingView)
  function gclick(gid, el) {
    const g = GROUPS.find(x => x.id === gid); if (!g) return;
    if (S.touch) { openFly(gid, el); return; }
    const cur = groupTool(g);
    if (S.tool === cur && !T[cur].special) { startTool('cursor'); return; }
    startTool(cur);
  }
  function openFly(gid, el) {
    const box = $('ch-fly'), g = GROUPS.find(x => x.id === gid); if (!box || !g) return;
    if (S.fly === gid && !box.hidden) { closeFly(); return; }
    closePop(); closeCtx();
    let h = `<div class="ch-flyh">${esc(tr(g.fa, g.en))}<button type="button" class="ch-x" aria-label="${tr('بستن', 'Close')}" onclick="SCCHART.closeFly()">${ICON.close}</button></div>`, sec = null;
    for (const id of g.tools) {
      const d = T[id];
      if (d.sec && d.sec !== sec) { sec = d.sec; h += `<div class="ch-flys">${esc(tr(sec, SEC_EN[sec]))}</div>`; }
      h += `<button type="button" class="ch-flyi${S.tool === id ? ' on' : ''}${d.cls ? ' ' + d.cls : ''}" data-tool="${id}" onclick="SCCHART.tool('${id}')">${d.ic}<span class="ch-flyt"><b>${esc(nm(d))}</b>${EN() ? '' : `<small dir="ltr">${esc(d.en)}</small>`}</span>${d.key && !S.touch ? `<kbd dir="ltr">${esc(d.key)}</kbd>` : ''}</button>`;
    }
    box.innerHTML = h; box.hidden = false; S.fly = gid; box.scrollTop = 0;   // v26.52: هر گروه از بالا (قبلاً پیمایشِ گروهِ قبلی می‌ماند و ابزارِ اول زیرِ سرتیتر پنهان بود)
    place(box, el);
  }
  function place(box, el) {
    const stage = box.parentElement, sr = stage.getBoundingClientRect(), er = el?.getBoundingClientRect?.();
    box.style.top = box.style.left = box.style.bottom = '';
    if (window.matchMedia('(min-width: 900px)').matches && er) {
      const h = box.offsetHeight;
      box.style.left = '6px';
      box.style.top = clamp(er.top - sr.top, 6, Math.max(6, sr.height - h - 6)) + 'px';
    }
  }
  function closeFly() { const b = $('ch-fly'); if (b) { b.hidden = true; b.innerHTML = ''; } S.fly = null; }
  function openPop(kind, el, html) {
    const box = $('ch-pop'); if (!box) return;
    if (S.pop === kind && !box.hidden) { closePop(); return; }
    closeFly(); box.innerHTML = html; box.hidden = false; S.pop = kind;
    const stage = box.parentElement, sr = stage.getBoundingClientRect(), er = el.getBoundingClientRect(), w = box.offsetWidth, h = box.offsetHeight;
    let left = er.left - sr.left + er.width / 2 - w / 2, top = er.bottom - sr.top + 6;
    if (top + h > sr.height - 4) top = er.top - sr.top - h - 6;
    box.style.left = clamp(left, 4, Math.max(4, sr.width - w - 4)) + 'px'; box.style.top = clamp(top, 4, Math.max(4, sr.height - h - 4)) + 'px';
  }
  function closePop() { const b = $('ch-pop'); if (b) { b.hidden = true; b.innerHTML = ''; } S.pop = null; }
  function magMenu(el) {
    const row = (m, t, d) => `<button type="button" class="ch-popi${S.mag === m ? ' on' : ''}" data-mag="${m}" onclick="SCCHART.setMag(${m})"><i></i><span><b>${t}</b>${d ? `<small>${d}</small>` : ''}</span></button>`;
    openPop('mag', el, `<div class="ch-poph">${tr('آهنربا', 'Magnet mode')}</div>`
      + row(0, tr('خاموش', 'Off'), tr('نقطه دقیقاً همان‌جا که می‌زنی', 'Points go exactly where you click'))
      + row(1, tr('آهنربای ضعیف', 'Weak magnet'), tr('نزدیکِ سقف/کف/باز/بسته‌ی کندل که باشی، می‌چسبد', 'Snaps when you are near a candle\'s open, high, low or close'))
      + row(2, tr('آهنربای قوی', 'Strong magnet'), tr('همیشه به نزدیک‌ترین قیمتِ کندل می‌چسبد', 'Always snaps to the nearest candle price'))
      + (S.touch ? '' : `<div class="ch-popn">${tr('نگه‌داشتنِ Ctrl، آهنربا را موقتاً برعکس می‌کند', 'Hold Ctrl to temporarily invert the magnet')}</div>`));
  }
  function magBtn(el) { if (S.touch) magMenu(el); else setMagnet(); }

  // ── نوارِ شکلِ انتخاب‌شده ──
  function paintSel() {
    const bar = $('ch-sel'); if (!bar) return;
    const id = S.selected, m = id && S.recs.get(id);
    if (!m || readOnly() || S.drawingId) { bar.hidden = true; bar.innerHTML = ''; closePop(); return; }
    const def = T[m.n], col = m.c || def.color || C.blue;
    const b = (a, t, inner, extra = '', on = '') => `<button type="button" class="ch-selb${on}" data-a="${a}" title="${esc(t)}" aria-label="${esc(t)}"${extra}>${inner}</button>`;
    bar.innerHTML = `<span class="ch-seln">${esc(nm(def))}</span>`
      + (NO_COLOR.has(m.n) ? '' : b('color', tr('رنگ', 'Color'), `<i class="ch-sw" style="--c:${col}"></i>`, ' onclick="SCCHART.colorMenu(this)"'))   // پوزیشن رنگِ ثابتِ سه‌گانه دارد (v26.48)
      + (def.pad || ['scLong', 'scShort', 'scText', 'scPriceLabel'].includes(m.n) ? '' :
        b('width', tr('ضخامتِ خط', 'Line width'), `${ICON.width}<em>${m.w}px</em>`, ' onclick="SCCHART.widthMenu(this)"')
        + b('style', tr('نوعِ خط', 'Line style'), ICON.style, ' onclick="SCCHART.styleMenu(this)"'))
      + (def.text ? b('text', tr('ویرایشِ متن', 'Edit text'), ICON.textEdit, ' onclick="SCCHART.editText()"') : '')
      + ((m.n === 'scHLine' || m.n === 'scHRay') && alertOk() ? b('alert', tr('هشدار روی این خط', 'Add alert on this line'), ICON.bell, ' onclick="SCCHART.alertLine()"') : '')
      + b('settings', tr('تنظیمات', 'Settings'), ICON.gear, ' onclick="SCCHART.settings()"')
      + b('lock', m.k ? tr('باز کردنِ قفل', 'Unlock') : tr('قفل', 'Lock'), m.k ? ICON.lock : ICON.unlock, ` aria-pressed="${m.k}" onclick="SCCHART.lock()"`, m.k ? ' on' : '')
      + b('clone', tr('کپی', 'Clone'), ICON.clone, ' onclick="SCCHART.clone()"')
      + b('delete', tr('حذف (Delete)', 'Remove (Delete)'), ICON.trash, ' onclick="SCCHART.removeSelected()"', ' del');
    bar.hidden = false;
  }
  function colorMenu(el) {
    const id = S.selected, m = S.recs.get(id); if (!m) return;
    const cur = m.c || T[m.n].color;
    openPop('color', el, palHTML(cur, 'c')
      + `<button type="button" class="ch-popi" data-c="" onclick="SCCHART.color('')"><i></i><span><b>${tr('رنگِ پیش‌فرض', 'Default color')}</b></span></button>`);
  }
  function widthMenu(el) {
    const m = S.recs.get(S.selected); if (!m) return;
    openPop('width', el, [1, 2, 3, 4].map(w => `<button type="button" class="ch-popi${m.w === w ? ' on' : ''}" data-w="${w}" onclick="SCCHART.width(${w})"><i></i><span class="ch-wl" style="--w:${w}px"></span><small dir="ltr">${w}px</small></button>`).join(''));
  }
  function styleMenu(el) {
    const m = S.recs.get(S.selected); if (!m) return;
    const names = EN() ? ['Solid', 'Dashed', 'Dotted'] : ['خطِ پیوسته', 'خط‌چین', 'نقطه‌چین'];
    openPop('style', el, [0, 1, 2].map(s => `<button type="button" class="ch-popi${m.s === s ? ' on' : ''}" data-s="${s}" onclick="SCCHART.lstyle(${s})"><i></i><span class="ch-sl s${s}"></span><small>${names[s]}</small></button>`).join(''));
  }
  function setColor(c) {
    const id = S.selected; if (!S.recs.has(id)) return;
    if (c && !/^#[0-9A-Fa-f]{6}$/.test(c)) return;
    const m = S.recs.get(id);
    if (T[m.n]?.opts?.includes('lv')) { m.x = { ...(m.x || {}) }; if (c) m.x.oc = true; else delete m.x.oc; }
    setMeta(id, { c: c || null }); rememberStyle(id); closePop();
  }
  function setWidth(w) { if ([1, 2, 3, 4].includes(w)) { setMeta(S.selected, { w }); rememberStyle(S.selected); } closePop(); }
  function setLineStyle(s) { if ([0, 1, 2].includes(s)) { setMeta(S.selected, { s }); rememberStyle(S.selected); } closePop(); }

  // ── منوی راست‌کلیک ──
  function openCtx(id, e) {
    const box = $('ch-ctx'), m = S.recs.get(id); if (!box || !m || readOnly()) return;
    S.ctxAt = Date.now(); S.ctxChart = false;
    closePop(); closeFly(); selectId(id);
    const it = (a, icon, t, k) => `<button type="button" class="ch-ctxi" data-a="${a}" onclick="SCCHART.ctx('${a}')">${icon}<span>${t}</span>${k ? `<kbd dir="ltr">${k}</kbd>` : ''}</button>`;
    box.innerHTML = it('settings', ICON.gear, tr('تنظیمات…', 'Settings…')) + it('clone', ICON.clone, tr('نسخه‌ی دوم (Clone)', 'Clone')) + it('copy', ICON.clone, tr('کپی', 'Copy'), 'Ctrl+C')
      + it('lock', m.k ? ICON.lock : ICON.unlock, m.k ? tr('باز کردنِ قفل', 'Unlock') : tr('قفل', 'Lock'))
      + it('hide', ICON.eyeOff, tr('پنهان کردن', 'Hide')) + '<hr>' + it('delete', ICON.trash, tr('حذف', 'Remove'), 'Del');
    box.hidden = false;
    const sr = box.parentElement.getBoundingClientRect();
    box.style.left = clamp((e?.x ?? 40), 4, sr.width - box.offsetWidth - 4) + 'px'; box.style.top = clamp((e?.y ?? 40), 4, sr.height - box.offsetHeight - 4) + 'px';
  }
  function closeCtx() { const b = $('ch-ctx'); if (b) { b.hidden = true; b.innerHTML = ''; } }
  function ctxAction(a) {
    const id = S.selected; closeCtx();
    if (a === 'alert') { alertDialog(null, S.ctxPrice); return; }
    if (a === 'hline') { hlineAt(S.ctxPrice); return; }
    if (a === 'rt') { resetView(); return; }
    if (a === 'cset') { openChartSettings(); return; }
    if (a === 'settings') openSettings(id); else if (a === 'clone') cloneSel(id); else if (a === 'copy') { S.selected = id; copySel(); } else if (a === 'lock') toggleLock(id);
    else if (a === 'hide') toggleHideOne(id); else if (a === 'delete') removeId(id);
  }

  // ── تنظیماتِ هر شکل (مثلِ پنجره‌ی Settings در TradingView) ──
  // ── پنجره‌ی تنظیماتِ شکل، مثلِ TradingView: «ظاهر / متن / مختصات / نمایش»؛ هر تغییر همان لحظه روی نمودار دیده می‌شود
  //    (پیش‌نمایشِ زنده) و «انصراف» / Esc همه را برمی‌گرداند. رنگ، ضخامت و نوعِ خط هم این‌جاست، نه فقط در نوارِ شکل.
  const NO_LINE = new Set(['scLong', 'scShort', 'scText', 'scPriceLabel']);
  const NO_COLOR = new Set(['scLong', 'scShort']);
  const TEXT_KEYS = new Set(['text', 'fs', 'b', 'bg']);
  const FO_DEF = { scFib: 12, scFibExt: 12, scFibChannel: 12, scChannel: 15, scFlat: 15, scPitchfork: 10, scRegression: 12, scRect: 20, scCircle: 20, scEllipse: 20, scTriangle: 20 };
  const numIn = s => parseFloat(String(s).replace(/[٠-٩]/g, c => '٠١٢٣٤٥٦٧٨٩'.indexOf(c)).replace(/[۰-۹]/g, c => '۰۱۲۳۴۵۶۷۸۹'.indexOf(c)).replace(/,/g, ''));
  const WIDTH_IC = w => `<i class="chs-wl" style="--w:${w}px"></i>`;
  const STYLE_IC = s => `<i class="chs-sl s${s}"></i>`;
  function openSettings(id = S.selected, tab) {
    const m = S.recs.get(id), o = id && S.chart.getOverlayById(id), box = $('ch-modal'); if (!m || !o || !box || readOnly()) return;
    closePop(); closeCtx();
    const def = T[m.n], opts = def.opts || [];
    m.x = m.x || {};
    const snap = JSON.parse(JSON.stringify(m)), pts0 = o.points.slice(0, def.pts).map(p => ({ timestamp: tsOfPoint(p), value: p.value }));
    const lineOk = !def.pad && !NO_LINE.has(m.n), colorOk = !NO_COLOR.has(m.n), hasLv = opts.includes('lv');
    // جای برچسب برای ابزارِ متن‌دار (خطِ افقی) در زبانه‌ی «متن» است، برای فیبو در «ظاهر»
    const inText = k => TEXT_KEYS.has(k) || ((k === 'lpos' || k === 'lvp') && opts.includes('text'));
    const textOpts = opts.filter(inText), styleOpts = opts.filter(k => !inText(k) && k !== 'lv');
    const lposDef = ['scHLine', 'scHRay'].includes(m.n) ? 1 : 0;
    const posRow = (key, lab) => key === 'lpos'
      ? `<div class="chs-r"><span class="chs-l">${lab}</span><div dir="ltr">${seg('lpos', [[0, tr('چپ', 'Left'), tr('چپ', 'Left')], [2, tr('وسط', 'Center'), tr('وسط', 'Center')], [1, tr('راست', 'Right'), tr('راست', 'Right')]], [0, 1, 2].includes(m.x.lpos) ? m.x.lpos : lposDef)}</div></div>`
      : `<div class="chs-r"><span class="chs-l">${lab}</span>${seg('lvp', [[-1, tr('خودکار', 'Auto'), tr('خودکار', 'Auto')], [0, tr('بالا', 'Top'), tr('بالا', 'Top')], [1, tr('وسط', 'Middle'), tr('وسط', 'Middle')], [2, tr('پایین', 'Bottom'), tr('پایین', 'Bottom')]], [0, 1, 2].includes(m.x.lvp) ? m.x.lvp : -1)}</div>`;
    const tabs = [['style', tr('ظاهر', 'Style')]];
    if (textOpts.length) tabs.push(['text', tr('متن', 'Text')]);
    if (!def.pad) tabs.push(['coords', tr('مختصات', 'Coordinates')]);
    tabs.push(['vis', tr('نمایش', 'Visibility')]);
    let cur = tabs.some(t => t[0] === tab) ? tab : 'style', rows = hasLv ? levelRows(m.x) : null, lvTouched = false, palFor = null, moved = false;
    const colOf = () => m.c || def.color || C.blue;
    const live = () => { if (hasLv && lvTouched) { m.x.lvl = rows.map(r => r.slice()); delete m.x.lv; } refresh(id); paintSel(); };
    const sw = (key, col, cls = '') => `<button type="button" class="chs-sw${cls}" data-sw="${key}" style="--c:${col}" title="${tr('رنگ', 'Color')}" aria-label="${tr('رنگ', 'Color')}"></button>`;
    const seg = (key, vals, now) => `<div class="chs-seg" role="group" data-seg="${key}">${vals.map(([v, inner, t]) => `<button type="button" data-v="${v}" class="${v === now ? 'on' : ''}" title="${esc(t)}" aria-label="${esc(t)}" aria-pressed="${v === now}">${inner}</button>`).join('')}</div>`;
    const ck = (key, on, lab, extra = '') => `<div class="chs-r chs-rc"><label class="chs-ck"><input type="checkbox" data-o="${key}"${on ? ' checked' : ''}><span>${lab}</span></label>${extra}</div>`;
    const optOn = key => OPT[key][0] === 'boolOn' ? m.x[key] !== false : !!m.x[key];
    function stylePanel() {
      const h = [];
      if (colorOk) h.push(`<div class="chs-r"><span class="chs-l">${lineOk ? tr('خط', 'Line') : tr('رنگ', 'Color')}</span><div class="chs-c">${sw('c', colOf())}`
        + (lineOk ? seg('w', [1, 2, 3, 4].map(w => [w, WIDTH_IC(w), w + 'px']), m.w || 1) + seg('s', [[0, STYLE_IC(0), tr('پیوسته', 'Solid')], [1, STYLE_IC(1), tr('خط‌چین', 'Dashed')], [2, STYLE_IC(2), tr('نقطه‌چین', 'Dotted')]], m.s || 0) : '') + '</div></div>');
      // مثلِ TradingView: «برچسب‌ها» (نمایش، قیمت، جای افقی و عمودی) درست زیرِ خط، بی نیاز به پیمایش
      const LBL = { lb: tr('نمایشِ برچسب‌ها', 'Show labels'), lp: tr('قیمت در برچسب', 'Prices in labels'), lpos: tr('جای افقی', 'Horizontal position'), lvp: tr('جای عمودی', 'Vertical position') };
      const lblKeys = ['lb', 'lp', 'lpos', 'lvp'].filter(k => styleOpts.includes(k));
      const ordered = styleOpts.filter(k => !lblKeys.includes(k));
      if (lblKeys.length) {
        // دو ردیفِ فشرده مثلِ TradingView: [نمایشِ برچسب‌ها | چپ وسط راست] و [قیمت | خودکار بالا وسط پایین]
        const segH = lblKeys.includes('lpos') ? posRow('lpos', LBL.lpos).replace(/^<div class="chs-r"><span class="chs-l">[^<]*<\/span>/, '').replace(/<\/div>$/, '') : '';
        const segV = lblKeys.includes('lvp') ? posRow('lvp', LBL.lvp).replace(/^<div class="chs-r"><span class="chs-l">[^<]*<\/span>/, '').replace(/<\/div>$/, '') : '';
        h.push(`<div class="chs-h">${tr('برچسب‌ها', 'Labels')}</div>`);
        h.push(lblKeys.includes('lb') ? ck('lb', optOn('lb'), LBL.lb, segH) : segH ? `<div class="chs-r"><span class="chs-l">${LBL.lpos}</span>${segH}</div>` : '');
        h.push(lblKeys.includes('lp') ? ck('lp', optOn('lp'), LBL.lp, segV) : segV ? `<div class="chs-r"><span class="chs-l">${LBL.lvp}</span>${segV}</div>` : '');
        if (ordered.length) h.push(`<div class="chs-h">${tr('گزینه‌ها', 'Options')}</div>`);
      }
      for (const key of ordered) {
        const [type, lf, le] = OPT[key], lab = tr(lf, le);
        if (type === 'bool' || type === 'boolOn') {
          const fo = key === 'f' && FO_DEF[m.n] != null ? (isNum(m.x.fo) ? m.x.fo : FO_DEF[m.n]) : null;
          h.push(ck(key, optOn(key), lab, fo == null ? '' : `<div class="chs-c chs-op"><input type="range" dir="ltr" min="0" max="100" step="1" value="${fo}" data-fo aria-label="${tr('شفافیتِ پس‌زمینه', 'Background opacity')}"><b dir="ltr" data-fov>${fo}%</b></div>`));
        } else if (type === 'dev') h.push(`<div class="chs-r"><span class="chs-l">${lab}</span><select class="fi chs-in" data-o="dev">${[1, 1.5, 2, 2.5, 3].map(v => `<option value="${v}"${(isNum(m.x.dev) ? m.x.dev : 2) === v ? ' selected' : ''}>${v}</option>`).join('')}</select></div>`);
        else if (type === 'lpos' || type === 'lvp') h.push(posRow(key, lab));
      }
      if (hasLv) {
        h.push(`<div class="chs-h">${tr('سطوح', 'Levels')}</div><div class="chs-lvs">${rows.map((r, i) => `<div class="chs-lv"><input type="checkbox" data-lvon="${i}"${r[1] ? ' checked' : ''} aria-label="${tr('سطحِ ', 'Level ') + r[0]}">`
          + `<input class="chs-lvv" dir="ltr" inputmode="decimal" data-lvv="${i}" value="${r[0]}" aria-label="${tr('مقدارِ سطح', 'Level value')}">${sw('lv' + i, r[2], ' sm')}</div>`).join('')}</div>`);
        h.push(ck('oc', !!m.x.oc, tr('یک رنگ برای همه‌ی سطوح (رنگِ خط)', 'Use one color (line color)')));
      }
      return h.join('');
    }
    function textPanel() {
      const h = [];
      for (const key of textOpts) {
        const [type, lf, le] = OPT[key], lab = tr(lf, le);
        if (type === 'text') h.push(`<label class="chs-h" for="chs-text">${lab}</label><textarea id="chs-text" class="fi chs-ta" data-o="text" rows="3" maxlength="200" dir="auto" placeholder="${def.text ? tr('متن', 'Text') : tr('اختیاری', 'Optional')}">${esc(m.x.text || '')}</textarea>`);
        else if (type === 'lpos' || type === 'lvp') h.push(posRow(key, lab));
        else if (type === 'fs') h.push(`<div class="chs-r"><span class="chs-l">${lab}</span><select class="fi chs-in" data-o="fs">${[10, 12, 14, 16, 20, 24, 28, 36].map(v => `<option value="${v}"${(+m.x.fs || 14) === v ? ' selected' : ''}>${v}</option>`).join('')}</select></div>`);
        else h.push(ck(key, optOn(key), lab));
      }
      return h.join('');
    }
    function coordsPanel() {
      const pts = o.points.slice(0, pathN(m, def));
      return `<div class="chs-hint">${tr('قیمتِ هر نقطه را دقیق بنویس؛ زمان را با کشیدنِ نقطه روی نمودار عوض کن.', 'Type the exact price of each point; move a point on the chart to change its time.')}</div>`
        + pts.map((p, i) => { const v = isNum(p.value) ? (+p.value).toFixed(prec()) : ''; return `<div class="chs-r"><span class="chs-l">${esc(ptName(def, i, true))}<small dir="ltr">${esc(fmtDate(tsOfPoint(p)))}</small></span>`
          + `<input class="fi chs-in" dir="ltr" inputmode="decimal" data-pt="${i}" value="${v}" aria-label="${tr('قیمت', 'Price')}"></div>`; }).join('');
    }
    function visPanel() {
      const mask = visMask(m);
      return `<div class="chs-hint">${tr('این شکل روی کدام تایم‌فریم‌ها دیده شود؟', 'Show this drawing on which time intervals?')}</div><div class="chs-vis">`
        + TF_VIEW.map(t => { const i = TFS.indexOf(t); return `<label class="chs-ck"><input type="checkbox" data-vis="${i}"${mask & (1 << i) ? ' checked' : ''}><span dir="ltr">${t.l}</span></label>`; }).join('') + '</div>';
    }
    function render() {
      const panels = { style: stylePanel, text: textPanel, coords: coordsPanel, vis: visPanel };
      box.innerHTML = `<div class="ch-mcard ch-set chs" role="dialog" aria-label="${esc(tr('تنظیماتِ ' + def.fa, def.en + ' settings'))}">`
        + `<div class="chs-top"><b>${esc(nm(def))}</b><button type="button" class="chs-x" id="chs-x" aria-label="${tr('بستن', 'Close')}">${ICON.close}</button></div>`
        + `<div class="chs-tabs" role="tablist">${tabs.map(([k, t]) => `<button type="button" role="tab" data-tab="${k}" class="${k === cur ? 'on' : ''}" aria-selected="${k === cur}">${t}</button>`).join('')}</div>`
        + `<div class="chs-body">${tabs.map(([k]) => `<div class="chs-p" data-p="${k}"${k === cur ? '' : ' hidden'}>${panels[k]()}</div>`).join('')}`
        + `<div class="chs-pal" id="chs-pal" hidden></div></div>`
        + `<div class="chs-foot"><div class="chs-tpl"><button type="button" class="btn btn-ghost chs-tb" id="chs-tpl" aria-haspopup="true">${tr('قالب', 'Template')} ▾</button>`
        + `<div class="chs-tm" id="chs-tm" hidden><button type="button" id="chs-save">${tr('ذخیره به‌عنوانِ پیش‌فرض', 'Save as default')}</button><button type="button" id="ch-sdef">${tr('بازگشت به پیش‌فرض', 'Reset to default')}</button></div></div>`
        + `<button type="button" class="btn btn-ghost" id="ch-sno">${tr('انصراف', 'Cancel')}</button><button type="button" class="btn btn-primary" id="ch-sok">${tr('ثبت', 'Ok')}</button></div></div>`;
      box.hidden = false;
    }
    function openPal(key, el) {
      const pal = $('chs-pal'), body = box.querySelector('.chs-body'); if (!pal || !body) return;
      if (palFor === key && !pal.hidden) { pal.hidden = true; palFor = null; return; }
      palFor = key;
      const now = key === 'c' ? colOf() : rows[+key.slice(2)][2];
      pal.innerHTML = palHTML(now)
        + (key === 'c' ? `<button type="button" class="ch-popi" data-pc=""><i></i><span><b>${tr('رنگِ پیش‌فرض', 'Default color')}</b></span></button>` : '');
      pal.hidden = false;
      const br = body.getBoundingClientRect(), er = el.getBoundingClientRect();
      pal.style.top = (er.bottom - br.top + body.scrollTop + 4) + 'px';
      pal.style.left = clamp(er.left - br.left, 4, Math.max(4, br.width - pal.offsetWidth - 4)) + 'px';
    }
    const close = ok => {
      if (ok) { rememberStyle(id); commit(); paintSel(); }
      else {
        for (const k of Object.keys(m)) delete m[k];
        Object.assign(m, JSON.parse(JSON.stringify(snap)));
        if (moved) setPoints(id, pts0);
        refresh(id); paintSel();
      }
      box.hidden = true; box.innerHTML = ''; box.onclick = box.oninput = box.onchange = box.onkeydown = null;
    };
    render();
    box.onclick = ev => {
      const t = ev.target;
      if (t === box) { close(false); return; }   // کلیک روی پس‌زمینه‌ی تیره = انصراف
      const tabB = t.closest('[data-tab]'); if (tabB) { cur = tabB.dataset.tab; box.querySelectorAll('[data-tab]').forEach(b => { const on = b === tabB; b.classList.toggle('on', on); b.setAttribute('aria-selected', on); }); box.querySelectorAll('[data-p]').forEach(p => { p.hidden = p.dataset.p !== cur; }); $('chs-pal').hidden = true; return; }
      const swB = t.closest('[data-sw]'); if (swB) { openPal(swB.dataset.sw, swB); return; }
      const pc = t.closest('[data-pc]');
      if (pc) {
        const c = pc.dataset.pc;
        if (palFor === 'c') { m.c = c || null; if (hasLv) { if (c) m.x.oc = true; else delete m.x.oc; const oc = box.querySelector('[data-o="oc"]'); if (oc) oc.checked = !!m.x.oc; } box.querySelector('[data-sw="c"]')?.style.setProperty('--c', colOf()); }
        else if (palFor && palFor.startsWith('lv')) { const i = +palFor.slice(2); rows[i][2] = c; lvTouched = true; box.querySelector(`[data-sw="lv${i}"]`)?.style.setProperty('--c', c); }
        $('chs-pal').hidden = true; palFor = null; live(); return;
      }
      if (!t.closest('#chs-pal') && !t.closest('[data-sw]')) { const p = $('chs-pal'); if (p) p.hidden = true; palFor = null; }
      const sg = t.closest('.chs-seg button');
      if (sg) {
        const key = sg.parentElement.dataset.seg, v = +sg.dataset.v;
        sg.parentElement.querySelectorAll('button').forEach(b => { const on = b === sg; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
        if (key === 'w') m.w = v; else if (key === 's') m.s = v; else if (key === 'lpos') m.x.lpos = v; else if (key === 'lvp') { if (v < 0) delete m.x.lvp; else m.x.lvp = v; }
        live(); return;
      }
      if (t.id === 'chs-tpl') { const tm = $('chs-tm'); tm.hidden = !tm.hidden; return; }
      if (t.id === 'chs-save') { rememberStyle(id); scheduleSave(); $('chs-tm').hidden = true; showToast(tr('ظاهرِ این شکل پیش‌فرضِ ' + def.fa + ' شد', 'Saved as the default for ' + def.en)); return; }
      if (t.id === 'ch-sdef') {
        const keep = {}; if (m.x.text) keep.text = m.x.text; if (isNum(m.x.vis)) keep.vis = m.x.vis;
        m.c = null; m.w = 1; m.s = 0; m.x = keep; if (hasLv) { rows = levelRows({}); lvTouched = false; }
        const all = { ...(S.store.prefs.td || {}) }; delete all[m.n]; S.store.prefs.td = all; scheduleSave();
        render(); live(); return;
      }
      if (t.id === 'ch-sok') { close(true); return; }
      if (t.id === 'ch-sno' || t.closest('#chs-x')) { close(false); return; }
      const tm = $('chs-tm'); if (tm && !t.closest('.chs-tpl')) tm.hidden = true;
    };
    box.onchange = ev => {
      const t = ev.target, key = t.dataset.o;
      if (t.type === 'checkbox' && key) {
        if (key === 'oc') { if (t.checked) m.x.oc = true; else delete m.x.oc; }
        else if (OPT[key]?.[0] === 'boolOn') { if (t.checked) delete m.x[key]; else m.x[key] = false; }
        else { if (t.checked) m.x[key] = true; else delete m.x[key]; }
        live(); return;
      }
      if (t.dataset.lvon != null) { rows[+t.dataset.lvon][1] = t.checked ? 1 : 0; lvTouched = true; live(); return; }
      if (t.dataset.vis != null) {
        let mask = 0; box.querySelectorAll('[data-vis]').forEach(e => { if (e.checked) mask |= 1 << +e.dataset.vis; });
        if (mask === ALL_TF) delete m.x.vis; else m.x.vis = mask | VIS2;
        live(); return;
      }
      if (key === 'dev') { const v = +t.value; if (v === 2) delete m.x.dev; else m.x.dev = v; live(); return; }
      if (key === 'fs') { const v = +t.value; if (v === 14) delete m.x.fs; else m.x.fs = v; live(); return; }
    };
    box.oninput = ev => {
      const t = ev.target;
      if (t.dataset.fo != null) { const v = +t.value; if (v === FO_DEF[m.n]) delete m.x.fo; else m.x.fo = v; const b = box.querySelector('[data-fov]'); if (b) b.textContent = v + '%'; live(); return; }
      if (t.dataset.o === 'text') { const v = String(t.value || '').slice(0, 200); if (v.trim()) m.x.text = v.trim(); else delete m.x.text; live(); return; }
      if (t.dataset.lvv != null) { const v = numIn(t.value), okv = isNum(v) && Math.abs(v) <= 100; t.classList.toggle('bad', !okv); if (okv) { rows[+t.dataset.lvv][0] = v; lvTouched = true; live(); } return; }
      if (t.dataset.pt != null) {
        const v = numIn(t.value), i = +t.dataset.pt, okv = isNum(v) && v > 0; t.classList.toggle('bad', !okv);
        if (okv) { const np = o.points.slice(0, def.pts).map(p => ({ timestamp: tsOfPoint(p), value: p.value })); np[i].value = v; if (def.multi && i === pathN(m, def) - 1) for (let j = i + 1; j < np.length; j++) np[j] = { ...np[i] }; setPoints(id, np); moved = true; refresh(id); }
      }
    };
    box.onkeydown = ev => { if (ev.key === 'Escape') { ev.stopPropagation(); close(false); } else if (ev.key === 'Enter' && ev.target.tagName !== 'TEXTAREA' && !ev.target.closest('button')) { ev.preventDefault(); close(true); } };
  }
  // متن: برگه‌ی کوچکِ خودِ نمودار (نه prompt مرورگر)
  function editText(id, fresh) {
    id = id || S.selected; const m = S.recs.get(id); if (!m || readOnly()) return;
    const box = $('ch-modal'); if (!box) return;
    const lab = tr('متن روی نمودار', 'Text on the chart');
    box.innerHTML = `<div class="ch-mcard" role="dialog" aria-label="${lab}"><label class="fl" for="ch-txt">${lab}</label>
      <textarea id="ch-txt" class="fi" rows="3" maxlength="200" dir="auto" placeholder="${tr('مثلاً: شکستِ مقاومت با حجم', 'e.g. Breakout above resistance on volume')}">${esc(m.x?.text || '')}</textarea>
      <div class="ch-mrow"><button type="button" class="btn btn-ghost" id="ch-tno">${tr('انصراف', 'Cancel')}</button><button type="button" class="btn btn-primary" id="ch-tok">${tr('ثبت', 'Ok')}</button></div></div>`;
    box.hidden = false;
    const ta = $('ch-txt'); setTimeout(() => ta?.focus(), 30);
    const close = ok => {
      const v = String(ta.value || '').trim().slice(0, 200);
      box.hidden = true; box.innerHTML = '';
      if (ok && v) { m.x = { ...(m.x || {}), text: v }; refresh(id); commit(); }
      else if (fresh && !m.x?.text) removeId(id);
      if (fresh && S.stay && T[m.n]?.text) setTimeout(() => startTool(m.n), 0);
    };
    $('ch-tok').onclick = () => close(true); $('ch-tno').onclick = () => close(false);
    ta.onkeydown = ev => { if (ev.key === 'Enter' && !ev.shiftKey) { ev.preventDefault(); close(true); } if (ev.key === 'Escape') { ev.stopPropagation(); close(false); } };
  }

  // ── فهرستِ شکل‌ها (Object Tree) ──
  function toggleTree() { const t = $('ch-tree'); if (!t) return; t.hidden = !t.hidden; paintTree(); paintTools(); }
  function paintTree() {
    const t = $('ch-tree'); if (!t || t.hidden) return;
    const ro = readOnly(), rows = [];
    for (const [id, m] of S.recs) {
      if (id === S.drawingId || T[m.n]?.transient) continue;
      const def = T[m.n], o = S.chart.getOverlayById(id), v = o?.points?.[0]?.value;
      rows.push(`<div class="ch-tri${S.selected === id ? ' on' : ''}${m.h || !visOn(m) ? ' off' : ''}" data-id="${id}"><button type="button" class="ch-trn" onclick="SCCHART.pickObj('${id}')"><span class="ch-tric" style="color:${m.c || def.color || C.blue}">${def.ic}</span><span><b>${esc(nm(def))}</b><small dir="ltr">${def.pad ? '' : esc(fmt(v))}${m.x?.text ? `, <span class="ch-utext" dir="auto">${esc(String(m.x.text).slice(0, 24))}</span>` : ''}</small></span></button>`
        + `<button type="button" class="ch-trb" title="${m.h ? tr('نمایش', 'Show') : tr('پنهان', 'Hide')}" aria-label="${tr('پنهان/نمایش', 'Hide/show')}" onclick="SCCHART.objHide('${id}')">${m.h ? ICON.eyeOff : ICON.eye}</button>`
        + (ro ? '' : `<button type="button" class="ch-trb" title="${m.k ? tr('باز کردنِ قفل', 'Unlock') : tr('قفل', 'Lock')}" aria-label="${tr('قفل', 'Lock')}" onclick="SCCHART.objLock('${id}')">${m.k ? ICON.lock : ICON.unlock}</button><button type="button" class="ch-trb del" title="${tr('حذف', 'Remove')}" aria-label="${tr('حذف', 'Remove')}" onclick="SCCHART.objDel('${id}')">${ICON.trash}</button>`) + '</div>');
    }
    t.innerHTML = `<div class="ch-flyh">${tr('شکل‌های ' + esc(S.coin), 'Object tree: ' + esc(S.coin))} <small>(${num(rows.length)})</small><button type="button" class="ch-x" aria-label="${tr('بستن', 'Close')}" onclick="SCCHART.tree()">${ICON.close}</button></div>`
      + (rows.length ? rows.reverse().join('') : `<div class="ch-pempty">${tr('هنوز شکلی رسم نشده.', 'No drawings yet.')}</div>`);
  }

  function shell() {
    const d = dirOf();
    return `<div class="ch-wrap" dir="${d}" data-theme="${S.theme === 'light' ? 'light' : 'dark'}">
      <div class="ch-head">
        <button type="button" class="ch-coin" id="ch-coinb" onclick="SCCHART.pick()" aria-label="${tr('انتخابِ نماد و منبع', 'Symbol search')}"><span id="ch-logo">${symLogo(S.coin)}</span><span class="ch-cname"><span class="ch-cl" dir="ltr"><b id="ch-coinname">${esc(S.coin)}</b><small id="ch-quote"></small></span><small class="ch-csrc" id="ch-csrc"></small></span>${ICON.chev}</button>
        <button type="button" class="ch-cmpb" id="ch-cmpb" onclick="SCCHART.compare()" title="${tr('مقایسه‌ی نماد', 'Compare symbol')}" aria-label="${tr('مقایسه‌ی نماد', 'Compare symbol')}" aria-pressed="false">${ICON.cmp}</button>
        <div class="ch-px" dir="ltr"><b id="ch-last">-</b><span id="ch-chg" class="ch-chg"></span></div>
        <div class="ch-srcs" id="ch-srcs" role="group" aria-label="${tr('منبعِ داده', 'Data source')}"><button type="button" class="on ch-srcb" id="ch-srcb" onclick="SCCHART.srcMenu(this)" aria-haspopup="true">${esc(srcName())}</button></div>
        <div class="ch-lang" id="ch-lang" role="group" aria-label="${tr('زبانِ نمودار', 'Chart language')}"><button type="button" data-l="fa" lang="fa" onclick="SCCHART.lang('fa')">فا</button><button type="button" data-l="en" lang="en" onclick="SCCHART.lang('en')">EN</button></div>
        <button type="button" class="ch-thm ch-layb" id="ch-layb" onclick="SCCHART.layMenu(this)" aria-haspopup="true"></button>
        <button type="button" class="ch-thm" id="ch-thm" onclick="SCCHART.theme()" aria-pressed="false"></button>
      </div>
      <div class="ch-bar">
        <div class="ch-tfs" id="ch-tfs" role="group" aria-label="${tr('تایم‌فریم', 'Time interval')}" dir="ltr"></div>
        <button type="button" class="ch-tfb" id="ch-tfb" onclick="SCCHART.tfMenu(this)" aria-haspopup="true"><b id="ch-tfl" dir="ltr">${tfOf(S.tf).l}</b>${ICON.chev}</button>
        <button type="button" class="ch-fullb ch-bb" id="ch-ctb" onclick="SCCHART.ctMenu(this)" aria-haspopup="true">${CT_IC[S.ct] || CT_IC.candle}</button>
        <button type="button" class="ch-indb" onclick="SCCHART.indMenu()" aria-haspopup="true">${ICON.ind}<span id="ch-indl">${tr('اندیکاتور', 'Indicators')}</span></button>
        <button type="button" class="ch-fullb ch-bb ch-alertb" id="ch-alertb" onclick="SCCHART.alert()"${readOnly() ? ' hidden' : ''}>${ICON.bell}</button>
        <button type="button" class="ch-fullb ch-bb ch-rpb" id="ch-rpb" onclick="SCCHART.replay()" aria-pressed="false">${ICON.replay}</button>
        <div class="ch-ur" id="ch-ur"${readOnly() ? ' hidden' : ''}><button type="button" class="ch-fullb ch-bb" id="ch-undo" onclick="SCCHART.undo()" disabled>${ICON.undo}</button><button type="button" class="ch-fullb ch-bb" id="ch-redo" onclick="SCCHART.redo()" disabled>${ICON.redo}</button></div>
        <button type="button" class="ch-fullb ch-bb" id="ch-cset" onclick="SCCHART.chartSettings()">${ICON.gear}</button>
        <button type="button" class="ch-fullb ch-bb" id="ch-shot" onclick="SCCHART.snapshot()">${ICON.camera}</button>
        <button type="button" class="ch-fullb" id="ch-full" onclick="SCCHART.max()" aria-pressed="false">${ICON.full}</button>
        <button type="button" class="ch-fullb ch-bb" id="ch-wlb" onclick="SCCHART.watchlist()" aria-pressed="false">${ICON.wl}</button>
      </div>
      <div class="ch-main" dir="ltr">
        <div class="ch-tb" id="ch-tools" role="toolbar" aria-label="${tr('ابزارهای رسم', 'Drawing tools')}"></div>
        <div class="ch-stage" id="ch-stage">
          <div class="ch-canvas" id="ch-canvas"></div>
          <button type="button" class="ch-auto on" id="ch-auto" onclick="SCCHART.auto()" aria-pressed="true">A</button>
          <button type="button" class="ch-auto ch-scl" id="ch-log" data-ys="log" onclick="SCCHART.scale('log')" aria-pressed="false">L</button>
          <button type="button" class="ch-auto ch-scl" id="ch-pct" data-ys="pct" onclick="SCCHART.scale('pct')" aria-pressed="false">%</button>
          <button type="button" class="ch-rt" id="ch-rt" onclick="SCCHART.realtime()" hidden>${ICON.rt}</button>
          <div class="ch-pad" id="ch-pad" hidden><canvas></canvas></div>
          <div class="ch-msg" id="ch-msg" hidden></div>
          <div class="ch-rpline" id="ch-rpline" hidden><span></span></div>
          <div class="ch-rp" id="ch-rp" dir="${d}" hidden></div>
          <div class="ch-hint" id="ch-hint" dir="${d}" hidden></div>
          <div class="ch-sel" id="ch-sel" dir="${d}" hidden></div>
          <div class="ch-fly" id="ch-fly" dir="${d}" hidden></div>
          <div class="ch-pop" id="ch-pop" dir="${d}" hidden></div>
          <div class="ch-ctx" id="ch-ctx" dir="${d}" hidden></div>
          <div class="ch-tree" id="ch-tree" dir="${d}" hidden></div>
          <div class="ch-indm" id="ch-indm" dir="${d}" hidden></div>
          <div class="ch-modal" id="ch-modal" dir="${d}" hidden></div>
        </div>
        <aside class="ch-wl" id="ch-wl" dir="${d}" hidden></aside>
      </div>
      <div class="ch-foot"><span id="ch-save" class="ch-save"></span><span id="ch-srcinfo"></span><button type="button" class="ch-clock" id="ch-clock" onclick="SCCHART.tzMenu(this)" aria-haspopup="true"></button></div>
    </div>`;
  }

  // ── اندیکاتورها ──
  const INDICATORS = [
    { id: 'VOL', t: 'حجم', en: 'Volume', main: false }, { id: 'MA', t: 'میانگینِ متحرک (MA)', en: 'Moving Average (MA)', main: true },
    { id: 'EMA', t: 'میانگینِ نمایی (EMA)', en: 'Exponential Moving Average (EMA)', main: true }, { id: 'BOLL', t: 'باندِ بولینگر', en: 'Bollinger Bands (BOLL)', main: true },
    { id: 'RSI', t: 'RSI', en: 'Relative Strength Index (RSI)', main: false }, { id: 'MACD', t: 'MACD', en: 'MACD', main: false },
    { id: 'STOCH', t: 'استوکاستیک', en: 'Stochastic', main: false }, { id: 'STOCHRSI', t: 'استوکاستیکِ RSI', en: 'Stochastic RSI', main: false },
    { id: 'VWAP', t: 'VWAP (میانگینِ وزنیِ حجمی)', en: 'VWAP', main: true }, { id: 'ST', t: 'سوپرترند', en: 'Supertrend', main: true },
    { id: 'ICHI', t: 'ابرِ ایچیموکو', en: 'Ichimoku Cloud', main: true }, { id: 'ATR', t: 'ATR (میانگینِ دامنه‌ی واقعی)', en: 'Average True Range (ATR)', main: false },
    { id: 'SAR', t: 'پارابولیک سار (SAR)', en: 'Parabolic SAR', main: true }, { id: 'KDJ', t: 'KDJ', en: 'KDJ', main: false },
    { id: 'CCI', t: 'CCI', en: 'Commodity Channel Index (CCI)', main: false }, { id: 'DMI', t: 'ADX / DMI', en: 'Directional Movement (DMI / ADX)', main: false },
    { id: 'OBV', t: 'OBV (حجمِ تعادلی)', en: 'On Balance Volume (OBV)', main: false }, { id: 'WR', t: 'ویلیامز %R', en: 'Williams %R', main: false },
    { id: 'AO', t: 'اسیلاتورِ شگفت‌انگیز (AO)', en: 'Awesome Oscillator (AO)', main: false }
  ];
  // دوره‌های پیش‌فرضِ KLineChart و برچسبِ هر عدد
  const IND_DEF = { VOL: [5, 10, 20], MA: [5, 10, 30, 60], EMA: [6, 12, 20], BOLL: [20, 2], RSI: [14], MACD: [12, 26, 9],
    SAR: [2, 2, 20], KDJ: [9, 3, 3], CCI: [20], DMI: [14, 6], OBV: [30], WR: [6, 10, 14], AO: [5, 34] };
  const indLabel = (name, i) => ({
    VOL: () => tr('میانگینِ حجمِ ' + fa(i + 1), 'Volume MA ' + (i + 1)), MA: () => tr('دوره‌ی MA ' + fa(i + 1), 'MA length ' + (i + 1)),
    EMA: () => tr('دوره‌ی EMA ' + fa(i + 1), 'EMA length ' + (i + 1)), RSI: () => tr('دوره‌ی RSI ' + fa(i + 1), 'RSI length ' + (i + 1)),
    BOLL: () => [tr('دوره', 'Length'), tr('ضریبِ انحرافِ معیار', 'StdDev multiplier')][i], MACD: () => [tr('میانگینِ سریع', 'Fast length'), tr('میانگینِ کند', 'Slow length'), tr('خطِ سیگنال', 'Signal smoothing')][i]
    , SAR: () => [tr('شروع (٪)', 'Start (%)'), tr('گام (٪)', 'Increment (%)'), tr('بیشینه (٪)', 'Max value (%)')][i],
    KDJ: () => [tr('دوره‌ی %K', '%K length'), tr('هموارسازیِ %K', '%K smoothing'), tr('هموارسازیِ %D', '%D smoothing')][i],
    DMI: () => [tr('دوره‌ی DI', 'DI length'), tr('هموارسازیِ ADX', 'ADX smoothing')][i], AO: () => [tr('میانگینِ سریع', 'Fast length'), tr('میانگینِ کند', 'Slow length')][i],
    CCI: () => tr('دوره', 'Length'), OBV: () => tr('میانگینِ OBV', 'OBV MA length'), WR: () => tr('دوره‌ی ' + fa(i + 1), 'Length ' + (i + 1))
  }[name] || (() => String(i + 1)))();
  // v26.56: نمونه‌ی دوم و سوم = «نام~۲»، «نام~۳» (هر کدام یک اندیکاتورِ ثبت‌شده‌ی جدا در KLineChart با همان محاسبه)
  const IND_COPIES = ['', '~2', '~3'];
  const baseOf = id => String(id || '').split('~')[0];
  const multiOk = b => b === 'RSI' || !!SPECS[b];   // اندیکاتورهای داخلیِ KLineChart (SAR، KDJ، …) قالبشان بیرون نمی‌آید ⇒ یک نمونه
  const indOk = id => { const b = baseOf(id); return INDICATORS.some(x => x.id === b) && (id === b || (multiOk(b) && IND_COPIES.slice(1).some(k => id === b + k))); };
  const copyTag = id => String(id).includes('~') ? ' #' + String(id).split('~')[1] : '';
  const indsOf = b => (S.store?.prefs?.ind || []).filter(n => baseOf(n) === b);
  const FIXED_N = new Set(['BOLL', 'MACD', 'SAR', 'KDJ', 'CCI', 'DMI', 'OBV', 'AO']);   // تعدادِ عددها ثابت؛ بقیه را می‌شود کم کرد (مثلاً فقط RSI ۱۴)
  function indParams(name) {
    const p = S.store?.prefs?.ip?.[name], d = IND_DEF[name];
    if (!d || !Array.isArray(p) || !p.length || p.length > d.length || (FIXED_N.has(name) && p.length !== d.length)) return null;
    return p.every((v, i) => isNum(v) && v > 0 && v <= 500 && (name === 'BOLL' && i === 1 ? v <= 10 : Number.isInteger(v))) ? p.slice() : null;
  }
  // ── RSI عینِ TradingView (v26.48): یک خطِ RSI (Wilder/RMA)، میانگینِ RSI (None/SMA/SMA+BB/EMA/RMA/WMA/VWMA)، باندهای ۷۰/۵۰/۳۰
  //    با پس‌زمینه، سایه‌ی اشباعِ خرید/فروش و واگراییِ معمولی (پیوت ۵/۵، فاصله‌ی ۵ تا ۶۰ کندل) — همان فرمولِ اسکریپتِ خودِ TradingView.
  const RSI_SRC = ['close', 'open', 'high', 'low', 'hl2', 'hlc3', 'ohlc4', 'hlcc4'];
  const RSI_PX = { close: k => k.close, open: k => k.open, high: k => k.high, low: k => k.low, hl2: k => (k.high + k.low) / 2,
    hlc3: k => (k.high + k.low + k.close) / 3, ohlc4: k => (k.open + k.high + k.low + k.close) / 4, hlcc4: k => (k.high + k.low + 2 * k.close) / 4 };
  const RSI_MT = [['none', 'هیچ', 'None'], ['SMA', 'SMA', 'SMA'], ['BB', 'SMA + باندِ بولینگر', 'SMA + Bollinger Bands'], ['EMA', 'EMA', 'EMA'],
    ['RMA', 'SMMA (RMA)', 'SMMA (RMA)'], ['WMA', 'WMA', 'WMA'], ['VWMA', 'VWMA', 'VWMA']];
  const rsiDefault = () => ({ n: 14, src: 'close', div: false, mt: 'SMA', ml: 14, bb: 2,
    rsi: { on: true, c: '#7E57C2', w: 1 }, ma: { on: true, c: '#FFEB3B', w: 1 },
    bbu: { on: true, c: '#4CAF50' }, bbl: { on: true, c: '#4CAF50' }, bbf: { on: true, c: '#4CAF50', a: 10 },
    bull: { on: true, c: '#4CAF50' }, bear: { on: true, c: '#FF5252' },
    up: { on: true, c: '#787B86', s: 1, v: 70 }, mid: { on: true, c: '#787B86', s: 1, v: 50, a: 50 }, lo: { on: true, c: '#787B86', s: 1, v: 30 },
    bg: { on: true, c: '#7E57C2', a: 10 }, ob: { on: true, c: '#4CAF50' }, os: { on: true, c: '#FF5252' } });
  function rsiCfg(raw) {
    const d = rsiDefault(), int = (v, lo, hi) => Number.isInteger(v) && v >= lo && v <= hi;
    if (Array.isArray(raw)) { if (int(raw[0], 1, 500)) d.n = raw[0]; return d; }   // پیش از v26.48: آرایه‌ی دوره‌ها ⇒ اولی = طولِ RSI
    if (!raw || typeof raw !== 'object') return d;
    if (int(raw.n, 1, 500)) d.n = raw.n;
    if (RSI_SRC.includes(raw.src)) d.src = raw.src;
    if (typeof raw.div === 'boolean') d.div = raw.div;
    if (RSI_MT.some(m => m[0] === raw.mt)) d.mt = raw.mt;
    if (int(raw.ml, 1, 500)) d.ml = raw.ml;
    if (isNum(raw.bb) && raw.bb >= 0.001 && raw.bb <= 50) d.bb = raw.bb;
    for (const k of Object.keys(d)) {
      const a = d[k], b = raw[k]; if (!a || typeof a !== 'object' || !b || typeof b !== 'object') continue;
      if (typeof b.on === 'boolean') a.on = b.on;
      if (/^#[0-9A-Fa-f]{6}$/.test(b.c || '')) a.c = b.c;
      if ('w' in a && [1, 2, 3, 4].includes(b.w)) a.w = b.w;
      if ('s' in a && [0, 1, 2].includes(b.s)) a.s = b.s;
      if ('v' in a && isNum(b.v) && b.v >= 0 && b.v <= 100) a.v = b.v;
      if ('a' in a && int(b.a, 0, 100)) a.a = b.a;
    }
    return d;
  }
  function rsiDiff(c) {   // فقط چیزی که با پیش‌فرض فرق دارد ذخیره می‌شود
    const d = rsiDefault(), out = {};
    for (const k of Object.keys(d)) {
      if (typeof d[k] !== 'object') { if (c[k] !== d[k]) out[k] = c[k]; continue; }
      const o = {}; for (const f of Object.keys(d[k])) if (c[k][f] !== d[k][f]) o[f] = c[k][f];
      if (Object.keys(o).length) out[k] = o;
    }
    return Object.keys(out).length ? out : null;
  }
  const rsiMtName = (mt, en) => { const m = RSI_MT.find(x => x[0] === mt) || RSI_MT[0]; return en ? m[2] : tr(m[1], m[2]); };
  const rsiSum = (id = 'RSI') => { const c = rsiCfg(S.store?.prefs?.ip?.[id]); return `${c.n} ${c.src}` + (c.mt === 'none' ? '' : `, ${c.mt === 'BB' ? 'SMA+BB' : c.mt} ${c.ml}`); };
  const rsiCreate = (id = 'RSI') => { const c = rsiCfg(S.store?.prefs?.ip?.[id]); return { name: id, calcParams: [c.n], extendData: c }; };
  // سری‌ها مثلِ Pine: ta.rma / ta.ema با SMA شروع می‌شوند؛ ta.stdev با انحرافِ معیارِ جامعه
  function rsiOf(src, n) {
    const N = src.length, out = new Array(N).fill(null);
    let up = 0, dn = 0;
    for (let i = 1; i < N; i++) {
      const ch = src[i] - src[i - 1], u = ch > 0 ? ch : 0, d = ch < 0 ? -ch : 0;
      if (i <= n) { up += u; dn += d; if (i < n) continue; up /= n; dn /= n; }
      else { up = (up * (n - 1) + u) / n; dn = (dn * (n - 1) + d) / n; }
      out[i] = dn === 0 ? 100 : up === 0 ? 0 : 100 - 100 / (1 + up / dn);
    }
    return out;
  }
  function maOf(v, len, type, vol) {
    const N = v.length, out = new Array(N).fill(null), f = v.findIndex(x => x != null);
    if (f < 0) return out;
    if (type === 'SMA' || type === 'BB') { let s = 0; for (let i = f; i < N; i++) { s += v[i]; if (i - f >= len) s -= v[i - len]; if (i - f >= len - 1) out[i] = s / len; } }
    else if (type === 'EMA' || type === 'RMA') {
      const a = type === 'EMA' ? 2 / (len + 1) : 1 / len; let s = 0, e = null;
      for (let i = f; i < N; i++) { if (e == null) { s += v[i]; if (i - f < len - 1) continue; e = s / len; } else e = a * v[i] + (1 - a) * e; out[i] = e; }
    } else if (type === 'WMA') {
      const W = len * (len + 1) / 2;
      for (let i = f + len - 1; i < N; i++) { let s = 0; for (let j = 0; j < len; j++) s += v[i - j] * (len - j); out[i] = s / W; }
    } else if (type === 'VWMA') {
      let a = 0, b = 0;
      for (let i = f; i < N; i++) {
        const w = vol[i] || 0; a += v[i] * w; b += w;
        if (i - f >= len) { const w0 = vol[i - len] || 0; a -= v[i - len] * w0; b -= w0; }
        if (i - f >= len - 1) out[i] = b > 0 ? a / b : null;
      }
    }
    return out;
  }
  function rsiCalc(list, ind) {
    const c = rsiCfg(ind.extendData), N = list.length;
    const rsi = rsiOf(list.map(RSI_PX[c.src]), c.n);
    const ma = c.mt === 'none' ? null : maOf(rsi, c.ml, c.mt, list.map(k => k.volume));
    const res = new Array(N);
    for (let i = 0; i < N; i++) {
      const r = {};
      if (rsi[i] != null) r.rsi = rsi[i];
      if (ma && ma[i] != null) {
        r.ma = ma[i];
        if (c.mt === 'BB') { let q = 0; for (let j = i - c.ml + 1; j <= i; j++) q += (rsi[j] - ma[i]) ** 2; const sd = Math.sqrt(q / c.ml) * c.bb; r.bbu = ma[i] + sd; r.bbl = ma[i] - sd; }
      }
      if (c.up.on) r.up = c.up.v;   // مثلِ TradingView: مقیاسِ خودکار باندها را هم در بر می‌گیرد
      if (c.lo.on) r.lo = c.lo.v;
      res[i] = r;
    }
    if (c.div) {   // واگراییِ معمولی: RSI کفِ بالاتر + قیمت کفِ پایین‌تر (صعودی) / برعکس (نزولی)
      const L = 5, R = 5; let pl = -1, ph = -1;
      for (let j = L; j + R < N; j++) {
        const v = rsi[j]; if (v == null || rsi[j - L] == null) continue;
        let isL = true, isH = true;
        for (let k = 1; k <= L; k++) { const a = rsi[j - k]; if (!(v < a)) isL = false; if (!(v > a)) isH = false; }
        for (let k = 1; k <= R; k++) { const a = rsi[j + k]; if (!(v <= a)) isL = false; if (!(v >= a)) isH = false; }
        if (isL) { const g = j - pl - 1; if (pl >= 0 && g >= 5 && g <= 60 && v > rsi[pl] && list[j].low < list[pl].low) res[j].bull = pl; pl = j; }
        if (isH) { const g = j - ph - 1; if (ph >= 0 && g >= 5 && g <= 60 && v < rsi[ph] && list[j].high > list[ph].high) res[j].bear = ph; ph = j; }
      }
    }
    return res;
  }
  function rsiDraw({ ctx, indicator, visibleRange, bounding, xAxis, yAxis }) {
    const c = indicator.extendData || rsiDefault(), r = indicator.result || [];
    if (!r.length) return true;
    const W = bounding.width, H = bounding.height, X = i => xAxis.convertToPixel(i), Y = v => yAxis.convertToPixel(v);
    const a = Math.max(0, Math.floor(visibleRange.from) - 1), b = Math.min(r.length - 1, Math.ceil(visibleRange.to) + 1);
    ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.clip();
    const runs = (key, fn) => { let s = -1; for (let i = a; i <= b + 1; i++) { const ok = i <= b && r[i]?.[key] != null; if (ok && s < 0) s = i; else if (!ok && s >= 0) { fn(s, i - 1); s = -1; } } };
    const area = (key, base) => { ctx.beginPath(); runs(key, (s, e) => { ctx.moveTo(X(s), Y(base)); for (let i = s; i <= e; i++) ctx.lineTo(X(i), Y(r[i][key])); ctx.lineTo(X(e), Y(base)); ctx.closePath(); }); };
    const line = (key, col, w) => { ctx.strokeStyle = col; ctx.lineWidth = w; ctx.setLineDash([]); ctx.lineJoin = 'round'; ctx.beginPath(); runs(key, (s, e) => { ctx.moveTo(X(s), Y(r[s][key])); for (let i = s + 1; i <= e; i++) ctx.lineTo(X(i), Y(r[i][key])); }); ctx.stroke(); };
    // ۱) پس‌زمینه‌ی بینِ باندِ بالا و پایین
    if (c.bg.on && c.bg.a > 0) { const y1 = Y(c.up.v), y2 = Y(c.lo.v); ctx.fillStyle = hexA(c.bg.c, c.bg.a / 100); ctx.fillRect(0, Math.min(y1, y2), W, Math.abs(y2 - y1)); }
    // ۲) پس‌زمینه‌ی باندهای بولینگر
    if (c.mt === 'BB' && c.bbf.on && c.bbf.a > 0) {
      ctx.beginPath();
      runs('bbu', (s, e) => { ctx.moveTo(X(s), Y(r[s].bbu)); for (let i = s + 1; i <= e; i++) ctx.lineTo(X(i), Y(r[i].bbu)); for (let i = e; i >= s; i--) ctx.lineTo(X(i), Y(r[i].bbl)); ctx.closePath(); });
      ctx.fillStyle = hexA(c.bbf.c, c.bbf.a / 100); ctx.fill();
    }
    // ۳) سایه‌ی اشباعِ خرید (بالای باندِ بالا) و فروش (زیرِ باندِ پایین): از لبه‌ی باند شفاف تا ۱۰۰ / ۰ پررنگ
    const grad = (o, edge, far) => {
      const ye = Y(edge), yf = Y(far); if (!o.on || Math.abs(ye - yf) < 1) return;
      ctx.save(); ctx.beginPath(); if (far > edge) ctx.rect(0, 0, W, ye); else ctx.rect(0, ye, W, H - ye); ctx.clip();
      const g = ctx.createLinearGradient(0, yf, 0, ye); g.addColorStop(0, hexA(o.c, 1)); g.addColorStop(1, hexA(o.c, 0));
      area('rsi', edge); ctx.fillStyle = g; ctx.fill(); ctx.restore();
    };
    grad(c.ob, c.up.v, 100); grad(c.os, c.lo.v, 0);
    // ۴) باندها
    for (const o of [c.up, c.mid, c.lo]) {
      if (!o.on) continue;
      const y = Math.round(Y(o.v)) + 0.5;
      ctx.strokeStyle = hexA(o.c, (o.a ?? 100) / 100); ctx.lineWidth = 1; ctx.setLineDash(o.s === 1 ? [4, 4] : o.s === 2 ? [1, 3] : []);
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
    }
    // ۵) خط‌ها: بولینگر، میانگین، خودِ RSI روی همه
    if (c.mt === 'BB') { if (c.bbu.on) line('bbu', c.bbu.c, 1); if (c.bbl.on) line('bbl', c.bbl.c, 1); }
    if (c.mt !== 'none' && c.ma.on) line('ma', c.ma.c, c.ma.w);
    if (c.rsi.on) line('rsi', c.rsi.c, c.rsi.w);
    // ۶) واگرایی: خط بینِ دو کف/سقفِ RSI و برچسبِ «صعودی / نزولی» (مثلِ TradingView: Bull / Bear)
    if (c.div) {
      const tag = (x, y, txt, col, below) => {
        ctx.font = `600 11px ${SANS}`; const w = ctx.measureText(txt).width + 12, h = 18, t = 5, by = below ? y + t : y - t - h;
        ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - t, below ? y + t : y - t); ctx.lineTo(x + t, below ? y + t : y - t); ctx.closePath(); ctx.fill();
        ctx.beginPath(); if (ctx.roundRect) ctx.roundRect(x - w / 2, by, w, h, 3); else ctx.rect(x - w / 2, by, w, h); ctx.fill();
        ctx.fillStyle = ink(col); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(txt, x, by + h / 2 + 0.5);
      };
      ctx.setLineDash([]); ctx.lineWidth = 2;
      for (let j = a; j < Math.min(r.length, b + 62); j++) {
        const d = r[j]; if (!d) continue;
        for (const [key, o, below] of [['bull', c.bull, true], ['bear', c.bear, false]]) {
          const p = d[key]; if (p == null || !o.on || p > b || r[p]?.rsi == null) continue;
          const x2 = X(j), y2 = Y(d.rsi);
          ctx.strokeStyle = o.c; ctx.beginPath(); ctx.moveTo(X(p), Y(r[p].rsi)); ctx.lineTo(x2, y2); ctx.stroke();
          tag(x2, y2, below ? tr('صعودی', 'Bull') : tr('نزولی', 'Bear'), o.c, below);
        }
      }
    }
    ctx.restore();
    return true;   // همه را خودمان کشیدیم
  }
  function rsiTip({ indicator, crosshair }) {
    const c = indicator.extendData || rsiDefault(), r = indicator.result || [];
    const i = isNum(crosshair?.dataIndex) ? crosshair.dataIndex : r.length - 1, d = r[i] || {}, vals = [];
    const put = (on, v, col) => { if (on) vals.push({ title: '', value: { text: isNum(v) ? v : '∅', color: col } }); };
    put(c.rsi.on, d.rsi, c.rsi.c);
    if (c.mt !== 'none') put(c.ma.on, d.ma, c.ma.c);
    if (c.mt === 'BB') { put(c.bbu.on, d.bbu, c.bbu.c); put(c.bbl.on, d.bbl, c.bbl.c); }
    return { name: 'RSI', calcParamsText: ` ${c.n} ${c.src}` + (c.mt === 'none' ? '' : ` ${rsiMtName(c.mt, true)} ${c.ml}` + (c.mt === 'BB' ? ` ${c.bb}` : '')), values: vals };
  }
  function registerRSI(kc) {
    for (const k of IND_COPIES) kc.registerIndicator({ name: 'RSI' + k, shortName: 'RSI', precision: 2, calcParams: [14],
      figures: ['rsi', 'ma', 'bbu', 'bbl', 'up', 'lo'].map(key => ({ key, type: 'line' })),
      calc: rsiCalc, draw: rsiDraw, createTooltipDataSource: rsiTip });
  }
  // پنجره‌ی تنظیماتِ RSI مثلِ TradingView: «ورودی‌ها» و «ظاهر»، پیش‌نمایشِ زنده، انصراف = برگشت
  function openRSISettings(rid = 'RSI') {
    const box = $('ch-modal'); if (!box || readOnly()) return;
    $('ch-indm').hidden = true; closePop(); closeCtx();
    const orig = rsiCfg(S.store.prefs.ip?.[rid]), bad = new Set();
    let c = rsiCfg(S.store.prefs.ip?.[rid]), cur = 'in', palFor = null;
    const apply = cfg => { const id = S.panes[rid]; if (id && S.chart) S.chart.overrideIndicator({ name: rid, calcParams: [cfg.n], extendData: JSON.parse(JSON.stringify(cfg)) }, id); };
    const sw = key => `<button type="button" class="chs-sw" data-sw="${key}" style="--c:${c[key].c}" title="${tr('رنگ', 'Color')}" aria-label="${tr('رنگ', 'Color')}"></button>`;
    const seg = (key, f, vals) => `<div class="chs-seg" role="group" data-seg="${key}.${f}">${vals.map(([v, inner, t]) => `<button type="button" data-v="${v}" class="${v === c[key][f] ? 'on' : ''}" title="${esc(t)}" aria-label="${esc(t)}" aria-pressed="${v === c[key][f]}">${inner}</button>`).join('')}</div>`;
    const wSeg = key => seg(key, 'w', [1, 2, 3, 4].map(w => [w, WIDTH_IC(w), w + 'px']));
    const sSeg = key => seg(key, 's', [[0, STYLE_IC(0), tr('پیوسته', 'Solid')], [1, STYLE_IC(1), tr('خط‌چین', 'Dashed')], [2, STYLE_IC(2), tr('نقطه‌چین', 'Dotted')]]);
    const op = key => `<input class="chs-rng" type="range" dir="ltr" min="0" max="100" step="1" value="${c[key].a}" data-a="${key}" aria-label="${tr('شفافیت', 'Opacity')}"><b class="chs-pv" dir="ltr" data-av="${key}">${c[key].a}%</b>`;
    const num = (key, v, lab, dis) => `<input class="fi chs-in" dir="ltr" inputmode="decimal" data-n="${key}" value="${v}" aria-label="${esc(lab)}"${dis ? ' disabled' : ''}>`;
    const row = (lab, ctl) => `<div class="chs-r"><span class="chs-l">${lab}</span>${ctl}</div>`;
    const sel = (key, opts) => `<select class="fi chs-in" data-sel="${key}" aria-label="${esc(key)}">${opts.map(([v, t]) => `<option value="${v}"${v === c[key] ? ' selected' : ''}>${esc(t)}</option>`).join('')}</select>`;
    const sRow = (key, lab, extra = '') => `<div class="chs-r chs-rc"><label class="chs-ck"><input type="checkbox" data-on="${key}"${c[key].on ? ' checked' : ''}><span>${lab}</span></label><div class="chs-c">${sw(key)}${extra}</div></div>`;
    const bandIn = key => `<input class="chs-lvv chs-bv" dir="ltr" inputmode="decimal" data-n="${key}.v" value="${c[key].v}" aria-label="${tr('مقدار', 'Value')}">`;
    const inPanel = () => `<div class="chs-h">${tr('تنظیماتِ RSI', 'RSI Settings')}</div>`
      + row(tr('طولِ RSI', 'RSI Length'), num('n', c.n, 'RSI Length'))
      + row(tr('منبع', 'Source'), sel('src', RSI_SRC.map(x => [x, x])))
      + `<div class="chs-r chs-rc"><label class="chs-ck"><input type="checkbox" data-ck="div"${c.div ? ' checked' : ''}><span>${tr('محاسبه‌ی واگرایی', 'Calculate Divergence')}</span></label></div>`
      + `<div class="chs-h">${tr('هموارسازی (میانگینِ RSI)', 'Smoothing')}</div>`
      + row(tr('نوع', 'Type'), sel('mt', RSI_MT.map(m => [m[0], tr(m[1], m[2])])))
      + row(tr('طول', 'Length'), num('ml', c.ml, 'MA Length', c.mt === 'none'))
      + row(tr('ضریبِ انحرافِ معیار (بولینگر)', 'BB StdDev'), num('bb', c.bb, 'BB StdDev', c.mt !== 'BB'));
    const stPanel = () => sRow('rsi', 'RSI', wSeg('rsi'))
      + (c.mt === 'none' ? '' : sRow('ma', tr('میانگینِ RSI', 'RSI-based MA'), wSeg('ma')))
      + (c.mt === 'BB' ? sRow('bbu', tr('باندِ بالای بولینگر', 'Upper Bollinger Band')) + sRow('bbl', tr('باندِ پایینِ بولینگر', 'Lower Bollinger Band')) + sRow('bbf', tr('پس‌زمینه‌ی بولینگر', 'Bollinger Bands Background Fill'), op('bbf')) : '')
      + (c.div ? sRow('bull', tr('واگراییِ صعودی', 'Regular Bullish')) + sRow('bear', tr('واگراییِ نزولی', 'Regular Bearish')) : '')
      + `<div class="chs-h">${tr('باندها', 'Bands')}</div>`
      + sRow('up', tr('باندِ بالا (اشباعِ خرید)', 'RSI Upper Band'), sSeg('up') + bandIn('up'))
      + sRow('mid', tr('باندِ میانی', 'RSI Middle Band'), sSeg('mid') + bandIn('mid'))
      + sRow('lo', tr('باندِ پایین (اشباعِ فروش)', 'RSI Lower Band'), sSeg('lo') + bandIn('lo'))
      + sRow('bg', tr('پس‌زمینه‌ی بینِ باندها', 'RSI Background Fill'), op('bg'))
      + sRow('ob', tr('سایه‌ی اشباعِ خرید', 'Overbought Gradient Fill'))
      + sRow('os', tr('سایه‌ی اشباعِ فروش', 'Oversold Gradient Fill'));
    const TABS = [['in', tr('ورودی‌ها', 'Inputs')], ['st', tr('ظاهر', 'Style')]];
    function render() {
      bad.clear();
      box.innerHTML = `<div class="ch-mcard ch-set chs" role="dialog" aria-label="${esc(tr('تنظیماتِ RSI', 'RSI settings'))}">`
        + `<div class="chs-top"><b>${esc(tr('شاخصِ قدرتِ نسبی (RSI)', 'Relative Strength Index') + copyTag(rid))}</b><button type="button" class="chs-x" id="chs-x" aria-label="${tr('بستن', 'Close')}">${ICON.close}</button></div>`
        + `<div class="chs-tabs" role="tablist">${TABS.map(([k, t]) => `<button type="button" role="tab" data-tab="${k}" class="${k === cur ? 'on' : ''}" aria-selected="${k === cur}">${t}</button>`).join('')}</div>`
        + `<div class="chs-body"><div class="chs-p" data-p="in"${cur === 'in' ? '' : ' hidden'}>${inPanel()}</div><div class="chs-p" data-p="st"${cur === 'st' ? '' : ' hidden'}>${stPanel()}</div>`
        + `<div class="ch-merr" id="ch-ierr" hidden></div><div class="chs-pal" id="chs-pal" hidden></div></div>`
        + `<div class="chs-foot"><button type="button" class="btn btn-ghost ch-sdef" id="ch-idef">${tr('بازگشت به پیش‌فرض', 'Reset to default')}</button>`
        + `<button type="button" class="btn btn-ghost" id="ch-ino">${tr('انصراف', 'Cancel')}</button><button type="button" class="btn btn-primary" id="ch-iok">${tr('ثبت', 'Ok')}</button></div></div>`;
      box.hidden = false; palFor = null;
    }
    const showTab = k => { cur = k; box.querySelectorAll('[data-tab]').forEach(b => { const on = b.dataset.tab === k; b.classList.toggle('on', on); b.setAttribute('aria-selected', on); }); box.querySelectorAll('[data-p]').forEach(p => { p.hidden = p.dataset.p !== k; }); const p = $('chs-pal'); if (p) p.hidden = true; palFor = null; };
    function openPal(key, el) {
      const pal = $('chs-pal'), body = box.querySelector('.chs-body'); if (!pal || !body) return;
      if (palFor === key && !pal.hidden) { pal.hidden = true; palFor = null; return; }
      palFor = key; const now = String(c[key].c).toUpperCase();
      pal.innerHTML = palHTML(now);
      pal.hidden = false;
      const br = body.getBoundingClientRect(), er = el.getBoundingClientRect();
      pal.style.top = (er.bottom - br.top + body.scrollTop + 4) + 'px';
      pal.style.left = clamp(er.left - br.left, 4, Math.max(4, br.width - pal.offsetWidth - 4)) + 'px';
    }
    const close = ok => {
      if (ok) { const d = rsiDiff(c), all = { ...(S.store.prefs.ip || {}) }; if (d) all[rid] = d; else delete all[rid]; S.store.prefs.ip = all; apply(c); scheduleSave(); }
      else apply(orig);
      box.hidden = true; box.innerHTML = ''; box.onclick = box.oninput = box.onchange = box.onkeydown = null;
    };
    render();
    box.onclick = ev => {
      const t = ev.target;
      if (t === box) { close(false); return; }   // کلیک روی پس‌زمینه‌ی تیره = انصراف
      const tabB = t.closest('[data-tab]'); if (tabB) { showTab(tabB.dataset.tab); return; }
      const swB = t.closest('[data-sw]'); if (swB) { openPal(swB.dataset.sw, swB); return; }
      const pc = t.closest('[data-pc]');
      if (pc && palFor) { c[palFor].c = pc.dataset.pc; box.querySelector(`[data-sw="${palFor}"]`)?.style.setProperty('--c', pc.dataset.pc); $('chs-pal').hidden = true; palFor = null; apply(c); return; }
      if (!t.closest('#chs-pal')) { const p = $('chs-pal'); if (p) p.hidden = true; palFor = null; }
      const sg = t.closest('.chs-seg button');
      if (sg) {
        const [key, f] = sg.parentElement.dataset.seg.split('.'); c[key][f] = +sg.dataset.v;
        sg.parentElement.querySelectorAll('button').forEach(b => { const on = b === sg; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
        apply(c); return;
      }
      if (t.id === 'ch-idef') { c = rsiDefault(); render(); apply(c); return; }
      if (t.id === 'ch-iok') {
        if (bad.size) {
          const e = $('ch-ierr'); e.textContent = tr('عددِ نادرست: طول‌ها عددِ صحیح از ۱ تا ۵۰۰، ضریبِ بولینگر تا ۵۰ و باندها از ۰ تا ۱۰۰.', 'Invalid value: lengths are whole numbers 1–500, BB StdDev up to 50, bands 0–100.');
          e.hidden = false; const first = box.querySelector('.bad'), p = first?.closest('[data-p]'); if (p && p.dataset.p !== cur) showTab(p.dataset.p); first?.focus(); return;
        }
        close(true); return;
      }
      if (t.id === 'ch-ino' || t.closest('#chs-x')) { close(false); return; }
    };
    const LIM = { n: [1, 500, true], ml: [1, 500, true], bb: [0.001, 50, false] };
    box.oninput = ev => {
      const t = ev.target;
      if (t.dataset.a) { const k = t.dataset.a, v = +t.value; c[k].a = v; const b = box.querySelector(`[data-av="${k}"]`); if (b) b.textContent = v + '%'; apply(c); return; }
      if (!t.dataset.n) return;
      const key = t.dataset.n, v = numIn(t.value); let okv;
      if (key.endsWith('.v')) { okv = isNum(v) && v >= 0 && v <= 100; if (okv) c[key.slice(0, -2)].v = v; }
      else { const [lo, hi, int] = LIM[key]; okv = isNum(v) && v >= lo && v <= hi && (!int || Number.isInteger(v)); if (okv) c[key] = v; }
      t.classList.toggle('bad', !okv); if (okv) bad.delete(key); else bad.add(key);
      if (okv) { if (!bad.size) $('ch-ierr').hidden = true; apply(c); }
    };
    box.onchange = ev => {
      const t = ev.target;
      if (t.dataset.on) { c[t.dataset.on].on = t.checked; apply(c); return; }
      if (t.dataset.ck === 'div') { c.div = t.checked; apply(c); render(); return; }
      if (t.dataset.sel) { c[t.dataset.sel] = t.value; apply(c); if (t.dataset.sel === 'mt') render(); }
    };
    box.onkeydown = ev => { if (ev.key === 'Escape') { ev.stopPropagation(); close(false); } };
  }
  // ── v26.51: اندیکاتورها عینِ TradingView با یک چارچوبِ مشترک (مثلِ RSI در v26.48): فرمولِ Pine، رنگ و سبکِ پیش‌فرضِ TradingView،
  //    پنجره‌ی «ورودی‌ها / ظاهر» با پیش‌نمایشِ زنده، ذخیره‌ی فقط تفاوت با پیش‌فرض در prefs.ip[name] (آرایه‌ی قدیمی = دوره‌ها).
  //    ردیف‌ها: int/num/src/sel/bool (ورودی)، line/band/fill/hist4/mline (ظاهر). همه را خودمان می‌کشیم (draw ⇒ true).
  const TVC = { blue: '#2962FF', orange: '#FF6D00', red: '#F23645', green: '#089981', gray: '#787B86', pink: '#E91E63', purple: '#9C27B0', teal: '#26A69A', yellow: '#FFEB3B' };
  const MA_T = [['SMA', 'SMA', 'SMA'], ['EMA', 'EMA', 'EMA'], ['RMA', 'SMMA (RMA)', 'SMMA (RMA)'], ['WMA', 'WMA', 'WMA'], ['VWMA', 'VWMA', 'VWMA']];
  const srcSeries = (list, src) => list.map(RSI_PX[src] || RSI_PX.close);
  // ابزارهای سری (null = هنوز نیست)
  const hi = (v, i, n) => { let m = -Infinity; for (let j = i - n + 1; j <= i; j++) if (v[j] > m) m = v[j]; return m; };
  const lo = (v, i, n) => { let m = Infinity; for (let j = i - n + 1; j <= i; j++) if (v[j] < m) m = v[j]; return m; };
  function stdevAt(v, i, n, mean) { let q = 0; for (let j = i - n + 1; j <= i; j++) q += (v[j] - mean) ** 2; return Math.sqrt(q / n); }
  function trueRange(list) { return list.map((k, i) => i ? Math.max(k.high - k.low, Math.abs(k.high - list[i - 1].close), Math.abs(k.low - list[i - 1].close)) : k.high - k.low); }
  const line = (key, fa, en, c, w = 1) => ({ k: key, t: 'line', fa, en, def: { on: true, c, w } });
  const band = (key, fa, en, v, a = 100, s = 1) => ({ k: key, t: 'band', fa, en, def: { on: true, c: TVC.gray, s, v, a } });
  const fill = (key, fa, en, c, a) => ({ k: key, t: 'fill', fa, en, def: { on: true, c, a } });
  const int = (k, fa, en, d, min = 1, max = 500) => ({ k, t: 'int', fa, en, d, min, max });
  const SPECS = {
    MACD: { sub: true, prec: 4,
      inputs: [int('fast', 'طولِ سریع', 'Fast Length', 12), int('slow', 'طولِ کند', 'Slow Length', 26), { k: 'src', t: 'src', d: 'close' }, int('sig', 'هموارسازیِ سیگنال', 'Signal Smoothing', 9, 1, 50),
        { k: 'omt', t: 'sel', fa: 'نوعِ میانگینِ اسیلاتور', en: 'Oscillator MA Type', d: 'EMA', opts: [['EMA', 'EMA', 'EMA'], ['SMA', 'SMA', 'SMA']] },
        { k: 'smt', t: 'sel', fa: 'نوعِ میانگینِ سیگنال', en: 'Signal Line MA Type', d: 'EMA', opts: [['EMA', 'EMA', 'EMA'], ['SMA', 'SMA', 'SMA']] }],
      style: [{ k: 'hist', t: 'hist4', fa: 'هیستوگرام', en: 'Histogram', def: { on: true, c1: '#26A69A', c2: '#B2DFDB', c3: '#FFCDD2', c4: '#FF5252' } },
        line('macd', 'MACD', 'MACD', TVC.blue), line('signal', 'خطِ سیگنال', 'Signal line', TVC.orange), band('zero', 'خطِ صفر', 'Zero Line', 0, 50, 0)],
      legacy: (a, c) => { [c.fast, c.slow, c.sig] = [a[0] ?? c.fast, a[1] ?? c.slow, a[2] ?? c.sig]; },
      label: c => `${c.fast} ${c.slow} ${c.src} ${c.sig}`,
      calc(list, c) {
        const v = srcSeries(list, c.src), f = maOf(v, c.fast, c.omt), s = maOf(v, c.slow, c.omt);
        const m = v.map((_, i) => f[i] != null && s[i] != null ? f[i] - s[i] : null), sg = maOf(m, c.sig, c.smt);
        return v.map((_, i) => { const r = {}; if (m[i] != null) r.macd = m[i]; if (sg[i] != null) { r.signal = sg[i]; r.hist = m[i] - sg[i]; } if (c.zero.on) r.zero = 0; return r; });
      },
      draw(g, c) {
        if (c.hist.on) g.hist('hist', (i, v) => { const p = g.r[i - 1]?.hist; return v >= 0 ? (p == null || p < v ? c.hist.c1 : c.hist.c2) : (p == null || p > v ? c.hist.c3 : c.hist.c4); });
        g.band(c.zero); g.lineOf('macd', c.macd); g.lineOf('signal', c.signal);
      },
      tip: c => [['hist', c.hist.on && c.hist.c1], ['macd', c.macd.on && c.macd.c], ['signal', c.signal.on && c.signal.c]]
    },
    STOCH: { sub: true, prec: 2, t: ['استوکاستیک', 'Stochastic'],
      inputs: [int('k', 'طولِ %K', '%K Length', 14), int('ks', 'هموارسازیِ %K', '%K Smoothing', 1, 1, 50), int('ds', 'هموارسازیِ %D', '%D Smoothing', 3, 1, 50)],
      style: [line('pk', '%K', '%K', TVC.blue), line('pd', '%D', '%D', TVC.orange), band('up', 'باندِ بالا', 'Upper Band', 80), band('mid', 'باندِ میانی', 'Middle Band', 50, 50), band('lo', 'باندِ پایین', 'Lower Band', 20),
        fill('bg', 'پس‌زمینه', 'Background', '#2196F3', 10)],
      label: c => `${c.k} ${c.ks} ${c.ds}`,
      calc(list, c) {
        const H = list.map(k => k.high), L = list.map(k => k.low), raw = list.map((k, i) => { if (i < c.k - 1) return null; const h = hi(H, i, c.k), l = lo(L, i, c.k); return h > l ? 100 * (k.close - l) / (h - l) : 50; });
        const K = maOf(raw, c.ks, 'SMA'), D = maOf(K, c.ds, 'SMA');
        return list.map((_, i) => { const r = { up: c.up.v, lo: c.lo.v }; if (K[i] != null) r.pk = K[i]; if (D[i] != null) r.pd = D[i]; return r; });
      },
      draw(g, c) { if (c.bg.on) g.fillBand(c.up.v, c.lo.v, c.bg); g.band(c.up); g.band(c.mid); g.band(c.lo); g.lineOf('pd', c.pd); g.lineOf('pk', c.pk); },
      tip: c => [['pk', c.pk.on && c.pk.c], ['pd', c.pd.on && c.pd.c]]
    },
    STOCHRSI: { sub: true, prec: 2, t: ['استوکاستیکِ RSI', 'Stochastic RSI'],
      inputs: [int('k', 'K', 'K', 3, 1, 50), int('d', 'D', 'D', 3, 1, 50), int('rl', 'طولِ RSI', 'RSI Length', 14), int('sl', 'طولِ استوکاستیک', 'Stochastic Length', 14), { k: 'src', t: 'src', d: 'close' }],
      style: [line('pk', 'K', 'K', TVC.blue), line('pd', 'D', 'D', TVC.orange), band('up', 'باندِ بالا', 'Upper Band', 80), band('mid', 'باندِ میانی', 'Middle Band', 50, 50), band('lo', 'باندِ پایین', 'Lower Band', 20),
        fill('bg', 'پس‌زمینه', 'Background', '#2196F3', 10)],
      label: c => `${c.k} ${c.d} ${c.rl} ${c.sl} ${c.src}`,
      calc(list, c) {
        const R = rsiOf(srcSeries(list, c.src), c.rl), f = R.findIndex(x => x != null);
        const raw = R.map((x, i) => { if (x == null || f < 0 || i - f < c.sl - 1) return null; const h = hi(R, i, c.sl), l = lo(R, i, c.sl); return h > l ? 100 * (x - l) / (h - l) : 0; });
        const K = maOf(raw, c.k, 'SMA'), D = maOf(K, c.d, 'SMA');
        return list.map((_, i) => { const r = { up: c.up.v, lo: c.lo.v }; if (K[i] != null) r.pk = K[i]; if (D[i] != null) r.pd = D[i]; return r; });
      },
      draw(g, c) { SPECS.STOCH.draw(g, c); },
      tip: c => [['pk', c.pk.on && c.pk.c], ['pd', c.pd.on && c.pd.c]]
    },
    ATR: { sub: true, prec: 4, t: ['میانگینِ دامنه‌ی واقعی (ATR)', 'Average True Range'],
      inputs: [int('n', 'طول', 'Length', 14), { k: 'mt', t: 'sel', fa: 'هموارسازی', en: 'Smoothing', d: 'RMA', opts: [['RMA', 'RMA', 'RMA'], ['SMA', 'SMA', 'SMA'], ['EMA', 'EMA', 'EMA'], ['WMA', 'WMA', 'WMA']] }],
      style: [line('atr', 'ATR', 'ATR', '#B71C1C')],
      legacy: (a, c) => { if (a[0]) c.n = a[0]; },
      label: c => `${c.n} ${c.mt}`,
      calc(list, c) { const a = maOf(trueRange(list), c.n, c.mt); return a.map(x => x == null ? {} : { atr: x }); },
      draw(g, c) { g.lineOf('atr', c.atr); },
      tip: c => [['atr', c.atr.on && c.atr.c]]
    },
    VOL: { sub: true, prec: 0, big: true, t: ['حجم', 'Volume'],
      inputs: [{ k: 'mal', t: 'int', fa: 'طولِ میانگینِ حجم', en: 'MA Length', d: 20, min: 1, max: 500 }],
      style: [{ k: 'bar', t: 'hist4', fa: 'ستون‌ها (صعودی / نزولی)', en: 'Volume (growing / falling)', two: true, def: { on: true, c1: '#26A69A', c2: '#EF5350', a: 50 } }, Object.assign(line('ma', 'میانگینِ حجم', 'Volume MA', TVC.blue), { def: { on: false, c: TVC.blue, w: 1 } })],
      legacy: (a, c) => { if (a[0]) { c.mal = a[0]; c.ma.on = true; } },
      label: c => c.ma.on ? `MA ${c.mal}` : '',
      calc(list, c) { const v = list.map(k => k.volume || 0), m = c.ma.on ? maOf(v, c.mal, 'SMA') : []; return list.map((k, i) => { const r = { vol: v[i], zero: 0 }; if (m[i] != null) r.ma = m[i]; return r; }); },
      draw(g, c) { if (c.bar.on) g.hist('vol', i => { const k = g.list[i]; return k ? hexA(k.close >= k.open ? c.bar.c1 : c.bar.c2, (c.bar.a ?? 50) / 100) : null; }, 0.8); if (c.ma.on) g.lineOf('ma', c.ma); },
      tip: c => [['vol', c.bar.on && (i => { const k = i.k; return k && k.close >= k.open ? c.bar.c1 : c.bar.c2; })], ['ma', c.ma.on && c.ma.c]]
    },
    BOLL: { main: true, prec: null, t: ['باندِ بولینگر', 'Bollinger Bands'],
      inputs: [int('n', 'طول', 'Length', 20), { k: 'mt', t: 'sel', fa: 'نوعِ میانگینِ پایه', en: 'Basis MA Type', d: 'SMA', opts: MA_T }, { k: 'src', t: 'src', d: 'close' },
        { k: 'mult', t: 'num', fa: 'ضریبِ انحرافِ معیار', en: 'StdDev', d: 2, min: 0.001, max: 50 }],
      style: [line('basis', 'پایه', 'Basis', TVC.blue), line('upper', 'بالا', 'Upper', TVC.red), line('lower', 'پایین', 'Lower', TVC.green), fill('bg', 'پس‌زمینه', 'Background', '#2196F3', 5)],
      legacy: (a, c) => { if (a[0]) c.n = a[0]; if (a[1]) c.mult = a[1]; },
      label: c => `${c.n} ${c.mt} ${c.src} ${c.mult}`,
      calc(list, c) {
        const v = srcSeries(list, c.src), b = maOf(v, c.n, c.mt, list.map(k => k.volume));
        return v.map((_, i) => { if (b[i] == null || i < c.n - 1) return {}; const sd = stdevAt(v, i, c.n, v.slice(i - c.n + 1, i + 1).reduce((x, y) => x + y, 0) / c.n) * c.mult; return { basis: b[i], upper: b[i] + sd, lower: b[i] - sd }; });
      },
      draw(g, c) { if (c.bg.on) g.fillBetween('upper', 'lower', c.bg); g.lineOf('basis', c.basis); g.lineOf('upper', c.upper); g.lineOf('lower', c.lower); },
      tip: c => [['basis', c.basis.on && c.basis.c], ['upper', c.upper.on && c.upper.c], ['lower', c.lower.on && c.lower.c]]
    },
    VWAP: { main: true, prec: null, t: ['VWAP', 'VWAP'],
      inputs: [{ k: 'anc', t: 'sel', fa: 'دوره‌ی لنگر', en: 'Anchor Period', d: 'D', opts: [['D', 'روزانه (نشست)', 'Session'], ['W', 'هفتگی', 'Week'], ['M', 'ماهانه', 'Month']] }, { k: 'src', t: 'src', d: 'hlc3' },
        { k: 'm1', t: 'num', fa: 'ضریبِ باندِ ۱', en: 'Bands Multiplier #1', d: 1, min: 0.1, max: 10 }, { k: 'm2', t: 'num', fa: 'ضریبِ باندِ ۲', en: 'Bands Multiplier #2', d: 2, min: 0.1, max: 10 }, { k: 'm3', t: 'num', fa: 'ضریبِ باندِ ۳', en: 'Bands Multiplier #3', d: 3, min: 0.1, max: 10 }],
      style: [line('vwap', 'VWAP', 'VWAP', TVC.blue), line('b1', 'باندِ ۱', 'Bands #1', '#4CAF50'), Object.assign(line('b2', 'باندِ ۲', 'Bands #2', '#808000'), { def: { on: false, c: '#808000', w: 1 } }),
        Object.assign(line('b3', 'باندِ ۳', 'Bands #3', '#00897B'), { def: { on: false, c: '#00897B', w: 1 } }), fill('bf', 'پس‌زمینه‌ی باندها', 'Bands fill', '#4CAF50', 5)],
      label: c => `${{ D: 'Session', W: 'Week', M: 'Month' }[c.anc]} ${c.src}`,
      calc(list, c) {
        const key = t => { const d = new Date(t); return c.anc === 'M' ? d.getUTCFullYear() * 12 + d.getUTCMonth() : c.anc === 'W' ? Math.floor((t / 864e5 + 3) / 7) : Math.floor(t / 864e5); };
        const v = srcSeries(list, c.src); let pk = null, sv = 0, svp = 0, svp2 = 0;
        return list.map((k, i) => {
          const kk = key(k.timestamp); if (kk !== pk) { pk = kk; sv = 0; svp = 0; svp2 = 0; }
          const vol = k.volume || 0; sv += vol; svp += v[i] * vol; svp2 += v[i] * v[i] * vol;
          if (!(sv > 0)) return {};
          const w = svp / sv, sd = Math.sqrt(Math.max(0, svp2 / sv - w * w)), r = { vwap: w };
          if (c.b1.on) { r.b1u = w + sd * c.m1; r.b1l = w - sd * c.m1; } if (c.b2.on) { r.b2u = w + sd * c.m2; r.b2l = w - sd * c.m2; } if (c.b3.on) { r.b3u = w + sd * c.m3; r.b3l = w - sd * c.m3; }
          r.anc = kk; return r;
        });
      },
      draw(g, c) {
        const brk = (i) => g.r[i]?.anc !== g.r[i - 1]?.anc;   // هر نشست خطِ جدا (مثلِ TradingView)
        if (c.bf.on && c.b1.on) g.fillBetween('b1u', 'b1l', c.bf, brk);
        for (const [k, o] of [['b3', c.b3], ['b2', c.b2], ['b1', c.b1]]) if (o.on) { g.lineOf(k + 'u', o, brk); g.lineOf(k + 'l', o, brk); }
        g.lineOf('vwap', c.vwap, brk);
      },
      tip: c => [['vwap', c.vwap.on && c.vwap.c], ['b1u', c.b1.on && c.b1.c], ['b1l', c.b1.on && c.b1.c]]
    },
    ST: { main: true, prec: null, t: ['سوپرترند', 'Supertrend'],
      inputs: [int('n', 'طولِ ATR', 'ATR Length', 10), { k: 'f', t: 'num', fa: 'ضریب', en: 'Factor', d: 3, min: 0.01, max: 100 }],
      style: [line('up', 'روندِ صعودی', 'Up Trend', TVC.green), line('dn', 'روندِ نزولی', 'Down Trend', TVC.red), fill('bf', 'پس‌زمینه', 'Body Fill', '#089981', 10)],
      label: c => `${c.n} ${c.f}`,
      calc(list, c) {
        const atr = maOf(trueRange(list), c.n, 'RMA'); let pl = null, pu = null, ps = null, dir = 1;
        return list.map((k, i) => {
          if (atr[i] == null) return {};
          const m = (k.high + k.low) / 2; let up = m + c.f * atr[i], lw = m - c.f * atr[i];
          const pc = list[i - 1]?.close;
          if (pl != null) lw = lw > pl || pc < pl ? lw : pl;
          if (pu != null) up = up < pu || pc > pu ? up : pu;
          if (ps == null) dir = 1; else if (ps === pu) dir = k.close > up ? -1 : 1; else dir = k.close < lw ? 1 : -1;
          const st = dir === -1 ? lw : up; pl = lw; pu = up; ps = st;
          return dir === -1 ? { up: st, mid: m, d: -1 } : { dn: st, mid: m, d: 1 };
        });
      },
      draw(g, c) {
        if (c.bf.on) { g.fillBetween('up', 'mid', { c: c.up.c, a: c.bf.a }); g.fillBetween('dn', 'mid', { c: c.dn.c, a: c.bf.a }); }
        g.lineOf('up', c.up); g.lineOf('dn', c.dn);
      },
      tip: c => [['up', c.up.on && c.up.c], ['dn', c.dn.on && c.dn.c]]
    },
    ICHI: { main: true, prec: null, t: ['ابرِ ایچیموکو', 'Ichimoku Cloud'],
      inputs: [int('cl', 'طولِ خطِ تبدیل', 'Conversion Line Length', 9), int('bl', 'طولِ خطِ پایه', 'Base Line Length', 26), int('ll', 'طولِ دهانه‌ی B', 'Leading Span B Length', 52), int('dp', 'جابه‌جایی', 'Lagging Span', 26)],
      style: [line('conv', 'خطِ تبدیل (تنکان)', 'Conversion Line', TVC.blue), line('base', 'خطِ پایه (کیجون)', 'Base Line', '#B71C1C'), line('lag', 'دهانه‌ی تأخیری (چیکو)', 'Lagging Span', '#43A047'),
        line('la', 'دهانه‌ی A', 'Leading Span A', '#A5D6A7'), line('lb', 'دهانه‌ی B', 'Leading Span B', '#EF9A9A'), fill('cu', 'ابرِ صعودی', 'Cloud (bullish)', '#43A047', 10), fill('cd', 'ابرِ نزولی', 'Cloud (bearish)', '#F44336', 10)],
      label: c => `${c.cl} ${c.bl} ${c.ll} ${c.dp}`,
      calc(list, c) {
        const H = list.map(k => k.high), L = list.map(k => k.low), dc = (i, n) => i >= n - 1 ? (hi(H, i, n) + lo(L, i, n)) / 2 : null;
        return list.map((k, i) => { const cv = dc(i, c.cl), bs = dc(i, c.bl), r = { lag: k.close }; if (cv != null) r.conv = cv; if (bs != null) r.base = bs; if (cv != null && bs != null) r.la = (cv + bs) / 2; const b = dc(i, c.ll); if (b != null) r.lb = b; return r; });
      },
      draw(g, c) {
        const sh = c.dp - 1;   // دهانه‌ها ۲۵ کندل جلو (تا آینده)، چیکو ۲۵ کندل عقب
        if (c.cu.on || c.cd.on) g.cloud('la', 'lb', sh, c.cu.on && c.cu, c.cd.on && c.cd);
        g.lineOf('la', c.la, null, sh); g.lineOf('lb', c.lb, null, sh);
        g.lineOf('lag', c.lag, null, -sh); g.lineOf('base', c.base); g.lineOf('conv', c.conv);
      },
      tip: c => [['conv', c.conv.on && c.conv.c], ['base', c.base.on && c.base.c], ['la', c.la.on && c.la.c, c.dp - 1], ['lb', c.lb.on && c.lb.c, c.dp - 1]]
    },
    MA: { main: true, prec: null, t: ['میانگینِ متحرک (MA)', 'Moving Average'], multi: 'SMA',
      inputs: [{ k: 'src', t: 'src', d: 'close' }],
      style: [{ k: 'l1', t: 'mline', fa: 'خطِ ۱', en: 'MA #1', def: { on: true, n: 20, c: TVC.blue, w: 1 } }, { k: 'l2', t: 'mline', fa: 'خطِ ۲', en: 'MA #2', def: { on: true, n: 50, c: TVC.orange, w: 1 } },
        { k: 'l3', t: 'mline', fa: 'خطِ ۳', en: 'MA #3', def: { on: true, n: 200, c: TVC.pink, w: 2 } }, { k: 'l4', t: 'mline', fa: 'خطِ ۴', en: 'MA #4', def: { on: false, n: 100, c: TVC.purple, w: 1 } }],
      legacy: (a, c) => { ['l1', 'l2', 'l3', 'l4'].forEach((k, i) => { if (a[i]) { c[k].n = a[i]; c[k].on = true; } else c[k].on = false; }); },
      label: c => ['l1', 'l2', 'l3', 'l4'].filter(k => c[k].on).map(k => c[k].n).join(' '),
      calc(list, c) {
        const v = srcSeries(list, c.src), s = ['l1', 'l2', 'l3', 'l4'].map(k => c[k].on ? maOf(v, c[k].n, this.multi, list.map(x => x.volume)) : null);
        return v.map((_, i) => { const r = {}; s.forEach((a, j) => { if (a && a[i] != null) r['l' + (j + 1)] = a[i]; }); return r; });
      },
      draw(g, c) { for (const k of ['l4', 'l3', 'l2', 'l1']) g.lineOf(k, c[k]); },
      tip: c => ['l1', 'l2', 'l3', 'l4'].map(k => [k, c[k].on && c[k].c])
    }
  };
  SPECS.EMA = { ...SPECS.MA, t: ['میانگینِ نمایی (EMA)', 'Moving Average Exponential'], multi: 'EMA',
    style: [{ k: 'l1', t: 'mline', fa: 'خطِ ۱', en: 'EMA #1', def: { on: true, n: 9, c: '#F7B924', w: 1 } }, { k: 'l2', t: 'mline', fa: 'خطِ ۲', en: 'EMA #2', def: { on: true, n: 21, c: TVC.blue, w: 1 } },
      { k: 'l3', t: 'mline', fa: 'خطِ ۳', en: 'EMA #3', def: { on: true, n: 50, c: TVC.orange, w: 1 } }, { k: 'l4', t: 'mline', fa: 'خطِ ۴', en: 'EMA #4', def: { on: false, n: 200, c: TVC.pink, w: 2 } }] };
  SPECS.EMA.calc = SPECS.MA.calc;
  const specDefault = name => { const sp = SPECS[name], c = {}; for (const x of sp.inputs) c[x.k] = x.d; for (const x of sp.style) c[x.k] = JSON.parse(JSON.stringify(x.def)); return c; };
  function specCfg(name, raw) {
    const sp = SPECS[name], c = specDefault(name);
    if (Array.isArray(raw)) { if (sp.legacy && raw.every(v => isNum(v) && v > 0 && v <= 500)) sp.legacy(raw, c); return c; }
    if (!raw || typeof raw !== 'object') return c;
    for (const x of sp.inputs) {
      const v = raw[x.k]; if (v === undefined) continue;
      if (x.t === 'int' && Number.isInteger(v) && v >= x.min && v <= x.max) c[x.k] = v;
      else if (x.t === 'num' && isNum(v) && v >= x.min && v <= x.max) c[x.k] = v;
      else if (x.t === 'src' && RSI_SRC.includes(v)) c[x.k] = v;
      else if (x.t === 'sel' && x.opts.some(o => o[0] === v)) c[x.k] = v;
      else if (x.t === 'bool' && typeof v === 'boolean') c[x.k] = v;
    }
    for (const x of sp.style) {
      const a = c[x.k], b = raw[x.k]; if (!b || typeof b !== 'object') continue;
      if (typeof b.on === 'boolean') a.on = b.on;
      for (const f of ['c', 'c1', 'c2', 'c3', 'c4']) if (f in a && /^#[0-9A-Fa-f]{6}$/.test(b[f] || '')) a[f] = b[f];
      if ('w' in a && [1, 2, 3, 4].includes(b.w)) a.w = b.w;
      if ('s' in a && [0, 1, 2].includes(b.s)) a.s = b.s;
      if ('v' in a && isNum(b.v) && Math.abs(b.v) <= 1e6) a.v = b.v;
      if ('a' in a && Number.isInteger(b.a) && b.a >= 0 && b.a <= 100) a.a = b.a;
      if ('n' in a && Number.isInteger(b.n) && b.n >= 1 && b.n <= 500) a.n = b.n;
    }
    return c;
  }
  function specDiff(name, c) {
    const d = specDefault(name), out = {};
    for (const k of Object.keys(d)) {
      if (typeof d[k] !== 'object') { if (c[k] !== d[k]) out[k] = c[k]; continue; }
      const o = {}; for (const f of Object.keys(d[k])) if (c[k][f] !== d[k][f]) o[f] = c[k][f];
      if (Object.keys(o).length) out[k] = o;
    }
    return Object.keys(out).length ? out : null;
  }
  const pricePrec = () => { const L = S.data || [], v = L[L.length - 1]?.close; return isNum(S.prec) ? S.prec : isNum(v) ? precisionOf(v) : 2; };
  const specPrec = name => name === 'MACD' || name === 'ATR' ? clamp(pricePrec() + 1, 2, 8) : null;   // MACDِ یورو/دلار ۰٫۰۰۰۱۲ است، نه ۰٫۰۰
  const specCreate = id => { const name = baseOf(id), c = specCfg(name, S.store?.prefs?.ip?.[id]), p = specPrec(name); return { name: id, calcParams: [1], extendData: c, ...(p != null ? { precision: p } : {}) }; };
  // ابزارِ کشیدنِ هر اندیکاتور روی بومِ پنلِ خودش
  function specPainter({ ctx, indicator, kLineDataList, visibleRange, bounding, barSpace, xAxis, yAxis }) {
    const r = indicator.result || [], W = bounding.width, H = bounding.height, X = i => xAxis.convertToPixel(i), Y = v => yAxis.convertToPixel(v);
    const a = Math.max(0, Math.floor(visibleRange.from) - 1), b = Math.min(r.length - 1, Math.ceil(visibleRange.to) + 1);
    const dash = s => s === 1 ? [4, 4] : s === 2 ? [1, 3] : [];
    const runs = (key, fn, brk, sh = 0) => { let s0 = -1; const from = Math.max(0, a - Math.max(0, sh)), to = Math.min(r.length - 1, b - Math.min(0, sh));
      for (let i = from; i <= to + 1; i++) { const ok = i <= to && r[i]?.[key] != null && !(s0 >= 0 && brk && brk(i)); if (ok && s0 < 0) s0 = i; else if (!ok && s0 >= 0) { fn(s0, i - 1); s0 = r[i]?.[key] != null && i <= to ? i : -1; } } };
    const g = {
      r, list: kLineDataList,
      lineOf(key, o, brk, sh = 0) {
        if (!o || !o.on) return;
        ctx.strokeStyle = o.c; ctx.lineWidth = o.w || 1; ctx.setLineDash([]); ctx.lineJoin = 'round'; ctx.beginPath();
        runs(key, (s0, e) => { ctx.moveTo(X(s0 + sh), Y(r[s0][key])); for (let i = s0 + 1; i <= e; i++) ctx.lineTo(X(i + sh), Y(r[i][key])); }, brk, sh);
        ctx.stroke();
      },
      band(o) { if (!o || !o.on) return; const y = Math.round(Y(o.v)) + 0.5; ctx.strokeStyle = hexA(o.c, (o.a ?? 100) / 100); ctx.lineWidth = 1; ctx.setLineDash(dash(o.s)); ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); ctx.setLineDash([]); },
      fillBand(v1, v2, o) { const y1 = Y(v1), y2 = Y(v2); ctx.fillStyle = hexA(o.c, (o.a ?? 10) / 100); ctx.fillRect(0, Math.min(y1, y2), W, Math.abs(y2 - y1)); },
      fillBetween(k1, k2, o, brk) {
        ctx.fillStyle = hexA(o.c, (o.a ?? 10) / 100); ctx.beginPath();
        runs(k1, (s0, e) => { let ok = true; for (let i = s0; i <= e; i++) if (r[i][k2] == null) ok = false; if (!ok) return; ctx.moveTo(X(s0), Y(r[s0][k1])); for (let i = s0 + 1; i <= e; i++) ctx.lineTo(X(i), Y(r[i][k1])); for (let i = e; i >= s0; i--) ctx.lineTo(X(i), Y(r[i][k2])); ctx.closePath(); }, brk);
        ctx.fill();
      },
      hist(key, colorOf, wk = 0.7) {
        const y0 = Y(0), w = Math.max(1, (barSpace?.bar || 6) * wk);
        for (let i = a; i <= b; i++) { const v = r[i]?.[key]; if (v == null) continue; const col = colorOf(i, v); if (!col) continue; const y = Y(v); ctx.fillStyle = col; ctx.fillRect(Math.round(X(i) - w / 2), Math.min(y, y0), Math.round(w), Math.max(1, Math.abs(y0 - y))); }
      },
      cloud(ka, kb, sh, up, dn) {   // ابرِ ایچیموکو: جابه‌جا به جلو، رنگ بسته به A>B
        for (let i = Math.max(1, a - sh); i <= Math.min(r.length - 1, b); i++) {
          const p = r[i - 1], q = r[i]; if (p?.[ka] == null || p?.[kb] == null || q?.[ka] == null || q?.[kb] == null) continue;
          const o = q[ka] >= q[kb] ? up : dn; if (!o) continue;
          ctx.fillStyle = hexA(o.c, (o.a ?? 10) / 100); ctx.beginPath();
          ctx.moveTo(X(i - 1 + sh), Y(p[ka])); ctx.lineTo(X(i + sh), Y(q[ka])); ctx.lineTo(X(i + sh), Y(q[kb])); ctx.lineTo(X(i - 1 + sh), Y(p[kb])); ctx.closePath(); ctx.fill();
        }
      }
    };
    return g;
  }
  function registerSpecs(kc) {
    for (const [name, sp] of Object.entries(SPECS)) {
      const keys = new Set(); for (const x of sp.style) { keys.add(x.k); if (x.k === 'hist') keys.add('hist'); }
      ['up', 'lo', 'zero', 'vol', 'b1u', 'b1l', 'b2u', 'b2l', 'b3u', 'b3l', 'vwap', 'basis', 'upper', 'lower', 'mid'].forEach(k => keys.add(k));
      for (const k of IND_COPIES) kc.registerIndicator({
        name: name + k, shortName: name === 'ST' ? 'Supertrend' : name === 'ICHI' ? 'Ichimoku' : name === 'STOCH' ? 'Stoch' : name === 'STOCHRSI' ? 'Stoch RSI' : name, precision: sp.main ? 10 : sp.prec ?? 2, calcParams: [1],
        shouldFormatBigNumber: !!sp.big, figures: [...keys].map(key => ({ key, type: 'line' })),
        calc: (list, ind) => sp.calc.call(sp, list, ind.extendData || specDefault(name)),
        draw: arg => { const c = arg.indicator.extendData || specDefault(name); arg.ctx.save(); arg.ctx.beginPath(); arg.ctx.rect(0, 0, arg.bounding.width, arg.bounding.height); arg.ctx.clip(); try { sp.draw(specPainter(arg), c); } finally { arg.ctx.restore(); } return true; },
        createTooltipDataSource: ({ indicator, crosshair, kLineDataList }) => {
          const c = indicator.extendData || specDefault(name), r = indicator.result || [], i = isNum(crosshair?.dataIndex) ? crosshair.dataIndex : r.length - 1, d = r[i] || {}, vals = [];
          for (const [k, col, sh] of sp.tip(c)) {
            if (!col) continue;
            const v = sh ? r[i - sh]?.[k] : d[k];   // روی نمودارِ اصلی: قیمت با قالبِ همان نماد (نه دقتِ اندیکاتور)
            vals.push({ title: '', value: { text: isNum(v) ? (sp.main ? fmtP(v) : v) : '∅', color: typeof col === 'function' ? col({ k: kLineDataList?.[i] }) : col } });
          }
          const lab = sp.label(c);
          return { name: name === 'ST' ? 'Supertrend' : name === 'ICHI' ? 'Ichimoku' : name === 'STOCH' ? 'Stoch' : name === 'STOCHRSI' ? 'Stoch RSI' : name === 'VOL' ? 'Volume' : name, calcParamsText: lab ? ' ' + lab : '', values: vals };
        }
      });
    }
  }
  // پنجره‌ی تنظیماتِ هر اندیکاتور (مثلِ RSI): «ورودی‌ها / ظاهر»، پیش‌نمایشِ زنده، انصراف = برگشت
  function openSpecSettings(id) {
    const name = baseOf(id), sp = SPECS[name], box = $('ch-modal'); if (!sp || !box || readOnly()) return;
    $('ch-indm').hidden = true; closePop(); closeCtx();
    const orig = specCfg(name, S.store.prefs.ip?.[id]), bad = new Set();
    let c = specCfg(name, S.store.prefs.ip?.[id]), cur = 'in', palFor = null;
    const paneOf = () => sp.main ? 'candle_pane' : S.panes[id];
    const apply = cfg => { const pid = paneOf(); if (pid && S.chart && S.panes[id]) S.chart.overrideIndicator({ name: id, calcParams: [1], extendData: JSON.parse(JSON.stringify(cfg)) }, pid); };
    const sw = (key, f = 'c') => `<button type="button" class="chs-sw" data-sw="${key}.${f}" style="--c:${c[key][f]}" title="${tr('رنگ', 'Color')}" aria-label="${tr('رنگ', 'Color')}"></button>`;
    const seg = (key, f, vals) => `<div class="chs-seg" role="group" data-seg="${key}.${f}">${vals.map(([v, inner, t]) => `<button type="button" data-v="${v}" class="${v === c[key][f] ? 'on' : ''}" title="${esc(t)}" aria-label="${esc(t)}" aria-pressed="${v === c[key][f]}">${inner}</button>`).join('')}</div>`;
    const wSeg = key => seg(key, 'w', [1, 2, 3, 4].map(w => [w, WIDTH_IC(w), w + 'px']));
    const sSeg = key => seg(key, 's', [[0, STYLE_IC(0), tr('پیوسته', 'Solid')], [1, STYLE_IC(1), tr('خط‌چین', 'Dashed')], [2, STYLE_IC(2), tr('نقطه‌چین', 'Dotted')]]);
    const op = key => `<input class="chs-rng" type="range" dir="ltr" min="0" max="100" step="1" value="${c[key].a}" data-a="${key}" aria-label="${tr('شفافیت', 'Opacity')}"><b class="chs-pv" dir="ltr" data-av="${key}">${c[key].a}%</b>`;
    const nIn = (k, v, lab, cls = 'fi chs-in') => `<input class="${cls}" dir="ltr" inputmode="decimal" data-n="${k}" value="${v}" aria-label="${esc(lab)}">`;
    const row = (lab, ctl) => `<div class="chs-r"><span class="chs-l">${lab}</span>${ctl}</div>`;
    const ck = (key, lab, extra = '') => `<div class="chs-r chs-rc"><label class="chs-ck"><input type="checkbox" data-on="${key}"${c[key].on ? ' checked' : ''}><span>${lab}</span></label><div class="chs-c">${extra}</div></div>`;
    const inPanel = () => sp.inputs.map(x => {
      const lab = x.t === 'src' ? tr('منبع', 'Source') : tr(x.fa, x.en);
      if (x.t === 'int' || x.t === 'num') return row(lab, nIn(x.k, c[x.k], lab));
      if (x.t === 'src') return row(lab, `<select class="fi chs-in" data-sel="${x.k}" aria-label="${esc(lab)}">${RSI_SRC.map(v => `<option value="${v}"${v === c[x.k] ? ' selected' : ''}>${v}</option>`).join('')}</select>`);
      if (x.t === 'sel') return row(lab, `<select class="fi chs-in" data-sel="${x.k}" aria-label="${esc(lab)}">${x.opts.map(o => `<option value="${o[0]}"${o[0] === c[x.k] ? ' selected' : ''}>${esc(tr(o[1], o[2]))}</option>`).join('')}</select>`);
      return '';
    }).join('') + sp.style.filter(x => x.t === 'mline').map(x => ck(x.k, tr(x.fa, x.en), nIn(x.k + '.n', c[x.k].n, tr('طول', 'Length'), 'chs-lvv chs-bv') + sw(x.k) + wSeg(x.k))).join('');
    const stPanel = () => sp.style.map(x => {
      const lab = tr(x.fa, x.en);
      if (x.t === 'line') return ck(x.k, lab, sw(x.k) + wSeg(x.k));
      if (x.t === 'band') return ck(x.k, lab, sw(x.k) + sSeg(x.k) + nIn(x.k + '.v', c[x.k].v, tr('مقدار', 'Value'), 'chs-lvv chs-bv'));
      if (x.t === 'fill') return ck(x.k, lab, sw(x.k) + op(x.k));
      if (x.t === 'hist4') return ck(x.k, lab, (x.two ? ['c1', 'c2'] : ['c1', 'c2', 'c3', 'c4']).map(f => sw(x.k, f)).join('') + (x.two ? op(x.k) : ''));
      if (x.t === 'mline') return ck(x.k, lab + ` <small dir="ltr">(${c[x.k].n})</small>`, sw(x.k) + wSeg(x.k));
      return '';
    }).join('');
    const title = tr((sp.t || [name, name])[0], (sp.t || [name, name])[1]) + copyTag(id);
    const TABS = [['in', tr('ورودی‌ها', 'Inputs')], ['st', tr('ظاهر', 'Style')]];
    function render() {
      bad.clear();
      box.innerHTML = `<div class="ch-mcard ch-set chs" role="dialog" aria-label="${esc(tr('تنظیماتِ ', 'Settings: ') + title)}">`
        + `<div class="chs-top"><b>${esc(title)}</b><button type="button" class="chs-x" id="chs-x" aria-label="${tr('بستن', 'Close')}">${ICON.close}</button></div>`
        + `<div class="chs-tabs" role="tablist">${TABS.map(([k, t]) => `<button type="button" role="tab" data-tab="${k}" class="${k === cur ? 'on' : ''}" aria-selected="${k === cur}">${t}</button>`).join('')}</div>`
        + `<div class="chs-body"><div class="chs-p" data-p="in"${cur === 'in' ? '' : ' hidden'}>${inPanel() || `<div class="chs-hint">${tr('این اندیکاتور ورودیِ دیگری ندارد.', 'No inputs.')}</div>`}</div><div class="chs-p" data-p="st"${cur === 'st' ? '' : ' hidden'}>${stPanel()}</div>`
        + `<div class="ch-merr" id="ch-ierr" hidden></div><div class="chs-pal" id="chs-pal" hidden></div></div>`
        + `<div class="chs-foot"><button type="button" class="btn btn-ghost ch-sdef" id="ch-idef">${tr('بازگشت به پیش‌فرض', 'Reset to default')}</button>`
        + `<button type="button" class="btn btn-ghost" id="ch-ino">${tr('انصراف', 'Cancel')}</button><button type="button" class="btn btn-primary" id="ch-iok">${tr('ثبت', 'Ok')}</button></div></div>`;
      box.hidden = false; palFor = null;
    }
    const showTab = k => { cur = k; box.querySelectorAll('[data-tab]').forEach(b => { const on = b.dataset.tab === k; b.classList.toggle('on', on); b.setAttribute('aria-selected', on); }); box.querySelectorAll('[data-p]').forEach(p => { p.hidden = p.dataset.p !== k; }); const p = $('chs-pal'); if (p) p.hidden = true; palFor = null; };
    function openPal(key, el) {
      const pal = $('chs-pal'), body = box.querySelector('.chs-body'); if (!pal || !body) return;
      if (palFor === key && !pal.hidden) { pal.hidden = true; palFor = null; return; }
      palFor = key; const [k, f] = key.split('.'), now = String(c[k][f]).toUpperCase();
      pal.innerHTML = palHTML(now);
      pal.hidden = false;
      const br = body.getBoundingClientRect(), er = el.getBoundingClientRect();
      pal.style.top = (er.bottom - br.top + body.scrollTop + 4) + 'px';
      pal.style.left = clamp(er.left - br.left, 4, Math.max(4, br.width - pal.offsetWidth - 4)) + 'px';
    }
    const close = ok => {
      if (ok) { const d = specDiff(name, c), all = { ...(S.store.prefs.ip || {}) }; if (d) all[id] = d; else delete all[id]; S.store.prefs.ip = all; apply(c); scheduleSave(); }
      else apply(orig);
      box.hidden = true; box.innerHTML = ''; box.onclick = box.oninput = box.onchange = box.onkeydown = null;
    };
    render();
    box.onclick = ev => {
      const t = ev.target;
      if (t === box) { close(false); return; }
      const tabB = t.closest('[data-tab]'); if (tabB) { showTab(tabB.dataset.tab); return; }
      const swB = t.closest('[data-sw]'); if (swB) { openPal(swB.dataset.sw, swB); return; }
      const pc = t.closest('[data-pc]');
      if (pc && palFor) { const [k, f] = palFor.split('.'); c[k][f] = pc.dataset.pc; box.querySelector(`[data-sw="${palFor}"]`)?.style.setProperty('--c', pc.dataset.pc); $('chs-pal').hidden = true; palFor = null; apply(c); return; }
      if (!t.closest('#chs-pal')) { const p = $('chs-pal'); if (p) p.hidden = true; palFor = null; }
      const sg = t.closest('.chs-seg button');
      if (sg) { const [key, f] = sg.parentElement.dataset.seg.split('.'); c[key][f] = +sg.dataset.v; sg.parentElement.querySelectorAll('button').forEach(b => { const on = b === sg; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); }); apply(c); return; }
      if (t.id === 'ch-idef') { c = specDefault(name); render(); apply(c); return; }
      if (t.id === 'ch-iok') {
        if (bad.size) { const e = $('ch-ierr'); e.textContent = tr('عددِ نادرست: مقدارِ قرمز را درست کن.', 'Invalid value: fix the field in red.'); e.hidden = false; const first = box.querySelector('.bad'), p = first?.closest('[data-p]'); if (p && p.dataset.p !== cur) showTab(p.dataset.p); first?.focus(); return; }
        close(true); return;
      }
      if (t.id === 'ch-ino' || t.closest('#chs-x')) { close(false); return; }
    };
    box.oninput = ev => {
      const t = ev.target;
      if (t.dataset.a) { const k = t.dataset.a, v = +t.value; c[k].a = v; const b = box.querySelector(`[data-av="${k}"]`); if (b) b.textContent = v + '%'; apply(c); return; }
      if (!t.dataset.n) return;
      const key = t.dataset.n, v = numIn(t.value); let okv = false;
      if (key.endsWith('.v')) { okv = isNum(v) && Math.abs(v) <= 1e6; if (okv) c[key.slice(0, -2)].v = v; }
      else if (key.endsWith('.n')) { okv = Number.isInteger(v) && v >= 1 && v <= 500; if (okv) c[key.slice(0, -2)].n = v; }
      else { const x = sp.inputs.find(i => i.k === key); okv = !!x && isNum(v) && v >= x.min && v <= x.max && (x.t !== 'int' || Number.isInteger(v)); if (okv) c[key] = v; }
      t.classList.toggle('bad', !okv); if (okv) bad.delete(key); else bad.add(key);
      if (okv) { if (!bad.size) $('ch-ierr').hidden = true; apply(c); }
    };
    box.onchange = ev => {
      const t = ev.target;
      if (t.dataset.on) { c[t.dataset.on].on = t.checked; apply(c); return; }
      if (t.dataset.sel) { c[t.dataset.sel] = t.value; apply(c); }
    };
    box.onkeydown = ev => { if (ev.key === 'Escape') { ev.stopPropagation(); close(false); } };
  }
  function applyIndicators() {
    for (const [name, pane] of Object.entries(S.panes)) S.chart.removeIndicator(pane, name);
    S.panes = {};
    const ph = S.store.prefs.ph || {};
    // مثلِ TradingView: نمودارِ اصلی همیشه بزرگ‌ترین است — پنل‌های اندیکاتور روی‌هم حداکثر نصفِ ارتفاع را می‌گیرند
    const subs = (S.store.prefs.ind || []).filter(n => indOk(n) && INDICATORS.some(x => x.id === baseOf(n) && !x.main)).length;
    const cap = subs ? Math.max(20, Math.floor(($('ch-canvas')?.clientHeight || 520) * 0.5 / subs)) : 400;
    for (const name of S.store.prefs.ind || []) {
      if (!indOk(name)) continue;
      const b = baseOf(name), def = INDICATORS.find(x => x.id === b); if (!def) continue;
      const p = b === 'RSI' || SPECS[b] ? null : indParams(name), v = b === 'RSI' ? rsiCreate(name) : SPECS[b] ? specCreate(name) : p ? { name, calcParams: p } : name;
      const h = clamp(Math.min(+ph[name] || 90, cap), 20, 400);
      const pane = def.main ? S.chart.createIndicator(v, true, { id: 'candle_pane' }) : S.chart.createIndicator(v, false, { height: h, minHeight: 20 });
      S.panes[name] = def.main ? 'candle_pane' : pane;
    }
  }
  // کشیدنِ مرزِ پنل ⇒ ارتفاعِ هر پنلِ اندیکاتور ذخیره می‌شود
  function savePaneHeights() {
    if (!S.store || readOnly()) return;
    const ph = { ...(S.store.prefs.ph || {}) };
    for (const [name, pane] of Object.entries(S.panes)) { if (pane === 'candle_pane') continue; const h = S.chart.getSize(pane)?.height; if (isNum(h) && h > 20) ph[name] = Math.round(h); }
    S.store.prefs.ph = ph; scheduleSave();
  }
  let zoomTimer = null;
  function saveZoomSoon() {
    if (!S.store || readOnly()) return;
    clearTimeout(zoomTimer);
    zoomTimer = setTimeout(() => { const bs = S.chart?.getBarSpace?.(); if (isNum(bs) && bs > 0) { S.store.prefs.bs = Math.round(bs * 100) / 100; scheduleSave(); } }, 700);
  }
  function openIndSettings(name) {
    if (baseOf(name) === 'RSI') { openRSISettings(name); return; }
    if (SPECS[baseOf(name)]) { openSpecSettings(name); return; }
    const box = $('ch-modal'), d = IND_DEF[name]; if (!box || !d || readOnly()) return;
    $('ch-indm').hidden = true;
    const cur = indParams(name) || d;
    const n = d.length, rows = [];
    for (let i = 0; i < n; i++) {
      const v = cur[i], float = name === 'BOLL' && i === 1;
      rows.push(`<label class="ch-row"><span>${esc(indLabel(name, i))}</span><input class="fi" dir="ltr" inputmode="${float ? 'decimal' : 'numeric'}" data-ip="${i}" value="${v ?? ''}" placeholder="${FIXED_N.has(name) ? d[i] : tr('خالی = بی این خط', 'empty = no line')}"></label>`);
    }
    const title = INDICATORS.find(x => x.id === name);
    box.innerHTML = `<div class="ch-mcard ch-set" role="dialog" aria-label="${esc(tr('تنظیماتِ ', 'Settings: ') + name)}"><div class="ch-mh"><b>${esc(tr(title.t, title.en))}</b></div>
      <div class="ch-coords">${rows.join('')}</div><div class="ch-merr" id="ch-ierr" hidden></div>
      <div class="ch-mrow"><button type="button" class="btn btn-ghost ch-sdef" id="ch-idef">${tr('بازگشت به پیش‌فرض', 'Reset to default')}</button><button type="button" class="btn btn-ghost" id="ch-ino">${tr('انصراف', 'Cancel')}</button><button type="button" class="btn btn-primary" id="ch-iok">${tr('ثبت', 'Ok')}</button></div></div>`;
    box.hidden = false;
    const done = p => {
      const all = { ...(S.store.prefs.ip || {}) };
      if (!p || JSON.stringify(p) === JSON.stringify(d)) delete all[name]; else all[name] = p;
      S.store.prefs.ip = all; box.hidden = true; box.innerHTML = ''; applyIndicators(); scheduleSave();
    };
    const toNum = s => parseFloat(String(s).replace(/[٠-٩]/g, c => '٠١٢٣٤٥٦٧٨٩'.indexOf(c)).replace(/[۰-۹]/g, c => '۰۱۲۳۴۵۶۷۸۹'.indexOf(c)));
    $('ch-iok').onclick = () => {
      const vals = [...box.querySelectorAll('[data-ip]')].map(e => String(e.value).trim());
      const out = [];
      for (let i = 0; i < vals.length; i++) {
        if (!vals[i]) { if (FIXED_N.has(name)) return bad(); continue; }
        const v = toNum(vals[i]), float = name === 'BOLL' && i === 1;
        if (!isNum(v) || v <= 0 || v > (float ? 10 : 500) || (!float && !Number.isInteger(v))) return bad();
        out.push(v);
      }
      if (!out.length) return bad();
      done(out);
    };
    function bad() { const e = $('ch-ierr'); e.textContent = tr('عددها باید مثبت باشند: دوره‌ها عددِ صحیح تا ۵۰۰' + (name === 'BOLL' ? '، ضریب تا ۱۰' : '') + '.', 'Values must be positive: whole-number lengths up to 500' + (name === 'BOLL' ? ', multiplier up to 10' : '') + '.'); e.hidden = false; }
    $('ch-ino').onclick = () => { box.hidden = true; box.innerHTML = ''; };
    $('ch-idef').onclick = () => done(null);
    box.onkeydown = ev => { if (ev.key === 'Escape') { ev.stopPropagation(); box.hidden = true; box.innerHTML = ''; } };
  }
  // سطرِ فهرست: روشن ⇒ همه‌ی نمونه‌های آن اندیکاتور خاموش؛ خاموش ⇒ یک نمونه
  function toggleIndicator(name) {
    const b = baseOf(name), cur = S.store.prefs.ind || [];
    const off = cur.some(n => baseOf(n) === b);
    S.store.prefs.ind = off ? cur.filter(n => baseOf(n) !== b) : [...cur, b];
    if (off) dropCopyCfg(cur.filter(n => baseOf(n) === b));
    applyIndicators(); paintInd(); scheduleSave();
  }
  // «×» در راهنمای اندیکاتور: فقط همان نمونه
  function removeIndicator(id) {
    const cur = S.store.prefs.ind || []; if (!cur.includes(id)) return;
    S.store.prefs.ind = cur.filter(n => n !== id); dropCopyCfg([id]); applyIndicators(); paintInd(); scheduleSave();
  }
  // نمونه‌ی برداشته‌شده تنظیمش هم می‌رود (نمونه‌ی بعدی از پیش‌فرض شروع شود، مثلِ TradingView)؛ تنظیمِ نمونه‌ی اصلی می‌ماند
  function dropCopyCfg(ids) { const ip = S.store.prefs.ip; if (!ip) return; const all = { ...ip }; let ch = false; for (const id of ids) if (id.includes('~') && id in all) { delete all[id]; ch = true; } if (ch) S.store.prefs.ip = all; }
  // «+»: نمونه‌ی تازه (حداکثر ۳) و پنجره‌ی تنظیماتش برای تنظیمِ جدا (مثلاً RSI ۷ کنارِ RSI ۱۴)
  function addIndicatorCopy(b) {
    b = baseOf(b); if (!multiOk(b) || !INDICATORS.some(x => x.id === b)) return;
    const cur = S.store.prefs.ind || [], id = IND_COPIES.map(k => b + k).find(x => !cur.includes(x));
    if (!id) { showToast(tr(`حداکثر ${fa(IND_COPIES.length)} نمونه از هر اندیکاتور`, `Up to ${IND_COPIES.length} copies of each indicator`)); return; }
    S.store.prefs.ind = [...cur, id]; applyIndicators(); paintInd(); scheduleSave();
    if (!readOnly()) openIndSettings(id);
  }
  function paintInd(listOnly) {
    const box = $('ch-indm'); if (!box || box.hidden) return;
    const on = new Set(S.store.prefs.ind || []), ro = readOnly(), q = String(S.indQ || '').trim().toLowerCase();
    const list = INDICATORS.filter(x => !q || [x.id, x.t, x.en].some(v => String(v).toLowerCase().includes(q)));
    const rows = (list.length ? '' : `<div class="ch-pempty">${tr('اندیکاتوری پیدا نشد', 'No indicators found')}</div>`)
      + list.map(x => { const ids = indsOf(x.id), n = ids.length, f = ids[0] || x.id, isOn = n > 0;
        return `<div class="ch-indr"><button type="button" class="ch-indi${isOn ? ' on' : ''}" onclick="SCCHART.ind('${x.id}')" aria-pressed="${isOn}"><i></i>${esc(tr(x.t, x.en))}<small dir="ltr">${x.id === 'RSI' ? esc(rsiSum(f)) : SPECS[x.id] ? esc(SPECS[x.id].label(specCfg(x.id, S.store?.prefs?.ip?.[f]))) : (indParams(x.id) || IND_DEF[x.id]).join(', ')}${n > 1 ? ` <b class="ch-indn">×${n}</b>` : ''}</small></button>`
        + (ro || !isOn || !multiOk(x.id) || n >= IND_COPIES.length ? '' : `<button type="button" class="ch-indg ch-inda" data-inda="${x.id}" title="${esc(tr('افزودنِ یک نمونه‌ی دیگر', 'Add another copy'))}" aria-label="${esc(tr('افزودنِ یک نمونه‌ی دیگرِ ', 'Add another copy: ') + x.id)}" onclick="SCCHART.indAdd('${x.id}')">${ICON.plus}</button>`)
        + (ro ? '' : `<button type="button" class="ch-indg" data-ind="${x.id}" title="${esc(tr('تنظیماتِ ', 'Settings: ') + x.id)}" aria-label="${esc(tr('تنظیماتِ ', 'Settings: ') + x.id)}" onclick="SCCHART.indSet('${f}')">${ICON.gear}</button>`) + '</div>'; }).join('');
    if (listOnly && $('ch-indlist')) { $('ch-indlist').innerHTML = rows; return; }
    box.innerHTML = `<input class="fi ch-inds" id="ch-inds" type="search" dir="auto" autocomplete="off" value="${esc(S.indQ || '')}" placeholder="${tr('جست‌وجوی اندیکاتور', 'Search indicators')}" aria-label="${tr('جست‌وجوی اندیکاتور', 'Search indicators')}" oninput="SCCHART.indFind(this.value)">`
      + `<button type="button" class="ch-cmpi" onclick="SCCHART.compare()">${ICON.cmp}<span>${tr('مقایسه با نمادِ دیگر…', 'Compare symbol…')}</span><small dir="ltr">${S.cmp.length}/${CMP_MAX}</small></button>`
      + `<div class="ch-indlist" id="ch-indlist">${rows}</div>`;
  }


  // ── انتخابگرِ نماد ──
  async function symbolsOf(src) {
    if (S.symbols[src]) return S.symbols[src];
    const r = await apiFetch('/api/chart/symbols?src=' + src, {}, { retries: 1 });
    const d = r && r.ok ? await r.json().catch(() => ({})) : {};
    if (d.meta && typeof d.meta === 'object') { S.symMeta = S.symMeta || {}; S.symMeta[src] = d.meta; }
    return (S.symbols[src] = Array.isArray(d.symbols) ? d.symbols : []);
  }
  async function pick() {
    const g = isG();
    if (g && !S.symMeta?.[S.src]) await symbolsOf(S.src);
    const inKind = c => g ? !!gMeta(c) : !gMeta(c);
    const recent = (S.store?.[recentKey()] || []).filter(c => c !== S.coin && inKind(c)).slice(0, 8);
    const cats = g ? GCATS.filter(([k]) => Object.values(S.symMeta?.[S.src] || {}).some(m => m?.[0] === k)) : [];
    if (g && S.pcat && S.pcat !== 'all' && !cats.some(x => x[0] === S.pcat)) S.pcat = 'all';
    const chip = c => `<button type="button" class="ch-pchip" onclick="SCCHART.coin('${jsArg(c)}')">${symLogo(c)}<span dir="ltr">${esc(c)}</span></button>`;
    const grow = c => `<button type="button" class="ch-prow" onclick="SCCHART.coin('${jsArg(c)}')">${symLogo(c)}<b dir="ltr">${esc(c)}</b><span>${esc(gName(c))}</span><small>${esc(catName(gMeta(c)?.[0]))}</small></button>`;
    const srcBtn = s => `<button type="button" class="${s.id === S.src ? 'on' : ''}" aria-pressed="${s.id === S.src}" onclick="SCCHART.src('${s.id}');SCCHART.pick()">${esc(srcLabel(s))}</button>`;
    S.pcat = S.pcat || 'all';
    $('det-content').innerHTML = `<div class="ch-pick" dir="${dirOf()}"><h3>${tr('انتخابِ نماد و منبع', 'Symbol search')}</h3>
      <div class="ch-psrc" role="group" aria-label="${tr('منبعِ داده', 'Data source')}">${SOURCES.filter(s => !s.g).map(srcBtn).join('')}<span class="ch-psep"></span>${SOURCES.filter(s => s.g).map(srcBtn).join('')}</div>
      <input id="ch-psearch" class="fi" dir="${g ? 'auto' : 'ltr'}" placeholder="${S.src === 'ir' ? tr('جست‌وجو: طلا، سکه، دلار، تتر…', 'Search: gold, coin, dollar, Tether…') : S.src === 'hlx' ? tr('جست‌وجو: طلا، نفت، NVDA، SP500…', 'Search: gold, oil, NVDA, SP500…') : g ? tr('جست‌وجو: طلا، EURUSD، نفت، AAPL…', 'Search: gold, EURUSD, oil, AAPL…') : tr('جست‌وجو: BTC، ETH، SOL…', 'Search: BTC, ETH, SOL…')}" autocomplete="off" autocapitalize="characters">
      ${g ? `<div class="ch-pcats" role="tablist">${[['all', 'همه', 'All'], ...cats].map(([k, f, e]) => `<button type="button" role="tab" data-pcat="${k}" class="${S.pcat === k ? 'on' : ''}" aria-selected="${S.pcat === k}">${k === 'all' ? tr(f, e) : catName(k)}</button>`).join('')}</div>` : ''}
      ${recent.length ? `<div class="ch-plab">${tr('اخیر', 'Recent')}</div><div class="ch-pchips">${recent.map(chip).join('')}</div>` : ''}
      <div class="ch-plab">${tr('پرطرفدار', 'Popular')}</div><div class="ch-pchips">${popular().map(chip).join('')}</div>
      <div class="ch-plab" id="ch-plabel">${tr('همه‌ی نمادها', 'All symbols')}</div><div class="ch-plist${g ? ' ch-prows' : ''}" id="ch-plist"><div class="ch-pempty">${tr('در حالِ بارگذاری…', 'Loading…')}</div></div></div>`;
    document.getElementById('det-sheet').classList.add('open');
    const all = await symbolsOf(S.src), list = $('ch-plist'), input = $('ch-psearch');
    if (!list || !input) return;
    const draw = () => {
      const raw = String(input.value || '').trim(), q = raw.toUpperCase().replace(/[^A-Z0-9]/g, ''), ql = raw.toLowerCase();
      let items = all.filter(s => (!g || S.pcat === 'all' || gMeta(s)?.[0] === S.pcat)
        && (!raw || s.includes(q) && q || (g && (gName(s).toLowerCase().includes(ql) || String(gMeta(s)?.[1] || '').toLowerCase().includes(ql))))).slice(0, 160);
      if (q && !items.includes(q) && /^[A-Z0-9]{1,15}$/.test(q) && /^[\x00-\x7F]*$/.test(raw)) items = [q, ...items];
      list.innerHTML = items.length ? items.map(g ? grow : chip).join('') : `<div class="ch-pempty">${tr('نمادی پیدا نشد', 'No symbols found')}</div>`;
    };
    const box = $('det-content').querySelector('.ch-pick');
    if (box) box.onclick = ev => { const b = ev.target.closest('[data-pcat]'); if (!b) return; S.pcat = b.dataset.pcat; box.querySelectorAll('[data-pcat]').forEach(x => { const on = x === b; x.classList.toggle('on', on); x.setAttribute('aria-selected', on); }); draw(); };
    input.oninput = draw; draw();
    input.onkeydown = ev => { if (ev.key === 'Enter') { const q = String(input.value || '').toUpperCase().replace(/[^A-Z0-9]/g, ''); if (q) setCoin(q); } };
  }
  function setCoin(c) {
    c = String(c || '').toUpperCase(); if (!/^[A-Z0-9]{1,15}$/.test(c)) return;
    if (typeof closeSheet === 'function') closeSheet();
    if (c === S.coin) return;
    if (rpOn()) rpExit(true, true);
    cancelDrawing(); S.coin = c; S.hist = []; S.redo = [];
    paintWL();
    remember(); const logo = $('ch-logo'); if (logo) logo.innerHTML = symLogo(c);
    loadSeries();
  }
  function setSrc(src) {
    if (!SOURCES.some(s => s.id === src) || src === S.src) return;
    if (rpOn()) rpExit(true, true);
    cancelDrawing();
    if (kindOf(src) !== kindOf() && S.store) {   // BTC در بازارهای جهانی معنا ندارد و GOLD در صرافیِ کریپتو: هر نوع آخرین نمادِ خودش
      const lk = S.store.prefs.lastk = { ...(S.store.prefs.lastk || {}) };
      lk[kindOf()] = S.coin;
      const nx = lk[kindOf(src)]; S.coin = /^[A-Z0-9]{1,15}$/.test(nx || '') ? nx : KIND_DEF[kindOf(src)];
      S.hist = []; S.redo = []; S.prec = null;
    }
    S.src = src; remember(); loadSeries(); S.q = {}; if (wlOpen()) { S.wlMenu = false; paintWL(); } wlPoll(); paintTools(); paintAlerts();
  }
  function setTf(tf) { if (!TFS.some(t => t.id === tf) || tf === S.tf) return; cancelDrawing(); if (rpOn() && !S.rp.sel) { rpPause(); S.rpPendT = S.rp.t; } else if (rpOn()) rpExit(true, true); S.tf = tf; remember(); loadSeries(); }
  function remember() { if (!S.store) return; S.store.last = { src: S.src, coin: S.coin, tf: S.tf }; if (!readOnly()) { L.s(cacheKey(), S.store); clearTimeout(S.saveTimer); S.saveTimer = setTimeout(save, 2500); } }

  // ── صفحه‌کلید (همان میان‌برهای TradingView) ──
  const KEYS = { t: 'scTrend', h: 'scHLine', j: 'scHRay', v: 'scVLine', c: 'scCross', f: 'scFib' };
  function onKey(ev) {
    if (ev.key === 'Control') S.ctrl = true;
    if (!$('screen-chart')?.classList.contains('active') || /INPUT|TEXTAREA|SELECT/.test(ev.target?.tagName || '')) return;
    if (!$('ch-modal')?.hidden) { const m = $('ch-modal'); if (ev.key === 'Escape' && m.onkeydown) m.onkeydown(ev); return; }   // Esc پنجره را می‌بندد حتی اگر فوکوس بیرونش باشد
    const k = String(ev.key || '').toLowerCase();
    if ((ev.key === 'Delete' || ev.key === 'Backspace') && S.selected) { ev.preventDefault(); removeId(S.selected); }
    else if ((ev.ctrlKey || ev.metaKey) && (k === 'y' || (k === 'z' && ev.shiftKey))) { ev.preventDefault(); redo(); }
    else if ((ev.ctrlKey || ev.metaKey) && k === 'z') { ev.preventDefault(); undo(); }
    else if (ev.altKey && ev.shiftKey && ev.code === 'KeyR') { ev.preventDefault(); startTool('scRect'); }
    else if (ev.altKey && !ev.shiftKey && !ev.ctrlKey && ev.code === 'KeyR') { ev.preventDefault(); resetView(); }
    else if (ev.altKey && !ev.shiftKey && !ev.ctrlKey && !ev.metaKey && ev.code === 'KeyA') { ev.preventDefault(); if (!readOnly()) alertDialog(null, lastClose()); }
    else if (wlOpen() && !ev.altKey && !ev.ctrlKey && !ev.metaKey && !ev.shiftKey && (ev.key === 'ArrowDown' || ev.key === 'ArrowUp') && !S.drawingId) { ev.preventDefault(); wlStep(ev.key === 'ArrowDown' ? 1 : -1); }
    else if ((ev.ctrlKey || ev.metaKey) && !ev.shiftKey && ev.code === 'KeyC' && S.selected && !String(window.getSelection?.() || '')) { if (copySel()) ev.preventDefault(); }
    else if ((ev.ctrlKey || ev.metaKey) && !ev.shiftKey && ev.code === 'KeyV' && S.clip) { if (pasteClip()) ev.preventDefault(); }
    else if (ev.shiftKey && !ev.altKey && !ev.ctrlKey && !ev.metaKey && ev.code === 'KeyF') { ev.preventDefault(); setMax(); }
    else if (ev.altKey && !ev.ctrlKey && !ev.metaKey && KEYS[ev.code?.replace('Key', '').toLowerCase()]) { ev.preventDefault(); startTool(KEYS[ev.code.replace('Key', '').toLowerCase()]); }
    else if (ev.key === 'Enter' && S.drawingId && T[S.recs.get(S.drawingId)?.n]?.multi) { ev.preventDefault(); pathFinish(); }
    else if (ev.key === 'Escape') {
      if (S.fly || S.pop || !$('ch-ctx')?.hidden) { closeFly(); closePop(); closeCtx(); }
      else if (S.drawingId || T[S.tool]?.pad || S.tool === 'eraser') { if (!pathFinish()) startTool('cursor'); }
      else if (S.rp?.sel) rpExit(true);
      else if (S.measureId) { dropMeasure(); paintTools(); }
      else if (S.selected) deselect();
      else if (S.max) setMax(false);
    }
  }
  function onKeyUp(ev) { if (ev.key === 'Control') S.ctrl = false; }

  async function mount(el) {
    const kc = window.klinecharts;
    if (!kc) throw new Error('klinecharts_missing');
    S.touch = window.matchMedia('(pointer: coarse)').matches;
    S.tol = S.touch ? 12 : 6; S.magTol = S.touch ? 28 : 16;
    registerOverlays();
    if (S.chart && S.root === el && el.querySelector('.ch-wrap')) { show(); return; }
    S.root = el; injectCss();
    await loadStore();
    const last = S.store.last || {}, pf = S.store.prefs;
    if (SOURCES.some(s => s.id === last.src)) S.src = last.src;
    if (/^[A-Z0-9]{1,15}$/.test(last.coin || '')) S.coin = last.coin;
    if (TFS.some(t => t.id === last.tf)) S.tf = last.tf;
    S.mag = [0, 1, 2].includes(pf.mag) ? pf.mag : 1; S.magLast = [1, 2].includes(pf.magLast) ? pf.magLast : 1;
    S.stay = !!pf.stay; S.lockAll = !!pf.lock; S.lang = pf.lang === 'en' ? 'en' : 'fa'; S.hidden = !!pf.hid; S.theme = pf.theme === 'light' || pf.theme === 'dark' ? pf.theme : (document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark');   // v26.75: پیش‌فرض = تمِ اپ
    S.ct = CT.includes(pf.ct) ? pf.ct : 'candle'; S.ys = pf.ys === 'log' || pf.ys === 'pct' ? pf.ys : null;
    S.cs = pf.cs && typeof pf.cs === 'object' ? JSON.parse(JSON.stringify(pf.cs)) : {};
    S.tz = tzOk(pf.tz) ? pf.tz : 'Asia/Tehran'; dtf = mkDtf(S.tz); clockFmt = null;
    while (S.cells?.length) cellDrop(S.cells.pop());
    el.innerHTML = shell();
    document.querySelectorAll('#ch-lang button').forEach(b => { const on = b.dataset.l === S.lang; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
    paintMax(); paintTheme(); paintAuto(); paintBar();
    paintTools(); status(S.loadedStore ? 'saved' : 'local'); if (!S.loadedStore && !L.g(cacheKey())) $('ch-save').textContent = '';
    const phone = window.matchMedia('(max-width: 600px)').matches;
    S.phone = phone;
    S.chart = kc.init($('ch-canvas'), { locale: 'en-US', timezone: S.tz, styles: stylesFor() });
    patchEngine(S.chart);
    S.chart.setLoadDataCallback(onLoadData);
    clearInterval(S.cdTimer); S.cdTimer = setInterval(cdTick, 1000);
    clearInterval(S.alTimer); S.alTimer = setInterval(() => { if (alertOk() && !document.hidden && $('screen-chart')?.classList.contains('active')) alertsLoad(); }, 60000);
    alertsLoad();
    S.chart.setOffsetRightDistance(48);
    applyIndicators(); cmpFromPrefs(); cmpApply();
    S.chart.subscribeAction('onZoom', saveZoomSoon);
    S.chart.subscribeAction('onVisibleRangeChange', cmpRescale);
    S.chart.subscribeAction('onCrosshairChange', d => laySync(S.chart, d));
    S.chart.subscribeAction('onCrosshairChange', d => magCross(S.chart, d));   // v26.93
    curHook($('ch-canvas'));                                                     // v26.93
    { // سبک و منطقه‌ی زمانیِ نمودارِ اصلی ⇒ نمودارهای کناری هم (تم، تنظیمات، منطقه‌ی زمانی)
      const ss = S.chart.setStyles.bind(S.chart), stz = S.chart.setTimezone.bind(S.chart);
      S.chart.setStyles = st => { ss(st); for (const c of S.cells) { try { c.chart?.setStyles(cellStyles()); } catch (_) {} } };
      S.chart.setTimezone = z => { stz(z); for (const c of S.cells) { try { c.chart?.setTimezone(z); } catch (_) {} } };
    }
    window.matchMedia('(min-width: 900px)').addEventListener?.('change', () => layApply());
    setTimeout(layApply, 0);
    for (const a of ['onZoom', 'onScroll', 'onVisibleRangeChange']) S.chart.subscribeAction(a, updRTSoon);
    S.chart.subscribeAction('onPaneDrag', () => setTimeout(savePaneHeights, 50));
    S.chart.subscribeAction('onTooltipIconClick', d => {
      if (!d?.indicatorName || readOnly()) return;
      const cm = /^CMP(\d)$/.exec(d.indicatorName); if (cm) { if (d.iconId === 'del') cmpRemove(+cm[1]); else cmpDialog(); return; }
      if (d.iconId === 'set') openIndSettings(d.indicatorName);
      else if (d.iconId === 'del' && (S.store.prefs.ind || []).includes(d.indicatorName)) removeIndicator(d.indicatorName);
    });
    const cv = $('ch-canvas');
    if ('ResizeObserver' in window) new ResizeObserver(() => S.chart && S.chart.resize()).observe(cv);
    noNativeDrag(cv); touchDraw(cv);
    // v26.54: بازپخش — خطِ قرمز دنبالِ نشانگر؛ کلیک/ضربه (نه کشیدن) روی هر جای نمودار = کندلِ شروع
    let rpDown = null;
    cv.addEventListener('pointermove', e => { if (S.rp?.sel) rpLineAt(e.clientX); });
    cv.addEventListener('pointerleave', () => { if (S.rp?.sel && !S.touch) rpHideLine(); });
    cv.addEventListener('pointerdown', e => { if (S.rp?.sel && e.button === 0) { rpDown = { x: e.clientX, y: e.clientY }; rpLineAt(e.clientX); } }, true);
    cv.addEventListener('pointerup', e => { if (S.rp?.sel && rpDown && Math.hypot(e.clientX - rpDown.x, e.clientY - rpDown.y) < 8) rpPick(e.clientX); rpDown = null; }, true);
    $('ch-rp')?.addEventListener('click', rpClick);
    $('ch-rp')?.addEventListener('change', e => { if (e.target.matches('[data-rpspd]')) rpSpeed(e.target.value); });
    window.addEventListener('keydown', onRpKey, true);
    cv.addEventListener('touchstart', e => {   // v26.49: دو انگشتِ بالا و پایینِ هم = زومِ قیمت؛ کنارِ هم = زومِ زمان
      if (e.touches.length !== 2) return;
      const a = e.touches[0], b = e.touches[1];
      S.pinch = { vert: Math.abs(a.clientY - b.clientY) > 1.4 * Math.abs(a.clientX - b.clientX) };
    }, { capture: true, passive: true });
    // جای آخرین اشاره (برای دوضربه‌ی سریع)، خط‌کش با Shift، و پاک شدنِ خط‌کش با کلیکِ بعدی
    cv.addEventListener('pointerdown', e => {
      const r = cv.getBoundingClientRect(); S.lastPtr = { x: e.clientX - r.left, y: e.clientY - r.top };
      if (S.measureId && !S.drawingId) { dropMeasure(); paintTools(); }
      if (e.shiftKey && S.tool === 'cursor' && !readOnly()) startTool('scMeasure');
    }, true);
    cv.addEventListener('dblclick', () => { if (S.drawingId) pathFinish(); });
    cv.addEventListener('contextmenu', e => {
      e.preventDefault();
      if (e.pointerType === 'mouse' && !readOnly() && (S.drawingId || T[S.tool]?.pad)) { if (!pathFinish()) startTool('cursor'); return; }
      // v26.53: جای خالی ⇒ منوی نمودار (هشدار/خطِ افقی در این قیمت)؛ راست‌کلیکِ شکل یا لغوِ رسم همین الان منوی خودش را داشت
      if (e.pointerType && e.pointerType !== 'mouse') return;
      if (Date.now() - (S.ctxAt || 0) < 300 || S.tool !== 'cursor') return;
      chartCtx(e);
    });
    // کشیدن یا دوبار-کلیکِ محورِ قیمت هم حالتِ خودکار را عوض می‌کند ⇒ دکمه‌ی A همگام بماند
    for (const t of ['pointerup', 'dblclick']) cv.addEventListener(t, () => setTimeout(paintAuto, 0));
    padEvents($('ch-pad'));
    const wlp = $('ch-wl'); wlp.addEventListener('click', wlClick); wlp.addEventListener('pointerdown', wlPointerDown);
    wlp.addEventListener('keydown', e => { if (e.target.id === 'ch-wlname') { if (e.key === 'Enter') { e.preventDefault(); wlSaveName(); } else if (e.key === 'Escape') { e.stopPropagation(); S.wlRename = null; paintWL(); } } });
    setInterval(() => wlPoll(), 8000);
    if (pf.wlo && wide()) toggleWL(true);
    document.addEventListener('keydown', onKey);
    window.addEventListener('keydown', onNudgeKey, true);   // پیش از کتابخانه (که Shift+←/→ را برای جابه‌جاییِ نمودار می‌گیرد)
    document.addEventListener('keyup', onKeyUp);
    window.addEventListener('blur', () => { S.ctrl = false; });
    // بستنِ منوها با کلیکِ بیرون
    document.addEventListener('pointerdown', e => {
      const t = e.target;
      if (S.fly && !t.closest?.('#ch-fly, .ch-gw')) closeFly();
      if (S.pop && !t.closest?.('#ch-pop, .ch-selb, .ch-gw')) closePop();
      if (!$('ch-ctx')?.hidden && !t.closest?.('#ch-ctx')) closeCtx();
      if (!$('ch-indm')?.hidden && !t.closest?.('#ch-indm, .ch-indb')) $('ch-indm').hidden = true;
    }, true);
    // مرورگر خودش از تمام‌صفحه بیرون آمد (Esc / حرکتِ گوشی) ⇒ پوشش هم برداشته شود
    document.addEventListener('fullscreenchange', () => { if (!document.fullscreenElement && S.max) setMax(false); });
    document.addEventListener('visibilitychange', () => { if (!document.hidden && $('screen-chart')?.classList.contains('active')) startPoll(); });
    window.addEventListener('online', () => { if (S.store && !readOnly()) save(); });
    await loadSeries();
  }
  // ظاهرِ تازه‌ی نمودار (v26.39–40: دکمه‌ی زبان، قلمِ انگلیسی، تمام‌صفحه، گوشیِ باریک، تنظیماتِ اندیکاتور) همراهِ خودِ
  // chart.js می‌آید و فقط با باز شدنِ نمودار بار می‌شود، نه با کلِ اپ (اپِ اصلی روی اینترنتِ ایران سبک بماند).
  const CHART_CSS = `.ch-lang{flex:0 0 auto;display:flex;background:var(--surface);border:1px solid var(--border);border-radius:11px;padding:3px;gap:2px}.ch-lang button{background:none;border:0;color:var(--text2);font:600 12px var(--f-body);padding:6px 8px;border-radius:8px;cursor:pointer;min-height:34px;min-width:34px}.ch-lang button[lang=en]{font-family:var(--f-mono);letter-spacing:.3px}.ch-lang button.on{background:var(--gold);color:#0b1e21}.ch-wrap[dir=ltr],.ch-pick[dir=ltr]{--f-body:-apple-system,BlinkMacSystemFont,'Trebuchet MS',Roboto,Ubuntu,'Segoe UI',sans-serif;font-family:var(--f-body)}.ch-fullb{flex:0 0 auto;display:flex;align-items:center;justify-content:center;width:36px;min-height:34px;padding:0;background:var(--surface);border:1px solid var(--border);color:var(--text2);border-radius:9px;cursor:pointer}.ch-fullb svg{width:17px;height:17px}.ch-fullb.on{border-color:var(--gold-dim);color:var(--gold);background:rgba(75,200,173,.1)}html.ch-max,html.ch-max body{overflow:hidden}html.ch-max .chart-screen.active{position:fixed;inset:0;z-index:150;height:100dvh;max-width:none;margin:0;background:var(--bg);padding:calc(var(--safe-top,0px) + 8px) max(8px,env(safe-area-inset-right)) calc(var(--safe-bottom,0px) + 2px) max(8px,env(safe-area-inset-left))}html.ch-max .chart-screen .mkt-tabs{display:none}@media(orientation:landscape) and (max-height:520px){html.ch-max .ch-main{flex-direction:row}html.ch-max .ch-tb{order:0;flex-direction:column;align-items:center;width:46px;gap:2px;overflow-y:auto;overflow-x:hidden;padding:2px 0;-webkit-mask-image:none;mask-image:none}html.ch-max .ch-tool{width:40px;height:34px;background:none;border-color:transparent;border-radius:8px}html.ch-max .ch-sep{flex:0 0 1px;align-self:stretch;height:1px;margin:3px 7px}html.ch-max .ch-foot{display:none}html.ch-max .ch-wrap{gap:5px}}@media(min-width:900px){html.ch-max .chart-screen.active{padding:10px 14px 4px}}@media(max-width:600px){.ch-lang button{padding:4px 6px;min-width:32px}}@media(max-width:380px){.ch-bar{gap:6px}.ch-tfs{gap:3px}.ch-tfs button{font-size:11px;padding:6px 1px}}.ch-indr{display:flex;align-items:center;gap:2px}.ch-indr .ch-indi{flex:1;min-width:0}.ch-indi small{margin-inline-start:auto;font:500 10.5px var(--f-mono);color:var(--muted);padding-inline-start:10px}.ch-indg{flex:0 0 auto;width:36px;height:36px;display:flex;align-items:center;justify-content:center;background:none;border:0;border-radius:9px;color:var(--muted);cursor:pointer}.ch-indg:hover,.ch-indg:focus-visible{color:var(--text);background:rgba(255,255,255,.05)}.ch-indg svg{width:17px;height:17px}.ch-sdef{margin-inline-end:auto}.ch-merr{color:var(--red);font-size:12px;margin-top:6px}.ch-merr[hidden]{display:none}.ch-thm{flex:0 0 auto;display:flex;align-items:center;justify-content:center;width:38px;height:38px;padding:0;background:var(--surface);border:1px solid var(--border);color:var(--text2);border-radius:11px;cursor:pointer}.ch-thm svg{width:18px;height:18px}.ch-thm:hover{color:var(--text)}@media(max-width:600px){.ch-coin{min-width:0;flex:0 1 auto;overflow:hidden}.ch-cname{min-width:0}.ch-cl{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.ch-thm{width:34px;height:34px}}.ch-indi i{display:flex;align-items:center;justify-content:center;font:800 11px/1 system-ui,sans-serif;color:#0b1e21}.ch-indi.on i::after{content:'✓'}.chs{width:min(470px,100%);padding:0;gap:0;display:flex;flex-direction:column;max-height:calc(100% - 8px);overflow:hidden;overflow:clip}.ch-stage{overflow:clip}.chs-top,.chs-tabs,.chs-foot{flex:none}.chs-top{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:12px 14px 6px}.chs-top b{font:700 14.5px var(--f-body);color:var(--text)}.chs-x{width:32px;height:32px;display:flex;align-items:center;justify-content:center;background:none;border:0;border-radius:8px;color:var(--muted);cursor:pointer}.chs-x:hover{background:rgba(127,127,127,.14);color:var(--text)}.chs-x svg{width:16px;height:16px}.chs-tabs{display:flex;gap:2px;padding:0 10px;border-bottom:1px solid var(--border);overflow-x:auto;scrollbar-width:none}.chs-tabs button{flex:0 0 auto;background:none;border:0;border-bottom:2px solid transparent;color:var(--text2);font:600 12.5px var(--f-body);padding:9px 10px;cursor:pointer;margin-bottom:-1px}.chs-tabs button.on{color:var(--text);border-bottom-color:var(--gold)}.chs-body{position:relative;overflow:auto;padding:12px 14px;flex:1;min-height:0;overscroll-behavior:contain}.chs-p{display:grid;gap:8px}.chs-r{display:flex;align-items:center;justify-content:space-between;gap:10px;min-height:34px;font-size:12.5px;color:var(--text2)}.chs-l{display:flex;flex-direction:column;line-height:1.5}.chs-l small{font:500 10.5px var(--f-mono);color:var(--muted)}.chs-c{display:flex;align-items:center;gap:6px;flex-wrap:wrap;justify-content:flex-end}.chs-ck{display:flex;align-items:center;gap:9px;cursor:pointer;color:var(--text2);font-size:12.5px;line-height:1.6}.chs-ck input,.chs-lv input[type=checkbox]{width:17px;height:17px;margin:0;accent-color:var(--gold);flex:none}.chs-sw{width:32px;height:28px;border-radius:7px;border:1px solid var(--border2);background:linear-gradient(var(--c),var(--c)) center/18px 14px no-repeat,var(--surface);cursor:pointer;padding:0;flex:none}.chs-sw.sm{width:28px;height:26px;background-size:14px 12px}.chs-seg{display:flex;border:1px solid var(--border2);border-radius:8px;overflow:hidden}.chs-seg button{background:var(--surface);border:0;color:var(--text2);min-width:34px;height:28px;padding:0 8px;cursor:pointer;display:flex;align-items:center;justify-content:center;font:600 11.5px var(--f-body)}.chs-seg button+button{border-inline-start:1px solid var(--border2)}.chs-seg button.on{background:rgba(75,200,173,.2);color:var(--gold-light)}.chs-wl{display:block;width:18px;height:var(--w);background:currentColor;border-radius:1px}.chs-sl{display:block;width:20px;border-top:2px solid currentColor}.chs-sl.s1{border-top-style:dashed}.chs-sl.s2{border-top-style:dotted}.chs-op{gap:8px}.chs-op input{width:110px;accent-color:var(--gold)}.chs-op b{font:600 11px var(--f-mono);color:var(--muted);min-width:36px;text-align:end}.chs-h{font:700 12px var(--f-body);color:var(--text);margin-top:6px}.chs-lvs{display:grid;grid-template-columns:1fr 1fr;gap:6px 14px}.chs-lv{display:flex;align-items:center;gap:6px;min-width:0}.chs-lvv{width:100%;min-width:0;height:28px;background:var(--surface);border:1px solid var(--border2);border-radius:7px;color:var(--text);font:600 12px var(--f-mono);padding:0 7px}.chs-lvv.bad,.chs-in.bad{border-color:var(--red)!important}.chs-in{width:min(200px,55%);margin:0;flex:none;padding:7px 10px;font-size:13px}.chs-ta{margin:0;font-size:13px}.chs-hint{font-size:11.5px;color:var(--muted);line-height:1.8}.chs-vis{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}.chs-pal{position:absolute;z-index:3;background:var(--card);border:1px solid var(--border2);border-radius:11px;padding:6px;box-shadow:0 14px 34px -10px rgba(0,0,0,.55);width:min(284px,calc(100% - 8px))}.chs-pal .ch-pal{grid-template-columns:repeat(auto-fill,26px)}.ch-pal.ch-grid,.chs-pal .ch-pal.ch-grid{grid-template-columns:repeat(10,22px);gap:4px;padding:4px}.ch-grid .ch-dot{width:22px;height:22px;border-radius:5px;border-width:1px}.ch-grid .ch-dot.on{border-width:2px}.ch-grid .ch-dot:focus-visible{outline:2px solid var(--gold);outline-offset:1px}.ch-cc{position:relative;display:grid;place-items:center;background:conic-gradient(#F23645,#FFEB3B,#4CAF50,#00BCD4,#2962FF,#9C27B0,#F23645);overflow:hidden}.ch-cc::after{content:'+';color:#fff;font:700 15px/1 system-ui,sans-serif;text-shadow:0 1px 2px rgba(0,0,0,.6)}.ch-cc input{position:absolute;inset:0;width:100%;height:100%;opacity:0;cursor:pointer;border:0;padding:0}.chs-foot{display:flex;align-items:center;gap:8px;padding:10px 14px;border-top:1px solid var(--border)}.chs-foot .btn{width:auto;margin:0;padding:8px 14px;font-size:12.5px;border-radius:9px;box-shadow:none}.chs-tpl{position:relative;margin-inline-end:auto}.chs-tm{position:absolute;bottom:calc(100% + 6px);inset-inline-start:0;background:var(--card);border:1px solid var(--border2);border-radius:10px;padding:4px;display:grid;min-width:200px;box-shadow:0 14px 34px -10px rgba(0,0,0,.55);z-index:4}.chs-tm button{background:none;border:0;color:var(--text2);text-align:start;padding:9px 10px;border-radius:7px;cursor:pointer;font:600 12.5px var(--f-body)}.chs-tm button:hover{background:rgba(127,127,127,.14);color:var(--text)}.chs-p[hidden],.chs-pal[hidden],.chs-tm[hidden]{display:none}@media(max-width:600px){.chs-foot .btn{padding:8px 10px}.chs-lvs{gap:6px 10px}}.ch-wrap[data-theme=light]{--surface:#fff;--surface2:#f0f3fa;--card:#fff;--border:#e0e3eb;--border2:#d1d4dc;--text:#131722;--text2:#434651;--muted:#787b86;--gold:#26a086;--gold-light:#1a8870;--gold-dim:#6bc9b5;--green:#089981;--red:#f23645;background:#fff;color:#131722;border-radius:14px;padding:8px;color-scheme:light}.ch-wrap[data-theme=light] .ch-stage{background:#fff;border-color:#e0e3eb}.ch-wrap[data-theme=light] .ch-msg{background:rgba(255,255,255,.82)}.ch-wrap[data-theme=light] .ch-hint{background:rgba(255,255,255,.98);box-shadow:0 4px 14px rgba(19,23,34,.14)}.ch-wrap[data-theme=light] .ch-fly,.ch-wrap[data-theme=light] .ch-pop,.ch-wrap[data-theme=light] .ch-ctx,.ch-wrap[data-theme=light] .ch-tree,.ch-wrap[data-theme=light] .ch-indm,.ch-wrap[data-theme=light] .ch-sel{background:#fff;box-shadow:0 10px 30px -8px rgba(19,23,34,.25)}.ch-wrap[data-theme=light] .ch-flyh{background:#fff}.ch-wrap[data-theme=light] .ch-modal{background:rgba(19,23,34,.32)}.ch-wrap[data-theme=light] .ch-mcard,.ch-wrap[data-theme=light] .chs-pal,.ch-wrap[data-theme=light] .chs-tm{box-shadow:0 18px 44px -12px rgba(19,23,34,.35)}.ch-wrap[data-theme=light] .ch-flyi:hover,.ch-wrap[data-theme=light] .ch-popi:hover,.ch-wrap[data-theme=light] .ch-selb:hover,.ch-wrap[data-theme=light] .ch-ctxi:hover,.ch-wrap[data-theme=light] .ch-indg:hover,.ch-wrap[data-theme=light] .ch-tool:not(:disabled):not(.on):hover{background:rgba(19,23,34,.06)}.ch-wrap[data-theme=light] .ch-tool.on,.ch-wrap[data-theme=light] .ch-flyi.on,.ch-wrap[data-theme=light] .ch-selb.on,.ch-wrap[data-theme=light] .ch-tri.on,.ch-wrap[data-theme=light] .chs-seg button.on{background:rgba(38,160,134,.13)}.ch-wrap[data-theme=light] .ch-tfs button.on{background:rgba(38,160,134,.1)}.ch-wrap[data-theme=light] .ch-srcs button.on,.ch-wrap[data-theme=light] .ch-lang button.on{background:#131722;color:#fff}.ch-wrap[data-theme=light] .ch-dot{border-color:rgba(19,23,34,.12)}.ch-wrap[data-theme=light] .ch-dot.on{border-color:#131722;box-shadow:0 0 0 2px rgba(19,23,34,.15)}.ch-wrap[data-theme=light] .btn-ghost:hover{background:rgba(19,23,34,.05)}.ch-wrap[data-theme=light] .ch-indi i{border-color:#b2b5be}html.ch-max .chart-screen.active:has(.ch-wrap[data-theme=light]){background:#fff}html.ch-max .ch-wrap[data-theme=light]{border-radius:0;padding:0}.ch-auto{position:absolute;right:4px;bottom:3px;z-index:2;min-width:24px;height:20px;padding:0 5px;border-radius:5px;border:1px solid var(--border2);background:var(--surface);color:var(--muted);font:700 11px var(--f-mono);cursor:pointer;line-height:1}.ch-auto.on{color:var(--gold-light);border-color:var(--gold-dim)}@media(max-width:600px){.ch-auto{height:24px;min-width:28px}}.ch-tfb{display:none;flex:0 0 auto;align-items:center;gap:4px;background:var(--surface);border:1px solid var(--border);color:var(--text);font:700 12.5px var(--f-mono);padding:6px 10px;border-radius:9px;cursor:pointer;min-height:34px}.ch-tfb svg{width:14px;height:14px;color:var(--muted)}.ch-bb svg{width:18px;height:18px}.ch-auto{min-width:20px;height:18px;font-size:10.5px;padding:0 4px}#ch-log{right:27px}#ch-pct{right:50px}.ch-rt{position:absolute;bottom:30px;right:74px;z-index:2;width:30px;height:26px;display:flex;align-items:center;justify-content:center;border-radius:7px;border:1px solid var(--border2);background:var(--surface);color:var(--text2);cursor:pointer;box-shadow:0 4px 14px rgba(0,0,0,.35)}.ch-rt[hidden]{display:none}.ch-rt svg{width:15px;height:15px}.ch-rt:hover{color:var(--text)}.ch-cti svg{width:20px;height:20px;flex:none}.ch-inds{margin:0 0 4px;padding:8px 10px;font-size:12.5px}.ch-indm{max-height:calc(100% - 16px);grid-template-rows:auto minmax(0,1fr)}.ch-indlist{display:grid;align-content:start;gap:2px;min-height:0;overflow:auto;overscroll-behavior:contain}@media(max-width:600px){.ch-tfs{display:none}.ch-tfb{display:flex}.ch-auto{height:24px;min-width:26px;font-size:11px}#ch-log{right:33px}#ch-pct{right:62px}.ch-rt{right:64px;bottom:34px;width:34px;height:30px}}@media(max-width:380px){.ch-indb span{display:none}.ch-bar{gap:5px}}.ch-main{position:relative}.ch-wl{display:flex;flex-direction:column;background:var(--card);border:1px solid var(--border);border-radius:13px;overflow:hidden;min-height:0;color:var(--text)}.ch-wl[hidden]{display:none}@media(min-width:900px){.ch-wl{flex:0 0 280px;width:280px}}@media(max-width:899px){.ch-wl{position:absolute;inset:0;z-index:11;box-shadow:0 18px 44px -12px rgba(0,0,0,.6)}}.ch-wlh{display:flex;align-items:center;gap:2px;padding:6px;border-bottom:1px solid var(--border);flex:none}.ch-wlsel{flex:1;min-width:0;display:flex;align-items:center;gap:6px;background:none;border:0;color:var(--text);font:700 13px var(--f-body);padding:6px 8px;border-radius:8px;cursor:pointer;text-align:start}.ch-wlsel:hover{background:rgba(127,127,127,.1)}.ch-wlsel b{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.ch-wlsel small{color:var(--muted);font:500 11px var(--f-mono)}.ch-wlsel svg{width:14px;height:14px;color:var(--muted);flex:none}.ch-wlbtn{flex:none;width:34px;height:34px;display:flex;align-items:center;justify-content:center;background:none;border:0;border-radius:8px;color:var(--text2);cursor:pointer;padding:0}.ch-wlbtn svg{width:18px;height:18px}.ch-wlbtn:hover{background:rgba(127,127,127,.12);color:var(--text)}.ch-wlbtn.on{color:var(--gold-light);background:rgba(75,200,173,.14)}.ch-wlm{display:grid;padding:4px;border-bottom:1px solid var(--border);gap:1px;flex:none;max-height:45%;overflow:auto}.ch-wlm hr{border:0;border-top:1px solid var(--border);margin:4px 2px}.ch-wlm .ch-popi small{margin-inline-start:auto;font:500 10.5px var(--f-mono);color:var(--muted)}.ch-wlmi{background:none;border:0;color:var(--text2);text-align:start;padding:9px 10px;border-radius:7px;cursor:pointer;font:600 12.5px var(--f-body)}.ch-wlmi:hover{background:rgba(127,127,127,.12);color:var(--text)}.ch-wlmi.del{color:var(--red)}.ch-wlin{display:flex;align-items:center;gap:6px;padding:6px;border-bottom:1px solid var(--border);flex:none}.ch-wlin .fi{margin:0;padding:7px 10px;font-size:13px;min-width:0}.ch-wlin .btn{width:auto;margin:0;padding:7px 12px;font-size:12.5px;box-shadow:none;flex:none}.ch-wlcols,.ch-wlr{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,1fr) 64px 22px;align-items:center;gap:4px}.ch-wlcols{padding:3px 8px;border-bottom:1px solid var(--border);flex:none}.ch-wlcols button{background:none;border:0;color:var(--muted);font:600 11px var(--f-body);text-align:start;padding:5px 2px;cursor:pointer;white-space:nowrap}.ch-wlcols button:hover{color:var(--text)}.ch-wlcols button:nth-child(2),.ch-wlcols button:nth-child(3){text-align:end}.ch-wll{flex:1;min-height:0;overflow:auto;overscroll-behavior:contain;padding:2px 0}.ch-wlr{position:relative;padding:7px 8px;cursor:pointer;border-inline-start:2px solid transparent;min-height:38px}.ch-wlr:hover{background:rgba(127,127,127,.08)}.ch-wlr.on{background:rgba(75,200,173,.12);border-inline-start-color:var(--gold)}.ch-wlr.drag{opacity:.75;background:rgba(75,200,173,.2);z-index:1}.ch-wls{display:flex;align-items:center;gap:7px;min-width:0}.ch-wls .t-icon{width:20px;height:20px;border-radius:6px;flex:none}.ch-wls b{font:700 12.5px var(--f-mono);color:var(--text);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.ch-wlp{font:600 12px var(--f-mono);color:var(--text);text-align:end;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;border-radius:4px;padding:1px 2px}.ch-wlch{font:600 11.5px var(--f-mono);text-align:end;color:var(--muted);white-space:nowrap}.ch-wlch.up{color:var(--green)}.ch-wlch.down{color:var(--red)}.ch-wlp.fu{animation:chfu .9s}.ch-wlp.fd{animation:chfd .9s}@keyframes chfu{0%{background:rgba(8,153,129,.38)}100%{background:transparent}}@keyframes chfd{0%{background:rgba(242,54,69,.38)}100%{background:transparent}}.ch-wlrm{width:22px;height:22px;display:flex;align-items:center;justify-content:center;background:none;border:0;border-radius:6px;color:var(--muted);cursor:pointer;visibility:hidden;padding:0}.ch-wlrm svg{width:13px;height:13px}.ch-wlrm:hover{color:var(--red);background:rgba(242,54,69,.1)}.ch-wl.edit .ch-wlrm{visibility:visible}.ch-wlg{position:absolute;inset-inline-start:0;top:0;bottom:0;width:16px;display:none;align-items:center;justify-content:center;color:var(--muted);cursor:grab;touch-action:none}.ch-wlg svg{width:12px;height:12px}.ch-wl.edit .ch-wlg{display:flex}.ch-wl.edit .ch-wlr{padding-inline-start:18px}@media(hover:hover){.ch-wlr:hover .ch-wlrm{visibility:visible}.ch-wlr:hover .ch-wlg{display:flex}}.ch-wlf{flex:none;padding:6px 10px;border-top:1px solid var(--border);font-size:10.5px;color:var(--muted)}.ch-pchip.on{border-color:var(--gold-dim);background:rgba(75,200,173,.12)}.ch-pchip i{font-style:normal;margin-inline-start:4px;color:var(--muted);font-weight:700}.ch-pchip.on i{color:var(--gold-light)}.ch-wdone{margin-top:12px}@media(max-width:420px){.ch-indb span{display:none}}.ch-hintx{pointer-events:auto;display:inline-flex;align-items:center;justify-content:center;width:22px;height:22px;margin-inline-start:8px;vertical-align:middle;border:0;border-radius:50%;background:rgba(127,127,127,.2);color:inherit;cursor:pointer;padding:0}.ch-hintx svg{width:12px;height:12px}.ch-hintx:hover{background:rgba(242,54,69,.2);color:var(--red)}@media(pointer:coarse){.ch-hintx{width:28px;height:28px;margin-inline-start:6px}.ch-hintx svg{width:14px;height:14px}}.chs-bv{width:58px;flex:none}.chs-in:disabled{opacity:.45}.chs-rng{width:96px;accent-color:var(--gold)}.chs-pv{font:600 11px var(--f-mono);color:var(--muted);min-width:34px;text-align:end}@media(max-width:420px){.chs-rng{width:72px}.chs-bv{width:52px}}.ch-ur{display:flex;gap:4px;flex:0 0 auto}.ch-ur[hidden]{display:none}.ch-ur .ch-fullb:disabled{opacity:.38;cursor:default}.ch-tfm{flex:0 0 auto;display:flex;align-items:center;justify-content:center;background:var(--surface);border:1px solid var(--border);color:var(--text2);border-radius:9px;cursor:pointer;min-height:34px;width:28px;padding:0}.ch-tfm svg{width:14px;height:14px}.ch-tfs button.ch-tfx{border-style:dashed}.ch-tfr{display:flex;align-items:center;gap:2px}.ch-tfr .ch-popi{flex:1;min-width:0}.ch-tfr .ch-popi small{margin-inline-start:auto;color:var(--muted);font-size:11px}.ch-tfst{flex:none;width:32px;height:32px;border:0;background:none;color:var(--muted);font-size:16px;cursor:pointer;border-radius:8px}.ch-tfst.on{color:var(--gold)}.ch-tfst:hover{background:rgba(127,127,127,.12)}.ch-srcb{display:flex;align-items:center;gap:4px}.ch-srcb svg{width:13px;height:13px}.ch-psep{flex:0 0 1px;align-self:stretch;background:var(--border);margin:4px 2px}.ch-pcats{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;margin:8px 0 2px}.ch-pcats button{flex:0 0 auto;background:var(--surface);border:1px solid var(--border);color:var(--text2);font:600 12px var(--f-body);padding:6px 11px;border-radius:99px;cursor:pointer}.ch-pcats button.on{border-color:var(--gold-dim);color:var(--gold);background:rgba(75,200,173,.1)}.ch-prows{display:grid;gap:2px}.ch-prow{display:grid;grid-template-columns:24px 78px minmax(0,1fr) auto;align-items:center;gap:8px;background:none;border:0;border-bottom:1px solid var(--border);color:var(--text);padding:8px 4px;cursor:pointer;text-align:start}.ch-prow:hover{background:rgba(127,127,127,.08)}.ch-prow b{font:700 12.5px var(--f-mono)}.ch-prow span{font-size:12.5px;color:var(--text2);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.ch-prow small{font-size:10.5px;color:var(--muted)}.ch-prow .t-icon{width:22px;height:22px}.ch-gico{display:flex;align-items:center;justify-content:center;font:800 8.5px/1 var(--f-mono);letter-spacing:-.2px;color:#fff;background:#5d606b}.ch-gico[data-k=fx]{background:#2962ff}.ch-gico[data-k=metal]{background:#b8860b}.ch-gico[data-k=energy]{background:#3a3f4b}.ch-gico[data-k=index]{background:#7e57c2}.ch-gico[data-k=stock]{background:#089981}.ch-gico[data-k=agri]{background:#6d8b2f}.ch-gico[data-k=coin]{background:#2aa086}.ch-gico[data-k=crypto]{background:#e8892c}@media(max-width:600px){.ch-bar{gap:5px}.ch-bar .ch-fullb{width:32px}.ch-ur{gap:3px}}@media(max-width:380px){.ch-bar{gap:3px}.ch-ur{gap:3px}.ch-bar .ch-fullb{width:28px}.ch-bar .ch-indb{padding:6px 6px}.ch-tfb{padding:6px 5px;gap:2px}}.ch-pop{max-height:calc(100% - 8px);overflow-y:auto;overscroll-behavior:contain}.ch-fly{scroll-padding-top:52px}.ch-clock{background:none;border:0;color:var(--muted);font:600 11px var(--f-mono);cursor:pointer;padding:2px 4px;border-radius:6px;margin-inline-start:auto;direction:ltr}.ch-clock:hover{color:var(--text);background:rgba(127,127,127,.12)}.ch-alertb svg{width:16px;height:16px}.ch-alertb:disabled{opacity:.4;cursor:default}@media(max-width:600px){.ch-alertb{display:none}}.ch-almod .chs-seg{flex-wrap:wrap}.ch-almod .chs-seg button{padding:0 9px}.chs-rw{flex-wrap:wrap}.chs-rw .chs-seg,.chs-rw .chs-c{max-width:100%}.ch-alnote{background:rgba(255,152,0,.1);border:1px solid rgba(255,152,0,.35);border-radius:10px;padding:10px;font-size:12.5px;line-height:1.9;color:var(--text)}.ch-alnote .btn{width:auto;margin:6px 0 0;padding:6px 12px;font-size:12px}.ch-ctxi:disabled{opacity:.5;cursor:default}.ch-tool[data-t=alert]:disabled{opacity:.35}.ch-rp{position:absolute;left:8px;right:8px;margin-inline:auto;width:max-content;bottom:34px;z-index:7;display:flex;align-items:center;gap:4px;flex-wrap:wrap;justify-content:center;max-width:calc(100% - 16px);background:var(--card);border:1px solid var(--border2);border-radius:12px;padding:5px 6px;box-shadow:0 12px 30px -10px rgba(0,0,0,.6)}.ch-rp[hidden]{display:none}.ch-rpbtn{display:flex;align-items:center;justify-content:center;gap:4px;min-width:34px;height:32px;padding:0 7px;border:1px solid var(--border);background:var(--surface);color:var(--text2);border-radius:8px;cursor:pointer;font:600 12px var(--f-body)}.ch-rpbtn svg{width:16px;height:16px}.ch-rpbtn:hover:not(:disabled){color:var(--text);border-color:var(--border2)}.ch-rpbtn:disabled{opacity:.4;cursor:default}.ch-rpbtn.main{background:var(--gold);color:#0b1e21;border-color:var(--gold)}.ch-rpbtn.buy{color:#fff;background:#089981;border-color:#089981}.ch-rpbtn.sell{color:#fff;background:#F23645;border-color:#F23645}.ch-rpbtn.x{border-color:transparent;background:none}.ch-rpspd{height:32px;border:1px solid var(--border);background:var(--surface);color:var(--text);border-radius:8px;font:600 12px var(--f-mono);padding:0 4px}.ch-rpsep{width:1px;align-self:stretch;background:var(--border);margin:2px 2px}.ch-rpst{font:600 11.5px var(--f-mono);color:var(--muted);padding:0 4px;white-space:nowrap}.ch-rpst .up{color:var(--green)}.ch-rpst .down{color:var(--red)}.ch-rphint{font-size:12px;color:var(--text2);padding:0 6px}.ch-rpline{position:absolute;top:0;bottom:30px;width:0;border-left:2px solid #F23645;z-index:7;pointer-events:none}.ch-rpline[hidden]{display:none}.ch-rpline span{position:absolute;top:6px;left:6px;white-space:nowrap;background:#F23645;color:#fff;font:600 11px var(--f-body);padding:2px 6px;border-radius:5px}.ch-stage.rp-sel #ch-canvas{cursor:col-resize}.ch-rpb.on{border-color:var(--gold-dim);color:var(--gold);background:rgba(75,200,173,.1)}@media(max-width:600px){.ch-rpb{display:none}.ch-rp{bottom:40px;gap:3px}.ch-rpbtn{min-width:30px;height:30px;padding:0 6px}.ch-rpst{text-align:center;padding:0 2px}.ch-rp .ch-rpbtn.x{min-width:30px}}@media(min-width:601px){.ch-bar{gap:6px}.ch-tfs{gap:3px}.ch-tfs button{min-width:36px;padding:6px 8px}}.ch-cmpb{flex:0 0 auto;display:flex;align-items:center;justify-content:center;width:34px;height:34px;padding:0;background:var(--surface);border:1px solid var(--border);color:var(--text2);border-radius:50%;cursor:pointer}.ch-cmpb svg{width:18px;height:18px}.ch-cmpb:hover{color:var(--text)}.ch-cmpb.on{color:var(--gold);border-color:var(--gold-dim);background:rgba(75,200,173,.1)}@media(max-width:600px){.ch-cmpb{display:none}}.ch-indm{grid-template-rows:auto auto minmax(0,1fr)}.ch-cmpi{display:flex;align-items:center;gap:8px;width:100%;background:none;border:0;border-bottom:1px solid var(--border);color:var(--gold-light);font:600 12.5px var(--f-body);padding:10px 8px;margin:0 0 4px;cursor:pointer;text-align:start;min-height:40px}.ch-cmpi svg{width:17px;height:17px;flex:none}.ch-cmpi small{margin-inline-start:auto;color:var(--muted);font:500 10.5px var(--f-mono)}.ch-cmpi:hover{background:rgba(127,127,127,.08)}.ch-cmpm{width:min(460px,100%)}.ch-cmpcur{display:grid;gap:4px;margin-bottom:10px}.ch-cmpr{display:flex;align-items:center;gap:8px;padding:5px 6px 5px 8px;border:1px solid var(--border);border-radius:9px;min-height:38px}.ch-cmpr i{width:14px;height:4px;border-radius:2px;flex:none}.ch-cmpr .t-icon{width:20px;height:20px;flex:none}.ch-cmpr b{font:700 12.5px var(--f-mono);color:var(--text)}.ch-cmpr small{color:var(--muted);font-size:11px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;min-width:0}.ch-cmpr .chs-x{margin-inline-start:auto;flex:none}.ch-cmpsrc{flex-wrap:wrap}.ch-cmpsrc button{flex:1 1 auto;min-height:34px;padding:6px 8px;font-size:12px}.ch-cmpl{margin-top:8px;max-height:200px;overflow:auto;align-content:flex-start}.ch-pchip:disabled{opacity:.4;cursor:default}.ch-cmpm .chs-hint{margin-top:10px}.ch-psrc{flex-wrap:wrap}.ch-psrc button{flex:1 1 auto}@media(min-width:900px){.ch-main[data-lay]{display:grid;gap:6px;grid-template-rows:minmax(0,1fr)}.ch-main[data-lay]>.ch-tb{grid-area:tb}.ch-main[data-lay]>.ch-stage{grid-area:st;min-height:0;min-width:0}.ch-main[data-lay]>.ch-wl{grid-area:wl}.ch-main[data-lay="2v"]{grid-template-columns:auto minmax(0,1fr) minmax(0,1fr) auto;grid-template-areas:"tb st c1 wl"}.ch-main[data-lay="2h"]{grid-template-columns:auto minmax(0,1fr) auto;grid-template-rows:minmax(0,1fr) minmax(0,1fr);grid-template-areas:"tb st wl" "tb c1 wl"}.ch-main[data-lay="3"]{grid-template-columns:auto minmax(0,1.5fr) minmax(0,1fr) auto;grid-template-rows:minmax(0,1fr) minmax(0,1fr);grid-template-areas:"tb st c1 wl" "tb st c2 wl"}.ch-main[data-lay="4"]{grid-template-columns:auto minmax(0,1fr) minmax(0,1fr) auto;grid-template-rows:minmax(0,1fr) minmax(0,1fr);grid-template-areas:"tb st c1 wl" "tb c2 c3 wl"}}@media(max-width:899px){.ch-layb,.ch-cell{display:none}}.ch-layb svg{width:18px;height:18px}.ch-layb.on{border-color:var(--gold-dim);color:var(--gold)}.ch-layi svg{width:18px;height:18px;flex:none;margin-inline-end:8px;color:var(--text2)}.ch-layi{display:flex;align-items:center}.ch-cell{position:relative;display:flex;flex-direction:column;min-width:0;min-height:0;border:1px solid var(--border);border-radius:13px;overflow:hidden;background:#08181b}.ch-wrap[data-theme=light] .ch-cell{background:#fff;border-color:#e0e3eb}.ch-cellh{display:flex;align-items:center;gap:6px;padding:4px 6px;border-bottom:1px solid var(--border);flex:none;min-width:0;direction:ltr}.ch-cellsym{display:flex;align-items:center;gap:5px;background:none;border:0;color:var(--text);cursor:pointer;padding:3px 6px;border-radius:7px;min-width:0;max-width:55%}.ch-cellsym:hover{background:rgba(127,127,127,.12)}.ch-cellsym b{font:700 12.5px var(--f-mono)}.ch-cellsym small{color:var(--muted);font-size:10.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0}.ch-cellsym svg{width:12px;height:12px;color:var(--muted);flex:none}.ch-cellsym .t-icon{width:18px;height:18px;flex:none}.ch-celltf{height:28px;border:1px solid var(--border);background:var(--surface);color:var(--text);border-radius:7px;font:600 11.5px var(--f-mono);padding:0 4px;flex:none}.ch-cellpx{margin-inline-start:auto;font:600 12px var(--f-mono);color:var(--text2);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0}.ch-cellpx small{font-size:11px}.ch-cellpx .up{color:var(--green)}.ch-cellpx .down{color:var(--red)}.ch-cellx{width:28px;height:28px;display:flex;align-items:center;justify-content:center;background:none;border:1px solid var(--border);border-radius:7px;color:var(--text2);cursor:pointer;padding:0;flex:none}.ch-cellx:hover{color:var(--gold);border-color:var(--gold-dim)}.ch-cellx svg{width:15px;height:15px}.ch-cellc{position:relative;flex:1;min-height:0}.ch-cellmsg{position:absolute;inset:38px 0 0;display:flex;align-items:center;justify-content:center;font-size:12px;color:var(--muted);pointer-events:none;text-align:center;padding:8px}.ch-cellmsg[hidden]{display:none}.ch-hintok{font:800 13px/1 system-ui,sans-serif;background:rgba(8,153,129,.25);color:#089981}.ch-hintok:hover{background:rgba(8,153,129,.4);color:#fff}.ch-indn{font:700 10.5px var(--f-mono);color:var(--gold-light);margin-inline-start:4px}.ch-inda{color:var(--gold-light)}@media(min-width:900px){.ch-tb{width:60px;align-items:flex-start;padding:2px 0 2px 2px;gap:1px}.ch-tb,html.ch-max .ch-tb{width:auto;min-width:60px;scrollbar-gutter:stable;overflow-x:hidden;scrollbar-width:thin;scrollbar-color:rgba(255,255,255,.22) transparent}.ch-wrap[data-theme=light] .ch-tb{scrollbar-color:rgba(19,23,34,.25) transparent}.ch-tool{width:44px;height:37px;border-radius:9px}.ch-tool svg{width:23px;height:23px}.ch-gw{width:57px}.ch-gw .ch-garr{right:0;top:1px;bottom:1px;width:13px;height:auto;align-items:center;justify-content:center;border-radius:6px;opacity:.75;color:var(--text2)}.ch-gw .ch-garr svg{width:7px;height:7px}.ch-gw .ch-garr:hover,.ch-gw .ch-garr:focus-visible,.ch-gw .ch-garr[aria-expanded=true]{opacity:1;color:var(--text);background:rgba(255,255,255,.09)}.ch-wrap[data-theme=light] .ch-gw .ch-garr:hover{background:rgba(19,23,34,.08)}.ch-tb .ch-sep{margin:3px 12px 3px 4px}}@media(min-width:900px) and (min-height:960px){.ch-tool{height:40px}}.ch-tool[data-t=alert]:not(:disabled):not(.on){color:#FF9800;background:rgba(255,152,0,.1);border-color:rgba(255,152,0,.38)}.ch-tool[data-t=alert]:not(:disabled):not(.on):hover{color:#FFB74D;background:rgba(255,152,0,.18)}.ch-tool[data-t=alert] svg{width:25px;height:25px}.ch-alertb:not(:disabled){color:#FF9800;border-color:rgba(255,152,0,.4);background:rgba(255,152,0,.09)}.ch-alertb:not(:disabled):hover{background:rgba(255,152,0,.17);color:#FFB74D}button.ch-alertb svg{width:19px;height:19px}@media(max-width:899px){.ch-garr svg{width:7px;height:7px}.ch-gw .ch-garr{right:0;bottom:0;width:20px;height:20px;padding:0 4px 4px 0;border-radius:0 0 9px 0;opacity:1;color:var(--text2)}.ch-gw .ch-garr:active,.ch-gw .ch-garr[aria-expanded=true]{color:var(--text);background:rgba(255,255,255,.1)}}#ch-canvas,.ch-cellc{-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}#ch-canvas *,.ch-cellc *{-webkit-user-drag:none}`;
  function injectCss() { if (document.getElementById('ch-css')) return; const st = document.createElement('style'); st.id = 'ch-css'; st.textContent = CHART_CSS; document.head.appendChild(st); }
  // ── مقیاسِ خودکارِ قیمت (A) ──
  const candleAxis = () => { try { return S.chart?.getDrawPaneById?.('candle_pane')?.getAxisComponent?.() || null; } catch (_) { return null; } };
  const isAuto = () => { const a = candleAxis(); return !a || !!a.getAutoCalcTickFlag(); };
  function setAuto() {
    const a = candleAxis(); if (!a) return;
    a.setAutoCalcTickFlag(true);
    try { S.chart.adjustPaneViewport(false, true, true, true); } catch (_) {}
    paintAuto();
  }
  function paintAuto() {
    const b = $('ch-auto'); if (!b) return;
    const on = isAuto(), t = tr('مقیاسِ خودکارِ قیمت', 'Auto (fits data to screen)');
    b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); b.title = t; b.setAttribute('aria-label', t);
  }
  // ── نوعِ نمودار (مثلِ TradingView) ──
  const CT = ['candle', 'hollow', 'bars', 'line', 'area', 'ha'];
  const CT_IC = {
    candle: svg('<path d="M8 3v3M8 16v5M16 2v5M16 15v5"/><rect x="6" y="6" width="4" height="10" rx=".6" fill="currentColor"/><rect x="14" y="7" width="4" height="8" rx=".6"/>'),
    hollow: svg('<path d="M8 3v3M8 16v5M16 2v5M16 15v5"/><rect x="6" y="6" width="4" height="10" rx=".6"/><rect x="14" y="7" width="4" height="8" rx=".6" fill="currentColor"/>'),
    bars: svg('<path d="M8 4v15M5 7h3M8 15h3M16 3v15M13 13h3M16 6h3"/>'),
    line: svg('<path d="M3 17l5-6 4 3 8-9"/>'),
    area: svg('<path d="M3 17l5-6 4 3 8-9v15H3z" fill="currentColor" fill-opacity=".22"/><path d="M3 17l5-6 4 3 8-9"/>'),
    ha: svg('<path d="M8 3v3M8 16v5M16 3v4M16 15v6"/><rect x="6" y="6" width="4" height="10" rx="2" fill="currentColor"/><rect x="14" y="7" width="4" height="8" rx="2" fill="currentColor"/>')
  };
  const ctName = c => ({ candle: tr('شمعی', 'Candles'), hollow: tr('شمعیِ توخالی', 'Hollow candles'), bars: tr('میله‌ای (OHLC)', 'Bars'), line: tr('خطی', 'Line'), area: tr('ناحیه‌ای', 'Area'), ha: tr('هیکن‌آشی', 'Heikin Ashi') }[c]);
  function ctMenu(el) {
    openPop('ct', el, `<div class="ch-poph">${tr('نوعِ نمودار', 'Chart type')}</div>` + CT.map(c => `<button type="button" class="ch-popi ch-cti${(S.ct || 'candle') === c ? ' on' : ''}" data-ct="${c}" onclick="SCCHART.chartType('${c}')">${CT_IC[c]}<span><b>${ctName(c)}</b></span></button>`).join(''));
  }
  function setChartType(c) {
    c = CT.includes(c) ? c : 'candle';
    const was = S.ct || 'candle'; closePop();
    if (c === was) return;
    S.ct = c; if (S.store) { if (c === 'candle') delete S.store.prefs.ct; else S.store.prefs.ct = c; if (!readOnly()) scheduleSave(); }
    S.chart?.setStyles(stylesFor());
    if ((was === 'ha') !== (c === 'ha') && S.data.length) S.chart.applyNewData(viewData(S.data), S.more);
    paintBar();
  }
  // ── مقیاسِ قیمت: لگاریتمی / درصدی (مثلِ «log» و «%» گوشه‌ی TradingView) ──
  function setScale(v) {
    v = v === S.ys ? null : (v === 'log' || v === 'pct' ? v : null);
    S.ys = v; if (S.store) { if (v) S.store.prefs.ys = v; else delete S.store.prefs.ys; if (!readOnly()) scheduleSave(); }
    S.chart?.setStyles(stylesFor()); paintBar();
  }
  // ── بازگشت به آخرین کندل (مثلِ دکمه‌ی »» در TradingView) و Alt+R ──
  function updRT() {
    const b = $('ch-rt'); if (!b || !S.chart) return;
    const n = S.chart.getDataList().length, W = S.chart.getSize('candle_pane', 'main')?.width || 0;
    const x = n ? S.chart.convertToPixel({ dataIndex: n - 1 }, { paneId: 'candle_pane' })?.x : null;
    b.hidden = !(isNum(x) && W && (x > W - 4 || x < 0));
  }
  let rtTimer = null; const updRTSoon = () => { clearTimeout(rtTimer); rtTimer = setTimeout(updRT, 120); };
  function toRealtime() { S.chart?.scrollToRealTime(250); setTimeout(updRT, 320); }
  function resetView() { setAuto(); toRealtime(); }
  // ── عکسِ نمودار (مثلِ دوربینِ TradingView): نمودار + شکل‌ها + سرتیترِ نماد/تایم‌فریم/منبع ──
  async function snapshot() {
    if (!S.chart) return;
    const t = TH(), url = S.chart.getConvertPictureUrl(true, 'png', t.bg);
    const img = new Image();
    try { await new Promise((ok, no) => { img.onload = ok; img.onerror = no; img.src = url; }); } catch (_) { showToast(tr('ساختِ عکس نشد', 'Could not create the snapshot')); return; }
    const k = img.width / Math.max(1, $('ch-canvas')?.clientWidth || img.width), pad = Math.round(34 * k);
    const cv = document.createElement('canvas'); cv.width = img.width; cv.height = img.height + pad;
    const g = cv.getContext('2d'); g.fillStyle = t.bg; g.fillRect(0, 0, cv.width, cv.height); g.drawImage(img, 0, pad);
    g.textBaseline = 'middle'; g.direction = 'ltr';
    g.fillStyle = t.txt; g.font = `700 ${Math.round(14 * k)}px ${MONO}`; g.textAlign = 'left';
    g.fillText(`${S.coin}${quoteOf()} | ${tfOf(S.tf).l} | ${isY() ? 'Yahoo Finance' : S.src === 'hlx' ? 'Hyperliquid HIP-3' : S.src === 'ir' ? (S.via === 'tgju' || !S.via ? 'TGJU (Toman)' : S.via + ' (Toman)') : srcName()}`, Math.round(12 * k), pad / 2);
    g.fillStyle = t.icon; g.font = `500 ${Math.round(11 * k)}px ${MONO}`; g.textAlign = 'right';
    g.fillText(`${fmtDate(Date.now())} (Tehran) | AfaTrade`, cv.width - Math.round(12 * k), pad / 2);
    const name = `${S.coin}_${tfOf(S.tf).l}_${new Date().toISOString().slice(0, 16).replace(/[:T]/g, '-')}.png`;
    const blob = await new Promise(r => cv.toBlob(r, 'image/png'));
    S.lastShot = { w: cv.width, h: cv.height, size: blob?.size || 0, name };
    if (!blob) { showToast(tr('ساختِ عکس نشد', 'Could not create the snapshot')); return; }
    try {
      const file = new File([blob], name, { type: 'image/png' });
      if (S.touch && navigator.canShare?.({ files: [file] })) { await navigator.share({ files: [file], title: name }); return; }
    } catch (e) { if (e?.name === 'AbortError') return; }
    const a = document.createElement('a'), u = URL.createObjectURL(blob);
    a.href = u; a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 4000);
    showToast(tr('عکسِ نمودار ذخیره شد', 'Chart snapshot saved'));
  }
  // ── تایم‌فریم در گوشی: فهرستِ کشویی (مثلِ اپِ TradingView) ──
  function tfMenu(el) {
    // مثلِ TradingView: دسته‌ی دقیقه/ساعت/روز و ستاره برای «محبوب‌ها» (همان‌ها در نوارِ بالا)
    const fav = tfFavs(), star = t => `<button type="button" class="ch-tfst${fav.includes(t.id) ? ' on' : ''}" data-fav="${t.id}" aria-pressed="${fav.includes(t.id)}" title="${tr('محبوب (در نوارِ بالا)', 'Favorite (top bar)')}" aria-label="${tr('محبوب: ', 'Favorite: ') + esc(tfName(t))}" onclick="SCCHART.tfFav('${t.id}')">${fav.includes(t.id) ? '★' : '☆'}</button>`;
    const grp = (lab, ids) => `<div class="ch-poph">${lab}</div>` + TF_VIEW.filter(t => ids.includes(t.id)).map(t => `<div class="ch-tfr"><button type="button" class="ch-popi${t.id === S.tf ? ' on' : ''}" data-tf="${t.id}" onclick="SCCHART.tf('${t.id}');SCCHART.closePop()"><i></i><span><b>${tfName(t)}</b></span><small dir="ltr">${t.l}</small></button>${star(t)}</div>`).join('');
    openPop('tf', el, grp(tr('دقیقه', 'Minutes'), ['1m', '3m', '5m', '15m', '30m']) + grp(tr('ساعت', 'Hours'), ['1h', '2h', '4h', '12h']) + grp(tr('روز، هفته، ماه', 'Days'), ['1d', '1w', '1M']));
  }
  // ── کپی/چسباندنِ شکل (Ctrl+C / Ctrl+V، مثلِ TradingView) ──
  function copySel() {
    const id = S.selected, m = S.recs.get(id), o = id && S.chart.getOverlayById(id); if (!m || !o) return false;
    S.clip = { n: m.n, p: o.points.map(pt => [tsOfPoint(pt), pt.value]), c: m.c, w: m.w, s: m.s, x: JSON.parse(JSON.stringify(m.x || {})) };
    showToast(tr('شکل کپی شد؛ Ctrl+V برای چسباندن', 'Drawing copied; Ctrl+V to paste')); return true;
  }
  function pasteClip() {
    const c = S.clip; if (!c || readOnly() || !T[c.n]) return false;
    if (S.recs.size >= MAX_DRAWINGS) { showToast(tr(`حداکثر ${fa(MAX_DRAWINGS)} شکل برای هر نماد`, `Up to ${MAX_DRAWINGS} drawings per symbol`)); return false; }
    const shift = 3 * tfMs(); c.p = c.p.map(([t, v]) => [t + shift, v]);   // هر چسباندن کمی جلوتر، تا روی هم نیفتند
    const nid = makeOverlay({ id: newId(), n: c.n, p: c.p.map(q => q.slice()), c: c.c, w: c.w, s: c.s, x: JSON.parse(JSON.stringify(c.x)) }, false);
    commit(); if (nid) selectId(nid); return true;
  }
  // ── v26.58: چند نمودار کنارِ هم (Layouts، مثلِ TradingView) ──
  //    .ch-main با data-lay شبکه می‌شود (grid-area: tb، st، c1..c3، wl). نمودارهای کناری سبک‌اند: کندل + حجم، بی رسم.
  const LAYS = [['1', 1, 'یک نمودار', 'Single chart'], ['2v', 2, 'دو نمودار کنارِ هم', '2 charts side by side'], ['2h', 2, 'دو نمودار زیرِ هم', '2 charts stacked'],
    ['3', 3, 'سه نمودار (اصلی بزرگ)', '3 charts (main large)'], ['4', 4, 'چهار نمودار', '4 charts']];
  const LAY_IC = { '1': svg('<rect x="3" y="4" width="18" height="16" rx="1.5"/>'), '2v': svg('<rect x="3" y="4" width="18" height="16" rx="1.5"/><path d="M12 4v16"/>'),
    '2h': svg('<rect x="3" y="4" width="18" height="16" rx="1.5"/><path d="M3 12h18"/>'), '3': svg('<rect x="3" y="4" width="18" height="16" rx="1.5"/><path d="M13 4v16M13 12h8"/>'),
    '4': svg('<rect x="3" y="4" width="18" height="16" rx="1.5"/><path d="M12 4v16M3 12h18"/>'), swap: svg('<path d="M7 7h11l-3-3M17 17H6l3 3"/>') };
  const layN = m => (LAYS.find(x => x[0] === m) || LAYS[0])[1];
  const layWide = () => window.matchMedia('(min-width: 900px)').matches;
  const layPrefs = () => { const L = S.store?.prefs?.lay; return L && typeof L === 'object' ? L : {}; };
  const layMode = () => { const m = layPrefs().m; return LAYS.some(x => x[0] === m) ? m : '1'; };
  const cellOk = x => x && SOURCES.some(s => s.id === x.s) && /^[A-Z0-9]{1,15}$/.test(x.c || '') && TFS.some(t => t.id === x.tf);
  S.cells = [];
  // نمودارهای تازه: همان نماد در تایم‌فریم‌های دیگر (تحلیلِ چندتایم‌فریمی)
  function layDefaults() {
    const ids = TF_VIEW.map(t => t.id), i = Math.max(0, ids.indexOf(S.tf)), pick = [ids[Math.min(ids.length - 1, i + 2)], i === ids.indexOf('1d') ? '1w' : '1d', ids[Math.max(0, i - 2)]];
    return pick.map(tf => ({ s: S.src, c: S.coin, tf }));
  }
  function layCfg() {
    const L = layPrefs(), c = (Array.isArray(L.c) ? L.c : []).slice(0, 3).map(x => cellOk(x) ? { s: x.s, c: x.c, tf: x.tf } : null), d = layDefaults();
    for (let k = 0; k < 3; k++) if (!c[k]) c[k] = d[k];
    return c;
  }
  function laySave() {
    if (!S.store) return;
    const c = layCfg(); S.cells.forEach((x, k) => { c[k] = { s: x.s, c: x.c, tf: x.tf }; });
    S.store.prefs.lay = { m: layMode(), c }; scheduleSave();
  }
  const cellStyles = () => { const st = stylesFor(); st.yAxis = { ...(st.yAxis || {}), type: 'normal' }; return st; };
  function layApply() {
    const main = S.root?.querySelector('.ch-main'); if (!main || !S.chart) return;
    const m = layWide() ? layMode() : '1', n = layN(m) - 1, cfg = layCfg();
    while (S.cells.length > n) cellDrop(S.cells.pop());
    for (let k = 0; k < n; k++) {
      const c = cfg[k], cell = S.cells[k];
      if (!cell) S.cells.push(cellMake(k, c));
      else if (cell.s !== c.s || cell.c !== c.c || cell.tf !== c.tf) { Object.assign(cell, c); cellLoad(cell); }
    }
    if (m === '1') main.removeAttribute('data-lay'); else main.setAttribute('data-lay', m);
    S.cells.forEach((c, k) => { c.el.style.gridArea = 'c' + (k + 1); paintCellHead(c); });
    requestAnimationFrame(() => { try { S.chart?.resize(); } catch (_) {} S.cells.forEach(c => { try { c.chart?.resize(); } catch (_) {} }); });
    paintLayBtn();
  }
  function setLayout(m) {
    if (!LAYS.some(x => x[0] === m) || !S.store) return;
    const c = layCfg(); S.cells.forEach((x, k) => { c[k] = { s: x.s, c: x.c, tf: x.tf }; });
    if (m === '1') S.store.prefs.lay = { m: '1', c }; else S.store.prefs.lay = { m, c };
    scheduleSave(); closePop(); layApply();
  }
  function layMenu(el) {
    const cur = layMode();
    openPop('lay', el, `<div class="ch-poph">${tr('چیدمانِ نمودارها', 'Chart layout')}</div>` + LAYS.map(([m, , f, e]) => `<button type="button" class="ch-popi ch-layi${m === cur ? ' on' : ''}" data-lay="${m}" onclick="SCCHART.layout('${m}')">${LAY_IC[m]}<span><b>${tr(f, e)}</b></span></button>`).join(''));
  }
  function paintLayBtn() { const b = $('ch-layb'); if (!b) return; const m = layMode(); b.innerHTML = LAY_IC[m] || LAY_IC['1']; b.classList.toggle('on', m !== '1'); b.title = tr('چیدمانِ نمودارها', 'Chart layout'); b.setAttribute('aria-label', b.title); }
  // v26.62: کشیدنِ نمودار هیچ‌وقت «کشیدن و رها کردنِ» مرورگر نشود. اگر جایی از صفحه (مثلاً با Ctrl+A یا سه‌کلیک) انتخاب شده بود و
  // نمودار هم جزوش بود، فشار و کشیدن روی نمودار انتخاب را می‌کشید: نشانگر 🚫 می‌شد و نمودار تا رها کردنِ دکمه تکان نمی‌خورد.
  function noNativeDrag(el) {
    if (!el || el.dataset.nodrag) return; el.dataset.nodrag = '1';
    el.addEventListener('dragstart', e => e.preventDefault(), true);
    el.addEventListener('pointerdown', e => { if (e.button !== 0) return; const sel = window.getSelection?.(); if (sel && !sel.isCollapsed && sel.containsNode?.(el, true)) sel.removeAllRanges(); }, true);
  }
  // v26.63: رسم با انگشت با پیش‌نمایشِ زنده. KLineChart روی لمس فقط با «ضربه» نقطه می‌گذارد و میانِ ضربه‌ها چیزی نشان نمی‌دهد (کشیدن
  // = جابه‌جاییِ نمودار). وقتی شکلی در حالِ رسم است، لمسِ تک‌انگشتی این‌جا گرفته می‌شود و همان رویدادهای موسِ دسکتاپ ساخته می‌شود:
  // حرکت = mousemove (نقطه‌ی در حالِ ثبت و کلِ شکل دنبالِ انگشت، با آهنربا)، رها کردن = کلیک (ثبتِ نقطه). در اولین لمسِ ابزارهای
  // چندنقطه‌ای نقطه‌ی اول همان‌جا ثبت می‌شود ⇒ کشیدن = خطِ اول یک‌جا. دو انگشت = زوم (به کتابخانه سپرده می‌شود و نقطه‌ای ثبت نمی‌شود).
  function touchDraw(cv) {
    if (!cv || cv.dataset.tdraw) return; cv.dataset.tdraw = '1';
    let g = null;
    const fire = (type, x, y) => {
      const t = document.elementFromPoint(x, y), tg = t && cv.contains(t) ? t : cv.querySelector('canvas') || cv;
      tg.dispatchEvent(new MouseEvent(type, { bubbles: true, cancelable: true, composed: true, view: window, clientX: x, clientY: y, screenX: x, screenY: y, button: 0, buttons: type === 'mousedown' ? 1 : 0 }));
    };
    // کتابخانه دو کلیکِ کمتر از ۵۰۰ms را «دوکلیک» می‌شمارد و کلیکِ دوم را اصلاً نمی‌فرستد ⇒ دو ضربه‌ی سریع فقط یک نقطه می‌گذاشت.
    // هر ضربه‌ی رسم یک کلیکِ مستقل است: پیش از هر کلیک شمارنده‌ی کلیکِ کتابخانه صفر می‌شود (دوکلیکِ موس روی دسکتاپ دست نمی‌خورد).
    const click = (x, y) => { try { S.chart?._chartEvent?._event?._resetClickTimeout?.(); } catch (_) {} fire('mousemove', x, y); fire('mousedown', x, y); fire('mouseup', x, y); };
    // کتابخانه حرکتِ «بی‌دکمه»ی موس را فقط بعد از mouseenter (روی ظرفِ خودش) گوش می‌دهد و روی لمس هیچ‌وقت نمی‌آید ⇒ اولِ هر لمس mouseenter.
    // آخرِ هر لمس mouseleave: وگرنه «موسِ ساختگی» روی نمودار می‌ماند و خطِ نشانگر و برچسبش روی محور (نوارِ پوزیشن، شمارشگر) می‌ماند.
    const hostEl = () => S.chart?._chartEvent?._container || cv.firstElementChild || cv;
    const hover = (type, x, y) => hostEl().dispatchEvent(new MouseEvent(type, { bubbles: false, view: window, clientX: x, clientY: y }));
    const ov = () => S.drawingId && S.chart?.getOverlayById(S.drawingId);
    const active = () => S.touch && !readOnly() && !T[S.tool]?.pad && !S.rp?.sel && !!ov();
    // فقط لمسی که روی خودِ پنلِ کندل شروع شود؛ محورِ قیمت/زمان و پنل‌های اندیکاتور رفتارِ خودشان را دارند (مقیاس و…)
    const inMain = (x, y) => { try { const r = cv.getBoundingClientRect(), b = S.chart.getSize('candle_pane', 'main'), lx = x - r.left, ly = y - r.top;
      return !b || (lx >= b.left && lx <= b.left + b.width && ly >= b.top && ly <= b.top + b.height); } catch (_) { return true; } };
    cv.addEventListener('touchstart', e => {
      if (g?.dead) return;
      if (!active()) { g = null; return; }
      if (e.touches.length !== 1) { if (g) g.dead = true; return; }   // انگشتِ دوم ⇒ این لمس رسم نیست
      const t = e.touches[0], x = t.clientX, y = t.clientY, def = T[S.tool] || {}, n = def.steps || def.pts || 1;
      if (!inMain(x, y)) { g = null; return; }
      e.preventDefault(); e.stopPropagation();
      g = { x, y, sx: x, sy: y, moved: false, first: (ov().currentStep || 1) === 1 && n > 1 };
      hover('mouseenter', x, y);
      if (g.first) click(x, y);        // ضربه‌ی تنها روی نقطه‌ی اول: فقط همان نقطه (نقطه‌ی بعدی با اولین حرکت ساخته می‌شود)
      else fire('mousemove', x, y);   // نقطه‌ی در حالِ ثبت می‌پرد زیرِ انگشت
    }, { capture: true, passive: false });
    cv.addEventListener('touchmove', e => {
      if (!g || g.dead) return;
      e.preventDefault(); e.stopPropagation();
      if (e.touches.length !== 1) { g.dead = true; return; }
      const t = e.touches[0]; g.x = t.clientX; g.y = t.clientY;
      if (Math.hypot(g.x - g.sx, g.y - g.sy) > 6) g.moved = true;
      fire('mousemove', g.x, g.y);
    }, { capture: true, passive: false });
    const end = e => {
      if (!g) return;
      if (g.dead) { if (!e.touches.length) { hover('mouseleave', g.x, g.y); g = null; } return; }
      e.preventDefault(); e.stopPropagation();
      if (e.touches.length) return;
      const k = g; g = null;
      if (e.type !== 'touchcancel' && active() && !(k.first && !k.moved)) click(k.x, k.y);
      hover('mouseleave', k.x, k.y);
    };
    cv.addEventListener('touchend', end, { capture: true, passive: false });
    cv.addEventListener('touchcancel', end, { capture: true, passive: false });
  }
  function cellMake(k, c) {
    const el = document.createElement('div'); el.className = 'ch-cell'; el.dataset.k = k;
    el.innerHTML = `<div class="ch-cellh"><button type="button" class="ch-cellsym" data-cell="sym"></button><select class="ch-celltf" data-cell="tf"></select><span class="ch-cellpx" dir="ltr"></span><button type="button" class="ch-cellx" data-cell="main">${LAY_IC.swap}</button></div><div class="ch-cellc"></div><div class="ch-cellmsg" hidden></div>`;
    const wl = $('ch-wl'); if (wl) wl.before(el); else S.root.querySelector('.ch-main').append(el);
    const cell = { k, s: c.s, c: c.c, tf: c.tf, el, data: [], gen: 0, chart: null, more: true, poll: null };
    const kc = window.klinecharts;
    cell.chart = kc.init(el.querySelector('.ch-cellc'), { locale: 'en-US', timezone: S.tz, styles: cellStyles() });
    noNativeDrag(el.querySelector('.ch-cellc'));
    cell.chart.setOffsetRightDistance(24);
    cell.chart.setLoadDataCallback(a => cellOlder(cell, a));
    try { cell.chart.createIndicator({ name: 'VOL', calcParams: [1], extendData: specCfg('VOL', S.store?.prefs?.ip?.VOL) }, false, { height: 54, minHeight: 30 }); } catch (_) {}
    cell.chart.subscribeAction('onCrosshairChange', d => laySync(cell.chart, d));
    el.addEventListener('click', ev => { const b = ev.target.closest('[data-cell]'); if (!b || b.tagName === 'SELECT') return; if (b.dataset.cell === 'sym') cellPick(cell); else if (b.dataset.cell === 'main') cellSwap(cell); });
    el.addEventListener('change', ev => { if (ev.target.dataset?.cell === 'tf' && TFS.some(t => t.id === ev.target.value)) { cell.tf = ev.target.value; laySave(); cellLoad(cell); } });
    if ('ResizeObserver' in window) { cell.ro = new ResizeObserver(() => { try { cell.chart?.resize(); } catch (_) {} }); cell.ro.observe(el.querySelector('.ch-cellc')); }
    cellLoad(cell);
    return cell;
  }
  function cellDrop(cell) {
    clearInterval(cell.poll); cell.gen++;
    try { cell.ro?.disconnect(); } catch (_) {}
    try { window.klinecharts?.dispose(cell.el.querySelector('.ch-cellc')); } catch (_) {}
    cell.chart = null; cell.el.remove();
  }
  function cellMsg(cell, t) { const m = cell.el.querySelector('.ch-cellmsg'); if (m) { m.textContent = t || ''; m.hidden = !t; } }
  async function cellLoad(cell) {
    const gen = ++cell.gen; clearInterval(cell.poll); paintCellHead(cell); cellMsg(cell, tr('در حالِ بارگذاری…', 'Loading…'));
    const res = await fetchSeries(cell.s, cell.c, cell.tf, { limit: 300 });
    if (gen !== cell.gen || !cell.chart) return;
    if (!res.ok) {
      cell.data = []; cell.chart.clearData();
      cellMsg(cell, res.status === 404 ? tr(`${cell.c} در ${srcName(cell.s)} پیدا نشد`, `${cell.c} was not found on ${srcName(cell.s)}`) : tr(`${srcName(cell.s)} الان پاسخ نمی‌دهد`, `${srcName(cell.s)} is not responding`));
      paintCellHead(cell); return;
    }
    cell.data = res.list; cell.more = res.more;
    cell.chart.setPriceVolumePrecision(isNum(res.prec) ? res.prec : precisionOf(cell.data.at(-1)?.close), 2);
    cell.chart.applyNewData(cell.data, cell.more);
    cellMsg(cell, ''); paintCellHead(cell);
    cell.poll = setInterval(() => cellTick(cell), Math.max(6000, tfOf(cell.tf).poll));
  }
  function cellOlder(cell, { type, data, callback }) {
    if (type !== 'forward' || !data) { callback([], false); return; }
    const gen = cell.gen;
    fetchSeries(cell.s, cell.c, cell.tf, { before: data.timestamp }).then(res => {
      if (gen !== cell.gen || !res.ok) { callback([], gen === cell.gen); return; }
      cell.data = res.list.concat(cell.data); callback(res.list, res.more && res.list.length > 0);
    });
  }
  async function cellTick(cell) {
    if (cell.busy || document.hidden || !$('screen-chart')?.classList.contains('active') || !cell.data.length || !cell.chart) return;
    cell.busy = true; const gen = cell.gen;
    try {
      const res = await fetchSeries(cell.s, cell.c, cell.tf, { limit: 3 }); if (gen !== cell.gen || !res.ok || !cell.chart) return;
      const lastT = cell.data[cell.data.length - 1].timestamp;
      for (const k of res.list) {
        if (k.timestamp < lastT) continue;
        if (k.timestamp === cell.data[cell.data.length - 1].timestamp) cell.data[cell.data.length - 1] = k; else cell.data.push(k);
        cell.chart.updateData(k);
      }
      paintCellHead(cell);
    } finally { cell.busy = false; }
  }
  function paintCellHead(cell) {
    const h = cell.el?.querySelector('.ch-cellh'); if (!h) return;
    const sb = h.querySelector('[data-cell="sym"]');
    sb.innerHTML = `${symLogo(cell.c, cell.s)}<b dir="ltr">${esc(cell.c)}</b><small>${esc(srcName(cell.s))}</small>${ICON.chev}`;
    sb.title = tr('نماد و منبعِ این نمودار', 'Symbol and source of this chart'); sb.setAttribute('aria-label', sb.title + ': ' + cell.c);
    const sel = h.querySelector('[data-cell="tf"]');
    sel.innerHTML = TF_VIEW.map(t => `<option value="${t.id}"${t.id === cell.tf ? ' selected' : ''}>${t.l}</option>`).join(''); sel.setAttribute('aria-label', tr('تایم‌فریمِ این نمودار', 'Interval of this chart'));
    const L = cell.data, last = L[L.length - 1], ref = last ? L.find(k => k.timestamp >= last.timestamp - 864e5) : null, p = last && ref ? (last.close - ref.open) / ref.open * 100 : null;
    const px = h.querySelector('.ch-cellpx'); px.innerHTML = last ? `${esc(fmtCmp(last.close))}${isNum(p) ? ` <small class="${p >= 0 ? 'up' : 'down'}">${p >= 0 ? '+' : '−'}${Math.abs(p).toFixed(2)}%</small>` : ''}` : '';
    const mb = h.querySelector('[data-cell="main"]'); mb.title = tr('نمودارِ اصلی شود (جابه‌جایی)', 'Make it the main chart (swap)'); mb.setAttribute('aria-label', mb.title);
  }
  // نشانگرِ هم‌زمان: همان لحظه روی همه‌ی نمودارها (آخرین کندلی که تا آن زمان شروع شده)
  function laySync(from, d) {
    if (!S.cells.length || S.laySyncing) return;
    const t = d?.kLineData?.timestamp;
    S.laySyncing = true;
    try {
      for (const ch of [S.chart, ...S.cells.map(c => c.chart)]) {
        if (!ch || ch === from) continue;
        try {
          if (!isNum(t)) { ch.executeAction('onCrosshairChange', {}); continue; }
          const L = ch.getDataList(); let i = -1;
          for (let lo = 0, hi = L.length - 1; lo <= hi;) { const mid = (lo + hi) >> 1; if (L[mid].timestamp <= t) { i = mid; lo = mid + 1; } else hi = mid - 1; }
          if (i < 0) { ch.executeAction('onCrosshairChange', {}); continue; }
          const p = ch.convertToPixel({ dataIndex: i, value: L[i].close }, { paneId: 'candle_pane' });
          if (isNum(p?.x) && isNum(p?.y)) ch.executeAction('onCrosshairChange', { x: p.x, y: p.y, paneId: 'candle_pane' });
          const cell = S.cells.find(c => c.chart === ch); if (cell) cell.syncT = L[i].timestamp;
        } catch (_) {}
      }
    } finally { S.laySyncing = false; }
  }
  function cellSwap(cell) {
    if (!cell || !S.chart) return;
    const prev = { s: S.src, c: S.coin, tf: S.tf };
    if (rpOn()) rpExit(true, true);
    cancelDrawing();
    if (kindOf(cell.s) !== kindOf() && S.store) { const lk = S.store.prefs.lastk = { ...(S.store.prefs.lastk || {}) }; lk[kindOf()] = S.coin; }
    S.src = cell.s; S.coin = cell.c; S.tf = cell.tf; S.hist = []; S.redo = []; S.prec = null; S.q = {};
    Object.assign(cell, prev); laySave(); cellLoad(cell);
    remember(); loadSeries(); paintTools(); paintAlerts(); if (wlOpen()) { S.wlMenu = false; paintWL(); } wlPoll();
  }
  function cellPick(cell) {
    const box = $('ch-modal'); if (!box || !cell) return;
    closePop(); closeCtx(); closeFly();
    let src = cell.s;
    const close = () => { box.hidden = true; box.innerHTML = ''; box.onclick = box.onkeydown = null; };
    box.innerHTML = `<div class="ch-mcard chs ch-cmpm" role="dialog" aria-label="${esc(tr('نمادِ نمودارِ کناری', 'Symbol for this chart'))}" dir="${dirOf()}">`
      + `<div class="chs-top"><b>${tr('نمادِ نمودارِ ', 'Symbol for chart ') + num(cell.k + 2)}</b><button type="button" class="chs-x" id="ch-cellpx" aria-label="${tr('بستن', 'Close')}">${ICON.close}</button></div>`
      + `<div class="chs-body"><div class="ch-psrc ch-cmpsrc" role="group" aria-label="${tr('منبعِ داده', 'Data source')}">${SOURCES.map(x => `<button type="button" data-cellsrc="${x.id}">${esc(srcLabel(x))}</button>`).join('')}</div>`
      + `<input id="ch-cellq" class="fi" dir="ltr" autocomplete="off" autocapitalize="characters" aria-label="${tr('جست‌وجوی نماد', 'Symbol search')}">`
      + `<div class="ch-pchips ch-cmpl" id="ch-celll"></div></div></div>`;
    box.hidden = false;
    const input = $('ch-cellq'); let seq = 0;
    const paint = async () => {
      const my = ++seq;
      box.querySelectorAll('[data-cellsrc]').forEach(b => { const on = b.dataset.cellsrc === src; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
      input.placeholder = isG(src) ? tr('جست‌وجو: GOLD، EURUSD…', 'Search: GOLD, EURUSD…') : tr('جست‌وجو: BTC، ETH…', 'Search: BTC, ETH…');
      const all = await symbolsOf(src); if (my !== seq || box.hidden || !$('ch-celll')) return;
      const qq = String(input.value || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
      let items = qq ? all.filter(c => c.includes(qq)).slice(0, 60) : popularOf(src).filter(c => !all.length || all.includes(c));
      if (qq && !items.includes(qq) && /^[A-Z0-9]{1,15}$/.test(qq)) items = [qq, ...items];
      $('ch-celll').innerHTML = items.length ? items.map(c => `<button type="button" class="ch-pchip${c === cell.c && src === cell.s ? ' on' : ''}" data-cellc="${esc(c)}">${symLogo(c, src)}<span dir="ltr">${esc(c)}</span></button>`).join('') : `<div class="ch-pempty">${tr('نمادی پیدا نشد', 'No symbols found')}</div>`;
    };
    const choose = c => { if (!/^[A-Z0-9]{1,15}$/.test(c)) return; cell.s = src; cell.c = c; laySave(); cellLoad(cell); close(); };
    box.onclick = ev => {
      const t = ev.target.closest('button'); if (!t || !box.contains(t)) return;
      if (t.id === 'ch-cellpx') { close(); return; }
      if (t.dataset.cellsrc) { src = t.dataset.cellsrc; input.value = ''; paint(); return; }
      if (t.dataset.cellc) choose(t.dataset.cellc);
    };
    input.oninput = () => paint();
    input.onkeydown = ev => { if (ev.key === 'Enter') { const qq = String(input.value || '').toUpperCase().replace(/[^A-Z0-9]/g, ''); if (qq) choose(qq); } };
    box.onkeydown = ev => { if (ev.key === 'Escape') { ev.stopPropagation(); close(); } };
    paint(); if (!S.touch) setTimeout(() => input.focus(), 30);
  }

  // ── v26.55: مقایسه‌ی نماد (Compare، مثلِ TradingView) ──
  //    تا ۳ نماد از هر منبعی به‌صورتِ خط روی نمودارِ اصلی. مقیاس خودکار «درصدی» می‌شود و هر خط از اولین کندلِ دیده‌شده با نمودار
  //    هم‌مبدأ است ⇒ درصدِ محور برای هر خط همان تغییرِ خودِ آن نماد است؛ با پیمایش مبدأ تازه می‌شود (KLineChart درصد را از همان کندل
  //    می‌گیرد، پس مقدارها همان‌جا در onVisibleRangeChange بازمقیاس می‌شوند — پیش از محاسبه‌ی محور).
  //    هم‌ترازیِ زمان: هر کندلِ اصلی = آخرین کندلِ نمادِ مقایسه که پیش از پایانِ آن کندل شروع شده (سهامِ تعطیل = قیمتِ آخر).
  const CMP_MAX = 3, CMP_COLORS = ['#FF9800', '#2962FF', '#E91E63'], CMPB = [];
  const cmpName = k => 'CMP' + k;
  const srcEn = src => SOURCES.find(s => s.id === src)?.name || src;   // روی خودِ نمودار همیشه انگلیسی
  let cmpSeq = 0;
  function cmpFromPrefs() {
    const L0 = Array.isArray(S.store?.prefs?.cmp) ? S.store.prefs.cmp : [];
    S.cmp = L0.filter(x => x && SOURCES.some(s => s.id === x.s) && /^[A-Z0-9]{1,15}$/.test(x.c || '')).slice(0, CMP_MAX)
      .map((x, i) => ({ s: x.s, c: x.c, col: /^#[0-9A-Fa-f]{6}$/.test(x.col || '') ? x.col : CMP_COLORS[i], raw: null, tf: null }));
  }
  function cmpSave() {
    if (!S.store) return;
    if (S.cmp.length) S.store.prefs.cmp = S.cmp.map(x => ({ s: x.s, c: x.c, col: x.col })); else delete S.store.prefs.cmp;
    scheduleSave();
  }
  function registerCompare(kc) {
    for (let k = 0; k < CMP_MAX; k++) kc.registerIndicator({
      name: cmpName(k), shortName: 'Compare', precision: 10, calcParams: [0], figures: [{ key: 'v', type: 'line' }],
      calc: list => cmpCalcOne(k, list), draw: arg => cmpDraw(k, arg),
      createTooltipDataSource: ({ indicator, crosshair }) => cmpTip(k, indicator, crosshair)
    });
  }
  function cmpCalcOne(k, list) {
    const it = S.cmp[k], out = list.map(() => ({}));
    if (!it?.raw?.length || it.tf !== S.tf) return out;
    const R = it.raw, ms = tfMs(); let j = 0, last = null;
    for (let i = 0; i < list.length; i++) {
      const end = i + 1 < list.length ? list[i + 1].timestamp : list[i].timestamp + ms;
      while (j < R.length && R[j].t < end) { last = R[j].c; j++; }
      if (last != null) out[i].a = last;
    }
    cmpScaleInto(k, out, list, S.chart?.getVisibleRange?.()?.from ?? 0);
    return out;
  }
  // مبدأ = اولین کندلِ دیده‌شده که مقدارِ مقایسه دارد: v = a × (بسته‌شدنِ اصلی ÷ مقدارِ مقایسه) در همان کندل
  function cmpScaleInto(k, out, list, from) {
    let b = clamp(from | 0, 0, Math.max(0, out.length - 1)); while (b < out.length && !isNum(out[b]?.a)) b++;
    const f = b < out.length && list[b] && out[b].a ? list[b].close / out[b].a : null; CMPB[k] = f == null ? -1 : b;
    for (const r of out) if (r) { if (f != null && isNum(r.a)) r.v = r.a * f; else delete r.v; }
  }
  function cmpRescale(range) {
    if (!S.cmp.length || !S.chart || !range) return;
    const list = S.chart.getDataList();
    S.cmp.forEach((_, k) => { const ind = S.chart.getIndicatorByPaneId('candle_pane', cmpName(k)); if (ind?.result?.length === list.length) cmpScaleInto(k, ind.result, list, range.from); });
  }
  function cmpDraw(k, { ctx, indicator, visibleRange, bounding, xAxis, yAxis }) {
    const it = S.cmp[k], r = indicator.result || []; if (!it || !r.length) return true;
    ctx.save(); ctx.beginPath(); ctx.rect(0, 0, bounding.width, bounding.height); ctx.clip();
    ctx.strokeStyle = it.col; ctx.lineWidth = 1.6; ctx.lineJoin = 'round'; ctx.setLineDash([]); ctx.beginPath();
    let on = false, lx = null, ly = null;
    for (let i = Math.max(0, visibleRange.from - 1); i < Math.min(r.length, visibleRange.to + 1); i++) {
      const v = r[i]?.v; if (!isNum(v)) { on = false; continue; }
      const x = xAxis.convertToPixel(i), y = yAxis.convertToPixel(v);
      if (on) ctx.lineTo(x, y); else { ctx.moveTo(x, y); on = true; }
      lx = x; ly = y;
    }
    ctx.stroke();
    if (lx != null && lx < bounding.width - 4) {   // نامِ نماد کنارِ آخرین نقطه
      ctx.font = `600 10.5px ${MONO}`; const t = it.c, w = Math.ceil(ctx.measureText(t).width) + 8;
      const x0 = Math.min(lx + 5, bounding.width - w - 2), y0 = clamp(ly - 8, 1, bounding.height - 17);
      ctx.fillStyle = it.col; ctx.beginPath(); if (ctx.roundRect) ctx.roundRect(x0, y0, w, 16, 3); else ctx.rect(x0, y0, w, 16); ctx.fill();
      ctx.fillStyle = ink(it.col); ctx.textBaseline = 'middle'; ctx.textAlign = 'left'; ctx.fillText(t, x0 + 4, y0 + 8.5);
    }
    ctx.restore(); return true;
  }
  const fmtCmp = v => { const d = precisionOf(v); return v.toLocaleString('en-US', { minimumFractionDigits: Math.min(d, 2), maximumFractionDigits: d }); };
  function cmpTip(k, indicator, crosshair) {
    const it = S.cmp[k]; if (!it) return { name: '', calcParamsText: '', values: [] };
    const r = indicator.result || [], i = isNum(crosshair?.dataIndex) ? Math.min(crosshair.dataIndex, r.length - 1) : r.length - 1;
    const a = r[i]?.a, b = r[CMPB[k]]?.a, p = isNum(a) && isNum(b) && b ? (a / b - 1) * 100 : null;
    const txt = isNum(a) ? fmtCmp(a) + (isNum(p) ? `  ${p >= 0 ? '+' : '−'}${Math.abs(p).toFixed(2)}%` : '')
      : it.err === 'nf' ? 'not found' : it.err ? 'unavailable' : it.raw ? '∅' : 'loading…';
    return { name: it.c, calcParamsText: it.s !== S.src ? ' (' + srcEn(it.s) + ')' : '', values: [{ title: '', value: { text: txt, color: it.col } }] };
  }
  // نشانگرها همیشه CMP0..CMP2 به ترتیبِ S.cmp ساخته می‌شوند (حذفِ وسطی ⇒ همه از نو)
  function cmpApply() {
    if (!S.chart) return;
    for (let k = 0; k < CMP_MAX; k++) { try { S.chart.removeIndicator('candle_pane', cmpName(k)); } catch (_) {} }
    S.cmp.forEach((_, k) => { try { S.chart.createIndicator({ name: cmpName(k), calcParams: [++cmpSeq] }, true, { id: 'candle_pane' }); } catch (_) {} });
  }
  function cmpCalc() { S.cmp.forEach((_, k) => { try { S.chart.overrideIndicator({ name: cmpName(k), calcParams: [++cmpSeq] }, 'candle_pane'); } catch (_) {} }); }
  // داده‌ی هر نماد: همان تایم‌فریم، تا قدیمی‌ترین کندلِ نمودار (حداکثر ۴ درخواست)
  async function cmpLoad(it, gen) {
    const tf = S.tf, first = S.data[0]?.timestamp; if (!isNum(first)) return;
    let rows = [], before = 0, more = true;
    for (let n = 0; n < 4 && more; n++) {
      const res = await fetchSeries(it.s, it.c, tf, { before, limit: 500 });
      if (gen !== S.gen || !S.cmp.includes(it)) return;
      if (!res.ok) { if (!rows.length) { it.err = res.status === 404 ? 'nf' : 'down'; it.raw = null; return; } break; }
      rows = res.list.concat(rows); more = res.more && res.list.length > 0;
      if (!rows.length || rows[0].timestamp <= first) break;
      before = rows[0].timestamp;
    }
    it.raw = rows.map(k => ({ t: k.timestamp, c: k.close })); it.tf = tf; it.err = null; it.more = more;
  }
  async function cmpRefresh(only) {
    if (!S.chart || !S.data.length) return;
    const gen = S.gen, list = only ? [only] : S.cmp.slice();
    await Promise.all(list.map(it => cmpLoad(it, gen)));
    if (gen !== S.gen) return;
    for (const it of list) if (it.err && !it.warned && S.cmp.includes(it)) {
      it.warned = true;
      showToast(it.err === 'nf' ? tr(`${it.c} در ${srcName(it.s)} پیدا نشد`, `${it.c} was not found on ${srcName(it.s)}`) : tr(`${srcName(it.s)} الان پاسخ نمی‌دهد`, `${srcName(it.s)} is not responding`));
    }
    cmpCalc();
  }
  async function cmpOlder() {
    const first = S.data[0]?.timestamp, gen = S.gen; let ch = false;
    await Promise.all(S.cmp.map(async it => {
      if (!it.raw?.length || !it.more || it.raw[0].t <= first || it.tf !== S.tf) return;
      const res = await fetchSeries(it.s, it.c, S.tf, { before: it.raw[0].t, limit: 500 }); if (gen !== S.gen || !res.ok) return;
      it.raw = res.list.map(k => ({ t: k.timestamp, c: k.close })).concat(it.raw); it.more = res.more && res.list.length > 0; ch = true;
    }));
    if (ch && gen === S.gen) cmpCalc();
  }
  // پایشِ زنده: کندل‌های آخرِ هر نماد، حداکثر هر ۸ ثانیه
  async function cmpPoll() {
    if (!S.cmp.length || Date.now() - (S.cmpPollT || 0) < Math.max(8000, tfOf(S.tf).poll)) return;
    S.cmpPollT = Date.now(); const gen = S.gen; let ch = false;
    await Promise.all(S.cmp.map(async it => {
      if (!it.raw || it.tf !== S.tf) return;
      const res = await fetchSeries(it.s, it.c, S.tf, { limit: 3 }); if (gen !== S.gen || !res.ok) return;
      for (const k of res.list) {
        const R = it.raw, L = R[R.length - 1];
        if (!L || k.timestamp > L.t) { R.push({ t: k.timestamp, c: k.close }); ch = true; } else if (k.timestamp === L.t && k.close !== L.c) { L.c = k.close; ch = true; }
      }
    }));
    if (ch && gen === S.gen) cmpCalc();
  }
  function cmpAdd(src, coin) {
    coin = String(coin || '').toUpperCase();
    if (!S.chart || !SOURCES.some(s => s.id === src) || !/^[A-Z0-9]{1,15}$/.test(coin)) return false;
    if (S.cmp.length >= CMP_MAX) { showToast(tr(`حداکثر ${fa(CMP_MAX)} نماد برای مقایسه`, `Up to ${CMP_MAX} compare symbols`)); return false; }
    if (S.cmp.some(x => x.s === src && x.c === coin) || (src === S.src && coin === S.coin)) return false;
    const it = { s: src, c: coin, col: CMP_COLORS.find(c => !S.cmp.some(x => x.col === c)) || CMP_COLORS[0], raw: null, tf: null };
    S.cmp.push(it);
    if (S.ys !== 'pct' && S.store) { S.store.prefs.cmpYs = S.ys || 'n'; setScale('pct'); }   // مثلِ TradingView: مقایسه ⇒ مقیاسِ درصدی
    cmpApply(); cmpSave(); paintHead();
    cmpRefresh(it).then(() => { if (it.err === 'nf') cmpRemove(S.cmp.indexOf(it)); S.cmpDlg?.(); });
    return true;
  }
  function cmpRemove(k) {
    if (!(k >= 0 && k < S.cmp.length)) return;
    S.cmp.splice(k, 1); cmpApply();
    if (!S.cmp.length && S.store?.prefs?.cmpYs) {   // آخرین مقایسه رفت ⇒ مقیاسِ قبلی
      const p = S.store.prefs.cmpYs; delete S.store.prefs.cmpYs;
      if (S.ys === 'pct' && p !== 'pct') setScale(p === 'log' ? 'log' : 'pct');
    }
    cmpSave(); paintHead(); S.cmpDlg?.();
  }
  function cmpDialog() {
    const box = $('ch-modal'); if (!box || !S.chart) return;
    closePop(); closeCtx(); closeFly(); const im = $('ch-indm'); if (im) im.hidden = true;
    let src = SOURCES.some(s => s.id === S.cmpSrc) ? S.cmpSrc : S.src;
    const close = () => { box.hidden = true; box.innerHTML = ''; box.onclick = box.onkeydown = null; S.cmpDlg = null; };
    box.innerHTML = `<div class="ch-mcard chs ch-cmpm" role="dialog" aria-label="${esc(tr('مقایسه‌ی نماد', 'Compare symbol'))}" dir="${dirOf()}">`
      + `<div class="chs-top"><b>${tr('مقایسه‌ی نماد', 'Compare symbol')}</b><button type="button" class="chs-x" id="ch-cmpx" aria-label="${tr('بستن', 'Close')}">${ICON.close}</button></div>`
      + `<div class="chs-body"><div class="ch-cmpcur" id="ch-cmpcur"></div>`
      + `<div class="ch-psrc ch-cmpsrc" role="group" aria-label="${tr('منبعِ داده', 'Data source')}">${SOURCES.map(s => `<button type="button" data-cmpsrc="${s.id}">${esc(srcLabel(s))}</button>`).join('')}</div>`
      + `<input id="ch-cmpq" class="fi" dir="ltr" autocomplete="off" autocapitalize="characters" aria-label="${tr('جست‌وجوی نماد', 'Symbol search')}">`
      + `<div class="ch-pchips ch-cmpl" id="ch-cmpl"></div>`
      + `<div class="chs-hint">${tr('هر نماد یک خطِ رنگی روی همین نمودار است؛ مقیاس درصدی می‌شود و همه از اولین کندلِ دیده‌شده هم‌مبدأند (با پیمایش، مبدأ هم جابه‌جا می‌شود). حداکثر ۳ نماد.', 'Each symbol is drawn as a coloured line on this chart. The scale switches to percent and every line starts from the first visible bar (scrolling moves the start). Up to 3 symbols.')}</div></div></div>`;
    box.hidden = false;
    const input = $('ch-cmpq');
    const paintCur = () => {
      const el = $('ch-cmpcur'); if (!el) return;
      el.innerHTML = S.cmp.length ? S.cmp.map((it, k) => `<div class="ch-cmpr"><i style="background:${it.col}"></i>${symLogo(it.c, it.s)}<b dir="ltr">${esc(it.c)}</b><small>${esc(srcName(it.s))}</small>`
        + `<button type="button" class="chs-x" data-cmprm="${k}" aria-label="${esc(tr('حذفِ ', 'Remove ') + it.c)}">${ICON.close}</button></div>`).join('')
        : `<div class="ch-pempty">${tr('هنوز نمادی اضافه نشده؛ از فهرستِ زیر انتخاب کن.', 'No symbols yet. Pick one below.')}</div>`;
    };
    let seq = 0;
    const paintList = async () => {
      const my = ++seq;
      box.querySelectorAll('[data-cmpsrc]').forEach(b => { const on = b.dataset.cmpsrc === src; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
      input.placeholder = src === 'hlx' ? tr('جست‌وجو: GOLD، CL، NVDA…', 'Search: GOLD, CL, NVDA…') : isG(src) ? tr('جست‌وجو: GOLD، EURUSD، SPX…', 'Search: GOLD, EURUSD, SPX…') : tr('جست‌وجو: ETH، SOL…', 'Search: ETH, SOL…');
      const all = await symbolsOf(src); if (my !== seq || box.hidden || !$('ch-cmpl')) return;
      const qq = String(input.value || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
      let items = qq ? all.filter(c => c.includes(qq)).slice(0, 60) : popularOf(src).filter(c => !all.length || all.includes(c));
      if (qq && !items.includes(qq) && /^[A-Z0-9]{1,15}$/.test(qq)) items = [qq, ...items];
      const used = new Set(S.cmp.map(x => x.s + ':' + x.c)), full = S.cmp.length >= CMP_MAX;
      $('ch-cmpl').innerHTML = items.length ? items.map(c => { const dis = full || used.has(src + ':' + c) || (src === S.src && c === S.coin);
        return `<button type="button" class="ch-pchip" data-cmpadd="${esc(c)}"${dis ? ' disabled' : ''}>${symLogo(c, src)}<span dir="ltr">${esc(c)}</span></button>`; }).join('')
        : `<div class="ch-pempty">${tr('نمادی پیدا نشد', 'No symbols found')}</div>`;
    };
    const add = c => { if (cmpAdd(src, c)) { input.value = ''; paintCur(); paintList(); } };
    box.onclick = ev => {
      const t = ev.target.closest('button'); if (!t || !box.contains(t)) return;
      if (t.id === 'ch-cmpx') { close(); return; }
      if (t.dataset.cmpsrc) { src = S.cmpSrc = t.dataset.cmpsrc; input.value = ''; paintList(); return; }
      if (t.dataset.cmprm != null) { cmpRemove(+t.dataset.cmprm); return; }
      if (t.dataset.cmpadd && !t.disabled) add(t.dataset.cmpadd);
    };
    input.oninput = () => paintList();
    input.onkeydown = ev => { if (ev.key === 'Enter') { const qq = String(input.value || '').toUpperCase().replace(/[^A-Z0-9]/g, ''); if (qq) add(qq); } };
    box.onkeydown = ev => { if (ev.key === 'Escape') { ev.stopPropagation(); close(); } };
    S.cmpDlg = () => { if (!box.hidden && $('ch-cmpcur')) { paintCur(); paintList(); } };
    paintCur(); paintList(); if (!S.touch) setTimeout(() => input.focus(), 30);
  }

  // ── v26.54: بازپخشِ بازار (Bar Replay، مثلِ TradingView) + معامله‌ی تمرینی ──
  //    دکمه‌ی بازپخش ⇒ خطِ قرمزِ عمودی دنبالِ نشانگر ⇒ کلیک روی کندلِ شروع (یا «تصادفی») ⇒ کندل‌های بعدی پنهان؛
  //    پخش/مکث، یک کندل جلو (Shift+→)، سرعت، تغییرِ تایم‌فریم همان لحظه را نگه می‌دارد؛ خرید/فروش/بستن با سود و زیانِ دلاری.
  const RP_SPEEDS = [0.5, 1, 2, 3, 5, 10];
  const rpOn = () => !!S.rp?.on;
  const rpPlaying = () => !!S.rp?.timer;
  function rpEnter() {
    if (!S.chart || !S.data.length || readOnly() && false) return;
    if (rpOn()) { rpSelect(); return; }
    cancelDrawing(); closePop(); closeCtx(); closeFly(); deselect(); if (S.tool !== 'cursor') startTool('cursor');
    S.rp = { on: true, sel: true, all: null, idx: 0, t: null, timer: null, speed: S.rpSpeed || 1, pos: null, trades: [], size: 1000, marks: [] };
    stopPoll(); paintRP();
  }
  function rpSelect() {   // دوباره انتخابِ نقطه‌ی شروع: همه‌ی داده دوباره دیده شود
    const R = S.rp; if (!R) return;
    rpPause(); if (R.pos) rpClose(true);
    if (R.all) { S.data = R.all.slice(); S.chart.applyNewData(viewData(S.data), S.more); }
    R.sel = true; R.all = null; paintHead(); paintRP();
  }
  function rpStart(i) {
    const R = S.rp; if (!R) return;
    const all = R.all || S.data.slice(); if (all.length < 20) return;
    i = clamp(Math.round(i), 5, all.length - 2);
    R.all = all; R.idx = i; R.sel = false; R.t = all[i].timestamp;
    S.data = all.slice(0, i + 1);
    S.chart.applyNewData(viewData(S.data), S.more);
    rpHideLine(); paintHead(); paintRP(); paintAlerts();
    requestAnimationFrame(() => { try { S.chart.scrollToRealTime(0); } catch (_) {} });
  }
  function rpRandom() {
    const all = S.rp?.all || S.data; if (all.length < 60) return;
    rpStart(Math.floor(all.length * (0.25 + Math.random() * 0.5)));
  }
  async function rpMore() {   // ته داده رسیدیم ولی بازار جلوتر رفته ⇒ کندل‌های بعدی را بگیر
    const R = S.rp; if (!R || R.loading || R.end) return;
    R.loading = true;
    try {
      const last = R.all[R.all.length - 1].timestamp, res = await fetchCandles({ before: last + tfMs() * (BARS + 1) });
      const add = res.ok ? res.list.filter(k => k.timestamp > last) : [];
      if (S.rp === R) { if (add.length) R.all.push(...add); else R.end = true; }
    } finally { R.loading = false; }
  }
  function rpStep(n = 1) {
    const R = S.rp; if (!R?.on || R.sel) return;
    for (let k = 0; k < n; k++) {
      if (R.idx >= R.all.length - 1) {
        if (!R.end) { rpMore().then(() => { if (S.rp === R && R.idx < R.all.length - 1) rpStep(1); }); }
        else { rpPause(); showToast(tr('به آخرین کندل (لحظه‌ی حال) رسیدی', 'You have reached the most recent bar')); }
        break;
      }
      R.idx++; const bar = R.all[R.idx]; S.data.push(bar);
      S.chart.updateData(S.ct === 'ha' ? toHA(S.data.slice(-300)).pop() : bar);
    }
    R.t = R.all[R.idx].timestamp;
    if (R.idx >= R.all.length - 5 && !R.end) rpMore();
    paintHead(); rpPaintStats(); rpPaintPos();
  }
  function rpPlay() {
    const R = S.rp; if (!R?.on || R.sel) return;
    if (R.timer) { rpPause(); return; }
    R.timer = setInterval(() => rpStep(1), 1000 / R.speed); paintRP();
  }
  function rpPause() { const R = S.rp; if (R?.timer) { clearInterval(R.timer); R.timer = null; paintRP(); } }
  function rpSpeed(v) {
    v = +v; if (!RP_SPEEDS.includes(v) || !S.rp) return;
    S.rp.speed = v; S.rpSpeed = v;
    if (S.rp.timer) { clearInterval(S.rp.timer); S.rp.timer = setInterval(() => rpStep(1), 1000 / v); }
    paintRP();
  }
  function rpExit(silent, noReload) {
    const R = S.rp; if (!R) return;
    rpPause(); if (R.pos) rpClose(true);
    rpClearMarks(); rpHideLine();
    const n = R.trades.length;
    if (!silent && n) { const s = rpStats(R); showToast(tr(`بازپخش تمام شد: ${fa(n)} معامله، ${fa(Math.round(s.wr))}٪ برد، ${s.pnl >= 0 ? '+' : '−'}${Math.abs(s.pnl).toFixed(2)}$`, `Replay ended: ${n} trades, ${Math.round(s.wr)}% win, ${s.pnl >= 0 ? '+' : '−'}$${Math.abs(s.pnl).toFixed(2)}`)); }
    S.rp = null; paintRP();
    if (R.all) S.data = R.all; S.rpPendT = null;
    paintTools();
    if (!noReload) loadSeries();   // دوباره داده‌ی زنده و پایش
  }
  // معامله‌ی تمرینی: یک پوزیشن در هر لحظه، ۱٬۰۰۰ دلار
  const rpPrice = () => S.data[S.data.length - 1]?.close;
  const rpPnl = (p, price) => p ? (p.side === 'long' ? 1 : -1) * (price - p.entry) / p.entry * p.size : 0;
  function rpStats(R) { const t = R.trades, w = t.filter(x => x.pnl > 0).length, pnl = t.reduce((a, x) => a + x.pnl, 0); return { n: t.length, w, wr: t.length ? w / t.length * 100 : 0, pnl }; }
  function rpOpen(side) {
    const R = S.rp; if (!R?.on || R.sel || R.pos) return;
    const p = rpPrice(); if (!isNum(p)) return;
    R.pos = { side, entry: p, t: R.t, size: R.size };
    rpMark(R.t, p, side); rpPaintPos(); paintRP();
  }
  function rpClose(silent) {
    const R = S.rp; if (!R?.pos) return;
    const p = rpPrice(), pnl = rpPnl(R.pos, p);
    R.trades.push({ ...R.pos, exit: p, t1: R.t, pnl });
    rpMark(R.t, p, 'exit', pnl);
    R.pos = null; rpPaintPos(); paintRP();
    if (!silent) showToast(tr(`بسته شد: ${pnl >= 0 ? '+' : '−'}${Math.abs(pnl).toFixed(2)}$`, `Closed: ${pnl >= 0 ? '+' : '−'}$${Math.abs(pnl).toFixed(2)}`));
  }
  function rpMark(t, v, kind, pnl) {
    const id = 'rp_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5);
    S.chart.createOverlay({ name: 'scRpMark', id, points: [{ timestamp: t, value: v }], extendData: { kind, pnl }, lock: true }, 'candle_pane');
    S.rp.marks.push(id);
  }
  function rpClearMarks() { for (const id of S.rp?.marks || []) S.chart.removeOverlay(id); if (S.rp) S.rp.marks = []; S.chart.removeOverlay('rp_pos'); }
  function rpPaintPos() {
    const R = S.rp; if (!S.chart) return;
    if (!R?.pos) { S.chart.removeOverlay('rp_pos'); return; }
    const t = S.data[S.data.length - 1].timestamp, ext = { pos: R.pos, pnl: rpPnl(R.pos, rpPrice()) };
    if (S.chart.getOverlayById('rp_pos')) S.chart.overrideOverlay({ id: 'rp_pos', points: [{ timestamp: t, value: R.pos.entry }], extendData: ext });
    else S.chart.createOverlay({ name: 'scRpPos', id: 'rp_pos', points: [{ timestamp: t, value: R.pos.entry }], extendData: ext, lock: true }, 'candle_pane');
  }
  function rpMarkFigs(arg) {
    const c = arg.coordinates?.[0], e = arg.overlay.extendData || {}; if (!c) return [];
    const up = e.kind === 'long', col = e.kind === 'exit' ? (e.pnl >= 0 ? C.green : C.red) : up ? C.green : C.red;
    const k = { W: arg.bounding.width, H: arg.bounding.height };
    if (e.kind === 'exit') return [F.dot(c.x, c.y, 4, col), label(k, c.x, c.y - 16, `${e.pnl >= 0 ? '+' : '−'}${Math.abs(e.pnl).toFixed(2)}$`, col, { size: 10 })];
    const s = 7, tip = up ? { x: c.x, y: c.y + 4 } : { x: c.x, y: c.y - 4 }, base = up ? c.y + 4 + s * 1.6 : c.y - 4 - s * 1.6;
    return [F.poly([tip, { x: c.x - s, y: base }, { x: c.x + s, y: base }], col), label(k, c.x, up ? base + 10 : base - 10, up ? tr('خرید', 'Buy') : tr('فروش', 'Sell'), col, { size: 10 })];
  }
  function rpPosFigs(arg) {
    const c = arg.coordinates?.[0], e = arg.overlay.extendData || {}; if (!c || !e.pos) return [];
    const W = arg.bounding.width, col = e.pos.side === 'long' ? C.green : C.red, pc = e.pnl >= 0 ? C.green : C.red;
    return [F.line([{ x: 0, y: c.y }, { x: W, y: c.y }], col, 1, 1),
      label({ W, H: arg.bounding.height }, 70, c.y, `${e.pos.side === 'long' ? tr('خرید', 'Long') : tr('فروش', 'Short')} ${fmt(e.pos.entry)}  ${e.pnl >= 0 ? '+' : '−'}${Math.abs(e.pnl).toFixed(2)}$`, pc, { align: 'left' })];
  }
  // انتخابِ کندلِ شروع: خطِ قرمزِ عمودی دنبالِ نشانگر؛ کلیک (نه کشیدن) = شروع
  function rpLineAt(clientX) {
    const el = $('ch-rpline'), cv = $('ch-canvas'); if (!el || !cv) return;
    const r = cv.getBoundingClientRect(), x = clientX - r.left, w = S.chart.getSize('candle_pane')?.width || r.width;
    if (x < 0 || x > w) { el.hidden = true; return; }
    el.hidden = false; el.style.left = Math.round(x) + 'px'; el.firstElementChild.textContent = tr('شروعِ بازپخش', 'Replay from here');
  }
  const rpHideLine = () => { const el = $('ch-rpline'); if (el) el.hidden = true; };
  function rpPick(clientX) {
    const cv = $('ch-canvas'), r = cv.getBoundingClientRect();
    const p = S.chart.convertFromPixel([{ x: clientX - r.left, y: 40 }], { paneId: 'candle_pane' })[0];
    let i = isNum(p?.dataIndex) ? p.dataIndex : null;
    if (i == null && isNum(p?.timestamp)) i = idxAt(p.timestamp);
    if (i == null) return;
    rpStart(clamp(i, 5, S.data.length - 2));
  }
  function paintRP() {
    const box = $('ch-rp'), R = S.rp, b = $('ch-rpb');
    if (b) { b.classList.toggle('on', !!R); b.setAttribute('aria-pressed', !!R); b.title = tr('بازپخشِ بازار (تمرین روی گذشته)', 'Bar replay'); b.setAttribute('aria-label', b.title); }
    document.querySelectorAll('#ch-tools [data-t="replay"]').forEach(x => x.classList.toggle('on', !!R));
    if (!box) return;
    if (!R) { box.hidden = true; box.innerHTML = ''; $('ch-stage')?.classList.remove('rp-sel'); return; }
    $('ch-stage')?.classList.toggle('rp-sel', !!R.sel);
    const bt = (a, inner, t, cls = '', dis) => `<button type="button" class="ch-rpbtn${cls}" data-rp="${a}" title="${esc(t)}" aria-label="${esc(t)}"${dis ? ' disabled' : ''}>${inner}</button>`;
    if (R.sel) {
      box.innerHTML = `<span class="ch-rphint">${tr('روی کندلِ شروع کلیک کن (کندل‌های بعدی پنهان می‌شوند)', 'Click the bar to start the replay from')}</span>`
        + bt('rand', ICON.dice + `<span>${tr('تصادفی', 'Random')}</span>`, tr('یک کندلِ تصادفی', 'Random bar'), ' txt') + bt('exit', ICON.close, tr('خروج از بازپخش', 'Exit replay'), ' x');
    } else {
      const sgn = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(2)}$`;
      box.innerHTML = bt('sel', ICON.rpSel, tr('انتخابِ دوباره‌ی نقطه‌ی شروع', 'Select bar'))
        + bt('play', R.timer ? ICON.pause : ICON.play, R.timer ? tr('مکث (Shift+↓)', 'Pause (Shift+↓)') : tr('پخش (Shift+↓)', 'Play (Shift+↓)'), ' main')
        + bt('step', ICON.stepF, tr('یک کندل جلو (Shift+→)', 'Forward (Shift+→)'))
        + `<select class="ch-rpspd" data-rpspd aria-label="${tr('سرعت', 'Speed')}">${RP_SPEEDS.map(v => `<option value="${v}"${v === R.speed ? ' selected' : ''}>${v}x</option>`).join('')}</select>`
        + `<span class="ch-rpsep"></span>`
        + bt('buy', tr('خرید', 'Buy'), tr('خریدِ تمرینی (۱٬۰۰۰ دلار)', 'Practice buy ($1,000)'), ' buy', !!R.pos) + bt('sell', tr('فروش', 'Sell'), tr('فروشِ تمرینی (۱٬۰۰۰ دلار)', 'Practice sell ($1,000)'), ' sell', !!R.pos)
        + bt('close', tr('بستن', 'Close'), tr('بستنِ پوزیشن', 'Close position'), ' txt', !R.pos)
        + `<span class="ch-rpst" dir="${dirOf()}"></span>`
        + bt('exit', ICON.close, tr('خروج از بازپخش (برگشت به زمانِ حال)', 'Exit replay (back to real time)'), ' x');
    }
    box.hidden = false; rpPaintStats();
  }
  function rpPaintStats() {
    const el = $('ch-rp')?.querySelector('.ch-rpst'), R = S.rp; if (!el || !R || R.sel) return;
    const s = rpStats(R), live = R.pos ? rpPnl(R.pos, rpPrice()) : null, sgn = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(2)}$`;
    el.innerHTML = `${live != null ? `<b class="${live >= 0 ? 'up' : 'down'}">${sgn(live)}</b> | ` : ''}${tr(`${fa(s.n)} معامله`, `${s.n} trades`)}${s.n ? ` | ${Math.round(s.wr)}% | <b class="${s.pnl >= 0 ? 'up' : 'down'}">${sgn(s.pnl)}</b>` : ''}`;
  }
  function rpClick(ev) {
    const b = ev.target.closest('[data-rp]'); if (!b || b.disabled) return;
    const a = b.dataset.rp;
    if (a === 'exit') rpExit(); else if (a === 'rand') rpRandom(); else if (a === 'sel') rpSelect(); else if (a === 'play') rpPlay(); else if (a === 'step') rpStep(1);
    else if (a === 'buy') rpOpen('long'); else if (a === 'sell') rpOpen('short'); else if (a === 'close') rpClose();
  }
  // ── v26.53: منطقه‌ی زمانی (مثلِ TradingView: ساعتِ زنده پایینِ نمودار، کلیک = فهرست) ──
  const TZS = [['Asia/Tehran', 'تهران', 'Tehran'], ['Etc/UTC', 'UTC', 'UTC'], ['America/New_York', 'نیویورک', 'New York'], ['America/Chicago', 'شیکاگو', 'Chicago'],
    ['America/Los_Angeles', 'لس‌آنجلس', 'Los Angeles'], ['Europe/London', 'لندن', 'London'], ['Europe/Berlin', 'فرانکفورت / برلین', 'Frankfurt / Berlin'],
    ['Europe/Istanbul', 'استانبول', 'Istanbul'], ['Asia/Dubai', 'دبی', 'Dubai'], ['Asia/Kolkata', 'بمبئی', 'Mumbai'], ['Asia/Singapore', 'سنگاپور', 'Singapore'],
    ['Asia/Hong_Kong', 'هنگ‌کنگ / شانگهای', 'Hong Kong / Shanghai'], ['Asia/Tokyo', 'توکیو', 'Tokyo'], ['Australia/Sydney', 'سیدنی', 'Sydney']];
  const tzOk = z => TZS.some(t => t[0] === z);
  const tzName = (z = S.tz) => { const t = TZS.find(x => x[0] === z) || TZS[0]; return tr(t[1], t[2]); };
  function tzOffset(z = S.tz, t = Date.now()) {   // «UTC+3:30» / «UTC−5»
    try {
      const p = new Intl.DateTimeFormat('en-US', { timeZone: z, timeZoneName: 'shortOffset' }).formatToParts(new Date(t)).find(x => x.type === 'timeZoneName')?.value || 'GMT';
      const m = /GMT([+-])(\d+)(?::(\d+))?/.exec(p); return m && (+m[2] || +m[3]) ? `UTC${m[1] === '-' ? '−' : '+'}${+m[2]}${m[3] && m[3] !== '00' ? ':' + m[3] : ''}` : 'UTC';   // UTC خودش = «UTC» (مثلِ TradingView)
    } catch (_) { return 'UTC'; }
  }
  let clockFmt = null;
  function paintClock() {
    const b = $('ch-clock'); if (!b || document.hidden) return;
    if (!clockFmt || clockFmt.tz !== S.tz) clockFmt = { tz: S.tz, f: new Intl.DateTimeFormat('en-GB', { timeZone: S.tz, hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false }) };
    b.textContent = `${clockFmt.f.format(new Date())} (${tzOffset()})`;
    b.title = tr('منطقه‌ی زمانی: ', 'Time zone: ') + tzName(); b.setAttribute('aria-label', b.title);
  }
  function setTz(z) {
    if (!tzOk(z)) return;
    S.tz = z; dtf = mkDtf(z); clockFmt = null;
    if (S.chart) { S.chart.setTimezone(z); S.chart.setStyles(stylesFor()); }
    if (S.store && !readOnly()) { if (z === 'Asia/Tehran') delete S.store.prefs.tz; else S.store.prefs.tz = z; scheduleSave(); }
    paintClock(); paintHead();
  }
  function tzMenu(el) {
    openPop('tz', el, `<div class="ch-poph">${tr('منطقه‌ی زمانی', 'Time zone')}</div>` + TZS.map(([z, f, e]) => `<button type="button" class="ch-popi${z === S.tz ? ' on' : ''}" data-tz="${z}" onclick="SCCHART.setTz('${z}');SCCHART.closePop()"><i></i><span><b>${esc(tr(f, e))}</b></span><small dir="ltr">${tzOffset(z)}</small></button>`).join(''));
  }

  // ── v26.53: هشدارِ قیمت روی خودِ نمودار (مثلِ TradingView) — همان سیستمِ هشدارِ اپ (/api/alerts)، فقط رمزارز ──
  //    راست‌کلیک روی نمودار / Alt+A / دکمه‌ی زنگ / زنگِ نوارِ خطِ افقی ⇒ پنجره‌ی هشدار؛ هشدارها خطِ نارنجیِ کشیدنی روی نمودارند.
  const AL_COL = '#FF9800';
  const alertOk = () => !readOnly() && !isG() && !!SESSION;   // مالک (منتور) هم هشدارِ شخصیِ خودش را دارد؛ دیدنِ نمودارِ دانشجو (فقط‌خواندنی) نه
  const AL_TF = [['', 'لحظه‌ای', 'Immediately'], ['5m', '۵ دقیقه', '5m'], ['15m', '۱۵ دقیقه', '15m'], ['1h', '۱ ساعت', '1H'], ['4h', '۴ ساعت', '4H'], ['1d', 'روزانه', '1D']];
  const alCond = c => c === 'above' ? tr('عبور رو به بالا', 'Crossing up') : c === 'below' ? tr('عبور رو به پایین', 'Crossing down') : tr('ورود به محدوده', 'Entering zone');
  const invalidateAppAlerts = () => { try { if (typeof ALERT_STATE !== 'undefined' && ALERT_STATE) ALERT_STATE.loaded = false; } catch (_) {} };
  async function alertsLoad() {
    if (readOnly() || !SESSION) return;
    try {
      const r = await apiFetch('/api/alerts/mine', {}, { retries: 1 }); if (!r || !r.ok) return;
      const d = await r.json(); S.alerts = { list: Array.isArray(d.alerts) ? d.alerts : [], entitled: d.entitled !== false, at: Date.now() };
    } catch (_) { return; }
    paintAlerts();
  }
  const alertCtx = arg => ({ o: arg.overlay, a: arg.overlay?.extendData?.a, c: arg.coordinates || [], W: arg.bounding.width, H: arg.bounding.height, yAxis: arg.yAxis, v: (arg.overlay?.points || []).map(p => p.value), x: {} });
  function alertFigs(k) {
    const a = k.a, c = k.c[0]; if (!a || !c || !isNum(k.v[0])) return [];
    const col = a.status === 'paused' ? C.gray : AL_COL, y = c.y, out = [], L = [{ x: 0, y }, { x: k.W, y }];
    if (a.condition === 'zone' && isNum(+a.tolerance)) { const d = k.v[0] * a.tolerance / 100; out.push(F.poly(rectPts(0, k.yAxis.convertToPixel(k.v[0] + d), k.W, k.yAxis.convertToPixel(k.v[0] - d)), hexA(col, 0.1))); }
    out.push(F.line(L, hexA(col, a.status === 'triggered' ? 0.55 : 1), 1, a.status === 'paused' ? 2 : 1), F.hit(L));
    const tf = a.candleTf ? (AL_TF.find(t => t[0] === a.candleTf) || [])[2] : '';
    const txt = `${tr('هشدار', 'Alert')} ${a.condition === 'above' ? '▲' : a.condition === 'below' ? '▼' : '⇕'} ${fmt(k.v[0])}${tf ? ' (' + tf + ')' : ''}${a.status === 'paused' ? ' (' + tr('متوقف', 'paused') + ')' : ''}`;
    out.push(label({ W: k.W, H: k.H }, k.W - 8, y, txt, col, { align: 'right', ev: true, bell: true, size: 12.5, weight: 700, pad: 6 }));   // v26.65: زنگوله و درشت‌تر
    return out;
  }
  const alertAxis = k => (!k.a || !k.c[0]) ? [] : axisY({ ...k, col: k.a.status === 'paused' ? C.gray : AL_COL, x: {} }, 0);
  function paintAlerts() {
    if (!S.chart) return;
    S.alertOv = S.alertOv || new Set();
    const want = new Map(alertOk() ? (S.alerts?.list || []).filter(a => a.symbol === S.coin && +a.targetPrice > 0).map(a => ['alert_' + a.id, a]) : []);
    for (const oid of [...S.alertOv]) if (!want.has(oid)) { S.chart.removeOverlay(oid); S.alertOv.delete(oid); }
    const L = S.chart.getDataList(), t = L[L.length - 1]?.timestamp; if (!isNum(t)) return;
    for (const [oid, a] of want) {
      const pts = [{ timestamp: t, value: +a.targetPrice }];
      if (S.alertOv.has(oid) && S.chart.getOverlayById(oid)) { S.chart.overrideOverlay({ id: oid, points: pts, extendData: { a } }); continue; }
      S.chart.createOverlay({ name: 'scAlertLine', id: oid, points: pts, extendData: { a }, lock: false, zLevel: 4,
        onClick: e => { if (S.tool === 'cursor' && !S.drawingId) alertDialog(e.overlay.extendData.a.id); return true; },
        onRightClick: e => { S.ctxAt = Date.now(); if (!S.drawingId) alertDialog(e.overlay.extendData.a.id); return true; },
        onPressedMoveEnd: e => { alertMoved(e.overlay.extendData.a.id, e.overlay.points[0]?.value); return true; } }, 'candle_pane');
      S.alertOv.add(oid);
    }
  }
  async function alertMoved(id, v) {
    const a = (S.alerts?.list || []).find(x => x.id === id); if (!a || !isNum(v) || v <= 0) return;
    const p = +v.toFixed(prec()), prev = +a.targetPrice; if (Math.abs(p - prev) < Math.pow(10, -prec()) / 2) { paintAlerts(); return; }
    a.targetPrice = p; paintAlerts();
    const r = await apiFetch('/api/alerts/' + id, { method: 'PUT', body: JSON.stringify({ targetPrice: p }) });
    if (r?.ok) { showToast(tr(`هشدار به ${fmt(p)} منتقل شد`, `Alert moved to ${fmt(p)}`)); invalidateAppAlerts(); }
    else { a.targetPrice = prev; paintAlerts(); showToast(tr('جابه‌جاییِ هشدار ذخیره نشد', 'Could not move the alert')); }
  }
  const lastClose = () => { const L = S.data; return L[L.length - 1]?.close; };
  function goAlertsPage() {
    const box = $('ch-modal'); if (box) { box.hidden = true; box.innerHTML = ''; }
    if (typeof nav === 'function') nav('alerts', document.getElementById('nav-alerts'));
  }
  // پنجره‌ی هشدار (ساخت / ویرایش)
  function alertDialog(id, price) {
    const box = $('ch-modal'); if (!box || readOnly()) return;
    closePop(); closeCtx(); closeFly();
    if (isG()) { showToast(tr('هشدارِ قیمت فعلاً فقط برای رمزارزهاست (بازارهای جهانی نه)', 'Price alerts are available for crypto symbols only')); return; }
    if (!S.alerts) alertsLoad();
    const ex = id ? (S.alerts?.list || []).find(a => a.id === id) : null; if (id && !ex) return;
    const last = lastClose(), p0 = isNum(+price) && +price > 0 ? +price : last;
    const d = ex ? { cond: ex.condition, price: +ex.targetPrice, tol: +ex.tolerance || 0.5, tf: ex.candleTf || '', freq: ex.frequency || 'once', note: ex.note || '', ch: { telegram: ex.channels?.telegram !== false, push: ex.channels?.push !== false, inApp: ex.channels?.inApp !== false } }
      : { cond: isNum(last) && p0 < last ? 'below' : 'above', price: +(+p0).toFixed(prec()), tol: 0.5, tf: '', freq: 'once', note: '', ch: { telegram: true, push: true, inApp: true } };
    const seg = (key, vals, now) => `<div class="chs-seg" role="group" data-aseg="${key}">${vals.map(([v, t]) => `<button type="button" data-v="${v}" class="${v === now ? 'on' : ''}" aria-pressed="${v === now}">${t}</button>`).join('')}</div>`;
    const dist = () => { const v = numIn($('ch-alp')?.value ?? d.price); if (!isNum(v) || !isNum(last) || !last) return ''; const p = (v - last) / last * 100; return tr(`قیمتِ فعلی ${fmt(last)}، ${Math.abs(p).toFixed(2)}٪ ${p >= 0 ? 'بالاتر' : 'پایین‌تر'}`, `Last ${fmt(last)}, ${Math.abs(p).toFixed(2)}% ${p >= 0 ? 'above' : 'below'}`); };
    const render = () => {
      const ent = S.alerts?.entitled !== false;
      box.innerHTML = `<div class="ch-mcard ch-set chs ch-almod" role="dialog" aria-label="${esc(tr('هشدارِ قیمت', 'Price alert'))}">`
        + `<div class="chs-top"><b>${ex ? tr('ویرایشِ هشدار', 'Edit alert') : tr('هشدارِ تازه', 'Create alert')}: <span dir="ltr">${esc(S.coin)}</span></b><button type="button" class="chs-x" id="chs-x" aria-label="${tr('بستن', 'Close')}">${ICON.close}</button></div>`
        + `<div class="chs-body"><div class="chs-p">`
        + (ent ? '' : `<div class="ch-alnote">${tr('برای هشدارِ قیمت، اشتراکِ «هشدارِ هوشمندِ قیمت» لازم است.', 'Price alerts need an active alert subscription.')} <button type="button" class="btn btn-ghost" id="ch-algo">${tr('رفتن به صفحه‌ی هشدارها', 'Open the alerts page')}</button></div>`)
        + `<div class="chs-r"><span class="chs-l">${tr('شرط', 'Condition')}</span>${seg('cond', [['above', '▲ ' + alCond('above')], ['below', '▼ ' + alCond('below')], ['zone', '⇕ ' + alCond('zone')]], d.cond)}</div>`
        + `<div class="chs-r"><span class="chs-l">${tr('قیمت', 'Price')}<small id="ch-aldist">${esc(dist())}</small></span><input class="fi chs-in" id="ch-alp" dir="ltr" inputmode="decimal" value="${d.price}" aria-label="${tr('قیمت', 'Price')}"></div>`
        + (d.cond === 'zone' ? `<div class="chs-r"><span class="chs-l">${tr('پهنای محدوده (٪ از قیمت)', 'Zone width (% of price)')}</span><input class="fi chs-in" id="ch-altol" dir="ltr" inputmode="decimal" value="${d.tol}" aria-label="${tr('پهنای محدوده', 'Zone width')}"></div>`
          : `<div class="chs-r chs-rw"><span class="chs-l">${tr('کِی بررسی شود؟', 'Trigger')}<small>${tr('لحظه‌ای یا فقط با بسته شدنِ کندل (شکستِ واقعی)', 'Immediately or only on bar close (a real breakout)')}</small></span>${seg('tf', AL_TF.map(([v, f, e]) => [v, tr(f, e)]), d.tf)}</div>`)
        + `<div class="chs-r"><span class="chs-l">${tr('تکرار', 'Frequency')}</span>${seg('freq', [['once', tr('یک بار', 'Only once')], ['cross', tr('هر بار عبور', 'Every crossing')]], d.freq)}</div>`
        + `<div class="chs-r chs-rw"><span class="chs-l">${tr('اعلان', 'Notify via')}</span><div class="chs-c">${[['telegram', tr('تلگرام', 'Telegram')], ['push', tr('اعلانِ گوشی', 'Push')], ['inApp', tr('داخلِ اپ', 'In app')]].map(([k, t]) => `<label class="chs-ck"><input type="checkbox" data-alch="${k}"${d.ch[k] ? ' checked' : ''}><span>${t}</span></label>`).join('')}</div></div>`
        + `<label class="chs-h" for="ch-alnote">${tr('یادداشت (اختیاری)', 'Message (optional)')}</label><input class="fi" id="ch-alnote" dir="auto" maxlength="500" value="${esc(d.note)}">`
        + `</div><div class="ch-merr" id="ch-aerr" hidden></div></div>`
        + `<div class="chs-foot">${ex ? `<button type="button" class="btn btn-ghost ch-sdef ch-aldel" id="ch-aldel">${tr('حذف', 'Delete')}</button><button type="button" class="btn btn-ghost" id="ch-alpause">${ex.status === 'paused' ? tr('ادامه', 'Resume') : tr('توقف', 'Pause')}</button>` : '<span class="ch-sdef"></span>'}`
        + `<button type="button" class="btn btn-ghost" id="ch-alno">${tr('انصراف', 'Cancel')}</button><button type="button" class="btn btn-primary" id="ch-alok"${ent ? '' : ' disabled'}>${ex ? tr('ثبت', 'Save') : tr('ساختِ هشدار', 'Create')}</button></div></div>`;
      box.hidden = false;
    };
    const close = () => { box.hidden = true; box.innerHTML = ''; box.onclick = box.oninput = box.onchange = box.onkeydown = null; };
    const err = t => { const e = $('ch-aerr'); if (e) { e.textContent = t; e.hidden = false; } };
    const read = () => { d.price = numIn($('ch-alp')?.value); if ($('ch-altol')) d.tol = numIn($('ch-altol').value); d.note = String($('ch-alnote')?.value || '').trim().slice(0, 500); };
    async function save() {
      read();
      if (!isNum(d.price) || d.price <= 0) return err(tr('قیمتِ هدف معتبر نیست.', 'Enter a valid target price.'));
      if (d.cond === 'zone' && !(d.tol >= 0.05 && d.tol <= 5)) return err(tr('پهنای محدوده باید بین ۰٫۰۵ تا ۵ درصد باشد.', 'Zone width must be 0.05–5%.'));
      if (!d.ch.telegram && !d.ch.push && !d.ch.inApp) return err(tr('دست‌کم یک راهِ اعلان را انتخاب کن.', 'Choose at least one notification channel.'));
      const body = { symbol: S.coin, targetPrice: +d.price.toFixed(Math.max(prec(), 2)), condition: d.cond, candleTf: d.cond === 'zone' ? null : (d.tf || null), tolerance: d.cond === 'zone' ? d.tol : 0.5,
        frequency: d.freq, deliveryMode: ex?.deliveryMode || 'standard', severity: 'important', telegramEnabled: d.ch.telegram, pushEnabled: d.ch.push, inAppEnabled: d.ch.inApp, note: d.note };
      const b = $('ch-alok'); if (b) b.disabled = true;
      const r = await apiFetch(ex ? '/api/alerts/' + ex.id : '/api/alerts', { method: ex ? 'PUT' : 'POST', body: JSON.stringify(body) });
      if (r?.ok) {
        const j = await r.json().catch(() => ({}));
        if (!ex && j.id) { S.alerts = S.alerts || { list: [], entitled: true }; S.alerts.list.unshift({ id: j.id, symbol: S.coin, targetPrice: body.targetPrice, condition: body.condition, tolerance: body.tolerance, status: 'active', candleTf: body.candleTf, frequency: body.frequency, note: body.note, channels: { telegram: body.telegramEnabled, push: body.pushEnabled, inApp: body.inAppEnabled } }); }
        else if (ex) Object.assign(ex, { targetPrice: body.targetPrice, condition: body.condition, tolerance: body.tolerance, candleTf: body.candleTf, frequency: body.frequency, note: body.note, channels: { telegram: body.telegramEnabled, push: body.pushEnabled, inApp: body.inAppEnabled } });
        close(); paintAlerts(); invalidateAppAlerts(); alertsLoad();
        showToast(ex ? tr('هشدار به‌روز شد', 'Alert updated') : tr(`هشدار ساخته شد: ${S.coin} ${alCond(body.condition)} ${fmt(body.targetPrice)}`, `Alert created: ${S.coin} ${alCond(body.condition)} ${fmt(body.targetPrice)}`));
        return;
      }
      if (b) b.disabled = false;
      const st = r?.status;
      if (st === 402) { if (S.alerts) S.alerts.entitled = false; render(); return; }
      err(st === 409 ? tr('سقفِ تعدادِ هشدارهایت پر است؛ یکی را در صفحه‌ی هشدارها حذف کن.', 'You have reached your alert limit.')
        : st === 503 ? tr('سرویسِ هشدار موقتاً خاموش است.', 'The alert service is temporarily off.')
        : !r ? tr('اینترنت در دسترس نیست.', 'You are offline.') : tr('ذخیره نشد؛ دوباره امتحان کن.', 'Could not save. Try again.'));
    }
    render();
    box.onclick = async ev => {
      const t = ev.target;
      if (t === box || t.id === 'ch-alno' || t.closest('#chs-x')) { close(); return; }
      if (t.id === 'ch-algo') { goAlertsPage(); return; }
      const sg = t.closest('[data-aseg] button');
      if (sg) { const key = sg.parentElement.dataset.aseg; read(); d[key] = sg.dataset.v; render(); return; }
      if (t.id === 'ch-alok') { save(); return; }
      if (t.id === 'ch-aldel' && ex) {
        if (typeof uiConfirm === 'function' && !await uiConfirm(tr('این هشدار حذف شود؟', 'Delete this alert?'))) return;
        const r = await apiFetch('/api/alerts/' + ex.id, { method: 'DELETE' });
        if (r?.ok) { S.alerts.list = S.alerts.list.filter(a => a.id !== ex.id); close(); paintAlerts(); invalidateAppAlerts(); showToast(tr('هشدار حذف شد', 'Alert deleted')); } else err(tr('حذف نشد', 'Could not delete'));
        return;
      }
      if (t.id === 'ch-alpause' && ex) {
        const status = ex.status === 'paused' ? 'active' : 'paused';
        const r = await apiFetch('/api/alerts/' + ex.id, { method: 'PUT', body: JSON.stringify({ status }) });
        if (r?.ok) { ex.status = status; close(); paintAlerts(); invalidateAppAlerts(); showToast(status === 'paused' ? tr('هشدار متوقف شد', 'Alert paused') : tr('هشدار دوباره فعال شد', 'Alert resumed')); } else err(tr('انجام نشد', 'Failed'));
      }
    };
    box.oninput = ev => { if (ev.target.id === 'ch-alp') { const s0 = $('ch-aldist'); d.price = numIn(ev.target.value); if (s0) s0.textContent = dist(); } };
    box.onchange = ev => { const k = ev.target.dataset.alch; if (k) d.ch[k] = ev.target.checked; };
    box.onkeydown = ev => { if (ev.key === 'Escape') { ev.stopPropagation(); close(); } else if (ev.key === 'Enter' && ev.target.tagName === 'INPUT') { ev.preventDefault(); save(); } };
    setTimeout(() => { const i = $('ch-alp'); if (i && !S.touch) { i.focus(); i.select(); } }, 30);
  }
  // منوی راست‌کلیکِ نمودار (جای خالی) مثلِ TradingView: هشدار در این قیمت، خطِ افقی، بازگشت به آخرین کندل، تنظیمات
  function chartCtx(e) {
    const box = $('ch-ctx'), cv = $('ch-canvas'); if (!box || !cv || !S.chart || readOnly()) return;
    const r = cv.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top, sz = S.chart.getSize('candle_pane');
    if (!sz || x < 0 || y < 0 || x > sz.width || y > sz.height) return;
    const v = S.chart.convertFromPixel([{ x, y }], { paneId: 'candle_pane' })[0]?.value; if (!isNum(v) || v <= 0) return;
    closePop(); closeFly(); deselect();
    S.ctxPrice = +v.toFixed(prec());
    const it = (a, icon, t, k, dis) => `<button type="button" class="ch-ctxi" data-a="${a}"${dis ? ' disabled' : ''} onclick="SCCHART.ctx('${a}')">${icon}<span>${t}</span>${k ? `<kbd dir="ltr">${k}</kbd>` : ''}</button>`;
    box.innerHTML = (isG() ? it('alert', ICON.bell, tr('هشدار فقط برای رمزارزها', 'Alerts: crypto symbols only'), '', true) : it('alert', ICON.bell, tr(`افزودنِ هشدار در ${fmt(S.ctxPrice)}`, `Add alert on ${S.coin} at ${fmt(S.ctxPrice)}`), 'Alt+A'))
      + it('hline', T.scHLine.ic, tr(`خطِ افقی در ${fmt(S.ctxPrice)}`, `Draw horizontal line at ${fmt(S.ctxPrice)}`), 'Alt+H')
      + '<hr>' + it('rt', ICON.rt, tr('بازگشت به آخرین کندل', 'Reset chart view'), 'Alt+R') + it('cset', ICON.gear, tr('تنظیماتِ نمودار…', 'Settings…'));
    box.hidden = false; S.ctxChart = true;
    const sr = box.parentElement.getBoundingClientRect();
    box.style.left = clamp(x, 4, sr.width - box.offsetWidth - 4) + 'px'; box.style.top = clamp(y, 4, sr.height - box.offsetHeight - 4) + 'px';
  }
  function hlineAt(v) {
    if (readOnly() || !isNum(v)) return;
    if (S.recs.size >= MAX_DRAWINGS) { showToast(tr(`حداکثر ${fa(MAX_DRAWINGS)} شکل برای هر نماد`, `Up to ${MAX_DRAWINGS} drawings per symbol`)); return; }
    const L = S.chart.getDataList(), t = L[L.length - 1]?.timestamp, st = newStyle('scHLine'); if (!isNum(t)) return;
    const nid = makeOverlay({ id: newId(), n: 'scHLine', p: [[t, v]], c: st.c || null, w: st.w || 1, s: st.s || 0, x: st.x ? JSON.parse(JSON.stringify(st.x)) : {} }, false);
    commit(); if (nid) selectId(nid);
  }
  function alertOnLine() {   // زنگِ نوارِ خطِ افقی / ریِ افقی: هشدار در قیمتِ همان خط
    const o = S.selected && S.chart.getOverlayById(S.selected); if (!o) return;
    alertDialog(null, o.points?.[0]?.value);
  }
  // ── جابه‌جاییِ شکلِ انتخاب‌شده با کلیدهای جهت (v26.47، مثلِ TradingView) ──
  // ←/→ = یک کندل، ↑/↓ = یک واحدِ قیمت (۱۰^-دقت)؛ Shift ده برابر. همه‌ی نقطه‌ها با هم (لانگ/شورت: ورود، هدف و حد ضرر با هم).
  // یک رشته فشار (یا نگه‌داشتنِ کلید) = یک قدمِ «برگرداندن» (Ctrl+Z)، نه صدها قدم.
  function idxOfTs(t, list) {
    const n = list.length - 1, step = tfMs();
    if (t >= list[n].timestamp) return n + (t - list[n].timestamp) / step;
    if (t <= list[0].timestamp) return (t - list[0].timestamp) / step;
    let lo = 0, hi = n;
    while (hi - lo > 1) { const mid = (lo + hi) >> 1; if (list[mid].timestamp <= t) lo = mid; else hi = mid; }
    return t === list[lo].timestamp ? lo : lo + (t - list[lo].timestamp) / Math.max(1, list[hi].timestamp - list[lo].timestamp);
  }
  function tsOfIdx(i, list) {
    const n = list.length - 1, step = tfMs();
    if (Number.isInteger(i) && i >= 0 && i <= n) return list[i].timestamp;
    if (i > n) return Math.round(list[n].timestamp + (i - n) * step);
    if (i < 0) return Math.round(list[0].timestamp + i * step);
    const lo = Math.floor(i); return Math.round(list[lo].timestamp + (i - lo) * (list[lo + 1].timestamp - list[lo].timestamp));
  }
  function nudge(dBars, dTicks) {
    const id = S.selected, m = S.recs.get(id), o = id && S.chart?.getOverlayById(id);
    if (!m || !o || readOnly() || S.drawingId || !o.points?.length) return false;
    if (lockOf(m)) return 'locked';
    const list = S.chart.getDataList?.() || S.data; if (!list?.length) return false;
    const tick = Math.pow(10, -prec());
    const pts = o.points.map(pt => {
      const t = tsOfPoint(pt); if (!isNum(t) || !isNum(pt.value)) return pt;
      const i = idxOfTs(t, list) + dBars;
      return { timestamp: dBars ? tsOfIdx(i, list) : t, dataIndex: Number.isInteger(i) ? i : Math.round(i), value: dTicks ? +(pt.value + dTicks * tick).toPrecision(12) : pt.value };
    });
    setPoints(id, pts);
    const now = Date.now(), first = !(S.nudge && S.nudge.id === id && now - S.nudge.t < 800);
    S.nudge = { id, t: now };
    commit({ history: first });
    return true;
  }
  function onRpKey(ev) {   // بازپخش: Shift+→ یک کندل، Shift+↓ پخش/مکث (وقتی شکلی انتخاب نیست)
    if (!rpOn() || S.rp.sel || !ev.shiftKey || ev.ctrlKey || ev.metaKey || ev.altKey || S.selected) return;
    if (!$('screen-chart')?.classList.contains('active') || /INPUT|TEXTAREA|SELECT/.test(ev.target?.tagName || '') || !$('ch-modal')?.hidden) return;
    if (ev.key === 'ArrowRight') { ev.preventDefault(); ev.stopPropagation(); rpStep(1); }
    else if (ev.key === 'ArrowDown') { ev.preventDefault(); ev.stopPropagation(); rpPlay(); }
  }
  function onNudgeKey(ev) {
    const dir = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[ev.key];
    if (!dir || ev.ctrlKey || ev.metaKey || ev.altKey || !S.selected || S.drawingId) return;
    if (!$('screen-chart')?.classList.contains('active') || /INPUT|TEXTAREA|SELECT/.test(ev.target?.tagName || '') || ev.target?.isContentEditable) return;
    if (!$('ch-modal')?.hidden || S.fly || S.pop || !$('ch-ctx')?.hidden) return;
    const k = ev.shiftKey ? 10 : 1, r = nudge(dir[0] * k, dir[1] * k);
    if (!r) return;
    ev.preventDefault(); ev.stopPropagation();   // نه اسکرولِ صفحه، نه جابه‌جاییِ نمودار (Shift+←/→ کتابخانه)، نه واچ‌لیست
    if (r === 'locked' && !ev.repeat) showToast(tr('این شکل قفل است؛ اول قفل را باز کن', 'This drawing is locked; unlock it first'));
  }
  // ── تنظیماتِ نمودار (مثلِ Settings در TradingView): رنگِ شمع‌ها، خطِ وضعیت، خطِ قیمت، سقف/کف، شبکه، مقیاس، تم ──
  function openChartSettings() {
    const box = $('ch-modal'); if (!box || !S.chart) return;
    closePop(); closeCtx(); closeFly(); $('ch-indm').hidden = true;
    const snap = { cs: JSON.parse(JSON.stringify(S.cs || {})), ys: S.ys || null, theme: S.theme || 'dark', tz: S.tz };
    const cs = JSON.parse(JSON.stringify(S.cs || {}));
    let palFor = null;
    const live = () => { S.cs = JSON.parse(JSON.stringify(cs)); S.chart.setStyles(stylesFor()); };
    const swc = key => (key === 'up' ? cs.up : cs.down) || (key === 'up' ? TH().up : TH().down);
    const ck = (key, lab) => `<div class="chs-r chs-rc"><label class="chs-ck"><input type="checkbox" data-cs="${key}"${cs[key] !== false ? ' checked' : ''}><span>${lab}</span></label></div>`;
    const seg = (key, vals, now) => `<div class="chs-seg" role="group" data-seg="${key}">${vals.map(([v, t]) => `<button type="button" data-v="${v}" class="${v === now ? 'on' : ''}" aria-pressed="${v === now}">${t}</button>`).join('')}</div>`;
    const render = () => {
      box.innerHTML = `<div class="ch-mcard ch-set chs" role="dialog" aria-label="${tr('تنظیماتِ نمودار', 'Chart settings')}"><div class="chs-top"><b>${tr('تنظیماتِ نمودار', 'Chart settings')}</b><button type="button" class="chs-x" id="chs-x" aria-label="${tr('بستن', 'Close')}">${ICON.close}</button></div>`
        + `<div class="chs-body"><div class="chs-p">`
        + `<div class="chs-h">${tr('شمع‌ها', 'Candles')}</div>`
        + `<div class="chs-r"><span class="chs-l">${tr('رنگِ صعودی', 'Up color')}</span><button type="button" class="chs-sw" data-csw="up" style="--c:${swc('up')}" aria-label="${tr('رنگِ صعودی', 'Up color')}"></button></div>`
        + `<div class="chs-r"><span class="chs-l">${tr('رنگِ نزولی', 'Down color')}</span><button type="button" class="chs-sw" data-csw="down" style="--c:${swc('down')}" aria-label="${tr('رنگِ نزولی', 'Down color')}"></button></div>`
        + `<div class="chs-r"><span class="chs-l">${tr('نوعِ نمودار', 'Chart type')}</span><select class="fi chs-in" data-ct>${CT.map(c => `<option value="${c}"${(S.ct || 'candle') === c ? ' selected' : ''}>${ctName(c)}</option>`).join('')}</select></div>`
        + `<div class="chs-h">${tr('نمایش', 'Appearance')}</div>`
        + ck('legend', tr('خطِ وضعیت (OHLC و مقدارِ اندیکاتورها)', 'Status line (OHLC and indicator values)'))
        + ck('last', tr('خط و برچسبِ قیمتِ آخر', 'Last price line and label'))
        + ck('hl', tr('برچسبِ بالاترین و پایین‌ترین قیمتِ صفحه', 'High and low price labels'))
        + ck('grid', tr('خطوطِ شبکه', 'Grid lines'))
        + `<div class="chs-r"><span class="chs-l">${tr('تم', 'Theme')}</span>${seg('theme', [['dark', tr('تیره', 'Dark')], ['light', tr('روشن', 'Light')]], S.theme === 'light' ? 'light' : 'dark')}</div>`
        + `<div class="chs-h">${tr('مقیاسِ قیمت', 'Price scale')}</div>`
        + `<div class="chs-r"><span class="chs-l">${tr('نوعِ مقیاس', 'Scale type')}</span>${seg('ys', [['n', tr('عادی', 'Regular')], ['pct', tr('درصدی', 'Percent')], ['log', tr('لگاریتمی', 'Logarithmic')]], S.ys || 'n')}</div>`
        + ck('cd', tr('شمارشِ معکوس تا بسته شدنِ کندل', 'Countdown to bar close'))
        + `<div class="chs-h">${tr('زمان', 'Time')}</div><div class="chs-r"><span class="chs-l">${tr('منطقه‌ی زمانی', 'Time zone')}</span><select class="fi chs-in" data-tzsel aria-label="${tr('منطقه‌ی زمانی', 'Time zone')}">${TZS.map(([z, f, e]) => `<option value="${z}"${z === S.tz ? ' selected' : ''}>${esc(tr(f, e))} (${tzOffset(z)})</option>`).join('')}</select></div>`
        + `</div><div class="chs-pal" id="chs-pal" hidden></div></div>`
        + `<div class="chs-foot"><button type="button" class="btn btn-ghost chs-tb" id="chs-def" style="margin-inline-end:auto">${tr('بازگشت به پیش‌فرض', 'Reset to default')}</button>`
        + `<button type="button" class="btn btn-ghost" id="ch-sno">${tr('انصراف', 'Cancel')}</button><button type="button" class="btn btn-primary" id="ch-sok">${tr('ثبت', 'Ok')}</button></div></div>`;
      box.hidden = false;
    };
    const close = ok => {
      if (ok) {
        const clean = {}; for (const [k, v] of Object.entries(S.cs || {})) if (v === false || /^#[0-9A-Fa-f]{6}$/.test(String(v))) clean[k] = v;
        S.cs = clean; if (S.store) { if (Object.keys(clean).length) S.store.prefs.cs = clean; else delete S.store.prefs.cs; if (!readOnly()) scheduleSave(); }
      } else {
        S.cs = snap.cs; if (S.ys !== snap.ys) { S.ys = snap.ys; if (S.store) { if (snap.ys) S.store.prefs.ys = snap.ys; else delete S.store.prefs.ys; } }
        if ((S.theme || 'dark') !== snap.theme) setTheme(snap.theme);
        if (S.tz !== snap.tz) setTz(snap.tz);
        S.chart.setStyles(stylesFor()); paintBar();
      }
      box.hidden = true; box.innerHTML = ''; box.onclick = box.onchange = box.onkeydown = null;
    };
    render();
    box.onclick = ev => {
      const t = ev.target;
      if (t === box) { close(false); return; }
      const sw = t.closest('[data-csw]');
      if (sw) {
        const pal = $('chs-pal'), body = box.querySelector('.chs-body');
        if (palFor === sw.dataset.csw && !pal.hidden) { pal.hidden = true; palFor = null; return; }
        palFor = sw.dataset.csw;
        pal.innerHTML = palHTML(swc(palFor), 'pc', [TH().up, TH().down])
          + `<button type="button" class="ch-popi" data-pc=""><i></i><span><b>${tr('رنگِ پیش‌فرض', 'Default color')}</b></span></button>`;
        pal.hidden = false;
        const br = body.getBoundingClientRect(), er = sw.getBoundingClientRect();
        pal.style.top = (er.bottom - br.top + body.scrollTop + 4) + 'px'; pal.style.left = clamp(er.left - br.left, 4, Math.max(4, br.width - pal.offsetWidth - 4)) + 'px';
        return;
      }
      const pc = t.closest('[data-pc]');
      if (pc && palFor) { if (pc.dataset.pc) cs[palFor] = pc.dataset.pc; else delete cs[palFor]; box.querySelector(`[data-csw="${palFor}"]`)?.style.setProperty('--c', swc(palFor)); $('chs-pal').hidden = true; palFor = null; live(); return; }
      if (!t.closest('#chs-pal')) { const p = $('chs-pal'); if (p) p.hidden = true; palFor = null; }
      const sg = t.closest('.chs-seg button');
      if (sg) {
        const key = sg.parentElement.dataset.seg, v = sg.dataset.v;
        sg.parentElement.querySelectorAll('button').forEach(b => { const on = b === sg; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
        if (key === 'theme') setTheme(v);
        else if (key === 'ys') { S.ys = v === 'n' ? null : v; if (S.store) { if (S.ys) S.store.prefs.ys = S.ys; else delete S.store.prefs.ys; } S.chart.setStyles(stylesFor()); paintBar(); }
        return;
      }
      if (t.id === 'chs-def') { for (const k of Object.keys(cs)) delete cs[k]; live(); render(); return; }
      if (t.id === 'ch-sok') { close(true); return; }
      if (t.id === 'ch-sno' || t.closest('#chs-x')) { close(false); return; }
    };
    box.onchange = ev => {
      const t = ev.target;
      if (t.matches?.('select[data-tzsel]')) { setTz(t.value); return; }
      if (t.dataset.cs) { if (t.checked) delete cs[t.dataset.cs]; else cs[t.dataset.cs] = false; live(); return; }
      if (t.dataset.ct != null) { setChartType(t.value); return; }
    };
    box.onkeydown = ev => { if (ev.key === 'Escape') { ev.stopPropagation(); close(false); } };
  }
  function paintBar() {
    const tl = $('ch-tfl'); if (tl) tl.textContent = tfOf(S.tf).l;
    paintTfs(); paintUR();
    const set = (id, t, extra) => { const b = $(id); if (!b) return; b.title = t; b.setAttribute('aria-label', t); if (extra) extra(b); };
    set('ch-tfb', tr('تایم‌فریم: ', 'Time interval: ') + tfName(tfOf(S.tf)));
    set('ch-ctb', tr('نوعِ نمودار: ', 'Chart type: ') + ctName(S.ct || 'candle'), b => { b.innerHTML = CT_IC[S.ct || 'candle']; });
    set('ch-cset', tr('تنظیماتِ نمودار', 'Chart settings'));
    set('ch-shot', tr('عکس از نمودار', 'Take a snapshot'));
    set('ch-wlb', tr('واچ‌لیست', 'Watchlist'), b => { const on = wlOpen(); b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
    set('ch-rt', tr('بازگشت به آخرین کندل (Alt+R)', 'Scroll to the most recent bar (Alt+R)'));
    set('ch-log', tr('مقیاسِ لگاریتمی', 'Log scale'), b => { const on = S.ys === 'log'; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
    set('ch-pct', tr('مقیاسِ درصدی', 'Percent scale'), b => { const on = S.ys === 'pct'; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
  }
  // ── واچ‌لیست (مثلِ TradingView): چند فهرستِ نام‌دار، قیمت و تغییرِ ۲۴ساعته‌ی زنده، کلیک = همان نماد روی نمودار،
  //    افزودن/حذف/جابه‌جایی با کشیدن/مرتب‌سازیِ ستون‌ها، ↑↓ برای نمادِ قبلی/بعدی. همه در prefs.wl (روی همه‌ی دستگاه‌ها).
  const WL_MAX_LISTS = 10, WL_MAX_ITEMS = 100;
  function wlData() {
    const k = kindOf(), key = { c: 'wl', g: 'wlg', x: 'wlx', r: 'wlr' }[k], id0 = { c: 'w1', g: 'g1', x: 'x1', r: 'r1' }[k];
    const fresh = () => ({ lists: [{ id: id0, name: '', items: popular().slice() }], cur: id0 });
    const p = S.store?.prefs; if (!p) return fresh();
    if (!p[key] || !Array.isArray(p[key].lists) || !p[key].lists.length) p[key] = fresh();
    return p[key];
  }
  const wlCur = () => { const w = wlData(); return w.lists.find(l => l.id === w.cur) || w.lists[0]; };
  const wlName = l => l.name || (S.src === 'ir' ? tr('بازارِ ایران', 'Iran market') : S.src === 'hlx' ? tr('سهام و کالا (HL)', 'Stocks & commodities (HL)') : isG() ? tr('بازارهای جهانی', 'Global markets') : tr('واچ‌لیست', 'Watchlist'));
  function wlItems(l = wlCur()) {
    const it = (l.items || []).slice(), so = l.sort; if (!so) return it;
    const k = so.replace('-', ''), dir = so[0] === '-' ? -1 : 1, val = c => k === 'sym' ? c : k === 'p' ? S.q?.[c]?.p : S.q?.[c]?.c;
    return it.sort((a, b) => { const x = val(a), y = val(b); if (x == null && y == null) return 0; if (x == null) return 1; if (y == null) return -1; return (k === 'sym' ? String(x).localeCompare(String(y)) : x - y) * dir; });
  }
  const wlSave = () => { if (!readOnly()) scheduleSave(); };
  const wlOpen = () => !!$('ch-wl') && !$('ch-wl').hidden;
  const wide = () => window.matchMedia('(min-width: 900px)').matches;
  function toggleWL(on) {
    const p = $('ch-wl'); if (!p) return;
    on = on === undefined ? p.hidden : !!on;
    p.hidden = !on; S.wlEdit = false; S.wlMenu = false; S.wlRename = null;
    if (!on) p.innerHTML = '';   // بسته = خالی (با تعویضِ زبان، متنِ کهنه پنهان نماند)
    if (S.store && wide()) { if (on) S.store.prefs.wlo = true; else delete S.store.prefs.wlo; wlSave(); }
    const b = $('ch-wlb'); if (b) { b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); }
    if (on) { paintWL(); wlPoll(); }
    requestAnimationFrame(() => S.chart?.resize());
  }
  const fmtQ = p => isNum(p) ? fmtP(p) : '-';
  const fmtC = c => isNum(c) ? (c > 0 ? '+' : c < 0 ? '−' : '') + Math.abs(c).toFixed(2) + '%' : '-';
  const chgCls = c => isNum(c) ? (c > 0 ? 'up' : c < 0 ? 'down' : '') : '';
  function paintWL() {
    const p = $('ch-wl'); if (!p || p.hidden || S.wlDrag) return;
    const w = wlData(), l = wlCur(), ro = readOnly(), items = wlItems(l), so = l.sort || '';
    const arrow = k => so === k ? ' ▲' : so === '-' + k ? ' ▼' : '';
    const row = c => {
      const q = S.q?.[c], on = c === S.coin;
      return `<div class="ch-wlr${on ? ' on' : ''}" role="listitem" data-c="${esc(c)}" aria-current="${on}">`
        + (ro || so ? '' : `<span class="ch-wlg" data-drag="${esc(c)}" title="${tr('برای جابه‌جایی بکش', 'Drag to reorder')}">${ICON.grip}</span>`)
        + `<span class="ch-wls">${symLogo(c)}<b dir="ltr">${esc(c)}</b></span>`
        + `<span class="ch-wlp" dir="ltr">${fmtQ(q?.p)}</span><span class="ch-wlch ${chgCls(q?.c)}" dir="ltr">${fmtC(q?.c)}</span>`
        + (ro ? '<span></span>' : `<button type="button" class="ch-wlrm" data-rm="${esc(c)}" title="${tr('حذف از لیست', 'Remove from watchlist')}" aria-label="${tr('حذفِ ', 'Remove ') + esc(c)}">${ICON.close}</button>`) + '</div>';
    };
    const menu = !S.wlMenu ? '' : `<div class="ch-wlm" role="menu">${w.lists.map(x => `<button type="button" role="menuitemradio" aria-checked="${x.id === l.id}" class="ch-popi${x.id === l.id ? ' on' : ''}" data-wl="${x.id}"><i></i><span><b${x.name ? ' class="ch-utext"' : ''}>${esc(wlName(x))}</b></span><small dir="ltr">${num((x.items || []).length)}</small></button>`).join('')}`
      + (ro ? '' : `<hr><button type="button" class="ch-wlmi" data-wa="new">${tr('+ لیستِ تازه', '+ Create new list')}</button><button type="button" class="ch-wlmi" data-wa="rename">${tr('تغییرِ نامِ این لیست', 'Rename this list')}</button>`
        + (w.lists.length > 1 ? `<button type="button" class="ch-wlmi del" data-wa="del">${tr('حذفِ این لیست', 'Delete this list')}</button>` : '')) + '</div>';
    const ren = !S.wlRename ? '' : `<div class="ch-wlin"><input class="fi" id="ch-wlname" maxlength="30" dir="auto" value="${esc(S.wlRename.mode === 'rename' ? l.name || '' : '')}" placeholder="${tr('نامِ لیست', 'List name')}" aria-label="${tr('نامِ لیست', 'List name')}">`
      + `<button type="button" class="btn btn-primary" data-wa="nameok">${tr('ثبت', 'Ok')}</button><button type="button" class="ch-wlbtn" data-wa="namecancel" aria-label="${tr('انصراف', 'Cancel')}">${ICON.close}</button></div>`;
    p.classList.toggle('edit', !!S.wlEdit);
    p.innerHTML = `<div class="ch-wlh"><button type="button" class="ch-wlsel" data-wa="menu" aria-haspopup="true" aria-expanded="${!!S.wlMenu}" title="${tr('لیست‌های من', 'My watchlists')}"><b${l.name ? ' class="ch-utext"' : ''}>${esc(wlName(l))}</b><small dir="ltr">${num(items.length)}</small>${ICON.chev}</button>`
      + (ro ? '' : `<button type="button" class="ch-wlbtn" data-wa="add" title="${tr('افزودنِ نماد', 'Add symbol')}" aria-label="${tr('افزودنِ نماد', 'Add symbol')}">${ICON.plus}</button>`
        + `<button type="button" class="ch-wlbtn${S.wlEdit ? ' on' : ''}" data-wa="edit" aria-pressed="${!!S.wlEdit}" title="${tr('ویرایشِ لیست (حذف و جابه‌جایی)', 'Edit list (remove and reorder)')}" aria-label="${tr('ویرایشِ لیست', 'Edit list')}">${ICON.pen}</button>`)
      + `<button type="button" class="ch-wlbtn" data-wa="close" title="${tr('بستنِ واچ‌لیست', 'Close watchlist')}" aria-label="${tr('بستنِ واچ‌لیست', 'Close watchlist')}">${ICON.close}</button></div>`
      + menu + ren
      + `<div class="ch-wlcols" role="row"><button type="button" data-sort="sym">${tr('نماد', 'Symbol')}${arrow('sym')}</button><button type="button" data-sort="p">${tr('آخرین', 'Last')}${arrow('p')}</button><button type="button" data-sort="c">${tr('تغییر٪', 'Chg%')}${arrow('c')}</button><span></span></div>`
      + `<div class="ch-wll" role="list" aria-label="${tr('واچ‌لیست', 'Watchlist')}">${items.length ? items.map(row).join('') : `<div class="ch-pempty">${tr('این لیست خالی است؛ با «+» نماد اضافه کن.', 'This list is empty. Add symbols with «+».')}</div>`}</div>`
      + `<div class="ch-wlf">${tr('قیمت‌ها از ', 'Prices from ') + srcName()}</div>`;
    if (S.wlRename) setTimeout(() => $('ch-wlname')?.focus(), 30);
  }
  // فقط عددها (بی بازسازیِ فهرست تا اسکرول و کشیدن نپرد) + چشمکِ سبز/قرمز مثلِ TradingView
  function updQuotes(prev) {
    const p = $('ch-wl'); if (!p || p.hidden || S.wlDrag) return;
    // مرتب بر اساسِ قیمت/تغییر: فقط ردیف‌ها جابه‌جا شوند، نه کلِ پنل (وگرنه کلیکی که همان لحظه در جریان است گم می‌شد)
    const so = wlCur().sort || '', list = p.querySelector('.ch-wll');
    if (so && so.replace('-', '') !== 'sym' && list) {
      const want = wlItems(), rows = new Map([...list.querySelectorAll('.ch-wlr')].map(r => [r.dataset.c, r]));
      if (want.join() !== [...rows.keys()].join()) for (const c of want) { const r = rows.get(c); if (r) list.appendChild(r); }
    }
    p.querySelectorAll('.ch-wlr').forEach(r => {
      const c = r.dataset.c, q = S.q?.[c], pe = r.querySelector('.ch-wlp'), ce = r.querySelector('.ch-wlch'), old = prev?.[c]?.p;
      pe.textContent = fmtQ(q?.p); ce.textContent = fmtC(q?.c); ce.className = 'ch-wlch ' + chgCls(q?.c);
      if (isNum(old) && isNum(q?.p) && q.p !== old) { pe.classList.remove('fu', 'fd'); void pe.offsetWidth; pe.classList.add(q.p > old ? 'fu' : 'fd'); }
    });
  }
  let wlBusy = false;
  async function wlPoll() {
    if (!wlOpen() || wlBusy || document.hidden || !$('screen-chart')?.classList.contains('active')) return;
    const items = (wlCur().items || []).slice(0, WL_MAX_ITEMS); if (!items.length) return;
    wlBusy = true; const src = S.src;
    try {
      const chunks = []; for (let i = 0; i < items.length; i += 40) chunks.push(items.slice(i, i + 40));
      const res = await Promise.all(chunks.map(ch => apiFetch('/api/chart/quotes?src=' + src + '&coins=' + encodeURIComponent(ch.join(',')), {}, { retries: 0 })
        .then(r => r && r.ok ? r.json() : null).catch(() => null)));
      if (src !== S.src) return;
      const prev = S.qSrc === src ? (S.q || {}) : {}, next = { ...prev };
      for (const d of res) if (d?.quotes) Object.assign(next, d.quotes);
      S.q = next; S.qSrc = src; updQuotes(prev);
    } finally { wlBusy = false; }
  }
  function wlToggleItem(c, addOnly) {
    c = String(c || '').toUpperCase(); if (!/^[A-Z0-9]{1,15}$/.test(c) || readOnly()) return;
    const l = wlCur(); l.items = Array.isArray(l.items) ? l.items : [];
    if (l.items.includes(c)) { if (addOnly) return; l.items = l.items.filter(x => x !== c); }
    else { if (l.items.length >= WL_MAX_ITEMS) { showToast(tr(`حداکثر ${fa(WL_MAX_ITEMS)} نماد در هر لیست`, `Up to ${WL_MAX_ITEMS} symbols per list`)); return; } l.items.push(c); }
    wlSave(); paintWL(); wlPoll();
  }
  function wlCycleSort(k) {
    const l = wlCur(), s = l.sort || '', first = k === 'sym' ? k : '-' + k, second = k === 'sym' ? '-' + k : k;
    l.sort = s === first ? second : s === second ? '' : first; if (!l.sort) delete l.sort;
    wlSave(); paintWL();
  }
  function wlStep(d) {
    const items = wlItems(); if (!items.length) return;
    const i = items.indexOf(S.coin), n = items.length;
    setCoin(items[i < 0 ? 0 : (i + d + n) % n]);
  }
  async function wlDeleteList() {
    const w = wlData(), l = wlCur(); if (w.lists.length < 2) return;
    const q = EN() ? `⁦Delete the list «${wlName(l)}»?⁩` : `لیستِ «${wlName(l)}» حذف شود؟`;
    if (!await uiConfirm(q, EN() ? { ok: 'Delete', cancel: 'Cancel' } : undefined)) return;
    w.lists = w.lists.filter(x => x.id !== l.id); w.cur = w.lists[0].id; S.wlMenu = false;
    wlSave(); paintWL(); wlPoll();
  }
  function wlSaveName() {
    const w = wlData(), v = String($('ch-wlname')?.value || '').trim().slice(0, 30), mode = S.wlRename?.mode;
    if (mode === 'new') {
      if (w.lists.length >= WL_MAX_LISTS) { showToast(tr(`حداکثر ${fa(WL_MAX_LISTS)} لیست`, `Up to ${WL_MAX_LISTS} lists`)); return; }
      const id = 'w' + Date.now().toString(36); w.lists.push({ id, name: v || tr('لیستِ تازه', 'New list'), items: [] }); w.cur = id;
    } else if (mode === 'rename') wlCur().name = v;
    S.wlRename = null; wlSave(); paintWL(); wlPoll();
  }
  function wlClick(ev) {
    const t = ev.target, a = t.closest('[data-wa]')?.dataset.wa;
    if (a === 'close') { toggleWL(false); return; }
    if (a === 'menu') { S.wlMenu = !S.wlMenu; S.wlRename = null; paintWL(); return; }
    if (a === 'add') { wlPickAdd(); return; }
    if (a === 'edit') { S.wlEdit = !S.wlEdit; paintWL(); return; }
    if (a === 'new' || a === 'rename') { S.wlRename = { mode: a }; S.wlMenu = false; paintWL(); return; }
    if (a === 'del') { wlDeleteList(); return; }
    if (a === 'nameok') { wlSaveName(); return; }
    if (a === 'namecancel') { S.wlRename = null; paintWL(); return; }
    const lid = t.closest('[data-wl]')?.dataset.wl;
    if (lid) { wlData().cur = lid; S.wlMenu = false; wlSave(); paintWL(); wlPoll(); return; }
    const so = t.closest('[data-sort]')?.dataset.sort; if (so) { wlCycleSort(so); return; }
    const rm = t.closest('[data-rm]')?.dataset.rm; if (rm) { wlToggleItem(rm); return; }
    if (t.closest('[data-drag]')) return;
    const c = t.closest('.ch-wlr')?.dataset.c;
    if (c) { if (c !== S.coin) setCoin(c); if (!wide()) toggleWL(false); else paintWL(); }
  }
  // جابه‌جاییِ ردیف با کشیدنِ دستگیره (موس و انگشت)
  function wlPointerDown(ev) {
    const h = ev.target.closest('[data-drag]'); if (!h || readOnly() || wlCur().sort) return;
    ev.preventDefault();
    const row = h.closest('.ch-wlr'), list = row.parentElement;
    // روی سند گوش می‌دهیم، نه خودِ دستگیره: جابه‌جا کردنِ ردیف در DOM اتصالِ اشاره‌گر (pointer capture) را قطع می‌کند
    S.wlDrag = true; row.classList.add('drag');
    const move = e => {
      let before = null;
      for (const r of list.querySelectorAll('.ch-wlr')) { if (r === row) continue; const b = r.getBoundingClientRect(); if (e.clientY < b.top + b.height / 2) { before = r; break; } }
      if (before) { if (row.nextSibling !== before) list.insertBefore(row, before); } else if (list.lastElementChild !== row) list.appendChild(row);
    };
    const up = () => {
      document.removeEventListener('pointermove', move); document.removeEventListener('pointerup', up); document.removeEventListener('pointercancel', up);
      row.classList.remove('drag'); S.wlDrag = false;
      const order = [...list.querySelectorAll('.ch-wlr')].map(r => r.dataset.c), l = wlCur();
      if (JSON.stringify(order) !== JSON.stringify(l.items)) { l.items = order; wlSave(); }
      paintWL();
    };
    document.addEventListener('pointermove', move); document.addEventListener('pointerup', up); document.addEventListener('pointercancel', up);
  }
  // افزودن: همان برگه‌ی انتخابِ نماد، با تیک برای نمادهای داخلِ لیست؛ چند نماد پشتِ هم، بعد «تمام»
  async function wlPickAdd() {
    const l = wlCur(), has = c => (l.items || []).includes(c);
    const chip = c => `<button type="button" class="ch-pchip${has(c) ? ' on' : ''}" data-wadd="${esc(c)}" aria-pressed="${has(c)}"${isG() && gName(c) ? ` title="${esc(gName(c))}"` : ''}>${symLogo(c)}<span dir="ltr">${esc(c)}</span><i aria-hidden="true">${has(c) ? '✓' : '+'}</i></button>`;
    $('det-content').innerHTML = `<div class="ch-pick" dir="${dirOf()}"><h3>${tr('افزودن به ', 'Add to ') + esc(wlName(l))}</h3>
      <input id="ch-wsearch" class="fi" dir="ltr" placeholder="${isG() ? tr('جست‌وجو: GOLD، EURUSD، SPX…', 'Search: GOLD, EURUSD, SPX…') : tr('جست‌وجو: BTC، ETH، SOL…', 'Search: BTC, ETH, SOL…')}" autocomplete="off" autocapitalize="characters">
      <div class="ch-plab">${tr('پرطرفدار', 'Popular')}</div><div class="ch-pchips" id="ch-wpop"></div>
      <div class="ch-plab">${tr('همه‌ی نمادهای ', 'All symbols on ') + srcName()}</div><div class="ch-plist ch-pchips" id="ch-wall"><div class="ch-pempty">${tr('در حالِ بارگذاری…', 'Loading…')}</div></div>
      <button type="button" class="btn btn-primary ch-wdone" id="ch-wdone">${tr('تمام', 'Done')}</button></div>`;
    document.getElementById('det-sheet').classList.add('open');
    const box = $('det-content').querySelector('.ch-pick'), input = $('ch-wsearch');
    let all = [];
    const norm = () => String(input.value || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
    const draw = () => {
      const q = norm(); let items = all.filter(s => !q || s.includes(q)).slice(0, 120);
      if (q && !items.includes(q) && /^[A-Z0-9]{1,15}$/.test(q)) items = [q, ...items];
      $('ch-wpop').innerHTML = popular().map(chip).join('');
      $('ch-wall').innerHTML = items.length ? items.map(chip).join('') : `<div class="ch-pempty">${tr('نمادی پیدا نشد', 'No symbols found')}</div>`;
    };
    box.onclick = ev => { const b = ev.target.closest('[data-wadd]'); if (b) { wlToggleItem(b.dataset.wadd); draw(); return; } if (ev.target.id === 'ch-wdone' && typeof closeSheet === 'function') closeSheet(); };
    input.oninput = draw;
    input.onkeydown = ev => { if (ev.key === 'Enter') { const q = norm(); if (q) { wlToggleItem(q, true); input.value = ''; draw(); } } };
    draw();
    all = await symbolsOf(S.src); if ($('ch-wall')) draw();
  }
  // ── تمِ تیره/روشن ──
  function setTheme(t) {
    t = t === undefined ? (S.theme === 'light' ? 'dark' : 'light') : (t === 'light' ? 'light' : 'dark');
    if (t === S.theme) { paintTheme(); return; }
    S.theme = t;
    if (S.store) { S.store.prefs.theme = t; if (!readOnly()) scheduleSave(); }
    const w = S.root?.querySelector('.ch-wrap'); if (w) w.dataset.theme = t;
    closePop(); closeCtx();
    S.chart?.setStyles(stylesFor());
    for (const id of S.recs.keys()) refresh(id);
    paintTheme();
  }
  function paintTheme() {
    const b = $('ch-thm'); if (!b) return;
    const light = S.theme === 'light', t = light ? tr('تمِ تیره', 'Dark theme') : tr('تمِ روشن', 'Light theme');
    b.title = t; b.setAttribute('aria-label', t); b.setAttribute('aria-pressed', light); b.innerHTML = light ? ICON.moon : ICON.sun;
  }
  // ── تمام‌صفحه ──
  function setMax(on) {
    on = on === undefined ? !S.max : !!on;
    if (on === S.max) return;
    S.max = on;
    const d = document, root = d.documentElement;
    root.classList.toggle('ch-max', on);
    closeFly(); closePop(); closeCtx(); paintMax();
    if (on) {
      // نوارهای مرورگر هم کنار بروند (دسکتاپ و اندروید)؛ آیفون این را ندارد و همان پوششِ CSS کافی است
      if (!d.fullscreenElement && root.requestFullscreen) {
        try {
          root.requestFullscreen({ navigationUI: 'hide' }).then(() => {
            if (!S.max) { if (d.fullscreenElement) d.exitFullscreen?.().catch(() => {}); return; }
            try { screen.orientation?.lock?.('any')?.catch?.(() => {}); } catch (_) {}   // اپِ نصب‌شده عمودی قفل است؛ تمام‌صفحه = چرخشِ آزاد
          }).catch(() => {});
        } catch (_) {}
      }
    } else if (d.fullscreenElement && d.exitFullscreen) d.exitFullscreen().catch(() => {});
    requestAnimationFrame(() => S.chart?.resize());
  }
  function paintMax() {
    const b = $('ch-full'); if (!b) return;
    const t = S.max ? tr('خروج از تمام‌صفحه', 'Exit fullscreen mode') : tr('تمام‌صفحه', 'Fullscreen mode');
    const k = S.touch ? '' : ' (Shift+F)';
    b.title = t + k; b.setAttribute('aria-label', t); b.setAttribute('aria-pressed', S.max);
    b.classList.toggle('on', S.max); b.innerHTML = S.max ? ICON.unfull : ICON.full;
  }
  // تعویضِ زبان: همه‌ی متن‌ها و جهتِ پنل‌ها همان لحظه، بی بارگذاریِ دوباره‌ی نمودار
  function setLang(l) {
    l = l === 'en' ? 'en' : 'fa'; if (l === S.lang && S.store?.prefs?.lang === l) { paintLang(); return; }
    S.lang = l;
    if (S.store) { S.store.prefs.lang = l; if (!readOnly()) scheduleSave(); }
    closeFly(); closePop(); closeCtx();
    paintLang();
  }
  function paintLang() {
    const d = dirOf(), w = S.root?.querySelector('.ch-wrap'); if (w) w.setAttribute('dir', d);
    for (const id of ['ch-hint', 'ch-sel', 'ch-fly', 'ch-pop', 'ch-ctx', 'ch-tree', 'ch-indm', 'ch-modal', 'ch-wl']) $(id)?.setAttribute('dir', d);
    const al = (id, v) => $(id)?.setAttribute('aria-label', v);
    al('ch-coinb', tr('انتخابِ نماد و منبع', 'Symbol search')); al('ch-srcs', tr('منبعِ داده', 'Data source')); al('ch-tfs', tr('تایم‌فریم', 'Time interval'));
    al('ch-tools', tr('ابزارهای رسم', 'Drawing tools')); al('ch-lang', tr('زبانِ نمودار', 'Chart language'));
    const il = $('ch-indl'); if (il) il.textContent = tr('اندیکاتور', 'Indicators');
    document.querySelectorAll('#ch-lang button').forEach(b => { const on = b.dataset.l === S.lang; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
    paintTools(); paintSel(); paintTree(); paintInd(); paintHead(); paintMax(); paintTheme(); paintAuto(); paintBar(); paintWL(); paintLayBtn(); S.cells.forEach(paintCellHead);
    if (S.saveState || readOnly()) status(S.saveState);
    if (S.hintArgs) hint(...S.hintArgs);
  }
  function show() { if (S.chart) { S.chart.resize(); if (S.data.length) startPoll(); else loadSeries(); } }
  function hide() { stopPoll(); if (S.max) setMax(false); }

  window.SCCHART = {
    mount, show, hideScreen: hide,
    tool: startTool, gclick, fly: openFly, closeFly, magBtn, magMenu, setMag: setMagnet, magnet: () => setMagnet(), stay: toggleStay, lockAll: toggleLockAll,
    undo, redo, hide: toggleHidden, clear: clearAll, tree: toggleTree,
    removeSelected: () => S.selected && removeId(S.selected), color: setColor, width: setWidth, lstyle: setLineStyle,
    colorMenu, widthMenu, styleMenu, settings: () => openSettings(), lock: () => toggleLock(), clone: () => cloneSel(), editText: () => editText(), ctx: ctxAction,
    pickObj: id => { selectId(id); paintTree(); }, objHide: id => { toggleHideOne(id); paintTree(); }, objLock: id => { toggleLock(id); paintTree(); }, objDel: id => { removeId(id); paintTree(); },
    src: setSrc, tf: setTf, coin: setCoin, pick, lang: setLang, watchlist: on => toggleWL(on), _wlPoll: wlPoll, theme: t => setTheme(t), auto: setAuto, _auto: isAuto, max: on => setMax(on), maxExit: () => setMax(false), isMax: () => S.max,
    indMenu: () => { const m = $('ch-indm'); if (!m) return; m.hidden = !m.hidden; paintInd(); },
    ind: toggleIndicator, indAdd: addIndicatorCopy, indDel: removeIndicator, indSet: openIndSettings, indFind: q => { S.indQ = String(q || '').slice(0, 40); paintInd(true); },
    tfMenu, tfFav, srcMenu, setTz, tzMenu, layout: setLayout, layMenu, _cdFor: k => cdLabelFor(k < 0 ? S.chart : S.cells[k]?.chart), _cellSwap: k => cellSwap(S.cells[k]), _cellPick: k => cellPick(S.cells[k]), compare: () => cmpDialog(), _cmpAdd: (s, c) => cmpAdd(s, c), _cmpRemove: k => cmpRemove(k), replay: rpEnter, rpExit: () => rpExit(), _rpStart: i => rpStart(i), _rpStep: n => rpStep(n), _rpOpen: s => rpOpen(s), _rpClose: () => rpClose(), alert: () => alertDialog(null, lastClose()), alertLine: alertOnLine, ctMenu, chartType: setChartType, scale: setScale, realtime: toRealtime, snapshot, chartSettings: openChartSettings, closePop,
    _copy: copySel, _paste: pasteClip, _updRT: updRT, _pathFinish: () => pathFinish(),
    // برای تست
    _s: S, _T: T, _merge: merge, _migrate: migrate, _precisionOf: precisionOf, _select: selectId, _magnetize: magnetize, _rdp: rdp, _applyInd: applyIndicators, _rsiCfg: rsiCfg, _specCfg: specCfg, _SPECS: SPECS, _alertsLoad: alertsLoad, _tzOffset: tzOffset, _fmtDate: t => fmtDate(t), _cdText: cdText, _palHTML: palHTML, _styles: stylesFor,
    // نقطه‌ای روی خودِ شکل که کلیک/کشیدن را می‌گیرد (از شکل‌های آخرین رسم؛ S.debug باید روشن باشد)
    _hitPoint: id => {
      const f = S.lastFigs.get(id) || [], cen = c => ({ x: c.reduce((s, p) => s + p.x, 0) / c.length, y: c.reduce((s, p) => s + p.y, 0) / c.length });
      const line = f.find(g => g.type === 'scHit' && !g.attrs.area && g.attrs.coordinates.length >= 2);
      // v26.85: جایی از خط که روی دسته‌ی نقطه‌ها نیفتد (در خطِ امتداددار، ۳۷٪ِ طولِ خط گاهی درست روی نقطه‌ی اول می‌افتاد و تست به‌جای کلِ شکل دسته را می‌کشید)
      if (line) { const [a, b] = line.attrs.coordinates, hs = (S.lastHandles.get(id) || []).map(g => g.attrs).filter(h => h && isNum(h.x) && isNum(h.y));
        const at = t => ({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t }), far = p => hs.every(h => Math.hypot(p.x - h.x, p.y - h.y) > 18);
        return [0.37, 0.5, 0.63, 0.25, 0.75, 0.15, 0.85].map(at).find(far) || at(0.37); }
      const area = f.find(g => g.type === 'scHit' && g.attrs.area); if (area) return cen(area.attrs.coordinates);
      const t = f.find(g => g.type === 'scTxt' && !g.ignoreEvent); if (t) { const b = textBox(t.attrs); return { x: b.x + b.w / 2, y: b.y + b.h / 2 }; }
      const e = f.find(g => g.type === 'scEll'); if (e) return { x: e.attrs.x + e.attrs.rx * (e.attrs.area ? 0.5 : 1), y: e.attrs.y };   // مرکزِ دایره دسته‌ی خودش است
      return null;
    },
    _validTools: () => TOOL_LIST.filter(t => !t.special && !t.transient).map(t => t.id), _legacyTools: () => Object.keys(LEGACY),
    _i18n: () => ({ PN_EN, SEC_EN, GROUPS: GROUPS.map(g => ({ id: g.id, fa: g.fa, en: g.en })), OPT, INDICATORS })
  };
})();
