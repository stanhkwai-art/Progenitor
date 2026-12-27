// 第二十二版：每個行業最少八十個技術目標，由初創第一步去到行業頂尖。冇畫面。
// 寫法：p 零件研發進度、t 科技研究進度（百分比）、m 經營指標。文字跟真實工程步驟，數字係目標規格，唔係預測。
// 只可以加喺每組尾；舊進度用編號記住（行業 + 種類 + 名 + 數值）。
(function (root) {
'use strict';
const D = root.D || require('./data.js').D;
const RAW = {
spa: `
p e_k1
30 點火器連續點著十次 / Igniter lights ten times in a row
65 引擎連續燃燒 30 秒 / Engine burns for 30 seconds
100 完成全程 160 秒點火 / Full 160-second firing completed
p e_k2
40 冷卻管道通過水壓測試 / Cooling channels pass the water pressure test
100 海平面推力過 40 噸 / Sea-level thrust passes 40 tonnes
p e_k3
35 渦輪泵每分鐘轉三萬次 / Turbopump spins at 30,000 rpm
70 燃燒室壓力過 97 巴 / Chamber pressure passes 97 bar
100 推力重量比過 150 / Thrust-to-weight ratio passes 150
p e_hy
35 液氫保持喺零下 253 度 / Liquid hydrogen held at −253 °C
70 膨脹循環自己著車 / Expander cycle starts itself
100 真空比衝過 440 秒 / Vacuum specific impulse passes 440 seconds
p e_m1
25 甲烷同液氧點火成功 / Methane and liquid oxygen ignite
60 兩個預燃室同時運作 / Both preburners run together
100 全流量引擎通過 100 秒點火 / Full-flow engine fires for 100 seconds
p e_m2
50 燃燒室壓力過 300 巴 / Chamber pressure passes 300 bar
100 單個引擎推力過 230 噸 / One engine passes 230 tonnes of thrust
p h_fsw
35 焊出第一條冇氣孔嘅焊縫 / First weld without a single pore
70 貯箱通過低溫壓力測試 / Tank passes the cryogenic pressure test
100 箭身乾重減一成 / Stage dry mass cut by a tenth
p h_cf
45 碳纖貯箱裝液氧唔漏 / Carbon fibre tank holds liquid oxygen without a leak
100 完成 9 米直徑碳纖箱段 / 9-metre carbon fibre barrel section finished
p h_ss
45 三毫米不鏽鋼環焊接成形 / Rings of 3 mm stainless steel welded into shape
100 貯箱加壓到 8.5 巴唔爆 / Tank survives 8.5 bar
p a_2
40 三部電腦投票剔走壞數據 / Three computers vote out a bad reading
100 飛行中拔走一部電腦照飛 / Flight goes on with one computer switched off
p a_3
50 晶片捱過粒子加速器照射 / Chip survives a particle beam
100 自家航電在軌運行一年 / Own avionics rated for a year in orbit
p r_1
30 柵格翼風洞測試完成 / Grid fins finish wind-tunnel tests
65 一級火箭跳升 250 米再落返地 / Booster hops 250 metres and lands
100 着陸腳承受硬着陸 / Landing legs survive a hard touchdown
p r_2
45 隔熱瓦捱過 1,400 度 / Heat shield tiles survive 1,400 °C
100 飛船翻身減速落水 / Ship flips and brakes over water
p c_1
45 太空艙降落傘空投成功 / Capsule parachutes pass a drop test
100 貨艙可以同太空站對接 / Cargo capsule cleared to dock with a station
p c_2
30 維生系統運行 72 小時 / Life support runs for 72 hours
65 逃生引擎喺發射台試射 / Escape engines fired from the pad
100 載人艙通過安全認證 / Crew capsule certified as safe
p s_1
45 衛星平板天線收到訊號 / Flat satellite antenna picks up a signal
100 地面終端下載過每秒 100M / Ground terminal downloads at 100 Mbps
p s_2
50 兩粒衛星用雷射連線 / Two satellites link by laser
100 雷射鏈路過每秒 100G / Laser link passes 100 Gbps
p s_3
50 普通手機收到衛星短訊 / An ordinary phone receives a text from orbit
100 普通手機經衛星視像通話 / Video call from an ordinary phone by satellite
t k1
100 選定煤油同液氧做燃料 / Kerosene and liquid oxygen chosen as propellants
t k2
100 噴嘴唔再燒穿 / Nozzle no longer burns through
t c9
50 九個引擎同步點火 / Nine engines ignite together
100 壞一個引擎都照入軌 / Reaches orbit with one engine out
t hv
100 三枚助推器一齊分離 / Three boosters separate cleanly
t m1
100 掌握全流量分級燃燒 / Full-flow staged combustion mastered
t c33
50 33 個引擎靜態點火 / Static fire of 33 engines
100 全箭升空推力過 7,000 噸 / Liftoff thrust passes 7,000 tonnes
t ref
50 船艙之間過油十噸 / Ten tonnes of propellant moved between tanks
100 兩艘船喺軌道對接過油 / Two ships dock and transfer propellant
t ion
100 離子引擎連續運作 1,000 小時 / Ion thruster runs for 1,000 hours
t tel
100 每次試飛收到幾千個讀數 / Thousands of readings from every flight
t rl
50 着陸誤差細過十米 / Landing error under ten metres
100 一級火箭識自己揀落點 / Booster picks its own landing spot
t qr
100 火箭翻新時間低過三星期 / Booster turnaround under three weeks
t dsp
100 深空天線收到火星距離訊號 / Deep-space antenna hears a signal from Mars distance
t tps
100 隔熱瓦唔使逐塊人手檢查 / Tiles no longer inspected by hand
t isr
50 用二氧化碳造出第一公斤甲烷 / First kilogram of methane made from carbon dioxide
100 火星燃料廠運行一個月 / Mars fuel plant runs for a month
m test 1
1 建成第一座引擎試車台 / First engine test stand built
m ok
2 連續第二次入軌 / Second trip to orbit
3 三次入軌，客戶開始放心 / Three trips to orbit, and customers relax
10 十次入軌，保險費下降 / Ten trips to orbit, and insurance gets cheaper
30 三十次入軌 / Thirty trips to orbit
m land
1 第一次成功回收火箭 / First booster recovered
5 回收五次 / Five boosters recovered
25 回收 25 次 / Twenty-five boosters recovered
100 回收 100 次 / One hundred boosters recovered
m sats
60 第一批 60 粒寬頻衛星 / First batch of 60 broadband satellites
300 300 粒衛星，開始提供測試服務 / 300 satellites, enough for a trial service
800 800 粒衛星，中緯度全日有訊號 / 800 satellites, with all-day cover at middle latitudes
3000 3,000 粒衛星 / 3,000 satellites
m pro
2 請齊兩位太空專才 / Two space specialists hired
6 請齊六位太空專才 / Six space specialists hired
m seen
1 探測器到達第一個天體 / A probe reaches its first world
3 探測器到過三個天體 / Probes have reached three worlds
m rspa
5 太空業務每季收入 500 萬 / Space earns $5M a quarter
50 太空業務每季收入 5,000 萬 / Space earns $50M a quarter
500 太空業務每季收入 5 億 / Space earns $500M a quarter
`,
car: `
p b_1
30 幾千粒筆記簿電芯焊成一組 / Thousands of laptop cells welded into one pack
65 每粒電芯加保險絲 / Every cell gets its own fuse
100 電池組過 120 Wh/kg / Pack passes 120 Wh/kg
p b_2
30 冷卻管貼住每粒電芯 / Coolant tube touches every cell
65 針刺測試唔起火 / Nail test passed without fire
100 一次充電行 400 公里 / 400 km on one charge
p b_3
30 磷酸鐵鋰電芯充放 3,000 次 / LFP cell survives 3,000 charge cycles
65 電池組唔使用鈷 / Pack uses no cobalt
100 電池成本低過每度電 100 美元 / Pack cost under $100 per kWh
p b_4
25 固態電解質造到二十微米薄 / Solid electrolyte made 20 microns thin
60 固態電芯充放 800 次 / Solid-state cell survives 800 cycles
100 固態電池過 400 Wh/kg / Solid-state cell passes 400 Wh/kg
p m_1
45 銅轉子馬達轉到每分鐘 13,000 / Copper-rotor motor reaches 13,000 rpm
100 零至一百低過六秒 / 0–100 km/h in under six seconds
p m_2
45 馬達效率過 95% / Motor efficiency passes 95%
100 磁鐵用少咗重稀土 / Magnets use less heavy rare earth
p y_1
45 改裝跑車架裝入電池 / Battery fits a converted sports chassis
100 完成第一架可以上路嘅樣車 / First road-ready prototype
p y_2
30 鋁車身撞擊測試及格 / Aluminium body passes a crash test
65 風阻系數低過 0.24 / Drag coefficient under 0.24
100 轎車取得型號認證 / Saloon wins type approval
p y_3
30 電線總長由三公里減到一公里半 / Wiring cut from 3 km to 1.5 km
65 車身零件減三成 / Body parts cut by 30%
100 大眾車取得型號認證 / Mass-market car wins type approval
p y_4
45 6,000 噸壓鑄機第一次開模 / 6,000-tonne press makes its first casting
100 後車底 70 件零件變一件 / Seventy rear parts become one
p d_1
30 鏡頭認到行人同單車 / Cameras recognise walkers and bicycles
65 高速公路自動保持行車線 / Car keeps its lane on motorways
100 自動緊急煞車通過認證 / Automatic braking certified
p d_2
25 晶片每秒處理 2,000 格畫面 / Chip handles 2,000 frames a second
60 市區無人接管行 100 公里 / 100 km through a city without help
100 無人駕駛的士試載客 / Driverless taxi carries trial passengers
p o_1
50 機械人識避開貨架同人 / Robot steers around shelves and people
100 倉庫執貨錯誤低過千分之一 / Picking errors under one in a thousand
p o_2
30 人形機械人自己行樓梯 / Humanoid climbs stairs alone
65 機械手識擰螺絲 / Robot hand tightens a screw
100 人形機械人連續工作八小時 / Humanoid works an eight-hour shift
p o_3
50 機械人喺沙塵房工作一星期 / Robot works a week in a dust chamber
100 機械人自己砌好一個居住艙 / Robots assemble a habitat alone
t b1
100 選定鋰電做動力 / Lithium cells chosen as the power source
t mot2
100 掌握永磁馬達設計 / Permanent-magnet design mastered
t b2
100 快充 30 分鐘充八成 / Fast charge to 80% in 30 minutes
t b3
50 電芯廠良率過 80% / Cell plant yield passes 80%
100 一條線每星期出 5,000 架車 / One line builds 5,000 cars a week
t lfp
100 電池可以用足 50 萬公里 / Battery rated for 500,000 km
t b4
100 固態電池試產線開動 / Solid-state pilot line starts
t cast
100 壓鑄件唔使熱處理 / Castings need no heat treatment
t sol
100 太陽能板效率過 22% / Solar panel efficiency passes 22%
t grid
100 貨櫃電池接入電網 / Container battery joins the grid
t ad1
50 收集 1,000 萬公里行車片段 / Ten million km of driving footage collected
100 十萬公里先有一次緊急介入 / One emergency takeover per 100,000 km
t ad2
50 神經網絡直接由鏡頭控制軚盤 / Neural network steers straight from the cameras
100 自動駕駛比人安全 / Self-driving proves safer than people
t rob
100 第一隻機械臂識焊車身 / First robot arm welds a car body
t ltn
100 換模時間由一小時減到十分鐘 / Die changes cut from an hour to ten minutes
t mv
100 鏡頭搵到 0.1 毫米車漆瑕疵 / Cameras spot a 0.1 mm paint flaw
m bcar
1 第一間車廠落成 / First car factory opens
3 三間車廠 / Three car factories
m bbat
1 自己嘅電池廠投產 / Own battery plant starts up
m cars
.1 交付第 100 架車 / 100th car delivered
1 交付第 1,000 架車 / 1,000th car delivered
5 交付第 5,000 架車 / 5,000th car delivered
20 累計二萬架，夠改善生產線 / 20,000 cars, enough to refine the line
50 累計五萬架 / 50,000 cars
250 累計二十五萬架 / 250,000 cars
500 累計五十萬架 / 500,000 cars
m mk
1 開設第一個本地銷售市場 / First home market opened
4 喺四個市場賣車 / Cars on sale in four markets
8 喺八個市場賣車 / Cars on sale in eight markets
m sh
1 電動車佔有率 1% / 1% of the electric car market
10 電動車佔有率一成 / 10% of the electric car market
m au
2 自動化二級 / Automation level 2
4 自動化四級 / Automation level 4
m pro
2 請齊兩位汽車專才 / Two car specialists hired
5 請齊五位汽車專才 / Five car specialists hired
m rev
1 每季賣車收入 100 萬 / $1M of car sales a quarter
10 每季賣車收入 1,000 萬 / $10M of car sales a quarter
100 每季賣車收入 1 億 / $100M of car sales a quarter
1000 每季賣車收入 10 億 / $1B of car sales a quarter
5000 每季賣車收入 50 億 / $5B of car sales a quarter
m ord
1 簽第一張車隊大訂單 / First large fleet order signed
m pact
1 第一個汽車業務聯盟 / First car alliance
`,
sw: `
p w_1
12 寫好第一個可以運行嘅模組 / First working module
24 數據庫每日自動備份 / Database backs itself up daily
36 通過 1,000 個自動測試 / 1,000 automated tests pass
48 十間試用公司登入 / Ten trial firms log in
60 帳目報表同會計師對得上 / Reports match the accountant’s books
72 支援中英文介面 / Chinese and English screens ready
86 頁面載入低過兩秒 / Pages load in under two seconds
100 賣出第一張企業授權 / First company licence sold
p w_2
12 一部伺服器分開俾多個客戶用 / One server shared safely by many customers
24 流量升十倍都頂得住 / Survives ten times the normal traffic
36 數據分存三個機房 / Data kept in three data centres
48 自動加減伺服器 / Servers added and removed automatically
60 對外開放程式介面 / Public programming interface opened
72 可用率 99.9% / 99.9% uptime
86 通過資訊保安審計 / Security audit passed
100 雲端平台正式推出 / Cloud platform launched
p w_3
15 流體模擬對得上風洞 / Flow simulation matches the wind tunnel
30 一晚計完一次燃燒 / One burn simulated overnight
45 改用圖形晶片，快二十倍 / Twenty times faster on graphics chips
60 結構模擬誤差低過 3% / Structural model within 3%
80 火箭試飛前先喺電腦飛一千次 / A thousand virtual flights before each launch
100 飛機廠買咗模擬套件 / An aircraft maker buys the suite
p w_4
15 遙距更新一千部機器 / 1,000 machines updated remotely
30 更新失敗會自動還原 / Failed updates roll back by themselves
45 同時追蹤一萬部車 / 10,000 vehicles tracked at once
60 衛星自動避開碎片 / Satellites dodge debris on their own
80 斷線一小時照常運作 / Runs for an hour without a connection
100 一套系統管晒車隊同衛星 / One system runs both fleets and satellites
t s1
50 訪問二十間公司，揀定題目 / Twenty firms interviewed and a problem chosen
100 選定數據庫架構 / Database design settled
t s2
50 將大程式拆成細服務 / One big program split into small services
100 全部改用容器部署 / Everything ships in containers
t s3
50 建立材料數據庫 / Materials database built
100 模擬可以取代一半實物測試 / Simulation replaces half the physical tests
t s4
100 即時系統反應低過十毫秒 / Real-time response under ten milliseconds
t saas
50 改做月費，續約率過八成 / Monthly plans, with over 80% renewing
100 續約率過九成半 / Renewals pass 95%
t agl
50 每兩星期出一次新版 / A new release every two weeks
100 客戶意見一個月內入產品 / Customer requests shipped within a month
t ops
50 部署由一日縮到一小時 / Deployment cut from a day to an hour
100 每日部署十次 / Ten deployments a day
t ota
50 更新檔細咗九成 / Update files shrink by 90%
100 斷電都唔會更新到壞機 / A power cut cannot break an update
t sec
50 全員使用雙重認證 / Everyone uses two-step sign-in
100 每個請求都要驗證身份 / Every request checked for identity
t cpl
50 AI 建議有三成被採用 / 30% of AI suggestions accepted
100 AI 寫晒重複嘅測試 / AI writes the repetitive tests
m off
1 第一間辦公室開張 / First office opens
2 第二間辦公室開張 / Second office opens
4 四間辦公室 / Four offices
m rev
.5 每季生意額 50 萬 / $500,000 of sales a quarter
2 每季生意額 200 萬 / $2M of sales a quarter
5 每季生意額 500 萬 / $5M of sales a quarter
12 每季生意額 1,200 萬 / $12M of sales a quarter
30 每季生意額 3,000 萬 / $30M of sales a quarter
75 每季生意額 7,500 萬 / $75M of sales a quarter
150 每季生意額 1.5 億 / $150M of sales a quarter
300 每季生意額 3 億 / $300M of sales a quarter
600 每季生意額 6 億 / $600M of sales a quarter
m mk
2 產品本地化到第二個市場 / Localised for a second market
4 喺四個市場有銷售隊 / Sales teams in four markets
7 喺七個市場有銷售隊 / Sales teams in seven markets
12 喺十二個市場有銷售隊 / Sales teams in twelve markets
m ord
1 簽第一張企業大訂單 / First large business order signed
2 同時服務兩個大客戶 / Two large customers at once
3 同時服務三個大客戶 / Three large customers at once
m eng
35 35 個工程師 / 35 engineers
90 90 個工程師，分成幾隊 / 90 engineers, now in several teams
180 180 個工程師 / 180 engineers
m sh
.5 軟件市場佔 0.5% / 0.5% of the software market
2 軟件市場佔 2% / 2% of the software market
5 軟件市場佔 5% / 5% of the software market
m pro
1 請到第一位軟件專才 / First software specialist hired
3 請齊三位軟件專才 / Three software specialists hired
4 請齊四位軟件專才 / Four software specialists hired
m au
1 測試流程自動化 / Testing runs by itself
3 軟件開發自動化三級 / Software automation level 3
m seng
12 12 個工程師擠喺一間房 / Twelve engineers share one room
350 350 個工程師 / 350 engineers
600 600 個工程師 / 600 engineers
m pact
1 第一個軟件業務聯盟 / First software alliance
3 累計簽過三個聯盟 / Three alliances signed so far
`,
chp: `
p x_1
12 電路圖通過模擬 / Circuit passes simulation
24 喺可編程晶片上跑到 / Design runs on programmable hardware
36 佈線冇違反設計規則 / Layout breaks no design rules
48 送出第一次流片 / First design sent to the foundry
60 第一塊晶片通電 / First chip powers on
72 待機耗電低過一微瓦 / Standby power under a microwatt
86 負 40 至 125 度都穩定 / Stable from −40 to 125 °C
100 控制晶片開始出貨 / Controller chips begin shipping
p x_2
12 一千個運算核心同時運作 / A thousand cores work together
24 記憶體頻寬加倍 / Memory bandwidth doubles
36 驅動程式跑到主流軟件 / Driver runs mainstream software
48 晶片面積減一成 / Chip area cut by a tenth
60 首批良率過 50% / First batch yields over 50%
72 時脈過 1 GHz / Clock speed passes 1 GHz
86 開放俾科學計算用 / Opened up for scientific computing
100 繪圖晶片正式發售 / Graphics chip goes on sale
p x_3
14 矩陣運算單元設計完成 / Matrix unit designed
28 八位元運算準確度冇跌 / 8-bit maths with no loss of accuracy
42 八塊晶片高速互連 / Eight chips linked at high speed
56 同記憶體疊埋封裝 / Packaged alongside stacked memory
70 每瓦效能升三倍 / Performance per watt triples
85 編譯器自動分配工作 / Compiler shares out the work
100 AI 加速器大量出貨 / AI accelerators ship in volume
p x_4
14 小晶片混合封裝通電 / Mixed chiplets power on
28 矽通孔密度過每平方毫米一萬 / 10,000 silicon vias per square mm
42 晶圓對晶圓鍵合誤差低過 50 奈米 / Wafer bonding within 50 nm
56 背面供電試產 / Backside power trial run
70 散熱頂得住一千瓦 / Cooling handles a kilowatt
85 十二層記憶體堆疊 / Memory stacked twelve high
100 三維晶片量產 / 3D chips in volume production
t h1c
50 買齊設計軟件授權 / Design software licences bought
100 掌握混合訊號設計 / Mixed-signal design mastered
t h2c
50 揀定 130 奈米製程 / 130 nm process chosen
100 晶體管過一億粒 / Over 100 million transistors
t rad
50 單粒子翻轉可以自動修正 / Radiation bit-flips corrected automatically
100 通過 100 krad 輻射測試 / Passes a 100 krad radiation test
t h3c
50 證實專用晶片快過通用晶片 / Custom silicon beats general chips
100 自家指令集定案 / Own instruction set settled
t h4c
50 小晶片接口標準定案 / Chiplet interface settled
100 熱力同應力一齊模擬 / Heat and stress simulated together
t imm
50 鏡頭同晶圓之間加水 / Water placed between lens and wafer
100 印到 45 奈米線路 / 45 nm lines printed
t fin
50 電晶體企起身，漏電減半 / Transistors stand upright and leak half as much
100 印到 16 奈米線路 / 16 nm lines printed
t rv
50 第一粒開放指令集核心跑到系統 / First open-standard core boots
100 軟件工具齊全，唔使再交授權費 / Full software tools and no licence fees
t hbm
50 四層記憶體疊起 / Memory stacked four high
100 頻寬過每秒 1 TB / Bandwidth passes 1 TB per second
t euv
50 每秒擊中五萬粒錫滴 / 50,000 tin droplets hit every second
100 印到 3 奈米線路 / 3 nm lines printed
t pho
50 晶片之間用光傳數據 / Chips talk by light
100 光互連耗電減七成 / Optical links use 70% less power
t qnt
50 量子位元保持 100 微秒 / Qubits last 100 microseconds
100 錯誤率隨規模下降 / Errors fall as the machine grows
m lab
1 設計實驗室開幕 / Design lab opens
2 第二間實驗室 / Second design lab
m fab
1 第一間晶圓廠投產 / First chip fab starts up
2 第二間晶圓廠投產 / Second chip fab starts up
m rev
.5 每季生意額 50 萬 / $500,000 of sales a quarter
2 每季生意額 200 萬 / $2M of sales a quarter
6 每季生意額 600 萬 / $6M of sales a quarter
15 每季生意額 1,500 萬 / $15M of sales a quarter
40 每季生意額 4,000 萬 / $40M of sales a quarter
100 每季生意額 1 億 / $100M of sales a quarter
250 每季生意額 2.5 億 / $250M of sales a quarter
600 每季生意額 6 億 / $600M of sales a quarter
1500 每季生意額 15 億 / $1.5B of sales a quarter
m mk
2 第二個市場有代理商 / Distributor in a second market
5 五個市場有代理商 / Distributors in five markets
9 九個市場有代理商 / Distributors in nine markets
m ord
1 簽第一張晶片大訂單 / First large chip order signed
2 兩個大客戶同時落單 / Two large customers ordering
m sh
.5 晶片市場佔 0.5% / 0.5% of the chip market
2 晶片市場佔 2% / 2% of the chip market
6 晶片市場佔 6% / 6% of the chip market
m au
1 晶圓廠自動搬運 / Wafers move by themselves in the fab
3 晶片廠自動化三級 / Chip automation level 3
m pro
1 請到第一位晶片專才 / First chip specialist hired
3 請齊三位晶片專才 / Three chip specialists hired
4 請齊四位晶片專才 / Four chip specialists hired
m pact
1 第一個晶片業務聯盟 / First chip alliance
`,
ai: `
p i_1
12 標籤好十萬張圖片 / 100,000 images labelled
24 認圖錯誤率低過 25% / Image error rate under 25%
36 改用圖形晶片訓練，快十倍 / Training ten times faster on graphics chips
48 認圖錯誤率低過 10% / Image error rate under 10%
60 夜間同雨天都認到車 / Cars recognised at night and in rain
72 認圖錯誤率低過 5%，好過人 / Image error rate under 5%, better than people
86 模型縮細到裝入相機 / Model shrunk to fit a camera
100 視覺系統賣俾第一間工廠 / Vision system sold to a first factory
p i_2
12 清洗好一萬億字訓練文本 / A trillion words of training text cleaned
24 十億參數模型訓練完成 / One-billion-parameter model trained
36 模型寫到通順短文 / Model writes a clear short passage
48 千億參數模型訓練完成 / 100-billion-parameter model trained
60 用人類評分調教回答 / Answers tuned with human ratings
72 律師試合格 / Passes a bar exam
86 每次回答成本低過一美仙 / Under one cent per answer
100 語言模型公開使用 / Language model opens to the public
p i_3
12 識自己用計算機同搜尋 / Uses a calculator and search on its own
24 連續做十步唔出錯 / Ten steps in a row without error
36 自己修好一個程式錯誤 / Fixes a software bug alone
48 獨立工作一小時 / Works alone for an hour
60 幾個代理分工合作 / Several agents share a job
72 做唔到嘅時候識問人 / Asks a person when stuck
86 獨立工作一整日 / Works alone for a whole day
100 代理開始幫客戶做嘢 / Agents start working for customers
t ml
50 垃圾郵件分類準確過 98% / Spam filter passes 98% accuracy
100 模型每晚自動重新訓練 / Models retrain themselves nightly
t big
50 一千部電腦分工處理數據 / A thousand machines share the data work
100 一日處理 1 PB 數據 / One petabyte processed in a day
t spk
50 語音識別錯誤率低過 15% / Speech error rate under 15%
100 即時翻譯兩種語言 / Two languages translated live
t gd
50 AI 設計嘅支架輕四成 / AI-designed bracket is 40% lighter
100 AI 設計零件通過飛行測試 / AI-designed part passes a flight test
t a1
50 八層神經網絡訓練成功 / Eight-layer neural network trained
100 一百五十層網絡訓練成功 / 150-layer neural network trained
t rl2
50 AI 自學玩電子遊戲 / AI teaches itself video games
100 AI 贏到圍棋高手 / AI beats a strong Go player
t tfm
50 用注意力機制取代循環網絡 / Attention replaces recurrent networks
100 訓練時間由幾星期縮到幾日 / Training cut from weeks to days
t a2
50 搵到規模同能力嘅關係 / Link between scale and ability measured
100 一萬塊晶片穩定訓練一個月 / 10,000 chips train steadily for a month
t a3
50 模型回答前先推理 / Model reasons before it answers
100 代理通過安全評估 / Agents pass a safety review
t hum
50 模擬訓練搬去真機械人 / Skills move from simulation to a real robot
100 一個模型控制幾款機械人 / One model controls several robots
t sci
50 預測蛋白質形狀 / Protein shapes predicted
100 AI 提出嘅新物料造得出 / An AI-proposed material is actually made
t wm
50 模型預測一分鐘後嘅畫面 / Model predicts a scene one minute ahead
100 用世界模型訓練火星車 / World model trains a Mars rover
t odc
50 散熱板喺真空測試 / Radiator tested in vacuum
100 運算衛星上軌道 / Computing satellite reaches orbit
m dc
1 第一座數據中心開機 / First data centre switched on
2 第二座數據中心 / Second data centre
4 四座數據中心 / Four data centres
m rev
.5 每季生意額 50 萬 / $500,000 of sales a quarter
2 每季生意額 200 萬 / $2M of sales a quarter
6 每季生意額 600 萬 / $6M of sales a quarter
20 每季生意額 2,000 萬 / $20M of sales a quarter
60 每季生意額 6,000 萬 / $60M of sales a quarter
150 每季生意額 1.5 億 / $150M of sales a quarter
400 每季生意額 4 億 / $400M of sales a quarter
1000 每季生意額 10 億 / $1B of sales a quarter
m data
10 收集首批訓練數據 / First training data collected
40 數據夠訓練細模型 / Enough data for a small model
120 數據夠訓練中型模型 / Enough data for a mid-sized model
400 數據夠訓練大型模型 / Enough data for a large model
m mk
2 喺第二個市場過到數據審查 / Data review passed in a second market
4 喺四個市場提供服務 / Service in four markets
8 喺八個市場提供服務 / Service in eight markets
m ord
1 簽第一張 AI 大訂單 / First large AI order signed
2 兩個大客戶同時用緊 / Two large customers at once
m sh
1 AI 市場佔 1% / 1% of the AI market
5 AI 市場佔 5% / 5% of the AI market
m pro
1 請到第一位 AI 專才 / First AI specialist hired
2 請齊兩位 AI 專才 / Two AI specialists hired
3 請齊三位 AI 專才 / Three AI specialists hired
m au
1 數據標籤半自動 / Labelling half automated
3 AI 業務自動化三級 / AI automation level 3
m eng
15 15 個工程師 / 15 engineers
60 60 個工程師，有自己研究組 / 60 engineers, with a research group
150 150 個工程師 / 150 engineers
m pact
1 第一個 AI 業務聯盟 / First AI alliance
3 累計簽過三個聯盟 / Three alliances signed so far
`
};
const sum = (a, f) => a.reduce((x, y) => x + f(y), 0), X = () => root.Sim || require('./sim.js').Sim, P = () => root.Pact || require('./pact.js').Pact;
const PK = { spa: ['net'], car: ['car'], sw: ['sw'], chp: ['chp'], ai: ['ai'] };
const last = S => S.inc && S.inc.last || {};
const lnRev = (S, l) => { const z = last(S); return l === 'car' ? (z.cars || {}).rev || 0 : z.L && z.L[l] ? z.L[l].rev || 0 : 0; };
const bld = k => S => X().live(S, k).length;
const MET = {
  test: bld('test'), ok: S => S.st.ok, land: S => S.st.land, sats: S => S.sats || 0, seen: S => Object.keys(S.seen || {}).length, bcar: bld('car'), bbat: bld('batt'), off: bld('off'), lab: bld('lab'), fab: bld('fab'), dc: bld('dc'), cars: S => S.st.cars, rev: lnRev, rspa: S => { const L = last(S).L; return L && L.spa ? L.spa.rev || 0 : 0; }, seng: S => sum(Object.values(S.eng), v => v), data: S => S.data.A,
  eng: S => sum(Object.values(S.eng), v => v), mk: (S, l) => S.mk ? Math.max(0, ...PK[l].map(k => Object.keys(S.mk[k] || {}).length)) : 0, sh: (S, l) => P().shr(S, l), ord: (S, l) => S.ord.filter(o => o.on && o.ln === l).length, au: (S, l) => S.au && S.au[l] ? S.au[l].lv : 0, pro: (S, l) => S.pros.filter(p => D.PRO[p.k].ln === l).length, pact: (S, l) => Math.max(S.ally.filter(a => a.ln === l).length, S.st.pact || 0)
};
// 零件：做好咗係 1，研發緊睇進度；科技：研究緊睇研究點夠幾多
const part = (S, id) => S.parts[id] ? 1 : Math.max(0, ...S.proj.filter(p => p.part === id).map(p => p.done));
const tech = (S, id) => S.tech[id] !== undefined ? 1 : S.res === id ? Math.min(.99, S.rp / X().techCost(S, id)) : 0;
const G = [], BY = {};
for (const l in RAW) { let k, id; BY[l] = []; for (const r of RAW[l].trim().split('\n')) { const h = r.match(/^([ptm]) (\w+)( \d+)?$/); if (h) { k = h[1]; id = h[2]; if (k !== 'm' ? !(k === 'p' ? D.PART[id] || !root.Sim : D.TECH[id] || !root.Sim) : !MET[id]) throw Error('goal ' + r); continue; } const m = r.match(/^([\d.]+) (.+) \/ (.+)$/); if (!m) throw Error('goal? ' + r); const v = +m[1], g = { id: `x${l}_${k}_${id}_${m[1]}`, ln: l, k, ref: id, v, n: [m[2], m[3]], sz: k === 'm' || v === 100 ? .6 : .3 }; G.push(g); BY[l].push(g); } }
const done = (S, g) => !!S.gx && S.gx[g.id] !== undefined;
const prog = (S, g) => g.k === 'p' ? part(S, g.ref) * 100 / g.v : g.k === 't' ? tech(S, g.ref) * 100 / g.v : MET[g.ref](S, g.ln) / g.v;
// 而家做唔做得到：零件要有對應科技，科技要學得到（避免列出好耐之後先有嘅嘢）
function open(S, g) { if (g.k === 'p') return part(S, g.ref) > 0 || !X().partNo(S, g.ref); if (g.k === 't') { const no = tech(S, g.ref) ? null : X().techNo(S, g.ref); return !no || no === 'data'; } return prog(S, g) > 0 || g.v <= 2; }
const mine = S => (S.lines && S.lines.length ? S.lines : [S.core]).filter(l => BY[l]);
// 下一步：每次只揀幾個最近嘅
function next(S, l, n) { const o = [], seen = {}; for (const g of BY[l]) { if (done(S, g)) continue; const key = g.k + g.ref; if (seen[key]) continue; seen[key] = 1; if (open(S, g)) o.push({ g, p: Math.min(.99, prog(S, g)) }); } return o.sort((a, b) => b.p - a.p || a.g.sz - b.g.sz).slice(0, n || 4); }
// 每季：完成嘅一齊報，唔彈窗。每季最多六個，其餘下季補返
function quarter(S, E) {
  if (!S.gx) { S.gx = {}; if (S.q > 1) for (const g of G) if (prog(S, g) >= 1) S.gx[g.id] = 0; }
  const L = []; for (const l of mine(S)) for (const g of BY[l]) if (L.length < 6 && !done(S, g) && prog(S, g) >= 1) { S.gx[g.id] = S.q; L.push(g); }
  if (!L.length) return; let rp = 0; const y = X().year(S) - 2002; for (const g of L) rp += (1 + y * .35) * g.sz; rp = Math.max(1, Math.round(rp)); S.rp += rp; S.mor = Math.min(100, S.mor + Math.min(1.5, L.length * .3)); E.push({ t: 'gx', ids: L.map(g => g.id), rp });
}
const count = (S, l) => S.gx ? BY[l].filter(g => done(S, g)).length : 0;
root.Goals = { G, BY, MET, prog, next, quarter, count, done, open, mine, get: id => G.find(g => g.id === id) };
})(typeof window === 'undefined' ? module.exports : window);
