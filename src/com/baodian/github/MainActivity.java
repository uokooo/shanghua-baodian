package com.baodian.github;

import android.app.Activity;
import android.app.AlertDialog;
import android.content.ContentResolver;
import android.content.ContentValues;
import android.content.Intent;
import android.content.SharedPreferences;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.Environment;
import android.provider.MediaStore;
import android.text.Editable;
import android.text.TextWatcher;
import android.view.LayoutInflater;
import android.view.View;
import android.view.ViewGroup;
import android.widget.BaseAdapter;
import android.widget.EditText;
import android.widget.LinearLayout;
import android.widget.ListView;
import android.widget.TextView;
import android.widget.Toast;

import org.json.JSONArray;
import org.json.JSONObject;

import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.nio.charset.StandardCharsets;
import java.util.ArrayList;
import java.util.HashSet;
import java.util.List;
import java.util.Locale;
import java.util.Set;

public class MainActivity extends Activity {

    private static final int REQ_PICK_JSON = 1001;
    private static final int REQ_IMPORT_FAV = 1002;

    private final List<SiteItem> allSites = new ArrayList<>();
    private final List<SiteItem> filteredSites = new ArrayList<>();
    private Set<String> favorites = new HashSet<>();
    private SharedPreferences prefs;

    private SiteAdapter adapter;
    private EditText etSearch;
    private TextView btnClearSearch;
    private TextView tabAll;
    private TextView tabFav;
    private TextView tvCount;
    private LinearLayout emptyView;
    private ListView listSites;
    private boolean onlyFav = false;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        setContentView(R.layout.activity_main);

        prefs = getSharedPreferences("baodian_gh_prefs", MODE_PRIVATE);
        favorites = new HashSet<>(prefs.getStringSet("favorites", new HashSet<>()));

        etSearch = findViewById(R.id.etSearch);
        btnClearSearch = findViewById(R.id.btnClearSearch);
        tabAll = findViewById(R.id.tabAll);
        tabFav = findViewById(R.id.tabFav);
        tvCount = findViewById(R.id.tvCount);
        emptyView = findViewById(R.id.emptyView);
        listSites = findViewById(R.id.listSites);
        TextView btnImport = findViewById(R.id.btnImport);
        TextView btnEmptyImport = findViewById(R.id.btnEmptyImport);
        TextView btnCustomUrl = findViewById(R.id.btnCustomUrl);

        loadSitesFromStorage();

        adapter = new SiteAdapter(this);
        listSites.setAdapter(adapter);

        listSites.setOnItemClickListener((parent, view, position, id) -> {
            SiteItem item = filteredSites.get(position);
            openBrowser(item.name, item.url);
        });

        listSites.setOnItemLongClickListener((parent, view, position, id) -> {
            SiteItem item = filteredSites.get(position);
            showSiteOptionsDialog(item);
            return true;
        });

        etSearch.addTextChangedListener(new SearchWatcher(this));
        btnClearSearch.setOnClickListener(v -> etSearch.setText(""));

        tabAll.setOnClickListener(v -> {
            onlyFav = false;
            updateTabStyles();
            applyFilter();
        });

        tabFav.setOnClickListener(v -> {
            onlyFav = true;
            updateTabStyles();
            applyFilter();
        });

        btnImport.setOnClickListener(v -> showImportMenuDialog());
        btnEmptyImport.setOnClickListener(v -> showImportMenuDialog());
        btnCustomUrl.setOnClickListener(v -> showCustomUrlDialog());

        applyFilter();
    }

    private void updateTabStyles() {
        if (!onlyFav) {
            tabAll.setBackgroundResource(R.drawable.bg_chip_active);
            tabAll.setTextColor(0xFFFFFFFF);
            tabFav.setBackgroundResource(R.drawable.bg_chip_inactive);
            tabFav.setTextColor(0xFFB0B0C8);
        } else {
            tabFav.setBackgroundResource(R.drawable.bg_chip_active);
            tabFav.setTextColor(0xFFFFFFFF);
            tabAll.setBackgroundResource(R.drawable.bg_chip_inactive);
            tabAll.setTextColor(0xFFB0B0C8);
        }
    }

    private File getUserSitesFile() {
        return new File(getFilesDir(), "user_sites.json");
    }

    private void loadSitesFromStorage() {
        allSites.clear();
        File f = getUserSitesFile();
        if (!f.exists()) {
            return;
        }
        try (FileInputStream fis = new FileInputStream(f)) {
            String json = readAll(fis);
            parseSitesJson(json);
        } catch (Exception e) {
            e.printStackTrace();
        }
    }

    private String readAll(InputStream is) throws Exception {
        ByteArrayOutputStream bos = new ByteArrayOutputStream();
        byte[] buf = new byte[16384];
        int len;
        while ((len = is.read(buf)) != -1) {
            bos.write(buf, 0, len);
        }
        return new String(bos.toByteArray(), StandardCharsets.UTF_8);
    }

    private int parseSitesJson(String json) throws Exception {
        List<SiteItem> parsed = new ArrayList<>();
        JSONArray arr = new JSONArray(json);
        for (int i = 0; i < arr.length(); i++) {
            JSONObject obj = arr.getJSONObject(i);
            SiteItem item = new SiteItem();
            item.name = obj.optString("name", "");
            item.url = obj.optString("url", "");
            item.note = obj.optString("note", "");
            item.cat = obj.optString("cat", "");
            JSONArray mirrors = obj.optJSONArray("mirrors");
            if (mirrors != null) {
                for (int j = 0; j < mirrors.length(); j++) {
                    JSONObject m = mirrors.getJSONObject(j);
                    item.mirrors.add(new SiteItem.MirrorItem(
                            m.optString("label", ""),
                            m.optString("url", "")
                    ));
                }
            }
            if (!item.url.isEmpty()) {
                parsed.add(item);
            }
        }
        allSites.clear();
        allSites.addAll(parsed);
        return parsed.size();
    }

    private void saveUserSitesJson(String json) throws Exception {
        int count = parseSitesJson(json);
        try (FileOutputStream fos = new FileOutputStream(getUserSitesFile())) {
            fos.write(json.getBytes(StandardCharsets.UTF_8));
        }
        runOnUiThread(() -> {
            applyFilter();
            Toast.makeText(this, "成功导入 " + count + " 个站点", Toast.LENGTH_SHORT).show();
        });
    }

    private void showImportMenuDialog() {
        String subUrl = prefs.getString("sub_url", "");
        List<String> items = new ArrayList<>();
        items.add("📂 从本地 .json 文件导入");
        items.add("🌐 从网络订阅链接导入 (URL)");
        if (!subUrl.isEmpty()) {
            items.add("🔄 一键更新当前订阅");
        }
        items.add("✨ 加载内置安全示例图源");
        items.add("📤 导出收藏夹 (.json)");
        items.add("📥 导入收藏夹 (.json)");
        items.add("🗑️ 清空当前图源");
        items.add("ℹ️ 关于与开源声明 (MIT)");

        final boolean hasSub = !subUrl.isEmpty();
        new AlertDialog.Builder(this)
                .setTitle("📥 图源与收藏管理")
                .setItems(items.toArray(new String[0]), (d, which) -> {
                    int idx = which;
                    if (idx == 0) {
                        Intent intent = new Intent(Intent.ACTION_OPEN_DOCUMENT);
                        intent.addCategory(Intent.CATEGORY_OPENABLE);
                        intent.setType("*/*");
                        startActivityForResult(intent, REQ_PICK_JSON);
                    } else if (idx == 1) {
                        showUrlSubscribeDialog();
                    } else if (hasSub && idx == 2) {
                        fetchSubscription(subUrl);
                    } else {
                        int offset = hasSub ? 3 : 2;
                        if (idx == offset) {
                            loadExampleSites();
                        } else if (idx == offset + 1) {
                            exportFavorites();
                        } else if (idx == offset + 2) {
                            Intent intent = new Intent(Intent.ACTION_OPEN_DOCUMENT);
                            intent.addCategory(Intent.CATEGORY_OPENABLE);
                            intent.setType("*/*");
                            startActivityForResult(intent, REQ_IMPORT_FAV);
                        } else if (idx == offset + 3) {
                            getUserSitesFile().delete();
                            allSites.clear();
                            applyFilter();
                            Toast.makeText(this, "已清空图源", Toast.LENGTH_SHORT).show();
                        } else if (idx == offset + 4) {
                            showAboutDialog();
                        }
                    }
                })
                .setNegativeButton("关闭", null)
                .show();
    }

    private void loadExampleSites() {
        try (InputStream is = getAssets().open("sites.example.json")) {
            String json = readAll(is);
            saveUserSitesJson(json);
        } catch (Exception e) {
            Toast.makeText(this, "加载示例失败: " + e.getMessage(), Toast.LENGTH_SHORT).show();
        }
    }

    private void showUrlSubscribeDialog() {
        final EditText input = new EditText(this);
        input.setHint("https://example.com/sites.json");
        input.setSingleLine(true);
        String old = prefs.getString("sub_url", "");
        if (!old.isEmpty()) {
            input.setText(old);
            input.setSelection(old.length());
        }
        int pad = (int) (16 * getResources().getDisplayMetrics().density);
        input.setPadding(pad, pad, pad, pad);

        new AlertDialog.Builder(this)
                .setTitle("🌐 输入图源订阅链接")
                .setView(input)
                .setPositiveButton("导入", (d, w) -> {
                    String u = input.getText().toString().trim();
                    if (!u.isEmpty()) {
                        if (!u.startsWith("http://") && !u.startsWith("https://")) {
                            u = "https://" + u;
                        }
                        prefs.edit().putString("sub_url", u).apply();
                        fetchSubscription(u);
                    }
                })
                .setNegativeButton("取消", null)
                .show();
    }

    private void fetchSubscription(String urlStr) {
        Toast.makeText(this, "正在拉取图源...", Toast.LENGTH_SHORT).show();
        new Thread(() -> {
            HttpURLConnection conn = null;
            try {
                conn = (HttpURLConnection) new URL(urlStr).openConnection();
                conn.setConnectTimeout(15000);
                conn.setReadTimeout(15000);
                conn.setInstanceFollowRedirects(true);
                try (InputStream is = conn.getInputStream()) {
                    String json = readAll(is);
                    saveUserSitesJson(json);
                }
            } catch (Exception e) {
                runOnUiThread(() -> Toast.makeText(this, "订阅导入失败: " + e.getMessage(), Toast.LENGTH_LONG).show());
            } finally {
                if (conn != null) conn.disconnect();
            }
        }).start();
    }

    private void exportFavorites() {
        try {
            JSONArray arr = new JSONArray();
            for (String u : favorites) {
                arr.put(u);
            }
            byte[] data = arr.toString(2).getBytes(StandardCharsets.UTF_8);
            String fileName = "favorites_shanghua.json";
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
                ContentValues values = new ContentValues();
                values.put(MediaStore.Downloads.DISPLAY_NAME, fileName);
                values.put(MediaStore.Downloads.MIME_TYPE, "application/json");
                values.put(MediaStore.Downloads.RELATIVE_PATH, Environment.DIRECTORY_DOWNLOADS + "/赏花宝典");
                ContentResolver resolver = getContentResolver();
                Uri uri = resolver.insert(MediaStore.Downloads.EXTERNAL_CONTENT_URI, values);
                if (uri != null) {
                    try (java.io.OutputStream os = resolver.openOutputStream(uri)) {
                        if (os != null) os.write(data);
                    }
                }
            } else {
                File dir = new File(Environment.getExternalStoragePublicDirectory(Environment.DIRECTORY_DOWNLOADS), "赏花宝典");
                if (!dir.exists()) dir.mkdirs();
                try (FileOutputStream fos = new FileOutputStream(new File(dir, fileName))) {
                    fos.write(data);
                }
            }
            Toast.makeText(this, "已导出 " + favorites.size() + " 个收藏到 Download/赏花宝典/" + fileName, Toast.LENGTH_LONG).show();
        } catch (Exception e) {
            Toast.makeText(this, "导出失败: " + e.getMessage(), Toast.LENGTH_LONG).show();
        }
    }

    @Override
    protected void onActivityResult(int requestCode, int resultCode, Intent data) {
        super.onActivityResult(requestCode, resultCode, data);
        if (resultCode != RESULT_OK || data == null || data.getData() == null) return;
        Uri uri = data.getData();
        if (requestCode == REQ_PICK_JSON) {
            try (InputStream is = getContentResolver().openInputStream(uri)) {
                if (is != null) {
                    String json = readAll(is);
                    saveUserSitesJson(json);
                }
            } catch (Exception e) {
                Toast.makeText(this, "文件格式错误或读取失败: " + e.getMessage(), Toast.LENGTH_LONG).show();
            }
        } else if (requestCode == REQ_IMPORT_FAV) {
            try (InputStream is = getContentResolver().openInputStream(uri)) {
                if (is != null) {
                    String json = readAll(is);
                    JSONArray arr = new JSONArray(json);
                    int added = 0;
                    for (int i = 0; i < arr.length(); i++) {
                        String u = arr.optString(i, "").trim();
                        if (!u.isEmpty() && favorites.add(u)) added++;
                    }
                    prefs.edit().putStringSet("favorites", new HashSet<>(favorites)).apply();
                    applyFilter();
                    Toast.makeText(this, "成功导入 " + added + " 个新收藏", Toast.LENGTH_SHORT).show();
                }
            } catch (Exception e) {
                Toast.makeText(this, "收藏导入失败: " + e.getMessage(), Toast.LENGTH_LONG).show();
            }
        }
    }

    private void showAboutDialog() {
        new AlertDialog.Builder(this)
                .setTitle("ℹ️ 关于 赏花宝典 v1.0")
                .setMessage("本软件为纯净开源版图源浏览器壳，默认不包含任何敏感站点列表，需由用户自行导入图源使用。\n\n"
                        + "内置脚本引擎：圖片全載 Next+ (Full Picture Load Next+)\n"
                        + "原脚本作者：德克斯DEX\n"
                        + "开源协议：MIT License\n"
                        + "作者主页：https://greasyfork.org/users/20361\n\n"
                        + "仅供个人学习与技术交流，禁止用于商业用途。")
                .setPositiveButton("确定", null)
                .show();
    }

    private void applyFilter() {
        String q = etSearch.getText().toString().trim().toLowerCase(Locale.ROOT);
        filteredSites.clear();
        for (SiteItem item : allSites) {
            if (onlyFav && !favorites.contains(item.url)) {
                continue;
            }
            if (q.isEmpty()) {
                filteredSites.add(item);
                continue;
            }
            boolean match = item.name.toLowerCase(Locale.ROOT).contains(q)
                    || item.url.toLowerCase(Locale.ROOT).contains(q)
                    || item.note.toLowerCase(Locale.ROOT).contains(q)
                    || item.cat.toLowerCase(Locale.ROOT).contains(q);
            if (!match) {
                for (SiteItem.MirrorItem m : item.mirrors) {
                    if (m.url.toLowerCase(Locale.ROOT).contains(q)
                            || m.label.toLowerCase(Locale.ROOT).contains(q)) {
                        match = true;
                        break;
                    }
                }
            }
            if (match) {
                filteredSites.add(item);
            }
        }
        tvCount.setText(filteredSites.size() + " 个站点");
        boolean isEmpty = allSites.isEmpty();
        emptyView.setVisibility(isEmpty ? View.VISIBLE : View.GONE);
        listSites.setVisibility(isEmpty ? View.GONE : View.VISIBLE);
        adapter.notifyDataSetChanged();
    }

    private void toggleFavorite(String url) {
        if (favorites.contains(url)) {
            favorites.remove(url);
        } else {
            favorites.add(url);
        }
        prefs.edit().putStringSet("favorites", new HashSet<>(favorites)).apply();
        applyFilter();
    }

    private void openBrowser(String name, String url) {
        Intent intent = new Intent(this, BrowserActivity.class);
        intent.putExtra("site_name", name);
        intent.putExtra("site_url", url);
        startActivity(intent);
    }

    private void showSiteOptionsDialog(SiteItem item) {
        List<String> labels = new ArrayList<>();
        List<String> urls = new ArrayList<>();
        labels.add("主站: " + item.url);
        urls.add(item.url);
        for (SiteItem.MirrorItem m : item.mirrors) {
            labels.add((m.label.isEmpty() ? "备用" : m.label) + ": " + m.url);
            urls.add(m.url);
        }
        new AlertDialog.Builder(this)
                .setTitle(item.name)
                .setItems(labels.toArray(new String[0]), (d, which) -> openBrowser(item.name, urls.get(which)))
                .setNegativeButton("取消", null)
                .show();
    }

    private void showCustomUrlDialog() {
        final EditText input = new EditText(this);
        input.setHint("https://...");
        input.setSingleLine(true);
        input.setText("https://");
        input.setSelection(input.getText().length());
        int pad = (int) (16 * getResources().getDisplayMetrics().density);
        input.setPadding(pad, pad, pad, pad);

        new AlertDialog.Builder(this)
                .setTitle("打开自定义网址")
                .setView(input)
                .setPositiveButton("打开", (d, w) -> {
                    String u = input.getText().toString().trim();
                    if (!u.isEmpty()) {
                        if (!u.startsWith("http://") && !u.startsWith("https://")) {
                            u = "https://" + u;
                        }
                        openBrowser("自定义网页", u);
                    }
                })
                .setNegativeButton("取消", null)
                .show();
    }

    private static class SearchWatcher implements TextWatcher {
        private final MainActivity activity;
        SearchWatcher(MainActivity activity) { this.activity = activity; }

        @Override
        public void beforeTextChanged(CharSequence s, int start, int count, int after) {}

        @Override
        public void onTextChanged(CharSequence s, int start, int before, int count) {
            activity.btnClearSearch.setVisibility(s.length() > 0 ? View.VISIBLE : View.GONE);
            activity.applyFilter();
        }

        @Override
        public void afterTextChanged(Editable s) {}
    }

    private static class SiteAdapter extends BaseAdapter {
        private final MainActivity activity;
        SiteAdapter(MainActivity activity) { this.activity = activity; }

        @Override
        public int getCount() {
            return activity.filteredSites.size();
        }

        @Override
        public Object getItem(int position) {
            return activity.filteredSites.get(position);
        }

        @Override
        public long getItemId(int position) {
            return position;
        }

        @Override
        public View getView(int position, View convertView, ViewGroup parent) {
            ViewHolder h;
            if (convertView == null) {
                convertView = LayoutInflater.from(activity).inflate(R.layout.item_site, parent, false);
                h = new ViewHolder();
                h.tvName = convertView.findViewById(R.id.tvSiteName);
                h.tvUrl = convertView.findViewById(R.id.tvSiteUrl);
                h.tvNote = convertView.findViewById(R.id.tvSiteNote);
                h.tvCatBadge = convertView.findViewById(R.id.tvCatBadge);
                h.tvMirrorBadge = convertView.findViewById(R.id.tvMirrorBadge);
                h.btnFav = convertView.findViewById(R.id.btnFav);
                convertView.setTag(h);
            } else {
                h = (ViewHolder) convertView.getTag();
            }

            SiteItem item = (SiteItem) getItem(position);
            h.tvName.setText(item.name);
            h.tvUrl.setText(item.url);

            if (item.cat != null && !item.cat.isEmpty()) {
                h.tvCatBadge.setVisibility(View.VISIBLE);
                h.tvCatBadge.setText(item.cat);
            } else {
                h.tvCatBadge.setVisibility(View.GONE);
            }

            if (item.note != null && !item.note.isEmpty()) {
                h.tvNote.setVisibility(View.VISIBLE);
                h.tvNote.setText(item.note);
            } else {
                h.tvNote.setVisibility(View.GONE);
            }

            if (!item.mirrors.isEmpty()) {
                h.tvMirrorBadge.setVisibility(View.VISIBLE);
                h.tvMirrorBadge.setText("+" + item.mirrors.size() + " 备用");
                h.tvMirrorBadge.setOnClickListener(v -> activity.showSiteOptionsDialog(item));
            } else {
                h.tvMirrorBadge.setVisibility(View.GONE);
            }

            boolean isFav = activity.favorites.contains(item.url);
            h.btnFav.setText(isFav ? "★" : "☆");
            h.btnFav.setTextColor(isFav ? 0xFFFFD54F : 0xFF9A9AB0);
            h.btnFav.setOnClickListener(v -> activity.toggleFavorite(item.url));

            return convertView;
        }
    }

    private static class ViewHolder {
        TextView tvName;
        TextView tvUrl;
        TextView tvNote;
        TextView tvCatBadge;
        TextView tvMirrorBadge;
        TextView btnFav;
    }
}
