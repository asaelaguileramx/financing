const LENDERS = [
  {
    id: "westlake",
    name: "Westlake / Western",
    tagline: "Top lender — flexible on LTV/DTI, high rate",
    tier: "subprime",
    itin: "verifies",
    rideshare: "unknown",
    ghostCredit: false,
    ltv: "Very flexible (100%+ seen in practice)",
    amountFinanced: "Not documented",
    term: "Up to 84 months",
    minIncome: "Not documented",
    fees: "Seen at $100",
    priority: "ltv",
    notes: [
      "Verifies both ITIN and SSN closely — the strictest lender in the roster on this.",
      "Very flexible on LTV and DTI to approve the deal in practice — but offsets that risk with a high rate (seen at 25.99% on a real deal).",
      "Good for 'open autos approved if current' without requiring much proof of who's actually paying those other loans."
    ],
    addresses: { lienholder: "Not documented yet in this project", insurance: "Not documented" },
    contact: "Not documented"
  },
  {
    id: "lobel",
    name: "Lobel",
    tagline: "Verifies almost everything, low fees when approved",
    tier: "subprime",
    itin: "verifies",
    rideshare: "unknown",
    ghostCredit: false,
    ltv: "Seen at 100% in practice",
    amountFinanced: "Not documented",
    term: "Seen at 48 months",
    minIncome: "Not documented",
    fees: "$0 seen on a real deal",
    priority: "rate",
    notes: [
      "Accepts ITIN or SSN but verifies almost always — few scenarios where something slips through.",
      "Requires that payments on other open auto loans come from the responsible third party's own account, AND that person must be listed on that vehicle's insurance policy.",
      "If a 'paid by others' claim can't meet both requirements, it's safer to declare it as the customer's own obligation — Lobel will find it otherwise."
    ],
    addresses: { lienholder: "Not documented", insurance: "Not documented" },
    contact: "Not documented"
  },
  {
    id: "capital-one",
    name: "Capital One (Non-Diamond)",
    tagline: "Hard to get access to — DEASA has it",
    tier: "near-prime",
    itin: "no",
    rideshare: "personal-only",
    ghostCredit: false,
    ltv: "150%-175% of book value depending on tier",
    amountFinanced: "From $4,000",
    term: "Up to 72-84 months (pre-qualified leads)",
    minIncome: "$1,500/month",
    fees: "Dealer payout $100-$300 based on amount financed",
    priority: "ltv",
    notes: [
      "No ITIN in the Non-Diamond program. The 'Diamond' tier (high deal volume or a monthly fee) would allow ITIN.",
      "Accepts rideshare/gig income ONLY if the vehicle is for personal use — not if it's used for the gig work itself.",
      "Self-employed: last 3 bank statements or TurboPass.",
      "Accepts open auto loans without objection.",
      "Min NDI $50. PTI up to 20%. Max vehicle age 10 years / 120K miles.",
      "Rep: David Spears, 888.396.2623."
    ],
    addresses: { lienholder: "Not documented", insurance: "Not documented" },
    contact: "David Spears — 888.396.2623"
  },
  {
    id: "lentegrity",
    name: "Lentegrity",
    tagline: "Wide credit tiers, but the lowest LTV in the roster",
    tier: "near-prime",
    itin: "no",
    rideshare: "never",
    ghostCredit: true,
    ltv: "70% (the most conservative of the 12)",
    amountFinanced: "$2,500-$99,999",
    term: "Up to 84 months",
    minIncome: "No fixed minimum, as long as it fits DTI",
    fees: "Not documented",
    priority: "rate",
    notes: [
      "Tiers: Premier (760+, 5.99-8.50%) to Choice (600-639, 13.99-17.99%).",
      "Does not accept any rideshare/gig app income whatsoever, under any circumstance.",
      "SSN only, no ITIN.",
      "Accepts zero/ghost credit score IF there's a co-signer.",
      "Does branded/salvage titles. Does out-of-state purchases.",
      "Interviews the customer to confirm the vehicle is for their own use, not a fleet.",
      "Submitted via DealerCenter or DealerTrack — no dedicated portal.",
      "Team: Alejandro Lopez 951-565-3281, Martin Ortiz 714-471-3400."
    ],
    addresses: {
      lienholder: "Lentegrity, Suite #205-345, 27472 Portola Parkway, Foothill Ranch, CA 92610-2815",
      insurance: "Same address as lienholder"
    },
    contact: "Alejandro Lopez 951-565-3281 · Martin Ortiz 714-471-3400"
  },
  {
    id: "gls",
    name: "GLS (Global Lending Services)",
    tagline: "Ghost credit OK, but official W2 only",
    tier: "subprime",
    itin: "unknown",
    rideshare: "vehicle-excluded",
    ghostCredit: true,
    ltv: "135% (official; confirm 140% with rep)",
    amountFinanced: "$7,000-$55,000",
    term: "Up to 78 months",
    minIncome: "$1,800/month",
    fees: "Flat 2-4% dealer, $199 contract fee, NO CHARGEBACKS",
    priority: "ltv",
    notes: [
      "FICO 400-700, zero FICO considered.",
      "Officially W2 only — does NOT accept self-employed/1099 income. In practice, some deals get a proof-of-income waiver if the customer has 600+ FICO and at least one active low-balance credit card — worth trying.",
      "The vehicle itself gets disqualified if it's used for rideshare/cars-for-hire (Uber/Lyft/taxi) — it's not just the income, it's the car.",
      "No branded/salvage/remanufactured title.",
      "Proof of residence: utility bill within 30 days, or two of (bank statement, non-prepaid cell bill, credit card statement, driver's license, paystub)."
    ],
    addresses: {
      lienholder: "Global Lending Services, PO Box 970, Wilmington, OH 45177",
      insurance: "Global Lending Services, PO Box 10856, Greenville, SC 29603 (DIFFERENT from lienholder)"
    },
    contact: "Not documented"
  },
  {
    id: "cfs",
    name: "Challenge Financial Services (CFS)",
    tagline: "Good approvals — currently paused due to operational experience",
    tier: "subprime",
    itin: "light-verification",
    rideshare: "never",
    ghostCredit: false,
    ltv: "140% (Near Prime, all-in) / varies by Asset Grade A-C based on make",
    amountFinanced: "Up to $25K (Standard) / $35K (Near Prime)",
    term: "60 months (Standard)",
    minIncome: "Not documented",
    fees: "Varies by Asset Grade",
    priority: "ltv",
    notes: [
      "CURRENT STATUS: DEASA is paused with CFS due to negative operational experience — not the guidelines themselves.",
      "Changes deal terms mid-funding after the car has already been delivered (e.g. an extra $600 charge because the customer was hard to reach for verification).",
      "Once tried to force a buyback claiming 'straw purchase' on a deal where it didn't apply.",
      "The rep keeps requesting business — DEASA is waiting to see if they improve before resuming.",
      "Has an Asset Grade system (A/B/C) by make/model — Toyota/Honda/GMC/Jeep mostly Grade A (140% LTV).",
      "Near Prime: FICO 620+, ITIN accepted, vehicles up to 15 years old.",
      "Excludes rideshare/food delivery as an entirely ineligible customer category — not just income treatment.",
      "STRATEGY: use CFS's best approval as leverage to negotiate with other lenders (e.g. Veros) — without necessarily funding through CFS."
    ],
    addresses: { lienholder: "Challenge Financial Services, 1004 W. Taft Ave. #100, Orange, CA 92865", insurance: "Same address" },
    contact: "Not documented"
  },
  {
    id: "veros",
    name: "Veros Credit",
    tagline: "Competitive anchor — trusted contact inside the bank",
    tier: "subprime",
    itin: "not-verified",
    rideshare: "yes",
    ghostCredit: true,
    ltv: "130% standard / 80% if using a job letter instead of bank statements",
    amountFinanced: "Not documented",
    term: "Up to 72 months",
    minIncome: "Not documented",
    fees: "From $295, high in practice",
    priority: "ltv",
    notes: [
      "DEASA has a trusted contact (a friend) working at Veros who actively works to match or beat other lenders' offers to win the business.",
      "Zero FICO OK. Accepts any ID: Matricula, Mexican driver's license, ITIN — and does NOT verify the ITIN.",
      "Does not accept 'work social' — if using an SSN, it must be legitimate.",
      "DOES accept rideshare/DoorDash/Uber income.",
      "$399 fee if the customer has no driver's license — can be a deal-breaker.",
      "Minimum 6 references required, must include 2 relatives (parents, sibling).",
      "Selling non-Veros GAP triggers a $99 reserve fee. Veros' own AUL warranty is excluded from the LTV calculation — usually nets a better dealer check.",
      "Portal: DealLANE — self-underwriting, live deal modification."
    ],
    addresses: {
      lienholder: "Veros Credit LLC, 2333 N Broadway Ste #400, Santa Ana, CA 92706",
      insurance: "Veros Credit, PO Box 924153, Fort Worth, TX 76124 (DIFFERENT from lienholder)"
    },
    contact: "Not documented (trusted personal contact)"
  },
  {
    id: "lendbuzz",
    name: "Lendbuzz (Gold Program)",
    tagline: "The most flexible on identification — every deposit counts as income",
    tier: "subprime",
    itin: "checkbox",
    rideshare: "never",
    ghostCredit: true,
    ltv: "Up to 105% NADA clean retail (drops to 90% or 85% depending on FICO/amount)",
    amountFinanced: "$7,000-$150,000",
    term: "60-72 months",
    minIncome: "DTI is not considered at all",
    fees: "Up to $1,000 in practice (guideline says up to $1,500)",
    priority: "rate",
    notes: [
      "The application field allows ITIN, SSN, or checking a box that the customer has neither — the process continues without being blocked.",
      "ALL bank deposits count as income — no W2 or paystub required. The account must be linked to the Lendbuzz portal.",
      "DTI is not considered at all. No customer interview, no reference checks.",
      "Excludes rideshare/food delivery drivers entirely as an ineligible customer category.",
      "DEASA'S RULE OF THUMB: review the last 3 bank statements — if each month has a positive balance with more than $300, approval odds are 9/10, especially for ghost credit customers.",
      "GPS is required on ALL deals per DEASA's real experience (the official flyer says it's not required on every deal).",
      "Fees have risen up to $1,000 in practice — there's some room to negotiate but it's almost always applied close to that amount.",
      "Rare case observed: a deal was approved at 21%, a warranty was added, and overnight the rate dropped to 10% with no clear explanation — not typical."
    ],
    addresses: {
      lienholder: "Lendbuzz Funding LLC, PO Box 1976, Carmel, IN 46082 (insurance)",
      insurance: "Lendbuzz Funding LLC, 31 Milk Street Lbby #960909, Boston, MA 02196 (registration — DIFFERENT)"
    },
    contact: "857-999-0250 · help@lendbuzz.com"
  },
  {
    id: "cps",
    name: "Consumer Portfolio Services (CPS)",
    tagline: "The only one that treats rideshare as normal self-employed income",
    tier: "subprime",
    itin: "documented",
    rideshare: "yes",
    ghostCredit: true,
    ltv: "140% (ICON+) / 130% other tiers",
    amountFinanced: "$7,500-$75,000 depending on tier",
    term: "24-84 months depending on tier",
    minIncome: "$1,400-$8,000 depending on tier",
    fees: "$200 assignment fee + participation",
    priority: "ltv",
    notes: [
      "Tiers best to worst: ICON+ (660+ FICO) > Upper (Meta/Pref/SUAL) > Mid (ALPL/Alpha) > Lower (STD/Delta/FTB).",
      "GIG workers (Uber, Lyft, DoorDash) are treated as self-employed and ARE acceptable, with LTV restrictions — unlike most of the roster, it doesn't exclude them.",
      "No minimum FICO — 'Ghost Credit' OK.",
      "ITIN accepted on all programs except FTB (First Time Buyer). Requires ITIN card, letter, passport, or foreign driver's license.",
      "Does NOT accept cash income or job letters in the standard program — requires an actual paystub with YTD.",
      "Only 1 open auto loan per applicant. Open/discharged Ch7 and Ch13 bankruptcies acceptable with conditions.",
      "ICON+ gets automatic stip waivers — may only need a license or SSN, no POI/POR."
    ],
    addresses: { lienholder: "Consumer Portfolio Services Inc, PO Box 57071, Irvine, CA 92619-7071", insurance: "Same address" },
    contact: "Originations (866)874-6277 · Sales (800)304-6812"
  },
  {
    id: "agora",
    name: "Agora Data / AgoraCapital",
    tagline: "Proprietary scorecard, no per-contract fee",
    tier: "subprime",
    itin: "yes",
    rideshare: "never",
    ghostCredit: true,
    ltv: "135%",
    amountFinanced: "$6,500-$55,000",
    term: "Up to 75 months",
    minIncome: "$2,000/month",
    fees: "$299/month subscription (OnRamp) — NO per-contract fee",
    priority: "rate",
    notes: [
      "FICO >=475, ITIN and 'no FICO' accepted — uses a proprietary scorecard beyond traditional FICO.",
      "Unique fee model: instead of charging per contract, charges a flat $299/month subscription while enrolled in the 'OnRamp' program. With high volume, the per-unit cost drops significantly.",
      "Excludes carshare/rideshare/delivery entirely as an ineligible customer category.",
      "Down payment: greater of 5% of sales price or $1,500 — NO deferred down payments.",
      "Does not lend in AR, CT, LA, MA, ME, NE, NH, RI, WI.",
      "'WealthBuilder' program unlocks after 6 months + $500K funded."
    ],
    addresses: {
      lienholder: "AgoraCredit LLC, PO Box 967, Arlington, TX 76004",
      insurance: "Not documented separately"
    },
    contact: "Not documented"
  },
  {
    id: "golf-acceptance",
    name: "Golf Acceptance (Vibrant Credit Union)",
    tagline: "The closest option to an actual credit union",
    tier: "prime",
    itin: "unknown",
    rideshare: "unknown",
    ghostCredit: false,
    ltv: "130% retail value",
    amountFinanced: "Not documented",
    term: "Up to 84 months",
    minIncome: "Not documented",
    fees: "Not documented",
    priority: "rate",
    notes: [
      "The customer becomes a member of Vibrant Credit Union as part of the process — the lender that operates/funds is Golf Acceptance.",
      "DEASA's quick rule for sending the app: 660+ FICO, 2015 or newer, under 130,000 miles.",
      "Tiers: ACE (740+, 5.79-11.54%), Regulation (700-739, 6.29-12.29%), Fairway (660-699, 7.29-13.59%).",
      "Extended term available up to 95,000 miles, but requires a minimum of $12,000 financed.",
      "Self-employed: 3 months of personal bank statements, must be reviewed with the buyer BEFORE the vehicle is delivered.",
      "PENDING CONFIRMATION: whether they accept rideshare income or ITIN — not yet confirmed with the rep."
    ],
    addresses: {
      lienholder: "Golf Acceptance, P.O. Box 1887, Williamsville, NY 14231",
      insurance: "Same address as lienholder"
    },
    contact: "(800) 946-4506"
  },
  {
    id: "lendsmart",
    name: "LendSmart (LSI)",
    tagline: "Small-loan niche lender, almost always high rate",
    tier: "subprime",
    itin: "unknown",
    rideshare: "unknown",
    ghostCredit: false,
    ltv: "125% non-premium / 140% premium (depending on vehicle make)",
    amountFinanced: "$5,000-$15,000 (the lowest in the roster)",
    term: "Up to 60 months",
    minIncome: "$2,600/month",
    fees: "$315 admin fee",
    priority: "ltv",
    notes: [
      "Much lower loan range than the rest of the roster — good for inexpensive cars where other lenders won't go under their minimum financed amount.",
      "APR almost always between 24.99%-26.99%, regardless of profile.",
      "'Premium Units' system by make/model, similar to CFS's Asset Grade: Honda, Acura, Nissan (except Versa), Toyota, Lexus, Ford Edge/Explorer, Subaru (except Evo), V8 trucks/SUVs, Nissan Altima 2015+.",
      "Fully excludes: Land Rover, Jaguar, Hummer, PT Cruiser, Dodge Caravan, Chrysler 200/Town & Country/Pacifica, discontinued brands.",
      "No German or high-line/luxury vehicles.",
      "DEASA doesn't use it much currently but is considering it more."
    ],
    addresses: { lienholder: "Not documented", insurance: "Not documented" },
    contact: "J. Danny Rodas — 714-768-7632 · danny@mylendsmart.com"
  }
];

const GLOSSARY = [
  { term: "DTI", full: "Debt-to-Income", def: "Total monthly debt payments divided by gross monthly income." },
  { term: "PTI", full: "Payment-to-Income", def: "Just the new auto payment divided by gross monthly income (excludes other debts)." },
  { term: "LTV", full: "Loan-to-Value", def: "Total amount financed divided by the vehicle's book value." },
  { term: "Baseline", full: "Baseline (TurboPass/BRAVO)", def: "Days 31-120 of bank history divided by 3. This is the figure lenders use for income underwriting — not total or peak deposits." },
  { term: "TD", full: "Turn Down", def: "Industry term for when a lender automatically rejects/declines the application. Ex: 'TD if any month of deposits are less than 50% of 3 month average' means that if one month falls below 50% of the average, it's declined automatically." },
  { term: "Work social", full: "Work social (SSN)", def: "An SSN that only appears on the customer's paycheck but isn't a legitimate or verifiable SSN." },
  { term: "NDI", full: "Net Disposable Income", def: "Income minus (rent/mortgage + auto payment + estimated living expenses + other debt obligations)." },
];
