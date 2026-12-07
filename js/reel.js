/* Storyboard Reel viewer. Reads window.MAGU_REEL (js/reel-data.js).
   One button per set, prev/next buttons, ← → keys, swipe, clickable thumbnails,
   preloads neighbours. The set is kept in the page address (#entre-mesas). */
(function () {
    const data = window.MAGU_REEL || {};

    /* Turn a set description into the list of frames, in numeric order. */
    function pad(n) { return String(n).padStart(3, "0"); }
    function buildFrames(set) {
        const ext = set.ext || "webp";
        const out = [];
        for (let n = 1; n <= set.count; n++) {
            out.push({
                src: set.folder + "/frame-" + pad(n) + "." + ext,
                thumb: set.thumbs === false ? "" : set.folder + "/thumb-" + pad(n) + ".webp"
            });
        }
        return out;
    }
    const sets = (Array.isArray(data.sets) ? data.sets : []).filter((s) => s && s.folder && s.count > 0);
    const root = document.getElementById("reel");
    if (!root || !sets.length) return;

    let current = sets[0];
    let frames = buildFrames(current);

    const img = document.getElementById("reel-image");
    const stage = document.getElementById("reel-stage");
    const counter = document.getElementById("reel-counter");
    const prevBtn = document.getElementById("reel-prev");
    const nextBtn = document.getElementById("reel-next");
    const thumbsList = document.getElementById("reel-thumbs");
    const tabsBox = document.getElementById("reel-sets");

    let index = 0;
    let thumbBtns = [];
    const tabBtns = [];
    const preloaded = new Set();

    function t(key, fallback) {
        const v = window.MAGU && MAGU.t ? MAGU.t(key) : "";
        return v || fallback;
    }

    function frameAlt(i) {
        return t("reel.frameAlt", "{title}, frame {n} of {total}")
            .replace("{title}", current.title)
            .replace("{n}", String(i + 1))
            .replace("{total}", String(frames.length));
    }

    function preload(i) {
        const n = (i + frames.length) % frames.length;
        const src = frames[n].src;
        if (preloaded.has(src)) return;
        preloaded.add(src);
        const probe = new Image();
        probe.src = src;
    }

    function buildThumbs() {
        frames.forEach((f, i) => {
            const li = document.createElement("li");
            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = "reel-thumb";
            btn.dataset.index = String(i);
            const th = document.createElement("img");
            th.src = f.thumb || f.src;
            th.alt = "";
            th.width = 296;
            th.height = 229;
            th.loading = "lazy";
            th.decoding = "async";
            th.draggable = false;
            btn.appendChild(th);
            btn.addEventListener("click", () => go(i));
            li.appendChild(btn);
            thumbsList.appendChild(li);
            thumbBtns.push(btn);
        });
    }

    function labels() {
        if (tabsBox) tabsBox.setAttribute("aria-label", t("reel.sets", "Choose a storyboard"));
        prevBtn.setAttribute("aria-label", t("reel.prev", "Previous frame"));
        nextBtn.setAttribute("aria-label", t("reel.next", "Next frame"));
        thumbBtns.forEach((btn, i) => {
            btn.setAttribute("aria-label", t("reel.goto", "Go to frame {n}").replace("{n}", i + 1));
        });
        if (img) img.alt = frameAlt(index);
        const stageLabel = t("reel.viewer", "Storyboard reel viewer");
        const viewer = root.querySelector(".reel-viewer");
        if (viewer) viewer.setAttribute("aria-label", stageLabel + ": " + current.title);
    }

    function show() {
        const f = frames[index];
        img.src = f.src;
        img.alt = frameAlt(index);
        counter.textContent = (index + 1) + " / " + frames.length;
        thumbBtns.forEach((btn, i) => {
            const active = i === index;
            btn.classList.toggle("is-active", active);
            if (active) btn.setAttribute("aria-current", "true");
            else btn.removeAttribute("aria-current");
        });
        scrollThumbIntoView(thumbBtns[index]);
        preload(index + 1);
        preload(index - 1);
    }

    /* Scroll only the thumbnail column, never the page. */
    function scrollThumbIntoView(btn) {
        const box = thumbsList.parentElement;
        if (!btn || !box) return;
        if (box.scrollHeight > box.clientHeight + 1) {
            const top = btn.offsetTop - box.offsetTop;
            if (top < box.scrollTop) box.scrollTop = top - 8;
            else if (top + btn.offsetHeight > box.scrollTop + box.clientHeight) {
                box.scrollTop = top + btn.offsetHeight - box.clientHeight + 8;
            }
        }
        if (box.scrollWidth > box.clientWidth + 1) {
            const left = btn.offsetLeft - box.offsetLeft;
            if (left < box.scrollLeft) box.scrollLeft = left - 8;
            else if (left + btn.offsetWidth > box.scrollLeft + box.clientWidth) {
                box.scrollLeft = left + btn.offsetWidth - box.clientWidth + 8;
            }
        }
    }

    function go(i) {
        index = (i + frames.length) % frames.length;
        show();
    }

    function selectSet(set, opts) {
        current = set;
        frames = buildFrames(set);
        preloaded.clear();
        thumbsList.textContent = "";
        thumbBtns = [];
        thumbsList.parentElement.scrollTop = 0;
        thumbsList.parentElement.scrollLeft = 0;
        tabBtns.forEach((b) => {
            const on = b.dataset.set === set.id;
            b.classList.toggle("is-active", on);
            b.setAttribute("aria-pressed", on ? "true" : "false");
        });
        buildThumbs();
        index = 0;
        labels();
        show();
        if (opts && opts.updateHash && history.replaceState) {
            history.replaceState(null, "", "#" + set.id);
        }
    }

    function buildTabs() {
        if (!tabsBox) return;
        sets.forEach((set) => {
            const b = document.createElement("button");
            b.type = "button";
            b.className = "reel-tab";
            b.dataset.set = set.id;
            b.textContent = set.title;
            b.addEventListener("click", () => {
                if (set !== current) selectSet(set, { updateHash: true });
            });
            tabsBox.appendChild(b);
            tabBtns.push(b);
        });
    }

    function setFromHash() {
        const id = decodeURIComponent((location.hash || "").replace(/^#/, ""));
        return sets.find((s) => s.id === id) || null;
    }

    prevBtn.addEventListener("click", () => go(index - 1));
    nextBtn.addEventListener("click", () => go(index + 1));

    document.addEventListener("keydown", (e) => {
        if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
        if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
        const el = e.target;
        if (el && el.closest && el.closest("input, textarea, select, [contenteditable]")) return;
        const menu = document.getElementById("navMenu");
        if (menu && menu.classList.contains("is-open")) return;
        e.preventDefault();
        go(index + (e.key === "ArrowRight" ? 1 : -1));
    });

    /* Swipe on touch (horizontal, mostly). Vertical scrolling stays native. */
    let sx = 0, sy = 0, tracking = false;
    stage.addEventListener("touchstart", (e) => {
        if (e.touches.length !== 1) { tracking = false; return; }
        tracking = true;
        sx = e.touches[0].clientX;
        sy = e.touches[0].clientY;
    }, { passive: true });
    stage.addEventListener("touchend", (e) => {
        if (!tracking) return;
        tracking = false;
        const t0 = e.changedTouches[0];
        const dx = t0.clientX - sx;
        const dy = t0.clientY - sy;
        if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.5) go(index + (dx < 0 ? 1 : -1));
    }, { passive: true });

    buildTabs();
    selectSet(setFromHash() || sets[0]);
    window.addEventListener("hashchange", () => {
        const s = setFromHash();
        if (s && s !== current) selectSet(s);
    });

    /* Keep translated labels in sync when the language switch changes
       (js/i18n.js sets data-lang on <html> every time it applies a language). */
    new MutationObserver(labels).observe(document.documentElement, { attributes: true, attributeFilter: ["data-lang"] });
})();
