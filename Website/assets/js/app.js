(() => {
  "use strict";

  /* ---------- Data ---------- */
  const FAQS = [
    { q: "What is CHONK?", a: "CHONK is a Token-Gated Access token on Solana, built by SpotSafeCapital. Holding it unlocks access to professional Elliott Wave research, trading education, market updates, and a private VIP community." },
    { q: "Why is CHONK a Token-Gated Access Token?", a: "Instead of paying a recurring subscription for premium research and community access, you simply hold CHONK. You keep ownership of your tokens rather than making payments that can't be recovered." },
    { q: "Why do I need to hold 500,000 CHONK?", a: "500,000 CHONK is the qualifying threshold for VIP access. The required amount may be adjusted over time as the ecosystem evolves, to keep access fair and sustainable." },
    { q: "How do I verify my wallet?", a: "After acquiring and holding the required balance, you submit the VIP Verification Form with your wallet details. The team then manually confirms your holdings before granting access." },
    { q: "Why is verification manual?", a: "Wallet verification is currently processed manually to ensure accurate holder validation. Automated verification is planned for a future ecosystem update." },
    { q: "Where is research published?", a: "Professional Elliott Wave research is published daily through SpotSafeCapital on Binance Square and X. This website is the permanent information hub for the ecosystem." },
    { q: "How do I unlock VIP?", a: "Buy CHONK on a DEX, hold at least 500,000 CHONK in a self-custody wallet, then submit the VIP Verification Form. Once your wallet is manually verified, VIP access is activated." },
    { q: "Why use CHONK instead of a subscription?", a: "A subscription requires ongoing payments that stop delivering value the moment you cancel. Holding CHONK unlocks the same premium access while you continue to own your tokens." },
    { q: "Is liquidity locked?", a: "Yes. Liquidity is locked, and locked-allocation evidence for team, marketing, CEX, and community reserves is published in the Tokenomics section." },
    { q: "What blockchain is CHONK built on?", a: "CHONK is built natively on Solana, taking advantage of its speed and low transaction fees." }
  ];

  const TOKENOMICS = [
    { label: "Community Launch", pct: 30, color: "#fbbf24" },
    { label: "Community Reserve", pct: 25, color: "#3d78f7" },
    { label: "Liquidity", pct: 24, color: "#f59e0b" },
    { label: "Marketing", pct: 10, color: "#2a5cd6" },
    { label: "CEX Reserve", pct: 6, color: "#1e46ab" },
    { label: "Team", pct: 5, color: "#5b6377" }
  ];

  const LEGAL_DOCS = {
    privacy: {
      title: "Privacy Policy",
      body: `
        <p>This Privacy Policy explains what information the $CHONK website collects and how it is used. $CHONK is a community-run utility token project on Solana; it is not a registered company or financial institution.</p>
        <h4>Information We Collect</h4>
        <ul>
          <li><strong>Wallet address</strong> — submitted voluntarily during wallet verification to confirm CHONK holdings for VIP access.</li>
          <li><strong>Contact details</strong> — if you submit the "Unlock VIP Access" form, the information you enter (e.g. email or handle) is received via the form provider.</li>
          <li><strong>Basic usage data</strong> — standard technical data (browser type, approximate region) that may be logged by our hosting provider and by embedded third-party tools like the DexScreener price chart and Google Fonts.</li>
        </ul>
        <h4>How We Use It</h4>
        <p>Information is used only to verify VIP eligibility, respond to inquiries, and maintain the site. We do not sell personal data to third parties.</p>
        <h4>Third-Party Services</h4>
        <p>Embedded content (DexScreener, Google Fonts) and linked platforms (Binance, X, Discord) operate under their own privacy policies, which we do not control.</p>
        <h4>Your Choices</h4>
        <p>You can request that any contact information you've submitted be deleted by reaching out through our official public profiles.</p>
        <h4>Children</h4>
        <p>This site is not directed at, and should not be used by, anyone under the age required by their local law to hold or trade cryptocurrency.</p>
        <p class="modal-note">This is a general-purpose template, not legal advice. SpotSafeCapital / the CHONK project should have this reviewed by a qualified lawyer before relying on it.</p>
      `
    },
    terms: {
      title: "Terms of Service",
      body: `
        <p>By accessing or using this website, you agree to the following terms. If you do not agree, please do not use the site.</p>
        <h4>Nature of the Project</h4>
        <p>$CHONK is a utility token on the Solana blockchain. Holding CHONK may grant access to research content and a private community; it is not a share, security, deposit, or investment contract, and it does not represent ownership in any company.</p>
        <h4>No Financial Advice</h4>
        <p>Nothing on this site — including Elliott Wave analysis, trade setups, or market commentary — constitutes financial, investment, legal, or tax advice. All content reflects opinion and analysis, not guarantees of outcome.</p>
        <h4>Eligibility</h4>
        <p>You are responsible for confirming that acquiring, holding, or trading cryptocurrency is lawful in your jurisdiction before using this site or any linked exchange/DEX.</p>
        <h4>VIP Community</h4>
        <p>Access to the private VIP community is conditional on meeting the published holding requirement, which may change over time, and on following community conduct rules. Access may be revoked for abusive behavior or violation of these terms.</p>
        <h4>Intellectual Property</h4>
        <p>Site content, branding, and published analysis belong to the CHONK project / SpotSafeCapital and may not be reproduced for commercial use without permission.</p>
        <h4>Limitation of Liability</h4>
        <p>The site and its content are provided "as is," without warranties of any kind. To the fullest extent permitted by law, the project and its founder are not liable for losses arising from your use of the site or your trading decisions.</p>
        <h4>Changes</h4>
        <p>These terms may be updated periodically; continued use of the site after changes constitutes acceptance of the revised terms.</p>
        <p class="modal-note">This is a general-purpose template, not legal advice. SpotSafeCapital / the CHONK project should have this reviewed by a qualified lawyer before relying on it.</p>
      `
    },
    risk: {
      title: "Risk Disclosure",
      body: `
        <p>Cryptocurrency involves significant risk. Please read this disclosure carefully before acquiring, holding, or trading $CHONK.</p>
        <h4>Volatility &amp; Loss of Value</h4>
        <p>Cryptocurrency prices, including $CHONK, can be extremely volatile. You could lose some or all of the value of your holdings, including your full principal.</p>
        <h4>No Guaranteed Returns</h4>
        <p>Holding CHONK grants access to research and community content — it does not promise, guarantee, or imply any financial return, profit, or trading result.</p>
        <h4>Analysis Is Opinion, Not Certainty</h4>
        <p>Elliott Wave counts, Fibonacci levels, and trade setups shared by SpotSafeCapital reflect one analytical framework and personal judgment. Wave counts can be invalidated, and past analysis accuracy does not predict future results.</p>
        <h4>Liquidity &amp; Market Risk</h4>
        <p>Trading pairs for CHONK may have limited liquidity, which can cause significant price slippage. Locked-liquidity and locked-allocation evidence is published for transparency but does not eliminate market risk.</p>
        <h4>Smart Contract &amp; Platform Risk</h4>
        <p>Interacting with wallets, DEXs, and the Solana network carries inherent technical risk, including but not limited to bugs, exploits, and network outages, none of which are within the project's control.</p>
        <h4>Regulatory Risk</h4>
        <p>The regulatory treatment of utility tokens varies by jurisdiction and may change. It is your responsibility to understand and comply with local laws.</p>
        <h4>Do Your Own Research</h4>
        <p>Only commit funds you can afford to lose, and consider speaking with an independent, qualified financial advisor before making any decision related to cryptocurrency.</p>
        <p class="modal-note">This is a general-purpose template, not legal or financial advice. SpotSafeCapital / the CHONK project should have this reviewed by a qualified professional before relying on it.</p>
      `
    }
  };

  /* ---------- Navbar ---------- */
  const navInner = document.getElementById("navInner");
  const backToTop = document.getElementById("backToTop");

  function onScroll() {
    const scrolled = window.scrollY > 24;
    navInner.classList.toggle("scrolled", scrolled);
    backToTop.classList.toggle("visible", window.scrollY > 600);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  /* ---------- Mobile menu ---------- */
  const menuBtn = document.getElementById("menuBtn");
  const mobileMenu = document.getElementById("mobileMenu");
  const bar1 = document.getElementById("bar1");
  const bar2 = document.getElementById("bar2");
  const bar3 = document.getElementById("bar3");

  let menuOpen = false;
  function setMenu(open) {
    menuOpen = open;
    mobileMenu.classList.toggle("hidden", !open);
    menuBtn.setAttribute("aria-expanded", String(open));
    bar1.style.transform = open ? "translateY(6px) rotate(45deg)" : "";
    bar2.style.opacity = open ? "0" : "1";
    bar3.style.transform = open ? "translateY(-6px) rotate(-45deg)" : "";
  }
  menuBtn.addEventListener("click", () => setMenu(!menuOpen));
  mobileMenu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setMenu(false)));

  /* ---------- Smooth scroll for in-page anchors ---------- */
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (e) => {
      const id = link.getAttribute("href");
      if (id.length > 1) {
        const target = document.querySelector(id);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }
    });
  });

  /* ---------- Active nav link on scroll ---------- */
  const sections = Array.from(document.querySelectorAll("section[id]"));
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));

  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute("id");
          navLinks.forEach((link) => {
            link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
          });
        }
      });
    },
    { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
  );
  sections.forEach((s) => sectionObserver.observe(s));

  /* ---------- Copy CA address ---------- */
  const copyBtn = document.getElementById("copyCaBtn");
  const copyLabel = document.getElementById("copyCaLabel");
  const caAddress = document.getElementById("caAddress").textContent.trim();

  copyBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(caAddress);
    } catch (err) {
      const ta = document.createElement("textarea");
      ta.value = caAddress;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
    }
    copyLabel.textContent = "Copied!";
    copyBtn.classList.add("!text-gold-300");
    setTimeout(() => {
      copyLabel.textContent = "Copy Address";
      copyBtn.classList.remove("!text-gold-300");
    }, 2000);
  });

  /* ---------- Render FAQ ---------- */
  const faqList = document.getElementById("faqList");
  faqList.innerHTML = FAQS.map((item, i) => `
    <div class="faq-item reveal-up delay-${i % 4}">
      <button type="button" class="faq-question" aria-expanded="false" data-index="${i}">
        <span>${item.q}</span>
        <span class="faq-icon">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M12 5v14M5 12h14"/></svg>
        </span>
      </button>
      <div class="faq-answer"><p>${item.a}</p></div>
    </div>
  `).join("");

  faqList.querySelectorAll(".faq-question").forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = btn.closest(".faq-item");
      const isOpen = item.classList.contains("open");
      faqList.querySelectorAll(".faq-item.open").forEach((open) => {
        open.classList.remove("open");
        open.querySelector(".faq-question").setAttribute("aria-expanded", "false");
      });
      if (!isOpen) {
        item.classList.add("open");
        btn.setAttribute("aria-expanded", "true");
      }
    });
  });

  /* ---------- Tokenomics donut chart ---------- */
  const canvas = document.getElementById("tokenomicsChart");
  const ctx = canvas.getContext("2d");
  let chartDrawn = false;

  function hexToRGBA(hex, alpha = 1) {
    const normalized = hex.replace("#", "");
    const bigint = parseInt(normalized, 16);
    const r = (bigint >> 16) & 255;
    const g = (bigint >> 8) & 255;
    const b = bigint & 255;
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  }

  function drawChart(progress) {
    const dpr = window.devicePixelRatio || 1;
    const size = canvas.clientWidth || 400;
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, size, size);

    const cx = size / 2;
    const cy = size / 2;
    const radius = size * 0.34;
    const lineWidth = size * 0.14;
    const innerRadius = radius - lineWidth * 0.64;
    const depth = Math.max(8, Math.round(size * 0.04));

    const chartBg = ctx.createRadialGradient(cx, cy, radius * 0.15, cx, cy, radius * 1.1);
    chartBg.addColorStop(0, "rgba(251, 191, 36, 0.10)");
    chartBg.addColorStop(1, "rgba(7, 10, 16, 0.18)");
    ctx.fillStyle = chartBg;
    ctx.fillRect(0, 0, size, size);

    let startAngle = -Math.PI / 2;
    const total = TOKENOMICS.reduce((sum, t) => sum + t.pct, 0);

    TOKENOMICS.forEach((slice) => {
      const sliceAngle = (slice.pct / total) * Math.PI * 2 * progress;
      for (let layer = depth; layer > 0; layer--) {
        ctx.beginPath();
        ctx.strokeStyle = hexToRGBA(slice.color, 0.08 + (layer / depth) * 0.15);
        ctx.lineWidth = lineWidth;
        ctx.lineCap = "round";
        ctx.arc(cx, cy + layer, radius, startAngle, startAngle + sliceAngle);
        ctx.stroke();
      }
      startAngle += sliceAngle;
    });

    startAngle = -Math.PI / 2;
    ctx.shadowColor = "rgba(0, 0, 0, 0.25)";
    ctx.shadowBlur = 8;

    TOKENOMICS.forEach((slice) => {
      const sliceAngle = (slice.pct / total) * Math.PI * 2 * progress;
      ctx.beginPath();
      ctx.strokeStyle = slice.color;
      ctx.lineWidth = lineWidth;
      ctx.lineCap = "round";
      ctx.arc(cx, cy, radius, startAngle, startAngle + sliceAngle);
      ctx.stroke();

      ctx.beginPath();
      ctx.strokeStyle = hexToRGBA(slice.color, 0.55);
      ctx.lineWidth = 2;
      ctx.arc(cx, cy, radius + 2, startAngle, startAngle + sliceAngle);
      ctx.stroke();

      const midAngle = startAngle + sliceAngle / 2;
      const labelRadius = radius + lineWidth * 0.35;
      const labelX = cx + Math.cos(midAngle) * labelRadius;
      const labelY = cy + Math.sin(midAngle) * labelRadius;
      const side = labelX > cx ? 1 : -1;
      const textX = labelX + side * 14;

      ctx.shadowBlur = 0;
      ctx.strokeStyle = hexToRGBA(slice.color, 0.45);
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(midAngle) * radius * 0.96, cy + Math.sin(midAngle) * radius * 0.96);
      ctx.lineTo(labelX, labelY);
      ctx.stroke();

      ctx.beginPath();
      ctx.fillStyle = slice.color;
      ctx.arc(labelX, labelY, 5, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "#eef1f7";
      ctx.font = `${Math.max(11, Math.round(size * 0.032))}px "IBM Plex Mono", monospace`;
      ctx.textAlign = side === 1 ? "left" : "right";
      ctx.textBaseline = "bottom";
      ctx.fillText(`${slice.pct}%`, textX, labelY - 6);

      ctx.font = `${Math.max(10, Math.round(size * 0.026))}px Inter, sans-serif`;
      ctx.textBaseline = "top";
      ctx.fillText(slice.label, textX, labelY + 6);

      startAngle += sliceAngle;
    });

    ctx.beginPath();
    ctx.arc(cx, cy, innerRadius, 0, Math.PI * 2);
    const holeGradient = ctx.createRadialGradient(cx, cy, innerRadius * 0.2, cx, cy, innerRadius);
    holeGradient.addColorStop(0, "#070a10");
    holeGradient.addColorStop(1, "rgba(7, 10, 16, 0.92)");
    ctx.fillStyle = holeGradient;
    ctx.fill();
  }

  drawChart(1);

  const chartObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && !chartDrawn) {
          chartDrawn = true;
          const duration = 1400;
          const start = performance.now();
          function step(now) {
            const t = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - t, 3);
            drawChart(eased);
            if (t < 1) requestAnimationFrame(step);
          }
          requestAnimationFrame(step);
        }
      });
    },
    { threshold: 0.4 }
  );
  chartObserver.observe(canvas);

  window.addEventListener("resize", () => drawChart(chartDrawn ? 1 : 1));

  /* ---------- Scroll reveal ---------- */
  const revealEls = document.querySelectorAll(".reveal-up, .reveal-pop");
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -60px 0px" }
  );
  revealEls.forEach((el) => revealObserver.observe(el));
  /* ---------- Legal document modals ---------- */
  const legalOverlay = document.getElementById("legalModalOverlay");
  const legalBox = document.getElementById("legalModalBox");
  const legalTitle = document.getElementById("legalModalTitle");
  const legalBody = document.getElementById("legalModalBody");
  const legalClose = document.getElementById("legalModalClose");
  let legalLastFocused = null;

  function openLegalModal(key) {
    const doc = LEGAL_DOCS[key];
    if (!doc) return;
    legalLastFocused = document.activeElement;
    legalTitle.textContent = doc.title;
    legalBody.innerHTML = doc.body;
    legalOverlay.hidden = false;
    legalBody.scrollTop = 0;
    legalClose.focus();
    document.body.style.overflow = "hidden";
  }

  function closeLegalModal() {
    legalOverlay.hidden = true;
    document.body.style.overflow = "";
    if (legalLastFocused) legalLastFocused.focus();
  }

  document.querySelectorAll("[data-modal-open]").forEach((btn) => {
    btn.addEventListener("click", () => openLegalModal(btn.getAttribute("data-modal-open")));
  });
  legalClose.addEventListener("click", closeLegalModal);
  legalOverlay.addEventListener("click", (e) => {
    if (e.target === legalOverlay) closeLegalModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !legalOverlay.hidden) closeLegalModal();
  });
})();
