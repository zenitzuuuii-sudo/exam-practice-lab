(()=>{
const ML={
'Ohm’s law':['Ammeter series-ൽ, voltmeter R-ന് കുറുകെ.','Rheostat നീക്കി V, I എടുക്കുക.','4 readings എടുക്കുക.','V / I-യുടെ ശരാശരി കാണുക.'],
'Acid–base':['20 mL acid flask-ൽ എടുക്കുക.','2 തുള്ളി phenolphthalein ചേർക്കുക.','NaOH ചേർത്ത് കുലുക്കുക. അവസാനം തുള്ളി തുള്ളിയായി.','മായാത്ത ഇളം pink വന്നാൽ നിർത്തുക. വീണ്ടും ചെയ്യുക.'],
'KMnO₄':['20 mL oxalic acid എടുക്കുക.','dil. H₂SO₄ ചേർത്ത് 60 °C വരെ ചൂടാക്കുക.','ഇളം pink നിൽക്കുന്നത് വരെ titrate ചെയ്യുക.','concordant values കിട്ടുന്നത് വരെ ആവർത്തിക്കുക.'],
'Acidimetry':['Flask-ൽ NaOH, burette-ൽ HCl.','HCl പതുക്കെ, പിന്നെ തുള്ളി തുള്ളിയായി ചേർക്കുക.','Pink നിറം മായുമ്പോൾ നിർത്തുക.','രണ്ട് readings ഒരുപോലെ ആകുന്നത് വരെ ആവർത്തിക്കുക.'],
'Salt analysis':['Anion identification tests ചെയ്യുക.','Anion confirm ചെയ്യുക.','Cation groups 0 മുതൽ VI വരെ ക്രമത്തിൽ നോക്കുക.','Cation confirm ചെയ്ത് result എഴുതുക.'],
'Convex lens':['Object f-ന് അപ്പുറം വയ്ക്കുക.','Image വ്യക്തമാകുന്നത് വരെ screen നീക്കുക.','4 u values-ന് u, v എഴുതുക.','f-ന്റെ ശരാശരി കാണുക.'],
'Concave mirror':['Object f-ന് അപ്പുറം വയ്ക്കുക.','Image വ്യക്തമാകുന്നത് വരെ screen നീക്കുക.','4 readings എടുക്കുക.','f-ന്റെ ശരാശരി കാണുക.'],
'Concave lens':['രണ്ട് lens-ഉം ചേർത്ത് വയ്ക്കുക.','വ്യക്തമായ image ഉണ്ടാക്കുക.','4 readings എടുത്ത് F കാണുക.','f₂ = f₁F / (f₁ − F) കാണുക.'],
'Convex mirror':['u സെറ്റ് ചെയ്ത് screen-ൽ image വ്യക്തമാക്കി Mark I അമർത്തുക.','Object-ന് അടുത്തുള്ള image വ്യക്തമാകുന്നത് വരെ mirror നീക്കുക.','Record അമർത്തുക. 3 u values ചെയ്യുക.','R = I − mirror distance. f = R ÷ 2.'],
'Liquid lens':['Pin അതിന്റെ image-ന്റെ അറ്റത്ത് തൊടുന്നത് വരെ നീക്കി Record ചെയ്യുക.','Add liquid അമർത്തുക.','വീണ്ടും അറ്റങ്ങൾ തൊടുന്നത് വരെ നീക്കി Record ചെയ്യുക.','Formula ഉപയോഗിച്ച് refractive index കാണുക.'],
'Pendulum':['Pivot മുതൽ bob-ന്റെ മധ്യം വരെ L അളക്കുക.','ചെറിയ swing മാത്രം.','20 oscillations-ന്റെ സമയം എടുത്ത് 20 കൊണ്ട് ഹരിക്കുക.','പല നീളങ്ങളിൽ ചെയ്ത് L–T² graph വരയ്ക്കുക.'],
'Vernier calipers':['Zero error നോക്കുക.','Jaws വസ്തുവിൽ തൊടുന്നത് വരെ അടുപ്പിക്കുക.','Main scale reading എഴുതുക.','ഒത്തുവരുന്ന vernier division കണ്ടെത്തുക.'],
'Screw gauge':['Zero error കണ്ടെത്തുക.','Ratchet click ചെയ്യുന്നത് വരെ thimble തിരിക്കുക.','PSR, CSR എഴുതുക.','പല ഭാഗങ്ങളിൽ ആവർത്തിക്കുക.'],
'Helical spring':['Load ഇല്ലാതെ pointer reading എടുക്കുക.','തുല്യ അളവിൽ load കൂട്ടുക.','ഓരോ തവണയും extension എഴുതുക.','k കണക്കാക്കി ശരാശരി കാണുക.'],
'Diode':['p വശം positive terminal-ൽ ബന്ധിപ്പിക്കുക.','Voltage കുറേശ്ശെ കൂട്ടുക.','Current എഴുതുക.','I–V graph വരയ്ക്കുക.'],
'Moment bar':['അറിയാത്ത weight-ന് ഒരു ദൂരം തിരഞ്ഞെടുക്കുക.','അറിയുന്ന weight എടുത്ത് bar നിരപ്പാകുന്നത് വരെ നീക്കുക.','3 readings എടുക്കുക.','Unknown mass = m × b ÷ a.'],
'Parallelogram law':['P, Q weights തിരഞ്ഞെടുക്കുക.','Angle θ എഴുതുക.','3 sets രേഖപ്പെടുത്തുക.','R² = P² + Q² + 2PQ cos θ. R ആണ് കണ്ടെത്തേണ്ടത്.'],
'Resonance column':['ഒരു tuning fork തിരഞ്ഞെടുക്കുക.','ശബ്ദം ഏറ്റവും കൂടുന്നിടത്ത് Record ചെയ്യുക.','രണ്ടാമത്തെ സ്ഥാനവും എടുക്കുക. 3 forks-നും ചെയ്യുക.','v = 2 × f × (l₂ − l₁), നീളം metre-ൽ.'],
'Galvanometer':['Ig = 30 × k.','Ammeter: S = IgG ÷ (I − Ig) കണ്ട് Connect അമർത്തുക.','Voltmeter: R = V ÷ Ig − G കണ്ട് Connect അമർത്തുക.','Needle അവസാന mark-ൽ എത്തണം.']};
const get=k=>{try{return localStorage.getItem(k)||''}catch(e){return''}},set=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
const box=document.createElement('div');
box.innerHTML=`<div class="row"><button id="mlb"></button></div><div class="card" id="mlc" hidden></div>
<details class="card"><summary><b>My progress</b></summary><div id="prog"></div></details>
<details class="card" id="lbd"><summary><b>Leaderboard</b></summary><p class="mute">Your nickname and XP are visible to everyone using this app.</p><input id="nick" placeholder="Nickname" maxlength="16"><div class="row"><button id="join">Join or refresh</button></div><div id="lb"></div></details>`;
document.querySelector('main').insertBefore(box,$('subj'));
let mal=get('ml')==='1',sent='';
const AP={
'Ohm’s law':['ഒരു wire-ന്റെ resistance കണ്ടെത്തുക.','Connections മുറുക്കുക. Reading എടുക്കുമ്പോൾ മാത്രം key അടയ്ക്കുക. കൂടിയ current ഒഴിവാക്കുക.'],
'Acid–base':['0.1 N NaOH ഉപയോഗിച്ച് HCl-ന്റെ normality കണ്ടെത്തുക.','Air bubbles നീക്കുക. Lower meniscus കണ്ണിന്റെ നിരപ്പിൽ വായിക്കുക. Funnel മാറ്റുക.'],
'KMnO₄':['0.1 N KMnO₄ ഉപയോഗിച്ച് oxalic acid-ന്റെ അളവ് കണ്ടെത്തുക.','ഏകദേശം 60 °C വരെ ചൂടാക്കുക, തിളപ്പിക്കരുത്. KMnO₄-ന്റെ upper meniscus വായിക്കുക.'],
'Acidimetry':['0.1 N HCl ഉപയോഗിച്ച് NaOH-ന്റെ normality കണ്ടെത്തുക.','Air bubbles നീക്കുക. Lower meniscus കണ്ണിന്റെ നിരപ്പിൽ വായിക്കുക.'],
'Salt analysis':['തന്ന salt-ലെ anion, cation എന്നിവ തിരിച്ചറിയുക.','കുറച്ച് അളവ് മാത്രം എടുക്കുക. ഓരോ test കഴിഞ്ഞും test tube കഴുകുക. Test tube-ന്റെ വായ ആളുകൾക്ക് നേരെ പിടിക്കരുത്.'],
'Convex lens':['Convex lens-ന്റെ focal length കണ്ടെത്തുക.','Object, lens, screen ഒരേ ഉയരത്തിൽ വയ്ക്കുക. Image വ്യക്തമായ ശേഷം മാത്രം reading എടുക്കുക.'],
'Concave mirror':['Concave mirror-ന്റെ focal length കണ്ടെത്തുക.','Image വ്യക്തമാകുമ്പോൾ മാത്രം reading എടുക്കുക.'],
'Concave lens':['Convex lens ചേർത്തുവച്ച് concave lens-ന്റെ focal length കണ്ടെത്തുക.','Convex lens-ന് concave lens-നെക്കാൾ power കൂടുതൽ വേണം.'],
'Convex mirror':['Convex lens ഉപയോഗിച്ച് convex mirror-ന്റെ focal length കണ്ടെത്തുക.','I mark ചെയ്ത ശേഷം mirror വയ്ക്കുന്നത് വരെ lens-ഉം u-വും മാറ്റരുത്.'],
'Pendulum':['Simple pendulum ഉപയോഗിച്ച് g കണ്ടെത്തുക.','ഒരേ തലത്തിൽ ചെറിയ swing മാത്രം. Bob-ന്റെ മധ്യം വരെ L അളക്കുക.'],
'Vernier calipers':['Cylinder-ന്റെ diameter കണ്ടെത്തുക.','Jaws അമിതമായി അമർത്തരുത്. Scale-ന് നേരെ നോക്കി വായിക്കുക.'],
'Screw gauge':['Wire-ന്റെ diameter കണ്ടെത്തുക.','Ratchet ഉപയോഗിച്ച് തിരിക്കുക. Backlash ഒഴിവാക്കാൻ ഒരേ ദിശയിൽ തിരിക്കുക.'],
'Helical spring':['Spring constant കണ്ടെത്തുക.','Elastic limit കടക്കരുത്. Spring നിശ്ചലമായ ശേഷം വായിക്കുക.'],
'Diode':['p-n junction-ന്റെ forward I–V characteristic വരയ്ക്കുക.','Polarity പരിശോധിക്കുക. Series resistor ഉപയോഗിക്കുക. Rated current കടക്കരുത്.'],
'Moment bar':['Principle of moments ഉപയോഗിച്ച് ഒരു വസ്തുവിന്റെ mass കണ്ടെത്തുക.','Bar നിരപ്പായ ശേഷം മാത്രം വായിക്കുക. കണ്ണ് scale-ന് നേരെ വയ്ക്കുക.'],
'Parallelogram law':['Parallelogram law ഉപയോഗിച്ച് ഒരു വസ്തുവിന്റെ mass കണ്ടെത്തുക.','Pulleys സുഗമമായി തിരിയണം. Weights എവിടെയും തട്ടരുത്.'],
'Resonance column':['ശബ്ദത്തിന്റെ വായുവിലെ വേഗത കണ്ടെത്തുക.','Tuning fork rubber pad-ൽ തട്ടുക. Fork tube-ൽ തൊടരുത്.'],
'Galvanometer':['Galvanometer-നെ ammeter ആയും voltmeter ആയും മാറ്റുക.','Shunt parallel ആയും high resistance series ആയും ബന്ധിപ്പിക്കുക.'],
'Liquid lens':['ഒരു liquid-ന്റെ refractive index കണ്ടെത്തുക.','Parallax പൂർണ്ണമായി നീക്കുക. Lens-ഉം mirror-ഉം തുടച്ച് ഉണക്കി വയ്ക്കുക.']};
const HEAD={'Aim:':'ലക്ഷ്യം:','Apparatus:':'ഉപകരണങ്ങൾ:','Principle:':'തത്വം:','Procedure':'ചെയ്യേണ്ട വിധം','Observation columns:':'പട്ടികയിലെ കോളങ്ങൾ:','Calculation:':'കണക്കുകൂട്ടൽ:','Result:':'ഫലം:','Precautions:':'ശ്രദ്ധിക്കേണ്ടവ:'};
let undo=[];
const change=(el,html)=>{undo.push([el,el.innerHTML]);el.innerHTML=html};
const items=t=>t.map(x=>`<li>${x}</li>`).join('');
function translate(){
  undo.reverse().forEach(([el,h])=>el.innerHTML=h);undo=[];
  const t=ML[cur],a=AP[cur];
  if(!mal||!t)return;
  for(const id of ['tut','notes']){
    $(id).querySelectorAll(':scope > p').forEach(p=>{
      const b=p.querySelector('b'),key=b&&b.textContent;
      if(!HEAD[key])return;
      const next=p.nextElementSibling;
      if((key==='Procedure'||(id==='tut'&&key==='Principle:'))&&next&&next.tagName==='OL')change(next,items(t));
      if(a&&key==='Aim:')change(p,`<b>${HEAD[key]}</b> ${a[0]}`);
      else if(a&&key==='Precautions:')change(p,`<b>${HEAD[key]}</b> ${a[1]}`);
      else change(b,HEAD[key]);
    });
  }
  const ol=$('book').querySelector('ol.pane'),aim=$('book').querySelector('h2 + p');
  if(ol)change(ol,items(t));
  if(aim&&a)change(aim,a[0]);
}
function lang(){
  $('mlb').textContent=mal?'English':'മലയാളം';
  const t=ML[cur],on=mal&&!!t;
  $('mlc').hidden=!on;$('steps').hidden=on;translate();
  if(on)$('mlc').innerHTML=`<b>${cur}: ചെയ്യേണ്ട വിധം</b><ol>${t.map(s=>`<li>${s}</li>`).join('')}</ol>`;
}
function progress(){
  const all=Object.keys(labs),done=all.filter(n=>game.stars[n]);
  $('prog').innerHTML=`<p>${done.length} of ${all.length} completed</p><progress value="${done.length}" max="${all.length}" style="width:100%"></progress><ul>${all.map(n=>`<li>${game.stars[n]?'★'.repeat(game.stars[n]):'○'} ${n}</li>`).join('')}</ul>`;
}
function send(){
  const n=get('nick-'+user),k=user+n+game.xp;
  if(!LOG_URL||!user||!n||k===sent)return Promise.resolve();
  sent=k;return fetch(LOG_URL,{method:'POST',mode:'no-cors',body:`LB|${n}|${game.xp}`}).catch(()=>{sent=''});
}
async function board(){
  $('lb').textContent='Loading…';
  try{
    const rows=await (await fetch(LOG_URL)).json(),t=document.createElement('table');
    rows.forEach(([n,x],i)=>{const r=t.insertRow();[i+1,n,x+' XP'].forEach(v=>r.insertCell().textContent=v)});
    $('lb').textContent=rows.length?'':'No players yet.';$('lb').append(t);
  }catch(e){$('lb').textContent='Leaderboard unavailable. Check your internet and the Apps Script.'}
}
$('mlb').onclick=()=>{mal=!mal;set('ml',mal?'1':'0');lang()};
$('join').onclick=async()=>{const n=$('nick').value.replace(/\|/g,'').trim()||get('nick-'+user);if(!n)return;set('nick-'+user,n);await send();setTimeout(board,1500)};
$('lbd').ontoggle=()=>{if($('lbd').open){$('nick').value=get('nick-'+user);board()}};
const base=open;
window.open=n=>{base(n);lang();progress()};
lang();progress();
let last='';
setInterval(()=>{const k=user+game.xp+JSON.stringify(game.stars);if(k!==last){last=k;progress();send()}},2000);
if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
})();
(()=>{
if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
const st=document.createElement('style');
st.textContent=`#splash{position:fixed;inset:0;z-index:99;display:flex;flex-direction:column;align-items:center;justify-content:center;background:linear-gradient(160deg,#14a096,#0e2442);color:#fff;transition:opacity .5s,transform .5s}
#splash.out{opacity:0;transform:scale(1.15);pointer-events:none}
#splash img{width:130px;border-radius:30px;animation:pop .8s cubic-bezier(.2,1.6,.4,1) both}
#splash h2{font:700 1.6rem Georgia,serif;animation:rise .6s .5s both}
#splash i{position:absolute;bottom:-20px;border-radius:50%;background:#fff3;animation:bub 2s ease-in both}
@keyframes pop{from{transform:scale(0) rotate(-40deg)}}
@keyframes rise{from{opacity:0;transform:translateY(24px)}}
@keyframes bub{to{transform:translateY(-105vh)}}
#login .card,main>*,nav button{animation:rise .5s both}
main>*:nth-child(2n){animation-delay:.1s}
button{transition:transform .15s}button:active{transform:scale(.94)}`;
document.head.append(st);
const s=document.createElement('div');s.id='splash';
s.innerHTML='<img src="icon.png" alt=""><h2>Exam Practice Lab</h2>';
for(let i=0;i<16;i++){const b=document.createElement('i'),z=8+Math.random()*26;b.style.cssText=`width:${z}px;height:${z}px;left:${Math.random()*95}%;animation-delay:${Math.random()*.8}s`;s.append(b)}
document.body.append(s);
setTimeout(()=>{s.classList.add('out');setTimeout(()=>s.remove(),500)},1800);
})();
(()=>{
let inApp=matchMedia('(display-mode: standalone)').matches||document.referrer.startsWith('android-app://');
try{if(inApp)sessionStorage.setItem('inApp','1');inApp=inApp||sessionStorage.getItem('inApp')==='1'}catch(e){}
if(inApp)return;
const a=document.createElement('a');
a.href='https://github.com/zenitzuuuii-sudo/exam-practice-lab/releases/latest/download/ExamPracticeLab.apk';
a.textContent='⬇ Download Android app';
a.style.cssText='display:block;margin-top:14px;padding:12px;border-radius:8px;background:var(--acc);color:var(--bg);font-weight:600;text-decoration:none;text-align:center';
document.querySelector('#login .card').append(a);
})();
