# Project memory

## Product intent & audience

- FarmConnect Local Market System: bilingual (English/Kannada) platform connecting local farmers directly with customers.
- Audience: farmers (product/profile management), customers (browse/contact), admins (platform oversight); built for a college demonstration.
- Core features: product CRUD, farmer/customer/admin dashboards, markets & price listings, farmers directory, contact messaging, About/Contact/Help pages.

## Brand personality & voice

- Warm, trustworthy, community-oriented agricultural tone; "green-and-white" farming aesthetic.
- Bilingual by design — language switcher in header, preference remembered across visits (English + Kannada).

## Visual design & UX direction

- Green palette + custom font extended into Tailwind theme; Lucide React for logos/icons.
- Homepage: hero with real farm photography, live counters, "how it works" sections.
- Admin dashboard uses tabbed layout (farmers, customers, products, markets, prices, messages).
- Farmer dashboard combines product CRUD with a profile panel including a consent toggle.
- Fully responsive/mobile-friendly; filters for product category; search for products.

## Decisions, constraints & rationale

- Stack: Vite + React + TypeScript + Tailwind CSS + Supabase; `@/` path alias; no extra UI/icon packages (per `.bolt/prompt`).
- Farmer contact details hidden by default; shared only via farmer's own consent toggle (consent-gated public farmer view).
- Public pages (homepage, products list) read farmer names via the consent-gated public view, not `profiles` directly, so anonymous visitors see correct data; "show contact" card logic removed as redundant since every listed farmer has consented.
- RLS on every table: farmers edit only their own products; only admins change market data; users can't self-assign admin; suspended accounts blocked.
- Admin user suspension via protected server function (RPC), not client-editable profile columns.
- Privilege hygiene: revoked unused anon DELETE and column-level INSERT on profiles; anon has narrowly scoped read policy on the public farmer view.
- Admin bootstrap: register normally, then SQL update role in Supabase (`UPDATE public.profiles SET role='admin' WHERE email='...'`).
- Sample seed data: Karnataka markets and commodity prices.
- Preserve existing database and security settings when making changes.

## Open questions & assumptions

- Assumes real Supabase project (not temp DB); admin account creation requires manual Supabase SQL step.
- Price/market data is pre-seeded sample Karnataka data; source of live price updates unresolved.
- Contact message handling/notifications beyond admin inbox not yet defined.
- Language coverage beyond English/Kannada not requested; assumption is these two suffice.