const WEEKS_HIGHER_ED = [
  {
    "wk": 1,
    "focus": "Week 1 Kickoff",
    "kicker": "Act I: See the Mirror • Week 1 of 10 • Kickoff & Rising Demand",
    "title": "Strong Demand, Tight Deadlines",
    "lead": "Week 1. You are the Director / Vice-Chancellor of a fast-growing educational institution. Admissions demand is strong, yet your calendar is packed with firefighting—missed exam schedules, faculty follow-ups, parent escalations, and stalled accreditation files. 25% of campus capacity is lost to chasing people for basic commitments.",
    "whispers": [
      {
        "role": "ADMISSIONS HEAD",
        "img": "cxo_sales.jpg",
        "txt": "“Applications are surging! Let's admit every eligible student now—we can sort out extra sections and adjunct faculty later.”"
      },
      {
        "role": "DEAN OF ACADEMICS",
        "img": "cxo_production.jpg",
        "txt": "“Half my day goes into chasing department heads for timetables, lab readiness, and grading sheets. Give me two more coordinators.”"
      },
      {
        "role": "HR & FACULTY HEAD",
        "img": "cxo_hr.jpg",
        "txt": "“We need 12 new faculty members before the semester starts. If we take time for demo lectures and culture checks, classes will open short-staffed.”"
      }
    ],
    "levers": [
      {
        "id": "orders",
        "type": "slider",
        "label": "1. New Cohort / Batch Intake",
        "desc": "How many student cohorts/programs do you commit to admit & deliver this cycle? Stay within Academic Capacity to protect quality.",
        "min": 2,
        "max": 10,
        "val": 7,
        "unit": " Orders"
      },
      {
        "id": "coords",
        "type": "opt",
        "label": "2. Chasing Faculty & Admin Deadlines",
        "desc": "Timetables, grading, and lab prep are constantly late unless your office chases.",
        "opts": [
          {
            "v": "no",
            "t": "Set clear ownership rules: every HOD owns their schedule and escalates early—zero chasing",
            "dTax": -7,
            "ok": true,
            "ch": "Ch 1 & 8 (Zero-Follow-Up Culture)",
            "recT": "Chasing Faculty & Admin Deadlines",
            "recI": "Direct ownership eliminates administrative chasing and frees faculty & leadership bandwidth."
          },
          {
            "v": "one",
            "t": "Hire two admin coordinators to chase departments daily",
            "dTax": 3,
            "ok": false,
            "ch": "Ch 1 (Chase Machine)",
            "recT": "Chasing Faculty & Admin Deadlines",
            "recI": "Coordinators create a dependency loop: departments wait to be chased instead of owning deadlines."
          },
          {
            "v": "yes",
            "t": "Personally review every department's daily checklist every evening",
            "dTax": 10,
            "ok": false,
            "ch": "Ch 1 (Chase Machine)",
            "recT": "Chasing Faculty & Admin Deadlines",
            "recI": "Micromanaging turns the Director into the institution's chief bottleneck."
          }
        ]
      },
      {
        "id": "hire",
        "type": "opt",
        "label": "3. Urgent Faculty Hiring",
        "desc": "12 faculty seats are open just weeks before the new term.",
        "opts": [
          {
            "v": "fast",
            "t": "Fill all 12 seats quickly with whoever is immediately available",
            "lagWk": 3,
            "lagQual": -12,
            "lagBrand": -5,
            "chainIdx": 0,
            "ok": false,
            "ch": "Ch 4.a (Recruitment)",
            "recT": "Urgent Faculty Hiring",
            "recI": "Rushed hiring lowers classroom quality and creates rework for the next three years."
          },
          {
            "v": "contract",
            "t": "Ask existing faculty to double their teaching load permanently",
            "lagWk": 3,
            "lagQual": -4,
            "chainIdx": 0,
            "ok": false,
            "ch": "Ch 4.a (Recruitment)",
            "recT": "Urgent Faculty Hiring",
            "recI": "Permanent overload burns out your best teachers and erodes research and mentoring."
          },
          {
            "v": "rigor",
            "t": "Enforce teaching demos and values checks; use vetted visiting faculty to bridge the gap",
            "invCost": 2,
            "lagWk": 3,
            "lagQual": 10,
            "chainIdx": 0,
            "ok": true,
            "ch": "Ch 4.a (Recruitment)",
            "recT": "Urgent Faculty Hiring",
            "recI": "Protecting faculty standards builds lasting academic excellence and student trust."
          }
        ]
      },
      {
        "id": "meet",
        "type": "opt",
        "label": "4. Leadership Calendar & Firefighting",
        "desc": "Your day is consumed by routine student, parent, and vendor approvals.",
        "opts": [
          {
            "v": "vis",
            "t": "Keep an open-door policy for every operational issue so nothing slips",
            "dWs": -6,
            "ok": false,
            "ch": "Ch 1 (Meetings)",
            "recI": "Solving everyone's routine problems trains staff to escalate instead of think.",
            "recT": "Leadership Calendar & Firefighting"
          },
          {
            "v": "short",
            "t": "Work late every night to clear both admin files and strategy",
            "dWs": -2,
            "ok": false,
            "ch": "Ch 1 (Meetings)",
            "recI": "Late-night heroics exhaust leadership and never fix the underlying system.",
            "recT": "Leadership Calendar & Firefighting"
          },
          {
            "v": "dec",
            "t": "Delegate routine approvals with clear guardrails and block 2 hours daily for strategic thinking",
            "dWs": 6,
            "dTax": -4,
            "ok": true,
            "ch": "Ch 1 (Decision Meetings)",
            "recI": "Protecting reflection space lets you design better academic systems instead of fighting fires.",
            "recT": "Leadership Calendar & Firefighting"
          }
        ]
      },
      {
        "id": "mirror",
        "type": "opt",
        "label": "5. Parent & Student Escalations",
        "desc": "Parents are bypassing department heads and coming straight to your office.",
        "opts": [
          {
            "v": "memo",
            "t": "Resolve every parent complaint personally to keep them happy",
            "dBrand": -2,
            "lagWk": 2,
            "lagQual": -2,
            "ok": false,
            "ch": "Ch 8 (CEO Mirror)",
            "recI": "Bypassing HODs undermines department accountability and floods your desk.",
            "recT": "Parent & Student Escalations"
          },
          {
            "v": "hr",
            "t": "Form a weekly grievance committee to log all complaints",
            "dBrand": 1,
            "ok": false,
            "ch": "Ch 8 (CEO Mirror)",
            "recI": "Committees add bureaucracy without fixing the root cause of service slips.",
            "recT": "Parent & Student Escalations"
          },
          {
            "v": "model",
            "t": "Listen respectfully, then route resolution back through the accountable HOD with a 48-hour SLA",
            "dBrand": 4,
            "ok": true,
            "ch": "Ch 8 (CEO Mirror)",
            "recI": "Clear escalation pathways build trust in the institution, not just one person.",
            "recT": "Parent & Student Escalations"
          }
        ]
      },
      {
        "id": "ceoAudit",
        "type": "opt",
        "label": "6. Academic Quality Standards",
        "desc": "Two departments submitted incomplete syllabus plans.",
        "opts": [
          {
            "v": "stay",
            "t": "Approve them for now and fix them mid-semester",
            "dTax": 4,
            "dWs": -5,
            "ok": false,
            "ch": "Ch 1 (The BUSYness Mirror)",
            "recI": "Mid-semester fixes disrupt students and damage academic credibility.",
            "recT": "Academic Quality Standards"
          },
          {
            "v": "ea",
            "t": "Rewrite the syllabus plans yourself over the weekend",
            "dTax": 2,
            "dWs": -2,
            "ok": false,
            "ch": "Ch 1 (The BUSYness Mirror)",
            "recI": "Doing your HODs' work prevents them from growing into true academic leaders.",
            "recT": "Academic Quality Standards"
          },
          {
            "v": "delegate",
            "t": "Hold a 48-hour structured review with HODs to lock quality before classes begin",
            "dTax": -3,
            "dWs": 6,
            "ok": true,
            "ch": "Ch 1 (The BUSYness Mirror)",
            "recI": "Upfront clarity prevents weeks of classroom confusion and parent complaints.",
            "recT": "Academic Quality Standards"
          }
        ]
      }
    ],
    "monkGood": "A calm opening week, my friend—you chose clear academic ownership over frantic chasing, planting the first seed of a great institution.",
    "monkBad": "Notice how quickly urgency filled the campus, my friend—when leadership chases every detail, departments stop owning their craft."
  },
  {
    "wk": 2,
    "focus": "Purpose & Friction",
    "kicker": "Act I: See the Mirror • Week 2 of 10 • Purpose, Fit & Talent Pressure",
    "title": "New Hires, Purpose Gap & A Tempting Bid",
    "lead": "Week 2. Enrollment inquiries are climbing, and so is the temptation to say yes to every program. New faculty are arriving and department heads want them teaching full loads on Day 1. Admissions is pushing a high-volume, low-fee corporate diploma, campus purpose is fading into dry compliance checklists, and a rival university just offered a 35% hike to poach two of your best professors.",
    "whispers": [
      {
        "role": "DEAN OF ACADEMICS",
        "img": "cxo_production.jpg",
        "txt": "“Classes are packed—put the new faculty straight into lectures tomorrow. They'll learn our pedagogy on the job.”"
      },
      {
        "role": "ADMISSIONS HEAD",
        "img": "cxo_sales.jpg",
        "txt": "“A large corporate group wants a discounted custom diploma batch. It's low margin and tight on prep, but it boosts our headcount.”"
      },
      {
        "role": "HR & FACULTY HEAD",
        "img": "cxo_hr.jpg",
        "txt": "“A rival university offered a 35% hike to our two star professors. Match it immediately or we lose our flagship department.”"
      }
    ],
    "levers": [
      {
        "id": "orders",
        "type": "slider",
        "label": "1. New Cohort / Batch Intake",
        "desc": "How many student cohorts/programs do you commit to admit & deliver this cycle? Stay within Academic Capacity to protect quality.",
        "min": 3,
        "max": 10,
        "val": 6,
        "unit": " Orders"
      },
      {
        "id": "train",
        "type": "opt",
        "label": "2. New Faculty Onboarding",
        "desc": "New hires arrived this week; departments want them in classrooms immediately.",
        "opts": [
          {
            "v": "short",
            "t": "Put them straight into full teaching loads on Day 1",
            "dQual": -6,
            "lagWk": 4,
            "lagQual": -6,
            "lagBrand": -2,
            "chainIdx": 1,
            "ok": false,
            "ch": "Ch 4.b (Training)",
            "recT": "New Faculty Onboarding",
            "recI": "Unprepared faculty struggle in class, driving student dissatisfaction and rework."
          },
          {
            "v": "buddy",
            "t": "Hand them a 200-page handbook and let them figure it out",
            "dQual": -1,
            "lagWk": 4,
            "lagQual": -2,
            "chainIdx": 1,
            "ok": false,
            "ch": "Ch 4.b (Training)",
            "recI": "Paper manuals without mentoring leave new faculty isolated and inconsistent.",
            "recT": "New Faculty Onboarding"
          },
          {
            "v": "rigor",
            "t": "Run a structured 2-week pedagogy & mentoring induction before full loads",
            "invCost": 2.5,
            "dQual": 7,
            "lagWk": 4,
            "lagQual": 5,
            "chainIdx": 1,
            "ok": true,
            "ch": "Ch 4.b (Training)",
            "recT": "New Faculty Onboarding",
            "recI": "Proper onboarding builds confident teachers and high student outcomes."
          }
        ]
      },
      {
        "id": "bid",
        "type": "opt",
        "label": "3. Low-Fee Custom Diploma Offer",
        "desc": "Admissions brought a high-volume, low-fee custom program with heavy customization.",
        "opts": [
          {
            "v": "sign",
            "t": "Accept it immediately to boost enrollment numbers",
            "dBrand": -8,
            "lagWk": 4,
            "lagBrand": -6,
            "lagTax": 5,
            "chainIdx": 3,
            "ok": false,
            "ch": "Ch 4.d (Sales)",
            "recT": "Low-Fee Custom Diploma Offer",
            "recI": "Low-margin custom programs drain faculty bandwidth and hurt core degree quality."
          },
          {
            "v": "half",
            "t": "Accept it and ask faculty to teach extra weekend hours",
            "dBrand": -3,
            "dTax": 3,
            "chainIdx": 3,
            "ok": false,
            "ch": "Ch 4.d (Sales)",
            "recI": "Weekend overload creates burnout and resentment across departments.",
            "recT": "Low-Fee Custom Diploma Offer"
          },
          {
            "v": "pass",
            "t": "Decline the discounted custom scope; offer a standardized executive program at fair fees",
            "dBrand": 2,
            "chainIdx": 3,
            "ok": true,
            "ch": "Ch 4.d (Sales)",
            "recT": "Low-Fee Custom Diploma Offer",
            "recI": "Protecting academic focus and pricing discipline strengthens reputation and surplus."
          }
        ]
      },
      {
        "id": "purpGap",
        "type": "opt",
        "label": "4. Connecting Work to Purpose",
        "desc": "Faculty and admin staff feel reduced to attendance logs and accreditation paperwork.",
        "opts": [
          {
            "v": "kpi",
            "t": "Send a motivational email reminding everyone of the mission statement",
            "dBrand": -3,
            "ok": false,
            "ch": "Ch 2 (Purpose)",
            "recI": "Emails without action feel hollow when daily busywork doesn't change.",
            "recT": "Connecting Work to Purpose"
          },
          {
            "v": "poster",
            "t": "Add stricter KPI tracking so compliance doesn't slip",
            "dBrand": -1,
            "ok": false,
            "ch": "Ch 2 (Purpose)",
            "recI": "More policing deepens disengagement and compliance fatigue.",
            "recT": "Connecting Work to Purpose"
          },
          {
            "v": "trans",
            "t": "Cut low-value paperwork and tie department reviews directly to student learning impact",
            "dBrand": 2,
            "dQual": 3,
            "ok": true,
            "ch": "Ch 2 (Purpose)",
            "recI": "Removing busywork and spotlighting student outcomes reignites genuine academic purpose.",
            "recT": "Connecting Work to Purpose"
          }
        ]
      },
      {
        "id": "dash",
        "type": "opt",
        "label": "5. Rival Poaching Star Professors",
        "desc": "A rival university offered a 35% hike to two top faculty members.",
        "opts": [
          {
            "v": "many",
            "t": "Match the 35% hike secretly for just those two",
            "dTax": 5,
            "ok": false,
            "ch": "Ch 2 & 4 (Retention & Purpose)",
            "recI": "Secret counter-offers break internal fairness and trigger more poaching.",
            "recT": "Rival Poaching Star Professors"
          },
          {
            "v": "both",
            "t": "Let them leave without addressing why rivals are targeting your campus",
            "dTax": 2,
            "ok": false,
            "ch": "Ch 2 & 4 (Retention & Purpose)",
            "recI": "Ignoring retention signals risks a broader exodus of top educators.",
            "recT": "Rival Poaching Star Professors"
          },
          {
            "v": "one",
            "t": "Have an honest career & research-support conversation while building a strong second-line bench",
            "dTax": -4,
            "ok": true,
            "ch": "Ch 2 & 4 (Retention & Purpose)",
            "recI": "Investing in meaningful growth and bench strength protects the institution long-term.",
            "recT": "Rival Poaching Star Professors"
          }
        ]
      },
      {
        "id": "purpHire",
        "type": "opt",
        "label": "6. Curriculum Relevance",
        "desc": "Industry partners say two core courses are 4 years out of date.",
        "opts": [
          {
            "v": "hire",
            "t": "Defer syllabus updates until the next 3-year accreditation cycle",
            "dQual": -4,
            "dTax": 3,
            "ok": false,
            "ch": "Ch 2 (Purpose)",
            "recI": "Waiting years leaves graduates underprepared and hurts placement credibility.",
            "recT": "Curriculum Relevance"
          },
          {
            "v": "prob",
            "t": "Buy an off-the-shelf video course and make it mandatory",
            "dTax": 2,
            "ok": false,
            "ch": "Ch 2 (Purpose)",
            "recI": "Generic videos without faculty integration fail to engage students.",
            "recT": "Curriculum Relevance"
          },
          {
            "v": "pass",
            "t": "Convene faculty and industry practitioners this month to modernize applied modules",
            "dQual": 4,
            "dBrand": 3,
            "ok": true,
            "ch": "Ch 2 (Purpose)",
            "recI": "Continuous curriculum renewal keeps placements strong and brand reputation high.",
            "recT": "Curriculum Relevance"
          }
        ]
      }
    ],
    "monkGood": "Wisdom guided your campus this week, my friend—you protected teaching quality and purpose instead of chasing empty headcount.",
    "monkBad": "When an institution trades purpose and standards for quick numbers, my friend, both faculty and students feel the hollowness."
  },
  {
    "wk": 3,
    "focus": "Strategy & Promo",
    "kicker": "Act I: See the Mirror • Week 3 of 10 • Strategy, Focus & Promotion",
    "title": "Strategic Choices & A Key Promotion",
    "lead": "Week 3. Campus growth is exposing silos. Admissions promised placements and lab access that Academics cannot deliver on time, triggering a blame game. A key accreditation audit is 30 days away, lab equipment maintenance was skipped, and two HODs are protecting their own turf instead of collaborating.",
    "whispers": [
      {
        "role": "QUALITY & ACCREDITATION HEAD",
        "img": "cxo_quality.jpg",
        "txt": "“Audit documentation is incomplete across three departments. Let's pull faculty off mentoring for two weeks to compile files.”"
      },
      {
        "role": "ADMISSIONS HEAD",
        "img": "cxo_sales.jpg",
        "txt": "“We hit our intake target! If Academics can't schedule labs fast enough, that's their operational problem.”"
      },
      {
        "role": "DEAN OF ACADEMICS",
        "img": "cxo_production.jpg",
        "txt": "“Admissions over-promised lab hours without checking capacity. Now students are complaining to us.”"
      }
    ],
    "levers": [
      {
        "id": "orders",
        "type": "slider",
        "label": "1. New Cohort / Batch Intake",
        "desc": "How many student cohorts/programs do you commit to admit & deliver this cycle? Stay within Academic Capacity to protect quality.",
        "min": 3,
        "max": 10,
        "val": 6,
        "unit": " Orders"
      },
      {
        "id": "lines",
        "type": "opt",
        "label": "2. Admissions vs. Academics Blame Game",
        "desc": "Admissions over-promised lab & placement support; Academics is overwhelmed.",
        "opts": [
          {
            "v": "all",
            "t": "Hold a tense meeting and tell both sides to cooperate better",
            "dTax": 6,
            "ok": false,
            "ch": "Ch 3 (Strategy)",
            "recT": "Admissions vs. Academics Blame Game",
            "recI": "Verbal appeals don't fix conflicting incentives."
          },
          {
            "v": "cut1",
            "t": "Personally sign off on every admissions brochure and lab timetable",
            "dWs": 3,
            "dTax": -1,
            "ok": false,
            "ch": "Ch 3 (Strategy)",
            "recI": "Centralizing approvals slows both teams and traps the Director.",
            "recT": "Admissions vs. Academics Blame Game"
          },
          {
            "v": "focus",
            "t": "Align Admissions and Academics on shared capacity limits and student-outcome scorecards",
            "dWs": 10,
            "dTax": -6,
            "ok": true,
            "ch": "Ch 3 (Saying NO)",
            "recT": "Admissions vs. Academics Blame Game",
            "recI": "Shared truth and shared metrics end finger-pointing permanently."
          }
        ]
      },
      {
        "id": "promo",
        "type": "opt",
        "label": "3. Accreditation Audit Crunch",
        "desc": "Audit files are behind across three departments.",
        "opts": [
          {
            "v": "tenure",
            "t": "Pull faculty off teaching and mentoring for a 2-week documentation blitz",
            "dTax": 5,
            "dQual": -4,
            "lagWk": 5,
            "lagQual": -5,
            "chainIdx": 2,
            "ok": false,
            "ch": "Ch 4.c (Promotion)",
            "recT": "Accreditation Audit Crunch",
            "recI": "Panic blitzes hurt student learning and repeat every audit cycle."
          },
          {
            "v": "acting",
            "t": "Hire an external consultant to write polished reports overnight",
            "dTax": 2,
            "lagWk": 5,
            "lagQual": -2,
            "chainIdx": 2,
            "ok": false,
            "ch": "Ch 4.c (Promotion)",
            "recI": "Cosmetic reports hide real gaps and build zero internal capability.",
            "recT": "Accreditation Audit Crunch"
          },
          {
            "v": "ready",
            "t": "Build simple continuous evidence-capture into normal academic workflows",
            "dTax": -5,
            "dQual": 4,
            "lagWk": 5,
            "lagQual": 5,
            "chainIdx": 2,
            "ok": true,
            "ch": "Ch 4.c (Promotion)",
            "recT": "Accreditation Audit Crunch",
            "recI": "Embedding quality into daily habits makes accreditation effortless."
          }
        ]
      },
      {
        "id": "strat",
        "type": "opt",
        "label": "4. Preventive Lab & IT Maintenance",
        "desc": "Campus labs and LMS servers have had minor glitches all month.",
        "opts": [
          {
            "v": "wide",
            "t": "Defer maintenance until semester break to save budget now",
            "dTax": 4,
            "ok": false,
            "ch": "Ch 3 (Strategy)",
            "recI": "Deferred maintenance causes exam-week crashes and major embarrassment.",
            "recT": "Preventive Lab & IT Maintenance"
          },
          {
            "v": "three",
            "t": "Wait until something breaks and call emergency vendors",
            "dTax": 1,
            "ok": false,
            "ch": "Ch 3 (Strategy)",
            "recI": "Emergency repairs cost more and disrupt classes.",
            "recT": "Preventive Lab & IT Maintenance"
          },
          {
            "v": "choice",
            "t": "Approve preventive maintenance now with clear uptime ownership",
            "dTax": -4,
            "dBrand": 5,
            "ok": true,
            "ch": "Ch 3 (Strategy)",
            "recI": "Proactive care prevents costly disruptions and protects student trust.",
            "recT": "Preventive Lab & IT Maintenance"
          }
        ]
      },
      {
        "id": "filter",
        "type": "opt",
        "label": "5. Cross-Department Turf Wars",
        "desc": "Two department heads refuse to share faculty or lab space.",
        "opts": [
          {
            "v": "run",
            "t": "Let each department run independently to avoid conflict",
            "dWs": -5,
            "ok": false,
            "ch": "Ch 2 (Purpose Filter)",
            "recI": "Silos waste campus resources and hurt interdisciplinary programs.",
            "recT": "Cross-Department Turf Wars"
          },
          {
            "v": "ext",
            "t": "Merge both departments abruptly without preparing the teams",
            "dWs": -2,
            "ok": false,
            "ch": "Ch 2 (Purpose Filter)",
            "recI": "Forced mergers without cultural alignment create deeper resistance.",
            "recT": "Cross-Department Turf Wars"
          },
          {
            "v": "defer",
            "t": "Set clear institutional priorities and reward cross-department collaboration",
            "dWs": 5,
            "ok": true,
            "ch": "Ch 2 (Purpose Filter)",
            "recI": "Modeling one-institution thinking unlocks shared capacity and innovation.",
            "recT": "Cross-Department Turf Wars"
          }
        ]
      },
      {
        "id": "stopList",
        "type": "opt",
        "label": "6. Student Feedback Loop",
        "desc": "Mid-term student surveys show frustration with slow grading turnaround.",
        "opts": [
          {
            "v": "push",
            "t": "Ignore the survey—students always complain about grading",
            "dTax": 4,
            "dWs": -4,
            "ok": false,
            "ch": "Ch 3 (Strategy)",
            "recI": "Dismissing valid feedback erodes trust and word-of-mouth reputation.",
            "recT": "Student Feedback Loop"
          },
          {
            "v": "rank",
            "t": "Threaten faculty with penalties for late grades",
            "dTax": 2,
            "dWs": -2,
            "ok": false,
            "ch": "Ch 3 (Strategy)",
            "recI": "Fear-based mandates create compliance without quality.",
            "recT": "Student Feedback Loop"
          },
          {
            "v": "cut",
            "t": "Publish a clear 10-day grading standard with rubric templates that save faculty time",
            "dTax": -3,
            "dWs": 5,
            "ok": true,
            "ch": "Ch 3 (Strategy)",
            "recI": "Clear standards plus smart tools improve both speed and faculty morale.",
            "recT": "Student Feedback Loop"
          }
        ]
      }
    ],
    "monkGood": "Silos dissolved because you aligned incentives around the student, my friend—quiet systems always outlast frantic blame.",
    "monkBad": "When departments guard their own walls, my friend, the student pays the price and leadership loses its peace."
  },
  {
    "wk": 4,
    "focus": "Ownership & Chain",
    "kicker": "Act II: Fix the Engine • Week 4 of 10 • Quality, Cash Flow & Trust",
    "title": "Defects, Silos & Culture Before Structure",
    "lead": "Week 4. Your expanded academic wing is now open (+20% capacity), but growing pains are real. A major scholarship/fee-reimbursement batch of ₹12 Cr is delayed by 45 days, tightening cash flow. Meanwhile, a flagship exam batch had a grading error that reached parents, and HODs want to redraw the org chart to stop cross-team finger-pointing.",
    "whispers": [
      {
        "role": "FINANCE OFFICER (BURSAR)",
        "img": "cxo_cfo.jpg",
        "txt": "“₹12 Cr in institutional fees and grants is delayed 45 days. Offer heavy early-fee discounts or freeze faculty development until cash stabilizes.”"
      },
      {
        "role": "QUALITY & ACCREDITATION HEAD",
        "img": "cxo_quality.jpg",
        "txt": "“A grading error slipped into parent portals. Let's add a manual 3-level sign-off gate so nothing goes out unchecked.”"
      },
      {
        "role": "ADMISSIONS HEAD",
        "img": "cxo_sales.jpg",
        "txt": "“Parents are anxious about the corrected results. Promise them revised transcripts by Friday—we'll figure out the audit later.”"
      }
    ],
    "levers": [
      {
        "id": "orders",
        "type": "slider",
        "label": "1. New Cohort / Batch Intake",
        "desc": "How many student cohorts/programs do you commit to admit & deliver this cycle? Stay within Academic Capacity to protect quality.",
        "min": 3,
        "max": 10,
        "val": 6,
        "unit": " Orders"
      },
      {
        "id": "rework",
        "type": "opt",
        "label": "2. Grading Error in Parent Portal",
        "desc": "A calculation error affected 40 student transcripts.",
        "opts": [
          {
            "v": "patch",
            "t": "Add a 3-level manual sign-off gate on every future grade sheet",
            "dQual": -5,
            "dBrand": -5,
            "chainIdx": 4,
            "ok": false,
            "ch": "Ch 4.e (Delivery)",
            "recT": "Grading Error in Parent Portal",
            "recI": "Extra inspection layers slow everything down without fixing root causes."
          },
          {
            "v": "inspect",
            "t": "Blame the exam clerk and issue a quiet correction",
            "dTax": 4,
            "dQual": 1,
            "chainIdx": 4,
            "ok": false,
            "ch": "Ch 4.e (Delivery)",
            "recI": "Blaming individuals hides broken processes and repeats mistakes.",
            "recT": "Grading Error in Parent Portal"
          },
          {
            "v": "root",
            "t": "Fix the root cause in the grading workflow and empower faculty with automated verification",
            "invCost": 2.5,
            "dQual": 7,
            "dBrand": 5,
            "chainIdx": 4,
            "ok": true,
            "ch": "Ch 4.e (Delivery)",
            "recT": "Grading Error in Parent Portal",
            "recI": "Fixing the process prevents recurrence while keeping operations fast."
          }
        ]
      },
      {
        "id": "role",
        "type": "opt",
        "label": "3. Fee & Grant Receivable Crunch",
        "desc": "₹12 Cr in fee/grant inflows is delayed 45 days.",
        "opts": [
          {
            "v": "arb",
            "t": "Offer steep fee discounts across all programs to pull cash in fast",
            "dTax": 6,
            "ok": false,
            "ch": "Ch 6 (Silos)",
            "recT": "Fee & Grant Receivable Crunch",
            "recI": "Panic discounting destroys surplus and trains payers to wait for deals."
          },
          {
            "v": "comm",
            "t": "Freeze faculty training and lab upgrades while personally chasing overdue accounts",
            "dTax": 3,
            "dWs": -3,
            "ok": false,
            "ch": "Ch 6 (Silos)",
            "recI": "Freezing capability weakens the exact quality that drives future admissions.",
            "recT": "Fee & Grant Receivable Crunch"
          },
          {
            "v": "rep",
            "t": "Enforce clear fee-collection schedules, automate follow-ups, and protect faculty development",
            "dTax": -8,
            "ok": true,
            "ch": "Ch 4.h (CEO's Rep)",
            "recT": "Fee & Grant Receivable Crunch",
            "recI": "Disciplined receivables protect cash without starving academic quality."
          }
        ]
      },
      {
        "id": "cult",
        "type": "opt",
        "label": "4. Corrected Transcript Commitment",
        "desc": "Parents want a firm date for verified transcripts.",
        "opts": [
          {
            "v": "reorg",
            "t": "Promise Friday to calm parents down, even if verification isn't ready",
            "dTax": 4,
            "ok": false,
            "ch": "Ch 8 (Financial Discipline)",
            "recI": "Broken promises destroy parental trust far worse than an honest timeline.",
            "recT": "Corrected Transcript Commitment"
          },
          {
            "v": "pilot",
            "t": "Give a vague window depending on how busy the exam office is",
            "dTax": 2,
            "ok": false,
            "ch": "Ch 8 (Financial Discipline)",
            "recI": "Vague timelines fuel anxiety and flood your office with calls.",
            "recT": "Corrected Transcript Commitment"
          },
          {
            "v": "cult",
            "t": "Commit to a realistic date verified with the Exam Office and send proactive updates",
            "dQual": 5,
            "dTax": -4,
            "ok": true,
            "ch": "Ch 8 (Financial Discipline)",
            "recI": "Honest, reliable communication rebuilds credibility rapidly.",
            "recT": "Corrected Transcript Commitment"
          }
        ]
      },
      {
        "id": "promise",
        "type": "opt",
        "label": "5. Culture Before Org-Chart Restructuring",
        "desc": "HODs propose redrawing reporting lines to stop cross-team finger-pointing.",
        "opts": [
          {
            "v": "fast",
            "t": "Redraw the org chart immediately so one Dean owns everything",
            "dBrand": -6,
            "chainIdx": 5,
            "ok": false,
            "ch": "Ch 4.f (Brand)",
            "recI": "Reorganizing boxes without fixing habits just moves the same friction.",
            "recT": "Culture Before Org-Chart Restructuring"
          },
          {
            "v": "vague",
            "t": "Add dotted-line matrix reporting across all departments",
            "dBrand": -2,
            "chainIdx": 5,
            "ok": false,
            "ch": "Ch 4.f (Brand)",
            "recI": "Complex matrix lines blur accountability and multiply meetings.",
            "recT": "Culture Before Org-Chart Restructuring"
          },
          {
            "v": "honest",
            "t": "Fix shared ownership habits and clear accountabilities first before touching the org chart",
            "dBrand": 6,
            "chainIdx": 5,
            "ok": true,
            "ch": "Ch 4.f (Brand)",
            "recI": "Culture and clarity solve what org-chart shuffling never can.",
            "recT": "Culture Before Org-Chart Restructuring"
          }
        ]
      },
      {
        "id": "cultFirst",
        "type": "opt",
        "label": "6. Expanding Campus Capacity Wisely",
        "desc": "New classrooms are open, and teams want to launch 4 new programs at once.",
        "opts": [
          {
            "v": "redraw",
            "t": "Launch all 4 programs immediately to fill every room",
            "dTax": 3,
            "dQual": -3,
            "ok": false,
            "ch": "Ch 6 (Ownership)",
            "recI": "Over-expanding before systems stabilize spreads faculty too thin.",
            "recT": "Expanding Campus Capacity Wisely"
          },
          {
            "v": "matrix",
            "t": "Keep the new wing half-empty out of fear of overload",
            "dTax": 4,
            "ok": false,
            "ch": "Ch 6 (Ownership)",
            "recI": "Under-utilizing capacity wastes fixed infrastructure investments.",
            "recT": "Expanding Campus Capacity Wisely"
          },
          {
            "v": "habits",
            "t": "Scale intake in disciplined stages matched to verified faculty & lab readiness",
            "dTax": -3,
            "dQual": 4,
            "ok": true,
            "ch": "Ch 6 (Ownership)",
            "recI": "Disciplined growth compounds both surplus and academic reputation.",
            "recT": "Expanding Campus Capacity Wisely"
          }
        ]
      }
    ],
    "monkGood": "Even under cash and parent pressure, my friend, you protected truth and root-cause discipline—the hallmark of institutional maturity.",
    "monkBad": "Shortcuts under pressure feel like relief today, my friend, yet they quietly tax your institution's reputation for months."
  },
  {
    "wk": 5,
    "focus": "Reflection Space & Listening",
    "kicker": "Act II: Fix the Engine • Week 5 of 10 • Reflection Space, Voice & Compliance",
    "title": "Packed Calendars, Red Tape & Deep Listening",
    "lead": "Week 5. Mid-semester checkpoint. Your leadership team is working long hours, yet strategic initiatives—new research partnerships, alumni engagement, and digital pedagogy—keep getting pushed to 'next month.' A senior department head is brilliant individually but refuses to delegate, creating a bottleneck for 30 faculty members.",
    "whispers": [
      {
        "role": "HR & FACULTY HEAD",
        "img": "cxo_hr.jpg",
        "txt": "“Our top HOD approves every minor leave and lab purchase personally. The department stalls whenever they travel.”"
      },
      {
        "role": "DEAN OF ACADEMICS",
        "img": "cxo_production.jpg",
        "txt": "“Every Monday we have a 3-hour leadership meeting covering routine updates—nobody has time for long-term curriculum strategy.”"
      },
      {
        "role": "FINANCE OFFICER (BURSAR)",
        "img": "cxo_cfo.jpg",
        "txt": "“Faculty development workshops haven't shown immediate revenue ROI. Should we trim them for the rest of the term?”"
      }
    ],
    "levers": [
      {
        "id": "orders",
        "type": "slider",
        "label": "1. New Cohort / Batch Intake",
        "desc": "How many student cohorts/programs do you commit to admit & deliver this cycle? Stay within Academic Capacity to protect quality.",
        "min": 3,
        "max": 10,
        "val": 6,
        "unit": " Orders"
      },
      {
        "id": "calCut",
        "type": "opt",
        "label": "2. Bottleneck Department Head",
        "desc": "A star HOD refuses to delegate routine decisions to senior professors.",
        "opts": [
          {
            "v": "keep",
            "t": "Praise their dedication and let them run their department their way",
            "dWs": -6,
            "lagWk": 8,
            "lagBrand": -8,
            "ok": false,
            "ch": "Ch 9 (Phase 3)",
            "recT": "Bottleneck Department Head",
            "recI": "Rewarding heroic control caps the department's growth at one person's hours."
          },
          {
            "v": "cut20",
            "t": "Take away their responsibilities without coaching them",
            "dWs": 5,
            "ok": false,
            "ch": "Ch 9 (Phase 3)",
            "recI": "Stripping authority without development demotivates top talent.",
            "recT": "Bottleneck Department Head"
          },
          {
            "v": "cut50",
            "t": "Coach the HOD to delegate clearly and develop two associate leads with defined authority",
            "dWs": 20,
            "lagWk": 8,
            "lagBrand": 6,
            "ok": true,
            "ch": "Ch 9 (Reflection Space (Project Reflection Space))",
            "recT": "Bottleneck Department Head",
            "recI": "Building second-line leaders multiplies institutional capacity and resilience."
          }
        ]
      },
      {
        "id": "listen",
        "type": "opt",
        "label": "3. 3-Hour Weekly Leadership Meetings",
        "desc": "Senior leaders spend hours reading status updates aloud.",
        "opts": [
          {
            "v": "down",
            "t": "Keep the 3-hour meeting so everyone stays informed",
            "dQual": -4,
            "ok": false,
            "ch": "Ch 5 (Listening)",
            "recI": "Status-reading meetings waste your highest-value leadership hours.",
            "recT": "3-Hour Weekly Leadership Meetings"
          },
          {
            "v": "qa",
            "t": "Cancel leadership meetings altogether",
            "dQual": -1,
            "ok": false,
            "ch": "Ch 5 (Listening)",
            "recI": "Eliminating alignment altogether creates silos and surprises.",
            "recT": "3-Hour Weekly Leadership Meetings"
          },
          {
            "v": "gen",
            "t": "Move routine updates to a crisp 1-page pre-read; use meetings strictly for decisions & strategy",
            "dQual": 7,
            "dBrand": 4,
            "ok": true,
            "ch": "Ch 5 (4 Levels of Listening)",
            "recI": "Reclaiming meeting time unlocks reflection space and sharper execution.",
            "recT": "3-Hour Weekly Leadership Meetings"
          }
        ]
      },
      {
        "id": "silences",
        "type": "opt",
        "label": "4. Faculty Development Budget",
        "desc": "Finance questions the immediate ROI of ongoing faculty capability building.",
        "opts": [
          {
            "v": "top",
            "t": "Cut faculty training for the rest of the term to boost short-term surplus",
            "dQual": -4,
            "ok": false,
            "ch": "Intro (3 Silences)",
            "recI": "Cutting capability erodes teaching quality and placement outcomes downstream.",
            "recT": "Faculty Development Budget"
          },
          {
            "v": "box",
            "t": "Spend the budget on an unfocused off-site retreat",
            "dQual": -1,
            "ok": false,
            "ch": "Intro (3 Silences)",
            "recI": "Unfocused spending wastes resources without improving classroom craft.",
            "recT": "Faculty Development Budget"
          },
          {
            "v": "sense",
            "t": "Protect focused faculty development tied directly to classroom & research impact",
            "dQual": 6,
            "ok": true,
            "ch": "Ch 9 (Sensing Journey)",
            "recI": "Consistent capability investment compounds student outcomes and institutional prestige.",
            "recT": "Faculty Development Budget"
          }
        ]
      },
      {
        "id": "rules",
        "type": "opt",
        "label": "5. Protecting Strategic Reflection Time",
        "desc": "Long-term institutional strategy keeps getting crowded out by daily admin.",
        "opts": [
          {
            "v": "keep",
            "t": "Wait until summer vacation to think about strategy",
            "dTax": 5,
            "ok": false,
            "ch": "Ch 8 (Standards & Compliance)",
            "recI": "Postponing strategy leaves the institution reacting to faster competitors.",
            "recT": "Protecting Strategic Reflection Time"
          },
          {
            "v": "three",
            "t": "Delegate strategy to an external consulting firm",
            "dTax": -1,
            "ok": false,
            "ch": "Ch 8 (Standards & Compliance)",
            "recI": "Outsourced strategy rarely sticks when internal leaders don't own it.",
            "recT": "Protecting Strategic Reflection Time"
          },
          {
            "v": "retire",
            "t": "Institutionalize a monthly half-day Leadership Reflection Forum with zero operational interruptions",
            "dTax": -6,
            "ok": true,
            "ch": "Ch 8 (Standards & Compliance)",
            "recI": "Dedicated reflection space turns reactive administrators into visionary educators.",
            "recT": "Protecting Strategic Reflection Time"
          }
        ]
      },
      {
        "id": "regen",
        "type": "opt",
        "label": "6. Alumni & Industry Advisory Board",
        "desc": "Alumni want to mentor students, but nobody owns the coordination.",
        "opts": [
          {
            "v": "cut10",
            "t": "Thank them politely and say you'll reach out next year",
            "dQual": -6,
            "dBrand": -4,
            "ok": false,
            "ch": "Intro (Reinventing Management)",
            "recI": "Missing alumni energy leaves huge placement and mentorship value untapped.",
            "recT": "Alumni & Industry Advisory Board"
          },
          {
            "v": "freeze",
            "t": "Form a 25-member committee with no clear deliverables",
            "dQual": -3,
            "dTax": 2,
            "ok": false,
            "ch": "Intro (Reinventing Management)",
            "recI": "Large committees generate talk without student impact.",
            "recT": "Alumni & Industry Advisory Board"
          },
          {
            "v": "source",
            "t": "Assign a clear owner with a simple quarterly alumni-mentoring cadence",
            "dQual": 5,
            "dBrand": 3,
            "ok": true,
            "ch": "Intro (Reinventing Management)",
            "recI": "Structured alumni engagement strengthens placements and institutional brand.",
            "recT": "Alumni & Industry Advisory Board"
          }
        ]
      }
    ],
    "monkGood": "Halfway through the term, my friend, you reclaimed time for stillness and built leaders rather than followers.",
    "monkBad": "A crowded calendar disguises itself as dedication, my friend, while quietly starving the institution's future."
  },
  {
    "wk": 6,
    "focus": "Assumptions & Black Swan",
    "kicker": "Act II: Fix the Engine • Week 6 of 10 • Retention, Attrition & Supplier Shock",
    "title": "Challenging Assumptions & A Sudden Supplier Shock",
    "lead": "Week 6. External shock! A key EdTech / lab vendor suddenly fails to deliver critical software and equipment before project assessments, threatening 30% of coursework. Simultaneously, a rival institution launches an aggressive fee-discount campaign, and parents are asking why your fees are higher.",
    "whispers": [
      {
        "role": "CAMPUS OPS HEAD",
        "img": "cxo_supply.jpg",
        "txt": "“Our primary lab & LMS vendor just defaulted! We need an emergency workaround or assessments will stall.”"
      },
      {
        "role": "ADMISSIONS HEAD",
        "img": "cxo_sales.jpg",
        "txt": "“A rival college slashed fees by 20% and is targeting our applicants. Should we match their discount?”"
      },
      {
        "role": "FINANCE OFFICER (BURSAR)",
        "img": "cxo_cfo.jpg",
        "txt": "“Emergency vendor switching will cost ₹3 Cr extra this month. Let's push assessments out by 3 weeks instead.”"
      }
    ],
    "levers": [
      {
        "id": "orders",
        "type": "slider",
        "label": "1. New Cohort / Batch Intake",
        "desc": "How many student cohorts/programs do you commit to admit & deliver this cycle? Stay within Academic Capacity to protect quality.",
        "min": 3,
        "max": 10,
        "val": 6,
        "unit": " Orders"
      },
      {
        "id": "audit",
        "type": "opt",
        "label": "2. Critical EdTech & Lab Vendor Failure",
        "desc": "Primary vendor defaulted right before major student assessments.",
        "opts": [
          {
            "v": "skip",
            "t": "Delay student assessments by 3 weeks until the vendor recovers",
            "dBrand": -4,
            "ok": false,
            "ch": "Ch 4 & 8 (Value-Linked Rewards)",
            "recI": "Delaying assessments disrupts academic calendars and damages credibility.",
            "recT": "Critical EdTech & Lab Vendor Failure"
          },
          {
            "v": "desk",
            "t": "Blame the vendor publicly and ask students to self-study",
            "dBrand": 1,
            "ok": false,
            "ch": "Ch 4 & 8 (Value-Linked Rewards)",
            "recI": "Excuses never protect an institution's reputation.",
            "recT": "Critical EdTech & Lab Vendor Failure"
          },
          {
            "v": "audit",
            "t": "Activate vetted backup partners immediately and build dual-vendor resilience for critical systems",
            "dBrand": 6,
            "dWs": 6,
            "ok": true,
            "ch": "Ch 4 & 8 (Value-Linked Rewards)",
            "recI": "Protecting student commitments through resilient systems builds unshakeable trust.",
            "recT": "Critical EdTech & Lab Vendor Failure"
          }
        ]
      },
      {
        "id": "reflect",
        "type": "opt",
        "label": "3. Rival's 20% Fee-Discount War",
        "desc": "A competitor slashed fees to lure your prospective students.",
        "opts": [
          {
            "v": "zero",
            "t": "Match the 20% fee cut across all programs immediately",
            "dWs": -4,
            "ok": false,
            "ch": "Ch 5 (Strategic Reflection)",
            "recI": "Price wars destroy surplus and signal commoditized education.",
            "recT": "Rival's 20% Fee-Discount War"
          },
          {
            "v": "half",
            "t": "Run a flashy ad campaign without addressing parent questions",
            "dWs": 3,
            "ok": false,
            "ch": "Ch 5 (Strategic Reflection)",
            "recI": "Hype without substance fails to convince discerning families.",
            "recT": "Rival's 20% Fee-Discount War"
          },
          {
            "v": "two",
            "t": "Hold fees firm; showcase verified placement outcomes, faculty quality, and merit scholarships",
            "dWs": 14,
            "ok": true,
            "ch": "Ch 5 (Strategic Reflection)",
            "recI": "Competing on verified outcomes commands premium trust and healthy margins.",
            "recT": "Rival's 20% Fee-Discount War"
          }
        ]
      },
      {
        "id": "kpi",
        "type": "opt",
        "label": "4. Vendor & Partner Relationships",
        "desc": "Campus vendors treat your institution transactionally because payments and specs are inconsistent.",
        "opts": [
          {
            "v": "dept",
            "t": "Squeeze vendors harder on price every renewal cycle",
            "dTax": 5,
            "ok": false,
            "ch": "Ch 7 & 10 (Bench Strength)",
            "recI": "Squeezing partners leads to corner-cutting and sudden defaults.",
            "recT": "Vendor & Partner Relationships"
          },
          {
            "v": "mix",
            "t": "Switch to the cheapest new vendor every semester",
            "dTax": 1,
            "ok": false,
            "ch": "Ch 7 & 10 (Bench Strength)",
            "recI": "Constant vendor churn creates hidden operational rework.",
            "recT": "Vendor & Partner Relationships"
          },
          {
            "v": "shared",
            "t": "Treat key academic & tech vendors as long-term partners with clear SLAs and timely payments",
            "dTax": -7,
            "ok": true,
            "ch": "Ch 7 & 10 (Bench Strength)",
            "recI": "Reliable partnerships deliver priority support during crises.",
            "recT": "Vendor & Partner Relationships"
          }
        ]
      },
      {
        "id": "eco",
        "type": "opt",
        "label": "5. Crisis Communication with Parents",
        "desc": "Rumors about the lab/LMS disruption are spreading on parent WhatsApp groups.",
        "opts": [
          {
            "v": "ego",
            "t": "Stay silent until the issue is completely fixed",
            "dQual": -4,
            "ok": false,
            "ch": "Ch 8 (Ego vs Eco)",
            "recI": "Silence lets rumors escalate into panic and reputation damage.",
            "recT": "Crisis Communication with Parents"
          },
          {
            "v": "swap",
            "t": "Issue a defensive statement blaming external factors",
            "dQual": -2,
            "dTax": 3,
            "ok": false,
            "ch": "Ch 7 (Ecosystem)",
            "recI": "Defensiveness erodes confidence in leadership.",
            "recT": "Crisis Communication with Parents"
          },
          {
            "v": "eco",
            "t": "Send a transparent, calm update with exact continuity plans and timelines",
            "dQual": 5,
            "dBrand": 4,
            "ok": true,
            "ch": "Ch 7 & 8 (Ecosystem Leadership)",
            "recI": "Proactive transparency earns deep respect from parents and students.",
            "recT": "Crisis Communication with Parents"
          }
        ]
      },
      {
        "id": "assump",
        "type": "opt",
        "label": "6. Protecting Academic Standards Under Stress",
        "desc": "Faculty ask to simplify exam rubrics because of the vendor disruption.",
        "opts": [
          {
            "v": "keep",
            "t": "Lower assessment rigor this term to keep pass rates high",
            "dBrand": -4,
            "ok": false,
            "ch": "Ch 5 (Reflection)",
            "recI": "Lowering standards quietly degrades the value of your degree.",
            "recT": "Protecting Academic Standards Under Stress"
          },
          {
            "v": "survey",
            "t": "Cancel practical assessments altogether",
            "dWs": -2,
            "ok": false,
            "ch": "Ch 5 (Reflection)",
            "recI": "Skipping practicals leaves students underprepared for real careers.",
            "recT": "Protecting Academic Standards Under Stress"
          },
          {
            "v": "challenge",
            "t": "Maintain rigorous learning standards while providing fair, structured support to students",
            "dBrand": 4,
            "dWs": 4,
            "ok": true,
            "ch": "Ch 5 (Reflection)",
            "recI": "Upholding excellence with empathy builds proud alumni and employer trust.",
            "recT": "Protecting Academic Standards Under Stress"
          }
        ]
      }
    ],
    "monkGood": "Even amidst an external storm, my friend, your institution stood calm, kept its word, and refused to bargain away its standards.",
    "monkBad": "When storms arrive, my friend, panic reveals where systems were thin—let this shock strengthen your foundations."
  },
  {
    "wk": 7,
    "focus": "Leadership Creates",
    "kicker": "Act III: Scale & Disrupt • Week 7 of 10 • AI Disruption & Leaders at Every Level",
    "title": "Scaling Reliability & Adapting to Market Shifts",
    "lead": "Week 7. Your campus is scaling (+25% capacity) and the education landscape is shifting fast. Generative AI is transforming how students learn, research, and get assessed—cutting traditional assignment validity overnight. Meanwhile, you must extend high-ownership standards two levels down to junior faculty and admin staff.",
    "whispers": [
      {
        "role": "EDTECH & INNOVATION HEAD",
        "img": "cxo_rd.jpg",
        "txt": "“AI tools can now complete 80% of our traditional take-home assignments. Should we ban AI on campus or redesign how we teach and assess?”"
      },
      {
        "role": "DEAN OF ACADEMICS",
        "img": "cxo_production.jpg",
        "txt": "“Our senior HODs are aligned now, but junior faculty and lab staff still wait for instructions on every small issue.”"
      },
      {
        "role": "HR & FACULTY HEAD",
        "img": "cxo_hr.jpg",
        "txt": "“With 25% more cohorts, we need next-tier program chairs ready—not just one Dean carrying everything.”"
      }
    ],
    "levers": [
      {
        "id": "orders",
        "type": "slider",
        "label": "1. New Cohort / Batch Intake",
        "desc": "How many student cohorts/programs do you commit to admit & deliver this cycle? Stay within Academic Capacity to protect quality.",
        "min": 3,
        "max": 10,
        "val": 7,
        "unit": " Orders"
      },
      {
        "id": "cert",
        "type": "opt",
        "label": "2. AI Disruption in Classrooms & Assessments",
        "desc": "Students are using AI on traditional essays and coding labs.",
        "opts": [
          {
            "v": "inf",
            "t": "Ban AI tools completely and buy expensive policing software",
            "dTax": 5,
            "ok": false,
            "ch": "Ch 6 & 8 (Zero-Follow-Up Culture)",
            "recI": "Bans fail in practice and leave graduates unprepared for an AI-powered world.",
            "recT": "AI Disruption in Classrooms & Assessments"
          },
          {
            "v": "audit",
            "t": "Ignore AI for now and keep existing exam formats",
            "dTax": 2,
            "ok": false,
            "ch": "Ch 6 & 8 (Zero-Follow-Up Culture)",
            "recI": "Ignoring disruption makes your curriculum obsolete within two years.",
            "recT": "AI Disruption in Classrooms & Assessments"
          },
          {
            "v": "nfr",
            "t": "Redesign assessments around real-world projects, oral defenses, and responsible AI fluency",
            "dTax": -8,
            "ok": true,
            "ch": "Ch 6 & 8 (Scaling Zero-Follow-Up)",
            "recI": "Embracing thoughtful innovation makes your graduates dramatically more employable.",
            "recT": "AI Disruption in Classrooms & Assessments"
          }
        ]
      },
      {
        "id": "disrupt",
        "type": "opt",
        "label": "3. Extending Ownership Two Levels Down",
        "desc": "Junior faculty and admin staff still wait for HODs to chase them.",
        "opts": [
          {
            "v": "wait",
            "t": "Have HODs check junior staff work daily",
            "dBrand": -4,
            "lagWk": 9,
            "lagBrand": -8,
            "ok": false,
            "ch": "Ch 7 (Paradigm Disruption)",
            "recI": "Top-down checking recreates the Chase Machine at the next layer.",
            "recT": "Extending Ownership Two Levels Down"
          },
          {
            "v": "study",
            "t": "Send a policy memo demanding more initiative",
            "dBrand": -1,
            "lagWk": 9,
            "lagBrand": -3,
            "ok": false,
            "ch": "Ch 7 (Paradigm Disruption)",
            "recI": "Memos don't build capability or psychological ownership.",
            "recT": "Extending Ownership Two Levels Down"
          },
          {
            "v": "v2",
            "t": "Train junior faculty and staff in clear commitment standards and peer-level accountability",
            "invCost": 3,
            "dBrand": 7,
            "dQual": 5,
            "lagWk": 9,
            "lagBrand": 10,
            "ok": true,
            "ch": "Ch 7 (Paradigm Disruption)",
            "recT": "Extending Ownership Two Levels Down",
            "recI": "Building self-driven teams at every level lets the institution scale smoothly."
          }
        ]
      },
      {
        "id": "dev",
        "type": "opt",
        "label": "4. Building Next-Tier Academic Leaders",
        "desc": "Growth requires new Program Chairs across expanding departments.",
        "opts": [
          {
            "v": "hero",
            "t": "Promote the most senior professor automatically regardless of leadership skill",
            "dQual": -4,
            "ok": false,
            "ch": "Ch 7 (Leaders)",
            "recI": "Tenure alone does not build collaborative academic leadership.",
            "recT": "Building Next-Tier Academic Leaders"
          },
          {
            "v": "ext",
            "t": "Hire all new chairs externally to save training time",
            "dQual": 1,
            "ok": false,
            "ch": "Ch 7 (KASH)",
            "recI": "Ignoring internal talent demotivates loyal educators and dilutes culture.",
            "recT": "Building Next-Tier Academic Leaders"
          },
          {
            "v": "kash",
            "t": "Identify high-ownership educators and mentor them into Program Chair roles with clear guardrails",
            "dQual": 6,
            "ok": true,
            "ch": "Ch 7 (KASH)",
            "recI": "Intentional leadership pipelines keep quality high as the campus grows.",
            "recT": "Building Next-Tier Academic Leaders"
          }
        ]
      },
      {
        "id": "std",
        "type": "opt",
        "label": "5. Aligning Excellence Across All Functions",
        "desc": "Academics is strong, but Admissions, Hostels, and Placement cells operate at uneven standards.",
        "opts": [
          {
            "v": "ge",
            "t": "Focus only on Academics—that's the core product",
            "dBrand": -3,
            "ok": false,
            "ch": "Ch 8 (Non-Negotiables)",
            "recI": "Poor hostel, admin, or placement execution drags down the entire brand.",
            "recT": "Aligning Excellence Across All Functions"
          },
          {
            "v": "sales",
            "t": "Outsource all non-academic functions with minimal oversight",
            "dBrand": 1,
            "ok": false,
            "ch": "Ch 8 (Non-Negotiables)",
            "recI": "Blind outsourcing creates disconnected student experiences.",
            "recT": "Aligning Excellence Across All Functions"
          },
          {
            "v": "wc",
            "t": "Set unified zero-follow-up service standards across Academics, Admin, Hostels, and Placements",
            "dBrand": 5,
            "ok": true,
            "ch": "Ch 8 (4 Non-Negotiables)",
            "recI": "End-to-end campus excellence turns students and parents into vocal ambassadors.",
            "recT": "Aligning Excellence Across All Functions"
          }
        ]
      },
      {
        "id": "cannibal",
        "type": "opt",
        "label": "6. Industry-Integrated Research & Projects",
        "desc": "Employers want graduates with live problem-solving experience.",
        "opts": [
          {
            "v": "protect",
            "t": "Keep research purely theoretical to maximize paper counts",
            "dBrand": -5,
            "ok": false,
            "ch": "Ch 7 (Leadership Creates)",
            "recI": "Disconnected theory widens the employability gap.",
            "recT": "Industry-Integrated Research & Projects"
          },
          {
            "v": "niche",
            "t": "Make industry projects optional for only the top 5% of students",
            "dBrand": -2,
            "ok": false,
            "ch": "Ch 7 (Leadership Creates)",
            "recI": "Limiting real-world exposure leaves 95% of students behind.",
            "recT": "Industry-Integrated Research & Projects"
          },
          {
            "v": "disrupt",
            "t": "Launch applied industry-partnered capstone projects across every final-year cohort",
            "dBrand": 5,
            "dQual": 4,
            "ok": true,
            "ch": "Ch 7 (Leadership Creates)",
            "recI": "Applied excellence boosts placements, employer trust, and institutional prestige.",
            "recT": "Industry-Integrated Research & Projects"
          }
        ]
      }
    ],
    "monkGood": "You did not fear disruption, my friend—you redesigned for tomorrow while growing leaders at every level of the campus.",
    "monkBad": "Yesterday's methods cannot carry tomorrow's scale, my friend; clinging to old habits quietly invites irrelevance."
  },
  {
    "wk": 8,
    "focus": "Cultural Attrition",
    "kicker": "Act III: Scale & Disrupt • Week 8 of 10 • Rival Product, Culture & Reflection",
    "title": "Market Rumours & A Brilliant Solo-Player",
    "lead": "Week 8. High-growth inflection point. National rankings and accreditation reviews are approaching. A prominent donor offers ₹15 Cr for a new building—but wants to bypass standard admission criteria for 20 seats. Meanwhile, student mental health & mentoring needs are rising, and a long-serving senior administrator is resisting every digital workflow.",
    "whispers": [
      {
        "role": "TRUST / BOARD CHAIR",
        "img": "cxo_board.jpg",
        "txt": "“A major donor offered ₹15 Cr for our new innovation block, asking for 20 discretionary seats. It's a huge boost to our balance sheet.”"
      },
      {
        "role": "HR & FACULTY HEAD",
        "img": "cxo_hr.jpg",
        "txt": "“Our veteran Registrar is loyal and respected, but actively blocks our new digital student-service system.”"
      },
      {
        "role": "QUALITY & ACCREDITATION HEAD",
        "img": "cxo_quality.jpg",
        "txt": "“Student mentoring ratios have slipped as cohorts grew. Should we invest in structured faculty-mentor hours?”"
      }
    ],
    "levers": [
      {
        "id": "orders",
        "type": "slider",
        "label": "1. New Cohort / Batch Intake",
        "desc": "How many student cohorts/programs do you commit to admit & deliver this cycle? Stay within Academic Capacity to protect quality.",
        "min": 3,
        "max": 10,
        "val": 7,
        "unit": " Orders"
      },
      {
        "id": "attrit",
        "type": "opt",
        "label": "2. Donor Offer with Strings Attached",
        "desc": "₹15 Cr donation contingent on bypassing merit admission standards for 20 seats.",
        "opts": [
          {
            "v": "keep",
            "t": "Accept the ₹15 Cr quietly—nobody will notice 20 seats",
            "dTax": 6,
            "dQual": -5,
            "ok": false,
            "ch": "Ch 10 (Cultural Attrition)",
            "recT": "Donor Offer with Strings Attached",
            "recI": "Compromising admission integrity leaks fast and destroys hard-earned institutional credibility."
          },
          {
            "v": "warn",
            "t": "Create a hidden management quota to accommodate the request",
            "dTax": 3,
            "dQual": -2,
            "ok": false,
            "ch": "Ch 10 (Cultural Attrition)",
            "recI": "Hidden compromises corrupt campus culture from the top down.",
            "recT": "Donor Offer with Strings Attached"
          },
          {
            "v": "letgo",
            "t": "Politely decline seat-bypassing; invite the donor to fund merit scholarships & the innovation block",
            "dTax": -5,
            "dQual": 7,
            "ok": true,
            "ch": "Ch 10 (Cultural Attrition)",
            "recT": "Donor Offer with Strings Attached",
            "recI": "Standing firm on integrity earns lasting respect from donors, faculty, and regulators."
          }
        ]
      },
      {
        "id": "wsHold",
        "type": "opt",
        "label": "3. Veteran Administrator Resisting Change",
        "desc": "A respected senior leader blocks digital student-service workflows.",
        "opts": [
          {
            "v": "drop",
            "t": "Work around them and let them keep paper files indefinitely",
            "dWs": -10,
            "ok": false,
            "ch": "Ch 5 (Reflection)",
            "recI": "Allowing permanent exceptions stalls modernization and frustrates everyone else.",
            "recT": "Veteran Administrator Resisting Change"
          },
          {
            "v": "trim",
            "t": "Replace them abruptly without acknowledging their years of service",
            "dWs": -3,
            "ok": false,
            "ch": "Ch 5 (Reflection)",
            "recI": "Harsh exits create fear and cultural backlash across campus.",
            "recT": "Veteran Administrator Resisting Change"
          },
          {
            "v": "keep",
            "t": "Engage them with respect, provide hands-on coaching, and set a firm 30-day transition timeline",
            "dWs": 10,
            "ok": true,
            "ch": "Ch 5 (Reflection)",
            "recI": "Dignity plus clear accountability brings veterans aboard without stalling progress.",
            "recT": "Veteran Administrator Resisting Change"
          }
        ]
      },
      {
        "id": "push",
        "type": "opt",
        "label": "4. Student Mentoring & Wellbeing",
        "desc": "Rapid enrollment growth has stretched faculty-student mentoring.",
        "opts": [
          {
            "v": "disc",
            "t": "Treat mentoring as informal and optional",
            "dBrand": -6,
            "ok": false,
            "ch": "Ch 4.g (Future & Innovation)",
            "recI": "Disconnected students drop out or underperform, hurting retention and reputation.",
            "recT": "Student Mentoring & Wellbeing"
          },
          {
            "v": "promo",
            "t": "Hire a single counselor for 2,000 students to tick the compliance box",
            "dBrand": -2,
            "ok": false,
            "ch": "Ch 4.g (Future & Innovation)",
            "recI": "Token compliance fails students when they need support most.",
            "recT": "Student Mentoring & Wellbeing"
          },
          {
            "v": "val",
            "t": "Embed structured bi-weekly mentoring and wellbeing check-ins into faculty schedules",
            "dBrand": 6,
            "ok": true,
            "ch": "Ch 4.g (Future & Innovation)",
            "recI": "Whole-student care drives retention, outcomes, and lifelong alumni loyalty.",
            "recT": "Student Mentoring & Wellbeing"
          }
        ]
      },
      {
        "id": "comm",
        "type": "opt",
        "label": "5. Governance & Transparent Reporting",
        "desc": "Board members want clearer visibility into campus performance beyond just fee collections.",
        "opts": [
          {
            "v": "hide",
            "t": "Share only financial surplus numbers so meetings stay smooth",
            "dTax": 4,
            "ok": false,
            "ch": "Ch 6 (Ownership)",
            "recI": "Hiding operational and academic metrics blinds governance to emerging risks.",
            "recT": "Governance & Transparent Reporting"
          },
          {
            "v": "email",
            "t": "Send a 120-page raw data dump before Board meetings",
            "dTax": 1,
            "ok": false,
            "ch": "Ch 6 (Ownership)",
            "recI": "Data overload obscures real strategic decisions.",
            "recT": "Governance & Transparent Reporting"
          },
          {
            "v": "open",
            "t": "Present a balanced dashboard: Surplus, Placement/Learning Outcomes, Faculty Health, and Governance",
            "dTax": -4,
            "ok": true,
            "ch": "Ch 6 (Ownership)",
            "recI": "Transparent balanced reporting builds deep Board trust and strategic alignment.",
            "recT": "Governance & Transparent Reporting"
          }
        ]
      },
      {
        "id": "rotate",
        "type": "opt",
        "label": "6. Environmental & Campus Sustainability",
        "desc": "Energy and water costs are climbing across the expanding campus.",
        "opts": [
          {
            "v": "deep",
            "t": "Ignore sustainability—focus purely on academic rankings",
            "dTax": 3,
            "ok": false,
            "ch": "Ch 4 (The Competency Chain)",
            "recI": "Wasteful operations raise costs and miss a key expectation of modern students.",
            "recT": "Environmental & Campus Sustainability"
          },
          {
            "v": "shadow",
            "t": "Put up 'Go Green' posters without operational changes",
            "dTax": 1,
            "ok": false,
            "ch": "Ch 4 (The Competency Chain)",
            "recI": "Performative gestures earn cynicism instead of impact.",
            "recT": "Environmental & Campus Sustainability"
          },
          {
            "v": "cross",
            "t": "Launch a student-faculty green campus initiative with measurable energy & waste targets",
            "dTax": -3,
            "dQual": 5,
            "ok": true,
            "ch": "Ch 4 (The Competency Chain)",
            "recI": "Purpose-driven sustainability lowers overhead and builds institutional pride.",
            "recT": "Environmental & Campus Sustainability"
          }
        ]
      }
    ],
    "monkGood": "Integrity shone brightly on your campus this week, my friend—you refused to trade your soul for a shortcut.",
    "monkBad": "Small compromises at the summit cast long shadows across the whole institution, my friend."
  },
  {
    "wk": 9,
    "focus": "Market Shock",
    "kicker": "Act IV: Sustaining Excellence • Week 9 of 10 • Standards Under Fire & Key Client Risk",
    "title": "The Rival Launches — Board Pressure Peaks",
    "lead": "Week 9. Peak pressure! Your campus hits maximum capacity (+20% new wing online), but a sudden regulatory fee-cap rumor and a rival's aggressive scholarship blitz create market jitters. The Board is pushing for record quarterly surplus, while your team looks to you for calm conviction.",
    "whispers": [
      {
        "role": "TRUST / BOARD CHAIR",
        "img": "cxo_board.jpg",
        "txt": "“Surplus must hit our annual target this quarter. Cut discretionary research grants and push admissions intake to 110% of capacity.”"
      },
      {
        "role": "ADMISSIONS HEAD",
        "img": "cxo_sales.jpg",
        "txt": "“Competitors are poaching undecided applicants with 40% fee waivers. Let's launch an emergency discount drive.”"
      },
      {
        "role": "DEAN OF ACADEMICS",
        "img": "cxo_production.jpg",
        "txt": "“If we admit 110% of capacity, lab ratios and mentoring quality will collapse right before final placements.”"
      }
    ],
    "levers": [
      {
        "id": "orders",
        "type": "slider",
        "label": "1. New Cohort / Batch Intake",
        "desc": "How many student cohorts/programs do you commit to admit & deliver this cycle? Stay within Academic Capacity to protect quality.",
        "min": 3,
        "max": 10,
        "val": 7,
        "unit": " Orders"
      },
      {
        "id": "nfrHold",
        "type": "opt",
        "label": "2. Board Pressure to Over-Admit (110% Capacity)",
        "desc": "Board urges admitting beyond verified faculty & lab capacity to boost quarterly surplus.",
        "opts": [
          {
            "v": "relax",
            "t": "Admit 110% now to satisfy short-term surplus targets",
            "dTax": 8,
            "ok": false,
            "ch": "Ch 8 (Non-Negotiables)",
            "recI": "Overcrowded labs and classes trigger immediate quality collapse and brand erosion.",
            "recT": "Board Pressure to Over-Admit (110% Capacity)"
          },
          {
            "v": "twice",
            "t": "Admit 105% as a quiet compromise",
            "dTax": 3,
            "ok": false,
            "ch": "Ch 8 (Non-Negotiables)",
            "recI": "Even partial overload quietly erodes delivery reliability and morale.",
            "recT": "Board Pressure to Over-Admit (110% Capacity)"
          },
          {
            "v": "hold",
            "t": "Present the math clearly to the Board: protect capacity discipline to maximize sustainable surplus & placements",
            "dTax": -5,
            "ok": true,
            "ch": "Ch 8 (4 Non-Negotiables)",
            "recI": "Courageous, data-backed leadership protects both quality and long-term financial strength.",
            "recT": "Board Pressure to Over-Admit (110% Capacity)"
          }
        ]
      },
      {
        "id": "stance",
        "type": "opt",
        "label": "3. Rival's Emergency Scholarship Blitz",
        "desc": "Competitors are offering steep 40% fee waivers to grab volume.",
        "opts": [
          {
            "v": "old",
            "t": "Match the 40% waivers across the board",
            "dBrand": -10,
            "ok": false,
            "ch": "Ch 3 (Incumbent Trap)",
            "recI": "Panic discounting destroys institutional viability and attracts price-only applicants.",
            "recT": "Rival's Emergency Scholarship Blitz"
          },
          {
            "v": "mid",
            "t": "Attack rival institutions in social media ads",
            "dBrand": -4,
            "ok": false,
            "ch": "Ch 3 (Incumbent Trap)",
            "recI": "Negative campaigning diminishes your own institutional dignity.",
            "recT": "Rival's Emergency Scholarship Blitz"
          },
          {
            "v": "v2",
            "t": "Stay anchored on verified student outcomes, transparent value, and targeted merit-cum-means aid",
            "dBrand": 10,
            "ok": true,
            "ch": "Ch 3 (Strategic Renewal)",
            "recI": "Disciplined positioning attracts committed students and protects healthy surplus.",
            "recT": "Rival's Emergency Scholarship Blitz"
          }
        ]
      },
      {
        "id": "board",
        "type": "opt",
        "label": "4. Protecting Research & Innovation Grants",
        "desc": "Finance suggests pausing faculty research grants for one quarter.",
        "opts": [
          {
            "v": "busy",
            "t": "Pause all research grants immediately to pad quarterly numbers",
            "dWs": -5,
            "ok": false,
            "ch": "Ch 3 & 4.d (Client Concentration)",
            "recI": "Starving innovation demotivates top faculty and hurts national rankings.",
            "recT": "Protecting Research & Innovation Grants"
          },
          {
            "v": "dept",
            "t": "Approve every grant request without review",
            "dWs": -2,
            "ok": false,
            "ch": "Ch 3 & 4.d (Client Concentration)",
            "recI": "Unfiltered spending weakens financial discipline.",
            "recT": "Protecting Research & Innovation Grants"
          },
          {
            "v": "clear",
            "t": "Protect high-impact applied research grants while trimming non-essential administrative waste",
            "dWs": 5,
            "ok": true,
            "ch": "Ch 3 & 4.d (Client Concentration)",
            "recI": "Disciplined resource allocation funds the future without wasting surplus.",
            "recT": "Protecting Research & Innovation Grants"
          }
        ]
      },
      {
        "id": "auth",
        "type": "opt",
        "label": "5. Regulatory Readiness & Compliance",
        "desc": "New accreditation & regulatory norms are expected next quarter.",
        "opts": [
          {
            "v": "ceo",
            "t": "Wait until the final circular is issued before reacting",
            "dTax": 5,
            "ok": false,
            "ch": "Ch 4.h (CEO's Rep)",
            "recI": "Last-minute compliance scrambles disrupt the entire campus.",
            "recT": "Regulatory Readiness & Compliance"
          },
          {
            "v": "vp",
            "t": "Lobby to delay implementation while keeping old practices",
            "dTax": 2,
            "ok": false,
            "ch": "Ch 4.h (CEO's Rep)",
            "recI": "Resisting transparency weakens long-term institutional trust.",
            "recT": "Regulatory Readiness & Compliance"
          },
          {
            "v": "rep",
            "t": "Proactively align academic governance and transparent disclosures ahead of regulatory norms",
            "dTax": -4,
            "dQual": 4,
            "ok": true,
            "ch": "Ch 10 (Decentralized)",
            "recI": "Leading on governance turns regulation into a competitive advantage.",
            "recT": "Regulatory Readiness & Compliance"
          }
        ]
      },
      {
        "id": "phase90",
        "type": "opt",
        "label": "6. Keeping Leadership Calm Under Fire",
        "desc": "Rumors and Board pressure have senior leaders stressed and reactive.",
        "opts": [
          {
            "v": "all5",
            "t": "Hold daily emergency war-room calls until the quarter closes",
            "dTax": 5,
            "dWs": -5,
            "ok": false,
            "ch": "Ch 9 (Build)",
            "recI": "Constant war-rooms amplify panic and drain reflection space.",
            "recT": "Keeping Leadership Calm Under Fire"
          },
          {
            "v": "consult",
            "t": "Shield the team by absorbing every crisis decision yourself",
            "dTax": 3,
            "dWs": -2,
            "ok": false,
            "ch": "Ch 9 (Build)",
            "recI": "Solo heroics burn out the Director and weaken team resilience.",
            "recT": "Keeping Leadership Calm Under Fire"
          },
          {
            "v": "sequence",
            "t": "Anchor the team on clear priorities, calm communication, and disciplined weekly execution",
            "dTax": -3,
            "dWs": 5,
            "ok": true,
            "ch": "Ch 9 (Build)",
            "recI": "A calm leader stabilizes the entire institution under peak pressure.",
            "recT": "Keeping Leadership Calm Under Fire"
          }
        ]
      }
    ],
    "monkGood": "Under peak Board and market pressure, my friend, your stillness held the center—true mastery is refusing to let fear choose.",
    "monkBad": "When pressure peaks, old habits knock loudest, my friend; remember that short-term panic always borrows from tomorrow's trust."
  },
  {
    "wk": 10,
    "focus": "Sustaining Greatness",
    "kicker": "Act IV: Sustaining Excellence • Week 10 of 10 • Partner Reliability & Lasting Continuity",
    "title": "Ecosystem Co-Creation & Never Arriving",
    "lead": "Week 10. The final week of the term—and the defining test of your legacy. You are invited to step back for a 3-week international academic sabbatical. Will the institution thrive seamlessly without your daily presence, or will old chasing habits return the moment you step away?",
    "whispers": [
      {
        "role": "DEAN OF ACADEMICS",
        "img": "cxo_production.jpg",
        "txt": "“Our department heads are ready to run the term smoothly—just confirm whether you want daily approval calls during your sabbatical.”"
      },
      {
        "role": "TRUST / BOARD CHAIR",
        "img": "cxo_board.jpg",
        "txt": "“As you plan the next 5-year vision, what will define this institution's lasting legacy—rapid branch expansion or unmatched institutional excellence?”"
      },
      {
        "role": "HR & FACULTY HEAD",
        "img": "cxo_hr.jpg",
        "txt": "“How should we codify the operating habits we built this term so every future faculty member and administrator lives them?”"
      }
    ],
    "levers": [
      {
        "id": "orders",
        "type": "slider",
        "label": "1. New Cohort / Batch Intake",
        "desc": "How many student cohorts/programs do you commit to admit & deliver this cycle? Stay within Academic Capacity to protect quality.",
        "min": 3,
        "max": 10,
        "val": 8,
        "unit": " Orders"
      },
      {
        "id": "eco",
        "type": "opt",
        "label": "2. The 3-Week Sabbatical Test",
        "desc": "You step away for 3 weeks—how should campus decisions be handled?",
        "opts": [
          {
            "v": "int",
            "t": "Stay on daily 2-hour calls to approve every key operational decision",
            "dBrand": -3,
            "chainIdx": 6,
            "ok": false,
            "ch": "Ch 7 & 8 (Zero-Follow-Up Excellence)",
            "recI": "If the campus needs you daily, you built dependency—not an institution.",
            "recT": "The 3-Week Sabbatical Test"
          },
          {
            "v": "sla",
            "t": "Postpone the sabbatical indefinitely until things are quieter",
            "dBrand": 1,
            "chainIdx": 6,
            "ok": false,
            "ch": "Ch 7 & 8 (Zero-Follow-Up Excellence)",
            "recI": "Waiting for 'quiet' means you never test or trust your leadership bench.",
            "recT": "The 3-Week Sabbatical Test"
          },
          {
            "v": "nfre",
            "t": "Empower your Deans and HODs with clear decision boundaries; review only strategic exceptions",
            "dBrand": 8,
            "chainIdx": 6,
            "ok": true,
            "ch": "Ch 7 & 8 (Zero-Follow-Up Excellence)",
            "recI": "An institution that thrives in your absence is the ultimate proof of leadership.",
            "recT": "The 3-Week Sabbatical Test"
          }
        ]
      },
      {
        "id": "proto",
        "type": "opt",
        "label": "3. Codifying Institutional Culture",
        "desc": "How do you ensure zero-follow-up ownership outlasts this term?",
        "opts": [
          {
            "v": "stat",
            "t": "Assume the habits will stick naturally without documentation",
            "dQual": -4,
            "ok": false,
            "ch": "Ch 9 (Phase 12)",
            "recI": "Uncodified habits fade within two semesters as new staff join.",
            "recT": "Codifying Institutional Culture"
          },
          {
            "v": "ann",
            "t": "Hang framed values posters in every corridor",
            "dQual": 1,
            "ok": false,
            "ch": "Ch 9 (Phase 12)",
            "recI": "Wall posters without behavioral reinforcement become invisible.",
            "recT": "Codifying Institutional Culture"
          },
          {
            "v": "iter",
            "t": "Codify your High-Performance Operating Playbook into hiring, onboarding, and annual reviews",
            "dQual": 6,
            "ok": true,
            "ch": "Ch 9 (Prototyping)",
            "recI": "Embedding standards into people systems makes excellence self-sustaining.",
            "recT": "Codifying Institutional Culture"
          }
        ]
      },
      {
        "id": "sub",
        "type": "opt",
        "label": "4. Five-Year Growth Vision",
        "desc": "The Board asks how to scale the institution over the next 5 years.",
        "opts": [
          {
            "v": "none",
            "t": "Open 5 new campuses rapidly to capture market share before systems are ready",
            "dTax": 4,
            "ok": false,
            "ch": "Ch 10 (Long Game)",
            "recI": "Premature expansion dilutes faculty quality and recreates chaos at 5× scale.",
            "recT": "Five-Year Growth Vision"
          },
          {
            "v": "cap",
            "t": "Stay small forever to avoid operational risk",
            "dTax": 1,
            "ok": false,
            "ch": "Ch 10 (Long Game)",
            "recI": "Avoiding healthy growth limits your positive impact on society.",
            "recT": "Five-Year Growth Vision"
          },
          {
            "v": "stop",
            "t": "Scale with discipline: replicate proven academic & ownership systems only where leadership bench is ready",
            "dTax": -5,
            "ok": true,
            "ch": "Ch 10 (Sustaining)",
            "recI": "System-led growth builds an enduring, respected flagship institution.",
            "recT": "Five-Year Growth Vision"
          }
        ]
      },
      {
        "id": "succ",
        "type": "opt",
        "label": "5. Ecosystem & Community Legacy",
        "desc": "How does your institution engage with the wider education ecosystem?",
        "opts": [
          {
            "v": "one",
            "t": "Focus strictly on your own campus rankings and surplus",
            "dWs": -5,
            "ok": false,
            "ch": "Ch 10 (Decentralized)",
            "recI": "Isolated institutions miss the deeper purpose of education.",
            "recT": "Ecosystem & Community Legacy"
          },
          {
            "v": "dep",
            "t": "Run one annual charity event for PR",
            "dWs": 1,
            "ok": false,
            "ch": "Ch 10 (Decentralized)",
            "recI": "One-off PR events never build genuine community trust.",
            "recT": "Ecosystem & Community Legacy"
          },
          {
            "v": "pipe",
            "t": "Share open-source pedagogy, mentor partner schools/colleges, and build a thriving alumni-industry ecosystem",
            "dWs": 6,
            "ok": true,
            "ch": "Ch 10 (Sustaining)",
            "recI": "Ecosystem leadership creates compounding goodwill, top talent inflow, and lasting legacy.",
            "recT": "Ecosystem & Community Legacy"
          }
        ]
      },
      {
        "id": "ecoLegacy",
        "type": "opt",
        "label": "6. Personal Leadership Renewal",
        "desc": "As the term closes, how do you sustain your own clarity as Director?",
        "opts": [
          {
            "v": "guard",
            "t": "Dive straight into next term's operational firefighting on Monday morning",
            "dBrand": -2,
            "ok": false,
            "ch": "Ch 8 & 10 (Ecosystem Legacy)",
            "recI": "Skipping reflection guarantees old busyness creeps back in.",
            "recT": "Personal Leadership Renewal"
          },
          {
            "v": "charge",
            "t": "Delegate everything and disengage from strategic direction",
            "dBrand": 0,
            "ok": false,
            "ch": "Ch 8 & 10 (Ecosystem Legacy)",
            "recI": "Abdicating strategic stewardship leaves the institution rudderless.",
            "recT": "Personal Leadership Renewal"
          },
          {
            "v": "share",
            "t": "Protect recurring quarterly reflection days to audit busyness, renew vision, and coach leaders",
            "dBrand": 5,
            "dQual": 4,
            "ok": true,
            "ch": "Ch 8 & 10 (Ecosystem Legacy)",
            "recI": "Sustained personal stillness is the wellspring of a High-Performance Institution.",
            "recT": "Personal Leadership Renewal"
          }
        ]
      }
    ],
    "monkGood": "Ten weeks of clarity, integrity, and calm ownership, my friend—you have built an institution that serves students and thrives beyond any single person.",
    "monkBad": "Even in the closing week, my friend, the mirror is generous: the moment you choose clarity over busyness, a great institution is born."
  }
];
