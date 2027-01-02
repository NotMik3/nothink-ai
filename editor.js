/* Nothink Editor en vivo v6.3 — WYSIWYG + Configuración estilo Taller · 0 conexión con Taller */
(function(){
"use strict";
var APP_VERSION="v6.3";
var DEFAULT_SB_URL="https://algktlkhcmgwffjfmqwb.supabase.co";
var DEFAULT_SB_KEY="sb_publishable_EqoN7A44IO0ma3BVCRKqog_0zWmUPwA";
var SB_SESS_KEY="nothink_sb_session_v1";
var SB_BUCKET="nothink-media";

var THEMES={
 popcraft:{n:"Pop Craft",l:["#F2C230","#F26A4B"],d:["#F2C230","#F26A4B"]},
 midnight:{n:"Midnight",l:["#2563eb","#60a5fa"],d:["#3b82f6","#60a5fa"]},
 aurora:{n:"Esmeralda",l:["#0f6f66","#77c8ba"],d:["#19b89c","#6ef0d2"]},
 graphite:{n:"Grafito",l:["#24262b","#8a909c"],d:["#d8dde8","#8a93a6"]},
 indigo:{n:"Índigo",l:["#4b55d9","#9ba4ff"],d:["#8d96ff","#5cd6c8"]},
 ocean:{n:"Océano",l:["#0e7490","#5ecae8"],d:["#22b8e6","#7ee8ff"]},
 sunset:{n:"Atardecer",l:["#c1562e","#e8a173"],d:["#f08a54","#f6c58b"]},
 velvet:{n:"Amatista",l:["#7c3aed","#c09cff"],d:["#b388ff","#f0a6ca"]},
 rose:{n:"Frambuesa",l:["#be185d","#f29cb9"],d:["#f06299","#f5b88a"]},
 amber:{n:"Ámbar",l:["#b45309","#eab354"],d:["#eba034","#f7d488"]}
};
var SURF_LABELS={solid:"Sólido mate",soft:"Elevado suave",glass:"Glass Blur",crystal:"Cristal ultra",outline:"Contorno fino"};
var SHAD_LABELS={none:"Sin sombra",soft:"Sutil",medium:"Media",deep:"Profunda"};
var BG_LABELS={dots:"Puntitos",clean:"Limpio",aurora:"Aurora",grid:"Cuadrícula",prism:"Prisma",horizon:"Horizonte"};
var SYMS={MXN:"$",USD:"US$",EUR:"€",CAD:"CA$",COP:"$"};
var MONTHS_ES=["Enero","Febrero","Marzo","Abril","Mayo","Junio","Julio","Agosto","Septiembre","Octubre","Noviembre","Diciembre"];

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
var bannerPickList=[],anDays=7,saveTimer=null,pushing=false,toastTimer=null,lastPulseId=null;
var deferredPwaPrompt=null,pwaBannerDismissed=false;

function $(id){return document.getElementById(id)}
function uid(){return Math.random().toString(36).slice(2,10)+Date.now().toString(36).slice(-4)}
function esc(s){return String(s==null?"":s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}
function hexToRgb(h){
 var m=String(h||"").replace("#","");
 if(m.length===3)m=m[0]+m[0]+m[1]+m[1]+m[2]+m[2];
 var n=parseInt(m,16);if(isNaN(n))return "242,194,48";
 return ((n>>16)&255)+","+((n>>8)&255)+","+(n&255);
}
function pickFg(h){
 var p=hexToRgb(h).split(",");
 return (+p[0]*0.299 + +p[1]*0.587 + +p[2]*0.114)>155?"#16130F":"#FAFAFA";
}
function mx(v){
 var cur=(doc.publicSettings&&doc.publicSettings.currency)||"MXN";
 var sym=SYMS[cur]||"$";
 return sym+Math.round(+v||0).toLocaleString("es-MX");
}
function monthKicker(){return "Catálogo · "+MONTHS_ES[new Date().getMonth()]}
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
 setPill("dirty");
 if(saveTimer)clearTimeout(saveTimer);
 saveTimer=setTimeout(function(){edPublish(true)},900);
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
   setPill("saved");
   if(!silent)toast("Publicado en nothink.cc ✓");
   return true;
  }).catch(function(err){
   setPill("dirty");
   if(!silent)toast("Error al publicar: "+(err.message||"revisa conexión"));
   return false;
  }).finally(function(){pushing=false});
 });
}
function showLogin(){
 if($("edLoginView"))$("edLoginView").style.display="grid";
 if($("edAppView"))$("edAppView").style.display="none";
 applyLiveVisuals();
 syncEdPwaButtons();
}
function showApp(){
 if($("edLoginView"))$("edLoginView").style.display="none";
 if($("edAppView"))$("edAppView").style.display="block";
 syncEdPwaButtons();
 loadRemote().then(loadAnalytics);
}
function pulseItem(id){
 lastPulseId=id;
 setTimeout(function(){if(lastPulseId===id)lastPulseId=null},1100);
}

/* ===== VISUALES EN VIVO (IDÉNTICO A CATALOG.JS) ===== */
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
function syncOptGroup(groupId,val){
 var grp=$(groupId);if(!grp)return;
 var btns=grp.querySelectorAll(".ed-opt-btn");
 for(var i=0;i<btns.length;i++)btns[i].classList.toggle("on",btns[i].getAttribute("data-val")===val);
}
function applyLiveVisuals(){
 var lk=doc.publicLook||{};
 var mode=lk.pubMode==="dark"?"dark":"light";
 var theme=lk.theme||"popcraft";
 var sf=lk.surface||"solid";
 var sh=lk.shadow||"medium";
 var bg=lk.bg||"dots";
 var pt=lk.particles||"none";
 var colA,colA2;
 if(theme==="custom"&&lk.customA){colA=lk.customA;colA2=lk.customA2||lk.customA}
 else{var th=THEMES[theme]||THEMES.popcraft;var pair=mode==="dark"?th.d:th.l;colA=pair[0];colA2=pair[1]}
 var root=document.documentElement;
 root.style.setProperty("--a",colA);
 root.style.setProperty("--ar",hexToRgb(colA));
 root.style.setProperty("--a2",colA2);
 root.style.setProperty("--a-fg",pickFg(colA));
 document.body.setAttribute("data-mode",mode);
 document.body.setAttribute("data-theme",theme);
 document.body.setAttribute("data-surface",sf);
 document.body.setAttribute("data-shadow",sh);
 document.body.setAttribute("data-bg",bg);
 var bgHex=mode==="dark"?"#0A0A0C":"#FFFFFF";
 root.style.backgroundColor=bgHex;
 if($("metaThemeColor"))$("metaThemeColor").setAttribute("content",bgHex);
 renderParticles(pt);

 // Sincroniza subtítulos de Apariencia estilo Taller
 var thName=theme==="custom"?"Personalizado":((THEMES[theme]&&THEMES[theme].n)||"Pop Craft");
 var mTxt=mode==="dark"?"Oscuro OLED":"Claro";
 if($("edApPrevTitle"))$("edApPrevTitle").textContent=(doc.publicSettings.name||"Nothink")+" · "+thName;
 if($("edApPrevSub"))$("edApPrevSub").textContent=(SURF_LABELS[sf]||sf)+" · "+(BG_LABELS[bg]||bg)+" · "+mTxt;
 if($("edApModeSub"))$("edApModeSub").textContent=mTxt+", "+(SURF_LABELS[sf]||sf)+" y sombra "+(SHAD_LABELS[sh]||sh);
 if($("edApThemeSub"))$("edApThemeSub").textContent=thName;
 if($("edApBgSub"))$("edApBgSub").textContent=BG_LABELS[bg]||bg;
 if($("edApDetSub"))$("edApDetSub").textContent=(pt==="dots"?"Partículas activas":"Sin partículas")+" · "+(lk.dep!==false?"Con anticipos":"Sin anticipos");
 syncOptGroup("edOptMode",mode);
 syncOptGroup("edOptSurface",sf);
 syncOptGroup("edOptShadow",sh);
 syncOptGroup("edOptBg",bg);
 syncOptGroup("edOptParticles",pt);
 syncOptGroup("edOptTheme",theme);
}

/* ===== RENDERIZADO DEL LIENZO EN VIVO ===== */
function priceCardHtml(p){
 if(p.mode==="quote"||!(+p.price>0))return '<span class="ppr">A cotizar</span>';
 if(p.mode==="from")return '<span class="ppr-from">Desde</span><span class="ppr-num">'+mx(p.price)+"</span>";
 return '<span class="ppr-num">'+mx(p.price)+"</span>";
}
function editorialBullets(p,isSvc){
 var out=[],d=String(p.desc||"").trim();
 if(d){
  d.split(/\r?\n|(?<=[.!?])\s+/).map(function(x){return x.trim()}).filter(Boolean).slice(0,2).forEach(function(l){
   out.push(l.length>90?l.slice(0,87).trim()+"...":l);
  });
 }
 if(Array.isArray(p.pubSizes)&&p.pubSizes.length)out.push("Tamaños: "+p.pubSizes.slice(0,4).join(", "));
 if(Array.isArray(p.pubColors)&&p.pubColors.length)out.push("Colores disponibles: "+p.pubColors.length+(p.pubColors.length===1?" tono":" tonos"));
 var dep=(doc.publicLook.dep!==false)?("Anticipo "+(+p.dep||doc.publicSettings.depPct||50)+"% · "):"";
 out.push(dep+(isSvc?(p.serviceUnit||"Por evento"):("Entrega estimada "+(+p.days||3)+(+p.days===1?" día":" días"))));
 return out.slice(0,4);
}
function liveCardHtml(p,idx,total,isSvc){
 var imgs=(Array.isArray(p.imgs)&&p.imgs.length)?p.imgs.filter(Boolean):(p.img?[p.img]:[]);
 var media=imgs[0]?'<img src="'+imgs[0]+'" alt="'+esc(p.name)+'">':'<span style="font-size:38px;font-weight:800;opacity:.65">'+esc(String(p.name||"N").slice(0,1))+"</span>";
 var bdgs=Array.isArray(p.badges)?p.badges.slice(0,2).map(function(b){return '<span class="fb-tag">'+esc(b)+"</span>"}).join(""):"";
 var bullets=editorialBullets(p,isSvc).map(function(b){return '<li><i class="pp-bdot"></i><span>'+esc(b)+"</span></li>"}).join("");
 var off=p.vis===false;
 var editFn=isSvc?"edOpenSvcModal":"edOpenProdModal";
 var moveFn=isSvc?"edMoveSvc":"edMoveProd";
 var delFn=isSvc?"edDelSvcQuick":"edDelProdQuick";
 return '<div class="ed-live-item'+(off?" is-off":"")+(lastPulseId===p.id?" ed-pulse":"")+'" data-item-id="'+esc(p.id)+'">'+
  '<article class="pp-editorial">'+
   '<div class="pim">'+(bdgs?'<div class="fb-stack">'+bdgs+"</div>":"")+media+"</div>"+
   '<div class="pbd"><h3>'+esc(p.name)+"</h3>"+
    '<ul class="pp-bullets">'+bullets+'</ul>'+
    '<div class="pp-ed-price">'+priceCardHtml(p)+"</div>"+
   "</div>"+
  "</article>"+
  '<div class="ed-live-bar">'+
   '<span class="ed-ord-badge">#'+(idx+1)+(off?" · OCULTO":"")+"</span>"+
   '<button class="ed-live-act" type="button" '+(idx===0?"disabled ":"")+'onclick="'+moveFn+'(\''+esc(p.id)+'\',-1)">↑</button>'+
   '<button class="ed-live-act" type="button" '+(idx===total-1?"disabled ":"")+'onclick="'+moveFn+'(\''+esc(p.id)+'\',1)">↓</button>'+
   '<button class="ed-live-act pri" type="button" onclick="'+editFn+'(\''+esc(p.id)+'\')">✏️ Editar</button>'+
   '<button class="ed-live-act" type="button" onclick="edToggleVis(\''+esc(p.id)+'\','+(off?"true":"false")+')">'+(off?"👁️ Mostrar":"🚫 Ocultar")+"</button>"+
   '<button class="ed-live-act del" type="button" onclick="'+delFn+'(\''+esc(p.id)+'\')">🗑️</button>'+
  "</div>"+
 "</div>";
}
function renderLiveCanvas(){
 var s=doc.publicSettings,lk=doc.publicLook;
 // Mantenimiento notice
 var mt=lk.maint||{};
 if($("edLiveMaintNotice"))$("edLiveMaintNotice").style.display=mt.enabled?"flex":"none";
 if($("edMaintRowSub"))$("edMaintRowSub").textContent=mt.enabled?"Catálogo APAGADO (mantenimiento)":"Catálogo público encendido";

 // Header
 if($("edLiveAvatar"))$("edLiveAvatar").innerHTML=s.avatar?'<img src="'+s.avatar+'" alt="Logo">':esc(String(s.name||"N").slice(0,1));
 if($("edLiveBrand"))$("edLiveBrand").innerHTML=esc(s.name||"Nothink")+" <span>|</span> Catálogo";
 var revs=doc.reviews||[];
 if($("edLiveRating")){
  var avg=revs.length?(revs.reduce(function(a,r){return a+(+r.rating||5)},0)/revs.length).toFixed(1):"5.0";
  $("edLiveRating").innerHTML="★ "+avg+" <span>("+revs.length+(revs.length===1?" opinión":" opiniones")+")</span>";
 }

 // Hero + Banner photos
 var dur=([38,26,17].indexOf(+lk.pubMarqueeSpeed)>=0?+lk.pubMarqueeSpeed:26)+"s";
 if($("edLiveHeroStage"))$("edLiveHeroStage").style.setProperty("--pub-marquee-dur",dur);
 if($("edLiveMsgMarquee"))$("edLiveMsgMarquee").style.setProperty("--pub-marquee-dur",dur);
 var rawK=String(lk.pubKicker||"").trim();
 if($("edLiveKicker"))$("edLiveKicker").textContent="[ "+((!rawK||rawK==="Catálogo personalizado")?monthKicker():rawK).toUpperCase()+" ]";
 var customP=String(lk.pubPhrases||"").split(/\r?\n/).map(function(x){return x.trim()}).filter(Boolean);
 var phrase=(lk.pubPhraseMode==="custom"&&customP[0])?customP[0]:(lk.pubPhraseMode==="mix"&&customP[0]?customP[0]:"Detalles personalizados que enamoran");
 var ws=phrase.split(/\s+/);
 if($("edLivePhrase")){
  if(ws.length>2){var cut=Math.ceil(ws.length/2);$("edLivePhrase").innerHTML=esc(ws.slice(0,cut).join(" "))+'<span class="pc-sticker-line">'+esc(ws.slice(cut).join(" "))+"</span>"}
  else $("edLivePhrase").textContent=phrase;
 }
 var rawSub=String(lk.pubSub||"").trim();
 if($("edLiveSub")){$("edLiveSub").textContent=rawSub;$("edLiveSub").style.display=rawSub?"":"none"}
 var prodsOnly=doc.products.filter(function(p){return !(p.tech==="service"||p.isService)});
 var port=Array.isArray(doc.portfolio)?doc.portfolio.filter(function(it){return it&&it.img}):[];
 var src=(lk.showPortfolio!==false&&port.length)?port:[];
 if(!src.length&&lk.showPortfolio!==false){
  src=prodsOnly.filter(function(p){return p.img||(Array.isArray(p.imgs)&&p.imgs[0])}).slice(0,8).map(function(p){return {title:p.name,img:p.img||p.imgs[0]}});
 }
 if(!src.length){
  if($("edLiveHeroBgWrap"))$("edLiveHeroBgWrap").style.display="none";
  if($("edLiveHeroBg"))$("edLiveHeroBg").innerHTML="";
  if($("edLiveHeroStage"))$("edLiveHeroStage").classList.remove("has-bg");
 }else{
  var base=[];while(base.length<6){for(var i=0;i<src.length&&base.length<Math.max(6,src.length);i++)base.push(src[i]);if(base.length>=src.length&&base.length>=6)break}
  if($("edLiveHeroBg"))$("edLiveHeroBg").innerHTML='<div class="pc-hero-bg-track">'+base.concat(base).map(function(it){return '<div class="pc-hero-bg-slide"><img src="'+it.img+'" alt=""></div>'}).join("")+'</div><div class="pc-hero-scrim" aria-hidden="true"></div>';
  if($("edLiveHeroBgWrap"))$("edLiveHeroBgWrap").style.display="block";
  if($("edLiveHeroStage"))$("edLiveHeroStage").classList.add("has-bg");
 }

 // Cinta de mensajes
 var rawM=String(lk.pubTickerMsgs||"").trim();
 var msgs=rawM?rawM.split(/\r?\n/).map(function(x){return x.trim()}).filter(Boolean):[
  lk.dep!==false?("💳 Anticipo "+(s.depPct||50)+"% al confirmar"):"💳 Pago al entregar",
  "🏷️ Precios vigentes · "+String(lk.date||"").slice(0,10),
  "✨ Piezas 100% personalizadas",
  "💬 Cotiza directo por WhatsApp"
 ];
 var mBase=[];while(mBase.length<6){for(var m=0;m<msgs.length;m++)mBase.push(msgs[m]);if(msgs.length>=6)break}
 if($("edLiveMsgTrack"))$("edLiveMsgTrack").innerHTML=mBase.concat(mBase).map(function(x){return '<span class="pc-msg-item">'+esc(x)+'</span><span class="pc-msg-sep"></span>'}).join("");

 // Banner de anuncios
 var ann=lk.annBanner||{};
 if($("edLiveAnnSlot")){
  if(ann.enabled&&String(ann.text||"").trim()){
   $("edLiveAnnSlot").innerHTML='<button class="pub-ann-bar" type="button" style="background:'+esc(ann.bg||"#F2C230")+';color:'+esc(ann.color||"#16130F")+'" onclick="edOpenCfgModal(\'ann\')">'+(ann.badge?'<span class="pub-ann-badge">'+esc(ann.badge)+"</span>":"")+'<span class="pub-ann-txt">'+esc(ann.text)+'</span><span class="pub-ann-cta">✏️ Editar</span></button>';
  }else{
   $("edLiveAnnSlot").innerHTML='<button class="ed-ann-empty" type="button" onclick="edOpenCfgModal(\'ann\')">+ Activar banner de anuncios</button>';
  }
 }

 // Productos agrupados por categoría (con orden real editable en vivo)
 var pBox=$("edLiveProducts");
 if(pBox){
  if(!prodsOnly.length){
   pBox.innerHTML='<div class="ed-empty">Aún no tienes productos en tu catálogo.<br><br><button class="p1 sm" type="button" onclick="edOpenProdModal()">+ Crear primer producto</button></div>';
  }else{
   var groups={},order=[];
   prodsOnly.forEach(function(p){
    var g=String(p.stockCat||"Productos").trim()||"Productos";
    if(!groups[g]){groups[g]=[];order.push(g)}
    groups[g].push(p);
   });
   pBox.innerHTML=order.map(function(g){
    var arr=groups[g];
    return '<div class="ed-live-cat-grp"><div class="pub-sec-hd"><div class="pub-sec-hd-t"><i class="pub-sec-dot"></i><h2>'+esc(g)+'</h2><span class="pub-sec-cnt">'+arr.length+'</span></div><button class="ed-live-act pri" type="button" onclick="edOpenProdModal()">+ Producto</button></div>'+
     arr.map(function(p){var gIdx=prodsOnly.indexOf(p);return liveCardHtml(p,gIdx,prodsOnly.length,false)}).join("")+
    "</div>";
   }).join("");
  }
 }

 // Bloques destacados en vivo
 var bBox=$("edLiveBands");
 if(bBox){
  var bands=lk.pubFeatureBands||[];
  bBox.innerHTML=bands.map(function(b,i){
   var cards=(Array.isArray(b.cards)?b.cards:[]).map(function(c){
    return '<div class="pc-fband-card"><div class="pc-fband-ico">'+esc(c.emoji||"✨")+'</div><div class="pc-fband-ctitle">'+esc(c.title||"")+'</div><div class="pc-fband-cdesc">'+esc(c.desc||"")+'</div><div class="pc-fband-cprice mono">'+esc(c.priceLabel||"")+"</div></div>";
   }).join("");
   return '<div class="ed-band-wrap'+(b.active===false?" is-off":"")+(lastPulseId===b.id?" ed-pulse":"")+'">'+
    '<section class="pc-fband pc-fband--'+esc(b.bg||"sky")+'">'+
     '<div class="ed-band-bar">'+
      '<span class="ed-ord-badge">BLOQUE #'+(i+1)+(b.active===false?" · OCULTO":"")+'</span>'+
      '<button class="ed-live-act" type="button" '+(i===0?"disabled ":"")+'onclick="edMoveBand('+i+',-1)">↑</button>'+
      '<button class="ed-live-act" type="button" '+(i===bands.length-1?"disabled ":"")+'onclick="edMoveBand('+i+',1)">↓</button>'+
      '<button class="ed-live-act pri" type="button" onclick="edEditBand(\''+esc(b.id)+'\')">✏️ Editar</button>'+
      '<button class="ed-live-act" type="button" onclick="edToggleBand(\''+esc(b.id)+'\','+(b.active===false?"true":"false")+')">'+(b.active===false?"👁️":"🚫")+'</button>'+
      '<button class="ed-live-act del" type="button" onclick="edDelBandQuick(\''+esc(b.id)+'\')">🗑️</button>'+
     "</div>"+
     '<div class="pc-fband-in"><div class="pc-fband-copy">'+(b.eyebrow?'<div class="pc-eyebrow">[ '+esc(b.eyebrow)+' ]</div>':"")+'<h2>'+esc(b.title||"")+'</h2><p>'+esc(b.desc||"")+'</p><span class="p1 sm">'+esc(b.ctaText||"Cotizar por WhatsApp")+'</span></div><div class="pc-fband-cards">'+cards+"</div></div>"+
    "</section></div>";
  }).join("")+'<div class="ed-bands-add-strip"><button class="p2 sm" type="button" onclick="edOpenBandModal(\'stickers\')">✨ Plantilla Stickers</button><button class="p1 sm" type="button" onclick="edOpenBandModal(\'blank\')">+ Nuevo bloque destacado</button></div>';
 }

 // Servicios en vivo
 var svcs=doc.products.filter(function(p){return p.tech==="service"||p.isService});
 if($("edLiveServicesGrid")){
  $("edLiveServicesGrid").innerHTML=svcs.length?svcs.map(function(sv,i){return liveCardHtml(sv,i,svcs.length,true)}).join(""):'<div class="ed-empty">Aún no tienes servicios. Toca "+ Nuevo servicio".</div>';
 }

 // Resumen en vivo de extras
 if($("edLiveExtras")){
  var cN=(doc.combos||[]).length,fN=(lk.faqs||[]).length,rN=(doc.reviews||[]).length;
  $("edLiveExtras").innerHTML='<div class="ed-extra-card"><div><h3>Combos, reseñas y preguntas frecuentes</h3><p>'+cN+" combos · "+rN+" reseñas · "+fN+' preguntas frecuentes</p></div><button class="p2 sm" type="button" onclick="edOpenCfgModal(\'extras\')">✏️ Editar</button></div>';
 }

 // Footer
 if($("edLiveFootName"))$("edLiveFootName").textContent=s.name||"Nothink";
 if($("edLivePriceDate"))$("edLivePriceDate").textContent="Precios vigentes · "+(String(lk.date||"").slice(0,10)||"Hoy");
}

function renderBannerPicker(){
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
}
function fillCfgFields(){
 var s=doc.publicSettings,lk=doc.publicLook,a=lk.annBanner||{},mt=lk.maint||{};
 if($("edBrandLogoPrev"))$("edBrandLogoPrev").innerHTML=s.avatar?'<img src="'+s.avatar+'">':esc(String(s.name||"N").slice(0,1));
 if($("edName"))$("edName").value=s.name||"";
 if($("edWa"))$("edWa").value=s.wa||"";
 if($("edDep"))$("edDep").value=s.depPct!=null?s.depPct:50;
 if($("edDays"))$("edDays").value=s.days||7;
 if($("edCur"))$("edCur").value=s.currency||"MXN";
 if($("edPriceDate"))$("edPriceDate").value=String(lk.date||"").slice(0,10);
 if($("edTerms"))$("edTerms").value=lk.pubTerms||"";
 if($("edKicker"))$("edKicker").value=lk.pubKicker||"";
 if($("edSpeed"))$("edSpeed").value=String(lk.pubMarqueeSpeed||26);
 if($("edSub"))$("edSub").value=lk.pubSub||"";
 if($("edPhraseMode"))$("edPhraseMode").value=lk.pubPhraseMode||"auto";
 if($("edPhrases"))$("edPhrases").value=lk.pubPhrases||"";
 if($("edTicker"))$("edTicker").value=lk.pubTickerMsgs||"";
 if($("edShowPort"))$("edShowPort").checked=lk.showPortfolio!==false;
 if($("edAnnOn"))$("edAnnOn").checked=!!a.enabled;
 if($("edAnnBadge"))$("edAnnBadge").value=a.badge||"";
 if($("edAnnAct"))$("edAnnAct").value=a.action||"catalog";
 if($("edAnnTxt"))$("edAnnTxt").value=a.text||"";
 if($("edAnnBg"))$("edAnnBg").value=a.bg||"#F2C230";
 if($("edAnnCol"))$("edAnnCol").value=a.color||"#16130F";
 if($("edAnnTarget"))$("edAnnTarget").value=a.action==="url"?(a.url||""):(a.waMsg||"");
 if($("edColA"))$("edColA").value=lk.customA||"#F2C230";
 if($("edColA2"))$("edColA2").value=lk.customA2||"#F26A4B";
 if($("edShowDep"))$("edShowDep").checked=lk.dep!==false;
 if($("edShowWa"))$("edShowWa").checked=lk.showWaFab!==false;
 if($("edMaintOn"))$("edMaintOn").checked=!!mt.enabled;
 if($("edMaintTitle"))$("edMaintTitle").value=mt.title||"";
 if($("edMaintEta"))$("edMaintEta").value=mt.eta||"";
 if($("edMaintMsg"))$("edMaintMsg").value=mt.message||"";
 if($("edMaintWa"))$("edMaintWa").checked=mt.showWa!==false;
 renderBannerPicker();renderFaqs();renderCombos();renderRevs();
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
function renderAll(){
 applyLiveVisuals();
 fillCfgFields();
 renderLiveCanvas();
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
    if($("edAnTop"))$("edAnTop").innerHTML=topArr.length?topArr.map(function(x){return '<div class="ed-top-row"><b>'+esc(x.n)+"</b><span class=\"mono\">"+x.c+" vistas</span></div>"}).join(""):'<div class="ed-empty">Aún sin vistas en este periodo.</div>';
   }).catch(function(){});
 });
}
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

/* ===== HANDLERS GLOBALES ===== */
window.edSignIn=function(ev){
 ev.preventDefault();
 var e=$("edEmail").value.trim(),p=$("edPass").value;
 if($("edLoginErr"))$("edLoginErr").style.display="none";
 if($("edLoginBtn"))$("edLoginBtn").textContent="Entrando...";
 fetch(cfg.url+"/auth/v1/token?grant_type=password",{method:"POST",headers:sbHdr(),body:JSON.stringify({email:e,password:p})})
  .then(function(r){return r.json().then(function(j){if(!r.ok)throw new Error(j.error_description||j.msg||"Credenciales inválidas");return j})})
  .then(function(d){saveSess(d);showApp()})
  .catch(function(err){if($("edLoginErr")){$("edLoginErr").textContent=err.message;$("edLoginErr").style.display="block"}})
  .finally(function(){if($("edLoginBtn"))$("edLoginBtn").textContent="Entrar al editor en vivo"});
};
window.edSignOut=function(){saveSess(null);showLogin()};
window.edOpenPublic=function(){window.open("./index.html?t="+Date.now(),"_blank","noopener")};
window.edPublish=function(){edPublish(false)};
window.edCloseModal=function(id){var m=$(id);if(m)m.classList.remove("on")};

/* Panel Configuración 3 pestañas estilo Taller */
window.edToggleSettings=function(force,tab){
 var panel=$("edSettingsPanel"),btn=$("edCfgToggleBtn");if(!panel)return;
 var open=(typeof force==="boolean")?force:!panel.classList.contains("on");
 panel.classList.toggle("on",open);
 if(btn)btn.classList.toggle("on",open);
 if(open&&tab)window.edSetTab(tab);
 else if(open&&$("edSet-analytics")&&$("edSet-analytics").classList.contains("on"))loadAnalytics();
};
window.edSetTab=function(t){
 var btns=document.querySelectorAll(".ed-mac-btn"),pans=document.querySelectorAll(".ed-set-panel");
 for(var i=0;i<btns.length;i++)btns[i].classList.toggle("on",btns[i].getAttribute("data-set")===t);
 for(var j=0;j<pans.length;j++)pans[j].classList.toggle("on",pans[j].id==="edSet-"+t);
 if(t==="analytics")loadAnalytics();
};
window.edOpenCfgModal=function(kind){
 fillCfgFields();
 var map={brand:"edCfgBrandModal",hero:"edCfgHeroModal",ann:"edCfgAnnModal",terms:"edCfgTermsModal",extras:"edCfgExtrasModal",maint:"edCfgMaintModal",apMode:"edApModeModal",apTheme:"edApThemeModal",apBg:"edApBgModal",apDet:"edApDetModal"};
 var id=map[kind];if(id&&$(id))$(id).classList.add("on");
};

/* Productos en vivo */
window.edToggleVis=function(id,on){
 var p=doc.products.filter(function(x){return x.id===id})[0];
 if(p){p.vis=on;pulseItem(id);renderLiveCanvas();schedulePublish()}
};
function swapInSubset(isSvc,id,dir){
 var subset=[];
 for(var i=0;i<doc.products.length;i++){
  var x=doc.products[i];
  var s=(x.tech==="service"||x.isService);
  if(s===isSvc)subset.push({idx:i,item:x});
 }
 var pos=-1;for(var j=0;j<subset.length;j++)if(subset[j].item.id===id){pos=j;break}
 var nx=pos+dir;if(pos<0||nx<0||nx>=subset.length)return;
 var a=subset[pos].idx,b=subset[nx].idx;
 var tmp=doc.products[a];doc.products[a]=doc.products[b];doc.products[b]=tmp;
 doc.products.forEach(function(p,k){p.sortOrder=k});
 pulseItem(id);renderLiveCanvas();schedulePublish();
}
window.edMoveProd=function(id,dir){swapInSubset(false,id,dir)};
window.edMoveSvc=function(id,dir){swapInSubset(true,id,dir)};
window.edDelProdQuick=function(id){
 var p=doc.products.filter(function(x){return x.id===id})[0];
 if(!p||!confirm('¿Eliminar "'+p.name+'" del catálogo?'))return;
 doc.products=doc.products.filter(function(x){return x.id!==id});
 renderLiveCanvas();renderBannerPicker();schedulePublish();toast("Producto eliminado");
};
window.edDelSvcQuick=function(id){
 var p=doc.products.filter(function(x){return x.id===id})[0];
 if(!p||!confirm('¿Eliminar servicio "'+p.name+'"?'))return;
 doc.products=doc.products.filter(function(x){return x.id!==id});
 delete doc.services.contracts[id];
 renderLiveCanvas();schedulePublish();toast("Servicio eliminado");
};
window.edDelBandQuick=function(id){
 if(!confirm("¿Eliminar este bloque destacado?"))return;
 doc.publicLook.pubFeatureBands=doc.publicLook.pubFeatureBands.filter(function(x){return x.id!==id});
 renderLiveCanvas();schedulePublish();toast("Bloque eliminado");
};
window.edOpenProdModal=function(id){
 editProdId=id||null;
 var p=id?doc.products.filter(function(x){return x.id===id})[0]:null;
 if($("edProdMTitle"))$("edProdMTitle").textContent=p?"Editar producto":"Nuevo producto";
 if($("epDelBtn"))$("epDelBtn").style.display=p?"":"none";
 var catSet={};(doc.cats||[]).forEach(function(c){if(c)catSet[c]=true});doc.products.forEach(function(x){if(x.stockCat)catSet[x.stockCat]=true});
 if($("epCatList"))$("epCatList").innerHTML=Object.keys(catSet).map(function(c){return '<option value="'+esc(c)+'">'}).join("");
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
 var id=editProdId||uid();
 var cat=($("epCat").value||"").trim();
 if(cat&&doc.cats.indexOf(cat)<0)doc.cats.push(cat);
 var obj={
  id:id,name:nm,stockCat:cat,desc:($("epDesc").value||"").trim(),
  tech:"laser",vis:$("epVis").checked,mode:$("epMode").value,price:Math.max(0,+$("epPrice").value||0),
  days:Math.max(1,+$("epDays").value||3),dep:Math.min(100,Math.max(0,+$("epDep").value||50)),
  img:draftProdImgs[0]||"",imgs:draftProdImgs.slice(),
  pubSizes:($("epSizes").value||"").split(",").map(function(x){return x.trim()}).filter(Boolean),
  badges:($("epBadges").value||"").split(",").map(function(x){return x.trim()}).filter(Boolean),
  pubColors:draftProdColors.filter(function(c){return (c.name||"").trim()})
 };
 if(editProdId){for(var i=0;i<doc.products.length;i++)if(doc.products[i].id===editProdId){obj.sortOrder=doc.products[i].sortOrder;doc.products[i]=obj;break}}
 else{obj.sortOrder=doc.products.length;doc.products.push(obj)}
 pulseItem(id);edCloseModal("edProdModal");renderLiveCanvas();renderBannerPicker();schedulePublish();toast("Producto actualizado en vivo ✓");
};
window.edDeleteProd=function(){
 if(!editProdId)return;doc.products=doc.products.filter(function(x){return x.id!==editProdId});
 edCloseModal("edProdModal");renderLiveCanvas();renderBannerPicker();schedulePublish();toast("Producto eliminado");
};

/* Servicios */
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
 pulseItem(id);edCloseModal("edSvcModal");renderLiveCanvas();schedulePublish();toast("Servicio actualizado en vivo ✓");
};
window.edDeleteSvc=function(){
 if(!editSvcId)return;doc.products=doc.products.filter(function(x){return x.id!==editSvcId});delete doc.services.contracts[editSvcId];
 edCloseModal("edSvcModal");renderLiveCanvas();schedulePublish();toast("Servicio eliminado");
};

/* Bloques destacados */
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
 var id=editBandId||uid();
 var obj={id:id,active:$("ebOn").checked,eyebrow:$("ebEye").value.trim(),bg:$("ebBg").value,title:t,desc:$("ebDesc").value.trim(),ctaText:$("ebCta").value.trim(),ctaWa:$("ebWa").value.trim(),cards:draftBandCards.filter(function(c){return (c.title||"").trim()||(c.desc||"").trim()})};
 var arr=doc.publicLook.pubFeatureBands;
 if(editBandId){for(var i=0;i<arr.length;i++)if(arr[i].id===editBandId){arr[i]=obj;break}}else arr.push(obj);
 pulseItem(id);edCloseModal("edBandModal");renderLiveCanvas();schedulePublish();toast("Bloque actualizado en vivo ✓");
};
window.edDeleteBand=function(){if(!editBandId)return;doc.publicLook.pubFeatureBands=doc.publicLook.pubFeatureBands.filter(function(x){return x.id!==editBandId});edCloseModal("edBandModal");renderLiveCanvas();schedulePublish()};
window.edToggleBand=function(id,on){var b=doc.publicLook.pubFeatureBands.filter(function(x){return x.id===id})[0];if(b){b.active=on;pulseItem(id);renderLiveCanvas();schedulePublish()}};
window.edMoveBand=function(i,d){var arr=doc.publicLook.pubFeatureBands,nx=i+d;if(nx<0||nx>=arr.length)return;var id=arr[i].id;var tmp=arr[i];arr[i]=arr[nx];arr[nx]=tmp;pulseItem(id);renderLiveCanvas();schedulePublish()};

/* Portada, Anuncios, Marca, Términos, Apariencia, Mantenimiento */
window.edUploadBannerImg=function(ev){
 var f=ev.target.files&&ev.target.files[0];ev.target.value="";if(!f)return;
 toast("Subiendo foto...");
 uploadPublicImage(f,"banner").then(function(url){doc.portfolio.unshift({id:uid(),title:"Portada",img:url});doc.publicLook.showPortfolio=true;renderBannerPicker();renderLiveCanvas();schedulePublish();toast("Foto agregada al banner ✓")}).catch(function(e){toast("Error: "+e.message)});
};
window.edDelBannerImg=function(i){doc.portfolio.splice(i,1);renderBannerPicker();renderLiveCanvas();schedulePublish()};
window.edToggleBannerPick=function(i){
 var c=bannerPickList[i];if(!c)return;
 var ix=-1;for(var k=0;k<doc.portfolio.length;k++)if(doc.portfolio[k].img===c.img){ix=k;break}
 if(ix>=0)doc.portfolio.splice(ix,1);else{doc.portfolio.unshift({id:uid(),title:c.title||"Producto",img:c.img});doc.publicLook.showPortfolio=true}
 renderBannerPicker();renderLiveCanvas();schedulePublish();
};
window.edSaveHeroFields=function(){
 var lk=doc.publicLook;
 lk.pubKicker=$("edKicker").value.trim();lk.pubMarqueeSpeed=+$("edSpeed").value||26;lk.pubSub=$("edSub").value.trim();
 lk.pubPhraseMode=$("edPhraseMode").value;lk.pubPhrases=$("edPhrases").value;lk.pubTickerMsgs=$("edTicker").value;lk.showPortfolio=$("edShowPort").checked;
 renderLiveCanvas();schedulePublish();
};
window.edSaveAnn=function(){
 var act=$("edAnnAct").value;
 doc.publicLook.annBanner={enabled:$("edAnnOn").checked,badge:$("edAnnBadge").value.trim(),action:act,text:$("edAnnTxt").value.trim(),bg:$("edAnnBg").value,color:$("edAnnCol").value,url:act==="url"?$("edAnnTarget").value.trim():"",waMsg:act!=="url"?$("edAnnTarget").value.trim():""};
 renderLiveCanvas();schedulePublish();
};
window.edUploadLogo=function(ev){
 var f=ev.target.files&&ev.target.files[0];ev.target.value="";if(!f)return;
 uploadPublicImage(f,"brand").then(function(url){doc.publicSettings.avatar=url;fillCfgFields();renderLiveCanvas();schedulePublish();toast("Logo actualizado ✓")}).catch(function(e){toast("Error: "+e.message)});
};
window.edClearLogo=function(){doc.publicSettings.avatar="";fillCfgFields();renderLiveCanvas();schedulePublish()};
window.edSaveBrand=function(){
 var s=doc.publicSettings;
 s.name=$("edName").value.trim()||"Nothink";s.wa=$("edWa").value.trim();s.depPct=Math.min(100,Math.max(0,+$("edDep").value||50));
 s.days=Math.max(1,+$("edDays").value||7);s.currency=$("edCur").value||"MXN";s.enabledCurrencies=[s.currency];
 doc.publicLook.date=$("edPriceDate").value||new Date().toISOString().slice(0,10);
 doc.publicLook.pubTerms=$("edTerms").value;
 applyLiveVisuals();renderLiveCanvas();schedulePublish();
};
window.edPriceToday=function(){var t=new Date().toISOString().slice(0,10);$("edPriceDate").value=t;doc.publicLook.date=t;renderLiveCanvas();schedulePublish();toast("Actualizado a hoy ✓")};
window.edSetVisual=function(key,val){
 doc.publicLook[key]=val;
 applyLiveVisuals();renderLiveCanvas();schedulePublish();
};
window.edSaveCustomColors=function(){
 doc.publicLook.theme="custom";
 doc.publicLook.customA=$("edColA").value;
 doc.publicLook.customA2=$("edColA2").value;
 applyLiveVisuals();renderLiveCanvas();schedulePublish();
};
window.edSaveDetFlags=function(){
 doc.publicLook.dep=$("edShowDep").checked;
 doc.publicLook.showWaFab=$("edShowWa").checked;
 applyLiveVisuals();renderLiveCanvas();schedulePublish();
};
window.edToggleMaintLive=function(cb){
 if(cb.checked&&!confirm("¿Apagar el catálogo público y mostrar la pantalla de mantenimiento a tus clientes?")){
  cb.checked=false;return;
 }
 window.edSaveMaint();
};
window.edSaveMaint=function(){
 doc.publicLook.maint={enabled:$("edMaintOn").checked,title:$("edMaintTitle").value.trim()||"Catálogo en mantenimiento",eta:$("edMaintEta").value.trim(),message:$("edMaintMsg").value.trim(),showWa:$("edMaintWa").checked};
 renderLiveCanvas();schedulePublish();
};
window.edAddFaq=function(){doc.publicLook.faqs.push({q:"",a:""});renderFaqs()};
window.edUpdFaq=function(i,k,v){if(doc.publicLook.faqs[i]){doc.publicLook.faqs[i][k]=v;renderLiveCanvas();schedulePublish()}};
window.edDelFaq=function(i){doc.publicLook.faqs.splice(i,1);renderFaqs();renderLiveCanvas();schedulePublish()};
window.edAddCombo=function(){doc.combos.push({id:uid(),name:"",price:0,desc:"",vis:true});renderCombos()};
window.edUpdCombo=function(i,k,v){if(doc.combos[i]){doc.combos[i][k]=v;renderLiveCanvas();schedulePublish()}};
window.edDelCombo=function(i){doc.combos.splice(i,1);renderCombos();renderLiveCanvas();schedulePublish()};
window.edAddReview=function(){doc.reviews.push({id:uid(),name:"",rating:5,text:"",status:"Aprobada"});renderRevs()};
window.edUpdRev=function(i,k,v){if(doc.reviews[i]){doc.reviews[i][k]=v;renderLiveCanvas();schedulePublish()}};
window.edDelRev=function(i){doc.reviews.splice(i,1);renderRevs();renderLiveCanvas();schedulePublish()};
window.edToggleAnRange=function(){anDays=anDays===30?7:30;loadAnalytics()};
window.edCopyShareUrl=function(){
 var u=$("edShareUrlTxt").textContent;
 if(navigator.clipboard)navigator.clipboard.writeText(u).then(function(){toast("Enlace copiado ✓")});
};
window.edExportJson=function(){
 try{
  var blob=new Blob([JSON.stringify(doc,null,2)],{type:"application/json"});
  var a=document.createElement("a");
  a.href=URL.createObjectURL(blob);
  a.download="nothink-catalogo-"+new Date().toISOString().slice(0,10)+".json";
  a.click();
  toast("Respaldo JSON descargado ✓");
 }catch(e){toast("No se pudo exportar")}
};

/* ===== PWA INSTALABLE + AVISO SIEMPRE VISIBLE EN WEB ===== */
function isEdStandalone(){
 try{return window.matchMedia("(display-mode: standalone)").matches||window.navigator.standalone===true}catch(e){return false}
}
function syncEdPwaButtons(){
 var inst=isEdStandalone();
 if($("edInstallBtn"))$("edInstallBtn").style.display=inst?"none":"";
 if($("edLoginInstallBtn"))$("edLoginInstallBtn").style.display=inst?"none":"";
 if($("edSetInstallBtn"))$("edSetInstallBtn").style.display=inst?"none":"";
 if($("edPwaBanner"))$("edPwaBanner").classList.toggle("on",!inst&&!pwaBannerDismissed);
}
window.edDismissPwaBanner=function(){
 pwaBannerDismissed=true;
 if($("edPwaBanner"))$("edPwaBanner").classList.remove("on");
};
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
  return '<div class="ed-pwa-step"><span class="ed-pwa-num">'+(i+1)+'</span><div>'+s+"</div></div>";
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
