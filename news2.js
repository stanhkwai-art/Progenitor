// 虛構新聞（同 news.js 嘅真實事件分開）。遊戲按公司、行業、城市同玩家狀況揀嚟用，同一局用過就唔再出，直到全部用完。
// 一行一款：類別|條件|年份|中文標題|英文標題|中文內文|英文內文|影響
// 類別 any 任何公司；chp、car 等 = 該行業公司；big 大公司；riv 一對對手；sup 一對供應商同客戶；one 冇主角；me 玩家公司（條件喺下面 IF）
// {a}{b} 公司，{c} 城市，{me} 玩家公司，{home} 總部城市，{l} 主業
(function (root) {
const D = root.D || require('./data.js').D;
const IF = {
  poor: S => S.cash < 25, rich: S => S.cash > 800, start: S => S.q < 12, debt: S => S.debt > 60, loved: S => S.rep > 65, hated: S => S.rep < 18, happy: S => S.mor > 80, sad: S => S.mor < 40,
  flew: S => S.st.ok > 0, flew10: S => S.st.ok > 9, fail: S => S.st.fail > 0, fail3: S => S.st.fail > 2, land: S => S.st.land > 0, cars: S => S.st.cars > 0, sats: S => S.sats > 0, sats2: S => S.sats > 500,
  list: S => !!S.list, priv: S => !S.list && S.q > 28, low: S => S.list && S.own < 40, ally: S => S.ally.length > 0, sub: S => S.sub.length > 0, many: S => S.lines.length > 2, solo: S => S.lines.length === 1 && S.q > 16, crew: S => S.pros.length > 7, few: S => S.pros.length < 3 && S.q > 8,
  spa: S => S.core === 'spa', car: S => S.core === 'car', sw: S => S.core === 'sw', chp: S => S.core === 'chp', ai: S => S.core === 'ai', noflew: S => S.st.ok === 0 && S.q > 24, shares: S => Object.values(S.stk).some(z => z.me > 0), tense: S => S.geo > 65, abroad: S => Object.keys(S.land).filter(c => S.land[c].some(p => p.o === 'me')).length > 2, stock: S => S.pkg.shr > 0
};
const TXT = `
chp|||{a} 新晶片良率超出預期|{a} chip yields beat hopes|每塊晶圓切到多兩成好貨，毛利即刻見好。|A fifth more good chips from each wafer lifts margins at once.|a+6
chp|||{a} 新製程良率偏低|{a} struggles with yields on its new process|工程師通宵執機，客戶開始問有冇後備供應商。|Engineers work nights while customers ask about a second source.|a-7
chp|||{a} 晶片設計有錯要重做|{a} must redo a chip design|一個細位寫錯，成批光罩要棄，遲半年出貨。|One small error scraps a full set of masks and costs six months.|a-6
chp|||{a} 加價一成，客戶照單全收|{a} raises prices 10% and customers pay|產能爆滿，邊個都唔敢講唔要。|Lines are full and nobody dares say no.|a+5
chp|||{a} 庫存升到十年新高|{a} stockpiles hit a ten-year high|客戶之前搶貨搶過籠，而家一齊停手。|Customers over-ordered and have now stopped together.|a-6
chp|||{a} 推出慳電晶片|{a} unveils a low-power chip|同樣速度用少三成電，手機同衛星廠最有興趣。|It uses 30% less power, which phone and satellite makers like.|a+4
chp|||{a} 清潔室漏氣，一批晶圓報廢|Gas leak spoils a batch of wafers at {a}|損失幾千萬，保險公司派人入廠。|Tens of millions are lost and insurers are on site.|a-4
chp|||{a} 同大學開設晶片學院|{a} opens a chip school with a university|全行都請唔夠人，不如自己教。|The industry is short of people, so it will train its own.|a+2
chp|||{a} 缺水要用水車運水|{a} trucks in water during a drought|晶圓廠一日用幾萬噸水，農民投訴被搶水。|A fab drinks tens of thousands of tonnes a day, and farmers object.|a-3
chp|||{a} 發現內鬼賣光罩圖|{a} finds an insider selling chip masks|警方喺機場截停一名工程師。|Police stopped an engineer at the airport.|a-3
chp||2010-|{a} 推出三維堆疊晶片|{a} stacks chips in three dimensions|平面縮唔落去，就向上起樓。|When you cannot shrink any more, you build upward.|a+5
chp||2016-|{a} 為衛星推出抗輻射版本|{a} offers a radiation-hard version|太空單價錢係普通版一百倍，但一年得幾千粒。|It costs a hundred times more and sells in the thousands.|a+2 @spa+1
ai||2012-|{a} 語音助理聽錯指令，訂咗二千卷廁紙|{a} assistant orders 2,000 toilet rolls by mistake|公司話會賠，用戶話留住都好。|The company will refund it. The customer may keep them.|a-1
ai||2015-|{a} 開源自家 AI 工具|{a} open-sources its AI tools|話想推動整個行業，對手話係想鎖住人才。|It says this helps the field. Rivals see a talent trap.|a+3
ai||2016-|{a} AI 睇醫學影像勝過專科醫生|{a} AI reads scans better than specialists|只限一種病，但醫院已經排隊試用。|It covers one disease, but hospitals are already queueing.|a+4
ai||2018-|{a} 招聘 AI 偏心男性被停用|{a} drops a hiring AI that favoured men|佢由舊履歷學返晒舊偏見。|It had learned old habits from old résumés.|a-3
ai||2020-|{a} 數據中心搶電，居民投訴電費貴|Residents blame {a} data centre for power bills|一座廠房用電等於一個細鎮。|One building uses as much as a small town.|a-2
ai||2022-|{a} 模型答錯問題，示範當場出醜|{a} AI gets a fact wrong in its own demo|股價跟住示範影片一齊跌。|The share price fell with the video still playing.|a-6
ai||2023-|{a} 同核電廠簽二十年供電約|{a} signs a 20-year nuclear power deal|AI 食電食到要自己養一座反應堆。|AI needs so much power it now has a reactor of its own.|a+3
ai||2023-|{a} 俾作家集體控告|Authors sue {a} together|佢哋話 AI 未問過就讀晒啲書。|They say the AI read their books without asking.|a-2
ai||2024-|{a} AI 助手識自己訂機票同報稅|{a} assistant books flights and files taxes|第一批用戶話好用，得一個去錯城市。|Early users love it, though one was sent to the wrong city.|a+5
ai||2025-|{a} 用 AI 寫咗自己四成程式碼|{a} says AI wrote 40% of its code|工程師話剩返六成先係最難。|Engineers say the other 60% is the hard part.|a+3
sw|||{a} 新系統升級撞死舊電腦|{a} upgrade breaks older computers|公司叫用戶先唔好開機，熱線打到爆。|It told users not to restart, and phone lines jammed.|a-4
sw|||{a} 轉做月費制|{a} moves to monthly fees|短期收入會跌，但客戶走唔甩。|Income dips for now, but customers stay put.|a+4
sw|||{a} 雲端服務死機五個鐘|{a} cloud goes down for five hours|網店、銀行同補習社一齊停擺。|Shops, banks and tutors all stopped.|a-4
sw|||{a} 搶到銀行大單|{a} wins a big bank|銀行舊系統四十年未換過，今次要逐行翻譯。|The old system is 40 years old and must be translated line by line.|a+4
sw|||{a} 防盜版太狠，正版客都入唔到|{a} copy protection locks out paying users|盜版用戶反而冇事。|Those with pirate copies had no trouble.|a-3
sw|||{a} 公布程式漏洞獎金|{a} pays hackers to report bugs|一個十五歲學生第一日就攞到五萬蚊。|A 15-year-old earned $6,000 on day one.|a+1
sw|||{a} 將客服搬去海外|{a} moves customer service abroad|慳到錢，但用戶滿意度跌咗兩級。|It saves money, though satisfaction drops two grades.|a+1
sw||2010-|{a} 流動程式下載過億|{a} app passes 100 million downloads|九成人冇俾錢，但廣告商好開心。|Nine in ten pay nothing, but advertisers are pleased.|a+5
sw||2015-|{a} 用戶資料放錯公開伺服器|{a} leaves user data on an open server|研究員發現之前，已經放咗三個月。|It sat there three months before a researcher noticed.|a-4
sw||2018-|{a} 工程軟件用喺火箭設計|{a} engineering software goes into rockets|一個月嘅風洞測試，而家一晚計完。|A month of wind tunnel tests now runs overnight.|a+3 @spa+1
car|||{a} 新車撞擊測試攞滿分|{a} car earns top crash marks|安全團隊用咗三年改車身。|The safety team spent three years on the frame.|a+4
car|||{a} 氣袋有問題要回收|{a} recalls cars over airbags|供應商換咗平料，冇通知車廠。|A supplier switched to a cheaper part and told nobody.|a-5
car|||{a} 新車預訂爆滿|{a} new model sells out before launch|交車期排到下年，黃牛開價加一成。|Waiting lists run into next year and scalpers ask 10% more.|a+6
car|||{a} 停產經典車款|{a} retires a classic|車迷排隊買最後一架，工人合照送別。|Fans queue for the last one and workers pose for a photo.|a+1
car|||{a} 自動焊接線全線停擺|Robot welders halt at {a}|軟件更新出錯，三千個工人提早放工。|A software update failed and 3,000 workers went home early.|a-3
car||2009-|{a} 電動車冬天續航得一半|{a} electric car loses half its range in winter|挪威車主親自拍片證明，工程師話會改暖氣。|A Norwegian owner filmed it. Engineers promise a better heater.|a-4 bat-1
car||2010-|{a} 充電站開到高速公路|{a} puts chargers along motorways|每二百公里一個，廁所仲乾淨過油站。|There is one every 200 km, with cleaner toilets than petrol stations.|a+4 @bat+1
car||2012-|{a} 用遙距更新修好剎車|{a} fixes its brakes over the air|車主瞓醒覺，架車就剎得快啲。|Owners woke up to cars that stop sooner.|a+4
car||2014-|{a} 輔助駕駛撞上路障|{a} driver aid hits a barrier|司機當時食緊飯盒，監管機構展開調查。|The driver was eating lunch. Regulators have opened a case.|a-5
car||2016-|{a} 用一體壓鑄慳七十件零件|{a} casts 70 parts as one|車身輕咗，維修師傅就頭痛。|The body is lighter, and repair shops are worried.|a+4
car||2020-|{a} 減價兩日賣清庫存|{a} price cut clears its lots in two days|啱啱買咗嘅車主去陳列室拉橫額。|Those who bought last week are protesting in the showroom.|a+2 @car-2
car||2022-|{a} 測試司機座位冇人嘅的士|{a} tests taxis with an empty driver seat|乘客話最怕唔係撞車，係冇人傾偈。|Passengers fear the silence more than a crash.|a+4 @ai+1
bat|||{a} 實驗室電池充電只要十分鐘|{a} lab battery charges in ten minutes|量產要三年，但車廠已經上門排隊。|Mass production is three years off, but carmakers are at the door.|a+6
bat|||{a} 電池倉起火燒足兩日|{a} battery warehouse burns for two days|消防話呢種火要慢慢等佢燒完。|Firefighters say you mostly have to let it burn.|a-7
bat|||{a} 同礦場簽十年供應約|{a} locks in ten years of supply from a mine|鎖定價錢，唔使再睇天做人。|Fixed prices mean it no longer lives by the market.|a+4
bat|||鹽湖水位下降，{a} 被要求減產|{a} told to pump less as salt lake falls|當地居民話羊都冇水飲。|Locals say their flocks have nothing to drink.|a-5
bat||2012-|{a} 開始回收舊電池|{a} starts recycling old batteries|九成五金屬攞得返，成本仲貴過新礦。|It recovers 95% of the metal, at more than the cost of mining.|a+3
bat||2016-|{a} 電池成本再跌一成|{a} cuts battery costs another 10%|電動車平過汽油車嘅日子又近一步。|The day electric cars cost less than petrol ones moves closer.|a+5 @car+1
bat||2020-|{a} 起電網級儲能站|{a} builds a grid-scale battery|落日之後供十萬戶用電四個鐘。|It powers 100,000 homes for four hours after sunset.|a+4
bat||2023-|{a} 固態電池樣板交付車廠|{a} hands solid-state samples to carmakers|更輕更安全，但一粒貴過成架電單車。|They are lighter and safer, and one costs more than a motorbike.|a+6
spa|||{a} 引擎測試着火|{a} engine burns on the test stand|冇人受傷，但試車台要重建。|Nobody was hurt, but the stand must be rebuilt.|a-5
spa|||{a} 接到通訊衛星大單|{a} wins a satellite order|客戶要八粒，交貨期好趕。|The customer wants eight, and soon.|a+5
spa|||{a} 發射因大風押後|High winds delay {a} launch|觀眾帶咗野餐籃，睇咗三個鐘空氣。|Spectators brought picnics and watched the sky for three hours.|a-1
spa|||{a} 軍方衛星成功入軌|{a} puts a military satellite in orbit|官方話唔方便講佢做乜。|Officials will not say what it does.|a+4
spa|||{a} 零件貼錯標籤，全機隊檢查|{a} grounds rockets over mislabelled parts|一批鋁件嘅證書原來係假嘅。|Certificates for a batch of aluminium turned out to be fake.|a-5
spa||2010-|{a} 用 3D 打印造引擎|{a} prints a rocket engine|八百件零件變做十二件。|Eight hundred parts became twelve.|a+4
spa||2015-|{a} 宣布研發可回收火箭|{a} says it will build a reusable rocket|幾年前佢仲話回收唔化算。|A few years ago it said reuse made no sense.|a+4
spa||2020-|{a} 員工過檔火箭新創|Engineers leave {a} for rocket startups|成隊引擎組一齊遞信。|A whole engine team resigned together.|a-3
spa||2024-|{a} 展示月球車|{a} shows off its Moon rover|座位設計俾着住太空衣嘅人坐，後備箱放得落石頭。|The seats fit people in spacesuits and the boot fits rocks.|a+3
spa||2026-|{a} 為火星運貨報價|{a} quotes a price for Mars cargo|每公斤貴過黃金，仲要等發射窗口。|A kilogram costs more than gold, and you must wait for the window.|a+3
sat|||{a} 衛星太陽能板打唔開|{a} satellite fails to unfold its panels|工程師用旋轉甩開佢，試到第九次。|Engineers are spinning it to shake them loose, now on try nine.|a-6
sat|||{a} 幫手救返失蹤漁船|{a} network helps find a lost fishing boat|六個人漂流三日，靠一部衛星電話得救。|Six people drifted for three days and one satellite phone saved them.|a+3
sat|||太陽風暴干擾 {a} 訊號|Solar storm disrupts {a} signals|極光靚到爆，但飛機要改航道。|The aurora was lovely, but planes had to reroute.|a-3
sat|||{a} 簽到航空公司機上通訊|{a} signs an airline for in-flight service|三萬呎高空都要開會。|There is no escape from meetings at 30,000 feet.|a+5
sat||2015-|{a} 要衛星避開碎片|{a} satellite dodges debris|今年第十一次，燃料用得好快。|It is the eleventh time this year and fuel is running down.|a-2
sat||2020-|{a} 為災區免費開放網絡|{a} opens its network free after a disaster|地面基站全部冇電，得天上仲有訊號。|Ground stations lost power and only the sky had a signal.|a+3
any|||{a} 遷總部去低稅地方|{a} moves its head office for lower tax|舊城市市長話好失望，新城市市長去接機。|One mayor is disappointed. Another met them at the airport.|a+3
any|||{a} 創辦人賣股套現|{a} founder sells shares|話要買屋同做慈善，市場唔多信。|A house and charity, he says. The market is not so sure.|a-4
any|||{a} 獲評最佳僱主|{a} named best place to work|員工最鍾意係食堂同準時放工。|Staff praised the canteen and leaving on time.|a+2
any|||{a} 分拆一個部門|{a} spins off a division|細公司跑得快啲，總部慳返開支。|The small firm can move faster and head office saves money.|a+4
any|||{a} 取消全年盈利預測|{a} withdraws its forecast|話市況睇唔通，分析師話最憎聽呢句。|It says the market is unclear, the words analysts hate most.|a-7
any|||{a} 獲評級機構調高信用|{a} credit rating raised|借錢平咗半厘，財務部開香檳。|Loans get half a point cheaper and the finance team celebrates.|a+4
any|||{a} 削減一成人手|{a} cuts a tenth of its staff|裁員信夜晚十一點用電郵發出。|The letters went out by email at eleven at night.|a+2
any|||{a} 全體加薪留人|{a} raises pay to keep staff|獵頭公司打得太密，人事部頂唔順。|Headhunters were calling too often.|a-2
any|||{a} 喺 {c} 開設研發中心|{a} opens a research centre in {c}|請二百個工程師，當地大學先高興完又擔心。|It will hire 200 engineers, pleasing and worrying local universities.|a+3
any|||{a} 關閉 {c} 辦公室|{a} closes its {c} office|搬走嗰日，隔籬餐廳老闆最傷心。|The owner of the restaurant next door is the saddest.|a-1
any|||激進投資者入股 {a}|Activist investor takes a stake in {a}|要求賣走唔賺錢部門，仲開咗個網站鬧管理層。|It wants loss-making units sold and has a website to say so.|a+6
any|||{a} 主席同行政總裁鬧翻|{a} chairman and chief executive fall out|兩個人隔住記者會互相回應。|They answered each other through rival press conferences.|a-5
any|||{a} 舊員工出書爆料|Former {a} employee publishes a tell-all|第七章講老闆，律師要求刪走。|Chapter seven is about the boss, and lawyers want it gone.|a-2
any|||{a} 廣告被指誇大|{a} advert ruled misleading|小字話「效果因人而異」，細到要用放大鏡。|The small print needed a magnifying glass.|a-2
any|||{a} 贊助 {c} 馬拉松|{a} sponsors the {c} marathon|行政總裁跑咗五公里就上咗車。|Its chief executive got into a car after five kilometres.|a+1
any|||{a} 將退休金投資虧蝕|{a} pension fund loses money|公司要補返條數，股東同員工都唔開心。|The company must fill the hole, pleasing nobody.|a-4
any|||退休基金加碼 {a}|Pension funds load up on {a}|佢哋鍾意派息穩定、唔會半夜發文嘅公司。|They like steady dividends and bosses who do not post at midnight.|a+4
any|||{a} 供應商破產|A {a} supplier goes bust|一粒幾毫子嘅零件，拖停成條生產線。|A part worth pennies has stopped a whole line.|a-4
any|||{a} 拆細股份|{a} splits its shares|一股變五股，價值冇變，但散戶多咗。|One share becomes five. Nothing changes except the crowd.|a+3
any|||{a} 食堂集體食物中毒|Food poisoning at a {a} canteen|三百人請病假，涉事沙律已經停售。|Three hundred called in sick and the salad is off the menu.|a-1
any|||{a} 突然換核數師|{a} suddenly changes auditor|公司話純粹輪換，記者話時間好巧。|It calls it routine. Reporters call it timely.|a-3
any|||{a} 市佔率創新高|{a} market share hits a record|對手話佢靠減價，佢話靠產品。|Rivals credit price cuts. It credits the product.|a+5
big||2008-|歐盟調查 {a} 有冇濫用市場地位|EU asks if {a} abuses its power|最高可以罰全球收入一成。|Fines can reach a tenth of worldwide revenue.|a-4
big|||{a} 手上現金多過好多國家|{a} holds more cash than many countries|股東問幾時派，管理層話要留返做大事。|Holders ask when they will see it. Managers say it is for something big.|a+3
big|||{a} 買入一間細公司，三個月後關門|{a} buys a startup and shuts it in three months|用戶話佢根本想滅口。|Users say that was always the plan.|a+1
riv|||{a} 同 {b} 爭同一張大單|{a} and {b} chase the same contract|兩間嘅代表喺同一間酒店大堂撞到正。|Their teams ran into each other in the same hotel lobby.|a+2 b-2
riv|||{a} 挖走 {b} 總工程師|{a} hires the chief engineer of {b}|{b} 話會追究競業條款。|{b} says it will enforce his contract.|a+3 b-4
riv|||{a} 告 {b} 侵犯專利|{a} sues {b} over patents|涉及十二項專利，兩邊律師都開心。|Twelve patents are at stake and both sets of lawyers are happy.|a+1 b-4
riv|||{a} 廣告直接取笑 {b}|{a} advert mocks {b}|{b} 隔日用一張圖還擊，網民話佢贏。|{b} replied with one picture, and the internet gave it the win.|a+1
riv|||{a} 減價搶 {b} 客戶|{a} cuts prices to take {b} customers|分析師話兩邊都會流血。|Analysts say both sides will bleed.|a-2 b-4
riv|||{a} 同 {b} 考慮合併，三日後告吹|{a} and {b} weigh a merger, then walk away|傾唔掂邊個做主席。|They could not agree who would be chairman.|a-2 b-3
riv|||{a} 產品評測勝過 {b}|{a} beats {b} in independent tests|差距得 4%，但海報印到好大隻字。|The gap was 4%, but the posters are enormous.|a+4 b-3
sup|||{a} 向 {b} 供貨延誤|{a} is late supplying {b}|船期同罷工撞埋一齊。|A shipping delay met a strike.|a-3 b-4
sup|||{a} 同 {b} 續簽五年約|{a} and {b} renew for five years|價錢保密，但兩邊都話滿意。|The price is secret, though both say they are pleased.|a+4 b+2
sup|||{b} 考慮自己做，唔再向 {a} 買|{b} may make its own instead of buying from {a}|供應商最怕聽到呢句。|It is the sentence every supplier dreads.|a-7 b+1
sup|||{a} 質檢出錯，{b} 要停線|Faulty parts from {a} stop {b} lines|兩間公司嘅工程師連夜坐同一班機。|Engineers from both firms took the same night flight.|a-5 b-3
one|||{c} 大停電，工廠停工兩日|Blackout in {c} shuts factories for two days|一隻松鼠鑽入變電站。|A squirrel got into a substation.|@chp-1
one|||{c} 宣布免五年利得稅吸引科技公司|{c} offers five tax-free years to tech firms|鄰近城市即刻跟住出優惠。|Neighbouring cities rushed to match it.|@sw+1
one|||{c} 工程師人工一年升兩成|Engineer pay in {c} rises a fifth in a year|大學副教授都轉行做程式員。|Even lecturers are switching to code.|@sw-1
one|||{c} 居民反對起新廠|Residents of {c} oppose a new plant|佢哋怕噪音同食水，市長話會再諮詢。|They fear noise and thirst, and the mayor will consult again.|@chp-1
one|||{c} 港口工人罷工|Dockers strike in {c}|貨櫃塞到出馬路，零件要改行空運。|Containers spill onto the road and parts go by air.|@car-2
one|||{c} 科學館展出火星隕石|{c} museum shows a Mars meteorite|第一日排隊三個鐘，小學生問可唔可以摸。|Queues ran three hours, and children asked to touch it.|@spa+1
one|||{c} 舉行國際太空會議|{c} hosts the world space congress|三千人講回收、碎片同邊個俾錢。|Three thousand people discuss reuse, debris and who pays.|@spa+2
one|||{c} 大學破解陶瓷隔熱難題|{c} university solves a heat shield problem|新物料捱到千八度，火箭公司搶住簽約。|The new material survives 1,800°C, and rocket firms want it.|@spa+3
one|||{c} 熱浪破紀錄，電網告急|Record heat in {c} strains the grid|政府請工廠夜晚先開工。|Factories were asked to run at night.|@bat+2 @chp-1
one|||鋁價升到五年高位|Aluminium hits a five-year high|冶煉廠用電太貴，減咗產。|Power costs have closed smelters.|@car-2 @spa-1
one|||碳纖維供應緊張|Carbon fibre runs short|風車、飛機同火箭爭同一種布。|Wind turbines, planes and rockets want the same cloth.|@spa-2
one|||銅線被偷，高鐵停駛|Copper thieves stop a high-speed line|銅價升，賊仔都識睇市。|With copper this high, even thieves follow the market.|@car-1
one|||貨運運費急跌|Freight rates tumble|新船太多，零件公司笑到見牙。|There are too many new ships, and parts makers are smiling.|@car+2 @chp+1
one|||失業率跌到十年新低|Unemployment hits a ten-year low|老闆話請唔到人，工人話終於有得揀。|Bosses cannot hire. Workers finally have a choice.|*+1
one|||通脹高過預期|Inflation tops forecasts|買餸貴咗，買股票嘅人就少咗。|Groceries cost more, and fewer people buy shares.|*-2
one|||消費信心回升|Consumer confidence recovers|商場人多咗，車行電話響返。|Malls are busier and car dealers hear the phone ring.|@car+2 *+1
one|||信貸收緊，新創搵錢難|Credit tightens and startups go hungry|創投話要睇到收入先講。|Investors now want to see revenue first.|@sw-2 @spa-1
one|||創投資金湧入硬科技|Venture money floods into hard tech|火箭、電池同晶片都有人搶住投。|Rockets, batteries and chips all have suitors.|@spa+3 @bat+2 @chp+1
one|||多國要求科技公司交最低稅|Countries agree a minimum tax on big firms|避稅島酒店入住率跌。|Hotels on the tax islands report fewer guests.|@ai-1 @sw-1
one|||學生返轉頭讀工程|Students flock back to engineering|火箭同 AI 影片睇得多，金融系少咗人報。|Rocket and AI videos did it. Finance lost out.|@spa+1
one|||業餘天文學家發現新彗星|Amateur spots a new comet|佢用嘅望遠鏡係後園自己砌。|The telescope was built in his back garden.|@spa+1
one|||太空垃圾跌落農田|Space junk lands in a farmer's field|農民話想留低做裝飾，政府話唔得。|The farmer wants to keep it. The government says no.|@spa-1
one|||流星雨照亮半個地球|Meteor shower lights half the world|社交網站塞爆，天文館門票賣晒。|Networks jammed and planetariums sold out.|@spa+1
one|||太空旅行保險推出|Insurers start selling space travel cover|小字寫明唔包「主動走出艙外」。|The small print excludes leaving the craft on purpose.|@spa+1
one||2010-|社交媒體假消息令股市閃跌|A fake post sends markets into a brief plunge|三分鐘跌完又彈返，有人賺有人喊。|It took three minutes to fall and recover. Some won and some wept.|*-1
one||2012-|環保團體要求火箭公司報碳排放|Campaigners want rocket firms to report emissions|業界話全年用油少過一個大機場一日。|The industry says it burns less in a year than a hub airport does in a day.|@spa-1
one||2015-|多個城市限制汽油車入市區|Cities limit petrol cars downtown|電單車外賣員話影響最大。|Delivery riders say they are hit hardest.|@bat+2 @car-1
one||2018-|小學加入編程課|Coding joins the primary school timetable|老師要先補課，學生教返老師。|Teachers need lessons first, often from pupils.|@sw+1
one||2020-|天文學家要求限制衛星亮度|Astronomers want dimmer satellites|望遠鏡影十張相，有三張有條白線。|Three in ten images now have a white streak.|@sat-2
one||2024-|AI 寫嘅歌登上流行榜首|A song written by AI tops the charts|歌手工會話要另設榜單。|The musicians' union wants a separate chart.|@ai+2
one||2025-|工會要求 AI 裁員要先通知|Unions want notice before AI layoffs|幾個國家開始草擬法例。|Several countries are drafting laws.|@ai-2
one||2027-|月球南極發現大量冰|Large ice deposit confirmed at the lunar pole|可以飲、可以變燃料，各國即刻派人勘探。|It can be drunk or made into fuel, and every nation wants a look.|@spa+4
one||2027-|首個軌道工廠投產|First factory in orbit starts work|無重力之下拉出嚟嘅光纖，清過地面一百倍。|Fibre drawn without gravity is a hundred times clearer.|@spa+3 @chp+1
one||2027-|人形機械人入老人院做看護|Humanoid robots start work in care homes|院友話佢唔識講笑，但從來唔會趕時間。|Residents say it cannot joke but is never in a rush.|@ai+3
one||2027-|聯合國討論火星建築法|UN debates building law for Mars|未有人住，已經拗緊邊個有權批則。|Nobody lives there yet, but permits are already disputed.|@spa+1
one||2027-|量子電腦破解舊式密碼|Quantum computer breaks an old cipher|銀行話新系統冇事，但要快啲換。|Banks say newer systems are safe but must hurry.|@sw-2 @chp+2
one||2027-|核聚變電廠首次供電俾電網|Fusion plant feeds the grid for the first time|只係夠煲一萬煲水，但係歷史性一刻。|It could boil ten thousand kettles, and it made history.|@bat-1 @ai+2
one||2028-|小行星採礦船帶返第一批鉑金|Asteroid miner returns its first platinum|份量得一湯匙，成本過十億。|It is a spoonful that cost over a billion.|@spa+3
one||2028-|自動駕駛事故率低過人類十倍|Self-driving cars now crash ten times less than people|保險公司考慮向人類司機加價。|Insurers may charge human drivers more.|@car+2 @ai+2
one||2028-|各國簽太空垃圾清理公約|Nations sign a pact to clean up orbit|邊個放上去，邊個負責拎返落嚟。|Whoever puts it up must bring it down.|@spa+1 @sat-1
me|start||{home} 一間新公司引起鄰居好奇|A new firm in {home} puzzles its neighbours|門口寫住 {me}，夜晚兩點仲着燈。|The sign says {me} and the lights are on at 2 am.|
me|start||業界前輩：{me} 捱唔過三年|Industry veteran gives {me} three years|佢話當年自己都係咁諗，然後執咗笠。|He once had the same idea, and went bust.|me-1
me|start,spa||{me} 話要造火箭，銀行經理笑咗|{me} wants to build rockets, and its banker laughs|佢建議先開間餐廳。|He suggested opening a restaurant first.|
me|start,car||汽車雜誌：{me} 憑乜造車|Car magazine asks what {me} knows about cars|文章用咗半版講過去一百年倒閉嘅車廠。|Half the page lists carmakers that failed in the past century.|
me|start,chp||{me} 入晶片行，前輩勸佢諗清楚|{me} enters chips against its elders' advice|一個設計失敗，就可以燒清成間公司。|One failed design can burn down a whole company.|
me|start,sw||{me} 首個客戶係隔籬五金舖|First {me} customer is the hardware shop next door|老闆話總算唔使再用紙簿記數。|The owner is glad to give up his paper ledger.|me+1
me|start,ai||投資者問 {me}：AI 即係乜|Investors ask {me} what AI is for|未有人知道答案，但佢哋堅持要做。|No one has the answer yet, but the team insists.|
me|poor||{me} 傳出糧緊張|{me} said to be short of payroll|供應商要求先俾錢後交貨。|Suppliers want cash before delivery.|me-3
me|poor||{me} 員工自備廁紙返工|{me} staff bring their own toilet roll|公司話係環保措施，冇人信。|The firm calls it green policy. Nobody believes that.|me-1
me|rich||{me} 錢多到分析師睇唔順眼|{me} has so much cash that analysts complain|錢擺喺度唔會生仔，佢哋叫公司快啲用。|Idle money earns little, and they want it spent.|me+2
me|debt||評級機構關注 {me} 債務|Rating agency watches {me} debt|話如果下次發射或者新車失手，就會調低評級。|One more setback and it will cut the rating.|me-3
me|loved||小朋友寫信俾 {me} 話想上火星|Children write to {me} about Mars|郵件組一個月收到三大袋，逐封覆。|The mail room gets three sacks a month and answers each one.|me+2
me|loved||{me} 入選最受尊敬公司|{me} makes the most admired list|排喺一間朱古力廠後面。|It ranked just behind a chocolate maker.|me+2
me|hated||網民發起杯葛 {me}|Online boycott targets {me}|主要因為承諾咗嘅嘢未做到。|The complaint is mostly about promises not kept.|me-2
me|happy||{me} 員工自願留低通宵測試|{me} staff stay overnight for a test by choice|食堂阿姐都留低煮宵夜。|Even the canteen stayed to cook supper.|me+1
me|sad||{me} 員工喺網上呻加班|{me} staff vent online about overtime|帖文一晚有四萬個讚，人事部凌晨開會。|The post got 40,000 likes, and HR met at midnight.|me-2
me|flew||退役太空人讚 {me} 火箭夠穩陣|Retired astronaut praises {me} rocket|佢話如果有位，自己都想坐。|If there is a seat, she would like it.|me+2
me|flew||{home} 小學生睇 {me} 發射放半日假|{home} schools close early for a {me} launch|校長話呢堂科學課最多人上。|The head says it was the best attended science class ever.|me+1
me|flew10||{me} 發射多到電視台唔再直播|{me} flies so often that TV stopped covering it|航天專家話悶先係成功。|Experts say boring is what success looks like.|me+3
me|fail||{me} 將爆炸殘骸擺入大堂|{me} puts rocket wreckage in its lobby|牌上面寫住每次學到咩。|A plaque lists what each failure taught.|me+1
me|fail3||保險公司加 {me} 發射保費|Insurers raise {me} launch premiums|連番失手，保費升到貨物價值兩成。|After several losses it now costs a fifth of the cargo.|me-3
me|noflew||評論員：{me} 仲有幾耐先飛得起|Columnist asks when {me} will ever fly|講咗好多年太空，連一公斤都未送過上去。|Years of space talk and not one kilogram in orbit.|me-2
me|land||火箭企返喺地面，{me} 片段過億人睇|Over 100 million watch a {me} booster land|有人話係倒帶，公司貼多條唔同角度。|Some called it reversed footage, so it posted another angle.|me+3
me|cars||{me} 車主自發組織車隊遊行|{me} owners hold their own parade|三百架車排成火箭形，差啲塞死高速。|Three hundred cars formed a rocket and nearly blocked the motorway.|me+2
me|cars||維修師傅投訴 {me} 架車太難拆|Mechanics say {me} cars are hard to open|公司話根本唔使成日拆。|The firm says you should not need to.|me-1
me|sats||偏遠山村靠 {me} 衛星首次上網|{me} satellites bring a mountain village online|村長第一件事係睇天氣，第二件係睇波。|The village head checked the weather, then the football.|me+2
me|sats2||飛機師投訴見到 {me} 衛星似 UFO|Pilots mistake {me} satellites for UFOs|航空管制處一晚接到廿幾個報告。|Air traffic control took over twenty reports in one night.|
me|list||散戶股東會大排長龍，{me} 派帽|Small investors queue for {me} annual meeting|有人飛咗十四個鐘嚟問一條問題。|One flew 14 hours to ask a single question.|me+1
me|list||沽空機構發報告質疑 {me}|Short seller publishes a report on {me}|六十頁，重點係話帳目太靚。|It runs to 60 pages and says the books look too good.|me-5
me|priv||市場估 {me} 幾時上市|Traders guess when {me} will list|投行已經排隊請食飯。|Investment banks are queueing to buy lunch.|me+2
me|low||專家提醒 {me} 創辦人持股太少|Experts warn {me} founder owns too little|歷史上好多創辦人都係咁樣被請走。|Many founders have been shown the door this way.|me-2
me|ally||{me} 同盟友交換工程師半年|{me} swaps engineers with an ally|兩邊都話對方嘅咖啡好飲啲。|Each side says the other has better coffee.|me+1
me|sub||{me} 旗下公司員工仲用舊名片|Staff at a {me} subsidiary keep their old cards|併購專家話文化磨合要三年。|Merger experts say blending cultures takes three years.|
me|many||{me} 做咁多行，到底係乜公司|What kind of company is {me}, exactly?|分析師要四個人一齊先寫到份報告。|It now takes four analysts to write one report.|me-1
me|many||商學院將 {me} 寫入教材|Business schools teach {me}|題目係「點樣用一門生意養另一門」。|The case is called: how one business feeds another.|me+2
me|solo||{me} 專注 {l}，有人讚有人擔心|{me} sticks to {l}, to praise and worry|專注係優點，但行業一差就冇後路。|Focus helps until the industry turns.|
me|crew||{me} 專才陣容羨煞同行|Rivals envy the {me} team|獵頭話撬唔郁佢哋。|Headhunters say they will not budge.|me+3
me|few||{me} 連律師都冇一個|{me} does not even have a lawyer|業界話細公司慳得就慳，但遲早要還。|Peers say saving on experts always costs later.|me-2
me|shares||{me} 炒股多過造嘢？|Is {me} investing more than it builds?|公司話係策略投資，評論員唔收貨。|It calls the stakes strategic. A columnist is not convinced.|me-1
me|tense||中美關係緊張，{me} 要兩邊解釋|{me} explains itself to both Washington and Beijing|一封信寫兩個版本，律師逐隻字睇。|One letter, two versions, and lawyers reading every word.|me-2
me|abroad||{me} 廠房遍佈多國，開會要揀時區|{me} has sites in so many countries that meetings hurt|永遠有一個辦公室要凌晨三點開會。|Some office is always dialling in at 3 am.|me+1
me|stock||{me} 前台變百萬富翁|{me} receptionist becomes a millionaire|佢入職第一年揀咗股份，冇要現金花紅。|She took shares instead of a cash bonus in her first year.|me+2
me|spa||電影公司想喺 {me} 廠房拍戲|Film studio wants to shoot at {me}|條件係唔可以掂引擎。|The one condition is not to touch the engines.|me+1
me|car||賽車手試 {me} 新車，除低頭盔話好玩|Racing driver tests a {me} car and grins|佢話得一樣唔好，就係太靜。|The one complaint was that it is too quiet.|me+1
me|chp||{me} 晶片出現喺一架縫紉機入面|A {me} chip turns up in a sewing machine|公司都唔知點解，但銷售部好開心。|The firm has no idea why, though sales is delighted.|me+1
me|sw||{me} 軟件有個用咗好多年嘅錯字|A typo survives for years in {me} software|改返之後，有用戶投訴唔慣。|When it was fixed, users complained.|
me|ai||{me} 請詩人教 AI 講嘢|{me} hires poets to teach its AI|工程師話佢而家識得道歉。|Engineers say it now knows how to apologise.|me+1
`;
const fx = s => { const o = {}; for (const t of s.trim().split(/\s+/).filter(Boolean)) { const m = /^([@*]?)([a-z]*)([+-]\d+)$/.exec(t); if (!m) throw new Error(t); const v = +m[3] / 100; if (m[1] === '*') o.all = v; else if (m[1] === '@' || D.SEC[m[2]]) (o.s = o.s || {})[m[2]] = v; else if (m[2] === 'me') o.me = v; else { o.e = o.e || [0, 0]; o.e[m[2] === 'a' ? 0 : 1] = v; } } return o; };
for (const l of TXT.trim().split('\n')) {
  const p = l.split('|'); if (p.length !== 8) throw new Error(l);
  const y = p[2] ? p[2].split('-') : ['', ''], G = Object.assign({ t: [p[3], p[4]], b: [p[5], p[6]], q: p[0], old: 1, y0: +y[0] || 0, y1: +y[1] || 9999, x: 1 }, fx(p[7]));
  if (p[1]) { const f = p[1].split(',').map(k => IF[k]); if (f.includes(undefined)) throw new Error(l); G.if = S => f.every(z => z(S)); }
  D.GEN.push(G);
}
// 玩家行動嘅標題有幾種寫法，{me} 自己，{n} 對方，{$} 金額，{ln} 業務，{p} 職位
D.WAY = {
  buy: [['{me} 出手，成為 {n} 股東', '{me} becomes a {n} shareholder'], ['{n} 股東名單多咗個名：{me}', '{me} turns up on the {n} share register'], ['{me} 斥 {$} 買 {n}', '{me} puts {$} into {n}']],
  sell: [['{me} 沽出 {n} 套現 {$}', '{me} sells {n} shares for {$}'], ['{me} 對 {n} 冇晒信心？', 'Has {me} lost faith in {n}?']],
  ally: [['{me} 牽手 {n}，對手緊張', '{me} teams up with {n} and rivals fret'], ['{n} 揀咗 {me} 做夥伴', '{n} picks {me} as its partner']],
  order: [['{me} 接到 {n} 大單', '{me} lands a big {n} order'], ['{n} 信得過 {me}，一簽兩年', '{n} trusts {me} with a two-year deal']],
  poach: [['{n} 頭痛：{p} 俾 {me} 挖走', '{n} loses its {p} to {me}'], ['{me} 高薪請到 {n} 嘅 {p}', '{me} pays up for {p} from {n}']],
  left: [['{n} 開價，{me} 留唔住 {p}', '{me} cannot hold its {p} as {n} calls'], ['{me} 流失人才，{p} 轉投 {n}', '{n} hires the {p} from {me}']],
  boom: [['{me} 發射失敗，碎片散落海面', '{me} launch fails and debris falls at sea'], ['火球照亮夜空，{me} 任務告吹', 'Fireball ends a {me} mission'], ['{me} 又交學費：任務損毀', '{me} pays for another lesson as a mission is lost']],
  fly: [['{me} 準時升空，順利入軌', '{me} lifts off on time and makes orbit'], ['{me} 控制室歡呼：入軌成功', 'Cheers at {me} as its rocket reaches orbit']],
  inv: [['{n} 睇好 {me}，注資 {$}', '{n} backs {me} with {$}'], ['{me} 有新股東：{n}', '{me} has a new shareholder in {n}']],
  open: [['{me} 進軍 {ln}', '{me} moves into {ln}'], ['{me} 開新戰線：{ln}', '{me} opens a new front in {ln}']],
  back: [['{me} 創辦人增持，斥 {$} 回購', '{me} spends {$} on its own shares']],
  place: [['{me} 向市場伸手，集資 {$}', '{me} asks the market for {$}']]
};
})(typeof window !== 'undefined' ? window : globalThis);
