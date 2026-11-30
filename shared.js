/* AURÉ shared data layer for the three apps: customer app (index.html), store app (storemanager.html), ops console (admin.html).
   Everything is synthetic demo data. State lives in localStorage so the apps stay in sync in one browser;
   a BroadcastChannel plus the storage event push changes to every open tab and iframe instantly.
   In production this file maps to the backend: Postgres tables + realtime channels (see the suite document). */
(function(){
const MEM={};
const LSg=(k,d)=>{try{const v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return k in MEM?JSON.parse(MEM[k]):d}};
const LSs=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));ping(k);return true}catch(e){MEM[k]=JSON.stringify(v);ping(k);return false}};
const now=()=>Date.now();
const dayStart=()=>{const d=new Date();d.setHours(0,0,0,0);return d.getTime()};
const uid=(p,n)=>p+'-'+(n+Math.floor(Math.random()*8999));

/* ---------- live sync bus ---------- */
let bc=null;try{bc=new BroadcastChannel('aure-sync')}catch(e){}
const subs=[];let tmr=null;
function fire(k){clearTimeout(tmr);tmr=setTimeout(()=>subs.forEach(f=>{try{f(k)}catch(e){console.error(e)}}),90)}
function ping(k){try{bc&&bc.postMessage({k,t:now()})}catch(e){}}
if(bc)bc.onmessage=e=>fire(e.data&&e.data.k);
window.addEventListener('storage',e=>{if(!e.key||e.key.startsWith('aure_'))fire(e.key)});
const on=f=>subs.push(f);

/* ---------- stores, catalogue ---------- */
const STORES=[
 {id:'S1',name:'AURÉ Indiranagar',area:'Indiranagar',addr:'14, 100 Feet Road, Indiranagar, Bengaluru 560038',lat:12.97841,lng:77.64084,phone:'+91 80 4000 1001',hours:[10.5,21.5],manager:'Meera Nair',staff:['Meera Nair','Kabir S.','Divya R.','Arun P.'],amen:['Try-on mirrors','Beauty advisor','Alterations'],rating:4.8,footfall:212,sales:186400,type:'Flagship · company owned',sqft:1800,target:240000},
 {id:'S2',name:'AURÉ Koramangala',area:'Koramangala',addr:'80 Feet Road, 5th Block, Koramangala, Bengaluru 560095',lat:12.93523,lng:77.62446,phone:'+91 80 4000 1002',hours:[10.5,21.5],manager:'Rohan Iyer',staff:['Rohan Iyer','Sana K.','Pooja M.'],amen:['Try-on mirrors','Beauty advisor'],rating:4.7,footfall:178,sales:142900,type:'Franchise',sqft:1100,target:170000},
 {id:'S3',name:'AURÉ MG Road',area:'MG Road',addr:'Ground floor, Trinity Circle, MG Road, Bengaluru 560001',lat:12.97559,lng:77.60682,phone:'+91 80 4000 1003',hours:[10,22],manager:'Isha Menon',staff:['Isha Menon','Tarun G.','Leena D.','Faiz A.','Nikhil S.'],amen:['Try-on mirrors','Beauty advisor','Alterations','Skin analysis'],rating:4.9,footfall:264,sales:238700,type:'Flagship · company owned',sqft:2400,target:280000},
 {id:'S4',name:'AURÉ Jayanagar',area:'Jayanagar',addr:'4th Block, 11th Main Road, Jayanagar, Bengaluru 560011',lat:12.92976,lng:77.58389,phone:'+91 80 4000 1004',hours:[10.5,21],manager:'Lakshmi Rao',staff:['Lakshmi Rao','Varun K.','Meghna B.'],amen:['Try-on mirrors','Beauty advisor'],rating:4.6,footfall:141,sales:109800,type:'Franchise',sqft:900,target:130000},
 {id:'S5',name:'AURÉ Whitefield',area:'Whitefield',addr:'ITPL Main Road, Whitefield, Bengaluru 560066',lat:12.97126,lng:77.75025,phone:'+91 80 4000 1005',hours:[11,21.5],manager:'Arjun Bhat',staff:['Arjun Bhat','Ritu P.','Sameer L.'],amen:['Try-on mirrors','Click and collect'],rating:4.5,footfall:119,sales:94300,type:'Franchise',sqft:850,target:120000}
];
const CW=['Sindoor','Rani','Neel','Mehendi','Haldi'];const CWC=['#D1321A','#D81B72','#2D3FA6','#4E7A15','#F2AE0C'];
const CATALOG=[
 {id:'lip',name:'Velvet Matte Lip',cat:'Lips',price:699,mrp:799,beauty:1,shades:['Sindoor','Rani','Kumkum Rose','Nude Chai','Plum Jamun','Peach Mango'],colors:['#C42A14','#C81566','#B5445A','#B7786A','#6B1F4A','#E8805C']},
 {id:'blush',name:'Silk Blush Stick',cat:'Cheeks',price:649,mrp:749,beauty:1,shades:['Gulab','Peach Kulfi','Berry Kulhad','Coral Chai'],colors:['#E0708A','#F0937A','#A8344E','#E8734F']},
 {id:'shadow',name:'Zari Shadow Quad',cat:'Eyes',price:999,mrp:1199,beauty:1,shades:['Gold Dust','Smoke','Rosewood'],colors:['#C99A2E','#6A6580','#A9585F']},
 {id:'liner',name:'Kohl Pencil',cat:'Eyes',price:399,mrp:449,beauty:1,shades:['Kaala','Neel Indigo'],colors:['#1b1620','#2D3FA6']},
 {id:'serum',name:'Haldi Glow Serum',cat:'Skin',price:899,mrp:1099,beauty:1,shades:['30 ml'],colors:['#E9A92C']},
 {id:'kurta',name:'Chanderi Kurta Set',cat:'Kurtas',price:2499,mrp:2999,shades:CW,colors:CWC,fashion:1,sizes:['XS','S','M','L','XL']},
 {id:'coord',name:'Wrap Co-ord',cat:'Dresses',price:2199,mrp:2599,shades:CW,colors:CWC,fashion:1,sizes:['XS','S','M','L','XL']},
 {id:'dress',name:'Linen Slip Dress',cat:'Dresses',price:1899,mrp:2299,shades:CW,colors:CWC,fashion:1,sizes:['XS','S','M','L','XL']},
 {id:'jhumka',name:'Mini Jhumka',cat:'Accessories',price:799,mrp:999,shades:['Antique Gold','Silver'],colors:['#C99A2E','#9A98B0']},
 {id:'bag',name:'Potli Mini Bag',cat:'Accessories',price:1299,mrp:1599,shades:CW,colors:CWC,fashion:1}
];
const SERVICES=[
 {id:'consult',n:'Skin and shade consult',dur:20,price:0,note:'Free. Shade match and a routine'},
 {id:'makeover',n:'Party makeover',dur:45,price:1499,note:'Redeemable against products'},
 {id:'bridal',n:'Bridal trial',dur:90,price:2999,note:'Full look trial with a senior artist'},
 {id:'drape',n:'Saree draping',dur:30,price:499,note:'Pleats, pins and a photo'},
 {id:'alter',n:'Alterations',dur:30,price:299,note:'Hem, fit and sleeve, same day'}
];
/* store business model (synthetic, editable): what a store earns per channel */
const ECON_DEF={beauty:.32,fashion:.38,sfs:60,cc:25,ea:.08,svc:.70,
 notes:{instore:'Margin on in-store sales',sfs:'Fee per online order packed from the store',cc:'Fee per click-and-collect pickup',ea:'Commission on endless-aisle orders',svc:'Share of service revenue',app:'Bonus on app sign-ups'}};
const ECON=Object.assign({},ECON_DEF,LSg('aure_econ',{}));
subs.push(()=>Object.assign(ECON,ECON_DEF,LSg('aure_econ',{})));
function setEcon(p){LSs('aure_econ',{...LSg('aure_econ',{}),...p});Object.assign(ECON,p);emit('ops','econ','Store economics updated by HQ')}
const prod=id=>CATALOG.find(p=>p.id===id);
const store=id=>STORES.find(s=>s.id===id);
function hash(s){let h=2166136261;for(const c of String(s)){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return h>>>0}
function rnd(seed){let t=seed+0x6D2B79F5|0;t=Math.imul(t^t>>>15,1|t);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}
function seed(sid,pid){const p=prod(pid);return p.shades.map((_,i)=>{const a=rnd(hash(sid+pid)+i*131),b=rnd(hash(pid+sid)+i*17);const v=Math.floor(a*b*30);return a<.14?0:v})}
function stockMap(){return LSg('aure_store_stock',{})}
function getStock(sid,pid){return stockMap()[sid+':'+pid]||seed(sid,pid)}
function setStock(sid,pid,arr){const m=stockMap();m[sid+':'+pid]=arr;LSs('aure_store_stock',m)}
function adjust(sid,pid,si,d){const a=getStock(sid,pid).slice();a[si]=Math.max(0,(a[si]||0)+d);setStock(sid,pid,a);return a[si]}
const total=a=>a.reduce((s,x)=>s+x,0);
const level=q=>q<=0?'out':q<=3?'low':'in';
const prodLevel=a=>{const t=total(a);return t<=0?'out':(t<=6||a.some(x=>x===0)&&t<=12)?'low':'in'};
function hav(a,b,c,d){const R=6371,t=x=>x*Math.PI/180,dl=t(c-a),dg=t(d-b);const q=Math.sin(dl/2)**2+Math.cos(t(a))*Math.cos(t(c))*Math.sin(dg/2)**2;return 2*R*Math.asin(Math.sqrt(q))}
const dist=(lat,lng,s)=>hav(lat,lng,s.lat,s.lng);
const driveMin=km=>Math.max(3,Math.round(km*3.4+3));
function fmtH(h){const hh=Math.floor(h),mm=Math.round((h-hh)*60),ap=hh>=12?'pm':'am',h12=hh%12||12;return h12+(mm?':'+String(mm).padStart(2,'0'):'')+' '+ap}
function isOpen(s,d=new Date()){const h=d.getHours()+d.getMinutes()/60;return h>=s.hours[0]&&h<s.hours[1]}
const hoursText=s=>fmtH(s.hours[0])+' – '+fmtH(s.hours[1]);
const ago=t=>{const m=Math.max(0,Math.round((now()-t)/60000));return m<1?'just now':m<60?m+' min ago':m<1440?Math.round(m/60)+' h ago':Math.round(m/1440)+' d ago'};
const inr=n=>'₹'+Math.round(n).toLocaleString('en-IN');

/* ---------- events (live feed for every app) ---------- */
const events=()=>LSg('aure_events',[]);
function emit(src,kind,t,extra={}){const l=events();l.unshift({id:uid('EV',100000),ts:now(),src,kind,t,...extra});l.length=Math.min(l.length,150);LSs('aure_events',l)}

/* ---------- customers (one profile across app, store and ops) ---------- */
const APP_ID='C-1001';
const customers=()=>LSg('aure_customers',[]);
const customer=id=>customers().find(c=>c.id===id);
const custByPhone=ph=>{const d=String(ph).replace(/\D/g,'').slice(-10);return customers().find(c=>c.phone.replace(/\D/g,'').slice(-10)===d)};
function upsertCustomer(c){const l=customers();const i=l.findIndex(x=>x.id===c.id);if(i>-1)l[i]={...l[i],...c};else l.unshift({points:0,spend:0,visits:0,tags:[],mem:[],wish:[],notes:'',created:now(),...c});LSs('aure_customers',l);return customer(c.id)}
function addPoints(id,n,why){const c=customer(id);if(!c)return;upsertCustomer({id,points:Math.max(0,(c.points||0)+n)});if(c.app&&n)notify(id,n>0?`+${n} points`:`${n} points used`,why,'points')}
const tierOf=p=>p>=5000?'Aura':p>=2000?'Radiance':'Glow';

/* ---------- notifications to a customer's app ---------- */
const notifs=()=>LSg('aure_notifs',[]);
const notifsFor=id=>notifs().filter(n=>n.to===id||n.to==='all');
function notify(to,t,b,kind='info',extra={}){const l=notifs();l.unshift({id:uid('N',100000),to,t,b,kind,ts:now(),read:false,...extra});l.length=Math.min(l.length,60);LSs('aure_notifs',l)}
function readAll(id){LSs('aure_notifs',notifs().map(n=>(n.to===id||n.to==='all')?{...n,read:true}:n))}

/* ---------- orders: one list for every channel ----------
   ch: online (app delivery) | pickup (click and collect) | store (POS bill) | endless (ordered in store, shipped)
   node: who fulfils it: a store id (ship from store) or WH-BLR (warehouse) */
const ORDER_FLOW={online:['Placed','Accepted','Packed','Out for delivery','Delivered'],endless:['Placed','Packed','Out for delivery','Delivered'],store:['Completed'],pickup:['Reserved','Ready','Collected']};
const orders=()=>LSg('aure_orders',[]).map(o=>({ch:'online',cust:APP_ID,node:'WH-BLR',status:'Placed',...o,status:o.status==='New'?'Placed':o.status||'Placed'}));
const order=id=>orders().find(o=>o.id===id);
function saveOrder(o){const l=LSg('aure_orders',[]);const i=l.findIndex(x=>x.id===o.id);if(i>-1)l[i]={...l[i],...o};else l.push(o);LSs('aure_orders',l);return o}
function routeOrder(items,ship){ /* express goes to the nearest store holding every item, else the warehouse */
  if(ship!=='express')return 'WH-BLR';
  const ok=STORES.filter(s=>items.every(it=>total(getStock(s.id,it.id))>=it.q));
  return (ok.find(s=>s.id==='S1')||ok[0]||{id:'WH-BLR'}).id;
}
const ST_MSG={Accepted:['Order accepted','Your order is being picked at {node}.'],Packed:['Packed and ready','{node} has packed your order.'],'Out for delivery':['Out for delivery','Ravi is on the way. Track it live.'],Delivered:['Delivered','Enjoy. Tell us how it fits.'],Ready:['Ready for pickup','Your reserved item is waiting at {node}. Show code {id}.'],Collected:['Picked up','Thanks for visiting {node}.']};
function setOrderStatus(id,status,src='ops'){
  const o=order(id);if(!o)return;saveOrder({id,status,['t_'+status.replace(/\s/g,'')]:now()});
  const nm=o.node&&store(o.node)?store(o.node).name:'our warehouse';
  emit(src,'order',`${id} ${status.toLowerCase()}`,{store:o.node,ref:id});
  const m=ST_MSG[status];const c=customer(o.cust);if(m&&c&&c.app)notify(o.cust,m[0],m[1].replace('{node}',nm).replace('{id}',id),'order',{ref:id});
}
function assignOrder(id,node,src='ops'){saveOrder({id,node,status:'Placed'});emit(src,'route',`${id} routed to ${node==='WH-BLR'?'warehouse':store(node).area}`,{store:node,ref:id})}

/* POS bill at a store. lines: [{id,si,q,price,size}] */
function addSale({store:sid,staff,cust,lines,disc=0,pay='UPI',redeem=0}){
  const sub=lines.reduce((s,l)=>s+l.price*l.q,0),tot=Math.max(0,sub-disc-redeem/10);
  const o={id:uid('POS',50000),ch:'store',node:sid,store:sid,staff,cust:cust||null,items:lines.map(l=>({id:l.id,q:l.q,si:l.si,size:l.size||null})),sub,disc,redeem,total:tot,pay,ts:now(),status:'Completed',city:'Bengaluru'};
  saveOrder(o);lines.forEach(l=>adjust(sid,l.id,l.si||0,-l.q));
  if(cust){const c=customer(cust);const pts=Math.round(tot*.05);upsertCustomer({id:cust,spend:(c.spend||0)+tot,visits:(c.visits||0)+1,last:now(),home:sid});if(redeem)addPoints(cust,-redeem,`Redeemed at ${store(sid).name}`);addPoints(cust,pts,`Thanks for shopping at ${store(sid).name}. Bill ${inr(tot)}.`)}
  emit('store','sale',`${store(sid).area} billed ${inr(tot)}${cust?' to '+(customer(cust)||{}).name:''}`,{store:sid,amt:tot,ref:o.id});
  return o;
}
/* endless aisle: out of stock in store, customer orders from the store, warehouse ships home */
function addEndless({store:sid,staff,cust,id,si,q=1,size=null}){
  const p=prod(id);const o={id:uid('EA',60000),ch:'endless',node:'WH-BLR',store:sid,staff,cust,items:[{id,q,si,size}],total:p.price*q,pay:'Paid in store',ts:now(),status:'Placed',city:'Bengaluru'};
  saveOrder(o);emit('store','endless',`${store(sid).area} ordered ${p.name} for home delivery`,{store:sid,amt:o.total,ref:o.id});
  const c=customer(cust);if(c&&c.app)notify(cust,'Order placed in store',`${p.name} ships to your home from our warehouse. Track it in Orders.`,'order',{ref:o.id});
  return o;
}

/* ---------- reservations (click and collect), restocks, POs, notes ---------- */
const restocks=()=>LSg('aure_restocks',[]);
function addRestock(r){const l=restocks();const o={id:'RQ-'+(1000+l.length+1),ts:now(),status:'Open',...r};l.unshift(o);LSs('aure_restocks',l);emit(r.src||'app','restock',`Restock asked for ${prod(r.pid).name} at ${store(r.store).area}`,{store:r.store,ref:o.id});return o}
function setRestock(id,patch,src='store'){const l=restocks();const o=l.find(x=>x.id===id);if(o)Object.assign(o,patch);LSs('aure_restocks',l);if(o&&patch.status){emit(src,'restock',`${id} ${patch.status.toLowerCase()}`,{store:o.store,ref:id});if(patch.status==='Fulfilled'&&(o.cust===APP_ID||o.customer==='Ananya'))notify(APP_ID,'Back in stock for you',`${prod(o.pid).name} is back at ${store(o.store).name}.`,'stock')}return o}
const reservations=()=>LSg('aure_reservations',[]);
function addReservation(r){const l=reservations();const o={id:'RS-'+(2000+l.length+1),ts:now(),status:'Reserved',q:1,...r};l.unshift(o);LSs('aure_reservations',l);adjust(r.store,r.pid,r.si,-o.q);emit(r.src||'app','pickup',`${r.customer} reserved ${prod(r.pid).name} at ${store(r.store).area}`,{store:r.store,ref:o.id});return o}
function setReservation(id,patch,src='store'){const l=reservations();const o=l.find(x=>x.id===id);if(!o)return;const was=o.status;Object.assign(o,patch);if(patch.status==='Cancelled'&&was!=='Cancelled')adjust(o.store,o.pid,o.si,o.q);LSs('aure_reservations',l);
  if(patch.status){emit(src,'pickup',`${id} ${patch.status.toLowerCase()}`,{store:o.store,ref:id});if((o.cust===APP_ID||o.customer==='Ananya')){const m=ST_MSG[patch.status==='Picked up'?'Collected':patch.status];if(m)notify(APP_ID,m[0],m[1].replace('{node}',store(o.store).name).replace('{id}',id),'pickup',{ref:id})}}return o}
const poList=()=>LSg('aure_store_po',[]);
function addPO(r){const l=poList();const o={id:'PO-'+(500+l.length+1),ts:now(),status:'Ordered',eta:'2 days',...r};l.unshift(o);LSs('aure_store_po',l);emit(r.src||'store','po',`${store(r.store).area} ordered ${r.q} × ${prod(r.pid).name} from HQ`,{store:r.store,ref:o.id});return o}
function setPO(id,patch,src='ops'){const l=poList();const o=l.find(x=>x.id===id);if(o)Object.assign(o,patch);LSs('aure_store_po',l);if(o&&patch.status)emit(src,'po',`${id} ${patch.status.toLowerCase()}`,{store:o.store,ref:id});return o}
const notes=()=>LSg('aure_store_notes',{});
function setNote(cid,t){const n=notes();n[cid]=t;LSs('aure_store_notes',n)}

/* ---------- appointments (in-store services) ---------- */
const appts=()=>LSg('aure_appts',[]);
function addAppt(a){const l=appts();const o={id:'AP-'+(3000+l.length+1),ts:now(),status:'Requested',...a};l.unshift(o);LSs('aure_appts',l);const sv=SERVICES.find(s=>s.id===a.svc);emit(a.src||'app','appt',`${a.name} booked ${sv.n} at ${store(a.store).area}`,{store:a.store,ref:o.id});return o}
function setAppt(id,patch,src='store'){const l=appts();const o=l.find(x=>x.id===id);if(!o)return;Object.assign(o,patch);LSs('aure_appts',l);const sv=SERVICES.find(s=>s.id===o.svc);
  if(patch.status){emit(src,'appt',`${id} ${patch.status.toLowerCase()}`,{store:o.store,ref:id});if(o.cust===APP_ID){const m={Confirmed:['Booking confirmed',`${sv.n} at ${store(o.store).name}, ${o.slot}. ${o.artist||'Your advisor'} will meet you.`],Done:['Hope you loved it','Your look is saved to your profile.'],Declined:['Please pick another time',`${store(o.store).name} could not take ${o.slot}.`]}[patch.status];if(m)notify(APP_ID,m[0],m[1],'appt',{ref:id})}}return o}

/* ---------- campaigns (ops to every app user) ---------- */
const campaigns=()=>LSg('aure_campaigns',[]);
function sendCampaign(c){const l=campaigns();const o={id:uid('CM',700),ts:now(),sent:true,reach:Math.round(18000+Math.random()*9000),...c};l.unshift(o);LSs('aure_campaigns',l);notify('all',c.title,c.body,'offer',{code:c.code||null});emit('ops','campaign',`Campaign sent: ${c.title}`,{ref:o.id});return o}

/* ---------- store earnings (the store business model) ---------- */
function earnings(sid,since=dayStart()){
  const os=orders().filter(o=>o.ts>=since);
  const inst=os.filter(o=>o.ch==='store'&&o.node===sid);
  const instRev=inst.reduce((s,o)=>s+o.total,0);
  const instMargin=inst.reduce((s,o)=>s+o.items.reduce((a,it)=>{const p=prod(it.id);return a+(p?p.price*it.q*(p.fashion?ECON.fashion:ECON.beauty):0)},0)*(o.sub?o.total/o.sub:1),0);
  const sfs=os.filter(o=>o.ch==='online'&&o.node===sid&&['Packed','Out for delivery','Delivered'].includes(o.status)).length;
  const cc=reservations().filter(r=>r.store===sid&&r.status==='Picked up'&&r.ts>=since-86400000).length;
  const ea=os.filter(o=>o.ch==='endless'&&o.store===sid);const eaRev=ea.reduce((s,o)=>s+o.total,0);
  const sv=appts().filter(a=>a.store===sid&&a.status==='Done');const svRev=sv.reduce((s,a)=>s+(SERVICES.find(x=>x.id===a.svc)||{price:0}).price,0);
  const lines=[['In-store margin',instMargin,`${inst.length} bills · ${inr(instRev)} sales`],['Ship-from-store fees',sfs*ECON.sfs,`${sfs} online orders × ${inr(ECON.sfs)}`],['Click and collect',cc*ECON.cc,`${cc} pickups × ${inr(ECON.cc)}`],['Endless aisle commission',eaRev*ECON.ea,`${ea.length} orders · ${Math.round(ECON.ea*100)}% of ${inr(eaRev)}`],['Services share',svRev*ECON.svc,`${sv.length} services · ${Math.round(ECON.svc*100)}%`]];
  return {lines,total:lines.reduce((s,l)=>s+l[1],0),instRev,bills:inst.length,sfs,cc,ea:ea.length,eaRev,svRev};
}
const footfall=()=>LSg('aure_footfall',{});
function addFootfall(sid,n=1){const f=footfall();const k=sid+':'+new Date().toDateString();f[k]=(f[k]||0)+n;LSs('aure_footfall',f);return f[k]}
const footToday=sid=>footfall()[sid+':'+new Date().toDateString()]||0;

/* ---------- seed once (demo history so every screen has life) ---------- */
function seedAll(){
  if(LSg('aure_seed_v2',false))return;
  const N=now(),M=60000;
  const C=[
   {id:APP_ID,name:'Ananya Rao',phone:'+91 98450 12345',app:true,shade:'Gehun',code:'M2',under:'warm',points:1240,spend:8420,visits:6,home:'S1',tags:['App','Festive shopper'],mem:[],wish:['lip'],last:N-9*86400000,notes:'Prefers matte. Size M in kurtas.'},
   {id:'C-1002',name:'Priya Nair',phone:'+91 99860 22314',app:true,shade:'Badam',code:'L1',under:'cool',points:3120,spend:21400,visits:14,home:'S1',tags:['VIP','Bride-to-be'],mem:[{c:'Occasions',v:'Weddings'},{c:'Finish',v:'Dewy finish'}],last:N-2*86400000,notes:'Wedding 14 Dec. Bridal trial booked.'},
   {id:'C-1003',name:'Kavya Rao',phone:'+91 90080 41552',app:false,shade:'Chikoo',code:'T1',under:'warm',points:420,spend:3890,visits:3,home:'S1',tags:['Walk-in'],last:N-21*86400000,notes:''},
   {id:'C-1004',name:'Sana Khan',phone:'+91 98861 77120',app:true,shade:'Kattha',code:'D1',under:'neutral',points:1880,spend:12650,visits:9,home:'S2',tags:['Regular'],last:N-5*86400000,notes:'Loves berry lips.'},
   {id:'C-1005',name:'Meera Iyer',phone:'+91 97411 09833',app:false,shade:'Malai',code:'F2',under:'cool',points:150,spend:1299,visits:1,home:'S3',tags:['Walk-in','New'],last:N-1*86400000,notes:''},
   {id:'C-1006',name:'Divya Menon',phone:'+91 99009 64410',app:true,shade:'Elaichi Chai',code:'M3',under:'warm',points:5420,spend:38900,visits:22,home:'S3',tags:['VIP'],last:N-3*86400000,notes:'Personal shopper: Leena.'},
   {id:'C-1007',name:'Ritu Sharma',phone:'+91 98450 88123',app:false,shade:'Kahwa',code:'D2',under:'warm',points:760,spend:5400,visits:4,home:'S1',tags:['Lapsed'],last:N-74*86400000,notes:'Bought kurta set for Diwali last year.'},
   {id:'C-1008',name:'Neha Gupta',phone:'+91 96320 11873',app:true,shade:'Kulfi',code:'L2',under:'neutral',points:980,spend:6120,visits:5,home:'S4',tags:['Regular'],last:N-12*86400000,notes:''},
   {id:'C-1009',name:'Aisha Thomas',phone:'+91 99015 22567',app:false,shade:'Jamun',code:'D3',under:'cool',points:0,spend:0,visits:0,home:'S1',tags:['Walk-in','New'],last:N-3600000,notes:'Asked about bridal trials.'},
   {id:'C-1010',name:'Lakshmi Pillai',phone:'+91 94481 30219',app:true,shade:'Haldi Doodh',code:'M1',under:'warm',points:2240,spend:15200,visits:11,home:'S5',tags:['Regular'],last:N-8*86400000,notes:''}
  ];
  if(!customers().length)LSs('aure_customers',C);
  const pick=(a,i)=>a[i%a.length];const span=Math.max(10,Math.min(480,Math.floor((N-dayStart())/M)-5));const ids=['lip','blush','serum','kurta','jhumka','dress','liner','shadow','bag','coord'];
  const ord=LSg('aure_orders',[]);
  STORES.forEach((s,si)=>{const n=[9,7,11,5,4][si];for(let i=0;i<n;i++){const a=pick(ids,i+si),b=pick(ids,i*3+si+1),p=prod(a),q=prod(b);const tot=p.price+(i%2?q.price:0);
    ord.push({id:'POS-'+(51000+si*40+i),ch:'store',node:s.id,store:s.id,staff:pick(s.staff,i),cust:i%3===0?pick(['C-1002','C-1003','C-1004','C-1006','C-1007','C-1010'],i+si):null,items:[{id:a,q:1,si:0},...(i%2?[{id:b,q:1,si:1}]:[])],sub:tot,disc:0,total:tot,pay:pick(['UPI','Card','Cash'],i),ts:N-(((i*37+11+si*7)%span)+2)*M,status:'Completed',city:'Bengaluru'})}});
  ord.push({id:'AU-40871',ch:'online',cust:'C-1004',node:'S1',items:[{id:'lip',q:1},{id:'blush',q:1}],total:1348,ship:'express',pay:'upi',ts:N-14*M,status:'Accepted',city:'Bengaluru'});
  ord.push({id:'AU-40866',ch:'online',cust:'C-1008',node:'S1',items:[{id:'serum',q:1}],total:978,ship:'express',pay:'card',ts:N-26*M,status:'Placed',city:'Bengaluru'});
  ord.push({id:'AU-40852',ch:'online',cust:'C-1010',node:'WH-BLR',items:[{id:'kurta',q:1},{id:'jhumka',q:1}],total:3298,ship:'tomorrow',pay:'upi',ts:N-95*M,status:'Packed',city:'Bengaluru'});
  ord.push({id:'AU-40840',ch:'online',cust:'C-1002',node:'S3',items:[{id:'dress',q:1}],total:1978,ship:'express',pay:'upi',ts:N-130*M,status:'Out for delivery',city:'Bengaluru'});
  ord.push({id:'EA-60120',ch:'endless',node:'WH-BLR',store:'S1',staff:'Divya R.',cust:'C-1003',items:[{id:'coord',q:1,si:2,size:'M'}],total:2199,pay:'Paid in store',ts:N-70*M,status:'Packed',city:'Bengaluru'});
  LSs('aure_orders',ord);
  if(!reservations().length)LSs('aure_reservations',[
   {id:'RS-2001',store:'S1',pid:'jhumka',si:0,customer:'Priya Nair',phone:'+91 99860 22314',slot:'Today, 6 pm',q:1,ts:N-52*M,status:'Reserved'},
   {id:'RS-2002',store:'S1',pid:'kurta',si:1,customer:'Sana Khan',phone:'+91 98861 77120',slot:'Today, 7 pm',q:1,ts:N-31*M,status:'Ready'},
   {id:'RS-2003',store:'S3',pid:'lip',si:4,customer:'Divya Menon',phone:'+91 99009 64410',slot:'Tomorrow, 11 am',q:1,ts:N-80*M,status:'Reserved'}]);
  if(!restocks().length)LSs('aure_restocks',[
   {id:'RQ-1001',store:'S1',pid:'serum',si:0,customer:'Kavya Rao',phone:'+91 90080 41552',msg:'Need it before Saturday',ts:N-120*M,status:'Open'},
   {id:'RQ-1002',store:'S1',pid:'lip',si:2,customer:'Neha Gupta',phone:'+91 96320 11873',msg:'',ts:N-210*M,status:'Ordered'},
   {id:'RQ-1003',store:'S2',pid:'shadow',si:0,customer:'Sana Khan',phone:'+91 98861 77120',msg:'Gold Dust please',ts:N-300*M,status:'Open'}]);
  if(!appts().length)LSs('aure_appts',[
   {id:'AP-3001',store:'S1',cust:'C-1002',name:'Priya Nair',svc:'bridal',slot:'Today, 5:00 pm',artist:'Divya R.',ts:N-26*3600000,status:'Confirmed'},
   {id:'AP-3002',store:'S1',cust:'C-1009',name:'Aisha Thomas',svc:'consult',slot:'Today, 6:30 pm',ts:N-40*M,status:'Requested'},
   {id:'AP-3003',store:'S3',cust:'C-1006',name:'Divya Menon',svc:'makeover',slot:'Tomorrow, 4:00 pm',artist:'Leena D.',ts:N-5*3600000,status:'Confirmed'},
   {id:'AP-3004',store:'S1',cust:null,name:'Walk-in (Rhea)',svc:'drape',slot:'Today, 3:00 pm',artist:'Kabir S.',ts:N-6*3600000,status:'Done'}]);
  const f={};STORES.forEach((s,i)=>f[s.id+':'+new Date().toDateString()]=[38,29,51,21,17][i]);LSs('aure_footfall',f);
  if(!events().length)LSs('aure_events',[
   {id:'EV-1',ts:N-4*M,src:'store',kind:'sale',t:'Indiranagar billed ₹3,198 to Priya Nair',store:'S1'},
   {id:'EV-2',ts:N-9*M,src:'app',kind:'order',t:'AU-40871 placed in app, express',store:'S1'},
   {id:'EV-3',ts:N-17*M,src:'ops',kind:'campaign',t:'Campaign sent: Diwali Glow Sale'},
   {id:'EV-4',ts:N-31*M,src:'app',kind:'pickup',t:'Sana Khan reserved Chanderi Kurta Set at Indiranagar',store:'S1'},
   {id:'EV-5',ts:N-40*M,src:'app',kind:'appt',t:'Aisha Thomas booked Skin and shade consult at Indiranagar',store:'S1'}]);
  LSs('aure_seed_v2',true);LSs('aure_day',dayStart());
}
function seedV3(){if(LSg('aure_seed_v3',false))return;const N=now(),M=60000;const l=poList();
  if(!l.some(p=>p.status==='Requested'))LSs('aure_store_po',[{id:'PO-501',store:'S2',pid:'shadow',si:0,q:6,ts:N-48*M,status:'Requested',eta:'2 days'},{id:'PO-502',store:'S1',pid:'serum',si:0,q:8,ts:N-95*M,status:'Approved',eta:'today'},...l]);
  LSs('aure_seed_v3',true)}
/* a demo opened on a later day keeps its history but moves it to today */
function refreshDay(){let was=LSg('aure_day',null);const t=dayStart(),N=now();
  if(was==null){const os=LSg('aure_orders',[]);if(!os.length){localStorage.setItem('aure_day',JSON.stringify(t));return}const d0=new Date(Math.max(...os.map(o=>o.ts||0)));d0.setHours(0,0,0,0);was=d0.getTime()}
  if(was>=t)return;const d=t-was;
  const sh=o=>{const r={...o};Object.keys(r).forEach(k=>{if((k==='ts'||k==='last'||k.startsWith('t_'))&&typeof r[k]==='number'){r[k]+=d;if(r[k]>N)r[k]=N-((hash(String(r.id||k))%110)+3)*60000}});return r};
  ['aure_orders','aure_events','aure_reservations','aure_restocks','aure_appts','aure_notifs','aure_store_po','aure_customers','aure_campaigns'].forEach(k=>{const v=LSg(k,null);if(Array.isArray(v))localStorage.setItem(k,JSON.stringify(v.map(sh)))});
  const f=LSg('aure_footfall',{}),nf={};STORES.forEach((s,i)=>{const prev=Object.keys(f).filter(k=>k.startsWith(s.id+':')).map(k=>f[k]).pop();nf[s.id+':'+new Date().toDateString()]=prev||[38,29,51,21,17][i]});localStorage.setItem('aure_footfall',JSON.stringify(nf));
  localStorage.setItem('aure_day',JSON.stringify(t))}
/* heartbeat: which apps are open right now (no sync ping) */
function beat(app){try{localStorage.setItem('aure_hb_'+app,String(now()))}catch(e){}}
function alive(app,ms=25000){try{return now()-(+localStorage.getItem('aure_hb_'+app)||0)<ms}catch(e){return false}}
/* autopilot: when no store app is open, the nearest store answers on its own so a solo demo still flows */
function autopilot(){if(alive('store'))return;const t=now();
  orders().filter(o=>o.ch==='online'&&o.cust===APP_ID&&o.node!=='WH-BLR'&&o.status!=='Delivered').forEach(o=>{const last=Math.max(o.ts,...Object.keys(o).filter(k=>k.startsWith('t_')).map(k=>o[k]));const gap={Placed:7000,Accepted:12000,Packed:12000,'Out for delivery':60000}[o.status];if(gap&&t-last>gap){const nx=ORDER_FLOW.online[ORDER_FLOW.online.indexOf(o.status)+1];setOrderStatus(o.id,nx,'store')}});
  appts().filter(a=>a.cust===APP_ID&&a.status==='Requested'&&t-a.ts>10000).forEach(a=>setAppt(a.id,{status:'Confirmed',artist:store(a.store).staff[1]||store(a.store).manager},'store'));
  reservations().filter(r=>(r.cust===APP_ID||r.customer==='Ananya')&&r.status==='Reserved'&&t-r.ts>15000).forEach(r=>setReservation(r.id,{status:'Ready'},'store'));}
function resetDemo(){Object.keys(localStorage).filter(k=>k.startsWith('aure_')).forEach(k=>localStorage.removeItem(k));seedAll();seedV3();ping('aure_reset')}
refreshDay();seedAll();seedV3();

window.AURE={LSg,LSs,on,emit,events,now,dayStart,inr,ago,STORES,CATALOG,SERVICES,ECON,ECON_DEF,setEcon,prod,store,hash,getStock,setStock,adjust,total,level,prodLevel,dist,driveMin,hav,isOpen,hoursText,fmtH,
 APP_ID,customers,customer,custByPhone,upsertCustomer,addPoints,tierOf,notifs,notifsFor,notify,readAll,
 ORDER_FLOW,orders,order,saveOrder,routeOrder,setOrderStatus,assignOrder,addSale,addEndless,
 restocks,addRestock,setRestock,reservations,addReservation,setReservation,poList,addPO,setPO,notes,setNote,
 appts,addAppt,setAppt,campaigns,sendCampaign,earnings,footfall,addFootfall,footToday,resetDemo,beat,alive,autopilot,
 DEFAULT_LOC:{lat:12.9716,lng:77.5946,label:'Bengaluru centre'}};
})();
