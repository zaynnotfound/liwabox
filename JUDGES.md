# Liwa Box: for judges

Everything the judges need, in one file. **Team Terra Nexus: Zayn and Arush (Year 7). Tatweer Hackathon Edition 2, Track 2: Community.**

| | |
|---|---|
| **Live app** (no sign-up) | https://zaynnotfound.github.io/liwabox/ |
| **Presentation video** (with timestamps in the [README](README.md)) | https://drive.google.com/file/d/1tRZqY8C2nP4HKpwsGQDz24N3sobQAus8/view?usp=sharing |
| **Partnership proof** | [All Terrain Off-road Garage LLC, Dubai collection point](docs/partnership/README.md) (WhatsApp confirmation, 19 Dec 2026) |
| **User evidence** | [2 testers on video and a 26-response survey](README.md#user-testing) |
| **Automated tests** | [`tests/smoke_test.py`](tests/smoke_test.py): 19 of 19 checks pass |
| **How we built it** | [CHANGELOG.md](CHANGELOG.md): day by day, from our commit history, and what testing changed |

## 1. Hardware

**None.** Liwa Box is a software service: a web app on any phone or computer, plus a small cloud server. There is no device to photograph. What can be seen working is the live app above, the [presentation video](https://drive.google.com/file/d/1tRZqY8C2nP4HKpwsGQDz24N3sobQAus8/view?usp=sharing) and the two tester videos in the [README](README.md#user-testing).

## 2. How it works: data flow

```mermaid
flowchart LR
  V["Visitor's phone<br/>(index.html in the browser)"]
  P["Producer's phone<br/>(Producer studio, same app)"]
  W["Cloudflare Worker<br/>worker/worker.js"]
  AI["Workers AI<br/>Llama 3.1 8B, Llama 3.3 70B,<br/>FLUX.1 schnell"]
  KV[("Cloudflare KV<br/>accounts, Bridge chats,<br/>city box counts")]
  S["Stripe<br/>(test mode)"]
  LS[("Browser storage<br/>box, orders, palms, points")]

  V -- "chat, translate, listing help" --> W
  P -- "voice listing, replies" --> W
  W --> AI
  V -- "sign up / sign in, Bridge messages,<br/>join a city box" --> W
  P -- "Bridge inbox" --> W
  W <--> KV
  V -- "Pay by card" --> W
  W -- "create checkout, check payment" --> S
  S -- "back to the app after paying" --> V
  V <--> LS
  P <--> LS
```

**How an order flows:** the visitor adds products to their box → checks out (Stripe test checkout or a labelled demo payment) → the order joins their **city's monthly shared box**, so delivery is AED 15 per family → the producer sees it in the **Producer studio** and packs once for the whole city → one shared delivery takes the box to the city's **collection point** (in Dubai: our partner, All Terrain Off-road Garage).

**How the data is structured**

| Where | What is stored | Key or endpoint |
|---|---|---|
| Browser `localStorage` | The visitor's box, orders, adopted palms, date points, language and settings | `liwabox3` |
| Browser `localStorage` | The signed-in account token | `liwabox_acc` |
| Cloudflare KV (shared) | Visitor accounts (passwords salted and hashed with PBKDF2, 100,000 rounds), Bridge conversations, the live count of families in each city box | via `worker/worker.js` |
| Stripe (test mode) | The checkout session and payment status; Liwa Box never sees the card number | `/pay/session`, `/pay/check` |

**Worker endpoints** (`worker/worker.js`): `/chat` (AI answers and translation) · `/image` (poster artwork) · `/auth/signup`, `/auth/login`, `/auth/logout` · `/me/get`, `/me/save`, `/me/delete` · `/bridge/post`, `/bridge/thread`, `/bridge/inbox` · `/tally` (city box counts) · `/pay/session`, `/pay/check` (Stripe; test keys only, live keys are refused).

## 3. Technical notes

| File | What it does |
|---|---|
| [`index.html`](index.html) | The whole app in one file: HTML, CSS and JavaScript (about 2,700 lines), English and Arabic with full right-to-left layout. No build step. |
| [`config.js`](config.js) | One line: the address of our Cloudflare Worker (`window.LIWA_AI_URL`). |
| [`worker/worker.js`](worker/worker.js) | The Cloudflare Worker: AI, accounts, Bridge, city box counts and Stripe test checkout. |
| [`lib/purify.min.js`](lib/purify.min.js) | DOMPurify: cleans any text from AI or users before it is shown, so no unsafe code can run. |
| [`lib/qrcode.js`](lib/qrcode.js) | Makes QR codes for festival stalls, gift cards and palm certificates. |
| [`tests/smoke_test.py`](tests/smoke_test.py) | Opens the real app in a real browser and runs 19 checks. |
| `img/`, `docs/` | App images, screenshots, the Aramex proof, survey forms and data, and the partnership proof. |
| `v2/` | A preview copy of the app that we used to try changes safely. **It is not the submission;** the live app is `index.html` at the top of the repo. |

**Browser features used:** speech recognition (producers list products by voice), speech synthesis (Bridge reads replies aloud), the Web Share API (share a box or a gift palm) and Web Crypto.

**Run it yourself**

1. **No install:** open https://zaynnotfound.github.io/liwabox/ and tap **Visitor**.
2. **On your computer:** download this repository, run `python3 -m http.server 8000` in its folder and open http://localhost:8000. It uses our live Worker for AI, accounts and payments.
3. **Run the tests:** `pip install playwright`, `python -m playwright install chromium`, then `python tests/smoke_test.py`. Expected: `19 of 19 checks passed`.
4. **Your own server (optional):** deploy `worker/worker.js` on Cloudflare with a Workers AI binding `AI` and a KV namespace binding `LIWA_KV`, add a Stripe **test** secret key as `STRIPE_SECRET_KEY`, and put your Worker's address in `config.js`.
5. **Producer demo sign-in:** `ummsaeed.honey` / `honey` (a sample account).
6. **Stripe test card:** `4242 4242 4242 4242`, any future date, any CVC. No real money moves.

## 4. Novelty: what is new, and where to see it

| What is new | Where to see it |
|---|---|
| **One shared monthly box per city:** every city's orders travel together, so delivery is **AED 15 per family** instead of a single parcel that couriers price at about AED 37 plus VAT, or will not quote from Liwa at all. A live bar shows how full each city's box is. | The app's Box page · [How the money works](README.md#how-the-money-works) · [Aramex proof](docs/aramex-liwa-no-rates.png) |
| **Adopt a Palm with Harvest Day:** adopt a palm on a Liwa farm, follow its growth from pollination to harvest, then come back to Liwa in July to pick it with the farmer. Other adopt-a-tree services ship European harvests; none uses Liwa farms or brings people back. | The app's Adopt a palm page · [What's new](README.md#whats-new-adopt-a-palm-and-a-year-round-reason-to-come-back) |
| **Bridge:** visitors write or speak to a producer in their own language (English, Hindi, Urdu and more). The producer's AI assistant answers straight away in the visitor's language, written and read aloud, and always labelled as AI. The producer reads the whole chat in Arabic, can reply in person (translated back automatically) and can switch the AI off. Chats are saved online, so it works across two phones. | A producer's page → **Message in your language** · `/bridge/*` in [`worker/worker.js`](worker/worker.js) |
| **Listing by voice:** a producer says or types a product, size and price (for example "Samar honey, 500 gram jar, 140 dirhams"), and AI writes the listing in Arabic and English. | Producer studio · speech recognition in [`index.html`](index.html) and `/chat` in [`worker/worker.js`](worker/worker.js) |
| **Built-in safety:** AI and user text is cleaned with DOMPurify; passwords are hashed with PBKDF2; the Worker refuses Stripe live keys, so the demo can never take real money. | [`worker/worker.js`](worker/worker.js) · [`lib/purify.min.js`](lib/purify.min.js) |

## 5. What is real, and what is simulated

| Real and live | Sample or simulated |
|---|---|
| The web app and every page, in English and Arabic | **Producers** Umm Saeed, Abu Hamad and Mariam are sample shops; their photos were made with AI |
| AI chat, translation, listing help and poster images (Cloudflare Workers AI) | **Orders** are saved in the browser, so a producer sees an order in the studio on the same device it was placed from |
| Visitor accounts and sign-in (passwords hashed) | **Adopted palms, growth stages and date points** are demo data saved on the device |
| Bridge messages, shared between devices | **Palm of Giving** is shown as planned; its buttons are off until a licensed charity partner joins |
| The live count of families in each city box | **School class adoption** works on one device only (demo) |
| Stripe checkout in **test mode** (a real Stripe page; no real money moves) | **Deliveries:** no box has been delivered yet; the pilot has not started |
| The partnership confirmation, the survey (26 responses), the tester videos and the Aramex screenshots | **Festival figures** on the About page are from Gulf News (August and October 2026), not our own data |

**Honest status:** Liwa Box is a working prototype with a confirmed Dubai collection point for the pilot. No Liwa producer has signed up yet: we contacted producers and none has replied so far.
