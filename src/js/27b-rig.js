// ---------- jointed players: every limb is placed each frame, so motion flows instead of stepping between stills ----------
// Sprite units (x1.2 on screen), feet at y=0, up is negative, local +x is mirrored by o.flip.
function rigIK(a,b,l,bend){const dx=b[0]-a[0],dy=b[1]-a[1],D=Math.hypot(dx,dy)||.01,d=Math.min(D,2*l-.02),h=Math.sqrt(l*l-d*d/4)*bend;return[a[0]+dx/2-dy/D*h,a[1]+dy/2+dx/D*h]}
const rl2=(a,b,k)=>[a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k];
function rigMix(A,B,k){if(k<=0)return A;if(k>=1)return B;const o={...B};for(const n of['pel','ch','hd'])o[n]=rl2(A[n],B[n],k);for(const n of['ft','hn'])o[n]=[rl2(A[n][0],B[n][0],k),rl2(A[n][1],B[n][1],k)];o.sw=lerp(A.sw,B.sw,k);return o}
/* P: pel/ch = pelvis and shoulder centre, sw = shoulder width factor, hd = head offset, ft/hn = feet and hands ([0] is drawn behind),
   kb/eb = which way knees and elbows bend, look = where the face points (-1..1), bk = seen from behind, gl/ball = hand holding it */
/* the card characters' heads: turned a little (q), straight on (f) and from behind (b) */
const HEADS={
 q:{ax:9,brim:9,m:['.......kkkkkkk','.....kkccccccckk','...kkcccccccccck','..kcccccccccccck','.kkccccccccccccck','.kcccccccccccccck','.kcccccccccccccckkk','.kcccccccccccccccckk','.kccccccccccccccccck','.kkkkkkkkkkkkkkkkkkk','..kskssskssssksskk','..kskssskssssksskk','..kkssssssssssssk','...kksssssssssskk','....kkkkkkkkkkk']},
 f:{ax:9,brim:9,m:['......kkkkkkk','....kkccccccckk','...kccccccccccck','..kccccccccccccck','..kccccccccccccck','.kccccccccccccccck','.kccccccccccccccck','.kccccccccccccccck','.kccccccccccccccck','.kkkkkkkkkkkkkkkkk','..ksskssksssksssk','..ksskssksssksssk','..kksssssssssssk','...kksssssssskk','....kkkkkkkkkk']},
 b:{ax:9,brim:10,m:['......kkkkkkk','....kkccccccckk','...kccccccccccck','..kccccccccccccck','..kccccccccccccck','.kccccccccccccccck','.kccccccccccccccck','.kccccccccccccccck','.kccccccccccccccck','.kcccccchhhcccccck','..kcccckkkkkccccck','..kshhhhhhhhhhhsk','..kkhhhhhhhhhhkk','...kksssssssskk','....kkkkkkkkkk']}};
HEADS.f.m[10]=HEADS.f.m[11]='..kssskssskssssk';
/* the field players are a touch slimmer than the cards: two columns come out of every head */
for(const[v,a,b]of[['q',6,11],['f',4,12],['b',4,12]])HEADS[v].m=HEADS[v].m.map(r=>[...r].filter((c,i)=>i!==a&&i!==b).join(''));
const HDC=new Map(),SHD=new Map(),rshade=(c,k)=>{const q=c+k;let v=SHD.get(q);if(v===undefined){v=shade(c,k);SHD.set(q,v)}return v};
function headArt(T,sk,view,flip,helmet,mask){const key=T.cap+T.brim+T.jersey+sk+view+(flip?1:0)+(helmet?1:0)+(mask?1:0);let c=HDC.get(key);if(c)return c;if(HDC.size>300)HDC.clear();
 const H=HEADS[view],W=22;c=document.createElement('canvas');c.width=W;c.height=16;const g=c.getContext('2d'),pal={k:INK,c:T.cap,s:sk,h:'#2a2018'},put=(col,x,y,w,h)=>{g.fillStyle=col;g.fillRect(flip?W-x-w:x,y,w,h)};
 H.m.forEach((r,y)=>{for(let x=0;x<r.length;x++)if(r[x]!=='.')put(pal[r[x]],x+1,y,1,1)});
 const dk=shade(T.cap,-.22),lt=shade(T.cap,.22);
 if(view!=='b'){for(let y=6;y<9;y++)put(dk,3,y,1,1);put(dk,4,8,2,1);if(view==='q')put(T.brim===T.cap?dk:T.brim,9,8,8,1);else put(T.brim===T.cap?dk:T.brim,4,8,9,1)}
 put(shade(sk,-.15),view==='q'?5:4,12,view==='b'?0:2,1);
 if(helmet){put('rgba(255,255,255,.75)',view==='q'?10:9,2,2,1);put('rgba(255,255,255,.45)',view==='q'?12:11,3,1,1);
  if(view==='q'){put(INK,3,10,4,3);put(T.cap,4,9,2,3);put(dk,4,11,2,1)}else if(view==='f'){put(T.cap,3,10,1,2);put(T.cap,14,10,1,2)}}
 if(mask){put(GEAR,4,12,10,1);put(GEAR,4,10,1,3);put(GEAR,13,10,1,3);put(GEAR,8,12,2,2)}
 const k=ORDER.find(x=>TEAMS[x]===T),mk=k&&CAP_MARKS[k];
 if(mk&&view!=='b'){const mw=Math.max(...mk.m.map(r=>r.length)),mh=mk.m.length;let gx=Math.round((view==='q'?9.9:9)-mw/2),gy=Math.max(2,Math.round(5.2-mh/2));if(flip)gx=W-gx-mw;
  mk.m.forEach((r,y)=>{for(let x=0;x<r.length;x++)if(r[x]!=='.'){g.fillStyle=mk.p[r[x]];g.fillRect(gx+x,gy+y,1,1)}})}
 HDC.set(key,c);return c}
const handPx=(X,Y,h,flip)=>{const p=rigPt(h);return{x:Math.round(X)+(flip?-1:1)*p[0],y:Math.round(Y)+p[1]}};
const rigPt=p=>[p[0]*1.3,p[1]>-11?p[1]:-11+(p[1]+11)*1.35];
const uniCol=p=>p==='#eeeae0'||!p?'#f4f5f7':p==='#a9b0b5'?'#bfc6cd':p;
function rigDraw(g,X,Y,T,o,P){
 const x=Math.round(X),y=Math.round(Y),f=o.flip?-1:1,sk=o.skin||SKINS[1],U=uniCol(o.pants),UD=rshade(U,-.16),B=T===UMP?T.jersey:U,BD=rshade(B,-.16),tr=T.jersey,trD=rshade(tr,-.2);
 const R=(c,dx,dy,w,h)=>{g.fillStyle=c;g.fillRect(f>0?x+dx:x-dx-w+1,y+dy,w,h)};
 /* a limb: an ink rim first, then the colour, like the cards */
 const line=(a,b,w,h,cb)=>{const n=Math.max(1,Math.ceil(Math.max(Math.abs(b[0]-a[0]),Math.abs(b[1]-a[1]))));for(let k=0;k<=n;k++)cb(Math.round(a[0]+(b[0]-a[0])*k/n-w/2),Math.round(a[1]+(b[1]-a[1])*k/n-h/2),k/n)};
 const limb=(pts,w,cols)=>{for(let k=1;k<pts.length;k++)line(pts[k-1],pts[k],w,w,(X0,Y0)=>{R(INK,X0-1,Y0,w+2,w);R(INK,X0,Y0-1,w,w+2)});for(let k=1;k<pts.length;k++)line(pts[k-1],pts[k],w,w,(X0,Y0)=>R(cols[k-1],X0,Y0,w,w))};
 const box=(c,cx,cy,w,h)=>{const X0=Math.round(cx-w/2),Y0=Math.round(cy-h/2);R(INK,X0-1,Y0,w+2,h);R(INK,X0,Y0-1,w,h+2);R(c,X0,Y0,w,h);return[X0,Y0]};
 const kb=P.kb||[-1,-1],eb=P.eb||[1,1],ao=P.ao||[0,1],sw=P.sw,hw=P.hw==null?1.4:P.hw,[px,py]=P.pel,[cx,cy]=P.ch;
 if(!o.noShadow){const mx=Math.round((P.ay?(px+cx)/2:(P.ft[0][0]+P.ft[1][0])/2)*1.3);g.fillStyle='rgba(6,18,10,.3)';g.fillRect(x+f*mx-7,y,15,2);g.fillRect(x+f*mx-5,y+2,11,1)}
 const leg=i=>{const h=[px+(i?hw:-hw)*(P.hs||1),py+1.2],a=P.ft[i],k=P.kn&&P.kn[i]||rigIK(h,[a[0],a[1]-1.8],2.25,kb[i]),c=i?U:UD,A=rigPt(a),toe=P.toe==null?(i?.5:-.5):P.toe;
  limb([rigPt(h),rigPt(k),[A[0],A[1]-2.5]],3,[c,o.gear?GEAR:c]);const q=box(i?tr:trD,A[0]+toe,A[1]-1,4,2);if(!o.gear)R(rshade(tr,-.35),q[0],q[1]+1,4,1)};
 const arm=i=>{const s=[cx+(i?2.7:-2.7)*sw*(P.ss||1),cy+2.2],h=P.hn[i],e=P.el&&P.el[i]||rigIK(s,h,2.7,eb[i]),H=rigPt(h),E=rigPt(e),S0=rigPt(s);
  limb([S0,E,H],2,[i?tr:trD,sk]);
  if(o.glove&&P.gl===i){const q=box(GLOVE,H[0],H[1],5,5);R('#c8935a',q[0]+1,q[1],3,1);R(rshade(GLOVE,-.35),q[0]+1,q[1]+2,3,2)}
  else box(i?sk:rshade(sk,-.12),H[0],H[1],2,2);
  if(P.ball===i){const q=box('#ffffff',H[0],H[1]-2,2,2)}};
 for(const i of[0,1])if(!ao[i])arm(i);
 leg(0);leg(1);
 // torso: from the shoulders to the hips, however he leans
 const C=rigPt([cx,cy+1.6]),D=rigPt([px,py+.2]),dx=D[0]-C[0],dy=D[1]-C[1],L=Math.hypot(dx,dy)||1,ax=Math.abs(dy)/L,ay=Math.abs(dx)/L,tw=Math.max(3,Math.round((7.2*sw)*ax+2*ay)),th=Math.max(2,Math.round(6*ay+2*ax));
 line(C,D,tw,th,(X0,Y0)=>{R(INK,X0-1,Y0,tw+2,th);R(INK,X0,Y0-1,tw,th+2)});
 line(C,D,tw,th,(X0,Y0,k)=>R(k>.86?U:B,X0,Y0,tw,th));
 if(ay<.75){const M=(k,ox,w,h,c)=>{const X0=Math.round(C[0]+dx*k+ox-w/2),Y0=Math.round(C[1]+dy*k-1);R(c,X0,Y0,w,h)},lk=(P.look||0)*1.6;
  M(.84,0,tw,1,rshade(B,-.45));R(BD,Math.round(C[0]-tw/2),Math.round(C[1]),1,Math.max(1,Math.round(dy*.7)));
  if(o.gear&&!P.bk){M(.1,0,tw-2,4,GEAR);M(.45,0,tw-4,1,rshade(GEAR,.25))}
  else if(P.bk){M(.25,-1.5,2,3,tr);M(.25,1.5,2,3,tr)}
  else if(T!==UMP){M(.05,lk,3,1,tr);M(.32,lk,1,3,tr)}}
 // head
 const Hc=rigPt([cx+P.hd[0],cy]),lo=P.look||0,view=P.bk?'b':Math.abs(lo)<.4?'f':'q',hf=view==='q'?(lo<0?f>0:f<0):f<0,hx=x+f*Math.round(Hc[0]),hy=y+Math.round(Hc[1]+P.hd[1]*1.2)+(P.hy||0)+2,drawHead=()=>g.drawImage(headArt(T,sk,view,hf,o.helmet,o.gear&&!P.bk),hf?hx-12:hx-9,hy-15);
 drawHead();
 for(const i of[0,1])if(ao[i])arm(i);
}
/* the cards' bat: thin dark grip, fat barrel, ink rim. rim=0 for the blur behind a swing */
const BSPR=new Map();
function batAt(g,hx,hy,ang,col,ls,rim){const m=g.getTransform();if(m.a!==1||m.d!==1||m.b||m.c||(m.e%1)||(m.f%1))return batRaw(g,hx,hy,ang,col,ls,rim);
 const a=((Math.round(ang/RAD/3)%120)+120)%120,l=Math.round((ls==null?1:ls)*16),key=a+'.'+l+'.'+(rim===0?0:1)+col;let c=BSPR.get(key);
 if(!c){if(BSPR.size>500)BSPR.clear();c=document.createElement('canvas');c.width=c.height=56;batRaw(c.getContext('2d'),28,28,a*3*RAD,col,l/16,rim);BSPR.set(key,c)}
 g.drawImage(c,Math.round(hx)-28,Math.round(hy)-28)}
function batRaw(g,hx,hy,ang,col,ls,rim){col=col||'#d9b07a';const L=Math.max(6,Math.round(17*(ls==null?1:ls))),cx=Math.cos(ang),cy=Math.sin(ang)*.85,lt=rshade(col,.3),dk=rshade(col,-.28);
 const at=(k,fn)=>{const f=k/L,w=f<.3?1:f<.5?2:3;fn(Math.round(hx+cx*k-w/2),Math.round(hy+cy*k-w/2),w,f)};
 if(rim!==0)for(let k=-2;k<=L;k++)at(k,(X,Y,w)=>{g.fillStyle=INK;g.fillRect(X-1,Y,w+2,w);g.fillRect(X,Y-1,w,w+2)});
 for(let k=-2;k<=L;k++)at(k,(X,Y,w,f)=>{g.fillStyle=f<.28?'#3a3029':col;g.fillRect(X,Y,w,w);if(w>2&&rim!==0){g.fillStyle=lt;g.fillRect(X,Y,1,1);g.fillStyle=dk;g.fillRect(X+w-1,Y+w-1,1,1)}})}
function batFree(g,cx,cy,ang,col,ls){const s=ls==null?1:ls,a=s<0?ang+Math.PI:ang,m=Math.max(.35,Math.abs(s));batAt(g,cx-Math.cos(a)*8*m,cy-Math.sin(a)*7*m,a,col,m)}
/* a finished pose is painted once and stamped after that */
const RSPR=new Map();
function rigStamp(g,X,Y,T,o,key,mk){const m=g.getTransform();
 if(m.a!==1||m.d!==1||m.b||m.c||(m.e%1)||(m.f%1))return rigDraw(g,X,Y,T,o,mk());
 key+='|'+T.jersey+T.cap+T.brim+o.skin+o.pants+(o.flip?1:0)+(o.helmet?1:0)+(o.glove?1:0)+(o.gear?1:0);
 let c=RSPR.get(key);if(!c){if(RSPR.size>1400)RSPR.clear();c=document.createElement('canvas');c.width=64;c.height=52;rigDraw(c.getContext('2d'),32,42,T,o,mk());RSPR.set(key,c)}
 g.drawImage(c,Math.round(X)-32,Math.round(Y)-42)}

/* a pose worked out this frame: keyed by where its joints land, so slow or repeated motion reuses the drawing */
const jk=p=>p?Math.round(p[0]*4)*400+Math.round(p[1]*4):'';
function rigAuto(g,X,Y,T,o,P){rigStamp(g,X,Y,T,o,'A'+jk(P.pel)+'.'+jk(P.ch)+'.'+jk(P.hd)+'.'+jk(P.ft[0])+'.'+jk(P.ft[1])+'.'+jk(P.hn[0])+'.'+jk(P.hn[1])+'.'+Math.round(P.sw*12)+(P.kn?'k'+jk(P.kn[0])+'.'+jk(P.kn[1]):'')+(P.el?'e'+jk(P.el[0])+'.'+jk(P.el[1]):'')+'|'+P.gl+P.ball+(P.bk?1:0)+Math.sign(Math.round(P.look||0))+(P.ay?1:0)+(P.eb||'')+(P.ao||'')+(P.hs||'')+(P.ss||'')+(o.noShadow?1:0),()=>P)}
// ---- running: one stride is ph 0→1. sp: 0 walk, .5 jog, 1 sprint. view: 's' across the screen, 'f' toward the camera, 'b' away
function runPose(ph,sp,view,bk,arms){
 const ft=[],hn=[],kn=[],el=[],TAU=Math.PI*2,st=lerp(2.3,4.3,sp),duty=lerp(.6,.36,sp),lift=lerp(1.4,4.6,sp),bob=Math.abs(Math.sin(ph*TAU))*lerp(.3,1,sp),py=-6.4-bob+sp*.3,lean=view==='s'?lerp(.2,2,sp):0;
 const down=arms==='down';
 for(const i of[0,1]){let p=(ph+i*.5)%1;
  let fx,fy;if(p<duty){const u=p/duty;fx=lerp(st*.85,-st,u);fy=0}else{const u=(p-duty)/(1-duty),e=u*u*(3-2*u);fx=lerp(-st,st*.85,e);fy=-Math.sin(Math.PI*Math.pow(u,.75))*lift*(1-.25*u)}
  const s=-Math.cos((p-duty*.5+.25)*TAU+Math.PI/2),q=Math.sin((p+.25-duty*.5)*TAU);/* q: +1 leg forward */
  if(view==='s'){ft[i]=[fx+lean*.3,fy-(i?0:.5)];const a=-q,A=lerp(.45,1.15,sp);/* the arm swings against its leg */
   const sx=lean+(i?.4:-.4),sy=-11-bob;
   if(down){hn[i]=[sx+a*1.4,sy+5.2]}
   else{const th=a*A,ex=sx+Math.sin(th)*2.9,ey=sy+Math.cos(th)*2.7,fo=th+lerp(.7,1.55,sp);el[i]=[ex,ey];hn[i]=[ex+Math.sin(fo)*2.8,ey+Math.cos(fo)*2.8]}}
  else{const sg=i?1:-1,z=view==='f'?1:-1;ft[i]=[sg*1.75,Math.min(.6,fy*.95+z*fx*.24)];kn[i]=[sg*2.1,Math.min(ft[i][1]-2.6,lerp(py+2.9,py+2,clamp(q,0,1)))];const a=-q,sy=-11-bob;
   hn[i]=down?[sg*4.3,sy+4.6+a*.5]:[sg*(3.9-clamp(a,0,1)*1.9*sp),sy+3.4-a*lerp(1,2.6,sp)];el[i]=down?null:[sg*4.9,sy+2.6]}}
 return{pel:[lean*.15,py],ch:[lean,-12-bob+sp*.5],sw:view==='s'?.74:1,ss:view==='s'?.15:1,hw:view==='s'?.5:1.5,hd:[lean*.35,0],ft,hn,kb:[-1,-1],kn:view==='s'?null:kn,el:view==='s'&&down?null:el,eb:view==='s'?[1,1]:[1,-1],
  look:view==='s'?1:0,bk,ao:view==='s'?[0,1]:bk?[0,0]:[1,1],toe:view==='s'?.5:null}}
function drawRun(g,X,Y,T,o){const vx=o.vx,vy=o.vy;let view='s',bk=false,fl=!!o.flip;
 if(vx!=null){const ax=Math.abs(vx),ay=Math.abs(vy);bk=vy<-ax*.35;view=ax<ay*.45?(vy<0?'b':'f'):'s';fl=view==='s'?vx<0:false}
 const sp=Math.round(clamp(o.sp==null?(o.arms==='down'?.35:1):o.sp,0,1)*4)/4,ph=Math.floor(((((o.ph==null?(o.frame||0)/4:o.ph)%1)+1)%1)*16)/16;
 const gl=o.glove?(view==='s'?(fl?1:0):view==='f'?1:0):null;
 rigStamp(g,X,Y,T,{skin:o.skin,pants:o.pants,helmet:o.helmet,glove:!!o.glove,gear:o.gear,flip:fl},'R'+ph+view+(bk?1:0)+sp+o.arms+gl,()=>({...runPose(ph,sp,view,bk,o.arms),gl}));
 return{fl,view,ph,sp,gl,bk}}
function runGlove(X,Y,r,arms){const P=runPose(r.ph,r.sp,r.view,r.bk,arms),h=P.hn[r.gl||0];return handPx(X,Y,h,r.fl)}
/* strides follow the ground actually covered, so feet don't skate. id: who, (x,y) in feet */
const GAIT=new Map();
function gait(id,x,y,now){let G=GAIT.get(id);const dt=G?(now-G.at)/1000:0;
 if(!G||dt>.25||dt<0||Math.hypot(x-G.x,y-G.y)>9){G={x,y,at:now,ph:G?G.ph:Math.random(),vx:G?G.vx:0,vy:G?G.vy:-1,v:G?G.v:14};GAIT.set(id,G);return G}
 if(dt<.004)return G;
 const dx=x-G.x,dy=y-G.y,d=Math.hypot(dx,dy),v=d/dt,k=Math.min(1,dt*12);
 G.v+=(v-G.v)*k;if(d>.02){G.vx+=(dx/d-G.vx)*k;G.vy+=(-dy/d-G.vy)*k}
 G.ph=(G.ph+d/lerp(6.5,13,clamp((G.v-6)/16,0,1)))%1;G.x=x;G.y=y;G.at=now;return G}
const gaitO=G=>({ph:G.ph,sp:clamp((G.v-4)/15,0,1),vx:G.vx,vy:G.vy});

// ---- fielders (local -x is the glove side)
const FPOSE={
 stand:{pel:[0,-6.6],ch:[0,-12],sw:1,hd:[0,0],ft:[[-2,0],[2,0]],hn:[[-4.2,-7.2],[4.2,-7.2]],kb:[1,-1],eb:[1,-1],ao:[1,1]},
 set:{pel:[0,-5.5],ch:[0,-10.6],sw:1,hd:[0,.3],ft:[[-3.8,0],[3.8,0]],hn:[[-2.6,-5.4],[2.6,-5.4]],kb:[1,-1],eb:[1,-1],ao:[1,1]},
 low:{pel:[0,-4.7],ch:[0,-9.4],sw:1.02,hd:[0,.7],ft:[[-4.4,0],[4.4,0]],hn:[[-2.2,-3.6],[1.8,-4]],kb:[1,-1],eb:[1,-1],ao:[1,1]},
 scoop:{pel:[.6,-3.9],ch:[-.2,-7.6],sw:1.02,hd:[-.2,1.1],ft:[[-4.6,0],[4.6,-.6]],hn:[[-1.2,-.9],[.9,-2.2]],kb:[1,-1],eb:[1,-1],ao:[1,1]},
 gather:{pel:[.4,-5.7],ch:[.6,-11],sw:.9,hd:[0,.3],ft:[[-3,0],[3.2,0]],hn:[[.2,-9],[1.4,-9]],kb:[1,-1],eb:[1,-1],ao:[1,1]},
 up:{pel:[0,-6.7],ch:[-.2,-12.2],sw:.98,hd:[.2,.1],ft:[[-2.4,0],[2.4,-.4]],hn:[[-5.4,-18.6],[4.4,-12.6]],kb:[1,-1],eb:[-1,1],ao:[1,1]},
 reach:{pel:[-1,-5.4],ch:[-1.8,-10.9],sw:.95,hd:[-.3,.2],ft:[[-6,0],[3.6,-.4]],hn:[[-8,-11.4],[3,-9.4]],kb:[1,-1],eb:[1,-1],ao:[1,1],look:-1}};
function thrPose(u){/* a throw toward local +x... drawn with the glove side leading: u 0 gather, .72 release, 1 finish */
 const K=(t,ks)=>kfi(ks,t);
 return{pel:K(u,[[0,.6,-5.8],[.36,1.3,-6.2],[.72,-1,-5.6],[1,-2,-5.4]]),ch:K(u,[[0,.8,-11.2],[.36,1.6,-11.8],[.6,0,-11.7],[.72,-1.6,-11],[1,-3.4,-9.6]]),sw:K(u,[[0,.9],[.36,.78],[.72,1],[1,.85]])[0],hd:K(u,[[0,0,.2],[.72,-.3,.2],[1,-.4,.9]]),
  ft:[K(u,[[0,-2.6,0],[.2,-2.4,-2.6],[.45,-5,-1],[.56,-5.6,0],[1,-5.6,0]]),K(u,[[0,3.2,0],[.6,3.2,0],[.78,2.8,-1],[.92,1,-3.2],[1,-.6,-2]])],
  hn:[K(u,[[0,.2,-9],[.3,-4,-11.6],[.5,-7,-11.8],[.72,-3.6,-9],[1,-1.8,-8]]),K(u,[[0,1.4,-9],[.18,4,-7],[.34,7,-9],[.5,6.4,-14.2],[.62,4.4,-17],[.72,1,-16.4],[.8,-3.6,-12],[.9,-5.6,-7.4],[1,-5,-5]])],
  kb:[1,-1],eb:[1,u>.42&&u<.78?1:-1],ao:[1,1],look:-1,gl:0,ball:u<.72?1:null}}
function drawFig(g,X,Y,T,o,P,key){P.gl=0;if(key)rigStamp(g,X,Y,T,o,key,()=>P);else rigAuto(g,X,Y,T,o,P);return handPx(X,Y,P.hn[0],o.flip)}
const q12=k=>Math.round(clamp(k,0,1)*12)/12;

// ---- the hitter. Every hitter has his own setup (hand height, width, leg kick), taken from his name
const HSTY=new Map();
function hitStyle(b){let s=HSTY.get(b.name);if(!s){const h=hash(b.name+'hs');s={hh:[-12.4,-13.4,-11.4,-12.8][h&3],w:[2.8,3.5,2.3][(h>>>2)%3],kick:[1.3,2.6,4.6,3.4][(h>>>4)&3],wag:[1,1.5,.6][(h>>>6)%3],cr:[0,.6,-.3][(h>>>8)%3]};HSTY.set(b.name,s)}return s}
/* load 0..1: hands and weight go back as the front foot lifts. str 0..1: the stride comes down. T: ms since the swing began (null = none) */
function hitPose(st,now,ph,load,str,T,miss){
 const up=Math.sin(Math.PI*clamp(str<1?lerp(load*.5,1,str):1,0,1)),br=Math.sin(now/520+ph)*.22,wg2=(1-load)*st.wag;
 const kf=lerp(st.w,1.4,load*(st.kick>3?1:.45)),ff=[lerp(kf,st.w+1.5,str),-1.1-up*st.kick*(load>0?1:0)-str*.5],fb=[-st.w,0];
 let hands=[-6.3-load*.9+Math.sin(now/260+ph)*.5*wg2,st.hh-load*.5+Math.cos(now/260+ph)*.4*wg2+br];
 let pel=[-load*.9+str*.5,-5.9+st.cr*.5+br*.5],ch=[-load*.9,-11.5+st.cr+br],sw=.92-load*.08,hd=[.5+load*.5,.1],lk=1,bf=fb;
 if(T!=null&&T>=0){const k=(ks)=>kfi(ks,T);
  hands=k([[0,...hands],[34,-5.4,-8.8],[62,-.6,-6.6],[95,4.8,-6.8],[122,8,-8.8],[150,8.8,-10.4],[190,8.2,-11.2],[480,8,-11.2],[760,7.2,-9.8]]);
  pel=k([[0,...pel],[60,.7,-5.5],[110,1.1,-5.7],[180,1.4,-6],[480,1.3,-6],[760,.6,-6.3]]);
  ch=k([[0,...ch],[60,-.5,-11],[95,-.2,-11.1],[178,.9,-11.6],[480,.9,-11.6],[760,.4,-12]]);
  if(miss)ch=[ch[0]+.9*clamp((T-95)/120,0,1),ch[1]+.8*clamp((T-95)/120,0,1)];
  sw=k([[0,sw],[60,1.04],[110,1.06],[178,.86],[760,.92]])[0];hd=k([[0,...hd],[95,-.2,.6],[178,.1,.3],[480,.3,0]]);
  bf=k([[0,...fb],[50,-st.w,-.4],[110,-st.w+.6,-1],[180,-st.w+1,-1.1],[480,-st.w+.9,-.8],[760,-st.w,0]]);
 }
 return{pel,ch,sw,ss:-.8,hd,ft:[ff,bf],hn:[[hands[0]+.7,hands[1]+.9],hands],hs:-1,kb:[-1,-1],eb:[1,1],ao:[0,1],look:lk,hands}}
function hitBat(T){ // the bat's angle (deg) and how much of its length shows, by swing time
 if(T<0)return{A:-140,ls:.66};
 if(T<50){const u=T/50,e=u*u;return{A:-140-e*92,ls:lerp(.66,1,u)}}
 if(T<95){const u=(T-50)/45,e=u*u*(3-2*u);return{A:-232-e*128,ls:1}}
 if(T<185){const u=(T-95)/90,e=1-(1-u)*(1-u);return{A:-360-e*98,ls:lerp(1,.88,e)}}
 if(T<480)return{A:-458,ls:.88};
 const u=clamp((T-480)/280,0,1),e=u*u*(3-2*u);return{A:lerp(-458,-440,e),ls:.88}}
function buntPose(k,P0,now){const B={pel:[.4,-5.2],ch:[.8,-10.6],sw:1,ss:-.8,hd:[.4,.4],ft:[[4,-1.4],[-2.6,.2]],hn:[[8.4,-8.4],[3,-8]],hs:-1,kb:[-1,-1],eb:[1,1],ao:[0,1],look:1};const P=rigMix(P0,B,k);P.hands=P.hn[1];return P}
function drawHitter(g,X,Y,T,o,P,A,ls,col,ghost,front){const f=o.flip?-1:1,at=h=>{const p=handPx(X,Y,h,f<0);return[p.x,p.y]},mir=a=>(f>0?a:180-a)*RAD,h=at(P.hands);
 const back=!front&&A>-222;/* held up behind him: the bat is drawn before the body */
 if(back)batAt(g,h[0],h[1],mir(A),col,ls);
 rigAuto(g,X,Y,T,o,P);
 if(ghost){g.save();for(const q of ghost){const hh=at(q.h);g.globalAlpha=q.a;batAt(g,hh[0],hh[1],mir(q.A),col,q.ls,0)}g.restore()}
 if(!back)batAt(g,h[0],h[1],mir(A),col,ls);}
/* a hitter walking with his bat hanging from the near hand */
function drawCarry(g,X,Y,T,o,col){const r=drawRun(g,X,Y,T,{...o,arms:'down',sp:.25}),h=runPose(r.ph,r.sp,r.view,r.bk,'down').hn[1],f=r.fl?-1:1;const q=handPx(X,Y,h,r.fl);batAt(g,q.x,q.y,(f>0?160:20)*RAD,col,.8)}
/* a slow side step off the bag; u: 0..1 through one step */
const shufPose=u=>{const w=1.6+2.4*Math.abs(Math.cos(u*Math.PI));return{...FPOSE.set,ft:[[-w,0],[w,0]],pel:[0,-5.7-.4*Math.sin(u*Math.PI)]}};
/* per-player easing between poses, so nobody snaps from one to the next */
const FEASE=new Map();
function easeTo(id,to,now,rate){let e=FEASE.get(id);if(!e||now-e.at>600||now<e.at){e={v:to,at:now};FEASE.set(id,e);return to}const k=Math.min(1,(now-e.at)/1000*(rate||9));e.v+=(to-e.v)*k;e.at=now;return e.v}
/* every other player on screen (dugout, umpire, celebrations) asks for a named pose */
const LEGP={stand:'stand',ready:'set',shuffle:'set',lift:'stand',kick:'stand'};
const ARMP={down:null,ready:null,run:null,punch:[[-4.4,-8],[6.4,-17]],cheer:[[-6.8,-17.4],[6.8,-17.4]],heli:[[-6.8,-17.4],[6.8,-17.4]],hoist:[[-1.6,-19.6],[1.6,-19.6]],catch:[[-6.4,-17],[6.4,-17]],set:[[-.7,-8.6],[.9,-8.6]],recv:[[-8,-11],[3.6,-9]],bat:[[-1,-9],[1,-9]],bunt:[[-2,-9],[3,-9]],'throw':[[-6,-10],[5.6,-16]]};
function drawPlayer(g,X,Y,T,o){o=o||{};if(o.legs==='run'&&(o.arms==='run'||o.arms==='down'||!o.arms))return drawRun(g,X,Y,T,o);
 const L=LEGP[o.legs||'stand']||'stand',a=ARMP[o.arms||'down']||null,P={...FPOSE[L]};if(a){P.hn=a;P.eb=a[0][1]<-12?[-1,1]:[1,-1];if(a[1][1]<-12&&a[0][1]>=-12)P.eb=[1,1]}
 if(o.back)P.bk=true;P.gl=o.glove?0:null;rigStamp(g,X,Y,T,o,'N'+(o.legs||'')+(o.arms||'')+(o.back?1:0),()=>P)}
// ---- pitcher: the delivery's keys (PD) drove the old sprite; the same tracks place the new figure's joints
function drawPitcher(g,X,Y,T,o,t){
 const side=o.side,kf=o.kick==null?1:o.kick,k=n=>kfi(PD[n],t),[ty]=k('ty'),[tx]=k('tx'),[tw]=k('tw'),ff=k('ff'),fk=k('fk'),pf=k('pf'),pk=k('pk'),gh=k('gh'),th=k(side?'sth':'th'),te=k(side?'ste':'te');
 if(t<.76){const kk=kf<1?kf:lerp(1,kf,Math.sin(Math.PI*clamp((t-.2)/.56,0,1)));if(ff[1]<0)ff[1]*=kk;if(fk[1]<-3)fk[1]=-3+(fk[1]+3)*kk}
 const over=clamp((-th[1]-11)/6,0,1),turn=t>.16&&t<.66,hb=t>1.02&&t<1.32?Math.sin((t-1.02)/.3*Math.PI)*1.2:0,low=lerp(1.9,0,clamp((t-.5)/.25,0,1)),wide=p=>[(p[0]+tx)*1.12,p[1]+ty*.8+(p[1]<-7?low:0)];
 const H=wide(th),E=wide(te),G=wide(gh);if(over>0){H[0]+=over*4.6;E[0]+=over*2.2}
 const P={pel:[tx*.8,-6+ty*.6],ch:[tx,-12+ty*.8],sw:tw,hd:[t>1?-.3:0,hb],ft:[ff,pf],kn:[fk,pk],hn:[G,H],el:[null,E],eb:[1,-1],ao:[1,1],look:turn?-.6:0,gl:0,ball:t<.99?1:null,hw:1.7};
 rigAuto(g,X,Y,T,{...o,glove:true},P);
 if(t>.95&&t<1.12){const T0=t-.045,p0=kfi(side?PD.sth:PD.th,T0),[ax]=kfi(PD.tx,T0),[ay]=kfi(PD.ty,T0),ov=clamp((-p0[1]-11)/6,0,1),a=handPx(X,Y,[(p0[0]+ax)*1.12+ov*4.6,p0[1]+ay*.8],o.flip),b=handPx(X,Y,H,o.flip);g.globalAlpha=.45;g.fillStyle='#f4f1e8';for(let n=0;n<=8;n++)g.fillRect(Math.round(lerp(a.x,b.x,n/8))-1,Math.round(lerp(a.y,b.y,n/8))-1,2,2);g.globalAlpha=1}}
// ---- catcher in his crouch; o.reach (sprite px /1.2 from his feet) is where the mitt has to be
function drawCatcher(g,X,Y,T,o){const r=o.reach,m=r?[r.x*1.2/1.3,r.y*1.2]:o.target?[-1.4,-7.4]:[-3.6,-4.6],lean=r?clamp(m[0]*.22,-1.6,1.6):0,up=r?clamp((-m[1]-9)*.25,-.6,1.4):0;
 const P={pel:[lean*.5,-3.4],ch:[lean,-8.4-up],sw:1.02,hd:[lean*.3,.4],ft:[[-4.4,0],[4.4,0]],kn:[[-5.2,-4.4],[5.2,-4.4]],hn:[m,[3.4,-4.4]],eb:[1,-1],ao:[1,1],look:0,gl:0,hw:2};
 rigAuto(g,X,Y,T,{...o,glove:true,gear:true},P);if(o.held){const q=handPx(X,Y,m,false);g.fillStyle='#ffffff';g.fillRect(Math.round(q.x)-1,Math.round(q.y)-1,2,2)}}
// ---- on the ground: a dive with the glove out, a headfirst slide, or feet first
function drawDiver(g,X,Y,T,o,dir,lift){if(o.noGlove)return drawSlider(g,X,Y,T,o,dir,lift);
 rigDraw(g,X,Y-Math.round(lift),T,{...o,flip:dir<0,glove:true},{pel:[-4.6,-3.4],ch:[1.6,-4.6],sw:.9,hd:[2.6,1.6],hy:1,ft:[[-11,-2.4-lift*.4],[-9.6,-.4]],kn:[[-7.6,-3.4],[-7.2,-1.8]],hn:[[4,-.6],[11.4,-4.6]],el:[null,[7,-4.4]],ao:[0,1],look:1,gl:1,toe:-.5,ay:1})}
const SLP={
 h0:{pel:[-3,-6],ch:[1.4,-8.6],hd:[1.4,.6],ft:[[-6.4,0],[-1,-1]],kn:[[-4.6,-3.4],[-1,-4]],hn:[[6,-6.4],[7.4,-8]]},
 h1:{pel:[-4.6,-4.4],ch:[1.6,-5.8],hd:[2.6,1.2],ft:[[-10.6,-3.4],[-9.6,-1.6]],kn:[[-7.6,-4.2],[-7.2,-3]],hn:[[9.6,-3.4],[10,-5.4]]},
 h2:{pel:[-4.6,-3],ch:[1.6,-4.2],hd:[2.6,1.8],ft:[[-10.8,-1.6],[-9.6,0]],kn:[[-7.6,-2.8],[-7.2,-1.6]],hn:[[9.6,-1.6],[10.4,-3.2]]},
 f0:{pel:[-.6,-5.2],ch:[-2.6,-10.4],hd:[-.4,.2],ft:[[1.4,0],[6.4,-2.4]],kn:[[1.6,-3],[3.4,-4.6]],hn:[[-6,-7],[1.6,-8]]},
 f1:{pel:[-1.4,-3.8],ch:[-4,-8.4],hd:[-.6,.6],ft:[[3.6,-.8],[8.6,-3]],kn:[[2.6,-2.8],[4,-4.4]],hn:[[-8,-3],[-.6,-7]]},
 f2:{pel:[-1.6,-2.6],ch:[-4.6,-6.4],hd:[-1,1],ft:[[3.4,-.4],[10,-1.8]],kn:[[2,-3],[4.6,-3.2]],hn:[[-9,-.8],[-1.6,-6.4]]}};
function drawSlider(g,X,Y,T,o,dir,lift){const P=SLP[(o.head?'h':'f')+(o.trans===1?0:o.trans===2?1:2)];
 rigDraw(g,X,Y-Math.round(lift||0),T,{...o,flip:dir<0},{...P,sw:.92,ao:[0,1],look:1,eb:[1,1],hw:.6,toe:o.head?-.5:.5,ay:1})}
