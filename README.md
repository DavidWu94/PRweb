# 職涯網站（IRC x MIS）

這是一個以「職涯測驗結果 IRC 與 MIS 職缺分析」為主題的多頁靜態網站，內容包含：

- IRC 職業性格說明
- MIS 職缺內容分析（含 104 連結）
- 自傳履歷與適任說明
- 大二階段未來充實規劃

## 檔案結構

- `index.html`：首頁與 IRC 介紹
- `job.html`：MIS 職缺分析
- `resume.html`：自傳履歷
- `plan.html`：未來規劃
- `styles.css`：全站樣式

## 本機預覽

可直接在瀏覽器開啟 `index.html`。

## 部署到 Vercel

### 方法一：Vercel 網站匯入（最簡單）

1. 將專案上傳到 GitHub。
2. 登入 Vercel 並點選 New Project。
3. 匯入此 GitHub 專案。
4. Framework Preset 選擇 Other。
5. Build Command 保持空白。
6. Output Directory 保持空白（根目錄）。
7. 按 Deploy 即可。

### 方法二：Vercel CLI

```bash
npm i -g vercel
vercel login
vercel
```

首次執行 `vercel` 時依提示設定：

- Set up and deploy? → `Y`
- Which scope? → 選擇你的帳號
- Link to existing project? → `N`（若首次）
- Project name → 自訂
- In which directory is your code located? → `.`

正式上線：

```bash
vercel --prod
```
