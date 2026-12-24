# Implementation Notes and Production Readiness

## Included in this starter
- Project charter and technical blueprint.
- Initial modular Laravel folder structure.
- Product/category/variant/image models.
- Order/payment/custom-order/quotation/production/inventory models.
- Initial migrations for core commerce and custom-production domains.
- Storefront home, shop listing, product detail, custom-order and wholesale request pages.
- Basic admin dashboard.
- Thai/English message dictionaries.
- One feature test example.

## Not yet implemented
- Full admin CRUD and permission management UI.
- Complete cart and checkout.
- Transactional stock reservation and cancellation compensation.
- Payment proof upload/review UI and private file authorization.
- PromptPay QR provider integration.
- Full quotation builder and acceptance flow.
- Wholesale tier pricing.
- Shipping carrier integration.
- Production scheduling, material consumption and QC UI.
- Full CMS/blog/portfolio CRUD.
- Full bilingual product/content data model.
- Comprehensive automated tests, CI and production deployment.

## Critical technical fixes before production
1. Register middleware alias `role` in `bootstrap/app.php`.
2. Add `role` to the User model only after reviewing existing auth scaffolding.
3. Add policies and authorization for every admin action.
4. Add request classes and service/action classes for order/payment/stock operations.
5. Move customer artwork and payment proofs to a private filesystem disk.
6. Add malware scanning and safe download authorization for uploads.
7. Add database constraints and unique/idempotency keys for payment callbacks.
8. Add order transaction tests and concurrency tests.
9. Add rate limiting, staff MFA, audit logs and backup/restore tests.
10. Replace placeholder imagery and contact details with approved business assets.
11. Review tax, invoices, shipping, privacy and Thai PDPA requirements with appropriate professionals.
