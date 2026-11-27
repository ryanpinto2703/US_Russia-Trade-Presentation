Chart.defaults.color = "#D4DEE8";
  Chart.defaults.borderColor = "rgba(243,239,234,0.09)";
  Chart.defaults.font.family = "'DM Sans', system-ui, sans-serif";
  Chart.defaults.font.size = window.matchMedia("(max-width: 600px)").matches ? 14 : 20;

  const YEARS = ["2021", "2022", "2023", "2024", "2025"];
  const EXP = [6.388, 1.656, 0.597, 0.528, 0.583];
  const IMP = [29.638, 14.437, 4.571, 3.008, 3.777];
  const TOT = EXP.map((v, i) => v + IMP[i]);

  const EVENTS = [
    { label: "1972", title: "Pepsi–Soviet barter agreement",
      text: "PepsiCo exchanged concentrate for Stolichnaya vodka under a Soviet barter agreement; the ruble was not freely convertible. Pepsi-Cola production and sales in the USSR began in 1974.",
      src: "<a href='https://www.history.com/articles/pepsi-navy-soviet-submarines' target='_blank' rel='noopener'>PepsiCo company history</a>." },
    { label: "2012", title: "Russia joins the WTO",
      text: "Russia became a WTO member in August. The United States extended Permanent Normal Trade Relations in December; the two countries then applied the WTO agreement to each other.",
      src: "<a href='https://ustr.gov/about-us/policy-offices/press-office/press-releases/2012/december/amb-kirk-statement-jvpntr' target='_blank' rel='noopener'>USTR, December 2012</a>." },
    { label: "2014", title: "Ukraine-related sanctions begin",
      text: "The United States authorized targeted sanctions on individuals and entities in response to actions undermining Ukraine’s sovereignty and territorial integrity.",
      src: "<a href='https://obamawhitehouse.archives.gov/the-press-office/2014/03/06/statement-president-ukraine' target='_blank' rel='noopener'>White House, March 6, 2014</a>." },
    { label: "Feb 2022", title: "BIS export controls",
      text: "New controls covered items including semiconductors, computers, telecommunications equipment, lasers, and sensors. Many required licenses and covered applications were generally subject to a policy of denial.",
      src: "<a href='https://www.bis.gov/press-release/commerce-implements-sweeping-restrictions-exports-russia-response-further-invasion-ukraine' target='_blank' rel='noopener'>BIS, February 24, 2022</a>." },
    { label: "Mar 2022", title: "Executive Order 14066",
      text: "Banned imports of Russian crude oil, petroleum products, LNG, coal, and coal products, and barred new US investment in Russia's energy sector.",
      src: "<a href='https://www.federalregister.gov/documents/2022/03/10/2022-05232/prohibiting-certain-imports-and-new-investments-with-respect-to-continued-russian-federation-efforts' target='_blank' rel='noopener'>Executive Order 14066</a>." },
    { label: "May 2024", title: "Uranium import ban signed",
      text: "The Prohibiting Russian Uranium Imports Act was signed into law on May 13, 2024.",
      src: "Public Law 118-62; Energy.gov (May 14, 2024)." },
    { label: "Aug 2024", title: "Uranium ban takes effect",
      text: "The Act prohibits specified Russian-origin unirradiated LEU and natural uranium imports, with statutory exceptions and conditional waivers.",
      src: "<a href='https://www.nrc.gov/regulations-legislation/fact-sheets-brochures/backgrounder-on-uranium-import-ban' target='_blank' rel='noopener'>NRC backgrounder</a>." },
    { label: "Jan 2028", title: "Waiver deadline",
      text: "Any waiver issued under the Act must terminate no later than January 1, 2028.",
      src: "<a href='https://www.congress.gov/118/plaws/publ62/PLAW-118publ62.pdf' target='_blank' rel='noopener'>Public Law 118-62</a>." }
  ];

  const tlBtns = document.getElementById("tlBtns");
  const tlDetail = document.getElementById("tlDetail");
  function showEvent(i) {
    const e = EVENTS[i];
    tlDetail.classList.remove("detail-anim");
    void tlDetail.offsetWidth;
    tlDetail.classList.add("detail-anim");
    tlDetail.innerHTML = `<h4>${e.label} · ${e.title}</h4><p>${e.text}</p><p class="foot" style="margin-top:0.5em;">Source: ${e.src}</p>`;
    [...tlBtns.children].forEach((b, j) => b.classList.toggle("on", j === i));
  }
  EVENTS.forEach((e, i) => {
    const b = document.createElement("button");
    b.className = "btn";
    b.textContent = e.label;
    b.addEventListener("click", () => showEvent(i));
    tlBtns.appendChild(b);
  });
  showEvent(0);

  const SERIES = {
    imp: { label: "US imports from Russia", data: IMP, color: "#E05A47" },
    exp: { label: "US exports to Russia", data: EXP, color: "#5B9BD5" },
    tot: { label: "Total goods trade", data: TOT, color: "#E5A93C" }
  };
  let activeSeriesKey = "imp";

  const tradeChart = new Chart(document.getElementById("tradeChart"), {
    type: "bar",
    data: {
      labels: YEARS,
      datasets: [{
        label: SERIES.imp.label,
        data: SERIES.imp.data,
        backgroundColor: YEARS.map(() => SERIES.imp.color),
        borderRadius: 6
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      animation: { duration: 400 },
      plugins: {
        legend: { display: false },
        tooltip: { callbacks: { label: c => ` $${c.parsed.y.toFixed(2)}B` } }
      },
      scales: {
        y: {
          beginAtZero: true,
          title: { display: true, text: "USD billions (nominal)" },
          grid: { color: "rgba(243,239,234,0.08)" }
        },
        x: { grid: { display: false } }
      }
    }
  });

  // Year evolution scrubber (1972 -> 2025)
  const EVO_STOPS = [
    { year: "1972", highlightIndex: null, note: "Pepsi–Stolichnaya barter begins during the Cold War; non-convertible ruble prevents standard currency settlement." },
    { year: "1991", highlightIndex: null, note: "Dissolution of the USSR shifts bilateral relations to the Russian Federation and opens new market channels." },
    { year: "2012", highlightIndex: null, note: "Russia joins the WTO; after U.S. Permanent Normal Trade Relations took effect, the WTO agreement applied between the two countries." },
    { year: "2021", highlightIndex: 0, note: "Pre-2022 controls goods peak at $36.03B ($29.64B imports from Russia, $6.39B U.S. exports)." },
    { year: "2022", highlightIndex: 1, note: "Goods trade totaled $16.09B in 2022, including January–February before the full-scale invasion; this annual change is not a clean estimate of policy effects." },
    { year: "2024", highlightIndex: 3, note: "Goods trade reaches $3.54B ($3.01B imports, $0.53B exports) as the uranium import ban takes effect in August." },
    { year: "2025", highlightIndex: 4, note: "Total goods trade at $4.36B (~88% below 2021), up 23.3% from 2024, a partial rise from a low base." }
  ];

  const evoSlider = document.getElementById("evoSlider");
  const evoYear = document.getElementById("evoYear");
  const evoNote = document.getElementById("evoNote");

  const statTotalLabel = document.getElementById("statTotalLabel");
  const statTotalValue = document.getElementById("statTotalValue");
  const statTotalNote = document.getElementById("statTotalNote");
  const statBaseLabel = document.getElementById("statBaseLabel");
  const statBaseValue = document.getElementById("statBaseValue");
  const statBaseNote = document.getElementById("statBaseNote");
  const statPriorLabel = document.getElementById("statPriorLabel");
  const statPriorValue = document.getElementById("statPriorValue");
  const statPriorNote = document.getElementById("statPriorNote");

  function formatBillions(value) { return `$${value.toFixed(2)}B`; }
  function formatChange(value) {
    const sign = value > 0 ? "+" : value < 0 ? "−" : "";
    return `${sign}${Math.abs(value).toFixed(1)}%`;
  }
  function syncTradeStats(stop) {
    const i = stop.highlightIndex;
    if (i === null) {
      statTotalLabel.textContent = `${stop.year} historical milestone`;
      statTotalValue.textContent = "—";
      statTotalNote.textContent = "Annual values not shown here";
      statBaseLabel.textContent = "Change vs 2021";
      statBaseValue.textContent = "—";
      statBaseNote.textContent = "No annual comparison for this stop";
      statPriorLabel.textContent = "Change vs prior year";
      statPriorValue.textContent = "—";
      statPriorNote.textContent = "No annual comparison for this stop";
      return;
    }

    const year = YEARS[i];
    const total = TOT[i];
    const baseline = TOT[0];
    statTotalLabel.textContent = `${year} total goods trade`;
    statTotalValue.textContent = formatBillions(total);
    statTotalNote.textContent = "Selected year · nominal USD";

    statBaseLabel.textContent = year === "2021" ? "2021 baseline" : "Change vs 2021";
    statBaseValue.textContent = year === "2021" ? "Baseline" : formatChange((total / baseline - 1) * 100);
    statBaseNote.textContent = `2021 total: ${formatBillions(baseline)}`;

    if (i === 0) {
      statPriorLabel.textContent = "Change vs prior year";
      statPriorValue.textContent = "—";
      statPriorNote.textContent = "Comparison starts with 2021";
    } else {
      const priorYear = YEARS[i - 1];
      const priorTotal = TOT[i - 1];
      statPriorLabel.textContent = `Change vs ${priorYear}`;
      statPriorValue.textContent = formatChange((total / priorTotal - 1) * 100);
      statPriorNote.textContent = `${priorYear} total: ${formatBillions(priorTotal)}`;
    }
  }

  function syncTradeScrubber() {
    const stop = EVO_STOPS[Number(evoSlider.value)];
    evoYear.textContent = stop.year;
    evoNote.textContent = stop.note;
    syncTradeStats(stop);
    const baseColor = SERIES[activeSeriesKey].color;
    tradeChart.data.datasets[0].backgroundColor = YEARS.map((_, idx) => {
      if (stop.highlightIndex === null) return baseColor;
      return idx === stop.highlightIndex ? "#E5A93C" : "rgba(243,239,234,0.22)";
    });
    tradeChart.update();
  }

  document.querySelectorAll("[data-series]").forEach(btn => {
    btn.addEventListener("click", () => {
      activeSeriesKey = btn.dataset.series;
      const s = SERIES[activeSeriesKey];
      document.querySelectorAll("[data-series]").forEach(b => b.classList.remove("on"));
      btn.classList.add("on");
      tradeChart.data.datasets[0].label = s.label;
      tradeChart.data.datasets[0].data = s.data;
      syncTradeScrubber();
    });
  });

  evoSlider.addEventListener("input", syncTradeScrubber);
  syncTradeScrubber();

  // Uranium waiver scrubber
  const uSlider = document.getElementById("uSlider");
  const uDate = document.getElementById("uDate");
  const uStatus = document.getElementById("uStatus");
  const p1 = document.getElementById("p1");
  const p2 = document.getElementById("p2");
  const p3 = document.getElementById("p3");
  const BAN = new Date(2024, 7, 11);
  const DEADLINE = new Date(2028, 0, 1);

  function updateUranium() {
    const idx = Number(uSlider.value);
    const d = new Date(2024, idx, 15);
    uDate.textContent = d.toLocaleDateString("en-US", { month: "short", year: "numeric" });
    p1.classList.remove("active");
    p2.classList.remove("active");
    p3.classList.remove("active");
    if (d < BAN) {
      uStatus.textContent = "Before the ban: Russian LEU imports are still permitted.";
      p1.classList.add("active");
    } else if (d < DEADLINE) {
      uStatus.textContent = "Ban in effect. Waivers possible under statutory conditions.";
      p2.classList.add("active");
    } else {
      uStatus.textContent = "Waiver authority has ended (after Jan 1, 2028).";
      p3.classList.add("active");
    }
  }
  uSlider.addEventListener("input", updateUranium);
  updateUranium();

  // Replacement supply model
  const $ = id => document.getElementById(id);
  const modelChart = new Chart($("modelChart"), {
    type: "line",
    data: {
      labels: Array.from({ length: 10 }, (_, i) => String(2021 + i)),
      datasets: [
        { label: "Direct imports from Russia (% of 2021)", data: [], borderColor: "#E05A47", backgroundColor: "#E05A47", tension: 0.25, borderWidth: 3 },
        { label: "Via third countries (% of 2021)", data: [], borderColor: "#E5A93C", backgroundColor: "#E5A93C", borderDash: [6, 4], tension: 0.25, borderWidth: 2.5 },
        { label: "Replacement supply (% of 2021)", data: [], borderColor: "#5B9BD5", backgroundColor: "#5B9BD5", tension: 0.25, borderWidth: 3 },
        { label: "Unmet demand (% of 2021)", data: [], borderColor: "#6BBF8A", backgroundColor: "#6BBF8A", tension: 0.25, borderWidth: 2.5 }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      animation: { duration: 280 },
      plugins: { legend: { position: "bottom", labels: { boxWidth: 12 } } },
      scales: {
        y: { title: { display: true, text: "Volume Index (2021 = 100)" }, grid: { color: "rgba(243,239,234,0.08)" } },
        x: { grid: { display: false } }
      }
    }
  });

  function runModel() {
    const start = Number($("sStart").value);
    const ban = Number($("sBan").value);
    const leakPct = Number($("sLeak").value);
    const speedPct = Number($("sSpeed").value);
    const fric = Number($("sFric").value);
    const waiverOn = Number($("sWaiver").value) === 1;
    const exempt = Number($("sExempt").value);
    const premium = 30, scarcity = 0.8;
    const speed = (speedPct / 100) * (1 - 0.7 * fric);

    let R = 0;
    const rows = [];
    for (let y = 2021; y <= 2030; y++) {
      let direct = 100, leak = 0, U = 0, price = 100;
      if (y < start) {
        R = 0;
      } else {
        const e = (waiverOn && y >= 2024 && y <= 2027) ? exempt / 100 : 0;
        const blocked = ban * (1 - e);
        direct = (100 - ban) + ban * e;
        leak = leakPct / 100 * blocked;
        const target = blocked - leak;
        R = R + speed * (target - R);
        U = Math.max(target - R, 0);
        price = 100 + (premium / 100) * R + scarcity * U;
      }
      rows.push({ y, direct, leak, R, U, price });
    }

    modelChart.data.datasets[0].data = rows.map(r => +r.direct.toFixed(2));
    modelChart.data.datasets[1].data = rows.map(r => +r.leak.toFixed(2));
    modelChart.data.datasets[2].data = rows.map(r => +r.R.toFixed(2));
    modelChart.data.datasets[3].data = rows.map(r => +r.U.toFixed(2));
    modelChart.update();

    const last = rows[rows.length - 1];
    const post = rows.filter(r => r.y >= start);
    const avgPrice = post.reduce((s, r) => s + r.price, 0) / post.length;
    $("mDirect").textContent = last.direct.toFixed(1) + "%";
    $("mReach").textContent = (last.direct + last.leak).toFixed(1) + "%";
    $("mUnmet").textContent = last.U.toFixed(1) + "%";
    $("mPrice").textContent = avgPrice.toFixed(1);

    $("vStart").textContent = start;
    $("vBan").textContent = ban + "%";
    $("vLeak").textContent = leakPct + "%";
    $("vSpeed").textContent = speedPct + "% / yr";
    $("vFric").textContent = fric.toFixed(1) + " / 1.0";
    $("vWaiver").textContent = waiverOn ? "On" : "Off";
    $("vExempt").textContent = exempt + "%";
  }

  function setPreset(vals, activeId) {
    $("sStart").value = vals.start;
    $("sBan").value = vals.ban;
    $("sLeak").value = vals.leak;
    $("sSpeed").value = vals.speed;
    $("sFric").value = vals.fric;
    $("sWaiver").value = vals.waiver;
    $("sExempt").value = vals.exempt;
    ["preBase", "preFast", "preLeak"].forEach(id => $(id).classList.toggle("on", id === activeId));
    runModel();
  }

  $("preBase").addEventListener("click", () => setPreset({ start: 2022, ban: 60, leak: 20, speed: 30, fric: 0.0, waiver: 1, exempt: 15 }, "preBase"));
  $("preFast").addEventListener("click", () => setPreset({ start: 2022, ban: 75, leak: 10, speed: 65, fric: 0.1, waiver: 1, exempt: 10 }, "preFast"));
  $("preLeak").addEventListener("click", () => setPreset({ start: 2022, ban: 80, leak: 45, speed: 20, fric: 0.8, waiver: 0, exempt: 0 }, "preLeak"));

  ["sStart","sBan","sLeak","sSpeed","sFric","sWaiver","sExempt"].forEach(id =>
    $(id).addEventListener("input", () => {
      ["preBase", "preFast", "preLeak"].forEach(b => $(b).classList.remove("on"));
      runModel();
    }));
  runModel();

  const votes = [0, 0, 0];
  function renderVotes() {
    const total = votes.reduce((a, b) => a + b, 0);
    votes.forEach((v, idx) => {
      $("vc" + idx).textContent = v;
      $("vb" + idx).style.width = total ? ((v / total) * 100).toFixed(1) + "%" : "0%";
    });
  }
  document.querySelectorAll("[data-vote]").forEach(btn => {
    btn.addEventListener("click", () => {
      votes[Number(btn.dataset.vote)] += 1;
      renderVotes();
    });
  });
  $("resetVotes").addEventListener("click", () => {
    votes[0] = votes[1] = votes[2] = 0;
    renderVotes();
  });

  // Dynamic slide background switcher
  const BG_MAP = {
    coldwar: "bgColdWar",
    trade: "bgTrade",
    rupture: "bgRupture",
    synthesis: "bgSynthesis"
  };

  function updateSlideBackdrop(slideEl) {
    const mode = (slideEl && slideEl.dataset.bg) || "coldwar";
    Object.entries(BG_MAP).forEach(([key, elId]) => {
      document.getElementById(elId).classList.toggle("active", key === mode);
    });
    document.body.className = "mode-" + mode;
  }

  Reveal.initialize({
    hash: true,
    embedded: false,
    width: window.innerWidth,
    height: window.innerHeight,
    margin: 0,
    minScale: 1,
    maxScale: 1,
    center: false,
    transition: "fade",
    backgroundTransition: "none",
    plugins: [RevealNotes]
  });

  function handleSlideChange(event) {
    updateSlideBackdrop(event.currentSlide);
    Reveal.configure({ width: window.innerWidth, height: window.innerHeight });
    tradeChart.resize();
    modelChart.resize();
  }

  Reveal.on("ready", e => updateSlideBackdrop(e.currentSlide));
  Reveal.on("slidechanged", handleSlideChange);
  window.addEventListener("resize", () => {
    Reveal.configure({ width: window.innerWidth, height: window.innerHeight });
    Chart.defaults.font.size = window.matchMedia("(max-width: 600px)").matches ? 14 : 20;
    tradeChart.resize();
    modelChart.resize();
    tradeChart.update("none");
    modelChart.update("none");
  });
