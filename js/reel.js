/* Storyboard Reel page. Reads window.MAGU_REEL (js/reel-data.js).

   Layout (after the reference portfolio): the stories are stacked one under the
   other on one scrolling page. Each story is a block with its title centred above
   a large frame, a chevron arrow on each side of the frame, and a horizontal strip
   of thumbnails underneath. There is no lightbox: clicking the large frame does
   nothing, like the reference.

   Controls per story: side arrows, swipe, clickable thumbnails, and the ← → keys
   (they act on the story that was used last, or the one in the middle of the screen).
   Thumbnails load lazily; only the current frame and its neighbours are loaded. */
(function () {
    const data = window.MAGU_REEL || {};
    const sets = (Array.isArray(data.sets) ? data.sets : []).filter((s) => s && s.folder && s.count > 0);
    const root = document.getElementById("reel-stories");
    if (!root || !sets.length) return;

    function t(key, fallback) {
        const v = window.MAGU && MAGU.t ? MAGU.t(key) : "";
        return v || fallback;
    }
    const pad = (n) => String(n).padStart(3, "0");

    const CHEVRON_L = '<svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-8 7 8 7"/></svg>';
    const CHEVRON_R = '<svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5l8 7-8 7"/></svg>';

    const stories = [];
    let active = null;

    function createStory(set) {
        const ext = set.ext || "webp";
        const total = set.count;
        const frameSrc = (n) => set.folder + "/frame-" + pad(n) + "." + ext;
        const thumbSrc = (n) => set.folder + "/thumb-" + pad(n) + ".webp";

        const section = document.createElement("section");
        section.className = "story";
        section.id = set.id;

        const title = document.createElement("h2");
        title.className = "story-title";
        title.id = set.id + "-title";
        title.textContent = set.title;
        section.setAttribute("aria-labelledby", title.id);

        const viewer = document.createElement("div");
        viewer.className = "story-viewer";
        viewer.setAttribute("role", "group");
        viewer.setAttribute("aria-roledescription", "carousel");

        const prev = document.createElement("button");
        prev.type = "button";
        prev.className = "story-arrow story-arrow--prev";
        prev.innerHTML = CHEVRON_L;

        const next = document.createElement("button");
        next.type = "button";
        next.className = "story-arrow story-arrow--next";
        next.innerHTML = CHEVRON_R;

        const stage = document.createElement("div");
        stage.className = "story-stage";
        const img = document.createElement("img");
        img.width = 1024;
        img.height = 791;
        img.decoding = "async";
        img.draggable = false;
        img.loading = "lazy";
        stage.appendChild(img);

        viewer.append(prev, stage, next);

        const counter = document.createElement("p");
        counter.className = "story-counter";
        counter.setAttribute("role", "status");
        counter.setAttribute("aria-live", "polite");
        counter.setAttribute("aria-atomic", "true");

        const thumbsNav = document.createElement("nav");
        thumbsNav.className = "story-thumbs";
        const list = document.createElement("ol");
        list.className = "story-thumb-list";
        thumbsNav.appendChild(list);

        section.append(title, viewer, counter, thumbsNav);
        root.appendChild(section);

        let index = 0;
        const thumbBtns = [];
        const preloaded = new Set();

        for (let n = 1; n <= total; n++) {
            const li = document.createElement("li");
            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = "story-thumb";
            const th = document.createElement("img");
            th.alt = "";
            th.width = 296;
            th.height = 229;
            th.loading = "lazy";
            th.decoding = "async";
            th.draggable = false;
            th.dataset.src = set.thumbs === false ? frameSrc(n) : thumbSrc(n);
            btn.appendChild(th);
            btn.addEventListener("click", () => { setActive(story); go(n - 1); });
            li.appendChild(btn);
            list.appendChild(li);
            thumbBtns.push(btn);
        }

        /* Load thumbnail images only when the strip is near the screen. */
        if ("IntersectionObserver" in window) {
            const io = new IntersectionObserver((entries) => {
                if (!entries.some((e) => e.isIntersecting)) return;
                list.querySelectorAll("img[data-src]").forEach((im) => {
                    im.src = im.dataset.src;
                    delete im.dataset.src;
                });
                io.disconnect();
            }, { rootMargin: "150px 0px" });
            io.observe(list);
        } else {
            list.querySelectorAll("img[data-src]").forEach((im) => { im.src = im.dataset.src; });
        }

        function frameAlt(i) {
            return t("reel.frameAlt", "{title}, frame {n} of {total}")
                .replace("{title}", set.title)
                .replace("{n}", String(i + 1))
                .replace("{total}", String(total));
        }

        function preload(i) {
            const n = ((i % total) + total) % total + 1;
            const src = frameSrc(n);
            if (preloaded.has(src)) return;
            preloaded.add(src);
            const probe = new Image();
            probe.src = src;
        }

        function scrollThumbIntoView(btn) {
            if (!btn) return;
            if (list.scrollWidth > list.clientWidth + 1) {
                const left = btn.offsetLeft - list.offsetLeft;
                const target = left - (list.clientWidth - btn.offsetWidth) / 2;
                list.scrollTo({ left: Math.max(0, target), behavior: "smooth" });
            }
        }

        function show() {
            img.src = frameSrc(index + 1);
            img.alt = frameAlt(index);
            counter.textContent = (index + 1) + " / " + total;
            thumbBtns.forEach((btn, i) => {
                const on = i === index;
                btn.classList.toggle("is-active", on);
                if (on) btn.setAttribute("aria-current", "true");
                else btn.removeAttribute("aria-current");
            });
            scrollThumbIntoView(thumbBtns[index]);
            preload(index + 1);
            preload(index - 1);
        }

        function go(i) {
            index = ((i % total) + total) % total;
            show();
        }

        function labels() {
            prev.setAttribute("aria-label", t("reel.prev", "Previous frame") + ": " + set.title);
            next.setAttribute("aria-label", t("reel.next", "Next frame") + ": " + set.title);
            viewer.setAttribute("aria-label", t("reel.viewer", "Storyboard reel viewer") + ": " + set.title);
            thumbsNav.setAttribute("aria-label", t("reel.thumbs", "Reel frames") + ": " + set.title);
            thumbBtns.forEach((btn, i) => {
                btn.setAttribute("aria-label", t("reel.goto", "Go to frame {n}").replace("{n}", i + 1));
            });
            img.alt = frameAlt(index);
        }

        prev.addEventListener("click", () => { setActive(story); go(index - 1); });
        next.addEventListener("click", () => { setActive(story); go(index + 1); });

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
            const p = e.changedTouches[0];
            const dx = p.clientX - sx;
            const dy = p.clientY - sy;
            if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.5) {
                setActive(story);
                go(index + (dx < 0 ? 1 : -1));
            }
        }, { passive: true });

        const story = { set, section, go, labels, getIndex: () => index };
        section.addEventListener("pointerdown", () => setActive(story));
        section.addEventListener("focusin", () => setActive(story));
        labels();
        show();
        return story;
    }

    function setActive(story) {
        active = story;
    }

    /* The story in the middle of the screen, used when nothing was clicked yet. */
    function storyInView() {
        const mid = window.innerHeight / 2;
        let best = null, bestDist = Infinity;
        stories.forEach((s) => {
            const r = s.section.getBoundingClientRect();
            if (r.bottom < 0 || r.top > window.innerHeight) return;
            const d = Math.abs((r.top + r.bottom) / 2 - mid);
            if (d < bestDist) { bestDist = d; best = s; }
        });
        return best;
    }

    sets.forEach((set) => stories.push(createStory(set)));

    document.addEventListener("keydown", (e) => {
        if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
        if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
        const el = e.target;
        if (el && el.closest && el.closest("input, textarea, select, [contenteditable]")) return;
        const menu = document.getElementById("navMenu");
        if (menu && menu.classList.contains("is-open")) return;
        const story = active || storyInView();
        if (!story) return;
        e.preventDefault();
        story.go(story.getIndex() + (e.key === "ArrowRight" ? 1 : -1));
    });

    /* Deep link: storyboard-reel.html#the-pet-ordeal scrolls to that story. */
    function scrollToHash() {
        const id = decodeURIComponent((location.hash || "").replace(/^#/, ""));
        const s = stories.find((x) => x.set.id === id);
        if (s) s.section.scrollIntoView({ block: "start" });
    }
    if (location.hash) window.addEventListener("load", () => setTimeout(scrollToHash, 50));
    window.addEventListener("hashchange", scrollToHash);

    new MutationObserver(() => stories.forEach((s) => s.labels()))
        .observe(document.documentElement, { attributes: true, attributeFilter: ["data-lang"] });
})();
