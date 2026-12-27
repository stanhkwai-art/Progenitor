// 上市公司嘅創辦人同掌舵人，同全球富豪榜。
// 名係改編過嘅，要改名只改 PN 呢個表。
// 規則：唔會為呢啲人作負面新聞、私生活或者說話。畫像係通用插畫，唔係照真人畫。
// 身家單位係十億美元。est:1 = 公開榜單以外嘅估算，畫面會標「約」。資料來源見 SOURCES.md。
(function (root) {
'use strict';
const D = root.D || require('./data.js').D;
const PN = {
  elon: ['伊隆・馬斯加', 'Elon Muskett'], gates: ['比爾・蓋斯特', 'Bill Gatez'], jobs: ['史提夫・喬伯士', 'Steve Jobz'], cook: ['添・谷克', 'Tim Cooke'], page: ['拉利・佩治', 'Larry Paige'], brin: ['謝爾蓋・布連', 'Sergey Brinn'],
  zuck: ['馬克・朱克伯', 'Mark Zuckerborg'], bezos: ['謝夫・貝索士', 'Jeff Bezoz'], jensen: ['黃仁薰', 'Jensen Hwang'], sanders: ['謝利・辛達士', 'Jerry Sandors'], su: ['蘇姿風', 'Lisa Sue'], moore: ['哥頓・摩亞', 'Gordon Moor'], lbt: ['陳立伍', 'Lip-Bu Tann'],
  jacobs: ['歐文・積可士', 'Irwin Jacobz'], samueli: ['亨利・森姆利', 'Henry Samuely'], hock: ['陳福洋', 'Hock Tann'], morris: ['張忠牟', 'Morris Cheng'], brink: ['馬田・范登布林', 'Martin van den Brinck'], hauser: ['赫曼・侯薩', 'Hermann Hausser'], parkin: ['華特・柏健信', 'Ward Parkinsen'], sanjay: ['山齊・梅洛達', 'Sanjay Mehrotro'],
  leekh: ['李健希', 'Lee Kun-hi'], leejy: ['李在熔', 'Jay Y. Leigh'], chey: ['崔泰園', 'Chey Tae-wan'], rchang: ['張汝津', 'Richard Chong'], larry: ['拉利・艾利信', 'Larry Ellisen'], chambers: ['約翰・錢博士', 'John Chamberz'], robbins: ['查克・羅賓士', 'Chuck Robbinz'], son: ['孫正毅', 'Masayoshi Sohn'], karp: ['亞歷士・卡普頓', 'Alex Karpp'],
  jack: ['馬芸', 'Jack Mah'], pony: ['馬化藤', 'Pony Mah'], kiich: ['豐川喜一郎', 'Kiichiro Toyola'], akio: ['豐川章夫', 'Akio Toyola'], piech: ['費迪南・皮耶克', 'Ferdinand Piech-Auer'], blume: ['奧利華・布林', 'Oliver Bloom'], durant: ['威廉・杜蘭度', 'William Durante'], barra: ['瑪麗・芭娜', 'Mary Barro'], hford: ['亨利・福德', 'Henry Fjord'], bford: ['比爾・福德', 'Bill Fjord'],
  wang: ['王傳富', 'Wang Chuanfoo'], rj: ['RJ・史卡林', 'RJ Scarringe'], he: ['何小棚', 'He Xiaopang'], zeng: ['曾毓勤', 'Robin Zheng'], gott: ['佛洛德・葛華', 'Floyd Gottwold'], masters: ['簡・馬士達', 'Kent Mastars'], boeing: ['威廉・波鷹', 'William Boing'], ortberg: ['凱利・奧堡', 'Kelly Ortburg'], martin: ['格倫・馬田', 'Glenn L. Marvin'], taiclet: ['占士・泰克列', 'James Tayclet'],
  beteille: ['羅傑・貝泰', 'Roger Beteil'], faury: ['紀堯・傅利', 'Guillaume Faurie'], iwasaki: ['岩崎彌太朗', 'Yataro Iwasaky'], beck: ['彼得・碧克', 'Peter Bek'], avellan: ['阿貝・艾維蘭', 'Abel Avellane'], legere: ['約翰・列澤', 'John Legear'], sievert: ['麥克・施華特', 'Mike Seivert'], desch: ['麥特・戴殊', 'Matt Desche'],
  robin: ['李彥弘', 'Robin Lee'], lei: ['雷俊', 'Lei Joon'], gou: ['郭台明', 'Terry Goh'], morita: ['盛田昭父', 'Akio Moritta'], chungjy: ['鄭周泳', 'Chung Ju-yong'], chungmk: ['鄭夢九', 'Chung Mong-gu'], chunges: ['鄭義善', 'Euisun Choong'], renaultl: ['路易・雷諾多', 'Louis Renolt'], meo: ['盧卡・迪米歐', 'Luca de Mayo'], plattner: ['哈素・柏拉特納', 'Hasso Plattnar'], branson: ['李察・布蘭信', 'Richard Bransen'], shotwell: ['格溫・索維爾', 'Gwynne Shotwel'],
  buffett: ['華倫・巴菲德', 'Warren Buffay'], slim: ['卡洛斯・史林', 'Carlos Slimm'], ortega: ['阿曼西奧・奧提加', 'Amancio Ortego'], arnault: ['伯納・阿諾特', 'Bernard Arnaud'], ambani: ['穆克什・安班尼', 'Mukesh Ambany'], ballmer: ['史提夫・鮑瑪', 'Steve Ballmar']
};
// ── 每間公司：第一個係創辦人（或者最出名嘅掌舵人），之後係接班人 ──
// [人, 開始年, 角色]；角色 f 創辦人、h 歷史人物（2002 年前已離世）、l 掌舵人
D.HEAD = {
  msf: [['gates', 1975, 'f']], goo: [['page', 1998, 'f'], ['brin', 1998, 'f']], met: [['zuck', 2004, 'f']], app: [['jobs', 1976, 'f'], ['cook', 2011.5, 'l']], amz: [['bezos', 1994, 'f']],
  sil: [['jensen', 1993, 'f']], zen: [['sanders', 1969, 'f'], ['su', 2014.75, 'l']], cor: [['moore', 1968, 'f'], ['lbt', 2025, 'l']], bnd: [['jacobs', 1985, 'f']], brl: [['samueli', 1991, 'f'], ['hock', 2009.5, 'l']],
  pek: [['morris', 1987, 'f']], lum: [['brink', 1984, 'f']], trs: [['hauser', 1990, 'f']], mem: [['parkin', 1978, 'f'], ['sanjay', 2017.25, 'l']], han: [['leekh', 1987, 'l'], ['leejy', 2014.25, 'l']], buk: [['chey', 2012, 'l']], shj: [['rchang', 2000, 'f']],
  del: [['larry', 1977, 'f']], brg: [['chambers', 1995, 'l'], ['robbins', 2015.5, 'l']], sof: [['son', 1981, 'f']], see: [['karp', 2003, 'f']], wan: [['jack', 1999, 'f']], npg: [['pony', 1998, 'f']],
  mei: [['kiich', 1937, 'h'], ['akio', 2009.25, 'l']], rhn: [['piech', 1993, 'l'], ['blume', 2022.5, 'l']], uni: [['durant', 1908, 'h'], ['barra', 2014, 'l']], rou: [['hford', 1903, 'h'], ['bford', 1999, 'l']], cfg: [['wang', 1995, 'f']], opn: [['rj', 2009, 'f']], pen: [['he', 2014, 'f']],
  nin: [['zeng', 2011, 'f']], whi: [['gott', 1962, 'h'], ['masters', 2020.25, 'l']], old: [['boeing', 1916, 'h'], ['ortberg', 2024.5, 'l']], aeg: [['martin', 1912, 'h'], ['taiclet', 2020.25, 'l']], eur: [['beteille', 1967, 'f'], ['faury', 2019.25, 'l']], mih: [['iwasaki', 1870, 'h']],
  qui: [['beck', 2006, 'f']], sky: [['avellan', 2017, 'f']], cer: [['legere', 2012.5, 'l'], ['sievert', 2020.25, 'l']], ring: [['desch', 2006.5, 'l']],
  tsa: [['elon', 2004, 'f']], spx: [['elon', 2002.25, 'f'], ['shotwell', 2008.75, 'l']], bai: [['robin', 2000, 'f']], xia: [['lei', 2010, 'f']], fox: [['gou', 1974, 'f']], sny: [['morita', 1946, 'h']], hyu: [['chungjy', 1967, 'h'], ['chungmk', 1999, 'l'], ['chunges', 2020.75, 'l']], ren: [['renaultl', 1899, 'h'], ['meo', 2020.5, 'l', 2025.5]], sap: [['plattner', 1972, 'f']], vir: [['branson', 2004, 'f']],
  blu: [['bezos', 2000, 'f']]
};
// 離世（年）。榜上會喺嗰季移走，只寫年份
const DIED = { jobs: 2011.75, moore: 2023, leekh: 2020.75, piech: 2019.5, beteille: 2019.25, kiich: 1952, durant: 1947, hford: 1947, gott: 1982, boeing: 1956, martin: 1955, iwasaki: 1885, morita: 1999, chungjy: 2001, renaultl: 1944 };
const GEN = { su: 1, barra: 1, shotwell: 1 };
// ── 身家：[年, 十億美元]。S = 身家有幾成跟自己公司股價郁 ──
const W = (a, s, o) => Object.assign({ a, s }, o), yr = (y0, v) => v.map((x, i) => [y0 + i, x]);
D.RICH = {
  gates: W(yr(2002, [52.8, 40.7, 46.6, 46.5, 52, 56, 58, 40, 53, 56, 61, 67, 76, 79.2, 75, 86, 90, 96.5, 98, 124, 129, 104, 128, 108, 108]), .2),
  buffett: W(yr(2002, [35, 30.5, 42.9, 44, 42, 52, 62, 37, 47, 50, 44, 53.5, 58.2, 72.7, 60.8, 75.6, 84, 82.5, 67.5, 96, 118, 106, 133, 154, 149]), 0, { x: ['投資', 'Investing'], cy: 'us' }),
  slim: W([[2002, 11.5], [2004, 13.9], ...yr(2005, [23.8, 30, 49, 60, 35, 53.5, 74, 69, 73, 72, 77.1, 50, 54.5, 67.1, 64, 52.1, 62.8, 81.2, 93, 102, 82.5, 125])], 0, { x: ['電訊', 'Telecoms'], cy: 'mx' }),
  ortega: W([[2002, 9], [2005, 12.6], ...yr(2007, [24, 20.2, 18.3, 25, 31, 37.5, 57, 64, 64.5, 67, 71.3, 70, 62.7, 55.1, 77, 59.6, 77.3, 103, 124, 148])], 0, { x: ['時裝', 'Fashion'], cy: 'es' }),
  arnault: W([[2002, 15], [2004, 12.2], [2005, 17], ...yr(2006, [21.5, 26, 25.5, 16.5, 27.5, 41, 41, 29, 33.5, 37.2, 34, 41.5, 72, 76, 76, 150, 158, 211, 233, 178, 171])], 0, { x: ['奢侈品', 'Luxury goods'], cy: 'fr' }),
  ambani: W([[2002, 3], [2006, 8.5], [2007, 20.1], ...yr(2008, [43, 19.5, 29, 27, 22.3, 21.5, 18.6, 21, 19.3, 23.2, 40.1, 50, 36.8, 84.5, 90.7, 83.4, 116, 92.5, 99.7])], 0, { x: ['能源同電訊', 'Energy and telecoms'], cy: 'in' }),
  ballmer: W([[2002, 14.8], [2009, 11], [2014, 19.3], [2018, 38.4], [2020, 52.7], [2021, 68.7], [2022, 91.4], [2023, 80.7], [2024, 121], [2025, 118], [2026, 126]], 0, { x: ['軟件股份', 'Software shares'], cy: 'us' }),
  larry: W(yr(2002, [23.5, 16.6, 18.7, 18.4, 16, 21.5, 25, 22.5, 28, 39.5, 36, 43, 48, 54.3, 43.6, 52.2, 58.5, 62.5, 59, 93, 106, 107, 141, 192]).concat([[2025.5, 380], [2025.9, 276], [2026.25, 190]]), .9),
  bezos: W(yr(2002, [1.5, 2.5, 5.1, 4.8, 4.3, 4.4, 8.2, 6.8, 12.3, 18.1, 18.4, 25.2, 32, 34.8, 45.2, 72.8, 112, 131, 113, 177, 177, 114, 194, 215, 224]), .85),
  zuck: W([[2008, 1.5], ...yr(2009, [2, 4, 13.5, 17.5, 13.3, 28.5, 33.4, 44.6, 56, 71, 62.3, 54.7, 97, 67.3, 64.4, 177, 216, 222])], .97),
  page: W([[2004.5, 4], ...yr(2005, [7.2, 12.8, 16.6, 18.6, 12, 17.5, 19.8, 18.7, 23, 32.3, 29.7, 35.2, 40.7, 48.8, 50.8, 50.9, 91.5, 111, 79.2, 114, 144, 257])], .97),
  brin: W([[2004.5, 4], ...yr(2005, [7.2, 12.9, 16.6, 18.7, 12, 17.5, 19.8, 18.7, 22.8, 31.8, 29.2, 34.4, 39.8, 47.5, 49.8, 49.1, 89, 107, 76, 110, 138, 237])], .97),
  jobs: W([[2002, 1.5], [2004, 2.1], [2006, 4.4], [2007, 5.7], [2009, 3.4], [2010, 5.5], [2011, 8.3]], .35), cook: W([[2011.5, .2], [2015, .6], [2020, .6], [2020.5, 1], [2022, 1.7], [2026, 2.5]], .9, { est: 1 }),
  // 2020 至 2026 用較密嘅數據點，因為呢段時間上落最大
  elon: W([[2002, .18], [2004, .1], [2009, .1], [2010.5, .6], [2012, 2], [2013, 2.7], [2014, 8.4], [2015, 12], [2016, 10.7], [2017, 13.9], [2018, 19.9], [2019, 22.3], [2020, 27], [2020.5, 70], [2020.75, 150], [2021, 185], [2021.25, 151], [2021.5, 190], [2021.75, 300], [2022, 219], [2022.75, 140], [2023, 180], [2024, 195], [2024.75, 400], [2025, 342], [2025.75, 600], [2026, 839], [2026.25, 1000], [2026.5, 904], [2026.75, 960]], .9),
  jensen: W([[2002, .3], [2007.5, .8], [2009, .2], [2016, 1.3], [2017, 2.6], [2018, 4.3], [2019, 3], [2020, 4.3], [2021, 13], [2022, 20.6], [2023, 21.1], [2024, 77], [2024.25, 100], [2025, 98.7], [2026, 154], [2026.75, 200]], .98),
  sanders: W([[2002, .1]], .3, { est: 1 }), su: W([[2014.75, .02], [2020, .5], [2024, 1.1], [2026, 2.4]], .9, { est: 1 }), moore: W([[2002, 5.5], [2005, 4.6], [2010, 3.8], [2015, 6.9], [2022, 7]], .7, { est: 1 }), lbt: W([[2025, .6], [2026, .8]], .2, { est: 1 }),
  jacobs: W([[2002, 1], [2010, 1.2], [2020, 1.2], [2026, 1.5]], .6, { est: 1 }), samueli: W([[2002, .8], [2010, 1.8], [2018, 3.8], [2021, 6.5], [2024, 20], [2026, 34]], .8, { est: 1 }), hock: W([[2009.5, .02], [2020, .6], [2024, 1.4], [2026, 2.5]], .9, { est: 1 }),
  morris: W([[2002, .3], [2020, 1.7], [2021, 2.8], [2024, 3.2], [2026, 6]], .9, { est: 1 }), brink: W([[2002, .02], [2024, .2]], .8, { est: 1 }), hauser: W([[2002, .1], [2026, .2]], .1, { est: 1 }), parkin: W([[2002, .05]], .1, { est: 1 }), sanjay: W([[2017.25, .1], [2024, .3], [2026, 1.2]], .8, { est: 1 }),
  leekh: W([[2002, 2.5], [2005, 4.3], [2009, 3.9], [2010, 7.2], [2012, 8.3], [2013, 13], [2015, 11.3], [2017, 15.1], [2018, 18.6], [2020, 17.3]], .7, { est: 1 }), leejy: W([[2014.25, 4.5], [2015, 8], [2018, 7.9], [2020, 5], [2021, 12], [2023, 8], [2024, 11.5], [2025, 8.2], [2026, 27]], .7, { est: 1 }),
  chey: W([[2012, 2.5], [2018, 4.7], [2023, 1.8], [2025, 1.9], [2026, 5]], .6, { est: 1 }), rchang: W([[2002, .02]], .3, { est: 1 }), chambers: W([[2002, .3], [2015, .5]], .5, { est: 1 }), robbins: W([[2015.5, .05], [2026, .3]], .8, { est: 1 }),
  son: W([[2002, 1.1], [2005, 4], [2006, 7], [2008, 3.8], [2010, 5.9], [2012, 7.2], [2013, 9.1], [2014, 18.4], [2016, 11.7], [2017, 21.2], [2019, 21.6], [2020, 16.6], [2021, 45.4], [2022, 21.3], [2024, 32.7], [2025, 26], [2026, 51.5]], .9),
  karp: W([[2020.75, 1.1], [2021.5, 2], [2023, .9], [2024.75, 7], [2026, 14]], .95, { est: 1 }), jack: W([[2009, .9], [2011, 1.6], [2012, 3.4], [2014, 10], [2015, 22.7], [2016, 20.5], [2017, 28.3], [2018, 39], [2020, 38.8], [2021, 48.4], [2022, 22.8], [2024, 24.4], [2026, 29.1]], .6),
  pony: W([[2004.5, .2], [2008, 1.7], [2010, 4.7], [2012, 4.7], [2013, 6.8], [2014, 13.4], [2016, 16.6], [2017, 24.9], [2018, 45.3], [2020, 38.1], [2021, 65.8], [2022, 37.2], [2024, 30.2], [2025, 56.2], [2026, 53.8]], .95),
  akio: W([[2009.25, .3], [2026, 1]], .5, { est: 1 }), piech: W([[2002, 1], [2015, 1.5]], .5, { est: 1 }), blume: W([[2022.5, .02]], .3, { est: 1 }), barra: W([[2014, .05], [2026, .4]], .8, { est: 1 }), bford: W([[2002, .6], [2009, .3], [2026, .8]], .5, { est: 1 }),
  wang: W([[2002.5, .1], [2008, 1.2], [2009.5, 5], [2012, 1.5], [2015, 4.1], [2020, 4.3], [2021, 14.8], [2022, 19.5], [2024, 17.5], [2025, 26], [2026, 21.5]], .97), rj: W([[2021.75, 3.4], [2022.75, .8], [2026, .9]], .9, { est: 1 }), he: W([[2018, 1.3], [2020.75, 6], [2022.75, 1.5], [2026, 2.5]], .85, { est: 1 }),
  zeng: W([[2018.25, 3.5], [2020, 9], [2021, 28.4], [2022, 44.8], [2023, 33.4], [2024, 29], [2025, 37.4], [2026, 53.2]], .97), masters: W([[2020.25, .03]], .6, { est: 1 }), ortberg: W([[2024.5, .05]], .4, { est: 1 }), taiclet: W([[2020.25, .1]], .4, { est: 1 }), beteille: W([[2002, .01]], .1, { est: 1 }), faury: W([[2019.25, .02]], .4, { est: 1 }),
  beck: W([[2021.5, .5], [2024, .3], [2025, 1.4], [2026, 4]], .95, { est: 1 }), avellan: W([[2021.25, 1.2], [2024, .4], [2025, 3], [2026.5, 6]], .95, { est: 1 }), legere: W([[2012.5, .1], [2020, .3]], .4, { est: 1 }), sievert: W([[2020.25, .1], [2025.75, .3]], .5, { est: 1 }), desch: W([[2006.5, .01], [2026, .06]], .8, { est: 1 }),
  robin: W([[2005.5, .4], [2007, .9], [2010, 3.5], [2011, 9.4], [2012, 10.2], [2013, 6.9], [2014, 12.1], [2015, 15.3], [2016, 8.7], [2018, 18.8], [2019, 9.6], [2021, 15], [2022, 7], [2026, 5]], .95, { est: 1 }), lei: W([[2012, 1.7], [2014, 4], [2015, 13.2], [2017, 6.8], [2018.5, 11], [2020, 9], [2021, 26], [2022, 11.7], [2024, 12], [2025, 43.5], [2026, 27.9]], .9),
  gou: W([[2002, 1.9], [2005, 3.2], [2007, 5.5], [2009, 3.4], [2010, 5.5], [2015, 6.1], [2018, 8], [2020, 6], [2022, 6.8], [2024, 7], [2026, 15.3]], .85), chungmk: W([[2002, .6], [2008, 1.9], [2010, 3.6], [2012, 6.2], [2015, 5.2], [2018, 4], [2026, 4]], .8, { est: 1 }), chunges: W([[2020.75, 2.8], [2026, 5]], .8, { est: 1 }),
  meo: W([[2020.5, .02]], .2, { est: 1 }), plattner: W([[2002, 4], [2006, 5], [2012, 7.2], [2018, 12.9], [2022, 14], [2025, 26], [2026, 21]], .9, { est: 1 }), branson: W([[2002, 1.6], [2006, 2.8], [2008, 4.4], [2013, 4.6], [2018, 5], [2021, 5.5], [2024, 2.5], [2026, 2.8]], .15, { est: 1 }), shotwell: W([[2008.75, .01], [2020, .2], [2025, .8], [2026.25, 1.6]], .9, { est: 1 })
};
D.WHO = {}; for (const k in PN) D.WHO[k] = { n: PN[k], died: DIED[k], f: GEN[k] || 0 };
// 邊個同邊間公司有關。elon 同 bezos 各有兩間
const COS = {}; for (const c in D.HEAD) for (const h of D.HEAD[c]) (COS[h[0]] = COS[h[0]] || []).push(c);
D.WHOCO = COS;
// 頭像圖集次序（people.webp，一行十個）
D.PFACE = "elon gates jobs cook page brin zuck bezos jensen sanders su moore lbt jacobs samueli hock morris brink hauser parkin sanjay leekh leejy chey rchang larry chambers robbins son karp jack pony kiich akio piech blume durant barra hford bford wang rj he zeng gott masters boeing ortberg martin taiclet beteille faury iwasaki beck avellan legere sievert desch robin lei gou morita chungjy chungmk chunges renaultl meo plattner branson shotwell buffett slim ortega arnault ambani ballmer".split(' ');
// 首富規則：由呢年起，佢喺其他真人對應角色之中一定排第一。跟現實係 2021 年初；改做 2002 就由開局已經係首富
D.TOPMAN = { id: 'elon', from: 2021 };

const lerp = (T, y) => { if (y <= T[0][0]) return T[0][1]; for (let i = 1; i < T.length; i++) if (y <= T[i][0]) { const [a, p] = T[i - 1], [b, q] = T[i]; return p * Math.pow(q / p, (y - a) / (b - a)); } return T[T.length - 1][1]; };
const K = () => root.Mkt || require('./mkt.js').Mkt, X = () => root.Sim || require('./sim.js').Sim;
const LAST = 2026.75;
function worth(S, id, y) {
  const R = D.RICH[id]; if (!R || y < R.a[0][0] - .01) return 0; const who = D.WHO[id]; if (who.died && y >= who.died) return 0;
  let w = lerp(R.a, y); const late = Math.max(0, y - LAST);
  // 底係真實榜單；新聞同買賣令股價郁，身家就跟住郁。真實數據期間設上下限，免得同現實差太遠
  const L = (COS[id] || []).filter(c => D.STK[c] && y >= D.STK[c].y0); if (R.s && L.length) { let g = 0, lg = 0; for (const c of L) { const z = S.stk[c]; g += (z.a + z.s) / L.length; lg += late * (.02 + .07 * K().hash(S.fseed || S.seed | 1, c + 'x')) / L.length; } const m = late ? 1.2 : .45; w *= Math.exp(R.s * (Math.max(-m, Math.min(m, g * .6)) + lg)); } else w *= Math.pow(1.04, late);
  return w;
}
// 榜單對自己公司股份計得保守：未上市當一半，上市當七成，再同過去三年平均身家比，取細嗰個
const HC = S => S.list ? .7 : .5;
function mine(S) { const W = root.Wal || require('./money.js').Wal; W.init(S); const N = W.net(S), h = S.me.h.slice(-12), f = Math.max(0, N - W.stake(S) * (1 - HC(S))) / Math.max(N, 1e-6); return Math.max(.0001, Math.min(N, h.length ? (h.reduce((a, v) => a + v, 0) + N) / (h.length + 1) : N) * f / 1000); }
// 全球名次係估算：第 100 名門檻同十億富豪人數跟歷年公開榜單，中間用冪律推算
const C100 = [[2002, 4.4], [2005, 5.7], [2010, 7], [2012, 9.4], [2014, 11.8], [2016, 11], [2018, 14.1], [2020, 12.9], [2021, 19.9], [2022, 17.7], [2024, 19.3], [2026, 24], [2040, 60], [2060, 160]], CNT = [[2002, 497], [2005, 691], [2010, 1011], [2015, 1826], [2020, 2095], [2024, 2781], [2026, 3428], [2040, 6500], [2060, 12000]];
const cut = y => lerp(C100, y);
function est(w, y) { const c = cut(y); if (w >= c) return 100 * Math.pow(w / c, -lerp([[2002, 1.9], [2020, 1.35]], y)); if (w < 1) return 99999; return 100 * Math.pow(c / w, Math.log(lerp(CNT, y) / 100) / Math.log(c)); }
// 全榜，由高到低
function table(S, y, npc) {
  y = y === undefined ? X().year(S) : y; const A = Object.keys(D.RICH).map(id => ({ id, w: worth(S, id, y) })).filter(x => x.w > 0), T = D.TOPMAN;
  if (y >= T.from) { const t = A.find(x => x.id === T.id), m = Math.max(...A.filter(x => x.id !== T.id).map(x => x.w)); if (t && t.w < m * 1.03) t.w = m * 1.03; }
  if (!npc) A.push({ id: 'me', w: mine(S) }); A.sort((a, b) => b.w - a.w); let pr = 0; for (const x of A) { const e = Math.round(est(x.w, y)); x.r = e <= 12 ? pr + 1 : Math.max(pr + 1, e); if (e >= 99999) x.r = 99999; else pr = x.r; x.on = x.r <= 100; } return A;
}
// 每季記低身家，畫走勢同計升跌。舊存檔會補返過去嘅數
function init(S) {
  if (S.wh) return; S.wh = {}; for (let q = Math.max(0, S.q - 40); q < S.q; q++) for (const x of table(S, 2002 + q / 4, 1)) push(S, x.id, x.w, q); S.rk = {}; for (const x of table(S, undefined, 1)) S.rk[x.id] = x.r;
}
const r3 = v => +v.toPrecision(4);
function push(S, id, w, q) { const h = S.wh[id] = S.wh[id] || { q, a: [] }; h.a.push(r3(w)); if (h.a.length > 60) { h.a.shift(); h.q++; } }
const GATES = [100, 50, 20, 10, 5, 3, 1];
// 每季完結：記身家，排名大變就出新聞
function quarter(S) {
  init(S); const T = table(S), old = S.rk, was = {}; for (const id in S.wh) was[id] = S.wh[id].a[S.wh[id].a.length - 1];
  for (const x of T) push(S, x.id, x.w, S.q);
  const me = T.find(x => x.id === 'me'), g = GATES.filter(k => me.r <= k && (S.rbest || 999) > k).pop(); if (g) { S.rbest = g; S.hl.push({ k: 'rich', x: 'me', r: me.r, amt: me.w * 1000 }); }
  const top = T.filter(x => x.id !== 'me')[0], prev = Object.keys(old).filter(i => i !== 'me').sort((a, b) => old[a] - old[b])[0];
  if (prev && top.id !== prev && S.q > 0) S.hl.push({ k: 'rich', x: 'top', who: top.id, amt: top.w * 1000 });
  S.rk0 = old; S.rk = {}; for (const x of T) S.rk[x.id] = x.r;
}
// 某人身家升跌背後嘅真實新聞：睇邊單新聞直接影響佢間公司
function why(S, id, q0, q1) {
  const C = COS[id] || [], o = []; if (!C.length) return o; D.NEWS.forEach((N, n) => { const q = Math.floor((N[0] - 2002) * 4 + 1e-6); if (q < q0 || q > q1 || !N[3].c || N.hold) return; const v = C.reduce((a, c) => a + (N[3].c[c] || 0), 0); if (v) o.push({ n, q, v }); }); return o;
}
const heads = (c, y) => (D.HEAD[c] || []).map(h => ({ id: h[0], from: h[1], role: h[2], to: h[3], gone: D.WHO[h[0]].died && y >= D.WHO[h[0]].died || h[3] && y >= h[3], yet: y < h[1] }));
root.Ppl = { cut, worth, mine, table, init, quarter, why, heads, lerp, COS };
})(typeof window === 'undefined' ? module.exports : window);
