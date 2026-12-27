// 真實事件新聞（第三批）。格式同 news.js 一樣；最後一格「-」即係唔影響股價。
// 標題同內文係自己寫，唔係抄報道。資料來源見 SOURCES.md。內文只寫當日知道嘅事，唔好劇透。
(function (root) {
const D = root.D || require('./data.js').D;
const TXT = `
2002-01|{app} 推出似枱燈嘅電腦|{app} sells a computer that looks like a lamp|屏幕浮喺半空，可以郁嚟郁去。|The screen floats on an arm.|app+1
2002-03|美國加鋼鐵關稅|US puts tariffs on steel|最高三成，歐洲話會報復。|They reach 30%, and Europe threatens to answer.|uni-1 rou-1 g+1
2002-06|歐洲第一架火星船準備登陸器|Europe builds its first Mars lander on a shoestring|英國教授搵樂隊同畫家幫手宣傳，為登陸器籌錢。|A British professor recruited a band and an artist to help raise the money.|eur+0.5
2002-08|{sil} 對手推出第一粒 256 位顯示卡|A graphics rival takes the speed crown from {sil}|{sil} 新卡遲到，仲嘈過風筒。|{sil}'s answer is late and sounds like a hairdryer.|sil-6
2002-10|{hyu} 喺北京開合資車廠|{hyu} opens a joint venture in Beijing|兩個月就起好第一架車。|The first car came out within months.|hyu+3 #cn+1
2002-12|美國決定部署反導彈系統|US decides to field a missile shield|{old} 同 {aeg} 都有份供貨。|{old} and {aeg} will both supply it.|old+2 aeg+2 g+1
2003-02|美商告中國電訊設備商抄軟件|US network firm sues a Chinese telecom giant for copying|{brg} 話連錯處都一樣。翌年和解。|{brg} says even the bugs match. They settled the next year.|brg+1 #cn-1
2003-02|穿梭機返航解體，七人遇難|A shuttle is lost on its way home with seven aboard|整個機隊停飛，太空站靠俄國飛船接送。|The fleet is grounded, and the space station will rely on Russian capsules.|old-3 aeg-3
2003-03|{cor} 推出手提電腦無線平台|{cor} puts Wi-Fi inside laptops|咖啡店開始裝無線網絡。|Coffee shops are starting to install hotspots.|cor+4 brl+1
2003-04|{app} 開網上唱片舖|{app} opens an online music shop|一首歌九毫九，一星期賣咗一百萬首。|Songs cost 99 cents, and a million sold in a week.|app+6
2003-05|歐洲決定起自己嘅導航系統|Europe agrees to build its own satnav|唔想成日靠美國軍方嘅訊號。|It does not want to depend on a US military signal.|@sat+1 #de+1 #fr+1 #nl+1
2003-05|日本小行星飛船出發|Japan sends a probe to an asteroid|用離子引擎，要去攞塵返嚟。|It has ion engines and orders to bring back dust.|mih+1
2003-06|日本車廠同中國國企組大型合資|Japanese carmaker forms a big venture with a Chinese state firm|一條生產線造齊貨車同私家車。|It will build everything from trucks to family cars.|#cn+1 #jp+1
2003-06|歐洲火星船出發|Europe's first Mars mission departs|搭俄國火箭，六個月後到。|It rides a Russian rocket and should arrive in six months.|eur+1
2003-07|美國兩部火星車先後出發|Two US rovers leave for Mars|原定只行九十日。|Each is meant to last 90 days.|aeg+1 old+1
2003-08|美加大停電，五千萬人摸黑|Blackout leaves 50 million in the dark in the US and Canada|軟件警報壞咗，一條線踫到樹就全網倒。|An alarm had failed, and a line touching a tree brought down the grid.|@bat+1 *-0.5
2003-09|歐洲兩大航空公司宣布合併|Two of Europe's flag carriers agree to merge|法國同荷蘭坐埋一齊，會係全球收入最高嘅航空公司。|The French and Dutch airlines together will have the highest sales in the industry.|eur+0.5
2003-10|中國入股歐洲導航計劃|China buys into Europe's satnav project|會出大約 2 億歐元。|It pledged about €200M.|#cn+1
2003-10|中國首位太空人升空|China sends its first astronaut to space|兜咗地球 14 圈，21 個鐘後平安返嚟。|He circled Earth 14 times and was back in 21 hours.|#cn+3 @spa+1
2003-10|日本三個太空機構合併|Japan merges three space agencies into one|想減少重複開支，亦想減少失敗。|The hope is less waste and fewer failures.|mih+1
2003-11|日本火箭帶住間諜衛星自毀|Japanese rocket is destroyed with spy satellites aboard|一枚助推器冇甩開，停飛超過一年。|One booster failed to drop away. Flights stop for over a year.|mih-3
2003-11|中國電訊商同美國網絡商合資|Chinese telecom giant sets up a venture with a US network firm|借對方招牌打入海外。|It gets a known name to sell under abroad.|brg-1 #cn+1
2003-12|{old} 決定造塑膠飛機|{old} gives the go-ahead to a plastic airliner|機身一半係碳纖維，慳兩成油。|Half the airframe is carbon fibre, and it should burn 20% less fuel.|old+3
2004-01|中國公布登月三步走|China sets out a three-step Moon plan|先繞月，再落地，最後帶樣本返嚟。|Orbit first, then land, then bring rock home.|#cn+1
2004-01|兩部火星車平安落地|Two rovers bounce safely onto Mars|包住氣囊彈咗廿幾下。|Airbags took more than two dozen bounces.|old+2 aeg+1 @spa+1
2004-01|美國總統話要返月球|US president calls for a return to the Moon|穿梭機 2010 年退役，慳返嘅錢用嚟起新船。|The shuttle will retire in 2010 to pay for a new ship.|aeg+3 old+2 @spa+2
2004-03|俄羅斯太空局換新局長|Russia's space agency gets a new chief|新局長係將軍出身，話要起新飛船。|The new head is a general who says he wants a new crew ship.|-
2004-04|{goo} 送一 GB 電郵，有人以為愚人節玩笑|{goo} offers 1 GB of email and many think it is a prank|對手當時得幾 MB。|Rivals offered a few megabytes, and it was 1 April.|goo+2 msf-1
2004-06|歐美導航訊號講掂數|US and Europe agree on satnav signals|兩邊訊號可以一齊用，手機會定位得更準。|Devices will be able to use both, which means better fixes.|bnd+1
2004-07|探測船進入土星軌道|A probe enters orbit around Saturn|飛咗七年先到，之後會放一個小艇落土衛六。|The trip took seven years. Next it will drop a small lander on Titan.|@spa+1
2004-08|{goo} 上市|{goo} goes public|用拍賣定價，每股 85 美元，華爾街唔慣。|It set its $85 price by auction, which Wall Street disliked.|goo+8 @sw+2
2004-09|太陽風樣本艙撞落沙漠|Solar wind capsule slams into the desert|降落傘冇開。科學家喺碎片入面執返部分樣本。|The parachute never opened. Scientists are picking samples out of the wreck.|aeg-1
2004-10|英國富豪開太空旅遊公司|British tycoon starts a space tourism firm|票價二十萬美元，即日有人落訂。|Tickets are $200,000 and people paid deposits the same day.|@spa+1
2004-12|美國老牌電腦商將電腦業務賣俾中國公司|The inventor of the office PC sells its PC arm to China|十二億半，連黑色手提電腦個牌子一齊賣。|The $1.25B deal includes the famous black laptops.|#cn+2 del+1
2004-12|南亞海嘯|Tsunami strikes the Indian Ocean coast|衛星相幫手搵邊度仲有路。印度話會起警報系統。|Satellite pictures are showing which roads remain. India plans a warning system.|@sat+1
2005-01|小艇降落土衛六|A lander touches down on Titan|傳返嚟嘅相有河道同圓石，不過流嘅係甲烷。|Its pictures show river channels and rounded stones, carved by methane.|eur+1
2005-01|印度太空局同初創簽衛星頻譜合約|Indian space agency signs a spectrum deal with a startup|初創想用嚟做手機同車上電視。|The startup wants to beam video to phones and cars.|-
2005-01|{sap} 出手撐俾 {del} 收購嗰間嘅客|{sap} woos customers of a firm {del} just bought|買咗一間維護公司，搶人哋啲客。|It bought a support company to win them over.|sap+1 del-1
2005-02|俄國火箭會喺法屬圭亞那起飛|Russian rockets will fly from French Guiana|近赤道，同一枚火箭可以載多啲貨。|Near the equator the same rocket lifts more.|eur+1
2005-02|睇片網站喺車房起家|A video-sharing site starts above a pizza shop|第一段片係創辦人喺動物園。|Its first clip shows a founder at the zoo.|@sw+1
2005-03|{blu} 靜靜哋試飛一部方枱|{blu} quietly flies something shaped like a table|四部噴射引擎，升咗 96 米再落返嚟。|Four jet engines took it 96 metres up and back down.|-
2005-05|{old} 同 {aeg} 合併火箭業務|{old} and {aeg} to merge their rocket businesses|兩間平時係死對頭，為咗軍方訂單坐埋一齊。|The bitter rivals will share military launches.|old+2 aeg+2 spx-1
2005-05|{ren} 換帥，新老闆同時管兩間車廠|{ren} gets a boss who runs two carmakers at once|佢要巴黎同橫濱兩邊飛。|He will split his weeks between Paris and Yokohama.|ren+2
2005-05|{hyu} 阿拉巴馬廠開工|{hyu} opens its Alabama plant|十七億美元，當地政府俾咗好多優惠。|The $1.7B plant came with generous local incentives.|hyu+3
2005-06|{eur} 同 {old} 補貼官司打到世貿|{old} and {eur} subsidy fight goes to the trade court|兩邊都話對方偷食。拗足十七年。|Each accuses the other of cheating. It ran for 17 years.|old-0.5 eur-0.5
2005-07|探測器撞落彗星|A probe hits a comet on purpose|想睇下入面有咩。撞出嚟嘅塵比預期多。|The aim was to see inside. More dust came out than expected.|-
2005-07|人民幣同美元脫鈎|China lets the yuan move|即日升二巴仙。|It rose 2% at once.|#cn+1 *-0.3
2005-07|穿梭機停咗兩年半後復飛|The shuttle flies again after two and a half years|又有發泡膠甩落嚟，跟住再停。|Foam came loose once more, and flights are on hold again.|old+0.5 aeg+0.5
2005-08|{bai} 美國上市首日升三倍半|{bai} soars 354% on its US debut|{goo} 之前仲買咗佢少少股份。|{goo} had bought a small stake a year earlier.|bai+15 @sw+1
2005-09|風災令美國油價破三蚊|Hurricane pushes US petrol past $3 a gallon|大架車賣唔出，油電車要排隊。|Big trucks sit unsold while hybrids have waiting lists.|mei+2 rou-2 uni-2
2005-10|俄羅斯批出十年太空預算|Russia approves a ten-year space budget|三千幾億盧布，主要用喺衛星同太空站。|Just over 300 billion roubles, mostly for satellites and the station.|-
2005-11|日本小船兩次踫到小行星|Japanese probe touches an asteroid twice|燃料漏晒，通訊又斷，返唔返到地球冇人知。|Its fuel has leaked and contact comes and goes. Getting home is in doubt.|mih+1
2005-11|{msf} 新遊戲機開賣，即日賣斷|{msf} new console sells out on day one|北美舖頭通宵排長龍，網上炒到過千蚊。|Shoppers queued overnight and resale prices passed $1,000.|msf+1 sny-2
2005-12|歐洲第一粒導航試驗衛星升空|Europe launches its first test satnav satellite|趕喺頻率牌照過期之前發射。|It went up just in time to keep the frequency licence.|@sat+1
2006-01|彗星塵送返地球|Comet dust comes back to Earth|樣本艙平安落地，入面嘅微粒比頭髮仲幼。|The capsule landed safely, carrying grains finer than hair.|aeg+1
2006-03|{amz} 開始出租伺服器|{amz} starts renting out computer storage|一 GB 一個月一毫半。分析師唔明網上書店做呢樣嘢做乜。|It costs 15 cents a gigabyte a month. Analysts wonder why a bookshop is doing this.|amz+2 @sw+1
2006-06|科學家搵到方法教深層神經網絡|A way to train deep neural networks is found|一層一層咁教，唔使一次過學晒。學術界反應普通。|It trains one layer at a time. The field gave it a polite nod.|@ai+1
2006-07|俄羅斯放棄有翼飛船計劃|Russia drops its winged spacecraft|三份標書都唔合格，舊款太空船要繼續用。|None of three bids was good enough, so the old capsule carries on.|-
2006-07|{cor} 新處理器快四成，反攻 {zen}|{cor} hits back at {zen} with a much faster processor|耗電仲少咗。|It uses less power too.|cor+5 zen-6
2006-07|一個限 140 字嘅網站開張|A site for 140-character messages opens|試用者話唔知有咩用。|Early users were unsure what it was for.|@sw+1
2006-08|冥王星俾人除名|Pluto loses its place among the planets|天文學家投票決定，網民好嬲。|Astronomers held a vote. The public is not happy.|-
2006-10|日本電器廠五十幾億買核電商|Japanese electronics firm buys a nuclear plant builder for $5.4B|出價遠高過對手，分析師話太貴。|It paid far more than its rivals offered. Analysts call it steep.|#jp+1
2006-11|{blu} 火箭第一次離地|{blu} makes its first rocket hop|升到 85 米，座右銘係慢慢嚟。|It rose 85 metres. The company says it likes to go step by step.|-
2006-11|{sny} 新遊戲機六百蚊一部，賣一部蝕一部|{sny} launches a $600 console and loses money on each|入面嘅晶片夠做超級電腦。|Its chip is powerful enough for supercomputers.|sny-2 sil+1
2006-11|{sil} 畀工程師用顯示卡計數|{sil} lets engineers run sums on graphics cards|寫程式嘅人可以用顯示卡計科學數。投資者問幾時賺返錢。|Scientists can now program them directly. Investors ask when it will pay.|sil+1 @ai+1
2006-12|美國兩大火箭商正式合一|America's two big rocket makers become one|政府覺得平過養兩間。|The government thinks one is cheaper than two.|old+1 aeg+1
2006-12|大學實驗室走出嚟嘅電池公司集資|Battery firm out of a university lab raises money|佢嘅電池充得快，仲冇咁易着火。|Its cells charge fast and are less likely to catch fire.|@bat+1
2007-01|海上發射平台火箭爆炸|Rocket explodes on its floating launch pad|平台大修要成年，衛星客戶紛紛改期。|Repairs to the platform will take a year and customers are rebooking.|old-2 eur+2
2007-06|{app} 電話開賣，有人排隊排四日|People queue for days to buy {app}'s phone|三十個鐘賣咗廿七萬部。|It sold 270,000 in 30 hours.|app+4 cer+2
2007-07|太空船引擎測試爆炸，三人遇難|Three die in a rocket engine test|事發喺加州沙漠。試驗暫停，計劃要推遲。|It happened in the Californian desert. Testing has stopped.|-
2007-09|日本大型月球衛星出發|Japan sends a large orbiter to the Moon|帶埋高清鏡頭，想影地球升起。|It has an HD camera and hopes to film Earth rising.|mih+1
2007-10|中國第一粒月球衛星出發|China's first Moon orbiter departs|會影低成個月面。|It will map the whole surface.|#cn+1
2007-10|初創話電動車換電只要幾分鐘|Startup plans to swap car batteries in minutes|集資二億，話第一站係以色列。|It raised $200M and will begin in Israel.|@bat+1
2007-10|{sap} 48 億歐元買法國軟件商|{sap} buys a French software firm for €4.8B|{del} 早幾個月先買咗佢對手。|{del} had bought its rival months before.|sap-1 del+0.5 #de+1
2008-01|{ren} 會為以色列換電計劃造車|{ren} will build cars for Israel's battery-swap plan|車主唔買電池，按里數交月費。|Drivers would pay by distance and never own the battery.|ren+1 @bat+1
2008-02|美國射落自己嘅壞衛星|US shoots down its own dead satellite|一枚艦載導彈喺 247 公里高空打中。|A ship-launched missile hit it 247 km up.|aeg+1 g+1
2008-02|{ren} 入股俄羅斯最大車廠|{ren} buys into Russia's largest carmaker|十億美元買四分一。|It paid $1B for a quarter of the company.|ren+1
2008-02|{sny} 藍光碟打贏格式戰|{sny} wins the war to replace the DVD|對手宣布停產，戲院公司全部轉軚。|Its rival gave up after the film studios switched sides.|sny+3
2008-04|歐洲貨船自動對接太空站|European cargo ship docks itself to the station|由頭到尾冇人揸，靠雷射睇距離。|Nobody was at the wheel. Lasers judged the distance.|eur+2
2008-04|歐洲導航計劃改由政府包底|Taxpayers take over Europe's satnav|私人財團談唔攏，34 億歐元由公帑出。|Private backers could not agree, so €3.4B will come from public funds.|@sat+1
2008-04|印度一枚火箭放十粒衛星|Indian rocket puts ten satellites up at once|當年係紀錄，收費比歐美平好多。|That was a record, at well below Western prices.|-
2008-04|{app} 買入細細間晶片設計公司|{app} buys a small chip designer|二億七千萬買一百五十個工程師。冇人知佢想做乜。|The $278M deal brings 150 engineers. {app} will not say what they are for.|app+1 cor-0.5
2008-05|登陸器喺火星北極掘到冰|Lander digs up ice near Mars's north pole|白色嘢曬咗幾日就消失，證明係水冰。|White lumps vanished after a few days in the sun, which means water ice.|aeg+1
2008-06|八千幾人報考歐洲太空人|Over 8,000 apply to be European astronauts|只請六個，錄取率低過名校。|Six will be chosen, tougher odds than any university.|-
2008-06|{app} 電話連 3G，價錢減半|{app} halves the price of its phone and adds 3G|頭個週末賣一百萬部。|A million went in the first weekend.|app+3 brg-0.5 bnd+1
2008-07|油價升到 147 美元|Oil hits $147 a barrel|大車滯銷，底特律開始關線。|Trucks are not selling and Detroit is closing lines.|rou-4 uni-5 mei-1 @bat+3 tsa+2
2008-08|北京奧運用五十架電動巴士|Beijing's Olympics run on electric buses|電池換完即走。|Their batteries are swapped, not charged.|#cn+1 @bat+1
2008-09|中國太空人首次踏出艙外|Chinese astronaut makes a first spacewalk|喺外面揮國旗，全程約二十分鐘。|He waved a flag during a walk of about 20 minutes.|#cn+2
2008-09|{goo} 推出瀏覽器|{goo} launches a web browser|用漫畫書嚟介紹，開網頁快咗好多。|It was introduced with a comic book, and it is quick.|goo+1 msf-1
2008-10|印度月球船出發|India sends its first probe to the Moon|帶住十一部儀器，會搵月球上有冇水。|It carries eleven instruments and will look for water.|-
2008-10|第一部 {goo} 系統手機開賣|The first phone running {goo} software goes on sale|有實體鍵盤，外形普通，但系統免費俾人用。|It has a slide-out keyboard. Any maker may use the software for free.|goo+2 app-1 bnd+1 han+1
2008-10|美國七千億救銀行|US passes a $700B bank rescue|第一次投票唔過，股市即刻插水。|The first vote failed and shares plunged.|*-6
2008-11|{hyu} 喺捷克開廠|{hyu} starts building cars in Czechia|歐洲造就唔使交關稅。|Building in Europe avoids import duty.|hyu+1
2008-11|中國四萬億刺激經濟|China launches a four-trillion-yuan stimulus|高鐵同公路係大贏家。|Railways and roads get most of it.|#cn+5 *+2
2008-12|{cfg} 插電車先賣俾銀行同公家|{cfg} sells plug-in cars to banks and city halls|市民仲未買到。純電行一百公里。|It covers 100 km on battery, though the public must wait.|cfg+4 @bat+1
2009-01|一種冇銀行嘅網上貨幣出現|A currency without a bank appears online|冇人知發明人係邊個，暫時一毫子都唔值。|Nobody knows who made it, and it is worth nothing yet.|-
2009-01|德國記憶晶片廠破產|German memory chip maker goes bankrupt|價錢跌到低過成本。|Prices had fallen below cost.|mem+2 han+2 buk+3 #de-1
2009-01|中國十個城市試電動巴士，每年加一千架|China picks cities to run a thousand electric vehicles each|政府包埋補貼。|The state will subsidise them.|cfg+3 @bat+2 #cn+1
2009-02|歐洲同瑞典手機晶片商合併|European and Swedish phone chip units merge|各佔一半，想追返 {bnd}。|They own half each and want to catch {bnd}.|bnd+1 @chp-1
2009-02|{met} 加咗「讚好」掣|{met} adds a button for liking things|有用家問點解冇「唔讚」。|Some users ask where the opposite button is.|-
2009-03|專搵行星嘅望遠鏡升空|A planet-hunting telescope launches|佢會盯住十五萬粒星，等佢哋暗一暗。|It will watch 150,000 stars and wait for them to dim.|old+1
2009-03|美股終於止跌|US shares stop falling at last|由高位計跌咗過半，之後連升三個星期。|They had lost more than half since the peak, then climbed for three weeks.|*+6
2009-05|換電站示範，八十秒搞掂|Battery swap demo takes under two minutes|機械手喺車底換，司機唔使落車。|A robot works from below while the driver stays seated.|@bat+1 @ai+1
2009-06|海上發射公司申請破產|The sea-launch company files for bankruptcy|債主排長龍，仲有未飛嘅訂單。|It owes a long list of creditors and still has flights to deliver.|old-1 eur+1
2009-06|美國推舊車換現金|US pays drivers to scrap old cars|每架最多四千五，一個月派晒十億。|Up to $4,500 a car, and the first $1B was gone within a week.|rou+3 mei+2 hyu+2 @car+2
2009-06|一千四百萬張相嘅圖庫公開|A library of labelled photos opens to researchers|由網民幫手逐張標籤，想教電腦認嘢。|Online workers label each picture so computers can learn to see.|@ai+1
2009-07|美國月球火箭超支，專家組要檢討|A panel reviews America's costly Moon rocket|話每年差三十億先做得到。|It finds the plan is about $3B a year short.|aeg-1 old-0.5 spx+1
2009-08|美國派 24 億俾電池同電動車廠|US hands out $2.4B for batteries and electric cars|想將亞洲嘅生產線搬返嚟。|It wants some of Asia's factories at home.|@bat+3 uni+1 tsa+1
2009-09|日本送貨去太空站|Japan sends its first cargo ship to the station|由機械臂捉住佢，再接上去。|The station's arm caught it and pulled it in.|mih+2
2009-09|美國電池新星上市首日升五成|US battery star jumps 50% on its first day|集資近四億，仲未賺過錢。|It raised nearly $400M and has yet to turn a profit.|@bat+2
2009-10|{msf} 新視窗系統搵返口碑|{msf} wins back users with a new Windows|上一代太慢，好多公司跳過咗。|Many firms had skipped the slow version before it.|msf+3 del+2 cor+1
2009-12|太空旅遊船亮相|A tourist spaceship is unveiled|可以坐六個客，掛喺大飛機下面升空。|It seats six and is carried up beneath a larger plane.|-
2010-01|{goo} 話唔再喺中國過濾搜尋|{goo} says it will stop censoring search in China|之前俾黑客入侵，話寧願離場。|It had been hacked and says it is ready to leave.|goo-2 bai+12 g+2
2010-01|印度開自己嘅太陽能計劃|India launches a national solar plan|目標 2022 年二千萬千瓦。|The target is 20 gigawatts by 2022.|@bat+1
2010-02|美國想請私人公司載太空人|US wants private firms to carry its astronauts|老牌火箭商話唔安全，新公司話等呢日好耐。|The old contractors call it unsafe. Newcomers have waited years for this.|spx+4 old-1 aeg-1
2010-04|{ren} 同德國平治母公司互相持股|{ren} swaps shares with a German luxury carmaker|一齊造細車同引擎。|The two will share small cars and engines.|ren+2 #de+1
2010-04|東京的士試用換電|Tokyo taxis try battery swapping|三架車輪住換，一日換幾次。|Three cars swap several times a day.|@bat+1 #jp+1
2010-04|冰島火山灰封咗歐洲天空|Icelandic ash closes Europe's skies|六日取消近十萬班機。|Nearly 100,000 flights were cancelled in six days.|eur-1 old-0.5
2010-05|日本風帆飛船張開太陽帆|Japan unfurls a solar sail in space|唔使燃料，淨係靠陽光推住行。|It needs no fuel, only the push of sunlight.|mih+1
2010-05|美股五分鐘插水一千點又彈返|US shares plunge and recover within minutes|高頻交易程式互相沽貨。|Trading programs had been selling to each other.|*-2
2010-06|小行星樣本船七年後返到屋企|Asteroid probe limps home after seven years|船身燒毀，樣本艙喺澳洲沙漠搵返。|The ship burned up, but its capsule was found in the Australian desert.|mih+2 #jp+1
2010-06|{wan} 嘅付款服務要申請牌照|China says online payment firms need a licence|外資成分成為問題。|Foreign ownership becomes an awkward question.|wan-0.5 npg-0.5
2010-06|中國開始補貼私人買電動車|China starts paying people to buy electric cars|純電每架最多六萬人民幣。|A pure electric can get up to 60,000 yuan.|cfg+4 @bat+3
2010-07|太陽能飛機連飛 26 個鐘|Solar plane stays up for 26 hours|夜晚靠日頭充嘅電池，天光仲有剩。|It flew through the night on batteries and landed with charge to spare.|@bat+1
2010-07|{pek} 開始起台中大型晶圓廠|{pek} breaks ground on a huge plant in Taichung|投資三千億台幣。|It will cost around $9B.|pek+2 lum+1
2010-08|中國民營車廠買起瑞典名牌|Chinese carmaker completes purchase of a Swedish brand|約十五億美元，{rou} 十一年前買入時俾咗六十幾億。|It paid about $1.5B to {rou}, which had bought it for over $6B.|rou+2 #cn+2
2010-08|{cor} 十四億買手機晶片部門|{cor} buys a phone chip business for $1.4B|由德國人手上買。佢供應緊 {app} 部電話。|The German unit's chips are inside {app}'s phone.|cor+1 #de+1
2010-08|{xia} 成立，創辦人同員工一齊飲粥開工|{xia} starts up over bowls of porridge|八個創辦人，做緊手機軟件。|Eight founders are working on phone software.|#cn+0.5
2010-10|俄方接手海上發射公司|Russian partner takes over the sea-launch company|脫離破產保護，總部由加州搬去瑞士。|It leaves bankruptcy and moves its base from California to Switzerland.|-
2010-10|阿布扎比入股太空旅遊公司|Abu Dhabi buys into space tourism|前後 2.8 億美元，佔差唔多三分一。|It has put in $280M for about a third.|-
2010-10|相片分享程式開張，兩個月一百萬人|Photo-sharing app gains a million users in two months|公司得四個人。|The company has four staff.|@sw+1
2010-12|三粒俄國導航衛星跌落太平洋|Three Russian navigation satellites fall into the Pacific|上面級入多咗燃料，太重上唔到軌道。|The upper stage was loaded with too much propellant to reach orbit.|-
2010-12|日本金星船錯過入軌|Japanese probe sails past Venus|引擎中途停咗。團隊話幾年後兜返去再試。|Its engine cut out. The team hopes for another try in a few years.|mih-1
2010-12|日本推出大量生產純電動車|Japan's first mass-market electric car goes on sale|充滿電行百幾公里，平過好多人估。|It covers a little over 100 km on a charge, and costs less than many expected.|@bat+3 tsa-1
2011-03|水星有咗第一粒人造衛星|Mercury gets its first orbiter|遮陽板外面熱過焗爐，入面同室溫差唔多。|Outside the sunshade it is hotter than an oven. Behind it, room temperature.|-
2011-05|{cor} 將電晶體做成立體|{cor} makes transistors three-dimensional|對手仲用緊平面嘅。|Its rivals are still building flat ones.|cor+3 zen-1 lum+1
2011-05|俄羅斯搜尋公司紐約上市，集資 13 億|Russian search firm raises $1.3B in New York|{goo} 之後最大單科網上市。|It was the largest internet listing since {goo}.|goo-0.5
2011-07|離子引擎飛船到達灶神星|Ion-powered ship reaches Vesta|佢會住一年，再轉去第二粒小行星，以前未有人做過。|It will stay a year, then move on to a second asteroid, which no craft has done.|@spa+1
2011-07|俄羅斯無線電望遠鏡升空|Russia launches a giant radio telescope|同地面天線拍住用，等於一個比地球大好多嘅望遠鏡。|Paired with dishes on the ground it acts like one far larger than Earth.|-
2011-08|{blu} 試驗火箭超音速時失控|{blu} loses a test rocket at supersonic speed|公司出咗篇短文交代，好少有。|It explained the loss in a short note, a rare thing for the firm.|-
2011-08|日本車廠用電動車電池做屋企後備電|Electric cars in Japan can now power a house|地震停電之後，大家都明呢樣嘢有咩用。|After the quake's blackouts, nobody needs to ask why.|@bat+1 #jp+1
2011-08|{app} 創辦人退任行政總裁|{app} co-founder steps down as chief|接手嘅係管供應鏈嘅營運總監。|The man who ran its supply chain takes over.|app-2
2011-08|{app} 成為全球最值錢公司|{app} becomes the world's most valuable company|石油公司終於讓位。|An oil giant finally gives up first place.|app+3
2011-08|美國首次失去最高信貸評級|US loses its top credit rating|國會為債務上限拗足幾個月。|Congress had argued for months about the debt limit.|*-5
2011-09|中國迷你太空站升空|China launches a small space station|八噸半，用嚟練習對接。|At eight and a half tonnes, it is there for docking practice.|#cn+1
2011-09|有粒子快過光？物理學家唔敢信|Physicists clock particles faster than light and doubt it themselves|意大利實驗室量咗三年，叫全世界幫手搵錯處。|The Italian lab has asked the rest of the world to find its mistake.|-
2011-09|美國公布超重型火箭|US unveils its giant new rocket|用返穿梭機引擎，國會好鍾意，評論話似益返舊承辦商。|It reuses shuttle engines. Congress likes it, and critics see a gift to old contractors.|old+3 aeg+1
2011-10|歐洲導航衛星搭俄國火箭升空|Europe's first navigation satellites ride a Russian rocket|第一次喺南美發射場升空，兩件大事一齊完成。|It was also the Russian rocket's first flight from South America.|eur+1
2011-10|{app} 手機識答人話|{app} phone answers spoken questions|問天氣好叻，問第二啲就搞笑。|It is good on weather and funny on most other things.|app+2 @ai+1
2011-10|{old} 新客機載客首飛，遲咗三年|{old} new airliner carries passengers, three years late|窗大咗，機艙冇咁乾。|It has larger windows and less dry air.|old+2
2011-11|俄羅斯火星飛船困喺地球軌道|Russian Mars probe is stuck around Earth|引擎冇點火，中國第一個火星衛星都跟住報銷。|Its engine never fired, and China's first Mars orbiter was lost with it.|@spa-1
2011-11|中國無人飛船自動對接成功|Chinese ships dock for the first time|美俄之後第三個識做嘅國家。|Only the US and Russia had done it on their own before.|#cn+1
2012-02|歐洲細火箭首飛成功|Europe's small rocket succeeds first time|一次過放咗九粒細衛星，大部分由大學生造。|It carried nine small satellites, most of them built by students.|eur+1
2012-02|三十五美元電腦賣到塞網|A $35 computer crashes the shops selling it|原意係教細路寫程式。|It was meant to teach children to code.|brl+1 @sw+1
2012-04|{met} 十億買相片程式|{met} buys a photo app for $1B|得十三個員工，未賺過錢。|It has 13 staff and has never made money.|met+1
2012-05|{goo} 無人車攞到第一個車牌|{goo} self-driving car gets the first licence|內華達州考牌員坐喺車度，行咗二十幾公里。|Nevada examiners rode along for 22 km.|goo+1 @ai+1
2012-06|中國首位女太空人入軌|China's first woman in space docks by hand|機組仲人手對接咗一次。|Her crew also flew one docking manually.|#cn+2
2012-06|{msf} 自己造平板電腦|{msf} makes its own tablet|幫佢賣開電腦嘅廠商好驚訝。|The PC makers it works with were taken by surprise.|msf-1 del-1
2012-07|中國電訊設備商營收過咗瑞典對手|Chinese telecom giant overtakes its Swedish rival|第一次做到全球第一。|It is number one in the world for the first time.|#cn+2 brg-1
2012-07|歐洲央行話會不惜一切保住歐元|Central banker vows to do whatever it takes to save the euro|一句說話就令債息回落。|One sentence was enough to calm the bond market.|*+2 #de+3 #fr+3 #nl+3
2012-08|一噸重火星車由吊機放落地面|One-tonne rover is lowered onto Mars by a sky crane|控制室話最難係嗰七分鐘。|Controllers called it seven minutes of terror.|old+1 aeg+1
2012-08|三十五年前嘅探測船飛出太陽風範圍|A 35-year-old probe leaves the Sun's bubble|佢仲識傳訊號返嚟，電腦記憶體細過一張相。|It still calls home, with less memory than a single photo.|-
2012-08|俄國火箭上面級失靈，賠咗兩粒衛星|Russian upper stage fails with two satellites aboard|引擎只點咗七秒。保險費又要加。|The engine burned for seven seconds. Insurance will cost more.|@sat-1 eur+1
2012-09|{fox} 計劃喺巴西擴廠|{fox} plans a bigger plant in Brazil|當地造可以避開高關稅。|Building there avoids steep import tax.|fox+1 app+0.5
2012-10|美國電池新星破產|US battery star goes bankrupt|客戶唔夠，又要回收一批壞電池。|It had too few customers and a costly recall.|@bat-3 nin+1
2012-11|歐洲負責造美國登月船後半截|Europe will build the back half of the US Moon ship|用嚟抵銷太空站嘅租金。|The work pays its share of the space station bill.|eur+2 aeg+1
2012-11|{hyu} 承認油耗寫得太靚|{hyu} admits its fuel economy claims were too good|要賠車主油錢。|Owners will be paid back for the extra fuel.|hyu-5
2012-11|{wan} 雙十一一日賣 30 億美元|{wan} sells $3B in a single day|快遞員話要做足兩星期。|Couriers would need two weeks to deliver it all.|wan+2
2012-12|{ren} 平價電動車開賣，電池用租|{ren} sells a cheap electric car and rents out the battery|車價平咗，但每個月要交電池錢。|The price looks low until the monthly battery bill arrives.|ren+1 @bat+1
2012-12|北韓放咗衛星上軌道|North Korea puts a satellite in orbit|聯合國話其實係試導彈。|The UN calls it a missile test.|g+1 #kr-1 aeg+0.5
2013-01|中國零件商買起破產美國電池廠|Chinese parts maker buys the bankrupt US battery firm|政府批准，但軍用嗰部分要剔走。|The government approved it, minus the military business.|#cn+1 @bat+1
2013-01|{old} 新客機電池冒煙，全球停飛|{old} new airliner grounded after batteries smoke|鋰電池過熱。監管機構未講幾時可以再飛。|Its lithium cells overheated. Regulators will not say when it may fly again.|old-3 @bat-1
2013-01|韓國火箭第三次先成功|South Korean rocket succeeds at the third try|下截係俄羅斯貨。|Its first stage was Russian.|#kr+2
2013-02|海上火箭升空 56 秒後墜海|Sea-launched rocket falls after less than a minute|一粒大型通訊衛星沉咗落太平洋。|A large telecom satellite went into the Pacific with it.|eur+1 spx+1 @sat-1
2013-02|流星喺俄羅斯上空爆炸|A meteor explodes over a Russian city|玻璃震碎，千幾人受傷。車 cam 影到清楚。|Shattered windows hurt more than a thousand people. Dashcams caught it all.|@spa+1
2013-04|旅遊太空船首次點火飛行|Tourist spaceship lights its engine in flight|十六秒，超過音速。|Sixteen seconds took it past the speed of sound.|@spa+1
2013-05|換電初創燒晒八億破產|Battery-swap startup collapses after burning over $800M|全球賣咗千幾架車。|It put fewer than 1,500 cars on the road.|@bat-1 ren-1
2013-06|中國太空人喺軌道上課|A Chinese astronaut teaches a class from orbit|六千萬學生睇直播，佢示範水珠點樣浮。|Some 60 million pupils watched her float a ball of water.|#cn+1
2013-07|俄國火箭起飛後即刻翻轉|Russian rocket flips over seconds after launch|感應器裝反咗，三粒導航衛星一齊燒毀。|Sensors had been fitted upside down. Three navigation satellites burned.|eur+1
2013-08|俄羅斯將太空工廠併成一間|Russia merges its space factories into one company|事故太多，政府決定親自管品質。|After too many accidents the state wants a tighter grip on quality.|-
2013-09|日本慳錢火箭用手提電腦控制|Japan launches a rocket run from laptops|八個人就管得掂，以前要成百人。|Eight people ran the launch, where 150 used to.|mih+1
2013-10|月球用雷射傳數據返地球|The Moon calls Earth by laser|速度六百幾兆，比無線電快好多倍。|The link ran at 622 megabits, far quicker than radio.|@sat+1
2013-11|歐洲火箭商承認要減價|Europe's launch company admits it must cut prices|美國新對手開價低過佢好多。|A new American rival is far cheaper.|spx+2 eur-1
2013-11|印度火星船出發，造價平過套電影|India leaves for Mars on less than a film budget|約 7,400 萬美元。火箭唔夠大，要慢慢加速先飛走。|It cost about $74M. The rocket was small, so the probe built up speed lap by lap.|-
2013-11|兩部新遊戲機同月開賣|Two new consoles arrive in the same month|{sny} 首日賣一百萬部，平過對手一百蚊。|{sny} sold a million in a day, priced $100 below {msf}.|sny+3 zen+2 msf+1
2013-12|中國月球車落地|A Chinese rover rolls onto the Moon|三十七年嚟第一次有船軟着陸。|It was the first soft landing there in 37 years.|#cn+2
2014-02|{msf} 換第三任行政總裁|{msf} names its third chief executive|佢管雲端出身，創辦人會做顧問。|He ran the cloud business. A founder stays on as adviser.|msf+2
2014-03|挪威每百架車有一架係電動|One in 100 cars in Norway is now electric|唔使交稅，仲可以行巴士線。|They pay no tax and may use bus lanes.|tsa+3 @bat+1
2014-03|俄羅斯吞併克里米亞，西方落制裁|Russia annexes Crimea and the first sanctions follow|火箭引擎暫時唔受影響。|Rocket engines are spared for now.|g+2 old-1 aeg-1
2014-04|{spx} 告美國空軍，要求公開投標|{spx} sues the US Air Force over launch contracts|話 36 枚火箭一次過俾晒老牌。|It objects to 36 rockets going to one supplier.|spx+1 old-1 aeg-1
2014-05|俄國火箭軸承壞，通訊衛星報銷|Bearing failure destroys a Russian telecom satellite|呢粒原本係國內最強通訊衛星。|It would have been the country's most powerful.|eur+1 @sat-1
2014-05|{app} 三十億買耳筒品牌|{app} buys a headphone brand for $3B|佢歷來最大單收購，順便做音樂串流。|It is the largest deal in its history and comes with a streaming service.|app+1
2014-05|印度換政府，股市創新高|India's election lifts shares to a record|新總理話要將工廠搬嚟印度。|The new leader wants factories to come.|-
2014-06|電腦扮十三歲仔，呃到評判|A program posing as a 13-year-old fools some judges|專家話唔算數。|Experts were not impressed.|@ai+0.5
2014-07|俄羅斯新火箭首飛|Russia flies its first all-new rocket in decades|用煤油同液氧，代替有毒燃料。|It burns kerosene and oxygen in place of toxic fuel.|-
2014-07|太空壁虎失聯五日後搵返|Geckos in orbit back in touch after days of silence|佢哋係實驗一部分，可惜最後冇一隻捱到落地。|They were part of an experiment. Sadly none survived to landing.|-
2014-08|歐洲飛船追到彗星|European probe catches a comet|追咗十年，兜咗地球三次先夠速度。|It took ten years and three swings past Earth to build up speed.|eur+1
2014-08|兩粒歐洲導航衛星放錯軌道|Two European satnav satellites end up in the wrong orbit|燃料管結冰。工程師計緊剩返嘅燃料夠唔夠將佢哋推高。|A fuel line froze. Engineers are working out how far the satellites can climb on what is left.|eur-1
2014-08|德國晶片廠三十億買美國對手|German chip maker buys a US rival for $3B|專做控制電力嘅晶片。|Both make chips that control power.|#de+1 @chp+1
2014-08|俄羅斯禁西方食品入口|Russia bans food imports from the West|芝士同蘋果要由第二度買。|Cheese and apples must come from elsewhere.|#de-0.5 #fr-0.5 #nl-0.5
2014-09|印度第一次就入到火星軌道|India reaches Mars orbit at the first try|之前冇國家第一次就成功。|No country had managed that before.|@spa+1
2014-09|{blu} 會幫老牌火箭商造引擎|{blu} to build engines for an old rival|用嚟代替俄羅斯貨。|They will replace Russian ones.|old+1 aeg+1
2014-09|{sap} 83 億買差旅報銷軟件|{sap} buys an expenses software firm for $8.3B|德國軟件業最大單收購。|It is the largest software deal a German firm has made.|sap-1 @sw+1
2014-09|中國免電動車購置稅|China waives purchase tax on electric cars|慳一成，仲唔使抽籤。|It saves about 10%, and some cities skip the plate lottery too.|cfg+4 @bat+3 #cn+1
2014-10|美國老牌電腦商倒貼錢送走晶片廠|US computer giant pays a rival to take its chip plants|俾十五億人哋收落。接手嘅係 {zen} 分拆出去嗰間。|It handed over $1.5B along with them. The taker was the firm {zen} spun off.|@chp-1 pek+1
2014-11|小艇落到彗星彈咗兩下|Lander bounces twice on a comet|最後停喺陰影度，電池捱咗六十個鐘。|It came to rest in shadow and ran for about 60 hours on battery.|eur+1
2014-11|{hyu} 同姊妹廠就油耗罰款和解|{hyu} and its sister brand settle over fuel claims|一億罰款，加埋放棄排放額度，合共三億幾。|A $100M fine plus lost emissions credits brings the bill to about $350M.|hyu-2
2014-11|{amz} 推出識講嘢嘅喇叭|{amz} launches a speaker that talks back|最多人叫佢計時同播歌。|Most people ask it for timers and songs.|amz+2 @ai+1
2014-12|俄羅斯重型新火箭升空|Russia's heavy new rocket flies|計劃 1990 年代開始，今日先飛到。|The programme began in the 1990s.|-
2014-12|歐洲批准造下一代火箭|Europe approves its next big rocket|目標造價減半，2020 年首飛。|The goal is to fly by 2020 at half the cost.|eur+2
2014-12|日本第二艘小行星船出發|Japan's second asteroid probe departs|今次帶埋炸彈，會炸個窿攞底下嘅樣本。|This one carries an explosive to dig beneath the surface.|mih+1
2014-12|{xia} 估值 450 億，係最貴初創|{xia} is valued at $45B, the most of any startup|三年由零做到中國第一。|It went from nothing to first in China in three years.|han-1 app-0.5
2015-01|初創計劃放 650 粒網絡衛星|Startup plans 650 internet satellites|{bnd} 同英國富豪公司都有份投資。|{bnd} and a British tycoon's group are backing it.|bnd+1 ring-2 @sat+1
2015-02|中國兩大叫車程式合併|China's two ride-hailing apps merge|{npg} 同 {wan} 各撐一間，終於唔使再鬥派錢。|{npg} and {wan} each backed one and are tired of paying riders.|npg+1 wan+1
2015-03|飛船進入穀神星軌道|A probe settles into orbit at Ceres|隕石坑入面有兩點白光，科學家仲未知係乜。|Two bright spots shine in one crater, and nobody can say what they are.|@spa+1
2015-04|{blu} 載客火箭第一次去到 93 公里|{blu} tourist rocket climbs to 93 km|船艙平安，火箭落地失敗。|The capsule came home safely. The booster did not.|@spa+1
2015-04|法國政府加持 {ren}，想要雙倍投票權|France raises its {ren} stake to win double votes|日本拍檔好唔開心。|Its Japanese partner is not pleased.|ren-1 #fr-1
2015-05|墨西哥衛星隨俄國火箭燒毀|Mexican satellite lost on a Russian rocket|渦輪泵震得太勁。客戶開始轉向第二間。|A turbopump shook itself apart. Customers are looking elsewhere.|spx+2 eur+2
2015-06|{eur} 會大量生產網絡衛星|{eur} to mass-produce internet satellites|九百粒，一日造幾粒，以前一粒要成年。|It must build 900, several a day, where one used to take a year.|eur+2
2015-07|探測船掠過冥王星|A probe flies past Pluto|九年半嘅路，影到一個心形嘅冰原。|After nine and a half years it photographed a heart-shaped plain of ice.|-
2015-07|太陽能飛機連飛五日五夜到夏威夷|Solar plane flies five days straight to Hawaii|機師每次瞓二十分鐘。|The pilot slept twenty minutes at a time.|@bat+1
2015-07|日本電器巨頭虛報十二億利潤|Japanese electronics giant overstated profit by $1.2B|社長辭職，連續七年都有問題。|The chief executive resigned. The false figures went back seven years.|#jp-1
2015-07|{msf} 新視窗系統免費升級|{msf} gives away its new Windows|一年內有三億幾部機裝咗。|Over 300 million machines had it within a year.|msf+2
2015-08|太空人食到自己種嘅生菜|Astronauts eat lettuce grown in orbit|去火星要自己種嘢食，呢餐算係第一步。|Crews bound for Mars will have to garden. This was a start.|@spa+1
2015-08|{goo} 改組，成立控股公司|{goo} reorganises under a holding company|搜尋賺錢，其他實驗項目分開計數。|Search makes the money. The experiments get their own accounts.|goo+5
2015-09|全球插電車破一百萬架|The world passes one million plug-in cars|由第一萬架計起用咗五年。|It took about five years.|@bat+2 tsa+1
2015-10|老牌火箭商連續一百次成功|Old rocket maker logs its hundredth straight success|價錢貴，但從未失手。|It is expensive and has never missed.|old+1 aeg+1
2015-10|{app} 將晶片單分俾 {pek} 同 {han}|{app} splits its chip orders between {pek} and {han}|同一部電話有兩款晶片，網民爭住測邊款慳電。|The same phone comes with either chip, and owners raced to compare battery life.|pek+2 han+2
2015-11|{goo} 公開自己嘅 AI 工具|{goo} gives away its AI toolkit|大學同初創即刻轉用。|Universities and startups switched at once.|goo+1 @ai+2 @sw+1
2015-12|一班矽谷名人成立非牟利 AI 實驗室|Tech figures set up a non-profit AI lab|承諾十億美元，話研究成果會公開。|They pledged $1B and said the research would be open.|goo-1 @ai+1
2015-12|巴黎氣候協議通過|Nations agree a climate deal in Paris|近二百個國家，目標係升溫唔好超過兩度。|Almost 200 countries aim to keep warming under two degrees.|@bat+2 tsa+1 whi+1
2016-03|日本 X 光衛星打轉散架|Japanese X-ray satellite spins itself apart|軟件以為自己轉緊，越修越快。|The software thought it was turning and made things worse.|@spa-1
2016-04|俄羅斯遠東發射場第一次升空|First launch from Russia's new Far East spaceport|倒數一度中斷，隔日先成功。|A halted countdown pushed it back a day.|-
2016-04|{fox} 三十五億買日本屏幕廠|{fox} buys a Japanese screen maker for $3.5B|日本大型電器廠第一次賣俾外國人。|No big Japanese electronics firm had been sold abroad before.|fox+2 #jp-0.5
2016-05|充氣太空艙喺太空站漲大|An inflatable room swells up on the space station|第一次試卡住咗，隔兩日先谷到漲。|It stuck on the first try and filled out two days later.|@spa+1
2016-05|日本車廠救起油耗造假對手|Japanese carmaker rescues a rival caught faking fuel figures|出 23 億美元，買三成四。|It paid $2.3B for 34%.|#jp+1
2016-05|{goo} 將無人駕駛裝入家庭車|{goo} fits its self-driving system to minivans|由美國第三大車廠供應一百架。|Detroit's third carmaker will supply 100 of them.|goo+1
2016-05|{fox} 一間廠用機械人代替六萬人|{fox} plant replaces 60,000 workers with robots|崑山廠由 11 萬人減到五萬。公司話人手會轉做研發。|One site went from 110,000 people to 50,000. The firm says staff will move to other work.|fox+3 @ai+2
2016-05|{goo} 透露自己造緊 AI 晶片|{goo} reveals it has been making its own AI chips|用咗一年先肯講。|It had used them for a year before saying so.|goo+2 sil-1
2016-07|{hyu} 推出純電動車|{hyu} launches an all-electric car|一架車有油電、插電、純電三款。|The same car comes as a hybrid, a plug-in and an electric.|hyu+1 @bat+1
2016-07|太陽能飛機環遊世界|Solar plane finishes its trip around the world|冇用過一滴油，斷斷續續飛咗十六個月。|It used no fuel and took 16 months, with long stops.|@bat+1
2016-08|叫車公司退出中國，換對手兩成股份|US ride-hailing firm quits China for a stake in its rival|一年蝕十億，頂唔順。|It had been losing $1B a year there.|npg+1 #cn+1
2016-09|俄羅斯航空公司買起海上發射平台|A Russian airline buys the floating launch pad|老闆話想將航空業管理帶入太空。|Its owner wants to run rockets the way he runs planes.|-
2016-09|中國第二個太空實驗室升空|China launches its second space lab|下個月會有兩個太空人上去住三十日。|Two astronauts are due to spend a month there.|#cn+1
2016-09|{blu} 公布高過一百米嘅新火箭|{blu} shows plans for a rocket nearly 100 metres tall|話 2020 年前會飛，仲會返落地。|It should fly before 2020, and land again.|spx-1
2016-11|翻譯突然準咗好多|Online translation suddenly gets much better|{goo} 改用神經網絡，一次過睇成句。|{goo} switched to a neural network that reads whole sentences.|goo+1 @ai+1
2016-11|印度一夜廢除大鈔|India scraps its big banknotes overnight|八成六現金作廢，銀行門口排長龍。|It voided 86% of cash and queues formed at every bank.|-
2016-12|歐洲導航開始服務|Europe's satnav goes live|十七年，超支幾倍，手機開始用得着。|It took 17 years and several times the budget.|@sat+1
2016-12|{sof} 投十億入衛星網絡|{sof} puts $1B into satellite internet|佛州起新廠，請三千人。|A new Florida plant will hire up to 3,000.|sof+1 @sat+2
2016-12|{goo} 無人車分拆做獨立公司|{goo} spins its self-driving project into a company|之前叫「月球計劃」，而家要搵錢。|It is out of the lab and expected to earn.|goo+1 @ai+1
2017-01|俄國重型火箭停飛，有人換平咗合金|Russian heavy rocket grounded over swapped alloy|幾十台引擎要拆開重檢。|Dozens of engines must be stripped and checked.|spx+2 eur+1
2017-01|法國調查 {ren} 柴油車排放|France investigates {ren} over diesel emissions|股價一日跌咗幾個巴仙。公司否認作弊。|Shares fell within the hour. The company denies cheating.|ren-3
2017-01|撲克 AI 贏晒四個職業選手|Poker program beats four professionals|二十日，十二萬手牌。佢識偷雞。|It took 20 days and 120,000 hands, and it had learned to bluff.|@ai+1
2017-02|印度一箭放 104 粒衛星|India launches 104 satellites on one rocket|八成八係美國初創嘅細衛星。|Most belonged to one American startup.|-
2017-02|{goo} 無人車公司告叫車平台偷技術|{goo} car unit sues a ride-hailing firm over stolen designs|話前工程師抄走萬幾份檔案。|It says a former engineer took 14,000 files.|goo+1
2017-02|美國擋住德國人買碳化矽廠|US blocks a German bid for a silicon carbide maker|話關乎國家安全，雷達都用得着。|It cited security. The material is used in radar.|#de-1 g+1 whi-1
2017-03|日本公司旗下核電商破產|Nuclear plant builder owned by a Japanese firm goes bankrupt|四座反應堆超支幾十億。|Four reactors had run billions over budget.|#jp-1
2017-03|可以攞出街嘅遊戲機熱賣|A console you can carry outside sells fast|入面係 {sil} 晶片。|It runs on a {sil} chip.|sil+3 sny-1
2017-04|{app} 會自己做顯示核心，英國供應商跌七成|{app} drops a British graphics supplier, whose shares fall 70%|嗰間公司一半收入靠 {app}。|{app} had been half its income.|app+0.5 #uk-1
2017-04|{bai} 免費開放自動駕駛平台|{bai} opens its self-driving platform to all|合作車廠可以攞源代碼去改。|Partner carmakers may take the code and change it.|bai+3 @ai+1
2017-05|中國自己造嘅客機首飛|China's own airliner makes its first flight|引擎同電腦仲係美國貨。|Its engines and computers are still American.|#cn+2 old-1 eur-1
2017-06|中國車廠買入英國跑車品牌|Chinese carmaker takes over a British sports car brand|{tsa} 第一架車就係用佢底盤。|{tsa}'s first car was built on its chassis.|#cn+1
2017-06|歐盟罰 {goo} 24 億歐元|EU fines {goo} €2.4B|話佢將自己嘅格價服務擺先。|It says {goo} put its own shopping results first.|goo-2
2017-06|美國宣布退出氣候協議|US says it will leave the climate deal|{tsa} 老闆同日辭去白宮顧問。|{tsa}'s chief left a White House council the same day.|tsa-1 @bat-1
2017-07|{fox} 話喺威斯康辛投一百億|{fox} promises a $10B plant in Wisconsin|白宮開發佈會，話請一萬三千人。|It was unveiled at the White House with a promise of 13,000 jobs.|fox+1 g-1
2017-07|中國話 2030 年要做 AI 第一|China aims to lead the world in AI by 2030|目標係一萬億人民幣嘅產業。|It wants an industry worth a trillion yuan.|#cn+2 bai+4 npg+1 wan+1
2017-07|德國 20 國峰會談貿易|Leaders argue about trade at a German summit|公報要逐個字傾。|The statement was haggled over word by word.|g+1 *-0.2
2017-08|美國將對俄制裁寫入法律|US writes its Russia sanctions into law|總統想撤都要問過國會。|A president can no longer lift them alone.|-
2017-09|土星探測船衝入雲層告別|Saturn probe ends its mission in the clouds|燃料用盡，寧願燒毀都唔想污染衛星。|Out of fuel, it was burned up on purpose to protect the moons.|-
2017-09|俄美同意合作起繞月太空站|Russia and the US agree to work on a Moon-orbit station|細節要再傾，邊個俾錢仲未講。|Details are to follow, including who pays.|@spa+1
2017-10|首個星際訪客掠過太陽系|The first visitor from another star passes by|形狀似雪茄，嚟自邊度冇人知。|It looks long and thin, and nobody knows where it came from.|-
2017-10|會講笑嘅機械人攞到沙特國籍|A robot is granted Saudi citizenship|宣傳味好濃，但全世界都識咗佢。|It was a stunt, but the whole world saw it.|@ai+0.5
2017-10|俄羅斯都有自己嘅語音助手|Russia gets its own voice assistant|脾氣差過美國嗰啲。|It has more attitude than the American ones.|@ai+0.5
2017-11|全球插電車破三百萬架|Plug-in cars pass three million|一半喺中國。|About half are in China.|@bat+2 cfg+2 nin+1
2017-11|{goo} 無人車真係冇人坐司機位|{goo} runs cars with nobody at the wheel|鳳凰城市郊，日光充足，路又直。|The streets are in sunny, orderly suburbs of Phoenix.|goo+2 @ai+2 uni-1
2017-12|中國車廠做瑞典貨車商最大股東|Chinese carmaker becomes top owner of a Swedish truck maker|三十幾億歐元，由一間對沖基金手上買。|It bought the stake from a hedge fund for over €3B.|#cn+1
2017-12|美國公司稅由 35% 減到 21%|US cuts corporate tax from 35% to 21%|{app} 同 {goo} 會將海外現金搬返去。|{app} and {goo} will bring overseas cash home.|*+3 app+1 cer+1
2018-01|德國車廠研究用猴子吸廢氣惹公憤|German carmakers under fire over exhaust tests on monkeys|政府話完全冇得辯護。|Berlin says there is no excuse for it.|rhn-2 #de-0.5
2018-02|日本將探空火箭變成最細軌道火箭|Japan orbits a satellite with a tiny rocket|高過燈柱少少，載三公斤。|It stands under ten metres and carried three kilograms.|mih+1
2018-02|中國富豪靜靜買咗平治母公司近一成|Chinese tycoon quietly takes nearly 10% of a German luxury carmaker|成件事公布之前冇人知。|Nobody had noticed until it was announced.|#cn+1 #de+1
2018-03|{hyu} 氫氣車行到六百公里|{hyu} hydrogen car goes 600 km between fills|入氫五分鐘。韓國得十幾個站。|Filling takes five minutes, if you can find a station.|hyu+1
2018-03|{goo} 訂二萬架英國電動車做無人的士|{goo} orders 20,000 British electric cars as robotaxis|話兩年內會有得坐。|It says riders will see them within two years.|goo+1
2018-03|{met} 八千萬用戶資料外洩|Data on up to 87 million {met} users misused|政治顧問公司攞咗去用。|A political consultancy had obtained it.|met-13 @sw-1
2018-05|中國放中繼衛星去月球背面|China parks a relay satellite beyond the Moon|月球背面見唔到地球，要靠佢傳話。|The far side never faces Earth, so messages must be passed on.|#cn+1 @sat+1
2018-05|{goo} AI 打電話訂位，對方唔知係機器|{goo} AI books a table by phone and nobody notices|仲識「嗯」一聲。有人話應該要先表明身份。|It even says "mm-hmm". Critics want it to say what it is.|goo+1 @ai+1
2018-06|俄羅斯將會停產舊重型火箭|Russia to stop building its old heavy rocket|客源俾平價對手搶走，生產線幾年內收檔。|Cheaper rivals took its customers, and the line will close within years.|spx+2
2018-06|日本記憶晶片業務 180 億賣出|Japan's memory chip arm is sold for $18B|{app} 同 {del} 都有份出錢。|{app} and {del} joined the buyers.|app+1 buk+1 mem-1 @chp+1
2018-06|{goo} 話唔會用 AI 造武器|{goo} says it will not build AI weapons|四千員工聯署之後先公布。|Four thousand staff had signed a letter.|goo-0.5
2018-07|歐盟再罰 {goo} 43 億歐元|EU fines {goo} a record €4.3B|今次關手機系統事。|This one concerns its phone software.|goo-1
2018-07|{xia} 香港上市，首日跌穿招股價|{xia} slips below its offer price on debut|集資 47 億美元，估值得期望一半。|It raised $4.7B at about half the value it once hoped for.|xia-3
2018-08|印度宣布送自己人上太空|India says it will send its own crew to space|總理話要喺 2022 年前做到。|The prime minister wants it done by 2022.|-
2018-08|太陽探測船出發|A probe leaves to touch the Sun|會用金星引力慢慢收窄軌道，七年兜廿四圈。|Venus will pull its path in tighter over 24 laps and seven years.|old+1 aeg+1
2018-08|美國政府部門禁用中國電訊設備|US agencies barred from Chinese telecom gear|寫埋入國防預算案。|The ban is written into the defence budget.|#cn-1 brg+1 g+3
2018-08|{zen} 嗰間舊廠放棄七納米|The plant {zen} spun off gives up on 7 nm|太貴。全球得返三間追落去。|It costs too much. Three firms are left in the race.|pek+4 zen+1 lum-1
2018-09|日本小車喺小行星上跳住行|Japanese rovers hop across an asteroid|引力太細，用轆會飛走，所以改為跳。|Wheels would send them floating away, so they jump.|mih+1
2018-09|用咗廿九年嘅火箭退役|A rocket retires after 29 years|最後一百次全部成功。|Its last hundred flights all worked.|-
2018-10|老牌電腦商 340 億買開源軟件公司|Old computer giant buys an open-source firm for $34B|想喺雲端追返 {amz}。|It hopes to catch up with {amz} in the cloud.|amz-1 msf-1 @sw+2
2018-10|{goo} 開放識讀上下文嘅語言模型|{goo} releases a language model that reads both ways|佢識睇前後文先估個字，考閱讀理解贏過人。|It guesses a word from both sides and beat people on a reading test.|goo+1 @ai+1
2018-11|{ren} 聯盟主席喺東京被捕|Head of the {ren} alliance arrested in Tokyo|股價跌到三年低位，聯盟前途成疑。|Shares hit a three-year low and the alliance looks shaky.|ren-8
2018-12|太空旅遊船去到 82 公里|Tourist ship climbs above 80 km|美國軍方承認算太空，國際標準就話要 100。|That counts as space for the US military, though others say 100 km.|@spa+1
2018-12|{goo} 無人的士開始收錢|{goo} robotaxis start charging fares|頭一批客得幾百個，車入面仲有安全員。|A few hundred riders may use it, with safety staff still aboard.|goo+2 @ai+2
2018-12|{spx} 首次為美軍放導航衛星|{spx} launches its first satnav for the US military|之前要告上法庭先有得投標。|It had to go to court for the right to bid.|spx+2 old-1 aeg-1
2019-01|探測船到訪最遠天體|A probe visits the farthest world yet|兩個雪球黐埋一齊，自太陽系形成就冇變過。|Two snowballs stuck together, unchanged since the planets formed.|-
2019-01|第一部商用量子電腦亮相|First commercial quantum computer goes on show|裝喺玻璃箱，要冷到近絕對零度。|It sits in a glass case, chilled close to absolute zero.|@chp+1
2019-02|第一批六粒寬頻衛星升空|First six satellites of a broadband network launch|比 {spx} 早三個月。|They beat {spx} by three months.|eur+1 @sat+1
2019-02|AI 實驗室話新模型太危險，唔敢全放|AI lab says its new text model is too risky to release|佢寫嘅假新聞似足真。只肯放細版本出嚟。|It writes convincing fake news. Only a smaller version is out.|@ai+1
2019-04|人類第一次影到黑洞|First picture of a black hole|八個天文台夾埋，數據多到要用飛機運硬碟。|Eight observatories took part. The data was so large that disks went by plane.|-
2019-04|以色列私人登月船墜毀|A private Israeli Moon lander crashes|最後關頭引擎停咗，籌款人話再嚟過。|Its engine quit near the end. The backers say they will try again.|spx+0.5
2019-05|{blu} 公布登月船|{blu} unveils a Moon lander|老闆親自揭幕，話三年前已經開工。|It had been in the works for three years.|spx-1
2019-05|歐洲電池聯盟攞到政府錢|France and Germany back a joint battery plan|兩國加埋五六十億歐元。|Public and private money comes to €5B or more.|@bat+2 #fr+0.5 #de+0.5 nin-0.5
2019-06|{rhn} 投九億落瑞典電池廠|{rhn} puts €900M into a Swedish battery maker|歐洲唔想電池全部靠亞洲。|Europe does not want to rely on Asia for every cell.|rhn+1 @bat+2 nin-1
2019-06|德國晶片廠九十億買美國公司|German chip maker buys a US firm for €9B|車用晶片做到全球第一。|It becomes the largest supplier of chips for cars.|#de+1 @chp+1
2019-06|中國大減電動車補貼|China slashes its electric car subsidies|銷量下個月開始跌。|The most generous grants are cut by about half.|cfg-5 nin-4 @bat-3
2019-07|歐洲導航死機一個星期|Europe's satnav goes dark for a week|地面系統出錯，手機自動轉用美國訊號，好多人冇發覺。|A ground fault was to blame. Phones switched to the US signal and few people noticed.|@sat-1
2019-07|{msf} 投十億入 AI 實驗室|{msf} puts $1B into an AI lab|實驗室要用佢嘅雲端。|The lab will run on its cloud.|msf+2 goo-1 @ai+2
2019-07|{met} 罰五十億美元|{met} fined $5B over privacy|係美國歷來最大私隱罰款。股價反而升。|It is the largest US privacy fine yet. The shares went up.|met+1
2019-07|{app} 十億買 {cor} 手機晶片部|{app} buys {cor}'s phone modem unit for $1B|二千二百個工程師一齊過檔。|About 2,200 engineers move with it.|app+1 cor+1 bnd-1
2019-09|印度登月船最後兩公里失聯|Indian lander goes silent two kilometres above the Moon|軌道船冇事，繼續影相。|The orbiter is fine and still taking pictures.|-
2019-10|機械車升空，專幫老衛星續命|A tow truck for old satellites launches|佢會黐住舊衛星，用自己引擎頂多五年。|It latches on to an ageing satellite and steers it for five more years.|@sat+2
2019-10|太空旅遊公司借殼上市|Space tourism firm lists through a shell|第一間專做載人太空嘅上市公司。|It is the first listed company built around flying people to space.|vir+6 @spa+2
2019-10|{goo} 話量子電腦贏咗超級電腦|{goo} claims quantum computer beats a supercomputer|兩百秒對一萬年。對手話其實兩日半就得。|It says 200 seconds against 10,000 years. A rival argues the real figure is two and a half days.|goo+2 @chp+1
2019-11|{hyu} 去印尼開廠|{hyu} to build cars in Indonesia|睇中當地鎳礦，可以順便造電池。|Local nickel makes it a good place for batteries too.|hyu+1 @bat+1
2019-12|挪威新車近半係電動|Nearly half of Norway's new cars are electric|銷量冠軍係 {tsa}。|{tsa} sold the most.|tsa+3 @bat+1
2020-01|荷蘭未批 {lum} 最先進機器去中國|Dutch hold back a licence for {lum} to ship its best machine to China|美國喺背後游說。|Washington had been lobbying.|lum-1 shj-3 g+2
2020-03|海上發射船隊駛返俄羅斯|The sea-launch fleet sails to Russia|船返到嚟，但發射設備早就拆走。|The ships arrived with their launch gear already stripped out.|-
2020-03|疫情令歐洲發射場停工|Pandemic closes Europe's spaceport|員工返屋企，幾粒衛星要喺倉等。|Staff went home and several satellites wait in storage.|eur-1 @sat-1
2020-03|衛星網公司破產|Satellite internet company goes bankrupt|放咗 74 粒，{sof} 唔肯再俾錢。|It has 74 in orbit, and {sof} declined to pay for more.|sof-4 spx+2 eur-1
2020-03|{tsa} 造夠一百萬架電動車|{tsa} builds its millionth electric car|第一間做到嘅車廠。|No carmaker had done that before.|tsa+4 @bat+1
2020-04|油價跌到負數|Oil falls below zero|冇地方擺，要俾錢人哋收落。|Storage was full, so sellers paid buyers to take it.|@bat-1 tsa-1
2020-05|{ren} 裁 15,000 人|{ren} to cut 15,000 jobs|疫情之前已經蝕錢，政府幫手擔保貸款。|It was losing money before the pandemic. The state is guaranteeing a loan.|ren-3
2020-05|美國唔准 {pek} 幫中國電訊巨頭造晶片|US stops {pek} making chips for a Chinese telecom giant|嗰個係 {pek} 第二大客。|It was {pek}'s second-largest customer.|pek-3 shj+4 g+4
2020-06|第一款電動飛機獲發證|First electric plane is certified|兩個位，學飛用，充滿電飛五十分鐘。|The two-seat trainer flies for 50 minutes.|@bat+1
2020-07|中國火星船出發|China sets off for Mars|一次過做軌道船、登陸器同火星車。|One mission carries an orbiter, a lander and a rover.|#cn+2
2020-07|英國政府同印度財團接手破產衛星公司|UK and an Indian group rescue the satellite firm|各出五億美元。有專家話買錯咗嘢。|Each puts in $500M. Some experts say Britain bought the wrong thing.|@sat+2
2020-07|{hyu} 氫氣貨車運去瑞士|{hyu} ships hydrogen trucks to Switzerland|貨車公司按里數交租，連燃料都包。|Hauliers pay by the kilometre, fuel included.|hyu+2
2020-07|英國禁新買中國 5G 設備|Britain bans new Chinese 5G gear|已經裝咗嘅要喺 2027 年前拆走。|What is already installed must go by 2027.|#cn-1 g+2 #uk-0.5
2020-08|軍方五年發射合約二分天下|US military splits five years of launches between two firms|老牌佔六成，{spx} 佔四成，{blu} 落選。|The old guard gets 60%, {spx} 40% and {blu} nothing.|spx+3 old+1 aeg+1
2020-08|{app} 值兩萬億|{app} is worth $2 trillion|由一萬億行到兩萬億，用咗兩年。|It took two years to add the second trillion.|app+3
2020-08|遊戲商告 {app} 抽三成太多|Game maker sues {app} over its 30% cut|遊戲即日俾人落架。|Its game was pulled from the store the same day.|app-1
2020-08|{tsa} 一拆五|{tsa} splits its shares five for one|啲人以為平咗，照升。|Nothing changed but the number, and the price went up.|tsa+12
2020-10|歐美簽約合作起繞月站|Europe signs on to the Moon-orbit station|歐洲太空人有三個位。|The deal reserves three seats for European astronauts.|eur+1
2020-10|{goo} 無人的士對公眾開放|{goo} opens driverless rides to everyone|限鳳凰城，冇安全員。|It covers part of Phoenix, with no safety driver.|goo+2 @ai+2
2020-10|{fox} 公布電動車平台|{fox} unveils a kit for building electric cars|話想做汽車界嘅手機代工。|It wants to build cars the way it builds phones.|fox+3 @bat+1
2020-10|{sap} 預測轉差，一日跌兩成幾|{sap} cuts its forecast and falls 22% in a day|雲端轉得慢，疫情令大單延期。|Its move to the cloud is slow and customers are delaying.|sap-20
2020-11|中國電訊巨頭賣走平價手機品牌|Chinese telecom giant sells its budget phone brand|制裁之下買唔到晶片，賣咗先保得住佢。|Without chips under sanctions, selling was the way to save it.|bnd+1 #cn-1
2020-11|疫苗證實有效，股市急升|A vaccine works and shares surge|九成有效，用咗十個月做出嚟。|It was over 90% effective and took ten months.|*+5
2020-12|中國帶返月球岩石|China returns rock from the Moon|1.7 公斤，四十四年嚟第一批。|It holds 1.7 kg, the first in 44 years.|#cn+2
2020-12|小行星樣本返到日本|Asteroid samples land for Japan|五克黑沙，多過預期五十倍。|Five grams of black grit, some fifty times the target.|mih+2
2020-12|日本電動車賣夠五十萬架|Japan's pioneer electric car passes 500,000|用咗十年。後來者一年就賣到。|It took ten years. Newer rivals do it in one.|tsa+1
2020-12|{spx} 新飛船飛到十幾公里後撞地爆炸|{spx} prototype climbs 12 km and explodes on landing|老闆好開心，話攞齊數據。|The boss was delighted. He says they got the data.|spx+2 @spa+1
2020-12|{tsa} 加入標普五百|{tsa} joins the main US share index|指數基金要即日買八百億貨。|Index funds must buy about $80B of it.|tsa+8 opn+1
2021-01|十一個人離開 AI 實驗室另起爐灶|Eleven people leave an AI lab to start a rival|佢哋話安全要行先。|They say safety should come first.|@ai+1
2021-01|AI 識按文字畫圖|AI learns to draw from a sentence|試過畫「牛油果形狀嘅櫈」。|One test was a chair shaped like an avocado.|@ai+2 msf+1
2021-01|散戶聯手挾爆沽空基金|Small traders gang up on hedge funds|一間遊戲舖股價兩星期升十幾倍。|A video game shop's shares rose more than tenfold in two weeks.|*-1
2021-02|火星車降落，仲帶埋直升機|A rover lands on Mars with a helicopter aboard|佢會收集岩石樣本，等第二艘船執返地球。|It will collect rock samples for a later ship to bring home.|@spa+2 aeg+1
2021-02|{hyu} 新電動車充電十八分鐘|{hyu} shows an electric car that charges in 18 minutes|八百伏特系統，以前得跑車先有。|Its 800-volt system was once found only in sports cars.|hyu+3 @bat+1
2021-03|中俄簽約共建月球站|China and Russia sign up for a joint Moon station|兩國話歡迎其他國家加入。|Both say other countries are welcome.|#cn+1 g+2
2021-03|日本晶片廠火燭，車廠更加缺貨|Fire at a Japanese chip plant deepens the car shortage|三個月先恢復生產。|Output took about three months to recover.|@car-2 #jp-1
2021-03|{xia} 宣布造車|{xia} says it will build cars|十年投一百億美元。|It will spend $10B over ten years.|xia+5 @bat+1 tsa-1
2021-04|小直升機喺火星起飛|A small helicopter takes off on Mars|空氣薄過地球百倍，第一次只飛咗 39 秒。|The air is a hundredth as dense as ours. The first hop lasted 39 seconds.|bnd+1 @spa+1
2021-04|火星機器造出氧氣|A machine makes oxygen on Mars|第一次大約五克，夠一個太空人呼吸十分鐘。|The first run made about five grams, ten minutes of breathing for one astronaut.|@spa+2
2021-04|中國太空站第一艙升空|China launches the core of its space station|仲要再加兩個實驗艙先算完工。|Two laboratories must be added before it is finished.|#cn+2 @spa+1
2021-04|{spx} 二手飛船載太空人|{spx} flies astronauts in a used capsule|船身仲見到上次燒黑嘅痕跡。|It still had scorch marks from its last trip.|spx+2 old-1
2021-05|中國火星車降落成功|China lands a rover on Mars|第二個有車喺火星行走嘅國家。|It is the second country to drive there.|#cn+3
2021-05|{pek} 話三年投一千億|{pek} plans to spend $100B in three years|一半訂單交唔切。|It cannot meet all its orders.|pek+2 lum+2
2021-05|{spx} 新飛船原型第一次平安落地|{spx} prototype lands in one piece at last|之前四架都爆咗。|The previous four blew up.|spx+4
2021-06|中國太空人入住新太空站|First crew moves into China's space station|住三個月，每日要跑步兩個鐘。|They will stay three months and exercise two hours a day.|#cn+1
2021-06|AI 幫手寫程式|An AI helps programmers write code|工程師話似有個搶答嘅同事。|Developers say it is like a colleague who finishes your sentences.|msf+2 @ai+1 @sw+1
2021-06|歐美停戰，飛機關稅凍結五年|US and EU park their aircraft tariff war for five years|兩邊都想集中對付中國飛機。|Both have an eye on China's planemaker.|old+1 eur+1 #de+1 #fr+1 #nl+1
2021-07|俄國新艙段撞郁太空站|New Russian module tips the space station|對接後引擎自己點火，成個站轉咗一圈半。|Its thrusters fired by themselves after docking and spun the station one and a half turns.|-
2021-07|{blu} 第一次載人，飛咗十分鐘|{blu} flies its first passengers for ten minutes|乘客入面有一位八十二歲女機師，同一個十八歲學生。|An 82-year-old pilot and an 18-year-old student were aboard.|vir-3 @spa+2
2021-07|{goo} 免費公開幾十萬個蛋白質結構|{goo} gives away hundreds of thousands of protein shapes|以前解一個要成年。|Working out one used to take a year.|goo+1 @ai+1
2021-07|中國禁補習牟利，教育股一日腰斬|China bans for-profit tutoring and shares halve|其他行業都驚輪到自己。|Other industries wonder who is next.|npg-4 wan-3 #cn-3
2021-07|{nin} 推出鈉電池|{nin} unveils a sodium battery|唔使鋰，凍天都用得，但重少少。|It needs no lithium and copes with cold, though it weighs more.|nin+3 whi-3 @bat+1
2021-08|{vir} 票價加到 45 萬美元|{vir} raises its ticket to $450,000|老闆飛完之後先重開售票。|Sales reopened after the founder took his own trip.|vir+4
2021-08|美國目標 2030 年一半新車電動|US wants half of new cars electric by 2030|{tsa} 冇獲邀去白宮。|{tsa} was not invited to the White House event.|uni+2 rou+2 @bat+2
2021-08|中國限未成年人每週打機三個鐘|China limits children to three hours of gaming a week|星期五、六、日，每晚八點到九點。|Friday to Sunday, from eight to nine in the evening.|npg-4
2021-09|奧地利全自動晶圓廠開幕|Highly automated chip plant opens in Austria|早咗三個月，啱啱遇正晶片荒。|It opened three months early, into a shortage.|@chp+1 #de+1 #fr+1 #nl+1
2021-10|瑞典車廠重新上市|Swedish carmaker returns to the stock market|集資二十億歐元，年內歐洲最大單之一。|It raised over €2B in one of Europe's largest listings of the year.|#cn+1 @car+1
2021-10|{tsa} 接到十萬架租車訂單|{tsa} wins an order for 100,000 rental cars|一日升一成三，市值過萬億。|Shares jumped 13% on the day.|tsa+10
2021-12|巨型太空望遠鏡聖誕升空|Giant space telescope launches on Christmas Day|遲咗十幾年，造價約一百億美元，摺埋先放得入火箭。|Over a decade late and costing about $10B, it had to be folded to fit the rocket.|eur+2 @spa+1
2021-12|探測船首次飛入太陽大氣|A probe flies through the Sun's atmosphere|隔熱罩後面嘅儀器仲維持室溫左右。|Behind the heat shield its instruments stay close to room temperature.|-
2021-12|歐洲人自己嘅第一粒車用電池出廠|First car battery cell from a European-owned plant|北極圈附近，用水力發電。|The plant sits near the Arctic and runs on hydropower.|@bat+2
2021-12|印度撥 100 億起晶片業|India sets aside $10B for chipmaking|包一半建廠費。|It will pay up to half the cost of a plant.|@chp+1
2022-01|{app} 市值掂到三萬億|{app} touches $3 trillion|只係一陣間。|It lasted a few minutes.|app+2
2022-02|俄羅斯央行儲備被凍結|Russia's central bank reserves are frozen|約三千億美元。盧布一日跌三成。|About $300B is out of reach. The rouble fell 30% in a day.|*-2 g+3
2022-02|太陽風暴燒咗 {spx} 四十粒衛星|A solar storm destroys about 40 {spx} satellites|空氣膨脹，衛星升唔起。|The air swelled and dragged them down.|spx-1 @sat-1
2022-03|俄羅斯停止供應火箭引擎|Russia stops selling rocket engines to the US|話俾美國人自己諗辦法。美國公司手上仲有存貨。|American firms still have some in stock, but the search for replacements is urgent.|aeg-1 old-1 spx+2
2022-03|俄羅斯拒絕放英國衛星|Russia refuses to launch British-backed satellites|36 粒留咗喺發射場。公司要即刻搵第二間。|Thirty-six are stuck at the launch site and the firm needs another ride.|spx+2 g+1
2022-03|美國三年嚟第一次加息|US raises interest rates for the first time since 2018|先加四分一厘。物價升得四十年最快。|It began with a quarter point. Prices are rising at their fastest in 40 years.|*-3 opn-3
2022-04|{pek} 創辦人話美國造晶片貴五成|{pek} founder says US-made chips cost far more|公司預期要加價先回到本。|It expects to charge more for them.|pek-1 cor+0.5
2022-05|{ren} 一盧布賣走俄羅斯生意|{ren} sells its Russian business for one rouble|留咗六年內可以買返嘅權利。|It kept the right to buy it back within six years.|ren-2
2022-05|{hyu} 揀喬治亞州起電動車廠|{hyu} picks Georgia for an electric car plant|五十幾億美元，請八千人。|It will cost over $5B and hire 8,000.|hyu+2
2022-05|全球插電車破二千萬架|Plug-in cars pass 20 million worldwide|兩年多了一倍。|The number doubled in under two years.|@bat+2 tsa+1 cfg+2
2022-05|加拿大禁中國 5G 設備|Canada bans Chinese 5G equipment|五眼聯盟最後一個表態。|It was the last of its intelligence partners to decide.|#cn-0.5 g+1
2022-05|{fox} 買起俄亥俄州車廠|{fox} buys a car factory in Ohio|二億三千萬，原主係一間缺錢嘅電動貨車初創。|It paid $230M to a cash-starved electric truck startup.|fox+1
2022-06|電動車新品牌借殼上市|Electric car brand lists through a shell|估值約二百億美元，車喺中國造。|It is valued around $20B and builds its cars in China.|@car+1 tsa-1
2022-06|{han} 首先量產三納米|{han} is first to make 3 nm chips|第一批客主要係挖礦機。|Early buyers are mostly crypto miners.|han+2 pek-1
2022-06|俄羅斯百年嚟首次外債違約|Russia misses a foreign debt payment for the first time in a century|佢話有錢，只係過唔到數。|It says it has the money but no way to send it.|-
2022-06|韓國自己造嘅火箭入軌|South Korea reaches orbit with its own rocket|今次引擎都係自己造。|This time the engines are home-made too.|#kr+2 @spa+1
2022-07|歐洲升級版細火箭首飛|Europe's upgraded small rocket flies|推力大咗，意大利造嘅細衛星一齊上去。|It has more thrust and carried an Italian science satellite.|eur+1
2022-08|免費畫圖 AI 任人下載|A free picture-making AI is released to all|普通電腦都行到。畫師開始擔心。|It runs on a home computer. Illustrators are worried.|sil+1 @ai+2
2022-09|飛船撞歪一粒小行星|A spacecraft knocks an asteroid off course|軌道短咗半個鐘，證明真係推得郁。|The orbit shortened by about half an hour, so the idea works.|@spa+2 spx+1
2022-09|{blu} 無人火箭失靈，船艙彈走|{blu} rocket fails and its capsule escapes|船艙冇人，逃生系統照跟規矩做。|Nobody was aboard and the escape system worked as designed.|vir+1
2022-09|歐洲天然氣價破頂，工廠減產|Record gas prices shut European factories|俄羅斯停咗主要管道。|Russia has closed its main pipeline.|#de-4 #fr-1 #nl-2 rhn-2
2022-10|意大利起碳化矽晶圓廠|Italy gets a silicon carbide plant|歐盟批二億九千萬補貼，供電動車用。|The EU cleared €293M in aid. The wafers are for electric cars.|@chp+1 @bat+1
2022-10|{tsa} 老闆買起社交網站|{tsa}'s chief completes his purchase of a social network|四百四十億，部分靠賣 {tsa} 股票。|The $44B came partly from selling {tsa} shares.|tsa-6
2022-11|日本八大企業夾錢造二納米晶片|Eight Japanese firms back a 2 nm chipmaker|政府出七百億日圓。日本已經停喺四十納米好多年。|The state adds ¥70B. Japan had been stuck at 40 nm for years.|#jp+2 @chp+1 mei+0.5 sof+0.5
2022-11|鋰價升到歷史高位|Lithium hits a record price|兩年升十倍。車廠話頂唔順。|It is up more than tenfold in two years, and carmakers are feeling it.|whi+4 nin-2 @bat-2 tsa-1
2022-12|西方為俄羅斯石油設價格上限|West caps the price of Russian oil|六十美元一桶，貴過就唔准保險。|Above $60 a barrel, tankers lose their insurance.|-
2022-12|{spx} 衛星上網用戶過百萬|{spx} satellite internet passes a million users|烏克蘭、農場同遊艇都有。|They include farms, yachts and Ukraine.|spx+3 sky-1 ring-0.5
2023-01|歐洲導航免費準到 20 厘米|Europe offers free 20 cm positioning|無人機同農機最受惠。|Drones and tractors gain the most.|@sat+1
2023-01|{tsa} 全球大減價|{tsa} cuts prices around the world|最多減兩成，舊車主好嬲。|Some models are 20% cheaper, and recent buyers are cross.|tsa-3 rou-3 opn-4 pen-4 @car-1
2023-02|{met} 開放語言模型俾研究員|{met} offers its language model to researchers|要申請先攞到，唔可以做生意。|Access is by request, and not for commercial use.|met+2 @ai+1
2023-02|{goo} 聊天機械人示範答錯，市值蒸發千億|{goo} chatbot slips in its first demo and shares sink|望遠鏡嗰題答錯咗。|It got a question about a space telescope wrong.|goo-7 msf+2
2023-03|第二個全球衛星網完成|A second global satellite network is complete|印度火箭送上最後一批，合共 618 粒。|An Indian rocket took up the last batch, making 618.|@sat+1
2023-03|新一代聊天 AI 考律師試排頭一成|New chatbot model scores in the top tenth of a bar exam|睇得明圖，亦識寫程式。|It reads pictures and writes code too.|msf+4 sil+5 goo-2 @ai+3
2023-03|過千人聯署叫停訓練大模型半年|Over a thousand sign a call to pause big AI training|冇一間公司真係停。|No company did.|@ai-1
2023-03|歐洲定 2035 年停售新油車|EU sets 2035 as the end of new petrol cars|德國爭取到合成燃料例外。|Germany won an exception for synthetic fuel.|@bat+1 rhn-1 ren-0.5
2023-03|{bai} 推出中國第一個大型聊天 AI|{bai} shows China's first big rival chatbot|示範係預先錄好，股價當場跌。|The demo was recorded in advance, and the shares fell as it played.|bai-3 @ai+1
2023-04|日本私人登月船失聯|A private Japanese Moon lander goes silent|軟件計錯高度，燃料用晒。|Its software misjudged the height and it ran out of fuel.|mih-0.5 #jp-0.5
2023-04|歐洲派船去木星冰月|Europe sends a probe to Jupiter's icy moons|要兜地球同金星借力，八年先到。|It must swing past Earth and Venus on an eight-year trip.|eur+1
2023-04|{nin} 話電池密度去到飛機級|{nin} announces a battery dense enough for aircraft|每公斤五百瓦時，係普通嘅兩倍。|At 500 Wh per kg it holds about twice the usual.|nin+3 @bat+2
2023-04|德國關埋最後三座核電廠|Germany closes its last three nuclear plants|工廠擔心電費。|Factories worry about their bills.|#de-0.5
2023-05|{blu} 奪 34 億美元登月船合約|{blu} wins a $3.4B Moon lander contract|兩年前輸咗上法庭，今次終於入圍。|Two years after losing and going to court, it gets its turn.|spx-1 aeg+1
2023-05|{hyu} 就汽車易偷問題賠兩億|{hyu} to pay about $200M over easy-to-steal cars|有人喺網上教點樣用 USB 線偷車。|Online clips had shown how to start one with a USB cable.|hyu-2
2023-05|{hyu} 同韓國電池廠喺美國合資|{hyu} forms a US battery venture with a Korean maker|四十三億美元，夠三十萬架車用。|The $4.3B plant can supply 300,000 cars a year.|hyu+2 @bat+2
2023-05|中國客機開始載客|China's own airliner starts carrying passengers|上海飛北京，訂單過千架。|It flew Shanghai to Beijing, with over 1,000 on order.|#cn+2 old-1 eur-1
2023-06|{vir} 首次商業飛行|{vir} flies its first commercial trip|頭一批客係意大利空軍做實驗。|Its first customers were Italian air force researchers.|vir+3
2023-06|四星期大嘅法國 AI 公司集資一億|Four-week-old French AI startup raises €105M|得三個創辦人，仲未有產品。|It has three founders and no product.|#fr+1 @ai+1
2023-06|{app} 推出三千五嘅頭戴電腦|{app} shows a $3,500 headset|食飯都可以戴住睇戲，不過好重。|You can watch films anywhere in it, if your neck allows.|app-1 met-1 sny+1
2023-06|{cor} 喺德國起三百億歐元廠|{cor} to build a €30B plant in Germany|政府津貼近一百億。|Berlin offered almost €10B.|cor+2 #de+2
2023-07|歐洲舊重型火箭退役|Europe retires its old heavy rocket|飛咗 117 次。新火箭未好，中間要借人哋嘅火箭。|After 117 flights it leaves a gap, and Europe must borrow rides.|eur-2 spx+1
2023-07|{goo} 放棄無人貨車|{goo} parks its driverless truck plans|集中做的士。|It will concentrate on taxis.|goo+0.5
2023-07|{fox} 退出印度晶片合資|{fox} walks away from an Indian chip venture|二百億美元計劃，一年都未動工。|The $19.5B plan had gone a year without starting.|fox-1
2023-07|美國調查 AI 聊天公司|US regulator looks into the leading chatbot maker|問佢點樣用數據，同有冇講錯人。|It wants to know how data is used and what the bot gets wrong about people.|msf-1 @ai-1
2023-07|{met} 模型免費俾公司用|{met} makes its AI model free for business|想對手冇得收錢。|Free is hard for rivals to compete with.|met+3 goo-1 @ai+1
2023-08|俄羅斯登月船墜毀|Russian Moon lander crashes|引擎開多咗四十幾秒。四十七年嚟第一次嘗試。|Its engine ran over 40 seconds too long, ending Russia's first try in 47 years.|-
2023-09|印度派船去睇太陽|India sends a probe to watch the Sun|停喺離地球 150 萬公里，日夜都見到太陽。|It sits 1.5 million km out, where the Sun never sets.|-
2023-09|歐洲衛星商合併低軌網絡|European operator merges with the low-orbit network|高低兩層衛星一齊賣。|It will sell high and low orbits together.|@sat+1
2023-09|美國帶返小行星樣本|US brings home pieces of an asteroid|蓋上面嗰啲已經夠做研究，兩粒螺絲死都唔肯鬆。|There was enough on the lid to start work, as two screws refused to turn.|aeg+1
2023-11|最大火箭第二次試飛，兩截分開咗|Largest rocket separates cleanly on its second flight|之後兩截都爆，但發射台冇事。|Both halves then blew up, but the pad survived.|spx+3
2023-11|{tsa} 不鏽鋼貨車交車|{tsa} delivers its steel pickup truck|貴過四年前講嘅價成半，車身唔使油漆。|It costs about half as much again as promised. The body needs no paint.|tsa-1 rou-0.5
2023-12|七十四年老牌日本電器廠退市|Japanese electronics giant leaves the stock market after 74 years|百五億賣俾本地財團。|A domestic group paid about $14B.|#jp-0.5
2023-12|大報館告 AI 公司同 {msf}|A major newspaper sues an AI firm and {msf}|話佢哋用咗幾百萬篇文章訓練。|It says millions of its articles were used for training.|msf-1 @ai-1
2024-01|老牌火箭商新火箭首飛成功|Old rocket maker's new vehicle works first time|用 {blu} 引擎。載住嘅登月艇反而漏油。|It flew on {blu} engines. The lander it carried sprang a leak.|old+1 aeg+1
2024-01|{hyu} 賣走俄羅斯工廠|{hyu} sells its Russian plants|作價得一百美元左右，留咗兩年回購權。|It got little more than $100, with two years to buy them back.|hyu-1
2024-01|瑞典電池廠借五十億歐洲史上最大綠色貸款|Swedish battery maker gets a $5B green loan|二十幾間銀行夾份，用嚟擴廠。|More than 20 banks chipped in to expand the plant.|@bat+1
2024-01|{msf} 過咗 {app}，成為最值錢公司|{msf} passes {app} as the most valuable company|靠 AI 帶旺雲端。|AI has been good for its cloud.|msf+3 app-2
2024-01|鋰價一年跌八成|Lithium has lost 80% in a year|礦場開始停工。|Mines are starting to shut.|whi-6 @bat+1 nin+1
2024-02|俄羅斯太空出口蒸發九成|Russia's space exports all but vanish|局長話制裁令合約冇咗九成，損失 1,800 億盧布。|The agency chief says 90% of contracts are gone, a loss of 180 billion roubles.|spx+1
2024-02|{msf} 投資法國 AI 公司|{msf} takes a small stake in a French AI firm|銀碼細，歐盟都話要睇下。|The sum is small, but the EU still wants a look.|msf+0.5 #fr+1
2024-02|AI 識按文字拍片|AI makes video from a sentence|片長一分鐘，貓有時會多咗隻腳。|Clips run to a minute, and some cats have an extra leg.|@ai+2 sil+1
2024-02|{pek} 日本熊本廠開幕|{pek} opens its plant in Kumamoto|二十個月就起好，工人日夜輪班。|It took 20 months, with crews working around the clock.|pek+2 sny+1 #jp+2
2024-02|印度批准第一間大型晶圓廠|India approves its first big chip plant|夥拍台灣廠，成熟製程。|A Taiwanese partner brings the know-how for older chip types.|-
2024-03|最大火箭第三次試飛去到太空|Largest rocket reaches space on its third flight|返大氣層時解體，但開到艙門，亦試咗搬燃料。|It broke up on the way down, after opening its door and moving fuel between tanks.|spx+4 old-1
2024-03|歐洲通過全球首條 AI 法例|Europe passes the first broad AI law|按風險分級，最嚴重可以罰全球營業額 7%。|Rules rise with risk, and fines can reach 7% of global sales.|#de-1 #fr-1 #nl-1 goo-1 met-1 @ai-1
2024-03|{xia} 第一架電動車 27 分鐘收五萬張單|{xia} takes 50,000 car orders in 27 minutes|三年由零到落地。{app} 上個月先放棄造車。|It took three years. {app} had given up a month earlier.|xia+10 tsa-1 cfg-1
2024-04|{tsa} 裁一成人|{tsa} cuts a tenth of its staff|季度銷量四年嚟第一次跌。|Quarterly sales had fallen for the first time in four years.|tsa-4
2024-05|中國高檔電動車品牌紐約上市|Chinese premium EV brand lists in New York|首日升三成半，集資四億四千萬。|It raised $441M and rose 35% on day one.|pen-1 #cn+1
2024-05|{sil} 公布一拆十|{sil} announces a ten-for-one share split|季度收入多三倍幾。|Quarterly sales had more than tripled.|sil+9
2024-05|中國成立 475 億美元晶片基金|China sets up a $47.5B chip fund|第三期，比頭兩期加埋仲大。|The third round is larger than the first two together.|shj+6 #cn+1 g+1
2024-06|最大火箭船身燒穿都落到海|Scorched ship still makes a soft splashdown|尾翼燒到穿窿，直播睇住佢撐到最後。|A flap burned through on live video, yet it held on to the end.|spx+5 @spa+2
2024-06|中國由月球背面帶返樣本|China brings back rock from the far side of the Moon|差唔多兩公斤，以前未有人攞過。|Nearly two kilograms, from ground nobody had sampled.|#cn+1 @spa+1
2024-06|{vir} 停飛舊船，等新船|{vir} retires its ship to build better ones|兩年冇收入，靠手上現金捱。|It faces two years with little income.|vir-6
2024-06|德國名車廠取消二十億電池訂單|German luxury carmaker cancels a €2B battery order|瑞典廠交唔切貨。單俾咗韓國人。|The Swedish plant was late. A Korean rival got the work.|@bat-2 nin+1
2024-06|{goo} 無人的士三藩市任搭|{goo} robotaxis open to all in San Francisco|之前要排隊等邀請，有三十萬人輪候。|Nearly 300,000 people had been on the waiting list.|goo+2 tsa-1 @ai+1
2024-07|歐洲新重型火箭終於升空|Europe's new heavy rocket finally flies|入到軌道，但上面級冇再點火，返唔到大氣層。|It reached orbit, though the upper stage failed to relight for disposal.|eur+3
2024-07|{met} 放出最大嘅免費模型|{met} releases the largest free AI model so far|四千幾億個參數，自己屋企電腦行唔到。|With 405 billion parameters it will not fit on a home computer.|met+2 @ai+1
2024-07|俄羅斯搜尋巨頭半價賣俾本地人|Russian search giant sold to locals at half price|五十幾億美元。政府規定外資走要打五折。|Moscow makes departing foreign owners sell at a steep discount. The price was $5.4B.|-
2024-08|三間日本車廠聯手做電動車軟件|Three Japanese carmakers team up on car software|自己一間做唔起，中國車又追得緊。|None can afford it alone, and Chinese rivals are close.|mei-1 pen+1 #jp+1
2024-08|{zen} 49 億買伺服器廠|{zen} buys a server maker for $4.9B|想要佢啲工程師，工廠打算賣走。|It wants the engineers and plans to sell the factories.|zen+1
2024-09|AI 開始識諗吓先答|An AI that stops to think before answering|數學題好咗好多，但慢同貴。|It is far better at maths, and slower and dearer.|@ai+2 sil+2
2024-09|歐洲法院要 {app} 補稅 130 億歐元|European court orders {app} to pay €13B in tax|愛爾蘭話唔想要都要收。|Ireland must collect money it never asked for.|app-1 #de+0.5 #fr+0.5 #nl+0.5
2024-09|美國四年嚟第一次減息|US cuts interest rates for the first time in four years|一減就半厘。|It went straight for half a point.|*+2 opn+2
2024-09|科技公司重開三哩島核電廠|{msf} deal will reopen a closed nuclear plant|{msf} 包起二十年電，俾 AI 數據中心用。|It buys 20 years of power for its AI data centres.|msf+1 @ai+1
2024-10|新火箭助推器噴嘴飛甩，照樣入軌|Rocket loses a booster nozzle and still reaches orbit|觀眾見到火花四濺，工程師話好彩。|Sparks flew on camera. Engineers called it a close one.|old-1 aeg-1
2024-10|{ren} 復刻七十年代細車做電動版|{ren} brings back its 1970s small car as an electric|兩萬五歐元起，法國本土造。|It starts at about €25,000 and is built in France.|ren+4 #fr+1
2024-10|{goo} 無人車公司集資 56 億|{goo} self-driving unit raises $5.6B|每星期十萬程收費車。|It now gives 100,000 paid rides a week.|goo+2 tsa-1
2024-10|AI 聊天公司值 1,570 億|Leading chatbot maker is valued at $157B|{sil} 同 {msf} 都有份投資。|{sil} and {msf} both joined the round.|msf+1 sil+2 sof+1 @ai+2
2024-10|兩個諾貝爾獎都頒俾 AI 研究|Two Nobel prizes go to AI work|物理同化學，得獎人有 {goo} 嘅人。|Physics and chemistry both did, with winners from {goo}.|goo+1 @ai+2
2024-10|美國派船去木衛二|US sends a probe to an icy moon of Jupiter|打風推遲咗四日先升空。五年半後先到。|A hurricane held it up for four days. The trip takes five and a half years.|spx+1
2024-10|{goo} 同 {amz} 都買細型核電|{goo} and {amz} both sign up for small reactors|第一座最快 2030 年。|The first could run around 2030.|goo+0.5 amz+0.5 @ai+1
2024-11|中國推出國產 AI 晶片新一代|China readies a new home-grown AI chip|良率唔高，但客戶冇第二樣可以買。|Yields are low, but buyers have few alternatives.|sil-1 shj+3 #cn+1
2024-11|{fox} AI 伺服器收入破紀錄|{fox} sets a record on AI servers|手機以外終於有第二條腿。|It has found a second leg beyond phones.|fox+4 sil+1
2024-12|兩間日本車廠傾合併|Two Japanese carmakers start merger talks|成功嘅話會係全球第三大。|Together they would be the world's third largest.|mei-1 #jp+1
2024-12|{goo} 量子晶片錯誤越大越少|{goo} quantum chip makes fewer errors as it grows|三十年嚟第一次做到。|Researchers had chased that for almost 30 years.|goo+5 @chp+1
2025-01|印度兩粒衛星喺軌道對接|India docks two satellites in orbit|第四個識做嘅國家，起太空站要靠呢招。|It is the fourth country to do it, a skill any space station needs.|-
2025-01|{met} 話今年使 650 億起 AI|{met} to spend up to $65B on AI this year|其中一個數據中心大到夠遮住半個曼哈頓。|One data centre would cover a good part of Manhattan.|met+3 sil+2 brl+1
2025-01|最大火箭第七次試飛，下截接到，上截爆|Seventh giant rocket flight catches one half and loses the other|碎片令加勒比海航班要兜路。|Debris sent Caribbean flights on detours.|spx-1
2025-01|{cfg} 純電動車銷量貼近 {tsa}|{cfg} nearly matches {tsa} in electric cars|差兩萬幾架。計埋插電車就早已拋離。|The gap last year was about 25,000 cars.|cfg+3 tsa-3
2025-02|俄羅斯太空局再換人|Russia's space agency changes its chief again|新人 39 歲，之前做運輸部副部長。|The new head is 39 and comes from the transport ministry.|-
2025-02|歐盟批 9.2 億補貼德累斯頓晶片廠|EU clears €920M for a Dresden chip plant|總投資五十億歐元。|The whole project costs €5B.|#de+1 @chp+1
2025-02|{app} 話四年會喺美國使五千億|{app} pledges $500B in the US over four years|包括德州伺服器廠。|A server plant in Texas is included.|app+1 fox+1
2025-03|歐洲新火箭開始載客|Europe's new rocket carries its first paying load|第一單係法國軍方偵察衛星。|The first customer was the French military, with a spy satellite.|eur+2
2025-03|{cor} 請返一個晶片老將做老闆|{cor} hires a chip veteran as chief|股價即日升一成半。|Shares jumped 15% the same day.|cor+15
2025-03|美國加鋼鋁關稅到 25%|US sets steel and aluminium tariffs at 25%|所有國家都冇豁免。|No country is exempt.|rou-2 uni-2 g+1
2025-03|{sap} 成為歐洲最值錢公司|{sap} becomes Europe's most valuable company|超越咗減肥藥廠。|It passed the maker of a slimming drug.|sap+4 #de+1
2025-03|兩個太空人原定留八日，留咗九個月|Two astronauts come home after nine months instead of eight days|{old} 太空船唔敢載佢哋，最後搭 {spx}。|{old}'s capsule was judged too risky, so {spx} brought them back.|spx+3 old-2
2025-03|{cfg} 充電五分鐘行四百公里|{cfg} shows a five-minute charge good for 400 km|話會起四千個充電站。|It plans 4,000 chargers in China.|cfg+5 tsa-3 nin-1
2025-04|四個平民飛越南北極|Four private travellers fly over both poles|第一次有人用呢條軌道。|No crew had flown that path before.|spx+2
2025-04|{blu} 載全女班上太空邊緣|{blu} flies an all-women crew|有歌手、主播同工程師，網上評價兩極。|A singer, a presenter and engineers were aboard. Reactions online were split.|-
2025-04|美軍 137 億火箭合約三家分|Three firms share $13.7B of US military launches|{spx} 攞 28 次，老牌 19 次，{blu} 7 次。|{spx} gets 28 flights, the old guard 19 and {blu} 7.|spx+3 aeg+1
2025-04|{sof} 牽頭投 400 億入 AI 公司|{sof} leads a $40B investment in an AI firm|估值三千億，私人公司歷來最大一輪。|It values the firm at $300B, in the largest private round so far.|sof-2 @ai+2 sil+1
2025-05|中國探測船出發去小行星攞樣本|China sends a probe to sample an asteroid|攞完樣本仲會再飛去一粒彗星。|After dropping off its samples it will head for a comet.|#cn+1
2025-05|日本車廠裁兩萬人、關七間廠|Japanese carmaker to cut 20,000 jobs and seven plants|去年蝕四十幾億美元。|It lost about $4.5B last year.|#jp-2 cfg+1
2025-05|AI 公司 65 億買設計師團隊|AI firm buys a designer's hardware startup for $6.5B|想做一部冇屏幕嘅裝置。|It wants a device beyond the phone screen.|app-2 @ai+1
2025-05|美國法院話關稅越權|US court says the tariffs went too far|政府即刻上訴，關稅照收。|The government appealed at once and kept collecting.|*+1
2025-06|日本主力火箭第五十次飛行後退役|Japan's workhorse rocket retires after 50 flights|只失敗過一次。|It failed only once.|mih+1
2025-06|{ren} 老闆跳槽去奢侈品集團|{ren} boss leaves for a luxury group|佢五年內將公司由蝕錢扭返賺錢。|He had turned losses into profit in five years.|ren-7
2025-06|{tsa} 無人的士喺奧斯汀試業|{tsa} starts a small robotaxi service in Austin|十幾架車，前座有人睇住，收四蚊二。|About ten cars run with a monitor in the front seat, for $4.20 a ride.|tsa+5 goo-1
2025-06|英美簽貿易協議，汽車有配額|UK and US sign a trade deal with a car quota|十萬架英國車交一成稅。|The first 100,000 British cars pay 10%.|#uk+2
2025-06|日本私人登月船第二次失敗|Japan's private Moon lander fails a second time|測距太慢，煞唔切掣。|Its range finder was too slow for it to brake.|#jp-0.5 qui+0.5
2025-07|美印合作嘅雷達衛星升空|US and India launch a radar satellite together|地面郁一厘米佢都睇得到。|It can see the ground shift by a centimetre.|@sat+1
2025-07|{msf} 市值破四萬億|{msf} tops $4 trillion|第二間做到。|It is the second company to do so.|msf+4
2025-07|美國容許 {sil} 賣降級晶片去中國|US lets {sil} sell weaker chips to China again|四月先禁，三個月就轉軚。|They were banned only three months earlier.|sil+4 zen+5
2025-08|美國初創執起瑞典電池廠|US startup picks up the fallen Swedish battery maker|包埋廠房同專利，價錢冇講。|It takes the plants and patents for an undisclosed price.|@bat+1
2025-08|最多人用嘅 AI 出新一代|The most used chatbot gets a new model|有人嫌佢冷淡，舊版要請返出嚟。|Some found it cold, and the old one was brought back.|msf+1 @ai+1
2025-08|美國取消平價包裹免稅|US ends duty-free entry for small parcels|二十幾間郵局即刻停寄。|Dozens of postal services stopped shipping.|wan-2 amz-0.5
2025-08|美國對印度貨加到 50% 關稅|US doubles tariffs on Indian goods to 50%|因為印度買俄羅斯石油。|It objects to India buying Russian oil.|-
2025-09|{lum} 做咗法國 AI 公司大股東|{lum} becomes top shareholder of a French AI firm|出 13 億歐元，市場估唔到。|It put in €1.3B, to general surprise.|lum+1 #fr+2 @ai+1
2025-09|{goo} 唔使賣瀏覽器|{goo} may keep its browser, a judge rules|但要分享部分搜尋數據俾對手。|It must share some search data with rivals.|goo+9 app+3
2025-09|中國叫公司停買 {sil} 晶片|China tells its firms to stop buying {sil} chips|改用國產。|They are to buy local.|sil-3 shj+4 bai+2 g+2
2025-09|美國停咗電動車稅務優惠|US ends its electric car tax credit|月底前大家趕住落單。|Buyers rushed in before the deadline.|tsa-2 rou-1 uni-1 opn-2 @bat-1
2025-10|AI 公司值五千億，員工套現|AI firm hits $500B as staff cash out|冇上市公司之中全球最貴。|No other private company is worth more.|msf+2 sof+3 @ai+2
2025-10|荷蘭接管中資晶片廠，車廠即刻缺貨|Dutch take control of a Chinese-owned chipmaker and carmakers run short|中國停咗出口佢啲晶片。|China blocked exports of its parts in reply.|rhn-3 @car-1 g+2
2025-10|{bnd} 進軍 AI 數據中心晶片|{bnd} enters AI data centre chips|第一個客係沙特。股價一日升一成一。|Its first customer is Saudi. Shares rose 11% in a day.|bnd+11 sil-1
2025-11|歐洲太空總署可以做國防項目|Europe's space agency may now work on defence|三年預算 221 億歐元，歷來最多。|Its three-year budget of €22.1B is a record.|eur+3 @spa+1
2025-11|{blu} 大火箭海上降落成功|{blu} lands its big booster at sea|第二次飛就做到，仲送咗兩艘船去火星。|It managed on the second flight, which also sent two probes to Mars.|spx-2 qui-1 @spa+2
2025-11|{goo} 無人的士駛上高速公路|{goo} robotaxis take the freeway|去機場快咗一半時間。|Some trips will take half as long.|goo+2
2025-11|{amz} 簽 380 億雲端單|{amz} signs a $38B cloud deal with an AI firm|以前佢淨係用 {msf}。|The customer used to rely on {msf} alone.|amz+4 msf-1 sil+1
2025-11|{goo} 新模型追過對手|{goo} pulls ahead with a new AI model|用自己晶片訓練，冇靠 {sil}。|It was trained on its own chips, not {sil}'s.|goo+6 sil-2 brl+4
2025-11|{tsa} 股東批准一萬億薪酬方案|{tsa} shareholders approve a pay plan worth up to $1T|要市值去到八萬五千億先攞得齊。|The full sum needs the company to be worth $8.5T.|tsa+1
2025-12|印度最大火箭放美國手機衛星|India's largest rocket lifts a US phone satellite|六噸一，係 {sky} 嘅新一代。|At 6.1 tonnes, it is the first of {sky}'s next generation.|sky+4
2025-12|老牌電腦商 110 億買數據串流公司|Old computer giant buys a data-streaming firm for $11B|AI 要食即時數據。|AI systems want live data.|@sw+2
2025-12|卡通王國投十億入 AI 公司|A cartoon empire puts $1B into an AI firm|容許用家用兩百幾個角色整片。|Users may make clips with over 200 of its characters.|@ai+1
2026-01|{blu} 暫停太空旅遊，專心登月|{blu} pauses tourism to work on the Moon|同時宣布五千幾粒衛星嘅高速網絡。|It also announced a high-speed network of over 5,000 satellites.|vir+3 sky-3
2026-01|美國對部分 AI 晶片徵 25% 關稅|US puts a 25% tariff on some AI chips|美國本土數據中心用嘅豁免。|Chips for data centres at home are exempt.|sil-1 zen-1 g+1
2026-02|歐洲火箭加到四枚助推器|Europe's rocket flies with four boosters|為網購巨頭放咗 32 粒網絡衛星。|It put up 32 internet satellites for {amz}.|eur+2 amz+1
2026-02|{goo} 無人車公司值 1,260 億|{goo} self-driving unit is valued at $126B|新集資 160 億，十六個月升近三倍。|It raised $16B, at nearly three times its last price.|goo+3 tsa-2
2026-02|AI 公司集資 1,100 億|AI firm raises $110B|{amz}、{sil} 同 {sof} 包起，估值 7,300 億。|{amz}, {sil} and {sof} supplied it, at a $730B valuation.|amz-2 sil+1 sof+1 @ai+3
2026-02|美印講好關稅降到 18%|US and India agree on an 18% tariff|印度答應少買俄羅斯石油。|India agreed to buy less Russian oil.|-
2026-03|{blu} 申請放五萬粒運算衛星|{blu} files for 51,600 computing satellites|想將數據中心搬上軌道。|The idea is to move data centres into orbit.|@sat-2 spx-1
2026-04|{goo} 無人的士入邁阿密同奧蘭多|{goo} robotaxis reach Miami and Orlando|落大雨係新考驗。|Heavy rain will be a new test.|goo+1
2026-05|中歐合作嘅太陽風衛星升空|China and Europe launch a solar wind satellite together|兩邊科學家合作咗十年。|Scientists on both sides worked on it for ten years.|eur+1 #cn+1
2026-05|{blu} 火箭試車爆炸，炸爛發射台|{blu} rocket explodes in a test and wrecks its pad|冇人受傷。下一次登月任務要等發射台修好。|Nobody was hurt. Moon missions must wait for the pad.|spx+2 sky-3 amz-1
2026-06|最大 AI 公司交上市申請|The largest AI firm files to go public|想集資嘅數目破紀錄，但日子未定。|It could be a record offering, though no date is set.|msf+2 sof+4 @ai+2
2026-06|{brl} 幫 AI 公司造自己嘅晶片|{brl} makes a custom chip for an AI firm|專用嚟答問題，慳電過通用晶片。|It is built for answering queries and uses less power.|brl+4 sil-2
2026-07|美國對六十個國家開新關稅|US sets new tariffs on about 60 countries|理由係強迫勞動，稅率一成至一成二半。|It cites forced labour. Rates run from 10% to 12.5%.|*-1 g+1
2026-09|德國初創由挪威入軌|A German startup reaches orbit from Norway|第一次有軌道火箭由西歐本土升空成功。|It is the first orbital launch to succeed from western European soil.|@spa+3 #de+2
`;
const fx = s => {
  const e = {}; if (s.trim() === '-') return e;
  for (const t of s.trim().split(/\s+/)) {
    const m = /^([@#*]?)([a-z]*)([+-][\d.]+)$/.exec(t); if (!m) throw new Error('fx ' + t);
    const v = +m[3];
    if (m[1] === '*') e.all = v / 100; else if (!m[1] && m[2] === 'g') e.g = v * .4;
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
// 未對到公開來源嘅新聞：唔再出現喺遊戲，查證咗先由呢度攞走。編號留低，舊進度嘅報紙照睇到
for (const n of [477, 489, 496, 508, 511, 513, 518, 521, 522, 523, 547, 571, 573, 586, 587, 591, 595, 596, 598, 666, 667, 676, 677, 719, 726, 739, 758, 761, 771, 781, 782, 786, 791, 817, 819, 836, 846, 849, 850, 864, 882, 883, 894, 923, 962, 964, 985, 986]) D.NEWS[n].hold = 1;
})(typeof window !== 'undefined' ? window : globalThis);
