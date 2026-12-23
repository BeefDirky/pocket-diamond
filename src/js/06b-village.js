// ---------- shared pixel people and island pieces: a position hash, strollers on the concourse, thatch and tile roofs, onggi jars ----------
const vHash=(i,j)=>{let h=(i*73856093)^(j*19349663)^0x5bd1e995;h=Math.imul(h^(h>>>15),0x2c1b3c6d);h=Math.imul(h^(h>>>12),0x297a2d39);return(h^(h>>>15))>>>0};
const V_SHIRTS=['#e0781c','#ff9a1f','#f1ecdc','#2f7a3a','#3f82e6','#e0473d','#2b2b30','#f5c935','#a8c6d8'].map(x=>[parseInt(x.slice(1,3),16),parseInt(x.slice(3,5),16),parseInt(x.slice(5,7),16)]);
const V_SKIN=[[234,192,150],[214,166,120],[176,124,84],[60,40,30]];
// a fan strolling the concourse, on a 9px grid (null if this pixel isn't one)
function vPerson(wx,wy,pct){const ci=Math.floor(wx/9),cj=Math.floor(wy/9),h=vHash(ci*7+3,cj*13+1);if(h%100>=pct)return null;
 const ox=(h>>>8)%4,oy=(h>>>11)%3,dx=Math.floor(wx)-ci*9-ox,dy=Math.floor(wy)-cj*9-oy;
 if(dx>=1&&dx<=3&&dy>=3&&dy<=5){const c=V_SHIRTS[(h>>>14)%V_SHIRTS.length];return dy===5?c.map(v=>v*.78|0):c}
 if(dx===2&&dy===2)return (h>>>18)&1?V_SKIN[(h>>>19)&1]:[42,30,22];return null}
function vThatch(g,x,y,w,h,night,rr){// a low rounded thatch, roped down in a net against the island wind
 const base=night?'#454030':'#c9ae74',dark=night?'#353024':'#a68d58',lite=night?'#544c38':'#dcc590',rope=night?'#2e2a20':'rgba(110,86,46,.55)';
 g.fillStyle='rgba(0,0,0,.28)';g.beginPath();g.roundRect(x+2,y+2,w,h,Math.min(w,h)*.42);g.fill();
 g.fillStyle=dark;g.beginPath();g.roundRect(x,y,w,h,Math.min(w,h)*.42);g.fill();
 g.fillStyle=base;g.beginPath();g.roundRect(x+1,y+1,w-2,h-3,Math.min(w,h)*.4);g.fill();
 g.fillStyle=lite;g.beginPath();g.roundRect(x+2,y+1.5,w-6,h*.4,Math.min(w,h)*.3);g.fill();
 g.save();g.beginPath();g.roundRect(x,y,w,h,Math.min(w,h)*.42);g.clip();g.fillStyle=rope;
 for(let q=x+3;q<x+w;q+=4)g.fillRect(Math.round(q),y,1,h);for(let q=y+3;q<y+h;q+=4)g.fillRect(x,Math.round(q),w,1);g.restore()}
function vTile(g,x,y,w,h,night){// a giwa roof: ribbed tiles running off a white-capped ridge, eaves that lift at the corners
 const t1=night?'#2a2e34':'#5b626b',t2=night?'#32373e':'#6e7680',edge=night?'#1c1f24':'#3c4148',cap=night?'#8a8780':'#e2ded2';
 g.fillStyle='rgba(0,0,0,.3)';g.fillRect(x+2,y+2,w,h);
 g.fillStyle=edge;g.fillRect(x-1,y-1,w+2,h+2);g.fillRect(x-2,y-2,2,2);g.fillRect(x+w,y-2,2,2);g.fillRect(x-2,y+h,2,2);g.fillRect(x+w,y+h,2,2);
 for(let q=0;q<w;q++){g.fillStyle=q&1?t1:t2;g.fillRect(x+q,y,1,h)}
 g.fillStyle=edge;g.fillRect(x+2,y+h/2-1,w-4,2);g.fillStyle=cap;g.fillRect(x+2,y+h/2-1,w-4,1);g.fillRect(x+1,y+h/2-1.5,2,3);g.fillRect(x+w-3,y+h/2-1.5,2,3);
 g.fillStyle='rgba(255,255,255,.12)';g.fillRect(x,y,w,h/2-1)}
function vJars(g,x,y,n,night,rr){// jangdokdae: onggi jars of soy and bean paste on a stone platform
 g.fillStyle=night?'#3c3a38':'#8d877d';g.fillRect(x-1,y-1,n*4+1,9);
 for(let q=0;q<n;q++)for(let r2=0;r2<2;r2++){const jx=x+q*4+1,jy=y+r2*4+1;g.fillStyle=night?'#2e1c12':'#6b3d22';g.fillRect(jx,jy,3,3);g.fillStyle=night?'#3e2a1c':'#9a5a32';g.fillRect(jx,jy,1,1)}}
