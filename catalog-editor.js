/* Nothink Editor en vivo integrado v6.4 — Lazy-loaded dentro de index.html · 0 conexión con Taller */
(function(){
"use strict";
var SB_SESS_KEY="nothink_sb_session_v1";
var SB_BUCKET="nothink-media";
var THEME_NAMES={popcraft:"Pop Craft",midnight:"Midnight",aurora:"Esmeralda",graphite:"Grafito",indigo:"Índigo",ocean:"Océano",sunset:"Atardecer",velvet:"Amatista",rose:"Frambuesa",amber:"Ámbar"};
var SURF_LABELS={solid:"Sólido mate",soft:"Elevado suave",glass:"Glass Blur",crystal:"Cristal ultra",outline:"Contorno fino"};
var SHAD_LABELS={none:"Sin sombra",soft:"Sutil",medium:"Media",deep:"Profunda"};
var BG_LABELS={dots:"Puntitos",clean:"Limpio",aurora:"Aurora",grid:"Cuadrícula",prism:"Prisma",horizon:"Horizonte"};

var mounted=false,anDays=7,saveTimer=null,pushing=false,bannerPickList=[];
var editProdId=null,draftProdImgs=[],draftProdColors=[];
var editSvcId=null,draftSvcImgs=[],draftSvcExtras=[];
var editBandId=null,draftBandCards=[];

function $(id){return document.getElementById(id)}
function uid(){return Math.random().toString(36).slice(2,10)+Date.now().toString(36).slice(-4)}
function esc(s){return String(s==null?"":s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}
function ctx(){return window.__ntPub.getState()}
function toast(m){window.__ntPub.toast(m)}
function ensureStruct(st){
 if(!st.settings)st.settings={name:"Nothink",wa:"",avatar:"",days:7,depPct:50,currency:"MXN",enabledCurrencies:["MXN"],fxRates:{MXN:1}};
 if(!st.look)st.look={};
 if(!st.look.annBanner)st.look.annBanner={enabled:false,badge:"",text:"",bg:"#F2C230",color:"#16130F",action:"catalog",waMsg:"",url:""};
 if(!Array.isArray(st.look.pubFeatureBands))st.look.pubFeatureBands=[];
 if(!Array.isArray(st.look.faqs))st.look.faqs=[];
 if(!st.look.maint)st.look.maint={enabled:false,title:"Catálogo en mantenimiento",message:"Estamos actualizando nuestros productos y precios.",eta:"",showWa:true};
 if(!Array.isArray(st.cats))st.cats=[];
 if(!Array.isArray(st.products))st.products=[];
 if(!Array.isArray(st.combos))st.combos=[];
 if(!Array.isArray(st.portfolio))st.portfolio=[];
 if(!Array.isArray(st.reviews))st.reviews=[];
 if(!st.services)st.services={};
 if(!st.services.contracts)st.services.contracts={};
 return st;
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
 var c=ctx().cfg;
 var h={"Content-Type":"application/json","apikey":c.publishableKey,"Cache-Control":"no-cache, no-store, max-age=0"};
 if(jwt)h.Authorization="Bearer "+jwt;
 return h;
}
function ensureSess(){
 var s=loadSess();if(!s)return Promise.resolve(null);
 var now=Math.floor(Date.now()/1000);
 if(s.expires_at&&s.expires_at-now>90)return Promise.resolve(s);
 if(!s.refresh_token)return Promise.resolve(s);
 return fetch(ctx().cfg.url+"/auth/v1/token?grant_type=refresh_token",{method:"POST",headers:sbHdr(),body:JSON.stringify({refresh_token:s.refresh_token})})
  .then(function(r){if(!r.ok)throw new Error("refresh");return r.json()})
  .then(saveSess).catch(function(){saveSess(null);return null});
}
function compressWebp(file,maxDim){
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
function uploadImg(file,folder){
 var c=ctx().cfg;
 return ensureSess().then(function(s){
  if(!s)throw new Error("Inicia sesión primero");
  return compressWebp(file,1100).then(function(pk){
   var p=s.user.id+"/"+(folder||"catalog")+"/"+Date.now().toString(36)+"_"+Math.random().toString(36).slice(2,6)+"."+pk.ext;
   return fetch(c.url+"/storage/v1/object/"+SB_BUCKET+"/"+p,{
    method:"POST",
    headers:{"apikey":c.publishableKey,"Authorization":"Bearer "+s.access_token,"Content-Type":pk.blob.type,"x-upsert":"true"},
    body:pk.blob
   }).then(function(r){
    if(!r.ok)throw new Error("Storage HTTP "+r.status);
    return c.url+"/storage/v1/object/public/"+SB_BUCKET+"/"+p;
   });
  });
 });
}
function buildPayload(){
 var info=ctx(),st=ensureStruct(info.state);
 return {
  schema:"nothink_public_v1",
  publishedAt:new Date().toISOString(),
  appVersion:info.APP_VERSION,
  publicSettings:st.settings,
  publicLook:st.look,
  cats:st.cats,
  products:st.products,
  combos:st.combos,
  portfolio:st.portfolio,
  reviews:st.reviews,
  topClients:st.topClients||[],
  services:st.services
 };
}
function schedulePublish(){
 window.__ntPub.syncPillState("dirty");
 if(saveTimer)clearTimeout(saveTimer);
 saveTimer=setTimeout(function(){publish(true)},900);
}
function publish(silent){
 if(pushing)return Promise.resolve(false);
 return ensureSess().then(function(s){
  if(!s){openModal("login");return false}
  pushing=true;window.__ntPub.syncPillState("saving");
  var pl=buildPayload();
  var h=Object.assign({"Prefer":"resolution=merge-duplicates,return=minimal"},sbHdr(s.access_token));
  return fetch(ctx().cfg.url+"/rest/v1/nothink_public_catalog?on_conflict=id",{
   method:"POST",headers:h,
   body:JSON.stringify({id:"main",owner_id:s.user.id,payload:pl,updated_at:pl.publishedAt})
  }).then(function(r){
   if(!r.ok)throw new Error("HTTP "+r.status);
   window.__ntPub.syncPillState("saved");
   if(!silent)toast("Publicado en nothink.cc ✓");
   return true;
  }).catch(function(err){
   window.__ntPub.syncPillState("dirty");
   if(!silent)toast("Error al publicar: "+(err.message||"conexión"));
   return false;
  }).finally(function(){pushing=false});
 });
}

function mountUI(){
 if(mounted)return;mounted=true;
 var root=document.createElement("div");
 root.id="ceRoot";root.className="ce-root";
 root.innerHTML=
  /* Panel Configuración 3 pestañas estilo Taller */
  '<aside class="ce-settings" id="ceSettingsPanel" aria-label="Configuración del catálogo">'+
   '<div class="ce-set-top"><button class="ce-back-btn" type="button" onclick="window.__ntEditor.toggleSettings(false)">← Volver al catálogo</button></div>'+
   '<div class="ce-set-scroll">'+
    '<div class="ce-zhead"><div class="ce-zstep">CATÁLOGO</div><h2 class="ce-ztitle">Configuración</h2><p class="ce-zdesc">Todo se refleja en vivo y se publica en nothink.cc.</p></div>'+
    '<div class="ed-mac-strip" id="ceSetStrip">'+
     '<button class="ed-mac-btn on" data-set="catalog" type="button" onclick="window.__ntEditor.setTab(\'catalog\')"><span class="mico">🛍️</span><strong>Catálogo</strong></button>'+
     '<button class="ed-mac-btn" data-set="theme" type="button" onclick="window.__ntEditor.setTab(\'theme\')"><span class="mico">🎨</span><strong>Apariencia</strong></button>'+
     '<button class="ed-mac-btn" data-set="analytics" type="button" onclick="window.__ntEditor.setTab(\'analytics\')"><span class="mico">📊</span><strong>Analítica</strong></button>'+
    '</div>'+
    '<div class="ed-set-panel on" id="ceSet-catalog">'+
     '<div class="ed-oui-grp">'+
      '<button class="ed-emp-row" type="button" onclick="window.__ntEditor.openModal(\'brand\')"><div class="ed-emp-l"><span class="ed-acc-ico">🏷️</span><div class="ed-emp-t"><b>Marca y contacto</b><span>Logo, nombre, WhatsApp y moneda</span></div></div><span class="ed-chev">›</span></button>'+
      '<button class="ed-emp-row" type="button" onclick="window.__ntEditor.openModal(\'hero\')"><div class="ed-emp-l"><span class="ed-acc-ico">🖼️</span><div class="ed-emp-t"><b>Portada y banner</b><span>Fotos, título, velocidad y cinta</span></div></div><span class="ed-chev">›</span></button>'+
      '<button class="ed-emp-row" type="button" onclick="window.__ntEditor.openModal(\'ann\')"><div class="ed-emp-l"><span class="ed-acc-ico">📢</span><div class="ed-emp-t"><b>Banner de anuncios</b><span>Franja superior, colores y acción</span></div></div><span class="ed-chev">›</span></button>'+
      '<button class="ed-emp-row" type="button" onclick="window.__ntEditor.openModal(\'terms\')"><div class="ed-emp-l"><span class="ed-acc-ico">📜</span><div class="ed-emp-t"><b>Términos y precios</b><span>Anticipo, vigencia y políticas</span></div></div><span class="ed-chev">›</span></button>'+
      '<button class="ed-emp-row" type="button" onclick="window.__ntEditor.openModal(\'extras\')"><div class="ed-emp-l"><span class="ed-acc-ico">🎁</span><div class="ed-emp-t"><b>Combos, reseñas y FAQs</b><span>Paquetes, opiniones y preguntas</span></div></div><span class="ed-chev">›</span></button>'+
      '<button class="ed-emp-row" type="button" onclick="window.__ntEditor.openModal(\'maint\')"><div class="ed-emp-l"><span class="ed-acc-ico">🚧</span><div class="ed-emp-t"><b>Modo mantenimiento</b><span id="ceMaintRowSub">Catálogo público encendido</span></div></div><span class="ed-chev">›</span></button>'+
     '</div>'+
    '</div>'+
    '<div class="ed-set-panel" id="ceSet-theme">'+
     '<div class="ed-ap-prev"><div class="ed-ap-prev-l"><span class="ed-ap-prev-k">Vista previa en vivo</span><div class="ed-ap-prev-t" id="ceApPrevTitle">Nothink · Pop Craft</div><div class="ed-ap-prev-s" id="ceApPrevSub">Sólido mate · Puntitos · Claro</div></div><div class="ed-ap-prev-r"><span class="bg ok">En vivo</span></div></div>'+
     '<div class="ed-oui-grp">'+
      '<button class="ed-emp-row" type="button" onclick="window.__ntEditor.openModal(\'apMode\')"><div class="ed-emp-l"><span class="ed-acc-ico">🌓</span><div class="ed-emp-t"><b>Modo visual</b><span id="ceApModeSub">Claro, sólido mate y sombra media</span></div></div><span class="ed-chev">›</span></button>'+
      '<button class="ed-emp-row" type="button" onclick="window.__ntEditor.openModal(\'apTheme\')"><div class="ed-emp-l"><span class="ed-acc-ico">🎨</span><div class="ed-emp-t"><b>Paleta de color</b><span id="ceApThemeSub">Pop Craft</span></div></div><span class="ed-chev">›</span></button>'+
      '<button class="ed-emp-row" type="button" onclick="window.__ntEditor.openModal(\'apBg\')"><div class="ed-emp-l"><span class="ed-acc-ico">🌌</span><div class="ed-emp-t"><b>Efecto de fondo</b><span id="ceApBgSub">Puntitos</span></div></div><span class="ed-chev">›</span></button>'+
      '<button class="ed-emp-row" type="button" onclick="window.__ntEditor.openModal(\'apDet\')"><div class="ed-emp-l"><span class="ed-acc-ico">✨</span><div class="ed-emp-t"><b>Partículas y opciones</b><span id="ceApDetSub">Anticipos y botón WhatsApp</span></div></div><span class="ed-chev">›</span></button>'+
     '</div>'+
    '</div>'+
    '<div class="ed-set-panel" id="ceSet-analytics">'+
     '<div class="ed-card"><div class="ed-sec-hd" style="margin-bottom:10px"><div><h3>Analítica en vivo</h3><p>Eventos reales en Supabase</p></div><button class="p2 sm mono" id="ceAnRangeBtn" type="button" onclick="window.__ntEditor.toggleAnRange()">7d</button></div>'+
      '<div class="ed-kpi-grid"><div class="ed-kpi"><span>Visitas</span><b class="mono" id="ceAnVisits">0</b></div><div class="ed-kpi"><span>Vistas prod.</span><b class="mono" id="ceAnViews">0</b></div><div class="ed-kpi"><span>WhatsApp</span><b class="mono" id="ceAnWa">0</b></div><div class="ed-kpi"><span>Compartidos</span><b class="mono" id="ceAnShares">0</b></div></div>'+
      '<div id="ceAnTop" class="ed-list" style="margin-top:12px"></div></div>'+
     '<div class="ed-card" style="text-align:center"><h3>Compartir catálogo</h3><div class="ed-qr-wrap"><img id="ceQrImg" src="" alt="QR"></div><div class="ed-url mono" id="ceShareUrlTxt">https://nothink.cc/</div><div class="ed-row-acts" style="justify-content:center;margin-top:12px"><button class="p2 sm" type="button" onclick="window.__ntEditor.copyUrl()">📋 Copiar enlace</button></div></div>'+
     '<div class="ed-card"><div class="ed-sec-hd" style="margin-bottom:10px"><div><h3>Nube y respaldo</h3><p>Versión <span class="mono">'+esc(ctx().APP_VERSION)+'</span> · Supabase</p></div></div>'+
      '<div class="fg" style="gap:8px"><button class="p1" type="button" style="width:100%" onclick="window.__ntEditor.publish()">🔄 Publicar y sincronizar ahora</button><button class="p2" type="button" style="width:100%" onclick="window.__ntEditor.exportJson()">💾 Exportar respaldo JSON</button><button class="gh" type="button" style="color:var(--b)" onclick="window.__ntEditor.signOut()">Cerrar sesión</button></div></div>'+
    '</div>'+
   '</div>'+
  '</aside>'+

  /* LOGIN MODAL */
  '<div class="modal" id="ceLoginModal" onclick="if(event.target===this)window.__ntEditor.closeModal(\'ceLoginModal\')">'+
   '<div class="mbox" style="max-width:400px"><div class="m-hd"><h3>🔐 Acceso al editor</h3><button class="ic" type="button" onclick="window.__ntEditor.closeModal(\'ceLoginModal\')">✕</button></div>'+
   '<p class="dd">Inicia sesión con tu cuenta Supabase para editar el catálogo en vivo.</p>'+
   '<form class="fg" onsubmit="window.__ntEditor.signIn(event)">'+
    '<div><label class="lb">Correo</label><input id="ceEmail" class="fd" type="email" autocomplete="username" required></div>'+
    '<div><label class="lb">Contraseña</label><input id="cePass" class="fd" type="password" autocomplete="current-password" required></div>'+
    '<div class="ed-err" id="ceLoginErr" style="display:none"></div>'+
    '<button class="p1" type="submit" id="ceLoginBtn">Entrar y editar en vivo</button>'+
   '</form></div></div>'+

  /* MODAL PRODUCTO */
  '<div class="modal" id="ceProdModal" onclick="if(event.target===this)window.__ntEditor.closeModal(\'ceProdModal\')">'+
   '<div class="mbox"><div class="m-hd"><h3 id="ceProdTitle">Nuevo producto</h3><button class="ic" type="button" onclick="window.__ntEditor.closeModal(\'ceProdModal\')">✕</button></div>'+
   '<div class="fg"><div class="ed-sw-row"><span>Visible en catálogo</span><input class="nt-sw" id="cePVis" type="checkbox" checked></div>'+
    '<div class="fg two"><div><label class="lb">Nombre</label><input id="cePName" class="fd"></div><div><label class="lb">Categoría</label><input id="cePCat" class="fd" list="ceCatList"><datalist id="ceCatList"></datalist></div></div>'+
    '<div><label class="lb">Descripción breve</label><textarea id="cePDesc" class="fd" style="min-height:68px"></textarea></div>'+
    '<div><div class="ed-sec-hd" style="margin-bottom:6px"><label class="lb" style="margin:0">Fotos</label><label class="p2 sm" style="cursor:pointer">+ Subir<input type="file" accept="image/*" multiple style="display:none" onchange="window.__ntEditor.uploadProdImgs(event)"></label></div><div class="ed-img-grid" id="cePImgs"></div></div>'+
    '<div class="fg two"><div><label class="lb">Modo de precio</label><select id="cePMode" class="fd"><option value="from">Desde</option><option value="fixed">Precio fijo</option><option value="quote">A cotizar</option></select></div>'+
     '<div><label class="lb">Precio ($)</label><input id="cePPrice" class="fd mono" type="number" min="0" step="1"></div>'+
     '<div><label class="lb">Entrega (días)</label><input id="cePDays" class="fd mono" type="number" min="1" value="3"></div>'+
     '<div><label class="lb">Anticipo (%)</label><input id="cePDep" class="fd mono" type="number" min="0" max="100" value="50"></div></div>'+
    '<div><label class="lb">Tamaños disponibles (separados por coma)</label><input id="cePSizes" class="fd"></div>'+
    '<div><label class="lb">Etiquetas / badges (separadas por coma)</label><input id="cePBadges" class="fd"></div>'+
    '<div><div class="ed-sec-hd" style="margin-bottom:6px"><label class="lb" style="margin:0">Colores disponibles</label><button class="p2 sm" type="button" onclick="window.__ntEditor.addProdColor()">+ Color</button></div><div id="cePColors" class="fg"></div></div>'+
   '</div><div class="mact"><button class="gh" id="cePDelBtn" type="button" style="display:none;color:var(--b);margin-right:auto" onclick="window.__ntEditor.deleteEditingProd()">🗑️ Eliminar</button><button class="p2" type="button" onclick="window.__ntEditor.closeModal(\'ceProdModal\')">Cancelar</button><button class="p1" type="button" onclick="window.__ntEditor.saveProd()">Guardar</button></div></div></div>'+

  /* MODAL SERVICIO */
  '<div class="modal" id="ceSvcModal" onclick="if(event.target===this)window.__ntEditor.closeModal(\'ceSvcModal\')">'+
   '<div class="mbox"><div class="m-hd"><h3 id="ceSvcTitle">Nuevo servicio</h3><button class="ic" type="button" onclick="window.__ntEditor.closeModal(\'ceSvcModal\')">✕</button></div>'+
   '<div class="fg"><div class="ed-sw-row"><span>Visible en catálogo</span><input class="nt-sw" id="ceSVis" type="checkbox" checked></div>'+
    '<div class="fg two"><div><label class="lb">Nombre</label><input id="ceSName" class="fd"></div><div><label class="lb">Modalidad</label><input id="ceSUnit" class="fd"></div></div>'+
    '<div><label class="lb">Descripción</label><textarea id="ceSDesc" class="fd" style="min-height:68px"></textarea></div>'+
    '<div><div class="ed-sec-hd" style="margin-bottom:6px"><label class="lb" style="margin:0">Fotos</label><label class="p2 sm" style="cursor:pointer">+ Subir<input type="file" accept="image/*" multiple style="display:none" onchange="window.__ntEditor.uploadSvcImgs(event)"></label></div><div class="ed-img-grid" id="ceSImgs"></div></div>'+
    '<div class="fg two"><div><label class="lb">Precio base ($)</label><input id="ceSPrice" class="fd mono" type="number" min="0"></div><div><label class="lb">Anticipo (%)</label><input id="ceSDep" class="fd mono" type="number" min="0" max="100" value="50"></div></div>'+
    '<div><div class="ed-sec-hd" style="margin-bottom:6px"><label class="lb" style="margin:0">Extras opcionales</label><button class="p2 sm" type="button" onclick="window.__ntEditor.addSvcExtra()">+ Extra</button></div><div id="ceSExtras" class="fg"></div></div>'+
    '<div class="ed-sw-row"><span>Mostrar botón de contrato</span><input class="nt-sw" id="ceSShowC" type="checkbox" checked></div>'+
    '<div><label class="lb">Texto del contrato</label><textarea id="ceSContract" class="fd" style="min-height:110px"></textarea></div>'+
   '</div><div class="mact"><button class="gh" id="ceSDelBtn" type="button" style="display:none;color:var(--b);margin-right:auto" onclick="window.__ntEditor.deleteEditingSvc()">🗑️ Eliminar</button><button class="p2" type="button" onclick="window.__ntEditor.closeModal(\'ceSvcModal\')">Cancelar</button><button class="p1" type="button" onclick="window.__ntEditor.saveSvc()">Guardar</button></div></div></div>'+

  /* MODAL BLOQUE */
  '<div class="modal" id="ceBandModal" onclick="if(event.target===this)window.__ntEditor.closeModal(\'ceBandModal\')">'+
   '<div class="mbox"><div class="m-hd"><h3>Bloque destacado</h3><button class="ic" type="button" onclick="window.__ntEditor.closeModal(\'ceBandModal\')">✕</button></div>'+
   '<div class="fg"><div class="ed-sw-row"><span>Visible en catálogo</span><input class="nt-sw" id="ceBOn" type="checkbox" checked></div>'+
    '<div class="fg two"><div><label class="lb">Etiqueta superior</label><input id="ceBEye" class="fd"></div><div><label class="lb">Fondo</label><select id="ceBBg" class="fd"><option value="sky">Celeste</option><option value="cream">Crema</option><option value="mint">Menta</option><option value="rose">Rosa</option><option value="lav">Lavanda</option><option value="yellow">Amarillo</option></select></div></div>'+
    '<div><label class="lb">Título</label><input id="ceBTitle" class="fd"></div>'+
    '<div><label class="lb">Descripción</label><textarea id="ceBDesc" class="fd" style="min-height:60px"></textarea></div>'+
    '<div class="fg two"><div><label class="lb">Texto del botón</label><input id="ceBCta" class="fd"></div><div><label class="lb">Mensaje WhatsApp</label><input id="ceBWa" class="fd"></div></div>'+
    '<div><div class="ed-sec-hd" style="margin-bottom:6px"><label class="lb" style="margin:0">Tarjetas</label><button class="p2 sm" type="button" onclick="window.__ntEditor.addBandCard()">+ Tarjeta</button></div><div id="ceBCards" class="fg"></div></div>'+
   '</div><div class="mact"><button class="gh" id="ceBDelBtn" type="button" style="display:none;color:var(--b);margin-right:auto" onclick="window.__ntEditor.deleteEditingBand()">🗑️ Eliminar</button><button class="p2" type="button" onclick="window.__ntEditor.closeModal(\'ceBandModal\')">Cancelar</button><button class="p1" type="button" onclick="window.__ntEditor.saveBand()">Guardar</button></div></div></div>'+

  /* BURBUJA MARCA */
  '<div class="modal" id="ceBrandModal" onclick="if(event.target===this)window.__ntEditor.closeModal(\'ceBrandModal\')">'+
   '<div class="mbox"><div class="m-hd"><h3>Marca y contacto</h3><button class="ic" type="button" onclick="window.__ntEditor.closeModal(\'ceBrandModal\')">✕</button></div>'+
   '<div class="fg"><div class="ed-logo-row"><div class="ed-logo-prev" id="ceLogoPrev">N</div><div style="display:flex;gap:8px;flex-wrap:wrap"><label class="p2 sm" style="cursor:pointer">📷 Subir logo<input type="file" accept="image/*" style="display:none" onchange="window.__ntEditor.uploadLogo(event)"></label><button class="gh sm" type="button" style="color:var(--b)" onclick="window.__ntEditor.clearLogo()">Quitar</button></div></div>'+
    '<div class="fg two"><div><label class="lb">Nombre de marca</label><input id="ceName" class="fd" oninput="window.__ntEditor.saveBrand()"></div><div><label class="lb">WhatsApp (10 dígitos o 52)</label><input id="ceWa" class="fd mono" oninput="window.__ntEditor.saveBrand()"></div>'+
    '<div><label class="lb">Moneda principal</label><select id="ceCur" class="fd" onchange="window.__ntEditor.saveBrand()"><option value="MXN">MXN ($)</option><option value="USD">USD (US$)</option><option value="EUR">EUR (€)</option></select></div></div>'+
   '</div><div class="mact"><button class="p1" type="button" style="width:100%" onclick="window.__ntEditor.closeModal(\'ceBrandModal\')">Listo ✓</button></div></div></div>'+

  /* BURBUJA HERO */
  '<div class="modal" id="ceHeroModal" onclick="if(event.target===this)window.__ntEditor.closeModal(\'ceHeroModal\')">'+
   '<div class="mbox"><div class="m-hd"><h3>Portada y banner</h3><button class="ic" type="button" onclick="window.__ntEditor.closeModal(\'ceHeroModal\')">✕</button></div>'+
   '<div class="fg"><div class="ed-sec-hd"><label class="lb" style="margin:0">Fotos activas en el banner</label><label class="p1 sm" style="cursor:pointer">+ Subir foto<input type="file" accept="image/*" style="display:none" onchange="window.__ntEditor.uploadBanner(event)"></label></div>'+
    '<div class="ed-img-grid" id="ceBannerImgs"></div>'+
    '<label class="lb" style="margin-top:6px">Elegir de tus productos</label><div class="ed-img-grid" id="ceBannerPick"></div>'+
    '<div class="ed-sw-row"><span>Mostrar fotos en el banner</span><input class="nt-sw" id="ceShowPort" type="checkbox" onchange="window.__ntEditor.saveHero()"></div>'+
    '<div class="fg two"><div><label class="lb">Etiqueta superior</label><input id="ceKicker" class="fd" oninput="window.__ntEditor.saveHero()"></div><div><label class="lb">Velocidad</label><select id="ceSpeed" class="fd" onchange="window.__ntEditor.saveHero()"><option value="38">Suave / lenta</option><option value="26">Normal</option><option value="17">Ágil / rápida</option></select></div></div>'+
    '<div><label class="lb">Subtítulo opcional</label><input id="ceSub" class="fd" oninput="window.__ntEditor.saveHero()"></div>'+
    '<div><label class="lb">Modo de frases</label><select id="cePhraseMode" class="fd" onchange="window.__ntEditor.saveHero()"><option value="auto">Automáticas</option><option value="mix">Combinar</option><option value="custom">Solo mías</option></select></div>'+
    '<div><label class="lb">Frases del título (una por línea)</label><textarea id="cePhrases" class="fd" style="min-height:68px" oninput="window.__ntEditor.saveHero()"></textarea></div>'+
    '<div><label class="lb">Mensajes de la cinta (uno por línea)</label><textarea id="ceTicker" class="fd" style="min-height:76px" oninput="window.__ntEditor.saveHero()"></textarea></div>'+
   '</div><div class="mact"><button class="p1" type="button" style="width:100%" onclick="window.__ntEditor.closeModal(\'ceHeroModal\')">Listo ✓</button></div></div></div>'+

  /* BURBUJA ANUNCIO */
  '<div class="modal" id="ceAnnModal" onclick="if(event.target===this)window.__ntEditor.closeModal(\'ceAnnModal\')">'+
   '<div class="mbox"><div class="m-hd"><h3>Banner de anuncios</h3><button class="ic" type="button" onclick="window.__ntEditor.closeModal(\'ceAnnModal\')">✕</button></div>'+
   '<div class="fg"><div class="ed-sw-row"><span>Activar anuncio</span><input class="nt-sw" id="ceAnnOn" type="checkbox" onchange="window.__ntEditor.saveAnn()"></div>'+
    '<div class="fg two"><div><label class="lb">Etiqueta corta</label><input id="ceAnnBadge" class="fd" oninput="window.__ntEditor.saveAnn()"></div><div><label class="lb">Acción al tocar</label><select id="ceAnnAct" class="fd" onchange="window.__ntEditor.saveAnn()"><option value="catalog">Bajar a productos</option><option value="wa">Abrir WhatsApp</option><option value="url">Abrir enlace</option></select></div></div>'+
    '<div><label class="lb">Texto</label><input id="ceAnnTxt" class="fd" oninput="window.__ntEditor.saveAnn()"></div>'+
    '<div class="fg two"><div><label class="lb">Fondo</label><input id="ceAnnBg" class="fd" type="color" style="padding:4px" onchange="window.__ntEditor.saveAnn()"></div><div><label class="lb">Texto</label><input id="ceAnnCol" class="fd" type="color" style="padding:4px" onchange="window.__ntEditor.saveAnn()"></div></div>'+
    '<div><label class="lb">Mensaje WhatsApp / URL</label><input id="ceAnnTarget" class="fd" oninput="window.__ntEditor.saveAnn()"></div>'+
   '</div><div class="mact"><button class="p1" type="button" style="width:100%" onclick="window.__ntEditor.closeModal(\'ceAnnModal\')">Listo ✓</button></div></div></div>'+

  /* BURBUJA TÉRMINOS */
  '<div class="modal" id="ceTermsModal" onclick="if(event.target===this)window.__ntEditor.closeModal(\'ceTermsModal\')">'+
   '<div class="mbox"><div class="m-hd"><h3>Términos y precios</h3><button class="ic" type="button" onclick="window.__ntEditor.closeModal(\'ceTermsModal\')">✕</button></div>'+
   '<div class="fg"><div class="fg two"><div><label class="lb">Anticipo (%)</label><input id="ceDep" class="fd mono" type="number" min="0" max="100" oninput="window.__ntEditor.saveBrand()"></div><div><label class="lb">Vigencia (días)</label><input id="ceDays" class="fd mono" type="number" min="1" oninput="window.__ntEditor.saveBrand()"></div></div>'+
    '<div><label class="lb">Fecha precios vigentes</label><div style="display:flex;gap:6px"><input id="cePriceDate" class="fd" type="date" onchange="window.__ntEditor.saveBrand()"><button class="p2 sm" type="button" onclick="window.__ntEditor.priceToday()">Hoy</button></div></div>'+
    '<div><label class="lb">Términos y condiciones</label><textarea id="ceTerms" class="fd" style="min-height:110px" oninput="window.__ntEditor.saveBrand()"></textarea></div>'+
   '</div><div class="mact"><button class="p1" type="button" style="width:100%" onclick="window.__ntEditor.closeModal(\'ceTermsModal\')">Listo ✓</button></div></div></div>'+

  /* BURBUJA EXTRAS */
  '<div class="modal" id="ceExtrasModal" onclick="if(event.target===this)window.__ntEditor.closeModal(\'ceExtrasModal\')">'+
   '<div class="mbox"><div class="m-hd"><h3>Combos, reseñas y FAQs</h3><button class="ic" type="button" onclick="window.__ntEditor.closeModal(\'ceExtrasModal\')">✕</button></div>'+
   '<div class="fg" style="gap:16px">'+
    '<div><div class="ed-sec-hd" style="margin-bottom:8px"><label class="lb" style="margin:0">Combos especiales</label><button class="p2 sm" type="button" onclick="window.__ntEditor.addCombo()">+ Combo</button></div><div id="ceCombosList" class="fg"></div></div>'+
    '<div><div class="ed-sec-hd" style="margin-bottom:8px"><label class="lb" style="margin:0">Preguntas frecuentes</label><button class="p2 sm" type="button" onclick="window.__ntEditor.addFaq()">+ Pregunta</button></div><div id="ceFaqsList" class="fg"></div></div>'+
    '<div><div class="ed-sec-hd" style="margin-bottom:8px"><label class="lb" style="margin:0">Reseñas visibles</label><button class="p2 sm" type="button" onclick="window.__ntEditor.addRev()">+ Reseña</button></div><div id="ceRevsList" class="fg"></div></div>'+
   '</div><div class="mact"><button class="p1" type="button" style="width:100%" onclick="window.__ntEditor.closeModal(\'ceExtrasModal\')">Listo ✓</button></div></div></div>'+

  /* BURBUJA MANTENIMIENTO */
  '<div class="modal" id="ceMaintModal" onclick="if(event.target===this)window.__ntEditor.closeModal(\'ceMaintModal\')">'+
   '<div class="mbox"><div class="m-hd"><h3>Modo mantenimiento</h3><button class="ic" type="button" onclick="window.__ntEditor.closeModal(\'ceMaintModal\')">✕</button></div>'+
   '<div class="fg"><div class="ed-sw-row"><span>Apagar catálogo público</span><input class="nt-sw" id="ceMaintOn" type="checkbox" onchange="window.__ntEditor.toggleMaint(this)"></div>'+
    '<div class="fg two"><div><label class="lb">Título</label><input id="ceMaintTitle" class="fd" oninput="window.__ntEditor.saveMaint()"></div><div><label class="lb">Vuelve aprox.</label><input id="ceMaintEta" class="fd" oninput="window.__ntEditor.saveMaint()"></div></div>'+
    '<div><label class="lb">Mensaje</label><textarea id="ceMaintMsg" class="fd" style="min-height:66px" oninput="window.__ntEditor.saveMaint()"></textarea></div>'+
    '<div class="ed-sw-row"><span>Mostrar botón de WhatsApp</span><input class="nt-sw" id="ceMaintWa" type="checkbox" onchange="window.__ntEditor.saveMaint()"></div>'+
   '</div><div class="mact"><button class="p1" type="button" style="width:100%" onclick="window.__ntEditor.closeModal(\'ceMaintModal\')">Listo ✓</button></div></div></div>'+

  /* 4 BURBUJAS APARIENCIA */
  '<div class="modal" id="ceApModeModal" onclick="if(event.target===this)window.__ntEditor.closeModal(\'ceApModeModal\')">'+
   '<div class="mbox" style="max-width:460px"><div class="m-hd"><h3>Modo visual</h3><button class="ic" type="button" onclick="window.__ntEditor.closeModal(\'ceApModeModal\')">✕</button></div>'+
   '<div class="fg"><div><label class="lb">Tema por defecto</label><div class="ed-opt-grid two" id="ceOptMode"><button class="ed-opt-btn" type="button" data-val="light" onclick="window.__ntEditor.setVisual(\'pubMode\',\'light\')">Claro</button><button class="ed-opt-btn" type="button" data-val="dark" onclick="window.__ntEditor.setVisual(\'pubMode\',\'dark\')">Oscuro OLED</button></div></div>'+
    '<div><label class="lb">Estilo de cuadros</label><div class="ed-opt-grid two" id="ceOptSurface"><button class="ed-opt-btn" type="button" data-val="solid" onclick="window.__ntEditor.setVisual(\'surface\',\'solid\')">Sólido mate</button><button class="ed-opt-btn" type="button" data-val="soft" onclick="window.__ntEditor.setVisual(\'surface\',\'soft\')">Elevado suave</button><button class="ed-opt-btn" type="button" data-val="glass" onclick="window.__ntEditor.setVisual(\'surface\',\'glass\')">Glass Blur</button><button class="ed-opt-btn" type="button" data-val="crystal" onclick="window.__ntEditor.setVisual(\'surface\',\'crystal\')">Cristal ultra</button><button class="ed-opt-btn" type="button" data-val="outline" onclick="window.__ntEditor.setVisual(\'surface\',\'outline\')">Contorno fino</button></div></div>'+
    '<div><label class="lb">Sombras</label><div class="ed-opt-grid two" id="ceOptShadow"><button class="ed-opt-btn" type="button" data-val="none" onclick="window.__ntEditor.setVisual(\'shadow\',\'none\')">Sin sombra</button><button class="ed-opt-btn" type="button" data-val="soft" onclick="window.__ntEditor.setVisual(\'shadow\',\'soft\')">Sutil</button><button class="ed-opt-btn" type="button" data-val="medium" onclick="window.__ntEditor.setVisual(\'shadow\',\'medium\')">Media</button><button class="ed-opt-btn" type="button" data-val="deep" onclick="window.__ntEditor.setVisual(\'shadow\',\'deep\')">Profunda</button></div></div>'+
   '</div><div class="mact"><button class="p1" type="button" style="width:100%" onclick="window.__ntEditor.closeModal(\'ceApModeModal\')">Listo ✓</button></div></div></div>'+

  '<div class="modal" id="ceApThemeModal" onclick="if(event.target===this)window.__ntEditor.closeModal(\'ceApThemeModal\')">'+
   '<div class="mbox" style="max-width:460px"><div class="m-hd"><h3>Paleta de color</h3><button class="ic" type="button" onclick="window.__ntEditor.closeModal(\'ceApThemeModal\')">✕</button></div>'+
   '<div class="fg"><div class="ed-opt-grid two" id="ceOptTheme">'+
    '<button class="ed-opt-btn" type="button" data-val="popcraft" onclick="window.__ntEditor.setVisual(\'theme\',\'popcraft\')">Pop Craft</button>'+
    '<button class="ed-opt-btn" type="button" data-val="midnight" onclick="window.__ntEditor.setVisual(\'theme\',\'midnight\')">Midnight</button>'+
    '<button class="ed-opt-btn" type="button" data-val="aurora" onclick="window.__ntEditor.setVisual(\'theme\',\'aurora\')">Esmeralda</button>'+
    '<button class="ed-opt-btn" type="button" data-val="graphite" onclick="window.__ntEditor.setVisual(\'theme\',\'graphite\')">Grafito</button>'+
    '<button class="ed-opt-btn" type="button" data-val="indigo" onclick="window.__ntEditor.setVisual(\'theme\',\'indigo\')">Índigo</button>'+
    '<button class="ed-opt-btn" type="button" data-val="ocean" onclick="window.__ntEditor.setVisual(\'theme\',\'ocean\')">Océano</button>'+
    '<button class="ed-opt-btn" type="button" data-val="sunset" onclick="window.__ntEditor.setVisual(\'theme\',\'sunset\')">Atardecer</button>'+
    '<button class="ed-opt-btn" type="button" data-val="velvet" onclick="window.__ntEditor.setVisual(\'theme\',\'velvet\')">Amatista</button>'+
    '<button class="ed-opt-btn" type="button" data-val="rose" onclick="window.__ntEditor.setVisual(\'theme\',\'rose\')">Frambuesa</button>'+
    '<button class="ed-opt-btn" type="button" data-val="amber" onclick="window.__ntEditor.setVisual(\'theme\',\'amber\')">Ámbar</button>'+
    '<button class="ed-opt-btn" type="button" data-val="custom" onclick="window.__ntEditor.setVisual(\'theme\',\'custom\')">Personalizado</button>'+
   '</div><div class="fg two" style="margin-top:4px"><div><label class="lb">Color principal</label><input id="ceColA" class="fd" type="color" style="padding:4px" oninput="window.__ntEditor.saveCustomColors()"></div><div><label class="lb">Color secundario</label><input id="ceColA2" class="fd" type="color" style="padding:4px" oninput="window.__ntEditor.saveCustomColors()"></div></div></div>'+
   '<div class="mact"><button class="p1" type="button" style="width:100%" onclick="window.__ntEditor.closeModal(\'ceApThemeModal\')">Listo ✓</button></div></div></div>'+

  '<div class="modal" id="ceApBgModal" onclick="if(event.target===this)window.__ntEditor.closeModal(\'ceApBgModal\')">'+
   '<div class="mbox" style="max-width:460px"><div class="m-hd"><h3>Efecto de fondo</h3><button class="ic" type="button" onclick="window.__ntEditor.closeModal(\'ceApBgModal\')">✕</button></div>'+
   '<div class="ed-opt-grid two" id="ceOptBg">'+
    '<button class="ed-opt-btn" type="button" data-val="dots" onclick="window.__ntEditor.setVisual(\'bg\',\'dots\')">Puntitos</button>'+
    '<button class="ed-opt-btn" type="button" data-val="clean" onclick="window.__ntEditor.setVisual(\'bg\',\'clean\')">Limpio</button>'+
    '<button class="ed-opt-btn" type="button" data-val="aurora" onclick="window.__ntEditor.setVisual(\'bg\',\'aurora\')">Aurora</button>'+
    '<button class="ed-opt-btn" type="button" data-val="grid" onclick="window.__ntEditor.setVisual(\'bg\',\'grid\')">Cuadrícula</button>'+
    '<button class="ed-opt-btn" type="button" data-val="prism" onclick="window.__ntEditor.setVisual(\'bg\',\'prism\')">Prisma</button>'+
    '<button class="ed-opt-btn" type="button" data-val="horizon" onclick="window.__ntEditor.setVisual(\'bg\',\'horizon\')">Horizonte</button>'+
   '</div><div class="mact"><button class="p1" type="button" style="width:100%" onclick="window.__ntEditor.closeModal(\'ceApBgModal\')">Listo ✓</button></div></div></div>'+

  '<div class="modal" id="ceApDetModal" onclick="if(event.target===this)window.__ntEditor.closeModal(\'ceApDetModal\')">'+
   '<div class="mbox" style="max-width:460px"><div class="m-hd"><h3>Partículas y opciones</h3><button class="ic" type="button" onclick="window.__ntEditor.closeModal(\'ceApDetModal\')">✕</button></div>'+
   '<div class="fg"><div><label class="lb">Partículas</label><div class="ed-opt-grid two" id="ceOptParticles"><button class="ed-opt-btn" type="button" data-val="none" onclick="window.__ntEditor.setVisual(\'particles\',\'none\')">Ninguna</button><button class="ed-opt-btn" type="button" data-val="dots" onclick="window.__ntEditor.setVisual(\'particles\',\'dots\')">Flotantes suaves</button></div></div>'+
    '<div class="ed-sw-row"><span>Mostrar anticipos en tarjetas</span><input class="nt-sw" id="ceShowDep" type="checkbox" onchange="window.__ntEditor.saveDetFlags()"></div>'+
    '<div class="ed-sw-row"><span>Mostrar botón flotante WhatsApp</span><input class="nt-sw" id="ceShowWa" type="checkbox" onchange="window.__ntEditor.saveDetFlags()"></div>'+
   '</div><div class="mact"><button class="p1" type="button" style="width:100%" onclick="window.__ntEditor.closeModal(\'ceApDetModal\')">Listo ✓</button></div></div></div>';
 document.body.appendChild(root);
}

function syncOpt(gid,val){
 var g=$(gid);if(!g)return;
 var bs=g.querySelectorAll(".ed-opt-btn");
 for(var i=0;i<bs.length;i++)bs[i].classList.toggle("on",bs[i].getAttribute("data-val")===val);
}
function syncFields(){
 var st=ensureStruct(ctx().state),s=st.settings,lk=st.look,a=lk.annBanner||{},mt=lk.maint||{};
 var mode=lk.pubMode==="dark"?"dark":"light",th=lk.theme||"popcraft",sf=lk.surface||"solid",sh=lk.shadow||"medium",bg=lk.bg||"dots",pt=lk.particles||"none";
 var thN=th==="custom"?"Personalizado":(THEME_NAMES[th]||"Pop Craft");
 var mTxt=mode==="dark"?"Oscuro OLED":"Claro";
 if($("ceMaintRowSub"))$("ceMaintRowSub").textContent=mt.enabled?"Catálogo APAGADO (mantenimiento)":"Catálogo público encendido";
 if($("ceApPrevTitle"))$("ceApPrevTitle").textContent=(s.name||"Nothink")+" · "+thN;
 if($("ceApPrevSub"))$("ceApPrevSub").textContent=(SURF_LABELS[sf]||sf)+" · "+(BG_LABELS[bg]||bg)+" · "+mTxt;
 if($("ceApModeSub"))$("ceApModeSub").textContent=mTxt+", "+(SURF_LABELS[sf]||sf)+" y sombra "+(SHAD_LABELS[sh]||sh);
 if($("ceApThemeSub"))$("ceApThemeSub").textContent=thN;
 if($("ceApBgSub"))$("ceApBgSub").textContent=BG_LABELS[bg]||bg;
 if($("ceApDetSub"))$("ceApDetSub").textContent=(pt==="dots"?"Partículas activas":"Sin partículas")+" · "+(lk.dep!==false?"Con anticipos":"Sin anticipos");
 syncOpt("ceOptMode",mode);syncOpt("ceOptSurface",sf);syncOpt("ceOptShadow",sh);syncOpt("ceOptBg",bg);syncOpt("ceOptParticles",pt);syncOpt("ceOptTheme",th);
 if($("ceLogoPrev"))$("ceLogoPrev").innerHTML=s.avatar?'<img src="'+s.avatar+'">':esc(String(s.name||"N").slice(0,1));
 if($("ceName"))$("ceName").value=s.name||"";
 if($("ceWa"))$("ceWa").value=s.wa||"";
 if($("ceCur"))$("ceCur").value=s.currency||"MXN";
 if($("ceDep"))$("ceDep").value=s.depPct!=null?s.depPct:50;
 if($("ceDays"))$("ceDays").value=s.days||7;
 if($("cePriceDate"))$("cePriceDate").value=String(lk.date||"").slice(0,10);
 if($("ceTerms"))$("ceTerms").value=lk.pubTerms||"";
 if($("ceKicker"))$("ceKicker").value=lk.pubKicker||"";
 if($("ceSpeed"))$("ceSpeed").value=String(lk.pubMarqueeSpeed||26);
 if($("ceSub"))$("ceSub").value=lk.pubSub||"";
 if($("cePhraseMode"))$("cePhraseMode").value=lk.pubPhraseMode||"auto";
 if($("cePhrases"))$("cePhrases").value=lk.pubPhrases||"";
 if($("ceTicker"))$("ceTicker").value=lk.pubTickerMsgs||"";
 if($("ceShowPort"))$("ceShowPort").checked=lk.showPortfolio!==false;
 if($("ceAnnOn"))$("ceAnnOn").checked=!!a.enabled;
 if($("ceAnnBadge"))$("ceAnnBadge").value=a.badge||"";
 if($("ceAnnAct"))$("ceAnnAct").value=a.action||"catalog";
 if($("ceAnnTxt"))$("ceAnnTxt").value=a.text||"";
 if($("ceAnnBg"))$("ceAnnBg").value=a.bg||"#F2C230";
 if($("ceAnnCol"))$("ceAnnCol").value=a.color||"#16130F";
 if($("ceAnnTarget"))$("ceAnnTarget").value=a.action==="url"?(a.url||""):(a.waMsg||"");
 if($("ceColA"))$("ceColA").value=lk.customA||"#F2C230";
 if($("ceColA2"))$("ceColA2").value=lk.customA2||"#F26A4B";
 if($("ceShowDep"))$("ceShowDep").checked=lk.dep!==false;
 if($("ceShowWa"))$("ceShowWa").checked=lk.showWaFab!==false;
 if($("ceMaintOn"))$("ceMaintOn").checked=!!mt.enabled;
 if($("ceMaintTitle"))$("ceMaintTitle").value=mt.title||"";
 if($("ceMaintEta"))$("ceMaintEta").value=mt.eta||"";
 if($("ceMaintMsg"))$("ceMaintMsg").value=mt.message||"";
 if($("ceMaintWa"))$("ceMaintWa").checked=mt.showWa!==false;
 renderBannerPicker();renderCombos();renderFaqs();renderRevs();
}
function renderBannerPicker(){
 var st=ensureStruct(ctx().state),port=st.portfolio;
 if($("ceBannerImgs"))$("ceBannerImgs").innerHTML=port.length?port.map(function(it,i){return '<div class="ed-img-tile"><img src="'+it.img+'"><button class="ed-img-del" type="button" onclick="window.__ntEditor.delBanner('+i+')">×</button></div>'}).join(""):'<span class="dd">Sin fotos fijas (usa tus productos).</span>';
 var seen={};bannerPickList=[];
 st.products.forEach(function(p){(Array.isArray(p.imgs)&&p.imgs.length?p.imgs:(p.img?[p.img]:[])).forEach(function(im){if(im&&!seen[im]){seen[im]=true;bannerPickList.push({img:im,title:p.name||""})}})});
 var act={};port.forEach(function(it){if(it&&it.img)act[it.img]=true});
 if($("ceBannerPick"))$("ceBannerPick").innerHTML=bannerPickList.map(function(c,i){var on=!!act[c.img];return '<button class="ed-img-tile'+(on?" on":"")+'" type="button" onclick="window.__ntEditor.toggleBannerPick('+i+')"><img src="'+c.img+'">'+(on?'<span class="ed-img-chk">✓</span>':"")+"</button>"}).join("");
}
function renderCombos(){
 var st=ensureStruct(ctx().state),box=$("ceCombosList");if(!box)return;
 box.innerHTML=st.combos.map(function(c,i){return '<div class="ed-sub-item"><div class="fg two"><input class="fd" value="'+esc(c.name||"")+'" oninput="window.__ntEditor.updCombo('+i+',\'name\',this.value)"><input class="fd mono" type="number" value="'+(+c.price||0)+'" oninput="window.__ntEditor.updCombo('+i+',\'price\',+this.value||0)"></div><input class="fd" value="'+esc(c.desc||"")+'" oninput="window.__ntEditor.updCombo('+i+',\'desc\',this.value)"><button class="gh sm" style="color:var(--b);justify-self:end" type="button" onclick="window.__ntEditor.delCombo('+i+')">Eliminar</button></div>'}).join("");
}
function renderFaqs(){
 var st=ensureStruct(ctx().state),box=$("ceFaqsList");if(!box)return;
 box.innerHTML=st.look.faqs.map(function(f,i){return '<div class="ed-sub-item"><input class="fd" value="'+esc(f.q||"")+'" oninput="window.__ntEditor.updFaq('+i+',\'q\',this.value)"><textarea class="fd" style="min-height:54px" oninput="window.__ntEditor.updFaq('+i+',\'a\',this.value)">'+esc(f.a||"")+'</textarea><button class="gh sm" style="color:var(--b);justify-self:end" type="button" onclick="window.__ntEditor.delFaq('+i+')">Eliminar</button></div>'}).join("");
}
function renderRevs(){
 var st=ensureStruct(ctx().state),box=$("ceRevsList");if(!box)return;
 box.innerHTML=st.reviews.map(function(r,i){return '<div class="ed-sub-item"><div class="fg two"><input class="fd" value="'+esc(r.name||"")+'" oninput="window.__ntEditor.updRev('+i+',\'name\',this.value)"><input class="fd mono" type="number" min="1" max="5" value="'+(+r.rating||5)+'" oninput="window.__ntEditor.updRev('+i+',\'rating\',Math.min(5,Math.max(1,+this.value||5)))"></div><textarea class="fd" style="min-height:50px" oninput="window.__ntEditor.updRev('+i+',\'text\',this.value)">'+esc(r.text||r.comment||"")+'</textarea><button class="gh sm" style="color:var(--b);justify-self:end" type="button" onclick="window.__ntEditor.delRev('+i+')">Eliminar</button></div>'}).join("");
}
function loadAnalytics(){
 var u="https://nothink.cc/";
 if(location.protocol.indexOf("http")===0&&!/^(localhost|127\.0\.0\.1)/.test(location.hostname))u=location.origin+"/";
 if($("ceShareUrlTxt"))$("ceShareUrlTxt").textContent=u;
 if($("ceQrImg"))$("ceQrImg").src="https://api.qrserver.com/v1/create-qr-code/?size=220x220&margin=8&data="+encodeURIComponent(u);
 ensureSess().then(function(s){
  if(!s)return;
  var since=new Date(Date.now()-anDays*86400000).toISOString();
  return fetch(ctx().cfg.url+"/rest/v1/nothink_catalog_events?select=event_type,product_name,session_key&created_at=gte."+encodeURIComponent(since),{headers:sbHdr(s.access_token),cache:"no-store"})
   .then(function(r){return r.ok?r.json():[]})
   .then(function(rows){
    var vs={},views=0,wa=0,sh=0,top={};
    (rows||[]).forEach(function(ev){
     if(ev.event_type==="visit"&&ev.session_key)vs[ev.session_key]=true;
     else if(ev.event_type==="view_product"){views++;if(ev.product_name)top[ev.product_name]=(top[ev.product_name]||0)+1}
     else if(ev.event_type==="wa_click")wa++;
     else if(ev.event_type==="share_product")sh++;
    });
    if($("ceAnVisits"))$("ceAnVisits").textContent=Object.keys(vs).length;
    if($("ceAnViews"))$("ceAnViews").textContent=views;
    if($("ceAnWa"))$("ceAnWa").textContent=wa;
    if($("ceAnShares"))$("ceAnShares").textContent=sh;
    if($("ceAnRangeBtn"))$("ceAnRangeBtn").textContent=anDays+"d";
    var topArr=Object.keys(top).map(function(k){return {n:k,c:top[k]}}).sort(function(a,b){return b.c-a.c}).slice(0,5);
    if($("ceAnTop"))$("ceAnTop").innerHTML=topArr.length?topArr.map(function(x){return '<div class="ed-top-row"><b>'+esc(x.n)+'</b><span class="mono">'+x.c+" vistas</span></div>"}).join(""):'<div class="ed-empty">Aún sin vistas en este periodo.</div>';
   }).catch(function(){});
 });
}
function renderPImgs(){if($("cePImgs"))$("cePImgs").innerHTML=draftProdImgs.map(function(im,i){return '<div class="ed-img-tile"><img src="'+im+'"><button class="ed-img-del" type="button" onclick="window.__ntEditor.delProdImg('+i+')">×</button></div>'}).join("")}
function renderPClrs(){if($("cePColors"))$("cePColors").innerHTML=draftProdColors.map(function(c,i){return '<div class="ed-sub-row"><input class="fd" type="color" style="width:46px;padding:3px" value="'+esc(c.hex||"#18181b")+'" oninput="window.__ntEditor.updPClr('+i+',\'hex\',this.value)"><input class="fd" value="'+esc(c.name||"")+'" oninput="window.__ntEditor.updPClr('+i+',\'name\',this.value)"><button class="p2 sm" type="button" onclick="window.__ntEditor.delPClr('+i+')">×</button></div>'}).join("")}
function renderSImgs(){if($("ceSImgs"))$("ceSImgs").innerHTML=draftSvcImgs.map(function(im,i){return '<div class="ed-img-tile"><img src="'+im+'"><button class="ed-img-del" type="button" onclick="window.__ntEditor.delSvcImg('+i+')">×</button></div>'}).join("")}
function renderSEx(){if($("ceSExtras"))$("ceSExtras").innerHTML=draftSvcExtras.map(function(ex,i){return '<div class="ed-sub-row"><input class="fd" value="'+esc(ex.name||"")+'" oninput="window.__ntEditor.updSEx('+i+',\'name\',this.value)"><input class="fd mono" style="width:110px" type="number" min="0" value="'+(+ex.price||0)+'" oninput="window.__ntEditor.updSEx('+i+',\'price\',+this.value||0)"><button class="p2 sm" type="button" onclick="window.__ntEditor.delSEx('+i+')">×</button></div>'}).join("")}
function renderBCards(){if($("ceBCards"))$("ceBCards").innerHTML=draftBandCards.map(function(c,i){return '<div class="ed-sub-item"><div class="ed-sub-row"><input class="fd" style="width:64px;text-align:center" maxlength="4" value="'+esc(c.emoji||"")+'" oninput="window.__ntEditor.updBC('+i+',\'emoji\',this.value)"><input class="fd" value="'+esc(c.title||"")+'" oninput="window.__ntEditor.updBC('+i+',\'title\',this.value)"><button class="p2 sm" type="button" onclick="window.__ntEditor.delBC('+i+')">×</button></div><div class="fg two"><input class="fd" value="'+esc(c.desc||"")+'" oninput="window.__ntEditor.updBC('+i+',\'desc\',this.value)"><input class="fd mono" value="'+esc(c.priceLabel||"")+'" oninput="window.__ntEditor.updBC('+i+',\'priceLabel\',this.value)"></div></div>'}).join("")}

function closeAddMenu(){var m=$("ceAddMenu");if(m)m.classList.remove("on")}
function closeModal(id){var m=$(id);if(m)m.classList.remove("on")}
function openModal(kind){
 mountUI();syncFields();
 var map={login:"ceLoginModal",brand:"ceBrandModal",hero:"ceHeroModal",ann:"ceAnnModal",terms:"ceTermsModal",extras:"ceExtrasModal",maint:"ceMaintModal",apMode:"ceApModeModal",apTheme:"ceApThemeModal",apBg:"ceApBgModal",apDet:"ceApDetModal"};
 var id=map[kind];if(id&&$(id))$(id).classList.add("on");
}
function swapSubset(isSvc,id,dir){
 var st=ensureStruct(ctx().state),sub=[];
 for(var i=0;i<st.products.length;i++){if(Boolean(st.products[i].tech==="service"||st.products[i].isService)===isSvc)sub.push({idx:i,id:st.products[i].id})}
 var pos=-1;for(var j=0;j<sub.length;j++)if(sub[j].id===id){pos=j;break}
 var nx=pos+dir;if(pos<0||nx<0||nx>=sub.length)return;
 var a=sub[pos].idx,b=sub[nx].idx,tmp=st.products[a];st.products[a]=st.products[b];st.products[b]=tmp;
 st.products.forEach(function(p,k){p.sortOrder=k});
 window.__ntPub.pulseItem(id);window.__ntPub.renderAll();schedulePublish();
}

window.__ntEditor={
 enter:function(){
  mountUI();
  ensureSess().then(function(s){
   if(!s){openModal("login");return}
   window.__ntPub.setEditMode(true);
   window.__ntPub.syncPillState("saved");
   syncFields();
   toast("Modo edición en vivo activado ✓");
  });
 },
 exit:function(){
  closeAddMenu();
  document.body.classList.remove("ce-cfg-open");
  if($("ceSettingsPanel"))$("ceSettingsPanel").classList.remove("on");
  window.__ntPub.setEditMode(false);
  toast("Vista de cliente restaurada");
 },
 publish:function(){publish(false)},
 signIn:function(ev){
  ev.preventDefault();
  var e=$("ceEmail").value.trim(),p=$("cePass").value;
  if($("ceLoginErr"))$("ceLoginErr").style.display="none";
  if($("ceLoginBtn"))$("ceLoginBtn").textContent="Entrando...";
  fetch(ctx().cfg.url+"/auth/v1/token?grant_type=password",{method:"POST",headers:sbHdr(),body:JSON.stringify({email:e,password:p})})
   .then(function(r){return r.json().then(function(j){if(!r.ok)throw new Error(j.error_description||j.msg||"Credenciales inválidas");return j})})
   .then(function(d){saveSess(d);closeModal("ceLoginModal");window.__ntEditor.enter()})
   .catch(function(err){if($("ceLoginErr")){$("ceLoginErr").textContent=err.message;$("ceLoginErr").style.display="block"}})
   .finally(function(){if($("ceLoginBtn"))$("ceLoginBtn").textContent="Entrar y editar en vivo"});
 },
 signOut:function(){saveSess(null);window.__ntEditor.exit()},
 toggleAddMenu:function(){var m=$("ceAddMenu");if(m)m.classList.toggle("on")},
 toggleSettings:function(force,tab){
  mountUI();closeAddMenu();
  var p=$("ceSettingsPanel");if(!p)return;
  var open=(typeof force==="boolean")?force:!p.classList.contains("on");
  p.classList.toggle("on",open);
  document.body.classList.toggle("ce-cfg-open",open);
  if(open){syncFields();if(tab)window.__ntEditor.setTab(tab);else if($("ceSet-analytics")&&$("ceSet-analytics").classList.contains("on"))loadAnalytics()}
 },
 setTab:function(t){
  var bs=document.querySelectorAll("#ceSetStrip .ed-mac-btn"),ps=document.querySelectorAll("#ceSettingsPanel .ed-set-panel");
  for(var i=0;i<bs.length;i++)bs[i].classList.toggle("on",bs[i].getAttribute("data-set")===t);
  for(var j=0;j<ps.length;j++)ps[j].classList.toggle("on",ps[j].id==="ceSet-"+t);
  if(t==="analytics")loadAnalytics();
 },
 openModal:openModal,
 closeModal:closeModal,
 editById:function(id){
  var st=ensureStruct(ctx().state),p=st.products.filter(function(x){return x.id===id})[0];
  if(!p)return;
  if(p.tech==="service"||p.isService)window.__ntEditor.openSvcModal(id);
  else window.__ntEditor.openProdModal(id);
 },
 openProdModal:function(id,catPreset){
  mountUI();closeAddMenu();editProdId=id||null;
  var st=ensureStruct(ctx().state),p=id?st.products.filter(function(x){return x.id===id})[0]:null;
  if($("ceProdTitle"))$("ceProdTitle").textContent=p?"Editar producto":"Nuevo producto";
  if($("cePDelBtn"))$("cePDelBtn").style.display=p?"":"none";
  var cs={};st.cats.forEach(function(c){if(c)cs[c]=true});st.products.forEach(function(x){if(x.stockCat)cs[x.stockCat]=true});
  if($("ceCatList"))$("ceCatList").innerHTML=Object.keys(cs).map(function(c){return '<option value="'+esc(c)+'">'}).join("");
  $("cePVis").checked=p?p.vis!==false:true;
  $("cePName").value=p?p.name||"":"";
  $("cePCat").value=p?p.stockCat||"":(catPreset||"");
  $("cePDesc").value=p?p.desc||"":"";
  $("cePMode").value=p?p.mode||"from":"from";
  $("cePPrice").value=p&&+p.price>0?p.price:"";
  $("cePDays").value=p?p.days||3:3;
  $("cePDep").value=p?p.dep||50:(st.settings.depPct||50);
  $("cePSizes").value=p&&Array.isArray(p.pubSizes)?p.pubSizes.join(", "):"";
  $("cePBadges").value=p&&Array.isArray(p.badges)?p.badges.join(", "):"";
  draftProdImgs=p?(Array.isArray(p.imgs)&&p.imgs.length?p.imgs.slice():(p.img?[p.img]:[])):[];
  draftProdColors=p&&Array.isArray(p.pubColors)?JSON.parse(JSON.stringify(p.pubColors)):[];
  renderPImgs();renderPClrs();$("ceProdModal").classList.add("on");
 },
 uploadProdImgs:function(ev){
  var fs=Array.prototype.slice.call(ev.target.files||[]);ev.target.value="";if(!fs.length)return;
  toast("Subiendo foto(s)...");
  Promise.all(fs.map(function(f){return uploadImg(f,"products")})).then(function(us){draftProdImgs=draftProdImgs.concat(us);renderPImgs();toast("Foto(s) lista(s) ✓")}).catch(function(e){toast("Error: "+e.message)});
 },
 delProdImg:function(i){draftProdImgs.splice(i,1);renderPImgs()},
 addProdColor:function(){draftProdColors.push({name:"",hex:"#18181b"});renderPClrs()},
 updPClr:function(i,k,v){if(draftProdColors[i])draftProdColors[i][k]=v},
 delPClr:function(i){draftProdColors.splice(i,1);renderPClrs()},
 saveProd:function(){
  var nm=($("cePName").value||"").trim();if(!nm)return toast("Escribe el nombre del producto");
  var st=ensureStruct(ctx().state),id=editProdId||uid(),cat=($("cePCat").value||"").trim();
  if(cat&&st.cats.indexOf(cat)<0)st.cats.push(cat);
  var obj={id:id,name:nm,stockCat:cat,desc:($("cePDesc").value||"").trim(),tech:"laser",vis:$("cePVis").checked,mode:$("cePMode").value,price:Math.max(0,+$("cePPrice").value||0),days:Math.max(1,+$("cePDays").value||3),dep:Math.min(100,Math.max(0,+$("cePDep").value||50)),img:draftProdImgs[0]||"",imgs:draftProdImgs.slice(),pubSizes:($("cePSizes").value||"").split(",").map(function(x){return x.trim()}).filter(Boolean),badges:($("cePBadges").value||"").split(",").map(function(x){return x.trim()}).filter(Boolean),pubColors:draftProdColors.filter(function(c){return (c.name||"").trim()})};
  if(editProdId){for(var i=0;i<st.products.length;i++)if(st.products[i].id===editProdId){obj.sortOrder=st.products[i].sortOrder;st.products[i]=obj;break}}
  else{obj.sortOrder=st.products.length;st.products.push(obj)}
  closeModal("ceProdModal");window.__ntPub.pulseItem(id);window.__ntPub.renderAll();schedulePublish();toast("Producto guardado en vivo ✓");
 },
 deleteEditingProd:function(){if(!editProdId)return;var st=ensureStruct(ctx().state);st.products=st.products.filter(function(x){return x.id!==editProdId});closeModal("ceProdModal");window.__ntPub.renderAll();schedulePublish();toast("Producto eliminado")},
 delProd:function(id){var st=ensureStruct(ctx().state),p=st.products.filter(function(x){return x.id===id})[0];if(!p||!confirm('¿Eliminar "'+p.name+'"?'))return;st.products=st.products.filter(function(x){return x.id!==id});window.__ntPub.renderAll();schedulePublish();toast("Producto eliminado")},
 moveProd:function(id,dir){swapSubset(false,id,dir)},
 moveSvc:function(id,dir){swapSubset(true,id,dir)},
 toggleVis:function(id,on){var st=ensureStruct(ctx().state),p=st.products.filter(function(x){return x.id===id})[0];if(p){p.vis=on;window.__ntPub.pulseItem(id);window.__ntPub.renderAll();schedulePublish()}},
 openSvcModal:function(id){
  mountUI();closeAddMenu();editSvcId=id||null;
  var st=ensureStruct(ctx().state),s=id?st.products.filter(function(x){return x.id===id})[0]:null;
  if($("ceSvcTitle"))$("ceSvcTitle").textContent=s?"Editar servicio":"Nuevo servicio";
  if($("ceSDelBtn"))$("ceSDelBtn").style.display=s?"":"none";
  $("ceSVis").checked=s?s.vis!==false:true;$("ceSName").value=s?s.name||"":"";$("ceSUnit").value=s?s.serviceUnit||"Por evento":"Por evento";$("ceSDesc").value=s?s.desc||"":"";$("ceSPrice").value=s&&+s.price>0?s.price:"";$("ceSDep").value=s?s.dep||50:50;$("ceSShowC").checked=s?s.showContract!==false:true;$("ceSContract").value=(s&&st.services.contracts[s.id])||"";
  draftSvcImgs=s?(Array.isArray(s.imgs)&&s.imgs.length?s.imgs.slice():(s.img?[s.img]:[])):[];
  draftSvcExtras=s&&Array.isArray(s.serviceExtras)?JSON.parse(JSON.stringify(s.serviceExtras)):[];
  renderSImgs();renderSEx();$("ceSvcModal").classList.add("on");
 },
 uploadSvcImgs:function(ev){var fs=Array.prototype.slice.call(ev.target.files||[]);ev.target.value="";if(!fs.length)return;Promise.all(fs.map(function(f){return uploadImg(f,"services")})).then(function(us){draftSvcImgs=draftSvcImgs.concat(us);renderSImgs();toast("Foto(s) lista(s) ✓")}).catch(function(e){toast("Error: "+e.message)})},
 delSvcImg:function(i){draftSvcImgs.splice(i,1);renderSImgs()},
 addSvcExtra:function(){draftSvcExtras.push({name:"",price:0});renderSEx()},
 updSEx:function(i,k,v){if(draftSvcExtras[i])draftSvcExtras[i][k]=v},
 delSEx:function(i){draftSvcExtras.splice(i,1);renderSEx()},
 saveSvc:function(){
  var nm=($("ceSName").value||"").trim();if(!nm)return toast("Escribe el nombre del servicio");
  var st=ensureStruct(ctx().state),id=editSvcId||uid();
  var obj={id:id,name:nm,serviceUnit:($("ceSUnit").value||"").trim()||"Por evento",desc:($("ceSDesc").value||"").trim(),tech:"service",isService:true,vis:$("ceSVis").checked,mode:(+$("ceSPrice").value>0)?"from":"quote",price:Math.max(0,+$("ceSPrice").value||0),dep:Math.min(100,Math.max(0,+$("ceSDep").value||50)),days:1,img:draftSvcImgs[0]||"",imgs:draftSvcImgs.slice(),serviceExtras:draftSvcExtras.filter(function(e){return (e.name||"").trim()}),showContract:$("ceSShowC").checked};
  st.services.contracts[id]=($("ceSContract").value||"").trim();
  if(editSvcId){for(var i=0;i<st.products.length;i++)if(st.products[i].id===editSvcId){st.products[i]=obj;break}}else st.products.push(obj);
  closeModal("ceSvcModal");window.__ntPub.pulseItem(id);window.__ntPub.renderAll();schedulePublish();toast("Servicio guardado en vivo ✓");
 },
 deleteEditingSvc:function(){if(!editSvcId)return;var st=ensureStruct(ctx().state);st.products=st.products.filter(function(x){return x.id!==editSvcId});delete st.services.contracts[editSvcId];closeModal("ceSvcModal");window.__ntPub.renderAll();schedulePublish();toast("Servicio eliminado")},
 delSvc:function(id){var st=ensureStruct(ctx().state),p=st.products.filter(function(x){return x.id===id})[0];if(!p||!confirm('¿Eliminar servicio "'+p.name+'"?'))return;st.products=st.products.filter(function(x){return x.id!==id});delete st.services.contracts[id];window.__ntPub.renderAll();schedulePublish();toast("Servicio eliminado")},
 openBandModal:function(preset){
  mountUI();closeAddMenu();editBandId=null;if($("ceBDelBtn"))$("ceBDelBtn").style.display="none";
  if(preset==="stickers"){$("ceBOn").checked=true;$("ceBEye").value="STICKERS";$("ceBBg").value="sky";$("ceBTitle").value="Tamaños y acabados.";$("ceBDesc").value="Elige el tamaño y acabado ideal para tus diseños.";$("ceBCta").value="Cotizar mis stickers";$("ceBWa").value="Hola, quiero cotizar stickers personalizados.";draftBandCards=[{id:uid(),emoji:"📏",title:"Chico 5 cm",desc:"Ideal para termos y laptops.",priceLabel:"desde $15"},{id:uid(),emoji:"📐",title:"Mediano 10 cm",desc:"Resalta en cajas y vidrio.",priceLabel:"desde $28"},{id:uid(),emoji:"✨",title:"Holográfico",desc:"Brillo tornasol.",priceLabel:"+$10"},{id:uid(),emoji:"💧",title:"Impermeable",desc:"Acabado laminado.",priceLabel:"+$12"}]}
  else{$("ceBOn").checked=true;$("ceBEye").value="";$("ceBBg").value="sky";$("ceBTitle").value="";$("ceBDesc").value="";$("ceBCta").value="Cotizar por WhatsApp";$("ceBWa").value="Hola, quiero información.";draftBandCards=[{id:uid(),emoji:"✨",title:"",desc:"",priceLabel:""}]}
  renderBCards();$("ceBandModal").classList.add("on");
 },
 editBand:function(id){
  mountUI();var st=ensureStruct(ctx().state),b=st.look.pubFeatureBands.filter(function(x){return x.id===id})[0];if(!b)return;
  editBandId=id;if($("ceBDelBtn"))$("ceBDelBtn").style.display="";
  $("ceBOn").checked=b.active!==false;$("ceBEye").value=b.eyebrow||"";$("ceBBg").value=b.bg||"sky";$("ceBTitle").value=b.title||"";$("ceBDesc").value=b.desc||"";$("ceBCta").value=b.ctaText||"";$("ceBWa").value=b.ctaWa||"";
  draftBandCards=JSON.parse(JSON.stringify(Array.isArray(b.cards)?b.cards:[]));
  renderBCards();$("ceBandModal").classList.add("on");
 },
 addBandCard:function(){draftBandCards.push({id:uid(),emoji:"✨",title:"",desc:"",priceLabel:""});renderBCards()},
 updBC:function(i,k,v){if(draftBandCards[i])draftBandCards[i][k]=v},
 delBC:function(i){draftBandCards.splice(i,1);renderBCards()},
 saveBand:function(){
  var t=($("ceBTitle").value||"").trim();if(!t)return toast("Escribe un título");
  var st=ensureStruct(ctx().state),id=editBandId||uid();
  var obj={id:id,active:$("ceBOn").checked,eyebrow:$("ceBEye").value.trim(),bg:$("ceBBg").value,title:t,desc:$("ceBDesc").value.trim(),ctaText:$("ceBCta").value.trim(),ctaWa:$("ceBWa").value.trim(),cards:draftBandCards.filter(function(c){return (c.title||"").trim()||(c.desc||"").trim()})};
  if(editBandId){for(var i=0;i<st.look.pubFeatureBands.length;i++)if(st.look.pubFeatureBands[i].id===editBandId){st.look.pubFeatureBands[i]=obj;break}}else st.look.pubFeatureBands.push(obj);
  closeModal("ceBandModal");window.__ntPub.pulseItem(id);window.__ntPub.renderAll();schedulePublish();toast("Bloque guardado en vivo ✓");
 },
 deleteEditingBand:function(){if(!editBandId)return;var st=ensureStruct(ctx().state);st.look.pubFeatureBands=st.look.pubFeatureBands.filter(function(x){return x.id!==editBandId});closeModal("ceBandModal");window.__ntPub.renderAll();schedulePublish()},
 delBand:function(id){if(!confirm("¿Eliminar este bloque?"))return;var st=ensureStruct(ctx().state);st.look.pubFeatureBands=st.look.pubFeatureBands.filter(function(x){return x.id!==id});window.__ntPub.renderAll();schedulePublish()},
 toggleBand:function(id,on){var st=ensureStruct(ctx().state),b=st.look.pubFeatureBands.filter(function(x){return x.id===id})[0];if(b){b.active=on;window.__ntPub.pulseItem(id);window.__ntPub.renderAll();schedulePublish()}},
 moveBand:function(i,d){var arr=ensureStruct(ctx().state).look.pubFeatureBands,nx=i+d;if(nx<0||nx>=arr.length)return;var id=arr[i].id,tmp=arr[i];arr[i]=arr[nx];arr[nx]=tmp;window.__ntPub.pulseItem(id);window.__ntPub.renderAll();schedulePublish()},
 uploadBanner:function(ev){var f=ev.target.files&&ev.target.files[0];ev.target.value="";if(!f)return;toast("Subiendo foto...");uploadImg(f,"banner").then(function(url){var st=ensureStruct(ctx().state);st.portfolio.unshift({id:uid(),title:"Portada",img:url});st.look.showPortfolio=true;renderBannerPicker();window.__ntPub.renderAll();schedulePublish();toast("Foto agregada ✓")}).catch(function(e){toast("Error: "+e.message)})},
 delBanner:function(i){ensureStruct(ctx().state).portfolio.splice(i,1);renderBannerPicker();window.__ntPub.renderAll();schedulePublish()},
 toggleBannerPick:function(i){var c=bannerPickList[i];if(!c)return;var st=ensureStruct(ctx().state),ix=-1;for(var k=0;k<st.portfolio.length;k++)if(st.portfolio[k].img===c.img){ix=k;break}if(ix>=0)st.portfolio.splice(ix,1);else{st.portfolio.unshift({id:uid(),title:c.title||"Producto",img:c.img});st.look.showPortfolio=true}renderBannerPicker();window.__ntPub.renderAll();schedulePublish()},
 saveHero:function(){var lk=ensureStruct(ctx().state).look;lk.pubKicker=$("ceKicker").value.trim();lk.pubMarqueeSpeed=+$("ceSpeed").value||26;lk.pubSub=$("ceSub").value.trim();lk.pubPhraseMode=$("cePhraseMode").value;lk.pubPhrases=$("cePhrases").value;lk.pubTickerMsgs=$("ceTicker").value;lk.showPortfolio=$("ceShowPort").checked;window.__ntPub.renderAll();schedulePublish()},
 saveAnn:function(){var act=$("ceAnnAct").value;ensureStruct(ctx().state).look.annBanner={enabled:$("ceAnnOn").checked,badge:$("ceAnnBadge").value.trim(),action:act,text:$("ceAnnTxt").value.trim(),bg:$("ceAnnBg").value,color:$("ceAnnCol").value,url:act==="url"?$("ceAnnTarget").value.trim():"",waMsg:act!=="url"?$("ceAnnTarget").value.trim():""};window.__ntPub.renderAll();schedulePublish()},
 uploadLogo:function(ev){var f=ev.target.files&&ev.target.files[0];ev.target.value="";if(!f)return;uploadImg(f,"brand").then(function(url){ensureStruct(ctx().state).settings.avatar=url;syncFields();window.__ntPub.renderAll();schedulePublish();toast("Logo actualizado ✓")}).catch(function(e){toast("Error: "+e.message)})},
 clearLogo:function(){ensureStruct(ctx().state).settings.avatar="";syncFields();window.__ntPub.renderAll();schedulePublish()},
 saveBrand:function(){var st=ensureStruct(ctx().state),s=st.settings;s.name=$("ceName").value.trim()||"Nothink";s.wa=$("ceWa").value.trim();s.currency=$("ceCur").value||"MXN";s.enabledCurrencies=[s.currency];s.depPct=Math.min(100,Math.max(0,+$("ceDep").value||50));s.days=Math.max(1,+$("ceDays").value||7);st.look.date=$("cePriceDate").value||new Date().toISOString().slice(0,10);st.look.pubTerms=$("ceTerms").value;syncFields();window.__ntPub.renderAll();schedulePublish()},
 priceToday:function(){var t=new Date().toISOString().slice(0,10);$("cePriceDate").value=t;ensureStruct(ctx().state).look.date=t;window.__ntPub.renderAll();schedulePublish();toast("Actualizado a hoy ✓")},
 setVisual:function(k,v){try{if(k==="pubMode")localStorage.setItem("nothink_pub_user_mode",v)}catch(e){}ensureStruct(ctx().state).look[k]=v;syncFields();window.__ntPub.renderAll();schedulePublish()},
 saveCustomColors:function(){var lk=ensureStruct(ctx().state).look;lk.theme="custom";lk.customA=$("ceColA").value;lk.customA2=$("ceColA2").value;syncFields();window.__ntPub.renderAll();schedulePublish()},
 saveDetFlags:function(){var lk=ensureStruct(ctx().state).look;lk.dep=$("ceShowDep").checked;lk.showWaFab=$("ceShowWa").checked;syncFields();window.__ntPub.renderAll();schedulePublish()},
 toggleMaint:function(cb){if(cb.checked&&!confirm("¿Apagar el catálogo público y mostrar aviso de mantenimiento a tus clientes?")){cb.checked=false;return}window.__ntEditor.saveMaint()},
 saveMaint:function(){ensureStruct(ctx().state).look.maint={enabled:$("ceMaintOn").checked,title:$("ceMaintTitle").value.trim()||"Catálogo en mantenimiento",eta:$("ceMaintEta").value.trim(),message:$("ceMaintMsg").value.trim(),showWa:$("ceMaintWa").checked};syncFields();window.__ntPub.renderAll();schedulePublish()},
 addCombo:function(){ensureStruct(ctx().state).combos.push({id:uid(),name:"",price:0,desc:"",vis:true});renderCombos()},
 updCombo:function(i,k,v){var st=ensureStruct(ctx().state);if(st.combos[i]){st.combos[i][k]=v;window.__ntPub.renderAll();schedulePublish()}},
 delCombo:function(i){ensureStruct(ctx().state).combos.splice(i,1);renderCombos();window.__ntPub.renderAll();schedulePublish()},
 addFaq:function(){ensureStruct(ctx().state).look.faqs.push({q:"",a:""});renderFaqs()},
 updFaq:function(i,k,v){var st=ensureStruct(ctx().state);if(st.look.faqs[i]){st.look.faqs[i][k]=v;window.__ntPub.renderAll();schedulePublish()}},
 delFaq:function(i){ensureStruct(ctx().state).look.faqs.splice(i,1);renderFaqs();window.__ntPub.renderAll();schedulePublish()},
 addRev:function(){ensureStruct(ctx().state).reviews.push({id:uid(),name:"",rating:5,text:"",status:"Aprobada"});renderRevs()},
 updRev:function(i,k,v){var st=ensureStruct(ctx().state);if(st.reviews[i]){st.reviews[i][k]=v;window.__ntPub.renderAll();schedulePublish()}},
 delRev:function(i){ensureStruct(ctx().state).reviews.splice(i,1);renderRevs();window.__ntPub.renderAll();schedulePublish()},
 toggleAnRange:function(){anDays=anDays===30?7:30;loadAnalytics()},
 copyUrl:function(){var u=$("ceShareUrlTxt").textContent;if(navigator.clipboard)navigator.clipboard.writeText(u).then(function(){toast("Enlace copiado ✓")})},
 exportJson:function(){try{var blob=new Blob([JSON.stringify(buildPayload(),null,2)],{type:"application/json"});var a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="nothink-catalogo-"+new Date().toISOString().slice(0,10)+".json";a.click();toast("Respaldo JSON descargado ✓")}catch(e){toast("No se pudo exportar")}}
};
})();
