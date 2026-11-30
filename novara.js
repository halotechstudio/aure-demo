/* AURÉ x Novara screens. Loaded last: function declarations here replace the earlier renderers.
   All people, reviews, creators and numbers are synthetic demo content. */

/* ---------- icons ---------- */
Object.assign(IC,{
 cart:I('<path d="M3 4h2l2.4 11.2a1.500 1.500 0 0 0 1.500 1.200h8.600a1.500 1.500 0 0 0 1.500-1.200L21 8H6.200"/><circle cx="9.500" cy="20" r="1.300"/><circle cx="17" cy="20" r="1.300"/>'),
 crown:I('<path d="M4 18h16l1-10-5 4-4-6-4 6-5-4z"/>'),
 gear:I('<circle cx="12" cy="12" r="3"/><path d="M19.400 15a1.700 1.700 0 0 0 .3 1.800l.1.1a2 2 0 1 1-2.800 2.800l-.1-.1a1.700 1.700 0 0 0-1.800-.3 1.700 1.700 0 0 0-1 1.500V21a2 2 0 1 1-4 0v-.1a1.700 1.700 0 0 0-1.100-1.500 1.700 1.700 0 0 0-1.800.3l-.1.1a2 2 0 1 1-2.800-2.800l.1-.1a1.700 1.700 0 0 0 .3-1.800 1.700 1.700 0 0 0-1.500-1H3a2 2 0 1 1 0-4h.1a1.700 1.700 0 0 0 1.500-1.100 1.700 1.700 0 0 0-.3-1.800l-.1-.1a2 2 0 1 1 2.800-2.800l.1.1a1.700 1.700 0 0 0 1.800.3H9a1.700 1.700 0 0 0 1-1.500V3a2 2 0 1 1 4 0v.1a1.700 1.700 0 0 0 1 1.500 1.700 1.700 0 0 0 1.800-.3l.1-.1a2 2 0 1 1 2.800 2.800l-.1.1a1.700 1.700 0 0 0-.3 1.800V9a1.700 1.700 0 0 0 1.500 1H21a2 2 0 1 1 0 4h-.1a1.700 1.700 0 0 0-1.500 1z"/>'),
 ticket:I('<path d="M3 8a2 2 0 0 0 0 4v0a2 2 0 0 1 0 4v2h18v-2a2 2 0 0 1 0-4 2 2 0 0 0 0-4V6H3z"/><path d="M14 6v12" stroke-dasharray="2 2"/>'),
 pct:I('<path d="M19 5L5 19"/><circle cx="7" cy="7" r="2.500"/><circle cx="17" cy="17" r="2.500"/>'),
 flame:I('<path d="M12 21c4 0 7-2.700 7-6.500 0-3-2-5.500-3.500-7 0 2-1 3.500-2.500 3.500C13 8 12 5 9 3c.5 3-3 5.500-3 10 0 4.300 2.500 8 6 8z"/>'),
 clock:I('<circle cx="12" cy="12" r="8.500"/><path d="M12 7.500V12l3 2"/>'),
 sort:I('<path d="M7 4v16M3 8l4-4 4 4M17 20V4M13 16l4 4 4-4"/>'),
 filter:I('<path d="M4 5h16l-6 7.500V19l-4 1.500v-8z"/>'),
 grid:I('<rect x="4" y="4" width="7" height="7" rx="1.500"/><rect x="13" y="4" width="7" height="7" rx="1.500"/><rect x="4" y="13" width="7" height="7" rx="1.500"/><rect x="13" y="13" width="7" height="7" rx="1.500"/>'),
 list:I('<path d="M4 7h16M4 12h16M4 17h16"/>'),
 phone2:I('<path d="M5 4h3l2 5-2.500 1.500a11 11 0 0 0 6 6L15 14l5 2v3a1 1 0 0 1-1 1A16 16 0 0 1 4 5a1 1 0 0 1 1-1z"/>'),
 help:I('<circle cx="12" cy="12" r="9"/><path d="M9.500 9.500a2.500 2.500 0 1 1 3.500 2.300c-.6.300-1 .9-1 1.600V14M12 17.200v.1"/>'),
 share2:I('<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>'),
 edit:I('<path d="M4 20h4L19 9l-4-4L4 16z"/>'),
 scooter:I('<circle cx="6" cy="17" r="2.500"/><circle cx="18" cy="17" r="2.500"/><path d="M8.500 17H15l2-6h-4M13 7h3l1 4M6 14.500L8 11h5"/>'),
 bookmark:I('<path d="M6 4h12v17l-6-4-6 4z"/>'),
 send:I('<path d="M4 12l16-8-6 16-2.500-6.500z"/>'),
 shield:I('<path d="M12 3l8 3v6c0 4.500-3.500 8-8 9-4.500-1-8-4.500-8-9V6z"/><path d="M8.500 12l2.500 2.500 4.500-4.500"/>'),
 returns:I('<path d="M4 12a8 8 0 0 1 14-5.300M20 12a8 8 0 0 1-14 5.300"/><path d="M18 3v4h-4M6 21v-4h4"/>'),
 box:I('<path d="M4 8l8-4 8 4v8l-8 4-8-4z"/><path d="M4 8l8 4 8-4M12 12v8"/>'),
 wallet:I('<rect x="3" y="6" width="18" height="13" rx="2.500"/><path d="M16 12.500h2M3 9h15"/>'),
 globe:I('<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>'),
 users:I('<circle cx="9" cy="8" r="3.500"/><path d="M2.500 20c.8-3.500 3.300-5.500 6.500-5.500s5.700 2 6.500 5.500M16 4.800a3.500 3.500 0 0 1 0 6.400M18 14.700c2 .8 3.200 2.600 3.600 5.300"/>'),
 verified:I('<path d="M12 2l2.400 1.800 3-.2.9 2.900 2.500 1.700-1 2.800 1 2.800-2.500 1.700-.9 2.900-3-.2L12 22l-2.400-1.800-3 .2-.9-2.900L3.200 16l1-2.800-1-2.800 2.500-1.700.9-2.900 3 .2z"/><path d="M8.500 12l2.500 2.500 4.500-4.500" stroke="#fff"/>'),
 play:I('<path d="M8 5l11 7-11 7z"/>'),
 thumb:I('<path d="M7 11v9H4v-9zM7 11l4-7c1.500 0 2.500 1 2.200 2.500L12.500 10H19a1.500 1.500 0 0 1 1.500 1.800l-1.500 7A1.500 1.500 0 0 1 17.500 20H7"/>'),
 tag:I('<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.500" cy="8.500" r="1.500"/>'),
 cal:I('<rect x="4" y="5" width="16" height="15" rx="2.500"/><path d="M4 10h16M9 3v4M15 3v4"/>'),
 drop:I('<path d="M12 3s6 6.500 6 11a6 6 0 0 1-12 0c0-4.500 6-11 6-11z"/>'),
 ruler:I('<rect x="3" y="8" width="18" height="8" rx="1.500"/><path d="M7 8v3M11 8v4M15 8v3M19 8v2"/>'),
 hanger:I('<path d="M12 7a2 2 0 1 1 2-2c0 1-2 1.500-2 3L3 16h18z"/>'),
 smile:I('<circle cx="12" cy="12" r="9"/><path d="M8.500 14.500a4.500 4.500 0 0 0 7 0M9 9.500h.1M15 9.500h.1"/>'),
 moon:I('<path d="M20 14.500A8 8 0 1 1 9.500 4 6.500 6.500 0 0 0 20 14.500z"/>')
});
const IS=(k,s)=>IC[k].replace('class="ico"',`class="ico" style="width:${s}px;height:${s}px"`);

/* ---------- state + data ---------- */
Object.assign(S,{pdpQ:1,eng:'',pdpGift:false,giftWrap:false,giftMsg:'Happy Diwali! Light up every room you walk into.',nvSheet:null,nvView:'grid',nvSort:0,fl:{rating:0,tone:false,max:3000},
 nvFrom:'main',nvRead:false,ntTab:'All',rvTab:'r',rvF:'All',occ:'Diwali',budget:1500,chat:null,sq:'',recent:['matte lipstick','kurta set','kohl pencil'],used:new Set(),dark:false});
const SORTS=['Best match','Price: low to high','Price: high to low','Top rated'];
const CATS=[['Lips','lip'],['Eyes','shadow'],['Cheeks','blush'],['Skin','serum'],['Kurtas','kurta'],['Dresses','dress'],['Accessories','jhumka']];
const CREATORS=[
 {n:'Meher Kapoor',r:'Makeup artist · 412k followers',c:['#F00E83','#FF9A62'],q:'Sindoor on the lips, kohl on the waterline, and you are ready for any sangeet.',ids:['lip','liner','jhumka']},
 {n:'Tara Sen',r:'Stylist · 288k followers',c:['#5B6EE8','#B26BFF'],q:'A linen slip, a potli, one bold jhumka. Desk at nine, dinner at nine.',ids:['dress','bag','jhumka']},
 {n:'Riya Menon',r:'Skin creator · 196k followers',c:['#16A34A','#D9F95B'],q:'Haldi serum in the morning, a sheer blush stick, done in four minutes.',ids:['serum','blush','shadow']}];
const UGC=[['kurta','@ananya.wears','2.4k',1],['lip','@nehaglows','986'],['blush','@itsmeera','1.1k'],['dress','@saloni.styles','3.2k',1],['jhumka','@kavya_k','742'],['shadow','@pri.makeup','1.6k']];
const RVN=[['Sarah Ahmed','#F00E83','#FF9A62'],['Priya Nair','#5B6EE8','#B26BFF'],['Kavya Rao','#16A34A','#D9F95B'],['Neha Shah','#F5B301','#FF6B6B'],['Isha Gupta','#0EA5E9','#5B6EE8']];
const RVT=['Gorgeous colour and it actually lasts through lunch. Got compliments all day.','Fits true to size. The fabric feels much richer than the price.','The shade matched my skin exactly like the app said. Will rebuy.','Packaging was lovely and it arrived in 28 minutes. Very happy.','Lightweight and comfortable. I wore it for a full wedding day.'];
const COUPONS=[{c:'FIRST10',v:'10%',t:'10% off your first order',d:'Up to ₹300 off. No minimum.',min:0},{c:'AURE100',v:'₹100',t:'₹100 off on ₹1,500',d:'On any beauty or fashion order.',min:1500},
 {c:'FESTIVE15',v:'15%',t:'Festive 15% off',d:'Up to ₹500 off on orders above ₹1,999.',min:1999},{c:'GIFT200',v:'₹200',t:'₹200 off gifts',d:'On orders above ₹2,499. Free gift wrap.',min:2499}];
const fmtK=n=>n>=1000?(n/1000).toFixed(n>=10000?0:1).replace('.0','')+'k':String(n);
const offOf=p=>Math.round((1-p.price/p.mrp)*100);
const shadeFor=p=>Math.max(0,p.beauty?p.shades.findIndex(s=>s.u===S.profile.under):CW.indexOf(S.profile.pig));
const back=(act='back',extra='')=>`<button class="nvib" data-act="${act}" ${extra} aria-label="Back">${IC.back}</button>`;
function nvGo(scr){S.nvFrom=S.screen==='main'?'main':S.screen;S.screen=scr;render()}

/* ---------- cart maths (selection, new coupons, gift wrap) ---------- */
function cartCalc(){
  const L=S.cart.filter(l=>!l.off);let sub=0,bund=0;
  L.forEach(l=>{const p=byId(l.id);sub+=p.price*l.q;if(l.look)bund+=Math.round(p.price*l.q*.10)});
  const after=sub-bund;let cp=0;
  if(S.coupon==='AURE100'&&after>=1500)cp=100;
  if(S.coupon==='FIRST10')cp=Math.min(300,Math.round(after*.10));
  if(S.coupon==='FESTIVE15'&&after>=1999)cp=Math.min(500,Math.round(after*.15));
  if(S.coupon==='GIFT200'&&after>=2499)cp=200;
  const gift=S.giftWrap&&L.length&&S.coupon!=='GIFT200'?49:0;
  const net=after-cp+gift;
  const ship=S.ship==='express'?79:S.ship==='today'?(net>=999?0:39):0;
  const cod=S.pay==='cod'?40:0;
  return {sub,bund,cp,net,gift,ship,cod,total:net+ship+cod,pts:Math.round(net*.05)};
}

/* ---------- tab bar: Home, Categories, [Bag FAB], Try on, Account ---------- */
function tabbar(){
  const tb=$('#tabbar');const show=S.screen==='main';tb.hidden=!show;if(!show)return;
  const n=cartCount();
  tb.innerHTML=[['home','Home','home'],['shop','Categories','grid'],['bag','Bag','cart'],['try','Try on','try'],['me','Account','me']].map(([k,l,ic])=>
   `<button class="tab${k==='bag'?' fab':''}" data-act="tab" data-t="${k}" ${S.tab===k?'aria-current="page"':''} aria-label="${l}${k==='bag'&&n?`, ${n} items`:''}">${k==='bag'?`<i class="fabc">${IC.cart}</i>`:IC[ic]}<span>${l}</span>${k==='bag'&&n?`<i class="badge">${n}</i>`:''}</button>`).join('');
}

/* ---------- product card ---------- */
function nvCard(p,o={}){
  const off=offOf(p),badge=o.badge!==undefined?o.badge:(p.tag||`-${off}%`);
  return `<article class="nc"><div class="nci"><button class="ncimg" data-act="pdp" data-id="${p.id}" aria-label="${p.name}">${art(p,o.si??shadeFor(p))}</button>${badge?`<span class="ncb">${badge}</span>`:''}
   <button class="nch" data-act="wish" data-id="${p.id}" aria-pressed="${S.wish.has(p.id)}" aria-label="Save ${p.name}">${IC.heart}</button>${o.cart?`<button class="ncc" data-act="qadd" data-id="${p.id}" aria-label="Add ${p.name} to bag">${IC.cart}</button>`:''}</div>
   <div class="ncm"><b class="ncn">${p.name}</b><span class="ncr">${IC.star}<b>${p.r}</b> (${fmtK(p.rc)} reviews)</span><span class="ncp num"><b>${rs(p.price)}</b><s>${rs(p.mrp)}</s></span>${o.off?`<em class="nco">-${off}%</em>`:''}</div></article>`;
}

/* ---------- splash + welcome (no model photo) ---------- */
function rSplash(){
  setTimeout(()=>{if(S.screen==='splash')go('welcome')},1900);
  return `<div class="nspl"><div class="c"><div class="tile">${IC.bag}</div><b>auré</b></div><small>Demo build · synthetic data</small></div>`;
}
function rWelcome(){
  const f=(id,pos,r,d,lbl)=>`<div class="nflt" style="${pos};--r:${r}deg;animation-delay:${d}s"><div>${art(byId(id),shadeFor(byId(id)))}</div><span>${lbl}</span></div>`;
  return `<div class="nwel"><div class="bigw" aria-hidden="true">auré</div>
   <button class="skip glass" data-act="wnext">Skip</button>
   ${f('serum','left:6%;top:78px',-7,0,'Haldi Glow Serum <em>₹899</em>')}${f('lip','right:6%;top:112px',6,.6,'Velvet Matte Lip <em>₹699</em>')}${f('jhumka','left:calc(50% - 59px);top:232px',-2,1.1,'Mini Jhumka <em>₹799</em>')}
   <div class="chipf glass" style="left:5%;top:412px;color:#fff">${IC.spark} Matched to your skin</div>
   <div class="chipf glass" style="right:5%;top:412px;color:#fff;animation-delay:1.4s">${IC.bolt} 30-min delivery</div>
   <div class="sheet3"><div class="lg"><i>${IC.bag}</i>auré</div>
    <h1>Beauty and fashion, <i>made for you.</i></h1>
    <p>Shades matched to your skin, sizes read from one photo, and looks that put both together.</p>
    <button class="btn block" data-act="wsignup">Get started</button>
    <button class="alt" data-act="wnext">I already have an account. <b>Log in</b></button></div></div>`;
}

/* ---------- home ---------- */
function deadline(){const d=new Date();d.setHours(23,59,59,0);return d.getTime()}
function cdHtml(){const s=Math.max(0,Math.floor((deadline()-Date.now())/1000));const h=String(Math.floor(s/3600)).padStart(2,'0'),m=String(Math.floor(s%3600/60)).padStart(2,'0'),x=String(s%60).padStart(2,'0');return `<span>${h}</span><i>:</i><span>${m}</span><i>:</i><span>${x}</span>`}
function twinkles(n=10){let s='';for(let i=0;i<n;i++)s+=`<i style="left:${(i*37+11)%96}%;top:${(i*53+7)%90}%;animation-delay:${(i*.37)%2.4}s"></i>`;return `<div class="spark tw" aria-hidden="true">${s}</div>`}
function rHome(){
  const pr=S.profile,t=TONES[pr.tone],unread=S.nvRead?0:3;
  const lips=byId('lip').shades.filter(s=>matched(0,s)).slice(0,4);
  const slides=[
   {bg:'linear-gradient(120deg,#10132B,#2A1240)',img:'kurta',k:'Diwali Glow Sale',t:'Up to <em>40%</em> off',p:'on festive looks and kurtas',a:'data-act="catgo" data-c="Kurtas"',chip:'Ends tonight',led:1},
   {bg:'linear-gradient(120deg,var(--dye),color-mix(in srgb,var(--dye) 60%,#2a0a1e))',img:'jhumka',k:'Wedding season edit',t:'Jhumkas from <em>₹799</em>',p:'Free gift wrap on every order',a:'data-act="catgo" data-c="Accessories"',chip:'New drop'},
   {bg:'linear-gradient(120deg,#3B2A05,#8A5A00)',img:'serum',k:'New in skin',t:'Haldi <em>Glow</em> Serum',p:'Brightening serum for uneven tone',a:'data-act="pdp" data-id="serum"',chip:'Skin ID pick',hl:'#FFE7A8'}];
  return `<div class="screen"><div class="scroll"><div class="nvin">
   <header class="nhead"><div class="nrow"><button class="nloc" data-act="storesgo" aria-label="Delivery location">${IC.pin}<span><small>Deliver to</small><b>Home, Indiranagar <i class="nchev">${IC.chev}</i></b></span></button>
    <button class="nib" data-act="nvgo" data-s="notifs" aria-label="Notifications, ${unread} new">${IC.bell}${unread?`<i class="nbadge">${unread}</i>`:''}</button>
    <button class="nib" data-act="tab" data-t="bag" aria-label="Bag">${IC.cart}${cartCount()?`<i class="nbadge">${cartCount()}</i>`:''}</button>
    <span class="nava" aria-hidden="true">${S.name[0]}</span></div>
    <p class="nhi">Good evening, ${S.name}. <i>Ready to glow?</i></p>
    <div class="nsearch"><button class="nsp" data-act="nvgo" data-s="search">${IC.search}<span>Search beauty, fashion, brands</span></button><button class="nr" data-act="nvgo" data-s="search" aria-label="Search by photo">${IC.cam}</button><button class="nr" data-act="micsoon" aria-label="Voice search">${IC.mic}</button></div></header>

   <section class="hero" aria-label="Offers"><div class="nvrow nvcar" id="hcar">${slides.map(s=>`<button class="hs${s.led?' led dark':''}" style="background:${s.bg};${s.hl?`--hl:${s.hl}`:''}" ${s.a}>${twinkles(8)}<img class="bgimg" src="media/${s.img}.jpg" alt="" onerror="this.remove()"><span class="chipg glass">${s.chip}</span>
     <div class="tx"><small>${IC.spark.replace('class="ico"','class="ico" style="width:13px;height:13px"')}${s.k}</small><b>${s.t}</b><p>${s.p}</p><span class="go2">Shop now ${IC.chev}</span></div></button>`).join('')}</div>
    <div class="ndots" data-for="hcar" aria-hidden="true">${slides.map((_,i)=>`<i class="${i?'':'on'}"></i>`).join('')}</div></section>

   <div class="nvsec"><h2>Updates</h2><button class="nvsee" data-act="nvgo" data-s="notifs">All ${IC.chev}</button></div>
   <div class="nvrow">${[['New in','dress','nvgo','data-s="search"'],['Festive','kurta','catgo','data-c="Kurtas"'],['Creators','lip','nvjump','data-to="creators"'],['Offers','bag','nvgo','data-s="offers"'],['Try-on','blush','tab','data-t="try"'],['Stores','jhumka','storesgo','']].map(([l,id,a,x],i)=>
     `<button class="story${i>3?' seen':''}" data-act="${a}" ${x}><span class="ring"><div>${art(byId(id),shadeFor(byId(id)))}</div>${i<2?'<span class="new">NEW</span>':''}</span>${l}</button>`).join('')}</div>

   <div class="nvsec"><h2>Categories</h2><button class="nvsee" data-act="catgo" data-c="All">See all ${IC.chev}</button></div>
   <div class="nvrow">${CATS.map(([c,id],i)=>`<button class="ncat" data-act="catgo" data-c="${c}"><span class="t">${art(byId(id),shadeFor(byId(id)))}</span>${c}${i===4?'<span class="nvtag lime">Fast</span>':''}</button>`).join('')}</div>

   <section class="sid" aria-label="Your Style ID"><small>${IC.spark.replace('class="ico"','class="ico" style="width:13px;height:13px"')} YOUR STYLE ID</small>
    <h3>${t.n} skin, ${pr.under} undertone. <i>${lips.length} lip shades</i> match you.</h3>
    <div class="tones">${lips.map(s=>`<i style="background:${s.c}" title="${s.n}"></i>`).join('')}<i style="background:${t.c}" title="Your skin tone"></i></div>
    <div class="acts"><button class="glass" data-act="tab" data-t="try">${IC.try}Try them on live<span>Camera or a photo</span></button><button class="glass" data-act="fitstart">${IC.body}${pr.body?`Fits you: ${pr.body.top} / ${pr.body.bottom}`:'Find my size'}<span>${pr.body?pr.body.label+' shape':'From one full-length photo'}</span></button></div></section>

   <div class="nvsec"><h2>Redeem and save</h2></div>
   <div class="rs2"><button class="rsb nvcard" data-act="nvgo" data-s="rewards"><span class="ic">${IC.star2||IC.crown}</span><span><b>Rewards</b><small class="num">${S.points.toLocaleString('en-IN')} points</small></span>${IC.chev}</button>
    <button class="rsb nvcard" data-act="nvgo" data-s="offers"><span class="ic">${IC.ticket}</span><span><b>Vouchers</b><small>${COUPONS.length} available</small></span>${IC.chev}</button></div>
   <button class="ticket led" data-act="nvcopy" data-c="FIRST10"><span class="l">${IC.pct}</span><span class="m"><b>10% off first order</b><small>Plus free delivery above ₹999</small></span><span class="code">FIRST10</span></button>

   <div class="nvsec"><h2>${IC.bolt} Flash Deals <span class="cd" data-cd>${cdHtml()}</span></h2><button class="nvsee" data-act="catgo" data-c="All">See all ${IC.chev}</button></div>
   <div class="nvrow">${['lip','kurta','shadow','bag','blush'].map(id=>nvCard(byId(id),{cart:1,badge:`-${offOf(byId(id))}%`})).join('')}</div>

   <section class="fest" aria-label="Festive celebrations"><div class="diya" aria-hidden="true"><svg viewBox="0 0 48 48"><path d="M24 6c4 6 6 9 6 13a6 6 0 0 1-12 0c0-4 2-7 6-13z" fill="#FFD27A"/><path d="M24 13c2 3 3 5 3 7a3 3 0 0 1-6 0c0-2 1-4 3-7z" fill="#FF8A3D"/><path d="M6 28h36c-2 8-9 13-18 13S8 36 6 28z" fill="#C98A21"/><path d="M6 28h36" stroke="#FFE3A3" stroke-width="2"/></svg></div>${twinkles(14)}
    <small>FESTIVE SEASON · DIWALI EDIT</small><h3>Celebrate in <i>colour.</i></h3>
    <p>Gift sets, free gift wrap with a handwritten card, and ₹200 off over ₹2,499 with GIFT200.</p>
    <div class="row3"><span class="glass">Free gift wrap</span><span class="glass">Same-day delivery</span><span class="glass">Engraving</span></div>
    <button class="btn" data-act="nvgo" data-s="gifts">${IC.gift} Open gift studio</button></section>

   <div class="nvsec"><h2>${IC.gift} Gifting</h2><button class="nvsee" data-act="nvgo" data-s="gifts">Gift finder ${IC.chev}</button></div>
   <div class="gift3"><button class="gft" data-act="nvgift" data-b="999"><span class="ic">${IC.gift}</span><b>Under ₹999</b><small>Lips, kohl, jhumkas</small></button>
    <button class="gft" data-act="nvgo" data-s="gifts"><span class="ic">${IC.box}</span><b>Festive hampers</b><small>Ready-made looks</small></button>
    <button class="gft" data-act="pdp" data-id="lip"><span class="ic">${IC.edit}</span><b>Personalised</b><small>Engrave a lipstick</small></button></div>

   <div class="nvsec" id="creators"><h2>${IC.spark} Star picks</h2></div>
   <div class="nvrow">${CREATORS.map(c=>`<article class="crt nvcard"><div class="who"><span class="nvavatar" style="--c1:${c.c[0]};--c2:${c.c[1]}">${c.n.split(' ').map(w=>w[0]).join('')}</span><span><b>${c.n} ${IC.verified}</b><small>${c.r}</small></span></div>
     <q>${c.q}</q><div class="pk">${c.ids.map(id=>`<button data-act="pdp" data-id="${id}" aria-label="${byId(id).name}">${art(byId(id),shadeFor(byId(id)))}</button>`).join('')}</div>
     <button class="btn" data-act="nvpicks" data-ids="${c.ids.join(',')}">Shop her picks · ${rs(c.ids.reduce((s,id)=>s+byId(id).price,0))}</button></article>`).join('')}</div>
   <p class="demo">Demo personas, not real people.</p>

   <div class="nvsec"><h2>${IC.flame} #WearingAURÉ</h2><button class="nvsee" data-act="nvshare">Share yours ${IC.chev}</button></div>
   <div class="nvrow">${UGC.map(([id,h,l],i)=>{const p=byId(id);return `<button class="rth" data-act="nvreel" data-i="${i}" aria-label="Watch ${h} wearing ${p.name}">${art(p,shadeFor(p))}<span class="rpl glass">${IC.play}</span><span class="rvw">${IC.play}${l}</span><span class="rpr glass-w"><b>${p.name}</b><em class="num">${rs(p.price)}</em></span></button>`}).join("")}</div>

   <div class="nvsec"><h2>Curated looks</h2><button class="nvsee" data-act="tab" data-t="shop">More ${IC.chev}</button></div>
   <div class="nvrow">${Object.values(LOOKS).map(l=>{const pz=lookPrice(l);return `<article class="lk nvcard"><div class="tri">${l.items.map(([id,si])=>`<div>${art(byId(id),si)}</div>`).join('')}</div><b>${l.name}</b><small>${l.note} · 3 pieces</small>
     <div class="pr"><span class="num">${rs(pz*.9)}<s>${rs(pz)}</s></span><button data-act="addlook" data-id="${l.id}">Add look</button></div></article>`}).join('')}</div>

   <div class="nvsec"><h2>Loved by customers</h2><button class="nvsee" data-act="nvrev" data-id="lip">All reviews ${IC.chev}</button></div>
   <div class="nvrow">${RVN.slice(0,3).map(([n,c1,c2],i)=>{const p=byId(['lip','kurta','serum'][i]);return `<article class="rv nvcard"><div class="who"><span class="nvavatar" style="--c1:${c1};--c2:${c2}">${n[0]}</span><span><b>${n}</b><small><span class="nvstar">${IC.star.repeat(5)}</span></small></span></div><p>${RVT[i]}</p>
     <button class="pp" data-act="pdp" data-id="${p.id}"><div>${art(p,shadeFor(p))}</div>${p.name}</button></article>`}).join('')}</div>

   <div class="nvsec"><h2>Recommended for you</h2></div>
   <div class="ngrid">${nvReco().map(id=>nvCard(byId(id),{off:1})).join('')}</div>
   <button class="strip nvcard" data-act="storesgo"><span class="ic">${IC.store}</span><span><b>Find a store near you</b><small>${AURE.STORES.filter(s=>AURE.isOpen(s)).length} of ${AURE.STORES.length} stores open now. Check stock, reserve, try on.</small></span>${IC.chev}</button>
  </div></div><button class="aipill" data-act="nvgo" data-s="ai"><i>${IC.spark}</i>Ask AURÉ AI</button></div>`;
}

/* ---------- categories / results ---------- */
const SYN={lipstick:'lip',lipsticks:'lip',lips:'lip',lipstic:'lip',matte:'matte',kajal:'kohl',kajol:'kohl',kaajal:'kohl',eyeliner:'kohl',liner:'kohl',surma:'kohl',earring:'jhumka',earrings:'jhumka',jhumkas:'jhumki',jhumki:'jhumka',jewellery:'jhumka',jewelry:'jhumka',purse:'potli',handbag:'potli',bag:'potli',bags:'potli',clutch:'potli',blusher:'blush',cheek:'blush',cheeks:'blush',rouge:'blush',eyeshadow:'shadow',eyeshadows:'shadow',palette:'shadow',skincare:'serum',glow:'serum',face:'serum',kurti:'kurta',kurtis:'kurta',kurtas:'kurta',suit:'kurta',salwar:'kurta',ethnic:'kurta',dresses:'dress',frock:'dress',western:'dress',coord:'co-ord',coords:'co-ord',set:'set',makeup:'beauty',cosmetics:'beauty'};
const STOP=new Set(['for','me','a','the','an','and','or','pls','please','some','in','of','to','my','with','show','want','need','i','under','best']);
function searchScore(p,q){const hay=(p.name+' '+p.cat+' '+p.type+' '+p.shades.map(s=>s.n).join(' ')+' '+(p.beauty?'beauty makeup':'fashion clothing')).toLowerCase().split(/[^a-z-]+/).filter(Boolean);
  let s=0;q.toLowerCase().split(/[^a-z-]+/).filter(t=>t&&!STOP.has(t)).forEach(t=>{const e=(SYN[t]||t).split(' ');if(e.some(x=>hay.some(w=>w===x||(x.length>2&&w.startsWith(x)))))s+=t===e[0]?2:1});return s}
function nvReco(){return ['serum','blush','dress','liner']}
function nvList(){
  let l=P.slice();
  if(S.filter&&S.filter!=='All')l=l.filter(p=>p.cat===S.filter);
  if(S.q){const sc=p=>searchScore(p,S.q);l=l.filter(p=>sc(p)>0).sort((a,b)=>sc(b)-sc(a))}
  if(S.fl.tone)l=l.filter(p=>!p.beauty||p.shades.some(s=>s.u!=='any'&&matched(p,s)));
  if(S.fl.rating)l=l.filter(p=>p.r>=S.fl.rating);
  l=l.filter(p=>p.price<=S.fl.max);
  if(S.nvSort===1)l.sort((a,b)=>a.price-b.price);if(S.nvSort===2)l.sort((a,b)=>b.price-a.price);if(S.nvSort===3)l.sort((a,b)=>b.r-a.r);
  return l;
}
function nFilters(){return (S.fl.tone?1:0)+(S.fl.rating?1:0)+(S.fl.max<3000?1:0)}
function rShop(){
  const l=nvList(),title=S.q?`“${S.q}”`:S.filter&&S.filter!=='All'?S.filter:'All products',nf=nFilters();
  const act=[];if(S.filter&&S.filter!=='All')act.push(['cat',S.filter]);if(S.q)act.push(['q',S.q]);if(S.fl.tone)act.push(['tone','Matches my tone']);if(S.fl.rating)act.push(['rating',S.fl.rating+'★ & up']);if(S.fl.max<3000)act.push(['max','Under '+rs(S.fl.max)]);
  return `<div class="screen"><div class="scroll"><div class="nvin">
   <div class="rtop">${back('tab','data-t="home"')}<h1>${title}</h1><div class="vt"><button data-act="nvview" data-v="grid" aria-pressed="${S.nvView==='grid'}" aria-label="Grid view">${IC.grid}</button><button data-act="nvview" data-v="list" aria-pressed="${S.nvView==='list'}" aria-label="List view">${IC.list}</button></div></div>
   <p class="rcount num">${l.length} results</p>
   <div class="fbar"><button class="nvchip" data-act="nvsort">${IC.sort}Sort: <b style="font-weight:700">${SORTS[S.nvSort]}</b></button><button class="nvchip${nf?' on':''}" data-act="nvsheet" data-s="filters">${IC.filter}Filters${nf?`<span class="cnt">${nf}</span>`:''}</button><button class="nvchip" data-act="nvsheet" data-s="filters">Price</button><button class="nvchip" data-act="nvgo" data-s="search">${IC.search}Search</button></div>
   ${act.length?`<div class="achips">${act.map(([k,v])=>`<button class="achip" data-act="nvunf" data-k="${k}">${v}${IC.close}</button>`).join('')}<button class="clr" data-act="nvclear">Clear all</button></div>`:''}
   <div class="catrow">${['All',...CATS.map(c=>c[0])].map(c=>`<button class="nvchip${(S.filter||'All')===c?' solid':''}" data-act="catgo" data-c="${c}">${c}</button>`).join('')}</div>
   ${l.length?(S.nvView==='grid'?`<div class="ngrid">${l.map(p=>nvCard(p,{off:1})).join('')}</div>`:`<div class="nlist">${l.map(p=>nvCard(p,{cart:1})).join('')}</div>`)
     :`<div class="emp"><span class="ic">${IC.search}</span><h2>${S.q?`No “${S.q}” yet`:'Nothing matches yet'}</h2><p>${S.q?'We may not stock it yet. Try one of these:':'Try a wider price or clear a filter.'}</p><div class="trend" style="justify-content:center">${['Lipstick','Kohl','Serum','Kurtas','Jhumkas'].map(t=>`<button data-act="nvsearch" data-q="${t.toLowerCase()}">${t}</button>`).join('')}</div><button class="btn" data-act="nvclear" style="margin-top:10px">Clear search</button></div>`}
  </div></div>${S.nvSheet==='filters'?filtersSheet(l.length):''}</div>`;
}
function filtersSheet(n){
  return `<div class="nvsh" data-act="nvsheetx"><div class="in" role="dialog" aria-label="Filters"><div class="gb"></div><h2>Filters <button data-act="nvreset">Reset</button></h2>
   <h4>Price range</h4><input class="rng" id="nvmax" type="range" min="399" max="3000" step="100" value="${S.fl.max}" aria-label="Maximum price">
   <div class="pbox"><span>₹399</span><small class="nvmute">to</small><span id="nvmaxl">${S.fl.max>=3000?'₹3,000+':rs(S.fl.max)}</span></div>
   <h4>Category</h4><div class="wrap">${['All',...CATS.map(c=>c[0])].map(c=>`<button class="nvchip${(S.filter||'All')===c?' on':''}" data-act="nvfcat" data-c="${c}">${(S.filter||'All')===c?IC.check:''}${c}</button>`).join('')}</div>
   <h4>Customer rating</h4><div class="wrap">${[4.5,4,0].map(r=>`<button class="nvchip${S.fl.rating===r?' on':''}" data-act="nvfr" data-r="${r}">${r?`<span class="nvstar">${IC.star}</span>${r} & up`:'Any'}</button>`).join('')}</div>
   <h4>Personal</h4><button class="tg" data-act="nvftone" role="switch" aria-checked="${S.fl.tone}">${IC.spark}Matches my skin tone<i class="sw2"></i></button>
   <button class="btn block" style="margin-top:18px" data-act="nvsheetc">Show ${n} results</button></div></div>`;
}

/* ---------- search ---------- */
function sugHtml(q){
  const terms=[...new Set([...P.map(p=>p.name.toLowerCase()),...CATS.map(c=>c[0].toLowerCase()),'matte lipstick','festive kurta','gift set','wedding jhumka'])];
  const m=q?terms.filter(t=>t.includes(q.toLowerCase())).slice(0,6):[];
  return m.map(t=>{const i=t.indexOf(q.toLowerCase());return `<button class="sug" data-act="nvsearch" data-q="${t}">${IC.search}<span>${t.slice(0,i)}<mark>${t.slice(i,i+q.length)}</mark>${t.slice(i+q.length)}</span><span class="ar">${IC.back}</span></button>`}).join('')||(q?`<p class="nvmute" style="padding:14px 0">No suggestions. Press enter to search all.</p>`:'');
}
function rSearchX(){
  return `<div class="screen"><div class="scroll nvscr" style="padding-top:56px"><div class="nvin">
   <div class="sbar">${back('nvback')}<label class="sin">${IC.search}<input id="nvq" value="${S.sq}" placeholder="Search products, shades, looks" aria-label="Search" autocomplete="off" enterkeyhint="search"><button class="cam" data-act="tab" data-t="try" aria-label="Search by photo">${IC.cam}</button><button data-act="micsoon" aria-label="Voice search">${IC.mic}</button></label></div>
   <div class="nvpad"><div id="nvsug">${sugHtml(S.sq)}</div>
    ${S.recent.length?`<div class="nvsec" style="margin:18px 0 4px"><h2>Recent searches</h2><button class="nvsee" data-act="nvrecx">Clear all</button></div>${S.recent.map((r,i)=>`<div class="sug"><button style="display:flex;gap:12px;align-items:center;flex:1;text-align:left" data-act="nvsearch" data-q="${r}">${IC.clock}<span>${r}</span></button><button data-act="nvrecd" data-i="${i}" aria-label="Remove ${r}">${IC.close}</button></div>`).join('')}`:''}
    <div class="nvsec" style="margin:22px 0 10px"><h2>${IC.flame} Trending now</h2></div>
    <div class="trend">${['Diwali kurta','Matte lipstick','Kohl','Haldi serum','Potli bag','Bridal jhumka'].map(t=>`<button data-act="nvsearch" data-q="${t.toLowerCase()}">${t}</button>`).join('')}</div>
    <div class="squick"><button data-act="tab" data-t="try"><i>${IC.cam}</i>Search by photo</button><button data-act="rescan"><i>${IC.scanf}</i>Scan my skin</button><button data-act="nvgo" data-s="ai"><i>${IC.spark}</i>Ask AURÉ AI</button></div></div>
  </div></div></div>`;
}

/* ---------- product detail ---------- */
function rPdp(){
  const p=byId(S.pdp),si=Math.min(S.pdpShade,p.shades.length-1),sh=p.shades[si],off=offOf(p);
  const st=AURE.STORES[0],tryable=['lip','blush','shadow'].includes(p.id);
  return `<div class="screen"><div class="scroll" style="padding-bottom:120px"><div class="nvin">
   <div class="pdv"><div class="g" data-act="pdpimg">${art(p,si,true,S.pdpImg)}</div>
    <div class="tb">${back()}<span class="sp"></span><button class="nvib" data-act="nvshare" aria-label="Share">${IC.share2}</button><button class="nvib" data-act="wish" data-id="${p.id}" aria-pressed="${S.wish.has(p.id)}" aria-label="Save">${IC.heart}</button></div>
    <div class="gd glass" aria-hidden="true">${[0,1,2].map(i=>`<i class="${i===S.pdpImg?'on':''}"></i>`).join('')}</div>
    ${tryable?`<button class="tryp glass-w" data-act="trypdp">${IC.try}Try on</button>`:p.sizes?`<button class="tryp glass-w" data-act="fitstart">${IC.ruler}My size</button>`:''}</div>
   <div class="pdb">
    <div class="brand"><b><i></i>AURÉ</b><span class="sep"></span><button data-act="nvrev" data-id="${p.id}"><span class="nvstar">${IC.star}</span><b>${p.r}</b> (${fmtK(p.rc)} reviews)</button></div>
    <h1>${p.name}</h1>
    <div class="price num"><b>${rs(p.price)}</b><s>${rs(p.mrp)}</s><span class="off">-${off}%</span><span class="sold">${fmtK(p.rc*6)}+ sold</span></div>
    <div class="nopt"><span>${p.beauty?'Shade':'Colour'}</span><div class="swt">${p.shades.map((s,i)=>`<button data-act="pdpshade" data-i="${i}" aria-pressed="${i===si}" aria-label="${s.n}" style="background:${s.c}"></button>`).join('')}</div></div>
    <p class="noptn"><b>${sh.n}</b>${p.beauty&&sh.u!=='any'&&matched(p,sh)?' · <span style="color:var(--dye);font-weight:700">Matches your skin</span>':''}</p>
    ${p.sizes?`<div class="nopt"><span>Size</span><div class="vp">${p.sizes.map(z=>`<button data-act="size" data-z="${z}" aria-pressed="${S.pdpSize===z}">${z}</button>`).join('')}</div></div>${S.profile.body?`<p class="noptn">Your fit scan says <b>${S.profile.body.top}</b></p>`:`<p class="noptn"><button class="link" style="color:var(--dye)" data-act="fitstart">Not sure? Find your size from a photo</button></p>`}`:''}
    <div class="perks"><div>${IC.truck}${st&&p.beauty?'Express in 30 min':'Free delivery tomorrow'}</div><div>${IC.returns}15-day easy returns</div><div>${IC.shield}100% authentic</div></div>
    ${p.id==='lip'||p.id==='bag'?`<div class="custom"><h4>${IC.edit} Make it yours</h4><p>${p.id==='lip'?'Engrave a name on the case. Free this festive season.':'Add initials on the clasp. Free this festive season.'}</p>
     <div class="eng"><input id="nveng" maxlength="10" placeholder="Up to 10 letters" value="${S.eng}" aria-label="Engraving text"><span class="engprev" id="nvengp">${S.eng||'Ananya'}</span></div>
     <button class="tg" style="padding-top:12px" data-act="nvpgift" role="switch" aria-checked="${S.pdpGift}">${IC.gift}Gift wrap with a card<i class="sw2"></i></button></div>`:''}
    <div class="nseller"><span class="lg">a</span><span><b>${st.name} ${IC.verified}</b><small><span class="nvstar">${IC.star}</span>4.9 (24.8k ratings) · in stock nearby</small></span><button data-act="pdpstores">Visit</button></div>
    <p class="desc">${p.desc}</p>
    <button class="rvlink" data-act="nvrev" data-id="${p.id}"><span class="big">${p.r}</span><span><span class="nvstar">${IC.star.repeat(5)}</span><small>${p.rc.toLocaleString('en-IN')} sample reviews · read what customers say</small></span>${IC.chev}</button>
    <div class="nvsec" style="margin:24px 0 12px"><h2>You may also like</h2></div></div>
   <div class="nvrow">${P.filter(x=>x.id!==p.id&&(x.beauty===p.beauty)).slice(0,5).map(x=>nvCard(x,{cart:1})).join('')}</div>
  </div></div>
  <div class="pbuy glass-w"><div class="nqty"><button data-act="nvpq" data-d="-1" aria-label="Decrease">${IC.minus}</button><b class="num">${S.pdpQ}</b><button data-act="nvpq" data-d="1" aria-label="Increase">${IC.plus}</button></div>
   <button class="btn" data-act="nvadd">Add to Cart</button><button class="nvbtn2" data-act="nvadd" data-buy="1">Buy Now</button></div></div>`;
}

/* ---------- reviews ---------- */
function rReviewsX(){
  const p=byId(S.pdp||'lip'),dist=[78,12,6,2,2];
  const list=RVN.map((r,i)=>({n:r[0],c1:r[1],c2:r[2],t:RVT[(i+P.indexOf(p))%RVT.length],s:i===3?4:5,ph:i%2===0,d:['2 days ago','5 days ago','1 week ago','2 weeks ago','3 weeks ago'][i]}))
   .filter(r=>S.rvF==='All'||(S.rvF==='With photos'&&r.ph)||(S.rvF==='5 stars'&&r.s===5)||S.rvF==='Verified');
  return `<div class="screen"><div class="scroll"><div class="nvin">
   <div class="nvbar">${back('nvback')}<h1>Ratings & Reviews</h1><div class="r"><button class="nvib" data-act="wish" data-id="${p.id}" aria-pressed="${S.wish.has(p.id)}" aria-label="Save">${IC.heart}</button></div></div>
   <div class="rsum nvcard"><div><div class="big">${p.r}</div><span class="nvstar">${IC.star.repeat(5)}</span><br><small>Based on ${p.rc.toLocaleString('en-IN')} reviews</small></div>
    <div class="bars">${dist.map((v,i)=>`<div><span>${5-i}</span>${IC.star}<i><em style="width:${v}%"></em></i><span>${v}%</span></div>`).join('')}</div></div>
   <div class="aisum"><h4>${IC.spark} What customers say</h4><p>${p.beauty?'Rich colour that lasts, a comfortable feel, and shades that match the app’s pick.':'Soft fabric, true-to-size fit, and a finish that looks more expensive than it is.'}</p>
    <div class="pc2"><div><span class="nvtag ok" style="align-self:flex-start">Pros</span><span>${IC.check.replace('class="ico"','class="ico y"')}${p.beauty?'Long-lasting':'True to size'}</span><span>${IC.check.replace('class="ico"','class="ico y"')}${p.beauty?'Shade match':'Fabric quality'}</span><span>${IC.check.replace('class="ico"','class="ico y"')}Fast delivery</span></div>
     <div><span class="nvtag" style="align-self:flex-start;background:#EEEBF0;color:var(--ink2)">Cons</span><span>${IC.minus.replace('class="ico"','class="ico n"')}${p.beauty?'Small size':'Needs ironing'}</span></div></div>
    <button class="askai" data-act="nvgo" data-s="ai">${IC.spark}Ask AURÉ AI about these reviews ${IC.chev}</button></div>
   <div class="seg2"><button data-act="nvrvt" data-t="r" aria-pressed="${S.rvTab==='r'}">Reviews</button><button data-act="nvrvt" data-t="q" aria-pressed="${S.rvTab==='q'}">Questions (48)</button></div>
   ${S.rvTab==='r'?`<div class="nvchips" style="margin-top:12px">${['All','With photos','5 stars','Verified'].map(f=>`<button class="nvchip${S.rvF===f?' solid':''}" data-act="nvrvf" data-f="${f}">${f}</button>`).join('')}</div>
   ${list.map(r=>`<article class="rvi nvcard"><div class="top"><span class="nvavatar" style="--c1:${r.c1};--c2:${r.c2}">${r.n[0]}</span><div><b>${r.n}</b><span class="nvstar">${IC.star.repeat(r.s)}</span></div><small>${r.d}</small></div>
     <p class="vf">${IC.check}Verified purchase</p><p>${r.t}</p>${r.ph?`<div class="ph"><div>${art(p,0)}</div><div>${art(p,1,true,1)}</div></div>`:''}
     <div class="hl"><button data-act="nvhelp">${IC.thumb}Helpful (${12+r.n.length})</button></div></article>`).join('')}`
   :[['Is this suitable for sensitive skin?','Yes. It is fragrance-free and dermatologically tested. Patch test first if unsure.'],['Does the colour transfer?','Once it sets in about a minute, very little. Blot once for zero transfer.'],['Can I return it if the shade is wrong?','Yes, within 15 days if unused. The Try on feature helps pick right the first time.']].map(([q,a])=>`<article class="rvi nvcard"><b>${q}</b><p style="color:var(--ink2)">${a}</p><small class="nvmute">Answered by AURÉ · 3 found this helpful</small></article>`).join('')}
   <p class="demo" style="margin-top:12px">Sample reviews for the demo.</p>
  </div></div></div>`;
}

/* ---------- bag ---------- */
function rBag(){
  if(!S.cart.length)return `<div class="screen"><div class="scroll"><div class="nvin"><div class="nvbar">${back('tab','data-t="home"')}<h1>My Bag</h1><span></span></div>
   <div class="emp"><span class="ic">${IC.cart}</span><h2>Your bag is empty</h2><p>Start with a look picked for your skin, or browse today’s flash deals.</p><button class="btn" data-act="catgo" data-c="All">Start shopping</button></div>
   <div class="nvsec"><h2>Picked for you</h2></div><div class="ngrid">${['lip','serum','kurta','jhumka'].map(id=>nvCard(byId(id),{cart:1})).join('')}</div></div></div></div>`;
  const c=cartCalc(),thr=999,left=Math.max(0,thr-c.net),sel=S.cart.filter(l=>!l.off).length;
  const fbt=P.filter(p=>!S.cart.some(l=>l.id===p.id)).slice(0,5);
  return `<div class="screen"><div class="scroll" style="padding-bottom:210px"><div class="nvin">
   <div class="nvbar">${back('tab','data-t="home"')}<h1>My Bag (${cartCount()})</h1><div class="r"><button class="nvsee" data-act="nvselall">${sel===S.cart.length?'Deselect':'Select all'}</button></div></div>
   <div class="fdel"><div class="t">${IC.truck}${left?`<span>Add <b>${rs(left)}</b> more to get <b style="color:var(--ink)">FREE delivery</b></span>`:`<span><b>Free delivery unlocked</b> on today’s slot</span>`}</div>
    <div class="bar"><i style="width:${Math.min(100,c.net/thr*100)}%"></i></div><small class="num">${rs(c.net)} / ${rs(thr)}</small></div>
   <section class="grp nvcard"><div class="gh"><i>${IC.home}</i>AURÉ Official Store ${IC.chev.replace('class="ico"','class="ico" style="width:15px;height:15px;color:var(--mute)"')}</div>
    ${S.cart.map((l,i)=>{const p=byId(l.id),sh=p.shades[l.si]||p.shades[0];return `<div class="ci"><button class="ck" data-act="nvsel" data-i="${i}" role="checkbox" aria-checked="${!l.off}" aria-label="Include ${p.name}">${IC.check}</button>
     <button class="th" data-act="pdp" data-id="${p.id}" data-si="${l.si}" aria-label="${p.name}">${art(p,l.si)}</button>
     <div class="d"><b>${p.name}</b><small>${sh.n}${l.size?' · '+l.size:''}${l.look?' · look −10%':''}</small>${l.eng?`<span class="engtag">Engraved “${l.eng}”</span>`:''}<span class="p num">${rs(p.price*l.q)}</span>
      <button class="del" data-act="rm" data-i="${i}" aria-label="Remove ${p.name}">${IC.trash}</button>
      <div class="row"><button class="sv" data-act="nvlater" data-i="${i}">${IC.bookmark}Save for later</button><div class="mq"><button data-act="qty" data-i="${i}" data-d="-1" aria-label="Decrease">${IC.minus}</button><span class="num">${l.q}</span><button data-act="qty" data-i="${i}" data-d="1" aria-label="Increase">${IC.plus}</button></div></div></div></div>`}).join('')}</section>
   <div class="giftrow"><button class="tg" data-act="nvgw" role="switch" aria-checked="${S.giftWrap}">${IC.gift}<span>Gift wrap with a handwritten card <small class="nvmute">${S.coupon==='GIFT200'?'Free':'₹49'}</small></span><i class="sw2"></i></button>
    ${S.giftWrap?`<textarea id="nvgm" maxlength="120" aria-label="Gift message">${S.giftMsg}</textarea>`:''}</div>
   <div class="nvsec"><h2>Frequently bought together</h2></div>
   <div class="nvrow">${fbt.map(p=>`<div class="fbt nvcard"><button class="th" data-act="pdp" data-id="${p.id}" aria-label="${p.name}">${art(p,shadeFor(p))}</button><button class="ncc" data-act="qadd" data-id="${p.id}" aria-label="Add ${p.name}">${IC.plus}</button><b>${p.name}</b><span class="num">${rs(p.price)}</span></div>`).join('')}</div>
   <label class="disc">${IC.ticket}<input id="cpn" value="${S.coupon}" placeholder="Enter discount code" aria-label="Discount code"><button data-act="nvcoupon">Apply</button></label>
   <p style="padding:8px 20px 0;font-size:12px" class="nvmute">Try FIRST10, AURE100, FESTIVE15 or GIFT200. <button class="link" style="color:var(--dye)" data-act="nvgo" data-s="offers">See all offers</button></p>
   <div class="nsum nvcard num"><div><span>Subtotal (${sel} items)</span><b>${rs(c.sub)}</b></div>${c.bund?`<div class="g"><span>Look bundle</span><b>−${rs(c.bund)}</b></div>`:''}${c.cp?`<div class="g"><span>Voucher ${S.coupon}</span><b>−${rs(c.cp)}</b></div>`:''}${c.gift?`<div><span>Gift wrap</span><b>${rs(c.gift)}</b></div>`:''}
    <div><span>Delivery</span><span class="nvmute">Chosen at checkout</span></div><div class="tt"><span>Total</span><span>${rs(c.net)}</span></div><div class="pts">${IC.crown}You earn ${c.pts} points on this order</div></div>
  </div></div>
  <div class="cbar glass-w" style="bottom:84px;padding:10px 18px;border-radius:22px 22px 0 0"><div class="t"><small>Total</small><b class="num">${rs(c.net)}</b></div><button class="btn" data-act="checkout" ${sel?'':'disabled'}>Checkout (${sel})</button></div></div>`;
}

/* ---------- checkout ---------- */
const miniMap=`<svg viewBox="0 0 96 78" aria-hidden="true"><rect width="96" height="78" fill="#E9EEF0"/><rect x="58" y="4" width="34" height="22" rx="3" fill="#CFEBD0"/><path d="M-5 50L100 30M30 -5L48 90M70 -5L60 90" stroke="#fff" stroke-width="7"/><path d="M-5 70L100 62" stroke="#BFD9F2" stroke-width="6"/><g transform="translate(40 22)"><path d="M8 26s9-8 9-15A9 9 0 0 0-1 11C-1 18 8 26 8 26z" fill="var(--dye)"/><circle cx="8" cy="11" r="3.500" fill="#fff"/></g></svg>`;
function rCheckout(){
  const c=cartCalc(),fash=hasFashion();
  const rad=(act,k,on,ic,t,s,pr)=>`<button class="rad" data-act="${act}" data-k="${k}" role="radio" aria-checked="${on}"><span class="o"></span>${ic}<span class="tx"><b>${t}</b><small>${s}</small></span>${pr!==undefined?`<span class="pr num">${pr}</span>`:''}</button>`;
  return `<div class="screen"><div class="scroll" style="padding-bottom:210px"><div class="nvin">
   <div class="nvbar"><button class="nvib" data-act="tab" data-t="bag" aria-label="Back">${IC.back}</button><h1>Checkout</h1><span></span></div>
   <div class="stp"><div class="done"><i>${IC.check}</i>Address</div><div class="cur"><i>2</i>Delivery</div><div><i>3</i>Payment</div></div>
   <section class="ck2 nvcard"><h3>Shipping address <button data-act="nvsoon" data-m="Address book opens here">Change</button></h3>
    <div class="naddr"><div class="mmap">${miniMap}</div><div><b>${S.name} Rao</b><p>14, 100 Feet Road, Indiranagar, Bengaluru 560038</p><small>${IC.phone2}+91 98450 12345</small></div></div></section>
   <section class="ck2 nvcard" role="radiogroup" aria-label="Delivery options"><h3>Delivery options</h3>
    ${rad('ship','tomorrow',S.ship==='tomorrow',IC.truck,'Standard','Tomorrow by 9 pm','Free')}
    ${rad('ship','express',S.ship==='express',IC.bolt,'Express','In 30 minutes from Indiranagar hub','₹79')}
    ${rad('ship','today',S.ship==='today',IC.cal,'Schedule a time','Today, 6 to 9 pm',c.net>=999?'Free':'₹39')}
    ${fash?`<button class="tg" style="margin-top:8px" data-act="door" role="switch" aria-checked="${S.door}">${IC.hanger}Try at door, pay for what you keep<i class="sw2"></i></button>`:''}</section>
   <section class="ck2 nvcard" role="radiogroup" aria-label="Payment method"><h3>Payment method</h3>
    ${rad('pay','upi',S.pay==='upi',`<span class="pmi" style="background:linear-gradient(135deg,#16A34A,#0EA5E9)">UPI</span>`,'UPI','ananya@okaxis · instant')}
    ${rad('pay','card',S.pay==='card',`<span class="pmi">VISA</span>`,'Credit card ending 4242','Pay in 3 with no-cost EMI')}
    ${rad('pay','cod',S.pay==='cod',`<span class="pmi" style="background:#F5B301;color:#0a0a0a">₹</span>`,'Cash on delivery','+₹40 handling','')}</section>
   <div class="nsum nvcard num"><div><span>Items</span><b>${rs(c.sub)}</b></div>${c.bund?`<div class="g"><span>Look bundle</span><b>−${rs(c.bund)}</b></div>`:''}${c.cp?`<div class="g"><span>Voucher ${S.coupon}</span><b>−${rs(c.cp)}</b></div>`:''}${c.gift?`<div><span>Gift wrap</span><b>${rs(c.gift)}</b></div>`:''}
    <div><span>Delivery</span><b>${c.ship?rs(c.ship):'Free'}</b></div>${c.cod?`<div><span>COD fee</span><b>${rs(c.cod)}</b></div>`:''}<div class="tt"><span>Total</span><span>${rs(c.total)}</span></div><div class="pts">${IC.crown}+${c.pts} points with this order</div></div>
   <p class="priv">${IC.lock}Payments are simulated. Nothing is charged.</p>
  </div></div>
  <div class="cbar glass-w"><div class="t"><small>To pay</small><b class="num">${rs(c.total)}</b></div><button class="btn" data-act="pay-now">${IC.lock} Place order</button></div></div>`;
}

/* ---------- order tracking ---------- */
function rSuccess(){
  const o=S.order||{id:'AU-48213',total:0,pts:0,eta:'Arriving in 30 min'};const items=S._lastCart||[];const first=items[0]?byId(items[0].id):byId('lip');
  const now=new Date(),tm=m=>{const d=new Date(now.getTime()+m*60000);return d.toLocaleTimeString('en-IN',{hour:'numeric',minute:'2-digit'})};
  const steps=[['Order confirmed',tm(0)],['Packed at Indiranagar hub',tm(4)],['Picked up by Ravi',tm(8)],['Out for delivery','Arriving '+tm(30)],['Delivered','']];
  const k=S.trackStep||0;
  after=()=>{if(!S.trackRun){S.trackRun=true;[1500,3500,6000].forEach((d,i)=>setTimeout(()=>{if(S.screen==='success'){S.trackStep=i+1;view.querySelectorAll('.tl .s').forEach((e,j)=>{e.classList.toggle('on',j<=S.trackStep);e.classList.toggle('cur',j===S.trackStep)})}},d))}};
  const eta=S.ship==='express'?'Arriving in 30 min':S.ship==='today'?'Arriving today':'Arriving tomorrow';
  return `<div class="screen"><div class="scroll nobar" style="padding-bottom:40px">
   <div class="tmap"><svg class="m" viewBox="0 0 390 350" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
     <rect width="390" height="350" fill="#EEF0F3"/>
     ${[[20,20,90,70],[130,30,80,60],[250,10,110,80],[30,240,100,70],[160,250,90,80],[290,240,80,90],[40,120,60,50],[300,110,70,60]].map(([x,y,w,h],i)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="${i===2||i===5?'#D3EDD2':'#E2E6EA'}"/>`).join('')}
     <path d="M0 105H390M0 225H390M115 0V350M240 0V350" stroke="#fff" stroke-width="14"/><path d="M0 330L390 300" stroke="#C9DFF3" stroke-width="12"/>
     <path d="M58 196 C 120 150, 150 260, 210 210 S 300 140, 330 200" fill="none" stroke="color-mix(in srgb,var(--dye) 25%,transparent)" stroke-width="12" stroke-linecap="round"/>
     <path d="M58 196 C 120 150, 150 260, 210 210 S 300 140, 330 200" fill="none" stroke="var(--dye)" stroke-width="4" stroke-linecap="round"/>
     <g transform="translate(40 150)"><path d="M18 44s16-14 16-26A16 16 0 0 0 2 18c0 12 16 26 16 26z" fill="var(--dye)"/><circle cx="18" cy="18" r="9" fill="#fff"/><circle cx="18" cy="46" r="7" fill="color-mix(in srgb,var(--dye) 30%,transparent)"/></g>
     <g transform="translate(312 154)"><path d="M18 44s16-14 16-26A16 16 0 0 0 2 18c0 12 16 26 16 26z" fill="var(--dye)"/><path d="M12 22v-5l6-5 6 5v5z" fill="#fff"/></g></svg>
    <span class="rider">${IC.scooter}</span>
    <div class="tb"><button class="nvib" data-act="finish" aria-label="Back to home">${IC.back}</button><button class="nvib" data-act="nvsoon" data-m="Help is a chat away in the full app" aria-label="Help">${IC.help}</button></div></div>
   <div class="tsh"><div class="gb"></div><div class="nvin">
    <div class="neta"><h1>${eta}</h1><span class="ontime"><i></i>On time</span></div>
    <p class="nvmute" style="font-size:12.5px;margin-top:2px">Order ${o.id} · paid ${rs(o.total)}</p>
    <div class="rdr nvcard"><span class="nvavatar" style="width:52px;height:52px;--c1:#0EA5E9;--c2:#5B6EE8">RK</span><div><b>Ravi Kumar</b><small><span class="nvstar">${IC.star}</span>4.9 · ${IC.scooter}Electric scooter</small></div>
     <div class="cta"><button data-act="nvsoon" data-m="Calling is disabled in the demo" aria-label="Call rider">${IC.phone2}</button><button data-act="nvsoon" data-m="Chat with Ravi opens here" aria-label="Message rider">${IC.chat||IC.send}</button></div></div>
    <div class="tl">${steps.map((s,i)=>`<div class="s ${i<=k?'on':''} ${i===k?'cur':''}"><span class="dt">${IC.check}</span><div><b>${s[0]}</b><small>${s[1]}</small></div></div>`).join('')}</div>
    <div class="ordc nvcard"><div class="th">${art(first,0)}</div><div><b>Order #${o.id}, ${items.reduce((a,l)=>a+l.q,0)||1} items</b><small>${items.map(l=>byId(l.id).name).slice(0,2).join(', ')||first.name}</small></div></div>
    <div class="ptsw"><span style="font-size:30px">${IS('crown',30)}</span><div><b>+${o.pts} points</b><small>Now ${S.points.toLocaleString('en-IN')} points · ${tierInfo().cur.n} member</small></div></div>
    <button class="help" data-act="nvsoon" data-m="Support opens here in the full app">Need help with this order?</button>
    <button class="btn block" style="margin-top:14px" data-act="finish">Continue shopping</button></div></div>
  </div></div>`;
}

/* ---------- account ---------- */
function rMe(){
  const tn=tierInfo(),pr=S.profile,t=TONES[pr.tone];const ordered=S.order?1:0;
  const mi=(ic,l,v,act,x='')=>`<button class="mi" ${act?`data-act="${act}"`:''} ${x}><i>${IC[ic]}</i>${l}<span class="v">${v||''}${IC.chev}</span></button>`;
  return `<div class="screen"><div class="scroll"><div class="nvin">
   <div class="pfh"><div class="pfa"><span class="nvavatar">${S.name[0]}</span><button data-act="nvsoon" data-m="Photo upload opens here" aria-label="Edit photo">${IC.edit}</button></div>
    <div><h1>${S.name} Rao</h1><p>ananya@example.com</p><span class="ntier">${IC.crown}${tn.cur.n} Member</span></div><button class="nvib gear" data-act="nvsoon" data-m="Settings open here" aria-label="Settings">${IC.gear}</button></div>
   <div class="stats"><button class="nvcard" data-act="nvsoon" data-m="Order history"><span>${IC.box}</span><b>${3+ordered}</b><small>Orders</small></button><button class="nvcard" data-act="savedgo"><span>${IC.heart}</span><b>${S.wish.size}</b><small>Wishlist</small></button>
    <button class="nvcard" data-act="nvgo" data-s="offers"><span>${IC.ticket}</span><b>${COUPONS.length}</b><small>Vouchers</small></button><button class="nvcard" data-act="nvgo" data-s="rewards"><span>${IC.crown}</span><b class="num">${S.points.toLocaleString('en-IN')}</b><small>Points</small></button></div>
   <section class="myo nvcard"><h3>My Orders <span>${IC.chev}</span></h3><div class="r5">
    ${[['wallet','To Pay',0],['box','To Ship',ordered],['truck','To Receive',ordered],['star2','To Review',2],['returns','Returns',0]].map(([ic,l,n])=>`<button data-act="${l==='To Receive'&&ordered?'nvtrack':'nvsoon'}" data-m="${l}"><i>${IC[ic]||IC.star}${n?`<em>${n}</em>`:''}</i>${l.replace(' ','<br>')}</button>`).join('')}</div></section>
   <div class="nvsec"><h2>${IC.spark} Personal</h2></div>
   <section class="nmlist nvcard">
    ${mi('scanf','My Style ID',`${t.n}, ${pr.under}`,'rescan')}
    ${mi('body','My fit',pr.body?`${pr.body.top} / ${pr.body.bottom}`:'Not scanned','fitstart')}
    ${mi('drop','App colour',PIG[pr.pig].n,'redo')}
    ${mi('try','Virtual try-on','','tab','data-t="try"')}
    ${mi('spark','Ask AURÉ AI','','nvgo','data-s="ai"')}</section>
   <div class="nvsec"><h2>Account</h2></div>
   <section class="nmlist nvcard">
    ${mi('pin','Addresses','2 saved','nvsoon','data-m="Address book"')}
    ${mi('card','Payment methods','UPI, Visa','nvsoon','data-m="Payment methods"')}
    ${mi('gift','Gift studio','','nvgo','data-s="gifts"')}
    ${mi('store','Stores near me','','storesgo')}
    ${mi('globe','Language','English / हिन्दी','nvsoon','data-m="Language"')}
    ${mi('bell','Notifications',S.nvRead?'':'3 new','nvgo','data-s="notifs"')}
    <button class="mi" data-act="nvdark" role="switch" aria-checked="${S.dark}"><i>${IC.moon}</i>Dark mode<span class="v"><i class="sw2" style="background:${S.dark?'var(--dye)':''}"></i></span></button>
    ${mi('help','Help center','','nvsoon','data-m="Help center"')}
    ${mi('users','Invite friends (earn ₹200)','','copy')}
    ${mi('back','Sign out','','signout')}</section>
  </div></div></div>`;
}

/* ---------- notifications ---------- */
function rNotifsX(){
  const N=[['Today',[['bolt','#F00E83','Flash deal live','Velvet Matte Lip in Rani is 13% off until midnight.','2 min ago','pdp','data-id="lip"'],
    ['truck','#0EA5E9','Your order is on the way','Ravi picked it up from Indiranagar. Track it live.','18 min ago','nvtrack',''],
    ['ticket','#F5B301','A coupon for you','FESTIVE15 saves up to ₹500 this week.','1 h ago','nvgo','data-s="offers"']]],
   ['Earlier',[['heart','#E8264E','Back in stock','Mini Jhumka in Antique Gold is back at MG Road.','Yesterday','pdp','data-id="jhumka"'],
    ['crown','#8A5A00',`${S.points-1000} points to Radiance`,'Reach Radiance for early access to drops.','2 days ago','nvgo','data-s="rewards"'],
    ['spark','#5B6EE8','New: Diwali edit','24 new looks with free gift wrap.','3 days ago','catgo','data-c="Kurtas"']]]];
  return `<div class="screen"><div class="scroll"><div class="nvin">
   <div class="nvbar">${back('nvback')}<h1>Notifications</h1><div class="r"><button class="nvsee" data-act="nvreadall">Read all</button></div></div>
   <div class="ntabs">${['All','Orders','Offers','Updates'].map(t=>`<button class="nvchip${S.ntTab===t?' solid':''}" data-act="nvnt" data-t="${t}">${t}</button>`).join('')}</div>
   ${N.map(([g,l])=>`<p class="ngrp">${g}</p>${l.filter(n=>S.ntTab==='All'||(S.ntTab==='Orders'&&n[0]==='truck')||(S.ntTab==='Offers'&&['bolt','ticket'].includes(n[0]))||(S.ntTab==='Updates'&&['heart','crown','spark'].includes(n[0]))).map((n,i)=>`<button class="nt${!S.nvRead&&g==='Today'?' unread':''}" data-act="${n[5]}" ${n[6]}><span class="ic" style="background:${n[1]}">${IC[n[0]]}</span><span><b>${n[2]}</b><p>${n[3]}</p><small>${n[4]}</small></span></button>`).join('')}`).join('')}
  </div></div></div>`;
}

/* ---------- offers ---------- */
function rOffersX(){
  return `<div class="screen"><div class="scroll"><div class="nvin">
   <div class="nvbar">${back('nvback')}<h1>Offers & Coupons</h1><span></span></div>
   <button class="ticket led" data-act="nvgo" data-s="rewards"><span class="l">${IC.crown}</span><span class="m"><b class="num">${S.points.toLocaleString('en-IN')} points</b><small>Worth ${rs(S.points/10)} on your next order</small></span><span class="code">Redeem</span></button>
   <div class="nvsec"><h2>Your coupons</h2></div>
   ${COUPONS.map(c=>`<div class="cpn${S.coupon===c.c?' used':''}"><div class="l"><b>${c.v}</b><small>OFF</small></div><div class="r"><b>${c.t}</b><p>${c.d}</p><div class="ft"><code>${c.c}</code><button data-act="nvapply" data-c="${c.c}">${S.coupon===c.c?'Applied':'Apply'}</button></div></div></div>`).join('')}
   <div class="nvsec"><h2>Bank & UPI offers</h2></div>
   <div class="nvrow">${[['UPI','5% cashback up to ₹100','#16A34A'],['HDFC','10% off with credit cards','#0EA5E9'],['EMI','No-cost EMI above ₹2,999','#5B6EE8']].map(([a,b,c])=>`<div class="redeem nvcard"><span class="ic" style="background:${c};color:#fff;font-weight:800;font-size:11px">${a}</span><b style="font-size:13.5px">${b}</b><small>Auto-applied at checkout</small></div>`).join('')}</div>
  </div></div></div>`;
}

/* ---------- rewards ---------- */
function rRewardsX(){
  const tn=tierInfo();
  return `<div class="screen"><div class="scroll"><div class="nvin">
   <div class="nvbar">${back('nvback')}<h1>AURÉ Rewards</h1><span></span></div>
   <section class="rwh led dark"><span class="ntier tierb">${IC.crown}${tn.cur.n}</span><small>Your points</small><div class="pts num" data-count="${S.points}">${S.points.toLocaleString('en-IN')}<span>pts</span></div>
    <div class="tb2"><span>${tn.cur.n}</span><span>${tn.next?tn.next.n+' at '+tn.next.at.toLocaleString('en-IN'):'Top tier'}</span></div><div class="bar"><i style="width:${tn.pct}%"></i></div>
    <p style="font-size:12px;opacity:.85;margin-top:8px">${tn.next?`${(tn.next.at-S.points).toLocaleString('en-IN')} points to ${tn.next.n}. Early access to festive drops.`:'You get every perk.'}</p></section>
   <div class="nvsec"><h2>Your perks</h2></div>
   <div class="perk2"><div>${IC.bolt}Free express twice a month</div><div>${IC.gift}Birthday gift</div><div>${IC.cal}Early drop access</div></div>
   <div class="nvsec"><h2>Redeem points</h2></div>
   <div class="nvrow">${[[500,'₹50 voucher','ticket'],[1000,'Free kohl pencil','gift'],[2000,'₹250 voucher','ticket'],[3000,'Makeover at a store','store']].map(([pt,l,ic])=>`<div class="redeem nvcard"><span class="ic">${IC[ic]}</span><b>${l}</b><small class="num">${pt.toLocaleString('en-IN')} points</small><button data-act="nvredeem" data-p="${pt}" data-l="${l}" ${S.points<pt?'disabled style="opacity:.5"':''}>${S.points<pt?'Locked':'Redeem'}</button></div>`).join('')}</div>
   <div class="nvsec"><h2>Ways to earn</h2></div>
   <section class="earn nvcard">${[['cart','Shop','5 points per ₹100'],['star2','Write a review','50 points, 100 with a photo'],['users','Refer a friend','200 points each'],['scanf','Complete your Style ID','150 points, once'],['cal','Birthday month','2x points all month']].map(([ic,a,b])=>`<div class="mi" style="cursor:default"><i>${IC[ic]||IC.star}</i>${a}<span class="v">${b}</span></div>`).join('')}</section>
  </div></div></div>`;
}

/* ---------- gift studio ---------- */
function rGiftsX(){
  const pool=P.filter(p=>p.price<=S.budget).sort((a,b)=>b.r-a.r);
  return `<div class="screen"><div class="scroll"><div class="nvin">
   <div class="nvbar">${back('nvback')}<h1>Gift Studio</h1><span></span></div>
   <section class="ghero"><h2>Gifts that feel <i>personal.</i></h2><p>Pick the occasion and budget. We wrap it, write the card and deliver today.</p>
    <svg class="box" viewBox="0 0 96 96" aria-hidden="true"><rect x="14" y="40" width="68" height="48" rx="6" fill="var(--dye)"/><rect x="10" y="30" width="76" height="16" rx="4" fill="color-mix(in srgb,var(--dye) 75%,#000)"/><rect x="43" y="30" width="10" height="58" fill="#FFD27A"/><path d="M48 30c-8-14-24-12-18-2 3 4 12 3 18 2zM48 30c8-14 24-12 18-2-3 4-12 3-18 2z" fill="#FFD27A"/></svg></section>
   <div class="nvsec"><h2>Occasion</h2></div><div class="nvchips">${['Diwali','Wedding','Birthday','Rakhi','Anniversary'].map(o=>`<button class="nvchip${S.occ===o?' solid':''}" data-act="nvocc" data-o="${o}">${o}</button>`).join('')}</div>
   <div class="nvsec"><h2>Budget</h2></div><div class="nvchips">${[999,1500,2500,5000].map(b=>`<button class="nvchip${S.budget===b?' solid':''}" data-act="nvgift" data-b="${b}">Under ${rs(b)}</button>`).join('')}</div>
   <div class="nvsec"><h2>${pool.length} ideas for ${S.occ}</h2></div>
   <div class="ngrid">${pool.slice(0,6).map(p=>nvCard(p,{cart:1})).join('')}</div>
   <div class="nvsec"><h2>Your card</h2></div>
   <div class="gcard"><small>${S.occ.toUpperCase()} · TO MY FAVOURITE PERSON</small><p id="gcp">${S.giftMsg}</p><div class="fr">With love, ${S.name}</div></div>
   <div class="giftrow"><textarea id="nvgm2" maxlength="120" aria-label="Card message">${S.giftMsg}</textarea>
    <button class="tg" data-act="nvgw" role="switch" aria-checked="${S.giftWrap}">${IC.gift}Add gift wrap to my bag<i class="sw2"></i></button></div>
  </div></div></div>`;
}

/* ---------- AI stylist chat ---------- */
function aiReply(q){
  q=q.toLowerCase();const m=q.match(/(\d[\d,]*)/);const cap=m?+m[1].replace(/,/g,''):null;
  let l=P.filter(p=>q.split(/\W+/).some(w=>w.length>2&&(p.name+' '+p.cat+' '+(p.beauty?'beauty makeup skincare skin':'fashion outfit wear')).toLowerCase().includes(w)));
  if(/gift|sister|mom|friend/.test(q)&&!l.length)l=P.slice();
  if(cap)l=l.filter(p=>p.price<=cap);
  if(!l.length)l=['lip','serum','kurta'].map(byId);
  l=l.sort((a,b)=>b.r-a.r).slice(0,3);
  return {t:`Here are my top picks${cap?` under ${rs(cap)}`:''}, matched to your ${TONES[S.profile.tone].n.toLowerCase()} skin:`,ids:l.map(p=>p.id)};
}
function rAiX(){
  if(!S.chat)S.chat=[{b:1,t:`Hi ${S.name}! What are you looking for today?`},{t:'I need a gift for my sister under ₹1,500. She loves skincare.'},{b:1,...aiReply('gift skincare under 1500')}];
  return `<div class="screen"><div class="scroll" id="chatsc" style="padding-bottom:150px">
   <div class="aih">${back('nvback')}<span class="av">${IC.spark}</span><div><b>AURÉ AI</b><small class="on"><i></i>Online</small><small>Your personal beauty and style assistant</small></div></div>
   <div class="seg2" style="margin-top:4px"><button aria-pressed="true">${IC.spark.replace('class="ico"','class="ico" style="width:15px;height:15px;display:inline"')} AI Assistant</button><button data-act="nvsoon" data-m="A live beauty advisor joins in the full app">Live Support</button></div>
   <div class="msgs">${S.chat.map(m=>m.b?`<div class="msg"><span class="av2">${IC.spark}</span><div class="b">${m.t}</div></div>${m.ids?`<div class="picks">${m.ids.map(id=>`<div>${nvCard(byId(id),{badge:''})}<button class="add" style="width:100%" data-act="qadd" data-id="${id}">Add to bag</button></div>`).join('')}</div>`:''}`:`<div class="msg me"><div class="b">${m.t}</div></div>`).join('')}
    ${S.typing?`<div class="msg"><span class="av2">${IC.spark}</span><div class="b typing"><i></i><i></i><i></i></div></div>`:''}</div>
  </div>
  <div class="cin glass-w" style="flex-direction:column;align-items:stretch"><div class="qs" style="padding:0 0 8px">${['Festive look under ₹3,000','Kohl for daily wear','What suits warm skin?','Wedding guest outfit'].map(q=>`<button class="nvchip" data-act="nvask" data-q="${q}">${q}</button>`).join('')}</div>
   <div style="display:flex;gap:8px"><input id="nvci" placeholder="Ask about shades, sizes, gifts…" aria-label="Message AURÉ AI" enterkeyhint="send"><button data-act="nvsend" aria-label="Send">${IC.send}</button></div></div></div>`;
}
function aiAsk(t){if(!t)return;S.chat.push({t});S.typing=true;render();scrollChat();setTimeout(()=>{S.typing=false;S.chat.push({b:1,...aiReply(t)});if(S.screen==='ai'){render();scrollChat()}},1100)}
function scrollChat(){const c=$('#chatsc');if(c)c.scrollTop=c.scrollHeight}

/* ---------- fit (clear version; camera states keep the original ids) ---------- */
const _rFit0=rFit;
rFit=function(){
  const f=S.fit;
  if(f.step==='intro')return `<div class="screen"><div class="scroll" style="padding-bottom:40px"><div class="nvin">
   <div class="nvbar">${back('fitback')}<h1>Find my size</h1><span></span></div>
   <section class="fith"><h2>Your size from <i>one photo.</i></h2><p>We read your proportions on this phone and pick sizes and cuts that flatter you.</p>
    <div class="fig" aria-hidden="true"><svg viewBox="0 0 150 210"><g fill="none" stroke="#ffffff90" stroke-width="2.500" stroke-linecap="round"><circle cx="75" cy="30" r="14"/><path d="M48 62h54M52 62l-6 52M98 62l6 52M58 62l-4 60h42l-4-60M60 122l-6 80M90 122l6 80"/></g>
     <g fill="#FFD27A">${[[48,62],[102,62],[46,114],[104,114],[56,122],[94,122],[54,202],[96,202],[75,30]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="4"/>`).join('')}</g><path d="M40 62H110M40 122H110" stroke="#FFD27A" stroke-dasharray="3 4"/></svg><span class="scanl"></span></div></section>
   <div class="nvsec"><h2>What you get</h2></div>
   <div class="gets"><div>${IC.ruler}Top and bottom size</div><div>${IC.body}Your body shape</div><div>${IC.hanger}Outfits for your shape</div></div>
   <div class="nvsec"><h2>How it works</h2></div>
   <div class="steps3 nvcard"><div><i>1</i><span><b>Tell us your height</b><small>It sets the scale for the photo</small></span></div><div><i>2</i><span><b>Take one full-length photo</b><small>Phone 2 m away, head to toe, fitted clothes</small></span></div><div><i>3</i><span><b>Get your size and picks</b><small>Sizes preselect on every product page</small></span></div></div>
   <div class="fin nvcard"><label for="fh">Your height</label><div class="hstep"><button data-act="nvh" data-d="-1" aria-label="Decrease height">${IC.minus}</button><input id="fh" type="number" inputmode="numeric" min="130" max="200" value="${f.h}"><span>cm</span><button data-act="nvh" data-d="1" aria-label="Increase height">${IC.plus}</button></div>
    <label style="margin-top:16px">Your waist</label><div class="wseg">${[['defined','Defined'],['straight','Straighter']].map(([k,l])=>`<button data-act="fitwaist" data-k="${k}" aria-pressed="${f.waist===k}">${l}</button>`).join('')}</div></div>
   <div class="fbtns"><button class="btn block" data-act="fitcam">${IC.cam} Take photo</button><button class="btn block ghost" data-act="fitup">${IC.upload} Upload a full-length photo</button></div>
   <p class="priv">${IC.lock}Processed on this phone. Nothing is uploaded.</p></div></div></div>`;
  if(f.step==='result'&&f.res){const r=f.res;return `<div class="screen"><div class="scroll" style="padding-bottom:40px"><div class="nvin">
   <div class="nvbar">${back('fitback')}<h1>Your fit</h1><span></span></div>
   <div class="nvpad fres"><img src="${r.img}" alt="Your photo with body points marked">
    <div class="sz2"><div><small>Top size</small><b>${r.top}</b></div><div><small>Bottom size</small><b>${r.bottom}</b></div></div>
    <div class="shp"><b>${r.label} shape</b><p>${r.note}</p></div>
    <div class="mini4"><div><b class="num">${r.shCm} cm</b><small>Shoulder width</small></div><div><b class="num">${r.legRatio}%</b><small>Leg to height</small></div></div>
    <p class="nvmute" style="font-size:12px;margin-top:10px">An estimate from one photo and your height, accurate to about one size.</p>
    <button class="btn block" style="margin-top:14px" data-act="fitsave">Save and preselect my sizes</button></div>
   <div class="nvsec"><h2>${IC.hanger} Picked for your shape</h2></div>
   <div class="ngrid">${r.ids.map(id=>nvCard(byId(id),{si:CW.indexOf(S.profile.pig)})).join('')}</div></div></div></div>`;}
  return _rFit0();
};

/* ---------- extra screens + render wrapper ---------- */
const XS={search:rSearchX,reviews:rReviewsX,notifs:rNotifsX,offers:rOffersX,rewards:rRewardsX,gifts:rGiftsX,ai:rAiX};
let nvKey='';
const _rr3=render;
render=function(k){
  const key=S.screen+'/'+S.tab;view.classList.toggle('nvstill',key===nvKey);nvKey=key;
  if(XS[S.screen]){view.innerHTML=XS[S.screen]();tabbar();const st=$('#status');st.style.color='#0A0A0A';st.dataset.home='false';st.classList.remove('solid');if(after){const a=after;after=null;a()}nvAfter();return}
  _rr3(k);nvAfter();
};
function nvAfter(){
  const st=$('#status');if(!st)return;
  if(S.screen==='pdp'||S.screen==='success')st.style.color='#0A0A0A';
  const sc=view.querySelector('.scroll');if(sc&&S.screen==='main'&&S.tab==='home')st.dataset.home='true';
}

/* ---------- live bits: countdown, carousel dots, autoplay ---------- */
setInterval(()=>{
  document.querySelectorAll('[data-cd]').forEach(e=>e.innerHTML=cdHtml());
},1000);
setInterval(()=>{const c=document.getElementById('hcar');if(!c||c.matches(':hover'))return;const w=c.firstElementChild?c.firstElementChild.offsetWidth+12:360;const n=Math.round(c.scrollLeft/w)+1;c.scrollTo({left:(n>=c.children.length?0:n)*w,behavior:'smooth'})},4200);
document.addEventListener('scroll',e=>{const c=e.target;if(!c||c.id!=='hcar')return;const w=c.firstElementChild.offsetWidth+12,i=Math.round(c.scrollLeft/w);document.querySelectorAll('[data-for="hcar"] i').forEach((d,j)=>d.classList.toggle('on',j===i))},true);

/* ---------- inputs ---------- */
document.addEventListener('input',e=>{
  const t=e.target;
  if(t.id==='nvq'){S.sq=t.value;const s=$('#nvsug');if(s)s.innerHTML=sugHtml(t.value.trim())}
  if(t.id==='nvmax'){S.fl.max=+t.value;const l=$('#nvmaxl');if(l)l.textContent=S.fl.max>=3000?'₹3,000+':rs(S.fl.max)}
  if(t.id==='nveng'){S.eng=t.value.replace(/[^\p{L}\p{N} ]/gu,'').slice(0,10);if(t.value!==S.eng)t.value=S.eng;const p=$('#nvengp');if(p)p.textContent=S.eng||'Ananya'}
  if(t.id==='nvgm'||t.id==='nvgm2'){S.giftMsg=t.value;const g=$('#gcp');if(g)g.textContent=t.value}
  if(t.id==='fh'){S.fit.h=Math.max(130,Math.min(200,+t.value||162))}
});
document.addEventListener('change',e=>{if(e.target.id==='nvmax')render(true)});
document.addEventListener('keydown',e=>{
  if(e.key!=='Enter')return;const t=e.target;
  if(t.id==='nvq'){doSearch(t.value.trim())}
  if(t.id==='nvci'){const v=t.value.trim();t.value='';aiAsk(v)}
});
function doSearch(q){if(!q)return;S.q=q;S.recent=[q,...S.recent.filter(r=>r!==q)].slice(0,5);S.filter='All';S.screen='main';S.tab='shop';render()}

/* ---------- actions ---------- */
document.addEventListener('click',e=>{
  const el=e.target.closest('[data-act]');if(!el)return;const a=el.dataset.act,d=el.dataset;
  const A={
   wsignup(){S.authMode='up';go('login')},
   nvgo(){if(d.s==='notifs'){}nvGo(d.s);if(d.s==='ai')setTimeout(scrollChat,30)},
   nvback(){S.screen=S.nvFrom&&S.nvFrom!==S.screen?S.nvFrom:'main';S.nvFrom='main';render()},
   nvjump(){const t=document.getElementById(d.to);t&&t.scrollIntoView({behavior:'smooth',block:'start'})},
   nvcopy(){try{navigator.clipboard&&navigator.clipboard.writeText(d.c)}catch(x){}S.coupon=d.c;toast(`${d.c} copied and saved to your bag`)},
   nvapply(){S.coupon=d.c;const c=cartCalc();toast(c.cp||!S.cart.length?`${d.c} applied`:`${d.c} saved. Add more to unlock it`);render(true)},
   nvcoupon(){const v=($('#cpn').value||'').trim().toUpperCase();if(COUPONS.some(c=>c.c===v)){S.coupon=v;render(true);const c=cartCalc();toast(c.cp?`${v} applied. You save ${rs(c.cp)}`:`${v} saved. Add more to unlock it`)}else{S.coupon='';render(true);toast('Code not valid. Try FIRST10')}},
   qadd(){const p=byId(d.id);addToCart(p.id,shadeFor(p),hasSize(p.id),null);toast(`${p.name} added to bag`);render(true);const r=el.getBoundingClientRect(),pr=phone.getBoundingClientRect(),sc=pr.width/phone.offsetWidth||1;burst((r.left+r.width/2-pr.left)/sc,(r.top-pr.top)/sc,[PIG[S.profile.pig].c,'#fff','#FFD27A'])},
   nvpicks(){d.ids.split(',').forEach(id=>addToCart(id,shadeFor(byId(id)),hasSize(id),null));toast('All 3 picks added to your bag');render(true)},
   nvshare(){toast('Share sheet opens here in the app')},
   nvsoon(){toast(d.m||'Coming in the full app')},
   nvhelp(){toast('Thanks for the feedback')},
   nvview(){S.nvView=d.v;render(true)},
   nvsort(){S.nvSort=(S.nvSort+1)%SORTS.length;render(true)},
   nvsheet(){S.nvSheet=d.s;render(true)},
   nvsheetc(){S.nvSheet=null;render(true)},
   nvsheetx(){if(e.target===el){S.nvSheet=null;render(true)}},
   nvreset(){S.fl={rating:0,tone:false,max:3000};S.filter='All';render(true)},
   nvfcat(){S.filter=d.c;render(true)},
   nvfr(){S.fl.rating=+d.r;render(true)},
   nvftone(){S.fl.tone=!S.fl.tone;render(true)},
   nvunf(){if(d.k==='cat')S.filter='All';if(d.k==='q')S.q='';if(d.k==='tone')S.fl.tone=false;if(d.k==='rating')S.fl.rating=0;if(d.k==='max')S.fl.max=3000;render(true)},
   nvclear(){S.filter='All';S.q='';S.fl={rating:0,tone:false,max:3000};render(true)},
   nvsearch(){doSearch(d.q)},
   nvrecx(){S.recent=[];render(true)},
   nvrecd(){S.recent.splice(+d.i,1);render(true)},
   nvpq(){S.pdpQ=Math.max(1,Math.min(9,S.pdpQ+ +d.d));render(true)},
   nvpgift(){S.pdpGift=!S.pdpGift;render(true)},
   nvadd(){const p=byId(S.pdp);if(p.sizes&&!S.pdpSize){toast('Pick a size first');return}
     for(let i=0;i<S.pdpQ;i++)addToCart(p.id,S.pdpShade,S.pdpSize,null);
     const ln=S.cart.find(l=>l.id===p.id&&l.si===S.pdpShade&&l.size===S.pdpSize&&!l.look);if(ln&&S.eng&&(p.id==='lip'||p.id==='bag'))ln.eng=S.eng;if(S.pdpGift)S.giftWrap=true;
     const q=S.pdpQ;S.pdpQ=1;
     if(d.buy){S.screen='checkout';render();return}
     toast(`${q>1?q+' × ':''}${p.name} added`);render(true);burst(250,780,[PIG[S.profile.pig].c,'#fff','#FFD27A'])},
   nvrev(){S.pdp=d.id;S.rvTab='r';S.rvF='All';nvGo('reviews')},
   nvrvt(){S.rvTab=d.t;render(true)},
   nvrvf(){S.rvF=d.f;render(true)},
   nvsel(){const l=S.cart[+d.i];l.off=!l.off;render(true)},
   nvselall(){const all=S.cart.every(l=>!l.off);S.cart.forEach(l=>l.off=all);render(true)},
   nvlater(){const l=S.cart[+d.i];S.wish.add(l.id);S.cart.splice(+d.i,1);toast('Moved to your wishlist');render(true)},
   nvgw(){S.giftWrap=!S.giftWrap;render(true);if(S.giftWrap)toast('Gift wrap added')},
   nvgift(){S.budget=+d.b;if(S.screen!=='gifts')nvGo('gifts');else render(true)},
   nvocc(){S.occ=d.o;S.giftMsg={Diwali:'Happy Diwali! Light up every room you walk into.',Wedding:'For the most beautiful day. Shine on.',Birthday:'Happy birthday! Another year more radiant.',Rakhi:'To my forever protector and partner in crime.',Anniversary:'Still my favourite colour, every single year.'}[d.o];render(true)},
   nvtrack(){S.screen='success';render()},
   nvreadall(){S.nvRead=true;render(true);toast('All caught up')},
   nvnt(){S.ntTab=d.t;render(true)},
   nvredeem(){const p=+d.p;if(S.points<p)return;S.points-=p;toast(`${d.l} added to your vouchers`);render(true)},
   nvdark(){S.dark=!S.dark;render(true);toast(S.dark?'Dark mode is planned for the full app':'Light mode')},
   nvask(){aiAsk(d.q)},
   nvsend(){const i=$('#nvci');const v=i&&i.value.trim();if(i)i.value='';aiAsk(v)},
   nvh(){S.fit.h=Math.max(130,Math.min(200,(+($('#fh')||{}).value||S.fit.h)+ +d.d));const h=$('#fh');if(h)h.value=S.fit.h},
   catgo(){S.q='';S.nvSheet=null}
  };
  A[a]&&A[a]();
});
/* PDP should open at quantity 1 */
document.addEventListener('click',e=>{const el=e.target.closest('[data-act="pdp"]');if(el){S.pdpQ=1;S.eng='';S.pdpGift=false}},true);
if(S.screen)render();

/* ---------- reels: one per screen, vertical snap, shoppable ---------- */
const CAPS=['Sangeet ready in 10 minutes. Rani lips + chanderi set.','My everyday matte. Lasts through two coffees.','Peach Kulfi blush, tapped on with fingers. That glow.','Linen slip for brunch, jhumka for drama.','Tiny jhumkas, big wedding energy.','Gold Dust on the lid, kohl on the waterline. Done.'];
function rReelsX(){
  return `<div class="reels" id="reels">${UGC.map(([id,h,l],i)=>{const p=byId(id),liked=S.wish.has(p.id);return `<section class="reel" data-i="${i}">
   <div class="rimg">${art(p,shadeFor(p))}</div><div class="rshade"></div>
   <div class="rbar">${UGC.map((_,j)=>`<i class="${j<i?'done':j===i?'now':''}"></i>`).join('')}</div>
   <div class="rtop">${back('nvback')}<b>#WearingAURÉ</b><span class="nvib glass" style="color:#fff;box-shadow:none">${IC.cam}</span></div>
   <div class="rside"><button data-act="wish" data-id="${p.id}" aria-pressed="${liked}" aria-label="Like">${IC.heart}<small>${l}</small></button><button data-act="nvsoon" data-m="Comments open here" aria-label="Comments">${IC.chat}<small>${48+i*7}</small></button><button data-act="nvshare" aria-label="Share">${IC.share2}<small>Share</small></button><button data-act="nvsoon" data-m="Saved to your looks" aria-label="Save">${IC.bookmark}<small>Save</small></button></div>
   <div class="rcap"><div class="who"><span class="nvavatar" style="width:34px;height:34px;font-size:13px">${h[1].toUpperCase()}</span><b>${h}</b><button class="fol" data-act="nvsoon" data-m="Following ${h}">Follow</button></div><p>${CAPS[i]}</p></div>
   <div class="rprod glass-w"><button class="th" data-act="pdp" data-id="${p.id}" aria-label="${p.name}">${art(p,shadeFor(p))}</button><span class="m"><b>${p.name}</b><span class="num"><em>${rs(p.price)}</em><s>${rs(p.mrp)}</s><i>-${offOf(p)}%</i></span></span><button class="btn" data-act="qadd" data-id="${p.id}">${IC.cart} Add</button></div>
  </section>`}).join('')}</div>`;
}
XS.reels=rReelsX;
document.addEventListener('click',e=>{const el=e.target.closest('[data-act="nvreel"]');if(!el)return;S.reelI=+el.dataset.i;nvGo('reels');requestAnimationFrame(()=>{const r=$('#reels');if(r)r.scrollTop=S.reelI*r.clientHeight})});
const _rr4=render;render=function(k){const r=$('#reels'),top=r?r.scrollTop:0;_rr4(k);const n=$('#reels');if(n&&k)n.scrollTop=top;if(S.screen==='reels'){$('#status').style.color='#fff'}};
