const WEEKS_BFSI = [
  {
    "wk": 1,
    "focus": "Week 1 Kickoff",
    "kicker": "Act I: See the Mirror • Week 1 of 10 • Kickoff & Rising Demand",
    "title": "Strong Demand, Tight Deadlines",
    "lead": "<p>Monday, Week 1. You are the CEO.</p><p>Demand is healthy. Your company is busy, perhaps too busy. Like many companies, it runs on reminders.</p><p>Your Chief Operating Officer spends half the week chasing overdue commitments and wants to hire coordinators now. A flagship project starts soon, and it has no Lead Engineer. Meetings run long, and they end without owners.</p><p>What you decide today becomes the operating tone.</p>",
    "whispers": [
      {
        "who": "CHIEF OPERATING OFFICER",
        "txt": "“I lose half my week to chasing. Give me two coordinators and I can get back to running production.”"
      },
      {
        "who": "HEAD OF BANKING & GROWTH",
        "txt": "“Demand has not looked this good all year. Book it now. We have always found a way to deliver.”"
      },
      {
        "who": "CHIEF RISK & COMPLIANCE OFFICER",
        "txt": "“A wrong Lead Engineer hurts us for months. An empty chair at kickoff hurts us on day one, and the client is watching.”"
      }
    ],
    "levers": [
      {
        "id": "orders",
        "type": "slider",
        "label": "1. Weekly Loan / Deal Disbursals",
        "desc": "How many institutional deals or loan disbursals do you commit to close this week? Stay within Credit & Ops Capacity to protect asset quality.",
        "min": 2,
        "max": 10,
        "val": 7,
        "unit": " Orders"
      },
      {
        "id": "coords",
        "type": "opt",
        "label": "2. Follow-Up Support",
        "desc": "Credit & Operations asks for coordinators to track overdue commitments.",
        "opts": [
          {
            "v": "no",
            "t": "Decline coordinators and institute direct owner accountability for every commitment",
            "dTax": -7,
            "ok": true,
            "ch": "Ch 1 & 8 (Zero-Follow-Up Culture)",
            "recT": "Eliminated Accountability Tax",
            "recI": "This is the first step to No Follow-Up Required (Zero-Follow-Up Culture): owners keep their own promises, and capacity returns to delivery."
          },
          {
            "v": "one",
            "t": "One coordinator for 30 days while owners reset commitments",
            "dTax": 3,
            "ok": false,
            "ch": "Ch 1 (Chase Machine)",
            "recT": "Hired 1 Temporary Coordinator",
            "recI": "A temporary chaser tells owners that someone else will remember. Follow-up rises."
          },
          {
            "v": "yes",
            "t": "Two coordinators to track commitments daily and protect dates",
            "dTax": 10,
            "ok": false,
            "ch": "Ch 1 (Chase Machine)",
            "recT": "Hired 2 Coordinators",
            "recI": "Two full-time chasers make late commitments normal. The Chase Machine grows and eats capacity."
          }
        ]
      },
      {
        "id": "hire",
        "type": "opt",
        "label": "3. Urgent Engineering Hire",
        "desc": "A key project needs a Lead Engineer before kickoff.",
        "opts": [
          {
            "v": "fast",
            "t": "Hire the available candidate now so kickoff starts on time",
            "lagWk": 3,
            "lagQual": -12,
            "lagBrand": -5,
            "chainIdx": 0,
            "ok": false,
            "ch": "Ch 4.a (Recruitment)",
            "recT": "Hired Available Fast (W1)",
            "recI": "The chair is filled today. The skill gap surfaces in Week 3 as weaker quality and credibility."
          },
          {
            "v": "contract",
            "t": "Use a short-term contractor to lead until the right hire joins",
            "lagWk": 3,
            "lagQual": -4,
            "chainIdx": 0,
            "ok": false,
            "ch": "Ch 4.a (Recruitment)",
            "recT": "Used Short-Term Contractor (W1)",
            "recI": "The bridge holds for kickoff, but the handover costs you quality in Week 3."
          },
          {
            "v": "rigor",
            "t": "Assign interim senior oversight for kickoff while completing rigorous candidate selection",
            "invCost": 2,
            "lagWk": 3,
            "lagQual": 10,
            "chainIdx": 0,
            "ok": true,
            "ch": "Ch 4.a (Recruitment)",
            "recT": "Followed Rigorous Selection Process",
            "recI": "Proper selection costs money and patience now. The right engineer lifts quality from Week 3."
          }
        ]
      },
      {
        "id": "meet",
        "type": "opt",
        "label": "4. Executive Meeting Design",
        "desc": "Weekly meetings currently run long with no clear owners.",
        "opts": [
          {
            "v": "vis",
            "t": "Run structured status reviews so every leader stays aligned on facts",
            "dWs": -6,
            "ok": false,
            "ch": "Ch 1 (Meetings)",
            "recI": "Everyone is informed and little is decided. Leadership time disappears."
          },
          {
            "v": "short",
            "t": "Cap each status meeting at 45 minutes with a strict agenda",
            "dWs": -2,
            "ok": false,
            "ch": "Ch 1 (Meetings)",
            "recI": "Shorter status meetings still produce status. Calendars stay crowded."
          },
          {
            "v": "dec",
            "t": "Shift status reporting to concise written updates and reserve meetings strictly for decisions",
            "dWs": 6,
            "dTax": -4,
            "ok": true,
            "ch": "Ch 1 (Decision Meetings)",
            "recI": "Meetings now end in decisions with owners. Leadership time opens up and fewer things need chasing."
          }
        ]
      },
      {
        "id": "mirror",
        "type": "opt",
        "label": "5. Rolling Out Standards",
        "desc": "How do you introduce higher reliability to your VPs?",
        "opts": [
          {
            "v": "memo",
            "t": "Publish a crisp reliability charter with clear accountability metrics",
            "dBrand": -2,
            "lagWk": 2,
            "lagQual": -2,
            "ok": false,
            "ch": "Ch 8 (CEO Mirror)",
            "recI": "A memo asks for what conduct has not yet shown. Credibility slips, and quality follows in Week 2."
          },
          {
            "v": "hr",
            "t": "Have HR train all managers in reliability, starting this month",
            "dBrand": 1,
            "ok": false,
            "ch": "Ch 8 (CEO Mirror)",
            "recI": "A workshop raises awareness a little. Managers still watch what you do."
          },
          {
            "v": "model",
            "t": "Lead by example—demonstrate the standard yourself before demanding it",
            "dBrand": 4,
            "ok": true,
            "ch": "Ch 8 (CEO Mirror)",
            "recI": "People copy the leader who keeps their word first. Credibility rises."
          }
        ]
      },
      {
        "id": "ceoAudit",
        "type": "opt",
        "label": "6. Personal CEO Busyness Audit",
        "desc": "Your calendar shows 70% urgent operational approvals and barely 10% strategic work.",
        "opts": [
          {
            "v": "stay",
            "t": "Stay hands-on in daily approvals so nothing slips during peak demand",
            "dTax": 4,
            "dWs": -5,
            "ok": false,
            "ch": "Ch 1 (The BUSYness Mirror)",
            "recI": "When the CEO approves every detail, the organization stops owning decisions and follow-up climbs."
          },
          {
            "v": "ea",
            "t": "Hire an executive assistant to filter emails and track approvals faster",
            "dTax": 2,
            "dWs": -2,
            "ok": false,
            "ch": "Ch 1 (The BUSYness Mirror)",
            "recI": "Filtering busywork faster still leaves the underlying approval bottleneck intact."
          },
          {
            "v": "delegate",
            "t": "Delegate routine approvals with clear guardrails and reclaim strategic hours",
            "dTax": -3,
            "dWs": 6,
            "ok": true,
            "ch": "Ch 1 (The BUSYness Mirror)",
            "recI": "Stepping out of routine approvals breaks the CEO bottleneck and expands reflection space."
          }
        ]
      }
    ],
    "monkGood": "When a leader keeps a promise before writing a memo, people learn from the conduct, not the command. Which promise of yours is your team watching today?",
    "monkBad": "When urgency chooses for you, you do not cure the leak; you build a monument to it. Where in your company is someone paid to remind others of their word?"
  },
  {
    "wk": 2,
    "focus": "Purpose & Friction",
    "kicker": "Act I: See the Mirror • Week 2 of 10 • Purpose, Fit & Talent Pressure",
    "title": "New Hires, Purpose Gap & A Tempting Bid",
    "lead": "<p>Week 2. Demand is climbing, and so is the temptation to say yes to everything.</p><p>New hires are arriving and Credit & Operations wants them on live work after one day. Sales has a huge low-margin custom bid on the table, purpose is fading into dry KPIs on the floor, and a rival just offered a 35% hike to poach two of your best delivery leads.</p><p>What you protect this week shapes your culture for the rest of the quarter.</p>",
    "whispers": [
      {
        "who": "HEAD OF BANKING & GROWTH",
        "txt": "“It is the biggest order of the quarter. Sign it. Our people always rise to a challenge.”"
      },
      {
        "who": "CHIEF FINANCIAL OFFICER",
        "txt": "“Demand is strong this week. Pushing order intake up spreads our fixed costs—just watch what happens to expenses if we miss deliveries.”"
      },
      {
        "who": "CHIEF OPERATING OFFICER",
        "txt": "“We are short-handed today. Give new hires one day of orientation and they start earning tomorrow. They learn fastest on the job.”"
      }
    ],
    "levers": [
      {
        "id": "orders",
        "type": "slider",
        "label": "1. Weekly Loan / Deal Disbursals",
        "desc": "How many institutional deals or loan disbursals do you commit to close this week? Stay within Credit & Ops Capacity to protect asset quality.",
        "min": 3,
        "max": 10,
        "val": 6,
        "unit": " Orders"
      },
      {
        "id": "train",
        "type": "opt",
        "label": "2. New-Hire Onboarding",
        "desc": "How are new hires integrated into the team?",
        "opts": [
          {
            "v": "short",
            "t": "One day of orientation, then learn on live work with the team",
            "dQual": -6,
            "lagWk": 4,
            "lagQual": -6,
            "lagBrand": -2,
            "chainIdx": 1,
            "ok": false,
            "ch": "Ch 4.b (Training)",
            "recT": "1-Day Orientation Only",
            "recI": "New hires copy whatever they see, shortcuts included. Quality drops now and again in Week 4."
          },
          {
            "v": "buddy",
            "t": "Shadow a senior colleague for three days before starting",
            "dQual": -1,
            "lagWk": 4,
            "lagQual": -2,
            "chainIdx": 1,
            "ok": false,
            "ch": "Ch 4.b (Training)",
            "recI": "Three days of shadowing passes on habits, good and bad. Quality still slips."
          },
          {
            "v": "rigor",
            "t": "Place new hires on supervised deliverables during structured onboarding before independent ownership",
            "invCost": 2.5,
            "dQual": 7,
            "lagWk": 4,
            "lagQual": 5,
            "chainIdx": 1,
            "ok": true,
            "ch": "Ch 4.b (Training)",
            "recT": "Structured Onboarding Coaching",
            "recI": "Training costs money and time now, and repays you in quality now and again in Week 4."
          }
        ]
      },
      {
        "id": "bid",
        "type": "opt",
        "label": "3. Low-Margin Custom Bid",
        "desc": "A large order outside your standard capability.",
        "opts": [
          {
            "v": "sign",
            "t": "Accept it: bank the revenue and solve delivery as it comes",
            "dBrand": -8,
            "lagWk": 4,
            "lagBrand": -6,
            "lagTax": 5,
            "chainIdx": 3,
            "ok": false,
            "ch": "Ch 4.d (Sales)",
            "recT": "Signed Wrong-Fit Custom Bid",
            "recI": "Wrong-fit work strains delivery. Credibility suffers now and in Week 4, when follow-up also rises."
          },
          {
            "v": "half",
            "t": "Accept a smaller trial batch to learn what this client needs",
            "dBrand": -3,
            "dTax": 3,
            "chainIdx": 3,
            "ok": false,
            "ch": "Ch 4.d (Sales)",
            "recI": "A smaller wrong-fit order is still wrong-fit. It adds follow-up and dents credibility."
          },
          {
            "v": "pass",
            "t": "Decline the misaligned bid professionally and preserve capacity for core high-margin clients",
            "dBrand": 2,
            "chainIdx": 3,
            "ok": true,
            "ch": "Ch 4.d (Sales)",
            "recT": "Declined Wrong-Fit Bid",
            "recI": "Saying no is hard when the order is large. Right-fit clients get your full attention, and credibility rises."
          }
        ]
      },
      {
        "id": "purpGap",
        "type": "opt",
        "label": "4. The Purpose Transmission Gap",
        "desc": "Purpose is evaporating into dry KPIs on the floor.",
        "opts": [
          {
            "v": "kpi",
            "t": "Drive clear quarterly KPI scorecards so winning builds pride and belief",
            "dBrand": -3,
            "ok": false,
            "ch": "Ch 2 (Purpose)",
            "recI": "Targets without meaning produce compliance. Clients notice the difference."
          },
          {
            "v": "poster",
            "t": "Relaunch the purpose with townhalls, posters and newsletters",
            "dBrand": -1,
            "ok": false,
            "ch": "Ch 2 (Purpose)",
            "recI": "People hear the words again but still cannot connect them to their work."
          },
          {
            "v": "trans",
            "t": "Have managers translate purpose into daily operating choices on the floor",
            "dBrand": 2,
            "dQual": 3,
            "ok": true,
            "ch": "Ch 2 (Purpose)",
            "recI": "Managers turn purpose into daily choices. Quality and credibility improve."
          }
        ]
      },
      {
        "id": "dash",
        "type": "opt",
        "label": "5. Competitor Poaching Key Talent",
        "desc": "A rival offers a 35% salary hike to poach two of your best delivery leads.",
        "opts": [
          {
            "v": "many",
            "t": "Match the 35% hike immediately with a 1-year retention lock-in bond",
            "dTax": 5,
            "ok": false,
            "ch": "Ch 2 & 4 (Retention & Purpose)",
            "recI": "Reactive counter-offers trigger internal resentment and signal that threatening to leave pays."
          },
          {
            "v": "both",
            "t": "Offer a one-time retention bonus while personally checking in on them every week",
            "dTax": 2,
            "ok": false,
            "ch": "Ch 2 & 4 (Retention & Purpose)",
            "recI": "Temporary bonuses buy short-term relief but pull leadership into constant retention firefighting."
          },
          {
            "v": "one",
            "t": "Reinforce purpose, growth ownership, and clear career paths without panic bidding",
            "dTax": -4,
            "ok": true,
            "ch": "Ch 2 & 4 (Retention & Purpose)",
            "recI": "People stay for meaningful ownership and growth, not just counter-offers. Culture and stability strengthen."
          }
        ]
      },
      {
        "id": "purpHire",
        "type": "opt",
        "label": "6. Hiring for Purpose Fit",
        "desc": "A technically brilliant candidate aces the skills test but dismisses your company's purpose and team values.",
        "opts": [
          {
            "v": "hire",
            "t": "Hire them for their rare technical skills and coach culture fit later",
            "dQual": -4,
            "dTax": 3,
            "ok": false,
            "ch": "Ch 2 (Purpose)",
            "recI": "Skills without shared values create friction and quiet silos across the team."
          },
          {
            "v": "prob",
            "t": "Bring them on a 90-day probation to see if they adapt to the culture",
            "dTax": 2,
            "ok": false,
            "ch": "Ch 2 (Purpose)",
            "recI": "Short-term probation rarely changes core attitudes and consumes manager bandwidth."
          },
          {
            "v": "pass",
            "t": "Decline the hire and wait for someone aligned with both skill and purpose",
            "dQual": 4,
            "dBrand": 3,
            "ok": true,
            "ch": "Ch 2 (Purpose)",
            "recI": "Protecting purpose at the hiring gate strengthens team trust and long-term capability."
          }
        ]
      }
    ],
    "monkGood": "Not every order is business; some are BUSYness wearing the mask of revenue. When managers carry purpose into daily work, a brickyard becomes a temple. What did you last say no to?",
    "monkBad": "A river that flows into every ditch loses the force to reach the ocean. Can your newest colleague say why today's work matters?"
  },
  {
    "wk": 3,
    "focus": "Strategy & Promo",
    "kicker": "Act I: See the Mirror • Week 3 of 10 • Strategy, Focus & Promotion",
    "title": "Strategic Choices & A Key Promotion",
    "lead": "<p>Your teams serve five business lines and chase several customer segments at once.</p><p>The Plant Manager role is open, and your strongest engineer expects it after years of service. Marketing wants 20% of leadership bandwidth for a brand refresh.</p><p>Every demand has a sponsor. Your leaders have only so many hours.</p>",
    "whispers": [
      {
        "who": "HEAD OF BRAND & PRODUCTS",
        "txt": "“Prospects judge us before they meet us. Give us a fifth of leadership time and we will look like the company we are becoming.”"
      },
      {
        "who": "CHIEF OPERATING OFFICER",
        "txt": "“Promote our senior engineer. Nobody knows the machines better, and we may lose that knowledge if the job goes to someone else.”"
      },
      {
        "who": "CHIEF FINANCIAL OFFICER",
        "txt": "“All five business lines bring in revenue and keep our name visible. Exiting two lines shrinks our top line overnight.”"
      }
    ],
    "levers": [
      {
        "id": "orders",
        "type": "slider",
        "label": "1. Weekly Loan / Deal Disbursals",
        "desc": "How many institutional deals or loan disbursals do you commit to close this week? Stay within Credit & Ops Capacity to protect asset quality.",
        "min": 3,
        "max": 10,
        "val": 6,
        "unit": " Orders"
      },
      {
        "id": "lines",
        "type": "opt",
        "label": "2. Portfolio Focus",
        "desc": "How many business lines will your team support?",
        "opts": [
          {
            "v": "all",
            "t": "Retain all five lines to protect top-line scale and market presence",
            "dTax": 6,
            "ok": false,
            "ch": "Ch 3 (Strategy)",
            "recT": "Kept All 5 Business Lines",
            "recI": "Five lines compete for the same people. Priorities clash and follow-up climbs."
          },
          {
            "v": "cut1",
            "t": "Pause the smallest line and keep the other four running",
            "dWs": 3,
            "dTax": -1,
            "ok": false,
            "ch": "Ch 3 (Strategy)",
            "recI": "A small cut frees a little time, but the portfolio is still too wide."
          },
          {
            "v": "focus",
            "t": "Phase out two low-margin lines systematically and redeploy talent to core growth areas",
            "dWs": 10,
            "dTax": -6,
            "ok": true,
            "ch": "Ch 3 (Saying NO)",
            "recT": "Exercised Discipline of Saying 'NO'",
            "recI": "Giving up revenue takes nerve. It releases leadership time and sharply reduces follow-up."
          }
        ]
      },
      {
        "id": "promo",
        "type": "opt",
        "label": "3. Plant Manager Promotion",
        "desc": "How do you select the new Plant Manager?",
        "opts": [
          {
            "v": "tenure",
            "t": "Promote the senior engineer who has earned it through service",
            "dTax": 5,
            "dQual": -4,
            "lagWk": 5,
            "lagQual": -5,
            "chainIdx": 2,
            "ok": false,
            "ch": "Ch 4.c (Promotion)",
            "recT": "Promoted on Technical Skill Alone",
            "recI": "You risk losing a fine engineer and gaining an unready manager. Follow-up rises and quality falls, again in Week 5."
          },
          {
            "v": "acting",
            "t": "Name the engineer Acting Manager and review after 60 days",
            "dTax": 2,
            "lagWk": 5,
            "lagQual": -2,
            "chainIdx": 2,
            "ok": false,
            "ch": "Ch 4.c (Promotion)",
            "recI": "A trial without preparation leaves the team unsure who leads. The drag shows now and in Week 5."
          },
          {
            "v": "ready",
            "t": "Select on proven leadership readiness rather than technical tenure alone",
            "dTax": -5,
            "dQual": 4,
            "lagWk": 5,
            "lagQual": 5,
            "chainIdx": 2,
            "ok": true,
            "ch": "Ch 4.c (Promotion)",
            "recT": "Promoted on Leadership Readiness",
            "recI": "Leadership is chosen on evidence, with gains now and in Week 5. Take care of whoever you passed over."
          }
        ]
      },
      {
        "id": "strat",
        "type": "opt",
        "label": "4. Market Positioning",
        "desc": "Sales wants to chase 4 unrelated customer segments.",
        "opts": [
          {
            "v": "wide",
            "t": "Stay agile across all four segments to capture every profitable opportunity",
            "dTax": 4,
            "ok": false,
            "ch": "Ch 3 (Strategy)",
            "recI": "Serving everyone means designing for no one. Complexity creates follow-up."
          },
          {
            "v": "three",
            "t": "Keep three broad segments so one bad market cannot sink us",
            "dTax": 1,
            "ok": false,
            "ch": "Ch 3 (Strategy)",
            "recI": "The hedge keeps much of the complexity. Follow-up edges up."
          },
          {
            "v": "choice",
            "t": "Concentrate on priority segments while transitioning non-core accounts out smoothly",
            "dTax": -4,
            "dBrand": 5,
            "ok": true,
            "ch": "Ch 3 (Strategy)",
            "recI": "A clear choice tells teams what to refuse. Credibility rises and follow-up falls."
          }
        ]
      },
      {
        "id": "filter",
        "type": "opt",
        "label": "5. Industry Conferences, Awards & PR Circuit",
        "desc": "Marketing urges you and your VPs to commit significant leadership time to industry panels, awards, and PR to elevate brand visibility.",
        "opts": [
          {
            "v": "run",
            "t": "Commit to the full PR and conference circuit now to build category stature ahead of rivals",
            "dWs": -5,
            "ok": false,
            "ch": "Ch 2 (Purpose Filter)",
            "recI": "Leadership time goes into panels, award decks, and PR instead of core execution. Reflection space shrinks."
          },
          {
            "v": "ext",
            "t": "Accept select high-profile panels and hire a PR agency to manage award submissions with weekly reviews",
            "dWs": -2,
            "ok": false,
            "ch": "Ch 2 (Purpose Filter)",
            "recI": "Weekly PR reviews and select panels still pull senior attention away from core priorities. Some reflection space is lost."
          },
          {
            "v": "defer",
            "t": "Decline non-essential appearances this quarter—channel leadership bandwidth into core delivery and client impact",
            "dWs": 5,
            "ok": true,
            "ch": "Ch 2 (Purpose Filter)",
            "recI": "Filtering out prestige-disguised BUSYness protects delivery and strategy. Leadership gains reflection space."
          }
        ]
      },
      {
        "id": "stopList",
        "type": "opt",
        "label": "6. The Formal Stop-Doing List",
        "desc": "Every department is juggling 10 active priorities, and critical commitments are slipping.",
        "opts": [
          {
            "v": "push",
            "t": "Keep all 10 priorities active and ask teams to stretch for the quarter",
            "dTax": 4,
            "dWs": -4,
            "ok": false,
            "ch": "Ch 3 (Strategy)",
            "recI": "When everything is a priority, nothing finishes cleanly and BUSYness multiplies."
          },
          {
            "v": "rank",
            "t": "Rank all 10 projects in priority order while keeping every team busy",
            "dTax": 2,
            "dWs": -2,
            "ok": false,
            "ch": "Ch 3 (Strategy)",
            "recI": "Ranking without stopping still fragments leadership attention and capacity."
          },
          {
            "v": "cut",
            "t": "Mandate a formal Stop-Doing list—drop the bottom half to finish what matters",
            "dTax": -3,
            "dWs": 5,
            "ok": true,
            "ch": "Ch 3 (Strategy)",
            "recI": "Strategy is what you choose not to do. Stopping low-value work unlocks immediate flow."
          }
        ]
      }
    ],
    "monkGood": "Strategy is not what you say yes to; it is what you have the courage to refuse. What do you still carry only because you once chose it?",
    "monkBad": "Two hands cannot carry every stone. What feels generous today becomes weight tomorrow. Which one will you set down?"
  },
  {
    "wk": 4,
    "focus": "Ownership & Chain",
    "kicker": "Act II: Fix the Engine • Week 4 of 10 • Quality, Cash Flow & Trust",
    "title": "Defects, Silos & Culture Before Structure",
    "lead": "<p>Week 4. Your first real operational test has arrived.</p><p>A key client disbursal went out with a compliance error, sparking a blame game between Sales and Credit & Operations. At the same time, two major corporate borrowers delayed ₹12 Cr in payments by 45 days, tightening working capital, and the client wants a firm replacement date today.</p><p>Under pressure, will you patch the symptom or fix the engine?</p>",
    "whispers": [
      {
        "who": "HEAD OF BANKING & GROWTH",
        "txt": "“Replace the disbursal by Friday and the client calms down. We can hold the post-mortem when the account is safe.”"
      },
      {
        "who": "CHIEF RISK & COMPLIANCE OFFICER",
        "txt": "“Tracing this to its source costs production time. Replacing the goods is quicker. Either way, my team has to sign off what ships next.”"
      },
      {
        "who": "CHIEF FINANCIAL OFFICER",
        "txt": "“Two major corporate borrowers just delayed ₹12 Cr by 45 days. Offer early-payment discounts or freeze training until cash stabilizes.”"
      }
    ],
    "levers": [
      {
        "id": "orders",
        "type": "slider",
        "label": "1. Weekly Loan / Deal Disbursals",
        "desc": "How many institutional deals or loan disbursals do you commit to close this week? Stay within Credit & Ops Capacity to protect asset quality.",
        "min": 3,
        "max": 10,
        "val": 6,
        "unit": " Orders"
      },
      {
        "id": "rework",
        "type": "opt",
        "label": "2. Handling the Defect",
        "desc": "How should Credit & Operations respond to the compliance error?",
        "opts": [
          {
            "v": "patch",
            "t": "Ship a quick replacement and win back the client's goodwill",
            "dQual": -5,
            "dBrand": -5,
            "chainIdx": 4,
            "ok": false,
            "ch": "Ch 4.e (Delivery)",
            "recT": "Quick-Patched Delivery Defects",
            "recI": "The client gets a replacement and the cause stays. Quality and credibility fall."
          },
          {
            "v": "inspect",
            "t": "Add a final manual 3-tier audit gate so compliance & credit errors cannot reach clients",
            "dTax": 4,
            "dQual": 1,
            "chainIdx": 4,
            "ok": false,
            "ch": "Ch 4.e (Delivery)",
            "recI": "Inspection catches more but fixes nothing, and the extra checking raises follow-up."
          },
          {
            "v": "root",
            "t": "Halt affected disbursals to resolve the root cause while providing the client a clear replacement schedule",
            "invCost": 2.5,
            "dQual": 7,
            "dBrand": 5,
            "chainIdx": 4,
            "ok": true,
            "ch": "Ch 4.e (Delivery)",
            "recT": "Fixed Root Process Causes",
            "recI": "Stopping costs money now. Removing the cause lifts quality and credibility."
          }
        ]
      },
      {
        "id": "role",
        "type": "opt",
        "label": "3. Business vs. Credit & Ops Clash",
        "desc": "How do you resolve the blame game in your office?",
        "opts": [
          {
            "v": "arb",
            "t": "Hear both sides, then settle today's priorities yourself, fairly",
            "dTax": 6,
            "ok": false,
            "ch": "Ch 6 (Silos)",
            "recT": "Arbitrated Silo Disputes Yourself",
            "recI": "You settle today's dispute and invite the next one to your desk. Follow-up rises."
          },
          {
            "v": "comm",
            "t": "Form a weekly joint Business–Operations committee to align plans",
            "dTax": 3,
            "dWs": -3,
            "ok": false,
            "ch": "Ch 6 (Silos)",
            "recI": "A committee gives the clash a weekly slot. Follow-up rises and leadership time shrinks."
          },
          {
            "v": "rep",
            "t": "Tie both Sales and Credit & Operations scorecards to shared on-time delivery",
            "dTax": -8,
            "ok": true,
            "ch": "Ch 4.h (CEO's Rep)",
            "recT": "Aligned Managers as CEO's Representatives",
            "recI": "People start deciding for the whole company. Escalations and follow-up fall sharply."
          }
        ]
      },
      {
        "id": "cult",
        "type": "opt",
        "label": "4. Cash Flow & Receivable Crunch",
        "desc": "Two major corporate borrowers delay ₹12 Cr in payments by 45 days, tightening working capital.",
        "opts": [
          {
            "v": "reorg",
            "t": "Offer a 5% early-payment discount across active accounts to accelerate cash inflow this month",
            "dTax": 4,
            "ok": false,
            "ch": "Ch 8 (Financial Discipline)",
            "recI": "Panic discounting erodes margins and trains customers to delay payment for future discounts."
          },
          {
            "v": "pilot",
            "t": "Pause training and capability budgets this quarter and review overdue collections personally every week",
            "dTax": 2,
            "ok": false,
            "ch": "Ch 8 (Financial Discipline)",
            "recI": "Cutting capability investments to plug cash gaps creates rework and slows delivery weeks later."
          },
          {
            "v": "cult",
            "t": "Assign account owners to negotiate structured recovery milestones while enforcing firm credit terms on future dispatches",
            "dQual": 5,
            "dTax": -4,
            "ok": true,
            "ch": "Ch 8 (Financial Discipline)",
            "recI": "Disciplined receivable ownership restores cash rhythm without starving quality or operations."
          }
        ]
      },
      {
        "id": "promise",
        "type": "opt",
        "label": "5. Client Replacement Date",
        "desc": "What delivery date do you commit to the client?",
        "opts": [
          {
            "v": "fast",
            "t": "Promise an early date to win them back, renegotiating if needed",
            "dBrand": -6,
            "chainIdx": 5,
            "ok": false,
            "ch": "Ch 4.f (Brand)",
            "recI": "A date you may miss buys calm today and costs you credibility."
          },
          {
            "v": "vague",
            "t": "Offer a date window that depends on how loaded the operations hub is",
            "dBrand": -2,
            "chainIdx": 5,
            "ok": false,
            "ch": "Ch 4.f (Brand)",
            "recI": "A tentative window leaves the client to manage you."
          },
          {
            "v": "honest",
            "t": "Commit to a delivery date verified against underwriting & processing capacity and provide proactive client updates",
            "dBrand": 6,
            "chainIdx": 5,
            "ok": true,
            "ch": "Ch 4.f (Brand)",
            "recI": "A kept date rebuilds trust, even when it is not the date the client wanted."
          }
        ]
      },
      {
        "id": "cultFirst",
        "type": "opt",
        "label": "6. Resolving Cross-Team Friction",
        "desc": "Department heads propose redrawing the org chart to stop cross-team finger-pointing.",
        "opts": [
          {
            "v": "redraw",
            "t": "Restructure reporting lines immediately so one VP owns both teams",
            "dTax": 3,
            "dQual": -3,
            "ok": false,
            "ch": "Ch 6 (Ownership)",
            "recI": "Redrawing boxes without fixing ownership habits simply moves old silos into new ones."
          },
          {
            "v": "matrix",
            "t": "Add dotted-line matrix reporting so both VPs review shared projects",
            "dTax": 4,
            "ok": false,
            "ch": "Ch 6 (Ownership)",
            "recI": "Dotted lines blur single-point accountability and increase follow-up overhead."
          },
          {
            "v": "habits",
            "t": "Establish shared customer goals and clear accountability norms before considering any structural changes",
            "dTax": -3,
            "dQual": 4,
            "ok": true,
            "ch": "Ch 6 (Ownership)",
            "recI": "Culture drives structure—building genuine ownership resolves friction without disruption."
          }
        ]
      }
    ],
    "monkGood": "Structure without ownership is furniture rearranged in a leaking house. When managers walk as the CEO's representatives, silos dissolve from within. Who in your company answers for the whole?",
    "monkBad": "While each leader guards a room, the house leaks and the client must manage you. When did you last remove a cause instead of calming a complaint?"
  },
  {
    "wk": 5,
    "focus": "Reflection Space & Listening",
    "kicker": "Act II: Fix the Engine • Week 5 of 10 • Reflection Space, Voice & Compliance",
    "title": "Packed Calendars, Red Tape & Deep Listening",
    "lead": "<p>Week 5. The pace is relentless—recurring reviews are driving a 65-hour week.</p><p>Middle managers have gone polite and silent in meetings, and a new statutory safety and reporting mandate just landed with a 30-day deadline and heavy penalties.</p><p>How you lead this week decides whether your company runs on fear and checklists—or on clarity and ownership.</p>",
    "whispers": [
      {
        "who": "CHIEF FINANCIAL OFFICER",
        "txt": "“That new statutory mandate hits in 30 days with heavy penalties. Add a six-signature compliance checklist so nothing slips past legal.”"
      },
      {
        "who": "HEAD OF DIGITAL BANKING & AI",
        "txt": "“The ideas are there; people have stopped offering them. Hearing them takes the one thing you say you do not have: time.”"
      },
      {
        "who": "CHIEF HUMAN RESOURCES OFFICER",
        "txt": "“People want to hear from you. A strong townhall and an anonymous channel can be running by Friday at very little cost.”"
      }
    ],
    "levers": [
      {
        "id": "orders",
        "type": "slider",
        "label": "1. Weekly Loan / Deal Disbursals",
        "desc": "How many institutional deals or loan disbursals do you commit to close this week? Stay within Credit & Ops Capacity to protect asset quality.",
        "min": 3,
        "max": 10,
        "val": 6,
        "unit": " Orders"
      },
      {
        "id": "calCut",
        "type": "opt",
        "label": "2. Executive Calendar",
        "desc": "Recurring reviews are driving your 65-hour week.",
        "opts": [
          {
            "v": "keep",
            "t": "Stay hands-on in every key review to keep execution tight and visible",
            "dWs": -6,
            "lagWk": 8,
            "lagBrand": -8,
            "ok": false,
            "ch": "Ch 9 (Phase 3)",
            "recT": "Kept Packed Calendar",
            "recI": "You stay visible and miss the early signals. The cost arrives in Week 8."
          },
          {
            "v": "cut20",
            "t": "Trim the least useful fifth of meetings and keep the rest",
            "dWs": 5,
            "ok": false,
            "ch": "Ch 9 (Phase 3)",
            "recI": "Useful trimming. Some space opens, but less than deep thinking needs."
          },
          {
            "v": "cut50",
            "t": "Delegate routine operational reviews to owners with exception-based escalation and protect strategic time",
            "dWs": 20,
            "lagWk": 8,
            "lagBrand": 6,
            "ok": true,
            "ch": "Ch 9 (Reflection Space (Project Reflection Space))",
            "recT": "Executed Reflection Space (Project Reflection Space) (-50%)",
            "recI": "Large blocks of thinking time open up and you read the market earlier. A further payoff arrives in Week 8."
          }
        ]
      },
      {
        "id": "listen",
        "type": "opt",
        "label": "3. Leadership Style",
        "desc": "How do you conduct your next leadership dialogue?",
        "opts": [
          {
            "v": "down",
            "t": "Set out your views and give the team clear direction",
            "dQual": -4,
            "ok": false,
            "ch": "Ch 5 (Listening)",
            "recI": "The direction is clear, but what the front line knows stays unsaid. Quality suffers."
          },
          {
            "v": "qa",
            "t": "Present your plan, then open ten minutes for questions",
            "dQual": -1,
            "ok": false,
            "ch": "Ch 5 (Listening)",
            "recI": "Ten minutes of questions invites polite ones. Little new surfaces."
          },
          {
            "v": "gen",
            "t": "Lead with open questions and share your view only after hearing everyone",
            "dQual": 7,
            "dBrand": 4,
            "ok": true,
            "ch": "Ch 5 (4 Levels of Listening)",
            "recI": "Listening to understand brings real problems into the open. Quality and credibility rise."
          }
        ]
      },
      {
        "id": "silences",
        "type": "opt",
        "label": "4. Quiet Middle Managers",
        "desc": "Teams are polite in meetings but withholding ideas.",
        "opts": [
          {
            "v": "top",
            "t": "Hold an energising all-hands to rally people around goals",
            "dQual": -4,
            "ok": false,
            "ch": "Intro (3 Silences)",
            "recI": "Energy rises for a day. The silence returns and quality drifts."
          },
          {
            "v": "box",
            "t": "Open an anonymous channel so anyone can safely raise ideas",
            "dQual": -1,
            "ok": false,
            "ch": "Intro (3 Silences)",
            "recI": "Anonymity collects comments but leaves the fear untouched."
          },
          {
            "v": "sense",
            "t": "Engage directly with frontline teams alongside managers and sponsor focused operational improvements",
            "dQual": 6,
            "ok": true,
            "ch": "Ch 9 (Sensing Journey)",
            "recI": "Leaders see the work first hand and back experiments. Ideas return and quality rises."
          }
        ]
      },
      {
        "id": "rules",
        "type": "opt",
        "label": "5. Regulatory & Compliance Shock",
        "desc": "A new statutory safety and reporting mandate takes effect in 30 days with heavy penalties.",
        "opts": [
          {
            "v": "keep",
            "t": "Add a six-signature manual approval checklist so nothing slips past legal",
            "dTax": 5,
            "ok": false,
            "ch": "Ch 8 (Standards & Compliance)",
            "recI": "Heavy sign-off layers create bottlenecks, slow delivery, and breed compliance theatre."
          },
          {
            "v": "three",
            "t": "Hire external consultants to prepare audit paperwork while operations continue unchanged",
            "dTax": -1,
            "ok": false,
            "ch": "Ch 8 (Standards & Compliance)",
            "recI": "Paper-only compliance leaves underlying operational risks exposed and adds recurring overhead."
          },
          {
            "v": "retire",
            "t": "Build compliance directly into standard workflows with clear single-point ownership",
            "dTax": -6,
            "ok": true,
            "ch": "Ch 8 (Standards & Compliance)",
            "recI": "Embedding compliance into daily standards removes audit panic and strengthens institutional trust."
          }
        ]
      },
      {
        "id": "regen",
        "type": "opt",
        "label": "6. Extractive vs. Regenerative Leadership",
        "desc": "Under margin pressure, Finance proposes treating frontline staff as variable headcount to cut 10% cost.",
        "opts": [
          {
            "v": "cut10",
            "t": "Trim 10% of frontline headcount now to protect quarterly EBITDA",
            "dQual": -6,
            "dBrand": -4,
            "ok": false,
            "ch": "Intro (Reinventing Management)",
            "recI": "Treating people as disposable resources triggers fear, silence, and steep quality drops."
          },
          {
            "v": "freeze",
            "t": "Freeze all pay and training across the floor until margins rebound",
            "dQual": -3,
            "dTax": 2,
            "ok": false,
            "ch": "Intro (Reinventing Management)",
            "recI": "Freezing capability investment quietly erodes engagement and operational standards."
          },
          {
            "v": "source",
            "t": "Engage frontline teams as a source of waste-reduction ideas to protect margins",
            "dQual": 5,
            "dBrand": 3,
            "ok": true,
            "ch": "Intro (Reinventing Management)",
            "recI": "Regenerative leadership treats people as a source—unlocking ownership, pride, and lasting efficiency."
          }
        ]
      }
    ],
    "monkGood": "The empty space is what makes a cup useful. When you stop downloading old answers and listen with an open mind, the future speaks through your people. What did you hear this week that surprised you?",
    "monkBad": "A mind packed from dawn to midnight cannot hear what is emerging. Where have your people fallen politely silent?"
  },
  {
    "wk": 6,
    "focus": "Assumptions & Black Swan",
    "kicker": "Act II: Fix the Engine • Week 6 of 10 • Retention, Attrition & Supplier Shock",
    "title": "Challenging Assumptions & A Sudden Supplier Shock",
    "lead": "<p>Week 6. Three shocks hit your desk at once.</p><p>Three key delivery leads are asking for a 30% pay raise citing market rates, a veteran department head just resigned with two weeks' notice, and a Tier-1 core-banking fintech partner outage threatens deliveries—just as your scheduled reflection days approach.</p><p>Set the direction for the second half while the storm is still unfolding.</p>",
    "whispers": [
      {
        "who": "CHIEF HUMAN RESOURCES OFFICER",
        "txt": "“Three key team leads are asking for a 30% raise citing market rates. Settle it quietly for just those three before other departments start asking.”"
      },
      {
        "who": "HEAD OF CORE BANKING & VENDORS",
        "txt": "“We are within our rights to invoke penalties. If we send our engineers in instead, we take on part of their problem.”"
      },
      {
        "who": "CHIEF FINANCIAL OFFICER",
        "txt": "“Every day away this month is a day not spent on the outage. Reflection can wait; delivery penalties will not.”"
      }
    ],
    "levers": [
      {
        "id": "orders",
        "type": "slider",
        "label": "1. Weekly Loan / Deal Disbursals",
        "desc": "How many institutional deals or loan disbursals do you commit to close this week? Stay within Credit & Ops Capacity to protect asset quality.",
        "min": 3,
        "max": 10,
        "val": 6,
        "unit": " Orders"
      },
      {
        "id": "audit",
        "type": "opt",
        "label": "2. Key Team Compensation Demand",
        "desc": "Three key team members who drive core delivery ask for a 30% pay raise, citing rising industry benchmarks—and you cannot afford to lose them.",
        "opts": [
          {
            "v": "skip",
            "t": "Grant the raise confidentially to just these three so other departments don't demand the same",
            "dBrand": -4,
            "ok": false,
            "ch": "Ch 4 & 8 (Value-Linked Rewards)",
            "recI": "Quiet side-deals always leak, eroding trust and triggering resentment across the rest of the team."
          },
          {
            "v": "desk",
            "t": "Negotiate them down to a 15% flat raise to settle the issue quickly and protect margins",
            "dBrand": 1,
            "ok": false,
            "ch": "Ch 4 & 8 (Value-Linked Rewards)",
            "recI": "Splitting the difference rewards bargaining instead of value creation and invites repeat negotiations."
          },
          {
            "v": "audit",
            "t": "Pair a measured base revision with expanded ownership, clear leadership growth, and performance-linked upside",
            "dBrand": 6,
            "dWs": 6,
            "ok": true,
            "ch": "Ch 4 & 8 (Value-Linked Rewards)",
            "recI": "Combining fair market pay with expanded ownership and shared upside retains key talent while protecting margins."
          }
        ]
      },
      {
        "id": "reflect",
        "type": "opt",
        "label": "3. Monthly Reflection Cadence",
        "desc": "How much time will you set aside to think?",
        "opts": [
          {
            "v": "zero",
            "t": "Keep leadership calendars agile to tackle strategic issues in real time",
            "dWs": -4,
            "ok": false,
            "ch": "Ch 5 (Strategic Reflection)",
            "recI": "Thinking waits for a quiet week that never comes."
          },
          {
            "v": "half",
            "t": "Block a two-hour slot whenever the calendar allows it",
            "dWs": 3,
            "ok": false,
            "ch": "Ch 5 (Strategic Reflection)",
            "recI": "A little space helps, but it is easily cancelled."
          },
          {
            "v": "two",
            "t": "Protect dedicated monthly reflection days for strategy and root-cause review",
            "dWs": 14,
            "ok": true,
            "ch": "Ch 5 (Strategic Reflection)",
            "recI": "Protected days give leaders room to see patterns. Thinking time rises sharply."
          }
        ]
      },
      {
        "id": "kpi",
        "type": "opt",
        "label": "4. Sudden Key Manager Attrition",
        "desc": "A veteran department head who holds critical operational know-how resigns with 2 weeks' notice.",
        "opts": [
          {
            "v": "dept",
            "t": "Step in to run the department yourself until an identical external veteran is found",
            "dTax": 5,
            "ok": false,
            "ch": "Ch 7 & 10 (Bench Strength)",
            "recI": "Stepping back into operations destroys executive reflection space and stalls strategic work."
          },
          {
            "v": "mix",
            "t": "Split their responsibilities informally across three existing managers to bridge the gap",
            "dTax": 1,
            "ok": false,
            "ch": "Ch 7 & 10 (Bench Strength)",
            "recI": "Fragmented ownership creates confusion, missed commitments, and rising follow-up load."
          },
          {
            "v": "shared",
            "t": "Document core processes, elevate a prepared next-tier leader, and remove single-person dependency",
            "dTax": -7,
            "ok": true,
            "ch": "Ch 7 & 10 (Bench Strength)",
            "recI": "Systemising know-how and trusting the next tier turns an exit into long-term organisational resilience."
          }
        ]
      },
      {
        "id": "eco",
        "type": "opt",
        "label": "5. Supplier Outage Response",
        "desc": "How do you handle the Tier-1 core-banking fintech partner shock?",
        "opts": [
          {
            "v": "ego",
            "t": "Invoke the penalty clauses and demand a formal recovery plan",
            "dQual": -4,
            "ok": false,
            "ch": "Ch 8 (Ego vs Eco)",
            "recI": "You may enforce the clause and lose the partner's best effort. Quality suffers."
          },
          {
            "v": "swap",
            "t": "Shift volume to a new backup vendor to protect due dates",
            "dQual": -2,
            "dTax": 3,
            "ok": false,
            "ch": "Ch 7 (Ecosystem)",
            "recI": "An unproven vendor brings new compliance & credit errors and new chasing."
          },
          {
            "v": "eco",
            "t": "Deploy engineering support jointly with the core-banking fintech partner to restore output and eliminate the root cause",
            "dQual": 5,
            "dBrand": 4,
            "ok": true,
            "ch": "Ch 7 & 8 (Ecosystem Leadership)",
            "recI": "Joint problem-solving restores supply and deepens trust. Quality and credibility rise."
          }
        ]
      },
      {
        "id": "assump",
        "type": "opt",
        "label": "6. Challenging Sacred Market Assumptions",
        "desc": "Your core pricing and distribution model hasn't been questioned in 7 years, even as buyer habits shift.",
        "opts": [
          {
            "v": "keep",
            "t": "Stick with the proven model—it built our brand and still pays the bills",
            "dBrand": -4,
            "ok": false,
            "ch": "Ch 5 (Reflection)",
            "recI": "Unexamined past success quietly becomes tomorrow's blind spot."
          },
          {
            "v": "survey",
            "t": "Commission an external market report to review at the annual offsite",
            "dWs": -2,
            "ok": false,
            "ch": "Ch 5 (Reflection)",
            "recI": "Outsourcing reflection delays real leadership learning while markets move on."
          },
          {
            "v": "challenge",
            "t": "Convene your core team to challenge every legacy assumption with live buyer feedback",
            "dBrand": 4,
            "dWs": 4,
            "ok": true,
            "ch": "Ch 5 (Reflection)",
            "recI": "Structured reflection surfaces blind spots early and keeps strategy ahead of the market."
          }
        ]
      }
    ],
    "monkGood": "Two days of stillness can save two hundred days of wandering. A partner helped in a storm remembers it in calm. Which belief about your market have you not tested this year?",
    "monkBad": "If you are married to your department, you are divorced from the company. Which old assumption would hurt you most if it were wrong?"
  },
  {
    "wk": 7,
    "focus": "Leadership Creates",
    "kicker": "Act III: Scale & Disrupt • Week 7 of 10 • AI Disruption & Leaders at Every Level",
    "title": "Scaling Reliability & Adapting to Market Shifts",
    "lead": "<p>Week 7. Your company is scaling, and the external market is shifting fast.</p><p>A new AI-driven workflow is cutting industry turnaround time by 40%. Meanwhile, you must extend zero-follow-up standards two levels down, build next-tier leaders, and align VPs on excellence standards across every function.</p><p>Yesterday's habits will not carry tomorrow's scale.</p>",
    "whispers": [
      {
        "who": "CHIEF FINANCIAL OFFICER",
        "txt": "“Our current workflow still pays the bills. Why spend money redesigning around AI before competitors prove the ROI?”"
      },
      {
        "who": "CHIEF OPERATING OFFICER",
        "txt": "“Scaling is risky—let our proven senior veterans carry the critical calls for now. Handing live operating decisions to newer managers could cost us delivery dates.”"
      },
      {
        "who": "HEAD OF BANKING & GROWTH",
        "txt": "“Our clients renew at today's standards. Raise them everywhere at once and we may price ourselves out. Start where the revenue is.”"
      }
    ],
    "levers": [
      {
        "id": "orders",
        "type": "slider",
        "label": "1. Weekly Loan / Deal Disbursals",
        "desc": "How many institutional deals or loan disbursals do you commit to close this week? Stay within Credit & Ops Capacity to protect asset quality.",
        "min": 3,
        "max": 10,
        "val": 7,
        "unit": " Orders"
      },
      {
        "id": "cert",
        "type": "opt",
        "label": "2. Scaling Reliability",
        "desc": "How do you extend zero-follow-up two levels down?",
        "opts": [
          {
            "v": "inf",
            "t": "Personally audit execution standards in every weekly leadership review",
            "dTax": 5,
            "ok": false,
            "ch": "Ch 6 & 8 (Zero-Follow-Up Culture)",
            "recI": "Standards hold only where you are looking. Follow-up rises."
          },
          {
            "v": "audit",
            "t": "Have your office spot-check supervisors every quarter",
            "dTax": 2,
            "ok": false,
            "ch": "Ch 6 & 8 (Zero-Follow-Up Culture)",
            "recI": "Spot-checks teach people to prepare for inspection. Follow-up rises."
          },
          {
            "v": "nfr",
            "t": "Make keeping commitments without reminders a non-negotiable standard for leaders and teams at every level",
            "dTax": -8,
            "ok": true,
            "ch": "Ch 6 & 8 (Scaling Zero-Follow-Up)",
            "recI": "Leaders at each level own the standard. Follow-up falls sharply."
          }
        ]
      },
      {
        "id": "disrupt",
        "type": "opt",
        "label": "3. Technology & AI Disruption",
        "desc": "A new AI-driven workflow cuts industry turnaround time by 40%, threatening your operating model.",
        "opts": [
          {
            "v": "wait",
            "t": "Wait until competitors prove the ROI before changing our established processes",
            "dBrand": -4,
            "lagWk": 9,
            "lagBrand": -8,
            "ok": false,
            "ch": "Ch 7 (Paradigm Disruption)",
            "recI": "Delaying adaptation lets faster rivals redefine client expectations and erode your market position."
          },
          {
            "v": "study",
            "t": "Roll out multiple AI tools across every department immediately to move fast",
            "dBrand": -1,
            "lagWk": 9,
            "lagBrand": -3,
            "ok": false,
            "ch": "Ch 7 (Paradigm Disruption)",
            "recI": "Unstructured tool sprawl creates chaos, training fatigue, and higher operational friction."
          },
          {
            "v": "v2",
            "t": "Run a focused pilot to redesign core workflows around the new technology before scaling",
            "invCost": 3,
            "dBrand": 7,
            "dQual": 5,
            "lagWk": 9,
            "lagBrand": 10,
            "ok": true,
            "ch": "Ch 7 (Paradigm Disruption)",
            "recT": "Preemptive Version 2.0 Creation",
            "recI": "Disciplined workflow redesign captures the 40% speed advantage without disrupting live client delivery."
          }
        ]
      },
      {
        "id": "dev",
        "type": "opt",
        "label": "4. Next-Tier Leadership",
        "desc": "Building capability across every level.",
        "opts": [
          {
            "v": "hero",
            "t": "Back your proven senior people to carry the critical work",
            "dQual": -4,
            "ok": false,
            "ch": "Ch 7 (Leaders)",
            "recI": "Heroes deliver until they are stretched thin. Quality depends on a few."
          },
          {
            "v": "ext",
            "t": "Send every supervisor to an intensive leadership seminar",
            "dQual": 1,
            "ok": false,
            "ch": "Ch 7 (KASH)",
            "recI": "A seminar adds knowledge, but habits change at work. The gain is small."
          },
          {
            "v": "kash",
            "t": "Delegate real operating decisions to emerging managers with structured coaching",
            "dQual": 6,
            "ok": true,
            "ch": "Ch 7 (KASH)",
            "recI": "Capability spreads beyond a few people. Quality rises."
          }
        ]
      },
      {
        "id": "std",
        "type": "opt",
        "label": "5. Functional Benchmarks",
        "desc": "Your VPs debate how high to set operational standards as the company scales.",
        "opts": [
          {
            "v": "ge",
            "t": "Match proven industry benchmarks to protect margins while scaling",
            "dBrand": -3,
            "ok": false,
            "ch": "Ch 8 (Non-Negotiables)",
            "recI": "Average standards make you easy to replace. Credibility slips."
          },
          {
            "v": "sales",
            "t": "Raise Sales to world-class first to speed up near-term revenue",
            "dBrand": 1,
            "ok": false,
            "ch": "Ch 8 (Non-Negotiables)",
            "recI": "One function improves while its promises still depend on all the others."
          },
          {
            "v": "wc",
            "t": "Set clear excellence standards across every function",
            "dBrand": 5,
            "ok": true,
            "ch": "Ch 8 (4 Non-Negotiables)",
            "recI": "One high standard across every function lifts credibility."
          }
        ]
      },
      {
        "id": "cannibal",
        "type": "opt",
        "label": "6. Self-Cannibalizing Your Legacy Cash Cow",
        "desc": "A faster, lower-margin digital offering could eat into your profitable legacy line before rivals do.",
        "opts": [
          {
            "v": "protect",
            "t": "Protect the legacy cash cow and delay the new offering until margins peak",
            "dBrand": -5,
            "ok": false,
            "ch": "Ch 7 (Leadership Creates)",
            "recI": "Defending yesterday's cash cow invites agile competitors to disrupt you first."
          },
          {
            "v": "niche",
            "t": "Offer the new model only to small accounts so core revenue stays untouched",
            "dBrand": -2,
            "ok": false,
            "ch": "Ch 7 (Leadership Creates)",
            "recI": "Half-measures signal hesitation and leave your top clients open to rival pitches."
          },
          {
            "v": "disrupt",
            "t": "Lead the transition proactively—disrupt your own legacy before competitors do",
            "dBrand": 5,
            "dQual": 4,
            "ok": true,
            "ch": "Ch 7 (Leadership Creates)",
            "recI": "Leadership creates the future rather than defending the past. Market trust surges."
          }
        ]
      }
    ],
    "monkGood": "Managers administer yesterday; leaders invent tomorrow. To disrupt your own comfort before the market does is a rare courage. What would your boldest rival build to replace you?",
    "monkBad": "Heroism at the top hides fragility below, and a sharper yesterday is still yesterday. Who could lead if your heroes rested?"
  },
  {
    "wk": 8,
    "focus": "Cultural Attrition",
    "kicker": "Act III: Scale & Disrupt • Week 8 of 10 • Rival Product, Culture & Reflection",
    "title": "Market Rumours & A Brilliant Solo-Player",
    "lead": "<p>Week 8. A well-funded rival just unveiled a faster, next-generation product and is pitching your top accounts.</p><p>Rumours are spreading on the floor, VPs want you to cancel your reflection day for a daily war room, and your top-billing VP—a brilliant solo-player—refuses to align with the rest of the team.</p><p>How you respond under competitive fire defines your culture.</p>",
    "whispers": [
      {
        "who": "HEAD OF BANKING & GROWTH",
        "txt": "“That VP brings in more than any two others, and a rival lands next week. Deal with the behaviour after the quarter.”"
      },
      {
        "who": "Board Chair",
        "txt": "“A well-funded rival lands next week. I expect every senior leader in a war room, not away thinking.”"
      },
      {
        "who": "HEAD OF BANKING & GROWTH",
        "txt": "“Whispers about the new rival are already reaching our account teams and making them nervous. Keep the intelligence at CXO level so the field stays focused on closing.”"
      }
    ],
    "levers": [
      {
        "id": "orders",
        "type": "slider",
        "label": "1. Weekly Loan / Deal Disbursals",
        "desc": "How many institutional deals or loan disbursals do you commit to close this week? Stay within Credit & Ops Capacity to protect asset quality.",
        "min": 3,
        "max": 10,
        "val": 7,
        "unit": " Orders"
      },
      {
        "id": "attrit",
        "type": "opt",
        "label": "2. The Brilliant Solo-Player",
        "desc": "Top biller refuses collaborative alignment.",
        "opts": [
          {
            "v": "keep",
            "t": "Retain your top biller through the launch to safeguard quarterly revenue",
            "dTax": 6,
            "dQual": -5,
            "ok": false,
            "ch": "Ch 10 (Cultural Attrition)",
            "recT": "Tolerated Toxic Solo-Player",
            "recI": "The revenue stays, and so does the lesson that standards bend. Follow-up rises and quality falls."
          },
          {
            "v": "warn",
            "t": "Give a private warning and review progress next quarter",
            "dTax": 3,
            "dQual": -2,
            "ok": false,
            "ch": "Ch 10 (Cultural Attrition)",
            "recI": "A quiet warning leaves colleagues waiting another quarter. The damage continues."
          },
          {
            "v": "letgo",
            "t": "Transition key client relationships to collaborative leaders and part ways with the solo-player VP",
            "dTax": -5,
            "dQual": 7,
            "ok": true,
            "ch": "Ch 10 (Cultural Attrition)",
            "recT": "Managed Cultural Attrition Cleanly",
            "recI": "It is a hard call. Others see that the standard is real: quality rises and follow-up falls."
          }
        ]
      },
      {
        "id": "wsHold",
        "type": "opt",
        "label": "3. Protecting Reflection Space Under Pressure",
        "desc": "With a rival launch approaching, your VPs urge you to cancel your scheduled reflection day and lead a daily war room.",
        "opts": [
          {
            "v": "drop",
            "t": "Cancel reflection this week and rally all senior leaders into a daily war room",
            "dWs": -10,
            "ok": false,
            "ch": "Ch 5 (Reflection)",
            "recI": "The war room feels decisive. You lose room to think when you most need it."
          },
          {
            "v": "trim",
            "t": "Cut reflection time in half so you can chair daily war-room check-ins",
            "dWs": -3,
            "ok": false,
            "ch": "Ch 5 (Reflection)",
            "recI": "Half a reflection block, with updates pulling at it, loses much of its value."
          },
          {
            "v": "keep",
            "t": "Protect your reflection day and empower your VPs to lead the launch response",
            "dWs": 10,
            "ok": true,
            "ch": "Ch 5 (Reflection)",
            "recI": "Calm thinking before the launch gives you better choices."
          }
        ]
      },
      {
        "id": "push",
        "type": "opt",
        "label": "4. Competitor Launches a Better Product",
        "desc": "A well-funded rival unveils a faster, next-generation product and pitches your top accounts.",
        "opts": [
          {
            "v": "disc",
            "t": "Cut prices 15% immediately and rush half-tested features to match their brochure",
            "dBrand": -6,
            "ok": false,
            "ch": "Ch 4.g (Future & Innovation)",
            "recI": "Reactive discounting and rushed features hurt both quality and brand credibility."
          },
          {
            "v": "promo",
            "t": "Launch an aggressive sales blitz to lock clients into multi-year contracts before they switch",
            "dBrand": -2,
            "ok": false,
            "ch": "Ch 4.g (Future & Innovation)",
            "recI": "Hard-selling without upgrading value creates short-term noise and weakens long-term trust."
          },
          {
            "v": "val",
            "t": "Double down on client outcomes, accelerate your own next-gen roadmap, and protect delivery trust",
            "dBrand": 6,
            "ok": true,
            "ch": "Ch 4.g (Future & Innovation)",
            "recI": "Combining rock-solid reliability with focused innovation keeps top accounts loyal and margins intact."
          }
        ]
      },
      {
        "id": "comm",
        "type": "opt",
        "label": "5. Internal Rumours",
        "desc": "Employees hear whispers that a well-funded rival is targeting your top accounts, and anxiety is spreading.",
        "opts": [
          {
            "v": "hide",
            "t": "Keep the intelligence at CXO level so the floor stays focused",
            "dTax": 4,
            "ok": false,
            "ch": "Ch 6 (Ownership)",
            "recI": "Silence leaves rumour to do the briefing. Follow-up rises."
          },
          {
            "v": "email",
            "t": "Send a reassuring note that the company is in a strong position",
            "dTax": 1,
            "ok": false,
            "ch": "Ch 6 (Ownership)",
            "recI": "Reassurance without facts invites more questions and checking."
          },
          {
            "v": "open",
            "t": "Share what you know and what you don't, and plan the response together",
            "dTax": -4,
            "ok": true,
            "ch": "Ch 6 (Ownership)",
            "recI": "Honesty turns rumour into joint action. Follow-up falls."
          }
        ]
      },
      {
        "id": "rotate",
        "type": "opt",
        "label": "6. Cross-Functional Leadership Rotation",
        "desc": "Your strongest functional managers excel in their own domain but rarely understand downstream impact.",
        "opts": [
          {
            "v": "deep",
            "t": "Keep specialists in their own functions to maximize short-term efficiency",
            "dTax": 3,
            "ok": false,
            "ch": "Ch 4 (The Competency Chain)",
            "recI": "Narrow specialization deepens silos and slows cross-functional problem solving."
          },
          {
            "v": "shadow",
            "t": "Schedule quarterly inter-departmental presentations so teams share updates",
            "dTax": 1,
            "ok": false,
            "ch": "Ch 4 (The Competency Chain)",
            "recI": "Slide presentations rarely build real empathy for downstream operational realities."
          },
          {
            "v": "cross",
            "t": "Rotate high-potential managers across functions to build enterprise-wide leaders",
            "dTax": -3,
            "dQual": 5,
            "ok": true,
            "ch": "Ch 4 (The Competency Chain)",
            "recI": "Cross-functional exposure turns functional managers into true CEO's Representatives."
          }
        ]
      }
    ],
    "monkGood": "Your culture is defined by the worst behaviour you tolerate, even in a star. Stillness and integrity before a storm keep you standing. What are you tolerating today?",
    "monkBad": "When fear sets the agenda, the whole house learns that standards are negotiable. Panic is the twin of BUSYness. What would calm choose today?"
  },
  {
    "wk": 9,
    "focus": "Market Shock",
    "kicker": "Act IV: Sustaining Excellence • Week 9 of 10 • Standards Under Fire & Key Client Risk",
    "title": "The Rival Launches — Board Pressure Peaks",
    "lead": "<p>Week 9. The market shock is at full intensity.</p><p>A rival has undercut prices by 15%, an anchor client representing 35% of your revenue is demanding a 15% retroactive discount, urgent escalations are pouring in, and the Board wants tighter tracking until the storm passes.</p><p>In a storm, every shortcut looks tempting—and every standard is tested.</p>",
    "whispers": [
      {
        "who": "Board Chair",
        "txt": "“In a market storm, trust is not enough—I want daily 15-minute stand-ups or a live escalation tracker until the quarter stabilizes.”"
      },
      {
        "who": "HEAD OF BANKING & GROWTH",
        "txt": "“A 7% discount for just two nervous accounts is cheap insurance. Lose either one and the quarter goes with it.”"
      },
      {
        "who": "CHIEF OPERATING OFFICER",
        "txt": "“My floor needs a steady week. If volume falls, though, I will have idle capacity, and that costs us every day.”"
      }
    ],
    "levers": [
      {
        "id": "orders",
        "type": "slider",
        "label": "1. Weekly Loan / Deal Disbursals",
        "desc": "How many institutional deals or loan disbursals do you commit to close this week? Stay within Credit & Ops Capacity to protect asset quality.",
        "min": 3,
        "max": 10,
        "val": 7,
        "unit": " Orders"
      },
      {
        "id": "nfrHold",
        "type": "opt",
        "label": "2. Standards Under Fire",
        "desc": "How do you manage execution during the storm?",
        "opts": [
          {
            "v": "relax",
            "t": "Institute crisp 15-minute daily stand-ups until the market stabilizes",
            "dTax": 8,
            "ok": false,
            "ch": "Ch 8 (Non-Negotiables)",
            "recI": "Daily check-ins restart the Chase Machine at the worst moment."
          },
          {
            "v": "twice",
            "t": "Add a twice-weekly escalation tracker as a safety net",
            "dTax": 3,
            "ok": false,
            "ch": "Ch 8 (Non-Negotiables)",
            "recI": "A safety tracker signals doubt about owners. Follow-up rises."
          },
          {
            "v": "hold",
            "t": "Maintain established ownership routines with defined escalation thresholds rather than adding trackers",
            "dTax": -5,
            "ok": true,
            "ch": "Ch 8 (4 Non-Negotiables)",
            "recI": "Trust under pressure keeps people delivering instead of reporting."
          }
        ]
      },
      {
        "id": "stance",
        "type": "opt",
        "label": "3. Competitive Response",
        "desc": "How do you respond to the 15% price undercut?",
        "opts": [
          {
            "v": "old",
            "t": "Match the 15% cut at once and defend your volume and market share",
            "dBrand": -10,
            "ok": false,
            "ch": "Ch 3 (Incumbent Trap)",
            "recI": "Matching the cut makes you look like the newcomer. Credibility falls sharply."
          },
          {
            "v": "mid",
            "t": "Offer a quiet 7% discount, but only to the accounts most at risk",
            "dBrand": -4,
            "ok": false,
            "ch": "Ch 3 (Incumbent Trap)",
            "recI": "Selective discounts spread by word of mouth. Credibility slips."
          },
          {
            "v": "v2",
            "t": "Maintain disciplined pricing, demonstrate measurable client ROI, and reinforce compliance error-free delivery",
            "dBrand": 10,
            "ok": true,
            "ch": "Ch 3 (Strategic Renewal)",
            "recI": "Holding price while deepening impact shows what you are worth. Credibility rises sharply."
          }
        ]
      },
      {
        "id": "board",
        "type": "opt",
        "label": "4. Key Client Dependency Threat",
        "desc": "One anchor client representing 35% of revenue demands a 15% retroactive discount or threatens to walk.",
        "opts": [
          {
            "v": "busy",
            "t": "Grant the 15% discount immediately to avoid a sudden revenue cliff this quarter",
            "dWs": -5,
            "ok": false,
            "ch": "Ch 3 & 4.d (Client Concentration)",
            "recI": "Caving to margin pressure permanently resets pricing power and invites repeated demands."
          },
          {
            "v": "dept",
            "t": "Offer extra custom services free of charge to appease them without lowering the headline rate",
            "dWs": -2,
            "ok": false,
            "ch": "Ch 3 & 4.d (Client Concentration)",
            "recI": "Unpriced custom work silently drains delivery capacity and inflates hidden rework."
          },
          {
            "v": "clear",
            "t": "Hold value-based pricing, present measurable ROI, and accelerate new-account diversification",
            "dWs": 5,
            "ok": true,
            "ch": "Ch 3 & 4.d (Client Concentration)",
            "recI": "Refusing margin erosion while diversifying revenue protects profitability and removes single-client hostage risk."
          }
        ]
      },
      {
        "id": "auth",
        "type": "opt",
        "label": "5. Crisis Decision Authority",
        "desc": "Clients are calling with urgent escalations during the market shock—who holds authority to act?",
        "opts": [
          {
            "v": "ceo",
            "t": "Route every client decision to your office for consistency",
            "dTax": 5,
            "ok": false,
            "ch": "Ch 4.h (CEO's Rep)",
            "recI": "Every answer waits for you. Follow-up rises."
          },
          {
            "v": "vp",
            "t": "Let teams respond once the relevant VP has signed off",
            "dTax": 2,
            "ok": false,
            "ch": "Ch 4.h (CEO's Rep)",
            "recI": "Sign-offs slow the response and add chasing."
          },
          {
            "v": "rep",
            "t": "Let front-line leaders decide and answer for the outcome",
            "dTax": -4,
            "dQual": 4,
            "ok": true,
            "ch": "Ch 10 (Decentralized)",
            "recI": "Those closest to clients act for the whole company. Follow-up falls and quality rises."
          }
        ]
      },
      {
        "id": "phase90",
        "type": "opt",
        "label": "6. First 90 Days Phased Rollout",
        "desc": "Energized by progress, the Board urges you to launch all 5 remaining transformation pillars in 30 days.",
        "opts": [
          {
            "v": "all5",
            "t": "Launch all 5 pillars at once while boardroom momentum is high",
            "dTax": 5,
            "dWs": -5,
            "ok": false,
            "ch": "Ch 9 (Build)",
            "recI": "Launching everything simultaneously overwhelms teams and revives the Chase Machine."
          },
          {
            "v": "consult",
            "t": "Bring in external change consultants to run all 5 workstreams in parallel",
            "dTax": 3,
            "dWs": -2,
            "ok": false,
            "ch": "Ch 9 (Build)",
            "recI": "Outsourced parallel workstreams create compliance theatre without internal ownership."
          },
          {
            "v": "sequence",
            "t": "Sequence the rollout in disciplined 90-day phases so each habit sticks",
            "dTax": -3,
            "dWs": 5,
            "ok": true,
            "ch": "Ch 9 (Build)",
            "recI": "Disciplined phased execution embeds each new standard permanently without burnout."
          }
        ]
      }
    ],
    "monkGood": "Gold is tested in fire. When fear urged you to discount and micromanage, you held your four non-negotiables. Which one will fear test next?",
    "monkBad": "Under pressure, old habits knock loudly. Let them back in and a passing storm leaves lasting damage. Which habit returns first when you are afraid?"
  },
  {
    "wk": 10,
    "focus": "Sustaining Greatness",
    "kicker": "Act IV: Sustaining Excellence • Week 10 of 10 • Partner Reliability & Lasting Continuity",
    "title": "Ecosystem Co-Creation & Never Arriving",
    "lead": "<p>Final week. Deals are strong again. Suppliers still work to uneven schedules, and new initiatives are filling the backlog.</p><p>Your Board asks one question: does this performance depend on you, or on a leadership bench that can sustain it without you?</p>",
    "whispers": [
      {
        "who": "CHIEF OPERATING OFFICER",
        "txt": "“We finally have processes that work. Change them again and we invite the old chaos back. Lock them.”"
      },
      {
        "who": "Board Chair",
        "txt": "“If you were away for three months, what would break? We need an answer we can trust.”"
      },
      {
        "who": "HEAD OF CORE BANKING & VENDORS",
        "txt": "“Our fintech partners set our real speed. Building one standard with them means sharing information, and some control.”"
      }
    ],
    "levers": [
      {
        "id": "orders",
        "type": "slider",
        "label": "1. Weekly Loan / Deal Disbursals",
        "desc": "How many institutional deals or loan disbursals do you commit to close this week? Stay within Credit & Ops Capacity to protect asset quality.",
        "min": 3,
        "max": 10,
        "val": 8,
        "unit": " Orders"
      },
      {
        "id": "eco",
        "type": "opt",
        "label": "2. Partner & Supplier Standards",
        "desc": "Extend reliability standards outside?",
        "opts": [
          {
            "v": "int",
            "t": "Perfect internal reliability first, then extend standards to fintech partners",
            "dBrand": -3,
            "chainIdx": 6,
            "ok": false,
            "ch": "Ch 7 & 8 (Zero-Follow-Up Excellence)",
            "recI": "Your promises still depend on partners who work differently. Credibility slips."
          },
          {
            "v": "sla",
            "t": "Write tighter delivery penalties into every core-banking fintech partner contract",
            "dBrand": 1,
            "chainIdx": 6,
            "ok": false,
            "ch": "Ch 7 & 8 (Zero-Follow-Up Excellence)",
            "recI": "Penalties encourage compliance, not co-creation. The gain is small."
          },
          {
            "v": "nfre",
            "t": "Build one reliability standard with fintech partners and share data",
            "dBrand": 8,
            "chainIdx": 6,
            "ok": true,
            "ch": "Ch 7 & 8 (Zero-Follow-Up Excellence)",
            "recI": "Partners help design the standard they must keep. Credibility rises sharply."
          }
        ]
      },
      {
        "id": "proto",
        "type": "opt",
        "label": "3. Process Evolution",
        "desc": "How will policies and processes stay sharp?",
        "opts": [
          {
            "v": "stat",
            "t": "Lock the proven processes so that delivery stays predictable",
            "dQual": -4,
            "ok": false,
            "ch": "Ch 9 (Phase 12)",
            "recI": "Frozen processes age while customers move on. Quality falls."
          },
          {
            "v": "ann",
            "t": "Review all processes thoroughly at the annual offsite",
            "dQual": 1,
            "ok": false,
            "ch": "Ch 9 (Phase 12)",
            "recI": "A yearly review catches some problems, late."
          },
          {
            "v": "iter",
            "t": "Keep core reliability standards non-negotiable while empowering teams to refine processes continuously",
            "dQual": 6,
            "ok": true,
            "ch": "Ch 9 (Prototyping)",
            "recI": "Teams keep improving the systems they use. Quality rises."
          }
        ]
      },
      {
        "id": "sub",
        "type": "opt",
        "label": "4. Preventing Busywork Drift",
        "desc": "New initiatives are crowding the backlog again.",
        "opts": [
          {
            "v": "none",
            "t": "Capitalize on momentum by greenlighting the highest-potential new projects",
            "dTax": 4,
            "ok": false,
            "ch": "Ch 10 (Long Game)",
            "recI": "Success refills the backlog. Follow-up returns."
          },
          {
            "v": "cap",
            "t": "Ask each department to police its own project workload",
            "dTax": 1,
            "ok": false,
            "ch": "Ch 10 (Long Game)",
            "recI": "Departments rarely stop their own favourites."
          },
          {
            "v": "stop",
            "t": "Decide every quarter what to stop before adding anything new",
            "dTax": -5,
            "ok": true,
            "ch": "Ch 10 (Sustaining)",
            "recI": "Stopping becomes a habit, and follow-up falls."
          }
        ]
      },
      {
        "id": "succ",
        "type": "opt",
        "label": "5. Leadership Continuity",
        "desc": "The Board asks how you will ensure this High-Performance culture outlasts any single leader.",
        "opts": [
          {
            "v": "one",
            "t": "Remain the final sign-off on key calls to safeguard hard-won standards",
            "dWs": -5,
            "ok": false,
            "ch": "Ch 10 (Decentralized)",
            "recI": "Standards depend on one calendar. Your space to think shrinks."
          },
          {
            "v": "dep",
            "t": "Groom a strong deputy to shadow you on critical decisions",
            "dWs": 1,
            "ok": false,
            "ch": "Ch 10 (Decentralized)",
            "recI": "A deputy shares the load, but dependence simply gains a second name."
          },
          {
            "v": "pipe",
            "t": "Build shared ownership and ready successors so greatness outlasts you",
            "dWs": 6,
            "ok": true,
            "ch": "Ch 10 (Sustaining)",
            "recI": "Leadership spreads across the organization, and your time opens up."
          }
        ]
      },
      {
        "id": "ecoLegacy",
        "type": "opt",
        "label": "6. Elevating Your Industry Ecosystem",
        "desc": "Smaller fintech partners and industry peers ask to learn your No-Follow-Up operating system.",
        "opts": [
          {
            "v": "guard",
            "t": "Guard your operating system as a strict trade secret to protect your edge",
            "dBrand": -2,
            "ok": false,
            "ch": "Ch 8 & 10 (Ecosystem Legacy)",
            "recI": "Guarding best practices too narrowly limits partner reliability and ecosystem growth."
          },
          {
            "v": "charge",
            "t": "License it only to non-competing firms for a high consulting fee",
            "dBrand": 0,
            "ok": false,
            "ch": "Ch 8 & 10 (Ecosystem Legacy)",
            "recI": "Transactional sharing misses the deeper goodwill and ecosystem alignment."
          },
          {
            "v": "share",
            "t": "Openly mentor fintech partners and peers—elevating the entire ecosystem lifts everyone",
            "dBrand": 5,
            "dQual": 4,
            "ok": true,
            "ch": "Ch 8 & 10 (Ecosystem Legacy)",
            "recI": "Mentoring partners and peers builds unmatched brand stature and a resilient ecosystem."
          }
        ]
      }
    ],
    "monkGood": "Greatness is not a summit you conquer once; it is a garden you tend every season. What will you tend when no crisis forces you to?",
    "monkBad": "Even a great temple gathers dust if no one tends it. Mistake achievement for arrival and today's triumph becomes tomorrow's BUSYness. What have you stopped questioning?"
  }
];
