// ---------- shared pixel pieces: a position hash, strollers on the concourse, onggi jars ----------
const vHash=(i,j)=>{let h=(i*73856093)^(j*19349663)^0x5bd1e995;h=Math.imul(h^(h>>>15),0x2c1b3c6d);h=Math.imul(h^(h>>>12),0x297a2d39);return(h^(h>>>15))>>>0};
const V_SHIRTS=['#e0781c','#ff9a1f','#f1ecdc','#2f7a3a','#3f82e6','#e0473d','#2b2b30','#f5c935','#a8c6d8'].map(x=>[parseInt(x.slice(1,3),16),parseInt(x.slice(3,5),16),parseInt(x.slice(5,7),16)]);
const V_SKIN=[[234,192,150],[214,166,120],[176,124,84],[60,40,30]];
// a fan strolling the concourse, on a 9px grid (null if this pixel isn't one)
function vPerson(wx,wy,pct){const ci=Math.floor(wx/9),cj=Math.floor(wy/9),h=vHash(ci*7+3,cj*13+1);if(h%100>=pct)return null;
 const ox=(h>>>8)%4,oy=(h>>>11)%3,dx=Math.floor(wx)-ci*9-ox,dy=Math.floor(wy)-cj*9-oy;
 if(dx>=1&&dx<=3&&dy>=3&&dy<=5){const c=V_SHIRTS[(h>>>14)%V_SHIRTS.length];return dy===5?c.map(v=>v*.78|0):c}
 if(dx===2&&dy===2)return (h>>>18)&1?V_SKIN[(h>>>19)&1]:[42,30,22];return null}
function vJars(g,x,y,n,night,rr){// jangdokdae: onggi jars of soy and bean paste on a stone platform
 g.fillStyle=night?'#3c3a38':'#8d877d';g.fillRect(x-1,y-1,n*4+1,9);
 for(let q=0;q<n;q++)for(let r2=0;r2<2;r2++){const jx=x+q*4+1,jy=y+r2*4+1;g.fillStyle=night?'#2e1c12':'#6b3d22';g.fillRect(jx,jy,3,3);g.fillStyle=night?'#3e2a1c':'#9a5a32';g.fillRect(jx,jy,1,1)}}
