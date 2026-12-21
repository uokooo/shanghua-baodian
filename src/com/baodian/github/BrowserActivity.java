package com.baodian.github;

import android.annotation.SuppressLint;
import android.app.Activity;
import android.app.AlertDialog;
import android.content.ContentResolver;
import android.content.ContentValues;
import android.content.SharedPreferences;
import android.graphics.Bitmap;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.Environment;
import android.provider.MediaStore;
import android.util.Base64;
import android.view.View;
import android.webkit.CookieManager;
import android.webkit.JavascriptInterface;
import android.webkit.JsPromptResult;
import android.webkit.JsResult;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.EditText;
import android.widget.ProgressBar;
import android.widget.TextView;
import android.widget.Toast;

import org.json.JSONArray;
import org.json.JSONObject;

import java.io.ByteArrayInputStream;
import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.nio.charset.StandardCharsets;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.Iterator;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

public class BrowserActivity extends Activity {

    private static final String MOBILE_UA = "Mozilla/5.0 (Linux; Android 13; Pixel 7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Mobile Safari/537.36";
    private static final String PC_UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36";

    private static String cachedPolyfill = null;
    private static String cachedAdblock = null;
    private static String cachedMainBundle = null;

    private static final String[] AD_DOMAINS = {
        "doubleclick.net", "googlesyndication.com", "googleadservices.com", "adservice.google.",
        "exoclick.com", "realsrv.com", "juicyads.com", "trafficjunky.", "popads.net", "popcash.net",
        "propellerads.com", "adsterra.", "clickadu.", "hilltopads.", "monetag.", "tsyndicate.com",
        "a-ads.com", "acscdn.com", "adnxs.com", "criteo.", "taboola.", "outbrain.", "mgid.com",
        "revcontent.", "bidvertiser.", "infolinks.", "histats.com", "51.la", "cnzz.com",
        "hm.baidu.com", "livejasmin.", "chaturbate.", "bongacams.", "stripchat."
    };

    private WebView webView;
    private ProgressBar progressBar;
    private TextView tvTitleUrl;
    private SharedPreferences gmPrefs;
    private boolean isPcUa = false;
    private boolean adblockEnabled = true;
    private String currentMainHost = "";
    private long lastBlockToastTime = 0;

    private final ExecutorService xhrExecutor = Executors.newFixedThreadPool(8);
    private final ConcurrentHashMap<Integer, String> xhrResults = new ConcurrentHashMap<>();
    private final Set<Integer> abortedXhrs = ConcurrentHashMap.newKeySet();
    private final ConcurrentHashMap<String, PendingFile> pendingFiles = new ConcurrentHashMap<>();

    private static class PendingFile {
        String safeName;
        String mimeType;
        Uri mediaUri;
        File legacyFile;
        OutputStream out;
    }

    private final List<MenuEntry> menuEntries = new ArrayList<>();
    private final Map<String, String> resourceFileMap = new HashMap<>();

    private static class MenuEntry {
        String id;
        String title;
        MenuEntry(String id, String title) {
            this.id = id;
            this.title = title;
        }
    }

    @SuppressLint({"SetJavaScriptEnabled", "AddJavascriptInterface"})
    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        setContentView(R.layout.activity_browser);

        gmPrefs = getSharedPreferences("gm_storage", MODE_PRIVATE);
        adblockEnabled = gmPrefs.getBoolean("__adblock_enabled", true);
        initResourceMap();

        String siteName = getIntent().getStringExtra("site_name");
        String siteUrl = getIntent().getStringExtra("site_url");
        if (siteUrl == null || siteUrl.isEmpty()) {
            finish();
            return;
        }

        webView = findViewById(R.id.webView);
        progressBar = findViewById(R.id.progressBar);
        tvTitleUrl = findViewById(R.id.tvTitleUrl);
        TextView btnHome = findViewById(R.id.btnHome);
        TextView btnBack = findViewById(R.id.btnBack);
        TextView btnForward = findViewById(R.id.btnForward);
        TextView btnScriptMenu = findViewById(R.id.btnScriptMenu);
        TextView btnReload = findViewById(R.id.btnReload);

        tvTitleUrl.setText(siteName != null ? siteName + " - " + siteUrl : siteUrl);

        WebSettings ws = webView.getSettings();
        ws.setJavaScriptEnabled(true);
        ws.setDomStorageEnabled(true);
        ws.setDatabaseEnabled(true);
        ws.setAllowFileAccess(true);
        ws.setMixedContentMode(WebSettings.MIXED_CONTENT_ALWAYS_ALLOW);
        ws.setUseWideViewPort(true);
        ws.setLoadWithOverviewMode(true);
        ws.setBuiltInZoomControls(true);
        ws.setDisplayZoomControls(false);
        ws.setSupportMultipleWindows(false);
        ws.setUserAgentString(MOBILE_UA);

        CookieManager cm = CookieManager.getInstance();
        cm.setAcceptCookie(true);
        cm.setAcceptThirdPartyCookies(webView, true);

        webView.addJavascriptInterface(new AndroidBridge(this), "AndroidBridge");

        webView.setWebViewClient(new MyWebViewClient(this));

        webView.setWebChromeClient(new MyWebChromeClient(this));

        btnHome.setOnClickListener(v -> finish());
        btnBack.setOnClickListener(v -> {
            if (webView.canGoBack()) webView.goBack();
        });
        btnForward.setOnClickListener(v -> {
            if (webView.canGoForward()) webView.goForward();
        });
        btnReload.setOnClickListener(v -> webView.reload());
        btnScriptMenu.setOnClickListener(v -> showScriptMenuDialog());
        tvTitleUrl.setOnClickListener(v -> showUrlEditDialog());

        webView.loadUrl(siteUrl);
    }

    private void initResourceMap() {
        resourceFileMap.put("JSZip_code", "script/deps/JSZip_code.js");
        resourceFileMap.put("CryptoJS_code", "script/deps/CryptoJS_code.js");
        resourceFileMap.put("JqueryJS", "script/deps/JqueryJS.js");
        resourceFileMap.put("FancyboxV6JS", "script/deps/FancyboxV6JS.js");
        resourceFileMap.put("FancyboxV6Css", "script/deps/FancyboxV6Css.css");
        resourceFileMap.put("FancyboxV5JS", "script/deps/FancyboxV5JS.js");
        resourceFileMap.put("FancyboxV5Css", "script/deps/FancyboxV5Css.css");
        resourceFileMap.put("FancyboxV3JS", "script/deps/FancyboxV3JS.js");
        resourceFileMap.put("FancyboxV3Css", "script/deps/FancyboxV3Css.css");
        resourceFileMap.put("ViewerJs", "script/deps/ViewerJs.js");
        resourceFileMap.put("ViewerJsCss", "script/deps/ViewerJsCss.css");
    }

    private String readAssetText(String path) {
        try (InputStream is = getAssets().open(path);
             ByteArrayOutputStream bos = new ByteArrayOutputStream()) {
            byte[] buf = new byte[16384];
            int len;
            while ((len = is.read(buf)) != -1) {
                bos.write(buf, 0, len);
            }
            return new String(bos.toByteArray(), StandardCharsets.UTF_8);
        } catch (Exception e) {
            return "";
        }
    }

    private synchronized void ensureScriptsLoaded() {
        if (cachedPolyfill == null) {
            cachedPolyfill = readAssetText("script/gm_polyfill.js");
        }
        if (cachedAdblock == null) {
            cachedAdblock = readAssetText("script/adblock.js");
        }
        if (cachedMainBundle == null) {
            StringBuilder sb = new StringBuilder(1024 * 1024 * 2);
            sb.append("(function(){\n");
            sb.append("try {\n");
            sb.append(readAssetText("script/deps/JSZip.js")).append("\n;\n");
            sb.append(readAssetText("script/deps/Full_Picture_Load_AllUtils.js")).append("\n;\n");
            sb.append(readAssetText("script/deps/Full_Picture_Load_RuleDataA.js")).append("\n;\n");
            sb.append(readAssetText("script/deps/Full_Picture_Load_RuleDataB.js")).append("\n;\n");
            sb.append(readAssetText("script/deps/readme_html.js")).append("\n;\n");
            sb.append(readAssetText("script/userscript.js")).append("\n;\n");
            sb.append("} catch(e) { console.error('Shanghua userscript error:', e); }\n");
            sb.append("})();");
            cachedMainBundle = sb.toString();
        }
    }

    private void injectUserscript(boolean force) {
        new Thread(() -> {
            ensureScriptsLoaded();
            runOnUiThread(() -> {
                if (webView == null) return;
                String guard = force
                        ? "window.__shanghuaLoaded = true;"
                        : "if (window.__shanghuaLoaded) return 'SKIP'; window.__shanghuaLoaded = true;";
                String adCode = adblockEnabled ? ("\n" + cachedAdblock) : "";
                webView.evaluateJavascript("(function(){" + guard + "\n" + cachedPolyfill + adCode + "\n return 'INJECT'; })();", res -> {
                    if (res != null && res.contains("INJECT")) {
                        webView.evaluateJavascript(cachedMainBundle, null);
                    }
                });
            });
        }).start();
    }

    private void showScriptMenuDialog() {
        List<String> titles = new ArrayList<>();
        List<String> ids = new ArrayList<>();
        titles.add("🔄 重新注入图片全载脚本");
        titles.add(adblockEnabled ? "🛡️ 网页去广告：已开启（点击关闭）" : "🛡️ 网页去广告：已关闭（点击开启）");
        titles.add(isPcUa ? "📱 切换为手机版 UA 并刷新" : "💻 切换为电脑版 UA 并刷新");

        synchronized (menuEntries) {
            for (MenuEntry entry : menuEntries) {
                titles.add(entry.title);
                ids.add(entry.id);
            }
        }

        new AlertDialog.Builder(this)
                .setTitle("🧩 脚本功能菜单")
                .setItems(titles.toArray(new String[0]), (d, which) -> {
                    if (which == 0) {
                        injectUserscript(true);
                        Toast.makeText(this, "已重新注入脚本", Toast.LENGTH_SHORT).show();
                    } else if (which == 1) {
                        adblockEnabled = !adblockEnabled;
                        gmPrefs.edit().putBoolean("__adblock_enabled", adblockEnabled).apply();
                        Toast.makeText(this, adblockEnabled ? "已开启网页去广告，正在刷新..." : "已关闭网页去广告，正在刷新...", Toast.LENGTH_SHORT).show();
                        webView.reload();
                    } else if (which == 2) {
                        isPcUa = !isPcUa;
                        webView.getSettings().setUserAgentString(isPcUa ? PC_UA : MOBILE_UA);
                        Toast.makeText(this, isPcUa ? "已切换为电脑版 UA" : "已切换为手机版 UA", Toast.LENGTH_SHORT).show();
                        webView.reload();
                    } else {
                        String id = ids.get(which - 3);
                        webView.evaluateJavascript("window.__gmInvokeMenu && window.__gmInvokeMenu(" + JSONObject.quote(id) + ");", null);
                    }
                })
                .setNegativeButton("关闭", null)
                .show();
    }

    private void showUrlEditDialog() {
        final EditText input = new EditText(this);
        input.setSingleLine(true);
        String cur = webView.getUrl();
        input.setText(cur != null ? cur : "");
        input.setSelection(input.getText().length());
        int pad = (int) (16 * getResources().getDisplayMetrics().density);
        input.setPadding(pad, pad, pad, pad);

        new AlertDialog.Builder(this)
                .setTitle("当前网址")
                .setView(input)
                .setPositiveButton("前往", (d, w) -> {
                    String u = input.getText().toString().trim();
                    if (!u.isEmpty()) {
                        if (!u.startsWith("http://") && !u.startsWith("https://")) {
                            u = "https://" + u;
                        }
                        webView.loadUrl(u);
                    }
                })
                .setNegativeButton("取消", null)
                .show();
    }

    @Override
    public void onBackPressed() {
        if (webView != null && webView.canGoBack()) {
            webView.goBack();
        } else {
            super.onBackPressed();
        }
    }

    @Override
    protected void onDestroy() {
        xhrExecutor.shutdownNow();
        if (webView != null) {
            webView.destroy();
            webView = null;
        }
        super.onDestroy();
    }

    private static class MyWebViewClient extends WebViewClient {
        private final BrowserActivity act;
        MyWebViewClient(BrowserActivity act) { this.act = act; }

        @Override
        public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest request) {
            if (act.adblockEnabled && request != null && request.getUrl() != null) {
                String url = request.getUrl().toString();
                String lower = url.toLowerCase();
                for (String domain : AD_DOMAINS) {
                    if (lower.contains(domain)) {
                        return new WebResourceResponse("text/plain", "utf-8", new ByteArrayInputStream(new byte[0]));
                    }
                }
                // Block common DGA ad loader scripts & DGA payload URLs (e.g. /V320260903.js and ?rid=...)
                if (lower.matches("https?://[^/]+/v\\d{8,10}\\.js(\\?.*)?") ||
                    lower.matches("https?://[a-z0-9]{8,14}\\.com/\\d{10,16}\\.[a-z0-9_-]{12,32}\\.\\d+\\.[a-z]+\\?rid=\\d+.*")) {
                    return new WebResourceResponse("application/javascript", "utf-8", new ByteArrayInputStream(new byte[0]));
                }
            }
            return super.shouldInterceptRequest(view, request);
        }

        @Override
        public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
            Uri uri = request.getUrl();
            String scheme = uri.getScheme();
            if (!("http".equalsIgnoreCase(scheme) || "https".equalsIgnoreCase(scheme))) {
                return true;
            }
            if (act.adblockEnabled && request.isForMainFrame()) {
                String url = uri.toString();
                String lower = url.toLowerCase();
                for (String domain : AD_DOMAINS) {
                    if (lower.contains(domain)) {
                        notifyBlocked();
                        return true;
                    }
                }
                String targetHost = uri.getHost() != null ? uri.getHost().toLowerCase() : "";
                String curBase = baseHost(act.currentMainHost);
                String tgtBase = baseHost(targetHost);
                if (!curBase.isEmpty() && !tgtBase.isEmpty() && !curBase.equals(tgtBase)) {
                    notifyBlocked();
                    return true;
                }
            }
            return false;
        }

        private void notifyBlocked() {
            long now = System.currentTimeMillis();
            if (now - act.lastBlockToastTime > 4000) {
                act.lastBlockToastTime = now;
                act.runOnUiThread(() -> Toast.makeText(act, "🛡️ 已拦截第三方广告跳转", Toast.LENGTH_SHORT).show());
            }
        }

        private String baseHost(String host) {
            if (host == null || host.isEmpty()) return "";
            String[] parts = host.split("\\.");
            if (parts.length >= 2) {
                return parts[parts.length - 2] + "." + parts[parts.length - 1];
            }
            return host;
        }

        @Override
        public void onPageStarted(WebView view, String url, Bitmap favicon) {
            super.onPageStarted(view, url, favicon);
            try {
                String h = Uri.parse(url).getHost();
                if (h != null && !h.isEmpty()) {
                    act.currentMainHost = h.toLowerCase();
                }
            } catch (Exception ignored) {}
            synchronized (act.menuEntries) {
                act.menuEntries.clear();
            }
            act.tvTitleUrl.setText(url);
        }

        @Override
        public void onPageFinished(WebView view, String url) {
            super.onPageFinished(view, url);
            if (url != null && (url.startsWith("http://") || url.startsWith("https://"))) {
                act.injectUserscript(false);
            }
        }
    }

    private static class MyWebChromeClient extends WebChromeClient {
        private final BrowserActivity act;
        MyWebChromeClient(BrowserActivity act) { this.act = act; }

        @Override
        public void onProgressChanged(WebView view, int newProgress) {
            if (newProgress < 100) {
                act.progressBar.setVisibility(View.VISIBLE);
                act.progressBar.setProgress(newProgress);
            } else {
                act.progressBar.setVisibility(View.GONE);
            }
        }

        @Override
        public void onReceivedTitle(WebView view, String title) {
            if (title != null && !title.isEmpty()) {
                act.tvTitleUrl.setText(title);
            }
        }

        @Override
        public boolean onJsAlert(WebView view, String url, String message, JsResult result) {
            new AlertDialog.Builder(act)
                    .setMessage(message)
                    .setPositiveButton("确定", (d, w) -> result.confirm())
                    .setOnCancelListener(d -> result.cancel())
                    .show();
            return true;
        }

        @Override
        public boolean onJsConfirm(WebView view, String url, String message, JsResult result) {
            new AlertDialog.Builder(act)
                    .setMessage(message)
                    .setPositiveButton("确定", (d, w) -> result.confirm())
                    .setNegativeButton("取消", (d, w) -> result.cancel())
                    .setOnCancelListener(d -> result.cancel())
                    .show();
            return true;
        }

        @Override
        public boolean onJsPrompt(WebView view, String url, String message, String defaultValue, JsPromptResult result) {
            final EditText input = new EditText(act);
            input.setText(defaultValue);
            new AlertDialog.Builder(act)
                    .setMessage(message)
                    .setView(input)
                    .setPositiveButton("确定", (d, w) -> result.confirm(input.getText().toString()))
                    .setNegativeButton("取消", (d, w) -> result.cancel())
                    .setOnCancelListener(d -> result.cancel())
                    .show();
            return true;
        }
    }

    private static class AndroidBridge {
        private final BrowserActivity act;
        AndroidBridge(BrowserActivity act) { this.act = act; }

        @JavascriptInterface
        public String gmGetAllValues() {
            JSONObject obj = new JSONObject();
            Map<String, ?> all = act.gmPrefs.getAll();
            for (Map.Entry<String, ?> entry : all.entrySet()) {
                Object val = entry.getValue();
                if (val instanceof String) {
                    String s = (String) val;
                    try {
                        if (s.startsWith("{")) obj.put(entry.getKey(), new JSONObject(s));
                        else if (s.startsWith("[")) obj.put(entry.getKey(), new JSONArray(s));
                        else if ("true".equals(s)) obj.put(entry.getKey(), true);
                        else if ("false".equals(s)) obj.put(entry.getKey(), false);
                        else if ("null".equals(s)) obj.put(entry.getKey(), JSONObject.NULL);
                        else if (s.startsWith("\"") && s.endsWith("\"")) obj.put(entry.getKey(), new JSONArray("[" + s + "]").get(0));
                        else obj.put(entry.getKey(), Double.parseDouble(s));
                    } catch (Exception e) {
                        try { obj.put(entry.getKey(), s); } catch (Exception ignored) {}
                    }
                }
            }
            return obj.toString();
        }

        @JavascriptInterface
        public void gmSetValue(String key, String jsonValue) {
            act.gmPrefs.edit().putString(key, jsonValue).apply();
        }

        @JavascriptInterface
        public void gmDeleteValue(String key) {
            act.gmPrefs.edit().remove(key).apply();
        }

        @JavascriptInterface
        public String getResourceText(String name) {
            String path = act.resourceFileMap.get(name);
            if (path == null) return "";
            return act.readAssetText(path);
        }

        @JavascriptInterface
        public void onMenuUpdated(String jsonItems) {
            try {
                JSONArray arr = new JSONArray(jsonItems);
                synchronized (act.menuEntries) {
                    act.menuEntries.clear();
                    for (int i = 0; i < arr.length(); i++) {
                        JSONObject o = arr.getJSONObject(i);
                        act.menuEntries.add(new MenuEntry(o.optString("id"), o.optString("title")));
                    }
                }
            } catch (Exception ignored) {}
        }

        @JavascriptInterface
        public void openUrl(String url) {
            act.runOnUiThread(() -> {
                if (act.webView != null) {
                    act.webView.loadUrl(url);
                }
            });
        }

        @JavascriptInterface
        public void gmXhrAbort(int reqId) {
            act.abortedXhrs.add(reqId);
        }

        @JavascriptInterface
        public String takeXhrResult(int reqId) {
            return act.xhrResults.remove(reqId);
        }

        @JavascriptInterface
        public void gmXhr(int reqId, String jsonPayload) {
            act.xhrExecutor.execute(() -> {
                JSONObject out = new JSONObject();
                HttpURLConnection conn = null;
                try {
                    if (act.abortedXhrs.remove(reqId)) return;
                    JSONObject req = new JSONObject(jsonPayload);
                    String urlStr = req.getString("url");
                    String method = req.optString("method", "GET");
                    String responseType = req.optString("responseType", "text");
                    int timeout = req.optInt("timeout", 30000);
                    boolean anonymous = req.optBoolean("anonymous", false);
                    JSONObject headers = req.optJSONObject("headers");

                    URL url = new URL(urlStr);
                    conn = (HttpURLConnection) url.openConnection();
                    conn.setRequestMethod(method);
                    conn.setConnectTimeout(timeout);
                    conn.setReadTimeout(timeout);
                    conn.setInstanceFollowRedirects(true);
                    conn.setRequestProperty("User-Agent", act.isPcUa ? PC_UA : MOBILE_UA);

                    if (!anonymous) {
                        String cmCookie = CookieManager.getInstance().getCookie(urlStr);
                        if (cmCookie != null && !cmCookie.isEmpty()) {
                            conn.setRequestProperty("Cookie", cmCookie);
                        }
                    }

                    if (headers != null) {
                        Iterator<String> keys = headers.keys();
                        while (keys.hasNext()) {
                            String k = keys.next();
                            conn.setRequestProperty(k, headers.optString(k, ""));
                        }
                    }

                    if (!req.isNull("data") && ("POST".equals(method) || "PUT".equals(method) || "PATCH".equals(method))) {
                        conn.setDoOutput(true);
                        byte[] body = req.getString("data").getBytes(StandardCharsets.UTF_8);
                        try (OutputStream os = conn.getOutputStream()) {
                            os.write(body);
                        }
                    }

                    int status = conn.getResponseCode();
                    String statusText = conn.getResponseMessage();
                    InputStream is = (status >= 200 && status < 400) ? conn.getInputStream() : conn.getErrorStream();
                    ByteArrayOutputStream bos = new ByteArrayOutputStream();
                    if (is != null) {
                        byte[] buf = new byte[16384];
                        int n;
                        while ((n = is.read(buf)) != -1) {
                            if (act.abortedXhrs.remove(reqId)) return;
                            bos.write(buf, 0, n);
                        }
                        is.close();
                    }
                    byte[] bytes = bos.toByteArray();

                    StringBuilder respHeaders = new StringBuilder();
                    Map<String, List<String>> hdrMap = conn.getHeaderFields();
                    if (hdrMap != null) {
                        for (Map.Entry<String, List<String>> e : hdrMap.entrySet()) {
                            if (e.getKey() == null) continue;
                            for (String val : e.getValue()) {
                                respHeaders.append(e.getKey()).append(": ").append(val).append("\r\n");
                            }
                        }
                    }

                    out.put("ok", true);
                    out.put("status", status);
                    out.put("statusText", statusText != null ? statusText : "");
                    out.put("responseHeaders", respHeaders.toString());
                    out.put("finalUrl", conn.getURL().toString());
                    out.put("contentType", conn.getContentType() != null ? conn.getContentType() : "application/octet-stream");

                    if ("blob".equals(responseType) || "arraybuffer".equals(responseType)) {
                        out.put("base64", Base64.encodeToString(bytes, Base64.NO_WRAP));
                    } else {
                        out.put("responseText", new String(bytes, StandardCharsets.UTF_8));
                    }
                } catch (Exception e) {
                    try {
                        out.put("ok", false);
                        out.put("error", e.toString());
                    } catch (Exception ignored) {}
                } finally {
                    if (conn != null) conn.disconnect();
                }

                act.xhrResults.put(reqId, out.toString());
                act.runOnUiThread(() -> {
                    if (act.webView != null) {
                        act.webView.evaluateJavascript("window.__gmXhrDone && window.__gmXhrDone(" + reqId + ");", null);
                    }
                });
            });
        }

        @JavascriptInterface
        public String beginFileSave(String filename, String mimeType) {
            try {
                String safeName = filename.replaceAll("[\\\\/:*?\"<>|]", "_");
                if (safeName.isEmpty()) safeName = "download_" + System.currentTimeMillis();
                String id = "f_" + System.nanoTime();
                PendingFile pf = new PendingFile();
                pf.safeName = safeName;
                pf.mimeType = (mimeType != null && !mimeType.isEmpty()) ? mimeType : "application/octet-stream";

                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
                    ContentValues values = new ContentValues();
                    values.put(MediaStore.Downloads.DISPLAY_NAME, safeName);
                    values.put(MediaStore.Downloads.MIME_TYPE, pf.mimeType);
                    values.put(MediaStore.Downloads.RELATIVE_PATH, Environment.DIRECTORY_DOWNLOADS + "/赏花宝典");
                    values.put(MediaStore.Downloads.IS_PENDING, 1);
                    ContentResolver resolver = act.getContentResolver();
                    Uri uri = resolver.insert(MediaStore.Downloads.EXTERNAL_CONTENT_URI, values);
                    if (uri == null) return "";
                    pf.mediaUri = uri;
                    pf.out = resolver.openOutputStream(uri);
                } else {
                    File dir = new File(Environment.getExternalStoragePublicDirectory(Environment.DIRECTORY_DOWNLOADS), "赏花宝典");
                    if (!dir.exists()) dir.mkdirs();
                    File outFile = new File(dir, safeName);
                    pf.legacyFile = outFile;
                    pf.out = new FileOutputStream(outFile);
                }
                if (pf.out == null) return "";
                act.pendingFiles.put(id, pf);
                return id;
            } catch (Exception e) {
                act.runOnUiThread(() -> Toast.makeText(act, "创建文件失败: " + e.getMessage(), Toast.LENGTH_LONG).show());
                return "";
            }
        }

        @JavascriptInterface
        public void appendFileChunk(String transferId, String base64Chunk) {
            PendingFile pf = act.pendingFiles.get(transferId);
            if (pf == null || pf.out == null) return;
            try {
                byte[] bytes = Base64.decode(base64Chunk, Base64.DEFAULT);
                pf.out.write(bytes);
            } catch (Exception e) {
                abortFileSave(transferId);
            }
        }

        @JavascriptInterface
        public void finishFileSave(String transferId) {
            PendingFile pf = act.pendingFiles.remove(transferId);
            if (pf == null) return;
            try {
                if (pf.out != null) {
                    pf.out.flush();
                    pf.out.close();
                }
                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q && pf.mediaUri != null) {
                    ContentValues cv = new ContentValues();
                    cv.put(MediaStore.Downloads.IS_PENDING, 0);
                    act.getContentResolver().update(pf.mediaUri, cv, null, null);
                }
                final String name = pf.safeName;
                act.runOnUiThread(() -> Toast.makeText(act, "已保存: Download/赏花宝典/" + name, Toast.LENGTH_LONG).show());
            } catch (Exception e) {
                act.runOnUiThread(() -> Toast.makeText(act, "保存失败: " + e.getMessage(), Toast.LENGTH_LONG).show());
            }
        }

        @JavascriptInterface
        public void abortFileSave(String transferId) {
            PendingFile pf = act.pendingFiles.remove(transferId);
            if (pf == null) return;
            try { if (pf.out != null) pf.out.close(); } catch (Exception ignored) {}
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q && pf.mediaUri != null) {
                try { act.getContentResolver().delete(pf.mediaUri, null, null); } catch (Exception ignored) {}
            } else if (pf.legacyFile != null) {
                pf.legacyFile.delete();
            }
        }

        @JavascriptInterface
        public void saveBase64File(String base64Data, String filename, String mimeType) {
            String id = beginFileSave(filename, mimeType);
            if (!id.isEmpty()) {
                appendFileChunk(id, base64Data);
                finishFileSave(id);
            }
        }
    }
}
