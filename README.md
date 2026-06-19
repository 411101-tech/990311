# 🌤️ 天氣查詢網站 - 簡化版本

一個簡單且優雅的天氣顯示應用程式。使用模擬資料，無需 API Key，完全離線即可運行。

## 🎯 功能特色

- ✅ **即時天氣顯示**：顯示溫度、天氣狀況、濕度、風速、體感溫度
- ✅ **3 天天氣預報**：未來 3 天的詳細天氣預報
- ✅ **動態背景**：根據天氣狀況自動切換漸層背景色
- ✅ **響應式設計**：完美適配各種裝置（手機、平板、桌面）
- ✅ **現代 UI**：使用 Tailwind CSS 和玻璃態效果
- ✅ **無依賴**：不需要 API Key，完全離線運行

## 📁 專案結構

```
weather-app/
├── index.html       # HTML 主頁面
├── app.js          # JavaScript 主程式
└── README.md       # 說明文件
```

## 🛠️ 技術堆疊

- **HTML5**：頁面結構
- **CSS 3 + Tailwind CSS**：樣式設計（透過 CDN 引入）
- **JavaScript (ES6+)**：應用邏輯
- **模擬資料**：使用靜態天氣資料

## 📋 前置需求

- 現代化的網頁瀏覽器（Chrome、Firefox、Safari、Edge 等）

## 🚀 快速開始

### 方法 A：使用 Python 簡易 HTTP 伺服器（推薦）

如果你的電腦已安裝 Python：

```bash
# 進入專案目錄
cd /workspaces/990311

# Python 3
python -m http.server 8000

# 或 Python 2
python -m SimpleHTTPServer 8000
```

然後在瀏覽器中打開：`http://localhost:8000`

### 方法 B：使用 Node.js http-server

如果你的電腦已安裝 Node.js：

```bash
# 全域安裝 http-server
npm install -g http-server

# 進入專案目錄並啟動伺服器
cd /workspaces/990311
http-server
```

然後在瀏覽器中打開顯示的地址（通常是 `http://localhost:8080`）

### 方法 C：使用 VS Code Live Server 擴充功能

1. 在 VS Code 中安裝「Live Server」擴充功能
2. 右鍵點擊 `index.html`
3. 選擇「Open with Live Server」
4. 瀏覽器會自動打開

### 方法 D：直接打開 HTML 檔案

最簡單的方法：

```bash
# 在 macOS
open index.html

# 在 Windows
start index.html

# 在 Linux
xdg-open index.html
```

## 📱 使用方式

1. **打開網站**：在瀏覽器中訪問
2. **查看天氣**：立即顯示模擬天氣資料（台北市）
3. **查看詳細資訊**：
   - 即時溫度、濕度、風速、體感溫度
   - 未來 3 天的天氣預報

## 🎨 背景漸層說明

應用會根據天氣狀況自動切換背景色：

| 天氣狀況 | 背景漸層 |
|---------|--------|
| 晴天    | 溫暖紅粉色 |
| 陰天    | 紫藍色 |
| 雨天    | 藍青色 |
| 雪天    | 淺藍粉色 |
| 雷暴    | 深紫色 |
| 夜間    | 深藍黑色 |

## 📚 代碼說明

### 主要函數

| 函數 | 說明 |
|------|------|
| `displayWeatherData()` | 在 UI 上顯示天氣資訊 |
| `updateBackground()` | 根據天氣狀況更新背景漸層 |
| `getWeatherEmoji()` | 根據天氣狀況返回對應的 emoji |

### 模擬資料結構

天氣資料儲存在 `mockWeatherData` 物件中，包含：
- **current**：當前天氣（溫度、濕度、風速等）
- **location**：位置資訊（城市、地區、國家）
- **forecast**：未來 4 天的預報資料

## 🔧 自訂資料

若要修改天氣資料，編輯 `app.js` 中的 `mockWeatherData` 物件：

```javascript
const mockWeatherData = {
    current: {
        temp_c: 28,           // 溫度 (攝氏)
        feelslike_c: 30,      // 體感溫度
        humidity: 65,         // 濕度 (%)
        wind_kph: 15,         // 風速 (km/h)
        condition: {
            text: '晴天'      // 天氣狀況
        },
        is_day: 1             // 1=白天, 0=夜間
    },
    // ... 其他資料
};
```

## 📄 授權

本專案為開源項目，可自由使用和修改。

## 🤝 貢獻

歡迎提交 Issue 或 Pull Request 來改進這個專案！

## 📞 常見問題

### Q: 如何修改顯示的城市名稱？

**A:** 編輯 `app.js` 中的 `mockWeatherData` 物件，修改 `location.name` 值。

### Q: 如何自訂背景色？

**A:** 編輯 `app.js` 的 `gradientConfig` 物件，修改顏色值即可。

### Q: 可以在手機上使用嗎？

**A:** 是的！所有功能都完全支援行動裝置。

### Q: 如何部署到網際網路？

**A:** 可以部署到以下免費服務：
- [Netlify](https://www.netlify.com)
- [Vercel](https://vercel.com)
- [GitHub Pages](https://pages.github.com)
- [Firebase Hosting](https://firebase.google.com/docs/hosting)

由於不使用 API，完全可以靜態部署。

---

**開發者：** 前端天氣應用

**最後更新：** 2026 年 6 月

祝你使用愉快！🌞