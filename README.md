# Giedo Digital Mall

وصف:
Giedo Digital Mall هو مشروع يجمع متاجر إلكترونية وشركات تقسيط في مصر ويحتوي على متجر إلكتروني خاص لبيع منتجات مع نظام خصومات، ولوحات تحكم للبائع والإدارة.

هيكل المشروع (Monorepo):
- apps/web       -> واجهة العميل (Next.js, React, PWA)
- apps/api       -> باك إند (NestJS, REST / GraphQL)
- packages/*     -> مكتبات مشتركة (types, utils)

كيفية التشغيل محلياً (بافتراض استخدام npm workspaces):
1. تثبيت الحزم:
   npm install
2. تشغيل الـ API:
   cd apps/api && npm run start:dev
3. تشغيل الـ Web:
   cd apps/web && npm run dev

مراحل مقترحة للإطلاق (MVP):
- دليل شركات التقسيط (صفحات مفصلة)
- متجر واحد (متجر المالك) بكاتالوج، سلة، checkout بدفع محلي
- لوحة إدارة بسيطة لإدارة المنتجات والطلبات
- تكامل مع بوابة دفع محلية (مرحلي)

ملفات أساسية مرفقة في هذا الفرع: README, .gitignore, root package.json (workspaces), scaffold لـapps/web و apps/api.