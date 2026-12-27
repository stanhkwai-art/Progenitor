// 真實事件新聞（第二批）。一行一單：年-月|中文標題|英文標題|中文內文|英文內文|影響
// 標題同內文係自己寫，唔係抄報道。資料來源見 SOURCES.md。{id} 會換成 names.js 嘅公司名。
// 影響：sil+6 = 該公司升 6%；@chp-3 = 行業；#cn-2 = 國家地區；*-5 = 大市；g+4 = 中美緊張
(function (root) {
const D = root.D || require('./data.js').D;
const TXT = `
2002-04|{sil} 收購沒落嘅顯示卡對手|{sil} picks up a fallen graphics rival|呢間對手當年係遊戲玩家首選，而家只剩專利同工程師有價。|The rival once ruled PC gaming. Its patents and engineers were what remained.|sil+3
2002-07|{cfg} 喺香港上市|{cfg} lists in Hong Kong|佢做充電池起家，產量已經係全球前列。冇人估到佢之後會造車。|It makes rechargeable batteries and is already among the largest. Nobody expects cars yet.|cfg+6 @bat+2
2002-07|{msf} 買入丹麥商業軟件公司|{msf} buys a Danish business software maker|作價 13 億美元，想搶中小企嘅會計同庫存系統。|The $1.3B deal targets accounting and stock systems for smaller firms.|msf+1
2002-09|日本電池廠告 {cfg} 侵犯專利|Japanese battery maker sues {cfg} over patents|官司圍繞手機電池技術，結果會影響中國電池出口。|The case covers phone batteries and could shape Chinese exports.|cfg-4
2002-10|家用吸塵機械人開賣|A robot vacuum goes on sale|細細個、識自己轉彎。係第一隻真正入屋嘅機械人。|Small, round and able to turn by itself, it is the first robot many homes will own.|@ai+2
2003-01|{cfg} 收購西安一間車廠|{cfg} buys a carmaker in Xi'an|電池廠突然話要造車，股東嚇親，即日沽貨。|A battery firm says it will build cars. Startled shareholders sell.|cfg-9
2003-04|{zen} 推出 64 位元伺服器晶片|{zen} launches a 64-bit server chip|舊軟件照用得，{cor} 要重新諗自己嘅路線圖。|It still runs old software, forcing {cor} to rethink its roadmap.|zen+8 cor-3
2003-07|兩個工程師喺加州成立{tsa}|Two engineers found {tsa} in California|佢哋打算用手提電腦電池砌跑車，行內人當笑話。|They plan a sports car on laptop batteries. The industry laughs.|@car+1 tsa+1
2003-08|{buk} 脫離原本嘅財閥集團|{buk} splits from its parent group|記憶體價錢低迷，債主等緊睇佢捱唔捱得過。|Memory prices are weak and creditors are watching whether it survives.|buk-4
2003-08|{sil} 買手機圖像晶片公司|{sil} buys a handheld graphics firm|作價 7,000 萬美元，押注手機將來都要有好畫面。|The $70M deal bets that phones will need good graphics too.|sil+2
2003-09|{shj} 向海外投資者集資 6.3 億美元|{shj} raises $630M from foreign investors|錢會用嚟喺中國起晶圓廠，目標係追近台灣。|The money will build fabs in China, with Taiwan as the target.|shj+5 pek-1
2004-02|哈佛學生開設社交網站|Harvard students start a social site|初時只限校內用，幾個星期就傳到其他大學。|Limited to one campus at first, it spread to others within weeks.|@sw+1
2004-02|{tsa} 籌到 750 萬美元|{tsa} raises $7.5 million|一個網上支付富豪帶頭投資，兼做主席。|An online payments millionaire leads the round and becomes chairman.|@car+1 tsa+2
2004-03|無人車沙漠大賽冇一架跑完|No robot car finishes the desert race|美軍出獎金，最好嗰架只行咗幾公里。主辦單位話下年再嚟。|The US military put up the prize. The best entry managed a few miles, and there will be a rerun.|@ai-1
2004-05|業餘火箭飛到 116 公里高|Amateur rocket climbs to 116 km|由一班義工砌成，係首支過到太空界線嘅業餘火箭。|Built by volunteers, it is the first amateur rocket past the edge of space.|@spa+1
2004-06|{npg} 喺香港上市|{npg} lists in Hong Kong|佢靠即時通訊軟件儲用戶，投資者仲搞唔清點樣賺錢。|It has a huge chat audience. Investors are unsure how it will make money.|npg+6
2004-07|{whi} 6 億歐元買入煉油催化劑業務|{whi} pays €616M for refinery catalysts|化工公司擴張版圖，當時鋰仲只係小生意。|The chemicals firm is expanding. Lithium is still a side business.|whi+3
2004-12|{sil} 為下一代遊戲機做圖像晶片|{sil} to design graphics for the next console|日本遊戲機大廠揀咗佢，圖像晶片行業正式入屋。|A Japanese console giant picks it over rivals.|sil+5
2005-01|{shj} 賠 1.75 億美元同 {pek} 和解|{shj} pays {pek} $175M to settle|案件涉及商業秘密。但一年之後兩間又會再上法庭。|The case was over trade secrets. The two would be back in court within two years.|shj-5 pek+2
2005-01|{brg} 4.5 億美元買無線網絡公司|{brg} buys a wireless network firm for $450M|辦公室開始唔想拉線，呢單生意時機啱啱好。|Offices want to drop their cables, so the timing looks right.|brg+1
2005-04|雙層巨無霸客機首飛|Double-deck airliner makes its first flight|{eur} 押注大飛機，{old} 就押注慳油嘅中型機。|{eur} bets on size. {old} bets on fuel-saving mid-size jets.|eur+5 old-1
2005-04|{cfg} 首款暢銷車投產|{cfg} starts building its first hit car|賣相好似某款日本車，但平一半，銷情好好。|It looks a lot like a Japanese model at half the price, and it sells.|cfg+6
2005-06|{app} 宣布電腦改用 {cor} 晶片|{app} moves its computers to {cor} chips|舊晶片太熱兼太慢。開發者有一年時間改寫軟件。|The old chips ran hot and slow. Developers get a year to adapt.|app+4 cor+3
2005-06|{zen} 告 {cor} 壟斷市場|{zen} sues {cor} for abusing its power|佢話 {cor} 俾錢電腦廠唔好用對手晶片。|It says {cor} paid computer makers to avoid its rival.|zen+3 cor-2
2005-07|{tsa} 搵英國跑車廠代工|{tsa} hires a British sports car maker|車身由對方做，電池同馬達自己做，慳返起廠嘅錢。|The partner builds the body while {tsa} makes batteries and motors.|@car+1 tsa+1
2005-08|{goo} 靜靜地買咗間手機軟件公司|{goo} quietly buys a phone software startup|作價約 5,000 萬美元，外界唔明佢想做乜。|It paid about $50M. Outsiders cannot see why.|goo+1
2005-08|{wan} 獲美國入口網站入股四成|US web portal buys 40% of {wan}|作價約 10 億美元，對方仲會將中國業務交俾佢打理。|The price is about $1B, and the portal hands over its China business.|@sw+2
2005-10|{rhn} 引入跑車廠做大股東|Sports car maker buys into {rhn}|對方買咗 18.5%，之後幾年會想反過來吞咗佢。|It took 18.5% and would later try to swallow the whole group.|rhn+5
2005-10|無人車沙漠大賽終於有人跑完|A robot car finally finishes the desert race|史丹福車隊奪冠，今次有五架車行完全程。|Stanford wins as five cars complete the course.|@ai+2 @car+1
2006-01|{rou} 宣布關 14 間廠裁三萬人|{rou} to shut 14 plants and cut 30,000 jobs|油價升，大車賣唔出，工會話工人埋單。|Fuel prices have hurt big vehicles. The union says workers are paying for it.|rou-6 uni-2
2006-01|{app} 首批 {cor} 電腦提早開賣|{app} ships its first {cor} computers early|比原定早半年，舊機主開始計數幾時換。|They arrive half a year ahead of plan.|app+4 cor+1
2006-03|{sof} 151 億美元買日本流動電話公司|{sof} buys a Japanese mobile carrier for $15.1B|借錢借到盡，分析師話佢賭得好大。|It borrowed heavily, and analysts call it a very big bet.|sof-6
2006-03|{spx} 首支小火箭升空半分鐘就墜毀|First {spx} rocket falls after half a minute|事後發現一粒生鏽螺帽引致燃料洩漏，公司話會再試。|A corroded nut caused a fuel leak. The company says it will try again.|@spa-2 spx-3
2006-05|電腦大廠首次採用 {zen} 晶片|Top PC maker finally uses {zen} chips|佢一直只用 {cor}，今次轉軚令市場震動。|It had only ever used {cor}. The switch shook the market.|zen+7 cor-4
2006-06|巨無霸客機延遲交付，{eur} 高層下台|Jumbo delays cost {eur} its top bosses|幾百公里電線長度唔啱，全部要重新拉過。|Miles of wiring did not fit and must be redone.|eur-14 old+4
2006-06|{cor} 賣走手機晶片部門|{cor} sells its phone chip unit|作價 6 億美元。幾年後佢會後悔。|It fetched $600M. In a few years {cor} may regret it.|cor-1
2006-06|{mem} 買入記憶卡品牌|{mem} buys a memory card brand|數碼相機興旺，記憶卡變成日用品。|Digital cameras have made memory cards an everyday item.|mem+2
2006-07|{zen} 54 億美元買圖像晶片公司|{zen} buys a graphics chip maker for $5.4B|想一間公司做晒處理器同圖像，但負債即刻重咗好多。|It wants processors and graphics under one roof, at the cost of heavy debt.|zen-8 sil+3
2006-07|充氣太空艙入軌|Inflatable space module reaches orbit|美國酒店大亨出錢，想將來喺太空開酒店。|A hotel magnate paid for it and wants to rent rooms in space.|@spa+2
2006-08|{aeg} 贏得新登月太空艙合約|{aeg} wins the new Moon capsule|美國太空總署嘅合約值 39 億美元，目標係重返月球。|The $3.9B contract is part of a plan to return to the Moon.|aeg+4 old-1
2006-10|{goo} 16.5 億美元買影片網站|{goo} buys a video site for $1.65B|網站開咗得年半，官司多過收入。|The site is under two years old and has more lawsuits than revenue.|goo+3
2006-10|{eur} 再延巨無霸交付，利潤蒸發 48 億歐元|{eur} delays its jumbo again at a €4.8B cost|股份一度停牌，最大客戶話要搵 {old} 傾偈。|Trading was halted and big customers are calling {old}.|eur-9 old+3
2006-12|美國司法部調查 {sil} 同 {zen}|US Justice Department probes {sil} and {zen}|調查圍繞圖像晶片有冇夾價。|Investigators want to know if graphics prices were fixed.|sil-5 zen-3
2006-12|{lum} 買入晶片運算軟件公司|{lum} buys a chip patterning software firm|作價 2.7 億美元，幫光刻機印得更準。|The $270M deal helps its machines print more accurately.|lum+2
2007-01|{brg} 8.3 億美元買電郵保安公司|{brg} pays $830M for email security|垃圾電郵多到失控，企業願意俾錢隔走佢。|Spam is out of control and companies will pay to stop it.|brg+1
2007-01|{rou} 去年蝕 127 億美元|{rou} lost $12.7B last year|公司史上最差，連藍色商標都抵押埋借錢。|It is the worst year in its history, and even its logo is pledged for loans.|rou-8 uni-3
2007-03|{rou} 賣走英國豪華跑車品牌|{rou} sells its British luxury sports brand|只留返 8%，要套現救主業。|It keeps 8% and uses the cash to save its core business.|rou+3
2007-03|{del} 告德國軟件對手偷資料|{del} sues its German rival over downloads|對方旗下公司大量下載客戶支援文件。|A unit of the rival mass-downloaded customer support files.|del+1
2007-04|{goo} 31 億美元買網上廣告公司|{goo} buys an online ad firm for $3.1B|{msf} 搶輸咗，即刻要求監管機構調查。|{msf} lost the bidding and is asking regulators to look.|goo+3 msf-1
2007-04|中國擊落衛星後，太空垃圾急增|Space junk surges after China's satellite test|一月嘅試驗製造咗幾千件碎片，全部軌道使用者都要避。|January's test left thousands of fragments that every operator must dodge.|@spa-2 g+3
2007-05|{bnd} 被判賠償 {brl}|{bnd} told to pay {brl} over patents|陪審團判 1,960 萬美元，仲有入口禁令要打。|A jury awarded $19.6M, and an import ban fight comes next.|bnd-3 brl+2
2007-06|電子代工巨人告 {cfg} 偷商業秘密|Contract manufacturing giant sues {cfg}|指 {cfg} 挖走幾百個員工兼帶走文件。|It says {cfg} hired away hundreds of staff along with documents.|cfg-5
2007-07|電腦解開西洋跳棋|A computer solves checkers|計咗十八年，結論係雙方完美落子就一定打和。|After 18 years of sums, the answer is that perfect play is always a draw.|@ai+1
2007-08|{msf} 完成 63 億美元廣告收購|{msf} closes a $6.3B ad deal|當時佢史上最大單，幾年後幾乎全數撇帳。|It was the largest in its history and would later be almost entirely written off.|msf-1
2007-09|月球大獎開賽，獎金三千萬美元|A $30M Moon prize opens|{goo} 出錢，邀請私人隊伍送機械車上月球。|{goo} is paying private teams to land a rover.|@spa+2
2007-10|{msf} 入股社交網站 1.6%|{msf} takes 1.6% of a social network|俾咗 2.4 億美元，即係網站值 150 億。好多人話癲。|It paid $240M, valuing the site at $15B. Many call it madness.|msf-1 @sw+2
2007-11|無人車完成市區駕駛大賽|Robot cars finish a city driving race|車隊要守交通規則同讓路，{uni} 支持嘅隊伍奪冠。|Teams had to obey traffic laws. A team backed by {uni} won.|uni+2 @ai+2
2008-02|{sil} 買入物理運算公司|{sil} buys a physics chip startup|佢想證明圖像晶片唔止可以打機。|It wants to show graphics chips can do more than games.|sil+2
2008-02|{cer} 收購地區電訊商|{cer} closes a regional carrier deal|作價 24 億美元，多咗 110 萬個客。|The $2.4B purchase adds 1.1 million customers.|@sw+0.5
2008-03|{amz} 買入有聲書網站|{amz} buys an audiobook site|作價約 3 億美元，配合自家電子書閱讀器。|The roughly $300M deal goes with its new e-reader.|amz+2
2008-03|印度車廠買走 {rou} 兩個英國品牌|Indian carmaker buys two British brands from {rou}|作價 23 億美元，六月完成交易。|The price is $2.3B, closing in June.|rou+3
2008-04|{mih} 開展支線客機計劃|{mih} launches a regional jet|日本近五十年第一次再造客機，{mei} 都有份入股。|It is Japan's first airliner in half a century, and {mei} has a stake.|mih+4 #jp+1
2008-04|{mei} 銷量超越 {uni} 登上世界第一|{mei} passes {uni} as the top carmaker|靠慳油車贏，{uni} 坐咗第一位七十幾年。|Thrifty cars did it. {uni} had led for more than seven decades.|mei+3 uni-5
2008-07|{sil} 手提電腦晶片出事要撇帳兩億|{sil} takes a $200M charge for faulty laptop chips|晶片太熱會甩焊，電腦廠要逐部維修。|Heat was breaking the solder and laptops must be repaired.|sil-24
2008-07|{app} 開設手機軟件商店|{app} opens a store for phone software|第一個週末就有一千萬次下載。|Ten million downloads came in the first weekend.|app+5 @sw+2
2008-07|{bnd} 同北歐手機王和解|{bnd} settles with a Nordic phone giant|簽咗十五年專利協議，股價即日急升。|A 15-year patent deal sends the shares up sharply.|bnd+14
2008-09|{spx} 火箭第一次入軌|{spx} rocket reaches orbit at the fourth try|頭三次全部失敗，公司話今次係最後一筆錢。|Three failures came first, and the company says this was its last money.|@spa+6 old-1 spx+20
2008-09|美國股神入股 {cfg} 一成|A famous US investor buys a tenth of {cfg}|2.3 億美元買 9.9%，佢話最欣賞老闆夠搏命。|He paid $230M for 9.9% and praised the founder's drive.|cfg+30 @bat+4
2008-10|{zen} 分拆晶圓廠，阿布扎比出錢|{zen} spins off its fabs with Abu Dhabi money|養廠太貴，以後專心設計晶片。|Fabs cost too much, so it will only design from now on.|zen+6 pek-1
2008-10|{tsa} 裁員四分一|{tsa} cuts a quarter of its staff|現金得返九百幾萬，創辦人自己落場做行政總裁。|It has about $9M left, and its chairman steps in as chief executive.|@car-2 tsa-6
2008-10|{mem} 裁員 15%|{mem} cuts 15% of its staff|記憶體供過於求，全行都蝕住賣。|There is too much memory and everyone is selling at a loss.|mem-8 buk-5
2008-12|太空總署批出 35 億美元送貨合約|NASA awards $3.5B in cargo deals|兩間私人公司分到，其中一間嗰時差啲冇錢出糧。|Two private firms share it. One was close to missing payroll.|@spa+6 old-3
2008-12|{tsa} 聖誕前夕獲救|{tsa} rescued on Christmas Eve|投資者最後一刻夾到 4,000 萬美元。|Investors found $40M at the last possible hour.|@car+2 tsa+8
2008-12|{mei} 七十年來首次虧損|{mei} heads for its first loss in 70 years|日圓升、美國人唔買車，兩面夾擊。|A strong yen and idle US showrooms hit together.|mei-9 #jp-2
2009-02|兩粒衛星太空相撞|Two satellites collide in orbit|{ring} 嘅通訊衛星撞正一粒報廢俄國衛星，碎片散滿 800 公里高空。|A {ring} craft hit a dead Russian one 800 km up, spraying debris.|ring-8 @spa-2
2009-03|白宮要 {uni} 老闆落台|White House forces out the {uni} boss|政府已經墊咗 174 億美元，話計劃唔夠狠。|The state has lent $17.4B and says his plan is too soft.|uni-20
2009-04|{del} 出價 74 億美元買伺服器公司|{del} bids $7.4B for a server maker|連埋一隻熱門程式語言同免費數據庫都歸佢。|A popular programming language and a free database come with it.|del+2
2009-04|{bnd} 賠 {brl} 8.9 億美元和解|{bnd} pays {brl} $891M to settle|打咗四年嘅專利戰終於收科。|It ends a four-year patent war.|bnd-3 brl+12
2009-06|{uni} 申請破產保護|{uni} files for bankruptcy|百年老店四十日後由政府做大股東重新出發。|It would emerge forty days later with the government as main owner.|uni-60 rou+8 mei+2
2009-06|{tsa} 獲政府低息貸款 4.65 億|{tsa} gets a $465M federal loan|{rou} 同日亦攞到 59 億，用嚟改造廠房。|{rou} gets $5.9B the same day to retool its plants.|@car+4 rou+5 tsa+10
2009-08|{brl} 前身公司上市|The future {brl} goes public|佢由一間儀器公司嘅半導體部門分拆出嚟，靠收購越做越大。|Spun out of an instrument maker, it will grow by buying others.|@chp+1
2009-09|{ring} 借殼上市|{ring} lists through a shell company|佢破產過一次，今次要集資換晒成個衛星網。|It went bankrupt once and now needs money to replace its whole network.|ring+4
2009-11|{shj} 同 {pek} 官司敗訴後和解|{shj} settles with {pek} after losing in court|賠錢兼送股份，創辦人辭職。|It pays cash and shares, and its founder resigns.|shj-10 pek+3
2009-11|{cor} 賠 12.5 億美元俾 {zen}|{cor} pays {zen} $1.25B|壟斷同專利官司一次過了結，{zen} 終於有錢喘氣。|It ends the antitrust and patent fights and gives {zen} room to breathe.|zen+22 cor-1
2009-11|{mei} 因腳踏問題大回收|{mei} begins a huge pedal recall|之後兩年涉及約九百萬架車，質素神話受重創。|About nine million vehicles follow over two years.|mei-8 rou+4
2009-12|{rhn} 買入跑車廠一半股權|{rhn} buys half of its sports car suitor|之前想吞佢嘅公司，而家反被佢吞。|The firm that tried to swallow it is now being swallowed.|rhn+4
2010-02|美國取消重返月球計劃|US cancels its Moon return|改為出錢俾私人公司送太空人，{aeg} 同 {old} 即刻反對。|Private firms will be paid to carry crews instead. {aeg} and {old} object.|aeg-3 old-3 qui+2
2010-04|{app} 推出平板電腦|{app} launches a tablet|好多人笑佢係大咗嘅手機，但八十日賣咗三百萬部。|Critics called it a big phone. Three million sold in 80 days.|app+8 cor-1
2010-06|{ring} 4.92 億美元搵 {spx} 發射衛星|{ring} signs a $492M launch deal with {spx}|當時係史上最大嘅商業發射合約，老牌火箭公司好唔忿。|It is the largest commercial launch contract yet, and older firms are sore.|ring+4 @spa+4 eur-2 spx+8
2010-06|{tsa} 上市，首日升四成|{tsa} lists and jumps 41%|集資 2.26 億美元，係半世紀以來首間上市嘅美國車廠。|It raised $226M, the first US carmaker to list in half a century.|@car+4 tsa+12
2010-06|{han} 新手機殺入美國|{han} new phone storms the US|四十五日賣過一百萬部，{app} 開始準備律師信。|It sold a million in 45 days. {app} is preparing its lawyers.|han+5 app-1
2010-08|{cor} 77 億美元買防毒軟件公司|{cor} buys an antivirus maker for $7.7B|分析師搔頭，唔明晶片廠點解要賣防毒。|Analysts wonder why a chip maker wants antivirus.|cor-3
2010-10|{goo} 公開無人車計劃|{goo} reveals its self-driving cars|七架車已經靜靜哋行咗十四萬英里。|Seven cars have quietly covered 140,000 miles.|goo+3 @ai+3
2010-11|{del} 贏得 13 億美元侵權賠償|{del} wins $1.3B from a rival|之後上訴減到約三億，但面子已經攞返。|Appeals later cut it to about $300M, but the point was made.|del+2
2010-11|{uni} 重新上市|{uni} returns to the stock market|政府開始賣股，最後計落仲係蝕約百億。|The government starts selling and would end up about $10B short.|uni+8
2010-12|{spx} 太空艙首次由軌道返嚟|{spx} capsule returns from orbit|兩個圈之後跌落太平洋，艙入面仲有一舊芝士。|It made two laps and splashed down with a wheel of cheese aboard.|@spa+5 old-2 spx+10
2010-12|{uni} 插電車開始交付|{uni} delivers its first plug-in car|可以行六十公里純電，之後自動着汽油引擎。|It runs about 60 km on battery before petrol takes over.|uni+2 @bat+2
2011-01|{cor} 俾 {sil} 15 億美元專利費|{cor} pays {sil} $1.5B in patent fees|兩間公司停火，{sil} 就決定唔再做電腦晶片組。|A truce, and {sil} stops making PC chipsets.|sil+10
2011-01|{npg} 推出流動通訊程式|{npg} launches a mobile messenger|幾年後，中國人買餸、交租同借錢都用佢。|In a few years China will shop, pay rent and borrow on it.|npg+4
2011-02|電腦喺電視問答節目贏晒人類冠軍|A computer beats quiz show champions|老牌電腦公司話下一步係幫醫生睇症。|Its maker says hospitals are next.|@ai+4
2011-02|{npg} 2.3 億美元買遊戲公司|{npg} buys a game studio for $230M|一隻遊戲養起成個電競行業。|One title would go on to carry a whole esports industry.|npg+3
2011-03|電訊巨頭出價 390 億美元買 {cer}|Telecom giant bids $39B for {cer}|美國四大變三大，司法部話要睇清楚。|Four carriers would become three. The Justice Department is looking.|@sw+1
2011-04|{app} 告 {han} 抄襲|{app} sues {han} for copying|{han} 即刻反告，兩間仲要繼續做生意買晶片。|{han} sues back while still selling {app} its chips.|han-3 app-1
2011-05|{msf} 85 億美元買網絡電話公司|{msf} buys an internet phone service for $8.5B|用戶過億但年年蝕錢，股東話貴咗。|It has a huge audience but loses money. Holders say it is pricey.|msf-2
2011-06|{cfg} 回歸深圳上市|{cfg} lists in Shenzhen too|集資 14 億人民幣，比預期少好多。|It raised ¥1.4B, well short of what it wanted.|cfg+2
2011-07|太空穿梭機最後一次升空|The Space Shuttle flies for the last time|之後幾年美國太空人要坐俄國飛船，每位收幾千萬美元。|US astronauts will now ride Russian craft at tens of millions a seat.|old-3 aeg-2 @spa+1
2011-08|{goo} 125 億美元買手機廠|{goo} buys a phone maker for $12.5B|真正目標係一萬七千項專利，用嚟對付 {app}。|The real prize is 17,000 patents for its fight with {app}.|goo-3 han-2
2011-08|美國司法部入稟阻止電訊合併|US sues to stop the telecom merger|買家十二月放棄，仲要賠一大筆分手費俾 {cer}。|The buyer gave up in December and owed {cer} a large break fee.|@sw-1
2011-10|泰國水災淹浸硬碟同車廠|Thai floods swamp disk and car plants|{mei} 估計少造約廿四萬架車。|{mei} reckons it lost some 240,000 vehicles.|mei-6 @car-2 #jp-1
2011-11|{zen} 裁員 1,400 人|{zen} cuts 1,400 jobs|新晶片慢過預期，電腦市場又縮水。|Its new chip disappointed and the PC market is shrinking.|zen-7
2012-02|{buk} 獲電訊集團 30 億美元收購|A telecom group buys {buk} for $3B|有人話買貴咗。十年後呢句話會好好笑。|Some call it overpriced. That will sound funny in ten years.|buk+7
2012-03|{amz} 買倉庫機械人公司|{amz} buys a warehouse robot maker|橙色小車識自己托起貨架，之後唔再賣俾對手。|Small orange carts lift whole shelves, and rivals can no longer buy them.|amz+3 @ai+1
2012-03|{brg} 50 億美元買電視軟件公司|{brg} pays $5B for TV software|想幫有線台上網，但時代行得快過佢。|It wants to bring cable TV online, though times are moving faster.|brg-2
2012-05|{met} 上市，首日勉強守住招股價|{met} lists and barely holds its price|集資 160 億美元，交易系統仲壞咗半個鐘。|It raised $16B on a day the exchange's systems froze.|met-8 @sw-1
2012-06|高級電動轎車開始交付|A premium electric saloon reaches buyers|充一次電行四百幾公里，車評人好難挑剔。|It goes over 400 km on a charge and reviewers struggle to fault it.|@car+3 @bat+3
2012-07|{cor} 41 億美元入股 {lum}|{cor} puts $4.1B into {lum}|{pek} 同 {han} 都跟住入股，全行夾錢催谷新光刻機。|{pek} and {han} join in, pooling money to speed up new machines.|lum+9 cor-1
2012-08|{han} 被判賠 {app} 10.5 億美元|{han} told to pay {app} $1.05B|美國陪審團認為佢抄襲，之後幾年一直上訴。|A US jury found it copied. Appeals would run for years.|han-7 app+3
2012-09|圖像晶片令 AI 認圖準繩度大躍進|Graphics chips give AI image recognition a leap|多倫多三人組用兩張遊戲卡贏晒所有大學。|Three people in Toronto beat every lab with two gaming cards.|sil+4 @ai+5
2012-09|中日島嶼爭議引發抵制日貨|Island dispute triggers boycott of Japanese goods|{mei} 喺中國銷量腰斬，汽車廠要停工。|{mei} sales in China halve and plants stop.|mei-6 #jp-3
2012-10|{sof} 200 億美元買美國電訊商|{sof} buys a US carrier for $20B|佢想喺美國挑戰兩大巨頭，股價先跌一輪。|It wants to challenge the two giants. Its own shares fell first.|sof-9
2012-10|{lum} 25 億美元收購光源供應商|{lum} buys its light source supplier for about $2.6B|自己落手解決樽頸，唔再等人。|It is fixing the bottleneck itself instead of waiting.|lum+3
2012-10|{zen} 再裁員 15%|{zen} cuts another 15% of staff|手機搶走電腦市場，現金一季少過一季。|Phones are eating the PC market and cash is shrinking.|zen-14
2013-02|兩大遊戲機都揀 {zen} 晶片|Both new consoles choose {zen} chips|利潤唔高，但足夠俾佢捱過最黑暗嗰幾年。|Margins are thin, but it keeps the company alive.|zen+9 sil-1
2013-05|{tsa} 提早九年還清政府貸款|{tsa} repays its federal loan nine years early|股價三個月升兩倍，沽空嘅人損手。|Shares have tripled in three months, burning those who bet against it.|@car+4 tsa+20
2013-06|{goo} 近 10 億美元買導航程式|{goo} buys a navigation app for almost $1B|靠司機互相通報塞車同影快相機。|Drivers warn each other of jams and speed cameras.|goo+1
2013-07|{mem} 20 億美元買日本記憶體廠|{mem} buys a Japanese memory maker for $2B|對方破產後俾佢執到，全球記憶體得返三大。|It picks up a bankrupt rival, leaving three giants in memory.|mem+12 han+2 buk+3
2013-07|{brg} 27 億美元買網絡保安公司|{brg} buys a security firm for $2.7B|硬件賣得慢，要靠保安業務增長。|Hardware is slowing and security must carry growth.|brg+1
2013-09|{msf} 72 億美元買手機業務|{msf} buys a phone business for $7.2B|手機王跌落嚟，{msf} 接手，兩年後幾乎撇清。|It takes over a fallen champion and would write off nearly all of it.|msf-4
2013-11|中國開始查 {bnd} 壟斷|China opens a probe into {bnd}|調查手機專利費收得係咪太高。|Regulators ask whether its phone patent fees are too high.|bnd-4 g+2
2013-12|新火箭首次送衛星去高軌道|A new rocket sends its first satellite to high orbit|報價平過對手好多，歐洲發射公司開始緊張。|Its price undercuts rivals and Europe's launch firm is nervous.|@spa+4 eur-2
2013-12|美國政府賣清 {uni} 股份|US government sells the last of {uni}|當年投入近 500 億，收返 390 億。|It put in nearly $50B and got back $39B.|uni+4
2013-12|{brl} 前身 66 億美元買儲存晶片公司|The future {brl} buys a storage chip firm for $6.6B|買完就賣走唔啱用嘅部門，之後每次都係咁。|It sells the parts it does not want, a pattern it will repeat.|brl+13
2014-01|{goo} 32 億美元買智能溫度計公司|{goo} pays $3.2B for a smart thermostat maker|由溫度計入手，想入晒每間屋。|A thermostat is its way into every home.|goo+1
2014-02|{uni} 點火掣出事大回收|{uni} recalls cars over a faulty ignition switch|至少 124 人死亡，公司知道問題十年。|At least 124 deaths are linked to it, and the firm had known for a decade.|uni-8
2014-02|{met} 190 億美元買通訊程式|{met} buys a messaging app for $19B|五十幾個員工，四億半用戶。|It has around 55 staff and 450 million users.|met+3
2014-02|{tsa} 話要起全球最大電池廠|{tsa} plans the world's largest battery plant|日本電池夥伴有份投資，目標係將電池成本減三成。|A Japanese partner will share the cost. The goal is cells 30% cheaper.|@bat+6 @car+2 whi+4 tsa+10
2014-03|{npg} 入股網上商城 15%|{npg} buys 15% of an online mall|擺明同 {wan} 開戰，戰場係手機。|It is a declaration of war on {wan}, fought on phones.|npg+4
2014-03|{met} 買虛擬實境眼罩公司|{met} buys a virtual reality headset maker|約 20 億美元，賭下一代電腦戴喺頭上。|The roughly $2B bet is that the next computer sits on your head.|met-3
2014-06|{goo} 5 億美元買衛星影像公司|{goo} buys a satellite imaging firm for $500M|細衛星影地球，朝早影完下晝就用得。|Small satellites photograph the planet almost in real time.|goo+1 @spa+3
2014-07|{msf} 裁員一萬八|{msf} to cut 18,000 jobs|大部分係剛買返嚟嘅手機部門員工。|Most came with the phone business it just bought.|msf+3
2014-08|{amz} 9.7 億美元買遊戲直播網站|{amz} buys a game streaming site for $970M|睇人打機原來真係一門生意。|Watching others play turns out to be a business.|amz+2
2014-08|{brg} 裁 6,000 人|{brg} cuts 6,000 jobs|雲端公司自己砌網絡設備，唔再買貴貨。|Cloud firms are building their own gear.|brg-2
2014-09|{wan} 上市集資 250 億美元|{wan} raises $25B in a record listing|史上最大，{sof} 當年嘅 2,000 萬變成幾百億。|It is the largest ever. {sof} turned $20M into tens of billions.|wan+20 sof+4
2014-09|太空總署揀兩間公司送太空人|NASA picks two firms to fly astronauts|{old} 攞到 42 億，{spx} 攞 26 億。邊個快啲？|{old} gets $4.2B and {spx} $2.6B. Who will be first?|old+3 @spa+3 spx+6
2014-09|{msf} 25 億美元買積木沙盒遊戲|{msf} buys a block-building game for $2.5B|一個瑞典人開始寫嘅遊戲，賣過五千萬份。|One Swede began it, and more than 50 million copies have sold.|msf+1
2014-10|日本同德國車廠賣走 {tsa} 股份|{mei} and a German carmaker sell their {tsa} shares|賺咗幾倍離場。之後幾年佢哋會後悔。|They made several times their money. Later they may regret it.|mei+1 @car-1 tsa-2
2014-10|{zen} 換行政總裁|{zen} gets a new chief executive|新老闆係工程師出身，話要專心做好一件事。|The new boss is an engineer who wants to do one thing well.|zen+2
2014-10|兩日內兩宗太空意外|Two space accidents in four days|一支貨運火箭起飛就爆炸，一架太空觀光機喺空中解體。|A cargo rocket exploded at lift-off and a tourist spaceplane broke up.|@spa-6
2014-11|{mei} 發表氫氣車|{mei} unveils a hydrogen car|加氣三分鐘，但全加州得幾個加氣站。|It fills in three minutes, if you can find a station.|mei+2 @bat-1
2014-12|{aeg} 登月艙無人試飛成功|{aeg} capsule passes its first test flight|繞地球兩圈，返回速度每小時三萬公里。|It made two laps and came home at over 30,000 km/h.|aeg+3 @spa+2
2015-01|{whi} 62 億美元買鋰礦公司|{whi} buys a lithium producer for $6.2B|當時好多人唔識，之後鋰價升咗幾倍。|Few noticed. Lithium prices then multiplied.|whi+3 @bat+2
2015-01|{goo} 有份向 {spx} 注資 10 億|{goo} joins a $1B investment in {spx}|對方話要放四千粒衛星，用嚟提供上網。|The firm plans 4,000 satellites for internet access.|goo+1 @spa+6 ring-2 spx+10
2015-01|{amz} 買以色列晶片設計公司|{amz} buys an Israeli chip designer|約 3.6 億美元，之後自家雲端晶片全部靠佢。|For about $360M it gets the team behind its future cloud chips.|amz+2 cor-1
2015-02|{sil} 為顯示卡規格寫錯道歉|{sil} apologises over graphics card specs|記憶體有一截慢好多，玩家發起集體訴訟。|Part of its memory ran much slower, and gamers sued.|sil-2
2015-02|{bnd} 向中國交 9.75 億美元罰款|{bnd} pays China a $975M fine|兼要減專利費，但起碼可以繼續收錢。|It must also cut its fees, but it can keep collecting.|bnd+2
2015-04|{app} 推出智能手錶|{app} launches a smartwatch|開頭被笑係玩具，之後賣得多過瑞士錶。|Mocked as a toy, it would go on to outsell Swiss watches.|app+2
2015-05|{brl} 被 370 億美元合併|{brl} merges in a $37B deal|買家細過佢，但保留佢個名。|The buyer is smaller but keeps the better-known name.|brl+15 @chp+3
2015-05|家用電池牆開賣|Home battery packs go on sale|太陽能過剩嘅電可以留到夜晚用。|Homes can now save daytime solar for the evening.|@bat+4
2015-06|貨運火箭升空兩分鐘爆炸|Cargo rocket explodes two minutes after launch|一條支架斷咗，成批太空站物資冇晒。|A strut failed and the station's supplies were lost.|@spa-6 old+2
2015-07|{aeg} 出價買直升機公司|{aeg} to buy a helicopter maker|最後作價 90 億美元，連中國都要批准。|The deal came to $9B and even needed China's approval.|aeg+3
2015-08|人民幣突然貶值，全球股市急跌|Surprise yuan devaluation sinks markets|投資者擔心中國經濟比想像中差。|Investors fear China is weaker than it looked.|*-5 #cn-5
2015-08|{rhn} 等德國車廠夾錢買地圖公司|{rhn} and German peers buy a map maker|28 億歐元，無人車要用到厘米級地圖。|The €2.8B deal is for the fine maps self-driving needs.|rhn+1
2015-11|火箭升到太空邊緣再直立降落|A rocket touches space and lands upright|{blu} 搶先完成，對手話自己飛得高好多。|{blu} got there first. A rival notes its own rocket flies much higher.|@spa+3
2015-11|美國立法：小行星開採到就係你嘅|US law lets firms own what they mine in space|其他國家話要先問過聯合國。|Other countries say the UN should have a say.|@spa+3
2015-12|{spx} 火箭送完衛星，首次返回陸地|{spx} booster lands back on the ground|放完十一粒衛星，十分鐘後企返喺地面。|It delivered 11 satellites and was standing again ten minutes later.|@spa+9 old-3 eur-3 spx+12
2016-01|{uni} 5 億美元入股召車平台|{uni} puts $500M into a ride-hailing app|佢想將來啲車冇司機。|It hopes the cars will one day have no driver.|uni+2
2016-03|平價電動車一星期收到 32 萬張訂單|Cheaper electric car gets 325,000 orders in a week|仲未生產就排長龍，傳統車廠開始認真。|People queue for a car not yet built, and older makers take note.|@car+4 @bat+5 rou-1
2016-03|{uni} 收購無人車新創|{uni} buys a self-driving startup|三年新創賣到幾億，其他車廠即刻跟風。|A three-year-old firm fetches a fortune and others rush to copy.|uni+3 @ai+2
2016-04|{spx} 火箭首次喺海上平台降落|{spx} rocket lands on a ship at sea|海上降落可以慳好多燃料，回收變得實際。|Landing at sea saves fuel and makes reuse practical.|@spa+5 spx+6
2016-04|{cor} 裁 12,000 人，退出手機晶片|{cor} cuts 12,000 jobs and quits phone chips|幾年燒咗過百億，始終打唔入手機。|It spent billions and never got into phones.|cor-4 bnd+3
2016-06|英國公投決定脫歐|Britain votes to leave the EU|英鎊跌到三十年低位，車廠重新計數。|The pound hits a 30-year low and carmakers redo their sums.|*-3 #uk-6
2016-06|{npg} 86 億美元買手遊公司|{npg} buys a mobile game maker for $8.6B|由 {sof} 手上接手，日日有幾千萬人玩。|{sof} is the seller. Tens of millions play its games daily.|npg+3 sof+2
2016-06|{lum} 31 億美元買檢測設備公司|{lum} buys an inspection firm for $3.1B|晶片細到睇唔到錯處，檢測變得好值錢。|Chips are so small that finding faults is now big business.|lum+2 pek+1
2016-06|{msf} 262 億美元買求職社交網|{msf} buys a career network for $26.2B|四億份履歷入手，連獵頭公司都驚。|It gains 400 million résumés, and headhunters are nervous.|msf-2
2016-08|{sil} 送出首部 AI 超級電腦|{sil} hands over its first AI supercomputer|收件人係一間冇人識嘅 AI 實驗室。|It went to a little-known AI lab.|sil+7 @ai+3
2016-08|{tsa} 26 億美元買太陽能公司|{tsa} buys a solar firm for $2.6B|兩間公司老闆係親戚，股東好多意見。|The two bosses are related, and shareholders have questions.|@car-1 @bat+1 tsa-4
2016-09|{han} 旗艦電話起火全球回收|{han} recalls its flagship phone over fires|換咗新機都一樣着火，十月索性停產。|Replacements burned too, and production ended in October.|han-9 app+4
2016-09|火箭加燃料時爆炸，連埋衛星一齊冇|Rocket explodes while fuelling, taking its satellite|唔使升空都可以出事，要停飛四個月。|It never left the ground. Flights stop for four months.|@spa-5 met-1
2016-10|{bnd} 470 億美元出價買汽車晶片商|{bnd} bids $47B for a car chip maker|要九個國家批准，中國係最後一個。|Nine jurisdictions must agree, and China would be last.|bnd+3 @chp+2
2016-11|{han} 80 億美元買汽車音響公司|{han} buys a car electronics firm for $8B|電話出事之後，佢想轉去汽車。|After its phone trouble it wants a future in cars.|han+3
2016-11|政壇新人贏得美國大選|A political outsider wins the White House|競選時話要向中國貨徵重稅，出口股先跌。|The winner promised heavy tariffs on China, and exporters slip.|#cn-3 g+6 *+1
2016-12|{mem} 買齊台灣記憶體夥伴|{mem} takes full control of its Taiwan partner|記憶體價錢啱啱見底回升，時機好到絕。|Memory prices have just turned up, so the timing is superb.|mem+6
2017-01|{brg} 37 億美元截走準備上市嘅公司|{brg} snatches a firm days before its listing|對方仲有一日就上市，{brg} 出高一倍價。|It was a day from its debut when {brg} offered double.|brg+1
2017-01|{app} 告 {bnd} 收費不公|{app} sues {bnd} over its fees|要求 10 億美元，仲叫代工廠停止交專利費。|It wants $1B and told its factories to stop paying.|bnd-13 app+1
2017-01|{ring} 首批新衛星升空|{ring} launches its first new satellites|八次發射換晒成個網，全部用可以降落嘅火箭。|Eight launches will replace the network, on rockets that land.|ring+6
2017-02|{rou} 10 億美元押注無人車新創|{rou} bets $1B on a self-driving startup|佢話 2021 年會有冇軚盤嘅車。|It promises a car with no steering wheel by 2021.|rou+2
2017-03|{zen} 新處理器強勢反擊|{zen} strikes back with a new processor|同等速度平一半，{cor} 十年嚟第一次要減價。|It matches {cor} at half the price, for the first time in a decade.|zen+16 cor-3
2017-03|{spx} 用過嘅火箭第一次再飛|{spx} flies a used rocket again|同一支火箭一年內飛兩次，老牌公司話要睇真啲慳唔慳錢。|One booster flew twice in a year. Older firms want proof it saves money.|@spa+8 old-3 eur-3 mih-1 spx+10
2017-03|{npg} 買入 {tsa} 5%|{npg} buys 5% of {tsa}|俾咗 18 億美元，對方話好開心有咁嘅顧問。|It paid $1.8B, and the carmaker is glad of the advice.|npg+2 @car+3 tsa+4
2017-05|{sof} 開設千億科技基金|{sof} opens a $93B technology fund|沙特出最多錢，全世界新創排隊見佢老闆。|Saudi Arabia put in the most, and every startup wants a meeting.|sof+6 @ai+3
2017-05|{sil} 同 {mei} 合作自動駕駛|{sil} and {mei} team up on self-driving|晶片入車，{sil} 唔再只係遊戲公司。|Its chips go into cars. {sil} is no longer only about games.|sil+17 mei+1
2017-05|{goo} AI 擊敗世界第一圍棋手|{goo} AI beats the world's top Go player|中國兩個月後宣布 2030 年要領導全球 AI。|Two months later China said it would lead the world in AI by 2030.|goo+2 @ai+4 g+2
2017-06|{goo} 研究員發表新 AI 架構|{goo} researchers publish a new AI design|論文當時冇乜人留意，後來所有大模型都用佢。|Few noticed the paper. Every large model would later use it.|goo+1 @ai+2
2017-07|{sil} 同中國搜尋巨頭合作 AI|{sil} teams up with a Chinese search giant|範圍包括雲端同自動駕駛，當時冇人覺得敏感。|It covers cloud and cars. Nobody thinks it sensitive yet.|sil+3 g-2
2017-07|盧森堡立法開採太空資源|Luxembourg passes a space mining law|小國想做太空公司嘅註冊地。|The small state wants to be where space firms register.|@spa+2
2017-08|{amz} 137 億美元買超市|{amz} buys a grocery chain for $13.7B|傳統超市股當日全線插水。|Supermarket shares crashed the same day.|amz+3
2017-09|{goo} 11 億美元買手機工程隊|{goo} buys a phone engineering team for $1.1B|兩千個台灣工程師轉會。|Two thousand engineers in Taiwan change employer.|goo+1 #tw+1
2017-10|台灣罰 {bnd} 7.7 億美元|Taiwan fines {bnd} $773M|理由同韓國、中國差唔多：專利費太霸道。|The complaint matches those in Korea and China over fees.|bnd-3
2017-11|{npg} 市值突破 5,000 億美元|{npg} tops $500B in value|亞洲第一間。通訊程式每月九億八千萬人用。|It is Asia's first, with 980 million using its messenger each month.|npg+6
2017-11|平價電動車生產大延誤|Cheaper electric car hits a production wall|一季只造到二百幾架，創辦人瞓喺廠房。|Only a few hundred were built, and the founder sleeps at the plant.|@car-3
2017-12|美國下令重返月球|US orders a return to the Moon|今次會同私人公司一齊去。|This time private firms are invited.|aeg+3 old+2 @spa+4
2018-01|{wan} 市值衝破 5,000 億美元|{wan} passes $500B|同 {npg} 爭第一，兩間加埋大過好多國家嘅股市。|It is neck and neck with {npg}.|wan+6
2018-01|{qui} 小火箭首次入軌|{qui} small rocket reaches orbit|喺新西蘭發射，專做細衛星生意。|It flies from New Zealand and carries small satellites.|@spa+4
2018-01|晶片爆出嚴重保安漏洞|Serious flaws found in processors|幾乎所有電腦都受影響，{cor} 首當其衝。|Almost every computer is affected, {cor} most of all.|cor-6 zen+5
2018-02|{spx} 超重型火箭首飛，載住一架跑車|{spx} heavy rocket makes its first flight with a sports car|兩支側推火箭同時降落，畫面傳遍全球。|Two side boosters landed together and the pictures went everywhere.|@spa+8 old-2 @car+1 spx+8 tsa+1
2018-03|美國向鋼鋁加關稅|US puts tariffs on steel and aluminium|車廠話每架車成本會貴幾百蚊。|Carmakers expect hundreds more in cost per vehicle.|rou-4 uni-4 mei-2 g+4
2018-03|無人車撞死途人，全行停測|Self-driving test car kills a pedestrian|係首宗同類事故，幾間公司即日收車。|It is the first such death, and several firms pull their cars.|@ai-4 sil-6
2018-04|{rou} 決定北美唔再賣轎車|{rou} to stop selling saloons in North America|只留一款跑車，其餘全部做越野車同貨車。|One sports car survives. The rest will be trucks and SUVs.|rou+2
2018-05|{rhn} 訂 480 億美元電池|{rhn} orders $48B of batteries|作弊醜聞之後，佢決定全面轉電動。|After its scandal it is going all in on electric.|rhn+3 nin+6 @bat+6
2018-06|{nin} 深圳上市|{nin} lists in Shenzhen|第一日升到停板，之後連續多日係咁。|It hit the daily limit on day one and kept doing so.|nin+30 @bat+4
2018-06|{cor} 行政總裁因辦公室戀情下台|{cor} boss resigns over a workplace relationship|公司七個月後先搵到新人。|It took seven months to name a successor.|cor-5 zen+4
2018-06|{msf} 75 億美元買程式碼平台|{msf} buys a code hosting site for $7.5B|開源社群好擔心，有人即刻搬走。|Open-source developers are worried, and some leave at once.|msf+1
2018-07|{brl} 189 億美元買主機軟件公司|{brl} buys a mainframe software firm for $18.9B|晶片公司點解買舊軟件？股價當日跌 14%。|Why would a chip firm want old software? Shares fell 14%.|brl-13
2018-08|{tsa} 老闆網上話要私有化，被罰款|{tsa} boss tweets a buyout and is fined|話資金已經搵掂，結果罰 2,000 萬兼要辭任主席。|Funding was not secured. The penalty was $20M and the chairmanship.|@car-4 tsa-10
2018-08|{npg} 十年來首次少賺|{npg} profit falls for the first time in a decade|中國停批新遊戲，市值蒸發千億。|China stopped approving games, wiping out vast value.|npg-11 #cn-3
2018-08|{app} 成為首間萬億美元公司|{app} becomes the first trillion-dollar firm|由差啲破產到萬億，行咗廿一年。|It went from near bankruptcy to this in 21 years.|app+8
2018-08|{zen} 將生產交俾 {pek}|{zen} hands its production to {pek}|原本嘅代工廠放棄追先進製程。|Its old foundry gave up chasing the smallest chips.|zen+12 pek+4 cor-3
2018-09|美國再向 2,000 億美元中國貨加稅|US adds tariffs on $200B of Chinese goods|北京即日還擊 600 億。|Beijing answers with $60B of its own.|#cn-5 app-2 g+7
2018-10|{app} 同 {amz} 否認伺服器有間諜晶片|{app} and {amz} deny spy chips in servers|報道震動市場，但一直冇證據出過嚟。|A report rattled markets, but no proof ever surfaced.|@chp-3 g+4
2018-10|中國記憶體廠被美國制裁|US cuts off a Chinese memory maker|{mem} 告佢偷技術，機台供應即刻停。|{mem} had accused it of theft. Tool supplies stopped at once.|mem+3 shj-4 g+5
2018-12|中美休戰九十日|US and China agree a 90-day truce|兩國領袖食完一餐飯，股市就升。|The two leaders shared a dinner and markets rose.|@chp+4 #cn+4 g-8
2018-12|中國電訊巨頭財務總監加拿大被捕|A Chinese telecom giant's finance chief is arrested|美國要求引渡，北京好嬲。|The US wants extradition and Beijing is furious.|#cn-4 g+8
2019-01|{ring} 換晒成個衛星網|{ring} completes its new network|最後十粒升空，投資期完，開始收成。|The last ten are up. Spending ends and earning begins.|ring+8
2019-01|{app} 罕有發盈警|{app} issues a rare warning|中國人唔換機，供應商一齊跌。|Chinese buyers are keeping old phones, and suppliers fall too.|app-10 pek-3 brl-4
2019-01|中國探測器登陸月球背面|China lands on the far side of the Moon|人類第一次，要靠中繼衛星傳訊號。|It is a first, using a relay satellite to call home.|#cn+2 @spa+3 g+2
2019-02|{amz} 領投 {opn} 7 億美元|{amz} leads a $700M round in {opn}|仲未賣過一架車，但電動貨車好吸引。|It has not sold a vehicle, but its electric vans appeal.|amz+1 @car+2
2019-03|{sil} 69 億美元買網絡晶片公司|{sil} buys a networking chip firm for $6.9B|搶贏 {cor}。數據中心成個機櫃都想包晒。|It outbid {cor} and now wants the whole data centre rack.|sil+7 cor-1
2019-04|{app} 同 {bnd} 全球和解|{app} and {bnd} settle worldwide|{app} 俾約 45 億美元，{bnd} 股價幾日升三成幾。|{app} pays about $4.5B and {bnd} jumps by a third in days.|bnd+34 cor-1
2019-04|{amz} 計劃發射三千幾粒衛星|{amz} plans over 3,000 satellites|想同火箭公司爭全球上網生意。|It wants to compete for internet users worldwide.|amz+1 @spa+4 ring-3
2019-05|{spx} 首批六十粒上網衛星升空|{spx} launches its first 60 internet satellites|天文學家投訴夜空多咗一串光點。|Astronomers complain about a train of lights.|@spa+5 ring-4 spx+8
2019-05|{rou} 5 億美元入股 {opn}|{rou} puts $500M into {opn}|傳統車廠決定買個保險。|An old carmaker buys some insurance.|rou+1 @car+1
2019-07|美國批准 {cer} 同對手合併|US clears the {cer} merger|{sof} 終於可以甩身，多個州份仲喺度告。|{sof} finally has its exit, though several states are still suing.|cer+5 sof+6
2019-08|{brl} 107 億美元買保安軟件業務|{brl} buys a security business for $10.7B|第二單軟件收購，市場開始習慣。|It is the second software deal, and investors are getting used to it.|brl+2
2019-08|美國指中國操控匯率|US calls China a currency manipulator|人民幣跌穿七算，股市大跌。|The yuan fell past seven to the dollar and shares slid.|*-3 #cn-4 g+6
2019-08|日韓爭拗波及晶片材料|Japan–Korea dispute hits chip materials|{han} 同 {buk} 急住搵其他供應商。|{han} and {buk} scramble for other suppliers.|han-4 buk-5 #kr-3 #jp-1
2019-09|{aeg} 獲 46 億美元登月艙合約|{aeg} wins $4.6B for Moon capsules|起碼造六艘，每艘都要坐四個人。|It will build at least six, each with room for four.|aeg+3
2019-09|{amz} 向 {opn} 訂十萬架電動貨車|{amz} orders 100,000 electric vans from {opn}|史上最大嘅電動車訂單。|It is the largest order for electric vehicles yet.|amz+1 @car+3 @bat+3
2019-09|{uni} 工人罷工四十日|{uni} workers strike for 40 days|公司話蝕咗超過 20 億美元。|The company put the cost above $2B.|uni-6
2019-10|美國黑名單加入中國 AI 公司|US blacklists Chinese AI firms|理由係協助監控少數民族，人臉辨識公司首當其衝。|It cites surveillance of minorities. Face recognition firms are hit.|@ai-2 #cn-3 g+6
2019-11|{wan} 香港第二上市|{wan} takes a second listing in Hong Kong|集資約 130 億美元，好多人睇成係後備方案。|It raised about $13B, and many see a backup plan.|wan+3
2019-12|{uni} 同韓國電池廠合資|{uni} forms a battery venture with a Korean firm|喺俄亥俄起廠，之後再起多幾間。|The first plant goes to Ohio, with more to follow.|uni+2 @bat+3
2019-12|{old} 載人艙試飛去唔到太空站|{old} crew capsule misses the space station|時鐘校錯十一個鐘，燃料用晒。|Its clock was 11 hours off and it burned its fuel.|old-5
2020-01|中美簽第一階段協議|US and China sign a phase one deal|中國答應買多 2,000 億美元美國貨。|China promises to buy $200B more in US goods.|@chp+3 #cn+3 g-8
2020-01|{eur} 交 36 億歐元了結賄賂案|{eur} pays €3.6B to end bribery cases|法國、英國同美國一齊罰，但高層鬆咗口氣。|France, Britain and the US all fined it, and it can move on.|eur+1
2020-03|{sof} 賣 410 億美元資產自救|{sof} to sell $41B of assets|共享辦公室投資爆煲，激進投資者入門。|An office-sharing bet collapsed and an activist has arrived.|sof+15
2020-05|私人飛船送太空人上太空站|A private craft takes astronauts to the station|九年嚟第一次由美國本土出發。{old} 仲未得。|It is the first crew launch from US soil in nine years. {old} is still waiting.|@spa+9 old-4
2020-05|{sil} 推出新一代 AI 晶片|{sil} unveils a new AI chip|一粒做晒訓練同應用，雲端公司搶住要。|One chip handles both training and use, and clouds want it.|sil+9
2020-05|{shj} 獲國家基金注資 20 億|State funds put $2B into {shj}|中國決心自己造晶片。|China is set on making its own chips.|shj+14 g+3
2020-05|{pek} 宣布去美國亞利桑那起廠|{pek} to build a plant in Arizona|投資 120 億美元，華府話係國家安全。|The $12B plan is a matter of security, says Washington.|pek+2 cor-1 #tw+1
2020-05|千七億參數嘅語言模型面世|A 175-billion-parameter language model appears|寫文章、寫程式都得，不過成日亂作。|It writes essays and code, and invents things too.|@ai+5 sil+2
2020-06|{app} 電腦同 {cor} 分手|{app} drops {cor} from its computers|改用自己設計嘅晶片，由 {pek} 代工。|It will use its own designs, built by {pek}.|app+5 cor-5 pek+4
2020-07|{tsa} 市值超越 {mei}|{tsa} passes {mei} in value|佢賣車數量得對方三十分一。|It sells about a thirtieth as many cars.|mei-1 @car+8 @bat+6 tsa+15
2020-07|{shj} 上海上市集資 66 億美元|{shj} raises $6.6B in Shanghai|首日升兩倍，十年嚟最大嘅國內集資。|Shares tripled on day one in the largest local listing in a decade.|shj+10
2020-07|{cor} 新製程再延期|{cor} delays its next process again|可能要搵 {pek} 幫手做，股價一日跌 16%。|It may need {pek} to build its chips. Shares fell 16% in a day.|cor-15 zen+15 pek+9
2020-08|{pen} 紐約上市集資 15 億|{pen} raises $1.5B in New York|中國電動車三子到齊美股。|China's three EV newcomers are all now listed in the US.|@car+4
2020-08|美國要封殺中國社交程式|US moves against Chinese apps|{npg} 一日蒸發幾百億美元。|{npg} lost tens of billions in a day.|npg-7 del+3 g+7
2020-09|{see} 直接上市|{see} goes public without an offering|十七年老新創，客戶主要係軍方同情報機構。|The 17-year-old startup mostly serves armies and spies.|@ai+2
2020-09|{msf} 81 億美元買遊戲工作室|{msf} buys a game studio group for $8.1B|為咗訂閱服務儲多啲遊戲。|It wants more titles for its subscription.|msf+1
2020-10|八國簽署月球協議|Eight nations sign a Moon pact|中國同俄國冇份，之後宣布自己起月球基地。|China and Russia are out and will plan their own base.|@spa+3 g+2
2020-10|{mih} 凍結支線客機計劃|{mih} freezes its regional jet|十二年燒咗幾千億日圓，一架都冇交過。|After 12 years and a fortune, none was ever delivered.|mih+3
2020-11|{wan} 金融兄弟公司上市前兩日被叫停|Listing of {wan} finance arm halted two days before debut|本來係史上最大，創辦人批評監管之後就出事。|It would have been the largest ever. Its founder had criticised regulators.|wan-14 #cn-3
2020-11|{app} 首批自家晶片電腦面世|{app} ships computers with its own chips|快過、涼過、慳電過，評測員唔信要試多次。|They are faster, cooler and longer-lasting, and reviewers had to double-check.|app+4 cor-3 trs+2
2020-11|{goo} AI 破解蛋白質摺疊難題|{goo} AI cracks protein folding|困擾生物學家五十年，之後會攞諾貝爾獎。|It puzzled biologists for 50 years and would win a Nobel Prize.|goo+3 @ai+3
2020-12|{sof} 賣走機械狗公司八成|{sof} sells 80% of its robot dog maker|韓國車廠接手，估值 11 億美元。|A Korean carmaker is the buyer, valuing it at $1.1B.|sof+3 @ai+1
2020-12|{shj} 上咗美國黑名單|{shj} added to US blacklist|先進機台買唔到，創辦團隊仲內訌。|It cannot buy advanced tools, and its leaders are feuding.|shj-10 g+5
2020-12|美國入稟要求拆分 {met}|US sues to break up {met}|四十六個州加入，話佢買走所有對手。|Forty-six states joined, saying it bought its rivals.|met-4
2020-12|{aeg} 44 億美元想買火箭引擎公司|{aeg} bids $4.4B for a rocket engine maker|對手話以後買引擎要睇佢面色。|Rivals say they would depend on it for engines.|aeg-1 @spa+2
2021-01|{old} 25 億美元了結客機案|{old} pays $2.5B over its crashes|承認員工呃監管機構，死者家屬話太平。|It admits staff misled regulators. Families call it cheap.|old-1
2021-01|{uni} 話 2035 年停售汽油車|{uni} aims to end petrol cars by 2035|連商標都改成插頭咁嘅樣。|Even its logo now looks like a plug.|uni+12 @bat+4
2021-01|{cor} 請返工程師老闆|{cor} brings back an engineer as boss|佢當年十八歲入職，話要重奪製程第一。|He joined at 18 and vows to retake the lead.|cor+10
2021-02|{amz} 創辦人宣布交棒|{amz} founder to hand over|之後會多啲時間做火箭公司。|He will spend more time on rockets.|amz-1 @spa+1
2021-03|巨型貨輪塞住蘇彝士運河|Giant ship blocks the Suez Canal|六日冇船過到，車廠零件都塞喺紅海。|Nothing passed for six days, car parts included.|@car-3 *-1
2021-03|{cor} 200 億起廠，兼幫人代工|{cor} to spend $20B and build for others|正面挑戰 {pek}。|It is a direct challenge to {pek}.|cor+4 pek-2 lum+4
2021-04|太空總署登月艙得一間公司中標|NASA picks a single Moon lander|{blu} 輸咗，之後連告帶投訴。|{blu} lost, then protested and sued.|@spa+5 old-1
2021-04|{wan} 被罰 28 億美元|{wan} fined $2.8B|逼商戶二選一，創紀錄罰款反而令股價回升。|It forced sellers to choose sides. Shares rose once the fine was known.|wan+7
2021-04|{sky} 借殼上市|{sky} lists through a shell|想用巨型衛星直接打俾普通手機。|It wants huge satellites to reach ordinary phones.|@spa+3
2021-07|兩個富豪九日內先後飛上太空|Two billionaires reach space nine days apart|仲喺度拗邊個先算真正到過太空。|They are still arguing over whose flight counts.|@spa+5
2021-08|{cer} 四千萬人資料外洩|{cer} breach exposes 40 million people|黑客話保安差到佢嚇親。|The hacker said the security was awful.|cer-3
2021-08|{qui} 借殼上市|{qui} lists through a shell|集資 7.77 億美元，用嚟造大火箭。|It raised $777M to build a larger rocket.|qui+8 @spa+3
2021-09|四個普通人繞地球三日|Four civilians orbit for three days|冇職業太空人，為兒童醫院籌款。|There was no professional aboard, and it raised money for a children's hospital.|@spa+4
2021-10|社交巨頭改名 {met}|Social giant becomes {met}|話虛擬世界係未來，每年燒百億美元。|It says virtual worlds are the future and spends $10B a year.|met-3 sil+4
2021-10|{tsa} 市值破萬億|{tsa} passes a trillion dollars|一間租車公司訂咗十萬架。|A rental firm ordered 100,000 cars.|@car+7 @bat+5 tsa+14
2021-11|{opn} 上市，市值高過 {uni}|{opn} lists and outranks {uni}|集資過百億，當時只交咗百幾架車。|It raised over $10B having delivered fewer than 200 vehicles.|opn+25 rou+6 amz+2
2021-11|{pek} 同日本夥伴喺熊本起廠|{pek} to build in Kumamoto with Japanese partners|日本政府出一半錢，附近農地價錢急升。|Tokyo pays about half, and nearby farmland soars.|pek+1 #jp+3
2021-12|{mei} 話會投 700 億美元電動化|{mei} pledges $70B for electrification|之前佢老闆仲話電動車被吹捧過頭。|Its chief had called electric cars overhyped.|mei+4 @bat+3
2021-12|{del} 283 億美元買醫療紀錄公司|{del} buys a health records firm for $28.3B|佢史上最大單，想用 AI 幫醫生寫紀錄。|Its largest deal ever aims to let AI write doctors' notes.|del-6
2022-01|{msf} 754 億美元買遊戲巨頭|{msf} bids $75.4B for a game giant|要闖三大監管機構，拖咗二十一個月。|Three big regulators stood in the way for 21 months.|msf-2
2022-01|{cor} 俄亥俄起廠|{cor} picks Ohio for new fabs|開頭 200 億，話要做全球最大晶片基地。|It starts at $20B and could become the world's largest site.|cor+2
2022-02|{aeg} 放棄買火箭引擎公司|{aeg} drops its rocket engine deal|監管機構入稟反對。|Regulators had sued to stop it.|aeg+1 old+1
2022-02|{met} 一日跌走 2,300 億美元|{met} loses $230B in a day|用戶第一次減少，{app} 私隱新制又斷佢財路。|Users fell for the first time and {app} privacy rules cut its income.|met-26 @sw-2
2022-03|{rou} 將電動車部門分開|{rou} splits off its electric arm|汽油車賺錢養電動車，兩盤數分開睇。|Petrol profits will fund it, and investors can now see both.|rou+7
2022-03|{cfg} 停產純汽油車|{cfg} stops making petrol-only cars|全球第一間大車廠咁做。|No other large carmaker has done it.|cfg+9 @bat+3
2022-03|{opn} 加價捱罵，兩日後收回|{opn} raises prices, then backs down|已落單嘅客要俾多兩成，全網鬧爆。|Those who had ordered faced a 20% rise. The backlash was fierce.|opn-15
2022-04|私人太空人入住太空站|Private crew stays on the space station|每位約 5,500 萬美元，包三餐。|Each paid about $55M, meals included.|@spa+3
2022-05|{brl} 610 億美元買雲端軟件公司|{brl} bids $61B for a cloud software firm|第三單大型軟件收購，客戶擔心加價。|It is the third big software deal, and customers fear price rises.|brl+4
2022-06|{qui} 送探測器去月球|{qui} sends a probe to the Moon|兩層樓高嘅小火箭，都去到月球。|Even a small rocket can get there.|qui+4
2022-06|{cfg} 市值入全球車廠三甲|{cfg} becomes a top three carmaker by value|越過德國 {rhn}。|It overtook {rhn}.|cfg+8 rhn-2
2022-07|{met} 收入第一次倒退|{met} revenue falls for the first time|短片對手搶走年輕人。|A short video rival is taking the young.|met-6
2022-08|美國眾議院議長訪台，北京軍演|US House speaker visits Taiwan and Beijing holds drills|晶片公司開始認真計劃去其他地方起廠。|Chip firms get serious about building elsewhere.|pek-5 #tw-4 g+9
2022-08|美國電動車補貼要求本土製造|US ties EV subsidies to local production|韓日歐車廠投訴，美國電池廠開香檳。|Asian and European makers object while US battery plants cheer.|uni+4 rou+4 whi+5 mei-2 nin-2
2022-08|{trs} 告 {bnd} 違約|{trs} sues {bnd}|因為佢買嘅新創攞咗平價授權，換主人唔算數。|It says a startup's cheap licence did not transfer with the sale.|bnd-3
2022-09|{app} 手機可以用衛星求救|{app} phones can call for help by satellite|行山失蹤都可以傳短訊。|Lost hikers can now send a message.|app+1 ring-3 @spa+3
2022-09|{rhn} 將跑車品牌分拆上市|{rhn} floats its sports car brand|歐洲近年最大宗，錢用嚟轉電動。|It is Europe's biggest in years and will pay for electric cars.|rhn+4
2022-10|{mem} 計劃投千億喺紐約起廠|{mem} plans up to $100B in New York|二十年計劃，補貼先係關鍵。|It is a 20-year plan that hangs on subsidies.|mem+3
2022-10|{rou} 同 {rhn} 關閉無人車公司|{rou} and {rhn} close their self-driving firm|燒咗幾十億，結論係仲要好多年。|Billions later, they conclude it is still years away.|rou-2 rhn-1 @ai-2
2022-11|{met} 裁 11,000 人|{met} cuts 11,000 jobs|老闆認錯話請多咗人，股價反而升。|Its boss admits he overhired, and shares go up.|met+10
2022-11|新登月火箭終於首飛|New Moon rocket finally flies|遲咗六年，太空艙繞月之後平安返嚟。|Six years late, it sent a capsule around the Moon and back.|old+4 aeg+3 @spa+4
2022-11|對話 AI 五日有一百萬人用|A chatbot gains a million users in five days|兩個月過億，{goo} 內部響警報。|It passed 100 million in two months, and {goo} sounded an alarm.|msf+5 goo-4 sil+10 @ai+10
2022-12|{pek} 將亞利桑那投資加到 400 億|{pek} triples its Arizona plan to $40B|創辦人直言美國成本貴好多。|It also says building there costs far more than at home.|pek+2 app+1
2022-12|核聚變首次產出多過輸入能量|Fusion yields more energy than it took|美國實驗室做到，但離發電仲好遠。|A US lab did it, though power stations are far off.|@spa+1
2023-01|{amz} 裁 18,000 人|{amz} cuts 18,000 jobs|疫情時請得太多人。|It hired too many in the pandemic.|amz+3
2023-02|{see} 首次有盈利|{see} posts its first profit|二十年嚟第一次，散戶歡呼。|It took 20 years, and small investors cheer.|see+20
2023-02|中國氣球飛過美國被擊落|Chinese balloon shot down over the US|北京話係氣象用，兩國會談取消。|Beijing says it tracked weather. Talks are cancelled.|g+7 #cn-2 aeg+2
2023-03|{mih} 新火箭首飛失敗|{mih}'s new rocket fails on its first flight|第二節冇着火，衛星一齊毀掉。|The second stage did not light and the satellite was lost.|mih-4 #jp-1
2023-03|矽谷創科銀行幾日內倒閉|A Silicon Valley bank collapses in days|好多新創連糧都差啲出唔到。|Many startups nearly missed payroll.|*-2 @sw-3
2023-03|荷蘭限制先進光刻機出口|Netherlands limits chip machine exports|美國施壓咗好耐，{lum} 話影響可以控制。|It follows long US pressure. {lum} says it can cope.|lum-3 shj-5 #cn-2 g+4
2023-04|{spx} 最大火箭首飛四分鐘後爆炸|Largest {spx} rocket explodes after four minutes|發射台都炸爛埋，但員工喺度歡呼。|It wrecked its pad too, and staff cheered anyway.|@spa+2 spx+1
2023-04|{sky} 用普通手機經衛星通話|{sky} makes a call by satellite on a normal phone|冇改裝過嘅手機，德州打去日本。|An unmodified phone in Texas reached Japan.|sky+12
2023-05|中國禁止重要行業用 {mem} 晶片|China bars {mem} from key industries|被睇成係對出口管制嘅還擊。|It is widely seen as payback for export limits.|mem-4 buk+2 han+1 g+4
2023-06|{opn} 改用對手嘅充電插頭|{opn} adopts a rival's charging plug|{rou} 同 {uni} 之前已經跟咗，標準戰結束。|{rou} and {uni} had already done so. The plug war is over.|opn+6 uni+1 rou+1
2023-07|中國限制鎵同鍺出口|China restricts gallium and germanium|晶片同雷達都用得着，全球八成以上靠中國。|Chips and radar need them, and China makes most of the supply.|@chp-2 aeg-1 g+5
2023-08|{pen} 買咗召車公司嘅自駕部門|{pen} buys a ride-hailing firm's car unit|用股票俾錢，約 7.4 億美元。|It paid about $744M in shares.|pen+8
2023-08|印度登陸月球南極附近|India lands near the lunar south pole|前幾日俄國探測器啱啱撞毀。|A Russian probe had crashed there days earlier.|@spa+4
2023-08|{pek} 決定去德國起廠|{pek} picks Germany for a new plant|投資過百億歐元，柏林出一半。|It costs over €10B, half from Berlin.|pek+1 #de+3
2023-09|中國手機突然用上自製先進晶片|Chinese phone appears with a home-made advanced chip|{shj} 做到 7 納米，華府急住查點解。|{shj} managed 7 nm, and Washington wants to know how.|shj+9 app-4 g+5
2023-09|{trs} 重新上市|{trs} returns to the stock market|估值 545 億美元，{sof} 仲持有九成。|Valued at $54.5B, it is still 90% owned by {sof}.|trs+18 sof+3
2023-09|美國三大車廠同時罷工|Strikes hit all three Detroit carmakers|六星期後加人工兩成半。|They end six weeks later with a 25% raise.|uni-5 rou-5 mei+2
2023-09|美國軍方要求火箭 27 小時內升空|US military gets a rocket up on 27 hours' notice|太空戰準備由以月計變成以日計。|Preparing for space conflict is now measured in days.|aeg+2 @spa+3
2023-09|{amz} 向 AI 新創投資最多 40 億|{amz} to invest up to $4B in an AI lab|條件係要用佢嘅雲端同晶片。|The lab will use its cloud and chips.|amz+3 @ai+3
2023-09|{brg} 280 億美元買數據軟件公司|{brg} buys a data software firm for $28B|公司史上最大單。|It is the largest deal in its history.|brg-3
2023-10|無人的士拖行途人，{uni} 停運|Robotaxi drags a pedestrian and {uni} halts the service|加州收回牌照，指公司冇講晒真話。|California pulled its permit, saying it was not told everything.|uni-4 goo+1 @ai-2
2023-11|{ring} 失去手機晶片夥伴|{ring} loses its phone chip partner|{bnd} 話手機廠想要另一種標準。|{bnd} says phone makers prefer another standard.|ring-10
2023-11|AI 公司老闆被炒五日後回巢|AI lab sacks its boss, then takes him back|七百幾個員工話要跟佢去 {msf}。|More than 700 staff threatened to follow him to {msf}.|msf+3 @ai-1
2023-11|多國簽 AI 安全宣言|Nations sign an AI safety pledge|中美都有份，地點係當年破解密碼嘅莊園。|The US and China both signed at Britain's old code-breaking estate.|@ai+1 g-3 #uk+1
2023-12|{goo} 推出新一代多模態 AI|{goo} launches its answer in AI|示範影片被揭剪輯過。|Its demo video turned out to be edited.|goo+4
2023-12|{npg} 一日蒸發 460 億美元|{npg} loses $46B in a day|中國要限制玩家課金，之後官員落台、草案撤回。|China proposed spending caps on games, then withdrew them.|npg-10 #cn-2
2024-01|{old} 客機半空甩門|{old} airliner loses a door panel in flight|四粒螺絲冇裝返，監管機構凍結佢增產。|Four bolts were missing, and regulators froze its output.|old-18 eur+7
2024-01|日本探測器準確著陸但反轉咗|Japan lands on the Moon upside down|離目標五十幾米，全球第五個登月國家。|It touched down about 55 m from target, making Japan the fifth nation there.|mih+3 #jp+2
2024-01|{qui} 獲 5.15 億美元軍方衛星合約|{qui} wins a $515M military satellite deal|小火箭公司變成軍火承辦商。|The small launcher is now a defence contractor.|qui+15
2024-02|私人公司首次登陸月球|A private craft lands on the Moon|打橫瞓低，但儀器照樣用到。|It tipped on its side but still worked.|@spa+7
2024-02|{mih} 新火箭第二次成功|{mih} new rocket succeeds at the second try|日本終於有平啲嘅火箭。|Japan has a cheaper launcher at last.|mih+8 #jp+2
2024-02|{sil} 市值破二萬億|{sil} passes $2 trillion|九個月翻一倍。|It doubled in nine months.|sil+14 @ai+3
2024-03|{old} 行政總裁宣布離任|{old} boss to step down|質素問題拖累全行，航空公司等唔切。|Quality problems have airlines losing patience.|old+2
2024-04|{pek} 獲美國 66 億美元補助|US grants {pek} $6.6B|換嚟第三間亞利桑那廠。|In return it adds a third Arizona fab.|pek+2 lum+1
2024-05|{sky} 獲兩大電訊商支持|{sky} wins backing from two big carriers|股價由兩蚊以下升到幾十蚊。|The shares went from under $2 to the thirties within months.|sky+25 cer-1
2024-05|{cer} 44 億美元買地區電訊商|{cer} buys a regional carrier for $4.4B|美國流動網絡再少一間。|US mobile loses another player.|cer+2
2024-06|{old} 載人艙出問題，太空人滯留|{old} capsule leaks and strands its crew|八日行程變九個月，最後搭 {spx} 飛船返嚟。|Eight days became nine months, and {spx} brought them home.|old-6 @spa+2 spx+3
2024-06|{app} 將 AI 加入手機|{app} brings AI to its phones|難嘅問題會交俾外面嘅對話 AI。|Hard questions go to an outside chatbot.|app+8
2024-06|{sil} 登上全球市值第一|{sil} becomes the most valuable company|超過 {msf} 同 {app}，黃袍加身一日。|It edged past {msf} and {app} for a day.|sil+9 msf-1
2024-07|一個更新令全球八百五十萬部電腦死機|One update crashes 8.5 million computers|機場、醫院同銀行大亂，原來係保安軟件。|Airports and hospitals stalled. The culprit was security software.|msf-1 @sw-3
2024-07|{han} 工會首次無限期罷工|{han} union calls its first open-ended strike|AI 記憶體落後俾 {buk}，士氣低落。|It trails {buk} in AI memory and morale is low.|han-4 buk+3
2024-08|{cor} 裁 15,000 人兼停派息|{cor} cuts 15,000 jobs and its dividend|股價一日跌 26%，五十年最差。|Shares fell 26%, the worst day in 50 years.|cor-28
2024-08|{goo} 被裁定搜尋壟斷|{goo} ruled a search monopolist|每年俾 {app} 二百億做預設搜尋。|It paid {app} about $20B a year to be the default.|goo-4 app-2
2024-09|富豪完成首次商業太空漫步|Businessman makes the first private spacewalk|著住新設計嘅太空衣，飛到半世紀最高。|He wore a new suit on the highest flight in half a century.|@spa+4
2024-09|{old} 三萬工人罷工|{old} machinists walk out|停產七星期，最後加人工 38%。|Output stopped for seven weeks and ended in a 38% raise.|old-7 eur+1
2024-09|{see} 納入美國大型股指數|{see} joins the main US index|基金要跟買，股價當日升 14%。|Index funds must buy, and it rose 14%.|see+14
2024-10|{spx} 發射塔用機械臂接住火箭|{spx} launch tower catches a returning rocket|七十米高嘅助推器，第一次就成功。|The booster is 70 m tall and it worked first time.|@spa+9 old-2 spx+12
2024-10|{old} 裁 17,000 人兼集資 190 億|{old} cuts 17,000 jobs and raises $19B|新大型客機再遲一年。|Its next big jet slips another year.|old-4
2024-10|{rhn} 考慮關德國廠|{rhn} weighs closing plants in Germany|八十七年未試過，利潤跌 64%。|That has never happened in 87 years. Profit is down 64%.|rhn-7 #de-2 cfg+2
2024-11|前總統重返白宮|A former US president wins back the White House|{spx} 同 {tsa} 老闆係最大金主，相關股票急升。|The head of {spx} and {tsa} was his top donor, and those shares jump.|*+2 @spa+8 @car+3 #cn-3 g+5 tsa+20 spx+15
2024-11|{sil} 取代 {cor} 入藍籌指數|{sil} replaces {cor} in the blue-chip index|一個時代正式完結。|An era is formally over.|sil+3 cor-3
2024-11|瑞典電池新星破產|Sweden's battery hope goes bankrupt|{rhn} 投咗十四億歐元，歐洲更加依賴 {nin}。|{rhn} had put in €1.4B. Europe leans even more on {nin}.|rhn-3 nin+3
2024-11|{pen} 展示人形機械人|{pen} shows a humanoid robot|車廠老闆話車同機械人用同一個腦。|Its boss says cars and robots share one brain.|pen+6
2024-12|{cor} 行政總裁突然退休|{cor} boss abruptly retires|董事會等唔到佢嘅五年計劃。|The board would not wait for his five-year plan.|cor-4
2024-12|{brl} 市值破萬億|{brl} passes a trillion dollars|幫巨頭度身訂造 AI 晶片，一日升 24%。|Custom AI chips for the giants sent it up 24% in a day.|brl+25 sil-2
2024-12|{uni} 放棄無人的士|{uni} gives up on robotaxis|八年燒咗超過 100 億美元。|It spent more than $10B in eight years.|uni+3 goo+2
2024-12|{nin} 同歐洲車廠西班牙起電池廠|{nin} to build a battery plant in Spain|四十一億歐元，請咗幾千個中國技工過去。|The €4.1B project brings thousands of Chinese technicians.|nin+3
2025-01|五千億美元 AI 基建計劃公布|A $500B AI building plan is unveiled|{sof} 同 {del} 有份，有對手質疑佢哋冇錢。|{sof} and {del} are in. A rival says they lack the money.|sof+8 del+10 sil+4 @ai+3
2025-01|{nin} 同 {npg} 被列為涉中國軍方企業|US lists {nin} and {npg} as military-linked|兩間都否認，話會打官司。|Both deny it and threaten to sue.|nin-4 npg-7 g+5
2025-01|{blu} 大火箭首飛入軌|{blu} heavy rocket reaches orbit at its first try|成立廿五年先入軌，但助推器接唔返。|It took 25 years, though the booster was lost.|@spa+3
2025-03|{goo} 320 億美元買雲端保安公司|{goo} buys a cloud security firm for $32B|對方上年拒絕過 230 億。|The firm had turned down $23B a year earlier.|goo-2
2025-03|{pek} 加碼千億美元投資美國|{pek} adds $100B to its US plans|白宮宣布，台灣人擔心護國神山搬走。|The White House announced it. Taiwan worries about losing its shield.|pek-3 #tw-2 #us+1
2025-03|私人登月艙完美著陸|A private lander touches down perfectly|第一間企得穩兼完成任務嘅公司。|It is the first company to stay upright and finish the job.|@spa+5
2025-03|{old} 贏得下一代戰機合約|{old} wins the next fighter jet|超過 200 億美元，{aeg} 輸咗。|The deal tops $20B, and {aeg} missed out.|old+5 aeg-6
2025-03|{sof} 65 億美元買伺服器晶片公司|{sof} buys a server chip maker for $6.5B|配合 {trs}，想自己做 AI 晶片。|With {trs} it could make AI chips itself.|sof-2 trs+1
2025-04|中國限制稀土出口|China limits rare earth exports|冇磁石就冇馬達，{rou} 有廠要停工。|No magnets means no motors, and {rou} had to idle a plant.|@car-4 aeg-2 g+7 rou-2
2025-05|{nin} 香港上市集資 46 億|{nin} raises $4.6B in Hong Kong|當年全球最大宗，美國議員叫銀行唔好做。|It was the year's largest so far, over objections from US lawmakers.|nin+12
2025-05|中美日內瓦休戰，大減關稅|US and China slash tariffs in Geneva|由 145% 減到 30%，先試九十日。|Rates drop from 145% to 30% for a 90-day trial.|*+3 #cn+5 @chp+5 g-12
2025-06|{met} 百億級入股數據標籤公司|{met} puts more than $10B into a data labeller|其實係想請對方年輕老闆。|What it really wanted was the young founder.|met+3 @ai+2
2025-07|{sil} 成為首間四萬億公司|{sil} becomes the first $4 trillion company|兩年前佢先啱啱過一萬億。|It had passed one trillion only two years earlier.|sil+9
2025-07|{see} 獲美國陸軍最多 100 億合約|{see} wins up to $10B from the US Army|將七十幾張合約合併成一張。|It rolls some 75 contracts into one.|see+14
2025-08|{pek} 員工涉偷 2 納米機密|{pek} staff accused of stealing 2 nm secrets|台灣檢方拘捕幾個工程師。|Taiwan arrested several engineers.|pek-1
2025-09|{del} 簽下三千億美元 AI 合約|{del} signs a $300B AI contract|五年供應 4.5 吉瓦算力，股價一日升三成半。|It will supply 4.5 GW over five years. Shares jumped by a third.|del+34 @ai+3
2025-09|{sil} 擬向 AI 夥伴投資最多千億|{sil} may invest $100B in an AI customer|客戶攞錢返嚟買佢晶片，有人話似左手交右手。|The customer would spend it on its chips. Critics call it circular.|sil+4 @ai+2
2025-09|{spx} 170 億美元買頻譜|{spx} pays $17B for spectrum|想直接做手機網絡，電訊股急跌。|It wants to serve phones directly, and carriers fell.|cer-4 sky-8 @spa+5 spx+4
2025-09|{cfg} 最大外國股東清倉|{cfg} loses its most famous shareholder|持股十七年，賺咗廿幾倍。|After 17 years the gain was more than twentyfold.|cfg-4
2025-10|{sil} 市值衝破五萬億|{sil} passes $5 trillion|大過好多國家全年經濟產出。|That is more than most countries produce in a year.|sil+8 @chp+2
2025-10|中國擴大稀土管制，中美再談判|China widens rare earth limits, then talks resume|美國一度話加一倍關稅，月底又和解。|The US threatened 100% tariffs before both sides stepped back.|@chp-3 @car-2 g+3
2025-10|{eur} 銷量王機型超越 {old}|{eur} jet becomes the most delivered ever|用咗三十七年追上。|It took 37 years to catch up.|eur+3 old-1
2025-10|{sof} 54 億美元買機械人業務|{sof} buys an industrial robot business for $5.4B|佢話下一步係「有身體嘅 AI」。|It says the next step is AI with a body.|sof+4 @ai+2
2025-11|{met} 打贏反壟斷官司|{met} wins its antitrust case|法官話而家影片程式都係對手。|The judge says video apps now compete with it.|met+3
2025-11|{sof} 賣清 {sil} 股份|{sof} sells all its {sil} shares|套現 58 億，轉投 AI 公司。|It raised $5.8B to put into AI labs.|sof-7 sil-3
2025-11|{qui} 送兩艘探測器往火星|{qui} probes head for Mars|由 {blu} 嘅火箭送上去，助推器今次接得返。|A {blu} rocket carried them and landed its booster.|qui+4 @spa+4
2025-12|{rou} 撇帳 195 億美元收縮電動車|{rou} writes off $19.5B on electric cars|大電動貨車停產，電池廠改做儲能。|Its big electric truck ends and battery plants turn to grid storage.|rou-2 @bat-2
2025-12|{sil} 200 億美元買入 AI 晶片技術|{sil} pays $20B for an AI chip rival's assets|對手專做即時回應，團隊一齊過檔。|The rival specialised in fast answers, and its team comes too.|sil+2
2025-12|{old} 買返當年賣走嘅機身廠|{old} takes back its fuselage maker|四十七億美元，學費幾貴。|It cost $4.7B, an expensive lesson.|old+2
2026-01|{pen} 全年交付升一倍多|{pen} more than doubles deliveries|四十三萬架，年底第一次有季度盈利。|It delivered 429,000 cars and then its first quarterly profit.|pen+7
2026-01|{amz} 再裁 16,000 人|{amz} cuts 16,000 more jobs|同時傾緊投資 AI 公司五百億。|It is also in talks to invest up to $50B in an AI lab.|amz+1
2026-01|{mem} 240 億美元擴充新加坡廠|{mem} to spend $24B in Singapore|AI 食晒記憶體，手機同電腦都要加價。|AI is eating the supply, and phones and PCs cost more.|mem+7 buk+4
2026-02|{sil} 單季收入 681 億美元|{sil} takes $68.1B in a quarter|又一次紀錄，市場已經見慣不怪。|Another record, and markets hardly blink.|sil+2
2026-02|美國最高法院推翻緊急關稅|US Supreme Court strikes down emergency tariffs|入口商排隊追討退稅。|Importers are queueing for refunds.|*+2 #cn+3 @car+2 g-3
2026-02|{spx} 同 AI 公司合併|{spx} merges with an AI company|估值 1.25 萬億美元，話要喺太空起數據中心。|Together they are valued at $1.25 trillion and want data centres in space.|@spa+6 @ai+2 spx+10
2026-04|{buk} 同 {han} 賺到史上最多|{han} and {buk} post record profits|一季賺多過以前成年，工會即刻要求分紅。|One quarter beat past full years, and unions want a share.|han+10 buk+12 #kr+4
2026-03|{del} 大裁員畀錢起數據中心|{del} cuts jobs to pay for data centres|印度約 12,000 人受影響。|About 12,000 go in India alone.|del-3
2026-04|四名太空人繞月歸來|Four astronauts fly around the Moon and back|五十幾年嚟第一次，全球直播九日。|It is the first time in over 50 years.|aeg+4 old+4 @spa+6
2026-04|{blu} 火箭送 {sky} 衛星去錯軌道|{blu} rocket puts a {sky} satellite in the wrong orbit|衛星要主動墜毀，火箭停飛調查。|The satellite was brought down and the rocket grounded.|sky-14
2026-04|{cor} 142 億美元買返愛爾蘭廠|{cor} buys back its Irish plant for $14.2B|兩年前缺錢先賣咗一半。|It had sold almost half two years earlier when short of cash.|cor+5
2026-04|{brl} 市值過二萬億|{brl} passes $2 trillion|由收購起家，靠 AI 訂製晶片衝頂。|Built on buying others, it soared on custom AI chips.|brl+7
2026-05|{mem} 市值破萬億|{mem} becomes a trillion-dollar company|記憶體一向大起大落，今次話唔同。|Memory has always boomed and bust. This time is different, they say.|mem+12
2026-05|中國訂二百架 {old} 客機|China orders 200 {old} jets|兩國關係回暖嘅訊號。|It is a sign of warmer ties.|old+6 eur-1 g-5
2026-05|{met} 再裁一成人|{met} cuts another tenth of its staff|老闆話 AI 工具令細團隊都做到大事。|Its boss says AI lets small teams do more.|met+2
2026-06|{spx} 創紀錄上市|{spx} lists in a record offering|集資 750 億美元，估值 1.77 萬億。|It raised $75B at a value of $1.77 trillion.|@spa+12 qui+8 sky+4 old-1 spx+12
2026-06|{wan} 同 {cfg} 上咗五角大樓名單|Pentagon lists {wan} and {cfg}|{wan} 即刻入稟，十月攞到臨時禁制令。|{wan} sued and won an injunction in October.|wan-6 cfg-4 g+6
2026-06|{opn} 平價車開始交付|{opn} delivers its cheaper SUV|四萬幾美元起，成敗就睇佢。|It starts in the $40,000s and could decide the firm's future.|opn+8
2026-06|{buk} 市值超越 {han}|{buk} overtakes {han} in value|韓國股市第一次換龍頭。|Korea's market has a new leader for the first time in decades.|buk+9 han-1
2026-07|{pek} 單季盈利創新高兼加碼美國|{pek} posts a record and lifts US plans again|美國總投資去到 2,650 億美元。|Its total US commitment reaches $265B.|pek+6 lum+3
2026-07|{rhn} 計劃德國減五萬個職位|{rhn} to cut 50,000 German jobs|2030 年前完成，工會話會抗爭。|The cuts run to 2030, and the union vows to fight.|rhn+2 #de-2
2026-07|紐約州暫停批新數據中心|New York pauses new data centres|電費升到居民頂唔順。|Residents are fed up with power bills.|@ai-3 sil-2
2026-08|{met} 百七億美元了結青少年案|{met} to pay up to $17.1B over harm to teens|四十七個州受惠，仲要改程式設計。|Forty-seven states share it, and its apps must change.|met-5
2026-08|走私 AI 伺服器去中國，多人被控|Several charged with smuggling AI servers to China|貨品經第三地轉運，標籤都換埋。|Goods went through third countries with new labels.|sil-1 g+4
2026-09|最大火箭終於入軌|The largest rocket reaches orbit|第十四次試飛，仲放咗廿六粒衛星。|It took 14 flights and released 26 satellites.|@spa+8 old-2 eur-2
2026-10|{uni} 因賣司機數據罰 2.2 億|{uni} pays $220M over driver data|保險公司靠啲數據加保費。|Insurers had used it to raise premiums.|uni-1
2026-11|{qui} 小火箭飛夠一百次|{qui} small rocket flies its hundredth mission|軍方仲批咗貸款，幫佢造大火箭。|The Pentagon also pledged a loan for its larger one.|qui+5
2026-11|{cer} 等三大電訊商夾手做衛星電話|{cer} and two rivals join forces on satellite calls|對抗自己落場嘅 {spx}。|They face {spx}, which now sells service itself.|cer+1 sky+3 spx-1
2026-11|中國否決 {sof} 收購機械人業務|China blocks {sof} robot deal at home|其他國家已經放行，得中國話唔得。|Others had cleared it.|sof-3 g+2
`;
const fx = s => {
  const e = {};
  for (const t of s.trim().split(/\s+/)) {
    const m = /^([@#*]?)([a-z]*)([+-][\d.]+)$/.exec(t); if (!m) throw new Error('fx ' + t);
    const v = +m[3];
    if (m[1] === '*') e.all = v / 100; else if (!m[1] && m[2] === 'g') e.g = Math.round(v * .5); // 事件多咗，每單對緊張度影響減半

    else { const k = m[1] === '@' ? 's' : m[1] === '#' ? 'k' : 'c'; (e[k] = e[k] || {})[m[2]] = v / 100; }
  }
  return e;
};
// 加喺尾，唔好插入中間：舊進度用編號記住新聞
for (const l of TXT.trim().split('\n')) {
  const p = l.split('|'); if (p.length !== 6) throw new Error(l);
  const [y, m] = p[0].split('-').map(Number);
  D.NEWS.push([y + Math.floor((m - 1) / 3) / 4, [p[1], p[2]], [p[3], p[4]], fx(p[5])]);
}
D.REAL = D.NEWS.length;
})(typeof window !== 'undefined' ? window : globalThis);
