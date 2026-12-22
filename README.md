# دليل الجهات المانحة: خريطة معرفية تفاعلية

React 19 وTypeScript وVite، دون مكتبة رسم خارجية: الخريطة عناصر HTML وSVG حقيقية، ومواضعها محسوبة في `src/geometry.ts`.

## التشغيل

```
npm install
npm run dev        # للتطوير
npm run build      # الناتج في docs/ ويعمل على أي استضافة ملفات ثابتة
npm run preview && npm run test:e2e
npm test           # اختبارات البحث وتخطيط الخريطة
```

`docs/` يجلب ملفات JSON، فيحتاج إلى خادم ويب، ولا يعمل بفتح index.html مباشرة من القرص.

## البنية

| المسار | الوظيفة |
|---|---|
| `data/source/guide.pdf` | الدليل الأصلي. غير مرفق مع الكود، ضعه هنا قبل إعادة الاستخراج |
| `pipeline/extract.py` | استخراج النص بترتيبه المنطقي من PDF إلى `data/raw.json` |
| `data/taxonomy.json` | المجالات الموحدة وقواعد ربط عبارات المصدر بها، صريحة أو اجتهادية |
| `data/overlays.json` | تنظيم يدوي للمسؤولين والتحويلات، يُطابَق حرفياً مع النص الأصلي |
| `data/verification.json` | سجل التحقق الخارجي |
| `pipeline/normalize.py` | بناء `public/data/*.json` |
| `pipeline/verify.py` | الفحوص وكتابة `AUDIT.md` |
| `src/` | الواجهة، ولا تحوي أي بيانات |
| `tests/` | اختبارات الوحدات والمتصفح |

## تحديث البيانات

عدّل ملفات `data/` ثم شغّل `npm run data` (يحتاج إلى Python مع `pymupdf` و`python-bidi`، وإلى `pdftotext`). لا حاجة إلى تعديل الواجهة.

لتوثيق تحقق خارجي أضف إلى `records` في `data/verification.json`:

```json
"084": { "scope": "website", "date": "2027-01-10", "evidence": "https://…", "by": "الاسم" }
```

`scope` يقبل `website` أو `contact`. يرفض البناء أي سجل ناقص، فلا تظهر حالة «تم التحقق» دون دليل.

## الروابط

`#area-health` لمجال، و`#donor-016` لجهة، و`#donor-016-in-health` لجهة ضمن مجال، و`#category-2` لفئة، و`#favorites` و`#quality`.
عند النشر خلف إطار لا يظهر عنوانه للمستخدم، ضع العنوان العام في `shareBase` داخل `public/config.json`.
