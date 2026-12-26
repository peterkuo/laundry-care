# laundry-care 專案規則

此為獨立的 GitHub Pages 靜態 Web App（洗標圖示辨識速查表 Laundry Symbols，Top 100 #069）。先讀共用庫 `../webapp-kit/AGENTS.md` 與共用章節（離線備援：`docs/WEBAPP-RULES.md`）。本專案特例優先，使用繁體中文溝通。

## 核心範圍與設計定位
- **80/20 純淨核心**：捨棄辨識不準且易推訂閱的相機 OCR，依五大分類（水洗 `wash`／漂白 `bleach`／烘晾 `dry`／熨燙 `iron`／乾洗 `dryclean`）直接點選 ISO 3758 / GINETEX 對應純 SVG 圖示，秒查完整洗滌注意事項。
- **Beta 試作範圍**：`v001 · Beta`（`version.js` 維持 `'v001'`，頁首顯示 `v001 · Beta` 與純文字 `by TaiOne`）。洗標領域詳解目前完整提供繁體中文（`zh-TW`）與英文（`en`），其餘 16 語系外殼與安裝說明沿用範本齊備、詳解暫退回英文；待轉正前通過 5 角色黑盒假人驗貨（Persona QA）並補齊全 18 語系後再移除 `Beta`。
- **紀錄與備份**：`localStorage` 僅保存使用者目前洗標組合與「已儲存衣物」（`schemaVersion: 1`，鍵名 `laundry-care.state.v1` 與 `laundry-care.language`），支援一鍵 JSON 匯出／匯入備份，零上傳雲端。
- **分享歸類（R053）**：屬可帶參數設定與組合分享工具（`#wash=...&bleach=...&dry=...&iron=...&dc=...&bars=...`），於主畫面操作區提供「複製洗滌摘要」與「分享」按鈕。
- **公開統計**：僅在 `https://peterkuo.github.io/laundry-care/`（及 `index.html`）線上頂層開啟時，以 GoatCounter 端點 `https://taione.goatcounter.com/count` 計數一次，嚴格排除網址參數、片段與本機／離線檔案。

## 開發、驗收與發布指令
- 準備版號與重建離線單檔：`node tools/prepare-preview.mjs`
- 靜態與離線測試：`node --test tools/verify.mjs`
- 共用靜態穩健度檢查：`node ../webapp-kit/tools/stability-lint.mjs laundry-care`
- 本機預覽：`node tools/preview.mjs`（區域網實測加 `--lan`）
- 新 App 首發採 **GH 單線發布解耦**：未獲明確指令前，個別開發對話不執行 `gh repo create`、`gh-throttle.mjs` 或 `git push`，統一交由「GH 發布員」處理。
