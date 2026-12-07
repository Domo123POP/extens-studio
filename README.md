# 曜影工作室 The Extens Studio 網站

正式網址：<https://www.extens.studio>（輸入 extens.studio 也會自動轉到 www）

純靜態網站（HTML + CSS + JS），不需要後端、不需要建置步驟，直接部署到 GitHub Pages。

## 檔案結構

```
.
├── index.html            首頁
├── works.html            作品集列表（含分類篩選）
├── works/
│   └── project-01.html   作品內頁範本（新增作品就複製這個檔）
├── creators.html         創作者經營
├── about.html            關於我們
├── contact.html          聯絡我們（Formspree 表單 + 地圖）
├── 404.html              找不到頁面
├── css/style.css         全站樣式（顏色、字體在最上方 :root）
├── js/main.js            選單、捲動效果、作品篩選、表單送出
├── images/               圖片（logo、favicon、社群預覽圖、橫幅、作品、服務）
├── favicon.ico
├── CNAME                 自訂網域（只有一行網域）
├── .nojekyll             告訴 GitHub Pages 不要用 Jekyll 處理
├── robots.txt
├── sitemap.xml
└── tools/optimize-images.sh   圖片壓縮小工具（macOS）
```

## 撰寫規則（很重要）

1. **一律用相對路徑**：`css/style.css`、`images/works/a.jpg`、`works.html`。
   不要用 `/css/style.css`（開頭有 `/`），否則在 `帳號.github.io/repo/` 底下會壞掉。
   `works/` 資料夾內的頁面要用 `../` 回到上一層，例如 `../css/style.css`。
2. **檔名一律小寫英文、數字、連字號**，例如 `wedding-2026.jpg`。
   Mac 不分大小寫，但 GitHub Pages 分，`Photo.JPG` 和 `photo.jpg` 是不同檔案。
3. 以下幾處**必須用完整網址**（社群平台與搜尋引擎的規定），換網域時要一起改：
   `canonical`、`og:url`、`og:image`、`sitemap.xml`、`robots.txt`、`CNAME`。
   目前正式網域已設為 `www.extens.studio`；若日後更換網域，用 VS Code 的「全域搜尋取代」一次換掉即可。
4. 圖片要先壓縮再放進來，並加上 `loading="lazy"`（第一屏的圖片除外）、`width`、`height`。

## 本機預覽

直接用瀏覽器打開 `index.html` 即可，或在資料夾內執行：

```bash
python3 -m http.server 8000
# 開啟 http://localhost:8000
```

> 表單在本機預覽時也能送出（只要填了 Formspree ID）。

## 壓縮圖片

```bash
bash tools/optimize-images.sh ~/Desktop/原圖 images/works 1600
```

最長邊縮到 1600px、轉 JPEG 品質 80、檔名自動轉小寫。也可以用線上工具 [Squoosh](https://squoosh.app/)。

社群分享預覽圖 `images/og-image.jpg` 請維持 **1200 × 630**。

---

## 部署步驟

### 1. 設定表單（Formspree）

1. 到 <https://formspree.io> 註冊並建立新表單（New Form），通知信箱填你要收信的 Email。
2. 會拿到類似 `https://formspree.io/f/xyzabcde` 的網址。
3. 打開 `contact.html`，把 `YOUR_FORM_ID` 換成 `xyzabcde`。
4. 在 Formspree 表單設定中，把允許的網域（Restrict to domain）設成你的網域，避免被盜用。

這個表單 ID 是公開的，不是密鑰。**不要**把任何 API key、密碼寫進網站程式碼。

### 2. 上傳到 GitHub

1. 登入 GitHub → 右上角 **+** → **New repository**。
2. Repository name 取一個名字，例如 `studio-site`（**不要**取 `帳號.github.io`）。
3. 選 **Public**（免費帳號的 Pages 需要公開儲存庫），不要勾選建立 README，按 **Create repository**。
4. 在本機專案資料夾執行（把網址換成你的）：

```bash
git init
git add .
git commit -m "Initial site"
git branch -M main
git remote add origin https://github.com/你的帳號/studio-site.git
git push -u origin main
```

> 不熟指令也可以在 GitHub 網頁上按 **uploading an existing file**，把所有檔案拖進去（注意 `.nojekyll` 是隱藏檔，Mac 按 `Cmd + Shift + .` 才看得到）。

### 3. 開啟 GitHub Pages

1. 進入儲存庫 → **Settings** → 左側 **Pages**。
2. **Source** 選 **Deploy from a branch**。
3. **Branch** 選 `main`，資料夾選 `/ (root)`，按 **Save**。
4. 等 1–2 分鐘，頁面上方會出現網址 `https://你的帳號.github.io/studio-site/`，先確認網站能正常顯示。

### 4. 設定自訂網域

1. 同一頁 **Custom domain** 填入 `www.extens.studio`（你的網域），按 **Save**。
   （專案裡已經有 `CNAME` 檔，內容要和這裡一致。）
2. **建議先驗證網域**，防止別人冒用：GitHub 右上頭像 → **Settings** → **Pages** →
   **Add a domain**，照指示到網域商新增一筆 TXT 記錄。

### 5. 到網域商設定 DNS

登入你的網域商後台，找到「DNS 設定 / DNS 管理」，新增以下記錄：

**www（主要網址）**

| 類型  | 主機名稱 / Host | 值 / 指向               |
|-------|-----------------|-------------------------|
| CNAME | `www`           | `你的帳號.github.io`    |

> CNAME 的值**只寫** `你的帳號.github.io`，**不要**加上儲存庫名稱。

**裸網域 extens.studio（讓沒打 www 的人也能連到，GitHub 會自動轉到 www）**

| 類型 | 主機名稱 | 值                |
|------|----------|-------------------|
| A    | `@`      | `185.199.108.153` |
| A    | `@`      | `185.199.109.153` |
| A    | `@`      | `185.199.110.153` |
| A    | `@`      | `185.199.111.153` |
| AAAA | `@`      | `2606:50c0:8000::153` |
| AAAA | `@`      | `2606:50c0:8001::153` |
| AAAA | `@`      | `2606:50c0:8002::153` |
| AAAA | `@`      | `2606:50c0:8003::153` |

注意：
- 刪掉 `@` 和 `www` 原本預設的其他 A / CNAME 記錄（例如網域商的停放頁），以免衝突。
- 以上 IP 請以 GitHub 官方文件為準：
  <https://docs.github.com/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site>
- DNS 生效通常幾分鐘到數小時，最長可能 24–48 小時。可在終端機用 `dig www.extens.studio +short` 檢查。

### 6. 啟用 HTTPS

1. DNS 生效後回到儲存庫 **Settings → Pages**，Custom domain 旁邊會顯示 DNS check successful。
2. 勾選 **Enforce HTTPS**。
   - 如果是灰色不能勾，代表憑證還在申請中，等 15 分鐘到 24 小時再回來看。
   - 若一直不行：把 Custom domain 清空儲存，再重新填入儲存一次，會重新申請憑證。
3. 用瀏覽器開 `https://www.extens.studio` 確認網址列有鎖頭。

### 7. 上線後檢查

- [ ] 首頁、作品集、作品內頁、關於、聯絡頁都正常，圖片與樣式都有載入
- [ ] 隨便打一個不存在的網址，會出現 404 頁
- [ ] 表單送出後收得到信
- [ ] 用 [Facebook 分享偵錯工具](https://developers.facebook.com/tools/debug/) 檢查分享預覽圖
- [ ] 到 [Google Search Console](https://search.google.com/search-console) 新增網站並提交 `sitemap.xml`

## 日常更新

修改檔案後：

```bash
git add .
git commit -m "新增作品：xxx"
git push
```

約 1 分鐘後網站就會更新（瀏覽器若沒變化，按 `Cmd + Shift + R` 強制重新整理）。

### 新增一個作品

1. 壓縮圖片放到 `images/works/`（例如 `project-07.jpg`）。
2. 複製 `works/project-01.html` 為 `works/project-07.html`，修改內容。
3. 在 `works.html` 複製一個 `<figure class="work">` 區塊，改連結、圖片、分類。
4. 想放首頁精選就在 `index.html` 也加一個。
5. 在 `sitemap.xml` 加一筆網址。
