/* Shared store data for the customer app (index.html), the store manager app (storemanager.html) and the admin.
   Store names, addresses and phone numbers are fictional placeholders at approximate Bengaluru locations.
   State that changes (stock, restock requests, reservations) is kept in localStorage so the apps stay in sync in one browser. */
(function(){
const MEM={};/* fallback when browser storage is blocked, so one page still works */
const LSg=(k,d)=>{try{const v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return k in MEM?JSON.parse(MEM[k]):d}};
const LSs=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true}catch(e){MEM[k]=JSON.stringify(v);return false}};
const STORES=[
 {id:'S1',name:'AURÉ Indiranagar',area:'Indiranagar',addr:'14, 100 Feet Road, Indiranagar, Bengaluru 560038',lat:12.97841,lng:77.64084,phone:'+91 80 4000 1001',hours:[10.5,21.5],manager:'Meera Nair',staff:['Meera Nair','Kabir S.','Divya R.','Arun P.'],amen:['Try-on mirrors','Beauty advisor','Alterations'],rating:4.8,footfall:212,sales:186400},
 {id:'S2',name:'AURÉ Koramangala',area:'Koramangala',addr:'80 Feet Road, 5th Block, Koramangala, Bengaluru 560095',lat:12.93523,lng:77.62446,phone:'+91 80 4000 1002',hours:[10.5,21.5],manager:'Rohan Iyer',staff:['Rohan Iyer','Sana K.','Pooja M.'],amen:['Try-on mirrors','Beauty advisor'],rating:4.7,footfall:178,sales:142900},
 {id:'S3',name:'AURÉ MG Road',area:'MG Road',addr:'Ground floor, Trinity Circle, MG Road, Bengaluru 560001',lat:12.97559,lng:77.60682,phone:'+91 80 4000 1003',hours:[10,22],manager:'Isha Menon',staff:['Isha Menon','Tarun G.','Leena D.','Faiz A.','Nikhil S.'],amen:['Try-on mirrors','Beauty advisor','Alterations','Skin analysis'],rating:4.9,footfall:264,sales:238700},
 {id:'S4',name:'AURÉ Jayanagar',area:'Jayanagar',addr:'4th Block, 11th Main Road, Jayanagar, Bengaluru 560011',lat:12.92976,lng:77.58389,phone:'+91 80 4000 1004',hours:[10.5,21],manager:'Lakshmi Rao',staff:['Lakshmi Rao','Varun K.','Meghna B.'],amen:['Try-on mirrors','Beauty advisor'],rating:4.6,footfall:141,sales:109800},
 {id:'S5',name:'AURÉ Whitefield',area:'Whitefield',addr:'ITPL Main Road, Whitefield, Bengaluru 560066',lat:12.97126,lng:77.75025,phone:'+91 80 4000 1005',hours:[11,21.5],manager:'Arjun Bhat',staff:['Arjun Bhat','Ritu P.','Sameer L.'],amen:['Try-on mirrors','Click and collect'],rating:4.5,footfall:119,sales:94300}
];
const CW=['Sindoor','Rani','Neel','Mehendi','Haldi'];
const CATALOG=[
 {id:'lip',name:'Velvet Matte Lip',cat:'Lips',price:699,shades:['Sindoor','Rani','Kumkum Rose','Nude Chai','Plum Jamun','Peach Mango'],colors:['#C42A14','#C81566','#B5445A','#B7786A','#6B1F4A','#E8805C']},
 {id:'blush',name:'Silk Blush Stick',cat:'Cheeks',price:649,shades:['Gulab','Peach Kulfi','Berry Kulhad','Coral Chai'],colors:['#E0708A','#F0937A','#A8344E','#E8734F']},
 {id:'shadow',name:'Zari Shadow Quad',cat:'Eyes',price:999,shades:['Gold Dust','Smoke','Rosewood'],colors:['#C99A2E','#6A6580','#A9585F']},
 {id:'liner',name:'Kohl Pencil',cat:'Eyes',price:399,shades:['Kaala','Neel Indigo'],colors:['#1b1620','#2D3FA6']},
 {id:'serum',name:'Haldi Glow Serum',cat:'Skin',price:899,shades:['30 ml'],colors:['#E9A92C']},
 {id:'kurta',name:'Chanderi Kurta Set',cat:'Kurtas',price:2499,shades:CW,colors:['#D1321A','#D81B72','#2D3FA6','#4E7A15','#F2AE0C'],fashion:1},
 {id:'coord',name:'Wrap Co-ord',cat:'Dresses',price:2199,shades:CW,colors:['#D1321A','#D81B72','#2D3FA6','#4E7A15','#F2AE0C'],fashion:1},
 {id:'dress',name:'Linen Slip Dress',cat:'Dresses',price:1899,shades:CW,colors:['#D1321A','#D81B72','#2D3FA6','#4E7A15','#F2AE0C'],fashion:1},
 {id:'jhumka',name:'Mini Jhumka',cat:'Accessories',price:799,shades:['Antique Gold','Silver'],colors:['#C99A2E','#9A98B0']},
 {id:'bag',name:'Potli Mini Bag',cat:'Accessories',price:1299,shades:CW,colors:['#D1321A','#D81B72','#2D3FA6','#4E7A15','#F2AE0C'],fashion:1}
];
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
const ago=t=>{const m=Math.max(0,Math.round((Date.now()-t)/60000));return m<1?'just now':m<60?m+' min ago':m<1440?Math.round(m/60)+' h ago':Math.round(m/1440)+' d ago'};
/* restock requests */
const restocks=()=>LSg('aure_restocks',[]);
function addRestock(r){const l=restocks();const o={id:'RQ-'+(1000+l.length+1),ts:Date.now(),status:'Open',...r};l.unshift(o);LSs('aure_restocks',l);return o}
function setRestock(id,patch){const l=restocks();const o=l.find(x=>x.id===id);if(o)Object.assign(o,patch);LSs('aure_restocks',l);return o}
/* pickup reservations */
const reservations=()=>LSg('aure_reservations',[]);
function addReservation(r){const l=reservations();const o={id:'RS-'+(2000+l.length+1),ts:Date.now(),status:'Reserved',q:1,...r};l.unshift(o);LSs('aure_reservations',l);adjust(r.store,r.pid,r.si,-o.q);return o}
function setReservation(id,patch){const l=reservations();const o=l.find(x=>x.id===id);if(!o)return;const was=o.status;Object.assign(o,patch);if(patch.status==='Cancelled'&&was!=='Cancelled')adjust(o.store,o.pid,o.si,o.q);LSs('aure_reservations',l);return o}
/* warehouse orders raised by stores */
const poList=()=>LSg('aure_store_po',[]);
function addPO(r){const l=poList();const o={id:'PO-'+(500+l.length+1),ts:Date.now(),status:'Ordered',eta:'2 days',...r};l.unshift(o);LSs('aure_store_po',l);return o}
function setPO(id,patch){const l=poList();const o=l.find(x=>x.id===id);if(o)Object.assign(o,patch);LSs('aure_store_po',l);return o}
/* manager's customer notes */
const notes=()=>LSg('aure_store_notes',{});
function setNote(cid,t){const n=notes();n[cid]=t;LSs('aure_store_notes',n)}
window.AURE={LSg,LSs,STORES,CATALOG,prod,store,hash,getStock,setStock,adjust,total,level,prodLevel,dist,driveMin,hav,isOpen,hoursText,fmtH,ago,restocks,addRestock,setRestock,reservations,addReservation,setReservation,poList,addPO,setPO,notes,setNote,DEFAULT_LOC:{lat:12.9716,lng:77.5946,label:'Bengaluru centre'}};
})();
