# Field Study & Market Research Notes — Buea Delivery Services

**Why we did this:** To learn how delivery services in Buea work so we can design our system. No single interview or platform dictates our project; we combined primary outreach, secondary research, and platform comparisons to shape the requirements.

## 1. Beirut Restaurant (Malingo Junction, Buea)
- **What it is:** A restaurant, pizzeria, and takeaway venue in Buea (associated in team notes with Malingo Junction) that also handles food deliveries.
- **How we spoke:** Online interview via Google Meet on December 23, 2026, with Lem Melissa.
- **Public rating:** Mixed-to-good across review aggregators, with delivery speed varying during busy periods; exact live review counts and verified address details are still pending confirmation.
- **How they work right now:**
  - No permanent in-house riders (an owned-bike setup was discontinued after theft while payments continued).
  - Relies on external riders from flyers, contacted by phone to confirm trips.
  - Customers call to order and usually pay by Mobile Money before preparation (1,000 XAF was mentioned as a typical delivery fee).
  - Order details and landmarks stay in WhatsApp chats and phone contacts rather than a database.
- **Problems they face:** Live rider-availability indicators are often unreliable, riders without mobile data or app alerts slow coordination, and traffic, bike faults, accidents, or damaged packaging require rider swaps and refunds.
- **Lesson drawn:** Keep phone-call confirmation and low-data fallback workflows possible, support incident/refund logging, and do not assume every venue has an in-house fleet.

## 2. D & G (Bonduma, Buea)
- **What it is:** A local parcel and courier operator in Buea.
- **How we spoke:** Text messages and voice notes (contact person not recorded).
- **Public rating:** Not documented / no verified public rating recorded in our notes.
- **How they work right now:**
  - Orders come in mainly by phone and WhatsApp, requiring pickup/receiver contacts and Point A to Point B addresses.
  - Pricing is driven mainly by distance and complexity rather than weight.
  - Supports multi-shop pickups (up to 7 parcels across 7 shops before delivery), prioritizing urgent or along-route drops and batching nearby pickups (for example, collecting in Molyko before heading toward Buea Town).
  - Orders and accounting are tracked manually in Microsoft Excel, with loyalty perks (such as surprise items, free delivery, or free food) for top clients.
- **Lesson drawn:** Support multi-stop/batched pickups, zone- or distance-based fee rules, and clean export/reconciliation paths for teams currently relying on spreadsheets.

## 3. Other Buea Delivery Services based on research
- **WAITER (`waitercm.com`)**   
  - **What it is:** A Cameroonian food ordering and delivery app active in Buea serving roughly 20 local eateries.
  - **Public rating:** Listed at 4.8/5 across 1,000+ users on its platform.
  - **How it works:** Combines delivery, pickup, and QR dine-in orders; supports MTN Mobile Money, Orange Money, and cash on arrival (with escrow-style holding); uses independent riders who set fees and live map tracking operating accross Mile 17 and Molyko.
  - **Lesson drawn:** Clear payment states (prepaid/escrow vs. cash) reduce disputes, though self-pricing independent riders differ from a dispatcher-managed team.
- **Reeyo (`usereeyo.com` & ReeyoGO)**
  - **What it is:** A local on-demand delivery service operating in Buea and Limbe across iOS and Android.
  - **Public rating:** Listed around 4.2/5 on its site.
  - **How it works:** Handles meals, groceries/essentials, and parcels through ReeyoGO runners, targeting roughly 20-minute urban drops.
  - **Lesson drawn:** A single dispatch model should accommodate both food orders and general parcels without forcing separate workflows.
- **ZeeGo (`zeego.cm` & ZGO Manager)**
  - **What it is:** A multi-city mobility and logistics platform covering Buea (including Soppo, Bonduma, Sandpit, Molyko/Sosoliso, Campaign Street, and ENAP Junction).
  - **Public rating:** Not explicitly listed in our notes.
  - **How it works:** Offers Z-Parcel courier and Z-Shop food/grocery delivery with upfront pricing, MoMo wallet support, a separate driver app, and delivery PIN confirmation.
  - **Lesson drawn:** Validates upfront/zone-based pricing and 4-digit delivery confirmation codes to prevent handoff disputes.
- **Timway (`timway.cm`)**
  - **What it is:** A Cameroonian express logistics and commerce platform operating in Buea, Douala, and Yaoundé with 500+ partner businesses.
  - **Public rating:** Listed at 4.8 stars on the App Store.
  - **How it works:** Uses a 4-step order-to-delivery lifecycle, merchant dashboards for daily counts and revenue, and in-app chat/call support.
  - **Lesson drawn:** Reinforces having a clear status pipeline, daily summary metrics for owners/dispatchers, and direct call fallback when connectivity drops.

## 4. Summary of Lessons & How We Will Proceed
- **Common takeaways across all sources:**
  - **Beirut:** Phone confirmation and refund/incident tracking matter when riders are external or offline.
  - **D & G:** Batching/multi-pickup routing, distance/zone pricing, and spreadsheet-friendly accounting are practical realities.
  - **WAITER:** Explicit payment states and multi-mode intake cut ambiguity.
  - **Reeyo:** Food and parcel requests share core dispatch needs.
  - **ZeeGo:** Upfront rates and delivery PINs strengthen accountability.
  - **Timway:** Simple lifecycle stages, daily totals, and call fallback anchor operations.
- **How we will apply this next:**
  - Keep our core SRS focused on centralized order intake, unique tracking IDs, zone/fee records, rider assignment with confirmation, status/incident/refund logs, and COD/remittance tracking.
  - Treat live GPS maps, embedded MoMo/Orange Money gateways, and full inventory suites as out of scope for the current build.
  - Verify pending Beirut listing details and D & G contact attribution before final defense, then align our ERD, API routes, wireframes, and tests to these requirements[cite: 11].