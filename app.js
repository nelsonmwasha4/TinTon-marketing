let demoProducts=[
 {name:"Simu Tecno Spark",type:"Simu",price:285000,region:"Arusha",area:"Kimandolu",phone:"07XX XXX XXX",emoji:"📱",photo:""},
 {name:"Viatu vya Kukimbia",type:"Mavazi",price:65000,region:"Arusha",area:"Sanawari",phone:"07XX XXX XXX",emoji:"👟",photo:""},
 {name:"Headphones Bluetooth",type:"Simu",price:45000,region:"Mwanza",area:"Nyamagana",phone:"07XX XXX XXX",emoji:"🎧",photo:""},
 {name:"Mkoba wa Ngozi",type:"Mavazi",price:55000,region:"Arusha",area:"Moshono",phone:"07XX XXX XXX",emoji:"👜",photo:""},
 {name:"Asali Halisi 1L",type:"Chakula",price:18000,region:"Manyara",area:"Babati",phone:"07XX XXX XXX",emoji:"🍯",photo:""},
 {name:"Taa ya Sola",type:"Nyumbani",price:32000,region:"Arusha",area:"Kimandolu",phone:"07XX XXX XXX",emoji:"💡",photo:""}
];
let products=[...demoProducts];
let cart=[],orders=[],tokens=0,activeCat="Zote",lang="sw",uploadedPhoto="",videoStream=null,accountPhoto="";
const MIN_WITHDRAW=11000;
let notifs=["🎉 Karibu TinTon Market! Kituo cha Kimandolu kimefunguliwa.","🪙 Nunua leo upate cashback ya token."];

let demoBooks=[
 {title:"Jinsi ya Kuuza kwenye TinTon",author:"TinTon Market",category:"Biashara",pages:[
   "Karibu kwenye TinTon Market.\n\nKuuza bidhaa yako ni rahisi. Kwanza piga picha nzuri ya bidhaa yako ukiwa na mwanga wa kutosha.",
   "Andika jina la bidhaa, aina yake, bei, mkoa ilipo, sehemu ndani ya mkoa, na namba yako ya simu.\n\nTaarifa sahihi humsaidia mteja kukuamini.",
   "Ukishapata agizo, peleka bidhaa kwenye kituo cha TinTon kilicho karibu nawe.\n\nMteja ataikagua kwanza, akiridhika ndipo atalipa. Hivyo ndivyo tunavyolinda muuzaji na mnunuzi."]},
 {title:"Kukagua Bidhaa Kabla ya Kulipa",author:"TinTon Market",category:"Usalama",pages:[
   "Fika kituoni ukiwa na namba yako ya agizo.\n\nMhudumu atakuletea mzigo wako.",
   "Fungua mzigo mbele ya mhudumu na ukague bidhaa yako vizuri.\n\nUkiridhika, lipa. Usiporidhika, usilipe, na mhudumu atarekodi tatizo lako."]},
 {title:"Token na Cashback",author:"TinTon Market",category:"Pesa",pages:[
   "Kila ununuzi unaofanya TinTon Market unakurudishia cashback ya token.\n\nToken 11,000 ni sawa na TSh 10,000.",
   "Token zako zikifika 11,000, nenda kwenye Wallet, chagua mtandao wako wa simu, andika namba yako, kisha bonyeza Toa Pesa.\n\nPesa itaingia kwenye akaunti ya simu yako."]},
 {title:"Usalama wa Mzigo Wako",author:"TinTon Market",category:"Usalama",pages:[
   "Kila mzigo una lebo na namba ya agizo.\n\nMhudumu wa kituo ana kitambulisho rasmi cha TinTon Market.",
   "Usimpe mtu pesa nje ya kituo.\n\nMalipo yote yafanyike kituoni baada ya kukagua bidhaa."]}
];
let books=[...demoBooks];
let currentBook=null,currentPage=0,draftPages=[];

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

function normPhone(p){
 let d=(p||"").replace(/\D/g,"");
 if(d.startsWith("255"))d="0"+d.slice(3);
 if(d.length===9)d="0"+d;
 return d;
}
function cardHTML(p,i){
 let visual=p.photo?`<img src="${p.photo}">`:p.emoji;
 return `<div class="card" style="margin-top:0">
 <div class="product-img">${visual}</div>
 <b>${p.name}</b>
 <div class="small">🏷️ ${p.type}<br>📍 ${p.area}, ${p.region}<br>📞 ${p.phone}</div>
 <p class="price">${money(p.price)}</p>
 <button class="btn" onclick="addCart(${i})">🛒 Nunua</button>
 <button class="btn btn-y" onclick="chatSeller(${i})">💬 Chat na Muuzaji</button>
 <button class="btn" onclick="callSeller(${i})">📞 Mpigie Simu</button></div>`;
}
function chatSeller(i){
 let p=products[i];
 let phone=normPhone(p.phone);
 if(phone.length!==10){
   toast("⚠️ Muuzaji wa bidhaa hii hajaweka namba halisi bado");
   return;
 }
 location.href="chat.html?to="+phone+"&name="+encodeURIComponent("Muuzaji wa "+p.name);
}
function callSeller(i){
 let phone=normPhone(products[i].phone);
 if(phone.length!==10){
   toast("⚠️ Muuzaji wa bidhaa hii hajaweka namba halisi bado");
   return;
 }
 location.href="tel:"+phone;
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
   let img=new Image();
   img.onload=()=>{
     let canvas=document.createElement('canvas');
     let scale=Math.min(1,700/img.width);
     canvas.width=img.width*scale;
     canvas.height=img.height*scale;
     canvas.getContext('2d').drawImage(img,0,0,canvas.width,canvas.height);
     uploadedPhoto=canvas.toDataURL('image/jpeg',0.72);
     document.getElementById('preview').innerHTML=`<img src="${uploadedPhoto}"><p class="small">✅ Picha imepakiwa</p>`;
   };
   img.src=e.target.result;
 };
 reader.readAsDataURL(file);
}
async function postProduct(){
 let name=pName.value.trim(),type=pType.value.trim(),price=+pPrice.value,
     region=pRegion.value.trim(),area=pArea.value.trim(),phone=pPhone.value.trim(),
     desc=pDesc.value.trim();
 if(!uploadedPhoto){toast("🖼️ Pakia picha kutoka Gallery au Camera kwanza");return}
 if(!name||!type||!price||!region||!area||!phone){toast("⚠️ Jaza sehemu zote: jina, aina, bei, mkoa, sehemu na namba ya simu");return}
 if(normPhone(phone).length!==10){toast("⚠️ Andika namba halisi ya simu, mfano 0712345678. Ndiyo itakayotumika kwenye Chat");return}
 toast("⏳ Inapakia bidhaa mtandaoni...");
 try{
   if(!auth.currentUser)await auth.signInAnonymously();
   await db.collection('products').add({
     name,type,price,region,area,desc,
     phone:normPhone(phone),
     emoji:"🛍️",
     photo:uploadedPhoto,
     sellerId:auth.currentUser.uid,
     createdAt:firebase.firestore.FieldValue.serverTimestamp()
   });
   uploadedPhoto="";
   document.getElementById('preview').innerHTML='<div style="font-size:52px">🖼️</div><p class="small">Bado hujachagua picha</p>';
   [pName,pType,pPrice,pRegion,pArea,pPhone,pDesc].forEach(el=>el.value="");
   activeCat="Zote";
   toast("🎉 Bidhaa yako imechapishwa sokoni kwa watu wote!");
   go('market');
 }catch(err){
   console.error(err);
   toast("⚠️ Imeshindwa kupakia. Angalia intaneti kisha jaribu tena");
 }
}

function requestDriver(){
 if(!dFrom.value.trim()||!dTo.value.trim()){toast("⚠️ Jaza mzigo unatoka wapi na unapelekwa wapi");return}
 driverResult.innerHTML=`<div class="card"><b>✅ Ombi limepokelewa</b>
  <p class="small">Kutoka: ${dFrom.value}<br>Kwenda: ${dTo.value}<br>Dereva wa TinTon atakupigia simu.</p></div>`;
 notifs.unshift("🚚 Ombi lako la dereva limepokelewa.");renderNotifs();
}

function renderArticles(){
 document.getElementById('articles').innerHTML=books.map((b,i)=>
  `<div class="card book-card" onclick="openBook(${i})">
   <div class="book-cover">📖</div>
   <b>${b.title}</b>
   <p class="small">✍️ ${b.author}<br>🏷️ ${b.category} | 📄 Kurasa ${b.pages.length}</p>
   <button class="btn">📖 Soma Kitabu</button>
  </div>`).join("");
}
function openBook(i){
 currentBook=books[i];currentPage=0;
 document.getElementById('readerTitle').textContent="📖 "+currentBook.title;
 document.getElementById('readerMeta').textContent="✍️ "+currentBook.author+" | 🏷️ "+currentBook.category;
 showPage();go('reader');
}
function showPage(){
 document.getElementById('readerPage').textContent=currentBook.pages[currentPage];
 document.getElementById('pageNumber').textContent="Ukurasa "+(currentPage+1)+" / "+currentBook.pages.length;
 document.getElementById('prevPageBtn').disabled=currentPage===0;
 document.getElementById('nextPageBtn').disabled=currentPage===currentBook.pages.length-1;
 window.scrollTo(0,0);
}
function changePage(step){
 let next=currentPage+step;
 if(next<0||next>=currentBook.pages.length)return;
 currentPage=next;showPage();
}

function ownerPassword(){
 return localStorage.getItem('tintonOwnerPassword')||"2026";
}
function addBookPage(){
 let page=bookPage.value.trim();
 if(!page){toast("⚠️ Andika ukurasa kwanza");return}
 draftPages.push(page);
 bookPage.value="";
 renderDraftPages();
 toast("✅ Ukurasa wa "+draftPages.length+" umeongezwa");
}
function renderDraftPages(){
 document.getElementById('draftPages').innerHTML=draftPages.length?
  draftPages.map((p,i)=>`<div class="page-list"><b>📄 Ukurasa ${i+1}</b>
   <p class="small">${p.slice(0,90)}${p.length>90?"...":""}</p>
   <button class="btn" style="background:#e53935" onclick="removeDraftPage(${i})">🗑️ Futa Ukurasa Huu</button></div>`).join("")
  :'<p class="small">Bado hujaongeza ukurasa.</p>';
}
function removeDraftPage(i){draftPages.splice(i,1);renderDraftPages()}
async function publishBook(){
 if(bookPassword.value!==ownerPassword()){toast("🔐 Password si sahihi. Sehemu hii ni ya mmiliki tu");return}
 let title=bookTitle.value.trim();
 if(!title){toast("⚠️ Andika jina la kitabu");return}
 if(bookPage.value.trim()){draftPages.push(bookPage.value.trim());bookPage.value=""}
 if(!draftPages.length){toast("⚠️ Ongeza angalau ukurasa mmoja");return}
 toast("⏳ Inachapisha kitabu mtandaoni...");
 try{
   if(!auth.currentUser)await auth.signInAnonymously();
   await db.collection('books').add({
     title:title,
     author:bookAuthor.value.trim()||"TinTon Market",
     category:bookCategory.value.trim()||"Kitabu",
     pages:[...draftPages],
     ownerId:auth.currentUser.uid,
     createdAt:firebase.firestore.FieldValue.serverTimestamp()
   });
   draftPages=[];renderDraftPages();
   notifs.unshift("📚 Kitabu kipya kimechapishwa Library: "+title);
   renderNotifs();
   [bookPassword,bookTitle,bookAuthor,bookCategory].forEach(el=>el.value="");
   toast("🎉 Kitabu kimechapishwa Library kwa watu wote!");
   go('library');
 }catch(err){
   console.error(err);
   toast("⚠️ Imeshindwa kuchapisha. Angalia intaneti kisha jaribu tena");
 }
}
function changeOwnerPassword(){
 if(oldPassword.value!==ownerPassword()){toast("🔐 Password ya sasa si sahihi");return}
 if(newPassword.value.length<4){toast("⚠️ Password mpya iwe na herufi au namba 4 au zaidi");return}
 if(newPassword.value!==confirmPassword.value){toast("⚠️ Password mpya hazifanani");return}
 localStorage.setItem('tintonOwnerPassword',newPassword.value);
 [oldPassword,newPassword,confirmPassword].forEach(el=>el.value="");
 toast("🎉 Password ya mmiliki imebadilishwa");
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

function pickAccountPhoto(input){
 let file=input.files[0];if(!file)return;
 let reader=new FileReader();
 reader.onload=e=>{
   let img=new Image();
   img.onload=()=>{
     let canvas=document.createElement('canvas'),size=400;
     canvas.width=size;canvas.height=size;
     let side=Math.min(img.width,img.height);
     canvas.getContext('2d').drawImage(img,(img.width-side)/2,(img.height-side)/2,side,side,0,0,size,size);
     accountPhoto=canvas.toDataURL('image/jpeg',0.85);
     document.getElementById('accPhoto').src=accountPhoto;
   };
   img.src=e.target.result;
 };
 reader.readAsDataURL(file);
}
function showAccount(p){
 if(p.photo){accountPhoto=p.photo;document.getElementById('accPhoto').src=p.photo}
 if(p.name){document.getElementById('accName').textContent=p.name;nameInput.value=p.name}
 if(p.country)countryInput.value=p.country;
 if(p.region)regionInput.value=p.region;
 if(p.phone)phoneInput.value=p.phone;
 traderCheck.checked=!!p.isTrader;
 document.getElementById('accPlace').textContent=
   (p.region||"Mkoa")+", "+(p.country||"Nchi")+(p.isTrader?" | 🏪 Mfanyabiashara":"");
}
async function saveAccount(){
 let name=nameInput.value.trim(),country=countryInput.value.trim(),
     region=regionInput.value.trim(),phone=phoneInput.value.trim();
 if(!name||!country||!region){toast("⚠️ Jaza jina, nchi na mkoa wako");return}
 if(phone&&normPhone(phone).length!==10){toast("⚠️ Namba ya simu si sahihi, mfano 0712345678");return}
 if(traderCheck.checked&&!phone){toast("🏪 Mfanyabiashara lazima aweke namba ya simu");return}
 toast("⏳ Inahifadhi akaunti...");
 try{
   if(!auth.currentUser)await auth.signInAnonymously();
   let uid=auth.currentUser.uid;
   let profile={name,country,region,photo:accountPhoto,
     phone:phone?normPhone(phone):"",isTrader:traderCheck.checked,
     updatedAt:firebase.firestore.FieldValue.serverTimestamp()};
   await db.collection('users').doc(uid).set(profile);
   await db.collection('chatProfiles').doc(uid).set({
     name,country,region,photo:accountPhoto,
     updatedAt:firebase.firestore.FieldValue.serverTimestamp()
   });
   showAccount(profile);
   toast("🎉 Akaunti imehifadhiwa na TinTon Chat imejazwa yenyewe!");
 }catch(err){
   console.error(err);
   toast("⚠️ Imeshindwa kuhifadhi. Angalia intaneti kisha jaribu tena");
 }
}
async function loadAccount(){
 try{
   let doc=await db.collection('users').doc(auth.currentUser.uid).get();
   if(doc.exists){showAccount(doc.data());return}
   let chat=await db.collection('chatProfiles').doc(auth.currentUser.uid).get();
   if(chat.exists)showAccount(chat.data());
 }catch(err){console.error(err)}
}
function toggleLang(){lang=lang==="sw"?"en":"sw";toast(lang==="sw"?"🌐 Lugha: Kiswahili":"🌐 Language: English")}

renderChips();renderProducts();renderArticles();renderDraftPages();renderNotifs();updateWallet();

auth.signInAnonymously().then(()=>{
 loadAccount();
 db.collection('products').orderBy('createdAt','desc').onSnapshot(snap=>{
   let online=snap.docs.map(d=>({id:d.id,...d.data()}));
   products=[...online,...demoProducts];
   renderChips();renderProducts();
 },err=>{
   console.error(err);
   toast("⚠️ Imeshindwa kusoma bidhaa mtandaoni");
 });
 db.collection('books').orderBy('createdAt','desc').onSnapshot(snap=>{
   let online=snap.docs.map(d=>({id:d.id,...d.data()}));
   books=[...online,...demoBooks];
   renderArticles();
 },err=>{
   console.error(err);
   toast("⚠️ Imeshindwa kusoma vitabu mtandaoni");
 });
}).catch(err=>{
 console.error(err);
 toast("⚠️ Imeshindwa kuunganisha Firebase");
});
