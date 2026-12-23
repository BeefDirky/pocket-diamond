// ---------- pitcher delivery: a fully procedural front-view sprite, posed every frame ----------
// T runs 0→1 through the windup (release at T=1) and 1→1.4 through the follow-through.
const PD={
 ty:[[0,0],[.14,-.3],[.3,-.6],[.48,-1],[.7,.4],[.85,1],[.95,1.5],[1,2],[1.12,4],[1.26,3.4],[1.4,1.2],[1.55,0]],
 tx:[[0,0],[.3,.5],[.5,1.1],[.75,-.4],[.95,-1.3],[1.12,-2.1],[1.4,-1],[1.55,0]],
 tw:[[0,1],[.24,.95],[.46,.66],[.64,.7],[.86,.95],[1,1.06],[1.14,.86],[1.4,.96],[1.55,1]],
 ff:[[0,-2,0],[.14,-2,0],[.28,-1.8,-.6],[.42,-1.2,-4.5],[.55,-1.5,-4.5],[.68,-3.4,-1.6],[.79,-5,2],[1.4,-5,2],[1.55,-2,0]],
 fk:[[0,-2,-3],[.14,-2,-3],[.28,-2,-4],[.42,-1.6,-9],[.55,-2.2,-8.5],[.68,-3.8,-5.6],[.79,-4.8,-2.4],[1,-5.2,-1.8],[1.4,-5,-2.2],[1.55,-2,-3]],
 pf:[[0,2,0],[.86,2,0],[1,1.9,-.5],[1.1,1.5,-2.2],[1.2,.4,-4.4],[1.3,-1.4,-2.6],[1.38,-1.8,.6],[1.44,-1.4,.6],[1.55,2,0]],
 pk:[[0,2,-3],[.46,2.4,-2.7],[.7,2.7,-2.6],[.98,2.5,-2],[1.1,2,-3],[1.2,.9,-4.4],[1.3,-.4,-3.4],[1.4,-.9,-2.6],[1.55,2,-3]],
 gh:[[0,-1,-8.5],[.14,-.3,-9.5],[.3,-.2,-11.5],[.5,-.3,-10.5],[.62,-3,-10.5],[.78,-6.5,-11.5],[.9,-6.8,-11],[1,-4,-9.5],[1.12,-2.2,-8],[1.4,-2.5,-8.5],[1.55,-1.5,-8.5]],
 th:[[0,.5,-8.5],[.14,.3,-9.5],[.3,.2,-11.5],[.5,.3,-10.5],[.62,3.5,-8],[.72,5.5,-6.5],[.83,6.2,-12],[.93,4.2,-17],[.975,2.2,-17.5],[1,.8,-14],[1.05,-.8,-9],[1.14,-3.2,-5],[1.25,-4.4,-3.8],[1.4,-3,-6],[1.55,1,-8.5]],
 te:[[0,2.5,-8],[.3,2.6,-10],[.5,2.6,-9.5],[.62,5,-9],[.72,6,-9],[.83,6.8,-10.5],[.93,6.4,-12.5],[.975,5,-13],[1,3.4,-12],[1.05,1.8,-10],[1.14,-.6,-8],[1.25,-1.6,-7],[1.4,0,-7.5],[1.55,2.5,-8]],
 sth:[[0,.5,-8.5],[.14,.3,-9.5],[.3,.2,-11.5],[.5,.3,-10.5],[.62,3.5,-8],[.72,5.5,-7],[.83,7.5,-8],[.93,8.5,-9.5],[.975,6.5,-10],[1,3,-10],[1.05,-1.5,-9.5],[1.14,-4.5,-7.5],[1.25,-5.5,-6],[1.4,-3,-6],[1.55,1,-8.5]],
 ste:[[0,2.5,-8],[.3,2.6,-10],[.5,2.6,-9.5],[.62,5,-9],[.72,6,-9.2],[.83,6,-10],[.93,6.6,-10.6],[.975,5.6,-10.5],[1,3,-10.5],[1.05,.5,-10],[1.14,-1.8,-9],[1.25,-2.6,-8],[1.4,0,-7.5],[1.55,2.5,-8]],
};
/* smooth curve through the keys: it keeps its speed through a key and only stops where the motion turns around */
function kfi(tr,T){const n=tr.length;if(T<=tr[0][0])return tr[0].slice(1);if(T>=tr[n-1][0])return tr[n-1].slice(1);
 let k=1;while(T>tr[k][0])k++;const a=tr[k-1],b=tr[k],h=b[0]-a[0],u=(T-a[0])/h,p=k>1?tr[k-2]:null,q=k<n-1?tr[k+1]:null,u2=u*u,u3=u2*u,out=[];
 for(let j=1;j<a.length;j++){const d=(b[j]-a[j])/h,d0=p?(a[j]-p[j])/(a[0]-p[0]):0,d1=q?(q[j]-b[j])/(q[0]-b[0]):0,m0=d0*d>0?2*d0*d/(d0+d):0,m1=d1*d>0?2*d1*d/(d1+d):0;
  out.push((2*u3-3*u2+1)*a[j]+(u3-2*u2+u)*h*m0+(3*u2-2*u3)*b[j]+(u3-u2)*h*m1)}
 return out}
/* how high each pitcher lifts his leg; with a runner on he uses a quick slide step */
const kickOf=p=>S.bases&&S.bases.some(Boolean)?.45:[.85,1,1.2,1.4][hash(p.name+'kick')&3];
function drawPlayerRaw(g,X,Y,T,o){
 o=o||{};const x=Math.round(X),y=Math.round(Y);
 const sk=o.skin||SKINS[1],pa=o.pants||'#eeeae0',f=o.flip?-1:1,fr=(((o.frame|0)%4)+4)%4;
 const legs=o.legs||'stand',arms=o.arms||'down';
 let u=0;if(legs==='shuffle')u=(fr===2?0:1);if(legs==='ready'||legs==='stride'||legs==='drive'||legs==='follow')u=1;if(legs==='run'&&(fr===1||fr===3))u=-1;
 const SC=o.sc||1.2,sc=v=>Math.round(v*SC);
 const R=(c,dx,dy,w,h,up)=>{g.fillStyle=c;const yy=dy+(up?u:0),x0=sc(dx),x1=sc(dx+w),y0=sc(yy),y1=sc(yy+h);g.fillRect(f>0?x+x0:x-x1+1,y+y0,Math.max(1,x1-x0),Math.max(1,y1-y0))};
 g.fillStyle='rgba(6,18,10,.3)';g.fillRect(x-5,y,11,1);g.fillRect(x-4,y+1,9,1);
 // legs
 if(legs==='stand'){R(pa,-3,-6,2,5);R(pa,1,-6,2,5);R(T.cap,-3,-2,2,1);R(T.cap,1,-2,2,1);R(SHOE,-3,-1,3,1);R(SHOE,1,-1,3,1)}
 else if(legs==='shuffle'){/* a lead-off side step: feet wide, the trail foot closes in, together, then out again */const w=[3,2,1,2][fr];
  R(pa,-1-w,-5,2,4);R(pa,w-1,-5,2,4);R(T.cap,-1-w,-2,2,1);R(T.cap,w-1,-2,2,1);R(SHOE,-2-w,-1,3,1);R(SHOE,w-1,-1,3,1)}
 else if(legs==='ready'){R(pa,-4,-5,2,4);R(pa,2,-5,2,4);R(T.cap,-4,-2,2,1);R(T.cap,2,-2,2,1);R(SHOE,-5,-1,3,1);R(SHOE,2,-1,3,1)}
 else if(legs==='kick'){R(pa,1,-6,2,5);R(SHOE,1,-1,3,1);R(pa,-4,-9,4,2);R(pa,-4,-7,2,3);R(SHOE,-5,-5,3,1)}
 else if(legs==='stride'){R(pa,-5,-5,2,4);R(SHOE,-6,-1,3,1);R(pa,2,-5,2,4);R(SHOE,3,-1,2,1)}
 else if(legs==='rock'){R(pa,1,-6,2,5);R(SHOE,1,-1,3,1);R(pa,-5,-5,2,4);R(SHOE,-6,-1,3,1)}
 else if(legs==='lift'){R(pa,1,-6,2,5);R(SHOE,1,-1,3,1);R(pa,-3,-7,2,3);R(pa,-4,-5,2,2);R(SHOE,-5,-4,3,1)}
 else if(legs==='drive'){R(pa,1,-5,2,4);R(SHOE,1,-1,3,1);R(pa,-4,-5,3,2);R(pa,-6,-4,2,2);R(SHOE,-8,-3,3,1)}
 else if(legs==='follow'){R(pa,-5,-5,2,4);R(SHOE,-6,-1,3,1);R(pa,2,-5,2,2);R(pa,3,-4,2,2);R(SHOE,4,-3,3,1)}
 else if(legs==='run'){
  if(fr===0){R(pa,-3,-6,2,3);R(pa,-4,-4,2,1);R(SHOE,-5,-3,3,1);R(pa,1,-6,2,4);R(pa,2,-3,2,2);R(SHOE,2,-1,3,1)}
  else if(fr===2){R(pa,1,-6,2,3);R(pa,2,-4,2,1);R(SHOE,2,-3,3,1);R(pa,-3,-6,2,4);R(pa,-4,-3,2,2);R(SHOE,-5,-1,3,1)}
  else{R(pa,-2,-7,2,6);R(pa,0,-7,2,5);R(SHOE,-2,-1,3,1);R(SHOE,0,-2,2,1)}
 }
 // torso
 R(T.jersey,-3,-12,7,1,1);R(T.jersey,-4,-11,9,1,1);R(T.jersey,-3,-10,7,2,1);R(T.jersey,-2,-8,5,1,1);R(BELT,-2,-7,5,1,1);R('#d9c27a',0,-7,1,1,1);R(T.cap,-1,-10,2,2,1);R(T.cap,-1,-12,3,1,1);R(T.cap,-4,-11,1,1,1);R(T.cap,4,-11,1,1,1);
 // head: neck, face, eyes
 if(o.back){R(sk,-1,-13,3,1,1);R('#2a2018',-2,-16,5,3,1);R(sk,-3,-15,1,1,1);R(sk,3,-15,1,1,1)}
 else{R(sk,-1,-13,3,1,1);R(sk,-2,-16,5,3,1);R(INK,-1,-15,1,1,1);R(INK,1,-15,1,1,1)}
 if(o.helmet){R(T.cap,-1,-19,3,1,1);R(T.cap,-2,-18,5,2,1);R(T.cap,-2,-16,5,1,1);R(T.brim,3,-17,1,3,1);R(T.brim,-2,-15,1,1,1);R('rgba(255,255,255,.45)',0,-19,1,1,1)}
 else if(o.back){R(T.cap,-1,-19,3,1,1);R(T.cap,-2,-18,5,2,1)}
 else{R(T.cap,-1,-19,3,1,1);R(T.cap,-2,-18,5,2,1);R(T.brim,-2,-16,6,1,1);R(T.jersey,0,-19,1,1,1)}
 // arms
 switch(arms){
  case'down':R(sk,-4,-10,1,3,1);R(sk,4,-10,1,3,1);if(o.glove)R(GLOVE,-5,-8,2,2,1);break;
  case'run':if(fr<2){R(sk,-5,-11,1,3,1);R(sk,4,-9,1,3,1);if(o.glove)R(GLOVE,-6,-12,2,2,1)}else{R(sk,-4,-9,1,3,1);R(sk,5,-11,1,3,1);if(o.glove)R(GLOVE,-5,-7,2,2,1)}break;
  case'ready':R(sk,-3,-9,1,2,1);R(sk,3,-9,1,2,1);if(o.glove)R(GLOVE,-3,-8,2,2,1);break;
  case'catch':R(sk,-4,-15,1,4,1);R(sk,4,-15,1,4,1);if(o.glove)R(GLOVE,-5,-17,2,2,1);break;
  case'recv':R(sk,-5,-11,2,1,1);R(sk,-7,-12,1,1,1);R(sk,3,-11,1,2,1);R(GLOVE,-8,-13,2,3,1);break;
  case'throw':R(sk,4,-16,1,5,1);R('#ffffff',4,-17,1,1,1);R(sk,-5,-11,1,2,1);if(o.glove)R(GLOVE,-7,-12,2,2,1);break;
  case'cockside':R(sk,4,-11,5,1,1);R(sk,9,-12,1,2,1);R(sk,-5,-11,1,2,1);R(GLOVE,-7,-12,2,2,1);break;
  case'relside':R(sk,-4,-10,8,1,1);R(sk,-5,-11,1,2,1);R(GLOVE,-6,-9,2,2,1);break;
  case'hoist':R(sk,-2,-20,1,4,1);R(sk,2,-20,1,4,1);R(GLOVE,-1,-22,3,3,1);break;
  case'set':R(sk,-2,-10,1,2,1);R(sk,2,-10,1,2,1);R(GLOVE,-1,-11,3,2,1);break;
  case'cock':R(sk,4,-16,1,5,1);R(sk,5,-17,1,1,1);R(sk,-5,-11,1,2,1);R(GLOVE,-7,-12,2,2,1);break;
  case'release':R(sk,3,-15,1,4,1);R(sk,2,-18,1,3,1);R(sk,-4,-11,1,2,1);R(GLOVE,-5,-10,2,2,1);break;
  case'break':R(GLOVE,-7,-12,2,2,1);R(sk,-5,-11,2,1,1);R(sk,4,-10,1,3,1);R(sk,5,-7,1,1,1);R('#ffffff',5,-6,1,1,1);break;
  case'follow':R(sk,2,-10,2,1,1);R(sk,0,-9,2,1,1);R(sk,-2,-8,2,1,1);R(sk,-3,-7,1,1,1);R(GLOVE,-3,-12,2,2,1);break;
  case'bat':R(sk,-3,-10,1,2,1);R(sk,3,-10,1,2,1);R(sk,1,-10,2,1,1);break;
  case'bunt':R(sk,-3,-10,1,2,1);R(sk,3,-10,1,2,1);R(sk,-2,-11,5,1,1);break;
  case'punch':R(sk,-4,-10,1,3,1);R(sk,4,-16,1,5,1);break;case'cheer':R(sk,-4,-16,1,5,1);R(sk,4,-16,1,5,1);break;
  case'proc':{ // throwing arm drawn every frame from a continuous path (shoulder → elbow → hand)
   const A=o.arm||{x:0,y:3},sx=4,sy=-11,gl=o.gloveAt||{x:-6,y:-11};
   R(sk,gl.x+1,gl.y+1,1,2,1);R(GLOVE,gl.x-1,gl.y,2,2,1);
   const L=Math.hypot(A.x,A.y)||1,ex=sx+A.x*.5+(-A.y/L)*1.4,ey=sy+A.y*.5+(A.x/L)*1.4;
   const seg=(x0,y0,x1,y1,c)=>{const n=Math.max(2,Math.ceil(Math.hypot(x1-x0,y1-y0)*1.4));for(let k=0;k<=n;k++)R(c,x0+(x1-x0)*k/n,y0+(y1-y0)*k/n,1,1,1)};
   seg(sx,sy,ex,ey,T.jersey);seg(ex,ey,sx+A.x,sy+A.y,sk);
   if(o.ball)R('#ffffff',sx+A.x,sy+A.y-1,1,1,1);
   break}
 }
}
function drawBat(g,bx,by,ang,hand,col,ls){drawBatAt(g,bx+(hand==='R'?1:-1)*2,by-12,ang,col,ls)}
function drawBatAt(g,hx,hy,ang,col,ls){
 // a tapered bat from the hands out: knob and dark grip, then the barrel thickening toward the end, with a light edge.
 // ls (0..1) shortens the whole bat when it's standing up toward the camera.
 col=col||'#d9b07a';ls=ls==null?1:ls;
 const L=Math.max(5,Math.round(15*ls)),cx=Math.cos(ang),cy=Math.sin(ang)*.8,lite=shade(col,.35),dark=shade(col,-.3);
 g.fillStyle='#2b2420';g.fillRect(Math.round(hx-cx),Math.round(hy-cy),1,1);// knob
 for(let k=0;k<=L;k++){const xx=Math.round(hx+cx*k),yy=Math.round(hy+cy*k),f=k/L;
  if(f<.27){g.fillStyle='#2b2420';g.fillRect(xx,yy,1,1);continue}
  g.fillStyle=col;g.fillRect(xx,yy,1,1);
  if(f>.5){g.fillStyle=dark;g.fillRect(xx,yy+1,1,1)}
  if(f>.68){g.fillStyle=col;g.fillRect(xx+(cx>0?0:1)*0,yy-1,1,1);g.fillStyle=lite;g.fillRect(xx,yy-1,1,1)}}
}
function drawBatFree(g,cx,cy,ang,col,ls){
 ls=ls==null?1:ls;for(let k=-7;k<=7;k++){const kk=k*ls,xx=Math.round(cx+Math.cos(ang)*kk),yy=Math.round(cy+Math.sin(ang)*kk*.8);g.fillStyle=k<-4?'#2b2420':col;g.fillRect(xx,yy,1,1);if(k>0)g.fillRect(xx,yy+1,1,1)}
}

