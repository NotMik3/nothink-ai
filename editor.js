/* Nothink Editor Independiente del Catálogo v6.2 — 0 conexión con el Taller */
(function(){
"use strict";
var APP_VERSION="v6.2";
var DEFAULT_SB_URL="https://algktlkhcmgwffjfmqwb.supabase.co";
var DEFAULT_SB_KEY="sb_publishable_EqoN7A44IO0ma3BVCRKqog_0zWmUPwA";
var SB_SESS_KEY="nothink_sb_session_v1";
var SB_BUCKET="nothink-media";

var cfg={url:DEFAULT_SB_URL,publishableKey:DEFAULT_SB_KEY};
var doc={
 schema:"nothink_public_v1",
 publishedAt:new Date().toISOString(),
 appVersion:APP_VERSION,
 publicSettings:{name:"Nothink",wa:"",social:"",avatar:"",days:7,depPct:50,currency:"MXN",enabledCurrencies:["MXN"],fxRates:{MXN:1}},
 publicLook:{mode:"light",pubMode:"light",theme:"popcraft",surface:"solid",shadow:"medium",bg:"dots",particles:"none",dep:true,showPortfolio:true,showWaFab:true,pubMarqueeSpeed:26,pubPhraseMode:"auto",pubPhrases:"",pubTickerMsgs:"",pubTerms:"",annBanner:{enabled:false,badge:"",text:"",bg:"#F2C230",color:"#16130F",action:"catalog",waMsg:"",url:""},pubFeatureBands:[],faqs:[],maint:{enabled:false,title:"Catálogo en mantenimiento",message:"Estamos actualizando nuestros productos y precios.",eta:"",showWa:true},date:new Date().toISOString().slice(0,10)},
 cats:[],products:[],combos:[],portfolio:[],reviews:[],topClients:[],services:{contracts:{}}
};
var editProdId=null,draftProdImgs=[],draftProdColors=[];
var editSvcId=null,draftSvcImgs=[],draftSvcExtras=[];
var editBandId=null,draftBandCards=[];
var bannerPickList=[],anDays=7,saveTimer=null,pushing=false,dirty=false,toastTimer=null;

function $(id){return document.getElementById(id)}
function uid(){return Math.random().toString(36).slice(2,10)+Date.now().toString(36).slice(-4)}
function esc(s){return String(s==null?"":s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}
function toast(msg){
 var el=$("toast");if(!el)return;el.textContent=msg;el.classList.add("on");
 if(toastTimer)clearTimeout(toastTimer);
 toastTimer=setTimeout(function(){el.classList.remove("on")},2400);
}
function setPill(st){
 var p=$("edSyncPill");if(!p)return;
 if(st==="saving"){p.className="ed-pill is-saving";p.textContent="⏳ Publicando..."}
 else if(st==="dirty"){p.className="ed-pill is-dirty";p.textContent="● Sin publicar"}
 else{p.className="ed-pill is-saved";p.textContent="✓ Publicado"}
}
function loadSess(){try{var s=JSON.parse(localStorage.getItem(SB_SESS_KEY)||"null");return s&&s.access_token&&s.user?s:null}catch(e){return null}}
function saveSess(d){
 if(!d||!d.access_token||!d.user){try{localStorage.removeItem(SB_SESS_KEY)}catch(e){}return null}
 var exp=d.expires_at?+d.expires_at:(Math.floor(Date.now()/1000)+(+d.expires_in||3600));
 var s={access_token:d.access_token,refresh_token:d.refresh_token||"",expires_at:exp,user:{id:d.user.id,email:d.user.email||""}};
 try{localStorage.setItem(SB_SESS_KEY,JSON.stringify(s))}catch(e){}
 return s;
}
function sbHdr(jwt){
 var h={"Content-Type":"application/json","apikey":cfg.publishableKey,"Cache-Control":"no-cache, no-store, max-age=0"};
 if(jwt)h.Authorization="Bearer "+jwt;
 return h;
}
function ensureSess(){
 var s=loadSess();if(!s)return Promise.resolve(null);
 var now=Math.floor(Date.now()/1000);
 if(s.expires_at&&s.expires_at-now>90)return Promise.resolve(s);
 if(!s.refresh_token)return Promise.resolve(s);
 return fetch(cfg.url+"/auth/v1/token?grant_type=refresh_token",{method:"POST",headers:sbHdr(),body:JSON.stringify({refresh_token:s.refresh_token})})
  .then(function(r){if(!r.ok)throw new Error("refresh");return r.json()})
  .then(saveSess).catch(function(){saveSess(null);return null});
}
function compressToWebpBlob(file,maxDim){
 return new Promise(function(resolve,reject){
  var rd=new FileReader();
  rd.onload=function(){
   var img=new Image();
   img.onload=function(){
    var sc=Math.min(1,(maxDim||1100)/Math.max(img.width||1,img.height||1));
    var cv=document.createElement("canvas");
    cv.width=Math.max(1,Math.round((img.width||1)*sc));
    cv.height=Math.max(1,Math.round((img.height||1)*sc));
    cv.getContext("2d").drawImage(img,0,0,cv.width,cv.height);
    var type=cv.toDataURL("image/webp",0.82).indexOf("data:image/webp")===0?"image/webp":"image/jpeg";
    cv.toBlob(function(blob){if(blob)resolve({blob:blob,ext:type==="image/webp"?"webp":"jpg"});else reject(new Error("blob"))},type,0.82);
   };
   img.onerror=function(){reject(new Error("img"))};
   img.src=rd.result;
  };
  rd.onerror=function(){reject(new Error("read"))};
  rd.readAsDataURL(file);
 });
}
function uploadPublicImage(file,folder){
 return ensureSess().then(function(s){
  if(!s)throw new Error("Inicia sesión primero");
  return compressToWebpBlob(file,1100).then(function(pk){
   var p=s.user.id+"/"+(folder||"catalog")+"/"+Date.now().toString(36)+"_"+Math.random().toString(36).slice(2,6)+"."+pk.ext;
   return fetch(cfg.url+"/storage/v1/object/"+SB_BUCKET+"/"+p,{
    method:"POST",
    headers:{"apikey":cfg.publishableKey,"Authorization":"Bearer "+s.access_token,"Content-Type":pk.blob.type,"x-upsert":"true"},
    body:pk.blob
   }).then(function(r){
    if(!r.ok)throw new Error("Storage HTTP "+r.status);
    return cfg.url+"/storage/v1/object/public/"+SB_BUCKET+"/"+p;
   });
  });
 });
}
function schedulePublish(){
 dirty=true;setPill("dirty");
 if(saveTimer)clearTimeout(saveTimer);
 saveTimer=setTimeout(function(){edPublish(true)},1100);
}
function normalizeDoc(pl){
 if(pl&&pl.schema==="nothink_public_v1"){
  if(pl.publicSettings)doc.publicSettings=Object.assign({},doc.publicSettings,pl.publicSettings);
  if(pl.publicLook)doc.publicLook=Object.assign({},doc.publicLook,pl.publicLook);
  if(Array.isArray(pl.cats))doc.cats=pl.cats;
  if(Array.isArray(pl.products))doc.products=pl.products;
  if(Array.isArray(pl.combos))doc.combos=pl.combos;
  if(Array.isArray(pl.portfolio))doc.portfolio=pl.portfolio;
  if(Array.isArray(pl.reviews))doc.reviews=pl.reviews;
  if(Array.isArray(pl.topClients))doc.topClients=pl.topClients;
  if(pl.services)doc.services=pl.services;
 }
 if(!doc.publicLook.annBanner)doc.publicLook.annBanner={enabled:false,badge:"",text:"",bg:"#F2C230",color:"#16130F",action:"catalog",waMsg:"",url:""};
 if(!Array.isArray(doc.publicLook.pubFeatureBands))doc.publicLook.pubFeatureBands=[];
 if(!Array.isArray(doc.publicLook.faqs))doc.publicLook.faqs=[];
 if(!doc.publicLook.maint)doc.publicLook.maint={enabled:false,title:"Catálogo en mantenimiento",message:"Estamos actualizando nuestros productos y precios.",eta:"",showWa:true};
 if(!doc.services)doc.services={};
 if(!doc.services.contracts)doc.services.contracts={};
}
function loadRemote(){
 return fetch(cfg.url+"/rest/v1/nothink_public_catalog?id=eq.main&select=payload&_t="+Date.now(),{headers:sbHdr(),cache:"no-store"})
  .then(function(r){return r.ok?r.json():[]})
  .then(function(rows){if(rows&&rows[0]&&rows[0].payload)normalizeDoc(rows[0].payload);renderAll();setPill("saved")})
  .catch(function(){renderAll()});
}
function edPublish(silent){
 if(pushing)return Promise.resolve(false);
 return ensureSess().then(function(s){
  if(!s){showLogin();return false}
  pushing=true;setPill("saving");
  doc.schema="nothink_public_v1";
  doc.appVersion=APP_VERSION;
  doc.publishedAt=new Date().toISOString();
  var h=Object.assign({"Prefer":"resolution=merge-duplicates,return=minimal"},sbHdr(s.access_token));
  return fetch(cfg.url+"/rest/v1/nothink_public_catalog?on_conflict=id",{
   method:"POST",headers:h,
   body:JSON.stringify({id:"main",owner_id:s.user.id,payload:doc,updated_at:doc.publishedAt})
  }).then(function(r){
   if(!r.ok)throw new Error("HTTP "+r.status);
   dirty=false;setPill("saved");
   if(!silent)toast("Catálogo publicado en nothink.cc ✓");
   return true;
  }).catch(function(err){
   setPill("dirty");
   if(!silent)toast("Error al publicar: "+(err.message||"revisa tu conexión"));
   return false;
  }).finally(function(){pushing=false});
 });
}
function showLogin(){
 if($("edLoginView"))$("edLoginView").style.display="grid";
 if($("edAppView"))$("edAppView").style.display="none";
}
function showApp(){
 if($("edLoginView"))$("edLoginView").style.display="none";
 if($("edAppView"))$("edAppView").style.display="block";
 loadRemote().then(loadAnalytics);
}
function renderProducts(){
 var list=doc.products.filter(function(p){return !(p.tech==="service"||p.isService)});
 var catSet={};
 (doc.cats||[]).forEach(function(c){if(c)catSet[c]=true});
 list.forEach(function(p){if(p.stockCat)catSet[p.stockCat]=true});
 doc.cats=Object.keys(catSet);
 if($("edCatsBar"))$("edCatsBar").innerHTML=doc.cats.map(function(c){return '<span class="ed-cat-chip">'+esc(c)+"</span>"}).join("");
 var box=$("edProdsList");if(!box)return;
 if(!list.length){box.innerHTML='<div class="ed-empty">Aún no tienes productos. Toca "+ Nuevo producto".</div>';return}
 box.innerHTML=list.map(function(p){
  var im=(Array.isArray(p.imgs)&&p.imgs[0])||p.img||"";
  var pr=p.mode==="quote"?"A cotizar":((p.mode==="from"?"Desde ":"")+"$"+(+p.price||0));
  return '<div class="ed-item'+(p.vis===false?" is-off":"")+'">'+
   '<div class="ed-thumb">'+(im?'<img src="'+im+'">':esc(String(p.name||"P").slice(0,1)))+"</div>"+
   '<div class="ed-item-info" onclick="edOpenProdModal(\''+esc(p.id)+'\')"><b>'+esc(p.name)+"</b><small>"+(p.stockCat?esc(p.stockCat)+" · ":"")+esc(pr)+(p.vis===false?" · Oculto":"")+"</small></div>"+
   '<div class="ed-row-acts"><button class="p2 sm" type="button" onclick="edMoveProd(\''+esc(p.id)+'\',-1)">↑</button><button class="p2 sm" type="button" onclick="edMoveProd(\''+esc(p.id)+'\',1)">↓</button><input class="nt-sw" type="checkbox"'+(p.vis!==false?" checked":"")+' onchange="edToggleVis(\''+esc(p.id)+'\',this.checked)"><button class="p2 sm" type="button" onclick="edOpenProdModal(\''+esc(p.id)+'\')">✏️</button></div></div>';
 }).join("");
}
function renderServices(){
 var list=doc.products.filter(function(p){return p.tech==="service"||p.isService});
 var box=$("edSvcsList");if(!box)return;
 if(!list.length){box.innerHTML='<div class="ed-empty">Sin servicios aún. Toca "+ Nuevo servicio".</div>';return}
 box.innerHTML=list.map(function(s){
  var im=(Array.isArray(s.imgs)&&s.imgs[0])||s.img||"";
  var exN=Array.isArray(s.serviceExtras)?s.serviceExtras.length:0;
  return '<div class="ed-item'+(s.vis===false?" is-off":"")+'">'+
   '<div class="ed-thumb">'+(im?'<img src="'+im+'">':"✨")+"</div>"+
   '<div class="ed-item-info" onclick="edOpenSvcModal(\''+esc(s.id)+'\')"><b>'+esc(s.name)+"</b><small>$"+(+s.price||0)+" · "+exN+" extras"+(s.vis===false?" · Oculto":"")+"</small></div>"+
   '<div class="ed-row-acts"><input class="nt-sw" type="checkbox"'+(s.vis!==false?" checked":"")+' onchange="edToggleVis(\''+esc(s.id)+'\',this.checked)"><button class="p2 sm" type="button" onclick="edOpenSvcModal(\''+esc(s.id)+'\')">✏️</button></div></div>';
 }).join("");
}
function renderBands(){
 var list=doc.publicLook.pubFeatureBands||[];
 var box=$("edBandsList");if(!box)return;
 if(!list.length){box.innerHTML='<div class="ed-empty">Sin bloques destacados. Crea uno nuevo o usa la plantilla de stickers.</div>';return}
 box.innerHTML=list.map(function(b,i){
  var cN=Array.isArray(b.cards)?b.cards.length:0;
  return '<div class="ed-item'+(b.active===false?" is-off":"")+'">'+
   '<div class="ed-item-info" onclick="edEditBand(\''+esc(b.id)+'\')"><b>'+esc(b.title||"Sin título")+"</b><small>"+(b.active===false?"Oculto":"Visible")+" · "+cN+" tarjetas</small></div>"+
   '<div class="ed-row-acts"><button class="p2 sm" type="button" onclick="edMoveBand('+i+',-1)">↑</button><button class="p2 sm" type="button" onclick="edMoveBand('+i+',1)">↓</button><input class="nt-sw" type="checkbox"'+(b.active!==false?" checked":"")+' onchange="edToggleBand(\''+esc(b.id)+'\',this.checked)"><button class="p2 sm" type="button" onclick="edEditBand(\''+esc(b.id)+'\')">✏️</button></div></div>';
 }).join("");
}
function renderHero(){
 var bBox=$("edBannerImgs"),pBox=$("edBannerPick");
 var port=doc.portfolio||[];
 if(bBox)bBox.innerHTML=port.length?port.map(function(it,i){return '<div class="ed-img-tile"><img src="'+it.img+'"><button class="ed-img-del" type="button" onclick="edDelBannerImg('+i+')">×</button></div>'}).join(""):'<span class="dd">Sin fotos fijas (usa fotos de productos si está activo).</span>';
 var seen={};bannerPickList=[];
 doc.products.forEach(function(p){
  var arr=Array.isArray(p.imgs)&&p.imgs.length?p.imgs:(p.img?[p.img]:[]);
  arr.forEach(function(im){if(im&&!seen[im]){seen[im]=true;bannerPickList.push({img:im,title:p.name||""})}});
 });
 var act={};port.forEach(function(it){if(it&&it.img)act[it.img]=true});
 if(pBox)pBox.innerHTML=bannerPickList.map(function(c,i){var on=!!act[c.img];return '<button class="ed-img-tile'+(on?" on":"")+'" type="button" onclick="edToggleBannerPick('+i+')"><img src="'+c.img+'">'+(on?'<span class="ed-img-chk">✓</span>':"")+"</button>"}).join("");
 var lk=doc.publicLook;
 if($("edKicker"))$("edKicker").value=lk.pubKicker||"";
 if($("edSpeed"))$("edSpeed").value=String(lk.pubMarqueeSpeed||26);
 if($("edSub"))$("edSub").value=lk.pubSub||"";
 if($("edPhraseMode"))$("edPhraseMode").value=lk.pubPhraseMode||"auto";
 if($("edPhrases"))$("edPhrases").value=lk.pubPhrases||"";
 if($("edTicker"))$("edTicker").value=lk.pubTickerMsgs||"";
 if($("edShowPort"))$("edShowPort").checked=lk.showPortfolio!==false;
 var a=lk.annBanner||{};
 if($("edAnnOn"))$("edAnnOn").checked=!!a.enabled;
 if($("edAnnBadge"))$("edAnnBadge").value=a.badge||"";
 if($("edAnnAct"))$("edAnnAct").value=a.action||"catalog";
 if($("edAnnTxt"))$("edAnnTxt").value=a.text||"";
 if($("edAnnBg"))$("edAnnBg").value=a.bg||"#F2C230";
 if($("edAnnCol"))$("edAnnCol").value=a.color||"#16130F";
 if($("edAnnTarget"))$("edAnnTarget").value=a.action==="url"?(a.url||""):(a.waMsg||"");
}
function renderStyle(){
 var s=doc.publicSettings,lk=doc.publicLook;
 if($("edBrandLogoPrev"))$("edBrandLogoPrev").innerHTML=s.avatar?'<img src="'+s.avatar+'">':esc(String(s.name||"N").slice(0,1));
 if($("edName"))$("edName").value=s.name||"";
 if($("edWa"))$("edWa").value=s.wa||"";
 if($("edDep"))$("edDep").value=s.depPct!=null?s.depPct:50;
 if($("edDays"))$("edDays").value=s.days||7;
 if($("edCur"))$("edCur").value=s.currency||"MXN";
 if($("edPriceDate"))$("edPriceDate").value=String(lk.date||"").slice(0,10);
 if($("edPubMode"))$("edPubMode").value=lk.pubMode||"light";
 if($("edTheme"))$("edTheme").value=lk.theme||"popcraft";
 if($("edColA"))$("edColA").value=lk.customA||"#F2C230";
 if($("edColA2"))$("edColA2").value=lk.customA2||"#F26A4B";
 if($("edSurface"))$("edSurface").value=lk.surface||"solid";
 if($("edShadow"))$("edShadow").value=lk.shadow||"medium";
 if($("edBg"))$("edBg").value=lk.bg||"dots";
 if($("edParticles"))$("edParticles").value=lk.particles||"none";
 if($("edShowDep"))$("edShowDep").checked=lk.dep!==false;
 if($("edShowWa"))$("edShowWa").checked=lk.showWaFab!==false;
 if($("edTerms"))$("edTerms").value=lk.pubTerms||"";
 var mt=lk.maint||{};
 if($("edMaintOn"))$("edMaintOn").checked=!!mt.enabled;
 if($("edMaintTitle"))$("edMaintTitle").value=mt.title||"";
 if($("edMaintEta"))$("edMaintEta").value=mt.eta||"";
 if($("edMaintMsg"))$("edMaintMsg").value=mt.message||"";
 if($("edMaintWa"))$("edMaintWa").checked=mt.showWa!==false;
 renderFaqs();renderCombos();renderRevs();
}
function renderFaqs(){
 var box=$("edFaqsList");if(!box)return;
 box.innerHTML=(doc.publicLook.faqs||[]).map(function(f,i){
  return '<div class="ed-sub-item"><input class="fd" value="'+esc(f.q||"")+'" oninput="edUpdFaq('+i+',\'q\',this.value)"><textarea class="fd" style="min-height:54px" oninput="edUpdFaq('+i+',\'a\',this.value)">'+esc(f.a||"")+'</textarea><button class="gh sm" style="color:var(--b);justify-self:end" type="button" onclick="edDelFaq('+i+')">Eliminar</button></div>';
 }).join("");
}
function renderCombos(){
 var box=$("edCombosList");if(!box)return;
 box.innerHTML=(doc.combos||[]).map(function(c,i){
  return '<div class="ed-sub-item"><div class="fg two"><input class="fd" value="'+esc(c.name||"")+'" oninput="edUpdCombo('+i+',\'name\',this.value)"><input class="fd mono" type="number" value="'+(+c.price||0)+'" oninput="edUpdCombo('+i+',\'price\',+this.value||0)"></div><input class="fd" value="'+esc(c.desc||"")+'" oninput="edUpdCombo('+i+',\'desc\',this.value)"><button class="gh sm" style="color:var(--b);justify-self:end" type="button" onclick="edDelCombo('+i+')">Eliminar</button></div>';
 }).join("");
}
function renderRevs(){
 var box=$("edRevsList");if(!box)return;
 box.innerHTML=(doc.reviews||[]).map(function(r,i){
  return '<div class="ed-sub-item"><div class="fg two"><input class="fd" value="'+esc(r.name||"")+'" oninput="edUpdRev('+i+',\'name\',this.value)"><input class="fd mono" type="number" min="1" max="5" value="'+(+r.rating||5)+'" oninput="edUpdRev('+i+',\'rating\',Math.min(5,Math.max(1,+this.value||5)))"></div><textarea class="fd" style="min-height:50px" oninput="edUpdRev('+i+',\'text\',this.value)">'+esc(r.text||r.comment||"")+'</textarea><button class="gh sm" style="color:var(--b);justify-self:end" type="button" onclick="edDelRev('+i+')">Eliminar</button></div>';
 }).join("");
}
function loadAnalytics(){
 var url="https://nothink.cc/";
 if(location.protocol.indexOf("http")===0&&!/^(localhost|127\.0\.0\.1)/.test(location.hostname))url=location.origin+"/";
 if($("edShareUrlTxt"))$("edShareUrlTxt").textContent=url;
 if($("edQrImg"))$("edQrImg").src="https://api.qrserver.com/v1/create-qr-code/?size=220x220&margin=8&data="+encodeURIComponent(url);
 ensureSess().then(function(s){
  if(!s)return;
  var since=new Date(Date.now()-anDays*86400000).toISOString();
  return fetch(cfg.url+"/rest/v1/nothink_catalog_events?select=event_type,product_name,session_key&created_at=gte."+encodeURIComponent(since),{headers:sbHdr(s.access_token),cache:"no-store"})
   .then(function(r){return r.ok?r.json():[]})
   .then(function(rows){
    var vs={},views=0,wa=0,sh=0,top={};
    (rows||[]).forEach(function(ev){
     if(ev.event_type==="visit"&&ev.session_key)vs[ev.session_key]=true;
     else if(ev.event_type==="view_product"){views++;if(ev.product_name)top[ev.product_name]=(top[ev.product_name]||0)+1}
     else if(ev.event_type==="wa_click")wa++;
     else if(ev.event_type==="share_product")sh++;
    });
    if($("edAnVisits"))$("edAnVisits").textContent=Object.keys(vs).length;
    if($("edAnViews"))$("edAnViews").textContent=views;
    if($("edAnWa"))$("edAnWa").textContent=wa;
    if($("edAnShares"))$("edAnShares").textContent=sh;
    if($("edAnRangeBtn"))$("edAnRangeBtn").textContent=anDays+"d";
    var topArr=Object.keys(top).map(function(k){return {n:k,c:top[k]}}).sort(function(a,b){return b.c-a.c}).slice(0,5);
    if($("edAnTop"))$("edAnTop").innerHTML=topArr.length?topArr.map(function(x){return '<div class="ed-item"><div class="ed-item-info"><b>'+esc(x.n)+"</b></div><span class=\"mono\">"+x.c+" vistas</span></div>"}).join(""):'<div class="ed-empty">Aún sin vistas en este periodo.</div>';
   }).catch(function(){});
 });
}
function renderAll(){renderProducts();renderServices();renderBands();renderHero();renderStyle()}
function renderDraftProdImgs(){
 var g=$("epImgsGrid");if(!g)return;
 g.innerHTML=draftProdImgs.map(function(im,i){return '<div class="ed-img-tile"><img src="'+im+'"><button class="ed-img-del" type="button" onclick="edDelProdImg('+i+')">×</button></div>'}).join("");
}
function renderDraftProdClrs(){
 var g=$("epColorsList");if(!g)return;
 g.innerHTML=draftProdColors.map(function(c,i){return '<div class="ed-sub-row"><input class="fd" type="color" style="width:46px;padding:3px" value="'+esc(c.hex||"#18181b")+'" oninput="edUpdProdClr('+i+',\'hex\',this.value)"><input class="fd" value="'+esc(c.name||"")+'" oninput="edUpdProdClr('+i+',\'name\',this.value)"><button class="p2 sm" type="button" onclick="edDelProdClr('+i+')">×</button></div>'}).join("");
}
function renderDraftSvcImgs(){
 var g=$("esImgsGrid");if(!g)return;
 g.innerHTML=draftSvcImgs.map(function(im,i){return '<div class="ed-img-tile"><img src="'+im+'"><button class="ed-img-del" type="button" onclick="edDelSvcImg('+i+')">×</button></div>'}).join("");
}
function renderDraftSvcExtras(){
 var g=$("esExtrasList");if(!g)return;
 g.innerHTML=draftSvcExtras.map(function(ex,i){return '<div class="ed-sub-row"><input class="fd" value="'+esc(ex.name||"")+'" oninput="edUpdSvcEx('+i+',\'name\',this.value)"><input class="fd mono" style="width:110px" type="number" min="0" value="'+(+ex.price||0)+'" oninput="edUpdSvcEx('+i+',\'price\',+this.value||0)"><button class="p2 sm" type="button" onclick="edDelSvcEx('+i+')">×</button></div>'}).join("");
}
function renderDraftBandCards(){
 var g=$("ebCardsList");if(!g)return;
 g.innerHTML=draftBandCards.map(function(c,i){return '<div class="ed-sub-item"><div class="ed-sub-row"><input class="fd" style="width:64px;text-align:center" maxlength="4" value="'+esc(c.emoji||"")+'" oninput="edUpdBandC('+i+',\'emoji\',this.value)"><input class="fd" value="'+esc(c.title||"")+'" oninput="edUpdBandC('+i+',\'title\',this.value)"><button class="p2 sm" type="button" onclick="edDelBandC('+i+')">×</button></div><div class="fg two"><input class="fd" value="'+esc(c.desc||"")+'" oninput="edUpdBandC('+i+',\'desc\',this.value)"><input class="fd mono" value="'+esc(c.priceLabel||"")+'" oninput="edUpdBandC('+i+',\'priceLabel\',this.value)"></div></div>'}).join("");
}

/* Handlers globales */
window.edSignIn=function(ev){
 ev.preventDefault();
 var e=$("edEmail").value.trim(),p=$("edPass").value;
 if($("edLoginErr"))$("edLoginErr").style.display="none";
 if($("edLoginBtn"))$("edLoginBtn").textContent="Entrando...";
 fetch(cfg.url+"/auth/v1/token?grant_type=password",{method:"POST",headers:sbHdr(),body:JSON.stringify({email:e,password:p})})
  .then(function(r){return r.json().then(function(j){if(!r.ok)throw new Error(j.error_description||j.msg||"Credenciales inválidas");return j})})
  .then(function(d){saveSess(d);showApp()})
  .catch(function(err){if($("edLoginErr")){$("edLoginErr").textContent=err.message;$("edLoginErr").style.display="block"}})
  .finally(function(){if($("edLoginBtn"))$("edLoginBtn").textContent="Entrar al editor"});
};
window.edSignOut=function(){saveSess(null);showLogin()};
window.edOpenPublic=function(){window.open("./index.html?t="+Date.now(),"_blank","noopener")};
window.edPublish=function(){edPublish(false)};
window.edToggleMode=function(){
 var next=document.body.getAttribute("data-mode")==="dark"?"light":"dark";
 document.body.setAttribute("data-mode",next);
 if($("edThemeBtn"))$("edThemeBtn").textContent=next==="dark"?"☀️":"🌙";
 if($("metaThemeColor"))$("metaThemeColor").setAttribute("content",next==="dark"?"#0A0A0C":"#F6F6F8");
};
window.edSwitchTab=function(t){
 var ts=document.querySelectorAll(".ed-tab"),ss=document.querySelectorAll(".ed-sec");
 for(var i=0;i<ts.length;i++)ts[i].classList.toggle("on",ts[i].getAttribute("data-t")===t);
 for(var j=0;j<ss.length;j++)ss[j].classList.toggle("on",ss[j].id==="edSec-"+t);
 if(t==="analytics")loadAnalytics();
};
window.edCloseModal=function(id){var m=$(id);if(m)m.classList.remove("on")};
window.edToggleVis=function(id,on){var p=doc.products.filter(function(x){return x.id===id})[0];if(p){p.vis=on;renderProducts();renderServices();schedulePublish()}};
window.edMoveProd=function(id,dir){
 var ix=-1;for(var i=0;i<doc.products.length;i++)if(doc.products[i].id===id){ix=i;break}
 var nx=ix+dir;if(ix<0||nx<0||nx>=doc.products.length)return;
 var tmp=doc.products[ix];doc.products[ix]=doc.products[nx];doc.products[nx]=tmp;
 doc.products.forEach(function(p,k){p.sortOrder=k});
 renderProducts();schedulePublish();
};
window.edOpenProdModal=function(id){
 editProdId=id||null;
 var p=id?doc.products.filter(function(x){return x.id===id})[0]:null;
 if($("edProdMTitle"))$("edProdMTitle").textContent=p?"Editar producto":"Nuevo producto";
 if($("epDelBtn"))$("epDelBtn").style.display=p?"":"none";
 if($("epCatList"))$("epCatList").innerHTML=(doc.cats||[]).map(function(c){return '<option value="'+esc(c)+'">'}).join("");
 if($("epVis"))$("epVis").checked=p?p.vis!==false:true;
 if($("epName"))$("epName").value=p?p.name||"":"";
 if($("epCat"))$("epCat").value=p?p.stockCat||"":"";
 if($("epDesc"))$("epDesc").value=p?p.desc||"":"";
 if($("epMode"))$("epMode").value=p?p.mode||"from":"from";
 if($("epPrice"))$("epPrice").value=p&&+p.price>0?p.price:"";
 if($("epDays"))$("epDays").value=p?p.days||3:3;
 if($("epDep"))$("epDep").value=p?p.dep||50:doc.publicSettings.depPct||50;
 if($("epSizes"))$("epSizes").value=p&&Array.isArray(p.pubSizes)?p.pubSizes.join(", "):"";
 if($("epBadges"))$("epBadges").value=p&&Array.isArray(p.badges)?p.badges.join(", "):"";
 draftProdImgs=p?(Array.isArray(p.imgs)&&p.imgs.length?p.imgs.slice():(p.img?[p.img]:[])):[];
 draftProdColors=p&&Array.isArray(p.pubColors)?JSON.parse(JSON.stringify(p.pubColors)):[];
 renderDraftProdImgs();renderDraftProdClrs();
 $("edProdModal").classList.add("on");
};
window.edUploadProdImgs=function(ev){
 var files=Array.prototype.slice.call(ev.target.files||[]);ev.target.value="";if(!files.length)return;
 toast("Subiendo foto(s)...");
 Promise.all(files.map(function(f){return uploadPublicImage(f,"products")})).then(function(urls){
  draftProdImgs=draftProdImgs.concat(urls);renderDraftProdImgs();toast("Foto(s) lista(s) ✓");
 }).catch(function(e){toast("Error al subir: "+e.message)});
};
window.edDelProdImg=function(i){draftProdImgs.splice(i,1);renderDraftProdImgs()};
window.edAddProdColor=function(){draftProdColors.push({name:"",hex:"#18181b"});renderDraftProdClrs()};
window.edUpdProdClr=function(i,k,v){if(draftProdColors[i])draftProdColors[i][k]=v};
window.edDelProdClr=function(i){draftProdColors.splice(i,1);renderDraftProdClrs()};
window.edSaveProd=function(){
 var nm=($("epName").value||"").trim();if(!nm)return toast("Escribe el nombre del producto");
 var obj={
  id:editProdId||uid(),name:nm,stockCat:($("epCat").value||"").trim(),desc:($("epDesc").value||"").trim(),
  tech:"laser",vis:$("epVis").checked,mode:$("epMode").value,price:Math.max(0,+$("epPrice").value||0),
  days:Math.max(1,+$("epDays").value||3),dep:Math.min(100,Math.max(0,+$("epDep").value||50)),
  img:draftProdImgs[0]||"",imgs:draftProdImgs.slice(),
  pubSizes:($("epSizes").value||"").split(",").map(function(x){return x.trim()}).filter(Boolean),
  badges:($("epBadges").value||"").split(",").map(function(x){return x.trim()}).filter(Boolean),
  pubColors:draftProdColors.filter(function(c){return (c.name||"").trim()})
 };
 if(editProdId){for(var i=0;i<doc.products.length;i++)if(doc.products[i].id===editProdId){obj.sortOrder=doc.products[i].sortOrder;doc.products[i]=obj;break}}
 else{obj.sortOrder=doc.products.length;doc.products.push(obj)}
 edCloseModal("edProdModal");renderProducts();renderHero();schedulePublish();toast("Producto guardado ✓");
};
window.edDeleteProd=function(){
 if(!editProdId)return;doc.products=doc.products.filter(function(x){return x.id!==editProdId});
 edCloseModal("edProdModal");renderProducts();renderHero();schedulePublish();toast("Producto eliminado");
};
window.edOpenSvcModal=function(id){
 editSvcId=id||null;
 var s=id?doc.products.filter(function(x){return x.id===id})[0]:null;
 if($("edSvcMTitle"))$("edSvcMTitle").textContent=s?"Editar servicio":"Nuevo servicio";
 if($("esDelBtn"))$("esDelBtn").style.display=s?"":"none";
 if($("esVis"))$("esVis").checked=s?s.vis!==false:true;
 if($("esName"))$("esName").value=s?s.name||"":"";
 if($("esUnit"))$("esUnit").value=s?s.serviceUnit||"Por evento":"Por evento";
 if($("esDesc"))$("esDesc").value=s?s.desc||"":"";
 if($("esPrice"))$("esPrice").value=s&&+s.price>0?s.price:"";
 if($("esDep"))$("esDep").value=s?s.dep||50:50;
 if($("esShowContract"))$("esShowContract").checked=s?s.showContract!==false:true;
 if($("esContract"))$("esContract").value=(s&&doc.services.contracts[s.id])||"";
 draftSvcImgs=s?(Array.isArray(s.imgs)&&s.imgs.length?s.imgs.slice():(s.img?[s.img]:[])):[];
 draftSvcExtras=s&&Array.isArray(s.serviceExtras)?JSON.parse(JSON.stringify(s.serviceExtras)):[];
 renderDraftSvcImgs();renderDraftSvcExtras();
 $("edSvcModal").classList.add("on");
};
window.edUploadSvcImgs=function(ev){
 var files=Array.prototype.slice.call(ev.target.files||[]);ev.target.value="";if(!files.length)return;
 Promise.all(files.map(function(f){return uploadPublicImage(f,"services")})).then(function(urls){draftSvcImgs=draftSvcImgs.concat(urls);renderDraftSvcImgs();toast("Foto(s) lista(s) ✓")}).catch(function(e){toast("Error: "+e.message)});
};
window.edDelSvcImg=function(i){draftSvcImgs.splice(i,1);renderDraftSvcImgs()};
window.edAddSvcExtra=function(){draftSvcExtras.push({name:"",price:0});renderDraftSvcExtras()};
window.edUpdSvcEx=function(i,k,v){if(draftSvcExtras[i])draftSvcExtras[i][k]=v};
window.edDelSvcEx=function(i){draftSvcExtras.splice(i,1);renderDraftSvcExtras()};
window.edSaveSvc=function(){
 var nm=($("esName").value||"").trim();if(!nm)return toast("Escribe el nombre del servicio");
 var id=editSvcId||uid();
 var obj={id:id,name:nm,serviceUnit:($("esUnit").value||"").trim()||"Por evento",desc:($("esDesc").value||"").trim(),tech:"service",isService:true,vis:$("esVis").checked,mode:(+$("esPrice").value>0)?"from":"quote",price:Math.max(0,+$("esPrice").value||0),dep:Math.min(100,Math.max(0,+$("esDep").value||50)),days:1,img:draftSvcImgs[0]||"",imgs:draftSvcImgs.slice(),serviceExtras:draftSvcExtras.filter(function(e){return (e.name||"").trim()}),showContract:$("esShowContract").checked};
 doc.services.contracts[id]=($("esContract").value||"").trim();
 if(editSvcId){for(var i=0;i<doc.products.length;i++)if(doc.products[i].id===editSvcId){doc.products[i]=obj;break}}
 else doc.products.push(obj);
 edCloseModal("edSvcModal");renderServices();schedulePublish();toast("Servicio guardado ✓");
};
window.edDeleteSvc=function(){
 if(!editSvcId)return;doc.products=doc.products.filter(function(x){return x.id!==editSvcId});delete doc.services.contracts[editSvcId];
 edCloseModal("edSvcModal");renderServices();schedulePublish();toast("Servicio eliminado");
};
window.edOpenBandModal=function(preset){
 editBandId=null;if($("ebDelBtn"))$("ebDelBtn").style.display="none";
 if(preset==="stickers"){
  $("ebOn").checked=true;$("ebEye").value="STICKERS";$("ebBg").value="sky";$("ebTitle").value="Tamaños y acabados.";$("ebDesc").value="Elige el tamaño y acabado ideal para tus diseños.";$("ebCta").value="Cotizar mis stickers";$("ebWa").value="Hola, quiero cotizar stickers personalizados.";
  draftBandCards=[{id:uid(),emoji:"📏",title:"Chico 5 cm",desc:"Ideal para termos y laptops.",priceLabel:"desde $15"},{id:uid(),emoji:"📐",title:"Mediano 10 cm",desc:"Resalta en cajas y vidrio.",priceLabel:"desde $28"},{id:uid(),emoji:"✨",title:"Holográfico",desc:"Brillo tornasol.",priceLabel:"+$10"},{id:uid(),emoji:"💧",title:"Impermeable",desc:"Acabado laminado.",priceLabel:"+$12"}];
 }else{
  $("ebOn").checked=true;$("ebEye").value="";$("ebBg").value="sky";$("ebTitle").value="";$("ebDesc").value="";$("ebCta").value="Cotizar por WhatsApp";$("ebWa").value="Hola, quiero información sobre esta opción.";
  draftBandCards=[{id:uid(),emoji:"✨",title:"",desc:"",priceLabel:""}];
 }
 renderDraftBandCards();$("edBandModal").classList.add("on");
};
window.edEditBand=function(id){
 var b=(doc.publicLook.pubFeatureBands||[]).filter(function(x){return x.id===id})[0];if(!b)return;
 editBandId=id;if($("ebDelBtn"))$("ebDelBtn").style.display="";
 $("ebOn").checked=b.active!==false;$("ebEye").value=b.eyebrow||"";$("ebBg").value=b.bg||"sky";$("ebTitle").value=b.title||"";$("ebDesc").value=b.desc||"";$("ebCta").value=b.ctaText||"";$("ebWa").value=b.ctaWa||"";
 draftBandCards=JSON.parse(JSON.stringify(Array.isArray(b.cards)?b.cards:[]));
 renderDraftBandCards();$("edBandModal").classList.add("on");
};
window.edAddBandCard=function(){draftBandCards.push({id:uid(),emoji:"✨",title:"",desc:"",priceLabel:""});renderDraftBandCards()};
window.edUpdBandC=function(i,k,v){if(draftBandCards[i])draftBandCards[i][k]=v};
window.edDelBandC=function(i){draftBandCards.splice(i,1);renderDraftBandCards()};
window.edSaveBand=function(){
 var t=($("ebTitle").value||"").trim();if(!t)return toast("Escribe un título");
 var obj={id:editBandId||uid(),active:$("ebOn").checked,eyebrow:$("ebEye").value.trim(),bg:$("ebBg").value,title:t,desc:$("ebDesc").value.trim(),ctaText:$("ebCta").value.trim(),ctaWa:$("ebWa").value.trim(),cards:draftBandCards.filter(function(c){return (c.title||"").trim()||(c.desc||"").trim()})};
 var arr=doc.publicLook.pubFeatureBands;
 if(editBandId){for(var i=0;i<arr.length;i++)if(arr[i].id===editBandId){arr[i]=obj;break}}else arr.push(obj);
 edCloseModal("edBandModal");renderBands();schedulePublish();toast("Bloque guardado ✓");
};
window.edDeleteBand=function(){if(!editBandId)return;doc.publicLook.pubFeatureBands=doc.publicLook.pubFeatureBands.filter(function(x){return x.id!==editBandId});edCloseModal("edBandModal");renderBands();schedulePublish()};
window.edToggleBand=function(id,on){var b=doc.publicLook.pubFeatureBands.filter(function(x){return x.id===id})[0];if(b){b.active=on;renderBands();schedulePublish()}};
window.edMoveBand=function(i,d){var arr=doc.publicLook.pubFeatureBands,nx=i+d;if(nx<0||nx>=arr.length)return;var tmp=arr[i];arr[i]=arr[nx];arr[nx]=tmp;renderBands();schedulePublish()};
window.edUploadBannerImg=function(ev){
 var f=ev.target.files&&ev.target.files[0];ev.target.value="";if(!f)return;
 toast("Subiendo foto...");
 uploadPublicImage(f,"banner").then(function(url){doc.portfolio.unshift({id:uid(),title:"Portada",img:url});doc.publicLook.showPortfolio=true;renderHero();schedulePublish();toast("Foto agregada ✓")}).catch(function(e){toast("Error: "+e.message)});
};
window.edDelBannerImg=function(i){doc.portfolio.splice(i,1);renderHero();schedulePublish()};
window.edToggleBannerPick=function(i){
 var c=bannerPickList[i];if(!c)return;
 var ix=-1;for(var k=0;k<doc.portfolio.length;k++)if(doc.portfolio[k].img===c.img){ix=k;break}
 if(ix>=0)doc.portfolio.splice(ix,1);else{doc.portfolio.unshift({id:uid(),title:c.title||"Producto",img:c.img});doc.publicLook.showPortfolio=true}
 renderHero();schedulePublish();
};
window.edSaveHeroFields=function(){
 var lk=doc.publicLook;
 lk.pubKicker=$("edKicker").value.trim();lk.pubMarqueeSpeed=+$("edSpeed").value||26;lk.pubSub=$("edSub").value.trim();
 lk.pubPhraseMode=$("edPhraseMode").value;lk.pubPhrases=$("edPhrases").value;lk.pubTickerMsgs=$("edTicker").value;lk.showPortfolio=$("edShowPort").checked;
 schedulePublish();
};
window.edSaveAnn=function(){
 var act=$("edAnnAct").value;
 doc.publicLook.annBanner={enabled:$("edAnnOn").checked,badge:$("edAnnBadge").value.trim(),action:act,text:$("edAnnTxt").value.trim(),bg:$("edAnnBg").value,color:$("edAnnCol").value,url:act==="url"?$("edAnnTarget").value.trim():"",waMsg:act!=="url"?$("edAnnTarget").value.trim():""};
 schedulePublish();
};
window.edUploadLogo=function(ev){
 var f=ev.target.files&&ev.target.files[0];ev.target.value="";if(!f)return;
 uploadPublicImage(f,"brand").then(function(url){doc.publicSettings.avatar=url;renderStyle();schedulePublish();toast("Logo actualizado ✓")}).catch(function(e){toast("Error: "+e.message)});
};
window.edClearLogo=function(){doc.publicSettings.avatar="";renderStyle();schedulePublish()};
window.edSaveBrand=function(){
 var s=doc.publicSettings;
 s.name=$("edName").value.trim()||"Nothink";s.wa=$("edWa").value.trim();s.depPct=Math.min(100,Math.max(0,+$("edDep").value||50));
 s.days=Math.max(1,+$("edDays").value||7);s.currency=$("edCur").value||"MXN";s.enabledCurrencies=[s.currency];
 doc.publicLook.date=$("edPriceDate").value||new Date().toISOString().slice(0,10);
 doc.publicLook.pubTerms=$("edTerms").value;
 schedulePublish();
};
window.edPriceToday=function(){var t=new Date().toISOString().slice(0,10);$("edPriceDate").value=t;doc.publicLook.date=t;schedulePublish();toast("Actualizado a hoy ✓")};
window.edSaveStyle=function(){
 var lk=doc.publicLook;
 lk.pubMode=$("edPubMode").value;lk.theme=$("edTheme").value;lk.customA=$("edColA").value;lk.customA2=$("edColA2").value;
 lk.surface=$("edSurface").value;lk.shadow=$("edShadow").value;lk.bg=$("edBg").value;lk.particles=$("edParticles").value;
 lk.dep=$("edShowDep").checked;lk.showWaFab=$("edShowWa").checked;
 schedulePublish();
};
window.edSaveMaint=function(){
 doc.publicLook.maint={enabled:$("edMaintOn").checked,title:$("edMaintTitle").value.trim()||"Catálogo en mantenimiento",eta:$("edMaintEta").value.trim(),message:$("edMaintMsg").value.trim(),showWa:$("edMaintWa").checked};
 schedulePublish();
};
window.edAddFaq=function(){doc.publicLook.faqs.push({q:"",a:""});renderFaqs()};
window.edUpdFaq=function(i,k,v){if(doc.publicLook.faqs[i]){doc.publicLook.faqs[i][k]=v;schedulePublish()}};
window.edDelFaq=function(i){doc.publicLook.faqs.splice(i,1);renderFaqs();schedulePublish()};
window.edAddCombo=function(){doc.combos.push({id:uid(),name:"",price:0,desc:"",vis:true});renderCombos()};
window.edUpdCombo=function(i,k,v){if(doc.combos[i]){doc.combos[i][k]=v;schedulePublish()}};
window.edDelCombo=function(i){doc.combos.splice(i,1);renderCombos();schedulePublish()};
window.edAddReview=function(){doc.reviews.push({id:uid(),name:"",rating:5,text:"",status:"Aprobada"});renderRevs()};
window.edUpdRev=function(i,k,v){if(doc.reviews[i]){doc.reviews[i][k]=v;schedulePublish()}};
window.edDelRev=function(i){doc.reviews.splice(i,1);renderRevs();schedulePublish()};
window.edToggleAnRange=function(){anDays=anDays===30?7:30;loadAnalytics()};
window.edCopyShareUrl=function(){
 var u=$("edShareUrlTxt").textContent;
 if(navigator.clipboard)navigator.clipboard.writeText(u).then(function(){toast("Enlace copiado ✓")});
};

/* PWA instalable independiente */
var deferredPwaPrompt=null;
function isEdStandalone(){
 try{return window.matchMedia("(display-mode: standalone)").matches||window.navigator.standalone===true}catch(e){return false}
}
function syncEdPwaButtons(){
 var inst=isEdStandalone();
 if($("edInstallBtn"))$("edInstallBtn").style.display=inst?"none":"";
 if($("edLoginInstallBtn"))$("edLoginInstallBtn").style.display=inst?"none":"";
}
function openEdPwaGuide(){
 var ua=navigator.userAgent||"";
 var isIos=/iPad|iPhone|iPod/i.test(ua)&&!window.MSStream;
 var isAndroid=/Android/i.test(ua);
 var steps=[];
 if(isIos){
  if($("edPwaSub"))$("edPwaSub").textContent="Instalación en iPhone / iPad (Safari)";
  steps=[
   "Abre <b>nothink.cc/editor.html</b> en <b>Safari</b> (si vienes de WhatsApp o Instagram, elige <i>Abrir en Safari</i>).",
   "Toca el botón de <b>Compartir</b> (cuadro con flecha hacia arriba) en la barra inferior.",
   "Elige <b>Agregar a pantalla de inicio</b> → <b>Agregar</b>. Quedará instalada con la insignia <b>CAT</b>."
  ];
 }else if(isAndroid){
  if($("edPwaSub"))$("edPwaSub").textContent="Instalación en Android (Chrome / Samsung Internet)";
  steps=[
   "Abre <b>nothink.cc/editor.html</b> en <b>Chrome</b> o <b>Samsung Internet</b>.",
   "Toca el menú <b>⋮</b> (arriba a la derecha).",
   "Selecciona <b>Instalar aplicación</b> o <b>Agregar a pantalla principal</b> → <b>Instalar</b>."
  ];
 }else{
  if($("edPwaSub"))$("edPwaSub").textContent="Instalación en computadora (Chrome / Edge)";
  steps=[
   "Abre <b>nothink.cc/editor.html</b> en <b>Chrome</b> o <b>Edge</b>.",
   "Haz clic en el ícono de <b>Instalar</b> al final de la barra de direcciones, o en <b>⋮ → Guardar y compartir → Instalar página como app</b>."
  ];
 }
 if($("edPwaSteps"))$("edPwaSteps").innerHTML=steps.map(function(s,i){
  return '<div class="ed-pwa-step"><span class="ed-pwa-num">'+(i+1)+'</span><div>'+s+'</div></div>';
 }).join("");
 if($("edPwaModal"))$("edPwaModal").classList.add("on");
}
window.edTriggerInstall=function(){
 if(isEdStandalone())return toast("Nothink Editor ya está instalado ✓");
 if(!deferredPwaPrompt){openEdPwaGuide();return}
 deferredPwaPrompt.prompt();
 deferredPwaPrompt.userChoice.then(function(c){
  deferredPwaPrompt=null;
  if(c&&c.outcome==="accepted")toast("¡Nothink Editor instalado! ✓");
  syncEdPwaButtons();
 }).catch(function(){openEdPwaGuide()});
};
window.addEventListener("beforeinstallprompt",function(e){
 e.preventDefault();deferredPwaPrompt=e;syncEdPwaButtons();
});
window.addEventListener("appinstalled",function(){
 deferredPwaPrompt=null;syncEdPwaButtons();toast("Nothink Editor instalado ✓");
});
if("serviceWorker" in navigator){
 navigator.serviceWorker.register("./sw.js",{updateViaCache:"none"}).catch(function(){});
}
syncEdPwaButtons();

/* Arranque */
fetch("./cloud-config.json?t="+Date.now(),{cache:"no-store"}).then(function(r){return r.ok?r.json():null}).then(function(c){
 if(c&&c.url&&(c.publishableKey||c.anonKey))cfg={url:String(c.url).replace(/\/+$/,""),publishableKey:String(c.publishableKey||c.anonKey)};
}).catch(function(){}).finally(function(){
 ensureSess().then(function(s){if(s)showApp();else showLogin()});
});
})();
