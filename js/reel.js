/* Storyboard Reel viewer. Reads window.MAGU_REEL (js/reel-data.js).
   Prev/next buttons, ← → keys, swipe, clickable thumbnails, preloads neighbours. */
(function () {
    const data = window.MAGU_REEL || {};
    const frames = Array.isArray(data.frames) ? data.frames : [];
    const root = document.getElementById("reel");
    if (!root || !frames.length) return;

    const img = document.getElementById("reel-image");
    const stage = document.getElementById("reel-stage");
    const caption = document.getElementById("reel-caption");
    const counter = document.getElementById("reel-counter");
    const prevBtn = document.getElementById("reel-prev");
    const nextBtn = document.getElementById("reel-next");
    const thumbsList = document.getElementById("reel-thumbs");
    const video = document.getElementById("reel-video");
    const videoNote = document.getElementById("reel-video-note");

    let index = 0;
    const thumbBtns = [];
    const preloaded = new Set();

    function t(key, fallback) {
        const v = window.MAGU && MAGU.t ? MAGU.t(key) : "";
        return v || fallback;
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
        prevBtn.setAttribute("aria-label", t("reel.prev", "Previous frame"));
        nextBtn.setAttribute("aria-label", t("reel.next", "Next frame"));
        thumbBtns.forEach((btn, i) => {
            btn.setAttribute("aria-label", t("reel.goto", "Go to frame {n}").replace("{n}", i + 1));
        });
        refreshVideoNote();
    }

    function refreshVideoNote() {
        if (videoNote) videoNote.hidden = !!(data.video && data.video.src);
    }

    function show() {
        const f = frames[index];
        img.src = f.src;
        img.alt = f.caption || "";
        caption.textContent = f.caption || "";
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

    prevBtn.addEventListener("click", () => go(index - 1));
    nextBtn.addEventListener("click", () => go(index + 1));

    document.addEventListener("keydown", (e) => {
        if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
        if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
        const el = e.target;
        if (el && el.closest && el.closest("video, input, textarea, select, [contenteditable]")) return;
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

    /* Reference video: only attach a source when one is configured. */
    if (video && data.video) {
        if (data.video.poster) video.poster = data.video.poster;
        if (data.video.src) {
            const source = document.createElement("source");
            source.src = data.video.src;
            video.appendChild(source);
            video.load();
        }
    }

    buildThumbs();
    labels();
    show();

    /* Keep translated labels in sync when the language switch changes
       (js/i18n.js sets data-lang on <html> every time it applies a language). */
    new MutationObserver(labels).observe(document.documentElement, { attributes: true, attributeFilter: ["data-lang"] });
})();
