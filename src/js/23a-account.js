// ---------- accounts + cloud saves (Supabase email/password; guests keep playing on this device) ----------
// What's saved: every pd-* progress key in local storage (cards, signings, playoff run, custom lineup, options).
// The device keeps working offline exactly as before; each change is pushed to the player's row in `saves` a few
// seconds later. Signing in on a device that already has guest progress uploads it, unless the account already
// has a different save, in which case the player chooses which one to keep.
const SAVE_KEYS=['pd-cards','pd-signings','pd-playoffs','pd-opts2','pd-wallet','pd-myteam','pd-history','pd-pstats','pd-rot','pd-order'];
const ACC={user:null,state:'out',msg:'',pushT:0,busy:false,cloud:null,name:'',pick:false,mode:'up',nameAt:null};
const accMeta=()=>{try{return JSON.parse(localStorage.getItem('pd-acct')||'{}')}catch(e){return{}}};
const accSetMeta=m=>{try{RAW_SET('pd-acct',JSON.stringify(m))}catch(e){}};
const RAW_SI=Storage.prototype.setItem,RAW_SET=(k,v)=>RAW_SI.call(localStorage,k,v);
// every progress write marks the save as changed and schedules an upload
// (only a real change counts: the game re-writes some keys with the same value as it starts)
try{Storage.prototype.setItem=function(k,v){const watch=this===localStorage&&SAVE_KEYS.includes(k),old=watch?this.getItem(k):null;RAW_SI.call(this,k,v);if(watch&&old!==String(v))accDirty()}}catch(e){}
function localBlob(){const o={};for(const k of SAVE_KEYS){const v=localStorage.getItem(k);if(v!=null)o[k]=v}return o}
// the same moment written two ways ('…Z' from the browser, '…+00:00' from the server) is the same moment
const sameT=(a,b)=>!!a&&!!b&&new Date(a).getTime()===new Date(b).getTime();
// two saves with the same progress (options aside) don't need a choice
// (an empty value, like the {} the game writes for 'no signings yet', is the same as nothing)
const saveVal=v=>v==null||/^\s*(\{\s*\}|\[\s*\]|null|)\s*$/.test(String(v))?null:String(v);
const sameSave=(a,b)=>SAVE_KEYS.filter(k=>k!=='pd-opts2').every(k=>saveVal(a[k])===saveVal(b[k]));
const hasProgress=o=>['pd-cards','pd-signings','pd-playoffs','pd-wallet'].some(k=>saveVal(o[k])!=null);
function accDirty(){const m=accMeta();m.localAt=Date.now();accSetMeta(m);if(ACC.user){clearTimeout(ACC.pushT);ACC.pushT=setTimeout(accPush,4000)}}
/* DV.lock: another device has taken over this account, so this one stops saving to it (see 23p-devices.js) */
const DV={lock:false};
async function accPush(){if(!ACC.user||ACC.state==='conflict')return;if(typeof flagOff==='function'&&flagOff('cloud')){clearTimeout(ACC.pushT);ACC.pushT=setTimeout(accPush,60000);return}/* (cloud saves switched off on the server: keep it here, try later) */try{const c=await supaClient(),at=new Date().toISOString();
  /* another device has the account: still save what this one earned, but only if that device hasn't saved anything
     since this one last did (otherwise its newer save wins and nothing is overwritten) */
  if(DV.lock){const {data:row,error:e1}=await c.from('saves').select('updated_at').eq('user_id',ACC.user.id).maybeSingle();if(e1)throw e1;
   if(row&&!sameT(row.updated_at,accMeta().syncedAt))return}
  const {data:saved,error}=await c.from('saves').upsert({user_id:ACC.user.id,data:localBlob(),updated_at:at}).select('updated_at').maybeSingle();if(error)throw error;
  const m=accMeta();m.uid=ACC.user.id;m.syncedAt=(saved&&saved.updated_at)||at;m.pushedAt=Date.now();accSetMeta(m);ACC.msg='';acRender()}
 catch(e){ACC.msg=/relation|saves/.test(e.message||'')?'Cloud saves are not set up on the server yet.':'Could not reach the cloud; your progress is safe on this device and will upload later.';acRender();clearTimeout(ACC.pushT);ACC.pushT=setTimeout(accPush,30000)/* (try again in 30 s) */}}
function accApply(data){for(const k of SAVE_KEYS){if(data[k]!=null)RAW_SET(k,data[k]);else localStorage.removeItem(k)}}
// after sign-in (or a remembered session on load): line the device up with the account's save
async function accSync(){const c=await supaClient(),u=ACC.user;if(!u)return;if(typeof flagOff==='function'&&flagOff('cloud'))return;
 const {data:row,error}=await c.from('saves').select('data,updated_at').eq('user_id',u.id).maybeSingle();
 if(error){ACC.msg=/relation|saves/.test(error.message||'')?'Cloud saves are not set up on the server yet.':'Could not reach the cloud.';acRender();return}
 const m=accMeta(),local=localBlob(),unsynced=!m.pushedAt||(m.localAt||0)>m.pushedAt;
 if(!row){await accPush();return}
 // nothing to decide when both hold the same progress: just line the device up with the account
 if(sameSave(local,row.data||{})){const mm={...m,uid:u.id,syncedAt:row.updated_at,pushedAt:Date.now()};mm.localAt=mm.pushedAt;accSetMeta(mm);return}
 if(m.uid===u.id&&!unsynced){if(!sameT(row.updated_at,m.syncedAt)){accApply(row.data);m.syncedAt=row.updated_at;m.pushedAt=Date.now();m.localAt=m.pushedAt;accSetMeta(m);location.reload()}return}
 if(m.uid===u.id&&sameT(row.updated_at,m.syncedAt)){await accPush();return}
 if(!hasProgress(local)){accApply(row.data);const mm={uid:u.id,syncedAt:row.updated_at,pushedAt:Date.now()};mm.localAt=mm.pushedAt;accSetMeta(mm);location.reload();return}
 // both this device and the account have progress the other hasn't seen: the account's save wins (no prompt)
 accApply(row.data);accSetMeta({...m,uid:u.id,syncedAt:row.updated_at,pushedAt:Date.now(),localAt:Date.now()});location.reload()}
function acWhen(t){if(!t)return'never';const d=new Date(t),s=(Date.now()-d)/1000;return s<60?'just now':s<3600?`${Math.round(s/60)} min ago`:d.toLocaleString()}
function acRender(){const on=!!ACC.user,cf=ACC.state==='conflict',pk=on&&!cf&&ACC.pick;$('mmAcct').textContent=on?(ACC.name?`SIGNED IN · ${ACC.name.toUpperCase()}`:'SIGNED IN · CHOOSE A USERNAME'):'GUEST · SAVED ON THIS DEVICE';
 if(!$('acSignedOut'))return;$('acSignedOut').hidden=on||cf;{const li=ACC.mode==='in';$('acSignedOut').classList.toggle('login',li);
  $('acLeadOut').textContent=li?'Log in to your account. Your cards, lineup and progress load from the cloud.':'Create an account to keep your cards, lineup, playoff run and settings in the cloud, on every device. You can keep playing as a guest; your progress stays on this device and uploads when you create an account.';
  $('acPass').placeholder=li?'PASSWORD':'PASSWORD (6+ CHARACTERS)';$('acPass').autocomplete=li?'current-password':'new-password';
  $('acSwap').innerHTML=li?'New here? <b>Create an account</b>':'Already have an account? <b>Log in</b>';$('scrAcct').querySelector('h1').innerHTML=on?'<span>ACCOUNT</span>':li?'<span>LOG IN</span>':'CREATE <span>ACCOUNT</span>'}$('acSignedIn').hidden=!on||cf||pk;$('acPickName').hidden=!pk;
 if(pk){$('acNameCancel').hidden=!ACC.name;$('acPickTxt').textContent=ACC.name?`Your username is ${ACC.name}. Pick a new one; no one else can have it.`:"Choose your username. It's how other players see you, and no one else can have it."}
 if(on){$('acName').textContent=ACC.name||'(no username yet)';$('acNameDd').textContent=ACC.name||'none yet';$('acWho').textContent=ACC.user.email;acDetails();const m=accMeta();$('acSync').innerHTML=(m.localAt||0)>(m.pushedAt||0)?'Saving…':`Saves automatically<br>Last saved ${acWhen(m.syncedAt)}`;
  const nx=ACC.nameAt?new Date(new Date(ACC.nameAt).getTime()+30*864e5):null,wait=nx&&nx>new Date();$('acRename').disabled=!!wait;
  $('acRename').textContent=wait?`change again on ${nx.toLocaleDateString(undefined,{month:'short',day:'numeric'})}`:'Change'}
 if(!supaOK()&&!on){$('acMsg').textContent='Accounts work in the website version of the game.';for(const id of['acSignIn','acSignUp','acForgot'])$(id).disabled=true}else $('acMsg').textContent=ACC.msg}
const acCreds=()=>({email:$('acEmail').value.trim(),password:$('acPass').value});
async function acDo(kind){if(ACC.busy||!supaOK())return;const {email,password}=acCreds();
 if(!/^\S+@\S+\.\S+$/.test(email)){ACC.msg='Enter your email address.';acRender();return}
 if(kind!=='forgot'&&password.length<6){ACC.msg='Passwords are at least 6 characters.';acRender();return}
 ACC.busy=true;ACC.msg=kind==='up'?'Creating your account…':kind==='in'?'Signing in…':'Sending…';acRender();
 try{const c=await supaClient(),back=location.origin+location.pathname;
  if(kind==='forgot'){const {error}=await c.auth.resetPasswordForEmail(email,{redirectTo:back});if(error)throw error;ACC.msg='Check your email for a link to set a new password.'}
  else if(kind==='up'){const un=$('acUser').value.trim();
   // this email may already have an account: with the right password, just sign in (keeping the username they typed
   // for an account that has none yet); an account that never confirmed gets its link again
   const si=await c.auth.signInWithPassword({email,password});
   if(!si.error){ACC.wantName=un;ACC.msg='You already had an account with this email, so you’re signed in.';ACC.busy=false;acRender();return}
   if(/not confirmed/i.test(si.error.message||'')){await c.auth.resend({type:'signup',email,options:{emailRedirectTo:back}}).catch(()=>{});
    throw{message:'This email signed up but was never confirmed. We sent the confirmation link again: open it, then sign in.'}}
   const bad=nameBad(un);if(bad)throw{message:bad};
   const free=await nameFree(un);if(free===false)throw{message:`${un} is taken. Try another username.`};
   const {data,error}=await c.auth.signUp({email,password,options:{emailRedirectTo:back,data:{username:un}}});if(error)throw error;
   // (Supabase answers a sign-up for an existing email as if it worked, but the new user has no identities)
   if(data&&data.user&&Array.isArray(data.user.identities)&&!data.user.identities.length)
    throw{message:'There’s already an account with this email, and that password doesn’t match it. Sign in with your password, or tap Forgot password.'};
   track('account_created');
   ACC.msg=data.session?'':'Almost there: open the confirmation link we just emailed you, then sign in.'}
  else{const {error}=await c.auth.signInWithPassword({email,password});if(error)throw error;ACC.msg=''}
 }catch(e){ACC.msg=(e&&e.message)||'Something went wrong. Try again.'}
 ACC.busy=false;acRender()}
async function accWatch(){if(!supaOK()||accWatch.on)return;accWatch.on=true;try{await accWatch0()}catch(e){accWatch.on=false;throw e}}/* (once, or again if it couldn't load) */
async function accWatch0(){const c=await supaClient();
 c.auth.onAuthStateChange((ev,session)=>{const u=session&&session.user||null,was=ACC.user&&ACC.user.id;ACC.user=u;if((u&&u.id)!==was){phIdent();if(ev==='SIGNED_IN'&&u)track('signed_in')}
  if(ev==='PASSWORD_RECOVERY')acNewPass(c);
  if(u&&u.id!==was){accSync().catch(()=>{});accProfile().catch(()=>{})}if(!u){ACC.state='out';ACC.name='';ACC.pick=false}acRender()})}
/* back from the "forgot password" email: a box to type the new one (it stays open until it's saved or you cancel) */
function acNewPass(c){if($('npIn'))return;const w=document.createElement('div');w.className='devGate';w.setAttribute('role','dialog');w.setAttribute('aria-modal','true');
 w.innerHTML='<form class="dgBox" novalidate><h3>NEW PASSWORD</h3><input class="acIn" id="npIn" type="password" minlength="6" autocomplete="new-password" placeholder="NEW PASSWORD (6+ CHARACTERS)"><button type="submit" class="big">SAVE</button><button type="button" class="mbtn">CANCEL</button><p class="dgMsg" aria-live="polite"></p></form>';
 const m=w.querySelector('.dgMsg'),go=w.querySelector('.big');w.addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Escape')w.remove()});w.querySelector('.mbtn').addEventListener('click',()=>w.remove());
 w.querySelector('form').addEventListener('submit',async e=>{e.preventDefault();const p=$('npIn').value;if(p.length<6){m.textContent='Passwords are at least 6 characters.';return}
  go.disabled=true;m.textContent='Saving…';let er=null;try{er=(await c.auth.updateUser({password:p})).error}catch(x){er=x}go.disabled=false;
  if(er){m.textContent=er.message||'Could not save it. Try again.';return}w.remove();ACC.msg='Password updated.';acRender();showScreen('scrAcct')});
 document.body.appendChild(w);$('npIn').focus()}
$('acSignIn').addEventListener('click',()=>acDo('in'));$('acSignUp').addEventListener('click',()=>acDo('up'));$('acForgot').addEventListener('click',()=>acDo('forgot'));
for(const id of['acEmail','acPass','acUser'])$(id).addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Enter')acDo(ACC.mode==='in'?'in':'up')});
$('acSwap').addEventListener('click',()=>{ACC.mode=ACC.mode==='in'?'up':'in';ACC.msg='';acRender();$('acEmail').focus()});
// progress saves itself a few seconds after anything changes, and when the app goes to the background
document.addEventListener('visibilitychange',()=>{if(document.hidden&&ACC.user&&(accMeta().localAt||0)>(accMeta().pushedAt||0)){clearTimeout(ACC.pushT);accPush()}});
$('acSignOut').addEventListener('click',async()=>{if(!(await pdConfirm('SIGN OUT?','Are you sure you want to sign out?<br>Your progress is saved to your account.','YES, SIGN OUT','NO')))return;clearTimeout(ACC.pushT);try{if((accMeta().localAt||0)>(accMeta().pushedAt||0))await accPush();const c=await supaClient();await c.auth.signOut()}catch(e){}/* (offline: still signed out here) */ACC.user=null;ACC.name='';ACC.pick=false;ACC.msg='Signed out. Your progress stays on this device.';acRender()});
// a remembered session (or a confirmation/reset link) loads the client right away; guests never load it
if(supaOK()&&(Object.keys(localStorage).some(k=>/^sb-.*-auth-token$/.test(k))||/access_token|type=recovery|code=/.test(location.hash+location.search)))accWatch().catch(()=>{});
else if(supaOK())$('goAcct').addEventListener('click',()=>accWatch().catch(()=>{}));
// ---- usernames: one per account, unique ignoring case (the database's unique index is the final word) ----
const NAME_RE=/^[A-Za-z0-9_]{3,16}$/,NAME_RES=/^(admin|administrator|mod|moderator|imugi|imugilabs|pocketdiamond|system|support|guest|cpu|null|undefined)$/i;
function nameBad(n){if(!n)return'Choose a username.';if(n.length<3)return'Usernames are at least 3 characters.';if(n.length>16)return'Usernames are at most 16 characters.';
 if(!NAME_RE.test(n))return'Use only letters, numbers and _ in your username.';if(NAME_RES.test(n))return'That username is reserved. Try another.';if(nameOffensive(n))return'That username isn\u2019t allowed. Pick another.';return''}
const noProfiles=e=>/profiles|relation|schema cache/i.test((e&&e.message)||'');
// true = free, false = taken, null = couldn't check
async function nameFree(n){try{const c=await supaClient(),{data,error}=await c.from('profiles').select('user_id').eq('username',n).limit(1);if(error)return null;
 return!data.length||!!(ACC.user&&data[0].user_id===ACC.user.id)}catch(e){return null}}
async function nameClaim(n){const c=await supaClient(),{error}=await c.from('profiles').upsert({user_id:ACC.user.id,username:n});
 if(!error){track('username_set',{first:!ACC.name});if(ACC.name)ACC.nameAt=new Date().toISOString();ACC.name=n;phIdent();const m=accMeta();m.name=n;accSetMeta(m);return''}
 if(error.code==='23505'||/duplicate|unique/i.test(error.message||''))return`${n} is taken. Try another username.`;
 if(error.code==='P0031'||/username isn.t allowed/i.test(error.message||''))return'That username isn\u2019t allowed. Pick another.';
 if(error.code==='P0030'||/change your username again/i.test(error.message||''))return error.message;
 if(noProfiles(error))return'Usernames are not set up on the server yet.';return error.message||'Could not save your username. Try again.'}
// after sign-in: load the username; a new account claims the one it signed up with, or picks one
async function accProfile(){const c=await supaClient(),u=ACC.user;if(!u)return;
 let {data,error}=await c.from('profiles').select('username,name_changed_at').eq('user_id',u.id).maybeSingle();
 if(error&&/name_changed_at/.test(error.message||'')){({data,error}=await c.from('profiles').select('username').eq('user_id',u.id).maybeSingle())}/* (before migration 008) */
 if(error){if(!noProfiles(error)){const m=accMeta();if(m.uid===u.id&&m.name)ACC.name=m.name}acRender();return}
 if(data){ACC.name=data.username;ACC.nameAt=data.name_changed_at||null;ACC.pick=false;phIdent();const m=accMeta();m.name=data.username;accSetMeta(m);acRender();return}
 const want=(u.user_metadata&&u.user_metadata.username)||ACC.wantName||'';ACC.wantName='';
 if(want&&!nameBad(want)){const err=await nameClaim(want);if(!err){ACC.pick=false;acRender();return}ACC.msg=err}
 ACC.pick=true;$('acNewName').value=want;$('acNameHint').textContent='3-16 letters, numbers or _';$('acNameHint').className='acHint';acRender();showScreen('scrAcct')}
function acNameHint(el,hint){const n=el.value.trim(),h=$(hint);clearTimeout(el._t);h.className='acHint';
 if(!n){h.textContent='3-16 letters, numbers or _';return}const bad=nameBad(n);if(bad){h.textContent=bad;h.classList.add('bad');return}
 if(!supaOK()){h.textContent='';return}h.textContent='Checking…';
 el._t=setTimeout(async()=>{const f=await nameFree(n);if(el.value.trim()!==n)return;h.textContent=f===null?'':f?`${n} is available`:`${n} is taken`;if(f!==null)h.classList.add(f?'ok':'bad')},400)}
$('acUser').addEventListener('input',()=>acNameHint($('acUser'),'acUserHint'));
$('acNewName').addEventListener('input',()=>acNameHint($('acNewName'),'acNameHint'));
async function acSaveName(){if(ACC.busy||!ACC.user)return;const n=$('acNewName').value.trim(),bad=nameBad(n);if(bad){ACC.msg=bad;acRender();return}
 if(n===ACC.name){ACC.pick=false;ACC.msg='';acRender();return}
 ACC.busy=true;ACC.msg='Saving…';acRender();const err=await nameClaim(n).catch(e=>(e&&e.message)||'Could not save your username.');ACC.busy=false;
 if(err){ACC.msg=err;acRender();return}ACC.pick=false;ACC.msg=`You're ${n}.`;acRender()}
$('acNameSave').addEventListener('click',acSaveName);
$('acNewName').addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Enter')acSaveName()});
$('acNameCancel').addEventListener('click',()=>{ACC.pick=false;ACC.msg='';acRender()});
$('acRename').addEventListener('click',()=>{ACC.pick=true;ACC.msg='';$('acNewName').value=ACC.name||'';$('acNameHint').textContent='3-16 letters, numbers or _';$('acNameHint').className='acHint';acRender();$('acNewName').focus()});
// the menu shows the last known username before the network answers
{const m=accMeta();if(m.name&&Object.keys(localStorage).some(k=>/^sb-.*-auth-token$/.test(k)))ACC.name=m.name}
acRender();

// ---- the signed-in account page: who you are, since when, and what you've built ----
const acDate=t=>{const d=t?new Date(t):null;return d&&!isNaN(d)?d.toLocaleDateString(undefined,{year:'numeric',month:'long',day:'numeric'}):'—'};
function acDetails(){const u=ACC.user;if(!u)return;const made=u.created_at;
 $('acCreated').textContent=acDate(made);$('acSince').textContent=made?`MEMBER SINCE ${new Date(made).toLocaleDateString(undefined,{year:'numeric',month:'short'}).toUpperCase()}`:'';
 $('acCoins').textContent=coinFmt(WAL.coins||0);$('acCards').textContent=Object.keys(COL.owned||{}).filter(k=>COL.owned[k]>0).length;
 const club=MYTEAM&&TEAMS[MYTEAM.club];acBanner();$('acClub').innerHTML=club?`<img class="acLogo" alt="" src="${LOGO_URL[MYTEAM.club]||''}">${esc(club.name)}`:'—';
 if(acDetails.uid!==u.id||Date.now()-(acDetails.at||0)>60000){acDetails.uid=u.id;acDetails.at=Date.now();
  rpc('my_rating').then(r=>{if(!r||!ACC.user||ACC.user.id!==u.id)return;acDetails.r=r;acRatingShow()}).catch(()=>{})}else acRatingShow()}
/* the banner at the top: your club's paint swirl behind your club logo and username */
function acBanner(){const k=MYTEAM&&TEAMS[MYTEAM.club]?MYTEAM.club:'',h=$('acHero'),l=$('acHeroLogo');
 try{if(h.dataset.club!==k){maLive(h,k);h.dataset.club=k;h.style.setProperty('--maEdge',k?(TEAMS[k].cap||'#c7871a'):'#c7871a')}}catch(e){}
 l.hidden=!k;if(k)l.src=LOGO_URL[k]||'';$('acHeroClub').textContent=k?`${TEAMS[k].city} ${TEAMS[k].name}`:'';$('acHeroClub').hidden=!k;
 /* a long username steps its type down until it fits on one line */
 requestAnimationFrame(()=>{const n=$('acName');n.style.fontSize='';let f=parseFloat(getComputedStyle(n).fontSize),i=0;while(n.scrollWidth>n.parentElement.clientWidth+1&&f>14&&i++<20){f-=1;n.style.fontSize=f+'px'}})}
function acRatingShow(){const r=acDetails.r;if(!r)return;$('acRating').textContent=r.rating;$('acRec').textContent=r.games?`${r.wins}-${r.losses} this season`:'no ranked games yet'}
$('acProfile').addEventListener('click',()=>{if(!ACC.user)return;lbOpen();lbProfile(ACC.user.id)});
