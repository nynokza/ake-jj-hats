# Database Dictionary — Initial Release

This dictionary describes the baseline tables included in the starter migrations. It is not the final exhaustive ERP schema.

| Table | Purpose | Important fields |
|---|---|---|
| users | Customer and staff identities | name, email, password, role |
| product_categories | Product taxonomy | name, slug, parent_id, is_active |
| products | Product master | category_id, name, slug, sku, price, status |
| product_variants | Color/size/SKU variants | product_id, sku, attributes, price, stock |
| product_images | Product media | product_id, path, alt, sort_order |
| orders | Retail orders | order_number, user_id, status, currency, total |
| order_items | Immutable order lines | order_id, product_id, variant_id, qty, unit_price |
| payments | Payment attempts/records | order_id, method, amount, status, reference |
| payment_proofs | Uploaded evidence | payment_id, file_path, submitted_at |
| custom_orders | Made-to-order requests | request_number, user_id, hat_type, quantity, status |
| custom_order_files | Customer artwork | custom_order_id, file_path, mime_type |
| quotations | Commercial offers | custom_order_id, quote_number, total, expires_at, status |
| quotation_items | Quotation lines | quotation_id, description, quantity, unit_price |
| production_jobs | Production tracking | order_id/custom_order_id, job_number, status |
| production_stage_logs | Stage history | production_job_id, stage, actor_id, notes |
| materials | Raw materials | name, sku, unit, stock_qty |
| stock_movements | Inventory ledger | material_id, movement_type, quantity, reference |
| activity_logs | Audit trail | user_id, action, subject_type, subject_id |

## Financial rules
- Store amounts as DECIMAL(12,2) in this starter.
- All totals must be calculated on the server.
- Order item prices are snapshots and must not change when catalog prices change.
- Payment records are not proof of settlement until verified.
- Record currency explicitly (default THB).
