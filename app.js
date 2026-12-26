document.documentElement.classList.add('js');
const PRODUCTS=[
{id:'denim',name:'Indigo Sherpa Denim Jacket',cat:'Denim',price:11999,old:15499,img:'images/p-denim.webp',badge:'Bestseller',sku:'ZR-DNM-001',desc:'Sherpa-lined indigo denim over plaid. Winter armour with a clean, structured fall.',fabric:'12oz indigo denim, sherpa fleece lining',fit:'Regular fit, true to size',care:'Cold wash inside out. Do not bleach.',stock:{S:6,M:3,L:8,XL:5,XXL:0},model:'Model is 5\'11" and wears size M.',alias:'blue jeans jacket winter warm sherpa fleece sweater puffer casual office men clothes'},
{id:'kurta',name:'Sand Kurta Set',cat:'Eastern',price:8999,old:null,img:'images/p-kurta.webp',badge:'New',sku:'ZR-EST-002',desc:'Sand festive kurta set with a hand-finished collar and breathable premium fabric.',fabric:'Premium wash-and-wear, breathable weave',fit:'Regular eastern fit',care:'Gentle machine wash. Warm iron.',stock:{S:0,M:4,L:7,XL:6,XXL:3},model:'Model is 6\'0" and wears size M.',alias:'shirt suit shalwar kameez desi traditional eid festive formal party brown sand eastern men clothes waistcoat'},
{id:'charcoal',name:'Charcoal Kurta Set',cat:'Eastern',price:9499,old:null,img:'images/p-charcoal.webp',badge:'New',sku:'ZR-EST-003',desc:'Charcoal kurta set with a clean placket and a premium, heavy fall.',fabric:'Premium wash-and-wear, matte finish',fit:'Regular eastern fit',care:'Gentle machine wash. Warm iron.',stock:{S:5,M:8,L:0,XL:4,XXL:2},model:'Model is 5\'10" and wears size M.',alias:'shirt suit shalwar kameez desi traditional eid festive formal party grey gray black eastern men clothes waistcoat'},
{id:'olive',name:'Olive Field Jacket',cat:'Streetwear',price:10499,old:13999,img:'images/p-olive.webp',badge:'Sale',sku:'ZR-STR-004',desc:'Olive field jacket with city-ready layers and a matte finish.',fabric:'Cotton twill, matte coating',fit:'Relaxed street fit',care:'Cold wash. Hang dry.',stock:{S:0,M:0,L:9,XL:3,XXL:2},model:'Model is 6\'1" and wears size L.',alias:'green brown earth jacket casual office street men clothes'},
{id:'coat',name:'Heritage Trench Coat',cat:'Jackets',price:18999,old:24999,img:'images/p-coat.webp',badge:'Limited',sku:'ZR-JKT-005',desc:'Longline trench in warm taupe. An editorial winter silhouette.',fabric:'Wool-blend twill, satin lining',fit:'Longline tailored fit',care:'Dry clean recommended.',stock:{S:2,M:3,L:4,XL:2,XXL:1},model:'Model is 6\'0" and wears size M.',alias:'brown taupe camel trench long winter formal party men clothes'},
{id:'emerald',name:'Vivid Green Long Coat',cat:'Jackets',price:19999,old:25999,img:'images/p-emerald.webp',badge:'Limited',sku:'ZR-JKT-006',desc:'Statement vivid-green long coat over tailored trousers.',fabric:'Wool-blend, structured shoulder',fit:'Tailored long fit',care:'Dry clean recommended.',stock:{S:0,M:2,L:5,XL:3,XXL:1},model:'Model is 5\'11" and wears size M.',alias:'green long winter formal party trouser pant pants men clothes'},
{id:'jacket',name:'Sand Utility Jacket',cat:'Jackets',price:11999,old:14999,img:'images/p-jacket.webp',badge:'Sale',sku:'ZR-JKT-007',desc:'Structured sand jacket with utility pockets and clean lines.',fabric:'Heavy cotton canvas',fit:'Structured regular fit',care:'Cold wash. Hang dry.',stock:{S:7,M:5,L:6,XL:4,XXL:0},model:'Model is 6\'0" and wears size L.',alias:'sand brown beige utility casual office men clothes'},
{id:'street',name:'City Street Set',cat:'Streetwear',price:14499,old:18999,img:'images/p-street.webp',badge:'Bestseller',sku:'ZR-STR-008',desc:'Black hooded windbreaker street set with a wide-leg trouser. Night-city energy.',fabric:'Water-resistant shell, mesh lining',fit:'Oversized street fit',care:'Cold wash inside out.',stock:{S:0,M:9,L:4,XL:5,XXL:2},model:'Model is 5\'10" and wears size M.',alias:'black hoodie hooded windbreaker trouser pant pants casual winter street men clothes'},
{id:'blackdenim',name:'Monochrome Denim Jacket',cat:'Denim',price:10999,old:null,img:'images/p-blackdenim.webp',badge:'New',sku:'ZR-DNM-009',desc:'Washed-black denim trucker with metal shank buttons and a sharp collar, shot in monochrome.',fabric:'13oz washed black denim',fit:'Regular trucker fit',care:'Cold wash inside out. Do not bleach.',stock:{S:8,M:6,L:5,XL:0,XXL:2},model:'Model is 6\'0" and wears size M.',alias:'black monochrome jeans jacket casual office men clothes'},
{id:'whitekurta',name:'Ivory Kurta Set',cat:'Eastern',price:8499,old:10999,img:'images/p-whitekurta.webp',badge:'Bestseller',sku:'ZR-EST-010',desc:'Crisp ivory kurta set with a band collar. The cleanest look in the room.',fabric:'Premium cotton-blend, crisp finish',fit:'Regular eastern fit',care:'Gentle machine wash. Warm iron.',stock:{S:10,M:7,L:6,XL:5,XXL:0},model:'Model is 5\'11" and wears size M.',alias:'white ivory shirt suit shalwar kameez desi traditional eid festive formal party eastern men clothes waistcoat'}
];
const SIZES=['S','M','L','XL','XXL'];
const FREE_SHIP=10000, SHIP_FEE=350, MAX_QTY=10;
const rs=n=>'Rs '+Math.round(n).toLocaleString('en-PK');
function lsGet(k,d){try{const v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}}
function lsSet(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
const escapeHtml=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const stockOf=(id,size)=>{const p=PRODUCTS.find(x=>x.id===id);return p?(p.stock[size]||0):0};
const capFor=(id,size)=>Math.min(MAX_QTY,stockOf(id,size));
function validItems(arr){if(!Array.isArray(arr))return[];const out=[];
for(const i of arr){if(!i||typeof i!=='object')continue;const p=PRODUCTS.find(x=>x.id===i.id);
if(!p||!SIZES.includes(i.size))continue;const cap=capFor(i.id,i.size);if(cap<1)continue;
let q=Math.floor(Number(i.qty));if(!isFinite(q)||q<1)q=1;q=Math.min(q,cap);
const f=out.find(x=>x.id===i.id&&x.size===i.size);
if(f)f.qty=Math.min(cap,f.qty+q);else out.push({id:i.id,size:i.size,qty:q})}
return out}
const cart=()=>validItems(lsGet('zarrar_cart',[]));
const wish=()=>{const w=lsGet('zarrar_wish',[]);return Array.isArray(w)?[...new Set(w.filter(id=>PRODUCTS.some(p=>p.id===id)))]:[]};
const saveCart=c=>{lsSet('zarrar_cart',c);renderCart()};
const byId=id=>PRODUCTS.find(p=>p.id===id);
const offPct=p=>p.old?Math.round((1-p.price/p.old)*100):0;
const priceHTML=p=>`<span>${rs(p.price)}</span>`+(p.old?`<s>${rs(p.old)}</s><em class="off">-${offPct(p)}%</em>`:'');
let toastTimer,toastShowing=false;const toastQueue=[];
function toast(msg,undo){toastQueue.push({msg,undo});showNextToast()}
function showNextToast(){if(toastShowing||!toastQueue.length)return;toastShowing=true;
const{msg,undo}=toastQueue.shift();
let t=document.getElementById('toast');if(!t){t=document.createElement('div');t.id='toast';t.setAttribute('role','status');t.setAttribute('aria-live','polite');document.body.appendChild(t)}
t.innerHTML='';const s=document.createElement('span');s.textContent=msg;t.appendChild(s);
const done=()=>{clearTimeout(toastTimer);t.classList.remove('show');toastShowing=false;setTimeout(showNextToast,220)};
if(undo){const b=document.createElement('button');b.className='undo';b.textContent='Undo';b.onclick=()=>{undo();done()};t.appendChild(b)}
requestAnimationFrame(()=>t.classList.add('show'));
toastTimer=setTimeout(done,undo?5000:2400)}
function bounceCount(){const cc=document.getElementById('cart-count');if(cc){cc.classList.remove('bounce');void cc.offsetWidth;cc.classList.add('bounce')}}
function addToCart(id,size,qty=1){if(!size){toast('Please select a size first');return}
const cap=capFor(id,size);
if(cap<1){toast('Size '+size+' is sold out');return}
const c=cart();const f=c.find(i=>i.id===id&&i.size===size);
const have=f?f.qty:0;const want=have+qty;
if(have>=cap){toast('Only '+cap+' available in size '+size);return}
if(want>cap){toast('Only '+cap+' available in size '+size+' — cart updated to '+cap);
if(f)f.qty=cap;else c.push({id,size,qty:cap});saveCart(c);bounceCount();
setTimeout(()=>{if(window.__closeSearch)window.__closeSearch();openCart()},650);return}
if(f)f.qty=want;else c.push({id,size,qty});
saveCart(c);bounceCount();toast('Added to cart ✓');
setTimeout(()=>{if(window.__closeSearch)window.__closeSearch();openCart()},650)}
function buyNow(id,size,qty=1){if(!size){toast('Please select a size first');return}
const cap=capFor(id,size);if(cap<1){toast('Size '+size+' is sold out');return}
lsSet('zarrar_buynow',[{id,size,qty:Math.min(qty,cap)}]);location.href='checkout.html?buy=1'}
function toggleWish(id){let w=wish();const had=w.includes(id);w=had?w.filter(x=>x!==id):[...w,id];lsSet('zarrar_wish',w);syncHearts();renderWish();toast(had?'Removed from wishlist':'Saved to wishlist ♥')}
function syncHearts(){const w=wish();document.querySelectorAll('[data-wish]').forEach(b=>{const on=w.includes(b.dataset.wish);const p=byId(b.dataset.wish);
b.classList.toggle('on',on);b.setAttribute('aria-pressed',on);
b.setAttribute('aria-label',(on?'Remove ':'Save ')+(p?p.name+' ':'')+(on?'from wishlist':'to wishlist'))});
const wc=document.getElementById('wish-count');if(wc){wc.textContent=w.length;wc.style.display=w.length?'grid':'none'}}
function badgeCls(b){return b==='Sale'?'badge sale':b==='New'?'badge new':b==='Limited'?'badge limited':'badge best'}
function cardHTML(p){const w=wish().includes(p.id);return `<article class="card reveal in"><div class="ph"><span class="${badgeCls(p.badge)}">${p.badge}${p.old?' · -'+offPct(p)+'%':''}</span><button class="heart${w?' on':''}" data-wish="${p.id}" onclick="toggleWish('${p.id}')" aria-label="${w?'Remove':'Save'} ${p.name} ${w?'from':'to'} wishlist" aria-pressed="${w}">♥</button><a href="product.html?id=${p.id}" aria-label="${p.name}"><img loading="lazy" width="600" height="768" src="${p.img.replace('.webp','-600.webp')}" srcset="${p.img.replace('.webp','-600.webp')} 600w, ${p.img} ${{kurta:1024,charcoal:1024,olive:1024,whitekurta:800}[p.id]||1200}w" sizes="(max-width:640px) 50vw, 25vw" alt="${p.name}"></a>
<div class="quick" role="group" aria-label="Quick add ${p.name} — choose size"><span>Quick add — size</span><div>${SIZES.map(s=>{const st=p.stock[s]||0;return st>0?`<button onclick="addToCart('${p.id}','${s}')" aria-label="Add ${p.name} size ${s} to cart">${s}</button>`:`<button disabled class="soldout" aria-label="${p.name} size ${s} sold out" title="Sold out">${s}</button>`}).join('')}</div></div></div>
<div class="card-body"><span class="cat">${p.cat}</span><h3><a href="product.html?id=${p.id}">${p.name}</a></h3><div class="price">${priceHTML(p)}</div><button class="add" onclick="this.closest('.card').querySelector('.quick').classList.toggle('show');this.textContent=this.closest('.card').querySelector('.quick').classList.contains('show')?'Choose a size ↑':'Add to Cart →'">Add to Cart →</button></div></article>`}
function renderGrid(el,list){if(el)el.innerHTML=list.map(cardHTML).join('');syncHearts()}
const locks=new Set();
function setLock(key,on){on?locks.add(key):locks.delete(key);document.documentElement.classList.toggle('locked',locks.size>0)}
function lockScroll(v){setLock('generic',v)}
let cartOpener=null;
function openCart(){if(window.__closeSearch)window.__closeSearch();
cartOpener=document.activeElement;
document.querySelector('.drawer')?.classList.add('open');document.querySelector('.overlay')?.classList.add('open');setLock('cart',true);document.getElementById('cart-close')?.focus()}
function closeCart(){const d=document.querySelector('.drawer');if(!d?.classList.contains('open'))return;
d.classList.remove('open');document.querySelector('.overlay')?.classList.remove('open');setLock('cart',false);
if(cartOpener&&document.contains(cartOpener))cartOpener.focus()}
function changeQty(idx,d){const c=cart();if(!c[idx])return;
const cap=capFor(c[idx].id,c[idx].size);
if(d>0&&c[idx].qty>=cap){toast('Only '+cap+' available in size '+c[idx].size);return}
if(d<0&&c[idx].qty===1){removeItem(idx);return}
c[idx].qty+=d;saveCart(c)}
function removeItem(idx){const c=cart();const item=c[idx];if(!item)return;c.splice(idx,1);saveCart(c);
toast('Removed from cart',()=>{const cc=cart();cc.splice(Math.min(idx,cc.length),0,item);saveCart(cc)})}
function totalsFor(items){const sub=items.reduce((s,i)=>{const p=byId(i.id);return s+(p?p.price*i.qty:0)},0);
const count=items.reduce((s,i)=>s+i.qty,0);
const promo=localStorage.getItem('zarrar_promo')==='WELCOME10'&&localStorage.getItem('zarrar_promo_used')!=='1';
const disc=promo?Math.round(sub*.10):0;const after=sub-disc;
const ship=items.length===0?0:(after>=FREE_SHIP?0:SHIP_FEE);
return{sub,count,disc,promo,after,ship,total:after+ship}}
function cartTotals(){return totalsFor(cart())}
function checkoutItems(){const q=new URLSearchParams(location.search);
if(q.get('buy')==='1'){const b=validItems(lsGet('zarrar_buynow',[]));
return b.length?{items:b,buyNow:true}:{items:[],buyNow:true,invalidBuy:true}}
return{items:cart(),buyNow:false}}
function promoRowHTML(disc){return disc?`<div class="row disc"><span>Promo discount (WELCOME10)</span><b>-${rs(disc)}</b></div>`:''}
function renderCart(){const box=document.getElementById('cart-items');const t=cartTotals();
const cc=document.getElementById('cart-count');if(cc){cc.textContent=t.count;cc.style.display=t.count?'grid':'none'}
syncHearts();if(!box)return;const c=cart();
box.innerHTML=c.length?c.map((i,idx)=>{const p=byId(i.id);return `<div class="ci"><img width="600" height="768" src="${p.img.replace('.webp','-600.webp')}" alt="${p.name}"><div><h4>${p.name}</h4><small>Size ${i.size} · ${rs(p.price)}</small><div class="qty"><button onclick="changeQty(${idx},-1)" aria-label="Decrease quantity">−</button><span>${i.qty}</span><button onclick="changeQty(${idx},1)" aria-label="Increase quantity">+</button></div></div><div class="ci-r"><button class="rm" onclick="removeItem(${idx})" aria-label="Remove ${p.name}">×</button><b>${rs(p.price*i.qty)}</b></div></div>`}).join('')
:'<div class="empty"><h3 class="serif">Your cart is empty</h3><p>Choose a piece worth wearing, then come back here.</p><br><a class="btn" href="shop.html">Shop Now →</a></div>';
const set=(id,v)=>{const e=document.getElementById(id);if(e)e.textContent=v};
set('cart-sub',rs(t.sub));set('cart-ship',c.length?(t.ship?rs(t.ship):'FREE'):'—');set('cart-total',rs(t.total));
const dd=document.getElementById('cart-disc-row');if(dd){dd.style.display=t.disc?'flex':'none';set('cart-disc','-'+rs(t.disc))}
const bar=document.getElementById('ship-bar');if(bar)bar.style.width=(c.length?Math.min(100,t.after/FREE_SHIP*100):0)+'%';
const msg=document.getElementById('ship-msg');
if(msg)msg.innerHTML=!c.length?`Free delivery on orders over <b>${rs(FREE_SHIP)}</b> (after discount).`
:t.ship?`Add <b>${rs(FREE_SHIP-t.after)}</b> more for FREE delivery <small>(after discount)</small>`
:'<b>FREE delivery unlocked.</b>';
const co=document.getElementById('drawer-checkout');
if(co){co.classList.toggle('disabled',!c.length);co.setAttribute('aria-disabled',!c.length);co.tabIndex=c.length?0:-1}
document.querySelectorAll('.promo-state').forEach(el=>{el.innerHTML=t.promo?'<span class="promo-on">WELCOME10 applied — 10% off</span><button type="button" class="promo-remove">Remove</button>':''});
document.querySelectorAll('.promo-remove').forEach(b=>b.onclick=()=>{localStorage.removeItem('zarrar_promo');document.querySelectorAll('.promo-input').forEach(i=>i.value='');toast('Promo removed');renderCart()});
document.querySelectorAll('.promo-input').forEach(i=>{i.value=t.promo?'WELCOME10':(document.activeElement===i?i.value:'')});
renderSummary()}
function renderSummary(){const el=document.getElementById('order-summary');if(!el)return;
const{items,buyNow,invalidBuy}=checkoutItems();const t=totalsFor(items);
const wrap=document.getElementById('checkout-wrap'),empty=document.getElementById('checkout-empty');
if(!items.length&&!invalidBuy){const recap=lsGet('zarrar_last_recap',null);
const fresh=recap&&recap.id&&localStorage.getItem('zarrar_last_order')===recap.id&&(Date.now()-new Date(recap.placed).getTime())<7*24*3600*1000;
if(fresh&&wrap&&!wrap.dataset.recapShown){wrap.dataset.recapShown='1';wrap.style.display='';
wrap.innerHTML='<p class="note" style="margin-bottom:18px">Your most recent order — saved on this device.</p>'+orderRecapHTML(recap);
if(empty)empty.style.display='none';return}}
if(!items.length){if(wrap)wrap.style.display='none';
if(empty){empty.style.display='block';
if(invalidBuy)empty.innerHTML='<div class="panel empty"><h2>That Buy Now link has expired</h2><p>The item is no longer available in that size, so nothing was added. Your cart has not been touched.</p><br><a class="btn" href="shop.html">Shop Now →</a> <a class="btn ghost" href="checkout.html">Go to Cart Checkout</a></div>'}
return}
if(wrap)wrap.style.display='';if(empty)empty.style.display='none';
el.innerHTML=(buyNow?'<p class="note">Buy Now — only this item is in this order. Your cart stays untouched.</p>':'')
+items.map(i=>{const p=byId(i.id);return `<div class="row"><span>${p.name} (${i.size}) × ${i.qty}</span><b>${rs(p.price*i.qty)}</b></div>`}).join('')
+`<hr class="sum-hr"><div class="row"><span>Subtotal</span><b>${rs(t.sub)}</b></div>`
+promoRowHTML(t.disc)
+`<div class="row"><span>Delivery</span><b>${t.ship?rs(t.ship):'FREE'}</b></div>
<div class="row total"><span>Total (COD)</span><span>${rs(t.total)}</span></div>
<p class="sum-note">Free delivery over ${rs(FREE_SHIP)} after discount. Delivery in 2–4 working days after confirmation.</p>`}
function renderWish(){const el=document.getElementById('wish-grid');if(!el)return;const w=wish();
const list=PRODUCTS.filter(p=>w.includes(p.id));
el.innerHTML=list.map(p=>cardHTML(p).replace('</article>',`<button class="wish-remove" onclick="toggleWish('${p.id}')">Remove from wishlist</button></article>`)).join('');
syncHearts();const e=document.getElementById('wish-empty');if(e)e.style.display=w.length?'none':'block'}
function applyPromo(input){const v=input.value.trim().toUpperCase();
if(v==='WELCOME10'&&localStorage.getItem('zarrar_promo_used')==='1'){toast('WELCOME10 was for your first order and has already been used')}
else if(v==='WELCOME10'){localStorage.setItem('zarrar_promo',v);toast('WELCOME10 applied — 10% off ✓')}
else if(!v){toast('Enter a promo code')}
else{toast('That code is not valid'+(localStorage.getItem('zarrar_promo')?' — your applied promo is unchanged':''))}
renderCart()}
function addWorkingDays(from,n){const d=new Date(from);let added=0;
while(added<n){d.setDate(d.getDate()+1);if(d.getDay()!==0)added++}return d}
function confirmationDay(from){const d=new Date(from);while(d.getDay()===0)d.setDate(d.getDate()+1);return d}
function deliveryWindow(from){const c=confirmationDay(from);
return{confirm:c,from:addWorkingDays(c,2),to:addWorkingDays(c,4)}}
function orderRecapHTML(o){return `<div class="panel success"><div class="big">✓</div><h2>Order Placed</h2>
<p>Order ID: <b>${escapeHtml(o.id)}</b></p>
<div class="recap">${o.items.map(i=>`<div class="row"><span>${escapeHtml(i.name)} (${escapeHtml(i.size)}) × ${i.qty}</span><b>${rs(i.price*i.qty)}</b></div>`).join('')}
${o.disc?`<div class="row disc"><span>Promo discount (WELCOME10)</span><b>-${rs(o.disc)}</b></div>`:''}<div class="row"><span>Delivery</span><b>${o.ship?rs(o.ship):'FREE'}</b></div>
<div class="row total"><span>Total — Cash on Delivery</span><span>${rs(o.total)}</span></div></div>
<p>Deliver to: <b>${escapeHtml(o.name)}</b>, ${escapeHtml(o.address)}, ${escapeHtml(o.city)}<br>Estimated delivery: <b>${escapeHtml(o.eta)}</b>, counting 2–4 working days (Mon–Sat) from confirmation; Sundays are not counted. Orders placed on Sunday are confirmed on Monday.<br>Our team will call or WhatsApp to confirm before dispatch.</p>
<br><a class="btn" href="track-order.html">Track Order →</a> <a class="btn ghost" href="shop.html">Continue Shopping</a></div>`}
const SEARCH_ALL=new Set(['kapra','kapray','kapre','clothes','clothing','dress','outfit','outfits','men','mens','gents','man','garment','garments','wear']);
const SEARCH_SALE=new Set(['gift','gifts','discount','offer','offers','sale','deal','deals']);
function productTokens(p){return new Set((p.name+' '+p.cat+' '+p.badge+' '+p.fabric+' '+p.sku+' '+p.desc+' '+p.fit+' '+(p.alias||'')).toLowerCase().split(/[^a-z0-9]+/).filter(Boolean))}
function searchMatch(p,words){const tok=productTokens(p);
return words.every(w=>{if(SEARCH_ALL.has(w))return true;
if(SEARCH_SALE.has(w))return !!p.old;
if(tok.has(w))return true;
if(w.endsWith('s')&&w.length>3&&tok.has(w.slice(0,-1)))return true;
return false})}
document.addEventListener('DOMContentLoaded',()=>{
setTimeout(()=>document.getElementById('loader')?.classList.add('done'),650);
/* announcement rotation */
const ann=document.querySelector('.announce span');const msgs=['Winter Drop Live · <b>Free delivery</b> over Rs 10,000 after discount · COD all Pakistan','<b>10% off</b> your first order · Code WELCOME10','7-day easy exchange · Dispatched next working day after confirmation'];
if(ann){let ai=0;ann.innerHTML=msgs[0];
const bar=ann.closest('.announce');let paused=false;
const timer=setInterval(()=>{if(paused||document.hidden)return;ai=(ai+1)%msgs.length;ann.classList.add('fade');setTimeout(()=>{ann.innerHTML=msgs[ai];ann.classList.remove('fade')},350)},4200);
bar?.addEventListener('mouseenter',()=>paused=true);bar?.addEventListener('mouseleave',()=>paused=false);
bar?.addEventListener('focusin',()=>paused=true);bar?.addEventListener('focusout',()=>paused=false);
if(bar&&localStorage.getItem('zarrar_ann_closed')==='1')bar.style.display='none';
const x=document.createElement('button');x.className='announce-close';x.type='button';x.setAttribute('aria-label','Dismiss announcement');x.textContent='×';
x.onclick=()=>{clearInterval(timer);if(bar)bar.style.display='none';try{localStorage.setItem('zarrar_ann_closed','1')}catch(e){}};
bar?.appendChild(x)}
/* nav active */
const page=location.pathname.split('/').pop()||'index.html';
document.querySelectorAll('nav.main a').forEach(a=>{if(a.getAttribute('href')===page){a.classList.add('active');a.setAttribute('aria-current','page')}});
/* burger */
const burger=document.querySelector('.burger'),nav=document.querySelector('nav.main');
burger?.addEventListener('click',()=>{const open=nav.classList.toggle('open');burger.setAttribute('aria-expanded',open);setLock('nav',open)});
/* search */
const so=document.getElementById('search-overlay'),si=document.getElementById('search-input'),sr=document.getElementById('search-results');
let searchOpener=null;
function openSearch(){searchOpener=document.activeElement;so?.classList.add('open');setLock('search',true);setTimeout(()=>si?.focus(),60);drawSearch('')}
function closeSearch(){if(!so?.classList.contains('open'))return;so.classList.remove('open');setLock('search',false);
if(searchOpener&&document.contains(searchOpener)&&!document.querySelector('.drawer.open'))searchOpener.focus()}
window.__closeSearch=closeSearch;
function drawSearch(q){if(!sr)return;q=q.trim().toLowerCase();
const words=q.split(/\s+/).filter(Boolean);
const list=q?PRODUCTS.filter(p=>searchMatch(p,words)):PRODUCTS.slice(0,4);
sr.innerHTML=(q&&!list.length)?`<div class="empty"><h3 class="serif">Nothing found for “${escapeHtml(q)}”</h3><p>Try “kurta”, “coat” or “denim”.</p></div>`
:(q?'':'<p class="search-hint">Popular right now</p>')+'<div class="grid search-grid">'+list.map(cardHTML).join('')+'</div>';syncHearts()}
document.querySelectorAll('[data-search-open]').forEach(b=>b.addEventListener('click',e=>{e.preventDefault();openSearch()}));
document.getElementById('search-close')?.addEventListener('click',closeSearch);
si?.addEventListener('input',()=>drawSearch(si.value));
document.addEventListener('keydown',e=>{
if(e.key==='Escape'){closeCart();closeSearch();nav?.classList.remove('open');burger?.setAttribute('aria-expanded','false');setLock('nav',false);setLock('generic',false)}
if(e.key==='Tab'){const so2=document.getElementById('search-overlay');
const d=(so2&&so2.classList.contains('open'))?so2:document.querySelector('.drawer.open');
if(d){const f=[...d.querySelectorAll('a[href],button:not([disabled]),input,select,textarea,[tabindex]:not([tabindex="-1"])')].filter(el=>el.offsetParent!==null);
if(f.length){const first=f[0],last=f[f.length-1];
if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}
else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}}}}});
document.getElementById('cart-open')?.addEventListener('click',openCart);
document.querySelector('.overlay')?.addEventListener('click',closeCart);
document.getElementById('cart-close')?.addEventListener('click',closeCart);
/* home grids */
renderGrid(document.getElementById('featured-grid'),PRODUCTS.filter(p=>['denim','kurta','coat','street'].includes(p.id)));
renderGrid(document.getElementById('best-grid'),PRODUCTS.filter(p=>p.badge==='Bestseller'));
/* shop */
const shop=document.getElementById('shop-grid');
if(shop){const rawCat=(new URLSearchParams(location.search).get('cat')||'All').trim();
const catMap={'all':'All','eastern':'Eastern','jackets':'Jackets','denim':'Denim','streetwear':'Streetwear','limited':'Limited'};
let cat=catMap[rawCat.toLowerCase()]||'All';
const draw=()=>{const price=document.getElementById('price-filter')?.value||'all';
const size=document.getElementById('size-filter')?.value||'all';
const base=PRODUCTS.filter(p=>{
if(price==='under10'&&!(p.price<10000))return false;
if(price==='10to15'&&!(p.price>=10000&&p.price<=14999))return false;
if(price==='over15'&&!(p.price>=15000))return false;
if(size!=='all'&&!((p.stock[size]||0)>0))return false;
return true});
document.querySelectorAll('.chip').forEach(ch=>{const c=ch.dataset.cat;
const n=c==='All'?base.length:c==='Limited'?base.filter(p=>p.badge==='Limited').length:base.filter(p=>p.cat===c).length;
ch.textContent=c+' ('+n+')'});
let list=base.filter(p=>cat==='All'?true:cat==='Limited'?p.badge==='Limited':p.cat===cat);
const s=document.getElementById('sort').value;
if(s==='low')list=[...list].sort((a,b)=>a.price-b.price);if(s==='high')list=[...list].sort((a,b)=>b.price-a.price);if(s==='name')list=[...list].sort((a,b)=>a.name.localeCompare(b.name));
renderGrid(shop,list);
document.getElementById('shop-count').textContent=list.length+(list.length===1?' product':' products')+(cat!=='All'?' · '+cat:'');
const se=document.getElementById('shop-empty');if(se)se.style.display=list.length?'none':'block'};
document.querySelectorAll('.chip').forEach(ch=>{const c=ch.dataset.cat;
ch.classList.toggle('on',c===cat);
ch.addEventListener('click',()=>{document.querySelectorAll('.chip').forEach(x=>x.classList.remove('on'));ch.classList.add('on');cat=c;history.replaceState(null,'',c==='All'?'shop.html':'shop.html?cat='+encodeURIComponent(c));draw()})});
['sort','price-filter','size-filter'].forEach(id=>document.getElementById(id)?.addEventListener('change',draw));draw()}
/* product */
if(document.getElementById('p-name')){
const pid=new URLSearchParams(location.search).get('id');const prod=byId(pid);
const detail=document.getElementById('p-detail'),nf=document.getElementById('p-notfound');
if(!prod){if(detail)detail.style.display='none';if(nf)nf.style.display='block';renderGrid(document.getElementById('related-grid'),PRODUCTS.slice(0,4))}
else{
document.getElementById('p-name').textContent=prod.name;
document.getElementById('p-cat').textContent=prod.cat;
document.getElementById('p-cat2').textContent=prod.cat+' · '+prod.badge;
document.getElementById('p-desc').textContent=prod.desc;
document.getElementById('p-price').innerHTML=priceHTML(prod);
document.getElementById('p-sku').textContent='SKU '+prod.sku;
document.getElementById('p-fabric').textContent=prod.fabric;
document.getElementById('p-fit').textContent=prod.fit;
document.getElementById('p-care').textContent=prod.care;
const pm=document.getElementById('p-model');if(pm)pm.textContent=prod.model||'True to size — take your usual size.';
document.title=prod.name+' — ZARRAR';
const main=document.getElementById('p-main');main.src=prod.img;main.alt=prod.name;
main.srcset=prod.img.replace('.webp','-600.webp')+' 600w, '+prod.img+' '+({kurta:1024,charcoal:1024,olive:1024,whitekurta:800}[prod.id]||1200)+'w';
const base=prod.img.replace('.webp','');
const views=[{src:prod.img,label:'View 1'},{src:base+'-g2.webp',label:'View 2'},{src:base+'-g3.webp',label:'View 3'},{src:base+'-g4.webp',label:'View 4'}];
const thumbs=document.getElementById('p-thumbs');
thumbs.innerHTML=views.map((v,i)=>`<button class="thumb${i===0?' on':''}" data-src="${v.src}" aria-label="${prod.name} — ${v.label}"><img ${i?'loading="lazy"':''} width="600" height="768" src="${v.src.replace('.webp','-600.webp')}" alt="${prod.name} — ${v.label}"></button>`).join('');
thumbs.querySelectorAll('.thumb').forEach(t=>t.addEventListener('click',()=>{main.src=t.dataset.src;main.removeAttribute('srcset');main.alt=prod.name;thumbs.querySelectorAll('.thumb').forEach(x=>x.classList.remove('on'));t.classList.add('on')}));
const ld=document.getElementById('product-jsonld');
if(ld)ld.textContent=JSON.stringify({'@context':'https://schema.org','@type':'Product',name:prod.name,sku:prod.sku,category:prod.cat,description:prod.desc,image:'https://zarrar.pages.dev/'+prod.img,offers:{'@type':'Offer',priceCurrency:'PKR',price:prod.price,availability:Object.values(prod.stock).some(v=>v>0)?'https://schema.org/InStock':'https://schema.org/OutOfStock',url:'https://zarrar.pages.dev/product.html?id='+prod.id}});
let size='',qty=1;
const stockEl=document.getElementById('p-stock');
document.querySelectorAll('.size').forEach(b=>{const st=prod.stock[b.dataset.size]||0;
if(st<1){b.disabled=true;b.classList.add('soldout');b.textContent=b.dataset.size+' ✕';b.setAttribute('aria-label','Size '+b.dataset.size+' sold out');b.title='Sold out'}
b.addEventListener('click',()=>{
document.querySelectorAll('.size').forEach(x=>{x.classList.remove('on');x.setAttribute('aria-pressed','false')});
b.classList.add('on');b.setAttribute('aria-pressed','true');size=b.dataset.size;
document.getElementById('size-error').style.display='none';
const left=prod.stock[size]||0;
stockEl.textContent=left<=3?'Only '+left+' left in size '+size:'In stock — size '+size;
stockEl.className='stock'+(left<=3?' low':'');
const cap=Math.min(MAX_QTY,left);if(qty>cap){qty=cap;document.getElementById('p-qty').textContent=qty}})});
document.getElementById('p-minus').onclick=()=>{qty=Math.max(1,qty-1);document.getElementById('p-qty').textContent=qty};
document.getElementById('p-plus').onclick=()=>{const cap=size?Math.min(MAX_QTY,prod.stock[size]||0):MAX_QTY;
if(qty>=cap){toast(size?'Only '+cap+' available in size '+size:'Maximum '+MAX_QTY+' per item');return}qty++;document.getElementById('p-qty').textContent=qty};
const needSize=()=>{if(size)return true;const e=document.getElementById('size-error');e.style.display='block';
const sz=document.querySelector('.sizes');sz.classList.remove('shake');void sz.offsetWidth;sz.classList.add('shake');
sz.scrollIntoView({behavior:'smooth',block:'center'});return false};
document.getElementById('p-add').onclick=()=>{if(needSize())addToCart(prod.id,size,qty)};
document.getElementById('p-buy').onclick=()=>{if(needSize())buyNow(prod.id,size,qty)};
const sa=document.getElementById('sticky-add');if(sa)sa.onclick=()=>{if(needSize())addToCart(prod.id,size,qty)};
const sp=document.getElementById('sticky-price');if(sp)sp.textContent=rs(prod.price);
const pw=document.getElementById('p-wish');pw.dataset.wish=prod.id;pw.onclick=()=>toggleWish(prod.id);
const others=PRODUCTS.filter(p=>p.id!==prod.id);
const sameCat=others.filter(p=>p.cat===prod.cat);
const rest=others.filter(p=>p.cat!==prod.cat);
renderGrid(document.getElementById('related-grid'),[...sameCat,...rest].slice(0,4));
if(detail)detail.classList.add('ready')}}
/* accordion + tabs */
document.querySelectorAll('.acc button').forEach(b=>{b.setAttribute('aria-expanded','false');
b.addEventListener('click',()=>{const open=b.parentElement.classList.toggle('open');b.setAttribute('aria-expanded',open)})});
document.querySelectorAll('.tab').forEach(t=>t.addEventListener('click',()=>{
document.querySelectorAll('.tab').forEach(x=>{x.classList.remove('on');x.setAttribute('aria-selected','false')});
t.classList.add('on');t.setAttribute('aria-selected','true');
const su=t.dataset.tab==='signup';
document.getElementById('name-field').style.display=su?'block':'none';
const acName=document.getElementById('ac-name');if(acName)acName.required=su;
const acPass=document.getElementById('ac-pass');if(acPass)acPass.autocomplete=su?'new-password':'current-password';
document.getElementById('auth-title').textContent=su?'Create Account':'Welcome Back';
document.getElementById('auth-btn').textContent=su?'Create Account →':'Sign In →'}));
/* promo */
document.querySelectorAll('.promo-apply').forEach(pa=>pa.onclick=()=>applyPromo(pa.closest('.promo').querySelector('.promo-input')));
/* checkout */
const co=document.getElementById('checkout-form');
let submitting=false;
if(co)co.addEventListener('submit',e=>{e.preventDefault();if(submitting)return;
const{items,buyNow}=checkoutItems();if(!items.length){renderSummary();return}
let firstBad=null;
[['co-name'],['co-city'],['co-address']].forEach(([id])=>{const el=document.getElementById(id);
const bad=!el.value.trim();el.classList.toggle('invalid',bad);if(bad&&!firstBad)firstBad=el});
if(firstBad){toast('Please fill in the highlighted fields');firstBad.focus();return}
const ph=document.getElementById('co-phone');const digits=ph.value.replace(/[^0-9]/g,'');
const ok=/^(03\d{9}|923\d{9}|00923\d{9})$/.test(digits);const pe=document.getElementById('phone-error');
if(!ok){ph.classList.add('invalid');pe.style.display='block';ph.focus();return}
ph.classList.remove('invalid');pe.style.display='none';
submitting=true;const placeBtn=co.querySelector('button.btn');if(placeBtn){placeBtn.disabled=true;placeBtn.textContent='Placing order…'}
const t=totalsFor(items);
const oid='ZR'+Date.now().toString(36).toUpperCase().slice(-6).padStart(6,'0');
const name=document.getElementById('co-name').value.trim(),city=document.getElementById('co-city').value.trim(),addr=document.getElementById('co-address').value.trim();
const orders=lsGet('zarrar_orders',[]);const orderList=Array.isArray(orders)?orders:[];
const win=deliveryWindow(new Date());
const fmtD=d=>d.toLocaleDateString('en-PK',{weekday:'short',day:'numeric',month:'short'});
const savedOrder={id:oid,total:t.total,count:t.count,disc:t.disc,ship:t.ship,
items:items.map(i=>{const p=byId(i.id);return{id:i.id,name:p.name,size:i.size,qty:i.qty,price:p.price}}),
name,city,address:addr,eta:fmtD(win.from)+' – '+fmtD(win.to),placed:new Date().toISOString()};
orderList.push(savedOrder);
lsSet('zarrar_orders',orderList);localStorage.setItem('zarrar_last_order',oid);
lsSet('zarrar_last_recap',savedOrder);
if(buyNow)localStorage.removeItem('zarrar_buynow');else localStorage.removeItem('zarrar_cart');
if(t.disc>0){localStorage.setItem('zarrar_promo_used','1');localStorage.removeItem('zarrar_promo')}
document.getElementById('checkout-wrap').innerHTML=orderRecapHTML(savedOrder);
window.scrollTo({top:0,behavior:'smooth'});renderCart()});
/* track */
const tr=document.getElementById('track-form');
if(tr)tr.addEventListener('submit',e=>{e.preventDefault();
const v=document.getElementById('track-input').value.trim().toUpperCase();
const res=document.getElementById('track-result'),err=document.getElementById('track-error');
const known=lsGet('zarrar_orders',[]);
const found=Array.isArray(known)&&known.some(o=>o&&o.id===v);
if(!found){res.style.display='none';err.style.display='block';return}
err.style.display='none';res.style.display='block';document.getElementById('track-id').textContent=v});
const last=localStorage.getItem('zarrar_last_order');const ti=document.getElementById('track-input');if(ti&&last)ti.value=last;
/* forms */
const formMsgs={contact:'<b>Message sent.</b> We reply within one working day, Mon–Sat, 10 AM – 8 PM.',
newsletter:'<b>You are on the list.</b> Use code WELCOME10 for 10% off your first order.',
account:'<b>Almost there.</b> Account sign-in opens with the full store launch. Your wishlist and cart are saved on this device meanwhile.'};
document.querySelectorAll('form[data-form]').forEach(f=>{
if(f.dataset.form==='newsletter'){const saved=localStorage.getItem('zarrar_news_email');
const inp=f.querySelector('input[type=email]');if(saved&&inp)inp.value=saved}
f.addEventListener('submit',e=>{e.preventDefault();
if(f.dataset.form==='contact'){const ph=document.getElementById('ct-phone');
const digits=ph.value.replace(/[^0-9]/g,'');
const ok=/^(03\d{9}|923\d{9}|00923\d{9})$/.test(digits);
const pe=document.getElementById('ct-phone-error');
ph.classList.toggle('invalid',!ok);if(pe)pe.style.display=ok?'none':'block';
if(!ok){ph.focus();return}}
if(f.dataset.form==='newsletter'){const inp=f.querySelector('input[type=email]');
const email=inp?inp.value.trim():'';
if(email&&localStorage.getItem('zarrar_news_email')===email){
f.innerHTML='<div class="note"><b>You are already on the list.</b> Use code WELCOME10 for 10% off your first order.</div>';return}
if(email)localStorage.setItem('zarrar_news_email',email)}
f.innerHTML='<div class="note">'+(formMsgs[f.dataset.form]||'<b>Thank you.</b>')+'</div>'})});
/* reveal */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add('in')}),{threshold:.08});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
setTimeout(()=>document.querySelectorAll('.reveal').forEach(el=>el.classList.add('in')),2600);
renderCart();renderWish();syncHearts();
});
