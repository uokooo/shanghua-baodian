// ==UserScript==
// @name         Full_Picture_Load_AllUtils
// @namespace    https://greasyfork.org/users/20361
// @version      2026.12.15.20
// @description  自用函式庫
// @author       德克斯DEX
// ==/UserScript==

const AllUtils = (() => {
	"use strict";

	const getConfig = (isM = false) => {
		const default_Config = {
			colorThemes: "dark"
		};
		let newWindowData = localStorage.getItem("newWindowData");
		if (newWindowData == null) {
			localStorage.setItem("newWindowData", JSON.stringify(default_Config));
			newWindowData = {};
		} else if (isString(newWindowData)) {
			newWindowData = JSON.parse(newWindowData);
		}
		const config = Object.assign(default_Config, newWindowData);
		return config;
	};

	const debug = (str, obj = "", title = "debug") => console.log(`%c[Full Picture Load] ${title}:`, "color: #000;background-color: #C9FFC9;", str, obj);
	const delay = (time) => new Promise(resolve => setTimeout(resolve, time));

	const typeOf = (object) => Object.prototype.toString.call(object).replace("[object ", "").replace("]", "");
	const isString = (str) => typeOf(str) === "String";
	const isNumber = num => typeof num === "number" && typeOf(num) === "Number" && Number.isFinite(num);
	const isArray = (arr) => typeOf(arr) === "Array";
	const isObject = (obj) => typeOf(obj) === "Object";
	const isArrayBuffer = b => typeOf(b) === "ArrayBuffer";
	const isFn = fn => typeOf(fn).endsWith("Function");
	const isEl = (e) => typeOf(e).endsWith("Element") || typeOf(e) === "DocumentFragment";

	const sanitizerPolicy = window.trustedTypes?.createPolicy("AllUtils_20261117", {
		createHTML: (string) => string
	});
	const safeHtml = (html) => sanitizerPolicy ? sanitizerPolicy.createHTML(html) : html;

	class ElementNode {

		constructor(selector, contextNode) {
			if (!document.getElementById("ElementNodeCSS")) {
				const style = document.createElement("style");
				style.id = "ElementNodeCSS";
				style.type = "text/css";
				style.textContent = ".elementHidden{display:none!important}";
				document.head.append(style);
			}

			let allNodes = [];

			if (isString(contextNode)) {
				contextNode = new ElementNode(contextNode).node;
			}

			if (isEl(selector)) {
				allNodes.push(selector);
			} else if (isArray(selector)) {
				const elements = selector.filter(el => isEl(el) && typeOf(el) != "DocumentFragment" && typeOf(el) != "HTMLDocument");
				if (elements.length) {
					allNodes.push(...elements);
				}
				const selectors = selector.filter(el => isString(el) || isObject(el));
				if (selectors.length) {
					const nodes = selectors.map(_selector => new ElementNode(_selector, contextNode).nodes).flat();
					if (nodes.length) {
						allNodes.push(...nodes);
					}
				}
			} else if (isObject(selector)) {
				let {
					s: cssSelector,
					t: textPart
				} = selector;
				if (cssSelector && textPart) {
					if (isArray(cssSelector)) {
						cssSelector = cssSelector.join(",");
					}
					allNodes.push(...(contextNode || document).querySelectorAll(cssSelector));
					if (isArray(textPart)) {
						allNodes = allNodes.filter(el => textPart.some(t => el.textContent.includes(t)));
					} else {
						allNodes = allNodes.filter(el => el.textContent.includes(textPart));
					}
				}
			} else {
				selector = selector.trim();
				if (["//", "id(", ".//"].some(s => selector.startsWith(s))) {
					const ownerDoc = contextNode ? (contextNode.ownerDocument || contextNode) : document;
					const results = ownerDoc.evaluate(
						selector,
						contextNode || ownerDoc,
						null,
						XPathResult.ORDERED_NODE_SNAPSHOT_TYPE,
						null
					);
					for (let i = 0; i < results.snapshotLength; i++) {
						allNodes.push(results.snapshotItem(i));
					}
				} else {
					const parts = this.#splitCssSelectors(selector);
					for (const part of parts) {
						if (part.includes(":text:")) {
							const [cssSelector, textPart] = part.split(":text:");
							const searchingTexts = textPart.split("|").map(t => t.trim());

							const rawNodes = [...(contextNode || document).querySelectorAll(cssSelector)];

							const filteredNodes = rawNodes.filter(node => searchingTexts.some(t => node.textContent?.includes(t)));

							allNodes.push(...filteredNodes);
						} else {
							allNodes.push(...(contextNode || document).querySelectorAll(part));
						}
					}
				}
			}

			const uniqueNodes = [...new Set(allNodes)];

			this.nodes = uniqueNodes.sort((a, b) => {
				if (a === b) return 0;
				return a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1;
			});

			this.update();
		}

		update() {
			this.length = this.nodes.length;
			this.len = this.nodes.length;
			this.has = !!this.nodes.length;
			this.all = this.nodes;
			this.node = this.nodes.at(0) || null;
			this.one = this.node;
			this.n = this.node;
		}

		at(i) {
			return this.nodes.at(i) || null;
		}

		attr(key, cb) {
			let a = this.node?.getAttribute(key)?.trim() || null;
			if (a && isFn(cb)) {
				a = cb(a);
			}
			return a;
		}

		attrs(key, cb) {
			return this.map(e => {
				let a = e.getAttribute(key)?.trim();
				if (a && isFn(cb)) {
					a = cb(a);
				}
				return a;
			});
		}

		data(d) {
			return this.node?.dataset[d] || null;
		}

		datas() {
			return this.node ? {
				...this.node.dataset
			} : this.node;
		}

		find(cb) {
			return this.nodes.find(cb);
		}

		finds(cb) {
			return this.nodes.filter(cb);
		}

		for (cb) {
			for (let i = 0, n = this.nodes.length; i < n; i++) {
				cb(this.nodes[i], i, this.nodes);
			}
		}

		map(cb) {
			return this.nodes.map(cb);
		}

		filter(cb) {
			this.nodes = this.nodes.filter(cb);
			this.update();
			return this;
		}

		sort(cb) {
			return this.nodes.sort(cb);
		}

		remove(i = null) {
			if (isNumber(i)) {
				this.nodes.at(i)?.remove();
			} else {
				requestAnimationFrame(() => {
					this.for((e) => ("remove" in e ? e.remove() : void 0));
				});
			}
		}

		hide(i = null) {
			if (isNumber(i)) {
				const node = this.nodes.at(i);
				if (node) {
					node.classList.add("elementHidden");
				}
			} else {
				requestAnimationFrame(() => {
					this.for((e) => ("style" in e ? e.classList.add("elementHidden") : void 0));
				});
			}
		}

		show(i = null) {
			if (isNumber(i)) {
				const node = this.nodes.at(i);
				if (node) {
					node.classList.remove("elementHidden");
				}
			} else {
				requestAnimationFrame(() => {
					this.for((e) => ("style" in e ? e.classList.remove("elementHidden") : void 0));
				});
			}
		}

		get src() {
			return Utils.getSrc(this.node) || null;
		}

		get srcs() {
			const srcs = this.nodes.map(el => Utils.getSrc(el)).filter(Boolean);
			return srcs.length ? srcs : [];
		}

		get currentSrc() {
			return this.node?.currentSrc || null;
		}

		get currentSrcs() {
			const currentSrcs = this.nodes.map(el => ("currentSrc" in el) ? el.currentSrc : null).filter(Boolean);
			return currentSrcs.length ? currentSrcs : [];
		}

		get srcset() {
			return Utils.getSrcset(this.node) || null;
		}

		get srcsets() {
			const srcsets = this.nodes.map(el => Utils.getSrcset(el)).filter(Boolean);
			return srcsets.length ? srcsets : [];
		}

		get bg() {
			return Utils.getBackgroundImage(this.node) || null;
		}

		get bgs() {
			const backgroundImages = this.nodes.map(el => Utils.getBackgroundImage(el)).filter(Boolean);
			return backgroundImages.length ? [...new Set(backgroundImages)] : [];
		}

		get url() {
			return this.node?.href || null;
		}

		get next() {
			return this.node?.nextElementSibling || null;
		}

		get prev() {
			return this.node?.previousElementSibling || null;
		}

		get urls() {
			const urls = this.nodes.map(e => e.href).filter(e => Boolean(e) && !String(e).includes("javascript"));
			return urls.length ? [...new Set(urls)] : [];
		}

		get text() {
			if (!this.node) return "";

			let text;
			if ("text" in this.node) {
				text = this.node.text;
			} else {
				text = this.node.textContent;
			}

			return Utils.trim(text) || null;
		}

		get firstText() {
			if (!this.node) return "";

			let text = [...this.node.childNodes].find(e => e.nodeName == "#text" && !!e.textContent?.trim())?.textContent;


			return Utils.trim(text) || null;
		}

		get texts() {
			const texts = this.nodes.map(el => Utils.trim(("text" in el) ? el.text : el.textContent)).filter(Boolean);
			return texts.length ? [...new Set(texts)] : [];
		}

		get num() {
			if (!this.node) return null;

			let text = this.text.match(/\d+/);

			return Number(text);
		}

		// 使用相對精準的選擇器取得不含小數點的最大數字
		get maxNum() {
			// 優先處理有關鍵字串的A標籤
			const last = this.find(node => ["尾页", "尾頁", "最後", "Last", "End", ">>"].some(t => node.innerText?.includes(t)) && node.href);
			if (last) {
				// console.log("A");
				let num;
				if (last.href.includes("page=")) {
					num = new URL(last.href).searchParams.get("page");
				} else {
					num = last.href.match(/\d+/g)?.at(-1);
				}
				return Number(num) || 1;
			}
			// 嘗試從字串中提取最大數字
			const nums = new Set();
			const texts = this.texts;
			if (texts.length) {
				// console.log("B");
				for (const text of texts) {
					const match = text.match(/\d+/g);
					if (match?.length) {
						for (const n of match) {
							nums.add(n);
						}
					}
				}
			}
			if (nums.size) {
				const max = [...nums].map(Number).filter(Boolean).sort((a, b) => a - b).at(-1);
				return max || 1;
			}
			return 0;
		}

		get val() {
			if (!this.node) return null;

			return ("value" in this.node && !!this.node?.value) ? this.node.value : null;
		}

		get vals() {
			const values = this.nodes.map(el => ("value" in el && !!el.value) ? el.value : null).filter(Boolean);
			return values.length ? [...new Set(values)] : [];
		}


		get json() {
			if (!this.node) return null;

			let text = this.text;

			try {
				return JSON.parse(text);
			} catch (error) {
				console.log(error);
				return null;
			}
		}

		get reverse() {
			return this.nodes.reverse();
		}

		#splitCssSelectors(selectorStr) {
			const result = [];
			let current = "";
			let depth = 0;

			for (let i = 0, n = selectorStr.length; i < n; i++) {
				let char = selectorStr[i];
				if (char === "(" || char === "[") {
					depth++;
				} else if (char === ")" || char === "]") {
					depth--;
				}

				if (char === "," && depth === 0) {
					result.push(current.trim());
					current = "";
				} else {
					current += char;
				}
			}

			if (current) {
				result.push(current.trim());
			}

			return result;
		}
	}

	class Utils {

		static trim(text) {
			if (!text) return null;
			return String(text).replace(/^[\s\t\n\r]+|[\s\t\n\r]+$/g, "");
		}

		static getSrc(el) {
			if (!isEl(el)) return null;

			const tagName = el.tagName.toUpperCase();

			// 特殊標籤單獨處理
			if (tagName == "AMP-IMG") {
				const src = el.getAttribute("src");
				if (src) return Utils.complementSrc(src);
			}

			// SVG標籤單獨處理
			if (tagName == "SVG" && ["viewBox", "version", "xmlns"].every(a => el.hasAttribute(a))) {
				return URL.createObjectURL(new Blob([el.outerHTML], {
					type: "image/svg+xml"
				}));
			}

			// 先處理是否有惰性載入屬性
			if (["IMG", "DIV", "A", "SPAN", "LI", "FIGURE", "P", "ARTICLE", "BUTTON", "VIDEO", "CANVAS"].includes(tagName)) {
				const attributes = [
					"data-hd",
					"data-high-res-src",
					"data-src",
					"data-src-img",
					"data-src_big",
					"data-pic-big",
					"data-source",
					"data-manga-src",
					"data-real-src",
					"data-full",
					"data-full-src",
					"data-full-path",
					"data-fullpath",
					"data-full-url",
					"data-origin",
					"data-original",
					"data-original-src",
					"data-original-url",
					"data-orig",
					"data-orig-file",
					"data-osrc",
					"data-url",
					"data-lazy",
					"data-lazy-load-src",
					"data-lazy-src",
					"data-lazyload",
					"data-lazyload-src",
					"data-view-src",
					"datafull",
					"data-fallback-src",
					"data-image",
					"data-imageurl",
					"data-img",
					"data-img-url",
					"data-actualsrc",
					"data-bgset",
					"data-bgsrc",
					"data-bigsrc",
					"data-cfsrc",
					"data-cover",
					"data-defer-src",
					"data-deferred-src",
					"data-sec-src",
					"data-echo",
					"data-ecp",
					"data-ks-lazyload",
					"data-ks-lazyload-custom",
					"data-large-file",
					"data-lbwps-srcsmall",
					"data-loadsrc",
					"data-mfp-src",
					"data-mdr-src",
					"data-page-image-url",
					"data-pin-media",
					"data-placeholder",
					"data-pswp-src",
					"data-preview-src",
					"data-wpfc-original-src",
					"data-jh-lazy-img",
					"data-speedycache-original-src",
					"data-mdx-protected-src",
					"data-thumb",
					"data-webp",
					"data-poster",
					"poster",
					"data-preview",
					"data-safe-src",
					"data-safe-orig-file",
					"org_img_url",
					"org_src",
					"origin-src",
					"original",
					"bigimg",
					"imgsrc",
					"lazysrc",
					"lg-data-src",
					"load-src",
					"ess-data",
					"zoomfile",
					"file",
					"zsrc",
					"mydatasrc",
					"ng-src",
					"real_src",
					"z-image-loader-url"
				];
				const hasA = attributes.find(a => el.hasAttribute(a));
				if (hasA) {
					const attr = el.getAttribute(hasA);
					// 確保不是空值
					if (attr && isString(attr)) return Utils.complementSrc(attr);
				}
			}

			// CANVAS標籤單獨處理
			if (tagName == "CANVAS") {
				try {
					const src = el.toDataURL();
					if (/^data:(.*?);/.test(String(src))) {
						return Utils.dataURLtoBlobURL(src);
					}
				} catch (e) {
					// 可能跨域汙染錯誤
					return null;
				}
			}

			// 沒有惰性載入屬性才開始正常取得屬性

			if (["A", "LINK"].includes(tagName)) {
				const src = el.href;
				if (src) return Utils.complementSrc(src);
			}

			if (["IMG", "VIDEO", "SOURCE", "IFRAME"].includes(tagName)) {
				const src = el.src;
				if (src) return Utils.complementSrc(src);
			}

			// 都不符合前面的條件嘗試取得背景圖片
			if (!["CANVAS", "SVG", "IMG"].includes(tagName)) {
				const src = Utils.getBackgroundImage(el);
				if (src) return Utils.complementSrc(src);
			}

			return null;
		}

		static getBackgroundImage(el) {
			if (!isEl(el)) return null;
			let backgroundImage = "";
			let backgroundImageA = getComputedStyle(el).getPropertyValue("background-image");
			let backgroundImageB = el.style.backgroundImage;
			if (backgroundImageA && backgroundImageA != "none" && backgroundImageA?.trim()?.startsWith("url")) {
				backgroundImage = backgroundImageA;
			} else if (backgroundImageB && backgroundImageB != "none" && backgroundImageB?.trim()?.startsWith("url")) {
				backgroundImage = backgroundImageB;
			}
			const match = backgroundImage.match(/^url\(["']?([^"']+)["']?\)$/i);
			return match ? match[1] : null;
		}

		// 針對網站特殊場景使用的方法，不常調用，以使用getSrc()為主。
		static getSrcset(el) {
			if (!isEl(el)) return null;

			// 常見的srcset屬性
			const hasA = ["srcset", "data-srcset", "data-lazy-srcset", "data-bgset", "data-jg-srcset", "data-deferred-srcset"].find(a => el.hasAttribute(a));
			const srcset = hasA ? el.getAttribute(hasA) : null;

			// 確認網站用的是否是含,的正確srcset
			if (srcset && String(srcset).includes(",")) {
				const splitArr = srcset.split(",").map(src => src.trim()).filter(Boolean);
				splitArr.sort((a, b) => {
					const matchA = a.match(/\s([\d\.]+)(w|x)$/);
					const matchB = b.match(/\s([\d\.]+)(w|x)$/);
					const numA = matchA ? parseFloat(matchA[1]) : 1;
					const numB = matchB ? parseFloat(matchB[1]) : 1;
					return numA - numB;
				});
				const lastItem = splitArr.at(-1);
				let src = lastItem ? lastItem.trim().split(" ")[0] : null;
				if (!src) return null;
				// 針對會使用srcsst的網站做字串替換
				// 網站並非每個頁面都使用srcsst
				// 正則判斷/-\d+x\d+\./，通常都是圖片改變果大小的網址，刪除多於字串取得質量較好的圖片網址。
				if (/^https:\/\/i\d\.wp\.com/.test(src)) {
					src = src.replace(/\?.+$/, "?ssl=1");
				}
				if (!src.includes(".yituyu.")) {
					src = src.replace(/-\d+x\d+\./, ".");
				}
				try {
					return src.includes("?") ? src : decodeURIComponent(src);
				} catch {
					return src;
				}
			} else if (srcset) {
				// 只取得是圖片的網址
				if (Utils.isImage(srcset)) {
					return srcset.replace(/-\d+x\d+\./, ".").replace(/[\s\d]+(w|x)$/, "");
				} else {
					return null;
				}
			} else {
				// 排除特定屬性
				if (el?.parentElement?.id === "pagetual-preload") return null;
				if (el?.tagName === "A") {
					const src = Utils.getSrc(el);
					if (src) {
						// 在srcsst方法A標籤只取得是圖片的網址
						if (!Utils.isImage(src)) {
							let src = Utils.getBackgroundImage(el);
							if (src) {
								return src;
							} else {
								return null;
							}
						}
						try {
							return src.includes("?") ? src : decodeURIComponent(src);
						} catch {
							return src;
						}
					} else {
						return null;
					}
				}
				// srcsst不合法則使用取得惰性載入屬性的方法
				let src = Utils.getSrc(el);
				if (src) {
					// 即使沒有srcsst屬性，也處理字串替換。
					if (/^https:\/\/i\d\.wp\.com/.test(src)) {
						src = src.replace(/\?.+$/, "?ssl=1").replace(/-\d+x\d+\./, ".");
					} else {
						if (!src.includes(".yituyu.")) {
							src = src.replace(/-\d+x\d+\./, ".");
						}
						if (src.includes(".jpg.jpg")) {
							src = src.replace(".jpg.jpg", ".jpg");
						}
						if (src.includes(".png.png")) {
							src = src.replace(".png.png", ".png");
						}
					}
					try {
						return src.includes("?") ? src : decodeURIComponent(src);
					} catch {
						return src;
					}
				} else {
					return null;
				}
			}
		}

		static isImage(file) {
			file = String(file);
			file = file.split("?")[0];
			if (file.includes("/")) {
				file = file.split("/").at(-1);
			}
			return /\.(png|jpe?g|webp|avif|gif|svg|ico|bmp|tiff?|jfif|heif|heic|raw|cr2|nef|arw|dng)/i.test(file);
		}

		static complementSrc(src) {
			src = Utils.trim(src);
			if (src === location.href) return null;
			if (src.startsWith("data:image/svg+xml,<svg") || src.startsWith("data:image/svg+xml;utf8,<svg")) {
				src = Utils.dataURLtoBlobURL(src);
				return src;
			} else if (!/^(https?:|blob:|data:)/.test(src)) {
				src = new URL(src, location.href).href;
			}
			if (src.includes(".sinaimg.")) {
				return src.replace(/\/orj\d+\/|\/mw\d+\//, "/large/");
			}
			if (src.includes("imx.to/u/t/") || src.includes("imx.to/upload/small/")) {
				return src.replace("/t/", "/i/").replace("/upload/small/", "/u/i/");
			}
			if (src.includes(".imgbox.")) {
				for (const [a, b] of [
						["thumbs", "images"],
						["_t.", "_o."],
						["_b.", "_o."]
					]) {
					src = src.replace(a, b);
				}
			}
			if (src.includes("blogger.googleusercontent")) {
				src = src.replace(/\/(s|h|w)\d+(-[a-z0-9]+)?\//, "/s0/");
			}
			// 含有參數的圖片網址不能用decodeURIComponent，可能導致載入錯誤。
			return src.includes("?") ? src : decodeURIComponent(src);
		}

		static dataURLtoBlobURL(dataurl) {
			try {
				if (dataurl.startsWith("data:image/svg+xml")) {
					try {
						dataurl = decodeURIComponent(dataurl);
					} catch {}
					const svg = dataurl.split(",")[1].replaceAll("&quot;", '"').replaceAll('\\"', '"');
					return URL.createObjectURL(new Blob([svg], {
						type: "image/svg+xml"
					}));
				}
				let arr = dataurl.split(","),
					mime = arr[0].match(/:(.*?);/)[1],
					bstr = atob(arr[1]),
					n = bstr.length,
					u8arr = new Uint8Array(n);
				while (n--) {
					u8arr[n] = bstr.charCodeAt(n);
				}
				return URL.createObjectURL(new Blob([u8arr], {
					type: mime
				}));
			} catch (error) {
				console.error(error, dataurl);
				return dataurl;
			}
		}
	}

	class Code {
		constructor(key, dom = document) {
			this._key = key;
			this._dom = dom;
			this.raw = Code.find(key, dom);
		}

		static _decodeHtmlEntities(html) {
			if (!html) return '';
			const txt = document.createElement('textarea');
			txt.innerHTML = safeHtml(html);
			return txt.value;
		}

		static find(key, dom = document) {
			const isMatch = (scriptContent, k) => {
				if (Code._isRegexKey(k)) {
					try {
						return new RegExp(k).test(scriptContent);
					} catch (e) {
						return false;
					}
				}
				return scriptContent.includes(k);
			};

			let matchedScript = null;
			if (Array.isArray(key)) {
				matchedScript = [...dom.scripts].find(script => key.every(k => isMatch(script.textContent, k)));
			} else {
				matchedScript = [...dom.scripts].find(script => isMatch(script.textContent, key));
			}
			return matchedScript ? Code._decodeHtmlEntities(matchedScript.textContent) : null;
		}

		static _processContext(context, key, dom) {
			let rawCode = '';
			let activeKey = key;

			if (context instanceof Code) {
				rawCode = context.raw;
				const isKeyOmitted = !key || typeof key === 'number' || (typeof key === 'object' && !Array.isArray(key));
				activeKey = isKeyOmitted ? context._key : key;
			} else {
				rawCode = Code.find(key, dom);
			}

			const targetKey = Array.isArray(activeKey) ? activeKey[0] : activeKey;
			return {
				rawCode,
				targetKey
			};
		}

		static _sanitizeStr(str) {
			return str.replace(/\n/g, "").replace(/\s+/g, " ").trim();
		}

		static _isRegexKey(keyStr) {
			if (typeof keyStr !== 'string') return false;
			const regexChars = ['-', '[', ']', '{', '}', '(', ')', '|', '*', '+', '?', '.', '^', '$', '\\'];
			return regexChars.some(char => keyStr.includes(char));
		}

		static parse(key, dom = document) {
			const {
				rawCode
			} = Code._processContext(this, key, dom);
			if (!rawCode) return this instanceof Code ? this : null;

			const s = rawCode.indexOf("(");
			const e = rawCode.lastIndexOf(")") + 1;
			if (s === -1 || e === 0 || s >= e) return this instanceof Code ? this : null;

			const cleanCode = rawCode.slice(s, e);

			try {
				const decryptedStr = new Function(`"use strict";return ${cleanCode}`)();
				if (this instanceof Code) {
					this.raw = decryptedStr;
					return this;
				}
				return decryptedStr;
			} catch (error) {
				throw error;
			}
		}

		static slice(key, separators, dom = document) {
			if (this instanceof Code && Array.isArray(key)) {
				dom = separators || document;
				separators = key;
				key = this._key;
			}

			const {
				rawCode
			} = Code._processContext(this, key, dom);
			if (!rawCode || !Array.isArray(separators) || separators.length < 2) return null;

			let currentContent = rawCode;
			for (let i = 0; i < separators.length; i++) {
				const currentStr = separators[i];
				const index = currentContent.indexOf(currentStr);
				if (index === -1) return null;

				if (i === 0) {
					currentContent = currentContent.substring(index + currentStr.length);
				} else if (i === separators.length - 1) {
					currentContent = currentContent.substring(0, index);
				} else {
					currentContent = currentContent.substring(index);
				}
			}
			return currentContent;
		}

		static run(key, indexOrTarget = 0, dom = document) {
			let targetIndex = 0;
			let activeDom = dom;

			if (this instanceof Code && (typeof key === 'number' || key === undefined || (typeof key === 'object' && !Array.isArray(key)))) {
				activeDom = indexOrTarget || document;
				if (typeof key === 'number') {
					targetIndex = key;
				} else if (typeof key === 'object' && key !== null) {
					activeDom = key;
				}
				key = this._key;
			} else {
				if (typeof indexOrTarget === 'number') {
					targetIndex = indexOrTarget;
					activeDom = dom;
				} else if (typeof indexOrTarget === 'object' && indexOrTarget !== null) {
					targetIndex = 0;
					activeDom = indexOrTarget;
				}
			}

			const {
				rawCode,
				targetKey
			} = Code._processContext(this, key, activeDom);
			if (!rawCode) return null;

			const regex = new RegExp(`(?:[\\w$]+\\.)*${targetKey}\\b\\s*(?:=\\s*)?`, 'g');
			const match = regex.exec(rawCode);
			if (!match) return null;

			const varStartIndex = match.index;
			const openParenIndex = regex.lastIndex;

			const fullChunk = Code._extractBalancedChunk(rawCode, openParenIndex, '(', ')');
			if (!fullChunk) return null;

			if (fullChunk.includes('return ') || fullChunk.includes('return{')) {
				try {
					const executionStr = rawCode.substring(varStartIndex, varStartIndex + match[0].length + fullChunk.length);
					return new Function(`
						"use strict";
						let resultTemp = null;
						const fakeProxy = new Proxy({}, {
							set(target, prop, value) {
								if (prop === '${targetKey}') { resultTemp = value; }
								return true;
							}
						});
						const window = fakeProxy;
						const globalThis = fakeProxy;
						try {
							${executionStr};
						} catch(e) {
							return (function() { return ${fullChunk}; })()();
						}
						return resultTemp;
					`)();
				} catch (e) {
					return null;
				}
			}

			const innerArgs = fullChunk.slice(1, -1);
			let argsArray = [];
			try {
				argsArray = new Function(`"use strict";return [${innerArgs}]`)();
			} catch (e) {
				try {
					return new Function(`
						"use strict";
						const Array = (...args) => args;
						const result = [${innerArgs}];
						return result[${targetIndex}];
					`)();
				} catch (err) {
					const splitArgs = innerArgs.split(',');
					return splitArgs[targetIndex] ? splitArgs[targetIndex].trim().replace(/^['"`]|['"`]$/g, '') : null;
				}
			}

			let result = argsArray[targetIndex];
			if (result === undefined) return null;

			if (typeof result === 'string') {
				const trimmed = result.trim();
				if ((trimmed.startsWith('{') && trimmed.endsWith('}')) || (trimmed.startsWith('[') && trimmed.endsWith(']'))) {
					const parsed = new Function(`"use strict";return ${Code._sanitizeStr(trimmed)}`)();
					if (parsed) result = parsed;
				}
			}
			return result;
		}

		static obj(key, dom = document) {
			if (!(this instanceof Code) && typeof dom === 'undefined' && typeof key === 'object' && !Array.isArray(key)) {
				dom = key;
			}
			const {
				rawCode,
				targetKey
			} = Code._processContext(this, key, dom);
			if (!rawCode) return null;

			let keywordIndex = -1;
			if (Code._isRegexKey(targetKey)) {
				keywordIndex = rawCode.search(new RegExp(targetKey));
			} else {
				keywordIndex = rawCode.indexOf(targetKey);
			}
			if (keywordIndex === -1) return null;

			const openIndex = rawCode.indexOf('{', keywordIndex);
			if (openIndex === -1) return null;

			let objStr = Code._extractBalancedChunk(rawCode, openIndex, '{', '}');
			if (!objStr) return null;

			try {
				return JSON.parse(objStr);
			} catch (e) {
				try {
					return new Function(`"use strict";return ${Code._sanitizeStr(objStr)}`)();
				} catch (error) {
					console.error(error, "\n", objStr);
					return null;
				}
			}
		}

		static arr(key, dom = document) {
			const {
				rawCode,
				targetKey
			} = Code._processContext(this, key, dom);
			if (!rawCode) return null;

			let keywordIndex = -1;
			if (Code._isRegexKey(targetKey)) {
				keywordIndex = rawCode.search(new RegExp(targetKey));
			} else {
				keywordIndex = rawCode.indexOf(targetKey);
			}
			if (keywordIndex === -1) return null;

			const openIndex = rawCode.indexOf('[', keywordIndex);
			if (openIndex === -1) return null;

			let arrStr = Code._extractBalancedChunk(rawCode, openIndex, '[', ']');
			if (!arrStr) return null;

			try {
				return JSON.parse(arrStr);
			} catch (e) {
				try {
					return new Function(`"use strict";return ${Code._sanitizeStr(arrStr)}`)();
				} catch (error) {
					console.error(error, "\n", arrStr);
					return null;
				}
			}
		}

		static str(key, dom = document) {
			const {
				rawCode,
				targetKey
			} = Code._processContext(this, key, dom);
			if (!rawCode) return null;

			const regex = new RegExp(`(?:(?:var|let|const)\\s+)?(?:[\\w$]+\\.)*\\b${targetKey}\\b(?:\\s*=\\s*|[\"']?\\s*:\\s*)([\"'\`\\s]*)([\\s\\S]*?)\\1`);
			const match = rawCode.match(regex);
			if (!match) return null;

			return match[2].replace(/^["'`]|["'`]$/g, '').replace(/\\\//g, "/");
		}

		static fn(key, dom = document) {
			const {
				rawCode,
				targetKey
			} = Code._processContext(this, key, dom);
			if (!rawCode) return null;
			const regex = new RegExp(`(?:(?:var|let|const)\\s+)?(?:[\\w$]+\\.)*\\b${targetKey}\\b\\s*=\\s*([^;]+)`);
			const actualMatch = regex.exec(rawCode);
			if (!actualMatch) return null;
			const expressionStr = Code._sanitizeStr(actualMatch[1]);
			return new Function(`"use strict";return ${expressionStr}`)();
		}

		static json(key, dom = document) {
			const rawCode = Code._processContext(this, key, dom).rawCode;
			if (!rawCode) return null;
			const firstBrace = rawCode.indexOf("{");
			const lastBrace = rawCode.lastIndexOf("}");
			if (firstBrace === -1 || lastBrace === -1 || firstBrace >= lastBrace) return null;
			const jsonStr = Code._sanitizeStr(rawCode.slice(firstBrace, lastBrace + 1));
			try {
				return JSON.parse(jsonStr);
			} catch (e) {
				try {
					return new Function(`"use strict";return ${Code._sanitizeStr(jsonStr)}`)();
				} catch (error) {
					console.error(error, "\n", jsonStr);
					return null;
				}
			}
		}

		static num(key, dom = document) {
			const {
				rawCode,
				targetKey
			} = Code._processContext(this, key, dom);
			if (!rawCode) return null;
			const regex = new RegExp(`(?:(?:var|let|const)\\s+)?(?:[\\w$]+\\.)*\\b${targetKey}\\b(?:\\s*=\\s*|[\"']?\\s*:\\s*)(\\d+(?:\\.\\d+)?)`);
			const match = rawCode.match(regex);
			return match ? Number(match[1]) : null;
		}

		static _extractBalancedChunk(text, startIndex, openChar, closeChar) {
			let count = 0;
			let inString = false;
			let quoteChar = null;
			for (let i = startIndex; i < text.length; i++) {
				const char = text[i];
				if ((char === '"' || char === "'" || char === '`') && text[i - 1] !== '\\') {
					if (!inString) {
						inString = true;
						quoteChar = char;
					} else if (char === quoteChar) {
						inString = false;
						quoteChar = null;
					}
				}
				if (!inString) {
					if (char === openChar) count++;
					if (char === closeChar) count--;
					if (count === 0) return text.substring(startIndex, i + 1);
				}
			}
			return null;
		}

		fn = Code.fn;
		json = Code.json;
		run = Code.run;
		arr = Code.arr;
		obj = Code.obj;
		num = Code.num;
		str = Code.str;
		slice = Code.slice;
		parse = Code.parse;
	}

	class _NextJS {
		constructor(docParam) {
			const targetDoc = docParam || (typeof document !== 'undefined' ? document : null);

			if (!targetDoc || !targetDoc.scripts) {
				console.error("NextJS 初始化失敗：找不到有效的 document 物件。");
				this.rawPayload = "";
				this.parsedObjects = [];
				return;
			}

			this.rawPayload = [...targetDoc.scripts]
				.filter(script => ["self.__next_f.push", '"'].every(str => script.textContent.includes(str)) || ["self.__VINEXT_RSC_CHUNKS__.push", '"'].every(str => script.textContent.includes(str)))
				.map(script => {
					const code = script.textContent;
					const s_index = code.indexOf('"') + 1;
					const e_index = code.lastIndexOf('"');
					return code.slice(s_index, e_index);
				})
				.join("")
				.replaceAll('\\"', '"')
				.replaceAll("\\\\", "\\");

			this.parsedObjects = this.#extractJSONObjects(this.rawPayload);
		}

		code() {
			return this.rawPayload;
		}

		findArray(key) {
			const code = this.code();
			const keyIndex = code.indexOf(`"${key}":[`);
			if (keyIndex === -1) return null;

			const startIndex = code.indexOf("[", keyIndex + key.length);
			if (startIndex === -1) return null;

			let bracketCount = 0;
			let inString = false;
			let endIndex = -1;

			for (let i = startIndex; i < code.length; i++) {
				const char = code[i];
				const prevChar = code[i - 1];

				if (char === '"' && prevChar !== '\\') {
					inString = !inString;
					continue;
				}

				if (!inString) {
					if (char === '[') {
						bracketCount++;
					} else if (char === ']') {
						bracketCount--;
						if (bracketCount === 0) {
							endIndex = i;
							break;
						}
					}
				}
			}

			if (endIndex === -1) return null;

			const arrayString = code.substring(startIndex, endIndex + 1);
			try {
				return JSON.parse(arrayString);
			} catch (e) {
				try {
					return new Function(`"use strict";return ${arrayString}`)();
				} catch (innerError) {
					return null;
				}
			}
		}

		find(key, index = null) {
			const results = [];
			this.#deepSearch(this.parsedObjects, [key], 'or', results);
			return isNumber(index) ? results.at(index) : results;
		}

		finds(keys, index = null) {
			if (!Array.isArray(keys)) return [];
			const results = [];
			this.#deepSearch(this.parsedObjects, keys, 'or', results);
			return isNumber(index) ? results.at(index) : results;
		}

		every(keys, index = null) {
			if (!Array.isArray(keys)) return [];
			const results = [];
			this.#deepSearch(this.parsedObjects, keys, 'and', results);
			return isNumber(index) ? results.at(index) : results;
		}

		#extractJSONObjects(targetString) {
			const results = [];
			let braceCount = 0;
			let inString = false;
			let startIndex = -1;

			for (let i = 0; i < targetString.length; i++) {
				const char = targetString[i];
				const prevChar = targetString[i - 1];

				if (char === '"' && prevChar !== '\\') {
					inString = !inString;
					continue;
				}

				if (!inString) {
					if (char === '{') {
						if (braceCount === 0) startIndex = i;
						braceCount++;
					} else if (char === '}') {
						braceCount--;
						if (braceCount === 0 && startIndex !== -1) {
							const potentialJson = targetString.substring(startIndex, i + 1);
							try {
								results.push(JSON.parse(potentialJson));
							} catch (e) {
								try {
									const looseObj = new Function(`"use strict";return ${potentialJson}`)();
									if (typeof looseObj === 'object' && looseObj !== null) {
										results.push(looseObj);
									}
								} catch (innerError) {}
							}
							startIndex = -1;
						}
					}
				}
			}
			return results;
		}

		#deepSearch(obj, targetKeys, mode, results) {
			if (typeof obj !== 'object' || obj === null) return;

			const isMatch = mode === 'and' ? targetKeys.every(key => key in obj) : targetKeys.some(key => key in obj);

			if (isMatch) {
				results.push(obj);
			}

			for (let key in obj) {
				if (key in obj) {
					this.#deepSearch(obj[key], targetKeys, mode, results);
				}
			}
		}
	};

	const NextJS = (dom = document) => new _NextJS(dom);

	const getNextJSDatas = () => {
		if (document.getElementById("__NEXT_DATA__")) {
			return hr.doc().then(dom => JSON.parse(dom.getElementById("__NEXT_DATA__").textContent));
		}
		const keys = [
			"albumTitle",
			"allChapters",
			"comicId",
			"comicID",
			"comicSlug",
			"comicData",
			"comicTitle",
			"chapterId",
			"chapterTitle",
			"chapterName",
			"choices",
			"chapters",
			"chapterList",
			"chaptersList",
			"hlsUrl",
			"dashUrl",
			"mp4Url",
			"poster",
			"lista",
			"imageFiles",
			"imageUrls",
			"images_urls",
			"imagesArray",
			"images",
			"items",
			"initialItem",
			"initialSeries",
			"initialManga",
			"initialData",
			"initialPages",
			"initialImages",
			"initialChapter",
			"initialChapters",
			"mangaPostId",
			"mangaSlug",
			"mangaTitle",
			"mangaDetails",
			"media",
			"pageches",
			"paginas",
			"photos",
			"pages",
			"post",
			"posts",
			"postId",
			"projectTitle",
			"result",
			"series",
			"seriesId",
			"seriesSlug",
			"seriesTitle",
			"series_type",
			"storyTitle",
			"sourceTitle",
			"season_name",
			"servidores",
			"slides",
			"todosCapitulos",
			"thumbnailsArray",
			"unit",
			"units",
			"work"
		];
		return hr.doc().then(dom => [...NextJS(dom).finds(keys), ...NextJS(dom).every(["manga", "chapter"])]);
	};

	const unwrap = (val) => {
		if (typeof val !== "object" || val === null) return val;

		if (Array.isArray(val) && val.length === 2 && typeof val[0] === "number") {
			return unwrap(val[1]);
		}

		if (Array.isArray(val)) {
			return val.map(item => unwrap(item));
		}

		const res = {};
		for (const key in val) {
			if (Object.prototype.hasOwnProperty.call(val, key)) {
				res[key] = unwrap(val[key]);
			}
		}
		return res;
	};

	const island = (selector, root = document) => {
		const propsAttr = new ElementNode(selector, root).attr("props");
		const rawProps = JSON.parse(propsAttr);
		return unwrap(rawProps);
	};

	const islands = () => {
		const rawPropsArray = new ElementNode("astro-island[props][opts]").attrs("props", (attr) => JSON.parse(attr));
		return rawPropsArray.map(rawProps => unwrap(rawProps));
	};

	const getScriptJson = () => {
		return hr.doc().then(dom => {
			const jsons = [...dom.scripts].filter(s => s.type == "application/json" || s.type == "application/ld+json");
			if (jsons.length) {
				return jsons.map(s => JSON.parse(s.textContent.replace(/\n/g, "").replace(/\s+/g, " ").trim()));
			}
			return jsons;
		});
	};

	const fn = {
		doc: (str) => {
			if (isArrayBuffer(str)) {
				let decoder = new TextDecoder(document.characterSet || document.charset || document.inputEncoding);
				str = decoder.decode(str);
			}
			return new DOMParser().parseFromString(str, "text/html");
		}
	};

	const hr = {
		fetch: async (url, details = {}) => {
			let request;
			while (true) {
				try {
					request = await fetch(url, {
						...details
					});
				} catch (error) {
					console.error(`hr.fetch Error：\n`, error);
				}
				if (request?.ok) {
					break;
				} else {
					await delay(5000);
				}
			}
			return request;
		},
		text: (url, details = {}) => hr.fetch(url, details).then(res => res.text()),
		json: (url, details = {}) => hr.fetch(url, details).then(res => res.json()),
		blob: (url, details = {}) => hr.fetch(url, details).then(res => res.blob()),
		ab: (url, details = {}) => hr.fetch(url, details).then(res => res.arrayBuffer()),
		doc: (url = location.href, details = {}) => hr.ab(url, details).then(buffer => fn.doc(buffer))
	};

	// 全域變數，用於追蹤提示面板與資料面板的狀態
	let globalMsgEl = null;
	let msgTimeID = null;
	let isPanelOpening = false; // 防止重複建立 showDataPanel 的旗標

	/**
	 * 構建簡單的浮動的訊息提示面板
	 * @param {string} text - 提示訊息內容
	 * @param {number} time - 顯示時間（毫秒），0 為持續顯示
	 */
	function showToast(text, time = 0) {
		// 清除先前的定時器
		if (msgTimeID) {
			clearTimeout(msgTimeID);
			msgTimeID = null;
		}

		// 判斷深淺色風格
		const isDark = getConfig().colorThemes === "dark";

		// 沿用或創建元素
		if (!globalMsgEl) {
			globalMsgEl = document.createElement('div');
			globalMsgEl.id = 'global-toast-msg';

			// 建立 Shadow DOM 隔離樣式
			const shadow = globalMsgEl.attachShadow({
				mode: 'open'
			});

			const themeStyles = isDark ? `
			:host { --bg: rgba(30, 30, 30, 0.95); --text: #ffffff; --border: rgba(255,255,255,0.15); }
			` : `
			:host { --bg: rgba(255, 255, 255, 0.95); --text: #333333; --border: rgba(0,0,0,0.1); }
			`;

			shadow.innerHTML = safeHtml(`
            <style>
                ${themeStyles}
                .toast-box {
                    position: fixed;
                    top: 50%;
                    left: 50%;
                    transform: translate(-50%, -50%);
                    max-width: 360px;
                    width: max-content;
                    box-sizing: border-box;
                    padding: 14px 24px;
                    background: var(--bg);
                    color: var(--text);
                    border: 1px solid var(--border);
                    border-radius: 8px;
                    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
                    font-size: 14px;
                    line-height: 1.4;
                    text-align: center;
                    box-shadow: 0 4px 16px rgba(0,0,0,0.2);
                    z-index: 2147483647; /* 比資料面板更高層級 */
                    pointer-events: none;
                    word-break: break-all;
                }
            </style>
            <div class="toast-box" id="content">${text}</div>
			`);
			document.documentElement.append(globalMsgEl);
		} else {
			// 沿用元素，僅更新文字
			const contentEl = globalMsgEl.shadowRoot.getElementById('content');
			if (contentEl) contentEl.textContent = text;
		}

		// 如果 time > 0，則設定定時器隱藏
		if (time > 0) {
			msgTimeID = setTimeout(() => {
				if (globalMsgEl) {
					globalMsgEl.remove();
					globalMsgEl = null;
				}
			}, time);
		}
	}

	/**
	 * 手動移除提示面板的函式
	 */
	function removeToast() {
		if (msgTimeID) {
			clearTimeout(msgTimeID);
			msgTimeID = null;
		}
		if (globalMsgEl) {
			globalMsgEl.remove();
			globalMsgEl = null;
		}
	}

	async function showDataPanel(type, cb) {
		// 3. 避免重複創建 showDataPanel
		if (isPanelOpening || document.getElementById('data-panel-root')) {
			showToast('資料面板已在載入中或已開啟', 2000);
			return;
		}

		isPanelOpening = true;

		// 1. 先提示訊息
		showToast('Prism依賴載入中...', 0);

		const isDark = getConfig().colorThemes === "dark";

		const prismThemeUrl = isDark ?
			'https://cdnjs.cloudflare.com/ajax/libs/prism/1.29.0/themes/prism-tomorrow.min.css' :
			'https://cdnjs.cloudflare.com/ajax/libs/prism/1.29.0/themes/prism.min.css';

		let prismCssText = '';

		try {
			const res = await fetch(prismThemeUrl);
			if (res.ok) prismCssText = await res.text();
		} catch (e) {
			console.warn("Prism CSS 載入失敗，啟用基本配色兜底。");
		}

		try {
			if (typeof Prism === 'undefined') {
				await new Promise((resolve, reject) => {
					const script = document.createElement('script');
					script.src = 'https://cdnjs.cloudflare.com/ajax/libs/prism/1.29.0/prism.min.js';
					script.onload = resolve;
					script.onerror = reject;
					document.head.append(script);
				});
			}

			if (typeof Prism !== 'undefined' && !Prism.languages.json) {
				await new Promise((resolve, reject) => {
					const script = document.createElement('script');
					script.src = 'https://cdnjs.cloudflare.com/ajax/libs/prism/1.29.0/components/prism-json.min.js';
					script.onload = resolve;
					script.onerror = reject;
					document.head.append(script);
				});
			}
		} catch (err) {
			console.warn("Prism JS 載入失敗，將以純文字顯示。");
		}

		const isPrismReady = typeof Prism !== 'undefined' && Prism.languages.json;

		// 2. Prism 載入結束後移除訊息
		removeToast();

		// 建立 UI 結構
		const styleId = 'data-panel-hide-scroll';
		let scrollStyle = document.getElementById(styleId);
		if (!scrollStyle) {
			scrollStyle = document.createElement('style');
			scrollStyle.id = styleId;
			scrollStyle.textContent = 'html,body{overflow-y:hidden !important;scrollbar-gutter:unset !important;}';
			document.head.append(scrollStyle);
		}

		const host = document.createElement('div');
		host.id = 'data-panel-root';
		host.style.cssText = 'position:fixed; top:0; left:0; width:100vw; height:100%; z-index:2147483646;';
		document.documentElement.append(host);

		const shadow = host.attachShadow({
			mode: 'open'
		});

		const scrollbarStyles = isDark ? `
        * { scrollbar-color: #545d68 #222222; scrollbar-width: auto }
        ` : '';

		const themeStyles = isDark ? `
        :host { --bg: #1e1e1e; --text: #ffffff; --header-bg: #2d2d2d; --btn-bg: #444; --btn-text: #fff; }
        ` : `
        :host { --bg: #ffffff; --text: #333333; --header-bg: #f5f5f5; --btn-bg: #e0e0e0; --btn-text: #333; }
        `;

		const fallbackCss = !prismCssText ? `
        .token.property { color: ${isDark ? '#9cdcfe' : '#001080'}; font-weight: bold; }
        .token.string { color: ${isDark ? '#ce9178' : '#a31515'}; }
        .token.number { color: ${isDark ? '#b5cea8' : '#098658'}; }
        .token.boolean { color: ${isDark ? '#569cd6' : '#0451a5'}; }
        .token.operator, .token.punctuation { color: var(--text); }
        ` : '';

		shadow.innerHTML = safeHtml(`
        <style>
            ${scrollbarStyles}
            ${themeStyles}
            ${prismCssText}
            ${fallbackCss}
            .panel-container {
                box-sizing: border-box;
                width: 100%; height: 100%;
                background: var(--bg); color: var(--text);
                display: flex; flex-direction: column;
                font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
            }
            .header {
                box-sizing: border-box; display: flex;
                justify-content: space-between; align-items: center;
                padding: 10px 20px; background: var(--header-bg);
                border-bottom: 1px solid rgba(0,0,0,0.1); height: 50px;
            }
            .title { font-weight: bold; font-size: 16px; }
            .close-btn {
                background: var(--btn-bg); color: var(--btn-text);
                border: none; padding: 6px 14px; border-radius: 4px; cursor: pointer; font-size: 14px;
            }
            .code-container { flex: 1; overflow: auto; box-sizing: border-box; padding: 15px; background: transparent; }
            pre, code { margin: 0 !important; background: transparent !important; font-family: monospace !important; font-size: 14px !important; line-height: 1.5 !important; }
            @media (max-width: 768px) {
                .header { padding: 10px; }
                .close-btn { padding: 8px 16px; font-size: 15px; }
                pre, code { font-size: 13px !important; }
            }
        </style>
        <div class="panel-container">
            <div class="header">
                <span class="title">Data Panel (${type})</span>
                <button class="close-btn" id="closeUiBtn">關閉</button>
            </div>
            <div class="code-container">
                <pre><code id="codeBlock" class="language-json">載入中...</code></pre>
            </div>
        </div>
		`);

		const codeBlock = shadow.getElementById('codeBlock');
		const closeBtn = shadow.getElementById('closeUiBtn');

		closeBtn.addEventListener('click', () => {
			host.remove();
			if (scrollStyle) scrollStyle.remove();
		});

		// 框架類型檢查
		let isValidFramework = true;
		if (type === 'Next.js') {
			if (document.getElementById("__NEXT_DATA__")) {
				if (!document.getElementById("__NEXT_DATA__").textContent.includes('"pageProps"')) {
					codeBlock.textContent = '此網頁並非Next.js框架';
					isValidFramework = false;
				}
			} else if (!document.body.textContent.includes('self.__next_f.push') && !document.body.textContent.includes('self.__VINEXT_RSC_CHUNKS__.push')) {
				codeBlock.textContent = '此網頁並非Next.js框架';
				isValidFramework = false;
			}
		} else if (type === 'island') {
			if (document.querySelector('astro-island') === null) {
				codeBlock.textContent = '此網頁並非Astro網頁框架';
				isValidFramework = false;
			}
		}

		// 釋放重複創建限制旗標
		isPanelOpening = false;

		if (!isValidFramework) return;

		// 渲染資料
		try {
			if (typeof cb === 'function') {
				const result = await cb();
				const jsonString = JSON.stringify(result, null, 2);
				if (isPrismReady) {
					codeBlock.innerHTML = safeHtml(Prism.highlight(jsonString, Prism.languages.json, 'json'));
				} else {
					codeBlock.textContent = jsonString;
				}
			} else {
				codeBlock.textContent = '未提供有效的資料回調函式 (cb)';
			}
		} catch (error) {
			codeBlock.textContent = `執行發生錯誤: ${error.message}`;
		}
	}

	async function showAlpineDataPanel() {
		// 避免重複創建面板
		if (isPanelOpening || document.getElementById('data-panel-root')) {
			showToast('資料面板已在載入中或已開啟', 2000);
			return;
		}

		isPanelOpening = true;

		const isDark = getConfig().colorThemes === "dark";

		// 1. 載入 JavaScript 語法高亮依賴庫（Prism JS + JavaScript 語言包）
		showToast('JavaScript 語法高亮依賴載入中...', 0);

		const prismThemeUrl = isDark ?
			'https://cdnjs.cloudflare.com/ajax/libs/prism/1.29.0/themes/prism-tomorrow.min.css' :
			'https://cdnjs.cloudflare.com/ajax/libs/prism/1.29.0/themes/prism.min.css';

		let prismCssText = '';

		try {
			const res = await fetch(prismThemeUrl);
			if (res.ok) prismCssText = await res.text();
		} catch (e) {
			console.warn("Prism CSS 載入失敗，啟用基本配色兜底。");
		}

		try {
			if (typeof Prism === 'undefined') {
				await new Promise((resolve, reject) => {
					const script = document.createElement('script');
					script.src = 'https://cdnjs.cloudflare.com/ajax/libs/prism/1.29.0/prism.min.js';
					script.onload = resolve;
					script.onerror = reject;
					document.head.append(script);
				});
			}

			if (typeof Prism !== 'undefined' && Prism.languages && !Prism.languages.javascript) {
				await new Promise((resolve, reject) => {
					const script = document.createElement('script');
					script.src = 'https://cdnjs.cloudflare.com/ajax/libs/prism/1.29.0/components/prism-javascript.min.js';
					script.onload = resolve;
					script.onerror = reject;
					document.head.append(script);
				});
			}
		} catch (err) {
			console.warn("JavaScript 語法高亮依賴載入失敗，將以純文字顯示。");
		}

		const isJsHighlightReady =
			typeof Prism !== 'undefined' &&
			Prism.languages &&
			typeof Prism.languages.javascript !== 'undefined' &&
			typeof Prism.highlight === 'function';

		// 2. 依賴載入結束後移除提示訊息
		removeToast();

		// 建立 UI 結構
		const styleId = 'data-panel-hide-scroll';
		let scrollStyle = document.getElementById(styleId);
		if (!scrollStyle) {
			scrollStyle = document.createElement('style');
			scrollStyle.id = styleId;
			scrollStyle.textContent = 'html,body{overflow-y:hidden !important;scrollbar-gutter:unset !important;}';
			document.head.append(scrollStyle);
		}

		const host = document.createElement('div');
		host.id = 'data-panel-root';
		host.style.cssText = 'position:fixed; top:0; left:0; width:100vw; height:100%; z-index:2147483646;';
		document.documentElement.append(host);

		const shadow = host.attachShadow({
			mode: 'open'
		});

		const scrollbarStyles = isDark ? `
        * { scrollbar-color: #545d68 #222222; scrollbar-width: auto }
        ` : '';

		const themeStyles = isDark ? `
		:host { --bg: #1e1e1e; --text: #ffffff; --header-bg: #2d2d2d; --btn-bg: #444; --btn-text: #fff; }
		` : `
		:host { --bg: #ffffff; --text: #333333; --header-bg: #f5f5f5; --btn-bg: #e0e0e0; --btn-text: #333; }
		`;

		const fallbackJsCss = !prismCssText ? `
		.token.comment, .token.prolog, .token.doctype, .token.cdata { color: ${isDark ? '#6a9955' : '#008000'}; }
		.token.punctuation { color: var(--text); }
		.token.property, .token.tag, .token.boolean, .token.number, .token.constant, .token.symbol, .token.deleted { color: ${isDark ? '#b5cea8' : '#098658'}; }
		.token.selector, .token.attr-name, .token.string, .token.char, .token.builtin, .token.inserted { color: ${isDark ? '#ce9178' : '#a31515'}; }
		.token.operator, .token.entity, .token.url { color: var(--text); }
		.token.atrule, .token.attr-value, .token.keyword { color: ${isDark ? '#569cd6' : '#0000ff'}; }
		.token.function, .token.class-name { color: ${isDark ? '#dcdcaa' : '#795e26'}; }
		.token.regex, .token.important, .token.variable { color: ${isDark ? '#d16969' : '#ee0000'}; }
		` : '';

		shadow.innerHTML = safeHtml(`
		<style>
			${scrollbarStyles}
			${themeStyles}
			${prismCssText}
			${fallbackJsCss}
			.panel-container {
				box-sizing: border-box;
				width: 100%; height: 100%;
				background: var(--bg); color: var(--text);
				display: flex; flex-direction: column;
				font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
			}
			.header {
				box-sizing: border-box; display: flex;
				justify-content: space-between; align-items: center;
				padding: 10px 20px; background: var(--header-bg);
				border-bottom: 1px solid rgba(0,0,0,0.1); height: 50px;
			}
			.title { font-weight: bold; font-size: 16px; }
			.close-btn {
				background: var(--btn-bg); color: var(--btn-text);
				border: none; padding: 6px 14px; border-radius: 4px; cursor: pointer; font-size: 14px;
			}
			.code-container { flex: 1; overflow: auto; box-sizing: border-box; padding: 15px; background: transparent; }
			pre, code { margin: 0 !important; background: transparent !important; font-family: monospace !important; font-size: 14px !important; line-height: 1.5 !important; white-space: pre-wrap; word-break: break-word; }
			@media (max-width: 768px) {
				.header { padding: 10px; }
				.close-btn { padding: 8px 16px; font-size: 15px; }
				pre, code { font-size: 13px !important; }
			}
		</style>
		<div class="panel-container">
			<div class="header">
				<span class="title">Data Panel (Alpine.js)</span>
				<button class="close-btn" id="closeUiBtn">關閉</button>
			</div>
			<div class="code-container">
				<pre><code id="codeBlock" class="language-javascript">載入中...</code></pre>
			</div>
		</div>
		`);

		const codeBlock = shadow.getElementById('codeBlock');
		const closeBtn = shadow.getElementById('closeUiBtn');

		closeBtn.addEventListener('click', () => {
			host.remove();
			if (scrollStyle) scrollStyle.remove();
		});

		// 3. 判斷當前網頁是否使用 Alpine.js 框架
		const hasAlpineGlobal = typeof window.Alpine !== 'undefined';
		const hasAlpineDirectives = Boolean(
			document.querySelector('[x-data], [x-init], [x-show], [x-bind], [x-on], [x-model], [x-text], [x-html], [x-for], [x-if], [x-transition], [x-effect], [x-ref], [x-cloak]')
		);
		const hasAlpineInternal = Boolean(
			document.querySelector('[data-v-app]') === null &&
			Array.from(document.querySelectorAll('*')).some(el => el._x_dataStack || el._x_modelStack || el.__x)
		);

		const isAlpineFramework = hasAlpineGlobal || hasAlpineDirectives || hasAlpineInternal;

		isPanelOpening = false;

		if (!isAlpineFramework) {
			codeBlock.textContent = '此網頁並非 Alpine.js 框架';
			return;
		}

		// 4. 遍歷所有帶有 x-data 屬性的元素，整理 attributes（x-data 排最後）
		try {
			const doc = await hr.doc();
			const xDataElements = Array.from(doc.querySelectorAll('[x-data]'));

			if (xDataElements.length === 0) {
				codeBlock.textContent = '此網頁偵測到 Alpine.js，但目前沒有找到任何帶有 x-data 屬性的元素';
				return;
			}

			const divider = '='.repeat(40);
			let outputText = '';

			xDataElements.forEach((el, index) => {
				const tagName = el.tagName.toLowerCase();
				const idPart = el.id ? `#${el.id}` : '';
				const classPart = typeof el.className === 'string' && el.className.trim() ?
					'.' + el.className.trim().split(/\s+/).join('.') :
					'';
				const selectorInfo = `${tagName}${idPart}${classPart}`;

				const attrs = Array.from(el.attributes);
				const nonXDataAttrs = attrs.filter(attr => attr.name !== 'x-data');
				const xDataAttrs = attrs.filter(attr => attr.name === 'x-data');
				const sortedAttrs = [...nonXDataAttrs, ...xDataAttrs];

				outputText += `${divider}\n`;
				outputText += `[#${index + 1}] Element: <${selectorInfo}>\n\n`;

				sortedAttrs.forEach(attr => {
					outputText += `${attr.name}: ${attr.value}\n`;
				});

				outputText += `\n${divider}\n\n`;
			});

			if (isJsHighlightReady) {
				codeBlock.innerHTML = safeHtml(Prism.highlight(outputText, Prism.languages.javascript, 'javascript'));
			} else {
				codeBlock.textContent = outputText;
			}
		} catch (error) {
			codeBlock.textContent = `執行發生錯誤: ${error.message}`;
		}
	};

	const createHijackSandbox = () => {
		if (window.self !== window.top) return;

		const prevHtmlOverflowY = document.documentElement.style.overflowY;
		const prevBodyOverflowY = document.body.style.overflowY;
		const prevHtmlScrollbarGutter = document.documentElement.style.scrollbarGutter;
		const prevBodyScrollbarGutter = document.body.style.scrollbarGutter;

		const lockPageScroll = () => {
			document.documentElement.style.overflowY = 'hidden';
			document.body.style.overflowY = 'hidden';
			document.documentElement.style.scrollbarGutter = 'unset';
			document.body.style.scrollbarGutter = 'unset';
		};

		const unlockPageScroll = () => {
			document.documentElement.style.overflowY = prevHtmlOverflowY;
			document.body.style.overflowY = prevBodyOverflowY;
			document.documentElement.style.scrollbarGutter = prevHtmlScrollbarGutter;
			document.body.style.scrollbarGutter = prevBodyScrollbarGutter;
		};

		const style = document.createElement('style');
		style.textContent = "html,body{overflow-y:hidden !important;scrollbar-gutter:unset !important;}";
		document.head.append(style);

		const uiContainer = document.createElement('div');
		uiContainer.id = 'sandbox-ui-container';
		document.documentElement.append(uiContainer);
		const shadowRoot = uiContainer.attachShadow({
			mode: 'closed'
		});

		shadowRoot.innerHTML = safeHtml(`
    <style>
      *, *::before, *::after { box-sizing: border-box; }
      * { scrollbar-color: #444d58 #111111; scrollbar-width: auto }

      :host {
        position: fixed;
        top: 0;
        left: 0;
        width: 100vw;
        height: 100%;
        z-index: 2147483647;
        font-family: monospace;
        /* 💡 關鍵：告訴 Edge 等瀏覽器此區塊已是深色，禁止二次反轉或調暗 */
        color-scheme: only dark !important;
        pointer-events: none;
      }

      :host(.minimized) {
        width: auto;
        height: auto;
        top: auto;
        left: auto;
        right: 20px;
        bottom: 20px;
      }

      .panel {
        background-color: #0d1117 !important;
        width: 100%;
        height: 100%;
        padding: 15px;
        display: flex;
        flex-direction: column;
        gap: 10px;
        position: relative;
        pointer-events: auto;
      }

      :host(.minimized) .panel {
        display: none;
      }

      .header-zone {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding-right: 5px;
      }

      .title {
        color: #00ff00 !important;
        margin: 0;
        font-size: 16px;
        font-weight: bold;
        text-shadow: 0 0 5px #00ff00;
      }

      .actions {
        display: flex;
        align-items: center;
        gap: 6px;
      }

      .icon-btn {
        background: none !important;
        border: none !important;
        color: #00ff00 !important;
        font-size: 18px !important;
        cursor: pointer !important;
        padding: 4px 8px !important;
        line-height: 1 !important;
        transition: transform 0.1s, text-shadow 0.1s;
      }

      .icon-btn:hover {
        transform: scale(1.1);
        text-shadow: 0 0 8px #00ff00;
      }

      textarea {
        background-color: #000000 !important;
        color: #00ff00 !important;
        border: 1px solid #00aa00 !important;
        font-size: 13px !important;
        padding: 10px;
        overflow-y: auto;
        width: 100%;
        flex: 1;
        resize: none;
      }

      .bubble-btn {
        display: none;
        width: 52px;
        height: 52px;
        border-radius: 50%;
        background-color: #0d1117 !important;
        color: #00ff00 !important;
        border: 2px solid #00ff00 !important;
        box-shadow: 0 0 12px rgba(0, 255, 0, 0.35);
        font-family: monospace;
        font-size: 18px;
        font-weight: bold;
        cursor: grab;
        user-select: none;
        -webkit-user-select: none;
        touch-action: none;
        align-items: center;
        justify-content: center;
        pointer-events: auto;
        position: fixed;
        right: 20px;
        bottom: 20px;
        z-index: 2147483647;
      }

      .bubble-btn:active {
        cursor: grabbing;
      }

      :host(.minimized) .bubble-btn {
        display: flex;
      }
    </style>
    <div class="panel" id="main-panel">
      <div class="header-zone">
        <div class="title">> MATRIX SANDBOX MONITOR_</div>
        <div class="actions">
          <button id="btn-minimize" class="icon-btn" title="最小化">➖</button>
          <button id="btn-close" class="icon-btn" title="移除 UI 與 Iframe">❌</button>
        </div>
      </div>
      <textarea id="log-display" readonly placeholder="[Waiting for requests & JSON parsing...]&#10;"></textarea>
    </div>
    <button id="btn-bubble" class="bubble-btn" type="button" title="拖曳移動，點擊展開">M</button>
		`);

		const logDisplay = shadowRoot.getElementById('log-display');
		const btnMinimize = shadowRoot.getElementById('btn-minimize');
		const btnClose = shadowRoot.getElementById('btn-close');
		const btnBubble = shadowRoot.getElementById('btn-bubble');

		const setMinimized = (minimized) => {
			if (minimized) {
				uiContainer.classList.add('minimized');
				if (style?.parentNode) style.parentNode.removeChild(style);
				unlockPageScroll();
			} else {
				uiContainer.classList.remove('minimized');
				if (!style.parentNode) document.head.append(style);
				lockPageScroll();
			}
		};

		btnMinimize.addEventListener('click', () => setMinimized(true));

		// 支援滑鼠與手機觸控拖曳，移動距離小於閾值則視為點擊展開
		const DRAG_THRESHOLD = 6;
		let isPointerDown = false;
		let isDragging = false;
		let startClientX = 0;
		let startClientY = 0;
		let offsetX = 0;
		let offsetY = 0;

		const clampPosition = (left, top) => {
			const size = btnBubble.offsetWidth || 52;
			const maxLeft = Math.max(0, window.innerWidth - size);
			const maxTop = Math.max(0, window.innerHeight - size);
			return {
				left: Math.min(Math.max(0, left), maxLeft),
				top: Math.min(Math.max(0, top), maxTop)
			};
		};

		btnBubble.addEventListener('pointerdown', (e) => {
			if (e.button !== undefined && e.button !== 0 && e.pointerType === 'mouse') return;
			isPointerDown = true;
			isDragging = false;
			startClientX = e.clientX;
			startClientY = e.clientY;

			const rect = btnBubble.getBoundingClientRect();
			offsetX = e.clientX - rect.left;
			offsetY = e.clientY - rect.top;

			btnBubble.setPointerCapture(e.pointerId);
		});

		btnBubble.addEventListener('pointermove', (e) => {
			if (!isPointerDown) return;
			const dx = e.clientX - startClientX;
			const dy = e.clientY - startClientY;

			if (!isDragging && Math.hypot(dx, dy) >= DRAG_THRESHOLD) {
				isDragging = true;
				const rect = btnBubble.getBoundingClientRect();
				btnBubble.style.right = 'auto';
				btnBubble.style.bottom = 'auto';
				btnBubble.style.left = `${rect.left}px`;
				btnBubble.style.top = `${rect.top}px`;
			}

			if (isDragging) {
				const pos = clampPosition(e.clientX - offsetX, e.clientY - offsetY);
				btnBubble.style.left = `${pos.left}px`;
				btnBubble.style.top = `${pos.top}px`;
			}
		});

		const finishPointer = (e) => {
			if (!isPointerDown) return;
			isPointerDown = false;
			if (btnBubble.hasPointerCapture(e.pointerId)) {
				btnBubble.releasePointerCapture(e.pointerId);
			}
			if (!isDragging) {
				setMinimized(false);
			}
			isDragging = false;
		};

		btnBubble.addEventListener('pointerup', finishPointer);
		btnBubble.addEventListener('pointercancel', finishPointer);

		window.addEventListener('resize', () => {
			if (!uiContainer.classList.contains('minimized')) return;
			if (btnBubble.style.left && btnBubble.style.top) {
				const pos = clampPosition(parseFloat(btnBubble.style.left), parseFloat(btnBubble.style.top));
				btnBubble.style.left = `${pos.left}px`;
				btnBubble.style.top = `${pos.top}px`;
			}
		});

		let iframe;
		try {
			iframe = document.createElement("iframe");
			iframe.className = 'chapter hooker';
			iframe.style.display = 'none';
			iframe.src = location.href;
			document.documentElement.append(iframe);
		} catch (e) {
			console.error(e);
			logDisplay.value = "無法創建iframe無法劫持Fetch/XHR/JSON";
			return;
		}
		iframe.onload = () => {
			try {
				const doc = iframe.contentDocument || iframe.contentWindow.document;
			} catch (error) {
				logDisplay.value = `Error: 'X-Frame-Options' to 'deny'. OR Content Security Policy directive: "frame-src 'none'"、"frame-ancestors 'none'".`;
			}
		};
		const iWin = iframe.contentWindow;

		iWin.setInterval = () => {};
		try {
			Object.freeze(iWin.setInterval);
		} catch (e) {}

		const isBinaryOrMedia = (contentType) => {
			if (!contentType) return false;
			const ct = contentType.toLowerCase();
			return (
				ct.includes('image/') || ct.includes('video/') || ct.includes('audio/') ||
				ct.includes('application/wasm') || ct.includes('application/octet-stream') ||
				ct.includes('application/pdf') || ct.includes('font/')
			);
		};

		const parseRequestBody = async (body) => {
			if (!body) return "null";

			if (body instanceof FormData || (body.constructor && body.constructor.name === 'FormData') || Object.prototype.toString.call(body) === '[object FormData]') {
				try {
					const obj = {};
					for (const [key, value] of Array.from(body.entries())) {
						if (value instanceof File) {
							obj[key] = `[File] 名稱: ${value.name}, 大小: ${value.size} bytes, 型態: ${value.type}`;
						} else {
							obj[key] = value;
						}
					}
					return `[FormData 物件字串化]:\n${JSON.stringify(obj, null, 4)}`;
				} catch (e) {
					return `[FormData 解析失敗]: ${e.message}`;
				}
			}

			if (typeof body === 'string') {
				try {
					return JSON.stringify(JSON.parse(body), null, 4);
				} catch {
					return body;
				}
			}

			if (body instanceof URLSearchParams) return body.toString();

			if (body instanceof Blob) {
				try {
					return await body.text();
				} catch {
					return `[Blob] 大小: ${body.size} bytes, 型態: ${body.type}`;
				}
			}

			return String(body);
		};

		const originalFetch = iWin.fetch;
		iWin.fetch = async function (input, init = {}) {
			const timestamp = new Date().toLocaleTimeString();
			const isInputObject = (typeof input === 'object' && input !== null);

			const requestUrl = isInputObject ? input.url : input;
			const requestMethod = (init.method || (isInputObject ? input.method : 'GET')).toUpperCase();

			let requestHeadersObj = {};
			const rawReqHeaders = init.headers || (isInputObject ? input.headers : undefined);
			if (rawReqHeaders) {
				if (rawReqHeaders instanceof Headers) {
					rawReqHeaders.forEach((value, key) => {
						requestHeadersObj[key] = value;
					});
				} else if (Array.isArray(rawReqHeaders)) {
					rawReqHeaders.forEach(([key, value]) => {
						requestHeadersObj[key] = value;
					});
				} else {
					requestHeadersObj = rawReqHeaders;
				}
			}

			let rawBody = null;
			if (init.body !== undefined) {
				rawBody = init.body;
			} else if (isInputObject && input.body !== undefined) {
				try {
					const clonedReq = input.clone();
					rawBody = await clonedReq.text();
				} catch {
					rawBody = input.body;
				}
			}
			const requestBodyFormatted = await parseRequestBody(rawBody);

			try {
				const response = await originalFetch.apply(iWin, [input, init]);
				const clonedResponse = response.clone();
				const contentType = clonedResponse.headers.get('content-type') || '';

				const responseHeadersObj = {};
				clonedResponse.headers.forEach((value, key) => {
					responseHeadersObj[key] = value;
				});

				let responseText = '';
				if (isBinaryOrMedia(contentType)) {
					responseText = `[Binary Data / Media Blocked] (${contentType})`;
				} else {
					responseText = await clonedResponse.text();
					if (/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/.test(responseText.slice(0, 100))) {
						responseText = `[Detected Binary/Malformed String] (${contentType || 'Unknown Type'})`;
					}
				}

				let logMessage = `========================================\n`;
				logMessage += `[${timestamp}] [Fetch] ${requestMethod} -> ${requestUrl}\n\n`;
				logMessage += `Request Headers:\n${JSON.stringify(requestHeadersObj, null, 4)}\n\n`;
				logMessage += `Request Body:\n${requestBodyFormatted}\n\n`;
				logMessage += `Response Headers:\n${JSON.stringify(responseHeadersObj, null, 4)}\n\n`;
				logMessage += `Response Text:\n${responseText}\n`;
				logMessage += `========================================\n\n`;

				logDisplay.value += logMessage;

				return response;
			} catch (error) {
				let errMessage = `========================================\n`;
				errMessage += `[${timestamp}] [Fetch-Error] ${requestMethod} -> ${requestUrl}\n\n`;
				errMessage += `Request Body:\n${requestBodyFormatted}\n\n`;
				errMessage += `[錯誤] 請求失敗: ${error.message}\n`;
				errMessage += `========================================\n\n`;

				logDisplay.value += errMessage;
				throw error;
			}
		};
		try {
			Object.freeze(iWin.fetch);
		} catch (e) {}

		const originalXHR = iWin.XMLHttpRequest;
		iWin.XMLHttpRequest = function () {
			const xhr = new originalXHR();

			const requestInfo = {
				time: "",
				method: "GET",
				url: "",
				requestHeaders: {},
				bodyFormatted: "null"
			};

			const originalOpen = xhr.open;
			xhr.open = function (method, url, ...rest) {
				requestInfo.time = new Date().toLocaleTimeString();
				requestInfo.method = method;
				requestInfo.url = url;
				return originalOpen.apply(this, [method, url, ...rest]);
			};

			const originalSetRequestHeader = xhr.setRequestHeader;
			xhr.setRequestHeader = function (header, value) {
				requestInfo.requestHeaders[header] = value;
				return originalSetRequestHeader.apply(this, [header, value]);
			};

			const originalSend = xhr.send;
			xhr.send = function (body) {
				if (body instanceof Blob) {
					requestInfo.bodyFormatted = `[Blob] 大小: ${body.size} bytes, 型態: ${body.type}`;
					body.text().then(txt => {
						if (txt) requestInfo.bodyFormatted += `\n內容:\n${txt}`;
					}).catch(() => {});
				} else {
					parseRequestBody(body).then(res => {
						requestInfo.bodyFormatted = res;
					});
				}
				return originalSend.apply(this, [body]);
			};

			xhr.addEventListener('load', () => {
				const timestamp = new Date().toLocaleTimeString();
				const contentType = xhr.getResponseHeader('content-type') || '';

				const rawResponseHeaders = xhr.getAllResponseHeaders();
				const responseHeadersObj = {};
				if (rawResponseHeaders) {
					rawResponseHeaders.trim().split(/[\r\n]+/).forEach(line => {
						const parts = line.split(': ');
						const key = parts.shift();
						const value = parts.join(': ');
						if (key) responseHeadersObj[key] = value;
					});
				}

				let resText = '';
				if (isBinaryOrMedia(contentType)) {
					resText = `[Binary Data / Media Blocked] (${contentType})`;
				} else {
					resText = xhr.responseText;
					if (!resText && xhr.response) {
						resText = `[Object Response] (type: ${xhr.responseType || 'unknown'})`;
					} else if (/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/.test(resText.slice(0, 100))) {
						resText = `[Detected Binary/Malformed String] (${contentType || 'Unknown Type'})`;
					}
				}

				let logMessage = `========================================\n`;
				logMessage += `[${requestInfo.time || timestamp}] [XHR] ${requestInfo.method.toUpperCase()} -> ${requestInfo.url}\n\n`;
				logMessage += `Request Headers:\n${JSON.stringify(requestInfo.requestHeaders, null, 4)}\n\n`;
				logMessage += `Request Body:\n${requestInfo.bodyFormatted}\n\n`;
				logMessage += `Response Headers:\n${JSON.stringify(responseHeadersObj, null, 4)}\n\n`;
				logMessage += `Response Text:\n${resText}\n`;
				logMessage += `========================================\n\n`;

				logDisplay.value += logMessage;
			});

			return xhr;
		};

		iWin.XMLHttpRequest.prototype = originalXHR.prototype;
		try {
			Object.freeze(iWin.XMLHttpRequest);
		} catch (e) {}

		const originalJSONParse = iWin.JSON.parse;
		iWin.JSON.parse = function (text, reviver) {
			const result = originalJSONParse.call(this, text, reviver);
			if (text && typeof text === 'string' && text.trim().length > 0) {
				if (text.length > 500 && /[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/.test(text.slice(0, 50))) {
					return result;
				}
				const timestamp = new Date().toLocaleTimeString();
				logDisplay.value += `[${timestamp}] [JSON.parse]\nInput String: ${text}\n----------------------------------------\n`;
			}
			return result;
		};
		try {
			Object.freeze(iWin.JSON);
		} catch (e) {}

		// 💡 保留移除與釋放面板功能
		btnClose.addEventListener('click', () => {
			unlockPageScroll();
			if (style?.parentNode) style.parentNode.removeChild(style);
			if (iframe?.parentNode) iframe.parentNode.removeChild(iframe);
			if (uiContainer?.parentNode) uiContainer.parentNode.removeChild(uiContainer);
		});
	};

	const clearTimer = () => {
		let id = (unsafeWindow ?? window).setInterval(() => {});
		do {
			(unsafeWindow ?? window).clearInterval(id);
			id--;
		} while (id >= 0);
		id = (unsafeWindow ?? window).setTimeout(() => {});
		do {
			(unsafeWindow ?? window).clearTimeout(id);
			id--;
		} while (id >= 0);
		debug("已清除定時器");
	};

	const downloadRenderedPageWithAbsolutePaths = () => {
		const cloneDoc = document.cloneNode(true);

		const convertToAbsolute = (element, attribute) => {
			cloneDoc.querySelectorAll(`[${attribute}]`).forEach(el => {
				const relativePath = el.getAttribute(attribute);
				if (relativePath && !relativePath.match(/^(data:|https?:|\/\/)/)) {
					try {
						el.setAttribute(attribute, new URL(relativePath, window.location.href).href);
					} catch (e) {
						console.error('路徑轉換失敗:', e);
					}
				}
			});
		};

		convertToAbsolute("img", "src");
		convertToAbsolute("link", "href");
		convertToAbsolute("script", "src");

		const doctypeString = new XMLSerializer().serializeToString(document.doctype);
		const htmlContent = doctypeString + '\n' + cloneDoc.documentElement.outerHTML;

		const blob = new Blob([htmlContent], {
			type: "text/html;charset=utf-8"
		});
		const downloadLink = document.createElement("a");
		downloadLink.href = URL.createObjectURL(blob);
		downloadLink.download = (document.querySelector("title") ? document.querySelector("title").innerText : "downloadPage") + ".html";

		document.body.append(downloadLink);
		downloadLink.click();
		document.body.removeChild(downloadLink);
		URL.revokeObjectURL(downloadLink.href);
	};

	const windowKey = () => console.log("window的有效屬性\n", Object.fromEntries(Object.entries(unsafeWindow ?? window).filter(arr => !!arr[1])));

	const getDate = (t = "Current time") => {
		const date = new Date();
		return `${t}：${date.getHours()}h:${date.getMinutes()}m:${date.getSeconds()}s:${date.getMilliseconds()}ms`;
	};

	const fetchDOM = () => {
		debug(getDate("開始要求"));
		hr.doc(location.href).then(dom => {
			debug(getDate("要求結束"));
			debug("當前頁面的DOM\n", dom);
		});
	};

	const fetchElement = () => {
		let selector = prompt("輸入選擇器", ".entry-content img");
		if (!selector) return;
		debug(getDate("開始要求"));
		hr.doc(location.href).then(dom => {
			debug(getDate("要求結束"));
			debug("當前頁面的元素\n", new ElementNode(selector, dom).node);
		});
	};

	const fetchElementArray = () => {
		let selector = prompt("輸入選擇器", ".entry-content img");
		if (!selector) return;
		debug(getDate("開始要求"));
		hr.doc(location.href).then(dom => {
			debug(getDate("要求結束"));
			debug("當前頁面的元素陣列\n", new ElementNode(selector, dom).nodes);
		});
	};

	const replaceHtml = () => {
		debug(getDate("開始要求"));
		hr.doc(location.href).then(dom => {
			debug(getDate("要求結束"));
			let newDocumentElement = document.importNode(dom.documentElement, true);
			let oldDocumentElement = document.documentElement;
			document.replaceChild(newDocumentElement, oldDocumentElement);
			createDevToolUI();
			debug("HTML已替換");
		});
	};

	const createDevToolUI = () => {
		if (window.self !== window.top) return;

		if (document.getElementById('dev-toolbox-root')) return;

		const dark = getConfig().colorThemes == "dark";

		const container = document.createElement('div');
		container.id = 'dev-toolbox-root';
		document.documentElement.append(container);
		const shadow = container.attachShadow({
			mode: 'closed'
		});

		const theme = {
			bg: dark ? '#1e1e2e' : '#ffffff',
			headerBg: dark ? '#282a36' : '#f0f0f0',
			border: dark ? '#44475a' : '#ccc',
			text: dark ? '#f8f8f2' : '#333333',
			liBorder: dark ? '#343746' : '#e0e0e0',
			hoverBg: dark ? '#bd93f9' : '#007acc',
			hoverText: dark ? '#282a36' : '#ffffff'
		};

		shadow.innerHTML = safeHtml(`
    <style>
      :host {
        position: fixed;
        top: 20px;
        right: 20px;
        z-index: 2147483645;
        font-family: ui-monospace, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, "PingFang TC", "Microsoft JhengHei", "Noto Sans TC", sans-serif;
        user-select: none;
      }
      .toolbox {
        background: ${theme.bg};
        border: 1px solid ${theme.border};
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.3);
        color: ${theme.text};
        width: auto;
        overflow: hidden;
        touch-action: none;
      }
      .header {
        background: ${theme.headerBg};
        padding: 10px;
        cursor: move;
        display: flex;
        justify-content: space-between;
        align-items: center;
        font-size: 13px;
        font-weight: bold;
        border-bottom: 1px solid ${theme.border};
      }
      .header-actions span {
        cursor: pointer;
        margin-left: 8px;
        padding: 2px 5px;
      }
      .content { max-height: 600px; overflow-y: auto; }
      .content.collapsed { display: none !important; }
      ul { list-style: none; margin: 0; padding: 0; }
      li {
        padding: 10px;
        font-size: 12px;
        border-bottom: 1px solid ${theme.liBorder};
        cursor: pointer;
        transition: background 0.2s;
        text-align: left;
      }
      li:hover {
        background: ${theme.hoverBg}; color: ${theme.hoverText};
	  }
      li:last-child {
        border-bottom: none;
	  }
    </style>
    <div class="toolbox" id="toolbox">
      <div class="header" id="header">
        <span id="title">🛠️ 開發者工具箱</span>
        <div class="header-actions">
          <span id="btn-toggle" title="摺疊/展開">➖</span>
          <span id="btn-close" title="關閉工具箱">❌</span>
        </div>
      </div>
      <div class="content" id="content">
        <ul id="func-list"></ul>
      </div>
    </div>
		`);

		const toolbox = shadow.getElementById('toolbox');
		const header = shadow.getElementById('header');
		const content = shadow.getElementById('content');
		const btnToggle = shadow.getElementById('btn-toggle');
		const funcList = shadow.getElementById('func-list');
		const titleText = shadow.getElementById('title');

		let isDragging = false;
		let startX, startY, initialRight, initialTop;

		header.addEventListener('pointerdown', (e) => {
			if (e.target.id === 'btn-toggle') {
				const isCollapsed = content.classList.toggle('collapsed');
				btnToggle.textContent = isCollapsed ? '🔳' : '➖';
				titleText.textContent = isCollapsed ? '🛠️' : '🛠️ 開發者工具箱';
				toolbox.style.width = isCollapsed ? '80px' : '300px';
				return;
			}

			if (e.target.id === 'btn-close') {
				container.remove();
				return;
			}

			isDragging = true;
			header.setPointerCapture(e.pointerId);
			const rect = toolbox.getBoundingClientRect();
			startX = e.clientX;
			startY = e.clientY;
			initialRight = window.innerWidth - rect.right;
			initialTop = rect.top;
		});

		header.addEventListener('pointermove', (e) => {
			if (!isDragging) return;
			const dx = e.clientX - startX;
			const dy = e.clientY - startY;
			container.style.right = `${initialRight - dx}px`;
			container.style.top = `${initialTop + dy}px`;
		});

		const stopDrag = (e) => {
			if (!isDragging) return;
			isDragging = false;
			try {
				header.releasePointerCapture(e.pointerId);
			} catch (err) {}
		};

		header.addEventListener('pointerup', stopDrag);
		header.addEventListener('pointercancel', stopDrag);

		[
			['清除所有定時器', clearTimer],
			['用iframe載入當前網址劫持Fetch/XHR/JSON顯示text', createHijackSandbox],
			['展示當前網頁的Next.js框架的常見數據', () => showDataPanel("Next.js", getNextJSDatas)],
			['展示當前網頁的Alpine.js框架的x-data數據', showAlpineDataPanel],
			['展示當前網頁的Astro框架的數據', () => showDataPanel("island", islands)],
			['展示當前網頁的Script的JSON類型數據', () => showDataPanel("json", getScriptJson)],
			['用Fetch的DOM替換掉當前的DOM html', replaceHtml],
			['當前網頁原始碼儲存為HTML', downloadRenderedPageWithAbsolutePaths],
			['主控台列出當前頁面window的有效屬性', windowKey],
			['主控台列出Fetch當前頁面的DOM', fetchDOM],
			['主控台列出Fetch當前頁面的DOM元素', fetchElement],
			['主控台列出Fetch當前頁面的DOM元素陣列', fetchElementArray]
		].forEach(([name, fn]) => {
			const li = document.createElement('li');
			li.textContent = name;
			li.addEventListener('click', () => {
				try {
					fn();
				} catch (err) {
					console.error(`執行 [${name}] 失敗:`, err);
				}
			});
			funcList.append(li);
		});
	};

	const getDisplayLanguage = (language, isM) => {
		switch (language) {
		case "TW":
		case "zh-TW":
		case "zh-HK":
		case "zh-MO":
		case "zh-Hant-TW":
		case "zh-Hant-HK":
		case "zh-Hant-MO":
			return {
				xchina_picnum_error: "圖片數量不符，請反饋。",
					str_00: "語言",
					str_01: "獲取圖片元素中...",
					str_02: "獲取圖片中 ",
					str_03: "獲取圖片逾時",
					str_04: "等待關鍵元素中...",
					str_05: "獲取資料中...",
					str_06: "獲取資料中 ",
					str_07: "確認登錄狀態中...",
					str_08: "獲取預覽圖中...",
					str_09: "獲取最後一張圖...",
					str_10: "是否複製連結至剪貼簿？",
					str_11: "已複製連結至剪貼簿",
					str_12: "只有複製連結功能",
					str_13: "請輸入圖片抓取最大次數",
					str_14: "獲取下一頁中...",
					str_15: "獲取下一頁結束",
					str_16: "獲取元素中...",
					str_17: "獲取元素中 ",
					str_18: "已聚集所有圖片",
					str_19: "用來定位插入的元素不存在",
					str_20: "沒有能插入的圖片",
					str_21: "延遲",
					str_22: "毫秒",
					str_23: "第",
					str_24: "張下載",
					str_25: "成功",
					str_26: "失敗",
					str_27: "下載失敗了",
					str_28: "張",
					str_29: "\n是否只保存目前下載成功的圖片？\n只要圖片不是100%掛掉，可以調低下載線程數或重新載入網頁後重新下載試試看，網站如有Cloudflare防火牆，需要自行取得Cookie，使用Set Cloudflare Clearance Cookies填入或更新Cookie。",
					str_30: "圖片extension錯誤",
					str_31: "壓縮進度: ",
					str_32: "自動下載倒數",
					str_33: "秒",
					str_34: {
						n: "nextJS前往下一頁",
						p: "prevJS前往上一頁"
					},
					str_35: "已點擊下一頁",
					str_36: "自動下載完畢",
					str_37: "沒有下一頁元素",
					str_38: "返回上一頁",
					str_39: "已點擊上一頁",
					str_40: "沒有上一頁元素",
					str_41: "已取消",
					str_42: "字數小於3已取消",
					str_43: "下載失敗數據為空...",
					str_44: "沒有任何圖片元素...",
					str_45: "網址已複製",
					str_46: "即將進行滾動...",
					str_47: "左鍵：進行下載打包壓縮\n中鍵：匯出網址URLs.txt文件\n右鍵：複製圖片網址和標題或手動模式聚集所有圖片",
					str_48: "下載&壓縮中請稍後再操作！",
					str_49: "獲取圖片中請稍後再操作！",
					str_50: "自訂網站收藏的網址在新分頁開啟",
					str_51: "請輸入自訂壓縮檔資料夾名稱",
					str_52: "聚圖數量",
					str_53: "圖片繪製中...",
					str_54: "403，未登錄網站?",
					str_55: "下載載入中...",
					str_56: "確認圖片狀態中...",
					str_57: "自動翻頁載入中...",
					str_58: "已到達最後一頁",
					str_59: "沒有任何主體元素",
					str_60: "圖片縮放",
					str_61: "取消縮放",
					str_62: "前往第一張圖",
					str_63: "左鍵：前往最後一張圖\n右鍵：匯出網址URLs.txt文件",
					str_64: "即將開始自動下載!!!",
					str_65: "已停止自動下載!!!",
					str_66: "💬 Greasy Fork 反饋",
					str_67: "⚙️ 設定",
					str_68: "當前(※全局)網站選項",
					str_69: "顯示左下圖示按鈕",
					str_70: "最大線程數：",
					str_71: "下載後壓縮打包",
					str_72: "壓縮檔副檔名：",
					str_73: "自動下載",
					str_74: "ESC鍵：可中斷自動下載\n快捷鍵 [ ctrl + . ]：開始自動下載或取消自動下載",
					str_75: "自動下載倒數秒數：",
					str_76: "啟用當前漫畫站點規則",
					str_77: "自動進入畫廊需點擊主圖示按鈕",
					str_78: "Fancybox&Viewer燈箱功能",
					str_79: "頁面容器圖片縮放比例：",
					str_80: "頁面容器圖片並排數量：",
					str_81: "comic類固定為2，comic類並排後為右至左的漫讀模式，hcomic類也設定為2將套用。",
					str_82: isM ? "取消" : "取消 (Esc)",
					str_83: "重設設定",
					str_84: "保存設定",
					str_85: isM ? "腳本選項" : "腳本選項(*)",
					str_86: isM ? "切換模式" : "切換模式(5)",
					str_87: isM ? "比例縮放" : "比例縮放(-+)",
					str_88: isM ? "取消縮放" : "取消縮放(.)",
					str_89: "暫停自動翻頁",
					str_90: "啟用自動翻頁",
					str_91: "初始化設定",
					str_92: "原始模式",
					str_93: "並排模式",
					str_94: "返回開頭了",
					str_95: "前往下一集",
					str_96: "已是最後一集",
					str_97: "共",
					str_98: "頁獲取出錯，建議反饋",
					str_99: "重試第",
					str_100: "次",
					str_101: "網址.txt已匯出",
					str_102: "格式轉換中...",
					str_103: "頁面容器預設使用並排模式",
					str_104: isM ? "匯出圖址" : "匯出圖址(7)",
					str_105: isM ? "複製圖址" : "複製圖址(1)",
					str_106: isM ? "分頁畫廊" : "分頁畫廊(8)",
					str_107: isM ? "一鍵下載" : "一鍵下載(3)",
					str_108: "※ 訊息提示顯示的位置：",
					str_109: {
						c: "置中",
						ul: "左上",
						ur: "右上",
						ll: "左下",
						lr: "右下",
					},
					str_110: "WEBP轉換為JPG",
					str_111: "匯出",
					str_112: "提示",
					str_113: "滾動煞車：",
					str_114: "E/Ex-Hentai 載入原始圖片連結",
					str_115: "自動滾動至首張圖片",
					str_116: "自動滾動所有惰性載入的圖片元素",
					str_117: "顯示浮動選單",
					str_118: "圖集標題已更新",
					str_119: "Fancybox空閒逾時隱藏UI(秒)",
					str_120: "分頁畫廊使用Viewer插件",
					str_121: "關閉頁面容器圖片導覽快捷鍵 ↑↓",
					str_122: "此漫畫站使用無限滾動閱讀模式",
					str_123: "顯示右下捕獲之眼圖示",
					str_124: "下載影片",
					str_125: "🔄 重設網站設定",
					str_126: "🔄 重設全局設定",
					str_127: "右鍵：匯出圖址(7)",
					str_128: isM ? "開啟收藏" : "開啟收藏(9)",
					str_129: "關閉收藏",
					str_130: "編輯收藏",
					str_131: "保存",
					str_132: "關閉",
					str_133: "選單",
					str_134: "浮動選單",
					str_135: "無限滾動初始化中...",
					str_136: "右鍵：增加圖片縮放級別(+)",
					str_137: "頁面圖片添加燈箱模式",
					str_138: "此網站禁用",
					str_139: "自動聚圖至頁面容器",
					str_140: "自動進入影子畫廊",
					str_141: isM ? "影子畫廊" : "影子畫廊(G)",
					str_142: isM ? "離開畫廊" : "離開畫廊 (Esc)",
					str_143: "下一話",
					str_144: "下一篇",
					str_145: "Fancybox&Viewer幻燈片播放間隔：",
					str_146: "Fancybox滾輪操作：",
					str_147: "畫廊 ( 0、1、3 ) 滾輪操作：",
					str_148: "Fancybox幻燈片過場效果：",
					str_149: "已中斷下載！！！",
					str_150: "JK滾動",
					str_151: "JK平滑滾動",
					str_152: "一個視口",
					str_153: "標題：",
					str_154: "全部選取",
					str_155: "取消全選",
					str_156: "重新載入",
					str_157: "開始下載",
					str_158: isM ? "篩選下載" : "篩選下載(F)",
					str_159: isM ? "自訂函式" : "自訂函式(6)",
					str_160: isM ? "插入圖片" : "插入圖片(1)",
					str_161: "載入線程：",
					str_162: isM ? "預載：" : "圖片預載數：",
					str_163: "🖼️ 開啟簡易模式",
					str_164: "🖼️ 關閉簡易模式",
					str_165: "圖片總數：",
					str_166: "篩選數量：",
					str_167: "寬度：",
					str_168: "高度：",
					str_169: "佈景主題：",
					str_170: "反向選取",
					str_171: "檔案大小",
					str_172: "拖動排序",
					str_173: "可拖動圖片來改變圖片順序。",
					str_174: "匯出為JSON格式",
					str_175: "已匯出JSON格式",
					str_176: "匯出為MD格式",
					str_177: "已匯出Markdown格式",
					str_178: "複製為MD格式",
					str_179: "複製為Markdown格式",
					str_180: "自動匯出URLs.txt",
					str_181: "直向拼接",
					str_182: "※ 畫廊圖片循環切換",
					str_183: "排除格式",
					str_184: "排除錯誤",
					str_185: "自動排錯",
					str_186: "更多選單",
					str_187: "壓縮檔裡創建資料夾",
					str_188: "手機畫廊",
					str_189: "單圖模式",
					str_190: "條漫模式",
					str_191: "預設開啟簡易模式",
					str_192: "自動進入手機畫廊",
					str_193: "匯出JSON",
					str_194: "複製MD",
					str_195: "匯出MD",
					str_196: "前往下一話",
					str_197: "前往下一篇",
					str_198: "畫廊 ( 5 ) 滾輪操作：",
					str_199: "移動裝置雙擊前往下一頁",
					str_200: "AVIF轉換為JPG",
					str_201: "JPG格式轉換品質",
					str_202: "Hitomi.la 圖片格式：",
					str_203: isM ? "點我提示✨" : "懸停提示✨",
					str_204: "⚙️ 腳本UI最外層堆疊順序",
					str_205: "請輸入z-index值（7 ~ 2147483647）",
					str_206: "列表大小：",
					str_207: "預設",
					str_208: "圖片代理",
					str_209: "不使用",
					str_210: "Fancybox尾返首時自動關閉",
					str_211: "Fancybox尾返首時自動前往下一頁",
					str_212: "匯入",
					str_213: "統一圖片高度中",
					str_214: "下載方法",
					str_215: "Fetch API、XMLHttpRequest，需搭配擴充套件來使用\nChrome關鍵字：--disable-web-security 或 CORS Unblock 或 CORS Control\nFireFox關鍵字：CORS Unblock 或 CORS Everywhere\n禁用同源策略，注意此操作極不安全，不懂別做，用完即關。\n無法通過Cloudflare防火牆驗證時須先刪除，過了再加上。",
					str_216: isM ? "漫畫目錄" : "漫畫目錄 ( C )",
					str_217: "網站首頁",
					str_218: "章節跳轉中...",
					str_219: "上一話",
					str_220: "上一篇",
					str_221: "前往上一話",
					str_222: "前往上一篇",
					str_223: "前往網站首頁",
					str_224: "返回目錄",
					str_225: "前往目錄頁",
					str_226: isM ? "最新更新" : "最新更新（ U ）",
					str_227: "前往更新頁",
					str_228: "暫停翻頁",
					str_229: "啟用翻頁",
					str_230: "🔄 重設圖示座標",
					str_231: "錯誤重試次數：",
					str_232: "錯誤重試間隔(秒)：",
					str_233: "文檔",
					str_234: "拼接畫布限制",
					str_235: "自然排序",
					str_236: "圖片拼接中",
					str_237: "統一圖片寬度中",
					str_238: "為單線程要求時則間隔(秒)：",
					str_239: "反轉排序",
					str_240: "Fancybox初始顯示縮圖",
					str_241: "Fancybox6縮圖外觀",
					str_242: "影片總數：",
					str_243: "開發者工具箱",
					str_244: "開發工具",
					str_245: "過濾名單",
					str_246: "圖片網址過濾黑名單",
					str_247: "點圖選取",
					str_248: "可以只匹配部分網址或完整網址。\n/ad/\n/emoji/\n/fileName.jpg\nhttp://example.com/picture/12345/001.jpg\n\n折疊黑名單輸入框即儲存黑名單。\n\n當前的圖片列表，需要手動重新載入列表才會過濾黑名單。\n\n重新載入頁面，重新取得的圖片網址會套用過濾黑名單。",
					str_249: "橫向拼接RTL",
					str_250: "橫向拼接LTR",
					galleryMenu: {
						horizontal: isM ? "水平模式" : "水平模式 (5,B,R)",
						webtoon: isM ? "條漫模式" : "條漫模式 (4,+,-)",
						rtl: isM ? "右至左模式" : "右至左模式 (3,B,R)",
						small: isM ? "小圖像模式" : "小圖像模式 (2,B,R)",
						single: isM ? "單圖像模式" : "單圖像模式 (1)",
						default: isM ? "預設模式" : "預設模式 (0,B,R)",
					},
					FancyboxWheel: {
						z: "圖片縮放",
						s: "圖片切換"
					},
					FancyboxTransition: {
						fade: "淡出",
						crossfade: "淡入淡出",
						slide: "滑動",
						no: "無過場效果"
					},
					ShadowGalleryWheel: {
						d: "畫廊滾動",
						t: "圖片切換",
						s: "圖列切換"
					},
					horizontalWheel: {
						d: "水平滾動",
						d2: "水平滾動自訂JK",
						t: "圖片切換"
					},
					colorThemes: {
						light: "淺色",
						dark: "深色"
					},
					tab: {
						p: "頁面",
						g: "畫廊",
						l: "燈箱",
						d: "下載",
						o: "其他"
					}
			};
			break;
		case "zh":
		case "zh-CN":
		case "zh-SG":
		case "zh-MY":
		case "zh-Hans-CN":
		case "zh-Hans-SG":
		case "zh-Hans-MY":
			return {
				xchina_picnum_error: "图片数量不符，请反馈。",
					str_00: "语言",
					str_01: "获取图片元素中...",
					str_02: "获取图片中 ",
					str_03: "获取图片逾时",
					str_04: "等待关键元素中...",
					str_05: "获取数据中...",
					str_06: "获取数据中 ",
					str_07: "确认登录状态中...",
					str_08: "获取预览图中...",
					str_09: "获取最后一张图...",
					str_10: "是否拷贝链接至剪贴板？",
					str_11: "已拷贝链接至剪贴板",
					str_12: "只有拷贝链接功能",
					str_13: "请输入图片抓取最大次数",
					str_14: "获取下一页中...",
					str_15: "获取下一页结束",
					str_16: "获取元素中...",
					str_17: "获取元素中 ",
					str_18: "已聚集所有图片",
					str_19: "用来定位插入的元素不存在",
					str_20: "没有能插入的图片",
					str_21: "延迟",
					str_22: "毫秒",
					str_23: "第",
					str_24: "张下载",
					str_25: "成功",
					str_26: "失败",
					str_27: "下载失败了",
					str_28: "张",
					str_29: "\n是否只保存目前下载成功的图片？\n只要图片不是100%挂掉，可以调低下载线程数或重新加载网页后重新下载试试看，网站如有Cloudflare防火墙，需要自行取得Cookie，使用Set Cloudflare Clearance Cookies填入或更新Cookie。",
					str_30: "图片extension错误",
					str_31: "压缩进度: ",
					str_32: "自动下载倒数",
					str_33: "秒",
					str_34: {
						n: "nextJS前往下一页",
						p: "prevJS前往上一页"
					},
					str_35: "已点击下一页",
					str_36: "自动下载完毕",
					str_37: "没有下一页元素",
					str_38: "返回上一页",
					str_39: "已点击上一页",
					str_40: "没有上一页元素",
					str_41: "已取消",
					str_42: "字数小于3已取消",
					str_43: "下载失败数据为空...",
					str_44: "没有任何图片元素...",
					str_45: "网址已拷贝",
					str_46: "即将进行滚动...",
					str_47: "左键：进行下载打包压缩\n中键：导出网址URLs.txt文档\n右键：拷贝图片网址和标题或手动模式聚集所有图片",
					str_48: "下载&压缩中请稍后再操作！",
					str_49: "获取图片中请稍后再操作！",
					str_50: "自定义网站收藏的网址在新标籤页打开",
					str_51: "请输入自定义压缩档文件夹名称",
					str_52: "聚图数量",
					str_53: "图片绘制中...",
					str_54: "403，未登录网站?",
					str_55: "下载加载中...",
					str_56: "确认图片状态中...",
					str_57: "自动翻页加载中...",
					str_58: "已到达最后一页",
					str_59: "没有任何主体元素",
					str_60: "图片缩放",
					str_61: "取消缩放",
					str_62: "前往第一张图",
					str_63: "左键：前往最后一张图\n右键：导出网址URLs.txt文档",
					str_64: "即将开始自动下载!!!",
					str_65: "已停止自动下载!!!",
					str_66: "💬 Greasy Fork 反馈",
					str_67: "⚙️ 设置",
					str_68: "当前(※全局)网站设置",
					str_69: "显示左下图标按钮",
					str_70: "最大线程数：",
					str_71: "下载后压缩打包",
					str_72: "压缩档文件扩展名：",
					str_73: "自动下载",
					str_74: "ESC键：可中断自动下载\n快捷键 [ ctrl + . ]：开始自动下载或取消自动下载",
					str_75: "自动下载倒数秒数：",
					str_76: "启用当前漫画站点规则",
					str_77: "自动进入画廊需点击主图示按钮",
					str_78: "Fancybox&Viewer灯箱功能",
					str_79: "页面容器图片缩放比例：",
					str_80: "页面容器图片并排数量：",
					str_81: "comic类固定为2，comic类并排后为右至左的漫读模式，hcomic类也设置为2将套用。",
					str_82: isM ? "取消" : "取消 (Esc)",
					str_83: "重置设置",
					str_84: "保存设置",
					str_85: isM ? "脚本设置" : "脚本设置(*)",
					str_86: isM ? "切换模式" : "切换模式(5)",
					str_87: isM ? "比例缩放" : "比例缩放(-+)",
					str_88: isM ? "取消缩放" : "取消缩放(.)",
					str_89: "暂停自动翻页",
					str_90: "启用自动翻页",
					str_91: "初始化设置",
					str_92: "原始模式",
					str_93: "并排模式",
					str_94: "返回开头了",
					str_95: "前往下一集",
					str_96: "已是最后一集",
					str_97: "共",
					str_98: "页获取出错，建议反馈",
					str_99: "重试第",
					str_100: "次",
					str_101: "网址.txt已导出",
					str_102: "格式转换中...",
					str_103: "页面容器默认使用并排模式",
					str_104: isM ? "导出图址" : "导出图址(7)",
					str_105: isM ? "复制图址" : "复制图址(1)",
					str_106: isM ? "标签画廊" : "标签画廊(8)",
					str_107: isM ? "一键下载" : "一键下载(3)",
					str_108: "※ 讯息提示显示的位置：",
					str_109: {
						c: "置中",
						ul: "左上",
						ur: "右上",
						ll: "左下",
						lr: "右下",
					},
					str_110: "WEBP转换为JPG",
					str_111: "导出",
					str_112: "提示",
					str_113: "滚动煞车：",
					str_114: "E/Ex-Hentai 加载原始图片链接",
					str_115: "自动滚动至首张图片",
					str_116: "自动滚动所有懒加载的图片元素",
					str_117: "显示浮动菜单",
					str_118: "图集标题已更新",
					str_119: "Fancybox空闲逾时隐藏UI(秒)",
					str_120: "标签画廊使用Viewer插件",
					str_121: "关闭页面容器图片导览快捷键 ↑↓",
					str_122: "此漫画站使用无限滚动阅读模式",
					str_123: "显示右下捕获之眼图标",
					str_124: "下载视频",
					str_125: "🔄 重置网站设置",
					str_126: "🔄 重置全局设置",
					str_127: "右键：导出图址(7)",
					str_128: isM ? "打开收藏" : "打开收藏(9)",
					str_129: "关闭收藏",
					str_130: "编辑收藏",
					str_131: "保存",
					str_132: "关闭",
					str_133: "菜单",
					str_134: "浮动菜单",
					str_135: "无限滚动初始化中...",
					str_136: "右键：增加图片缩放级别(+)",
					str_137: "页面图片添加灯箱模式",
					str_138: "此网站禁用",
					str_139: "自动聚图至页面容器",
					str_140: "自動進入影子畫廊",
					str_141: isM ? "影子画廊" : "影子画廊(G)",
					str_142: isM ? "离开画廊" : "离开画廊 (Esc)",
					str_143: "下一话",
					str_144: "下一篇",
					str_145: "Fancybox&Viewer幻灯片播放间隔：",
					str_146: "Fancybox滚轮操作：",
					str_147: "画廊 ( 0、1、3 ) 滚轮操作：",
					str_148: "Fancybox幻灯片过场效果：",
					str_149: "已中断下载！！！",
					str_150: "JK滚动",
					str_151: "JK平滑滚动",
					str_152: "一个视口",
					str_153: "标题：",
					str_154: "全部选取",
					str_155: "取消全选",
					str_156: "重新加载",
					str_157: "开始下载",
					str_158: isM ? "筛选下载" : "筛选下载(F)",
					str_159: isM ? "定义函式" : "定义函式(6)",
					str_160: isM ? "插入图片" : "插入图片(1)",
					str_161: "加载线程：",
					str_162: isM ? "预载：" : "图片预载数：",
					str_163: "🖼️ 开启简易模式",
					str_164: "🖼️ 关闭简易模式",
					str_165: "图片总数：",
					str_166: "筛选数量：",
					str_167: "宽度：",
					str_168: "高度：",
					str_169: "布景主题：",
					str_170: "反向选取",
					str_171: "文件大小",
					str_172: "拖动排序",
					str_173: "可拖动图片来改变图片顺序。",
					str_174: "导出为JSON格式",
					str_175: "已导出JSON格式",
					str_176: "导出为MD格式",
					str_177: "已导出Markdown格式",
					str_178: "拷贝为MD格式",
					str_179: "拷贝为Markdown格式",
					str_180: "自动导出URLs.txt",
					str_181: "竖向拼接",
					str_182: "※ 画廊图片循环切换",
					str_183: "排除格式",
					str_184: "排除错误",
					str_185: "自动排错",
					str_186: "更多选单",
					str_187: "压缩档里创建资料夹",
					str_188: "手机画廊",
					str_189: "单图模式",
					str_190: "条漫模式",
					str_191: "默认打开简易模式",
					str_192: "自动进入手机画廊",
					str_193: "导出JSON",
					str_194: "拷贝MD",
					str_195: "导出MD",
					str_196: "前往下一话",
					str_197: "前往下一篇",
					str_198: "画廊 ( 5 ) 滚轮操作：",
					str_199: "移动设备双击前往下一页",
					str_200: "AVIF转换为JPG",
					str_201: "JPG格式转换品质",
					str_202: "Hitomi.la 图片格式：",
					str_203: isM ? "点我提示✨" : "悬停提示✨",
					str_204: "⚙️ 脚本UI最外层堆叠顺序",
					str_205: "请输入z-index值（7 ~ 2147483647）",
					str_206: "列表大小：",
					str_207: "默认",
					str_208: "图片代理",
					str_209: "不使用",
					str_210: "Fancybox尾返首时自动关闭",
					str_211: "Fancybox尾返首时自动前往下一页",
					str_212: "导入",
					str_213: "统一图片高度中",
					str_214: "下载方法",
					str_215: "Fetch API、XMLHttpRequest，需搭配扩展来使用\nChrome关键字：--disable-web-security 或 CORS Unblock 或 CORS Control\n详见稀土掘金：https://juejin.cn/post/7280435431328710716\nFireFox 关键字：CORS Unblock 或 CORS Everywhere\n禁用同源策略，注意此操作极不安全，不懂别做，用完即关。\n无法通过Cloudflare防火墙验证时须先删除，过了再加上。",
					str_216: isM ? "漫画目录" : "漫画目录 ( C )",
					str_217: "网站首页",
					str_218: "章节跳转中...",
					str_219: "上一话",
					str_220: "上一篇",
					str_221: "前往上一话",
					str_222: "前往上一篇",
					str_223: "前往网站首页",
					str_224: "返回目录",
					str_225: "前往目录页",
					str_226: isM ? "最新更新" : "最新更新（ U ）",
					str_227: "前往更新页",
					str_228: "暂停翻页",
					str_229: "启用翻页",
					str_230: "🔄 重置图标座标",
					str_231: "错误重试次数：",
					str_232: "错误重试间隔(秒)：",
					str_233: "文档",
					str_234: "拼接画布限制",
					str_235: "自然排序",
					str_236: "图片拼接中",
					str_237: "统一图片宽度中",
					str_238: "为单线程请求时则间隔(秒)：",
					str_239: "反转排序",
					str_240: "Fancybox初始显示缩图",
					str_241: "Fancybox6缩图外观",
					str_242: "视频总数：",
					str_243: "开发者工具箱",
					str_244: "开发工具",
					str_245: "过滤名单",
					str_246: "图片网址过滤黑名单",
					str_247: "点图选取",
					str_248: "可以只匹配部分网址或完整网址。\n/ad/\n/emoji/\n/fileName.jpg\nhttp://example.com/picture/12345/001.jpg\n\n折叠黑名单输入框即储存黑名单。\n\n当前的图片列表，需要手动重新加载列表才会过滤黑名单。\n\n重新加载页面，重新取得的图片网址会套用过滤黑名单。",
					str_249: "横向拼接RTL",
					str_250: "横向拼接LTR",
					galleryMenu: {
						horizontal: isM ? "水平模式" : "水平模式 (5,B,R)",
						webtoon: isM ? "条漫模式" : "条漫模式 (4,+,-)",
						rtl: isM ? "右至左模式" : "右至左模式 (3,B,R)",
						small: isM ? "小图像模式" : "小图像模式 (2,B,R)",
						single: isM ? "单图像模式" : "单图像模式 (1)",
						default: isM ? "默认模式" : "默认模式 (0,B,R)",
					},
					FancyboxWheel: {
						z: "图片缩放",
						s: "图片切换"
					},
					FancyboxTransition: {
						fade: "淡出",
						crossfade: "淡入淡出",
						slide: "滑动",
						no: "无过场效果"
					},
					ShadowGalleryWheel: {
						d: "画廊滚动",
						t: "图片切换",
						s: "图列切换"
					},
					horizontalWheel: {
						d: "水平滚动",
						d2: "水平滚动自訂JK",
						t: "图片切换"
					},
					colorThemes: {
						light: "浅色",
						dark: "深色"
					},
					tab: {
						p: "页面",
						g: "画廊",
						l: "灯箱",
						d: "下载",
						o: "其他"
					}
			};
		default:
			return {
				xchina_picnum_error: "图片数量不符，请反馈。",
					str_00: "Language",
					str_01: "Get Images...",
					str_02: "Get Images ",
					str_03: "Get timed out",
					str_04: "Wait Element...",
					str_05: "Get Data...",
					str_06: "Get Data ",
					str_07: "Confirm Login Status",
					str_08: "Get Preview Thumbnail",
					str_09: "Get Element...",
					str_10: "Whether To Copy Link To Clipboard?",
					str_11: "Copied",
					str_12: "Only Link Can Be Copied",
					str_13: "Please Enter The Number Of Images",
					str_14: "Get Next Page...",
					str_15: "Get Next Page End",
					str_16: "Get Element...",
					str_17: "Get Element ",
					str_18: "All Images Gathered",
					str_19: "Element Does Not Exist",
					str_20: "No Images",
					str_21: "Delay",
					str_22: "ms",
					str_23: "No. ",
					str_24: " Download ",
					str_25: "Success",
					str_26: "Failure",
					str_27: "Download Failed",
					str_28: "P",
					str_29: "\nDo you want to save only the Images that have been successfully downloaded so far?\nAs long as the image is not 100% dead, you can reduce the number of download threads or reload the web page and try downloading again.\nIf website has a Cloudflare firewall, you need to obtain cookies yourself and use Set Cloudflare Clearance Cookies to fill in the cookies.",
					str_30: "Image Extension Error",
					str_31: "Compression Progress: ",
					str_32: "Countdown ",
					str_33: " sec",
					str_34: {
						n: "JS Go To Next Page",
						p: "JS Go To Prev Page",
					},
					str_35: "Next Page Clicked",
					str_36: "AutoDownload Completed",
					str_37: "No Next Page Element",
					str_38: "Return To Previous Page",
					str_39: "Previous Page Clicked",
					str_40: "No Previous Page Element",
					str_41: "Cancelled",
					str_42: "Cancelled",
					str_43: "Download Failed Data Is Empty",
					str_44: "No Picture Element",
					str_45: "URLs Copied ",
					str_46: "About To Scroll...",
					str_47: "Left Click：Download And Compress\nMiddle Click：Export URLs.txt\nRight Click：Copy Image URL And Title Or Aggregate Images",
					str_48: "Downloading & Compressing, Please Try Again Later!",
					str_49: "Get Pictureing Please Try Again Later!",
					str_50: "Favored Website URL Open in New Tab",
					str_51: "Please Enter A Custom zip File Folder Name",
					str_52: "Number Of Images",
					str_53: "Picture Drawing...",
					str_54: "403，Not Logged In To Website?",
					str_55: "Download Loading...",
					str_56: "Check Picture Statusing...",
					str_57: "AutoPager Loading...",
					str_58: "Reached The Last Page",
					str_59: "No Main Element",
					str_60: "Image Zoom",
					str_61: "Cancel Zoom",
					str_62: "Go To First Image",
					str_63: "Left Click：Go To Last Image\nLeft Click：Export URLs.txt",
					str_64: "Start Auto Download!!!",
					str_65: "Stop Auto Download!!!",
					str_66: "💬 Greasy Fork Feedback",
					str_67: "⚙️ Settings",
					str_68: "Current(※Global) Website Options",
					str_69: "Show Lower Left Icon Button",
					str_70: "Maximum Threads：",
					str_71: "Compressed Packaging",
					str_72: "Compressed File Extension：",
					str_73: "Auto Download",
					str_74: "ESC：Interrupt Auto Download\nShortcut key [ ctrl + . ]：Start Auto Download Or Cancel Auto Download",
					str_75: "AutoDownload Countdown Sec：",
					str_76: "Comic Site Rules Switch",
					str_77: "Auto enter Gallery In Icon Button",
					str_78: "Fancybox&Viewer Plugin",
					str_79: "Image Zoom Ratio：",
					str_80: "Number Of Images Side By Side：",
					str_81: "Comic Category Fixed To 2",
					str_82: isM ? "Cancel" : "Cancel (Esc)",
					str_83: "Reset",
					str_84: "Save",
					str_85: isM ? "Settings" : "Settings(*)",
					str_86: isM ? "Toggle" : "ToggleMode(5)",
					str_87: isM ? "Zoom" : "ToggleZoom(-+)",
					str_88: isM ? "Cancel" : "CancelZoom(.)",
					str_89: "Pause Automatic Page Turning",
					str_90: "Enable Automatic Page Turning",
					str_91: "Initialization Settings",
					str_92: "Original Mode",
					str_93: "Side-By-Side Mode",
					str_94: "Back To The Beginning",
					str_95: "Go To Next Episode",
					str_96: "It’s The Last Episode",
					str_97: "Have",
					str_98: "Page Fetch Error Please Feedback",
					str_99: "Retry No.",
					str_100: "Bout",
					str_101: "MediaURLs.txt Exported",
					str_102: "Format Converting",
					str_103: "Enable Side-By-Side Mode",
					str_104: isM ? "Export" : "ExportURLs(7)",
					str_105: isM ? "Copy" : "CopyURLs(1)",
					str_106: isM ? "TabView" : "NewTabView(8)",
					str_107: isM ? "Download" : "FastDownload(3)",
					str_108: "※ Where the message appears：",
					str_109: {
						c: "Center",
						ul: "Upper left",
						ur: "Upper right",
						ll: "Lower left",
						lr: "Lower right",
					},
					str_110: "Convert WEBP to JPG",
					str_111: "Export",
					str_112: "Prompt Message",
					str_113: "Scroll：",
					str_114: "E/Ex-Hentai Load Original Image",
					str_115: "Auto Scroll To First Image",
					str_116: "Auto Scroll All Image Elements",
					str_117: "Show Fixed Menu",
					str_118: "Album title has been updated",
					str_119: "Fancybox Activate Idle Mode (sec)",
					str_120: "New Tab View Uses Viewer Plugin",
					str_121: "Turn Off Image Navigation Shortcut Keys ↑↓",
					str_122: "This Website Uses Infinite Scroll Read Mode",
					str_123: "Show Capture Eye Icon",
					str_124: "Download Videos",
					str_125: "🔄 Reset Site Settings",
					str_126: "🔄 Reset Global Settings",
					str_127: "Right Click：Export URLs(7)",
					str_128: isM ? "OpenFavor" : "OpenFavor(9)",
					str_129: "Close Favor",
					str_130: "Edit Favor",
					str_131: "Save",
					str_132: "Close",
					str_133: "Menu",
					str_134: "Float Menu",
					str_135: "Infinite Scroll Initializing",
					str_136: "Right Click：Increase Image Zzoom Level(+)",
					str_137: "Add Fancybox To Image",
					str_138: "This Website Is Disabled",
					str_139: "Page Content Auto Insert Images",
					str_140: "Auto enter Shadow Gallery",
					str_141: isM ? "ShadowGallery" : "ShadowGallery(G)",
					str_142: isM ? "Close" : "Close (Esc)",
					str_143: "Next Chapter",
					str_144: "Next Post",
					str_145: "Fancybox&Viewer Play Delay：",
					str_146: "Fancybox Wheel：",
					str_147: "Gallery (0、1、3) Wheel：",
					str_148: "Fancybox Slideshow Transition：",
					str_149: "Download Interrupted！！！",
					str_150: "JK Scroll ",
					str_151: "JK Smooth Scroll",
					str_152: "Viewport",
					str_153: "Title：",
					str_154: "Select All",
					str_155: "Unselect All",
					str_156: "Reload",
					str_157: "Download",
					str_158: isM ? "FilterDownload" : "FilterDownload(F)",
					str_159: isM ? "Function" : "Function(6)",
					str_160: isM ? "Insert Images" : "Insert Images(1)",
					str_161: "Threads：",
					str_162: "Preload：",
					str_163: "🖼️ Enable Simple Mode",
					str_164: "🖼️ Turn Off Simple Mode",
					str_165: "Images：",
					str_166: "Filters：",
					str_167: "Width：",
					str_168: "Height：",
					str_169: "Theme：",
					str_170: "Reverse Selection",
					str_171: "Show File Size",
					str_172: "Drag Sort",
					str_173: "Drag the image to change the order of images",
					str_174: "Export JSON",
					str_175: "Exported JSON",
					str_176: "Export Markdown",
					str_177: "Exported Markdown",
					str_178: "Copy Markdown",
					str_179: "Copied to Markdown format",
					str_180: "Auto Export URLs.txt",
					str_181: "Combine (Vertical)",
					str_182: "※ Gallery Image Loop Toggle",
					str_183: "Exclude",
					str_184: "Culling",
					str_185: "Auto Culling",
					str_186: "More Menu",
					str_187: "Create a folder in compressed file",
					str_188: "GalleryM",
					str_189: "Single",
					str_190: "Webtoon",
					str_191: "Simple mode enabled by default",
					str_192: "Auto enter Phone Gallery",
					str_193: "Export JSON",
					str_194: "Copy Markdown",
					str_195: "Export Markdown",
					str_196: "Go To Next",
					str_197: "Go To Next",
					str_198: "Gallery (5) Wheel：",
					str_199: "Double Click Go To Next Page",
					str_200: "Convert AVIF to JPG",
					str_201: "Convert Quality",
					str_202: "Hitomi.la Image Format：",
					str_203: "TIP✨",
					str_204: "⚙️ UI z-index",
					str_205: "Please enter a z-index value（7 ~ 2147483647）",
					str_206: "List Size：",
					str_207: "Default",
					str_208: "Image CDN",
					str_209: "Not used",
					str_210: "Fancybox Last To First Auto Close",
					str_211: "Fancybox Last To First Auto Go To Next",
					str_212: "Import",
					str_213: "In unifying image height",
					str_214: "Download Method",
					str_215: "Fetch API, XMLHttpRequest, Need to be used with extensions\nChrome Keywords：--disable-web-security or CORS Unblock or CORS Control\nFireFox Keywords：CORS Unblock or CORS Everywhere\nWarning：Unsafe",
					str_216: isM ? "Chapters" : "Chapters ( C )",
					str_217: "Home Page",
					str_218: "Jumping to chapter...",
					str_219: "Prev Chapter",
					str_220: "Prev Post",
					str_221: "Go To Prev",
					str_222: "Go To Prev",
					str_223: "Go To Home Page",
					str_224: "Chapters",
					str_225: "Go to Catalog Page",
					str_226: isM ? "Last Updates" : "Last Updates（ U ）",
					str_227: "Go to Last Updates Page",
					str_228: "Pause AutoPager",
					str_229: "Enable AutoPager",
					str_230: "🔄 Reset ICON Coordinates",
					str_231: "Error Retry Count:",
					str_232: "Error Retry Interval (sec):",
					str_233: "Documentation",
					str_234: "Combine Images Canvas Limit",
					str_235: "Natural Sort",
					str_236: "Images Combineing",
					str_237: "In unifying image width",
					str_238: "Single-threaded request lnterval (sec)：",
					str_239: "Reverse Sort",
					str_240: "Fancybox Thumbs Show On Start",
					str_241: "Fancybox6 Thumbs Appearance",
					str_242: "Videos：",
					str_243: "Developer Toolbox",
					str_244: "Dev-Tool",
					str_245: "Filter List",
					str_246: "Image URL Filter Blacklist",
					str_247: "Click To Select",
					str_248: "You can match either a partial URL or a full URL.\n/ad/\n/emoji/\n/fileName.jpg\nhttp://example.com/picture/12345/001.jpg\n\nCollapsing the blacklist input box will automatically save the blacklist.\n\nFor the currently images list, you need to manually reload the list to apply the blacklist filter.\n\nWhen you reload the page, the newly fetched image URLs will automatically have the blacklist filter applied.",
					str_249: "Combine (RTL)",
					str_250: "Combine (LTR)",
					galleryMenu: {
						horizontal: isM ? "Horizontal" : "Horizontal (5,B,R)",
						webtoon: isM ? "Webtoon" : "Webtoon (4,+,-)",
						rtl: isM ? "Right To Left" : "Right To Left (3,B,R)",
						small: isM ? "Small Image" : "Small Image (2,B,R)",
						single: isM ? "Single Image" : "Single Image (1)",
						default: isM ? "Default" : "Default (0,B,R)",
					},
					FancyboxWheel: {
						z: "zoom",
						s: "slide"
					},
					FancyboxTransition: {
						fade: "Fade",
						crossfade: "Crossfade",
						slide: "Slide",
						no: "No Animation"
					},
					ShadowGalleryWheel: {
						d: "Gallery Scroll",
						t: "Toggle Image",
						s: "Toggle Row"
					},
					horizontalWheel: {
						d: "Horizontal Scroll",
						d2: "Horizontal Scroll Custom JK",
						t: "Toggle Image"
					},
					colorThemes: {
						light: "Light",
						dark: "Dark"
					},
					tab: {
						p: "Page",
						g: "Gallery",
						l: "Lightbox",
						d: "Download",
						o: "Other"
					}
			};
			break;
		}
	};

	const icon = {
		main: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAMAAABEpIrGAAACFlBMVEVEREAAAABEREBEREBUXnFTXXBTXG5VXXJUXHFUW28grV0grV0hrl4hrV0hq10iql0oomAhrV2BiZiAiJd/h5V+h5Uiq16OlaKNlKGMk5+Mkp+KkZ89p28nq2Hp9+/n9u3t8PHs7/Dg9Ojp7O3d8+bo7O3o6+zn6+3m6uzl6evX8OLV8OHi5ujh5efO7dze4uTe4ePb3+LY3eDX29/W2t7T19u35Mu25Mr01lqw4sbz1Vmv4sXA1NWs4cPw0lnv0lmp4MCk3r3ozVuh3buu0M6vz83kylugysefycadx8OexsOdxsOF0qZ6zp5pyJK1p2S0pmOsoGRWv4SLlKEmuZpBsnc5t3AmuJmQi2ont5kmtpcptJiOiWg0tWwytGorr5Yqr5YsrpUws2kqrJRNmpMusmcsqpIuqJMssWkqsWQqsGUnsGUzoI8lsGGAf2wkr2Ekr2BzfI0irl8hrl5ye4x9fGogrWAhrV03mIwgrF9xeoshq10gql8dp2ccp2cdpmkcnIUanIYcm4QRoIUTnoURn4QdmYM/h4QcmIMSnYMXmoMWmoIbloIclYJDgYIYl4EaloAek4IfkYFqbm0jjoBqbW0ni4ApiX9Hd35kanBjaXBhaG9MbnpOanhOaXhPaHdDbXZHanZGanRLZnZJZ3RSYnVMZXRPY3ROY3VSYXRQYnRTYHRVX3NUX3RSYHNUXnNTXXJTXXFME6frAAAAHnRSTlMAAAUGZ2dqeHh7lrzNzc7O3O/09PT19fn5+fn5/f4hZOrvAAAB1UlEQVR42oWTzYoTQRSFv6q6RqOoqBicTTCKK1cOURBGBV9AXCgu9Vl8FF/ApcshI4qKgrtBByZK0HSGmMxkMrF/qq6LTjptErGX5zu3uu65dY3TYCh9ag2UNPsfjnmpZW4MgBbaIy/6PCnxvL7gEQhJ7AruAqifcZ96EHDX67ngKgCJn/k3B6AC1O9Cj9ri/2mBsZIf9iLi0rMFDhhjbO6NsL9er+CQG3pYMT+XuGVmuH9SzPF7S/UONDfUHl44/6A24wfdpMgsSO6tP52ffxjF6cUT056MBdxf/cVRzP6PiQG8KhZMJedhewik0QT43RsBQUEwLufZx53Td85p7wCwEu+Fs6qAGBsA1aO3XUZbG/EAsAJJlM/MGgOoDltdYNTam3JIOlVmOaj2N/sAjHf9lGdBqwACmmi0FU/TOWxfEY483o/9tcuvJBXU+90PaZHf5NtVFzTL+N7bqD4GS9DRmzl3btJWk2WFIKradqX8LfudU3VKBuKd0vwc+HCjNDJhkJXfB6jq+wZJBSAT5MmKN1/la7sJ+jmsiyQrdkZo9N819FNnXcSZFTt1rGnXhl/G6a26IP/YOXczi5prQmFY3snbkzNSXGyBV+28p+nNF+vn2h97PvHD5SOHkgAAAABJRU5ErkJggg==",
		eye: "data:image/webp;base64,UklGRsYDAABXRUJQVlA4WAoAAAAQAAAAHwAAHwAAQUxQSOAAAAABgBxJkiIpB6q6l587iuzxabKgwzEKwyzI4H8ZBcGBLg0iYgKYkGkfP/4Go1H493yukJOQrq/m65zzK52VbvWW64KLrpVLvawNfpdzeOHaaOBlaH9tOCmnWB9r478WCOitBTvE0AuJVYNxtRa9ZmsqM+PjtfDBo9Tdr9RXJBUMpPpysVTwL/X1LHV3LtXiqczMwpXMBaDnEjMFoCvRBgDr3dwbUrVvKi4DBABeYMZvAsR7UC8mvkoAcRqszrzIvA2AOAtUv57mmVwoAMTMlEbMzAd33/5g4H/ftSwAIGYmAFZQOCDAAgAAEBAAnQEqIAAgAD4pEIZCIaEMAgAMAUJbACdMoR1B4B+Lv43c+fq53mw0f9VtBm4A/gH+G/U32K9Qd9ADyvfYV/bn0c6PJj4f4CaU2oLHX/pPTTzMfQn/T/tnwB/xj+b/6L+v9TN7Ef7DsCGa+ST6lWtII1sP5556JMwBiQJ/v6G3hkIztqj0FNAA/vZ/+/+APed/uyjSeg9KUi2ZJZ80f4rCO/pikd6rMSCxHotqPS5q30sTLG32jT2xL9EP7/Xb/bMDGn9F++qv+ycP9T2DMPkrD0s9qwMd/2j/XP7/Dcp90+EUo/kENdISaKoAQ2+YjgTMW/+yoiirvPEEC//dYC/9r0UY3/+3+9pz/4Zdbayk0o15hBW75xf0fGctvz//O9q5NnQ7iqZitP0iHE5aqz1J0Pc/mFu0FU1LccFZIs3xzolGgtlMMFc9+/RX6lt5WKP+bzc+/5uPB8tUv0LEVXizp2tTzmerN7LhLBt0HVdPFKSItp97AEATujh3YSWiHHzc283n9fbywZxk6NReo2r/rj1oK/oT+4aRH7tYjCyPO2wNr7pqf5BMjAeu6aW3aLSDwAK0rtgvAAivRIDkPyvvGW17Qcz3GBvk6rE95m1KWLi7WU+ufL9MMlCx1A8JYz9lerDLrsz9skvA43mZ0lrkQc9fk2Dc5zyr+LT5DPfJqflpiCbZz7dHDkicQZ/2v13TDxv37Mfl+AuHXhzSWT/bBv5KUsR1kQfqUwy74AYmKSP0qgK3ddqA5kiG1T8M1Arj4wcj44OP/wmIGJ6eeT1p+h9VrjkpeDCsgLAsBSIEovVqLIykoUZzsuPRKSVLIT+rIpbJOoa/jLr+J7KVmJ0sT5KDWPRNgbuveXc79pTjxVfGKjK9n+D9xMq24eUJRbnUDt/+c1oGsHfLUBzIh1k5W0owA4YVXvw4kC4AAAA=",
		arrow_u: "data:image/webp;base64,UklGRgADAABXRUJQVlA4WAoAAAAQAAAAHwAAHwAAQUxQSLkAAAABcFRbW+P86XHAIAIXaYiaHQZSwUtWPVHQWA4Kpq17+xxEBAO3jRQly3z4CGpxJs3FxrG9GDmjHnIdZS1GmncxV2nWYarmrXjvrIdvrwXhsl460Sy7rKeuXpy/s96+5xUqA1RExFOElBPpDFLTLMKIZjIDlQbFXFAuFsXGKDEOXsGH4AvhzwV/rqQxTuh7FTP0vfTR9/o+Bb+LgIHfVSDA7/LOsO869qfQfyE8tbR2/1eiz3m7mFBTAgBWUDggIAIAANAPAJ0BKiAAIAA+KRCGQiGhDAYCAAwBQlsAJ0yhHUHjH4m8yrri2Gcbckf2T7dO0B4kf+H6gHmA/gH95/UDhAP0g6wD0AP1u9L39nfgl/bv9Y/gA/Vi5QVyf87zgDnl83Lst7gn6a/7ngGv1VW9p+Rh0pxS4KW/dJDUMojJnr/eXdEyp+UXAAD++l+HpOrnOlx8/3Z79rD/mI7hsW4/QzMD4K4o41SOI6blpRqcf1qzeftffrK+tmr8dvSn/2uOQNHhgAx/xLX/NT5bvwlMsuugVpIRsfc//0W32hw5yLS7ehfC9eaOnHVCEFrD87xU+jwfUc3eVqB/qqcgev1LUCGhnQ8YZSOKdke0ezKbjIDXDo9WXtx9hh3EeRDdV7fv+7p0HyIv/+18StHi/gRaKiY2x1/BoTHQpQ5ymbck9eq6ZNo6HDde13uuG91GM53rKampWEGx84+9+wGWkPwvz9aQ6vhD14RFT3xPkz6gNGSd8SddraNbqt7grkynplAu24w36/q2UH6WJ3B28Fmu2B8rpirsg1B9PAaovgu1lD16Lk07Ro48qLlrYzZ7NN6/zL311srnNR+xVZX6yaZ/f+Vi1s6UN//8RNhJQg+ekdltTyX61Vdf7F1t6H/ELMEuHXSJ2EPRPgAB9mSK4WnYYAyflSeeeUUagqp8/agKBcIsKZWSU3+PfhbOj839Qmr+B2xWBXlY1Rcwhho1tXgAAAA=",
		top: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGoAAABqCAYAAABUIcSXAAAAAXNSR0IArs4c6QAAIlVJREFUeAHtnQmQZVV5x7v79TILs7DJwCzEERwWsZIKiYVbxMECqjAIaKoQ1CguxaIhlWBiqSWk0CQqhii4ICgVQTQaBNGACoOogIoUVaAgBJF1BgGZfXqml/fy/328/+W8++5but/rnmZmbtV959yzfuf/P993zj3v3nN7e15AR6VS6U3FPe+882qu07gi/8c+9rFKGt7b21tzncbNNP+EGjqdwpuUPBm/+c1vamR++umn4/p1r3tdoXg//vGPI3zvvfeuIeXQQw+tuTaJM5W8mkYXtnSaAk0M1ZkckwIZELF69eqQd+3ateFu2rSpRv599tmn5voPf/hDDRm77bZbXO++++7h7rfffhWINIkmz6Qhy0whrqZhCDadRzNyBFovxKSkQMTmzZt7t27dGnJv27atV2E9vm4k+6xZsyoirWdoaCgI4nru3LmEVVLyIE6dI9LMNNK2C1EmKK85KTloi4lZv35934IFC3ohZt68eb0jIyO9o6OjcULOnDlzesfGxgrb0t/fX9myZUuAPzAwUOEcHBysbNy4sQJxKruissspcWhcM9K2h5YVNq5Rz+w0vIggzNpLX/rS0ByT88c//rFPvb4PYgRmH6QI4D7IkPYQ1zs+Pk5cuISXy+XCtvT19VUgq1QqVVReuCqjojLKhKvsMuQprgxxiivvueeeZWsbpD3wwAMVzGNey6aTsP5OwW8nfzOClB8N6YOAvfbaq/fZZ58NkqQFfer5kFMiXkT0LV26dOD444//k3333XeZAFw2e/bs/QXuIpExV6DN4ZR/NjIp/bDq3cIp/2YR8eTw8PAjMqWPrlmz5tFrr7324ccee2xU5ZeVrywix1VnWdpZlgxlyVJet25dRXWXRVIZwjSeBWGyBNFslR3udBBW2Auj9i78NCNIIPVh2qw9qq4EOTpK6ul9anxJRPW/5z3vOVga92cyeX8uYg5T+CyL5vJ93cpNAVXerSLuHpnAO6Uxd335y1++T6SMKXwc8nSMQ5rKHE+1TJ2lvD00bMqIAsR0DEpNnMaDPgiCDEybwCj5FHils88++5DDDjvsGI0dK0XcAghISbFf+YmKw2G+tpsjJ4LTMPtFjIar9Tfdc889N1x44YX3qlOMK3F2YhpVxzhmUROa0LAiwlye6++W+3xLu1SiAUtJYpKg2VSfCWL8UXVBjnpvvxpXOvzwwxeccsopx8vMHCuN2t/lIBZ+HYVkTVTsFEj8Omqm4IRJpkfUsa6/8sorr/3Vr361XmnGJdOY6grirGEQpraVmSlO9fjVVaIAFOAgiXsgaxFmTtPgjBwlKUGQJgT9r3nNa/YQQX+zxx57nCjtmesyqm6U5zDKTv1cV49W7XhuMHFquXnCqlH0iEiLy9im8epqEfbfP/3pT5/VODaWEqY845oAlfPm0PdhLiupdtLeVg1su2AAbKRFuh9SG0slxh81vl9mpf/lL3/5vHe/+91/Kw16kxo0m/ycOoIME2K3Kkgmby68bTlz4GUEOhyXU0eQWfUPq9Ndc+mll15+9913b5R5HlNbGMjU18bHNZUfb6RdLrdtARskzBreIL5lsAFLSdIMqS+vRWiQ7PyAzF6/etzrNUE4S9ztTf5qGSFLcp2ZPIRwPXl/SwELEqTg2a/yMy0jzOFU7Wtx8rTGpYvU1lUyf2MaX0dTDbN2aWaJSYxO0C3t6ogogwdJeVOnBpTUwJIa16/ZU5B08sknLz322GP/Qdd/kRBiolIysrBGxLjuAh6aBiUEZOnSsKo/M38kchgup2and1x//fUXXHXVVY9Blq7H1Ok8YxyfClM4aaIMVEqSzFhMGDB18nP/EwSJtIGPfOQjrz/kkEM+qIbuRl4dmYkzaQ4DHJePnyO9Jl3RkaYhXuky05amV7rsMp/G17ikw01Ph8nddO+9937y/PPPXyVrMQphup0Yk4nMTKH83IPFRKNTzSpucdaMYo+EjHwmKZ3VSYNKMgv9mDo1cHDx4sVzPvzhD5+pycIJ1XyhLfhdjmrJ/ElYRo7KyQRJ47PASXgA39lUZnjTMPurbiTA71MZwq/Jxnc+/vGPX/zEE09wcz2CKZR5R8Pqxq1OyHoeAUvdwjVQeZKULabbWpKJ2ZwaNHjkkUe+SBOGf1NPO6iaLyOpWk0dQS5f+SOJr1uI1XE0BFCI6ouyfJ1zawgjOfGyHL/VROOfb7755qeUfwQzqGWpbDqfTuEnS9akiGpGkgQc0Kxo8C1vecuyN7/5zZ9SD1tSBTslacYQFKwkPyamFWGkq6YNVxbksW9/+9sf/Na3vvWoZrUj6rCjzchyPUnVTb1oQdsHgJsk7pE0Jc3ujdAkk/S+973voOOOO+4/RNIiFU5nqCMpJY94HfzY3E24A7XdiNYJQ94G8oRcxPlwOk3X5x988MFHysTf9fOf/3ytxqweYdIj7YqkwquHU5j1aGzrkfZxv+liWrptL8qaJEqEJE8cVHHJJGl8GhJJK97whjf8pxqwm5Kyqt1HXhND/qo/XDfaYcTPhMPySD6bRHlpRvY4wHMXVc0SUSzs7knbJf/fffWrX71fHTfIwuVvFNol7Fg/rNDhVVbDCQ9p0wONaHkkwvUwDedvCZaDmDiYJMydVraXrly58pNqEDO7WPGu5o1eSkVc+1S67LqlENspQZGs1TYhUbSL62qHZP1yNzAACzDByoARWIEZ2IGhm5OU5aBCty2iyGmT55tZpuDM7iRAPwK99rWv3Udj0qfpVaq8RosQJj0hyCQVSjUDA5E/lTttj8RN29cHBozPYAI2YARWYMZCABhCFpi229SWRCGQSWIaTkUae+I+SZUPSPjB/ffff65M3r8qfLHSF5KEQG6sG9mukDMlneVOO5nDJGMNWUyiwARswAisuLcEu8eEYfWWJrCljFZtbEoUBUAShTAuqRfE4qoqjptZ1Fq2efBDH/rQGbp3WJEKm/PXkER5L+QDXFqRpfb1ggnYgBFYsQAAdixQgyWYggMYtyKrKVEGEzX1uKSwWBZi3U62d+CjH/3okeopb1K47TSVZ72LMvINI+yFfuTbxHUV7HAZs9RGJl1vAiOwAjPMoMILx6tmmDQkikphGpJs8rCxVMLanY6Bk046aani/tFCpoJW/TskSQaUNrbSLNKAEViBGdiBocerdk1gQ6IsTGryNEjG/0j0DJ3M8v5e6WIajkDpSf58Q1zmjuTm25higF9t5dwNrMAM7FheA8u8CWyGSyFRVGBtSk2ebG2YPXrGueeee6R6x+EIYuGqQkV9hKW9rZkQL/S4Bm2twQWswAzsMH9gqXbXmEAwp6wiPAqJckK0iQcgeb6BQmV3VU//wPLlyxdoJfx0hdUIQz6TtrOQRJs5UrISsGvwATOwA0OwVLYS2IKxJxZRWMFPHVFUktcmgR7s888sg+L73//+U6W5NX/6maBU4IL6duigtO3GQw3OyAIzsANDsFRc/GeX3gg30qo6oowkDDPfh3GtW/F8XdzcvuIVr9hTj3n9daoxiVDOvssVAikuJhHswBDzB6ZgC8Zg3UyraoiisFSbeO4ObTJJcgf0IMpJkiF7xkH+zKZaGNydlakGGGRaBXZgCJYmC4zB2stLRVpVQ5TBTccmGFd4SQL061m7BYsWLTpe11nFCOYz1TKXtTO6KVnGxi7YgSFYKizMn7Wq2VhVR1R6c6s76yAJxhn83vWudx0nfzzSZWF2RiIm02Z34ipuc8ESTMFW5ZXAOh2r8nVkRFEAKkeCdKZHIagojxerJxyt60hD+vS0IOTfddTPAo1VFRu06mgwBVuFBVmeAZImb/4yoqoF9HCnzFsVCxcu7OVZcAqB+Xe+850Hq+ClpKNSiNl1TAyBtDODJZh6mg7WYA72cJAvGSbjUCGx9K5Brk9Txz69yYBaxnoei4pS1VN0J71CJEEe2pStkqcCVIubdofOg1yNTmTcDoeqzf61jup1HX8gCtOKXnwY02Nnv9R0fVzXZa1axJsjIq3y6KOPxj/BvEFCxjqNstljgNONmR/kH9TD8X8FGAkg26Hd9VUmMtVHJiHtpkuyTJU3GzLAVDgPirx4gyWdVOQrD6Kq4NeZPQpANTWdXKGbtflOlzY632PyFUzlteVxHZK154Ybbpgj+74np3rrHKVxdLj5PDWRU3BBfWDEgd/144Ip2IIxWBeZP6dnIIuD2Z7+eYzXMXmZTDa0T/+fhEatWLHiT5UoanNGMuG3EFHINP2kMrhKmewePacw//777x9y2E033TRXL631v+Md79ggUBwccnMh2WtZzFJ031PFKupL/L1gKzl+DdZgzmuw3FNpdd3vL0eekF4J465Y/0LyGiYmr18sD6hA1HLorW996ykqZD9dQ1zROND9ljUokUbmo9QTe7/0pS8tfOihhwbzcbon7H/wwQcHdd+yTf/d5aOrzckHd/06ZAY6n9QgP+8Ul/X24yr5Y5wSzmVxUBYXEFThiSXGqboxCkaVkBeb+e8fdgc1vz80Bch+Kp3Ow/WmdSLvRRddtFCDbx0LTvfwww8PXHzxxQtJ6zC7RWU6rpuusUrrww+2YAzWYA72RXJmgrMawdSQt8/FckwkJGjpqKOOWqYZSWZOXJHdbjamWVlF9cmslT772c8ufOqppzIT3qiMJ598sh9C9RL18zawmrio7EbldBLueuxSFtiCsbwxoQB7OICLdO0vpthkYJ0J2yhWYysAmT5cXnBemhQ8vSqEYDqS+p8L0O/vf//7gS984QtoSR3wWaKcRzPaEnmkfXXEFtWRy97ty8CSesEYrKuYBwdwASdUSprQKCYSBOhhytjHgbEKVeTQk5/ZTS5p0mM6GldUh+z24CWXXLKAWVIqT+rH/qfX9qun9n3xi19cqElHnaksqsv5OnWLynYYGIM1mIM9e2nABXWam6yh3D8pUWy2oXUnNtvgAUsyLUmFdOG2uWlct/2uKy33jjvuGLr88svnY8vTcPvV3oqee9946qmnblTDC8nSDKv3K1/5yoK77rorM+nOX1Sn4zp1jVm+DjAGazAHe+SDCzhxnXUmAABQQc0+Ys6vv5Bf5IJT15W6oG67ristV89rz/7+978/V2FZA9J4TVYrEKQlmBHCJfsGkTqPQTpNh1/A9H7961+fp+0LevWg5NY0nrp1FJKcppuM32WnLhhLduqMDU6K2s4/jP7Dqo/nyFV5vGMrwvi/ZEi98wT1zIUKB5zsVD7kLASMiE6OIkG/+93vzr3xxhsbkqRlr/Jpp522Qfclo65bJqV80EEHjch8DNFLHZ64vdx3aXzoPfDAA7N81XhwS5J27nV5uNWTHsEYtEVvgfyvahiVRo2pY41L3rL88Zw6U/ToaZ7xaQCLfYXobWgVLMuUxE4onYvZXgl5knTdo1cw5/3kJz+Z06iE+fPnj59++unrly9fzjtJNQcvQp911lnrtFzD1gOFx6pVq+Z885vf5Hn5mvi8LDWRXbwAY7AGc7CXhsVmXOnMr8YkYBepnx6maWKYvoSo7navXEMBJQ8MZlhjyfw777wz260ll61HW+FAxHptu9OQCDQLskRaHZEuT2PfbMY+2u4w3LxMaVwX/FEXGFMPmLt+c+E6gqh0U0ISwqzPhCjn6bpbBAarDZqdLbjvvvvqBnwLsGTJktEzzzxznZa+MBFxpy9TgjmpOYnTyn/ljDPOWPeSl7wkb+KIjgMTqRWOBXmQkK9IRufr1AVj441rsijX3GQaxby90wonk78IAO7MWUl45JFH6qbQrkNjygjmDgJMjOPyruO1Ot2jvZXWs5yUT+Nr7s+4Md6wYUOGjeOKZHXcVLgpJzXCcLPrCmEWv9xhh6VuN4QuKkMrCKXPfe5zrCDUzUhdvzYT2cbEQTPT0CKHt3IhTBOjnre97W0bjzjiiMJ2UQarGMigsbvuZrpI5lb1Or5RXmNszEmfcsF1DVEE5A9lrpm65uMne10ktDSo//Of//xC/WlZB5DreeUrXzkM0AAO8A5v161qV8+JJ564WUs3mxvlYxUDrdZjXHUdpkj2RuW0E94OxjVEyTRkDZfdDL/sZWHPmwxIFrqooRqLBlkxaLbacPTRR28+4YQTAtxO6ndelTes8jb52vLZra5iLNBuLXUmuKgNztfIbVSPMTbm5E+54Dojih0fCcgfmi5uyYd1cl3UQO3gNcR/SczyisqmgdKAjdKA6DSNGlyUt1GYy5CGbm22isHN8mWXXTalqxiNME45CaL0f0fWHu7uYdanXm18KoucAo/qnv2Nb3xjXmqf02pYBnr729/OmLINcA1wmib1O43dNC7vdxqNeSOMeerFMXvMp+PehlUM7TDW8DYhn2ci12BsvHHhwPnNTaZRROhOOBKQUL07QNEM7IlqpiyzC5mom9em6667bu73vve9eG2nqCzuzDVL2/Cyl71spF2C8uWYjHx4ek0aViaYRWrdrZAsZNcffPP4ez/Nm29TGteGPzAFY2QAc5NkLlxGEKW34mJbaalaj8aI2CAXZmU7K5r5rHbibrpo0i233FLT6LR8rTaUAY77nnZISvMW+dspQ9sBxSqG7ssa3jzz9363NQuMwRrMsSBwABfcesAN7enzli9cMIDp7jjbzVjsljUTe5y4To98z7v11lsbLk2x3MONLMs/7QDcrmztlMUqxgc+8IF1WulouIqRX87Kt61deZwOjMEakjQmBgfpZAKOakwfGSGKDFoUDI1Sz39CgsQNohtq1xVNxs3f/bsM9eoxvZqyDsBa1dMq3mWmbqs8xFdXMda/+MUvLlzF0JhSOOlJ62nkd/12wRaM0SgwB3s4yOfPiJK6sxd4bN4uEOOhC2Uq6zHbEdnQ3zpjUoGDJuWyqp3PeMABB7DasE7PEbQ1acjnb/fabWiUnnhW47X9wHqNj3WrGNpKp072RmWl4SIlLtP6wRaMwVoExUMtupEPLuDE+YMo/X8TAQDEDvsM4prpaCJWjp2JZUPvSQt35qIwx7VyuX/RG3gxk6MXvepVrxpmeYfO0qrcVvGt6ia+nTIY2HnUbOXKlZvp5eRBZmRvp440TVF9hIGtCAywwRzs4QAuyG9u+LeqondLe9kaWr3I36qoKBODG0SVtcX0rzUrIh+ZJ632FOBDS/kVPSa9ARNYNbeOauoWNbhphiaRlKWjaXuUpke7dm455phjtjBNh7wmRU4kKsoBW7RJ9YReUD4n91AysXx6IjpVZvo885MqxmcQZDOZpjL7Gb/66qsf1PVGpDBQdgnr5ECDJGhbRXSrzrSydstUup5OSXJddsEUbCVP4AzmmqKzAXsojGd8yJsRZeH5oAg9nJs/mz8NcqNaqLzVaVyReqODWrrO0zJhgwSd5m9QbARTdiflt5PXWKVpwRRsUSWwBnOwh4O8vEGUp+gMXthGTRFDm1T4uM/bbrvtFipxhS4ordhhjdyJpHUZ5JlMPuefiDuZetrJk08DhoSBqfHFlazjYA8HnkiYm0yjGLRkD8M2wqiYLvN4rQvSf/oPaDxZnVaa+icCSLtpp7r8Ijmmqs60XPxgCabGF6zBHOwZn+DCEwnkDKJciP7hDNvIV1402AdJmlDEZuxKM6Y/1W4mE+mdRxVl4xZxrY40b6O07aRplLcb4e3U304aZCEdGNnPNX6wlD+wBWMIA3Ow5z4OLpwHN9MoLjhQOa0MxEtVDG4UQIGcen7hhzKn/M3wXM2RY3I/CNzonFyJ3c/VSD7CO6gtPiUBlioncAVjsMbsgb3NXlpHRhS2MG/+GOM0ZY9xikL1KPAGPXD/QwpIG0GP6VD4VKYdxg8mxsZ40TgwBEuFhSaBMVjnzZ7HJ/JkRHHBkTd/CuJ1kExFr7jiiutU+VYE2HVMDAEwAzswTDEF4yKzl5aeEQXjZtDmjwI4dZ8zpoFuTFPIURG5lh7hHmIXIfCnhe/MfrAwJsYIF+zAECzBFGyNc2r24CLFMyPKoGL+WKXQU7OsO2XTdHqAMlLwqF51+R9V8iyC7DraQwCswAzswBAsPYlQCfHVNzAH+3S259LriCKCO2Jrle+pKJhewKnXFjf84he/+C8YT0/3IBe+s7pgYixSfMAM7Iyj4kKb0klEuhqR4ldDFIWictYq5vM64mtkqKiWUPgMzyg9Qo9T3aqp5N0qLFOrVMC0kp3J3wCDCliBGdglOMaHw8AYrK1NebMHfjVEpYDCrN6viukijKvwsKeaRo6q4BGp7ejXvva1S9U7tiAcZ5p/l//5mTEYgRWYgR0YVjs+LwQExmDdSJvAso4oAE+1CrsJ40o7rtVcPg4S5k/XI1oCeULnJfLvMoECIdWmpPOyVHQJWIEZZg8MwVLXceuTjk1F2qR09UQR6CMdqxQW03R6g5Y7RugZnHpg8jb9lcy9VWiUBVTcTjULzJNUxbACNmBkvMAODJlIgKlnes20ibLqNIpAKs1rlYLjpgyVpSLdoPFk0DYE+MQnPnGFHlZ8SGky85cKTpk78tGgrRVh8juwASOwAjOwA0NucIVJfGOq2dhk3AqJciQuTGtyUVal8eVFxiotx/MFstAoBNDjv5suuOCCT2n6uQahOcmLq2OH1qx8G91+sBAmnwYbhUWHBjOwA0OZwPjiKNi20qbAkp9Gh0Du1VY1sfe5puvs5FKSPe3X40wD6hWDih9SpbP0Z9dsCTNbD0ku0dND58oG705eTsrG1THV7xo1asaUhatNatrzHZFrTuGxVs+tn3v77bc/rvhh4TEsTdqquG3iZ0SrEKP6K2NMZnBcRMaHKxuNTRa+pUaR0NN1Bj1dxkoFPYNBUYKEWou4rQyYejvwkxJqs4UmP/60QYS90I98m9xe2q6nav8dLMBE4aFNYAVmmD21vcbktYNFU6KoHKYpKDWBAn1cvWFMPSfGKkVvk3ebBsitevr1QU1Fz6dXWXjy499RyMq3xe2kzbRdT//+DizABGwYm+SPj1WCHcNIavJaaVPgx0+rQ4XXmEB2FJYK92u1l8/tsGfSECdmUELFqYfvl+jRr3/SMxGLyM9JPbg6okqHtap/psRDCLJI7mzcNUnC4UltNoImPQ5JnDZ3SrNNOIzqWYi4F+WeqV2T57Y3fQLHiQxofrwSWSU92iStfu67hkpXQ5Yevt/r7LPPPkfPcy93Gbj2Q5j9rmumuhCiI8QzOVzgFwa/u/DCCz+tr14/kydJf2GENgkDzB6WqGZcchlRcJOfpqbP+RDG/nS8omJxFCYQgZjV0IsQVnHDehTq6XPOOec8rRj/SPmjDDcSl4b72uXPNNfypbISVpWT1fAfqY3/QltpszUJLEwSGIFVemPrdiZlOajQbUujnFPCZiZQDw7Gdw4Vx7NeNZ/QUzpekB6SgEPSOl5VGXrve997hF4cPk0Cs9lhplX4FQ9hODNGwwyg5Au5fI3LqXZt0aPIl2mrn9uVYJvalY1Jit+WkqT4uGcSZjUfUHaZUUGLn/YeqKsWItMXX7tkgwr1DmaD8SVMoiVofHhRPYntD9g1S22MP8poaUUvq63WR4Xv0KPM+6kRLyKPBMUJNyWsGj6hThQFdeEH8Kg/JYhrh+NqfLlHb0d+5pprrrlXVfLqLH+k8tQvk4caTdJ1kMTkQZjFgnc7kwflqzkmDIYB9XglAeJLbSo10ywmGhJ6UGSxMeOgJhhDuMobkw59RPkIbWtzsuz1Hi4v7yp9COrwGqmn4EL1heqovijd16nL/0l6k+MqadFt6pjZyozaGVNwZnfKPzM+mEwrDF6eLN3ExZdENQPKPkGuWemAGhuEKV8QpiIGNd2fp7c2TtBuK69Xo2e5TLtpPcrPZRxpvMMm45oA8qrMKCINsx9XHW+rdtdcpb8pviPzxRPD2aqM8oZfZj7uKVl10AwvG5PQJB5vkJvd6rjsqLTNn+cRaDODkxkwk+UxC7JW68ttIiK+g6hl/AEJHx8Gs4apDLQsCNSedLtrA9xj9CbHUUoXO5hQh8vP18e1GurgGjefpxEgSpfly6fxNa5M+LC2Ob3xyiuvvEHrcWuVL/7eUeYgBw2qTqDiZpZ7S+EwrmfyYuKQH5Oo1OVnArTpKW5xm5kNTEoWmwFynyXQ45M7mEEtmfSbMDU+0zDFhR/Sli1bNk8vPa9U/lcr/b4uG1FSv0UrCnNcM7cIqDQMv5bI1oiYn+khlJv0tNBGdbDQFml+uKp7RO0bVVuCIKWP+yOF89jXOPdJLLRWFwk60iS3pSOiKMSAQRbXUnN2e47P7OhBQqb/MXapAUGWzEJ8g0oN5RNyrBmyixlfH+XjV9w897/xjW884NU6tIXOX8qk8I5vVk/ez/VEjzwx5JeJ3vT444//8mc6WF1RGp5pYOWF+5/4D87kYOYgSeHxD62yx4SBFYf0ZpZymTjgpnVyPdGjY6JcIYSlZHmSYVOoRrGlZuyjrllffJPCREGOooMw/NVrvq3Ur70glqusQxYvXnywPolwoMCKnZipz3VPxDVgqntEf4//n2ai96lz3fuDH/zgIWk9q9rxEA9ESaYgCL/C/RjCGH/6qS3xV4XCM1OXjkfINJnZXaO2TKqxjQozeEWmMNUu5c++SQUp6rXxkRZcrtOTtAIqtFJLVoNaod9XHyHeTx8hWSTN3Vdmci/18NkCdRaniIxNrkQEK9VbOaUtwzJPz2havUZvUDypP/NWa2V7jZZ0eHMw/mXFhZD0hAzN9IIUwlV+jQaRx1rUbVOnsmuOrhJFySlZXGMKU+3iiy4yfzUmESIEaBCG3+Th51QxcQq4+P4819SjI/s+iEAsbIvKjRtUpVWWit8L5t9q9Qt9eqBqthQXhEGO0sYTrPghhzh1gFj1Jj2P0fHPLCsNRVqkNB2bOspIj8LGpQkm61fjakwhs0ImGurV7PUdn4sTICWZt4w01VWSWQly0C7iOQVYpBHo8WUDhQVBhCtdrHJQn8DMOorSMGsLwPArKc98B1FKG8+BiIQginDI4FS67DFjyRNjDy4PoRBvgnicLtUicOqmqaO89KjbkCmN7MQPODqiCJlCXN5QiL28aaRArGibM17mRsMAJL5NIaBi/2/lZ3ofBMlvMiEqNiUWKbHdN67q8e6RUZ9/lDZWSORGfUpbpl4IUp54HVNpqTsIU6cJMpSmLFMZjxkTbw3ikS5Nwcta36NhFS2JRQO7NWFQmQ2PKSOKGgEIt4gwaQ6N5nvqvLiFhpW1ZUHsoi9A+wRUfKtC2Uvqzd4wX0WGNvnTE+EqjGriB6XhAg1KXfkxgRARrq5DkSAFgnQdWqMxL97+Y/sEXoFBg0grWeOdWlmEaSVIdccxpUS5EgHUkDBMIhoGYc8880xsko+WCTA+gdCLaQRbTRj4cinbTMeW0zKDsfcqLuEmyHXq2t54eVnlxWYbKo+XyKI+dYh4oRwX00aaVHt4TwmCtocGWXi70ft8MV0uwFNXOp3nmkmHVjViHNNsKkjTgB1aphlf7LCv/3ViX3DN5NibPcoRwDXbe1KWD0iQdkZHEdmx2Qbgs0UApPFiM6+7SKvjbUvIoePwxp9MdeSTXOFOh4mz3Hl3uxBlIUwY181IIz4lTr0+5Ebj2Fna16QrOqStsbcQxBDPdUoMYa3IIY0tA/7pPrYrUWljm5GGeWQTXLSNPMwccSEP10e6BythDP6Ow0VbcCEFF63Rf0rxPAjXec0hbHuSQ/0+ahrqwJngmjhrmmVi5mg/LiTiQmTRAREcrLuFp/pjUhy2Pc2aZWjm1jS6WcKZEGfyLEueRIc3ck2G42eKtlieZu7/AwTBjCGMzrSiAAAAAElFTkSuQmCC",
		loading: {
			m: "data:image/webp;base64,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",
			t: "data:image/webp;base64,UklGRtIjAABXRUJQVlA4WAoAAAAwAAAAQwQAQwQASUNDUMgBAAAAAAHIAAAAAAQwAABtbnRyUkdCIFhZWiAH4AABAAEAAAAAAABhY3NwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAA9tYAAQAAAADTLQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAlkZXNjAAAA8AAAACRyWFlaAAABFAAAABRnWFlaAAABKAAAABRiWFlaAAABPAAAABR3dHB0AAABUAAAABRyVFJDAAABZAAAAChnVFJDAAABZAAAAChiVFJDAAABZAAAAChjcHJ0AAABjAAAADxtbHVjAAAAAAAAAAEAAAAMZW5VUwAAAAgAAAAcAHMAUgBHAEJYWVogAAAAAAAAb6IAADj1AAADkFhZWiAAAAAAAABimQAAt4UAABjaWFlaIAAAAAAAACSgAAAPhAAAts9YWVogAAAAAAAA9tYAAQAAAADTLXBhcmEAAAAAAAQAAAACZmYAAPKnAAANWQAAE9AAAApbAAAAAAAAAABtbHVjAAAAAAAAAAEAAAAMZW5VUwAAACAAAAAcAEcAbwBvAGcAbABlACAASQBuAGMALgAgADIAMAAxADZBTFBIZBMAAAEktW3bMPL/j5eUOSImgPPlJMRHFTWSIuFfKjhAAr89KyLSH/v/s9NG+/f+SJZ8/kCWihXcRSRSiE6DiBDJqIt6QcVUzOIoTqlykTYScrm4FHXoAlUmoReZfaHKLN009uwzqcLsUZx0g4pyMQtMrqCoyeVayVVkZiGAUY7D4B5jMMc6n/cfTX3en8+xTTk9uhIRExD85z//+c9//vOf//znP//5z3/+85///Oc///nPf/7zn//85z//+c9//vOf//znP//5z3/+85///Oc///nPf/7zn//85z//+c9//vOf//znP//5z3/+85///Oc///nPf/7zn//85z//+c9//vOf//znP//5z3/+85///Oc///nPf/7zn//85z//+c9//vOf//znP//5z3/+85///Oc///nPf/7zn//8v+X/W/6/5f+1P60RX90uRtnZ9eyzT9/ndw0YQ2JNFVAzOGvizfU3W5grgy+Sx6L5+y0uDM1zaDl/grkthHQk5CcVd4XP6UjKI8z5tfNZ6kPej5/8l5FYDzm/epA64f/4qZ9T4YTinuC7hORr7e4JzRk6jLon9KDASa9rQlREwu8GoaluEIt1rgmDIhJ+14RwQcA4c03YeV3AILgmsHN06d3uCRDMkZ1hLgrsFNVCI7goQCBOk/sPcFWAu96jyPeCywJUj3JL2j5wXQDWmSrOiNWACwOA58CfV25mznyjFhziH7992K+qqrqVgXP84znn+S3/3fLf/1fMo3adGI5raQM/bKS16eETXaqnNNzReuy3Y/PaCn7YSGsXYgOt/pLgPxQZm08biIgr2nTsyN2s8lDu/cpb/9DyiIgrWvy3z9zNbFbVeuLtf2h5RMQVLf7bw1sdRf5wLGUirTk7tFexk3LvV95OGUi7MnkkYCvl4Tf/hdbzf+5SKonqI/9noOX8nw947OJp/s11jpb1M/czZ1DdK/McxZr/e6TaFlXhWMpEsXz+q9V22fWHVaRe/VmNPfwJJE74SYI5JI4W98B/m0i8/EK1HWojy0g995Tno4I5JO5xuig9SY4yGmMtTC7WFJnnKKXxmmqHlsscRWa/5akEHpjiKDD7nEe2hlETRaY6maOn+oUsSsuTjzJ5dp1aRonNszWyNZznKPr9prLn+52Jgt9vkqomZqBg/nqNc8f3vSzKnWyRw3PgfY6SZ7/AZPJ8P48SZjrLXPMcis90ysM6NZRwrtmhwzpTKL15tkYc65xDG/LTPnl2TKGcuSfKGXsyhzLme2Xx/c5EKTPtjpyaMY52TD0mTNXQnvEdsuzTUFY9VL7Ydw2UM98rx444yqqHHDj7UmhTI6KUJpypl+OJHMq70Fiu2HcNlFUPydC8iPJm9jpt2JfzaN/x6tKE8YAMfQbKPOUrU30GyhsPiPushjLPbnfWKCc52vm9u0oTDivi+gyUmj9fnkI6yvwjJqp5EeUebnfSKG9wtPeVHaWJR5iokI6SZ26Uo8YFlDrzoKDGBZTceGfdOaMMo+3jgZKEekhQWwZLZUlTJlDyEa+QQBxLpgNFOcnth/FAScIpn5BAHCuh41y2XFCEMozOJRbhWAqHlZJU6BXhfQMrofEllP4cE9BnOJgOrmFJNPpKEk4HBPQZFZEdr++ka1pE51LjApbIzIMy8eXp4cizN331wgdCCt109XO4QeH9ZMooOpeUUSyZUz5JViaPN3ig+LpBjQ7/5KViZ3CjgqOM6nHDwXS0IOpf4984pKqqGjp2etYUxI/LkIo0MaD0/FeOLNNMFcwJ4tdjx1pVVQ19Y3KlYtDfOXafqtZ3RWZMQdd3EvkTKDgfP3FIVdXGnqF57rjZPotClyO1ULTSdZmLwNQuUat/2AX098xS4SCR908odPVndVCk59PnzQqAT7Uw+OjaX+SFrHcQ9XMh/PIBDxRZG8k6bKIoMvucB6y3vCcCT4pJHVNAaOMC1aSXpn1NhHm2Bqy2JMteqpNB8Q1xEfgyTWAaRSZbwGrNWdNJszstgI/VAKnn63kB6d0CUo97QPT+HNH1nSTsHArMdAKhEjHK21/vAsu+ERHjjKS3IIC/6gPCxzQHTRTpzYgHqB/R6fC7ZNnnPCCenSEqhEladQEL9wApO5IvZ+PVQBiIC7i6hcJ3CemNrzIgvWfBMVM3R8cjDOhDOt10gMY8WwNStuo0+DJJFOkX7gHqPqN8xQNA2rRIl66nCObozFcYEDcuOGX6Od2vPCCyzyArdJP8TwtI6p0kGqMITNPl9gM5i/BytdgExM9zslyQ4iTSn2FAHtKdMVUXkTweAKHKMBmOMgLmAWkHiRJ+go51Mh5hdKCMlqnCUaCuTZJhD0Fgmu5KAAQ+zx0xzRmy3H4QfM8S2fWdBDJ3rNNoKsEQkl8JgMh7lsrTlI8MonSDBO1rZGsHQaRvyhEziORnmCg4SVbottWeJZpsm7XANFmhG8RGy1KhG+hbdbIoQRTJzzEhcHDNAeOdJFu6B4S36lQYs5Wq0eSC1tqyZJd8gnalytF0QIA/QRazVnWRTG8FscqEA2bndbJzTJz3T2QJv522XKXBHmsDSM37QXSsHEVB5BDZmLX6NNmfvIKgu+B86VinWu8ACQfIlvbYxrM99FVNlhGyuTphHevlZ71DSK884QJVoRtE1805XwaReuZOGfYsURXC8lXVd0XG5ldQYK+lLVfJYiB827Xys1gnZN+qNC8j9bVtwtio82WELAYy+hNUOCgP29p67LcX0gaKj1qqT1MVwuK8k+XnYpWQPUvSjJGNMmEw6HjxJ8h6pYAYWUwCtvXQibf/8QHKa61jnSpdLw6Gys8ICFU1qotVVvwJsgEQHy44XVSNKtsmxyDZpFeMsnfonwbKbq0XqS9WSTBYfqJi/AmqhN+KqlFl2yRoyzpd2rJU17bJcZhTJfwCAsdnTLSjtSjZEEjYU6EFc1TXtkmgak6XjnWq+G1yBHNUi3VUngPvmmhTa2NkAxuXcIHqYpUDqAepx0DO+jSVptJ4vphC+1ryTlIVwhuXHqQeAQfQANlPJFE1qkwzBeucQztb8ieocsGNS5Qs6gSKkkUlqVukygUJas6aWErunKFK12+8Bpxf/oQ8zXNoc0uqRqWpG5cxsh4nU0+pCevo/tCbx3KR8G+4Vvc55kI6fnyVCzqZXpakbpEq01xc4wLKml/8y2+/Ov8JsqgkqkalqUX5plC4uRSPDRyqUwAA/Al7Xdu24VrvcH7Vp6U4zkXk45Guej8UbTdN3XBhjxOol2xEkmCOKuEvZvsskq/+oYmB9XIQ3Xg1Z5wuPWSTXjnCBaqLVcV8F6mzX/cBqd1yQRmGNhhRGYI5p0swR3V1ixwDSD0CRQamqeI7gFgWf4KqEJbAO1mhDZHFZOhBp8ueJap0vRxDZNFiugtE49VQmnBQgjtnKrQo2aRXgqjjZds1qvUOKaouUvHDxcSQ9koAyLddkwPGyGISNGcqtAGya9vEeScdL1UXqXBQip3XqbJtRdw5Q7N2EOhVTZIYWcIvbgArtMOcKhcUt+2a4wViZJNeGTrWqa5tK6ItS3PJJ6AtK8nLZEt7hLHRSi2Yo8JBceGC82WALL1bhiGkHmdF9CLtIAg8zCU5zKlwQNjudKWmamQXq4TF0PnSlqXi/RIEpskGocif0KzuEzGEkrRlySa9or6LlZo/Qaa3iqqbc8DcOUOFl3ziugtUuWAxYzTpegH+hCzbrpHprYIC0xUbjJDhSVHPcwcMxMjWDgpTJpA64S/itjiNpgpoX5PFO0mGZ5iY47xyG6RL7RKzfRadMN0FKpzyiXrcIItCkf6EbOwcygJRusyDQurnsHLrWCfDU0wE+xE6YurmyPhxQYErSK23iss00wVz8oQLZDihCFCGsYLbdo0ut1/E/pyN7lDvkIZtVf3SsK2qfzMKYmSoh4SwHyH5JZ+4QphMmUB5dl6n468IOFqo5NgoHSZr6RoX0B7VRy6t4Ic/+HOXIqr2G9N5RER+4839HlG135jOIyLyG2/u92w2ta+R4UKjiD6DjPeDOByiYhEuERulQz1M9kQOKzno53Q44qMKxNEWtTEDi139gU/E7gkTi11+ziNi94SJxS4/59lc8k3R4ew9ZOyogeTTARlSu4jCOkoE/ZwO9UeIwjpWdrvTAnDERxOYRDuwo1m0mnqMTPlBHq0m7ydTfpBHq8n7Nym6cuyfny4Gugt0mHmc0fh+YSI5Pw5F3xYnwjOM5BEdpdp5XQDmv8wI2JfzWOF5/yQC4zsommbQDr7THK0bX2U0d/0VCfUw0V1/RUI9vDkxmQsW5ZsSgPz8bgL2UBIFJmuLgzEq4yizxp7MoVzsnAjk5xssNZznWOlBd0EEZv7TY8V3Io92UIaR1PgqowjEkVQPkwTiSKqHN5Pg4JoARPPdLqW4qqeSHAUaT4LFn1Ch8YLHSs1ZEyWD9jURiMZYCytm12sGCq+EAtNCEP/eoxRT/Y1lFE/CIpwGc/sJlGEkXmwiUIaReLFpM8n7hhBENGdfGwipqqq2Hjs9a6LYUcVKLxli8iFWTPULWRRMokyIQUR9/BshVVXvO/bWDZSxEoLjXAyi8d6JrnpVbewZmjVRRpJgDqmTtdZ6C1Q4oVjrLVDhhLKJBE2LgmRebAKrbVk65PM/bt3KAO64bzBhonASeNwQJXtFVJsUJT2F909IzvstBaaRfK3dUmAaydfaN5OgzygRRh9YvnNGgOQ0ysSGC47zUrdniQ4vVlnpWKfDmKWOdTqMbSopwyXiDa81iJUyCOY2XL6pUteLApf2WPkJCpy508pPUODMnZtJEIiXhHgACDvWSxk7teGCkF7ifiJivcMCGxextMcCGxextGdTCRoXSsBCI1AGpiXjr9+QCWqTdsjcqOhYhNtg7aer8oyJwB4L/oSIXNCCPyEiF9xcgs9qtltoBNp+LteVf9OkgpAun9E3VtGB/7INTu3NOWfgs5rNFu4BYn9CKj2kSgZ9hnTDSoUHjQvSxQNBiUYkui0u0W3xzTRoXrTVbCOQH1yTiL8C0rEIlywegEoPQrpkS/eATFERq/sswJiIdL0FGBORrt90gvoZG12+C+jZjyQaVuQDZViuhUao/OCJnFT6IyBVuCAgXW9lUMTVLVYGRVzdsvkE1aPcJuYvfCAyEJdmvBpsAL4RmTJ7YSMAT+QkMvpArro5AZNeK626gCGw2qoLGIJNKGBHs7bIPM5A7F3vSfJuAGwByu+5NNpnYWMAnRlp8r0gGTtFx/vBqjJBt9ZuSZmgW2vflAJoOM+lM8/WgPAdV6QYrwabgOcFQ5KZJtgoQPOcJJlOEMIPE0DTIlnCbwn258hGvJZgf45sxLtJBaxzTrJkC8gYmBRn/kwB2wDsS8nAR6th4wDVr3EZ3m8CMbkgBfQZRHoIrLMIJ1poBOsswokWGmGzCsDz1Jw8PPkoAzk9388LSj0GN7cJ+H5jCMt+gcFGAlhnSlg+4oObH+ZE2TYSFuEkRh9QKsM0eggolWEaPQSbWACeA++aUhhjLQzkbTjPBeQjPrAZQMOEKST/uxr46A0CgO/rWSHmRAN8dA8SayoJeF4wCPJHGAn4TnOCTDvQ+k5zgkw7bG4BQOD4jCnIuPxUFcjNHrrMiVZ/UwtF2gdg1x9WyZYjNVDshgFAOZYiM97eDcVGqWbupAF4LGUp2QLU7GjWCj/fANTsaNYKP98Am+JV4VjKJDL+ObRXATvWvTLPLRmXexQomcq/v6MT6G/u98DGdVdknlszLh+phuJHqC5WUYHve9miUl/0gMCa3+WL4clHGQis+V2+GJ58lMHmuUftOjE8rS2ZNzHSWnz4xKGtDGxcFYr8ZXGZI6K59I+3vvIpD5TaOw69+pfFZY6IfFm78GrXVtjwVrV+461/aPkPrWjTsSMNHrB6W5xqBAQqD8fmVxDNpfgrTQwEV3W/s5hHNNIXvlEHoqu631nMIxrpC9+og09a16epXhbhQhguEBXCrgoxJF7a46ZQN0d1dYubQj+nioGLou8SEvMn3RR6C1RLe1wUapNIPel1T2CnkJr3g3tin0GW3u2eENKR/Bz7JN/RTiZTSEfytXb4JH+UX26R54kc0k8on+xD5JcfYlL4fmEi/dpB+KQfIv69RxHXkkSRE4obAOLqmfuZkAfOmyhS/xy4AyDi8m/2KkRVTyU5iv0Rcw9ARHN26NB2T3FVrZEZE0Una8FV4OYfaBeGbzqdNlBGPQRuBLLzCHOBGFbA/SEeAPeHeADcH67sAPeHyQC4PvDTPnB9yH+ZgetD8n5wDbRPPuIDtwdzogHcBO1hnn8A3AUPzMlnvLYLXAdZy5ghk/n+kWpwJ1QeflOXI3/pSABcDbf2vJUyRPAb48fvZuCKeEfrs68OxzVt5aP4sjY/Fhs4tN0Dt/x/y//85/8t//Of//znP//5z3/+85///Oc///nPf/7zn//85z//+c9//vOf//znP//5z3/+85///Oc///nPf/7zn//85z//+c9//vOf//znP//5z3/+85///Oc///nPf/7zn//85z//+c9//vOf//znP//5z3/+85///Oc///nPf/7zn//85z//+c9//vOf//znP//5z3/+85///Oc///nPf/7zn//85z//+c9//u84VlA4IHgOAABQRwGdASpEBEQEPm02mUkkI6KhIZ4oCIANiWlu/HyZ4qQYBn+exACN3rN/jn/D/hh+j32G8fP0H4jcQBp7fxjaMFf/ig7ZbEP4t4inyH9//Bi1LPS/4B+//sJ/kWsAfwj+8+pZ/DeIv8P/vP75fAB/Gf79+fPba9AD9e////Cv/YBqFAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgJiLAoIz+q2TkyZMmTJkOx1XigoK1e1Y6rxAiIpNZ8VamWFChQoUKFChQoUKFChQoUKFCaYpwl3hw4cOHDhXXXpdhxw/6wZSHP3cOHDhw4cOHDhw4cOHDhw4cOFdeWgIIKLHrHC0bq6D1AbrCWUrt4GCa6l70oSRcTkOUVtllHa/hXyQ5G2roUcBEyYOgyBlon9Id0jiSWlEkP+xsA08pmrh5AoK+vJKflAkx9PHDhw4cOHDhw4cOHDhrzHX7Dc3+as4AsLrVNALrP8yHfLObGoMYoABJdOD+F3bxW/a0DHAAihYEdTEKaYi/B0TR83dgALfY/kljmDQEINijzjFJgQIECBAgQIECBAgQEsU4S3QMm28nhpjr+zaFd4BWl1i0zFM/j5hfNzDryUe0d+usjJuvg/QAZUE/6GvDlt4kctDCCQh4ojiJd4cOHDhw4cOHDhw4cN1BqxhTWbLcO5FJRKtKEJYBxKCiXOxdeTgAOQpYprkRZsiLNkRZsiLNkRdevHOnTp06dOnTp06dOnQq87QKOQK7si1aplzm0YywNmrq+K8WwinerXV9L3X+G+Fi7vzjUluIRsBOYuvg/QAZaADLPla3k+wcABstmudlL3kOgCbxjgvmjPeN/WcVFXTUSHrXgoQ8bp6kFpF3hw4cOHDhw4cK68c2D1xc/qVQPGFJO7UIMw0iFSmIMB1sCeksyHuX3mlJbsC0HXt269u3Xt0Ggv9wf7YboIHpBSQ4YyH9gBwxMv2DXrboNUTYANwlHrS1ihU/OTAHfMbqj86dOnTp06dOhfX6bo9HpDZij2lcPHu+eO+ee8UZmwZjN4O22eev03SMiNKBbmByl2lngu8RyG7aYwEdOALAAricz1+nMhptOdR1jqokSJEiRIkSJEiRIkSJEiRIkSJEiRIkSF0Eo97sACDcmMWH79+/fv379+/fv379+/fv379+/fv379+/fv32bbXe73f72FChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFCaAAD+/vAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADt/LT/0ADixpylznqsylQ43vf6lDsmE4tvLdf2cnoxO6OUcACVCEJiv1c2HseD82QKbpA/sZH5YAErJm7YTmHGeOFnbgld4G9/m3oFJz/11h/FpUAJz8POUZw5kKY1HD38aF+VJttCoHW00IhQF5Y/iKgVLp5jA0/ho3Yr9rwRjs3/jEpZlNz26+Z5B7QAdokRrs06zSAAIzJ41NfPCfkhVMqY70ALlIBEQLB3WpoBntxmQWnlFZpo/gOU060oEg+FX49jA3OsWH26esNHOThEqQhIwZoN3igEVSq0t2PqckV+57DbSp44euIJd4EQuAdnwW1PJlSCV0nhG5jDCqflp4SGGY6kHUem78O4zyFNWHW7/PamC9dpfSBQbUzQu7H1OVbJk57IWQotiXwJ9HWrNlwA6+sMBMD/fVtZpsQ+Rr0Gy4/qjStDXSIbyXjMexgbnIOhpoJ7kqkyEk10+FDMHP1jOOCOsJKw3BQMAT/Khd/4eBbWXVCif/+QXWAryCmSILTyrPJktulU56REww3AgWC7JOoITCL0+baFy909GR3tfyXX6fP/8SC//4f7kC3exhaJ49QxLXgENef8DkAnK+ObrmCu2QOPLDyfjkUxpyEZi1GW/Gccyo+UXX1hey8FhV6ED3CivqiwdzQBznt0hgIKyyoR3bCBY8KNy8lPH8CFLqsF/yTuuejmOiiOUCIieejBawK08FyvFfoQAAXlrrf7pKElgOiNnhJKItbhOhvg0D3sTO67wMe0lorwtf5zXTl3/7y7kQu8IFlWvitbQPoiTIyZUganJn8d671buo45Xbfrva3nRAbUHR/EcPgWgl3SSpQiT4PAe32O7wQoRY4BZJcBmOpB4g6+D1+LwqdYC7yTfaPM5BauJtbFg/z8d6yLts8h59wCLpoxRQO0QY7LP/AzQswzhiciiW/qT6uVIkDHwQ3AkH3tliMkiIk6npaRc5giVdkUnzFE6kDdxqP7d7r6DNOz8w6StDhY1SwndvShMlPKflnJuSQMfeFT/DRpUGvP90AGKyw2n/cb7FsBlzWscJVfvgPhdeLE7kA5mwMJw+Z1yQ1v2bXlxypKbFyAd38CnMnOx3yorOQA8EW2XunoxGeXLSbUUPXwUZrMrGPk+LN6CekwqPXLLVAqXHMM9B8vcbqzXMKKEsS7+KLrgADz0O/sy5fRZ2UoJKL17qE3wLodVitAOiwUrkW1Xdnd0Wtw9khAPULVh+pNwf2QvPAKVBOtDkQBoorvA3v4dYBV6vNF8oTrBzzxLBj6Ylr3gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA==",
			g: "data:image/gif;base64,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",
			a: "data:image/webp;base64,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"
		},
	};

	const svg = {
		control: '<svg class="icon" fill="currentColor" viewBox="0 0 1024 1024"><path d="M398.933333 202.666667v170.666666h-170.666666v-170.666666h170.666666m21.333334-85.333334h-213.333334c-36.266667 0-64 27.733333-64 64v213.333334c0 36.266667 27.733333 64 64 64h213.333334c36.266667 0 64-27.733333 64-64v-213.333334c0-34.133333-29.866667-64-64-64zM398.933333 629.333333v170.666667h-170.666666v-170.666667h170.666666m21.333334-85.333333h-213.333334c-36.266667 0-64 27.733333-64 64v213.333333c0 36.266667 27.733333 64 64 64h213.333334c36.266667 0 64-27.733333 64-64v-213.333333c0-34.133333-29.866667-64-64-64zM825.6 202.666667v170.666666h-170.666667v-170.666666h170.666667m21.333333-85.333334h-213.333333c-36.266667 0-64 27.733333-64 64v213.333334c0 36.266667 27.733333 64 64 64h213.333333c36.266667 0 64-27.733333 64-64v-213.333334c0-34.133333-29.866667-64-64-64zM740.266667 885.333333c-23.466667 0-42.666667-19.2-42.666667-42.666666v-256c0-23.466667 19.2-42.666667 42.666667-42.666667s42.666667 19.2 42.666666 42.666667v256c0 23.466667-19.2 42.666667-42.666666 42.666666z"></path><path d="M868.266667 757.333333h-256c-23.466667 0-42.666667-19.2-42.666667-42.666666s19.2-42.666667 42.666667-42.666667h256c23.466667 0 42.666667 19.2 42.666666 42.666667s-19.2 42.666667-42.666666 42.666666z"></path></svg>',
		home: '<svg class="icon" fill="currentColor" viewBox="0 0 1024 1024"><path d="M946.56 504.96L560.064 118.848l-25.92-25.856a31.488 31.488 0 0 0-44.416 0L77.504 504.96a63.936 63.936 0 0 0-18.816 45.952c0.384 35.2 29.696 63.36 64.896 63.36h42.496v325.632h691.84V614.272h43.392a63.68 63.68 0 0 0 45.312-18.752c12.096-12.16 18.688-28.16 18.688-45.312a63.616 63.616 0 0 0-18.816-45.184z m-378.56 363.072h-112v-204.032h112v204.032z m217.92-325.76v325.76H632V640a40 40 0 0 0-40-40h-160a40 40 0 0 0-40 40v228.032H238.08v-325.76h-96l370.048-369.664 23.04 23.04 346.88 346.624H785.92z"></path></svg>',
		heart: '<svg class="icon" fill="currentColor" viewBox="0 0 1024 1024"><path d="M529.066667 910.933333c-10.666667 0-21.333333-4.266667-29.866667-12.8L172.8 571.733333c-93.866667-93.866667-93.866667-247.466667 0-343.466666 93.866667-93.866667 247.466667-93.866667 343.466667 0l12.8 12.8 12.8-12.8c93.866667-93.866667 247.466667-93.866667 343.466666 0 44.8 44.8 70.4 106.666667 70.4 170.666666s-25.6 125.866667-70.4 170.666667L558.933333 898.133333c-8.533333 8.533333-19.2 12.8-29.866666 12.8z m-183.466667-667.733333c-42.666667 0-81.066667 17.066667-110.933333 46.933333-61.866667 61.866667-61.866667 160 0 221.866667l294.4 294.4L825.6 512c29.866667-29.866667 46.933333-68.266667 46.933333-110.933333s-17.066667-81.066667-46.933333-110.933334c-29.866667-29.866667-68.266667-46.933333-110.933333-46.933333s-81.066667 17.066667-110.933334 46.933333l-42.666666 42.666667c-17.066667 17.066667-42.666667 17.066667-59.733334 0l-42.666666-42.666667c-32-29.866667-72.533333-46.933333-113.066667-46.933333z"></path></svg>',
		download: '<svg class="icon" fill="currentColor" viewBox="0 0 1024 1024"><path d="M168 660.032a16 16 0 0 1 16 14.72v133.248h659.008v-132.032a16 16 0 0 1 16-16h64a16 16 0 0 1 16 16v164.032a64 64 0 0 1-62.72 64H152a64 64 0 0 1-64-62.72v-165.312a16 16 0 0 1 16-16h64z m379.648-564.8a16 16 0 0 1 14.72 15.168v364.352l128.64-127.68a16 16 0 0 1 19.2-2.56l3.328 2.56 45.248 45.312 1.408 1.536a16 16 0 0 1-1.408 21.12L538.24 634.048l-0.192-0.192-9.344 9.472a16 16 0 0 1-18.944 2.752l-3.392-2.56-126.72-120.768a16 16 0 0 1-0.192-0.192L268.224 416.512a16 16 0 0 1-0.64-22.528l43.648-46.848a16 16 0 0 1 22.656-0.832l132.48 124.8V111.168l0.128-1.216a16 16 0 0 1 15.104-14.72z"></path></svg>',
		list: '<svg class="icon" fill="currentColor" viewBox="0 0 1024 1024"><path d="M853.333333 218.666667a37.333333 37.333333 0 0 1 3.072 74.538666L853.333333 293.333333H362.666667a37.333333 37.333333 0 0 1-3.072-74.538666L362.666667 218.666667h490.666666zM853.333333 474.666667a37.333333 37.333333 0 0 1 3.072 74.538666L853.333333 549.333333H362.666667a37.333333 37.333333 0 0 1-3.072-74.538666L362.666667 474.666667h490.666666zM853.333333 730.666667a37.333333 37.333333 0 0 1 3.072 74.538666L853.333333 805.333333H362.666667a37.333333 37.333333 0 0 1-3.072-74.538666L362.666667 730.666667h490.666666z"></path><path d="M202.666667 256m-53.333334 0a53.333333 53.333333 0 1 0 106.666667 0 53.333333 53.333333 0 1 0-106.666667 0Z"></path><path d="M202.666667 512m-53.333334 0a53.333333 53.333333 0 1 0 106.666667 0 53.333333 53.333333 0 1 0-106.666667 0Z"></path><path d="M202.666667 768m-53.333334 0a53.333333 53.333333 0 1 0 106.666667 0 53.333333 53.333333 0 1 0-106.666667 0Z"></path></svg>',
		gear: '<svg class="icon" fill="currentColor" viewBox="0 0 1024 1024"><path d="M992.6 404.1 897.9 404.1C889.2 372.8 876.9 343.1 861.3 315.4L928.2 248.5C940.4 236.3 940.4 216.3 928.2 204L820 95.9C813.9 89.8 805.8 86.7 797.8 86.7 789.8 86.7 781.7 89.8 775.6 95.9L708.7 162.8C681 147.2 651.3 134.9 620 126.2L620 31.4C620 14.1 605.8 0 588.6 0L435.6 0C418.3 0 404.2 14.2 404.2 31.4L404.2 126.1C372.9 134.8 343.2 147.1 315.5 162.7L248.6 95.8C242.5 89.7 234.4 86.6 226.4 86.6 218.4 86.6 210.3 89.7 204.2 95.8L95.9 204C83.7 216.2 83.7 236.2 95.9 248.5L162.8 315.4C147.2 343.1 134.9 372.8 126.2 404.1L31.4 404.1C14.2 404.1 0 418.3 0 435.6L0 588.5C0 605.8 14.2 619.9 31.4 619.9L126.1 619.9C134.8 651.2 147.1 680.9 162.7 708.6L95.8 775.5C83.6 787.7 83.6 807.7 95.8 820L204 928.1C210.1 934.2 218.2 937.3 226.2 937.3 234.2 937.3 242.3 934.2 248.4 928.1L315.3 861.2C343 876.8 372.7 889.1 404 897.8L404 992.5C404 1009.8 418.2 1023.9 435.4 1023.9L588.3 1023.9C605.6 1023.9 619.7 1009.7 619.7 992.5L619.7 897.8C651 889.1 680.7 876.8 708.4 861.2L775.3 928.1C781.4 934.2 789.5 937.3 797.5 937.3 805.5 937.3 813.6 934.2 819.7 928.1L928.1 820C940.3 807.8 940.3 787.8 928.1 775.5L861.2 708.6C876.8 680.9 889.1 651.2 897.8 619.9L992.5 619.9C1009.8 619.9 1023.9 605.7 1023.9 588.5L1023.9 435.6C1024 418.3 1009.9 404.1 992.6 404.1L992.6 404.1ZM960 555.9 897.8 555.9 849.2 555.9 836.1 602.7C828.8 629 818.4 654.1 805.4 677.2L781.5 719.5 815.9 753.9 859.8 797.8 797.7 859.9 753.8 816 719.4 781.6 677.1 805.5C654 818.5 628.9 828.9 602.6 836.2L555.8 849.3 555.8 897.9 555.8 960 468 960 468 897.8 468 849.2 421.2 836.1C394.9 828.8 369.8 818.4 346.7 805.4L304.4 781.5 270 815.9 226.1 859.8 164 797.7 207.9 753.8 242.3 719.4 218.4 677.1C205.4 654 195 628.9 187.7 602.6L174.6 555.8 126 555.8 64 555.8 64 468 126.2 468 174.8 468 187.9 421.2C195.2 394.9 205.6 369.8 218.6 346.7L242.5 304.4 208.1 270 164.2 226.1 226.3 164 270.2 207.9 304.6 242.3 346.9 218.4C370 205.4 395.1 195 421.4 187.7L468.2 174.6 468.2 126 468.2 64 556 64 556 126.2 556 174.8 602.8 187.9C629.1 195.2 654.2 205.6 677.3 218.6L719.6 242.5 754 208.1 797.9 164.2 860 226.3 816.1 270.2 781.7 304.6 805.6 346.9C818.6 370 829 395.1 836.3 421.4L849.4 468.2 898 468.2 960 468.2 960 555.9 960 555.9Z"></path><path d="M512 320C406 320 320 406 320 512 320 618 406 704 512 704 618 704 704 618 704 512 704 406 618 320 512 320L512 320ZM512 640C477.8 640 445.7 626.7 421.5 602.5 397.3 578.3 384 546.2 384 512 384 477.8 397.3 445.7 421.5 421.5 445.7 397.3 477.8 384 512 384 546.2 384 578.3 397.3 602.5 421.5 626.7 445.7 640 477.8 640 512 640 546.2 626.7 578.3 602.5 602.5 578.3 626.7 546.2 640 512 640Z"></path></svg>',
		arrow: '<svg class="icon" fill="currentColor" viewBox="0 0 512 512"><path d="M233.4 105.4c12.5-12.5 32.8-12.5 45.3 0l192 192c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L256 173.3 86.6 342.6c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3l192-192z"></path></svg>',
		plus: '<svg class="icon" fill="currentColor" viewBox="0 0 1024 1024"><path d="M1024 432v160c0 8.8-7.2 16-16 16H624c-8.8 0-16 7.2-16 16v384c0 8.8-7.2 16-16 16H432c-8.8 0-16-7.2-16-16V624c0-8.8-7.2-16-16-16H16c-8.8 0-16-7.2-16-16V432c0-8.8 7.2-16 16-16h384c8.8 0 16-7.2 16-16V16c0-8.8 7.2-16 16-16h160c8.8 0 16 7.2 16 16v384c0 8.8 7.2 16 16 16h384c8.8 0 16 7.2 16 16z"></path></svg>',
		minus: '<svg class="icon" fill="currentColor" viewBox="0 0 1024 1024"><path d="M1024 432v160c0 8.8-7.2 16-16 16H16c-8.8 0-16-7.2-16-16V432c0-8.8 7.2-16 16-16h992c8.8 0 16 7.2 16 16z"></path></svg>',
		reset: '<svg class="icon" fill="currentColor" viewBox="0 0 1024 1024"><path d="M860.138659 410.730667l157.610667 0L1017.749326 130.389333l-86.378667 82.133333C838.655992 83.797333 687.594659 0 516.991992 0 234.901326 0 6.250659 228.949333 6.250659 511.381333c0 282.453333 228.650667 511.402667 510.741333 511.402667 246.613333 0 452.416-175.04 500.224-407.808L859.370659 614.976c-44.373333 147.306667-180.821333 254.634667-342.378667 254.634667-197.568 0-357.76-160.384-357.76-358.229333 0-197.824 160.170667-358.208 357.76-358.208 127.061333 0 238.250667 66.56 301.674667 166.528l-95.701333 91.008L860.138659 410.709333z"></path></svg>',
		x: '<svg class="icon" fill="currentColor" viewBox="0 0 1024 1024"><path d="M842.947 778.117l-266.1-266.104 266.1-266.13c8.675-8.674 13.447-20.208 13.439-32.478-0.009-12.232-4.773-23.715-13.415-32.332-8.655-8.678-20.15-13.45-32.385-13.457-12.286 0-23.808 4.771-32.474 13.434L512.019 447.144 245.882 181.05c-8.663-8.663-20.175-13.434-32.416-13.434-12.24 0-23.752 4.77-32.414 13.432-8.66 8.637-13.43 20.125-13.438 32.357-0.008 12.27 4.764 23.804 13.438 32.477l266.135 266.13L181.05 778.118c-8.664 8.663-13.436 20.173-13.436 32.415 0 12.24 4.773 23.753 13.438 32.418 8.662 8.663 20.173 13.432 32.413 13.432 12.24 0 23.754-4.77 32.416-13.432L512.015 576.85l266.102 266.1c8.663 8.664 20.186 13.433 32.443 13.433 12.265-0.008 23.749-4.771 32.369-13.412 17.887-17.89 17.893-46.98 0.018-64.854z"></path></svg>',
		imageError: 'data:image/svg+xml;base64,PHN2ZyBjbGFzcz0iaWNvbiIgdmlld0JveD0iMCAwIDEwMjQgMTAyNCIgdmVyc2lvbj0iMS4xIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPjxwYXRoIGQ9Ik0xMjggODMyVjUxMmg2NHYxNDYuNzUybDE5Mi0xOTJMNzQ5LjI0OCA4MzJIODMyVjE5Mkg1MTJWMTI4aDMyMGE2NCA2NCAwIDAgMSA2NCA2NHY2NDBhNjQgNjQgMCAwIDEtNjQgNjRIMTkyYTY0IDY0IDAgMCAxLTY0LTY0eiBtMjU2LTI3NC43NTJsLTE5MiAxOTJWODMyaDQ2Ni43NTJMMzg0IDU1Ny4yNDh6IiBmaWxsPSIjMDAwMDAwIiBmaWxsLW9wYWNpdHk9Ii44NSI+PC9wYXRoPjxwYXRoIGQ9Ik03NjggMzg0YTEyOCAxMjggMCAxIDEtMjU2IDAgMTI4IDEyOCAwIDAgMSAyNTYgMHogbS02NCAwYTY0IDY0IDAgMSAwLTEyOCAwIDY0IDY0IDAgMCAwIDEyOCAwek00MDIuMDQ4IDM1NS44NGwtNDUuMjQ4IDQ1LjE4NC05MC40OTYtOTAuNDk2LTkwLjQ5NiA5MC40OTYtNDUuMzEyLTQ1LjI0OCA5MC41Ni05MC40OTYtOTAuNTYtOTAuNDk2IDQ1LjMxMi00NS4yNDhMMjY2LjI0IDIyMC4wMzJsOTAuNDk2LTkwLjQ5NiA0NS4yNDggNDUuMjQ4LTkwLjQ5NiA5MC40OTYgOTAuNDk2IDkwLjQ5NnoiIGZpbGw9IiMwMDAwMDAiIGZpbGwtb3BhY2l0eT0iLjg1Ij48L3BhdGg+PC9zdmc+'
	};

	// 圖片根據寬度等比例縮放函式
	const resizeImageToWidth = (targetWidth, imgElement) => new Promise((resolve, reject) => {
		if (imgElement.width === targetWidth) {
			return resolve(imgElement);
		}

		const targetHeight = Math.round(imgElement.height * (targetWidth / imgElement.width));

		const canvas = new OffscreenCanvas(targetWidth, targetHeight);
		const ctx = canvas.getContext("2d");
		ctx.drawImage(imgElement, 0, 0, targetWidth, targetHeight);

		canvas.convertToBlob({
			type: "image/jpeg",
			quality: 1
		}).then(blob => {
			const src = URL.createObjectURL(blob);
			const newImg = new Image();
			newImg.onload = () => {
				URL.revokeObjectURL(src);
				resolve(newImg);
			};
			newImg.onerror = reject;
			newImg.src = src;
		}).catch(reject);
	});

	// 圖片根據高度等比例縮放函式
	const resizeImageToHeight = (targetHeight, imgElement) => new Promise((resolve, reject) => {
		if (imgElement.height === targetHeight) {
			return resolve(imgElement);
		}

		const targetWidth = Math.round(imgElement.width * (targetHeight / imgElement.height));

		const canvas = new OffscreenCanvas(targetWidth, targetHeight);
		const ctx = canvas.getContext("2d");
		ctx.drawImage(imgElement, 0, 0, targetWidth, targetHeight);

		canvas.convertToBlob({
			type: "image/jpeg",
			quality: 1
		}).then(blob => {
			const src = URL.createObjectURL(blob);
			const newImg = new Image();
			newImg.onload = () => {
				URL.revokeObjectURL(src);
				resolve(newImg);
			};
			newImg.onerror = reject;
			newImg.src = src;
		}).catch(reject);
	});

	return {
		createDevToolUI,
		ElementNode,
		Utils,
		Code,
		NextJS,
		island,
		getDisplayLanguage,
		icon,
		svg,
		resizeImageToWidth,
		resizeImageToHeight
	};

})();