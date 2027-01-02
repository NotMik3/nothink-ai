/* Nothink Catálogo Público + Editor en vivo v6.4 — 3s en logo para editar · 0 conexión con Taller */
(function(){
"use strict";
var APP_VERSION="v6.4";
var DEFAULT_SB_URL="https://algktlkhcmgwffjfmqwb.supabase.co";
var DEFAULT_SB_KEY="sb_publishable_EqoN7A44IO0ma3BVCRKqog_0zWmUPwA";
var THEMES={
 popcraft:{l:["#F2C230","#F26A4B"],d:["#F2C230","#F26A4B"]},
 midnight:{l:["#2563eb","#60a5fa"],d:["#3b82f6","#60a5fa"]},
 aurora:{l:["#0f6f66","#77c8ba"],d:["#19b89c","#6ef0d2"]},
 graphite:{l:["#24262b","#8a909c"],d:["#d8dde8","#8a93a6"]},
 indigo:{l:["#4b55d9","#9ba4ff"],d:["#8d96ff","#5cd6c8"]},
 ocean:{l:["#0e7490","#5ecae8"],d:["#22b8e6","#7ee8ff"]},
 sunset:{l:["#c1562e","#e8a173"],d:["#f08a54","#f6c58b"]},
 velvet:{l:["#7c3aed","#c09cff"],d:["#b388ff","#f0a6ca"]},
 rose:{l:["#be185d","#f29cb9"],d:["#f06299","#f5b88a"]},
 amber:{l:["#b45309","#eab354"],d:["#eba034","#f7d488"]}
};
var SYMS={MXN:"$",USD:"US$",EUR:"€",CAD:"CA$",COP:"$"};
var pubCfg={url:DEFAULT_SB_URL,publishableKey:DEFAULT_SB_KEY};
var state={
 settings:{name:"Nothink",wa:"",social:"",avatar:"",days:7,depPct:50,currency:"MXN",enabledCurrencies:["MXN"],fxRates:{MXN:1}},
 look:{mode:"light",theme:"popcraft",surface:"solid",shadow:"medium",bg:"dots",bgIntensity:"normal",particles:"none",dep:true,showPodium:true,showPortfolio:true,showWaFab:true,saleMode:"retail",date:new Date().toISOString().slice(0,10)},
 cats:[],products:[],publicStock:[],combos:[],portfolio:[],reviews:[],topClients:[],services:{contracts:{}}
};
var pubSort="featured",pubFavOnly=false,pubFavs=[],pubCompare=[],cart=[],detSelectedExtras={};
var pubCatCarTimer=null,pubCatCarState={},pubCardSlideTimer=null,pubPhraseTimer=null,pubBootDone=false,lastPullTs=0,pullBusy=false;
var logoHoldTimer=null,curContractProd=null,toastTimer=null,viewCur="MXN";
var editMode=false,lastPulseId=null,editorLoading=false;
var deferredPubPrompt=null,pubPwaTimer=null,pubPwaShown=false;

try{pubFavs=JSON.parse(localStorage.getItem("nothink_pub_favs_v1")||"[]")}catch(e){pubFavs=[]}
try{var savedCur=localStorage.getItem("nothink_pub_cur_v1");if(savedCur)viewCur=savedCur}catch(e){}

function $(id){return document.getElementById(id)}
function esc(s){return String(s==null?"":s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}
function cleanCopy(txt){
 return String(txt||"")
  .replace(/atomstack\s*a10\s*pro|atomstack|cricut\s*explore\s*air\s*2|cricut|bambu\s*lab\s*a1|bambu\s*lab|impresora\s*epson|epson/gi,"")
  .replace(/\bt[ée]cnica\b\s*:?/gi,"")
  .replace(/\s{2,}/g," ").replace(/^\s*[·\-–,.:]+\s*|\s*[·\-–,]+\s*$/g,"").trim();
}
function hexToRgb(h){
 var m=String(h||"").replace("#","");
 if(m.length===3)m=m[0]+m[0]+m[1]+m[1]+m[2]+m[2];
 var n=parseInt(m,16);if(isNaN(n))return "242,194,48";
 return ((n>>16)&255)+","+((n>>8)&255)+","+(n&255);
}
function pickFg(h){
 var p=hexToRgb(h).split(",");
 var lum=(+p[0]*0.299 + +p[1]*0.587 + +p[2]*0.114);
 return lum>155?"#16130F":"#FAFAFA";
}
function formatWa(raw){
 var d=String(raw||"").replace(/\D/g,"");
 if(d.length===10)d="52"+d;
 return d;
}
function mx(v){
 var n=+v||0;
 var rate=(state.settings.fxRates&&+state.settings.fxRates[viewCur])||1;
 var conv=viewCur==="MXN"?n:(n/rate);
 var sym=SYMS[viewCur]||"$";
 return sym+Math.round(conv).toLocaleString("es-MX");
}
function toast(msg){
 var el=$("toast");if(!el)return;
 el.textContent=msg;el.classList.add("on");
 if(toastTimer)clearTimeout(toastTimer);
 toastTimer=setTimeout(function(){el.classList.remove("on")},2400);
}
function parseVerNum(v){
 var m=String(v||"").match(/(\d+)\.(\d+)/);
 return m?(+m[1]*1000+(+m[2])):0;
}
function isHosted(){
 return location.protocol.indexOf("http")===0&&!/^(localhost|127\.0\.0\.1|192\.168\.|10\.)/.test(location.hostname);
}
function shareUrl(){
 if(isHosted())return location.origin+"/";
 return location.href.split("?")[0].split("#")[0];
}
function pubHeaders(){
 return {"Content-Type":"application/json","apikey":pubCfg.publishableKey,"Cache-Control":"no-cache, no-store, max-age=0","Pragma":"no-cache"};
}
function getSessionKey(){
 try{
  var k=sessionStorage.getItem("nothink_pub_sid");
  if(!k){k="s_"+Date.now().toString(36)+"_"+Math.random().toString(36).slice(2,8);sessionStorage.setItem("nothink_pub_sid",k)}
  return k;
 }catch(e){return "s_anon"}
}
function trackEvent(eventType,prod){
 try{
  if(!isHosted()||!pubCfg.url||!pubCfg.publishableKey)return;
  fetch(pubCfg.url+"/rest/v1/nothink_catalog_events",{
   method:"POST",
   headers:{"Content-Type":"application/json","apikey":pubCfg.publishableKey,"Prefer":"return=minimal"},
   body:JSON.stringify({
    event_type:String(eventType||"visit"),
    product_id:prod&&prod.id?String(prod.id).slice(0,80):"",
    product_name:prod&&prod.name?String(prod.name).slice(0,160):"",
    session_key:getSessionKey().slice(0,64)
   }),
   keepalive:true
  }).catch(function(){});
 }catch(e){}
}
function trackVisitOnce(){
 try{
  if(sessionStorage.getItem("nothink_pub_visit_sent")==="1")return;
  sessionStorage.setItem("nothink_pub_visit_sent","1");
  trackEvent("visit",null);
 }catch(e){}
}
function monthKicker(){
 var ms=["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"];
 return "Catálogo · "+ms[new Date().getMonth()];
}
function priceInfo(){
 var raw=String(state.look.date||"").slice(0,10);
 var dt=raw?new Date(raw+"T12:00:00"):new Date();
 var days=Math.max(0,Math.floor((Date.now()-dt.getTime())/86400000));
 if(days<=35)return {c:"ok",t:"Precios vigentes",d:dt};
 if(days<=65)return {c:"wn",t:"Próxima revisión",d:dt};
 return {c:"bd",t:"Confirmar precios",d:dt};
}
function applyVisuals(){
 var lk=state.look||{};
 var src=(lk.pubVisual&&lk.pubVisual.useOwn)?lk.pubVisual:lk;
 var mode=null;
 try{mode=localStorage.getItem("nothink_pub_user_mode")}catch(e){}
 if(mode!=="light"&&mode!=="dark")mode=(lk.pubMode==="dark"||lk.pubMode==="light")?lk.pubMode:(lk.mode==="dark"?"dark":"light");
 var theme=src.theme||"popcraft";
 var tDef=THEMES[theme]||THEMES.popcraft;
 var colA=(theme==="custom"&&src.customA)?src.customA:(mode==="dark"?tDef.d[0]:tDef.l[0]);
 var colA2=(theme==="custom"&&src.customA2)?src.customA2:(mode==="dark"?tDef.d[1]:tDef.l[1]);
 var sf=["glass","solid","crystal","outline","soft"].indexOf(lk.surface)>=0?lk.surface:"solid";
 var sh=["none","soft","medium","deep"].indexOf(lk.shadow)>=0?lk.shadow:"medium";
 var bg=src.bg||"dots";
 document.body.setAttribute("data-mode",mode);
 document.body.setAttribute("data-theme",theme);
 document.body.setAttribute("data-surface",sf);
 document.body.setAttribute("data-shadow",sh);
 document.body.setAttribute("data-bg",bg);
 document.body.setAttribute("data-bg-int",src.bgIntensity||"normal");
 document.documentElement.style.setProperty("--a",colA);
 document.documentElement.style.setProperty("--a2",colA2);
 document.documentElement.style.setProperty("--ar",hexToRgb(colA));
 document.documentElement.style.setProperty("--a-fg",pickFg(colA));
 var bgHex=mode==="dark"?"#0A0A0C":"#FFFFFF";
 document.documentElement.style.backgroundColor=bgHex;
 var mt=$("metaThemeColor");if(mt)mt.setAttribute("content",bgHex);
 if($("pubDarkBtn"))$("pubDarkBtn").innerHTML='<span class="nt-em" aria-hidden="true">'+(mode==="dark"?"☀️":"🌙")+"</span>";
 renderParticles(src.particles||"none");
 try{
  localStorage.setItem("nothink_pub_boot_v1",JSON.stringify({v:610,m:mode,t:theme,sf:sf,sh:sh,bg:bg,bgInt:src.bgIntensity||"normal",a:colA,a2:colA2,bgHex:bgHex}));
 }catch(e){}
}
function renderParticles(kind){
 var host=$("par");if(!host)return;
 if(!kind||kind==="none"){host.innerHTML="";return}
 var out=[];
 for(var i=0;i<14;i++){
  var sz=4+((i*3)%6),l=(i*7.3+4)%96,t=(i*13.7+6)%92,d=10+(i%7)*2;
  out.push('<i class="par-dot" style="width:'+sz+'px;height:'+sz+'px;left:'+l+'%;top:'+t+'%;--d:'+d+'s"></i>');
 }
 host.innerHTML=out.join("");
}
function toggleDark(){
 var next=document.body.getAttribute("data-mode")==="dark"?"light":"dark";
 try{localStorage.setItem("nothink_pub_user_mode",next)}catch(e){}
 applyVisuals();
}
function syncCurrencySel(){
 var sel=$("pubCurSel");if(!sel)return;
 var list=Array.isArray(state.settings.enabledCurrencies)&&state.settings.enabledCurrencies.length?state.settings.enabledCurrencies:["MXN"];
 if(list.indexOf(viewCur)<0)viewCur=state.settings.currency||list[0]||"MXN";
 if(list.length<=1){sel.style.display="none";return}
 sel.style.display="";
 sel.innerHTML=list.map(function(c){return '<option value="'+esc(c)+'"'+(c===viewCur?" selected":"")+'>'+esc(c)+"</option>"}).join("");
}
function setPubCurrency(c){
 viewCur=c||"MXN";
 try{localStorage.setItem("nothink_pub_cur_v1",viewCur)}catch(e){}
 renderAll();
}
function allCatalogProducts(){
 return (state.products||[]).filter(function(p){return p&&p.vis!==false});
}
function findProduct(id){
 var list=allCatalogProducts();
 for(var i=0;i<list.length;i++)if(list[i].id===id)return list[i];
 return null;
}
function getMarqueeDur(){
 var v=+(state.look&&state.look.pubMarqueeSpeed)||26;
 return (v===38||v===17)?v:26;
}
function renderHero(){
 var dur=getMarqueeDur()+"s";
 if($("pubHeroStage"))$("pubHeroStage").style.setProperty("--pub-marquee-dur",dur);
 if($("pubMsgMarquee"))$("pubMsgMarquee").style.setProperty("--pub-marquee-dur",dur);
 var rawK=String(state.look.pubKicker||"").trim();
 var effK=(!rawK||rawK==="Catálogo personalizado")?monthKicker():rawK;
 if($("pubHeroKicker"))$("pubHeroKicker").textContent="[ "+effK.toUpperCase()+" ]";
 var defSub="Explora nuestros productos, marca tus favoritos con ♡ o compara opciones lado a lado con ⇄.";
 var rawSub=String(state.look.pubSub||"").trim();
 var customSub=(rawSub&&rawSub!==defSub)?rawSub:"";
 if($("pubHeroSub")){$("pubHeroSub").textContent=customSub;$("pubHeroSub").style.display=customSub?"":"none"}
 renderHeroPhrases();
 var wrap=$("pubPortfolioWrap"),strip=$("pubPortfolioStrip"),stage=$("pubHeroStage");
 var enabled=state.look.showPortfolio!==false;
 var list=Array.isArray(state.portfolio)?state.portfolio.filter(function(it){return it&&it.img}):[];
 var src=(enabled&&list.length)?list:[];
 if(!src.length&&enabled){
  src=allCatalogProducts().filter(function(p){return p.img||(Array.isArray(p.imgs)&&p.imgs[0])}).slice(0,8).map(function(p){return {title:p.name,img:p.img||p.imgs[0]}});
 }
 if(!src.length){
  if(wrap)wrap.style.display="none";
  if(strip)strip.innerHTML="";
  if(stage)stage.classList.remove("has-bg");
 }else{
  var base=[];
  while(base.length<6){
   for(var i=0;i<src.length&&base.length<Math.max(6,src.length);i++)base.push(src[i]);
   if(base.length>=src.length&&base.length>=6)break;
  }
  var loop=base.concat(base);
  if(strip)strip.innerHTML='<div class="pc-hero-bg-track">'+loop.map(function(it){return '<div class="pc-hero-bg-slide"><img src="'+it.img+'" alt="'+esc(it.title||"")+'" decoding="async"></div>'}).join("")+'</div><div class="pc-hero-scrim" aria-hidden="true"></div>';
  if(wrap)wrap.style.display="block";
  if(stage)stage.classList.add("has-bg");
 }
 renderMsgMarquee();
}
function renderHeroPhrases(){
 if(pubPhraseTimer){clearInterval(pubPhraseTimer);pubPhraseTimer=null}
 var el=$("pubHeroPhrase");if(!el)return;
 var custom=String(state.look.pubPhrases||"").split(/\r?\n/).map(function(x){return x.trim()}).filter(Boolean);
 var base=["Detalles personalizados que enamoran","Tu idea, fabricada con precisión","Regalos únicos hechos a tu medida"];
 var mode=state.look.pubPhraseMode||"auto";
 var list=(mode==="custom"&&custom.length)?custom:((mode==="mix"&&custom.length)?custom.concat(base):base);
 var idx=0;
 function paint(txt){
  var ws=String(txt||"").split(/\s+/);
  if(ws.length>2){
   var cut=Math.ceil(ws.length/2);
   el.innerHTML=esc(ws.slice(0,cut).join(" "))+'<span class="pc-sticker-line">'+esc(ws.slice(cut).join(" "))+"</span>";
  }else el.textContent=txt;
 }
 paint(list[0]);
 if(list.length>1){
  pubPhraseTimer=setInterval(function(){if(document.hidden)return;idx=(idx+1)%list.length;paint(list[idx])},4800);
 }
}
function renderMsgMarquee(){
 var tr=$("pubMsgTrack");if(!tr)return;
 var raw=String(state.look.pubTickerMsgs||"").trim();
 var msgs=raw?raw.split(/\r?\n/).map(function(x){return x.trim()}).filter(Boolean):[];
 if(!msgs.length){
  var prods=allCatalogProducts();
  var dayNums=prods.filter(function(p){return !(p.tech==="service"||p.isService)&&+p.days>0}).map(function(p){return Math.round(+p.days)});
  var daysTxt=dayNums.length?(Math.min.apply(null,dayNums)===Math.max.apply(null,dayNums)?Math.min.apply(null,dayNums)+" días":Math.min.apply(null,dayNums)+" a "+Math.max.apply(null,dayNums)+" días"):"Según pieza";
  var depPct=state.settings.depPct||50;
  msgs=[
   state.look.dep!==false?("💳 Anticipo "+depPct+"% al confirmar"):"💳 Pago al entregar",
   "🚀 Entrega estimada: "+daysTxt,
   "🏷️ "+priceInfo().t,
   "✨ Piezas 100% personalizadas a tu medida",
   "🎨 Vista previa digital antes de fabricar",
   "💬 Cotiza directo por WhatsApp"
  ];
 }
 var base=[];
 while(base.length<6){for(var i=0;i<msgs.length;i++)base.push(msgs[i]);if(msgs.length>=6)break}
 tr.innerHTML=base.concat(base).map(function(m){return '<span class="pc-msg-item">'+esc(m)+'</span><span class="pc-msg-sep" aria-hidden="true"></span>'}).join("");
}
function renderAnnBanner(){
 var wrap=$("pubAnnWrap"),bar=$("pubAnnBar"),empty=$("pubEditAnnEmpty");if(!wrap||!bar)return;
 var b=state.look.annBanner||{};
 if(!b.enabled||!String(b.text||"").trim()){
  wrap.style.display="none";
  if(empty)empty.style.display=editMode?"block":"none";
  return;
 }
 if(empty)empty.style.display="none";
 wrap.style.display="block";
 bar.style.background=b.bg||"var(--a)";
 bar.style.color=b.color||pickFg(b.bg||"#F2C230");
 if($("pubAnnBadge")){$("pubAnnBadge").textContent=b.badge||"";$("pubAnnBadge").style.display=b.badge?"inline-flex":"none"}
 if($("pubAnnTxt"))$("pubAnnTxt").textContent=b.text||"";
 if($("pubAnnCta")){
  if(editMode){$("pubAnnCta").textContent="✏️ Editar";$("pubAnnCta").style.display="inline"}
  else{$("pubAnnCta").textContent="WhatsApp →";$("pubAnnCta").style.display=(b.action==="wa"||b.action==="catalog")?"inline":"none"}
 }
}
function onPubAnnClick(){
 if(editMode&&window.__ntEditor){window.__ntEditor.openModal("ann");return}
 var b=state.look.annBanner||{};
 if(b.action==="wa")waCustom(b.waMsg||("Hola, vi el anuncio: "+b.text));
 else if(b.action==="url"&&b.url)window.open(b.url,"_blank","noopener");
 else scrollToPubCatalog();
}
function priceCardHtml(p){
 if(p.mode==="quote"||!(+p.price>0))return '<span class="ppr">A cotizar</span>';
 if(p.mode==="from")return '<span class="ppr-from">Desde</span><span class="ppr-num">'+mx(p.price)+"</span>";
 return '<span class="ppr-num">'+mx(p.price)+"</span>";
}
function ratingSummaryHtml(p){
 var revs=state.reviews||[];
 var pName=String(p.name||"").toLowerCase().trim();
 var matched=revs.filter(function(r){return (r.productId&&r.productId===p.id)||(r.product&&pName&&String(r.product).toLowerCase().indexOf(pName)>=0)});
 var src=matched.length?matched:revs;
 if(!src.length)return '<div class="pp-rating-row"><span class="pp-stars">★★★★★</span><span class="pp-rat-lbl">Disponible bajo pedido</span></div>';
 var avg=src.reduce(function(a,r){return a+(+r.rating||5)},0)/src.length;
 var full=Math.round(avg);
 var stars="★★★★★".slice(0,full)+"☆☆☆☆☆".slice(0,5-full);
 return '<div class="pp-rating-row"><span class="pp-stars">'+stars+'</span><b class="mono">'+avg.toFixed(1).replace(".",",")+'</b><span class="pp-rat-lbl">('+src.length+(src.length===1?" reseña":" reseñas")+")</span></div>";
}
function editorialBullets(p,isSvc){
 var out=[],d=cleanCopy(p.desc||"");
 if(d){
  d.split(/\r?\n|(?<=[.!?])\s+/).map(function(x){return x.trim()}).filter(Boolean).slice(0,2).forEach(function(l){
   out.push(l.length>90?l.slice(0,87).trim()+"...":l);
  });
 }
 if(Array.isArray(p.pubSizes)&&p.pubSizes.length)out.push("Tamaños: "+p.pubSizes.slice(0,4).join(", "));
 if(Array.isArray(p.pubColors)&&p.pubColors.length)out.push("Colores disponibles: "+p.pubColors.length+(p.pubColors.length===1?" tono":" tonos"));
 var dep=(state.look.dep!==false)?("Anticipo "+(+p.dep||state.settings.depPct||50)+"% · "):"";
 out.push(dep+(isSvc?(cleanCopy(p.serviceUnit)||"Por evento"):("Entrega estimada "+(+p.days||3)+(+p.days===1?" día":" días"))));
 return out.slice(0,4);
}
function cardHtml(p){
 var isSvc=(p.tech==="service"||p.isService);
 var isFav=pubFavs.indexOf(p.id)>=0,isCmp=pubCompare.indexOf(p.id)>=0;
 var imgs=(Array.isArray(p.imgs)&&p.imgs.length)?p.imgs.filter(Boolean):(p.img?[p.img]:[]);
 var hasSlides=imgs.length>1;
 var media=hasSlides?imgs.map(function(src,si){return '<img class="pim-slide'+(si===0?" is-on":"")+'" src="'+src+'" alt="'+esc(p.name)+'" loading="lazy" decoding="async">'}).join(""):(imgs[0]?'<img src="'+imgs[0]+'" alt="'+esc(p.name)+'" loading="lazy" decoding="async">':'<span style="font-size:38px;font-weight:800;opacity:.7">'+esc(String(p.name||"N").slice(0,1))+"</span>");
 var bdgs=Array.isArray(p.badges)?p.badges.slice(0,2).map(function(b){return '<span class="fb-tag">'+esc(b)+"</span>"}).join(""):"";
 var bullets=editorialBullets(p,isSvc).map(function(b){return '<li><i class="pp-bdot"></i><span>'+esc(b)+"</span></li>"}).join("");
 return '<article class="pp-editorial" onclick="openDetail(\''+esc(p.id)+'\')">'+
  '<div class="pim'+(hasSlides?" has-slides":"")+'"'+(hasSlides?' data-sidx="0"':"")+'>'+
   (bdgs?'<div class="fb-stack">'+bdgs+"</div>":"")+
   '<div class="pacts">'+
    '<button class="pact" type="button" title="Compartir" onclick="event.stopPropagation();shareProd(\''+esc(p.id)+'\')">🔗</button>'+
    '<button class="pact'+(isFav?" fav-on":"")+'" type="button" title="Favorito" onclick="event.stopPropagation();toggleFav(\''+esc(p.id)+'\')">'+(isFav?"♥":"♡")+"</button>"+
    '<button class="pact'+(isCmp?" cmp-on":"")+'" type="button" title="Comparar" onclick="event.stopPropagation();toggleCompare(\''+esc(p.id)+'\')">⇄</button>'+
   "</div>"+media+
  "</div>"+
  '<div class="pbd"><h3>'+esc(p.name)+"</h3>"+ratingSummaryHtml(p)+'<ul class="pp-bullets">'+bullets+'</ul><div class="pp-ed-price">'+priceCardHtml(p)+'</div>'+
   '<div class="pp-ed-acts"><button class="p1" type="button" onclick="event.stopPropagation();openDetail(\''+esc(p.id)+'\')">'+(isSvc?"Ver servicio":"Ver detalles")+'</button><button class="pp-ed-lnk" type="button" onclick="event.stopPropagation();waQuickProd(\''+esc(p.id)+'\')">Pedir por WhatsApp</button></div>'+
  "</div></article>";
}
function carouselHtml(items,carId){
 if(!items.length)return "";
 if(items.length===1)return '<div class="pg2">'+cardHtml(items[0])+"</div>";
 var total=items.length,cur=Math.min(total-1,Math.max(0,+pubCatCarState[carId]||0));
 pubCatCarState[carId]=cur;
 return '<div class="pc-cat-car" style="--car-idx:'+cur+";--car-last:"+(cur===total-1?1:0)+'" data-car-id="'+esc(carId)+'" data-idx="'+cur+'" data-total="'+total+'" data-paused="0" data-hold-until="0" onmouseenter="setCarHover(this,true)" onmouseleave="setCarHover(this,false)">'+
  '<div class="pc-cat-viewport"><div class="pc-cat-track">'+items.map(function(p,i){return '<div class="pc-cat-slide'+(i===cur?" is-cur":"")+'">'+cardHtml(p)+"</div>"}).join("")+"</div></div>"+
  '<div class="pc-cat-ctrl"><button class="pc-cat-arrow" type="button" onclick="stepCar(this,-1)">‹</button><div class="pc-cat-dots">'+items.map(function(_,i){return '<button class="pc-cat-dot'+(i===cur?" on":"")+'" type="button" onclick="goCar(this,'+i+')"></button>'}).join("")+'</div><span class="pc-cat-cnt mono">'+(cur+1)+" / "+total+'</span><button class="pc-cat-arrow" type="button" onclick="stepCar(this,1)">›</button></div></div>';
}
function applyCarIdx(car,newIdx,manual){
 var total=+car.getAttribute("data-total")||0;if(total<2)return;
 var idx=((+newIdx%total)+total)%total;
 pubCatCarState[car.getAttribute("data-car-id")||""]=idx;
 car.setAttribute("data-idx",String(idx));
 car.style.setProperty("--car-idx",String(idx));
 car.style.setProperty("--car-last",idx===total-1?"1":"0");
 var slides=car.querySelectorAll(".pc-cat-slide"),dots=car.querySelectorAll(".pc-cat-dot");
 for(var i=0;i<slides.length;i++)slides[i].classList.toggle("is-cur",i===idx);
 for(var d=0;d<dots.length;d++)dots[d].classList.toggle("on",d===idx);
 var cnt=car.querySelector(".pc-cat-cnt");if(cnt)cnt.textContent=(idx+1)+" / "+total;
 if(manual)car.setAttribute("data-hold-until",String(Date.now()+8000));
}
function startCarousels(){
 if(pubCatCarTimer){clearInterval(pubCatCarTimer);pubCatCarTimer=null}
 var cars=document.querySelectorAll(".pc-cat-car");
 if(!cars.length)return;
 for(var i=0;i<cars.length;i++)(function(car){
  if(car.getAttribute("data-sb")==="1")return;
  car.setAttribute("data-sb","1");
  var vp=car.querySelector(".pc-cat-viewport");if(!vp)return;
  var sx=0,sy=0,tr=false;
  vp.addEventListener("touchstart",function(e){if(!e.touches||e.touches.length!==1)return;sx=e.touches[0].clientX;sy=e.touches[0].clientY;tr=true;car.setAttribute("data-hold-until",String(Date.now()+8000))},{passive:true});
  vp.addEventListener("touchend",function(e){if(!tr||!e.changedTouches||!e.changedTouches.length)return;tr=false;var dx=e.changedTouches[0].clientX-sx,dy=e.changedTouches[0].clientY-sy;if(Math.abs(dx)>42&&Math.abs(dx)>Math.abs(dy)*1.2)applyCarIdx(car,(+car.getAttribute("data-idx")||0)+(dx<0?1:-1),true)},{passive:true});
 })(cars[i]);
 if(window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;
 pubCatCarTimer=setInterval(function(){
  if(document.hidden)return;
  var list=document.querySelectorAll(".pc-cat-car"),now=Date.now();
  for(var j=0;j<list.length;j++){
   var c=list[j];
   if(c.getAttribute("data-paused")==="1"||now<+(c.getAttribute("data-hold-until")||0))continue;
   applyCarIdx(c,(+c.getAttribute("data-idx")||0)+1,false);
  }
 },5000);
}
function startCardSlideshow(){
 if(pubCardSlideTimer){clearInterval(pubCardSlideTimer);pubCardSlideTimer=null}
 if(!document.querySelector(".pim.has-slides"))return;
 pubCardSlideTimer=setInterval(function(){
  if(document.hidden)return;
  var nodes=document.querySelectorAll(".pim.has-slides");
  for(var i=0;i<nodes.length;i++){
   var slides=nodes[i].querySelectorAll(".pim-slide");
   if(slides.length<2)continue;
   var nxt=((+nodes[i].getAttribute("data-sidx")||0)+1)%slides.length;
   nodes[i].setAttribute("data-sidx",String(nxt));
   for(var s=0;s<slides.length;s++)slides[s].classList.toggle("is-on",s===nxt);
  }
 },5000);
}
function liveItemWrap(p,idx,total,isSvc){
 var off=p.vis===false;
 var editFn=isSvc?"openSvcModal":"openProdModal";
 var moveFn=isSvc?"moveSvc":"moveProd";
 var delFn=isSvc?"delSvc":"delProd";
 return '<div class="ce-live-item'+(off?" ce-is-off":"")+(lastPulseId===p.id?" ce-pulse":"")+'" data-ce-id="'+esc(p.id)+'">'+
  cardHtml(p)+
  '<div class="ce-live-bar">'+
   '<span class="ce-ord-badge">#'+(idx+1)+(off?" · OCULTO":"")+"</span>"+
   '<button class="ce-live-act" type="button" '+(idx===0?"disabled ":"")+'onclick="window.__ntEditor&&window.__ntEditor.'+moveFn+'(\''+esc(p.id)+'\',-1)">↑</button>'+
   '<button class="ce-live-act" type="button" '+(idx===total-1?"disabled ":"")+'onclick="window.__ntEditor&&window.__ntEditor.'+moveFn+'(\''+esc(p.id)+'\',1)">↓</button>'+
   '<button class="ce-live-act pri" type="button" onclick="window.__ntEditor&&window.__ntEditor.'+editFn+'(\''+esc(p.id)+'\')">✏️ Editar</button>'+
   '<button class="ce-live-act" type="button" onclick="window.__ntEditor&&window.__ntEditor.toggleVis(\''+esc(p.id)+'\','+(off?"true":"false")+')">'+(off?"👁️":"🚫")+"</button>"+
   '<button class="ce-live-act del" type="button" onclick="window.__ntEditor&&window.__ntEditor.'+delFn+'(\''+esc(p.id)+'\')">🗑️</button>'+
  "</div></div>";
}
function renderProducts(){
 var q=($("pubSearch")?$("pubSearch").value:"").toLowerCase().trim();
 if($("pubSearchClr"))$("pubSearchClr").style.display=q?"inline":"none";
 var all=editMode?(state.products||[]).filter(Boolean):allCatalogProducts();
 var sortFn=function(a,b){
  if(!editMode){
   if(pubSort==="low")return (a.price||99999)-(b.price||99999);
   if(pubSort==="high")return (b.price||0)-(a.price||0);
   if(pubSort==="fast")return (+a.days||9)-(+b.days||9);
  }
  var oa=typeof a.sortOrder==="number"?a.sortOrder:99999,ob=typeof b.sortOrder==="number"?b.sortOrder:99999;
  return oa-ob;
 };
 var svcBand=$("pubServicesBand"),svcGrid=$("pubServicesGrid"),svcCnt=$("pubServicesCnt");
 if(!editMode&&pubFavOnly){
  if(svcBand)svcBand.style.display="none";
  var favs=all.filter(function(p){return pubFavs.indexOf(p.id)>=0&&(!q||(p.name+" "+(p.desc||"")).toLowerCase().indexOf(q)>=0)}).sort(sortFn);
  $("pubProducts").innerHTML='<div class="pub-sec-grp"><div class="pub-sec-hd"><div><h2>Tus favoritos</h2><p>Productos guardados con ♡</p></div><span class="pub-sec-cnt">'+favs.length+"</span></div>"+(favs.length?carouselHtml(favs,"favs"):'<div class="emp">Aún no tienes favoritos guardados.</div>')+"</div>";
  startCarousels();startCardSlideshow();return;
 }
 var items=all.filter(function(p){return !q||(p.name+" "+(p.desc||"")+" "+(p.stockCat||"")).toLowerCase().indexOf(q)>=0}).sort(sortFn);
 var svcs=items.filter(function(p){return p.tech==="service"||p.isService});
 var prods=items.filter(function(p){return !(p.tech==="service"||p.isService)});
 if(editMode){
  var prodAll=(state.products||[]).filter(function(p){return p&&!(p.tech==="service"||p.isService)});
  var svcAll=(state.products||[]).filter(function(p){return p&&(p.tech==="service"||p.isService)});
  if(!prods.length){
   $("pubProducts").innerHTML='<div class="emp">Aún no tienes productos.<br><br><button class="p1 sm" type="button" onclick="window.__ntEditor&&window.__ntEditor.openProdModal()">+ Crear producto</button></div>';
  }else{
   var eMap={},eOrd=(state.cats||[]).slice(),eUncat=[];
   eOrd.forEach(function(c){eMap[c]=[]});
   prods.forEach(function(p){
    var c=(p.stockCat||"").trim();
    if(c){if(!eMap[c]){eMap[c]=[];eOrd.push(c)}eMap[c].push(p)}else eUncat.push(p);
   });
   var eAct=eOrd.filter(function(c){return eMap[c]&&eMap[c].length});
   var eBlocks=eAct.map(function(c){
    var arr=eMap[c];
    return '<div class="pub-sec-grp"><div class="pub-sec-hd"><div class="pub-sec-hd-t"><span class="pub-sec-dot"></span><h2>'+esc(c)+'</h2><span class="pub-sec-cnt">'+arr.length+'</span></div><button class="ce-live-act pri" type="button" onclick="window.__ntEditor&&window.__ntEditor.openProdModal(null,\''+esc(String(c).replace(/'/g,"\\'"))+'\')">+ Producto</button></div><div class="pg2">'+arr.map(function(p){return liveItemWrap(p,prodAll.indexOf(p),prodAll.length,false)}).join("")+"</div></div>";
   });
   if(eUncat.length)eBlocks.push('<div class="pub-sec-grp"><div class="pg2">'+eUncat.map(function(p){return liveItemWrap(p,prodAll.indexOf(p),prodAll.length,false)}).join("")+"</div></div>");
   $("pubProducts").innerHTML=eBlocks.length?eBlocks.join(""):('<div class="pg2">'+prods.map(function(p){return liveItemWrap(p,prodAll.indexOf(p),prodAll.length,false)}).join("")+"</div>");
  }
  if(svcBand&&svcGrid){
   svcBand.style.display="block";
   if(svcCnt)svcCnt.textContent=svcs.length+(svcs.length===1?" opción":" opciones");
   svcGrid.innerHTML=(svcs.length?'<div class="pg2">'+svcs.map(function(s){return liveItemWrap(s,svcAll.indexOf(s),svcAll.length,true)}).join("")+"</div>":'<div class="emp">Aún no tienes servicios.</div>')+'<div style="text-align:center;margin-top:16px"><button class="p1 sm" type="button" onclick="window.__ntEditor&&window.__ntEditor.openSvcModal()">+ Nuevo servicio</button></div>';
  }
  return;
 }
 if(!prods.length){
  $("pubProducts").innerHTML=svcs.length?"":'<div class="emp">Aún no hay productos publicados aquí.</div>';
 }else{
  var map={},order=(state.cats||[]).slice(),uncat=[];
  order.forEach(function(c){map[c]=[]});
  prods.forEach(function(p){
   var c=(p.stockCat||"").trim();
   if(c){if(!map[c]){map[c]=[];order.push(c)}map[c].push(p)}else uncat.push(p);
  });
  var active=order.filter(function(c){return map[c]&&map[c].length});
  if(!active.length){
   $("pubProducts").innerHTML=carouselHtml(prods,"all");
  }else{
   var out=active.map(function(c){
    var arr=map[c];
    return '<div class="pub-sec-grp"><div class="pub-sec-hd"><div class="pub-sec-hd-t"><span class="pub-sec-dot"></span><h2>'+esc(c)+'</h2></div><span class="pub-sec-cnt">'+arr.length+(arr.length===1?" opción":" opciones")+"</span></div>"+carouselHtml(arr,"cat_"+c.toLowerCase())+"</div>";
   });
   if(uncat.length)out.push('<div class="pub-sec-grp">'+carouselHtml(uncat,"uncat")+"</div>");
   $("pubProducts").innerHTML=out.join("");
  }
 }
 if(svcBand&&svcGrid){
  if(svcs.length){
   svcBand.style.display="block";
   if(svcCnt)svcCnt.textContent=svcs.length+(svcs.length===1?" opción":" opciones");
   svcGrid.innerHTML=carouselHtml(svcs,"services");
  }else{svcBand.style.display="none";svcGrid.innerHTML=""}
 }
 startCarousels();startCardSlideshow();
}
function renderFeatureBands(){
 var wrap=$("pubFeatureBandsWrap");if(!wrap)return;
 var all=Array.isArray(state.look.pubFeatureBands)?state.look.pubFeatureBands:[];
 var list=editMode?all:all.filter(function(b){return b&&b.active!==false});
 var html=list.map(function(b,i){
  var tint=["sky","cream","mint","rose","lav","yellow"].indexOf(b.bg)>=0?b.bg:"sky";
  var off=b.active===false;
  var cards=(Array.isArray(b.cards)?b.cards:[]).map(function(c){
   return '<button class="pc-fband-card" type="button" onclick="'+(editMode?('window.__ntEditor&&window.__ntEditor.editBand(\''+esc(b.id)+'\')'):('waBand(\''+esc(b.id)+'\',\''+esc(String(c.title||"").replace(/'/g,"\\'"))+'\')'))+'">'+
    (c.emoji?'<span class="pc-fband-ico">'+esc(c.emoji)+"</span>":"")+
    '<strong class="pc-fband-ctitle">'+esc(c.title||"")+"</strong>"+
    (c.desc?'<span class="pc-fband-cdesc">'+esc(c.desc)+"</span>":"")+
    (c.priceLabel?'<span class="pc-fband-cprice mono">'+esc(c.priceLabel)+"</span>":"")+"</button>";
  }).join("");
  var bar=editMode?('<div class="ce-band-bar"><span class="ce-ord-badge">BLOQUE #'+(i+1)+(off?" · OCULTO":"")+'</span><button class="ce-live-act" type="button" '+(i===0?"disabled ":"")+'onclick="window.__ntEditor&&window.__ntEditor.moveBand('+i+',-1)">↑</button><button class="ce-live-act" type="button" '+(i===list.length-1?"disabled ":"")+'onclick="window.__ntEditor&&window.__ntEditor.moveBand('+i+',1)">↓</button><button class="ce-live-act pri" type="button" onclick="window.__ntEditor&&window.__ntEditor.editBand(\''+esc(b.id)+'\')">✏️ Editar</button><button class="ce-live-act" type="button" onclick="window.__ntEditor&&window.__ntEditor.toggleBand(\''+esc(b.id)+'\','+(off?"true":"false")+')">'+(off?"👁️":"🚫")+'</button><button class="ce-live-act del" type="button" onclick="window.__ntEditor&&window.__ntEditor.delBand(\''+esc(b.id)+'\')">🗑️</button></div>'):"";
  return '<section class="pc-fband pc-fband--'+tint+(off?" ce-is-off":"")+(lastPulseId===b.id?" ce-pulse":"")+'">'+bar+'<div class="pc-fband-in"><div class="pc-fband-copy">'+
   (b.eyebrow?'<div class="pc-eyebrow">[ '+esc(String(b.eyebrow).toUpperCase())+" ]</div>":"")+
   "<h2>"+esc(b.title||"")+"</h2>"+(b.desc?"<p>"+esc(b.desc)+"</p>":"")+
   (b.ctaText?'<button class="p1" type="button" onclick="'+(editMode?('window.__ntEditor&&window.__ntEditor.editBand(\''+esc(b.id)+'\')'):('waBand(\''+esc(b.id)+'\',\'\')'))+'">'+esc(b.ctaText)+"</button>":"")+
   '</div><div class="pc-fband-cards">'+cards+"</div></div></section>";
 }).join("");
 if(editMode){
  html+='<div class="ce-bands-add-strip"><button class="p2 sm" type="button" onclick="window.__ntEditor&&window.__ntEditor.openBandModal(\'stickers\')">✨ Plantilla Stickers</button><button class="p1 sm" type="button" onclick="window.__ntEditor&&window.__ntEditor.openBandModal(\'blank\')">+ Nuevo bloque destacado</button></div>';
 }
 wrap.innerHTML=html;
}
function renderCombos(){
 var wrap=$("pubCombosWrap"),grid=$("pubCombosGrid");if(!wrap||!grid)return;
 var list=(state.combos||[]).filter(function(cb){return cb&&cb.vis!==false});
 wrap.style.display=(list.length||editMode)?"block":"none";
 var editBtn=editMode?'<div style="text-align:center;margin-top:12px"><button class="ce-live-act pri" type="button" onclick="window.__ntEditor&&window.__ntEditor.openModal(\'extras\')">✏️ Editar combos</button></div>':"";
 grid.innerHTML=(list.length?list.map(function(cb){
  return '<div class="combo-card"><h3>'+esc(cb.name)+'</h3><p class="dd">'+esc(cb.desc||"")+'</p><div style="font-family:\'JetBrains Mono\',monospace;font-size:20px;font-weight:800;color:var(--pc-gold);margin-bottom:12px">'+mx(cb.price||0)+'</div><button class="p1 sm" type="button" onclick="waCustom(\'Hola, me interesa el combo: '+esc(String(cb.name||"").replace(/'/g,"\\'"))+'\')">Pedir por WhatsApp</button></div>';
 }).join(""):'<div class="emp">Sin combos aún.</div>')+editBtn;
}
function renderFaqs(){
 var wrap=$("pubFaqWrap"),box=$("pubFaqList");if(!wrap||!box)return;
 var list=Array.isArray(state.look.faqs)?state.look.faqs:[];
 wrap.style.display=(list.length||editMode)?"block":"none";
 var editBtn=editMode?'<div style="text-align:center;margin-top:10px"><button class="ce-live-act pri" type="button" onclick="window.__ntEditor&&window.__ntEditor.openModal(\'extras\')">✏️ Editar preguntas</button></div>':"";
 box.innerHTML=(list.length?list.map(function(f){return '<details class="faq-item"><summary>'+esc(f.q||"")+"</summary><p>"+esc(f.a||"")+"</p></details>"}).join(""):'<div class="emp">Sin preguntas frecuentes aún.</div>')+editBtn;
}
function renderPodium(){
 var wrap=$("pubPodiumWrap"),grid=$("pubPodiumGrid");if(!wrap||!grid)return;
 var list=(state.look.showPodium!==false&&Array.isArray(state.topClients))?state.topClients.slice(0,3):[];
 wrap.style.display=list.length?"block":"none";
 if($("pubPodSub"))$("pubPodSub").textContent=state.look.podiumBenefit||"";
 grid.innerHTML=list.map(function(c,i){return '<div class="pod-card"><b>'+(["🥇","🥈","🥉"][i]||"")+" "+esc(c.name)+'</b><div class="dd">'+(+c.orders||0)+" pedidos</div></div>"}).join("");
}
function renderReviews(){
 var wrap=$("pubReviewsWrap"),grid=$("pubReviewsGrid");if(!wrap||!grid)return;
 var list=Array.isArray(state.reviews)?state.reviews:[];
 wrap.style.display=(list.length||editMode)?"block":"none";
 var editBtn=editMode?'<div style="text-align:center;margin-top:12px;grid-column:1/-1"><button class="ce-live-act pri" type="button" onclick="window.__ntEditor&&window.__ntEditor.openModal(\'extras\')">✏️ Editar reseñas</button></div>':"";
 grid.innerHTML=(list.length?list.map(function(r){return '<div class="rev-card"><div class="pp-stars">'+"★★★★★".slice(0,Math.round(+r.rating||5))+'</div><p style="margin:8px 0">"'+esc(r.text||r.comment||"")+'"</p><b>'+esc(r.name||"Cliente")+"</b></div>"}).join(""):'<div class="emp">Sin reseñas aún.</div>')+editBtn;
}
function renderMaint(){
 var m=(state.look&&state.look.maint)||{};
 var on=!!m.enabled;
 if($("pubEditMaintNotice"))$("pubEditMaintNotice").style.display=(editMode&&on)?"flex":"none";
 if(editMode){
  if($("pubMaintScreen"))$("pubMaintScreen").style.display="none";
  if($("pubMainStage"))$("pubMainStage").style.display="block";
  return;
 }
 if($("pubMaintScreen"))$("pubMaintScreen").style.display=on?"flex":"none";
 if($("pubMainStage"))$("pubMainStage").style.display=on?"none":"block";
 if($("pubFabDock"))$("pubFabDock").style.display=on?"none":"";
 if(on){
  if($("pubMaintTitle"))$("pubMaintTitle").textContent=m.title||"Catálogo en mantenimiento";
  if($("pubMaintMsg"))$("pubMaintMsg").textContent=m.message||"Estamos actualizando nuestros productos y precios.";
  if($("pubMaintEtaWrap"))$("pubMaintEtaWrap").style.display=m.eta?"inline-flex":"none";
  if($("pubMaintEtaVal"))$("pubMaintEtaVal").textContent=m.eta||"";
  if($("pubMaintWaBtn"))$("pubMaintWaBtn").style.display=(m.showWa!==false&&state.settings.wa)?"inline-flex":"none";
 }
}
function renderHeaderFooter(){
 var brand=state.settings.name||"Nothink";
 if($("pubBrand"))$("pubBrand").innerHTML=esc(brand)+" <span>|</span> Catálogo";
 if($("pubAvatar"))$("pubAvatar").innerHTML=state.settings.avatar?'<img src="'+state.settings.avatar+'" alt="'+esc(brand)+'">':esc(brand.slice(0,1).toUpperCase());
 var revs=state.reviews||[];
 var avg=revs.length?(revs.reduce(function(a,r){return a+(+r.rating||5)},0)/revs.length).toFixed(1):"5.0";
 if($("pubRating"))$("pubRating").innerHTML="★ "+avg+" <span>("+revs.length+(revs.length===1?" opinión":" opiniones")+")</span>";
 var p=priceInfo();
 var dtStr=p.d.toLocaleDateString("es-MX",{day:"2-digit",month:"long",year:"numeric"});
 var promo=String(state.look.pubPromo||"").trim();
 if($("pubPromoWrap"))$("pubPromoWrap").style.display=promo?"block":"none";
 if($("pubPromoTxt"))$("pubPromoTxt").textContent=promo;
 var ban=$("pubBanner");
 if(ban){if(p.c==="ok"){ban.classList.remove("on");ban.textContent=""}else{ban.classList.add("on");ban.textContent="Confirma el precio final por WhatsApp antes de realizar tu pedido."}}
 if($("pubFooterMain"))$("pubFooterMain").innerHTML='<div class="pc-foot-h1">No solo personalizamos objetos.</div><div class="pc-foot-h1 pc-foot-grad">Hacemos tus ideas realidad.</div><div class="pc-foot-tag mono">DISEÑO · PRECISIÓN · DETALLE</div><p class="pc-foot-sub"><b>'+esc(brand)+"</b> · Pedidos y atención personalizada por WhatsApp.</p>";
 if($("pubFooterMeta"))$("pubFooterMeta").innerHTML='<span>Actualizado el <b class="mono">'+esc(dtStr)+'</b></span><span class="bg '+p.c+'">'+esc(p.t)+'</span><span>·</span><button type="button" onclick="'+(editMode?"window.__ntEditor&&window.__ntEditor.openModal('terms')":"openPubTermsModal()")+'">'+(editMode?"✏️ Términos y precios":"Términos y condiciones")+"</button>";
 if($("pubFooterBottom"))$("pubFooterBottom").textContent=brand+" · Catálogo oficial";
 if($("pubWaFab"))$("pubWaFab").classList.toggle("on",state.look.showWaFab!==false&&!!state.settings.wa&&!(state.look.maint&&state.look.maint.enabled));
 var validFavs=pubFavs.filter(function(id){return !!findProduct(id)});
 if($("pubFavCnt")){$("pubFavCnt").textContent=validFavs.length;$("pubFavCnt").classList.toggle("on",validFavs.length>0)}
 if($("pubFavBtn"))$("pubFavBtn").classList.toggle("fav-act",pubFavOnly);
 syncCurrencySel();
 updateCartBadges();
 updateCmpBar();
}
function renderAll(){
 applyVisuals();
 renderHeaderFooter();
 renderMaint();
 renderHero();
 renderAnnBanner();
 renderProducts();
 renderFeatureBands();
 renderCombos();
 renderFaqs();
 renderPodium();
 renderReviews();
}
function liftCurtain(){
 if(pubBootDone)return;pubBootDone=true;
 document.body.classList.add("boot-ready");
 setTimeout(function(){document.body.classList.add("boot-gone");schedulePubPwaPill()},260);
}
function applyPayload(data){
 if(!data||data.schema!=="nothink_public_v1")return false;
 if(data.appVersion&&parseVerNum(data.appVersion)>parseVerNum(APP_VERSION)){
  try{
   if(sessionStorage.getItem("nt_ver_reloaded")!==data.appVersion){
    sessionStorage.setItem("nt_ver_reloaded",data.appVersion);
    if("serviceWorker" in navigator)navigator.serviceWorker.getRegistration().then(function(r){if(r)r.update()}).catch(function(){});
    setTimeout(function(){location.reload()},120);return true;
   }
  }catch(e){}
 }
 if(data.publicSettings)state.settings=Object.assign({},state.settings,data.publicSettings);
 if(data.publicLook)state.look=Object.assign({},state.look,data.publicLook);
 if(Array.isArray(data.cats))state.cats=data.cats;
 if(Array.isArray(data.products))state.products=data.products;
 if(Array.isArray(data.publicStock))state.publicStock=data.publicStock;
 if(Array.isArray(data.combos))state.combos=data.combos;
 if(Array.isArray(data.portfolio))state.portfolio=data.portfolio;
 if(Array.isArray(data.reviews))state.reviews=data.reviews;
 if(Array.isArray(data.topClients))state.topClients=data.topClients;
 if(data.services)state.services=data.services;
 renderAll();
 requestAnimationFrame(function(){requestAnimationFrame(liftCurtain)});
 var deep=(new URLSearchParams(location.search)).get("p");
 if(deep&&!window._ntDeepDone){window._ntDeepDone=true;setTimeout(function(){openDetail(deep)},80)}
 return true;
}
function fetchPublic(force){
 if(pullBusy||editMode)return Promise.resolve(false);
 var now=Date.now();if(!force&&now-lastPullTs<3000)return Promise.resolve(false);
 pullBusy=true;lastPullTs=now;
 return fetch(pubCfg.url+"/rest/v1/nothink_public_catalog?id=eq.main&select=payload,updated_at&_t="+Date.now(),{headers:pubHeaders(),cache:"no-store"})
  .then(function(r){if(!r.ok)throw new Error("HTTP "+r.status);return r.json()})
  .then(function(rows){return rows&&rows[0]&&rows[0].payload?rows[0].payload:null})
  .then(function(pl){if(pl)return applyPayload(pl);throw new Error("empty")})
  .catch(function(){
   return fetch("./catalogo.json?t="+Date.now(),{cache:"no-store"}).then(function(r){return r.ok?r.json():null}).then(function(d){if(d)return applyPayload(d);return false}).catch(function(){return false});
  })
  .finally(function(){pullBusy=false;liftCurtain()});
}
function openDrawer(id){closeDrawers();var d=$(id);if(d){d.classList.add("on");document.body.classList.add("dro")}}
function closeDrawers(){var ds=document.querySelectorAll(".dr");for(var i=0;i<ds.length;i++)ds[i].classList.remove("on");document.body.classList.remove("dro")}
function openDetail(id){
 var p=findProduct(id);if(!p)return;
 detSelectedExtras={};
 var isSvc=(p.tech==="service"||p.isService);
 var imgs=(Array.isArray(p.imgs)&&p.imgs.length)?p.imgs:(p.img?[p.img]:[]);
 var media=imgs.length>1?('<div class="gal-wrap"><div class="gal-track" id="detGalTrack" onscroll="onGalScroll()">'+imgs.map(function(s){return '<div class="gal-slide"><img src="'+s+'" alt="'+esc(p.name)+'"></div>'}).join("")+'</div><button class="gal-nav prev" type="button" onclick="galStep(-1)">‹</button><button class="gal-nav next" type="button" onclick="galStep(1)">›</button><div class="gal-dots" id="detGalDots">'+imgs.map(function(_,i){return '<button class="gal-dot'+(i===0?" on":"")+'" type="button" onclick="galGo('+i+')"></button>'}).join("")+"</div></div>"):('<div class="dim">'+(imgs[0]?'<img src="'+imgs[0]+'" alt="'+esc(p.name)+'">':'<span style="font-size:40px;font-weight:800">'+esc(p.name.slice(0,1))+"</span>")+"</div>");
 var colors=(!isSvc&&Array.isArray(p.pubColors))?p.pubColors:[];
 var sizes=(!isSvc&&Array.isArray(p.pubSizes))?p.pubSizes:[];
 var svcEx=(isSvc&&Array.isArray(p.serviceExtras))?p.serviceExtras:[];
 var clrHtml=colors.length?('<div class="ds"><div class="pub-clr-hd"><label class="lb" style="margin:0">Colores disponibles</label><span class="pub-clr-sel" id="dColorLbl">'+esc(colors[0].name)+'</span></div><div class="pub-clr-row" id="dColorDots">'+colors.map(function(c,i){return '<button type="button" class="pub-clr-dot'+(i===0?" on":"")+'" title="'+esc(c.name)+'" style="background:'+esc(c.hex)+'" onclick="pickClr('+i+',\''+esc(String(c.name).replace(/'/g,"\\'"))+'\')"></button>'}).join("")+'</div><input type="hidden" id="dVar" value="'+esc(colors[0].name)+'"></div>'):"";
 var szHtml=sizes.length?('<div class="ds"><label class="lb">Tamaños disponibles</label><div class="det-size-row" id="dSizePills">'+sizes.map(function(sz,i){return '<button type="button" class="det-size-pill'+(i===0?" on":"")+'" onclick="pickSz('+i+',\''+esc(String(sz).replace(/'/g,"\\'"))+'\')">'+esc(sz)+"</button>"}).join("")+'</div><input type="hidden" id="dSize" value="'+esc(sizes[0])+'"></div>'):"";
 var exHtml=svcEx.length?('<div class="ds"><label class="lb">Servicios adicionales (opcionales)</label><div class="det-ex-list">'+svcEx.map(function(ex,i){return '<button type="button" class="det-ex-item" data-sex="'+i+'" onclick="toggleSvcEx(\''+esc(p.id)+'\','+i+')"><span class="det-ex-l"><span class="det-ex-chk"></span><span>'+esc(ex.name)+'</span></span><span class="mono">'+(+ex.price>0?"+"+mx(ex.price):"Cotizar")+"</span></button>"}).join("")+"</div></div>"):"";
 var dep=p.mode==="quote"?((+p.dep||state.settings.depPct||50)+"% del total"):mx((+p.price||0)*(+p.dep||state.settings.depPct||50)/100);
 $("detBody").innerHTML="<h2>"+esc(p.name)+"</h2>"+(p.stockCat?'<p class="dd">'+esc(p.stockCat)+"</p>":"")+media+
  '<div class="ds">'+(cleanCopy(p.desc)?'<p style="margin:0 0 10px;color:var(--pc-muted);line-height:1.55">'+esc(cleanCopy(p.desc))+"</p>":"")+
  '<div class="drw"><span>'+(isSvc?"Total estimado":"Precio")+'</span><b id="dPriceVal" class="mono">'+(+p.price>0?mx(p.price):"A cotizar")+"</b></div>"+
  '<div class="drw"><span>'+(isSvc?"Modalidad":"Entrega estimada")+"</span><b>"+(isSvc?esc(p.serviceUnit||"Por evento"):((+p.days||3)+" días hábiles"))+"</b></div>"+
  (state.look.dep!==false?'<div class="drw" style="border:0"><span>Anticipo</span><b id="dDepVal" class="mono">'+dep+"</b></div>":"")+"</div>"+
  clrHtml+szHtml+exHtml+
  '<div class="ds fg"><div class="fg two"><div><label class="lb">Cantidad</label><input id="dQty" class="fd" type="number" min="1" value="1"></div><div><label class="lb">Tu nombre</label><input id="dName" class="fd"></div></div><div><label class="lb">Notas de personalización</label><textarea id="dNotes" class="fd" style="min-height:66px"></textarea></div></div>'+
  '<div class="fg" style="gap:9px">'+(isSvc&&p.showContract!==false?'<button class="p2" style="width:100%" type="button" onclick="openPubContractView(\''+esc(p.id)+'\')">📄 Ver contrato</button>':"")+
  '<button class="p1" style="width:100%" type="button" onclick="addToCart(\''+esc(p.id)+'\')">+ Agregar a tu pedido</button>'+
  '<button class="wa" type="button" onclick="sendProdWa(\''+esc(p.id)+'\')">Solicitar directo por WhatsApp</button>'+
  '<button class="p2" style="width:100%" type="button" onclick="shareProd(\''+esc(p.id)+'\')">↗ Compartir enlace</button></div>';
 openDrawer("detDrawer");
 trackEvent("view_product",p);
}
function selectedExtras(p){
 var ex=Array.isArray(p.serviceExtras)?p.serviceExtras:[];
 return ex.filter(function(_,i){return !!detSelectedExtras[i]});
}
function updateCartBadges(){
 var q=cart.reduce(function(a,it){return a+it.qty},0);
 if($("cartCount"))$("cartCount").textContent=q;
 if($("cartFabCount"))$("cartFabCount").textContent=q;
 if($("cartFab"))$("cartFab").classList.toggle("has",q>0);
}
function updateCmpBar(){
 var bar=$("cmpBar");if(!bar)return;
 bar.classList.toggle("on",pubCompare.length>0);
 if($("cmpBarTxt"))$("cmpBarTxt").textContent=pubCompare.length+" para comparar";
 if($("pubFabDock"))$("pubFabDock").classList.toggle("cmp-up",pubCompare.length>0);
}
function waCustom(msg){
 var wa=formatWa(state.settings.wa);if(!wa)return toast("WhatsApp no disponible por el momento");
 trackEvent("wa_click",null);
 window.open("https://wa.me/"+wa+"?text="+encodeURIComponent(msg),"_blank");
}
function copyText(t,okMsg){
 if(navigator.clipboard&&navigator.clipboard.writeText){
  navigator.clipboard.writeText(t).then(function(){toast(okMsg||"Copiado ✓")},function(){toast(t)});
 }else{
  var ta=document.createElement("textarea");ta.value=t;document.body.appendChild(ta);ta.select();
  try{document.execCommand("copy");toast(okMsg||"Copiado ✓")}catch(e){toast(t)}
  document.body.removeChild(ta);
 }
}
function openLiveEditor(){
 if(window.__ntEditor){window.__ntEditor.enter();return}
 if(editorLoading)return;
 editorLoading=true;
 toast("Abriendo editor en vivo...");
 if(!document.getElementById("ceStylesLink")){
  var lnk=document.createElement("link");
  lnk.id="ceStylesLink";lnk.rel="stylesheet";lnk.href="./catalog-editor.css?v=6.4";
  document.head.appendChild(lnk);
 }
 var sc=document.createElement("script");
 sc.src="./catalog-editor.js?v=6.4";
 sc.onload=function(){editorLoading=false;if(window.__ntEditor)window.__ntEditor.enter()};
 sc.onerror=function(){editorLoading=false;toast("No se pudo cargar el editor")};
 document.body.appendChild(sc);
}
function isPubStandalone(){
 try{return window.matchMedia("(display-mode: standalone)").matches||window.navigator.standalone===true}catch(e){return false}
}
function hidePubPwaPill(){
 if(pubPwaTimer){clearTimeout(pubPwaTimer);pubPwaTimer=null}
 var el=$("pubPwaPill");if(el)el.classList.remove("on");
}
function startPubPwaAutoHide(ms){
 if(pubPwaTimer){clearTimeout(pubPwaTimer);pubPwaTimer=null}
 pubPwaTimer=setTimeout(function(){hidePubPwaPill()},ms||5000);
}
function schedulePubPwaPill(){
 if(pubPwaShown||editMode||isPubStandalone())return;
 pubPwaShown=true;
 var el=$("pubPwaPill");if(!el)return;
 el.classList.add("on");
 startPubPwaAutoHide(5000);
}
function openPubPwaGuide(){
 var ua=navigator.userAgent||"";
 var isIos=/iPad|iPhone|iPod/i.test(ua)&&!window.MSStream;
 var isAndroid=/Android/i.test(ua);
 var steps=[];
 if(isIos){
  if($("pubPwaSub"))$("pubPwaSub").textContent="Instalación en iPhone / iPad (Safari)";
  steps=[
   "Abre <b>nothink.cc</b> en <b>Safari</b> (si vienes de WhatsApp o Instagram, elige <i>Abrir en Safari</i>).",
   "Toca <b>Compartir</b> (cuadro con flecha hacia arriba) en la barra inferior.",
   "Elige <b>Agregar a pantalla de inicio</b> → <b>Agregar</b>."
  ];
 }else if(isAndroid){
  if($("pubPwaSub"))$("pubPwaSub").textContent="Instalación en Android (Chrome / Samsung Internet)";
  steps=[
   "Abre <b>nothink.cc</b> en <b>Chrome</b> o <b>Samsung Internet</b>.",
   "Toca el menú <b>⋮</b> (arriba a la derecha).",
   "Selecciona <b>Instalar aplicación</b> o <b>Agregar a pantalla principal</b>."
  ];
 }else{
  if($("pubPwaSub"))$("pubPwaSub").textContent="Instalación en computadora (Chrome / Edge)";
  steps=[
   "Abre <b>nothink.cc</b> en <b>Chrome</b> o <b>Edge</b>.",
   "Haz clic en el ícono de <b>Instalar</b> al final de la barra de direcciones."
  ];
 }
 if($("pubPwaSteps"))$("pubPwaSteps").innerHTML=steps.map(function(s,i){
  return '<div class="pub-pwa-step"><span class="pub-pwa-num">'+(i+1)+'</span><div>'+s+"</div></div>";
 }).join("");
 if($("pubPwaModal"))$("pubPwaModal").classList.add("on");
}
function closePubPwaModal(){if($("pubPwaModal"))$("pubPwaModal").classList.remove("on")}
function triggerPubInstall(){
 hidePubPwaPill();
 if(isPubStandalone())return toast("El catálogo ya está instalado ✓");
 if(!deferredPubPrompt){openPubPwaGuide();return}
 deferredPubPrompt.prompt();
 deferredPubPrompt.userChoice.then(function(c){
  deferredPubPrompt=null;
  if(c&&c.outcome==="accepted")toast("¡Catálogo instalado! ✓");
 }).catch(function(){openPubPwaGuide()});
}
var pwaPillEl=$("pubPwaPill");
if(pwaPillEl){
 pwaPillEl.addEventListener("pointerenter",function(){if(pubPwaTimer){clearTimeout(pubPwaTimer);pubPwaTimer=null}});
 pwaPillEl.addEventListener("pointerleave",function(){if(pwaPillEl.classList.contains("on"))startPubPwaAutoHide(3000)});
 pwaPillEl.addEventListener("touchstart",function(){if(pubPwaTimer){clearTimeout(pubPwaTimer);pubPwaTimer=null}},{passive:true});
}
window.addEventListener("beforeinstallprompt",function(e){e.preventDefault();deferredPubPrompt=e});
window.addEventListener("appinstalled",function(){deferredPubPrompt=null;hidePubPwaPill();toast("Catálogo instalado ✓")});

window.__ntPub={
 getState:function(){return {cfg:pubCfg,state:state,APP_VERSION:APP_VERSION}},
 isEditing:function(){return editMode},
 setEditMode:function(on){
  editMode=!!on;
  document.body.classList.toggle("is-editing",editMode);
  if(editMode){hidePubPwaPill();if(pubCatCarTimer){clearInterval(pubCatCarTimer);pubCatCarTimer=null}}
  renderAll();
 },
 renderAll:renderAll,
 pulseItem:function(id){lastPulseId=id;setTimeout(function(){if(lastPulseId===id)lastPulseId=null},1100)},
 toast:toast,
 syncPillState:function(st){
  var b=$("pubEditSyncBtn");if(!b)return;
  if(st==="saving"){b.textContent="⏳";b.title="Publicando cambios..."}
  else if(st==="dirty"){b.textContent="●";b.title="Toca para publicar"}
  else{b.textContent="✓";b.title="Publicado en nothink.cc"}
 }
};

function goAdmin(){openLiveEditor()}

/* Exposiciones globales para handlers HTML */
window.toggleDark=toggleDark;
window.setPubCurrency=setPubCurrency;
window.scrollToPubCatalog=function(){var a=$("pubCatalogAnchor");if(a)a.scrollIntoView({behavior:"smooth",block:"start"})};
window.waPubCustomIdea=function(){waCustom("Hola "+(state.settings.name||"Nothink")+", tengo una idea personalizada y me gustaría cotizarla.")};
window.waQuickProd=function(id){var p=findProduct(id);if(!p)return;trackEvent("wa_click",p);waCustom('Hola '+(state.settings.name||"Nothink")+', me interesa pedir "'+cleanCopy(p.name)+'"'+(+p.price>0?" ("+mx(p.price)+")":"")+". ¿Me compartes disponibilidad?")};
window.waBand=function(id,cTitle){var b=(state.look.pubFeatureBands||[]).filter(function(x){return x.id===id})[0];var msg=(b&&b.ctaWa)?String(b.ctaWa):"Hola, me interesa información sobre esta opción.";if(cTitle)msg+=" — Me interesa: "+cTitle+".";waCustom(msg)};
window.onPubAnnClick=onPubAnnClick;
window.onPubSearchInput=function(){renderProducts()};
window.clearPubSearch=function(){if($("pubSearch"))$("pubSearch").value="";renderProducts()};
window.togglePubSearchTray=function(){var t=$("pubSearchTray");if(t)t.classList.toggle("on");if($("pubSearchBtn"))$("pubSearchBtn").classList.toggle("on",!!(t&&t.classList.contains("on"))||pubSort!=="featured")};
window.setPubSortVal=function(v){pubSort=v;var bs=document.querySelectorAll("#pubSortPills [data-ps]");for(var i=0;i<bs.length;i++)bs[i].classList.toggle("on",bs[i].getAttribute("data-ps")===v);if($("pubSearchTray"))$("pubSearchTray").classList.remove("on");renderProducts()};
window.togglePubFavView=function(){pubFavOnly=!pubFavOnly;renderHeaderFooter();renderProducts()};
window.toggleFav=function(id){var idx=pubFavs.indexOf(id);if(idx>=0)pubFavs.splice(idx,1);else pubFavs.push(id);try{localStorage.setItem("nothink_pub_favs_v1",JSON.stringify(pubFavs))}catch(e){}renderHeaderFooter();renderProducts()};
window.toggleCompare=function(id){var idx=pubCompare.indexOf(id);if(idx>=0)pubCompare.splice(idx,1);else if(pubCompare.length>=3)return toast("Máximo 3 para comparar");else pubCompare.push(id);updateCmpBar();renderProducts()};
window.clearPubCompare=function(){pubCompare=[];updateCmpBar();renderProducts()};
window.openCompareModal=function(){
 var body=$("compareBody");if(!body)return;
 var list=pubCompare.map(findProduct).filter(Boolean);
 body.innerHTML=list.length?list.map(function(p){return '<div class="drw"><div><b>'+esc(p.name)+'</b><div class="dd" style="margin:2px 0 0">'+(+p.days||3)+" días hábiles</div></div><b class=\"mono\">"+(+p.price>0?mx(p.price):"A cotizar")+"</b></div>"}).join(""):'<div class="emp">Elige productos con ⇄ para comparar.</div>';
 $("compareModal").classList.add("on");
};
window.closeCompareModal=function(){$("compareModal").classList.remove("on")};
window.setCarHover=function(car,on){if(car)car.setAttribute("data-paused",on?"1":"0")};
window.stepCar=function(btn,dir){var c=btn.closest(".pc-cat-car");if(c)applyCarIdx(c,(+c.getAttribute("data-idx")||0)+dir,true)};
window.goCar=function(btn,idx){var c=btn.closest(".pc-cat-car");if(c)applyCarIdx(c,idx,true)};
window.hidePubPwaPill=hidePubPwaPill;
window.triggerPubInstall=triggerPubInstall;
window.closePubPwaModal=closePubPwaModal;
window.openDetail=function(id){if(editMode&&window.__ntEditor){window.__ntEditor.editById(id);return}openDetail(id)};
window.closeDrawers=closeDrawers;
window.galStep=function(d){var t=$("detGalTrack");if(!t)return;var w=t.clientWidth||1;t.scrollTo({left:Math.max(0,Math.min(t.children.length-1,Math.round(t.scrollLeft/w)+d))*w,behavior:"smooth"})};
window.galGo=function(i){var t=$("detGalTrack");if(t)t.scrollTo({left:i*(t.clientWidth||1),behavior:"smooth"})};
window.onGalScroll=function(){var t=$("detGalTrack");if(!t)return;var ix=Math.round(t.scrollLeft/(t.clientWidth||1));var ds=document.querySelectorAll("#detGalDots .gal-dot");for(var i=0;i<ds.length;i++)ds[i].classList.toggle("on",i===ix)};
window.pickClr=function(ix,name){if($("dVar"))$("dVar").value=name;if($("dColorLbl"))$("dColorLbl").textContent=name;var ds=document.querySelectorAll("#dColorDots .pub-clr-dot");for(var i=0;i<ds.length;i++)ds[i].classList.toggle("on",i===ix)};
window.pickSz=function(ix,sz){if($("dSize"))$("dSize").value=sz;var ds=document.querySelectorAll("#dSizePills .det-size-pill");for(var i=0;i<ds.length;i++)ds[i].classList.toggle("on",i===ix)};
window.toggleSvcEx=function(id,ix){
 detSelectedExtras[ix]=!detSelectedExtras[ix];
 var btns=document.querySelectorAll("[data-sex]");for(var i=0;i<btns.length;i++)btns[i].classList.toggle("on",!!detSelectedExtras[+btns[i].getAttribute("data-sex")]);
 var p=findProduct(id);if(!p)return;
 var tot=(+p.price||0)+selectedExtras(p).reduce(function(a,e){return a+(+e.price||0)},0);
 if($("dPriceVal"))$("dPriceVal").textContent=tot>0?mx(tot):"A cotizar";
 if($("dDepVal"))$("dDepVal").textContent=tot>0?mx(tot*((+p.dep||state.settings.depPct||50)/100)):((+p.dep||50)+"%");
};
window.addToCart=function(id){
 var p=findProduct(id);if(!p)return;
 var qty=Math.max(1,+($("dQty")?$("dQty").value:1)||1);
 var vrParts=[];if($("dVar")&&$("dVar").value)vrParts.push($("dVar").value);if($("dSize")&&$("dSize").value)vrParts.push($("dSize").value);
 var ex=(p.tech==="service"||p.isService)?selectedExtras(p):[];
 if(ex.length)vrParts.push("+ "+ex.map(function(e){return e.name}).join(", "));
 var unit=(+p.price||0)+ex.reduce(function(a,e){return a+(+e.price||0)},0);
 cart.push({id:"c_"+Date.now(),name:p.name,vr:vrParts.join(" · "),qty:qty,price:unit,notes:($("dNotes")?$("dNotes").value.trim():"")});
 updateCartBadges();closeDrawers();toast("Agregado a tu pedido ("+qty+")");trackEvent("add_cart",p);
};
window.sendProdWa=function(id){
 var p=findProduct(id);if(!p)return;
 var qty=Math.max(1,+($("dQty")?$("dQty").value:1)||1);
 var vr=($("dVar")&&$("dVar").value?$("dVar").value:"")+($("dSize")&&$("dSize").value?" · "+$("dSize").value:"");
 var nm=($("dName")?$("dName").value.trim():"");
 var nt=($("dNotes")?$("dNotes").value.trim():"");
 trackEvent("wa_click",p);
 waCustom("Hola "+(state.settings.name||"Nothink")+", me interesa:\n• "+cleanCopy(p.name)+(vr?" ("+vr+")":"")+" × "+qty+(nm?"\nNombre: "+nm:"")+(nt?"\nNotas: "+nt:""));
};
window.openCart=function(){
 var box=$("cartBody");if(!box)return;
 if(!cart.length){box.innerHTML='<div class="emp">Tu pedido está vacío.</div>';openDrawer("cartDrawer");return}
 var tot=cart.reduce(function(a,it){return a+(+it.price||0)*it.qty},0);
 box.innerHTML='<div class="ds">'+cart.map(function(it,i){return '<div class="ci"><div class="cih"><div><b>'+esc(it.name)+"</b>"+(it.vr?' <span class="dd">('+esc(it.vr)+")</span>":"")+(it.notes?'<div class="dd" style="margin:2px 0 0">'+esc(it.notes)+"</div>":"")+'</div><button class="gh sm" style="color:var(--b)" type="button" onclick="remCart('+i+')">✕</button></div><div class="mt"><span>× <b class="mono">'+it.qty+'</b></span><b class="mono">'+(it.price>0?mx(it.price*it.qty):"A cotizar")+"</b></div></div>"}).join("")+"</div>"+
  '<div class="ds"><div class="drw" style="border:0"><span>Total estimado</span><b class="mono">'+(tot>0?mx(tot):"A cotizar")+"</b></div></div>"+
  '<div class="fg"><button class="wa" type="button" onclick="sendCartWa()">Enviar pedido por WhatsApp</button><button class="gh" type="button" style="color:var(--b)" onclick="clearCart()">Vaciar pedido</button></div>';
 openDrawer("cartDrawer");
};
window.remCart=function(i){cart.splice(i,1);updateCartBadges();window.openCart()};
window.clearCart=function(){cart=[];updateCartBadges();window.openCart()};
window.sendCartWa=function(){
 if(!cart.length)return;
 var lines=cart.map(function(it){return "• "+cleanCopy(it.name)+(it.vr?" ("+it.vr+")":"")+" × "+it.qty+(it.price>0?" — "+mx(it.price*it.qty):"")});
 waCustom("Hola "+(state.settings.name||"Nothink")+", quiero hacer este pedido:\n"+lines.join("\n"));
};
window.shareProd=function(id){
 var p=findProduct(id);if(!p)return;
 var u=shareUrl()+"?p="+encodeURIComponent(id);
 trackEvent("share_product",p);
 if(navigator.share)navigator.share({title:p.name,url:u}).catch(function(){});
 else copyText(u,"Enlace del producto copiado ✓");
};
window.openPubShareModal=function(){
 var u=shareUrl();
 if($("pubShareTitle"))$("pubShareTitle").textContent="Catálogo "+(state.settings.name||"Nothink");
 if($("pubShareUrlTxt"))$("pubShareUrlTxt").textContent=u;
 if($("pubShareQrImg"))$("pubShareQrImg").src="https://api.qrserver.com/v1/create-qr-code/?size=240x240&margin=8&data="+encodeURIComponent(u);
 $("pubShareModal").classList.add("on");
};
window.closePubShareModal=function(){$("pubShareModal").classList.remove("on")};
window.copyCatalogFromModal=function(){copyText(shareUrl(),"Enlace del catálogo copiado ✓")};
window.nativeShareCatalog=function(){
 var u=shareUrl();trackEvent("share_product",{id:"catalog",name:"Catálogo"});
 if(navigator.share)navigator.share({title:"Catálogo "+(state.settings.name||"Nothink"),url:u}).catch(function(){});
 else copyText(u,"Enlace copiado ✓");
};
window.openPubTermsModal=function(){
 var dep=state.settings.depPct||50,days=state.settings.days||7;
 var custom=String(state.look.pubTerms||"").trim();
 var txt=custom||("• Anticipo: se requiere "+dep+"% para confirmar e iniciar la elaboración.\n• Vigencia de cotizaciones: "+days+" días naturales.\n• Diseños personalizados: se envía vista previa para tu aprobación antes de fabricar.\n• Entregas: una vez liquidado el saldo restante.");
 if($("pubTermsBody"))$("pubTermsBody").textContent=txt;
 $("pubTermsModal").classList.add("on");
};
window.closePubTermsModal=function(){$("pubTermsModal").classList.remove("on")};
window.openPubContractView=function(id){
 var p=findProduct(id);curContractProd=p;
 var ct=(state.services&&state.services.contracts&&state.services.contracts[id])||"";
 if($("pcvTitle"))$("pcvTitle").textContent="Contrato · "+((p&&p.name)||"Servicio");
 if($("pcvBody"))$("pcvBody").textContent=ct||"El contrato de servicio se confirma directamente por WhatsApp antes del evento.";
 $("pubContractViewModal").classList.add("on");
};
window.closePubContractView=function(){$("pubContractViewModal").classList.remove("on")};
window.openMaintWhatsApp=function(){waCustom("Hola "+(state.settings.name||"Nothink")+", vi que el catálogo está en mantenimiento y me gustaría pedir información.")};

/* Acceso secreto al editor en vivo (mantener foto de perfil 3 s o Ctrl+Shift+E) */
var av=$("pubLogoHold");
if(av){
 var clearHold=function(){
  av.classList.remove("is-holding");
  if(logoHoldTimer){clearTimeout(logoHoldTimer);logoHoldTimer=null}
 };
 av.addEventListener("contextmenu",function(e){e.preventDefault()});
 av.addEventListener("pointerdown",function(){
  if(editMode)return;
  av.classList.add("is-holding");
  logoHoldTimer=setTimeout(function(){clearHold();openLiveEditor()},3000);
 });
 ["pointerup","pointerleave","pointercancel"].forEach(function(ev){av.addEventListener(ev,clearHold)});
}
document.addEventListener("keydown",function(e){
 if(e.key==="Escape"){closeDrawers();["compareModal","pubTermsModal","pubShareModal","pubContractViewModal","pubPwaModal"].forEach(function(id){var el=$(id);if(el)el.classList.remove("on")})}
 if((e.ctrlKey||e.metaKey)&&e.shiftKey&&(e.key==="E"||e.key==="e")){e.preventDefault();openLiveEditor()}
});
document.addEventListener("visibilitychange",function(){
 if(!document.hidden){
  fetchPublic(false);
  if("serviceWorker" in navigator)navigator.serviceWorker.getRegistration().then(function(r){if(r)r.update()}).catch(function(){});
 }
});
window.addEventListener("pageshow",function(e){if(e.persisted)fetchPublic(true)});
window.addEventListener("focus",function(){fetchPublic(false)});

/* Arranque */
renderAll();
fetch("./cloud-config.json?t="+Date.now(),{cache:"no-store"}).then(function(r){return r.ok?r.json():null}).then(function(cfg){
 if(cfg&&cfg.url&&(cfg.publishableKey||cfg.anonKey))pubCfg={url:String(cfg.url).replace(/\/+$/,""),publishableKey:String(cfg.publishableKey||cfg.anonKey)};
}).catch(function(){}).finally(function(){
 fetchPublic(true).then(function(){
  trackVisitOnce();
  if(/[?&]editar=1(?:&|$)/.test(location.search))openLiveEditor();
 });
});
setTimeout(liftCurtain,3500);
if("serviceWorker" in navigator&&location.protocol.indexOf("http")===0){
 window.addEventListener("load",function(){navigator.serviceWorker.register("./sw.js",{updateViaCache:"none"}).then(function(r){try{r.update()}catch(e){}}).catch(function(){})});
}
})();
