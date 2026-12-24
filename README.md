# Ake.JJ.Hats — Laravel 12 Project Starter

This package is a **development scaffold**, not a complete production deployment. It is designed to be integrated into a fresh Laravel 12 application.

> **เว็บไซต์เดโมพร้อมใช้งาน:** ดูที่โฟลเดอร์ [`site/`](site/README.md) — static website (HTML/CSS/JS) ครบทั้งหน้าร้าน ระบบตะกร้า/ชำระเงิน/สั่งทำ/ขายส่ง/ติดตามคำสั่งซื้อ และหลังบ้านเดโม เปิดดูได้ทันทีโดยไม่ต้องติดตั้ง PHP (เปิด `site/index.html` หรือรัน `site/start-server.bat`)

## 🌐 เว็บออนไลน์ (GitHub Pages)

**https://nynokza.github.io/ake-jj-hats/**

- โฮสต์จาก branch `gh-pages` (เนื้อหาคือโฟลเดอร์ `site/` ที่ root) ผ่าน GitHub Pages (HTTPS)
- หลังแก้ไฟล์ใน `site/` ให้ commit ลง `main` ก่อน แล้วอัปเดตเว็บออนไลน์ด้วย:
  1. ดับเบิลคลิก `deploy-pages.bat` (สคริปต์จะ `git subtree split --prefix site` แล้ว push ขึ้น `gh-pages` ให้)
  2. รอประมาณ 30–60 วินาที แล้วรีเฟรชเว็บ (ตรวจสถานะ build ได้ที่ `gh api repos/nynokza/ake-jj-hats/pages/builds/latest --jq .status`)

> หมายเหตุ: โฟลเดอร์ `src/` (Laravel scaffold) และ `docs/` ไม่อยู่บนเว็บออนไลน์ — มีแค่ `site/` เท่านั้นที่ถูกเผยแพร่

## Confirmed project scope
- Full Platform: E-Commerce + Custom Order + Wholesale
- Thai + English
- Modern Streetwear visual direction
- Bank Transfer + PromptPay (manual payment verification in the first release)
- Laravel 12, Blade, Livewire 3, Alpine.js, Tailwind CSS, MySQL 8
- Modular Monolith architecture

## Requirements
- PHP 8.2+
- Composer
- Node.js 20+
- MySQL 8
- Laravel 12

## 1. Create the Laravel application

```bash
composer create-project laravel/laravel ake-jj-hats "^12.0"
cd ake-jj-hats
composer require livewire/livewire:^3.6
npm install
```

Copy the contents of this package's `src/` directory into the Laravel project root, preserving directory structure. Review the included files before overwriting any existing files.

## 2. Configure environment

Create a MySQL database, then configure `.env`:

```dotenv
APP_NAME="Ake.JJ.Hats"
APP_ENV=local
APP_KEY=
APP_DEBUG=true
APP_URL=http://localhost:8000
APP_LOCALE=th
APP_FALLBACK_LOCALE=en

DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=ake_jj_hats
DB_USERNAME=root
DB_PASSWORD=

FILESYSTEM_DISK=public
```

Then run:

```bash
php artisan key:generate
php artisan storage:link
php artisan migrate
php artisan db:seed
npm run build
composer run dev
```

## 3. Important integration notes
- Merge `src/routes/web.php` into your Laravel `routes/web.php`, or include it from the existing route file.
- Register the middleware alias `role` in Laravel 12's `bootstrap/app.php` using `Illuminate\\Auth\\Middleware\\Authenticate` only for authentication and the supplied `EnsureUserHasRole` middleware for role checks.
- The included migrations are a foundation. Add additional constraints, indexes, factories and tests before production.
- Payment proof uploads must be validated and stored on a private disk in production. This starter uses a public-disk example only for local development.
- Never trust a browser-submitted price. Recalculate totals server-side from active product/variant records.
- Do not mark bank transfer or PromptPay orders as paid until an authorized staff member verifies the payment.
- PromptPay QR generation/provider integration is intentionally left behind a payment adapter boundary; configure a licensed Thai payment provider before accepting automated payments.
- Do not store card data.
- Use a queue for emails, image processing and production notifications in production.

## 4. Suggested next implementation milestones
1. Finish catalog CRUD, product variants and stock rules.
2. Finish cart/checkout with transactional stock reservation.
3. Add secure payment proof workflow and admin verification.
4. Add custom design upload and quotation approvals.
5. Add production jobs, stage history and QC.
6. Add wholesale customer pricing and tier rules.
7. Add automated tests, observability, backups and deployment pipeline.

## Project structure
See `docs/MASTER_BLUEPRINT.md` and `docs/DATABASE_DICTIONARY.md`.
