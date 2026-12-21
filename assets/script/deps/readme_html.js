// ==UserScript==
// @name         Full_Picture_Load_README_HTML
// @namespace    https://greasyfork.org/users/20361
// @version      2026.12.14
// @description  Full_Picture_Load用的使用說明和腳本支持的網站列表
// @author       德克斯DEX
// ==/UserScript==

const README_HTML = `
<head>
<title>FullPictureLoad_README</title>
<meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=4, user-scalable=yes, shrink-to-fit=no">
<meta charset="utf-8">
<style>
body {
    padding: 20px;
    width: calc(100% - 56px);
    background-color: #fff;
}
a {
    text-decoration: none;
}
img {
    max-width: 910px;
}
summary {
    cursor: pointer;
}
pre {
    padding: 16px;
    overflow: auto;
    background-color: #f6f8fa;
    border-radius: 6px;
}
kbd {
    padding: 6px;
    vertical-align: middle;
    background-color: #f6f8fa;
    border: solid 1px #d1d9e0b3;
    border-bottom-color: #d1d9e0b3;
    box-shadow: inset 0 -1px 0 #d1d9e0b3;
    border-radius: 6px;
}
table {
    border-collapse: collapse;
    width: max-content;
    max-width: 100%;
}
table tr {
    background-color: #fff;
    border-top: 1px solid #d1d9e0b3;
}
table th,
table td {
    padding: 6px 13px;
    border: 1px solid #d1d9e0;
}
table tr:nth-child(2n) {
    background-color: #f6f8fa;
}
.no-select, .no-select * {
    user-select: none;
}
@media (prefers-color-scheme: dark) {
    :root {
        color-scheme: dark;
    }
    body {
        background-color: #0d1117;
        color: #fff;
    }
    a {
        color: #4493f8;
    }
    pre {
        background-color: #151b23;
    }
    kbd {
        background-color: #151b23;
        border: solid 1px #3d444db3;
        border-bottom-color: #3d444db3;
        box-shadow: inset 0 -1px 0 #3d444db3;
    }
    table tr {
        background-color: #0d1117;
    }
    table tr:nth-child(2n) {
        background-color: #151b23;
    }
    table th,
    table td {
        border: 1px solid #3d444d;
    }
    * {
        scrollbar-color: #3d444d #0d1117;
        scrollbar-width: auto;
    }
}
@media only screen and (max-width: 480px) {
    img {
        max-width: 100%;
    }
}
</style>
</head>
<body>
<h1>🖥️ 測試通過環境：</h1>
<pre>
<code>2026/12/12
PC
Chrome 159.0.8154.59 + Tampermonkey 5.5.1 or Violentmonkey 2.50.0 or ScriptCat 1.5.2
Edge 159.0.4402.55 + Tampermonkey 5.5.1 or Violentmonkey 2.50.0 or ScriptCat 1.5.2
FireFox 162.0 + Tampermonkey 5.5.1 or Violentmonkey 2.50.0 or ScriptCat 1.5.2
Android
☆Edge 158.0.4370.61 + Tampermonkey 5.5.1 or Violentmonkey 2.50.0 or ScriptCat 1.5.2
☆Firefox for Android 162.0 + Tampermonkey 5.5.1 or Violentmonkey 2.50.0 or ScriptCat 1.5.2
<a href="https://www.xbext.com/index.html">XBrowser 5.6.4</a>
<a href="https://viayoo.com/zh-cn/">ViaBrowser 7.5.0</a>
</code></pre>
<p>PS：一些手機瀏覽器內建安裝腳本功能的，如果需要使用到腳本管理器選單和GM_xmlhttpRequest可能無法正常使用。</p>
<h1>🧩 Extensions：</h1>
<ul>
    <li> Chrome <ul>
            <li>
                <a href="https://chromewebstore.google.com/detail/lcmhijbkigalmkeommnijlpobloojgfn">Tampermonkey 5.1.1</a>
            </li>
            <li>
                <a href="https://chromewebstore.google.com/detail/dhdgffkkebhmkfjojejmpbldmpobfkfo">Tampermonkey</a>
            </li>
            <li>
                <a href="https://chromewebstore.google.com/detail/jinjaccalgkegednnccohejagnlnfdag">Violentmonkey</a>
            </li>
            <li>
                <a href="https://chromewebstore.google.com/detail/ndcooeababalnlpkfedmmbbbgkljhpjf">ScriptCat</a>
            </li>
            <li>
                <a href="https://chromewebstore.google.com/detail/disable-csp/hgegihapiofjgmmgigbblnjaicgjhoko">Disable-CSP</a>
            </li>
            <li>
                <a href="https://chromewebstore.google.com/detail/csp-unblock/lkbelpgpclajeekijigjffllhigbhobd">CSP Unblock</a>
            </li>
            <li>
                <a href="https://chromewebstore.google.com/detail/allow-csp-content-securit/hnojoemndpdjofcdaonbefcfecpjfflh">Allow CSP: Content-Security-Policy</a>
            </li>
            <li>
                <a href="https://chromewebstore.google.com/detail/allow-x-frame-options/jfjdfokifdlmbkbncmcfbcobggohdnif">Allow X-Frame-Options</a>
            </li>
            <li>
                <a href="https://chromewebstore.google.com/detail/header-editor-lite/eningockdidmgiojffjmkdblpjocbhgh">Header Editor Lite</a>
            </li>
        </ul>
    </li>
    <li> Edge <ul>
            <li>
                <a href="https://microsoftedge.microsoft.com/addons/detail/iikmkjmpaadaobahmlepeloendndfphd">Tampermonkey</a>
            </li>
            <li>
                <a href="https://microsoftedge.microsoft.com/addons/detail/eeagobfjdenkkddmbclomhiblgggliao">Violentmonkey</a>
            </li>
            <li>
                <a href="https://microsoftedge.microsoft.com/addons/detail/liilgpjgabokdklappibcjfablkpcekh">ScriptCat</a>
            </li>
            <li>
                <a href="https://microsoftedge.microsoft.com/addons/detail/disablecsp/kleofklkancfimlfjhkjegnljkpjafcc">Disable-CSP</a>
            </li>
            <li>
                <a href="https://microsoftedge.microsoft.com/addons/detail/csp-unblock/ddjfnijclkbmemjealgjknemhhljclbo">CSP Unblock</a>
            </li>
            <li>
                <a href="https://microsoftedge.microsoft.com/addons/detail/allow-csp-contentsecuri/blbbcdoaelobkaloeplifnigplpbkmap">Allow CSP: Content-Security-Policy</a>
            </li>
            <li>
                <a href="https://microsoftedge.microsoft.com/addons/detail/allow-xframeoptions/didlaemnndoppgpmmoglkcmaoghlicdp">Allow X-Frame-Options</a>
            </li>
        </ul>
    </li>
    <li> Firefox <ul>
            <li>
                <a href="https://addons.mozilla.org/firefox/addon/tampermonkey/">Tampermonkey</a>
            </li>
            <li>
                <a href="https://addons.mozilla.org/firefox/addon/violentmonkey/">Violentmonkey</a>
            </li>
            <li>
                <a href="https://addons.mozilla.org/firefox/addon/scriptcat/">ScriptCat</a>
            </li>
            <li>
                <a href="https://addons.mozilla.org/firefox/addon/csp-unblock/">CSP Unblock</a>
            </li>
            <li>
                <a href="https://addons.mozilla.org/firefox/addon/csp-unblock/">Remove X-Frame-Options Header</a>
            </li>
            <li>
                <a href="https://addons.mozilla.org/firefox/addon/header-editor-lite/">Header Editor Lite</a>
            </li>
        </ul>
    </li>
</ul>
<h1>💡 提醒：</h1>
<ul>
    <li>
        <h2>瀏覽器和腳本管理器的關鍵設定</h2>
        <details>
            <summary><kbd>「 點擊展開查看 」</kbd></summary>
            <p></p>
            <p>
                <a href="https://www.tampermonkey.net/faq.php?locale=zh#Q209">Tampermonkey 文檔</a>
            </p>
            <p>
                <a href="https://docs.scriptcat.org/docs/use/open-dev/">ScriptCat 文檔</a>
            </p>
            <p>1.瀏覽器打開開發人員模式</p>
            <p>2.腳本管理器 > 詳細資料 > 允許使用者指令碼</p>
            <p>3.檢查外部引入的依賴庫是否正常載入</p>
            <p>
                <img src="https://s3.bmp.ovh/imgs/2025/07/30/a8e1eed9ec7007dd.jpg">
            </p>
            <p>
                <img src="https://s3.bmp.ovh/imgs/2025/07/30/0e2fcf39d68e3c05.jpg">
            </p>
            <p>
                <img src="https://s3.bmp.ovh/imgs/2025/07/30/dbf1e985eacb08ab.jpg">
            </p>
            <p>
                <img src="https://s3.bmp.ovh/imgs/2025/07/30/36a7d93726f608e1.jpg">
            </p>
        </details>
    </li>
    <li>
        <h2>取得Cloudflare Clearance Cookie說明</h2>
        <details>
            <summary><kbd>「 點擊展開查看 」</kbd></summary>
            <br>
            <img src="https://s3.bmp.ovh/imgs/2025/09/14/11e5499cb3932f3d.jpeg">
            <p>遇到Cloudflare防火牆防爬蟲，GM_xmlhttpRequest通常都需要取得Cookie才能正常下載圖片。</p>
            <img src="https://s3.bmp.ovh/imgs/2025/09/14/f5e75f5582ec4063.jpeg">
            <p>取得Cookie步驟</p>
            <p>1.F12開啟開發者工具</p>
            <p>2.選擇開發者工具的網路分頁</p>
            <p>3.勾選停用快取</p>
            <p>4.選擇圖片</p>
            <p>5.F5重新載入網頁</p>
            <p>6.左下圖片列表選擇一張圖片</p>
            <p>7.右側選標頭分頁</p>
            <p>8.找cf_clearance開頭的cookie</p>
            <p>9.複製cookie</p>
            <p>10.使用腳本管理器選單的Set Cloudflare Clearance Cookies彈出輸入框</p>
            <p>11.在輸入框貼上剛剛複製好的Cookie後確定</p>
            <img src="https://s3.bmp.ovh/imgs/2025/09/14/80ab07ab3102b3d1.jpeg">
        </details>
    </li>
</ul>
<h1>簡介：</h1>
<img src="https://s3.bmp.ovh/imgs/2025/10/08/2fc09ddecbe1a79c.png">
<p>寫這個腳本的緣由是，想讓下載、複製連結不用做展開圖庫挑選圖片的動作，能自己決定要儲存的壓縮檔和資料夾名稱，網站沒有限制連接數的話能做到高速聚集所有圖片，還能添加一些我想要的輔助功能。</p>
<p>聚圖！反對將一話一集一章一篇一部拆成好幾頁，一頁一張圖真XXX的有病，整頁用Lazy loading的話還能接受，透過選擇器圈選圖片或者自己寫函式，能聚集分頁的所有圖片到當前頁面裡，也能進行下載壓縮打包，如有NEXT元素能做到自動化下載，支持自定義規則方便重複使用，後續擴充規則更容易。</p>
<p>用戶寫的規則請自行另外備份，規則只會寫死在腳本裡不會線上規則化，腳本更新就會覆蓋規則。</p>
<p>如有需要支持的站點可反饋，有空的話會嘗試幫寫規則加進腳本內置的規則庫裡，能力有限不保証一定寫的出來。</p>
<h1>關於自動下載：</h1>
<details>
    <summary><kbd>「 點擊展開查看 」</kbd></summary>
    <br>
    <p>當修改了腳本UI選項設定或快捷鍵[ Ctrl + . ]或腳本內的站點規則啟用了自動下載時，站點規則insertImg的自動插入圖片將無效，瀏覽器的下載設定需關閉下載前詢問儲存位置和設定好預設的下載路徑，全自動需要有NEXT做搭配，每個站點第一次啟用時需等待連續下載2~3次後，觸發瀏覽器詢問是否同意允許下載多個檔案，需同意後後續才能成功下載，或者提前修改好網站設定允許自動下載，並且讓分頁保持在前景運行不然壓縮進度會停住，可以開一個獨立視窗一個分頁用作下載用，最好的方式是拉兩個視窗一個佔1/3畫面掛下載一個佔3/2畫面瀏覽。</p>
    <img src="https://s3.bmp.ovh/imgs/2025/11/25/aa699727c427d955.webp">
    <img src="https://s3.bmp.ovh/imgs/2025/11/25/0f083a1695ae8155.webp">
    <img src="https://s3.bmp.ovh/imgs/2025/11/25/b3c628e037e22623.webp">
</details>
<h1>圖片全載規則示例：</h1>
<details>
    <summary><kbd>「 點擊展開查看 」</kbd></summary>
    <br>
<pre>
<code>[{
    name: "規則名稱",
    //填0禁用此規則。
    enable: 0,
    //填0不顯示左下圖示。
    icon: 0,
    //填0不綁定快捷鍵。
    key: 0,
    //網站首頁網址
    home: "",
    //最近更新網址
    update: "",
    //將URL拆分判斷。
    //規則屬性imgs和customTitle如果是選擇器字串，會自動判斷頁面是否有符合的元素
    url: {
        //lang = meta[property='og:locale'] || document.documentElement.lang 匹配網站語言
        lang: "",
        //t = document.title 匹配標題部分字串，類型可為字串、正規表達式、字串或正規表達式的陣列
        t: "",
        //n = meta[property='og:site_name'],meta[name='og:site_name'],meta[name='application-name']，從meta匹配網站的名稱，類型可為字串、字串的陣列，首字^匹配開頭，首字$匹配結尾，首字*匹配任意位置
        n: "",
        //u = document.URL 匹配完整網址，類型可為字串、正規表達式、字串或正規表達式的陣列
        u: "",
        //h = hosts 匹配網站的域名，類型可為字串、正規表達式、字串或正規表達式的陣列
        h: "",
        //p = pathname 匹配網址的路徑，類型可為字串、正規表達式、字串或正規表達式的陣列
        p: "",
        //ap = all pathname 網址的路徑匹配全部字串，類型為字串或正規表達式的陣列
        ap: [""],
        //pl = pathnamem用/切割後的長度
        pl: 4,
        //s = search 匹配網址的查詢參數，類型可為字串或正規表達式
        s: "",
        //eu = exclude url 排除網址的字串，類型可為字串和正規表達式或字串和正規表達式的陣列
        eu: "",
        //cookie = document.cookie 匹配是否有包含關鍵字串,例如token
        cookie: "",
        //storage = localStorage 匹配是否含有關鍵屬性key
        storage: "",
        //e = elements 匹配網頁的元素選擇器，類型可為字串或字串的陣列，如為陣列則網頁必須匹配到陣列裡的所有選擇器
        e: "",
        //oe = one element 匹配網頁的元素選擇器，類型為陣列，只需匹配到其中一個選擇器
        oe: "",
        //ee = exclude elements 排除網頁的元素選擇器，類型可為字串或字串的陣列
        ee: "",
        //st = script text content 匹配非外部引入的script的關鍵字串，類型可為字串、正規表達式、字串或正規表達式的陣列，如為陣列則必須匹配到陣列裡的所有關鍵字串
        st: "",
        //d = device "m"此規則只適用觸控裝置，"pc"此規則只適用電腦
        d: "",
        //_next = Next.js框架網頁
        _next: true
    },
    //函式寫法返回布林值Boolean。
    url: () => Boolean,
    //url和reg擇其一用作規則匹配的方式。
    //正規表達式匹配網址。
    reg: /www\.xxxxx\.com/,
    //匹配正規表達式陣列。
    reg: [
        /RegExp/,
        /RegExp/
    ],
    //函式寫法返回布林值Boolean。
    reg: () => {
        if (/^https?:\/\/www\.everiaclub\.com\/.+/.test(siteUrl)) {
            if(!siteUrl.includes(".html")) {
                return true;
            }
        }
        return false;
    },
    //當為SPA網頁時URL只匹配域名，page主要用於判斷要匹配的路徑和查詢，observeURL為"loop"則可判斷元素，例如hitomi.la。
    // 路徑
    page: "/read/",
    // 查詢參數例如?mangaId=123&chapterId=321
    // 判斷在閱讀頁第一個字元必須為?然後加上chapterId
    page: "?chapterid",
    // 路徑 & 查詢參數
    page: ["/read", "?chapter"],
    page: () => document.URL.includes("/albums/"),
    //SPA網頁 "g" 全局使用不切換
    SPA: true,
    //與SPA屬性搭配使用，觀察URL變化，用於SPA網頁並且URL是會變換的，更替腳本變數諸如globalImgArray、siteJson、nextLink、customTitle、apiCustomTitle。
    //"head"使用MutationObserver API，"nav"使用Navigation API監聽navigate事件，當不支持時則使用"loop"，"gm"使用window.onurlchange(僅Tampermonkey有效)，"loop"使用setInterval。
    observeURL: "head",
    //延遲載入規則。
    delay: 300,
    //網頁必須包含的元素。
    include: "selector",
    //網頁必須包含陣列裡的所有元素。
    include: ["A_selector", "B_selector", "C_selector", "D_selector"],
    //網頁要排除的元素
    exclude: "元素",
    //網頁要排除陣列裡其中的元素。
    exclude: ["A_selector", "B_selector", "C_selector", "D_selector"],
    //在init之前用Fetch API將當前網頁原始乾淨的document存為doc變量
    doc: true,
    //載入頁面後要優先執行的代碼。
    init: "code",
    init: () => {
        code;
    },
    //等待直至元素出現。
    init: () => fn.waitEle("selector"),
    //等待直至window的環境變數出現。
    init: () => fn.waitVar("variable"),
    //動態刪除元素。
    init: () => fn.addMutationObserver(() => fn.remove("div[class][style*='z-index']")),
    //調用fn.createImgBox()，創建一個圖片容器#FullPictureLoadMainImgBox。
    box: ["selector", pos, width number],
    //IMG、DIV、A、LINK、P、SPAN、LI、FIGURE、ARTICLE，9種元素會先判斷有沒有圖片網址放在dataset屬性，如果沒有IMG取src屬性，A、LINK取href屬性。
    //CSS選擇器
    imgs: "#TheImg",
    //XPath選擇器
    imgs: "//img[@id="TheImg"]",
    //也可自己創建Array，有時大圖是在A元素上需要透過xhr獲取或放在script或變數或透過api取得的json。
    imgs: () => {
        code;
        return Array;
    },
    //提取IMG的srcset屬性，與imgs擇其一使用。
    srcset: "img[srcset]",
    //排除包含字串的圖片網址
    esrc: ["/ad/"],
    //圖片網址用通用自然排序函式重新排序
    sort: true,
    //https://developer.mozilla.org/en-US/docs/Web/API/HTMLImageElement/referrerPolicy
    referrerpolicy: "no-referrer",
    //重複取得圖片元素，特殊情況會用到例如ViperGirls網站。
    repeat: 1,
    //Fancybox要用的縮略圖網址選擇器。
    thums: ".thums",
    //提取影片網址只支持有src屬性的html tag。
    videos: "video>source",
    //頁面不適合直接修改插入腳本用的圖片，在頁面右下創建一個浮動可拖動的捕獲之眼，這樣行動裝置才能使用到分頁畫廊。
    capture: "selector",
    capture: true,
    capture: () => _this.imgs(),
    //手動調用自訂函式, 綁定快捷鍵數字鍵6，浮動選單增加自訂函式選單項。
    fn: () => {
        …code;
    },
    //[自動滾動元素, 滾動的間隔], 綁定快捷鍵數字鍵6。
    //scrollEle當規則有fn屬性時無法調用。
    scrollEle: ["selector", time],
    scrollEle: async () => {
        …code;
    },
    //插入圖片之前要執行的代碼。
    insertImgBF: () => {
        code;
    },
    //插入圖片之前先創建圖片容器。
    insertImgBF: () => fn.createImgBox(".album-gallery", 2),
    //[無作用, 增加上邊界]，有此屬性才會添加頁面功能按鈕。
    button: [4, 1],
    //[清空此元素內容插入圖片, 0(手動)1(自動)2(自動Lazy loading模式)3(手動Lazy loading模式), 自動延遲時間(預設0)]。
    insertImg: ["selector", 1, time],
    insertImg: [
        ["selector", (插入在此元素) 0(裡面)1(之前) 2(之後), "remove selector"], 0(手動) 1(自動) 2(自動、Lazy模式) 3(手動、Lazy模式), 自動延遲時間(預設0)
    ],
    //更改頁面容器底部統計圖片數量的文字顏色。
    endColor: "white",
    //插入圖片之後要執行的代碼。
    //參數parent是插入的圖片的父元素，參數buttonBar是頁面功能按鈕的容器元素。
    insertImgAF: (parent, buttonBar) => {
        code;
    },
    //元素選擇器取得元素的字串。
    customTitle: ".title",
    //元素選擇器取得元素的字串，簡單組成comicName - chapterName。
    customTitle: [".comicName", ".chapterName"],
    customTitle: () => {
        code;
        return text;
    },
    //參數mode，0快捷鍵觸發，1載入頁面後立即開始下載，與next搭配可以實現全自動下載，time延遲幾秒後點擊下一頁(預設5)。
    autoDownload: [mode, time],
    //設定下一頁元素綁定右方向鍵點擊下一頁。
    next: "//a[text()='下一章']",
    next: {
        s: "a[href*='/chapter/']",
        t: "下一章",
    },
    next: () => {
        code;
        return link;
    },
    //SPA點擊next元素
    nextClick: ".next-btn",
    //設定上一頁元素綁定左方向鍵點擊上一頁，填1則使用history.back();。
    prev: "//a[text()='上一章']",
    prev: {
        s: "a[href*='/chapter/']",
        t: "上一章",
    },
    prev: () => {
        code;
        return link;
    },
    //SPA點擊prev元素
    prevClick: ".prev-btn",
    //影子畫廊要使用的漫畫目錄列表
    chapters: () => {
        code;
        return [...{text: String, url: String}];
        return [...{text: String, url: String, current: Boolean}];
    },
    //無法識別當前章節時使用
    checkCurrentChapter: (url, text) => {
        code;
        return Boolean;
    },
    //自訂樣式。
    css: "css",
    //自訂樣式只作用在觸控裝置。
    mcss: "css",
    //用CSS隱藏元素。
    hide: "A_selector,B_selector",
    //載入頁面後點擊一次此元素，能簡單做到自動簽到、展開目錄、Show All。
    autoClick: "selector",
    //元素,time延遲多少毫秒後才點擊(預設1000)
    autoClick: ["selector", time],
    //使用Intersection Observer API，元素進入可視範圍內才點擊。
    observerClick: "selector",
    observerClick: ["A_selector", "B_selector"],
    //監聽scroll事件，滾至頁面底部時點擊元素，能簡單做到自動載入更多。
    loadMore: "selector",
    //指定的A元素在新分頁開啟。
    openInNewTab: ".manga-cover>a:not([target=_blank])",
    //添加返回頂部按鈕。
    topButton: true,
    //有些網站限制連接數，下載連接數太大容易出錯，適當降低連接數。
    threading: 1,
    //使用Fetch API下載圖片，需要圖片下載請求的伺服器有開放CORS，在同源的情況下無須此規則，預設使用Fetch API。
    fetch: 1,
    //下載圖片時傳遞的參照頁，預設是使用當前域名，"url"參照頁為當前文檔網址，"src"參照頁為圖片網址，也能自訂如"https://www.example.com/"或空""。
    referer: "src",
    //下載變數videoSrcArray裡的影片直連網址。
    downloadVideo: true,
    //漫畫分類標記有無限滾動模式。
    infiniteScroll: true,
    //禁止圖片背景預讀。
    preload: 0,
    //1影子畫廊強制改調用Iframe畫廊，0即使設置了fancybox屬性，依然調用影子畫廊。
    gallery: 1,
    //離開影子畫廊後要滾動到此元素的位置，寫成"last:selector"則取多個元素的最後一個。
    focus: "selector",
    //不是簡單的首尾元素就寫成用函式判斷返回DOM元素。
    focus: () => HTMLElement,
    //離開影子畫廊後要運行的函式。
    closeAF: () =>,
    //0不能自動進入影子畫廊。
    aeg: 0,
    //類別photo、nsfw1、nsfw2、hcomic、comic、ad、none
    category: "comic"
}, {
    name: "規則2",
    enable: 0,
    icon: 0,
    key: 0,
    home: "",
    update: "",
    url: {
        lang: "",
        t: "",
        n: "",
        u: "",
        h: "",
        p: "",
        ap: [""],
        pl: 4,
        s: "",
        eu: "",
        cookie: "",
        e: "",
        oe: "",
        ee: "",
        st: "",
        d: "",
        _next: true
    },
    url: () =>,
    reg: /www\.xxxxx\.com/,
    reg: [
        //,
        //
    ],
    reg: () =>,
    page: "",
    page: //,
    page: () => ,
    SPA: true,
    SPA: "g",
    SPA: () => ,
    observeURL: "head",
    delay: 300,
    include: "",
    include: [""],
    exclude: "",
    exclude: [""],
    doc: true,
    init: "code",
    init: () => {
        code
    },
    box: ["selector", 1], //#FullPictureLoadMainImgBox
    imgs: "",
    imgs: () => {
        code
    },
    srcset: "",
    esrc: ["/ad/"],
    sort: true,
    referrerpolicy: "no-referrer",
    repeat: 1,
    thums: "",
    videos: "",
    capture: "",
    capture: true,
    capture: () => _this.imgs(),
    fn: () =>,
    scrollEle: ["", 500],
    scrollEle: async () => {
        …code;
    },
    button: [4],
    insertImg: ["", 2, time],
    insertImg: [
        ["", 1, ""], 2, time
    ],
    endColor: "white",
    insertImgBF: () => {
        code;
    },
    insertImgAF: (parent, buttonBar) => {
        code;
    },
    customTitle: "",
    customTitle: () => {
        code
    },
    customTitle: () => fn.dt({
        s: "",
        d: ""
    }),
    autoDownload: [0, time],
    next: "",
    next: {
        s: "",
        t: "",
    },
    next: () => {
        code
    },
    nextClick: "",
    prev: "",
    prev: {
        s: "",
        t: "",
    },
    prev: () => {
        code
    },
    prevClick: "",
    chapters: () => {
        code;
        return [...{text, url}];
    },
    checkCurrentChapter: (url, text) => {
        code;
        return Boolean;
    },
    css: "",
    mcss: "",
    hide: "",
    autoClick: "",
    autoClick: ["", time],
    observerClick: "",
    observerClick: [""],
    loadMore: "",
    openInNewTab: "",
    topButton: true,
    threading: 1,
    fetch: 1,
    referer: "src",
    downloadVideo: true,
    infiniteScroll: true,
    preload: 0,
    gallery: 1,
    focus: "",
    focus: () =>,
    closeAF: () =>,
    aeg: 0,
    category: ""
}, {
    name: "規則3",
    …
}]
</code></pre>
<pre>
<code>// chapters的物件寫法，相對通用的方法，只適用獲取單一頁面的網頁，多分頁的情況要寫成函式，也不適用JSON。
chapters: {
    // 閱讀頁沒有目錄時，章節目錄頁的A元素選擇器。
    url: String,
    // url非首個，不唯一，是複數時的具體位置索引。
    urlIndex: Number,
    // 頁面沒有返回章節列表的A元素，用函式編寫返回目錄連結網址。
    api: Function,
    // 目錄頁的要求模式， "g" 跨域、"f" Iframe
    mode: String,
    // 頁面有兩個或以上的章節列表的根節點時，只從首個根節點下找章節連結，通常是select。
    node: String,
    // 章節列表的主要元素選擇器。
    target: String,
    // 章節列表單一元素下的字串節點選擇器，如果是"firstText"，則是元素的childNodes的第一個文字節點的字串，且並非是空字串。
    textNode: String,
    // 章節列表單一元素的Attribute字串
    textAttr: String,
    // target不是選擇A元素的選擇器，往下找首個A元素節點。
    urlNode: String,
    // 點擊章節列表按鈕的選擇器，mode是f時則是持續點擊，直至Iframe之下不存在按鈕元素。
    click: String,
    // 如是字串則只是需要等待的頁面元素，需要target，如是陣列則是等待章節列表元素，返回章節列表元素陣列，不需要target。
    wait: String or Array,
    // 點擊關閉章節列表按鈕的選擇器
    close: String,
    // "r" 反轉排序、"t" 按章節字串自然排序、"u" 按網址自然排序
    sort: String,
    // 情況較複雜時對每個元素單獨處理
    cb: (text, url, Element) => {
        code...;    
        return {
            text,
            url,
            current // 非必須，布林值或是"last"，網址路徑用/分割後的最後的字串做比對，基本上只在網址有多餘的查詢參數才會需要
        }
    }
},
</code></pre>
<pre>
<code>// 網站自帶Fancybox燈箱功能，不注入FancyboxCSS樣式。
fancybox: {
    v: 3,
    css: false
},
// 頁面容器使用Fancybox3.5.7。
fancybox: {
    v: 3,
    insertLibrarys: 1
},
// 不使用燈箱功能。
fancybox: {
    blacklist: 1
},
</code></pre>
<pre>
<code>// 基礎規則樣板
{
    name: "example a",
    url: {
        h: "example.com",
        p: "/post/"
    },
    imgs: ".entry-content img",
    button: [4],
    insertImg: [".entry-content", 2],
    autoDownload: [0],
    next: "a[rel=next]",
    prev: "a[rel=prev]",
    customTitle: ".entry-title",
    category: "nsfw"
}

// SPA基礎規則樣板
{
    name: "example b",
    url: {
        h: ["example.com"]
    },
    page: "/post/",
    SPA: true,
    observeURL: "head",
    imgs: ".entry-content img",
    nextClick: "a[rel=next]",
    prevClick: "a[rel=prev]",
    customTitle: ".entry-title",
    category: "nsfw"
}
</code></pre>
</details>
<h1>自動翻頁規則示例：</h1>
<details>
    <summary><kbd>「 點擊展開查看 」</kbd></summary>
    <br>
    <p>簡易實現自動翻頁功能，圖片全載的實驗性輔助功能，需要動態加載的大多都翻不了。</p>
    <p>點擊標題分隔條和雙擊頁面空白處，暫停或啟用自動翻頁。</p>
    <p>需要更高級的自動翻頁功能請使用東方永頁機(Pagetual)。</p>
<pre>
<code>變數doc初始為當前頁的document，當獲取下一頁後為下一頁的document物件
舉例選取元素
doc.querySelector(selector)
[...doc.querySelectorAll(selector)]
fn.ge(selector, doc)
fn.gae(selector, doc)
</code></pre>
<pre>
<code>{
    name: "哈哈漫画 www.hahacomic.com 分類自動翻頁",
    enable: 1,
    reg: /^https:\/\/www\.hahacomic\.com\/manhua\/list\.html/,
    autoPager: {
        ele: ".mdui-col-lg-2",
        observer: ".mdui-col-lg-2",
        next: (doc) => {
            let next = doc.querySelector("span.current+a");
            if (next) {
                let num = next.getAttribute("href").match(/\d+/)[0];
                return location.href.replace(/\?page=\d+/, "") + "?page=" + num;
            } else {
                return null;
            }
        },
        re: ".pages"
    },
    category: "autoPager"
}, {
    name: "規則範例",
    enable: 1,
    reg: /^https:\/\/.+/,
    autoPager: {
        //0(預設可省略)靜態翻頁使用Fetch API加載下一頁，1動態翻頁使用iframe框架加載下一頁，"json"請求的資料格式是JSON，ele、title的第一個參數也是傳入json。
        mode: 0,
        //mode為1時等待直到指定的元素出現，不需要則省略，預設使用主體元素選擇器。
        waitEle: "selector",
        //mode為1時給iframe框架讀取的時間，預設200可省略。
        loadTime: 200,
        //mode為"json"時，需要自訂的請求選項。
        fetchOptions: () => {
            let body = {
                "index": "3",
                "post_paged": currentPageNum
            };
            return {
                "headers": {
                    "accept": "application/json, text/plain, */*",
                    "accept-language": "zh-TW,zh;q=0.9,en-US;q=0.8,en;q=0.7,zh-CN;q=0.6",
                    "cache-control": "no-cache",
                    "content-type": "application/x-www-form-urlencoded",
                    "pragma": "no-cache"
                },
                "body": new URLSearchParams(body).toString(),
                "method": "POST"
            }
        },
        //mode為"json"時，請求後要優先執行的函式。
        fetchCB: (json) => (siteJson.max = json.pages),
        //下一頁主體元素選擇器
        ele: "selector",
        ele: (dom) => {
            //2種寫法
            //1.創建元素和插入元素皆由此函式完成
            //2.創建元素陣列返回元素陣列，搭配pos決定元素插入的位置
            code;
            return [...elements];
        },
        //[插入下一頁主體元素的基準元素, 0裡面1之前2之後]，預設為主體元素最後一個之後，可省略。
        pos: ["selector", 0],
        //下一頁A元素選擇器
        next: "selector",
        next: (dom) => { 
            code;
            return url;
        },
        wait: async () => {
            //請求完下一頁後要優先執行的代碼
            //用於改變腳本變數globalImgArray、tempNextLink、customTitle，方便後續調用
            //可參照拷貝漫畫M自動翻頁規則的用法
            code;
            return Promise;
        },
        //替換元素，下一頁的元素替換到當前頁面的相同的元素，如標題、頁碼條，不需要則省略。
        re: "selector",
        //用來觸發翻下一頁的元素，有多個元素時取最後一個元素，觸發時機為當元素進入可視範圍時，不使用則省略。
        observer: "selector",
        stop: (dom) => {
            //根據判斷結果返回布林值boolean停止翻頁。
            code;
            if (code) {
                return true
            }
            return false
        },
        //0不顯示下一頁的標題分隔條，顯示則省略。
        showTitle: 0,
        //頁數文字選擇器，標題文字簡略為Page n
        pageNum: "span.current",
        pageNum: (dom) => {
            return num;
        },
        //完整定義標題文字
        title: (dom) => {
            //自定義標題分隔條要顯示的文字，不使用則省略。
            code;
            return titleText;
            //先經過代碼判斷返回obj。
            return {
                ok: (true添加標題,false不添加),
                text: titleText;
            }
        },
        //暫時隱藏元素，當暫停翻頁或最後一頁時取消隱藏。
        hide: "selector",
        //不使用observer時，滾動到距離頁面底部剩餘多少高度px時觸發翻下一頁，預設為當前視窗可視範圍的高度screen.height可省略。
        bottom: 1000,
        //翻頁事件注入的間隔時間ms，預設1000可省略。
        sleep: 1000,
        //1翻頁後添加瀏覽器歷史紀錄，0不添加，預設1可省略。
        history: 1,
        //自動翻頁載入中顯示gif或訊息，gif(預設可省略)，msg顯示在畫面中間的文字訊息。
        loading: "msg",
        //有元素圖片網址放在dataset屬性，IMG元素的src直接使用dataset，DIV、A元素創建style.backgroundImage顯示dataset圖片。
        lazySrc: "selector",
        //下一頁腳本選擇器，將下一頁的腳本代碼插入到當前頁改變變數，不需要則省略。
        script: "//script[contains(text(),'eval')]",
        bF: (dom) => {
            //插入下一頁元素之前要執行的代碼，不需要則省略。
        },
        aF: (dom) => {
             //插入下一頁元素之後要執行的代碼，不需要則省略。
        }
    },
    category: "autoPager"
}
</code></pre>
</details>
<h1>內置函式：</h1>
<details>
    <summary><kbd>「 點擊展開查看 」</kbd></summary>
    <br>
<h2>#一般封裝功能類</h2>
<pre>
<code>//取得任意物件的類型
console.log(typeOf([])); //'Array'
console.log(typeOf({})); //'Object'
typeOf(obj);
</code></pre>
<pre>
<code>//判斷當前是否為觸控裝置
hasTouchEvent
//判斷是否為字串返回布林值
isString(obj);
//判斷是否為數字返回布林值
isNumber(obj);
//判斷是否為布林值返回布林值
isBoolean(obj);
//判斷是否為正規表達式返回布林值
isRegExp(obj);
//判斷是否為物件返回布林值
isObject(obj);
//判斷是否為陣列返回布林值
isArray(obj);
//判斷是否為集合new Set()返回布林值
isSet(obj);
//判斷是否為Promise返回布林值
isPromise(obj);
//判斷是否為ArrayBuffer返回布林值
isArrayBuffer(obj);
//判斷是否為函式返回布林值
isFn(obj);
//判斷是否為DOM元素返回布林值
isEle(obj);
//判斷字串是否為完整的網址返回布林值
isURL(obj);
</code></pre>
<pre>
<code>//lang = meta[property='og:locale'] || document.documentElement.lang 匹配網站語言
lang: "",
//匹配網址和頁面元素，用於規則屬性url和reg是函式的寫法
//t = document.title 匹配標題部分字串，類型可為字串、正規表達式、字串或正規表達式的陣列
t: "",
//n = meta[property='og:site_name'],meta[name='og:site_name'],meta[name='application-name']，從meta匹配網站的名稱，類型可為字串、字串的陣列，首字^匹配開頭，首字$匹配結尾，首字*匹配任意位置
n: "",
//u = document.URL 匹配完整網址，類型可為字串、正規表達式、字串或正規表達式的陣列
u: "",
//h = hosts 匹配網站的域名，類型可為字串、正規表達式、字串或正規表達式的陣列
h: "",
//p = pathname 匹配網址的路徑，類型可為字串、正規表達式、字串或正規表達式的陣列
p: "",
//ap = all pathname 網址的路徑匹配全部字串，類型為字串或正規表達式的陣列
ap: [""],
//pl = pathnamem用/切割後的長度
pl: 4,
//s = search 匹配網址的查詢參數，類型可為字串或正規表達式
s: "",
//eu = exclude url 排除網址的字串，類型可為字串和正規表達式或字串和正規表達式的陣列
eu: "",
//cookie = document.cookie 匹配是否有包含關鍵字串,例如token
cookie: "",
//storage = localStorage 匹配是否含有關鍵屬性key
storage: "",
//e = elements 匹配網頁的元素選擇器，類型可為字串或字串的陣列，如為陣列則網頁必須匹配到陣列裡的所有選擇器
e: "",
//oe = one element 匹配網頁的元素選擇器，類型為陣列，只需匹配到其中一個選擇器
oe: "",
//ee = exclude elements 排除網頁的元素選擇器，類型可為字串或字串的陣列
ee: "",
//st = script text content 匹配非外部引入的script的關鍵字串，類型可為字串、正規表達式、字串或正規表達式的陣列，如為陣列則必須匹配到陣列裡的所有關鍵字串
st: "",
//d = device "m"此規則只適用觸控裝置，"pc"此規則只適用電腦
d: "",
//_next = Next.js框架網頁
_next: true
//規則屬性imgs和customTitle如果是選擇器字串，會自動判斷頁面是否有符合的元素
const object = {
    //String or RegExp or Array [String or RegExp]
    t: [
        "4KHD",
        "包子"
    ],
    //String or RegExp or Array [String or RegExp]
    h: [
        "example.com",
        /^example\.com$/
    ],
    //String or RegExp or Array [String or RegExp]
    p: "",
    //String or RegExp
    s: "",
    //String or Array [String]
    e: [
        "selector"
    ],
    d: "m"
}
fn.checkUrl(object);
</code></pre>
<pre>
<code>//返回選擇器的首個元素，支持CSS/Xpath選擇器
fn.ge("selector");
fn.ge("selector", doc = document);
fn.ge("selector", node);
fn.ge(String, HTMLDocument or HTMLElement);
</code></pre>
<pre>
<code>//返回選擇器的所有元素的陣列，支持CSS/Xpath選擇器
fn.gae("selector");
fn.gae("selector", doc = document);
fn.gae("selector", node);
fn.gae(String, HTMLDocument or HTMLElement);
</code></pre>
<pre>
<code>//返回A選擇器的首個A元素的href
fn.gu("selector");
fn.gu("selector", doc = document);
fn.gu(String, HTMLDocument or HTMLElement);
</code></pre>
<pre>
<code>//返回A選擇器的所有A元素的href的陣列並且去除重複
fn.gau("selector");
fn.gau("selector", doc = document);
fn.gau(String, HTMLDocument or HTMLElement);
</code></pre>
<pre>
<code>//取得元素的字串
//mode
//1返回指定元素的字串(預設)
//2返回指定元素的上一個元素的字串
//3返回指定元素的上上一個元素的字串
fn.gt("selector");
fn.gt("selector", mode = 1, doc = document);
fn.gt(String, Number, HTMLDocument or HTMLElement);
</code></pre>
<pre>
<code>//取得元素的字串
//選擇器為陣列時，依序判斷元素是否存在與字串數是否大於0。
//例如要拿h1,h2的字串，h1元素在前是英文，h2元素在後是中文，想要先拿中文就寫成["h2", "h1"]。
fn.getText("selector");
fn.getText("selector", doc = document);
fn.getText(String or Array, HTMLDocument or HTMLElement);
</code></pre>
<pre>
<code>//刪除指定字串返回字串
//s = selector 元素選擇器
//t = text 文字字串
//d = delete 要刪除的字串，類型可以是字串、正規表達式 、字串或正規表達式的陣列
const objetc = {
    s: String,
    t: String,
    d: String or RegExp or Array [String or RegExp]
}
fn.dt(objetc);
//舉例
//用於刪除元素的字串
{
    s: "h1",
    d: /\(\d+P\)/
}
//用於刪除字串
{
    t: "aaabbb",
    d: "bbb"
}
//用於刪除網頁標題的字串
{
    d: "example.com"
}
</code></pre>
<pre>
<code>//取得非外部引入的script的字串
//searchValue，關鍵字串或正規表達式
fn.fs(searchValue);
fn.fs(searchValue, doc = document);
fn.fs(String or RegExp, HTMLDocument or HTMLElement);

//將__next_f分散成多個script的代碼合併成一個字串
fn.__next_f(doc = document);
fn.__next_f(HTMLDocument);
</code></pre>
<pre>
<code>//Astro 網頁框架，將自訂元素astro-island的props屬性還原成常規的Object。
island("selector", doc = document);
island(String, HTMLDocument or HTMLElement);
</code></pre>
<pre>
<code>//取得元素屬性的值
fn.attr("selector","屬性");
fn.attr("selector","屬性", doc = document);
fn.attr(String, String, HTMLDocument or HTMLElement);
</code></pre>
<pre>
<code>//創建一個DIV用來放圖片，返回DIV
//元素ID，#FullPictureLoadMainImgBox
//pos 0，添加進指定的元素裡面
//pos 1，插入在指定的元素之前
//pos 2，插入在指定的元素之後
//width，指定最大寬度px
fn.createImgBox("selector");
fn.createImgBox("selector", pos = 0, width = null);
fn.createImgBox(String or HTMLElement, Number, Number);
</code></pre>
<pre>
<code>//指定元素選擇器或元素陣列，返回提取出的圖片網址陣列。
//IMG、DIV、A、LINK、P、SPAN、LI、FIGURE、ARTICLE，支持dataset和backgroundImage
//不判斷srcset是因為不是所有網站都遵循srcset屬性的格式
fn.srcs("selector");
fn.srcs("selector", doc = document);
fn.srcs(String, HTMLDocument or HTMLElement);
fn.srcs(Array [HTMLElement]);
</code></pre>
<pre>
<code>//比fn.srcs()多了判斷srcset、data-srcset、data-lazy-srcset屬性
//主要用於提取IMG的srcset屬性
fn.srcsets("img selector");
fn.srcsets("img selector", doc = document);
fn.srcsets(String, HTMLDocument);
fn.srcsets(Array [HTMLImageElement]);
</code></pre>
<pre>
<code>//對document.title的字串修改
//mode
//0返回【刪除指定字串的標題(預設)】
//1返回【字串切割取[0]去前後空白】
//2返回【字串切割[0] + "字串" + 字串切割[1]】
//3返回【字串切割[1] + "字串" + 字串切割[0]】
fn.title("字串");
fn.title("字串", mode, doc = document);
fn.title(String or RegExp, Number, HTMLDocument);
</code></pre>
<pre>
<code>//觀察元素變化執行callback
fn.addMutationObserver(callback, config = MutationObserverConfig, node = document.body);
fn.addMutationObserver(Function or AsyncFunction, Object, HTMLElement);
</code></pre>
<pre>
<code>//將字串或ArrayBuffer解析成document物件
//搭配fetch(url).then(res => res.text())或fetch(url).then(res => res.arrayBuffer())返回的原始碼使用
//使用ArrayBuffer可避免字元亂碼
fn.doc("字串");
fn.doc(String or ArrayBuffer);
</code></pre>
<pre>
<code>//將字串解析成DOM Element，返回DocumentFragment
fn.html("字串");
fn.html(String);
</code></pre>
<pre>
<code>//將字串解析成xml物件
fn.xml("字串");
fn.xml(String);
</code></pre>
<pre>
<code>//顯示簡短訊息
//time ms，0持續顯示
fn.showMsg("字串", time = 1000);
fn.showMsg(String, Number);
</code></pre>
<pre>
<code>//隱藏簡短訊息
fn.hideMsg();
</code></pre>
<pre>
<code>//延遲運行async/await
//time ms
//msg，0不顯示訊息
await fn.delay(time, msg = 1);
fn.delay(Number, Number);
也能用
delay(Number);
</code></pre>
<pre>
<code>//等待元素async/await
//有元素返回元素，選擇器參數為陣列時返回元素陣列，等待逾時返回null。
//sec，逾時的秒數
//ee，排除元素的選擇器，出現排除元素返回null。
await fn.waitEle("selector");
await fn.waitEle("selector", doc = document, sec = 20, ee = null);
fn.waitEle(String or Array, HTMLDocument or HTMLElement, Number, String);
</code></pre>
<pre>
<code>//等待window環境變數，需要等待多個變數時參數為陣列
//max，循環的次數
await fn.waitVar("variable");
await fn.waitVar("variable", max = 200);
fn.waitVar(String or Array [String], Number);
</code></pre>
<pre>
<code>//等待函式寫法，預設最大循環300次100ms，30秒。
//callback返回真假值或物件，undefined、null、NaN識別為false。
//callback參數(document, window)
let callback = (dom, win) => {
    return dom.querySelector("img") && ("jQuery" in win);
};
await fn.wait(callback, num = 300);
fn.wait(Function or AsyncFunction, Number);
</code></pre>
<pre>
<code>//功能基本等同eval()
fn.run("code");
fn.run(String);
</code></pre>
<pre>
<code>//創建空陣列，取代[] for push()的寫法
//num陣列的長度
fn.arr(num);
fn.arr(num, (_, i) => (i + 1));
fn.arr(Number, Function);
</code></pre>
<pre>
<code>//移除元素
//time ms，延遲的時間
//Promise可以用await
fn.remove("selector");
fn.remove("selector", time = 0);

//如果需要多個選擇器並且CSS/Xpath混寫可寫成陣列
let selectors = ["cssSelector" , "XpathSelector"]
fn.remove(selectors, time = 0);
fn.remove(String or Array [String], Number);
</code></pre>
<pre>
<code>//隱藏元素
fn.hideEle("selector");
//如果需要多個選擇器並且CSS/Xpath混寫可寫成陣列
let selectors = ["cssSelector" , "XpathSelector"]
fn.hideEle(selectors);
fn.hideEle(String or Array [String]);
</code></pre>
<pre>
<code>//清除所有setTimeout和setInterval定時器
//用匿名函式對付匿名函式，可以解決一部份不讓人打開F12開發人員工具的問題
//mode0，預設運行全部
//mode1，Function.prototype.constructor = () => {};
//mode2，只清setTimeout;
//mode3，只清setInterval;
fn.clearAllTimer(mode = 0);
fn.clearAllTimer(Number);
</code></pre>
<pre>
<code>//插入樣式，需要先用JS判斷的情況用這個
fn.css("css");
fn.css(String);
</code></pre>
<pre>
<code>//插入A元素;
//url 網址
//selector 元素選擇器或DOM元素
//pos
//0在元素之前
//1在元素之後
//2在元素裡面，最後一個子元素之後
//3在元素裡面，第一個子元素之前。
//text 字串
fn.addUrlHtml("url", "selector", pos = 0, "text");
fn.addUrlHtml(String, String or HTMLElement, Number, String);
</code></pre>
<pre>
<code>//依序自動滾動元素
//selector 元素選擇器
//ms 滾動的間隔時間
//top 1滾動完後返回頂部0部返回
fn.scrollEles("selector", ms = 100, top = 1);
fn.scrollEles(String, Number);

//依序自動滾動元素EX
//selector 元素選擇器
//callback判斷
//time判斷逾時的時間
//top滾動完後返回頂部，0不返回、1不返回，也能指定元素卷軸置頂。
//end頁面底部元素。
//end_time頁面底部元素完全進入視口可視範圍內後，經過多少時間就結束判斷迴圈。
let options = {
    ele: "selector",
    cb: callback,
    time: 5000,
    top: 1 or "selector",
    end: "selector",
    end_time: 2000
};
fn.aotoScrollEles(options);

//callback例子

//ele參數為滾動的元素自身，此例為判斷元素的子元素有沒有出現img[src]
let callback = (ele) => fn.ge("img[src]", ele);

//此例為判斷元素的src屬性是否已經轉為BlobURL
let callback = (img) => /^blob/.test(img.src);

//也可以用於動態捕獲，有些網站會動態創建元素，進入可視範圍才創建新元素，並且可能也會刪除之前創建的元素。
let arr = [];
let options = {
    ele: "img.gallery-item",
    cb: (ele) => {
        if (/\/media\//.test(ele.src)) {
            arr.push(ele.src);
            return true;
        } else {
            return false;
        }
    },
    time: 1000,
};
await fn.aotoScrollEles(options);
return [...new Set(arr)];
</code></pre>
<pre>
<code>//確認元素和圖片網址，嘗試取得網址和補全網址，返回一個object。
{
    ok: Boolean, //成功true失敗false
    src: src //成功返回圖片網址
}
fn.checkImgSrc(HTMLElement);
//可以使用封裝好的fn.getImgSrcArr();
</code></pre>
<pre>
<code>//確認元素有沒有把圖片原始網址放在src以外的屬性，返回一個object。
{
    ok: Boolean, //成功true失敗false
    src: src //成功返回圖片網址
}
fn.checkDataset(HTMLElement);
//可以使用封裝好的fn.getImgSrcArr();
</code></pre>
<pre>
<code>//確認圖片狀態屬性 返回一個object
{
    ok: Boolean, //成功讀取true失敗false
    width: width, //成功返回圖片寬屬性
    height: height //成功返回圖片高屬性
}
await fn.checkImgStatus(src);
fn.checkImgStatus(String);
</code></pre>
<pre>
<code>//確認加了CDN[wsrv.nl || wp.com]的圖片網址是否有效，無效則刪除CDN返回原始來源的圖片網址
await fn.checkImageCDN([圖片網址陣列]);
fn.checkImageCDN(Array);
</code></pre>
<pre>
<code>//網頁圖片src屬性開頭是blob:的，只能通過再繪製轉換來取得，無法繪製跨域的圖片，會出現跨域汙染的錯誤。
//selector，canvas、img元素選擇器
//type轉換的圖片類型"image/jpeg"、"image/webp"、"image/png"
//quality 壓縮比率 0 ~ 1
//返回BlobURL
fn.imgToBlobURL("selector", type = "image/jpeg", quality = 1);
fn.imgToBlobURL(String, String, Number);
//例子
[...fn.gae(".mh_comicpic img[src^=blob]")].map(e => fn.imgToBlobURL(e));
</code></pre>
<pre>
<code>//封裝fn.imgToBlobURL函式。
//selector，canvas、img元素選擇器
//type轉換的圖片類型"image/jpeg"、"image/webp"、"image/png"
//quality 壓縮比率 0 ~ 1
//返回BlobURL陣列
fn.imgBlobUrlArr("selector", type = "image/jpeg", quality = 1);
fn.imgBlobUrlArr(String, String, Number);
//例子1
fn.imgBlobUrlArr(".mh_comicpic img[src^=blob]");
//例子2
fn.imgBlobUrlArr(".image>img");
</code></pre>
<h2>Classes ElementNode</h2>
<pre>
<code>//selector 可以是CSS或XPath
//contextNode 可以是元素節點或CSS或XPath選擇器，是選擇器則為選擇器返回的首個元素節點。
new ElementNode(selector, contextNode);
q(selector, contextNode);

//selector的特殊寫法
//cssSelector:text:字串判斷A|字串判斷B
//以元素的textContent做判斷
.ph-active a[href$=html]:text:下一页|下一頁

//selector的特殊物件寫法
//cssSelector、textPart可以是字串也能是陣列
//以元素的textContent做判斷
{
    s: cssSelector,
    t: textPart
}
//fn.ge()也接受物件寫法，但以outerHTML做判斷

//實例屬性
nodes // 所有元素節點的陣列
all // 所有元素節點的陣列
node // 陣列的首個元素
one // 陣列的首個元素
has // 元素是否存在
length // 陣列長度
len // 陣列長度

//實例方法
at(i) // 返回元素陣列的第幾個
attr(key, cb(attr)) // 返回首個元素的屬性
attrs(key, cb(attr)) // 返回元素的屬性陣列
data(d) // 返回首個元素的dataset屬性
datas() // 返回首個元素的所有dataset屬性的一個Object
find(cb) // 返回尋找到符合條件的首個元素
finds(cb) // 返回尋找到符合條件的元素陣列
for(cb) // 迴圈處理
map(cb) // 等同Array的map
filter(cb) // 篩選元素會改變實例屬姓，返回this。
remove(i) // 從DOM移除元素，未填i則移除全部。
hide(i) // 隱藏元素，未填i則隱藏全部。
show(i) // 顯示被hide隱藏的元素，未填i則顯示全部。

//GET 方法
next // 返回首個元素的nextElementSibling
prev // 返回首個元素的previousElementSibling
src // 返回首個元素的src，會判斷惰性載入屬性。
srcs // 返回元素陣列的src，會判斷惰性載入屬性。
currentSrc // 返回首個元素的currentSrc
currentSrcs // 返回元素陣列的currentSrc
srcset // 返回首個元素的srcset，如果沒有會判斷惰性載入屬性。
srcsets // 返回元素陣列的srcset，如果沒有會判斷惰性載入屬性。
bg // 返回首個元素的背景圖片
bgs // 返回元素陣列的背景圖片
url // 返回首個元素的href
urls // 返回元素陣列的href
text // 返回首個元素的textContent
texts // 返回元素陣列的textContent，去除無效、空值、重複
firstText // 返回首個元素的childNodes中的第一個文字節點的textContent
num // 返回首個元素的textContent中的第一組數字
maxNum // 從元素陣列的textContent中提取最大的數字
val // 返回首個元素的value屬性
vals // 返回元素陣列的value屬性，去除無效、空值、重複
json // 返回首個元素的textContent並嘗試用JSON.parse()解析成json。
reverse // 反轉陣列
</code></pre>
<h2>Classes Code</h2>
<pre>
<code>//遍歷script找代碼
//key關鍵字串
//key參數如果是陣列需匹配到陣列裡的所有關鍵字串
new Code(key, dom = document);

//實例屬性
raw // 找到的代碼字串

//實例方法
// new Code(key)用的key會記憶，後續緊接調用的實例方法可以省略key直接code.obj()進行轉換;
parse(key) // 從this.raw切出前後()閉合，執行代碼，將結果寫入this.raw，返回this。
json(key) // 從this.raw切出前後{}閉合，執行代碼，返回物件。
obj(key) // 從this.raw定位關鍵字之後的{}閉合，返回物件。
arr(key) // 從this.raw定位關鍵字之後的[]閉合，返回陣列。
str(key) // 從this.raw定位關鍵字之後的字串，返回字串。
num(key) // 從this.raw定位關鍵字之後的數字，返回數字。
fn(key) // 從this.raw定位關鍵字之後的函式，執行並返回結果。
slice(separators) // 從this.raw進行代碼切割，separators是一個字串陣列，陣列長度最少是2，依序定位字串位置，不保留首尾只留中間，返回切割出的字串。

//靜態方法
//key參數如果是陣列，返回索引0的key的資料。
Code.find(key, dom) // 返回根據key找到的首個代碼字串
Code.parse(key, dom) // 從找到的代碼切出前後()閉合，執行代碼，返回結果。
Code.json(key, dom) // 從找到的代碼切出前後{}閉合，執行代碼，返回物件。
Code.obj(key, dom) // 定位關鍵字之後的{}閉合，返回物件。
Code.arr(key, dom) // 定位關鍵字之後的[]閉合，返回陣列。
Code.str(key, dom) // 定位關鍵字之後的字串，返回字串。
Code.num(key, dom) // 定位關鍵字之後的數字，返回數字。
Code.fn(key, dom) // 定位關鍵字之後的函式，執行並返回結果。
Code.slice(key, separators, dom) // 代碼切割，separators是一個字串陣列，陣列長度最少是2，依序定位字串位置，不保留首尾只留中間，返回切割出的字串。
</code></pre>
<h2>Classes _NextJS</h2>
<pre>
<code>//取出Next.js框架雜亂的代碼
//new _NextJS(dom)

//調用時無須new
NextJS(dom)

//實例屬性
parsedObjects // 解析出的所有物件陣列

//實例方法
code() // 代碼字串合併後的單一代碼字串
findArray(key) // 定位關鍵字之後的[]閉合，返回陣列。
find(key, index = null) // 返回含有關鍵物件key的物件陣列，有填index就只取陣列index的物件。
finds(key = [], index = null) // 返回符合關鍵物件key其中之一的物件陣列，有填index就只取陣列index的物件。
every(key = [], index = null) // 返回符合所有關鍵物件key的物件陣列，有填index就只取陣列index的物件。
</code></pre>
<h2>#網路要求功能類</h2>
<pre>
<code>//Fetch API 封裝
//返回字串
hr.text(url, detail = {})
//返回JSON
hr.json(url, detail = {})
//返回Blob
hr.blob(url, detail = {})
//返回ArrayBuffer
hr.ab(url, detail = {})
</code></pre>
<pre>
<code>//xhr抓取圖片元素，返回圖片網址 (只支持靜態網頁，無法跨域請求)
//max填入用fn.gt()取得最大頁數的數字，或想辦法算出最大頁數的數字。
//mode網址頁碼數字遞增模式
//第一頁 ==> 第二頁
//mode1(預設)
.html ==> .html?page=2
 ==> ?page=2
//mode2
.html ==> /2.html
//mode3
.html ==> _1.html
//mode4
/ ==> /2/
//mode"4"
 ==> /2
//mode5
.html ==> -2.html
//mode"5"
-1.html ==> -2.html
//mode6
?p=1 ==> ?p=2
//mode7
/1 ==> /2
.html ==> .html/2
//mode8
==> &page=1
//mode"8"
==> &page=2
//mode9
.html ==> _2.html
//mode10
.html ==> .html/2
//mode11
/ ==> /2.html
/1.html ==> /2.html
//mode12
/ ==> /2.htm
/1.htm ==> /2.htm
//mode13
-1-* ==> -2-*
//mode14
/1/ ==> /2/
//mode15
/ ==> /index_2.html
/index.html ==> /index_2.html
//mode16
 ==> /2#list
//mode17
.htm ==> _2.htm
//mode18
/ ==> /page/2/
//mode19
-1 ==> -2
//mode20
 ==> -p-2
//IMG、DIV、A、LINK、P、SPAN、LI、FIGURE、ARTICLE，9種元素會先判斷有沒有圖片網址放在dataset屬性，如果沒有IMG取src屬性，A、LINK取href屬性。
//第二個參數是元素選擇器，會嘗試從單一元素或多個元素過濾取得的元素字串裡的最大數字，元素含有尾頁、尾页、Last、End字串，會提取href的最後一個數字或href查詢參數的page。
hr.getImg("元素選擇器", 元素選擇器 或 max, mode, 請求發送的間隔毫秒)
hr.getImg("selector", max, mode = 1, time = 100);
hr.getImg(String, String or Number, Number, Array [String or RegExp, String] or null, Number);

//獨立出來的可調用函式，返回修改後的連結
fn.getModeUrl("url", mode, num);
</code></pre>
<pre>
<code>//xhr抓取圖片元素，返回圖片網址的陣列
//hr.getImgO基本同hr.getImg，但使用單線程獲取網頁,能設置獲取網頁的間隔時間，類翻頁模式。
//IMG、DIV、A、LINK、P、SPAN、LI、FIGURE、ARTICLE，9種元素會先判斷有沒有圖片網址放在dataset屬性，如果沒有IMG取src屬性，A、LINK取href屬性。
hr.getImgO("元素選擇器", 元素選擇器 或 max, mode, time(延遲請求下一頁的時間預設200毫秒), "替換頁碼條元素", 0(不顯示獲取訊息))
hr.getImgO("selector", maxPage = 1, mode = 1, time = 200, paginationEle = null, msg = 1)
hr.getImgO(String, String or Number, Number, Array [String or RegExp, String] or null, Number, String or null, Number);
</code></pre>
<pre>
<code>//xhr抓取圖片元素，返回圖片網址的陣列
//mode
//0多線程(預設)
//1單線程，選擇器是字串會把當前頁面的A元素替換成IMG
//2單線程，類翻頁模式
//數字大於等於100，請求間隔模式單位毫秒。
//A元素選擇器的href屬性不能是#和javascript或onclick監聽點擊事件，必須是一般的http連結。
//A元素參數可以傳入自己創建的網址陣列
//IMG、DIV、A、LINK、P、SPAN、LI、FIGURE、ARTICLE，9種元素會先判斷有沒有圖片網址放在dataset屬性，如果沒有IMG取src屬性，A、LINK取href屬性。
hr.getImgA("元素選擇器", "A元素選擇器", mode, 0 不顯示獲取訊息)
hr.getImgA("selector", "a selector", mode = 0, showMsg = 1);
hr.getImgA("元素選擇器", "A元素選擇器");
hr.getImgA("元素選擇器", [網址陣列]);
hr.getImgA(String, String or Array, Number, , Array [String or RegExp, String] or null, Number);
</code></pre>
<pre>
<code>//xhr抓取圖片元素，可跨域抓圖片，返回圖片網址的陣列
//IMG、DIV、A、LINK、P、SPAN、LI、FIGURE、ARTICLE，9種元素會先判斷有沒有圖片網址放在dataset屬性，如果沒有IMG取src屬性，A、LINK取href屬性。
hr.getImgCorsA("元素選擇器", "A元素選擇器", time = 100);
hr.getImgCorsA("元素選擇器", [網址陣列], time = 100);
hr.getImgCorsA(String, String or Array, Number);
</code></pre>
<pre>
<code>//翻頁模式聚集圖片或是含A元素的預覽縮圖然後hr.getImgA()，返回包含第一頁的元素陣列
hr.getNP("元素選擇器", "下一頁元素元素選擇器或函式", "判斷為最後一頁的元素選擇器或函式", "替換元素選擇器", time(延遲請求下一頁的時間預設0毫秒), dataset = null, 顯示訊息 = 1)
//判斷為最後一頁的函式舉例
//參數doc是下一頁的document
const last = doc => {
    let ele = fn.ge("#showmore", doc);
    return ele.dataset.page >= ele.dataset.max;
}
const last = doc => {
    let currentPage = fn.ge("#pagenum", doc).innerText.match(/\d+/)[0]; //下一頁的當前頁數
    let totalPage = fn.ge("#pagenum", doc).innerText.match(/\/(\d+)/)[1]; //下一頁的最大頁數
    return currentPage >= totalPage ? true : false; //當前頁數大於等於最大頁數是最後一頁
}
await hr.getNP("selector", "nextLinkEle", lastEle, "paginationEle", time, dataset, msg);
await hr.getNP("selector", "nextLinkEle");
hr.getNP(String, String, String or Function or AsyncFunction, String or null, Number, String, Number);
//用在規則imgs
//應用在包子漫畫的用法
imgs: async () => {
    await hr.getNP(".comic-contain>div:not(.mobadsq)", "//a[contains(text(),'下一頁') or contains(text(),'下一页')]", null, ".comic-chapter>.next_chapter");
    let arr = [...fn.gae(".comic-contain amp-img")].map(e => e.getAttribute("src"));
    return [...new Set(arr)]
}
//應用在小黃書的用法
imgs: async () => {
    await hr.getNP(".photos>a", ".pager a[current=true]+a:not(.next)", null, ".pager");
    return [...fn.gae(".cr_only")].map(e => e.src.replace("_600x0", ""));
}
</code></pre>
<pre>
<code>//xhr獲取元素，不局限於圖片
//links，A元素選擇器或網址陣列
//selector要獲取的元素選擇器
//targetEle = null，返回元素陣列
//"targetEle"目標元素選擇器清空此元素放入allEle
//["targetEle", pos] targetEle目標元素選擇器，pos放在此元素的位置，0裡面1之前2之後
//removeEle完成所有請求後要移除頁面元素的選擇器
//time請求發送的間隔毫秒，設置為0則單線程請求
await hr.getEle([links], "selector", targetEle = null, removeEle = null, time = 100);
hr.getEle(String or Array, String, null or String or Array [String, Number], null or String, Number);
//跨域
await hr.getCorsEle([links], "selector", targetEle = null, removeEle = null, time = 100);
hr.getCorsEle(String or Array, String, null or String or Array [String, Number], null or String, Number);
</code></pre>
<pre>
<code>//取得代碼並創建script注入到當前頁面，返回代碼字串。
let obj = {
    cors: true, //跨域
    mode: "dom", //模式，要遍歷script搜索關鍵字用"dom"
    key: "str" //搜索的關鍵字串或正規表達式
};
hr.getCode("url", obj);
//例子1，同網域的連結找含有"Image_List"的script
hr.getCode("url", {
    mode: "dom",
    key: "Image_List"
});
//例子2，注入jQuery依賴庫
hr.getCode("https://code.jquery.com/jquery-3.7.1.min.js", {
    cors: true
});
</code></pre>
<pre>
<code>//使用Fetch API，返回經過文字編碼的document，避免字元亂碼。
//無法修改User-Agent
hr.fetchDoc("url", details = {});
hr.fetchDoc("url").then(doc => {
    console.log("測試doc", doc);
})
hr.fetchDoc(String, Object);
</code></pre>
<pre>
<code>//使用Promise封裝GM_xmlhttpRequest，返回經過文字編碼的document，避免字元亂碼，需要跨域時使用。
hr.xhrDoc("url", details = {})
hr.xhrDoc("url", {
    headers: {
        "Referer": location.href,
        "User-Agent": navigator.userAgent
    }
})
hr.xhrDoc("url").then(doc => {
    console.log("測試doc", doc);
})
hr.xhrDoc(String, Object);
</code></pre>
<pre>
<code>//使用Promise封裝GM_xmlhttpRequest
//需要跨域CORS、更改參照頁，更改瀏覽器UA時可用。
hr.gm("url", details = {});
hr.gm("url", {
    responseType: "json"
}).then(json => {
    console.log("測試json", json);
})
hr.gm("url", {
    responseType: "blob"
}).then(blob => {
    console.log("測試blob", blob);
})
hr.gm(String, Object);
</code></pre>
<pre>
<code>//使用Promise封裝GM_xmlhttpRequest
//只取得回應標頭，不接收完整資料，快速確認連結的存活狀態。
hr.xhrHEAD("url");
let status = await hr.xhrHEAD("url").then(res => res.status);
let res = await hr.xhrHEAD("url");
let status = res.status;
if (status == 200) {
    code
} else if (status == 404) {
    code
}
hr.xhrHEAD(String);
</code></pre>
<pre>
<code>//使用Promise封裝GM_xmlhttpRequest
//傳入連結陣列抓取免空圖床的圖片，返回圖片網址的陣列
//imx.to、imagebam、postimg...等等
hr.getImageHost([links]);
hr.getImageHost(Array);
</code></pre>
<h2>#Iframe框架載入功能類</h2>
<pre>
<code>//必須同源不能跨域

//劫持JSON.parse
jsonHooker((text, parse, resolve) => {}, url = location.href);

//單條件例子
jsonHooker((text, parse, resolve) => {
    if (text.includes('"images_link"')) {
        resolve(parse(text).images_link);
    }
});

//多條件例子
let data = {};
let a = "viewerTitle",
    b = "pages";
return jsonHooker((text, parse, resolve) => {
    if ([a, b].some(t => text.includes(t))) {
        Object.assign(data, parse(text));
    }
    if ([a, b].every(k => k in data)) {
        resolve(data);
    }
});

//劫持Fetch API
fetchHooker((text, url, resolve) => {}, url = location.href);

//劫持XMLHttpRequest
xhrHooker((text, url, resolve) => {}, url = location.href);
</code></pre>
<pre>
<code>//必須同源不能跨域
//使用Promise封裝iframe框架，讓調用iframe框架能像fetch的寫法
const details = {
    hide: true, //框架不可見，創建框架後頁面會滾動至底部而且不需要等待元素時使用
    loadTime: 1000, //框架onload後的給予的讀取時間
    timeout: 30000, //框架載入逾時的時間
    waitEle: "img", //指定等待框架直至出現該元素的選擇器
    waitVar: "newImgs", //指定等待框架直至出現該環境變數
    wait: (dom, frame) => isArray(frame?.params?.images),//等待框架出現特定的屬性
    cb: async (dom, frame) => {
        console.log(dom); //iframe的document
        console.log(frame); //iframe的contentWindow
        //同源可以先行對iframe創建script注入代碼，修改contentWindow屬性環境變數，修改document文檔
    }
}
const iframe = await hr.iframe("url", details);
const {
    dom, //iframe的document
    frame //iframe的contentWindow
} = iframe;
const srcs = frame.newImgs;
console.log(srcs);

hr.iframe("url", details).then(object => {
    const {
        dom,
        frame
    } = object;
    console.log(dom);
    console.log(frame);
});

hr.iframe(String, Object);
</code></pre>
<pre>
<code>//必須同源不能跨域
//使用Promise封裝iframe框架，返回iframe框架的document。
//selector元素選擇器指定等待到元素出現(必須)
//timeout框架載入逾時的時間
await hr.iframeDoc("url", "selector", timeout = 5000);
hr.iframeDoc(String, String, Number);
</code></pre>
<pre>
<code>//必須同源不能跨域
//使用Promise封裝Fetch API搭配iframe框架，返回iframe框架的document。
//fetch()取得html原始碼傳入iframe框架，需要用iframe框架加載網頁，網站卻又容易卡住逾時時使用，fetch()逾時524或發生400以上錯誤碼，自動重試。
//selector元素選擇器指定等待到元素出現(必須)
//timeout框架載入逾時的時間
await hr.iframeSrcDoc("url", "selector", timeout = 5000);
hr.iframeSrcDoc(String, String, Number);
</code></pre>
<pre>
<code>//必須同源不能跨域
//使用Promise封裝iframe框架，等待至指定的環境變數出現，返回iframe框架的contentWindow。
let iframe = await hr.iframeVar("url", "declares", loadTime = 1000);
hr.iframeVar(String, String, Number);
</code></pre>
<pre>
<code>//使用iframe單一線程獲取元素，不局限於圖片，返回元素陣列
//links，A元素選擇器或網址陣列
//selector要獲取的元素選擇器
//["targetEle", pos] targetEle目標元素選擇器，pos放在此元素的位置，0裡面1之前2之後，類翻頁模式。
//time請求發送的間隔毫秒
await hr.getEleF([links], "selector", targetEle = null);
hr.getEleF(String or Array, String, null or Array [String, Number]);
</code></pre>
<pre>
<code>//hr.getImgIframe基本同hr.getImg，使用iframe框架單線程獲取網頁,能讓網頁運行必要的javaacript。
hr.getImgIframe("圖片元素選擇器", 元素選擇器 或 max, mode, "替換頁碼條元素", time(給予框架讀取的時間), 0 不顯示獲取訊息)
hr.getImgIframe("img selector", max, mode, paginationEle = null, time = 1000, showMsg = 1)
hr.getImgIframe(String, String or Number, Number, String or  null, Number, Number)
</code></pre>
</details>
<h1>備忘筆記：</h1>
<details>
    <summary><kbd>「 點擊展開查看 」</kbd></summary>
    <br>
<h2>#javaScript</h2>
<pre>
<code>// 運算式與運算子
<a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators">MDN Expressions and operators 文檔</a>

// URL相關
<a href="https://developer.mozilla.org/en-US/docs/Web/API/URL/URL">MDN URL 文檔</a>
<a href="https://developer.mozilla.org/en-US/docs/Web/API/URLSearchParams">MDN URLSearchParams 文檔</a>
<a href="https://developer.mozilla.org/en-US/docs/Web/API/Navigation_API">MDN Navigation API 文檔</a>

<a href="https://developer.mozilla.org/en-US/docs/Web/API/Element">MDN Element 文檔</a>
// 元素
e.remove() // 移除
e.closest(css) // 往上找最近的元素
e.innerText // 元素css渲染後的字串
e.textContent // 元素無渲染的字串
e.getAttribute("")  // 取元素屬性
e.childNodes // 所有子節點
e.children // 所有子元素
e.parentNode // 父節點
e.parentElement // 父元素
e.firstChild // 第一個子節點
e.firstElementChild // 第一個子元素
e.lastChild // 最後一個子節點
e.lastElementChild // 最後一個子元素
e.nextSibling // 下一個節點
e.nextElementSibling // 下一個元素
e.previousSibling // 上一個節點
e.previousElementSibling // 上一個元素
e.prepend(new node); // 在目前元素的第一個子節點之前插入一組Node物件或字串。字串將以等效的Text節點插入。
e.append(new node); // 在當前Element的最後一個子節點之後插入一組Node物件或字串物件。被插入的字串物件等價為Text節點。
e.before(new node); // 在其父節點的子節點清單中插入一些Node或String物件。插入位置為該節點之前。String物件會被以Text的形式插入。
e.after(new node); // 在其父節點的子節點清單中插入一些Node或String物件。插入位置為該節點之後。String物件會被以Text的形式插入。

e.insertAdjacentHTML(position, html);
e.insertAdjacentText(position, text);
e.insertAdjacentElement(position, new node);

/*
position

'beforebegin'：目標元素之前。
'afterbegin'：目標元素內部的第一個子節點之前。
'beforeend'：目標元素內部的最後一個子節點之後。
'afterend'：目標元素之後。
*/

<a href="https://developer.mozilla.org/en-US/docs/Web/API/Node">MDN Node 文檔</a>
e.appendChild(e);
e.parentNode.insertBefore(new node, e); // 新節點插入在元素之前
e.parentNode.insertBefore(new node, e.nextSibling);; // 新節點插入在元素之後
e.replaceChild(new node, old node); // 替換子元素
e.cloneNode(true); // 複製節點

<a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String">MDN String 文檔</a>
// 字串
String(object) // 物件轉字串
str.replace("a", "b") // 替換字串
str.replaceAll("a", "b") // 替換全部字串
str.trim() // 字串去前後空白
str.match(/reg/) // 正規表達式匹配字串
/reg/.exec(str) // 正規表達式匹配字串
str.split("/") // 字串切割成陣列
str.slice(0, 1) // 字串切割
str.startsWith(text) // 字串開頭包含
str.endsWith(text) // 字串結尾包含
str.includes(text) // 字串包含
str.indexOf("a") // 搜索索引
str.search(/reg/) // 正規表達式搜索索引
str.lastIndexOf("z") // 搜索字串所在位置的最後索引
str.toUpperCase() // 字串轉大寫
str.toLowerCase() // 字串轉小寫
/reg/.test(str) // 正規表達式判斷

<a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number">MDN Number 文檔</a>
// 數字
Number(object) // 物件轉數字

<a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math">MDN Math 文檔</a>
Math.ceil(total / 33) // 無條件進位

<a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array">MDN Array 文檔</a>
// 陣列
arr.at(0) // 取陣列索引的元素，不改變長度 arr[0]
arr.shift() // 移除並返回陣列的第一個，會改變長度
arr.pop() // 移除並返回陣列的最後一個，會改變長度
arr.unshift(e)  // 陣列添加元素至開頭
arr.push(e)  // 陣列添加元素至末端
arr.join("/") // 陣列合併成字串
arr.indexOf(object)  // 搜索陣列裡物件的索引
arr.includes(object) // 陣列包含
arr.slice(0, 1) // 陣列切割
arr.flat() // 合併陣列裡的多個陣列
arr.reverse() // 反轉陣列
arr.with(index, value) // 替換元素返回新的陣列
arr_a.concat(arr_b) // 陣列合併
[...arr_a, ...arr_b] // 陣列合併
arr.entries() // 陣列拆成索引和值 [a, b, c] > [[0, a], [1, b], [2, c]]
arr.forEach((e, i, a) => {}) // 遍歷處理
arr.map((e, i, a) => {}) // 遍歷加工
arr.filter((e, i, a) => {}) // 遍歷篩選
arr.find((e, i, a) => {}) // 遍歷找符合條件的第一個元素
arr.findIndex((e, i, a) => {}) // 遍歷找符合條件的第一個索引
arr.findLast((e, i, a) => {}) // 遍歷往回找符合條件的第一個元素
arr.findLastIndex((e, i, a) => {}) // 遍歷往回找符合條件的第一個索引
arr.every((e, i, a) => {}) // 遍歷判斷全部符合條件
arr.some((e, i, a) => {}) // 遍歷判斷其中之一符合條件
arr.sort((a, b) => a - b) // 排序

<a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object">MDN Object 文檔</a>
// 物件
Object.keys(object) // 物件取key變陣列 [key]
Object.values(object) // 物件取value變陣列 [value]
Object.entries(object) // 物件轉陣列{key: value} > [[key, value]]
Object.fromEntries(array) // 陣列轉物件[[key, value]] > {key: value}

<a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements">MDN Statements and declarations 文檔</a>
// 迴圈
for (let i = 0, n = arr.length; i < n; i++) cb(arr[i]);
for (let e of arr) cb(e);
for (let [i, e] of arr.entries()) cb(i, e);
while(true) {}
do {} while(true)
break; // 跳出
continue; // 跳過
try {} catch (e) {} // 嘗試

<a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise">MDN Promise 文檔</a>
// Promise
new Promise((resolve, reject) => {}).then(() => {
    // 解決
}).catch(() => {
    // 拒絕
}).finally(() => {
    // 不論解決拒絕
});
Promise.race(iterable) // 一個解決或拒絕
Promise.all(iterable) // 等待全解決
Promise.allSettled(iterable) // 等待全解決或拒絕
/**
  * 與Promise.all(iterable).then(([value_a, value_b]) => {});取值的方法不同
  * Promise.allSettled(iterable).then(([{
        value: value_a
    }, {
        value: value_b
    }]) => {});
*/

// 方法
atob("") // 解碼Base64
JSON.parse(str) // json字串轉物件
JSON.stringify(object) // 物件轉json字串
decodeURIComponent() //URI解碼
encodeURIComponent() //URI編碼
</code></pre>
<h2>#CSS</h2>
<pre>
<code><a href="https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors">MDN CSS selectors 文檔</a>
<a href="https://www.runoob.com/cssref/css-selectors.html">菜鸟教程 CSS 选择器文檔</a>
// CSS
*:first-child // 不同標籤的第一個元素
a:first-of-type // 同標籤的第一個元素
*:last-child // 不同標籤的最後一個元素
a:last-of-type // 同標籤的最後一個元素
*:nth-child(n) // 不同標籤的第幾個元素
a:nth-of-type(n) // 同標籤第幾個元素
*:nth-last-child(n) // 不同標籤最後往前的第幾個元素
a:nth-last-of-type(n) // 同標籤最後往前的第幾個元素
*:nth-child(n+1):nth-child(-n+999) // 第幾個到第幾個元素
.item:nth-of-type(odd) // 奇數
.item:nth-of-type(even) // 偶數
*:not(css) // 元素不包含id,class,[屬性],:偽類
*:has(css) // 元素包含子元素
*:not(:has(css)) 元素不包含子元素
css+css // 相鄰的元素
css~css // 之後的元素
!important // 優先級
</code></pre>
<h2>#XPath</h2>
<pre>
<code><a href="https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors">MDN XPath 文檔</a>
<a href="https://www.w3schools.com/xml/xpath_syntax.asp">W3Schools XPath Syntax 文檔</a>
<a href="https://www.w3schools.com/xml/xpath_axes.asp">W3Schools XPath Axes 文檔</a>
<a href="https://www.w3schools.com/xml/xpath_operators.asp">W3Schools XPath Operators 文檔</a>
/* 元素文字 */
//a[text()='下一話']

/* 元素包含文字 */
//a[contains(text(),'下一話')]

/* 元素包含完整屬性 */
//a[@class='next-page']

/* 元素包含部分屬性 */
//a[contains(@class,'next')]

/* 元素屬性開頭包含 */
//a[starts-with(@href,'/read/')]

/* 元素不包含屬性 */
//a[not(@class)]

/* 元素包含子元素 */
//a[[div[img]]]

/* 父元素 */
//a/parent::li

/* 元素之後 */
//a/parent::li/following-sibling::li[1]/a

/* 元素之前 */
//a/parent::li/preceding-sibling::li[1]/a
</code></pre>
</details>
<h1>圖介：</h1>
<p>在頁面左下添加了一個圖片下載按鈕</p>
<img src="https://s3.bmp.ovh/imgs/2025/07/30/5225d00c7abb3bdb.png">
<p>點擊後會彈出篩選UI</p>
<img src="https://s3.bmp.ovh/imgs/2025/09/09/06a2eeb3b5abb71e.jpg">
<p>點下載按鈕後就會開始下載壓縮打包圖片</p>
<img src="https://s3.bmp.ovh/imgs/2025/07/30/a0eef4c46d8833dd.png">
<p>右鍵點擊圖示複製圖片網址，如果規則insertImg為手動模式，按右鍵是先插入全部圖片，第二次按才是複製圖片網址。</p>
<p>中鍵點擊圖示匯出網址MediaURLs.txt文件</p>
<p>手機用的移動畫廊簡易圖片瀏覽模式。</p>
<img src="https://s3.bmp.ovh/imgs/2025/09/09/bc13f9e7f7947eb8.jpg">
<h1>手動模式說明：</h1>
<p>部分規則因種種原因寫成了手動規則</p>
<h3>手動操作頁面聚圖：</h3>
<strong>PC：</strong>
<p>特徵是頁面有左下圖示和浮動選單</p>
<p>1.對頁面左下圖示按滑鼠右鍵</p>
<p>2.鍵盤快捷鍵按1</p>
<p>3.浮動選單按鈕的插入圖片，插入圖片後該選單項會移除。</p>
<strong>Mobile：</strong>
<p>特徵是頁面只有左下圖示</p>
<p>按住頁面的其中一張圖片超過500毫秒</p>
<h3>捕獲模式：</h3>
<img src="https://s3.bmp.ovh/imgs/2025/07/30/91ce59ec7577b23c.jpeg">
<p>當頁面不適合插入圖片時為此模式，只能透過各個功能入口進入看圖模式</p>
<strong>PC：</strong>
<p>特徵是頁面有左下圖示、浮動選單、右下捕獲之眼圖示</p>
<p>開啟篩選UI：點擊左下圖示或浮動選單篩選下載或快捷鍵F</p>
<p>開啟影子畫廊：浮動選單影子畫廊或快捷鍵G</p>
<p>開啟分頁畫廊：點擊右下眼睛圖示或浮動選單分頁畫廊或快捷鍵8</p>
<strong>Mobile：</strong>
<p>特徵是頁面有左下圖示、右下捕獲之眼圖示</p>
<p>開啟篩選UI：點擊左下圖示</p>
<p>開啟分頁畫廊：點擊右下眼睛圖示或先開啟篩選UI點擊上面的分頁畫廊按紐。</p>
<h1>腳本有綁定按鍵</h1>
<p>數字鍵 0 僅彈出標題輸入框，輸入或修改後開始下載</p>
<p>數字鍵 1 複製圖片網址或手動模式的插入圖片</p>
<p>數字鍵 2 滾動至第一張大圖</p>
<p>數字鍵 3 一鍵下載</p>
<p>數字鍵 4 滾動至最後一張大圖</p>
<p>數字鍵 5 切換圖片顯示模式，原始模式和並排模式</p>
<p>數字鍵 6 有自訂函式或自動滾動元素規則時調用</p>
<p>數字鍵 7 匯出網址MediaURLs.txt文件</p>
<p>數字鍵 8 開啟新空白頁載入圖集圖片</p>
<p>數字鍵 9 開啟自訂網站收藏集</p>
<p>數字鍵 - 減鍵圖片以10%為單位比例縮小，會記憶縮放比例</p>
<p>數字鍵 + 加鍵圖片以10%為單位比例放大，會記憶縮放比例</p>
<p>數字鍵 . 點鍵取消縮放恢復為自動</p>
<p>數字鍵 * 乘鍵顯示選項設定。</p>
<p>數字鍵 / 除鍵初始化當前網站的設定。</p>
<p>F鍵 開啟篩選下載UI。</p>
<p>G鍵 開啟Shadow DOM畫廊，Fancybox5與網站燈箱插件衝突時調用Iframe畫廊。</p>
<p>I鍵 開啟Iframe畫廊。</p>
<p>Esc鍵 可中途取消當前的圖片下載和終止6的自動滾動元素。</p>
<p>Delete鍵 並排模式下當為漫畫分類和並排數為2的H漫分類，用於切換隱藏顯示第一張圖片，當沒有剛好並成雙頁跨頁大圖時使用。</p>
<p>組合鍵 Ctrl + . 開始或取消自動下載，網站需有必要的相關規則。</p>
<p>組合鍵 Ctrl + Alt + T 頁面選取文字後，按此快捷鍵可以快速設定為腳本用的圖集標題，沒有選取文字也會彈出輸入框能手動輸入自訂標題。</p>
<br>
<p>按1，複製圖片網址，如果設置了insertImg為手動，按1、Enter是插入圖片，第二次按是複製圖片網址。</p>
<p>按2，滾動至腳本插入的第一張大圖</p>
<p>按3，一鍵下載，跳過自定義標題的步驟。</p>
<br>
<p>PS：需重複獲取圖片的規則，按1無法複製圖片網址，需點擊頁面功能按鈕或浮動選單按鈕的複製圖址。</p>
<h1>圖片檢視模式</h1>
<h3>1.圖片置中模式</h3>
<p>上方向鍵滾動到目前的上一張圖、下方向鍵滾動到目前的下一張圖</p>
<h3>2.圖片並排模式</h3>
<p>上方向鍵滾動到目前的上一排圖、下方向鍵滾動到目前的下一排圖</p>
<p>漫畫分類當滾動至最後一排後，繼續按下方向鍵會嘗試前往下一集。</p>
<p>所謂的目前是變數記憶的位置，並非當前瀏覽範圍的位置，滑鼠滾動變換位置不會改變變數。</p>
<p>按了上方向鍵和下方向鍵以外的鍵後會再從頭開始滾動。</p>
<br>
<p>如果漫畫站的圖片並排後，圖片高度小於大於瀏覽範圍的高度，需要手動調整瀏覽器的縮放來適配達到最佳的觀看效果。</p>
<p>Chrome內建的縮放跨度太大，建議安裝縮放 for Google Chrome，可以以10%、5%來縮放</p>
<h3>3.Fancybox模式</h3>
<p>點擊腳本插入的圖片開啟Fancybox圖片燈箱展示功能</p>
<p>右和下方向鍵下一張圖(不會觸發前往下一頁)，左和上方向鍵上一張圖(不會觸發前往上一頁)。</p>
<h3>4.分頁畫廊模式</h3>
<p>左下有浮動選單區塊，鼠標懸停彈出顯示。</p>
<p>數字鍵 0 切換為圖片高度符合視口高度的預設模式</p>
<p>數字鍵 1 切換為單圖置中模式</p>
<p>數字鍵 2 切換為小尺寸圖片並排模式</p>
<p>數字鍵 3 切換為圖片高度符合視口高度且順序右至左的模式</p>
<p>數字鍵 4 切換為條漫模式</p>
<p>數字鍵 5 切換為水平橫向模式，當分類為comic、hcomic時方向預設為右至左。</p>
<p>W鍵、A鍵、上左方向鍵滾動到目前的上一張圖、S鍵、D鍵、下右方向鍵滾動到目前的下一張圖，當為comic分類且已是最後一張圖繼續按則關閉分頁</p>
<p>HOME鍵 滾動定位至第一張圖</p>
<p>END鍵 滾動定位至最後一張圖</p>
<p>R鍵 模式為0、2、3、5時用於臨時切換排列方向右至左、左至右。</p>
<p>B鍵 模式為0、2、3、5時用於切換圖片的左右邊框。</p>
<p>Delete鍵 從第一張開始隱藏圖片，看漫畫時手動調整讓後面的圖片能正常並成雙頁跨頁大圖。</p>
<p>Enter鍵 用於取消所有用Delete鍵隱藏的圖片。</p>
<p>畫廊為條漫模式時，上下方向鍵為預設行為，不會切換圖片。</p>
<p>畫廊為條漫模式時+、-鍵和修飾鍵Ctrl、Alt、ShiftKey + 滾輪 可增加減少圖片的寬度。</p>
<p>畫廊為水平模式時，左右方向鍵為預設行為，不會切換圖片。</p>
<p>畫廊為水平模式的滾輪切換圖片時ShiftKey + 滾輪則滾動水平滾動條。</p>
<p>PS：當瀏覽器封鎖彈出型視窗或uBlock Origin為了阻擋點擊連結觸發廣告把window.open修改成Proxy時，將無法使用分頁畫廊功能。</p>
<h3>5.影子畫廊模式</h3>
<p>快捷鍵基本同分頁畫廊模式</p>
<p>Esc鍵 離開畫廊</p>
<p>J、K鍵 畫廊滾動自定義滾動距離</p>
<p>N鍵 前往下一話或下一篇，如果有的話。</p>
<p>畫廊 (0、1、3) 滾輪操作設定為切換圖片並且有NEXT按鈕時，當滾動到最後一張圖繼續往下滾會標記NEXT按鈕，再繼續往下滾NEXT按鈕變灰前往NEXT。</p>
<p>畫廊滾輪操作非切換圖片並且有NEXT按鈕，當滾動到NEXT按鈕元素9成範圍進入視口時，再繼續往下滾2次以上NEXT按鈕變灰前往NEXT，往上滾則下滾次數歸零。</p>
<p>PS：Fancybox5功能由於與部分網站的依賴庫或代碼衝突，這部分將調用使用iframe構建的畫廊。</p>
<p>PS：如果要使用滾動視口的功能，螢幕顯示解析度1920 x 1080建議瀏覽器縮放比例100%，螢幕顯示解析度3840 x 2160建議系統縮放比例200%瀏覽器縮放比例100%，這樣在0、1、3才能剛好滾動一列圖片。</p>
<h1>腳本共存</h1>
<p>要與東方永頁機(Pagetual)共存，可添加以下的東方永頁機(Pagetual)自定義排除規則，並把圖片全載執行的順位移至東方永頁機之前。</p>
<pre>
<code>   {
        "name": "排除圖片全載",
        "enable": 0,
        "url": "^http",
        "include": "#FullPictureLoadMainStyle"
   }
</code></pre>
<img src="https://s3.bmp.ovh/imgs/2025/09/14/fa66a248fc82d361.jpeg">
<h1>腳本截圖</h1>
<p>陽春簡易的圖片篩選下載功能。</p>
<img src="https://s3.bmp.ovh/imgs/2025/09/09/28515f4672bd16fc.jpg">
<p>陽春簡易的圖片清單瀏覽模式，和閱讀順序由右至左的漫畫閱讀模式。實現鍵盤瀏覽漫畫，功能只求簡單實用。</p>
<br>
<img src="https://s3.bmp.ovh/imgs/2025/07/30/ac6acec889a01a1f.jpeg">
<img src="https://s3.bmp.ovh/imgs/2025/09/14/3fcc6228144ea7e9.jpeg">
<img src="https://s3.bmp.ovh/imgs/2025/09/09/1494398c94022f4c.jpg">
<img src="https://s3.bmp.ovh/imgs/2025/09/09/cc35a3fb393111d4.jpg">
<img src="https://s3.bmp.ovh/imgs/2025/09/14/65e2875f115238a6.jpeg">
<h2>💡 自定義編輯網站收藏說明</h2>
<details>
    <summary><kbd>「 點擊展開查看 」</kbd></summary>
    <br>
    <p>基本格式</p>
    <p>name,value</p>
    <p>主要的背景顏色</p>
<pre><code>main-background-color,#fafafa</code></pre>
    <p>每個收藏的文字顏色</p>
<pre><code>text-color,#000</code></pre>
    <p>每個收藏的背景顏色</p>
<pre><code>background-color,#15d3bf</code></pre>
    <p>網站名稱,網址</p>
<pre><code>小黄书 xChina,https://xchina.co/</code></pre>
    <p>入門，不搞的那麼多花裡胡哨，直接網站名稱,網址。</p>
<pre>
<code>4KHD,https://www.4khd.com/
小黄书 xChina,https://xchina.co/
8色人體攝影,https://8se.me/
紳士会所,https://www.hentaiclub.net/
</code></pre>
    <p>進階，統一修改文字顏色和背景顏色。</p>
<pre>
<code>text-color,#111
background-color,#16d4cf
4KHD,https://www.4khd.com/
小黄书 xChina,https://xchina.co/
8色人體攝影,https://8se.me/
紳士会所,https://www.hentaiclub.net/
</code></pre>
    <p>高階，花裡胡哨，每4個收藏就換一種背景顏色，當然也能穿插改文字顏色。</p>
<pre>
<code>4KHD,https://www.4khd.com/
小黄书 xChina,https://xchina.co/
8色人體攝影,https://8se.me/
紳士会所,https://www.hentaiclub.net/
background-color,#DD7CE8
丝袜客,https://siwake.cc/
萌图社,http://www.446m.com/
图宅网,https://www.tuzac.com/
美图社,https://928r.com/
background-color,#BDE87C
AVJB,https://avjb.cc/albums/
Xasiat,https://www.xasiat.ws/albums/
HotAsiaGirl,https://hotgirl.asia/
エロ画像まとめ,https://geinou-nude.com/
background-color,#7C87E8
六色美图,https://www.06se.com/
尤物丧志,https://youwu.im/
紳士漫畫,https://www.wnacg.com/albums-index-cate-3.html
</code></pre>
<pre>
<code>大量編輯怕混亂的話可以加一行註解
主要字串識別開頭是//或/*
//漫畫分類
/*漫畫分類*/
</code></pre>
    <p>更多應用方式</p>
    <p>應用一，用醒目的顏色來區分大尺度、清涼、H漫、漫畫。</p>
    <p>應用二，用醒目的顏色來區分喜好度。</p>
    <br>
    <p>線上顏色選擇器</p>
    <a href="https://www.w3schools.com/colors/colors_picker.asp">https://www.w3schools.com/colors/colors_picker.asp</a>
</details>
<h2>💡 規則支持列表備註</h2>
<p>如果有備註為SPA網頁，腳本如果沒有生效的話請重新載入頁面，或是先以新分頁的方式開啟連結。</p>
<p>雙擊空白處進入網站選取模式，鼠標懸停網站則選取或取消選取，再按滑鼠右鍵批量開啟網站，按ESC鍵或再點擊空白處可中途取消選取模式。</p>
<h2>🖼️ 一般圖片分類內置規則支持列表</h2>
<details>
    <summary><kbd>「 點擊展開查看 」</kbd></summary>
    <br>
    <table>
        <thead>
            <tr>
                <th>
                    <strong>網站</strong>
                </th>
                <th>
                    <strong>備註</strong>
                </th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td>
                    <a href="http://www.beautyleg.com/photo/show.php?no=1">BEAUTYLEG　腿模(免費下載)</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.pexels.com/">免費圖庫相片</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://wallhaven.cc/latest">wallhaven</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.behance.net/">Behance</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.artstation.com/">ArtStation</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>豆瓣相册</td>
                <td>作用在相簿頁，例如： <a href="https://www.douban.com/photos/album/1925659550/">大白桃子 写真集『桃白 vol.1』 </a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://kpopping.com/kpics">kpopping</a>
                </td>
                <td>SPA網頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.hancinema.net/">HanCinema</a>
                </td>
                <td>作用在Gallery頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://cureco.jp/">cureco beta</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://kai-you.net/type/report">KAI-YOU（カイユウ）</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://jb5.ru/">МЕДИА ТРЕНД</a>
                </td>
                <td></td>
            </tr>
        </tbody>
    </table>
</details>
<h2>🔞🖼️ 老司機分類內置規則支持列表</h2>
<details>
    <summary><kbd>「 點擊展開查看 」</kbd></summary>
    <br>
    <table>
        <thead>
            <tr>
                <th>
                    <strong>網站</strong>
                </th>
                <th>
                    <strong>備註</strong>
                </th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td>telegra.ph</td>
                <td>從 <a href="https://tgstat.com/">TGStat</a>搜索cosplay、nsfw、Cosplay鉴赏 ，可以挖到不少你懂得。 </td>
            </tr>
            <tr>
                <td>
                    <a href="https://xchina.co/">小黄书 xChina</a>
                </td>
                <td>
                    <a href="https://xchina01.com/">xchina01.com</a>，
                    <a href="https://xchina.world/">xchina.world</a>，
                    <a href="https://xiaohuangshu.me/">网址发布页</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://8se.me/">8色人體攝影</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.nlegs.com/">NLegs</a>
                </td>
                <td>請使用專用腳本載入大圖，<a href="https://greasyfork.org/scripts/463123">greasyfork.org/scripts/463123</a>，規則有手動插入模式，請在載入所有大圖後對左下圖示按右鍵或數字鍵1或8來使用。</td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.yalayi.com/">雅拉伊</a>
                </td>
                <td>免VIP僅適用PC版和圖片檔案命名是簡單數字遞增的。</td>
            </tr>
             <tr>
                 <td>
                    <a href="https://www.mmdd.cc/">梦想岛</a>
                </td>
                <td>
                    <a href="https://www.mmxxdd.com/">www.mmxxdd.com</a>，
                    <a href="https://www.mmxxdd.net/">www.mmxxdd.net</a>，
                    <a href="https://www.mmxxdd.org/">www.mmxxdd.org</a>，
                    免VIP僅適用圖片檔案命名是簡單數字遞增的，當無固定匹配時提供4種模式選擇使用，簡易生成圖片網址，默認格式.jpg，圖集若為多圖片格式，可利用篩選下載，會嘗試載入.jpg、.jpeg、.png三種格式，載入線程太大一直試錯可能會被圖片伺服器封IP一段時間。
                </td>
            </tr>
            <!--
            <tr>
                <td>
                    <a href="https://www.meitule.com/">美图乐</a>
                </td>
                <td>
                    <a href="https://www.meitule.net/">www.meitule.net</a>，
                    <a href="https://www.meitule.cc/">www.meitule.cc</a>，
                    <a href="https://www.meitu123.org/">www.meitu123.org</a>，
                    <a href="https://www.umeitu.com/i/">尤美图库</a>，
                    <a href="https://www.m5mm.com/i/">M5MM</a>，
                    <a href="https://www.656g.com/">656G精品套图</a>，
                    <a href="http://www.mmww.cc/">秀人妹子图</a>，
                    <a href="https://mm1314.cc/">MM1314美女</a>
                </td>
            </tr>
            -->
            <tr>
                <td>
                    <a href="https://www.footmm.net/">福妹</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.hentaiclub.net/">绅士会所</a>
                </td>
                <td>
                    <a href="https://www.sshs.pw/">导航页</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://taoo.xyz/">雪月映画</a>
                </td>
                <td><a href="https://www.jjcosplay.com/">久久cosplay</a></td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.hachemical.com/">美人志</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.aimeir5.com/">爱美图集</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.youmeitl.com/">优美图录</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.nannanmt.com/">囡囡美图</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.ljmtw.com/">灵姬美图</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.ymxzj.com/">有妹写真集</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.24sn.cc/c49.aspx">24FA</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.nnao.cc/">凸凹吧</a>
                </td>
                <td><a href="https://www.24nm.cc/">24MM</a>，<a href="https://www.ai24.cc/Articles/Categories/13">Ai24</a></td>
            </tr>
            <tr>
                <td>
                    <a href="https://kkmzt.com/">美之图</a>
                </td>
                <td>寫真前端最多就20張，完整寫真 要安裝APP。</td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.depvailon.com/">Depvailon.Com</a>
                </td>
                <td>
                    <a href="https://m.phimvuspot.com/">PhimVu</a>，
                    <a href="https://www.kaizty.com/">Kaizty Photos</a>，
                    <a href="https://nungvl.net/">nungvl.net</a>，
                    <a href="https://lootiu.com/">Lootiu.Com</a>，
                    <a href="https://www.hunghang.com/">hunghang.com</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://us.dongojyousan.com/">dongojyousan.com</a>
                </td>
                <td>
                    <a href="https://thismore.fun/">ThisMore.Fun</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.hitxhot.org/">Hit-x-Hot</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://meirentu.cc/">美人图</a>
                </td>
                <td>
                    <a href="https://meirentu.net/">meirentu.net</a>，
                    <a href="https://meirentu.club/">meirentu.club</a>，
                    <a href="https://meirentu.top/">meirentu.top</a>，
                    <a href="https://meirentu.art/">meirentu.art</a>，
                    <a href="https://www.meirenhu.com/">美人湖</a>，
                    <a href="https://www.22meitu.com/">22美图网</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.kaka234.cc/">卡卡美女网</a>
                </td>
                <td> China IP限定，
                    <a href="https://www.ku1373.cc/">美女写真网</a>，
                    <a href="https://www.tu239.cc/">美女写真网</a>>，
                    <a href="https://www.abc9632.cc/">美女写真网</a>，
                    <a href="https://www.tu96336.cc/">美女图片网</a>，
                    <a href="https://www.tutu236.cc/">美女图片</a>，
                    <a href="https://www.wa1237.cc/">美女图库</a>，
                    <a href="https://www.kan664.cc/">美女图库</a>，
                    <a href="https://www.ka1235.cc/">高清写真</a>，
                    <a href="https://www.jutu1237.cc/">聚图美女网</a>，
                    <a href="https://www.keke1235.cc/">可可美女图片</a>，
                    <a href="https://www.pic882.cc/">高清图片吧</a>，
                    <a href="https://www.da1232.cc/">大图吧</a>，
                    <a href="https://www.773tuba.cc/">七图吧</a>，
                    <a href="https://www.jpg1333.cc/">jpg133</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://ja.huamaobizhi.com/mixs/?lang=zh-CN">花猫壁纸</a>
                </td>
                <td> 手動插入圖片，原圖沒有URL，需要POST直接取得原圖的Blob，非常吃記憶體，抓取過程需要等比較久，原圖是4K~8K的高質量圖片線上觀看會很卡，分類頁添加了自動翻頁，<a href="https://en.huamaobizhi.com/mixs/?lang=en">en.huamaobizhi.com</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://meilura.com/">美录</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://buondua.com/">Buon Dua</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://xiutaku.com/">Xiutaku</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://kiutaku.com/">Kiutaku</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.v2ph.com/">微圖坊</a>
                </td>
                <td>需註冊，大尺度非VIP只能抓到8~10張，www.v2ph.com下載需要填入Cookie，可參照V2PH取得Cookie說明，已填入Cookie卻下載錯誤代表Cookie過期，需要重新取得並再次填入新的Cookie，
                    <a href="https://www.v2ph.net/">www.v2ph.net</a>，
                    <a href="https://www.v2ph.us/">www.v2ph.us</a>，
                    <a href="https://www.v2ph.ru/">www.v2ph.ru</a>，
                    <a href="https://www.v2ph.ovh/">www.v2ph.ovh</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.xooph.com/">X♾️PH</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://girl.iaaaaa.com/">5A 相册</a>
                </td>
                <td>需註冊</td>
            </tr>
            <tr>
                <td>
                    <a href="https://img.7zz.cn/">图宝宝</a>
                </td>
                <td>需註冊</td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.moecy.top/">喵糖cos</a>
                </td>
                <td>需註冊，需付費會員，SPA網頁，<a href="https://yuntu.love/">Cos猫</a></td>
            </tr>
            <tr>
                <td>
                    <a href="https://yayatuku.shop/">YAYA图库</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://unfetish.com/albums">Unfetish</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://siwake.cc/">丝袜客</a>
                </td>
                <td>分類頁添加了自動翻頁</td>
            </tr>
            <!--
            <tr>
                <td>
                    <a href="http://www.mfsft.com/">免费私房图</a>
                </td>
                <td>圖集頁100+域名變數urltz，發布頁，
                    <a href="http://js.jctuk.com/dz.html">http://js.jctuk.com/dz.html</a>，
                    相似仿站，
                    <a href="https://www.sfjpg.com/">美女私房照</a>，
                    <a href="https://www.kmeitu.cc/">看妹图</a>
                </td>
            </tr>
            -->
            <tr>
                <td>
                    <a href="https://jliji.com/">聚丽集</a>
                </td>
                <td><a href="https://jliji.fyi/">地址发布页</a></td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.xztv.top/">杏子TV</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="http://www.446m.com/">萌图社</a>
                </td>
                <td>China IP限定</td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.lowru.com/">owRu - Collect Beautiful</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="http://www.042l.com/">萌萝社</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://mengtuwu.com/">萌图屋</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.weibomn.com/list1.html">微博美女</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.cup2d.com/">Cup2D</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://tukuku.cc/">图库库</a>
                </td>
                <td>
                    <a href="https://taotu8.asia/">套图吧</a>，
                    <a href="https://taotucn.com/">新套图网</a>，
                    <!--
                    <a href="https://ccc.9b888.sbs/">9b图库</a>，
                    <a href="https://8881134.xyz/">8881134.xyz</a>，
                    -->
                    <a href="https://cos77.cc/">cos77</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://taotu.uk/">taotu.uk</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.tuzac.com/">图宅网</a>
                </td>
                <td>
                    <a href="https://www.kkc3.com/">咔咔西三</a>，
                    <a href="https://www.youfreex.com/">YouFreeX</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.xsnvshen.co/">秀色女神</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.elysium.pro/albums/photobook">Elysium</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://heysexgirl.com/">嘿～色女孩</a>
                </td>
                <td>分類頁添加了自動翻頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://meinv.xwbar.com/">新闻吧</a>
                </td>
                <td>封鎖部分地區，需要VPN才看的到圖片，
                    <a href="https://meinv.xwwu.net/">新闻屋</a>，
                    <a href="https://meinv.dv67.com/">新娱乐在线</a>，
                    <a href="https://meinv.fjrx.org/">福建热线</a>，
                    <a href="https://meinv.sdrx.org/">山东热线</a>，
                    <a href="https://meinv.gxrx.org/">广西热线</a>，
                    <a href="https://meinv.whrx.org/">武汉热线</a>，
                    <a href="https://meinv.tjrx.org/">天津热线</a>，
                    <a href="https://meinv.ynrx.org/">云南热线</a>，
                    <a href="https://meinv.gsrx.org/">甘肃热线</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://meinv.shzx.org/">四海资讯</a>
                </td>
                <td>封鎖部分地區，需要VPN ，
                    <a href="https://meinv.entbao.com/">娱乐宝</a>，
                    <a href="https://meinv.yuleba.org/">娱乐吧</a>，
                    <a href="https://meinv.entwu.com/">娱乐屋</a>，
                    <a href="https://meinv.xwbzx.com/">新闻宝</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.jkforum.net/">JKF</a>
                </td>
                <td>貼圖區</td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.t66y.com/">草榴</a>
                </td>
                <td>貼圖區</td>
            </tr>
            <tr>
                <td>
                    <a href="https://2048.cc/2048/">我为人人</a>
                </td>
                <td>貼圖區，<a href="https://2048.info/">地址发布页</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://sehuatang.org/">色花堂-98堂</a>
                </td>
                <td>貼圖區</td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.cool18.com/bbs2/index.php">留园酷</a>
                </td>
                <td>貼圖區，<a href="https://wap.cool18.com/index.php?app=index&act=bbs&bbsid=58">wap.cool18.com</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://rulel.com/sexygirl">牛C网</a>
                </td>
                <td>分類添加了自動翻頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://jinricp.ndjp.net/?cat=2">JINRICP资源部落</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="hhttps://www.69hnovel.com/beauty.html">69文学网</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://nvshenji.xyz/">女神集</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://yue-papa.com/category/%E7%A6%8F%E5%88%A9%E5%86%99%E7%9C%9F/">约啪啪</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://misskon.us/">MissKon</a>
                </td>
                <td>
                    <a href="https://misskon.cc/">misskon.cc</a>，
                    <a href="https://buondua.net/">BuonDua</a>
                </td>
            </tr>
            <!--
            <tr>
                <td>
                    <a href="https://www.2mn.cc/">爱死美女网</a>
                </td>
                <td></td>
            </tr>
            -->
            <tr>
                <td>
                    <a href="https://tu925.com/">tu928美女写真网</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://girl18.net/">Girl 18+</a>
                </td>
                <td>
                    <a href="https://jvid.girl18.net/">JVID</a>，
                    <a href="https://xiuren.girl18.net/">XIUREN</a>，
                    <a href="https://bobosocks.girl18.net/">BOBOSOCKS</a>，
                    <a href="https://imiss.girl18.net/">IMISS</a>，
                    <a href="https://cosplay.girl18.net/">COSPLAY</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://foamgirl.net/">FoamGirl</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://u36.net/gallery">U36 Gallery</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://happymodal.com/">HappyModal</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://mmrgb.com/">MMRGB</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.xiurenbox.com/">XiuRenBox</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://xiuren.eu/">XiuRen Gallery</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://jeya.com/">JEYA.com</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://bobogirls.com/">bobogirls</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://xospic.com/">xospic</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://picbed.cc/">picbed</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://xiurenai.com/">秀人爱</a>
                </td>
                <td><a href="https://xrmm.one/">xrmm.one</a></td>
            </tr>
            <tr>
                <td>
                    <a href="https://xiuren100.com/">秀人网</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.xiurendao.net/">秀人岛</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.imissx.com/">imissx</a>
                </td>
                <td>
                    <a href="https://www.xaicos.com/">xaicos</a>，
                    <a href="https://www.mavicx.com/">mavicX</a>，
                    <a href="https://www.xaimiss.com/">xaimiss</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.47o.net/">47O福利社</a>
                </td>
                <td>
                    <a href="https://www.xaavv.com/">XAV福利網</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://yeshezy.com/vodtype/3.html">夜社资源</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://xyeshe.com/type/5.html">夜社</a>
                </td>
                <td><a href="https://shenyex.com/type/5.html">深夜色</a></td>
            </tr>
            <tr>
                <td>
                    <a href="https://xiaojiejie.me/">小姐姐么</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.iiblog.live/">桃花社</a>
                </td>
                <td><a href="https://taohua.iiblog.live/">taohua.iiblog.live</a></td>
            </tr>
            <tr>
                <td>
                    <a href="https://coserlab.io/">Coser Lab</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://img.hyun.cc/">hyun's Gallery</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://my.erohere.art/">Erohere</a>
                </td>
                <td><a href="https://www.erohere.art/">www.erohere.art</a></td>
            </tr>
            <tr>
                <td>
                    <a href="https://onlythebestgirl.com/">Best Girls</a>
                </td>
                <td>SPA網頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://xxcosplay.com/">xxcosplay</a>
                </td>
                <td>SPA網頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://xcosplay.net/">Atelier</a>
                </td>
                <td>SPA網頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://bisipic.xyz/">比思在線圖庫</a>
                </td>
                <td>
                    <a href="https://bisipic.online/">bisipic.online</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://oorpg.com/art/show/id/2.html">唐朝资源</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://aitu.men/">爱图门</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://nanrenhome.cc/category/nanrenzhijia/fulimeitu">男人之家</a>
                </td>
                <td>
                    <a href="https://nrzj.link/">nrzj.link</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://kenshin.hk/category/jnews/photoalbum/">劍心回憶</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://eyecoser.com/">看美女</a>
                </td>
                <td></td>
            </tr>
            <!--
            <tr>
                <td>
                    <a href="https://www.ikanins.com/">爱看 INS</a>
                </td>
                <td></td>
            </tr>
            -->
            <tr>
                <td>
                    <a href="https://taotu.org/">套圖TAOTU.ORG</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://m.tuiimg.com/meinv/">推图网</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.meitu131.com/meinv/">MEITU131</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="http://www.xxiav.com/">XXIAV寫真館</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://18av.mm-cg.com/zh/cg_random/all/index.html">18AV</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://meijuntu.com/">俊美图</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://portrait.pics/">Portrait Pics</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://asianpictorial.com/">明室寫真</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://mt316.com/">妹子图</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://mzt.111404.xyz/">妹子图</a>
                </td>
                <td>SPA網頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.xhs18.net/images">18禁小黄书</a>
                </td>
                <td>SPA網頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://fun.moe/">萌域图鉴</a>
                </td>
                <td>SPA網頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://fulidiguo.com/">福利帝国写真集</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://jrants.com/">青年美圖</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://trendszine.com/">風流雜誌</a>
                </td>
                <td>
                    <a href="https://cosblay.com/">CosBlay</a>，
                    <a href="https://www.hongimg.com/">虹圖</a>，
                    <a href="https://www.fullmei.com/">FullMei</a>
                    網站網頁語言不同，圖集列表也不同。
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.lovecutes.com/sort/new/">爱妹子</a>
                </td>
                <td>
                    <a href="https://xx.knit.bid/sort/new/">爱妹子</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://mm.187187.xyz/sort/new/">缪斯 MUSE</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://928r.com/">美图社</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://060k.com/">桃花社</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.photo13.com/">美女写真馆</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://nshens.com/web/">女神社</a>
                </td>
                <td>
                    <a href="https://inewgirl.com/web/">inewgirl.com</a>，<a href="https://lovens.shop/">lovens.shop</a>，VIP限定的沒有VIP帳號只會重複抓到第一頁的圖片
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://chottie.com/blog/">Chottie</a>
                </td>
                <td>
                    <a href="https://chinesehottie.com/blog/">chinesehottie.com</a>，同上
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://dimtown.com/cosplay">次元小镇</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.mtutuu.com/">萌次元</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://a2cy.com/">推次元</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://mikagogo.com/">米卡插画</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://cosz.com/">C站</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://sexygirl.cc/">SexyGirl</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://fliporn.biz/sexual-picture">Fliporn</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://022330.xyz/">cos18</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://tt.xqtt.de/">性趣套图</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://a.28tyu.com/">苍井优图片</a>
                </td>
                <td>
                    <a href="https://a.28wer.com/">a.28wer.com</a>，
                    <a href="https://a.sldlxz.com/">a.sldlxz.com</a>，
                    <a href="https://3az.447743.xyz/">榴榴杂谈</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.photos18.com/">色情圖片網</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.1000yishu.com/">1000艺术摄影</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.169tp.com/">169图片大全</a>
                </td>
                <td>
                    <a href="https://www.169tp.com/xingganmeinv/">性感</a>，
                    <a href="https://www.169tp.com/wangyouzipai/">自拍</a>，
                    <a href="https://www.169tp.com/gaogensiwa/">丝袜</a>，
                    <a href="https://www.169tp.com/rentiyishu/">人体</a>，
                    <a href="https://www.169tp.com/xiyangmeinv//">西洋</a>，
                    <a href="https://www.169tp.com/guoneimeinv/">国内</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.99re.com/albums/">久久热</a>
                </td>
                <td> 部分區域屏蔽網站，<a href="https://cavporn.com/albums/">GavPorn</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.yeitu.com/meinv/">亿图全景图库</a>
                </td>
                <td>
                    <a href="https://www.yeitu.com/dongman/cosplay/">COSPLAY</a>，<a href="https://m.yeitu.com/">m.yeitu.com</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.win3000.com/tags/xingganmeinv/">三千图片网</a>
                </td>
                <td>
                    <a href="https://m.win3000.com/tags/xingganmeinv/">m.win3000.com</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.3gbizhi.com/meinv">3G壁纸</a>
                </td>
                <td> China IP限定 </td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.lovemmtu.xyz/">TWOIMG</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://xiuren.biz/">Xiuren</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://misskon.com/">MissKON.com</a>
                </td>
                <td>完整無修正的圖片需要下載，聚集的只是預覽圖</td>
            </tr>
            <tr>
                <td>
                    <a href="https://hotgirl.asia/photos/">HotAsiaGirl</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://hotgirl.world/">HotGirl World</a>
                </td>
                <td>分類頁添加了自動翻頁，<a href="https://www.hotgirl2024.com/">www.hotgirl2024.com</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.4khd.com/">4KHD</a>
                </td>
                <td>
                    <a href="https://fxcc.cc/">二級域名導航</a>，<a href="https://www.xiutuws.com/">秀图网</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://4kup.net/">4KUP</a>
                </td>
                <td>圖片服務器屏蔽部分地區需要VPN才能顯示，高解析原圖需要下載，聚集的只是預覽圖</td>
            </tr>
            <tr>
                <td>
                    <a href="https://blinkgirl.com/">BlinkGirl</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://hotasianxx.net/">Hot Asian Girls</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://pixlust.com/photos">PixLust</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://prime-flix.com/">PRIME-FLIX.COM</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://gravurelab.com/">GravureLab</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://shypetal.com/albums/">ShyPetal</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://cosluna.com/">Cosluna</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://kgravure.vip/en/">KGravure</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://yanxiangrong.github.io/chunmomo/">蠢沫沫 Github</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://chunmomo.net/">蠢沫沫 chunmomo.net</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://haneame.net/">HaneAme 雨波</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://byoru.net/">Byoru</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://tokar.fantasyfactory.xyz/">Tokar浵卡 Cosplay</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.fantasyfactory.xyz/">小丁 (Fantasy Factory) Patreon Cosplay Leaks</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://ahottie.top/">AHottie</a>
                </td>
                <td>
                    <a href="https://coser.buzz/">Coser</a>，
                    <a href="https://hotgirl.mom/">HotGirl</a>，
                    <a href="https://sexyasiangirl.top/">SexyAsianGirl</a>，
                    <a href="https://nenmei.pics/">嫩妹图库</a>，
                    <a href="https://youwu.im/">尤物丧志</a>，
                    <a href="https://setus.pages.dev/">涩图社</a>，
                    <a href="https://setu1.pages.dev/">色图</a>，
                    <a href="https://meitu.rest/">美图</a>，
                    <a href="https://sifang.lat/">私房图库</a>，
                    <a href="https://xiuren.win/">秀人图</a>，
                    <a href="https://yase.im/">亚色图库</a>，
                    <a href="https://fuligirl.pages.dev/">福利姬美图</a>，
                    <a href="https://fuligirl.top/">福利姬美图</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://asiansexybody.netlify.app/">AsianSexyBody</a>
                </td>
                <td>
                    <a href="https://setushe.netlify.app/">涩图社</a>，
                    <a href="https://ikanmei.netlify.app/">爱看妹</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://meirrrrrrr.xyz/">媚人图库</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.vvcon.cn/cosplay">VVCON美瞳网</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://galleryepic.com/zh">Gallery Epic</a>
                </td>
                <td>高解析原圖需要下載，聚集的只是預覽圖</td>
            </tr>
            <tr>
                <td>
                    <a href="https://cosvault.top/">CosVault</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://nikkeclub.com/">NIKKE Club</a>
                </td>
                <td><a href="https://azurlaneclub.com/">Azur Lane Club</a></td>
            </tr>
            <tr>
                <td>
                    <a href="https://18cosplay.com/">18 Cosplay</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://cosplayalbum.com/">CosplayAlbum</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://coserslove.com/">CosersLove</a>
                </td>
                <td>需要先過了繼續閱讀的CF驗證才能爬到全部圖片</td>
            </tr>
            <tr>
                <td>
                    <a href="https://coserbay.com/">Coser湾</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://nekocosplay.net/">NekoCosplay</a>
                </td>
                <td>SPA網頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://yorumama.com/">YoruMama</a>
                </td>
                <td>SPA網頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://coswives.com/">CosWives</a>
                </td>
                <td>SPA網頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://coszu.com/">Coszu</a>
                </td>
                <td>SPA網頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://cosplayfb.com/">CosplayFB</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://cosphoria.co/">Cosphoria</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://picsala.com/">Picsala</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://gravia.site/?view=list">Gravia</a>
                </td>
                <td>SPA網頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://haotu.de/collections">HaoTu</a>
                </td>
                <td>SPA網頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://cosplex.net/">仮装女神</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://magazinejapanese.livedoor.blog/">グラビア週刊誌</a>
                </td>
                <td>分類頁添加了自動翻頁，
                    <a href="https://magazinejapanese.blog.jp/">グラビア週刊誌 2</a>，
                    <a href="https://magazinejapanese3.blog.jp/">グラビア週刊誌 3</a>，
                    <a href="https://magazinejapanese4.doorblog.jp/">グラビア週刊誌 4</a>，
                    <a href="https://magazinejapanese5.blog.jp/">グラビア週刊誌 5</a>，
                    <a href="https://magazinejapanese6.blog.jp/">グラビア週刊誌 6</a>，，
                    <a href="https://gravurezasshi7.livedoor.blog/">グラビア週刊誌 7</a>，
                    <a href="https://gravuremagazine12.blog.jp/">グラビア週刊誌ブログ</a>，
                    <a href="https://gravurezasshiex.blog.jp/">グラビア週刊誌 EX</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://nisokudemosandal.blog.jp/">エロマニア　猿！</a>
                </td>
                <td>
                    <a href="https://ippondemoninjin.livedoor.blog/">グラドルマニア　猿！</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.mizugigurabia.com/">水着グラビア</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://geinou-nude.com/">エロ画像まとめ</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://bakufu.jp/">お宝エログ幕府</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://lovekoala.com/">エロ画像-ラブコアラ-</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://puni-puni.com/">お宝エロ画像ぷにぷに</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://horetagra.net/">惚れた水着グラビア</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://megamich.com/">エロ画像女神ちゃんねる</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.urapic.com/">裏ピク</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="http://gazounabi.com/">画像ナビ!</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://pashalism.com/">エロ画像ぱしゃりずむ</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://eromitai.com/">エロ画像が見たいんだ！</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://cosppi.net/">コスッピ！</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://bi-girl.net/">肉感美ガール</a>
                </td>
                <td>
                    <a href="https://bi-girl.net/iamdorasnow">Sally多啦雪</a>，<a href="https://bi-girl.net/wendydydydy2">Wendydydydy-酱油</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://geinoujin-gazou.mixh.jp/">芸能人のエロ画像</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="http://intervalues.com/idol.html">アイドルセクシー画像集＆裏</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://gravuregalaxy.hatenablog.com/">グラビア大銀河</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://mizugazo.com/">水着画像まとめ</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://channel-jk.com/">JKちゃんねる</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://yorunookazucherogazousyuukaizyo.com/">夜のおかずchエロ画像集会所～</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://bikyonyu-bijo-zukan.com/">美巨乳美女図鑑＠素人画像サイト</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://nikkanerog.com/">日刊エログ</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://yaruo.info/">素人エロ画像やったる夫</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.pandagazo.net/">パンダ28号の有名人DAI好キング！</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://mabui-onna.com/">マブい女画像集</a>
                </td>
                <td>
                    <a href="https://cyoinatu-onna.com/">ちょい懐女画像集</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://danryoku.com/">Danryoku</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://kawaii2020.imgbb.com/albums">ImgBB</a><!--921-->
                </td>
                <td>
                    作用在上傳者的相簿，手動插入圖片，
                    <a href="https://beautif11.imgbb.com/albums">Beautif11</a><!--867-->
                    <a href="https://lenji-louis.imgbb.com/albums">Lenji Louis</a>，<!--596-->
                    <a href="https://beautifulmodels.imgbb.com/albums">Album Models</a>，<!--566-->
                    <a href="https://9877.imgbb.com/albums">9877</a>，<!--545-->
                    <a href="https://q-c-y.imgbb.com/albums">Q-c-y</a>，<!--422-->
                    <a href="https://382587.imgbb.com/albums">38258</a>，<!--368-->
                    <a href="https://wangst.imgbb.com/albums">王司徒</a>，<!--253-->
                    <a href="https://u3252.imgbb.com/albums">Matrix</a>，<!--223-->
                    <a href="https://afc123.imgbb.com/albums">KuPa</a>，<!--222-->
                    <a href="https://77606.imgbb.com/albums">83669</a>，<!--200-->
                    <a href="https://clamy.imgbb.com/albums">clamy</a>，<!--144-->
                    <a href="https://yuanwangxin.imgbb.com/albums">色图和本子</a>，<!--101-->
                    <a href="https://nosading.imgbb.com/albums">Nosading</a>，<!--101-->
                    <a href="https://u54216.imgbb.com/albums">kclove</a>，<!--81-->
                    <a href="https://u54216.imgbb.com/albums">kclove</a>，<!--81-->
                    <a href="https://hkzhaojun.imgbb.com/albums">Hkudinoz</a>，<!--75-->
                    <a href="https://ozpin.imgbb.com/albums">Ozpin</a>，<!--72-->
                    <a href="https://axtostudio.imgbb.com/albums">Axtostudio</a>，<!--64-->
                    <a href="https://csya.imgbb.com/albums">CY</a>，<!--62-->
                    <a href="https://maximusk.imgbb.com/albums">Maximusk</a>，<!--58-->
                    <a href="https://luchu.imgbb.com/albums">luchu</a>，<!--47-->
                    <a href="https://meriol.imgbb.com/albums">Meriol</a>，<!--43-->
                    <a href="https://1786113834.imgbb.com/albums">1786113834</a>，<!--43-->
                    <a href="https://yhimgbb.imgbb.com/albums">Yhimgbb</a>，<!--39-->
                    <a href="https://tieu-dinh-96.imgbb.com/albums">Tiểu Đình</a>，<!--32-->
                    <a href="https://kawakaze.imgbb.com/albums">极限战士灌注忠诚基因</a>，<!--20-->
                    <a href="https://u745832.imgbb.com/albums">八十岁也要做爱</a>，<!--16-->
                    <a href="https://2920215920.imgbb.com/albums">2920215920</a>，<!--14-->
                    <a href="https://wujixiaoxiao.imgbb.com/albums">Wujixiaoxiao</a>，<!--11-->
                    <a href="https://qqq11.imgbb.com/albums">Qqq11</a>，<!--10-->
                    <a href="https://feizi-246810.imgbb.com/albums">Feizi-246810</a>，<!--8-->
                    <a href="https://141615.imgbb.com/albums">141615</a><!--6-->
                    <a href="https://zlw200209.imgbb.com/albums">年年有余</a>，<!--6-->
                    <a href="https://muyi77.imgbb.com/albums">Muyi77</a>，<!--6-->
                    <a href="https://chiang.imgbb.com/albums">Chiang</a>，<!--5-->
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://jpg6.su/tatsuya_shiba/albums">JPG6</a>
                </td>
                <td> 作用在上傳者的相簿，手動插入圖片，<a href="https://jpg6.su/hru_moon/albums">hru_moon</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://pic.moebox.io/88_syan/albums">MoeBox</a>
                </td>
                <td> 作用在上傳者的相簿，手動插入圖片</td>
            </tr>
            <tr>
                <td>
                    <a href="https://zpic.biz/xuanthanh/albums">zPic.io</a>
                </td>
                <td> 作用在上傳者的相簿，手動插入圖片</td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.putmega.com/explore/recent/?list=albums&sort=date_desc&page=1">PutMega</a>
                </td>
                <td>手動插入圖片</td>
            </tr>
            <tr>
                <td>
                    <a href="https://hub.pixibb.com/albums/">PixiBB</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.tupic.top/last/">TUPIC.TOP</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.asianude4u.net/">Asianude4u</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://jablehk.com/">Jablehk</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://picazor.com/en">Picazor</a>
                </td>
                <td>SPA網頁，手動</td>
            </tr>
            <tr>
                <td>
                    <a href="https://thotsbook.com/onlyfans-photos">Thotsbook</a>
                </td>
                <td></td>
            </tr>
            <!--
            <tr>
                <td>
                    <a href="https://x.810114.xyz/">推特看图纯享版</a>
                </td>
                <td>SPA網頁，<a href="https://x.4545810.xyz/">x.4545810.xyz</a></td>
            </tr>
            -->
            <tr>
                <td>
                    <a href="https://leakgallery.com/">Leak Gallery</a>
                </td>
                <td>SPA網頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://leakedzone.com/">LeakedZone</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://fapeza.com/">Fapeza</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://fapexy.com/">Fapexy</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://fapello.com/">Fapello</a>
                </td>
                <td> 手動插入圖片，
                    <a href="https://fapello.pics/">fapello.pics</a>，
                    <a href="https://xapello.com/">xapello.com</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://fapullo.com/">Fapullo</a>
                </td>
                <td>手動插入圖片</td>
            </tr>
            <tr>
                <td>
                    <a href="https://fapachi.com/">Fapachi</a>
                </td>
                <td>手動插入圖片</td>
            </tr>
            <tr>
                <td>
                    <a href="https://fapellas.com/">Fapellas</a>
                </td>
                <td>手動插入圖片，<a href="https://faponic.com/">Faponic</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://fapodrop.com/">Fapodrop</a>
                </td>
                <td>手動插入圖片</td>
            </tr>
            <tr>
                <td>
                    <a href="https://onlytreon.com/">Onlytreon</a>
                </td>
                <td>手動插入圖片，<a href="https://fapmenu.com/">FapMenu</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://babesgowild.net/">BabesGoWild</a>
                </td>
                <td>手動</td>
            </tr>
            <tr>
                <td>
                    <a href="https://leaks4fap.com/">Leaks4fap</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://wildskirts.su/">WildSkirts</a>
                </td>
                <td>手動</td>
            </tr>
            <tr>
                <td>
                    <a href="https://fapomania.com/">Fapomania</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://shemaleleaks.com/">Shemale Leaks</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://babewiki.com/">BabeWiki</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://nudostar.tv/">NudoStar.TV</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://nudogram.com/">Nudogram</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://fappeningbook.com/">Fappening Book</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://luv.vn/">LUV.VN</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://imgcup.com/">imgcup.com</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.hotgirlpix.com/">Hot Girl Pix</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://akaihentai.com/tag/cosplay/">Akai Hentai</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://thehentaiworld.com/hentai-cosplay-images/">The Hentai World</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://nudostar.com/">NudoStar</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.tnapics.com/">TNApics</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://vk.ru/">VK</a>
                </td>
                <td>需登入，SPA網頁，作用在相簿頁</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.fappenist.com/photos">Fappenist</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://fapopedia.net/updates/">Fapopedia</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://leakedmodels.com/">Leaked Models</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://bitchesfost.com/">BitchesFost</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.whoreshub.com/albums/">WhoresHub</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://pornotaran.com/">Pornotaran.com photo</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.babepedia.com/">Babepedia</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.hotcelebshome.com/">Hot Celebs Home</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://cosplaytele.com/">Cosplaytele</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://mitaku.net/">Mitaku</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://pixcos.net/">PixCos</a>
                </td>
                <td>
                    SPA網頁，
                    <a href="https://pixav.org/">PixAV</a>，
                    <a href="https://anipose.net/">AniPose</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://phhd.net/">PH HD</a>
                </td>
                <td>CSP限制，<a href="https://bestsexygirl.net/">BSG</a></td>
            </tr>
            <tr>
                <td>
                    <a href="https://pixxkawai.com/?media=photo">PixxKawai</a>
                </td>
                <td><a href="https://cnavtube.com/?media=photo">CnavTube</a></td>
            </tr>
            <tr>
                <td>
                    <a href="https://nudebird.biz/">Nude Bird</a>
                </td>
                <td>
                    <a href="https://nudecosplay.biz/">Nude Cosplay</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://nudecoser.com/">NudeCoser</a>
                </td>
                <td>爬取分頁需要先過CF驗證</td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.cosplayanime.xyz/">CosplayAnime</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://18gallery.com/">18GAL</a>
                </td>
                <td><a href="https://g-mh.com/">G-MH</a></td>
            </tr>
            <tr>
                <td>
                    <a href="https://91shenshi.com/">91绅士</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://91tutu.cc/">91图图</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://maki.tw/">賽佛洛克哈特</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://hotpic.cc/nsfw/">HOTPIC</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://russiasexygirls.com/">RussiaSexyGirls</a>
                </td>
                <td>
                    <a href="https://eurosexygirls.com/">EuroSexyGirls</a>，
                    <a href="https://usasexygirls.com/">UsaSexyGirls</a>，
                    <a href="https://asiansexiestgirls.com/">AsianSexyGirls</a>，
                    <a href="https://latinsexygirls.com/">LatinSexyGirls</a>，
                    <a href="https://ebonysexygirls.com/">EbonySexyGirls</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://gaingon3d.com/">Gaingon3d</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://jjcos.com/">JJCOS</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://nlcosplay.com/">NLCosplay</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://nudecosplaygirls.com/category/nude-cosplay-albums/">NudeCosplayGirls</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://jizzy.org/category/nude-gallery/">Jizz to Nude Girls</a>
                </td>
                <td>
                    <a href="https://jizzy.org/category/nude-photo-albums/">Nude Photo Albums</a>，
                    <a href="https://jizzy.org/category/nude-editorial/">Nude Editorial</a>，
                    <a href="https://jizzy.org/category/nude-cosplay-albums/">Nude Cosplay</a>，
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://fapa4.com/cosplay/">Fapa4</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://cgcosplay.org/">CG Cosplay</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://hotasias.com/">Hot Asias</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://ososedki.com/">OSOSEDKI</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>tumbex</td>
                <td>
                    <a href="https://www.tumbex.com/kyokosdog.tumblr/posts">@kyokosdog</a>
                </td>
            </tr>
            <tr>
                <td>TW Pornstars</td>
                <td>
                    <a href="https://www.twpornstars.com/iamdorasnow">Sally多啦雪</a>，
                    <a href="https://www.twpornstars.com/axunkaOri">阿薰kaOri</a>，
                    <a href="https://www.twpornstars.com/Hokunaimeko">Hokunaimeko</a>
                </td>
            </tr>
            <tr>
                <td>痞客邦部落格</td>
                <td>
                    <a href="https://nagoat.pixnet.net/blog">NAGoat</a>，
                    <a href="https://felix0621.pixnet.net/blog">喵魔的亂想魔境</a>
                </td>
            </tr>
            <tr>
                <td>痞客邦相簿</td>
                <td>
                    <a href="https://nagoat.pixnet.net/albums">NAGoat</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://everia.club/">Everia.club</a>
                </td>
                <td>
                    <a href="https://vilolala.com/">Vilolala.com</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://ilovexs.com/">NongMo.Zone</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://amazon-love.com/">Love Asian Babes</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://3600000.xyz/">3600000 Beauty</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://breakbrunch.com/t/cosplay-by-mon/">BreakBrunch</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.girl-atlas.com/">Girl Atlas</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://hotgirl.biz/">Hotgirl.biz</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://gai.vn/">Gai.vn</a>
                </td>
                <td>SPA網頁，CSP限制</td>
            </tr>
            <tr>
                <td>
                    <a href="https://tangmoc.com/">TangMoc</a>
                </td>
                <td>SPA網頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.hayvn.net/girl-xinh">HayVn.Net</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://yeugai.net/">YeuGai.Net</a>
                </td>
                <td>
                    <a href="https://saygai.com/">SayGai.Net</a>,
                    <a href="https://cosplay3x.com/">Cosplay3x.com</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://anhsex.asia/">Ảnh Sex</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://yeugai18.com/">YeuGai18</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://gaixinh.photo/">Hình ảnh gái xinh</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://genzrelax.com/category/hinh-anh/">GenZ Relax</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://maulon.net/">Maulon</a>
                </td>
                <td>
                    <a href="https://maulon.vip/">maulon.vip</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://baobua.net/">BaoBua</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://truepic.net/">True Pic</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.poringa.net/">Poringa!</a>
                </td>
                <td> 手動插入圖片 </td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.asiapornphoto.com/">Asia Porn Photo</a>
                </td>
                <td>
                    <a href="https://www.assesphoto.com/">Asses Photo</a>，<a href="https://www.nudedxxx.com/">Nuded Photo</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://kemono.cr/">Kemono</a>
                </td>
                <td>SPA網頁，作用在Post頁面</td>
            </tr>
            <tr>
                <td>
                    <a href="https://coomer.st/">Coomer</a>
                </td>
                <td>SPA網頁，同上</td>
            </tr>
            <tr>
                <td>
                    <a href="https://nekohouse.su/">Nekohouse</a>
                </td>
                <td>同上</td>
            </tr>
            <tr>
                <td>
                    <a href="https://porn-images-xxx.com/top/">Asian Porn Image</a>
                </td>
                <td>
                    <a href="https://hentai-cosplay-xxx.com/">Hentai Cosplay</a>，<a href="https://hentai-img.com/top/">Hentai Image</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.eporner.com/pics/">EPORNER</a>
                </td>
                <td>
                    <a href="https://www.eporner.com/profile/namaiki/uploaded-pics/">namaiki</a>，
                    <a href="https://www.eporner.com/profile/Khosmo/uploaded-pics/">Khosmo</a>，
                    <a href="https://www.eporner.com/profile/trevor221/uploaded-pics/">trevor221</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.xasiat.com/albums/">Xasiat</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://avjb.cc/albums/">AVJB 爱微社区</a>
                </td>
                <td> 部分地區需要VPN才能連上，<a href="https://avjb.github.io/">網址發佈頁1</a>，<a href="https://bitbucket.org/free890722/avjb/src/master/README.md">網址發佈頁2</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://theavporn.com/albums/">The AV Porn</a>
                </td>
                <td>
                    <a href="https://theavporn.github.io/theavporn/">網址發佈頁</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.javbangers.com/albums/">JavBangers</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.porntrex.com/albums/">PornTrex</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://x-video.tube/albums/">X-video</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://x-x-x.tube/albums/">X-X-X.tube</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://epawg.com/albums/">Epawg</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://teenager365.to/albums/">Teenager365</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.x1hub.com/albums/">X1HUB</a>
                </td>
                <td>部分地區需要VPN才能連上</td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.sunporno.com/pics/">SunPorno</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://xnhau.pub/anh-sex/">xNhau</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.eachporn.com/albums/">EachPorn</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://thothd.com/albums/">ThotHD Albums</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://thothub.vip/albums/">Thothub Albums</a>
                </td>
                <td>
                    <a href="https://thothub.to/albums/">thothub.to</a>，
                    <a href="https://thothub.lol/albums/">thothub.lol</a>，
                    <a href="https://thothub.mx/albums/">thothub.mx</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.txxx.video/albums/">TXXX</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.eachpics.com/">EachPics</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.eporner.video/albums/">ePorner</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://redthot.com/photos/">Thothub.wtf</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://erotic.pics/">Erotic Pics</a>
                </td>
                <td>分類頁添加了自動翻頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://xhamster.com/photos">xHamster</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.luscious.net/">Luscious</a>
                </td>
                <td>SPA網頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.imagefap.com/">ImageFap</a>
                </td>
                <td>
                    <a href="https://www.imagefap.com/profile/HappyDude420/galleries">HappyDude420</a>，                
                    <a href="https://www.imagefap.com/profile/SOMSIRISUK/galleries">SOMSIRISUK</a>，
                    <a href="https://beta.imagefap.com/">beta.imagefap.com</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://girlsreleased.com/">GirlsReleased</a>
                </td>
                <td>SPA網頁，圖床imgadult無法外連，但可以下載。</td>
            </tr>
            <tr>
                <td>
                    <a href="https://urlgalleries.net/">URLGalleries</a>
                </td>
                <td>手動插入圖片</td>
            </tr>
            <tr>
                <td>
                    <a href="https://me.girlstop.info/">GirlsTop</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://nsfwalbum.com/">NSFWalbum</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://bitchesgirls.com/">BITCHES GIRLS</a>
                </td>
                <td>只支持PC版，影片可匯出網址後用Motrix下載，<a href="https://fapsly.live/">fapsly.live</a>，<a href="https://fapsly.net/">fapsly.net</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://adultphotosets.best/">Adult photo sets</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.ciberhentai.com/cosplay">Ciberhentai</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://pics-x.com/">Pics-X</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.redpics.top/">Redpics</a>
                </td>
                <td>手動插入圖片</td>
            </tr>
            <tr>
                <td>
                    <a href="https://sxypix.com/">SXYPIX</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://aiartlookbook.com/">Ai Art Lookbook</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://boombo.biz/">Boombo!</a>
                </td>
                <td>
                    <a href="https://hot.boombo.biz/">hot.boombo.biz</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.gayporntube.com/photos/">GayBoysTube</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.boyfriendtv.com/pics/">BoyFriendTv.com</a>
                </td>
                <td>PC限定</td>
            </tr>
            <tr>
                <td>
                    <a href="https://szexkepek.net/">Szexképek</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://bugilonly.com/">BugilOnly</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://terekspos.com/">Terekspos</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.socaseiras.com.br/">SoCaseiras</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.ligadasnovinhas.com/category/fotos/">LigaDasNovinhas</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.minhamulher.com/">MinhaMulher</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.fotosporno.blog/">Fotos Porno</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://geekfan.site/category/cosplay/">geekfan.site</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://pixelnote.cc/category/cosplay/">PixelNote</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://nevsepic.com.ua/18/">Nevsepic</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://ero-top.name/">Ero-Top</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://erohd.org/">erohd.org</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://erovizor.top/">erovizor.top</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://go1.kiski.top/">ADULT SITE 18+</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://bdsmlr.com/">bdsmlr</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://dzen.ru/w_t_s_c">Дзен</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://nude-art-erotic.livejournal.com/">NUDE_ART_EROTIC</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://tettie.net/">Развлекательно-эротический блог</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://vipergirls.to/forums/302-Softcore-Photo-Sets">ViperGirls</a>
                </td>
                <td>只適用PC版，論壇樓層皆可能是一個使用免空圖床的圖集，操作方式，1.選取文字後按或直接按Ctrl + Alt + T設定圖集名稱，2.滑鼠點擊每樓左側作者下方空白的部份捕獲圖床連結，接下來就能使用0、1、3、7、8的功能，一些圖床比較難搞下載容易出錯，可匯出圖片地址再用Aria2或Motrix來下載，如有漏掉的圖床請反饋</td>
            </tr>
            <tr>
                <td>
                    <a href="https://porncoven.com/">PornCoven</a>
                </td>
                <td>同上</td>
            </tr>
            <tr>
                <td>
                    <a href="https://eroticity.net/">ErotiCity</a>
                </td>
                <td>同上</td>
            </tr>
            <tr>
                <td>
                    <a href="https://kitty-kats.net/">Kitty Kats</a>
                </td>
                <td>同上</td>
            </tr>
            <tr>
                <td>
                    <a href="https://teenphotos.forumes.ru/">Teen Photos</a>
                </td>
                <td>同上</td>
            </tr>
            <tr>
                <td>
                    <a href="https://imx.to/">imx.to</a>
                </td>
                <td>輔助點擊，能在gallery頁進行下載。 <a href="https://www.sexychan.org/c/">https://www.sexychan.org/c/</a>這邊有一些Cosplay Full Gallery，點Reply可以展開更多 </td>
            </tr>
            <tr>
                <td>
                    <a href="https://imgbox.com/">imgbox</a>
                </td>
                <td>作用在Gallery頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://hotleaks.tv/">Hotleaks</a>
                </td>
                <td> 手動插入圖片，
                    <a href="https://thotsbay.tv/">Thotsbay</a>，
                    <a href="https://hotleak.vip/">Hotleak</a>，
                    <a href="https://leakedzone.com/">Leakedzone</a>，
                    <a href="https://bestthots.com/">BestThots</a>，
                    <a href="https://thotporn.tv/">Thotporn</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://wikifeetx.com/photos">wikiFeetX</a>
                </td>
                <td>
                    <a href="https://wikifeet.com/photos">wikiFeet</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://fitnakedgirls.com/photos/">FitNakedGirls</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://r18hub.com/photos">R18hub</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.tokyomotion.net/albums">TOKYO Motion</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://javcup.com/">JavCup</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://jjgirls.com/">JJGirls</a>
                </td>
                <td>PC限定</td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.freexcafe.com/">FreeXcafe</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.pornpics.com/jp/">Porn Pics</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.freebigtitpornpics.com/japanese-big-tits/">Freebigtit</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://pornpicxxx.com/">pornpicxxx.com</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.iamxxx.com/">IamXXX</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://hotnakedwomen.com/">NakedPics</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.pornpic.com/">PornPic</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://hdpornpictures.net/">HD Porn Pictures</a>
                </td>
                <td>
                    <a href="https://photos.befuck.net/">BeFuck.Net</a>，
                    <a href="https://photos.beeg.porn/">Beeg.Porn</a>，
                    <a href="https://photos.niceporn.tv/">NicePorn</a>，
                    <a href="https://photos.mofosex.net/">MofoSex</a>，
                    <a href="https://photos.redwap.tv/">Redwap</a>，
                    <a href="https://bravotube.tv/pornpics/">BravoTube</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://nakedwomenpics.com/">Naked Women Pics</a>
                </td>
                <td>
                    <a href="https://viewgals.com/">VIEW GALS</a>，
                    <a href="https://hotpussypics.com/">Hot Pussy Pics</a>，
                    <a href="https://bustypassion.com/">Busty Women Pics</a>，
                    <a href="https://teenpussypics.com/">TeenPussyPics.com</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://hairygirly.com/">Hairy Girly</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.eroticbeauties.net/">Erotic Beauties</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.elitebabes.com/">Elite Babes</a>
                </td>
                <td>
                    同格式，
                    <a href="https://www.ftvhunter.com/">FTV Hunter</a>，
                    <a href="https://www.joymiihub.com/">Joymii Hub</a>，
                    <a href="https://www.xarthunter.com/">XArt Hunter</a>，
                    <a href="https://pmatehunter.com/">Playmate Hunter</a>，
                    <a href="https://www.jperotica.com/">JP Erotica</a>，
                    <a href="https://www.metarthunter.com/">Metart Hunter</a>，
                    <a href="https://www.femjoyhunter.com/">Femjoy Hunter</a>，
                    <a href="https://www.babehub.com/">Babehub</a>，
                    <a href="https://nakedporn.pics/">nakedporn.pics</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.pichunter.com/">PicHunter</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.pictoa.com">Pictoa</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://pimpandhost.com/site/trending">PimpAndHost</a>
                </td>
                <td>相簿</td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.pornpaw.com/">Pornpaw</a>
                </td>
                <td>圖片清單頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.fapator.com/">Fapator</a>
                </td>
                <td>圖片清單頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://dirtyship.com/phototype/cosplayer/">DirtyShip.com</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://sexygirlspics.com/">SexyGirlsPics</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://pibys.com/">Pibys</a>
                </td>
                <td>
                    <a href="https://pibys.win/">pibys.win</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.xofulitu-001.com/xoxo">XO福利圖</a>
                </td>
                <td> 區域IP限制，<a href="https://spin-lake-film.xofulitu-103.com/xoxo">spin-lake-film.xofulitu-103.com</a>，<a href="https://kb1.a1xofulitu.com/%E5%84%BF%E6%AD%8C%E4%B8%89%E7%99%BE%E9%A6%96/">kb1.a1xofulitu.com</a>，分類頁添加了自動翻頁 </td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.1y.is/">1Y Beauties</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.cosplayxz.com/">Cosplay写真</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>AList</td>
                <td>
                    <a href="https://catcat.cloud/">猫猫网盘</a>，圖片列表跑出來後記得按一下名稱排序，原圖一張幾十MB的建議複製圖址後用Motrix下載，沒有圖片但有影片或壓縮檔建議匯出網址後用Motrix下載。
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://jb9.es/">魅影画廊</a>
                </td>
                <td>
                    <a href="https://nb8.es/">nb8.es</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.lspimg.com/page/1/">美图鉴赏</a>
                </td>
                <td>
                    <a href="https://acg.lspimg.com/page/1/">美图鉴赏ACG</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.ssleg.top/">美图鉴</a>
                </td>
                <td></td>
            </tr>
            <!--
            <tr>
                <td>
                    <a href="https://meizhi.art/recent/?post_order=new">魅枝</a>
                </td>
                <td></td>
            </tr>
            -->
            <tr>
                <td>
                    <a href="https://qqdk2019.net/">悄悄的看2019</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.qixianzi.com/cosplay/">七仙子图片</a>
                </td>
                <td><a href="https://www.qixianzi.com/e/wap/">www.qixianzi.com/e/wap/</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://guixiu.org/">闺秀网</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://16k.club/">16K</a>
                </td>
                <td><a href="https://16knote.com/">梗图库</a></td>
            </tr>
            <tr>
                <td>
                    <a href="https://missbby.cc/">MissBby</a>
                </td>
                <td>SPA網頁，<a href="https://missneko.com/">MissNeko</a></td>
            </tr>
            <tr>
                <td>
                    <a href="https://ozv.me/">美女私房菜</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://51sese.org/">我要色色</a>
                </td>
                <td>很久沒新圖了</td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.5201025.xyz/">性感美女尤物</a>
                </td>
                <td>很久沒新圖了</td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.rosi525.cc/">ROSI美女写真</a>
                </td>
                <td>很久沒新圖了</td>
            </tr>
            <tr>
                <td>
                    <a href="https://dongti.blog.2nt.com/">胴体的诱惑</a>
                </td>
                <td>
                    很久沒新圖了，<a href="https://meituba.blog.2nt.com/">美图吧</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://sex100.club/">Sex100.club</a>
                </td>
                <td>很久沒新圖了
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.hexieshe.com/">和邪社</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://pic.yesky.com/">天极图片</a>
                </td>
                <td>
                    <a href="https://wap.yesky.com/pic/">wap.yesky.com</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://cosermm.blog.2nt.com/">COSERMM</a>
                </td>
                <td>很久沒新圖了，分類頁添加了自動翻頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://meitu.knit.bid/">美图网</a>
                </td>
                <td>很久沒新圖了</td>
            </tr>
            <tr>
                <td>
                    <a href="https://portrait.knit.bid/">美女写真</a>
                </td>
                <td>很久沒新圖了</td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.6evu.com/">遛无写真</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.2wh.net/meinvxiezhenjigou">网红跟我俩</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.zhnanq.com/%e7%be%8e%e5%a5%b3%e5%86%99%e7%9c%9f%e6%9c%ba%e6%9e%84">直男圈</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.6tu.com/meinv">6图</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.retu8.com/">热图站</a>
                </td>
                <td>
                    <a href="https://m.retu8.com/">m.retu8.com</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://picjj.com/">PicJJ</a>
                </td>
                <td>很久沒新圖了
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.wai77.com/">心动美图</a>
                </td>
                <td>很久沒新圖了
                </td>
            </tr>
            <tr>
                <td>
                    <a href="http://www.xiuren.org/">Xiuren 秀人网</a>
                </td>
                <td>很久沒新圖了，<a href="http://xiuren.download/">xiuren.download</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://ons.ooo/">ONS漂亮MM图库</a>
                </td>
                <td>很久沒新圖了</td>
            </tr>
            <tr>
                <td>
                    <a href="http://www.mm1311.net/">MM1311</a>
                </td>
                <td>很久沒新圖了</td>
            </tr>
            <tr>
                <td>
                    <a href="https://xlust.org/">XLUST.ORG</a>
                </td>
                <td>很久沒新圖了</td>
            </tr>
            <tr>
                <td>
                    <a href="http://www.52rosi.com/">ROSI写真</a>
                </td>
                <td>很久沒新圖了，<a href="http://v2.52rosi.com/">v2.52rosi.com</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://shinv.link/">湿女吧</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://langnv.link/">浪女吧</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.juemei.com/mm/l.html">绝美网</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="http://www.win40000.com/meitu.html">美桌</a>
                </td>
                <td>感覺沒在更新圖了</td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.crtys.net/">人体艺术</a>
                </td>
                <td>
                    <a href="https://img.crtys.net/">img.crtys.net</a>，
                    <a href="https://pic.crtys.net/">pic.crtys.net</a>，
                    <a href="https://guomo.crtys.net/">guomo.crtys.net</a>，
                    <a href="https://metcn.cnrtys.com/">metcn.cnrtys.com</a>，
                    <a href="https://hongkong.cnrtys.com/">hongkong.cnrtys.com</a>，
                    <a href="https://hao313.com/">hao313.com</a>，
                    <a href="https://litu.crtys.net/">litu.crtys.net</a>，
                    <a href="https://korea.crtys.net/">korea.crtys.net</a>，
                    <a href="https://korea.cnrtys.com/">korea.cnrtys.com</a>，
                    <a href="https://tupianwu.com/">tupianwu.com</a>，
                    <a href="https://japan.cnrtys.com/">japan.cnrtys.com</a>，
                    <a href="https://taiwan.crtys.net/">taiwan.crtys.net</a>，
                    <a href="https://taiwan.cnrtys.com/">taiwan.cnrtys.com</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://yinaw.com/">壹纳网</a>
                </td>
                <td>設定 > 其他 > 壹纳网使用原始新浪图床链结，需使用Header Editor擴展修改標頭，<a href="https://sspai.com/post/77650">奔跑中的奶酪的修改說明</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://shyhot.com/tupian/">瞎扯</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://nick20.com/pic/index.html">尼克成人網</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://xsmpic.com/">小濕妹圖庫</a>
                </td>
                <td></td>
            </tr>
            <!--
            <tr>
                <td>
                    <a href="https://momox.cc/go/">MOMO图库</a>
                </td>
                <td>
                    <a href="https://mo8.org/">mo8.org</a>
                </td>
            </tr>
            -->
            <tr>
                <td>
                    <a href="https://qmg186.cc/label/art/">千媚宫</a>
                </td>
                <td>
                    <a href="https://qmgdizhi1.life/">发布页</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://xxtu.org/">魅影图库</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://xn--25c-zptkk-com-9x6wp54c.xn--07zr2b8o884c.com/">自拍图库</a>
                </td>
                <td>永久域名：自拍图.com，自拍图库.com，區域IP限制</td>
            </tr>
            <tr>
                <td>
                    <a href="https://xxss.me/">行形涉摄</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="http://www.papatutu.com/">啪啪凸凸</a>
                </td>
                <td>
                    <a href="http://pdcbot.com/">导航页</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://adultspic.com/">adultspic色情成人圖片</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://sifang.app/">美图收藏夹</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://jiepai.sifang.app/all.html">中国街拍</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://dailycosplay.com/2022/May/30b.html">Daily Cosplay</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.animexx.de/cosplay/">Animexx</a>
                </td>
                <td></td>
            </tr>
        </tbody>
    </table>
</details>
<h2>🔞📖 H漫分類內置規則支持列表</h2>
<details>
    <summary><kbd>「 點擊展開查看 」</kbd></summary>
    <br>
    <table>
        <thead>
            <tr>
                <th>
                    <strong>網站</strong>
                </th>
                <th>
                    <strong>備註</strong>
                </th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td>
                    <a href="https://e-hentai.org/">E-Hentai</a>
                </td>
                <td>手動插入大圖減少消耗GP配額，設定 > 其他 > 可選擇是否載入原圖連結，<a href="https://exhentai.org/">exhentai.org</a>，<a href="https://e-hentai.org/lofi/">https://e-hentai.org/lofi/</a>，圖片下載錯誤率極高，不建議使用本腳本下載。 </td>
            </tr>
            <tr>
                <td>
                    <a href="https://hentaibook.net/">HentaiBook</a>
                </td>
                <td>作用在詳情頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://nhentai.net/">nhentai</a>
                </td>
                <td>作用在詳情頁，SPA網頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://nhentai.xxx/">nhentai.xxx</a>
                </td>
                <td>
                    作用在詳情頁，
                    <a href="https://www.hentai.name/new/">www.hentai.name</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="http://imhentai.xxx/">IMHentai</a>
                </td>
                <td>作用在詳情頁，
                    <a href="https://hentairox.com/">HentaiRox</a>，
                    <a href="https://hentaiera.com/">HentaiEra</a>，
                    <a href="https://hentaizap.com/">HentaiZap</a>，
                    <a href="https://hentaienvy.com/">HentaiEnvy</a>，
                    <a href="https://hentaifox.com/">HentaiFox</a>，
                    <a href="https://comicporn.xxx/">Comic Porn XXX</a>，
                    <a href="https://asmhentai.com/">AsmHentai</a>，
                    <a href="https://hentaiclap.com/">HentaiClap</a>，
                    <a href="https://ape.su/">APE XXX</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://hentairun.com/">HentaiRun</a>
                </td>
                <td>作用在詳情頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://hitomi.la/">Hitomi.la</a>
                </td>
                <td>SPA網頁，作用在詳情頁，設定 > 其他 > 可選擇圖片格式WEBP、AVIF</td>
            </tr>
            <tr>
                <td>
                    <a href="https://rokuhentai.com/">Roku Hentai</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://nhentai.com/en/latest">nHentai</a>
                </td>
                <td>作用在詳情頁，SPA網頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://hentaihand.com/en/latest">HentaiHand</a>
                </td>
                <td>作用在詳情頁，SPA網頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://doujiva.com/">Doujiva</a>
                </td>
                <td>作用在詳情頁，SPA網頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://nhentai.to/go">nhentai.to</a>
                </td>
                <td><a href="https://imhentai.to/hub">imhentai.to</a></td>
            </tr>
            <tr>
                <td>
                    <a href="https://hentaiera.to/">hentaiera.to</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://hentai18.pro/">Hentai18</a>
                </td>
                <td><a href="https://nhentai.ink/">nhentai.ink</a></td>
            </tr>
            <tr>
                <td>
                    <a href="https://akuma.moe/">akuma.moe</a>
                </td>
                <td>作用在詳情頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://yabai.si/g">Yabai!</a>
                </td>
                <td>作用在詳情頁，SPA網頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://hentaipaw.com/">HentaiPaw</a>
                </td>
                <td>作用在詳情頁，SPA網頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://eromanga-show.com/">エロ漫画SHOW</a>
                </td>
                <td>作用在詳情頁，SPA網頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://hentai-one.com/">Hentai-One</a>
                </td>
                <td>作用在詳情頁，SPA網頁，
                    <a href="https://en.hentai-one.com/">en.hentai-one.com</a>，
                    <a href="https://ch.hentai-one.com/">ch.hentai-one.com</a>，
                    <a href="https://kr.hentai-one.com/">kr.hentai-one.com</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://hentainexus.com/">HentaiNexus</a>
                </td>
                <td>作用在詳情頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://kurahentai.com/">KuraHentai</a>
                </td>
                <td>作用在詳情頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://hentailoop.com/">HentaiLoop</a>
                </td>
                <td>作用在詳情頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://erokomics.com/">EroKomics</a>
                </td>
                <td>作用在詳情頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://3hentai.net/">3hentai</a>
                </td>
                <td>
                    作用在詳情頁，
                    <a href="https://hentaivox.com/">HentaiVox</a>，
                    <a href="https://hentaiforce.net/">HentaiForce</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://9hentai.so/">9Hentai</a>
                </td>
                <td>作用在詳情頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://hentaihall.com/">HentaiHall</a>
                </td>
                <td>作用在詳情頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://waifuchan.my/en/manga">Waifu Chan</a>
                </td>
                <td>作用在閱讀頁，SPA網頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.simply-hentai.com/">Simply Hentai</a>
                </td>
                <td>作用在閱讀頁，SPA網頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://lustpages.com/">LustPages</a>
                </td>
                <td>作用在閱讀頁，SPA網頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://doujin.sexy/">Doujin.sexy</a>
                </td>
                <td>作用在閱讀頁，SPA網頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://hiromi.fans/">hiromi</a>
                </td>
                <td>作用在詳情、閱讀頁，SPA網頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://eahentai.com/">EAHentai</a>
                </td>
                <td>作用在詳情頁，SPA網頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://naisho.moe/">Naisho</a>
                </td>
                <td>作用在詳情頁，SPA網頁</td>
            </tr>
            <!--
            <tr>
                <td>
                    <a href="https://aurahentai.com/">AuraHentai</a>
                </td>
                <td>作用在詳情頁，SPA網頁</td>
            </tr>
            -->
            <tr>
                <td>
                    <a href="https://hentaiflip.com/">HentaiFlip</a>
                </td>
                <td>作用在詳情頁，SPA網頁，<a href="https://lhentai.com/">lHentai</a></td>
            </tr>
            <tr>
                <td>
                    <a href="https://zenhentai.com/">ZenHentai</a>
                </td>
                <td>作用在詳情頁，SPA網頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://bitcomic.net/">BitComic</a>
                </td>
                <td>作用在詳情頁，SPA網頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://netorare.moe/">netorare</a>
                </td>
                <td>作用在詳情頁，SPA網頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://hentainest.net/">HentaiNest</a>
                </td>
                <td>作用在詳情頁，SPA網頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://sexbase.org/en/manga">SexBase</a>
                </td>
                <td>作用在詳情頁，SPA網頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://doujins.com/">Doujins</a>
                </td>
                <td>作用在詳情頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://cin.cx/">Download Doujin</a>
                </td>
                <td>作用在詳情頁，手動插入圖片，需要XHR取得圖片轉為BlobURL才能線上看圖。</td>
            </tr>
            <tr>
                <td>
                    <a href="https://anchira.to/">Schale Network</a>
                </td>
                <td>SPA網頁，需要網站API取得clearance後才能正常使用，需要XHR取得圖片轉為BlobURL才能線上看圖，出現fetch error code:403錯誤提示代碼需要再次Cloudflare驗證，
                    <a href="https://schale.network/mirrors">list of mirrors</a>，
                    <a href="https://schale.network/">schale.network</a>，
                    <a href="https://gehenna.jp/">gehenna.jp</a>，
                    <a href="https://niyaniya.moe/">niyaniya.moe</a>，
                    <a href="https://shupogaki.moe/">shupogaki.moe</a>，
                    <a href="https://hoshino.one/">hoshino.one</a>，
                    <a href="https://hdoujin.org/">HDoujin</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://myhentaigallery.com/">My Hentai Gallery</a>
                </td>
                <td>作用在詳情頁，<a href="https://myhentaicomics.com/">My Hentai Comics</a>，<a href="https://mymangacomics.com/">My Manga Comics</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://xyzcomics.com/">XYZ PORN COMICS</a>
                </td>
                <td>作用在詳情頁，<a href="https://bestporncomix.com/">BestPornComix</a></td>
            </tr>
            <tr>
                <td>
                    <a href="https://onlythebesthentai.com/">Only The Best Hentai</a>
                </td>
                <td>作用在詳情頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://fsicomics.com/">FSIComics</a>
                </td>
                <td>作用在詳情頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://pururin.me/">Pururin</a>
                </td>
                <td>作用在詳情頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://thehentai.net/">The Hentai</a>
                </td>
                <td> 作用在詳情頁，<a href="https://en.thehentai.net/">en.thehentai.net</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://manga-hen.com/">MangaHen</a>
                </td>
                <td>作用在詳情頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://multporn.net/">MultPorn</a>
                </td>
                <td>作用在詳情頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.hentaicredo.com/">HENTAICREDO.COM</a>
                </td>
                <td>作用在詳情頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://hentairead.com/">HentaiRead</a>
                </td>
                <td>作用在詳情頁，<a href="https://hentairead.moe/">hentairead.moe</a></td>
            </tr>
            <tr>
                <td>
                    <a href="https://manhwaread.com/">ManhwaRead</a>
                </td>
                <td>作用在閱讀頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://manhwah.com/">ManhwaH</a>
                </td>
                <td>作用在閱讀頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://hentalk.pw/">HenTalk</a>
                </td>
                <td>作用在詳情頁，<a href="https://fakku.cc/">fakku.cc</a></td>
            </tr>
            <tr>
                <td>
                    <a href="https://fhentai.net/">Fhentai</a>
                </td>
                <td>作用在詳情頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://tmohentai.app/">TMOHentai</a>
                </td>
                <td>作用在詳情頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://rule34comic.party/">Rule34Comic</a>
                </td>
                <td>作用在詳情頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://hentaifc.com/">HentaiFC</a>
                </td>
                <td>作用在詳情頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://hennojin.com/home/">Hennojin</a>
                </td>
                <td>作用在詳情頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://gensura.net/">Gensura</a>
                </td>
                <td>作用在詳情頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://hentai2read.com/">Hentai2Read</a>
                </td>
                <td>作用在閱讀頁，SPA網頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://hentaihere.com/">HentaiHere</a>
                </td>
                <td>作用在閱讀頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://openhentai.org/">OpenHentai</a>
                </td>
                <td>作用在閱讀頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://doujinhentai.net/">DoujinHentai</a>
                </td>
                <td>作用在閱讀頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://hentaikun.com/manga/">HentaiKun</a>
                </td>
                <td>作用在閱讀頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://hentaidb.xyz/comics">HentaiDB</a>
                </td>
                <td>作用在閱讀頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://kingcomix.com/">KingComiX</a>
                </td>
                <td>作用在閱讀頁，
                    <a href="https://reycomix.com/">ReyComiX</a>，
                    <a href="https://chochox.com/">Chochox</a>，
                    <a href="https://comics18.org/">Comics18</a>，
                    <a href="https://toonx.net/">ToonX</a>，
                    <a href="https://www21.vercomics.xxx/">VCP XXX</a>，
                    <a href="https://vercomicsporno.com/">Ver Comics Porno</a>，
                    <a href="https://vermangasporno.com/">Ver Mangas Porno</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://app.huakacomic.com/">Huaka Comic</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://myreadingmanga.info/">MyReadingManga</a>
                </td>
                <td>作用在閱讀頁，下載需要填入Cookie，可參照V2PH取得Cookie說明，已填入Cookie卻下載錯誤代表Cookie過期，需要重新取得並再次填入新的Cookie。</td>
            </tr>
            <tr>
                <td>
                    <a href="https://mangalotus.com/">Manga Lotus</a>
                </td>
                <td>
                    <a href="https://yaoidj.com/">Yaoi DJ</a>，
                    <a href="https://yaoimangaonline.com/">Yaoi Manga Online</a>，
                    <a href="https://harlock.co.uk/">Yaoi Manga</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://baramangaonline.com/">Read Bara Manga Online</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://allporncomic.com/porncomic/">AllPornComic</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://sectofai.com/realm-genre/story/">Sect of Ai</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://madaradex.org/">MadaraDex</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://mangadistrict.com/">MANGA DISTRICT</a>
                </td>
                <td>
                    <a href="https://webtoonscan.org/">Webtoonscan</a>，
                    <a href="https://apcomics.org/">apcomics</a>，
                    <a href="https://allporncomic.io/">AllPornComic</a>，
                    <a href="https://manga18free.com/">manga18free</a>，
                    <a href="https://hentaisco.cc/">HentaiSco</a>，
                    <a href="https://ero18x.com/">Ero18x</a>，
                    <a href="https://manga18x.net/">Manga 18x</a>，
                    <a href="https://manhwa-latino.com/">Manhwa-latino</a>，
                    <a href="https://manhwa-es.com/">Manhwa-es</a>，
                    <a href="https://mangafree.info/">Mangafree</a>，
                    <a href="https://manhwacomics.com/home/">Manhwa Comics</a>，
                    <a href="https://www.manhwalover.org/">Manhwalover</a>，
                    <a href="https://gedecomix.com/main/">GEDE COMIX</a>，
                    <a href="https://hentaixyuri.com/">HentaiXYuri</a>，
                    <a href="https://hentaixcomic.com/">HentaiXComic</a>，
                    <a href="https://hentaixdickgirl.com/">HentaiXDickgirl</a>，
                    <a href="https://allporncomics.co/comics-home/">All Porn Comics</a>，
                    <a href="https://novelcrow.com/">NovelCrow</a> ，
                    <a href="https://hentai20.io/">Hentai20</a>，
                    <a href="https://komikdewasa.vip/">KomikDewasa</a>，
                    <a href="https://www.pornhwaz.com/">Pornhwaz</a>，
                    <a href="https://manhwa18uncensored.com/">Manhwa 18 Uncensored</a>，
                    <a href="https://uncensoredmanhwa.us/">Uncensored Manhwa</a>，
                    <a href="https://www.manhwaden.com/">ManhwaDen</a>，
                    <a href="https://manhwabuddy.com/">ManhwaBuddy</a>，
                    <a href="https://mangaforfree.com/">Mangaforfree.com</a>，
                    <a href="https://mangaforfree.net/">Mangaforfree.net</a>，
                    <a href="https://apollcomics.es/">Apoll comics</a>，
                    <a href="https://toonizy.com/">Toonizy</a>，
                    <a href="https://tiamanhwa.com/">Tia Manhwa</a>，
                    <a href="https://kanzenin.info/">Kanzenin</a>，
                    <a href="https://doujinku.org/">Doujinku</a>，
                    <a href="https://komiktap.info/">Komiktap</a>，
                    <a href="https://kombatch.cc/">KoMBatch</a>，
                    <a href="https://mangacrazy.net/">MangaCrazy</a>，
                    <a href="https://mangasusuku.com/">MangaSusu</a>，
                    <a href="https://mundomanhwa.com/">Mundo Manhwa</a>，
                    <a href="https://sektedoujin.cc/">SekteDoujin</a>，
                    <a href="https://topcomicporno.com/">TopComicPorno</a>，
                    <a href="https://www.webtoon.xyz/">WebtoonXYZ</a>，
                    <a href="https://toonfr.com/">Toonfr</a>，
                    <a href="https://www.webtoon.xyz/">WEBTOON XYZ</a>，
                    <a href="https://manhwa-raw.com/">Manhwa-raw</a>，
                    <a href="https://www.108read.com/">108Read</a>，
                    <a href="https://www.eye-manga.net/">EYE-Manga</a>，
                    <a href="https://god-doujin.com/">God-Doujin</a>，
                    <a href="https://www.rom-manga.com/">ROM-Manga</a>，
                    <a href="https://doujindesu.ws/">Doujindesu</a>，
                    <a href="https://hentaizone.xyz/">HentaiZone</a>，
                    <a href="https://milftoon.xxx/">Milftoon</a>，
                    <a href="https://x-manga.org/">X-MANGA</a>，
                    <a href="https://doujin89.com/">Doujin89</a>，
                    <a href="https://lunapiecesfansub.com/">Luna Pieces</a>，
                    <a href="https://leermanhwas.com/">LeerManhwas</a>，
                    <a href="https://hentai.scantrad-vf.cc/">Hentai-Scantrad</a>，
                    <a href="https://komikindo.fit/">Komikindo</a>，
                    <a href="https://manhwax.top/">Manhwax</a>，
                    <a href="https://hanamiheaven.org/">Hanami Heaven</a>，
                    <a href="https://topcomicporno.net/">TopComicPorno</a>，
                    <a href="https://lectorhentai.com/">Lector Hentai</a>，
                    <a href="https://toondex.co/">Toondex</a>，
                    <a href="https://manhwalike.com/">ManhwaLike</a>，
                    <a href="https://manhwajoy.com/">ManhwaJoy</a>，
                    <a href="https://jinmangas.com/">Jinmangas</a>，
                    <a href="https://doujindistrict.com/">HM2D</a>，
                    <a href="https://mangamaniacs.org/">MangaManiacs</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://omegascans.org/">Omega Scans</a>
                </td>
                <td>SPA網頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://hentara.com/">Hentara</a>
                </td>
                <td>SPA網頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://revivalscans.com/">Revival Scans</a>
                </td>
                <td>SPA網頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://lewdmanhwa.com/">LewdManhwa</a>
                </td>
                <td>SPA網頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://pornhwareader.com/">PornhwaDB Reader</a>
                </td>
                <td>
                    SPA網頁，
                    <a href="https://pornhwadb.com/">pornhwadb.com</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://beta.hentaizone.xyz/">HentaiZone</a>
                </td>
                <td>SPA網頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://themanga.net/">TheManga</a>
                </td>
                <td>SPA網頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://manhwa18.net/">Manhwa18</a>
                </td>
                <td>SPA網頁，<a href="https://pornwa.club/">pornwa.club</a></td>
            </tr>
            <tr>
                <td>
                    <a href="https://kurotoon.com/">Kurotoon</a>
                </td>
                <td>SPA網頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://comicland.org/home">ComicLand</a>
                </td>
                <td>SPA網頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://gecekiyisi.com/">Hentai Manga Oku</a>
                </td>
                <td>SPA網頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://toonverse.net/">ToonVerse</a>
                </td>
                <td>SPA網頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://pojokmanga.fun/">Pojokmanga</a>
                </td>
                <td>SPA網頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://toon18x.com/en">Toon18x</a>
                </td>
                <td>SPA網頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://kairomanhwa.com/">Kairo Manhwa</a>
                </td>
                <td>SPA網頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://doujin.li/">Doujin.li</a>
                </td>
                <td>SPA網頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://pizzariacomics.com/">Pizzaria Scan</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://manhwa18.com/">Manhwa18</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://manhwasusu.com/">ManhwaSusu</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://xtoonhub1.com/">XToonHub</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://hmanga.asia/">HManga</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://hdoujin.com/">hDoujin</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://2hentai.com/">2HENTAI</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://porncomicshd.com/">Porn Comics HD</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://comixhive.com/">ComixHive</a>
                </td>
                <td><a href="https://whithercomic.com/">WhitherComic</a></td>
            </tr>
            <tr>
                <td>
                    <a href="https://www3.hentai2.net/">Hentai2.net</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.hentaicity.com/pics/">Hentai City</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://gotofap.org/">GotoFap</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.hentaidad.com/images">Hentaidad</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://eggporncomics.com/">Eggporncomics</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://snakecomix.com/">SnakeComix</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://ilikecomix.com/c-book/simply-nhentai/">ILikeComiX</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://myadultcomics.com/">MyAdultComics</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://comicsarmy.com/">Comics Army</a>
                </td>
                <td><a href="https://revistasequadrinhos.com/">Revistas e Quadrinhos</a></td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.quadrinhosdesexo.com/">Quadrinhos de Sexo</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://comicsxd.com/">ComicsXD</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://hentaicomics.biz/">Hentai Comics</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://comics18.net/">COMICS.NET</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://comicsparaadultos.com/">Comic Porno Erótico XXX</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://melapelacomics.com/">Comics porno gratis</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://melapelocondibujos.com/">Melapelocondibujos.com</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.zzcartoon.com/albums/">Cartoon Porn</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://comicsporno10.com/">ComicsPorno10</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://hentaikisu.com/">HentaiKisu</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://cutiecomics.com/">Cutie Comics</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://doujin-hentai.net/">Doujin Hentai</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://app.hentaiser.app/">Hentaiser</a>
                </td>
                <td>SPA網頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://app.dehentai.com/">DeHentai</a>
                </td>
                <td>SPA網頁</td>
            </tr>
            <!--
            <tr>
                <td>
                    <a href="https://app.ninekon.com/">Ninekon</a>
                </td>
                <td>SPA網頁</td>
            </tr>
            -->
            <tr>
                <td>
                    <a href="https://nyahentai.si/">Nyahentai</a>
                </td>
                <td>SPA網頁，
                    <a href="https://nayhentai.si/">Nyahentai</a>，
                    <a href="https://moeimg.red/">MoeImg</a>，
                    <a href="https://hitomi.si/">Hitomi</a>，
                    <a href="https://hitomi.jp.net/">HitomiJP</a>，
                    <a href="https://hitomikr.org/">HitomiKR</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.hentaiset.com/">HENTAISET.COM</a>
                </td>
                <td>
                    <a href="https://hentaivid.net/">HENTAIVID.NET</a>，
                    <a href="https://hentaitop.org/">HENTAITOP.ORG</a>，
                    <a href="https://hentai-images.com/">HENTAI-IMAGES.COM</a>，
                    <a href="https://hentaika.org/">HENTAIKA.ORG</a>，
                    <a href="https://hentaisin.com/">HENTAISIN.COM</a>，
                    <a href="https://www.hentaigallery.org/">HENTAIGALLERY.ORG</a>，
                    <a href="https://hentaihooked.com/">HENTAIHOOKED.COM</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.hentaidown.com/">HENTAIDOWN.COM</a>
                </td>
                <td>
                    <a href="https://www.hentaihug.com/">HENTAIHUG.COM</a>，
                    <a href="https://www.fanhentai.net/">FANHENTAI.NET</a>，
                    <a href="https://www.hentaibro.com/">HENTAIBRO.COM</a>，
                    <a href="https://hentaieva.com/">HENTAIEVA.COM</a>，
                    <a href="https://hentai24x7.com/">HENTAI24X7.COM</a>，
                    <a href="https://www.guruhentai.com/">GURUHENTAI.COM</a>，
                    <a href="https://hosthentai.com/">HOSTHENTAI.COM</a>，
                    <a href="https://hentaidl.net/">HENTAIDL.NET</a>，
                    <a href="https://hentaiup.net/">HENTAIUP.NET</a>，
                    <a href="https://www.hentailove.org/">HENTAILOVE.ORG</a>，
                    <a href="https://comicsporn.org/">COMICSPORN.ORG</a>，
                    <a href="https://hentairips.com/">HENTAIRIPS.COM</a>，
                    <a href="https://megahentai.org/">MEGAHENTAI.ORG</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.manga-hentai.net/">MANGA HENTAI</a>
                </td>
                <td>
                    <a href="https://hentai-freak.com/">hentai-freak.com</a>，
                    <a href="https://hentaiweb.net/">hentaiweb.net</a>，
                    <a href="https://adulthentai.net/">adulthentai.net</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://hentai-naruto.org/">HENTAI NARUTO</a>
                </td>
                <td>
                    <a href="https://hentai-site.net/">HENTAI SITE</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.hentaiceleb.com/">HENTAICELEB.COM</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://javmobile.mobi/latest/?content=hentai">JAVMOBILE.MOBI</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://hentaipill.com/">HentaiPill</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://nyahentai.one/">NyaHentai</a>
                </td>
                <td>
                    <a href="https://shikotch.in/">シコっち</a>，<a href="https://doujinantena.top/">同人あんてな.DX</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://nekohentai.net/">NekoHentai</a>
                </td>
                <td>SPA網頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://neko-hentai.net/">Neko Hentai</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://superhentai.blog/">Super Hentai</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://saradahentai.com/">SaradaHentai</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://xx-comic.com/">XX COMIC</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://hentaibe.com/">HentaiBe</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://cartoonporn.to/porncomic/?m_orderby=latest">Cartoon Porn Comics</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://hdporncomics.com/">HDpornComics</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://xlecx.one/">XlecX</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://pixhentai.com/">PixHentai</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://hentaiporns.net/">HentaiPorns</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://comics.8muses.com/">8muses</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://8muses.xxx/">8 MUSES XXX</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.erofus.com/">EROFUS</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://x-manga.net/">X-Manga</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://naxter.net/">Naxter</a>
                </td>
                <td>SPA網頁，作用在圖片清單頁/閱讀頁，手動模式。</td>
            </tr>
            <tr>
                <td>
                    <a href="https://freeadultcomix.com/">FreeAdultComix</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://loracomics.com/">LoraComics</a>
                </td>
                <td><a href="https://comicsflix.com/">ComicsFlix</a></td>
            </tr>
            <tr>
                <td>
                    <a href="https://hentaifr.net/">Hentai FR</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://prismblush.com/">Prismblush</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://megahentai.biz/">MegaHentai</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://comicsvalley.com/comics-new/">Comics Valley</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://cartoonporn.to/porncomic/?m_orderby=views">Cartoon Porn Comics</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.readmanga18.com/">ReadManga18</a>
                </td>
                <td>
                    <a href="https://manga18fx.com/">Manga18fx</a>，
                    <a href="https://metruyen18.net/">Mê Truyện 18</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://manhwato.com/">Manhwato</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://hentaifull.net/">HentaiFull</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://doctruyen3qhub.club/">DocTruyen3Q</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://falcoscan.net/">Falco Scan</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://siyahmelek.my/">Siyah Melek</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://ragnarscans.com/">Ragnar Scans</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://hentaitnt.net/">Hentaitnt</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://toonhey.com/">ToonHey</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://hotcomics.io/">HotComics</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://webtooni.net/">Webtooni</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://porn-comix.com/">PORN-COMIX.com</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://sexkomix2.com/">SEXKOMIX2.com</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://porncomicsworld.com/">porncomicsworld.com</a>
                </td>
                <td>
                    <a href="https://bonsporn.com/">bonsporn.com</a>，
                    <a href="https://sex-comixxx.com/">sex-comixxx.com</a>，
                    <a href="https://flash-porno.com/">flash-porno.com</a>，
                    <a href="https://porno-multiki.com/">porno-multiki.com</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://a1.nude-moon.mom/">хентай манга</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://hentaichan.live/manga">Хентай-тян!</a>
                </td>
                <td>
                    <a href="https://xxl.hentaichan.live/manga">xxl.hentaichan.live</a>，
                    <a href="https://hentaichan.pro/manga">hentaichan.pro</a>，
                    <a href="https://x.henchan.pro/manga">x.henchan.pro</a>，
                    <a href="https://hentai-chan.pro/manga">hentai-chan.pro</a>，
                    <a href="https://x4.h-chan.me/manga">x4.h-chan.me</a>，
                    <a href="https://m.hentaichan.lat/">m.hentaichan.lat</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://manhwa18.com/">Manhwa18</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://hanman18.com/">Hanman18.com</a>
                </td>
                <td>
                    <a href="https://manga18.club/">Manga18.club</a>，
                    <a href="https://18porncomic.com/">18PornComic</a>，
                    <a href="https://hentai3z.cc/">Hentai3z</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://read.oppai.stream/">Oppai Stream</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://doujin.desu.xxx/">Doujindesu.XXX</a>
                </td>
                <td>SPA網頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://doujin69.com/">Doujin69</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.nakal.me/">NAKAL</a>
                </td>
                <td><a href="https://www.dede.city/">DEDEGAME</a></td>
            </tr>
            <tr>
                <td>
                    <a href="https://chochoxhd.com/">ChoChoX</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://lucioushentai.com/">Lucious Hentai</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://narutodoujins.com/">Naruto hentai Doujins</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://syntheticgirls.com/">Ai Generated Hentai MILFS</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://hentairead.io/">Hentairead.io</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://hentaibox.top/">HentaiBox</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://truyenhentaivn.store/">TruyenHentaiVN</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.hentaivnx.com/">HentaiVn</a>
                </td>
                <td>
                    <a href="https://www.hentaivnx.net/">www.hentaivnx.net</a>，
                    <a href="https://www.hentaivnx.vip/">www.hentaivnx.vip</a>，
                    <a href="https://www.hentaivnx.live/">www.hentaivnx.live</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://hentaithai.com/">HentaiThai</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://mimihentai.net/">KuroNeko</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://hentai.yoga/vn/gallery">Thư Viện Hentai</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://lnwdoujin.com/">เทพโดจิน</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>N站模板無變數圖名隨機</td>
                <td>
                    <a href="https://hentaivsmanga.com/">hentaivsmanga.com</a>，
                    <a href="https://savehentai.info/">savehentai.info</a>，
                    <a href="https://www.hentaihardcore.net/">www.hentaihardcore.net</a>，
                    <a href="https://hentai4all.com/">hentai4all.com</a>
                </td>
            </tr>
            <tr>
                <td>N站模板無變數無縮略圖</td>
                <td>
                    <a href="https://hentaidatia.com/">Hentai da Tia</a>，
                    <a href="https://hentaitokyo.net/">Hentai Tokyo</a>，
                    <a href="https://multi-manga.today/">multi-manga.today</a>，
                    <a href="https://w1.multi-manga.com/">w1.multi-manga.com</a>，
                    <a href="https://hmanga.today/">hmanga.today</a>，
                    <a href="https://nhentai.online/">nhentai.online</a>，
                    <a href="https://hentaiyaoi.net/">hentaiyaoi.net</a>，
                    <a href="https://nhentaiyaoi.net/">nhentaiyaoi.net</a>，
                    <a href="https://hentaibl.com/">hentaibl.com</a>，
                    <a href="https://nhentai.net.br/">nhentai.net.br</a>，
                    <a href="https://nhentaibr.com/">nhentaibr.com</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://mangaraw18.net/">漫画raw 18</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://xn--gmq92kd2rm1kx34a.com/">絶望漫画館</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.b-hentai.com/">H研-成年コミック研究会</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://oreno-erohon.com/">俺のエロ本</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://himebon.blog/">ひめぼん</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://nukemanga.com/">ヌケマン-エロ漫画</a>
                </td>
                <td>SPA網頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://eromanga-milf.com/">エロ漫画の艶</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://eroinasekai.com/h-mangaraw-reader-eroinasekai-hentai-tv/">EroinaSekai</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://momon-ga.com/">モモンガッ!!</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://nukibooks.com/">エロ漫画 ヌキブックス</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://momoniji.com/">エロモモ</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://doumura.com/">同人村</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://doujinnomori.com/">同人の森</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://doujinland.info/">同人らんど</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://news-edge.com/">エロ漫画ズポポ</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://book18.fans/">BOOK+18</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://d-hentai.net/">DHentai</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://fujokomi.com/">ふじょコミ！</a>
                </td>
                <td><a href="https://801books.com/">801books</a></td>
            </tr>
            <tr>
                <td>
                    <a href="https://lovecp-books.com/">LoveCP Books</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https:/boys-books.com/">Boys Books</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https:/blcollection.co/">BLコレクション</a>
                </td>
                <td>
                    <a href="https:/b-para.co/">BLぱらだいす</a>，
                    <a href="https:/bl-yaoiclub.com/">BLやおい倶楽部</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://ita-do.com/">いたどう エロマンガ同人誌</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://mogiero.com/">もぎたてエロ画像</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="http://hnalady.com/">エロ画像まとめ えっちなお姉さん</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://kimootoko.net/">キモ男陵辱同人道</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://moeimg.net/">二次萌エロ画像ブログ</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://nijifan.net/">にじエロファンタジア</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://18comic.vip/">禁漫天堂</a>
                </td>
                <td>手動插入圖片，由於需要重新繪製還原被分割的圖片，過程中CPU會全速運轉。 <a href="https://jmcmomic.github.io/">禁漫天堂發布頁</a>，<a href="https://jmcomic-fb.vip/">禁漫天堂發布頁2</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.niacg.com/">Xpicvid</a>
                </td>
                <td>
                    <a href="https://02.uno/">永久网域</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.wnacg.com/">紳士漫畫wnacg</a>
                </td>
                <td>合集有目錄的只作用在閱讀頁，其他的作用在詳情、閱讀頁，<a href="https://www.wnacg.ru/">www.wnacg.ru</a>，<a href="https://wnlink.ru/">紳士漫畫地址發布頁</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://thishentai.org/comics">thisHentai</a>
                </td>
                <td><a href="https://thishentai.org/manhwa">韓漫</a></td>
            </tr>
            <tr>
                <td>
                    <a href="https://neosek.ai/manga">NeoSekai</a>
                </td>
                <td>SPA網頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://manbashi.com/">漫巴士</a>
                </td>
                <td>SPA網頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://manhua.uk/">Comics</a>
                </td>
                <td>SPA網頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://csmanhua.cc/">成色漫画</a>
                </td>
                <td>SPA網頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://vtubo.com/manga">VTUBO</a>
                </td>
                <td>SPA網頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.favcomic.com/">喜漫漫画</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://manhuabika.com/">哔咔漫画</a>
                </td>
                <td>
                    SPA網頁，需註冊登入。
                    <a href="https://manhuapica.com/">manhuapica.com</a>,
                    <a href="https://picawang.com/">picawang.com</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://hasm.cc/tw/">HaSM.cc</a>
                </td>
                <td>SPA網頁，作用在詳情頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://hanimeone.me/comics">Hanime1.me</a>
                </td>
                <td>作用在詳情頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://web.nicecat.cc/">NiceCat</a>
                </td>
                <td>SPA網頁，作用在詳情頁。</td>
            </tr>
            <tr>
                <td>
                    <a href="https://hmanga.world/">HManga</a>
                </td>
                <td>SPA網頁，作用在閱讀頁，手動模式。</td>
            </tr>
            <tr>
                <td>
                    <a href="https://h-comic.com/">H-Comic</a>
                </td>
                <td>SPA網頁，作用在閱讀頁，手動模式。</td>
            </tr>
            <tr>
                <td>
                    <a href="https://mmero.com/">摸摸漫画</a>
                </td>
                <td>
                    SPA網頁，<a href="https://mmero.online/">发布网址1</a>，<a href="https://mmland.xyz/">发布网址2</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.itsacg.com/plugin.php?id=jameson_manhua">紳士泛漫畫</a>
                </td>
                <td>
                    <a href="https://itsacg.top/">福利漫畫地址發布頁</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://pachub.net/">PacHub</a>
                </td>
                <td>
                    <a href="https://pachub.net/comic">漫画</a>，<a href="https://pachub.net/hd">HD</a>，<a href="https://pachub.net/cosplay">Cosplay</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://acg01.com/home">ACG01 资源站</a>
                </td>
                <td>
                    SPA網頁，<a href="https://acg01.com/album">漫画</a>，<a href="https://acg01.com/album?source=tt">套图</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://joyacg.cc/comic/">JoyACG</a>
                </td>
                <td><a href="https://joyacg.pages.dev/">發布頁</a></td>
            </tr>
            <tr>
                <td>
                    <a href="https://lianzu11.com/">恋足</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://ahri8.monster/">松鼠症倉庫</a>
                </td>
                <td>
                    <a href="https://2026-01-31-akalist.top/">松鼠症倉庫-發佈頁</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://caitlin.top/">Caitlin.top</a>
                </td>
                <td>
                    <a href="https://ahri-gallery-20250322.top/">Ahri Gallery</a>，
                    <a href="https://xayahentai.com/">XayaHentai</a>，
                    <a href="https://lux-hentai.com/">Lux-Hentai</a>，
                    <a href="https://dvamh.top/">dvamh</a>，
                    <a href="https://zeri-m.top/">Zeri-m.top</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://nnhm81.com/">鸟鸟韩漫</a>
                </td>
                <td>网站域名：nnhm7.xyz, nnhanman3.com, nnhanman7.com, nnhanman9.com, nnhanman5.com, nnhanman66.com，nnhanman88.com，nnhm81.com，nnhm92.com，nnhm91.com</td>
            </tr>
            <!--
            <tr>
                <td>
                    <a href="https://bakamh.com/">巴卡漫画</a>
                </td>
                <td></td>
            </tr>
            -->
            <tr>
                <td>
                    <a href="https://seqingman.com/">色情漫</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://comic.tibiu.net/">TIBIU漫画</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://laosijix.org/">老司機禁漫</a>
                </td>
                <td>
                    <a href="https://laosiji6.com/">Laosiji6.com</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://iimhw.com/">爱漫画网</a>
                </td>
                <td>
                    <a href="https://mhmao.com/">漫画猫</a>，
                    <a href="https://mhgou.com/">漫画狗</a>，
                    <a href="https://mhzhu.com/">漫画猪</a>，
                    <a href="https://mhjia.com/">漫画家</a>，
                    <a href="https://mhxia.com/">漫画侠</a>，
                    <a href="https://lmanhua.com/">来漫画</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.hmw5.com/">韩漫屋</a>
                </td>
                <td>
                    <a href="https://www.mhw5.com/">漫画屋</a>，
                    <a href="https://agmhw.com/">绅士漫画网</a>，
                    <a href="https://rrtoon.com/">韩漫网</a>，
                    <a href="https://kxmh8.com/">开心漫画吧</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://18rouman.com/">肉肉漫画</a>
                </td>
                <td>
                    <a href="https://18rouman.org/">肉肉漫画</a>，
                    <a href="https://atm3.org/">凹凸漫</a>，
                    <a href="https://xman5.com/">X漫</a>，
                    <a href="https://rmtt7.com/">肉漫天堂</a>，
                    <a href="https://ttjm5.com/">天堂禁漫</a>，
                    <a href="https://daniao9.com/">大鸟禁漫</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://aman8.org/">A漫</a>
                </td>
                <td>
                    <a href="https://drmh2.com/">大人漫画</a>，
                    <a href="https://rman8.com/">肉漫屋</a>，
                    <a href="https://xiaoniao6.org/">小鸟禁漫</a>，
                    <a href="https://long91.com/">龙禁漫</a>，
                    <a href="https://smtt6.com/">色漫天堂</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://hman91.com/">H漫</a>
                </td>
                <td>
                    <a href="https://jmd9.com/">禁漫岛</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://mhds7.com/">漫畫大濕</a>
                </td>
                <td>
                    <a href="https://mhdashi.com/">mhdashi.com</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://kxmanhua.com/">开心看漫画</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://18mh.org/">18漫畫</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://wumtt.com/">污漫天堂</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.ikanmh.xyz/">漫小肆</a>
                </td>
                <td>
                    <a href="https://www.jjmhw2.top/">漫小肆</a>，<a href="http://www.freexcomic.com/">漫小肆永久页</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://18h.mm-cg.com/">18H</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://h-ciyuan.com/category/%e6%bc%ab%e7%94%bb/">H次元</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://litu100.xyz/">丽图·污漫画</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://avbebe.com/archives/category/%e6%88%90%e4%ba%bah%e6%bc%ab%e7%95%ab">Avbebe</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://acgmhn.com/">ACG漫画网</a>
                </td>
                <td>
                    <a href="https://porn-comic.com/">Porn-comic</a>，<a href="https://www.52acgn.xyz/">ACG漫画网最新网址1</a>，<a href="https://www.acgmh2025.xyz/">ACG漫画网最新网址2</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.acgxbus.com/">ACG漫画网</a>
                </td>
                <td>Mobile限定</td>
            </tr>
            <tr>
                <td>
                    <a href="http://www.177pica.com/">177漫画</a>
                </td>
                <td>
                    <a href="http://www.177picyy.com/">www.177picyy.com</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.cartoon18.com/">色漫網</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://sscomic.top/">涩涩漫画</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://18manga.top/">18H汉化漫画</a>
                </td>
                <td>
                    <a href="https://kk4.top/">kk4.top</a>，<a href="https://9xh.top/">很色情的漫画</a>，<a href="https://v-m.top/">涩涩汉化漫画</a>，<a href="https://cr8.top/">cr8.top</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.sexacg.xyz/">欲漫乐园</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://yousemanhua.com/">有色漫画网</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.aammhh.com/">韩漫之家</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://comic.hmgal.com/">H萌漫画</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.55comics.com/">污污漫书</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.diyihm.com/">日韩漫画</a>
                </td>
                <td>Mobile限定，<a href="https://www.lltoon.com/">www.lltoon.com</a>，<a href="https://www.rrtoon.com/">www.rrtoon.com</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://wwtoon.com/">歪歪漫画</a>
                </td>
                <td>Mobile限定，<a href="https://www.zztoon.com/">www.zztoon.com</a>，<a href="https://www.vvtoon.com/">www.vvtoon.com</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://tptoon.com/">头牌漫画网</a>
                </td>
                <td> Mobile限定 ，<a href="https://xs8.me/">地址发布页</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://tooncn.net/">tooncn</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://nnmh.cc/">楠楠漫画</a>
                </td>
                <td>
                    <a href="https://nnmhcc.github.io/">永久页1</a>，<a href="https://nnmh.pages.dev/">永久页2</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://jcomic.net/">JComic</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.ho5ho.com/">HO5HO</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://a.123548.xyz/">H漫画</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.manhuajl.com/">漫画精灵</a>
                </td>
                <td>
                    <a href="https://m.manhuajl.com/">m.manhuajl.com</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://love-mh.com/">爱漫画</a>
                </td>
                <td>
                    <a href="https://hmzhijia.com/">韩漫之家</a>，<a href="https://kaobeimanhua.com/">拷贝漫画</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://h-webtoon.com/">韓漫射</a>
                </td>
                <td>同格式，<a href="https://h-doujinshi.xyz/">h-doujinshi.xyz</a>，<a href="https://18hmanga.com/">18hmanga.com</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://kmh.sex/">K漫画</a>
                </td>
                <td>SPA網頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.55comic.com/">污污漫畫</a>
                </td>
                <td>
                    需要自動滾動元素，動態捕獲canvas轉為BlobURL。
                    <a href="https://www.comicbox.xyz/">www.comicbox.xyz</a>，
                    <a href="https://www.wucomic.art/">www.wucomic.art</a>，
                    <a href="https://www.wu55comic.live/">www.wu55comic.live</a>，
                    <a href="https://www.wu55comic.store/">www.wu55comic.store</a>，
                    <a href="https://www.wu55comic.website/">www.wu55comic.website</a>，
                    <a href="https://bitbucket.org/h365g/55comic/src/main/">永久頁</a>，
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://comic.comicnovel.top/">XES 漫画</a>
                </td>
                <td>
                    需要自動滾動元素，動態捕獲canvas轉為BlobURL，捕獲過程記憶體占用率極高，自動滾動捕獲過程如果容易卡住，需要手動滾出全部圖片，再進行滾動捕獲。。
                    <a href="https://xesclub.com/">xesclub.com</a>，
                    <a href="https://www.shimanshuo.com/">视漫说</a>，
                    <a href="https://sweet4two.com/">sweet4two.com</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://18h.animezilla.com/">18H 宅宅愛動漫</a>
                </td>
                <td></td>
            </tr>
        </tbody>
    </table>
</details>
<h2>📖 漫畫分類內置規則支持列表</h2>
<p>漫畫分類為了兼容我提交給東方永頁機(Pagetual)的翻頁規則和自己寫的專用腳本，部分規則預設為關閉狀態。</p>
<p>如有需要請透過UI選項設定開啟或幹脆修改腳本規則，也需要關閉東方永頁機(Pagetual)或自己加黑名單，不然會衝突。</p>
<p>透過UI開啟當前漫畫站規則的步驟 > 前往漫畫網站的閱讀頁面 > 瀏覽器右上角腳本管理器 > 圖片全載 > 設定 > 設定UI > 其他 > 勾選啟用當前漫畫站點規則 > 保存設定</p>
<p>2023/11/25 常規模式，絕大多數漫畫站增加了預讀下一話圖片的功能，有效的減少等待圖片載入的時間。</p>
<p>2024/04/27 為一些連線品質較好，漫畫持續更新的網站，添加無限滾動模式(自動翻頁)閱讀功能，透過腳本管理器選單開啟。</p>
<p>2024/05/10 無限滾動模式增加了預讀下一話和圖片的功能，讓翻頁更流暢。</p>
<p>2025/08 常規模式，畫廊增加漫畫目錄功能。</p>
<details>
    <summary><kbd>「 點擊展開查看 」</kbd></summary>
    <br>
    <table>
        <thead>
            <tr>
                <th>
                    <strong>網站</strong>
                </th>
                <th>
                    <strong>備註</strong>
                </th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td>
                    <a href="https://www.8comic.com/">8Comic無限動漫</a>
                </td>
                <td>有無限滾動模式加預讀</td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.mangacopy.com/">拷貝漫畫</a>
                </td>
                <td>
                    <a href="https://mangacopy.com/">mangacopy.com</a>，
                    <a href="https://copy2000.site/">copy2000.site</a>，
                    <a href="https://www.copy20.com/">www.copy20.com</a>，
                    <a href="https://copy20.com/">copy20.com</a>，
                    <a href="https://www.2025copy.com/">www.2025copy.com</a>，
                    <a href="https://2025copy.com/">2025copy.com</a>，
                    <a href="https://www.2026copy.com/">www.2026copy.com</a>，
                    <a href="https://2026copy.com/">2026copy.com</a>，
                    <a href="https://www.copy3000.com/">www.copy3000.com</a>，
                    <a href="https://copy3000.com/">copy3000.com</a>，
                    <a href="https://www.copy4000.com/">www.copy4000.com</a>，
                    <a href="https://copy4000.com/">copy4000.com</a>，
                    PC版向下滾動隱藏工具列，手機版無限滾動模式需在閱讀頁重新載入才會生效。
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.manga2026.com/comics?type=1">熱辣漫畫</a>
                </td>
                <td>
                    <a href="https://www.manga2026.xyz/comics?type=1">www.manga2026.xyz</a>，
                    <a href="https://www.manga2025.com/comics?type=1">www.manga2025.com</a>，
                    <a href="https://www.manga2024.com/comics?type=1">www.manga2024.com</a>，
                    <a href="https://www.2024manga.com/comics?type=1">www.2024manga.com</a>，
                    <a href="https://m.manga2026.com/v2h5/index">m.manga2026.com</a>，
                    <a href="https://m.manga2026.xyz/v2h5/index">m.manga2026.xyz</a>，
                    <a href="https://m.manga2025.com/v2h5/index">m.manga2025.com</a>，
                    <a href="https://m.manga2024.com/v2h5/index">m.manga2024.com</a>，
                    <a href="https://m.2024manga.com/v2h5/index">m.2024manga.com</a>，
                    付費漫畫依然需要有付費帳號登入後才能看全部，手機版無限滾動模式需在閱讀頁重新載入才會生效。
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.manhuagui.com/">Manhuagui看漫画</a>
                </td>
                <td>
                    <a href="https://tw.manhuagui.com/">tw.manhuagui.com</a>，<a href="https://m.manhuagui.com/">m.manhuagui.com</a>，有無限滾動模式加預讀
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.baozimh.com/">🌈️包子漫畫</a>
                </td>
                <td><a href="https://cn.baozimh.com/">🌈️包子漫畫</a>，有無限滾動模式加預讀，不用安裝APP也能觀看最新話。</td>
            </tr>
            <tr>
                <td>
                    <a href="https://godamh.com/">GODA漫畫</a>
                </td>
                <td>
                    <a href="https://n.telltome.net/">发布页</a> ，有無限滾動模式加預讀
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://baozimh.org/">包子漫畫</a>
                </td>
                <td>有無限滾動模式加預讀</td>
            </tr>
            <tr>
                <td>
                    <a href="https://m.hipmh.com/">嬉皮漫畫</a>
                </td>
                <td>有無限滾動模式</td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.guazimanhua.com/">瓜子漫画</a>
                </td>
                <td>有無限滾動模式加預讀</td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.tuku.cc/">图库漫画</a>
                </td>
                <td>有無限滾動模式加預讀</td>
            </tr>
            <tr>
                <td>
                    <a href="https://mycomic.com/">我的漫畫</a>
                </td>
                <td>有無限滾動模式加預讀</td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.311s.com/">漫画社</a>
                </td>
                <td>有無限滾動模式加預讀</td>
            </tr>
            <tr>
                <td>
                    <a href="https://mwmw.cc/">漫蛙库</a>
                </td>
                <td>
                    <a href="https://www.manwaku.cc/">防走失发布页</a>，<a href="https://www.su7.la/">防失联地址</a>，有無限滾動模式加預讀
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://manhua.zaimanhua.com/">再漫画</a>
                </td>
                <td>SPA網頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.kanman.com/">看漫画</a>
                </td>
                <td>SPA網頁，PC限定，<a href="https://www.kaimanhua.com/">爱飒漫画</a></td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.dm5.com/">DM5</a>
                </td>
                <td>
                    <a href="https://www.dm5.cn/">DM5</a>，<a href="https://m.dm5.com/">m.dm5.com</a>，有無限滾動模式
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://hk.1kkk.com/">極速</a>
                </td>
                <td>
                    <a href="https://m.1kkk.com/">m.1kkk.com</a>，有無限滾動模式
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.manhuaren.com/">漫画人</a>
                </td>
                <td>Mobile限定，有無限滾動模式</td>
            </tr>
            <tr>
                <td>
                    <a href="https://mangabz.com/manga-list-0-0-2/">Mangabz</a>
                </td>
                <td>PC版向下滾動隱藏工具列，有無限滾動模式加預讀</td>
            </tr>
            <tr>
                <td>
                    <a href="https://xmanhua.com/manga-list-0-0-2/">Xmanhua</a>
                </td>
                <td>同上</td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.yymanhua.com/manga-list-0-0-2/">yymanhua</a>
                </td>
                <td>同上</td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.mh160mh.com/">漫画160</a>
                </td>
                <td>
                    <a href="http://m.mh160mh.com/">m.mh160mh.com</a>，有無限滾動模式加預讀
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.ortzn.com/">天天漫画</a>
                </td>
                <td>有無限滾動模式加預讀</td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.dingmanhua.com/">顶漫画</a>
                </td>
                <td>
                    <a href="https://www.dmanhua.com/">D漫画</a>，有無限滾動模式加預讀
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.jiexi8.com/">杰西漫画</a>
                </td>
                <td>
                    <a href="https://www.pipimanhua.com/">皮皮漫画</a>，有無限滾動模式加預讀
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.fengchemh.com/">风车漫画</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.manhuaku.com.cn/">漫画库</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.zerobywai.com/">zero搬运网</a>
                </td>
                <td><a href="https://zerobyw.github.io/">域名</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.antbyw.com/plugin.php?id=jameson_manhua">蚂蚁搬运网</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.36mh.org/">36漫画</a>
                </td>
                <td>
                    <a href="https://www.dumanwu.org/">读漫屋</a>，
                    <a href="https://www.rumanhua.org/">如漫画</a>，
                    <a href="https://www.liumanhua.com/">六漫画</a>，
                    <a href="https://www.manhua55.com/">漫画屋</a>，
                    <a href="https://mh5.app/">漫画屋</a>，
                    <a href="https://www.ttkmh.com/">天天看漫画</a>，
                    <a href="https://www.ycymh.com/">追漫画</a>，
                    <a href="https://www.gfmh.app/">古風漫畫</a>，
                    <a href="https://manshiduo.org/">漫士多</a>，
                    <a href="https://bikabika.org/">哔咔哔咔</a>，
                    <a href="https://kuman.wang/">酷漫网</a>，
                    <a href="https://www.51manga.com/">51漫画网</a>，
                    <a href="https://www.pufeimh.com/">扑飞漫画</a>，
                    <a href="https://www.manhuaku.net/">漫画库</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="http://www.feifeimanhua.com/">飞飞漫画</a>
                </td>
                <td>
                    <a href="http://www.mh369.com/">皮皮漫画</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.manhua100.com/">漫画100</a>
                </td>
                <td>
                    <a href="https://www.manwamh5.com/">漫蛙漫画</a>，
                    <a href="https://www.kaixinman.com/">开心漫</a>，
                    <a href="https://www.manhuayu88.com/">漫画鱼</a>，
                    <a href="https://www.nicemh.com/">奈斯漫画</a>，
                    <a href="https://www.haoduoman.com/">好多漫</a>，
                    <a href="https://www.doubaomanhua.com/">豆包漫画</a>，
                    <a href="https://www.manhuala.com/">漫画站</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.pigmh.com/">小猪漫画</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.manhuazhan.com/">漫画站</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.miaoqumh.org/">喵趣漫画</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.manhua3.com/">漫画网</a>
                </td>
                <td>
                    <a href="https://www.manhuaba.com/">漫画吧</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.jingmingbg.com/">爱漫画</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.didimh.com/">滴滴漫画</a>
                </td>
                <td>
                    <a href="https://www.mh123.cc/">www.mh123.cc</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.manhuapi.cc/">漫画皮</a>
                </td>
                <td>
                    <a href="https://m.manhuapi.cc/">m.manhuapi.cc</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://dogemanga.com/">漫畫狗</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.hahacomic.com/">哈哈漫画</a>
                </td>
                <td>漫畫列表添加自動翻頁功能</td>
            </tr>
            <tr>
                <td>
                    <a href="http://www.yueman.cc/">漫画大全</a>
                </td>
                <td>
                    <a href="https://www.bengou.co/">笨狗漫画</a>，有無限滾動模式加預讀
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://manwa.me/">漫蛙漫画 manwa.cc</a>
                </td>
                <td>區域IP限制，<a href="https://mwmissing.cc/">防走失页1</a>，<a href="https://trello.com/b/NacDoP5n/manwa">防走失页2</a>，<a href="https://fuwz.cc/maKapG">跳转页</a>，手動按6自動滾動等待全部圖片載入，或勾選腳本管理器選單的自動滾動所有惰性載入的圖片元素，載入頁面後立即開始自動滾動、向下滾動隱藏工具列、更新頁自動載入更多、目錄展開全部章節，下載需先觸發載入全部圖片，函式使用到canvas需要繪製過程會有點卡。 </td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.58hl.com/">漫蛙漫画 manwa.xin</a>
                </td>
                <td> Mobile限定，<a href="https://manwa.xin/">防走失页</a>，<a href="https://trello.com/b/aneCxZCr">防走失页2</a>，圖片需要解密載入的時間會比較久。 </td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.yinghuamh.net/">樱花漫画</a>
                </td>
                <td>圖片伺服器很不穩定，下載很容易404。</td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.bilimanga.net/">嗶哩漫畫</a>
                </td>
                <td>Mobile限定，圖片伺服器有請求限制容易錯誤，<a href="https://www.bilicomic.net/">www.bilicomic.net</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://medibang.com/comics/">微漫画</a>
                </td>
                <td>只支持PC版，目錄頁手動插入圖片，閱讀頁手動分頁檢視。</td>
            </tr>
            <tr>
                <td>微信公众号</td>
                <td>樱花漫画的漫畫目錄連結，有的是導向漢化組的公眾號發布的漫畫連結。</td>
            </tr>
            <tr>
                <td>虎扑社区</td>
                <td>樱花漫画的漫畫目錄連結，有的是導向漢化組在虎扑社区發布的帖子連結。</td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.lightnovel.us/">轻之国度</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://komiic.com/">Komiic</a>
                </td>
                <td>SPA網頁，預設關閉，網站每天有圖片瀏覽張數限制。</td>
            </tr>
            <tr>
                <td>
                    <a href="http://www.ykmh.net/">优酷漫画</a>
                </td>
                <td>
                    <a href="http://m.ykmh.net/">m.ykmh.net</a>，預設關閉
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://comic.acgn.cc/">動漫戲說</a>
                </td>
                <td>預設關閉</td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.dongman.la/">動漫啦</a>
                </td>
                <td>
                    <a href="https://m.dongman.la/">m.dongman.la</a>，預設關閉
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.92mh.com/">92漫画</a>
                </td>
                <td>
                    <a href="https://m.92mh.com/">m.92mh.com</a>，預設關閉
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.31mh.cc/">31漫画</a>
                </td>
                <td>
                    <a href="https://m.31mh.cc/">m.31mh.cc</a>，預設關閉
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.manhua456.com/">漫画456</a>
                </td>
                <td>
                    <a href="https://m.manhua456.com/">m.manhua456.com</a>，預設關閉
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.wmh1234.com/">漫画1234</a>
                </td>
                <td>
                    <a href="https://m.wmh1234.com/">m.wmh1234.com</a>，預設關閉
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.mhw1.com/">漫画屋</a>
                </td>
                <td>
                    <a href="https://www.mh5.xyz/">www.mh5.xyz</a>，<a href="https://www.umh5.com/">www.umh5.com</a>，預設關閉
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.biqu8.xyz/">笔趣吧漫画</a>
                </td>
                <td>預設關閉</td>
            </tr>
            <tr>
                <td>
                    <a href="http://www.benzhu.cc/">笨猪漫画</a>
                </td>
                <td>預設關閉</td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.umh5.com/">有漫画屋</a>
                </td>
                <td>預設關閉</td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.setnmh.com/">山立漫畫</a>
                </td>
                <td>預設關閉</td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.tvbsmh.com/">TVBS漫畫</a>
                </td>
                <td>預設關閉</td>
            </tr>
            <tr>
                <td>
                    <a href="http://www.manben.com/">漫本</a>
                </td>
                <td>預設關閉</td>
            </tr>
            <tr>
                <td>
                    <a href="http://www.mkzhan.com/">漫客栈</a>
                </td>
                <td>預設關閉</td>
            </tr>
            <tr>
                <td>
                    <a href="https://manhua.sfacg.com/">SF在线漫画</a>
                </td>
                <td>預設關閉</td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.bikamanhua.com/">哔咔漫画</a>
                </td>
                <td>預設關閉</td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.webtoons.com/zh-hant/">LINE WEBTOON</a>
                </td>
                <td>目錄聚集所有章節、閱讀，預設關閉</td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.dongmanmanhua.cn/">咚漫</a>
                </td>
                <td>預設關閉</td>
            </tr>
            <tr>
                <td>
                    <a href="https://comic-days.com/">コミックDAYS</a>
                </td>
                <td>SPA網頁，
                    <a href="https://shonenjumpplus.com/">少年ジャンプ＋</a>，
                    <a href="https://kuragebunch.com/">くらげバンチ</a>，
                    <a href="https://www.sunday-webry.com/">サンデーうぇぶり</a>，
                    <a href="https://tonarinoyj.jp/">となりのヤングジャンプ</a>，
                    <a href="https://comic-gardo.com/">コミックガルド</a>，
                    <a href="https://comic-zenon.com/">ゼノン編集部</a>，
                    <a href="https://comic-gardo.com/">コミックガルド</a>，
                    <a href="https://comic-trail.com/">コミックトレイル</a>，
                    <a href="https://comic-action.com/">webアクション</a>，
                    <a href="https://magcomi.com/">マグコミ</a>，
                    <a href="https://feelweb.jp/">FEEL web</a>，
                    <a href="https://comicborder.com/">コミックボーダー</a>，
                    <a href="https://comic-ogyaaa.com/">COMIC OGYAAA!!</a>，
                    <a href="https://comic-earthstar.com/">コミック アース・スター</a>，
                    <a href="https://comic-seasons.com/">Seasons</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://kirapo.jp/">きら星ポータル</a>，
                </td>
                <td>                    
                    <a href="https://televikun-super-hero-comics.com/">小学館スーパーヒーローコミックス！</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://yawaspi.com/">やわらかスピリッツ</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://manga-meets.jp/">マンガMeets</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://zerosumonline.com/">ゼロサムオンライン</a>
                </td>
                <td>SPA網頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://ganma.jp/web">GANMA!(ガンマ)</a>
                </td>
                <td>SPA網頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.ganganonline.com/">ガンガンONLINE</a>
                </td>
                <td>SPA網頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://klz9.com/">KL</a>
                </td>
                <td>SPA網頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://jestful.net/">JF</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://klto9.com/">KT9</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://mn4u.net/">MN4U</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://mangaraw4u.com/">Mangaraw4u</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://old.klz9.com/">KL</a>
                </td>
                <td>
                    <a href="https://weloma.net/">Weloma</a>，
                    <a href="https://weloma.art/">Weloma</a>，
                    <a href="https://love4u.net/">Love4u</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://rawuwu.net/">RawUwU</a>
                </td>
                <td>
                    SPA網頁，
                    <a href="https://rawdevart.art/">Rawdevart</a>，
                    <a href="https://rawsakura.org/">RawSakura</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://mangarw.com/">MangaRw</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://mangaraw.co.uk/">MangaRaw</a>
                </td>
                <td>SPA網頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://mangaraw.ink/">mangaraw</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://mangaraw.xyz/">漫画 raw</a>
                </td>
                <td><a href="https://mangaraw.best/">漫画 raw</a></td>
            </tr>
            <tr>
                <td>
                    <a href="https://kumaraw.com/">KUMARAW</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://mangarawad.pics/">漫画raw</a>
                </td>
                <td>
                    <a href="https://dokiraw.cool/">Dokiraw</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://raw18.cyou/">Raw18</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://rawkuro.net/home">RawKuro</a>
                </td>
                <td>
                    <a href="https://manhuaplus.org/home">ManhuaPlus</a>，
                    <a href="https://mangakoma.net/">MangaKoma</a>，
                    <a href="https://raw1001.net/home">raw1001.net</a>，
                    <a href="https:///mangakoma01.net/">mangakoma01.net</a>，
                    <a href="https:///mangakoma01.top/">mangakoma01.top</a>，
                    <a href="https://mangaraw1001.cc/home">MangaRaw1001</a>，
                    <a href="https://manhuaplus.top/">ManhuaPlusTop</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://kmansin09.top/">K-漫神</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://sakuramaga.com/">Sakura Manga</a>
                </td>
                <td><a href="https://mangasakura.com/">mangasakura.com</a></td>
            </tr>
            <tr>
                <td>
                    <a href="https://jmanga.coach/home/">JManga</a>
                </td>
                <td>
                    <a href="https://rawotaku.com/home/">RawOtaku</a>，
                    <a href="https://manganow.to/home">MangaNow</a>，
                    <a href="https://mangaxo.com/home">MangaXo</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://hachiraw.net/">Hachiraw</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://hachiraw.win/">コミックシーモア</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://rawkuma.net/">Rawkuma</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://nihonkuni.com/">NihonKuni</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://rawinu.com/">RawINU</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://nicomanga.com/">NicoManga</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://manhuascans.org/">GodaComic 英文</a>
                </td>
                <td>有無限滾動模式加預讀</td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.mangago.me/">Mangago 英文</a>
                </td>
                <td>
                    <a href="https://www.mangago.zone/">mangago.zone</a>，
                    <a href="https://www.youhim.me/">youhim.me</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://mangadex.org/">MangaDex 英文</a>
                </td>
                <td>SPA網頁，只支持PC版。</td>
            </tr>
            <tr>
                <td>
                    <a href="https://namicomi.com/en">NamiComi 英文</a>
                </td>
                <td>SPA網頁，只支持PC版。</td>
            </tr>
            <tr>
                <td>
                    <a href="https://comick.live/home">Comick 英文</a>
                </td>
                <td>
                    SPA網頁，
                    <a href="https://comick.art/home">comick.art</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://weebcentral.com/">Weeb Central 英文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://asurascans.com/">Asura Scans 英文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://aquareader.io/">Aqua Manga 英文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://projectsuki.com/">Project Suki 英文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://atsu.moe/">Atsumaru 英文</a>
                </td>
                <td>SPA網頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://roliascan.com/home/">RoliaScan 英文</a>
                </td>
                <td><a href="https://mangataro.org/home">MangaTaro</a></td>
            </tr>
            <tr>
                <td>
                    <a href="https://reader.deathtollscans.net/">Death Toll Scans 英文</a>
                </td>
                <td>
                    <a href="https://lector.lolivault.net/">LoliVault</a>，
                    <a href="https://www.noranofansub.com/">NoraNoFansub</a>，
                    <a href="https://reader.seinagi.org.es/">Seinagi</a>，
                    <a href="https://adulto.seinagi.org.es/">Seinagi Hentai</a>，
                    <a href="https://online.seinagi.org.es/">SeinagiFansub</a>，
                    <a href="https://lector.pzykosis666hfansub.com/">Lector</a>，
                    <a href="https://reader.mangatellers.gr/">Mangatellers</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://dynasty-scans.com/">Dynasty Reader 英文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://mangaball.com/">Manga Ball 英文</a>
                </td>
                <td>SPA網頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://lgbtoon.com/">LGBTOON 英文</a>
                </td>
                <td>SPA網頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://baetoon.com/">BaeToon 英文</a>
                </td>
                <td>SPA網頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://madarascans.net/">MadaraScans 英文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://evascans.net/">Eva Scans 英文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://mgread.io/">Mgread.io 英文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.resetscans.net/">Reset Scans 英文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://rinkocomics.com/">Rinko Comics 英文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://freemanhwa.net/">FreeManhwa 英文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.mangaread.org/">MangaRead</a>
                </td>
                <td>
                    <a href="https://lhtranslation.net/home/">LHTranslation</a>，
                    <a href="https://manhuaus.com/">MANHUAUS.COM</a>，
                    <a href="https://www.toongod.org/home/">ToonGod</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.mangahere.cc/">MangaHere 英文</a>
                </td>
                <td>
                    <a href="https://fanfox.net/">Manga Fox</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.topmanhua.fan/">TopManhua 英文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://toonily.com/">Toonily 英文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://kunmanga.com/">Kun Manga 英文</a>
                </td>
                <td>
                    <a href="https://www.kunmanga.online/">Kun Manga 英文</a>，
                    <a href="https://www.kunmanga.co.uk/home">www.kunmanga.co.uk</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.likemanga.co.uk/">LikeManga 英文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://kuramanga.com/">KuraManga 英文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.zazamanga.com/">ZazaManga 英文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://ravenscans.org/">Raven Scans 英文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://en-thunderscans.com/">Thunder Scans 英文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://tritinia.org/">TritiniaScans 英文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://rokaricomics.com/">Rokari Comics 英文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://ragescans.com/">RageScans 英文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://legionscans.com/wp/">Cerberus Series 英文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://drakecomic.org/">Drake Scans 英文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://mangazin.org/">MANGA ZIN 英文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.manhwatoon.com/">Manhwatoon 英文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://mangadna.com/">MangaDNA 英文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://mangatrend.org/">Manga Trend 英文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://mangadass.com/">MangaDass 英文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://manga18.me/">Manga18.ME 英文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://manhwa18.cc/">Manhwa18 英文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://manhuabuddy.com/">ManhuaBuddy 英文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://mangasushi.org/">Mangasushi 英文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.zinmanga.net/">ZinManga 英文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.clanmanhwa.com/">ClanManhwa 英文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://setsuscans.com/">Setsu Scans 英文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://manhwaonline.org/">ManhwaOnline 英文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://manhwaclub.net/">manhwaclub 英文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://chikari.moe/">chikari.moe 英文</a>
                </td>
                <td>SPA網頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://yaoiscan.com/">YaoiScan 英文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://yaoi.me/">yaoi.me 英文</a>
                </td>
                <td>SPA網頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://linkmanga.com/">Linkmanga 英文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://lilymanga.net/">Lily Manga 英文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://lagoonscans.com/">Lagoon Scans 英文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://lectorhades.latamtoon.com/">HADES SCANS 英文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://mangagg.com/">MANGAGG 英文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://manhwatop.com/">MANHWATOP 英文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://manhuanext.com/">ManhuaNext 英文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://nyraxmanga.com/">Nyraxmanga 英文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://kissmanga.in/">Kissmanga 英文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://mangapill.com/">Mangapill 英文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://manga-doom.com/">Manga-Doom 英文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.mangatown.com/">MangaTown 英文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.mangahome.com/">MangaHome 英文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://comicasura.net/">Asura Scans 英文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://kingofshojo.com/">Kingofshojo 英文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://manhuaplus.org/home">Manhuaplus 英文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://demonicscans.org/">MangaDemon 英文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://ksgroupscans.com/home-site/">KS Scans 英文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://kokomangas.com/">KokoMangas 英文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://brainrotcomics.com/">BrainRotComics 英文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://bunmanga.com/">Bun Manga 英文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://comivex.com/">Comivex 英文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://mangayi.com/">Mangayi 英文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://bbato.com/">BBATOTO 英文</a>
                </td>
                <td>
                    <a href="https://bato1.co.uk/home">bato1.co.uk</a>，
                    <a href="https://xbato.co.uk/home">xbato.co.uk</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.mgeko.cc/">MangaGeko 英文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://ocecomic.com/">OceComic 英文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://sancomic.com/">Sancomic 英文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://xoxocomic.com/">Xoxocomic 英文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://grabber.zone/">Grabber Zone 英文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://comichubfree.com/">ComicHubFree 英文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://mangabolt.com/">MangaBolt 英文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://readmanhwas.com/">ReadManhwas 英文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://berripix.com/">BerriPix 英文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://mangamikan.com/">MangaMikan 英文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://paradisescans.com/">Paradise Scans 英文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://flamecomics.xyz/">Flame Comics 英文</a>
                </td>
                <td>SPA網頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://qimanga.com/">Qi Manga 英文</a>
                </td>
                <td>
                    SPA網頁，
                    <a href="https://ezmanga.org/">EZ Manga</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://hivetoons.org/">Hive Toon 英文</a>
                </td>
                <td>
                    SPA網頁，
                    <a href="https://vortexscans.org/">Vortex Scans</a>，
                    <a href="https://nyxscans.com/">Nyx Scans</a>，
                    <a href="https://en-hijala.com/">Hijala Scans</a>，
                    <a href="https://kencomics.com/">Ken Scans</a>，
                    <a href="https://magustoon.org/">Magus Manga</a>，
                    <a href="https://sanascans.com/">Sana scans</a>，
                    <a href="https://orion-scans.com/">Orion scans</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://valirscans.org/series?type=Manhwa,Manhua,Manga,Webtoon">ValirScans 英文</a>
                </td>
                <td>
                    SPA網頁，
                    <a href="https://desirescans.com/series?type=Manhwa,Manhua,Manga,Webtoon">DesireScans</a>，
                    <a href="https://divascans.org/series?type=Manhwa,Manhua,Manga,Webtoon">DivaScans</a>，
                    <a href="https://drakecomic.net/series?type=Manhwa,Manhua,Manga,Webtoon">Drake Scans</a>，
                    <a href="https://kaynscans.com/series?type=Manhwa,Manhua,Manga,Webtoon">Kayn Scan</a>，
                    <a href="https://elftoon.net/series?type=Manhwa,Manhua,Manga,Webtoon">Elf Toon</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.saiyanmanga.com/">SaiyanManga 英文</a>
                </td>
                <td>
                    SPA網頁，
                    <a href="https://www.mangagoku.com/">MangaGoku</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://luacomic.org/">Lua Comic 英文</a>
                </td>
                <td>SPA網頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://manhuatop.org/">Manhua Top 英文</a>
                </td>
                <td>SPA網頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://silentquill.net/">SilentQuill 英文</a>
                </td>
                <td>SPA網頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://nexcomic.com/">NexComic 英文</a>
                </td>
                <td>SPA網頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://renascans.net/">Renascans 英文</a>
                </td>
                <td>SPA網頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://onisaga.com/">OniSaga 英文</a>
                </td>
                <td>SPA網頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://nexcomic.com/">NexComic 英文</a>
                </td>
                <td>SPA網頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://manga.saytsu.com/">SetsuScans 英文</a>
                </td>
                <td>SPA網頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://manhuatop.org/">Manhua Top 英文</a>
                </td>
                <td>SPA網頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://webtoonclub.com/">WebtoonClub 英文</a>
                </td>
                <td>SPA網頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://toonz.to/">Toonz 英文</a>
                <td>
                    SPA網頁，
                    <a href="https://toonx.to/">Toonx</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://webnex.cc/">Webnex 英文</a>
                </td>
                <td>SPA網頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://fropi.net/">Fropi 英文</a>
                </td>
                <td>SPA網頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://komix.to/">Komix 英文</a>
                </td>
                <td>SPA網頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://justanime.to/manga">JustAnime 英文</a>
                </td>
                <td>SPA網頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://proxy.cubari.moe/#/">Cubari Proxy 英文</a>
                </td>
                <td>SPA網頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://danke.moe/">Danke fürs Lesen 英文</a>
                <td>
                    SPA網頁，
                    <a href="https://hachirumi.com/">Hachirumi</a>，
                    <a href="https://guya.cubari.moe/">Guya</a>，
                    <a href="https://mahoushoujobu.com/">Magical Translators</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://dreamteams.space/">DreamTeams 英文</a>
                </td>
                <td>SPA網頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://mangadot.net/">Mangadotnet 英文</a>
                </td>
                <td>SPA網頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.streamex.hn/manga">StreameX 英文</a>
                </td>
                <td>SPA網頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://stonescape.xyz/">StoneScape 英文</a>
                </td>
                <td>SPA網頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://kappabeast.com/">KappaBeast 英文</a>
                </td>
                <td>SPA網頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://xomanga.site/">XoManga 英文</a>
                </td>
                <td>SPA網頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://mayochuu.xyz/">MayoTune 英文</a>
                </td>
                <td>SPA網頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://mangade.io/">MangaDE 英文</a>
                </td>
                <td>SPA網頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.team-shadowi.com/">Team Shadowi 英文</a>
                </td>
                <td>SPA網頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://mangalix.com/">MangaLix 英文</a>
                </td>
                <td>SPA網頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://webdexscans.com/">Webdex Scans 英文</a>
                </td>
                <td>SPA網頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://sacachispa.site/">SACACHISPA 英文</a>
                </td>
                <td>SPA網頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://mangacloud.org/">MangaCloud 英文</a>
                </td>
                <td>SPA網頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://mangafire.to/">MangaFire 英文</a>
                </td>
                <td>SPA網頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://mangak.io/home">MangaK 英文</a>
                </td>
                <td>
                    SPA網頁，
                    <a href="https://manhuasite.com/home">ManhuaSite</a>，
                    <a href="https://toontop.io/home">TOONTOP</a>，
                    <a href="https://comizy.io/home">Comizy</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://asmotoon.com/">Asmodeus Universe 英文</a>
                </td>
                <td>
                    SPA網頁，
                    <a href="https://sirenscans.com/">Siren Scans</a>，
                    <a href="https://lunatoons.net/">Luna Toons</a>，
                    <a href="https://kaizenscan.com/">Kaizen Scan</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://genztoons.org/">Genz Toon 英文</a>，
                </td>
                <td>
                    <a href="https://kewnscans.org/">Kewn Scans</a>，
                    <a href="https://nyanukafe.com/">Nyanu Kafe</a>，
                    <a href="https://writerscans.com/">Writers' Scans</a>，
                    <a href="https://erisscans.com/">Eris Scans</a>，
                    <a href="https://timelesstoons.org/">Timeless Toons</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://luminaretranslations.com/series/?format=manga">Luminare Translations 英文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://artlapsa.com/">Art Lapsa 英文</a>
                </td>
                <td><a href="https://ritharscans.com/">Ritharscans 英文</a></td>
            </tr>
            <tr>
                <td>
                    <a href="https://mangakatana.com/">MangaKatana 英文</a>
                </td>
                <td>手動</td>
            </tr>
            <tr>
                <td>
                    <a href="https://mangafreak.me/">MangaFreak 英文</a>
                </td>
                <td><a href="https://ww3.mangafreak.me/">ww3.mangafreak.me</a></td>
            </tr>
            <tr>
                <td>
                    <a href="https://manhuaplus.com/">ManhuaPlus 英文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://mangastash.org/">Mangastash 英文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://readmanga.cc/">Read Manga 英文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://mangabuddy1.co.uk/home">MangaBuddy</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://mangack.com/">Mangack 英文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://scythescans.com/">Scythe Scans 英文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://manga-bay.biz/">Manga-Bay 英文</a>
                </td>
                <td>
                    <a href="https://yomu-manga.com/">Yomu-Manga</a>，
                    <a href="https://batcave.biz/">BatCave</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://dream-manga.com/">Dream-Manga 英文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://mangatop.org/">MangaTop 英文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://mangahot.org/">MangaHot 英文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://manhwahub.to/">ManhwaHub 英文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://manhuaus.club/">Manhuaus 英文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://manhwanex.com/">ManhwaNex 英文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://octopusmanga.com/">OctopusManga 英文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://manhwareads.com/">Manhwa Reads 英文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://mangavyvy.com/">VyManga 英文</a>
                </td>
                <td><a href="https://mangavyvy.net/">mangavyvy.net</a></td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.natomanga.com/">MangaNato 英文</a>
                </td>
                <td>
                    <a href="https://www.manganato.gg/">MangaNato</a>，
                    <a href="https://www.nelomanga.net/">MangaNelo</a>，
                    <a href="https://www.mangakakalot.gg/">MangaKakalot</a>，
                    <a href="https://www.mangabats.com/">Mangabat</a>，
                    <a href="https://www.vegetamanga.com/">VegetaManga</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://readcomiconline.li/">ReadComicOnline 英文</a>
                </td>
                <td>
                    <a href="https://www.zipcomic.com/">ZipComic</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://readcomicsonline.ru/">ReadComicsOnline 英文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.mangacherri.com/">MangaCherri 英文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://aquamanga.io/">Aqua Manga 英文</a>
                </td>
                <td><a href="https://aquareader.org/">aquareader.org</a></td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.manhwafan.com/">ManhwaClan 英文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://manhuahot.com/">ManhuaHot 英文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://gdscans.com/">GDScans 英文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.harimanga.co.uk/home">HariManga 英文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://mangaowl.io/">MangaOwl 英文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://s2read.com/">S2Manga 英文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://rizzfables.com/">Rizz Comics 英文</a>
                </td>
                <td></td>
            </tr>
            <tr>
            <tr>
                <td>
                    <a href="https://rackusreads.com/">New Rackus! 英文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://yakshacomics.com/">YakshaComics 英文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://arenascan.com/">Arenascans 英文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://athreascans.com/">Athrea Scans 英文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://akazascans.org/">Akaza Scans 英文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://reader.decadencescans.com/">Decadence Reader 英文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://rdscans.com/">RD Scans 英文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://manhwazone.com/explore">ManhwaZone 英文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://violetmanga.com/">Violetscans 英文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://boratscans.com/">Borat Scans 英文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.tarotscans.com/">Tarot Scans 英文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://tcbonepiecechapters.com/">TCB Scans 英文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://arc-relight.com/">Arc-Relight 英文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://assortedscans.com/reader/">Assorted Scans 英文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.murimscans.site/">Murim Scans 英文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://mangadrama.com/">Manga Drama 英文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://mangabuddy.space/">MangaBuddy 英文</a>
                </td>
                <td>
                    <a href="https://kaliscans.org/">KaliScans</a>，
                    <a href="https://mgjinx.vip/">MgJinx</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.mangakawaii.fr/">MangaKawaii 德文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://manga-tube.me/">MangaTube 德文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://onepiece.tube/">One Piece Tube 德文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://astral-manga.fr/">Astral Manga 法文</a>
                </td>
                <td>SPA網頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://fmteam.fr/">FMTeam.fr 法文</a>
                </td>
                <td>
                    SPA網頁，
                    <a href="https://hni-scantrad.net/">HNI-scantrad</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://punkrecordz.com/catalogue">Punk Records 法文</a>
                </td>
                <td>SPA網頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://rimuscan.fr/">Rimu Scans 法文</a>
                </td>
                <td>SPA網頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://poseidon-scans.net/">Poseidon Scans 法文</a>
                </td>
                <td>SPA網頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://blossom-scans.com/">Blossom Scans 法文</a>
                </td>
                <td>SPA網頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://lanortrad.com/">LanorTrad 法文</a>
                </td>
                <td>SPA網頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://twatt.fr/">Twatt 法文</a>
                </td>
                <td>SPA網頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://japscan.st/">Japscan 法文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://mangamoins.com/">Mangamoins 法文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://lelscanfr.com/">LelscanFR 法文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://bigsolo.org/">BigSolo 法文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://dassouscan.com/">DASSOU SCAN 法文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://sushiscan.net/">SushiScan 法文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.lelmanga.com/">Lelmanga 法文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://mangas-origines.fr/">Mangas Origines 法文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://manga-scantrad.io/">Manga-Scantrad 法文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.scan-vf.net/">Scan VF 法文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://furyosociety.com/">Furyo Society 法文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://scantrad-union.com/">Scantrad Union 法文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://mangabuff.ru/">Слив манги для вас 俄文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://mangamen.com/">MangaMen 俄文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://mangahub.cc/">Mangahub.cc 俄文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://remanga.org/">ReManga 俄文</a>
                </td>
                <td>SPA網頁，區域IP限制</td>
            </tr>
            <tr>
                <td>
                    <a href="https://mangalib.org/">MangaLib 俄文</a>
                </td>
                <td>
                    SPA網頁，區域IP限制，
                    <a href="https://mangalib.me/">mangalib.me</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://wamanga.ru/">WaManga 俄文</a>
                </td>
                <td>SPA網頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://com-x.life/">Com-X 俄文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://a.zazaza.me/">ZazaZa 俄文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://sxkomix.com/home/">SXKOMIX.com 俄文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://faust-web.com/">FAUST · ФАУСТ 烏克蘭文</a>
                </td>
                <td>SPA網頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://dgmanga.app/">DGMANGA 烏克蘭文</a>
                </td>
                <td>SPA網頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://manga.in.ua/">MangaInUA 烏克蘭文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://olympusxyz.com/">Olympus Scanlation 西班牙文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://zonatmo.to/home">Zonatmo.to 西班牙文</a>
                </td>
                <td>
                    SPA網頁，
                    <a href="https://otakuteca.net/home">Otakuteca</a>，
                    <a href="https://zonatmo.net/">Zonatmo.net</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://zonatmo.org/">ZonaTMO 西班牙文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://shademanga.com/">Shadow Manga 西班牙文</a>
                </td>
                <td>SPA網頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://ritto.cc/">Ritto 西班牙文</a>
                </td>
                <td>SPA網頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://eternalmangas.org/">Eternal Mangas 西班牙文</a>
                </td>
                <td>SPA網頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://lustoon.com/">LustToon 西班牙文</a>
                </td>
                <td>
                    SPA網頁，
                    <a href="https://raventard.xyz/">RavenManga</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://es.mangacrab.org/">MangaCrab 西班牙文</a>
                </td>
                <td>SPA網頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://lmtos.net/">Nanase Project 西班牙文</a>
                </td>
                <td>SPA網頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://one-piece-fans2.com/">One Piece Fans 西班牙文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://onfmangas.com/">ONF MANGAS 西班牙文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://rncalation.online/">RNCALATION 西班牙文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://mangalect.org/">MangaNexus 西班牙文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://lector-mangas.lat/">Lector manga 西班牙文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://tumanga.org/">Tu Manga 西班牙文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.kumanga.com/">KuManga 西班牙文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://heavenmanga.com/">HeavenManga 西班牙文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://lectortaurus.com/">TaurusManga 西班牙文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://infrafandub.com/">InfraFandub 西班牙文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://inmanga.com/">InManga 西班牙文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://animebbg.net/">AnimeBbg 西班牙文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://manga-oni.com/">MangaOni 西班牙文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://manhwaweb.com/">ManhwaWeb 西班牙文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://lectorhub.j5z.xyz/">LectorHub 西班牙文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://visor.chifa-tong.online/">Lector Asteria 西班牙文</a>
                </td>
                <td>
                    SPA網頁，
                    <a href="https://traduccionesmoonlight.com/">Traducciones Moonlight</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://mhscans.com/">MHScans 西班牙文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://lector.ragnascan.xyz/">RagnaScans 西班牙文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://cattoons.org/">Catoons 西班牙文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://qtoon.org/">Qtoon 西班牙文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://mangasnosekai.com/">Mangas No Sekai 西班牙文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://plotnofansub.com/">Plot Twist No Fansub 西班牙文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://mangatv.net/">MangaTV 西班牙文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://m440.in/">M440.in 西班牙文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.leercapitulo.co/">LeerCapitulo 西班牙文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://rncalation.online/">RNCALATION 西班牙文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://imperiomanhwa.com/">Imperio Manhwa 西班牙文</a>
                </td>
                <td>CSP限制</td>
            </tr>
            <tr>
                <td>
                    <a href="https://bokugents.com/">Bokugen Translation 西班牙文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://yuri-online.com/">Yuri Online 西班牙文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://dragontranslation.org/">DragonTranslation 西班牙文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://uchuujinmangas.com/">Uchuujin Scans 西班牙文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://undertranslations.com/">Under Translations 西班牙文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://manhwa-online.com/">Manhwa Online 西班牙文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://tumanga.net/">TuMangaNet 西班牙文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://mh.inventariooculto.com/">MHScans 西班牙文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://archiviumbar.com/">BarManga 西班牙文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://ikigaimangas.com/">Ikigai Mangas 西班牙文</a>
                </td>
                <td><a href="https://visualikigai.cmpunjabrashancard.pk/">visualikigai.cmpunjabrashancard.pk</a></td>
            </tr>
            <tr>
                <td>
                    <a href="https://leer.lectovela.com/">Leemiau 西班牙文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://samurai.j5z.xyz/">Samurai Scan 西班牙文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.yupmanga.com/">Yupmanga 西班牙文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://visormanga.com/">VisorManga 西班牙文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.spnmanga.com/">SpnManga 西班牙文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://vermanhwa.com/">VerManhwa 西班牙文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://lectorxd.com/">Lector XD 西班牙文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://imperiodabritannia.net/">Imperio Da Britannia 葡萄牙文</a>
                </td>
                <td>SPA網頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://beta.taimumangas.com/">Taimu 葡萄牙文</a>
                </td>
                <td>SPA網頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://lycantoons.com/">LycanToons 葡萄牙文</a>
                </td>
                <td>SPA網頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://geasscomics.xyz/">Geass Comics 葡萄牙文</a>
                </td>
                <td>SPA網頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://geasscomics.xyz/">Geass Comics 葡萄牙文</a>
                </td>
                <td>SPA網頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://arasakatoons.me/">ArasakaToons 葡萄牙文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://montetaiscanlator.xyz/">Monte Tai 葡萄牙文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://mangadash.net/">MangáDash 葡萄牙文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://flowermangas.net/">Flower Mangas 葡萄牙文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://mangalivre.blog/">Manga Livre 葡萄牙文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://mangalivre.to/">Manga Livre 葡萄牙文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://leituramanga.net/">Leitura Manga 葡萄牙文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://apenasmaisumyaoi.com/home/">AMUY Scan 葡萄牙文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.animexnovel.com/mangas">Anime X Novel 葡萄牙文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://covendasbruxonas.com/">Coven Scan 葡萄牙文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://euphoriascan.com/">Euphoria Scan 葡萄牙文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://nocfsb.com/">Nocturne Summer 葡萄牙文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://yurionair.top/">Yuri On Air 葡萄牙文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://tiraninha.world/">Little Tyrant 葡萄牙文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://reader.gtothegreatsite.net/">GTO The Great Site 義大利文</a>
                </td>
                <td>
                    SPA網頁，
                    <a href="https://lupiteam.net/">LupiTeam</a>，
                    <a href="https://reader.hastateam.com/">Hasta Reader</a>，
                    <a href="https://ddt.hastateam.com/">DDT Reader</a>，
                    <a href="https://www.phoenixscans.com/">Phoenix Scans</a>，
                    <a href="https://tuttoanimemanga.net/">TAM</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://dgtread.com/">DigitalTeam 義大利文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.mangaworld.me/">MangaWorld 義大利文</a>
                </td>
                <td><a href="https://www.mangaworldadult.org/">MangaWorldAdult</a></td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.zeurelscan.com/">ZeurelScan 義大利文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://juinjutsureader.ovh/">Juin Jutsu Team 義大利文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://shinobiscans.com/">ShinobiScans 義大利文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://monomanga.com.tr/manga">MonoManga 土耳其文</a>
                </td>
                <td>SPA網頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://hattoriscans.com/">Hattori Scans 土耳其文</a>
                </td>
                <td>SPA網頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://otakuangel.com/">OtakuAngel 土耳其文</a>
                </td>
                <td>SPA網頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://mangatepesi.com/">Manga Tepesi 土耳其文</a>
                </td>
                <td>SPA網頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://limonmanga.com/">Limon Manga 土耳其文</a>
                </td>
                <td>
                    SPA網頁，
                    <a href="https://eskimangalar.com/">Eski Mangalar</a>，
                    <a href="https://tenshimanga.com/">Tenshi Manga</a>，
                    <a href="https://eldermanga.com/">Elder Manga</a>，
                    <a href="https://uzaymanga.com/">Uzay Manga</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://yaoiflix.nl/">Yaoiflix 土耳其文</a>
                </td>
                <td>SPA網頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://manga.araznovel.com/">Araznovel 土耳其文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.kazescans.com/">Kaze Scans 土耳其文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://mangamac.com/">MangaMAC 土耳其文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.aesirscans.site/">AesirScans 土耳其文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.ruyamanga2.com/">Rüya Manga 土耳其文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://webtoonia.fun/">Webtoonia 土耳其文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://webtoontr.net/">Webtoon TR 土耳其文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://paradoxscans.com/">Paradox Scans 土耳其文</a>
                </td>
                <td>
                    <a href="https://korelimanga.com/">KoreliManga</a>，
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://manga.adonisfansub.com/">Adonis Fansub Manga 土耳其文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://okutoon.net/">OkuToon 土耳其文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://diamondfansub.com/">DiamondFansub 土耳其文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.raindropteamfan.com/">Raindrop Fansub 土耳其文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://gaiatoon.com/">GaiaToon 土耳其文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://tuhafscans.com/">Tuhaf Scans 土耳其文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://mangagezgini.online/">Manga Gezgini 土耳其文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://mangawow.org/">MangaWOW 土耳其文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://tortugaceviri.com/">Tortuga Çeviri 土耳其文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.nabicix.com/">Nabicix 土耳其文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://sereinscan.com/">Serein Scan 土耳其文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://trmangaoku.com/">Türkçe Manga Oku 土耳其文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://trmanga.com/">TR Webtoon 土耳其文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://webtoonhatti.club/">Webtoon Hatti 土耳其文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://v7.kiryuu.to/">Kiryuu 印尼文</a>
                </td>
                <td>
                    <a href="https://kiryuu.co/">kiryuu.co</a>，
                    <a href="https://kiryuu.io/">kiryuu.io</a>，
                    <a href="https://natsu.id/">natsu.id</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://v2.ikiru.wtf/">Ikiru 印尼文</a>
                </td>
                <td>SPA網頁，<a href="https://ikiru.id/">ikiru.id</a></td>
            </tr>
            <tr>
                <td>
                    <a href="https://komikaze.my.id/">Komikaze ID 印尼文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://verncomics.net/">verncomics 印尼文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://komikstation.org/">KomikStation 印尼文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.maid.my.id/">MaidMangaID 印尼文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://mangapoi.cloud/">Mangapoi 印尼文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.mynimeku.com/latest-komik/">MyNimeku 印尼文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://apkomik.cc/">APKOMIK 印尼文</a>
                </td>
                <td>
                    <a href="https://01.apkomik.com/">01.apkomik.com</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.komikup.com/">KomikUp 印尼文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://id.mgkomik.cc/">MGKOMIK 印尼文</a>
                </td>
                <td><a href="https://web1.mgkomik.cc/">MGKOMIK</a></td>
            </tr>
            <tr>
                <td>
                    <a href="https://komikindo.ch/">KomikIndo 印尼文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://westmanga.site/">WestManga 印尼文</a>
                </td>
                <td>
                    SPA網頁，
                    <a href="https://v1.westmanga.my/">v1.westmanga.my</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://thrive.moe/">Thrive.moe 印尼文</a>
                </td>
                <td>SPA網頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://komikcast.info/">KomikCast 印尼文</a>
                </td>
                <td>SPA網頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://ryukomik.com/">Ryukomik 印尼文</a>
                </td>
                <td>SPA網頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://01.komiku.asia/">Komiku 印尼文</a>
                </td>
                <td>SPA網頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://v3.ainzscans01.com/">Ainz Scans 印尼文</a>
                </td>
                <td>SPA網頁，<a href="https://ainzscans.net/">ainzscans.net</a></td>
            </tr>
            <tr>
                <td>
                    <a href="https://s1.shinigami.mx/">Shinigami 印尼文</a>
                </td>
                <td>SPA網頁，<a href="https://shinigami.to/">shinigami.to</a></td>
            </tr>
            <tr>
                <td>
                    <a href="https://01.kaguya.re/">Kaguya ID 印尼文</a>
                </td>
                <td>SPA網頁，CSP限制，<a href="https://dash.kaguya.re/">dash.kaguya.re</a></td>
            </tr>
            <tr>
                <td>
                    <a href="https://holodek.run/comic">HoloToon 印尼文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://comicaso.com/">Comicaso 印尼文</a>
                </td>
                <td>
                    CSP限制，<a href="https://comicaso.site/">comicaso.co</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://komiku.org/">Komiku 印尼文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://komikkita.net/home/">Komikkita 印尼文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.noromax.my.id/">Noromax 印尼文</a>
                </td>
                <td><a href="https://noromax02.my.id/">noromax02.my.id</a></td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.re-yume.my.id/">ReYume 印尼文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://themanga.site/">The Manga 印尼文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://01.sektekomik.id/">Sektekomik 印尼文</a>
                </td>
                <td>
                    <a href="https://01.komikzoid.id/">Komikzoid</a>，
                    <a href="https://01.neumanga.id/">Neumanga</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://bacakomik.my/">BacaKomik 印尼文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://wurmz.net/">Wurmz 印尼文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://klikmanga.org/">KlikManga 印尼文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://01.komiku.asia/">Komiku 印尼文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.iniotaku2.com/">Iniotaku 印尼文</a>
                </td>
                <td></td>
            <tr>
                <td>
                    <a href="https://03.lumosgg.com/">LumosKomik 印尼文</a>
                </td>
                <td><a href="https://lumoskomik.com/">lumoskomik.com</a></td>
            </tr>
            </tr>
            <tr>
                <td>
                    <a href="https://v6.luvyaa.co/">Luvyaa ID 印尼文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.manhwaindo.my/">ManhwaIndo 印尼文</a>
                </td>
                <td><a href="https://manhwaindo.io/">manhwaindo.io</a></td>
            </tr>
            <tr>
                <td>
                    <a href="https://mirrorkomik.info/">MirrorKomik 印尼文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://s2.soulscans.fit/">Soul Scans 印尼文</a>
                </td>
                <td><a href="https://soulscans.my.id/">soulscans.my.id</a></td>
            </tr>
            <tr>
                <td>
                    <a href="https://mangacanblog.com/">MangaCan Blog 印尼文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.lianscans.com/">LIAN Scans 印尼文</a>
                </td>
                <td></td>
            </tr>
            <!--
            <tr>
                <td>
                    <a href="https://mikoroku.com/">Mikoroku 印尼文</a>
                </td>
                <td></td>
            </tr>
            -->
            <tr>
                <td>
                    <a href="https://ztruyen.io.vn/">Ztruyện 越南文</a>
                </td>
                <td>SPA網頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://suicaodex.com/">SuicaoDex 越南文</a>
                </td>
                <td>SPA網頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://truyenqqno.com/">TruyenQQ 越南文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://truyenggvn.com/">TruyenGG 越南文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.toptruyenzone15.com/">TopTruyen 越南文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.baotangtruyen.vip/">BaoTangTruyen 越南文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://baotangtruyen.net/">Bảo tàng truyện 越南文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://truyenqq.com.vn/">Truyenqq.com.vn 越南文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://truyenvn.my/">TruyenVN 越南文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://teamsany/">Sany Team 越南文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.zettruyen.ink/">ZetTruyen 越南文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://toptruyen.co/">TopTruyen 越南文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://truyentranhtuan.me/">TruyenTranhtuan 越南文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://lorangeteam.art/">Lorangeteam 越南文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://meosua.org/">Mèo Sữa 越南文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://manga-th.net/">Manga-TH.Net 泰文</a>
                </td>
                <td>SPA網頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.oremanga.net/">Oremanga 泰文</a>
                </td>
                <td>SPA網頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.nekopost.net/">Nekopost 泰文</a>
                </td>
                <td>SPA網頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://manga168x.com/">Manga168x 泰文</a>
                </td>
                <td>X-Frame-Options 限制，SPA網頁</td>
            </tr>
            <tr>
                <td>
                    <a href="https://bully-manga.com/">Bully MANGA 泰文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.kingsmanga.net/">Kingsmanga 泰文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://toomtam-manga.com/">ToomTam 泰文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.niceoppai.net/">Niceoppai 泰文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://mangasuper.com/">Mangasuper.com 泰文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.zen-manga.net/">Zen-Manga 泰文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://manga-neko.com/">Manga-Neko 泰文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.flash-manga.net/">Flash-Manga 泰文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://joji-manga.com/">Joji-Manga 泰文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://manga168x.com/">Manga168 泰文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://ped-manga.com/">Ped-Manga.com 泰文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.up-manga.com/">Up-Manga 泰文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.go-mangax.com/">Go-Manga 泰文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://mangastep.com/">MangaStep 泰文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.mangaisekaithai.net/">MangaIsekaiThai 泰文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.xn--72ca0fgy7cem.com/">มังงะวาย.com 泰文</a>
                </td>
                <td></td>
            </tr>
            <tr>
                <td>
                    <a href="https://www.doujin-y.com/">Doujin-Y 泰文</a>
                </td>
                <td></td>
            </tr>
        </tbody>
    </table>
</details>
<h2>輔助分類內置規則支持列表</h2>
<details>
    <summary><kbd>「 點擊展開查看 」</kbd></summary>
    <br>
    <table>
        <thead>
            <tr>
                <th>
                    <strong>網站</strong>
                </th>
                <th>
                    <strong>備註</strong>
                </th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td>漫畫分類</td>
                <td>自動展開目錄</td>
            </tr>
            <tr>
                <td>ouo.io</td>
                <td>自動跳轉</td>
            </tr>
            <tr>
                <td>cuty.io</td>
                <td>自動跳轉</td>
            </tr>
            <tr>
                <td>Binto.click</td>
                <td>自動跳轉</td>
            </tr>
            <tr>
                <td>stfly.me</td>
                <td>半自動跳轉</td>
            </tr>
        </tbody>
    </table>
</details>
</body>
`;