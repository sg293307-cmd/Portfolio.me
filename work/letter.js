/* The case-study letter.
   Standalone it is the letter's own page (?minimal keeps it inside the minimal portfolio);
   opened by the picnic (?embed) the host animates the stamp and this page reports its slot. */
(() => {
  const embed = document.documentElement.classList.contains("embed")
    , minimal = document.documentElement.classList.contains("minimal")
    , host = embed && parent !== window ? parent : null
    , stampEl = document.getElementById("stamp")
    , pmEl = document.getElementById("pm")
    , id = stampEl.dataset.id
    , today = new Date()
    , DATE = [`${today.toLocaleString("en", {month: "short"}).toUpperCase()} ${today.getDate()}`, String(today.getFullYear())];

  /* the paper's grain, drawn once onto the letter */
  try {
    const e = document.createElement("canvas");
    e.width = e.height = 360;
    const dark = minimal && document.documentElement.dataset.theme === "dark";
    Print.paper(e.getContext("2d"), 360, 360, dark ? "#171512" : "#fbf7ec", 41, dark ? 8 : 10);
    document.querySelector(".letter").style.setProperty("--grain", `url(${e.toDataURL()})`);
  } catch {}

  /* the stamp: the picnic's own art when embedded, otherwise drawn from the stamp file */
  function drawStamp(c) {
    stampEl.width = c.width;
    stampEl.height = c.height;
    stampEl.getContext("2d").drawImage(c, 0, 0);
  }
  const art = host && host.Picnic && host.Picnic.art(id).front;
  if (art) drawStamp(art);
  else {
    const img = new Image();
    img.onload = () => document.fonts.ready.then(() => drawStamp(Print.coverStamp(false, Print.openMark(false, DATE), img).inked));
    img.src = `../stamps/${id}.webp`;
  }

  /* the postmark, struck across the corner of the letter */
  document.fonts.ready.then(() => {
    const e = Print.postmark({
      R: 60,
      top: "SELECTED WORK",
      bottom: "SWEETY GUPTA",
      l1: DATE[0],
      l2: DATE[1],
      color: minimal && document.documentElement.dataset.theme === "dark" ? "#8fa8ff" : "#2a3a7a",
      waves: -1,
      waveLen: 150,
      seed: 11,
      k: 3
    });
    pmEl.width = e.canvas.width;
    pmEl.height = e.canvas.height;
    pmEl.getContext("2d").drawImage(e.canvas, 0, 0);
    if (!embed) setTimeout(() => pmEl.classList.add("on"), 500);
  });

  /* reveal on scroll, with a fallback so the writing always shows */
  const items = document.querySelectorAll(".rv");
  if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const io = new IntersectionObserver(entries => entries.forEach(en => {
      if (en.isIntersecting) {
        en.target.classList.add("in");
        io.unobserve(en.target);
      }
    }), {rootMargin: "0px 0px -12% 0px"});
    items.forEach(e => io.observe(e));
  } else items.forEach(e => e.classList.add("in"));

  window.Letter = {
    slot() {
      const e = stampEl.getBoundingClientRect();
      return {x: e.left + e.width / 2, y: e.top + e.height / 2, w: stampEl.offsetWidth, h: stampEl.offsetHeight, r: 3 * Math.PI / 180};
    },
    hideStamp() {
      stampEl.style.opacity = 0;
      pmEl.classList.remove("on");
    },
    land() {
      stampEl.style.opacity = 1;
      pmEl.classList.add("on");
    },
    toTop() {
      return new Promise(e => {
        if (scrollY < 2) return e();
        scrollTo({top: 0, behavior: "smooth"});
        const s = performance.now()
          , n = () => scrollY < 2 || performance.now() - s > 900 ? e() : setTimeout(n, 30);
        setTimeout(n, 30);
      });
    }
  };

  const leave = () => host && host.Case ? host.Case.close() : location.href = minimal ? "../minimal/" : "../";
  document.getElementById("back").addEventListener("click", leave);
  document.querySelectorAll("[data-go]").forEach(e => e.addEventListener("click", s => {
    if (host && host.Case) {
      s.preventDefault();
      host.Case.go(e.dataset.go);
    } else if (minimal) {
      s.preventDefault();
      location.href = e.dataset.go + ".html?minimal";
    }
  }));
  addEventListener("keydown", e => {
    if (e.key === "Escape") leave();
  });
})();
