// ---------- menu, lineup cards ----------
let lnView='mine',lnSel=null;
/* a player with no card of his own still gets the card-style pixel art, in his club's kit (cached like card art) */
function portrait(T,p,home){const k=ORDER.find(x=>TEAMS[x]===T)||S.you;
 return cardArt({id:'pl:'+k+':'+p.name,p,pit:p.pos==='SP'||p.pos==='RP',r:0},k)}
function renderCards(){
 const key=lnView==='mine'?S.you:S.opp,T=TEAMS[key],mine=lnView==='mine';
 $('lnTitle').textContent=`${T.city} ${T.name}`;
 $('lnMine').setAttribute('aria-pressed',String(mine));$('lnOpp').setAttribute('aria-pressed',String(!mine));
 lineupRender()}
$('lnMine').addEventListener('click',()=>{lnView='mine';lnSel=null;lfFlip=null;renderCards()});
$('lnOpp').addEventListener('click',()=>{lnView='opp';lnSel=null;lfFlip=null;renderCards()});
function rebuildPark(){NIGHT_MASK=null;NIGHT_BEAMS=null;setStadium();FIELD=buildField();SIGNS=buildSigns();DECOR=buildDecor();S.vendors=null;S.bb=null;S.fidg=[]}
function showScreen(id){if(id!=='scrLineup'&&$('scrLineup')&&!$('scrLineup').hidden&&typeof lfFlips!=='undefined'){lfFlips.clear();lfFlip=null}/* leaving the team page: every card is face up next time */qLeaving(id);roomLineupBack(id);roomKitRestore(id);if(pendingMode==='watch'&&id!=='scrTeams'){pendingMode=null;myTeamRestore()}/* backed out of picking a team to watch: your own club again */if(pendingMode==='brand'&&id!=='scrTeams')brandCancel();if(id==='scrTeams'&&pendingMode==='brand'){$('tsPrev').hidden=$('tsNext').hidden=false}
 document.body.classList.toggle('lnTeam',id==='scrLineup'&&!pregame&&!lineFromPause);if(id&&id!==showScreen.last)track('screen_viewed',{screen:id});showScreen.last=id;if(id==='scrTeams'&&!pendingMode&&!parkFromBP){$('playGo').hidden=true;const h=document.querySelector('#scrTeams h1');if(h)h.innerHTML='CLUBS<small>SELECT YOUR TEAM</small>'}if(id==='scrMain'||id==='scrSingle')pendingMode=null;for(const k of['scrMain','scrSingle','scrAbout','scrTeams','scrLineup','scrHow','scrOpts','scrPause','scrCards','scrPick','scrBracket','scrOnline','scrAcct','scrSpons','scrShop','scrMulti','scrQueue','scrBoard','scrFb','scrLegal','scrPlay','scrFriends','scrTourney','scrHist','scrFrProf','scrAdmin'])$(k).hidden=k!==id;if(id==='scrShop')shopRender();if(id==='scrSpons')adsRender();if(id==='scrAcct')acRender();if(id==='scrOpts')syncOpts();if(id==='scrCards')renderBinder();if(id==='scrLineup'){lnSel=null;lfFlip=null;renderCards()}$('title').scrollTop=0}
const isDesk=()=>isLandscape();
// PC menu scale: 1 at about 720 px tall (1.5 on 1080p), up to 1.65 on big screens (never wider than the screen allows);
// the main menu grows a fifth as much (1.1 on 1080p)
function uiZoom(){const z=Math.max(1,Math.min(1.65,innerHeight/720,innerWidth/1080));const r=document.documentElement.style;r.setProperty('--uiZ',z.toFixed(3));r.setProperty('--uiZm',(innerHeight<620?Math.max(.8,Math.min(1.35,innerHeight/345)):Math.min(1,innerHeight/760)+(z-1)*.2+Math.max(0,innerHeight/1000-1)*.8).toFixed(3));
 const h=Math.max(.85,Math.min(1.7,innerHeight/800,innerWidth/1280));r.setProperty('--hz',(Math.abs(h-1)<.07?1:h).toFixed(3));/* the in-game panels, landscape */
 const p=innerWidth>=640?Math.max(1,Math.min(1.6,innerWidth/600,innerHeight/860)):1;r.setProperty('--pz',p.toFixed(3))}/* tablets held upright: menus and panels */
uiZoom();addEventListener('resize',uiZoom);
/* the inning strip hangs right under the score bug, whatever size that is on this screen */
function bugStrip(){const b=document.querySelector('.bug'),p=document.querySelector('.pcBox'),h=b.getBoundingClientRect().height;if(!h)return;p.style.top=Math.round(b.offsetTop+h-1)+'px';p.style.width=b.offsetWidth+'px';p.style.boxSizing='border-box'}
if(window.ResizeObserver)new ResizeObserver(bugStrip).observe(document.querySelector('.bug'));addEventListener('resize',()=>requestAnimationFrame(bugStrip));
// any landscape screen: the park fills it, controls float on top
{let lastK=null;const chk=()=>{const k=isWide()+'|'+isDesk()+'|'+isPhoneLand();if(k!==lastK){lastK=k;applyWide()}};addEventListener('resize',chk);addEventListener('resize',()=>requestAnimationFrame(bpLayout));addEventListener('orientationchange',chk);if(window.visualViewport)visualViewport.addEventListener('resize',chk)}
/* full-screen batting practice: measure where the pitch buttons end and stack AUTO/INFO, then the info boxes, above them */
function bpLayout(){const bar=document.querySelector('.acts .bpBar');if(!document.body.classList.contains('bpMode')||!isDesk()||isPhoneLand()||!bar)return;
 const r=bar.getBoundingClientRect();if(!r.height)return;const a=Math.round(innerHeight-r.top+8),ab=$('autoBtn').getBoundingClientRect().height||28;
 document.body.style.setProperty('--bpA',a+'px');document.body.style.setProperty('--bpM',Math.round(a+ab+10)+'px')}
const isPhoneLand=()=>isDesk()&&innerHeight<=520;/* a phone on its side: PC layout, phone-style pitch menu */
function applyWide(){document.querySelector('.app').classList.toggle('phoneLand',isPhoneLand());if(!isPhoneLand()&&document.body.classList.contains('bpPopOpen')&&typeof bpPop==='function')bpPop(false);$('stage').classList.toggle('land',isWide());document.querySelector('.app').classList.toggle('wideApp',isWide()&&!isDesk());document.querySelector('.app').classList.toggle('deskApp',isDesk());requestAnimationFrame(()=>{resize();bpLayout()})}
function syncOpts(){$('optBpWaitRow').hidden=!(S.mode==='bp'&&S.phase!=='title');for(const b of $('optBpWait').children)b.setAttribute('aria-pressed',String((b.dataset.v==='wait')===!!OPT.bpWait));for(const b of $('optBallCam').children)b.setAttribute('aria-pressed',String((b.dataset.v==='on')===(OPT.ballCam!==false)));for(const b of $('optZone').children)b.setAttribute('aria-pressed',String((b.dataset.v==='on')===(OPT.zone!==false)));for(const b of $('optTime').children)b.setAttribute('aria-pressed',String(b.dataset.v===OPT.time));for(const[id,k]of[['vMusic','music'],['vCrowd','crowd'],['vSfx','sfx']]){$(id).value=OPT[k];$(id+'V').textContent=OPT[k]}}
for(const[id,k]of[['vMusic','music'],['vCrowd','crowd'],['vSfx','sfx']])$(id).addEventListener('input',e=>{OPT[k]=+e.target.value;$(id+'V').textContent=OPT[k];ensureAudio();applyVolumes();saveOpts()});
function decideTime(){const n=OPT.time==='night'?true:OPT.time==='day'?false:Math.random()<.55;if(n!==S.night){S.night=n;if(FIELD)SIGNS=buildSigns()}}
const setTime=v=>{OPT.time=v;saveOpts();syncOpts();decideTime()};
$('optTime').addEventListener('click',e=>{const b=e.target.closest('button');if(b)setTime(b.dataset.v)});
/* batting cage only: wait for the last ball hit to stop (and the ball cam to close) before the next pitch */
$('optBpWait').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;OPT.bpWait=b.dataset.v==='wait';saveOpts();syncOpts()});
$('optZone').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;OPT.zone=b.dataset.v==='on';saveOpts();syncOpts()});
$('optBallCam').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;OPT.ballCam=b.dataset.v==='on';saveOpts();syncOpts()});// batting practice corner camera
let optsFromGame=false,pausedAt=0,lineFromPause=false;
const canPause=()=>!(S.online&&S.online.inGame)&&S.phase!=='title'&&S.phase!=='over'&&!S.paused&&$('title').hidden&&$('over').hidden;
const canMenu=()=>onlineGame()&&S.phase!=='over'&&!S.olMenu&&$('title').hidden&&$('over').hidden;
function olMenuOpen(){if(!canMenu())return;S.olMenu=true;document.querySelector('#scrPause h1').innerHTML='GAME <span>MENU</span>';
 $('pauseInfo').textContent=`Online games can't pause: the game keeps going while this is open.${S.online.ranked?' Leaving a ranked game is a loss.':''}`;
 $('pQuit').querySelector('span').textContent=S.online.ranked?'Forfeit':'Leave';$('title').hidden=false;showScreen('scrPause');pauseLook()}
function olMenuClose(){if(!S.olMenu)return;S.olMenu=false;optsFromGame=false;$('title').hidden=true;showScreen('scrMain');pauseLook()}
function pauseGame(){if(canMenu()){olMenuOpen();return}if(!canPause())return;document.querySelector('#scrPause h1').innerHTML='GAME <span>PAUSED</span>';$('pQuit').querySelector('span').textContent=S.rkBot?'Forfeit':'Quit';S.paused=true;pausedAt=performance.now();
 const y=TEAMS[S.you],o=TEAMS[S.opp];$('pauseInfo').textContent=`${S.rkBot?`Ranked vs CPU level ${S.rkBot.lv} (leaving is a loss)`:S.mode==='full'?'Full game':'Arcade'} · ${o.name} ${S.target||0}, ${y.name} ${S.runs||0} · ${S.mode==='full'?(S.half==='top'?'Top':'Bottom'):'Bottom'} of the ${ord(S.inning||1)}`;
 try{if(AC&&AC.state==='running')AC.suspend()}catch(e){}
 $('title').hidden=false;showScreen('scrPause');pauseLook()}
function resumeGame(){if(S.olMenu){olMenuClose();return}if(!S.paused)return;const gap=performance.now()-pausedAt;
 if(S.pitch&&S.pitch.releaseAt)S.pitch.releaseAt+=gap;if(S.pitch&&S.meterT0)S.meterT0+=gap;if(S.swing){S.swing.at+=gap;if(S.swing.contactAt)S.swing.contactAt+=gap}
 for(const k of['cheerUntil','fwUntil','umpPunch','flame','wildUntil'])if(S[k])S[k]+=gap;
 S.paused=false;optsFromGame=false;$('title').hidden=true;showScreen('scrMain');try{if(AC&&AC.state!=='running'&&AC.state!=='closed')AC.resume()}catch(e){}pauseLook()}
function openOptionsInGame(){if(S.phase==='title'||S.phase==='over'){showScreen('scrOpts');return}if(!S.paused)pauseGame();optsFromGame=true;showScreen('scrOpts')}
/* while paused (or the online game menu is open) only the menu can be pressed; the game behind it is blurred */
function pauseLook(){const on=!!(S.paused||S.olMenu)&&!$('title').hidden;document.body.classList.toggle('gPause',on)}
setInterval(pauseLook,200);
$('optBack').addEventListener('click',()=>{if(optsFromGame&&(S.paused||S.olMenu)){optsFromGame=false;showScreen('scrPause')}else showScreen('scrMain')});
$('pauseBtn').addEventListener('click',e=>{e.stopPropagation();pauseGame()});
$('pauseBtn').addEventListener('pointerdown',e=>e.stopPropagation());
$('resume').addEventListener('click',resumeGame);
$('pOpts').addEventListener('click',()=>{optsFromGame=true;showScreen('scrOpts')});
$('pLine').addEventListener('click',()=>{lineFromPause=true;showScreen('scrLineup')});
$('pQuit').addEventListener('click',()=>{if(S.olMenu&&onlineGame()){const o=S.online;S.olMenu=false;$('title').hidden=true;showScreen('scrMain');olForfeit(o,o.ranked?'You forfeited the game.':'You left the game.');return}S.paused=false;S.olMenu=false;optsFromGame=false;try{if(AC&&AC.state!=='running'&&AC.state!=='closed')AC.resume()}catch(e){}toTitle()});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&!onlineGame())pauseGame()});
document.querySelectorAll('[data-go]').forEach(b=>b.addEventListener('click',()=>{const toMenu=b.dataset.go==='scrMain'||b.dataset.go==='scrSingle';if(parkFromBP&&toMenu){backToCage();return}if(lineFromPause&&S.paused&&toMenu){lineFromPause=false;showScreen('scrPause');return}showScreen(b.dataset.go)}));
// on PC the pitch-type panel is taller than the swing buttons and would cover AUTO and INFO: while it shows, they move to its left
{const pa=document.querySelector('.app>.pacts'),ib=$('infoBtn'),ab=$('autoBtn'),sk=$('skipBtn');
 const clr=()=>{for(const e of[ib,ab,sk])e.style.bottom=e.style.right=''};
 const place=()=>{const app=document.querySelector('.app'),on=app&&app.classList.contains('deskApp')&&!document.body.classList.contains('bpMode')&&pa&&getComputedStyle(pa).display!=='none';
  if(!on)return clr();const r=pa.getBoundingClientRect(),st=(ib.offsetParent||document.body).getBoundingClientRect();
  const b=Math.round(st.bottom-r.bottom+4)+'px',ri=Math.round(st.right-r.left+10);ib.style.bottom=ab.style.bottom=b;ib.style.right=ri+'px';const w=ib.getBoundingClientRect().width+8;ab.style.right=Math.round(ri+w)+'px';sk.style.right=app.classList.contains('phoneLand')?Math.round(ri+w*2)+'px':''};
 if(pa&&window.ResizeObserver)new ResizeObserver(place).observe(pa);addEventListener('resize',place)}
