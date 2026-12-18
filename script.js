const STORAGE_KEY = "campusconnect_listings_v1";
const starterItems = [
  {id:"demo1",type:"lost",category:"Electronics",name:"Black wireless earbuds",description:"Small black charging case. Brand logo on the front.",location:"Central Library - 2nd floor",date:"2026-12-16",contact:"student@example.edu",created:Date.now()-7200000,status:"open",owner:false},
  {id:"demo2",type:"found",category:"Keys & cards",name:"Set of two keys",description:"Two silver keys attached to a blue fabric keychain.",location:"Near the cafeteria entrance",date:"2026-12-15",contact:"campusdesk@example.edu",created:Date.now()-19000000,status:"open",owner:false},
  {id:"demo3",type:"lost",category:"Books & notes",name:"Data Structures notebook",description:"Dark green notebook with handwritten class notes.",location:"Computer Science Block, Room 204",date:"2026-12-14",contact:"student@example.edu",created:Date.now()-42000000,status:"resolved",owner:false}
];
let items = loadItems();
let activeView = "dashboard";
const $ = id => document.getElementById(id);
const icons = {"Electronics":"▣","Accessories":"◈","Books & notes":"▤","Clothing":"♧","Keys & cards":"⚿","Other":"✦"};

function loadItems(){
  try { const saved=localStorage.getItem(STORAGE_KEY); return saved ? JSON.parse(saved) : starterItems; }
  catch(e){ return starterItems; }
}
function saveItems(){ localStorage.setItem(STORAGE_KEY,JSON.stringify(items)); }
function escapeHTML(value){return String(value).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function niceDate(value){return new Date(value+"T00:00:00").toLocaleDateString(undefined,{day:"numeric",month:"short",year:"numeric"});}
function card(item,showManage=false){
  const type=item.type==="lost"?"Lost item":"Found item";
  const status=item.status==="resolved"?"Reunited":(item.type==="lost"?"Still missing":"Awaiting owner");
  return `<article class="item-card">
    <div class="item-card-top"><span class="type-pill ${item.type}">${type}</span><span class="status-pill">${status}</span></div>
    <div class="item-symbol">${icons[item.category]||"✦"}</div>
    <h3>${escapeHTML(item.name)}</h3>
    <p class="item-description">${escapeHTML(item.description)}</p>
    <div class="item-meta"><span>⌖ ${escapeHTML(item.location)}</span><span>▤ ${escapeHTML(item.category)}</span></div>
    <div class="card-bottom"><span class="card-date">${niceDate(item.date)}</span><div class="card-actions">
      <button class="mini-action" data-action="contact" data-id="${item.id}">Contact</button>
      ${showManage?`<button class="mini-action" data-action="status" data-id="${item.id}">${item.status==="resolved"?"Reopen":"Resolve"}</button><button class="mini-action" data-action="delete" data-id="${item.id}">Delete</button>`:""}
    </div></div></article>`;
}
function render(){
  $("totalStat").textContent=items.length;
  $("lostStat").textContent=items.filter(x=>x.type==="lost"&&x.status!=="resolved").length;
  $("foundStat").textContent=items.filter(x=>x.type==="found"&&x.status!=="resolved").length;
  $("resolvedStat").textContent=items.filter(x=>x.status==="resolved").length;
  const recent=[...items].sort((a,b)=>b.created-a.created).slice(0,3);
  $("recentItems").innerHTML=recent.map(x=>card(x)).join("");
  $("recentEmpty").classList.toggle("hidden",items.length>0);
  $("recentItems").classList.toggle("hidden",items.length===0);
  renderBrowse(); renderMine();
}
function renderBrowse(){
  const q=$("searchInput").value.trim().toLowerCase(), type=$("typeFilter").value, cat=$("categoryFilter").value, sort=$("sortFilter").value;
  let list=items.filter(x=>(type==="all"||x.type===type)&&(cat==="all"||x.category===cat)&&[x.name,x.description,x.location,x.category].join(" ").toLowerCase().includes(q));
  list.sort((a,b)=>sort==="newest"?b.created-a.created:a.created-b.created);
  $("allItems").innerHTML=list.map(x=>card(x)).join("");
  $("resultsCount").textContent=`${list.length} listing${list.length===1?"":"s"}`;
  $("browseEmpty").classList.toggle("hidden",list.length>0);
  $("allItems").classList.toggle("hidden",list.length===0);
}
function renderMine(){
  const mine=items.filter(x=>x.owner);
  $("myItems").innerHTML=mine.map(x=>card(x,true)).join("");
  $("myEmpty").classList.toggle("hidden",mine.length>0);
  $("myItems").classList.toggle("hidden",mine.length===0);
}
function showToast(message){const t=$("toast");t.textContent=message;t.classList.add("show");clearTimeout(showToast.timer);showToast.timer=setTimeout(()=>t.classList.remove("show"),2600);}
function openModal(){ $("itemModal").classList.remove("hidden"); $("itemDate").value=new Date().toISOString().slice(0,10); $("itemName").focus(); }
function closeModal(){ $("itemModal").classList.add("hidden"); $("itemForm").reset(); }
function go(view){
  activeView=view;
  document.querySelectorAll(".page-view").forEach(x=>x.classList.remove("active"));
  $(view+"View").classList.add("active");
  document.querySelectorAll(".nav-link").forEach(x=>x.classList.toggle("active",x.dataset.view===view));
  $("breadcrumbTitle").textContent=view==="dashboard"?"Overview":view==="browse"?"Browse items":"My listings";
  $("sidebar").classList.remove("open");
  if(view==="browse")renderBrowse();
}
document.querySelectorAll(".nav-link").forEach(b=>b.addEventListener("click",()=>go(b.dataset.view)));
document.querySelectorAll("[data-go]").forEach(b=>b.addEventListener("click",()=>go(b.dataset.go)));
["topAddButton","browseAddButton","myAddButton","emptyAddButton","myEmptyAdd"].forEach(id=>$(id).addEventListener("click",openModal));
document.querySelectorAll("[data-close]").forEach(b=>b.addEventListener("click",closeModal));
$("itemModal").addEventListener("click",e=>{if(e.target===$("itemModal"))closeModal();});
$("itemForm").addEventListener("submit",e=>{
  e.preventDefault();
  const item={id:"item_"+Date.now(),type:$("itemType").value,category:$("itemCategory").value,name:$("itemName").value.trim(),description:$("itemDescription").value.trim(),location:$("itemLocation").value.trim(),date:$("itemDate").value,contact:$("itemContact").value.trim(),created:Date.now(),status:"open",owner:true};
  if(!item.name||!item.description||!item.location||!item.date||!item.contact){showToast("Please complete all fields.");return;}
  items.unshift(item);saveItems();render();closeModal();go("my-posts");showToast("Your listing has been published!");
});
["searchInput","typeFilter","categoryFilter","sortFilter"].forEach(id=>$(id).addEventListener(id==="searchInput"?"input":"change",renderBrowse));
$("clearFilters").addEventListener("click",()=>{$("searchInput").value="";$("typeFilter").value="all";$("categoryFilter").value="all";$("sortFilter").value="newest";renderBrowse();});
document.addEventListener("click",e=>{
  const btn=e.target.closest("[data-action]");if(!btn)return;
  const item=items.find(x=>x.id===btn.dataset.id);if(!item)return;
  if(btn.dataset.action==="contact"){showToast("Contact: "+item.contact);}
  if(btn.dataset.action==="status"){item.status=item.status==="resolved"?"open":"resolved";saveItems();render();showToast(item.status==="resolved"?"Marked as reunited.":"Listing reopened.");}
  if(btn.dataset.action==="delete"&&confirm("Delete this listing?")){items=items.filter(x=>x.id!==item.id);saveItems();render();showToast("Listing deleted.");}
});
$("themeToggle").addEventListener("click",()=>{document.body.classList.toggle("dark");localStorage.setItem("campusconnect_dark",document.body.classList.contains("dark")?"1":"0");});
if(localStorage.getItem("campusconnect_dark")==="1")document.body.classList.add("dark");
$("mobileMenu").addEventListener("click",()=>$("sidebar").classList.toggle("open"));
$("todayLabel").textContent=new Date().toLocaleDateString(undefined,{weekday:"short",day:"numeric",month:"short",year:"numeric"});
render();