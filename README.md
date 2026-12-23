# Samar's Cakery — static site

موقع ثابت (HTML/CSS/JS) بدون build step وبدون dependencies. RTL، dark mode، وكل الـ CTAs بتروح على واتساب.

## الملفات
```
index.html          الصفحة الرئيسية
products.html       كل المنتجات + الفلاتر
product.html        صفحة المنتج (بتقرا ?id= من الرابط)
assets/css/style.css
assets/js/data.js   ← المنتجات والأسعار ورقم الواتساب (عدّل هنا)
assets/js/app.js    ← المنطق (theme, filters, gallery, sizes)
assets/img/*.webp
```

## تعديل المحتوى
كل المنتجات في `assets/js/data.js`:
- `phone` رقم الواتساب بالصيغة الدولية بدون `+` (حاليًا `201060059480`)
- كل منتج: `id`, `name`, `price`, `unit`, `tags`, `img`, `desc`
- `tags` المتاحة: `cookies` / `cakes` / `gifts` / `seasonal`
- `img: null` يعرض مربع رمادي مكان الصورة (منتجات الكيك حاليًا) — حط اسم ملف الصورة بدون `.webp` لما تجهز
- `sizes` اختيارية: لو موجودة بيظهر selector الأحجام في صفحة المنتج

## النشر على GitHub Pages
```bash
git init && git add . && git commit -m "Samar's Cakery site"
git branch -M main
git remote add origin git@github.com:USER/REPO.git
git push -u origin main
```
بعدين Settings → Pages → Source: `main` / `root`.
ملف `.nojekyll` موجود عشان Jekyll ما يتدخلش في الملفات.

## ملاحظات
- المنتجات بتترسم بالـ JS، يعني لو حد فتح الموقع من غير JavaScript مش هيشوف المنتجات. لو ده مهم لاحقًا، الحل إننا نكتب الكروت HTML ثابت.
- الصور متحوّلة webp بعرض 900px. لو عايز صور أوضح للديسكتوب، صدّرها 1400px.
- الخطوط من Google Fonts (Tajawal + Cormorant Garamond).
