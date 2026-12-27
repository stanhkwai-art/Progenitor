// 每項科技嘅真實根據：一句，用自己嘅字寫。yr 大過 2026 嘅係推算，畫面會標明。
(function (root) {
'use strict';
const D = root.D || (require('./auto.js'), require('./data.js').D);
const T = `
k1|1957 年首枚人造衛星就係靠煤油引擎送上去。|A kerosene engine lifted the first satellite in 1957.
k2|燃料流過噴嘴壁先入燃燒室，一邊散熱一邊預熱。|Fuel runs through the nozzle wall before it burns, cooling the metal on the way.
c9|2010 年有火箭用九台引擎首飛，一台壞咗都仲去到軌道。|A nine-engine rocket first flew in 2010. It can lose one and still reach orbit.
k3|1980 年代蘇聯嘅分級燃燒引擎，燃燒室壓力超過 250 個大氣壓。|Soviet staged-combustion engines of the 1980s ran above 250 atmospheres.
hv|2004 年首飛嘅重型火箭，將三枚一級並排綁埋。|A heavy rocket that first flew in 2004 straps three first stages side by side.
m1|2019 年，全流量分級燃燒引擎第一次真正升空，做咗短距離跳躍。|In 2019 a full-flow staged-combustion engine left the ground for the first time, on a short hop.
c33|2023 年首次全箭試飛用 33 台引擎，有幾台中途熄咗。|The first full test flight in 2023 used 33 engines. Several went out on the way up.
m2|2024 年公布嘅新版甲烷引擎，推力過 270 噸，外露管線少好多。|A methane engine shown in 2024 passes 270 tonnes of thrust with far less exposed plumbing.
hy|1963 年第一枚用液氫嘅上面級入軌，後來帶人去月球。|A hydrogen-fuelled upper stage reached orbit in 1963. The same fuel later took crews to the Moon.
ion|1998 年一艘探測船用離子引擎行咗成個主要任務。|A probe launched in 1998 used an ion engine for its main propulsion.
ref|兩艘飛船喺軌道上大量過油仲未有人做過，暫定 2028 年。|Nobody has yet moved propellant in bulk between ships in orbit. 2028 is our guess.
fsw|1991 年英國發明，1999 年開始用嚟焊火箭燃料箱。|Invented in Britain in 1991 and first used on rocket tanks in 1999.
prn|2013 年起，太空公司開始用 3D 打印機印引擎燃燒室。|Space firms began printing engine chambers in metal around 2013.
cf|2017 年起，有小型火箭全箭用碳纖造。|A small rocket with an all-carbon-fibre body has flown since 2017.
ss|2019 年有火箭公司放棄碳纖，改用平好多嘅不鏽鋼。|In 2019 one rocket maker dropped carbon fibre for much cheaper stainless steel.
tps|穿梭機 1981 年首飛，底部貼咗兩萬幾塊隔熱瓦。|The Space Shuttle first flew in 1981 with more than 20,000 heat tiles.
cast|2020 年起，有車廠用 6,000 噸壓鑄機一次過壓出成個車尾。|From 2020 one carmaker pressed a whole rear underbody in a 6,000-tonne machine.
isr|2021 年火星上有儀器用二氧化碳造出氧氣，總共 122 克。大規模做仲係推算。|An instrument on Mars made 122 grams of oxygen from the air between 2021 and 2023. Doing it at scale is still a projection.
tel|早期火箭用無線電將震動同壓力讀數傳返地面。|Early rockets sent vibration and pressure readings home by radio.
avi2|穿梭機用四部電腦投票，再加一部後備。|The Shuttle had four computers vote on each command, with a fifth in reserve.
cap|1978 年第一艘無人貨船自動對接太空站。|The first uncrewed cargo ship docked with a space station in 1978.
rl|2015 年 12 月，第一枚軌道火箭嘅一級返到陸地企穩。|In December 2015 the first stage of an orbital rocket landed upright.
net|2019 年 5 月，第一批 60 粒寬頻衛星升空。|The first batch of 60 broadband satellites went up in May 2019.
lsr|衛星之間用雷射傳數據，遠洋上空都唔使地面站。|Satellites pass data by laser, so they work far from any ground station.
cell|2024 年開始有衛星可以直接同普通手機傳短訊。|From 2024 satellites could carry texts to and from ordinary phones.
dsp|1960 年代嘅探測船已經飛過金星同火星。|Probes had already flown past Venus and Mars in the 1960s.
crw|1961 年第一個人入軌，一圈 108 分鐘。|The first person reached orbit in 1961. The flight took 108 minutes.
qr|2021 年有一級火箭 27 日內飛兩次，之後愈縮愈短。|In 2021 one booster flew twice within 27 days. The gap has kept shrinking.
b1|2008 年有電動跑車裝咗 6,831 粒手提電腦電芯。|A 2008 electric sports car ran on 6,831 laptop-type cells.
mot2|1997 年推出嘅混能車已經用永磁馬達。|A hybrid launched in 1997 already used a permanent-magnet motor.
b2|冷卻液貼住每排電芯行，快充都唔會過熱。|Coolant runs past each row of cells, so fast charging does not overheat them.
b3|2017 年有平價電動車投產，第一季只交到幾百架，之後先慢慢爬升。|A cheaper electric car entered production in 2017 and only a few hundred were delivered that quarter.
lfp|唔用鈷同鎳，平啲亦冇咁易着火，2020 年起大量裝車。|No cobalt or nickel, cheaper and harder to set alight. Carmakers adopted it widely from 2020.
b4|多間車廠話 2027 至 2030 年量產，到 2026 年仲未見到大規模出貨。|Several carmakers promise it between 2027 and 2030. It is not yet sold in volume.
sol|太陽能板由 2010 年到 2020 年平咗八成幾。|Solar modules fell more than 80% in price between 2010 and 2020.
grid|2017 年南澳有 100 兆瓦電池組，不足 100 日就起好。|South Australia got a 100 MW battery in 2017, built in under 100 days.
ad1|2014 年起，有車會自己跟車同保持喺行車線。|From 2014 some cars could follow traffic and hold their lane.
ad2|2026 年已有冇司機嘅的士，但只限部分城市。私家車全自動仲係推算。|Driverless taxis run in some cities by 2026. Full autonomy in private cars is still a projection.
s1|會計同倉存軟件由 1980 年代起入到辦公室。|Accounting and stock software reached offices in the 1980s.
s2|2006 年開始可以按鐘租用伺服器。|Servers could be rented by the hour from 2006.
s3|2012 年美國太空總署嘅論文將飛行器同佢嘅數碼分身連埋一齊。|A 2012 NASA paper tied each vehicle to a digital twin.
s4|一套系統管住上千架車或者衛星，邊架壞咗即刻知。|One system watches thousands of cars or satellites and flags the one that fails.
saas|1999 年有公司開始將銷售軟件放上網收月費。|In 1999 one firm put sales software online and charged by the month.
agl|2001 年 17 個程式員喺雪山寫低敏捷宣言。|Seventeen programmers wrote the Agile Manifesto at a ski resort in 2001.
ops|2009 年有相片網站公開話自己一日更新十次。|In 2009 a photo site told a conference it released code ten times a day.
ota|2012 年起，有電動車可以過夜下載新功能。|From 2012 an electric car could download new features overnight.
sec|2014 年有搜尋公司公開內部做法：公司網絡入面都唔會自動信任。|In 2014 a search company described how it stopped trusting its own office network.
cpl|2021 年起，AI 會喺編輯器入面幫手寫下一行。|Since 2021 AI has offered the next line of code inside the editor.
h1c|洗衣機同汽車入面都有細粒控制晶片。|Small control chips sit inside washing machines and cars.
h2c|1999 年有公司將自家顯示晶片叫做 GPU，呢個名由此流行。|A company launched its graphics chip as a “GPU” in 1999, and the name stuck.
rad|太空輻射會令記憶體跳錯位，設計時要加多幾重保險。|Radiation flips bits in memory, so space chips carry extra safeguards.
h3c|2016 年有搜尋公司公開自己造嘅 AI 晶片，之前已經用咗一年。|In 2016 a search company revealed the AI chip it had already used for a year.
h4c|將幾粒晶片疊埋封裝。2023 年 AI 晶片缺貨，樽頸就喺呢一步。|Several dies packed together. This step was the bottleneck in the 2023 AI chip shortage.
imm|鏡頭同晶圓之間加一層水，線條可以再幼啲。2006 年前後量產。|A film of water between lens and wafer allows finer lines. Production began around 2006.
fin|電晶體由平變成企身鰭片，2011 年公布，翌年上市。|The transistor stands up like a fin. Announced in 2011 and on sale the next year.
rv|2010 年由美國大學開始，任何人都可以免費用。|Started at a US university in 2010 and free for anyone to use.
hbm|2013 年第一代面世，將記憶體一層層疊高。|The first generation arrived in 2013, with memory stacked layer on layer.
euv|2019 年用於量產。每部機要用幾架貨機先運得晒。|In mass production since 2019. One machine fills several cargo planes.
pho|用光代替銅線連接晶片，2025 年起裝入數據中心交換機。|Light replaces copper between chips. It started reaching data-centre switches in 2025.
qnt|2019 年有團隊話量子晶片贏咗超級電腦，但實際用途仲好少。|A team claimed in 2019 that a quantum chip beat a supercomputer. Practical uses are still few.
a1|2012 年有神經網絡喺圖像比賽大勝，錯誤率一下子跌咗約四成。|In 2012 a neural network won an image contest by cutting errors about 40%.
a2|2020 年有模型用 1,750 億個參數，寫文似模似樣。|A 2020 model with 175 billion parameters wrote passable prose.
a3|2025 年起，AI 開始識自己分步驟完成工作，但仲會出錯。|From 2025 AI began to carry out multi-step work alone, with mistakes.
hum|將視覺、語言同動作放入同一個模型，機械人先識應付新環境。|One model for sight, language and movement lets a robot cope with new places.
ml|1997 年電腦贏咗世界棋王，同期銀行已經用統計模型審批貸款。|A computer beat the world chess champion in 1997. Banks were already scoring loans with statistics.
big|2006 年有開源工具可以將計算分散到上千部普通電腦。|An open-source tool from 2006 spreads work over thousands of ordinary machines.
spk|2011 年起，手機聽得明人講嘢。|Phones began to understand speech in 2011.
gd|軟件自己試幾千個形狀，飛機隔板輕咗差唔多一半。|Software tried thousands of shapes and made an aircraft partition almost half as heavy.
tfm|2017 年一篇八人論文提出，之後嘅大型模型幾乎全部用佢。|Eight researchers proposed it in 2017. Almost every large model since uses it.
rl2|2016 年有程式自己同自己捉圍棋，之後贏咗世界冠軍。|In 2016 a program that had trained by playing itself beat a Go world champion.
sci|2020 年 AI 預測蛋白質形狀，準到同做實驗差唔多。2024 年攞到諾貝爾獎。|In 2020 AI predicted protein shapes almost as well as experiments. The work won a Nobel Prize in 2024.
wm|AI 喺自己造嘅虛擬世界練習，再搬去真實環境。成熟時間係推算。|AI practises in a world it generates, then acts in the real one. The date it matures is a projection.
odc|2026 年已有公司申請發射運算衛星，未有大規模營運。|Firms had filed plans for computing satellites by 2026. None runs at scale.
rob|1961 年第一部工業機械臂入咗美國車廠，負責搬熱鑄件。|The first industrial arm joined a US car plant in 1961, lifting hot castings.
ltn|日本車廠嘅做法，1990 年一本書將佢帶到全世界。|A Japanese carmaker’s method that a 1990 book spread around the world.
mes|1992 年開始有統一名稱，每個工序做到邊都即時知。|Named in 1992. It tracks every step on the floor as it happens.
mv|1980 年代起，相機開始代替人眼檢查零件。|Cameras began to replace eyes on inspection lines in the 1980s.
agv|2012 年有網購公司用 7.75 億美元買起一間倉庫機械人公司。|An online shop paid $775 million for a warehouse robot maker in 2012.
cob|2008 年丹麥賣出第一部唔使圍欄嘅機械臂。|Denmark sold the first robot arm that needs no safety cage in 2008.
dtw|起廠之前先喺電腦行一次成條線，撞位同樽頸早早搵到。|The whole line runs on a computer first, so clashes show up before anything is built.
pmt|感應器聽到軸承聲音唔對，就喺壞之前換。|Sensors hear a bearing going wrong and it is changed before it fails.
drk|2001 年日本有機械人廠話可以三十日冇人睇住生產。|A Japanese robot maker was reported in 2001 to run its plant for 30 days without staff.
hfac|2024 年起，有車廠試用人形機械人搬零件，規模仲好細。|Carmakers have tried humanoid robots for moving parts since 2024, on a small scale.
slf|仲未有。諗法係機械人自己造機械人，先可以喺火星起城市。|It does not exist yet. The idea is robots that build robots, which a city on Mars would need.
`;
D.TB = {}; for (const l of T.trim().split('\n')) { const [k, z, e] = l.split('|'); D.TB[k] = [z, e]; }
if (typeof module !== 'undefined') module.exports = D.TB;
})(typeof window === 'undefined' ? global : window);
