const WEEKS_HOSPITALITY = [
  {
    "wk": 1,
    "focus": "Week 1 Kickoff",
    "kicker": "Act I: See the Mirror • Week 1 of 10 • Kickoff & Rising Demand",
    "title": "Strong Demand, Tight Deadlines",
    "lead": "Week 1. You are the Managing Director / General Manager of a growing luxury hotel & hospitality group. Bookings are strong, yet 25% of property capacity is lost to chasing—late room turnarounds, banquet setup slips, vendor delays, and VIP guest escalations.",
    "whispers": [
      {
        "role": "DIRECTOR OF REVENUE (RevPAR)",
        "img": "cxo_sales.jpg",
        "txt": "“Weekend and corporate bookings are surging! Let's accept every room and banquet inquiry now—Housekeeping and F&B will stretch to deliver.”"
      },
      {
        "role": "DIRECTOR OF ROOMS",
        "img": "cxo_production.jpg",
        "txt": "“Half my day goes into chasing housekeeping, engineering, and front desk just to get rooms ready by 2 PM. Give me two more floor supervisors.”"
      },
      {
        "role": "DIRECTOR OF TALENT & CULTURE",
        "img": "cxo_hr.jpg",
        "txt": "“We need 12 front-desk and F&B associates before peak season. If we do full service-attitude checks, shifts will open short-staffed.”"
      }
    ],
    "levers": [
      {
        "id": "orders",
        "type": "slider",
        "label": "1. Weekly Room & Banquet Bookings",
        "desc": "How many room-block & banquet commitments do you accept this week? Stay within Property Capacity to protect 5-star service.",
        "min": 2,
        "max": 10,
        "val": 7,
        "unit": " Orders"
      },
      {
        "id": "coords",
        "type": "opt",
        "label": "2. Chasing Room Turnarounds & Banquets",
        "desc": "Check-in delays happen daily because Housekeeping, Engineering, and Front Desk wait to be chased.",
        "opts": [
          {
            "v": "no",
            "t": "Set direct ownership: each department owns its turnaround SLA with automatic early escalation",
            "dTax": -7,
            "ok": true,
            "ch": "Ch 1 & 8 (Zero-Follow-Up Culture)",
            "recT": "Chasing Room Turnarounds & Banquets",
            "recI": "Direct ownership eliminates chasing and delivers seamless 2 PM check-ins."
          },
          {
            "v": "one",
            "t": "Hire two more supervisors to chase departments on radio all day",
            "dTax": 3,
            "ok": false,
            "ch": "Ch 1 (Chase Machine)",
            "recT": "Chasing Room Turnarounds & Banquets",
            "recI": "Extra chasers create dependency: teams wait to be nudged instead of owning readiness."
          },
          {
            "v": "yes",
            "t": "Personally inspect every VIP room and banquet hall yourself",
            "dTax": 10,
            "ok": false,
            "ch": "Ch 1 (Chase Machine)",
            "recT": "Chasing Room Turnarounds & Banquets",
            "recI": "Micromanaging turns the GM into the property's bottleneck."
          }
        ]
      },
      {
        "id": "hire",
        "type": "opt",
        "label": "3. Urgent Pre-Season Hiring",
        "desc": "12 guest-facing roles are open just before peak season.",
        "opts": [
          {
            "v": "fast",
            "t": "Hire whoever is available immediately to fill all 12 shifts",
            "lagWk": 3,
            "lagQual": -12,
            "lagBrand": -5,
            "chainIdx": 0,
            "ok": false,
            "ch": "Ch 4.a (Recruitment)",
            "recT": "Urgent Pre-Season Hiring",
            "recI": "Rushed hospitality hiring leads to cold service and 1-star reviews."
          },
          {
            "v": "contract",
            "t": "Put existing associates on permanent double shifts",
            "lagWk": 3,
            "lagQual": -4,
            "chainIdx": 0,
            "ok": false,
            "ch": "Ch 4.a (Recruitment)",
            "recT": "Urgent Pre-Season Hiring",
            "recI": "Double shifts exhaust staff and kill genuine warm smiles."
          },
          {
            "v": "rigor",
            "t": "Enforce hospitality-attitude & service checks; use vetted cross-trained staff to bridge the gap",
            "invCost": 2,
            "lagWk": 3,
            "lagQual": 10,
            "chainIdx": 0,
            "ok": true,
            "ch": "Ch 4.a (Recruitment)",
            "recT": "Urgent Pre-Season Hiring",
            "recI": "Protecting service culture builds unforgettable guest loyalty."
          }
        ]
      },
      {
        "id": "meet",
        "type": "opt",
        "label": "4. GM Calendar & Firefighting",
        "desc": "Your day is consumed by routine discounts, vendor invoices, and minor guest approvals.",
        "opts": [
          {
            "v": "vis",
            "t": "Approve every minor guest comp and operational request personally",
            "dWs": -6,
            "ok": false,
            "ch": "Ch 1 (Meetings)",
            "recI": "Centralizing minor calls trains managers to escalate instead of delight guests.",
            "recT": "GM Calendar & Firefighting"
          },
          {
            "v": "short",
            "t": "Stay on the floor until 1 AM every night",
            "dWs": -2,
            "ok": false,
            "ch": "Ch 1 (Meetings)",
            "recI": "Late-night heroics burn out leadership without fixing systems.",
            "recT": "GM Calendar & Firefighting"
          },
          {
            "v": "dec",
            "t": "Empower managers with clear guest-recovery guardrails and protect 2 hours daily for strategy",
            "dWs": 6,
            "dTax": -4,
            "ok": true,
            "ch": "Ch 1 (Decision Meetings)",
            "recI": "Protecting reflection space lets you design iconic guest experiences.",
            "recT": "GM Calendar & Firefighting"
          }
        ]
      },
      {
        "id": "mirror",
        "type": "opt",
        "label": "5. VIP Guest Escalations",
        "desc": "Guests are bypassing duty managers and asking directly for the GM.",
        "opts": [
          {
            "v": "memo",
            "t": "Handle every minor complaint personally to calm guests fast",
            "dBrand": -2,
            "lagWk": 2,
            "lagQual": -2,
            "ok": false,
            "ch": "Ch 8 (CEO Mirror)",
            "recI": "Bypassing duty managers undermines floor ownership.",
            "recT": "VIP Guest Escalations"
          },
          {
            "v": "hr",
            "t": "Log complaints for a weekly review committee",
            "dBrand": 1,
            "ok": false,
            "ch": "Ch 8 (CEO Mirror)",
            "recI": "Delayed committees never save a guest's stay.",
            "recT": "VIP Guest Escalations"
          },
          {
            "v": "model",
            "t": "Greet guests warmly, then empower the accountable Duty Manager to resolve within 30 minutes",
            "dBrand": 4,
            "ok": true,
            "ch": "Ch 8 (CEO Mirror)",
            "recI": "Empowering managers builds consistent 5-star service across the property.",
            "recT": "VIP Guest Escalations"
          }
        ]
      },
      {
        "id": "ceoAudit",
        "type": "opt",
        "label": "6. Banquet & F&B Prep Standards",
        "desc": "Two banquet teams submitted incomplete event orders for weekend weddings.",
        "opts": [
          {
            "v": "stay",
            "t": "Approve them for now and adjust during the event",
            "dTax": 4,
            "dWs": -5,
            "ok": false,
            "ch": "Ch 1 (The BUSYness Mirror)",
            "recI": "Mid-event adjustments cause visible chaos in front of guests.",
            "recT": "Banquet & F&B Prep Standards"
          },
          {
            "v": "ea",
            "t": "Rewrite the banquet event orders yourself",
            "dTax": 2,
            "dWs": -2,
            "ok": false,
            "ch": "Ch 1 (The BUSYness Mirror)",
            "recI": "Doing your leads' work stops them from growing.",
            "recT": "Banquet & F&B Prep Standards"
          },
          {
            "v": "delegate",
            "t": "Hold a crisp 24-hour BEO walkthrough with Chef and Banquet Lead to lock every detail",
            "dTax": -3,
            "dWs": 6,
            "ok": true,
            "ch": "Ch 1 (The BUSYness Mirror)",
            "recI": "Upfront clarity creates effortless, memorable events.",
            "recT": "Banquet & F&B Prep Standards"
          }
        ]
      }
    ],
    "monkGood": "A gracious opening week, my friend—you chose calm ownership over frantic chasing on the floor.",
    "monkBad": "Notice how quickly urgency filled the lobby, my friend—when leadership chases every room, teams stop owning hospitality."
  },
  {
    "wk": 2,
    "focus": "Purpose & Friction",
    "kicker": "Act I: See the Mirror • Week 2 of 10 • Purpose, Fit & Talent Pressure",
    "title": "New Hires, Purpose Gap & A Tempting Bid",
    "lead": "Week 2. Occupancy is climbing. New front-desk and F&B associates arrived today and floor leads want them serving VIP guests on Day 1. A tour operator wants a deeply discounted group block, purpose is fading into dry upsell targets, and a rival hotel chain just offered a 35% hike to poach your Executive Chef and Front Office Manager.",
    "whispers": [
      {
        "role": "DIRECTOR OF ROOMS",
        "img": "cxo_production.jpg",
        "txt": "“We are at 90% occupancy—put the new hires straight onto the front desk and restaurant floor tomorrow.”"
      },
      {
        "role": "DIRECTOR OF REVENUE (RevPAR)",
        "img": "cxo_sales.jpg",
        "txt": "“A large tour operator wants a 25% discounted group block with custom menus. Low margin, heavy workload, but it fills rooms.”"
      },
      {
        "role": "DIRECTOR OF TALENT & CULTURE",
        "img": "cxo_hr.jpg",
        "txt": "“A rival luxury chain offered a 35% hike to our Executive Chef and Front Office Manager. Match it now or we lose our stars.”"
      }
    ],
    "levers": [
      {
        "id": "orders",
        "type": "slider",
        "label": "1. Weekly Room & Banquet Bookings",
        "desc": "How many room-block & banquet commitments do you accept this week? Stay within Property Capacity to protect 5-star service.",
        "min": 3,
        "max": 10,
        "val": 6,
        "unit": " Orders"
      },
      {
        "id": "train",
        "type": "opt",
        "label": "2. New Associate Onboarding",
        "desc": "New guest-facing hires arrived; leads want them on live VIP shifts immediately.",
        "opts": [
          {
            "v": "short",
            "t": "Put them straight onto live VIP shifts tomorrow",
            "dQual": -6,
            "lagWk": 4,
            "lagQual": -6,
            "lagBrand": -2,
            "chainIdx": 1,
            "ok": false,
            "ch": "Ch 4.b (Training)",
            "recT": "New Associate Onboarding",
            "recI": "Untrained associates fumble guest requests, driving poor TripAdvisor reviews."
          },
          {
            "v": "buddy",
            "t": "Hand them the brand SOP manual and hope they read it",
            "dQual": -1,
            "lagWk": 4,
            "lagQual": -2,
            "chainIdx": 1,
            "ok": false,
            "ch": "Ch 4.b (Training)",
            "recI": "Manuals without practice never build genuine guest warmth.",
            "recT": "New Associate Onboarding"
          },
          {
            "v": "rigor",
            "t": "Run a structured 2-week service-craft & shadow-mentoring induction first",
            "invCost": 2.5,
            "dQual": 7,
            "lagWk": 4,
            "lagQual": 5,
            "chainIdx": 1,
            "ok": true,
            "ch": "Ch 4.b (Training)",
            "recT": "New Associate Onboarding",
            "recI": "Proper onboarding builds poised, warm hospitality professionals."
          }
        ]
      },
      {
        "id": "bid",
        "type": "opt",
        "label": "3. Low-Margin Tour Group Block",
        "desc": "A tour operator demands 25% off rooms plus custom banquet setups.",
        "opts": [
          {
            "v": "sign",
            "t": "Accept it immediately to hit 95% occupancy",
            "dBrand": -8,
            "lagWk": 4,
            "lagBrand": -6,
            "lagTax": 5,
            "chainIdx": 3,
            "ok": false,
            "ch": "Ch 4.d (Sales)",
            "recT": "Low-Margin Tour Group Block",
            "recI": "Low-yield groups strain staff and crowd out high-paying direct guests."
          },
          {
            "v": "half",
            "t": "Accept it and ask kitchen & housekeeping to work extra shifts",
            "dBrand": -3,
            "dTax": 3,
            "chainIdx": 3,
            "ok": false,
            "ch": "Ch 4.d (Sales)",
            "recI": "Overload kills morale and causes service slips.",
            "recT": "Low-Margin Tour Group Block"
          },
          {
            "v": "pass",
            "t": "Decline the discounted custom terms; protect ADR and offer fair standard group packages",
            "dBrand": 2,
            "chainIdx": 3,
            "ok": true,
            "ch": "Ch 4.d (Sales)",
            "recT": "Low-Margin Tour Group Block",
            "recI": "Rate integrity protects RevPAR, service quality, and GOP."
          }
        ]
      },
      {
        "id": "purpGap",
        "type": "opt",
        "label": "4. Purpose vs. Upsell Quotas",
        "desc": "Associates feel reduced to room-upgrade quotas instead of genuine hospitality.",
        "opts": [
          {
            "v": "kpi",
            "t": "Send a pep-talk email about smiling more",
            "dBrand": -3,
            "ok": false,
            "ch": "Ch 2 (Purpose)",
            "recI": "Emails feel hollow when daily briefings only push upsell numbers.",
            "recT": "Purpose vs. Upsell Quotas"
          },
          {
            "v": "poster",
            "t": "Add stricter daily upsell penalties",
            "dBrand": -1,
            "ok": false,
            "ch": "Ch 2 (Purpose)",
            "recI": "Policing turns warm hosts into pushy salespeople.",
            "recT": "Purpose vs. Upsell Quotas"
          },
          {
            "v": "trans",
            "t": "Cut bureaucratic checklists and celebrate authentic guest-delight stories every morning",
            "dBrand": 2,
            "dQual": 3,
            "ok": true,
            "ch": "Ch 2 (Purpose)",
            "recI": "Reconnecting daily craft to guest joy reignites true hospitality.",
            "recT": "Purpose vs. Upsell Quotas"
          }
        ]
      },
      {
        "id": "dash",
        "type": "opt",
        "label": "5. Rival Poaching Star Leaders",
        "desc": "A rival chain offered a 35% hike to your Executive Chef and Front Office Manager.",
        "opts": [
          {
            "v": "many",
            "t": "Secretly match the 35% hike for just those two",
            "dTax": 5,
            "ok": false,
            "ch": "Ch 2 & 4 (Retention & Purpose)",
            "recI": "Secret counter-offers break fairness and spark more demands.",
            "recT": "Rival Poaching Star Leaders"
          },
          {
            "v": "both",
            "t": "Let them walk without asking why rivals are targeting your team",
            "dTax": 2,
            "ok": false,
            "ch": "Ch 2 & 4 (Retention & Purpose)",
            "recI": "Ignoring retention signals risks losing your core culture.",
            "recT": "Rival Poaching Star Leaders"
          },
          {
            "v": "one",
            "t": "Have an honest career-growth conversation while building a strong Sous-Chef & Deputy Manager bench",
            "dTax": -4,
            "ok": true,
            "ch": "Ch 2 & 4 (Retention & Purpose)",
            "recI": "Career pathways and bench strength protect the property long-term.",
            "recT": "Rival Poaching Star Leaders"
          }
        ]
      },
      {
        "id": "purpHire",
        "type": "opt",
        "label": "6. Refreshing Guest Experiences",
        "desc": "Repeat corporate guests say dining menus and check-in feel dated.",
        "opts": [
          {
            "v": "hire",
            "t": "Wait until next year's brand renovation cycle",
            "dQual": -4,
            "dTax": 3,
            "ok": false,
            "ch": "Ch 2 (Purpose)",
            "recI": "Waiting loses loyal repeat guests to fresher rivals.",
            "recT": "Refreshing Guest Experiences"
          },
          {
            "v": "prob",
            "t": "Copy a competitor's menu without involving your Chef",
            "dTax": 2,
            "ok": false,
            "ch": "Ch 2 (Purpose)",
            "recI": "Copied concepts lack soul and culinary pride.",
            "recT": "Refreshing Guest Experiences"
          },
          {
            "v": "pass",
            "t": "Co-create seasonal culinary refreshes and effortless digital check-in with your team this month",
            "dQual": 4,
            "dBrand": 3,
            "ok": true,
            "ch": "Ch 2 (Purpose)",
            "recI": "Continuous guest delight drives repeat stays and premium ADR.",
            "recT": "Refreshing Guest Experiences"
          }
        ]
      }
    ],
    "monkGood": "You protected genuine hospitality and rate integrity over empty occupancy, my friend.",
    "monkBad": "When a hotel trades warmth and standards for quick volume, my friend, guests feel the difference immediately."
  },
  {
    "wk": 3,
    "focus": "Strategy & Promo",
    "kicker": "Act I: See the Mirror • Week 3 of 10 • Strategy, Focus & Promotion",
    "title": "Strategic Choices & A Key Promotion",
    "lead": "Week 3. Peak growth is exposing property silos. Revenue & Sales promised early check-ins and custom wedding setups that Rooms and F&B cannot deliver on time. A luxury brand-standards audit is 30 days away, HVAC/chiller preventive maintenance was skipped, and two department heads are protecting their turf.",
    "whispers": [
      {
        "role": "DIRECTOR OF ROOMS",
        "img": "cxo_production.jpg",
        "txt": "“Sales promised 10 AM check-ins for 40 rooms without checking departure schedules. Now guests are waiting in the lobby!”"
      },
      {
        "role": "DIRECTOR OF REVENUE (RevPAR)",
        "img": "cxo_sales.jpg",
        "txt": "“We closed a massive corporate conference! If Housekeeping and F&B can't turn rooms fast enough, that's an operations issue.”"
      },
      {
        "role": "CHIEF ENGINEER",
        "img": "cxo_quality.jpg",
        "txt": "“Chiller and kitchen exhaust maintenance was deferred last month. If it fails during Saturday's 500-guest wedding, we have a disaster.”"
      }
    ],
    "levers": [
      {
        "id": "orders",
        "type": "slider",
        "label": "1. Weekly Room & Banquet Bookings",
        "desc": "How many room-block & banquet commitments do you accept this week? Stay within Property Capacity to protect 5-star service.",
        "min": 3,
        "max": 10,
        "val": 6,
        "unit": " Orders"
      },
      {
        "id": "lines",
        "type": "opt",
        "label": "2. Sales vs. Property Ops Clash",
        "desc": "Sales over-promised early check-ins and setups without checking capacity.",
        "opts": [
          {
            "v": "all",
            "t": "Tell both heads to communicate better",
            "dTax": 6,
            "ok": false,
            "ch": "Ch 3 (Strategy)",
            "recT": "Sales vs. Property Ops Clash",
            "recI": "Verbal reminders don't fix conflicting incentives."
          },
          {
            "v": "cut1",
            "t": "Personally sign off on every group check-in time",
            "dWs": 3,
            "dTax": -1,
            "ok": false,
            "ch": "Ch 3 (Strategy)",
            "recI": "Centralizing approvals traps the GM in daily fire drills.",
            "recT": "Sales vs. Property Ops Clash"
          },
          {
            "v": "focus",
            "t": "Align Sales, Rooms, and F&B on live property capacity and shared Guest-Satisfaction scorecards",
            "dWs": 10,
            "dTax": -6,
            "ok": true,
            "ch": "Ch 3 (Saying NO)",
            "recT": "Sales vs. Property Ops Clash",
            "recI": "Shared truth and shared metrics end lobby chaos permanently."
          }
        ]
      },
      {
        "id": "promo",
        "type": "opt",
        "label": "3. Brand-Standards Audit Crunch",
        "desc": "Audit readiness is behind across Housekeeping and F&B.",
        "opts": [
          {
            "v": "tenure",
            "t": "Pull supervisors off guest floors for a 2-week audit cram",
            "dTax": 5,
            "dQual": -4,
            "lagWk": 5,
            "lagQual": -5,
            "chainIdx": 2,
            "ok": false,
            "ch": "Ch 4.c (Promotion)",
            "recT": "Brand-Standards Audit Crunch",
            "recI": "Cramming hurts live guest service and repeats every audit."
          },
          {
            "v": "acting",
            "t": "Hire an external auditor for a cosmetic pre-check only",
            "dTax": 2,
            "lagWk": 5,
            "lagQual": -2,
            "chainIdx": 2,
            "ok": false,
            "ch": "Ch 4.c (Promotion)",
            "recI": "Cosmetic checks never build genuine service consistency.",
            "recT": "Brand-Standards Audit Crunch"
          },
          {
            "v": "ready",
            "t": "Build simple daily 5-minute quality checks into normal shift handovers",
            "dTax": -5,
            "dQual": 4,
            "lagWk": 5,
            "lagQual": 5,
            "chainIdx": 2,
            "ok": true,
            "ch": "Ch 4.c (Promotion)",
            "recT": "Brand-Standards Audit Crunch",
            "recI": "Daily habits make luxury audits effortless."
          }
        ]
      },
      {
        "id": "strat",
        "type": "opt",
        "label": "4. Preventive HVAC & Kitchen Maintenance",
        "desc": "Chillers and kitchen equipment have shown minor faults.",
        "opts": [
          {
            "v": "wide",
            "t": "Defer maintenance until off-season to protect monthly GOP",
            "dTax": 4,
            "ok": false,
            "ch": "Ch 3 (Strategy)",
            "recI": "Mid-wedding AC failure ruins reputations and triggers refunds.",
            "recT": "Preventive HVAC & Kitchen Maintenance"
          },
          {
            "v": "three",
            "t": "Wait for a breakdown and call emergency contractors",
            "dTax": 1,
            "ok": false,
            "ch": "Ch 3 (Strategy)",
            "recI": "Emergency repairs cost more and disrupt live guests.",
            "recT": "Preventive HVAC & Kitchen Maintenance"
          },
          {
            "v": "choice",
            "t": "Approve preventive engineering maintenance now with clear uptime ownership",
            "dTax": -4,
            "dBrand": 5,
            "ok": true,
            "ch": "Ch 3 (Strategy)",
            "recI": "Proactive care prevents guest-facing disasters.",
            "recT": "Preventive HVAC & Kitchen Maintenance"
          }
        ]
      },
      {
        "id": "filter",
        "type": "opt",
        "label": "5. Department Turf Wars",
        "desc": "F&B and Banquet teams refuse to share service staff during peak surges.",
        "opts": [
          {
            "v": "run",
            "t": "Keep teams strictly separate to avoid conflict",
            "dWs": -5,
            "ok": false,
            "ch": "Ch 2 (Purpose Filter)",
            "recI": "Silos waste payroll while guests wait for service.",
            "recT": "Department Turf Wars"
          },
          {
            "v": "ext",
            "t": "Force staff transfers without preparing department leads",
            "dWs": -2,
            "ok": false,
            "ch": "Ch 2 (Purpose Filter)",
            "recI": "Abrupt transfers create resentment on the floor.",
            "recT": "Department Turf Wars"
          },
          {
            "v": "defer",
            "t": "Cross-train and reward one-property teamwork during peak events",
            "dWs": 5,
            "ok": true,
            "ch": "Ch 2 (Purpose Filter)",
            "recI": "Unified teams handle surges effortlessly.",
            "recT": "Department Turf Wars"
          }
        ]
      },
      {
        "id": "stopList",
        "type": "opt",
        "label": "6. Guest Review Response Loop",
        "desc": "Online reviews flag slow room-service delivery times.",
        "opts": [
          {
            "v": "push",
            "t": "Ignore online reviews—you can't please everyone",
            "dTax": 4,
            "dWs": -4,
            "ok": false,
            "ch": "Ch 3 (Strategy)",
            "recI": "Ignoring public feedback kills organic bookings and ADR.",
            "recT": "Guest Review Response Loop"
          },
          {
            "v": "rank",
            "t": "Penalize servers for every slow order",
            "dTax": 2,
            "dWs": -2,
            "ok": false,
            "ch": "Ch 3 (Strategy)",
            "recI": "Fear-based penalties hurt warmth without fixing kitchen bottlenecks.",
            "recT": "Guest Review Response Loop"
          },
          {
            "v": "cut",
            "t": "Set a clear 25-minute room-service standard with streamlined kitchen-to-floor handoffs",
            "dTax": -3,
            "dWs": 5,
            "ok": true,
            "ch": "Ch 3 (Strategy)",
            "recI": "Fixing the root cause turns critics into 5-star advocates.",
            "recT": "Guest Review Response Loop"
          }
        ]
      }
    ],
    "monkGood": "Silos dissolved because every team united around the guest, my friend—effortless service is born of quiet systems.",
    "monkBad": "When hotel departments guard their own walls, my friend, the guest feels every crack."
  },
  {
    "wk": 4,
    "focus": "Ownership & Chain",
    "kicker": "Act II: Fix the Engine • Week 4 of 10 • Quality, Cash Flow & Trust",
    "title": "Defects, Silos & Culture Before Structure",
    "lead": "Week 4. Your renovated wing and grand ballroom are open (+20% capacity), but growing pains arrive. Two major MICE/corporate accounts delayed ₹12 Cr in event settlements by 45 days, tightening cash flow. Meanwhile, a billing error overcharged a VIP wedding family, and heads want to redraw the org chart.",
    "whispers": [
      {
        "role": "DIRECTOR OF FINANCE",
        "img": "cxo_cfo.jpg",
        "txt": "“Two major MICE accounts delayed ₹12 Cr in payments by 45 days. Slash room rates for fast cash or freeze staff training until cash stabilizes.”"
      },
      {
        "role": "DIRECTOR OF ROOMS",
        "img": "cxo_production.jpg",
        "txt": "“A folio billing error hit a VIP wedding family. Let's add a manual 3-manager signature gate on every checkout bill.”"
      },
      {
        "role": "DIRECTOR OF REVENUE (RevPAR)",
        "img": "cxo_sales.jpg",
        "txt": "“The VIP family is upset. Promise them a full revised invoice and refund by tonight—even if Finance hasn't reconciled banquets yet.”"
      }
    ],
    "levers": [
      {
        "id": "orders",
        "type": "slider",
        "label": "1. Weekly Room & Banquet Bookings",
        "desc": "How many room-block & banquet commitments do you accept this week? Stay within Property Capacity to protect 5-star service.",
        "min": 3,
        "max": 10,
        "val": 6,
        "unit": " Orders"
      },
      {
        "id": "rework",
        "type": "opt",
        "label": "2. VIP Folio Billing Error",
        "desc": "A banquet-to-front-desk posting error overcharged a VIP family.",
        "opts": [
          {
            "v": "patch",
            "t": "Add a 3-manager manual sign-off gate on every guest checkout",
            "dQual": -5,
            "dBrand": -5,
            "chainIdx": 4,
            "ok": false,
            "ch": "Ch 4.e (Delivery)",
            "recT": "VIP Folio Billing Error",
            "recI": "Slow checkout gates frustrate every departing guest."
          },
          {
            "v": "inspect",
            "t": "Blame the night auditor and issue a quiet adjustment",
            "dTax": 4,
            "dQual": 1,
            "chainIdx": 4,
            "ok": false,
            "ch": "Ch 4.e (Delivery)",
            "recI": "Blaming individuals leaves the broken posting workflow intact.",
            "recT": "VIP Folio Billing Error"
          },
          {
            "v": "root",
            "t": "Fix the POS-to-PMS integration root cause and empower front-desk leads with automated checks",
            "invCost": 2.5,
            "dQual": 7,
            "dBrand": 5,
            "chainIdx": 4,
            "ok": true,
            "ch": "Ch 4.e (Delivery)",
            "recT": "VIP Folio Billing Error",
            "recI": "Fixing the system prevents errors while keeping checkouts seamless."
          }
        ]
      },
      {
        "id": "role",
        "type": "opt",
        "label": "3. MICE & Corporate Receivable Crunch",
        "desc": "₹12 Cr in corporate/event receivables is delayed 45 days.",
        "opts": [
          {
            "v": "arb",
            "t": "Slash room rates across OTAs to pull immediate cash in",
            "dTax": 6,
            "ok": false,
            "ch": "Ch 6 (Silos)",
            "recT": "MICE & Corporate Receivable Crunch",
            "recI": "Panic discounting destroys brand positioning and RevPAR."
          },
          {
            "v": "comm",
            "t": "Freeze staff training and property upkeep while personally chasing accounts",
            "dTax": 3,
            "dWs": -3,
            "ok": false,
            "ch": "Ch 6 (Silos)",
            "recI": "Freezing standards erodes the luxury experience guests pay for.",
            "recT": "MICE & Corporate Receivable Crunch"
          },
          {
            "v": "rep",
            "t": "Enforce clear advance-deposit terms, automate corporate follow-ups, and protect staff training",
            "dTax": -8,
            "ok": true,
            "ch": "Ch 4.h (CEO's Rep)",
            "recT": "MICE & Corporate Receivable Crunch",
            "recI": "Disciplined credit terms protect cash without hurting service."
          }
        ]
      },
      {
        "id": "cult",
        "type": "opt",
        "label": "4. VIP Refund & Resolution Commitment",
        "desc": "The family wants a firm time for their corrected settlement.",
        "opts": [
          {
            "v": "reorg",
            "t": "Promise tonight to calm them down, even if reconciliation isn't ready",
            "dTax": 4,
            "ok": false,
            "ch": "Ch 8 (Financial Discipline)",
            "recI": "Broken promises turn a small error into a viral complaint.",
            "recT": "VIP Refund & Resolution Commitment"
          },
          {
            "v": "pilot",
            "t": "Give a vague timeline depending on Finance workload",
            "dTax": 2,
            "ok": false,
            "ch": "Ch 8 (Financial Discipline)",
            "recI": "Vague answers escalate frustration.",
            "recT": "VIP Refund & Resolution Commitment"
          },
          {
            "v": "cult",
            "t": "Commit to an exact time verified with Finance and update the family proactively",
            "dQual": 5,
            "dTax": -4,
            "ok": true,
            "ch": "Ch 8 (Financial Discipline)",
            "recI": "Honest, graceful recovery often creates your most loyal guests.",
            "recT": "VIP Refund & Resolution Commitment"
          }
        ]
      },
      {
        "id": "promise",
        "type": "opt",
        "label": "5. Culture Before Org-Chart Shuffling",
        "desc": "Heads propose redrawing reporting lines to stop cross-team blame.",
        "opts": [
          {
            "v": "fast",
            "t": "Redraw the org chart immediately under one Director of Ops",
            "dBrand": -6,
            "chainIdx": 5,
            "ok": false,
            "ch": "Ch 4.f (Brand)",
            "recI": "Reorganizing boxes without fixing habits just moves the friction.",
            "recT": "Culture Before Org-Chart Shuffling"
          },
          {
            "v": "vague",
            "t": "Add dotted-line matrix reporting across all outlets",
            "dBrand": -2,
            "chainIdx": 5,
            "ok": false,
            "ch": "Ch 4.f (Brand)",
            "recI": "Matrix lines slow decisions during live service.",
            "recT": "Culture Before Org-Chart Shuffling"
          },
          {
            "v": "honest",
            "t": "Fix shared ownership habits and clear service SLAs first before touching the org chart",
            "dBrand": 6,
            "chainIdx": 5,
            "ok": true,
            "ch": "Ch 4.f (Brand)",
            "recI": "Culture and clarity solve what restructuring never can.",
            "recT": "Culture Before Org-Chart Shuffling"
          }
        ]
      },
      {
        "id": "cultFirst",
        "type": "opt",
        "label": "6. Scaling the New Wing & Ballroom",
        "desc": "Teams want to book maximum weddings and conferences immediately.",
        "opts": [
          {
            "v": "redraw",
            "t": "Book 100% of every slot on Day 1",
            "dTax": 3,
            "dQual": -3,
            "ok": false,
            "ch": "Ch 6 (Ownership)",
            "recI": "Overloading new spaces before service teams settle causes visible slips.",
            "recT": "Scaling the New Wing & Ballroom"
          },
          {
            "v": "matrix",
            "t": "Keep the new ballroom under-booked out of caution",
            "dTax": 4,
            "ok": false,
            "ch": "Ch 6 (Ownership)",
            "recI": "Under-utilizing prime space wastes fixed capital.",
            "recT": "Scaling the New Wing & Ballroom"
          },
          {
            "v": "habits",
            "t": "Scale bookings in disciplined phases matched to verified housekeeping & kitchen readiness",
            "dTax": -3,
            "dQual": 4,
            "ok": true,
            "ch": "Ch 6 (Ownership)",
            "recI": "Disciplined growth compounds both GOP and 5-star ratings.",
            "recT": "Scaling the New Wing & Ballroom"
          }
        ]
      }
    ],
    "monkGood": "Even under cash and VIP pressure, my friend, you protected grace, honesty, and root-cause discipline.",
    "monkBad": "Shortcuts under pressure feel like relief today, my friend, yet they linger in guest memory for years."
  },
  {
    "wk": 5,
    "focus": "Reflection Space & Listening",
    "kicker": "Act II: Fix the Engine • Week 5 of 10 • Reflection Space, Voice & Compliance",
    "title": "Packed Calendars, Red Tape & Deep Listening",
    "lead": "Week 5. Mid-season checkpoint. Department heads are working 14-hour days, yet strategic initiatives—direct-booking loyalty, signature culinary concepts, and asset renewal—keep slipping. A brilliant Executive Chef refuses to delegate menu prep, creating a bottleneck for 35 kitchen staff.",
    "whispers": [
      {
        "role": "DIRECTOR OF TALENT & CULTURE",
        "img": "cxo_hr.jpg",
        "txt": "“Our Executive Chef approves every minor purchase and prep list personally. The kitchen stalls whenever they take a day off.”"
      },
      {
        "role": "DIRECTOR OF ROOMS",
        "img": "cxo_production.jpg",
        "txt": "“Our 3-hour weekly executive meeting is spent reading occupancy reports aloud—zero time for guest-experience innovation.”"
      },
      {
        "role": "DIRECTOR OF FINANCE",
        "img": "cxo_cfo.jpg",
        "txt": "“Hospitality craft workshops haven't shown immediate RevPAR lift. Should we trim them for the rest of the season?”"
      }
    ],
    "levers": [
      {
        "id": "orders",
        "type": "slider",
        "label": "1. Weekly Room & Banquet Bookings",
        "desc": "How many room-block & banquet commitments do you accept this week? Stay within Property Capacity to protect 5-star service.",
        "min": 3,
        "max": 10,
        "val": 6,
        "unit": " Orders"
      },
      {
        "id": "calCut",
        "type": "opt",
        "label": "2. Bottleneck Executive Chef",
        "desc": "Your star Chef refuses to delegate routine kitchen & ordering decisions.",
        "opts": [
          {
            "v": "keep",
            "t": "Praise their perfectionism and let them run every detail",
            "dWs": -6,
            "lagWk": 8,
            "lagBrand": -8,
            "ok": false,
            "ch": "Ch 9 (Phase 3)",
            "recT": "Bottleneck Executive Chef",
            "recI": "Heroic control caps culinary growth at one person's hours."
          },
          {
            "v": "cut20",
            "t": "Take away their authority abruptly without coaching",
            "dWs": 5,
            "ok": false,
            "ch": "Ch 9 (Phase 3)",
            "recI": "Abrupt interference demotivates creative leaders.",
            "recT": "Bottleneck Executive Chef"
          },
          {
            "v": "cut50",
            "t": "Coach the Chef to delegate clearly and develop two Sous-Chefs with defined authority",
            "dWs": 20,
            "lagWk": 8,
            "lagBrand": 6,
            "ok": true,
            "ch": "Ch 9 (Reflection Space (Project Reflection Space))",
            "recT": "Bottleneck Executive Chef",
            "recI": "Growing second-line culinary leaders multiplies kitchen excellence."
          }
        ]
      },
      {
        "id": "listen",
        "type": "opt",
        "label": "3. 3-Hour Weekly Executive Meetings",
        "desc": "Leaders spend 3 hours reading routine occupancy & F&B numbers aloud.",
        "opts": [
          {
            "v": "down",
            "t": "Keep the 3-hour meeting so everyone stays informed",
            "dQual": -4,
            "ok": false,
            "ch": "Ch 5 (Listening)",
            "recI": "Status-reading meetings steal hours from guests and strategy.",
            "recT": "3-Hour Weekly Executive Meetings"
          },
          {
            "v": "qa",
            "t": "Cancel executive alignment meetings",
            "dQual": -1,
            "ok": false,
            "ch": "Ch 5 (Listening)",
            "recI": "Eliminating alignment creates operational surprises.",
            "recT": "3-Hour Weekly Executive Meetings"
          },
          {
            "v": "gen",
            "t": "Move routine metrics to a 1-page pre-read; use meetings strictly for decisions & guest innovation",
            "dQual": 7,
            "dBrand": 4,
            "ok": true,
            "ch": "Ch 5 (4 Levels of Listening)",
            "recI": "Reclaiming meeting time unlocks reflection space and sharper execution.",
            "recT": "3-Hour Weekly Executive Meetings"
          }
        ]
      },
      {
        "id": "silences",
        "type": "opt",
        "label": "4. Service-Craft Training Budget",
        "desc": "Finance questions the short-term ROI of ongoing staff training.",
        "opts": [
          {
            "v": "top",
            "t": "Cut training for the season to boost monthly GOP",
            "dQual": -4,
            "ok": false,
            "ch": "Intro (3 Silences)",
            "recI": "Cutting training erodes service polish and online ratings.",
            "recT": "Service-Craft Training Budget"
          },
          {
            "v": "box",
            "t": "Spend the budget on an unfocused party",
            "dQual": -1,
            "ok": false,
            "ch": "Intro (3 Silences)",
            "recI": "Unfocused spending fails to elevate guest craft.",
            "recT": "Service-Craft Training Budget"
          },
          {
            "v": "sense",
            "t": "Protect focused hospitality-craft training tied directly to guest satisfaction and repeat stays",
            "dQual": 6,
            "ok": true,
            "ch": "Ch 9 (Sensing Journey)",
            "recI": "Consistent craft investment compounds ADR and loyalty.",
            "recT": "Service-Craft Training Budget"
          }
        ]
      },
      {
        "id": "rules",
        "type": "opt",
        "label": "5. Protecting Strategic Reflection Space",
        "desc": "Long-term brand positioning keeps getting crowded out by daily floor issues.",
        "opts": [
          {
            "v": "keep",
            "t": "Wait until off-season to think about strategy",
            "dTax": 5,
            "ok": false,
            "ch": "Ch 8 (Standards & Compliance)",
            "recI": "Postponing strategy lets sharper competitors steal market share.",
            "recT": "Protecting Strategic Reflection Space"
          },
          {
            "v": "three",
            "t": "Outsource brand strategy entirely to an agency",
            "dTax": -1,
            "ok": false,
            "ch": "Ch 8 (Standards & Compliance)",
            "recI": "Outsourced ideas rarely live on the floor without internal ownership.",
            "recT": "Protecting Strategic Reflection Space"
          },
          {
            "v": "retire",
            "t": "Institutionalize a monthly half-day Leadership Reflection Forum with zero floor interruptions",
            "dTax": -6,
            "ok": true,
            "ch": "Ch 8 (Standards & Compliance)",
            "recI": "Dedicated reflection turns busy managers into visionary hoteliers.",
            "recT": "Protecting Strategic Reflection Space"
          }
        ]
      },
      {
        "id": "regen",
        "type": "opt",
        "label": "6. Direct-Booking Loyalty Program",
        "desc": "Repeat guests want direct-booking perks, but nobody owns the program.",
        "opts": [
          {
            "v": "cut10",
            "t": "Leave it to OTAs—they bring the volume anyway",
            "dQual": -6,
            "dBrand": -4,
            "ok": false,
            "ch": "Intro (Reinventing Management)",
            "recI": "Over-reliance on OTAs drains 18–22% in commissions forever.",
            "recT": "Direct-Booking Loyalty Program"
          },
          {
            "v": "freeze",
            "t": "Form a 15-person committee with no launch date",
            "dQual": -3,
            "dTax": 2,
            "ok": false,
            "ch": "Intro (Reinventing Management)",
            "recI": "Committees talk while OTA commissions keep climbing.",
            "recT": "Direct-Booking Loyalty Program"
          },
          {
            "v": "source",
            "t": "Assign a clear owner with a simple, rewarding direct-booking guest recognition cadence",
            "dQual": 5,
            "dBrand": 3,
            "ok": true,
            "ch": "Intro (Reinventing Management)",
            "recI": "Direct loyalty boosts margins and owns the guest relationship.",
            "recT": "Direct-Booking Loyalty Program"
          }
        ]
      }
    ],
    "monkGood": "Halfway through the season, my friend, you reclaimed stillness and grew hospitality leaders rather than bottlenecks.",
    "monkBad": "Endless motion in the lobby disguises itself as dedication, my friend, while starving the property's future."
  },
  {
    "wk": 6,
    "focus": "Assumptions & Black Swan",
    "kicker": "Act II: Fix the Engine • Week 6 of 10 • Retention, Attrition & Supplier Shock",
    "title": "Challenging Assumptions & A Sudden Supplier Shock",
    "lead": "Week 6. External shock! A key linen, gourmet-F&B & logistics supplier defaults right before a sold-out wedding weekend, threatening 30% of guest operations. Simultaneously, a rival luxury hotel launches a 20% OTA flash-sale war.",
    "whispers": [
      {
        "role": "CHIEF ENGINEER & PROCUREMENT",
        "img": "cxo_supply.jpg",
        "txt": "“Our primary linen and specialty F&B vendor just defaulted! Without an emergency backup, weekend banquets and rooms are at risk.”"
      },
      {
        "role": "DIRECTOR OF REVENUE (RevPAR)",
        "img": "cxo_sales.jpg",
        "txt": "“Our top rival just slashed OTA rates by 20% for the entire month. Should we match their flash sale?”"
      },
      {
        "role": "DIRECTOR OF FINANCE",
        "img": "cxo_cfo.jpg",
        "txt": "“Emergency local sourcing will cost ₹3 Cr extra this week. Let's trim banquet inclusions instead.”"
      }
    ],
    "levers": [
      {
        "id": "orders",
        "type": "slider",
        "label": "1. Weekly Room & Banquet Bookings",
        "desc": "How many room-block & banquet commitments do you accept this week? Stay within Property Capacity to protect 5-star service.",
        "min": 3,
        "max": 10,
        "val": 6,
        "unit": " Orders"
      },
      {
        "id": "audit",
        "type": "opt",
        "label": "2. Critical Supplier Default Before Sold-Out Weekend",
        "desc": "Primary linen & gourmet vendor defaulted before major weddings.",
        "opts": [
          {
            "v": "skip",
            "t": "Quietly trim banquet menus and delay room refreshes",
            "dBrand": -4,
            "ok": false,
            "ch": "Ch 4 & 8 (Value-Linked Rewards)",
            "recI": "Cutting visible guest promises ruins weddings and sparks public backlash.",
            "recT": "Critical Supplier Default Before Sold-Out Weekend"
          },
          {
            "v": "desk",
            "t": "Blame the supplier to the wedding hosts",
            "dBrand": 1,
            "ok": false,
            "ch": "Ch 4 & 8 (Value-Linked Rewards)",
            "recI": "Excuses never save a family's milestone celebration.",
            "recT": "Critical Supplier Default Before Sold-Out Weekend"
          },
          {
            "v": "audit",
            "t": "Activate vetted backup suppliers immediately and build dual-vendor resilience for critical guest items",
            "dBrand": 6,
            "dWs": 6,
            "ok": true,
            "ch": "Ch 4 & 8 (Value-Linked Rewards)",
            "recI": "Honoring every guest promise builds legendary word-of-mouth.",
            "recT": "Critical Supplier Default Before Sold-Out Weekend"
          }
        ]
      },
      {
        "id": "reflect",
        "type": "opt",
        "label": "3. Rival's 20% OTA Flash-Sale War",
        "desc": "A competitor slashed room rates by 20% across online travel agencies.",
        "opts": [
          {
            "v": "zero",
            "t": "Match the 20% OTA cut immediately",
            "dWs": -4,
            "ok": false,
            "ch": "Ch 5 (Strategic Reflection)",
            "recI": "Rate wars destroy GOP and cheapen your luxury brand.",
            "recT": "Rival's 20% OTA Flash-Sale War"
          },
          {
            "v": "half",
            "t": "Run heavy discount banners without upgrading the experience",
            "dWs": 3,
            "ok": false,
            "ch": "Ch 5 (Strategic Reflection)",
            "recI": "Discounting trains guests never to pay full rate.",
            "recT": "Rival's 20% OTA Flash-Sale War"
          },
          {
            "v": "two",
            "t": "Hold ADR firm; offer value-added direct-booking experiences (spa/dining credit) backed by 5-star reviews",
            "dWs": 14,
            "ok": true,
            "ch": "Ch 5 (Strategic Reflection)",
            "recI": "Value-led positioning protects both ADR and brand prestige.",
            "recT": "Rival's 20% OTA Flash-Sale War"
          }
        ]
      },
      {
        "id": "kpi",
        "type": "opt",
        "label": "4. Supplier & Artisan Partnerships",
        "desc": "Local suppliers treat the hotel transactionally due to late payments.",
        "opts": [
          {
            "v": "dept",
            "t": "Squeeze vendors harder on price every renewal",
            "dTax": 5,
            "ok": false,
            "ch": "Ch 7 & 10 (Bench Strength)",
            "recI": "Squeezing partners leads to lower quality and sudden defaults.",
            "recT": "Supplier & Artisan Partnerships"
          },
          {
            "v": "mix",
            "t": "Switch to the cheapest vendor every month",
            "dTax": 1,
            "ok": false,
            "ch": "Ch 7 & 10 (Bench Strength)",
            "recI": "Constant switching ruins culinary and linen consistency.",
            "recT": "Supplier & Artisan Partnerships"
          },
          {
            "v": "shared",
            "t": "Build long-term supplier partnerships with clear quality standards and timely payments",
            "dTax": -7,
            "ok": true,
            "ch": "Ch 7 & 10 (Bench Strength)",
            "recI": "Loyal partners rescue you first during peak crises.",
            "recT": "Supplier & Artisan Partnerships"
          }
        ]
      },
      {
        "id": "eco",
        "type": "opt",
        "label": "5. Calm Communication Under Stress",
        "desc": "Staff are anxious about the supply disruption and rival flash sale.",
        "opts": [
          {
            "v": "ego",
            "t": "Hide the challenge until it passes",
            "dQual": -4,
            "ok": false,
            "ch": "Ch 8 (Ego vs Eco)",
            "recI": "Rumors spread faster than truth in a hotel.",
            "recT": "Calm Communication Under Stress"
          },
          {
            "v": "swap",
            "t": "Hold tense blame sessions with procurement",
            "dQual": -2,
            "dTax": 3,
            "ok": false,
            "ch": "Ch 7 (Ecosystem)",
            "recI": "Blame destroys morale right when you need teamwork most.",
            "recT": "Calm Communication Under Stress"
          },
          {
            "v": "eco",
            "t": "Brief teams calmly with clear continuity plans and confidence in your brand",
            "dQual": 5,
            "dBrand": 4,
            "ok": true,
            "ch": "Ch 7 & 8 (Ecosystem Leadership)",
            "recI": "Calm, transparent leadership keeps the floor poised and warm.",
            "recT": "Calm Communication Under Stress"
          }
        ]
      },
      {
        "id": "assump",
        "type": "opt",
        "label": "6. Protecting Service Standards Under Stress",
        "desc": "Outlet managers ask to reduce turndown and welcome rituals this week.",
        "opts": [
          {
            "v": "keep",
            "t": "Drop signature hospitality touches to save effort",
            "dBrand": -4,
            "ok": false,
            "ch": "Ch 5 (Reflection)",
            "recI": "Dropping signature touches erodes what makes your brand special.",
            "recT": "Protecting Service Standards Under Stress"
          },
          {
            "v": "survey",
            "t": "Close the specialty restaurant mid-week",
            "dWs": -2,
            "ok": false,
            "ch": "Ch 5 (Reflection)",
            "recI": "Unexpected closures disappoint paying guests.",
            "recT": "Protecting Service Standards Under Stress"
          },
          {
            "v": "challenge",
            "t": "Protect signature guest rituals while streamlining behind-the-scenes prep",
            "dBrand": 4,
            "dWs": 4,
            "ok": true,
            "ch": "Ch 5 (Reflection)",
            "recI": "Uncompromising guest standards build lasting loyalty.",
            "recT": "Protecting Service Standards Under Stress"
          }
        ]
      }
    ],
    "monkGood": "Even in a supply and rate storm, my friend, your property stayed gracious, kept every promise, and defended its brand.",
    "monkBad": "Storms reveal where operations were fragile, my friend—let this shock build deeper resilience."
  },
  {
    "wk": 7,
    "focus": "Leadership Creates",
    "kicker": "Act III: Scale & Disrupt • Week 7 of 10 • AI Disruption & Leaders at Every Level",
    "title": "Scaling Reliability & Adapting to Market Shifts",
    "lead": "Week 7. Your portfolio is scaling (+25% capacity) and hospitality is evolving fast. AI-powered dynamic pricing, seamless mobile check-in, and smart housekeeping dispatch are cutting turnaround time by 40%. Meanwhile, you must extend zero-follow-up ownership two levels down to frontline associates.",
    "whispers": [
      {
        "role": "DIGITAL & GUEST TECH HEAD",
        "img": "cxo_rd.jpg",
        "txt": "“Smart housekeeping dispatch and AI revenue pricing are cutting turnaround time by 40%. Should we modernize now or keep manual boards?”"
      },
      {
        "role": "DIRECTOR OF ROOMS",
        "img": "cxo_production.jpg",
        "txt": "“Department heads are aligned now, but frontline associates still wait for supervisors to chase every guest request.”"
      },
      {
        "role": "DIRECTOR OF TALENT & CULTURE",
        "img": "cxo_hr.jpg",
        "txt": "“With 25% more keys, we need next-tier Duty Managers and Outlet Leads ready—not just one GM carrying everything.”"
      }
    ],
    "levers": [
      {
        "id": "orders",
        "type": "slider",
        "label": "1. Weekly Room & Banquet Bookings",
        "desc": "How many room-block & banquet commitments do you accept this week? Stay within Property Capacity to protect 5-star service.",
        "min": 3,
        "max": 10,
        "val": 7,
        "unit": " Orders"
      },
      {
        "id": "cert",
        "type": "opt",
        "label": "2. AI Pricing & Smart Guest Tech",
        "desc": "Smart dispatch and AI pricing cut operational lag by 40%.",
        "opts": [
          {
            "v": "inf",
            "t": "Keep manual clipboards—hospitality shouldn't use tech",
            "dTax": 5,
            "ok": false,
            "ch": "Ch 6 & 8 (Zero-Follow-Up Culture)",
            "recI": "Rejecting smart back-of-house tech leaves staff buried in friction.",
            "recT": "AI Pricing & Smart Guest Tech"
          },
          {
            "v": "audit",
            "t": "Replace human front-desk welcomes completely with kiosks",
            "dTax": 2,
            "ok": false,
            "ch": "Ch 6 & 8 (Zero-Follow-Up Culture)",
            "recI": "Removing human warmth kills luxury hospitality.",
            "recT": "AI Pricing & Smart Guest Tech"
          },
          {
            "v": "nfr",
            "t": "Adopt smart back-of-house tech so associates spend less time on admin and more time delighting guests",
            "dTax": -8,
            "ok": true,
            "ch": "Ch 6 & 8 (Scaling Zero-Follow-Up)",
            "recI": "High-tech behind the scenes enables high-touch in front of guests.",
            "recT": "AI Pricing & Smart Guest Tech"
          }
        ]
      },
      {
        "id": "disrupt",
        "type": "opt",
        "label": "3. Extending Ownership Two Levels Down",
        "desc": "Frontline staff still wait for supervisors to chase guest requests.",
        "opts": [
          {
            "v": "wait",
            "t": "Have supervisors check every associate hourly",
            "dBrand": -4,
            "lagWk": 9,
            "lagBrand": -8,
            "ok": false,
            "ch": "Ch 7 (Paradigm Disruption)",
            "recI": "Hourly checking recreates the Chase Machine.",
            "recT": "Extending Ownership Two Levels Down"
          },
          {
            "v": "study",
            "t": "Post a strict memo demanding faster service",
            "dBrand": -1,
            "lagWk": 9,
            "lagBrand": -3,
            "ok": false,
            "ch": "Ch 7 (Paradigm Disruption)",
            "recI": "Memos never build true service ownership.",
            "recT": "Extending Ownership Two Levels Down"
          },
          {
            "v": "v2",
            "t": "Empower frontline associates with clear service standards and instant guest-recovery authority",
            "invCost": 3,
            "dBrand": 7,
            "dQual": 5,
            "lagWk": 9,
            "lagBrand": 10,
            "ok": true,
            "ch": "Ch 7 (Paradigm Disruption)",
            "recT": "Extending Ownership Two Levels Down",
            "recI": "Empowered associates create magical moments without chasing."
          }
        ]
      },
      {
        "id": "dev",
        "type": "opt",
        "label": "4. Building Next-Tier Hotel Leaders",
        "desc": "Growth requires new Duty Managers and Outlet Heads.",
        "opts": [
          {
            "v": "hero",
            "t": "Promote purely by length of service",
            "dQual": -4,
            "ok": false,
            "ch": "Ch 7 (Leaders)",
            "recI": "Tenure alone does not build inspiring hospitality leaders.",
            "recT": "Building Next-Tier Hotel Leaders"
          },
          {
            "v": "ext",
            "t": "Hire all managers externally to save coaching time",
            "dQual": 1,
            "ok": false,
            "ch": "Ch 7 (KASH)",
            "recI": "Ignoring internal stars drives up hospitality attrition.",
            "recT": "Building Next-Tier Hotel Leaders"
          },
          {
            "v": "kash",
            "t": "Identify high-ownership associates and mentor them into Duty Manager roles with clear guardrails",
            "dQual": 6,
            "ok": true,
            "ch": "Ch 7 (KASH)",
            "recI": "Internal pipelines preserve your warm service DNA at scale.",
            "recT": "Building Next-Tier Hotel Leaders"
          }
        ]
      },
      {
        "id": "std",
        "type": "opt",
        "label": "5. Seamless Experience Across Every Touchpoint",
        "desc": "Rooms and Dining shine, but Valet, Spa, and Concierge feel uneven.",
        "opts": [
          {
            "v": "ge",
            "t": "Focus only on Rooms—that's 70% of revenue",
            "dBrand": -3,
            "ok": false,
            "ch": "Ch 8 (Non-Negotiables)",
            "recI": "A single clumsy touchpoint stains the entire stay.",
            "recT": "Seamless Experience Across Every Touchpoint"
          },
          {
            "v": "sales",
            "t": "Outsource Valet and Spa with zero quality oversight",
            "dBrand": 1,
            "ok": false,
            "ch": "Ch 8 (Non-Negotiables)",
            "recI": "Disconnected contractors break the luxury illusion.",
            "recT": "Seamless Experience Across Every Touchpoint"
          },
          {
            "v": "wc",
            "t": "Set unified zero-follow-up standards across Valet, Front Desk, Rooms, F&B, and Spa",
            "dBrand": 5,
            "ok": true,
            "ch": "Ch 8 (4 Non-Negotiables)",
            "recI": "End-to-end grace turns guests into vocal brand ambassadors.",
            "recT": "Seamless Experience Across Every Touchpoint"
          }
        ]
      },
      {
        "id": "cannibal",
        "type": "opt",
        "label": "6. Curated Local & Sustainable Experiences",
        "desc": "Modern travelers crave authentic local culture and eco-conscious stays.",
        "opts": [
          {
            "v": "protect",
            "t": "Stick to generic international buffet standards",
            "dBrand": -5,
            "ok": false,
            "ch": "Ch 7 (Leadership Creates)",
            "recI": "Generic stays feel forgettable and face price competition.",
            "recT": "Curated Local & Sustainable Experiences"
          },
          {
            "v": "niche",
            "t": "Add a token local dish without storytelling",
            "dBrand": -2,
            "ok": false,
            "ch": "Ch 7 (Leadership Creates)",
            "recI": "Half-hearted touches rarely move guest perception.",
            "recT": "Curated Local & Sustainable Experiences"
          },
          {
            "v": "disrupt",
            "t": "Launch signature local culinary & heritage experiences that command premium ADR",
            "dBrand": 5,
            "dQual": 4,
            "ok": true,
            "ch": "Ch 7 (Leadership Creates)",
            "recI": "Authentic differentiation builds pricing power and media buzz.",
            "recT": "Curated Local & Sustainable Experiences"
          }
        ]
      }
    ],
    "monkGood": "You blended smart technology with warm human hospitality, my friend, and grew leaders across every floor.",
    "monkBad": "Yesterday's routines cannot carry tomorrow's scale, my friend; clinging to old habits invites irrelevance."
  },
  {
    "wk": 8,
    "focus": "Cultural Attrition",
    "kicker": "Act III: Scale & Disrupt • Week 8 of 10 • Rival Product, Culture & Reflection",
    "title": "Market Rumours & A Brilliant Solo-Player",
    "lead": "Week 8. High-growth inflection point. Prestigious hospitality awards and brand ratings are approaching. A wealthy promoter offers ₹15 Cr in guaranteed events—but asks you to bend local noise/safety rules and bump booked wedding guests. Meanwhile, a veteran Banquet Manager resists digital event systems.",
    "whispers": [
      {
        "role": "OWNING COMPANY / BOARD",
        "img": "cxo_board.jpg",
        "txt": "“A prominent event promoter offered ₹15 Cr in annual bookings if we bump two smaller weddings and stretch late-night safety limits.”"
      },
      {
        "role": "DIRECTOR OF TALENT & CULTURE",
        "img": "cxo_hr.jpg",
        "txt": "“Our veteran Banquet Manager is deeply loyal, but actively blocks our new digital BEO system.”"
      },
      {
        "role": "DIRECTOR OF ROOMS",
        "img": "cxo_production.jpg",
        "txt": "“Associate burnout is creeping up after 7 busy weeks. Should we invest in staff wellbeing and balanced rosters?”"
      }
    ],
    "levers": [
      {
        "id": "orders",
        "type": "slider",
        "label": "1. Weekly Room & Banquet Bookings",
        "desc": "How many room-block & banquet commitments do you accept this week? Stay within Property Capacity to protect 5-star service.",
        "min": 3,
        "max": 10,
        "val": 7,
        "unit": " Orders"
      },
      {
        "id": "attrit",
        "type": "opt",
        "label": "2. Lucrative Event Offer with Ethical Strings",
        "desc": "₹15 Cr booking offer contingent on bumping committed guests and bending safety rules.",
        "opts": [
          {
            "v": "keep",
            "t": "Accept it quietly—₹15 Cr is too big to turn down",
            "dTax": 6,
            "dQual": -5,
            "ok": false,
            "ch": "Ch 10 (Cultural Attrition)",
            "recT": "Lucrative Event Offer with Ethical Strings",
            "recI": "Bumping committed weddings and bending safety destroys brand trust forever."
          },
          {
            "v": "warn",
            "t": "Find a loophole to quietly bump one smaller wedding",
            "dTax": 3,
            "dQual": -2,
            "ok": false,
            "ch": "Ch 10 (Cultural Attrition)",
            "recI": "Quiet betrayals still go viral and corrupt culture.",
            "recT": "Lucrative Event Offer with Ethical Strings"
          },
          {
            "v": "letgo",
            "t": "Decline bumping or bending safety; offer compliant dates and transparent luxury event terms",
            "dTax": -5,
            "dQual": 7,
            "ok": true,
            "ch": "Ch 10 (Cultural Attrition)",
            "recT": "Lucrative Event Offer with Ethical Strings",
            "recI": "Integrity protects your brand, license, and team pride."
          }
        ]
      },
      {
        "id": "wsHold",
        "type": "opt",
        "label": "3. Veteran Manager Resisting Digital BEOs",
        "desc": "A respected long-serving manager blocks digital event workflows.",
        "opts": [
          {
            "v": "drop",
            "t": "Let them keep handwritten notebooks forever",
            "dWs": -10,
            "ok": false,
            "ch": "Ch 5 (Reflection)",
            "recI": "Permanent exceptions cause cross-department banquet mistakes.",
            "recT": "Veteran Manager Resisting Digital BEOs"
          },
          {
            "v": "trim",
            "t": "Dismiss them abruptly without honoring their loyalty",
            "dWs": -3,
            "ok": false,
            "ch": "Ch 5 (Reflection)",
            "recI": "Harsh exits damage trust across the entire property.",
            "recT": "Veteran Manager Resisting Digital BEOs"
          },
          {
            "v": "keep",
            "t": "Engage them with respect, provide hands-on coaching, and set a clear 30-day transition timeline",
            "dWs": 10,
            "ok": true,
            "ch": "Ch 5 (Reflection)",
            "recI": "Dignity plus accountability brings veterans aboard smoothly.",
            "recT": "Veteran Manager Resisting Digital BEOs"
          }
        ]
      },
      {
        "id": "push",
        "type": "opt",
        "label": "4. Staff Wellbeing & Balanced Rosters",
        "desc": "High occupancy has stretched associate work-life balance.",
        "opts": [
          {
            "v": "disc",
            "t": "Push through—hospitality is supposed to be exhausting",
            "dBrand": -6,
            "ok": false,
            "ch": "Ch 4.g (Future & Innovation)",
            "recI": "Burned-out staff cannot deliver genuine warmth; attrition spikes.",
            "recT": "Staff Wellbeing & Balanced Rosters"
          },
          {
            "v": "promo",
            "t": "Offer a one-time snack box instead of fixing rosters",
            "dBrand": -2,
            "ok": false,
            "ch": "Ch 4.g (Future & Innovation)",
            "recI": "Token gestures never solve chronic fatigue.",
            "recT": "Staff Wellbeing & Balanced Rosters"
          },
          {
            "v": "val",
            "t": "Invest in fair rosters, staff dining quality, and wellbeing programs",
            "dBrand": 6,
            "ok": true,
            "ch": "Ch 4.g (Future & Innovation)",
            "recI": "Caring for your associates directly elevates guest care.",
            "recT": "Staff Wellbeing & Balanced Rosters"
          }
        ]
      },
      {
        "id": "comm",
        "type": "opt",
        "label": "5. Balanced Ownership Governance",
        "desc": "Owners want clearer visibility beyond monthly GOP.",
        "opts": [
          {
            "v": "hide",
            "t": "Share only monthly GOP so meetings stay short",
            "dTax": 4,
            "ok": false,
            "ch": "Ch 6 (Ownership)",
            "recI": "Financial-only updates hide guest-rating and asset risks.",
            "recT": "Balanced Ownership Governance"
          },
          {
            "v": "email",
            "t": "Send a 90-page raw PMS data dump",
            "dTax": 1,
            "ok": false,
            "ch": "Ch 6 (Ownership)",
            "recI": "Data overload hides real strategic choices.",
            "recT": "Balanced Ownership Governance"
          },
          {
            "v": "open",
            "t": "Present a balanced dashboard: RevPAR/GOP, Guest Satisfaction, Staff Retention, and Asset Health",
            "dTax": -4,
            "ok": true,
            "ch": "Ch 6 (Ownership)",
            "recI": "Balanced reporting builds deep owner confidence.",
            "recT": "Balanced Ownership Governance"
          }
        ]
      },
      {
        "id": "rotate",
        "type": "opt",
        "label": "6. Eco-Luxury & Sustainability",
        "desc": "Single-use plastics, water, and energy costs are climbing.",
        "opts": [
          {
            "v": "deep",
            "t": "Ignore sustainability—focus purely on occupancy",
            "dTax": 3,
            "ok": false,
            "ch": "Ch 4 (The Competency Chain)",
            "recI": "Wasteful operations raise costs and alienate modern travelers.",
            "recT": "Eco-Luxury & Sustainability"
          },
          {
            "v": "shadow",
            "t": "Put green cards in rooms without changing operations",
            "dTax": 1,
            "ok": false,
            "ch": "Ch 4 (The Competency Chain)",
            "recI": "Greenwashing erodes guest trust.",
            "recT": "Eco-Luxury & Sustainability"
          },
          {
            "v": "cross",
            "t": "Launch a measurable green-hotel program (zero single-use plastic, smart energy, food-waste tracking)",
            "dTax": -3,
            "dQual": 5,
            "ok": true,
            "ch": "Ch 4 (The Competency Chain)",
            "recI": "Authentic sustainability cuts costs and attracts premium guests.",
            "recT": "Eco-Luxury & Sustainability"
          }
        ]
      }
    ],
    "monkGood": "Integrity and genuine care for both guests and associates shone brightly this week, my friend.",
    "monkBad": "Small compromises on integrity or care echo through every review, my friend."
  },
  {
    "wk": 9,
    "focus": "Market Shock",
    "kicker": "Act IV: Sustaining Excellence • Week 9 of 10 • Standards Under Fire & Key Client Risk",
    "title": "The Rival Launches — Board Pressure Peaks",
    "lead": "Week 9. Peak pressure! Your expanded property hits maximum capacity, but a sudden travel slowdown rumor and a rival's 35% discount blitz rattle the market. Owners push for record quarterly GOP by overbooking to 110% and pausing property upkeep.",
    "whispers": [
      {
        "role": "OWNING COMPANY / BOARD",
        "img": "cxo_board.jpg",
        "txt": "“We need record quarterly GOP. Pause asset upkeep and overbook rooms and banquets to 110% capacity.”"
      },
      {
        "role": "DIRECTOR OF REVENUE (RevPAR)",
        "img": "cxo_sales.jpg",
        "txt": "“Rivals are running 35% off flash deals across every OTA. Should we slash rates to protect occupancy?”"
      },
      {
        "role": "DIRECTOR OF ROOMS",
        "img": "cxo_production.jpg",
        "txt": "“Overbooking to 110% means walking confirmed guests to other hotels—our 5-star rating will crash.”"
      }
    ],
    "levers": [
      {
        "id": "orders",
        "type": "slider",
        "label": "1. Weekly Room & Banquet Bookings",
        "desc": "How many room-block & banquet commitments do you accept this week? Stay within Property Capacity to protect 5-star service.",
        "min": 3,
        "max": 10,
        "val": 7,
        "unit": " Orders"
      },
      {
        "id": "nfrHold",
        "type": "opt",
        "label": "2. Owner Pressure to Overbook (110% Capacity)",
        "desc": "Owners urge overbooking beyond real room & banquet capacity.",
        "opts": [
          {
            "v": "relax",
            "t": "Overbook to 110% to maximize short-term GOP",
            "dTax": 8,
            "ok": false,
            "ch": "Ch 8 (Non-Negotiables)",
            "recI": "Walking confirmed guests triggers fury and crashes online ratings.",
            "recT": "Owner Pressure to Overbook (110% Capacity)"
          },
          {
            "v": "twice",
            "t": "Quietly overbook to 105% as a compromise",
            "dTax": 3,
            "ok": false,
            "ch": "Ch 8 (Non-Negotiables)",
            "recI": "Even small overbooking creates stressful lobby scenes.",
            "recT": "Owner Pressure to Overbook (110% Capacity)"
          },
          {
            "v": "hold",
            "t": "Present the math clearly to Owners: protect service capacity to maximize sustainable RevPAR and ratings",
            "dTax": -5,
            "ok": true,
            "ch": "Ch 8 (4 Non-Negotiables)",
            "recI": "Courageous, data-backed leadership protects both brand and profit.",
            "recT": "Owner Pressure to Overbook (110% Capacity)"
          }
        ]
      },
      {
        "id": "stance",
        "type": "opt",
        "label": "3. Rival's 35% Flash-Sale Blitz",
        "desc": "Competitors slashed rates by 35%.",
        "opts": [
          {
            "v": "old",
            "t": "Match the 35% cut across all channels",
            "dBrand": -10,
            "ok": false,
            "ch": "Ch 3 (Incumbent Trap)",
            "recI": "Deep discounting destroys ADR and takes years to recover.",
            "recT": "Rival's 35% Flash-Sale Blitz"
          },
          {
            "v": "mid",
            "t": "Attack rival properties in promotional copy",
            "dBrand": -4,
            "ok": false,
            "ch": "Ch 3 (Incumbent Trap)",
            "recI": "Negative attacks cheapen a luxury brand.",
            "recT": "Rival's 35% Flash-Sale Blitz"
          },
          {
            "v": "v2",
            "t": "Stay anchored on verified 5-star experiences, direct-guest packages, and loyal corporate partnerships",
            "dBrand": 10,
            "ok": true,
            "ch": "Ch 3 (Strategic Renewal)",
            "recI": "Disciplined positioning attracts high-value guests.",
            "recT": "Rival's 35% Flash-Sale Blitz"
          }
        ]
      },
      {
        "id": "board",
        "type": "opt",
        "label": "4. Protecting Asset & Property Upkeep",
        "desc": "Finance suggests pausing upkeep for one quarter.",
        "opts": [
          {
            "v": "busy",
            "t": "Pause all upkeep to pad quarterly GOP",
            "dWs": -5,
            "ok": false,
            "ch": "Ch 3 & 4.d (Client Concentration)",
            "recI": "Tired rooms and worn lobbies erode luxury positioning fast.",
            "recT": "Protecting Asset & Property Upkeep"
          },
          {
            "v": "dept",
            "t": "Approve every renovation wish without ROI review",
            "dWs": -2,
            "ok": false,
            "ch": "Ch 3 & 4.d (Client Concentration)",
            "recI": "Unfiltered spending strains cash flow.",
            "recT": "Protecting Asset & Property Upkeep"
          },
          {
            "v": "clear",
            "t": "Protect guest-facing upkeep while trimming behind-the-scenes administrative waste",
            "dWs": 5,
            "ok": true,
            "ch": "Ch 3 & 4.d (Client Concentration)",
            "recI": "Smart discipline keeps the property gleaming without waste.",
            "recT": "Protecting Asset & Property Upkeep"
          }
        ]
      },
      {
        "id": "auth",
        "type": "opt",
        "label": "5. Compliance & Safety Readiness",
        "desc": "Updated fire, food-safety, and tourism norms take effect next quarter.",
        "opts": [
          {
            "v": "ceo",
            "t": "Wait for inspections before updating standards",
            "dTax": 5,
            "ok": false,
            "ch": "Ch 4.h (CEO's Rep)",
            "recI": "Last-minute scrambles risk penalties and closures.",
            "recT": "Compliance & Safety Readiness"
          },
          {
            "v": "vp",
            "t": "Do the bare minimum to pass paperwork",
            "dTax": 2,
            "ok": false,
            "ch": "Ch 4.h (CEO's Rep)",
            "recI": "Bare-minimum safety puts guests at risk.",
            "recT": "Compliance & Safety Readiness"
          },
          {
            "v": "rep",
            "t": "Proactively exceed food-safety and fire standards ahead of inspections",
            "dTax": -4,
            "dQual": 4,
            "ok": true,
            "ch": "Ch 10 (Decentralized)",
            "recI": "Leading on safety protects guests and brand equity.",
            "recT": "Compliance & Safety Readiness"
          }
        ]
      },
      {
        "id": "phase90",
        "type": "opt",
        "label": "6. Keeping Property Leaders Calm",
        "desc": "Market jitters and owner pressure have managers tense.",
        "opts": [
          {
            "v": "all5",
            "t": "Hold daily emergency war-room calls until quarter-end",
            "dTax": 5,
            "dWs": -5,
            "ok": false,
            "ch": "Ch 9 (Build)",
            "recI": "Constant panic spreads straight onto the guest floor.",
            "recT": "Keeping Property Leaders Calm"
          },
          {
            "v": "consult",
            "t": "Absorb every crisis decision yourself",
            "dTax": 3,
            "dWs": -2,
            "ok": false,
            "ch": "Ch 9 (Build)",
            "recI": "Solo heroics burn out the GM and weaken team resilience.",
            "recT": "Keeping Property Leaders Calm"
          },
          {
            "v": "sequence",
            "t": "Anchor teams on calm grace, clear priorities, and disciplined weekly execution",
            "dTax": -3,
            "dWs": 5,
            "ok": true,
            "ch": "Ch 9 (Build)",
            "recI": "A calm GM keeps the entire hotel serene under peak pressure.",
            "recT": "Keeping Property Leaders Calm"
          }
        ]
      }
    ],
    "monkGood": "Under peak owner and market pressure, my friend, your poise held the center and protected every guest promise.",
    "monkBad": "When pressure peaks, panic bargains with brand standards, my friend—remember that luxury is built on calm consistency."
  },
  {
    "wk": 10,
    "focus": "Sustaining Greatness",
    "kicker": "Act IV: Sustaining Excellence • Week 10 of 10 • Partner Reliability & Lasting Continuity",
    "title": "Ecosystem Co-Creation & Never Arriving",
    "lead": "Week 10. The final week—and the defining test of your legacy. You are invited to take a 3-week international hospitality study tour. Will your hotel deliver effortless 5-star experiences without your daily presence, or will old chasing habits return the moment you board the plane?",
    "whispers": [
      {
        "role": "DIRECTOR OF ROOMS",
        "img": "cxo_production.jpg",
        "txt": "“Our department heads are ready to run the property smoothly—just confirm if you want daily 2-hour approval calls during your tour.”"
      },
      {
        "role": "OWNING COMPANY / BOARD",
        "img": "cxo_board.jpg",
        "txt": "“As we plan our 5-year vision, should we sign 5 new properties rapidly or expand only as our GM and leadership bench is ready?”"
      },
      {
        "role": "DIRECTOR OF TALENT & CULTURE",
        "img": "cxo_hr.jpg",
        "txt": "“How do we codify our zero-follow-up hospitality culture so every future associate lives it?”"
      }
    ],
    "levers": [
      {
        "id": "orders",
        "type": "slider",
        "label": "1. Weekly Room & Banquet Bookings",
        "desc": "How many room-block & banquet commitments do you accept this week? Stay within Property Capacity to protect 5-star service.",
        "min": 3,
        "max": 10,
        "val": 8,
        "unit": " Orders"
      },
      {
        "id": "eco",
        "type": "opt",
        "label": "2. The 3-Week Study Tour Test",
        "desc": "You step away for 3 weeks—how should the property run?",
        "opts": [
          {
            "v": "int",
            "t": "Stay on daily 2-hour approval calls for every operational issue",
            "dBrand": -3,
            "chainIdx": 6,
            "ok": false,
            "ch": "Ch 7 & 8 (Zero-Follow-Up Excellence)",
            "recI": "If the hotel needs you daily, you built dependency—not a great property.",
            "recT": "The 3-Week Study Tour Test"
          },
          {
            "v": "sla",
            "t": "Cancel the tour until occupancy slows down",
            "dBrand": 1,
            "chainIdx": 6,
            "ok": false,
            "ch": "Ch 7 & 8 (Zero-Follow-Up Excellence)",
            "recI": "Waiting for 'slow' means you never trust your leadership bench.",
            "recT": "The 3-Week Study Tour Test"
          },
          {
            "v": "nfre",
            "t": "Empower your Directors and Duty Managers with clear boundaries; review only strategic exceptions",
            "dBrand": 8,
            "chainIdx": 6,
            "ok": true,
            "ch": "Ch 7 & 8 (Zero-Follow-Up Excellence)",
            "recI": "A hotel that shines in your absence is the ultimate proof of leadership.",
            "recT": "The 3-Week Study Tour Test"
          }
        ]
      },
      {
        "id": "proto",
        "type": "opt",
        "label": "3. Codifying Hospitality Culture",
        "desc": "How do you make effortless ownership outlast this season?",
        "opts": [
          {
            "v": "stat",
            "t": "Assume great habits will continue naturally",
            "dQual": -4,
            "ok": false,
            "ch": "Ch 9 (Phase 12)",
            "recI": "Uncodified habits fade quickly in high-turnover hospitality.",
            "recT": "Codifying Hospitality Culture"
          },
          {
            "v": "ann",
            "t": "Hang framed service slogans in back-of-house corridors",
            "dQual": 1,
            "ok": false,
            "ch": "Ch 9 (Phase 12)",
            "recI": "Wall slogans without daily reinforcement fade into the wallpaper.",
            "recT": "Codifying Hospitality Culture"
          },
          {
            "v": "iter",
            "t": "Embed your High-Performance Hospitality Playbook into hiring, onboarding, daily standups, and reviews",
            "dQual": 6,
            "ok": true,
            "ch": "Ch 9 (Prototyping)",
            "recI": "Systematized culture makes 5-star excellence self-sustaining.",
            "recT": "Codifying Hospitality Culture"
          }
        ]
      },
      {
        "id": "sub",
        "type": "opt",
        "label": "4. Five-Year Portfolio Vision",
        "desc": "Owners ask how to scale over the next 5 years.",
        "opts": [
          {
            "v": "none",
            "t": "Open 5 new hotels rapidly before systems and leaders are ready",
            "dTax": 4,
            "ok": false,
            "ch": "Ch 10 (Long Game)",
            "recI": "Premature expansion dilutes service quality at 5× scale.",
            "recT": "Five-Year Portfolio Vision"
          },
          {
            "v": "cap",
            "t": "Stay a single property forever out of fear",
            "dTax": 1,
            "ok": false,
            "ch": "Ch 10 (Long Game)",
            "recI": "Avoiding healthy growth limits your team's career paths.",
            "recT": "Five-Year Portfolio Vision"
          },
          {
            "v": "stop",
            "t": "Scale with discipline: replicate proven hospitality & ownership systems only where leadership bench is ready",
            "dTax": -5,
            "ok": true,
            "ch": "Ch 10 (Sustaining)",
            "recI": "System-led growth builds an iconic hospitality brand.",
            "recT": "Five-Year Portfolio Vision"
          }
        ]
      },
      {
        "id": "succ",
        "type": "opt",
        "label": "5. Ecosystem & Community Legacy",
        "desc": "How does your hotel engage with the local destination and community?",
        "opts": [
          {
            "v": "one",
            "t": "Focus strictly on your own property's GOP",
            "dWs": -5,
            "ok": false,
            "ch": "Ch 10 (Decentralized)",
            "recI": "Isolated hotels miss the soul of true hospitality.",
            "recT": "Ecosystem & Community Legacy"
          },
          {
            "v": "dep",
            "t": "Run one annual charity dinner for PR",
            "dWs": 1,
            "ok": false,
            "ch": "Ch 10 (Decentralized)",
            "recI": "One-off PR never builds genuine community trust.",
            "recT": "Ecosystem & Community Legacy"
          },
          {
            "v": "pipe",
            "t": "Support local artisans, train youth in hospitality skills, and champion sustainable tourism",
            "dWs": 6,
            "ok": true,
            "ch": "Ch 10 (Sustaining)",
            "recI": "Ecosystem leadership compounds community goodwill, talent inflow, and legacy.",
            "recT": "Ecosystem & Community Legacy"
          }
        ]
      },
      {
        "id": "ecoLegacy",
        "type": "opt",
        "label": "6. Personal Leadership Renewal",
        "desc": "As the season closes, how do you sustain your own clarity as MD/GM?",
        "opts": [
          {
            "v": "guard",
            "t": "Dive straight back into daily lobby firefighting on Monday",
            "dBrand": -2,
            "ok": false,
            "ch": "Ch 8 & 10 (Ecosystem Legacy)",
            "recI": "Skipping reflection invites old busyness right back.",
            "recT": "Personal Leadership Renewal"
          },
          {
            "v": "charge",
            "t": "Disengage completely from strategic stewardship",
            "dBrand": 0,
            "ok": false,
            "ch": "Ch 8 & 10 (Ecosystem Legacy)",
            "recI": "Abdicating direction leaves the brand rudderless.",
            "recT": "Personal Leadership Renewal"
          },
          {
            "v": "share",
            "t": "Protect recurring quarterly reflection days to audit busyness, renew vision, and coach leaders",
            "dBrand": 5,
            "dQual": 4,
            "ok": true,
            "ch": "Ch 8 & 10 (Ecosystem Legacy)",
            "recI": "Sustained personal stillness is the heart of legendary hospitality.",
            "recT": "Personal Leadership Renewal"
          }
        ]
      }
    ],
    "monkGood": "Ten weeks of grace, integrity, and calm ownership, my friend—you have built a landmark of hospitality that thrives beyond any single person.",
    "monkBad": "Even in the closing week, my friend, the mirror is generous: the moment you choose clarity over busyness, true hospitality begins."
  }
];
