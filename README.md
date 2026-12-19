# Liwa Box · صندوق ليوا

**Adopt a palm in Liwa, and get its families' dates and honey in one shared box to your city.** Adopt a Palm is our main idea: visitors adopt a palm on a Liwa farm (alone, as a family, a school class or a company grove), follow it from pollination to harvest, gift it, and come back in July to pick it. Every order for a city travels together in one monthly box, so delivery is AED 15 per family, collected from one Liwa Box point in your city.

**Link to Presentation:**
https://drive.google.com/file/d/1tRZqY8C2nP4HKpwsGQDz24N3sobQAus8/view?usp=sharing

**Jump to a part of the presentation (about 12 minutes):**
0:00 Introduction · 0:24 The problem (7 of 11 never reordered) · 0:48 Delivery cost proof (Aramex) · 1:12 The AED 15 shared city box · 1:36 Adopt a Palm · 2:00 Bridge translation · 2:12 How AED 15 covers its costs · 2:48 Who benefits · **3:00 Tester 1 (small-scale entrepreneur)** · **5:24 Tester 2 (visitor)** · 10:48 Survey results (26 responses) · 11:12 Pilot plan · 11:36 Try Liwa Box now

**Tatweer Hackathon Edition 2 · Track 2: Community ("From visitors to opportunity")**
Team Terra Nexus: Zayn and Arush (Year 7)

**Try it:** https://zaynnotfound.github.io/liwabox/

![Liwa Box home page](docs/home.jpg)

## For judges: where to find each criterion

**Start here: [JUDGES.md](JUDGES.md)** has everything in one file: how the data flows, technical notes, what is new, and what is real or simulated.

| Criterion | Where to look |
|---|---|
| 1. Impact and value to the community | [Who in Al Dhafra benefits](#who-in-al-dhafra-benefits) and [Impact in numbers](#impact-in-numbers) |
| 2. Relevance to the challenge | [The problem](#the-problem): festival visitors buy once and never again (7 of 11 in our survey) |
| 3. Feasibility of implementation | [How the money works](#how-the-money-works) (Aramex proof, the AED 15 box, break-even at 10 families) and [How Liwa Box runs](#how-liwa-box-runs) (licences, packing day, freshness) |
| 4. Readiness of the solution | The live app, the [2-minute tour](#2-minute-tour), [What Liwa Box does](#what-liwa-box-does) and [Automated tests](#automated-tests) (19 of 19 checks pass) |
| 5. Scalability after the hackathon | [How Liwa Box scales](#how-liwa-box-scales) |
| 6. Falsifiability and evidence | [Testable claims](#testable-claims), [User testing](#user-testing) (2 testers on video, 26 survey responses) and the Aramex screenshots |
| 7. Repo documentation and completeness | This README, the presentation video above, [Try it yourself](#try-it-yourself) and screenshots |
| Bonus: Partnership | [All Terrain Off-road Garage LLC, Dubai](docs/partnership/README.md) confirmed it is working with Liwa Box as our Dubai collection point for the pilot (WhatsApp, 19 Dec 2026) |

### 2-minute tour

1. Open https://zaynnotfound.github.io/liwabox/ and tap **Visitor** in the "Try it as" bar.
2. Add a jar of honey to your box and see your city's **AED 15 shared box** fill up.
3. Check out and tap **Pay by card**: Stripe's real checkout opens in **test mode** (card `4242 4242 4242 4242`, any future date, any CVC; no real money moves), then a receipt.
4. Open **Adopt a palm**: name a palm, see its growth track and certificate, or gift it.
5. On a producer's page, tap **Message in your language** and write in English, Hindi or Urdu: **Bridge** replies in your language.
6. Tap **Producer** in the "Try it as" bar, sign in as `ummsaeed.honey` / `honey`, and see the chat in Arabic, the orders and **List by voice**.
7. Tap **عربي** to see the whole app in Arabic, right to left.

## The problem

Hundreds of thousands of people visit Al Dhafra for the Liwa festivals. They meet beekeepers, date farmers and bakhoor makers, buy once, then go home. Sending one small parcel from Liwa to Dubai or Abu Dhabi is expensive, so most visitors never buy again, and much of the value leaves when the festival ends.

## What Liwa Box does

![The shared city box and Name your own palm](docs/only.jpg)

| Feature | What it does |
|---|---|
| **Shared city box** | Orders for each city leave Liwa together once a month. Delivery is AED 15 per family, collected from one point in your city, instead of AED 37 plus VAT for a parcel sent alone (Quiqup's remote-area price). A counter shows how full each city's box is (during testing it counts test orders). |
| **Name your own palm** | Adopt a palm on a Liwa farm (AED 120–150 depending on the farm), follow it through each stage (flowering to rutab), then pick its dates with the farmer on Harvest Day in July. The stage photos in the prototype are samples. Comes with a certificate and a calendar invitation. |
| **Bridge: talk in any language** | Visitors write or speak to a producer in any language (English, Hindi, Urdu, Malayalam, Tagalog, Spanish and more). The producer's AI assistant answers straight away in the visitor's language, written and read aloud. The producer reads the whole chat in Arabic in the Producer studio, can reply in person (translated back automatically), and can switch the AI off. Chats are saved online, so the visitor and the producer can be on different phones. AI replies are always labelled. |
| **Producer shops** | Each producer has a page with their story, a voice note, a QR code for their festival stall, a "Message in your language" button that opens Bridge, and WhatsApp buttons. |
| **Producer studio** | Producers list products by speaking Arabic or English, and AI writes the listing in both languages. A live payout card shows the producer's 95% share of every sale. An **Orders** tab shows what to pack (demo: it shows orders placed on the same device), a **Messages** tab shows every visitor conversation with unread counts, and AI designs posters for Instagram or the stall. |
| **Liwa Guide** | An AI assistant (bottom right) that answers any question, adds products to the box and opens pages. |
| **Work with us** | Paid roles for young people of Al Dhafra: box packer, Harvest Day host, photo reporter. |
| **Visit the festival** | One tap opens Google Maps directions to the Liwa festival at Tal Moreeb, from where you are or from Abu Dhabi, Dubai or Al Ain, with an animated route map. |
| **History of the festival** | A timeline of Liwa's story, from the Bani Yas oasis to today's festival, in English and Arabic, with sources. |
| **Printable receipt** | Every order has a receipt to view or print. |
| **Accounts** | Visitors can create an account so their box, orders and adoptions follow them to any device. Bridge chats are saved online separately. |
| **Arabic and English** | The whole app works in both languages, including right-to-left layout. |
| **Easy testing** | A "Try it as: Producer / Visitor" bar on every page takes testers straight to the producer sign-in or the shop. |
| **Card payment through Stripe** | Checkout is connected to Stripe, a licensed payment provider: the visitor pays on Stripe's secure page and Liwa Box never sees card numbers. The prototype runs in Stripe **test mode** (test card 4242 4242 4242 4242), so no real money moves. If Stripe is not switched on, a clearly labelled demo payment is used instead. |
| **Accessibility** | A larger-text button, a skip-to-content link, keyboard focus outlines, and less motion for people who turn motion off. |

## What's new: Adopt a Palm and a year-round reason to come back

![Adopt a Palm: more ways to adopt](docs/palm-ways.jpg)

| Feature | What it does |
|---|---|
| **Adopt a Palm (main hook)** | Adopt a palm alone, as a **family** (up to six names), a **school class** (pupils join with a code; demo, works on the same device) or a **company grove** (ten palms). Each palm gets its own page with a growth track (pollination, fruit set, rutab, harvest) and a certificate. |
| **Gift a palm** | As Eidiya, a birthday present or for National Day, with a printable gift card and a share link. |
| **Date points** | Every box order earns 1 point per AED, or 1.5 once you have adopted a palm. Points add extras to the next box or go toward adopting a palm. No multiplied points, no "we miss you" box and no donating points. Stored on the device (demo). |
| **Story of the Palm cards** | On the site now, and planned as one printed card in every box: date varieties, how every part of the palm was used, and one Arabic word each time. Customers collect all 12 over the year. Text is a draft to be checked by an Emirati heritage adviser. |
| **Karam: Share a pack** | At checkout, add a small extra pack for a neighbour, a building guard or a friend, with a printed note. Tied to 2026, the UAE's Year of Family. |
| **Palm of Giving (planned)** | The harvest of some palms goes to a licensed food charity in Ramadan, with Iftar boxes through a charity partner. Liwa Box never collects or holds money (Federal Law No. 3 of 2021). Shown as planned; the buttons are off until a licensed partner joins. |
| **The Liwa Box Year** | One page with a card for each occasion: Liwa International Festival, Eid Al Etihad, Haq Al Laila, Ramadan, Eid Al Fitr, Eid Al Adha, Emirati Children's Day, Liwa Date Festival (Harvest Day) and Emirati Women's Day. Hijri dates are approximate. |

| A palm's own page | The Liwa Box Year | Story of the Palm cards |
|---|---|---|
| ![Palm profile](docs/palm-profile.jpg) | ![Liwa Box Year](docs/year.jpg) | ![Heritage cards](docs/cards.jpg) |

## What already exists, and what is new

| People use today | The gap | What Liwa Box adds |
|---|---|---|
| Big online marketplaces | Built for city sellers who manage English listings, photos and couriers. One parcel from Liwa costs about AED 37 plus VAT. | One shared monthly box per city: AED 15 delivery per family. |
| Instagram and WhatsApp selling | The producer answers every message by hand, usually only in Arabic, and arranges every delivery. | Listing by voice in Arabic, and Bridge answers visitors in their own language. |
| Buying at the festival stall | After the festival there is no easy way to buy from the same family again. | Follow a producer and reorder all year, plus festival directions and history. |
| Translation apps | Copy and paste between apps; the seller still has to reply. | A real two-way conversation with the producer, written and spoken. |
| Date gift boxes | A one-off purchase with no link to a farm. | Adopt a Palm: a palm on a Liwa farm, picked with the farmer in July. |
| Adopt-a-tree platforms (such as CrowdFarming in Spain) | People adopt a tree, beehive or farm animal and the harvest is shipped to their home. Built for European farms and harvests shipped from Europe; no Liwa farms and nothing in Arabic. | Adopt a palm on a **Liwa** farm, follow it, and **come back to pick it with the farmer on Harvest Day** in July, as part of a visit to Liwa, joined to the AED 15 shared box and Bridge. |
| QR codes or shop pages at festival stalls | Visitors can find the family again, but every order is still one expensive parcel from Liwa, arranged by hand, usually only in Arabic. | The same QR codes **plus** the AED 15 shared box, Bridge in the visitor's language, and Adopt a Palm as a reason to return. |

**Our edge in one line:** other ideas help visitors *find* Liwa producers again; Liwa Box also solves the **delivery cost** (one shared box per city), the **language gap** (Bridge) and gives a **reason to come back** (Adopt a Palm and Harvest Day).

## Who in Al Dhafra benefits

![Who benefits](docs/who.jpg)

| Who | What they gain |
|---|---|
| **Producers** | Keep selling all year, not only at the festival. Keep 95% of every sale. Paid for adopted palms months before harvest. |
| **Young people of Al Dhafra** | Paid local jobs: AED 4 for every order packed, AED 20 for every family hosted on Harvest Day, AED 10 per adopted palm for farm photos. |
| **Visitors** | The taste of Liwa at home, delivery for AED 15, and a reason to come back to Liwa in July. |

## Impact in numbers

Worked examples using only the prices in this README. They show the size of the benefit; they are **not forecasts**.

| Who | Example | What it adds up to |
|---|---|---|
| **One honey producer** | 10 families reorder one AED 180 jar of Sidr honey each month; the producer keeps 95% (AED 171 a jar) | **AED 1,710 a month, about AED 20,500 a year**, from customers who would otherwise not buy again (7 of the 11 survey buyers never reordered) |
| **One date farm** | 40 palms adopted at AED 150 | Farmer receives **AED 4,200** months before harvest; young Harvest Day hosts **AED 800**; photo reporter **AED 400** |
| **Young people** | One packer per city box (12 orders × AED 4), Dubai, Abu Dhabi and Al Ain, every month | **AED 1,728 a year** in local packing pay, plus Harvest Day hosting and farm photos |
| **Each visitor family** | A AED 15 shared box instead of one parcel | **AED 37.80 cheaper** than the cheapest Aramex parcel we found (Abu Dhabi to Dubai, AED 52.80), and possible at all from Liwa, where Aramex gives no online rate |
| **Al Dhafra** | Money spent with Liwa families all year, not only during the festival weeks | Visitors become year-round customers and come back in July for Harvest Day |

## How the money works

### Proof: why one parcel from Liwa is so expensive

We checked Aramex's online price calculator (18 December 2026) for the same small parcel (1.45 kg, 25 × 20 × 15 cm):

| Route | Aramex result |
|---|---|
| Abu Dhabi → Dubai | **AED 52.80** including tax (standard overnight) |
| Liwa Region → Dubai | **No rates available**: Liwa is a remote area, so a single parcel can't even be booked online |

| Abu Dhabi to Dubai: AED 52.80 | Liwa to Dubai: no rates |
|---|---|
| ![Aramex quote Abu Dhabi to Dubai](docs/aramex-abudhabi-dubai.png) | ![Aramex no rates from Liwa](docs/aramex-liwa-no-rates.png) |

### How Liwa Box can charge AED 15

Instead of one parcel per family, a city's orders are packed together in Liwa once a month and collected in one courier pickup.

| Monthly Dubai box, 12 families | AED |
|---|---|
| Families pay 12 × 15 | 180 |
| Courier: two 10 kg cartons, 2 × (34 + 8 remote-area fee) + fuel | − 90 |
| Packing materials, 12 × 2 | − 24 |
| Young packer's pay, 12 × 4 | − 48 |
| **Left over** | **18** |

- Courier cost per family: 90 ÷ 12 = **AED 7.50**, compared with AED 52.80 for one parcel on the easier Abu Dhabi route.
- Break-even: at **10 families**, 10 × 15 = 150 covers courier 90 + packing 20 + packer 40 = 150.
- **These courier prices are estimates** from published UAE price lists (sources below), with prices before 5% VAT and about AED 6 for fuel. With VAT added (about AED 4.50), the box still covers its costs. Aramex could not quote online from Liwa at all, so we will confirm a courier that collects from Mezaira'a with a written quote before the first box.

![How the money works](docs/costs.jpg)

- **Comparing one parcel sent alone:** Quiqup's published price for a remote area such as Liwa is **AED 37 plus VAT**. Aramex's online calculator gave **no rate** from Liwa, and **AED 52.80** for the easier Abu Dhabi to Dubai route. In the shared box, delivery is **AED 15**, and families collect from one Liwa Box point in their city.
- The box covers its own costs from **10 families**. The app shows a count of families in each city's box this month, with a WhatsApp button to invite friends to fill it.
- **A jar of Sidr honey (AED 180):** the producer keeps AED 171 (95%). Liwa Box keeps AED 9 (5%) to run the app.
- **Adopting a palm (AED 150 farm):** farmer AED 105, Harvest Day host AED 20, photo reporter AED 10, running costs AED 15. On the AED 120 and AED 140 farms, the host, photo and running amounts stay the same and the farmer receives the rest (AED 75 and AED 95).
- **Running the app:** the website (GitHub Pages) and the AI helper and accounts (Cloudflare free tier) cost AED 0. A web address would cost about AED 150 a year.

## Partner

**All Terrain Off-road Garage LLC, Dubai** has confirmed in writing that it is working with Liwa Box as our **Dubai collection point** for the pilot. If the project goes ahead, Dubai families collect their monthly Liwa Box parcels from the garage. Details will be agreed with the partner before the pilot starts, and the partner is happy for the judges to contact them.

[See the request and the written confirmation (19 December 2026)](docs/partnership/README.md)

## How Liwa Box runs

| | |
|---|---|
| **Licences** | Each producer sells under an Abu Dhabi trader licence for home businesses (about AED 800 for two years). Liwa Box needs an online trade licence (Tajer eCommerce). Before the first box we confirm food-safety approval for each product with ADAFSA. |
| **Packing day** | Once a month in Mezaira'a. Producers bring their orders, and a young packer checks every item and seals the cartons. |
| **Heat and freshness** | Honey, dried dates and bakhoor travel well all year. Fresh rutab travels only in July, in insulated cool boxes. |
| **Collection points** | One partner shop or host home in each city keeps the box until families collect. Families have already paid online by card, so collecting takes a minute. |
| **If something goes wrong** | A broken or missing item is replaced in the next box or refunded. Producers are paid once families collect. |
| **First three months** | Start with Dubai only. Add Abu Dhabi and Al Ain once a city's box reaches 10 families. |

**Sources:** [Quiqup price list](https://www.quiqup.com/terms-of-service/terms-of-service-self-service-24-10-11) · [UAE courier rates 2026, SellerShipment](https://sellershipment.pages.dev/ae-en/ecommerce-shipping-cost/shipping-cost-calculator-uae/) · [Gulf News: selling food made at home](https://gulfnews.com/living-in-uae/ask-us/uae-can-i-sell-food-that-i-have-cooked-at-home-how-you-can-become-a-food-entrepreneur-1.1617031130656) · [Gulf News: Tajer eCommerce licence](https://gulfnews.com/living-in-uae/ask-us/abu-dhabi-want-to-sell-products-online-or-on-social-media-here-is-how-to-apply-for-the-tajer-ecommerce-licence-1.1666949239326)

## A reason to come back, all year

| When | What happens |
|---|---|
| Dec – Jan | Liwa International Festival: visitors meet producers and scan their QR codes. |
| Every month | The shared box leaves Liwa for each city. |
| Feb – Jun | Adopted palms grow, with a photo from the farm at each stage. |
| July | Harvest Day in Liwa: visitors return to pick their palm's dates, hosted by young locals. |

## User testing

We collected two separate kinds of evidence. They are different groups of people and are reported separately.

**Producers:** we contacted Liwa producers to ask for their views, but none has replied yet, so producer feedback is still missing. It is the first thing we will do at the festival (see the [Pilot plan](#pilot-plan)).

### 1. Hands-on testing: 2 testers, recorded on video

Each tester used the working app while we filmed them.

| Who tested | Video | What they tried | What worked | What was confusing | What we changed |
|---|---|---|---|---|---|
| Tester 1, small-scale entrepreneur | [Watch](https://drive.google.com/file/d/1p-FSRs4G2YaGf9Xz3em42kBlAsYpusk9/view?usp=drive_link) | Producer studio | Adding and removing products | Needed a dashboard to see and track orders | Added an **Orders** tab that lists every order to pack |
| Tester 2, visitor | [Watch](https://drive.google.com/file/d/1bcZUPG2reeRzGndxJWf75ynhso3pjnOh/view?usp=drive_link) | Visitor shop | Ordering products | The adoption and payment steps | Made adoption and payment shorter and clearer, and added a receipt |

### 2. Survey: 26 responses (Google Form)

A one-minute anonymous survey: "Liwa Box: Would you reorder from Liwa?" These 26 people answered questions about the idea; they are not counted as hands-on testers.

| Question | What people answered (out of 26) |
|---|---|
| Visited Liwa or a festival in Al Dhafra? | 12 yes, 13 not yet but would like to, 1 no |
| Bought honey, dates or bakhoor there? | 11 yes. Of these 11, **7 did not buy from the same producers again** and 3 did |
| What stops you reordering? (choose all) | Don't know if they deliver **12** · Buy similar products in my city **10** · Delivery too expensive **9** · Don't have their contact **9** |
| Would you use the AED 15 shared city box? (1 = definitely not, 5 = definitely yes) | Average **4.0**. 16 chose 4 or 5, 9 chose 3, 1 chose 2, none chose 1 |
| Would you adopt on a Liwa farm (about AED 150)? *(asked as "a date bunch", before we renamed it Adopt a Palm)* | **14 yes** (6 would visit in July, 8 want it delivered), 7 maybe, 5 no |
| Which city? | Dubai 8 · Abu Dhabi 6 · Al Ain 6 · Other 6 |

**What the comments asked for, and where it stands**

| Comment | Status |
|---|---|
| A translator, because some producers had language barriers | Built: **Bridge** |
| A map to get to Liwa | Built: **Visit the festival** directions |
| A card payment option | Built: Stripe checkout (test mode) |
| "I'd rather pay AED 25 for door-to-door" (1 person), and 8 people wanted their adoption harvest delivered | Next step: a delivered option for adoptions and a paid door-to-door option |
| What happens if I can't come to Liwa in July? | Next step: an FAQ (the harvest can be delivered instead) |
| A map of pickup points before checkout, restock dates, search and filter, Apple Pay | Next steps |

Evidence: [form questions](docs/survey-form-1.png) ([2](docs/survey-form-2.png), [3](docs/survey-form-3.png)) · [all 26 responses, no names or emails](docs/liwa-box-survey-responses.xlsx)

## Automated tests

Liwa Box comes with its own tests, so anyone can check in about a minute that it works. [`tests/smoke_test.py`](tests/smoke_test.py) opens the real app in a real browser and runs **19 checks**:

- **Every page works.** All 16 pages are checked in English and Arabic (right-to-left), on a laptop screen and a phone screen. Each page must show content, fit the screen, show no "undefined" and throw no JavaScript errors.
- **Ordering works from start to finish.** The test adds a box, fills in checkout and pays (demo payment). It then checks that the order is saved, that the receipt shows the AED 15 shared delivery, and that the producer sees the new order in the Producer studio.
- **Adopt a Palm works on a phone.** The page must show farms and prices with no errors.

The tests run offline (the AI server, fonts and Stripe are blocked), so they check the app itself and give the same result every time.

```bash
pip install playwright
python -m playwright install chromium
python tests/smoke_test.py
```

Last run, 19 December 2026: **19 of 19 checks passed.**

## Testable claims

Each claim says how we will test it and what result would prove us wrong.

| # | Claim | How we test it | It is wrong if | Evidence so far |
|---|---|---|---|---|
| 1 | At least **10 families** in Dubai will join the first monthly box at AED 15 (the break-even point). | The first Dubai box in the pilot. | Fewer than 10 families join by the end of month 2. | 16 of 26 survey answers rated the AED 15 box 4 or 5 out of 5. |
| 2 | A shared box can deliver for **AED 15 or less per family** once 10 families join. | A written courier quote from Mezaira'a and the real costs of the first box. | The real cost per family is above AED 15 with 12 families. | Published courier prices give AED 7.50 a family for courier ([How the money works](#how-the-money-works)). |
| 3 | Visitors who bought at the festival will **buy again** when delivery is cheap: at least **1 in 5** who scan a stall's QR code orders within 3 months. | Count QR scans and orders in the pilot. | Fewer than 1 in 5 order within 3 months. | 12 of 26 said they don't know if producers deliver; 9 said delivery is too expensive. |
| 4 | **Bridge** lets visitors who don't speak Arabic ask a producer a question and understand the answer without help. | 5 testers try it with a producer account. | Fewer than 4 of 5 manage on their own. | Working with live AI; survey comments asked for a translator. |
| 5 | Producers can **list a product by voice** in under 2 minutes. | Time 3 producers at the festival. | The typical time is over 5 minutes. | Not yet tested with producers. |

## Pilot plan

| Step | What happens | How we measure it |
|---|---|---|
| Festival (Dec – Jan) | Sign up 3 producers at their stalls in the Liwa village; each stall shows its QR code | 3 producers listed, QR scans |
| Month 1 | First Dubai box, one collection point | 10 families in the box (the break-even point) |
| Months 2 – 3 | Add Abu Dhabi and Al Ain once each reaches 10 families | Families who reorder a second time |
| July | Harvest Day for adopted palms | Families who come back to Liwa |

**Next steps after the hackathon:** a written courier quote, live card payments once Liwa Box has a trade licence, prices checked on the server, and a WhatsApp version of the Producer studio.

## How Liwa Box scales

- **More cities cost almost nothing to add:** each new city needs one collection point and 10 families to break even. The courier, packing and packer costs per family stay the same.
- **More producers cost nothing:** each producer gets a shop page, QR code and Bridge chat from the same app. The app runs on free hosting (GitHub Pages and Cloudflare's free tier), so it costs AED 0 whether there are 3 producers or 300.
- **More festivals:** the same QR codes, shared boxes and Adopt a Palm work at other UAE events with family stalls, such as the Liwa Date Festival and the Al Dhafra Festival, and later at festivals in other emirates.
- **More regions:** any rural area where visitors meet small producers once a year has the same problem, so the model can be copied there with local producers.
- **Path to growth:** 3 producers and Dubai (month 1) → Abu Dhabi and Al Ain (months 2–3) → more producers each festival season → other festivals and regions.
- **Limits:** a courier must collect from Liwa (to confirm with a written quote), each producer needs a home-business licence and food-safety approval, and fresh rutab can only travel in July.

## Try it yourself

Open https://zaynnotfound.github.io/liwabox/ and use the **"Testing Liwa Box? Try it as: Producer / Visitor"** bar at the top of every page. No sign-up is needed.

- **Producer:** opens the producer sign-in. Sign in with username `ummsaeed.honey` and password `honey` (Umm Saeed, a sample beekeeper) to open **List by voice**. Say or type a product, size and price, for example "Samar honey, 500 gram jar, 140 dirhams". AI writes the listing in Arabic and English, and a **Producer payout** card shows the producer's 95% share, updating as the price changes. The microphone listens in the language the app is set to (English or Arabic) and works best in Chrome, Edge or Safari. The **AI poster maker** tab designs a poster.
- **Visitor:** opens the shop. Switch between English and Arabic at the top, add products to your box, check out into your city's AED 15 shared box, or adopt and name a palm under **Adopt a palm**.
- **Bridge on two devices:** on one phone, open a producer page and tap **Message in your language**, then write or speak in any language. On a second device, sign in as `ummsaeed.honey` / `honey` and open **Messages · Bridge** in the Producer studio. The visitor's message appears in Arabic within a few seconds, and a reply typed in Arabic reaches the phone in the visitor's language.


## Sample data

Umm Saeed, Abu Hamad and Mariam are sample producers that show how real Liwa shops will look. Their photos were made with AI. The festival figures on the About page come from Gulf News (Aug and Oct 2026).

## How we used AI

AI tools are encouraged in this hackathon. We used:

- **Claude** to generate the code, design the app and troubleshoot problems as we built it.
- **Figma AI** to make the photos of producers, products and palm stages.
- **Cloudflare Workers AI** inside the app: Llama 3.1 8B (quick answers) and Llama 3.3 70B (Arabic and harder questions) for chat and listings, and FLUX.1 schnell for poster artwork.

## How it is built

- `index.html`: the whole app in one file (HTML, CSS and JavaScript, with images included). It runs in any browser, on a phone or a computer.
- `v2/`: a preview copy we used to try changes safely. It is **not** the submission; the live app is `index.html` above.
- `worker/worker.js`: a Cloudflare Worker for AI chat, AI images, visitor accounts (passwords are salted and hashed with PBKDF2), shared Bridge chats, Stripe checkout (test keys only; live keys are refused), the demo-day tally and the live count of families in each city box.

**Run it yourself:** download `index.html` and open it in a browser. To use your own AI helper, deploy `worker/worker.js` on Cloudflare with a Workers AI binding called `AI` and a KV namespace binding called `LIWA_KV`, then change `window.LIWA_AI_URL` near the top of `index.html`. To switch on Stripe test payments, add a Stripe test secret key (it starts with `sk_test_`) to the Worker as a secret named `STRIPE_SECRET_KEY`.

## More screenshots

| Join as a young worker | Arabic on a phone |
|---|---|
| ![Work with us](docs/join.jpg) | ![Arabic phone view](docs/phone-arabic.jpg) |

![Producer page](docs/producer-honey.jpg)

## How we built it

We used **Claude** to generate the code, design the app and troubleshoot problems. We worked in short rounds: describe a feature, build it, test it in the browser on a computer and a phone, find what was wrong, and fix it. Some of the problems we found and fixed along the way:

| Problem we found | How we fixed it |
|---|---|
| Product and producer photos looked blurry | Replaced them with full-resolution photos |
| AI answers took 7 to 17 seconds | Switched to a faster AI model and made answers stream word by word, so they start in under a second |
| The AI chat only worked inside Claude | Built our own AI helper on Cloudflare so it works on the public website |
| Delivery costs were our own guesses | Replaced them with published UAE courier prices and listed the sources |
| On phones, the top bar was wider than the screen | Rearranged the header so it fits |
| Voice listing only understood Arabic | The microphone now listens in the language the app is set to |
| Testers could get stuck on the sign-in screen | Added a "Try it as: Producer / Visitor" bar to every page |
| The design looked too playful for testers | Moved to a formal look with Inter and Tajawal fonts, line icons and clear badges |
| Our colours looked like an existing snack brand | Changed to UAE colours, with a Liwa Festival red header and Sadu patterns |
| Some labels made the demo look like real sales | Labelled every demo count, payment and receipt honestly |
| Visitors and producers did not share a language | Built Bridge, a two-way AI interpreter with read-aloud |
| Chats only existed on one phone | Saved Bridge chats on our Cloudflare server so both sides see them |
| Payment was only a demo | Connected checkout to Stripe in test mode |
