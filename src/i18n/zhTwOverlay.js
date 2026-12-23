/**
 * zh-TW UI overlay for God's Eye View.
 *
 * This is a non-invasive translation PLUGIN, not a source-code edit: it watches
 * the DOM after the app renders and swaps known English UI strings for
 * Traditional Chinese equivalents. It never touches src/ files other than the
 * single <script> tag that loads it (see index.html), so upstream updates to
 * gods-eye-view can be pulled/merged without conflicts here.
 *
 * How it works:
 *  - DICTIONARY maps an exact (trimmed) English UI string to its zh-TW version.
 *  - translateNode() walks a DOM subtree, rewriting text nodes and a small set
 *    of user-facing attributes (title, aria-label, placeholder, value on
 *    buttons/inputs) whenever they exactly match a dictionary entry.
 *  - Because this app builds almost all of its chrome at runtime (templates
 *    injected via innerHTML, panels re-rendered on state changes, labels
 *    updated directly via textContent), a MutationObserver re-runs the pass
 *    on every DOM mutation so newly-inserted or updated text gets caught too.
 *  - Unknown / not-yet-translated strings are left exactly as-is, so nothing
 *    ever renders blank or "undefined".
 *
 * To extend: add more "English": "繁體中文" pairs to DICTIONARY below.
 */
(function () {
  'use strict';

  const DICTIONARY = {
    // ---- Title bar / brand ----
    "NO PLACE LEFT BEHIND": "天涯海角，無所遁形",
    "ACTIVE STYLE": "目前風格",
    "NORMAL": "一般",

    // ---- Top-center actions ----
    "Clear selected data layers": "清除已選圖層",
    "Turn off all selected data layers": "關閉所有已選取的資料圖層",
    "Copy share link": "複製分享連結",
    "Tilt map to oblique view": "切換地圖傾斜視角",
    "Toggle straight-down and tilted map views": "切換俯視與傾斜地圖視角",
    "Reset map to north up": "重設地圖朝北",
    "Reset map bearing to north": "將地圖方位重設為正北",
    "Reset to full globe view": "重設為完整地球視角",
    "Reset camera and return to full globe view": "重設攝影機並回到完整地球視角",
    "LOADING LIVE DATA": "正在載入即時資料",
    "syncing road network": "正在同步道路網路",
    "loading frames": "正在載入畫面",

    // ---- First-run launcher ----
    "MISSION CONTROL · FIRST LAUNCH": "任務控制 · 首次啟動",
    "Choose your first view": "選擇你的第一個視角",
    "It feels like a forbidden cockpit—then you realize the sources are public and the data is real.":
      "感覺像是不該擁有的座艙視角——但你會發現這些資料來源全是公開的，而且是真實資料。",
    "LIVE CONTACTS": "即時目標",
    "Aircraft, vessels and nearby intelligence": "飛機、船舶與周邊情資",
    "SPACE MISSIONS": "太空任務",
    "Launches, spacecraft and orbital context": "發射、太空載具與軌道態勢",
    "ENVIRONMENTAL": "環境監測",
    "Live earthquakes and active fires, from USGS and NASA": "來自 USGS 與 NASA 的即時地震與野火資料",
    "EXPLORE MANUALLY": "自由探索",
    "Begin with a clean globe": "從空白地球開始",
    "Don't show this again": "不再顯示",
    "ESC to dismiss": "按 ESC 關閉",
    "Tip: the GEV MIC button in the dock lets you talk to the map.": "提示：控制列上的 GEV 麥克風按鈕可以讓你用語音操作地圖。",

    // ---- Loading screen ----
    "Initializing photorealistic world...": "正在初始化擬真世界...",

    // ---- Visual presets ----
    "VISUAL PRESETS": "視覺風格",
    "Expand Visual Presets": "展開視覺風格",
    "Pin visual presets": "釘選視覺風格面板",
    "Keep visual presets open": "保持視覺風格面板展開",
    "Show the globe without a visual filter.": "以無濾鏡的方式顯示地球。",
    "Normal": "一般",
    "Emulate a green phosphor CRT with scanlines and screen curvature.": "模擬帶掃描線與螢幕弧度的綠色磷光 CRT 顯示器。",
    "CRT": "CRT 顯示器",
    "Simulate night-vision goggles with green intensification and a tube vignette.": "模擬帶綠色增強與鏡筒暗角的夜視鏡效果。",
    "NVG": "夜視鏡",
    "Simulate FLIR-style thermal contrast. Turn up Ironbow for color.": "模擬 FLIR 熱成像對比效果，調高 Ironbow 可呈現色彩。",
    "FLIR": "熱成像",
    "Apply bright cel-shaded color and illustrated outlines.": "套用明亮的卡通上色與插畫式描邊。",
    "Anime": "動畫風",
    "Apply high-contrast monochrome film-noir grading.": "套用高對比黑白黑色電影調色。",
    "Noir": "黑色電影",
    "Add a cold, snowy whiteout treatment to the scene.": "為畫面加上冷色調的暴雪白化效果。",
    "Snow": "雪景",
    "MAP SOURCE": "地圖來源",
    "Style": "風格",

    // ---- Location bar ----
    "Expand LOCATION": "展開位置",
    "Collapse panel": "收合面板",
    "Expand panel": "展開面板",
    "LOCATION": "位置",
    "Location: --": "位置：--",
    "Landmark: --": "地標：--",
    "Pin location tray": "釘選位置面板",
    "Keep location tray open": "保持位置面板展開",
    "Search any location": "搜尋任何地點",
    "Search any location...": "搜尋任何地點...",
    "Search location by name or coordinates": "以名稱或座標搜尋地點",

    // ---- Data / CCTV / Scenes left panels ----
    "DATA LAYERS": "資料圖層",
    "CCTV": "監視器",
    "CCTV feed frame": "監視器畫面",
    "SOURCE · UNKNOWN": "來源 · 未知",
    "Enable CCTV to load camera intersections": "啟用監視器以載入路口攝影機",
    "CCTV OFF": "監視器關閉",
    "CCTV ON": "監視器開啟",
    "NEAREST": "最近的",
    "PREV": "上一個",
    "NEXT": "下一個",
    "FOCUS": "聚焦",
    "COVERAGE OFF": "覆蓋範圍關閉",
    "COVERAGE ON": "覆蓋範圍開啟",
    "AUTO HOP OFF": "自動切換關閉",
    "AUTO HOP ON": "自動切換開啟",
    "PROJECTION ON": "投影開啟",
    "PROJECTION OFF": "投影關閉",
    "CAL · --": "校正 · --",
    "CALIBRATION": "校正",
    "Drag the camera in the world: rings rotate, arrows move, handles set range/FOV": "在畫面中拖曳攝影機：圓環可旋轉、箭頭可移動、控點可設定距離／視角",
    "ADJUST": "調整",
    "Camera pose — click a value to type": "攝影機姿態 — 點選數值即可輸入",
    "Heading (compass °) — click to type": "方位角（羅盤 °）— 點選以輸入",
    "HDG --": "方位 --",
    "Pitch (° up/down) — click to type": "俯仰角（° 上/下）— 點選以輸入",
    "PITCH --": "俯仰 --",
    "Horizontal FOV (°) — click to type": "水平視角（°）— 點選以輸入",
    "FOV --": "視角 --",
    "Range / monitor-plane distance (m) — click to type": "距離／成像平面距離（公尺）— 點選以輸入",
    "RANGE --": "距離 --",
    "Mount height above ground (m) — click to type": "架設離地高度（公尺）— 點選以輸入",
    "HGT --": "高度 --",
    "North offset from catalog position (m) — click to type": "相對北方偏移量（公尺）— 點選以輸入",
    "East offset from catalog position (m) — click to type": "相對東方偏移量（公尺）— 點選以輸入",
    "SAVE CAL": "儲存校正",
    "RESET CAL": "重設校正",
    "SCENE SUMMARY": "場景摘要",
    "Enable CCTV to start camera-linked intelligence summaries.": "啟用監視器以開始產生攝影機相關情資摘要。",

    "SCENES": "場景",
    "Scene recipe": "場景腳本",
    "NEW": "新增",
    "DEL": "刪除",
    "CAPTURE SHOT": "擷取鏡頭",
    "UPDATE SHOT": "更新鏡頭",
    "START": "開始",
    "STOP": "停止",
    "EXPORT PRESETS": "匯出預設",
    "IMPORT": "匯入",
    "RUN LOG": "執行紀錄",
    "Ready": "就緒",

    // ---- Display / post-processing panel ----
    "DISPLAY": "顯示",
    "Intelligence HUD (H)": "情資 HUD（H）",
    "HUD": "情資顯示",
    "Layout": "版面",
    "Tactical": "戰術",
    "Operator": "操作員",
    "Minimal": "精簡",
    "Detection Overlay (D)": "偵測疊層（D）",
    "Detection overlay": "偵測疊層",
    "DETECT": "偵測",
    "Density": "密度",
    "Allocation": "配置",
    "Detection label allocation": "偵測標籤配置",
    "Elastic": "彈性",
    "Weighted": "加權",
    "Fade": "淡出",
    "World-overlay fade distance outside the keyhole as a percentage of its radius": "圈選範圍外世界疊層的淡出距離（占半徑百分比）",
    "Outside": "範圍外",
    "World-overlay label and card opacity beyond the fade distance": "超出淡出距離的世界疊層標籤與卡片不透明度",
    "PARAMETERS": "參數",
    "3D aircraft — flat icons zoomed out, 3D models up close": "3D 飛機模型 — 縮小時顯示平面圖示，拉近時顯示 3D 模型",
    "3D": "3D",
    "Models": "模型",
    "3D model coverage": "3D 模型套用範圍",
    "Proximity": "鄰近範圍",
    "All": "全部",
    "Scope — the circular viewport mask": "圈選視窗 — 圓形取景遮罩",
    "Scope": "圈選視窗",
    "Feather": "羽化",
    "Scope edge feather as a percentage of the keyhole radius": "圈選邊緣羽化程度（占半徑百分比）",
    "Draw on the world — click vertices, double-click or Enter to finish, Esc to cancel": "在地圖上繪製 — 點擊設定頂點，雙擊或按 Enter 完成，Esc 取消",
    "Draw": "繪製",
    "Shape": "形狀",
    "Shape to draw": "要繪製的形狀",
    "Area": "區域",
    "Line": "線段",
    "Pin": "標記",
    "Label (optional)": "標籤（選填）",
    "Label for the drawn shape": "繪製形狀的標籤",
    "Colour of the drawn shape": "繪製形狀的顏色",
    "Primary": "主要色",
    "Amber": "琥珀色",
    "Cyan": "青色",
    "Green": "綠色",
    "Red": "紅色",
    "Remove every mark from the board": "清除畫板上所有標記",
    "Clear": "清除",
    "Celestial ring — reveal the full globe": "天球環 — 顯示完整地球",
    "Celestial": "天球環",
    "Hide UI chrome": "隱藏介面外框",
    "Clean UI": "簡潔介面",
    "EXIT CLEAN VIEW": "離開簡潔檢視",
    "Return UI controls": "恢復介面控制項",
    "Bloom / Glow": "光暈效果",
    "Bloom": "光暈",
    "Sharpening": "銳化",
    "Sharpen": "銳化",

    // ---- Context / radio panel ----
    "CONTEXT": "情境",
    "Expand Radio": "展開廣播",
    "Expand Radio section": "展開廣播區塊",
    "Open compact Radio controls": "開啟精簡廣播控制",
    "RADIO READY": "廣播就緒",
    "Open detailed Radio controls": "開啟完整廣播控制",
    "Close compact Radio controls": "關閉精簡廣播控制",
    "ENABLE": "啟用",
    "Previous filtered radio station": "上一個篩選出的廣播電台",
    "Play selected radio station": "播放選定的廣播電台",
    "Next filtered radio station": "下一個篩選出的廣播電台",
    "VOLUME": "音量",
    "Compact Radio volume": "精簡廣播音量",
    "CONTACTS": "目標",
    "Cycles the nearest contacts of whatever type you select — planes, vessels, installations. Satellites track independently.":
      "依你選擇的類型循環顯示最近的目標 — 飛機、船艦、設施。衛星則獨立追蹤。",
    "SELECT CONTEXT": "選擇情境",
    "CONTACTS — nearest planes · vessels · sites<br>SPACE MISSIONS — launches & orbital assets":
      "目標 — 最近的飛機・船艦・設施<br>太空任務 — 發射與軌道資產",
    "COCKPIT": "座艙視角",
    "SEARCH NEARBY SITES": "搜尋鄰近設施",
    "Reclassify tracked contact as TR-3B": "將追蹤目標重新標示為 TR-3B",
    "Reclassify as TR-3B": "重新標示為 TR-3B",
    "CONTACTS CONTEXT OFF": "目標情境已關閉",
    "SELECT CONTACTS TO LOAD OBSERVED / MAPPED PROXIMITY": "選擇目標以載入觀測／地圖鄰近資訊",
    "AVAILABLE MISSIONS": "可用任務",
    "SELECT A MISSION TO INSPECT": "選擇任務以檢視詳情",
    "LOADING 30-DAY MISSION INDEX": "正在載入 30 天任務索引",
    "TAB PREVIEWS · ENTER / SPACE SELECTS": "TAB 鍵預覽 · ENTER／空白鍵選取",
    "RADIO": "廣播",
    "OFF": "關閉",
    "ON": "開啟",
    "STATION TAG": "電台標籤",
    "Filter stations by station tag": "依電台標籤篩選",
    "NO STATION SELECTED": "尚未選擇電台",
    "Enable Radio, then choose a globe marker or use next.": "啟用廣播後，點選地球上的標記或使用下一個。",
    "DIRECTORY BAND": "目錄頻段",
    "DRAG TO TUNE": "拖曳以調頻",
    "Tune available internet radio stations": "調整可用的網路廣播電台",
    "No station available": "無可用電台",
    "ALL · DRAG THE NEEDLE": "全部 · 拖曳指針",
    "SNAPS TO AVAILABLE STATIONS": "自動貼齊可用電台",
    "Radio playback": "廣播播放",
    "Previous filtered station": "上一個篩選出的電台",
    "Play selected station": "播放選定電台",
    "PLAY": "播放",
    "Next filtered station": "下一個篩選出的電台",
    "Stop radio playback": "停止廣播播放",
    "Radio volume": "廣播音量",
    "Radio off": "廣播已關閉",
    "STATION SITE": "電台官網",
    "DIRECTORY: RADIO BROWSER": "目錄：RADIO BROWSER",
    "Audio connects directly to the broadcaster after you press play. Your IP is visible to that broadcaster.":
      "按下播放後，音訊會直接連線至廣播方，你的 IP 位址會對該廣播方可見。",

    // ---- Provider settings / POWER UP ----
    "POWER UP": "強化功能",
    "GROUND STATION · PROVIDER SETTINGS": "地面站 · 服務供應商設定",
    "Close key setup": "關閉金鑰設定",
    "Power up the globe": "強化你的地球",
    "The globe already flies keyless. Every key below switches on another real feed — paste one and it's saved into this app's local configuration, then the server restarts itself. Server-side keys stay on this machine; Google Maps and Cesium ion run in the browser and must be provider-restricted. Keys you configured elsewhere are shown but never touched.":
      "地球在無金鑰狀態下也能運作。以下每組金鑰都能開啟另一個真實資料來源 — 貼上後會儲存在本機設定中，伺服器隨即自動重啟。伺服器端金鑰只會留在這台機器上；Google Maps 與 Cesium ion 在瀏覽器中執行，務必設定來源限制。你在別處設定過的金鑰會顯示出來，但不會被更動。",
    "SAVE KEYS": "儲存金鑰",
    "ESC to close": "按 ESC 關閉",
    "The Google Maps key buys the photorealistic planet — everything else stacks on top.": "Google Maps 金鑰能換來擬真地球，其他功能都建立在此基礎上。",

    // ---- Cockpit HUD ----
    "LEVEL": "水平",
    "OPTICAL PLANE · 01": "光學平面 · 01",
    "VISOR LOCK · ACTIVE": "面罩鎖定 · 啟用中",
    "GROUND SPEED · KTS": "地速 · 節",
    "ALTITUDE · FT": "高度 · 英尺",
    "FIRST PERSON": "第一人稱",
    "AIRCRAFT": "航空器",
    "LIVE TRACK · COURSE ALIGNED": "即時追蹤 · 航向已對齊",
    "Previous cockpit vision style": "上一個座艙視覺樣式",
    "Previous vision style": "上一個視覺樣式",
    "Next cockpit vision style": "下一個座艙視覺樣式",
    "Next vision style": "下一個視覺樣式",
    "CURRENT": "目前",
    "Current style: NORMAL — click for next": "目前樣式：一般 — 點擊切換下一個",
    "GROUND SPEED": "地速",
    "ALTITUDE": "高度",
    "CONTACT": "接觸目標",
    "CONTACTS · 250 KM": "目標 · 250 公里內",
    "Previous — prior visited contact in the 250 km window": "上一個 — 250 公里範圍內先前查看過的目標",
    "Next — nearest unvisited contact in the 250 km window": "下一個 — 250 公里範圍內最近的未查看目標",
    "Collapse Contact panel": "收合目標面板",
    "Collapse contact panel": "收合目標面板",
    "CONTEXT ONLY": "僅供參考",
    "NEAREST OBSERVED / MAPPED": "最近的觀測／地圖目標",
    "NO AVAILABLE EXAMPLE": "無可用範例",
    "AVAILABLE INPUTS ONLY · NOT AN ALL-CLEAR": "僅供參考資料 · 非安全確認",
    "Enable cockpit weather effects": "啟用座艙天氣效果",
    "WX": "天氣",
    "ESTIMATED FLIGHT PLAN": "預估飛行計畫",
    "ROUTE DATA UNAVAILABLE": "無可用航線資料",
    "FROM": "起點",
    "UNKNOWN": "未知",
    "TO": "終點",
    "LIVE SIGNALS": "即時訊號",
    "OBSERVED / MAPPED PINGS": "觀測／地圖訊號",
    "Previous briefing page": "上一頁簡報",
    "Next briefing page": "下一頁簡報",
    "CYCLE OFF": "自動循環關閉",
    "CYCLE ON": "自動循環開啟",
    "Cycle briefing pages automatically every 9 seconds (Signals → News → Local). Pauses while you hover or focus the panel. Live signal data refreshes continuously either way.":
      "每 9 秒自動循環簡報頁面（訊號 → 新聞 → 在地資訊）。滑鼠停留或聚焦於面板時會暫停，即時訊號資料仍會持續更新。",
    "Collapse cockpit briefing panel": "收合座艙簡報面板",
    "Collapse briefing panel": "收合簡報面板",
    "ACQUIRING REGIONAL NEWS": "正在取得地區新聞",
    "RESOLVING REGION": "正在解析地區",
    "TEMP": "氣溫",
    "OPEN-METEO": "OPEN-METEO",
    "WIND": "風速",
    "SKY": "天空狀態",
    "PRECIP": "降雨量",
    "MM": "毫米",
    "Weather data by Open-Meteo.com": "天氣資料由 Open-Meteo.com 提供",
    "SOURCE-BACKED EVENTS · NO SYNTHETIC NEWS": "有來源佐證的事件 · 非生成式新聞",
    "Show Live Signals": "顯示即時訊號",
    "SIG": "訊號",
    "Show Regional News": "顯示地區新聞",
    "NEWS": "新聞",
    "Show Local Info": "顯示在地資訊",
    "LOCAL": "在地",
    "DEST ---°": "目的地 ---°",
    "Estimated destination direction": "預估目的地方向",
    "Expand Cockpit display options": "展開座艙顯示選項",
    "Expand Cockpit Radio controls": "展開座艙廣播控制",
    "Cockpit Radio volume": "座艙廣播音量",
    "READY": "就緒",
    "ESC EXIT": "ESC 離開",
    "C TOGGLE": "C 切換",

    // ---- View switcher ----
    "Reset cockpit to full globe view": "將座艙視角重設為完整地球視角",
    "Exit cockpit and return to full globe view": "離開座艙視角並回到完整地球視角",
    "RESET": "重設",
    "Exit cockpit view": "離開座艙視角",
    "EXIT COCKPIT": "離開座艙視角",
  };

  // Attributes whose value can carry translatable UI copy.
  const TRANSLATABLE_ATTRS = ["title", "aria-label", "placeholder"];

  function lookup(raw) {
    if (typeof raw !== "string") return null;
    const trimmed = raw.trim();
    if (!trimmed) return null;
    const hit = DICTIONARY[trimmed];
    if (!hit) return null;
    // Preserve surrounding whitespace/newlines from the original text node.
    return raw.replace(trimmed, hit);
  }

  function translateTextNode(node) {
    const next = lookup(node.nodeValue);
    if (next !== null && next !== node.nodeValue) {
      node.nodeValue = next;
    }
  }

  function translateElementAttrs(el) {
    for (const attr of TRANSLATABLE_ATTRS) {
      if (!el.hasAttribute || !el.hasAttribute(attr)) continue;
      const next = lookup(el.getAttribute(attr));
      if (next !== null && next !== el.getAttribute(attr)) {
        el.setAttribute(attr, next);
      }
    }
  }

  function translateNode(root) {
    if (!root) return;
    if (root.nodeType === Node.TEXT_NODE) {
      translateTextNode(root);
      return;
    }
    if (root.nodeType !== Node.ELEMENT_NODE && root.nodeType !== Node.DOCUMENT_FRAGMENT_NODE) {
      return;
    }
    if (root.nodeType === Node.ELEMENT_NODE) {
      translateElementAttrs(root);
    }
    const walker = document.createTreeWalker(
      root,
      NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT,
      null
    );
    let n = walker.nextNode();
    while (n) {
      if (n.nodeType === Node.TEXT_NODE) {
        translateTextNode(n);
      } else if (n.nodeType === Node.ELEMENT_NODE) {
        translateElementAttrs(n);
      }
      n = walker.nextNode();
    }
  }

  function start() {
    // Also flip the <html lang> and <title> so screen readers / the tab title
    // reflect the language switch.
    document.documentElement.setAttribute("lang", "zh-Hant-TW");
    if (document.title && lookup(document.title) === null && document.title === "God's Eye View") {
      document.title = "God's Eye View · 天眼視界";
    }

    translateNode(document.body);

    const observer = new MutationObserver((mutations) => {
      for (const m of mutations) {
        if (m.type === "characterData") {
          translateTextNode(m.target);
          continue;
        }
        if (m.type === "attributes") {
          if (m.target.nodeType === Node.ELEMENT_NODE) translateElementAttrs(m.target);
          continue;
        }
        m.addedNodes && m.addedNodes.forEach((added) => translateNode(added));
      }
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true,
      characterData: true,
      attributes: true,
      attributeFilter: TRANSLATABLE_ATTRS,
    });
  }

  if (document.body) {
    start();
  } else {
    document.addEventListener("DOMContentLoaded", start, { once: true });
  }
})();
