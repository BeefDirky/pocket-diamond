// ---------- Jeju: Halla Field. The shared bowl (06c) in black basalt under a ring of giant roped thatch roofs, orange seats
// below and leaf green above. Left field is a tangerine orchard climbing in stone-walled terraces; tea rows make the batter's
// eye in centre; right field has a spring pool under a basalt waterfall, then a thatched market street. Hallasan rises
// beyond the board with snow round its crater lake, small volcanic cones and walled fields spread to either side, and the
// black columnar coast runs behind home. Every colour is a pure function of world position (haCol); the rest are shapes. ----------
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
  const sh=S[180];for(let i=0;i<=360;i++)S[i]-=sh;HA_AL={X,Y,S,NX,NY,a:S[180-86],b:S[180+86]}}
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
// a seat: a coloured back with a lit top edge, its cushion, then the dark step behind; a gap between one seat and the next
const HA_SC=[['#f28a1e','#ffb050','#c4650e'],['#fff1d6','#ffffff','#d2bf9c'],['#2f8a3c','#55b04e','#1f5e2a']].map(r=>r.map(hRGB));
let HA_SUB=1;function haSub(x,y,d,AL){if(AL.piece!==4)return HA_SUB=1;const l=Math.hypot(x,y-H_CC.y)||1;return HA_SUB=(hFieldD(x+x/l*2,y+(y-H_CC.y)/l*2)-d)/2<.72?2:1}
function haSeatCol(x,y,upper,fr,AL){const pad=upper?HA_SC[2]:AL.piece===4||Math.floor(Math.abs(AL.s)/54)%4===3?HA_SC[1]:HA_SC[0],m=((AL.piece===4?Math.atan2(x,y)*Math.hypot(x,y)/FT:AL.s/FT)%12+12)%12;if(fr>.86)return [27,31,36];if(m<1.1)return pad[2];return fr<.14?pad[2]:fr<.62?pad[0]:fr<.74?pad[1]:pad[2]}
// the concourse between the decks: warm flagstones in shade, a lamp-lit counter now and then along the back
const HA_CC=['#5f5148','#54463e','#3a302b','#f2b04a','#8a5a30','#2f8a3c','#f28a1e'].map(hRGB);
function haConc(v,w,s){const m=((s%46)+46)%46;if(v<.5)return HA.bJ;if(v>w-2.6){if(m<17){const e=v-(w-2.6);if(m<.5||m>16.5||e<.4)return HA.bJ;if(e<1.2){H_EMIS=H_NIGHT;return HA_CC[3]}return Math.floor(m/2.2)&1?HA_CC[Math.floor(s/46)&1?5:6]:[255,241,214]}return v>w-.5?HA.bJ:HA_CC[2]}
 const r=Math.floor(v/2.1),o=(r&1)*1.7;return (((s+o)%3.4)+3.4)%3.4<.4||((v%2.1)+2.1)%2.1<.4?HA_CC[2]:(Math.floor((s+o)/3.4)+r)&1?HA_CC[0]:HA_CC[1]}
// ---- the roofs: a run of rounded thatch humps, netted down with straw rope and hung with stones against the island wind ----
function haRoof(k,Rd,phi,sF,gapSeat){const half=HA_AL.S[360],SEG=half/(Math.round(half/58-.5)+.5),G=1.8,sm=((sF%SEG)+SEG)%SEG,s0=sF-sm,e=Math.min(sm-G,SEG-G-sm),v=Math.min(k,Rd-k),rad=Math.min(12,Rd*.45);
 const out=e<0||(e<rad&&v<rad&&(rad-e)*(rad-e)+(rad-v)*(rad-v)>rad*rad);
 if(sF<0?s0+SEG>HA_AL.a:s0<HA_AL.b)return k>Rd-2?HA.b2:gapSeat();// no roof out at the ends of the stands
 if(out){if(k>Rd*.62)return HA.b2;const gs=hMul(gapSeat(),k<Rd*.4?.42:.3);H_SEAT=false;return gs}
 const ed=e<rad&&v<rad?rad-Math.hypot(rad-e,rad-v):Math.min(e,v);
 if(ed<.55)return HA.bJ;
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
function haForestRaw(wx,wy){if(!haCan(wx,wy,18,11,501,.5,HA_TP/18))return 0;const h=(HT.h>>>14)%90,n=((vHash(Math.floor(wx/2)+h,Math.floor(wy/2))&7)/7-.5)*.5,l=HT.l+n;return 1+(HT.d>.89?0:l<-.62?(h%3?2:3):l<.34?(h%7===0?2:1):4)+(HT.l<.15&&HT.d<.8?5:0)+10*(1+Math.floor(h/10))}
// both are painted once into a tile that repeats every 540 px, then read back by position
const HA_TP=540;let HA_TG=null,HA_TF=null;
function haTiles(){const N=HA_TP;HA_TG=new Uint8Array(N*N);HA_TF=new Uint8Array(N*N);for(let j=0;j<N;j++)for(let i=0;i<N;i++){HA_TG[j*N+i]=haGyulRaw(i+.5,j+.5);HA_TF[j*N+i]=haForestRaw(i+.5,j+.5)}}
const haTI=(wx,wy)=>{const N=HA_TP,i=((Math.floor(wx)%N)+N)%N,j=((Math.floor(wy)%N)+N)%N;return j*N+i};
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
function haDeck(s,a,wx,wy,pc){if((((a%1.5)+1.5)%1.5)<.28)return HA.dkJ;return (Math.floor(a/1.5)+Math.floor(s/9))&1?HA.dk:HA.dk2}
const HA_TER={a0:13,h:22.5,n:4},HA_STP=['#b9b3ac','#8b8580','#ded8cf'].map(hRGB);
function haOrch(a,s,wx,wy){// the orchard: four terraces, each behind a dry stone wall, with steps climbing through
 if(a<1.6)return a<.6?HA.bL:HA.wood;
 if(a<HA_TER.a0-2)return haDeck(s,a,wx,wy,17);
 if(a<HA_TER.a0){return a<HA_TER.a0-1.4?HA.dkJ:HA.gr2}
 const t=a-HA_TER.a0,k=Math.floor(t/HA_TER.h),v=t-k*HA_TER.h,sm=((s+k*31)%88+88)%88;
 if(k>=HA_TER.n)return haPave(s,a);
 if(sm<6.4){if(v<5.6){const sv=(v%1.4)/1.4;return sm<.5||sm>5.9?HA.bJ:v<.4?HA.bJ:sv<.3?HA_STP[2]:sv<.75?HA_STP[0]:HA_STP[1]}return vHash(Math.floor(wx/3),Math.floor(wy/3))%5===0?HA.pth2:HA.pth}
 if(v<3.6)return v<.5?HA.bJ:haStoneCol(s,v,1.55);
 if(v<4.6)return HA.bH;// the wall's lit top
 if(v<5.6)return HA.bD;
 const n=vHash(Math.floor(wx/3),Math.floor(wy/3)),r=((v-5.6)%8.4+8.4)%8.4;
 if(sm<8.2||sm>86)return n&1?HA.gr2:HA.gr;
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
 if(E>0){const dd=E*17;if(dd<1.2)return HA.foam2;const w=Math.sin(u*.25+Math.sin(a*.3)*1.5)+Math.sin(a*.55-u*.08);if(w>1.55)return HA.w3;return dd<3.5?HA.w3:dd<7?HA.w2:(n&1)&&dd<9?HA.w2:dd<14?HA.w1:HA.w0}
 if(E>-.16&&a<43){const bl=haRock(0,0,wx,wy,-9);return bl||HA.b1}// rocks round the pool
 if(a<4)return haDeck(s,a,wx,wy,24);if(a<4.8)return HA.wood;
 if(a>=42&&a<61){const c=mCols(u,a,42,61.6,611,3);return HA_CMAP().get(c)||HA.b2}
 if(a>=61){const q=haForest(wx,wy,0);return q===HA.fG?(n&1?HA.gr2:HA.fG):q}
 return haDeck(u,a,wx,wy,14)}
function haMarket(a,s,wx,wy){if(a<4)return haDeck(s,a,wx,wy,24);if(a<4.8)return HA.wood;if(a>50&&a<52)return haStoneCol(s,a-50,1);return haPave(s,a)}
function haRingD(x,y){if(!HA_RR||HA_RR_K!==DIMS){bInOL(0,0);HA_RR_K=DIMS;let A=new Float32Array(360);for(let i=0;i<360;i++){let m=0;for(let q=-14;q<=14;q++)m=Math.max(m,B_OR[(i+q+360)%360]*Math.cos(q*RAD*.3));A[i]=m}for(let p=0;p<5;p++){const B=new Float32Array(360);for(let i=0;i<360;i++){let t=0;for(let q=-6;q<=6;q++)t+=A[(i+q+360)%360];B[i]=t/13}A=B}for(let i=0;i<360;i++)A[i]=Math.max(A[i],B_OR[i]+2);for(let p=0;p<3;p++){const B=new Float32Array(360);for(let i=0;i<360;i++){let t=0;for(let q=-3;q<=3;q++)t+=A[(i+q+360)%360];B[i]=t/7+.6}A=B}HA_RR=A}
 const phi=Math.atan2(x-H_CC.x,y-H_CC.y)/RAD,f=phi+180,i=Math.floor(f)%360,j=(i+1)%360;return Math.hypot(x-H_CC.x,y-H_CC.y)-(HA_RR[i]+(HA_RR[j]-HA_RR[i])*(f-Math.floor(f)))}
let HA_RR=null,HA_RR_K=null;
function haRing(x,y,wx,wy,d){// the walk, the stone wall and the road that run round the park, and lawn where the building steps in
 if(d<0){const e=mRingD(x,y);if(e<9)return haPave(x,y);return e<10.2?HA.kerb:vHash(Math.floor(wx/3),Math.floor(wy/3))%4===0?HA.gr3:HA.gr}
 if(d<10){return haPave(Math.atan2(x-H_CC.x,y-H_CC.y)*400,d)}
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
 if(a>B_LIM()-7){if(a>B_LIM()-1.6)return HA.bD;return haPave(s,a)}
 const phi=Math.atan2(x-H_CC.x,y-H_CC.y)/RAD,E=haEnds(),ed=(phi<0?phi-E[0]:E[1]-phi)*RAD*Math.hypot(x-H_CC.x,y-H_CC.y);if(ed<4)return ed<.8?HA.bJ:ed<3?haStoneCol(a,ed,1.6):HA.bH;// a stone wall closes each end
 const step=(u)=>u<1.1||u>7?haStoneCol(a,u<1.1?u+.5:u-6.5,1.6):((((a%2.2)+2.2)%2.2)<.55?HA.pvJ:HA.pv),W8=8.2/((r||1)*RAD);
 if(th<-9){if(th>-9-W8)return step((-9-th)/W8*8.2);return haOrch(a,s,wx,wy)}
 if(th<6.6)return haTea(a,s,wx,wy);if(th<6.6+W8)return step((th-6.6)/W8*8.2);
 if(th<25.6)return haSpring(a,s,th,wx,wy);if(th<25.6+W8)return step((th-25.6)/W8*8.2);
 return haMarket(a,s,wx,wy)}
// ---- where the farm plots are, and which spots on the ground are free ----
function haPlots(){const out=[],seen=new Set();for(let y=-330;y<800;y+=14)for(let x=-660;x<660;x+=14){const p=haPlot(x,y);if(seen.has(p.k))continue;seen.add(p.k);const kd=HA_KD.get(p.k)||haKindAt(p,x,y),c=HA_KDC.get(p.k);out.push({x:c[0],y:c[1],w:p.w,H:p.H,h:p.h,kd})}return out}
function haFree(x,y,pad){if(y<haRoadY(x)+7+pad)return false;if(haRingD(x,y)<31+pad||bInOL(x,y))return false;if(Math.abs(x)<132+pad&&y<-190)return false;for(const[lx,ly]of HA_LOTS)if(Math.abs(x-lx)<34+pad&&Math.abs(y-ly)<28+pad)return false;for(const[dx,dy]of[[0,0],[pad,0],[-pad,0],[0,pad],[0,-pad]])if(haRoads(x+dx,y+dy))return false;
 if(y>300){if(Math.hypot(x-HA_M.x,(y-HA_M.y)*1.08)<258+pad)return false;for(const[ox,oy,r]of HA_OR)if(Math.hypot(x-ox,(y-oy)*1.12)<r+pad)return false}return true}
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
