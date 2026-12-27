// 第五版資料：國家地區、出口管制、專才、上市公司、公司關係同新聞。
// 公司名全部虛構；事件參考真實新聞但自己寫，金額同日期來源見 SOURCES.md。
(function (root) {
'use strict';
const D = root.D || require('./data.js').D;

// ── 新城市同國家 ──
const N = (n, tax, tar, evy, ev, gr) => ({ n, tax, tar, evy, ev, gr });
Object.assign(D.CTRY, { uk: N(['英國', 'United Kingdom'], .25, .1, 2011, 4, .9), tw: N(['台灣', 'Taiwan'], .2, .175, 2014, 2, 1), kr: N(['南韓', 'South Korea'], .24, .08, 2013, 5, 1.2), nl: N(['荷蘭', 'Netherlands'], .258, .1, 2012, 4, 1) });
D.CTRY.us.tax = .25; D.CTRY.cn.tax = .25; D.CTRY.jp.tax = .3; D.CTRY.de.tax = .3; D.CTRY.in.tax = .25;
const C = (n, lon, lat, r, k, x) => Object.assign({ n, lon, lat, r, k }, x), I = (L, W, T, P, H, E) => ({ L, W, T, P, H, E });
Object.assign(D.CITY, {
  gla: C(['格拉斯哥', 'Glasgow'], -4.3, 55.9, 'weu', 'ind', { ...I(1.6, .85, 150, 80, 100, 1.7), cy: 'uk' }),
  ngo: C(['名古屋', 'Nagoya'], 136.9, 35.2, 'jpk', 'ind', { ...I(2.2, .85, 190, 110, 60, 1.5), dx: -1.8 }),
  sel: C(['水原', 'Suwon'], 127, 37.3, 'jpk', 'ind', { ...I(2.2, .75, 220, 130, 45, .9), cy: 'kr', gv: 1 }),
  bri: C(['布里斯托', 'Bristol'], -2.6, 51.5, 'weu', 'ind', { ...I(2.2, .95, 150, 85, 80, 1.7), cy: 'uk', dx: -3 }),
  sap: C(['札幌', 'Sapporo'], 141.4, 43.1, 'jpk', 'ind', I(1.1, .75, 110, 100, 120, 1.4)),
  chw: C(['昌原', 'Changwon'], 128.7, 35.2, 'jpk', 'ind', { ...I(1.3, .65, 130, 120, 60, .9), cy: 'kr', dy: -1.6 }),
  ein: C(['恩荷芬', 'Eindhoven'], 5.5, 51.4, 'weu', 'ind', { ...I(2.4, 1, 190, 65, 95, 1.6), cy: 'nl', gv: 1, dx: 1.5 }),
  muc: C(['慕尼黑', 'Munich'], 11.6, 48.1, 'ceu', 'ind', I(3.2, 1.05, 210, 95, 80, 1.6)),
  xia: C(['西安', "Xi'an"], 108.9, 34.3, 'chn', 'ind', I(.9, .4, 210, 130, 35, .7)),
  tnn: C(['台南', 'Tainan'], 120.2, 23, 'chn', 'ind', { ...I(1.8, .6, 170, 130, 35, 1), cy: 'tw', dy: 1.6 }),
  hyd: C(['海得拉巴', 'Hyderabad'], 78.5, 17.4, 'ind', 'ind', I(.7, .32, 280, 75, 30, .9)),
  pek: C(['北京', 'Beijing'], 116.4, 39.9, 'chn', 'gov'),
  hkg: C(['香港', 'Hong Kong'], 114.2, 22.3, 'chn', 'fin', { f: 'ipo', dy: .8 }),
  shr: C(['斯里赫里戈達', 'Sriharikota'], 80.2, 13.7, 'ind', 'pad', { ...I(.7, .5, 0, 35, 30, .8), own: 'in', dx: 2 })
});
Object.assign(D.CITY.lon, { cy: 'uk', gv: 1 }); Object.assign(D.CITY.hsc, { cy: 'tw', gv: 1 }); D.CITY.wen.own = 'cn'; D.CITY.bai.own = 'ru';
D.CITY.tls = { n: ['圖盧茲', 'Toulouse'], lon: 1.4, lat: 43.6, r: 'weu', k: 'ind', L: 1.6, W: 1.05, T: 210, P: 130, H: 70, E: .9, dy: 1.5 }; D.CITY.sam = { n: ['薩馬拉', 'Samara'], lon: 50.1, lat: 53.2, r: 'rus', k: 'ind', L: .6, W: .42, T: 160, P: 150, H: 130, E: .5 };
D.CITY.mos.gv = 1;

// ── 九個起步國家地區：sp 該地項目速度加成，sup 真實補貼（年份起，造價或者研發費折扣）──
D.NAT = {
  us: { ci: ['lax', 'sea', 'mcg', 'dtw'], sp: { spa: .15, ai: .15, sw: .1 }, rent: ['洛杉磯貴，德州同底特律平', 'Dear in Los Angeles, cheap in Texas and Detroit'], fund: ['創投最多，政府用發射合約代替補貼', 'Deepest venture capital; government pays through launch contracts'],
    pro: ['太空同 AI 項目快 15%，只有美國公司接到美國軍方合約', 'Space and AI projects 15% faster; only US firms win US military contracts'], con: ['火箭技術唔可以去中國，先進晶片賣中國受管制', 'Rocket technology cannot go to China; advanced chips are controlled'],
    fact: [['2022 年晶片法案總額 2,800 億美元', 'CHIPS Act of 2022 totals $280B'], ['聯邦利得稅 21%，連州稅約 25%', 'Profit tax 21% federal, about 25% with state']] },
  uk: { ci: ['gla', 'bri'], sp: { ai: .12, sw: .08, chp: .05 }, rent: ['倫敦工業租金全球最高之一，格拉斯哥平好多', 'London industrial rent is among the world’s highest; Glasgow is far cheaper'], fund: ['研發退稅，倫敦易發債', 'R&D tax credit, easy bond market in London'],
    pro: ['所有研發項目平 12%，AI 項目快 12%', 'All projects cost 12% less, AI 12% faster'], con: ['冇本土大型發射場，電費貴', 'No large launch site at home, dear power'],
    fact: [['研發開支抵免 20%，專利利潤稅率 10%', 'R&D credit of 20%, patent profits taxed at 10%'], ['利得稅 25%', 'Profit tax 25%']] },
  cn: { ci: ['sha', 'xia'], sp: { car: .22, bat: .1 }, rent: ['工業租金屬全球最平一批，2025 年仲跌緊', 'Industrial rent among the lowest anywhere, still falling in 2025'], fund: ['電動車同晶片補貼最多', 'Heaviest subsidies for EVs and chips'],
    pro: ['汽車項目快 22%，車廠同電池廠平三成（2009 年起）', 'Cars 22% faster; car and battery plants 30% cheaper from 2009'], con: ['先進晶片設備買唔到，車同衛星網入唔到美國', 'Cut off from advanced chip tools; cars and satellites shut out of the US'],
    fact: [['2009 至 2023 年電動車產業支援約 2,310 億美元', 'About $231B of EV support from 2009 to 2023'], ['利得稅 25%，高新技術企業 15%', 'Profit tax 25%, 15% for high-tech firms']] },
  jp: { ci: ['ngo', 'sap'], sp: { car: .1, spa: .08, bat: .08 }, rent: ['中等偏高', 'Fairly high'], fund: ['2024 年起有太空戰略基金', 'Space Strategy Fund from 2024'],
    pro: ['零件隱患少 15%，2024 年起太空研發平三成', 'Parts have 15% fewer faults; space R&D 30% cheaper from 2024'], con: ['利得稅高，人口老化請人難', 'High profit tax and a tight, ageing workforce'],
    fact: [['太空戰略基金目標 1 萬億日圓，十年', 'Space Strategy Fund aims for ¥1 trillion over ten years'], ['晶片補助約 4 萬億日圓', 'About ¥4 trillion for chips'], ['實際利得稅約 30%', 'Effective profit tax about 30%']] },
  tw: { ci: ['hsc', 'tnn'], sp: { chp: .25 }, rent: ['科學園區地少又貴', 'Science park land is scarce and dear'], fund: ['晶片研發抵稅', 'Tax credit for chip R&D'],
    pro: ['晶片項目快 25%，晶片研發 2023 年起平 25%', 'Chips 25% faster, chip R&D 25% cheaper from 2023'], con: ['海外晶圓廠要落後本土最少一代，兩岸局勢影響股價', 'Overseas fabs must lag home by a generation; cross-strait tension moves shares'],
    fact: [['先進研發投資抵減 25%', '25% credit on advanced R&D'], ['14 納米以下製程屬國家核心技術', 'Processes under 14nm are protected core technology']] },
  kr: { ci: ['sel', 'chw'], sp: { chp: .14, bat: .15 }, rent: ['首都圈偏貴', 'Dear around the capital'], fund: ['晶片基金同大財團供應鏈', 'Chip fund and conglomerate supply chains'],
    pro: ['晶片快 14%，電池快 15%', 'Chips 14% faster, batteries 15% faster'], con: ['大公司搶人好狠，專才每季易被挖', 'Big firms poach hard: staff are easier to lose'],
    fact: [['2026 年晶片基金 11 萬億韓圜', '₩11 trillion chip fund in 2026'], ['利得稅 9% 至 24%', 'Profit tax 9% to 24%']] },
  nl: { ci: ['ein'], sp: { chp: .18, ai: .05 }, rent: ['中等偏高，工業用地唔多', 'Fairly high, with little industrial land'], fund: ['晶片重鎮基建撥款，研發工資退稅', 'State money for the chip region and wage tax relief for R&D'],
    pro: ['晶片項目快 18%，所有研發平 8%', 'Chips 18% faster, all projects cost 8% less'], con: ['電網供應緊張，本土市場細，冇發射場', 'Tight power supply, a small home market and no launch site'],
    fact: [['2024 年公布 25 億歐元投資恩荷芬晶片區', '€2.5B for the Eindhoven chip region announced in 2024'], ['研發退稅：頭 38 萬歐元 36%，初創 50%（2026）', 'R&D credit: 36% of the first €380,000, 50% for startups (2026)'], ['利得稅 25.8%', 'Profit tax 25.8%']] },
  de: { ci: ['ber', 'muc'], sp: { car: .15, bat: .05 }, rent: ['中等，2025 年升穿每平方呎 10 美元', 'Middling, above $10 per sq ft in 2025'], fund: ['歐盟晶片法案，州政府資助', 'EU Chips Act and state grants'],
    pro: ['汽車項目快 15%，車廠產能 +8%', 'Cars 15% faster, factories make 8% more'], con: ['電費同人工高，利得稅約三成', 'Dear power and labour, profit tax about 30%'],
    fact: [['歐盟晶片法案第二期目標 1,200 億歐元（2035）', 'EU Chips Act 2.0 targets €120B by 2035'], ['利得稅約 30%', 'Profit tax about 30%']] },
  in: { ci: ['blr', 'hyd'], sp: { sw: .2 }, rent: ['每平方呎每年低過 5 美元', 'Under $5 per sq ft a year'], fund: ['印度半導體計劃同太空創投基金', 'India Semiconductor Mission and a space venture fund'],
    pro: ['軟件項目快 20%，人工得美國三分一', 'Software 20% faster, wages a third of the US'], con: ['水電弱，入口車關稅高，早期創投少', 'Weak power and water, high tariffs, little early venture money'],
    fact: [['第二期晶片計劃約 150 億美元', 'Second chip programme of about $15B'], ['外資持火箭公司 49% 以內自動批准', 'Foreign stakes in launch firms up to 49% need no approval'], ['利得稅約 25%', 'Profit tax about 25%']] },
  fr: { ci: ['tls'], sp: { spa: .12, ai: .06, car: .05 }, rent: ['中等，圖盧茲比巴黎平好多', 'Middling; Toulouse is far cheaper than Paris'], fund: ['研發抵稅慷慨，歐洲太空總署主要出資國', 'Generous research credit and a main funder of ESA'],
    pro: ['太空項目快 12%，2008 年起所有研發平 15%', 'Space projects 12% faster; all R&D 15% cheaper from 2008'], con: ['人工連社保成本高，本土創投比美國細好多', 'High labour cost with social charges, far less venture money than the US'],
    fact: [['研發抵稅率 30%', 'Research tax credit of 30%'], ['約 95% 電力係低碳，2024 年淨出口電力 90 太瓦時', 'About 95% low-carbon power, with 90 TWh net exports in 2024'], ['利得稅由 33% 減到 25%', 'Profit tax cut from 33% to 25%']] },
  ru: { ci: ['sam'], sp: { spa: .18, sw: .05 }, rent: ['工業用地平', 'Cheap industrial land'], fund: ['國家訂單為主，創投好少', 'Mostly state orders, very little venture capital'],
    pro: ['太空項目快 18%，自己有拜科努爾發射場', 'Space projects 18% faster, with access to Baikonur'], con: ['2022 年起受制裁：晶片同先進設備買唔到，產品大多入唔到歐美日韓', 'Under sanctions from 2022: no advanced chips or tools, and most Western and East Asian markets closed'],
    fact: [['軟件公司 2022 年起免利得稅，2025 年起 5%', 'Software firms paid no profit tax from 2022, then 5% from 2025'], ['1957 年發射第一粒人造衛星', 'Launched the first satellite in 1957']] }
};
// 管制同外資規則：畫面用嚟解釋點解唔得
D.LAW = {
  itar: ['火箭屬軍品，美國技術同人員唔可以去呢度', 'Rockets are controlled arms: US technology and people cannot come here'],
  itarcn: ['中國籍創辦人唔可以喺美國做火箭', 'A Chinese founder cannot build rockets in the US'],
  xctl: ['非美國人喺美國做火箭，要先請出口管制主任', 'A non-US founder needs an export control officer to build rockets in the US'],
  chip: ['2022 年起，先進晶圓廠設備唔可以入中國', 'Since 2022 advanced fab tools cannot enter China'],
  aix: ['2022 年起，美國先進 AI 晶片同技術唔可以帶入呢度研發', 'Since 2022 advanced US AI chips and know-how cannot be developed here'],
  n1: ['台灣公司嘅海外晶圓廠唔可以升級到最新一代', 'Taiwanese firms cannot build the newest generation overseas'],
  mil: ['軍方合約只限本國公司', 'Military contracts go to home firms only'],
  sat: ['美國衛星唔可以用中國火箭發射', 'US satellites may not fly on Chinese rockets'],
  cfius: ['外資審查否決：涉及敏感科技', 'Blocked by foreign investment review: sensitive technology'],
  out: ['2025 年起，美國人投資中國晶片同 AI 受限', 'Since 2025 US investors are barred from Chinese chips and AI'],
  tie: ['兩國關係太差，對方唔敢簽', 'Relations between the two countries are too poor'],
  sanc: ['2022 年起，俄羅斯公司受制裁，呢項交易做唔到', 'Since 2022 sanctions on Russian firms block this'],
  dc: ['當地限制新嘅大型數據中心', 'New large data centres are restricted here'],
  itarru: ['2021 年起，俄羅斯籍創辦人唔可以喺美國做火箭', 'Since 2021 a Russian founder cannot build rockets in the US'],
  pad: ['呢個發射場只限本國公司', 'This launch site is for home firms only']
};

// ── 專才：soc 係美國勞工統計局職業編號（冇對應就空），ln 所屬行業 ──
const P = (ln, n, x, f, soc) => ({ ln, n, x, f, soc });
D.PRO = {
  aero: P('spa', ['航天工程師', 'Aerospace engineer'], ['計結構、軌道同氣動', 'Structures, orbits and airflow'], ['hull', 'cap', 'veh'], '17-2011'),
  prop: P('spa', ['推進工程師', 'Propulsion engineer'], ['設計引擎燃燒同渦輪泵', 'Combustion and turbopumps'], ['eng'], '17-2141'),
  gnc: P('spa', ['導航控制工程師', 'Guidance engineer'], ['令火箭飛得直、落得準', 'Keeps rockets straight and landings true'], ['avi', 'rec'], '17-2071'),
  mach: P('spa', ['精密機械技工', 'Precision machinist'], ['加工同焊接高壓零件', 'Machines and welds high-pressure parts'], ['eng', 'hull'], '51-4041'),
  avt: P('spa', ['航電技師', 'Avionics technician'], ['裝嵌同測試線路', 'Assembles and tests wiring'], ['avi', 'sat'], '49-2091'),
  qa: P('spa', ['品質檢查員', 'Quality inspector'], ['發射前搵出隱患', 'Finds faults before launch'], [], '51-9061'),
  miss: P('spa', ['發射總監', 'Launch director'], ['決定飛定唔飛', 'Makes the go or no-go call'], [], ''),
  cell: P('car', ['電池化學家', 'Battery chemist'], ['調配正負極同電解液', 'Works on cathodes, anodes and electrolyte'], ['bat'], '19-2031'),
  mech: P('car', ['機械工程師', 'Mechanical engineer'], ['馬達、底盤同散熱', 'Motors, chassis and cooling'], ['mot', 'body'], '17-2141'),
  ind: P('car', ['工業工程師', 'Industrial engineer'], ['令生產線唔塞車', 'Keeps the line flowing'], [], '17-2112'),
  robo: P('car', ['自動化工程師', 'Automation engineer'], ['編排機械臂', 'Programs the robot arms'], [], '17-3024'),
  styl: P('car', ['汽車設計師', 'Car designer'], ['外型決定人哋買唔買', 'Looks decide who buys'], ['body'], '27-1021'),
  safe: P('car', ['功能安全工程師', 'Safety engineer'], ['減少回收維修', 'Prevents recalls'], ['ada', 'bat'], '17-2111'),
  arch: P('sw', ['軟件架構師', 'Software architect'], ['設計成個系統', 'Designs the whole system'], ['sw'], '15-1252'),
  test: P('sw', ['軟件測試工程師', 'Software tester'], ['出街前捉蟲', 'Catches bugs before release'], ['sw', 'ada'], '15-1253'),
  sec: P('sw', ['資訊安全分析師', 'Security analyst'], ['防黑客同商業間諜', 'Stops hackers and spies'], [], '15-1212'),
  pm: P('sw', ['產品經理', 'Product manager'], ['決定做咩先有人買', 'Decides what customers will pay for'], ['sw', 'ai'], '11-2021'),
  ic: P('chp', ['晶片設計師', 'Chip designer'], ['設計電路同架構', 'Designs circuits and architecture'], ['chp', 'ada'], '17-2061'),
  proc: P('chp', ['製程工程師', 'Process engineer'], ['決定良率高低', 'Decides the yield'], ['chp'], '17-2041'),
  lith: P('chp', ['光刻設備工程師', 'Lithography engineer'], ['開動最貴嗰部機', 'Runs the dearest machine in the fab'], [], '51-9141'),
  mat: P('chp', ['材料科學家', 'Materials scientist'], ['新材料同封裝', 'New materials and packaging'], ['chp', 'hull', 'bat'], '19-2032'),
  ml: P('ai', ['機器學習研究員', 'Machine learning researcher'], ['訓練模型，全世界搶緊', 'Trains models; everyone wants one'], ['ai'], '15-1221'),
  data: P('ai', ['數據科學家', 'Data scientist'], ['由數據搵出規律', 'Finds patterns in the data'], ['ai', 'sw'], '15-2051'),
  dco: P('ai', ['數據中心工程師', 'Data centre engineer'], ['供電、散熱同網絡', 'Power, cooling and networks'], [], '15-1244'),
  anal: P('corp', ['證券分析師', 'Equity analyst'], ['買賣股票前講升跌同行家反應', 'Calls share moves and peer reactions before you trade'], [], '13-2051'),
  cfo: P('corp', ['財務總監', 'Finance chief'], ['集資多啲，上市成功率高', 'Raises more, better listing odds'], [], '11-3031'),
  law: P('corp', ['競爭法律師', 'Competition lawyer'], ['計反壟斷風險，官司少輸', 'Weighs antitrust risk and wins more cases'], [], '23-1011'),
  xc: P('corp', ['出口管制主任', 'Export control officer'], ['跨國項目唔犯法', 'Keeps cross-border work legal'], [], '13-1041'),
  hr: P('corp', ['人才總監', 'Talent chief'], ['留人同請人都易啲', 'Easier to keep and hire people'], [], '11-3121'),
  supp: P('corp', ['物流專家', 'Logistician'], ['物資平啲，港口罷工損失細', 'Cheaper materials, port strikes hurt less'], [], '13-1081'),
  gov: P('corp', ['政策顧問', 'Policy adviser'], ['預早知道政策風向', 'Sees policy changes coming'], [], '19-3094'),
  pr: P('corp', ['公關總監', 'Public relations head'], ['壞消息跌少啲聲譽', 'Bad news costs less reputation'], [], '11-2032')
};
// 每行關鍵專才：第一層起步要有，之後跟產品代數增加。冇齊就變慢同少賺，第一層全缺就開唔到項目
D.NEED = { spa: [['aero', 'prop'], ['miss', 'gnc'], ['mach', 'qa'], ['avt']], car: [['mech', 'cell'], ['ind'], ['robo', 'safe'], ['styl']], sw: [['arch'], ['test', 'pm'], ['sec'], []], chp: [['ic'], ['proc'], ['lith', 'mat'], []], ai: [['ml'], ['data', 'dco'], ['pm'], []] };
D.FAMLN = { eng: 'spa', hull: 'spa', avi: 'spa', rec: 'spa', cap: 'spa', sat: 'spa', veh: 'spa', bat: 'car', mot: 'car', body: 'car', ada: 'car', sw: 'sw', chp: 'chp', ai: 'ai' };
D.PN = [['Ada Lindqvist', '林德薇'], ['Ravi Menon', '梅農'], ['Chloe Park', '朴秀雅'], ['Ken Mori', '森健'], ['Sofia Costa', '哥斯達'], ['Omar Haddad', '哈達德'], ['Wing Tse', '謝詠'], ['Peter Novak', '諾瓦克'], ['Lena Fischer', '費雪'], ['Joon Seo', '徐俊'], ['Mei Lin', '林美'], ['Diego Paz', '帕斯'], ['Aisha Khan', '汗愛莎'], ['Tom Baker', '貝克'], ['Nora Lund', '倫德'], ['Hao Zhang', '張浩'], ['Emi Tanaka', '田中惠美'], ['Carl Dube', '杜貝'], ['Iris Cheung', '張愛麗'], ['Vera Popov', '波波娃'], ['Sam Reid', '里德'], ['Anil Gupta', '古普塔'], ['Zoe Martin', '馬田'], ['Bo Eriksen', '艾力遜'], ['Fay Leung', '梁菲'], ['Nils Berg', '貝格'], ['Kofi Mensah', '門薩'], ['Yuki Abe', '安倍雪']];

// ── 上市公司：caps [年份, 市值十億美元]，走勢參考真實公司約數 ──
D.SEC = { ai: ['AI 巨頭', 'AI giants'], chp: ['晶片', 'Chips'], sw: ['雲端軟件', 'Cloud & software'], car: ['汽車', 'Cars'], bat: ['電池物料', 'Batteries'], spa: ['太空軍工', 'Space & defence'], sat: ['衛星電訊', 'Satellite & telecom'] };
const K = (sec, cy, n, x, sh, caps, v) => ({ sec, cy, n, x, sh, caps, v: v || .09, y0: caps[0][0] });
D.STK = {
  msf: K('ai', 'us', ['窗景軟件', 'Casement'], ['辦公軟件、雲端，投資 AI 實驗室', 'Office software, cloud and a big AI lab stake'], 7.5, [[2002, 300], [2009, 180], [2014, 350], [2018, 780], [2020, 1300], [2022, 2200], [2024, 3000], [2026.75, 3600]], .06),
  goo: K('ai', 'us', ['百索', 'Querent'], ['搜尋、廣告、自研 AI 晶片', 'Search, ads and home-made AI chips'], 12, [[2004.5, 30], [2008, 180], [2009, 110], [2014, 380], [2018, 760], [2020, 950], [2022, 1700], [2024, 1900], [2026.75, 4000]], .07),
  met: K('ai', 'us', ['面譜網絡', 'Visage'], ['社交網絡，狂起數據中心', 'Social networks, building data centres at speed'], 2.5, [[2012.25, 80], [2014, 160], [2018, 480], [2021.5, 950], [2022.75, 280], [2024, 1100], [2026.75, 1600]], .1),
  app: K('ai', 'us', ['弧光電子', 'Arclight'], ['手機同自家晶片，現金最多', 'Phones and its own chips, with the most cash'], 15, [[2002, 8], [2007.5, 110], [2009, 90], [2012, 500], [2018, 880], [2020, 1300], [2022, 2700], [2024, 2900], [2026.75, 4000]], .07),
  amz: K('ai', 'us', ['大河商城', 'Estuary'], ['網購、雲端，亦有自己嘅衛星網', 'Retail and cloud, with its own satellites'], 10.5, [[2002, 5], [2009, 30], [2014, 170], [2018, 680], [2020, 950], [2021.5, 1750], [2023, 900], [2024.5, 1900], [2026.75, 2500]], .08),
  sil: K('chp', 'us', ['矽脈科技', 'Silivein'], ['繪圖同 AI 加速晶片龍頭', 'Leads in graphics and AI accelerators'], 24, [[2002, 6], [2007.5, 18], [2009, 5], [2015, 11], [2018, 145], [2020, 150], [2021.75, 700], [2022.75, 320], [2024, 1300], [2025, 3300], [2026.75, 4800]], .12),
  zen: K('chp', 'us', ['昇曜半導體', 'Zenithar'], ['處理器同 AI 晶片挑戰者', 'Challenger in processors and AI chips'], 1.6, [[2002, 3], [2006, 16], [2009, 2], [2015.5, 1.8], [2018, 11], [2020, 55], [2021.75, 170], [2022.75, 100], [2024, 260], [2025.25, 160], [2026.75, 420]], .13),
  cor: K('chp', 'us', ['英脈微處理', 'Corewell'], ['老牌處理器廠，自設晶圓廠', 'Veteran processor maker with its own fabs'], 4.3, [[2002, 200], [2009, 75], [2015, 160], [2020, 260], [2022, 200], [2024, 190], [2025, 90], [2026.75, 260]], .09),
  bnd: K('chp', 'us', ['通頻科技', 'Bandwave'], ['手機通訊晶片同專利', 'Phone modems and patents'], 1.1, [[2002, 35], [2009, 60], [2014, 125], [2018, 90], [2021.75, 200], [2024, 165], [2026.75, 190]], .09),
  brl: K('chp', 'us', ['博匯芯片', 'Broadloom'], ['網絡晶片同代客設計 AI 晶片', 'Network chips and custom AI silicon'], 4.7, [[2009.5, 4], [2014, 13], [2018, 105], [2021.75, 260], [2024, 550], [2026.75, 1700]], .09),
  pek: K('chp', 'tw', ['群峰代工', 'Highpeak Foundry'], ['全球最大晶圓代工', 'The world’s largest contract chip maker'], 5.2, [[2002, 45], [2009, 40], [2014, 90], [2018, 220], [2021, 620], [2022.75, 380], [2024, 560], [2026.75, 1500]], .08),
  lum: K('chp', 'nl', ['極光光刻', 'Lumen Lithography'], ['獨家生產最先進光刻機', 'Sole maker of the most advanced lithography tools'], .4, [[2002, 8], [2009, 8], [2014, 40], [2018, 85], [2021.75, 330], [2024, 300], [2026.75, 420]], .09),
  trs: K('chp', 'uk', ['簡令架構', 'Terseset'], ['授權處理器架構俾全行', 'Licenses processor designs to the whole industry'], 1.05, [[2023.5, 55], [2024.5, 150], [2026.75, 150]], .13),
  mem: K('chp', 'us', ['美憶儲存', 'Memora'], ['記憶體晶片', 'Memory chips'], 1.1, [[2002, 13], [2009, 2], [2014, 25], [2018, 50], [2021, 90], [2023, 60], [2026.75, 400]], .13),
  han: K('chp', 'kr', ['漢江電子', 'Hangang Electronics'], ['記憶體、手機同代工', 'Memory, phones and foundry'], 6.7, [[2002, 40], [2009, 55], [2014, 190], [2018, 300], [2021, 480], [2024, 370], [2026.75, 700]], .08),
  buk: K('chp', 'kr', ['北岳記憶', 'Bukak Memory'], ['AI 用高頻寬記憶體龍頭', 'Leads in high-bandwidth memory for AI'], .7, [[2002, 1], [2009, 4], [2014, 26], [2018, 50], [2021, 85], [2023, 45], [2026.75, 380]], .12),
  shj: K('chp', 'cn', ['申江晶圓', 'Shenjiang Foundry'], ['中國最大代工廠', 'China’s largest foundry'], 7.9, [[2004.25, 6], [2009, 1], [2014, 3], [2018, 7], [2020.5, 28], [2022.75, 16], [2026.75, 70]], .12),
  del: K('sw', 'us', ['神諭數據', 'Delphic Data'], ['資料庫公司，借錢起 AI 雲', 'Database firm borrowing to build AI clouds'], 2.8, [[2002, 70], [2009, 85], [2014, 180], [2018, 190], [2022, 230], [2024, 330], [2025.75, 800], [2026.75, 600]], .09),
  brg: K('sw', 'us', ['橋絡通訊', 'Bridgeline'], ['網絡設備同資安', 'Network gear and security'], 4, [[2002, 125], [2007.5, 180], [2009, 95], [2014, 120], [2018, 200], [2024, 205], [2026.75, 310]], .07),
  sof: K('sw', 'jp', ['軟橋資本', 'Softbridge Capital'], ['大額押注科技初創同 AI', 'Huge bets on startups and AI'], 1.45, [[2002, 4], [2009, 14], [2014, 95], [2018, 85], [2021, 170], [2023, 60], [2026.75, 200]], .12),
  see: K('sw', 'us', ['晶瞳分析', 'Seerstone'], ['政府同軍方數據分析', 'Data analysis for governments and armies'], 2.3, [[2020.75, 17], [2021.25, 45], [2023, 14], [2024.75, 150], [2026.75, 380]], .15),
  wan: K('sw', 'cn', ['萬商雲', 'Wanshang Cloud'], ['中國電商同雲端', 'Chinese retail and cloud'], 2.5, [[2014.75, 260], [2018, 480], [2020.75, 800], [2022.75, 180], [2024, 190], [2026.75, 380]], .11),
  npg: K('sw', 'cn', ['南鵬網絡', 'Nanpeng Interactive'], ['遊戲、通訊同 AI 模型', 'Games, messaging and AI models'], 9.3, [[2004.5, 1], [2009, 12], [2014, 130], [2018, 500], [2021, 850], [2022.75, 280], [2026.75, 680]], .1),
  mei: K('car', 'jp', ['名城汽車', 'Meijo Motor'], ['混能車龍頭，最穩陣', 'Hybrid leader, steadiest carmaker'], 1.35, [[2002, 95], [2007, 230], [2009, 110], [2014, 200], [2018, 190], [2022, 260], [2024, 310], [2026.75, 290]], .06),
  rhn: K('car', 'de', ['萊茵汽車', 'Rhein Motors'], ['歐洲最大車廠，轉型電動', 'Europe’s largest carmaker, going electric'], .5, [[2002, 18], [2009, 70], [2014, 125], [2016, 65], [2021.25, 150], [2024, 65], [2026.75, 60]], .08),
  uni: K('car', 'us', ['大聯汽車', 'Union Motors'], ['美國傳統車廠', 'Traditional American carmaker'], 1, [[2010.75, 50], [2014, 58], [2018, 60], [2022, 90], [2024, 45], [2026.75, 70]], .09),
  rou: K('car', 'us', ['河口汽車', 'Rouge Motors'], ['皮卡皇者，向中國電池廠買授權', 'Pickup king that licenses Chinese batteries'], 4, [[2002, 28], [2008.75, 5], [2011, 60], [2018, 47], [2020.25, 20], [2022, 95], [2024, 48], [2026.75, 50]], .09),
  cfg: K('car', 'cn', ['長風集團', 'Changfeng Group'], ['電動車連自家電池', 'EVs with in-house batteries'], 3, [[2002.5, 1], [2009, 12], [2014, 20], [2018, 25], [2020.5, 35], [2022.25, 130], [2024, 80], [2026.75, 125]], .11),
  opn: K('car', 'us', ['曠野電動', 'Openrange EV'], ['電動皮卡初創，仲蝕緊', 'Electric truck startup, still losing money'], 1.1, [[2021.75, 100], [2022.75, 17], [2024, 14], [2026.75, 18]], .16),
  pen: K('car', 'cn', ['鵬翼汽車', 'Pengyi Auto'], ['智能電動車同飛行車', 'Smart EVs and flying cars'], .95, [[2020.5, 15], [2021, 38], [2022.75, 7], [2024, 11], [2026.75, 18]], .15),
  nin: K('bat', 'cn', ['寧江電池', 'Ningjiang Cells'], ['全球最大車用電池廠', 'World’s largest car battery maker'], 4.4, [[2018.25, 20], [2020, 35], [2021.75, 230], [2024, 95], [2026.75, 230]], .1),
  whi: K('bat', 'us', ['白岩鋰業', 'Whiterock Lithium'], ['鋰礦同化工', 'Lithium mines and chemicals'], .118, [[2002, 1], [2011, 5], [2017.75, 15], [2020.25, 7], [2022.75, 32], [2025, 9], [2026.75, 17]], .14),
  old: K('spa', 'us', ['聯合重工', 'Consolidated Heavy'], ['民航機、衛星同一次性火箭', 'Airliners, satellites and expendable rockets'], .6, [[2002, 36], [2007.5, 78], [2009, 30], [2014, 98], [2019, 240], [2020.25, 85], [2022, 120], [2024.75, 95], [2026.75, 165]], .09),
  aeg: K('spa', 'us', ['星盾防務', 'Aegis Point'], ['軍用衛星同導彈', 'Military satellites and missiles'], .24, [[2002, 21], [2009, 32], [2014, 47], [2018, 95], [2022, 110], [2026.75, 125]], .06),
  eur: K('spa', 'fr', ['歐翼航天', 'Europa Wing'], ['歐洲飛機、衛星同火箭', 'European aircraft, satellites and rockets'], .79, [[2002, 11], [2009, 12], [2014, 58], [2018, 85], [2020.25, 45], [2022, 95], [2026.75, 175]], .08),
  mih: K('spa', 'jp', ['三原重工', 'Mihara Heavy'], ['日本火箭同軍工', 'Japan’s rockets and defence'], 3.3, [[2002, 9], [2009, 11], [2014, 21], [2018, 12], [2022, 9], [2024, 30], [2026.75, 85]], .08),
  qui: K('spa', 'us', ['羽翎火箭', 'Quill Rocket'], ['小型火箭同衛星部件，追趕緊', 'Small rockets and satellite parts, catching up'], .55, [[2021.5, 5], [2022.75, 2], [2024, 2.5], [2025, 12], [2026.75, 40]], .16),
  sky: K('sat', 'us', ['直訊衛星', 'Skybar Mobile'], ['手機直連衛星', 'Satellites that reach ordinary phones'], .36, [[2021.25, 2], [2024, .8], [2025, 7], [2026.75, 25]], .17),
  cer: K('sat', 'us', ['櫻紅電訊', 'Cerise Mobile'], ['流動網絡，同衛星公司夾', 'Mobile network that teams up with satellites'], 1.13, [[2013.25, 14], [2018, 52], [2020.5, 130], [2024, 185], [2026.75, 235]], .06),
  ring: K('sat', 'us', ['環極通訊', 'Polar Ring'], ['全球衛星電話', 'Satellite phones for the whole globe'], .11, [[2009.75, .6], [2014, .6], [2018, 1.3], [2021, 5], [2024, 5], [2025.75, 2], [2026.75, 6]], .12),
  // 第十一版加嘅十間。只可以加喺尾
  tsa: K('car', 'us', 0, ['電動車、儲電同機械人', 'Electric cars, storage and robots'], 3.95, [[2010.5, 2], [2012, 3], [2013, 3.9], [2014, 18.5], [2016, 31], [2018, 52], [2019.25, 45], [2020, 76], [2020.5, 250], [2021, 670], [2021.75, 1050], [2022.75, 390], [2023.75, 790], [2024.25, 550], [2024.75, 1300], [2025.25, 900], [2026, 1580], [2026.75, 1555]], .14),
  spx: K('spa', 'us', 0, ['可重用火箭同全球衛星網', 'Reusable rockets and a global satellite network'], 13.6, [[2026.25, 1770], [2026.75, 2100]], .12),
  bai: K('ai', 'cn', 0, ['中文搜尋、AI 模型同無人的士', 'Chinese search, AI models and robotaxis'], .34, [[2005.5, 2], [2007.75, 13], [2009, 4.5], [2010, 14], [2011, 34], [2014.75, 80], [2017.75, 81], [2020, 44], [2021, 74], [2023, 40], [2025, 30], [2026, 43], [2026.75, 22]], .12),
  xia: K('car', 'cn', 0, ['手機、家電，2024 年開始賣電動車', 'Phones and appliances, and electric cars since 2024'], 26, [[2018.5, 50], [2020, 33], [2021, 107], [2022.75, 36], [2024, 51], [2025, 109], [2026, 133], [2026.75, 81]], .12),
  fox: K('ai', 'tw', 0, ['全球最大電子代工，砌手機同 AI 伺服器', 'The largest contract assembler, from phones to AI servers'], 14, [[2002, 8], [2006, 23], [2008, 38], [2009, 14], [2010, 40], [2014, 35], [2018, 55], [2019, 32], [2024, 47], [2025, 79], [2026, 100], [2026.75, 96]], .08),
  sny: K('chp', 'jp', 0, ['影像感測晶片、遊戲機同音樂', 'Image sensor chips, game consoles and music'], 6, [[2002, 41], [2003, 38], [2008, 54], [2009, 24.5], [2010, 29], [2011, 36], [2013, 11], [2015, 24], [2018, 57], [2020, 83], [2022, 156], [2023, 96], [2025, 130], [2026.75, 154]], .08),
  hyu: K('car', 'kr', 0, ['電動車、氫能同機械人', 'Electric cars, hydrogen and robots'], .26, [[2002, 5], [2008, 21], [2009, 8.6], [2010, 28], [2014, 60], [2016, 32], [2020, 25], [2022, 40], [2023, 28], [2025, 36], [2026.75, 64]], .09),
  ren: K('car', 'fr', 0, ['法國車廠，最早大批賣電動車', 'French carmaker, early to sell electric cars in volume'], .296, [[2002, 12], [2004, 20], [2008, 40], [2009, 7.4], [2014, 23.5], [2018, 29], [2020, 14], [2023, 9.7], [2025, 14], [2026.75, 9]], .1),
  sap: K('sw', 'de', 0, ['全球大企業用嘅管理軟件', 'The software big firms run on'], 1.23, [[2002, 40], [2003, 24], [2004, 52], [2009, 43], [2012, 63], [2018, 134], [2020, 161], [2023, 121], [2025, 292], [2026.75, 237]], .07),
  vir: K('spa', 'us', 0, ['載遊客去太空邊緣', 'Flies tourists to the edge of space'], .08, [[2019.75, 2], [2021, 5.6], [2022, 3.4], [2023, .95], [2025, .18], [2026.75, .17]], .18)
};
// 未上市但已經做緊生意嘅年份（計市場佔有率用）
D.STK.tsa.op = 2008; D.STK.spx.op = 2008.5;
D.CTRY.nl = N(['荷蘭', 'Netherlands'], .258, .1, 2013, 4, .9);
// 公司關係：[供應者, 客戶]、[競爭者]、[有股權或者長期合作]
D.SUPL = [['pek', 'sil'], ['pek', 'zen'], ['pek', 'app'], ['nin', 'tsa'], ['sny', 'app'], ['fox', 'app'], ['sil', 'fox'], ['sil', 'bai'], ['bnd', 'xia'], ['whi', 'tsa'], ['pek', 'bnd'], ['pek', 'brl'], ['lum', 'pek'], ['lum', 'cor'], ['lum', 'han'], ['lum', 'shj'], ['buk', 'sil'], ['mem', 'sil'], ['han', 'zen'], ['sil', 'msf'], ['sil', 'met'], ['sil', 'goo'], ['sil', 'amz'], ['sil', 'del'], ['zen', 'msf'], ['zen', 'met'], ['brl', 'goo'], ['trs', 'app'], ['trs', 'bnd'], ['trs', 'sil'], ['trs', 'han'], ['nin', 'rou'], ['nin', 'pen'], ['nin', 'mei'], ['whi', 'nin'], ['whi', 'cfg'], ['han', 'app'], ['old', 'aeg'], ['eur', 'ring'], ['brg', 'cer'], ['bnd', 'app']];
D.COMP = [['sil', 'zen'], ['sil', 'cor'], ['zen', 'cor'], ['pek', 'cor'], ['pek', 'han'], ['pek', 'shj'], ['mem', 'buk'], ['mem', 'han'], ['msf', 'goo'], ['msf', 'amz'], ['goo', 'met'], ['app', 'goo'], ['app', 'han'], ['cfg', 'rhn'], ['cfg', 'mei'], ['uni', 'rou'], ['opn', 'rou'], ['pen', 'cfg'], ['tsa', 'cfg'], ['tsa', 'uni'], ['tsa', 'rhn'], ['spx', 'old'], ['spx', 'eur'], ['spx', 'qui'], ['bai', 'goo'], ['bai', 'wan'], ['xia', 'app'], ['xia', 'tsa'], ['hyu', 'mei'], ['ren', 'rhn'], ['sap', 'del'], ['sny', 'han'], ['old', 'eur'], ['old', 'qui'], ['sky', 'ring'], ['del', 'amz'], ['wan', 'npg'], ['brl', 'bnd']];

// ── 新聞：t 標題、b 內文、c 公司衝擊、s 行業衝擊、k 國家衝擊、g 中美緊張變化、a 結盟、x 斷盟。{id} 會換成公司名 ──
D.NEWS = [
  [2002.5, ['科網股跌到見底', 'Dot-com slump finds a floor'], ['投資者重新計真實盈利，初創集資最難嘅日子未過。', 'Investors go back to counting profits. Startups still struggle to raise money.'], { s: { sw: -.08, chp: -.08 } }],
  [2004.75, ['私人太空船兩度飛到太空邊緣，奪千萬獎金', 'Private craft reaches the edge of space twice and wins $10M prize'], ['第一次有唔靠政府嘅載人飛行，傳統航天公司開始緊張。', 'It is the first crewed flight without a government. Old contractors take note.'], { s: { spa: .04 } }],
  [2006.5, ['美國太空機構出錢請私人公司送貨上太空站', 'US space agency will pay private firms to supply the station'], ['按里程碑付款，做到先收錢。{old} 一向食正嘅成本加成合約受威脅。', 'Payment comes by milestone. The cost-plus contracts {old} lives on are under threat.'], { c: { old: -.05 } }],
  [2007.5, ['{app} 推出觸控手機', '{app} launches a touch phone'], ['手機變電腦，{bnd} 嘅晶片需求大升。', 'Phones become computers, lifting demand for {bnd} chips.'], { c: { app: .16, bnd: .06, pek: .05 } }],
  [2008.75, ['投資銀行倒閉，全球股市急跌', 'Investment bank collapses, markets plunge'], ['信貸凍結，創投縮手，車廠求政府救命。', 'Credit freezes, venture money vanishes and carmakers beg for rescue.'], { all: -.2, c: { rou: -.15 } }],
  [2009.25, ['德國車廠入股{tsa}', 'German carmaker buys into {tsa}'], ['傳統大廠用現金換電池經驗，初創換到生存時間。', 'The giant swaps cash for battery know-how. The startup buys time.'], { s: { car: .05 } }],
  [2010.25, ['{mei} 五千萬美元入股 {tsa}', '{mei} puts $50M into {tsa}'], ['仲將閒置車廠平賣俾對方，兩邊一齊開發電動越野車。', 'It also sells an idle plant cheaply, and the two will develop an electric SUV.'], { c: { mei: .03, tsa: .1 } }],
  [2010.75, ['中日爭拗，稀土出口受阻', 'China–Japan dispute disrupts rare earths'], ['馬達磁石價格急升，車廠先發現供應鏈有幾脆弱。', 'Magnet prices jump and carmakers discover how fragile supply is.'], { k: { jp: -.05 }, g: 5, s: { car: -.03 } }],
  [2011.25, ['日本大地震，晶片同汽車零件停產', 'Earthquake in Japan halts chips and car parts'], ['{mei} 多條生產線停工，全球車廠搶零件。', '{mei} stops several lines and carmakers everywhere scramble for parts.'], { k: { jp: -.1 }, c: { mei: -.08 } }],
  [2012.5, ['{spx} 太空艙首次對接太空站', '{spx} capsule docks with the space station'], ['商業航天證明到可以做，傳統公司合約前景轉淡。', 'Commercial spaceflight has proved itself, and old contracts look less safe.'], { c: { old: -.04, spx: .1 } }],
  [2014, ['{goo} 收購英國 AI 實驗室', '{goo} buys a British AI lab'], ['幾十個研究員賣到幾億美元，AI 人才爭奪戰開始。', 'A few dozen researchers sell for hundreds of millions. The talent war has begun.'], { c: { goo: .04 }, s: { ai: .02 } }],
  [2014.5, ['俄烏衝突升級，西方制裁俄羅斯', 'West sanctions Russia over Ukraine'], ['{old} 嘅火箭用俄製引擎，國會要求盡快換走。', '{old} rockets use Russian engines and Congress wants them replaced.'], { c: { old: -.05 } }],
  [2015.25, ['中國公布製造業十年計劃', 'China unveils a ten-year manufacturing plan'], ['重點包括晶片、電動車同航天，補貼會跟住嚟。', 'Chips, EVs and space lead the list, with subsidies to follow.'], { c: { shj: .1, cfg: .08 }, g: 6 }],
  [2015.75, ['{rhn} 承認柴油車排放造假', '{rhn} admits cheating diesel tests'], ['罰款同回收費用以百億計，反而逼佢加速轉電動。', 'Fines and recalls will run to tens of billions, and push it towards EVs.'], { c: { rhn: -.28, mei: .03, cfg: .04 } }],
  [2016, ['{goo} 嘅 AI 擊敗圍棋世界冠軍', '{goo} AI beats a Go world champion'], ['市場重新計算 AI 晶片需求，{sil} 成交大增。', 'Markets rethink demand for AI chips and {sil} trades heavily.'], { c: { goo: .06, sil: .16 } }],
  [2016.5, ['{sof} 320 億美元買起手機晶片架構公司', '{sof} pays $32B for a phone chip designer'], ['押注所有嘢都會連網，負債亦跟住急升。', 'It bets that everything will go online. Its debt climbs too.'], { c: { sof: -.07 } }],
  [2018, ['美國政府否決 {brl} 收購 {bnd}', 'US government blocks {brl} from buying {bnd}'], ['1,170 億美元交易以國家安全為由叫停。外資買晶片公司有條紅線。', 'The $117B bid dies on national security grounds. There is a red line around chips.'], { c: { bnd: -.12, brl: -.04 }, g: 8 }],
  [2018.25, ['中國取消新能源車外資上限', 'China lifts the foreign cap on EV makers'], ['外國公司可以獨資起電動車廠，唔使再同本地夾份。', 'Foreign firms can own EV plants outright, without a local partner.'], { s: { car: .02 } }],
  [2018.5, ['中美互徵關稅，{bnd} 併購亦告吹', 'US and China trade tariffs; {bnd} deal dies'], ['中方遲遲唔批，440 億美元收購過期作廢。商業交易變成談判籌碼。', 'Beijing never approved the $44B purchase. Deals have become bargaining chips.'], { c: { bnd: -.03, shj: -.08 }, k: { cn: -.06 }, g: 14 }],
  [2019, ['{old} 新客機全球停飛', '{old} airliner grounded worldwide'], ['兩宗空難後監管機構出手，賠償同停產拖足兩年。', 'Regulators act after two crashes. Costs will run for years.'], { c: { old: -.16, eur: .07 } }],
  [2019.25, ['美國將中國通訊設備商列入黑名單', 'US blacklists a Chinese telecom giant'], ['{bnd} 同 {pek} 都要計清楚邊啲生意做唔到。', '{bnd} and {pek} must work out which sales are now illegal.'], { c: { bnd: -.08, pek: -.04, shj: .06 }, g: 14 }],
  [2020, ['疫情爆發，工廠停工', 'Pandemic shuts factories'], ['航空需求崩潰，雲端同遙距工作反而大升。', 'Air travel collapses while cloud and remote work soar.'], { all: -.12, c: { old: -.25, eur: -.2, msf: .08, amz: .12 } }],
  [2020.5, ['{sil} 出價 400 億買 {sof} 旗下晶片架構', '{sil} bids $40B for the chip designs owned by {sof}'], ['全行客戶即刻反對：對手點可以做埋我嘅供應商？', 'Customers object at once. Who wants a rival as their supplier?'], { c: { sil: .06, sof: .07, bnd: -.04 } }],
  [2020.75, ['{zen} 350 億美元收購可編程晶片廠', '{zen} buys a programmable chip maker for $35B'], ['審批過到關，因為兩間公司重疊少。', 'Regulators let it pass because the two barely overlap.'], { c: { zen: .05, cor: -.03 } }],
  [2021, ['晶片荒拖停全球車廠', 'Chip shortage stalls carmakers'], ['疫情時車廠取消咗訂單，而家排喺隊尾。', 'They cancelled orders in the pandemic and now queue at the back.'], { s: { car: -.07 }, c: { pek: .08 } }],
  [2022, ['{sil} 放棄收購晶片架構公司', '{sil} drops its chip design takeover'], ['美國監管機構入稟，英國同歐盟都有保留。買供應全行嘅公司，壟斷風險最高。', 'US regulators sued and Britain and the EU had doubts. Buying the firm that supplies everyone carries the highest antitrust risk.'], { c: { sil: -.05, sof: -.08, bnd: .03 } }],
  [2022.0001, ['俄烏開戰，俄羅斯火箭退出西方市場', 'War in Ukraine removes Russian rockets from the market'], ['衛星公司急搵新火箭，軍方亦爭住訂衛星網。', 'Satellite firms hunt for new launches and armies want satellite links.'], { s: { spa: .08, car: -.04 }, c: { aeg: .06 } }],
  [2022.25, ['{amz} 一口氣訂 83 次發射起衛星網', '{amz} books 83 launches for its satellites'], ['史上最大商業發射訂單，{old} 同 {eur} 都分到。', 'It is the largest commercial launch order ever, shared by {old} and {eur}.'], { c: { old: .05, eur: .04 }, a: [['amz', 'old'], ['amz', 'eur']] }],
  [2022.5, ['美國通過晶片法案', 'US passes its CHIPS Act'], ['起晶圓廠有補貼，但攞咗錢十年內唔可以喺中國擴先進產能。', 'Fabs get subsidies, but recipients may not expand advanced capacity in China for ten years.'], { c: { cor: .06, mem: .05 }, g: 6 }],
  [2022.75, ['美國封鎖先進晶片同設備輸華', 'US bars advanced chips and tools from China'], ['{sil} 最強型號唔賣得，{shj} 買唔到新設備，{lum} 都受影響。', 'The best {sil} chips are off limits, {shj} cannot buy new tools and {lum} feels it too.'], { c: { sil: -.08, shj: -.16, lum: -.06, wan: -.06 }, g: 14 }],
  [2023, ['{msf} 百億美元加碼 AI 聊天機械人', '{msf} puts another $10B into its chatbot partner'], ['對話式 AI 兩個月吸到一億用戶，{goo} 內部響警報。', 'The chatbot won 100 million users in two months and {goo} sounds the alarm.'], { c: { msf: .08, goo: -.05, sil: .14 } }],
  [2023.25, ['{sil} 收入指引嚇親華爾街', '{sil} forecast stuns Wall Street'], ['數據中心需求遠超估計，供應商 {pek} 同 {buk} 跟升。', 'Data centre demand is far above estimates and suppliers {pek} and {buk} rise too.'], { c: { sil: .2, pek: .07, buk: .12, cor: -.04 } }],
  [2023.5, ['{rhn} 七億美元入股 {pen}', '{rhn} buys into {pen} for $700M'], ['歐洲大廠倒轉向中國初創學軟件，持股約 5%。', 'A European giant now learns software from a Chinese startup, taking about 5%.'], { c: { pen: .2, rhn: .02 }, a: [['rhn', 'pen']] }],
  [2023.75, ['美國收緊晶片令，連降級版都唔賣得', 'US tightens chip rules to catch cut-down models'], ['中國亦開始管制鎵同鍺出口，互相出招。', 'China answers with limits on gallium and germanium.'], { c: { sil: -.05, shj: -.05 }, g: 6 }],
  [2024, ['{app} 放棄造車', '{app} scraps its car'], ['十年項目收場，部分團隊轉去做 AI。', 'A ten-year project ends and part of the team moves to AI.'], { c: { app: .01 } }],
  [2024.25, ['美國對中國電動車加關稅到 100%', 'US lifts tariff on Chinese EVs to 100%'], ['{cfg} 話本來就冇打算入美國，轉攻歐洲同東南亞。', '{cfg} says it never planned to sell there and turns to Europe and Southeast Asia.'], { c: { cfg: -.04, nin: -.05 }, g: 8 }],
  [2024.5, ['{rhn} 50 億美元夥 {opn} 做軟件', '{rhn} commits $5B to a software venture with {opn}'], ['一個有錢冇軟件，一個有軟件冇錢。', 'One has money but no software. The other is the reverse.'], { c: { opn: .3, rhn: -.02 }, a: [['rhn', 'opn']] }],
  [2024.75, ['歐盟向中國製電動車加徵關稅', 'EU adds duties on Chinese-made EVs'], ['稅率因公司而異，車廠爭住喺匈牙利同土耳其起廠。', 'Rates vary by firm, and makers rush to build in Hungary and Türkiye.'], { c: { cfg: -.05, rhn: -.02 } }],
  [2025, ['平價中國 AI 模型震散晶片股', 'Cheap Chinese AI model shakes chip shares'], ['如果訓練可以咁平，仲使唔使買咁多晶片？{sil} 創單日最大市值蒸發。', 'If training is this cheap, who needs so many chips? {sil} suffers a record one-day loss.'], { c: { sil: -.13, brl: -.1, buk: -.07, wan: .12, npg: .06 } }],
  [2025.0001, ['美國禁用中國聯網車軟件', 'US bans Chinese software in connected cars'], ['2027 年款開始，中國控制嘅車廠喺美國賣唔到聯網車。', 'From model year 2027, Chinese-controlled makers cannot sell connected cars in America.'], { c: { cfg: -.03, pen: -.04 }, g: 4 }],
  [2025.25, ['全球關稅戰，{sil} 中國特供晶片要領牌', 'Tariff war; {sil} chips for China need licences'], ['市場大上大落，之後中美講和九十日。', 'Markets lurch before Washington and Beijing agree a 90-day pause.'], { all: -.05, c: { sil: -.06, zen: -.05 }, g: 10 }],
  [2025.5, ['美國政府變成 {cor} 一成股東', 'US government becomes a 10% owner of {cor}'], ['補貼變股份，{sof} 亦入股二十億美元。', 'Grants turn into shares and {sof} adds $2B.'], { c: { cor: .18 }, a: [['sof', 'cor']] }],
  [2025.75, ['{sil} 五十億美元入股舊對手 {cor}', '{sil} invests $5B in old rival {cor}'], ['兩間會一齊開發電腦同數據中心晶片，{zen} 股價受壓。', 'The two will design PC and data centre chips together. {zen} comes under pressure.'], { c: { cor: .2, sil: .03, zen: -.04 }, a: [['sil', 'cor']] }],
  [2025.7501, ['{zen} 用認股權換 AI 實驗室大單', '{zen} trades share warrants for a giant AI order'], ['客戶買得多晶片就攞到最多一成股份。有人叫雙贏，有人叫左手交右手。', 'The more it buys, the more shares it gets, up to about 10%. Some call it clever, others circular.'], { c: { zen: .24, sil: -.02 } }],
  [2026, ['美國放寬部分 AI 晶片輸華', 'US loosens some AI chip sales to China'], ['次一級型號逐單審批，數量有上限，最頂級照禁。', 'Second-tier models are judged case by case with a cap. The best stay banned.'], { c: { sil: .05, zen: .03, shj: -.04 }, g: -8 }],
  [2026.25, ['{amz} 116 億美元收購衛星電話公司', '{amz} buys a satellite phone firm for $11.6B'], ['目標係頻譜，手機直連衛星市場開始埋身肉搏。', 'It wants the airwaves. The fight over phones that talk to satellites gets close.'], { c: { sky: -.08, ring: .12, amz: -.01 } }],
  [2026.5, ['{zen} 五十億入股另一間 AI 實驗室', '{zen} puts $5B into another AI lab'], ['晶片商投資客戶，客戶再用錢買晶片，審計師開始問問題。', 'Chip makers fund customers who then buy chips. Auditors start asking questions.'], { c: { zen: .05 } }],
  [2026.75, ['{qui} 完成 80 億美元收購 {ring}', '{qui} completes $8B purchase of {ring}'], ['有火箭又有頻譜，追趕龍頭嘅決心寫晒出嚟。', 'With rockets and airwaves in one house, it is serious about the chase.'], { c: { qui: .06, ring: .08 }, a: [['qui', 'ring']] }],
  [2026.7501, ['中美貿易休戰延長，國會同時通過晶片禁令', 'US–China truce extended as Congress passes a chip ban'], ['稀土恢復供應，但最頂級 AI 晶片十八個月內唔准鬆綁。', 'Rare earths flow again, but the best AI chips cannot be freed for 18 months.'], { s: { car: .02 }, c: { sil: -.02 }, g: -5 }]
];
// 2027 年之後嘅隨機新聞：r 需要咩公司
D.GEN = [
  { t: ['{a} 同 {b} 宣布結盟', '{a} and {b} announce an alliance'], b: ['一齊開發下一代產品，分析師估可以慳兩成研發費。', 'They will share the next generation. Analysts see a fifth off development costs.'], q: 'pair', e: [.05, .06], ally: 1 },
  { t: ['{a} 同 {b} 拆夥', '{a} and {b} part ways'], b: ['雙方對技術歸屬有爭拗，市場即刻拋售細嗰間。', 'They fell out over who owns the technology, and the smaller partner is sold off.'], q: 'ally', e: [-.03, -.09], cut: 1 },
  { t: ['監管機構入稟阻止 {a} 收購', 'Regulators sue to stop {a} takeover'], b: ['理由同當年晶片架構案一樣：唔可以俾一間公司卡住全行。', 'The argument echoes the old chip design case: one firm must not hold up an industry.'], q: 'big', e: [-.07] },
  { t: ['中美關係轉差，新一輪出口管制', 'US–China ties sour with new export limits'], b: ['晶片同電池公司首當其衝，雙方都有得輸。', 'Chip and battery firms are hit first. Both sides have something to lose.'], q: 'geo', g: 14, s: { chp: -.06, bat: -.05 } },
  { t: ['中美重開談判，部分限制放寬', 'US and China reopen talks and ease some limits'], b: ['晶片股帶頭升，但專家提醒政策隨時反轉。', 'Chip shares lead a rally, though experts warn policy can turn overnight.'], q: 'geo', g: -14, s: { chp: .06, bat: .04 } },
  { t: ['AI 基建投資放緩', 'AI building boom slows'], b: ['巨頭發現電力唔夠，部分數據中心延期。', 'The giants are running out of power and some data centres slip.'], q: 'sec', s: { ai: -.05, chp: -.09 } },
  { t: ['新一代 AI 帶動換機潮', 'New AI sparks an upgrade wave'], b: ['企業爭住更新系統，晶片同雲端訂單排到下年。', 'Firms rush to upgrade and orders for chips and cloud stretch into next year.'], q: 'sec', s: { ai: .05, chp: .08, sw: .05 } },
  { t: ['電動車減價戰再起', 'EV price war flares again'], b: ['{a} 帶頭減價，毛利被壓到薄過紙。', '{a} cuts first and margins shrink to nothing.'], q: 'car', e: [-.04], s: { car: -.05 } },
  { t: ['{a} 火箭發射失敗', '{a} rocket is lost'], b: ['調查要幾個月，客戶開始打電話俾其他發射公司。', 'The inquiry will take months and customers are calling other launch firms.'], q: 'spa', e: [-.12] },
  { t: ['{a} 業績大勝預期', '{a} crushes forecasts'], b: ['訂單多到做唔切，供應商一齊受惠。', 'Orders outrun capacity and suppliers share the gains.'], q: 'any', e: [.11] },
  { t: ['{a} 發盈利警告', '{a} warns on profit'], b: ['庫存積壓，管理層凍薪，獵頭公司即刻行動。', 'Stock piles up, pay is frozen and headhunters move in.'], q: 'any', e: [-.13] },
  { t: ['{a} 遭黑客入侵', '{a} hacked'], b: ['客戶資料外洩，監管機構展開調查。', 'Customer data leaks and regulators open a case.'], q: 'any', e: [-.06] },
  { t: ['地震影響晶圓產區', 'Earthquake hits chip region'], b: ['{pek} 話大部分機台冇事，但付運會遲幾個星期。', '{pek} says most tools are fine, though shipments will slip by weeks.'], q: 'one', s: { chp: -.03 }, c: { pek: -.06 } },
  { t: ['鋰價急挫', 'Lithium price tumbles'], b: ['新礦太多，{whi} 要停部分項目，車廠就鬆一口氣。', 'Too many mines opened. {whi} halts projects while carmakers relax.'], q: 'one', s: { car: .02 }, c: { whi: -.13 } },
  { t: ['{a} 奪得政府大合約', '{a} wins a big government contract'], b: ['合約為期五年，訂單帶動附近供應商。', 'The five-year deal also lifts suppliers nearby.'], q: 'any', e: [0.06] },
  { t: ['{a} 廠房火警', 'Fire at a {a} plant'], b: ['冇人受傷，但要停產幾個星期。', 'Nobody was hurt but output stops for weeks.'], q: 'any', e: [-0.07] },
  { t: ['{a} 請外人做行政總裁', '{a} hires an outsider as chief executive'], b: ['市場期望新官上任會削減成本。', 'Investors expect the newcomer to cut costs.'], q: 'any', e: [0.04] },
  { t: ['{a} 財務總監突然辭職', '{a} finance chief quits without warning'], b: ['公司冇解釋原因，核數師話會睇多次帳目。', 'The company gave no reason. Auditors will look again.'], q: 'any', e: [-0.06] },
  { t: ['{a} 加派股息兼回購股份', '{a} raises its dividend and buys back shares'], b: ['手上現金太多，股東話早就應該咁做。', 'It is sitting on spare cash and holders say it was overdue.'], q: 'any', e: [0.05] },
  { t: ['{a} 大規模回收產品', '{a} recalls products'], b: ['零件供應商出錯，維修費由邊個俾仲喺度拗。', 'A supplier part failed and both sides dispute the bill.'], q: 'any', e: [-0.06] },
  { t: ['{a} 新廠投產', '{a} opens a new plant'], b: ['比原定早三個月，當地多咗幾千份工。', 'It opened three months early with thousands of jobs.'], q: 'any', e: [0.05] },
  { t: ['{a} 員工罷工', 'Workers strike at {a}'], b: ['工會要求加人工同減加班，談判仲未有進展。', 'The union wants higher pay and less overtime. Talks have stalled.'], q: 'any', e: [-0.05] },
  { t: ['{a} 專利官司勝訴', '{a} wins patent fight'], b: ['對手要俾牌照費，法官仲批評佢抄得太明顯。', 'The rival must pay licence fees after a scathing ruling.'], q: 'any', e: [0.05] },
  { t: ['{a} 新產品延期', '{a} delays its next product'], b: ['工程師話測試仲未過關，寧願遲都唔好出事。', 'Engineers say tests are not done and late beats broken.'], q: 'any', e: [-0.05] },
  { t: ['央行減息', 'Central bank cuts rates'], b: ['借錢平咗，投資者重新買增長股。', 'Borrowing gets cheaper and investors return to growth shares.'], q: 'one', old: 1, all: .02 },
  { t: ['央行加息', 'Central bank raises rates'], b: ['借貸成本上升，未賺錢嘅公司最傷。', 'Dearer money hurts firms that do not yet earn a profit.'], q: 'one', old: 1, all: -.02 },
  { t: ['油價急升', 'Oil price jumps'], b: ['車主開始計汽油錢，慳油車詢問多咗。', 'Drivers count the cost of fuel and ask about thriftier cars.'], q: 'one', old: 1, s: { car: -.03, bat: .03 } },
  { t: ['多國加太空預算', 'Governments raise space budgets'], b: ['發射同衛星合約會多咗，老牌軍工股先升。', 'More launch and satellite work is coming. Defence names move first.'], q: 'one', old: 1, c: { old: .05, eur: .04 } }
];
{ const NM = root.NAMES || require('./names.js').NAMES; for (const k in D.STK) D.STK[k].n = NM[k]; for (const k in D.RIV) D.RIV[k].n = NM[k]; }
// 分析師行（虛構）
D.HOUSE = [['北橋證券', 'Northbridge'], ['灣畔研究', 'Bayfront Research'], ['沙丘資本', 'Dune Capital'], ['老街投資評論', 'Old Street Review']];

// ── 上市地點：門檻係交易所公開規定（換成百萬美元）──
D.EXCH = {
  ny: { c: 'nyc', n: ['紐約科技板', 'New York tech board'], x: ['市值 7,500 萬、公眾持股 2,000 萬；或者年賺 100 萬、公眾持股 1,500 萬', '$75M value with $20M float, or $1M yearly profit with $15M float'], ok: (v, p, r) => v >= 75 || p >= 1, fl: 20, m: 1, from: 2002 },
  hk: { c: 'hkg', n: ['香港主板', 'Hong Kong main board'], x: ['市值 6,400 萬兼年賺約 1,000 萬；或者市值 5.1 億兼年收入 6,400 萬', '$64M value with about $10M yearly profit, or $510M value with $64M revenue'], ok: (v, p, r) => v >= 64 && p >= 10 || v >= 510 && r >= 64, fl: 16, m: .92, from: 2002 },
  sh: { c: 'sha', n: ['上海科創板', 'Shanghai STAR board'], x: ['2019 年起，中國公司。市值 1.4 億兼有盈利；或者市值 5.6 億', 'From 2019, Chinese firms. $140M value with profit, or $560M value'], ok: (v, p, r) => v >= 140 && p > 0 || v >= 560, fl: 20, m: 1.15, from: 2019.5, cn: 1 }
};
D.WEL = {
  ben: { n: ['福利', 'Benefits'], o: [['最低', 'Basic'], ['醫療', 'Health'], ['加住宿餐飲', 'Plus meals and housing'], ['頂級', 'Lavish']], c: [0, .05, .1, .18], l: [0, 5, 9, 14] },
  mid: { n: ['年中花紅', 'Mid-year bonus'], o: [['冇', 'None'], ['半個月', 'Half a month'], ['一個月', 'One month'], ['兩個月', 'Two months']], c: [0, .5, 1, 2], l: [0, 3, 5, 8] },
  end: { n: ['年終花紅', 'Year-end bonus'], o: [['冇', 'None'], ['一個月', 'One month'], ['兩個月', 'Two months'], ['四個月', 'Four months']], c: [0, 1, 2, 4], l: [0, 5, 8, 13] },
  shr: { n: ['公司股份', 'Company shares'], o: [['冇', 'None'], ['主管先有', 'Leaders only'], ['專才都有', 'All specialists'], ['全體員工', 'Everyone']], c: [0, .04, .1, .2], l: [0, 5, 11, 16] }
};
D.ALLY = {
  chp: [['晶片供應協議', 'Chip supply deal'], ['晶片物資平三成，AI 產能 +15%', 'Chips 30% cheaper, AI capacity +15%'], ['參考：AI 晶片商同處理器老廠 2025 年互相入股', 'Modelled on the 2025 tie-up between an AI chip leader and a veteran processor maker']],
  ai: [['雲端同模型合作', 'Cloud and model partnership'], ['AI 同軟件收入 +12%', 'AI and software income +12%'], ['參考：軟件巨頭 2019 年起分階段投資 AI 實驗室', 'Modelled on a software giant funding an AI lab in stages from 2019']],
  sw: [['聯合銷售', 'Joint selling'], ['軟件收入 +18%', 'Software income +18%'], ['參考：資料庫公司同 AI 實驗室嘅雲端大單', 'Modelled on a database firm’s cloud deal with an AI lab']],
  car: [['共用平台', 'Shared platform'], ['每架車成本 −7%，車款需求 +8%', 'Unit cost −7%, demand +8%'], ['參考：日本車廠 2010 年入股電動車初創', 'Modelled on a Japanese carmaker buying into an EV startup in 2010']],
  bat: [['電池授權', 'Battery licence'], ['車用電池成本 −18%', 'Car battery cost −18%'], ['參考：美國車廠 2023 年向中國電池廠買技術授權', 'Modelled on a US carmaker licensing Chinese battery technology in 2023']],
  spa: [['發射聯盟', 'Launch alliance'], ['每季多一張發射合約，火箭造價 −5%', 'An extra launch contract a quarter, rockets 5% cheaper'], ['參考：兩大軍工 2006 年合組發射公司', 'Modelled on two defence giants pooling their rockets in 2006']],
  sat: [['手機衛星漫遊', 'Phone satellite roaming'], ['衛星網收入 +18%', 'Satellite income +18%'], ['參考：流動電訊商 2022 年同衛星網合作', 'Modelled on a mobile carrier joining a satellite network in 2022']]
};
// ── 機械人（汽車線延伸）、先進晶圓廠 ──
D.FAM.bot = ['機械人', 'Robot', 'p_mot']; D.FAMLN.bot = 'car';
const R = (n, need, c, T, N, g) => ({ fam: 'bot', n, need, c, T, N, u: 0, f: 0, d: 'A', g });
Object.assign(D.PART, { o_1: R(['倉庫搬運機械人', 'Warehouse robot'], 'rob', 55, 4, 45, 1), o_2: R(['人形機械人', 'Humanoid robot'], 'hum', 480, 7, 150, 2), o_3: R(['火星建造機械人', 'Mars construction robot'], 'isr', 850, 7, 220, 3) });
D.TECH.hum = { b: 'I', n: ['具身智能', 'Embodied AI'], x: 5, y: 10, c: 460, g: { A: 110, E: 80 }, pre: ['a1', 'rob'], d: ['可開發人形機械人', 'Humanoid robots'], y0: 2020 };
// ── 科技樹：每條支線屬於邊條業務；lk 係跨行業連接，可以靠自己、盟友、收購或者專利 ──
D.BL = { P: ['spa'], A: ['spa'], M: ['spa', 'car'], E: ['car'], S: ['sw'], H: ['chp'], I: ['ai'] };
{
  const more = { rl: ['s2'], net: ['h1c'], lsr: ['h2c'], cell: ['h3c'], m2: ['s3'], ref: ['a1'], isr: ['sol'], ion: ['sol'], b4: ['a1'], ad1: ['h2c'], s4: ['h2c'], h4c: ['a1'], a3: ['h3c'] };
  for (const k in D.TECH) { const T = D.TECH[k], far = p => !D.BL[D.TECH[p].b].some(l => D.BL[T.b].includes(l)); T.lk = T.pre.filter(far).concat(more[k] || []); T.pre = T.pre.filter(p => !far(p)); }
}
// 開設新業務部嘅基本開支（百萬美元）
D.OPEN = { spa: 14, car: 10, sw: 3, chp: 8, ai: 6 };
D.MKT.bot = [[2008, 5], [2016, 90], [2022, 260], [2025, 700], [2030, 5000], [2034, 15000]];
D.PRO.robo.f.push('bot'); D.PRO.ml.f.push('bot'); D.PRO.mech.f.push('bot');
Object.assign(D.BLD.fab, { up: [1500, 150] });
// ── 行業里程碑：by 係參考真實行業時間表 ──
const M = (id, ln, by, n, r) => ({ id, ln, by, n, r });
D.MILE = [
  M('c1', 'chp', 2005, ['第一粒晶片量產', 'First chip in production'], ['2002 年左右主流製程係 130 納米', 'Around 2002 the leading process was 130nm']),
  M('c2', 'chp', 2009, ['推出繪圖晶片', 'Launch a graphics processor'], ['2007 年起，繪圖晶片開始用嚟做科學運算', 'From 2007 graphics chips began doing scientific work']),
  M('c3', 'chp', 2012, ['自家晶圓廠投產', 'Open your own fab'], ['28 納米製程 2011 年推出', '28nm arrived in 2011']),
  M('c4', 'chp', 2018, ['AI 加速器', 'AI accelerator'], ['2016 年起雲端公司開始自研 AI 晶片', 'Cloud firms began making AI chips in 2016']),
  M('c5', 'chp', 2021, ['7 納米以下先進製程', 'Process below 7nm'], ['7 納米 2018 年量產，5 納米 2020 年', '7nm entered volume in 2018, 5nm in 2020']),
  M('c6', 'chp', 2027, ['三維堆疊晶片', '3D-stacked chip'], ['2 納米 2025 年第四季量產', '2nm entered volume in late 2025']),
  M('c7', 'chp', 2030, ['自家晶片上到軌道', 'Your chip in orbit'], ['太空要抗輻射晶片', 'Space needs radiation-hardened chips']),
  M('e1', 'car', 2009, ['交付第一架電動車', 'Deliver your first EV'], ['第一款鋰電跑車 2008 年交付', 'The first lithium sports car shipped in 2008']),
  M('e2', 'car', 2012, ['水冷電池，續航 400 公里', 'Liquid-cooled pack, 400 km range'], ['長續航電動轎車 2012 年面世', 'Long-range electric saloons arrived in 2012']),
  M('e3', 'car', 2016, ['輔助駕駛出街', 'Ship driver assistance'], ['高速公路輔助駕駛 2015 年推出', 'Motorway assistance arrived in 2015']),
  M('e4', 'car', 2017, ['電池超級工廠', 'Battery gigafactory'], ['第一間超級工廠 2016 年開幕', 'The first gigafactory opened in 2016']),
  M('e5', 'car', 2018, ['大眾電動車', 'Mass-market EV'], ['平價長續航電動車 2017 年開始交付', 'Affordable long-range EVs shipped from 2017']),
  M('e6', 'car', 2020, ['倉庫機械人', 'Warehouse robots'], ['網購公司 2012 年買起倉庫機械人廠', 'A retail giant bought a warehouse robot maker in 2012']),
  M('e7', 'car', 2026, ['無人駕駛的士', 'Driverless taxi'], ['2020 年起有公眾無人的士服務', 'Public driverless taxis began in 2020']),
  M('e8', 'car', 2028, ['人形機械人入廠', 'Humanoid robots at work'], ['2025 年全球付運約 13,000 部人形機械人', 'About 13,000 humanoids shipped worldwide in 2025']),
  M('e9', 'car', 2031, ['固態電池', 'Solid-state battery'], ['車廠計劃 2027 至 2030 年量產', 'Carmakers aim for 2027 to 2030']),
  M('e10', 'car', 2036, ['機械人去火星起基地', 'Robots ready to build on Mars'], ['人未到，機械人先到', 'Robots go before people']),
  M('s1', 'sw', 2005, ['第一個企業客戶', 'First business customer'], ['網上租用軟件 2000 年代初興起', 'Rented online software took off in the early 2000s']),
  M('s2', 'sw', 2010, ['推出雲端平台', 'Launch a cloud platform'], ['大型雲端服務 2006 年開始', 'Large cloud services began in 2006']),
  M('s3', 'sw', 2016, ['模擬軟件用於造火箭', 'Simulate a rocket in software'], ['數碼模擬減少實物測試', 'Digital twins cut physical tests']),
  M('s4', 'sw', 2021, ['軟件年收入 10 億', '$1B yearly software income'], ['雲端公司做到呢個規模，多數要十年以上', 'Most cloud firms needed over a decade']),
  M('s5', 'sw', 2025, ['機隊同衛星作業系統', 'Fleet and orbit OS'], ['幾千粒衛星要自動避撞', 'Thousands of satellites must dodge on their own']),
  M('i1', 'ai', 2014, ['影像識別', 'Machine vision'], ['2012 年深度學習大勝影像識別比賽', 'Deep learning won the 2012 image contest']),
  M('i2', 'ai', 2017, ['第一座數據中心', 'First data centre'], ['AI 訓練用電每年倍增', 'AI training power use keeps doubling']),
  M('i3', 'ai', 2023, ['大型語言模型', 'Large language model'], ['聊天機械人 2022 年底爆紅', 'Chatbots took off in late 2022']),
  M('i4', 'ai', 2026, ['自主代理', 'Autonomous agents'], ['2025 年開始有 AI 代人操作電腦', 'AI began operating computers in 2025']),
  M('i5', 'ai', 2027, ['AI 駕駛', 'AI driver'], ['端到端神經網絡取代人手規則', 'End-to-end networks replace hand-written rules']),
  M('i6', 'ai', 2029, ['AI 操控火箭着陸', 'AI lands a rocket'], ['自主着陸要即時計算最慳油路線', 'Landing means solving the cheapest path in real time'])
];
// 里程碑引來嘅策略投資者
D.INVR = { chp: ['sil', 'sof', 'msf', 'han', 'cor', 'lum'], car: ['mei', 'rhn', 'nin', 'sof', 'uni', 'amz', 'npg'], sw: ['msf', 'del', 'brg', 'sof', 'goo'], ai: ['msf', 'sil', 'goo', 'amz', 'sof', 'zen'], spa: ['goo', 'aeg', 'eur', 'cer', 'sof', 'mih'] };
})(typeof window === 'undefined' ? module.exports : window);
