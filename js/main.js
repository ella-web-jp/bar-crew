{
  /* ===== 設定（後から差し替え） ===== */
  const CONFIG = {
    lineUrl: "https://lin.ee/zTn7iLL", // 公式LINEのURL（スマホはLINEアプリ、PCは友だち追加画面が開く）
    mapQuery: "大阪府大阪市中央区東心斎橋2丁目4-21", // 地図・経路の目的地（BAR CREW：玉屋町GALAXYII 5F）
    showMap: !/claude\.ai|claudeusercontent/.test(location.href) // プレビュー外では地図を埋め込む
  };

  const d = document, root = d.documentElement;
  const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const FINE = matchMedia("(hover: hover) and (pointer: fine)").matches;
  root.classList.add("js");

  /* LINE */
  if (CONFIG.lineUrl) {
    // スマホは同じタブで開く（LINEアプリへ切り替わり、空のタブが残らない）。PCは別タブで友だち追加画面を開く。
    d.querySelectorAll(".js-line").forEach(a => {
      a.href = CONFIG.lineUrl; a.rel = "noopener";
      if (FINE) a.target = "_blank"; else a.removeAttribute("target");
    });
    const n = d.getElementById("lnote"); if (n) n.remove();
  }

  /* 地図・経路 */
  const q = encodeURIComponent(CONFIG.mapQuery);
  d.getElementById("route").href = "https://www.google.com/maps/dir/?api=1&destination=" + q;
  d.getElementById("gmap").href = "https://www.google.com/maps/search/?api=1&query=" + q;
  if (CONFIG.showMap) {
    // 遅延読み込み：ACCESS に近づいてから iframe を作る（ページ表示を重くしない）
    const m = d.getElementById("map");
    const load = () => {
      const f = d.createElement("iframe");
      f.src = "https://www.google.com/maps?q=" + q + "&hl=ja&z=17&output=embed";
      f.title = "BAR CREW の地図（大阪市中央区東心斎橋2丁目4-21 玉屋町GALAXYII 5F）";
      f.loading = "lazy"; f.referrerPolicy = "no-referrer-when-downgrade"; f.allowFullscreen = true;
      f.addEventListener("load", () => m.classList.add("ok"), { once: true });
      m.querySelector("p").textContent = "地図を読み込み中…";
      m.appendChild(f);
    };
    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) { io.disconnect(); load(); } }, { rootMargin: "800px 0px" });
      io.observe(m);
    } else load();
  }

  /* 文字分割 */
  d.querySelectorAll("[data-split]").forEach(el => {
    let i = 0;
    const walk = node => [...node.childNodes].forEach(n => {
      if (n.nodeType === 3) {
        const fr = d.createDocumentFragment();
        // 英単語は .w でまとめ、単語の途中で改行されないようにする（和文は1文字ずつ改行可のまま）
        n.textContent.split(/([A-Za-z0-9'’.,!?&-]+)/).forEach((part, k) => {
          if (!part) return;
          const box = k % 2 ? d.createElement("span") : fr;
          if (k % 2) box.className = "w";
          [...part].forEach(c => {
            if (!c.trim()) { box.append(c); return; }
            const s = d.createElement("span"); s.className = "ch"; s.textContent = c; s.style.setProperty("--i", i++); box.append(s);
          });
          if (k % 2) fr.append(box);
        });
        n.replaceWith(fr);
      } else if (n.nodeType === 1 && n.tagName !== "BR") walk(n);
    });
    walk(el);
  });
  // ヒーローのキャッチは読み込み直後に
  requestAnimationFrame(() => requestAnimationFrame(() => d.querySelector(".hero .catch").classList.add("in")));

  /* 表示トリガー */
  const ioIn = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); ioIn.unobserve(e.target); } }), { threshold: .15, rootMargin: "0px 0px -8% 0px" });
  d.querySelectorAll(".mask,.sl,.fade,.wipe,[data-split]:not(.catch)").forEach(el => ioIn.observe(el));

  /* 背景色の切り替え */
  const ioBg = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) d.body.style.backgroundColor = e.target.dataset.bg; }), { rootMargin: "-50% 0px -50% 0px" });
  d.querySelectorAll("[data-bg]").forEach(s => ioBg.observe(s));

  /* ヘッダー・SP固定ボタン */
  const hd = d.getElementById("hd"), st = d.getElementById("sticky");
  let pastHero = false, atContact = false;
  const upd = () => { hd.classList.toggle("on", pastHero); st.classList.toggle("show", pastHero && !atContact); };
  const ioCt = new IntersectionObserver(e => { atContact = e[0].isIntersecting; upd(); }, { threshold: .3 });
  ioCt.observe(d.getElementById("contact"));

  /* メニュー */
  const mb = d.getElementById("mb"), nav = d.getElementById("nav");
  mb.addEventListener("click", () => { const o = nav.classList.toggle("open"); mb.setAttribute("aria-expanded", o); });
  nav.addEventListener("click", e => { if (e.target.closest("a")) { nav.classList.remove("open"); mb.setAttribute("aria-expanded", "false"); } });

  /* FAQ：アコーディオン（高さをなめらかに開閉） */
  const EASE = "cubic-bezier(.19,1,.22,1)";
  d.querySelectorAll(".faq details").forEach(dt => {
    const sm = dt.querySelector("summary"), an = dt.querySelector(".ans");
    let anim = null;
    dt.classList.toggle("is-open", dt.open);
    sm.addEventListener("click", e => {
      e.preventDefault();
      const opening = !dt.classList.contains("is-open");
      dt.classList.toggle("is-open", opening);
      if (RM) { dt.open = opening; return; }
      const from = dt.open ? an.offsetHeight : 0;
      if (anim) anim.cancel();
      dt.open = true;
      const to = opening ? an.scrollHeight : 0;
      an.style.overflow = "hidden";
      anim = an.animate({ height: [from + "px", to + "px"], opacity: [opening ? 0 : 1, opening ? 1 : 0] }, { duration: opening ? 650 : 450, easing: EASE });
      anim.onfinish = () => { anim = null; an.style.overflow = ""; if (!opening) dt.open = false; };
    });
  });

  /* ギャラリー */
  const gal = d.getElementById("gallery"), gt = d.getElementById("gt");
  const isDesk = () => innerWidth > 900;
  const step = dir => gt.scrollBy({ left: dir * gt.clientWidth * .75, behavior: "smooth" });
  d.getElementById("gp").addEventListener("click", () => step(-1));
  d.getElementById("gn").addEventListener("click", () => step(1));
  let gDist = 0;
  const sizeGal = () => {
    if (isDesk() && !RM) { gal.classList.add("pin"); gDist = Math.max(0, gt.scrollWidth - innerWidth + innerWidth * .06); gal.style.setProperty("--gh", (innerHeight + gDist) + "px"); }
    else { gal.classList.remove("pin"); gt.style.transform = ""; gDist = 0; }
  };
  const roG = new ResizeObserver(sizeGal); roG.observe(gt);
  addEventListener("resize", sizeGal);

  /* マグネットボタン（PCのみ） */
  if (FINE && !RM) d.querySelectorAll(".mag").forEach(b => {
    b.addEventListener("pointermove", e => { const r = b.getBoundingClientRect(); b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .18}px,${(e.clientY - r.top - r.height / 2) * .3}px)`; });
    b.addEventListener("pointerleave", () => { b.style.transform = ""; });
  });

  /* スクロール連動（1つのループで transform だけを更新） */
  const pg = d.getElementById("pg"), hero = d.getElementById("top"), hstage = d.getElementById("hstage"), hsl = d.getElementById("hsl"), hin = d.getElementById("hin"), hhud = d.getElementById("hhud");

  /* ヒーロー：写真の切り替え */
  const slides = [...d.querySelectorAll(".h-s")], bars = [...d.querySelectorAll(".h-bars i")], hname = d.getElementById("hname");
  const DUR = 5600; let cur = 0, heroP = 0;
  d.querySelector(".h-bars").style.setProperty("--dur", DUR + "ms");
  const go = n => {
    const prev = slides[cur];
    prev.classList.remove("on", "first"); prev.classList.add("out");
    setTimeout(() => prev.classList.remove("out"), 2000);
    cur = n; slides[cur].classList.add("on");
    hname.textContent = slides[cur].dataset.name;
    bars.forEach((b, i) => b.classList.toggle("on", i === cur));
  };
  if (!RM) {
    bars[0].classList.add("on");
    setTimeout(() => setInterval(() => { if (!d.hidden && heroP < .95) go((cur + 1) % slides.length); }, DUR), 300);
  }

  /* ヒーロー：光の粒子とライン */
  const cv = d.getElementById("hfx"), ctx = cv.getContext("2d");
  const DPR = Math.min(devicePixelRatio || 1, 1.5);
  let FW = 0, FH = 0; const parts = [], streaks = []; let nextStreak = 2200;
  const sizeFx = () => { FW = cv.clientWidth; FH = cv.clientHeight; cv.width = FW * DPR; cv.height = FH * DPR; ctx.setTransform(DPR, 0, 0, DPR, 0, 0); };
  const roFx = new ResizeObserver(sizeFx); roFx.observe(cv); sizeFx();
  const NP = innerWidth < 700 ? 42 : 90;
  for (let i = 0; i < NP; i++) parts.push({ x: Math.random() * FW, y: Math.random() * FH, r: .4 + Math.random() * 1.5, vy: -(.06 + Math.random() * .3), vx: (Math.random() - .5) * .1, a: .12 + Math.random() * .5, ph: Math.random() * 6.28, sp: .3 + Math.random() * .5, g: Math.random() < .4 });
  const drawFx = now => {
    ctx.clearRect(0, 0, FW, FH);
    ctx.globalCompositeOperation = "lighter";
    const fade = Math.min(1, Math.max(0, (now - 900) / 1500));
    for (const p of parts) {
      p.y += p.vy; p.x += p.vx + Math.sin(now / 2600 + p.ph) * .08;
      if (p.y < -6) { p.y = FH + 6; p.x = Math.random() * FW; }
      if (p.x < -6) p.x = FW + 6; else if (p.x > FW + 6) p.x = -6;
      const al = p.a * (.75 + .25 * Math.sin(now / 1000 * p.sp + p.ph)) * fade;
      ctx.fillStyle = p.g ? `rgba(232,214,170,${al})` : `rgba(220,224,230,${al})`;
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.283); ctx.fill();
    }
    if (now > nextStreak) { streaks.push({ t0: now, dur: 1700 + Math.random() * 900, y: FH * (.15 + Math.random() * .7), len: FW * (.22 + Math.random() * .2) }); nextStreak = now + 2600 + Math.random() * 2400; }
    for (let i = streaks.length - 1; i >= 0; i--) {
      const st = streaks[i], k = (now - st.t0) / st.dur;
      if (k >= 1) { streaks.splice(i, 1); continue; }
      const x = -st.len + k * (FW + st.len * 2), dy = -st.len * .16, y = st.y - k * 40;
      const gr = ctx.createLinearGradient(x, y, x + st.len, y + dy);
      const al = Math.sin(k * Math.PI) * .55;
      gr.addColorStop(0, "rgba(232,214,170,0)"); gr.addColorStop(.7, `rgba(240,228,200,${al})`); gr.addColorStop(1, "rgba(255,255,255,0)");
      ctx.strokeStyle = gr; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + st.len, y + dy); ctx.stroke();
    }
  };
  const zooms = [...d.querySelectorAll("[data-zoom]")], pars = [...d.querySelectorAll("[data-speed]")];
  const rb = [...d.querySelectorAll("#rbig span:not(.vh)")], cth = d.getElementById("cth");
  const mqs = [...d.querySelectorAll("[data-mq]")].map(el => ({ el, t: el.firstElementChild, dir: +el.dataset.mq, x: 0, vis: true }));
  const ioMq = new IntersectionObserver(es => es.forEach(e => { const m = mqs.find(o => o.el === e.target); if (m) m.vis = e.isIntersecting; }));
  mqs.forEach(m => ioMq.observe(m.el));
  let tx = 0, ty = 0, cx = 0, cy = 0, lastY = scrollY, vel = 0, lastHd = 0;
  if (FINE && !RM) addEventListener("pointermove", e => { tx = (e.clientX / innerWidth - .5); ty = (e.clientY / innerHeight - .5); }, { passive: true });
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const H = () => innerHeight;

  const frame = now => {
    const y = scrollY, vh = H();
    const ph = y > vh * .7; if (ph !== pastHero) { pastHero = ph; upd(); }
    const max = d.documentElement.scrollHeight - vh;
    pg.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
    vel += ((y - lastY) - vel) * .1; lastY = y;

    // ヘッダー：下スクロールで隠す
    if (Math.abs(y - lastHd) > 8) { hd.classList.toggle("hide", y > lastHd && y > vh); lastHd = y; }

    if (!RM) {
      // ヒーロー：スクロールで画面が額縁のように縮み、次のセクションへ
      const range = hero.offsetHeight - vh;
      heroP = range > 0 ? clamp(y / range, 0, 1) : 0;
      if (y < range + vh) {
        cx += (tx - cx) * .06; cy += (ty - cy) * .06;
        const p = heroP, e = p * p;
        hstage.style.clipPath = p > 0 ? `inset(${e * 10}% ${e * 7}% ${e * 10}% ${e * 7}% round ${e * 28}px)` : "";
        hsl.style.transform = `translate3d(${-cx * 18}px,${-cy * 12}px,0) scale(${1 + p * .22})`;
        hin.style.transform = `translate3d(${cx * 10}px,${cy * 6 - p * 70}px,0) scale(${1 + p * .3})`;
        hin.style.opacity = Math.max(0, 1 - p * 1.7);
        hhud.style.opacity = p > .02 ? Math.max(0, 1 - p * 4) : "";
        if (heroP < 1) drawFx(now || 0);
      }
      // 写真ズーム
      zooms.forEach(img => {
        const r = img.parentElement.getBoundingClientRect();
        if (r.bottom < 0 || r.top > vh) return;
        const p = clamp((vh - r.top) / (vh + r.height), 0, 1);
        const s = +img.dataset.zoom || 1.22;
        img.style.transform = `scale(${s - (s - 1) * p})`;
      });
      // パララックス
      pars.forEach(el => {
        const r = el.getBoundingClientRect();
        if (r.bottom < -200 || r.top > vh + 200) return;
        el.style.transform = `translate3d(0,${(r.top + r.height / 2 - vh / 2) * +el.dataset.speed}px,0)`;
      });
      // JOIN OUR CREW.
      if (rb.length) {
        const r = rb[0].parentElement.getBoundingClientRect();
        if (r.bottom > 0 && r.top < vh) {
          const p = clamp((vh - r.top) / (vh * .9), 0, 1), e = 1 - p;
          rb[0].style.transform = `translate3d(${-e * 30}vw,0,0)`;
          rb[1].style.transform = `translate3d(${e * 30}vw,0,0)`;
        }
      }
      // ギャラリー横移動
      if (gDist) {
        const r = gal.getBoundingClientRect();
        const p = clamp(-r.top / (r.height - vh), 0, 1);
        gt.style.transform = `translate3d(${-p * gDist}px,0,0)`;
      }
      // CONTACT
      const rc = cth.getBoundingClientRect();
      if (rc.bottom > 0 && rc.top < vh) cth.style.transform = `scale(${1.25 - .25 * clamp((vh - rc.top) / (vh * .8), 0, 1)})`;
      // マーキー（スクロール速度で加速）
      mqs.forEach(m => {
        if (!m.vis) return;
        const w = m.t.scrollWidth / 2;
        m.x -= (0.6 + Math.abs(vel) * .25) * m.dir;
        if (m.x <= -w) m.x += w; if (m.x > 0) m.x -= w;
        m.t.style.transform = `translate3d(${m.x}px,0,0)`;
      });
    }
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
  sizeGal();
}
