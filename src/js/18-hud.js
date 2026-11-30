// the player line in the at-bat / pitching boxes (the club's logo sits faded in the box's background)
function muSet(id,k,txt,tags,pre){const el=$(id);el.textContent='';const box=el.closest('.mu');if(box){box.style.setProperty('--tc',TEAMS[k].jersey);box.style.setProperty('--tc2',TEAMS[k].cap);/* the club's logo, faded into the box from the left */if(box.dataset.lk!==k&&LOGO_URL[k]){box.dataset.lk=k;box.style.setProperty('--muLogo',`url(${LOGO_URL[k]})`)}}
 if(pre){const o=document.createElement('span');o.className='muOrd';o.textContent=pre;el.appendChild(o)}
 const nm=document.createElement('span');nm.className='muNm';nm.textContent=txt;el.appendChild(nm);
 for(const t of tags||[])if(t){const sp=document.createElement('span');sp.className='muTag';sp.textContent=t;el.appendChild(sp)}}
// a row of stat cells like a broadcast graphic: small label over a big value
const muStats=L=>`<span class="muStats">${L.map(([k,v])=>`<span class="muSt"><i>${k}</i>${v}</span>`).join('')}</span>`;
// ---------- HUD ----------
function banner(t,s,tone){if(OPT.info===false&&['windup','pitch','play','call','result'].includes(S.phase))return;$('bt').textContent=t;$('bs').textContent=s||'';$('banner').dataset.tone=tone||'';$('banner').hidden=false}
function hideBanner(){$('banner').hidden=true}
/* a player who has finished their first inning: the beginner hints (SWING "or tap anywhere", EARLY / LATE on the meter) go away */
let PD_VET=false;try{PD_VET=localStorage.getItem('pd-vet')==='1';
 /* anyone who already has games on this device (from before this was remembered) counts too */
 if(!PD_VET){const h=localStorage.getItem('pd-history'),w=JSON.parse(localStorage.getItem('pd-wallet')||'null');if((h&&h.length>4)||localStorage.getItem('pd-pstats')||(w&&w.earned>0)){PD_VET=true;localStorage.setItem('pd-vet','1')}}}catch(e){}
const pdVet=()=>PD_VET;
function pdVetSync(){document.body.classList.toggle('pdVet',PD_VET);const t=$('tRead');if(PD_VET&&t&&/^Timing shows/.test(t.textContent))t.textContent=''}
function pdVetCheck(){if(PD_VET||S.mode==='bp'||S.phase==='title')return;if(S.inning>=2){PD_VET=true;try{localStorage.setItem('pd-vet','1')}catch(e){}pdVetSync()}}
pdVetSync();
function showTiming(err){
 const a=Math.abs(err);
 const label=a<=WIN*PERFK?'PERFECT':a<=WIN*GOODK?'GOOD':a<=WIN?(err<0?'EARLY':'LATE'):(err<0?'WAY EARLY':'WAY LATE');
 /* once you've played your first inning the meter just shows the number */
 $('tRead').textContent=`${pdVet()?'':label+' '}${err>0?'+':''}${Math.round(err)}ms`;
 const mk=$('mk');mk.hidden=false;mk.style.left=`${50+clamp(err,-180,180)/180*50}%`;
}
function logPA(b,desc,good){
 const li=document.createElement('li');
 li.innerHTML=`<span class="inn">${S.mode==='full'?(S.half==='top'?'▲':'▼'):''}${ord(S.inning)}</span><span><span class="who"></span> <span class="what${good?' h':''}"></span></span>`;
 li.querySelector('.who').textContent=b.name;li.querySelector('.what').textContent=desc;
 const log=$('log');const empty=log.querySelector('.empty');if(empty)empty.remove();
 log.prepend(li);while(log.children.length>14)log.lastChild.remove();
}
function bulbs(id,n,on,cls){$(id).innerHTML=Array.from({length:n},(_,i)=>`<i class="bulb ${cls}${i<on?' on':''}"></i>`).join('')}
function updateHUD(){document.body.classList.toggle('bpMode',S.mode==='bp'&&S.phase!=='title');requestAnimationFrame(()=>{if(typeof bpLayout==='function')bpLayout()});
 const you=TEAMS[S.you],opp=TEAMS[S.opp],n=S.totalInn;
 const started=S.phase!=='title';
 let h='<tr><th></th>';for(let i=0;i<n;i++)h+=`<th>${i+1}</th>`;h+='<th>R</th><th>H</th><th>E</th></tr>';
 h+=`<tr><td class="tname"><img alt="" src="${LOGO_URL[S.opp]}"><span title="${opp.city} ${opp.name}">${ABBR[S.opp]}</span></td>`;
 for(let i=0;i<n;i++){const sh=started&&(S.mode==='arcade'||i<S.inning);const cur=S.mode==='full'&&i===S.inning-1&&S.half==='top'&&S.phase!=='over';h+=`<td class="${cur?'now':''}">${sh?(S.oppLine[i]??0):''}</td>`}
 h+=`<td class="tot">${started?S.target:''}</td><td>${started?S.oppHits:''}</td><td>${started?(S.errs||0):''}</td></tr>`;
 h+=`<tr><td class="tname"><img alt="" src="${LOGO_URL[S.you]}"><span title="${you.city} ${you.name}">${ABBR[S.you]}</span></td>`;
 for(let i=0;i<n;i++){const cur=i===S.inning-1&&S.half==='bot'&&S.phase!=='over';const shown=started&&(i<S.inning-1||(i===S.inning-1&&S.half==='bot'));h+=`<td class="${cur&&started?'now':''}">${shown?S.youLine[i]:''}</td>`}
 h+=`<td class="tot">${started?S.runs:''}</td><td>${started?S.hits:''}</td><td>${started?S.myErrs:''}</td></tr>`;
 $('line').innerHTML=h;
 {const setSc=(id,k,runs)=>{const el=$(id);el.style.setProperty('--c',TEAMS[k].jersey);el.querySelector('span').textContent=ABBR[k];el.querySelector('b').textContent=started?runs:'';el.classList.toggle('up',started&&batKey()===k)};
  setSc('bsA',S.opp,S.target);setSc('bsH',S.you,S.runs)}
 bulbs('lb',3,S.balls,'b');bulbs('ls',2,S.strikes,'s');bulbs('lo',2,Math.min(2,S.outs),'o');
 const hrTrot=S.phase==='play'&&S.play&&S.play.hrFired;
 for(let k=1;k<=3;k++)if(!S.baseChase)$('d'+k).classList.toggle('on',!hrTrot&&!!S.bases[k-1]);
 const b=curBatter(),p=pitcher();
 $('abTeam').textContent='AT BAT';$('pTeam').textContent=S.mode==='bp'&&S.phase!=='title'?'PITCHING MACHINE':`PITCHING${pitching()?' (YOU)':''}`;
 const pit=pitching();$('actsBat').hidden=pit;$('actsPitch').hidden=!pit;if(pit){const A=arsOf(pitcher());for(const pb of document.querySelectorAll('#actsPitch .pbtn[data-k]')){const i=A.indexOf(pb.dataset.k);pb.hidden=i<0;if(i>=0){pb.querySelector('small').textContent=i+1;pb.style.order=i}}/* laid out in key order: 1 2 3 4, not the fixed order of the markup */
  $('actsPitch').style.gridTemplateColumns=isWide()?'':`repeat(${A.length},1fr)`}$('muPit').classList.toggle('canPen',canPen());document.querySelector('.meter').hidden=pit;
 for(const pb of document.querySelectorAll('#actsPitch .pbtn'))pb.disabled=S.phase!=='choose';
 {const bg=document.querySelector('.bug'),pb=document.querySelector('.pcBox');if(bg&&pb){pb.style.top=(bg.offsetTop+bg.offsetHeight)+'px';pb.style.width=bg.offsetWidth+'px';pb.style.boxSizing='border-box'}}
 $('pcV').textContent=(S.pcOf&&S.pcOf[fldKey()])||0;$('bugInn').textContent=S.phase==='title'?'':`${S.mode==='full'&&S.half==='top'?'▲':'▼'}${S.inning}`;
 muSet('abName',batKey(),b.name,[`#${b.no}`],`${((S.orderOf&&S.orderOf[batKey()])||0)+1}.`);$('abTeam').innerHTML=`AT BAT<span class="muPos">${b.hand}</span>`;
 $('abHand').innerHTML=muStats([['POS',`<b>${b.pos}</b>`],['CON',rb(b.con)],['POW',rb(b.pow)],['SPD',rb(b.spd)]]);
 muSet('pName',fldKey(),p.name,[`#${p.no}`]);if(!(S.mode==='bp'&&S.phase!=='title')){const pt=$('pTeam');pt.innerHTML=`PITCHING${pitching()?' (YOU)':''}<span class="muPos">${p.hand}</span>${p.slot==='side'?'<span class="muPos side">SIDEARM</span>':''}${isDemon(p)?'<span class="muPos dmn" data-s="SD">SPEED DEMON</span>':p.type==='knuckle'?'<span class="muPos knk" data-s="KN">KNUCKLER</span>':''}`;
  /* no room on the header line: the trait tag shortens (SPEED DEMON -> SD) */const tg=pt.querySelector('[data-s]');if(tg&&pt.scrollWidth>pt.clientWidth+1)tg.textContent=tg.dataset.s}
 if(S.mode==='bp'&&S.phase!=='title'){$('pName').innerHTML=`<span class="bpThrow">Throwing:</span><button type="button" class="bpPick" id="bpPickBtn">${S.bpPitch==='RND'?'RANDOM':PITCHES[S.bpPitch||'FB'].name}<i>▾</i></button>`;$('pHand').innerHTML=`<span class="bpStat">${S.bp.sw} swings <i class=muSep></i> ${S.bp.hr} HR <i class=muSep></i> longest <b>${S.bp.long}</b> ft</span>`}else $('pHand').innerHTML=muStats([['POS',`<b>${p.pos||'P'}</b>`],['VEL',rb(p.vel)],['MOV',rb(p.mov)],['CTL',rb(p.ctl)],['STA',rb(staOf(p))]]);
 stamHUD();pdVetCheck();
 const w=winOf(b),pc=v=>`${50-Math.min(v,180)/180*50}%`,z=document.querySelectorAll('.bar .z');
 [w,w*GOODK,w*PERFK].forEach((v,k)=>{z[k].style.left=z[k].style.right=pc(v)});
}
// line score peek: hover the top strip on a computer, tap it on a phone (stays down a few seconds)
{let hideT=0;const show=ms=>{document.body.classList.add('lsShow');clearTimeout(hideT);if(ms)hideT=setTimeout(()=>document.body.classList.remove('lsShow'),ms)};
 const hot=$('lsHot'),bd=document.querySelector('.app>.board'),fine=matchMedia('(hover:hover) and (pointer:fine)').matches;
 hot.addEventListener('pointerdown',e=>{e.stopPropagation();if(e.pointerType==='mouse'&&fine)return;document.body.classList.contains('lsShow')?document.body.classList.remove('lsShow'):show(4000)});
 for(const el of[hot,bd]){el.addEventListener('mouseenter',()=>{if(fine)show(0)});el.addEventListener('mouseleave',()=>{if(fine){clearTimeout(hideT);hideT=setTimeout(()=>document.body.classList.remove('lsShow'),350)}})}
 bd.addEventListener('pointerdown',e=>e.stopPropagation())}
