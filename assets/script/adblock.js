(function() {
    if (window.__adblockLoaded) return;
    window.__adblockLoaded = true;

    const SCRIPT_ID_PREFIX = "FullPictureLoad";

    // 1. Generic CSS rules for common ad slots & sticky bottom banners
    const adCss = `
        ins.adsbygoogle,
        [id^="div-gpt-ad"],
        [id*="google_ads_iframe"],
        [class*="adsbox"],
        [class*="ad-banner"],
        [class*="ad_banner"],
        [id*="ad-banner"],
        [id*="ad_banner"],
        [class*="bottom-ad"],
        [class*="bottom_ad"],
        [id*="bottom-ad"],
        [id*="bottom_ad"],
        [class*="footer-ad"],
        [class*="footer_ad"],
        [class*="float-ad"],
        [class*="floating-ad"],
        [class*="sticky-ad"],
        [class*="popup-ad"],
        [id*="float_ad"],
        [id*="floating_ad"],
        iframe[src*="exoclick"],
        iframe[src*="juicyads"],
        iframe[src*="trafficjunky"],
        iframe[src*="doubleclick"],
        iframe[src*="googlesyndication"],
        iframe[src*="adsterra"],
        iframe[src*="propeller"],
        iframe[src*="a-ads.com"],
        iframe[src*="realsrv.com"],
        iframe[src*="tsyndicate.com"],
        a[href*="exoclick.com"] > img,
        a[href*="juicyads.com"] > img,
        a[href*="trafficjunky"] > img,
        a[href*="doubleclick.net"] > img {
            display: none !important;
            visibility: hidden !important;
            height: 0 !important;
            min-height: 0 !important;
            pointer-events: none !important;
        }
    `;

    function injectAdStyle() {
        if (document.getElementById("__shanghua_adblock_css")) return;
        const style = document.createElement("style");
        style.id = "__shanghua_adblock_css";
        style.textContent = adCss;
        (document.head || document.documentElement).appendChild(style);
    }

    function isOwnScriptElement(el) {
        if (!el || !el.tagName) return false;
        let cur = el;
        while (cur && cur !== document.body && cur !== document.documentElement) {
            const id = cur.id || "";
            const cls = typeof cur.className === "string" ? cur.className : "";
            if (id.includes(SCRIPT_ID_PREFIX) || cls.includes(SCRIPT_ID_PREFIX) ||
                id === "FixedMenu" || id === "alertBox" || cls.includes("fancybox")) {
                return true;
            }
            cur = cur.parentElement;
        }
        return false;
    }

    const AD_HREF_RE = /(doubleclick|googlesyndication|exoclick|juicyads|trafficjunky|popads|popcash|adsterra|propeller|clickadu|hilltopads|monetag|realsrv|tsyndicate|a-ads\.com|bet365|1xbet|casino|slot|porn|livejasmin|chaturbate|stripchat|cam4|bongacams)/i;
    const AD_IMG_RE = /(\/ads?\/|\/adv\/|\/banner|\/pop\/|doubleclick|exoclick|juicyads|trafficjunky|adsterra|realsrv|tsyndicate)/i;

    function getBaseHost(hostname) {
        const parts = (hostname || "").split(".");
        if (parts.length >= 2) return parts.slice(-2).join(".");
        return hostname || "";
    }

    function hideElement(el) {
        if (!el || el.dataset.__adHidden) return;
        el.dataset.__adHidden = "1";
        el.style.setProperty("display", "none", "important");
        el.style.setProperty("visibility", "hidden", "important");
        el.style.setProperty("height", "0", "important");
    }

    function scanAndRemoveAds(root) {
        if (!window.__adblockEnabled) return;
        const scope = root && root.querySelectorAll ? root : document;
        const pageBaseHost = getBaseHost(location.hostname);

        // A. Check fixed/sticky bottom containers with images/iframes
        const allNodes = scope.querySelectorAll("div, section, aside, footer, ins, iframe, a, body > *, html > *");
        const vh = window.innerHeight || 800;

        for (let i = 0; i < allNodes.length; i++) {
            const el = allNodes[i];
            if (el.dataset.__adHidden || isOwnScriptElement(el)) continue;

            const tag = el.tagName;
            if (tag === "BODY" || tag === "HEAD" || tag === "HTML" || tag === "SCRIPT" || tag === "STYLE") continue;

            // Check <a> wrapping banner <img>
            if (tag === "A") {
                const href = el.getAttribute("href") || "";
                const img = el.querySelector("img");
                if (img) {
                    const src = img.getAttribute("src") || img.getAttribute("data-src") || "";
                    if (AD_HREF_RE.test(href) || AD_IMG_RE.test(src)) {
                        hideElement(el);
                        continue;
                    }
                    // External link + wide banner aspect ratio
                    if (href.startsWith("http")) {
                        try {
                            const linkHost = getBaseHost(new URL(href).hostname);
                            if (linkHost && linkHost !== pageBaseHost) {
                                const rect = img.getBoundingClientRect();
                                if (rect.width > 180 && rect.height > 25 && rect.height <= 180 && (rect.width / rect.height) >= 3.0) {
                                    hideElement(el);
                                    continue;
                                }
                            }
                        } catch (e) {}
                    }
                }
            }

            // Check fixed/sticky/absolute elements: bottom/top banners OR invisible full-screen clickjacking overlays
            if (tag === "DIV" || tag === "SECTION" || tag === "ASIDE" || tag === "IFRAME" || tag === "INS" || tag === "A") {
                const st = window.getComputedStyle(el);
                const rect = el.getBoundingClientRect();
                const vw = window.innerWidth || 360;

                // Invisible clickjacking overlay covering large area
                if ((st.position === "fixed" || st.position === "absolute") &&
                    rect.width >= vw * 0.5 && rect.height >= vh * 0.35 &&
                    (parseFloat(st.opacity) === 0 || (st.backgroundColor === "rgba(0, 0, 0, 0)" && el.innerText.trim() === "" && !el.querySelector("img, video, canvas")))) {
                    const z = parseInt(st.zIndex, 10);
                    if (!isNaN(z) && z >= 10) {
                        hideElement(el);
                        continue;
                    }
                }

                if (tag !== "A" && (st.position === "fixed" || st.position === "sticky")) {
                    const isNearBottom = rect.bottom >= vh - 80 && rect.height >= 25 && rect.height <= 280;
                    const isNearTop = rect.top <= 60 && rect.height >= 25 && rect.height <= 160 && tag !== "HEADER";
                    if (isNearBottom || isNearTop) {
                        const hasMedia = !!el.querySelector("iframe, ins, img, canvas") || !!el.shadowRoot || (st.backgroundImage && st.backgroundImage !== "none");
                        const z = parseInt(st.zIndex, 10);
                        const textLen = (el.innerText || "").trim().length;
                        if (hasMedia && (textLen <= 30 || (!isNaN(z) && z >= 999) || tag === "IFRAME" || tag === "INS")) {
                            const links = el.querySelectorAll("a");
                            if (links.length <= 4) {
                                hideElement(el);
                            }
                        }
                    }
                }
            }
        }
    }

    window.__adblockEnabled = true;
    injectAdStyle();

    // Block third-party window.open popups
    const _origWindowOpen = window.open;
    window.open = function(url, target, features) {
        if (window.__adblockEnabled && typeof url === "string" && url.startsWith("http")) {
            try {
                const targetBase = getBaseHost(new URL(url).hostname);
                const curBase = getBaseHost(location.hostname);
                if (targetBase && curBase && targetBase !== curBase) {
                    console.log("Blocked popup:", url);
                    return null;
                }
            } catch (e) {}
        }
        return _origWindowOpen ? _origWindowOpen.apply(window, arguments) : null;
    };

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", () => scanAndRemoveAds(document));
    } else {
        scanAndRemoveAds(document);
    }

    // Re-scan after images finish loading (for accurate bounding rects) and on DOM mutations
    setTimeout(() => scanAndRemoveAds(document), 1200);
    setTimeout(() => scanAndRemoveAds(document), 3000);

    let scanTimer = null;
    const observer = new MutationObserver(() => {
        if (!window.__adblockEnabled) return;
        if (scanTimer) clearTimeout(scanTimer);
        scanTimer = setTimeout(() => scanAndRemoveAds(document), 300);
    });
    if (document.documentElement) {
        observer.observe(document.documentElement, { childList: true, subtree: true });
    }
})();
