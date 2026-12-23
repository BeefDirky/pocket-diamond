// ---------- Halla Field's crowd: small characters cut from the same cloth as the players (big capped heads, ink outlines, dot
// eyes), one to a seat, facing the field. Seated in one drawing, on their feet in two more, half the park at a time. ----------
const HA_ROW=4.3,HA_SEATW=12;// feet from row to row; pixels from fan to fan
const FAN_H={
 f:['..kkkkkk..','.kcccccck.','kcccccccck','kcccccccck','kbbbbbbbbk','kkkkkkkkkk','.kskssksk.','.kskssksk.','.kssssssk.','..kkkkkk..'],
 q:['..kkkkkk...','.kcccccck..','kcccccccck.','kcccccccck.','kcccbbbbbbk','kkkkkkkkkkk','.kssksksk..','.kssksksk..','.kssssssk..','..kkkkkk...'],
 b:['..kkkkkk..','.kcccccck.','kcccccccck','kcccccccck','kcccccccck','kcckhhkcck','.khhhhhhk.','.khhhhhhk.','..kssssk..','..kkkkkk..'],
 fh:['..kkkkkk..','.khhhhhhk.','khhhhhhhhk','khhhhhhhhk','khhshhsshk','khsssssshk','.kskssksk.','.kskssksk.','.kssssssk.','..kkkkkk..'],
 qh:['..kkkkkk..','.khhhhhhk.','khhhhhhhhk','khhhhhhhhk','khhhhshssk','khhhsssssk','.khsksksk.','.khsksksk.','.kssssssk.','..kkkkkk..'],
 bh:['..kkkkkk..','.khhhhhhk.','khhhhhhhhk','khhhhhhhhk','khhhhhhhhk','khhhhhhhhk','.khhhhhhk.','.khhhhhhk.','..kssssk..','..kkkkkk..'],
 fo:['....gg....','..kkggkk..','.koooooOk.','koOooooook','koooooooOk','kkkkkkkkkk','.kskssksk.','.kskssksk.','.kssssssk.','..kkkkkk..'],
 bo:['....gg....','..kkggkk..','.koooooOk.','koOooooook','koooooooOk','koooOooook','.koooooOk.','..kkkkkk..','..kssssk..','..kkkkkk..']};
const HA_FSP=new Map();
// L: shirt, skin, hair, cap+brim (hat 1), tangerine hat (hat 2), bare head (hat 0), long, gl(asses), num, it(em)
function haFanSpr(L,view,flip,up){const key=[L.shirt,L.skin,L.hair,L.hat,L.hat===1?L.cap+L.brim:'',L.long?1:0,L.gl?1:0,L.num?1:0,L.it||'',L.ic||'',view,flip?1:0,up?1:0].join();let c=HA_FSP.get(key);if(c)return c;if(HA_FSP.size>2600)HA_FSP.clear();
 c=document.createElement('canvas');c.width=20;c.height=30;const g=c.getContext('2d'),P=(x,y,w,h,cc)=>{g.fillStyle=cc;g.fillRect(flip?20-x-w:x,y,w,h)},bk=view==='b',sh=L.shirt,sd=rshade(sh,-.2),hy=up?9:14,by=hy+9,base=29;
 // body: shoulders, two arms, down to the seat
 P(4,by,12,base-by,INK);P(5,by-1,10,1,INK);P(5,by,10,base-by-(up?1:0),sh);P(5,by,1,base-by-1,sd);P(14,by,1,base-by-1,sd);
 if(up){P(6,base-3,8,3,INK);P(7,base-3,2,3,'#3a4660');P(11,base-3,2,3,'#3a4660')}else if(view!=='b'){P(6,by+4,1,1,INK);P(13,by+4,1,1,INK)}
 if(L.num&&bk){P(8,by+1,1,3,'#fff');P(10,by+1,2,1,'#fff');P(11,by+2,1,1,'#fff');P(10,by+3,1,1,'#fff')}else if(L.num&&!bk)P(view==='q'?10:9,by+1,2,1,sd);
 const arm=(s,raise)=>{const x=s<0?2:16;if(raise){P(x-1,by-7,4,9,INK);P(x,by-4,2,6,sh);P(x,by-6,2,2,L.skin)}};if(up){arm(-1,true);arm(1,true)}
 const key2=L.hat===2?(bk?'bo':'fo'):view+(L.hat?'':'h'),H=FAN_H[key2],pal={k:INK,c:L.cap,b:L.brim,s:L.skin,h:L.hair,o:'#f28a1e',O:'#c25c0c',g:'#3fa046'};
 H.forEach((r,j)=>{for(let i=0;i<r.length;i++)if(r[i]!=='.')P(5+i,hy+j,1,1,pal[r[i]])});
 if(L.hat===1){P(6,hy+2,1,2,rshade(L.cap,-.2));P(11,hy+1,2,1,'rgba(255,255,255,.55)');if(!bk)P(view==='q'?11:9,hy+2,2,2,L.mk||'#fff1d6')}else if(L.hat===2)P(7,hy+3,2,1,'#ffc060');else P(11,hy+1,2,1,rshade(L.hair,.25));
 if(L.long&&L.hat!==2){P(5,hy+6,1,4,INK);P(6,hy+6,1,4,L.hair);P(13,hy+6,1,4,L.hair);P(14,hy+6,1,4,INK);if(!bk){P(6,hy+6,1,3,L.hair)}}
 if(L.gl&&!bk)P(view==='q'?8:7,hy+6,view==='q'?5:6,1,INK);
 if(up&&!bk)P(view==='q'?10:9,hy+8,2,1,'#8a2a2a');
 const it=L.it;if(it==='sticks'&&up){for(const x of[1,16]){P(x-1,by-17,5,12,INK);P(x,by-16,3,10,L.ic);P(x,by-16,1,10,'#ffd9a0')}}
 else if(it==='towel'&&up){P(1,by-13,18,6,INK);P(2,by-12,16,4,L.ic);P(2,by-10,16,1,'#fff1d6')}
 else if(it==='towel')P(6,by-1,8,2,L.ic);
 else if(it==='sign'){const y=up?0:by-1;if(up){P(1,y,18,9,INK);P(2,y+1,16,7,'#fff1d6');P(4,y+3,3,3,'#f28a1e');P(9,y+2,7,1,'#d8342f');P(9,y+4,5,1,'#2f8a3c');P(9,y+6,6,1,'#d8342f')}}
 else if(it==='cup'&&!bk&&!up){P(13,by,4,5,INK);P(14,by+1,2,3,'#fff');P(14,by+1,2,1,'#d8342f')}
 else if(it==='corn'&&!bk&&!up){P(7,by,6,5,INK);P(8,by+2,4,2,'#d8342f');P(8,by+1,4,1,'#ffe9a0')}
 else if(it==='finger'&&up){P(15,by-15,6,10,INK);P(16,by-10,4,4,L.ic);P(17,by-14,2,5,L.ic)}
 HA_FSP.set(key,c);return c}
// every seat with somebody in it, over the whole bowl, once per park shape: found by walking each row round the field
let HA_FANS=null,HA_FANS_K=null,HA_WALK=[];
function haSeats(){if(HA_FANS&&HA_FANS_K===DIMS)return HA_FANS;HA_FANS_K=DIMS;const out=[],SP=HA_SEATW*FT,TH=H_THEMES.halla,U0=(De,phi)=>{const T=(De>100?12+10*clamp((De-100)/50,0,1):De>40?12:2.5)*TH.facT,fac=De-T,RI=Math.min(fac,De*hRoofIn(phi)),up=clamp((De-40)/40,0,1),L1=lerp(RI,Math.min(RI,De*.44),up);return L1+8.6*up};
 const dug=(x,y)=>{for(const sd of[-1,1]){const p=oXY(sd*44.4,-1);if(Math.abs(x-p.x-sd*6)<21&&y>p.y-38&&y<p.y+20)return true}for(const sd of[1,-1]){const c=dugoutFrame(sd),dx=x/K-c.x,dy=y/K-c.y,a=sd*45*RAD,lx=dx*Math.cos(a)-dy*Math.sin(a),ly=dx*Math.sin(a)+dy*Math.cos(a);if(Math.abs(lx)<90&&ly>-24&&ly<30)return true}return false},night=H_NIGHT;H_NIGHT=false;
 HA_WALK=[];{let acc=0,pv=null;for(let phi=-180;phi<180;phi+=.5){const De=hD(phi);if(De<60){pv=null;continue}const s=Math.sin(phi*RAD),c=Math.cos(phi*RAD),Ro=hRout(phi);let t=Ro-De*.5;for(let q=0;q<8;q++){const x=H_CC.x+s*t,y=H_CC.y+c*t,d=hFieldD(x,y),D2=d+(Ro-t);t+=clamp(U0(D2,phi)-5.4-d,-40,40)}const x=H_CC.x+s*t,y=H_CC.y+c*t;if(pv)acc+=Math.hypot(x-pv[0],y-pv[1]);pv=[x,y];if(acc>13){acc=0;HA_WALK.push([Math.round(HX+x/FT),Math.round(HY-y/FT)])}}}
 for(const upper of[false,true])for(let k=0;k<34;k++)for(const kf of[.5,.25,.75]){let t=200,px=null,acc=1e9,n=0;for(let phi=-180;phi<180;phi+=.12){const D=hD(phi);if(D<24){px=null;acc=1e9;continue}const s=Math.sin(phi*RAD),c=Math.cos(phi*RAD),Ro=hRout(phi);let x,y,ok=true;
   for(let q=0;q<(px?2:9);q++){x=H_CC.x+s*t;y=H_CC.y+c*t;const d=hFieldD(x,y),De=d+(Ro-t),lo=y>0&&Math.abs(x)<=y?7:3,want=upper?U0(De,phi)+(k+kf)*HA_ROW:lo+(k+kf)*HA_ROW;t+=clamp((want-d)*1.02,-60,60);if(t<20||t>Ro){ok=false;break}}
   if(!ok){t=clamp(t,120,Ro-10);px=null;acc=1e9;continue}x=H_CC.x+s*t;y=H_CC.y+c*t;if(px){acc+=Math.hypot(x-px[0],y-px[1])}const pv=px;px=[x,y];if(acc<SP)continue;
   const wx=HX+x/FT,wy=HY-y/FT;harborCol(wx,wy);if(!H_SEAT||(HA_SUB===2)===(kf===.5)||H_ROWF<.12||H_ROWF>.86||dug(wx,wy))continue;
   if(pv){const l=Math.hypot(x-pv[0],y-pv[1])||1,ux=(x-pv[0])/l*4.6,uy=(y-pv[1])/l*4.6;let bad=false;for(const m of[-1,1]){harborCol(wx+ux*m/1,wy-uy*m/1);if(!H_SEAT)bad=true}if(bad)continue}
   acc=0;n++;if(vHash(Math.round(wx),Math.round(wy))%100<7)continue;out.push({x:Math.round(wx),y:Math.round(wy)+5})}
  }
 H_NIGHT=night;out.sort((a,b)=>a.y-b.y||a.x-b.x);out.forEach((f,i)=>{const dx=HX-f.x,dy=HY-280-f.y,a=Math.atan2(dx,-dy)/RAD,A=Math.abs(a);f.ang=Math.atan2(f.x-HX,HY-f.y)/RAD;f.v=A<34?'b':A<118?'q':'f';f.fl=a<0;f.i=i;f.gp=vHash(i,5)&1});return HA_FANS=out}
function haLooks(L){const k=S.opp,rnd=mulberry32(hash('jeju'+k)),home=TEAMS.jeju,away=TEAMS[k],HAIR=['#2a1d14','#1f1a1c','#4a3020','#7a5230','#c9a060','#9a9aa0','#8a3a22'],misc=['#3f82e6','#e7dcc8','#6c7a86','#a8c6d8','#2b2f38','#b98fd0','#e8c93a','#d8605c'],aw=away.fan||away.jersey,ac=away.cap===away.jersey?away.brim:away.cap;
 L.forEach(f=>{const r=rnd(),side=f.ang<-50&&f.ang>-135,ph=side?.42:.78,pa=side?.44:.08,it=rnd(),q=rnd(),l={skin:SKINS[(rnd()*SKINS.length)|0],hair:HAIR[(rnd()*HAIR.length)|0],long:rnd()<.34,gl:rnd()<.1,hat:0,it:null};
  if(r<ph){const s=rnd();l.shirt=s<.56?'#f28a1e':s<.8?'#fff1d6':'#2f8a3c';l.num=rnd()<.6;l.hat=q<.5?1:q<.64?2:0;const w=rnd();l.cap=w<.62?'#f28a1e':w<.84?'#2f8a3c':'#fff1d6';l.brim=w<.62?'#2f8a3c':w<.84?'#f28a1e':'#f28a1e';l.mk=w<.84?'#fff1d6':'#f28a1e';l.ic=rnd()<.6?'#f28a1e':'#3fa046'}
  else if(r<ph+pa){l.shirt=rnd()<.7?aw:'#f4f1e8';l.num=rnd()<.5;l.hat=q<.55?1:0;l.cap=ac;l.brim=away.brim||aw;l.mk='#f4f1e8';l.ic=aw}
  else{l.shirt=misc[(rnd()*misc.length)|0];l.ic='#f28a1e'}
  l.it=it<.13?'sticks':it<.2?'towel':it<.215?'sign':it<.28?'cup':it<.33?'corn':it<.36?'finger':null;f.L=l})}
const haStamp=(g,f,up)=>f.L&&g.drawImage(haFanSpr(f.L,f.v,f.fl,up),f.x-10,f.y-29);
// people on their feet about the park: on the decks, in the market, along the walks and the concourse, and in the pool
let HA_FK=null,HA_FK_K=null;
function haFolk(put){if(!HA_FK||HA_FK_K!==DIMS){HA_FK_K=DIMS;const L=[],rnd=mulberry32(90210),add=(th,a,sw)=>{const p=oXY(th,a);if(mClear(p,8)||a>95)L.push({x:p.x,y:p.y,sw})};
  for(let th=-41;th<-11;th+=1.3)if(rnd()<.6&&(th<-35.5||th>-26))add(th+rnd()*.5,4.4+rnd()*5);for(let th=8.1;th<25;th+=2.7)if(rnd()<.6)add(th,3.4);
  for(let i=0;i<34;i++)add(27.4+rnd()*15,6+rnd()*74);for(let th=-38;th<38;th+=2.1)if(rnd()<.5)add(th+rnd(),B_LIM()-9.4);
  for(const[u,a]of[[-30,29],[-13,22],[4,24],[8,33],[25,22],[37,24],[-42,29],[-8,33]])add(HA_POOL.th+u/425/RAD,a,1);
  // strolling the concourse under the upper deck
  haSeats();for(const q of HA_WALK)if(rnd()<.62)L.push({x:q[0],y:q[1]+9});
  HA_FK=L;haLooks(L.map(q=>Object.assign(q,{ang:0})));L.forEach((q,i)=>{q.v=i%3===0?'b':i%3===1?'f':'q';q.fl=!!(i&2);q.L.it=null;if(q.sw){q.v='f';q.L.hat=q.L.hat===2?2:0;q.L.shirt=q.L.skin}})}
 for(const q of HA_FK){if(q.sw)put(q,pxSpr('sw'+q.L.skin+q.L.hair+q.L.hat+(q.L.long?1:0),20,24,g=>{const s=haFanSpr(q.L,'f',false,false);g.fillStyle='rgba(6,60,80,.4)';g.fillRect(4,17,14,5);g.drawImage(s,0,14,20,12,0,2,20,12);const f=haFloat();g.drawImage(f,0,8,15,7,3,13,15,7);g.fillStyle=INK;g.fillRect(5,20,11,1)}),10,18);else put(q,haStand(q.L,q.v,q.fl),10,27)}}
function haStand(L,v,fl){return pxSpr('sd'+[L.shirt,L.skin,L.hair,L.hat,L.cap,L.brim,L.long?1:0,L.gl?1:0,L.num?1:0,v,fl?1:0].join(),20,30,g=>{g.fillStyle='rgba(8,10,12,.3)';g.fillRect(4,26,14,3);const s=haFanSpr(L,v,fl,false);g.drawImage(s,0,14,20,14,0,8,20,14);const P=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};P(5,22,10,6,INK);P(6,22,3,5,'#3a4660');P(11,22,3,5,'#3a4660');P(6,26,3,1,'#f4f1e8');P(11,26,3,1,'#f4f1e8')})}
function haPaintCrowd(cs,L,ox,oy){for(let p=0;p<cs.length;p++){const g=cs[p].getContext('2d');g.save();g.translate(-ox,-oy);for(const f of L)haStamp(g,f,p>0&&f.gp===p-1);g.restore()}}
let HA_CR=null;
function haCrowd(){const mk=()=>{const c=document.createElement('canvas');c.width=W;c.height=H;return c},L=haSeats().filter(f=>f.x>-12&&f.x<W+12&&f.y>0&&f.y<H+30);haLooks(HA_FANS);HA_CR=[mk(),mk(),mk()];haPaintCrowd(HA_CR,L,0,0);CROWD_A=HA_CR[0];CROWD_B=HA_CR[1];FANS=L.filter(f=>f.x>0&&f.x<W&&f.y>12&&f.y<H);FLAGFANS=[]}
const haPhase=now=>now<S.cheerUntil?1+(Math.floor(now/190)&1):0;
function haCrowdDraw(g,now){g.drawImage(HA_CR[haPhase(now)],0,0);
 if(S.wave&&now<S.wave.end){const a=lerp(-150,150,(now-S.wave.start)/(S.wave.end-S.wave.start));for(const f of FANS)if(Math.abs(f.ang-a)<7)haStamp(g,f,true)}}
function haCrowdLife(g,now){for(const f of S.fidg){if(f.f)haStamp(g,f.f,true)}
 const b=S.bb;if(b)for(const f of FANS)if(Math.abs(f.x-b.x)<16&&Math.abs(f.y-8-b.y)<16)haStamp(g,f,true);
 if(S.vendors)for(const v of S.vendors){const ph=now/1000*v.sp+v.ph,u=(Math.sin(ph)+1)/2,r=lerp(v.r0,v.r1,u),x=Math.round(HX+Math.sin(v.a*RAD)*r),y=Math.round(HY-Math.cos(v.a*RAD)*r);drawPlayer(g,x,y+4,HA_VEND,{legs:'run',arms:'down',frame:now/170,sp:.2,skin:SKINS[Math.round(Math.abs(v.a))%4],pants:'#3a4660',flip:v.a>0,vx:Math.sin(v.a*RAD)*Math.cos(ph),vy:-Math.cos(v.a*RAD)*Math.cos(ph)})
  g.fillStyle=INK;g.fillRect(x-7,y-10,14,6);g.fillStyle='#b8804a';g.fillRect(x-6,y-9,12,4);for(let i=0;i<3;i++){g.fillStyle='#f28a1e';g.fillRect(x-5+i*4,y-10,3,3);g.fillStyle='#ffc060';g.fillRect(x-5+i*4,y-10,1,1)}}
 // the ball the crowd bats about is a tangerine
 if(b){const h=Math.abs(Math.sin(b.ph))*14,s=haTangerine(5),x=Math.round(b.x),y=Math.round(b.y);g.fillStyle='rgba(8,10,12,.3)';g.fillRect(x-4,y+1,9,2);g.drawImage(s,x-(s.width>>1),y-s.height-6-Math.round(h))}
 for(const f of S.flashes){const a=now-f.t,x=f.x,y=f.y-6;g.fillStyle='#ffffff';if(a<45){g.fillRect(x-1,y-1,3,3);g.fillRect(x-4,y,9,1);g.fillRect(x,y-4,1,9)}else if(a<110)g.fillRect(x-1,y,3,1)}}
const HA_VEND={cap:'#2f8a3c',brim:'#fff1d6',jersey:'#2f8a3c',name:'VENDOR'};
// ---- the part of the stadium that runs past the main park layer, at the same pixel size as the rest of it: four strips ----
function haStrips(night,empty){const OL=PARK_OUTLINE,xs=OL.map(q=>q.x),ys=OL.map(q=>q.y),x0=Math.floor(Math.min(...xs))-3,x1=Math.ceil(Math.max(...xs))+3,y0=Math.floor(Math.min(...ys))-3,y1=Math.ceil(Math.max(...ys))+3,out=[];
 if(!empty&&!(HA_FANS&&HA_FANS.length&&HA_FANS[0].L)){haSeats();haLooks(HA_FANS)}H_NIGHT=night;const lt=night?[0x5a/255,0x64/255,0x94/255]:[1,0xf7/255,0xea/255];
 for(const[X,Y,X2,Y2]of[[x0,y0,x1,2],[x0,H-2,x1,y1],[x0,2,2,H-2],[W-2,2,x1,H-2]]){const w=X2-X,h=Y2-Y;if(w<4||h<4)continue;const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d'),im=g.createImageData(w,h),d=im.data,eg=night?g.createImageData(w,h):null,E=eg&&eg.data;
  for(let j=0;j<h;j++){const C=haCross(OL,Y+j+.5);for(let i=0;i<w;i++){if(!haIn(C,X+i+.5,2))continue;const q=harborCol(X+i+.5,Y+j+.5)||[158,154,148];const k=(j*w+i)*4;if(E&&H_EMIS){E[k]=q[0];E[k+1]=q[1];E[k+2]=q[2];E[k+3]=255}d[k]=q[0];d[k+1]=q[1];d[k+2]=q[2];d[k+3]=255}}
  g.putImageData(im,0,0);g.save();g.translate(-X,-Y);haDecor(g,[X,Y,X2,Y2]);g.restore();
  const side=Y>=0,cs=[c];if(!empty&&side){for(let p=0;p<2;p++){const n=document.createElement('canvas');n.width=w;n.height=h;n.getContext('2d').drawImage(c,0,0);cs.push(n)}haPaintCrowd(cs,HA_FANS.filter(f=>f.x>X-12&&f.x<X2+12&&f.y>Y&&f.y<Y2+30),X,Y)}
  const eC=E?document.createElement('canvas'):null;if(eC){eC.width=w;eC.height=h;eC.getContext('2d').putImageData(eg,0,0)}
  for(const n of cs){const q=n.getContext('2d');q.globalCompositeOperation='source-atop';q.fillStyle=`rgb(${lt.map(v=>Math.round(v*255)).join()})`;q.globalCompositeOperation='multiply';q.fillRect(0,0,w,h);q.globalCompositeOperation='destination-in';q.drawImage(c===n?haMask(d,w,h):haMask(d,w,h),0,0);q.globalCompositeOperation='source-over';if(eC)q.drawImage(eC,0,0)}
  out.push({x:X,y:Y,w,h,cs:cs.map(gpuCopy)})}
 out.push(haFrontLayer(night));
 H_NIGHT=false;return out}
let HA_MK=null;function haMask(d,w,h){if(HA_MK&&HA_MK.d===d)return HA_MK.c;const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d'),im=g.createImageData(w,h);for(let i=3;i<d.length;i+=4)im.data[i]=d[i];g.putImageData(im,0,0);HA_MK={d,c};return c}
let HA_STR=null,HA_STR_K='';const HA_STR_C=new Map();
function haStripsFor(){const e=S.mode==='bp'&&S.phase!=='title',k=(S.night?'n':'d')+(e?'e':S.opp);if(HA_STR&&HA_STR_K===k)return HA_STR;let v=HA_STR_C.get(k);if(!v){v=haStrips(!!S.night,e);HA_STR_C.set(k,v);if(HA_STR_C.size>2)HA_STR_C.delete(HA_STR_C.keys().next().value)}HA_STR=v;HA_STR_K=k;return v}
function drawHallaStrips(c,vx0,vy0,vw,vh,scale,now){for(const s of haStripsFor()){const a=Math.max(s.x,vx0),b=Math.max(s.y,vy0),a2=Math.min(s.x+s.w,vx0+vw),b2=Math.min(s.y+s.h,vy0+vh);if(a2<=a||b2<=b)continue;c.drawImage(s.cs[Math.min(haPhase(now),s.cs.length-1)],a-s.x,b-s.y,a2-a,b2-b,(a-vx0)*scale,(b-vy0)*scale,(a2-a)*scale,(b2-b)*scale)}}
