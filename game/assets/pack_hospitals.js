const WEEKS_HOSPITALS = [
  {
    "wk": 1,
    "focus": "Week 1 Kickoff",
    "kicker": "Act I: See the Mirror • Week 1 of 10 • Kickoff & Rising Demand",
    "title": "Strong Demand, Tight Deadlines",
    "lead": "Week 1. You are the Hospital CEO of a fast-growing multi-specialty hospital. Patient inflow is strong, yet 25% of clinical & administrative capacity is lost to chasing—delayed discharges, missing lab reports, OT scheduling bottlenecks, and escalated family complaints.",
    "whispers": [
      {
        "role": "HEAD OF PATIENT SERVICES",
        "img": "cxo_sales.jpg",
        "txt": "“OPD and elective surgery bookings are surging! Let's admit every patient now—wards and OT teams will stretch to accommodate them.”"
      },
      {
        "role": "MEDICAL SUPERINTENDENT",
        "img": "cxo_production.jpg",
        "txt": "“Half my day goes into chasing billing, pharmacy, and nursing just to clear patient discharges. Give me two more floor coordinators.”"
      },
      {
        "role": "CLINICAL HR & CREDENTIALING",
        "img": "cxo_hr.jpg",
        "txt": "“We have 12 nursing and resident openings before next week's roster. If we do full protocol checks, wards will open short-staffed.”"
      }
    ],
    "levers": [
      {
        "id": "orders",
        "type": "slider",
        "label": "1. Weekly Patient Case Intake",
        "desc": "How many elective & IPD patient cases do you commit to admit this week? Stay within Clinical Capacity to protect patient safety.",
        "min": 2,
        "max": 10,
        "val": 7,
        "unit": " Orders"
      },
      {
        "id": "coords",
        "type": "opt",
        "label": "2. Chasing Discharges & Lab Reports",
        "desc": "Patient discharges routinely take 6+ hours because billing, pharmacy, and nursing wait to be chased.",
        "opts": [
          {
            "v": "no",
            "t": "Set direct ownership: each department owns its discharge SLA with automatic early escalation",
            "dTax": -7,
            "ok": true,
            "ch": "Ch 1 & 8 (Zero-Follow-Up Culture)",
            "recT": "Chasing Discharges & Lab Reports",
            "recI": "Clear ownership eliminates chasing and frees beds and clinical capacity."
          },
          {
            "v": "one",
            "t": "Hire two more floor coordinators to chase departments daily",
            "dTax": 3,
            "ok": false,
            "ch": "Ch 1 (Chase Machine)",
            "recT": "Chasing Discharges & Lab Reports",
            "recI": "Coordinators create dependency: departments wait to be chased instead of owning turnaround times."
          },
          {
            "v": "yes",
            "t": "Personally review every pending discharge file each evening",
            "dTax": 10,
            "ok": false,
            "ch": "Ch 1 (Chase Machine)",
            "recT": "Chasing Discharges & Lab Reports",
            "recI": "Micromanaging turns the Hospital CEO into the bottleneck."
          }
        ]
      },
      {
        "id": "hire",
        "type": "opt",
        "label": "3. Urgent Nursing & Resident Hiring",
        "desc": "12 clinical seats are open before next week's shift roster.",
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
            "recT": "Urgent Nursing & Resident Hiring",
            "recI": "Rushed clinical hiring increases medication errors and NABH audit risk."
          },
          {
            "v": "contract",
            "t": "Put existing nurses on permanent double shifts",
            "lagWk": 3,
            "lagQual": -4,
            "chainIdx": 0,
            "ok": false,
            "ch": "Ch 4.a (Recruitment)",
            "recT": "Urgent Nursing & Resident Hiring",
            "recI": "Permanent double shifts cause burnout and serious clinical errors."
          },
          {
            "v": "rigor",
            "t": "Enforce clinical skill & protocol checks; use vetted locum/agency staff to bridge the gap",
            "invCost": 2,
            "lagWk": 3,
            "lagQual": 10,
            "chainIdx": 0,
            "ok": true,
            "ch": "Ch 4.a (Recruitment)",
            "recT": "Urgent Nursing & Resident Hiring",
            "recI": "Protecting clinical standards safeguards patient safety and hospital trust."
          }
        ]
      },
      {
        "id": "meet",
        "type": "opt",
        "label": "4. CEO Calendar & Firefighting",
        "desc": "Your day is consumed by routine vendor bills, bed requests, and minor escalations.",
        "opts": [
          {
            "v": "vis",
            "t": "Keep an open door for every operational issue so nothing slips",
            "dWs": -6,
            "ok": false,
            "ch": "Ch 1 (Meetings)",
            "recI": "Solving routine problems trains department heads to escalate instead of own.",
            "recT": "CEO Calendar & Firefighting"
          },
          {
            "v": "short",
            "t": "Stay at the hospital until midnight clearing admin files",
            "dWs": -2,
            "ok": false,
            "ch": "Ch 1 (Meetings)",
            "recI": "Late-night heroics exhaust leadership without fixing broken workflows.",
            "recT": "CEO Calendar & Firefighting"
          },
          {
            "v": "dec",
            "t": "Delegate routine approvals with clear guardrails and protect 2 hours daily for clinical strategy",
            "dWs": 6,
            "dTax": -4,
            "ok": true,
            "ch": "Ch 1 (Decision Meetings)",
            "recI": "Protecting reflection space lets you build safer hospital systems.",
            "recT": "CEO Calendar & Firefighting"
          }
        ]
      },
      {
        "id": "mirror",
        "type": "opt",
        "label": "5. Patient Family Escalations",
        "desc": "Anxious families are bypassing ward managers and walking straight into your office.",
        "opts": [
          {
            "v": "memo",
            "t": "Personally handle every family complaint to calm them quickly",
            "dBrand": -2,
            "lagWk": 2,
            "lagQual": -2,
            "ok": false,
            "ch": "Ch 8 (CEO Mirror)",
            "recI": "Bypassing clinical leads undermines floor authority and floods your desk.",
            "recT": "Patient Family Escalations"
          },
          {
            "v": "hr",
            "t": "Create a weekly grievance committee to log all complaints",
            "dBrand": 1,
            "ok": false,
            "ch": "Ch 8 (CEO Mirror)",
            "recI": "Committees delay care and add paperwork without fixing root causes.",
            "recT": "Patient Family Escalations"
          },
          {
            "v": "model",
            "t": "Listen with empathy, then route resolution through the accountable Nursing/Clinical lead with a 2-hour SLA",
            "dBrand": 4,
            "ok": true,
            "ch": "Ch 8 (CEO Mirror)",
            "recI": "Structured accountability builds trust in the entire hospital.",
            "recT": "Patient Family Escalations"
          }
        ]
      },
      {
        "id": "ceoAudit",
        "type": "opt",
        "label": "6. OT & Ward Readiness Standards",
        "desc": "Two surgical wards submitted incomplete infection-control checklists.",
        "opts": [
          {
            "v": "stay",
            "t": "Sign them off for now and audit next month",
            "dTax": 4,
            "dWs": -5,
            "ok": false,
            "ch": "Ch 1 (The BUSYness Mirror)",
            "recI": "Skipping safety checks risks hospital-acquired infections and reputation damage.",
            "recT": "OT & Ward Readiness Standards"
          },
          {
            "v": "ea",
            "t": "Complete the checklists yourself over the weekend",
            "dTax": 2,
            "dWs": -2,
            "ok": false,
            "ch": "Ch 1 (The BUSYness Mirror)",
            "recI": "Doing your leads' work prevents them from owning patient safety.",
            "recT": "OT & Ward Readiness Standards"
          },
          {
            "v": "delegate",
            "t": "Hold a 24-hour structured walkthrough with the CNO to lock NABH standards before opening",
            "dTax": -3,
            "dWs": 6,
            "ok": true,
            "ch": "Ch 1 (The BUSYness Mirror)",
            "recI": "Upfront clinical discipline prevents costly complications.",
            "recT": "OT & Ward Readiness Standards"
          }
        ]
      }
    ],
    "monkGood": "A calm opening week, my friend—you chose clinical ownership and patient safety over frantic chasing.",
    "monkBad": "Notice how quickly firefighting filled the wards, my friend—when leadership chases every file, teams stop owning care."
  },
  {
    "wk": 2,
    "focus": "Purpose & Friction",
    "kicker": "Act I: See the Mirror • Week 2 of 10 • Purpose, Fit & Talent Pressure",
    "title": "New Hires, Purpose Gap & A Tempting Bid",
    "lead": "Week 2. Patient inflow is climbing. New nurses and residents arrived today and ward leads want them on live ICU/ward shifts immediately. A corporate TPA wants a deeply discounted surgical package, purpose is fading into dry billing targets, and a rival hospital chain just offered a 35% revenue-share hike to poach two star surgeons.",
    "whispers": [
      {
        "role": "MEDICAL SUPERINTENDENT",
        "img": "cxo_production.jpg",
        "txt": "“Wards are full—put the new nurses straight onto live shifts tomorrow. They'll pick up our protocols on the floor.”"
      },
      {
        "role": "HEAD OF PATIENT SERVICES",
        "img": "cxo_sales.jpg",
        "txt": "“A large corporate TPA wants a 25% discounted surgical package. Low margin, tight turnaround, but it fills beds fast.”"
      },
      {
        "role": "CLINICAL HR & CREDENTIALING",
        "img": "cxo_hr.jpg",
        "txt": "“A rival chain offered a 35% higher revenue share to our two star surgeons. Match it today or we lose our flagship OT revenue.”"
      }
    ],
    "levers": [
      {
        "id": "orders",
        "type": "slider",
        "label": "1. Weekly Patient Case Intake",
        "desc": "How many elective & IPD patient cases do you commit to admit this week? Stay within Clinical Capacity to protect patient safety.",
        "min": 3,
        "max": 10,
        "val": 6,
        "unit": " Orders"
      },
      {
        "id": "train",
        "type": "opt",
        "label": "2. New Nurse & Resident Onboarding",
        "desc": "New clinical staff arrived; wards want them on live shifts on Day 1.",
        "opts": [
          {
            "v": "short",
            "t": "Put them straight onto live shifts tomorrow",
            "dQual": -6,
            "lagWk": 4,
            "lagQual": -6,
            "lagBrand": -2,
            "chainIdx": 1,
            "ok": false,
            "ch": "Ch 4.b (Training)",
            "recT": "New Nurse & Resident Onboarding",
            "recI": "Untrained clinical staff make protocol mistakes that harm patients and credibility."
          },
          {
            "v": "buddy",
            "t": "Hand them the SOP binder and ask them to read it between shifts",
            "dQual": -1,
            "lagWk": 4,
            "lagQual": -2,
            "chainIdx": 1,
            "ok": false,
            "ch": "Ch 4.b (Training)",
            "recI": "Binders without mentoring leave dangerous gaps in bedside care.",
            "recT": "New Nurse & Resident Onboarding"
          },
          {
            "v": "rigor",
            "t": "Run a structured 2-week clinical protocol & buddy-mentoring induction first",
            "invCost": 2.5,
            "dQual": 7,
            "lagWk": 4,
            "lagQual": 5,
            "chainIdx": 1,
            "ok": true,
            "ch": "Ch 4.b (Training)",
            "recT": "New Nurse & Resident Onboarding",
            "recI": "Rigorous onboarding builds confident clinicians and zero-defect care."
          }
        ]
      },
      {
        "id": "bid",
        "type": "opt",
        "label": "3. Low-Margin Corporate TPA Package",
        "desc": "A corporate TPA demands a 25% discounted package with heavy custom reporting.",
        "opts": [
          {
            "v": "sign",
            "t": "Accept it immediately to boost bed occupancy",
            "dBrand": -8,
            "lagWk": 4,
            "lagBrand": -6,
            "lagTax": 5,
            "chainIdx": 3,
            "ok": false,
            "ch": "Ch 4.d (Sales)",
            "recT": "Low-Margin Corporate TPA Package",
            "recI": "Below-cost packages strain clinical teams and erode surplus."
          },
          {
            "v": "half",
            "t": "Accept it and ask OTs to run extra Sunday shifts",
            "dBrand": -3,
            "dTax": 3,
            "chainIdx": 3,
            "ok": false,
            "ch": "Ch 4.d (Sales)",
            "recI": "Weekend overload burns out surgeons and nursing staff.",
            "recT": "Low-Margin Corporate TPA Package"
          },
          {
            "v": "pass",
            "t": "Decline the discounted custom terms; offer transparent standard packages backed by superior clinical outcomes",
            "dBrand": 2,
            "chainIdx": 3,
            "ok": true,
            "ch": "Ch 4.d (Sales)",
            "recT": "Low-Margin Corporate TPA Package",
            "recI": "Pricing discipline protects care quality and financial sustainability."
          }
        ]
      },
      {
        "id": "purpGap",
        "type": "opt",
        "label": "4. Purpose vs. Billing Targets",
        "desc": "Clinicians feel reduced to revenue-per-bed spreadsheets instead of healing.",
        "opts": [
          {
            "v": "kpi",
            "t": "Send a motivational memo about patient care",
            "dBrand": -3,
            "ok": false,
            "ch": "Ch 2 (Purpose)",
            "recI": "Memos ring hollow when daily meetings only discuss billing.",
            "recT": "Purpose vs. Billing Targets"
          },
          {
            "v": "poster",
            "t": "Add stricter daily billing quotas per department",
            "dBrand": -1,
            "ok": false,
            "ch": "Ch 2 (Purpose)",
            "recI": "Quota pressure erodes medical ethics and staff morale.",
            "recT": "Purpose vs. Billing Targets"
          },
          {
            "v": "trans",
            "t": "Cut low-value admin reporting and anchor department reviews on patient outcomes & safety",
            "dBrand": 2,
            "dQual": 3,
            "ok": true,
            "ch": "Ch 2 (Purpose)",
            "recI": "Reconnecting daily work to healing reignites clinical pride.",
            "recT": "Purpose vs. Billing Targets"
          }
        ]
      },
      {
        "id": "dash",
        "type": "opt",
        "label": "5. Rival Poaching Star Surgeons",
        "desc": "A rival chain offered a 35% higher revenue share to two star specialists.",
        "opts": [
          {
            "v": "many",
            "t": "Secretly match the 35% hike for just those two",
            "dTax": 5,
            "ok": false,
            "ch": "Ch 2 & 4 (Retention & Purpose)",
            "recI": "Secret deals fracture specialist trust and trigger more demands.",
            "recT": "Rival Poaching Star Surgeons"
          },
          {
            "v": "both",
            "t": "Let them leave without reviewing why specialists feel under-supported",
            "dTax": 2,
            "ok": false,
            "ch": "Ch 2 & 4 (Retention & Purpose)",
            "recI": "Ignoring retention signals risks losing entire departments.",
            "recT": "Rival Poaching Star Surgeons"
          },
          {
            "v": "one",
            "t": "Have an honest growth & clinical-excellence conversation while building a strong second-line specialist bench",
            "dTax": -4,
            "ok": true,
            "ch": "Ch 2 & 4 (Retention & Purpose)",
            "recI": "Transparent growth and bench strength protect the hospital long-term.",
            "recT": "Rival Poaching Star Surgeons"
          }
        ]
      },
      {
        "id": "purpHire",
        "type": "opt",
        "label": "6. Clinical Protocol Modernization",
        "desc": "Senior doctors note two diagnostic pathways are outdated.",
        "opts": [
          {
            "v": "hire",
            "t": "Wait until the next 2-year NABH renewal cycle",
            "dQual": -4,
            "dTax": 3,
            "ok": false,
            "ch": "Ch 2 (Purpose)",
            "recI": "Outdated protocols lengthen stays and hurt clinical outcomes.",
            "recT": "Clinical Protocol Modernization"
          },
          {
            "v": "prob",
            "t": "Mandate a generic software template without doctor input",
            "dTax": 2,
            "ok": false,
            "ch": "Ch 2 (Purpose)",
            "recI": "Top-down templates without clinician buy-in get ignored.",
            "recT": "Clinical Protocol Modernization"
          },
          {
            "v": "pass",
            "t": "Convene clinical leads this month to update evidence-based care pathways",
            "dQual": 4,
            "dBrand": 3,
            "ok": true,
            "ch": "Ch 2 (Purpose)",
            "recI": "Modern protocols improve recovery times and hospital reputation.",
            "recT": "Clinical Protocol Modernization"
          }
        ]
      }
    ],
    "monkGood": "You protected clinical standards and healing purpose over empty occupancy, my friend—trust grows quietly from such discipline.",
    "monkBad": "When a hospital trades clinical rigor for quick occupancy, my friend, both patients and clinicians feel the strain."
  },
  {
    "wk": 3,
    "focus": "Strategy & Promo",
    "kicker": "Act I: See the Mirror • Week 3 of 10 • Strategy, Focus & Promotion",
    "title": "Strategic Choices & A Key Promotion",
    "lead": "Week 3. Growth is exposing hospital silos. Patient Services promised private rooms and fast OT slots that Clinical Ops cannot deliver on time. An NABH/JCI quality audit is 30 days away, biomedical equipment calibration was skipped, and two department chiefs are protecting their own turf.",
    "whispers": [
      {
        "role": "CNO & NABH QUALITY HEAD",
        "img": "cxo_quality.jpg",
        "txt": "“NABH audit files are incomplete across three wards. Let's pull senior nurses off patient rounds for two weeks to compile records.”"
      },
      {
        "role": "HEAD OF PATIENT SERVICES",
        "img": "cxo_sales.jpg",
        "txt": "“We hit our admission targets! If OT and wards can't clear beds fast enough, that's their operational problem.”"
      },
      {
        "role": "MEDICAL SUPERINTENDENT",
        "img": "cxo_production.jpg",
        "txt": "“Admissions over-booked elective surgeries without checking ICU bed capacity. Now families are angry at us.”"
      }
    ],
    "levers": [
      {
        "id": "orders",
        "type": "slider",
        "label": "1. Weekly Patient Case Intake",
        "desc": "How many elective & IPD patient cases do you commit to admit this week? Stay within Clinical Capacity to protect patient safety.",
        "min": 3,
        "max": 10,
        "val": 6,
        "unit": " Orders"
      },
      {
        "id": "lines",
        "type": "opt",
        "label": "2. Admissions vs. Clinical Ops Clash",
        "desc": "Patient Services over-booked OTs without checking ICU/ward capacity.",
        "opts": [
          {
            "v": "all",
            "t": "Tell both heads to coordinate better verbally",
            "dTax": 6,
            "ok": false,
            "ch": "Ch 3 (Strategy)",
            "recT": "Admissions vs. Clinical Ops Clash",
            "recI": "Verbal appeals don't fix conflicting incentives."
          },
          {
            "v": "cut1",
            "t": "Personally approve every elective surgery schedule",
            "dWs": 3,
            "dTax": -1,
            "ok": false,
            "ch": "Ch 3 (Strategy)",
            "recI": "Centralizing schedules traps the CEO in daily operations.",
            "recT": "Admissions vs. Clinical Ops Clash"
          },
          {
            "v": "focus",
            "t": "Align Admissions and Clinical Ops on live bed/OT capacity and shared patient-turnaround scorecards",
            "dWs": 10,
            "dTax": -6,
            "ok": true,
            "ch": "Ch 3 (Saying NO)",
            "recT": "Admissions vs. Clinical Ops Clash",
            "recI": "Shared truth ends turf wars and protects patient flow."
          }
        ]
      },
      {
        "id": "promo",
        "type": "opt",
        "label": "3. NABH / JCI Audit Crunch",
        "desc": "Audit documentation is behind across three clinical departments.",
        "opts": [
          {
            "v": "tenure",
            "t": "Pull senior nurses off bedside rounds for a 2-week paperwork blitz",
            "dTax": 5,
            "dQual": -4,
            "lagWk": 5,
            "lagQual": -5,
            "chainIdx": 2,
            "ok": false,
            "ch": "Ch 4.c (Promotion)",
            "recT": "NABH / JCI Audit Crunch",
            "recI": "Paperwork blitzes hurt bedside care and repeat every audit."
          },
          {
            "v": "acting",
            "t": "Hire an external consultant to write polished files overnight",
            "dTax": 2,
            "lagWk": 5,
            "lagQual": -2,
            "chainIdx": 2,
            "ok": false,
            "ch": "Ch 4.c (Promotion)",
            "recI": "Cosmetic files hide real patient-safety gaps.",
            "recT": "NABH / JCI Audit Crunch"
          },
          {
            "v": "ready",
            "t": "Embed simple real-time quality checklists into daily clinical handovers",
            "dTax": -5,
            "dQual": 4,
            "lagWk": 5,
            "lagQual": 5,
            "chainIdx": 2,
            "ok": true,
            "ch": "Ch 4.c (Promotion)",
            "recT": "NABH / JCI Audit Crunch",
            "recI": "Daily quality habits make accreditation effortless."
          }
        ]
      },
      {
        "id": "strat",
        "type": "opt",
        "label": "4. Biomedical Equipment Calibration",
        "desc": "Diagnostic imaging and ICU monitors have had minor glitches.",
        "opts": [
          {
            "v": "wide",
            "t": "Defer preventive calibration until next quarter to save cash",
            "dTax": 4,
            "ok": false,
            "ch": "Ch 3 (Strategy)",
            "recI": "Deferred calibration risks mid-procedure failure and patient harm.",
            "recT": "Biomedical Equipment Calibration"
          },
          {
            "v": "three",
            "t": "Wait for a breakdown and call emergency service vendors",
            "dTax": 1,
            "ok": false,
            "ch": "Ch 3 (Strategy)",
            "recI": "Emergency repairs cost more and halt critical care.",
            "recT": "Biomedical Equipment Calibration"
          },
          {
            "v": "choice",
            "t": "Approve preventive biomedical maintenance now with clear uptime ownership",
            "dTax": -4,
            "dBrand": 5,
            "ok": true,
            "ch": "Ch 3 (Strategy)",
            "recI": "Proactive maintenance protects clinical reliability and safety.",
            "recT": "Biomedical Equipment Calibration"
          }
        ]
      },
      {
        "id": "filter",
        "type": "opt",
        "label": "5. Department Turf Wars",
        "desc": "Cardiology and Internal Medicine refuse to share ICU step-down beds.",
        "opts": [
          {
            "v": "run",
            "t": "Keep beds strictly siloed to avoid doctor conflict",
            "dWs": -5,
            "ok": false,
            "ch": "Ch 2 (Purpose Filter)",
            "recI": "Siloed beds waste capacity while patients wait in ER.",
            "recT": "Department Turf Wars"
          },
          {
            "v": "ext",
            "t": "Reassign beds abruptly without consulting clinical heads",
            "dWs": -2,
            "ok": false,
            "ch": "Ch 2 (Purpose Filter)",
            "recI": "Abrupt mandates trigger passive resistance.",
            "recT": "Department Turf Wars"
          },
          {
            "v": "defer",
            "t": "Establish patient-first shared bed protocols led by the Medical Superintendent",
            "dWs": 5,
            "ok": true,
            "ch": "Ch 2 (Purpose Filter)",
            "recI": "One-hospital collaboration unlocks immediate capacity.",
            "recT": "Department Turf Wars"
          }
        ]
      },
      {
        "id": "stopList",
        "type": "opt",
        "label": "6. Patient Feedback & Discharge Experience",
        "desc": "Post-discharge surveys show frustration with billing clarity.",
        "opts": [
          {
            "v": "push",
            "t": "Ignore the survey—patients always complain about hospital bills",
            "dTax": 4,
            "dWs": -4,
            "ok": false,
            "ch": "Ch 3 (Strategy)",
            "recI": "Dismissing valid feedback destroys word-of-mouth referrals.",
            "recT": "Patient Feedback & Discharge Experience"
          },
          {
            "v": "rank",
            "t": "Warn billing clerks with salary cuts for complaints",
            "dTax": 2,
            "dWs": -2,
            "ok": false,
            "ch": "Ch 3 (Strategy)",
            "recI": "Fear-based policing creates anxiety without fixing process handoffs.",
            "recT": "Patient Feedback & Discharge Experience"
          },
          {
            "v": "cut",
            "t": "Introduce transparent daily estimate updates and a 2-hour discharge standard",
            "dTax": -3,
            "dWs": 5,
            "ok": true,
            "ch": "Ch 3 (Strategy)",
            "recI": "Transparent billing builds deep family trust.",
            "recT": "Patient Feedback & Discharge Experience"
          }
        ]
      }
    ],
    "monkGood": "Silos melted because you aligned every team around the patient, my friend—quiet systems always heal faster than blame.",
    "monkBad": "When clinical departments guard their own turf, my friend, the patient waits and trust quietly drains away."
  },
  {
    "wk": 4,
    "focus": "Ownership & Chain",
    "kicker": "Act II: Fix the Engine • Week 4 of 10 • Quality, Cash Flow & Trust",
    "title": "Defects, Silos & Culture Before Structure",
    "lead": "Week 4. Your new 40-bed wing is open (+20% capacity), but growing pains hit hard. Two major insurance TPAs delayed ₹12 Cr in claim settlements by 45 days, tightening cash flow. Meanwhile, a lab reporting error reached a patient, and department heads want to redraw the hospital org chart.",
    "whispers": [
      {
        "role": "CHIEF FINANCIAL OFFICER",
        "img": "cxo_cfo.jpg",
        "txt": "“Two major TPAs delayed ₹12 Cr in claims by 45 days. Offer steep cash-patient discounts or freeze clinical training until cash stabilizes.”"
      },
      {
        "role": "CNO & NABH QUALITY HEAD",
        "img": "cxo_quality.jpg",
        "txt": "“A pathology lab transcription error reached a patient. Let's add a manual 3-signature gate on every lab report.”"
      },
      {
        "role": "HEAD OF PATIENT SERVICES",
        "img": "cxo_sales.jpg",
        "txt": "“The patient's family is upset. Promise them a complete re-test and specialist review by tonight—even if the lab is overloaded.”"
      }
    ],
    "levers": [
      {
        "id": "orders",
        "type": "slider",
        "label": "1. Weekly Patient Case Intake",
        "desc": "How many elective & IPD patient cases do you commit to admit this week? Stay within Clinical Capacity to protect patient safety.",
        "min": 3,
        "max": 10,
        "val": 6,
        "unit": " Orders"
      },
      {
        "id": "rework",
        "type": "opt",
        "label": "2. Lab Reporting Error",
        "desc": "A transcription error affected a patient's diagnostic report.",
        "opts": [
          {
            "v": "patch",
            "t": "Add a 3-signature manual gate on every future lab report",
            "dQual": -5,
            "dBrand": -5,
            "chainIdx": 4,
            "ok": false,
            "ch": "Ch 4.e (Delivery)",
            "recT": "Lab Reporting Error",
            "recI": "Extra manual gates slow critical reports without fixing root causes."
          },
          {
            "v": "inspect",
            "t": "Reprimand the lab technician and issue a quiet correction",
            "dTax": 4,
            "dQual": 1,
            "chainIdx": 4,
            "ok": false,
            "ch": "Ch 4.e (Delivery)",
            "recI": "Blaming individuals hides systemic workflow flaws.",
            "recT": "Lab Reporting Error"
          },
          {
            "v": "root",
            "t": "Fix the root cause in lab-to-EMR integration and empower technicians with automated validation",
            "invCost": 2.5,
            "dQual": 7,
            "dBrand": 5,
            "chainIdx": 4,
            "ok": true,
            "ch": "Ch 4.e (Delivery)",
            "recT": "Lab Reporting Error",
            "recI": "Process fixes eliminate errors while keeping turnaround fast."
          }
        ]
      },
      {
        "id": "role",
        "type": "opt",
        "label": "3. TPA & Insurance Receivable Crunch",
        "desc": "₹12 Cr in TPA/insurance claims is delayed 45 days.",
        "opts": [
          {
            "v": "arb",
            "t": "Offer steep discounts on all procedures to pull cash in fast",
            "dTax": 6,
            "ok": false,
            "ch": "Ch 6 (Silos)",
            "recT": "TPA & Insurance Receivable Crunch",
            "recI": "Panic discounting destroys hospital margins and brand positioning."
          },
          {
            "v": "comm",
            "t": "Freeze clinical training and equipment upgrades while personally chasing TPAs",
            "dTax": 3,
            "dWs": -3,
            "ok": false,
            "ch": "Ch 6 (Silos)",
            "recI": "Freezing clinical capability weakens patient outcomes.",
            "recT": "TPA & Insurance Receivable Crunch"
          },
          {
            "v": "rep",
            "t": "Enforce clean pre-auth documentation, automate TPA claim follow-ups, and protect clinical training",
            "dTax": -8,
            "ok": true,
            "ch": "Ch 4.h (CEO's Rep)",
            "recT": "TPA & Insurance Receivable Crunch",
            "recI": "Disciplined revenue-cycle management protects cash and quality."
          }
        ]
      },
      {
        "id": "cult",
        "type": "opt",
        "label": "4. Patient Re-Test Commitment",
        "desc": "The family wants a firm time for verified results.",
        "opts": [
          {
            "v": "reorg",
            "t": "Promise tonight to calm them down, even if the lab can't verify in time",
            "dTax": 4,
            "ok": false,
            "ch": "Ch 8 (Financial Discipline)",
            "recI": "Broken medical promises destroy patient trust completely.",
            "recT": "Patient Re-Test Commitment"
          },
          {
            "v": "pilot",
            "t": "Give a vague window depending on lab load",
            "dTax": 2,
            "ok": false,
            "ch": "Ch 8 (Financial Discipline)",
            "recI": "Vague timelines heighten family anxiety.",
            "recT": "Patient Re-Test Commitment"
          },
          {
            "v": "cult",
            "t": "Commit to an exact time verified with the Lab Chief and provide proactive updates",
            "dQual": 5,
            "dTax": -4,
            "ok": true,
            "ch": "Ch 8 (Financial Discipline)",
            "recI": "Honest, reliable communication rebuilds confidence fast.",
            "recT": "Patient Re-Test Commitment"
          }
        ]
      },
      {
        "id": "promise",
        "type": "opt",
        "label": "5. Culture Before Org-Chart Shuffling",
        "desc": "Heads propose redrawing reporting lines to stop cross-ward blame.",
        "opts": [
          {
            "v": "fast",
            "t": "Redraw the org chart immediately under one super-head",
            "dBrand": -6,
            "chainIdx": 5,
            "ok": false,
            "ch": "Ch 4.f (Brand)",
            "recI": "Shuffling boxes without fixing ownership habits moves the same friction.",
            "recT": "Culture Before Org-Chart Shuffling"
          },
          {
            "v": "vague",
            "t": "Create dotted-line matrix reporting across all wards",
            "dBrand": -2,
            "chainIdx": 5,
            "ok": false,
            "ch": "Ch 4.f (Brand)",
            "recI": "Matrix reporting blurs accountability during emergencies.",
            "recT": "Culture Before Org-Chart Shuffling"
          },
          {
            "v": "honest",
            "t": "Fix shared clinical ownership habits and clear SLAs first before touching the org chart",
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
        "label": "6. Scaling the New 40-Bed Wing",
        "desc": "Teams want to open all 4 new specialties simultaneously.",
        "opts": [
          {
            "v": "redraw",
            "t": "Open all 4 specialties on Day 1 to fill every bed",
            "dTax": 3,
            "dQual": -3,
            "ok": false,
            "ch": "Ch 6 (Ownership)",
            "recI": "Over-expanding before nursing and ICU protocols stabilize risks care quality.",
            "recT": "Scaling the New 40-Bed Wing"
          },
          {
            "v": "matrix",
            "t": "Leave the new wing mostly idle out of caution",
            "dTax": 4,
            "ok": false,
            "ch": "Ch 6 (Ownership)",
            "recI": "Under-utilizing new beds strains fixed depreciation costs.",
            "recT": "Scaling the New 40-Bed Wing"
          },
          {
            "v": "habits",
            "t": "Phase specialty rollouts matched to verified nursing, OT, and clinical readiness",
            "dTax": -3,
            "dQual": 4,
            "ok": true,
            "ch": "Ch 6 (Ownership)",
            "recI": "Disciplined scaling compounds both clinical reputation and surplus.",
            "recT": "Scaling the New 40-Bed Wing"
          }
        ]
      }
    ],
    "monkGood": "Even under cash and clinical pressure, my friend, you protected truth and root-cause safety.",
    "monkBad": "Shortcuts under pressure feel like relief today, my friend, yet they quietly tax patient trust for months."
  },
  {
    "wk": 5,
    "focus": "Reflection Space & Listening",
    "kicker": "Act II: Fix the Engine • Week 5 of 10 • Reflection Space, Voice & Compliance",
    "title": "Packed Calendars, Red Tape & Deep Listening",
    "lead": "Week 5. Mid-quarter checkpoint. Senior clinical and admin leaders are working 12-hour days, yet strategic priorities—preventive care programs, digital EMR adoption, and specialty growth—keep slipping. A brilliant Chief of Surgery refuses to delegate routine OT scheduling, creating a bottleneck for 20 doctors.",
    "whispers": [
      {
        "role": "CLINICAL HR & CREDENTIALING",
        "img": "cxo_hr.jpg",
        "txt": "“Our Chief of Surgery approves every minor roster and consumable order personally. The department stalls whenever they are in conference.”"
      },
      {
        "role": "MEDICAL SUPERINTENDENT",
        "img": "cxo_production.jpg",
        "txt": "“Our 3-hour weekly clinical-admin meeting is spent reading bed-occupancy spreadsheets aloud—zero time for strategy.”"
      },
      {
        "role": "CHIEF FINANCIAL OFFICER",
        "img": "cxo_cfo.jpg",
        "txt": "“Ongoing nursing simulation workshops don't show immediate billing ROI. Should we pause them for the quarter?”"
      }
    ],
    "levers": [
      {
        "id": "orders",
        "type": "slider",
        "label": "1. Weekly Patient Case Intake",
        "desc": "How many elective & IPD patient cases do you commit to admit this week? Stay within Clinical Capacity to protect patient safety.",
        "min": 3,
        "max": 10,
        "val": 6,
        "unit": " Orders"
      },
      {
        "id": "calCut",
        "type": "opt",
        "label": "2. Bottleneck Department Chief",
        "desc": "A star Chief of Surgery refuses to delegate routine OT & roster decisions.",
        "opts": [
          {
            "v": "keep",
            "t": "Praise their dedication and let them control every detail",
            "dWs": -6,
            "lagWk": 8,
            "lagBrand": -8,
            "ok": false,
            "ch": "Ch 9 (Phase 3)",
            "recT": "Bottleneck Department Chief",
            "recI": "Rewarding heroic control caps department capacity at one person's hours."
          },
          {
            "v": "cut20",
            "t": "Strip their administrative role abruptly without coaching",
            "dWs": 5,
            "ok": false,
            "ch": "Ch 9 (Phase 3)",
            "recI": "Abrupt removal demotivates top clinical talent.",
            "recT": "Bottleneck Department Chief"
          },
          {
            "v": "cut50",
            "t": "Coach them to delegate routine scheduling to two senior associates with clear clinical guardrails",
            "dWs": 20,
            "lagWk": 8,
            "lagBrand": 6,
            "ok": true,
            "ch": "Ch 9 (Reflection Space (Project Reflection Space))",
            "recT": "Bottleneck Department Chief",
            "recI": "Building second-line clinical leaders multiplies capacity."
          }
        ]
      },
      {
        "id": "listen",
        "type": "opt",
        "label": "3. 3-Hour Weekly Hospital Meetings",
        "desc": "Leadership spends 3 hours reading routine occupancy numbers aloud.",
        "opts": [
          {
            "v": "down",
            "t": "Keep the 3-hour meeting so everyone stays updated",
            "dQual": -4,
            "ok": false,
            "ch": "Ch 5 (Listening)",
            "recI": "Status-reading meetings drain precious leadership hours.",
            "recT": "3-Hour Weekly Hospital Meetings"
          },
          {
            "v": "qa",
            "t": "Cancel leadership alignment meetings altogether",
            "dQual": -1,
            "ok": false,
            "ch": "Ch 5 (Listening)",
            "recI": "Stopping alignment creates dangerous operational blind spots.",
            "recT": "3-Hour Weekly Hospital Meetings"
          },
          {
            "v": "gen",
            "t": "Move metrics to a 1-page pre-read; use meetings strictly for clinical quality decisions & strategy",
            "dQual": 7,
            "dBrand": 4,
            "ok": true,
            "ch": "Ch 5 (4 Levels of Listening)",
            "recI": "Reclaiming meeting time restores reflection space and sharper execution.",
            "recT": "3-Hour Weekly Hospital Meetings"
          }
        ]
      },
      {
        "id": "silences",
        "type": "opt",
        "label": "4. Clinical Simulation & Training Budget",
        "desc": "Finance questions the immediate ROI of nursing & resident training.",
        "opts": [
          {
            "v": "top",
            "t": "Pause clinical training for the quarter to boost short-term EBITDA",
            "dQual": -4,
            "ok": false,
            "ch": "Intro (3 Silences)",
            "recI": "Cutting training increases errors, rework, and infection risks.",
            "recT": "Clinical Simulation & Training Budget"
          },
          {
            "v": "box",
            "t": "Spend the budget on an unfocused off-site seminar",
            "dQual": -1,
            "ok": false,
            "ch": "Intro (3 Silences)",
            "recI": "Unfocused spending wastes budget without improving bedside care.",
            "recT": "Clinical Simulation & Training Budget"
          },
          {
            "v": "sense",
            "t": "Protect focused clinical training tied directly to patient safety and turnaround outcomes",
            "dQual": 6,
            "ok": true,
            "ch": "Ch 9 (Sensing Journey)",
            "recI": "Capability investment compounds safety, trust, and referrals.",
            "recT": "Clinical Simulation & Training Budget"
          }
        ]
      },
      {
        "id": "rules",
        "type": "opt",
        "label": "5. Protecting Strategic Reflection Space",
        "desc": "Long-term hospital strategy keeps getting crowded out by daily escalations.",
        "opts": [
          {
            "v": "keep",
            "t": "Postpone strategy until next fiscal year",
            "dTax": 5,
            "ok": false,
            "ch": "Ch 8 (Standards & Compliance)",
            "recI": "Delaying strategy leaves the hospital reacting to faster competitors.",
            "recT": "Protecting Strategic Reflection Space"
          },
          {
            "v": "three",
            "t": "Outsource hospital strategy entirely to external consultants",
            "dTax": -1,
            "ok": false,
            "ch": "Ch 8 (Standards & Compliance)",
            "recI": "Outsourced plans rarely stick without internal clinical ownership.",
            "recT": "Protecting Strategic Reflection Space"
          },
          {
            "v": "retire",
            "t": "Institutionalize a monthly half-day Leadership Reflection Forum with zero routine interruptions",
            "dTax": -6,
            "ok": true,
            "ch": "Ch 8 (Standards & Compliance)",
            "recI": "Dedicated reflection turns reactive managers into visionary healthcare leaders.",
            "recT": "Protecting Strategic Reflection Space"
          }
        ]
      },
      {
        "id": "regen",
        "type": "opt",
        "label": "6. Preventive Health & Community Outreach",
        "desc": "Local employers want preventive health tie-ups, but nobody owns it.",
        "opts": [
          {
            "v": "cut10",
            "t": "Decline for now—focus only on acute admissions",
            "dQual": -6,
            "dBrand": -4,
            "ok": false,
            "ch": "Intro (Reinventing Management)",
            "recI": "Missing preventive care leaves steady referrals and community goodwill untapped.",
            "recT": "Preventive Health & Community Outreach"
          },
          {
            "v": "freeze",
            "t": "Form a 20-person committee with no clear deliverables",
            "dQual": -3,
            "dTax": 2,
            "ok": false,
            "ch": "Intro (Reinventing Management)",
            "recI": "Large committees generate talk without patient impact.",
            "recT": "Preventive Health & Community Outreach"
          },
          {
            "v": "source",
            "t": "Assign a clear owner with a simple quarterly corporate & community health cadence",
            "dQual": 5,
            "dBrand": 3,
            "ok": true,
            "ch": "Intro (Reinventing Management)",
            "recI": "Structured outreach builds steady ethical referrals and brand trust.",
            "recT": "Preventive Health & Community Outreach"
          }
        ]
      }
    ],
    "monkGood": "Halfway through, my friend, you reclaimed stillness and grew leaders rather than bottlenecks.",
    "monkBad": "A packed schedule feels like devotion, my friend, while quietly starving the hospital's future."
  },
  {
    "wk": 6,
    "focus": "Assumptions & Black Swan",
    "kicker": "Act II: Fix the Engine • Week 6 of 10 • Retention, Attrition & Supplier Shock",
    "title": "Challenging Assumptions & A Sudden Supplier Shock",
    "lead": "Week 6. External shock! A key surgical-consumables & diagnostics vendor defaults before a heavy OT week, threatening 30% of scheduled procedures. Simultaneously, a rival hospital chain launches a 20% discount blitz on elective surgeries.",
    "whispers": [
      {
        "role": "PHARMACY & BIOMEDICAL HEAD",
        "img": "cxo_supply.jpg",
        "txt": "“Our primary surgical-consumables vendor just defaulted! Without an emergency backup, 30% of elective OTs will be postponed.”"
      },
      {
        "role": "HEAD OF PATIENT SERVICES",
        "img": "cxo_sales.jpg",
        "txt": "“A rival hospital slashed elective surgery packages by 20% and is targeting our OPD patients. Should we match their discount?”"
      },
      {
        "role": "CHIEF FINANCIAL OFFICER",
        "img": "cxo_cfo.jpg",
        "txt": "“Emergency air-freighted supplies will cost ₹3 Cr extra this week. Let's postpone elective surgeries by 2 weeks instead.”"
      }
    ],
    "levers": [
      {
        "id": "orders",
        "type": "slider",
        "label": "1. Weekly Patient Case Intake",
        "desc": "How many elective & IPD patient cases do you commit to admit this week? Stay within Clinical Capacity to protect patient safety.",
        "min": 3,
        "max": 10,
        "val": 6,
        "unit": " Orders"
      },
      {
        "id": "audit",
        "type": "opt",
        "label": "2. Critical Consumables Vendor Failure",
        "desc": "Primary surgical supplier defaulted right before a full OT week.",
        "opts": [
          {
            "v": "skip",
            "t": "Postpone 30% of scheduled surgeries by 2 weeks",
            "dBrand": -4,
            "ok": false,
            "ch": "Ch 4 & 8 (Value-Linked Rewards)",
            "recI": "Postponing surgeries harms patients and shatters hospital reliability.",
            "recT": "Critical Consumables Vendor Failure"
          },
          {
            "v": "desk",
            "t": "Use unverified low-cost substitutes to stay on schedule",
            "dBrand": 1,
            "ok": false,
            "ch": "Ch 4 & 8 (Value-Linked Rewards)",
            "recI": "Unverified medical supplies endanger patient lives.",
            "recT": "Critical Consumables Vendor Failure"
          },
          {
            "v": "audit",
            "t": "Activate vetted backup suppliers immediately and build dual-vendor resilience for critical items",
            "dBrand": 6,
            "dWs": 6,
            "ok": true,
            "ch": "Ch 4 & 8 (Value-Linked Rewards)",
            "recI": "Keeping clinical commitments builds unshakeable patient & surgeon trust.",
            "recT": "Critical Consumables Vendor Failure"
          }
        ]
      },
      {
        "id": "reflect",
        "type": "opt",
        "label": "3. Rival's 20% Surgery Discount War",
        "desc": "A competitor slashed elective surgery fees to grab patient volume.",
        "opts": [
          {
            "v": "zero",
            "t": "Match the 20% fee cut across all departments immediately",
            "dWs": -4,
            "ok": false,
            "ch": "Ch 5 (Strategic Reflection)",
            "recI": "Price wars erode margins and commoditize medical care.",
            "recT": "Rival's 20% Surgery Discount War"
          },
          {
            "v": "half",
            "t": "Launch an aggressive billboard campaign without addressing patient questions",
            "dWs": 3,
            "ok": false,
            "ch": "Ch 5 (Strategic Reflection)",
            "recI": "Ads without clinical proof fail to win family trust.",
            "recT": "Rival's 20% Surgery Discount War"
          },
          {
            "v": "two",
            "t": "Hold transparent pricing; showcase verified clinical outcomes, low infection rates, and patient care",
            "dWs": 14,
            "ok": true,
            "ch": "Ch 5 (Strategic Reflection)",
            "recI": "Patients choose safety and trust over cheap discounts.",
            "recT": "Rival's 20% Surgery Discount War"
          }
        ]
      },
      {
        "id": "kpi",
        "type": "opt",
        "label": "4. Vendor & Pharma Partnerships",
        "desc": "Suppliers treat the hospital transactionally due to erratic payments.",
        "opts": [
          {
            "v": "dept",
            "t": "Squeeze suppliers harder on price every quarter",
            "dTax": 5,
            "ok": false,
            "ch": "Ch 7 & 10 (Bench Strength)",
            "recI": "Squeezing vendors leads to corner-cutting and sudden stockouts.",
            "recT": "Vendor & Pharma Partnerships"
          },
          {
            "v": "mix",
            "t": "Switch to the cheapest new vendor every month",
            "dTax": 1,
            "ok": false,
            "ch": "Ch 7 & 10 (Bench Strength)",
            "recI": "Constant vendor churn creates clinical inconsistency.",
            "recT": "Vendor & Pharma Partnerships"
          },
          {
            "v": "shared",
            "t": "Build long-term vendor partnerships with clear quality SLAs and reliable payment cycles",
            "dTax": -7,
            "ok": true,
            "ch": "Ch 7 & 10 (Bench Strength)",
            "recI": "Trusted partners prioritize your hospital during supply shocks.",
            "recT": "Vendor & Pharma Partnerships"
          }
        ]
      },
      {
        "id": "eco",
        "type": "opt",
        "label": "5. Transparent Patient Communication",
        "desc": "Rumors of supply delays are circulating among waiting families.",
        "opts": [
          {
            "v": "ego",
            "t": "Stay silent until supplies arrive",
            "dQual": -4,
            "ok": false,
            "ch": "Ch 8 (Ego vs Eco)",
            "recI": "Silence fuels fear and negative reviews.",
            "recT": "Transparent Patient Communication"
          },
          {
            "v": "swap",
            "t": "Blame the external vendor publicly",
            "dQual": -2,
            "dTax": 3,
            "ok": false,
            "ch": "Ch 7 (Ecosystem)",
            "recI": "Excuses never reassure worried families.",
            "recT": "Transparent Patient Communication"
          },
          {
            "v": "eco",
            "t": "Communicate calmly and proactively with patients and surgeons on exact continuity plans",
            "dQual": 5,
            "dBrand": 4,
            "ok": true,
            "ch": "Ch 7 & 8 (Ecosystem Leadership)",
            "recI": "Honest communication deepens confidence in hospital leadership.",
            "recT": "Transparent Patient Communication"
          }
        ]
      },
      {
        "id": "assump",
        "type": "opt",
        "label": "6. Protecting Clinical Safety Under Stress",
        "desc": "Teams ask to shorten pre-op verification checklists to catch up on OT slots.",
        "opts": [
          {
            "v": "keep",
            "t": "Shorten checklists this week to clear the OT backlog",
            "dBrand": -4,
            "ok": false,
            "ch": "Ch 5 (Reflection)",
            "recI": "Skipping surgical safety checks invites catastrophic errors.",
            "recT": "Protecting Clinical Safety Under Stress"
          },
          {
            "v": "survey",
            "t": "Cancel routine post-op nurse audits",
            "dWs": -2,
            "ok": false,
            "ch": "Ch 5 (Reflection)",
            "recI": "Skipping audits hides complications until they become crises.",
            "recT": "Protecting Clinical Safety Under Stress"
          },
          {
            "v": "challenge",
            "t": "Keep 100% surgical safety protocols intact while optimizing room turnaround smoothly",
            "dBrand": 4,
            "dWs": 4,
            "ok": true,
            "ch": "Ch 5 (Reflection)",
            "recI": "Uncompromising safety is the foundation of healthcare excellence.",
            "recT": "Protecting Clinical Safety Under Stress"
          }
        ]
      }
    ],
    "monkGood": "Even in a supply and price storm, my friend, your hospital kept its word and never compromised patient safety.",
    "monkBad": "Storms reveal where systems were thin, my friend—let this shock strengthen your clinical foundation."
  },
  {
    "wk": 7,
    "focus": "Leadership Creates",
    "kicker": "Act III: Scale & Disrupt • Week 7 of 10 • AI Disruption & Leaders at Every Level",
    "title": "Scaling Reliability & Adapting to Market Shifts",
    "lead": "Week 7. Your hospital is scaling (+25% capacity) and healthcare is transforming fast. AI-assisted diagnostics and automated EMR triage are cutting turnaround time by 40%. Meanwhile, you must extend zero-follow-up ownership two levels down to ward nurses and front-desk staff.",
    "whispers": [
      {
        "role": "CLINICAL INNOVATION & IT HEAD",
        "img": "cxo_rd.jpg",
        "txt": "“AI-assisted radiology and automated triage are cutting diagnostic turnaround by 40%. Should we adopt them with clinician oversight or wait?”"
      },
      {
        "role": "MEDICAL SUPERINTENDENT",
        "img": "cxo_production.jpg",
        "txt": "“Department heads are aligned now, but ward nurses and front-desk staff still wait for instructions on every small handoff.”"
      },
      {
        "role": "CLINICAL HR & CREDENTIALING",
        "img": "cxo_hr.jpg",
        "txt": "“With 25% more beds, we need next-tier Nursing Supervisors and Unit Heads ready—not just one Medical Superintendent carrying everything.”"
      }
    ],
    "levers": [
      {
        "id": "orders",
        "type": "slider",
        "label": "1. Weekly Patient Case Intake",
        "desc": "How many elective & IPD patient cases do you commit to admit this week? Stay within Clinical Capacity to protect patient safety.",
        "min": 3,
        "max": 10,
        "val": 7,
        "unit": " Orders"
      },
      {
        "id": "cert",
        "type": "opt",
        "label": "2. AI Diagnostics & Automated Triage",
        "desc": "AI workflows are cutting diagnostic turnaround time by 40%.",
        "opts": [
          {
            "v": "inf",
            "t": "Wait 2 years until every other hospital proves it first",
            "dTax": 5,
            "ok": false,
            "ch": "Ch 6 & 8 (Zero-Follow-Up Culture)",
            "recI": "Waiting leaves your hospital slower and less competitive.",
            "recT": "AI Diagnostics & Automated Triage"
          },
          {
            "v": "audit",
            "t": "Replace human review with automated AI outputs to cut costs",
            "dTax": 2,
            "ok": false,
            "ch": "Ch 6 & 8 (Zero-Follow-Up Culture)",
            "recI": "Removing clinical oversight creates severe medical liability.",
            "recT": "AI Diagnostics & Automated Triage"
          },
          {
            "v": "nfr",
            "t": "Pilot AI-assisted diagnostics with strict clinician sign-off and train teams to elevate care speed",
            "dTax": -8,
            "ok": true,
            "ch": "Ch 6 & 8 (Scaling Zero-Follow-Up)",
            "recI": "Thoughtful innovation improves both patient outcomes and efficiency.",
            "recT": "AI Diagnostics & Automated Triage"
          }
        ]
      },
      {
        "id": "disrupt",
        "type": "opt",
        "label": "3. Extending Ownership Two Levels Down",
        "desc": "Ward nurses and front-desk teams still wait to be chased on handoffs.",
        "opts": [
          {
            "v": "wait",
            "t": "Have supervisors check every nurse and clerk hourly",
            "dBrand": -4,
            "lagWk": 9,
            "lagBrand": -8,
            "ok": false,
            "ch": "Ch 7 (Paradigm Disruption)",
            "recI": "Hourly checking recreates the Chase Machine at the ward level.",
            "recT": "Extending Ownership Two Levels Down"
          },
          {
            "v": "study",
            "t": "Issue a strict disciplinary circular demanding initiative",
            "dBrand": -1,
            "lagWk": 9,
            "lagBrand": -3,
            "ok": false,
            "ch": "Ch 7 (Paradigm Disruption)",
            "recI": "Fear circulars never create genuine ownership.",
            "recT": "Extending Ownership Two Levels Down"
          },
          {
            "v": "v2",
            "t": "Train frontline teams in clear commitment standards and peer-level handover ownership",
            "invCost": 3,
            "dBrand": 7,
            "dQual": 5,
            "lagWk": 9,
            "lagBrand": 10,
            "ok": true,
            "ch": "Ch 7 (Paradigm Disruption)",
            "recT": "Extending Ownership Two Levels Down",
            "recI": "Self-driven frontline teams let the hospital scale smoothly."
          }
        ]
      },
      {
        "id": "dev",
        "type": "opt",
        "label": "4. Building Next-Tier Clinical Leaders",
        "desc": "Expansion requires new Unit Heads and Nursing Supervisors.",
        "opts": [
          {
            "v": "hero",
            "t": "Promote purely by years of seniority",
            "dQual": -4,
            "ok": false,
            "ch": "Ch 7 (Leaders)",
            "recI": "Seniority alone does not build collaborative leadership.",
            "recT": "Building Next-Tier Clinical Leaders"
          },
          {
            "v": "ext",
            "t": "Hire all supervisors externally to save mentoring time",
            "dQual": 1,
            "ok": false,
            "ch": "Ch 7 (KASH)",
            "recI": "Ignoring internal talent demotivates loyal nurses and doctors.",
            "recT": "Building Next-Tier Clinical Leaders"
          },
          {
            "v": "kash",
            "t": "Identify high-ownership clinicians and mentor them into Unit Lead roles with clear guardrails",
            "dQual": 6,
            "ok": true,
            "ch": "Ch 7 (KASH)",
            "recI": "Internal leadership pipelines protect culture during rapid growth.",
            "recT": "Building Next-Tier Clinical Leaders"
          }
        ]
      },
      {
        "id": "std",
        "type": "opt",
        "label": "5. Unified Standards Across All Touchpoints",
        "desc": "Clinical care is strong, but pharmacy, parking, and billing still feel chaotic.",
        "opts": [
          {
            "v": "ge",
            "t": "Focus only on doctors—patients only care about treatment",
            "dBrand": -3,
            "ok": false,
            "ch": "Ch 8 (Non-Negotiables)",
            "recI": "Chaotic billing and pharmacy ruin the patient's memory of great clinical care.",
            "recT": "Unified Standards Across All Touchpoints"
          },
          {
            "v": "sales",
            "t": "Outsource all non-clinical functions with minimal oversight",
            "dBrand": 1,
            "ok": false,
            "ch": "Ch 8 (Non-Negotiables)",
            "recI": "Blind outsourcing fragments the patient experience.",
            "recT": "Unified Standards Across All Touchpoints"
          },
          {
            "v": "wc",
            "t": "Set unified zero-follow-up service standards across Clinical, Billing, Pharmacy, and Support teams",
            "dBrand": 5,
            "ok": true,
            "ch": "Ch 8 (4 Non-Negotiables)",
            "recI": "End-to-end excellence turns patients into lifelong advocates.",
            "recT": "Unified Standards Across All Touchpoints"
          }
        ]
      },
      {
        "id": "cannibal",
        "type": "opt",
        "label": "6. Evidence-Based Outcome Tracking",
        "desc": "Payers and patients increasingly demand transparent clinical outcome metrics.",
        "opts": [
          {
            "v": "protect",
            "t": "Keep clinical outcome data private to avoid scrutiny",
            "dBrand": -5,
            "ok": false,
            "ch": "Ch 7 (Leadership Creates)",
            "recI": "Opacity breeds distrust with insurers and families.",
            "recT": "Evidence-Based Outcome Tracking"
          },
          {
            "v": "niche",
            "t": "Publish only cherry-picked testimonials",
            "dBrand": -2,
            "ok": false,
            "ch": "Ch 7 (Leadership Creates)",
            "recI": "Cherry-picked marketing never replaces clinical proof.",
            "recT": "Evidence-Based Outcome Tracking"
          },
          {
            "v": "disrupt",
            "t": "Track and share verified clinical outcomes and infection rates to lead the market in transparency",
            "dBrand": 5,
            "dQual": 4,
            "ok": true,
            "ch": "Ch 7 (Leadership Creates)",
            "recI": "Transparent excellence commands premium trust and referrals.",
            "recT": "Evidence-Based Outcome Tracking"
          }
        ]
      }
    ],
    "monkGood": "You embraced innovation with clinical wisdom, my friend, and grew leaders at every level of the hospital.",
    "monkBad": "Yesterday's habits cannot carry tomorrow's scale, my friend; clinging to old routines invites stagnation."
  },
  {
    "wk": 8,
    "focus": "Cultural Attrition",
    "kicker": "Act III: Scale & Disrupt • Week 8 of 10 • Rival Product, Culture & Reflection",
    "title": "Market Rumours & A Brilliant Solo-Player",
    "lead": "Week 8. High-growth inflection point. National hospital rankings and NABH re-accreditation are near. A corporate partner offers ₹15 Cr in guaranteed referrals—but wants priority OT slots that bump regular patients and hints at higher diagnostic billing. Meanwhile, a respected veteran Billing Head resists digital EMR billing.",
    "whispers": [
      {
        "role": "BOARD CHAIR",
        "img": "cxo_board.jpg",
        "txt": "“A major corporate partner offered ₹15 Cr in annual referrals if we guarantee VIP priority slots and bundle extra diagnostic panels.”"
      },
      {
        "role": "CLINICAL HR & CREDENTIALING",
        "img": "cxo_hr.jpg",
        "txt": "“Our veteran Billing Head is deeply loyal, but actively blocks our new paperless discharge system.”"
      },
      {
        "role": "CNO & NABH QUALITY HEAD",
        "img": "cxo_quality.jpg",
        "txt": "“Nurse-to-patient ratios in general wards have stretched as occupancy rose. Should we invest in restoring ideal ratios?”"
      }
    ],
    "levers": [
      {
        "id": "orders",
        "type": "slider",
        "label": "1. Weekly Patient Case Intake",
        "desc": "How many elective & IPD patient cases do you commit to admit this week? Stay within Clinical Capacity to protect patient safety.",
        "min": 3,
        "max": 10,
        "val": 7,
        "unit": " Orders"
      },
      {
        "id": "attrit",
        "type": "opt",
        "label": "2. Ethical Referral Offer with Strings",
        "desc": "₹15 Cr referral deal contingent on bumping regular patients and bundling unnecessary diagnostics.",
        "opts": [
          {
            "v": "keep",
            "t": "Accept it quietly—the ₹15 Cr will fund our expansion",
            "dTax": 6,
            "dQual": -5,
            "ok": false,
            "ch": "Ch 10 (Cultural Attrition)",
            "recT": "Ethical Referral Offer with Strings",
            "recI": "Unethical billing leaks fast and permanently destroys hospital credibility."
          },
          {
            "v": "warn",
            "t": "Create a hidden VIP fast-track tier",
            "dTax": 3,
            "dQual": -2,
            "ok": false,
            "ch": "Ch 10 (Cultural Attrition)",
            "recI": "Hidden double standards corrupt clinical culture.",
            "recT": "Ethical Referral Offer with Strings"
          },
          {
            "v": "letgo",
            "t": "Decline unnecessary diagnostics and unfair bumping; offer transparent corporate health partnerships built on clinical merit",
            "dTax": -5,
            "dQual": 7,
            "ok": true,
            "ch": "Ch 10 (Cultural Attrition)",
            "recT": "Ethical Referral Offer with Strings",
            "recI": "Unwavering medical ethics builds an unassailable reputation."
          }
        ]
      },
      {
        "id": "wsHold",
        "type": "opt",
        "label": "3. Veteran Billing Head Resisting Digital EMR",
        "desc": "A respected long-serving manager blocks paperless discharge workflows.",
        "opts": [
          {
            "v": "drop",
            "t": "Let them keep manual paper files indefinitely",
            "dWs": -10,
            "ok": false,
            "ch": "Ch 5 (Reflection)",
            "recI": "Permanent exceptions stall hospital-wide discharge speed.",
            "recT": "Veteran Billing Head Resisting Digital EMR"
          },
          {
            "v": "trim",
            "t": "Terminate them abruptly without honoring their service",
            "dWs": -3,
            "ok": false,
            "ch": "Ch 5 (Reflection)",
            "recI": "Harsh exits create fear across long-serving staff.",
            "recT": "Veteran Billing Head Resisting Digital EMR"
          },
          {
            "v": "keep",
            "t": "Engage them with respect, provide hands-on coaching, and set a clear 30-day transition milestone",
            "dWs": 10,
            "ok": true,
            "ch": "Ch 5 (Reflection)",
            "recI": "Dignity plus clear accountability brings veterans aboard smoothly.",
            "recT": "Veteran Billing Head Resisting Digital EMR"
          }
        ]
      },
      {
        "id": "push",
        "type": "opt",
        "label": "4. Restoring Nurse-to-Patient Ratios",
        "desc": "Rapid occupancy growth stretched ward nursing ratios.",
        "opts": [
          {
            "v": "disc",
            "t": "Keep stretched ratios to maximize short-term margin",
            "dBrand": -6,
            "ok": false,
            "ch": "Ch 4.g (Future & Innovation)",
            "recI": "Overstretched nurses burn out and clinical errors spike.",
            "recT": "Restoring Nurse-to-Patient Ratios"
          },
          {
            "v": "promo",
            "t": "Use untrained ward attendants to cover nursing duties",
            "dBrand": -2,
            "ok": false,
            "ch": "Ch 4.g (Future & Innovation)",
            "recI": "Substituting untrained staff violates clinical safety.",
            "recT": "Restoring Nurse-to-Patient Ratios"
          },
          {
            "v": "val",
            "t": "Invest in restoring safe nurse-to-patient ratios to protect patient care and retention",
            "dBrand": 6,
            "ok": true,
            "ch": "Ch 4.g (Future & Innovation)",
            "recI": "Safe staffing protects lives, quality scores, and nursing morale.",
            "recT": "Restoring Nurse-to-Patient Ratios"
          }
        ]
      },
      {
        "id": "comm",
        "type": "opt",
        "label": "5. Balanced Board Governance",
        "desc": "The Board wants deeper visibility beyond monthly revenue.",
        "opts": [
          {
            "v": "hide",
            "t": "Present only revenue and EBITDA so meetings stay short",
            "dTax": 4,
            "ok": false,
            "ch": "Ch 6 (Ownership)",
            "recI": "Financial-only reporting hides clinical and cultural risks.",
            "recT": "Balanced Board Governance"
          },
          {
            "v": "email",
            "t": "Send a 100-page raw spreadsheet dump",
            "dTax": 1,
            "ok": false,
            "ch": "Ch 6 (Ownership)",
            "recI": "Raw data overload obscures real decisions.",
            "recT": "Balanced Board Governance"
          },
          {
            "v": "open",
            "t": "Share a balanced dashboard: Financial Health, Clinical Outcomes, Staff Wellbeing, and NABH Governance",
            "dTax": -4,
            "ok": true,
            "ch": "Ch 6 (Ownership)",
            "recI": "Balanced governance builds deep Board alignment.",
            "recT": "Balanced Board Governance"
          }
        ]
      },
      {
        "id": "rotate",
        "type": "opt",
        "label": "6. Green & Sustainable Hospital Operations",
        "desc": "Medical waste and energy costs are climbing rapidly.",
        "opts": [
          {
            "v": "deep",
            "t": "Ignore sustainability—focus purely on bed occupancy",
            "dTax": 3,
            "ok": false,
            "ch": "Ch 4 (The Competency Chain)",
            "recI": "Wasteful operations raise costs and regulatory risk.",
            "recT": "Green & Sustainable Hospital Operations"
          },
          {
            "v": "shadow",
            "t": "Put up awareness posters with no operational targets",
            "dTax": 1,
            "ok": false,
            "ch": "Ch 4 (The Competency Chain)",
            "recI": "Posters without action create zero impact.",
            "recT": "Green & Sustainable Hospital Operations"
          },
          {
            "v": "cross",
            "t": "Launch a hospital-wide energy efficiency and compliant green-waste program",
            "dTax": -3,
            "dQual": 5,
            "ok": true,
            "ch": "Ch 4 (The Competency Chain)",
            "recI": "Responsible stewardship lowers overhead and builds community pride.",
            "recT": "Green & Sustainable Hospital Operations"
          }
        ]
      }
    ],
    "monkGood": "Medical ethics and human dignity shone brightly this week, my friend—you refused to trade trust for a shortcut.",
    "monkBad": "Small ethical compromises at the top echo through every ward, my friend."
  },
  {
    "wk": 9,
    "focus": "Market Shock",
    "kicker": "Act IV: Sustaining Excellence • Week 9 of 10 • Standards Under Fire & Key Client Risk",
    "title": "The Rival Launches — Board Pressure Peaks",
    "lead": "Week 9. Peak pressure! Your new wing hits full capacity, but a sudden insurance rate-cap rumor and a rival's aggressive discount campaign rattle the market. The Board pushes for record quarterly EBITDA by running at 110% bed capacity and pausing clinical quality investments.",
    "whispers": [
      {
        "role": "BOARD CHAIR",
        "img": "cxo_board.jpg",
        "txt": "“We need record quarterly EBITDA. Pause clinical quality upgrades and push elective admissions to 110% capacity.”"
      },
      {
        "role": "HEAD OF PATIENT SERVICES",
        "img": "cxo_sales.jpg",
        "txt": "“Rivals are offering 35% off health checkups and elective packages. Let's launch an emergency discount drive.”"
      },
      {
        "role": "MEDICAL SUPERINTENDENT",
        "img": "cxo_production.jpg",
        "txt": "“Running at 110% capacity will overwhelm ICU backup beds and spike discharge delays.”"
      }
    ],
    "levers": [
      {
        "id": "orders",
        "type": "slider",
        "label": "1. Weekly Patient Case Intake",
        "desc": "How many elective & IPD patient cases do you commit to admit this week? Stay within Clinical Capacity to protect patient safety.",
        "min": 3,
        "max": 10,
        "val": 7,
        "unit": " Orders"
      },
      {
        "id": "nfrHold",
        "type": "opt",
        "label": "2. Board Pressure to Over-Admit (110% Capacity)",
        "desc": "Board urges pushing elective admissions beyond safe ICU/ward capacity.",
        "opts": [
          {
            "v": "relax",
            "t": "Push to 110% capacity to hit short-term EBITDA",
            "dTax": 8,
            "ok": false,
            "ch": "Ch 8 (Non-Negotiables)",
            "recI": "Overcrowded wards trigger safety incidents and reputation collapse.",
            "recT": "Board Pressure to Over-Admit (110% Capacity)"
          },
          {
            "v": "twice",
            "t": "Quietly admit to 105% as a compromise",
            "dTax": 3,
            "ok": false,
            "ch": "Ch 8 (Non-Negotiables)",
            "recI": "Even partial overload degrades discharge reliability.",
            "recT": "Board Pressure to Over-Admit (110% Capacity)"
          },
          {
            "v": "hold",
            "t": "Show the Board the math: protect safe clinical capacity to maximize sustainable surplus and trust",
            "dTax": -5,
            "ok": true,
            "ch": "Ch 8 (4 Non-Negotiables)",
            "recI": "Courageous, evidence-based leadership protects both patients and profit.",
            "recT": "Board Pressure to Over-Admit (110% Capacity)"
          }
        ]
      },
      {
        "id": "stance",
        "type": "opt",
        "label": "3. Rival's Emergency Discount Blitz",
        "desc": "Competitors slashed package prices by 35%.",
        "opts": [
          {
            "v": "old",
            "t": "Match the 35% discounts across the hospital",
            "dBrand": -10,
            "ok": false,
            "ch": "Ch 3 (Incumbent Trap)",
            "recI": "Discount wars destroy clinical viability.",
            "recT": "Rival's Emergency Discount Blitz"
          },
          {
            "v": "mid",
            "t": "Run negative ads questioning rival hospital safety",
            "dBrand": -4,
            "ok": false,
            "ch": "Ch 3 (Incumbent Trap)",
            "recI": "Negative attacks diminish your own dignity.",
            "recT": "Rival's Emergency Discount Blitz"
          },
          {
            "v": "v2",
            "t": "Hold ethical, transparent pricing anchored on superior clinical outcomes and targeted charity care",
            "dBrand": 10,
            "ok": true,
            "ch": "Ch 3 (Strategic Renewal)",
            "recI": "Patients trust clinical excellence over bargain-bin surgery.",
            "recT": "Rival's Emergency Discount Blitz"
          }
        ]
      },
      {
        "id": "board",
        "type": "opt",
        "label": "4. Protecting Clinical Quality Upgrades",
        "desc": "Finance suggests pausing quality and safety upgrades for one quarter.",
        "opts": [
          {
            "v": "busy",
            "t": "Pause all quality upgrades to pad quarterly profit",
            "dWs": -5,
            "ok": false,
            "ch": "Ch 3 & 4.d (Client Concentration)",
            "recI": "Starving safety invites accreditation and clinical failures.",
            "recT": "Protecting Clinical Quality Upgrades"
          },
          {
            "v": "dept",
            "t": "Approve every capital request without ROI review",
            "dWs": -2,
            "ok": false,
            "ch": "Ch 3 & 4.d (Client Concentration)",
            "recI": "Unfiltered spending weakens cash reserves.",
            "recT": "Protecting Clinical Quality Upgrades"
          },
          {
            "v": "clear",
            "t": "Protect core safety upgrades while trimming non-clinical administrative waste",
            "dWs": 5,
            "ok": true,
            "ch": "Ch 3 & 4.d (Client Concentration)",
            "recI": "Smart discipline funds excellence without waste.",
            "recT": "Protecting Clinical Quality Upgrades"
          }
        ]
      },
      {
        "id": "auth",
        "type": "opt",
        "label": "5. Regulatory & Tariff Readiness",
        "desc": "New healthcare tariff and disclosure norms are expected next quarter.",
        "opts": [
          {
            "v": "ceo",
            "t": "Wait for the final government order before preparing",
            "dTax": 5,
            "ok": false,
            "ch": "Ch 4.h (CEO's Rep)",
            "recI": "Last-minute scrambles disrupt billing and care.",
            "recT": "Regulatory & Tariff Readiness"
          },
          {
            "v": "vp",
            "t": "Delay compliance as long as possible",
            "dTax": 2,
            "ok": false,
            "ch": "Ch 4.h (CEO's Rep)",
            "recI": "Resisting transparency erodes public and payer trust.",
            "recT": "Regulatory & Tariff Readiness"
          },
          {
            "v": "rep",
            "t": "Proactively standardize transparent billing and clinical pathways ahead of regulation",
            "dTax": -4,
            "dQual": 4,
            "ok": true,
            "ch": "Ch 10 (Decentralized)",
            "recI": "Leading on transparency turns regulation into a trust advantage.",
            "recT": "Regulatory & Tariff Readiness"
          }
        ]
      },
      {
        "id": "phase90",
        "type": "opt",
        "label": "6. Keeping Clinical Leadership Calm",
        "desc": "Rumors and Board pressure have senior leads stressed.",
        "opts": [
          {
            "v": "all5",
            "t": "Hold daily emergency war-room calls until quarter-end",
            "dTax": 5,
            "dWs": -5,
            "ok": false,
            "ch": "Ch 9 (Build)",
            "recI": "Constant war-rooms amplify panic and drain energy.",
            "recT": "Keeping Clinical Leadership Calm"
          },
          {
            "v": "consult",
            "t": "Absorb every crisis decision yourself",
            "dTax": 3,
            "dWs": -2,
            "ok": false,
            "ch": "Ch 9 (Build)",
            "recI": "Solo heroics burn out leadership and weaken team resilience.",
            "recT": "Keeping Clinical Leadership Calm"
          },
          {
            "v": "sequence",
            "t": "Anchor teams on calm communication, patient safety, and disciplined weekly execution",
            "dTax": -3,
            "dWs": 5,
            "ok": true,
            "ch": "Ch 9 (Build)",
            "recI": "A calm CEO stabilizes the entire hospital under peak pressure.",
            "recT": "Keeping Clinical Leadership Calm"
          }
        ]
      }
    ],
    "monkGood": "Under peak Board and market pressure, my friend, your stillness protected every patient and every promise.",
    "monkBad": "When pressure peaks, fear bargains with standards, my friend—remember that trust is harder to rebuild than profit."
  },
  {
    "wk": 10,
    "focus": "Sustaining Greatness",
    "kicker": "Act IV: Sustaining Excellence • Week 10 of 10 • Partner Reliability & Lasting Continuity",
    "title": "Ecosystem Co-Creation & Never Arriving",
    "lead": "Week 10. The final week—and the defining test of your legacy. You are invited to attend a 3-week global healthcare leadership fellowship abroad. Will your hospital run seamlessly with zero chasing while you are away, or will old firefighting return on Day 2?",
    "whispers": [
      {
        "role": "MEDICAL SUPERINTENDENT",
        "img": "cxo_production.jpg",
        "txt": "“Our clinical and nursing leads are ready to run the hospital smoothly—just confirm if you want daily 2-hour approval calls during your fellowship.”"
      },
      {
        "role": "BOARD CHAIR",
        "img": "cxo_board.jpg",
        "txt": "“As we plan our 5-year vision, should we open 5 new hospitals rapidly or scale only as our clinical leadership bench is ready?”"
      },
      {
        "role": "CLINICAL HR & CREDENTIALING",
        "img": "cxo_hr.jpg",
        "txt": "“How do we codify our zero-follow-up clinical culture so every future doctor and nurse lives it?”"
      }
    ],
    "levers": [
      {
        "id": "orders",
        "type": "slider",
        "label": "1. Weekly Patient Case Intake",
        "desc": "How many elective & IPD patient cases do you commit to admit this week? Stay within Clinical Capacity to protect patient safety.",
        "min": 3,
        "max": 10,
        "val": 8,
        "unit": " Orders"
      },
      {
        "id": "eco",
        "type": "opt",
        "label": "2. The 3-Week Fellowship Test",
        "desc": "You step away for 3 weeks—how should hospital operations run?",
        "opts": [
          {
            "v": "int",
            "t": "Hold daily 2-hour approval calls for every operational decision",
            "dBrand": -3,
            "chainIdx": 6,
            "ok": false,
            "ch": "Ch 7 & 8 (Zero-Follow-Up Excellence)",
            "recI": "If the hospital stalls without you, you built dependency—not an institution.",
            "recT": "The 3-Week Fellowship Test"
          },
          {
            "v": "sla",
            "t": "Cancel the fellowship until things are quieter",
            "dBrand": 1,
            "chainIdx": 6,
            "ok": false,
            "ch": "Ch 7 & 8 (Zero-Follow-Up Excellence)",
            "recI": "Waiting for 'quiet' means you never trust your leadership bench.",
            "recT": "The 3-Week Fellowship Test"
          },
          {
            "v": "nfre",
            "t": "Empower your Medical Superintendent, CNO, and CFO with clear boundaries; review only strategic exceptions",
            "dBrand": 8,
            "chainIdx": 6,
            "ok": true,
            "ch": "Ch 7 & 8 (Zero-Follow-Up Excellence)",
            "recI": "A hospital that thrives in your absence is the ultimate proof of leadership.",
            "recT": "The 3-Week Fellowship Test"
          }
        ]
      },
      {
        "id": "proto",
        "type": "opt",
        "label": "3. Codifying Hospital Culture",
        "desc": "How do you make high-ownership care self-sustaining?",
        "opts": [
          {
            "v": "stat",
            "t": "Assume the habits will stick naturally",
            "dQual": -4,
            "ok": false,
            "ch": "Ch 9 (Phase 12)",
            "recI": "Uncodified habits fade as new shifts and doctors join.",
            "recT": "Codifying Hospital Culture"
          },
          {
            "v": "ann",
            "t": "Hang framed values plaques in hospital corridors",
            "dQual": 1,
            "ok": false,
            "ch": "Ch 9 (Phase 12)",
            "recI": "Wall plaques without daily reinforcement become invisible.",
            "recT": "Codifying Hospital Culture"
          },
          {
            "v": "iter",
            "t": "Embed your High-Performance Clinical Playbook into hiring, credentialing, onboarding, and reviews",
            "dQual": 6,
            "ok": true,
            "ch": "Ch 9 (Prototyping)",
            "recI": "Systematized culture outlasts any single leader.",
            "recT": "Codifying Hospital Culture"
          }
        ]
      },
      {
        "id": "sub",
        "type": "opt",
        "label": "4. Five-Year Expansion Vision",
        "desc": "The Board asks how to scale over the next 5 years.",
        "opts": [
          {
            "v": "none",
            "t": "Acquire 5 hospitals rapidly before systems and clinical leaders are ready",
            "dTax": 4,
            "ok": false,
            "ch": "Ch 10 (Long Game)",
            "recI": "Premature expansion dilutes clinical safety at 5× scale.",
            "recT": "Five-Year Expansion Vision"
          },
          {
            "v": "cap",
            "t": "Never expand to avoid operational complexity",
            "dTax": 1,
            "ok": false,
            "ch": "Ch 10 (Long Game)",
            "recI": "Avoiding healthy growth limits the lives you can heal.",
            "recT": "Five-Year Expansion Vision"
          },
          {
            "v": "stop",
            "t": "Scale with discipline: replicate proven clinical & ownership systems only where leadership bench is ready",
            "dTax": -5,
            "ok": true,
            "ch": "Ch 10 (Sustaining)",
            "recI": "System-led growth builds a revered healthcare institution.",
            "recT": "Five-Year Expansion Vision"
          }
        ]
      },
      {
        "id": "succ",
        "type": "opt",
        "label": "5. Ecosystem & Community Legacy",
        "desc": "How does your hospital serve the wider healthcare ecosystem?",
        "opts": [
          {
            "v": "one",
            "t": "Focus strictly on your own hospital's quarterly surplus",
            "dWs": -5,
            "ok": false,
            "ch": "Ch 10 (Decentralized)",
            "recI": "Isolated hospitals miss their deeper healing mission.",
            "recT": "Ecosystem & Community Legacy"
          },
          {
            "v": "dep",
            "t": "Sponsor one annual PR gala",
            "dWs": 1,
            "ok": false,
            "ch": "Ch 10 (Decentralized)",
            "recI": "One-off PR never builds genuine community trust.",
            "recT": "Ecosystem & Community Legacy"
          },
          {
            "v": "pipe",
            "t": "Share clinical best practices, run rural/community health camps, and mentor partner clinics",
            "dWs": 6,
            "ok": true,
            "ch": "Ch 10 (Sustaining)",
            "recI": "Ecosystem leadership compounds community trust, top doctor inflow, and legacy.",
            "recT": "Ecosystem & Community Legacy"
          }
        ]
      },
      {
        "id": "ecoLegacy",
        "type": "opt",
        "label": "6. Personal Leadership Renewal",
        "desc": "As the quarter closes, how do you sustain your own clarity as Hospital CEO?",
        "opts": [
          {
            "v": "guard",
            "t": "Jump straight back into daily ward firefighting on Monday",
            "dBrand": -2,
            "ok": false,
            "ch": "Ch 8 & 10 (Ecosystem Legacy)",
            "recI": "Skipping reflection invites old busyness right back.",
            "recT": "Personal Leadership Renewal"
          },
          {
            "v": "charge",
            "t": "Step back completely from strategic direction",
            "dBrand": 0,
            "ok": false,
            "ch": "Ch 8 & 10 (Ecosystem Legacy)",
            "recI": "Abdicating stewardship leaves the hospital rudderless.",
            "recT": "Personal Leadership Renewal"
          },
          {
            "v": "share",
            "t": "Protect recurring quarterly reflection days to audit busyness, renew purpose, and coach leaders",
            "dBrand": 5,
            "dQual": 4,
            "ok": true,
            "ch": "Ch 8 & 10 (Ecosystem Legacy)",
            "recI": "Sustained personal stillness is the heart of a High-Performance Hospital.",
            "recT": "Personal Leadership Renewal"
          }
        ]
      }
    ],
    "monkGood": "Ten weeks of clarity, clinical integrity, and calm ownership, my friend—you have built a sanctuary of healing that thrives beyond any single person.",
    "monkBad": "Even in the closing week, my friend, the mirror is generous: the moment you choose clarity over busyness, a great hospital is born."
  }
];
