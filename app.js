/**
 * 天氣查詢網站 - 簡化版本
 * 功能：顯示基本的天氣資訊，使用模擬資料
 */

// ============================================
// 模擬天氣資料
// ============================================

const mockWeatherData = {
    current: {
        temp_c: 28,
        feelslike_c: 30,
        humidity: 65,
        wind_kph: 15,
        condition: {
            text: '晴天'
        },
        is_day: 1
    },
    location: {
        name: '台北市',
        region: '台灣',
        country: '台灣'
    },
    forecast: {
        forecastday: [
            {
                date: new Date().toISOString().split('T')[0],
                day: {
                    maxtemp_c: 32,
                    mintemp_c: 25,
                    avghumidity: 70,
                    condition: { text: '晴天' }
                }
            },
            {
                date: new Date(Date.now() + 86400000).toISOString().split('T')[0],
                day: {
                    maxtemp_c: 30,
                    mintemp_c: 24,
                    avghumidity: 68,
                    condition: { text: '多雲' }
                }
            },
            {
                date: new Date(Date.now() + 172800000).toISOString().split('T')[0],
                day: {
                    maxtemp_c: 28,
                    mintemp_c: 22,
                    avghumidity: 75,
                    condition: { text: '小雨' }
                }
            },
            {
                date: new Date(Date.now() + 259200000).toISOString().split('T')[0],
                day: {
                    maxtemp_c: 26,
                    mintemp_c: 20,
                    avghumidity: 80,
                    condition: { text: '陰天' }
                }
            }
        ]
    }
};

// ============================================
// 背景漸層配置
// ============================================

const gradientConfig = {
    sunny: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',      // 晴天 - 溫暖紅粉
    cloudy: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',      // 陰天 - 紫藍色
    rainy: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',       // 雨天 - 藍青色
    snowy: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',       // 雪天 - 淺藍粉
    thunderstorm: 'linear-gradient(135deg, #0f0c29 0%, #302b63 100%)', // 雷暴 - 深紫
    night: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)',       // 夜間 - 深藍黑
    default: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'      // 預設 - 紫藍色
};

// ============================================
// 天氣圖示對應表
// ============================================

const weatherEmojis = {
    '晴天': '☀️',
    '晴朗': '🌞',
    '多雲': '⛅',
    '陰天': '☁️',
    '陰': '☁️',
    '霧': '🌫️',
    '小雨': '🌧️',
    '中雨': '🌧️',
    '大雨': '⛈️',
    '雨': '🌧️',
    '毛毛雨': '🌦️',
    '雷暴': '⛈️',
    '打雷': '⛈️',
    '暴雪': '🌨️',
    '雪': '❄️',
    '小雪': '🌨️',
    '冰雹': '🌨️',
};

// ============================================
// DOM 元素引用
// ============================================

const body = document.getElementById('body');
const mainCard = document.getElementById('mainCard');
const weatherContent = document.getElementById('weatherContent');

// ============================================
// 初始化
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    displayWeatherData(mockWeatherData);
});

// ============================================
// 主要功能函數
// ============================================

/**
 * 顯示天氣資料在 UI 上
 * @param {object} data - 天氣資料物件
 */
function displayWeatherData(data) {
    const current = data.current;
    const location = data.location;
    const forecast = data.forecast.forecastday;

    // 格式化更新時間
    const updateTime = new Date();
    const formattedTime = updateTime.toLocaleString('zh-TW', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit'
    });

    // 構建天氣內容 HTML
    weatherContent.innerHTML = `
        <!-- 城市資訊 -->
        <div class="text-center mb-8">
            <h1 class="text-4xl font-bold mb-2">${location.name}</h1>
            <p class="text-lg text-white/80">${location.region}, ${location.country}</p>
            <p class="text-sm text-white/60 mt-2">最後更新：${formattedTime}</p>
        </div>

        <!-- 溫度和天氣狀況 -->
        <div class="flex items-center justify-center gap-8 mb-8">
            <div class="weather-icon">${getWeatherEmoji(current.condition.text)}</div>
            <div>
                <div class="text-7xl font-bold">${Math.round(current.temp_c)}°C</div>
                <p class="text-2xl text-white/90 mt-2">${current.condition.text}</p>
            </div>
        </div>

        <!-- 天氣細節 (網格) -->
        <div class="grid grid-cols-3 gap-4 mb-8">
            <div class="bg-white/10 rounded-2xl p-4 text-center">
                <p class="text-white/70 text-sm mb-2">濕度</p>
                <p class="text-2xl font-semibold">${current.humidity}%</p>
            </div>
            <div class="bg-white/10 rounded-2xl p-4 text-center">
                <p class="text-white/70 text-sm mb-2">風速</p>
                <p class="text-2xl font-semibold">${Math.round(current.wind_kph)} km/h</p>
            </div>
            <div class="bg-white/10 rounded-2xl p-4 text-center">
                <p class="text-white/70 text-sm mb-2">體感溫度</p>
                <p class="text-2xl font-semibold">${Math.round(current.feelslike_c)}°C</p>
            </div>
        </div>

        <!-- 3天預報 -->
        <div class="mt-8">
            <h2 class="text-xl font-bold mb-4">3 天天氣預報</h2>
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
                ${forecast.slice(1, 4).map(day => {
                    const date = new Date(day.date);
                    const dayName = date.toLocaleDateString('zh-TW', { weekday: 'long' });
                    const dayDate = date.toLocaleDateString('zh-TW', { month: '2-digit', day: '2-digit' });
                    return `
                        <div class="forecast-card bg-white/10 rounded-2xl p-4 text-center">
                            <p class="font-semibold mb-2">${dayName}</p>
                            <p class="text-sm text-white/70 mb-3">${dayDate}</p>
                            <p class="text-3xl mb-3">${getWeatherEmoji(day.day.condition.text)}</p>
                            <p class="text-sm mb-3">${day.day.condition.text}</p>
                            <div class="flex justify-between text-sm">
                                <span>🌡️ ${Math.round(day.day.maxtemp_c)}°C</span>
                                <span>❄️ ${Math.round(day.day.mintemp_c)}°C</span>
                            </div>
                            <p class="text-sm mt-3">💧 ${day.day.avghumidity}%</p>
                        </div>
                    `;
                }).join('')}
            </div>
        </div>
    `;

    // 更新背景漸層
    updateBackground(current.condition.text, current.is_day);
}

// ============================================
// 輔助函數
// ============================================

/**
 * 根據天氣狀況取得對應的 emoji
 * @param {string} condition - 天氣狀況文本
 * @returns {string} emoji 圖示
 */
function getWeatherEmoji(condition) {
    for (const [key, emoji] of Object.entries(weatherEmojis)) {
        if (condition.includes(key)) {
            return emoji;
        }
    }
    return '🌡️'; // 預設圖示
}

/**
 * 根據天氣狀況和時間更新背景漸層
 * @param {string} condition - 天氣狀況
 * @param {number} isDay - 是否白天 (1 = 白天, 0 = 夜間)
 */
function updateBackground(condition, isDay) {
    let gradient = gradientConfig.default;

    // 優先判斷夜間
    if (!isDay) {
        gradient = gradientConfig.night;
    }
    // 雨天判斷
    else if (condition.includes('雨')) {
        gradient = gradientConfig.rainy;
    }
    // 雪天判斷
    else if (condition.includes('雪') || condition.includes('冰') || condition.includes('暴')) {
        gradient = gradientConfig.snowy;
    }
    // 雷暴判斷
    else if (condition.includes('雷') || condition.includes('暴')) {
        gradient = gradientConfig.thunderstorm;
    }
    // 陰天判斷
    else if (condition.includes('陰') || condition.includes('雲') || condition.includes('霧')) {
        gradient = gradientConfig.cloudy;
    }
    // 晴天判斷
    else if (condition.includes('晴') || condition.includes('朗')) {
        gradient = gradientConfig.sunny;
    }

    body.style.background = gradient;
}

