(function() {
    if (window.__gmPolyfillLoaded) return;
    window.__gmPolyfillLoaded = true;

    window.unsafeWindow = window;

    // 1. GM Storage (synchronous in-memory cache backed by Android SharedPreferences)
    let __gmStore = {};
    try {
        __gmStore = JSON.parse(AndroidBridge.gmGetAllValues() || "{}");
    } catch (e) {
        __gmStore = {};
    }

    function GM_getValue(key, defaultValue) {
        if (Object.prototype.hasOwnProperty.call(__gmStore, key)) {
            return __gmStore[key];
        }
        return defaultValue;
    }

    function GM_setValue(key, value) {
        __gmStore[key] = value;
        try {
            AndroidBridge.gmSetValue(String(key), JSON.stringify(value));
        } catch (e) {}
    }

    function GM_deleteValue(key) {
        delete __gmStore[key];
        try {
            AndroidBridge.gmDeleteValue(String(key));
        } catch (e) {}
    }

    function GM_listValues() {
        return Object.keys(__gmStore);
    }

    // 2. GM_getResourceText
    const __resCache = {};
    function GM_getResourceText(name) {
        if (Object.prototype.hasOwnProperty.call(__resCache, name)) {
            return __resCache[name];
        }
        try {
            const txt = AndroidBridge.getResourceText(String(name));
            __resCache[name] = txt || "";
            return __resCache[name];
        } catch (e) {
            return "";
        }
    }

    // 3. GM_addElement
    function GM_addElement(parentOrTag, tagOrAttrs, maybeAttrs) {
        let parent = document.head || document.documentElement;
        let tagName = parentOrTag;
        let attrs = tagOrAttrs;
        if (typeof parentOrTag !== "string") {
            parent = parentOrTag || parent;
            tagName = tagOrAttrs;
            attrs = maybeAttrs;
        }
        const el = document.createElement(tagName);
        if (attrs && typeof attrs === "object") {
            for (const [k, v] of Object.entries(attrs)) {
                if (k === "textContent") {
                    el.textContent = v;
                } else {
                    el.setAttribute(k, v);
                }
            }
        }
        parent.appendChild(el);
        return el;
    }

    // 4. GM_registerMenuCommand / GM_unregisterMenuCommand
    let __menuSeq = 0;
    const __menuMap = new Map();
    function __syncMenu() {
        try {
            const items = [];
            for (const [id, item] of __menuMap.entries()) {
                items.push({ id, title: item.title });
            }
            AndroidBridge.onMenuUpdated(JSON.stringify(items));
        } catch (e) {}
    }

    function GM_registerMenuCommand(name, fn) {
        const title = String(name);
        for (const [existingId, item] of __menuMap.entries()) {
            if (item.title === title) {
                item.fn = fn;
                __syncMenu();
                return existingId;
            }
        }
        const id = "menu_" + (++__menuSeq);
        __menuMap.set(id, { title, fn });
        __syncMenu();
        return id;
    }

    function GM_unregisterMenuCommand(id) {
        if (__menuMap.delete(id)) {
            __syncMenu();
        }
    }

    window.__gmInvokeMenu = function(id) {
        const item = __menuMap.get(id);
        if (item && typeof item.fn === "function") {
            try {
                item.fn();
            } catch (e) {
                console.error("Menu command error:", e);
            }
        }
    };

    // 5. GM_openInTab
    function GM_openInTab(url, options) {
        try {
            AndroidBridge.openUrl(String(url));
        } catch (e) {
            window.open(url, "_blank");
        }
        return { closed: false, close: function() {} };
    }

    // 6. GM_xmlhttpRequest
    let __xhrSeq = 0;
    const __xhrPending = {};

    function __base64ToUint8Array(base64) {
        const bin = atob(base64);
        const len = bin.length;
        const bytes = new Uint8Array(len);
        for (let i = 0; i < len; i++) {
            bytes[i] = bin.charCodeAt(i);
        }
        return bytes;
    }

    window.__gmXhrDone = function(reqId) {
        const entry = __xhrPending[reqId];
        if (!entry) return;
        delete __xhrPending[reqId];
        const details = entry.details;
        try {
            const raw = AndroidBridge.takeXhrResult(reqId);
            if (!raw) {
                if (typeof details.onerror === "function") {
                    details.onerror({ status: 0, statusText: "Empty response", error: "Empty response" });
                }
                return;
            }
            const res = JSON.parse(raw);
            if (!res.ok) {
                if (res.timeout && typeof details.ontimeout === "function") {
                    details.ontimeout(res);
                } else if (typeof details.onerror === "function") {
                    details.onerror(res);
                }
                return;
            }

            const rt = (details.responseType || "").toLowerCase();
            let responseObj = res.responseText || "";
            let responseText = res.responseText || "";

            if (rt === "arraybuffer" || rt === "blob") {
                const bytes = res.base64 ? __base64ToUint8Array(res.base64) : new Uint8Array(0);
                if (rt === "arraybuffer") {
                    responseObj = bytes.buffer;
                } else {
                    responseObj = new Blob([bytes], { type: res.contentType || "application/octet-stream" });
                }
                responseText = "";
            } else if (rt === "json") {
                try {
                    responseObj = JSON.parse(responseText);
                } catch (e) {
                    responseObj = null;
                }
            } else if (rt === "document") {
                try {
                    responseObj = new DOMParser().parseFromString(responseText, "text/html");
                } catch (e) {
                    responseObj = null;
                }
            }

            const gmResponse = {
                status: res.status || 200,
                statusText: res.statusText || "OK",
                readyState: 4,
                responseHeaders: res.responseHeaders || "",
                finalUrl: res.finalUrl || details.url,
                responseText: responseText,
                response: responseObj,
                context: details.context
            };

            if (typeof details.onload === "function") {
                details.onload(gmResponse);
            }
            if (typeof entry.resolve === "function") {
                entry.resolve(gmResponse);
            }
        } catch (err) {
            if (typeof details.onerror === "function") {
                details.onerror({ status: 0, statusText: String(err), error: String(err) });
            }
            if (typeof entry.reject === "function") {
                entry.reject(err);
            }
        }
    };

    function GM_xmlhttpRequest(details) {
        const reqId = ++__xhrSeq;
        const payload = {
            url: details.url,
            method: (details.method || "GET").toUpperCase(),
            headers: details.headers || {},
            data: typeof details.data === "string" ? details.data : null,
            responseType: (details.responseType || "text").toLowerCase(),
            timeout: details.timeout || 30000,
            anonymous: !!details.anonymous,
            cookie: document.cookie || ""
        };
        __xhrPending[reqId] = { details };
        try {
            AndroidBridge.gmXhr(reqId, JSON.stringify(payload));
        } catch (e) {
            delete __xhrPending[reqId];
            if (typeof details.onerror === "function") {
                details.onerror({ status: 0, error: String(e) });
            }
        }
        return {
            abort: function() {
                delete __xhrPending[reqId];
                try { AndroidBridge.gmXhrAbort(reqId); } catch (e) {}
            }
        };
    }

    // 7. Expose GM_* and GM.*
    window.GM_getValue = GM_getValue;
    window.GM_setValue = GM_setValue;
    window.GM_deleteValue = GM_deleteValue;
    window.GM_listValues = GM_listValues;
    window.GM_getResourceText = GM_getResourceText;
    window.GM_addElement = GM_addElement;
    window.GM_registerMenuCommand = GM_registerMenuCommand;
    window.GM_unregisterMenuCommand = GM_unregisterMenuCommand;
    window.GM_openInTab = GM_openInTab;
    window.GM_xmlhttpRequest = GM_xmlhttpRequest;

    window.GM = {
        getValue: (k, d) => Promise.resolve(GM_getValue(k, d)),
        setValue: (k, v) => Promise.resolve(GM_setValue(k, v)),
        deleteValue: (k) => Promise.resolve(GM_deleteValue(k)),
        listValues: () => Promise.resolve(GM_listValues()),
        getResourceText: (n) => Promise.resolve(GM_getResourceText(n)),
        addElement: (a, b, c) => Promise.resolve(GM_addElement(a, b, c)),
        registerMenuCommand: (n, f) => Promise.resolve(GM_registerMenuCommand(n, f)),
        unregisterMenuCommand: (id) => Promise.resolve(GM_unregisterMenuCommand(id)),
        openInTab: (u, o) => GM_openInTab(u, o),
        xmlHttpRequest: (d) => new Promise((resolve, reject) => {
            const reqId = ++__xhrSeq;
            const payload = {
                url: d.url,
                method: (d.method || "GET").toUpperCase(),
                headers: d.headers || {},
                data: typeof d.data === "string" ? d.data : null,
                responseType: (d.responseType || "text").toLowerCase(),
                timeout: d.timeout || 30000,
                anonymous: !!d.anonymous,
                cookie: document.cookie || ""
            };
            __xhrPending[reqId] = { details: d, resolve, reject };
            AndroidBridge.gmXhr(reqId, JSON.stringify(payload));
        })
    };

    // 8. window.onurlchange polyfill
    let __lastUrl = location.href;
    function __notifyUrlChange() {
        const cur = location.href;
        if (cur !== __lastUrl) {
            __lastUrl = cur;
            const ev = { url: cur };
            if (typeof window.onurlchange === "function") {
                try { window.onurlchange(ev); } catch (e) {}
            }
            window.dispatchEvent(new CustomEvent("urlchange", { detail: ev }));
        }
    }
    const _pushState = history.pushState;
    history.pushState = function() {
        const r = _pushState.apply(this, arguments);
        __notifyUrlChange();
        return r;
    };
    const _replaceState = history.replaceState;
    history.replaceState = function() {
        const r = _replaceState.apply(this, arguments);
        __notifyUrlChange();
        return r;
    };
    window.addEventListener("popstate", __notifyUrlChange);
    window.addEventListener("hashchange", __notifyUrlChange);

    // 9. Blob download interceptor for WebView (handles both .click() and dispatchEvent(MouseEvent('click')))
    const __blobRegistry = new Map();
    const _createObjectURL = URL.createObjectURL.bind(URL);
    const _revokeObjectURL = URL.revokeObjectURL.bind(URL);
    URL.createObjectURL = function(obj) {
        const url = _createObjectURL(obj);
        if (obj instanceof Blob) {
            __blobRegistry.set(url, obj);
        }
        return url;
    };
    URL.revokeObjectURL = function(url) {
        setTimeout(() => __blobRegistry.delete(url), 30000);
        return _revokeObjectURL(url);
    };

    function __saveBlobChunked(blob, filename, mimeType) {
        const transferId = AndroidBridge.beginFileSave(filename, mimeType || blob.type || "application/octet-stream");
        if (!transferId) return;
        const CHUNK_SIZE = 512 * 1024;
        let offset = 0;

        function nextChunk() {
            if (offset >= blob.size) {
                AndroidBridge.finishFileSave(transferId);
                return;
            }
            const slice = blob.slice(offset, offset + CHUNK_SIZE);
            const reader = new FileReader();
            reader.onloadend = function() {
                const dataUrl = reader.result || "";
                const comma = dataUrl.indexOf(",");
                const b64 = comma >= 0 ? dataUrl.slice(comma + 1) : dataUrl;
                AndroidBridge.appendFileChunk(transferId, b64);
                offset += CHUNK_SIZE;
                nextChunk();
            };
            reader.onerror = function() {
                AndroidBridge.abortFileSave(transferId);
            };
            reader.readAsDataURL(slice);
        }
        nextChunk();
    }

    function __handleAnchorDownload(anchor) {
        try {
            if (!(anchor instanceof HTMLAnchorElement)) return false;
            const href = anchor.href || "";
            const dlAttr = anchor.getAttribute("download");
            const dlName = anchor.download || dlAttr;
            if (href.startsWith("blob:") && (dlName !== null && dlName !== undefined)) {
                const filename = dlName || ("download_" + Date.now());
                const regBlob = __blobRegistry.get(href);
                if (regBlob) {
                    __saveBlobChunked(regBlob, filename, regBlob.type);
                } else {
                    fetch(href).then(r => r.blob()).then(b => __saveBlobChunked(b, filename, b.type)).catch(console.error);
                }
                return true;
            }
        } catch (e) {
            console.error("Download intercept error:", e);
        }
        return false;
    }

    const _origAnchorClick = HTMLAnchorElement.prototype.click;
    HTMLAnchorElement.prototype.click = function() {
        if (__handleAnchorDownload(this)) return;
        return _origAnchorClick.apply(this, arguments);
    };

    const _origDispatchEvent = EventTarget.prototype.dispatchEvent;
    EventTarget.prototype.dispatchEvent = function(event) {
        if (event && event.type === "click" && __handleAnchorDownload(this)) {
            return true;
        }
        return _origDispatchEvent.apply(this, arguments);
    };
})();
