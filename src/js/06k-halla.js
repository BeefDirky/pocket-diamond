// ---------- Jeju: Halla Field. The shared bowl (06c) in black basalt under a ring of giant roped thatch roofs, orange seats
// below and leaf green above. Left field is a tangerine orchard climbing in stone-walled terraces; tea rows make the batter's
// eye in centre; right field has a spring pool under a basalt waterfall, then a thatched market street. Hallasan rises
// beyond the board with snow round its crater lake, small volcanic cones and walled fields spread to either side, and the
// black columnar coast runs behind home. Every colour is a pure function of world position (haCol); the rest are shapes. ----------
const HA_ADS=[['귤 은행','#ffe2b0'],['TANGERINE AIR','#ffa53a'],['한라봉','#ffd23f'],['SAMDADO WATER','#9fe0e6'],['흑돼지 식당','#ffe2b0'],['HALLA MART','#ffa53a'],['해녀 횟집','#9fe0e6'],['OLLE TOURS','#ffd23f']];
const HA=(()=>{const h=hRGB;return{
 b1:h('#403f42'),b2:h('#363538'),b3:h('#4d4b50'),bL:h('#6a676c'),bH:h('#8a868a'),bD:h('#232225'),bJ:h('#19181b'),moss:h('#4d6a3a'),
 t1:h('#caa65a'),t2:h('#b8934a'),t3:h('#dcbf78'),t4:h('#ecd79c'),tD:h('#94743c'),tDD:h('#6d5429'),rope:h('#7a5e2e'),ropeL:h('#e9d5a0'),
 o1:h('#f28a1e'),o2:h('#d9731a'),oL:h('#ffb050'),l1:h('#2f7a3a'),l2:h('#256530'),l3:h('#43994a'),l4:h('#74bd62'),
 soil:h('#6b4b34'),soil2:h('#5d402c'),gr:h('#6da647'),gr2:h('#629a40'),gr3:h('#83ba57'),
 pth:h('#cdb48a'),pth2:h('#bfa57a'),pthJ:h('#a58c62'),pv:h('#8d8a86'),pv2:h('#827f7b'),pvJ:h('#6a6764'),dk:h('#b88a58'),dk2:h('#a97c4c'),dkJ:h('#7d5a34'),
 tea1:h('#2d6b34'),tea2:h('#3c8240'),tea3:h('#579a4c'),teaG:h('#8a7a4e'),
 w0:h('#0f7f96'),w1:h('#1f9fb0'),w2:h('#3dbfc4'),w3:h('#7fded6'),foam:h('#f0fcfa'),foam2:h('#c4f0ec'),
 s0:h('#0f4672'),s1:h('#135484'),s2:h('#187099'),s3:h('#2094ac'),s4:h('#45c0bf'),s5:h('#8ce3d3'),sand:h('#f0e3c2'),sand2:h('#e5d4ab'),
 f1:h('#1d4a2b'),f2:h('#296034'),f3:h('#3b7a41'),f4:h('#54964e'),fG:h('#15341f'),
 sn:h('#f3f7fb'),sn2:h('#dbe6f0'),sn3:h('#b6c8da'),sn4:h('#8fa5bd'),rk:h('#8d857a'),rk2:h('#736b62'),rk3:h('#554f49'),
 md1:h('#a8b45c'),md2:h('#8ea04e'),md3:h('#738a42'),md4:h('#58703a'),sil:h('#d8c98a'),az:h('#dd6f9e'),az2:h('#c4527f'),
 can:h('#f6cf2e'),can2:h('#e6b91e'),canG:h('#9fae34'),bar:h('#a4c552'),bar2:h('#8fb344'),buck:h('#eef0e4'),buck2:h('#b9cc9a'),fur:h('#5a4334'),fur2:h('#4a372b'),
 yard:h('#d4bd92'),yard2:h('#c8b085'),glass:h('#dfe9ea'),glass2:h('#c3d2d4'),
 road:h('#5b5d61'),road2:h('#525458'),dash:h('#ecd98a'),kerb:h('#b8b2a6'),
 win:h('#3f5863'),win2:h('#86a6ae'),winN:h('#ffbe62'),winNH:h('#ffe6a4'),wood:h('#7a4e2a'),lamp:h('#ffe2a0')}})();
H_TCOL.gyul=['#1c5226','#2c7436','#48974a','#8ccb74'];H_TCOL.gyulN=['#122a1a','#1a3622','#24462c','#3c5a40'];
const HA_P=H_PCOL.push(['#f28a1e','#fff4e0'],['#2f7a3a','#fff4e0'])-2;// tangerine and leaf umbrellas
// ---- basalt: rough black stones fitted dry, a little moss, lit along their tops ----
function haStoneCol(u,v,ch,lit){const row=Math.floor(v/ch),h0=vHash(row,411),w=ch*(1.5+(h0&3)*.18),off=(h0>>>4)%7*.6,i=Math.floor((u+off)/w),fu=u+off-i*w,fv=v-row*ch,h=vHash(i+7,row+90);
 if(fv<ch*.16||fu<ch*.17)return HA.bJ;if(fv>ch*.8)return h%3===0?HA.bH:HA.bL;const c=h%11===0?HA.moss:h%4===0?HA.b3:h%4===1?HA.b2:HA.b1;return lit?hMul(c,lit):c}
// the outfield wall: a tangerine line over fitted basalt, a pale stone cap
function haWall(q,s){if(q<1)return HA.o1;if(q<1.5)return HA.o2;if(q<6.6)return haStoneCol(s,q-1.5,1.7,q<2.6?.8:1);
 if(q<8.4)return ((Math.floor(s/5)&1)?HA.bL:hMul(HA.bL,.92));if(q<9.2)return HA.b2;return HA.bJ}
// how far along the bowl's outer edge a point sits, measured square to that edge, so bays and roof humps stand straight
let HA_AL=null,HA_AL_K=null;
function haAlong(phi,x,y){if(!HA_AL||HA_AL_K!==DIMS){HA_AL_K=DIMS;const T=hRS(),X=new Float32Array(361),Y=new Float32Array(361),S=new Float32Array(361),NX=new Float32Array(361),NY=new Float32Array(361);for(let i=0;i<=360;i++){const a=(i-180)*RAD,R=T.R[i%360];X[i]=H_CC.x+Math.sin(a)*R;Y[i]=H_CC.y+Math.cos(a)*R;S[i]=i?S[i-1]+Math.hypot(X[i]-X[i-1],Y[i]-Y[i-1]):0}
  for(let i=0;i<=360;i++){const a=(i+356)%360,b=(i+4)%360,tx=X[b]-X[a],ty=Y[b]-Y[a],l=Math.hypot(tx,ty)||1;NX[i]=-ty/l;NY[i]=tx/l;if(NX[i]*(X[i]-H_CC.x)+NY[i]*(Y[i]-H_CC.y)<0){NX[i]*=-1;NY[i]*=-1}}
  const sh=S[180];for(let i=0;i<=360;i++)S[i]-=sh;HA_AL={X,Y,S,NX,NY}}
 const A=HA_AL;let p=phi;for(let it=0;it<2;it++){const f=clamp(p+180,0,359.99),i=Math.floor(f),u=f-i,nx=A.NX[i]+(A.NX[i+1]-A.NX[i])*u,ny=A.NY[i]+(A.NY[i+1]-A.NY[i])*u,ex=(A.X[i]+(A.X[i+1]-A.X[i])*u-x),ey=(A.Y[i]+(A.Y[i+1]-A.Y[i])*u-y),e=ex*nx+ey*ny;p=Math.atan2(x+nx*e-H_CC.x,y+ny*e-H_CC.y)/RAD}
 const f=clamp(p+180,0,359.99),i=Math.floor(f);return A.S[i]+(A.S[i+1]-A.S[i])*(f-i)}
// ---- the bowl's outside: basalt with tall timber windows, a pale pier every 40 ft, a tangerine band under the eaves ----
function haFacade(k,T,sF){const SEC=26,m=((sF%SEC)+SEC)%SEC,v=k-1.6,H=T-3,P=m<4.6;
 if(v<1.5)return HA.o1;if(v<2.3)return HA.o2;
 if(P)return m<.8?HA.bH:m>3.7?HA.bJ:HA.pv;// a pale stone pier, lit on its left
 if(v<4)return HA.bJ;// the shade under the eaves
 if(k>T-4.4)return k>T-3.4?HA.bD:HA.bL;
 const fh=(H-5)/Math.max(1,Math.round((H-5)/11)),fl=(((v-4)%fh)+fh)%fh,band=Math.floor((v-4)/fh),bw=(m-4.6)%7.13;
 if(fl>1.6&&fl<fh-1.7&&bw>1.1&&bw<6){if(bw<1.8||bw>5.3||fl<2.3||fl>fh-2.4)return HA.wood;H_EMIS=H_NIGHT;
  if(H_NIGHT)return (vHash(Math.floor(sF/7.13),band)&7)===0?hMul(HA.winN,.4):fl<3.4?HA.winNH:HA.winN;return fl<3.6?HA.win2:HA.win}
 if(fl>fh-.9)return HA.bL;
 const row=Math.floor(fl/2.3),st=vHash(Math.floor((sF+(row&1)*2.2)/4.4),row+band*9);return st%9===0?HA.moss:st%3===0?HA.b3:st%3===1?HA.b1:HA.b2}
// ---- the roofs: a run of rounded thatch humps, netted down with straw rope and hung with stones against the island wind ----
function haRoof(k,Rd,phi,sF,gapSeat){const SEG=58,G=1.8,sm=((sF%SEG)+SEG)%SEG,e=Math.min(sm-G,SEG-G-sm),v=Math.min(k,Rd-k),rad=Math.min(12,Rd*.45);
 const out=e<0||(e<rad&&v<rad&&(rad-e)*(rad-e)+(rad-v)*(rad-v)>rad*rad);
 if(out){if(k>Rd*.62)return HA.b2;return hMul(gapSeat(),k<Rd*.4?.42:.3)}
 const ed=e<rad&&v<rad?rad-Math.hypot(rad-e,rad-v):Math.min(e,v);
 if(ed<.6)return HA.tDD;
 if(ed<1.9)return (((sF+k)%4.6)+4.6)%4.6<2?(ed<1.1?HA.bL:HA.bD):HA.tD;// the weight stones hung along the eaves
 const t=k/Rd,hump=Math.sin(Math.PI*clamp(t,0,1)),u=((sm-G)/(SEG-2*G)-.5)*2;// u runs along the roof, t across it
 let L=.34+.5*hump-.22*Math.pow(Math.abs(u),2.4)+(Math.sin(phi*RAD)*u-0)*.1+((phi<0?t:1-t)-.5)*-.16;
 const rs=((sF%5.8)+5.8)%5.8,rk=((k%5.2)+5.2)%5.2;if(rs<.6||rk<.6)return L>.66?HA.rope:HA.tDD;if((rs>=.6&&rs<1.3)||(rk>=.6&&rk<1.3))L+=.13;// a net of straw rope, the thatch bulging up beside it
 const n=vHash(Math.floor(sF*1.4),Math.floor(k/3));L+=((n&7)-3.5)*.022;
 return L>.9?HA.t4:L>.74?HA.t3:L>.55?HA.t1:L>.38?HA.t2:HA.tD}
// ---- trees from above on a jittered lattice: sets HT to the crown under this point ----
const HT={on:false,l:0,d:0,h:0,x:0,y:0,r:1};
function haCan(wx,wy,cs,r0,sd,jit,per){const i0=Math.floor(wx/cs),j0=Math.floor(wy/cs);let best=-1e9;HT.on=false;
 for(let di=-1;di<=1;di++)for(let dj=-1;dj<=1;dj++){const h=vHash((per?(i0+di+per)%per:i0+di)+sd,(per?(j0+dj+per)%per:j0+dj)+sd*3+77),r=r0*(.82+((h>>>8)&7)*.05),cx=(i0+di+.5)*cs+((h&15)-7.5)*jit,cy=(j0+dj+.5)*cs+(((h>>>4)&15)-7.5)*jit,dx=wx-cx,dy=wy-cy,d2=dx*dx+dy*dy;
  if(d2<r*r){const z=r-Math.sqrt(d2)*.6+((h>>>12)&3)*.4;if(z>best){best=z;HT.on=true;HT.h=h;HT.x=dx;HT.y=dy;HT.r=r}}}
 if(HT.on){HT.l=(HT.x+HT.y)/HT.r;HT.d=Math.hypot(HT.x,HT.y)/HT.r}return HT.on}
// a tangerine tree in the fields: dark leaves, lit upper left, dotted with fruit
function haGyulRaw(wx,wy){if(!haCan(wx,wy,18,8.8,301,.2,HA_TP/18))return 0;const k=vHash(Math.floor(wx/3)+HT.h%997,Math.floor(wy/3));if(k%13===0&&HT.d<.8)return HT.l>.5?2:1;
 return HT.d>.86?3:HT.l<-.55?4:HT.l<-.05?5:HT.l>.6?3:6}
function haForestRaw(wx,wy){if(!haCan(wx,wy,15,8.4,501,.5,HA_TP/15))return 0;const h=(HT.h>>>14)%90;return 1+(HT.d>.88?0:HT.l<-.5?(h%5?2:3):HT.l<.3?(h%7===0?2:1):4)+(HT.l<.15&&HT.d<.8?5:0)+10*(1+Math.floor(h/10))}
// both are painted once into a tile that repeats every 540 px, then read back by position
const HA_TP=540;let HA_TG=null,HA_TF=null;
function haTiles(){const N=HA_TP/2;HA_TG=new Uint8Array(N*N);HA_TF=new Uint8Array(N*N);for(let j=0;j<N;j++)for(let i=0;i<N;i++){HA_TG[j*N+i]=haGyulRaw(i*2+1,j*2+1);HA_TF[j*N+i]=haForestRaw(i*2+1,j*2+1)}}
const haTI=(wx,wy)=>{const N=HA_TP/2,i=((Math.floor(wx/2)%N)+N)%N,j=((Math.floor(wy/2)%N)+N)%N;return j*N+i};
function haGyul(wx,wy){if(!HA_TG)haTiles();const v=HA_TG[haTI(wx,wy)];return v===0?null:v===1?HA.o1:v===2?HA.o2:v===3?HA.l2:v===4?HA.l4:v===5?HA.l3:HA.l1}
function haForest(wx,wy,snow){if(!HA_TF)haTiles();const v=HA_TF[haTI(wx,wy)];if(!v)return HA.fG;const g=Math.floor((v-1)/10)-1,b=(v-1)%10,s=b%5;if(snow>0&&b>=5&&g<snow*9)return s===2||s===3?HA.sn:HA.sn2;return s===0?HA.fG:s===2?HA.f3:s===3?HA.f4:s===1?HA.f2:HA.f1}
// ---- the land: stone-walled fields on a gently warped lattice, each split at random; HP is the one under this point ----
const HP={h:0,e:0,u:0,v:0,w:0,H:0,X:0,Y:0,j:0,k:0};
const haWX=(x,y)=>x+13*Math.sin(y*.017+1)+5*Math.sin(y*.051+x*.013),haWY=(x,y)=>y+11*Math.sin(x*.014+.6)+4*Math.sin(x*.045+2);
const HA_RH=58;
function haPlot(x,y){const X=haWX(x,y),Y=haWY(x,y),j=Math.floor(Y/HA_RH);let v=Y-j*HA_RH;const hr=vHash(j+900,17),w=62+hr%46,off=(hr>>>6)%90,i=Math.floor((X+off)/w);let u=X+off-i*w,h=vHash(i*7+j*31+5000,j*13+i+300),W0=w,H0=HA_RH,X0=i*w-off,Y0=j*HA_RH,sb=0;const sp=h%5;
 if(sp===0){const c=HA_RH*.52;if(v<c)H0=c;else{sb=1;v-=c;Y0+=c;H0=HA_RH-c;h=vHash(h%9973,1)}}else if(sp===1){const c=w*.48;if(u<c)W0=c;else{sb=1;u-=c;X0+=c;W0=w-c;h=vHash(h%9973,2)}}
 HP.h=h;HP.e=Math.min(u,W0-u,v,H0-v);HP.u=u;HP.v=v;HP.w=W0;HP.H=H0;HP.X=X0;HP.Y=Y0;HP.j=j;HP.k=((j+40)*256+i+128)*2+sb;return HP}
const HA_VIL=[[-452,40,120],[-400,-120,105],[438,30,120],[468,190,95],[-505,235,85],[395,-110,90]];
function haKind(h,x,y){// what grows (or stands) in a field, by where it is
 for(const[vx,vy,vr]of HA_VIL)if(Math.hypot(x-vx,y-vy)<vr&&h%10<7)return 'house';
 const k=(h>>>5)%100;if(y>330)return k<50?'gyul':k<66?'pine':k<76?'past':k<86?'can':k<94?'bar':'buck';
 return k<36?'gyul':k<51?'can':k<64?'bar':k<72?'buck':k<80?'fur':k<91?'past':k<95?'glas':'pine'}
let HA_KD=new Map(),HA_KDC=new Map();const HA_LOTS=[[-322,-92],[322,-92]];
function haKindAt(p,x,y){const k=p.k,h=p.h,w=p.w,H=p.H,X=p.X+w/2,Y=p.Y+H/2;let a=x,b=y;for(let q=0;q<6;q++){a+=X-haWX(a,b);b+=Y-haWY(a,b)}
 let kd=haKind(h,a,b);if(kd==='house'&&![[0,0],[.42,.42],[-.42,.42],[.42,-.42],[-.42,-.42],[.42,0],[-.42,0],[0,.42],[0,-.42]].every(([q,r])=>haFree(a+q*w,b+r*H,3)))kd=h&256?'gyul':'can';
 if(b>300&&Math.hypot(a-HA_M.x,b-HA_M.y)<318)kd='pine';else for(const[ox,oy,r]of HA_OR)if(Math.hypot(a-ox,b-oy)<r+34)kd=h&512?'pine':'past';
 HA_KD.set(k,kd);HA_KDC.set(k,[a,b]);return kd}
function haField(x,y,wx,wy){const p=haPlot(x,y);
 if(p.e<1.9){const s=vHash(Math.floor(wx/3.4),Math.floor(wy/3.4));return p.e<.7?(s%3===0?HA.bH:HA.bL):s%5===0?HA.bL:s%3===0?HA.b2:HA.bD}
 const kd=HA_KD.get(p.k)||haKindAt(p,x,y),n=vHash(Math.floor(wx/3),Math.floor(wy/3));
 if(p.e<3)return kd==='house'?HA.yard2:(n&1)?HA.gr2:HA.gr;
 if(kd==='gyul')return haGyul(wx,wy)||(((Math.floor(wy/5))&1)?HA.gr2:hMul(HA.gr2,.88));
 if(kd==='can'){const r=((p.v%3.4)+3.4)%3.4;return r<.7?HA.canG:n%5===0?HA.can2:HA.can}
 if(kd==='bar'){const q=(p.h>>>12)&1?p.u:p.v;return ((q%2.6)+2.6)%2.6<1.1?HA.bar2:n%9===0?HA.gr3:HA.bar}
 if(kd==='buck'){const r=((p.u%3)+3)%3;return r<.8?HA.buck2:n%4===0?HA.buck2:HA.buck}
 if(kd==='fur'){const q=(p.h>>>12)&1?p.u:p.v,r=((q%3)+3)%3;return r<1?HA.fur2:r<2.3?HA.fur:n%6===0?HA.l3:HA.soil}
 if(kd==='pine')return haForest(wx,wy,0);
 if(kd==='glas'){const r=((p.v%9)+9)%9;if(p.e<5||r>7.4)return HA.soil;return r<.8?HA.glass2:((p.u%3)+3)%3<.5?HA.glass2:r<3.5?HA.foam:HA.glass}
 if(kd==='house')return n%7===0?HA.yard2:HA.yard;
 return n%6===0?HA.gr3:n%6===1?HA.gr2:HA.gr}
// ---- hill shading: light from the upper left, cut into a few flat tones with an ordered dither ----
const haTone=(L,wx,wy,n)=>clamp(Math.floor(L*n+(H_DITH[(Math.floor(wy/2)&3)*4+(Math.floor(wx/2)&3)]/16-.5)*.8),0,n-1);
// Hallasan and the small volcanic cones are one height map, cut by running water: thousands of raindrops each carry soil
// downhill, which carves real branching valleys, and the light on every slope comes from the result
const HA_M={x:-14,y:664},HA_OR=[[-392,560,92,1],[404,548,98,1],[-590,440,78,0],[572,392,84,1],[-346,722,60,0],[330,720,62,0],[-560,712,84,1],[545,700,88,0],[-690,590,60,0]];
const HA_D={x0:-740,y0:300,n:372,m:128,c:4};let HA_H=null,HA_L=null,HA_V=null;
function haTerrain(){const{x0,y0,n,m,c}=HA_D,H=new Float32Array(n*m),rr=mulberry32(1950);
 const G=new Float32Array(4096);for(let i=0;i<4096;i++)G[i]=rr()*2-1;
 const no=(x,y)=>{const i=Math.floor(x),j=Math.floor(y),u=x-i,v=y-j,a=u*u*(3-2*u),b=v*v*(3-2*v),g=(p,q)=>G[((q&63)<<6)|(p&63)];return (g(i,j)*(1-a)+g(i+1,j)*a)*(1-b)+(g(i,j+1)*(1-a)+g(i+1,j+1)*a)*b};
 for(let j=0;j<m;j++)for(let i=0;i<n;i++){const x=x0+i*c,y=y0+j*c;let h=0;
  {const wx=x+20*no(x/80+3,y/80),wy=y+20*no(x/80,y/80+9),d=Math.hypot(wx-HA_M.x,(wy-HA_M.y)*1.08);if(d<258){
   // a shield volcano: long ridges running out from the rim, each branching toward its foot
   const t=1-d/258,a=Math.atan2(wx-HA_M.x,wy-HA_M.y),r1=1-Math.abs(Math.sin(a*4.5+1.1*no(d/40,a*2)+.4)),r2=1-Math.abs(Math.sin(a*10+2*no(d/30+8,a*3))),k=Math.sin(Math.PI*Math.min(1,t*1.12));
   h=165*Math.pow(t,1.3)+k*(17*r1+11*r2)+t*(8*no(x/26,y/26)+5*no(x/12,y/12)+2.5*no(x/6,y/6));const cr=25+3*no(x/18+5,y/18);if(d<cr+10)h=Math.min(h,h-40*clamp((cr+4-d)/16,0,1))}}
  for(const[ox,oy,r]of HA_OR){const d=Math.hypot(x+9*no(x/40,y/40)-ox,(y+9*no(x/40+7,y/40)-oy)*1.12);if(d>r)continue;const t=1-d/r,q=r*.3;let k=r*.62*(t*t*(3-2*t))+t*(4*no(x/20,y/20)+2*no(x/9,y/9));if(d<q)k-=r*.3*Math.pow(1-d/q,.8);h=Math.max(h,k)}
  H[j*n+i]=h}
 for(let k=0;k<34000;k++){let x,y;if(k%5){const a=rr()*6.283,d=30+Math.sqrt(rr())*205;x=(HA_M.x+Math.sin(a)*d-x0)/c;y=(HA_M.y+Math.cos(a)*d-y0)/c}else{const o=HA_OR[(k/5|0)%HA_OR.length],a=rr()*6.283,d=o[2]*(.3+rr()*.6);x=(o[0]+Math.sin(a)*d-x0)/c;y=(o[1]+Math.cos(a)*d-y0)/c}
  let dx=0,dy=0,sp=1,w=1,sd=0;for(let st=0;st<34;st++){const i=Math.floor(x),j=Math.floor(y);if(i<1||j<1||i>=n-2||j>=m-2)break;const u=x-i,v=y-j,p=j*n+i,a=H[p],b=H[p+1],e=H[p+n],f=H[p+n+1],gx=(b-a)*(1-v)+(f-e)*v,gy=(e-a)*(1-u)+(f-b)*u,h0=a*(1-u)*(1-v)+b*u*(1-v)+e*(1-u)*v+f*u*v;
   dx=dx*.25-gx*.75;dy=dy*.25-gy*.75;const l=Math.hypot(dx,dy);if(l<1e-4)break;dx/=l;dy/=l;x+=dx;y+=dy;const i2=Math.floor(x),j2=Math.floor(y);if(i2<1||j2<1||i2>=n-2||j2>=m-2)break;const u2=x-i2,v2=y-j2,p2=j2*n+i2,h1=H[p2]*(1-u2)*(1-v2)+H[p2+1]*u2*(1-v2)+H[p2+n]*(1-u2)*v2+H[p2+n+1]*u2*v2,dh=h1-h0;
   const cap=Math.max(-dh,.02)*sp*w*2.2;let q;if(dh>0||sd>cap){q=dh>0?Math.min(dh,sd):(sd-cap)*.3;sd-=q}else{q=-Math.min((cap-sd)*.3,-dh);sd-=q}
   H[p]+=q*(1-u)*(1-v);H[p+1]+=q*u*(1-v);H[p+n]+=q*(1-u)*v;H[p+n+1]+=q*u*v;sp=Math.min(4,Math.sqrt(Math.max(0,sp*sp-dh*1.2)));w*=.965}}
 const blur=A=>{const B=new Float32Array(A);for(let j=1;j<m-1;j++)for(let i=1;i<n-1;i++){const p=j*n+i;B[p]=(A[p]*4+(A[p-1]+A[p+1]+A[p-n]+A[p+n])*2+A[p-n-1]+A[p-n+1]+A[p+n-1]+A[p+n+1])/16}return B};
 HA_H=blur(H);let W2=HA_H;for(let q=0;q<7;q++)W2=blur(W2);HA_L=new Float32Array(n*m);HA_V=new Float32Array(n*m);
 for(let j=1;j<m-1;j++)for(let i=1;i<n-1;i++){const p=j*n+i,gx=(HA_H[p+1]-HA_H[p-1])/(2*c)*1.25,gy=(HA_H[p+n]-HA_H[p-n])/(2*c)*1.25,l=Math.sqrt(gx*gx+gy*gy+1);HA_L[p]=(gx*.58-gy*.58+.58)/l;HA_V[p]=HA_H[p]-W2[p]}}
const haSm=(A,x,y)=>{const{x0,y0,n,m,c}=HA_D,u=clamp((x-x0)/c,1,n-3),v=clamp((y-y0)/c,1,m-3),i=Math.floor(u),j=Math.floor(v),a=u-i,b=v-j,p=j*n+i;return (A[p]*(1-a)+A[p+1]*a)*(1-b)+(A[p+n]*(1-a)+A[p+n+1]*a)*b};
const HA_DK=hRGB('#466236'),HA_SN=['#5a7190','#748cab','#94abc4','#b4c7d9','#d0dde8','#e6edf4','#f5f8fb','#ffffff'].map(hRGB),HA_MD=['#3d5430','#4b6337','#5e7640','#74894a','#8c9d54','#a4b061','#bdc476'].map(hRGB);// snow and alpine meadow, shade to sun
function haHill(x,y,wx,wy){if(!HA_H)haTerrain();const h=haSm(HA_H,x,y);if(h<1.6)return null;const L=haSm(HA_L,x,y),v=haSm(HA_V,x,y),d=Math.hypot(x-HA_M.x,(y-HA_M.y)*1.08);
 if(d<258){
  {const lk=Math.hypot((x-HA_M.x)*.9,(y-HA_M.y)*1.15)+1.6*Math.sin(x*.21+1)+1.3*Math.sin(y*.27);if(lk<18.5)return lk<9?HA.w0:lk<15.5?HA.w1:HA.w2}// the crater lake
  const lit=.55+(L-.58)*.95+v*.022,wob=5*Math.sin(x*.11+Math.sin(y*.07)*2)+4*Math.sin(y*.13+x*.05),sl=86+wob-(L<.5?9:0);// snow lies a little lower on the shaded side
  if(h>sl){const t=haTone(lit,wx,wy,8);if(v<-2.6&&L<.44)return L<.3?HA.rk3:HA.rk2;return HA_SN[t]}
  if(h>sl-24){const n=vHash(Math.floor(wx/4),Math.floor(wy/4)),t=haTone(lit,wx,wy,7);if(h>sl-5&&n%5<2)return HA_SN[Math.min(6,t+1)];if(v<-2.4&&L<.44)return L<.3?HA.rk3:HA.rk2;if(n%4===0&&Math.sin(x*.05)+Math.sin(y*.06+1)>.6)return t>2?HA.az:HA.az2;return HA_MD[t]}
  const f=haForest(wx,wy,clamp((h-sl+34)/20,0,.55));return hMul(f,clamp(.98+(L-.5)*.9+v*.03,.55,1.22))}
 for(const[ox,oy,r,lake]of HA_OR){const dd=Math.hypot(x-ox,(y-oy)*1.12);if(dd>r+6)continue;if(dd>r*.86+5*Math.sin(x*.06+oy)+5*Math.sin(y*.07+ox))return null;if(lake&&dd<r*.1)return HA.w1;
  if(h<r*(.075+.05*Math.sin(x*.045+oy)*Math.sin(y*.05+ox)))return hMul(haForest(wx,wy,0),clamp(.6+L*.7,.62,1.12));
  const n=vHash(Math.floor(wx/3),Math.floor(wy/3)),t=haTone((L-.12)*1.25,wx,wy,6);if(h<r*.2&&n%6===0)return HA.f2;if(dd>r*.27&&dd<r*.31&&L>.4)return HA.sil;if(h>r*.36&&n%6===0&&t>2)return HA.sil;
  return [HA_DK,HA.md4,HA.md3,HA.md2,HA.md1,HA.gr3][t]}
 return null}
// ---- the coast behind home: black columns stepping into the water, a white-sand cove to the right ----
const haS=(v,a,b)=>{const t=clamp((v-a)/(b-a),0,1);return t*t*(3-2*t)};
const haShoreB=x=>-346+258*haS(-x,215,640)+224*haS(x,235,640);const haRoadY=x=>haShoreB(x)+55+7*Math.sin(x*.017)*haS(Math.abs(x),130,280);
function haShore(x){return haShoreB(x)+9*Math.sin(x*.021+.5)+6*Math.sin(x*.055+1)+2.5*Math.sin(x*.14)}
const haBeach=x=>haS(x,318,360)*(1-haS(x,505,550));
function haSea(t,x,y,wx,wy){const b=haS(x,250,440)*(1-haS(x,470,640)),dith=H_DITH[(Math.floor(wy/2)&3)*4+(Math.floor(wx/2)&3)]/16,sw=6*Math.sin(x*.045+Math.sin(y*.03)*1.6)+4*Math.sin(y*.07-x*.02),dp=(t+sw)/(1+b*1.5);
 const fo=((t+3*Math.sin(x*.09)+2*Math.sin(x*.23))%15+15)%15;if(t<3.2+1.6*Math.sin(x*.3)||(t<34&&fo<1.1&&Math.sin(x*.12+t)>-.3))return t<2?HA.foam:HA.foam2;
 const v=y*.8+3.2*Math.sin(x*.06)+2*Math.sin(x*.021+y*.04);if(((v%14)+14)%14<.8&&Math.sin(x*.13+y*.05)>.86)return dp<40?HA.foam2:HA.s4;
 const lv=clamp(Math.floor(dp/13+dith-.2),0,5);return [HA.s5,HA.s4,HA.s3,HA.s2,HA.s1,HA.s0][lv]}
function haRock(x,y,wx,wy,t){// hexagonal basalt columns, their tops at different heights
 const s=9,h3=s*.866,j=Math.floor(wy/h3),off=(j&1)*s/2;let bd=1e9,b2=1e9,bh=0,bx=0,by=0;for(let dj=-1;dj<=1;dj++)for(let di=-1;di<=1;di++){const jj=j+dj,ii=Math.floor((wx+((jj&1)*s/2))/s)+di,cx=(ii+.5)*s-(jj&1)*s/2,cy=(jj+.5)*h3,d=(wx-cx)**2+(wy-cy)**2;if(d<bd){b2=bd;bd=d;bh=vHash(ii+61,jj+19);bx=wx-cx;by=wy-cy}else if(d<b2)b2=d}
 const e=Math.sqrt(b2)-Math.sqrt(bd),lv=(bh%5)+(t<-6?1:0);if(e<1.5)return bx+by>0?HA.bJ:HA.bD;if(t>1&&bh%7<Math.min(6,t*.9))return null;
 if(bx+by<-3.5)return lv>2?HA.bH:HA.bL;return lv>3?HA.bL:lv>1?HA.b3:lv>0?HA.b1:HA.b2}
// ---- inside the ring, past the wall. a: ft beyond the wall's back edge, s: ft along it ----
function haPave(s,a){const row=Math.floor(a/2.6),off=(row&1)*2.4,fu=(((s+off)%4.8)+4.8)%4.8;if((((a%2.6)+2.6)%2.6)<.3||fu<.3)return HA.pvJ;return vHash(Math.floor((s+off)/4.8),row)%3===0?HA.pv2:HA.pv}
function haDeck(s,a,wx,wy,pc){const p=vPerson(wx,wy,pc);if(p)return p;if((((a%1.5)+1.5)%1.5)<.28)return HA.dkJ;return (Math.floor(a/1.5)+Math.floor(s/9))&1?HA.dk:HA.dk2}
const HA_TER={a0:13,h:22.5,n:4};
function haOrch(a,s,wx,wy){// the orchard: four terraces, each behind a dry stone wall, with steps climbing through
 if(a<1.6)return a<.6?HA.bL:HA.wood;
 if(a<HA_TER.a0-2)return haDeck(s,a,wx,wy,17);
 if(a<HA_TER.a0){return a<HA_TER.a0-1.4?HA.dkJ:HA.gr2}
 const t=a-HA_TER.a0,k=Math.floor(t/HA_TER.h),v=t-k*HA_TER.h,sm=((s+k*31)%88+88)%88;
 if(k>=HA_TER.n)return haPave(s,a);
 if(sm<5.4){return v<5?((Math.floor(v/1.1)&1)?HA.pv:HA.pvJ):vHash(Math.floor(wx/3),Math.floor(wy/3))%5===0?HA.pth2:HA.pth}
 if(v<3.6)return v<.5?HA.bJ:haStoneCol(s,v,1.55);
 if(v<4.6)return HA.bH;// the wall's lit top
 if(v<5.6)return HA.bD;
 const n=vHash(Math.floor(wx/3),Math.floor(wy/3)),r=((v-5.6)%8.4+8.4)%8.4;
 if(sm<7.4||sm>86)return n&1?HA.gr2:HA.gr;
 if(r>5.6&&r<7.6)return n%5===0?HA.soil2:HA.soil;return n%7===0?HA.gr3:n&1?HA.gr2:HA.gr}
function haTea(a,s,wx,wy){// tea hedges following the hill: the dark batter's eye in front, brighter rows climbing away
 if(a<9)return vHash(Math.floor(wx/4),Math.floor(wy/4))%4===0?HA.tea1:HA.l2;if(a<11)return haStoneCol(s,a-9,1);
 const v=a+5*Math.sin(s*.03)+2.4*Math.sin(s*.08+1),r=((v%6)+6)%6;if(r<1.3)return HA.teaG;const n=vHash(Math.floor(wx/2),Math.floor(wy/2));return r<2.2?HA.tea1:r<4.4?(n%6===0?HA.tea3:HA.tea2):n%4===0?HA.tea2:HA.tea3}
const HA_POOL={th:16.2,a:27,ru:57,ra:17};
const haPU=th=>(th-HA_POOL.th)*RAD*425;
function haPoolE(u,a){const an=Math.atan2(a-HA_POOL.a,u/3);return 1-Math.hypot(u/HA_POOL.ru,(a-HA_POOL.a)/HA_POOL.ra)*(1+.05*Math.sin(an*3+1)+.04*Math.sin(an*7))}// 0 at the edge, 1 in the middle
function haPool(x,y){if(y<=0)return false;const th=Math.atan2(x,y)/RAD;if(th<7||th>26)return false;const a=Math.hypot(x,y)-fenceDist(th)-hPenOff(th)-H_WALLW;return haPoolE(haPU(th),a)>.04}
const HA_FALL=[[-17,3.4],[9,5.6],[25,2.4]];
const HA_CMAP=()=>HA_CM||(HA_CM=new Map([[MC.sT,HA.b3],[MC.sT2,HA.b1],[MC.sTH,HA.bH],[MC.sF,HA.b2],[MC.sF2,HA.bD],[MC.sS,HA.bJ],[MC.sS2,HA.bJ],[MC.sR,HA.bJ],[MC.sR2,HA.bD],[MC.sAcc,HA.moss]]));let HA_CM=null;
function haSpring(a,s,th,wx,wy){const u=haPU(th),E=haPoolE(u,a),n=vHash(Math.floor(wx/3),Math.floor(wy/3));
 for(const[fu,fw]of HA_FALL){const f=Math.abs(u-fu-(a>60?2.5*Math.sin(a*.13):0));if(a>42&&a<62&&f<fw){return vHash(Math.floor(u*2.2),Math.floor(a/5))%3===0?HA.foam2:f>fw-.6?HA.foam2:HA.foam}
  if(a>=62&&a<98&&f<fw*.8+1.4)return f>fw*.8+.5?HA.bL:(n%6===0?HA.w3:HA.w2);// the stream that feeds it
  if(a>37&&a<=44&&Math.hypot(u-fu,(a-43)*1.6)<fw*1.7)return n%3===0?HA.foam2:HA.foam}
 if(E>0){const dd=E*17;if(dd<1.2)return HA.foam2;const p=dd>2?vPerson(wx,wy,7):null;if(p)return p;const w=Math.sin(u*.25+Math.sin(a*.3)*1.5)+Math.sin(a*.55-u*.08);if(w>1.55)return HA.w3;return dd<3.5?HA.w3:dd<7?HA.w2:(n&1)&&dd<9?HA.w2:dd<14?HA.w1:HA.w0}
 if(E>-.16&&a<43){const bl=haRock(0,0,wx,wy,-9);return bl||HA.b1}// rocks round the pool
 if(a<4)return haDeck(s,a,wx,wy,24);if(a<4.8)return HA.wood;
 if(a>=42&&a<61){const c=mCols(u,a,42,61.6,611,3);return HA_CMAP().get(c)||HA.b2}
 if(a>=61){const q=haForest(wx,wy,0);return q===HA.fG?(n&1?HA.gr2:HA.fG):q}
 return haDeck(u,a,wx,wy,14)}
function haMarket(a,s,wx,wy){if(a<4)return haDeck(s,a,wx,wy,24);if(a<4.8)return HA.wood;const p=vPerson(wx,wy,15);if(p)return p;
 if(a>50&&a<52)return haStoneCol(s,a-50,1);return haPave(s,a)}
function haRingD(x,y){if(!HA_RR||HA_RR_K!==DIMS){bInOL(0,0);HA_RR_K=DIMS;let A=new Float32Array(360);for(let i=0;i<360;i++){let m=0;for(let q=-14;q<=14;q++)m=Math.max(m,B_OR[(i+q+360)%360]*Math.cos(q*RAD*.3));A[i]=m}for(let p=0;p<5;p++){const B=new Float32Array(360);for(let i=0;i<360;i++){let t=0;for(let q=-6;q<=6;q++)t+=A[(i+q+360)%360];B[i]=t/13}A=B}for(let i=0;i<360;i++)A[i]=Math.max(A[i],B_OR[i]);HA_RR=A}
 const phi=Math.atan2(x-H_CC.x,y-H_CC.y)/RAD,f=phi+180,i=Math.floor(f)%360,j=(i+1)%360;return Math.hypot(x-H_CC.x,y-H_CC.y)-(HA_RR[i]+(HA_RR[j]-HA_RR[i])*(f-Math.floor(f)))}
let HA_RR=null,HA_RR_K=null;
function haRing(x,y,wx,wy,d){// the walk, the stone wall and the road that run round the park, and lawn where the building steps in
 if(d<0){const e=mRingD(x,y);if(e<9)return haPave(x,y);return e<10.2?HA.kerb:vHash(Math.floor(wx/3),Math.floor(wy/3))%4===0?HA.gr3:HA.gr}
 if(d<10){const p=vPerson(wx,wy,8);if(p)return p;return haPave(Math.atan2(x-H_CC.x,y-H_CC.y)*400,d)}
 if(d<12.4)return haStoneCol(Math.atan2(x-H_CC.x,y-H_CC.y)*420,d-10,2.2);
 if(d<17)return vHash(Math.floor(wx/3),Math.floor(wy/3))&1?HA.gr2:HA.gr;
 if(d<18)return HA.kerb;if(d<30){if(Math.abs(d-24)<.45&&((Math.atan2(x-H_CC.x,y-H_CC.y)*430%10)+10)%10<5.5)return HA.dash;return vHash(Math.floor(wx/2),Math.floor(wy/2))%9===0?HA.road2:HA.road}
 return d<31?HA.kerb:null}
function haRoads(x,y){// lanes from the ring out to the villages, the mountain and the coast
 let m=1e9,al=0;if(x<-250){const c=Math.abs(y-(66+30*Math.sin(x*.0115)));if(c<m){m=c;al=x}}if(x>250){const c=Math.abs(y-(92+34*Math.sin(x*.0105+2)));if(c<m){m=c;al=x}}
 if(y>470&&Math.abs(x)>60){const c=Math.abs(Math.abs(x)-(206+34*Math.sin(y*.021)));if(c<m){m=c;al=y}}
 const c=Math.abs(y-haRoadY(x));if(c<m){m=c;al=x}
 if(m<5.6)return m>5?HA.kerb:m<.42&&((al%10)+10)%10<5.5?HA.dash:HA.road;return null}
function haLand(x,y,wx,wy){const t=y>60?-999:haShore(x)-y;
 if(t>-20){
  if(haBeach(x+t*.9)>.5){if(t<4){const n=vHash(Math.floor(wx/3),Math.floor(wy/3));const p=t<-3?vPerson(wx,wy,9):null;if(p)return p;return t>1?HA.sand2:n%5===0?HA.sand2:HA.sand}return haSea(t,x,y,wx,wy)}
  if(t<10+4*Math.sin(x*.07)){const c=haRock(x,y,wx,wy,t);if(c)return c}
  if(t>0)return haSea(t,x,y,wx,wy)}
 const d=haRingD(x,y);if(d<31){const c=haRing(x,y,wx,wy,d);if(c){const x2=x-7,y2=y+7;if(bInOL(x2,y2))return hMul(c,.66);return c}}
 const rd=haRoads(x,y);if(rd)return rd;
 if(Math.abs(x)<120&&y<-196&&y>haRoadY(x))return HA.pv;
 if(y>308){const m=haHill(x,y,wx,wy);if(m)return m}
 return haField(x,y,wx,wy)}
let HA_EN=null,HA_EN_K=null;// the angles where the outfield's open stretch begins and ends
function haEnds(){if(HA_EN&&HA_EN_K===DIMS)return HA_EN;HA_EN_K=DIMS;const O=hRS().open;let a=180,b=180;while(a>0&&O[a-1])a--;while(b<359&&O[b+1])b++;return HA_EN=[a-180,b-179]}
function hallaCol(x,y,wx,wy,r,th,ath,q,s,n,fair){
 if(!bInOL(x,y))return haLand(x,y,wx,wy);
 if(!fair||q<0)return y>0?haPave(s,r):HA.pv;
 const a=q-hPenOff(th)-H_WALLW;if(a<0)return null;
 if(a>B_LIM()-7){if(a>B_LIM()-1.6)return HA.bD;const p=vPerson(wx,wy,8);if(p)return p;return haPave(s,a)}
 const phi=Math.atan2(x-H_CC.x,y-H_CC.y)/RAD,E=haEnds(),ed=(phi<0?phi-E[0]:E[1]-phi)*RAD*Math.hypot(x-H_CC.x,y-H_CC.y);if(ed<4)return ed<.8?HA.bJ:ed<3?haStoneCol(a,ed,1.6):HA.bH;// a stone wall closes each end
 const step=(u)=>u<1.1||u>7?haStoneCol(a,u<1.1?u+.5:u-6.5,1.6):((((a%2.2)+2.2)%2.2)<.55?HA.pvJ:HA.pv),W8=8.2/((r||1)*RAD);
 if(th<-9){if(th>-9-W8)return step((-9-th)/W8*8.2);return haOrch(a,s,wx,wy)}
 if(th<6.6)return haTea(a,s,wx,wy);if(th<6.6+W8)return step((th-6.6)/W8*8.2);
 if(th<25.6)return haSpring(a,s,th,wx,wy);if(th<25.6+W8)return step((th-25.6)/W8*8.2);
 return haMarket(a,s,wx,wy)}
// ---- shapes past the wall ----
function haOrange(g,x,y,r,night){mCrown(g,x,y,r,H_TCOL[night?'gyulN':'gyul']);const h=vHash(Math.round(x*7),Math.round(y*5)),n=7+(h&3);for(let k=0;k<n;k++){const a=k*2.4+(h>>>5&7),d=r*(.22+((k*37)%10)/10*.62),X=Math.round(x+Math.cos(a)*d),Y=Math.round(y+Math.sin(a)*d);g.fillStyle=night?'#a8621e':'#e87812';if(r<7.5){g.fillRect(X,Y,1,1);continue}g.fillRect(X,Y,3,3);g.fillStyle=night?'#c87a2a':'#ffa834';g.fillRect(X,Y,2,2)}}
function haPalm(g,x,y,r,night){g.fillStyle='rgba(0,0,0,.24)';g.beginPath();g.ellipse(x+r*.6,y+r*.7,r*.95,r*.7,0,0,7);g.fill();const h=vHash(Math.round(x),Math.round(y));for(let k=0;k<9;k++){const a=k*.698+(h&7)*.1,c=k%3===0?(night?'#24462c':'#5aa552'):k%3===1?(night?'#1a3622':'#3f8a40'):(night?'#162e1c':'#2f7436');g.strokeStyle=c;g.lineWidth=Math.max(1,r*.22);g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+Math.cos(a)*r*.6,y+Math.sin(a)*r*.6-r*.12,x+Math.cos(a)*r,y+Math.sin(a)*r+r*.1);g.stroke()}g.fillStyle=night?'#3a2a1c':'#8a6238';g.fillRect(Math.round(x)-1,Math.round(y)-1,2,2)}
const HA_DOL=['....kkkkk....','..kkLLLLLkk..','.kLLLMMMMMMk.','kLMMMMMMMMMDk','kkkkkkkkkkkkk','..kMMMMMMMk..','.kMWWMMMWWMk.','.kMWkMMMkWMk.','.kMMMLLMMMDk.','.kMMMLLMDMDk.','..kMDDDDDDk..','.kkkMMMMMkkk.','kLMMkkkkkMMDk','kLMMMMMMMMMDk','kLMkkkMMMMMDk','kMMLLLkkkMMDk','kMMMMMLLLMDDk','kMMMMMMMMMDDk','.kMMMMMMMDDk.','.kDDDDDDDDDk.','.kkkkkkkkkkk.'];
function haDol(g,x,y,sc,night){// a stone grandfather, standing on (x,y)
 const w=13*sc,h=21*sc,X=Math.round(x-w/2),Y=Math.round(y-h),pal={k:'#19181b',L:night?'#6a676c':'#8f8b8c',M:night?'#48464a':'#676468',D:night?'#343236':'#48464a',W:night?'#8a868a':'#b4b0ae'};
 g.fillStyle='rgba(0,0,0,.3)';g.beginPath();g.ellipse(x+w*.35,y+1,w*.75,h*.12,0,0,7);g.fill();
 HA_DOL.forEach((r,j)=>{for(let i=0;i<13;i++)if(r[i]!=='.'){g.fillStyle=pal[r[i]];g.fillRect(X+i*sc,Y+j*sc,sc,sc)}})}
function haStall(g,x,y,ang,col){g.save();g.translate(x,y);g.rotate(ang);g.fillStyle='rgba(0,0,0,.3)';g.fillRect(-11,-4,28,17);g.fillStyle='#363538';g.fillRect(-13,-8,27,18);vThatch(g,-15,-11,30,15,false);
 for(let k=0;k<28;k+=4){g.fillStyle=(k/4)&1?'#fff4e0':col;g.fillRect(-14+k,4,4,4)}g.fillStyle='#ffd48a';g.fillRect(-11,8,22,1);g.restore()}
function haSign(g,th,a,w,txt,c1,c2,f){const p=oXY(th,a);g.save();g.translate(p.x,p.y);g.rotate(th*RAD);g.fillStyle='rgba(0,0,0,.35)';g.fillRect(-w/2+2,-5,w,13);g.fillStyle='#4a2e18';g.fillRect(-w/2,-7,w,13);g.fillStyle='#7a4e2a';g.fillRect(-w/2,-7,w,2);g.fillStyle=c1;g.fillRect(-w/2,4,w,2);g.fillStyle=c2;g.font=f||'bold 8px "Pixelify Sans", monospace';g.textAlign='center';g.textBaseline='middle';g.fillText(txt,0,-1,w-6);g.restore()}
function haDecor(g){
 // the orchard's trees, two rows to a terrace, ladders and full crates between them
 for(let k=0;k<HA_TER.n;k++)for(let r=0;r<2;r++){const a=HA_TER.a0+k*HA_TER.h+9.4+r*8.4,R=(fenceDist(25)+H_WALLW+a);for(let s=-325;s<-56;s+=9.6){const th=(s+(r?4.8:0))/R/RAD;if(th>-11.2||th<-45)continue;const S=th*RAD*fenceDist(th),sm=((S+k*31)%88+88)%88;if(sm<9||sm>85)continue;const p=oXY(th,a);if(!mClear(p,13)||a>B_LIM()-13)continue;const h=vHash(Math.round(p.x),Math.round(p.y));
   if(h%13===0){g.save();g.translate(p.x,p.y);g.rotate(th*RAD);for(let q=0;q<3;q++){const X=-9+q*7,Y=(q&1)*3-3;g.fillStyle='rgba(0,0,0,.28)';g.fillRect(X+1,Y+2,6,5);g.fillStyle='#8a5a30';g.fillRect(X,Y,6,5);g.fillStyle='#f28a1e';g.fillRect(X+1,Y+1,4,3);g.fillStyle='#ffb84e';g.fillRect(X+1,Y+1,2,1)}g.restore();continue}
   haOrange(g,p.x+(h&3)-1.5,p.y+((h>>>3)&3)-1.5,10.5+((h>>>6)&1),false)}}
 {const p=oXY(-19.6,58);if(mClear(p,20)){g.save();g.translate(p.x,p.y);g.rotate(-19.6*RAD);g.fillStyle='#363538';g.fillRect(-20,-12,42,26);vThatch(g,-22,-15,44,24,false);g.restore()}}// the pickers' hut
 haSign(g,-24,6.2,92,'귤밭 ORCHARD TERRACES','#f28a1e','#ffe2b0');
 // the spring: green round the top of the falls, tangerine floats on the pool
 for(const[u,a,r]of[[-46,66,12],[-34,74,13],[-2,68,11],[36,66,13],[48,76,12],[-52,82,12],[17,80,12],[-24,88,11],[42,90,12],[1,90,11]]){const p=oXY(HA_POOL.th+u/425/RAD,a);if(mClear(p,14))mCrown(g,p.x,p.y,r,H_TCOL.green)}
 for(const[u,a]of[[-38,25],[-22,18],[-4,29],[17,20],[34,27],[44,22]]){const p=oXY(HA_POOL.th+u/425/RAD,a),x=p.x,y=p.y;g.fillStyle='rgba(6,60,74,.4)';g.beginPath();g.arc(x+2,y+3,6,0,7);g.fill();g.fillStyle='#f28a1e';g.beginPath();g.arc(x,y,6,0,7);g.fill();g.fillStyle='#ffb84e';g.beginPath();g.arc(x-1,y-1,4,0,7);g.fill();g.strokeStyle='#ffe2b0';g.lineWidth=1;for(let q=0;q<4;q++){const an=q*.785;g.beginPath();g.moveTo(x-Math.cos(an)*4,y-Math.sin(an)*4);g.lineTo(x+Math.cos(an)*4,y+Math.sin(an)*4);g.stroke()}g.fillStyle='#2f7a3a';g.fillRect(x-1,y-1,3,2)}
 for(let th=9;th<25;th+=2.3){const p=oXY(th,8.2);if(mClear(p,9))hParasol(g,p.x,p.y,(Math.round(th)&1)?HA_P:HA_P+1,.55)}
 haSign(g,16.2,2.4,78,'용천수 SPRING POOL','#1f9fb0','#d8fbf6');
 // the market: two rows of thatched stalls, tables between, a long hall behind
 const SC=['#f28a1e','#2f7a3a','#d8342f','#1f9fb0'];let q=0;for(const a of[14,34])for(let th=28.2;th<44;th+=3.5,q++){const p=oXY(th+(a>20?.6:0),a);if(mClear(p,13))haStall(g,p.x,p.y,th*RAD,SC[q&3])}
 for(let th=27.8;th<44;th+=1.75){const p=oXY(th,24);if(mClear(p,7))hParasol(g,p.x,p.y,(Math.round(th/2)&1)?HA_P:HA_P+1,.5)}
 for(const th of[30.2,37.6]){const p=oXY(th,66);if(!mClear(p,25))continue;g.save();g.translate(p.x,p.y);g.rotate(th*RAD);g.fillStyle='rgba(0,0,0,.3)';g.fillRect(-28,-12,68,38);g.fillStyle='#363538';g.fillRect(-32,-16,64,36);vThatch(g,-35,-20,70,34,false);g.fillStyle='#ffd48a';for(let k=-26;k<26;k+=9)g.fillRect(k,15,5,3);g.restore()}
 for(let th=27.8;th<44;th+=1.9)for(const a of[86,97]){const p=oXY(th+(a>90?.9:0),a);if(mClear(p,9))haOrange(g,p.x,p.y,9,false)}
 // stone grandfathers at both ends of the outfield
 for(const sd of[-1,1]){const p=oXY(sd*44.4,-1);haDol(g,p.x+sd*4,p.y+8,2,false)}}
// ---- the neighbourhood layer (half resolution): farmhouses, ponies, boats, the lighthouse, wind turbines, the front gate ----
function haPlots(){const out=[],seen=new Set();for(let y=-330;y<800;y+=14)for(let x=-660;x<660;x+=14){const p=haPlot(x,y);if(seen.has(p.k))continue;seen.add(p.k);const kd=HA_KD.get(p.k)||haKindAt(p,x,y),c=HA_KDC.get(p.k);out.push({x:c[0],y:c[1],w:p.w,H:p.H,h:p.h,kd})}return out}
function haFree(x,y,pad){if(y<haRoadY(x)+7+pad)return false;if(haRingD(x,y)<31+pad||bInOL(x,y))return false;if(Math.abs(x)<132+pad&&y<-190)return false;for(const[lx,ly]of HA_LOTS)if(Math.abs(x-lx)<34+pad&&Math.abs(y-ly)<28+pad)return false;for(const[dx,dy]of[[0,0],[pad,0],[-pad,0],[0,pad],[0,-pad]])if(haRoads(x+dx,y+dy))return false;
 if(y>300){if(Math.hypot(x-HA_M.x,(y-HA_M.y)*1.08)<258+pad)return false;for(const[ox,oy,r]of HA_OR)if(Math.hypot(x-ox,(y-oy)*1.12)<r+pad)return false}return true}
function haTurbine(g,x,y,sc,rot){g.fillStyle='rgba(0,0,0,.22)';g.beginPath();g.moveTo(x-1,y);g.lineTo(x+1,y);g.lineTo(x+24*sc,y+13*sc);g.lineTo(x+22*sc,y+14*sc);g.fill();const ty=y-34*sc;g.fillStyle='#d3d8dc';g.fillRect(Math.round(x-1.5*sc),ty,Math.max(2,3*sc),34*sc);g.fillStyle='#f4f7f9';g.fillRect(Math.round(x-1.5*sc),ty,Math.max(1,1.5*sc),34*sc);
 for(let k=0;k<3;k++){const a=rot+k*2.094;g.strokeStyle='#f7f9fb';g.lineWidth=Math.max(1,2.2*sc);g.beginPath();g.moveTo(x,ty);g.lineTo(x+Math.cos(a)*17*sc,ty+Math.sin(a)*17*sc);g.stroke();g.strokeStyle='#f28a1e';g.beginPath();g.moveTo(x+Math.cos(a)*14*sc,ty+Math.sin(a)*14*sc);g.lineTo(x+Math.cos(a)*17*sc,ty+Math.sin(a)*17*sc);g.stroke()}g.fillStyle='#8a9298';g.fillRect(Math.round(x-1),Math.round(ty-1),3,3)}
const HA_TURB=[-300,-352,-560,-606,568,612];
function drawHalla(g,k,night,CW,CH,cx,cy,OL,e){const P=(xf,yf)=>({x:cx(HX+xf/FT),y:cy(HY-yf/FT)}),R=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))},N=(d,n)=>night?n:d,rr=mulberry32(6464);
 // farmhouses in the walled yards, greenhouses' doors, ponies in the pastures
 for(const q of haPlots()){if(q.kd==='past'&&!haFree(q.x,q.y,Math.min(q.w,q.H)*.36))continue;const p=P(q.x,q.y),w=q.w/FT/2,h=q.H/FT/2;
  if(q.kd==='house'){const tile=q.h%3===0,W0=Math.min(34,w*.5),H0=Math.min(17,h*.42),f=tile?vTile:(a,b,c,d,e2,n)=>vThatch(a,b,c,d,e2,n);f(g,Math.round(p.x-w*.3),Math.round(p.y-h*.34),W0,H0,night);if(w>42)f(g,Math.round(p.x+w*.12),Math.round(p.y+h*.02),W0*.62,H0*.8,night);
   if(night){R(p.x-w*.3+4,p.y-h*.34+H0,4,2,'#ffc46a');R(p.x-w*.3+12,p.y-h*.34+H0,4,2,'#ffc46a')}vJars(g,Math.round(p.x-w*.3),Math.round(p.y+h*.16),3,night);haOrange(g,p.x-w*.02,p.y+h*.26,4.5,night);if(q.h&64)haOrange(g,p.x+w*.3,p.y-h*.26,4.5,night)}
  else if(q.kd==='past')for(let i=0;i<3;i++){const x=p.x+(rr()-.5)*w*.6,y=p.y+(rr()-.5)*h*.5,c=N(['#7a4a28','#5a3620','#c9a27a','#e8dcc8'][Math.floor(rr()*4)],'#3a2a20');R(x+1,y+3,6,1,'rgba(0,0,0,.3)');R(x,y,6,2,c);R(x+5,y-2,2,3,c);R(x+6,y-1,2,1,c);R(x,y+2,1,2,c);R(x+4,y+2,1,2,c);R(x-1,y,1,2,'#2a1d14')}}
 // palms along the coast road and round the park's walk
 for(let x=-640;x<645;x+=15){const p=P(x,haRoadY(x)+9.5);haPalm(g,p.x,p.y,6,night)}
 haRingD(0,0);for(let i=0;i<360;i+=4){const a=(i-180)*RAD,R1=HA_RR[i]+14.7,x=H_CC.x+Math.sin(a)*R1,y=H_CC.y+Math.cos(a)*R1;if(y<-190&&Math.abs(x)<125)continue;const p=P(x,y);haPalm(g,p.x,p.y,6.5,night);if(HA_RR[i]-B_OR[i]>26){const m=(HA_RR[i]+B_OR[i])/2+4,q=P(H_CC.x+Math.sin(a)*m,H_CC.y+Math.cos(a)*m);haOrange(g,q.x,q.y,5.5,night)}}
 // cars on the ring and the coast road
 for(let i=0;i<34;i++){const x=-600+rr()*1200,c=['#c94a3a','#f4f1e8','#f28a1e','#2a3a5a','#9aa3ad'][i%5];const p=P(x,haRoadY(x)+(i&1?2.4:-2.4));R(p.x+1,p.y+1,5,3,'rgba(0,0,0,.3)');R(p.x,p.y,5,3,N(c,'#3a3a40'));R(p.x+1,p.y,2,3,N('#2c3436','#1a1c20'));if(night){R(p.x+(i&1?5:-1),p.y,1,1,'#ffe9a8')}}
 // two parking lots, walled
 for(const sd of[-1,1]){const c=P(HA_LOTS[sd<0?0:1][0],HA_LOTS[0][1]),w=78,h=62,x=c.x-w/2,y=c.y-h/2;R(x-2,y-2,w+4,h+4,N('#363538','#1c1b1e'));R(x,y,w,h,N('#6b6d70','#2a2c30'));for(let r=0;r<4;r++)for(let i=0;i<14;i++){R(x+3+i*5.3,y+4+r*15,1,9,N('#d8d4c8','#4a4c50'));if(rr()<.72)R(x+4+i*5.3,y+5+r*15,4,7,N(['#c94a3a','#f4f1e8','#f28a1e','#2a3a5a','#9aa3ad','#2f7a3a'][Math.floor(rr()*6)],'#34363c'))}}
 // the sea: fishing boats, haenyeo with their orange floats, the cove's umbrellas
 for(const[x,o,c]of[[-520,70,'#2f6fd0'],[-430,96,'#d8342f'],[-250,30,'#2f7a3a'],[250,34,'#2f6fd0'],[410,120,'#d8342f'],[560,90,'#f28a1e'],[-610,130,'#f4f1e8']]){const p=P(x,haShore(x)-o);if(p.y>CH-6)continue;R(p.x+2,p.y+5,17,3,'rgba(4,30,50,.35)');R(p.x,p.y+2,18,4,N('#f4f1e8','#5a5c64'));R(p.x+1,p.y+5,16,2,N(c,'#3a3c44'));R(p.x+4,p.y-2,7,4,N('#fffaf0','#6a6c74'));R(p.x+5,p.y-1,5,2,night?'#ffd48a':'#2c4a5a');R(p.x+13,p.y-6,1,8,N('#5a4030','#2a2420'));R(p.x+19,p.y+3,5,1,N('#c4f0ec','#4a6a7a'));for(let q=0;q<3;q++)if(night)R(p.x+3+q*5,p.y-3,1,1,'#fff0c0')}
 for(let i=0;i<22;i++){const x=(i<13?-560+rr()*330:180+rr()*150),o=14+rr()*26,p=P(x,haShore(x)-o);if(p.y>CH-4)continue;R(p.x,p.y,3,3,N('#f28a1e','#8a5a2a'));R(p.x,p.y,2,1,N('#ffc060','#a87038'));if(i%3)R(p.x+5,p.y+1,2,2,'#1b1f24');if(i%3)R(p.x+4,p.y,4,1,N('#c4f0ec','#4a6a7a'))}
 for(let i=0;i<15;i++){const x=336+i*12.4,p=P(x,haShore(x)+6+(i%3)*5);g.save();g.translate(p.x,p.y);g.scale(.5,.5);hParasol(g,0,0,i&1?HA_P:HA_P+1,.8);g.restore()}
 // the lighthouse on its breakwater
 {const bx=-268,p0=P(bx,haShore(bx)+2),p1=P(bx+46,haShore(bx)-40);for(let q=0;q<=1;q+=.03){R(lerp(p0.x,p1.x,q)-4,lerp(p0.y,p1.y,q)-3,9,7,N('#8d8a86','#3a3a3e'))}for(let q=0;q<=1;q+=.03)R(lerp(p0.x,p1.x,q)-2,lerp(p0.y,p1.y,q)-2,5,4,N('#b8b2a6','#4a4a4e'));const x=p1.x,y=Math.min(CH-6,p1.y);R(x-6,y-1,13,5,N('#6a676c','#2c2b2e'));for(let q=0;q<5;q++)R(x-4+q*.3,y-6-q*5,9-q*.6,5,q&1?N('#fffaf0','#8a868a'):'#f28a1e');R(x-4,y-28,9,2,'#2c2b2e');R(x-2,y-33,5,5,night?'#fff0b8':'#9fe0e6');R(x-3,y-35,7,2,'#2f7a3a')}
 for(const x of HA_TURB){const p=P(x,haRoadY(x)+(x%3?22:30));haTurbine(g,p.x,p.y,1,(x*7%6)/2)}
 haFront(g,k,night,cx(HX),OL.reduce((m,q)=>q.y>m.y?q:m,OL[0]).y,R,N,cy(HY-(haRoadY(0)+6.4)/FT))}
// ---- the front: a basalt hall under a sweeping thatch roof, a giant tangerine over the doors, stone grandfathers, and the
// island's three-pole gate (jeongnang) at the head of a plaza set with a spiral of tangerine tile ----
function haFront(g,k,night,gx0,gy0,R,N,yb0){const gx=Math.round(gx0),gy=Math.round(gy0),PH=Math.round(yb0)-gy;
 const stone=(x0,y0,w,h,f)=>{for(let y=0;y<h;y+=4)for(let x=0;x<w;x+=6){const row=y>>2,o=(row&1)*3,q=vHash(((x+o)/6|0)+x0,row+40),c=q%9===0?'#4d6a3a':q%4===0?'#565459':q%4===1?'#38373a':'#454347',X=Math.max(0,x-o),W2=Math.min(6,w-X)-(x-o<0?0:0);if(W2<=0)continue;R(x0+X,y0+y,W2,Math.min(4,h-y),night?shade(c,-.4):f?shade(c,f):c);R(x0+X,y0+y,W2,.5,night?'#3a393d':'#7a777c');R(x0+X,y0+y,.6,Math.min(4,h-y),'#1c1b1e')}};
 // the plaza
 g.save();g.beginPath();g.moveTo(gx-150,gy-10);g.lineTo(gx+150,gy-10);g.lineTo(gx+172,gy+PH);g.lineTo(gx-172,gy+PH);g.closePath();g.fillStyle=N('#9a9691','#36353a');g.fill();g.clip();
 for(let y=gy-10,r=0;y<gy+PH;y+=6,r++){R(gx-180,y,360,.7,N('#7f7b77','#2a292d'));for(let x=gx-180+(r&1)*6;x<gx+180;x+=12)R(x,y,.7,6,N('#7f7b77','#2a292d'))}
 for(const sd of[-1,1])for(let r=0;r<2;r++)for(let u=20;u+44<PH-14;u+=52){const bx=gx+sd*(74+r*46),by=gy+u;R(bx-15,by-2,30,44,N('#363538','#1c1b1e'));R(bx-13,by,26,40,N('#7fae34','#2c3a1c'));for(let y=0;y<40;y+=2)for(let x=0;x<26;x+=2)if(vHash(bx+x,by+y)%3)R(bx-13+x,by+y,2,2,N(vHash(x,y)%4?'#f6cf2e':'#e6b91e','#6a5a20'))}// canola beds
 R(gx-26,gy,52,PH,N('#c9b58e','#48433a'));for(let y=gy+4;y<gy+PH;y+=7)R(gx-26,y,52,.7,N('#ad986f','#38342c'));
 {const fx=gx,fy=gy+Math.round(PH*.5)+2;for(let q=0;q<150;q++){const a=q*.22,r=2+q*.13;R(fx+Math.cos(a)*r-1,fy+Math.sin(a)*r*.9-1,3,2.4,N(q%9<5?'#f28a1e':'#ffb84e',q%9<5?'#7a4a18':'#8a5a24'))}g.fillStyle=N('#2f7a3a','#1e3a26');g.beginPath();g.ellipse(fx+4,fy-2,6,2.6,-.6,0,7);g.fill();R(fx-1,fy-1,3,3,'#4a2e18')}
 g.restore();
 const FY=gy+8,W2=70,FH=30,RT=FY-FH-34;
 // wings of the hall following the bowl round: small thatched bays
 for(const sd of[-1,1])for(let i=0;i<3;i++){const w=30,x=sd<0?gx-W2-16-(i+1)*(w+2):gx+W2+16+i*(w+2),y=FY-24-i*7-i*i*2;R(x+5,y+6,w,27,'rgba(0,0,0,.3)');stone(x,y,w,24);for(let q=5;q<w-6;q+=9){R(x+q,y+7,6,10,'#7a4e2a');R(x+q+1,y+8,4,8,night?'#ffc46a':'#2c3436')}vThatch(g,x-3,y-15,w+6,20,night)}
 // the hall
 R(gx-W2-6,FY-FH+6,W2*2+22,FH+2,'rgba(0,0,0,.3)');stone(gx-W2,FY-FH,W2*2,FH);
 for(let i=0;i<7;i++){const x=gx-57+i*17;if(i===3)continue;R(x,FY-20,12,20,'#5c3a20');R(x+1,FY-19,10,19,night?'#ffc46a':'#2c3436');R(x+5.5,FY-19,1,19,'#5c3a20');R(x+1,FY-11,10,1,'#5c3a20');if(night)R(x+1,FY-19,10,2,'#ffe6a4');else R(x+1,FY-19,10,3,'#4a5c5e')}
 R(gx-10,FY-22,20,22,'#4a2e18');R(gx-8,FY-20,16,20,night?'#ffd48a':'#3c4a4c');R(gx-.5,FY-20,1,20,'#4a2e18');
 // the big thatch roof: a rounded hump, netted, hung with stones
 {const x0=gx-W2-12,y0=RT,w=W2*2+24,h=40;g.save();g.beginPath();g.moveTo(x0,y0+h-3);g.quadraticCurveTo(x0+2,y0+7,x0+34,y0+2);g.quadraticCurveTo(gx,y0-7,x0+w-34,y0+2);g.quadraticCurveTo(x0+w-2,y0+7,x0+w,y0+h-3);g.quadraticCurveTo(gx,y0+h+5,x0,y0+h-3);g.closePath();g.fillStyle='#6d5429';g.fill();g.clip();
  for(let y=-8;y<h+6;y++){const t=y/h,c=t<.08?'#f0dda6':t<.3?'#e2c884':t<.58?'#caa65a':t<.8?'#b8934a':'#94743c';R(x0,y0+y,w,1,night?shade(c,-.5):c)}
  for(let i=0;i<420;i++){const q=vHash(i,808),x=x0+q%w,y=y0-6+((q>>>9)%(h+8));R(x,y,1,3,night?'rgba(0,0,0,.2)':(q&1024)?'rgba(255,240,200,.35)':'rgba(90,66,28,.28)')}
  for(let x=x0+4;x<x0+w;x+=8)R(x,y0-8,1,h+14,night?'#2e2614':'rgba(96,72,32,.8)');for(let y=y0+3;y<y0+h;y+=7)R(x0,y,w,1,night?'#2e2614':'rgba(96,72,32,.8)');g.restore();
  for(let x=x0+6;x<x0+w-4;x+=8){const yy=y0+h-1+4*Math.sin((x-x0)/w*Math.PI)*.8;R(x-1,yy,4,3,'#2c2b2e');R(x-1,yy,3,1,'#7a777c')}}
 // the sign under the eaves
 R(gx-54,FY-FH-1,108,12,'#3a2412');R(gx-54,FY-FH-1,108,1,'#a8743f');R(gx-54,FY-FH+10,108,1,'#f28a1e');g.textAlign='center';g.textBaseline='middle';g.fillStyle=night?'#ffd890':'#ffe9c8';g.font='bold 10px "Pixelify Sans", monospace';g.fillText('HALLA FIELD',gx,FY-FH+5.5);
 // the tangerine
 {const x=gx,y=RT-2,r=19;g.fillStyle='rgba(60,40,10,.35)';g.beginPath();g.ellipse(x+5,y+15,20,8,0,0,7);g.fill();for(const[dr,c,ox]of[[0,'#c8620e',0],[-1.6,'#f28a1e',-.8],[-6,'#ffa534',-3.4],[-12,'#ffc468',-6]]){g.fillStyle=night?shade(c,-.28):c;g.beginPath();g.arc(x+ox,y+ox,r+dr,0,7);g.fill()}
  for(let i=0;i<26;i++){const q=vHash(i,515),a=q%628/100,d=(q>>>10)%16;R(x+Math.cos(a)*d,y+Math.sin(a)*d,1,1,'rgba(190,90,10,.5)')}
  R(x-1,y-r-4,3,6,'#5c3a20');for(const[ox,rt,c]of[[9,-.45,'#2f7a3a'],[-8,.5,'#43994a']]){g.save();g.translate(x+ox,y-r-2);g.rotate(rt);g.fillStyle=night?shade(c,-.35):c;g.beginPath();g.ellipse(0,0,9,4,0,0,7);g.fill();R(-8,-.4,16,.8,night?'#24462c':'#8ccb74');g.restore()}}
 for(const sd of[-1,1]){haDol(g,gx+sd*34,FY+20,1.5,night);haDol(g,gx+sd*150,gy+PH-6,1.5,night)}
 // the three-pole gate at the head of the walk
 {const y=gy+PH-7;for(const sd of[-1,1]){R(gx+sd*31-4,y-13,9,16,'#19181b');R(gx+sd*31-3,y-12,7,14,N('#565459','#38373a'));R(gx+sd*31-3,y-12,7,2,N('#8f8b8c','#565459'));for(let q=0;q<3;q++)R(gx+sd*31-1,y-9+q*4,3,2,'#19181b')}for(let q=0;q<3;q++){R(gx-28,y-8+q*4,q===1?26:57,2,N('#a8743f','#5c4028'));R(gx-28,y-8+q*4,q===1?26:57,.7,N('#d8a56a','#7a5838'))}}
 for(const sd of[-1,1])for(let i=0;i<4;i++){const x=gx+sd*42,y=gy+30+i*15;R(x,y-7,1.4,8,'#2c2b2e');R(x-1.5,y-10,4,4,night?'#ffe6a4':'#f4e6c0')}
 for(const sd of[-1,1])for(let i=0;i<3;i++)haPalm(g,gx+sd*(50+i*48),gy+PH-9,8,night);
 const pc=['#f28a1e','#2f7a3a','#fff4e0','#d8342f','#3a6ab0','#1b1f24'];for(let i=0;i<54;i++){const h=vHash(i,1909),px=gx-110+(h%220),py=FY+8+((h>>>8)%(PH-14));if(Math.abs(px-gx)>30&&((h>>>4)&1))continue;R(px,py,1,2,N(pc[h%6],shade(pc[h%6],-.4)));R(px,py-1,1,1,night?'#6a5040':'#e8c8a8')}}
// ---- moving parts, over the finished frame: the falls, glints on the pool; at night lamps along the terraces and the market ----
let HA_NL=null,HA_NL_K='';
function drawHallaLights(c,vx0,vy0,scale,now){if(!ST||ST.bowl!=='halla'||S.phase==='title')return;
 c.save();c.setTransform(scale,0,0,scale,-vx0*scale,-vy0*scale);const night=!!S.night,cw=c.canvas.width/scale,ch=c.canvas.height/scale,seen=(x,y,r)=>x>vx0-r&&x<vx0+cw+r&&y>vy0-r&&y<vy0+ch+r;
 const pc=oXY(HA_POOL.th,35);if(seen(pc.x,pc.y,190)){const W1=night?'#b8d4e0':'#ffffff',W3=night?'#7fa8b8':'#c8f2ee';
  for(const[fu,fw]of HA_FALL){const th=HA_POOL.th+fu/425/RAD,A=oXY(th,61),B=oXY(th,42),n=Math.round(fw*3);for(let i=0;i<n;i++){const t=((now/620+i*.37)%1),o=(i/(n-1)-.5)*fw*2/FT*.9;c.fillStyle=i&1?W1:W3;c.fillRect(Math.round(lerp(A.x,B.x,t)+o*Math.cos(th*RAD)),Math.round(lerp(A.y,B.y,t)+o*Math.sin(th*RAD)),2,6)}
   for(let i=0;i<4;i++){const t=(now/900+i/4)%1;c.globalAlpha=(1-t)*.8;c.fillStyle=W1;const r=3+t*fw*4;c.fillRect(Math.round(B.x-r),Math.round(B.y+2+t*8),3,2);c.fillRect(Math.round(B.x+r),Math.round(B.y+3+t*8),3,2)}c.globalAlpha=1}
  for(let i=0;i<16;i++){const h=vHash(i,707),ph=(now/1400+(h%100)/100)%1;if(ph>.45)continue;const p=oXY(HA_POOL.th+((h>>>7)%96-48)/425/RAD,16+((h>>>14)%20));c.globalAlpha=Math.sin(ph/.45*Math.PI)*.8;c.fillStyle=W1;c.fillRect(p.x,p.y,5,1);c.globalAlpha=1}}
 if(night){const key=DIMS.join(',');if(!HA_NL||HA_NL_K!==key){HA_NL_K=key;const pts=[];for(let th=-45;th<=45;th+=1)pts.push(oXY(th,0));const x0=Math.min(...pts.map(p=>p.x))-320,y0=Math.min(...pts.map(p=>p.y))-330,x1=Math.max(...pts.map(p=>p.x))+320,y1=Math.max(...pts.map(p=>p.y))+80,cv=document.createElement('canvas'),S2=.5;cv.width=Math.ceil((x1-x0)*S2);cv.height=Math.ceil((y1-y0)*S2);const g=cv.getContext('2d');g.scale(S2,S2);g.translate(-x0,-y0);
   const glow=(p,r,col,a)=>{const gr=g.createRadialGradient(p.x,p.y,0,p.x,p.y,r);gr.addColorStop(0,`rgba(${col},${a})`);gr.addColorStop(1,`rgba(${col},0)`);g.fillStyle=gr;g.fillRect(p.x-r,p.y-r,r*2,r*2)},dot=p=>{g.fillStyle='rgba(255,236,180,.95)';g.fillRect(p.x-1,p.y-1,3,3)};
   for(let k=0;k<HA_TER.n;k++)for(let th=-43;th<-10;th+=3.1){const p=oXY(th+(k&1)*1.5,HA_TER.a0+k*HA_TER.h+4.8);if(!mClear(p,8))continue;glow(p,20,'255,186,92',.2);dot(p)}
   for(let th=-43;th<-10;th+=2.6){const p=oXY(th,7);glow(p,14,'255,196,104',.14)}
   for(let u=-52;u<=52;u+=8){const p=oXY(HA_POOL.th+u/425/RAD,27);glow(p,40,'40,190,206',.055)}for(const[fu,fw]of HA_FALL){const p=oXY(HA_POOL.th+fu/425/RAD,46);glow(p,22+fw*3,'140,225,240',.13)}
   for(const a of[8,19,28,40,48])for(let th=27.4;th<44;th+=1.25){const p=oXY(th,a);if(!mClear(p,6))continue;glow(p,12,'255,192,96',.22);dot(p)}
   HA_NL={cv,x0,y0,x1,y1}}
  const L=HA_NL;c.globalCompositeOperation='lighter';c.drawImage(L.cv,L.x0,L.y0,L.x1-L.x0,L.y1-L.y0)}
 c.restore()}
// ---- the board (K units): between two basalt towers with thatched caps, a tangerine resting on top, turbines turning on the tea hill behind ----
function haMill(g,x,yb,rot,night){// a slim white turbine: tapered mast, a small hub, three tapered blades with tangerine tips
 const h=84,ty=yb-h,c1=night?'#aeb8c8':'#f4f7f9',c2=night?'#7d879a':'#c3cbd1',c3=night?'#c0701c':'#f28a1e'; const poly=(p,c)=>{g.fillStyle=c;g.beginPath();p.forEach(([a,b],i)=>g[i?'lineTo':'moveTo'](a,b));g.closePath();g.fill()};poly([[x-2.6,yb],[x+2.6,yb],[x+1.2,ty],[x-1.2,ty]],c2);poly([[x-2.6,yb],[x,yb],[x,ty],[x-1.2,ty]],c1);
 for(let k=0;k<3;k++){const a=rot+k*2.0944,c=Math.cos(a),s=Math.sin(a),P=(u,v)=>[x+c*u-s*v,ty+s*u+c*v];poly([P(2,-1.1),P(9,-2.6),P(48,-.5),P(48,.5),P(2,1.1)],c1);poly([P(2,0),P(48,0),P(48,.5),P(2,1.1)],c2);poly([P(39,-1),P(48,-.5),P(48,.5),P(39,.65)],c3)}
 g.fillStyle=c2;g.beginPath();g.arc(x,ty,2.8,0,7);g.fill();g.fillStyle=c1;g.beginPath();g.arc(x-.5,ty-.5,1.7,0,7);g.fill()}
function drawJumboHalla(g,now){const cx=HX/K,x0=cx-95,y0=-18,w=190,h=66,night=!!S.night,fy=(HY-fenceDist(0)/FT)/K,yb=fy-6,ex=12,TW=30,lp=x0-36,rp=x0+w+6,tl=lp-TW-4,tr=rp+34,top=y0-30;
 const spin=now/(S.cheerUntil&&now<S.cheerUntil?260:900);for(const[x,o]of[[cx-104,0],[cx+104,1]])haMill(g,x,top+14,spin+o,night);
 g.fillStyle='rgba(0,0,0,.28)';g.fillRect(tl+10,yb-2,tr+TW-tl,12);g.fillStyle='#19181b';g.fillRect(lp-2,y0-6,rp+30-lp+4,h+ex+16);
 const tower=x=>g.drawImage(jCache('hallaTower'+x+'_'+(night?1:0),x-8,top-22,TW+16,yb-top+26,gg=>{const P=(xx,yy,ww,hh,c)=>{gg.fillStyle=c;gg.fillRect(xx,yy,ww,hh)};
   P(x,top,TW,yb-top,'#1c1b1e');for(let y=top,row=0;y<yb;y+=4,row++)for(let xx=-(row&1)*3;xx<TW;xx+=6){const q=vHash(xx+60+Math.round(x),row),c=q%11===0?'#4d6a3a':q%4===0?'#5e5b61':q%4===1?'#3c3b3f':'#4a484c',X=Math.max(0,xx),W3=Math.min(TW,xx+5.4)-X;if(W3<=0)continue;P(x+X,y,W3,3.4,night?shade(c,-.35):c);P(x+X,y,W3,.7,night?'#5a575c':'#8a868a')}
   P(x+TW-5,top,5,yb-top,'rgba(0,0,0,.34)');P(x,top+9,TW,3,'#f28a1e');P(x,top+9,TW,1,'#ffb84e');P(x-3,yb-4,TW+6,4,night?'#3a393d':'#6a676c');
   gg.save();gg.translate(x-6,top-17);vThatch(gg,0,0,TW+12,22,night);gg.restore()}),x-8,top-22,TW+16,yb-top+26);
 tower(tl);tower(tr);drawJumbo0(g,now,true);
 // the beam across the top: HALLA FIELD burned into old timber
 const lx=tl+TW,lw=tr-lx,ly=top+4;g.fillStyle='#3a2412';g.fillRect(lx,ly,lw,18);g.fillStyle='#8a5a30';g.fillRect(lx,ly,lw,2);g.fillStyle='#24160a';g.fillRect(lx,ly+16,lw,2);g.fillStyle='#4c3019';for(let x=lx+6;x<lx+lw-8;x+=23)g.fillRect(x,ly+5+((x*7)%8|0),14,1);
 // the tangerine on top
 g.drawImage(jCache('hallaGyul'+(night?1:0),cx-60,ly-42,120,46,gg=>{const x=cx,y=ly-13,r=24;gg.save();gg.beginPath();gg.rect(cx-60,ly-42,120,42.5);gg.clip();for(const[dr,c,o]of[[0,'#b9570b',0],[-1.6,'#ee8417',-.8],[-7,'#ffa233',-3.6],[-14,'#ffc268',-7]]){gg.fillStyle=night?shade(c,-.16):c;gg.beginPath();gg.arc(x+o,y+o,r+dr,0,7);gg.fill()}for(let i=0;i<34;i++){const q=vHash(i,616),a=q%628/100,d=(q>>>10)%20;gg.fillStyle='rgba(180,84,8,.5)';gg.fillRect(Math.round(x+Math.cos(a)*d),Math.round(y+Math.sin(a)*d),1,1)}
   gg.fillStyle='#5c3a20';gg.fillRect(x-1.5,y-r-3,3,6);for(const[ox,rt,c]of[[12,-.4,'#3f9a48'],[-11,.45,'#56b05a']]){gg.save();gg.translate(x+ox,y-r);gg.rotate(rt);gg.fillStyle='#14381e';gg.beginPath();gg.ellipse(0,0,13.4,6.4,0,0,7);gg.fill();gg.fillStyle=night?shade(c,-.25):c;gg.beginPath();gg.ellipse(0,0,12,5,0,0,7);gg.fill();gg.fillStyle='#a8dc8a';gg.fillRect(-9,-.5,18,1);gg.restore()}gg.restore()}),cx-60,ly-42,120,46);
 g.textAlign='center';g.textBaseline='middle';g.font='bold 13px "Pixelify Sans", monospace';g.fillStyle=night?'#ffe0a8':'#ffe9c8';g.fillText('HALLA FIELD',cx,ly+9.5);
 g.strokeStyle='#f28a1e';g.lineWidth=2;g.strokeRect(lp-3,y0-3,rp+30-lp+6,h+ex+6);g.strokeStyle='#3a2412';g.lineWidth=1;g.strokeRect(lp-5,y0-5,rp+30-lp+10,h+ex+10);
 g.fillStyle='#05070a';g.fillRect(lp,y0,30,h);g.fillRect(rp,y0,30,h);g.strokeStyle='#f28a1e';g.strokeRect(lp+.5,y0+.5,29,h-1);g.strokeRect(rp+.5,y0+.5,29,h-1);
 if(LOGO.jeju){g.imageSmoothingEnabled=false;g.drawImage(LOGO.jeju,lp+2,y0+h/2-13,26,26)}g.fillStyle='#fff4e0';g.font='10px Jua, sans-serif';g.fillText('제',rp+15,y0+16);g.fillText('주',rp+15,y0+31);g.fillStyle='#ffa534';g.font='13px Jua, sans-serif';g.fillText('귤',rp+15,y0+50);
 // the strip under the score: Hallasan over the sea, the sun a tangerine
 const sy=y0+h;g.drawImage(jCache('hallaStrip',x0,sy,w,ex,gg=>{gg.fillStyle='#05070a';gg.fillRect(x0,sy,w,ex);for(let x=0;x<w;x++){const t=x/w,m=Math.max(0,1-Math.abs(t-.5)/.42),hh=1.5+8*Math.pow(m,1.7)-(Math.abs(t-.5)<.03?1.4:0)+1.8*Math.max(0,Math.sin(t*25))*(1-m),yy=sy+ex-1-Math.round(hh);gg.fillStyle='#2f7a3a';gg.fillRect(x0+x,yy,1,sy+ex-1-yy);if(m>.72){gg.fillStyle='#f3f7fb';gg.fillRect(x0+x,yy,1,2)}}gg.fillStyle='#ffa534';gg.beginPath();gg.arc(x0+w*.14,sy+5,3.4,0,7);gg.fill();gg.fillStyle='#1f9fb0';gg.fillRect(x0,sy+ex-1.6,w,1.6)}),x0,sy,w,ex);
 g.fillStyle='#3a2412';g.fillRect(cx-58,sy+ex+4,116,11);g.fillStyle='#f28a1e';g.fillRect(cx-58,sy+ex+4,116,1);g.fillStyle='#ffe9c8';g.font='bold 8px "Pixelify Sans", monospace';g.fillText('JEJU TANGERINES',cx,sy+ex+10)}
