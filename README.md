# 開創者 · Progenitor

![開場畫面 Title screen](docs/img/title.jpg)

由 2002 年一間初創公司開始，造車、造晶片、寫軟件、煉 AI，賺到錢就燒落火箭度，一步步行到火星。回合制策略遊戲，有繁體中文同英文，用瀏覽器就玩得。

Start a small company in 2002. Build cars, chips, software or AI, pour the profits into rockets, and get to Mars. A turn-based strategy game in Traditional Chinese and English that runs in a web browser.

**目前版本 Current version: v0.23** · [版本紀錄 Changelog](CHANGELOG.md) · [路線圖 Roadmap](#路線圖-roadmap) · [數據來源 Sources](SOURCES.md) · [製作同鳴謝 Credits](CREDITS.md)

> 仲喺開發中，每版都會改。Still in development; every version changes things.

## 畫面 Screenshots

| | |
|---|---|
| ![世界地圖](docs/img/map.jpg) 世界地圖 World map | ![城市地盤](docs/img/site.jpg) 城市地盤 City site |
| ![報紙](docs/img/newspaper.jpg) 每回合嘅報紙 Newspaper | ![科技樹](docs/img/tech.jpg) 科技樹 Tech tree |
| ![損益表](docs/img/finance.jpg) 損益表 Income statement | ![軌道](docs/img/orbit.jpg) 軌道 Orbit |

## 遊戲有咩 What's in it

- **五條業務線**：太空、汽車、晶片、AI、軟件。初期各自獨立，後期互相牽連，最後都係為咗上火星。
- **世界地圖同地盤**：買地、起廠、搶水電、同政府傾優惠。各地人工、關稅同政策都唔同，喺邊度做同賣去邊度會改變成本。
- **研發會失敗**：每個項目都有時間、人手、費用同成功率。失敗要再投錢，但會學到嘢，下次把握大啲。
- **真係要計數**：公司同創辦人各有自己本帳，損益表、資產負債表、現金流量表同每件產品嘅收支每回合更新。
- **股市**：119 間上市公司，十個交易所。你可以買人哋，亦可以申請上市，賣得太多就會失去控制權。
- **報紙**：976 單由真實事件改寫嘅新聞同 219 款虛構新聞，每單都標明係邊種。
- **409 個行業目標**：由「點火器連續點著十次」開始，去到火星計劃。

**In English:** five business lines that grow into each other; a world map where wages, tariffs and policy change what things cost; research that can fail and teach you something; full company accounts down to each product; a stock market of 119 companies; a newspaper with 976 stories adapted from real events and 219 invented templates, each labelled; and 409 industry goals on the way to Mars.

## 點玩 Play it

下載成個 repository（Code → Download ZIP），解壓之後打開 `index.html`，唔使安裝。

Download the repository (Code → Download ZIP), unzip it and open `index.html`. There is nothing to install.

遊戲會自動存喺你自己嘅瀏覽器，清除瀏覽資料會一齊刪走。重要進度可以喺選單「儲存同讀取」匯出成檔案。

The game saves in your own browser, and clearing browser data deletes it. Export games you care about from "Save and load" in the menu.

## 路線圖 Roadmap

次序同內容可能會改。Order and contents may change.

**第一階段 Stage 1（v0.23，已完成 done）**
- [x] 每件產品嘅收入、研發同生產支出入帳 Per-product accounts
- [x] 研發列表，會失敗亦會學到嘢 Research list with failure and learning
- [x] 有插圖、可以揭頁嘅報紙 Illustrated newspaper with back issues

**下一步 Next**
- [ ] 更多產品同服務：賣、租、月費，每樣有自己嘅成本 Many more products and services: sale, rental, subscription
- [ ] 將開局提早到 1980 年代 An earlier start, in the 1980s
- [ ] 創辦人辦公室同各部門房間 Your office, with a room for each department
- [ ] 各行業嘅技工、生產線同專用設備限制 Skilled workers, production lines and equipment limits by industry
- [ ] 逐次傾年期、價錢同數量嘅合約談判 Contract negotiation over term, price and volume
- [ ] 專才嘅樣貌、級數同成長 Specialists with looks, levels and growth
- [ ] 新行業另設總部、分拆上市 Separate headquarters and spin-off listings

**推出之前 Before release**
- [ ] 喺真 Windows 電腦同 Safari 測試 Testing on real Windows PCs and Safari
- [ ] 中英文真人通讀 Human read-through in both languages
- [ ] 餘下數據查證 Checking the remaining data
- [ ] Steam 版 Steam release

## 俾意見 Feedback

試玩之後覺得邊度悶、邊度太難或者有錯，歡迎開一個 [Issue](https://github.com/stanhkwai-art/Progenitor/issues)。

If something is dull, too hard or broken, please open an [issue](https://github.com/stanhkwai-art/Progenitor/issues).

## 檔案 Files

| 檔案 File | 用途 Purpose |
|---|---|
| `names.js`、`people.js` | 上市公司同創辦人嘅名 Company and founder names |
| `data*.js`、`techreal.js`、`goals.js`、`stk2.js`、`pact.js` | 科技、零件、城市、市場、目標、股票、聯盟 Game data |
| `policy.js`、`bloc.js` | 各地行業政策同四個陣營 Policies and blocs |
| `news.js`、`news2.js`、`news3.js`、`press/` | 新聞同插圖 News and illustrations |
| `sim.js`、`mkt.js`、`sales.js`、`fin.js`、`cofin.js`、`money.js`、`auto.js`、`saga.js` | 遊戲規則 Rules |
| `terra.js`、`planet.js`、`view.js`、`ui*.js`、`snd.js` | 地圖、介面、聲音 Map, screens, sound |
| `desktop/`、`tools/` | Windows 外殼、自動試玩同畫圖工具 Windows wrapper, automated player, art tools |

## 聲明 Disclaimer

遊戲入面嘅公司同人物名係改編過嘅，佢哋嘅股價、交易同行動都係虛構，同任何真實公司或者人物冇關係，亦未得到認可。唔好當投資建議。

Company and people names in the game are altered, and their share prices, deals and actions are invented. The game is not affiliated with or endorsed by any real company or person. Nothing here is investment advice.

## 授權 Licence

原創程式同圖像暫時保留所有權利。外來素材嘅授權同製作方法見 [CREDITS.md](CREDITS.md)。

All rights reserved for now on the original code and art. See [CREDITS.md](CREDITS.md) for third-party licences and how the game was made.
