# توثيق المعمارية البرمجية — حزمة نَظْم (`Nazm Kit`)

مرجع حي لهيكل الملفات ومسؤوليات المجلدات وعقد التكامل مع Salla Twilight Bundles (معرّف الحزمة في بوابة الشركاء: `532902514`).

---

## 1. شجرة الملفات والمسؤوليات (File Tree & Responsibilities)

```text
tw-saber-categories/
├── twilight-bundle.json                  # بيانات الحزمة (نَظْم / Nazm Kit)، مفاتيح UUID، وحقول التاجر
├── showcase.html                         # صفحة المعاينة التفاعلية المحلية بالبيانات التجريبية
├── showcase-assets/                      # أغلفة موكب 3:4 للمعاينة المحلية فقط (غير مضمنة في dist/)
│   ├── poster-nafes.jpg
│   ├── poster-science.jpg
│   └── poster-math.jpg
├── vite.config.ts                        # تهيئة إضافات سلة + وسيط إصلاح @fs ومسار رسوميات المعاينة /__demo-art/
├── vitest.config.ts                      # تهيئة اختبارات الوحدة المعزولة عن إضافات Vite
├── package.json                          # التبعيات وسكربتات dev / build / typecheck / test
├── tsconfig.json                         # إعدادات TypeScript 5.8.3 الصارمة
├── project_architecture.md               # الفهرس المعماري الحي للحزمة
├── PLAN.md                               # خارطة التنفيذ المرحلية
├── HANDOFF.md                            # سجل التسليم الأولي
├── README.md                             # دليل التشغيل والمعاينة المحلية
├── dist/                                 # مخرجات البناء (مُتجاهلة في Git)
│   ├── shop-by-category.js               # عنصر تسوّق حسب التصنيف
│   ├── offer-banner.js                   # عنصر بانر العروض
│   ├── product-slider.js                 # عنصر سلايدر المنتجات
│   ├── seasonal-carousel.js              # عنصر العرض الموسمي الطائر
│   ├── testimonials-slider.js            # عنصر آراء العملاء
│   ├── bundle-showcase.js                # عنصر مجلد ورف البكجات التفاعلي
│   └── *.js                              # Chunks مشتركة مولدة تلقائيًا بواسطة Vite
├── tests/                                # اختبارات الوحدة الآلية (Vitest)
│   ├── merchant-fields.test.ts           # اختبارات التحقق من النصوص، الروابط، الألوان، القوائم
│   ├── theme-vars.test.ts                # اختبارات بناء متغيرات التخصيص البصري
│   ├── product-normalize.test.ts         # اختبارات تطبيع منتجات سلة واليدوية ونسبة الخصم
│   ├── shop-by-category.test.ts          # اختبارات تهيئة شبكة التصنيفات
│   ├── offer-banner.test.ts              # اختبارات تهيئة بانر العروض
│   ├── product-slider.test.ts            # اختبارات تهيئة سلايدر المنتجات
│   ├── seasonal-carousel.test.ts         # اختبارات حساب الإزاحات الدائرية وإعدادات الموسم
│   ├── testimonials-slider.test.ts       # اختبارات تهيئة وتطبيع آراء العملاء
│   └── bundle-showcase.test.ts           # اختبارات منطق وتهيئة مجلد ورف البكجات
└── src/
    ├── lib/                              # طبقة الأدوات المشتركة (Clean Architecture)
    │   ├── merchant-fields.ts            # التطبيع والتحقق (text, webUrl, safeColor, enumOption, boolFlag, clampedInt, extractIds)
    │   ├── theme-vars.ts                 # قراءة وتوليد متغيرات التخصيص (--_user-*)
    │   ├── icons.ts                      # أيقونات SVG نقية (منع الإيموجيز نهائيًا)
    │   ├── product-normalize.ts          # تطبيع بيانات المنتجات اليدوية ومنتجات Salla API
    │   ├── salla-products.ts             # التكامل مع salla.product.fetch وsalla.cart.addItem
    │   ├── product-card-styles.ts        # تنسيقات بطاقة المنتج المشتركة داخل Shadow DOM
    │   └── product-card-template.ts      # قالب بطاقة المنتج المشترك (وسم رقمي، خصم، تقييم، سلة)
    └── components/
        ├── shop-by-category/             # عنصر شبكة التصنيفات (4 أنماط + أعمدة + ألوان)
        │   ├── index.ts
        │   ├── config.ts
        │   └── styles.ts
        ├── offer-banner/                 # عنصر بانر العروض (4 أنماط + موضع الصورة + شارة + ألوان)
        │   ├── index.ts
        │   ├── config.ts
        │   └── styles.ts
        ├── product-slider/               # عنصر سلايدر المنتجات الأفقي (تلقائي/يدوي/هجين)
        │   ├── index.ts
        │   ├── config.ts
        │   └── styles.ts
        └── seasonal-carousel/            # عنصر العرض الموسمي الطائر المستقل
            ├── index.ts                  # المنصة الوسطى البارزة + خلفية القسم الاختيارية + التمرير التلقائي
            ├── config.ts                 # إعدادات المصدر التلقائي/اليدوي وصورة الخلفية والتعتيم وسرعة التبديل
            ├── carousel-math.ts          # دوال الفهرسة الدائرية والإزاحة النسبية
            └── styles.ts                 # تنسيقات الكروت المدمجة والطبقات المتدرجة وطبقة الخلفية وRTL/LTR
        └── testimonials-slider/          # عنصر آراء العملاء المستقل
            ├── index.ts                  # سلايدر الآراء + مؤشر التمرير الحي + تبديل الأنماط
            ├── config.ts                 # تطبيع الآراء والأحرف الأولى والتقييم والأنماط
            ├── salla-reviews.ts          # الجلب التلقائي الدفاعي من سلة إن وُجد
            └── styles.ts                 # 4 أنماط (floating-avatar, editorial, spotlight, minimal) + خلفية اختيارية
        └── bundle-showcase/              # عنصر مجلد ورف البكجات التفاعلي (السادس)
            ├── cover-depth.ts            # طبقات الغلاف والمنظور وحركة التنقل بين البكجات والملفات
            ├── bundle-deck.ts            # تجميع ملفات كل بكج برمزه وتحديد الملف والبكج التاليين
            ├── pack-picker.ts            # اختيار البكج يدويًا دون خلطه بالتنقل بين الملفات
            ├── folder-styles.ts          # معرض المجلد وشريط الصور المصغرة المتجاوب
            ├── shelf-styles.ts           # معاينة الغلاف الكامل وتوزيع الأغلفة الجانبية المائلة
            ├── shelf-motion.ts           # قياس مواقع الأغلفة وسحب الملف المختار للمعاينة
            ├── index.ts                  # عرض رف الملفات التفاعلي + معرض المجلد المصغّر + التمرير التلقائي
            ├── config.ts                 # إعدادات العرض لبكج واحد أو عدة بكجات أو منتجات مستقلة
            ├── math.ts                   # توزيع الملفات حول العنصر النشط وحساب نسبة الخصم
            └── styles.ts                 # تنسيقات رف الكتب التفاعلي + مجلد الملفات + استجابة الجوال
```

---

## 2. عقد Salla Twilight Bundles والالتزامات الثابتة

- **الحزمة والأدوات**: `Lit 3.3.1`، `TypeScript 5.8.3`، `Vite 6.4.3`، `Vitest 5.1.2`، `pnpm`، وحزمة `@salla.sa/twilight-bundles` (`0.1.64`).
- **مفاتيح العناصر الثابتة في `twilight-bundle.json`**:
  - `shop-by-category`: `60863aa5-65a5-4a6d-afb9-6f4e78fcef29`
  - `offer-banner`: `e9ae5064-8d65-4744-ab16-c778928cb4c8`
  - `product-slider`: `4d3b8e1f-9a42-4c7d-b831-7e5a2c6d9104`
  - `seasonal-carousel`: `8f2c1a9d-3e64-4b5a-9c12-6d4e8f7a0319`
  - `testimonials-slider`: `c3a91e4b-7d25-4f8a-9b63-2e8f4c1a7502`
  - `bundle-showcase`: `a7e4d2c9-5b18-4f3a-8e61-9c2d7b4f1805`

---

## 3. معمارية التوكنز والوراثة البصرية (Design Tokens & Inheritance)

- ترث جميع العناصر متغيرات قالب التاجر افتراضيًا (`--text-primary`، `--text-secondary`، `--color-primary`، `--color-primary-reverse`، `--bg-primary`، `--bg-secondary`، `--border-color`).
- عند ضبط التاجر للألوان الاختيارية (`sectionBg`، `surfaceBg`/`cardBg`، `textColor`، `accentColor`)، تُحقن عبر `--_user-*` على العنصر الجذري بعد التحقق منها عبر `safeColor`.
- تلتزم التنسيقات بمضاعفات `4px`، أنصاف أقطار متحدة المركز (`R_inner = R_outer - P`)، ظلال مركبة، واستجابة `@container` مع احترام `prefers-reduced-motion`.
