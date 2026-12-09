-- Noirgild — 9 Dec 2026 — safe order fulfillment
-- Adds a flag so confirmation emails are sent exactly once, even if the webhook and the
-- return page process the same payment at the same time. Additive only: no data is changed or deleted.
alter table public.orders add column if not exists confirmation_sent_at timestamptz;
-- Existing orders already received their emails: mark them so nothing is sent again.
update public.orders set confirmation_sent_at = created_at where confirmation_sent_at is null;
