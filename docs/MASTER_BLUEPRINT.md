# Ake.JJ.Hats — Master Blueprint

**Version:** 1.0  
**Status:** Approved project baseline  
**Date:** 24 December 2026

## 1. Executive Summary

Ake.JJ.Hats is a bilingual commerce and made-to-order platform for hats, embroidery and bulk production. The platform supports retail customers, custom-order customers, wholesale buyers and internal staff.

The first release should establish a reliable commerce core and a traceable custom-production workflow. Advanced visual hat rendering, automated embroidery digitization and ERP-level manufacturing planning are later capabilities, not assumptions for Phase 1.

## 2. Business Model

### Revenue streams
1. Retail sales of ready-made hats.
2. Custom embroidery add-ons for ready-made hats.
3. Made-to-order hats using customer artwork or text.
4. Wholesale/bulk orders with quotation and tier pricing.
5. Optional design/setup fees and rush-production fees.

### Customer segments
- B2C: individual shoppers.
- Custom: individuals, creators and small brands.
- B2B: companies, clubs, event organizers and resellers.

## 3. User Roles

| Role | Responsibilities |
|---|---|
| Guest | Browse products, submit contact/quote request |
| Customer | Orders, payment proofs, custom requests, addresses |
| Wholesale Customer | Bulk requests, quotations, negotiated pricing |
| Sales | Customers, quotations, order follow-up |
| Production | Work orders, production stages, QC |
| Inventory | Stock receipts, adjustments, material usage |
| Accountant | Payment verification, refunds and reports |
| Admin | Catalog, CMS, users, settings and operational oversight |
| Super Admin | Roles, permissions, system-wide configuration |

Enforce authorization on the server for every protected action. Hiding a button is not access control.

## 4. Information Architecture / Sitemap

### Public storefront
- `/` Home
- `/shop` Product listing
- `/category/{slug}` Category
- `/product/{slug}` Product detail
- `/custom-order` Custom order request
- `/wholesale` Wholesale information and request
- `/portfolio` Work gallery
- `/about` About
- `/contact` Contact
- `/blog` Articles
- `/faq` FAQ
- `/cart` Cart
- `/checkout` Checkout
- `/track-order` Order tracking entry point

### Customer account
- `/account`
- `/account/profile`
- `/account/addresses`
- `/account/orders`
- `/account/orders/{order}`
- `/account/custom-orders`
- `/account/quotations`
- `/account/payments`

### Administration
- `/admin`
- `/admin/products`
- `/admin/categories`
- `/admin/orders`
- `/admin/custom-orders`
- `/admin/quotations`
- `/admin/payments`
- `/admin/production`
- `/admin/inventory`
- `/admin/customers`
- `/admin/portfolio`
- `/admin/content`
- `/admin/reports`
- `/admin/settings`
- `/admin/users`

## 5. UX / Design System

### Brand direction
Modern Streetwear: product-led, editorial photography, clean typography, restrained color palette and strong contrast.

### Proposed tokens
- Ink: `#171717`
- Chalk: `#F5F1E8`
- White: `#FFFFFF`
- Accent: `#C49A62`
- Muted: `#77736D`
- Border: `#E7E2D9`

### Typography
- Thai: Prompt
- English: Inter

### UX principles
- Mobile-first responsive layouts.
- Product photography is the primary visual asset.
- Prominent category navigation and search.
- Clear separation between ready-to-ship and made-to-order products.
- Quote request forms should ask only necessary production details.
- Show delivery estimates as estimates, not guarantees.
- Accessible labels, keyboard navigation and visible focus states.

## 6. Core Workflows

### Retail checkout
1. Customer selects product and variant.
2. Server validates availability and recalculates price.
3. Customer submits shipping address.
4. Order is created in a database transaction.
5. Stock is reserved or decremented according to the chosen stock policy.
6. Customer selects bank transfer or PromptPay.
7. Customer uploads proof or follows provider instructions.
8. Staff verifies payment.
9. Order moves to fulfillment and shipment.
10. Customer receives status notifications.

### Custom order
1. Customer selects hat type, color, quantity and requested embroidery.
2. Customer uploads artwork/reference files.
3. Sales reviews feasibility and requests missing details.
4. Sales issues quotation with line items, setup fee, lead time and expiry.
5. Customer approves quotation.
6. Deposit is recorded and verified.
7. Production job is created.
8. Staff records production stages and QC.
9. Balance is collected and goods are shipped.

### Wholesale
1. Buyer submits company/contact details, quantity and product requirements.
2. Sales reviews tier pricing, lead time and shipping.
3. Quotation is issued.
4. Buyer accepts; order is generated from quotation.
5. Deposit/payment verification and production follow the agreed terms.

## 7. Order and Production State Machines

### Retail order
`pending_payment → payment_review → paid → processing → shipped → completed`

Exceptional states: `cancelled`, `payment_rejected`, `refunded`, `on_hold`.

### Custom order
`submitted → reviewing → quoted → awaiting_approval → approved → deposit_pending → production → quality_check → ready_to_ship → shipped → completed`

Exceptional states: `rejected`, `cancelled`, `on_hold`.

### Production stages
`artwork_review → materials_preparation → embroidery → finishing → quality_check → packing`

Every transition must be timestamped with actor, notes and optional attachments.

## 8. Functional Requirements

### Catalog
- Product categories, products, images, variants, SKU and status.
- Variant-specific price and stock.
- Product tags, featured flag and bilingual descriptions.
- Search, sorting and category filters.

### Cart and checkout
- Persistent customer cart; guest cart can be added later.
- Server-side price calculation.
- Shipping address snapshot on order.
- Order number generated server-side.
- Database transaction for order creation.
- Idempotency protection for payment callbacks when gateway integration is added.

### Payments
- Bank transfer instructions configurable by admin.
- PromptPay instructions and QR/provider adapter.
- Payment proof upload and review queue.
- Staff verification/rejection with reason.
- Payment ledger and audit trail.
- Do not treat uploaded proof as confirmed payment.

### Custom design
- Hat type, base color, quantity, placement, thread color, text and notes.
- Artwork uploads with MIME/type/size validation.
- Private storage for customer artwork.
- Preview is a reference/mockup in the first release; no promise of photorealistic embroidery simulation.

### Wholesale and quotation
- Customer/company profile.
- Minimum quantity and tier pricing rules.
- Quotation line items, setup fee, discount, tax configuration, shipping and validity date.
- Accept/reject quotation.
- Accepted quotation can create an order.

### Production and inventory
- Production job linked to order/custom order.
- Stage history and assigned staff.
- Raw materials and stock movement ledger.
- QC checklist, pass/fail and rework notes.
- Inventory adjustments require reason and actor.

### CMS and marketing
- Homepage banners, pages, portfolio, blog, FAQ and contact messages.
- SEO title, description, canonical URL and social image.
- Sitemap and robots rules.

### Reporting
- Sales by period/channel/product.
- Outstanding payments.
- Custom order pipeline.
- Production lead time and on-time delivery.
- Stock valuation and low-stock report.

## 9. Database Domains

1. Identity: users, roles, permissions, customer profiles, addresses.
2. Catalog: categories, products, images, variants.
3. Commerce: carts, cart items, orders, order items, shipments.
4. Payments: payments, payment proofs, payment verification history.
5. Custom: custom orders, design files, quotations, quotation items.
6. Production: production jobs, stage history, QC inspections.
7. Inventory: materials, stock movements.
8. CMS: pages, banners, portfolio projects, blog posts, FAQs.
9. Governance: activity logs, settings, notifications.

## 10. Technical Architecture

### Application style
Modular Monolith with clear domain boundaries. Avoid premature microservices.

### Stack
- Laravel 12
- PHP 8.2+
- Blade
- Livewire 3
- Alpine.js
- Tailwind CSS
- MySQL 8
- Redis for cache/queue in production
- Laravel filesystem for media
- Laravel queues for notifications and image processing

### Layering
- Routes: URL mapping and middleware.
- Controllers: HTTP orchestration.
- Form Requests: validation and authorization.
- Actions/Services: business use cases.
- Models: persistence and relationships.
- Policies: resource authorization.
- Events/Listeners: decoupled notifications and side effects.
- Jobs: asynchronous work.

### Localization
Use Laravel translation files and localized content fields. Store money in integer minor units (satang) or DECIMAL with explicit currency; never use floating point for financial arithmetic. Store timestamps in UTC and render in Asia/Bangkok.

### API
Version APIs under `/api/v1`. Use Laravel Sanctum if a first-party SPA/mobile client is introduced. Do not expose admin endpoints without authorization and rate limits.

## 11. Security and Compliance
- HTTPS everywhere in production.
- Strong password hashing and optional MFA for staff.
- Role/permission checks server-side.
- CSRF protection for web forms.
- Rate-limit login, quote forms and order tracking.
- Validate uploaded file extension, MIME, size and image dimensions.
- Store sensitive design/payment files privately.
- Escape user content and sanitize rich text.
- Audit payment, inventory and quotation changes.
- Backups with restore tests.
- Privacy notice, retention policy and consent where applicable.
- Follow applicable Thai PDPA obligations; obtain legal review for final policy language.

## 12. SEO and Performance
- SSR via Blade.
- Unique title/description per page.
- Canonical URL and hreflang for Thai/English.
- Product and Organization structured data.
- XML sitemap and robots.txt.
- Responsive WebP/AVIF images.
- Lazy loading below the fold.
- Cache categories and public CMS content.
- Queue emails and image processing.
- Database indexes for slug, SKU, status, order number and foreign keys.

## 13. Development Roadmap

| Phase | Deliverables |
|---|---|
| 0 | Repository, environments, coding standards, CI |
| 1 | Core schema, auth, roles, localization, design system |
| 2 | Catalog, product variants, search and product pages |
| 3 | Cart, checkout, order and payment proof |
| 4 | Custom order, uploads and quotation |
| 5 | Wholesale pricing and B2B workflow |
| 6 | Production jobs, stages, QC and inventory |
| 7 | Admin reports, CMS, SEO |
| 8 | Security review, tests, UAT, deployment |

## 14. Acceptance Criteria
- Customer can browse products in both languages.
- Server recalculates every order total.
- Order creation and stock operations are transaction-safe.
- Payment proof remains pending until staff verification.
- Custom order can be quoted and approved.
- Production history is traceable.
- Admin permissions are enforced server-side.
- Critical workflows have automated tests.
- Backup and restore procedures are documented.
- No production launch before security and UAT sign-off.

## 15. Decisions Still Required
- Business address and official contact channels.
- Shipping providers and shipping rate rules.
- Tax/VAT configuration and invoice requirements.
- Bank account details and PromptPay merchant setup.
- Minimum order quantities and wholesale tiers.
- Deposit percentage and quotation validity.
- Product SKU/variant conventions.
- Production lead-time rules.
- Final brand logo, photography and approved copy.
