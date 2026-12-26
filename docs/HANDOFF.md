# laundry-care 交接紀錄

## 狀態

**狀態：本機已驗收提交，待 GH 發布員單線建倉與 Pages 發布**

- 專案路徑：`C:\projects\webApp\laundry-care`（獨立 Git 儲存庫，分支 `main`）
- 目前版號：`v001 · Beta`（`version.js` 為 `const RELEASE = 'v001';`，頁首顯示 `v001 · Beta` 與純文字 `by TaiOne`）
- 預計公開遠端與網址：`https://github.com/peterkuo/laundry-care` → `https://peterkuo.github.io/laundry-care/`（**本對話未執行 `gh repo create`、未推送 GitHub、未修改 `webApps` 公開清單**）
- 多語公開目錄名稱：`tools/directory-names.json` 已填妥全 18 語系並通過 `validateDirectoryNames` 驗證。

## 目標與使用情境

- 來源：9 人陪審團公投榜 Top 100 **#069 洗標圖示辨識速查表 Laundry Symbols**（美食居家寵物與美妝），對標 Laundry Lens / Laundry Day。
- 80/20 核心：免相機辨識、免訂閱、零廣告、3 秒即開；依五大分類（水洗／漂白／烘晾／熨燙／乾洗）直接點選 42 枚純 SVG 標準圖示，立即查看完整注意事項與實用建議。
- 開箱預設載入 **Wool Knit / 羊毛針織** 洗標範例，另附 4 組一鍵範例、水盆橫線強度切換（0／1／2 條線）、複製洗滌摘要、URL `#` 片段分享、已儲存衣物清單（含復原 Undo）與一鍵 JSON 備份／匯入。
- 裝置優先：全裝置響應式 Web App（桌面 `1280×800` 雙欄＋手機 `390×844` 單欄大觸控區 ≥ `44×44px`）。

## 檔案分工、資料保存與快取

- `index.html`、`style.css`：無印亞麻棉白 × 丹寧藍極簡排版、Top Layer `#toast`（`popover="manual"`）含 `#toastUndo`、縫線感 5 格洗標組合條、`?` 說明視窗。
- `symbols.js`：42 枚純 SVG 向量洗標（ISO 3758 / GINETEX＋常見自然晾乾與不可擰乾），支援水盆橫線動態繪製與 4 組範例。
- `app.js`：`localStorage`（`laundry-care.state.v1`、`laundry-care.language`，含 `schemaVersion: 1` 與 `try/catch` 損毀容錯）、URL hash 分享與 `hashchange` 監聽、CRUD 與 JSON 備份／匯入。
- `locales.js`：沿用範本 18 語系外殼文字（安裝、更新、歷史版本、授權、回報連結）；領域洗標文字目前完整支援 `en` 與 `zh-TW`。
- `site.js`、`sw.js`、`download.js`、`versions.js`：瀏覽器自動查版與主畫面手動更新快取隔離、GoatCounter 統計嚴格鎖定 `https://peterkuo.github.io/laundry-care/`、`offline.html` 固定單檔下載（`Ctrl+S`／`⌘S`）、按需讀取 `history/index.json`（首版為 `[]`）。
- `tools/icons.mjs`：自製 SDF 反鋸齒水盆圖示生成器，已產出 `icons/app-180.png`、`app-192.png`、`app-512.png`。
- `tools/history.mjs`、`tools/verify.mjs`：白名單僅放行精確前綴 `https://peterkuo.github.io/webApps/feedback/?...` 與 `https://peterkuo.github.io/webApps/`，其餘外部連結一律禁止。

## 驗收結果（2026-12-26）

- `node tools/prepare-preview.mjs`：PASS（產出 `Preview v001` 與最新 `offline.html`）
- `node --test tools/verify.mjs`：**19/19 PASS**（無重複 ID、42 SVG 完整、18 語系外殼與目錄名稱、離線單檔與授權、SW 快取隔離、GoatCounter 隔離、孤兒控件檢查）
- `node ../webapp-kit/tools/stability-lint.mjs laundry-care`：**PASS（0 error, 0 warn）**
- 暫存無頭瀏覽器驗證（MS Edge + Playwright，測完已刪除 `_tmp_verify.py`）：**PASS**
  - 桌面 `1280×800` 與手機 `390×844`：0 `console.error`、0 `pageerror`、0 HTTP≥400、0 水平溢位、全部可見控件 Hit-Test 無遮擋／無裁切／手機按鈕達標。
  - 核心流程：開箱預設範例、5 分類切換與圖示點擊、水盆橫線 0/1/2 動態切換、範例切換、清空＋Undo、已儲存衣物新增／重整保留／JSON 匯出下載／刪除＋Undo、`#` deep-link 切換（已補 `hashchange` 監聽）、損毀 `localStorage` 容錯重載。
  - 語系與 RTL：`en`、`zh-TW`、`de`、`ar`（`dir="rtl"`）無爆版。
  - 離線單檔：`file://.../offline.html` 實開互動、切換分類與中英雙語零錯誤。

## 待辦與待實機項目

1. **GH 發布員接手**：單線執行 `gh repo create peterkuo/laundry-care --public`、推送 `main`、啟用 GitHub Pages（`main` 根目錄）、驗證線上 `https://peterkuo.github.io/laundry-care/` 與 GoatCounter 請求、投遞 `directory-queue` 同步公開目錄。
2. **Beta 轉正前待補**：
   - 補齊其餘 16 語系洗標詳解翻譯（目前暫以英文顯示）。
   - 通過 5 角色黑盒假人驗貨（Persona QA）。
   - 實機確認 iOS Safari / Android Chrome 主畫面獨立安裝與頂端安全區留白。

## 公開清單與 Local 清單狀態

- **Local 清單（`webApps.html`）**：本機驗收完成後透過 `node tools/catalog.mjs --add laundry-care "洗標速查表"` 與 `--refresh` 登記。
- **GitHub 公開目錄（`webApps`）**：待 GH 發布員上線後統一投遞 `directory-queue`（`Beta` 標籤）。

## GitHub 發布紀錄（GH 發布員）
- **發布時間**：2026-12-26T17:22:31.632Z
- **GitHub 儲存庫**：https://github.com/peterkuo/laundry-care（Public，分支 `main`）
- **Pages 來源**：`main` 根目錄（`/`）
- **正式網址**：https://peterkuo.github.io/laundry-care/
- **發布版號**：v001
- **公關佇列**：已透過 `publish-app.mjs laundry-care --sync --queue` 投遞至 `webApps` 待合批收錄。
