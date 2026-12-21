// ==UserScript==
// @name         Full_Picture_Load_RuleDataA
// @namespace    https://greasyfork.org/users/20361
// @version      2026.12.14
// @description  Full_Picture_Load 規則A 無依賴
// @author       德克斯DEX
// ==/UserScript==

const ruleDataA = [{
	name: "交通部觀光署 桌布下載",
	url: {
		h: "www.taiwan.net.tw",
		p: "m1.aspx",
		s: "sNo=0012076"
	},
	imgs: ".media-download>a:last-child",
	category: "photo"
}, {
	name: "绅士会所",
	host: ["www.hentaiclub.net", "www.mengyuzhi.com", "www.manciyuan.cc"],
	url: {
		t: ["绅士会所", "萌域志", "漫次元"],
		p: "/r"
	},
	box: ["#masonry", 1, 1280],
	imgs: "[data-fancybox]",
	button: [4],
	insertImg: ["box", 2],
	insertImgAF: {
		remove: "#masonry"
	},
	customTitle: ".post-info-text",
	hide: ".banner-top,.visual-slots",
	category: "nsfw2"
}, {
	name: "lowRu - Collect Beautiful",
	url: {
		h: "www.lowru.com",
		p: "/archives/"
	},
	box: ["#masonry", 1, 1280],
	imgs: ".pswp-item",
	button: [4],
	insertImg: ["box", 2],
	insertImgAF: {
		remove: "#masonry"
	},
	customTitle: ".post-info-text",
	category: "nsfw2"
}, {
	name: "Rentry.co",
	url: {
		h: ["rentry.co"]
	},
	imgs: "img",
	customTitle: "h1",
	category: "nsfw2"
}, {
	name: "ROSI写真",
	host: ["www.52rosi.com", "v2.52rosi.com"],
	url: {
		h: "52rosi.com",
		p: "/rosi-"
	},
	imgs: ".phzoom",
	thums: ".phzoom img",
	customTitle: "#post-title",
	category: "nsfw1"
}, {
	name: "悄悄的看2019",
	url: {
		h: ["qqdk2019.net"]
	},
	box: [".blog-details-text>p:has(>img)", 1],
	imgs: ".blog-details-text>p>img",
	button: [4],
	insertImg: [
		["box", 0, ".blog-details-text>p:has(>img)"], 2
	],
	customTitle: ".blog-details-headline",
	category: "nsfw1"
}, {
	name: "Hotgirl.biz",
	url: {
		h: ["hotgirl.biz"]
	},
	imgs: ".entry-content img",
	button: [4],
	insertImg: [".entry-content", 2],
	customTitle: ".entry-title",
	category: "nsfw1"
}, {
	name: "秀人岛",
	host: ["www.xiurendao.net", "www.xiurendao.com"],
	url: {
		t: "秀人岛",
		p: "/meitu/"
	},
	box: [".content p:has(img)", 1],
	imgs: ".content img",
	button: [4],
	insertImg: ["box", 2],
	insertImgAF: {
		remove: ".content p:has(img),.content .slot-box"
	},
	autoDownload: [0],
	next: ".art-prev>a[href]",
	prev: ".art-next>a[href]",
	customTitle: ".art-header h1",
	category: "nsfw1"
}, {
	name: "约啪啪",
	host: ["yue-papa.com"],
	url: {
		t: "约啪啪",
		p: /^\/\d+\//
	},
	clearLoop: true,
	imgs: ".entry-content img",
	button: [4],
	insertImg: [".entry-content", 2],
	customTitle: ".entry-title",
	category: "nsfw1"
}, {
	name: "XLUST.ORG",
	url: {
		h: ["xlust.org"]
	},
	imgs: ".rl-gallery-item a",
	button: [4],
	insertImg: [
		[".entry-content", 0, ".rl-gallery-container"], 2
	],
	customTitle: ".entry-title",
	fancybox: {
		blacklist: 1
	},
	category: "nsfw1"
}, {
	name: "JINRICP资源部落",
	url: {
		h: "jinricp.ndjp.net",
		p: "/post/"
	},
	imgs: ".article-content img[class^='wp-image']",
	button: [4],
	insertImg: [".article-content", 2],
	autoDownload: [0],
	next: ".nav-prev>a",
	prev: ".nav-next>a",
	customTitle: "#artTitle",
	category: "nsfw2"
}, {
	name: "美足控",
	url: {
		h: "www.meizukong.com",
		p: /^\/\d+\.html$/
	},
	box: [".entry-content p:has(img)", 1],
	imgs: ".entry-content img",
	button: [4],
	insertImg: ["box", 2],
	insertImgAF: {
		remove: ".entry-content p:has(img)"
	},
	customTitle: ".entry-title",
	category: "nsfw2"
}, {
	name: "idolfap",
	url: {
		h: ["idolfap.com"],
		p: "/post/"
	},
	box: [".post-body", 2],
	imgs: ".post-media-item img",
	button: [4],
	insertImg: ["box", 2],
	category: "nsfw2"
}, {
	name: "正妹大尺度寫真團",
	url: {
		t: "正妹大尺度寫真團",
		e: ".main.post"
	},
	box: [".content__entry>p:has(>a>img):not(:first-child)", 2],
	imgs: ".content__entry img",
	button: [4],
	insertImg: ["box", 2],
	insertImgAF: {
		remove: ".content__entry>p:has(>a>img):not(:first-child)"
	},
	customTitle: ".post h1",
	category: "nsfw2"
}, {
	name: "asiagravure",
	url: {
		h: ["asiagravure.com", "www.asiagravure.com", "seoulgravure.com", "www.seoulgravure.com", "xiupictorial.com", "www.xiupictorial.com", "gravurehive.com", "www.gravurehive.com"]
	},
	box: ["#reader,.gallery", 2],
	imgs: "#rd-rail img,.gallery img",
	button: [4],
	insertImg: ["box", 2],
	insertImgAF: {
		remove: "#reader,.gallery"
	},
	customTitle: "#main h1,.post-head h1",
	hide: ".r34-banner,.r34-overlay,.ad",
	fancybox: {
		blacklist: 1
	},
	category: "nsfw2"
}, {
	name: "福利资源网",
	host: ["niuc.eu.org"],
	url: {
		t: "福利资源网",
		p: "/pictures/"
	},
	imgs: ".article-content img",
	button: [4],
	insertImg: [".article-content", 2],
	customTitle: ".article-title",
	category: "nsfw2"
}, {
	name: "魅枝",
	host: ["meizhi.art"],
	url: {
		t: "魅枝",
		e: "article.single-article"
	},
	box: [".entry-content", 2],
	imgs: "#image-content>img",
	button: [4],
	insertImg: [
		["box", 0, ".entry-content"], 2
	],
	autoDownload: [0],
	next: ".post-pre-next-info>.next-jt>a:has(.b2-arrow-left-s-line)",
	prev: ".post-pre-next-info>.next-jt>a:has(.b2-arrow-right-s-line)",
	customTitle: ".entry-header>h1",
	fancybox: {
		blacklist: 1
	},
	category: "nsfw2"
}, {
	name: "6图",
	url: {
		h: ["www.6tu.com"],
		p: "/t/"
	},
	box: [".container .box", 2],
	imgs: ".swiper-box img",
	button: [4],
	insertImg: ["box", 2],
	autoDownload: [0],
	next: "//a[text()='下一篇']",
	prev: "//a[text()='下一篇']",
	customTitle: ".box h1",
	category: "nsfw1"
}, {
	name: "16K",
	host: ["16k.club"],
	url: {
		t: ["16K", "梗图库"],
		p: "/post"
	},
	imgs: "img[alt][data-src],video[poster]",
	videos: "video[poster]>source",
	capture: true,
	customTitle: "h1",
	downloadVideo: true,
	category: "nsfw2"
}, {
	name: "图库库",
	host: ["tukuku.cc", "ccc.9b888.sbs", "taotu.sbs", "taotucn.com", "taotu8.asia", "cos77.cc"],
	url: {
		t: ["图库库", "9b图库", "新套图网", "套图吧", "cos77"],
		p: [".html", /^\/\d+$/]
	},
	box: [".entry-content p:has(img)", 1],
	imgs: ".entry-content img[decoding]",
	button: [4],
	insertImg: [
		["box", 0, ".entry-content p:has(img)"], 2
	],
	autoDownload: [0],
	next: ".nav-previous>a",
	prev: ".nav-next>a",
	customTitle: ".entry-header .entry-title",
	hide: "[id].widget_text,.gridmode-post-thumbnail-single,.gridbit-thumbnail-alignwide",
	category: "nsfw1"
}, {
	name: "COSERMM",
	url: {
		h: ["cosermm.blog.2nt.com"],
		p: "/blog-entry-"
	},
	imgs: "#inner-contents img",
	button: [4],
	insertImg: ["#inner-contents", 2],
	autoDownload: [0],
	next: "a.next-a",
	prev: "a.prev-a",
	customTitle: "#entry-title",
	category: "nsfw1"
}, {
	name: "COSERMM 自動翻頁",
	reg: /^https?:\/\/cosermm\.blog\.2nt\.com\/(page-\d+\.html)?$/i,
	autoPager: {
		mode: 1,
		waitEle: "#pagination>li",
		ele: "#grid-container",
		observer: "#grid-container>.grid-items",
		next: "li:has(>span#current)+li>a",
		re: "#pagination",
		pageNum: "li:has(>span#current)"
	},
	openInNewTab: ".grid-items a:not([target=_blank])",
	category: "autoPager"
}, {
	name: "找套图/Xiuno BBS",
	host: ["www.zhaotaotu.cc", "kantaotu.cc", "taotu.uk"],
	url: {
		t: "Xiuno BBS",
		u: ["/thread", "/?thread"],
		e: ".card-user-info"
	},
	imgs: ".message>img:not(:first-of-type)",
	button: [4],
	insertImg: [".message", 2],
	customTitle: ".media-body>h4",
	category: "nsfw1"
}, {
	name: "Xiuren 秀人网",
	url: {
		h: ["www.xiuren.org", "www6.imgxr.com"]
	},
	imgs: "a[rel='gallery']:not([href*='html']",
	button: [4],
	insertImg: [
		[".post p>a:not([title])", 2, ".post p>a[title],.post p>span"], 2
	],
	customTitle: "#title>h1",
	css: "#post .post img{max-width:100% !important}",
	category: "nsfw2"
}, {
	name: "Xiuren 秀人网",
	url: {
		h: "xiuren.download",
		s: "token"
	},
	box: [".photo-show"],
	imgs: ".photo-show a:has(img)",
	button: [4],
	insertImg: [
		["box", 0, ".photo-show>a"], 2
	],
	customTitle: ".photo-show blockquote",
	category: "nsfw2"
}, {
	name: "微密猫",
	host: ["www.me-quan.com", "www.weme-quan.com", "www.tie-fen.com", "www.wemmao.com", "ahhhhfs.cc"],
	url: {
		t: "微密猫",
		e: ".wp-singular",
		p: "/archives/"
	},
	box: [".article-copyright", 1],
	imgs: ".article-content img",
	button: [4],
	insertImg: [
		["box", 0, ".wp-block-image"], 2
	],
	autoDownload: [0],
	next: ".article-nav-prev a",
	prev: ".article-nav-next a",
	customTitle: ".article-title",
	hide: ".modown-ad,.modown-ad-mobile-hide,.sitetips",
	category: "nsfw2"
}, {
	name: "cos娱乐网",
	url: {
		h: ["cosyule.cc"],
		p: /^\/\d+\.html$/
	},
	imgs: ".entry-content img",
	button: [4],
	insertImg: [".entry-content", 2],
	customTitle: ".post-title",
	category: "nsfw2"
}, {
	name: "TWOIMG",
	link: "https://www.twoimgs.com/people",
	url: {
		h: [/twoimg/, /lovemmtu/],
		p: /^\/\d+\.html$/
	},
	imgs: ".gallery a",
	thums: ".gallery img",
	button: [4],
	insertImg: [
		[".article-content", 0, ".gallery"], 2
	],
	autoDownload: [0],
	next: ".article-nav-prev a",
	prev: ".article-nav-next a",
	customTitle: ".article-title,.focusbox-title",
	category: "nsfw1"
}, {
	name: "秀人爱",
	host: ["xrmm.one"],
	url: {
		h: "xiurenai.com",
		p: /\/\d+\.html$/
	},
	imgs: ".article-content a:has(img)",
	button: [4],
	insertImg: [".article-content", 2],
	autoDownload: [0],
	next: ".article-nav-prev a",
	prev: ".article-nav-next a",
	customTitle: ".article-title",
	hide: "#xrn-notice,#xrn-float-ad",
	category: "nsfw1"
}, {
	name: "bobogirls",
	url: {
		h: "bobogirls.com",
		p: /\/\d+\.html$/
	},
	imgs: "#galleryContent img",
	button: [4],
	insertImg: ["#galleryContent", 2],
	autoDownload: [0],
	next: "//nav[@class='article-nav']/span[text()='Previous: ']/a[contains(@href,'html')]",
	prev: "//nav[@class='article-nav']/span[text()='Next: ']/a[contains(@href,'html')]",
	customTitle: ".article-head>h1",
	fancybox: {
		blacklist: 1
	},
	category: "nsfw1"
}, {
	name: "Cosplay写真",
	url: {
		h: "www.cosplayxz.com",
		p: /^\/\d+\.html$/
	},
	imgs: ".entry-content img",
	button: [4],
	insertImg: [".entry-content", 2],
	next: ".nav-item-prev",
	prev: ".nav-item-next",
	customTitle: ".page-title",
	category: "nsfw2"
}, {
	name: "天极图片M",
	link: "https://wap.yesky.com/pic/",
	url: {
		h: "wap.yesky.com",
		p: ".shtml"
	},
	box: [".swiper-container", 1],
	imgs: "[data-imgid] img",
	button: [4],
	insertImg: [
		["box", 0, ".swiper-container"], 2
	],
	customTitle: ".atlas_introduce h1",
	hide: ".swiper-sum,[class^=ad]",
	category: "nsfw1"
}, {
	name: "萌次元",
	host: ["www.mtutuu.com"],
	reg: /^https?:\/\/www\.mtutuu\.com\/\d+\.html$/,
	exclude: ".content-cap",
	imgs: ".entry-content img",
	button: [4],
	insertImg: [
		["//div[@class='entry-content']/p[img]", 2, "//div[@class='entry-content']/p[img]"], 2
	],
	customTitle: ".post-style-3-title",
	category: "nsfw1"
}, {
	name: "次元小镇",
	host: ["dimtown.com"],
	reg: /^https?:\/\/dimtown\.com\/\d+\.html$/,
	exclude: ".down-login",
	imgs: "#content img",
	button: [4],
	insertImg: [
		["p:has(>img),p:has(a>img)", 2, "p:has(>img),p:has(a>img)"], 2
	],
	autoDownload: [0],
	next: ".post-pre a",
	prev: ".post-next a",
	customTitle: "h1",
	category: "nsfw1"
}, {
	name: "米卡插画",
	host: ["mikagogo.com"],
	reg: /^https?:\/\/mikagogo\.com\/\d+/,
	imgs: "#content img",
	autoDownload: [0],
	next: ".post-pre a",
	prev: ".post-next a",
	customTitle: "h1:not([class])",
	setFancybox: true,
	category: "nsfw1"
}, {
	name: "C站CosZ",
	url: {
		h: ["cosz.com"],
		p: /\/\d+\.html$/
	},
	imgs: ".entry-content img",
	autoDownload: [0],
	next: ".post-pre .next-jt a",
	prev: ".post-next .next-jt a",
	customTitle: "#content h1",
	category: "nsfw1"
}, {
	name: "蠢沫沫",
	link: "https://yanxiangrong.github.io/chunmomo/",
	reg: /^https?:\/\/yanxiangrong\.github\.io\/chunmomo\/[^\/]+\//,
	imgs: "p img[alt]",
	customTitle: "h1[id]",
	setFancybox: true,
	category: "nsfw1"
}, {
	name: "新美图录",
	url: {
		h: "www.xinmeitulu.com",
		p: "/photo/"
	},
	imgs: "img[data-original]",
	button: [4],
	insertImg: [".text-center", 2],
	customTitle: "h1.h3",
	category: "nsfw1"
}, {
	name: "福利社",
	url: {
		e: "body.page-reader.page-comic",
		p: "/chapter/",
		ee: ".chapter-paywall"
	},
	imgs: ".image-stack img",
	button: [4],
	insertImg: [".image-stack", 2],
	autoDownload: [0],
	next: ".nav-links .current+a",
	prev: "//div[@class='nav-links']/span[@class='page-numbers current']/preceding-sibling::a[1]",
	chapters: {
		url: ".breadcrumb a",
		urlIndex: 2,
		target: ".chapter-list>a"
	},
	customTitle: [".reader-head>div", ".reader-head>div+h1"],
	category: "hcomic"
}, {
	name: "CosplayZenith",
	host: ["0000913.xyz"],
	url: {
		t: "CosplayZenith",
		p: "/post/"
	},
	box: ["#gallery", 2],
	imgs: "#gallery img",
	button: [4],
	insertImg: [
		["box", 0, "#gallery,.preview-section-heading"], 2
	],
	customTitle: ".detail-wrapper>h1",
	category: "nsfw2"
}, {
	name: "91图图",
	url: {
		h: "91tutu.cc",
		p: "/posts/"
	},
	box: ["article>div:has(>p>img)>p", 1],
	imgs: "article>div:has(>p>img) img",
	button: [4],
	insertImg: [
		["box", 0, "article>div:has(>p>img)>p"], 2
	],
	customTitle: "article h1",
	category: "nsfw1"
}, {
	name: "ErooHub",
	url: {
		h: "eroohub.com",
		p: "/p/",
		ee: "#post video"
	},
	imgs: "#post img",
	button: [4],
	insertImg: ["#post", 2],
	customTitle: ".container h1",
	category: "nsfw2"
}, {
	name: "Mega Gallery",
	url: {
		h: "ecy8.com"
	},
	imgs: ".wp-block-gallery img",
	button: [4],
	insertImg: [".wp-block-gallery", 2],
	autoDownload: [0],
	next: "a[rel=prev]",
	prev: "a[rel=next]",
	customTitle: ".wp-block-post-title",
	category: "nsfw1"
}, {
	name: "www.uaa.com",
	url: {
		h: "www.uaa.com",
		p: "/meitu/detail/"
	},
	box: ["#imageContainer", 1],
	imgs: "#imageContainer img",
	button: [4],
	insertImg: [
		["box", 0, "#imageContainer"], 2
	],
	customTitle: ".breadcrumb-current:not(:has(a))",
	category: "nsfw1"
}, {
	name: "六色美图",
	url: {
		h: "www.06se.com",
		p: /^\/\d+\.html/
	},
	imgs: ".article-content img",
	button: [4],
	insertImg: [
		[".wp-posts-content", 2, ".wp-posts-content"], 2
	],
	autoDownload: [0],
	next: "//a[p[text()='上一篇']]",
	prev: "//a[p[text()='下一篇']]",
	customTitle: ".article-title",
	css: ".modal-open{overflow:unset!important;}",
	hide: "#modal-system-notice,.container.fluid-widget,#zibpay_modal,#mini-imgbox,.modal-backdrop",
	category: "nsfw1"
}, {
	name: "PicJJ",
	url: {
		h: ["picjj.com"],
		p: /^\/\d+$/
	},
	imgs: ".article-content img",
	button: [4],
	insertImg: [
		[".wp-posts-content", 2, ".wp-posts-content"], 2
	],
	customTitle: ".article-title",
	hide: "#modal-system-notice,.container.fluid-widget,#zibpay_modal,#mini-imgbox,.modal-backdrop",
	category: "nsfw1"
}, {
	name: "缪斯 MUSE",
	url: {
		h: ["mm.187187.xyz"],
		p: "/article/"
	},
	imgs: ".slide-photo>img",
	customTitle: ".sc-title",
	hide: "#adult-modal",
	category: "nsfw1"
}, {
	name: "妹妹美",
	host: ["mmm.red"],
	reg: /^https?:\/\/(www\.)?mmm\.red\/art\/\d+$/,
	exclude: ".login-tip",
	imgs: "div[data-fancybox][data-src]",
	autoDownload: [0],
	next: "//div[text()='上一篇']/following-sibling::a",
	prev: "//div[text()='下一篇']/following-sibling::a",
	customTitle: ".post-info-text",
	category: "nsfw1"
}, {
	name: "胴体的诱惑/美图吧",
	host: ["dongti.blog.2nt.com", "meituba.blog.2nt.com"],
	reg: [/^https?:\/\/dongti\.blog\.2nt\.com\/blog-entry-\d+.html$/, /^https?:\/\/meituba\.blog\.2nt\.com\/blog-entry-\d+.html$/],
	imgs: ".inner-contents img",
	button: [4],
	insertImg: [".inner-contents", 2],
	autoDownload: [0],
	next: "//a[div[@class='pager_entry-box next-justify']]",
	prev: "//a[div[@class='pager_entry-image-prev']]",
	customTitle: "#entry-title",
	category: "nsfw1"
}, {
	name: "优图坊",
	url: {
		h: "www.anfn.cc",
		p: /^\/\d+\.html$/
	},
	imgs: "img[bigimg]",
	button: [4],
	insertImg: [".picshow", 2],
	customTitle: ".piccontext h2",
	category: "nsfw1"
}, {
	name: "Pibys",
	url: {
		h: "pibys.com",
		p: "/threads/"
	},
	box: [".btnSummary", 1],
	imgs: ".divSummary img",
	button: [4],
	insertImg: [
		["box", 0, ".btnSummary,.divSummary,.w3-row-padding:has(>div>.w3-margin-bottom),.w3-container:has(>.pagination)"], 2
	],
	customTitle: "#posttitle",
	category: "nsfw1"
}, {
	name: "LUVBP",
	host: ["luvbp.com", "luvwo.com"],
	url: {
		n: "LUVBP",
		ee: ".c-post-upgrade-cta"
	},
	imgs: ".kg-image-card img",
	customTitle: ".c-post-hero__title",
	category: "nsfw2"
}, {
	name: "Asianude4u",
	url: {
		h: "www.asianude4u.net"
	},
	box: [".wp-block-gallery,.gallery", 1],
	imgs: ".wp-block-gallery a,.gallery a",
	button: [4],
	insertImg: [
		["box", 0, ".wp-block-gallery,.gallery"], 2
	],
	customTitle: "h1.entry-title",
	css: "button.rmp_menu_trigger{z-index:100 !important}",
	mcss: ".entry{width:100% !important}",
	hide: ".single-box,.entry-img-300",
	category: "nsfw2"
}, {
	name: "NudeCosplayGirls",
	link: "https://nudecosplaygirls.com/category/nude-cosplay-albums/",
	url: {
		h: ["nudecosplaygirls.com"],
		e: ".entry-category>span:text:Nude Cosplay Albums"
	},
	box: [".wp-block-image,.wp-block-gallery,.gallery-item", 1],
	srcset: ".wp-block-image img,.wp-block-gallery img,.gallery-item img",
	esrc: ["18xmob", "/18plus"],
	button: [4],
	insertImg: ["box", 2],
	insertImgAF: {
		remove: ".wp-block-image,.wp-block-gallery,.gallery-item"
	},
	customTitle: ".entry-title",
	category: "nsfw2"
}, {
	name: "Jizz to Nude Girls",
	url: {
		h: "jizzy.org",
		e: ".entry-category>span:text:Nude Gallery|Nude Photo Albums|Nude Editorial|Nude Cosplay"
	},
	imgs: ".entry-content img",
	esrc: ["18xmob", "/18plus"],
	button: [4],
	insertImg: [".entry-content", 2],
	customTitle: ".entry-title",
	category: "nsfw2"
}, {
	name: "看美女",
	url: {
		h: "eyecoser.com"
	},
	imgs: ".entry-content img:not([data-src$='1616334013075.jpg'],[data-src$='AD1.jpg'])",
	button: [4],
	insertImg: [".entry-content", 2],
	autoDownload: [0],
	next: "a[rel=prev]",
	prev: "a[rel=next]",
	customTitle: "h1.entry-title",
	category: "nsfw1"
}, {
	name: "爱看 INS",
	url: {
		h: "www.ikanins.com",
		e: ".post-wrapper"
	},
	srcset: "img[srcset]",
	button: [4],
	insertImg: [
		[".entry-content", 0, "//p[img]"], 2
	],
	autoDownload: [0],
	next: "a[rel=prev]",
	prev: "a[rel=next]",
	customTitle: ".entry-title",
	category: "nsfw1"
}, {
	name: "Jablehk",
	host: ["jablehk.com"],
	url: {
		h: "jablehk.com"
	},
	imgs: ".gallery-strips-lightbox-link>img[data-src]",
	thums: "figure.gallery-strips-item",
	button: [4],
	insertImg: [
		[".gallery-strips-wrapper", 2, ".gallery-strips-wrapper"], 2, 2e3
	],
	autoDownload: [0],
	next: ".item-pagination-link--next",
	prev: ".item-pagination-link--prev",
	customTitle: "h1>strong",
	category: "nsfw1"
}, {
	name: "EroMe",
	url: {
		h: "www.erome.com",
		p: "/a/"
	},
	imgs: "div.img[data-src],.page-content .img-box img,.video-lg video[poster],.page-content .video video[poster]",
	videos: ".video-lg video[poster]>source,.page-content .video video[poster]>source",
	customTitle: ".album-title-page",
	category: "nsfw2"
}, {
	name: "TheFappening",
	host: ["thefappeningblog.com"],
	reg: /^https?:\/\/thefappeningblog\.com\/[^\/]+\/(#more-\d+)?$/,
	include: "//a[noscript][not(@class)]",
	imgs: "//a[noscript]",
	button: [4],
	insertImg: [
		["//a[noscript]", 2, "//a[noscript]"], 2
	],
	customTitle: ".entry-title",
	category: "nsfw2"
}, {
	name: "The Fappening",
	url: {
		h: "fap.thefappeningnew.com"
	},
	imgs: ".entry-content img",
	customTitle: "h1.entry-title",
	category: "nsfw2"
}, {
	name: "The Fappening",
	url: {
		h: "thefappening2015.com"
	},
	srcset: ".lazy-gallery img,.entry-content .wp-image",
	button: [4],
	insertImg: [".entry-content", 2],
	autoDownload: [0],
	next: ".nav-previous a[rel=prev]",
	prev: ".nav-previous a[rel=next]",
	customTitle: "h1.entry-title",
	hide: ".header-banner",
	category: "nsfw2"
}, {
	name: "AllPornImages",
	url: {
		h: ["allpornimages.com"]
	},
	imgs: ".entry-content img",
	customTitle: ".entry-title",
	category: "nsfw2"
}, {
	name: "Desi Porn Photo",
	url: {
		h: "desipornphoto.com"
	},
	imgs: ".gallery-item a",
	thums: ".gallery-item img",
	customTitle: "h1.entry-title",
	category: "nsfw2"
}, {
	name: "NudoStar",
	url: {
		h: "nudostar.com",
		p: /^\/[^\/]+\//
	},
	box: [".pagination-single", 1],
	imgs: "//p/a[img]",
	vioeos: "video.wp-video-shortcode>source",
	button: [4],
	insertImg: [
		["box", 0, "//p[a[img]] | //div[@class='wp-video']"], 2
	],
	autoDownload: [0],
	next: "a.previous-post",
	prev: "a.next-post",
	customTitle: "h1.entry-title",
	category: "nsfw2"
}, {
	name: "套圖TAOTU.ORG",
	url: {
		h: "taotu.org"
	},
	box: [".piclist", 2],
	imgs: "a[data-fancybox=gallery]",
	thums: "a[data-fancybox=gallery] img",
	button: [4],
	insertImg: [
		["box", 0, ".piclist"], 2
	],
	autoDownload: [0],
	next: ".next a",
	prev: ".prev a",
	customTitle: ".suit_title>h1",
	hide: "#right-bottom,#ad,.ad",
	fancybox: {
		blacklist: 1
	},
	category: "nsfw2"
}, {
	name: "爱死美女网",
	url: {
		h: ["www.2mn.cc", "2mn.cc"],
		p: "/mm/"
	},
	imgs: "#post_content img",
	button: [4],
	insertImg: ["#post_content", 1],
	autoDownload: [0],
	next: ".post-previous a",
	prev: ".nav-links .next",
	customTitle: "#content h1",
	category: "nsfw1"
}, {
	name: "要常来美女图片网",
	host: ["yaochanglai.com"],
	url: {
		p: "/pic/"
	},
	imgs: "#post_content img",
	button: [4],
	insertImg: ["#post_content", 1],
	customTitle: "#content h1",
	category: "nsfw1"
}, {
	name: "胴体的秘密/AsianSexyBody/福利图库/COSER美女图",
	host: ["dongti.netlify.app", "asiansexybody.netlify.app", "fulituku.neocities.org", "coser1.neocities.org"],
	url: {
		h: /netlify\.app|neocities\.org/,
		p: "/posts/"
	},
	imgs: "#gallery img",
	button: [4],
	insertImg: ["#gallery", 2],
	autoDownload: [0],
	next: "//span[text()='Prev:']/following-sibling::a[1]",
	prev: "//span[text()='Next:']/following-sibling::a[1]",
	customTitle: "h1",
	category: "nsfw2"
}, {
	name: "浪女吧",
	url: {
		h: ["langnv.link"],
		p: "/posts/"
	},
	imgs: "#images img",
	button: [4],
	insertImg: ["#images", 2],
	autoDownload: [0],
	next: "#prevpost>a",
	prev: "#nextpost>a",
	customTitle: ".title",
	category: "nsfw2"
}, {
	name: "四虎色图",
	host: "soq6ojmy98.sihusetu2.cfd",
	url: {
		e: {
			s: ".container h1",
			t: "四虎色图"
		},
		p: "/article/"
	},
	imgs: ".photo-container img",
	button: [4],
	insertImg: [".photo-container", 2],
	customTitle: ".album-title",
	hide: ".banner",
	category: "nsfw2"
}, {
	name: "湿女吧",
	host: ["shinv.link"],
	url: {
		t: "湿女吧",
		p: "/posts/"
	},
	imgs: "header~div img[title]",
	button: [4],
	insertImg: ["header~div:has(>img[title])", 2],
	autoDownload: [0],
	next: "//span[text()='上一篇:']/following-sibling::a",
	prev: "//span[text()='下一篇:']/following-sibling::a",
	customTitle: "header h1",
	category: "nsfw2"
}, {
	name: "VVCON美瞳网",
	url: {
		h: "www.vvcon.cn",
		p: /^\/\d+\.html$/,
		e: "//a[@class='post-list-cat-item b2-radius'][contains(text(),'Cosplay图集')]"
	},
	imgs: ".talk_pic img,.entry-content img",
	customTitle: ".entry-header>h1",
	category: "nsfw1"
}, {
	name: "VVCON美瞳网",
	url: {
		h: "www.vvcon.cn",
		p: /^\/\d+\.html$/,
		e: "//a[@class='post-list-cat-item b2-radius'][contains(text(),'Cosplay图集')]"
	},
	imgs: ".entry-content p:has(>img)>img",
	button: [4],
	insertImg: [
		[".entry-content p:has(>img)", 1, ".entry-content p:has(>img)"], 2
	],
	customTitle: ".entry-header>h1",
	category: "nsfw1"
}, {
	name: "TNApics",
	host: ["www.tnapics.com"],
	reg: /^https:\/\/www\.tnapics\.com\/[\w-]+\/$/,
	imgs: ".post-thumb-img-content img,a[data-fslightbox]",
	repeat: 1,
	customTitle: ".entry-title",
	category: "nsfw2"
}, {
	name: "GotAnyNudes",
	url: {
		h: ["gotanynudes.com"]
	},
	srcset: ".entry-content img",
	videos: "video>source",
	customTitle: "h1.entry-title",
	downloadVideo: true,
	setFancybox: ".entry-content img",
	referer: "https://gotanynudes.com/",
	category: "nsfw2"
}, {
	name: "Thothub.wtf",
	host: ["redthot.com"],
	url: {
		t: "Thothub.wtf",
		p: "/gallery/"
	},
	srcset: ".gallery_grid img",
	button: [4],
	insertImg: [".gallery_grid", 2],
	customTitle: "h1.singletitle",
	category: "nsfw2"
}, {
	name: "Cosphoria",
	url: {
		h: ["cosphoria.co"],
		p: "/albums/",
		e: "div[x-data*='carouse']"
	},
	box: [".w-full.h-full:has(div[x-data])", 2],
	imgs: "template~[\\:src='img.url']",
	button: [4],
	insertImg: ["box", 2],
	customTitle: ".w-full.h-full:has(div[x-data]) h1",
	category: "nsfw2"
}, {
	name: "每天来点色色",
	url: {
		h: ["mtldss.top"],
		p: /\/\d+\/\d+\/\d+\//,
		ee: ".hidden-box"
	},
	imgs: ".wp-posts-content img",
	button: [4],
	insertImg: [".wp-posts-content", 2],
	autoDownload: [0],
	next: {
		s: "a[href^=http]:has(>p)",
		t: "上一篇"
	},
	prev: {
		s: "a[href^=http]:has(>p)",
		t: "下一篇"
	},
	customTitle: ".article-title",
	category: "nsfw1"
}, {
	name: "91绅士",
	host: ["91shenshi.com"],
	url: {
		t: "91绅士",
		p: "/posts/"
	},
	box: [".prose>div:not([class])", 1],
	imgs: ".prose>div:not([class]) img",
	button: [4],
	insertImg: [
		["box", 0, ".prose>div:not([id],[class])"], 2
	],
	customTitle: ".prose-h1",
	hide: "h5,iframe[id^=iframeid],nav a[rel='noopener noreferrer nofollow']",
	category: "nsfw2"
}, {
	name: "賽佛洛克哈特",
	url: {
		h: ["maki.tw"],
		p: /^\/[\w-]+\/$/
	},
	imgs: ".gh-content .kg-image",
	button: [4],
	insertImg: [".gh-content", 2],
	customTitle: ".post-content-title",
	category: "nsfw2"
}, {
	name: "Cosplaytele",
	url: {
		h: ["cosplaytele.com"],
		p: /^\/[^/]+\/$/
	},
	imgs: "figure.gallery-item a",
	button: [4],
	insertImg: [".gallery", 2],
	endColor: "white",
	customTitle: "h1.entry-title",
	category: "nsfw2"
}, {
	name: "RussiaSexyGirls/EuroSexyGirls/UsaSexyGirls/AsianSexyGirls/LatinSexyGirls/EbonySexyGirls",
	url: {
		h: ["russiasexygirls.com", "eurosexygirls.com", "usasexygirls.com", "asiansexiestgirls.com", "latinsexygirls.com", "ebonysexygirls.com"],
		p: /^\/\d+\/[\w-]+\/$/
	},
	imgs: ".entry-summary img:not([width='18'])",
	autoDownload: [0],
	next: ".prevPost>a",
	prev: ".nextPost>a",
	customTitle: "span.entry-title",
	category: "nsfw2"
}, {
	name: "BlinkGirl",
	url: {
		h: ["blinkgirl.com"]
	},
	box: [".wp-block-gallery", 1],
	imgs: ".wp-block-gallery .wp-block-image img",
	button: [4],
	insertImg: [
		["box", 0, ".wp-block-gallery"], 2
	],
	autoDownload: [0],
	next: ".nav-previous .prev>a",
	prev: ".nav-previous .next>a",
	customTitle: "h1.tdb-title-text",
	hide: "div[style*=top]:not([class$=player],[class$=switch]),div[style*=block][style*=height]",
	category: "nsfw2"
}, {
	name: "Yastagram",
	url: {
		h: ["yastagram.net"]
	},
	box: [".gallery-block", 1],
	imgs: ".gallery-block img",
	button: [4],
	insertImg: [
		["box", 0, ".gallery-block"], 2
	],
	customTitle: ".title>h1",
	category: "nsfw1"
}, {
	name: "NLCosplay",
	url: {
		h: "nlcosplay.com",
		e: "#slidesContainer,.msacwl-slider-wrap"
	},
	box: [".entry-content", 2],
	imgs: ".slides img,.msacwl-img-link",
	button: [4],
	insertImg: ["box", 2],
	customTitle: ".entry-title",
	hide: "body>div:has(.adblock_title)",
	category: "nsfw2"
}, {
	name: "NLCosplay AAD",
	url: {
		h: ["nlcosplay.com"]
	},
	hide: "body>div:has(.adblock_title)",
	category: "ad"
}, {
	name: "Fapa4",
	url: {
		h: "fapa4.com",
		p: ["/news/", "/cosplay/"]
	},
	srcset: ".entry-content img:not(.emoji)",
	customTitle: ".single-post-title",
	category: "nsfw1"
}, {
	name: "LUV.VN",
	url: {
		h: ["luv.vn"],
		p: /^\/[^\/]+\/$/
	},
	srcset: ".wp-block-image img",
	customTitle: ".jeg_post_title",
	category: "nsfw1"
}, {
	name: "imgcup.com",
	url: {
		h: "imgcup.com",
		p: ".html"
	},
	box: [".penci-post-gallery-container", 2],
	imgs: ".item-gallery-masonry>a",
	thums: ".item-gallery-masonry>a img",
	button: [4],
	insertImg: [
		["box", 0, ".penci-post-gallery-container"], 2
	],
	autoDownload: [0],
	next: ".prev-post-inner>a",
	prev: ".next-post-inner>a",
	customTitle: ".entry-title",
	category: "nsfw1"
}, {
	name: "imgcup.com",
	url: {
		h: ["imgcup.com"],
		p: ".html"
	},
	box: [".wp-block-image", 1],
	srcset: ".wp-block-image img[srcset],.wp-block-image img[data-srcset]",
	button: [4],
	insertImg: [
		["box", 0, ".wp-block-image"], 2
	],
	autoDownload: [0],
	next: ".prev-post-inner>a",
	prev: ".next-post-inner>a",
	customTitle: ".entry-title",
	category: "nsfw1"
}, {
	name: "Xiuren",
	url: {
		h: ["xiuren.biz"],
		p: /^\/[^\/]+\/$/
	},
	imgs: ".content-inner a[data-lbwps-srcsmall],.content-inner a[rel=noopener],.content-inner a[data-fancybox],.content-inner .fancybox-thumb",
	button: [4],
	insertImg: [".content-inner", 2],
	autoDownload: [0],
	next: "a.post.prev-post",
	prev: "a.post.next-post",
	customTitle: "h1.jeg_post_title",
	fancybox: {
		blacklist: 1
	},
	category: "nsfw1"
}, {
	name: "Hot Asias",
	url: {
		h: ["hotasias.com"]
	},
	imgs: ".post-content>.text img",
	button: [4],
	insertImg: [".post-content>.text", 2],
	autoDownload: [0],
	next: ".prev a",
	prev: ".next a",
	customTitle: "h1.title",
	category: "nsfw1"
}, {
	name: "NA山羊的部落格/喵魔的亂想魔境",
	link: ["https://nagoat.pixnet.net/blog", "https://felix0621.pixnet.net/blog"],
	url: {
		h: "pixnet.net",
		p: "/posts/"
	},
	imgs: "#article-content-inner img,.post-header~article img",
	customTitle: ".article-head .title,.post-header h1",
	category: "nsfw1"
}, {
	name: "Nao Kanzaki and a few friends/NYO Cosplay/Navi Cosplay/Picgir",
	url: {
		h: ["aitoda.blogspot.com", "2bcosplay.blogspot.com", "navicosplay.blogspot.com", "picgir.blogspot.com"],
		p: /^\/\d+\/\d+\/[\w-]+\.html/
	},
	imgs: ".entry-content .separator a:not([data-saferedirecturl]),div.separator>img",
	thums: ".entry-content .separator a:not([data-saferedirecturl]) img,div.separator>img",
	videos: "iframe[title='YouTube video player'],iframe[id^='BLOGGER-video']",
	autoDownload: [0],
	next: ".blog-pager-older-link",
	prev: ".blog-pager-newer-link",
	customTitle: ".entry-title",
	category: "nsfw1"
}, {
	name: "jangjoo",
	url: {
		h: ["jangjooart.blogspot.com"],
		p: /^\/\d+\/\d+\/[\w-]+\.html/
	},
	imgs: ".post-body img",
	button: [4],
	insertImg: [".post-body", 2],
	autoDownload: [0],
	next: ".blog-pager-older-link",
	prev: ".blog-pager-newer-link",
	customTitle: ".post_item h1",
	category: "nsfw1"
}, {
	name: "SonYeEun",
	url: {
		h: ["sonyeeunart.blogspot.com"],
		p: /^\/\d+\/\d+\/[\w-]+\.html/
	},
	imgs: ".post-body img",
	button: [4],
	insertImg: [".post-body", 2],
	autoDownload: [0],
	next: ".blog-pager-older-link",
	prev: ".blog-pager-newer-link",
	customTitle: ".post_item h1",
	category: "nsfw1"
}, {
	name: "sekushipic/Idolru Channel/Cosplay Club",
	url: {
		h: ["sekushipic.blogspot.com", "janidol.blogspot.com", "cosplay-club3.blogspot.com"],
		p: /^\/\d+\/\d+\/[^\.]+\.html/
	},
	imgs: ".separator>a",
	thums: ".separator img",
	button: [4],
	insertImg: [
		[".separator", 1, ".separator,.separator~br"], 2
	],
	autoDownload: [0],
	next: "a.blog-pager-older-link",
	prev: "a.blog-pager-newer-link",
	customTitle: ".entry-title",
	hide: ".post-header",
	category: "nsfw1"
}, {
	name: "IDOL AREA/OppaiMag/adnvadnvvda",
	url: {
		h: ["idolarea.blogspot.com", "oppaimag.blogspot.com", "maiasihd.blogspot.com"],
		p: /^\/\d+\/\d+\/[^\.]+\.html/
	},
	imgs: ".separator>a",
	thums: ".separator img",
	button: [4],
	insertImg: [".entry-content,.post-content", 2],
	customTitle: "h1.entry-title,h1.post-title,h3.entry-title,h3.post-title",
	category: "nsfw1"
}, {
	name: "25精力旺盛",
	url: {
		h: ["25jingliwangsheng.blogspot.com"],
		p: /^\/\d+\/\d+\/[^\.]+\.html/
	},
	box: [".entry-content img[alt='']", 1],
	imgs: ".entry-content img[alt='']",
	button: [4],
	insertImg: [
		["box", 0, ".entry-content img[alt='']"], 2
	],
	customTitle: "h1.entry-title,h3.entry-title",
	category: "nsfw1"
}, {
	name: "Curvy Asian",
	url: {
		h: ["curvyasian.blogspot.com"],
		p: /^\/\d+\/\d+\/[^\.]+\.html/
	},
	imgs: "#blogger-gallery a.item-link",
	thums: "#blogger-gallery a.item-link img",
	button: [4],
	insertImg: ["#blogger-gallery", 2],
	autoDownload: [0],
	next: "a.blog-pager-older-link",
	prev: "a.blog-pager-newer-link",
	customTitle: ".entry-title",
	category: "nsfw1"
}, {
	name: "Dicas de Animes",
	url: {
		h: ["dicadeanimesbr.blogspot.com"],
		p: /^\/\d+\/\d+\/[\w-]+\.html/i
	},
	imgs: ".entry-content a:has(>img)",
	thums: ".entry-content a:has(>img) img",
	autoDownload: [0],
	next: "a.prev-post-link",
	prev: "a.next-post-link",
	customTitle: ".entry-title",
	category: "nsfw1"
}, {
	name: "COSPLAYJP",
	url: {
		h: ["cosplayjp.wordpress.com"],
		p: /^\/\d+\/\d+\/\d+\/[\w-]+\//i
	},
	imgs: ".entry-content .wp-block-image a",
	thums: "entry-content .wp-block-image a img",
	autoDownload: [0],
	next: ".nav-previous>a",
	prev: ".nav-next>a",
	customTitle: ".entry-title",
	category: "nsfw1"
}, {
	name: "Sexy Fandom",
	url: {
		h: ["sexyfandom.com"],
		p: "/archives/"
	},
	srcset: ".post_content img",
	autoDownload: [0],
	next: "#prepost",
	prev: "#nextpost",
	customTitle: ".entry-title",
	category: "nsfw1"
}, {
	name: "Asian Gravure Idol Collections",
	url: {
		h: ["insighthd.com", "kombier.com"],
		p: /^\/[^/]+\/$/
	},
	imgs: ".entry-content img",
	button: [4],
	insertImg: [".entry-content", 2],
	autoDownload: [0],
	next: ".nav-previous a",
	prev: ".nav-next a",
	customTitle: ".entry-title",
	category: "nsfw2"
}, {
	name: "SexyGirl",
	url: {
		h: ["www.sexygirl.cc", "sexygirl.cc"],
		p: ["photo/", "picture/", "cartoon/"],
		d: "pc"
	},
	imgs: ".sg-main-col img",
	button: [4],
	insertImg: [".sg-main-col", 2],
	next: ".sg-detail-toolbar>a[rel=prev]",
	prev: ".sg-detail-toolbar>a[rel=next]",
	category: "nsfw2"
}, {
	name: "SexyGirl",
	url: {
		h: ["www.sexygirl.cc", "sexygirl.cc"],
		p: ["photo/", "picture/", "cartoon/"],
		d: "m"
	},
	imgs: "#photoGallery img",
	button: [4],
	insertImg: ["#photoGallery", 2],
	next: ".sg-detail-toolbar>a[rel=prev]",
	prev: ".sg-detail-toolbar>a[rel=next]",
	category: "nsfw2"
}, {
	name: "Erotic Beauties",
	url: {
		h: "www.eroticbeauties.net",
		p: "/pics/"
	},
	box: ["#css_gallery", 1, 1280],
	imgs: "#css_gallery span.jpg",
	thums: "#css_gallery .img-thumbnail",
	button: [4],
	insertImg: ["box", 2],
	insertImgAF: {
		hide: "#css_gallery"
	},
	customTitle: ".gallery-title h1",
	category: "nsfw2"
}, {
	name: "Nerd Nudes",
	url: {
		h: "www.nerdnudes.com",
		p: "/g/"
	},
	box: [".gallery", 1, 1280],
	srcset: ".gallery img",
	thums: ".gallery img",
	button: [4],
	insertImg: ["box", 2],
	insertImgAF: {
		hide: ".gallery"
	},
	customTitle: ".header>h1",
	category: "nsfw2"
}, {
	name: "Hairy Girly",
	url: {
		h: ["hairygirly.com"]
	},
	box: [".pswp-gallery", 1, 1280],
	imgs: ".pswp-gallery>.post>a",
	thums: ".pswp-gallery>.post>a>img",
	button: [4],
	insertImg: ["box", 2],
	insertImgAF: {
		hide: ".pswp-gallery"
	},
	customTitle: ".post-title",
	category: "nsfw2"
}, {
	name: "pornpicxxx.com",
	url: {
		h: "pornpicxxx.com",
		p: "/gallery/"
	},
	box: [".title~.grid", 1, 1280],
	imgs: "#grid a",
	thums: "#grid a img",
	button: [4],
	insertImg: ["box", 2],
	insertImgAF: {
		hide: ".title~.grid"
	},
	customTitle: ".title h1",
	category: "nsfw2"
}, {
	name: "Porn Pics",
	url: {
		h: ["www.pornpics.com", "www.pornpics.de"],
		p: "galleries/"
	},
	box: ["#tiles", 1],
	imgs: "#tiles a.rel-link",
	thums: "#tiles a.rel-link>img",
	button: [4],
	insertImg: ["box", 2],
	insertImgAF: {
		hide: "#tiles,.gallery-head-buttons-mobile"
	},
	customTitle: ".title-section h1",
	category: "nsfw2"
}, {
	name: "NakedPics",
	url: {
		h: ["hotnakedwomen.com"],
		p: "/gals/"
	},
	box: ["#main-grid", 1],
	imgs: ".thumb>a",
	thums: ".thumb img",
	button: [4],
	insertImg: ["box", 2],
	insertImgAF: {
		hide: "#main-grid"
	},
	customTitle: ".long-title",
	category: "nsfw2"
}, {
	name: "IamXXX",
	url: {
		h: "www.iamxxx.com"
	},
	box: [".gallery", 1],
	imgs: ".gallery a",
	thums: ".gallery img",
	button: [4],
	insertImg: ["box", 2],
	insertImgAF: {
		hide: ".gallery"
	},
	customTitle: ".gallery-heading>h1",
	category: "nsfw2"
}, {
	name: "Freebigtit",
	host: ["www.freebigtitpornpics.com"],
	reg: /^https?:\/\/www\.freebigtitpornpics\.com\/content\/\d+\//,
	imgs: "//ul[@id='dylan']//a[img[@data-src]]",
	thums: "ul#dylan a>img[data-src]",
	button: [4],
	insertImg: [
		["#dylan", 2], 1
	],
	category: "nsfw2"
}, {
	name: "NongMo.Zone",
	url: {
		h: "ilovexs.com",
		p: "/post_id/"
	},
	box: [".image-gallery", 1],
	imgs: ".image-gallery img",
	button: [4],
	insertImg: [
		["box", 0, ".image-gallery"], 2
	],
	customTitle: ".hero-title",
	category: "nsfw2"
}, {
	url: {
		h: "idol.gravureprincess.date",
		p: /^\/\d+\/\d+\/.+\.html/
	},
	imgs: ".separator img",
	autoDownload: [0],
	next: "a.blog-pager-older-link",
	prev: "a.blog-pager-newer-link",
	customTitle: ".post-title",
	category: "nsfw2"
}, {
	name: "エロマニア　猿！/グラドルマニア　猿！",
	url: {
		h: ["nisokudemosandal.blog.jp", "ippondemoninjin.livedoor.blog"],
		p: "/archives/"
	},
	imgs: ".article-body a[title]:has(>img)",
	autoDownload: [0],
	next: "//li[@class='prev']/a | //a[text()='前の記事']",
	prev: "//li[@class='next both']/a | //a[text()='次の記事']",
	customTitle: ".article-title",
	setFancybox: true,
	category: "nsfw2"
}, {
	name: "おっぱいさん",
	url: {
		h: ["oppaisan.com"],
		p: /^\/archive\/\d+\/$/,
		d: "pc"
	},
	imgs: ".img_list img,.Single-Eyecatch img",
	videos: "video[poster],video>source[type='video/mp4'],iframe[src*='.mp4']",
	customTitle: "#Single-Contents>h1",
	category: "nsfw2"
}, {
	name: "お宝エロ画像ぷにぷに",
	url: {
		h: ["puni-puni.com"]
	},
	srcset: ".p-articleThumb>img,.wp-block-image img",
	customTitle: "h1.c-postTitle__ttl",
	category: "nsfw2"
}, {
	name: "画像ナビ!",
	url: {
		h: "gazounabi.com",
		p: "/archives/"
	},
	imgs: ".article-body-more a[title],#article-contents a[title]",
	autoDownload: [0],
	next: ".article-pager>.prev a",
	prev: ".article-pager>.next a",
	customTitle: "h2.entry-title,h1.article-title",
	category: "nsfw2"
}, {
	name: "エロ画像ぱしゃりずむ",
	url: {
		h: "pashalism.com"
	},
	imgs: ".single-post-main a:has(>img[class*='wp-image'])",
	customTitle: "h1.single-post-title",
	category: "nsfw2"
}, {
	name: "グラビア大銀河",
	url: {
		h: "gravuregalaxy.hatenablog.com",
		p: "/entry/"
	},
	imgs: "img.hatena-fotolife",
	customTitle: "h1.entry-title",
	category: "nsfw1"
}, {
	name: "芸能人のエロ画像",
	url: {
		h: "geinoujin-gazou.mixh.jp"
	},
	imgs: ".eye-catch-wrap img,.entry-content img",
	autoDownload: [0],
	next: "a.prev-post",
	prev: "a.next-post",
	customTitle: "h1.entry-title",
	category: "nsfw1"
}, {
	name: "素人エロ画像やったる夫",
	url: {
		h: "yaruo.info"
	},
	imgs: ".entry-content img",
	autoDownload: [0],
	next: ".prev a",
	prev: ".next a",
	customTitle: "h1.entry-title",
	category: "nsfw2"
}, {
	name: "パンダ28号の有名人DAI好キング！",
	url: {
		h: "www.pandagazo.net",
		s: "p="
	},
	srcset: ".eye-catch img,.entry-content .wp-block-image img,.wp-block-gallery img",
	autoDownload: [0],
	next: "a.prev-post",
	prev: "a.next-post",
	customTitle: "h1.entry-title",
	category: "nsfw1"
}, {
	name: "JKちゃんねる",
	url: {
		h: "channel-jk.com",
		s: "p="
	},
	imgs: "#the-content img,.content-box .content img",
	customTitle: "h1.entry-title,h1.title",
	category: "nsfw1"
}, {
	name: "妹子图",
	url: {
		h: ["www.mt316.com", "mt316.com"],
		p: /^\/\w+\/\d+\.html$/
	},
	imgs: ".m-list-content img",
	button: [4],
	insertImg: [".m-list-content", 2],
	autoDownload: [0],
	next: ".sxpage_l>a",
	prev: 1,
	customTitle: ".m-list-tools>h2",
	css: ".m-list-content img{max-width:100%!important}",
	category: "nsfw1"
}, {
	name: "Sex100.club",
	url: {
		h: "sex100.club",
		p: /^\/\d+\/\d+\//
	},
	imgs: ".entry-content img",
	button: [4],
	insertImg: [".entry-content", 2],
	next: ".nav-previous>a[rel=prev]",
	prev: ".nav-previous>a[rel=next]",
	customTitle: ".entry-title-single",
	category: "nsfw1"
}, {
	name: "七仙子图片M",
	host: ["www.qixianzi.com"],
	link: "https://www.qixianzi.com/e/wap/",
	reg: /^https?:\/\/www\.qixianzi\.com\/e\/wap\/show\.php\?/,
	imgs: ".arcmain img",
	button: [4],
	insertImg: [".arcmain", 1],
	customTitle: ".header>span",
	category: "nsfw1"
}, {
	name: "苍井优图/榴榴杂谈",
	host: ["34.28tyu.com", "w33.28rty.com", "33.28ery.com", "www.28wer.com", "www.028kkp.com", "sldlxz.com", "34.yuxiangcao.com", "282471.xyz", "284019.xyz", "3az.447743.xyz"],
	url: {
		e: "//div[@class='logo']/a[text()='苍井优图' or text()='榴榴杂谈']",
		p: "/e/action/ShowInfo.php"
	},
	imgs: "img[id^='aimg'],.entry img",
	button: [4],
	insertImg: [".entry", 2],
	autoDownload: [0],
	next: "//p[contains(text(),'上一')]/a",
	prev: "//p[contains(text(),'下一')]/a",
	customTitle: ".contitle",
	category: "nsfw2"
}, {
	name: "cos18",
	url: {
		h: ["022330.xyz"]
	},
	box: ["#post-content>div:not(.photo-extract-password)", 2],
	imgs: "#post-content a[data-fancybox]",
	button: [4],
	insertImg: [
		["box", 0, "#post-content>div:not(.photo-extract-password,#FullPictureLoadMainImgBox)"], 2
	],
	customTitle: ".post-header>h1",
	hide: "body>div[style]:has(>a>img)",
	category: "nsfw2"
}, {
	name: "WordPress樣板",
	links: ["https://niwatori.my.id/category/uncategorized/", "https://okami.my.id/category/uncategorized/", "https://airibox.top/category/uncategorized/", "https://fujibox.top/category/uncategorized/", "https://cdnkuma.top/category/uncategorised/", "https://reiobox.top/category/uncategorized/", "https://imgyagi.top/category/blog/", "https://nekobox.top/index.php/category/blog/", "https://kumabox.top/index.php/category/blog/", "https://quenbox.top/?cat=1", "https://neoobox.top/?cat=1"],
	url: {
		h: ["niwatori.my.id", "okami.my.id", "quenbox.top", "neoobox.top", "nekobox.top", "imgyagi.top", "cdnkuma.top", "kumabox.top", "airibox.top", "fujibox.top", "reiobox.top"],
		e: ".post-navigation .nav-links,nav[aria-label='Post navigation']"
	},
	srcset: ".entry-content .wp-block-gallery img",
	button: [4],
	insertImg: [".entry-content", 2],
	autoDownload: [0],
	next: ".nav-previous>a,.post-navigation-link-previous>a",
	prev: ".nav-next>a,.post-navigation-link-next>a",
	customTitle: "h1.entry-title,h1.wp-block-post-title",
	category: "nsfw1"
}, {
	name: "魅力图 Sexy Girl Pictures",
	url: {
		h: "beautypics.org",
		p: "/archives/"
	},
	srcset: ".elementor-widget-theme-post-content img:not(.emoji)",
	button: [4],
	insertImg: [".elementor-widget-theme-post-content", 2],
	autoDownload: [0],
	next: ".elementor-post-navigation a[rel=prev]",
	prev: ".elementor-post-navigation a[rel=next]",
	customTitle: "h1.elementor-heading-title",
	category: "nsfw1"
}, {
	name: "Girl Atlas",
	host: ["www.girl-atlas.com", "girl-atlas.com", "www.girl-atlas.cc", "girl-atlas.cc", "www.girl-atlas.net", "girl-atlas.net"],
	url: {
		t: "Girl Atlas",
		p: "/album",
		s: "id="
	},
	imgs: ".gallery a[data-fancybox]",
	thums: ".gallery img",
	videos: ".video-modal-player>source",
	customTitle: ".header-title",
	fancybox: {
		blacklist: 1
	},
	downloadVideo: true,
	category: "nsfw1"
}, {
	name: "BreakBrunch",
	url: {
		h: ["breakbrunch.com"]
	},
	imgs: ".single-content img",
	customTitle: "h1.single-title",
	category: "nsfw2"
}, {
	name: "Poringa!",
	host: ["www.poringa.net", "m.poringa.net"],
	url: {
		h: "poringa.net",
		p: "/posts/"
	},
	imgs: ".post-content img,.content-post-img>img",
	customTitle: ".post-title,h1.title",
	category: "nsfw2"
}, {
	name: "Gái Đẹp Sexy",
	url: {
		h: "gaidepsexy.vaileu.com"
	},
	imgs: ".entry p>img",
	button: [4],
	insertImg: [".entry", 2],
	customTitle: "h2.title",
	category: "nsfw1"
}, {
	name: "DopaGirls.Com",
	url: {
		h: ["dopagirls.com"]
	},
	srcset: ".wp-block-gallery img",
	autoDownload: [0],
	next: ".next_prev a[rel=prev]",
	prev: ".next_prev a[rel=next]",
	customTitle: ".xtra-post-title",
	category: "nsfw1"
}, {
	name: "Hot Girl Xinh 18+",
	url: {
		h: ["girlxinh18.com"]
	},
	srcset: ".row-main p>img[srcset]",
	customTitle: ".row-main h1",
	category: "nsfw1"
}, {
	name: "Ảnh Sex",
	url: {
		h: "anhsex.asia"
	},
	box: ["article p:has(img)", 1],
	imgs: "article p img",
	button: [4],
	insertImg: [
		["box", 0, "article p:has(img)"], 2
	],
	endColor: "white",
	customTitle: "h1.entry-title",
	hide: ".tbpopup",
	category: "nsfw2"
}, {
	name: "YeuGai18",
	url: {
		h: "yeugai18.com"
	},
	box: [".gallery-item", 1],
	imgs: ".gallery-item img",
	button: [4],
	insertImg: [
		["box", 0, ".gallery-item"], 2
	],
	customTitle: ".jeg_post_title",
	category: "nsfw2"
}, {
	name: "CosplayR18",
	url: {
		h: ["cosplayr18.net"],
		p: /^\/[\w-]+\/$/
	},
	box: [".gallery", 1],
	imgs: ".gallery img",
	button: [4],
	insertImg: [
		["box", 0, ".gallery"], 2
	],
	customTitle: ".entry-title",
	category: "nsfw2"
}, {
	name: "Picsala",
	url: {
		h: ["picsala.com"]
	},
	box: [".psip-pages", 1],
	imgs: ".psip-pages img",
	button: [4],
	insertImg: ["box", 2],
	insertImgAF: {
		remove: ".psip-pages"
	},
	customTitle: ".entry-title",
	category: "nsfw2"
}, {
	name: "Asia Porn Photo/Asses Photo/Nuded Photo",
	url: {
		h: ["www.asiapornphoto.com", "www.assesphoto.com", "www.nudedxxx.com"],
		p: /^\/[^\.]+\.shtml$/
	},
	box: [".image-container:has([onclick])", 1],
	imgs: ".image-container>.image-wrapper[onclick]>img",
	button: [4],
	insertImg: [
		["box", 0, ".image-container:has([onclick])"], 2
	],
	customTitle: ".container h1",
	category: "nsfw2"
}, {
	name: "4KUP",
	host: ["4kup.net"],
	reg: /^https?:\/\/4kup\.net\/(?!getlink)[^\/]+\/$/,
	exclude: "//button[text()='Click here to continue']",
	imgs: "a.thumb-photo",
	thums: "a.thumb-photo>img",
	button: [4],
	insertImg: ["#gallery", 2],
	autoDownload: [0],
	next: "a[rel=prev]",
	prev: "a[rel=next]",
	customTitle: ".entry-title",
	category: "nsfw2"
}, {
	name: "元氣多糖屋",
	host: ["www.nicezzz.com", "www.niceff.com", "www.nicewww.com"],
	url: {
		t: "元氣多糖屋",
		p: "/archives/"
	},
	box: [".wp-posts-content>img,.wp-posts-content>p>img,.wp-posts-content>center:has(img),.entry-content>center:has(img)", 1],
	imgs: ".wp-posts-content>img,.wp-posts-content>p>img,.wp-posts-content>center img,.entry-content>img[data-srcset],.entry-content>p>img[data-srcset],.entry-content>center>img",
	button: [4],
	insertImg: [
		["box", 0, ".wp-posts-content>img,.wp-posts-content>p>img,.wp-posts-content>center:has(img),.entry-content>center:has(img)"], 2
	],
	customTitle: ".article-title>a,.entry-title>a",
	category: "nsfw1"
}, {
	name: "Naked Women Pics/VIEW GALS/Hot Pussy Pics/Busty Women Pics",
	host: ["nakedwomenpics.com", "viewgals.com", "hotpussypics.com", "bustypassion.com"],
	reg: [/^https?:\/\/nakedwomenpics\.com\/pics\/[^\/]+\/$/, /^https?:\/\/viewgals\.com\/pics\/[^\/]+\/$/, /^https?:\/\/hotpussypics\.com\/pics\/[^\/]+\/$/, /^https?:\/\/bustypassion\.com\/pics\/[^\/]+\/$/],
	imgs: "a.ss-image",
	button: [4],
	insertImg: [".m-content-con", 2],
	customTitle: "h1",
	category: "nsfw2"
}, {
	name: "TeenPussyPics.com",
	url: {
		h: ["teenpussypics.com"],
		p: "/images/"
	},
	imgs: "//div[@id='lucrezia']//a[img[@data-src]]",
	button: [4],
	insertImg: ["#lucrezia", 2],
	customTitle: "h1",
	css: "#lucrezia{height:auto!important}",
	category: "nsfw2"
}, {
	name: "Wb-express porno",
	url: {
		h: "wb-express.ru"
	},
	imgs: ".pw-description img",
	button: [4],
	insertImg: [".pw-description", 2],
	customTitle: ".page-wrap h1",
	category: "nsfw2"
}, {
	name: "Ciberhentai",
	url: {
		h: "www.ciberhentai.com",
		p: ".html"
	},
	imgs: "a[data-gallery],#mangacomic img",
	thums: "a[data-gallery]>img",
	autoDownload: [0],
	next: ".prev-post a",
	prev: ".next-post a",
	customTitle: "span.post-title",
	hide: ".arcenter-container.flex-container",
	category: "nsfw2"
}, {
	name: "ChoChoX",
	url: {
		h: ["chochoxhd.com"]
	},
	box: ["#fullscreen-btn+p", 2],
	imgs: "#fullscreen-btn+p img",
	button: [4],
	insertImg: [
		["box", 0, "#fullscreen-btn+p"], 2
	],
	autoDownload: [0],
	next: ".prev-post a",
	prev: ".next-post a",
	customTitle: "span.post-title",
	hide: ".arcenter-container.flex-container",
	category: "hcomic"
}, {
	name: "Lucious Hentai",
	url: {
		h: ["lucioushentai.com"]
	},
	box: [".entry-content p:has(>a>img)", 2],
	imgs: ".entry-content img",
	button: [4],
	insertImg: [
		["box", 0, ".entry-content p:has(>a>img)"], 2
	],
	customTitle: ".entry-title",
	category: "hcomic"
}, {
	name: "МЕДИА ТРЕНД",
	link: "https://jb5.ru/photo-zvezd/",
	url: {
		h: ["jb5.ru"]
	},
	srcset: ".gallery-item a,span[itemprop=image]>img,.entry-content img[srcset],.entry-content img[class*='wp-image']",
	customTitle: ".entry-title>h1",
	category: "nsfw2"
}, {
	name: "PixelNote",
	host: ["pixelnote.cc"],
	url: {
		t: "PixelNote"
	},
	imgs: ".wp-block-gallery img",
	customTitle: ".tm-post__title",
	category: "nsfw1"
}, {
	name: "BugilOnly",
	url: {
		h: "bugilonly.com"
	},
	imgs: ".s-post-content img",
	button: [4],
	insertImg: [".s-post-content", 2],
	autoDownload: [0],
	next: "a.next-page-link",
	prev: "a.prev-page-link",
	customTitle: "h1.entry-title",
	category: "nsfw2"
}, {
	name: "SoCaseiras",
	url: {
		h: "www.socaseiras.com.br",
		p: "/galeria/"
	},
	imgs: ".galeria .fotos img",
	button: [4],
	insertImg: [".galeria .fotos", 2],
	customTitle: ".galeria h1",
	category: "nsfw2"
}, {
	name: "LigaDasNovinhas",
	url: {
		h: "www.ligadasnovinhas.com"
	},
	imgs: "#post-info img",
	videos: ".postVideo video>source",
	customTitle: ".post h1",
	downloadVideo: true,
	fetch: 0,
	category: "nsfw2"
}, {
	name: "Não Conto",
	url: {
		h: "www.naoconto.com",
		p: ".html",
		e: ".title"
	},
	imgs: "article img",
	customTitle: ".title",
	category: "nsfw2"
}, {
	name: "Vagabundas Do Orkut",
	url: {
		h: "www.vagabundasdoorkut.net"
	},
	srcset: ".post-texto img",
	customTitle: ".pagina-titulo",
	category: "nsfw2"
}, {
	name: "Nudes",
	url: {
		h: "nudes.blog.br"
	},
	srcset: ".gallery-item img[srcset]",
	customTitle: ".meio h1",
	category: "nsfw2"
}, {
	name: "MinhaMulher",
	url: {
		h: "www.minhamulher.com"
	},
	box: [".conteudo p:has(>img)", 1],
	imgs: ".conteudo img",
	button: [4],
	insertImg: [
		["box", 0, ".conteudo p:has(>img)"], 2
	],
	customTitle: ".titulo>h1",
	category: "nsfw2"
}, {
	name: "Fotos Porno",
	url: {
		h: "www.fotosporno.blog"
	},
	imgs: ".gallery img",
	videos: ".wp-video source",
	button: [4],
	insertImg: [".gallery", 2],
	customTitle: ".cn-article h1",
	downloadVideo: true,
	category: "nsfw2"
}, {
	name: "erohd.org",
	host: ["erohd.org"],
	url: {
		e: ".logo a[title='erohd.org']"
	},
	imgs: ".sigFreeThumb a.fancybox-gallery",
	next: "li.next a",
	prev: "li.previous a",
	customTitle: ".article-title",
	fancybox: {
		blacklist: 1
	},
	category: "nsfw2"
}, {
	name: "Ero-Top",
	url: {
		h: "ero-top.name",
		p: ".html"
	},
	imgs: "#img-bl a",
	thums: "#img-bl a img",
	customTitle: "#dle-content h1",
	category: "nsfw2"
}, {
	name: "erovizor.top",
	url: {
		h: "erovizor.top"
	},
	imgs: ".entry-content a.lg-thumb-item,.custom-slider-gallery .custom-slider-gallery-item",
	customTitle: ".entry-title",
	category: "nsfw2"
}, {
	name: "GirlsTop",
	url: {
		h: "girlstop.info",
		p: "/psto",
		s: "id="
	},
	imgs: "a[id^=pic]",
	thums: "a[id^=pic] img",
	customTitle: ".content-block h1,.gallery h1",
	category: "nsfw2"
}, {
	url: {
		name: "TUPIC.TOP",
		h: "tupic.top",
		p: ".html",
		e: "#post_content h1"
	},
	box: ["#metadata_qrcode", 2],
	imgs: ".gallery_img",
	button: [4],
	insertImg: [
		["box", 0, ".spotlight-group,#touch_to_see"], 2
	],
	customTitle: "#post_content h1",
	category: "nsfw2"
}, {
	url: {
		h: ["sarlatimmobilier.com", "studiobangchau.com", "monsterbusterclub.tv", "ecopak.cz"]
	},
	imgs: "#gallery .img-blur a",
	button: [4],
	insertImg: ["#gallery", 2],
	customTitle: "#page h1:not(:has(i))",
	category: "nsfw2"
}, {
	name: "Babepedia",
	url: {
		h: "www.babepedia.com",
		p: ["/gallery/", "/babe/"]
	},
	imgs: "#gallery a[data-fancybox],.gallery a[rel=gallery]",
	thums: "#gallery a[data-fancybox] img,.gallery a[rel=gallery] img",
	autoDownload: [0],
	next: ".gallerynavigation a:has(>img[alt*=older])",
	prev: ".gallerynavigation a:has(>img[alt*=newer])",
	customTitle: "#gallery h1,#babename",
	category: "nsfw2"
}, {
	name: "色情圖片網",
	host: ["www.photos18.com", "www.photos18.org"],
	url: {
		e: "//span[text()='色圖網']|//span[text()='色图网']",
		p: "/v/"
	},
	imgs: ".imgHolder a[data-fancybox]",
	button: [4],
	insertImg: ["#content", 2],
	customTitle: "h1.title",
	hide: ".no-gutters,div:has(>div>ul[class^=streamer])",
	category: "nsfw2"
}, {
	name: "久久热/GavPorn",
	host: ["www.99re.com", "cavporn.com"],
	url: {
		e: ".logo img[alt^='久久热'],.logo img[alt^='CAVPorn']",
		p: "/albums/"
	},
	imgs: "a[data-fancybox-type]",
	button: [4],
	insertImg: [".sponsor,.images", 2],
	customTitle: ".headline>h1",
	hide: ".top",
	category: "nsfw2"
}, {
	name: "SexyGirlsPics",
	url: {
		h: ["sexygirlspics.com"],
		p: "/pics/"
	},
	imgs: "a.ss-image",
	thums: "a.ss-image>img",
	button: [4],
	insertImg: [
		[".sponsor-button", 2], 1
	],
	category: "nsfw2"
}, {
	name: "PornPic",
	url: {
		h: ["www.pornpic.com", "pornpic.com"],
		p: "/gallery/"
	},
	box: [".gallery-grid", 1, 1280],
	imgs: ".gallery-grid a.item-link[data-fancybox]",
	thums: ".gallery-grid a.item-link[data-fancybox] img",
	button: [4],
	insertImg: ["box", 2],
	insertImgAF: {
		hide: ".gallery-grid,.filter-options"
	},
	category: "nsfw2"
}, {
	name: "エロ画像 オナップル",
	url: {
		h: "onapple.jp",
		p: "/archives/"
	},
	imgs: ".permanent_text img",
	customTitle: ".permanent_title",
	category: "nsfw2"
}, {
	name: "瞎扯",
	url: {
		h: "shyhot.com",
		p: ["/mingxing/", "/bizhi/", "/dongman/", "/taotu/", "/simi/", "/wlmn/"]
	},
	imgs: ".text img",
	customTitle: ".text-title",
	category: "nsfw1"
}, {
	name: "小濕妹圖庫",
	url: {
		h: ["xsmpic.com"],
		p: /^\/\d+\/$/
	},
	imgs: ".entry-content img:not([data-src])",
	customTitle: "h1.entry-title",
	category: "nsfw2"
}, {
	name: "千媚宫",
	host: ["qmg186.cc", "qmgdizhi1.life"],
	url: {
		t: "千媚宫",
		p: "/artdetail"
	},
	box: [".gallery", 1],
	imgs: ".gallery img",
	button: [4],
	insertImg: [
		["box", 0, ".gallery"], 2
	],
	customTitle: ".box>h1",
	hide: ".header-adv,.container:has(.box)~*",
	category: "nsfw2"
}, {
	name: "秘秘秘/美鲍儿",
	host: ["ktacf.click", "lingleis.info"],
	url: {
		e: "#menu_top_gg+.table,#content_top_gg"
	},
	imgs: "#content_top_gg+.titletablerow img",
	button: [4],
	insertImg: ["#content_top_gg+.titletablerow", 2],
	autoDownload: [0],
	next: "//div[text()='下篇']/preceding-sibling::div[1]/a",
	prev: "//div[text()='上篇']/following-sibling::div[1]/a",
	customTitle: ".cell3.clmtop3",
	hide: "#header,#sidebar_left,#sidebar_right,.logo_top_gg,#menu_top_gg,#menu_bottom_gg,#content_top_gg,#content_bottom_gg,#page_bottom_top_gg,#page_bottom_bottom_gg,div:has(>#page_bottom_link_gg)",
	category: "nsfw2"
}, {
	name: "秘秘秘/美鲍儿 AD",
	url: {
		e: ".topbody .logo+.table,#menu_top_gg+.table"
	},
	hide: "#tnoticegg,.topnotice,#header,#sidebar_left,#sidebar_right,.logo_top_gg,#menu_top_gg,#menu_bottom_gg,#page_bottom_top_gg,#page_bottom_bottom_gg,div:has(>#page_bottom_link_gg),.titletablerow:has(>.titletablecell>a:not([href$=html]))",
	category: "ad"
}, {
	name: "啪啪凸凸",
	host: ["papatutu.com"],
	url: {
		e: "#content.card-body",
		p: "/a/show/"
	},
	imgs: "div.lightbox",
	button: [4],
	insertImg: ["#content", 2],
	autoDownload: [0],
	next: "a:has(.fa-arrow-right)",
	prev: "a:has(.fa-arrow-left)",
	customTitle: ".container>h4",
	hide: "#span_h4",
	category: "nsfw2"
}, {
	name: "行形涉摄",
	host: ["xn--25c-zptkk-com-9x6wp54c.xn--07zr2b8o884c.com"],
	url: {
		t: "行形涉摄",
		p: "/xs"
	},
	imgs: ".wp-block-image img",
	videos: ".wp-block-video video",
	autoDownload: [0],
	next: ".previous-post",
	prev: ".next-post",
	customTitle: ".entry-title",
	downloadVideo: true,
	category: "nsfw2"
}, {
	url: {
		p: "/show/"
	},
	imgs: "#content img[loading]",
	button: [4],
	insertImg: ["#content", 2],
	customTitle: ".container .bg-info",
	category: "nsfw2"
}, {
	name: "ONS漂亮MM图库",
	link: "https://www.rb1.es/momotk/",
	url: {
		h: ["ons.ooo"],
		p: "/article/"
	},
	imgs: ".article-content img",
	button: [4],
	insertImg: [".article-content", 2],
	customTitle: ".focusbox-title",
	category: "nsfw1"
}, {
	name: "美女写真图集",
	url: {
		h: ["www.112ze.com", "112ze.com"],
		p: ".html"
	},
	imgs: ".post-content img",
	button: [4],
	insertImg: [".post-content", 2],
	customTitle: ".mdui-text-black",
	fancybox: {
		blacklist: 1
	},
	category: "nsfw1"
}, {
	name: "中国街拍",
	host: ["jiepai.sifang.app"],
	url: {
		e: "meta[content=中国街拍]",
		p: /^\/\d+\/[\w-]+\.html$/
	},
	imgs: "a[data-fancybox]",
	button: [4],
	insertImg: [
		["//p[a[img]]", 2, "//p[a[img]]"], 2
	],
	customTitle: "article>h1",
	mcss: "article{width:100%!important}",
	category: "nsfw1"
}, {
	name: "美图收藏夹",
	url: {
		h: ["sifang.app"],
		p: "/node/"
	},
	imgs: "a[data-fancybox]",
	button: [4],
	insertImg: [
		["//p[a[img]]", 2, "//p[a[img]]"], 2
	],
	customTitle: ".page-title",
	fancybox: {
		blacklist: 1
	},
	mcss: "article{width:100%!important}",
	category: "nsfw1"
}, {
	name: "美人志",
	host: ["hachemical.com"],
	url: {
		t: "美人志",
		p: "/detail/"
	},
	box: [".endline", 1],
	imgs: "#gm-pics-list img[data-pic-big]",
	button: [4],
	insertImg: ["box", 2],
	insertImgAF: {
		hide: "#gm-pics-list,#btn-showall"
	},
	customTitle: ".gm-title>h1",
	category: "nsfw"
}, {
	name: "MMRGB",
	url: {
		h: ["mmrgb.com"],
		p: "/thread"
	},
	box: ["div[id^='imagelist_']", 1],
	imgs: "div[id^='imagelist_'] img[zoomfile]",
	thums: "div[id^='imagelistthumb_'] img[file]",
	button: [4],
	insertImg: ["box", 2],
	insertImgAF: {
		hide: "div[id^='imagelist_'],div[id^='imagelistthumb_'],#mmrgb-viewtoggle-float"
	},
	autoDownload: [0],
	next: "a.episode-nav-prev",
	prev: "a.episode-nav-next",
	customTitle: ".title>a",
	category: "nsfw1"
}, {
	name: "HappyModal",
	url: {
		h: ["happymodal.com"],
		p: "/p/"
	},
	box: [".gallery", 2],
	imgs: ".gallery img",
	button: [4],
	insertImg: ["box", 2],
	insertImgAF: {
		hide: ".gallery,.gal-bar"
	},
	customTitle: "main h1",
	category: "nsfw1"
}, {
	name: "JEYA.com",
	url: {
		h: "jeya.com",
		p: "/g/"
	},
	box: [".pics", 2],
	imgs: ".pics img",
	button: [4],
	insertImg: ["box", 2],
	insertImgAF: {
		remove: ".pics"
	},
	customTitle: "h1.page",
	category: "nsfw1"
}, {
	name: "聚丽集",
	host: ["jliji.com"],
	url: {
		n: "JLIJI",
		p: "/set/"
	},
	box: [".gallery-grid", 1],
	imgs: ".gallery-item>img",
	button: [4],
	insertImg: ["box", 2],
	insertImgAF: {
		hide: ".gallery-grid"
	},
	customTitle: ".set-detail-header h1",
	hide: ".ad-slot",
	category: "nsfw1"
}, {
	name: "丝袜摄影",
	host: ["siwasheying.com"],
	url: {
		t: "丝袜摄影"
	},
	box: [".content>p", 2],
	imgs: ".content img",
	button: [4],
	insertImg: ["box", 2],
	insertImgAF: {
		remove: ".content>p>img"
	},
	customTitle: ".article>h1",
	category: "nsfw1"
}, {
	name: "xospic",
	url: {
		h: ["xospic.com"],
		p: "/set/"
	},
	box: [".photos", 1],
	imgs: ".photos>.photo[data-full]",
	thums: ".photos>.photo[data-full]>img",
	button: [4],
	insertImg: ["box", 2],
	insertImgAF: {
		remove: ".photos,.set-actions"
	},
	customTitle: [".crumbs>a:last-of-type", ".crumbs>span:last-of-type"],
	category: "nsfw1"
}, {
	name: "Unfetish",
	url: {
		h: ["unfetish.com"],
		p: "/album/"
	},
	box: [".album", 1],
	imgs: ".album>a",
	thumbs: ".album>a>img",
	button: [4],
	insertImg: ["box", 2],
	insertImgAF: {
		hide: ".album"
	},
	customTitle: "h2",
	hide: ".modal-mask",
	category: "nsfw2"
}, {
	name: "Hot Asian Girls",
	url: {
		h: "hotasianxx.net",
		p: "/album/"
	},
	box: ["#album-images", 1],
	imgs: "#album-images img",
	button: [4],
	insertImg: ["box", 2],
	insertImgAF: {
		hide: "#album-images"
	},
	customTitle: "#album-title",
	hide: ".ad-banner",
	category: "nsfw2"
}, {
	name: "Hot Celebs Home",
	url: {
		h: "www.hotcelebshome.com"
	},
	srcset: ".tiled-gallery__gallery img,.wp-block-gallery img,.gallery img",
	customTitle: "h1.entry-title",
	category: "nsfw2"
}, {
	name: "PixxKawai/CnavTube",
	url: {
		h: ["pixxkawai.com", "cnavtube.com"]
	},
	box: [".set-images", 1],
	imgs: ".set-images img",
	button: [4],
	insertImg: ["box", 2],
	insertImgAF: {
		hide: ".set-images"
	},
	customTitle: ".set-head>h1",
	category: "nsfw2"
}, {
	name: "PH HD/BSG",
	url: {
		h: ["phhd.net", "bestsexygirl.net"],
		p: "/gallery/"
	},
	imgs: ".photo-grid .photo-tile",
	autoDownload: [0],
	next: ".detail-neighbors a:text:PREVIOUS",
	prev: ".detail-neighbors a:text:NEXT",
	customTitle: ".detail-head h1",
	category: "nsfw2"
}, {
	name: "爱美图集",
	host: ["www.aimeir5.com"],
	url: {
		t: "爱美图集",
		p: /\/\d+\.html$/
	},
	box: ["#galleryStream", 1],
	imgs: "#galleryStream img",
	button: [4],
	insertImg: ["box", 2],
	insertImgAF: {
		hide: "#galleryStream,#floatingDock"
	},
	customTitle: ".detail-title",
	category: "nsfw2"
}, {
	name: "灵姬美图",
	host: ["www.ljmtw.com"],
	url: {
		t: "灵姬美图",
		p: /\/\d+\.html$/
	},
	box: ["#detailImagesWrapper", 1],
	imgs: ".detail-images img",
	button: [4],
	insertImg: ["box", 2],
	insertImgAF: {
		hide: "#detailImagesWrapper"
	},
	autoDownload: [0],
	next: "a.nav-post-card:text:上一篇图集",
	prev: "a.nav-post-card:text:下一篇图集",
	customTitle: ".detail-title",
	hide: ".promo-text-strip-wrap",
	category: "nsfw2"
}, {
	name: "69文学网",
	host: ["www.69hnovel.com"],
	link: "https://www.69hnovel.com/beauty.html",
	url: {
		t: "69文学网",
		p: "/article-"
	},
	box: [".J-album", 2],
	imgs: ".J-album img",
	button: [4],
	insertImg: ["box", 2],
	insertImgAF: {
		hide: ".J-album"
	},
	autoDownload: [0],
	next: ".M-card-more>a:has(.icon-left-open)",
	prev: ".M-card-more>a:has(.icon-right-open)",
	customTitle: ".M-card-title>.title",
	category: "nsfw2"
}, {
	name: "紳士們的硬碟",
	link: "https://goodman-hdd.com/makemodel-suji-%ec%88%98%ec%a7%80-%eb%b3%b4%ec%97%ac%ec%a3%bc%ea%b3%a0-%ec%8b%b6%ec%9d%80-%eb%a7%88%ec%9d%8c-want-to-show/",
	url: {
		h: ["goodman-hdd.com"]
	},
	box: [".wp-block-post-content .wp-block-image,.wp-block-post-content .image-wrapper", 1, 1280],
	button: [4],
	imgs: ".entry-content img",
	insertImg: ["box", 2],
	insertImgAF: {
		remove: ".entry-content .wp-block-image,.entry-content .image-wrapper"
	},
	autoDownload: [0],
	next: ".post-navigation-link-next>a",
	prev: ".post-navigation-link-previous>a",
	customTitle: "main h1",
	category: "nsfw2"
}, {
	name: "Cos姬",
	url: {
		h: "www.coski.top",
		p: "/album/"
	},
	box: ["#preview-grid", 1, 1280],
	button: [4],
	imgs: ".preview-card",
	insertImg: ["box", 2],
	insertImgAF: {
		remove: "#preview-grid"
	},
	customTitle: ".album-title",
	category: "nsfw2"
}, {
	name: "ComicsPorno10",
	url: {
		h: "comicsporno10.com"
	},
	box: [".entry-content p:has(img[data-srcset]),.gallery", 1],
	srcset: ".entry-content p:has(img[data-srcset]) img,.gallery img",
	button: [4],
	insertImg: [
		["box", 0, ".entry-content p:has(img[data-srcset]),.gallery"], 2
	],
	customTitle: ".entry-title",
	category: "hcomic"
}, {
	name: "Cutie Comics",
	url: {
		h: "cutiecomics.com",
		P: ".html"
	},
	imgs: ".galery img",
	button: [4],
	insertImg: [".galery", 2],
	customTitle: "#page-title",
	category: "hcomic"
}, {
	name: "Hentai FR",
	url: {
		h: "hentaifr.net"
	},
	imgs: ".rl-gallery-container img",
	customTitle: ".entry-title",
	category: "hcomic"
}, {
	name: "Manhwato",
	url: {
		h: ["manhwato.com"],
		p: "/chapter"
	},
	imgs: ".mt-pages>.mt-page>img",
	button: [4],
	insertImg: [".mt-pages", 2],
	autoDownload: [0],
	next: ".mt-rend__next",
	prev: "a[aria-label='Previous chapter']",
	chapters: {
		node: "[data-chapter-select]",
		target: "option",
		sort: "r"
	},
	customTitle: [".mt-rtop__series", "[data-chapter-select] [selected]"],
	category: "hcomic"
}, {
	name: "Truyện Hentaivn/HentaiFull",
	host: ["truyenhentaivn.icu", "hentaifull.net"],
	url: {
		e: ".header-logo img[alt='Truyện Hentaivn'],.header-logo img[alt='HentaiFull']",
		p: ["/read-hentai/", "/oneshot", "/chap", "/chapter-"]
	},
	imgs: ".chapter-content img",
	button: [4],
	insertImg: [".chapter-content", 2],
	autoDownload: [0],
	next: ".btn-chapter-next[href*='chap'],.btn-chapter-next[href*='chapter']",
	prev: ".btn-chapter-prev[href*='chap'],.btn-chapter-prev[href*='chapter']",
	chapters: {
		target: "#chap-list a",
		sort: "r"
	},
	customTitle: ".headInfo h1,.chapter-title",
	category: "hcomic"
}, {
	name: "ManhuaBuddy",
	host: ["manhuabuddy.com"],
	url: {
		e: ".header-logo img[alt='Manhuabuddy']",
		p: "/chapter-"
	},
	imgs: ".chapter-content img",
	button: [4],
	insertImg: [".chapter-content", 2],
	autoDownload: [0],
	next: ".btn-chapter-next[href*='chapter']",
	prev: ".btn-chapter-prev[href*='chapter']",
	chapters: {
		target: "#chap-list a",
		sort: "r"
	},
	customTitle: ".headInfo h1",
	category: "comic"
}, {
	name: "Qtoon",
	url: {
		h: ["qtoon.org"],
		p: "/read/"
	},
	box: ["#rdr-panels", 1, 1280],
	imgs: "#rdr-panels img",
	button: [4, 2],
	insertImg: ["box", 2],
	insertImgAF: {
		hide: "#rdr-panels"
	},
	autoDownload: [0],
	next: "a[title^='Siguiente episodio']",
	prev: "a[title^='Episodio anterior']",
	chapters: {
		target: "#rdr-chap-panel>.rdr-chap-item>a",
		sort: "r"
	},
	customTitle: [".rdr-title-wrap>span", 0, 1],
	category: "comic"
}, {
	name: "Sany Team",
	host: ["teamsany.com"],
	url: {
		n: "^Sany Team",
		p: "-chap-"
	},
	box: [".reader-area", 2],
	imgs: ".reader-area img",
	button: [4],
	insertImg: ["box", 2],
	insertImgAF: {
		hide: ".reader-area,#loaderch"
	},
	autoDownload: [0],
	next: ".nvs:has(.fa-chevron-right)>a",
	prev: ".nvs:has(.fa-chevron-left)>a",
	chapters: {
		url: ".nvsc>a",
		target: "#chapter_list a",
		cb: (t, url) => ({
			text: t.includes("Chap") ? t.slice(t.indexOf("Chap")) : t,
			url: url
		}),
		sort: "r"
	},
	customTitle: ".entry-title",
	category: "comic"
}, {
	name: "Manhwa18",
	url: {
		h: ["manhwa18.com"],
		p: ["/chapter-"]
	},
	box: ["#chapter-content", 1],
	imgs: "#chapter-content>img",
	button: [4],
	insertImg: ["box", 2],
	insertImgAF: {
		hide: "#chapter-content"
	},
	autoDownload: [0],
	next: "a.chapter-nav-item:has(>.fa-forward):not(.disabled)",
	prev: "a.chapter-nav-item:has(>.fa-backward):not(.disabled)",
	chapters: {
		target: "#chap_list a",
		sort: "r"
	},
	customTitle: [".breadcrumb>li", -2, -1],
	category: "hcomic"
}, {
	name: "Comics Army/Revistas e Quadrinhos",
	url: {
		h: ["comicsarmy.com", "revistasequadrinhos.com"]
	},
	box: [".dgwt-jg-gallery", 1],
	srcset: ".dgwt-jg-gallery img",
	button: [4],
	insertImg: [
		["box", 0, ".dgwt-jg-gallery"], 2
	],
	customTitle: ".elementor-page-title h1,#post-info h3",
	category: "hcomic"
}, {
	name: "COMICS.NET",
	url: {
		h: ["comics18.net"]
	},
	imgs: ".the-content img",
	button: [4],
	insertImg: [".the-content", 2],
	customTitle: "main h1",
	category: "hcomic"
}, {
	name: "Quadrinhos de Sexo",
	url: {
		h: "www.quadrinhosdesexo.com"
	},
	box: [".gallery", 1],
	imgs: ".gallery img",
	button: [4],
	insertImg: [
		["box", 0, ".gallery"], 2
	],
	customTitle: "header>h1",
	category: "hcomic"
}, {
	name: "Comic Porno Erótico XXX",
	url: {
		h: ["comicsparaadultos.com"]
	},
	imgs: ".entry-content .wp-block-image>img",
	button: [4],
	insertImg: [".entry-content", 2],
	customTitle: ".page-title",
	category: "hcomic"
}, {
	name: "Comics porno gratis",
	url: {
		h: ["melapelacomics.com"]
	},
	imgs: ".entry-content .wp-block-image>img",
	button: [4],
	insertImg: [".entry-content", 2],
	autoDownload: [0],
	next: ".nav-previous>a",
	prev: ".nav-next>a",
	customTitle: ".item-title",
	category: "hcomic"
}, {
	name: "Rule34Comic",
	url: {
		h: "rule34comic.party",
		p: "/comic/"
	},
	box: [".album-pages", 2],
	imgs: ".images a",
	thumbs: ".images img",
	button: [4],
	insertImg: ["box", 2],
	insertImgAF: {
		hide: ".album-pages"
	},
	customTitle: ".album-hero__title",
	fetch: 0,
	hide: ".adv-album-inner",
	category: "hcomic"
}, {
	name: "Cartoon Porn",
	url: {
		h: "www.zzcartoon.com",
		p: "/pictures/"
	},
	box: [".zoom-gallery", 2],
	imgs: ".zoom-gallery a",
	thums: ".zoom-gallery a img",
	button: [4],
	insertImg: ["box", 2],
	insertImgAF: {
		hide: ".zoom-gallery"
	},
	customTitle: ".title-block h2",
	category: "hcomic"
}, {
	name: "OpenHentai",
	url: {
		h: ["openhentai.org"],
		p: /\/mangas\/\d+$/
	},
	box: ["#lightgallery", 2, 1280],
	imgs: "#lightgallery article[data-src]",
	button: [4],
	insertImg: ["box", 2],
	insertImgAF: {
		hide: "#lightgallery"
	},
	endColor: "white",
	customTitle: "#main>h1",
	category: "hcomic"
}, {
	name: "Melapelocondibujos.com",
	url: {
		h: ["melapelocondibujos.com"],
		e: ".post-title"
	},
	srcset: ".entry-content .wp-block-image>img",
	button: [4],
	insertImg: [".entry-content", 2],
	autoDownload: [0],
	next: ".prev-post>a",
	prev: ".next-post>a",
	customTitle: ".post-title",
	category: "hcomic"
}, {
	name: "Hentai Comics",
	url: {
		h: ["hentaicomics.biz"]
	},
	imgs: ".single-post img",
	button: [4],
	insertImg: [".single-post", 2],
	customTitle: ".post-title",
	category: "hcomic"
}, {
	name: "HENTAI NARUTO/HENTAI SITE",
	url: {
		h: ["hentai-naruto.org", "hentai-site.net"]
	},
	box: [".gallerywrapper", 2],
	imgs: ".gallerywrapper a",
	thums: ".gallerywrapper img",
	button: [4],
	insertImg: [
		["box", 0, ".gallerywrapper"], 2
	],
	customTitle: ".wrapper h1",
	category: "hcomic"
}, {
	name: "HENTAISET.COM/HENTAIVID.NET/HENTAITOP.ORG/HENTAI-IMAGES.COM/HENTAIKA.ORG/HENTAISIN.COM/WWW.HENTAIGALLERY.ORG/HENTAIHOOKED.COM",
	url: {
		h: ["www.hentaiset.com", "hentaivid.net", "hentaitop.org", "hentai-images.com", "hentaika.org", "hentaisin.com", "www.hentaigallery.org", "hentaihooked.com"],
		e: ".main-container h1"
	},
	box: ["#lightgallery", 2],
	imgs: "#lightgallery li.thumb,#lightgallery div.thumb",
	thums: "#lightgallery img[is='lazyload-image']",
	button: [4],
	insertImg: [
		["box", 0, "#lightgallery"], 2
	],
	customTitle: ".main-container h1",
	category: "hcomic"
}, {
	name: "HENTAIHUG.COM/HENTAIDOWN.COM/FANHENTAI.NET/HENTAIBRO.COM/HENTAIEVA.COM/HENTAI24X7.COM/GURUHENTAI.COM/HOSTHENTAI.COM/HENTAIDL.NET/HENTAIUP.NET/HENTAILOVE.ORG/COMICSPORN.ORG/HENTAIRIPS.COM/MEGAHENTAI.ORG",
	url: {
		h: ["www.hentaihug.com", "www.hentaidown.com", "www.fanhentai.net", "www.hentaibro.com", "hentaieva.com", "hentai24x7.com", "www.guruhentai.com", "hosthentai.com", "hentaidl.net", "hentaiup.net", "www.hentailove.org", "comicsporn.org", "hentairips.com", "megahentai.org"],
		e: [".image-gallery-box", ".content h1"]
	},
	imgs: ".gallery-thumbs a",
	thums: ".gallery-thumbs img",
	button: [4],
	insertImg: [".image-gallery-box", 2],
	customTitle: ".content h1",
	category: "hcomic"
}, {
	name: "JAVMOBILE.MOBI",
	link: "https://javmobile.mobi/latest/?content=hentai",
	url: {
		h: ["javmobile.mobi"]
	},
	box: [".gal-obol", 2],
	imgs: "#imgs_container img",
	button: [4],
	insertImg: ["box", 2],
	customTitle: ".topbar h1",
	category: "hcomic"
}, {
	name: "Super Hentai",
	host: ["superhentai.blog"],
	reg: /^https?:\/\/superhentai\.blog\/[^\/]+\/$/i,
	include: ".gallery",
	imgs: ".gallery img",
	button: [4],
	insertImg: [".gallery", 2],
	endColor: "white",
	customTitle: "#single h1",
	category: "hcomic"
}, {
	name: "HENTAICELEB.COM",
	host: ["www.hentaiceleb.com"],
	reg: /^https?:\/\/www\.hentaiceleb\.com\/\w+\/\w+\/[^\.]+\.html$/i,
	imgs: ".gallery-thumbs a[data-src]",
	button: [4],
	insertImg: [".media-bg", 2],
	endColor: "white",
	customTitle: ".full-main-col h1",
	category: "hcomic"
}, {
	name: "BestPornComix",
	url: {
		h: "bestporncomix.com"
	},
	box: [".pswp-gallery", 2],
	imgs: ".pswp-gallery a",
	thums: ".pswp-gallery a img",
	button: [4],
	insertImg: [
		["box", 0, ".pswp-gallery"], 2
	],
	endColor: "white",
	customTitle: ".post-title",
	category: "hcomic"
}, {
	name: "Only The Best Hentai",
	url: {
		h: "onlythebesthentai.com"
	},
	box: [".manga-gallery-wrapper", 1],
	srcset: ".wp-block-gallery img",
	button: [4],
	insertImg: [
		["box", 0, ".manga-gallery-wrapper"], 2
	],
	customTitle: ".manga-title",
	category: "hcomic"
}, {
	name: "FSIComics",
	url: {
		h: "fsicomics.com"
	},
	imgs: ".wp-block-gallery img",
	customTitle: ".s-title",
	category: "hcomic"
}, {
	name: "XX COMIC",
	url: {
		h: "xx-comic.com",
		p: /^\/\d+\/\d+\/\d+\//
	},
	imgs: ".content img",
	button: [4],
	insertImg: [".content", 2],
	customTitle: ".single_title",
	category: "hcomic"
}, {
	name: "BRHENTAI",
	url: {
		h: ["brhentai.win"]
	},
	imgs: ".listaImagens img",
	button: [4],
	insertImg: [".listaImagens", 2],
	customTitle: "h1.post-titulo",
	category: "hcomic"
}, {
	name: "同人エロ漫画・エロ同人誌ならエロコミックハンター",
	host: ["ero-comic-hunter.net"],
	reg: /^https?:\/\/ero-comic-hunter\.net\/\d+\.html$/,
	imgs: "#single-more_wid~a[href*='/wp-content/uploads/']",
	customTitle: ".kijibox_title a",
	category: "hcomic"
}, {
	name: "二次萌エロ画像ブログ",
	url: {
		h: "moeimg.net",
		p: ".html"
	},
	imgs: ".box:not(.moeimg-ad) img",
	autoDownload: [0],
	next: ".nav-next a[rel=prev]",
	prev: ".nav-previous a[rel=next]",
	customTitle: "h1.title",
	category: "hcomic"
}, {
	name: "エロ画像が見たいんだ！",
	url: {
		h: "eromitai.com",
		p: "/archives/"
	},
	imgs: ".entry-content img",
	autoDownload: [0],
	next: "a.prev-post",
	prev: "a.next-post",
	customTitle: "h1.entry-title",
	category: "hcomic"
}, {
	name: "もぎたてエロ画像",
	url: {
		h: ["mogiero.com"]
	},
	imgs: ".entry-content p:has(br) img",
	autoDownload: [0],
	next: ".st-prev-link",
	prev: ".st-next-link",
	customTitle: "h1.entry-title",
	category: "hcomic"
}, {
	name: "EroinaSekai",
	url: {
		h: ["eroinasekai.com"],
		p: "/manga/"
	},
	box: [".entry-content .wp-block-image", 1],
	imgs: ".entry-content .wp-block-image img",
	button: [4],
	insertImg: [
		["box", 0, ".entry-content .wp-block-image"], 2
	],
	autoDownload: [0],
	next: ".nav-previous>a",
	prev: ".nav-next>a",
	customTitle: ".entry-title",
	category: "hcomic"
}, {
	name: "エロ漫画の艶",
	url: {
		h: ["eromanga-milf.com"],
		p: /\/\d+$/
	},
	box: [".content_subtit", 2],
	imgs: ".content_subtit~img,.content_subtit~p>img",
	button: [4],
	insertImg: [
		["box", 0, ".content_subtit~img,.content_subtit~p"], 2
	],
	next: ".nav-previous>a",
	prev: ".nav-next>a",
	customTitle: "h1.entry-title,h1.article-title",
	hide: "[id^=bnc_ad],[class^=bnc_ad]",
	category: "hcomic"
}, {
	name: "同人らんど",
	url: {
		h: ["doujinland.info"],
		p: "/blog-entry"
	},
	box: [".book_content", 1],
	imgs: ".book_content img",
	button: [4],
	insertImg: [
		["box", 0, ".book_content"], 2
	],
	next: "//a[text()='<<前の本へ']",
	prev: "//a[text()='次の本へ>>']",
	customTitle: "article h1",
	hide: "div[class^='ad_']",
	category: "hcomic"
}, {
	name: "同人らんど",
	url: {
		h: ["doujinland.info"],
		p: "/blog-entry"
	},
	box: [".book_content", 1],
	imgs: ".book_content img",
	button: [4],
	insertImg: [
		["box", 0, ".book_content"], 2
	],
	next: "//a[text()='<<前の本へ']",
	prev: "//a[text()='次の本へ>>']",
	customTitle: "article h1",
	hide: "div[class^='ad_']",
	category: "hcomic"
}, {
	name: "いたどう エロマンガ同人誌",
	url: {
		h: ["ita-do.com"],
		p: /\/\d+$/
	},
	box: [".singleBox p:has(img)", 1],
	imgs: ".singleBox p:has(img) img",
	button: [4],
	insertImg: [
		["box", 0, ".singleBox p:has(img)"], 2
	],
	next: "//a[text()='<<前の本へ']",
	prev: "//a[text()='次の本へ>>']",
	customTitle: "article h1",
	hide: "div[class^=ad],.aspect_03",
	category: "hcomic"
}, {
	name: "絶望漫画館",
	host: ["無料同人誌.com"],
	url: {
		t: "絶望漫画館"
	},
	srcset: ".single-post img",
	button: [4],
	insertImg: [".single-post", 2],
	next: {
		s: "a.prev",
		t: "前の記事"
	},
	prev: {
		s: "a.next",
		t: "次の記事"
	},
	customTitle: ".singlemain h1",
	hide: "[id^=bnc_ad],[class^=bnc_ad]",
	category: "hcomic"
}, {
	name: "俺のエロ本",
	url: {
		h: "oreno-erohon.com",
		p: "/public/",
		d: "pc"
	},
	srcset: ".entry-content img",
	button: [4],
	insertImg: [".entry-content", 2],
	autoDownload: [0],
	next: ".nav-prev a",
	prev: ".nav-next a",
	customTitle: ".entry-title",
	category: "hcomic"
}, {
	name: "俺のエロ本",
	url: {
		h: "oreno-erohon.com",
		p: "/public/",
		d: "m"
	},
	box: [".entry-content .wpfp-area", 1],
	srcset: ".entry-content img",
	button: [4],
	insertImg: [
		["box", 0, ".entry-content>div:not([class],[id])"], 2
	],
	autoDownload: [0],
	next: ".nav-previous a",
	prev: ".nav-next a",
	customTitle: ".article-title",
	hide: ".sp_head_box,.sp_footer,.sp_widget_box",
	category: "hcomic"
}, {
	name: "ひめぼん",
	url: {
		h: "himebon.blog",
		P: "/eromanga/"
	},
	box: [".entry-content>p:has(>a>img)", 1],
	srcset: ".entry-content>p>a:has(img)",
	button: [4],
	insertImg: [
		["box", 0, ".entry-content>p:has(>a>img)"], 2
	],
	customTitle: "h1.entry-title",
	category: "hcomic"
}, {
	name: "モモンガッ!!",
	url: {
		h: ["momon-ga.com"],
		p: "/mo"
	},
	imgs: "#post-hentai img",
	button: [4],
	insertImg: ["#post-hentai", 2],
	customTitle: "#post-data h1",
	hide: "div[style]:has(>div[id^='bnc_ad']),div[style]:has(>script[src*='.ad']),[id^=bnc_ad],[class^=bnc_ad]",
	category: "hcomic"
}, {
	name: "同人村",
	url: {
		h: "doumura.com",
		p: "/archives/"
	},
	imgs: ".entry-content img",
	button: [4],
	insertImg: [".entry-content", 2],
	customTitle: ".entry-title",
	category: "hcomic"
}, {
	name: "エロ漫画ズポポ",
	url: {
		h: ["news-edge.com"],
		p: /\/\d+\/$/
	},
	imgs: ".post-content img",
	button: [4],
	insertImg: [".post-content", 2],
	customTitle: ".post-title",
	hide: ".sp-only-ad,[id^=bnc_ad],[class^=bnc_ad]",
	category: "hcomic"
}, {
	name: "BOOK+18",
	url: {
		h: ["book18.fans"],
		p: /\/\d+\/$/
	},
	box: ["#post-hentai>img:first-of-type", 1],
	imgs: "#post-hentai>img",
	button: [4],
	insertImg: ["box", 2],
	insertImgAF: {
		remove: "#post-hentai>img"
	},
	customTitle: "#post-data h1",
	hide: "div[style]:has([id^=bnc_ad]),[id^=bnc_ad],[class^=bnc_ad]",
	category: "hcomic"
}, {
	name: "同人の森",
	url: {
		h: ["doujinnomori.com"],
		p: "/detail",
		s: "uuid="
	},
	box: [".scroll-sm", 2],
	imgs: ".scroll__list img",
	button: [4],
	insertImg: ["box", 2],
	customTitle: ".view h1",
	hide: ".ad_margin",
	category: "hcomic"
}, {
	name: "DHentai",
	url: {
		h: ["d-hentai.net"],
		p: "/comics/"
	},
	box: [".view__top", 2],
	imgs: ".view__content img,#reader img",
	button: [4],
	insertImg: ["box", 2],
	insertImgAF: {
		remove: ".view__bottom,#reader,.view__mode-toggle"
	},
	customTitle: ".view__title",
	category: "hcomic"
}, {
	name: "ふじょコミ！/801books",
	url: {
		h: ["fujokomi.com", "801books.com"]
	},
	box: ["#tab-more-content", 1],
	imgs: "#tab-more-content img",
	button: [4],
	insertImg: ["box", 2],
	insertImgAF: {
		remove: "#tab-more-content,[for='tab-more']"
	},
	customTitle: ".detail__title,h1.heading__main",
	category: "hcomic"
}, {
	name: "LoveCP Books",
	url: {
		h: ["lovecp-books.com"],
		p: "/detail/"
	},
	imgs: ".view-all img",
	button: [4],
	insertImg: [".view-all", 2],
	customTitle: "#main h1",
	category: "hcomic"
}, {
	name: "Boys Books",
	url: {
		h: ["boys-books.com"]
	},
	imgs: ".read+.content img",
	button: [4],
	insertImg: [".read+.content", 2],
	customTitle: "h1.comic__title",
	category: "hcomic"
}, {
	name: "PixHentai",
	url: {
		h: ["pixhentai.com"]
	},
	box: [".entry-content .gallery", 1],
	imgs: ".entry-content .gallery img",
	button: [4],
	insertImg: [
		["box", 0, ".entry-content .gallery"], 2
	],
	customTitle: ".single-post-title",
	category: "hcomic"
}, {
	name: "8 MUSES XXX",
	url: {
		h: ["8muses.xxx"],
		p: "/read/"
	},
	box: [".p-picture", 1],
	imgs: ".p-picture img",
	button: [4],
	insertImg: [
		["box", 2, ".p-picture"], 1
	],
	endColor: "white",
	category: "hcomic"
}, {
	name: "MULT34",
	url: {
		h: ["mult34.com"]
	},
	srcset: ".gallery img[srcset],.gallery img[data-src]",
	customTitle: ".entry-title",
	category: "hcomic"
}, {
	name: "X-Manga",
	url: {
		h: ["x-manga.net"]
	},
	imgs: ".wpb_content_element img",
	button: [4],
	insertImg: [".wpb_content_element:has(img)", 2],
	customTitle: ".entry-title",
	category: "hcomic"
}, {
	name: "FreeAdultComix",
	url: {
		h: ["freeadultcomix.com"]
	},
	srcset: ".foto img,.post-texto a:has(img[data-jg-srcset]),.post-texto img",
	endColor: "white",
	customTitle: ".post-conteudo h1",
	category: "hcomic"
}, {
	name: "H 次元",
	host: ["h-ciyuan.com"],
	reg: /^https?:\/\/h-ciyuan\.com\/\d+\/\d+\/.+\//,
	include: "a[data-fancybox],.rl-gallery-container a",
	imgs: "a[data-fancybox],.rl-gallery-container a",
	thums: "a[data-fancybox] img,.rl-gallery-container a img",
	button: [4],
	insertImg: [
		[".entry-content,.rl-gallery-container", 2], 2
	],
	next: ".nav-previous>a",
	prev: ".nav-next>a",
	customTitle: ".post-title",
	category: "hcomic"
}, {
	name: "Avbebe",
	host: ["avbebe.com"],
	link: "https://avbebe.com/archives/category/%e6%88%90%e4%ba%bah%e6%bc%ab%e7%95%ab",
	reg: /^https?:\/\/avbebe\.com\/archives\/\d+/,
	include: "//a[@rel='category tag' and text()='成人漫畫']",
	imgs: ".elementor-widget-container>p>img,.content-inner>p>img",
	button: [4],
	insertImg: [
		["//p[img]", 2, "//p[img]"], 2
	],
	customTitle: ".jeg_post_title",
	category: "hcomic"
}, {
	name: "H漫/禁漫岛",
	host: ["hman91.com", "jmd8.com"],
	url: {
		t: ["H漫", "禁漫岛"],
		p: ["/manga-read/", "/manga/"],
		ee: ".page-title"
	},
	imgs: ".img-wrap img",
	button: [4],
	insertImg: ["center:has(img)", 2],
	autoDownload: [0],
	next: "//a[text()='下一章'][@href]",
	prev: "//a[text()='上一章'][@href]",
	chapters: {
		url: "//a[text()='章节目录']",
		target: ".module-tab~.module-blocklist a"
	},
	customTitle: ["#main h1", "#main h2"],
	category: "hcomic"
}, {
	name: "漫畫大濕",
	host: ["mhdashi.com", "mhds7.com"],
	url: {
		t: "漫畫大濕",
		p: "/manhua/"
	},
	box: [".gm-read center:has(h2)", 2],
	imgs: ".gm-read>img,.img-wrap img",
	button: [4],
	insertImg: [
		["box", 0, ".gm-read>img,.img-wrap img"], 2
	],
	autoDownload: [0],
	next: "//a[text()='下一章']",
	prev: "//a[text()='上一章']",
	chapters: {
		url: "//a[text()='章節目錄']",
		target: ".title+.list a",
		sort: "r"
	},
	customTitle: ".gm-read h2",
	category: "hcomic"
}, {
	name: "韓漫射/绅士同人H漫",
	url: {
		h: ["h-webtoon.com", "h-doujinshi.xyz"]
	},
	init: "setTimeout(()=>{fn.gae('.g1-nav-single a').forEach(e=>{e.removeAttribute('target')})},2000)",
	imgs: ".g1-content-narrow p img",
	button: [4],
	insertImg: [".g1-content-narrow", 2],
	autoDownload: [0],
	next: "#content .g1-teaser-next",
	prev: "#content .g1-teaser-prev",
	customTitle: "h1.entry-title",
	hide: "#simple-banner,.touchy-wrapper,.touchy-wrapper~*:not([id^='Full'],[class^='Full'],[id^='pv-'],[class^='pv-'],[id^='pagetual'],[class^='pagetual'],#comicRead,#fab,*[class^=fancybox]),.code-block,#secondary",
	category: "hcomic"
}, {
	name: "NyaHentai",
	url: {
		h: ["nyahentai.one", "shikotch.in", "doujinantena.top"],
		p: ["/re", "/comic/"]
	},
	imgs: "#post-comic img",
	button: [4],
	insertImg: ["#post-comic", 2],
	customTitle: "#post-data h1",
	hide: "[id*='_ad_'],div:has(>iframe),[id^=bnc_ad],[class^=bnc_ad],[class*='-ads-']",
	category: "hcomic"
}, {
	name: "HentaiPill",
	url: {
		h: ["hentaipill.com"],
		p: "/gallery/g"
	},
	imgs: ".reading-pages-content>img",
	button: [4],
	insertImg: [".reading-pages-content", 2],
	customTitle: ".reading-page-header>h1",
	category: "hcomic"
}, {
	name: "PORN-COMIX.com",
	url: {
		h: "porn-comix.com",
		p: "/comics"
	},
	box: [".list_comic_book_pages", 1],
	imgs: ".list_comic_book_pages img",
	button: [4],
	insertImg: [
		["box", 0, ".list_comic_book_pages"], 2
	],
	customTitle: ".comic_information h1",
	category: "hcomic"
}, {
	name: "porncomicsworld.com",
	url: {
		h: ["porncomicsworld.com", "bonsporn.com", "sex-comixxx.com", "flash-porno.com", "porno-multiki.com"],
		p: "/comics"
	},
	box: ["#block-image-slide", 2],
	imgs: "#block-comix-grid img,#block-image-slide img",
	button: [4],
	insertImg: [
		["box", 0, "ul:has(#block-comix-grid),#block-image-slide"], 2
	],
	customTitle: "#block-comix-grid h1",
	category: "hcomic"
}, {
	name: "хентай манга",
	host: ["a1.nude-moon.mom"],
	url: {
		e: "//div[text()='хентай манга']",
		p: "/online/"
	},
	imgs: ".page__player img",
	button: [4],
	insertImg: [".page__player", 2],
	customTitle: ".page__main h1",
	category: "hcomic"
}, {
	name: "ManhwaLike",
	url: {
		h: ["manhwalike.com"],
		p: "-chapter-"
	},
	imgs: ".page-chapter>img",
	button: [4],
	insertImg: [".chapter-content", 2],
	autoDownload: [0],
	next: "a[title='Next chapter']:not(.disabled)",
	prev: "a[title='Previous chapter']:not(.disabled)",
	chapters: {
		target: "#chap-list a",
		sort: "r"
	},
	customTitle: ["[itemprop=itemListElement]", -2, -1],
	category: "hcomic"
}, {
	name: "KuroNeko",
	url: {
		h: ["mimihentai.net"],
		p: "/ch"
	},
	imgs: ".text-center>img:not([alt=loading])",
	button: [4],
	insertImg: [".text-center", 2],
	autoDownload: [0],
	next: "#btn-next",
	prev: "#btn-prev",
	chapters: {
		target: "#chapter-selector>option",
		sort: "r"
	},
	customTitle: [".navbar-wrap+div *", 2, 1],
	category: "hcomic"
}, {
	name: "HentaiThai",
	url: {
		h: "hentaithai.com"
	},
	imgs: "#part-image img",
	button: [4],
	insertImg: ["#part-image", 2],
	customTitle: "#doujin-detail h1",
	category: "hcomic"
}, {
	name: "เทพโดจิน",
	url: {
		h: "lnwdoujin.com",
		e: "#comic-reader-zone"
	},
	imgs: () => Object.values(JSON.parse(document.querySelector("#comic-reader-zone").getAttribute("img-code"))).map(e => {
		if (e?.sizes?.full?.includes("hentaithai")) {
			return "https://lnwdoujin.com/showimg.php?url=" + e.sizes.full
		}
		return e?.sizes?.full
	}),
	button: [4],
	insertImg: [".entry-content", 2],
	customTitle: "#main h1",
	category: "hcomic"
}, {
	name: "H漫画",
	host: ["a.123548.xyz"],
	url: {
		e: "//div[@class='logo']/a[text()='H漫画']",
		p: "/e/action/ShowInfo.php"
	},
	imgs: ".entry img",
	button: [4],
	insertImg: [".entry", 1],
	autoDownload: [0],
	next: "//p[contains(text(),'上一')]/a",
	prev: "//p[contains(text(),'下一')]/a",
	customTitle: ".contitle",
	category: "hcomic"
}, {
	name: "JComic",
	host: ["jcomic.net"],
	reg: /^https?:\/\/jcomic\.net\/page\/[^\/]+$/,
	imgs: ".comic-view,.comic-thumb",
	button: [4],
	insertImg: ["//div[img[@class='img-responsive comic-thumb']]", 2],
	customTitle: "//ol/li[2]/a",
	category: "hcomic"
}, {
	name: "JComic",
	host: ["jcomic.net"],
	reg: /^https?:\/\/jcomic\.net\/page\/[^\/]+\/[0-9\.]+$/,
	imgs: ".comic-view,.comic-thumb",
	button: [4],
	insertImg: ["//div[img[@class='img-responsive comic-thumb']]", 2],
	next: "//a[button[text()='下一章']]",
	prev: "//a[button[text()='上一章']]",
	customTitle: ["//ol/li[2]/a", "//ol/li[3]"],
	category: "hcomic"
}, {
	name: "91禁漫",
	host: ["www.91jinman.com"],
	reg: /^https?:\/\/www\.91jinman\.com\/\d+\.html/,
	imgs: ".wp-posts-content img",
	button: [4],
	insertImg: [".wp-posts-content", 2],
	autoDownload: [0],
	next: "//a[p[text()='上一篇']]",
	prev: "//a[p[text()='下一篇']]",
	customTitle: ".article-title",
	css: ".wp-posts-content{max-height:unset!important}",
	category: "hcomic"
}, {
	name: "A漫/大人漫画/肉漫屋/小鸟禁漫/龙禁漫",
	host: ["aman8.org", "drmh2.com", "rman8.com", "xiaoniao6.org", "xiaoniao2.xyz", "long91.com", "smtt6.com"],
	url: {
		t: ["A漫", "大人漫画", "肉漫屋", "小鸟禁漫", "龙禁漫", "色漫天堂"],
		p: ["/manhuaview/", "/comics-reading/", "/readbooks/", "/mg/", "/manhua/", "man-hua"]
	},
	imgs: ".img-wrap img,center:has(>div>img) img",
	button: [4],
	insertImg: ["center:has(img)", 2],
	autoDownload: [0],
	next: "//a[text()='下一章']",
	prev: "//a[text()='上一章']",
	chapters: {
		url: "//a[text()='章节目录']",
		target: "#hl-plays-list a,.module-play-list-link"
	},
	customTitle: ["h1", "h2"],
	category: "hcomic"
}, {
	name: "韩漫网",
	host: ["www.hanmanwang.com", "hanmanwang.com"],
	url: {
		t: "韩漫网",
		p: /^\/hanman-\d+\/\d+\.html$/
	},
	imgs: ".module img",
	button: [4],
	insertImg: [".module", 2],
	autoDownload: [0],
	next: "//a[text()='下一章'][starts-with(@href,'/')]",
	prev: "//a[text()='上一章'][starts-with(@href,'/')]",
	chapters: {
		url: "//a[text()='详情']",
		target: ".module-play-list-link"
	},
	customTitle: ["nav div>div", 1, 2],
	category: "hcomic"
}, {
	name: "漫香阁",
	host: ["xn--wgv69rba1382b.com", "韩漫日漫.com"],
	url: {
		t: "漫香阁",
		p: /^\/content-[\w-]+\.html$/
	},
	imgs: "#contentimg img",
	button: [4],
	insertImg: ["#contentimg", 2],
	customTitle: ".services-desc",
	category: "hcomic"
}, {
	name: "亲亲漫画",
	host: ["m.qinqinmanhua.xyz"],
	reg: /^https?:\/\/m\.qinqinmanhua\.xyz\/view\/\d+\.html/,
	imgs: ".showimg img",
	autoDownload: [0],
	next: ".BtnBox>.next[href*=view]",
	prev: ".BtnBox>.prev[href*=view]",
	customTitle: () => document.title.match(/《(.+)》/)[1],
	category: "hcomic"
}, {
	name: "污漫天堂",
	host: ["wumtt.com"],
	url: {
		e: ".logo>a[title='污漫天堂']",
		p: "/mangaread/"
	},
	imgs: ".img-wrap img",
	button: [4],
	insertImg: ["center:has(img)", 2],
	autoDownload: [0],
	next: "//a[text()='下一章']",
	prev: "//a[text()='上一章']",
	chapters: {
		url: "//a[text()='章节目录']",
		target: ".module-play-list-link"
	},
	customTitle: [".content h1", ".content h2"],
	category: "hcomic"
}, {
	name: "VisorManga",
	url: {
		h: ["visormanga.com"],
		p: "/leer/"
	},
	imgs: "#image-alls img",
	button: [4],
	insertImg: ["#image-alls", 2],
	autoDownload: [0],
	next: ".menu-separate>.right>a",
	prev: ".menu-separate>.left>a",
	chapters: {
		url: ".menu-separate>.main>a",
		target: ".ul-manga-chapter a",
		sort: "r"
	},
	customTitle: ".chapter-h1",
	category: "comic"
}, {
	name: "KuraManga",
	url: {
		h: ["kuramanga.com"],
		p: "/chapter-"
	},
	imgs: "#chapterImages img",
	button: [4],
	insertImg: ["#chapterImages", 2],
	autoDownload: [0],
	next: "#nextTop[href]",
	prev: "#prevTop[href]",
	chapters: {
		target: "#chapterDDMenu>a",
		sort: "r"
	},
	customTitle: [".breadcrumbs span", -2, -1],
	hide: ".chapter-exo",
	category: "comic"
}, {
	name: "Guru Komik",
	url: {
		h: ["gurukomiklive.blogspot.com"],
		p: "/chapter-"
	},
	imgs: "#readarea>img",
	button: [4],
	insertImg: ["#readarea", 2],
	autoDownload: [0],
	next: "#nextjs>a",
	prev: "#prevjs>a",
	chapters: {
		node: ".select-chapter",
		target: "option[value^=http]",
		sort: "r"
	},
	customTitle: ".judul-chapter>h1",
	category: "comic"
}, {
	name: "Shueisha TV",
	url: {
		h: "mangaplus.shueisha.tv",
		p: "-chap-"
	},
	imgs: ".story-see-content img",
	button: [4],
	insertImg: [".story-see-content", 2],
	autoDownload: [0],
	next: ".btn-info:has(>.fa-arrow-right)",
	prev: ".btn-info:has(>.fa-arrow-left)",
	chapters: {
		target: ".selectEpisode>option",
		sort: "r"
	},
	customTitle: [".breadcrumb>li", -2, -1],
	category: "comic"
}, {
	name: "TopTruyen/TruyenTranhTuan",
	url: {
		h: ["toptruyen.co", "truyentranhtuan.me"],
		p: "/chapter-"
	},
	imgs: ".chapter-image>img",
	button: [4],
	insertImg: [".chapter-content", 2],
	autoDownload: [0],
	next: "//a[@class='chapter-list-item active']/preceding-sibling::a[1]",
	prev: ".active+a",
	chapters: {
		target: ".chapter-list>a",
		sort: "r"
	},
	customTitle: [".last", ".current-chapter"],
	category: "comic"
}, {
	name: "Falco",
	url: {
		h: "falcoscan.net",
		p: "/capitulo"
	},
	imgs: ".img-blade img",
	button: [4],
	insertImg: [".img-blade", 2],
	autoDownload: [0],
	next: "#front-read",
	prev: "#back-read",
	chapters: {
		target: ".blade-menu a",
		sort: "r"
	},
	customTitle: [".page-content h1", ".page-content h6"],
	category: "comic"
}, {
	name: "ToonDex",
	url: {
		h: "toondex.co",
		p: "/chapter-"
	},
	box: [".flex-col:has(>img[id^=row])", 1],
	imgs: ".flex-col>img[id^=row]",
	button: [4],
	insertImg: [
		["box", 0, ".flex-col>img[id^=row]"], 2
	],
	autoDownload: [0],
	next: "//a[span[text()='Next']]",
	prev: "//a[span[text()='Prev']]",
	chapters: {
		node: ".block>select",
		target: "option",
		sort: "r"
	},
	customTitle: ".container h1",
	category: "hcomic"
}, {
	name: "MegaHentai",
	url: {
		h: "megahentai.biz",
		p: "-capitulo-"
	},
	imgs: "#content.cap>img",
	button: [4],
	insertImg: ["#content.cap", 2],
	autoDownload: [0],
	next: "a:has(.icon-chevron-right)",
	prev: "a:has(.icon-chevron-left)",
	chapters: {
		target: "#select_lista_caps>option"
	},
	customTitle: "#h1_capitulo",
	category: "hcomic"
}, {
	name: "OpenHentai",
	url: {
		h: ["openhentai.org"],
		p: "/mangas/"
	},
	imgs: "#lightgallery>.om-show-page",
	customTitle: ".om-show-title",
	category: "hcomic"
}, {
	name: "SnakeComix",
	url: {
		h: "snakecomix.com",
		p: "comic"
	},
	box: ["#reader-container", 2],
	imgs: ".page-wrapper[data-page] img",
	button: [4],
	insertImg: ["box", 2],
	insertImgAF: {
		remove: "#reader-container,div:has(>div>#btn-mode-vertical),#floating-page-counter"
	},
	customTitle: "h1",
	category: "hcomic"
}, {
	name: "2HENTAI",
	url: {
		h: ["2hentai.com"],
		p: "/read/"
	},
	box: ["[data-reader-viewer]", 2],
	srcset: ".reader-page>img",
	button: [4],
	insertImg: ["box", 2],
	insertImgAF: {
		remove: "[data-reader-viewer]"
	},
	customTitle: "nav>span:last-of-type",
	category: "hcomic"
}, {
	name: "TCB Scans",
	url: {
		h: "tcbonepiecechapters.com",
		p: "-chapter-"
	},
	box: [".flex-col>picture", 1],
	imgs: ".flex-col>picture>img",
	button: [4],
	insertImg: [
		["box", 0, ".flex-col>picture"], 2
	],
	autoDownload: [0],
	next: "//a[contains(text(),'Next')]",
	prev: "//a[contains(text(),'Prev')]",
	chapters: {
		url: "//a[text()='View All Chapters']",
		target: "//div[text()='List of Chapters']/following-sibling::a",
		cb: (t, url) => ({
			text: t.includes("Chapter") ? t.slice(t.indexOf("Chapter")) : t,
			url: url
		}),
		sort: "r"
	},
	customTitle: "main h1",
	hide: ".sticky-footer-simple,.half-page-ad-container",
	category: "comic"
}, {
	name: "OkuToon",
	host: ["okutoon.net"],
	url: {
		n: "OkuToon",
		p: "/bolum-"
	},
	imgs: ".reader-page",
	button: [4],
	insertImg: ["#readerPages", 2],
	autoDownload: [0],
	next: "a:has(.lucide-chevron-right)",
	prev: "a:has(.lucide-chevron-left)",
	chapters: {
		target: ".reader-chapter-list-items>a",
		textNode: ".reader-chapter-list-title"
	},
	customTitle: [".reader-breadcrumb-title", ".reader-breadcrumb-chapter"],
	category: "comic"
}, {
	name: "Adonis Fansub Manga",
	host: ["manga.adonisfansub.com"],
	url: {
		n: "Adonis Fansub Manga",
		p: "-bolum-"
	},
	box: [".am-pages", 1],
	imgs: ".am-page>img",
	button: [4],
	insertImg: ["box", 2],
	insertImgAF: {
		hide: ".am-pages,.am-single-pager,.am-reader-bar__page"
	},
	autoDownload: [0],
	next: ".am-reader-dock>a[rel=next]",
	prev: ".am-reader-dock>a[rel=prev]",
	chapters: {
		target: "#am-ch-select-top>option",
		sort: "r"
	},
	customTitle: [".am-reader-bar__series", ".am-reader-bar__chapter"],
	category: "comic"
}, {
	name: "DASSOU SCAN",
	url: {
		h: ["dassouscan.com"],
		p: "/chapitre-"
	},
	imgs: ".dsc-chapter-auto-strip img",
	button: [4],
	insertImg: [".dsc-chapter-auto-strip", 2],
	autoDownload: [0],
	next: "a[data-dsc-nav=next]",
	prev: "a[data-dsc-nav=prev]",
	chapters: {
		target: "#dsc-reader-chapter-select>option"
	},
	customTitle: [".dsc-chapter-nav>a:first-child", ".dsc-chapter-title"],
	category: "comic"
}, {
	name: "Manga Multi",
	url: {
		h: ["www.mangamulti.com", "theexiledheavyknight.com"],
		p: ["-cha", "-capitulo-", "-bolum-", "-глава-", "-chapter-"]
	},
	box: [".wp-block-image", 1],
	imgs: ".wp-block-image img",
	button: [4],
	insertImg: [
		["box", 0, ".wp-block-image"], 2
	],
	autoDownload: [0],
	next: ".nav-next a",
	prev: ".nav-previous a",
	customTitle: ".entry-title,.single-title",
	category: "comic"
}, {
	name: "FreeManhwa",
	url: {
		h: ["freemanhwa.net"],
		p: "-chapter-"
	},
	imgs: ".wp-block-image img",
	autoDownload: [0],
	next: "a[aria-label='Next chapter']",
	prev: "a[aria-label='Previous chapter']",
	chapters: {
		taget: "#crn-dropdown a",
		textNode: "span",
		sort: "r"
	},
	customTitle: [".crn-title", ".crn-chapter-num"],
	category: "comic"
}, {
	name: "色情漫",
	url: {
		h: ["seqingman.com"],
		p: "/series/"
	},
	box: ["#ch_img_container", 1, 1080],
	imgs: "#ch_img_container img",
	button: [4],
	insertImg: [
		["box", 0, "#ch_img_container"], 2
	],
	autoDownload: [0],
	next: "a.ch-next-btn",
	prev: "a.ch-prev-btn",
	chapters: {
		url: ".chnav-btn-back",
		target: "#chapterlist a",
		sort: "r"
	},
	customTitle: ".entry-title",
	category: "comic"
}, {
	name: "ZeurelScan",
	url: {
		h: "www.zeurelscan.com",
		p: "/read/"
	},
	imgs: ".reader>img",
	button: [4, 3],
	insertImg: [".reader", 2],
	autoDownload: [0],
	next: "//a[contains(text(),'successivo')]",
	prev: "//a[contains(text(),'precedente')]",
	chapters: {
		url: "//a[contains(text(),'Lista capitoli')]",
		target: ".chapter[data-serie] a",
		textNode: "firstText",
		sort: "r"
	},
	category: "comic"
}, {
	name: "Catoons",
	url: {
		h: ["newcat1.xyz"],
		p: /\/\d+$/
	},
	imgs: ".flex-col>.w-full>img",
	autoDownload: [0],
	next: "a:has(>.lucide-chevron-right)",
	prev: "a:has(>.lucide-chevron-left)",
	chapters: {
		url: ".min-h-screen a:has(.lucide-arrow-left)",
		mode: "f0",
		target: "div:has(>h3)~a",
		textNode: "h4",
		sort: "r"
	},
	customTitle: ["h1", "h1+p"],
	category: "comic"
}, {
	name: "ZipComic.com",
	url: {
		h: "www.zipcomic.com",
		e: ".block-content:has(#images)"
	},
	imgs: "#images img",
	button: [4],
	insertImg: [".block-content:has(#images)", 2],
	autoDownload: [0],
	next: "a:has(>.fa-angle-double-right)",
	prev: "a:has(>.fa-angle-double-left)",
	chapters: {
		node: ".page-nav",
		target: "option"
	},
	customTitle: ".block-content h1",
	category: "comic"
}, {
	name: "Asura Scans",
	url: {
		h: ["comicasura.net"],
		p: "/chapter-"
	},
	imgs: "div:has(>.w-full.mx-auto.center) img",
	button: [4],
	insertImg: ["div:has(>.w-full.mx-auto.center)", 2],
	endColor: "white",
	autoDownload: [0],
	next: "//a[div[div[text()='Next']]][@rel='next']",
	prev: "//a[div[div[text()='Prev']]][@rel='prev']",
	chapters: {
		node: ".chapter-choose",
		target: "option",
		sort: "r"
	},
	customTitle: [".flex.items-center>a:has(>div[class^=hover])", -2, -1],
	category: "comic"
}, {
	name: "MaidMangaID",
	url: {
		h: ["www.maid.my.id", "shirodoujin.com", "mangapoi.info", "mangapoi.asia", "mangapoi.cloud", "manga-sugoi.com"]
	},
	box: [".reader-area", 1],
	imgs: ".reader-area img",
	button: [4],
	insertImg: ["box", 2],
	insertImgAF: {
		hide: ".reader-area"
	},
	autoDownload: [0],
	next: ".navigation a[rel=next]",
	prev: ".navigation a[rel=prev]",
	chapters: {
		target: "#chxlistz a"
	},
	customTitle: [".title>a", ".chapter"],
	hide: ".header:has(br),.ads",
	category: "comic"
}, {
	name: "มังงะวาย",
	host: ["www.มังงะวาย.com"],
	url: {
		n: "^มังงะวาย.com"
	},
	box: [".reader-area", 1],
	imgs: ".reader-area img",
	button: [4],
	insertImg: ["box", 2],
	insertImgAF: {
		hide: ".reader-area"
	},
	autoDownload: [0],
	next: ".nav-chapter a[rel=next]",
	prev: ".nav-chapter a[rel=prev]",
	chapters: {
		target: "#chxlistz a",
		cb: (t, url, a) => ({
			text: `ตอนที่ ${a.previousElementSibling.textContent}`,
			url
		})
	},
	customTitle: ".title-chapter",
	hide: ".ads",
	fancybox: {
		blacklist: 1
	},
	category: "comic"
}, {
	name: "Sektekomik/Komikzoid/Neumanga",
	host: ["sektekomik.id", "komikzoid.id", "neumanga.id", "01.sektekomik.id", "01.komikzoid.id", "01.neumanga.id"],
	url: {
		t: ["Sektekomik", "Komikzoid", "Neumanga"]
	},
	update: "/manga?sort=updated",
	clearLoop: true,
	imgs: ".read-img>img",
	button: [4],
	insertImg: [".read-img", 2],
	autoDownload: [0],
	next: ".text-right a.nav-chap",
	prev: ".text-left a.nav-chap",
	chapters: {
		url: ".breadcrumb__links a",
		urlIndex: -1,
		target: "#chapterList a",
		sort: "r"
	},
	customTitle: [".breadcrumb__links>a:last-of-type", ".breadcrumb__links>span:last-of-type"],
	category: "comic"
}, {
	name: "BacaKomik",
	url: {
		h: ["bacakomik.my"],
		p: "-chapter-"
	},
	imgs: "#anjay_ini_id_kh>img",
	button: [4],
	insertImg: ["#anjay_ini_id_kh", 2],
	autoDownload: [0],
	next: ".nextprev>a[rel=next]",
	prev: ".nextprev>a[rel=prev]",
	chapters: {
		url: ".nextprev>a:has(>.daftarch)",
		target: "#chapter_list a:has(chapter)",
		sort: "r"
	},
	customTitle: ".entry-title",
	fancybox: {
		blacklist: 1
	},
	category: "comic"
}, {
	name: "KomikIndo",
	host: ["komikindo.ch"],
	url: {
		t: "KomikIndo",
		p: "-chapter-"
	},
	imgs: "#chimg-auh>img",
	button: [4],
	insertImg: ["#chimg-auh", 2],
	endColor: "white",
	autoDownload: [0],
	next: ".nextprev>a[rel=next]",
	prev: ".nextprev>a[rel=prev]",
	chapters: {
		url: ".nextprev>a:has(.daftarch)",
		target: "#chapter_list a:has(chapter)",
		sort: "r"
	},
	customTitle: ".entry-title",
	hide: ".gulai_asam_manis",
	category: "comic"
}, {
	name: "Lorangeteam",
	host: ["lorangeteam.art"],
	url: {
		t: "Lorangeteam",
		p: "/chuong/"
	},
	imgs: ".space-y-2 img",
	button: [4],
	insertImg: [".space-y-2", 2],
	autoDownload: [0],
	next: "//a[contains(text(),'Next')]",
	prev: "//a[contains(text(),'Previous')]",
	chapters: {
		url: "//a[contains(text(),'Chapters')]",
		target: "h2+div>a",
		textNode: "span",
		sort: "r"
	},
	customTitle: ["main h1", "main h2"],
	category: "comic"
}, {
	name: "MangaMAC",
	url: {
		h: "mangamac.com",
		p: "/oku/"
	},
	imgs: ".reader-page>img",
	button: [4],
	insertImg: [".pages-container", 2],
	autoDownload: [0],
	next: ".chapter-nav>a:has(.fa-chevron-right)",
	prev: ".chapter-nav>a:has(.fa-chevron-left)",
	chapters: {
		target: ".chapter-select>option",
		cb: (t, u, o) => ({
			text: o.text,
			url: `/oku/${o.value.replace("-bolum-","/bolum-")}`
		})
	},
	customTitle: [".chapter-title>h1>a", ".chapter-title>p"],
	category: "comic"
}, {
	name: "Komiku",
	url: {
		lang: "id-ID",
		h: ["komiku.org"],
		p: "-chapter-"
	},
	imgs: "#Baca_Komik>img",
	esrc: ["/asset/"],
	button: [4],
	insertImg: ["#Baca_Komik", 2],
	autoDownload: [0],
	next: "a[aria-label=Next]",
	prev: "a[aria-label=Prev]",
	chapters: {
		url: "a[aria-label=List]",
		target: "#Daftar_Chapter tr[itemtype] a",
		sort: "r"
	},
	customTitle: "#main h1",
	category: "comic"
}, {
	name: "Kingsmanga",
	url: {
		h: "www.kingsmanga.net"
	},
	imgs: ".post-content img",
	button: [4],
	insertImg: [".post-content", 2],
	autoDownload: [0],
	next: ".reader-content a[rel=next]",
	prev: ".reader-content a[rel=prev]",
	chapters: {
		url: "#breadcrumbs a",
		urlIndex: 2,
		target: ".table-bordered a",
		cb: (t, u) => ({
			text: t.trim().match(/[\d\.]+$/)[0],
			url: u
		}),
		sort: "r"
	},
	customTitle: "h1.entry-title",
	category: "comic"
}, {
	name: "The Manga",
	url: {
		h: ["themanga.site"],
		p: "/chapter/"
	},
	imgs: "#page-wrap>.page-img",
	button: [4],
	insertImg: ["#page-wrap", 2],
	autoDownload: [0],
	next: ".chapter-bottom-nav a:has(path[d^='M9'])",
	prev: ".chapter-bottom-nav a:has(path[d^='M14'])",
	chapters: {
		target: ".chapter-list-body>a"
	},
	customTitle: [".nav-title-main", ".nav-title-sub"],
	category: "comic"
}, {
	name: "Webtooni",
	host: ["webtooni.net"],
	url: {
		t: "Webtooni",
		p: "/episode"
	},
	box: ["#comicContent", 1, 800],
	imgs: "#comicContent img",
	button: [4, 2],
	insertImg: [
		["box", 0, "#comicContent"], 2
	],
	autoDownload: [0],
	next: "a:has(>img[alt=next]):not([href='#'])",
	prev: "a:has(>img[alt=prev]):not([href='#'])",
	chapters: {
		target: ".read_episode a",
		cb: (t, url, a) => ({
			text: a.nextElementSibling.innerText,
			url: url
		})
	},
	customTitle: [".subj_stit", ".subj_tit"],
	category: "comic"
}, {
	name: "LelscanFR",
	url: {
		h: ["www.lelscanfr.com", "lelscanfr.com"],
		p: "/manga/"
	},
	imgs: "#chapter-container>img",
	button: [4, 2],
	insertImg: ["#chapter-container", 2],
	autoDownload: [0],
	next: "//a[button[span[text()='Suivant']]][@href]",
	prev: "//a[button[span[text()='Précédent']]][@href]",
	chapters: {
		url: "main h2+span>a",
		target: "#chapters-list>a",
		textNode: "span",
		sort: "r"
	},
	customTitle: "main h2",
	hide: "#anime-welcome-popup,div:has(>#close-ad)",
	category: "comic"
}, {
	name: "KageAni",
	url: {
		h: ["kageani.com"],
		p: "/view/"
	},
	imgs: "#waterfall-view img",
	autoDownload: [0],
	next: "a[title$=siguiente]",
	prev: "a[title$=anterior]",
	chapters: {
		target: ".chapter-grid>a",
		textNode: "h3"
	},
	customTitle: ".nav-title",
	category: "comic"
}, {
	name: "Lector manga",
	url: {
		h: ["lector-mangas.lat"],
		p: "/capitulo-"
	},
	imgs: ".reader-pages img",
	button: [4],
	insertImg: [".reader-pages", 2],
	autoDownload: [0],
	next: "//a[span[text()='Siguiente']]",
	prev: "//a[span[text()='Anterior']]",
	chapters: {
		url: ".seo-cap-cta-link",
		target: "#chapters-list a",
		textNode: ".justify-space-between",
		sort: "r"
	},
	customTitle: [".inline-block>span", 0, 1],
	hide: ".lc-tira",
	category: "comic"
}, {
	name: "HentaiBox",
	host: ["hentaibox.top"],
	url: {
		t: "HentaiBox",
		p: "/chuong"
	},
	imgs: ".reader img",
	button: [4],
	insertImg: [".reader", 2],
	autoDownload: [0],
	next: "a[data-next]",
	prev: "a[data-prev]",
	chapters: {
		target: ".chapters a",
		textNode: ".ch-name",
		sort: "r"
	},
	customTitle: [".reader-title", ".reader-sub"],
	category: "hcomic"
}, {
	name: "Sakura Manga",
	url: {
		h: ["sakuramaga.com", "mangasakura.com"],
		p: "-"
	},
	box: ["#nav-single~p", 1],
	imgs: "#nav-single~p img",
	button: [4, 4],
	insertImg: [
		["box", 0, "#nav-single~p"], 2
	],
	autoDownload: [0],
	next: ".nav-next>a",
	prev: ".nav-previous>a",
	chapters: {
		url: ".custom-breadcrumb>a:nth-of-type(2)",
		target: ".chap-list>a",
		sort: "r"
	},
	customTitle: ".entry-title",
	category: "comic"
}, {
	name: "MangaCherri",
	url: {
		h: "mangacherri.com"
	},
	imgs: ".cherri-reader-page>img",
	button: [4],
	insertImg: [".reader", 2],
	autoDownload: [0],
	next: "a[data-direct-link-action=next]",
	prev: "a[data-direct-link-action=previous]",
	chapters: {
		target: "[data-direct-link-action=reader_selection]>option",
		sort: "r"
	},
	customTitle: [".cherri-reader-intro span", ".cherri-reader-intro h1"],
	category: "comic"
}, {
	name: "Luminare Translations",
	url: {
		h: ["luminaretranslations.com"],
		p: "/chapter"
	},
	imgs: ".r-pages img",
	capture: true,
	autoDownload: [0],
	next: "a.r-card[rel=next]",
	prev: "a.r-card[rel=prev]",
	chapters: {
		target: ".r-vol-list>a",
		textNode: "span"
	},
	customTitle: [".ellipsis", 0, 1],
	category: "comic"
}, {
	name: "BBATOTO",
	h: ["bbato.com", "bato1.com", "bato1.co.uk", "xbato.co.uk"],
	url: {
		t: "BATO",
		p: "/read/"
	},
	home: "/home",
	box: [".pages", 1, 1280],
	imgs: ".pages img:not([alt=dramatv])",
	button: [4],
	insertImg: [
		["box", 0, ".pages"], 2
	],
	autoDownload: [0],
	next: ".mt-reader-nav-btns>a:has(.fa-chevron-right),a.btn-next",
	prev: ".mt-reader-nav-btns>a:has(.fa-chevron-left),a.btn-prev",
	chapters: {
		target: "#chapter-dropdown>option[value^=http]",
		sort: "r"
	},
	customTitle: [".mt-reader-series,.breadcrumb-bar>a:last-of-type", ".mt-reader-chap,.breadcrumb-bar>span:last-of-type"],
	category: "comic"
}, {
	name: "Ai Art Lookbook",
	url: {
		h: ["aiartlookbook.com"]
	},
	srcset: ".post-single-content img",
	customTitle: ".single-title",
	category: "nsfw2"
}, {
	name: "Mangastash",
	url: {
		h: "mangastash.org",
		p: "/chapter-"
	},
	imgs: "#reader-pages>.reader-page[data-page] img",
	button: [4],
	insertImg: ["#reader-pages", 2],
	next: "a[aria-label^=Next]",
	prev: "a[aria-label^=Previous]",
	chapters: {
		target: "#rd-sheet-list a",
		sort: "r"
	},
	customTitle: ".rd-sr-only",
	category: "comic"
}, {
	name: "Aqua Manga",
	url: {
		h: ["aquamanga.io"],
		p: "/chapter"
	},
	imgs: ".wp-manga-chapter-img",
	autoDownload: [0],
	next: "a#aqua-next-btn",
	prev: "a#aqua-prev-btn",
	chapters: {
		wait: ["#aqua-chapter-panel-list a"],
		textNode: "b",
		sort: "r"
	},
	customTitle: [".aqr-top__text>small", ".aqr-top__text>b"],
	category: "hcomic"
}, {
	name: "MangaBolt",
	url: {
		h: ["mangabolt.com"],
		p: "/chapters/"
	},
	box: [".reader-viewport", 1],
	imgs: "[data-page-id]>img",
	button: [4],
	insertImg: ["box", 2],
	insertImgAF: {
		hide: ".reader-viewport,.reader-navigation>.reader-page-controls"
	},
	autoDownload: [0],
	next: ".reader-footer-navigation a[rel=next]",
	prev: ".reader-footer-navigation a[rel=prev]",
	chapters: {
		target: "#reader-chapter-select>option"
	},
	customTitle: [".breadcrumbs a,.breadcrumbs span", -2, -1],
	hide: ".ad-slot",
	category: "comic"
}, {
	name: "MangaMikan",
	url: {
		h: ["mangamikan.com"],
		p: "/read/"
	},
	imgs: ".rpage>img",
	autoDownload: [0],
	next: "a[data-next-chapter]",
	prev: "a[data-direct-link-action=previous]",
	chapters: {
		target: ".chapterpick>a",
		sort: "r"
	},
	customTitle: [".rbar__title>strong", ".rbar__title>span"],
	hide: ".ad-slot",
	category: "comic"
}, {
	name: "ReadManhwas",
	url: {
		h: ["readmanhwas.com"],
		p: "/read/"
	},
	box: ["#chapter-reader", 1],
	imgs: "[data-reader-page]>img",
	button: [4],
	insertImg: ["box", 2],
	insertImgAF: {
		hide: "#chapter-reader,.reader-command__status,.reader-page-rail"
	},
	autoDownload: [0],
	next: "a[data-direct-link-action=next]",
	prev: "a[data-direct-link-action=previous]",
	chapters: {
		target: "select[data-direct-link-action=reader_selection]>option",
		sort: "r"
	},
	customTitle: [".reader-command__back+span>strong", ".reader-command__back+span>b"],
	category: "comic"
}, {
	name: "BerriPix",
	url: {
		h: ["berripix.com"],
		p: "/read/"
	},
	box: [".reader-pages", 1],
	imgs: "[data-reader-page]>img",
	button: [4],
	insertImg: ["box", 2],
	insertImgAF: {
		hide: ".reader-pages,.reader-page-rail"
	},
	autoDownload: [0],
	next: "a[data-direct-link-action=next]",
	prev: "a[data-direct-link-action=previous]",
	chapters: {
		target: "select[data-direct-link-action=reader_selection]>option",
		sort: "r"
	},
	customTitle: [".reader-briefing>div>span", "#reader-chapter-title"],
	category: "comic"
}, {
	name: "mangaraw",
	host: ["mangaraw.ink"],
	url: {
		e: "meta[property='og:site_name'][content=mangaraw]",
		p: "/chapter"
	},
	box: [".chapter_control", 1],
	imgs: ".chapter_content .page-chapter>img[data-original]",
	button: [4],
	insertImg: ["box", 2],
	insertImgAF: {
		remove: ".chapter_content>*:not([id^=Full],.chapter_control)"
	},
	autoDownload: [0],
	next: "a[href]:has(>.fa-arrow-right)",
	prev: "a[href]:has(>.fa-arrow-left)",
	chapters: {
		target: ".chapter_list>option",
		sort: "r"
	},
	customTitle: ".detail-title",
	category: "comic"
}, {
	name: "VyManga",
	host: ["vymanga.com", "vymanga.net", "mangavyvy.com"],
	url: {
		h: ["summonersky.com", "burgerpixel.net", "aov-news.com", "5v5world.co"]
	},
	home: "https://mangavyvy.com/",
	update: "https://mangavyvy.com/search?sort=updated_at",
	imgs: ".carousel-item img",
	autoDownload: [0],
	next: "a#navbar-chapter-control-next",
	prev: "a#navbar-chapter-control-prev",
	chapters: {
		node: ".select-chapter",
		target: "option",
		sort: "r"
	},
	customTitle: "#chapter-info",
	category: "comic"
}, {
	name: "AnimeBbg",
	url: {
		h: ["animebbg.net"],
		p: "/leer/"
	},
	update: "/obras/",
	imgs: ".abbgReader-img",
	autoDownload: [0],
	next: ".js-nextChapter",
	prev: ".js-prevChapter",
	chapters: {
		target: ".js-chMenu a",
		sort: "r"
	},
	customTitle: [".abbgReader-sb-work", ".abbgReader-sb-chlabel"],
	category: "comic"
}, {
	name: "Wurmz",
	url: {
		h: ["wurmz.net"],
		p: "/chapter/"
	},
	imgs: ".reader-canvas img",
	button: [4],
	insertImg: [".reader-canvas", 2],
	autoDownload: [0],
	next: "a[aria-label$='berikutnya']",
	prev: "a[aria-label$='sebelumnya']",
	chapters: {
		target: ".reader-nav-select>option",
		sort: "r"
	},
	customTitle: [".sep+a", "option[selected]"],
	category: "comic"
}, {
	name: "Manga Demon",
	url: {
		h: ["www.demonicscans.org", "demonicscans.org"],
		p: "/chapter/"
	},
	update: "/lastupdates.php",
	box: [".main-width .chapter-info", 1],
	imgs: ".imgholder:not([src*='free_ads'])",
	button: [4],
	insertImg: [
		["box", 0, ".main-width>*:not(#FullPictureLoadMainImgBox,.chapter-info,center)"], 2
	],
	autoDownload: [0],
	next: "a.nextchap",
	prev: "a.prevchap",
	chapters: {
		node: ".chapters-nav select",
		target: "option"
	},
	hide: "#teaser3",
	category: "comic"
}, {
	name: "TRManga",
	url: {
		h: ["trmanga.com"],
		pl: 4
	},
	imgs: "#images>.reader-img",
	button: [4],
	insertImg: ["#images", 2],
	autoDownload: [0],
	next: "a[rel=next]",
	prev: "a[rel=prev]",
	chapters: {
		node: "[data-rd-chapter-select]",
		target: "option",
		sort: "r"
	},
	customTitle: ["header a:has(+span)", "header a+span"],
	category: "comic"
}, {
	name: "Niceoppai",
	host: ["www.niceoppai.net"],
	url: {
		n: "Niceoppai",
		pl: 4
	},
	imgs: "#image-container img",
	button: [4],
	insertImg: ["#image-container", 2],
	autoDownload: [0],
	next: "a[data-rnav=next]",
	prev: "a[data-rnav=prev]",
	chapters: {
		node: ".rsel",
		target: "option",
		sort: "r"
	},
	customTitle: [".rcrumb__series", ".rcrumb__cur"],
	hide: ".rads,#image-container~center",
	category: "comic"
}, {
	name: "MangaBuddy/KaliScans/MgJinx",
	host: ["mangabuddy.space", "kaliscans.org", "mgjinx.vip"],
	url: {
		t: ["MangaBuddy", "KaliScans", "MgJinx"],
		st: "window.mbManga"
	},
	box: ["#chapter-images", 1, 920],
	imgs: ".chapter-image>img",
	button: [4],
	insertImg: [
		["box", 0, "#chapter-images"], 2
	],
	autoDownload: [0],
	next: "#btn-next",
	prev: "#btn-prev",
	chapters: {
		target: "#mbc-list a",
		textNode: ".mbc-name",
		sort: "r"
	},
	customTitle: [".breadcrumbs-item span", 0, 1],
	hide: ".ads",
	category: "comic"
}, {
	name: "JoyACG",
	host: ["joyacg.pages.dev", "joyacg.cc"],
	url: {
		t: "JoyACG",
		p: /^\/\d+\/$/
	},
	imgs: "#content img",
	button: [4],
	insertImg: ["#content", 2],
	customTitle: ".card-header",
	category: "hcomic"
}, {
	name: "ToonHey",
	host: ["toonhey.com"],
	url: {
		t: "ToonHey",
		p: "/episode"
	},
	box: ["#comicContainer", 1, 800],
	imgs: "#comicContent img",
	button: [4],
	insertImg: [
		["box", 0, "#comicContainer"], 2
	],
	autoDownload: [0],
	next: "a:has(>img[alt=next]):not(href='#')",
	prev: "a:has(>img[alt=prev]):not(href='#')",
	chapters: {
		target: ".read_episode li",
		urlNode: "a",
		textNode: "span"
	},
	customTitle: [".subj_stit", ".subj_tit"],
	hide: ".ads",
	category: "hcomic"
}, {
	name: "Manhwa18",
	url: {
		h: ["manhwa18.com"],
		p: "/chap-"
	},
	box: ["#chapter-content", 1],
	imgs: "#chapter-content img",
	button: [4],
	insertImg: ["box", 2],
	insertImgAF: {
		hide: "#chapter-content"
	},
	autoDownload: [0],
	next: ".chapter-nav-item:has(.fa-forward)",
	prev: ".chapter-nav-item:has(.fa-backward)",
	chapters: {
		target: "#chap_list a",
		sort: "r"
	},
	customTitle: [".breadcrumb li", -2, -1],
	category: "hcomic"
}, {
	name: "Read Bara Manga Online",
	url: {
		h: ["baramangaonline.com"]
	},
	imgs: ".entry-inner>div:not([class]):has(img) img",
	customTitle: ".post-title",
	category: "hcomic"
}, {
	name: "Jav Gallery",
	url: {
		h: ["jav.gallery"],
		p: "/video/"
	},
	box: ["#macy", 1],
	imgs: "#macy>a",
	thums: "#macy>a>img",
	button: [4],
	insertImg: ["box", 2],
	insertImgAF: {
		hide: "#macy"
	},
	customTitle: "h1.info",
	hide: ".vid",
	category: "nsfw2"
}, {
	name: "Jav Photos",
	url: {
		h: ["jav.photos"],
		p: "/free/"
	},
	imgs: ".pinbox.pinimg>a",
	thums: ".pinbox.pinimg>aimg",
	sort: true,
	category: "nsfw2"
}, {
	name: "Porn Pics",
	host: ["www.asianpornpicture.com", "www.naked-asian.com", "www.freesexyasian.com", "www.asianbabepics.com", "www.pornpictureshq.com", "www.asianpussy.net"],
	url: {
		h: [/babes/, /naked/, /nude/, /porn/, /pic/, /asian/, /xxx/],
		p: "/galleries/"
	},
	box: ["#gallery-container,.masonry_thumbs,.ayumu,.masami,.sohail,.haruka", 1],
	imgs: "div.rel-link,.thumb_gallery>a",
	thums: "div.rel-link>img,.thumb_gallery>a>img",
	button: [4],
	insertImg: ["box", 2],
	insertImgAF: {
		hide: "#gallery-container,.masonry_thumbs,div.rel-link,.ayumu,.masami,.sohail,.haruka"
	},
	customTitle: ".title-section>h1,.information_gallery p",
	category: "nsfw2"
}, {
	name: "Porn Pics",
	host: ["www.asianwomen.pics", "www.asianasspics.com", "www.freshxxxpics.com"],
	url: {
		h: [/babes/, /naked/, /nude/, /porn/, /pic/, /asian/, /xxx/],
		p: ["/photos/", "/content/"]
	},
	box: ["#stream-grid,#mainwall,#thumbstream,#primary-grid", 1],
	imgs: ".mini-card.thumb>a,.thumb-box.thumb>a,.item-wrapper.thumb>a,.display-card.thumb>a",
	thums: ".mini-card.thumb>a>img,.thumb-box.thumb>a>img,.item-wrapper.thumb>a>img,.display-card.thumb>a>img",
	button: [4],
	insertImg: ["box", 2],
	insertImgAF: {
		hide: "#stream-grid,#mainwall,#thumbstream,#primary-grid"
	},
	customTitle: ".spacious-title,.roomy-title,.bountiful-title,.magnified-title",
	category: "nsfw2"
}, {
	name: "Porn Pics",
	host: ["porngals.com", "www.hotpornphotos.com"],
	url: {
		h: "porn",
		p: "/gallery/"
	},
	box: ["#main-grid,#feed>.hp-grid", 1],
	imgs: ".grid-item.thumb>a,.hp-grid .hp-c-link[data-i]",
	thums: ".grid-item.thumb>a>img,.hp-grid .hp-c-link[data-i] img",
	button: [4],
	insertImg: ["box", 2],
	insertImgAF: {
		hide: "#main-grid,#feed>.hp-grid,.more,#loader"
	},
	customTitle: ".long-title,.hp-head>h1",
	category: "nsfw2"
}, {
	name: "Porn Pics",
	host: ["allasianpics.com", "247asiansex.com", "nastypornpics.com", "pornsticky.com", "hdpornpics.com"],
	url: {
		h: [/porn/, /asian/, /lama/],
		p: "/pics/"
	},
	box: ["ul#container", 1],
	imgs: ".ss-image",
	thums: ".ss-image>img",
	button: [4],
	insertImg: ["box", 2],
	insertImgAF: {
		hide: "ul#container"
	},
	customTitle: ".breadcrumbs h1",
	category: "nsfw2"
}, {
	name: "Porn Pics",
	host: ["www.eastbabes.com", "sexynude.pics", "hqporn.pics", "butts.pics"],
	url: {
		h: [/babes/, /naked/, /nude/, /porn/, /pic/],
		p: ["/galleries/", "/galls/", "/asses/"]
	},
	box: [".photosG,.thumbs", 1],
	imgs: "a[data-fancybox]",
	thums: "a[data-fancybox]>img",
	button: [4],
	insertImg: ["box", 2],
	insertImgAF: {
		hide: ".photosG,.thumbs"
	},
	customTitle: "#gallery>h2,.HH",
	fancybox: {
		blacklist: 1
	},
	category: "nsfw2"
}, {
	name: "Porn Pics",
	host: ["epicpornpics.com", "www.youx.xxx", "www.alexaporn.com", "www.foxhq.com"],
	url: {
		h: [/babes/, /naked/, /nude/, /porn/, /pic/, /xxx/, /fox/],
		p: [/^\/[^\/]+\/$/, /^\/[^\/]+\/[^\/]+\/$/]
	},
	box: [".masonry,.gallery-thumbs,.itemb,.article__gallery-images", 1],
	imgs: "[id^=gallery] .masonry-item a:not([onclick]),.thumb__link,.itemb>a,.mobx",
	thums: "[id^=gallery] .masonry-item a:not([onclick])>img,.thumb__link img,.itemb>a>img,.mobx img",
	button: [4],
	insertImg: ["box", 2],
	insertImgAF: {
		hide: "[id^=gallery],.gallery-thumbs,.itemb,.article__gallery-images"
	},
	customTitle: ".entry-content h1,.gallery-info__title,head>title,.article__header",
	category: "nsfw2"
}, {
	name: "Porn Pics",
	host: ["www.azpornpics.com", "www.picspornxxx.com", "allporn.pics", "www.pornpics.center"],
	url: {
		h: [/porn/, /pic/]
	},
	box: ["#gallery,#content,.iowdth", 1],
	imgs: ".item>.photo,.azpic>.photo,.iowdth>.item>a:not(.plex):has(img[alt]),#content>.item>a:not(.appex)",
	thums: ".item>.photo>img,.azpic>.photo>img,.iowdth>.item>a:not(.plex):has(img[alt])>img,#content>.item>a:not(.appex)>img",
	button: [4],
	insertImg: ["box", 2],
	insertImgAF: {
		hide: "#content,.item:has(.photo),.azpic:has(.photo),.item:has(img[alt]):not(:has(.plex))"
	},
	hide: "#sticky-video-widget,#sticky-cam-widget",
	category: "nsfw2"
}, {
	name: "Porn Pics",
	url: {
		h: "www.erosberry.com"
	},
	box: ["#eb-gallery", 1],
	imgs: ".thumb-link",
	thums: ".thumb-image",
	button: [4],
	insertImg: ["box", 2],
	insertImgAF: {
		hide: "#eb-gallery"
	},
	customTitle: ".title",
	category: "nsfw2"
}, {
	name: "On Asian Porn",
	url: {
		h: "www.onasianporn.com"
	},
	box: [".image-container", 1],
	imgs: ".image-container img",
	button: [4],
	insertImg: ["box", 2],
	insertImgAF: {
		hide: ".image-container,.image-container~.my-6"
	},
	customTitle: "main h1",
	category: "nsfw2"
}, {
	name: "Nude Girls Alert",
	url: {
		h: ["nudegirlsalert.com"]
	},
	box: ["[id^=gallery]", 1],
	srcset: ".gallery-item img",
	button: [4],
	insertImg: ["box", 2],
	insertImgAF: {
		hide: "[id^=gallery]"
	},
	customTitle: "article h1",
	category: "nsfw2"
}, {
	name: "Porn Pics",
	url: {
		h: "mypornpics.com",
		p: "/x/",
		s: "t="
	},
	box: ["#container", 1],
	imgs: ".img-holder:has(.gallery)",
	button: [4],
	insertImg: ["box", 2],
	insertImgAF: {
		hide: "#container"
	},
	hide: ".additional",
	category: "nsfw2"
}, {
	name: "Porn Pics",
	url: {
		h: "nakedwomen.pics",
		p: "/gallery/"
	},
	imgs: "p.img>img.BIG",
	category: "nsfw2"
}, {
	name: "Porn Pics",
	url: {
		h: "yespornpics.com",
		e: ".gallerytags"
	},
	imgs: ".jpeg>a",
	thums: ".jpeg img",
	category: "nsfw2"
}, {
	name: "MIWU迷雾漫画",
	host: ["miwumh.app", "miwumh.com"],
	url: {
		n: "MIWU迷雾漫画",
		p: "/c-"
	},
	imgs: ".read-container img",
	button: [4],
	insertImg: [".read-container", 2],
	autoDownload: [0],
	next: "a.next_page",
	prev: "a.prev_page",
	chapters: {
		wait: ".single-chapter-select option[data-redirect]",
		node: ".single-chapter-select",
		target: "option[data-redirect]",
		cb: (t, v, e) => ({
			text: e.text,
			url: e.dataset.redirect
		}),
		sort: "r"
	},
	customTitle: [".breadcrumb li", -2, -1],
	category: "hcomic"
}, {
	name: "Porn Comics HD",
	url: {
		h: ["porncomicshd.com"],
		p: "/c/"
	},
	imgs: ".post-gallery-item",
	thums: ".post-gallery-item>img",
	customTitle: ".post-title",
	fancybox: {
		blacklist: 1
	},
	category: "hcomic"
}, {
	name: "Azur Lane Club/NIKKE Club",
	url: {
		h: ["azurlaneclub.com", "nikkeclub.com"],
		p: "/albums/"
	},
	box: [".album-gallery", 1],
	imgs: ".album-photo",
	button: [4],
	insertImg: ["box", 2],
	insertImgAF: {
		remove: ".album-gallery"
	},
	customTitle: [".credit-label+a", 0, 1],
	category: "nsfw2"
}, {
	name: "CosVault",
	url: {
		h: ["cosvault.top"],
		p: "/p/"
	},
	box: [".cosvault-grid", 1],
	imgs: ".cosvault-grid img",
	button: [4],
	insertImg: ["box", 2],
	insertImgAF: {
		remove: ".cosvault-grid"
	},
	customTitle: "header>h1",
	category: "nsfw2"
}, {
	name: "Ikiru",
	host: ["ikiru.id", "v2.ikiru.wtf"],
	url: {
		lang: "id",
		n: "Ikiru"
	},
	page: "/chapter/",
	SPA: true,
	observeURL: "head",
	doc: true,
	imgs: ".reader-page-img",
	capture: true,
	autoDownload: [0],
	nextClick: "a[title$=selanjutnya]",
	prevClick: "a[title$=sebelumnya]",
	chapters: {
		click: "[aria-label='Menu chapter']",
		wait: ["#dock-chapter-select>option"],
		close: ".popover-close",
		sort: "r"
	},
	customTitle: [".reader-floating-system~a", ".reader-floating-system~h1"],
	hide: ".showcase-slot,.header-showcase",
	category: "comic"
}, {
	name: "LumosKomik",
	host: ["lumoskomik.com", "03.lumosgg.com"],
	url: {
		t: "LumosKomik",
		p: "/read/"
	},
	box: ["#reader-pages", 1, 1280],
	imgs: "#reader-pages img",
	button: [4],
	insertImg: ["box", 2],
	insertImgAF: {
		hide: "#reader-pages,#reader-zoom"
	},
	autoDownload: [0],
	next: "//a[span[text()='Next']]",
	prev: "//a[span[text()='Previous']]",
	chapters: {
		url: "header a",
		target: "#tab-chapters a",
		textNode: "span",
		sort: "r"
	},
	customTitle: ["header a,header span", 1, 3],
	hide: "[id^=adslot],.max-w-6xl:has(.adslot-item),.flex-col:has(.adslot-item)",
	category: "comic"
}, {
	name: "Truyenqq.com.vn",
	url: {
		h: ["truyenqq.com.vn"],
		p: "/chapter-"
	},
	imgs: ".inner>img",
	button: [4],
	insertImg: [".reading-content", 2],
	autoDownload: [0],
	next: ".chapter_control>a.next:not(.disabled)",
	prev: ".chapter_control>a.back:not(.disabled)",
	chapters: {
		target: "#select-reading>option",
		sort: "r"
	},
	customTitle: [".breadcrumb span", -2, -1],
	hide: "#reader-notice",
	css: ".reader-locked{overflow:auto!important}",
	category: "comic"
}, {
	name: "보노보노",
	host: ["bono4.com"],
	url: {
		n: "보노보노",
		p: "/posts/"
	},
	imgs: "#studio-gallery img",
	button: [4],
	insertImg: [".vd-body", 2],
	customTitle: ".vd-title",
	category: "nsfw2"
}, {
	name: "圖寶寶",
	host: ["img.7zz.cn"],
	url: {
		n: "图宝宝",
		p: /^\/\d+\.html$/
	},
	imgs: ".article-content img",
	button: [4],
	insertImg: [
		[".wp-posts-content", 2, ".wp-posts-content"], 2
	],
	customTitle: ".article-title",
	hide: "#modal-system-notice,.container.fluid-widget,#zibpay_modal,#mini-imgbox,.modal-backdrop",
	category: "nsfw1"
}, {
	name: "明室寫真",
	url: {
		h: ["asianpictorial.com", "www.asianpictorial.com"]
	},
	box: [".post__b", 2],
	imgs: ".plate__img",
	button: [4],
	insertImg: ["box", 2],
	insertImgAF: {
		remove: ".proof"
	},
	customTitle: ".post__t",
	hide: ".r34-banner,.r34-overlay,.ad",
	fancybox: {
		blacklist: 1
	},
	category: "nsfw2"
}, {
	name: "CosplayAlbum",
	url: {
		h: ["cosplayalbum.com"],
		p: "/gallery/"
	},
	box: ["#setGallery", 1],
	imgs: "a.set-image",
	button: [4],
	insertImg: ["box", 2],
	insertImgAF: {
		remove: "#setGallery"
	},
	customTitle: ".photoset-title>h1",
	hide: ".gallery-detail-notice",
	mcss: ".photoset-header{display:flow!important;}.photoset-page{display:block!important;}",
	category: "nsfw1"
}];