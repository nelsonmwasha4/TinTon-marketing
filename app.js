let products=[
 {name:"Simu Tecno Spark",type:"Simu",price:285000,region:"Arusha",area:"Kimandolu",phone:"07XX XXX XXX",emoji:"📱",photo:""},
 {name:"Viatu vya Kukimbia",type:"Mavazi",price:65000,region:"Arusha",area:"Sanawari",phone:"07XX XXX XXX",emoji:"👟",photo:""},
 {name:"Headphones Bluetooth",type:"Simu",price:45000,region:"Mwanza",area:"Nyamagana",phone:"07XX XXX XXX",emoji:"🎧",photo:""},
 {name:"Mkoba wa Ngozi",type:"Mavazi",price:55000,region:"Arusha",area:"Moshono",phone:"07XX XXX XXX",emoji:"👜",photo:""},
 {name:"Asali Halisi 1L",type:"Chakula",price:18000,region:"Manyara",area:"Babati",phone:"07XX XXX XXX",emoji:"🍯",photo:""},
 {name:"Taa ya Sola",type:"Nyumbani",price:32000,region:"Arusha",area:"Kimandolu",phone:"07XX XXX XXX",emoji:"💡",photo:""}
];
let cart=[],orders=[],tokens=0,activeCat="Zote",lang="sw",uploadedPhoto="",videoStream=null;
const MIN_WITHDRAW=11000;
let notifs=["🎉 Karibu TinTon Market! Kituo cha Kimandolu kimefunguliwa.","🪙 Nunua leo upate cashback ya token."];
const articles=[
 ["Jinsi ya kuuza kwenye TinTon","Piga picha nzuri, andika bei sahihi, peleka bidhaa kituoni baada ya kupata agizo."],
 ["Kukagua bidhaa kabla ya kulipa","Fika kituoni, fungua mzigo mbele ya mhudumu, ukiridhika ndipo ulipe."],
 ["Token na Cashback","Token 11,000 ni TSh 10,000. Zikifika kiwango hicho, zitoe kwenda kwenye simu yako."],
 ["Usalama wa mzigo wako","Kila mzigo una lebo na namba ya agizo, na mhudumu ana kitambulisho."]
];

function money(n){return "TSh "+Math.round(n).toLocaleString()}
function toast(t){let e=document.getElementById('toast');e.textContent=t;e.style.display='block';setTimeout(()=>e.style.display='none',2800)}
function go(id){
 document.querySelectorAll('.screen').forEach(s=>s.classList.remove('active'));
 document.getElementById(id).classList.add('active');
 document.querySelectorAll('.bottom button').forEach(b=>b.classList.toggle('on',b.dataset.nav===id));
 closeDrawer();window.scrollTo(0,0);
}
function closeDrawer(){document.getElementById('drawer').classList.remove('open');document.getElementById('overlay').style.display='none'}
document.getElementById('menuBtn').onclick=()=>{document.getElementById('drawer').classList.add('open');document.getElementById('overlay').style.display='block'};
document.getElementById('closeMenu').onclick=closeDrawer;
document.getElementById('overlay').onclick=closeDrawer;

function cardHTML(p,i){
 let visual=p.photo?`<img src="${p.photo}">`:p.emoji;
 return `<div class="card" style="margin-top:0">
 <div class="product-img">${visual}</div>
 <b>${p.name}</b>
 <div class="small">🏷️ ${p.type}<br>📍 ${p.area}, ${p.region}<br>📞 ${p.phone}</div>
 <p class="price">${money(p.price)}</p>
 <button class="btn" onclick="addCart(${i})">🛒 Nunua</button>
 <button class="btn btn-y" onclick="chatSeller('${p.name.replace(/'/g,"")}')">💬 Chat na Muuzaji</button></div>`;
}
function renderProducts(){
 let q=(document.getElementById('search').value||"").toLowerCase();
 let list=products.map((p,i)=>({p,i})).filter(x=>
  (activeCat==="Zote"||x.p.type===activeCat)&&
  (x.p.name+" "+x.p.type+" "+x.p.region+" "+x.p.area).toLowerCase().includes(q));
 document.getElementById('products').innerHTML=list.length?
  list.map(x=>cardHTML(x.p,x.i)).join(""):'<p class="small">Hakuna bidhaa iliyopatikana.</p>';
 document.getElementById('bestProducts').innerHTML=products.slice(0,4).map((p,i)=>cardHTML(p,i)).join("");
}
function renderChips(){
 let cats=["Zote",...new Set(products.map(p=>p.type))];
 document.getElementById('chips').innerHTML=cats.map(c=>
  `<button class="chip ${c===activeCat?'on':''}" onclick="activeCat='${c}';renderChips();renderProducts()">${c}</button>`).join("");
}
function searchFromHome(v){document.getElementById('search').value=v;go('market');renderProducts()}
function addCart(i){cart.push(products[i]);updateCart();toast("✅ "+products[i].name+" imewekwa kikapuni")}
function updateCart(){
 document.getElementById('cartCount').textContent=cart.length;
 document.getElementById('cartTotal').textContent=money(cart.reduce((s,p)=>s+p.price,0));
}
function checkout(){
 if(!cart.length){toast("🧺 Kikapu chako ni tupu");return}
 let total=cart.reduce((s,p)=>s+p.price,0);
 let earned=Math.round(total*0.02*1.1);
 tokens+=earned;
 orders.unshift({items:cart.map(p=>p.name).join(", "),total,
  station:document.getElementById('station').value,status:"Inasafirishwa 🚚"});
 cart=[];updateCart();renderOrders();updateWallet();
 notifs.unshift("📦 Agizo lako limepokelewa. Tutakujulisha likifika "+orders[0].station+".");
 renderNotifs();
 toast("🎉 Agizo limekamilika! Cashback: token "+earned.toLocaleString());
 go('orders');
}
function renderOrders(){
 document.getElementById('orderBadge').textContent=orders.length;
 document.getElementById('orderList').innerHTML=orders.length?
  orders.map((o,i)=>`<div class="card"><b>Agizo #${orders.length-i}</b>
   <p class="small">${o.items}</p><p class="price">${money(o.total)}</p>
   <p class="small">📍 Kituo: ${o.station}<br>Hali: ${o.status}</p>
   <button class="btn" onclick="orders[${i}].status='Imekamilika ✅';renderOrders();toast('Asante 🙏')">✅ Nimepokea na Kukagua</button></div>`).join("")
  :'<p class="small">Bado huna agizo.</p>';
}

function previewPhoto(input){
 let file=input.files[0];if(!file)return;
 let reader=new FileReader();
 reader.onload=e=>{
   uploadedPhoto=e.target.result;
   document.getElementById('preview').innerHTML=`<img src="${uploadedPhoto}"><p class="small">✅ Picha imepakiwa</p>`;
 };
 reader.readAsDataURL(file);
}
function postProduct(){
 let name=pName.value.trim(),type=pType.value.trim(),price=+pPrice.value,
     region=pRegion.value.trim(),area=pArea.value.trim(),phone=pPhone.value.trim();
 if(!uploadedPhoto){toast("🖼️ Pakia picha kutoka Gallery au Camera kwanza");return}
 if(!name||!type||!price||!region||!area||!phone){toast("⚠️ Jaza sehemu zote: jina, aina, bei, mkoa, sehemu na namba ya simu");return}
 products.unshift({name,type,price,region,area,phone,emoji:"🛍️",photo:uploadedPhoto});
 activeCat="Zote";renderChips();renderProducts();
 uploadedPhoto="";
 document.getElementById('preview').innerHTML='<div style="font-size:52px">🖼️</div><p class="small">Bado hujachagua picha</p>';
 [pName,pType,pPrice,pRegion,pArea,pPhone,pDesc].forEach(el=>el.value="");
 toast("🎉 Bidhaa yako imechapishwa sokoni!");go('market');
}

function requestDriver(){
 if(!dFrom.value.trim()||!dTo.value.trim()){toast("⚠️ Jaza mzigo unatoka wapi na unapelekwa wapi");return}
 driverResult.innerHTML=`<div class="card"><b>✅ Ombi limepokelewa</b>
  <p class="small">Kutoka: ${dFrom.value}<br>Kwenda: ${dTo.value}<br>Dereva wa TinTon atakupigia simu.</p></div>`;
 notifs.unshift("🚚 Ombi lako la dereva limepokelewa.");renderNotifs();
}
function renderArticles(){
 articlesEl=document.getElementById('articles');
 articlesEl.innerHTML=articles.map(a=>`<div class="card"><b>📖 ${a[0]}</b><p class="small">${a[1]}</p></div>`).join("");
}

function chatSeller(product){
 document.getElementById('chatName').textContent="Muuzaji: "+product;
 go('chat');
 addMsg("them","Habari 👋 Unaiulizia bidhaa: "+product+". Karibu uulize chochote.");
}
function addMsg(who,html){
 let box=document.getElementById('chatBox');
 let id="m"+Date.now();
 let ticks=who==="me"?`<span class="ticks" id="${id}">✓ Imetumwa</span>`:"";
 box.innerHTML+=`<div class="msg ${who}">${html}${ticks}</div>`;
 box.scrollTop=box.scrollHeight;
 if(who==="me"){
   setTimeout(()=>{let t=document.getElementById(id);if(t)t.textContent="✓✓ Imefika"},600);
   setTimeout(()=>{let t=document.getElementById(id);if(t){t.textContent="✓✓ Imesomwa";t.classList.add('read')}},1400);
 }
}
function sendChat(){
 let input=document.getElementById('chatInput'),text=input.value.trim();
 if(!text)return;
 addMsg("me",text);input.value="";
 setTimeout(()=>addMsg("them","Asante kwa ujumbe wako 🙏 Nitakujibu hivi karibuni."),1800);
}
function sendChatPhoto(input){
 let file=input.files[0];if(!file)return;
 let reader=new FileReader();
 reader.onload=e=>{
   addMsg("me",`<img src="${e.target.result}">`);
   setTimeout(()=>addMsg("them","Nimeiona picha yako 🖼️ Asante!"),1800);
 };
 reader.readAsDataURL(file);
}
async function startVideo(){
 document.getElementById('videoName').textContent=document.getElementById('chatName').textContent;
 document.getElementById('videoBox').style.display='flex';
 try{
   videoStream=await navigator.mediaDevices.getUserMedia({video:true,audio:true});
   document.getElementById('myVideo').srcObject=videoStream;
 }catch(e){toast("📷 Ruhusu camera na microphone ili video call ifanye kazi")}
}
function endVideo(){
 if(videoStream)videoStream.getTracks().forEach(t=>t.stop());
 document.getElementById('videoBox').style.display='none';
 toast("📵 Simu imekatwa");
}

function renderNotifs(){
 document.getElementById('notifBadge').textContent=notifs.length;
 document.getElementById('notifList').innerHTML=notifs.length?
  notifs.map(n=>`<div class="card">${n}</div>`).join(""):'<p class="small">Hakuna taarifa mpya.</p>';
}
function clearNotifs(){notifs=[];renderNotifs();toast("🔔 Taarifa zote zimesomwa")}

function updateWallet(){
 document.getElementById('tokens').textContent=tokens.toLocaleString();
 document.getElementById('tokensHome').textContent=tokens.toLocaleString();
 document.getElementById('tokenValue').textContent=money(tokens/1.1);
 document.getElementById('tokenBar').style.width=Math.min(100,tokens/MIN_WITHDRAW*100)+"%";
 let left=MIN_WITHDRAW-tokens;
 document.getElementById('tokenLeft').textContent=left>0?
  "Zimebaki token "+left.toLocaleString()+" kufikia kiwango cha kutoa.":
  "✅ Umefikia kiwango. Unaweza kutoa pesa sasa.";
 document.getElementById('withdrawBtn').disabled=tokens<MIN_WITHDRAW;
}
function withdraw(){
 let phone=document.getElementById('withdrawPhone').value.trim();
 if(tokens<MIN_WITHDRAW){toast("🪙 Token hazijafika 11,000");return}
 if(!phone){toast("📞 Andika namba ya simu ya kupokea pesa");return}
 let amount=Math.floor(tokens/1.1);
 let network=document.getElementById('network').value;
 tokens=0;updateWallet();
 notifs.unshift("💸 "+money(amount)+" imetumwa kwenda "+network+" namba "+phone+".");
 renderNotifs();
 toast("🎉 "+money(amount)+" inaingia kwenye "+network+" yako: "+phone);
}
function saveAccount(){
 if(nameInput.value.trim())document.getElementById('accName').textContent=nameInput.value.trim();
 toast("💾 Akaunti imehifadhiwa");
}
function toggleLang(){lang=lang==="sw"?"en":"sw";toast(lang==="sw"?"🌐 Lugha: Kiswahili":"🌐 Language: English")}

renderChips();renderProducts();renderArticles();renderNotifs();updateWallet();
