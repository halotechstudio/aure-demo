/* Customer app <-> store app <-> ops console. Loaded last in index.html.
   Ananya is customer C-1001 in the shared data layer (shared.js). */
(function(){
const A=AURE,ME=A.APP_ID;
const css=`.pushb{position:absolute;left:10px;right:10px;top:10px;z-index:95;display:flex;gap:10px;align-items:flex-start;padding:12px 14px;border-radius:20px;background:#ffffffeb;-webkit-backdrop-filter:blur(20px);backdrop-filter:blur(20px);box-shadow:0 18px 40px -18px #14111699,inset 0 0 0 1px #ffffff;transform:translateY(-130%);transition:transform .5s cubic-bezier(.16,1,.3,1);cursor:pointer;text-align:left}
.pushb.show{transform:translateY(0)}.pushb .a{width:34px;height:34px;border-radius:9px;background:#141116;color:#fff;display:grid;place-items:center;font-family:var(--serif);font-size:17px;flex:none}
.pushb b{font-size:13.5px;display:block}.pushb p{font-size:12.5px;color:#5C5660;line-height:1.35;margin-top:2px}.pushb small{margin-left:auto;font-size:11px;color:#8F8890;flex:none}
.livepill{display:inline-flex;align-items:center;gap:6px;font-size:11px;font-weight:700;color:#1F8A4C;background:#E8F5EC;border-radius:999px;padding:4px 10px}.livepill i{width:6px;height:6px;border-radius:50%;background:#1F8A4C}
.oh{display:flex;gap:12px;align-items:center;padding:12px 0;border-bottom:1px solid var(--hair);width:100%;text-align:left}.oh:last-child{border:0}
.oh .th{width:56px;height:56px;border-radius:14px;overflow:hidden;background:var(--soft);flex:none}.oh .th svg,.oh .th .phwrap{width:100%;height:100%}
.oh b{font-size:14px;display:block}.oh small{font-size:12px;color:var(--mute);display:block;margin-top:2px}
.svc{display:flex;flex-direction:column;gap:4px;padding:14px;border-radius:18px;background:#fff;box-shadow:inset 0 0 0 1px var(--hair);text-align:left;width:100%}
.svc[aria-pressed=true]{box-shadow:inset 0 0 0 1.5px var(--ink)}
.svc b{font-size:14.5px;display:flex;justify-content:space-between}.svc small{font-size:12px;color:var(--mute)}
.slots{display:flex;flex-wrap:wrap;gap:8px}
.bk{display:flex;gap:12px;align-items:center;padding:12px 0;border-bottom:1px solid var(--hair)}.bk:last-child{border:0}`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

/* ---- identity: write Ananya's profile to the shared customer record ---- */
let lastSig='';
function pushProfile(){
  const t=TONES[S.profile.tone]||{},c=A.customer(ME)||{};
  const p={id:ME,app:true,shade:t.n,code:t.code,under:S.profile.under,points:S.points,mem:S.mem||[],wish:[...S.wish]};
  const sig=JSON.stringify([p.shade,p.code,p.under,p.points,p.mem,p.wish]);
  if(sig!==lastSig&&JSON.stringify([c.shade,c.code,c.under,c.points,c.mem,c.wish])!==sig){lastSig=sig;A.upsertCustomer(p)}else lastSig=sig;
}
function pullProfile(){const c=A.customer(ME);if(!c)return;if(typeof c.points==='number')S.points=c.points;if(Array.isArray(c.wish)&&c.wish.length)S.wish=new Set(c.wish)}
pullProfile();

/* ---- orders placed in the app: route to a store or the warehouse ---- */
document.addEventListener('click',e=>{
  if(!e.target.closest('[data-act="pay-now"]'))return;
  const before=S.order&&S.order.id,items=S.cart.filter(l=>!l.off).map(l=>({id:l.id,q:l.q,si:l.si,size:l.size})),ship=S.ship;let n=0;
  const t=setInterval(()=>{n++;if(S.order&&S.order.id!==before){clearInterval(t);
    const node=A.routeOrder(items,ship);A.saveOrder({id:S.order.id,ch:'online',cust:ME,node,ship,items,status:'Placed',ts:Date.now()});
    A.emit('app','order',`${S.order.id} placed in the app · ${ship==='express'?'express, routed to '+(node==='WH-BLR'?'warehouse':A.store(node).area):'standard'}`,{store:node,ref:S.order.id,amt:S.order.total});
    pushProfile();render()}else if(n>40)clearInterval(t)},150);
},true);

/* ---- tracking follows the real order status ---- */
const STEP={Placed:0,Accepted:0,Packed:1,'Out for delivery':3,Delivered:4};
const _rS=rSuccess;
rSuccess=function(){
  const o=S.order&&A.order(S.order.id);
  if(o){S.trackRun=true;S.trackStep=STEP[o.status]??0}
  let h=_rS();
  if(o){const who=o.node==='WH-BLR'?'our Bengaluru warehouse':A.store(o.node).name;
    const msg={Placed:`Sent to ${who}. Waiting for them to accept.`,Accepted:`${who} is picking your items.`,Packed:`Packed at ${who}. A rider is on the way to collect.`,'Out for delivery':'Ravi has your order and is on the way.',Delivered:'Delivered. Enjoy.'}[o.status]||'';
    h=h.replace('<p class="nvmute" style="font-size:12.5px;margin-top:2px">',`<p style="margin:8px 0 4px"><span class="livepill"><i></i>Live from the store</span></p><p class="nvmute" style="font-size:13px;color:var(--ink2)">${msg}</p><p class="nvmute" style="font-size:12.5px;margin-top:2px">`);
    if(o.status==='Placed'||o.status==='Accepted')h=h.replace('class="rider"','class="rider" style="animation:none;offset-distance:6%"');}
  return h;
};

/* ---- live push banners from stores and ops ---- */
let seen=new Set(A.notifsFor(ME).map(n=>n.id));
function banner(n){
  const ph=document.getElementById('phone');if(!ph)return;const b=document.createElement('button');b.className='pushb';
  b.innerHTML=`<span class="a">a</span><span style="min-width:0"><b>${n.t}</b><p>${n.b}</p></span><small>now</small>`;
  b.onclick=()=>{b.remove();if(n.kind==='order'&&S.order&&n.ref===S.order.id){S.screen='success'}else{S.nvFrom='main';S.screen='notifs'}render()};
  ph.appendChild(b);requestAnimationFrame(()=>b.classList.add('show'));setTimeout(()=>{b.classList.remove('show');setTimeout(()=>b.remove(),600)},4800);
}
function checkNew(){const l=A.notifsFor(ME);l.slice().reverse().forEach(n=>{if(!seen.has(n.id)){seen.add(n.id);banner(n)}})}

/* ---- notifications screen: live items on top ---- */
const kIcon={order:['truck','#0EA5E9'],pickup:['store','#141116'],points:['crown','#8A6420'],offer:['ticket','#F00E83'],appt:['cal','#5B6EE8'],store:['chat','#141116'],stock:['heart','#B4235A'],info:['bell','#5C5660']};
const _rN=XS.notifs;
XS.notifs=function(){
  let h=_rN();const l=A.notifsFor(ME);
  if(l.length){const rows=l.slice(0,12).map(n=>{const [ic,c]=kIcon[n.kind]||kIcon.info;return `<button class="nt${n.read?'':' unread'}" data-act="nvlive" data-k="${n.kind}" data-ref="${n.ref||''}"><span class="ic" style="background:${c}">${IC[ic]||IC.bell}</span><span><b>${n.t}</b><p>${n.b}</p><small>${A.ago(n.ts)}${n.from?' · '+n.from:''}</small></span></button>`}).join('');
    h=h.replace('<p class="ngrp">Today</p>',`<p class="ngrp">Live · from stores and AURÉ</p>${rows}<p class="ngrp">Today</p>`)}
  setTimeout(()=>A.readAll(ME),1200);
  return h;
};
/* bell badge counts live unread notifications */
const _rH=rHome;
rHome=function(){
  let h=_rH();const live=A.notifsFor(ME).filter(n=>!n.read).length,n=live+(S.nvRead?0:3);
  h=h.replace(/aria-label="Notifications, \d+ new">([\s\S]*?)(?:<i class="nbadge">\d+<\/i>)?<\/button>/,(m,inner)=>`aria-label="Notifications, ${n} new">${inner.replace(/<i class="nbadge">\d+<\/i>/,'')}${n?`<i class="nbadge">${n}</i>`:''}</button>`);
  const BK=`<button class="strip nvcard" data-act="nvgo" data-s="book"><span class="ic">${IC.cal}</span><span><b>Book a makeover or a consult</b><small>Bridal trials, draping, alterations and free shade consults at your nearest AURÉ.</small></span>${IC.chev}</button>`;
  const fi=h.indexOf('Flash Deals'),si=fi>-1?h.lastIndexOf('<div class="nvsec">',fi):-1;
  h=si>-1?h.slice(0,si)+BK+h.slice(si):h.replace('<button class="strip nvcard" data-act="storesgo">',BK+'<button class="strip nvcard" data-act="storesgo">');
  return h;
};

/* ---- book an in-store service ---- */
S.bk=S.bk||{store:'S1',svc:'consult',slot:null};
XS.book=function(){
  const b=S.bk,s=A.store(b.store),mine=A.appts().filter(a=>a.cust===ME);
  const slots=['Today, 5:30 pm','Today, 7:00 pm','Tomorrow, 11:00 am','Tomorrow, 4:00 pm','Saturday, 12:30 pm'];
  return `<div class="screen"><div class="scroll" style="padding-bottom:130px"><div class="nvin">
   <div class="nvbar">${back('nvback')}<h1>Book a service</h1><span></span></div>
   <div class="nvpad"><p class="obs" style="margin-top:0">An AURÉ advisor sees your Style ID before you arrive, so the session starts with your shade, not a guess.</p></div>
   <div class="nvsec"><h2>Store</h2></div><div class="nvchips">${A.STORES.map(x=>`<button class="nvchip${b.store===x.id?' solid':''}" data-act="bkst" data-id="${x.id}">${x.area}</button>`).join('')}</div>
   <div class="nvsec"><h2>Service</h2></div><div class="nvpad" style="display:flex;flex-direction:column;gap:8px">${A.SERVICES.filter(v=>s.amen.includes('Alterations')||v.id!=='alter').map(v=>`<button class="svc" data-act="bksv" data-s="${v.id}" aria-pressed="${b.svc===v.id}"><b>${v.n}<span>${v.price?rs(v.price):'Free'}</span></b><small>${v.dur} min · ${v.note}</small></button>`).join('')}</div>
   <div class="nvsec"><h2>Time</h2></div><div class="nvpad slots">${slots.map(t=>`<button class="nvchip${b.slot===t?' solid':''}" data-act="bkslot" data-s="${t}">${t}</button>`).join('')}</div>
   ${mine.length?`<div class="nvsec"><h2>Your bookings</h2></div><section class="nmlist nvcard" style="padding:2px 14px">${mine.map(a=>{const sv=A.SERVICES.find(x=>x.id===a.svc);return `<div class="bk"><span style="flex:1"><b style="font-size:14px">${sv.n}</b><small class="nvmute" style="display:block;font-size:12px">${A.store(a.store).area} · ${a.slot}${a.artist&&a.status!=='Requested'?' · '+a.artist:''}</small></span><span class="nvtag ${a.status==='Confirmed'||a.status==='Done'?'ok':''}" style="${a.status==='Requested'?'background:var(--soft);color:var(--ink2)':''}">${a.status==='Requested'?'Waiting for store':a.status}</span></div>`}).join('')}</section>`:''}
  </div></div><div class="cbar glass-w"><div class="t"><small>${s.area}</small><b>${b.slot?b.slot.split(', ')[1]:'Pick a time'}</b></div><button class="btn" data-act="bkgo" ${b.slot?'':'disabled'}>Request booking</button></div></div>`;
};

/* ---- one order history across channels ---- */
XS.orders=function(){
  const l=A.orders().filter(o=>o.cust===ME).sort((a,b)=>b.ts-a.ts),pk=A.reservations().filter(r=>(r.cust===ME||r.customer==='Ananya')&&r.status!=='Cancelled');
  const lbl={online:'Delivery',store:'Bought in store',endless:'Ordered in store, shipping home'};
  return `<div class="screen"><div class="scroll"><div class="nvin">
   <div class="nvbar">${back('nvback')}<h1>My orders</h1><span></span></div>
   <div class="nvpad"><p class="obs" style="margin-top:0">App orders, store bills and pickups in one place. Points from every one land in your Style ID.</p></div>
   ${pk.length?`<div class="nvsec"><h2>Pickups</h2></div><section class="nmlist nvcard" style="padding:2px 14px">${pk.map(r=>{const p=byId(r.pid);return `<div class="oh"><span class="th">${art(p,r.si)}</span><span style="flex:1;min-width:0"><b>${p.name}</b><small>${A.store(r.store).area} · ${r.slot||'today'} · code ${r.id}</small></span><span class="nvtag ${r.status==='Ready'?'ok':''}" style="${r.status==='Reserved'?'background:var(--soft);color:var(--ink2)':''}">${r.status==='Reserved'?'Being kept':r.status}</span></div>`}).join('')}</section>`:''}
   <div class="nvsec"><h2>Orders and bills</h2></div>
   <section class="nmlist nvcard" style="padding:2px 14px">${l.length?l.map(o=>{const p=byId(o.items[0].id);return `<button class="oh" data-act="${o.ch==='online'?'nvtrackid':'nvsoon'}" data-id="${o.id}" data-m="Bill ${o.id} from ${o.node&&A.store(o.node)?A.store(o.node).name:'AURÉ'}"><span class="th">${art(p,o.items[0].si||0)}</span><span style="flex:1;min-width:0"><b>${o.items.map(i=>byId(i.id).name).join(', ')}</b><small>${lbl[o.ch]||'Order'}${o.ch==='store'&&A.store(o.node)?' · '+A.store(o.node).area:''} · ${A.ago(o.ts)}</small></span><span style="text-align:right"><b class="num" style="font-size:14px">${rs(o.total)}</b><small>${o.status}</small></span></button>`}).join(''):'<p class="nvmute" style="padding:18px 0;font-size:13px">No orders yet.</p>'}</section>
  </div></div></div>`;
};
const _rMe=rMe;
rMe=function(){let h=_rMe();const n=A.orders().filter(o=>o.cust===ME).length;
  h=h.replace(/<button class="nvcard" data-act="nvsoon" data-m="Order history"><span>([\s\S]*?)<\/span><b>\d+<\/b>/,(m,ic)=>`<button class="nvcard" data-act="nvgo" data-s="orders"><span>${ic}</span><b>${n}</b>`);
  h=h.replace(`<button class="mi" data-act="nvsoon" data-m="Address book">`,`<button class="mi" data-act="nvgo" data-s="book"><i>${IC.cal}</i>Book a service<span class="v">${IC.chev}</span></button><button class="mi" data-act="nvsoon" data-m="Address book">`);
  return h};

document.addEventListener('click',e=>{
  const el=e.target.closest('[data-act]');if(!el)return;const d=el.dataset;
  const X={
   bkst(){S.bk.store=d.id;render(true)},bksv(){S.bk.svc=d.s;render(true)},bkslot(){S.bk.slot=d.s;render(true)},
   bkgo(){const b=S.bk;A.addAppt({store:b.store,cust:ME,name:'Ananya Rao',svc:b.svc,slot:b.slot,status:'Requested',src:'app'});toast(`Requested. ${A.store(b.store).area} will confirm`);S.bk.slot=null;render(true)},
   nvtrackid(){const o=A.order(d.id);S.order={id:o.id,total:o.total,pts:Math.round(o.total*.05),eta:''};S._lastCart=o.items.map(i=>({id:i.id,q:i.q}));S.ship=o.ship||S.ship;S.screen='success';render()},
   nvlive(){if(d.k==='order'&&d.ref&&A.order(d.ref)){const o=A.order(d.ref);S.order={id:o.id,total:o.total,pts:0,eta:''};S._lastCart=o.items;S.screen='success';render()}else if(d.k==='appt'){S.nvFrom='notifs';S.screen='book';render()}else if(d.k==='offer'){S.nvFrom='notifs';S.screen='offers';render()}}
  };
  if(X[d.act])X[d.act]();
});

/* ---- keep in step with the other apps ---- */
const _rr=render;
render=function(k){_rr(k);pushProfile();const st=document.getElementById('status');if(st)st.dataset.scr=S.screen+(S.screen==='main'?'-'+S.tab:'');const ph=document.getElementById('phone');if(ph)ph.scrollTop=0};
setInterval(()=>{try{const before=(A.events()[0]||{}).id;A.autopilot();if((A.events()[0]||{}).id!==before)onSync()}catch(e){}},3000);
const _ar=A.addReservation,_aq=A.addRestock;A.addReservation=r=>_ar({...r,cust:ME});A.addRestock=r=>_aq({...r,cust:ME});
document.addEventListener('click',e=>{const b=e.target.closest('[data-act="wskip"]');if(!b)return;const n=document.getElementById('ln'),em=document.getElementById('le');if(n&&n.value.trim()){const full=n.value.trim();S.name=full.split(' ')[0];A.upsertCustomer({id:ME,name:full.includes(' ')?full:full+' Rao'})}if(em&&em.value.trim())S.email=em.value.trim()},true);
function onSync(){
  const before=S.points;pullProfile();checkNew();
  const f=document.activeElement;if(f&&['INPUT','TEXTAREA'].includes(f.tagName))return;
  if(['success','notifs','book','orders','rewards'].includes(S.screen)||(S.screen==='main'&&['home','me'].includes(S.tab))||S.points!==before)render(true);
}
A.on(onSync);
pushProfile();
})();
