/* AURÉ practical onboarding: Indian shade range, AI "describe yourself", on-device memory.
   Loaded after novara.js. Parsing is keyword-based and runs on the phone (simulated AI). */

/* 18 shades, fair to rich. Everyday Indian names; code = family letter + depth. */
const SHADES=[
 ['F1','Chandan','Fair','#F4DCC9'],['F2','Malai','Fair','#EFD2BB'],['F3','Kesar Doodh','Fair','#EAC8A9'],
 ['L1','Badam','Light','#E3BC98'],['L2','Kulfi','Light','#DDB38D'],['L3','Shahad','Light','#D6A87E'],
 ['M1','Haldi Doodh','Medium','#CB9A6C'],['M2','Gehun','Medium','#C18D5F'],['M3','Elaichi Chai','Medium','#B78257'],
 ['T1','Chikoo','Tan','#A97450'],['T2','Dalchini','Tan','#9D6845'],['T3','Gud','Tan','#905C3B'],
 ['D1','Kattha','Deep','#7E4D31'],['D2','Kahwa','Deep','#6F422A'],['D3','Jamun','Deep','#603823'],
 ['R1','Kokum','Rich','#52301F'],['R2','Kaafi','Rich','#45281B'],['R3','Kajal','Rich','#3A2218']];
TONES.length=0;SHADES.forEach(([code,n,fam,c])=>TONES.push({n,c,code,fam}));
TONE_L.length=0;TONES.forEach(t=>TONE_L.push(toLab(hex2rgb(t.c)).L));
if(S.profile.tone<3)S.profile.tone=7;
const FAMS=['Fair','Light','Medium','Tan','Deep','Rich'];
const UNDERS=[['cool','Cool','Silver suits you. Veins look blue or purple.','#C9B8D8'],['neutral','Neutral','Gold and silver both suit you.','#D8C4B0'],['warm','Warm','Gold suits you. Veins look green.','#E2B97A']];

/* ---- memory ---- */
const MEMK='aure_memory';
S.mem=(()=>{try{return JSON.parse(localStorage.getItem(MEMK))||[]}catch(e){return []}})();
S.desc='';
function memSave(){try{localStorage.setItem(MEMK,JSON.stringify(S.mem))}catch(e){}}
const MEMRULES=[
 ['Skin type',[[/\boily|greasy|shiny/,'Oily skin'],[/\bdry\b|flaky|tight/,'Dry skin'],[/combination|combo|oily t.?zone/,'Combination skin'],[/sensitive|react|itch|redness/,'Sensitive skin'],[/normal skin/,'Normal skin']]],
 ['Concerns',[[/acne|breakout|pimple/,'Acne'],[/pigment|dark spot|spots|melasma/,'Pigmentation'],[/\btan\b|tanned|sun ?burn/,'Tanning'],[/dark circle|under.?eye/,'Dark circles'],[/\bdull/,'Dullness'],[/pore/,'Open pores'],[/uneven/,'Uneven tone'],[/fine line|wrinkle|ageing|aging/,'Fine lines']]],
 ['Finish',[[/matte/,'Matte finish'],[/dewy|glowy|glass skin/,'Dewy finish'],[/natural|minimal makeup|no.?makeup|light makeup/,'Natural look'],[/bold|statement|glam/,'Bold looks'],[/nude/,'Nudes'],[/long.?lasting|long wear|all day/,'Long-wear']]],
 ['Avoid',[[/fragrance.?free|no fragrance|no perfume|unscented/,'Fragrance-free'],[/vegan/,'Vegan only'],[/cruelty.?free/,'Cruelty-free'],[/alcohol.?free|no alcohol/,'Alcohol-free'],[/heavy|cakey/,'Nothing heavy'],[/glitter/,'No glitter']]],
 ['Occasions',[[/office|work|meeting|corporate/,'Office'],[/wedding|shaadi|sangeet|mehendi/,'Weddings'],[/festive|diwali|puja|eid|navratri/,'Festive'],[/\bdate/,'Date nights'],[/college|class/,'College'],[/travel|trip/,'Travel'],[/part(y|ies)/,'Parties'],[/gym|workout/,'Gym']]],
 ['Style',[[/ethnic|kurta|saree|sari|lehenga/,'Ethnic wear'],[/western|dress|jeans/,'Western wear'],[/fusion|indo.?western/,'Fusion'],[/cotton|linen|comfort|breathable/,'Comfortable fabrics'],[/oversized|loose|relaxed/,'Relaxed fits'],[/fitted|bodycon/,'Fitted cuts']]],
 ['Colours',[[/\bpinks?\b/,'Pinks'],[/\breds?\b/,'Reds'],[/plum|berry|berries|wine/,'Berries'],[/coral|peach/,'Corals'],[/pastel/,'Pastels'],[/earthy|brown|beige/,'Earthy tones']]]];
function parseDesc(t){
  const s=' '+t.toLowerCase()+' ',out=[];
  MEMRULES.forEach(([cat,rules])=>rules.forEach(([re,v])=>{if(re.test(s))out.push({c:cat,v})}));
  const b=s.match(/(?:under|below|budget(?: of| is)?|upto|up to|within)\s*(?:rs\.?|₹|inr)?\s*(\d[\d,]*)/);if(b)out.push({c:'Budget',v:'Under '+rs(+b[1].replace(/,/g,''))});
  const z=s.match(/\bsize\s*(xxs|xs|s|m|l|xl|xxl)\b|\b(xs|xl|xxl)\b|\bin (xs|s|m|l|xl)\b/);if(z)out.push({c:'Size',v:'Size '+(z[1]||z[2]||z[3]).toUpperCase()});
  if(/\bgold\b/.test(s)&&!/silver/.test(s))out.push({c:'Undertone',v:'Warm undertone',u:'warm'});
  if(/silver/.test(s)&&!/\bgold\b/.test(s))out.push({c:'Undertone',v:'Cool undertone',u:'cool'});
  const sh=SHADES.findIndex(x=>s.includes(' '+x[1].toLowerCase()));
  if(sh>-1)out.push({c:'Shade',v:SHADES[sh][1]+' ('+SHADES[sh][0]+')',t:sh});
  else if(/wheatish/.test(s))out.push({c:'Shade',v:'Wheatish, medium range',t:7});
  else if(/dusky|dark skin/.test(s))out.push({c:'Shade',v:'Dusky, deep range',t:13});
  else if(/\bfair\b/.test(s))out.push({c:'Shade',v:'Fair range',t:1});
  if(out.some(m=>m.v==='Combination skin'))return out.filter(m=>m.v!=='Oily skin'&&m.v!=='Dry skin');
  return out;
}
function memMerge(items){if(items.some(m=>m.v==='Combination skin'))S.mem=S.mem.filter(m=>m.v!=='Oily skin'&&m.v!=='Dry skin');items.forEach(m=>{if(!S.mem.some(x=>x.v===m.v))S.mem.push({c:m.c,v:m.v});if(m.u)S.profile.under=m.u;if(m.t!==undefined)S.profile.tone=m.t});memSave()}
const memBudget=()=>{const m=S.mem.find(x=>x.c==='Budget');return m?+m.v.replace(/\D/g,''):null};
const EXAMPLES=['My skin is oily with some pigmentation. Natural matte look for office, bold reds for weddings. Fragrance-free please.','Wheatish, gold jewellery suits me. Dry skin in winter. Ethnic kurtas in size M, budget under 2000.','Dusky skin, love berry lips and dewy skin. Mostly college and parties. Comfortable cotton fits.'];

/* ---- onboarding screens ---- */
const obBars=()=>`<div class="progress" aria-hidden="true">${[0,1,2,3].map(i=>`<i class="${i<=S.obStep?'on':''}"></i>`).join('')}</div>`;
const capU=u=>u[0].toUpperCase()+u.slice(1);
function rObShade(){
  const pr=S.profile,t=TONES[pr.tone];
  return `<div class="ob nvob" id="ob"><div class="inner obscroll">${obBars()}
   <p class="obk">Step 1 of 3</p><h1 class="obh">Find your <i>shade.</i></h1><p class="obs">Pick the shade closest to your jawline in daylight. You can scan your face later for an exact match.</p>
   <div class="shsel"><span class="big" style="background:${t.c}"></span><div><b>${t.n}</b><small>${t.code} · ${t.fam} · ${capU(pr.under)} undertone</small></div><button class="obscan" data-act="rescan">${IC.scanf}Scan</button></div>
   ${FAMS.map(f=>`<div class="shfam"><span>${f}</span><div>${TONES.map((x,i)=>x.fam===f?`<button class="shb" data-act="nvshade" data-i="${i}" aria-pressed="${pr.tone===i}" aria-label="${x.n}, ${x.code}"><i style="background:${x.c}"></i><small>${x.n}</small></button>`:'').join('')}</div></div>`).join('')}
   <p class="obk" style="margin-top:22px">Undertone</p>
   <div class="unders">${UNDERS.map(([k,l,h,c])=>`<button class="und" data-act="nvunder" data-u="${k}" aria-pressed="${pr.under===k}"><i style="background:linear-gradient(135deg,${c} 0 50%,${t.c} 50%)"></i><b>${l}</b><small>${h}</small></button>`).join('')}</div>
   </div><div class="obfoot"><button class="btn block" data-act="obnext">Continue</button></div></div>`;
}
const livePrev=p=>p.length?`<p class="obk" style="margin-top:18px">AURÉ heard</p><div class="memwrap">${p.map(m=>`<span class="mem"><em>${m.c}</em>${m.v}</span>`).join('')}</div>`:'';
function rObDescribe(){
  return `<div class="ob nvob" id="ob"><div class="inner obscroll">${obBars()}
   <p class="obk">Step 2 of 3 · AURÉ AI</p><h1 class="obh">Tell us about you, <i>in your words.</i></h1>
   <p class="obs">Your skin, what bothers you, how you like to look, where you’re going, your size and budget. Type or speak. AURÉ remembers it and shapes the app around you.</p>
   <div class="desc2"><textarea id="nvdesc" rows="5" maxlength="400" placeholder="e.g. Oily skin, some dark spots. Natural matte for office, bold for weddings. Kurtas in M, under ₹2,000." aria-label="Describe your skin and style">${S.desc}</textarea>
    <div class="dtool"><button class="mic" data-act="nvmic">${IC.mic}<span id="micst">Speak</span></button><span class="nvmute" style="font-size:11.5px" id="dcount">${S.desc.length}/400</span></div></div>
   <p class="obk" style="margin-top:16px">Or start from an example</p>
   <div class="exs">${EXAMPLES.map((e,i)=>`<button data-act="nvex" data-i="${i}">“${e.slice(0,62)}…”</button>`).join('')}</div>
   <div id="live">${livePrev(parseDesc(S.desc))}</div>
   </div><div class="obfoot"><button class="btn block" data-act="nvparse">${IC.spark} Understand me</button><button class="obskip" data-act="nvskipd">Skip for now</button></div></div>`;
}
function rObMemory(){
  const t=TONES[S.profile.tone],groups={};S.mem.forEach((m,i)=>{(groups[m.c]=groups[m.c]||[]).push([m,i])});
  return `<div class="ob nvob" id="ob"><div class="inner obscroll">${obBars()}
   <p class="obk">Step 3 of 3</p><h1 class="obh">Here’s what <i>AURÉ remembers.</i></h1><p class="obs">Remove anything that’s wrong, or add more. Edit it any time from Account. It stays on this phone.</p>
   <div class="memcard"><div class="mh"><span class="big" style="background:${t.c}"></span><div><b>${t.n} · ${t.code}</b><small>${capU(S.profile.under)} undertone</small></div></div>
    ${Object.keys(groups).length?Object.entries(groups).map(([c,l])=>`<div class="mg"><span>${c}</span><div>${l.map(([m,i])=>`<button class="mem x" data-act="nvmemx" data-i="${i}" aria-label="Forget ${m.v}">${m.v}${IC.close}</button>`).join('')}</div></div>`).join('')
     :`<p class="nvmute" style="font-size:13px;margin-top:12px">Only your shade so far. Go back and describe yourself, or add notes below.</p>`}
    <label class="memadd">${IC.plus}<input id="nvmemadd" placeholder="Add a note, e.g. no glitter" aria-label="Add to memory" enterkeyhint="done"></label></div>
   <div class="obwill"><b>What this changes</b>
    <span>${IC.check}Home, picks and shades follow ${t.n}, ${S.profile.under} undertone</span><span>${IC.check}Recommendations respect your occasions and dislikes</span><span>${IC.check}AURÉ AI answers within your budget</span></div>
   </div><div class="obfoot"><button class="btn block" data-act="obscan">${IC.scanf} Scan my face for an exact match</button><button class="obskip" data-act="enter">Skip and enter AURÉ</button></div></div>`;
}
const _rOb5=rOnboard;
rOnboard=function(){if(S.obStep===0)return rObShade();if(S.obStep===1)return rObDescribe();if(S.obStep===2)return rObMemory();return _rOb5()};

/* ---- voice: real Web Speech API where available ---- */
let REC=null;
function micToggle(){
  const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
  if(!SR){toast('Voice input is not available in this browser. Type instead');return}
  if(REC){REC.stop();return}
  REC=new SR();REC.lang='en-IN';REC.interimResults=true;REC.continuous=true;const base=S.desc?S.desc+' ':'';
  REC.onresult=e=>{let t='';for(const r of e.results)t+=r[0].transcript;S.desc=(base+t).slice(0,400);const a=$('#nvdesc');if(a)a.value=S.desc;const l=$('#live');if(l)l.innerHTML=livePrev(parseDesc(S.desc))};
  REC.onend=()=>{REC=null;const m=$('#micst');if(m)m.textContent='Speak';const b=document.querySelector('.mic');if(b)b.classList.remove('on')};
  REC.onerror=()=>toast('Could not hear you. Check microphone permission');
  REC.start();const m=$('#micst');if(m)m.textContent='Listening… tap to stop';const b=document.querySelector('.mic');if(b)b.classList.add('on');
}
document.addEventListener('input',e=>{if(e.target.id==='nvdesc'){S.desc=e.target.value.slice(0,400);const c=$('#dcount');if(c)c.textContent=S.desc.length+'/400';const l=$('#live');if(l)l.innerHTML=livePrev(parseDesc(S.desc))}});
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.id==='nvmemadd'){const v=e.target.value.trim();if(v){S.mem.push({c:'Notes',v});memSave();render(true)}}});
document.addEventListener('click',e=>{
  const el=e.target.closest('[data-act]');if(!el)return;const d=el.dataset;
  const A={
   nvshade(){S.profile.tone=+d.i;render(true)},
   nvunder(){S.profile.under=d.u;render(true)},
   nvex(){S.desc=EXAMPLES[+d.i];render(true)},
   nvmic(){micToggle()},
   nvparse(){if(REC)REC.stop();const a=$('#nvdesc');if(a)S.desc=a.value;const p=parseDesc(S.desc);if(!p.length&&S.desc.trim()){S.mem.push({c:'Notes',v:S.desc.trim().slice(0,60)});memSave()}else memMerge(p);S.obStep=2;render()},
   nvskipd(){S.obStep=2;render()},
   nvmemx(){S.mem.splice(+d.i,1);memSave();render(true)},
   nvcolour(){S.nvSheet='colour';render(true)},
   nvmemedit(){S.obStep=1;S.screen='onboard';render()},
   nvforget(){if(!confirm('Delete your Style ID and everything AURÉ remembers? Orders and points stay.'))return;S.mem=[];memSave();S.desc='';S.profile.tone=7;S.profile.under='neutral';S.profile.body=null;if(window.AURE)AURE.upsertCustomer({id:AURE.APP_ID,mem:[],shade:TONES[7].n,code:TONES[7].code,under:'neutral'});toast('Deleted. Your Style ID is reset');render(true)}
  };
  if(A[d.act])A[d.act]();
});

/* ---- memory shapes the app ---- */
const _rHome5=rHome;
rHome=function(){
  let h=_rHome5();
  if(S.mem.length){const chips=S.mem.slice(0,6).map(m=>`<span>${m.v}</span>`).join('');
    h=h.replace('<div class="acts">',`<div class="memrow">${chips}<button data-act="nvmemedit">${IC.edit}Edit</button></div><div class="acts">`);}
  return h;
};
const _aiReply5=aiReply;
aiReply=function(q){
  const r=_aiReply5(q),b=memBudget();
  const hit=P.filter(x=>searchScore(x,q)>0).sort((x,y)=>searchScore(y,q)-searchScore(x,q)).map(x=>x.id);if(hit.length&&!/gift|sister|mom|friend/i.test(q))r.ids=hit.slice(0,3);
  if(b&&!/\d/.test(q)){const keep=r.ids.filter(id=>byId(id).price<=b);r.ids=keep.length?keep:P.filter(p=>p.price<=b).slice(0,3).map(p=>p.id)}
  const lipS=byId('lip').shades,nude=S.mem.some(m=>/nude/i.test(m.v)),pickS=nude?lipS.find(s=>/nude/i.test(s.n)):lipS.find(s=>s.u===S.profile.under);
  const notes=S.mem.filter(m=>['Skin type','Avoid','Finish'].includes(m.c)).map(m=>m.v.toLowerCase()).slice(0,3);
  if(notes.length)r.t=`Keeping in mind ${notes.join(', ')}${b?` and your ${rs(b)} budget`:''}, here are my picks:`;
  if(r.ids.includes('lip')&&pickS)r.t+=` For lips, try ${pickS.n}. It suits your ${S.profile.under} undertone.`;
  return r;
};
const _rMe5=rMe;
rMe=function(){
  let h=_rMe5().replace('data-act="redo"','data-act="nvcolour"');
  const mem=`<div class="nvsec"><h2>${IC.spark} AURÉ remembers</h2><button class="nvsee" data-act="nvmemedit">Edit ${IC.chev}</button></div>
   <section class="nmlist nvcard" style="padding:14px"><div class="memwrap">${S.mem.length?S.mem.map((m,i)=>`<button class="mem x" data-act="nvmemx" data-i="${i}">${m.v}${IC.close}</button>`).join(''):'<span class="nvmute" style="font-size:13px">Nothing yet. Tell AURÉ about your skin and style.</span>'}</div></section>`;
  const priv=`<div class="nvsec"><h2>Privacy and your data</h2></div><section class="nmlist nvcard" style="padding:14px"><p style="font-size:13px;color:var(--ink2);line-height:1.5">Face and body scans run on this phone and are never uploaded. We keep only your shade, undertone, size and what you told AURÉ. Stores see them to serve you better.</p><button class="btn block ghost" style="margin-top:12px;height:46px" data-act="nvforget">Delete my Style ID and memory</button></section>`;
  h=h.replace('<div class="nvsec"><h2>Account</h2>',mem+'<div class="nvsec"><h2>Account</h2>');
  h=h.replace('${IC.back}</i>Sign out','${IC.back}</i>Sign out');h=h.replace(/(<\/section>\s*<\/div><\/div><\/div>)$/,'</section>'+priv+'</div></div></div>');
  if(S.nvSheet==='colour'){const i=h.lastIndexOf('</div>');h=h.slice(0,i)+`<div class="nvsh" data-act="nvsheetx"><div class="in" role="dialog" aria-label="App colour"><div class="gb"></div><h2>App colour</h2><p class="nvmute" style="font-size:13px;margin-top:4px">The whole app wears it.</p>
   <div class="swrow" style="margin-top:18px">${Object.keys(PIG).map(x=>`<button class="swb" data-act="pigsel" data-k="${x}" aria-pressed="${S.profile.pig===x}" aria-label="${PIG[x].n}"><i style="background:${PIG[x].c};color:${PIG[x].on};--c:${PIG[x].c}">${S.profile.pig===x?IC.check:''}</i><span>${PIG[x].n}</span></button>`).join('')}</div>
   <button class="btn block" style="margin-top:22px" data-act="nvsheetc">Done</button></div></div>`+h.slice(i);}
  return h;
};
/* picking a colour from Account keeps you on Account with the sheet open */
document.addEventListener('click',e=>{const el=e.target.closest('[data-act="pigsel"]');if(el&&S.nvSheet==='colour'){setTimeout(()=>{S.screen='main';S.tab='me';S.nvSheet='colour';render(true)},0)}});

/* recommendations follow memory: budget first, then style and concerns */
nvReco=function(){
  const b=memBudget(),has=re=>S.mem.some(m=>re.test(m.v));let pref=[];
  if(has(/Ethnic/))pref.push('kurta','jhumka');if(has(/Western|Fitted|Relaxed/))pref.push('dress','coord');
  if(has(/Pigment|Dull|Uneven|Tanning|Acne|Oily|Dry|Combination/))pref.push('serum');if(has(/Nude|Bold|Reds|Berries|Pinks/))pref.push('lip');if(has(/Dewy|Natural/))pref.push('blush');if(has(/Weddings|Festive/))pref.push('kurta','shadow');
  const pool=[...new Set([...pref,'serum','blush','lip','liner','jhumka','shadow','dress','kurta','bag','coord'])].filter(id=>!b||byId(id).price<=b);
  return (pool.length>=2?pool:['serum','blush','dress','liner']).slice(0,4);
};
