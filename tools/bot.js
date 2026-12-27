const {D}=require('../data.js');global.D=D;const X=require('../sim.js').Sim,M5=require('../mkt.js').Mkt,Trd=require('../sales.js').Trd,Aut=require('../auto.js').Aut,G=require('../saga.js').Saga,W=require('../money.js').Wal;
const home=Object.assign({spa:'lax',car:'dtw',sw:'blr',chp:'hsc',ai:'gla'},process.env.H?JSON.parse(process.env.H):{}),ar={spa:'first',car:'sale',sw:'vent',chp:'chip',ai:'turn'};
function play(seed,line,log,dumb){
 const S=global.START||X.newGame(seed,{name:'A',face:0,arch:ar[line],traits:['calm','thrift'],home:home[line],line});const H=global.START&&S.fd.home||home[line];const tl=[];
 const keep=()=>process.env.WILD?2:8+X.year(S)*0+Math.max(0,-X.books(S).sum)*2.5;
 const act=(c,id)=>X.act(S,c,id);
 const freePlot=c=>X.landOf(S,c).findIndex(p=>p.o==='me'&&!p.b);
 function put(c,k,res){ if(X.canBuild(S,c,k)||S.cash<X.bldCost(S,k)+(res||0))return false;let i=freePlot(c);if(i<0){i=X.landOf(S,c).findIndex(p=>!p.o);if(i<0||X.buyLand(S,c,i))return false}return !X.build(S,c,i,k)}
 while(!S.win&&!S.over&&S.q<175){
  const y=X.year(S),b=X.books(S),K=keep();
  const st=X.site(S,H),ur=line=='spa'&&y<2009&&S.cash<150;
  // hire
  const want=Math.min(st.max, (line=='spa'?34:20)+ (b.op>4?b.op*4:0)+ Math.max(0,S.cash-60)/5);
  if(S.cash>K&&st.eng<want)X.hire(S,H,Math.min(25,want-st.eng));
  if(S.cash<5&&b.sum<0&&st.eng>12)X.hire(S,H,-6);
  if(st.eng>=st.seat-2&&S.cash>K+25&&st.pool>st.eng+15)put(H,(line=='sw'||S.parts.w_1)&&X.live(S,'off').length*2<=X.live(S,'lab').length?'off':'lab',10);
  // utilities
  if(st.pk<1&&S.cash>30)put(H,'gas')||put(H,'sol');if(st.hk<1&&S.cash>15)put(H,'water');
  S.rb=S.cash>3000&&b.op>100?4:b.op>30?3:b.op>6?2:1;if(X.year(S)>2012&&S.cash>300&&X.live(S,'sol').length<6)put(H,'sol')||put('mcg','sol');
  for(const l of ['spa','sw','chp','ai','car'])if(!M5.lineOpen(S,l)&&y>(l=='spa'?2003:2005)&&(l!='ai'||y>2010)&&(line!='spa'||y>2009)&&S.cash>M5.openCost(S,l)*(l=='spa'?2:3)+K+10)Trd.enter(S,l,{b:S.cash>500?2:S.cash>150?1:0,vow:0,id:'ceo'});
  if(S.cash>150||y>2008)for(const t in D.TECH)if(!X.has(S,t)&&M5.techLn(S,t)&&D.TECH[t].pre.every(p=>X.has(S,p)))for(const p of M5.techLk(S,t))if(!M5.licNo(S,p)&&S.cash>M5.licCost(S,p)*3+K&&(!M5.techLn(S,p)||X.techNo(S,p)&&X.techNo(S,p)!='data'))M5.license(S,p);
  if(!process.env.NOMK)for(const f of Trd.FS){if(f=='net'?!S.sats:f=='car'?!X.curCar(S)||!X.live(S,'car').length:!X.gen(S,f))continue;let bst=null;for(const m in D.MK){if(Trd.openNo(S,f,m))continue;const c=Trd.setup(S,f,m);if(c*2+K>S.cash)continue;const d=Trd.forecast(S,f,m).d;if(d>c/8&&(!bst||d/c>bst[1]))bst=[m,d/c]}if(bst)Trd.openMk(S,f,bst[0])}
  for(const l in Aut.LN)if(!Aut.no(S,l)&&Aut.cost(S,l)<S.cash*(process.env.NOAUT?0:.12)&&!Aut.early(S,l))Aut.go(S,l);
  if(!S.res){const pr={};const O=Object.keys(D.TECH).filter(t=>!X.techNo(S,t)||X.techNo(S,t)=='data').filter(t=>X.gate(S,t).length==0);
   const core={spa:'PA',car:'E',sw:'S',chp:'H',ai:'I'}[line]+(line=='spa'||process.env.NOAUT?'':'F');O.sort((a,b)=>(line=='spa'&&!'PAM'.includes(D.TECH[a].b)&&!X.has(S,'rl')?1e4:0)+D.TECH[a].c*(core.includes(D.TECH[a].b)?.5:y>2009&&'PAM'.includes(D.TECH[a].b)?.5:1)-(line=='spa'&&!'PAM'.includes(D.TECH[b].b)&&!X.has(S,'rl')?1e4:0)-D.TECH[b].c*(core.includes(D.TECH[b].b)?.5:y>2009&&'PAM'.includes(D.TECH[b].b)?.5:1));if(S.scn==='dawn'&&!X.has(S,'a2')&&!X.setRes(S,'a2'));else if(O[0])X.setRes(S,O[0])}
  // projects
  const nP=S.proj.length;const cap=S.cash>400?6:S.cash>60?3:2;
  if(nP<cap&&X.site(S,H).idle>5){
   const c=[];for(const i in D.PART){if(ur&&!['eng','hull','avi','cap'].includes(D.PART[i].fam))continue;const P=D.PART[i];if(S.parts[i]||X.partNo(S,i))continue;const pc=X.partCost(S,i);if(pc>S.cash*.7)continue;let w=1;const L={eng:'spa',hull:'spa',avi:'spa',rec:'spa',cap:'spa',sat:'spa',bat:'car',mot:'car',body:'car',ada:'car',bot:'car',sw:'sw',chp:'chp',ai:'ai'}[P.fam];w=L==line?4:(S.goal.prod||y>2006)?L=='spa'?(y>2009?4:2):1.2:.05;if(P.fam=='hull'&&i=='h_al')w*=2;c.push([w/Math.sqrt(pc),i])}
   c.sort((a,b)=>b[0]-a[0]);if(c[0]&&c[0][0]>.02){const go=()=>{for(const q of c){if(q[0]<=.02)break;const e=X.startPart(S,q[1],H,'std');if(!e)return;if(String(e).startsWith('pro:')){if(S.cash>M5.huntCost(S,e.slice(4))+K+5&&!M5.hunt(S,e.slice(4))){X.startPart(S,q[1],H,'std');return}}}};go()}
   // vehicle
   const eng=['e_m2','e_m1','e_k3','e_k2','e_k1'].find(e=>S.parts[e]),hull=eng&&(eng[2]=='m'?(S.parts.h_ss?'h_ss':null):S.parts.h_fsw?'h_fsw':S.parts.h_al?'h_al':null),avi=['a_3','a_2','a_1'].find(e=>S.parts[e]),rec=S.parts.r_2&&eng[2]=='m'?'r_2':S.parts.r_1?'r_1':null;
   if(eng&&hull&&avi){const n=eng[2]=='m'?(X.maxEng(S)):Math.min(9,X.maxEng(S)>3?9:1);const d={eng,hull,avi,rec,n,bo:0};const best=S.veh.some(v=>v.eng==eng&&v.n==n&&v.rec==rec);if(!best&&(eng[2]!='m'||n>9)&&X.calc(S,d).dev<S.cash*.5)X.startVeh(S,Object.assign(d,{name:'Heron '+S.veh.length}),H)}
   const bat=['b_4','b_3','b_2','b_1'].find(e=>S.parts[e]),mot=['m_2','m_1'].find(e=>S.parts[e]),body=['y_4','y_3','y_2','y_1'].find(e=>S.parts[e]);
   if(bat&&mot&&body&&!S.cars.some(c=>c.bat==bat&&c.mot==mot&&c.body==body)&&X.carCalc(S,{bat,mot,body}).dev<S.cash*.5)X.startCar(S,{bat,mot,body,name:'Ember '+S.cars.length},H);
  }
  for(const p of S.proj)X.setProj(S,p.id,{b:process.env.WILD?4:S.cash<12?1:S.cash>500?3:2,e:Math.min(p.N,p.e+X.site(S,H).idle)});
  // saga
  if(S.oust){tl.push(y+' OUST');global.OUST=(global.OUST||0)+1;G.exile(S,{line,put:.9,buy:null});}
  if(S.oc&&!S.oc.back&&S.oc.off){G.back(S,'join');tl.push(y+' BACK')}
  if(S.probe){if(S.cash>40)G.clue(S);const p=S.probe;G.solve(S,X.rnd(S)<.65?p.f:X.pick(S,p.o));G.reveal(S,X.rnd(S)<.5)}
  if(!process.env.NOPROM&&!S.prom&&S.q%6==0)G.promise(S,0,0);
  if(!G.mpNo(S)&&S.cash>G.mpCost(S).mine/8+K&&(b.op+G.mpInc(S)>0))G.mpStart(S);
  if(!process.env.NOSCT){const q=G.sctList(S).find(z=>!G.sctNo(S,z.id)&&S.cash>z.c*3+K);if(q)G.sctGo(S,q.id);}
  if(S.mp.on)S.mp.pace=S.cash>G.mpBill(S)*8?2:S.cash<G.mpBill(S)*2?0:1;
  // factories
  const C=b.cars;if(X.curCar(S)&&C.want>C.cap*1.05&&S.cash>K+30&&C.m>2){const u=X.live(S,'car').find(x=>!X.upNo(S,x.c,x.i));if(u&&S.cash>800)X.upgrade(S,u.c,u.i);else put(H,'car',10)||put(line=='car'?'mcg':'dtw','car',10)}
  if(b.L.ai.g&&b.L.ai.want>b.L.ai.cap&&S.cash>K+100)(put(H,'dc')||put('mcg','dc')||put('osl','dc')||put('tor','dc'));if(b.L.chp.rev>300&&b.L.chp.rev>b.L.chp.fab*1.3&&S.cash>K+400)put(H,'fab');if(b.L.sw.want>b.L.sw.cap&&S.cash>K+8)put(H,'off');
  // tests
  if(S.parts.e_k1&&!X.live(S,'test').length)put(H,'test',5);
  for(const i in S.parts){if(S.cash>K+20&&!D.PART[i].g&&S.parts[i].f>.05&&S.parts[i].t<5&&['eng','hull','avi','rec','cap'].includes(D.PART[i].fam))X.test(S,i)}
  // pads
  const V=S.veh.filter(v=>v.ok),pc=({us:process.env.KWA||'cap',cn:'wen',in:'shr'})[M5.co(S)]||'kou';
  if(process.env.KWA=='kwa'&&X.mine(S,'pad').length&&X.mine(S,'pad').every(x=>x.c=='kwa')&&X.site(S,'kwa').k<.9&&!X.ownNo(S,'cap')&&S.cash>(X.landCost(S,'cap')+X.bldCost(S,'pad'))*1.5){X.buyLand(S,'cap',X.landOf(S,'cap').findIndex(p=>!p.o));put('cap','pad')}
  if(V.length&&S.cash>(ur?12:K+20)){if(!X.mine(S,'pad').length||(X.mine(S,'pad').length<3&&S.cash>300)){X.buyLand(S,pc,X.landOf(S,pc).findIndex(p=>!p.o));put(pc,'pad')}}
  if(V.length&&S.cash>K+45)if(!X.mine(S,'rock').length)put(H,'rock');
  for(const x of X.pads(S)){if(V.some(v=>v.n>16)&&x.p.lv<2)X.upgrade(S,x.c,x.i);
   if(!x.p.rk){const v=[...V].reverse().find(v=>!X.makeNo(S,x.c,x.i,v));if(v&&S.cash>(ur?1:K)+X.buildCost(S,v)*(ur?1:1.3)){const od=X.odds(S,v);if(S.jobs.some(j=>j.o=='me')||S.cash>150||v.fl<2||S.sats||X.bestSat(S))X.make(S,x.c,x.i,v.id)}}
   if(x.p.rk&&!x.p.rk.wait){const L=X.loads(S,x.c,x.i).filter(l=>!l.no&&S.cash>l.c+(ur?0:K*.5));const v=S.veh.find(v=>v.id==x.p.rk.v);const o=L.find(l=>l.k=='crew')||L.find(l=>l.k=='cargo')||(L.find(l=>l.k=='job'&&(v.ok2||l.od>.75)))||(S.cash>300&&L.find(l=>l.k=='probe'&&l.b=='mar'))||(S.cash>400&&L.find(l=>l.k=='sat'&&S.sats<9000))||(!v.ok2&&L[0]);if(o){const e=X.launch(S,x.c,x.i,o,1);if(log)tl.push(y.toFixed(2)+' '+o.k+(e.fail?' FAIL '+e.fail:' ok')+(e.land||''))}}}
  for(const g in S.goal)0;
  if(S.sats>200&&S.cash>K+20)for(const c of ['blr','ber','sha','mcg','dtw','tor','sao','lax']){if(!X.infra(S,D.CITY[c].r))put(c,'dish')}
  // 第五版
  for(const l in D.NEED)if(M5.active(S,l))for(const n of M5.need(S,l))if(n.on&&!n.have){const c=S.cand.filter(c=>c.k==n.k).sort((a,b)=>a.sk-b.sk)[0];if(c&&S.cash>M5.signOn(S,c)*2+(n.t==1?0:K*.6))M5.hirePro(S,c.id);else if(S.cash>M5.huntCost(S,n.k)*3+K)M5.hunt(S,n.k)}
  if(S.cash>150)for(const c of S.cand.slice())if(!M5.pro(S,c.k)&&S.pros.length<18&&M5.signOn(S,c)<S.cash*.03)M5.hirePro(S,c.id);
  {const T=M5.top(S);if(S.list&&T&&T[1]>S.own*.6)M5.defend(S,T[0]);if(S.list&&S.own<42){const T2=M5.top(S);if(!process.env.POOR&&(M5.danger(S)||T2&&T2[1]>S.own*.55)){if(S.me.loan<W.stake(S)*.2){const v=Math.max(0,W.stake(S)*.2-S.me.loan);W.meBorrow(S,v)}if(T2&&S.sh[T2[0]]&&M5.defCost(S,T2[0])<S.me.cash)M5.defend(S,T2[0],1);else{const p=Math.min(5,Math.floor(S.me.cash/(M5.myCap(S)*.0105)*10)/10);if(p>.1)W.meTrade(S,p)}}if(S.cash>W.coPay(S,5)*(M5.danger(S)?1.2:4))W.coTrade(S,5)}}if(S.raid)M5.answerRaid(S,S.cash>M5.raidCost(S)*3);
  S.pkg=S.cash>300?{ben:2,mid:1,end:2,shr:0}:S.cash>60?{ben:1,mid:0,end:2,shr:0}:{ben:1,mid:0,end:1,shr:0};
  for(const o of S.offer.slice())M5.takeOffer(S,o.o,S.own*(1-o.pct/100)>(S.list?46:38));
  for(const o of S.ord.slice())if(!o.on)M5.takeOrd(S,o.o);
  if(!S.list&&!S.ipoA&&S.own>50&&X.value(S)>500&&!M5.ipoNo(S,'ny')&&M5.ipoPlan(S,'ny',12,0).od>.6&&S.cash>M5.ipoFee(S)*2)M5.ipoGo(S,'ny',12,0);
  if(S.cash>200&&S.ally.length<3)for(const i of ['cor','rou','nin','zen','old','cer','del','uni'])if(!M5.allyNo(S,i)&&M5.allyOdds(S,i)>.5&&S.cash>M5.allyCost(S)*8){M5.askAlly(S,i);break}
  // units
  if(S.un.length<6&&S.cash>K+30+X.leadCost(S)&&(b.op>0||S.cash>90))X.hireLead(S,['mark','mark','trade','law','elec','plant'][S.un.length-2]||'mark');
  for(let k=0;k<8;k++){let did=0;
   for(const j of S.jobs.slice())if(!j.o&&V.some(v=>X.calc(S,v).ex[D.JOB[j.k].to]>=D.JOB[j.k].t)&&(!D.JOB[j.k].cap||X.capsule(S,D.JOB[j.k].cap))&&S.jobs.filter(z=>z.o=='me').length<3)if(act(j.c,'sign:'+j.id))did=1;
   if((S.cash<35+K&&X.value(S)>80)||(y>2009&&S.own>(S.list?50:45)&&S.cash<200)){for(const c of ['ruh','sfo','sin','nyc'].concat(b.op>1?['lon']:[])){const f=X.fundOf(S,c);if(!f.wait&&!f.no&&act(c,'fund')){did=1;break}}}
   if(y<2008&&line=='spa'){if(S.rel[X.ctry(H)]<55)act(D.CITY.dcc?'dcc':0,'lobby');act(H,'deal:grant')}
   if(S.debt>0&&S.cash>S.debt*3)act('lon','repay');if(process.env.INJ&&S.cash<12&&S.me.cash>1)W.inject(S,Math.min(S.me.cash,W.injMax(S)),'eq');
   const rs=Object.keys(D.CITY).filter(c=>D.CITY[c].r&&D.CITY[c].k!='pad').sort((a,b)=>f(b)-f(a));function f(c){const r=D.CITY[c].r;return D.REG[r].w*(1-X.infl(S,r,'me')/60)}
   if(S.cash>K+10+ (b.op<0?10:0)&&(b.car+b.sw+b.chp+b.ai+b.net>0||S.cash>150)){if(act(rs[0],'push'))did=1}
   if(!did)break}
  if(!dumb&&S.doc.length<X.docSlots(S))for(const d of ['own','vert','lean','lob'])X.setDoc(S,d);
  for(const p of X.mine(S,'hq'));
  if(global.SNAP)SNAP(S);const E=X.endTurn(S);for(const e of E)if(e.t=='goal')tl.push(X.year(S).toFixed(2)+' ★'+e.id);
  if(log&&S.q%8==0)tl.push('-- '+X.year(S)+' $'+S.cash.toFixed(0)+' val '+X.value(S)+' own '+S.own.toFixed(0)+' eng '+X.site(S,H).eng+' op '+b.op.toFixed(1)+' ['+['car','sw','chp','ai','bot','net','ord','pro','ben','bon','proj','eng','wk','util'].map(k=>k+':'+b[k].toFixed(1)).join(' ')+'] R'+X.research(S).toFixed(1)+' rp'+S.rp.toFixed(0)+' D'+Object.values(S.data).map(x=>x.toFixed(0))+' mor'+S.mor.toFixed(0)+' T'+Object.keys(S.tech).length+' '+S.res+' sats'+S.sats+' pk'+X.site(S,H).pk.toFixed(2)+' own%'+X.infl(S,D.CITY[H].r,'me').toFixed(0));
  if(![S.cash,S.rp,S.mor,S.own,S.rep].every(Number.isFinite)){console.log('NaN',seed,line,S.q);process.exit(1)}
 }
 return {S,tl};
}
module.exports=play;
if(require.main===module){const a=process.argv;if(a[2]=='log'){const r=play(+a[4]||1,a[3],1);console.log(r.tl.join('\n'),r.S.over,r.S.win)}
else for(const l of (a[3]?[a[3]]:Object.keys(home))){let w=[],b=[],t=0,N=+a[2]||20;const g={};for(let i=1;i<=N;i++){const {S}=play(i,l);if(S.win)w.push(2002+S.win/4);else if(S.over=='coup'){g.COUP=(g.COUP||0)+1}else if(S.over=='cash')b.push(X.year(S));else t++;for(const k in S.goal)g[k]=(g[k]||0)+(S.goal[k]==1?1:.0)}w.sort();b.sort();console.log(l,'win',w.length,w[w.length>>1],'bust',b.length,b.map(x=>x|0).join(','),'time',t,JSON.stringify(g))}}
