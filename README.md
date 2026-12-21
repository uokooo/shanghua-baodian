# 🌸 赏花宝典 v1.0（GitHub 纯净开源版）

一款基于 Android 原生 `WebView` 封装的轻量级看图/看漫专用浏览器壳。软件本身**不包含任何敏感或受版权保护的站点目录**，启动后由用户自行导入本地 `.json` 图源或网络订阅链接使用。

## ✨ 主要特性

- **纯净空壳设计**：仓库与安装包默认不内置任何敏感网址列表，支持从本地 `.json` 文件或 HTTPS 订阅链接导入图源，并支持一键更新订阅、收藏夹与实时搜索。
- **内置油猴运行环境**：完整适配 `GM_xmlhttpRequest`、`GM_getValue`/`GM_setValue`、`GM_registerMenuCommand`、`window.onurlchange` 及 `Blob` 分片下载，支持打包 `.zip` 保存至手机 `Download/赏花宝典/`。
- **大图预览增强**：大图预览右上角提供单张原图下载按钮，左下角批量下载按钮常驻可见。
- **网页去广告与防劫持**：内置常见广告域名拦截、底部悬浮横幅清理、透明点击劫持遮罩屏蔽与跨站弹窗静默拦截。

## 📄 图源 JSON 格式说明

可参考仓库内的 [`assets/sites.example.json`](assets/sites.example.json)：

```json
[
  {
    "name": "站点名称",
    "url": "https://example.com/",
    "note": "可选备注",
    "cat": "可选分类标签",
    "mirrors": [
      { "label": "备用域名", "url": "https://mirror.example.com/" }
    ]
  }
]
```

## 🛠️ 编译打包

需要 JDK 11+ 与 Android SDK Build-Tools 34（`aapt2`、`d8`、`zipalign`、`apksigner`）：

```bash
chmod +x build.sh
./build.sh
```

## 🙏 致谢与开源协议

- 本项目内置脚本引擎来自开源油猴脚本 **「圖片全載 Next+ (Full Picture Load Next+)」**（作者：**德克斯DEX**，主页：<https://greasyfork.org/users/20361>，协议：**MIT License**）。
- 本项目遵循 **MIT License** 开源，保留原作者署名、菜单说明及协议声明。第三方前端库（`JSZip`、`CryptoJS`、`jQuery`、`Viewer.js`、`Fancybox` 等）各自遵循其原开源/授权协议。

## ⚠️ 免责声明

本软件仅为浏览器与脚本的移动端运行外壳，不提供、不存储任何图源或网页内容。仅供个人学习、技术研究与爱好者交流使用，严禁用于任何商业用途或违法违规场景。
