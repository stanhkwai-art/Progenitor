// 立體地圖：一塊斜放嘅世界平面，逐個像素向高度圖行光線，所以山有高低、會遮住後面。
// 投影公式喺呢度同着色器各寫一次，兩邊要一致：E 東、S 南、U 高，單位都係畫面像素。
(function () {
'use strict';
const cv = document.createElement('canvas'), gl = cv.getContext('webgl2', { antialias: false, preserveDrawingBuffer: true, alpha: false, powerPreference: 'high-performance' });
const T = { ok: false, tau: 0, D: 1, q: 1, night: 0 }; window.Terra = T;
const HK = 2.3, near = (a, b) => a + 360 * Math.round((b - a) / 360); let hd = null;
// 鏡頭：拉遠係平放，拉近慢慢斜落嚟
T.cam = (V, minS) => { const k = Math.max(0, Math.min(1, (V.cam.s - minS * 1.05) / Math.max(3, 11 - minS))); T.tau = T.ok ? (k * k * (3 - 2 * k)) * .66 : 0; T.D = Math.max(V.h, 620) * 1.55; T.sn = Math.sin(T.tau); T.cs = Math.cos(T.tau); };
T.height = (lon, lat) => { if (!hd) return 0; const x = Math.floor(((lon + 180) / 360 % 1 + 1) % 1 * 1024), y = Math.max(0, Math.min(511, Math.floor((90 - lat) / 180 * 512))); return hd[y * 1024 + x]; };
T.proj = (V, lon, lat) => { const s = V.cam.s, E = (near(lon, V.cam.x) - V.cam.x) * s, S = (-lat - V.cam.y) * s, u = T.ok ? T.height(lon, lat) * HK * s : 0, d = T.D - S * T.sn - u * T.cs, k = T.D / d; return [V.w / 2 + E * k, V.h / 2 + (S * T.cs - u * T.sn) * k, k]; };
T.un = (V, x, y) => { const p = x - V.w / 2, q = y - V.h / 2, S = q * T.D / (T.D * T.cs + q * T.sn); return [V.cam.x + p * (T.D - S * T.sn) / T.D / V.cam.s, V.cam.y + S / V.cam.s]; };
if (!gl) return; // 冇 WebGL2 就用返平面地圖，投影照用（傾角 0）
const VS = `#version 300 es
in vec2 a;void main(){gl_Position=vec4(a,0.,1.);}`;
const FS = `#version 300 es
precision highp float;out vec4 o;
uniform vec2 R,C;uniform float s,D,sn,cs,tm,nt,Q;uniform vec4 pr;uniform sampler2D col,hgt,sea,nit,pol;
#define HK ${HK.toFixed(2)}
float h1(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}
float fb(vec2 p){float a=.5,v=0.;for(int i=0;i<5;i++){v+=a*vn(p);p=mat2(1.6,1.2,-1.2,1.6)*p;a*=.5;}return v;}
vec2 uv(vec2 g){return vec2((g.x+180.)/360.,clamp((90.+g.y)/180.,.002,.998));}
float L0;
float H(vec2 g){float v=textureLod(hgt,uv(g),L0).r;return pow(v,.82);}
void main(){
 vec2 p=(gl_FragCoord.xy/Q-R*.5)*vec2(1.,-1.);
 vec3 co=vec3(0.,D*sn,D*cs),rd=vec3(p.x,-D*sn+p.y*cs,-D*cs-p.y*sn);
 L0=max(0.,log2(2048./360./s));float Hm=HK*s,k0=(D*cs-Hm)/-rd.z,k1=D*cs/-rd.z,a=k0,b=k1;vec3 P;
 bool hit=false;for(int i=1;i<=26;i++){float k=mix(k0,k1,float(i)/26.);P=co+rd*k;if(P.z<=H(C+P.xy/s)*Hm+.01){b=k;hit=true;break;}a=k;}
 for(int i=0;i<5;i++){float k=(a+b)*.5;P=co+rd*k;if(P.z<=H(C+P.xy/s)*Hm+.01)b=k;else a=k;}
 P=co+rd*b;vec2 g=C+P.xy/s,u=uv(g);float h=H(g);
 // 法線：高度圖加細節噪聲，令放大之後唔會糊
 float e=max(360./2048.*.8,1.2/s);float hx=H(g+vec2(e,0))-H(g-vec2(e,0)),hy=H(g+vec2(0,e))-H(g-vec2(0,e));
 float lc=max(0.,log2(4096./360./s)-.35);vec3 c=textureLod(col,u,lc).rgb;c=pow(c,vec3(2.2));
 float w=smoothstep(.35,.65,textureLod(sea,u,L0).r),coast=textureLod(sea,u,4.2).r,far=textureLod(sea,u,6.).r;
 float dz=smoothstep(5.,14.,s),rough=smoothstep(.02,.3,h);
 float n1=fb(g*2.2),n2=fb(g*7.+3.),n3=vn(g*30.);
 vec2 dn=vec2(fb(g*3.+vec2(.09,0))-fb(g*3.-vec2(.09,0)),fb(g*3.+vec2(0,.09))-fb(g*3.-vec2(0,.09)))*dz*(.18+1.5*rough);
 vec3 N=normalize(vec3(-(hx/(2.*e))*HK*1.25-dn.x*2.2,-(hy/(2.*e))*HK*1.25-dn.y*2.2,1.));
 vec3 L=normalize(vec3(-.62,-.5,.62));
 float sh=1.;for(int i=1;i<=9;i++){float d=float(i)*.32;vec2 q=g+L.xy*d;sh=min(sh,1.-smoothstep(0.,.05,H(q)-h-L.z*d/HK));}
 // 陸地：Blue Marble 提亮、加暖、加植被同岩石質感
 float gr=clamp((c.g-max(c.r,c.b)*.86)*14.,0.,1.),lum=dot(c,vec3(.3,.6,.1));
 vec3 la=c*2.35+vec3(.018,.02,.006);la=mix(la,la*vec3(.86,1.16,.72)+vec3(.0,.018,.0),gr*.8);la=mix(vec3(dot(la,vec3(.33))),la,1.22);
 la*=.8+.42*n1;la*=mix(1.,.72+.56*n2,dz);float fo=gr*smoothstep(.47,.62,n2)*dz;la=mix(la,la*vec3(.52,.68,.46),fo*(.55+.4*n3));
 float rk=smoothstep(.55,.9,length(N.xy)*1.35)*rough;la=mix(la,vec3(.21,.175,.145)*(.65+.7*n2),rk*.6);
 float sno=smoothstep(.5,.72,h+(n2-.5)*.16)*smoothstep(.95,.6,length(N.xy));la=mix(la,vec3(.74,.79,.86),max(sno*.85*step(.2,h),smoothstep(.32,.62,lum)));
 float df=max(0.,dot(N,L));vec3 lit=la*(vec3(1.62,1.33,1.0)*df*mix(.25,1.,sh)+vec3(.2,.27,.38)*(.6+.4*N.z));
 // 海：由岸邊青綠去到深藍，有浪紋同反光
 float dp=textureLod(col,u,lc+1.5).b;vec3 deep=mix(vec3(.006,.034,.075),vec3(.012,.075,.13),smoothstep(.08,.4,dp));vec3 sha=vec3(.022,.19,.23);
 float cz=1.-smoothstep(.55,1.,coast),c2=1.-smoothstep(.72,1.,far);vec3 wa=mix(deep,sha,clamp(cz*.8+c2*.2,0.,1.));
 vec2 wg=g*mix(3.,9.,dz);float t1=tm*.22;vec2 wn=vec2(vn(wg+vec2(t1,.3))-vn(wg*1.7-vec2(t1,.0)),vn(wg*1.2-vec2(.2,t1))-vn(wg*1.9+vec2(.0,t1)));
 wa*=.86+.32*fb(g*.55+tm*.006)+wn.x*.09;vec3 V=normalize(co-P),WN=normalize(vec3(wn*.2,1.)),HV=normalize(L+V);float sp=pow(max(0.,dot(normalize(vec3(wn*.07,1.)),HV)),26.);wa+=vec3(1.,.84,.6)*sp*.06;
 float foam=smoothstep(.62,.7,textureLod(sea,u,max(L0,1.6)).r)*(1.-smoothstep(.8,.97,textureLod(sea,u,max(L0,2.2)).r));float wv=sin(coast*46.-tm*.9+n2*5.)*.5+.5;wa+=vec3(.35,.5,.5)*foam*(.12+.4*wv*wv*n3);
 vec3 r=mix(lit,wa,w*step(h,.06));
 // 整體調色：減三成飽和，影位偏墨藍，令城市同名牌突出
 {float g0=dot(r,vec3(.3,.59,.11));r=mix(vec3(g0),r,.66);r=mix(r*vec3(.82,.92,1.08),r*vec3(1.05,1.,.93),smoothstep(.02,.3,g0));r*=.9;}
 // 領地
 vec2 pu=(g-pr.xy)/pr.zw;pu.x-=360./pr.z*floor((g.x-pr.x)/360.);if(pu.x>0.&&pu.x<1.&&pu.y>0.&&pu.y<1.){vec4 q=texture(pol,pu);if(q.a>.003){vec3 pc=pow(q.rgb/q.a,vec3(2.2));float br=dot(r,vec3(.3,.6,.1));r=mix(r,pc*(.38+br*1.5),q.a*(1.-.45*rk)*(1.-.55*w*step(h,.03)));}}
 // 雲同雲影
 float cf=1.-smoothstep(9.,26.,s);if(cf>.01){float Hc=HK*s*.9;vec3 Pc=co+rd*((D*cs-Hc)/-rd.z);vec2 gc=C+Pc.xy/s,dr=vec2(tm*.05,tm*.012);
  vec2 qs=(g+L.xy*2.+dr)*.085;float cs2=smoothstep(.56,.78,fb(qs+fb(qs*2.)*.5));r*=1.-cs2*.34*cf;
  vec2 qc=(gc+dr)*.085;float cl=smoothstep(.56,.84,fb(qc+fb(qc*2.)*.5)+.04*vn(gc*3.));r=mix(r,vec3(.95,.93,.92)*(.75+.35*vn(qc*5.)),cl*.55*cf);}
 // 夜：季度更替時掃過，城市着燈
 float ni=nt;if(ni>.001){float ci=textureLod(nit,u,max(0.,L0)).r;ci+=.45*textureLod(nit,u,2.5).r;vec3 nr=r*vec3(.10,.14,.26);nr+=vec3(1.,.62,.24)*ci*(1.1+.7*n3)+vec3(1.,.8,.5)*ci*ci*.8;r=mix(r,nr,ni);}
 float ed=smoothstep(82.,88.,abs(g.y));r=mix(r,vec3(.02,.05,.08),ed);
 float up=clamp(-p.y/R.y+.5,0.,1.);r=mix(r,vec3(.42,.52,.6)*(1.-.85*nt),smoothstep(.72,1.05,up)*sn*.5);
 r=r*(1.02-.42*dot(p/R,p/R)*1.6);r=(r*(2.51*r+.03))/(r*(2.43*r+.59)+.14);r=pow(clamp(r,0.,1.),vec3(1./2.2));o=vec4(r,1.);
}`;
const sh = (k, s) => { const x = gl.createShader(k); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(x)); return x; };
let pr, U = {}, tex = {};
try { pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr); if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(pr)); } catch (e) { console.warn('Terra', e.message); return; }
gl.useProgram(pr); const bf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, bf); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); const la = gl.getAttribLocation(pr, 'a'); gl.enableVertexAttribArray(la); gl.vertexAttribPointer(la, 2, gl.FLOAT, false, 0, 0);
for (const k of ['R', 'C', 's', 'D', 'sn', 'cs', 'tm', 'nt', 'Q', 'pr', 'col', 'hgt', 'sea', 'nit', 'pol']) U[k] = gl.getUniformLocation(pr, k);
let left = 4; ['col', 'hgt', 'sea', 'nit', 'pol'].forEach((k, i) => { const t = tex[k] = gl.createTexture(); gl.uniform1i(U[k], i); gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(4)); const mip = k !== 'pol'; gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, mip ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, mip ? gl.REPEAT : gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); if (!mip) return;
  const im = new Image(); im.onload = () => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, k === 'col' ? gl.RGB : gl.R8, k === 'col' ? gl.RGB : gl.RED, gl.UNSIGNED_BYTE, im); gl.generateMipmap(gl.TEXTURE_2D);
    if (k === 'hgt') { const c = document.createElement('canvas'); c.width = 1024; c.height = 512; const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(im, 0, 0, 1024, 512); const d = x.getImageData(0, 0, 1024, 512).data; hd = new Float32Array(1024 * 512); for (let j = 0; j < hd.length; j++) hd[j] = Math.pow(d[j * 4] / 255, .82); }
    if (!--left) { T.ok = true; T.ready && T.ready(); } }; im.src = window.TT[k]; });
T.lost = false; cv.addEventListener('webglcontextlost', e => { e.preventDefault(); T.ok = false; T.lost = true; T.ready && T.ready(); });
T.rect = [0, 0, 1, 1]; T.setPol = (c, r) => { T.rect = r; gl.activeTexture(gl.TEXTURE4); gl.bindTexture(gl.TEXTURE_2D, tex.pol); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); };
T.draw = (V, t) => { const W = Math.round(V.w * T.q), h = Math.round(V.h * T.q); if (cv.width !== W || cv.height !== h) { cv.width = W; cv.height = h; } gl.viewport(0, 0, W, h);
  gl.uniform2f(U.R, V.w, V.h); gl.uniform2f(U.C, V.cam.x, V.cam.y); gl.uniform1f(U.s, V.cam.s); gl.uniform1f(U.D, T.D); gl.uniform1f(U.sn, T.sn); gl.uniform1f(U.cs, T.cs); gl.uniform1f(U.tm, t / 1000 % 4000); gl.uniform1f(U.nt, T.night); gl.uniform1f(U.Q, T.q); gl.uniform4f(U.pr, ...T.rect); gl.drawArrays(gl.TRIANGLES, 0, 3); };
T.cv = cv;
})();
