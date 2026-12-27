// 基本資料。文字係 [中文, English]；金額單位係百萬美元；人物同產品名虛構，上市公司名喺 names.js。
// 引擎數據、事故、市場年份同價格走勢參考公開資料，詳見 SOURCES.md；標「遊戲值」嘅係為平衡而設。
(function (root) {
'use strict';
const D = {};
// ── 創辦人類型（作風參考真實 CEO 嘅公開履歷，人物本身係虛構）──
D.ARCH = {
  first: { n: ['第一原理工程狂', 'First-principles builder'], x: ['由零拆解成本，親身落廠房，乜都想自己造。', 'Strips cost to basics, lives on the factory floor, builds everything in-house.'], up: ['零部件研發快 20%，自家零件平 15%', 'Parts develop 20% faster and cost 15% less'], dn: ['士氣每季多跌 1，說話惹火令聲譽升得慢', 'Morale drains faster and reputation grows slowly'], line: ['spa', 'car'], cash: 80, home: 'lax' },
  chip: { n: ['晶片佈道者', 'Chip evangelist'], x: ['工程師出身，押注十年後先見到嘅市場。', 'An engineer who bets on markets ten years out.'], up: ['晶片同 AI 收入 +30%，相關科技平 20%', 'Chip and AI income +30%, their tech 20% cheaper'], dn: ['火箭同車嘅研發慢 10%', 'Rockets and cars develop 10% slower'], line: ['chp', 'ai'], cash: 70, home: 'lax' },
  turn: { n: ['博士轉機手', 'PhD turnaround lead'], x: ['拎住博士學位由實驗室做到董事長，準時交貨係原則。', 'From the lab bench to the chair, with delivery on time as a rule.'], up: ['零件可靠度高四分一，試車數據 +30%', 'Parts are a quarter more reliable, tests give +30% data'], dn: ['投資者覺得你保守，估值低 10%', 'Investors find you cautious: valuation −10%'], line: ['chp', 'spa'], cash: 75, home: 'mcg' },
  vent: { n: ['創投伯樂', 'Venture scout'], x: ['投過幾百間初創，識人多過識造嘢。', 'Backed hundreds of startups. Knows people better than machines.'], up: ['集資多 30%，請主管平一半', 'Raises 30% more, leaders cost half'], dn: ['自己研發慢 12%', 'In-house development 12% slower'], line: ['sw', 'chp'], cash: 105, home: 'mcg' },
  sale: { n: ['銷售老將', 'Sales veteran'], x: ['由分區銷售做起，朋友遍佈政府同大企業。', 'Rose through regional sales, with friends in every ministry.'], up: ['推廣效果 +35%，競投同政府關係都較好', 'Market pushes +35%, better bids and government ties'], dn: ['研究點少 12%', '12% fewer research points'], line: ['sw', 'car'], cash: 80, home: 'dtw' }
};
D.TRAIT = {
  calm: { n: ['沉得住氣', 'Cool-headed'], x: ['發射失敗只跌一半聲譽', 'Launch failures cost half the reputation'] },
  thrift: { n: ['孤寒', 'Penny-pincher'], x: ['建築平 12%', 'Buildings cost 12% less'] },
  glot: { n: ['識多國語言', 'Polyglot'], x: ['每個國家嘅關係 +8', 'Relations +8 everywhere'] },
  night: { n: ['夜貓子', 'Night owl'], x: ['創辦人每季可以做兩件事，但士氣每季 −1', 'Founder acts twice a quarter, morale −1 each'] },
  haggle: { n: ['講價高手', 'Haggler'], x: ['物資平 12%', 'Materials cost 12% less'] },
  magnet: { n: ['人才磁石', 'Talent magnet'], x: ['工程師人才庫 +30%', 'Engineer pool +30%'] }
};
// ── 五條業務線：每條都有對太空嘅貢獻 ──
D.LINE = {
  spa: { n: ['太空', 'Space'], ic: 'r_m_al', col: '#c8452a', x: ['火箭、衛星同合約。燒錢最快，但係終點。', 'Rockets, satellites and contracts. Burns cash fastest, but it is the goal.'], to: ['直接上太空', 'Goes straight to space'], tech: 'k1' },
  car: { n: ['汽車', 'Cars'], ic: 'p_car', col: '#2f7d4f', x: ['電動車要廠、電池同物資，做大之後現金最多。', 'EVs need factories, batteries and materials, then pour out cash.'], to: ['量產經驗令火箭造價每代平 6%', 'Mass production cuts rocket cost 6% per generation'], tech: 'b1' },
  sw: { n: ['軟件', 'Software'], ic: 'p_sw', col: '#3f6fb0', x: ['本錢最細，靠工程師。早期最穩。', 'Cheapest to start, runs on engineers. Steady early income.'], to: ['模擬軟件令零件隱患每代少 12%', 'Simulation cuts part faults 12% per generation'], tech: 's1' },
  chp: { n: ['晶片', 'Chips'], ic: 'm_chip', col: '#7a55a0', x: ['可以外判代工，或者自己起晶圓廠，食電食水。', 'Outsource production or build a thirsty, power-hungry fab.'], to: ['抗輻射晶片令航電更可靠，自用晶片免買', 'Hardened chips make avionics safer; own chips are free'], tech: 'h1c' },
  ai: { n: ['人工智能', 'AI'], ic: 'p_ai', col: '#b07a1e', x: ['2016 年後先有大市場，數據中心用電驚人。', 'No big market before 2016. Data centres devour power.'], to: ['自主着陸更準，研究每代快 8%', 'Better landings, research 8% faster per generation'], tech: 'a1' }
};
// 各線全球可爭取市場（百萬美元／季，遊戲值，走勢參考現實）
D.MKT = { sw: [[2002, 200], [2008, 220], [2015, 460], [2022, 1200], [2034, 2800]], chp: [[2002, 190], [2010, 230], [2016, 600], [2020, 1300], [2023, 4000], [2026, 10000], [2034, 19000]], ai: [[2010, 10], [2016, 150], [2020, 500], [2023, 2500], [2026, 8000], [2034, 21000]] };
// ── 地區 ──
D.REG = {
  usw: { n: ['美國西岸', 'US West'], w: .07, lat: 38, at: [-114, 41], cy: 'us' }, usc: { n: ['美國中部', 'US Central'], w: .05, lat: 34, at: [-99, 38.5], cy: 'us' }, use: { n: ['美國東岸', 'US East'], w: .09, lat: 38, at: [-83.5, 35.5], cy: 'us' },
  can: { n: ['加拿大', 'Canada'], w: .03, lat: 52, at: [-107, 55], cy: 'ca' }, cam: { n: ['中美洲', 'Central America'], w: .02, lat: 20, at: [-104, 25], cy: 'mx' }, and: { n: ['安第斯', 'Andes'], w: .015, lat: -5, at: [-73, -6], cy: 'fr' },
  bra: { n: ['巴西', 'Brazil'], w: .035, lat: -15, at: [-52, -9], cy: 'br' }, sou: { n: ['南錐', 'Southern Cone'], w: .015, lat: -35, at: [-66, -39], cy: 'cl' },
  weu: { n: ['西歐', 'Western Europe'], w: .12, lat: 47, at: [0, 44], cy: 'fr' }, ceu: { n: ['中歐', 'Central Europe'], w: .1, lat: 48, at: [12.500, 47.5], cy: 'de' }, nor: { n: ['北歐', 'Nordics'], w: .05, lat: 61, at: [19, 64.5], cy: 'no' },
  eeu: { n: ['東南歐', 'Southeast Europe'], w: .03, lat: 45, at: [31, 48], cy: 'tr' }, rus: { n: ['俄羅斯', 'Russia'], w: .02, lat: 57, at: [90, 61], cy: 'ru' }, cas: { n: ['中亞', 'Central Asia'], w: .01, lat: 45, at: [68, 41], cy: 'ru' },
  gul: { n: ['中東', 'Middle East'], w: .03, lat: 27, at: [47, 31], cy: 'sa' }, naf: { n: ['北非', 'North Africa'], w: .015, lat: 25, at: [8, 25], cy: 'eg' }, waf: { n: ['西非及中非', 'West & Central Africa'], w: .02, lat: 6, at: [15, 3], cy: 'ng' },
  eaf: { n: ['東非', 'East Africa'], w: .015, lat: 0, at: [40, 7], cy: 'ke' }, saf: { n: ['南部非洲', 'Southern Africa'], w: .015, lat: -24, at: [22, -19], cy: 'za' }, ind: { n: ['南亞', 'South Asia'], w: .06, lat: 21, at: [79, 21.5], cy: 'in' },
  chn: { n: ['東亞大陸', 'Mainland East Asia'], w: .13, lat: 34, at: [101, 35], cy: 'cn' }, jpk: { n: ['東亞島嶼及半島', 'East Asian Isles'], w: .05, lat: 36, at: [141, 42], cy: 'jp' }, sea: { n: ['東南亞', 'Southeast Asia'], w: .045, lat: 5, at: [113, 0], cy: 'sg' },
  oce: { n: ['大洋洲', 'Oceania'], w: .025, lat: -30, at: [134, -25], cy: 'au' }
};
// 國家：tax 利得稅、tar 入口車關稅、evy 電動車補貼開始年、ev 補貼（千美元／架）、gr 資助手鬆程度
const N = (n, tax, tar, evy, ev, gr) => ({ n, tax, tar, evy, ev, gr });
D.CTRY = {
  us: N(['美國', 'United States'], .24, .025, 2010, 5, 1.2), ca: N(['加拿大', 'Canada'], .26, .06, 2019, 3, 1), mx: N(['墨西哥', 'Mexico'], .3, .1, 2030, 1, .8), br: N(['巴西', 'Brazil'], .34, .3, 2030, 1, .6), cl: N(['智利', 'Chile'], .25, .06, 2024, 1, .6),
  fr: N(['法國', 'France'], .28, .1, 2013, 5, 1), de: N(['德國', 'Germany'], .3, .1, 2016, 5, 1.1), no: N(['挪威', 'Norway'], .23, 0, 2008, 9, .8), tr: N(['土耳其', 'Türkiye'], .23, .3, 2023, 1, .9), ru: N(['俄羅斯', 'Russia'], .2, .2, 2030, 1, .4), sa: N(['沙特阿拉伯', 'Saudi Arabia'], .2, .05, 2024, 1, 1.6),
  eg: N(['埃及', 'Egypt'], .22, .4, 2030, 0, .6), ng: N(['尼日利亞', 'Nigeria'], .3, .35, 2035, 0, .5), ke: N(['肯尼亞', 'Kenya'], .3, .25, 2030, 0, .5), za: N(['南非', 'South Africa'], .27, .25, 2030, 0, .6), in: N(['印度', 'India'], .25, .6, 2019, 1.5, 1), cn: N(['中國', 'China'], .15, .15, 2014, 6, 1.5),
  jp: N(['日本', 'Japan'], .3, 0, 2010, 3, 1), sg: N(['新加坡', 'Singapore'], .17, 0, 2021, 3, 1.1), au: N(['澳洲', 'Australia'], .3, .05, 2022, 2, .8), un: N(['國際水域', 'Pacific range'], .24, 0, 2050, 0, .3)
};
// 城市：k ind 工業／pad 發射場／fin 金融／gov 首都；L 地價、W 工資、T 工程師人才、P 電網 MW、H 供水、E 電價
const C = (n, lon, lat, r, k, x) => Object.assign({ n, lon, lat, r, k }, x);
const I = (L, W, T, P, H, E) => ({ L, W, T, P, H, E });
D.CITY = {
  lax: C(['洛杉磯', 'Los Angeles'], -118.3, 33.9, 'usw', 'ind', I(4, 1.15, 260, 60, 35, 1.4)), sfo: C(['矽谷', 'Silicon Valley'], -122, 37.4, 'usw', 'fin', { dx: -1, dy: 1.6, f: 'vc', src: 'chip' }), sea: C(['西雅圖', 'Seattle'], -122.3, 47.6, 'usw', 'ind', { ...I(3.5, 1.1, 180, 110, 90, .7), src: 'cf' }),
  mcg: C(['德州中部', 'Central Texas'], -97.5, 31.4, 'usc', 'ind', { ...I(1.2, .9, 150, 140, 45, .7), src: 'fuel' }), bca: C(['德州南岸', 'South Texas Coast'], -97.2, 26, 'usc', 'pad', I(1.5, .9, 0, 45, 25, .8)),
  dtw: C(['底特律', 'Detroit'], -83, 42.3, 'use', 'ind', { ...I(1.2, .9, 150, 120, 110, .9), dx: -3 }), dcc: C(['華盛頓', 'Washington DC'], -77, 38.9, 'use', 'gov', { dx: .6, dy: -2.2 }), nyc: C(['紐約', 'New York'], -74, 40.7, 'use', 'fin', { dx: 2.6, dy: 1.8, f: 'ipo' }),
  cap: C(['卡納維拉爾角', 'Cape Canaveral'], -80.6, 28.5, 'use', 'pad', I(3, 1, 0, 70, 60, .9)), kwa: C(['瓜加林環礁', 'Kwajalein Atoll'], 167.7, 9, null, 'pad', { ...I(.8, 1.3, 0, 12, 8, 2.4), cy: 'un' }), kou: C(['庫魯', 'Kourou'], -52.8, 5.2, 'and', 'pad', I(2.2, 1, 0, 30, 80, 1.3)),
  tor: C(['多倫多', 'Toronto'], -79.4, 43.7, 'can', 'ind', { ...I(2, .9, 150, 130, 120, .7), dy: 4.2, src: 'al' }), mex: C(['墨西哥城', 'Mexico City'], -99.1, 19.4, 'cam', 'ind', I(.8, .5, 100, 80, 25, .9)), sao: C(['聖保羅', 'São Paulo'], -46.6, -23.5, 'bra', 'ind', I(.9, .5, 110, 100, 90, .8)),
  scl: C(['聖地牙哥', 'Santiago'], -70.7, -33.4, 'sou', 'ind', { ...I(.8, .55, 60, 70, 22, 1.1), src: 'li' }), lon: C(['倫敦', 'London'], -.1, 51.5, 'weu', 'fin', { dx: -1.5, dy: 1.5, f: 'bond' }), par: C(['巴黎', 'Paris'], 2.3, 47.6, 'weu', 'gov'),
  ber: C(['柏林', 'Berlin'], 13.4, 52.5, 'ceu', 'ind', I(2, 1, 180, 90, 35, 1.6)), osl: C(['奧斯陸', 'Oslo'], 10.7, 59.9, 'nor', 'ind', { ...I(3, 1.2, 80, 220, 130, .4), src: 'al' }), ist: C(['伊斯坦堡', 'Istanbul'], 29, 41, 'eeu', 'ind', I(.8, .5, 90, 80, 40, .9)),
  mos: C(['莫斯科', 'Moscow'], 37.6, 55.8, 'rus', 'gov'), bai: C(['拜科努爾', 'Baikonur'], 63.3, 46, 'cas', 'pad', { ...I(1, .5, 0, 40, 20, .5), own: 1 }), ruh: C(['利雅得', 'Riyadh'], 46.7, 24.7, 'gul', 'fin', { f: 'swf', src: 'fuel' }),
  cai: C(['開羅', 'Cairo'], 31.2, 30, 'naf', 'ind', I(.5, .35, 80, 60, 18, .5)), los: C(['拉各斯', 'Lagos'], 3.4, 6.5, 'waf', 'ind', I(.4, .3, 70, 25, 45, 1.2)), nbo: C(['內羅畢', 'Nairobi'], 36.8, -1.3, 'eaf', 'ind', I(.4, .3, 50, 35, 25, 1)), cpt: C(['約翰內斯堡', 'Johannesburg'], 28, -26.2, 'saf', 'ind', I(.6, .4, 70, 40, 20, .8)),
  blr: C(['班加羅爾', 'Bengaluru'], 77.6, 13, 'ind', 'ind', I(.8, .38, 320, 60, 22, .8)), del: C(['新德里', 'New Delhi'], 77.2, 28.6, 'ind', 'gov'), sha: C(['上海', 'Shanghai'], 121.5, 31.2, 'chn', 'ind', { ...I(1.6, .55, 280, 160, 75, .7), src: 'li' }), wen: C(['文昌', 'Wenchang'], 111, 19.6, 'chn', 'pad', { ...I(1, .6, 0, 40, 40, .7), own: 1 }),
  tyo: C(['東京', 'Tokyo'], 139.7, 35.7, 'jpk', 'gov', { src: 'cf' }), hsc: C(['新竹', 'Hsinchu'], 121, 24.8, 'jpk', 'ind', { ...I(2.6, .7, 240, 120, 40, .8), src: 'chip', dx: 1.5, dy: -1.2 }), tan: C(['種子島', 'Tanegashima'], 131, 30.4, 'jpk', 'pad', I(3, 1, 0, 30, 40, 1.3)), sin: C(['新加坡', 'Singapore'], 103.8, 1.4, 'sea', 'fin', { f: 'vc' }),
  syd: C(['悉尼', 'Sydney'], 151.2, -33.9, 'oce', 'ind', { ...I(2.5, 1.05, 80, 90, 25, 1.1), src: 'li' }), mah: C(['瑪希亞半島', 'Mahia Peninsula'], 177.9, -39.3, 'oce', 'pad', I(1, .95, 0, 20, 45, .8))
};
D.KIND = { ind: ['工業城', 'Industrial city'], fin: ['金融中心', 'Financial centre'], gov: ['首都', 'Capital'], pad: ['發射場', 'Launch site'] };
// ── 建築：c 造價、u 維持費、p 用電（負數係發電）、h 用水（負數係供水）、w 工人、s 工程師座位、t 建造季數 ──
const B = (n, ic, c, u, p, h, w, s, t, d, x) => Object.assign({ n, ic, c, u, p, h, w, s, t, d }, x);
D.BLD = {
  hq: B(['總部', 'Headquarters'], 'hq1', 6, .5, 1, 1, 0, 25, 1, ['公司嘅心臟，有 25 個工程師座位', 'The heart of the company, seats 25 engineers'], { one: 1 }),
  off: B(['辦公樓', 'Office'], 'off1', 5, .4, 1, 1, 0, 45, 1, ['45 個工程師座位，軟件業務靠佢', 'Seats 45 engineers; software lives here'], { ln: 'sw' }),
  lab: B(['研究所', 'Laboratory'], 'lab1', 9, .8, 4, 2, 0, 30, 2, ['30 個座位，呢度嘅工程師研究效率高五成', 'Seats 30; engineers here research 50% better'], { up: [55, 5], uic: 'lab2' }),
  test: B(['試車台', 'Test stand'], 'test1', 7, .7, 3, 10, 6, 0, 1, ['可以測試零件，用好多水降溫', 'Tests parts; needs a lot of cooling water'], { ln: 'spa' }),
  part: B(['零件廠', 'Parts plant'], 'part1', 14, 1, 10, 4, 40, 0, 2, ['自家零件造價 −25%', 'In-house parts cost 25% less'], { up: [90, 40], uic: 'part2' }),
  rock: B(['火箭總裝廠', 'Rocket assembly'], 'rock1', 18, 1.2, 8, 3, 50, 0, 2, ['冇佢就要外判裝嵌，貴兩成半', 'Without one, assembly is outsourced at +25%'], { ln: 'spa' }),
  car: B(['車廠', 'Car factory'], 'car1', 22, 1.4, 22, 12, 130, 0, 2, ['生產你最新嘅車款', 'Builds your newest car model'], { up: [380, 60], uic: 'car2', ln: 'car' }),
  batt: B(['電池廠', 'Battery plant'], 'batt1', 60, 3, 40, 14, 160, 0, 3, ['車嘅電池成本 −22%，都可以做電網儲能', 'Car battery cost −22%, and can sell grid storage'], { need: 'b2', ln: 'car' }),
  fab: B(['晶圓廠', 'Chip fab'], 'fab1', 260, 14, 60, 45, 180, 0, 4, ['晶片利潤率由 34% 升到 56%', 'Chip margin rises from 34% to 56%'], { need: 'h2c', ln: 'chp' }),
  dc: B(['數據中心', 'Data centre'], 'dc1', 90, 5, 70, 18, 15, 0, 2, ['AI 收入嘅產能，亦加快研究', 'Capacity for AI income; also speeds research'], { need: 'a1', ln: 'ai' }),
  gas: B(['燃氣電廠', 'Gas power plant'], 'gas1', 28, 2.2, -90, 6, 10, 0, 2, ['發電 90 MW，每季食 2 單位燃料', 'Makes 90 MW, burns 2 fuel a quarter'], { fuel: 2 }),
  sol: B(['太陽能場', 'Solar farm'], 'sol1', 16, .2, -28, 0, 2, 0, 1, ['發電 28 MW，冇燃料費', 'Makes 28 MW with no fuel'], {}),
  wind: B(['風力場', 'Wind farm'], 'wind1', 20, .4, -36, 0, 3, 0, 2, ['發電 36 MW，高緯同沿海較好', 'Makes 36 MW, better far from the equator'], {}),
  water: B(['淨水廠', 'Water works'], 'water1', 12, .8, 4, -60, 8, 0, 1, ['供水 60', 'Supplies 60 water'], {}),
  store: B(['倉庫', 'Warehouse'], 'store1', 4, .2, 1, 0, 8, 0, 1, ['物資存量上限 +60', 'Material storage +60'], {}),
  dorm: B(['員工宿舍', 'Staff housing'], 'dorm1', 8, .4, 2, 4, 0, 0, 1, ['人才庫 +60，士氣每季 +0.6', 'Talent pool +60, morale +0.6 a quarter'], {}),
  dish: B(['地面站', 'Ground station'], 'dish1', 6, .4, 2, 0, 2, 0, 1, ['呢個地區先用得到你嘅衛星網', 'Connects this region to your satellites'], { need: 'net' }),
  pad: B(['發射台', 'Launch pad'], 'pad1', 6, .8, 4, 6, 12, 0, 1, ['擺放同發射火箭；二級先承受得到巨型火箭', 'Holds and launches rockets; giants need level 2'], { up: [300, 40], uic: 'pad2', site: 'pad', ln: 'spa' })
};
// 相鄰加成：[建築, 旁邊, 效果]
D.ADJ = [['lab', 'test', ['研究 +12%', 'Research +12%'], .12], ['off', 'dc', ['軟件收入 +10%', 'Software income +10%'], .1], ['part', 'rock', ['火箭造價 −6%', 'Rocket cost −6%'], .06], ['car', 'batt', ['車廠產能 +12%', 'Car output +12%'], .12], ['fab', 'water', ['晶片利潤 +5%', 'Chip margin +5%'], .05], ['dorm', 'gas', ['士氣 −0.5', 'Morale −0.5'], -.5]];
// ── 物資：base 基準價（百萬／單位）──
D.MAT = {
  al: { n: ['鋁鋼', 'Metals'], ic: 'm_al', p: .35 }, cf: { n: ['碳纖維', 'Carbon fibre'], ic: 'm_cf', p: 1.6 }, li: { n: ['鋰', 'Lithium'], ic: 'm_li', p: .9 }, chip: { n: ['晶片', 'Chips'], ic: 'm_chip', p: 1.3 }, fuel: { n: ['燃料', 'Fuel'], ic: 'm_fuel', p: .25 }
};
// 市場大事（年份同方向參考現實）：[開始, 結束, 物資, 倍數, 說明]
D.SHOCK = [[2004.5, 2008.5, 'al', 1.5, ['商品牛市，金屬漲價', 'Commodity boom lifts metals']], [2008.75, 2010, 'al', .65, ['金融海嘯，金屬大跌', 'Financial crisis, metals slump']], [2007.5, 2008.75, 'fuel', 1.9, ['油價急升', 'Oil price spike']], [2014.75, 2016.75, 'fuel', .6, ['油價暴跌', 'Oil price collapse']], [2016, 2018.25, 'li', 1.9, ['電動車熱潮搶鋰', 'EV rush for lithium']], [2019, 2020.75, 'li', .7, ['鋰供過於求', 'Lithium glut']], [2020.75, 2022.75, 'chip', 2.6, ['全球晶片荒', 'Global chip shortage']], [2021.5, 2023, 'li', 3.8, ['鋰價瘋漲', 'Lithium price mania']], [2022, 2023, 'fuel', 2, ['能源危機', 'Energy crisis']], [2023.75, 2025.75, 'li', .6, ['鋰價崩盤', 'Lithium price crash']], [2025.25, 2027, 'al', 1.35, ['金屬關稅戰', 'Metal tariffs']]];
// ── 引擎：isp 海平面／真空／上面級、thr 推力 kN、mass 噸（真實數據）──
D.ENG = {
  k1: { f: 'k', sl: 245, vac: 290, up: 317, thr: 340, mass: .6 }, k2: { f: 'k', sl: 267, vac: 304, up: 336, thr: 380, mass: .6 }, k3: { f: 'k', sl: 282, vac: 311, up: 348, thr: 845, mass: .47 }, hy: { f: 'h', sl: 366, vac: 452, up: 452, thr: 1860, mass: 3.2 }, m1: { f: 'm', sl: 327, vac: 350, up: 375, thr: 1814, mass: 2.08 }, m2: { f: 'm', sl: 327, vac: 350, up: 380, thr: 2452, mass: 1.53 }
};
D.FUELK = { k: 1, h: 2.3, m: 1.2 };
// ── 零部件：fam 類別、need 科技、c 研發費、T 標準季數、N 標準工程師、u 單價、f 初始隱患率、d 數據類別、sup 供應商出現年份 ──
const P = (fam, n, need, c, Tq, Nn, u, f, d, x) => Object.assign({ fam, n, need, c, T: Tq, N: Nn, u, f, d }, x);
D.FAM = { eng: ['引擎', 'Engine', 'p_eng'], hull: ['箭身', 'Hull', 'p_hull'], avi: ['航電', 'Avionics', 'p_avi'], rec: ['回收', 'Recovery', 'p_leg'], cap: ['太空艙', 'Capsule', 'p_cap'], sat: ['衛星', 'Satellite', 'p_sat'], bat: ['電池', 'Battery', 'p_bat'], mot: ['馬達', 'Motor', 'p_mot'], body: ['車身', 'Body', 'p_car2'], ada: ['車載電腦', 'Car computer', 'p_avi'], sw: ['軟件產品', 'Software', 'p_sw'], chp: ['晶片產品', 'Chip', 'm_chip'], ai: ['AI 產品', 'AI product', 'p_ai'] };
D.PART = {
  e_k1: P('eng', ['煤油引擎一型', 'Kerosene Mk 1'], 'k1', 14, 3, 15, 1.1, .3, 'P', { e: 'k1' }), e_k2: P('eng', ['煤油引擎二型', 'Kerosene Mk 2'], 'k2', 28, 4, 25, .9, .22, 'P', { e: 'k2' }), e_k3: P('eng', ['煤油引擎三型', 'Kerosene Mk 3'], 'k3', 80, 5, 50, 1, .18, 'P', { e: 'k3' }), e_hy: P('eng', ['液氫引擎', 'Hydrogen engine'], 'hy', 160, 7, 70, 14, .16, 'P', { e: 'hy' }), e_m1: P('eng', ['甲烷引擎一型', 'Methane Mk 1'], 'm1', 420, 8, 130, 2.2, .26, 'P', { e: 'm1' }), e_m2: P('eng', ['甲烷引擎三型', 'Methane Mk 3'], 'm2', 620, 8, 180, 1.2, .18, 'P', { e: 'm2' }), e_buy: P('eng', ['進口舊款引擎', 'Imported engine'], null, 0, 0, 0, 3.4, .1, 'P', { e: 'k2', sup: 2002 }),
  h_al: P('hull', ['鋁合金箭身', 'Aluminium hull'], null, 6, 2, 10, 1, .16, 'M', { mat: 'al', dry: 1.05 }), h_fsw: P('hull', ['鋁鋰焊接箭身', 'Welded Al-Li hull'], 'fsw', 26, 3, 25, .9, .1, 'M', { mat: 'al', dry: .96 }), h_cf: P('hull', ['碳纖箭身', 'Carbon fibre hull'], 'cf', 70, 5, 45, 1.7, .22, 'M', { mat: 'cf', dry: .76 }), h_ss: P('hull', ['不鏽鋼箭身', 'Stainless hull'], 'ss', 120, 5, 60, .5, .12, 'M', { mat: 'ss', dry: 1.2 }),
  a_1: P('avi', ['飛行電腦', 'Flight computer'], null, 6, 2, 10, .8, .16, 'A', { lv: 1 }), a_2: P('avi', ['三重備援航電', 'Triple-redundant avionics'], 'avi2', 30, 3, 30, 1.4, .07, 'A', { lv: 2 }), a_3: P('avi', ['抗輻射自研航電', 'In-house hardened avionics'], 'rad', 110, 5, 60, 1, .03, 'A', { lv: 3 }), a_buy: P('avi', ['供應商航電', 'Supplier avionics'], null, 0, 0, 0, 3, .06, 'A', { lv: 1, sup: 2002 }),
  r_1: P('rec', ['着陸腳同柵格翼', 'Legs and grid fins'], 'rl', 70, 4, 45, 1.6, .7, 'A', { lv: 1 }), r_2: P('rec', ['全箭回收系統', 'Full-stack recovery'], 'tps', 420, 7, 130, 6, .6, 'M', { lv: 2 }),
  c_1: P('cap', ['貨運太空艙', 'Cargo capsule'], 'cap', 45, 4, 40, 6, .08, 'A', { lv: 1 }), c_2: P('cap', ['載人太空艙', 'Crew capsule'], 'crw', 240, 7, 110, 22, .05, 'A', { lv: 2 }),
  s_1: P('sat', ['寬頻衛星', 'Broadband satellite'], 'net', 90, 4, 55, .24, .05, 'A', { lv: 1, q: 1 }), s_2: P('sat', ['雷射互聯衛星', 'Laser-linked satellite'], 'lsr', 200, 5, 90, .34, .04, 'A', { lv: 2, q: 1.6 }), s_3: P('sat', ['手機直連衛星', 'Direct-to-phone satellite'], 'cell', 380, 6, 130, .5, .04, 'A', { lv: 3, q: 2.5 }),
  b_1: P('bat', ['筆記簿電芯電池組', 'Laptop-cell pack'], 'b1', 9, 2, 15, 20, .12, 'E', { q: 1 }), b_2: P('bat', ['水冷電池組', 'Liquid-cooled pack'], 'b2', 45, 4, 40, 13, .08, 'E', { q: 1.5 }), b_3: P('bat', ['磷酸鐵鋰電池', 'LFP pack'], 'lfp', 150, 5, 70, 7, .04, 'E', { q: 1.7 }), b_4: P('bat', ['固態電池', 'Solid-state pack'], 'b4', 500, 8, 130, 8, .06, 'E', { q: 2.8 }), b_buy: P('bat', ['外購電池組', 'Bought-in pack'], null, 0, 0, 0, 26, .06, 'E', { q: .9, sup: 2003 }),
  m_1: P('mot', ['感應馬達', 'Induction motor'], 'b1', 6, 2, 10, 5, .08, 'E', { q: 1 }), m_2: P('mot', ['永磁馬達', 'Permanent-magnet motor'], 'mot2', 40, 3, 35, 3, .05, 'E', { q: 1.5 }),
  y_1: P('body', ['改裝跑車車身', 'Converted sports body'], 'b1', 5, 2, 8, 32, .05, 'M', { q: .8, seg: 1 }), y_2: P('body', ['鋁製轎車車身', 'Aluminium saloon body'], 'b2', 90, 4, 60, 15, .05, 'M', { q: 1.5, seg: 2 }), y_3: P('body', ['大眾車車身', 'Mass-market body'], 'b3', 260, 5, 100, 9, .08, 'M', { q: 1.6, seg: 3 }), y_4: P('body', ['一體壓鑄車身', 'Gigacast body'], 'cast', 340, 5, 110, 6.5, .05, 'M', { q: 1.8, seg: 3 }),
  d_1: P('ada', ['輔助駕駛電腦', 'Driver-assist computer'], 'ad1', 120, 5, 80, 1.6, .06, 'A', { q: 1.4 }), d_2: P('ada', ['自動駕駛電腦', 'Self-driving computer'], 'ad2', 600, 8, 200, 1.8, .05, 'A', { q: 3 }),
  w_1: P('sw', ['企業管理軟件', 'Business software'], 's1', 6, 2, 15, 0, 0, 'A', { g: 1 }), w_2: P('sw', ['雲端平台', 'Cloud platform'], 's2', 40, 4, 45, 0, 0, 'A', { g: 2 }), w_3: P('sw', ['工程模擬套件', 'Engineering simulation suite'], 's3', 130, 5, 90, 0, 0, 'A', { g: 3 }), w_4: P('sw', ['車隊同衛星作業系統', 'Fleet and orbit OS'], 's4', 320, 6, 140, 0, 0, 'A', { g: 4 }),
  x_1: P('chp', ['嵌入式控制晶片', 'Embedded controller'], 'h1c', 12, 3, 20, 0, 0, 'A', { g: 1 }), x_2: P('chp', ['繪圖運算晶片', 'Graphics processor'], 'h2c', 70, 4, 55, 0, 0, 'A', { g: 2 }), x_3: P('chp', ['AI 加速器', 'AI accelerator'], 'h3c', 260, 6, 120, 0, 0, 'A', { g: 3 }), x_4: P('chp', ['三維堆疊晶片', '3D-stacked chip'], 'h4c', 700, 7, 200, 0, 0, 'A', { g: 4 }),
  i_1: P('ai', ['影像識別系統', 'Vision system'], 'a1', 35, 4, 40, 0, 0, 'A', { g: 1 }), i_2: P('ai', ['大型語言模型', 'Large language model'], 'a2', 300, 6, 120, 0, 0, 'A', { g: 2 }), i_3: P('ai', ['自主代理', 'Autonomous agents'], 'a3', 900, 7, 220, 0, 0, 'A', { g: 3 })
};
D.EMPH = { std: { n: ['平衡', 'Balanced'], x: ['冇特別取捨', 'No special trade-off'] }, perf: { n: ['性能', 'Performance'], x: ['性能 +8%，隱患 +30%', '+8% performance, +30% faults'] }, cost: { n: ['低成本', 'Low cost'], x: ['單價 −25%，性能 −4%', '−25% unit cost, −4% performance'] }, safe: { n: ['可靠', 'Reliable'], x: ['隱患減半，研發慢 25%', 'Half the faults, 25% slower'] } };
// 事故說明（改編自真實事故），按零件類別
D.FAIL = {
  eng: [[['燃料管接頭生鏽', 'Corroded fuel fitting'], ['海風鹽份蝕咗接頭，漏油起火。', 'Salt air ate the fitting and fuel caught fire.']], [['引擎連環熄火', 'Engines cut out'], ['多具引擎熄火，未分離就翻滾。', 'Several engines died and it tumbled.']], [['引擎室漏甲烷', 'Methane leak'], ['漏出嘅燃料起火，失去訊號。', 'Leaking propellant burned and contact was lost.']]],
  hull: [[['氣瓶支架斷裂', 'Strut snapped'], ['支架喺低過額定負荷就斷。', 'A strut broke well below its rating.']], [['加注時氣瓶爆裂', 'Helium bottle burst'], ['加燃料期間氣瓶失效爆炸。', 'A helium bottle failed during fuelling.']], [['燃料晃動', 'Fuel slosh'], ['上面級燃料愈晃愈勁，失控。', 'Second-stage fuel sloshed until control was lost.']]],
  avi: [[['飛行時鐘錯亂', 'Flight clock error'], ['任務計時差咗幾個鐘，燒錯燃料。', 'The mission timer was hours off and burned fuel at the wrong time.']], [['分離時序太快', 'Staging too early'], ['引擎關機後仲有餘力，一級撞番二級。', 'Leftover thrust pushed stage one into stage two.']]],
  rec: [[['返航自轉', 'Spin on return'], ['自轉將燃料甩開，引擎熄火。', 'Spin flung fuel away from the engines.']], [['液壓油用盡', 'Out of hydraulic fluid'], ['着陸前失去轉向，撞落無人船。', 'Lost steering just before landing.']], [['着陸腳冇鎖實', 'Leg did not latch'], ['落到船上先跌低。', 'It landed, then tipped over.']], [['襟翼燒穿', 'Flap burned through'], ['重返時熱氣流燒穿鉸位。', 'Hot gas burned the hinge on re-entry.']]],
  int: [[['整合問題', 'Integration fault'], ['零件各自正常，砌埋一齊先出事。', 'Each part worked alone; together they failed.']]]
};
// ── 科技：b 支線、x 欄、y 行、c 研究點、g 數據要求、pre 前置 ──
const T = (b, n, x, y, c, g, pre, d, o) => Object.assign({ b, n, x, y, c, g, pre, d }, o);
D.BR = { P: ['推進', 'Propulsion'], M: ['物料製造', 'Materials'], A: ['航電太空', 'Avionics & space'], E: ['能源汽車', 'Energy & cars'], S: ['軟件', 'Software'], H: ['晶片', 'Chips'], I: ['人工智能', 'AI'] };
D.TECH = {
  k1: T('P', ['煤油引擎', 'Kerosene engine'], 0, 0, 10, {}, [], ['可開發煤油引擎一型', 'Kerosene Mk 1 engine']), k2: T('P', ['再生冷卻', 'Regenerative cooling'], 1, 0, 40, { P: 10 }, ['k1'], ['可開發煤油引擎二型', 'Kerosene Mk 2 engine']), c9: T('P', ['九引擎集群', 'Nine-engine cluster'], 2, 0, 55, { P: 18 }, ['k1'], ['一枚火箭最多裝 9 具引擎', 'Up to 9 engines per booster']), k3: T('P', ['高壓燃燒室', 'High-pressure chamber'], 3, 0, 120, { P: 40 }, ['k2'], ['可開發煤油引擎三型', 'Kerosene Mk 3 engine']), hv: T('P', ['三枚捆綁', 'Triple booster'], 4, 0, 150, { P: 60, M: 30 }, ['c9', 'k3'], ['火箭可以加兩枚助推器', 'Rockets can add two side boosters']), m1: T('P', ['全流量甲烷引擎', 'Full-flow methane'], 5, 0, 380, { P: 100 }, ['k3'], ['可開發甲烷引擎', 'Methane engine']), c33: T('P', ['33 引擎集群', '33-engine cluster'], 6, 0, 420, { P: 130, A: 80 }, ['m1', 'c9'], ['巨型火箭', 'Giant rockets']), m2: T('P', ['高壓甲烷引擎', 'High-pressure methane'], 7, 0, 560, { P: 180 }, ['m1'], ['甲烷引擎三型', 'Methane Mk 3']),
  hy: T('P', ['液氫引擎', 'Hydrogen engine'], 4, 1, 170, { P: 55 }, ['k2'], ['比衝最高，但貯箱又大又貴', 'Best efficiency, but huge costly tanks']), ion: T('P', ['離子推進', 'Ion drive'], 5, 1, 160, { P: 50, E: 40 }, ['dsp'], ['探測船快一季、更安全', 'Probes faster and safer']), ref: T('P', ['軌道加油', 'Orbital refuelling'], 7, 1, 620, { P: 150, A: 130 }, ['c33'], ['大火箭可以去月球同火星', 'Big rockets reach the Moon and Mars']),
  fsw: T('M', ['攪拌摩擦焊', 'Friction-stir welding'], 1, 2, 45, { M: 10 }, [], ['可開發鋁鋰箭身', 'Al-Li hull']), prn: T('M', ['金屬 3D 打印', 'Metal 3D printing'], 2, 2, 85, { M: 24 }, ['fsw'], ['引擎單價 −18%', 'Engines cost 18% less']), cf: T('M', ['碳纖貯箱', 'Carbon fibre tanks'], 3, 2, 110, { M: 35 }, ['fsw'], ['最輕但最貴，低溫易脫層', 'Lightest and dearest hull']), ss: T('M', ['冷軋不鏽鋼', 'Cold-rolled stainless'], 4, 2, 170, { M: 55 }, ['prn'], ['平而耐熱嘅箭身', 'Cheap, heat-proof hull']), tps: T('M', ['隔熱瓦', 'Heat shield tiles'], 6, 2, 420, { M: 110, A: 90 }, ['ss', 'rl'], ['上面級都可以回收', 'Recover the upper stage too']), rob: T('M', ['自動化產線', 'Robotic lines'], 3, 3, 130, { M: 40 }, ['prn'], ['所有工廠工人 −30%', 'All plants need 30% fewer workers']), cast: T('M', ['一體壓鑄', 'Gigacasting'], 5, 3, 300, { M: 90, E: 90 }, ['rob', 'b3'], ['可開發壓鑄車身', 'Gigacast car body']), isr: T('M', ['火星製燃料', 'Fuel from Mars ice'], 7, 3, 600, { M: 140, E: 110 }, ['ss', 'dsp'], ['載人去火星必需', 'Needed to send people to Mars']),
  tel: T('A', ['飛行遙測', 'Flight telemetry'], 0, 4, 12, {}, [], ['所有測試同飛行數據 +40%', '+40% data from tests and flights']), avi2: T('A', ['三重備援', 'Triple redundancy'], 1, 4, 55, { A: 14 }, ['tel'], ['可開發可靠航電', 'Reliable avionics']), cap: T('A', ['貨運太空艙', 'Cargo capsule'], 2, 4, 70, { A: 20 }, ['tel'], ['可開發貨運艙，接補給合約', 'Cargo capsule and station contracts']), rl: T('A', ['自主着陸', 'Autonomous landing'], 3, 4, 140, { A: 40, P: 30 }, ['c9', 'avi2'], ['可開發回收系統', 'Booster recovery']), net: T('A', ['衛星寬頻', 'Satellite internet'], 4, 4, 180, { A: 55 }, ['rl'], ['可開發寬頻衛星，起地面站', 'Broadband satellites and ground stations']), lsr: T('A', ['星間雷射', 'Laser links'], 5, 4, 300, { A: 85 }, ['net'], ['冇地面站嘅地區都收到四成', 'Regions without stations still earn 40%']), cell: T('A', ['手機直連', 'Direct to phone'], 6, 4, 420, { A: 120 }, ['lsr'], ['第三代衛星', 'Third-generation satellites']),
  dsp: T('A', ['深空探測器', 'Deep-space probes'], 4, 5, 130, { A: 40 }, ['cap'], ['可以派探測船去行星', 'Send probes to planets']), crw: T('A', ['載人太空艙', 'Crew capsule'], 5, 5, 280, { A: 80, M: 50 }, ['cap', 'rl'], ['可開發載人艙', 'Crew capsule']), qr: T('A', ['快速翻新', 'Rapid refurbishment'], 6, 5, 240, { A: 90, M: 60 }, ['rl'], ['翻新費減半，同季可以再飛', 'Half refurb cost, refly at once']),
  b1: T('E', ['鋰電池車', 'Lithium EV'], 0, 6, 10, {}, [], ['可開發電池、馬達同跑車車身', 'Battery, motor and roadster body']), mot2: T('E', ['永磁馬達', 'Magnet motors'], 1, 6, 60, { E: 12 }, ['b1'], ['更強更平嘅馬達', 'Stronger, cheaper motor']), b2: T('E', ['水冷電池', 'Liquid cooling'], 2, 6, 80, { E: 18 }, ['b1'], ['豪華轎車、電池廠', 'Saloon cars, battery plant']), b3: T('E', ['大規模量產', 'Mass production'], 3, 6, 200, { E: 50, M: 25 }, ['b2'], ['大眾車車身', 'Mass-market body']), lfp: T('E', ['磷酸鐵鋰', 'LFP cells'], 4, 6, 230, { E: 75 }, ['b2'], ['平一半嘅電池', 'Half-price battery']), b4: T('E', ['固態電池', 'Solid-state cells'], 7, 6, 600, { E: 180 }, ['lfp'], ['續航大增', 'Far longer range']),
  sol: T('E', ['高效太陽能', 'Better solar'], 2, 7, 60, { E: 10 }, [], ['太陽能發電 +60%', 'Solar output +60%']), grid: T('E', ['電網儲能', 'Grid storage'], 5, 7, 190, { E: 70 }, ['sol', 'b2'], ['電池廠每季賣儲能系統', 'Battery plants sell storage systems']), ad1: T('E', ['輔助駕駛', 'Driver assistance'], 4, 7, 210, { A: 40, E: 45 }, ['b2', 's2'], ['可開發輔助駕駛電腦', 'Driver-assist computer']), ad2: T('E', ['自動駕駛', 'Self-driving'], 7, 7, 700, { A: 150, E: 120 }, ['ad1', 'a2'], ['可開發自動駕駛', 'Self-driving computer']),
  s1: T('S', ['企業軟件', 'Business software'], 0, 8, 10, {}, [], ['可開發企業軟件', 'Business software']), s2: T('S', ['雲端架構', 'Cloud architecture'], 2, 8, 80, { A: 12 }, ['s1'], ['可開發雲端平台', 'Cloud platform']), s3: T('S', ['數碼模擬', 'Digital twins'], 4, 8, 190, { A: 35, M: 15 }, ['s2'], ['模擬套件，零件測試效果 +40%', 'Simulation suite; part tests 40% better']), s4: T('S', ['機隊作業系統', 'Fleet OS'], 6, 8, 400, { A: 100 }, ['s3'], ['管理車隊同衛星嘅系統', 'Runs fleets and satellites']),
  h1c: T('H', ['嵌入式晶片', 'Embedded chips'], 0, 9, 14, {}, [], ['可開發控制晶片', 'Controller chips']), h2c: T('H', ['繪圖晶片', 'Graphics chips'], 2, 9, 110, { A: 14 }, ['h1c'], ['繪圖晶片、晶圓廠', 'Graphics chips and fabs']), rad: T('H', ['抗輻射設計', 'Radiation hardening'], 3, 9, 150, { A: 40 }, ['h1c', 'avi2'], ['可開發最可靠嘅航電', 'The most reliable avionics']), h3c: T('H', ['AI 加速器', 'AI accelerators'], 5, 9, 340, { A: 75 }, ['h2c'], ['可開發 AI 加速器', 'AI accelerator']), h4c: T('H', ['三維封裝', '3D packaging'], 7, 9, 640, { A: 140, M: 60 }, ['h3c'], ['下一代晶片', 'Next-generation chips']),
  a1: T('I', ['深度學習', 'Deep learning'], 4, 10, 200, { A: 30 }, ['s2'], ['影像識別、數據中心', 'Vision systems and data centres'], { y0: 2010 }), a2: T('I', ['大型模型', 'Large models'], 6, 10, 480, { A: 90 }, ['a1', 'h2c'], ['可開發語言模型', 'Language models'], { y0: 2017 }), a3: T('I', ['自主代理', 'Autonomous agents'], 7, 10, 760, { A: 170 }, ['a2'], ['可開發自主代理', 'Agents'], { y0: 2022 })
};
// ── 公司方針 ──
D.DOC = {
  fast: { n: ['快速試錯', 'Fail fast'], up: ['研發快 20%，失敗唔會跌太多聲譽', 'Projects 20% faster, failures hurt less'], dn: ['新零件隱患 +25%', 'New parts have 25% more faults'] }, vert: { n: ['垂直整合', 'Vertical integration'], up: ['自家零件平 18%', 'In-house parts 18% cheaper'], dn: ['工程師出糧 +8%', 'Engineer pay +8%'] },
  out: { n: ['全球外判', 'Global outsourcing'], up: ['唔使零件廠同總裝廠都冇附加費', 'No surcharge without your own plants'], dn: ['每季關係 −1，車廠產能 −8%', 'Relations −1 a quarter, car output −8%'] }, over: { n: ['狼性加班', 'Crunch culture'], up: ['研發同研究 +22%', 'Projects and research +22%'], dn: ['士氣每季 −3', 'Morale −3 a quarter'] },
  own: { n: ['員工持股', 'Employee ownership'], up: ['士氣每季 +2.5', 'Morale +2.5 a quarter'], dn: ['你嘅持股每季少 0.15%', 'You lose 0.15% ownership a quarter'] }, open: { n: ['開放專利', 'Open patents'], up: ['科技平 10%，全球勢力慢慢升', 'Tech 10% cheaper, influence creeps up'], dn: ['晶片同軟件收入 −15%', 'Chip and software income −15%'] },
  lob: { n: ['政府路線', 'Government first'], up: ['每季關係 +1，競投勝算 +15%', 'Relations +1 a quarter, bids +15%'], dn: ['商業推廣 −20%', 'Market pushes −20%'] }, lean: { n: ['精益生產', 'Lean production'], up: ['物資用量 −15%，工人 −10%', '15% fewer materials, 10% fewer workers'], dn: ['冇存貨緩衝：缺料時停產加倍', 'No buffer: shortages hit twice as hard'] }
};
// ── 主管 ──
D.LEAD = {
  prop: { k: 'eng', n: ['推進專家', 'Propulsion lead'], x: ['所在城市嘅引擎項目快 35%', 'Engine projects in this city 35% faster'] }, mate: { k: 'eng', n: ['物料專家', 'Materials lead'], x: ['所在城市嘅箭身同車身項目快 35%', 'Hull and body projects in this city 35% faster'] }, elec: { k: 'eng', n: ['電子專家', 'Electronics lead'], x: ['所在城市嘅航電、晶片項目快 35%', 'Avionics and chip projects in this city 35% faster'] }, code: { k: 'eng', n: ['軟件專家', 'Software lead'], x: ['所在城市嘅軟件、AI 項目快 35%', 'Software and AI projects in this city 35% faster'] }, plant: { k: 'eng', n: ['廠長', 'Plant manager'], x: ['所在城市建築快一季、產能 +10%', 'Builds a quarter faster here, output +10%'] },
  mark: { k: 'sal', n: ['市場總監', 'Marketing director'], x: ['推廣效果 +30%', 'Market pushes +30%'] }, trade: { k: 'sal', n: ['採購總監', 'Trade director'], x: ['供應合約平 10%', 'Supply contracts 10% cheaper'] }, law: { k: 'sal', n: ['政府關係總監', 'Government affairs'], x: ['可以代創辦人傾政策同合約', 'Can negotiate policy and contracts for the founder'] }
};
D.NAMES = [['陳啟明', 'Kai Chen'], ['Maya Torres', 'Maya Torres'], ['佐藤遙', 'Haruka Sato'], ['Jonas Weber', 'Jonas Weber'], ['Priya Nair', 'Priya Nair'], ['Tunde Bello', 'Tunde Bello'], ['林婉儀', 'Yvonne Lam'], ['Elif Demir', 'Elif Demir'], ['Marco Ruiz', 'Marco Ruiz'], ['Ingrid Dahl', 'Ingrid Dahl'], ['周子軒', 'Leo Chau'], ['Amina Yusuf', 'Amina Yusuf'], ['Oleg Petrov', 'Oleg Petrov'], ['Grace Okoro', 'Grace Okoro'], ['黃柏堯', 'Pak Wong'], ['Lucas Silva', 'Lucas Silva']];
// ── 太空 ──
D.ORB = { leo: { n: ['低軌道', 'Low orbit'], dv: 9.25 }, iss: { n: ['太空站', 'Space station'], dv: 9.5 }, geo: { n: ['同步軌道', 'Geostationary orbit'], dv: 11.7 }, moon: { n: ['月球', 'Moon'], dv: 12.6 } };
D.BODY = {
  mer: { n: ['水星', 'Mercury'], a: .387, L0: 252.25, d: 4.09234, col: '#a89a8c', r: 5, t: 8, c: 180, find: ['極區隕石坑入面有冰，雖然日間熱到 430°C。', 'Ice hides in polar craters, though days hit 430°C.'], rp: 60, g: 'M' }, ven: { n: ['金星', 'Venus'], a: .723, L0: 181.98, d: 1.60213, col: '#e2c27a', r: 8, ph: -54, t: 2, c: 90, find: ['表面約 465°C，氣壓係地球 90 倍以上。', 'The surface is about 465°C at over 90 times Earth pressure.'], rp: 45, g: 'M' },
  mar: { n: ['火星', 'Mars'], a: 1.524, L0: 355.45, d: .52403, col: '#d2603a', r: 7, ph: 44, t: 3, c: 120, find: ['中緯度地下有大量冰！可以製燃料。', 'Lots of ice under the mid-latitudes. Fuel can be made here.'], rp: 90, g: 'A' }, cer: { n: ['穀神星', 'Ceres'], a: 2.77, L0: 160, d: .2141, col: '#8f8b84', r: 4, t: 9, c: 200, find: ['光斑係鹽，地下曾經有鹹水。', 'The bright spots are salt left by underground brine.'], rp: 90, g: 'E' }, jup: { n: ['木星冰月', "Jupiter's icy moon"], a: 5.2, L0: 34.4, d: .08309, col: '#d8a878', r: 14, t: 14, c: 350, find: ['冰層下面好可能有海洋。', 'There is very likely an ocean under the ice.'], rp: 200, g: 'A' }
};
D.JOB = {
  eo: { n: ['地球觀測衛星', 'Earth-observation satellite'], to: 'leo', t: 4, pay: 48, from: 2006, at: ['par', 'del', 'tyo', 'mos', 'dcc'] }, smc: { n: ['小型通訊衛星', 'Small telecom satellite'], to: 'geo', t: 1.6, pay: 54, from: 2006, at: ['lon', 'sin', 'nyc', 'ruh', 'tyo'] },
  sci: { n: ['科研衛星', 'Science satellite'], to: 'leo', t: .25, pay: 17, from: 2002, till: 2015, at: ['dcc', 'par', 'tyo', 'del', 'mos'] }, com: { n: ['通訊衛星', 'Telecom satellite'], to: 'geo', t: 3.5, pay: 66, from: 2008, at: ['lon', 'par', 'sin', 'nyc', 'ruh', 'tyo', 'del'] }, crs: { n: ['太空站補給', 'Station cargo'], to: 'iss', t: 5.5, pay: 133, from: 2006, at: ['dcc'], cap: 1, adv: 90 }, mil: { n: ['軍方衛星', 'Military satellite'], to: 'geo', t: 4.4, pay: 96, from: 2014, at: ['dcc', 'par', 'tyo'], rep: 45 }, crw: { n: ['載人飛行', 'Crew flight'], to: 'iss', t: 9, pay: 220, from: 2018, at: ['dcc'], cap: 2, adv: 120, rep: 50 }, big: { n: ['重型軍事載荷', 'Heavy military payload'], to: 'geo', t: 10, pay: 190, from: 2019, at: ['dcc'], rep: 50 }, hls: { n: ['登月着陸器', 'Moon lander'], to: 'moon', t: 30, pay: 2300, from: 2022, at: ['dcc'], adv: 590, once: 1, rep: 50 }
};
// ── 對手 ──
D.RIV = {
  old: { n: ['聯合重工', 'Consolidated Heavy'], col: '#6f7a86', h: 'dtw', y: 2002, w: { sign: 5, push: 2, land: 1 }, like: ['use', 'usc', 'gul', 'jpk'] }, blu: { n: ['藍鯨航天', 'Blue Whale Space'], col: '#2f62c9', h: 'sea', y: 2005, w: { sign: 2, push: 2, land: 2, sat: 3 }, like: ['usw', 'use', 'weu', 'bra'] }, sil: { n: ['矽脈科技', 'Silivein'], col: '#2c9a7a', h: 'hsc', y: 2004, w: { push: 5, land: 2 }, like: ['jpk', 'usw', 'sea', 'ind', 'chn'] }, rhn: { n: ['萊茵汽車', 'Rhein Motors'], col: '#8e4fb5', h: 'ber', y: 2009, w: { push: 5, land: 2 }, like: ['ceu', 'weu', 'nor', 'eeu', 'sou', 'saf'] }, cfg: { n: ['長風集團', 'Changfeng Group'], col: '#c79a12', h: 'sha', y: 2011, w: { push: 5, land: 3, sat: 1 }, like: ['chn', 'sea', 'ind', 'cas', 'eaf', 'gul', 'bra', 'nor', 'oce'] },
  goo: { n: ['百索', 'Querent'], col: '#4cc3d4', h: 'sfo', y: 2006, slow: 1, w: { push: 4, land: 2 }, like: ['usw', 'weu', 'ind', 'bra', 'oce'], site: 'dc' }, msf: { n: ['窗景軟件', 'Casement'], col: '#d95f93', h: 'sea', y: 2008, slow: 1, w: { push: 4, land: 2 }, like: ['use', 'ceu', 'jpk', 'can', 'sou'], site: 'off' }
};
D.ME = { n: ['蒼穹集團', 'Firmament'], col: '#d9431e' };
D.GOAL = [
  { id: 'prod', by: 2004, n: ['賺到第一筆收入', 'Earn your first income'], cash: 10 }, { id: 'orbit', by: 2010, n: ['首次入軌', 'Reach orbit'], cash: 25 }, { id: 'iss', by: 2014, n: ['補給太空站', 'Supply the space station'], cash: 60 }, { id: 'land', by: 2017, n: ['火箭回收成功', 'Land a booster'], cash: 100 }, { id: 'two', by: 2018, n: ['兩條業務線各年賺 1 億', 'Two lines each making $100M a year'], cash: 120 }, { id: 'crew', by: 2022, n: ['送人上太空', 'Fly astronauts'], cash: 250 }, { id: 'sat', by: 2024, n: ['1,500 粒衛星', '1,500 satellites'], cash: 300 }, { id: 'moon', by: 2029, n: ['登陸月球', 'Land on the Moon'], cash: 600 }, { id: 'mars', by: 2034, n: ['貨物登陸火星', 'Land cargo on Mars'], cash: 1500 }, { id: 'colony', by: 2042, n: ['人類登陸火星', 'Land people on Mars'], cash: 0 }
];
D.DEM = [[2002, .4], [2008, .8], [2010, 3], [2012, 30], [2015, 135], [2018, 500], [2020, 780], [2023, 3500], [2026, 5300], [2034, 12000]];
root.D = D;
})(typeof window === 'undefined' ? module.exports : window);
