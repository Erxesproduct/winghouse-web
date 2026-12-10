# WINGHOUSE Mongolia — Хүүхдийн цүнх, дүрийн дагалдах хэрэгслийн албан ёсны дэлгүүр (`winghousemongolia.com`)

Next.js 16 storefront migrated from Zochil (`winghousemongolia.com`, Shop ID `21937`) for **WINGHOUSE BRAND** (Shangri-La Mall, 2 давхарт, Могжоохон булан).

## Features
- Live Zochil catalog importer (`npm run catalog:import`) syncing all 910 official products across categories, characters (Sanrio, Hello Kitty, Miffy, Pokemon, Disney, Frozen, Marvel, Molang, Dimonzoo, Flybot, Winghouse), age groups, and gender
- Playful Rainbow Cloud Playground aesthetic inspired by the 5-color WINGHOUSE ribbon logo with verified Mongolian rounded fonts (`Comfortaa` + `Nunito` `cyrillic-ext`)
- Interactive **Нас ба дүрийн сонголт хөтөч** (`/kids-guide`) for parents & kids
- QPay v2 API integration + callback webhook (with Sandbox Demo Mode fallback)
- eBarimt PosAPI 3.0 integration (B2C lottery + strict 7-digit Mongolian РД B2B validation)
- Official delivery rules (`100,000₮+` free UB & countryside carrier delivery, 48–72h, Shangri-La Mall pickup) and 7-stage order statuses
- End-to-end verification (`npm run verify:e2e`)
