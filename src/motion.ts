// Progress is measured from actual layout, so reverse scrolling retraces the same scene.
const clamp = (v: number) => Math.min(1, Math.max(0, v));
const smooth = (v: number) => clamp(v) ** 2 * (3 - 2 * clamp(v));
const one = (q: string) => document.querySelector<HTMLElement>(q)!;
const many = (q: string) =>
  Array.from(document.querySelectorAll<HTMLElement>(q));
export function motion(
  lite: boolean,
  select: (s: string) => void,
  theme: (b: boolean) => void,
) {
  document.documentElement.classList.toggle("still", lite);
  const mobile = matchMedia("(pointer: coarse), (max-width: 900px)");
  const indexList = one(".indexlist");
  const sections = many("section,footer"),
    cards = many(".card"),
    strips = many(".blinds i"),
    reveals = many("[data-in]"),
    slides = many(".slide");
  const sweep = one(".sweep"),
    bar = one("#wa-progress"),
    scene = one(".scene"),
    sky = one(".sky"),
    arch = one(".arch"),
    cover = one(".cover"),
    nav = one("nav"),
    universe = one(".universe"),
    about = one("#about"),
    surge = one(".surge"),
    process = one("#approach"),
    academic = one(".academic"),
    schools = many(".school");
  const pause = new IntersectionObserver((entries) =>
    entries.forEach((e) =>
      e.target.classList.toggle("offscreen", !e.isIntersecting),
    ),
  );
  [one(".sculpt"), scene].forEach((e) => pause.observe(e));
  const warm = new IntersectionObserver(
    (entries) => {
      for (const entry of entries)
        if (entry.isIntersecting) {
          for (const img of entry.target.querySelectorAll("img")) {
            img.loading = "eager";
            if (mobile.matches) void img.decode?.().catch(() => {});
          }
          warm.unobserve(entry.target);
        }
    },
    { rootMargin: mobile.matches ? "2200px 0px" : "1800px 0px" },
  );
  slides.forEach((slide) => warm.observe(slide));
  // Fetch the small previews in pairs after the initial page has loaded.
  // The observer above also handles jumping directly to a later project.
  let batch = 0,
    nextSlide = 0;
  function preparePair() {
    if (!mobile.matches || nextSlide >= slides.length) return;
    const slide = slides[nextSlide++];
    for (const img of slide.querySelectorAll("img")) {
      if (!img.complete && img.loading === "lazy") {
        img.fetchPriority = "low";
        img.loading = "eager";
      }
    }
    batch = window.setTimeout(preparePair, 180);
  }
  if (document.readyState === "complete") preparePair();
  else window.addEventListener("load", preparePair, { once: true });
  let frame = 0;
  const previous = new WeakMap<HTMLElement, Map<string, number>>();
  function set(el: HTMLElement, key: string, v: number) {
    if (!previous.has(el)) previous.set(el, new Map());
    const map = previous.get(el)!;
    const n = Math.round(v * 10000) / 10000;
    if (map.get(key) !== n) {
      map.set(key, n);
      el.style.setProperty(key, String(n));
    }
  }
  // Reuse project positions until a layout change, including lazy image loads.
  let layout: { top: number; height: number }[] = [];
  let lastCards = -1,
    lastEducation = -1,
    lastContact = -1;
  const shown = new WeakMap<HTMLElement, number>();
  const schoolFlags = reveals.map((el) => el.matches(".schools article"));
  function invalidate() {
    layout = [];
    lastCards = lastEducation = lastContact = -1;
    update();
  }
  function draw() {
    frame = 0;
    const h = innerHeight,
      w = innerWidth,
      rs = sections.map((e) => e.getBoundingClientRect()),
      top = arch.getBoundingClientRect().top,
      space = universe.getBoundingClientRect();
    const enter = reveals.map((e) => e.getBoundingClientRect().top),
      yScroll = scrollY;
    if (!mobile.matches || !layout.length) {
      layout = slides.map((el) => {
        const r = el.getBoundingClientRect();
        return { top: r.top + yScroll, height: r.height };
      });
    }
    const centers = layout.map(
      (r) => (r.top - yScroll + (r.height - h) * 0.5) / r.height,
    );
    const [, bio, skills, portfolio, approach, education, contact, footer] = rs;
    const coverH = cover.offsetHeight,
      skyH = sky.offsetHeight,
      academicH = academic.offsetHeight;
    const p = lite
      ? 0
      : clamp(-rs[0].top / Math.max(1, rs[0].height - scene.offsetHeight));
    const progress = clamp(
      scrollY / Math.max(1, document.documentElement.scrollHeight - h),
    );
    bar.style.transform = "scaleX(" + progress + ")";
    const reveal = lite ? 1 : clamp((h - skills.top) / (h * 0.78));
    set(sky, "--wa-entry", reveal);
    set(sky, "--wa-pulse", Math.sin(Math.PI * reveal) * 0.65);
    set(sweep, "--sweep", smooth((h - skills.top) / h));
    set(
      about,
      "--depart",
      lite ? 0 : smooth((h * 0.56 - skills.top) / (h * 0.56)),
    );
    const closing = lite ? 0 : smooth((0.73 - bio.top / h) / 0.63);
    const light = (y: number) =>
      ((bio.top <= y || closing > 0.5) && skills.top > y) ||
      (portfolio.top <= y && top + coverH < y && education.top > y) ||
      (contact.top < y && footer.top > y);
    let active = 0;
    rs.forEach((r, i) => {
      if (r.top < h * 0.45) active = i;
    });
    select(sections[active].id || "contact");
    theme(light(45));
    nav.classList.toggle("darkText", light(h * 0.43));
    // Keep a solid backing while the fixed links straddle light and dark sections.
    const crossesTheme = light(h * 0.23) !== light(h * 0.75);
    nav.classList.toggle(
      "over-art",
      active === 3 || active === 5 || crossesTheme,
    );
    about.style.setProperty(
      "--portrait",
      String(
        lite || w > 700
          ? 1
          : smooth((h - rs[1].top - 0.43 * rs[1].height) / (0.5 * h)),
      ),
    );
    scene.style.opacity = String(1 - closing);
    scene.style.transform = "translateY(" + -22 * closing + "%)";
    scene.style.setProperty("--travel", String(p));
    scene.inert = closing > 0.78 || (p > 0.1 && p < 0.825);
    // Reserve the middle of the hero for the portrait. On narrow screens
    // the cards pass over the introduction below the portrait instead.
    const compact = w <= 900 && w / h <= 1.25;
    const textOut = smooth(p / 0.12) * (1 - smooth((p - 0.812) / 0.122));
    set(scene, "--text-out", textOut);
    if (p !== lastCards) {
      lastCards = p;
      cards.forEach((el, i) => {
        const t = clamp((p - i * 0.219) / 0.452);
        const side = i === 1 ? 1 : -1;
        const x = compact
          ? side * (t - 0.5) * 36
          : w * (side < 0 ? -0.245 : 0.335) + Math.sin(t * Math.PI) * side * 6;
        const y = compact ? 29 + (0.5 - t) * 45 : (0.5 - t) * 142;
        const scale = compact ? 0.94 : w < 901 ? 0.73 : 0.94;
        el.style.transform =
          "translate3d(" +
          x +
          "px," +
          y +
          "svh," +
          (-90 + 96 * Math.sin(t * Math.PI)) +
          "px) rotateZ(" +
          (side * 4 + (t - 0.5) * 17) +
          "deg) rotateX(" +
          (0.5 - t) * 42 +
          "deg) scale(" +
          scale +
          ")";
        el.style.opacity = String(
          compact
            ? smooth((t - 0.08) * 4.4) * (1 - smooth((t - 0.54) * 5.6))
            : smooth(t * 4) * (1 - smooth((t - 0.7) * 3.8)),
        );
      });
    }
    sky.style.setProperty(
      "--open",
      String(smooth((-space.top / Math.max(1, space.height - skyH)) * 1.75)),
    );
    const bend = lite ? 1 : smooth(1 - top / h);
    cover.style.clipPath =
      "ellipse(" +
      (59 + 53 * bend) +
      "% " +
      (74 + 54 * bend) +
      "% at 50% 100%)";
    cover.style.setProperty("--bend", String(bend));
    slides.forEach((e, i) => {
      const k = lite ? 0 : Math.max(-1, Math.min(1, centers[i]));
      set(e, "--offset", k);
      set(e, "--visible", 1 - smooth((Math.abs(k) - 0.26) / 0.41));
    });
    const contactPhase = Math.max(-2, Math.min(1, contact.top / h));
    if (lastContact !== contactPhase) {
      lastContact = contactPhase;
      strips.forEach(
        (s, i) =>
          (s.style.transform =
            "scaleX(" +
            (lite ? 0 : smooth((contact.top / h - 0.16) * 1.55 + i * 0.025)) +
            ")"),
      );
    }
    reveals.forEach((el, i) => {
      const school = schoolFlags[i];
      const v = lite
        ? 1
        : smooth((h - enter[i]) / (h * (school ? 0.42 : 0.33)));
      if (shown.get(el) === v) return;
      shown.set(el, v);
      el.style.opacity = String(v);
      el.style.transform =
        v === 1
          ? "none"
          : "perspective(1000px) translate3d(0," +
            (1 - v) * (school ? 12 : 5) +
            "svh,0) rotateX(" +
            (1 - v) * (school ? 27 : 9) +
            "deg)";
    });
    const entry = lite ? 1 : clamp((h - bio.top) / (0.99 * h));
    set(about, "--arrival", entry);
    set(about, "--bio", entry);
    const shock = lite ? 1 : clamp((h * 0.99 - (top + coverH)) / (h * 0.75));
    const pulse = Math.sin(Math.PI * shock);
    surge.style.opacity = String(pulse * pulse);
    surge.style.transform =
      "scale(" + (0.08 + shock * 1.9) + "," + (0.1 + shock * 1.4) + ")";
    cover.style.setProperty("--pulse", String(pulse));
    // A reversible scroll entrance; choosing a door is optional.
    const arrival = lite ? 1 : smooth((h - approach.top) / (h * 0.78));
    set(process, "--arrival", arrival);
    const leaveIndex = lite ? 0 : smooth((h * 0.84 - approach.top) / (h * 0.8));
    set(indexList, "--depart", leaveIndex);
    const range = Math.max(1, education.height - academicH);
    const t = clamp((h * 0.53 - education.top) / (range + h * 1.06));
    academic.style.setProperty(
      "--intro",
      String(lite ? 1 : smooth((h - education.top) / (0.85 * h))),
    );
    if (t === lastEducation) return;
    lastEducation = t;
    const narrow = w < 820 || (w <= 1024 && h > w);
    const stride = narrow
      ? Math.min(w * 0.83, 380)
      : Math.min(w * 0.272, h * 0.49);
    const outer = 1.45 + (w * 0.5) / stride;
    const u = t * 4;
    const stage = Math.min(3, Math.floor(u));
    const keys = [outer, 1, 0, -1, -outer];
    const pos =
      keys[stage] + (keys[stage + 1] - keys[stage]) * smooth(u - stage);
    schools.forEach((el, i) => {
      const dx = i - 1 + pos;
      const tilt = Math.min(3, Math.abs(dx));
      el.style.transform = lite
        ? "none"
        : "translate3d(calc(-50% + " +
          dx * stride +
          "px)," +
          tilt * tilt * (narrow ? 18 : 12) +
          "px,0) rotate(" +
          dx * (narrow ? 9 : 4) +
          "deg)";
      el.style.opacity = String(
        lite ? 1 : clamp((outer - 1.05 - Math.abs(dx)) * 2),
      );
    });
  }
  function update() {
    if (!frame) frame = requestAnimationFrame(draw);
  }
  const ro = new ResizeObserver(invalidate);
  [...sections, ...slides].forEach((el) => ro.observe(el));
  document.addEventListener("load", invalidate, true);
  ro.observe(document.body);
  draw();
  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", invalidate);
  return () => {
    document.removeEventListener("load", invalidate, true);
    window.clearTimeout(batch);
    window.removeEventListener("load", preparePair);
    warm.disconnect();
    pause.disconnect();
    ro.disconnect();
    cancelAnimationFrame(frame);
    window.removeEventListener("scroll", update);
    window.removeEventListener("resize", invalidate);
  };
}
// Adapted from the supplied ProjectSphere, using local technology marks instead of CMS images.
export function orbit(el: HTMLElement) {
  const compact = matchMedia(
    "(max-width:900px), (pointer:coarse) and (max-width:1100px)",
  );
  const interval = 1000 / 30;
  let deadline = 0;
  const tiles = Array.from(el.children) as HTMLElement[];
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));
  const points = tiles.map((_, i) => {
    const y = 1 - ((i + 0.5) / tiles.length) * 2,
      r = Math.sqrt(1 - y * y),
      a = goldenAngle * i;
    return { x: Math.cos(a) * r, y, z: Math.sin(a) * r };
  });
  let rx = -0.175,
    ry = 0.314,
    vx = 0,
    vy = 0,
    x = 0,
    y = 0,
    drag = false,
    last = 0,
    frame = 0,
    r = 0,
    size = 0;
  const ro = new ResizeObserver(() => {
    r = Math.min(el.clientWidth * 0.405, el.clientHeight * 0.435);
    size = tiles[0].offsetWidth;
    el.style.perspective = r * 4.12 + "px";
  });
  function tick(now: number) {
    const phone = compact.matches;
    if (phone && now < deadline - 1) {
      frame = requestAnimationFrame(tick);
      return;
    }
    if (phone)
      deadline =
        deadline && now - deadline < interval
          ? deadline + interval
          : now + interval;
    const dt = Math.min(3, (now - last) / 16.667);
    last = now;
    if (!drag) {
      rx += vx * dt;
      ry += (vy + 0.0038) * dt;
      vx *= 0.935 ** dt;
      vy *= 0.935 ** dt;
    }
    const angle = ry + scrollY * 0.00145,
      c = Math.cos(angle),
      s = Math.sin(angle),
      a = Math.cos(rx),
      b = Math.sin(rx);
    // Compare projected bounds, then fade distant marks as they pass behind
    // a nearer one. Only the visible foreground of the sphere is fully opaque.
    const projected = points
      .map((p, i) => {
        const X = p.x * c + p.z * s,
          Z = -p.x * s + p.z * c,
          Y = p.y * a - Z * b,
          z = p.y * b + Z * a,
          x = X * r,
          y = Y * r * 0.91,
          k = (z + 1) / 2,
          scale = 0.69 + k * 0.37,
          depth = 1 / (1 - z * 0.265);
        return {
          i,
          x,
          y,
          z,
          scale,
          sx: x * depth,
          sy: y * depth,
          radius: (size * scale * depth) / 2,
        };
      })
      .sort((a, b) => b.z - a.z);
    projected.forEach((p, j) => {
      const tile = tiles[p.i];
      let alpha = 0.18 + 0.82 * smooth((p.z + 0.67) / 1.13);
      for (let n = 0; n < j && alpha > 0; n++) {
        const q = projected[n];
        const sep =
          Math.max(Math.abs(q.sx - p.sx), Math.abs(q.sy - p.sy)) /
          (p.radius + q.radius);
        alpha *= smooth((sep - 0.63) / 0.43);
      }
      if (phone && alpha < 0.002) {
        if (tile.style.opacity !== "0") tile.style.opacity = "0";
        return;
      }
      // Reuse the perspective projection already calculated for overlap testing.
      tile.style.transform = phone
        ? `translate3d(${p.sx.toFixed(2)}px,${p.sy.toFixed(2)}px,0) translate(-50%,-50%) scale(${(p.scale / (1 - p.z * 0.265)).toFixed(4)})`
        : "translate3d(" +
          p.x +
          "px," +
          p.y +
          "px," +
          p.z * r * 1.09 +
          "px) translate(-50%,-50%) scale(" +
          p.scale +
          ")";
      const opacity = alpha.toFixed(3);
      if (tile.style.opacity !== opacity) tile.style.opacity = opacity;
      const layer = String(tiles.length - j);
      if (tile.style.zIndex !== layer) tile.style.zIndex = layer;
    });
    frame = requestAnimationFrame(tick);
  }
  const io = new IntersectionObserver(([e]) => {
    cancelAnimationFrame(frame);
    deadline = 0;
    el.classList.toggle("orbit-active", e.isIntersecting);
    if (e.isIntersecting) frame = requestAnimationFrame(tick);
  });
  ro.observe(el);
  io.observe(el);
  el.onpointerdown = (e) => {
    x = e.clientX;
    y = e.clientY;
    drag = true;
    vx = vy = 0;
    el.setPointerCapture(e.pointerId);
  };
  el.onpointermove = (e) => {
    if (!drag) return;
    vx = (y - e.clientY) * 0.004;
    vy = (e.clientX - x) * 0.005;
    rx += vx;
    ry += vy;
    x = e.clientX;
    y = e.clientY;
  };
  el.onlostpointercapture = () => (drag = false);
  return () => {
    cancelAnimationFrame(frame);
    ro.disconnect();
    io.disconnect();
  };
}
