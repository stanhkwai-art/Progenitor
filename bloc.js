// 政治經濟陣營：由總部所在國家決定。只寫經濟同科技嘅強弱，數字係遊戲規則，bl() 讀嘅就係畫面寫嘅。
(function (root) {
'use strict';
const D = typeof window === 'undefined' ? require('./data.js').D : window.D;
// 每項科技現實中成熟嘅年份：早過就算創新，遲三年或以上就算追趕
const YR = { k1: 1957, k2: 1957, c9: 2010, k3: 1987, hv: 2004, m1: 2019, c33: 2023, m2: 2024, hy: 1963, ion: 1998, ref: 2028, fsw: 1999, prn: 2013, cf: 2017, ss: 2019, tps: 1981, rob: 1985, cast: 2020, isr: 2035, tel: 1960, avi2: 1981, cap: 1978, rl: 2015, net: 2019, lsr: 2021, cell: 2024, dsp: 1960, crw: 1961, qr: 2021, b1: 2008, mot2: 1997, b2: 2012, b3: 2017, lfp: 2020, b4: 2028, sol: 2010, grid: 2012, ad1: 2014, ad2: 2029, s1: 1980, s2: 2006, s3: 2012, s4: 2018, h1c: 1990, h2c: 1999, rad: 1990, h3c: 2016, h4c: 2023, a1: 2012, a2: 2020, a3: 2025, hum: 2028 };
for (const k in YR) if (D.TECH[k]) D.TECH[k].yr = YR[k];
// new 創新科技研究成本、old 追趕科技研究成本、copy 追趕零件研發費同速度、nsp 全新零件速度、act 創辦人額外行動、bt 起大型設施（季）、fabt 起晶圓廠（季）、out 車廠同機械人產能、fab 晶圓廠產能、fund 集資額、flt 新零件隱患、unit 零件造價、mat 物資價、raid 被挖角機會、fire 裁員費、exp 陣營以外嘅市場（ey 年起）
D.BLOC = {
  state: { n: ['國家主導', 'State-led'], c: ['cn', 'ru'], col: '#a8452f', x: ['政府定方向、集中資源，決定快，建設同量產快。', 'Government sets direction and concentrates resources. Decisions, building and mass production move fast.'], fx: { act: 1, old: -.3, copy: -.2, bt: -1, out: .25, new: .25, fund: -.12, exp: -.12, ey: 2018 },
    f: [['中國佔全球製造業增加值約 28%（2023）', 'China makes about 28% of world manufacturing value added (2023)'], ['中國電動車生產成本比先進經濟體低三成以上（2024）', 'EVs cost over 30% less to build in China than in advanced economies (2024)'], ['2022 年起，俄羅斯晶片同電子零件進口受制裁', 'Since 2022 sanctions restrict Russia’s chip and electronics imports']] },
  free: { n: ['自由市場民主', 'Free-market democracies'], c: ['us', 'uk'], col: '#2f6ca8', x: ['資本市場深，企業自己揀方向，最快做到全新科技。', 'Deep capital markets and freedom to try things. The fastest route to brand-new technology.'], fx: { new: -.25, nsp: .2, fund: .15, bt: 1, raid: .5 },
    f: [['2025 年第四季，全球創投 1,381 億美元，美國佔 912 億', 'In Q4 2025 the US took $91.2B of $138.1B in venture capital'], ['2010 年代喺美國起晶圓廠平均要 918 日，全球平均約 682 日', 'A US fab took 918 days on average in the 2010s, against about 682 worldwide']] },
  eu: { n: ['歐洲民主共和體', 'European democracies'], c: ['de', 'fr', 'nl'], col: '#5b4a9c', x: ['工程標準高，政府同歐盟出錢支持研發，做事穩陣。', 'High engineering standards, with national and EU money behind R&D. Steady and reliable.'], fx: { new: -.15, nsp: .1, flt: -.2, dev: .05, fund: -.1, fire: 2 },
    f: [['法國研發抵稅 30%，係經合組織入面最慷慨之一', 'France’s 30% research credit is among the most generous in the OECD'], ['2025 年第四季，歐洲創投 211 億美元，不足美國四分一', 'Europe raised $21.1B of venture capital in Q4 2025, under a quarter of the US']] },
  asia: { n: ['東亞科技經濟體', 'East Asian tech economies'], c: ['jp', 'kr', 'tw'], col: '#1f7a6b', x: ['晶片、物料同精密製造最強，但資源靠入口。', 'Strongest in chips, materials and precision manufacturing, but reliant on imports.'], fx: { fab: .2, fabt: -1, unit: -.08, old: -.12, mat: .1, fund: -.08 },
    f: [['起晶圓廠平均日數：日本 584、韓國 620、台灣 654（1990 至 2020）', 'Average days to build a fab, 1990 to 2020: Japan 584, Korea 620, Taiwan 654']] }
};
const P = v => Math.round(Math.abs(v) * 100) + '%';
// 將規則變成文字：[好定壞, [中, 英]]
const TX = {
  new: v => [v > 0, `研究全新科技${v < 0 ? '平' : '貴'} ${P(v)}`, `Brand-new technology costs ${P(v)} ${v < 0 ? 'less' : 'more'} to research`],
  old: v => [0, `研究已有科技平 ${P(v)}`, `Existing technology costs ${P(v)} less to research`],
  copy: v => [0, `研發已有零件平 ${P(v)}，亦快 ${P(v)}`, `Existing parts cost ${P(v)} less to develop and finish ${P(v)} sooner`],
  act: () => [0, '創辦人每季可以多做一件事', 'The founder can take one extra action each quarter'],
  nsp: v => [0, `研發全新零件快 ${P(v)}`, `Brand-new parts develop ${P(v)} faster`],
  bt: v => v < 0 ? [0, '大型設施快三個月起好', 'Large facilities finish three months sooner'] : [1, '大型設施審批慢，遲三個月起好', 'Permits delay large facilities by three months'],
  fabt: () => [0, '晶圓廠快三個月起好', 'Chip fabs finish three months sooner'],
  out: v => [0, `車廠同機械人產能 +${P(v)}`, `Car and robot output +${P(v)}`],
  fab: v => [0, `晶圓廠產能 +${P(v)}`, `Chip fab output +${P(v)}`],
  fund: v => [v < 0, `集資${v > 0 ? '多' : '少'}攞 ${P(v)}`, `Funding rounds raise ${P(v)} ${v > 0 ? 'more' : 'less'}`],
  flt: v => [0, `新零件隱患少 ${P(v)}`, `New parts have ${P(v)} fewer faults`],
  unit: v => [0, `零件造價平 ${P(v)}`, `Parts cost ${P(v)} less to make`],
  dev: v => [0, `所有研發項目平 ${P(v)}`, `All development projects cost ${P(v)} less`],
  mat: v => [1, `物資入口貴 ${P(v)}`, `Imported materials cost ${P(v)} more`],
  raid: v => [1, `員工被挖角機會 +${P(v)}`, `Staff are ${P(v)} more likely to be poached`],
  fire: v => [1, `裁員費係其他地方 ${v + 1} 倍`, `Layoffs cost ${v + 1} times as much`],
  exp: (v, f) => [1, `${f.ey} 年起，陣營以外市場少 ${P(v)} 生意`, `From ${f.ey}, ${P(v)} fewer sales outside the bloc`]
};
D.blocFx = b => Object.entries(D.BLOC[b].fx).filter(([k]) => TX[k]).map(([k, v]) => { const x = TX[k](v, D.BLOC[b].fx); return [!!x[0], [x[1], x[2]]]; }).sort((a, z) => a[0] - z[0]);
D.blocOf = cy => Object.keys(D.BLOC).find(b => D.BLOC[b].c.includes(cy)) || null;
})(typeof window === 'undefined' ? module.exports : window);
