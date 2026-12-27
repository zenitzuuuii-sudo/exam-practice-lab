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
function lang(){
  $('mlb').textContent=mal?'English':'മലയാളം';
  const t=ML[cur],on=mal&&!!t;
  $('mlc').hidden=!on;$('steps').hidden=on;$('tut').hidden=on||(typeof CH!=='undefined'&&!!CH[cur]);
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
const l=document.createElement('link');l.rel='manifest';l.href='manifest.json';document.head.append(l);
if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
})();
