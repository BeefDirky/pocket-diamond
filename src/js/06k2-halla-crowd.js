// ---------- Halla Field's crowd: small characters after the players (big capped heads, ink lines, dot eyes) on the park's
// coarse grid, facing the field. One picture seated and two more with half the park on its feet. ----------
const HA_ROW=5.25;// feet from row to row: seven art pixels
const FAN_H={
 f:['..kkk..','.kcCck.','kbbbbbk','ksesesk','.ksssk.'],
 q:['..kkk...','.kcCck..','kccbbbbk','.kssesk.','.ksssk..'],
 b:['..kkk..','.kcCck.','kccccck','kshhhsk','.khhhk.'],
 fh:['..kkk..','.khHhk.','khhshhk','ksesesk','.ksssk.'],
 qh:['..kkk..','.khHhk.','khhhhsk','khsesek','.ksssk.'],
 bh:['..kkk..','.khHhk.','khhhhhk','kshhhsk','.khhhk.'],
 fo:['..kgk..','.koOok.','koooook','ksesesk','.ksssk.'],
 bo:['..kgk..','.koOok.','koooook','kshhhsk','.khhhk.']};
const HA_FSP=new Map();
// L: shirt, skin, hair, cap+brim (hat 1), tangerine hat (hat 2), bare head (hat 0), long, gl(asses), it(em), ic (its colour)
function haFanSpr(L,view,flip,up){const key=[L.shirt,L.skin,L.hair,L.hat,L.hat===1?L.cap+L.brim:'',L.long?1:0,L.gl?1:0,L.it||'',L.ic||'',view,flip?1:0,up?1:0].join();let c=HA_FSP.get(key);if(c)return c;if(HA_FSP.size>2600)HA_FSP.clear();
 c=document.createElement('canvas');c.width=11;c.height=17;const g=c.getContext('2d'),P=(x,y,w,h,cc)=>{g.fillStyle=cc;g.fillRect(flip?11-x-w:x,y,w,h)},bk=view==='b',sh=L.shirt,hy=up?5:8,by=hy+5;
 P(3,by,5,1,sh);P(2,by,1,1,INK);P(8,by,1,1,INK);P(2,by+1,7,16-by,INK);P(3,by+1,5,up?3:16-by,sh);P(3,by+1,1,up?3:16-by,rshade(sh,-.2));if(up)P(3,by+4,5,17-by-4,'#3a4660');
 if(up)for(const x of[1,9]){P(x,hy+2,1,6,INK);P(x,hy+4,1,3,sh);P(x,hy+2,1,2,L.skin)}
 const H=FAN_H[L.hat===2?(bk?'bo':'fo'):view+(L.hat?'':'h')],pal={k:INK,e:'#23181a',c:L.cap,b:L.brim,s:L.skin,h:L.hair,o:'#f28a1e',O:'#ffb04a',g:'#3fa046',C:rshade(L.cap||'#fff',.3),H:rshade(L.hair,.3)};
 H.forEach((r,j)=>{for(let i=0;i<r.length;i++)if(r[i]!=='.')P(2+i,hy+j,1,1,pal[r[i]])});
 if(L.hat===1&&!bk)P(view==='q'?6:5,hy+1,1,1,L.mk||'#fff1d6');
 if(L.long&&L.hat!==2){if(bk)P(3,by,5,2,L.hair);else{P(2,hy+4,2,2,L.hair);if(view!=='q')P(7,hy+4,2,2,L.hair)}}
 if(L.gl&&!bk)P(view==='q'?5:4,hy+3,3,1,INK);
 const it=L.it;if(up){if(it==='sticks')for(const x of[1,9]){P(x,hy-4,1,6,L.ic);P(x,hy-4,1,1,'#ffe9c0')}
  else if(it==='towel'){P(1,hy-2,9,2,L.ic);P(1,hy-2,9,1,rshade(L.ic,.25))}
  else if(it==='sign'){P(0,0,11,6,INK);P(1,1,9,4,'#fff1d6');P(2,2,2,2,'#f28a1e');P(5,2,4,1,'#d8342f');P(5,3,3,1,'#2f8a3c')}}
 else if(!bk&&it==='cup'){P(7,by,2,2,'#fff');P(7,by,2,1,'#d8342f')}else if(!bk&&it==='corn'){P(4,by+1,3,1,'#d8342f');P(4,by,3,1,'#ffe9a0')}
 HA_FSP.set(key,c);return c}
// every taken seat over the whole bowl, found by walking each row round the field; positions sit on the coarse grid
let HA_FANS=null,HA_FANS_K=null,HA_WALK=[];
function haSeats(){if(HA_FANS&&HA_FANS_K===DIMS)return HA_FANS;HA_FANS_K=DIMS;const out=[],late=[],TH=H_THEMES.halla,U0=(De,phi)=>{const T=(De>100?12+10*clamp((De-100)/50,0,1):De>40?12:2.5)*TH.facT,fac=De-T,RI=Math.min(fac,De*hRoofIn(phi)),up=clamp((De-40)/40,0,1),L1=lerp(RI,Math.min(RI,De*.44),up);return L1+8.6*up};
 const dug=(x,y)=>{if(Math.abs(Math.abs(x-HX)-376*K/1.12)<30&&y>1086&&y<1148)return true;/* (the light towers' feet) */for(const sd of[-1,1]){const p=oXY(sd*44.4,-1);if(Math.abs(x-p.x-sd*6)<22&&y>p.y-38&&y<p.y+22)return true}for(const sd of[1,-1]){const c=dugoutFrame(sd),dx=x/K-c.x,dy=y/K-c.y,a=sd*45*RAD,lx=dx*Math.cos(a)-dy*Math.sin(a),ly=dx*Math.sin(a)+dy*Math.cos(a);if(Math.abs(lx)<91&&ly>-24&&ly<31)return true}return false},night=H_NIGHT;H_NIGHT=false;
 HA_WALK=[];{let acc=0,pv=null;for(let phi=-180;phi<180;phi+=.5){const De=hD(phi);if(De<60){pv=null;continue}const s=Math.sin(phi*RAD),c=Math.cos(phi*RAD),Ro=hRout(phi);let t=Ro-De*.5;for(let q=0;q<8;q++){const x=H_CC.x+s*t,y=H_CC.y+c*t,d=hFieldD(x,y),D2=d+(Ro-t);t+=clamp(U0(D2,phi)-5.4-d,-40,40)}const x=H_CC.x+s*t,y=H_CC.y+c*t;if(pv)acc+=Math.hypot(x-pv[0],y-pv[1]);pv=[x,y];if(acc>17){acc=0;HA_WALK.push([Math.round(HX+x/FT),Math.round(HY-y/FT)])}}}
 for(const upper of[false,true])for(let k=0;k<30;k++)for(const kf of[.5,.25,.75]){let t=200,px=null,ax=0,ay=0;const miss=()=>{px=null;ax=ay=1e9};miss();for(let phi=-180;phi<180;phi+=.15){const D=hD(phi);if(D<24){miss();continue}const s=Math.sin(phi*RAD),c=Math.cos(phi*RAD),Ro=hRout(phi);let x,y,ok=true;
   for(let q=0;q<(px?2:9);q++){x=H_CC.x+s*t;y=H_CC.y+c*t;const d=hFieldD(x,y),De=d+(Ro-t),lo=y>0&&Math.abs(x)<=y?7:3,want=upper?U0(De,phi)+(k+kf)*HA_ROW:lo+(k+kf)*HA_ROW;t+=clamp((want-d)*1.02,-60,60);if(t<20||t>Ro){ok=false;break}}
   if(!ok){t=clamp(t,120,Ro-10);miss();continue}x=H_CC.x+s*t;y=H_CC.y+c*t;if(px){ax+=(x-px[0])/FT;ay+=(y-px[1])/FT}const pv=px;px=[x,y];if(Math.max(Math.abs(ax),Math.abs(ay))<12)continue;/* clear of his neighbour's face, whichever way the row runs */
   const wx=HX+x/FT,wy=HY-y/FT;harborCol(wx,wy);if(!H_SEAT||dug(wx,wy))continue;const odd=(HA_SUB===2)===(kf===.5);if(!odd&&(H_ROWF<.1||H_ROWF>.9))continue;
   if(pv){const l=Math.hypot(x-pv[0],y-pv[1])||1,ux=(x-pv[0])/l*5,uy=(y-pv[1])/l*5;let bad=false;for(const m of[-1,1]){harborCol(wx+ux*m,wy-uy*m);if(!H_SEAT)bad=true}if(bad)continue}
   ax=ay=0;if(vHash(Math.round(wx),Math.round(wy))%100<6)continue;(odd?late:out).push({x:Math.round(wx/2)*2,y:Math.round((wy+6)/2)*2})}}
 // where a split row meets a whole one a seat can fall between the two: fill the ones with nobody near
 {const G=new Map(),key=(x,y)=>(x+4000>>4)*4096+(y+4000>>4),add=f=>{const k=key(f.x,f.y),l=G.get(k);if(l)l.push(f);else G.set(k,[f])};out.forEach(add);for(const f of late){let ok=true;for(let i=-1;i<2&&ok;i++)for(let j=-1;j<2&&ok;j++)for(const q of G.get(key(f.x+i*16,f.y+j*16))||[])if(Math.abs(q.x-f.x)<12&&Math.abs(q.y-f.y)<10){ok=false;break}if(ok){out.push(f);add(f)}}}
 H_NIGHT=night;out.sort((a,b)=>a.y-b.y||a.x-b.x);out.forEach((f,i)=>{const dx=HX-f.x,dy=HY-280-f.y,a=Math.atan2(dx,-dy)/RAD,A=Math.abs(a);f.ang=Math.atan2(f.x-HX,HY-f.y)/RAD;f.v=A<34?'b':A<118?'q':'f';f.fl=a<0;f.gp=vHash(i,5)&1});return HA_FANS=out}
function haLooks(L){const k=S.opp,rnd=mulberry32(hash('jeju'+k)),away=TEAMS[k],HAIR=['#2a1d14','#1f1a1c','#4a3020','#7a5230','#c9a060','#9a9aa0','#8a3a22'],misc=['#3f82e6','#e7dcc8','#6c7a86','#a8c6d8','#2b2f38','#b98fd0','#e8c93a','#d8605c'],aw=away.fan||away.jersey,ac=away.cap===away.jersey?away.brim:away.cap;
 L.forEach(f=>{const r=rnd(),side=f.ang<-50&&f.ang>-135,ph=side?.42:.78,pa=side?.44:.08,it=rnd(),q=rnd(),l={skin:SKINS[(rnd()*SKINS.length)|0],hair:HAIR[(rnd()*HAIR.length)|0],long:rnd()<.34,gl:rnd()<.08,hat:0,it:null};
  if(r<ph){const s=rnd();l.shirt=s<.56?'#f28a1e':s<.8?'#fff1d6':'#2f8a3c';l.hat=q<.5?1:q<.64?2:0;const w=rnd();l.cap=w<.62?'#f28a1e':w<.84?'#2f8a3c':'#fff1d6';l.brim=w<.62?'#2f8a3c':'#f28a1e';l.mk=w<.84?'#fff1d6':'#f28a1e';l.ic=rnd()<.6?'#f28a1e':'#3fa046'}
  else if(r<ph+pa){l.shirt=rnd()<.7?aw:'#f4f1e8';l.hat=q<.55?1:0;l.cap=ac;l.brim=away.brim||aw;l.mk='#f4f1e8';l.ic=aw}
  else{l.shirt=misc[(rnd()*misc.length)|0];l.ic='#f28a1e'}
  l.it=it<.13?'sticks':it<.2?'towel':it<.215?'sign':it<.28?'cup':it<.33?'corn':null;f.L=l})}
function haStand(L,v,fl){return pxSpr('sd'+[L.shirt,L.skin,L.hair,L.hat,L.cap,L.brim,L.long?1:0,L.gl?1:0,v,fl?1:0].join(),12,15,g=>{g.fillStyle='rgba(8,10,12,.3)';g.fillRect(3,12,8,2);g.drawImage(haFanSpr(L,v,fl,false),0,8,11,8,0,2,11,8);const P=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};P(2,9,7,1,INK);P(3,9,5,1,L.shirt);P(2,10,7,3,INK);P(3,10,2,3,'#3a4660');P(6,10,2,3,'#3a4660')})}
// people about the park: on the decks, in the market, along the walks and the concourse, and in the pool
let HA_FK=null,HA_FK_K=null;
function haFolk(put){if(!HA_FK||HA_FK_K!==DIMS){HA_FK_K=DIMS;const L=[],rnd=mulberry32(90210),add=(th,a,sw)=>{const p=oXY(th,a);if((haOpen(p,9)||a>95)&&!L.some(q=>Math.abs(q.x-p.x)<22&&Math.abs(q.y-p.y)<20))L.push({x:p.x,y:p.y,sw})};
  for(let th=-41;th<-11;th+=1.7)if(rnd()<.62&&(th<-35.5||th>-26))add(th+rnd()*.5,4.4+rnd()*5);for(const th of[15.2,18.4,22])add(th,3.6);
  for(const[x,y]of HA_MKT.folk)L.push({x,y});for(let th=-38;th<38;th+=2.6)if(rnd()<.5)add(th+rnd(),B_LIM()-9.4);
  for(const[u,a]of[[-30,31],[-13,21],[5,33],[24,21],[-46,29],[9,24]])add(HA_POOL.th+u/425/RAD,a,1);
  haSeats();for(const q of HA_WALK)if(rnd()<.55)L.push({x:q[0],y:q[1]+9});
  HA_FK=L;haLooks(L.map(q=>Object.assign(q,{ang:0})));L.forEach((q,i)=>{q.v=i%3===0?'b':i%3===1?'f':'q';q.fl=!!(i&2);q.L.it=null;if(q.sw){q.v='f';q.L.hat=q.L.hat===2?2:0;q.L.shirt=q.L.skin}})}
 for(const q of HA_FK)if(q.sw)put(q,pxSpr('sw'+q.L.skin+q.L.hair+q.L.hat+(q.L.long?1:0),11,12,g=>{g.fillStyle='rgba(6,60,80,.35)';g.fillRect(2,9,9,2);g.drawImage(haFanSpr(q.L,'f',false,false),0,8,11,6,0,0,11,6);g.fillStyle='#e87812';g.fillRect(1,6,9,3);g.fillStyle='#ffb84e';g.fillRect(2,6,7,1);g.fillStyle='#ffe2b0';g.fillRect(3,7,1,1);g.fillRect(7,7,1,1)}),5,9);else put(q,haStand(q.L,q.v,q.fl),5,13)}
// ---- the crowd's pictures: the whole bowl, three poses, and (at night) dimmed copies for the part outside the main layer ----
let HA_CR=null;const haStampA=(g,f,up)=>f.L&&g.drawImage(haFanSpr(f.L,f.v,f.fl,up),aX(f.x)-5,aY(f.y)-16);
function haStamp(g,f,up){if(!f.L)return;g.imageSmoothingEnabled=false;g.drawImage(haFanSpr(f.L,f.v,f.fl,up),f.x-10,f.y-32,22,34)}
function haCrowd(){const F=haSeats(),R=haRaw(!!S.night);haLooks(F);
 // the front hall's roof stands before the top rows
 const front=document.createElement('canvas');front.width=R.w;front.height=R.h;{const g=front.getContext('2d'),e=EXT_M,OL=hOutline().map(q=>({x:(q.x+e.mx)/2,y:(q.y+e.my)/2})),gy=Math.round(OL.reduce((m,q)=>q.y>m.y?q:m,OL[0]).y),PH=Math.round((HY-(haRoadY(0)+6.4)/FT+e.my)/2)-gy;g.translate(-R.x,-R.y);haFront(g,false,aX(HX),gy,PH,(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))},(s,x,y)=>g.drawImage(s,Math.round(x),Math.round(y)))}
 const cs=[0,1,2].map(p=>{const c=document.createElement('canvas');c.width=R.w;c.height=R.h;const g=c.getContext('2d');g.translate(-R.x,-R.y);for(const f of F)haStampA(g,f,p>0&&f.gp===p-1);g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='destination-out';g.drawImage(front,0,0);return c});
 HA_CR={x:R.x,y:R.y,cs,out:S.night?cs.map(c=>{const n=document.createElement('canvas');n.width=c.width;n.height=c.height;n.getContext('2d').drawImage(c,0,0);return haDim(n)}):cs};
 CROWD_A=cs[0];CROWD_B=cs[1];FANS=F.filter(f=>f.x>0&&f.x<W&&f.y>12&&f.y<H);FLAGFANS=[]}
const haPhase=now=>now<S.cheerUntil?1+(Math.floor(now/190)&1):0;
function haCrowdDraw(g,now){const q=g.imageSmoothingEnabled;g.imageSmoothingEnabled=false;g.drawImage(HA_CR.cs[haPhase(now)],EXT_M.mx/2-HA_CR.x,EXT_M.my/2-HA_CR.y,W/2,H/2,0,0,W,H);
 if(S.wave&&now<S.wave.end){const a=lerp(-150,150,(now-S.wave.start)/(S.wave.end-S.wave.start));for(const f of FANS)if(Math.abs(f.ang-a)<7)haStamp(g,f,true)}g.imageSmoothingEnabled=q}
// the seats past the main layer's edges: three strips, tucked a little under it
function drawHallaCrowd(c,vx0,vy0,vw,vh,now){if(!HA_CR||(S.mode==='bp'&&S.phase!=='title'))return;const s=HA_CR.out[haPhase(now)],k=c.canvas.height/vh,x0=HA_CR.x*2-EXT_M.mx,y0=HA_CR.y*2-EXT_M.my,x9=x0+s.width*2,y9=y0+s.height*2;
 for(const[a,b,a2,b2]of[[x0,y0,4,y9],[W-4,y0,x9,y9],[2,H-4,W-2,y9]]){const l=Math.max(a,2*Math.floor(vx0/2)),t=Math.max(b,2*Math.floor(vy0/2)),r=Math.min(a2,vx0+vw+2),q=Math.min(b2,vy0+vh+2);if(r>l&&q>t)c.drawImage(s,(l-x0)/2,(t-y0)/2,(r-l)/2,(q-t)/2,(l-vx0)*k,(t-vy0)*k,(r-l)*k,(q-t)*k)}}
function haCrowdLife(g,now){const sm=g.imageSmoothingEnabled;g.imageSmoothingEnabled=false;for(const f of S.fidg)if(f.f)haStamp(g,f.f,true);
 const b=S.bb;if(b)for(const f of FANS)if(Math.abs(f.x-b.x)<18&&Math.abs(f.y-10-b.y)<18)haStamp(g,f,true);
 if(S.vendors)for(const v of S.vendors){const ph=now/1000*v.sp+v.ph,u=(Math.sin(ph)+1)/2,r=lerp(v.r0,v.r1,u),x=Math.round((HX+Math.sin(v.a*RAD)*r)/2)*2,y=Math.round((HY-Math.cos(v.a*RAD)*r)/2)*2-(Math.floor(now/200)&1)*2,s=haStand({shirt:'#2f8a3c',skin:SKINS[Math.round(Math.abs(v.a))%4],hair:'#2a1d14',hat:1,cap:'#fff1d6',brim:'#2f8a3c'},Math.cos(ph)>0?'f':'b',false);g.drawImage(s,x-10,y-22,24,30);g.fillStyle='#8a5a30';g.fillRect(x-8,y-4,16,4);g.fillStyle='#f28a1e';for(let i=0;i<3;i++)g.fillRect(x-6+i*4,y-6,2,2)}
 if(b){const h=Math.abs(Math.sin(b.ph))*14,s=haTangerine(3),x=Math.round(b.x/2)*2,y=Math.round((b.y-h)/2)*2;g.fillStyle='rgba(8,10,12,.3)';g.fillRect(x-4,Math.round(b.y/2)*2,8,2);g.drawImage(s,x-s.width,y-s.height*2-6,s.width*2,s.height*2)}
 for(const f of S.flashes){const a=now-f.t,x=f.x&~1,y=(f.y-8)&~1;g.fillStyle='#ffffff';if(a<45){g.fillRect(x-2,y-2,6,6);g.fillRect(x-6,y,14,2);g.fillRect(x,y-6,2,14)}else if(a<110)g.fillRect(x-2,y,6,2)}g.imageSmoothingEnabled=sm}
