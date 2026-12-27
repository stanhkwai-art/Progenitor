// 第二十二版：交易所、新增 69 間上市公司、2002 年之前嘅走勢。冇邏輯，只係資料。
// 市值係真實公司嘅約數（十億美元），中間按直線推算；來源同邊啲係估算見 SOURCES.md「第二十二版」。只可以加喺尾。
(function (root) {
'use strict';
const D = root.D || require('./data.js').D;
// ── 交易所 ── ix 指數名（虛構），duty 買入印花稅
D.EX = {
  ny: { n: ['紐約', 'New York'], s: 'NY', ix: ['紐約大盤', 'New York Broad'] }, nas: { n: ['納斯達', 'Nasdeck'], s: 'NAS', ix: ['納斯達科技', 'Nasdeck Tech'] },
  tyo: { n: ['東京', 'Tokyo'], s: 'TYO', ix: ['東京二二五', 'Tokyo 225'] }, lon: { n: ['倫敦', 'London'], s: 'LON', ix: ['倫敦一百', 'London 100'], duty: .005 },
  hk: { n: ['香港', 'Hong Kong'], s: 'HK', ix: ['恆昇', 'Hang Sing'], duty: .001 }, cn: { n: ['上海同深圳', 'Shanghai and Shenzhen'], s: 'CN', ix: ['滬深三百', 'China 300'] }, tw: { n: ['台北', 'Taipei'], s: 'TW', ix: ['台北加權', 'Taipei Weighted'] }, kr: { n: ['首爾', 'Seoul'], s: 'KR', ix: ['首爾綜合', 'Seoul Composite'] },
  eu: { n: ['巴黎、法蘭克福、阿姆斯特丹', 'Paris, Frankfurt and Amsterdam'], s: 'EU', ix: ['歐洲藍籌', 'Euro Blue Chip'] }, oth: { n: ['孟買、悉尼、新加坡', 'Mumbai, Sydney and Singapore'], s: 'APAC', ix: ['亞太其他', 'Other Asia-Pacific'] }
};
// 原有五十間喺邊度買賣
const X0 = { ny: 'del brg see rou uni sal whi old aeg wan', nas: 'msf goo met app amz sil zen cor bnd brl trs mem opn pen tsa spx bai qui sky cer ring', tyo: 'sny sof mei mih', hk: 'shj npg cfg xia', cn: 'nin', tw: 'pek fox', kr: 'han buk hyu', eu: 'lum sap rhn ren eur' };
for (const x in X0) for (const i of X0[x].split(' ')) if (D.STK[i]) D.STK[i].ex = x;
D.STK.brg.ex = 'nas'; D.STK.vir.ex = 'ny';
// id|行業|國家|交易所|中文名|英文名|中文簡介|英文簡介|股數（十億）|波幅|市值|2002 年之前
const T = `
ibm|ai|us|ny|國際商機|IBN Machines|大型電腦、顧問同企業 AI|Mainframes, consulting and AI for business|.94|.06|2002:200 2003:130 2008:145 2010:165 2013:225 2016:140 2020:115 2023:125 2025:205 2026.75:240|1998:120 1999.5:240 2001:180
nec|ai|jp|tyo|日電氣|NEQ|人臉識別、海底電纜同衛星部件|Face recognition, undersea cables and satellite parts|1.33|.08|2002:17 2004:14 2009:5 2012:4 2018:7 2021:14 2024:17 2025:27 2026.75:35|1998:17 2000.25:48 2001:28
fuj|ai|jp|tyo|富士通達|Fujitsoo|超級電腦同政府系統|Supercomputers and government systems|1.8|.07|2002:15 2004:13 2009:9 2012:11 2018:14 2021:30 2024:28 2025:37 2026.75:45|1998:20 2000.25:62 2001:28
hit|ai|jp|tyo|日力製作所|Hitachee|鐵路、電網同工業 AI|Railways, power grids and industrial AI|4.5|.07|2002:25 2006:23 2009:10 2014:36 2020:38 2022:50 2024:78 2025:117 2026.75:135|1998:24 2000.25:43 2001:31
rel|ai|uk|lon|勵訊思|RELEX|法律、科研同風險數據，靠 AI 分析|Legal, science and risk data, analysed with AI|1.85|.05|2002:21 2008:27 2009:17 2015:36 2018:44 2023:58 2025:92 2026:62 2026.75:55|1998:23 2000:17 2001:22
nav|ai|kr|kr|那威爾|Neighver|韓國搜尋、購物同語言模型|Korean search, shopping and language models|.16|.1|2002.75:.4 2005:2 2007.75:12 2010:8 2014:24 2018:20 2021.5:58 2023:25 2025:22 2026.75:27|
ifl|ai|cn|cn|科大訊非|iFlytech|中文語音識別同教育 AI|Chinese speech recognition and AI for schools|2.3|.11|2008.25:.4 2012:1.6 2015.5:7 2018:12 2021.5:22 2023:17 2024.5:13 2026.75:16|
sns|ai|cn|hk|商湯姆|SenseTimes|電腦視覺同生成式 AI|Computer vision and generative AI|35|.14|2022:26 2022.75:7 2024:4 2025:7.5 2026.75:10|
crw|ai|us|nas|核心織網|CoreWeaver|出租 AI 晶片算力|Rents out computing power on AI chips|.5|.17|2025.25:19 2025.5:78 2026:42 2026.75:55|
tel|chp|jp|tyo|東京威勵|Tokyo Elektra|蝕刻同塗膜設備，每間晶圓廠都要用|Etching and coating machines every fab needs|.46|.1|2002:9 2007:13 2009:6 2013:8.5 2017:22 2020:35 2021.75:77 2022.75:45 2024.25:120 2025.25:62 2026.75:125|1998:6 2000.25:24 2001:12
rns|chp|jp|tyo|瑞薩士|Renesash|汽車微控制器，車廠缺佢唔得|The microcontrollers inside most cars|1.85|.1|2003.5:6 2006:4 2010:4 2012:1.5 2017:15 2020:10 2022:22 2024:31 2025.25:22 2026.75:31|
adv|chp|jp|tyo|愛德萬利|Advantex|測試 AI 晶片嘅機器|Machines that test AI chips|.74|.12|2002:7 2006:9 2009:2.2 2016:2 2020:10 2022:13 2024:32 2025.25:33 2026:95 2026.75:115|1998:3 2000.25:20 2001:10
txi|chp|us|nas|德洲儀器|Texan Instruments|模擬晶片，工廠同汽車用得最多|Analogue chips for factories and cars|.91|.07|2002:45 2004:50 2009:22 2014:48 2018:105 2021:170 2024:155 2026.75:190|1998:19 2000.25:135 2001:80
inf|chp|de|eu|英飛零|Infinion|電動車功率晶片|Power chips for electric cars|1.3|.1|2002:14 2006:7 2009:1.2 2014:11 2018:30 2021.75:60 2024:46 2025:45 2026.75:65|2000.25:44 2001:24
sfc|sw|us|ny|賽富時代|Salesforge|網上客戶管理軟件|Customer management software, all online|.95|.08|2004.5:1.6 2008:7 2012:20 2016:52 2020:160 2021.75:280 2023:130 2024.75:300 2025.5:255 2026.75:195|
adb|sw|us|nas|奧多比比|Adobi|設計軟件，改做月費制|Design software, now sold by subscription|.42|.08|2002:8 2008:22 2013:19 2018:100 2021.75:300 2022.75:130 2024:270 2025:180 2026.75:120|1998:2.6 2000.5:15 2001:12
sge|sw|uk|lon|賽吉|Sagee|中小企會計軟件|Accounting software for small firms|.98|.06|2002:4 2007:6 2009:4 2015:8 2020:10 2024:15 2025:16 2026.75:12|1998:2 2000.25:16 2001:5.5
trm|sw|jp|tyo|趨勢科創|Trend Makro|防毒同雲端保安|Antivirus and cloud security|.14|.07|2002:3.5 2007:4 2009:4.5 2014:4.4 2020:7.5 2022:7.5 2024:7 2025:10 2026.75:6|1999:3 2000.25:18 2001:6
nri|sw|jp|tyo|野村總研所|Nomuro Research|證券同銀行系統|Systems for brokers and banks|.57|.06|2002:5 2006:7 2009:3.6 2014:7 2018:11 2021:24 2024:17 2025:23 2026.75:20|
cap|sw|fr|eu|凱捷思|Capgemina|歐洲最大電腦顧問之一|One of Europe’s largest IT consultants|.17|.07|2002:8 2003:3 2007:10 2009:5 2015:14 2021.75:41 2024:39 2025:27 2026.75:22|1998:7 2000.25:30 2001:15
ify|sw|in|oth|印孚思|Infosyz|印度軟件外判|Software outsourcing from India|4.15|.07|2002:5 2006:22 2009:18 2012:30 2018:36 2021.75:100 2023:75 2025:85 2026.75:62|1998:.6 2000.25:19 2001:8
srv|sw|us|ny|服務即時|ServiceNew|企業工作流程同 AI 助手|Office workflow software with AI agents|1.04|.09|2012.5:3 2016:12 2020:55 2021.75:135 2022.75:75 2025:215 2026.75:125|
cws|sw|us|nas|群擊|CrowdStryke|雲端網絡保安|Cloud cybersecurity|.25|.12|2019.5:13 2021.75:60 2023:25 2024.5:90 2024.75:62 2026.75:120|
hon|car|jp|tyo|本畑汽車|Hondo|汽車、電單車同小型飛機|Cars, motorbikes and small jets|4.7|.06|2002:39 2007:68 2009:39 2014:70 2018:62 2020:46 2022:49 2024:58 2025:44 2026.75:42|1998:35 2000:38 2001:36
nis|car|jp|tyo|日燦汽車|Nissun|第一批平價電動車嘅車廠|Built one of the first affordable electric cars|3.5|.09|2002:24 2006:47 2009:15 2014:38 2018:42 2020:22 2022:19 2024:14 2025:11 2026.75:8.5|1998:10 2000:15 2001:23
bmw|car|de|eu|寶駿馬|BMV|豪華車，早期押注碳纖電動車|Luxury cars, with an early carbon-fibre electric model|.63|.07|2002:23 2007:40 2009:18 2015:80 2018:67 2020.25:32 2022:67 2025:51 2026.75:55|1998:18 2000:19 2001:21
mbz|car|de|eu|平致|Mercedez-Bends|豪華車，曾經入股電動車初創|Luxury cars, and once a backer of an EV startup|.96|.07|2002:45 2007.75:100 2009:28 2015:97 2018:90 2020.25:32 2022:85 2024:72 2026.75:58|1998.75:85 2000:70 2001:45
ast|car|uk|lon|阿士頓馬汀|Aston Marten|英國跑車廠，成日要集資|British sports cars, often raising cash|.95|.17|2018.75:5.4 2019.75:1.4 2021:3.1 2022.75:.8 2023.5:3 2025:1.2 2026.75:.8|
gly|car|cn|hk|吉俐汽車|Geelee|中國車廠，母公司買咗瑞典品牌|Chinese carmaker whose parent bought a Swedish brand|10|.12|2003:.3 2009:.8 2010:3.5 2014:3.5 2018:29 2020:18 2021:33 2023:14 2025:21 2026.75:26|
sus|car|jp|tyo|鈴本汽車|Suzuku|小型車，印度銷量第一|Small cars, and the market leader in India|1.93|.07|2002:6 2007:16 2009:7 2015:17 2018:28 2020:20 2023:17 2024:22 2026.75:26|1998:4.5 2000:7 2001:5.5
lgs|bat|kr|kr|LJ 新能源|LJ Energy|南韓最大車用電池廠|South Korea’s largest car battery maker|.234|.11|2022.25:85 2022.75:97 2024:73 2025.25:57 2026.75:72|
sdi|bat|kr|kr|三昇 SDI|Samsong SDI|方形電池同固態電池試產|Prismatic cells and trial solid-state cells|.08|.11|2002:3 2007:3 2010:7 2016:5 2018:12 2021.75:44 2023:34 2025.25:9 2026.75:24|1998:1.4 2000:1.7 2001:2
pan|bat|jp|tyo|松上電器|Panasonik|圓柱電池，同電動車廠合夥設廠|Cylindrical cells, made in a shared plant with an EV maker|2.33|.08|2002:27 2006:48 2009:27 2012.75:12 2018:36 2020:22 2022:26 2025:25 2026.75:40|1998:33 2000:55 2001:40
yua|bat|jp|tyo|湯淺川 GS|GS Yuassa|汽車電池，亦供應太空站電池|Car batteries, and cells for the space station|.1|.12|2004.25:.8 2008:1.3 2009.5:3.4 2012:2.2 2016:1.7 2020:1.7 2024:1.4 2026.75:3|
smm|bat|jp|tyo|住好金屬礦山|Sumitoma Metal|鎳礦同電池正極料|Nickel mines and battery cathodes|.27|.09|2002:2.6 2006:7.5 2007.75:13 2009:5 2014:7.5 2018:13 2021:13.5 2024:8 2026.75:18|1998:2 2000:1.7 2001:2.4
rio|bat|uk|lon|力托礦業|Rio Tanto|鐵、銅同鋰礦|Iron, copper and lithium mines|1.62|.07|2002:22 2005:35 2008.25:150 2009:32 2011:135 2016:48 2018:90 2021.5:145 2024:118 2026.75:150|1998:14 2000:24 2001:19
gln|bat|uk|lon|嘉能寶|Glencorp|剛果鈷礦同全球商品貿易|Congo cobalt and global commodity trading|12|.1|2011.5:58 2014:69 2016:19 2018:76 2020.25:24 2022.25:87 2025:52 2026.75:78|
jmt|bat|uk|lon|莊信萬風|Johnson Mathey|催化劑同氫能，試過做電池料|Catalysts and hydrogen, once a battery hopeful|.17|.07|2002:3 2008:7.5 2009:3.2 2014:11 2018:9 2021.5:8.4 2024:3.8 2026.75:4.6|1998:2 2000:2.7 2001:3.2
ant|bat|uk|lon|安托法加|Antofagusta|智利銅礦，倫敦上市|Chilean copper, listed in London|.986|.1|2002:1.6 2006:7 2008:14 2009:6 2011:25 2016:6.5 2018:13 2021:21 2024:21 2026:43 2026.75:46|1998:.9 2000:1.3 2001:1.2
sqm|bat|cl|ny|智利鋰化工|SQN Lithium|鹽湖鋰，成本全球最低之一|Salt-flat lithium at some of the lowest costs|.286|.12|2002:.6 2006:3 2008.5:12 2012:15 2016:5 2018:15 2020.25:6 2022.5:28 2025:10.5 2026.75:20|1998:.9 2000:.7 2001:.6
gan|bat|cn|cn|贛峰鋰業|Ganfong|由提煉鋰做到固態電池|From refining lithium to solid-state cells|2|.14|2010.75:1.1 2015:1.8 2017.75:10 2019:4 2021.75:40 2024:10 2025.25:8.5 2026.75:18|
pls|bat|au|oth|皮巴拉礦業|Pilbarra Minerals|澳洲硬岩鋰礦|Hard-rock lithium in Australia|3.2|.16|2009:.02 2014:.04 2016.5:.7 2018:1.5 2020.25:.4 2022.75:9.5 2024:7.5 2025.25:3 2026.75:9.5|
fcx|bat|us|ny|自由江銅金|Freeport McMoRun|印尼同美國銅礦|Copper mines in Indonesia and America|1.44|.11|2002:2 2007:22 2008.5:43 2009:9.5 2011:55 2016:6 2018:28 2020.25:10 2022.25:70 2025:56 2026.75:84|1998:2.6 2000:3 2001:1.3
bas|bat|de|eu|巴思夫|BASV|化工巨頭，做正極材料|Chemicals giant that also makes cathode materials|.89|.06|2002:22 2008:70 2009:35 2014:100 2018:105 2020.25:44 2022:63 2024:47 2026.75:49|1998:22 2000:29 2001:27
qsc|bat|us|ny|量子態電池|QuantumSkape|固態電池初創，未有收入|Solid-state battery startup with little revenue|.57|.19|2020.75:6 2021:38 2022:9 2023:2.5 2025:2.6 2025.75:9 2026.75:5|
bae|spa|uk|lon|貝宜系統|BAF Systems|潛艇、戰機同衛星|Submarines, fighter jets and satellites|3|.06|2002:14 2003.25:6 2008:34 2010:19 2016:23 2020:26 2022:24 2024:44 2025.5:77 2026.75:85|1998:12 2000:15 2001:16
rol|spa|uk|lon|勞斯萊士|Rolls-Royes|飛機引擎同太空核反應堆研究|Jet engines and research on space reactors|8.4|.1|2002:4 2003.25:1.9 2008:19 2009:9 2013.75:35 2016:17 2020:17 2020.75:3.5 2023:10 2024:33 2025.5:112 2026.75:135|1998:6 2000:5 2001:5
nor|spa|us|ny|諾斯羅普曼|Northrup Gruman|太空望遠鏡、固體火箭同轟炸機|Space telescopes, solid rockets and bombers|.143|.06|2002:12 2008:27 2009:14 2014:25 2018:54 2022:62 2024:70 2026.75:83|1998:8 2000:3.7 2001:6
rtx|spa|us|ny|雷霆神科技|RTZ|引擎、雷達同太空衣|Engines, radar and spacesuits|1.33|.06|2002:30 2007.75:76 2009:46 2014:104 2018:105 2020.25:80 2022:130 2023.75:105 2025:155 2026.75:245|1998:17 2000:30 2001:37
tha|spa|fr|eu|泰雷斯|Thalez|衛星同雷達|Satellites and radar|.206|.06|2002:6 2008:12 2010:8 2015:11 2018:23 2021:19 2024:31 2025.5:60 2026.75:57|1998:5 2000:6.5 2001:8
saf|spa|fr|eu|賽鋒|Safrane|飛機引擎，亦合夥造歐洲火箭|Jet engines, and a partner in Europe’s rockets|.42|.07|2005.5:8 2009:5 2014:28 2018:44 2020:66 2020.25:35 2024:75 2025.5:130 2026.75:150|
ihi|spa|jp|tyo|石川嶋重工|IHJ|日本火箭渦輪泵|Turbopumps for Japan’s rockets|1.06|.1|2002:2.1 2006:4 2009:1.6 2014:6.5 2018:5 2021:3.2 2024:3 2025:9 2026.75:22|1998:2.3 2000:1.7 2001:2.6
khi|spa|jp|tyo|川琦重工|Kawasake Heavy|火箭整流罩同機械臂|Rocket fairings and robot arms|.84|.1|2002:1.5 2007:7 2009:3.3 2014:7 2018:6.5 2021:3.7 2024:3.8 2025.5:12 2026.75:15|1998:2.7 2000:1.7 2001:1.9
isp|spa|jp|tyo|愛太空|iSpaze|月球登陸初創，兩次登月都失敗|Moon-lander startup, unsuccessful on its first two attempts|.105|.2|2023.5:1.1 2024:.5 2025.25:.6 2025.75:.3 2026.75:.4|
hwa|spa|kr|kr|韓樺航天|Hanwa Aerospace|南韓火箭引擎同火炮|South Korea’s rocket engines and artillery|.0515|.13|2002:.2 2006:1.5 2010:5.5 2014:2.8 2018:1.3 2022:2 2024:5 2025.5:30 2026.75:44|2000:.2 2001:.1
vod|sat|uk|lon|沃達峰|Vodafon|歐洲同非洲流動網絡|Mobile networks across Europe and Africa|23.5|.06|2002:170 2003:120 2007.75:200 2009:105 2014:180 2014.25:98 2018:84 2020:52 2023:28 2025:22 2026.75:34|1998:22 2000.25:360 2001:240
btg|sat|uk|lon|英倫電訊|BTT Group|英國固網，合夥搞低軌衛星|Britain’s fixed network, now a satellite partner|9.8|.07|2002:31 2007:50 2009:9.5 2015:57 2018:36 2020:25 2022:23 2024:15 2025.5:26 2026.75:27|1998:50 2000:155 2001:55
ntt|sat|jp|tyo|日本電訊電話|NTD|日本最大電訊，研究太空光通訊|Japan’s largest telecom, working on optical links in space|82|.05|2002:52 2005:70 2009:68 2014:62 2018:97 2021:93 2024:103 2025:86 2026.75:85|1998:140 2000.25:240 2001:110
kdd|sat|jp|tyo|凱迪迪愛|KDDY|日本流動網絡，早早接入衛星|A Japanese mobile network that linked to satellites early|3.8|.05|2002:8 2007:30 2009:29 2015:60 2018:62 2021:69 2024:66 2026.75:65|2000.75:22 2001:16
sjs|sat|jp|tyo|天空完滿衛星|Sky Perfekt SAT|亞洲最大衛星營運商之一|One of Asia’s larger satellite operators|.283|.09|2007.25:1.4 2009:1.4 2014:1.9 2018:1.4 2021:1.4 2024:1.7 2025:1.7 2026.75:5|
sgt|sat|sg|oth|星電信|Singtell|東南亞電訊同數據中心|Telecoms and data centres in South-East Asia|16.5|.05|2002:16 2007.75:44 2009:28 2015:49 2018:43 2020.75:26 2024:30 2025.5:50 2026.75:60|1998:22 2000:28 2001:23
skt|sat|kr|kr|SJ 電訊|SJ Telecom|南韓流動網絡同 AI 投資|South Korean mobile network with AI stakes|.215|.06|2002:18 2007:18 2009:12 2014:17 2018:18 2021:18 2022:10 2024:8 2026.75:13|1998:4 2000.25:35 2001:18
dte|sat|de|eu|德意志電訊|Deutsche Telekon|德國電訊，控制美國流動網絡|German telecom that controls a US carrier|4.9|.05|2002:72 2003:52 2008:92 2009:65 2012:50 2018:82 2021:87 2024:119 2025.25:180 2026.75:160|1998:50 2000.25:300 2001:90
att|sat|us|ny|美利堅電話電報|AT&D|美國電話公司，同手機衛星初創合作|A US phone company working with a phone-satellite startup|7.1|.05|2002:130 2003:90 2007.5:245 2009:165 2016:215 2018:235 2020:285 2023:138 2025:165 2026.75:180|1998:70 2000:165 2001:160
cmo|sat|cn|hk|中國流動|China Mobil|全球客戶最多嘅流動網絡|More mobile customers than any other network|21.5|.05|2002:60 2005:65 2007.75:390 2009:195 2015:270 2018:205 2021:122 2024:180 2025.5:240 2026.75:220|1998:20 2000.25:130 2001:100
eut|sat|fr|eu|歐衛通|Eutelsad|歐洲衛星公司，2023 年併入低軌星座|European satellites, merged with a low-orbit fleet in 2023|1.2|.11|2006:3.4 2010:7 2014:6.9 2016:7 2018:5.3 2021:2.7 2023:1.9 2025:.9 2025.25:3 2026.75:3.4|
via|sat|us|nas|衛迅|Viasad|軍用同機上衛星上網|Satellite internet for planes and armies|.135|.12|2002:.35 2007:1 2010:1.4 2015:3.1 2019.5:5.2 2021:2.6 2023:2.4 2025:1.1 2026:4.8 2026.75:6|1998:.1 2000.25:.5 2001:.3
gsa|sat|us|nas|環球星|Globalstarr|手機緊急衛星訊息|Emergency satellite messages for phones|.127|.14|2006.75:1.1 2009:.1 2012:.2 2014.5:3.5 2018:1.4 2020.5:.6 2021:1 2022:2.1 2025:3.3 2026:7.7 2026.75:9.5|
ats|sat|us|nas|回聲星通訊|EchoStarr|衛星電視，賣頻譜俾火箭公司|Satellite TV, and sold spectrum to a rocket company|.288|.12|2008:3.5 2009:1.3 2014:4.3 2018:5.7 2021:2.1 2023:1.5 2024:3.6 2025.5:7 2026:31 2026.75:33|
`;
const P = s => s.trim() ? s.trim().split(' ').map(z => z.split(':').map(Number)) : null, NM = root.NAMES || require('./names.js').NAMES, NEW = [];
for (const r of T.trim().split('\n')) { const [id, sec, cy, ex, zh, en, xz, xe, sh, v, c, pre] = r.split('|'), caps = P(c); if (D.STK[id]) throw Error('dup ' + id); D.STK[id] = { sec, cy, ex, n: NM[id] || [zh, en], x: [xz, xe], sh: +sh, caps, v: +v, y0: caps[0][0], pre: P(pre), g: 2 }; NEW.push(id); }
D.STK2 = NEW;
// 原有公司喺開局之前嘅走勢（科網熱潮同爆煲）
const P0 = `msf:1998:200 2000:580 2001:260|app:1998:3 2000.25:21 2001:5|amz:1998:2 1999.9:32 2001:5|fox:1998:3 2000.25:12 2001:7|sil:1999.25:.7 2000.5:4 2001.9:9|zen:1998:2.8 2000.5:13 2001:5|cor:1998:120 2000.6:490 2001:210|bnd:1998:4 2000:115 2001:60|pek:1998:15 2000.25:68 2001:32|lum:1998:4 2000.25:18 2001:10|mem:1998:6 2000.5:50 2001:22|han:1998:5 2000.5:50 2001:25|buk:1998:1.5 1999.5:11 2001:2|sny:1998:36 2000.2:125 2001:63|del:1998:22 2000.7:245 2001:160|brg:1998:65 2000.2:540 2001:270|sof:1998:3 2000.15:190 2001:12|mei:1998:98 2000.3:185 2001:118|rou:1998:58 1999.4:72 2001:44|rhn:1998:27 2000:19 2001:18|hyu:1998:.8 1999.5:4.5 2001:2.4|ren:1998:7 2000:11 2001:12|sap:1998:35 2000.2:92 2001:43|whi:1998:1.1 2000:.9 2001:1|old:1998:47 2000:36 2001:55|aeg:1998:20 2000.2:7 2001:15|eur:2000.5:15 2001:18|mih:1998:14 2000:11 2001:14`;
for (const s of P0.split('|')) { const k = s.indexOf(':'); D.STK[s.slice(0, k)].pre = P(s.slice(k + 1)); }
// ── 關係 ──
const pr = s => s.split(' ').map(x => x.split('-'));
D.SUPL.push(...pr('tel-pek tel-han tel-buk tel-mem adv-sil adv-pek rns-mei rns-hon rns-nis inf-bmw inf-hyu inf-rhn txi-uni pan-tsa lgs-uni lgs-tsa sdi-bmw sdi-opn smm-pan rio-rou gln-tsa gln-buk sqm-lgs gan-tsa gan-bmw pls-gan fcx-tsa bas-rhn yua-mih yua-hon khi-mih ihi-mih rtx-eur saf-eur saf-old rol-eur nor-spx sil-crw crw-msf crw-met ifl-cmo cws-goo sfc-amz adb-msf spx-kdd spx-dte sky-att sky-vod gsa-app ibm-btg nri-sof srv-msf cap-eur ify-mbz'));
D.COMP.push(...pr('ibm-msf ibm-hit nec-fuj nec-hit nav-goo ifl-bai sns-ifl crw-del tel-lum rns-inf txi-inf sfc-msf sfc-sap adb-app sge-sap trm-cws cap-ify srv-sfc hon-mei hon-nis bmw-mbz bmw-tsa mbz-tsa ast-bmw gly-cfg sus-hon lgs-nin sdi-lgs pan-lgs yua-pan smm-gln rio-fcx rio-gln ant-fcx sqm-whi gan-whi pls-sqm jmt-bas qsc-sdi bae-aeg bae-tha nor-aeg nor-old rtx-saf rtx-rol ihi-khi isp-aeg hwa-mih vod-btg vod-dte ntt-kdd ntt-sof sgt-vod skt-han att-cer cmo-ntt eut-via eut-spx via-ring gsa-ring gsa-sky ats-spx sjs-eut'));
// ── 業務組合：只寫同遊戲八個市場有關嘅部分 ──
const M = (s, o) => { for (const i of s.split(' ')) D.MIX[i] = o; };
M('sfc adb sge trm nri cap ify srv cws', [[2002, { sw: 95 }]]); M('tel rns adv txi inf', [[2002, { chp: 90 }]]); M('ibm', [[2002, { sw: 45, chp: 5 }], [2014, { sw: 60 }], [2026, { sw: 65, ai: 12 }]]); M('nec fuj', [[2002, { sw: 45, chp: 12 }], [2014, { sw: 65 }], [2026, { sw: 70, ai: 6 }]]); M('hit', [[2002, { sw: 18, chp: 8 }], [2026, { sw: 28, ai: 3 }]]); M('rel', [[2002, { sw: 20 }], [2026, { sw: 40, ai: 30 }]]); M('nav', [[2002, { sw: 60 }], [2026, { sw: 65, ai: 8 }]]); M('ifl sns', [[2008, { ai: 50 }], [2026, { ai: 80 }]]); M('crw', [[2025, { ai: 100 }]]);
M('hon sus mbz bmw ast', [[2002, {}], [2013, { car: 1 }], [2026, { car: 14 }]]); M('nis', [[2002, {}], [2011, { car: 2 }], [2026, { car: 5 }]]); M('gly', [[2003, {}], [2018, { car: 4 }], [2026, { car: 45 }]]); M('lgs', [[2022, { bat: 85 }]]); M('sdi', [[2002, {}], [2010, { bat: 40 }], [2026, { bat: 85 }]]); M('pan', [[2002, { bat: 3 }], [2016, { bat: 9 }], [2026, { bat: 12 }]]); M('yua', [[2004, { bat: 60 }]]); M('qsc', [[2020, { bat: 100 }]]); M('gan', [[2010, {}], [2026, { bat: 25 }]]);
M('via eut gsa sjs', [[2002, { net: 90 }]]); M('ats', [[2008, { net: 40 }]]); M('nor', [[2002, { lch: 4 }]]); M('ihi khi saf hwa', [[2002, { lch: 5 }]]); M('isp', [[2023, { lch: 20 }]]);
// ── 你自己都可以喺東京同倫敦上市（要求見來源；日圓、英鎊換成百萬美元）──
D.EXCH.tyo = { c: 'tyo', n: ['東京主板', 'Tokyo main board'], x: ['市值 1.7 億兼兩年共賺 1,700 萬；或者市值 6.8 億兼年收入 6,800 萬', '$170M value with $17M profit over two years, or $680M value with $68M revenue'], ok: (v, p, r) => v >= 170 && p >= 8.5 || v >= 680 && r >= 68, fl: 68, m: .97, from: 2002 };
D.EXCH.lon = { c: 'lon', n: ['倫敦主板', 'London main board'], x: ['市值 3,800 萬，公眾持股一成，唔要求賺錢；但估值通常平啲', '$38M value and a 10% float, with no profit test, though valuations tend to be lower'], ok: v => v >= 38, fl: 4, m: .88, from: 2002 };
})(typeof window === 'undefined' ? module.exports : window);
