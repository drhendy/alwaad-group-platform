-- الوعد جروب — نشر الصور الدائمة من المنصة نفسها (/api/img/waad-<post_id>) + الدفعة الخامسة
-- شرط قبل التشغيل: نشر كود المنصة وفيه مسار app/api/img/[id] وملفات lib/product-images،
-- والتأكد أن https://alwaad-group-platform.vercel.app/api/img/waad-5666 تفتح صورة.
-- رُوجعت صور المنتجات الـ220 كلها (170 حالية + 50 دفعة خامسة) ولكل منتج صورة سليمة،
-- فلا حذف لأي إعلان. آمن لإعادة التشغيل: تحديث 170 قائمة + إدخال 50 جديدة = 220 منتجًا.

update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-5666' where source_url = 'https://t.me/waad372005/5666' or (source_url is null and name = 'غسالة هاير 9 كيلو إنفرتر بالبخار HW90-BP14337S8');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-5663' where source_url = 'https://t.me/waad372005/5663' or (source_url is null and name = 'غسالة فريش 8 كيلو W8BLDC1255PC-BLDS');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-5661' where source_url = 'https://t.me/waad372005/5661' or (source_url is null and name = 'ثلاجة تورنيدو 355 لتر RF-40FTV');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-5659' where source_url = 'https://t.me/waad372005/5659' or (source_url is null and name = 'ثلاجة شارب SJ-PC58A سعة 450 لتر');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-5657' where source_url = 'https://t.me/waad372005/5657' or (source_url is null and name = 'ثلاجة شارب 558 لتر موديل 73K');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-5655' where source_url = 'https://t.me/waad372005/5655' or (source_url is null and name = 'ثلاجة شارب SJ-GV58A زجاج أسود 450 لتر');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-5648' where source_url = 'https://t.me/waad372005/5648' or (source_url is null and name = 'غسالة فريش فوق أوتوماتيك 8 كيلو');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-5642' where source_url = 'https://t.me/waad372005/5642' or (source_url is null and name = 'غسالة هايسنس 7 كيلو فرز تاني');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-5641' where source_url = 'https://t.me/waad372005/5641' or (source_url is null and name = 'فلتر مياه يونيون تك مرحلة واحدة');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-5640' where source_url = 'https://t.me/waad372005/5640' or (source_url is null and name = 'كبة سوناي MAR-2074 قدرة 700 وات');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-5639' where source_url = 'https://t.me/waad372005/5639' or (source_url is null and name = 'ماكينة قهوة جاماكي JMK9015');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-5637' where source_url = 'https://t.me/waad372005/5637' or (source_url is null and name = 'مسطح غاز DSP موديل KD5077 ثلاث شعلات');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-5636' where source_url = 'https://t.me/waad372005/5636' or (source_url is null and name = 'مكنسة برميل LG موديل CY-980BK سعة 25 لتر');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-5635' where source_url = 'https://t.me/waad372005/5635' or (source_url is null and name = 'كاتل أوشن باور 1.5 لتر ستانلس');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-5617' where source_url = 'https://t.me/waad372005/5617' or (source_url is null and name = 'بوتاجاز MG خمس شعلات ستانلس');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-5614' where source_url = 'https://t.me/waad372005/5614' or (source_url is null and name = 'ثلاجة بوش كومبي ديجيتال 505 لتر أسود');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-5612' where source_url = 'https://t.me/waad372005/5612' or (source_url is null and name = 'بوتاجاز يونيفرسال 5 شعلة فرز تاني');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-5605' where source_url = 'https://t.me/waad372005/5605' or (source_url is null and name = 'غسالة توشيبا فوق أوتوماتيك 13 كيلو');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-5599' where source_url = 'https://t.me/waad372005/5599' or (source_url is null and name = 'بوتاجاز يونيفرسال أسترايكر 5 شعلة ديجيتال');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-5594' where source_url = 'https://t.me/waad372005/5594' or (source_url is null and name = 'ثلاجة LG سعة 450 لتر أسود ديجيتال');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-5592' where source_url = 'https://t.me/waad372005/5592' or (source_url is null and name = 'ثلاجة ميديا 379 لتر سيلفر نوفروست');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-5588' where source_url = 'https://t.me/waad372005/5588' or (source_url is null and name = 'ثلاجة ميديا ستانلس 411 لتر نوفروست');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-5585' where source_url = 'https://t.me/waad372005/5585' or (source_url is null and name = 'بوتاجاز MG بلاك ميرور 5 شعلة');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-5582' where source_url = 'https://t.me/waad372005/5582' or (source_url is null and name = 'ثلاجة بيكو كومبي ديجيتال 324 لتر');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-5580' where source_url = 'https://t.me/waad372005/5580' or (source_url is null and name = 'بوتاجاز يونيون إير بريميم سيمي بلت إن');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-5574' where source_url = 'https://t.me/waad372005/5574' or (source_url is null and name = 'ثلاجة تورنيدو 395 لتر سيلفر نوفروست');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-5570' where source_url = 'https://t.me/waad372005/5570' or (source_url is null and name = 'غسالة LG فيفاتشي 9 كيلو إنفرتر');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-5559' where source_url = 'https://t.me/waad372005/5559' or (source_url is null and name = 'بوتاجاز بيكو 5 شعلة سيمي بلت إن ستانلس');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-5549' where source_url = 'https://t.me/waad372005/5549' or (source_url is null and name = 'ميكروويف تورنيدو سولو 25 لتر 900 وات TMMS-25EL-BKS');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-5546' where source_url = 'https://t.me/waad372005/5546' or (source_url is null and name = 'ثلاجة توشيبا إنفرتر نوفروست 359 لتر GR-EF46Z-FS');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-5544' where source_url = 'https://t.me/waad372005/5544' or (source_url is null and name = 'غسالة تورنيدو فوق أوتوماتيك 17 كيلو إنفرتر TWT-TLD17RSS');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-5541' where source_url = 'https://t.me/waad372005/5541' or (source_url is null and name = 'غسالة أطباق أريستون DFN856XQ سعة 15 فرد إنفرتر');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-5535' where source_url = 'https://t.me/waad372005/5535' or (source_url is null and name = 'ثلاجة أريستون بفريزر سفلي 590 لتر إنفرتر ARB78 F6593 XNA');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-5530' where source_url = 'https://t.me/waad372005/5530' or (source_url is null and name = 'ثلاجة وايت ويل 4 باب 415 لتر إنفرتر');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-5524' where source_url = 'https://t.me/waad372005/5524' or (source_url is null and name = 'غسالة فريش الشبح نصف أوتوماتيك 8 كيلو FWT10000NA');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-5508' where source_url = 'https://t.me/waad372005/5508' or (source_url is null and name = 'بوتاجاز يونيون إير مونيستر شيف 5 شعلة');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-5493' where source_url = 'https://t.me/waad372005/5493' or (source_url is null and name = 'ثلاجة بوش كومبي 483 لتر نوفروست ديجيتال KGN55CIEE8');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-5491' where source_url = 'https://t.me/waad372005/5491' or (source_url is null and name = 'غسالة LG أوتوماتيك 7 كيلو إنفرتر');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-5482' where source_url = 'https://t.me/waad372005/5482' or (source_url is null and name = 'بوتاجاز لاجيرمانيا غاز 5 شعلة ستانلس 9C10GRB1X4AWW');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-5470' where source_url = 'https://t.me/waad372005/5470' or (source_url is null and name = 'غسالة بيكو أوتوماتيك 8 كيلو إنفرتر');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-5469' where source_url = 'https://t.me/waad372005/5469' or (source_url is null and name = 'غسالة زانوسي ستيم ماكس 8 كيلو');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-5464' where source_url = 'https://t.me/waad372005/5464' or (source_url is null and name = 'ثلاجة إليكتروستار سبليندا 430 لتر ديجيتال');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-5460' where source_url = 'https://t.me/waad372005/5460' or (source_url is null and name = 'ثلاجة بيكو 630 لتر بديسبنسر ديجيتال');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-5454' where source_url = 'https://t.me/waad372005/5454' or (source_url is null and name = 'بوتاجاز يونيفرسال كلاسيكو 5 شعلة موديل 8905');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-5450' where source_url = 'https://t.me/waad372005/5450' or (source_url is null and name = 'بوتاجاز يونيون إير I-Steel أمان كامل');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-5443' where source_url = 'https://t.me/waad372005/5443' or (source_url is null and name = 'ثلاجة هايسنس نوفروست 375 لتر');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-5437' where source_url = 'https://t.me/waad372005/5437' or (source_url is null and name = 'ثلاجة هايسنس نوفروست 461 لتر');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-5434' where source_url = 'https://t.me/waad372005/5434' or (source_url is null and name = 'ثلاجة هايسنس نوفروست 418 لتر');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-5425' where source_url = 'https://t.me/waad372005/5425' or (source_url is null and name = 'غسالة أطباق LG موديل DFC612FV');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-5420' where source_url = 'https://t.me/waad372005/5420' or (source_url is null and name = 'غسالة أطباق بوش Series 2 سعة 12 فرد');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-5413' where source_url = 'https://t.me/waad372005/5413' or (source_url is null and name = 'ديب فريزر ميديا برو ستيل 280 لتر 8 درج');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-5404' where source_url = 'https://t.me/waad372005/5404' or (source_url is null and name = 'غسالة هايبر ديجيتال أوتوماتيك 8 كيلو HW80');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-5392' where source_url = 'https://t.me/waad372005/5392' or (source_url is null and name = 'ديب فريزر شارب 6 درج نوفروست أسود');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-5388' where source_url = 'https://t.me/waad372005/5388' or (source_url is null and name = 'بوتاجاز يونيون إير I-Cook Pro');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-5375' where source_url = 'https://t.me/waad372005/5375' or (source_url is null and name = 'ثلاجة سامسونج كومبي 344 لتر فرز تاني');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-5369' where source_url = 'https://t.me/waad372005/5369' or (source_url is null and name = 'ديب فريزر سيليتال سيلفر 6 درج');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-5365' where source_url = 'https://t.me/waad372005/5365' or (source_url is null and name = 'ديب فريزر بيكو ديجيتال 260 لتر أسود');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-5361' where source_url = 'https://t.me/waad372005/5361' or (source_url is null and name = 'بوتاجاز يونيون إير بريميوم ديجيتال 11 مفتاح');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-5357' where source_url = 'https://t.me/waad372005/5357' or (source_url is null and name = 'بوتاجاز يونيون إير i-Cook Control ديجيتال 5 شعلة');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-5350' where source_url = 'https://t.me/waad372005/5350' or (source_url is null and name = 'ثلاجة شارب كومبي 448 لتر فرز تاني');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-5337' where source_url = 'https://t.me/waad372005/5337' or (source_url is null and name = 'بوتاجاز يونيون إير iCook Pro X خمس شعلة');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-5331' where source_url = 'https://t.me/waad372005/5331' or (source_url is null and name = 'بوتاجاز يونيون إير مونيستر شيف 6 شعلة');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-5303' where source_url = 'https://t.me/waad372005/5303' or (source_url is null and name = 'ثلاجة إليكتروستار باب زجاج أسود');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-5292' where source_url = 'https://t.me/waad372005/5292' or (source_url is null and name = 'غسالة توشيبا إنفرتر 8.5 كيلو');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-5288' where source_url = 'https://t.me/waad372005/5288' or (source_url is null and name = 'ثلاجة هايسنس نوفروست 403 لتر RT1N463NECA');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-5280' where source_url = 'https://t.me/waad372005/5280' or (source_url is null and name = 'ثلاجة بيكو 557 لتر فرز تاني نوفروست');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-5271' where source_url = 'https://t.me/waad372005/5271' or (source_url is null and name = 'ثلاجة زانوسي كريسبو 370 لتر نوفروست');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-5253' where source_url = 'https://t.me/waad372005/5253' or (source_url is null and name = 'غسالة أطباق LG موديل DFC513FVE سعة 14 فرد');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-5249' where source_url = 'https://t.me/waad372005/5249' or (source_url is null and name = 'غسالة أطباق LG موديل DFC532FPE سعة 14 فرد');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-5245' where source_url = 'https://t.me/waad372005/5245' or (source_url is null and name = 'غسالة أطباق ميديا 13 فرد');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-5240' where source_url = 'https://t.me/waad372005/5240' or (source_url is null and name = 'بوتاجاز زانوسي إيست ماكس');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-5236' where source_url = 'https://t.me/waad372005/5236' or (source_url is null and name = 'بوتاجاز MG Professional خمس شعلة');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-5224' where source_url = 'https://t.me/waad372005/5224' or (source_url is null and name = 'بوتاجاز فريش سمايل جلاكسي أسود 5 شعلة');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-5217' where source_url = 'https://t.me/waad372005/5217' or (source_url is null and name = 'ثلاجة LG كومبي ديجيتال 588 لتر سيلفر');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-5214' where source_url = 'https://t.me/waad372005/5214' or (source_url is null and name = 'ثلاجة شارب ديجيتال 538 لتر أسود');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-5184' where source_url = 'https://t.me/waad372005/5184' or (source_url is null and name = 'بوتاجاز كريازي بريمير سمارت 5 شعلة موديل 90FC9');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-5180' where source_url = 'https://t.me/waad372005/5180' or (source_url is null and name = 'ثلاجة LG سعة 401 لتر');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-5169' where source_url = 'https://t.me/waad372005/5169' or (source_url is null and name = 'ثلاجة سامسونج نوفروست 340 لتر');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-5164' where source_url = 'https://t.me/waad372005/5164' or (source_url is null and name = 'بوتاجاز يونيون إير فانتوم 5 شعلة');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-5154' where source_url = 'https://t.me/waad372005/5154' or (source_url is null and name = 'ثلاجة ميديا 338 لتر استانلس');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-5146' where source_url = 'https://t.me/waad372005/5146' or (source_url is null and name = 'بوتاجاز i-Cook أوتو كوك 5 شعلة');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-5144' where source_url = 'https://t.me/waad372005/5144' or (source_url is null and name = 'بوتاجاز جولدن شيف 5 شعلة كوش نحاس');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-5141' where source_url = 'https://t.me/waad372005/5141' or (source_url is null and name = 'جهاز جاماكي JMK1614 للتنظيف بالبخار والتعقيم');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-5133' where source_url = 'https://t.me/waad372005/5133' or (source_url is null and name = 'ثلاجة وايت ويل 430 لتر');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-5122' where source_url = 'https://t.me/waad372005/5122' or (source_url is null and name = 'ديب فريزر إليكتروستار 6 درج');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-5107' where source_url = 'https://t.me/waad372005/5107' or (source_url is null and name = 'سخان جراند كهربائي 50 لتر');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-5106' where source_url = 'https://t.me/waad372005/5106' or (source_url is null and name = 'سخان فريش كهربائي 55 لتر');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-5100' where source_url = 'https://t.me/waad372005/5100' or (source_url is null and name = 'غسالة هاير 10 كيلو');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-5097' where source_url = 'https://t.me/waad372005/5097' or (source_url is null and name = 'ديب فريزر إيجبت كول 350 لتر');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-5095' where source_url = 'https://t.me/waad372005/5095' or (source_url is null and name = 'غسالة سامسونج تحميل علوي 11 كيلو');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-5093' where source_url = 'https://t.me/waad372005/5093' or (source_url is null and name = 'غسالة LG تحميل علوي 13 كيلو');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-5091' where source_url = 'https://t.me/waad372005/5091' or (source_url is null and name = 'غسالة توشيبا تحميل علوي 8 كيلو');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-5089' where source_url = 'https://t.me/waad372005/5089' or (source_url is null and name = 'فرن فريش كهربائي B06060E سعة 77 لتر');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-5086' where source_url = 'https://t.me/waad372005/5086' or (source_url is null and name = 'مسطح بلت إن فريش ستانلس');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-5082' where source_url = 'https://t.me/waad372005/5082' or (source_url is null and name = 'ثلاجة فريش 329 لتر');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-5080' where source_url = 'https://t.me/waad372005/5080' or (source_url is null and name = 'شفاط هيرفي 25 سم بدون شبك');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-5078' where source_url = 'https://t.me/waad372005/5078' or (source_url is null and name = 'ثلاجة أريستون نوفروست 406 لتر');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-5070' where source_url = 'https://t.me/waad372005/5070' or (source_url is null and name = 'بوتاجاز بريميم 5 شعلة 60×90 أسود ودهبي');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-5062' where source_url = 'https://t.me/waad372005/5062' or (source_url is null and name = 'ثلاجة بيكو ميني فروست 440 لتر');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-5060' where source_url = 'https://t.me/waad372005/5060' or (source_url is null and name = 'ثلاجة تورنيدو 336 لتر');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-5043' where source_url = 'https://t.me/waad372005/5043' or (source_url is null and name = 'ثلاجة STOVES سايد باي سايد بديسبنسر');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-5040' where source_url = 'https://t.me/waad372005/5040' or (source_url is null and name = 'ثلاجة سامسونج سايد باي سايد 630 لتر');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-5033' where source_url = 'https://t.me/waad372005/5033' or (source_url is null and name = 'ثلاجة توشيبا 6 أبواب حوالي 509 لتر');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-5025' where source_url = 'https://t.me/waad372005/5025' or (source_url is null and name = 'مسطح بلت إن بيكو زجاجي 5 شعلة');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-5021' where source_url = 'https://t.me/waad372005/5021' or (source_url is null and name = 'ثلاجة وايت ويل 540 لتر');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-5016' where source_url = 'https://t.me/waad372005/5016' or (source_url is null and name = 'سخان أوليمبيك غاز 10 لتر');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-5015' where source_url = 'https://t.me/waad372005/5015' or (source_url is null and name = 'سخان أوليمبيك كهربائي 50 لتر');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-5005' where source_url = 'https://t.me/waad372005/5005' or (source_url is null and name = 'ثلاجة بوش 328 لتر');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-4996' where source_url = 'https://t.me/waad372005/4996' or (source_url is null and name = 'غسالة LG سعة 8 كيلو ومجفف 5 كيلو');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-4992' where source_url = 'https://t.me/waad372005/4992' or (source_url is null and name = 'غسالة وايت بوينت 15 كيلو');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-4987' where source_url = 'https://t.me/waad372005/4987' or (source_url is null and name = 'غسالة وايت بوينت 13 كيلو');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-4978' where source_url = 'https://t.me/waad372005/4978' or (source_url is null and name = 'ثلاجة هاير كومبي نوفروست 433 لتر HRF-460BMBM');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-4974' where source_url = 'https://t.me/waad372005/4974' or (source_url is null and name = 'ثلاجة كريازي 330 لتر');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-4967' where source_url = 'https://t.me/waad372005/4967' or (source_url is null and name = 'ثلاجة تورنيدو 351 لتر');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-4965' where source_url = 'https://t.me/waad372005/4965' or (source_url is null and name = 'ثلاجة شارب ديجيتال 480 لتر');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-4948' where source_url = 'https://t.me/waad372005/4948' or (source_url is null and name = 'غسالة LG أوتوماتيك 8 كيلو');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-4944' where source_url = 'https://t.me/waad372005/4944' or (source_url is null and name = 'بوتاجاز يونيفرسال ديسكفري 5 شعلة');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-4941' where source_url = 'https://t.me/waad372005/4941' or (source_url is null and name = 'بوتاجاز يونيون إير سوبر ستيل 5 شعلة');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-4937' where source_url = 'https://t.me/waad372005/4937' or (source_url is null and name = 'ثلاجة إليكتروستار ديفروست 339 لتر');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-4935' where source_url = 'https://t.me/waad372005/4935' or (source_url is null and name = 'ثلاجة إليكتروستار نوفروست 330 لتر أسود');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-4929' where source_url = 'https://t.me/waad372005/4929' or (source_url is null and name = 'إير فراير هاي واي ديجيتال 6.5 لتر');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-4920' where source_url = 'https://t.me/waad372005/4920' or (source_url is null and name = 'ثلاجة بيكو 446 لتر RDNE505E10ZGB أسود مرايا');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-4918' where source_url = 'https://t.me/waad372005/4918' or (source_url is null and name = 'ثلاجة بيكو 406 لتر نوفروست أسود');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-4912' where source_url = 'https://t.me/waad372005/4912' or (source_url is null and name = 'ثلاجة بيكو GNE134626ZXH أربع أبواب 565 لتر');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-4901' where source_url = 'https://t.me/waad372005/4901' or (source_url is null and name = 'بوتاجاز يونيفرسال نيو كلاسيك 4 شعلة');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-4895' where source_url = 'https://t.me/waad372005/4895' or (source_url is null and name = 'بوتاجاز يونيفرسال جيميني 5 شعلة استانلس');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-4887' where source_url = 'https://t.me/waad372005/4887' or (source_url is null and name = 'غسالة هايسنس فول أوتوماتيك 10 كيلو WF3V9042BSEG');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-4882' where source_url = 'https://t.me/waad372005/4882' or (source_url is null and name = 'ثلاجة وايت ويل 12 قدم نوفروست');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-4879' where source_url = 'https://t.me/waad372005/4879' or (source_url is null and name = 'ميني بار وايت ويل');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-4871' where source_url = 'https://t.me/waad372005/4871' or (source_url is null and name = 'بوتاجاز كابري 5 شعلة استانلس');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-4867' where source_url = 'https://t.me/waad372005/4867' or (source_url is null and name = 'بوتاجاز أريستون 5 شعلة صناعة إيطالية');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-4865' where source_url = 'https://t.me/waad372005/4865' or (source_url is null and name = 'بوتاجاز بيكو 5 شعلة ديجيتال استانلس');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-4863' where source_url = 'https://t.me/waad372005/4863' or (source_url is null and name = 'بوتاجاز بيكو 5 شعلة ديجيتال أسود');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-4861' where source_url = 'https://t.me/waad372005/4861' or (source_url is null and name = 'بوتاجاز كول ماكس زانوسي');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-4851' where source_url = 'https://t.me/waad372005/4851' or (source_url is null and name = 'ثلاجة بيكو 4 باب 450 لتر');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-4838' where source_url = 'https://t.me/waad372005/4838' or (source_url is null and name = 'ثلاجة بيكو هوم ويز كومبي ديجيتال 509 لتر');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-4834' where source_url = 'https://t.me/waad372005/4834' or (source_url is null and name = 'ثلاجة بيكو كومبي 590 لتر RCNE590E35ZXP2');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-4828' where source_url = 'https://t.me/waad372005/4828' or (source_url is null and name = 'ثلاجة بيكو 600 لتر');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-4826' where source_url = 'https://t.me/waad372005/4826' or (source_url is null and name = 'بوتاجاز يونيفرسال تربو 5 شعلة 90×60');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-4813' where source_url = 'https://t.me/waad372005/4813' or (source_url is null and name = 'ثلاجة كريازي 690 لتر فرز أول أسود');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-4811' where source_url = 'https://t.me/waad372005/4811' or (source_url is null and name = 'غسالة أطباق بيكو BDFN15422X سعة 14 فرد');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-4809' where source_url = 'https://t.me/waad372005/4809' or (source_url is null and name = 'غسالة أطباق بيكو DVN05322S سعة 13 فرد');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-4807' where source_url = 'https://t.me/waad372005/4807' or (source_url is null and name = 'غسالة توشيبا أوتوماتيك 9 كيلو إنفرتر');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-4803' where source_url = 'https://t.me/waad372005/4803' or (source_url is null and name = 'ديب فريزر بيكو 5 درج 168 لتر أسود');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-4762' where source_url = 'https://t.me/waad372005/4762' or (source_url is null and name = 'بوتاجاز MG خمس شعلة أسود ودهبي');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-4753' where source_url = 'https://t.me/waad372005/4753' or (source_url is null and name = 'غسالة سامسونج فول أوتوماتيك 9 كيلو');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-4750' where source_url = 'https://t.me/waad372005/4750' or (source_url is null and name = 'ديب فريزر كريازي بريمير 6 درج نوفروست');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-4741' where source_url = 'https://t.me/waad372005/4741' or (source_url is null and name = 'بوتاجاز يونيون إير ماكس 11 خمس شعلة');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-4738' where source_url = 'https://t.me/waad372005/4738' or (source_url is null and name = 'بوتاجاز يونيون إير ماكس 13 خمس شعلة');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-4718' where source_url = 'https://t.me/waad372005/4718' or (source_url is null and name = 'ثلاجة بوش كومبي 302 لتر KGN36NL30U');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-4704' where source_url = 'https://t.me/waad372005/4704' or (source_url is null and name = 'بوتاجاز تكنو تيك شيف 4 شعلة');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-4703' where source_url = 'https://t.me/waad372005/4703' or (source_url is null and name = 'بوتاجاز فريش ستانلس');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-4698' where source_url = 'https://t.me/waad372005/4698' or (source_url is null and name = 'ثلاجة NEFF سايد باي سايد 650 لتر');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-4696' where source_url = 'https://t.me/waad372005/4696' or (source_url is null and name = 'غسالة وايت بوينت فوق أوتوماتيك 14 كيلو WPTL14DGBCM');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-4692' where source_url = 'https://t.me/waad372005/4692' or (source_url is null and name = 'ثلاجة هايسنس 451 لتر نوفروست');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-4687' where source_url = 'https://t.me/waad372005/4687' or (source_url is null and name = 'ثلاجة وايت بوينت كومبي 412 لتر WPRC462DX');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-4682' where source_url = 'https://t.me/waad372005/4682' or (source_url is null and name = 'ثلاجة وايت بوينت نوفروست 404 لتر WPR375DWDVX');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-4680' where source_url = 'https://t.me/waad372005/4680' or (source_url is null and name = 'ثلاجة فريش إنفرتر 397 لتر سيلفر');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-4678' where source_url = 'https://t.me/waad372005/4678' or (source_url is null and name = 'غسالة هاير أوتوماتيك 12 كيلو إنفرتر');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-4676' where source_url = 'https://t.me/waad372005/4676' or (source_url is null and name = 'غسالة هاير أوتوماتيك 15 كيلو إنفرتر');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-4673' where source_url = 'https://t.me/waad372005/4673' or (source_url is null and name = 'غسالة ومجفف LG ThinQ سعة 20 كيلو غسيل و11 تجفيف');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-4671' where source_url = 'https://t.me/waad372005/4671' or (source_url is null and name = 'ثلاجة فريش إنفرتر 397 لتر أسود مرايا');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-4653' where source_url = 'https://t.me/waad372005/4653' or (source_url is null and name = 'بوتاجاز يونيون إير مالتي كوك بفرنين');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-4646' where source_url = 'https://t.me/waad372005/4646' or (source_url is null and name = 'بوتاجاز يونيون إير O-Signature');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-4641' where source_url = 'https://t.me/waad372005/4641' or (source_url is null and name = 'غسالة أريستون إنفرتر 8 كيلو WFST8GWHR');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-4636' where source_url = 'https://t.me/waad372005/4636' or (source_url is null and name = 'ديب فريزر هاير 226 لتر 6 درج HF-290EG');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-4631' where source_url = 'https://t.me/waad372005/4631' or (source_url is null and name = 'ثلاجة إنديست 390 لتر فرز تاني');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-4627' where source_url = 'https://t.me/waad372005/4627' or (source_url is null and name = 'غسالة أطباق زانوسي ZDF22002XA سعة 13 فرد');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-4624' where source_url = 'https://t.me/waad372005/4624' or (source_url is null and name = 'غسالة أطباق زانوسي ZDF26004XA سعة 13 فرد');
update public.products set image_url = 'https://alwaad-group-platform.vercel.app/api/img/waad-4620' where source_url = 'https://t.me/waad372005/4620' or (source_url is null and name = 'ثلاجة أريستون 14.2 قدم جرافيت');

-- الدفعة الخامسة (50)
insert into public.products (name, brand, category, description, price, compare_at_price, stock, image_url, source_url, is_published)
select 'ثلاجة بيكو 430 لتر نوفروست فضي فرز أول', 'بيكو', 'large-appliances', 'سعة 430 لتر، لون فضي، تبريد نوفروست، موتور إنفرتر موفر للكهرباء، فرز أول، ضمان الشركة الرسمي الشامل 5 سنوات.', 26500, null, 1, 'https://alwaad-group-platform.vercel.app/api/img/waad-4618', 'https://t.me/waad372005/4618', true
where not exists (select 1 from public.products where source_url = 'https://t.me/waad372005/4618');
insert into public.products (name, brand, category, description, price, compare_at_price, stock, image_url, source_url, is_published)
select 'ثلاجة بلاك لاين 410 لتر بشاشة ديجيتال', 'بلاك لاين', 'large-appliances', 'سعة 410 لتر، تبريد أسرع بتكنولوجيا Multi Cool Flow، مساحة داخلية واسعة، أرفف زجاج حراري، شاشة ديجيتال، ضمان 5 سنوات.', 25500, null, 1, 'https://alwaad-group-platform.vercel.app/api/img/waad-4615', 'https://t.me/waad372005/4615', true
where not exists (select 1 from public.products where source_url = 'https://t.me/waad372005/4615');
insert into public.products (name, brand, category, description, price, compare_at_price, stock, image_url, source_url, is_published)
select 'تكييف صحراوي ميجا 100 لتر', 'ميجا', 'air-conditioners', 'خزان مياه 100 لتر، قدرة 280 واط، غرفة مخصصة للثلج، مضخة مياه تفصل أوتوماتيكيًا عند نفاد المياه، عجلات للحركة، 3 سرعات وموزع هواء أوتوماتيكي.', 4500, null, 1, 'https://alwaad-group-platform.vercel.app/api/img/waad-4606', 'https://t.me/waad372005/4606', true
where not exists (select 1 from public.products where source_url = 'https://t.me/waad372005/4606');
insert into public.products (name, brand, category, description, price, compare_at_price, stock, image_url, source_url, is_published)
select 'ديب فريزر دايموند أفقي 350 لتر', 'دايموند', 'large-appliances', 'ديب فريزر أفقي سعة 350 لتر بمواصفات إيطالية، كمبروسر LG، سلة تنظيم علوية، يعمل في الأجواء الحارة وتحت ضغط فولت منخفض، خالٍ من الفريون، ضمان 5 سنوات.', 11500, null, 1, 'https://alwaad-group-platform.vercel.app/api/img/waad-4603', 'https://t.me/waad372005/4603', true
where not exists (select 1 from public.products where source_url = 'https://t.me/waad372005/4603');
insert into public.products (name, brand, category, description, price, compare_at_price, stock, image_url, source_url, is_published)
select 'غسالة أريستون أوتوماتيك 9 كيلو NDB 96 SS EX', 'أريستون', 'large-appliances', 'غسالة ملابس أوتوماتيكية كاملة سعة 9 كيلو، كفاءة طاقة A، استهلاك شهري 17 كيلووات ساعة كما في المنشور.', 33000, null, 1, 'https://alwaad-group-platform.vercel.app/api/img/waad-4580', 'https://t.me/waad372005/4580', true
where not exists (select 1 from public.products where source_url = 'https://t.me/waad372005/4580');
insert into public.products (name, brand, category, description, price, compare_at_price, stock, image_url, source_url, is_published)
select 'غسالة بوش أوتوماتيك 8 كيلو WAN282X1EG', 'بوش', 'large-appliances', 'غسالة ملابس أوتوماتيكية كاملة سعة 8 كيلو، كفاءة طاقة C، استهلاك شهري 22 كيلووات ساعة بمعدل 20 دورة كما في المنشور.', 19500, null, 1, 'https://alwaad-group-platform.vercel.app/api/img/waad-4577', 'https://t.me/waad372005/4577', true
where not exists (select 1 from public.products where source_url = 'https://t.me/waad372005/4577');
insert into public.products (name, brand, category, description, price, compare_at_price, stock, image_url, source_url, is_published)
select 'غسالة زانوسي أوتوماتيك 9 كيلو ZW7F3946LS', 'زانوسي', 'large-appliances', 'غسالة ملابس أوتوماتيكية كاملة سعة 9 كيلو، كفاءة طاقة A، استهلاك شهري 9 كيلووات ساعة كما في المنشور.', 25500, null, 1, 'https://alwaad-group-platform.vercel.app/api/img/waad-4574', 'https://t.me/waad372005/4574', true
where not exists (select 1 from public.products where source_url = 'https://t.me/waad372005/4574');
insert into public.products (name, brand, category, description, price, compare_at_price, stock, image_url, source_url, is_published)
select 'ثلاجة إليكتروستار نوفروست 430 لتر LR430NMJ00', 'إليكتروستار', 'large-appliances', 'نوفروست، سعة 430 لتر (15.2 قدم مكعب)، كفاءة طاقة A، استهلاك شهري 31 كيلووات ساعة كما في المنشور.', 14500, null, 1, 'https://alwaad-group-platform.vercel.app/api/img/waad-4570', 'https://t.me/waad372005/4570', true
where not exists (select 1 from public.products where source_url = 'https://t.me/waad372005/4570');
insert into public.products (name, brand, category, description, price, compare_at_price, stock, image_url, source_url, is_published)
select 'ثلاجة يونيون إير نوفروست 545 لتر URN-650D', 'يونيون إير', 'large-appliances', 'ثلاجة بابين نوفروست، سعة 545 لتر (19.2 قدم مكعب)، كفاءة طاقة A، استهلاك شهري 40 كيلووات ساعة كما في المنشور.', 24500, null, 1, 'https://alwaad-group-platform.vercel.app/api/img/waad-4564', 'https://t.me/waad372005/4564', true
where not exists (select 1 from public.products where source_url = 'https://t.me/waad372005/4564');
insert into public.products (name, brand, category, description, price, compare_at_price, stock, image_url, source_url, is_published)
select 'ثلاجة LG نوفروست GW-F642BLQZ', 'LG', 'large-appliances', 'نوفروست، سعة 349 لتر وحجم مكافئ 446 لتر، صناعة بولندية، كفاءة طاقة A، استهلاك شهري 27.6 كيلووات ساعة كما في المنشور.', 31500, null, 1, 'https://alwaad-group-platform.vercel.app/api/img/waad-4559', 'https://t.me/waad372005/4559', true
where not exists (select 1 from public.products where source_url = 'https://t.me/waad372005/4559');
insert into public.products (name, brand, category, description, price, compare_at_price, stock, image_url, source_url, is_published)
select 'بوتاجاز رويال كوك 5 شعلة بغطاء زجاجي ميرور', 'رويال كوك', 'large-appliances', 'بوتاجاز 5 شعلة بمقاس كبير، جديد، فرن واسع، حوامل متينة وعريضة، غطاء زجاجي عاكس ميرور، شعلة توربو ثلاثية في المنتصف.', 11500, null, 1, 'https://alwaad-group-platform.vercel.app/api/img/waad-4556', 'https://t.me/waad372005/4556', true
where not exists (select 1 from public.products where source_url = 'https://t.me/waad372005/4556');
insert into public.products (name, brand, category, description, price, compare_at_price, stock, image_url, source_url, is_published)
select 'بوتاجاز تكنو فاير 4 شعلة ستانلس', 'تكنو فاير', 'large-appliances', 'بوتاجاز 4 شعلة بحالة ممتازة، سطح ستانلس ستيل، غطاء زجاجي منقوش، إشعال ذاتي، شواية وإضاءة داخلية للفرن.', 4500, null, 1, 'https://alwaad-group-platform.vercel.app/api/img/waad-4551', 'https://t.me/waad372005/4551', true
where not exists (select 1 from public.products where source_url = 'https://t.me/waad372005/4551');
insert into public.products (name, brand, category, description, price, compare_at_price, stock, image_url, source_url, is_published)
select 'بوتاجاز يونيون إير 5 شعلة بغطاء ميرور', 'يونيون إير', 'large-appliances', 'بوتاجاز 5 شعلة بمقاس كبير، جديد، حوامل زهر ثقيلة وعريضة، فرن واسع، غطاء زجاجي عاكس ميرور، شعلة منتصف ثلاثية.', 14500, null, 1, 'https://alwaad-group-platform.vercel.app/api/img/waad-4548', 'https://t.me/waad372005/4548', true
where not exists (select 1 from public.products where source_url = 'https://t.me/waad372005/4548');
insert into public.products (name, brand, category, description, price, compare_at_price, stock, image_url, source_url, is_published)
select 'بوتاجاز يونيون إير i-Cook خمس شعلة أسود مَط', 'يونيون إير', 'large-appliances', 'بوتاجاز i-Cook خمس شعلة بمقاس كبير، لون أسود/رمادي غامق مَط، غطاء زجاجي عاكس ميرور، حوامل زهر منفصلة وثقيلة، شعلة منتصف ثلاثية، لوحة تحكم أمامية.', 14500, null, 1, 'https://alwaad-group-platform.vercel.app/api/img/waad-4544', 'https://t.me/waad372005/4544', true
where not exists (select 1 from public.products where source_url = 'https://t.me/waad372005/4544');
insert into public.products (name, brand, category, description, price, compare_at_price, stock, image_url, source_url, is_published)
select 'بوتاجاز يونيون إير UGT خمس شعلة ستانلس', 'يونيون إير', 'large-appliances', 'بوتاجاز UGT خمس شعلة بمقاس كبير، حوامل زهر ثقيلة وعريضة، سطح ستانلس ستيل، غطاء زجاجي عاكس ميرور، شعلة ثلاثية في المنتصف.', 12500, null, 1, 'https://alwaad-group-platform.vercel.app/api/img/waad-4541', 'https://t.me/waad372005/4541', true
where not exists (select 1 from public.products where source_url = 'https://t.me/waad372005/4541');
insert into public.products (name, brand, category, description, price, compare_at_price, stock, image_url, source_url, is_published)
select 'بوتاجاز تكنو M&K أربع شعلة بتكنولوجيا إيطالية', 'تكنو', 'large-appliances', 'بوتاجاز 4 شعلة بتكنولوجيا إيطالية، جديد، إشعال ذاتي، شواية وإضاءة داخلية للفرن، سطح ستانلس ستيل، ضمان 5 سنوات كما في المنشور.', 5000, null, 1, 'https://alwaad-group-platform.vercel.app/api/img/waad-4539', 'https://t.me/waad372005/4539', true
where not exists (select 1 from public.products where source_url = 'https://t.me/waad372005/4539');
insert into public.products (name, brand, category, description, price, compare_at_price, stock, image_url, source_url, is_published)
select 'ثلاجة يونيون إير نوفروست 370 لتر URN-440', 'يونيون إير', 'large-appliances', 'نوفروست، سعة 370 لتر (13.1 قدم مكعب)، كفاءة طاقة A، استهلاك شهري 17 كيلووات ساعة كما في المنشور.', 16500, null, 1, 'https://alwaad-group-platform.vercel.app/api/img/waad-4535', 'https://t.me/waad372005/4535', true
where not exists (select 1 from public.products where source_url = 'https://t.me/waad372005/4535');
insert into public.products (name, brand, category, description, price, compare_at_price, stock, image_url, source_url, is_published)
select 'ثلاجة أريستون نوفروست 385 لتر ENTM 19020 F', 'أريستون', 'large-appliances', 'نوفروست، سعة 385 لتر (14 قدم مكعب)، كفاءة طاقة A، استهلاك شهري 33 كيلووات ساعة كما في المنشور.', 34500, null, 1, 'https://alwaad-group-platform.vercel.app/api/img/waad-4529', 'https://t.me/waad372005/4529', true
where not exists (select 1 from public.products where source_url = 'https://t.me/waad372005/4529');
insert into public.products (name, brand, category, description, price, compare_at_price, stock, image_url, source_url, is_published)
select 'ثلاجة بيكو ديفروست 400 لتر RDSG420M20SXBEG', 'بيكو', 'large-appliances', 'ديفروست، سعة 400 لتر (14.1 قدم مكعب)، كفاءة طاقة A، استهلاك شهري 21 كيلووات ساعة كما في المنشور.', 19500, null, 1, 'https://alwaad-group-platform.vercel.app/api/img/waad-4526', 'https://t.me/waad372005/4526', true
where not exists (select 1 from public.products where source_url = 'https://t.me/waad372005/4526');
insert into public.products (name, brand, category, description, price, compare_at_price, stock, image_url, source_url, is_published)
select 'ثلاجة LG نوفروست 410 لتر GN-C562HLCL', 'LG', 'large-appliances', 'نوفروست، سعة 410 لتر (14.5 قدم مكعب)، كفاءة طاقة A، استهلاك شهري 33 كيلووات ساعة كما في المنشور.', 35000, null, 1, 'https://alwaad-group-platform.vercel.app/api/img/waad-4522', 'https://t.me/waad372005/4522', true
where not exists (select 1 from public.products where source_url = 'https://t.me/waad372005/4522');
insert into public.products (name, brand, category, description, price, compare_at_price, stock, image_url, source_url, is_published)
select 'ثلاجة يونيون إير ديفروست 350 لتر RD-350', 'يونيون إير', 'large-appliances', 'ديفروست، سعة 350 لتر (12.4 قدم مكعب)، كفاءة طاقة A، استهلاك شهري 17.5 كيلووات ساعة كما في المنشور.', 13500, null, 1, 'https://alwaad-group-platform.vercel.app/api/img/waad-4514', 'https://t.me/waad372005/4514', true
where not exists (select 1 from public.products where source_url = 'https://t.me/waad372005/4514');
insert into public.products (name, brand, category, description, price, compare_at_price, stock, image_url, source_url, is_published)
select 'ثلاجة LG نوفروست GN-C782HLCL', 'LG', 'large-appliances', 'سعة 379 لتر كما في المنشور، استهلاك طاقة 495 كيلووات ساعة في السنة، تبريد ممتاز وتشغيل هادئ.', 48500, null, 1, 'https://alwaad-group-platform.vercel.app/api/img/waad-4502', 'https://t.me/waad372005/4502', true
where not exists (select 1 from public.products where source_url = 'https://t.me/waad372005/4502');
insert into public.products (name, brand, category, description, price, compare_at_price, stock, image_url, source_url, is_published)
select 'غسالة فريش 10 كيلو بذاكرة ذكية', 'فريش', 'large-appliances', 'سعة 10 كيلو، جديدة، ذاكرة ذكية Smart Memory، قفل أمان للأطفال، تحكم في درجة الحرارة ومستوى المياه ونوع المسحوق، برامج متعددة منها السريع والثقيل والتنظيف الذاتي للحلة.', 13500, null, 1, 'https://alwaad-group-platform.vercel.app/api/img/waad-4501', 'https://t.me/waad372005/4501', true
where not exists (select 1 from public.products where source_url = 'https://t.me/waad372005/4501');
insert into public.products (name, brand, category, description, price, compare_at_price, stock, image_url, source_url, is_published)
select 'غسالة توشيبا 13 كيلو أورجين إنفرتر', 'توشيبا', 'large-appliances', 'سعة 13 كيلو، موتور Origin Inverter موفر للكهرباء، تقنية Ultra Fine Bubble، نظام Fuzzy Logic، تشغيل هادئ وكفاءة عالية.', 17000, null, 1, 'https://alwaad-group-platform.vercel.app/api/img/waad-4490', 'https://t.me/waad372005/4490', true
where not exists (select 1 from public.products where source_url = 'https://t.me/waad372005/4490');
insert into public.products (name, brand, category, description, price, compare_at_price, stock, image_url, source_url, is_published)
select 'غسالة هاير 14 كيلو', 'هاير', 'large-appliances', 'سعة 14 كيلو، مناسبة للمفروشات والبطاطين والملابس الثقيلة، أداء قوي واعتمادية من هاير.', 15500, null, 1, 'https://alwaad-group-platform.vercel.app/api/img/waad-4487', 'https://t.me/waad372005/4487', true
where not exists (select 1 from public.products where source_url = 'https://t.me/waad372005/4487');
insert into public.products (name, brand, category, description, price, compare_at_price, stock, image_url, source_url, is_published)
select 'ثلاجة وايت بوينت كومبي نوفروست 468 لتر', 'وايت بوينت', 'large-appliances', 'كومبي نوفروست، سعة 468 لتر (16.5 قدم)، تصنيف طاقة A، أرفف قوية وعملية، تصميم أسود، مساحة تخزين كبيرة.', 45000, null, 1, 'https://alwaad-group-platform.vercel.app/api/img/waad-4471', 'https://t.me/waad372005/4471', true
where not exists (select 1 from public.products where source_url = 'https://t.me/waad372005/4471');
insert into public.products (name, brand, category, description, price, compare_at_price, stock, image_url, source_url, is_published)
select 'ثلاجة وايت بوينت Smart Inverter+ نوفروست 582 لتر', 'وايت بوينت', 'large-appliances', 'سعة 582 لتر (20.5 قدم)، نوفروست، تكنولوجيا Smart Inverter+، تصنيف طاقة A، استهلاك شهري 32 كيلووات ساعة، تصميم ستانلس.', 45000, null, 1, 'https://alwaad-group-platform.vercel.app/api/img/waad-4465', 'https://t.me/waad372005/4465', true
where not exists (select 1 from public.products where source_url = 'https://t.me/waad372005/4465');
insert into public.products (name, brand, category, description, price, compare_at_price, stock, image_url, source_url, is_published)
select 'ثلاجة أريستون نوفروست 470 لتر وارد أوروبي', 'أريستون', 'large-appliances', 'سعة 470 لتر (16.6 قدم)، No Frost، كفاءة طاقة A، أرفف زجاج قوية، فريزر واسع، لون ستانلس، وارد أوروبي بخبطات أو خرابيش بسيطة لا تؤثر على الأداء كما في المنشور.', 37500, null, 1, 'https://alwaad-group-platform.vercel.app/api/img/waad-4449', 'https://t.me/waad372005/4449', true
where not exists (select 1 from public.products where source_url = 'https://t.me/waad372005/4449');
insert into public.products (name, brand, category, description, price, compare_at_price, stock, image_url, source_url, is_published)
select 'ثلاجة LG سايد باي سايد 560 لتر', 'LG', 'large-appliances', 'سايد باي سايد سعة 560 لتر، نوفروست، موزع مياه وثلج خارجي، صانعة ثلج أوتوماتيك، شاشة ديجيتال، أرفف زجاج مقوى، تبريد متعدد الاتجاهات، وارد أوروبي بخبطات وخرابيش بسيطة.', 48500, null, 1, 'https://alwaad-group-platform.vercel.app/api/img/waad-4444', 'https://t.me/waad372005/4444', true
where not exists (select 1 from public.products where source_url = 'https://t.me/waad372005/4444');
insert into public.products (name, brand, category, description, price, compare_at_price, stock, image_url, source_url, is_published)
select 'ثلاجة هوت بوينت سايد باي سايد 650 لتر', 'هوت بوينت', 'large-appliances', 'سايد باي سايد سعة 650 لتر، نوفروست، موزع مياه وثلج خارجي، صانعة ثلج أوتوماتيك، شاشة ديجيتال، أرفف زجاج، وارد أوروبي بخبطات وخرابيش بسيطة.', 52000, null, 1, 'https://alwaad-group-platform.vercel.app/api/img/waad-4435', 'https://t.me/waad372005/4435', true
where not exists (select 1 from public.products where source_url = 'https://t.me/waad372005/4435');
insert into public.products (name, brand, category, description, price, compare_at_price, stock, image_url, source_url, is_published)
select 'ثلاجة سيمنس سايد باي سايد 690 لتر', 'سيمنس', 'large-appliances', 'سايد باي سايد سعة 690 لتر، نوفروست، شاشة ديجيتال، موزع مياه خارجي، تبريد وتجميد سريع، أرفف زجاج قوية، فلتر روائح، إضاءة LED، توزيع هواء متعدد، ستانلس ستيل، وارد أوروبي بخبطات أو خرابيش بسيطة.', 65000, null, 1, 'https://alwaad-group-platform.vercel.app/api/img/waad-4430', 'https://t.me/waad372005/4430', true
where not exists (select 1 from public.products where source_url = 'https://t.me/waad372005/4430');
insert into public.products (name, brand, category, description, price, compare_at_price, stock, image_url, source_url, is_published)
select 'ثلاجة سميج FQ55FX أربع أبواب 600 لتر', 'سميج', 'large-appliances', '4 أبواب French Door، سعة 600 لتر، فريزر سفلي واسع، تجميد 10 كجم/24 ساعة، غاز R600a، صناعة تركية، وارد أوروبي.', 65000, 110000, 1, 'https://alwaad-group-platform.vercel.app/api/img/waad-4427', 'https://t.me/waad372005/4427', true
where not exists (select 1 from public.products where source_url = 'https://t.me/waad372005/4427');
insert into public.products (name, brand, category, description, price, compare_at_price, stock, image_url, source_url, is_published)
select 'ثلاجة دايو كوري نوفروست 553 لتر إنفرتر فرز تاني', 'دايو', 'large-appliances', 'سعة 553 لتر، نوفروست، استيراد أوروبي، إنفرتر، أرفف زجاج بيركس ضد الكسر، فلتر هواء منقي للروائح، فرز تاني بسبب خرابيش وخبطات، ضمان معرض 12 شهرًا.', 39000, null, 1, 'https://alwaad-group-platform.vercel.app/api/img/waad-4417', 'https://t.me/waad372005/4417', true
where not exists (select 1 from public.products where source_url = 'https://t.me/waad372005/4417');
insert into public.products (name, brand, category, description, price, compare_at_price, stock, image_url, source_url, is_published)
select 'ديب فريزر إليكتروستار نوفروست ستانلس', 'إليكتروستار', 'large-appliances', 'نوفروست، تصميم ستانلس، تقسيمات عملية وأدراج Huge Box واسعة، شاشة ديجيتال للتحكم في درجة الحرارة، تبريد سريع وتوزيع مثالي للهواء، موفر في استهلاك الكهرباء.', 20500, null, 1, 'https://alwaad-group-platform.vercel.app/api/img/waad-4406', 'https://t.me/waad372005/4406', true
where not exists (select 1 from public.products where source_url = 'https://t.me/waad372005/4406');
insert into public.products (name, brand, category, description, price, compare_at_price, stock, image_url, source_url, is_published)
select 'بوتاجاز يونيون جاز 5 شعلة أسود', 'يونيون جاز', 'large-appliances', 'بوتاجاز 5 شعلة لون أسود، تصنيع وضمان الاتحاد الصناعي، ضمان 7 سنوات، إشعال ذاتي، فرن واسع، لمبة تشغيل.', 6000, null, 1, 'https://alwaad-group-platform.vercel.app/api/img/waad-4405', 'https://t.me/waad372005/4405', true
where not exists (select 1 from public.products where source_url = 'https://t.me/waad372005/4405');
insert into public.products (name, brand, category, description, price, compare_at_price, stock, image_url, source_url, is_published)
select 'ميكروويف كومتل ديجيتال 42 لتر', 'كومتل', 'small-appliances', 'سعة 42 لتر، لوحة تحكم ديجيتال، خاصية إذابة المجمدات السريعة Defrost، قفل أمان للأطفال.', 7500, null, 1, 'https://alwaad-group-platform.vercel.app/api/img/waad-4395', 'https://t.me/waad372005/4395', true
where not exists (select 1 from public.products where source_url = 'https://t.me/waad372005/4395');
insert into public.products (name, brand, category, description, price, compare_at_price, stock, image_url, source_url, is_published)
select 'غسالة سامسونج أوتوماتيك 8 كيلو AI Control', 'سامسونج', 'large-appliances', 'أوتوماتيك بالكامل سعة 8 كيلو، سرعة 1400 لفة، موتور ديجيتال إنفرتر، تقنية AI Control، تقنية Auto Dispense، تقنية Eco Bubble، لون إينوكس، صناعة بولندية.', 25500, null, 1, 'https://alwaad-group-platform.vercel.app/api/img/waad-4394', 'https://t.me/waad372005/4394', true
where not exists (select 1 from public.products where source_url = 'https://t.me/waad372005/4394');
insert into public.products (name, brand, category, description, price, compare_at_price, stock, image_url, source_url, is_published)
select 'بوتاجاز يونيون إير الإصدار الذهبي بقلاية هوائية', 'يونيون إير', 'large-appliances', 'تصميم ذهبي، قلاية هوائية مدمجة Air Fryer، فرن واسع وتوزيع حرارة مثالي، أمان كامل وشاشة ديجيتال، خامات إيطالية.', 15500, null, 1, 'https://alwaad-group-platform.vercel.app/api/img/waad-4389', 'https://t.me/waad372005/4389', true
where not exists (select 1 from public.products where source_url = 'https://t.me/waad372005/4389');
insert into public.products (name, brand, category, description, price, compare_at_price, stock, image_url, source_url, is_published)
select 'بوتاجاز فريش سمايل كارت ستانلس', 'فريش', 'large-appliances', 'أمان كامل ونظام إشعال ذاتي، حوامل زهر عريضة، مروحة فرن لتوزيع الحرارة، سطح ستانلس ستيل، تايمر ديجيتال.', 16500, null, 1, 'https://alwaad-group-platform.vercel.app/api/img/waad-4388', 'https://t.me/waad372005/4388', true
where not exists (select 1 from public.products where source_url = 'https://t.me/waad372005/4388');
insert into public.products (name, brand, category, description, price, compare_at_price, stock, image_url, source_url, is_published)
select 'خلاط ويل دان 1800 وات سعة 2 لتر', 'ويل دان', 'small-appliances', 'قدرة 1800 وات، سعة 2 لتر، موتور قوي يكسر الثلج، سرعات متعددة وخاصية Pulse، معه مطحنة إضافية.', 3500, null, 1, 'https://alwaad-group-platform.vercel.app/api/img/waad-4380', 'https://t.me/waad372005/4380', true
where not exists (select 1 from public.products where source_url = 'https://t.me/waad372005/4380');
insert into public.products (name, brand, category, description, price, compare_at_price, stock, image_url, source_url, is_published)
select 'ثلاجة بيكو كومبي 620 لتر', 'بيكو', 'large-appliances', 'كومبي سعة 620 لتر، تقنية NeoFrost للتبريد المزدوج، درج EverFresh، تحكم ديجيتال بشاشة خارجية، لون ستانلس مقاوم للبصمات، أرفف زجاجية قوية.', 45500, null, 1, 'https://alwaad-group-platform.vercel.app/api/img/waad-4372', 'https://t.me/waad372005/4372', true
where not exists (select 1 from public.products where source_url = 'https://t.me/waad372005/4372');
insert into public.products (name, brand, category, description, price, compare_at_price, stock, image_url, source_url, is_published)
select 'غسالة هاير تحميل علوي 20 كيلو', 'هاير', 'large-appliances', 'تحميل علوي سعة 20 كيلو، 12 برنامج غسيل، موتور Direct Motion، سرعة عصر 1200 لفة، فلتر 4D Magic، حلة ستانلس ستيل ضد الصدأ.', 25500, null, 1, 'https://alwaad-group-platform.vercel.app/api/img/waad-4368', 'https://t.me/waad372005/4368', true
where not exists (select 1 from public.products where source_url = 'https://t.me/waad372005/4368');
insert into public.products (name, brand, category, description, price, compare_at_price, stock, image_url, source_url, is_published)
select 'ثلاجة توشيبا نوفروست 378 لتر GR-EF40P', 'توشيبا', 'large-appliances', 'سعة 378 لتر (14 قدم)، نوفروست، كفاءة طاقة A، لون سيلفر، مقبض لسهولة الاستخدام.', 19500, null, 1, 'https://alwaad-group-platform.vercel.app/api/img/waad-4365', 'https://t.me/waad372005/4365', true
where not exists (select 1 from public.products where source_url = 'https://t.me/waad372005/4365');
insert into public.products (name, brand, category, description, price, compare_at_price, stock, image_url, source_url, is_published)
select 'غسالة أطباق بوش Serie 4 سعة 14 فرد', 'بوش', 'large-appliances', 'سعة 14 فرد، صناعة ألمانية، 6 برامج غسيل، محرك EcoSilence، تقنية تعقيم، خاصية VarioSpeed، تصميم ستانلس ستيل مقاوم للبصمات والصدأ.', 22500, null, 1, 'https://alwaad-group-platform.vercel.app/api/img/waad-4349', 'https://t.me/waad372005/4349', true
where not exists (select 1 from public.products where source_url = 'https://t.me/waad372005/4349');
insert into public.products (name, brand, category, description, price, compare_at_price, stock, image_url, source_url, is_published)
select 'غسالة أطباق أريستون 14 فرد', 'أريستون', 'large-appliances', 'سعة 14 فرد، 9 برامج غسيل، 3 رشاشات قوية ورشاش Corner للزوايا، كفاءة طاقة A.', 32500, null, 1, 'https://alwaad-group-platform.vercel.app/api/img/waad-4344', 'https://t.me/waad372005/4344', true
where not exists (select 1 from public.products where source_url = 'https://t.me/waad372005/4344');
insert into public.products (name, brand, category, description, price, compare_at_price, stock, image_url, source_url, is_published)
select 'غسالة ومجفف تورنيدو 7 كيلو غسيل و5 كيلو تجفيف', 'تورنيدو', 'large-appliances', 'غسيل 7 كيلو وتجفيف 5 كيلو في جهاز واحد، أوتوماتيك تحميل أمامي، 15 برنامجًا، سرعة عصر 1200 لفة، شاشة ديجيتال، كفاءة طاقة A+++، حماية من زيادة المياه والرغوة، خامة ستانلس ضد الصدأ.', 23500, null, 1, 'https://alwaad-group-platform.vercel.app/api/img/waad-4337', 'https://t.me/waad372005/4337', true
where not exists (select 1 from public.products where source_url = 'https://t.me/waad372005/4337');
insert into public.products (name, brand, category, description, price, compare_at_price, stock, image_url, source_url, is_published)
select 'غسالة سمارت كي 7 كيلو', 'سمارت كي', 'large-appliances', 'سعة 7 كيلو، تشغيل سهل وبسيط، تصميم عملي موفر للمساحة، جسم متين مقاوم للصدمات، تشغيل هادئ، فلتر لتنقية الوبر والشوائب، موفرة في استهلاك المياه والكهرباء.', 17500, null, 1, 'https://alwaad-group-platform.vercel.app/api/img/waad-4328', 'https://t.me/waad372005/4328', true
where not exists (select 1 from public.products where source_url = 'https://t.me/waad372005/4328');
insert into public.products (name, brand, category, description, price, compare_at_price, stock, image_url, source_url, is_published)
select 'بوتاجاز يونيون إير ماكس 13 أربع شعلة ستانلس', 'يونيون إير', 'large-appliances', 'بوتاجاز ماكس 13 أربع شعلة، تصميم ستانلس، شبكة حديد زهر، إشعال ذاتي، فرن واسع، باب فرن زجاج حراري، تحكم في درجات الحرارة.', 14500, null, 1, 'https://alwaad-group-platform.vercel.app/api/img/waad-4318', 'https://t.me/waad372005/4318', true
where not exists (select 1 from public.products where source_url = 'https://t.me/waad372005/4318');
insert into public.products (name, brand, category, description, price, compare_at_price, stock, image_url, source_url, is_published)
select 'ثلاجة وايت لاين 445 لتر سيلفر', 'وايت لاين', 'large-appliances', 'سعة 445 لتر، نظام تبريد متطور، أرفف قوية شديدة التحمل، إضاءة LED داخلية، تصميم سيلفر، استهلاك اقتصادي للكهرباء.', 27500, null, 1, 'https://alwaad-group-platform.vercel.app/api/img/waad-4315', 'https://t.me/waad372005/4315', true
where not exists (select 1 from public.products where source_url = 'https://t.me/waad372005/4315');
insert into public.products (name, brand, category, description, price, compare_at_price, stock, image_url, source_url, is_published)
select 'ثلاجة LG نوفروست إنفرتر 509 لتر فرز تاني', 'LG', 'large-appliances', 'سعة 509 لتر، تبريد سريع ومتساوٍ، No Frost، موتور إنفرتر موفر للكهرباء وهادئ، تصميم ستانلس، أرفف قوية ومساحات واسعة، درج خضار، فرز تاني، ضمان 12 شهرًا.', 48000, null, 1, 'https://alwaad-group-platform.vercel.app/api/img/waad-4311', 'https://t.me/waad372005/4311', true
where not exists (select 1 from public.products where source_url = 'https://t.me/waad372005/4311');

select count(*) as published, count(*) filter (where image_url like 'https://alwaad-group-platform.vercel.app/api/img/waad-%') as permanent_images from public.products where is_published = true;
