// Family Training Hub 2026-2027 data. Public page: training plans only.
(function () {
  var V = {
    jb: "https://d1ihz28dxfrio9.cloudfront.net/medias/d708892fdbca9e64efc692534ac02986.mp4",
    ww: "https://vimeo.com/343770366",
    rev: "https://d1ihz28dxfrio9.cloudfront.net/medias/5a219e99a1a6432f7f31444a6f3626ce.mp4",
    pivot: "https://d1ihz28dxfrio9.cloudfront.net/medias/5a3688ec8bf89ac505ef64e8641b6a0b.mp4",
    er: "https://vimeo.com/458247334/b8c81e182f",
    rollin: "https://d1ihz28dxfrio9.cloudfront.net/medias/2f732a0eb77a38ea068ed54ac76cb382.mp4",
    wgs: "https://vimeo.com/457008259",
    line: "https://remote.summersmethod.com/exercises/line-hops-thomas_sum786361/",
    slam: "https://remote.summersmethod.com/exercises/kneeling-3-way-med-ball-slam/",
    piston: "https://remote.summersmethod.com/exercises/med-ball-piston-press/",
    build60: "https://remote.summersmethod.com/exercises/60-yard-build-up-sprint/",
    pallof: "https://remote.summersmethod.com/exercises/crossover-banded-palloff-press/",
    pitchrow: "https://remote.summersmethod.com/exercises/pitcher-row/",
    pogos: "https://remote.summersmethod.com/exercises/dumbbell-pogos/",
    slline: "https://remote.summersmethod.com/exercises/single-leg-line-hops-c6bd34eb-a4b4-40ba-8820-37cec58c01ce/",
    rfe: "https://remote.summersmethod.com/exercises/rear-foot-elevated-hurdle-hops/",
    ohtoss: "https://remote.summersmethod.com/exercises/over-head-med-ball-toss-for-height/",
    tib: "https://vimeo.com/291190607",
    catch90: "https://remote.summersmethod.com/exercises/light-catch-out-to-90-feet/"
  };

  function e(lead, title, detail, video) { return { lead: lead, title: title, detail: detail || "", video: video || "" }; }

  var REND_LAKE = [
    ["1/29–1/30", "Southwest TN", "Away · DH"],
    ["2/5–2/6", "Millington, TN", "Away"],
    ["2/13–2/14", "Grand Rapids CC", "Home"],
    ["2/19–2/20", "Southwest MS / Hinds", "Away · DH-4"],
    ["2/25–2/26", "Mineral Area / Kalamazoo Valley", "Home"],
    ["Thu 3/4", "SIC", "Home"],
    ["Sat 3/6", "SIC", "Away · DH"],
    ["Tue 3/9", "John A. Logan", "Away"],
    ["Thu 3/11", "SWIC", "Home"],
    ["Sat 3/13", "SWIC", "Away · DH"],
    ["Tue 3/16", "John A. Logan", "Home"],
    ["Thu 3/18", "LTC", "Home"],
    ["Sat 3/20", "LTC", "Away · DH"],
    ["Tue 3/23", "John A. Logan", "Away"],
    ["Thu 3/25", "OCC", "Away"],
    ["Sat 3/27", "OCC (listed 3/26)", "Home · DH"],
    ["Tue 3/30", "St. Charles", "Midweek"],
    ["4/2–4/3", "Walters State", "Away · 4 games"],
    ["Tue 4/6", "Kaskaskia", "Home"],
    ["Thu 4/8", "Frontier", "Home"],
    ["Sat 4/10", "Frontier", "Away · DH"],
    ["Tue 4/13", "Kaskaskia", "Home"],
    ["Thu 4/15", "Lake Land", "Home"],
    ["Sat 4/17", "Lake Land", "Away · DH"],
    ["Tue 4/20", "Kaskaskia", "Home"],
    ["Thu 4/22", "Wabash Valley", "Home"],
    ["Sat 4/24", "Wabash Valley", "Away · DH"],
    ["Tue 4/27", "Vincennes", "Home"],
    ["Thu 4/29", "Shawnee", "Home · DH"],
    ["Fri 4/30", "Shawnee", "Away"]
  ];

  var SOMERSET = [
    ["1/4–1/9", "12th Region All A Region", "1st Rd Trinity Christian · Semis Somerset Christian"],
    ["Tue 1/12", "@ Rockcastle Co.", "7:30 PM"],
    ["Fri 1/15", "vs Casey Co.", "7:30 PM"],
    ["Sat 1/16", "vs Somerset Christian", "4:00 / 5:30 PM"],
    ["1/17–1/22", "All A State Week", "Tue 1/19 contingency vs Southwestern 7:30 PM"],
    ["Tue 1/26", "vs Pulaski Co.", "7:30 PM"],
    ["Fri 1/29", "@ Garrard Co.", "6:00 / 7:30 PM"],
    ["Sat 1/30", "@ West Jessamine", "TBA"],
    ["Tue 2/2", "vs McCreary Central", "5:00 / 6:00 / 7:30 PM"],
    ["Fri 2/5", "vs Rockcastle Co.", "7:30 PM"],
    ["Sat 2/6", "@ GRC vs South Laurel", "6:30 PM"],
    ["Tue 2/9", "vs Wayne Co.", "6:00 / 7:30 PM"],
    ["Fri 2/12", "@ Boyle Co.", "6:00 / 7:30 PM"],
    ["Sat 2/13", "vs Adair Co.", "3:00 / 4:30 PM"],
    ["Tue 2/16", "vs Knox Central", "6:00 / 7:30 PM"],
    ["Fri 2/19", "@ Southwestern", "7:30 PM"],
    ["2/22–2/25", "47th District Tournament", "@ Pulaski Co."]
  ];

  // ---------------- RYAN ----------------
  var ryanAHome = [
    e("3 min", "Courier warm-up", "Hip circles, cat-cow, wall slides to undo car posture"),
    e("3 × 10", "Chair or bodyweight box squat", "Tap the seat slowly, drive up tall"),
    e("3 × 8–12", "Incline push-up", "Hands on counter or bench, tight core"),
    e("3 × 10/side", "Assisted split squat", "Hand on wall for balance, smooth depth"),
    e("3 × 30 s", "Forearm plank or dead bug", "Steady nasal breathing, no low-back sag")
  ];
  var ryanBHome = [
    e("3 min", "Posture wake-up", "10 glute bridges + 15 band pull-aparts or towel pulls"),
    e("3 × 12", "Glute bridge march", "Drive through heels, keep hips level"),
    e("3 × 10/side", "Backpack or single-arm DB row", "Pull elbow to hip, pause at top"),
    e("3 × 12", "Band or light DB overhead press", "Glutes tight, ribs stacked"),
    e("3 × 30 s/side", "Suitcase hold or march", "Heavy backpack or DB in one hand; builds trunk & grip")
  ];
  function ryanAGym(vm) {
    return [
      e("3 × 10", "Leg press or goblet squat", "Controlled 2-count down, full foot pressure"),
      e("3 × 10", "Chest press machine or DB bench", "Save 2 reps in the tank"),
      e("3 × 10", "Seated leg curl", "Knee-friendly hamstring strength"),
      e("3 × 12", "Cable Pallof press", "Brace ribs down, resist rotation"),
      vm ? e("4 × 20 s", "VertiMax waist-belt power marches (through 1/8)", "Light resistance, drive knees up fast; low impact, no jumping")
         : e("3 × 20 yd", "Farmer carry or sled push", "From 1/11: replaces VertiMax; steady pace, tall posture"),
      vm ? e("8 min", "Incline treadmill walk", "3.0 mph at 5–8% incline for easy fat burn")
         : e("10 min", "Incline treadmill walk", "3.0 mph at 5–8% incline for easy fat burn")
    ];
  }
  function ryanBGym(vm) {
    return [
      e("3 × 10", "Trap bar deadlift or cable pull-through", "Clean hip hinge, neutral spine"),
      e("3 × 10", "Neutral-grip lat pulldown", "Pull elbows to ribs, pause 1 second"),
      e("3 × 10", "Seated cable row", "Chest tall, squeeze shoulder blades"),
      e("3 × 10", "Seated DB overhead press", "Light-to-moderate, no lower-back arch"),
      vm ? e("4 × 15 yd", "VertiMax sled-style resisted march or pull (through 1/8)", "Waist belt, lean and drive at a marching pace; walk back to rest")
         : e("3 × 20 yd", "Sled push or incline treadmill walk", "From 1/11: replaces VertiMax; steady drive, no sprinting"),
      vm ? e("3 × 10/side", "VertiMax rotational core turns (through 1/8)", "Light resistance, turn from the hips, knees stay quiet")
         : e("3 × 10/side", "Cable woodchop or band rotational chop", "From 1/11: replaces VertiMax; turn from the hips, knees stay quiet"),
      vm ? e("5 min", "Incline treadmill walk", "Pushes daily step count past 5,000+")
         : e("8 min", "Incline treadmill walk", "Pushes daily step count past 5,000+")
    ];
  }
  function ryanView(gym, vm) {
    var modeTag = gym ? (vm ? "Gym: weights + VertiMax through 1/8" : "Gym: standard (from 1/11)") : "No-gym home";
    var focus = gym ? "Gym weights + VertiMax through 1/8 · standard gym from 1/11" : "No-gym home, 20–25 min";
    return {
      key: "ryan-" + (gym ? "gym" : "home") + "-" + (vm ? "vm" : "later"),
      week: {
        columns: ["Day", "Session", "Focus"],
        rows: [
          ["Mon", "Session A (20–25 min)", focus],
          ["Tue", "Session B (20–25 min)", focus],
          ["Wed", "Active recovery", "15–20 min walk + hip/back mobility"],
          ["Thu", "Session A (20–25 min)", focus],
          ["Fri", "Session B (20–25 min)", focus],
          ["Sat", "Active recovery & walk", "15 min easy walk · hydrate well"],
          ["Sun", "Active recovery & walk · reset", "20 min easy walk · prep for Mon"]
        ]
      },
      days: [
        { id: "a", title: "Session A · Mon & Thu", sub: modeTag, items: gym ? ryanAGym(vm) : ryanAHome },
        { id: "b", title: "Session B · Tue & Fri", sub: modeTag, items: gym ? ryanBGym(vm) : ryanBHome },
        { id: "wed", title: "Wed · Active recovery", sub: "15–20 min", items: [
          e("15–20 min", "Easy walk", "Conversational pace"),
          e("5 min", "Hip & back mobility", "Hip circles, cat-cow, gentle stretches")
        ]},
        { id: "sat", title: "Sat · Active Recovery & Walk", sub: "Easy day", items: [
          e("15 min", "Easy walk", "Keep it relaxed"),
          e("Daily", "Hydrate well", "Water throughout the day"),
          e("5 min", "Light stretching", "Gentle only; no heavy lifting")
        ]},
        { id: "sun", title: "Sun · Active Recovery & Walk", sub: "Reset for Monday", items: [
          e("20 min", "Easy walk", "Conversational pace"),
          e("5 min", "Light mobility", "Loosen hips and back"),
          e("—", "Prep for Monday", "Lay out shoes and gear; plan the week")
        ]}
      ]
    };
  }

  var RYAN = {
    id: "ryan", name: "Ryan", accent: "ryan",
    tagline: "4-day 20–25 min plan · home or gym",
    cardMeta: "Mon/Tue/Thu/Fri training · Sat/Sun recovery",
    stats: [
      { value: "4 days", label: "Training days", detail: "Mon · Tue · Thu · Fri" },
      { value: "20–25", label: "Minutes per session", detail: "Home or gym" },
      { value: "Sat/Sun", label: "Active Recovery & Walk", detail: "Easy pace" }
    ],
    note: { lead: "Keep it simple", text: "Short, steady sessions beat long ones during courier season. Stop any movement that causes sharp joint pain. VertiMax gym work is available through 1/8; from 1/11, gym sessions use standard weights and carries." },
    habits: [
      { id: "steps", label: "Steps", detail: "Add one 10-min walk after dinner to build toward 6,000+" },
      { id: "protein", label: "Protein", detail: "Aim for 30–40 g protein at your first meal (Greek yogurt, turkey, or shake)" },
      { id: "water", label: "Hydration", detail: "Water throughout the day, especially on long routes" },
      { id: "sleep", label: "Sleep", detail: "Keep a consistent wind-down and aim for 7+ hours" }
    ],
    controls: [
      { id: "loc", label: "Where", options: [["home", "Home (no gym)"], ["gym", "Gym: Weights + VertiMax / standard"]] },
      { id: "win", label: "Window", options: [["vm", "Through 1/8 (VertiMax)"], ["later", "From 1/11 (standard gym)"]] }
    ],
    view: function (s) { return ryanView(s.loc === "gym", s.win !== "later"); }
  };

  // ---------------- CAYNAN ----------------
  function cayPre(vm) {
    return {
      key: "caynan-pre-" + (vm ? "vm" : "later"),
      week: {
        columns: ["Day", "Training block", "Throwing / arm care"],
        rows: [
          ["Mon", "Lower eccentric + absorption (Golden Spikes)", "DL On-Ramp catch + PlyoCare"],
          vm ? ["Tue", "Resisted VertiMax starts + linear speed + upper power", "Light catch / recovery J-Bands"]
             : ["Tue", "Band-resisted starts + linear speed + upper power", "Light catch / recovery J-Bands"],
          ["Wed", "Mobility & flush", "Driveline Recovery Day"],
          vm ? ["Thu", "5-10-5 COD + VertiMax rotational turns", "DL PlyoCare + mid-intent throw"]
             : ["Thu", "5-10-5 COD + med ball rotational throws", "DL PlyoCare + mid-intent throw"],
          vm ? ["Fri", "Full-body strength + VertiMax contrast (exit velo)", "Light catch + J-Bands"]
             : ["Fri", "Full-body strength + med ball contrast (exit velo)", "Light catch + J-Bands"],
          ["Sat", "High-intent throw / bullpen", "Full post-throw recovery"],
          ["Sun", "Full rest", "No throw"]
        ]
      },
      days: [
        { id: "mon", title: "Mon · Lower eccentric & force absorption", items: [
          e("2 × 10", "World's Greatest Stretch", "Pair with 90/90 floss and hip airplanes (2 × 10)", V.wgs),
          e("2 × 10 s", "Line Hops & Single-Leg Line Hops", "Quick elastic contacts; keep volume crisp for knee", V.line),
          e("1 × 10", "Depth Drop Landing on 2", "Stick each landing softly; use a low box while knee is on monitor"),
          e("5 × 5/side", "Eccentric Split Squat + Copenhagen", "Controlled lower; pair Copenhagen (3 × 10/side) on last 3 sets"),
          e("3 × 8", "Goblet Squat + Nordic Curl", "Finish with Glute Bridge Cross Connect (3 × 30 s/side); swap Goblet to DB RDL if knee aches")
        ]},
        { id: "tue", title: "Tue · Linear speed (sub-7.0) & upper power", items: [
          e("2 × 15 yd", "Top Speed Complex", "A-Skip, B-Skip, Straight-Leg Pulls, Skips for Distance & Height"),
          e("5/side", "Half-Kneeling Starts (10–20 yd)", "10 total sprints; attack first 3 steps with full walk-back rest"),
          vm ? e("4 × 10–15 yd", "VertiMax resisted sprint starts (through 1/8)", "Waist belt on light resistance; drive out of the start, then 1 unloaded start for contrast. Full rest between reps to help the 60-yd drop from 7.22 toward 6.99")
             : e("4 × 10–15 yd", "Band-resisted sprint starts", "Partner-held band at the waist, light tension; drive out, then 1 unloaded start for contrast. Full rest between reps to keep pushing the 60-yd toward 6.99"),
          e("2 × 10 s", "Kneeling 3-Way Med Ball Slam", "Follow with Push-Up Drop Catch (1 × 10)", V.slam),
          e("5 × 5", "Eccentric Bench Press + Neutral Pull-Ups", "Controlled lower, fast drive"),
          e("3 × 10", "Z-Press + DB Low Row + Suitcase Carry", "15 yd carries each side for trunk stiffness")
        ]},
        { id: "wed", title: "Wed · Driveline arm care & recovery", items: [
          e("1 round", "Jaeger Band Series", "Full dual-arm and throwing-arm J-Band sequence", V.jb),
          e("1 round", "Wrist Weight Series", "Slow, controlled forearm and cuff endurance", V.ww),
          e("2 × 10", "Reverse Throws", "Light PlyoCare ball, low arm speed for posterior shoulder", V.rev),
          e("2 × 10", "Pivot Pickoffs", "Clean forward rotation and pronation timing", V.pivot),
          e("2 × 10", "Shoulder ER ISO & Band Pull-Aparts", "Add Band Halo and Dowel Shoulder Rotations", V.er)
        ]},
        { id: "thu", title: "Thu · COD & rotational power", items: [
          e("Thu", "5-10-5 COD + Roll-In Throws", "Add Rocker Throws and Crossover Banded Pallof Press (3 × 10/side)", V.rollin),
          vm ? e("Thu", "VertiMax rotational hip-to-hand turns (3 × 5/side, through 1/8)", "Light resistance, max-intent hip turn into a rotational punch; mirrors throwing mechanics without adding throws")
             : e("Thu", "Med ball rotational scoop or side toss (3 × 5/side)", "Max-intent hip turn into the throw; same rotational work without VertiMax")
        ]},
        { id: "fri", title: "Fri · Full-body strength & exit velo contrast", items: [
          e("Fri", "Trap Bar Deadlift (4 × 4) + Med Ball Piston Press", "Save 2 reps in the tank; add Pitcher Row (3 × 10) and 2–3 60-yd build-ups", V.piston),
          vm ? e("Fri", "VertiMax contrast: DB RDL or landmine press → rotational turn → bat swing (through 1/8)", "3 rounds: 4 fast reps of the lift, 4 resisted turns each side, then 3 unloaded swings. Low-impact knee load")
             : e("Fri", "Med ball contrast: DB RDL or landmine press → rotational med ball throw → bat swing", "3 rounds: 4 fast reps of the lift, 4 med ball throws each side, then 3 unloaded swings. Low-impact knee load")
        ]}
      ]
    };
  }

  var CAY_FEB = {
    key: "caynan-feb",
    weekCaption: "Summers Method In-Season Grind built around Fri–Sat road/home series",
    week: {
      columns: ["Day", "Training block", "Arm care"],
      rows: [
        ["Mon", "In-Season Full Body Cluster + med ball contrast (45 min)", "J-Bands + light catch"],
        ["Tue", "Team practice / bullpen or INF work", "PlyoCare maintenance"],
        ["Wed", "Micro-speed + band-resisted starts (25 min)", "Wrist Weights + J-Bands"],
        ["Thu", "Travel / light flush", "Mobility + Reverse Throws"],
        ["Fri", "Series Game 1 / DH", "Pre-game prep + post-game recovery"],
        ["Sat", "Series Game 2 / DH", "Full post-series recovery"],
        ["Sun", "Full rest", "No throw"]
      ]
    },
    days: [
      { id: "mon", title: "Mon · In-Season Full Body Cluster", items: [
        e("3 × 15 s", "Med Ball Piston Press + KB Swings (3 × 10)", "Fast primer after 90/90 floss and World's Greatest Stretch", V.piston),
        e("4 × 4", "Trap Bar Deadlift", "Move it clean—leave 2 reps in the tank every set"),
        e("4 × 3", "Reverse Band Jump + Penultimate Box Jump (4 × 2)", "Keep landings soft; trim jumps if knee feels heavy. If the knee is cranky, swap to band-resisted starts (4 × 10 yd, light)"),
        e("3 × 4/side", "Med ball rotational throws after DB Bench", "Fast hip-to-hand throw; keeps rotational power without extra throwing"),
        e("3 × 6", "DB Bench Press + Neutral Grip Pull-Ups", "Crisp reps; add light weight only if 6 is easy"),
        e("3 × 6", "Nordic Curl + Couch Stretch", "Hamstring armor and hip flexor length before weekend games")
      ]},
      { id: "wedthu", title: "Wed–Thu · Micro-speed & travel recovery", items: [
        e("Wed", "60-Yard Build-Up Sprints (2–3 reps)", "90% smooth speed to keep sprint mechanics sharp without fatigue", V.build60),
        e("Wed", "Band-resisted 10–15 yd starts (3 × 1) → unloaded start (2 × 1)", "Light band tension; contrast keeps first-step speed sharp before the weekend series"),
        e("Wed", "Crossover Banded Pallof Press (3 × 10/side)", "Rotational core maintenance + Pitcher Row (3 × 10)", V.pallof),
        e("Thu", "Jaeger Band Series + Reverse Throws", "Keep the arm fresh on travel days; no heavy lower lifting", V.jb)
      ]}
    ]
  };

  var CAY_CONF = {
    key: "caynan-conf",
    weekCaption: "Timed around Rend Lake's Tue midweek + Thu/Sat conference rhythm",
    week: {
      columns: ["Day", "Training block", "Arm care"],
      rows: [
        ["Mon", "Maintenance Full Body + short med ball work (35 min, RPE 7)", "J-Bands + Wrist Weights"],
        ["Tue", "Midweek Game", "Game warm-up + post-game flush"],
        ["Wed", "Recovery & Mobility (20 min)", "Driveline Recovery Day"],
        ["Thu", "Conference Game 1", "Compete + post-game J-Bands"],
        ["Fri", "Travel / light walk & stretch", "Light catch / mobility only"],
        ["Sat", "Conference Doubleheader", "Compete + full recovery"],
        ["Sun", "Full rest", "No throw"]
      ]
    },
    days: [
      { id: "mon", title: "Mon · Conference maintenance lift (35 min)", items: [
        e("3 × 4", "Trap Bar Deadlift", "Bar speed first—leave 2–3 reps in reserve before Tue game"),
        e("3 × 6", "DB Bench Press + Neutral Pull-Ups", "Maintain upper strength without soreness"),
        e("3 × 8", "Pitcher Row", "Posterior shoulder durability", V.pitchrow),
        e("3 × 10/side", "Crossover Banded Pallof Press", "Fast, clean trunk stability", V.pallof),
        e("2 × 3/side", "Med ball rotational throws (light)", "Low volume, crisp intent only; no jumping volume before the Tue game")
      ]},
      { id: "wed", title: "Wed · Midweek arm & leg flush", items: [
        e("1 round", "Jaeger Band Series + Wrist Weights", "Blood flow and cuff endurance between Tue and Thu games", V.jb),
        e("2 × 10", "Reverse Throws + Band Halo", "Low arm speed only; pair with World's Greatest Stretch", V.rev)
      ]}
    ]
  };

  var CAYNAN = {
    id: "caynan", name: "Caynan", accent: "caynan",
    tagline: "Rend Lake baseball · starts Mon 12/21",
    cardMeta: "Starts Mon 12/21 · Baseball",
    stats: [
      { value: "12/21", label: "Start date", detail: "Mon · Rend Lake JUCO" },
      { value: "7.22 → 6.99", label: "60-yd goal", detail: "INF 91 · EV 100.5 → 105" },
      { value: "Monitor", label: "Knee flag", detail: "Elbow & shoulder clear", warn: true }
    ],
    note: { lead: "Knee monitor & throwing rules", text: "Knee is on monitor: keep depth drops low and eccentric split squats controlled; swap deep knee-dominant work to trap bar RDL or reverse sled drag if anterior knee soreness appears. On VertiMax (12/21–1/8 only), use light resistance and resist-and-run starts or rotational turns, not repeated maximal jumps. From 1/11 on, use weights, med balls, bands, and field sprints instead. Per Driveline 16-Week rules, always warm up to throw (never throw to warm up) and never stack extra velocity work on top of game innings." },
    controls: [
      { id: "phase", label: "Phase", options: [["pre", "Preseason (12/21–1/28)"], ["feb", "Feb Series (1/29–2/26)"], ["conf", "Conference (3/4–4/30)"]] }
    ],
    subControls: function (s) {
      return s.phase === "pre" ? [{ id: "pre", label: "Preseason weeks", options: [["vm", "Weeks 1–3 · 12/21–1/8 (VertiMax)"], ["later", "Weeks 4–6 · 1/11–1/28"]] }] : [];
    },
    view: function (s) {
      if (s.phase === "feb") return Object.assign({ heading: "Phase 2 week · Feb weekend series (1/29–2/26)" }, CAY_FEB);
      if (s.phase === "conf") return Object.assign({ heading: "Phase 3 week · Conference grind (3/4–4/30)" }, CAY_CONF);
      var vm = s.pre !== "later";
      return Object.assign(cayPre(vm), {
        heading: vm ? "Phase 1 · Weeks 1–3 with VertiMax (12/21–1/8)" : "Phase 1 · Weeks 4–6, no VertiMax (1/11–1/28)",
        weekCaption: "Summers Method Golden Spikes + Speed System + Driveline On-Ramp"
      });
    },
    schedule: { title: "Rend Lake 2027 schedule", columns: ["Date", "Opponent", "Format"], rows: REND_LAKE }
  };

  // ---------------- MICAH ----------------
  function micBB(vm) {
    return {
      key: "micah-bb-" + (vm ? "vm" : "later"),
      week: {
        columns: ["Day", "Session", "Goal"],
        rows: [
          vm ? ["Mon", "VertiMax Micro-Bounce Primer (25–30 min)", "CNS wake-up, zero soreness for Tue"]
             : ["Mon", "Micro-Bounce Primer (25–30 min)", "CNS wake-up, zero soreness for Tue"],
          ["Tue", "Game day", "5-min ankle/hip prep + dunk warm-up"],
          vm ? ["Wed", "VertiMax Explosive Power & Dunking (35–40 min)", "Main contrast block + fast lift"]
             : ["Wed", "Explosive Power & Dunking (35–40 min)", "Main reactive bounce + fast lift"],
          ["Thu", "Tendon Care & Mobility (20 min)", "Knee/ankle armor before Fri–Sat"],
          ["Fri", "Game day", "Compete"],
          ["Sat", "Game day", "Compete"],
          ["Sun", "Full rest", "Sleep, eat, recover"]
        ]
      },
      days: [
        { id: "mon", title: vm ? "Mon · VertiMax Micro-Bounce Primer (25–30 min, 1/4 only)" : "Mon · Micro-Bounce Primer (25–30 min, from 1/11)", items: [
          e("2 × 15 s", "Dumbbell Pogos", "Light DBs or bodyweight; stiff ankles, fast floor contact", V.pogos),
          vm ? e("3 × 3", "Contrast: light fast trap bar jump → VertiMax waist-belt jump → rim touch", "1 round = 3 fast trap bar reps (30–40%), 3 resisted VertiMax jumps, 1 unloaded max-intent rim touch; 2 min rest")
             : e("3 × 3", "Contrast: light fast trap bar jump → box jump → rim touch", "1 round = 3 fast trap bar reps (30–40%), 3 box jumps, 1 unloaded max-intent rim touch; 2 min rest"),
          vm ? e("3 × 10 yd", "VertiMax resisted first-step drives", "Light resistance, explode into the first steps; full walk-back rest")
             : e("3 × 10 yd", "Band-resisted first-step drives", "Partner-held band at the waist, light tension; explode into the first steps, full walk-back rest"),
          e("3 × 8", "Neutral-Grip Pull-Ups or Inverted Rows", "Upper-body balance with zero leg fatigue"),
          e("2 × 30 s", "Isometric Split Squat Hold", "Calms patellar tendons before Tuesday's game")
        ]},
        { id: "wed", title: vm ? "Wed · VertiMax Main Dunking Power Session (35–40 min, 1/6 only)" : "Wed · Main Dunking Power Session (35–40 min, from 1/13)", items: [
          e("2 × 10 s", "Single-Leg Line Hops", "Reactive foot stiffness and quick spring", V.slline),
          e("3 × 4", "Rear-Foot Elevated Hurdle Hops", "Low hurdle, instant bounce off the floor", V.rfe),
          vm ? e("3 × 3", "VertiMax waist-belt vertical jumps", "Light-to-moderate resistance, jump straight up and land soft")
             : e("3 × 3", "Countermovement vertical jumps or box jumps", "Bodyweight, jump straight up and land soft; step down off the box"),
          vm ? e("3 × 2/side", "VertiMax 1-step and 2-step approach jumps", "Resisted approach into a max jump; full rest between reps")
             : e("3 × 2/side", "1-step and 2-step approach rim touches", "Bodyweight max approach jump; full rest between reps"),
          vm ? e("3 × 3", "Contrast: DB jump squat → VertiMax jump → unloaded rim touch", "Light DB, 3 fast reps, then 2 resisted jumps, then 1 max rim touch")
             : e("3 × 3", "Contrast: DB jump squat → box jump → unloaded rim touch", "Light DB, 3 fast reps, then 2 box jumps, then 1 max rim touch"),
          e("4 × 4", "Fast Trap Bar Deadlift", "Light-to-moderate load, explosive intent (3+ reps in reserve)"),
          e("3 × 6", "Overhead Med Ball Toss for Height", "Triple-extension power without heavy knee pounding", V.ohtoss),
          e("3 × 8", "DB Bench Press + Nordic Curl (2 × 5)", "Fast upper press + hamstring braking strength")
        ]},
        { id: "thu", title: "Thu · Tendon Care & Flush (20 min)", items: [
          e("3 × 30 s", "Spanish Squat or Wall Sit ISO", "Analgesic patellar tendon load before Fri/Sat back-to-back"),
          e("2 × 10", "World's Greatest Stretch", "Hips, ankles, and thoracic spine", V.wgs),
          e("3 × 12", "Band Pull-Aparts + Tibialis/Calf Raises", "Posture and landing durability", V.tib)
        ]}
      ]
    };
  }

  var MIC_FLIP = {
    key: "micah-flip",
    heading: "March baseball flip · Starting Mon 3/1",
    weekCaption: "Driveline Arm Care + Summers Method Speed System & Exit Velo foundations",
    intro: "Keep Micah's explosive basketball bounce while ramping throwing tissue safely and shifting toward linear speed, rotational power, and bat speed.",
    week: {
      columns: ["Day", "Training block", "Arm care"],
      rows: [
        ["Mon", "Lower explosive lift + pogos + box jumps", "DL Arm Care On-Ramp + catch to 90 ft"],
        ["Tue", "Band-resisted base-stealing starts + upper power", "J-Bands + light catch"],
        ["Wed", "Rotational mobility + core", "Wrist Weights + Reverse Throws"],
        ["Thu", "Exit velo med-ball + band hip-turn power", "Pivot Pickoffs + Roll-In Throws"],
        ["Fri", "Full-body power + band infield first-step bursts", "J-Bands + recovery flush"],
        ["Sat–Sun", "Practice / scrimmage · Sun full rest", "Sun no throw"]
      ]
    },
    days: [
      { id: "blocks", title: "Key baseball transition blocks", items: [
        e("Arm care", "Jaeger Band Series + Wrist Weights", "Mandatory before every throwing session as arm volume ramps up", V.jb),
        e("Throwing", "Light Catch to 90 ft + Reverse Throws", "Pair with Pivot Pickoffs and Roll-In Throws twice weekly", V.catch90),
        e("Speed", "A/B Skips + Half-Kneeling Starts + 60-Yd Build-Ups", "Converts vertical basketball spring into horizontal base-running speed", V.build60),
        e("Tue", "Band-resisted 10-yd base-stealing starts (4 × 1) → unloaded start (2 × 1)", "Partner-held band, light tension; crossover or lead-step start toward first base, full rest"),
        e("Fri", "Band-resisted infield first-step bursts (3 × 2, left and right)", "Band at the waist, react and break to a side; low volume so his bounce stays"),
        e("Rotation", "Kneeling 3-Way Slam + Med Ball Piston Press", "Builds rotational power for exit velocity alongside fast Trap Bar DL (4 × 4)", V.slam),
        e("Thu", "Band rotational hip-turn power (3 × 5/side) → unloaded bat swings", "Light band tension, turn from the hips fast, then 3 free swings for contrast"),
        e("Mon", "Box jumps (3 × 3)", "Keeps his dunking bounce while the baseball work ramps up")
      ]}
    ]
  };

  var MICAH = {
    id: "micah", name: "Micah", accent: "micah",
    tagline: "Basketball bounce → March baseball · starts Mon 1/4",
    cardMeta: "Starts Mon 1/4 · Basketball",
    stats: [
      { value: "1/4", label: "Start date", detail: "Off 12/19–1/3" },
      { value: "Bounce", label: "Training style", detail: "Light weights + explosive" },
      { value: "3/1", label: "Baseball flip", detail: "After 47th District" }
    ],
    note: { lead: "Fresh legs come first", text: "Take the full two weeks off through 1/3. Once Somerset High games resume on 1/4, never grind heavy leg lifts within 48 hours of Tue/Fri/Sat games. Keep every jump and lift light, fast, and crisp—end a set the moment bounce or bar speed slows down. VertiMax is only available for his first week back (1/4–1/8), on Mon 1/4 and Wed 1/6 at light-to-moderate resistance. From 1/11 on, use light weights, bands, and box or bodyweight dunking plyos." },
    controls: [
      { id: "phase", label: "Season", options: [["bb", "Basketball Bounce (1/4–2/25)"], ["flip", "March Baseball Flip (3/1+)"]] }
    ],
    subControls: function (s) {
      return s.phase === "bb" ? [{ id: "wk", label: "Basketball weeks", options: [["vm", "First week · 1/4–1/8 (VertiMax)"], ["later", "From 1/11 · no VertiMax"]] }] : [];
    },
    view: function (s) {
      if (s.phase === "flip") return MIC_FLIP;
      return Object.assign(micBB(s.wk !== "later"), { heading: "The week · Built around Tue / Fri / Sat games" });
    },
    schedule: { title: "Somerset High basketball schedule (1/4–2/25)", columns: ["Date", "Matchup", "Time / Notes"], rows: SOMERSET, onlyPhase: "bb" }
  };

  window.FAMILY_DATA = { order: ["ryan", "caynan", "micah"], athletes: { ryan: RYAN, caynan: CAYNAN, micah: MICAH }, videos: V };
})();
