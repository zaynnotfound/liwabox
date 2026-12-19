# Liwa Box: how we built it (changelog)

How Liwa Box grew, day by day, from our commit history (55 commits). Times are UAE time. The full history is on the [commits page](https://github.com/zaynnotfound/liwabox/commits/main).

## 14 December: first version online

- Uploaded the first working app: buy from Liwa producers and reorder after the festival.

## 15 December: the shared city box and real costs

- **Big revamp:** who gains, costs, jobs for young people, Harvest Day, WhatsApp sharing and a demo-day card.
- **AI helper and accounts:** added the Cloudflare Worker for AI chat and visitor accounts.
- **Real courier costs:** replaced guesses with real courier prices, and added the **live city box**, which counts how many families have joined each city's monthly box.
- **Safety:** added the QR code and DOMPurify libraries, so any AI or user text is cleaned before it is shown.
- **Paying and stock:** online card payment only (no cash on delivery), stock limits and "sold out", origin tags on products and a live payout preview for producers.
- **Design:** a cleaner design after a full copy check; new screenshots.

## 18 December: Adopt a Palm, Bridge and Stripe

- **New look:** a new logo (palm, fort and dunes), UAE colours, a Liwa Festival header and cultural touches: Arabic subtitles, *Sadu* patterns and geometry.
- **Honest labels:** route map, clear "demo" labels and an honest box capacity.
- **Bridge:** an AI interpreter so visitors can talk to producers in their own language, with AI replies in the visitor's language; then **shared online chats**, so the visitor and the producer can be on different phones.
- **Stripe test checkout:** a real Stripe payment page in test mode (Worker v6). Live keys are refused.
- **Festival directions and history pages.**
- **Adopt a Palm:** built in a separate `v2/` preview first, so the live app stayed safe, then brought into the main app: gifts, families, school classes, company groves, date points and Story of the Palm cards.
- **Evidence:** Aramex screenshots proving why one parcel from Liwa is so expensive, and the AED 15 maths in the README.

## 19 December: evidence, testing and the final submission

- **Survey:** form screenshots and all 26 responses (no names or emails).
- **User testing:** two testers filmed using the app, and what we changed because of them.
- **README:** a map for the judges, impact in numbers, testable claims, how it scales, a comparison with adopt-a-tree platforms, and timestamps for the presentation video.
- **Automated tests:** 19 checks that open the real app in a real browser (every page in English and Arabic, on laptop and phone, plus a full order). All pass.
- **Partnership:** written confirmation from **All Terrain Off-road Garage LLC** as our Dubai collection point for the pilot.
- **JUDGES.md:** everything for the judges in one file.
- **Worker file** updated to match the live server.

## What testing changed

| We learned | What we changed |
|---|---|
| 7 of 11 people who bought in Liwa never reordered; the top reasons were not knowing if producers deliver, delivery cost and no contact | The shared AED 15 city box, producer pages to follow, and festival directions |
| Survey comments asked for help talking to producers and for card payment | Bridge and Stripe card payment |
| Tester 1 (small-scale entrepreneur) asked for a way to track orders | The Orders dashboard |
| Tester 2 (visitor) found adoption and payment confusing | Shorter adoption and payment steps, and a receipt |
