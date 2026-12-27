// 各地行業政策：[國家][業務] = 政策。y 開始、y1 完結；fx 係遊戲規則效果，畫面文字由 fx 產生，所以寫咩就係咩。
// ck: 1 已對過來源（見 SOURCES.md），0 憑一般知識寫。bad: 對你不利。
// fx：k 適用設施；bld 造價折扣；dev 研發費折扣；wat 加供水；pow 加供電；pc 水電費折扣；t 起樓快慢（季）；prod 按收入退稅；land 地價折扣；dem 當地需求；ban 唔准起
(function (root) {
'use strict';
const D = typeof window === 'undefined' ? require('./data.js').D : window.D;
const G = (y, n, fx, o) => Object.assign({ y, n, fx, ck: 1 }, o), F = { ck: 0 };
D.POL = {
  us: {
    chp: [G(2022.5, ['晶片法案：晶圓廠投資抵稅 25%', 'CHIPS Act: 25% fab investment credit'], { k: ['fab'], bld: .25 }, { y1: 2026 }), G(2026, ['抵稅加到 35%，2026 年底前要動工', 'Credit raised to 35%; building must start by the end of 2026'], { k: ['fab'], bld: .35 }, { y1: 2027 })],
    car: [G(2023, ['電池生產抵稅，每千瓦時 35 美元', 'Battery production credit of $35 per kWh'], { k: ['batt'], prod: .05 }, { y1: 2033 }), G(2025.75, ['取消買電動車抵稅', 'EV buyer tax credit ends'], { dem: -.12 }, { bad: 1 })],
    ai: [G(2026.5, ['多個州收緊數據中心審批', 'Several states tighten data centre approval'], { k: ['dc'], t: 1 }, { bad: 1 })],
    spa: [G(2006, ['太空總署出錢俾民企開發貨運火箭', 'NASA co-funds private cargo rockets'], { dev: .1 }, { y1: 2014, ...F })],
    sw: [G(2025.5, ['本土研發開支可以即年扣稅', 'Domestic R&D can be deducted at once'], { dev: .06 }, F)]
  },
  uk: {
    all: [G(2002, ['研發開支抵免', 'R&D expenditure credit'], { dev: .12 })],
    chp: [G(2023.5, ['國家半導體策略', 'National Semiconductor Strategy'], { dev: .16 }, F)],
    car: [G(2023.5, ['電池超級工廠資助', 'Grants for battery gigafactories'], { k: ['batt'], bld: .2 }), G(2025.5, ['三萬七千鎊以下電動車有購車補助', 'Grant for EVs under £37,000'], { dem: .08 })],
    ai: [G(2025, ['AI 增長區：優先接電、電費折扣、快審批', 'AI Growth Zones: priority grid, cheaper power, faster planning'], { k: ['dc'], pow: 40, pc: .2, t: -1 })],
    spa: [G(2025, ['政府入股本土火箭公司', 'Government invests in home launch firms'], { dev: .2 })],
    sw: [G(2013.25, ['專利利潤稅率 10%', 'Patent profits taxed at 10%'], { prod: .02 })]
  },
  cn: {
    chp: [G(2014.5, ['國家集成電路基金', 'National chip fund'], { k: ['fab'], bld: .25 })],
    car: [G(2009, ['新能源車產業補貼', 'Subsidies for electric carmakers'], { k: ['car', 'batt'], bld: .3 }), G(2026, ['購置稅豁免減半', 'Purchase tax break is halved'], { dem: -.08 }, { bad: 1 })],
    ai: [G(2025.75, ['用國產晶片嘅數據中心電費減半', 'Half-price power for data centres on local chips'], { k: ['dc'], pc: .5 })],
    spa: [G(2014.75, ['開放民間資本做航天', 'Private money allowed into space'], { dev: .1 }, F)],
    sw: [G(2008, ['高新技術企業稅率 15%', 'High-tech firms taxed at 15%'], { prod: .03 })]
  },
  jp: {
    chp: [G(2021.75, ['晶圓廠建廠補助，最多三分一至一半', 'Fab grants of a third to a half'], { k: ['fab'], bld: .4 }), G(2023.75, ['政府資助晶片廠嘅工業用水、下水道同道路', 'State pays for industrial water, sewers and roads at chip sites'], { k: ['fab'], wat: 60 }), G(2024, ['放寬農地改做晶片廠用地', 'Farmland rules eased for chip plants'], { land: .25 }, F)],
    car: [G(2022.75, ['電池列為戰略物資，設備補助', 'Batteries named strategic goods, with equipment grants'], { k: ['batt'], bld: .3 }, F), G(2024.25, ['本土生產電動車每架減稅', 'Tax cut for each EV built at home'], { k: ['car'], prod: .05 }, { y1: 2034, ...F })],
    ai: [G(2024.25, ['資助本土 AI 運算設施', 'Aid for home-grown AI computing'], { k: ['dc'], bld: .3 }, F)],
    spa: [G(2024, ['太空戰略基金，目標一萬億日圓', 'Space Strategy Fund, aiming for ¥1 trillion'], { dev: .3 })],
    sw: [G(2003, ['研發稅務抵免', 'R&D tax credit'], { dev: .06 }, F)]
  },
  tw: {
    chp: [G(2021, ['大旱，科學園區限水', 'Severe drought rations water at science parks'], { k: ['fab'], wat: -20 }, { y1: 2021.5, bad: 1 }), G(2022.5, ['再生水廠供水俾晶圓廠', 'Reclaimed water plants serve the fabs'], { k: ['fab'], wat: 30 }, F), G(2023, ['先進研發投資抵減 25%', '25% credit on advanced R&D'], { dev: .25 })],
    car: [G(2011, ['電動車免貨物稅', 'EVs exempt from commodity tax'], { dem: .06 }, F)],
    ai: [G(2023.75, ['供電緊張，北部停批大型數據中心', 'Tight power: no new large data centres in the north'], { k: ['dc'], t: 1, pow: -15 }, { bad: 1 })],
    spa: [G(2022, ['太空發展法實施', 'Space Development Act takes effect'], { dev: .1 }, F)],
    sw: [G(2010.5, ['產業創新條例研發抵減', 'R&D credit under the innovation statute'], { dev: .08 }, F)]
  },
  kr: {
    chp: [G(2023, ['晶片設施投資抵稅 15%', '15% credit on chip facilities'], { k: ['fab'], bld: .15 }, { y1: 2025.25 }), G(2025.25, ['抵稅加到 20%', 'Credit raised to 20%'], { k: ['fab'], bld: .2 }), G(2024, ['政府替晶片園區起水電同道路', 'State builds water, power and roads for the chip cluster'], { k: ['fab'], wat: 40, pow: 60 })],
    car: [G(2011, ['購買電動車補助', 'EV purchase subsidy'], { dem: .08 }, F), G(2023, ['電池設施投資抵稅', 'Credit on battery plants'], { k: ['batt'], bld: .15 }, F)],
    ai: [G(2024.5, ['大型用電要先做電網評估', 'Large power users need a grid study first'], { k: ['dc'], t: 1 }, { bad: 1, ...F }), G(2025.25, ['AI 列入國家戰略技術，設施可以抵稅', 'AI named a strategic technology, with facility credits'], { k: ['dc'], bld: .15 })],
    spa: [G(2024.25, ['宇航廳成立，研發預算大增', 'New space agency with a much larger R&D budget'], { dev: .2 })],
    sw: [G(2017, ['新增長技術研發抵稅', 'R&D credit for new growth technology'], { dev: .08 }, F)]
  },
  nl: {
    all: [G(2002, ['研發工資退稅', 'Wage tax relief for R&D'], { dev: .08 })],
    chp: [G(2024.25, ['25 億歐元投資恩荷芬晶片區', '€2.5B for the Eindhoven chip region'], { k: ['fab'], bld: .2, pow: 20 })],
    car: [G(2010, ['零排放車免購車稅', 'Zero-emission cars skip purchase tax'], { dem: .08 }, F)],
    ai: [G(2022, ['全國限制超大型數據中心', 'National limits on very large data centres'], { k: ['dc'], ban: 1 }, { bad: 1 })],
    spa: [G(2002, ['歐洲太空總署技術中心所在地', 'Home of the European Space Agency’s technical centre'], { dev: .12 }, F)],
    sw: [G(2007, ['創新利潤優惠稅率', 'Lower tax on innovation profits'], { prod: .03 }, F)]
  },
  de: {
    chp: [G(2023.5, ['歐盟晶片法案，批准資助德累斯頓晶圓廠', 'EU Chips Act backs fabs in Dresden'], { k: ['fab'], bld: .4 }, F)],
    car: [G(2016.5, ['電動車購車獎金', 'EV purchase bonus'], { dem: .1 }, { y1: 2024, ...F }), G(2021, ['歐洲電池項目資助', 'European battery project funding'], { k: ['batt'], bld: .2 }, F), G(2026, ['重推購車補助，每架最多 6,000 歐元', 'Purchase aid returns, up to €6,000 a car'], { dem: .1 }, { y1: 2030 })],
    ai: [G(2024, ['數據中心要回收廢熱，2027 年起全用可再生電', 'Data centres must reuse heat and run on renewables from 2027'], { k: ['dc'], bld: -.1 }, { bad: 1 })],
    spa: [G(2020.5, ['小型火箭比賽資助初創', 'Small-launcher contest funds startups'], { dev: .12 }, { y1: 2026, ...F }), G(2026, ['承諾 50.7 億歐元俾歐洲太空總署，歐洲最多', '€5.07B pledged to ESA, the most in Europe'], { dev: .2 })],
    sw: [G(2020, ['研發津貼', 'Research allowance'], { dev: .1 }, F)]
  },
  in: {
    chp: [G(2021.75, ['印度半導體計劃：建廠成本資助五成', 'India Semiconductor Mission pays half of project cost'], { k: ['fab'], bld: .5 })],
    car: [G(2021.75, ['汽車生產掛鈎獎勵', 'Production-linked incentive for cars'], { k: ['car', 'batt'], prod: .1 }, { y1: 2028 })],
    ai: [G(2026, ['經印度數據中心服務海外嘅雲端公司，免稅到 2047 年', 'Tax holiday to 2047 for cloud firms serving the world from India'], { k: ['dc'], prod: .08 }, { y1: 2047 })],
    spa: [G(2020.5, ['開放民企做太空，成立審批機構', 'Space opened to private firms, with a new regulator'], { dev: .2 }, F)],
    sw: [G(2002, ['軟件科技園免稅期', 'Tax holiday for software parks'], { prod: .05 }, { y1: 2011.25, ...F })]
  },
  fr: {
    all: [G(2008, ['研發開支抵稅 30%', '30% research tax credit'], { dev: .15 })],
    chp: [G(2023.5, ['國家資助克羅爾晶圓廠', 'State aid for the Crolles fab'], { k: ['fab'], bld: .35 }, F)],
    car: [G(2008, ['環保車購車獎金', 'Bonus for low-emission cars'], { dem: .08 }, F), G(2024.25, ['電池、風力等新工業項目抵稅', 'Tax credit for new battery and clean-industry plants'], { k: ['batt'], bld: .2 })],
    ai: [G(2025, ['政府揀好用地，數據中心快速審批，核電供應充足', 'Ready sites, fast approval and plentiful nuclear power for data centres'], { k: ['dc'], t: -1, pow: 60, pc: .15 })],
    spa: [G(2021.75, ['法國 2030 計劃支持小型火箭', 'France 2030 backs small launchers'], { dev: .22 }, F)],
    sw: [G(2004, ['年輕創新企業減免社保', 'Lower payroll charges for young innovative firms'], { dev: .17 }, F)]
  },
  ru: {
    chp: [G(2022.25, ['晶片設備同零件進口受制裁', 'Sanctions on chip tools and components'], { k: ['fab'], bld: -.35, t: 2 }, { bad: 1 })],
    car: [G(2005.25, ['本地裝嵌汽車零件免關稅', 'Duty relief for cars assembled locally'], { k: ['car'], bld: .15 }, F)],
    ai: [G(2019.75, ['國家人工智能策略', 'National AI strategy'], { dev: .1 }, F), G(2022.25, ['先進 AI 晶片進口受制裁', 'Sanctions on advanced AI chips'], { k: ['dc'], bld: -.3 }, { bad: 1 })],
    spa: [G(2006, ['聯邦太空計劃撥款', 'Federal Space Programme funding'], { dev: .2 }, F)],
    sw: [G(2022.25, ['軟件公司免利得稅', 'Software firms pay no profit tax'], { prod: .05 }, { y1: 2025 }), G(2025, ['軟件公司利得稅 5%，2027 年起回復 25%', 'Software profits taxed at 5%, back to 25% from 2027'], { prod: .04 }, { y1: 2027 })]
  }
};
// 每行主要設施
D.PLANT = { spa: ['rock', 'test'], car: ['car', 'batt'], sw: ['off'], chp: ['fab'], ai: ['dc'] };
})(typeof window === 'undefined' ? module.exports : window);
