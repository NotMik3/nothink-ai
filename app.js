/* Nothink AI — app.js (v5.59) */
var KEY="nothink_ai_v4",APP_VERSION="v6.0";
var IS_ADMIN_PAGE=(typeof document!=="undefined"&&document.body&&document.body.getAttribute("data-app-role")==="admin")||/admin\.html$/i.test(location.pathname||"");
var CURRENCIES=[
 {code:"MXN",name:"Peso mexicano",sym:"$",dec:0,defRate:1},
 {code:"USD",name:"Dólar (EE.UU.)",sym:"US$",dec:2,defRate:20},
 {code:"EUR",name:"Euro",sym:"€",dec:2,defRate:21.5},
 {code:"CAD",name:"Dólar canadiense",sym:"CA$",dec:2,defRate:14.5},
 {code:"GTQ",name:"Quetzal (GT)",sym:"Q",dec:2,defRate:2.6},
 {code:"COP",name:"Peso colombiano",sym:"COP$",dec:0,defRate:0.0047},
 {code:"PEN",name:"Sol peruano",sym:"S/",dec:2,defRate:5.4},
 {code:"ARS",name:"Peso argentino",sym:"AR$",dec:0,defRate:0.019}
];
var PROD_BADGES=[
 {k:"mas_pedido",lbl:"★ Más pedido",cls:""},
 {k:"promocion",lbl:"🔥 Promoción",cls:"promo"},
 {k:"descuento",lbl:"% Descuento",cls:"disc"},
 {k:"entrega_rapida",lbl:"⚡ Entrega rápida",cls:"fast"},
 {k:"nuevo",lbl:"✨ Nuevo",cls:"new"}
];
function activeProdBadges(){
 var custom=db&&db.look&&Array.isArray(db.look.customBadges)&&db.look.customBadges.length?db.look.customBadges:null;
 return custom||PROD_BADGES;
}
function monthOffsetIso(mAgo,day){
 var d=new Date();d.setDate(1);d.setMonth(d.getMonth()-mAgo);
 d.setDate(Math.min(day||12,28));
 return d.toISOString().slice(0,10);
}
function defaultQuotes(){
 return [
  {id:"q1",folio:"NT-1035",client:"Carlos A.",product:"Termos 20 oz lote corporativo",tech:"laser",qty:12,cost:1820,total:3240,profit:1420,hours:2.4,status:"Confirmada",dateIso:monthOffsetIso(5,10),date:new Date(monthOffsetIso(5,10)+"T12:00:00").toLocaleDateString("es-MX")},
  {id:"q2",folio:"NT-1036",client:"Lupita P.",product:"Stickers troquelados 200 pz",tech:"vinyl",qty:200,cost:1450,total:2680,profit:1230,hours:3.1,status:"Confirmada",dateIso:monthOffsetIso(4,14),date:new Date(monthOffsetIso(4,14)+"T12:00:00").toLocaleDateString("es-MX")},
  {id:"q3",folio:"NT-1037",client:"Mariana R.",product:"Tablas de parota grabadas",tech:"laser",qty:6,cost:1980,total:3560,profit:1580,hours:3.8,status:"Confirmada",dateIso:monthOffsetIso(3,8),date:new Date(monthOffsetIso(3,8)+"T12:00:00").toLocaleDateString("es-MX")},
  {id:"q4",folio:"NT-1038",client:"Carlos A.",product:"Prototipos funcionales PLA",tech:"3d",qty:8,cost:2120,total:3840,profit:1720,hours:8.5,status:"Confirmada",dateIso:monthOffsetIso(2,19),date:new Date(monthOffsetIso(2,19)+"T12:00:00").toLocaleDateString("es-MX")},
  {id:"q5",folio:"NT-1039",client:"Lupita P.",product:"Etiquetas y vinil de recorte",tech:"vinyl",qty:150,cost:2840,total:4920,profit:2080,hours:4.2,status:"Confirmada",dateIso:monthOffsetIso(1,11),date:new Date(monthOffsetIso(1,11)+"T12:00:00").toLocaleDateString("es-MX")},
  {id:"q6",folio:"NT-1040",client:"Carlos A.",product:"Termos acero 20 oz grabados",tech:"laser",qty:15,cost:2520,total:4420,profit:1900,hours:3.0,status:"Confirmada",dateIso:monthOffsetIso(0,4),date:new Date(monthOffsetIso(0,4)+"T12:00:00").toLocaleDateString("es-MX")},
  {id:"q7",folio:"NT-1041",client:"Mariana R.",product:"Soportes impresos en 3D",tech:"3d",qty:6,cost:1240,total:2200,profit:960,hours:4.5,status:"Confirmada",dateIso:monthOffsetIso(0,9),date:new Date(monthOffsetIso(0,9)+"T12:00:00").toLocaleDateString("es-MX")}
 ];
}
function defaultExpenses(){
 return [
  {id:"e1",dateIso:monthOffsetIso(1,20),concept:"Recibo de luz taller",category:"Servicios / Luz",tech:"general",amount:640,provider:"CFE",payMethod:"Transferencia",receipt:"",notes:"Bimestre anterior"},
  {id:"e2",dateIso:monthOffsetIso(0,3),concept:"Lentes y limpieza láser",category:"Mantenimiento",tech:"laser",amount:380,provider:"Mercado Libre",payMethod:"Tarjeta",receipt:"",notes:"Insumos de mantenimiento"},
  {id:"e3",dateIso:monthOffsetIso(0,7),concept:"Cajas y empaque protector",category:"Envíos",tech:"general",amount:490,provider:"Empaques Locales",payMethod:"Efectivo",receipt:"",notes:"Paquete de 50 cajas"}
 ];
}
function defaultRecurringExpenses(){
 return [
  {id:"rc1",concept:"Recibo de luz taller",category:"Servicios / Luz",tech:"general",amount:640,payMethod:"Transferencia",provider:"CFE",day:15},
  {id:"rc2",concept:"Internet del taller",category:"Servicios / Luz",tech:"general",amount:550,payMethod:"Tarjeta",provider:"Proveedor Internet",day:5},
  {id:"rc3",concept:"Mantenimiento preventivo láser",category:"Mantenimiento",tech:"laser",amount:350,payMethod:"Efectivo",provider:"Insumos Taller",day:28}
 ];
}
function defaultSegments(){
 return [
  {id:"sg1",name:"Frecuente",benefit:"Envío local gratis en pedidos mayores a $600"},
  {id:"sg2",name:"VIP / Revendedor",benefit:"10% de descuento y prioridad en producción"},
  {id:"sg3",name:"Empresa",benefit:"Precios de mayoreo y atención preferencial"}
 ];
}
function defaultReviews(){
 return [
  {id:"rv1",date:new Date(monthOffsetIso(0,2)+"T12:00:00").toLocaleDateString("es-MX"),name:"Carlos A.",stars:5,comment:"Excelente calidad en el grabado láser de los termos, entrega puntual.",status:"Aprobada"},
  {id:"rv2",date:new Date(monthOffsetIso(0,6)+"T12:00:00").toLocaleDateString("es-MX"),name:"Mariana R.",stars:5,comment:"Súper atención por WhatsApp y el acabado quedó increíble.",status:"Aprobada"}
 ];
}
function defaultQuoteDefaults(){
 return {
  mar:42,dep:50,min:8,lab:5,con:8,
  epType:"Vinil imprimible brillante",epSize:"Carta (21.5 × 28 cm)",epPackPrice:180,epPackQty:20,epInk:5,epPrintMin:2.5,epRateMin:0.8,epWearHr:6,epKw:0.02,
  vrCost:220,vrTotalCm:300,vrExtra:15,
  tdKgCost:420,tdWaste:6,tdExtra:0
 };
}
function defaultPublicFaqs(){
 return [
  {id:"fq1",q:"¿Cómo aparto o inicio mi pedido?",a:"Elige los productos que te gusten, agrégalos a tu pedido y envíanos el mensaje por WhatsApp. Confirmamos diseño y con el anticipo programamos tu lugar en producción."},
  {id:"fq2",q:"¿Puedo personalizar con mi logotipo, frase o diseño propio?",a:"¡Sí! Trabajamos desde 1 pieza personalizada con nombres, frases, ilustraciones o el logotipo de tu negocio o evento."},
  {id:"fq3",q:"¿Manejan descuentos por mayoreo o eventos?",a:"Sí, contamos con precios preferenciales por volumen a partir de 5, 10 y 25 piezas. Puedes ver el estimado automático al ajustar la cantidad dentro de cualquier producto.",wholesale:true},
  {id:"fq4",q:"¿Cuánto tarda la entrega?",a:"Cada producto indica su tiempo estimado de elaboración (por lo general de 2 a 5 días hábiles una vez aprobado tu diseño). Si lo necesitas urgente, escríbenos y revisamos disponibilidad."}
 ];
}
var seed={
settings:{labor:120,kwh:1.35,laser:1.8,vinyl:1.4,td:2.1,days:7,gasPrice:24.5,kmPerL:12,expBudget:0,salesGoal:0,currency:"MXN",enabledCurrencies:["MXN","USD","EUR","CAD"],fxRates:{MXN:1,USD:20,EUR:21.5,CAD:14.5,GTQ:2.6,COP:0.0047,PEN:5.4,ARS:0.019},name:"Nothink",wa:"",social:"",bank:"",clabe:"",holder:"",catalogUrl:"",labelMsg:"Hecho especialmente para ti en nuestro emprendimiento. ¡Gracias por tu preferencia!",ticketBank:true,ticketQr:true,adminPin:"",hideAdminInPublic:true,avatar:"",quoteDefaults:defaultQuoteDefaults()},
look:{theme:"popcraft",styleName:"Pop Craft",mode:"light",pubMode:"same",surface:"solid",shadow:"medium",bg:"dots",bgIntensity:"normal",fest:"none",festColors:false,festScope:"both",par:true,parPreset:"fest",parCfg:{style:"auto",customChars:"✦,★,•",dir:"down",count:18,size:15,speed:4,opacity:20,blur:0,colorMode:"dual",color:"#F2C230"},pubVisual:{useOwn:false,theme:"popcraft",styleName:"Pop Craft",custom:{a:"#F2C230",a2:"#F26A4B"},bg:"dots",bgIntensity:"normal",par:true,parPreset:"fest",parCfg:{style:"auto",customChars:"✦,★,•",dir:"down",count:18,size:15,speed:4,opacity:20,blur:0,colorMode:"dual",color:"#F2C230"}},dep:true,pubCurrency:"MXN",saleMode:"retail",whMinQty:6,bulkTiers:[{qty:5,pct:5},{qty:10,pct:10},{qty:25,pct:15}],pubKicker:"Catálogo personalizado",pubSub:"Explora nuestros productos, marca tus favoritos con ♡ o compara opciones lado a lado con ⇄.",pubPromo:"",pubPhraseMode:"auto",pubPhrases:"Piezas hechas a tu medida\nTu idea, fabricada con precisión\nDetalles personalizados que enamoran",showPortfolio:true,showWaFab:true,faqs:defaultPublicFaqs(),autoFestMx:false,custom:{a:"#F2C230",a2:"#F26A4B",base:"light"},showPodium:true,podiumSeason:"Temporada actual",podiumMinOrder:200,podiumPerks:["10% de descuento","Regalo sorpresa"],podiumBenefit:"Válido en tus pedidos de esta temporada al mencionarlo por WhatsApp.",date:new Date().toISOString().slice(0,10),months:6},
clients:[],
inv:[],
jobs:[],
cats:[{id:"c1",name:"Termos y botellas",desc:"Recipientes personalizados"},
{id:"c2",name:"Grabado láser",desc:"Madera, metal y artículos grabados"},
{id:"c3",name:"Stickers y vinil",desc:"Etiquetas y corte de vinil"},
{id:"c4",name:"Impresión 3D",desc:"Piezas y prototipos"}],
products:[],
combos:[],
machines:[
{id:"m1",tech:"laser",calcType:"piece",icon:"laser",name:"Atomstack A10 Pro",rateMin:1.8,used:0,service:2500,kw:0.08,wearHr:12},
{id:"m2",tech:"vinyl",calcType:"vinyl",icon:"vinyl",name:"Cricut Explore Air 2",rateMin:1.4,used:0,service:500,kw:0.05,wearHr:8},
{id:"m3",tech:"3d",calcType:"3d",icon:"3d",name:"Bambu Lab A1",rateMin:2.1,used:0,service:4000,kw:0.35,wearHr:15},
{id:"m4",tech:"printer",calcType:"print",icon:"printer",name:"Impresora Epson",rateMin:0.8,used:0,service:1500,kw:0.03,wearHr:6,purchaseCost:5500,lifeHours:1500}],
services:{
 mirrorBase:450,mirrorVinyl:140,mirrorLed:160,mirrorKm:14,
 dtfKm:16,dtfMin:40,
 dtfSheets:[
  {id:"ds1",name:"DTF Textil Metro (58 × 100 cm)",price:260,fit:16},
  {id:"ds2",name:"DTF Textil Medio Metro (58 × 50 cm)",price:145,fit:8},
  {id:"ds3",name:"DTF Textil Tabloide (28 × 43 cm)",price:95,fit:6},
  {id:"ds4",name:"DTF UV Metro (58 × 100 cm)",price:340,fit:18},
  {id:"ds5",name:"DTF UV Hoja A3 (30 × 42 cm)",price:130,fit:8}
 ]
},
requests:[],quotes:[],expenses:[],recurringExpenses:[],segments:defaultSegments(),reviews:[],futurePlans:[],portfolio:[],meta:{lastBackupIso:"",salesSinceBackup:0},_v530PurgeDemo:true};

var MACHINE_ICONS={
 laser:{lbl:"Láser",svg:'<span class="nt-em" aria-hidden="true">⚡</span>'},
 vinyl:{lbl:"Corte / Vinil",svg:'<span class="nt-em" aria-hidden="true">✂️</span>'},
 "3d":{lbl:"Impresión 3D",svg:'<span class="nt-em" aria-hidden="true">🧊</span>'},
 press:{lbl:"Plancha / Subl.",svg:'<span class="nt-em" aria-hidden="true">👕</span>'},
 printer:{lbl:"Impresora / UV",svg:'<span class="nt-em" aria-hidden="true">🖨️</span>'},
 cnc:{lbl:"CNC / Router",svg:'<span class="nt-em" aria-hidden="true">🛠️</span>'},
 sewing:{lbl:"Bordadora",svg:'<span class="nt-em" aria-hidden="true">🧵</span>'},
 bag:{lbl:"Proveedor",svg:'<span class="nt-em" aria-hidden="true">🛍️</span>'},
 spark:{lbl:"Especial",svg:'<span class="nt-em" aria-hidden="true">✨</span>'}
};
function machineIconSvg(k){return (MACHINE_ICONS[k]||MACHINE_ICONS.spark).svg}
function matchProductToMachine(p,m){
 if(!p||!m)return false;
 var pt=p.tech||"laser";
 if(pt==="provider"||pt==="service")return false;
 if(p.machineId&&m.id&&p.machineId===m.id)return true;
 return pt===m.tech;
}
function syncAllCatalogConsumers(){
 refreshCounts();
 renderProducts();
 if(typeof renderCombosAdmin==="function")renderCombosAdmin();
 if(typeof renderServicesOverview==="function")renderServicesOverview();
 renderStep1Machines();
 renderStep1Products();
 syncPubAdminAfterMutation();
 if($("v-dashboard")&&$("v-dashboard").classList.contains("on")&&typeof renderMobileDash==="function")renderMobileDash();
}
function getMachine(t){
 var list=db&&db.machines?db.machines:[];
 for(var i=0;i<list.length;i++)if(list[i].tech===t)return list[i];
 return null;
}
function defaultSupplyTypesFor(ct,tk){
 if(ct==="3d"||tk==="3d")return ["Filamento PLA","Filamento PETG","Filamento TPU","Filamento ABS","Boquillas / Refacciones"];
 if(ct==="print"||tk==="printer")return ["Papel fotográfico","Hojas adhesivas / vinil","Cartulina / opalina","Tintas","Laminado protector"];
 if(ct==="vinyl"||tk==="vinyl")return ["Hojas vinil imprimible","Rollo de vinil de corte","Papel transfer","Laminado protector","Vinil textil"];
 if(tk==="service")return ["Vinil para espejo","Kit tira LED","Pilas / Baterías","Empaque / Protección"];
 return ["Termos / Botellas","Tablas / Madera","Llaveros metálicos","Acrílico / Placas","Vasos / Tazas"];
}
function getMachineSupplyTypes(tk){
 if(tk==="general")return ["Empaque / Cajas","Consumibles generales","Limpieza / Mantenimiento"];
 if(tk==="service")return defaultSupplyTypesFor("service","service");
 var m=getMachine(tk);
 if(m&&Array.isArray(m.supplyTypes)&&m.supplyTypes.length)return m.supplyTypes;
 return defaultSupplyTypesFor(m?m.calcType:"piece",tk);
}
function machineCalcType(t){
 if(t==="service")return "service";
 if(t==="provider")return "provider";
 if(t==="free")return "free";
 var m=getMachine(t);
 if(m&&m.calcType){
  if(String(m.calcType).indexOf("custom:")===0)return "piece";
  return m.calcType;
 }
 return t==="vinyl"?"vinyl":(t==="3d"?"3d":"piece");
}
function calcTypeLabel(ct){
 if(ct==="provider")return "Proveedor / Sin máquina";
 if(ct==="print")return "Impresora (hojas y tinta)";
 if(ct&&String(ct).indexOf("custom:")===0)return String(ct).slice(7);
 return ct==="vinyl"?"Corte / Plotter (vinil, papel, cartulina)":(ct==="3d"?"Impresión 3D (g)":"Por pieza / artículo");
}
var vinylMatMode="roll",cricutUsePrint=false;
function getPrinterMachine(){
 var list=(db&&Array.isArray(db.machines))?db.machines:[];
 for(var i=0;i<list.length;i++){
  var m=list[i];
  if(m.active===false)continue;
  if(m.calcType==="print"||m.tech==="printer"||/epson|impresor/i.test(String(m.name||"")))return m;
 }
 return null;
}
function setVinylMatMode(mode){
 vinylMatMode=(mode==="sheet"||mode==="piece")?mode:"roll";
 if(vinylMatMode!=="sheet"&&cricutUsePrint){
  cricutUsePrint=false;
  if($("qCricutUsePrint"))$("qCricutUsePrint").checked=false;
 }
 vinylMode=(vinylMatMode==="sheet")?"epson":(vinylMatMode==="roll"?"roll":"roll");
 syncWizardUI();fillInvSelect();calc();
}
function toggleCricutPrint(){
 cricutUsePrint=!!($("qCricutUsePrint")&&$("qCricutUsePrint").checked);
 if(cricutUsePrint){
  vinylMatMode="sheet";
  vinylMode="epson";
 }
 syncWizardUI();fillInvSelect();calc();
}
var db=load(),tech=(db.machines&&db.machines[0]?db.machines[0].tech:"laser"),activeStationTech="",selectedColor="",step1Open=true,selectedProdId="",editMachineId=null,mIconPick="laser",wizStep=1,vinylMode="epson",epsonCharge="full",serviceType="mirror",dtfCharge="full",wearTargetTech=null,consTargetId="qCon",lastQuoteMsg="",rvStars=5,months=6,editProduct=null,editCat=null,delCat=null,editInv=null,editCli=null,editJob=null,editExp=null,dragJobId=null,pubCat="all",cart=[],lineData=[],hoverIdx=-1,donutAutoIdx=-1,mixTimer=null,sbTimer=null,donutT=0,lineIntro=0,dashRaf=null,dashClock=0,dashStart=0,confirmCb=null,booted=false;

function guessInvTech(name){
 var s=String(name||"").toLowerCase();
 if(/filamento|pla|petg|abs|resina|tpu|bambu/.test(s))return "3d";
 if(/vinil|sticker|hoja|papel|transfer|epson|cricut|adhesiv/.test(s))return "vinyl";
 if(/espejo|led|dtf/.test(s))return "service";
 if(/termo|madera|parota|llavero|vaso|botella|acero|láser|laser/.test(s))return "laser";
 return "general";
}
function guessProdTech(p,cats){
 var catObj=(cats||[]).filter(function(c){return c.id===p.cat})[0];
 var s=(String(p.name||"")+" "+String(p.desc||"")+" "+String(catObj?catObj.name:"")).toLowerCase();
 if(/3d|pla|petg|filamento|prototipo|bambu|resina/.test(s))return "3d";
 if(/sticker|vinil|etiqueta|dtf|epson|cricut|adhesiv|calcoman/.test(s))return "vinyl";
 if(/espejo|renta|servicio|evento/.test(s))return "service";
 return "laser";
}
function defaultMaestro(){
 return {
  laborHr:120,kwh:3.5,
  fixedMonthly:0,prodHoursMonth:160,
  wastePct:5,packCost:0,
  defaultMargin:42,urgencyPct:25,
  taxRegime:"none",taxPct:0,taxDefaultOn:false,
  termPct:4.06,termDefaultOn:false
 };
}
function getMaestro(){
 if(!db.maestro||typeof db.maestro!=="object")db.maestro=defaultMaestro();
 var m=Object.assign(defaultMaestro(),db.maestro);
 if(db.settings){
  if(m.laborHr==null)m.laborHr=+db.settings.labor||0;
  if(m.kwh==null)m.kwh=+db.settings.kwh||0;
 }
 return m;
}
function maestroFixedRateHr(){
 var m=getMaestro();
 return Math.max(0,+m.fixedMonthly||0)/Math.max(1,+m.prodHoursMonth||160);
}
function machineDepHr(m){
 if(!m)return 0;
 var pc=+m.purchaseCost||0,lh=+m.lifeHours||0;
 if(pc>0&&lh>0)return pc/lh;
 return Math.max(0,+m.wearHr||0);
}
function migrateDb(d){
 var base=JSON.parse(JSON.stringify(seed));
 if(!d||typeof d!=="object")return base;
 for(var k in base){
  if(!(k in d)||d[k]==null)d[k]=base[k];
 }
 d.settings=Object.assign({},base.settings,d.settings||{});
 d.settings.quoteDefaults=Object.assign(defaultQuoteDefaults(),d.settings.quoteDefaults||{});
 d.maestro=Object.assign(defaultMaestro(),d.maestro||{});
 if(d.settings.labor!=null&&!(d.maestro.laborHr>0))d.maestro.laborHr=+d.settings.labor||0;
 if(d.settings.kwh!=null&&!(d.maestro.kwh>0))d.maestro.kwh=+d.settings.kwh||0;
 if(d.settings.quoteDefaults&&d.settings.quoteDefaults.mar!=null&&!d._v565Maestro){
  d._v565Maestro=true;
  d.maestro.defaultMargin=+d.settings.quoteDefaults.mar||42;
 }
 d.look=Object.assign({},base.look,d.look||{});
 d.look.pubVisual=Object.assign({},base.look.pubVisual,d.look.pubVisual||{});
 d.look.pubVisual.custom=Object.assign({},base.look.pubVisual.custom,d.look.pubVisual.custom||{});
 d.look.pubVisual.parCfg=Object.assign({},base.look.pubVisual.parCfg,d.look.pubVisual.parCfg||{});
 if(!Array.isArray(d.look.faqs)||!d.look.faqs.length)d.look.faqs=defaultPublicFaqs();
 if(!d.look._v518ClearPromo){
  d.look._v518ClearPromo=true;
  if(String(d.look.pubPromo||"").indexOf("Descuentos por mayoreo desde")>=0)d.look.pubPromo="";
 }
 if(!Array.isArray(d.portfolio))d.portfolio=[];
 if(!d.look._v55Midnight){
  d.look._v55Midnight=true;
  d.look.theme="midnight";
  d.look.mode="dark";
 }
 d.services=Object.assign({},base.services,d.services||{});
 if(!Array.isArray(d.services.dtfSheets)||!d.services.dtfSheets.length){
  d.services.dtfSheets=JSON.parse(JSON.stringify(base.services.dtfSheets));
 }
 d.inv=(d.inv||[]).map(function(i){
  return Object.assign({tech:guessInvTech(i.name)},i);
 });
 d.products=(d.products||[]).map(function(p){
  return Object.assign({tech:guessProdTech(p,d.cats),invId:""},p);
 });
 d.jobs=(d.jobs||[]).map(function(j){
  return Object.assign({tech:"laser",due:"",prio:"normal",notes:"",hoursLogged:(j.stage==="ready"||j.stage==="delivered"),paidStatus:"Anticipo",balance:0,refImg:"",checklist:[],elapsedSec:0,timerRunning:false,timerStart:0},j);
 });
 if(!Array.isArray(d.machines)||!d.machines.length)d.machines=JSON.parse(JSON.stringify(seed.machines));
 var defWear={laser:12,vinyl:8,"3d":15};
 var defRate={laser:+d.settings.laser||1.8,vinyl:+d.settings.vinyl||1.4,"3d":+d.settings.td||2.1};
 var defCalc={laser:"piece",vinyl:"vinyl","3d":"3d"};
 var defIcon={laser:"laser",vinyl:"vinyl","3d":"3d"};
 d.machines=d.machines.map(function(m){
  var tk=m.tech||("m_"+(m.id||uid()));
  var ct=m.calcType||defCalc[tk]||"piece";
  var sup=Array.isArray(m.supplyTypes)&&m.supplyTypes.length?m.supplyTypes:defaultSupplyTypesFor(ct,tk);
  return Object.assign({
   tech:tk,
   calcType:ct,
   icon:defIcon[tk]||"spark",
   rateMin:defRate[tk]!=null?defRate[tk]:1.5,
   wearHr:defWear[tk]||10,
   purchaseCost:0,
   lifeHours:m.service||2000,
   active:true,
   supplyTypes:sup
  },m,{active:m.active!==false,supplyTypes:sup});
 });
 if(!d._v572AddPrinter){
  d._v572AddPrinter=true;
  var hasPrinter=d.machines.some(function(m){return m.calcType==="print"||m.tech==="printer"||/epson|impresor/i.test(String(m.name||""))});
  if(!hasPrinter){
   d.machines.push({id:"m4",tech:"printer",calcType:"print",icon:"printer",name:"Impresora Epson",rateMin:0.8,used:0,service:1500,kw:0.03,wearHr:6,purchaseCost:5500,lifeHours:1500,active:true,supplyTypes:defaultSupplyTypesFor("print","printer")});
  }
 }
 if(!d._v574PopCraft){
  d._v574PopCraft=true;
  if(!d.look)d.look=JSON.parse(JSON.stringify(seed.look));
  d.look.mode="light";
  d.look.pubMode="same";
  d.look.bg="clean";
  d.look.styleName="Pop Craft";
  if(d.look.pubVisual){d.look.pubVisual.bg="clean";d.look.pubVisual.styleName="Pop Craft"}
 }
 if(!d._v576AparienciaLive){
  d._v576AparienciaLive=true;
  if(!d.look)d.look=JSON.parse(JSON.stringify(seed.look));
  if(d.look.styleName==="Pop Craft"||d.look.theme==="midnight"){
   d.look.theme="popcraft";
   d.look.styleName="Pop Craft";
   d.look.custom={a:"#F2C230",a2:"#F26A4B",base:d.look.mode||"light"};
  }
  if(!d.look.surface||d.look.surface==="glass")d.look.surface="solid";
  if(!d.look.shadow||d.look.shadow==="soft")d.look.shadow="medium";
  if(!d.look.bg||d.look.bg==="clean"||d.look.bg==="meshglow")d.look.bg="dots";
  if(d.look.pubVisual){
   if(d.look.pubVisual.styleName==="Pop Craft")d.look.pubVisual.theme="popcraft";
   if(!d.look.pubVisual.bg||d.look.pubVisual.bg==="clean")d.look.pubVisual.bg="dots";
  }
 }
 if(!Array.isArray(d.quotes))d.quotes=[];
 if(!Array.isArray(d.expenses))d.expenses=[];
 d.expenses=d.expenses.map(function(e){
  return Object.assign({tech:guessInvTech(e.concept+" "+(e.notes||"")),provider:"",payMethod:"Transferencia",receipt:"",invId:"",invQty:0,recId:""},e);
 });
 if(!Array.isArray(d.recurringExpenses))d.recurringExpenses=[];
 if(!Array.isArray(d.segments)||!d.segments.length)d.segments=defaultSegments();
 if(!Array.isArray(d.reviews))d.reviews=[];
 if(!d._v538RemoveLocalPin){
  d._v538RemoveLocalPin=true;
  if(d.settings)d.settings.adminPin="";
  try{sessionStorage.removeItem("nothink_pin_ok")}catch(e){}
 }
 if(!d._v530PurgeDemo){
  d._v530PurgeDemo=true;
  var dmQ={q1:1,q2:1,q3:1,q4:1,q5:1,q6:1,q7:1};
  var dmE={e1:1,e2:1,e3:1};
  var dmR={rc1:1,rc2:1,rc3:1};
  var dmC={cl1:1,cl2:1,cl3:1};
  var dmJ={j1:1,j2:1,j3:1,j4:1,j5:1};
  var dmRv={rv1:1,rv2:1};
  var dmI={i1:"Termo 20oz Negro",i2:"Termo 30oz Acero",i3:"Filamento PLA Negro",i4:"Vinil negro mate",i5:"Hojas vinil imprimible EPSON"};
  var dmP={p1:"Termo 20 oz grabado",p2:"Termo 30 oz con nombre",p3:"Tabla de parota grabada",p4:"Llavero metálico",p5:"Stickers de vinil",p6:"Pieza 3D personalizada"};
  d.quotes=d.quotes.filter(function(x){return !(dmQ[x.id]&&/^(Carlos A\.|Mariana R\.|Lupita P\.)$/.test(x.client||""))});
  d.expenses=d.expenses.filter(function(x){return !dmE[x.id]});
  d.recurringExpenses=d.recurringExpenses.filter(function(x){return !dmR[x.id]});
  d.clients=(d.clients||[]).filter(function(x){return !(dmC[x.id]&&/^(Carlos A\.|Mariana R\.|Lupita P\.)$/.test(x.name||""))});
  d.jobs=(d.jobs||[]).filter(function(x){return !dmJ[x.id]});
  d.reviews=d.reviews.filter(function(x){return !dmRv[x.id]});
  d.inv=(d.inv||[]).filter(function(x){return !(dmI[x.id]&&x.name===dmI[x.id])});
  d.products=(d.products||[]).filter(function(x){return !(dmP[x.id]&&x.name===dmP[x.id])});
  d.combos=(d.combos||[]).filter(function(x){return !(x.id==="cb1"&&x.name==="Kit Regalo Personalizado")});
  (d.machines||[]).forEach(function(m){
   if((m.id==="m1"&&+m.used===42.5)||(m.id==="m2"&&+m.used===380)||(m.id==="m3"&&+m.used===115))m.used=0;
  });
  if(d.settings.wa==="5213310000000")d.settings.wa="";
  if(+d.settings.salesGoal===15000)d.settings.salesGoal=0;
  if(+d.settings.expBudget===4000)d.settings.expBudget=0;
 }
 if(!d.look.custom)d.look.custom={a:"#0f6f66",a2:"#77c8ba"};
 if(!d.look.mode){
  var legDark=["obsidian","midnight","ocean","velvet","amber","nord"];
  var curT=d.look.theme||"aurora";
  d.look.mode=(legDark.indexOf(curT)>=0||(curT==="custom"&&d.look.custom&&d.look.custom.base==="dark"))?"dark":"light";
  var remap={obsidian:"aurora",midnight:"velvet",nord:"ocean",sage:"aurora",pearl:"indigo",christmas:"rose"};
  if(remap[curT])d.look.theme=remap[curT];
 }
 d.look.parCfg=Object.assign({style:"auto",customChars:"✦,★,•",dir:"down",count:20,size:16,speed:5,opacity:22,blur:0,colorMode:"dual",color:"#77c8ba"},d.look.parCfg||{});
 if(!d.look.saleMode)d.look.saleMode=(d.look.bulkEnabled===false?"retail":"both");
 if(!d.look.whMinQty)d.look.whMinQty=6;
 if(!Array.isArray(d.look.bulkTiers)||d.look.bulkTiers.length<3)d.look.bulkTiers=[{qty:5,pct:5},{qty:10,pct:10},{qty:25,pct:15}];
 if(!d.look.pubPhraseMode)d.look.pubPhraseMode="auto";
 if(d.look.pubPhrases==null)d.look.pubPhrases="Piezas hechas a tu medida\nTu idea, fabricada con precisión\nDetalles personalizados que enamoran";
 if(d.look.podiumMinOrder==null)d.look.podiumMinOrder=200;
 if(!Array.isArray(d.look.podiumPerks))d.look.podiumPerks=["10% de descuento","Regalo sorpresa"];
 if(!d.settings.salesGoal)d.settings.salesGoal=15000;
 if(d.settings.social==null)d.settings.social="";
 if(d.settings.bank==null)d.settings.bank="";
 if(d.settings.clabe==null)d.settings.clabe="";
 if(d.settings.holder==null)d.settings.holder="";
 if(d.settings.catalogUrl==null)d.settings.catalogUrl="";
 if(d.settings.ticketBank==null)d.settings.ticketBank=true;
 if(d.settings.ticketQr==null)d.settings.ticketQr=true;
 if(d.settings.adminPin==null)d.settings.adminPin="";
 if(d.settings.hideAdminInPublic==null)d.settings.hideAdminInPublic=true;
 if(d.settings.labelMsg==null)d.settings.labelMsg="Hecho especialmente para ti en nuestro emprendimiento. ¡Gracias por tu preferencia!";
 if(!Array.isArray(d.combos))d.combos=JSON.parse(JSON.stringify(seed.combos));
 d.jobs=(d.jobs||[]).map(function(j){
  if(!Array.isArray(j.payments))j.payments=[];
  if(j.totalPrice==null){
   var lnk=(d.quotes||[]).filter(function(q){return q.folio&&q.folio===j.folio})[0];
   j.totalPrice=lnk?(+lnk.total||0):(+j.balance||0);
  }
  return j;
 });
 if(!d.settings.currency)d.settings.currency="MXN";
 if(!Array.isArray(d.settings.enabledCurrencies)||!d.settings.enabledCurrencies.length)d.settings.enabledCurrencies=["MXN","USD","EUR","CAD"];
 if(d.settings.enabledCurrencies.indexOf("MXN")<0)d.settings.enabledCurrencies.unshift("MXN");
 var defFx={MXN:1,USD:20,EUR:21.5,CAD:14.5,GTQ:2.6,COP:0.0047,PEN:5.4,ARS:0.019};
 d.settings.fxRates=Object.assign(defFx,d.settings.fxRates||{});
 d.settings.fxRates.MXN=1;
 if(!d.look.pubCurrency)d.look.pubCurrency="MXN";
 d.products=(d.products||[]).map(function(p){
  if(!Array.isArray(p.badges)){
   var b=[];
   if(p.feat)b.push("mas_pedido");
   p.badges=b;
  }
  if(!Array.isArray(p.imgs))p.imgs=p.img?[p.img]:[];
  if(!p.img&&p.imgs[0])p.img=p.imgs[0];
  return p;
 });
 d.inv=(d.inv||[]).map(function(i){
  if(i.matType==="vinyl"&&!Array.isArray(i.scraps))i.scraps=[];
  return i;
 });
 d.quotes=(d.quotes||[]).map(function(q){
  var tot=+q.total||0;
  var cost=q.cost!=null?+q.cost:Math.round(tot*.58);
  var prof=q.profit!=null?+q.profit:Math.max(0,tot-cost);
  return Object.assign({tech:"laser",status:"Confirmada",cost:cost,profit:prof,dateIso:q.dateIso||new Date().toISOString().slice(0,10)},q);
 });
 return d;
}
/* ESCUDO GLOBAL DE ERRORES + MOTOR DE FOTOS EN INDEXEDDB (v5.27 NIVEL 1 ESTABILIDAD) */
var ntErrLog=[],ntMediaCache={},ntMediaStats={count:0,bytes:0,ready:false},ntMediaDbP=null;
function logAppError(src,msg){
 var entry={t:new Date().toLocaleTimeString("es-MX",{hour:"2-digit",minute:"2-digit",second:"2-digit"}),src:String(src||"app"),msg:String(msg||"Error desconocido").slice(0,220)};
 ntErrLog.unshift(entry);
 if(ntErrLog.length>15)ntErrLog.length=15;
 renderSysHealth();
}
window.addEventListener("error",function(ev){
 logAppError("JS",ev&&ev.message?ev.message:"Error de ejecución");
});
window.addEventListener("unhandledrejection",function(ev){
 var r=ev&&ev.reason;
 logAppError("Async",r&&r.message?r.message:String(r||"Promesa rechazada"));
});
function renderSysHealth(){
 var b=$("sysHealthBadge"),sub=$("sysHealthSub"),wr=$("sysErrWrap"),ls=$("sysErrList");
 if(!b)return;
 if(!ntErrLog.length){
  b.className="bg ok";b.textContent="Estable ✓";
  if(sub)sub.textContent="Escudo de errores activo · sin incidentes registrados.";
  if(wr)wr.style.display="none";
 }else{
  b.className="bg wn";b.textContent=ntErrLog.length+" aviso"+(ntErrLog.length>1?"s":"");
  if(sub)sub.textContent="Se capturaron "+ntErrLog.length+" evento(s) sin detener la app.";
  if(wr)wr.style.display="block";
  if(ls)ls.innerHTML=ntErrLog.map(function(e){
   return '<div style="padding:7px 10px;border-radius:10px;background:var(--sr);border:1px solid var(--gb)"><b>['+esc(e.t)+'] '+esc(e.src)+':</b> '+esc(e.msg)+'</div>';
  }).join("");
 }
}
function copyDiagReport(){
 var rep="Nothink AI "+APP_VERSION+"\nUA: "+navigator.userAgent+"\nMedia IDB: "+ntMediaStats.count+" fotos ("+Math.round(ntMediaStats.bytes/1024)+" KB)\nErrores: "+(ntErrLog.length?JSON.stringify(ntErrLog):"Ninguno");
 if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(rep).then(function(){toast("Diagnóstico copiado")},function(){toast("No se pudo copiar")});
 else toast("Diagnóstico listo");
}
function clearDiagLog(){ntErrLog=[];renderSysHealth();toast("Registro limpiado")}
function ntHashStr(s){
 var h=2166136261;
 var step=Math.max(1,Math.floor(s.length/256));
 for(var i=0;i<s.length;i+=step){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}
 return ((h>>>0).toString(36))+"_"+s.length.toString(36);
}
function ntOpenMediaDb(){
 if(ntMediaDbP)return ntMediaDbP;
 if(typeof indexedDB==="undefined")return Promise.resolve(null);
 ntMediaDbP=new Promise(function(resolve){
  try{
   var req=indexedDB.open("nothink_media_v1",1);
   req.onupgradeneeded=function(ev){
    var idb=ev.target.result;
    if(!idb.objectStoreNames.contains("blobs"))idb.createObjectStore("blobs",{keyPath:"k"});
   };
   req.onsuccess=function(ev){ntMediaStats.ready=true;resolve(ev.target.result)};
   req.onerror=function(){resolve(null)};
  }catch(e){resolve(null)}
 });
 return ntMediaDbP;
}
function ntMediaPutBatch(items){
 if(!items||!items.length)return Promise.resolve();
 return ntOpenMediaDb().then(function(idb){
  if(!idb)return;
  return new Promise(function(resolve){
   try{
    var tx=idb.transaction("blobs","readwrite");
    var st=tx.objectStore("blobs");
    items.forEach(function(it){st.put({k:it.k,data:it.data,ts:Date.now()})});
    tx.oncomplete=function(){resolve()};
    tx.onerror=function(){resolve()};
   }catch(e){resolve()}
  });
 });
}
function ntMediaGetAll(keys){
 if(!keys||!keys.length)return Promise.resolve({});
 return ntOpenMediaDb().then(function(idb){
  if(!idb)return {};
  return new Promise(function(resolve){
   var out={};
   try{
    var tx=idb.transaction("blobs","readonly");
    var st=tx.objectStore("blobs");
    var left=keys.length;
    keys.forEach(function(k){
     var r=st.get(k);
     r.onsuccess=function(){if(r.result&&r.result.data)out[k]=r.result.data;if(--left<=0)resolve(out)};
     r.onerror=function(){if(--left<=0)resolve(out)};
    });
   }catch(e){resolve(out)}
  });
 });
}
function walkMediaFields(obj,fn){
 if(!obj||typeof obj!=="object")return;
 if(obj.settings&&typeof obj.settings.avatar==="string")obj.settings.avatar=fn(obj.settings.avatar);
 (obj.products||[]).forEach(function(p){
  if(typeof p.img==="string")p.img=fn(p.img);
  if(Array.isArray(p.imgs))p.imgs=p.imgs.map(function(im){return typeof im==="string"?fn(im):im});
 });
 (obj.combos||[]).forEach(function(c){if(typeof c.img==="string")c.img=fn(c.img)});
 (obj.portfolio||[]).forEach(function(it){if(typeof it.img==="string")it.img=fn(it.img)});
 (obj.inv||[]).forEach(function(it){if(typeof it.img==="string")it.img=fn(it.img)});
 (obj.expenses||[]).forEach(function(ex){if(typeof ex.receipt==="string")ex.receipt=fn(ex.receipt)});
 (obj.jobs||[]).forEach(function(j){if(typeof j.refImg==="string")j.refImg=fn(j.refImg)});
}
function extractMediaForStorage(srcDb){
 var clone=JSON.parse(JSON.stringify(srcDb));
 var toStore=[],seen={},cnt=0,bytes=0;
 if(typeof indexedDB!=="undefined"){
  walkMediaFields(clone,function(val){
   if(typeof val==="string"&&val.indexOf("data:image/")===0&&val.length>4096){
    var ref="idb://m_"+ntHashStr(val);
    ntMediaCache[ref]=val;
    if(!seen[ref]){seen[ref]=true;cnt++;bytes+=val.length;toStore.push({k:ref,data:val})}
    return ref;
   }
   if(typeof val==="string"&&val.indexOf("idb://")===0){
    if(!seen[val]){seen[val]=true;cnt++;if(ntMediaCache[val])bytes+=ntMediaCache[val].length}
   }
   return val;
  });
  ntMediaStats.count=cnt;
  ntMediaStats.bytes=bytes;
 }
 return {slim:clone,toStore:toStore};
}
function hydrateMediaFromIdb(){
 var refs=[],seen={};
 walkMediaFields(db,function(val){
  if(typeof val==="string"&&val.indexOf("idb://")===0){
   if(ntMediaCache[val])return ntMediaCache[val];
   if(!seen[val]){seen[val]=true;refs.push(val)}
  }
  return val;
 });
 if(!refs.length){renderStorageMeter();return Promise.resolve()}
 return ntMediaGetAll(refs).then(function(map){
  var restored=0,bytes=0;
  walkMediaFields(db,function(val){
   if(typeof val==="string"&&val.indexOf("idb://")===0&&map[val]){
    ntMediaCache[val]=map[val];
    restored++;bytes+=map[val].length;
    return map[val];
   }
   return val;
  });
  ntMediaStats.count=Object.keys(map).length;
  ntMediaStats.bytes=bytes;
  if(restored>0){
   renderProfileAndRating();renderStep1Products();renderProducts();renderExpenses();
   if(document.body.classList.contains("pub"))renderPublicAll();
  }
  renderStorageMeter();
 });
}
function load(){
 try{
  var r=localStorage.getItem(KEY);
  if(r)return migrateDb(JSON.parse(r));
 }catch(e){
  logAppError("load","Datos principales dañados, intentando respaldo automático");
  try{
   var bak=localStorage.getItem(KEY+"_bak");
   if(bak){
    var rec=migrateDb(JSON.parse(bak));
    setTimeout(function(){toast("Datos recuperados desde respaldo automático ✓")},600);
    return rec;
   }
  }catch(e2){}
 }
 return JSON.parse(JSON.stringify(seed));
}
function save(){
 try{
  if(!db.meta)db.meta={};
  db.meta.localUpdatedAt=new Date().toISOString();
  var pack=extractMediaForStorage(db);
  var json=JSON.stringify(pack.slim);
  localStorage.setItem(KEY,json);
  try{localStorage.setItem(KEY+"_bak",json)}catch(eBak){}
  if(pack.toStore.length)ntMediaPutBatch(pack.toStore).then(renderStorageMeter);
  renderStorageMeter();
  renderBackupReminder();
  if(typeof setPubEditSyncState==="function")setPubEditSyncState(sbHasActiveSession()?"saving":"local");
  if(typeof scheduleCloudAutoPush==="function")scheduleCloudAutoPush();
  return true;
 }catch(e){
  logAppError("save",e&&e.message?e.message:"QuotaExceeded");
  toast("Almacenamiento casi lleno: exporta tu respaldo JSON");
  renderStorageMeter();
  return false;
 }
}
function renderBackupReminder(){
 var ban=$("backupRemBanner"),txt=$("backupRemTxt");
 var meta=(db&&db.meta)||{};
 var sales=+(meta.salesSinceBackup||0);
 var daysAgo=meta.lastBackupIso?Math.floor((Date.now()-new Date(meta.lastBackupIso+"T12:00:00").getTime())/86400000):999;
 var need=(sales>=8)||(daysAgo>=7&&((db.quotes&&db.quotes.length>7)||(db.products&&db.products.length>6)));
 if(ban)ban.style.display=need?"flex":"none";
 if(txt&&need){
  txt.textContent=meta.lastBackupIso?("Llevas "+daysAgo+" días ("+sales+" ventas nuevas) sin guardar respaldo JSON."):("Aún no has descargado tu primera copia de seguridad JSON.");
 }
}
function renderStorageMeter(){
 var el=$("storageMeter");if(!el)return;
 var raw="";
 try{raw=localStorage.getItem(KEY)||""}catch(e){}
 var bytes=new Blob([raw]).size,kb=bytes/1024,limitKb=5120,pct=Math.min(100,Math.round(kb/limitKb*100));
 var cls=pct>=85?"bd":(pct>=65?"wn":"ok");
 var label=kb>=1024?(kb/1024).toFixed(2)+" MB":Math.round(kb)+" KB";
 var mKb=Math.round((ntMediaStats.bytes||0)/1024);
 var mLbl=mKb>=1024?(mKb/1024).toFixed(2)+" MB":(mKb+" KB");
 el.innerHTML='<div class="mt" style="font-size:11px"><span>Datos locales (texto)</span><b class="mono">'+label+' / 5 MB ('+pct+'%)</b></div>'+
 '<div class="mbar"><i class="'+cls+'" style="width: '+Math.max(2,pct)+'%"></i></div>'+
 '<div class="mt" style="font-size:11px;margin-top:8px"><span>Fotos en IndexedDB (alta capacidad)</span><b class="mono">'+ntMediaStats.count+' foto'+(ntMediaStats.count===1?'':'s')+' · '+mLbl+'</b></div>'+
 '<div style="color:var(--m);font-size:10px;margin-top:4px">'+(pct>=80?"Espacio de texto alto: exporta respaldo JSON.":"Almacenamiento optimizado y saludable en este navegador.")+'</div>';
}
function confirmAction(title,desc,btnLabel,cb){
 confirmCb=cb;
 $("cmTitle").textContent=title||"Confirmar acción";
 $("cmDesc").textContent=desc||"Esta acción no se puede deshacer.";
 $("cmOk").textContent=btnLabel||"Eliminar";
 $("confirmModal").classList.add("on");
}
function closeConfirm(){confirmCb=null;$("confirmModal").classList.remove("on")}
function runConfirm(){var fn=confirmCb;closeConfirm();if(typeof fn==="function")fn()}
function $(i){return document.getElementById(i)}
var pubCurrencyChoice="";
try{pubCurrencyChoice=localStorage.getItem("nothink_pub_cur")||""}catch(e){}
function currencyInfo(code){
 for(var i=0;i<CURRENCIES.length;i++)if(CURRENCIES[i].code===code)return CURRENCIES[i];
 return CURRENCIES[0];
}
function getAdminCurrency(){return (db&&db.settings&&db.settings.currency)||"MXN"}
function getPubCurrency(){
 var en=(db&&db.settings&&Array.isArray(db.settings.enabledCurrencies))?db.settings.enabledCurrencies:["MXN"];
 var def=(db&&db.look&&db.look.pubCurrency)||"MXN";
 if(pubCurrencyChoice&&en.indexOf(pubCurrencyChoice)>=0)return pubCurrencyChoice;
 if(en.indexOf(def)>=0)return def;
 return en[0]||"MXN";
}
function fxRateFor(code){
 if(!code||code==="MXN")return 1;
 var r=(db&&db.settings&&db.settings.fxRates&&+db.settings.fxRates[code])||currencyInfo(code).defRate||1;
 return r>0?r:1;
}
function mx(n,forceCode){
 var code=forceCode==="pub"?getPubCurrency():(forceCode==="admin"?getAdminCurrency():(forceCode||(document.body&&document.body.classList.contains("pub")?getPubCurrency():getAdminCurrency())));
 var info=currencyInfo(code);
 var val=(+n||0)/fxRateFor(code);
 if(info.dec>0){
  return info.sym+val.toLocaleString("es-MX",{minimumFractionDigits:2,maximumFractionDigits:2});
 }
 return info.sym+Math.round(val).toLocaleString("es-MX");
}
function syncCurrencyUI(){
 var en=(db&&db.settings&&Array.isArray(db.settings.enabledCurrencies)&&db.settings.enabledCurrencies.length)?db.settings.enabledCurrencies:["MXN"];
 var admCur=getAdminCurrency();
 var pubCur=getPubCurrency();
 var optsHtml=en.map(function(c){var inf=currencyInfo(c);return '<option value="'+c+'">'+c+' ('+inf.sym+')</option>'}).join("");
 if($("adminCurSel")){
  $("adminCurSel").innerHTML=optsHtml;
  if(en.indexOf(admCur)<0)$("adminCurSel").innerHTML+='<option value="'+admCur+'">'+admCur+'</option>';
  $("adminCurSel").value=admCur;
 }
 if($("pubCurSel")){
  $("pubCurSel").innerHTML=optsHtml;
  $("pubCurSel").value=pubCur;
  $("pubCurSel").style.display=en.length>1?"inline-block":"none";
 }
 if($("pubCurWrap"))$("pubCurWrap").style.display=en.length>1?"inline-flex":"none";
 renderCurrencySettings();
}
function renderCurrencySettings(){
 var en=(db.settings.enabledCurrencies||["MXN"]);
 var admCur=getAdminCurrency(),pubDef=db.look.pubCurrency||"MXN";
 if($("adminCurPills"))$("adminCurPills").innerHTML=en.map(function(c){
  var inf=currencyInfo(c);
  return '<button type="button" class="pill-opt sm'+(admCur===c?' on':'')+'" onclick="setAdminCurrency(\''+c+'\')">'+c+' · '+inf.sym+'</button>';
 }).join("");
 if($("pubDefCurPills"))$("pubDefCurPills").innerHTML=en.map(function(c){
  var inf=currencyInfo(c);
  return '<button type="button" class="pill-opt sm'+(pubDef===c?' on':'')+'" onclick="setPubDefCurrency(\''+c+'\')">'+c+' · '+inf.sym+'</button>';
 }).join("");
 if($("enabledCurPills"))$("enabledCurPills").innerHTML=CURRENCIES.map(function(inf){
  var on=en.indexOf(inf.code)>=0;
  return '<button type="button" class="perk-pill'+(on?' on':'')+'" onclick="toggleEnabledCurrency(\''+inf.code+'\')">'+(on?'✓ ':'+ ')+inf.code+' · '+esc(inf.name)+'</button>';
 }).join("");
 if($("fxRatesGrid")){
  var others=en.filter(function(c){return c!=="MXN"});
  $("fxRatesGrid").innerHTML=others.length?others.map(function(c){
   var inf=currencyInfo(c),r=fxRateFor(c);
   var disp=(r<1?Number(r).toFixed(4):Number(r).toFixed(2));
   return '<div class="fx-auto-chip"><span>1 '+c+' ('+inf.sym+')</span><b class="mono">$'+disp+' MXN</b></div>';
  }).join(""):'<div class="ss" style="grid-column:1/-1">Activa otra divisa arriba (ej. USD o EUR) para detectar su tipo de cambio automáticamente.</div>';
 }
 if($("fxAutoStatus")){
  var ts=db.settings&&db.settings.fxLastAuto;
  $("fxAutoStatus").textContent=ts?("Detectado automáticamente · "+ts):"Detección automática activa (base MXN)";
 }
}
var fxFetching=false;
function fetchAutoFxRates(silent){
 if(fxFetching)return;
 fxFetching=true;
 if(!silent&&$("fxAutoStatus"))$("fxAutoStatus").textContent="Actualizando tipos de cambio...";
 var applyRates=function(ratesObj){
  if(!ratesObj||typeof ratesObj!=="object")return false;
  if(!db.settings.fxRates)db.settings.fxRates={};
  var updated=0;
  CURRENCIES.forEach(function(inf){
   if(inf.code==="MXN")return;
   var perMxn=+ratesObj[inf.code];
   if(perMxn>0){
    var mxnPerUnit=1/perMxn;
    db.settings.fxRates[inf.code]=mxnPerUnit<1?+mxnPerUnit.toFixed(4):+mxnPerUnit.toFixed(2);
    updated++;
   }
  });
  if(updated>0){
   db.settings.fxLastAuto=new Date().toLocaleString("es-MX",{day:"2-digit",month:"short",hour:"2-digit",minute:"2-digit"});
   db.settings.fxLastTs=Date.now();
   save();renderCurrencySettings();refreshActiveCurrencyViews();
   if(!silent)toast("Tipos de cambio actualizados en automático");
   return true;
  }
  return false;
 };
 fetch("https://open.er-api.com/v6/latest/MXN")
  .then(function(r){return r.json()})
  .then(function(d){
   if(!applyRates(d&&d.rates))throw new Error("fallback");
  })
  .catch(function(){
   return fetch("https://api.frankfurter.app/latest?from=MXN")
    .then(function(r){return r.json()})
    .then(function(d){if(!applyRates(d&&d.rates))throw new Error("offline")})
    .catch(function(){
     if(!silent)toast("Sin conexión: usando tipos de cambio guardados");
     renderCurrencySettings();
    });
  })
  .finally(function(){fxFetching=false});
}
function refreshActiveCurrencyViews(){
 if(document.body.classList.contains("pub")){
  renderPublicAll();
  if($("cartDrawer")&&$("cartDrawer").classList.contains("on"))renderCart();
 }else{
  if($("v-dashboard")&&$("v-dashboard").classList.contains("on"))startDash();
  renderInv();renderExpenses();renderClients();renderProducts();renderQuotes();renderProdCobros();calc();renderStep1Products();
 }
}
function setAdminCurrency(code){
 db.settings.currency=code||"MXN";
 save();syncCurrencyUI();refreshActiveCurrencyViews();
 toast("Moneda del panel: "+db.settings.currency);
}
function setPubDefCurrency(code){
 db.look.pubCurrency=code||"MXN";
 save();syncCurrencyUI();
 toast("Moneda predeterminada del catálogo: "+db.look.pubCurrency);
}
function setPubCurrency(code){
 pubCurrencyChoice=code||"MXN";
 try{localStorage.setItem("nothink_pub_cur",pubCurrencyChoice)}catch(e){}
 syncCurrencyUI();
 renderPublicAll();
 if($("cartDrawer")&&$("cartDrawer").classList.contains("on"))renderCart();
 toast("Catálogo en "+pubCurrencyChoice);
}
function toggleEnabledCurrency(code){
 if(code==="MXN")return toast("MXN es la moneda base estándar");
 var en=db.settings.enabledCurrencies||["MXN"];
 var i=en.indexOf(code);
 if(i>=0){
  en.splice(i,1);
  if(db.settings.currency===code)db.settings.currency="MXN";
  if(db.look.pubCurrency===code)db.look.pubCurrency="MXN";
 }else en.push(code);
 db.settings.enabledCurrencies=en;
 save();syncCurrencyUI();refreshActiveCurrencyViews();
}
function updateFxRate(code,val){
 var v=+val;if(!v||v<=0)return;
 db.settings.fxRates[code]=v;
 save();refreshActiveCurrencyViews();
}
function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
/* MENÚ CONTEXTUAL FLOTANTE "···" v4.0 */
var ctxActions=[];
function openCtxMenu(ev,items){
 if(ev){ev.preventDefault();ev.stopPropagation()}
 var m=$("ctxMenu");if(!m)return;
 ctxActions=items||[];
 m.innerHTML=ctxActions.map(function(it,idx){
  if(it.sep)return '<div class="ctx-sep"></div>';
  return '<button class="ctx-item'+(it.bad?' bad':'')+'" type="button" onclick="runCtxItem('+idx+')">'+esc(it.lbl)+'</button>';
 }).join("");
 m.classList.add("on");
 var rect=ev&&ev.currentTarget?ev.currentTarget.getBoundingClientRect():{right:window.innerWidth-16,bottom:120,top:120};
 var mw=m.offsetWidth||200,mh=m.offsetHeight||180;
 var left=Math.max(10,Math.min(window.innerWidth-mw-10,rect.right-mw));
 var top=(rect.bottom+mh+14<window.innerHeight)?(rect.bottom+6):Math.max(10,rect.top-mh-6);
 m.style.left=left+"px";m.style.top=top+"px";
}
function runCtxItem(idx){
 var it=ctxActions[idx];closeCtxMenu();
 if(it&&typeof it.fn==="function")it.fn();
}
function closeCtxMenu(){var m=$("ctxMenu");if(m)m.classList.remove("on");ctxActions=[]}
document.addEventListener("click",function(e){
 var m=$("ctxMenu");
 if(m&&m.classList.contains("on")&&!m.contains(e.target))closeCtxMenu();
});
function openQuoteMenu(ev,id){
 var q=(db.quotes||[]).filter(function(x){return x.id===id})[0];if(!q)return;
 var lnkJob=(db.jobs||[]).filter(function(j){return j.folio&&j.folio===q.folio})[0];
 var items=[
  {lbl:"Cargar en Cotizador",fn:function(){loadQuote(id)}},
  {lbl:"Descargar Ticket JPEG",fn:function(){downloadSavedJpeg(id)}},
  {lbl:"Descargar Nota PDF",fn:function(){printSavedQuote(id)}},
  {lbl:"Enviar por WhatsApp",fn:function(){waSavedQuote(id)}}
 ];
 if(lnkJob){
  items.push({sep:true});
  if((+lnkJob.balance||0)>0)items.push({lbl:"Registrar abono ("+mx(lnkJob.balance)+")",fn:function(){openPayModal(lnkJob.id)}});
  items.push({lbl:"Etiqueta QR de paquete",fn:function(){openLabelModal(lnkJob.id)}});
 }
 items.push({sep:true});
 items.push({lbl:"Eliminar del historial",bad:true,fn:function(){delQuote(id)}});
 openCtxMenu(ev,items);
}
function openJobMenu(ev,id){
 var j=(db.jobs||[]).filter(function(x){return x.id===id})[0];if(!j)return;
 var stIdx=stages.map(function(s){return s.k}).indexOf(j.stage);
 var items=[
  {lbl:"Editar pedido y checklist",fn:function(){openJob(id)}},
  {lbl:"Avisar por WhatsApp",fn:function(){waJob(id)}}
 ];
 if((+j.balance||0)>0)items.push({lbl:"Registrar abono ("+mx(j.balance)+")",fn:function(){openPayModal(id)}});
 items.push({sep:true});
 items.push({lbl:"Imprimir Orden PDF",fn:function(){printJobOrder(id)}});
 items.push({lbl:"Etiqueta QR de paquete",fn:function(){openLabelModal(id)}});
 if(stIdx>0)items.push({lbl:"← Regresar etapa anterior",fn:function(){moveJob(id,-1)}});
 items.push({sep:true});
 items.push({lbl:"Eliminar pedido",bad:true,fn:function(){delJob(id)}});
 openCtxMenu(ev,items);
}
function openInvMenu(ev,id){
 openCtxMenu(ev,[
  {lbl:"Editar insumo",fn:function(){openInv(id)}},
  {sep:true},
  {lbl:"Eliminar del inventario",bad:true,fn:function(){delInv(id)}}
 ]);
}
function openCliMenu(ev,id){
 openCtxMenu(ev,[
  {lbl:"Editar cliente",fn:function(){openClient(id)}},
  {lbl:"Enviar WhatsApp",fn:function(){waClient(id)}},
  {sep:true},
  {lbl:"Eliminar cliente",bad:true,fn:function(){delClient(id)}}
 ]);
}
function toast(m){var t=$("toast");t.textContent=m;t.classList.add("on");setTimeout(function(){t.classList.remove("on")},1900)}
function sidebar(o){
 cancelSidebarClose();
 document.body.classList.toggle("sbo",o);
 if(o)setTimeout(moveNavPill,60);
}
function openSidebarHover(){
 if(document.body.classList.contains("pub"))return;
 cancelSidebarClose();
 document.body.classList.add("sbo");
 setTimeout(moveNavPill,60);
}
function cancelSidebarClose(){if(sbTimer){clearTimeout(sbTimer);sbTimer=null}}
function scheduleSidebarClose(){
 cancelSidebarClose();
 sbTimer=setTimeout(function(){document.body.classList.remove("sbo")},260);
}
function uid(){return "x"+Math.random().toString(36).slice(2,9)}
function formatWa(phone){
 var d=String(phone||"").replace(/\D/g,"");
 if(!d)return "";
 if(d.length===10)return "52"+d;
 return d;
}
function parseLocalDate(iso){
 var p=String(iso||"").split("-");
 if(p.length===3)return new Date(+p[0],+p[1]-1,+p[2]);
 return new Date();
}
function copyPublicLink(){
 var custom=(db.settings&&db.settings.catalogUrl||"").trim();
 var baseLocal=location.href.split("?")[0].split("#")[0].replace(/admin\.html$/i,"index.html");
 var url=custom||(isHostedWeb()?location.origin:baseLocal);
 if(navigator.clipboard&&navigator.clipboard.writeText){
  navigator.clipboard.writeText(url).then(function(){toast("Enlace público copiado")},function(){toast(url)});
 }else{
  var ta=document.createElement("textarea");ta.value=url;document.body.appendChild(ta);ta.select();
  try{document.execCommand("copy");toast("Enlace público copiado")}catch(e){toast("Copia el enlace manualmente")}
  document.body.removeChild(ta);
 }
}

/* RUTAS */
function moveNavPill(){}
var pubAdminEditMode=false,pubAdminUnlockedSession=false,pubAdminDrawerTab="reqs",shCarIdx=0,shAnalyticsInit=false;
function canUsePubAdmin(){
 return (!!pubAdminUnlockedSession||(sbHasActiveSession()&&!isPublicUrlMode))&&isAdminUnlocked();
}
function openMobQuickMenu(){
 var el=$("mobQuickSheet");if(el)el.classList.add("on");
}
function closeMobQuickMenu(){
 var el=$("mobQuickSheet");if(el)el.classList.remove("on");
}
function route(n){
 if(n!=="catalog"&&typeof sbRequiresAdminAuth==="function"&&sbRequiresAdminAuth()){
  openPublic(false);
  openSbLoginModal(function(){route(n)});
  return;
 }
 var openCobrosAfter=false;
 if(n==="services")n="quote";
 if(n==="production"){n="expenses";openCobrosAfter=true}
 if(n==="catalog"){openPublic(true);return}
 document.body.classList.remove("pub");
 document.body.classList.toggle("on-dash",n==="dashboard");
 document.body.classList.toggle("on-quote",n==="quote");
 var v=document.querySelectorAll(".v");for(var i=0;i<v.length;i++)v[i].classList.remove("on");
 var el=$("v-"+n);if(el){void el.offsetWidth;el.classList.add("on");}
 var sb=document.querySelectorAll("#shPillBar .sh-pbtn");for(var k=0;k<sb.length;k++)sb[k].classList.toggle("on",sb[k].getAttribute("data-sh")===n);
 var labels={dashboard:"Inicio",quote:"Cotizador",inventory:"Inventario",expenses:"Finanzas",clients:"Clientes",settings:"Configuración"};
 $("rLabel").textContent=labels[n]||"Inicio";
 closeMobQuickMenu();window.scrollTo(0,0);
 if(n==="dashboard"){
  startDash();
 }else stopDashAnim();
 stopPubPhraseCycle();
 if(n==="quote"){
  fillInvSelect();fillDtfSelect();syncQuoteDefaults();syncWizardUI();renderStep1Machines();renderStep1Products();calc();renderQuotes();
 }
 if(n==="inventory")renderInv();
 if(n==="expenses"){
  renderExpenses();renderProdCobros();
  if(openCobrosAfter)expTab("cobros");
 }
 if(n==="clients")renderClients();
 if(n==="settings")fillSettings();
 if(typeof revalidateFromCloud==="function")revalidateFromCloud(false);
}
function openPublic(startEdit){
 stopDashAnim();
 closeMobQuickMenu();
 document.body.classList.remove("on-dash");
 document.body.classList.remove("on-quote");
 document.body.classList.add("pub");
 var ownerHere=(!isPublicUrlMode&&sbHasActiveSession())||!isHostedWeb();
 pubAdminUnlockedSession=!!((startEdit||ownerHere)&&isAdminUnlocked());
 pubAdminEditMode=!!(startEdit&&pubAdminUnlockedSession);
 var v=document.querySelectorAll(".v");for(var i=0;i<v.length;i++)v[i].classList.remove("on");
 $("pubView").classList.add("on");sidebar(false);window.scrollTo(0,0);applyThemeVisuals();syncPublicAdminBtn();syncPubAdminBar();syncCurrencyUI();renderPublicAll();startPubPhraseCycle();
 if(typeof revalidateFromCloud==="function")revalidateFromCloud(false);
 if(typeof trackCatalogVisitOnce==="function")trackCatalogVisitOnce();
 if(typeof tryOpenPendingDeepProduct==="function")setTimeout(tryOpenPendingDeepProduct,90);
}
function closePublic(){pubAdminEditMode=false;pubAdminUnlockedSession=false;stopPubPhraseCycle();if(typeof stopPubCatCarousels==="function")stopPubCatCarousels();route("dashboard");renderStep1Machines();renderStep1Products();applyThemeVisuals();syncPubWaFab();syncCurrencyUI();refreshActiveCurrencyViews()}
function openPubAdminWithPin(){
 var activate=function(){
  pubAdminUnlockedSession=true;pubAdminEditMode=true;
  syncPublicAdminBtn();syncPubAdminBar();renderPublicAll();
  window.scrollTo({top:0,behavior:"smooth"});
  toast("Modo Admin activado · toca el lápiz ✎ o el engrane ⚙ para editar");
 };
 if(typeof sbRequiresAdminAuth==="function"&&sbRequiresAdminAuth()){
  openSbLoginModal(activate);
 }else{
  activate();
 }
}
function togglePubAdminEdit(){
 if(!canUsePubAdmin()){
  openPubAdminWithPin();
  return;
 }
 pubAdminUnlockedSession=true;
 pubAdminEditMode=!pubAdminEditMode;
 syncPubAdminBar();
 renderPublicAll();
 toast(pubAdminEditMode?"Modo edición activado: toca los lápices ✎ para editar":"Vista previa de cliente activada");
}
function syncPubAdminBar(){
 var gear=$("pubAdmGearBtn"),edBtn=$("pubAdmEditBtn");
 var allowed=canUsePubAdmin();
 var inPub=document.body.classList.contains("pub");
 var editingNow=allowed&&pubAdminEditMode&&inPub;
 function syncPubEditRibbon(){
  var rib=$("pubEditModeRibbon");
  if(rib)rib.classList.toggle("on",editingNow);
 }
 document.body.classList.toggle("pub-editing",editingNow);
 syncPubEditRibbon();
 if(gear){
  gear.classList.toggle("on",allowed&&inPub);
  gear.classList.toggle("editing",editingNow);
 }
 if(edBtn){
  edBtn.classList.toggle("on",allowed&&inPub);
  edBtn.classList.toggle("editing",editingNow);
  edBtn.title=editingNow?"Salir de edición (ver como cliente)":"Editar catálogo en vivo";
 }
 if($("swPubEditModal"))$("swPubEditModal").classList.toggle("on",allowed&&pubAdminEditMode);
 var newReqs=(db.requests||[]).filter(function(r){return r.status==="Nueva"}).length;
 var pendRev=(db.reviews||[]).filter(function(r){return r.status==="Pendiente"}).length;
 var totAlert=newReqs+pendRev;
 if($("pubAdmNotifDot")){$("pubAdmNotifDot").textContent=totAlert;$("pubAdmNotifDot").classList.toggle("on",totAlert>0)}
 if($("pubReqBdg")){$("pubReqBdg").textContent=newReqs;$("pubReqBdg").style.display=newReqs>0?"inline-flex":"none"}
 if($("pubRevBdg")){$("pubRevBdg").textContent=pendRev;$("pubRevBdg").style.display=pendRev>0?"inline-flex":"none"}
}
function openPubAdminToolsModal(){
 syncPubAdminBar();
 if($("pubAdminToolsModal"))$("pubAdminToolsModal").classList.add("on");
}
function closePubAdminToolsModal(){
 if($("pubAdminToolsModal"))$("pubAdminToolsModal").classList.remove("on");
}
function movePubProduct(id,dir){
 var arr=db.products||[];
 var idx=-1;
 for(var i=0;i<arr.length;i++)if(arr[i].id===id){idx=i;break}
 if(idx<0)return;
 var cat=(arr[idx].stockCat||"").trim().toLowerCase();
 var target=-1;
 if(dir<0){
  for(var a=idx-1;a>=0;a--){
   if(((arr[a].stockCat||"").trim().toLowerCase())===cat){target=a;break}
  }
 }else{
  for(var b=idx+1;b<arr.length;b++){
   if(((arr[b].stockCat||"").trim().toLowerCase())===cat){target=b;break}
  }
 }
 if(target<0)return toast(dir<0?"Ya está al inicio de su grupo":"Ya está al final de su grupo");
 var tmp=arr[idx];arr[idx]=arr[target];arr[target]=tmp;
 for(var k=0;k<arr.length;k++)arr[k].sortOrder=k;
 save();syncAllCatalogConsumers();
 toast("Orden actualizado");
}
function togglePubProdVis(id){
 for(var i=0;i<db.products.length;i++)if(db.products[i].id===id){db.products[i].vis=!db.products[i].vis;break}
 save();renderProducts();syncPubAdminAfterMutation();toast("Visibilidad actualizada");
}
function togglePubComboVis(id){
 var list=db.combos||[];
 for(var i=0;i<list.length;i++)if(list[i].id===id){list[i].vis=!list[i].vis;break}
 save();renderCombosAdmin();syncPubAdminAfterMutation();toast("Visibilidad del combo actualizada");
}
function goPublicCatalogSettings(){
 closeDrawers();
 closePublic();
 route("settings");
 if(typeof setTab==="function")setTab("brand");
}
function openPubAdminDrawer(tabName){
 pubAdminDrawerTab=(tabName==="revs")?"revs":"reqs";
 renderPubAdminDrawer();
 openDrawer("pubAdminDrawer");
}
function renderPubAdminDrawer(){
 var body=$("pubAdmDrBody"),foot=$("pubAdmDrFoot"),ttl=$("pubAdmDrTitle"),sub=$("pubAdmDrSub");
 if(!body||!foot)return;
 if(pubAdminDrawerTab==="reqs"){
  if(ttl)ttl.textContent="Solicitudes del catálogo";
  if(sub)sub.textContent="Pedidos y consultas enviadas por tus clientes";
  var rlist=db.requests||[];
  body.innerHTML=rlist.length?rlist.map(function(r){
   var cls=r.status==="Atendida"?"ok":(r.status==="Cancelada"?"bd":"wn");
   var num=formatWa(r.phone);
   return '<div class="pn" style="margin-bottom:10px;padding:13px 14px">'+
   '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:6px"><b>'+esc(r.client)+'</b><span class="bg '+cls+'">'+esc(r.status)+'</span></div>'+
   '<div style="font-size:12.5px;color:var(--t);margin-bottom:4px">'+esc(r.product)+'</div>'+
   (r.notes?'<div style="font-size:11px;color:var(--m);margin-bottom:4px">Nota: '+esc(r.notes)+'</div>':'')+
   '<div style="font-size:10.5px;color:var(--f);margin-bottom:9px">'+esc(r.date||"")+' · '+esc(r.phone||"Por WhatsApp")+'</div>'+
   '<div style="display:flex;flex-wrap:wrap;gap:6px">'+(num?'<button class="p1 sm" type="button" onclick="window.open(\'https://wa.me/'+num+'\',\'_blank\')">WhatsApp</button>':'')+
   '<button class="p2 sm" type="button" onclick="setReq(\''+r.id+'\',\'Atendida\')">Atender</button>'+
   '<button class="gh sm" type="button" style="color:var(--w)" onclick="setReq(\''+r.id+'\',\'Cancelada\')">Cancelar</button>'+
   '<button class="gh sm" type="button" style="color:var(--b)" onclick="delReq(\''+r.id+'\')">×</button></div></div>';
  }).join(""):'<div class="emp">Sin solicitudes todavía.</div>';
  foot.innerHTML='<button class="p2" type="button" onclick="closeDrawers()">Cerrar</button>';
 }else{
  if(ttl)ttl.textContent="Reseñas de clientes";
  if(sub)sub.textContent="Aprueba u oculta comentarios antes de mostrarlos al público";
  var vlist=db.reviews||[];
  body.innerHTML=vlist.length?vlist.map(function(r){
   var cls=r.status==="Aprobada"?"ok":(r.status==="Oculta"?"bd":"wn");
   var st="★".repeat(Math.max(1,Math.min(5,+r.stars||5)));
   return '<div class="pn" style="margin-bottom:10px;padding:13px 14px">'+
   '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:5px"><b>'+esc(r.name)+'</b><span class="bg '+cls+'">'+esc(r.status)+'</span></div>'+
   '<div style="color:#e0a21c;font-weight:800;font-size:12px;margin-bottom:5px">'+st+' <span style="color:var(--f);font-weight:500">· '+esc(r.date||"")+'</span></div>'+
   '<div style="font-size:12.5px;color:var(--m);line-height:1.45;margin-bottom:9px">'+esc(r.comment)+'</div>'+
   '<div style="display:flex;flex-wrap:wrap;gap:6px">'+
   (r.status!=="Aprobada"?'<button class="p1 sm" type="button" onclick="setRevStatus(\''+r.id+'\',\'Aprobada\')">Aprobar</button>':'')+
   (r.status!=="Oculta"?'<button class="p2 sm" type="button" onclick="setRevStatus(\''+r.id+'\',\'Oculta\')">Ocultar</button>':'')+
   '<button class="gh sm" type="button" style="color:var(--b)" onclick="delReview(\''+r.id+'\')">Eliminar</button></div></div>';
  }).join(""):'<div class="emp">Aún no hay reseñas de clientes.</div>';
  foot.innerHTML='<button class="p2" type="button" onclick="closeDrawers()">Cerrar</button>';
 }
}
function openRealPublicCatalog(){
 var custom=(db.settings&&db.settings.catalogUrl||"").trim();
 var url=custom?custom:(isHostedWeb()?(location.origin+"/?t="+Date.now()):"./index.html");
 window.open(url,"_blank","noopener");
}
function setPubEditSyncState(state){
 var pill=$("pubEditSyncPill");if(!pill)return;
 if(state==="saving"){
  pill.className="pub-ed-sync is-saving";
  pill.textContent="⏳ Publicando...";
 }else if(state==="local"){
  pill.className="pub-ed-sync is-local";
  pill.textContent="● Guardado local";
 }else{
  pill.className="pub-ed-sync is-saved";
  pill.textContent="✓ Publicado";
 }
}
function syncPubAdminAfterMutation(){
 syncPubAdminBar();
 if(document.body.classList.contains("pub"))renderPublicAll();
 if($("pubAdminDrawer")&&$("pubAdminDrawer").classList.contains("on"))renderPubAdminDrawer();
}

/* DASHBOARD ANIMADO */
function confirmedQuotes(){
 return (db.quotes||[]).filter(function(q){return (q.status||"Confirmada")==="Confirmada"});
}
function metrics(){
 var qs=confirmedQuotes();
 var sales=qs.reduce(function(a,q){return a+(+q.total||0)},0);
 var grossProfit=qs.reduce(function(a,q){return a+(+q.profit||0)},0);
 var expTotal=(db.expenses||[]).reduce(function(a,e){return a+(+e.amount||0)},0);
 var profit=grossProfit-expTotal;
 var margin=sales>0?Math.round(profit/sales*100):0;
 var curYm=new Date().toISOString().slice(0,7);
 var prevD=new Date();prevD.setDate(1);prevD.setMonth(prevD.getMonth()-1);
 var prevYm=prevD.toISOString().slice(0,7);
 var curM=qs.filter(function(q){return String(q.dateIso||"").slice(0,7)===curYm}).reduce(function(a,q){return a+(+q.total||0)},0);
 var prevM=qs.filter(function(q){return String(q.dateIso||"").slice(0,7)===prevYm}).reduce(function(a,q){return a+(+q.total||0)},0);
 var delta=prevM>0?Math.round((curM-prevM)/prevM*100):null;
 var activeJobs=db.jobs.filter(function(j){return j.stage!=="ready"&&j.stage!=="delivered"});
 var active=activeJobs.length;
 var hours=activeJobs.reduce(function(a,j){return a+(+j.hours||0)},0);
 var cap=db.inv.reduce(function(a,i){return a+i.stock*i.cost},0);
 var alerts=db.inv.filter(function(i){return i.stock<i.min}).length;
 return {sales:sales,profit:profit,grossProfit:grossProfit,expTotal:expTotal,margin:margin,count:qs.length,delta:delta,active:active,totalJobs:db.jobs.length,hours:hours,cap:cap,alerts:alerts};
}
function countUp(el,to,money){
 var start=performance.now(),dur=1100;
 function step(t){
  var p=Math.min(1,(t-start)/dur),e=1-Math.pow(1-p,3),val=to*e;
  el.textContent=money?mx(val):Math.round(val);
  if(p<1)requestAnimationFrame(step);
 }
 requestAnimationFrame(step);
}
function setShSlide(idx){}
function renderShCarousel(){}
function openQuickNewProduct(){
 if(typeof openProduct==="function")openProduct(null);
}
function confirmOpenMaintenance(){
 var isOn=typeof getMaintCfg==="function"&&!!getMaintCfg().enabled;
 var title=isOn?"Abrir configuración de mantenimiento":"¿Configurar modo mantenimiento?";
 var desc=isOn?"El catálogo público está actualmente apagado. ¿Deseas abrir los ajustes para encenderlo o editar el mensaje?":"El modo mantenimiento oculta tu catálogo a tus clientes. ¿Deseas continuar a la configuración?";
 confirmAction(title,desc,"Continuar",function(){
  if(typeof openPubMaintModal==="function")openPubMaintModal();
 });
}
function renderMobileDash(){
 var m=metrics(),g=monthlyGoalStats();
 var cobJobs=(db.jobs||[]).filter(function(j){return (+j.balance||0)>0});
 var cobSum=cobJobs.reduce(function(a,j){return a+(+j.balance||0)},0);
 var actOrders=(db.jobs||[]).filter(function(j){return j.stage!=="delivered"}).length;
 var mesNom=new Date().toLocaleDateString("es-MX",{month:"long"});
 mesNom=mesNom.charAt(0).toUpperCase()+mesNom.slice(1);
 var dayTxt=new Date().toLocaleDateString("es-MX",{weekday:"short",day:"numeric",month:"short"});
 if($("shDateSub"))$("shDateSub").textContent=dayTxt.charAt(0).toUpperCase()+dayTxt.slice(1);
 if($("shMonthLbl"))$("shMonthLbl").textContent="Ventas de "+mesNom;
 if($("shGoalPill"))$("shGoalPill").textContent=g.pct+"% de tu meta ("+mx(g.goal)+")";
 if($("shSalesVal"))$("shSalesVal").textContent=mx(g.sales);
 if($("shNetVal"))$("shNetVal").textContent=mx(g.net);
 if($("shActOrdersVal"))$("shActOrdersVal").textContent=actOrders+(actOrders===1?" pedido":" pedidos");
 var pctClamped=Math.min(100,Math.max(0,+g.pct||0));
 if($("shGoalBar"))$("shGoalBar").style.width=pctClamped+"%";
 var ring=$("shGoalRing");
 if(ring){
  var circ=2*Math.PI*36;
  ring.style.strokeDasharray=circ.toFixed(2);
  ring.style.strokeDashoffset=(circ*(1-pctClamped/100)).toFixed(2);
 }
 if($("shGoalRingPct"))$("shGoalRingPct").textContent=Math.round(+g.pct||0)+"%";
 if($("shGoalMsg")){
  if(g.sales<=0)$("shGoalMsg").textContent="Registra tu primera venta del mes";
  else if(g.rem>0)$("shGoalMsg").textContent="Te faltan "+mx(g.rem)+" para alcanzar tu meta";
  else $("shGoalMsg").textContent="¡Meta del mes superada! +"+mx(g.sales-g.goal);
 }
 var curYmCnt=new Date().toISOString().slice(0,7);
 var monthSalesCnt=confirmedQuotes().filter(function(q){return String(q.dateIso||"").slice(0,7)===curYmCnt}).length;
 if($("shMonthSalesCnt"))$("shMonthSalesCnt").textContent=monthSalesCnt;
 if($("shQuoteTot"))$("shQuoteTot").textContent=mx(m.sales);
 if($("shQuoteSub"))$("shQuoteSub").textContent=m.count+(m.count===1?" venta confirmada":" ventas confirmadas");
 if($("dbCobCardVal"))$("dbCobCardVal").textContent=mx(cobSum);
 if($("dbCobCardSub"))$("dbCobCardSub").textContent=cobJobs.length?(cobJobs.length+(cobJobs.length===1?" pedido con saldo":" pedidos con saldo")):"Sin saldos pendientes";
 if($("dbCobTag"))$("dbCobTag").textContent=cobJobs.length?(cobJobs.length+" pend."):"Al día";
 if($("dbInvCardVal"))$("dbInvCardVal").textContent=mx(m.cap);
 if($("shInvSub"))$("shInvSub").textContent=m.alerts?(m.alerts+(m.alerts===1?" insumo bajo":" insumos bajos")):"Todo sano";
 if($("dbInvTag"))$("dbInvTag").textContent=m.alerts?(m.alerts+" alerta"+(m.alerts>1?"s":"")):"Sano";
 if($("shExpVal"))$("shExpVal").textContent=mx(g.exp);
 if($("shExpPct"))$("shExpPct").textContent=g.budPct+"%";
 if($("shExpSub"))$("shExpSub").textContent="Presupuesto "+mx(g.budget);
 if($("shCobDot"))$("shCobDot").classList.toggle("on",cobJobs.length>0);
 renderFuturePlans();
}
/* PLANES DE COMPRA E INVERSIÓN FUTURA */
var editPlanId=null;
function renderFuturePlans(){
 var box=$("dbPlansList"),sumEl=$("dbPlansSummary");
 if(!box)return;
 var list=Array.isArray(db.futurePlans)?db.futurePlans:[];
 var active=list.filter(function(p){return !p.done});
 var totCost=active.reduce(function(a,p){return a+(+p.cost||0)},0);
 var totSaved=active.reduce(function(a,p){return a+Math.min(+p.cost||0,+p.saved||0)},0);
 if(sumEl){
  sumEl.textContent=active.length?(active.length+(active.length===1?" meta pendiente":" metas pendientes")+" · Ahorrado "+mx(totSaved)+" de "+mx(totCost)):"Planea tu próxima máquina, herramienta o compra de stock";
 }
 if(!list.length){
  box.innerHTML='<div style="text-align:center;padding:12px 8px;font-size:12.5px;color:var(--m)">Aún no has anotado compras o inversiones futuras. Toca + para agregar una.</div>';
  return;
 }
 var sorted=list.slice().sort(function(a,b){
  if(!!a.done!==!!b.done)return a.done?1:-1;
  var pr={Alta:0,Media:1,Baja:2};
  return (pr[a.prio]!=null?pr[a.prio]:1)-(pr[b.prio]!=null?pr[b.prio]:1);
 });
 box.innerHTML=sorted.map(function(p){
  var cost=Math.max(0,+p.cost||0),saved=Math.max(0,+p.saved||0);
  var pct=cost>0?Math.min(100,Math.round((saved/cost)*100)):(p.done?100:0);
  var prCls=p.prio==="Alta"?"bd":(p.prio==="Media"?"wn":"ok");
  return '<div class="plan-row'+(p.done?' done':'')+'">'+
   '<div class="plan-row-top">'+
    '<div class="plan-row-l"><div class="plan-row-t"><span>'+esc(p.name)+'</span><span class="bg '+prCls+'" style="font-size:9.5px;padding:2px 7px">'+esc(p.prio||"Media")+'</span></div>'+
    '<div class="plan-row-sub">'+esc(p.cat||"Inversión")+(p.note?' · '+esc(p.note):'')+'</div></div>'+
    '<div class="plan-row-amt"><b class="mono">'+(cost>0?mx(cost):"Sin monto")+'</b><small class="mono">'+(cost>0?(mx(saved)+' ('+pct+'%)'):'')+'</small></div>'+
   '</div>'+
   (cost>0?'<div class="plan-bar"><i style="width:'+pct+'%"></i></div>':'')+
   '<div class="plan-acts"><span style="font-size:10.5px;color:var(--m)">'+(p.done?'Comprado ✓':(cost>0&&cost>saved?('Faltan '+mx(cost-saved)):(cost>0?'Listo para comprar ✓':'')))+'</span>'+
   '<div class="plan-acts-r">'+
    (!p.done&&cost>0?'<button type="button" onclick="quickFundPlan(\''+p.id+'\')">+ Abonar</button>':'')+
    '<button type="button" onclick="togglePlanDone(\''+p.id+'\')">'+(p.done?'Reabrir':'✓ Listo')+'</button>'+
    '<button type="button" onclick="openPlanModal(\''+p.id+'\')">✎</button>'+
    '<button type="button" style="color:var(--b)" onclick="delFuturePlan(\''+p.id+'\')">×</button>'+
   '</div></div></div>';
 }).join("");
}
function openPlanModal(id){
 editPlanId=id||null;
 var p=id?(db.futurePlans||[]).filter(function(x){return x.id===id})[0]:null;
 if($("planModalTitle"))$("planModalTitle").textContent=p?"Editar compra / inversión":"Nueva compra o inversión";
 if($("plName"))$("plName").value=p?p.name:"";
 if($("plCat"))$("plCat").value=p?(p.cat||"Máquina / Equipo"):"Máquina / Equipo";
 if($("plPrio"))$("plPrio").value=p?(p.prio||"Media"):"Media";
 if($("plCost"))$("plCost").value=p?(p.cost||""):"";
 if($("plSaved"))$("plSaved").value=p?(p.saved||""):"";
 if($("plNote"))$("plNote").value=p?(p.note||""):"";
 if($("planModal"))$("planModal").classList.add("on");
}
function closePlanModal(){editPlanId=null;if($("planModal"))$("planModal").classList.remove("on")}
function saveFuturePlan(){
 var nm=($("plName")?$("plName").value:"").trim();
 if(!nm)return toast("Escribe qué planeas comprar o invertir");
 if(!Array.isArray(db.futurePlans))db.futurePlans=[];
 var obj={
  name:nm,cat:$("plCat")?$("plCat").value:"Máquina / Equipo",
  prio:$("plPrio")?$("plPrio").value:"Media",
  cost:Math.max(0,+($("plCost")?$("plCost").value:0)||0),
  saved:Math.max(0,+($("plSaved")?$("plSaved").value:0)||0),
  note:($("plNote")?$("plNote").value:"").trim(),
  done:false
 };
 if(editPlanId){
  for(var i=0;i<db.futurePlans.length;i++)if(db.futurePlans[i].id===editPlanId){obj.id=editPlanId;obj.done=!!db.futurePlans[i].done;db.futurePlans[i]=obj}
 }else{obj.id=uid();db.futurePlans.unshift(obj)}
 save();closePlanModal();renderFuturePlans();toast("Plan guardado");
}
function quickFundPlan(id){
 var p=(db.futurePlans||[]).filter(function(x){return x.id===id})[0];if(!p)return;
 var rem=Math.max(0,(+p.cost||0)-(+p.saved||0));
 var raw=prompt("¿Cuánto deseas apartar/abonar para \""+p.name+"\"? (MXN)",rem>0?Math.min(500,rem):200);
 if(raw===null)return;
 var add=Math.max(0,+raw||0);if(!add)return;
 p.saved=(+p.saved||0)+add;
 save();renderFuturePlans();toast("Abonado "+mx(add)+" a "+p.name);
}
function togglePlanDone(id){
 var p=(db.futurePlans||[]).filter(function(x){return x.id===id})[0];if(!p)return;
 p.done=!p.done;
 save();renderFuturePlans();toast(p.done?"¡Compra completada!":"Plan reactivado");
}
function delFuturePlan(id){
 var p=(db.futurePlans||[]).filter(function(x){return x.id===id})[0];
 confirmAction("Eliminar plan","¿Eliminar \""+(p?p.name:"este plan")+"\" de tus compras futuras?","Eliminar",function(){
  db.futurePlans=(db.futurePlans||[]).filter(function(x){return x.id!==id});
  save();renderFuturePlans();toast("Plan eliminado");
 });
}

/* TELEMETRÍA ANIMADA DE SALUD DE MÁQUINAS (DESLIZABLE + TOCA PARA CONFIGURAR EN BURBUJA) */
var telIdx=0,telTimer=null,telSwitchTs=0,TEL_INTERVAL=10000,_telSwipeBound=false,_telSwipeMoved=false;
function telMachineHealth(m){
 var used=Math.max(0,+(m&&m.used)||0),svc=Math.max(1,+(m&&m.service)||500);
 var usePct=Math.min(100,Math.round((used/svc)*100));
 var health=Math.max(0,100-usePct);
 var status=usePct>=90?"bd":(usePct>=70?"wn":"ok");
 var label=status==="bd"?"Crítico · Mantenimiento":(status==="wn"?"Servicio próximo":"Saludable");
 var color=status==="bd"?"#fb7185":(status==="wn"?"#f59e0b":"#34d399");
 return {used:used,svc:svc,usePct:usePct,health:health,status:status,label:label,color:color,rem:Math.max(0,+(svc-used).toFixed(1))};
}
function renderTelemetryMeta(animate,dir){
 var macs=db.machines||[];
 var card=$("dbTelemetry");if(!card)return;
 if(!macs.length){card.style.display="none";return}
 card.style.display="block";
 initTelemetrySwipe();
 telIdx=((telIdx%macs.length)+macs.length)%macs.length;
 var apply=function(){
  var m=macs[telIdx]||macs[0];
  var h=telMachineHealth(m);
  card.className="db-tel st-"+h.status;
  var icoEl=$("telMacIco");
  if(icoEl){icoEl.className="db-tel-ico "+stationPastelClass(m);icoEl.style.background="var(--p-bg)";icoEl.style.color="var(--p-acc)";icoEl.innerHTML=machineIconSvg(m.icon)}
  if($("telMacName"))$("telMacName").textContent=m.name;
  if($("telMacSub"))$("telMacSub").textContent=h.status==="bd"?"Requiere mantenimiento · toca para configurar":(h.status==="wn"?("Faltan ~"+h.rem+" h · toca para configurar"):("Operación óptima · "+h.rem+" h · desliza o toca"));
  var bdg=$("telStateBadge");if(bdg)bdg.className="db-tel-badge "+h.status;
  if($("telStateTxt"))$("telStateTxt").textContent=h.label;
  if($("telHealthPct")){$("telHealthPct").textContent=h.health+"%";$("telHealthPct").style.color=h.color}
  if($("telHoursTxt"))$("telHoursTxt").textContent=Number(h.used).toFixed(1).replace(/\.0$/,"")+" / "+h.svc+" h";
  if($("telMaintBtn"))$("telMaintBtn").style.display=(h.status!=="ok")?"inline-flex":"none";
  var dots=$("telDots");
  if(dots){
   dots.innerHTML=macs.map(function(x,idx){
    return '<button class="db-tel-dot'+(idx===telIdx?' on':'')+'" type="button" title="'+esc(x.name)+'" onclick="event.stopPropagation();pickTelMachine('+idx+')"></button>';
   }).join("");
  }
 };
 var stg=$("dbTelStage");
 if(animate&&stg){
  var cls=dir>0?"is-swap-l":(dir<0?"is-swap-r":"is-swap");
  stg.classList.add(cls);
  setTimeout(function(){apply();stg.classList.remove("is-swap","is-swap-l","is-swap-r")},190);
 }else apply();
 telSwitchTs=performance.now();
}
function pickTelMachine(idx,dir){
 var macs=db.machines||[];if(!macs.length)return;
 telIdx=((idx%macs.length)+macs.length)%macs.length;
 renderTelemetryMeta(true,dir||0);
 restartTelTimer();
}
function stepTelMachine(delta){
 var macs=db.machines||[];if(macs.length<=1)return;
 pickTelMachine(telIdx+delta,delta);
}
function initTelemetrySwipe(){
 if(_telSwipeBound)return;
 var card=$("dbTelemetry");if(!card)return;
 _telSwipeBound=true;
 var sx=0,sy=0,active=false;
 function onStart(x,y){sx=x;sy=y;active=true;_telSwipeMoved=false}
 function onEnd(x,y){
  if(!active)return;
  active=false;
  var dx=x-sx,dy=y-sy;
  if(Math.abs(dx)>36&&Math.abs(dx)>Math.abs(dy)*1.15){
   _telSwipeMoved=true;
   stepTelMachine(dx<0?1:-1);
   setTimeout(function(){_telSwipeMoved=false},260);
  }
 }
 card.addEventListener("touchstart",function(e){if(e.touches&&e.touches.length===1)onStart(e.touches[0].clientX,e.touches[0].clientY)},{passive:true});
 card.addEventListener("touchend",function(e){if(e.changedTouches&&e.changedTouches[0])onEnd(e.changedTouches[0].clientX,e.changedTouches[0].clientY)},{passive:true});
 card.addEventListener("pointerdown",function(e){if(e.pointerType==="mouse")onStart(e.clientX,e.clientY)});
 card.addEventListener("pointerup",function(e){if(e.pointerType==="mouse")onEnd(e.clientX,e.clientY)});
 card.addEventListener("keydown",function(e){
  if(e.key==="ArrowRight"){e.preventDefault();stepTelMachine(1)}
  else if(e.key==="ArrowLeft"){e.preventDefault();stepTelMachine(-1)}
  else if(e.key==="Enter"||e.key===" "){e.preventDefault();openCurrentTelMachineConfig()}
 });
}
function openCurrentTelMachineConfig(ev){
 if(_telSwipeMoved)return;
 if(ev&&ev.target&&ev.target.closest&&ev.target.closest("button"))return;
 var macs=db.machines||[];
 var m=macs.length?(macs[telIdx%macs.length]||macs[0]):null;
 if(m)openSetMacId=m.id;
 openEmpModal("machines");
 if(m){
  setTimeout(function(){
   var row=document.querySelector('#machineSettings .mac-card-wrap.on');
   if(row&&row.scrollIntoView)row.scrollIntoView({behavior:"smooth",block:"nearest"});
  },120);
 }
}
function resetCurrentTelMachine(){
 resetMachineService(telIdx);
}
function restartTelTimer(){
 if(telTimer){clearInterval(telTimer);telTimer=null}
 var macs=db.machines||[];
 if(macs.length<=1)return;
 telTimer=setInterval(function(){
  if(!$("v-dashboard")||!$("v-dashboard").classList.contains("on")){clearInterval(telTimer);telTimer=null;return}
  telIdx=(telIdx+1)%((db.machines||[]).length||1);
  renderTelemetryMeta(true);
 },TEL_INTERVAL);
}
function drawTelemetryWave(clockSec){
 var cv=$("telCanvas");if(!cv)return;
 var rect=cv.getBoundingClientRect();
 if(rect.width<10||rect.height<10)return;
 var dpr=Math.min(2,window.devicePixelRatio||1);
 var w=Math.round(rect.width*dpr),h=Math.round(rect.height*dpr);
 if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}
 var ctx=cv.getContext("2d");
 ctx.setTransform(dpr,0,0,dpr,0,0);
 var W=rect.width,H=rect.height;
 ctx.clearRect(0,0,W,H);
 var macs=db.machines||[];if(!macs.length)return;
 var m=macs[telIdx%macs.length]||macs[0];
 var st=telMachineHealth(m);
 var col=st.color;
 var isDark=isDarkMode();

 // Rejilla sutil de fondo
 ctx.strokeStyle=isDark?"rgba(255,255,255,0.045)":"rgba(15,23,42,0.055)";
 ctx.lineWidth=1;
 for(var gy=1;gy<4;gy++){var y=Math.round((H/4)*gy)+0.5;ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(W,y);ctx.stroke()}
 for(var gx=1;gx<8;gx++){var x=Math.round((W/8)*gx)+0.5;ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,H);ctx.stroke()}

 // Forma de onda según salud: saludable (suave/estable), atención (pulso medio), crítico (pulso alerta)
 var speed=st.status==="bd"?2.6:(st.status==="wn"?1.75:1.1);
 var baseY=H*0.56;
 var pts=[];
 var steps=84;
 for(var i=0;i<=steps;i++){
  var u=i/steps;
  var px=u*W;
  var phase=(u*5.5)-(clockSec*speed);
  var py=baseY;
  if(st.status==="ok"){
   py=baseY+Math.sin(phase*2.1)*10+Math.sin(phase*4.3)*3.5;
  }else if(st.status==="wn"){
   var beatW=Math.exp(-Math.pow(((phase%1+1)%1-0.5)*9,2));
   py=baseY+Math.sin(phase*2.6)*8-(beatW*19);
  }else{
   var cyc=((phase%1)+1)%1;
   var spike=Math.exp(-Math.pow((cyc-0.46)*22,2))*(-28)+Math.exp(-Math.pow((cyc-0.54)*24,2))*16;
   py=baseY+Math.sin(phase*5.2)*4.5+spike;
  }
  py=Math.max(10,Math.min(H-10,py));
  pts.push({x:px,y:py});
 }

 // Relleno degradado sutil bajo la curva
 var grad=ctx.createLinearGradient(0,0,0,H);
 grad.addColorStop(0,col+(isDark?"44":"38"));
 grad.addColorStop(1,col+"00");
 ctx.beginPath();
 ctx.moveTo(pts[0].x,H);
 for(var j=0;j<pts.length;j++)ctx.lineTo(pts[j].x,pts[j].y);
 ctx.lineTo(pts[pts.length-1].x,H);
 ctx.closePath();
 ctx.fillStyle=grad;
 ctx.fill();

 // Línea principal luminosa
 ctx.beginPath();
 for(var k=0;k<pts.length;k++){
  if(k===0)ctx.moveTo(pts[k].x,pts[k].y);
  else ctx.lineTo(pts[k].x,pts[k].y);
 }
 ctx.strokeStyle=col;
 ctx.lineWidth=2.1;
 ctx.lineJoin="round";
 ctx.lineCap="round";
 ctx.shadowColor=col;
 ctx.shadowBlur=st.status==="bd"?12:7;
 ctx.stroke();
 ctx.shadowBlur=0;

 // Punto de pulso al extremo derecho
 var last=pts[pts.length-1];
 ctx.beginPath();ctx.arc(last.x-2,last.y,6.5,0,Math.PI*2);ctx.fillStyle=col+"33";ctx.fill();
 ctx.beginPath();ctx.arc(last.x-2,last.y,3.2,0,Math.PI*2);ctx.fillStyle=col;ctx.fill();

 // Barra de progreso de 10 segundos
 var pb=$("telProgBar");
 if(pb&&macs.length>1){
  var p=Math.min(100,Math.max(0,((performance.now()-telSwitchTs)/TEL_INTERVAL)*100));
  pb.style.width=p.toFixed(1)+"%";
  pb.style.background=col;
 }else if(pb){pb.style.width="100%";pb.style.background=col}
}
function startDash(){
 var m=metrics();
 var cobJobs=(db.jobs||[]).filter(function(j){return (+j.balance||0)>0});
 var cobSum=cobJobs.reduce(function(a,j){return a+(+j.balance||0)},0);
 $("kSalesNote").innerHTML=m.delta!=null?('<b>'+(m.delta>=0?'+':'')+m.delta+'%</b> vs. mes anterior · '+m.count+' ventas'):('<b>'+m.count+'</b> ventas confirmadas');
 $("kProfitNote").innerHTML='<b>'+m.margin+'%</b> margen neto'+(m.expTotal>0?' · −'+mx(m.expTotal)+' gastos':'');
 $("kHours").textContent=cobJobs.length?(cobJobs.length+(cobJobs.length===1?" venta con saldo":" ventas con saldo")):"Sin saldos pendientes";
 $("kStockNote").innerHTML=m.alerts?('<b style="color:var(--w)">'+m.alerts+' alerta'+(m.alerts>1?'s':'')+'</b> de stock bajo/crítico'):'Todo el inventario sano';
 $("rSales").setAttribute("data-p",m.sales>0?Math.min(100,Math.max(15,Math.round(m.count*10))):0);
 $("rProfit").setAttribute("data-p",Math.min(100,Math.max(0,m.margin)));
 $("rOrders").setAttribute("data-p",m.sales>0?Math.max(0,Math.min(100,Math.round((1-(cobSum/m.sales))*100))):100);
 $("rStock").setAttribute("data-p",db.inv.length?Math.round((db.inv.length-m.alerts)/db.inv.length*100):0);
 var rings=document.querySelectorAll(".kr .pg");
 for(var i=0;i<rings.length;i++)rings[i].style.strokeDashoffset=113;
 var bars=document.querySelectorAll(".bar i");for(var b=0;b<bars.length;b++)bars[b].style.width="0";
 renderMachines();renderPodium();renderMobileDash();
 requestAnimationFrame(function(){requestAnimationFrame(function(){
  countUp($("kSales"),m.sales,true);countUp($("kProfit"),m.profit,true);
  countUp($("kOrders"),cobSum,true);countUp($("kStock"),m.cap,true);
  var r=document.querySelectorAll(".kr .pg");
  for(var i=0;i<r.length;i++){var p=+r[i].getAttribute("data-p");r[i].style.strokeDashoffset=113-(113*p/100)}
  animBars();animPodium();
 })});
 buildLine(months);
 lineIntro=0;donutT=0;renderDashRadar();renderLegend();
 startDashLoop();
 cycleAI();
 if(typeof loadCatalogAnalytics==="function")loadCatalogAnalytics(false);
}
function renderDashRadar(){
 var el=$("dashRadar");
 var pills=[];
 var cobJobs=(db.jobs||[]).filter(function(j){return (+j.balance||0)>0});
 if(cobJobs.length){
  var cobSum=cobJobs.reduce(function(a,j){return a+(+j.balance||0)},0);
  pills.push('<button class="rad-pill wn" type="button" onclick="route(\'quote\');quoteTab(\'cobros\')"><i></i>'+cobJobs.length+' saldo'+(cobJobs.length===1?'':'s')+' por cobrar ('+mx(cobSum)+')</button>');
 }
 var recPend=(db.recurringExpenses||[]).filter(function(r){return !isRecPaidThisMonth(r.id)}).length;
 if(recPend)pills.push('<button class="rad-pill wn" type="button" onclick="route(\'expenses\');expTab(\'fixed\')"><i></i>'+recPend+' gasto'+(recPend===1?' fijo pendiente':'s fijos pendientes')+'</button>');
 var lowInv=(db.inv||[]).filter(function(i){return i.stock<i.min}).length;
 if(lowInv)pills.push('<button class="rad-pill wn" type="button" onclick="route(\'inventory\')"><i></i>'+lowInv+' insumo'+(lowInv===1?' bajo':'s bajos')+' en stock</button>');
 var newReqs=(db.requests||[]).filter(function(r){return r.status==="Nueva"}).length;
 if(newReqs)pills.push('<button class="rad-pill" type="button" onclick="openPublic(true);openPubAdminDrawer(\'reqs\')"><i></i>'+newReqs+' solicitud'+(newReqs===1?' nueva':'es nuevas')+'</button>');
 var pendRev=(db.reviews||[]).filter(function(r){return r.status==="Pendiente"}).length;
 if(pendRev)pills.push('<button class="rad-pill" type="button" onclick="openPublic(true);openPubAdminDrawer(\'revs\')"><i></i>'+pendRev+' reseña'+(pendRev===1?' por aprobar':'s por aprobar')+'</button>');
 if(el)el.innerHTML='<span class="rad-lbl">Pendientes hoy</span>'+(pills.length?pills.join(""):'<span class="rad-pill ok"><i></i>Todo al día hoy · sin pendientes</span>');
 if($("shAlertDot"))$("shAlertDot").classList.toggle("on",pills.length>0);
}
function monthlyGoalStats(){
 var curYm=new Date().toISOString().slice(0,7);
 var qs=confirmedQuotes().filter(function(q){return String(q.dateIso||"").slice(0,7)===curYm});
 var sales=qs.reduce(function(a,q){return a+(+q.total||0)},0);
 var grossProf=qs.reduce(function(a,q){return a+(+q.profit||0)},0);
 var exp=(db.expenses||[]).filter(function(e){return String(e.dateIso||"").slice(0,7)===curYm}).reduce(function(a,e){return a+(+e.amount||0)},0);
 var goal=Math.max(500,+db.settings.salesGoal||15000);
 var budget=Math.max(100,+db.settings.expBudget||4000);
 var pct=Math.round((sales/goal)*100);
 var budPct=Math.round((exp/budget)*100);
 return {sales:sales,goal:goal,pct:pct,rem:Math.max(0,goal-sales),exp:exp,budget:budget,budPct:budPct,net:grossProf-exp};
}
function editGoalPrompt(){
 $("goalInput").value=+db.settings.salesGoal||15000;
 $("goalModal").classList.add("on");
}
function closeGoalModal(){$("goalModal").classList.remove("on")}
function saveGoalModal(){
 var v=Math.max(500,+$("goalInput").value||15000);
 db.settings.salesGoal=v;save();closeGoalModal();renderLegend();drawDonut(dashClock);renderMobileDash();toast("Meta mensual actualizada a "+mx(v));
}
/* =========================================================================
   v5.75 VENTAS MANUALES DEL MES (SINCRONIZADAS CON DASHBOARD, COBROS Y SUPABASE)
   ========================================================================= */
var msEditId=null,msPayMode="paid",_msProdPriceMap={};
function populateMsProdList(){
 var dl=$("msProdList");if(!dl)return;
 _msProdPriceMap={};
 var seen={},opts=[];
 (db.products||[]).forEach(function(p){
  var nm=String(p&&p.name||"").trim();
  if(!nm)return;
  var kl=nm.toLowerCase();
  if(seen[kl])return;
  seen[kl]=true;
  if(+p.price>0)_msProdPriceMap[kl]=+p.price;
  opts.push('<option value="'+esc(nm)+'"></option>');
 });
 dl.innerHTML=opts.join("");
}
function onMsProdInput(){
 var nm=String($("msProd")?$("msProd").value:"").trim().toLowerCase();
 var totEl=$("msTotal");
 if(totEl&&(!totEl.value||+totEl.value===0)&&_msProdPriceMap[nm]>0){
  var qty=Math.max(1,+($("msQty")?$("msQty").value:1)||1);
  totEl.value=Math.round(_msProdPriceMap[nm]*qty);
 }
 updateMsPreview();
}
function setMsPayMode(mode){
 msPayMode=(mode==="deposit")?"deposit":"paid";
 var btns=document.querySelectorAll("#msPayPills [data-msp]");
 for(var i=0;i<btns.length;i++)btns[i].classList.toggle("on",btns[i].getAttribute("data-msp")===msPayMode);
 if($("msDepWrap"))$("msDepWrap").style.display=(msPayMode==="deposit")?"block":"none";
 updateMsPreview();
}
function updateMsPreview(){
 var tot=Math.max(0,+($("msTotal")?$("msTotal").value:0)||0);
 var cost=Math.max(0,+($("msCost")?$("msCost").value:0)||0);
 var prof=tot-cost;
 var dep=(msPayMode==="deposit")?Math.min(tot,Math.max(0,+($("msDepAmt")?$("msDepAmt").value:0)||0)):tot;
 var bal=Math.max(0,tot-dep);
 if($("msPrevLbl"))$("msPrevLbl").textContent=bal>0?("Utilidad · Por cobrar "+mx(bal)):"Utilidad estimada";
 if($("msPrevVal"))$("msPrevVal").textContent=mx(prof);
}
function resetManualSaleForm(){
 msEditId=null;
 if($("msModalTitle"))$("msModalTitle").textContent="Registrar venta";
 if($("msSaveBtn"))$("msSaveBtn").textContent="Guardar venta";
 if($("msCancelEditBtn"))$("msCancelEditBtn").style.display="none";
 if($("msProd"))$("msProd").value="";
 if($("msQty"))$("msQty").value="1";
 if($("msTotal"))$("msTotal").value="";
 if($("msCost"))$("msCost").value="0";
 if($("msDate"))$("msDate").value=new Date().toISOString().slice(0,10);
 if($("msClient"))$("msClient").value="";
 if($("msNote"))$("msNote").value="";
 if($("msDepAmt"))$("msDepAmt").value="0";
 setMsPayMode("paid");
}
function openManualSaleModal(modeOrId){
 populateMsProdList();
 if(modeOrId&&modeOrId!=="list"){
  var q=(db.quotes||[]).filter(function(x){return x.id===modeOrId})[0];
  if(q){
   msEditId=q.id;
   if($("msModalTitle"))$("msModalTitle").textContent="Editar venta";
   if($("msSaveBtn"))$("msSaveBtn").textContent="Guardar cambios";
   if($("msCancelEditBtn"))$("msCancelEditBtn").style.display="inline-flex";
   if($("msProd"))$("msProd").value=q.product||"";
   if($("msQty"))$("msQty").value=Math.max(1,+q.qty||1);
   if($("msTotal"))$("msTotal").value=+q.total||0;
   if($("msCost"))$("msCost").value=+q.cost||0;
   if($("msDate"))$("msDate").value=String(q.dateIso||new Date().toISOString().slice(0,10)).slice(0,10);
   if($("msClient"))$("msClient").value=(q.client==="Venta mostrador"?"":(q.client||""));
   if($("msNote"))$("msNote").value=q.notes||"";
   var qTot=Math.max(0,+q.total||0),qDep=q.deposit!=null?Math.max(0,+q.deposit||0):qTot;
   if($("msDepAmt"))$("msDepAmt").value=qDep;
   setMsPayMode(qDep<qTot?"deposit":"paid");
  }else resetManualSaleForm();
 }else{
  resetManualSaleForm();
 }
 renderManualSalesList();
 var m=$("manualSaleModal");
 if(m){
  m.classList.add("on");
  var box=m.querySelector(".ms-modal-box");
  if(box)box.scrollTop=0;
  if(modeOrId==="list"){
   setTimeout(function(){
    var ls=$("msListSec");
    if(ls&&box)ls.scrollIntoView({behavior:"smooth",block:"start"});
   },120);
  }
 }
}
function closeManualSaleModal(){
 msEditId=null;
 if($("manualSaleModal"))$("manualSaleModal").classList.remove("on");
}
function saveManualSale(){
 var prod=String($("msProd")?$("msProd").value:"").trim();
 if(!prod)return toast("Escribe qué vendiste");
 var qty=Math.max(1,Math.round(+($("msQty")?$("msQty").value:1)||1));
 var tot=Math.max(0,+($("msTotal")?$("msTotal").value:0)||0);
 if(tot<=0)return toast("Ingresa el total de venta mayor a $0");
 var cost=Math.max(0,+($("msCost")?$("msCost").value:0)||0);
 var prof=tot-cost;
 var dateIso=($("msDate")&&$("msDate").value)?$("msDate").value:new Date().toISOString().slice(0,10);
 var dateStr=parseLocalDate(dateIso).toLocaleDateString("es-MX");
 var client=String($("msClient")?$("msClient").value:"").trim()||"Venta mostrador";
 var notes=String($("msNote")?$("msNote").value:"").trim();
 var dep=(msPayMode==="deposit")?Math.min(tot,Math.max(0,+($("msDepAmt")?$("msDepAmt").value:0)||0)):tot;
 var bal=Math.max(0,tot-dep);
 var depPct=tot>0?Math.round((dep/tot)*100):100;
 var wasEdit=!!msEditId;
 if(!Array.isArray(db.quotes))db.quotes=[];
 if(!Array.isArray(db.jobs))db.jobs=[];
 if(wasEdit){
  var ex=db.quotes.filter(function(x){return x.id===msEditId})[0];
  if(ex){
   ex.product=prod;ex.qty=qty;ex.unit=+(tot/qty).toFixed(2);
   ex.cost=cost;ex.total=tot;ex.profit=prof;ex.margin=tot>0?Math.round((prof/tot)*100):0;
   ex.depPct=depPct;ex.deposit=dep;ex.client=client;ex.notes=notes;
   ex.due=dateIso;ex.date=dateStr;ex.dateIso=dateIso;ex.orderState=bal>0?"pending":"delivered";
   var jobIdx=-1;
   for(var ji=0;ji<db.jobs.length;ji++)if(db.jobs[ji].folio===ex.folio){jobIdx=ji;break}
   if(jobIdx>=0){
    if(bal<=0&&db.jobs[jobIdx].manualSaleId===ex.id){
     db.jobs.splice(jobIdx,1);
    }else{
     db.jobs[jobIdx].client=client;
     db.jobs[jobIdx].product=qty+"× "+prod;
     db.jobs[jobIdx].due=dateIso;
     db.jobs[jobIdx].totalPrice=tot;
     db.jobs[jobIdx].balance=bal;
     db.jobs[jobIdx].paidStatus=bal<=0?"Liquidado":(dep>0?"Anticipo":"Pendiente");
     if(db.jobs[jobIdx].manualSaleId===ex.id){
      db.jobs[jobIdx].payments=dep>0?[{id:uid(),date:dateStr,amount:dep,method:"Anticipo",note:"Venta manual"}]:[];
     }
    }
   }else if(bal>0){
    db.jobs.push({
     id:uid(),folio:ex.folio,manualSaleId:ex.id,client:client,product:qty+"× "+prod,
     stage:"queue",hours:0,tech:ex.tech||"free",due:dateIso,prio:"normal",
     totalPrice:tot,payments:dep>0?[{id:uid(),date:dateStr,amount:dep,method:"Anticipo",note:"Venta manual"}]:[],
     paidStatus:dep>0?"Anticipo":"Pendiente",balance:bal
    });
   }
  }
 }else{
  var folio="VM-"+String(Date.now()).slice(-5);
  var qObj={
   id:uid(),folio:folio,manual:true,status:"Confirmada",tech:"free",
   product:prod,qty:qty,unit:+(tot/qty).toFixed(2),cost:cost,total:tot,profit:prof,
   margin:tot>0?Math.round((prof/tot)*100):0,depPct:depPct,deposit:dep,
   client:client,notes:notes,due:dateIso,orderState:bal>0?"pending":"delivered",
   date:dateStr,dateIso:dateIso,hours:0
  };
  db.quotes.unshift(qObj);
  if(bal>0){
   db.jobs.push({
    id:uid(),folio:folio,manualSaleId:qObj.id,client:client,product:qty+"× "+prod,
    stage:"queue",hours:0,tech:"free",due:dateIso,prio:"normal",
    totalPrice:tot,payments:dep>0?[{id:uid(),date:dateStr,amount:dep,method:"Anticipo",note:"Venta manual"}]:[],
    paidStatus:dep>0?"Anticipo":"Pendiente",balance:bal
   });
  }
 }
 save();refreshCounts();renderMobileDash();renderQuotes();renderProdCobros();renderManualSalesList();resetManualSaleForm();
 toast(wasEdit?"Venta actualizada ✓":"Venta registrada en Ventas del mes ✓");
}
function renderManualSalesList(){
 var box=$("msMonthList"),totEl=$("msListTot");if(!box)return;
 var curYm=new Date().toISOString().slice(0,7);
 var list=confirmedQuotes().filter(function(q){return String(q.dateIso||"").slice(0,7)===curYm}).slice().sort(function(a,b){
  return String(b.dateIso||"").localeCompare(String(a.dateIso||""));
 });
 var sum=list.reduce(function(a,q){return a+(+q.total||0)},0);
 if(totEl)totEl.textContent=mx(sum);
 if(!list.length){
  box.innerHTML='<div class="emp" style="padding:16px;font-size:12px">Aún no hay ventas registradas este mes.</div>';
  return;
 }
 box.innerHTML=list.map(function(q){
  var bal=Math.max(0,(+q.total||0)-(q.deposit!=null?+q.deposit:(+q.total||0)));
  var meta=(+q.qty||1)+"× · "+esc(q.client||"Venta mostrador")+" · "+esc(q.date||q.dateIso||"")+(bal>0?(" · Por cobrar "+mx(bal)):"");
  return '<div class="ms-row">'+
   '<div class="ms-row-l"><b>'+esc(q.product||"Venta")+'</b><small>'+meta+'</small></div>'+
   '<div class="ms-row-r">'+
    '<strong class="mono">'+mx(+q.total||0)+'</strong>'+
    '<button class="ic sm" type="button" title="Editar venta" aria-label="Editar" onclick="openManualSaleModal(\''+esc(q.id)+'\')">✎</button>'+
    '<button class="ic sm" type="button" title="Eliminar venta" aria-label="Eliminar" style="color:var(--b)" onclick="delManualSale(\''+esc(q.id)+'\')">×</button>'+
   '</div></div>';
 }).join("");
}
function delManualSale(id){
 var q=(db.quotes||[]).filter(function(x){return x.id===id})[0];
 if(!q)return;
 confirmAction("Eliminar venta","¿Eliminar \""+(q.product||"esta venta")+"\" ("+mx(+q.total||0)+") de tus ventas del mes?","Eliminar",function(){
  var folio=q.folio;
  db.quotes=(db.quotes||[]).filter(function(x){return x.id!==id});
  if(folio)db.jobs=(db.jobs||[]).filter(function(j){return !(j.folio===folio&&j.manualSaleId===id)});
  if(msEditId===id)resetManualSaleForm();
  save();refreshCounts();renderMobileDash();renderQuotes();renderProdCobros();renderManualSalesList();
  toast("Venta eliminada");
 });
}
var aiTimer=null;
function cycleAI(){}
function stopMixCycle(){if(mixTimer){clearInterval(mixTimer);mixTimer=null}}
function startMixCycle(){
 stopMixCycle();
 var idx=-1;
 function step(){
  if(!$("v-dashboard")||!$("v-dashboard").classList.contains("on")){stopMixCycle();return}
  if(donutHover>=0)return;
  var items=getTechMix(),active=[];
  for(var i=0;i<items.length;i++)if(items[i].v>0)active.push(i);
  if(!active.length){donutAutoIdx=-1;return}
  idx=(idx+1)%active.length;
  donutAutoIdx=active[idx];
  var it=items[donutAutoIdx];
  var m=(db.machines||[]).filter(function(x){return x.tech===it.k})[0];
  $("dPct").textContent=it.v+"%";
  $("dLbl").textContent=m?m.name:it.n;
 }
 step();
 mixTimer=setInterval(step,5000);
}
function stopDashAnim(){
 stopMixCycle();
 if(telTimer){clearInterval(telTimer);telTimer=null}
 if(dashRaf){cancelAnimationFrame(dashRaf);dashRaf=null}
}
function startDashLoop(){
 stopDashAnim();
 dashStart=performance.now();
 renderTelemetryMeta(false);
 restartTelTimer();
 var reduced=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
 if(reduced){drawTelemetryWave(0);return}
 var lastDraw=0;
 function loop(t){
  if(!$("v-dashboard")||!$("v-dashboard").classList.contains("on")){dashRaf=null;return}
  if(!document.hidden&&t-lastDraw>=42){
   lastDraw=t;
   dashClock=(t-dashStart)/1000;
   drawTelemetryWave(dashClock);
  }
  dashRaf=requestAnimationFrame(loop);
 }
 dashRaf=requestAnimationFrame(loop);
}
function animLine(){lineIntro=0;dashStart=performance.now();if(!dashRaf)startDashLoop()}
function animDonut(){donutT=0;dashStart=performance.now();if(!dashRaf)startDashLoop()}
function animBars(){
 var bars=document.querySelectorAll(".bar i");
 for(var i=0;i<bars.length;i++)(function(el){
  setTimeout(function(){el.style.width=el.getAttribute("data-w")+"%"},90);
 })(bars[i]);
}
function animPodium(){
 var blocks=document.querySelectorAll(".pbk"),medals=document.querySelectorAll(".md"),items=document.querySelectorAll(".pi");
 for(var i=0;i<blocks.length;i++)(function(el,idx){
  setTimeout(function(){el.style.height=el.getAttribute("data-h")+"px"},120+idx*110);
 })(blocks[i],i);
 for(var j=0;j<medals.length;j++)(function(el,pi,idx){
  setTimeout(function(){
   el.style.transform="scale(1)";
   setTimeout(function(){if(pi)pi.classList.add("ready")},550);
  },260+idx*110);
 })(medals[j],items[j],j);
}
function buildLine(n){
 var names=["Ene","Feb","Mar","Abr","May","Jun","Jul","Ago","Sep","Oct","Nov","Dic"];
 var qs=confirmedQuotes(),exps=db.expenses||[],out=[],now=new Date();
 for(var i=n-1;i>=0;i--){
  var d=new Date(now.getFullYear(),now.getMonth()-i,1);
  var ym=d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0");
  var s=0,p=0,ex=0;
  for(var k=0;k<qs.length;k++){
   if(String(qs[k].dateIso||"").slice(0,7)===ym){s+=(+qs[k].total||0);p+=(+qs[k].profit||0)}
  }
  for(var e=0;e<exps.length;e++){
   if(String(exps[e].dateIso||"").slice(0,7)===ym)ex+=(+exps[e].amount||0);
  }
  out.push({label:names[d.getMonth()],ym:ym,sales:Math.round(s),profit:Math.round(Math.max(0,p-ex)),netReal:Math.round(p-ex),exp:Math.round(ex)});
 }
 lineData=out;
}
function cssVar(n){return getComputedStyle(document.body).getPropertyValue(n).trim()}
function drawLine(prog,clock){
 var c=$("lChart");if(!c)return;
 var w=c.parentNode.clientWidth,h=c.parentNode.clientHeight,dpr=window.devicePixelRatio||1;
 if(!w||!h)return;
 c.width=w*dpr;c.height=h*dpr;var x=c.getContext("2d");x.setTransform(dpr,0,0,dpr,0,0);x.clearRect(0,0,w,h);
 if(!lineData.length)return;
 var tm=clock||0;
 var pad=38,iw=w-pad*2,ih=h-pad*2,rawMax=Math.max.apply(null,lineData.map(function(d){return d.sales}));
 var max=Math.max(1000,rawMax*1.15);
 var acc=cssVar("--a-ink")||cssVar("--a"),acc2=cssVar("--a2"),ar=cssVar("--a-ink-rgb")||cssVar("--ar"),line=cssVar("--l"),mut=cssVar("--m");
 x.strokeStyle=line;x.lineWidth=1;x.font="10px Inter,sans-serif";x.fillStyle=mut;
 for(var g=0;g<=3;g++){
  var gy=pad+ih*g/3;x.beginPath();x.moveTo(pad,gy);x.lineTo(w-pad,gy);x.stroke();
  x.textAlign="right";x.fillText(mx(max*(1-g/3)),pad-6,gy+3);
 }
 function px(i){return pad+(lineData.length===1?iw/2:iw*i/(lineData.length-1))}
 function py(v){return pad+ih-(v/max)*ih*prog}
 var pts=lineData.map(function(d,i){return {x:px(i),y:py(d.sales),py:py(d.profit)}});
 x.textAlign="center";
 for(var i=0;i<lineData.length;i++)x.fillText(lineData[i].label,pts[i].x,h-10);

 // Smooth area fill under sales curve
 var grad=x.createLinearGradient(0,pad,0,pad+ih);
 grad.addColorStop(0,"rgba("+ar+",.24)");grad.addColorStop(1,"rgba("+ar+",0)");
 x.beginPath();x.moveTo(pts[0].x,pad+ih);x.lineTo(pts[0].x,pts[0].y);
 for(var a=0;a<pts.length-1;a++){
  var mx1=(pts[a].x+pts[a+1].x)/2,my1=(pts[a].y+pts[a+1].y)/2;
  x.quadraticCurveTo(pts[a].x,pts[a].y,mx1,my1);
 }
 x.lineTo(pts[pts.length-1].x,pts[pts.length-1].y);
 x.lineTo(pts[pts.length-1].x,pad+ih);x.closePath();x.fillStyle=grad;x.fill();

 // Smooth sales stroke
 x.beginPath();x.moveTo(pts[0].x,pts[0].y);
 for(var b=0;b<pts.length-1;b++){
  var mx2=(pts[b].x+pts[b+1].x)/2,my2=(pts[b].y+pts[b+1].y)/2;
  x.quadraticCurveTo(pts[b].x,pts[b].y,mx2,my2);
 }
 x.lineTo(pts[pts.length-1].x,pts[pts.length-1].y);
 x.strokeStyle=acc;x.lineWidth=2.5;x.lineJoin="round";x.stroke();

 // Flowing animated dashed profit line
 x.save();
 x.beginPath();x.moveTo(pts[0].x,pts[0].py);
 for(var d=0;d<pts.length-1;d++){
  var pmx=(pts[d].x+pts[d+1].x)/2,pmy=(pts[d].py+pts[d+1].py)/2;
  x.quadraticCurveTo(pts[d].x,pts[d].py,pmx,pmy);
 }
 x.lineTo(pts[pts.length-1].x,pts[pts.length-1].py);
 x.strokeStyle=acc2;x.lineWidth=2;x.setLineDash([6,5]);x.lineDashOffset=-tm*22;x.stroke();
 x.restore();

 // Traveling glowing energy pulse along the sales line
 if(prog>=0.98&&pts.length>1){
  var segPos=((tm*0.28)%1)*(pts.length-1);
  var si=Math.min(pts.length-2,Math.floor(segPos)),sf=segPos-si;
  var cx=pts[si].x+(pts[si+1].x-pts[si].x)*sf;
  var cy=pts[si].y+(pts[si+1].y-pts[si].y)*sf;
  var rg=x.createRadialGradient(cx,cy,1,cx,cy,14);
  rg.addColorStop(0,"rgba("+ar+",.65)");rg.addColorStop(1,"rgba("+ar+",0)");
  x.beginPath();x.arc(cx,cy,14,0,Math.PI*2);x.fillStyle=rg;x.fill();
  x.beginPath();x.arc(cx,cy,3.5,0,Math.PI*2);x.fillStyle="#fff";x.fill();
 }

 // Data points + breathing pulse on latest point
 var last=pts[pts.length-1];
 if(last&&prog>=0.95){
  var pr=6+((tm*1.4)%1)*14,pa=Math.max(0,0.45*(1-((tm*1.4)%1)));
  x.beginPath();x.arc(last.x,last.y,pr,0,Math.PI*2);
  x.strokeStyle="rgba("+ar+","+pa.toFixed(3)+")";x.lineWidth=1.8;x.stroke();
 }
 for(var e=0;e<pts.length;e++){
  var r=e===hoverIdx?5.8:3.4;
  x.beginPath();x.arc(pts[e].x,pts[e].y,r,0,Math.PI*2);x.fillStyle=acc;x.fill();
  x.beginPath();x.arc(pts[e].x,pts[e].y,r,0,Math.PI*2);x.strokeStyle=cssVar("--s");x.lineWidth=2;x.stroke();
 }
 if(hoverIdx>=0&&pts[hoverIdx]){
  var hx=pts[hoverIdx].x;x.beginPath();x.moveTo(hx,pad);x.lineTo(hx,pad+ih);
  x.strokeStyle="rgba("+ar+",.38)";x.lineWidth=1;x.setLineDash([3,3]);x.stroke();x.setLineDash([]);
 }
}
function getTechMix(){
 var qs=confirmedQuotes(),sums={},tot=0;
 var macs=db.machines||[];
 for(var m=0;m<macs.length;m++)sums[macs[m].tech]=0;
 sums.service=0;
 for(var i=0;i<qs.length;i++){
  var t=qs[i].tech||(macs[0]?macs[0].tech:"laser");
  if(!(t in sums))sums[t]=0;
  var v=+qs[i].total||0;sums[t]+=v;tot+=v;
 }
 var pct=function(v){return tot>0?Math.round(v/tot*100):0};
 var pal=["var(--a)","var(--a2)","var(--f)","var(--g)","var(--w)","#6c7ae0","#d96b96"];
 var arr=macs.map(function(mc,idx){
  return {k:mc.tech,n:mc.name,v:pct(sums[mc.tech]||0),amt:sums[mc.tech]||0,c:pal[idx%pal.length]};
 });
 if((sums.service||0)>0)arr.push({k:"service",n:"Servicios",v:pct(sums.service),amt:sums.service,c:"var(--g)"});
 for(var k in sums){
  if(k==="service"||sums[k]<=0)continue;
  if(!arr.some(function(x){return x.k===k})){
   arr.push({k:k,n:techName(k),v:pct(sums[k]),amt:sums[k],c:pal[arr.length%pal.length]});
  }
 }
 return arr;
}
function drawDonut(clock){
 var c=$("dChart");if(!c)return;
 var size=214,dpr=window.devicePixelRatio||1;
 c.width=size*dpr;c.height=size*dpr;var x=c.getContext("2d");x.setTransform(dpr,0,0,dpr,0,0);x.clearRect(0,0,size,size);
 var tm=clock||0,cx=size/2,cy=size/2,R=70,r=52,ar=cssVar("--a-ink-rgb")||cssVar("--ar"),ink=cssVar("--a-ink")||cssVar("--a");
 var st=monthlyGoalStats();
 var frac=Math.min(1,Math.max(0,st.sales/st.goal))*donutT;

 // Outer rotating orbital tracks
 x.save();
 x.strokeStyle="rgba("+ar+",.14)";x.lineWidth=1;
 x.setLineDash([4,6]);x.lineDashOffset=-tm*14;
 x.beginPath();x.arc(cx,cy,84,0,Math.PI*2);x.stroke();
 x.strokeStyle="rgba("+ar+",.09)";
 x.setLineDash([2,8]);x.lineDashOffset=tm*10;
 x.beginPath();x.arc(cx,cy,96,0,Math.PI*2);x.stroke();
 x.restore();

 // Base track ring
 x.beginPath();x.arc(cx,cy,(R+r)/2,0,Math.PI*2);
 x.strokeStyle=cssVar("--soft");x.lineWidth=R-r;x.stroke();

 // Progress luminous arc
 var start=-Math.PI/2;
 if(frac>0.005){
  var end=start+Math.PI*2*frac;
  var gr=x.createLinearGradient(cx-R,cy-R,cx+R,cy+R);
  gr.addColorStop(0,ink);gr.addColorStop(1,cssVar("--a2"));
  x.save();
  x.shadowColor=ink;x.shadowBlur=14;
  x.beginPath();x.arc(cx,cy,(R+r)/2,start,end);
  x.strokeStyle=gr;x.lineWidth=R-r;x.lineCap="round";x.stroke();
  x.restore();
 }

 // Orbiting luminous satellites
 var satColors=[ink,cssVar("--a2")];
 var satR=[84,96],satSpd=[0.52,-0.36];
 for(var k=0;k<2;k++){
  var theta=(k*2.4)+tm*satSpd[k];
  var sx=cx+Math.cos(theta)*satR[k],sy=cy+Math.sin(theta)*satR[k];
  x.beginPath();x.arc(cx,cy,satR[k],theta-(satSpd[k]>0?0.45:-0.45),theta,satSpd[k]<0);
  x.strokeStyle=satColors[k];x.globalAlpha=0.5;x.lineWidth=2;x.stroke();
  x.globalAlpha=1;
  x.beginPath();x.arc(sx,sy,4,0,Math.PI*2);x.fillStyle=satColors[k];x.fill();
  x.beginPath();x.arc(sx,sy,7,0,Math.PI*2);x.strokeStyle=satColors[k];x.globalAlpha=0.25;x.lineWidth=1.5;x.stroke();x.globalAlpha=1;
 }
}
var donutHover=-1;
function renderLegend(){
 var st=monthlyGoalStats();
 $("dPct").textContent=st.pct+"%";
 $("dLbl").textContent="de "+mx(st.goal);
 if($("goalSub"))$("goalSub").textContent=st.pct>=100?"¡Meta del mes superada!":"Faltan "+mx(st.rem)+" para llegar a tu meta";
 var budColor=st.budPct>=100?"var(--b)":(st.budPct>=75?"var(--w)":"var(--g)");
 $("dLeg").innerHTML=
  '<div class="lr"><span><i class="dt" style="background:var(--a)"></i>Ventas del mes</span><b class="mono">'+mx(st.sales)+'</b></div>'+
  '<div class="lr"><span><i class="dt" style="background:'+budColor+'"></i>Presupuesto gastos</span><b class="mono">'+st.budPct+'% ('+mx(st.exp)+')</b></div>'+
  '<div class="lr"><span><i class="dt" style="background:var(--g)"></i>Utilidad neta mes</span><b class="mono" style="color:'+(st.net>=0?'var(--g)':'var(--b)')+'">'+mx(st.net)+'</b></div>';
}
function renderMachines(){
 $("machines").innerHTML=(db.machines||[]).map(function(m){
  var pct=m.service>0?Math.min(100,Math.round(m.used/m.service*100)):0;
  var rem=Math.max(0,+(m.service-m.used).toFixed(1));
  var s=pct>=90?"bd":(pct>=75?"wn":"ok");
  var lbl=pct>=90?"Servicio urgente":(pct>=75?"Servicio en "+rem+" h":"Saludable");
  return '<div class="mc"><div class="mt"><b>'+esc(m.name)+'</b><span class="bg '+s+'">'+lbl+'</span></div>'+
  '<div class="mt" style="color:var(--m);font-size:10.5px;margin-top:6px"><span>'+Number(m.used).toFixed(1)+' / '+m.service+' h</span><span>'+pct+'%</span></div>'+
  '<div class="bar"><i data-w="'+pct+'"></i></div></div>';
 }).join("");
}
function podiumMinOrderVal(){return db.look.podiumMinOrder!=null?Math.max(0,+db.look.podiumMinOrder):200}
function podiumQualifiedClients(){
 var minO=podiumMinOrderVal();
 return (db.clients||[]).filter(function(c){return (+c.orders||0)>0&&(+c.spent||0)>=minO}).sort(function(a,b){return b.spent-a.spent}).slice(0,3);
}
function renderPodium(){
 var minO=podiumMinOrderVal();
 if($("dashPodSub"))$("dashPodSub").textContent="Pódium por volumen"+(minO>0?" · mínimo "+mx(minO)+"/pedido":"");
 var top=podiumQualifiedClients();
 if(!top.length){$("podium").innerHTML='<div class="emp" style="width:100%">Aún no hay clientes con pedidos desde '+mx(minO)+'.</div>';return}
 var order=[top[1],top[0],top[2]].filter(Boolean),max=top[0]?Math.max(1,top[0].spent):1;
 $("podium").innerHTML=order.map(function(c){
  var rank=c===top[0]?1:(c===top[1]?2:3);
  var h=Math.round(40+(c.spent/max)*85);
  return '<div class="pi"><div class="md">'+rank+'</div><div class="pnm">'+esc(c.name)+'</div>'+
  '<div class="pvl">'+mx(c.spent)+' · '+c.orders+' ped.</div><div class="pbk" data-h="'+h+'"></div></div>';
 }).join("");
}
function period(n,btn){
 months=n;
 var b=document.querySelectorAll(".pb");for(var i=0;i<b.length;i++)b[i].classList.remove("on");
 btn.classList.add("on");buildLine(n);animLine();
}
function lineHover(ev){
 var c=$("lChart");if(!c||!lineData.length)return;
 var rect=c.getBoundingClientRect(),pad=34,iw=rect.width-pad*2;
 var rel=ev.clientX-rect.left,idx=Math.round((rel-pad)/(iw/(lineData.length-1)));
 idx=Math.max(0,Math.min(lineData.length-1,idx));
 hoverIdx=idx;drawLine(1,dashClock);
 var d=lineData[idx],tip=$("lTip");
 tip.innerHTML="<b>"+d.label+"</b><br>Ventas "+mx(d.sales)+"<br>Utilidad "+mx(d.netReal!=null?d.netReal:d.profit)+(d.exp?"<br>Gastos −"+mx(d.exp):"");
 tip.style.left=(pad+iw*idx/(lineData.length-1))+"px";
 tip.style.top=(rect.height*.3)+"px";tip.style.opacity=1;
}
function lineOut(){hoverIdx=-1;drawLine(1,dashClock);$("lTip").style.opacity=0}

/* COTIZADOR WIZARD PASO A PASO */
var supplyMode="stock";
var lastCalc={cost:0,total:0,profit:0,unit:0,dep:0,bal:0,hours:0,qty:1,depPct:50,mat:0,mac:0,wear:0,elec:0,lab:0,trip:0,gas:0,tripMin:0,distKm:0,gramsUsed:0,remainingG:0,summaryNote:""};
function quoteTab(t){
 if(t==="cobros"){route("expenses");expTab("cobros");return}
 $("q-calc").classList.toggle("on",t==="calc");
 $("q-hist").classList.toggle("on",t==="hist");
 if(t==="hist")renderQuotes();
}
function onQuoteQtyChange(){
 if(machineCalcType(tech)==="vinyl"&&vinylMode==="roll"&&$("qVrW")&&+$("qVrW").value>0&&$("qVrH")&&+$("qVrH").value>0){
  calcVinylRollFromSize();
 }else{
  calc();
 }
}
function stepQty(d){
 var el=$("qQty");if(!el)return;
 el.value=Math.max(0,(+el.value||0)+d);
 onQuoteQtyChange();
}
function syncMarSlider(src){
 var num=$("qMar"),rng=$("qMarRng");if(!num||!rng)return;
 if(src==="rng"){num.value=rng.value}
 else{var v=Math.min(89,Math.max(1,+num.value||42));rng.value=Math.min(80,Math.max(10,v))}
 calc();
}
function applyStationTint(el){
 if(!el)return;
 el.classList.add("st-tinted");
}
function playStepAnim(el,isBack){
 if(!el)return;
 el.classList.remove("step-fwd","step-back");
 void el.offsetWidth;
 el.classList.add(isBack?"step-back":"step-fwd");
}
function openQuoteSummaryModal(){
 calc();
 var qty=Math.max(0,+$("qQty").value||0);
 var prod=($("qProd")?$("qProd").value.trim():"")||"Pedido personalizado";
 var lbl=prod+" · "+qty+(isMirrorMode()?" evento(s)":" pz")+(selectedColor?" · "+selectedColor:"");
 if($("qSumProdLbl"))$("qSumProdLbl").textContent=lbl;
 if($("btnQuoteContract"))$("btnQuoteContract").style.display=(tech==="service"||isMirrorMode())?"inline-flex":"none";
 if($("qSummaryModal"))$("qSummaryModal").classList.add("on");
}
function closeQuoteSummaryModal(){
 if($("qSummaryModal"))$("qSummaryModal").classList.remove("on");
}
function goStep(n){
 var prev=wizStep;
 wizStep=Math.max(1,Math.min(4,n));
 var isBack=wizStep<prev;
 var pick=$("qPickerWrap"),pStg=$("qProdStage"),comp=$("qCompose");
 if(wizStep===1){
  closeQuoteSummaryModal();
  if(pick){pick.style.display="block";playStepAnim(pick,isBack)}
  if(pStg)pStg.style.display="none";
  if(comp)comp.style.display="none";
  renderStep1Machines();
  window.scrollTo({top:0,behavior:"smooth"});
 }else if(wizStep===2){
  closeQuoteSummaryModal();
  if(pick)pick.style.display="none";
  if(pStg){pStg.style.display="block";playStepAnim(pStg,isBack)}
  if(comp)comp.style.display="none";
  renderStep1Products();
  window.scrollTo({top:0,behavior:"smooth"});
 }else{
  if(pick)pick.style.display="none";
  if(pStg)pStg.style.display="none";
  if(comp){comp.style.display="block";if(prev!==3)playStepAnim(comp,isBack)}
  var stT=activeStationTech||tech,mObj=getMachine(stT);
  if($("stHeadIco"))$("stHeadIco").innerHTML=machineIconSvg(mObj?mObj.icon:"spark");
  applyStationTint($("qPickedBar"),stT);
  renderQuoteColors();
  var ct=machineCalcType(tech);
  var needMatOpen=(ct==="3d"||ct==="vinyl"||isMirrorMode()||selectedProdId==="custom");
  if(wizStep===3){
   closeQuoteSummaryModal();
   var isOffCat=(selectedProdId==="custom");
   if($("accQEss"))$("accQEss").open=true;
   if($("accQMat"))$("accQMat").open=(ct==="provider"||ct==="free"||ct==="service"||needMatOpen);
   if($("accQMac"))$("accQMac").open=false;
   if($("accQExtraProc"))$("accQExtraProc").open=false;
   if($("accQFin"))$("accQFin").open=false;
   if($("accQCli"))$("accQCli").open=false;
   var pNm=ct==="free"?"Cotización libre":(isOffCat?"Cotización fuera de catálogo":(($("qProd")&&$("qProd").value.trim())||"Paso 3 · Detalles"));
   if($("qStep3Pill"))$("qStep3Pill").textContent=pNm;
   if(typeof setQuoteSection==="function")setQuoteSection("accQEss",false);
   window.scrollTo({top:0,behavior:"smooth"});
  }else if(wizStep===4){
   openQuoteSummaryModal();
  }
 }
 syncQuoteDock();
 calc();
}
function syncQuoteDock(){
 var dock=$("qStepDock");if(!dock)return;
 var isStep3=(wizStep>=3);
 dock.classList.toggle("is-step3",isStep3);
 var s1=$("qDockS1"),s2=$("qDockS2"),s3=$("qDockS3");
 var n1=$("qDockN1"),n2=$("qDockN2"),n3=$("qDockN3");
 if(s1){s1.classList.toggle("on",wizStep===1);s1.classList.toggle("done",wizStep>1)}
 if(s2){s2.classList.toggle("on",wizStep===2);s2.classList.toggle("done",wizStep>2);s2.disabled=!activeStationTech&&wizStep<2}
 if(s3){s3.classList.toggle("on",wizStep>=3);s3.disabled=wizStep<3}
 if(n1)n1.textContent=wizStep>1?"✓":"1";
 if(n2)n2.textContent=wizStep>2?"✓":"2";
 if(n3)n3.textContent="3";
}
var QUOTE_SECTIONS=[
 {id:"accQEss",short:"Producto",ico:"📦",valId:"accQEssVal"},
 {id:"accQMat",short:"Materiales",ico:"🧱",valId:"accQMatVal"},
 {id:"accQMac",short:"Tiempo",ico:"⏱️",valId:"accQMacVal"},
 {id:"accQExtraProc",short:"Proceso",ico:"⚙️",valId:"accQExtraVal"},
 {id:"accQFin",short:"Extras",ico:"🧾",valId:"accQFinVal"},
 {id:"accQCli",short:"Cliente",ico:"👤",valId:"accQCliVal"}
];
var activeQuoteSecId="accQEss",visitedQuoteSecs={};
function visibleQuoteSections(){
 return QUOTE_SECTIONS.filter(function(s){
  var el=$(s.id);
  return !!(el&&el.dataset.secDisabled!=="1");
 });
}
function setQuoteSection(id,scrollNav){
 var vis=visibleQuoteSections();
 if(!vis.length)return;
 var ok=vis.some(function(s){return s.id===id});
 var nextId=ok?id:vis[0].id;
 if(activeQuoteSecId&&activeQuoteSecId!==nextId&&scrollNav){
  visitedQuoteSecs[activeQuoteSecId]=true;
 }
 activeQuoteSecId=nextId;
 for(var i=0;i<QUOTE_SECTIONS.length;i++){
  var sec=QUOTE_SECTIONS[i],el=$(sec.id);
  if(!el)continue;
  var isOn=(sec.id===activeQuoteSecId);
  el.classList.toggle("q-sec-on",isOn);
  if(isOn)el.open=true;
 }
 syncQuoteSecNav();
 if(scrollNav){
  var nav=$("qSecNav")||$("qCompose");
  if(nav)nav.scrollIntoView({behavior:"smooth",block:"nearest"});
 }
}
function syncQuoteSecNav(){
 var nav=$("qSecNav"),prevBtn=$("qSecPrevBtn"),nextBtn=$("qSecNextBtn"),prog=$("qSecProg");
 var vis=visibleQuoteSections();
 if(!vis.length)return;
 var curIdx=0;
 for(var i=0;i<vis.length;i++)if(vis[i].id===activeQuoteSecId){curIdx=i;break}
 if(nav){
  var macTitle=($("blkMacTitle")&&$("blkMacTitle").textContent||"").trim();
  nav.innerHTML=vis.map(function(s,idx){
   var lbl=(s.id==="accQMac"&&macTitle==="Mano de obra")?"Mano de obra":s.short;
   var vEl=$(s.valId);
   var rawVal=vEl?String(vEl.textContent||"").trim():"";
   var isCur=(idx===curIdx);
   var isDone=(!isCur)&&(idx<curIdx||!!visitedQuoteSecs[s.id]);
   var tip=lbl+(rawVal?(" · "+rawVal):"");
   var cls="q-sec-tab"+(isCur?" on":(isDone?" done is-mini":""));
   if(isDone){
    return '<button class="'+cls+'" type="button" role="tab" aria-selected="false" title="'+esc(tip)+'" aria-label="'+esc(tip)+'" onclick="setQuoteSection(\''+s.id+'\',true)">'+
     '<span class="q-st-n">'+(idx+1)+'</span>'+
     '<span class="q-st-em" aria-hidden="true">'+s.ico+'</span>'+
    '</button>';
   }
   return '<button class="'+cls+'" type="button" role="tab" aria-selected="'+(isCur?'true':'false')+'" title="'+esc(tip)+'" onclick="setQuoteSection(\''+s.id+'\',true)">'+
    '<span class="q-st-n">'+(idx+1)+'</span>'+
    '<span class="q-st-em" aria-hidden="true">'+s.ico+'</span>'+
    '<span class="q-st-lbl">'+esc(lbl)+'</span>'+
   '</button>';
  }).join("");
  var actBtn=nav.querySelector(".q-sec-tab.on");
  if(actBtn&&actBtn.scrollIntoView){
   try{actBtn.scrollIntoView({inline:"nearest",block:"nearest"})}catch(e){}
  }
 }
 if(prog)prog.textContent=(curIdx+1)+" / "+vis.length;
 if(prevBtn){
  prevBtn.disabled=(curIdx<=0);
  prevBtn.style.visibility=(curIdx<=0)?"hidden":"visible";
 }
 if(nextBtn){
  nextBtn.textContent=(curIdx<vis.length-1)?("Siguiente: "+vis[curIdx+1].short+" →"):"Ver resumen →";
 }
}
function stepQuoteSection(dir){
 var vis=visibleQuoteSections();
 if(!vis.length)return;
 var curIdx=0;
 for(var i=0;i<vis.length;i++)if(vis[i].id===activeQuoteSecId){curIdx=i;break}
 if(dir>0&&curIdx>=vis.length-1){
  openQuoteSummaryModal();
  return;
 }
 var nextIdx=Math.max(0,Math.min(vis.length-1,curIdx+dir));
 setQuoteSection(vis[nextIdx].id,true);
}
function focusQuoteAcc(id,openIt){
 var stack=$("qAccStack");if(!stack)return;
 if(stack.classList.contains("q-wizard-mode")){
  setQuoteSection(id,!!openIt);
  return;
 }
 var accs=stack.querySelectorAll(":scope > details.acc");
 var found=false;
 for(var i=0;i<accs.length;i++){
  var on=accs[i].id===id;
  accs[i].classList.toggle("is-active",on);
  if(on){
   found=true;
   if(openIt){accs[i].open=true;accs[i].scrollIntoView({behavior:"smooth",block:"center"})}
  }
 }
 stack.classList.toggle("has-focus",found);
}
function bindAccStackFocus(stack){
 if(!stack||stack.dataset.focusBound)return;
 stack.dataset.focusBound="1";
 var accs=stack.querySelectorAll(":scope > details.acc");
 function setAct(targetEl){
  var found=false;
  for(var j=0;j<accs.length;j++){
   var on=targetEl&&accs[j]===targetEl;
   accs[j].classList.toggle("is-active",!!on);
   if(on)found=true;
  }
  stack.classList.toggle("has-focus",found);
 }
 for(var i=0;i<accs.length;i++){
  (function(el){
   el.addEventListener("focusin",function(){setAct(el)});
   var sum=el.querySelector(":scope > summary");
   if(sum){
    sum.addEventListener("click",function(){
     setTimeout(function(){
      if(el.open){setAct(el)}
      else{
       var anyOpen=Array.prototype.filter.call(accs,function(x){return x.open})[0];
       setAct(anyOpen||null);
      }
     },0);
    });
   }
  })(accs[i]);
 }
}
function initQuoteAccFocus(){
 var stacks=document.querySelectorAll(".q-acc-stack");
 for(var i=0;i<stacks.length;i++)bindAccStackFocus(stacks[i]);
}
var COLOR_HEX_MAP={
 negro:"#18181b",black:"#18181b",blanco:"#f8fafc",white:"#f8fafc",acero:"#94a3b8",plata:"#cbd5e1",gris:"#6b7280",
 azul:"#2563eb",marino:"#1e3a8a",celeste:"#38bdf8",rojo:"#dc2626",vino:"#7f1d1d",rosa:"#ec4899",fiusha:"#db2777",
 verde:"#16a34a",menta:"#34d399",esmeralda:"#059669",amarillo:"#eab308",dorado:"#d4af37",oro:"#d4af37",
 naranja:"#ea580c",morado:"#7c3aed",lila:"#c084fc",cafe:"#78350f",madera:"#a16207",cobre:"#b87333",transparente:"transparent",holografico:"#a78bfa"
};
function guessColorHex(name){
 var s=String(name||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");
 for(var k in COLOR_HEX_MAP){if(s.indexOf(k)>=0)return COLOR_HEX_MAP[k]}
 return "#77c8ba";
}
function extractColorFromInv(item){
 if(item.color)return {label:item.color,hex:item.colorHex||guessColorHex(item.color)};
 var raw=String(item.name||"");
 var low=raw.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");
 for(var k in COLOR_HEX_MAP){
  if(low.indexOf(k)>=0){
   var cap=k.charAt(0).toUpperCase()+k.slice(1);
   return {label:cap,hex:COLOR_HEX_MAP[k]};
  }
 }
 return {label:raw,hex:"#77c8ba"};
}
function renderQuoteColors(){
 var wrap=$("qColorWrap"),pills=$("qColorPills");
 if(!wrap||!pills)return;
 if(isMirrorMode()||isDtfMode()){wrap.style.display="none";return}
 var ct=machineCalcType(tech);
 var curInvId=$("qInv")?$("qInv").value:"";
 var p=selectedProdId&&selectedProdId!=="custom"?(db.products||[]).filter(function(x){return x.id===selectedProdId})[0]:null;
 var invPool=(db.inv||[]).filter(function(i){
  if((+i.stock||0)<=0)return false;
  if(ct==="3d")return i.matType==="filament"||i.tech===tech;
  if(ct==="vinyl"&&vinylMode==="roll")return i.matType==="vinyl"||i.tech===tech;
  return (i.tech||"general")===tech;
 });
 var opts=[],seen={};
 for(var i=0;i<invPool.length;i++){
  var it=invPool[i];
  var cInfo=extractColorFromInv(it);
  var key=cInfo.label.toLowerCase()+"|"+it.id;
  if(seen[key])continue;seen[key]=true;
  opts.push({label:cInfo.label,hex:cInfo.hex,invId:it.id});
 }
 if(p&&p.var){
  var vList=String(p.var).split(",").map(function(x){return x.trim()}).filter(Boolean);
  for(var v=0;v<vList.length;v++){
   var vn=vList[v],vl=vn.toLowerCase();
   var already=opts.some(function(o){return o.label.toLowerCase().indexOf(vl)>=0||vl.indexOf(o.label.toLowerCase())>=0});
   if(!already)opts.push({label:vn,hex:guessColorHex(vn),invId:""});
  }
 }
 if(!opts.length){wrap.style.display="none";return}
 wrap.style.display="block";
 pills.innerHTML=opts.map(function(o){
  var active=(selectedColor&&selectedColor.toLowerCase()===o.label.toLowerCase())||(curInvId&&o.invId&&curInvId===o.invId&&!selectedColor);
  if(active&&!selectedColor)selectedColor=o.label;
  var bg=o.hex==="transparent"?"background:linear-gradient(135deg,#fff 45%,#cbd5e1 55%)":"background:"+o.hex;
  return '<button class="q-clr-dot-btn'+(active?' on':'')+'" type="button" title="'+esc(o.label)+'" aria-label="'+esc(o.label)+'" style="'+bg+'" onclick="pickQuoteColor(\''+esc(o.label)+'\',\''+esc(o.invId)+'\')"></button>';
 }).join("");
}
function pickQuoteColor(label,invId){
 if(selectedColor===label){selectedColor="";renderQuoteColors();calc();return}
 selectedColor=label;
 if(invId&&$("qInv")){
  var prevProd=$("qProd").value;
  $("qInv").value=invId;
  pickInvItem();
  if(selectedProdId&&selectedProdId!=="custom"&&prevProd)$("qProd").value=prevProd;
 }
 renderQuoteColors();
 calc();
}
function isDtfMode(){return (machineCalcType(tech)==="vinyl"&&vinylMode==="dtf")||(tech==="service"&&serviceType==="dtf")}
function isMirrorMode(){return tech==="service"&&serviceType==="mirror"}
function isSvcDynMode(){return tech==="service"&&serviceType!=="mirror"&&serviceType!=="dtf"}
var step2CatFilter="all",extraProcs=[],svcDynExtras=[];
function machineDisplayName(t){
 if(t==="service")return "Servicios";
 if(t==="provider")return "Proveedor / Sin máquina";
 if(t==="free")return "Cotización libre";
 var m=getMachine(t);
 return m?m.name:techName(t);
}
function stationTagLabel(m){
 var ct=m.calcType||"piece";
 if(ct==="print")return "Impresión · Fotos · Hojas";
 if(ct==="vinyl")return "Corte · Vinil · Papel";
 if(ct==="3d")return "Impresión 3D";
 if(m.tech==="laser"||m.icon==="laser")return "Grabado láser";
 return calcTypeLabel(ct);
}
function stationPastelClass(m){
 if(m==="provider")return "st-pastel-peach";
 if(m==="free")return "st-pastel-sky";
 if(!m||m==="service")return "st-pastel-yellow";
 var nm=String(m.name||"").toLowerCase(),tk=String(m.tech||"").toLowerCase(),ct=String(m.calcType||"").toLowerCase();
 if(tk==="provider"||ct==="provider")return "st-pastel-peach";
 if(tk==="free"||ct==="free")return "st-pastel-sky";
 if(ct==="print"||tk==="printer"||nm.indexOf("epson")>=0||nm.indexOf("impresor")>=0)return "st-pastel-lav";
 if(nm.indexOf("atomstack")>=0||tk==="laser")return "st-pastel-sky";
 if(nm.indexOf("cricut")>=0||tk==="vinyl"||ct==="vinyl")return "st-pastel-mint";
 if(nm.indexOf("bambu")>=0||tk==="3d"||ct==="3d")return "st-pastel-bone";
 if(tk==="service"||ct==="service")return "st-pastel-yellow";
 return "st-pastel-lav";
}
function openFreeUniversalQuote(){
 activeStationTech="free";
 tech="free";
 serviceType="dyn";
 step1Open=true;
 selectedProdId="custom";
 selectedColor="";
 extraProcs=[];
 svcDynExtras=[];
 visitedQuoteSecs={};
 if($("qInv"))$("qInv").value="";
 if($("qDeductWrap"))$("qDeductWrap").style.display="none";
 if($("qProd"))$("qProd").value="";
 if($("qQty"))$("qQty").value=0;
 if($("qMat"))$("qMat").value=0;
 if($("qCon"))$("qCon").value=0;
 if($("qMin"))$("qMin").value=0;
 if($("qLab"))$("qLab").value=0;
 if($("qDesignFee"))$("qDesignFee").value=0;
 if($("qSvcBaseCost"))$("qSvcBaseCost").value=0;
 applyMaestroDefaultsToQuote(true);
 renderQuoteExtraProcs();
 renderQuoteSvcExtras();
 syncWizardUI();
 calc();
 goStep(3);
}
function setStep2CatFilter(cat){
 step2CatFilter=cat||"all";
 renderStep1Products();
}
function renderQuoteSvcExtras(){
 var box=$("qSvcExtrasBox");if(!box)return;
 if(!svcDynExtras.length){
  box.innerHTML='<div class="ss" style="padding:4px 0">Sin extras configurados. Puedes sumar uno con "+ Agregar extra".</div>';
  return;
 }
 box.innerHTML=svcDynExtras.map(function(ex,ix){
  return '<div class="q-svc-ex-row'+(ex.checked?' on':'')+'">'+
   '<input type="checkbox" '+(ex.checked?'checked':'')+' onchange="toggleQuoteSvcExtra('+ix+')" aria-label="Incluir extra">'+
   '<input class="fd q-svc-ex-nm" value="'+esc(ex.name||"")+'" oninput="updateQuoteSvcExtra('+ix+',\'name\',this.value)">'+
   '<input class="fd mono q-svc-ex-pr" type="number" min="0" step="5" value="'+(+ex.price||0)+'" oninput="updateQuoteSvcExtra('+ix+',\'price\',this.value)">'+
   '<button class="q-mini-del" type="button" title="Quitar" onclick="delQuoteSvcExtra('+ix+')">×</button>'+
  '</div>';
 }).join("");
}
function toggleQuoteSvcExtra(ix){
 if(!svcDynExtras[ix])return;
 svcDynExtras[ix].checked=!svcDynExtras[ix].checked;
 renderQuoteSvcExtras();calc();
}
function addQuoteSvcExtra(){
 svcDynExtras.push({id:uid(),name:"",price:0,checked:true});
 renderQuoteSvcExtras();calc();
}
function updateQuoteSvcExtra(ix,field,val){
 if(!svcDynExtras[ix])return;
 if(field==="price")svcDynExtras[ix].price=Math.max(0,+val||0);
 else svcDynExtras[ix].name=String(val||"");
 calc();
}
function delQuoteSvcExtra(ix){
 svcDynExtras.splice(ix,1);
 renderQuoteSvcExtras();calc();
}
function renderQuoteExtraProcs(){
 var box=$("qExtraProcList");if(!box)return;
 if(!extraProcs.length){
  box.innerHTML='<div class="ss">Sin procesos adicionales. Usa los botones para combinar otra máquina o maquila externa.</div>';
  return;
 }
 var macs=(db.machines||[]).filter(function(m){return m.active!==false});
 box.innerHTML=extraProcs.map(function(ep,ix){
  if(ep.kind==="machine"){
   var opts=macs.map(function(m){return '<option value="'+esc(m.tech)+'"'+(ep.tech===m.tech?' selected':'')+'>'+esc(m.name)+'</option>'}).join("");
   return '<div class="q-ep-row">'+
    '<select class="fd q-ep-main" onchange="updateQuoteExtraProc('+ix+',\'tech\',this.value)">'+opts+'</select>'+
    '<input class="fd mono q-ep-num" type="number" min="0" step="1" value="'+(+ep.mins||0)+'" title="Minutos" oninput="updateQuoteExtraProc('+ix+',\'mins\',this.value)">'+
    '<span class="q-ep-unit">min</span>'+
    '<select class="fd q-ep-mode" onchange="updateQuoteExtraProc('+ix+',\'mode\',this.value)"><option value="piece"'+(ep.mode!=="batch"?' selected':'')+'>c/u</option><option value="batch"'+(ep.mode==="batch"?' selected':'')+'>Lote</option></select>'+
    '<button class="q-mini-del" type="button" title="Quitar" onclick="delQuoteExtraProc('+ix+')">×</button>'+
   '</div>';
  }
  return '<div class="q-ep-row">'+
   '<input class="fd q-ep-main" value="'+esc(ep.label||"")+'" oninput="updateQuoteExtraProc('+ix+',\'label\',this.value)">'+
   '<input class="fd mono q-ep-num" type="number" min="0" step="1" value="'+(+ep.cost||0)+'" title="Costo $" oninput="updateQuoteExtraProc('+ix+',\'cost\',this.value)">'+
   '<span class="q-ep-unit">$</span>'+
   '<select class="fd q-ep-mode" onchange="updateQuoteExtraProc('+ix+',\'mode\',this.value)"><option value="piece"'+(ep.mode!=="batch"?' selected':'')+'>c/u</option><option value="batch"'+(ep.mode==="batch"?' selected':'')+'>Fijo</option></select>'+
   '<button class="q-mini-del" type="button" title="Quitar" onclick="delQuoteExtraProc('+ix+')">×</button>'+
  '</div>';
 }).join("");
}
function addQuoteExtraProc(kind){
 if(kind==="machine"){
  var macs=(db.machines||[]).filter(function(m){return m.active!==false});
  var first=macs[0];
  if(!first)return toast("No tienes máquinas activas en el Apartado Maestro");
  extraProcs.push({id:uid(),kind:"machine",tech:first.tech,mins:10,mode:"piece"});
 }else{
  extraProcs.push({id:uid(),kind:"external",label:"",cost:0,mode:"batch"});
 }
 renderQuoteExtraProcs();calc();
}
function updateQuoteExtraProc(ix,field,val){
 if(!extraProcs[ix])return;
 if(field==="mins"||field==="cost")extraProcs[ix][field]=Math.max(0,+val||0);
 else extraProcs[ix][field]=String(val||"");
 calc();
}
function delQuoteExtraProc(ix){
 extraProcs.splice(ix,1);
 renderQuoteExtraProcs();calc();
}
function renderStep1Machines(){
 var strip=$("macStrip"),other=$("otherStrip");
 if(!strip)return;
 var macs=(db.machines||[]).filter(function(m){return m.active!==false});
 strip.innerHTML=macs.length?macs.map(function(m){
  var prods=(db.products||[]).filter(function(p){return matchProductToMachine(p,m)});
  var rate=(m.rateMin!=null?m.rateMin:1.5),dep=machineDepHr(m);
  var pCls=stationPastelClass(m);
  return '<button class="st-card '+pCls+'" data-t="'+esc(m.tech)+'" type="button" onclick="openStation(\''+esc(m.tech)+'\')">'+
   '<div class="st-top"><div class="st-top-l"><span class="st-ico">'+machineIconSvg(m.icon)+'</span>'+
   '<div style="min-width:0"><div class="st-tag">'+esc(stationTagLabel(m))+'</div><div class="st-name">'+esc(m.name)+'</div></div></div>'+
   '<span class="st-cnt">'+prods.length+' prod.</span></div>'+
   '<div class="st-foot"><span class="st-spec mono">$'+rate+'/min · '+(m.kw||0)+' kW · Dep. $'+dep.toFixed(1)+'/h</span><span class="st-go">Abrir →</span></div></button>';
 }).join(""):'<div class="emp" style="grid-column:1/-1;background:none">No tienes máquinas activas. Actívalas o agrega una en el Apartado Maestro.</div>';
 if(other){
  var provCnt=(db.products||[]).filter(function(p){return (p.tech||"")==="provider"}).length;
  var svcCnt=(db.products||[]).filter(function(p){return (p.tech||"")==="service"}).length;
  var freeSvg='<span class="nt-em" aria-hidden="true">📝</span>';
  other.innerHTML=
   '<button class="st-card st-pastel-peach" data-t="provider" type="button" onclick="openStation(\'provider\')">'+
    '<div class="st-top"><div class="st-top-l"><span class="st-ico">'+machineIconSvg("bag")+'</span>'+
    '<div style="min-width:0"><div class="st-tag">Compra directa</div><div class="st-name">Proveedor</div></div></div>'+
    '<span class="st-cnt">'+provCnt+' prod.</span></div>'+
    '<div class="st-foot"><span class="st-spec mono">Costo · Distancia · Gasolina · Margen</span><span class="st-go">Abrir →</span></div></button>'+
   '<button class="st-card st-pastel-yellow" data-t="service" type="button" onclick="openStation(\'service\')">'+
    '<div class="st-top"><div class="st-top-l"><span class="st-ico">'+machineIconSvg("spark")+'</span>'+
    '<div style="min-width:0"><div class="st-tag">Rentas y eventos</div><div class="st-name">Servicios</div></div></div>'+
    '<span class="st-cnt">'+svcCnt+' serv.</span></div>'+
    '<div class="st-foot"><span class="st-spec mono">Extras configurables y contrato</span><span class="st-go">Abrir →</span></div></button>'+
   '<button class="st-card st-pastel-sky st-free-card" data-t="free" type="button" onclick="openFreeUniversalQuote()">'+
    '<div class="st-top"><div class="st-top-l"><span class="st-ico">'+freeSvg+'</span>'+
    '<div style="min-width:0"><div class="st-tag">Universal</div><div class="st-name">Cotización libre</div></div></div>'+
    '<span class="st-cnt">Directo</span></div>'+
    '<div class="st-foot"><span class="st-spec mono">Cualquier producto, servicio o maquila</span><span class="st-go">Cotizar →</span></div></button>';
 }
}
function openStation(t){
 activeStationTech=t;
 tech=t;
 step1Open=true;
 selectedProdId="";
 selectedColor="";
 step2CatFilter="all";
 extraProcs=[];
 svcDynExtras=[];
 visitedQuoteSecs={};
 if($("qStep2Search"))$("qStep2Search").value="";
 if($("qQty"))$("qQty").value=0;
 applyMaestroDefaultsToQuote(true);
 if(t==="service"){
  serviceType="dyn";
  setTech("service");
 }else{
  setTech(t);
  if(machineCalcType(t)==="vinyl"){
   cricutUsePrint=false;
   if($("qCricutUsePrint"))$("qCricutUsePrint").checked=false;
   vinylMatMode="roll";
   vinylMode="roll";
  }else if(machineCalcType(t)==="print"){
   vinylMode="epson";
  }
 }
 if($("qQty"))$("qQty").value=0;
 renderQuoteExtraProcs();
 renderQuoteSvcExtras();
 renderStep1Products();
 goStep(2);
 if(typeof revalidateFromCloud==="function")revalidateFromCloud(false);
}
function syncMachineSelects(){
 var macs=db.machines||[];
 var optsMac=macs.map(function(m){return '<option value="'+esc(m.tech)+'">'+esc(m.name)+'</option>'}).join("");
 var fillSel=function(id,extraStart,extraEnd){
  var el=$(id);if(!el)return;
  var cur=el.value;
  el.innerHTML=(extraStart||"")+optsMac+(extraEnd||"");
  if(cur&&Array.prototype.some.call(el.options,function(o){return o.value===cur}))el.value=cur;
 };
 var provOpt='<option value="provider">🛍️ Sin máquina / Proveedor</option>';
 fillSel("pTech","",provOpt+'<option value="service">Servicios</option>');
 fillSel("iTech","",provOpt+'<option value="service">Servicios</option><option value="general">General (todas)</option>');
 fillSel("eTech","",provOpt+'<option value="service">Servicios</option><option value="general">General / Emprendimiento</option>');
 fillSel("rcTech","",provOpt+'<option value="service">Servicios</option><option value="general">General / Emprendimiento</option>');
 fillSel("jTech","",provOpt+'<option value="service">Servicios</option>');
 fillSel("invTechFilter",'<option value="all">Todas las máquinas</option>',provOpt+'<option value="service">Servicios</option><option value="general">General</option>');
 fillSel("expTechFilter",'<option value="all">Todas las máquinas</option>',provOpt+'<option value="service">Servicios</option><option value="general">General / Emprendimiento</option>');
 fillSel("jobTechFilter",'<option value="all">Todas las máquinas</option>',provOpt+'<option value="service">Servicios</option>');
}
function matchInvForProduct(p){
 if(!p)return null;
 if(p.invId){
  var exact=db.inv.filter(function(i){return i.id===p.invId})[0];
  if(exact)return exact;
 }
 var pool=db.inv.filter(function(i){return (i.tech||"general")===p.tech});
 if(!pool.length)return null;
 var pn=String(p.name||"").toLowerCase().replace(/\s+/g,"");
 for(var i=0;i<pool.length;i++){
  var iname=String(pool[i].name||"").toLowerCase().replace(/\s+/g,"");
  var tokens=String(p.name||"").toLowerCase().split(/\s+/).filter(function(w){return w.length>=3});
  var hits=0;
  for(var k=0;k<tokens.length;k++)if(iname.indexOf(tokens[k])>=0)hits++;
  if(hits>=2||(pn.length>=4&&(iname.indexOf(pn)>=0||pn.indexOf(iname)>=0)))return pool[i];
 }
 if(machineCalcType(p.tech)==="3d")return pool[0];
 return null;
}
function retriggerAnim(el){
 if(!el)return;
 el.classList.remove("drop-panel");
 void el.offsetWidth;
 el.classList.add("drop-panel");
}
function renderStep1Products(){
 var stTech=activeStationTech||tech;
 var grid=$("stProdGrid"),vinWrap=$("vinylPicker");
 var mObj=getMachine(stTech);
 var pStage=$("qProdStage");
 if(pStage){
  pStage.classList.remove("st-pastel-sky","st-pastel-mint","st-pastel-bone","st-pastel-yellow","st-pastel-lav","st-pastel-peach");
  pStage.classList.add(stationPastelClass(stTech==="service"?"service":(stTech==="provider"?"provider":mObj)));
 }
 var icoSvg=machineIconSvg(stTech==="provider"?"bag":(mObj?mObj.icon:"spark"));
 if($("stProdIco"))$("stProdIco").innerHTML=icoSvg;
 if($("stHeadIco"))$("stHeadIco").innerHTML=icoSvg;
 applyStationTint($("stProdHead"),stTech);
 applyStationTint($("qPickedBar"),stTech);
 if($("stProdTitle"))$("stProdTitle").textContent=machineDisplayName(stTech);
 if($("stProdSub")){
  $("stProdSub").textContent=stTech==="service"?"Servicios o evento libre":(stTech==="provider"?"Productos o compra libre":"De tu catálogo o trabajo libre");
 }
 if(vinWrap)vinWrap.style.display="none";
 if(!grid)return;
 var baseList=[];
 if(stTech==="service"){
  baseList=(db.products||[]).filter(function(p){return (p.tech||"")==="service"});
 }else if(stTech==="provider"){
  baseList=(db.products||[]).filter(function(p){return (p.tech||"")==="provider"});
 }else{
  baseList=(db.products||[]).filter(function(p){return mObj?matchProductToMachine(p,mObj):((p.tech||"laser")===stTech)});
 }
 if($("qOffCatTopSub")){
  $("qOffCatTopSub").textContent="Fuera de catálogo";
 }
 var tb=$("qStep2Toolbar"),catsBox=$("qStep2Cats");
 if(tb)tb.style.display=baseList.length?"flex":"none";
 var cats=[];
 baseList.forEach(function(p){
  var c=(p.stockCat||"").trim();
  if(c&&cats.indexOf(c)<0)cats.push(c);
 });
 if(step2CatFilter!=="all"&&cats.indexOf(step2CatFilter)<0)step2CatFilter="all";
 if(catsBox){
  catsBox.style.display=cats.length?"flex":"none";
  if(cats.length){
   catsBox.innerHTML='<button type="button" class="q-s2-cat'+(step2CatFilter==="all"?' on':'')+'" onclick="setStep2CatFilter(\'all\')">Todo</button>'+
    cats.map(function(c){
     var escC=esc(c).replace(/'/g,"\\'");
     return '<button type="button" class="q-s2-cat'+(step2CatFilter===c?' on':'')+'" onclick="setStep2CatFilter(\''+escC+'\')">'+esc(c)+'</button>';
    }).join("");
  }
 }
 var sq=($("qStep2Search")?$("qStep2Search").value:"").toLowerCase().trim();
 var filtered=baseList.filter(function(p){
  if(step2CatFilter!=="all"&&(p.stockCat||"").trim()!==step2CatFilter)return false;
  if(sq&&(String(p.name||"")+" "+String(p.stockCat||"")+" "+String(p.desc||"")).toLowerCase().indexOf(sq)<0)return false;
  return true;
 });
 if(!baseList.length){
  grid.innerHTML='<div class="q-s2-empty">Aún no hay '+(stTech==="service"?"servicios":"productos")+' asignados aquí. Usa <b>Cotizar fuera de catálogo</b> arriba o agrégalos desde el catálogo al editarlo.</div>';
  return;
 }
 if(!filtered.length){
  grid.innerHTML='<div class="q-s2-empty">Sin coincidencias con tu búsqueda o categoría.</div>';
  return;
 }
 grid.innerHTML=filtered.map(function(p){return renderStationProdCard(p,mObj)}).join("");
}
var quickProdImgTargetId=null;
function pickQuickProdImg(id,ev){
 if(ev)ev.stopPropagation();
 quickProdImgTargetId=id;
 var inp=$("quickProdImgInput");
 if(inp){inp.value="";inp.click();}
}
function handleQuickProdImg(ev){
 var f=ev.target.files&&ev.target.files[0];
 if(!f||!quickProdImgTargetId)return;
 var pid=quickProdImgTargetId;quickProdImgTargetId=null;
 ev.target.value="";
 openImgCropper(f,{aspect:"4:5",storageFolder:"products",title:"Acomodar foto del producto"},function(data){
  for(var i=0;i<db.products.length;i++){
   if(db.products[i].id===pid){
    db.products[i].img=data;
    if(!Array.isArray(db.products[i].imgs))db.products[i].imgs=[data];
    else db.products[i].imgs[0]=data;
    break;
   }
  }
  save();renderStep1Products();renderProducts();syncPubAdminAfterMutation();toast("Imagen encuadrada y guardada ✓");
 });
}
function renderStationProdCard(p,mObj){
 var inv=matchInvForProduct(p);
 var hasImg=!!p.img;
 var isSvc=(p.tech==="service"||p.isService);
 var parts=[];
 if(p.stockCat)parts.push(p.stockCat);
 if(inv)parts.push("Stock: "+inv.stock+" "+inv.unit);
 if(isSvc)parts.push(p.serviceUnit||"Por evento");
 else if(p.days)parts.push(p.days+(+p.days===1?" día":" días"));
 var subTxt=parts.length?parts.join(" · "):"Catálogo";
 var prTxt=p.mode==="quote"?"Cotizar":((p.mode==="from"?"Desde ":"")+mx(p.price||0));
 var thumb=hasImg?('<img src="'+p.img+'" alt="'+esc(p.name)+'" loading="lazy" decoding="async">'):('<span>'+esc(String(p.name||"P").slice(0,1).toUpperCase())+'</span>');
 return '<button class="q-s2-row" type="button" onclick="pickStep1Product(\''+p.id+'\')">'+
  '<span class="q-s2-thumb" onclick="pickQuickProdImg(\''+p.id+'\',event)" title="Cambiar foto">'+thumb+'</span>'+
  '<span class="q-s2-info"><b>'+esc(p.name)+'</b><small>'+esc(subTxt)+'</small></span>'+
  '<span class="q-s2-right"><strong class="mono">'+esc(prTxt)+'</strong><i>›</i></span>'+
 '</button>';
}
function pickStep1Tech(t){
 openStation(t);
}
function pickStep1Vinyl(m){
 step1Open=true;
 setVinylMode(m);
 renderStep1Products();
}
function pickStep1Service(s,stayHere){
 step1Open=true;
 selectedProdId="mirror";
 selectedColor="";
 tech="service";
 setServiceType(s);
 if(!stayHere)goStep(3);
}
function pickStep1StockItem(invId){
 var it=(db.inv||[]).filter(function(i){return i.id===invId})[0];if(!it)return;
 selectedProdId="stk_"+it.id;
 selectedColor=it.color||"";
 step1Open=true;
 applyQuoteCostDefaults(true);
 setTech(it.tech||"provider");
 fillInvSelect();
 if($("qInv")){$("qInv").value=it.id;pickInvItem()}
 $("qProd").value=it.name;
 if($("qMat"))$("qMat").value=+it.cost||0;
 if($("qMin")&&it.tech==="provider")$("qMin").value=0;
 calc();
 goStep(3);
}
function pickStep1Product(id,stayHere){
 selectedProdId=id;
 selectedColor="";
 extraProcs=[];
 svcDynExtras=[];
 renderQuoteExtraProcs();
 step1Open=true;
 applyQuoteCostDefaults(true);
 if(id==="custom"){
  if((activeStationTech||tech)==="service"){
   serviceType="dyn";
   setTech("service",null,true);
   $("qProd").value="";
   if($("qQty"))$("qQty").value=0;
   if($("qMin"))$("qMin").value=0;
   if($("qCon"))$("qCon").value=0;
   if($("qSvcBaseCost"))$("qSvcBaseCost").value=0;
   if($("qSvcUnitHint"))$("qSvcUnitHint").textContent="Por evento · $0 máquina y luz base";
   renderQuoteSvcExtras();
  }else{
   var ct=machineCalcType(tech);
   if($("qInv"))$("qInv").value="";
   if($("qDeductWrap"))$("qDeductWrap").style.display="none";
   $("qProd").value="";
   if($("qQty"))$("qQty").value=0;
   if(ct==="provider"){
    if($("qProvCost"))$("qProvCost").value=0;
    if($("qProvKm"))$("qProvKm").value=0;
    if($("qProvGas"))$("qProvGas").value=0;
    if($("qMin"))$("qMin").value=0;
    if($("qCon"))$("qCon").value=0;
   }
  }
  applyMaestroDefaultsToQuote(true);
  calc();
  if(!stayHere)goStep(3);
  return;
 }
 var p=db.products.filter(function(x){return x.id===id})[0];
 if(!p)return;
 if(p.tech==="provider"){
  setTech("provider",null,true);
  if($("qInv"))$("qInv").value="";
  if($("qDeductWrap"))$("qDeductWrap").style.display="none";
  $("qProd").value=p.name;
  if($("qProvCost"))$("qProvCost").value=(p.baseCost!=null&&p.baseCost!=="")?(+p.baseCost||0):0;
  if($("qProvKm"))$("qProvKm").value=0;
  if($("qProvGas"))$("qProvGas").value=0;
  if($("qQty"))$("qQty").value=0;
  if(p.dep!=null)$("qDepPct").value=p.dep;
  if(p.days>0){
   var dDueP=new Date();dDueP.setDate(dDueP.getDate()+(+p.days||3));
   $("qDue").value=dDueP.toISOString().slice(0,10);
  }
  applyMaestroDefaultsToQuote(true);
  calc();
  if(!stayHere)goStep(3);
  return;
 }
 if(p.tech==="service"){
  serviceType="dyn";
  setTech("service",null,true);
  $("qProd").value=p.name;
  $("qQty").value=0;$("qMin").value=0;$("qCon").value=0;
  if($("qSvcBaseCost"))$("qSvcBaseCost").value=(p.baseCost!=null&&p.baseCost!==""&&+p.baseCost>0)?+p.baseCost:(+p.price||0);
  if($("qSvcUnitHint"))$("qSvcUnitHint").textContent=(p.serviceUnit||"Por evento")+" · $0 máquina y luz base";
  svcDynExtras=(Array.isArray(p.serviceExtras)?p.serviceExtras:[]).map(function(ex){
   return {id:ex.id||uid(),name:ex.name||"",price:Math.max(0,+ex.price||0),checked:false};
  });
  renderQuoteSvcExtras();
  if(p.dep!=null)$("qDepPct").value=p.dep;
  applyMaestroDefaultsToQuote(true);
  calc();
  if(!stayHere)goStep(3);
  return;
 }else{
  if(p.tech&&p.tech!==tech)setTech(p.tech);
  if(machineCalcType(p.tech||tech)==="vinyl")setVinylMode(vinylMode);
  fillInvSelect();
  var inv=matchInvForProduct(p);
  if(inv&&$("qInv")){
   $("qInv").value=inv.id;
   pickInvItem();
   selectedColor=extractColorFromInv(inv).label;
  }else if($("qInv")){
   $("qInv").value="";
   $("qDeductWrap").style.display="none";
   if(p.baseCost!=null&&p.baseCost!=="")$("qMat").value=+p.baseCost||0;
  }
  $("qProd").value=p.name;
  if($("qQty"))$("qQty").value=0;
 }
 applyMaestroDefaultsToQuote(true);
 if(p.macMin!=null&&p.macMin!=="")$("qMin").value=+p.macMin||0;
 if(p.labMin!=null&&p.labMin!=="")$("qLab").value=+p.labMin||0;
 if(p.conCost!=null&&p.conCost!=="")$("qCon").value=+p.conCost||0;
 if(p.dep!=null)$("qDepPct").value=p.dep;
 if(p.days>0){
  var dDue=new Date();dDue.setDate(dDue.getDate()+(+p.days||3));
  $("qDue").value=dDue.toISOString().slice(0,10);
 }
 calc();
 if(!stayHere)goStep(3);
}
function setEpsonCharge(m){
 epsonCharge=m==="unit"?"unit":"full";
 $("epFull").classList.toggle("on",epsonCharge==="full");
 $("epUnit").classList.toggle("on",epsonCharge==="unit");
 syncWizardUI();calc();
}
var laserSides=1,laserModeLabel="1 cara (×1)",epsonCutMode="kiss",epsonCutLabel="Kiss-cut",dtfApplyMode="apply",tdTimeMode="plate",tdAmsMode="single",tdRiskPct=5;
function parseLaserMult(lbl){
 var m=String(lbl||"").match(/[×x*]\s*([0-9]+(?:\.[0-9]+)?)/i);
 if(m)return Math.max(0.2,+m[1]||1);
 if(/2\s*cara|doble|reverso/i.test(String(lbl||"")))return 2;
 return 1;
}
function setLaserSides(n,lbl){
 laserSides=Math.max(0.2,+n||1);
 if(lbl)laserModeLabel=lbl;
 var btns=document.querySelectorAll("#qLaserModesPills [data-lm]");
 for(var i=0;i<btns.length;i++){
  var on=lbl?(btns[i].getAttribute("data-lbl")===lbl):(+btns[i].getAttribute("data-lm")===laserSides);
  btns[i].classList.toggle("on",on);
 }
 calc();
}
function setEpsonCutMode(m,lbl){
 var isManual=(m==="hand")||/pulso|0\s*min|manual/i.test(String(lbl||""));
 epsonCutMode=isManual?"hand":((m==="die"||/die/i.test(String(lbl||"")))?"die":"kiss");
 if(lbl)epsonCutLabel=lbl;
 else epsonCutLabel=epsonCutMode==="hand"?"Corte a pulso":(epsonCutMode==="die"?"Die-cut":"Kiss-cut");
 var btns=document.querySelectorAll("#epCutPills [data-cm]");
 for(var i=0;i<btns.length;i++){
  var on=lbl?(btns[i].getAttribute("data-cm")===lbl):(btns[i].getAttribute("data-kind")===epsonCutMode);
  btns[i].classList.toggle("on",on);
 }
 if($("epCutHint")){
  $("epCutHint").textContent=epsonCutMode==="hand"
   ?"Impresora + corte manual a pulso (sin costo de plotter)"
   :(epsonCutMode==="die"?"Impresora + troquelado individual (suma ambos equipos)":"Impresora + troquelado en planilla (suma ambos equipos)");
 }
 if($("qEpFitLbl")){
  $("qEpFitLbl").textContent=epsonCutMode==="hand"?"Piezas por hoja (hoja completa · a pulso)":"Piezas por hoja (Print Then Cut)";
 }
 calcEpsonFitFromSize();
}
function renderQuoteCustomPills(){
 var lmBox=$("qLaserModesPills");
 if(lmBox){
  var lms=getEffectiveOptList("laserModes");
  lmBox.innerHTML=lms.map(function(lbl){
   var mult=parseLaserMult(lbl);
   var escL=esc(lbl).replace(/'/g,"\\'");
   var on=(laserModeLabel===lbl)||(!laserModeLabel&&mult===laserSides);
   return '<button class="pill-opt sm'+(on?' on':'')+'" type="button" data-lm="'+mult+'" data-lbl="'+esc(lbl)+'" onclick="setLaserSides('+mult+',\''+escL+'\')">'+esc(lbl)+'</button>';
  }).join("");
 }
 var cmBox=$("epCutPills");
 if(cmBox){
  var cms=getEffectiveOptList("cutModes");
  cmBox.innerHTML=cms.map(function(lbl){
   var isHand=/pulso|0\s*min|manual/i.test(lbl);
   var kind=isHand?"hand":(/die/i.test(lbl)?"die":"kiss");
   var escL=esc(lbl).replace(/'/g,"\\'");
   var on=(epsonCutLabel===lbl)||(!epsonCutLabel&&kind===epsonCutMode);
   return '<button class="pill-opt sm'+(on?' on':'')+'" type="button" data-cm="'+esc(lbl)+'" data-kind="'+kind+'" onclick="setEpsonCutMode(\''+kind+'\',\''+escL+'\')">'+esc(lbl)+'</button>';
  }).join("");
 }
 var wdBox=$("qWeedingPills");
 if(wdBox){
  var wds=getEffectiveOptList("weedingLevels");
  wdBox.innerHTML=wds.map(function(lbl){
   var mm=String(lbl).match(/([0-9]+(?:\.[0-9]+)?)/);
   var mins=mm?Math.max(0,+mm[1]||0):5;
   var shortLbl=String(lbl).replace(/\s*\(.*?\)\s*/g,"").trim()||lbl;
   var escL=esc(shortLbl).replace(/'/g,"\\'");
   return '<button type="button" onclick="setWeedingLevel('+mins+',\''+escL+'\')">'+esc(lbl)+'</button>';
  }).join("");
 }
 var rkBox=$("tdRiskPills");
 if(rkBox){
  var rks=getEffectiveOptList("tdRisks");
  rkBox.innerHTML=rks.map(function(lbl){
   var rm=String(lbl).match(/([0-9]+(?:\.[0-9]+)?)/);
   var pct=rm?Math.max(0,Math.min(100,+rm[1]||0)):0;
   return '<button class="pill-opt sm'+(pct===tdRiskPct?' on':'')+'" type="button" data-rk="'+pct+'" onclick="setTdRisk('+pct+')">'+esc(lbl)+'</button>';
  }).join("");
 }
 var exBox=$("tdExtrasPills");
 if(exBox){
  var exs=getEffectiveOptList("tdExtras");
  exBox.innerHTML=exs.map(function(lbl){
   var em=String(lbl).match(/\$\s*([0-9]+(?:\.[0-9]+)?)/)||String(lbl).match(/([0-9]+(?:\.[0-9]+)?)/);
   var amt=em?Math.max(0,+em[1]||0):0;
   var nm=String(lbl).replace(/\(\s*\$?[0-9.]+\s*\)/g,"").trim()||lbl;
   var escN=esc(nm).replace(/'/g,"\\'");
   return '<button type="button" onclick="add3dQuickExtra('+amt+',\''+escN+'\')">+ '+esc(lbl)+'</button>';
  }).join("")+'<button type="button" onclick="reset3dQuickExtra()">Limpiar</button>';
 }
}
function calcEpsonFitFromSize(){
 var w=Math.max(0.5,+$("qEpW").value||0),h=Math.max(0.5,+$("qEpH").value||0);
 if(!w||!h)return;
 var sz=$("qEpSize")?$("qEpSize").value:"Carta";
 var isHand=(epsonCutMode==="hand");
 var area=isHand?{w:20.0,h:26.5}:{w:17.1,h:23.5};
 if(sz.indexOf("A4")===0)area=isHand?{w:19.5,h:28.2}:{w:16.8,h:25.0};
 else if(sz.indexOf("Tabloide")===0)area=isHand?{w:26.5,h:41.5}:{w:24.0,h:38.0};
 else if(sz.indexOf("A3")===0)area=isHand?{w:28.2,h:40.5}:{w:25.5,h:37.0};
 var gap=isHand?0.25:0.4;
 var fit1=Math.floor((area.w+gap)/(w+gap))*Math.floor((area.h+gap)/(h+gap));
 var fit2=Math.floor((area.w+gap)/(h+gap))*Math.floor((area.h+gap)/(w+gap));
 var best=Math.max(1,fit1,fit2);
 if($("qEpFit"))$("qEpFit").value=best;
 calc();
}
function calcVinylRollFromSize(){
 var w=Math.max(0,+$("qVrW").value||0),h=Math.max(0,+$("qVrH").value||0);
 var layers=Math.max(1,+$("qVrLayers").value||1);
 if(w>0&&h>0&&!activeVinylScrapId){
  var selInvId=$("qInv")?$("qInv").value:"";
  var selInv=selInvId?db.inv.filter(function(i){return i.id===selInvId})[0]:null;
  var rollW=Math.max(10,(selInv&&+selInv.vinWidth)||30);
  var qty=Math.max(1,+$("qQty").value||1);
  var gap=1;
  var perRow1=Math.max(1,Math.floor((rollW+gap)/(w+gap)));
  var len1=Math.ceil((qty*layers)/perRow1)*(h+gap);
  var perRow2=Math.max(1,Math.floor((rollW+gap)/(h+gap)));
  var len2=Math.ceil((qty*layers)/perRow2)*(w+gap);
  var bestCm=Math.max(1,Math.ceil(Math.min(len1,len2)));
  if($("qVrUsedCm"))$("qVrUsedCm").value=quoteVinylUnit==="m"?+(bestCm/100).toFixed(2):bestCm;
 }
 calc();
}
function setWeedingLevel(mins,lbl){
 if($("qLab"))$("qLab").value=mins;
 calc();
 toast("Depilado "+lbl+": "+mins+" min totales");
}
function setDtfApplyMode(m){
 dtfApplyMode=m==="only"?"only":"apply";
 if($("dtfApply"))$("dtfApply").classList.toggle("on",dtfApplyMode==="apply");
 if($("dtfOnly"))$("dtfOnly").classList.toggle("on",dtfApplyMode==="only");
 if(dtfApplyMode==="only"&&$("qLab"))$("qLab").value=0;
 else if(dtfApplyMode==="apply"&&$("qLab")&&+$("qLab").value===0)$("qLab").value=3;
 syncWizardUI();calc();
}
function setTdTimeMode(m){
 tdTimeMode=m==="piece"?"piece":"plate";
 if($("tdTimePlate"))$("tdTimePlate").classList.toggle("on",tdTimeMode==="plate");
 if($("tdTimePiece"))$("tdTimePiece").classList.toggle("on",tdTimeMode==="piece");
 calc();
}
var amsSlots=[];
function get3dFilaments(){
 return (db.inv||[]).filter(function(i){return (i.tech==="3d"||i.matType==="filament")});
}
function initAmsSlots(){
 var fils=get3dFilaments();
 if(amsSlots.length<2){
  amsSlots=[
   {invId:fils[0]?fils[0].id:"",grams:28},
   {invId:fils[1]?fils[1].id:(fils[0]?fils[0].id:""),grams:14}
  ];
 }
 renderAmsSlots();
}
function renderAmsSlots(){
 var box=$("q3dAmsList");if(!box)return;
 var fils=get3dFilaments();
 var defKg=Math.max(0,$("q3dKgCost")?+$("q3dKgCost").value:420);
 box.innerHTML=amsSlots.map(function(sl,idx){
  var item=sl.invId?fils.filter(function(f){return f.id===sl.invId})[0]:null;
  var dotCol=(item&&item.colorHex)?item.colorHex:["#18181b","#f8fafc","#ef4444","#3b82f6"][idx%4];
  var gUsed=Math.max(0,+sl.grams||0);
  var kgP=item?(item.pricePerKg!=null?+item.pricePerKg:Math.round((+item.cost||0)*1000)):defKg;
  var slotCost=(gUsed/1000)*kgP;
  var rem=item?+(item.stock-gUsed).toFixed(1):null;
  var hNow=item?invHealthInfo(item):null;
  var remPct=(item&&hNow)?Math.max(0,Math.min(100,Math.round((Math.max(0,rem)/hNow.cap)*100))):null;
  var opts='<option value="">Color '+(idx+1)+' (manual · $'+defKg+'/kg)</option>'+fils.map(function(f){
   var fh=invHealthInfo(f);
   return '<option value="'+f.id+'"'+(sl.invId===f.id?' selected':'')+'>'+esc(f.name)+(f.color?' · '+esc(f.color):'')+' ('+f.stock+' g ['+fh.pct+'%])</option>';
  }).join("");
  var metaTxt=item?(rem<0?('Faltan '+Math.abs(rem)+' g en bobina'):('Quedarán '+rem+' g ('+remPct+'%)')):'Sin bobina vinculada';
  return '<div class="ams-row">'+
   '<span class="ams-dot" style="background:'+esc(dotCol)+'"></span>'+
   '<select class="fd" onchange="updateAmsSlot('+idx+',\'invId\',this.value)">'+opts+'</select>'+
   '<input class="fd mono" type="number" step="0.5" min="0" value="'+gUsed+'" oninput="updateAmsSlot('+idx+',\'grams\',this.value)">'+
   (amsSlots.length>2?'<button class="ams-del" type="button" title="Quitar color" onclick="remAmsSlot('+idx+')">×</button>':'<span style="font-size:10.5px;color:var(--m);text-align:center;font-weight:700">g</span>')+
   '<div class="ams-meta'+(rem!==null&&rem<0?' bad':'')+'"><span>'+esc(metaTxt)+'</span><span class="mono">$'+slotCost.toFixed(2)+'</span></div>'+
  '</div>';
 }).join("");
 if($("q3dAmsAddBtn"))$("q3dAmsAddBtn").style.display=amsSlots.length<4?"inline-flex":"none";
}
function addAmsSlot(){
 if(amsSlots.length>=4)return toast("Máximo 4 colores en AMS Lite");
 var fils=get3dFilaments();
 var nextFil=fils[amsSlots.length]||fils[0]||null;
 amsSlots.push({invId:nextFil?nextFil.id:"",grams:10});
 renderAmsSlots();calc();
}
function remAmsSlot(idx){
 if(amsSlots.length<=2)return;
 amsSlots.splice(idx,1);
 renderAmsSlots();calc();
}
function updateAmsSlot(idx,field,val){
 if(!amsSlots[idx])return;
 if(field==="grams")amsSlots[idx].grams=Math.max(0,+val||0);
 else amsSlots[idx].invId=val||"";
 renderAmsSlots();calc();
}
function setTdAmsMode(m){
 tdAmsMode=m==="multi"?"multi":"single";
 if($("tdAms1"))$("tdAms1").classList.toggle("on",tdAmsMode==="single");
 if($("tdAmsMulti"))$("tdAmsMulti").classList.toggle("on",tdAmsMode==="multi");
 if($("q3dSingleWrap"))$("q3dSingleWrap").style.display=tdAmsMode==="single"?"grid":"none";
 if($("q3dAmsWrap"))$("q3dAmsWrap").style.display=tdAmsMode==="multi"?"grid":"none";
 if($("q3dWasteLbl"))$("q3dWasteLbl").textContent=tdAmsMode==="multi"?"Torre / purga AMS total (g)":"Soportes / purga total (g)";
 if(tdAmsMode==="multi")initAmsSlots();
 syncWizardUI();calc();
}
function setTdRisk(pct){
 tdRiskPct=Math.max(0,Math.min(50,+pct||0));
 var btns=document.querySelectorAll("#tdRiskPills [data-rk]");
 for(var i=0;i<btns.length;i++)btns[i].classList.toggle("on",+btns[i].getAttribute("data-rk")===tdRiskPct);
 calc();
}
function add3dQuickExtra(amt,lbl){
 if(!$("q3dExtra"))return;
 $("q3dExtra").value=+(Math.max(0,+$("q3dExtra").value||0)+amt).toFixed(2);
 calc();
 toast("+"+mx(amt)+" por "+lbl+" agregado");
}
function reset3dQuickExtra(){
 if($("q3dExtra"))$("q3dExtra").value=0;
 calc();
}
function toggleSaveScrapInputs(){
 var on=$("qSaveScrapChk")&&$("qSaveScrapChk").checked;
 if($("qSaveScrapFields"))$("qSaveScrapFields").style.display=on?"grid":"none";
}
function renderQuoteInvHealth(item,needed,scObj){
 var card=$("qInvHealthCard"),scrapBox=$("qSaveScrapBox");
 var ct=machineCalcType(tech);
 var canSaveScrap=!!(item&&ct==="vinyl"&&vinylMode==="roll"&&!scObj&&$("qDeduct")&&$("qDeduct").checked);
 if(scrapBox)scrapBox.classList.toggle("on",canSaveScrap);
 if(!card)return;
 if(!item){card.classList.remove("on");return}
 card.classList.add("on");
 var hNow=invHealthInfo(item);
 var afterStock=scObj?item.stock:Math.max(0,+(item.stock-needed).toFixed(2));
 var afterPct=Math.max(0,Math.min(100,Math.round((afterStock/hNow.cap)*100)));
 var afterCls=(afterStock<=0||afterStock<item.min)?"bd":(afterPct<=35||afterStock<=item.min*1.5?"wn":"ok");
 var uLbl=item.matType==="filament"?"g":(item.matType==="vinyl"?"cm":(item.unit||"pz"));
 if($("qInvHlthName"))$("qInvHlthName").innerHTML='<b>'+esc(item.name)+'</b> <span style="color:var(--m);font-size:11px">('+item.stock+' / '+hNow.cap+' '+esc(uLbl)+')</span>';
 if($("qInvHlthBadge")){
  $("qInvHlthBadge").className="bg "+afterCls;
  $("qInvHlthBadge").textContent=(afterStock<=0&&!scObj)?"Sin stock":(afterPct+"% tras venta");
 }
 if($("qInvHlthCur"))$("qInvHlthCur").style.width=hNow.pct+"%";
 if($("qInvHlthRem")){
  $("qInvHlthRem").style.width=afterPct+"%";
  $("qInvHlthRem").className="inv-hlth-rem "+afterCls;
 }
 if($("qInvHlthUse"))$("qInvHlthUse").textContent=scObj?("Retazo "+scObj.w+"×"+scObj.h+" cm"):("Consumo pedido: "+needed+" "+uLbl);
 if($("qInvHlthAfter"))$("qInvHlthAfter").textContent=scObj?("Rollo intacto: "+item.stock+" "+uLbl):("Quedarán: "+afterStock+" "+uLbl+" ("+afterPct+"%)");
}
function calcProvGasFromKm(){
 var km=Math.max(0,+($("qProvKm")?$("qProvKm").value:0)||0);
 var kmPerL=Math.max(1,+db.settings.kmPerL||12);
 var gasPrice=Math.max(0,+db.settings.gasPrice||24.5);
 var cost=(km/kmPerL)*gasPrice;
 if($("qProvGas"))$("qProvGas").value=km>0?+cost.toFixed(2):0;
 calc();
}
function syncWizardUI(){
 var ct=machineCalcType(tech),isMirror=isMirrorMode(),isDtf=isDtfMode(),isSvcDyn=isSvcDynMode(),isFree=(ct==="free"),isPrint=(ct==="print"),isVinylMac=(ct==="vinyl"),isProv=(ct==="provider"&&!isMirror&&!isDtf);
 var isSheet=(isPrint||(isVinylMac&&vinylMatMode==="sheet"));
 var isPrintActive=(isPrint||(isVinylMac&&cricutUsePrint));
 var isRoll=(isVinylMac&&vinylMatMode==="roll");
 var isPieceLike=(ct==="piece"||isFree||(isVinylMac&&vinylMatMode==="piece"));
 var is3d=(ct==="3d");
 renderStep1Products();
 if($("cricutFlexWrap"))$("cricutFlexWrap").style.display=isVinylMac?"block":"none";
 if(isVinylMac){
  var vmp=document.querySelectorAll("#cricutMatModePills [data-vmm]");
  for(var vi=0;vi<vmp.length;vi++)vmp[vi].classList.toggle("on",vmp[vi].getAttribute("data-vmm")===vinylMatMode);
  if($("qCricutUsePrint"))$("qCricutUsePrint").checked=!!cricutUsePrint;
  var pm=getPrinterMachine();
  if($("cricutPrintSub"))$("cricutPrintSub").textContent=pm?("Conecta "+pm.name+" (hojas, tinta y equipo)"):"Suma hojas, tinta y costo de impresión";
 }
 $("blk-laser").style.display=isPieceLike?"grid":"none";
 if($("qLaserSidesWrap"))$("qLaserSidesWrap").style.display=(ct==="piece"&&!isFree&&!isVinylMac)?"block":"none";
 if($("blk-prov"))$("blk-prov").style.display=isProv?"grid":"none";
 if($("blk-service-dyn"))$("blk-service-dyn").style.display=isSvcDyn?"grid":"none";
 $("blk-epson").style.display=isSheet?"grid":"none";
 if($("epCutWrap"))$("epCutWrap").style.display=(isVinylMac&&cricutUsePrint)?"block":"none";
 if($("qEpInkWrap"))$("qEpInkWrap").style.display=isPrintActive?"block":"none";
 if($("qEpPrintMinWrap"))$("qEpPrintMinWrap").style.display=isPrintActive?"block":"none";
 $("blk-roll").style.display=isRoll?"grid":"none";
 $("blk-3d").style.display=is3d?"grid":"none";
 $("blk-mirror").style.display=isMirror?"grid":"none";
 $("blk-dtf").style.display=isDtf?"grid":"none";
 if($("accQMac")){$("accQMac").dataset.secDisabled=isProv?"1":"0";$("accQMac").style.display="";}
 if($("qFixedRow"))$("qFixedRow").style.display=isProv?"none":"flex";
 $("qInvWrap").style.display=(isMirror||isSvcDyn||isDtf||isProv||(is3d&&tdAmsMode==="multi"))?"none":"block";
 $("qQtyLbl").textContent=(isMirror||isSvcDyn)?"Eventos / cantidad":((isSheet||(isDtf&&dtfCharge==="sticker"))?"Piezas que venderás":"Cantidad (pzs)");
 if($("q3dTimeWrap"))$("q3dTimeWrap").style.display=is3d?"block":"none";
 $("qMinWrap").style.display=(isMirror||isSvcDyn||isFree||isDtf||is3d||isProv||isPrint)?"none":"block";
 if($("qMinLbl"))$("qMinLbl").textContent=isSheet?"Tiempo de corte (min por hoja)":(isRoll?"Tiempo total de corte (min)":(isVinylMac?"Tiempo de corte (min c/u)":"Tiempo uso máquina (min c/u)"));
 $("qWearWrap").style.display=(isMirror||isSvcDyn||isFree||isDtf||isProv)?"none":"block";
 $("qKwhWrap").style.display=(isMirror||isSvcDyn||isFree||isProv||(isDtf&&dtfApplyMode==="only"))?"none":"block";
 if($("qDesignWrap"))$("qDesignWrap").style.display=(isMirror||isProv)?"none":"block";
 if($("qDesignLbl"))$("qDesignLbl").textContent=is3d?"Modelado / diseño 3D (monto único $)":(ct==="piece"?"Diseño / vectorización (monto único $)":"Diseño / preparación (monto único $)");
 $("blkMacTitle").textContent=(isFree||isSvcDyn)?"Mano de obra":"Tiempo y equipo";
 $("qLabLbl").textContent=(isMirror||isSvcDyn)?"Mano de obra total (min)":(isRoll?"Depilado y transfer total (min)":(isDtf?(dtfApplyMode==="only"?"Empaque / entrega (min totales)":"Planchado / aplicación (min c/u)"):(isSheet?"Armado / empaque total (min)":"Mano de obra (min c/u)")));
 if($("qLabAssistBtn"))$("qLabAssistBtn").style.display=isMirror?"inline-flex":"none";
 if($("qDtfSheetsWrap"))$("qDtfSheetsWrap").style.display=dtfCharge==="full"?"block":"none";
 if($("qDtfFitWrap"))$("qDtfFitWrap").style.display=dtfCharge==="sticker"?"block":"none";
 if($("qMirVinylBox"))$("qMirVinylBox").style.display=$("qMirVinyl").checked?"grid":"none";
 if($("qMirLedBox"))$("qMirLedBox").style.display=$("qMirLed").checked?"grid":"none";
 if($("qEpLamBox"))$("qEpLamBox").style.display=($("qEpLam")&&$("qEpLam").checked)?"grid":"none";
 var logWrap=$("qLogTitle")?$("qLogTitle").parentElement:null;
 if(logWrap)logWrap.style.display=isProv?"none":"block";
 // Logistics labels adapt for Mirror vs DTF vs Machine
 if(isMirror){
  $("qLogTitle").textContent="Entrega y recolección del espejo";
  $("supStockT").textContent="Recogen en domicilio";$("supStockS").textContent="Sin flete ni gasolina";
  $("supProvT").textContent="Entrega y recolección a domicilio";$("supProvS").textContent="Suma tiempo de traslado y gasolina";
 }else if(isDtf){
  $("qLogTitle").textContent="Compra con proveedor DTF (siempre activo)";
  $("supStockT").textContent="Sin traslado (envío gratis)";$("supStockS").textContent="Solo si el proveedor te lo entrega sin costo";
  $("supProvT").textContent="Compra / recolección con proveedor";$("supProvS").textContent="Calcula distancia, tiempo y gasolina";
 }else{
  $("qLogTitle").textContent="Logística, proveedor y gasolina";
  $("supStockT").textContent="Tengo en stock";$("supStockS").textContent="Sin traslado de compra · $0 extra";
  $("supProvT").textContent="Comprar con proveedor";$("supProvS").textContent="Suma tiempo de traslado y gasolina";
 }
 var stT=activeStationTech||tech;
 var mObj=getMachine(stT);
 $("qTechLbl").textContent=stT==="service"?"Servicios · Espejo 1.85 m × 85 cm":(stT==="provider"?"Proveedor / Sin máquina · $0 máquina · $0 luz · $0 desgaste":(mObj?("$"+(mObj.rateMin!=null?mObj.rateMin:1.5)+"/min · "+(mObj.kw||0)+" kW · $"+(mObj.wearHr!=null?mObj.wearHr:10)+"/h"):techLabelFull()));
 if($("ws1Sub"))$("ws1Sub").textContent=machineDisplayName(stT);
 if($("qInvLabel"))$("qInvLabel").textContent="Insumos y medidas";
 if($("qDeductLbl"))$("qDeductLbl").textContent=is3d?"Descontar gramos al confirmar":(isSheet?"Descontar hojas al confirmar":(isRoll?"Descontar cm o retazo al confirmar":"Descontar de inventario al confirmar"));
}
function techLabelFull(){
 if(tech==="service")return isDtfMode()?"Impresión DTF (Proveedor)":"Servicio · Renta de Espejo 1.85×85";
 if(tech==="provider")return "Proveedor / Sin máquina";
 var ct=machineCalcType(tech),mName=machineDisplayName(tech);
 if(ct==="vinyl")return mName+" · "+(vinylMode==="epson"?"EPSON":(vinylMode==="dtf"?"DTF":"Vinil de corte"));
 if(ct==="3d")return "3D · "+mName;
 return mName;
}
function fillInvSelect(){
 var s=$("qInv");if(!s)return;
 var cur=s.value;
 var ct=machineCalcType(tech);
 var filtered=db.inv.filter(function(i){
  var tk=i.tech||"general";
  if(tk!==tech)return false;
  if(ct==="vinyl"&&vinylMode==="epson"&&i.matType==="vinyl")return false;
  if(ct==="vinyl"&&vinylMode==="roll"&&i.matType!=="vinyl"&&/hoja|epson|papel/i.test(i.name||""))return false;
  return true;
 });
 if(!filtered.length)filtered=db.inv.filter(function(i){return (i.tech||"general")===tech});
 s.innerHTML='<option value="">— Ninguno (ingreso manual) —</option>'+filtered.map(function(i){
  var h=invHealthInfo(i);
  var det="";
  if(i.matType==="filament"){
   det=i.stock+" g ["+h.pct+"%] · $"+(i.pricePerKg||Math.round(i.cost*1000))+"/kg"+(i.color?" · "+i.color:"");
  }else if(i.matType==="vinyl"){
   var scN=(Array.isArray(i.scraps)&&i.scraps.length)?(" · ♻️ "+i.scraps.length+" retazo"+(i.scraps.length>1?"s":"")):"";
   det=i.stock+" cm ["+h.pct+"%] · $"+(i.pricePerM||Math.round(i.cost*100))+"/m"+(i.color?" · "+i.color:"")+scN;
  }else{
   det=i.stock+" "+i.unit+" ["+h.pct+"%] · $"+Number(i.cost).toFixed(2)+"/"+i.unit;
  }
  return '<option value="'+i.id+'">'+esc(i.name)+' ('+esc(det)+')</option>';
 }).join("");
 if(cur&&filtered.some(function(i){return i.id===cur}))s.value=cur;
 else s.value="";
 $("qDeductWrap").style.display=s.value?"flex":"none";
}
var quoteVinylUnit="cm",activeVinylScrapId="",scrapCostMode="prop";
function setQuoteVinylUnit(u){
 var next=u==="m"?"m":"cm";
 if(next!==quoteVinylUnit){
  var v=Math.max(0,+$("qVrUsedCm").value||0);
  $("qVrUsedCm").value=next==="m"?+(v/100).toFixed(2):Math.round(v*100);
  quoteVinylUnit=next;
 }
 if($("qVrUnitCm"))$("qVrUnitCm").classList.toggle("on",quoteVinylUnit==="cm");
 if($("qVrUnitM"))$("qVrUnitM").classList.toggle("on",quoteVinylUnit==="m");
 if($("qVrUsedLbl"))$("qVrUsedLbl").textContent=quoteVinylUnit==="m"?"Largo usado en este pedido (m)":"Largo usado en este pedido (cm)";
 calc();
}
function setScrapCostMode(m){
 scrapCostMode=m==="free"?"free":"prop";
 if($("scCostProp"))$("scCostProp").classList.toggle("on",scrapCostMode==="prop");
 if($("scCostFree"))$("scCostFree").classList.toggle("on",scrapCostMode==="free");
 calc();
}
function renderQuoteVinylScraps(item){
 var wrap=$("qVrScrapsWrap"),list=$("qVrScrapsList");
 if(!wrap||!list)return;
 var scraps=(item&&Array.isArray(item.scraps))?item.scraps:[];
 if(!scraps.length){wrap.style.display="none";activeVinylScrapId="";return}
 wrap.style.display="block";
 if(activeVinylScrapId&&!scraps.some(function(s){return s.id===activeVinylScrapId}))activeVinylScrapId="";
 if($("qVrScrapClear"))$("qVrScrapClear").style.display=activeVinylScrapId?"inline-flex":"none";
 if($("qVrScrapModeWrap"))$("qVrScrapModeWrap").style.display=activeVinylScrapId?"block":"none";
 list.innerHTML=scraps.map(function(s){
  var on=activeVinylScrapId===s.id;
  return '<button type="button" class="scrap-chip'+(on?' on':'')+'" onclick="pickVinylScrap(\''+s.id+'\')">♻️ '+s.w+' × '+s.h+' cm'+(s.note?' · '+esc(s.note):'')+'</button>';
 }).join("");
}
function pickVinylScrap(scrapId){
 activeVinylScrapId=(activeVinylScrapId===scrapId)?"":scrapId;
 var id=$("qInv")?$("qInv").value:"";
 var item=db.inv.filter(function(i){return i.id===id})[0];
 renderQuoteVinylScraps(item);
 if(activeVinylScrapId&&item){
  var sc=(item.scraps||[]).filter(function(s){return s.id===activeVinylScrapId})[0];
  if(sc){
   var rw=Math.max(1,+item.vinWidth||30);
   var eqCm=+((sc.w*sc.h)/rw).toFixed(1);
   $("qVrUsedCm").value=quoteVinylUnit==="m"?+(eqCm/100).toFixed(2):eqCm;
  }
 }
 calc();
}
function clearVinylScrap(){
 activeVinylScrapId="";
 var id=$("qInv")?$("qInv").value:"";
 var item=db.inv.filter(function(i){return i.id===id})[0];
 renderQuoteVinylScraps(item);
 calc();
}
function onQuoteClientChange(silent){
 var isAnon=!$("qCli")||!$("qCli").value;
 if($("qCliTempWrap"))$("qCliTempWrap").style.display=isAnon?"block":"none";
 if(!silent)calc();
}
function getQuoteClientName(){
 var sel=$("qCli")?$("qCli").value:"";
 if(sel)return sel;
 var tmp=$("qCliTemp")?$("qCliTemp").value.trim():"";
 return tmp||"Cliente";
}
function pickInvItem(){
 var id=$("qInv").value;
 activeVinylScrapId="";
 if($("qVrInvMeta"))$("qVrInvMeta").style.display="none";
 if($("qVrScrapsWrap"))$("qVrScrapsWrap").style.display="none";
 if($("q3dInvMeta"))$("q3dInvMeta").style.display="none";
 $("qDeductWrap").style.display=id?"flex":"none";
 if(!id){$("qStockHint").classList.remove("on");calc();return}
 var item=db.inv.filter(function(i){return i.id===id})[0];
 if(!item)return;
 var ct=machineCalcType(tech);
 if(ct==="3d"){
  var kgCost=item.pricePerKg!=null?+item.pricePerKg:Math.round((+item.cost||0)*1000);
  $("q3dSpoolG").value=item.stock;
  $("q3dKgCost").value=kgCost;
  if(!$("qProd").value.trim()||$("qProd").value==="Termo acero 20 oz")$("qProd").value="Pieza 3D ("+item.name+")";
  if($("q3dInvMeta")){
   var spLbl=item.spoolType==="1000"?"Carrete 1 kg":(item.spoolType==="500"?"Carrete ½ kg":(item.spoolType==="250"?"Carrete ¼ kg":"Carrete parcial"));
   $("q3dInvMeta").style.display="flex";
   $("q3dInvMeta").innerHTML='<span style="display:inline-flex;align-items:center;gap:7px">'+(item.colorHex?'<span class="swatch-dot" style="background:'+esc(item.colorHex)+'"></span>':'')+'<b>'+esc(item.name)+'</b>'+(item.filMat?' · '+esc(item.filMat):'')+(item.color?' ('+esc(item.color)+')':'')+'</span><span>'+spLbl+' · <b>$'+(kgCost/1000).toFixed(3)+'/g</b></span>';
  }
 }else if(ct==="vinyl"&&vinylMode==="epson"){
  $("qProd").value=item.name;
  if(item.sheetSize&&$("qEpSize"))$("qEpSize").value=item.sheetSize;
  if(item.sheetType&&$("qEpType"))$("qEpType").value=item.sheetType;
  if(item.packQty&&$("qEpPackQty"))$("qEpPackQty").value=item.packQty;
  if(item.packPrice!=null&&$("qEpPackPrice"))$("qEpPackPrice").value=item.packPrice;
  else $("qEpPackPrice").value=Math.round((+item.cost||0)*(+$("qEpPackQty").value||20));
  calcEpsonFitFromSize();
  return;
 }else if(ct==="vinyl"&&vinylMode==="roll"){
  var isCm=(item.unit==="cm"||item.matType==="vinyl");
  var totalCm=isCm?Math.max(10,+item.stock||100):Math.max(10,(+item.stock||1)*100);
  var perM=item.pricePerM!=null?+item.pricePerM:(isCm?(+item.cost||0)*100:(+item.cost||0));
  var rollCost=+((perM/100)*totalCm).toFixed(2);
  $("qVrTotalCm").value=totalCm;
  $("qVrCost").value=rollCost;
  if($("qVrInvMeta")){
   $("qVrInvMeta").style.display="flex";
   $("qVrInvMeta").innerHTML='<span style="display:inline-flex;align-items:center;gap:7px">'+(item.colorHex?'<span class="swatch-dot" style="background:'+esc(item.colorHex)+'"></span>':'')+'<b>'+esc(item.name)+'</b>'+(item.color?' · '+esc(item.color):'')+(item.vinWidth?' · '+item.vinWidth+' cm ancho':'')+'</span><span>Disponible: <b>'+totalCm+' cm ('+(totalCm/100).toFixed(2)+' m)</b> · $'+(perM/100).toFixed(2)+'/cm</span>';
  }
  renderQuoteVinylScraps(item);
 }else{
  $("qProd").value=item.name;$("qMat").value=item.cost;
 }
 calc();
}
function setVinylMode(m){
 vinylMode=(m==="roll"||m==="dtf")?m:"epson";
 $("vmEpson").classList.toggle("on",vinylMode==="epson");
 $("vmRoll").classList.toggle("on",vinylMode==="roll");
 $("vmDtf").classList.toggle("on",vinylMode==="dtf");
 var sv=db.services||seed.services;
 if(vinylMode==="epson"){
  $("qProd").value="Stickers impresos EPSON";
  $("qQty").value=12;$("qMin").value=4;$("qLab").value=8;
  setSupply("stock");
  calcEpsonFitFromSize();
 }else if(vinylMode==="roll"){
  $("qProd").value="Vinil de corte personalizado";
  $("qQty").value=10;$("qMin").value=6;$("qLab").value=12;
  setSupply("stock");
 }else{
  fillDtfSelect();
  $("qProd").value="Impresión DTF personalizada";
  $("qQty").value=10;$("qLab").value=3;
  $("qTripMin").value=sv.dtfMin||40;
  $("qDistKm").value=sv.dtfKm||16;
  calcGasFromKm(true);
  setSupply("provider",true);
 }
 syncWizardUI();fillInvSelect();calc();
}
function setServiceType(s){
 serviceType="mirror";
 var sv=db.services||seed.services;
 $("qProd").value="Renta de espejo 1.85m × 85cm";
 $("qQty").value=1;$("qMirDays").value=1;
 $("qMirBase").value=sv.mirrorBase||450;
 $("qMirVinylCost").value=sv.mirrorVinyl||140;
 $("qMirLedCost").value=sv.mirrorLed||160;
 $("qLab").value=30;
 setSupply("stock");
 syncWizardUI();calc();
}
function setDtfCharge(m){
 dtfCharge=m==="sticker"?"sticker":"full";
 $("dtfFull").classList.toggle("on",dtfCharge==="full");
 $("dtfSticker").classList.toggle("on",dtfCharge==="sticker");
 syncWizardUI();calc();
}
function fillDtfSelect(){
 var s=$("qDtfType");if(!s)return;
 var sheets=(db.services&&db.services.dtfSheets)||seed.services.dtfSheets;
 var cur=s.value;
 s.innerHTML=sheets.map(function(sh){
  return '<option value="'+sh.id+'">'+esc(sh.name)+' ($'+sh.price+')</option>';
 }).join("")+'<option value="custom">Formato personalizado</option>';
 if(cur&&sheets.some(function(sh){return sh.id===cur}))s.value=cur;
 else if(sheets[0]){s.value=sheets[0].id;$("qDtfProvPrice").value=sheets[0].price;$("qDtfFit").value=sheets[0].fit||12}
}
function pickDtfType(){
 var id=$("qDtfType").value;
 var sheets=(db.services&&db.services.dtfSheets)||[];
 var sh=sheets.filter(function(x){return x.id===id})[0];
 if(sh){$("qDtfProvPrice").value=sh.price;$("qDtfFit").value=sh.fit||12}
 calc();
}
function setSupply(mode,keepVals){
 supplyMode=mode==="provider"?"provider":"stock";
 if($("supStock"))$("supStock").classList.toggle("on",supplyMode==="stock");
 if($("supProv"))$("supProv").classList.toggle("on",supplyMode==="provider");
 if($("qLogBox"))$("qLogBox").style.display=supplyMode==="provider"?"block":"none";
 if(!keepVals){
  var sv=db.services||seed.services;
  if(supplyMode==="stock"){
   $("qTripMin").value=0;$("qDistKm").value=0;$("qGas").value=0;
  }else{
   var defMin=isDtfMode()?(sv.dtfMin||40):35;
   var defKm=isDtfMode()?(sv.dtfKm||16):(isMirrorMode()?(sv.mirrorKm||14):12);
   if(+$("qTripMin").value===0)$("qTripMin").value=defMin;
   if(+$("qDistKm").value===0){$("qDistKm").value=defKm;calcGasFromKm(true)}
  }
 }
 calc();
}
function calcGasFromKm(silent){
 var km=Math.max(0,+$("qDistKm").value||0);
 var kmPerL=Math.max(1,+db.settings.kmPerL||12);
 var gasPrice=Math.max(0,+db.settings.gasPrice||24.5);
 var cost=(km/kmPerL)*gasPrice;
 $("qGas").value=km>0?+cost.toFixed(2):0;
 if(!silent)calc();
}
function techWearHr(t){
 var tk=t||tech;
 var m=(db.machines||[]).filter(function(x){return x.tech===tk})[0];
 if(m)return machineDepHr(m);
 return tk==="laser"?12:(tk==="vinyl"?8:15);
}
function setTech(t,btn,keepWear){
 tech=t;var b=document.querySelectorAll("[data-t]");for(var i=0;i<b.length;i++)b[i].classList.remove("on");
 if(btn)btn.classList.add("on");
 else{var m=document.querySelector('[data-t="'+t+'"]');if(m)m.classList.add("on")}
 if(!keepWear&&$("qWearHr")&&t!=="service"){$("qWearHr").value=techWearHr(t);delete $("qWearHr").dataset.edited}
 var ct=machineCalcType(t);
 if(ct==="3d"){
  var sp=db.inv.filter(function(i){return i.tech===t||machineCalcType(i.tech)==="3d"})[0];
  if(sp){$("q3dSpoolG").value=sp.stock;$("q3dKgCost").value=Math.round((+sp.cost||0)*1000)}
  if($("qProd").value==="Termo acero 20 oz")$("qProd").value="Pieza 3D personalizada";
 }else if(ct==="vinyl"&&$("qProd").value==="Termo acero 20 oz"){
  $("qProd").value=vinylMode==="epson"?"Stickers impresos EPSON":"Vinil de corte personalizado";
 }else if(t==="service"){
  if(serviceType==="dyn"){syncWizardUI();fillInvSelect();calc();return;}
  setServiceType(serviceType);return;
 }
 syncWizardUI();fillInvSelect();calc();
}
function techRate(){
 if(isMirrorMode()||isDtfMode()||tech==="provider")return 0;
 var m=getMachine(tech);
 if(m&&m.rateMin!=null)return +m.rateMin;
 return tech==="laser"?db.settings.laser:(tech==="vinyl"?db.settings.vinyl:db.settings.td);
}
function techKw(){
 if(isMirrorMode()||tech==="provider")return 0;
 if(isDtfMode())return 1.2;
 var m=getMachine(tech);
 if(m&&m.kw!=null)return +m.kw;
 return tech==="laser"?0.08:(tech==="vinyl"?0.05:0.35);
}
function getQuoteDefaults(){
 return Object.assign(defaultQuoteDefaults(),(db.settings&&db.settings.quoteDefaults)||{});
}
function applyQuoteCostDefaults(includeCore){
 var qd=getQuoteDefaults(),sv=db.services||seed.services;
 if($("qEpType"))$("qEpType").value=qd.epType;
 if($("qEpSize"))$("qEpSize").value=qd.epSize;
 if($("qEpPackPrice"))$("qEpPackPrice").value=qd.epPackPrice;
 if($("qEpPackQty"))$("qEpPackQty").value=qd.epPackQty;
 if($("qEpInk"))$("qEpInk").value=qd.epInk;
 if($("qEpPrintMin"))$("qEpPrintMin").value=(qd.epPrintMin!=null?qd.epPrintMin:2.5);
 if($("qVrCost"))$("qVrCost").value=qd.vrCost;
 if($("qVrTotalCm"))$("qVrTotalCm").value=qd.vrTotalCm;
 if($("qVrExtra"))$("qVrExtra").value=qd.vrExtra;
 if($("q3dKgCost"))$("q3dKgCost").value=qd.tdKgCost;
 if($("q3dWaste"))$("q3dWaste").value=qd.tdWaste;
 if($("q3dExtra"))$("q3dExtra").value=qd.tdExtra;
 if($("qMirBase"))$("qMirBase").value=sv.mirrorBase!=null?sv.mirrorBase:450;
 if($("qMirVinylCost"))$("qMirVinylCost").value=sv.mirrorVinyl!=null?sv.mirrorVinyl:140;
 if($("qMirLedCost"))$("qMirLedCost").value=sv.mirrorLed!=null?sv.mirrorLed:160;
 if(includeCore){
  if($("qMar"))$("qMar").value=qd.mar;
  if($("qMarRng"))$("qMarRng").value=qd.mar;
  if($("qDepPct"))$("qDepPct").value=qd.dep;
  if($("qMin"))$("qMin").value=qd.min;
  if($("qLab"))$("qLab").value=qd.lab;
  if($("qCon"))$("qCon").value=qd.con;
 }
}
function syncQuoteDefaults(){
 if($("qKwh")&&!$("qKwh").dataset.edited)$("qKwh").value=db.settings.kwh;
 if($("qWearHr")&&!$("qWearHr").dataset.edited&&tech!=="service")$("qWearHr").value=techWearHr();
 if($("qGasHint"))$("qGasHint").textContent="Tarifa actual: $"+Number(db.settings.gasPrice||24.5).toFixed(2)+"/L · "+(db.settings.kmPerL||12)+" km/L";
}
function calc(){
 var qty=Math.max(0,+$("qQty").value||0);
 var min=Math.max(0,+$("qMin").value||0),lab=Math.max(0,+$("qLab").value||0);
 var wearHr=Math.max(0,$("qWearHr")?+$("qWearHr").value:techWearHr());
 var kwhPrice=Math.max(0,$("qKwh")?+$("qKwh").value:(+db.settings.kwh||0));
 var tripMin=Math.max(0,$("qTripMin")?+$("qTripMin").value:0);
 var distKm=Math.max(0,$("qDistKm")?+$("qDistKm").value:0);
 var gas=Math.max(0,$("qGas")?+$("qGas").value:0);
 var mar=Math.min(89,Math.max(0,+$("qMar").value||0));
 var depPct=Math.min(100,Math.max(0,+$("qDepPct").value||0));
 var isMirror=isMirrorMode();
 var isDtf=isDtfMode();
 var designFee=(!isMirror&&$("qDesignFee"))?Math.max(0,+$("qDesignFee").value||0):0;
 if($("qMirVinylBox"))$("qMirVinylBox").style.display=$("qMirVinyl").checked?"grid":"none";
 if($("qMirLedBox"))$("qMirLedBox").style.display=$("qMirLed").checked?"grid":"none";
 if($("qEpLamBox"))$("qEpLamBox").style.display=($("qEpLam")&&$("qEpLam").checked)?"grid":"none";

 var materials=0,gramsUsed=0,remainingG=0,sheetsPrinted=0,vinylUsedCm=0,usedScrapId="",usedScrapObj=null,summaryNote="",ct=machineCalcType(tech);
 var isSvcDyn=isSvcDynMode(),isFree=(ct==="free"),isPrint=(ct==="print"),isVinylMac=(ct==="vinyl");
 var isProv=(ct==="provider"&&!isMirror&&!isDtf);
 var isEpson=(isPrint||(isVinylMac&&vinylMatMode==="sheet"));
 var isPrintActive=(isPrint||(isVinylMac&&cricutUsePrint));
 var isRoll=(isVinylMac&&vinylMatMode==="roll");
 var isPieceLike=(ct==="piece"||isFree||(isVinylMac&&vinylMatMode==="piece"));
 var is3d=(ct==="3d");
 if(isProv){
  var pCost=Math.max(0,+($("qProvCost")?$("qProvCost").value:0)||0);
  var pGas=Math.max(0,+($("qProvGas")?$("qProvGas").value:0)||0);
  distKm=Math.max(0,+($("qProvKm")?$("qProvKm").value:0)||0);
  gas=pGas;
  tripMin=0;
  designFee=0;
  materials=pCost*qty;
  if($("qProvGasHint"))$("qProvGasHint").textContent="Tarifa: $"+Number(db.settings.gasPrice||24.5).toFixed(2)+"/L · "+(db.settings.kmPerL||12)+" km/L"+(distKm>0?" ("+distKm+" km)":"");
  summaryNote="";
 }else if(isSvcDyn){
  var sBase=Math.max(0,+($("qSvcBaseCost")?$("qSvcBaseCost").value:0)||0);
  var pickedEx=svcDynExtras.filter(function(ex){return ex.checked});
  var exSum=pickedEx.reduce(function(a,ex){return a+(+ex.price||0)},0);
  materials=(sBase+exSum)*qty;
  var exNames=pickedEx.map(function(ex){return String(ex.name||"").trim()}).filter(Boolean);
  if(exNames.length)summaryNote="Incluye: "+exNames.join(", ");
 }else if(isPieceLike){
  var mat=Math.max(0,+$("qMat").value||0),con=Math.max(0,+$("qCon").value||0);
  materials=(mat+con)*qty;
  if(ct==="piece"&&!isVinylMac&&laserSides===2)summaryNote="Grabado a 2 caras (frente y reverso)";
 }else if(isEpson){
  var pp=Math.max(0,+$("qEpPackPrice").value||0),pq=Math.max(1,+$("qEpPackQty").value||1);
  var fitEp=Math.max(1,+$("qEpFit").value||1),ink=isPrintActive?Math.max(0,+$("qEpInk").value||0):0;
  var useLam=$("qEpLam")&&$("qEpLam").checked;
  var lamCost=useLam?Math.max(0,+$("qEpLamCost").value||0):0;
  var lamType=useLam&&$("qEpLamType")?$("qEpLamType").value:"";
  var perSheet=pp/pq,sheetTotal=perSheet+ink+lamCost,perSticker=sheetTotal/fitEp;
  sheetsPrinted=Math.ceil(qty/fitEp);
  var surplus=(sheetsPrinted*fitEp)-qty;
  var cutLbl=(isVinylMac&&cricutUsePrint)?(epsonCutMode==="hand"?" · Corte a pulso":(epsonCutMode==="die"?" · Die-cut":" · Kiss-cut")):"";
  var szLbl=($("qEpW")&&$("qEpH")&&+$("qEpW").value>0&&+$("qEpH").value>0)?($("qEpW").value+"×"+$("qEpH").value+" cm · "):"";
  var inkTag=isPrintActive?"+tinta":"";
  if(epsonCharge==="full"){
   materials=sheetsPrinted*sheetTotal;
   $("qEpInfo").innerHTML='<span><b>'+esc($("qEpType").value)+'</b> · '+szLbl+sheetsPrinted+' hoja'+(sheetsPrinted>1?'s':'')+(useLam?' · Lam. '+esc(lamType):'')+cutLbl+'</span>'+
   '<span>Hoja'+inkTag+(useLam?'+lam':'')+': <b>$'+sheetTotal.toFixed(2)+'</b> · Total: <b>$'+materials.toFixed(2)+'</b></span>';
   summaryNote=$("qEpType").value+" · "+szLbl+(useLam?"Laminado "+lamType+" · ":"")+"("+sheetsPrinted+" hoja"+(sheetsPrinted>1?"s":"")+")"+cutLbl;
  }else{
   materials=qty*perSticker;
   $("qEpInfo").innerHTML='<span><b>$'+perSticker.toFixed(2)+'/pz</b> ('+fitEp+'/hoja'+(useLam?' · Lam. '+esc(lamType):'')+cutLbl+')</span>'+
   '<span>'+(surplus>0?'<b style="color:var(--g)">+'+surplus+' pzs a stock</b>':'Hoja exacta')+'</span>';
   summaryNote=$("qEpType").value+" · "+szLbl+qty+" pz"+(useLam?" · Laminado "+lamType:"")+cutLbl;
  }
 }else if(isRoll){
  var vc=Math.max(0,+$("qVrCost").value||0),vt=Math.max(1,+$("qVrTotalCm").value||1);
  var rawUsed=Math.max(0,+$("qVrUsedCm").value||0),ve=Math.max(0,+$("qVrExtra").value||0);
  var layers=Math.max(1,$("qVrLayers")?+$("qVrLayers").value:1);
  var vu=quoteVinylUnit==="m"?+(rawUsed*100).toFixed(1):rawUsed;
  vinylUsedCm=vu;
  var perCm=vc/vt;
  var selInvId=$("qInv")?$("qInv").value:"";
  var selInv=selInvId?db.inv.filter(function(i){return i.id===selInvId})[0]:null;
  var scObj=(activeVinylScrapId&&selInv&&Array.isArray(selInv.scraps))?selInv.scraps.filter(function(s){return s.id===activeVinylScrapId})[0]:null;
  if(scObj){
   usedScrapId=scObj.id;usedScrapObj=scObj;
   var rw=Math.max(1,+selInv.vinWidth||30);
   var propCost=(scObj.w*scObj.h)*(perCm/rw);
   var matPart=scrapCostMode==="free"?0:propCost;
   materials=matPart+ve;
   $("qVrInfo").innerHTML='<span>Retazo <b>'+scObj.w+' × '+scObj.h+' cm</b> ('+(scrapCostMode==="free"?'$0 material reciclado':'proporcional $'+propCost.toFixed(2))+')</span><span>Total material + transfer: <b>$'+materials.toFixed(2)+'</b></span>';
   summaryNote="Vinil retazo reciclado ("+scObj.w+"×"+scObj.h+" cm"+(selInv.color?" · "+selInv.color:"")+")";
  }else{
   materials=(perCm*vu)+ve;
   $("qVrInfo").innerHTML='<span>Costo vinil: <b>$'+perCm.toFixed(2)+'/cm</b> ($'+(perCm*100).toFixed(2)+'/m)'+(layers>1?' · '+layers+' capas':'')+'</span><span>Usado ('+vu+' cm / '+(vu/100).toFixed(2)+' m + transfer): <b>$'+materials.toFixed(2)+'</b></span>';
   summaryNote="Vinil de corte ("+vu+" cm"+(layers>1?" · "+layers+" capas":"")+(selInv&&selInv.color?" · "+selInv.color:"")+")";
  }
 }else if(is3d){
  var ex3d=Math.max(0,+$("q3dExtra").value||0);
  var kgC=Math.max(0,+$("q3dKgCost").value||0);
  var box3d=$("q3dInfo");
  if(tdAmsMode==="multi"){
   var fils=get3dFilaments(),totG=0,filCostM=0,shortNames=[];
   amsSlots.forEach(function(sl){
    var g=Math.max(0,+sl.grams||0);
    var it=sl.invId?fils.filter(function(f){return f.id===sl.invId})[0]:null;
    var kp=it?(it.pricePerKg!=null?+it.pricePerKg:Math.round((+it.cost||0)*1000)):kgC;
    totG+=g;
    filCostM+=(g/1000)*kp;
    if(it&&it.stock<g)shortNames.push(it.color||it.name);
   });
   gramsUsed=+totG.toFixed(1);
   remainingG=shortNames.length?-1:1;
   materials=filCostM+(ex3d*qty);
   box3d.classList.toggle("bad",shortNames.length>0);
   box3d.innerHTML='<span>AMS ('+amsSlots.length+' colores): <b>'+gramsUsed+' g totales</b> ($'+filCostM.toFixed(2)+')'+(tdRiskPct>0?' · +'+tdRiskPct+'% riesgo':'')+'</span><span>'+(shortNames.length?'<b>Falta stock en: '+esc(shortNames.join(", "))+'</b>':'Todas las bobinas con stock ✓')+'</span>';
   summaryNote="Impresión 3D multicolor ("+amsSlots.length+" colores · "+gramsUsed+" g)";
  }else{
   var spG=Math.max(0,+$("q3dSpoolG").value||0);
   var gPc=Math.max(0,+$("q3dGrams").value||0),wst=Math.max(0,+$("q3dWaste").value||0);
   gramsUsed=+((gPc*qty)+wst).toFixed(1);
   remainingG=+(spG-gramsUsed).toFixed(1);
   var filCost=(gramsUsed/1000)*kgC;
   materials=filCost+(ex3d*qty);
   box3d.classList.toggle("bad",remainingG<0);
   box3d.innerHTML='<span>Usarás <b>'+gramsUsed+' g</b> ($'+filCost.toFixed(2)+')'+(tdRiskPct>0?' · +'+tdRiskPct+'% riesgo':'')+'</span><span>'+(remainingG<0?'<b>Faltan '+Math.abs(remainingG)+' g en bobina</b>':'Quedarán <b>'+remainingG+' g</b> en bobina')+'</span>';
   summaryNote="Impresión 3D · "+gramsUsed+" g";
  }
 }else if(isMirror){
  var mDays=Math.max(1,+$("qMirDays").value||1),mBase=Math.max(0,+$("qMirBase").value||0);
  var useV=$("qMirVinyl").checked,vCost=useV?Math.max(0,+$("qMirVinylCost").value||0):0;
  var useL=$("qMirLed").checked,lCost=useL?Math.max(0,+$("qMirLedCost").value||0):0;
  materials=(mDays*mBase)+vCost+lCost;
  var extras=[];
  if(useV)extras.push("Personalizado con vinil"+($("qMirVinylText").value.trim()?' ("'+$("qMirVinylText").value.trim()+'")':""));
  if(useL)extras.push("Luz LED incluida");
  summaryNote="Espejo 1.85m × 85cm ("+mDays+" evento"+(mDays>1?"s":"")+")"+(extras.length?" · "+extras.join(" + "):"");
 }else if(isDtf){
  var provP=Math.max(0,+$("qDtfProvPrice").value||0);
  var garm=Math.max(0,+$("qDtfGarment").value||0);
  var dtfMat=0;
  var apLbl=dtfApplyMode==="only"?"Solo transfer":"Con planchado";
  if(dtfCharge==="full"){
   var dSh=Math.max(0.5,+$("qDtfSheets").value||1);
   dtfMat=dSh*provP;
   $("qDtfInfo").innerHTML='<span>Cobro: <b>Espacio completo</b> ('+dSh+' formato/s · '+apLbl+')</span><span>Proveedor DTF: <b>'+mx(dtfMat)+'</b></span>';
   summaryNote="DTF espacio completo ("+dSh+"× formato · "+apLbl+")";
  }else{
   var fit=Math.max(1,+$("qDtfFit").value||1);
   var perSt=provP/fit;
   dtfMat=perSt*qty;
   $("qDtfInfo").innerHTML='<span>Cobro: <b>Solo sticker</b> ($'+perSt.toFixed(2)+' c/u · '+apLbl+')</span><span>Costo DTF ('+qty+' pzs): <b>$'+dtfMat.toFixed(2)+'</b></span>';
   summaryNote="DTF por sticker ("+qty+" pzs · "+apLbl+")";
  }
  materials=dtfMat+(garm*qty);
 }

 var totalMacMins=0,epMacCost=0,epWearCost=0,epElecCost=0,epPrintHrs=0;
 var qdCur=getQuoteDefaults();
 if(isMirror||isSvcDyn||isFree||isProv)totalMacMins=0;
 else if(isDtf)totalMacMins=dtfApplyMode==="apply"?(lab*qty):0;
 else if(is3d){
  var h3d=Math.max(0,$("q3dHrs")?+$("q3dHrs").value:0);
  var m3d=Math.max(0,$("q3dMins")?+$("q3dMins").value:0);
  var plateM=(h3d*60)+m3d;
  totalMacMins=tdTimeMode==="piece"?(plateM*qty):plateM;
 }else if(isEpson){
  var shN=Math.max(1,sheetsPrinted);
  if(isPrintActive){
   var pm=isPrint?getMachine(tech):getPrinterMachine();
   var epMinPerSh=Math.max(0,$("qEpPrintMin")?(+$("qEpPrintMin").value||0):(qdCur.epPrintMin!=null?+qdCur.epPrintMin:2.5));
   var epTotMin=epMinPerSh*shN;
   epPrintHrs=epTotMin/60;
   var pRate=(pm&&pm.rateMin!=null)?+pm.rateMin:(qdCur.epRateMin!=null?+qdCur.epRateMin:0.8);
   var pWear=(pm)?machineDepHr(pm):(qdCur.epWearHr!=null?+qdCur.epWearHr:6);
   var pKw=(pm&&pm.kw!=null)?+pm.kw:(qdCur.epKw!=null?+qdCur.epKw:0.03);
   epMacCost=epTotMin*pRate;
   epWearCost=epPrintHrs*pWear;
   epElecCost=epPrintHrs*pKw*kwhPrice;
  }
  totalMacMins=(isPrint||((isVinylMac&&cricutUsePrint)&&epsonCutMode==="hand"))?0:(min*shN);
 }else if(isRoll){
  totalMacMins=min;
 }else{
  totalMacMins=min*qty*laserSides;
 }
 var hours=totalMacMins/60;
 var kw=(isDtf&&dtfApplyMode==="apply")?0.8:techKw();
 var machine=(isMirror||isSvcDyn||isFree||isDtf||isProv)?0:((totalMacMins*techRate())+epMacCost);
 var wear=(isMirror||isSvcDyn||isFree||isDtf||isProv)?0:((hours*wearHr)+epWearCost);
 var elec=(isMirror||isSvcDyn||isFree||isProv||(isDtf&&dtfApplyMode==="only"))?0:((hours*kw*kwhPrice)+epElecCost);
 var laborTotalMin=(isMirror||isSvcDyn||isRoll||isEpson||(isDtf&&dtfApplyMode==="only"))?lab:(lab*qty);
 var labor=isProv?0:(((laborTotalMin/60)*(+db.settings.labor||0))+designFee);
 var risk3d=(is3d&&tdRiskPct>0)?((materials+machine+wear+elec)*(tdRiskPct/100)):0;
 var trip=isProv?0:((tripMin/60)*(+db.settings.labor||0));
 // Procesos o máquinas adicionales (combinables)
 var extraProcCost=0,extraProcHours=0;
 if(qty>0&&Array.isArray(extraProcs)&&extraProcs.length){
  extraProcs.forEach(function(ep){
   if(ep.kind==="machine"){
    var em=getMachine(ep.tech);
    if(!em)return;
    var mins=(+ep.mins||0)*(ep.mode==="batch"?1:qty);
    var hrs=mins/60;
    extraProcHours+=hrs;
    extraProcCost+=(mins*(+em.rateMin||0))+(hrs*machineDepHr(em))+(hrs*(+em.kw||0)*kwhPrice);
   }else{
    extraProcCost+=(+ep.cost||0)*(ep.mode==="batch"?1:qty);
   }
  });
 }
 hours+=extraProcHours;
 if($("accQExtraVal"))$("accQExtraVal").textContent=extraProcs.length?(extraProcs.length+" proc. · "+mx(extraProcCost)):"$0";
 if($("oExtraProc"))$("oExtraProc").textContent=mx(extraProcCost);
 // Ajustes dinámicos del Apartado Maestro
 var wastePct=Math.max(0,Math.min(100,+($("qWastePct")?$("qWastePct").value:0)||0));
 var packCost=Math.max(0,+($("qPackCost")?$("qPackCost").value:0)||0);
 var useFixed=(!isProv&&$("qUseFixed")&&$("qUseFixed").checked);
 var fixedHr=maestroFixedRateHr();
 var fixedHoursTotal=hours+(laborTotalMin/60);
 var fixedCost=(useFixed&&qty>0)?(fixedHr*fixedHoursTotal):0;
 var wasteAmt=(qty>0&&wastePct>0)?(materials*(wastePct/100)):0;
 var effPack=(qty>0)?packCost:0;
 var cost=(qty>0)?(materials+wasteAmt+effPack+machine+wear+elec+labor+extraProcCost+fixedCost+risk3d+trip+gas):0;
 var baseTotal=(qty>0)?(cost/Math.max(0.05,(1-mar/100))):0;
 var urgOn=!!($("qUseUrg")&&$("qUseUrg").checked);
 var urgPct=urgOn?Math.max(0,+($("qUrgPct")?$("qUrgPct").value:0)||0):0;
 var discPct=Math.max(0,Math.min(90,+($("qDiscPct")?$("qDiscPct").value:0)||0));
 var afterUrg=baseTotal*(1+(urgPct/100));
 var afterDisc=afterUrg*(1-(discPct/100));
 var adjAmt=afterDisc-baseTotal;
 var taxOn=!!($("qUseTax")&&$("qUseTax").checked);
 var taxPct=taxOn?Math.max(0,+($("qTaxPct")?$("qTaxPct").value:0)||0):0;
 var taxAmt=afterDisc*(taxPct/100);
 var subWithTax=afterDisc+taxAmt;
 var termOn=!!($("qUseTerm")&&$("qUseTerm").checked);
 var termPct=termOn?Math.max(0,Math.min(30,+($("qTermPct")?$("qTermPct").value:0)||0)):0;
 var total=(termPct>0&&termPct<99)?(subWithTax/(1-(termPct/100))):subWithTax;
 var termAmt=total-subWithTax;
 var profit=total-cost-taxAmt-termAmt;
 var unit=(qty>0)?(total/qty):0;
 var dep=total*(depPct/100),bal=total-dep;
 if(designFee>0&&!isProv)summaryNote=(summaryNote?summaryNote+" · ":"")+"Incluye diseño "+mx(designFee);
 if($("qFixedHint"))$("qFixedHint").textContent="$"+fixedHr.toFixed(2)+"/h × "+fixedHoursTotal.toFixed(2)+" h = "+mx(fixedCost);
 var finFlags=[];
 if(effPack>0)finFlags.push("Emp "+mx(effPack));
 if(wastePct>0)finFlags.push("Merma "+wastePct+"%");
 if(urgOn)finFlags.push("+"+urgPct+"% urg.");
 if(discPct>0)finFlags.push("-"+discPct+"%");
 if(taxOn)finFlags.push("SAT "+taxPct+"%");
 if(termOn)finFlags.push("Term "+termPct+"%");
 if($("accQFinVal"))$("accQFinVal").textContent=finFlags.length?finFlags.join(" · "):"Estándar";

 lastCalc={cost:cost,total:total,profit:profit,unit:unit,dep:dep,bal:bal,hours:hours,qty:qty,depPct:depPct,
  mat:materials,mac:machine,wear:wear,elec:elec,lab:labor,trip:trip,gas:gas,waste:wasteAmt,pack:effPack,fixed:fixedCost,adj:adjAmt,tax:taxAmt,term:termAmt,tripMin:tripMin,distKm:distKm,wearHr:wearHr,kwhPrice:kwhPrice,gramsUsed:gramsUsed,remainingG:remainingG,sheetsPrinted:sheetsPrinted,vinylUsedCm:vinylUsedCm,usedScrapId:usedScrapId,summaryNote:summaryNote};

 $("oMat").textContent=mx(materials+risk3d);
 if($("oWaste"))$("oWaste").textContent=mx(wasteAmt);
 if($("oPack"))$("oPack").textContent=mx(effPack);
 $("oMac").textContent=mx(machine);
 $("oWear").textContent="$"+wear.toFixed(2);
 $("oKwhInfo").textContent=kw+" kW · $"+kwhPrice.toFixed(2);
 $("oElec").textContent="$"+elec.toFixed(2);$("oLab").textContent=mx(labor);
 if($("oFixed"))$("oFixed").textContent=mx(fixedCost);
 $("oTrip").textContent=mx(trip);$("oGas").textContent="$"+gas.toFixed(2);
 $("oCost").textContent=mx(cost);$("oTot").textContent=mx(total);
 if($("oAdj"))$("oAdj").textContent=(adjAmt>=0?"+":"")+mx(adjAmt);
 if($("oTax"))$("oTax").textContent=mx(taxAmt);
 if($("oTerm"))$("oTerm").textContent=mx(termAmt);
 $("oProf").textContent=mx(profit);$("oUni").textContent=mx(unit);
 $("oDep").textContent=mx(dep);$("oDepLbl").textContent=depPct+"%";
 $("oBal").textContent=mx(bal);
 $("oHrs").textContent=(hours>0?hours.toFixed(1):"0.0")+" h"+(tripMin>0?" +"+tripMin+"m":"");
 var safePubNote=publicSummaryNote({color:selectedColor,summaryNote:summaryNote});
 if($("oExtraNote"))$("oExtraNote").innerHTML=safePubNote?'<div class="note">'+esc(safePubNote)+'</div>':"";
 if($("accQEssVal"))$("accQEssVal").textContent=qty+" "+(isMirror?"ev.":"pz")+" · "+mar+"%";
 if($("qEssUnit"))$("qEssUnit").textContent=mx(unit);
 if($("qEssCost"))$("qEssCost").textContent=mx(cost);
 if($("qEssProf"))$("qEssProf").textContent=mx(profit);
 if($("accQMatVal"))$("accQMatVal").textContent=mx(materials+risk3d+wasteAmt);
 if($("accQMacVal"))$("accQMacVal").textContent=mx(machine+wear+elec+labor);
 if($("qBarTot"))$("qBarTot").textContent=mx(total);
 if($("qDockTot"))$("qDockTot").textContent=mx(total);
 if($("qBarProf"))$("qBarProf").textContent="+"+mx(profit)+" gan.";
 if($("qMarRng"))$("qMarRng").value=Math.min(80,Math.max(10,mar));

 // Smart inventory stock hint + live health monitor bar
 var invId=$("qInv")?$("qInv").value:"";
 var hint=$("qStockHint");
 var itemInv=invId?db.inv.filter(function(i){return i.id===invId})[0]:null;
 var neededInv=is3d?gramsUsed:(isEpson&&sheetsPrinted>0?sheetsPrinted:(isRoll?(itemInv&&itemInv.unit==="m"?+(vinylUsedCm/100).toFixed(2):vinylUsedCm):qty));
 renderQuoteInvHealth(itemInv,neededInv,usedScrapObj);
 if(itemInv&&hint&&!usedScrapId){
  if(itemInv.stock<neededInv&&supplyMode==="stock"){
   $("qStockHintTxt").textContent="Stock actual: "+itemInv.stock+" "+itemInv.unit+" (necesitas "+neededInv+" "+itemInv.unit+").";
   hint.classList.add("on");
  }else hint.classList.remove("on");
 }else if(hint)hint.classList.remove("on");
 if($("qGasHint"))$("qGasHint").textContent="Tarifa: $"+Number(db.settings.gasPrice||24.5).toFixed(2)+"/L · "+(db.settings.kmPerL||12)+" km/L"+(distKm>0?" ("+distKm+" km)":"");

 var cli=getQuoteClientName();
 var due=$("qDue").value;
 var supTxt=isMirrorMode()?(supplyMode==="provider"?("Entrega +"+mx(trip+gas)):"Recogen en domicilio"):(supplyMode==="provider"?("Proveedor +"+mx(trip+gas)):"En stock");
 if($("accQCliVal"))$("accQCliVal").textContent=cli+" · "+supTxt;
 if($("qLogBox"))$("qLogBox").style.display=supplyMode==="provider"?"block":"none";
 if($("oCliSub"))$("oCliSub").textContent=cli+(due?" · Entrega "+parseLocalDate(due).toLocaleDateString("es-MX",{day:"2-digit",month:"short"}):" · Mensaje listo automático");
 var prodLine=$("qProd").value+(selectedColor?" (Color: "+selectedColor+")":"")+(isMirror&&summaryNote?"\nDetalle: "+summaryNote:"");
 lastQuoteMsg="Hola "+cli+", gracias por tu interés.\n\nCotización: "+prodLine+
 "\nCantidad: "+qty+(isMirror?" evento(s)":" pz")+"\nPrecio unitario: "+mx(unit)+"\nTotal: "+mx(total)+
 (depPct>0?"\nAnticipo para iniciar ("+depPct+"%): "+mx(dep)+"\nSaldo contra entrega: "+mx(bal):"")+
 (due?"\nFecha de entrega tentativa: "+parseLocalDate(due).toLocaleDateString("es-MX",{day:"2-digit",month:"short",year:"numeric"}):"")+
 "\n\nVigencia: "+db.settings.days+" días.\n"+db.settings.name;
 if(wizStep===3&&typeof syncQuoteSecNav==="function"){
  if(activeQuoteSecId==="accQMac"&&isProv)setQuoteSection("accQEss",false);
  else syncQuoteSecNav();
 }
}
function resetQuote(){
 step1Open=true;selectedProdId="";selectedColor="";activeVinylScrapId="";extraProcs=[];svcDynExtras=[];visitedQuoteSecs={};
 renderQuoteExtraProcs();renderQuoteSvcExtras();
 if($("qSvcBaseCost"))$("qSvcBaseCost").value=0;
 $("qInv").value="";$("qDeductWrap").style.display="none";$("qStockHint").classList.remove("on");
 if($("qVrInvMeta"))$("qVrInvMeta").style.display="none";
 if($("qVrScrapsWrap"))$("qVrScrapsWrap").style.display="none";
 if($("q3dInvMeta"))$("q3dInvMeta").style.display="none";
 if($("qCli"))$("qCli").value="";
 if($("qCliTemp"))$("qCliTemp").value="";
 onQuoteClientChange(true);
 $("qProd").value="";$("qQty").value=0;$("qMat").value=0;
 if($("qProvCost"))$("qProvCost").value=0;
 if($("qProvKm"))$("qProvKm").value=0;
 if($("qProvGas"))$("qProvGas").value=0;
 applyQuoteCostDefaults(true);
 applyMaestroDefaultsToQuote(true);
 var firstTech=(db.machines&&db.machines[0]?db.machines[0].tech:"service");
 $("qWearHr").value=techWearHr(firstTech);delete $("qWearHr").dataset.edited;
 $("qKwh").value=db.settings.kwh;delete $("qKwh").dataset.edited;
 $("qDue").value="";
 if($("qDesignFee"))$("qDesignFee").value=0;
 if($("qEpLam"))$("qEpLam").checked=false;
 if($("qVrW"))$("qVrW").value="";
 if($("qVrH"))$("qVrH").value="";
 if($("qVrLayers"))$("qVrLayers").value="1";
 if($("qSaveScrapChk"))$("qSaveScrapChk").checked=false;
 toggleSaveScrapInputs();
 setLaserSides(1);setEpsonCutMode("kiss");setDtfApplyMode("apply");setTdTimeMode("plate");setTdAmsMode("single");setTdRisk(5);
 $("qMirVinyl").checked=false;$("qMirLed").checked=false;$("qMirVinylText").value="";
 setSupply("stock");
 setTech(firstTech);
 renderStep1Machines();renderStep1Products();
 goStep(1);
}
function copyQuote(){
 calc();
 var txt=lastQuoteMsg;
 if(navigator.clipboard&&navigator.clipboard.writeText){
  navigator.clipboard.writeText(txt).then(function(){toast("Cotización copiada")},function(){fallbackCopy()});
 }else fallbackCopy();
 function fallbackCopy(){
  var ta=document.createElement("textarea");ta.value=txt;document.body.appendChild(ta);ta.select();
  try{document.execCommand("copy");toast("Cotización copiada")}catch(e){toast("Copia manual")}
  document.body.removeChild(ta);
 }
}
function waQuote(){
 calc();
 var cliName=getQuoteClientName();
 var c=db.clients.filter(function(x){return x.name===cliName})[0];
 var num=c?formatWa(c.phone):"";
 var url="https://wa.me/"+(num||"")+"?text="+encodeURIComponent(lastQuoteMsg);
 window.open(url,"_blank");
}
function currentQuoteSnapshot(){
 calc();
 return {
  folio:nextFolio(),client:getQuoteClientName(),product:$("qProd").value.trim()||"Pedido personalizado",
  tech:tech,vinylMode:vinylMode,epsonCharge:epsonCharge,serviceType:serviceType,dtfCharge:dtfCharge,color:selectedColor||"",
  qty:lastCalc.qty,mat:+$("qMat").value||0,con:+$("qCon").value||0,
  min:+$("qMin").value||0,lab:+$("qLab").value||0,wearHr:lastCalc.wearHr,kwhPrice:lastCalc.kwhPrice,
  supply:supplyMode,tripMin:lastCalc.tripMin,distKm:lastCalc.distKm,gas:lastCalc.gas,
  provCost:+($("qProvCost")?$("qProvCost").value:0)||0,provKm:+($("qProvKm")?$("qProvKm").value:0)||0,provGas:+($("qProvGas")?$("qProvGas").value:0)||0,
  vinylMatMode:vinylMatMode,cricutUsePrint:!!cricutUsePrint,
  svcBaseCost:+($("qSvcBaseCost")?$("qSvcBaseCost").value:0)||0,
  svcDynExtras:svcDynExtras.map(function(ex){return {id:ex.id,name:ex.name,price:+ex.price||0,checked:!!ex.checked}}),
  extraProcs:extraProcs.map(function(ep){return Object.assign({},ep)}),
  packCost:+($("qPackCost")?$("qPackCost").value:0)||0,wastePct:+($("qWastePct")?$("qWastePct").value:0)||0,
  discPct:+($("qDiscPct")?$("qDiscPct").value:0)||0,useUrg:!!($("qUseUrg")&&$("qUseUrg").checked),urgPct:+($("qUrgPct")?$("qUrgPct").value:0)||0,
  useTax:!!($("qUseTax")&&$("qUseTax").checked),taxPct:+($("qTaxPct")?$("qTaxPct").value:0)||0,
  useTerm:!!($("qUseTerm")&&$("qUseTerm").checked),termPct:+($("qTermPct")?$("qTermPct").value:0)||0,
  useFixed:!!($("qUseFixed")&&$("qUseFixed").checked),
  gramsUsed:lastCalc.gramsUsed,sheetsPrinted:lastCalc.sheetsPrinted,vinylUsedCm:lastCalc.vinylUsedCm||0,usedScrapId:lastCalc.usedScrapId||"",amsMode:tdAmsMode,amsSlots:(machineCalcType(tech)==="3d"&&tdAmsMode==="multi")?amsSlots.map(function(s){return {invId:s.invId,grams:+s.grams||0}}):[],summaryNote:lastCalc.summaryNote,
  mar:+$("qMar").value||42,depPct:lastCalc.depPct,due:$("qDue").value||"",
  cost:Math.round(lastCalc.cost),total:Math.round(lastCalc.total),profit:Math.round(lastCalc.profit),
  hours:+Math.max(.1,lastCalc.hours).toFixed(1),invId:$("qInv").value||"",
  msg:lastQuoteMsg,status:"Cotización",
  date:new Date().toLocaleDateString("es-MX"),dateIso:new Date().toISOString().slice(0,10)
 };
}
function saveQuote(confirmSale){
 calc();
 if((+lastCalc.qty||0)<=0)return toast("Ingresa una cantidad mayor a 0");
 var qObj=currentQuoteSnapshot();
 qObj.id=uid();qObj.status=confirmSale?"Confirmada":"Cotizada";
 var deduct=!!((qObj.invId&&$("qDeduct").checked)||(machineCalcType(qObj.tech)==="3d"&&qObj.amsMode==="multi"&&Array.isArray(qObj.amsSlots)&&qObj.amsSlots.some(function(s){return s.invId&&s.grams>0})));
 qObj.wantDeduct=deduct;
 db.quotes.unshift(qObj);
 if(confirmSale)applyConfirmedQuote(qObj,deduct);
 save();refreshCounts();renderQuotes();renderProdCobros();renderInv();
 closeQuoteSummaryModal();
 toast(confirmSale?"Venta confirmada · registrada en Historial y Cobros":"Cotización guardada en historial");
}
function applyConfirmedQuote(qObj,deduct){
 if(!db.meta)db.meta={lastBackupIso:"",salesSinceBackup:0};
 db.meta.salesSinceBackup=(+db.meta.salesSinceBackup||0)+1;
 var c=db.clients.filter(function(x){return x.name===qObj.client})[0];
 var minPod=podiumMinOrderVal();
 if(c){
  c.spent+=qObj.total;
  if(qObj.total>=minPod)c.orders++;
 }
 if(deduct&&machineCalcType(qObj.tech)==="3d"&&qObj.amsMode==="multi"&&Array.isArray(qObj.amsSlots)&&qObj.amsSlots.length){
  var deductedN=0;
  qObj.amsSlots.forEach(function(sl){
   if(!sl.invId||!(+sl.grams>0))return;
   var it=db.inv.filter(function(i){return i.id===sl.invId})[0];
   if(!it)return;
   it.stock=Math.max(0,+(it.stock-(+sl.grams)).toFixed(2));
   deductedN++;
  });
  if(deductedN>0)setTimeout(function(){toast("AMS: "+deductedN+" filamento"+(deductedN>1?"s":"")+" descontado"+(deductedN>1?"s":"")+" de tu stock")},1400);
 }else if(deduct&&qObj.invId){
  var item=db.inv.filter(function(i){return i.id===qObj.invId})[0];
  if(item){
   var qct=machineCalcType(qObj.tech);
   if(qct==="vinyl"&&qObj.vinylMode==="roll"&&qObj.usedScrapId&&Array.isArray(item.scraps)){
    item.scraps=item.scraps.filter(function(s){return s.id!==qObj.usedScrapId});
    setTimeout(function(){toast("Retazo reciclado descontado de "+item.name)},1500);
   }else{
    var amt=(qct==="3d"&&qObj.gramsUsed>0)?qObj.gramsUsed:((qct==="vinyl"&&qObj.vinylMode==="epson"&&qObj.sheetsPrinted>0)?qObj.sheetsPrinted:((qct==="vinyl"&&qObj.vinylMode==="roll"&&qObj.vinylUsedCm>0)?(item.unit==="m"?+(qObj.vinylUsedCm/100).toFixed(2):qObj.vinylUsedCm):qObj.qty));
    item.stock=Math.max(0,+(item.stock-amt).toFixed(2));
    if(qct==="vinyl"&&qObj.vinylMode==="roll"&&$("qSaveScrapChk")&&$("qSaveScrapChk").checked){
     var sw=+$("qSaveScrapW").value||0,sh=+$("qSaveScrapH").value||0;
     if(sw>0&&sh>0){
      if(!Array.isArray(item.scraps))item.scraps=[];
      item.scraps.push({id:uid(),w:sw,h:sh,note:"Sobrante "+qObj.folio});
      $("qSaveScrapChk").checked=false;toggleSaveScrapInputs();
     }
    }
    var hPost=invHealthInfo(item);
    var uLbl=item.matType==="filament"?"g":(item.matType==="vinyl"?"cm":(item.unit||"pz"));
    setTimeout(function(){toast(item.name+": quedan "+item.stock+" "+uLbl+" ("+hPost.pct+"%)")},1400);
   }
  }
 }
 if(!qObj.orderState)qObj.orderState="pending";
 var depPct=qObj.depPct!=null?+qObj.depPct:50;
 var totAmt=Math.round(+qObj.total||0);
 var depAmt=Math.round(totAmt*(depPct/100));
 var balAmt=Math.max(0,totAmt-depAmt);
 var initPays=depAmt>0?[{id:uid(),date:new Date().toLocaleDateString("es-MX"),amount:depAmt,method:"Anticipo inicial",note:depPct+"%"}]:[];
 db.jobs.push({
  id:uid(),folio:qObj.folio,client:qObj.client,product:qObj.qty+"× "+qObj.product,
  stage:"queue",hours:qObj.hours,tech:qObj.tech,due:qObj.due||"",prio:"normal",
  totalPrice:totAmt,payments:initPays,
  paidStatus:balAmt<=0?"Liquidado":(depAmt>0?"Anticipo":"Pendiente"),
  balance:balAmt,refImg:"",checklist:defaultChecklistFor(qObj.tech),
  elapsedSec:0,timerRunning:false,timerStart:0,
  notes:qObj.summaryNote||(qObj.supply==="provider"?"Requiere compra con proveedor":"")
 });
}
/* ASISTENTE DE DESGASTE */
function openWearAssist(targetTech){
 wearTargetTech=targetTech||tech;
 if(wearTargetTech==="service")wearTargetTech="laser";
 var m=(db.machines||[]).filter(function(x){return x.tech===wearTargetTech})[0];
 var defPrice={laser:9500,vinyl:6500,"3d":11500};
 $("waMachineLbl").textContent="Equipo: "+(m?m.name:techName(wearTargetTech));
 $("waPrice").value=m&&m.buyPrice?m.buyPrice:(defPrice[wearTargetTech]||8500);
 $("waLife").value=m&&m.service?m.service:2500;
 $("waMaint").value=m&&m.maintCost!=null?m.maintCost:2000;
 $("waResale").value=m&&m.resale!=null?m.resale:1500;
 calcWearAssist();
 openDrawer("wearDrawer");
}
function calcWearAssist(){
 var price=Math.max(0,+$("waPrice").value||0);
 var life=Math.max(1,+$("waLife").value||1);
 var maint=Math.max(0,+$("waMaint").value||0);
 var resale=Math.max(0,+$("waResale").value||0);
 var perHr=Math.max(0,(price+maint-resale)/life);
 $("waResult").textContent="$"+perHr.toFixed(2)+" / h";
 $("waMinRes").textContent="$"+(perHr/60).toFixed(3)+" / min";
 return +perHr.toFixed(2);
}
function applyWearAssist(saveMachine){
 var val=calcWearAssist();
 if($("qWearHr")&&wearTargetTech===tech){$("qWearHr").value=val;$("qWearHr").dataset.edited="1"}
 if(saveMachine){
  var m=(db.machines||[]).filter(function(x){return x.tech===wearTargetTech})[0];
  if(m){
   m.wearHr=val;m.buyPrice=+$("waPrice").value||0;m.maintCost=+$("waMaint").value||0;m.resale=+$("waResale").value||0;
   save();renderMachineSettings();
  }
 }
 closeDrawers();calc();toast("Desgaste aplicado: $"+val.toFixed(2)+"/h");
}

/* ASISTENTE DE CONSUMIBLES */
function openConsAssist(targetId){
 consTargetId=targetId||"qCon";
 calcConsAssist();
 openDrawer("consDrawer");
}
function calcConsAssist(){
 var bag=(+$("caBagP").value||0)/Math.max(1,+$("caBagQ").value||1);
 var box=(+$("caBoxP").value||0)/Math.max(1,+$("caBoxQ").value||1);
 var cln=(+$("caClnP").value||0)/Math.max(1,+$("caClnQ").value||1);
 var oth=(+$("caOthP").value||0)/Math.max(1,+$("caOthQ").value||1);
 var sum=bag+box+cln+oth;
 $("caDetail").textContent="$"+bag.toFixed(2)+" + $"+box.toFixed(2)+" + $"+cln.toFixed(2)+(oth>0?" + $"+oth.toFixed(2):"");
 $("caResult").textContent="$"+sum.toFixed(2);
 return +sum.toFixed(2);
}
function applyConsAssist(){
 var val=calcConsAssist();
 if(String(consTargetId||"").indexOf("qd:")===0){
  var k=consTargetId.slice(3);
  updateQuoteDefault(k,val);
  renderMachineSettings();
 }else{
  var el=$(consTargetId);if(el)el.value=val;
 }
 closeDrawers();calc();toast("Consumibles aplicados: $"+val.toFixed(2));
}

/* ASISTENTE LUZ LED (ESPEJO) */
function openLedAssist(){calcLedAssist();openDrawer("ledDrawer")}
function calcLedAssist(){
 var wear=(+$("laKit").value||0)/Math.max(1,+$("laUses").value||1);
 var run=(+$("laBat").value||0)+(+$("laInst").value||0);
 var tot=wear+run;
 $("laWear").textContent="$"+wear.toFixed(2);
 $("laRun").textContent="$"+run.toFixed(2);
 $("laResult").textContent=mx(tot);
 return Math.round(tot);
}
function applyLedAssist(){
 var val=calcLedAssist();
 $("qMirLedCost").value=val;
 db.services.mirrorLed=val;save();fillQuoteDefaultsSettings();
 closeDrawers();calc();toast("Costo de luz LED aplicado: "+mx(val));
}

/* ASISTENTE VINIL PARA ESPEJO */
function openMirVinylAssist(){calcMirVinylAssist();openDrawer("mirVinylDrawer")}
function calcMirVinylAssist(){
 var perCm=(+$("mvCost").value||0)/Math.max(1,+$("mvTotal").value||1);
 var vin=perCm*(+$("mvUsed").value||0);
 var tr=+$("mvTrans").value||0;
 var waste=(vin+tr)*((+$("mvWaste").value||0)/100);
 var mat=vin+tr+waste;
 var cut=(+$("mvCutMin").value||0)*(+db.settings.vinyl||1.4);
 var tot=mat+cut;
 $("mvMat").textContent="$"+mat.toFixed(2);
 $("mvCut").textContent="$"+cut.toFixed(2);
 $("mvResult").textContent=mx(tot);
 return Math.round(tot);
}
function applyMirVinylAssist(){
 var val=calcMirVinylAssist();
 $("qMirVinylCost").value=val;
 db.services.mirrorVinyl=val;save();fillQuoteDefaultsSettings();
 closeDrawers();calc();toast("Costo de vinil aplicado: "+mx(val));
}

/* ASISTENTE DE MANO DE OBRA ($/HORA) */
function openLaborAssist(){
 var cur=+db.settings.labor||120;
 $("laDays").value=5;$("laHrs").value=6;
 $("laGoal").value=Math.round(cur*130/500)*500||15000;
 calcLaborAssist();openDrawer("laborDrawer");
}
function pickLaborPreset(goal,days,hrs){
 $("laGoal").value=goal;$("laDays").value=days;$("laHrs").value=hrs;
 calcLaborAssist();
}
function calcLaborAssist(){
 var goal=Math.max(0,+$("laGoal").value||0);
 var days=Math.max(1,+$("laDays").value||5);
 var hrs=Math.max(1,+$("laHrs").value||6);
 var mHrs=Math.round(days*4.33*hrs);
 var hrRate=mHrs>0?Math.round(goal/mHrs):0;
 $("laMonthHrs").textContent=mHrs+" h";
 $("laMinRate").textContent="$"+(hrRate/60).toFixed(2)+" / min";
 $("laHrRes").textContent="$"+hrRate+" / h";
 return hrRate;
}
function applyLaborAssist(){
 var val=calcLaborAssist();
 db.settings.labor=val;
 if($("sLabor"))$("sLabor").value=val;
 save();updateWorkshopSummaries();calc();closeDrawers();
 toast("Mano de obra aplicada: $"+val+"/h");
}

/* ASISTENTE DE RECIBO CFE ($/kWh) */
function openKwhAssist(){
 var cur=+db.settings.kwh||1.35;
 $("kwUsed").value=400;
 $("kwBill").value=Math.round(cur*400);
 calcKwhAssist();openDrawer("kwhDrawer");
}
function pickKwhPreset(rate){
 $("kwUsed").value=400;$("kwBill").value=Math.round(rate*400);
 calcKwhAssist();
}
function calcKwhAssist(){
 var bill=Math.max(0,+$("kwBill").value||0);
 var used=Math.max(1,+$("kwUsed").value||1);
 var rate=+(bill/used).toFixed(2);
 $("kwRes").textContent="$"+rate.toFixed(2)+" / kWh";
 return rate;
}
function applyKwhAssist(){
 var val=calcKwhAssist();
 db.settings.kwh=val;
 if($("sKwh"))$("sKwh").value=val;
 if($("qKwh")){$("qKwh").value=val;delete $("qKwh").dataset.edited}
 save();updateWorkshopSummaries();syncQuoteDefaults();calc();closeDrawers();
 toast("Tarifa CFE aplicada: $"+val.toFixed(2)+"/kWh");
}

/* ✨ ASISTENTE GUIADO DE COSTOS DEL TALLER (5 PASOS) */
var wsWizStep=1,wsWizMacDraft=[];
var WZ_SUBS=[
 "Paso 1 de 5 · Tu tiempo y margen de ganancia",
 "Paso 2 de 5 · Luz (CFE) y gasolina",
 "Paso 3 de 5 · Desgaste y tarifa de tus máquinas",
 "Paso 4 de 5 · Materiales base (EPSON, Vinil y 3D)",
 "Paso 5 de 5 · Servicios y resumen final"
];
function openWorkshopWizard(){
 var s=db.settings,qd=getQuoteDefaults(),sv=db.services||seed.services;
 $("wzDays").value=5;$("wzHrs").value=6;
 $("wzGoal").value=Math.round((+s.labor||120)*130/500)*500||15000;
 $("wzMar").value=qd.mar||42;$("wzDep").value=qd.dep!=null?qd.dep:50;
 $("wzBillKwh").value=400;$("wzBill").value=Math.round((+s.kwh||1.35)*400);
 $("wzGasP").value=s.gasPrice!=null?s.gasPrice:24.5;
 $("wzKmL").value=s.kmPerL!=null?s.kmPerL:12;
 $("wzEpP").value=qd.epPackPrice||180;$("wzEpQ").value=qd.epPackQty||20;$("wzEpInk").value=qd.epInk!=null?qd.epInk:5;
 $("wzVrP").value=qd.vrCost||220;$("wzVrM").value=+((qd.vrTotalCm||300)/100).toFixed(2);$("wzVrEx").value=qd.vrExtra!=null?qd.vrExtra:15;
 $("wz3dKg").value=qd.tdKgCost||420;$("wz3dW").value=qd.tdWaste!=null?qd.tdWaste:6;$("wzCon").value=qd.con!=null?qd.con:8;
 $("wzMirB").value=sv.mirrorBase!=null?sv.mirrorBase:450;
 $("wzMirV").value=sv.mirrorVinyl!=null?sv.mirrorVinyl:140;
 $("wzMirL").value=sv.mirrorLed!=null?sv.mirrorLed:160;
 $("wzDtfKm").value=sv.dtfKm!=null?sv.dtfKm:16;
 $("wzDtfMin").value=sv.dtfMin!=null?sv.dtfMin:40;
 var defPrices={laser:9500,vinyl:6500,"3d":11500};
 wsWizMacDraft=(db.machines||[]).map(function(m){
  var buy=m.buyPrice||defPrices[m.tech]||8500;
  var life=m.service||2500;
  var wear=m.wearHr!=null?m.wearHr:+(buy/life).toFixed(2);
  var rate=m.rateMin!=null?m.rateMin:1.5;
  return {id:m.id,name:m.name,tech:m.tech,buy:buy,life:life,wear:wear,rate:rate};
 });
 renderWzMachines();
 calcWsWiz();
 goWsWiz(1);
 openDrawer("wsWizDrawer");
}
function renderWzMachines(){
 var box=$("wzMachinesList");if(!box)return;
 box.innerHTML=wsWizMacDraft.map(function(m,i){
  return '<div class="wzw-card">'+
   '<h4><span>'+esc(m.name)+'</span><span class="mono" style="color:var(--a)" data-wzm-lbl="'+i+'">$'+m.wear.toFixed(2)+'/h · $'+m.rate+'/min</span></h4>'+
   '<div class="fg two">'+
   '<div><label class="lb">Costo del equipo ($)</label><input class="fd" type="number" step="500" min="0" value="'+m.buy+'" oninput="updateWzMac('+i+',\'buy\',+this.value||0)"></div>'+
   '<div><label class="lb">Horas de vida útil</label><input class="fd" type="number" step="100" min="100" value="'+m.life+'" oninput="updateWzMac('+i+',\'life\',Math.max(100,+this.value||100))"></div>'+
   '<div><label class="lb">Desgaste calculado ($/h)</label><input class="fd" type="number" step="0.5" min="0" data-wzm-w="'+i+'" value="'+m.wear+'" oninput="updateWzMac('+i+',\'wear\',+this.value||0)"></div>'+
   '<div><label class="lb">Tarifa uso ($/min)</label><input class="fd" type="number" step="0.1" min="0" data-wzm-r="'+i+'" value="'+m.rate+'" oninput="updateWzMac('+i+',\'rate\',+this.value||0)"></div>'+
   '</div></div>';
 }).join("")||'<div class="emp">No tienes máquinas registradas.</div>';
}
function updateWzMac(i,k,val){
 var m=wsWizMacDraft[i];if(!m)return;
 m[k]=val;
 if(k==="buy"||k==="life"){
  m.wear=+((m.buy*1.15)/Math.max(100,m.life)).toFixed(2);
  m.rate=+Math.max(0.5,(m.wear/60)*4.5).toFixed(2);
  var wEl=document.querySelector('[data-wzm-w="'+i+'"]');if(wEl)wEl.value=m.wear;
  var rEl=document.querySelector('[data-wzm-r="'+i+'"]');if(rEl)rEl.value=m.rate;
 }
 var lbl=document.querySelector('[data-wzm-lbl="'+i+'"]');
 if(lbl)lbl.textContent="$"+Number(m.wear||0).toFixed(2)+"/h · $"+Number(m.rate||0).toFixed(2)+"/min";
 calcWsWiz();
}
function wzPickKwh(rate){
 $("wzBillKwh").value=400;$("wzBill").value=Math.round(rate*400);
 calcWsWiz();
}
function calcWsWiz(){
 var mHrs=Math.max(1,Math.round((+$("wzDays").value||5)*4.33*(+$("wzHrs").value||6)));
 var labHr=Math.round((+$("wzGoal").value||0)/mHrs);
 var kwh=+((+$("wzBill").value||0)/Math.max(1,+$("wzBillKwh").value||1)).toFixed(2);
 var gasP=Math.max(0,+$("wzGasP").value||0),kmL=Math.max(1,+$("wzKmL").value||12);
 var gasKm=gasP/kmL;
 var epSheet=((+$("wzEpP").value||0)/Math.max(1,+$("wzEpQ").value||1))+(+$("wzEpInk").value||0);
 var vrCm=(+$("wzVrP").value||0)/Math.max(10,(+$("wzVrM").value||1)*100);
 var tdG=(+$("wz3dKg").value||0)/1000;
 if($("wzLabPreview"))$("wzLabPreview").textContent="$"+labHr+" / h";
 if($("wzKwhPreview"))$("wzKwhPreview").textContent="$"+kwh.toFixed(2)+" / kWh";
 if($("wzGasPreview"))$("wzGasPreview").textContent="$"+gasKm.toFixed(2)+" / km";
 if($("wzEpPreview"))$("wzEpPreview").textContent="$"+epSheet.toFixed(2)+" / hoja";
 if($("wzVrPreview"))$("wzVrPreview").textContent="$"+vrCm.toFixed(2)+" / cm";
 if($("wz3dPreview"))$("wz3dPreview").textContent="$"+tdG.toFixed(2)+" / g";
 if($("wzSummaryBox")){
  var macRows=wsWizMacDraft.map(function(m){
   return '<div class="sr"><span>'+esc(m.name)+'</span><b class="mono">$'+Number(m.rate).toFixed(2)+'/min · $'+Number(m.wear).toFixed(2)+'/h</b></div>';
  }).join("");
  $("wzSummaryBox").innerHTML=
   '<div style="font-size:11px;font-weight:800;text-transform:uppercase;letter-spacing:.07em;color:var(--a);margin-bottom:8px">Resumen listo para aplicar</div>'+
   '<div class="sr"><span>Mano de obra · Margen · Anticipo</span><b class="mono">$'+labHr+'/h · '+(+$("wzMar").value||42)+'% · '+(+$("wzDep").value||50)+'%</b></div>'+
   '<div class="sr"><span>Luz CFE · Gasolina</span><b class="mono">$'+kwh.toFixed(2)+'/kWh · $'+gasKm.toFixed(2)+'/km</b></div>'+
   macRows+
   '<div class="sr"><span>EPSON · Vinil · 3D</span><b class="mono">$'+epSheet.toFixed(2)+'/hoja · $'+vrCm.toFixed(2)+'/cm · $'+tdG.toFixed(2)+'/g</b></div>'+
   '<div class="sr"><span>Espejo (Base / Vinil / LED)</span><b class="mono">$'+(+$("wzMirB").value||0)+' / $'+(+$("wzMirV").value||0)+' / $'+(+$("wzMirL").value||0)+'</b></div>';
 }
 return {labHr:labHr,kwh:kwh,gasP:gasP,kmL:kmL};
}
function goWsWiz(n){
 wsWizStep=Math.max(1,Math.min(5,n));
 for(var i=1;i<=5;i++){
  var st=$("wzw-"+i);if(st)st.classList.toggle("on",i===wsWizStep);
 }
 var dots=document.querySelectorAll("#wzwDots .wzw-dot");
 for(var d=0;d<dots.length;d++){
  dots[d].classList.toggle("on",d+1===wsWizStep);
  dots[d].classList.toggle("done",d+1<wsWizStep);
 }
 if($("wzwSub"))$("wzwSub").textContent=WZ_SUBS[wsWizStep-1];
 if($("wzwPrevBtn"))$("wzwPrevBtn").style.visibility=wsWizStep===1?"hidden":"visible";
 if($("wzwNextBtn"))$("wzwNextBtn").textContent=wsWizStep===5?"Guardar y aplicar ✓":"Siguiente →";
 if(wsWizStep===5)calcWsWiz();
}
function wsWizNext(){
 if(wsWizStep<5)goWsWiz(wsWizStep+1);
 else applyWorkshopWizard();
}
function applyWorkshopWizard(){
 var res=calcWsWiz();
 db.settings.labor=res.labHr;
 db.settings.kwh=res.kwh;
 db.settings.gasPrice=res.gasP;
 db.settings.kmPerL=res.kmL;
 var qd=getQuoteDefaults();
 qd.mar=Math.min(89,Math.max(1,+$("wzMar").value||42));
 qd.dep=Math.min(100,Math.max(0,+$("wzDep").value||50));
 qd.con=Math.max(0,+$("wzCon").value||0);
 qd.epPackPrice=Math.max(0,+$("wzEpP").value||0);
 qd.epPackQty=Math.max(1,+$("wzEpQ").value||1);
 qd.epInk=Math.max(0,+$("wzEpInk").value||0);
 qd.vrCost=Math.max(0,+$("wzVrP").value||0);
 qd.vrTotalCm=Math.max(10,Math.round((+$("wzVrM").value||3)*100));
 qd.vrExtra=Math.max(0,+$("wzVrEx").value||0);
 qd.tdKgCost=Math.max(0,+$("wz3dKg").value||0);
 qd.tdWaste=Math.max(0,+$("wz3dW").value||0);
 db.settings.quoteDefaults=qd;
 if(!db.services)db.services=JSON.parse(JSON.stringify(seed.services));
 db.services.mirrorBase=Math.max(0,+$("wzMirB").value||0);
 db.services.mirrorVinyl=Math.max(0,+$("wzMirV").value||0);
 db.services.mirrorLed=Math.max(0,+$("wzMirL").value||0);
 db.services.dtfKm=Math.max(0,+$("wzDtfKm").value||0);
 db.services.dtfMin=Math.max(0,+$("wzDtfMin").value||0);
 for(var i=0;i<wsWizMacDraft.length;i++){
  var dm=wsWizMacDraft[i];
  var real=(db.machines||[]).filter(function(x){return x.id===dm.id})[0];
  if(real){
   real.buyPrice=dm.buy;real.service=dm.life;real.wearHr=dm.wear;real.rateMin=dm.rate;
   if(real.tech==="laser")db.settings.laser=dm.rate;
   if(real.tech==="vinyl")db.settings.vinyl=dm.rate;
   if(real.tech==="3d")db.settings.td=dm.rate;
  }
 }
 if($("qKwh"))delete $("qKwh").dataset.edited;
 if($("qWearHr"))delete $("qWearHr").dataset.edited;
 save();fillSettings();applyQuoteCostDefaults(true);syncQuoteDefaults();renderStep1Machines();renderStep1Products();calc();
 closeDrawers();
 toast("✓ Costos del emprendimiento actualizados");
}

/* ASISTENTE MANO DE OBRA FRASE / ADORNO */
function openMirLaborAssist(){calcMirLaborAssist();openDrawer("mirLaborDrawer")}
function pickMirLaborPreset(){
 var p=$("mlPreset").value;
 if(p==="simple"){$("mlDesign").value=10;$("mlWeed").value=10;$("mlApply").value=15;$("mlClean").value=10;$("mlRisk").value=10}
 else if(p==="medium"){$("mlDesign").value=15;$("mlWeed").value=20;$("mlApply").value=25;$("mlClean").value=15;$("mlRisk").value=20}
 else{$("mlDesign").value=25;$("mlWeed").value=40;$("mlApply").value=40;$("mlClean").value=20;$("mlRisk").value=30}
 calcMirLaborAssist();
}
function calcMirLaborAssist(){
 var mins=(+$("mlDesign").value||0)+(+$("mlWeed").value||0)+(+$("mlApply").value||0)+(+$("mlClean").value||0);
 var effMins=Math.round(mins*(1+(+$("mlRisk").value||0)/100));
 var cost=(effMins/60)*(+db.settings.labor||120);
 $("mlMins").textContent=effMins+" min";
 $("mlResult").textContent=mx(cost);
 return effMins;
}
function applyMirLaborAssist(){
 var mins=calcMirLaborAssist();
 $("qLab").value=mins;
 closeDrawers();calc();toast("Mano de obra aplicada: "+mins+" min");
}

/* FORMATOS DTF EN DRAWER */
function openDtfDrawer(){renderServices();openDrawer("dtfDrawer")}
function renderServices(){
 var sv=db.services||seed.services;
 if($("svDtfKm"))$("svDtfKm").value=sv.dtfKm!=null?sv.dtfKm:16;
 if($("svDtfMin"))$("svDtfMin").value=sv.dtfMin!=null?sv.dtfMin:40;
 var sheets=sv.dtfSheets||[];
 var box=$("dtfSheetList");if(!box)return;
 box.innerHTML=sheets.map(function(sh,idx){
  return '<div style="display:grid;grid-template-columns:minmax(0,1.4fr) 82px 70px auto;gap:6px;align-items:center">'+
  '<input class="fd" value="'+esc(sh.name)+'" oninput="updateDtfSheet('+idx+',\'name\',this.value)">'+
  '<input class="fd" type="number" step="1" min="0" value="'+sh.price+'" title="Precio proveedor $" oninput="updateDtfSheet('+idx+',\'price\',+this.value||0)">'+
  '<input class="fd" type="number" min="1" value="'+(sh.fit||12)+'" title="Stickers por hoja" oninput="updateDtfSheet('+idx+',\'fit\',Math.max(1,+this.value||1))">'+
  '<button class="gh sm" style="color:var(--b)" onclick="delDtfSheet('+idx+')">×</button></div>';
 }).join("");
}
function saveServices(){
 if($("svDtfKm"))db.services.dtfKm=+$("svDtfKm").value||0;
 if($("svDtfMin"))db.services.dtfMin=+$("svDtfMin").value||0;
 save();fillDtfSelect();fillQuoteDefaultsSettings();
}
function updateDtfSheet(idx,key,val){
 if(!db.services.dtfSheets||!db.services.dtfSheets[idx])return;
 db.services.dtfSheets[idx][key]=val;save();fillDtfSelect();
}
function addDtfSheet(){
 db.services.dtfSheets.push({id:uid(),name:"Nuevo formato DTF",price:150,fit:10});
 save();renderServices();fillDtfSelect();toast("Formato agregado");
}
function delDtfSheet(idx){
 if(db.services.dtfSheets.length<=1)return toast("Debe quedar al menos un formato");
 db.services.dtfSheets.splice(idx,1);save();renderServices();fillDtfSelect();
}
var qOrderFilter="active";
function setQOrderFilter(f){
 qOrderFilter=f||"active";
 var ps=document.querySelectorAll("#qOrdFilterPills [data-qof]");
 for(var i=0;i<ps.length;i++)ps[i].classList.toggle("on",ps[i].getAttribute("data-qof")===qOrderFilter);
 renderQuoteOrders();
}
function quoteOrderState(q){
 if(q.orderState==="delivered"||q.orderState==="deposit"||q.orderState==="pending")return q.orderState;
 var j=(db.jobs||[]).filter(function(x){return x.folio&&x.folio===q.folio})[0];
 if(j&&(j.stage==="delivered"||(+j.balance<=0&&j.paidStatus==="Liquidado")))return "delivered";
 if(j&&(j.paidStatus==="Anticipo"||jobPaidSum(j)>0))return "deposit";
 return "pending";
}
function advanceQuoteOrder(id,nextState){
 var q=(db.quotes||[]).filter(function(x){return x.id===id})[0];
 if(!q)return;
 q.orderState=nextState;
 var depPct=q.depPct!=null?+q.depPct:50;
 var tot=Math.round(+q.total||0);
 var depAmt=Math.round(tot*(depPct/100));
 var j=(db.jobs||[]).filter(function(x){return x.folio&&x.folio===q.folio})[0];
 if(j){
  if(!Array.isArray(j.payments))j.payments=[];
  if(nextState==="deposit"){
   if(!j.payments.length&&depAmt>0)j.payments.push({id:uid(),date:new Date().toLocaleDateString("es-MX"),amount:depAmt,method:"Transferencia",note:"Anticipo confirmado"});
   j.paidStatus="Anticipo";
   j.balance=Math.max(0,tot-jobPaidSum(j));
   if(j.stage==="delivered")j.stage="production";
  }else if(nextState==="delivered"){
   var rem=Math.max(0,tot-jobPaidSum(j));
   if(rem>0)j.payments.push({id:uid(),date:new Date().toLocaleDateString("es-MX"),amount:rem,method:"Transferencia",note:"Liquidación contra entrega"});
   j.balance=0;j.paidStatus="Liquidado";j.stage="delivered";
  }else{
   j.paidStatus="Pendiente";j.balance=tot;j.stage="queue";
  }
 }
 save();refreshCounts();renderQuotes();renderProdCobros();
 if($("v-dashboard")&&$("v-dashboard").classList.contains("on"))startDash();
 if(nextState==="deposit")toast("✓ Anticipo pagado registrado");
 else if(nextState==="delivered")toast("✓ Pedido marcado como Entregado / Liquidado");
 else toast("Pedido regresado a pendiente");
}
function waQuoteOrderUpdate(id){
 var q=(db.quotes||[]).filter(function(x){return x.id===id})[0];if(!q)return;
 var c=(db.clients||[]).filter(function(x){return x.name===q.client})[0];
 var num=c?formatWa(c.phone):"";
 var st=quoteOrderState(q);
 var depAmt=Math.round((+q.total||0)*((q.depPct!=null?+q.depPct:50)/100));
 var sal=Math.max(0,Math.round((+q.total||0)-depAmt));
 var bankLines=[];
 if(hasTicketBankInfo()){
  if(db.settings.bank)bankLines.push("Banco: "+db.settings.bank);
  if(db.settings.holder)bankLines.push("Titular: "+db.settings.holder);
  if(db.settings.clabe)bankLines.push("CLABE: "+db.settings.clabe);
 }
 var bankTxt=bankLines.length?("\n\nDatos para transferencia:\n"+bankLines.join("\n")):"";
 var txt=st==="pending"
  ?("Hola "+q.client+", confirmamos tu pedido "+q.folio+" ("+q.product+"). Para iniciar producción necesitamos el anticipo de "+mx(depAmt)+"."+bankTxt)
  :(st==="deposit"
   ?("Hola "+q.client+", ¡tu pedido "+q.folio+" ("+q.product+") ya está listo para entrega! Saldo restante: "+mx(sal)+"."+bankTxt)
   :("¡Gracias por tu compra "+q.client+"! Esperamos que disfrutes tu pedido "+q.folio+" ("+q.product+")."));
 window.open("https://wa.me/"+(num||"")+"?text="+encodeURIComponent(txt),"_blank");
}
function renderQuoteOrders(){
 var dock=$("qOrdersDock"),box=$("qOrdersList");
 if(!dock||!box)return;
 var confirmed=(db.quotes||[]).filter(function(q){return q.status==="Confirmada"});
 if(!confirmed.length){dock.style.display="none";return}
 dock.style.display="block";
 var actN=confirmed.filter(function(q){return quoteOrderState(q)!=="delivered"}).length;
 var delN=confirmed.length-actN;
 if($("qOrdersSub"))$("qOrdersSub").textContent=actN+" activo"+(actN===1?"":"s")+" · "+delN+" entregado"+(delN===1?"":"s");
 var list=confirmed.filter(function(q){
  var st=quoteOrderState(q);
  if(qOrderFilter==="active")return st!=="delivered";
  if(qOrderFilter==="delivered")return st==="delivered";
  return true;
 }).slice(0,25);
 box.innerHTML=list.length?list.map(function(q){
  var st=quoteOrderState(q);
  var depPct=q.depPct!=null?+q.depPct:50;
  var tot=Math.round(+q.total||0);
  var depAmt=Math.round(tot*(depPct/100));
  var sal=Math.max(0,tot-depAmt);
  var pill=st==="delivered"
   ?'<span class="q-ord-step st-delivered">✓ Entregado / Liquidado</span>'
   :(st==="deposit"?'<span class="q-ord-step st-deposit">● Anticipo pagado · Saldo '+mx(sal)+'</span>'
   :'<span class="q-ord-step st-pending">○ Esperando anticipo ('+mx(depAmt)+')</span>');
  var cta=st==="pending"
   ?'<button class="p1 sm" type="button" onclick="advanceQuoteOrder(\''+q.id+'\',\'deposit\')">✓ Anticipo pagado</button>'
   :(st==="deposit"?'<button class="p1 sm" type="button" onclick="advanceQuoteOrder(\''+q.id+'\',\'delivered\')">✓ Entregado / Liquidado</button>'
   :'<button class="gh sm" type="button" onclick="advanceQuoteOrder(\''+q.id+'\',\'deposit\')" title="Regresar a Anticipo pagado">↺</button>');
  return '<div class="q-ord-card">'+
   '<div class="q-ord-top">'+
    '<div style="min-width:0"><div class="q-ord-nm">'+esc(q.client||"Cliente")+' <span class="tag">'+esc(q.folio||"")+'</span></div>'+
    '<div class="q-ord-sub">'+esc(q.product)+(q.qty?' · '+q.qty+' pz':'')+(q.due?' · Entrega '+esc(q.due):'')+'</div></div>'+
    '<div class="mono" style="font-weight:800;font-size:13.5px;white-space:nowrap">'+mx(tot)+'</div>'+
   '</div>'+
   '<div class="q-ord-foot">'+pill+
    '<div class="q-ord-acts">'+cta+'<button class="p2 sm" type="button" onclick="waQuoteOrderUpdate(\''+q.id+'\')" title="Avisar por WhatsApp">WhatsApp</button></div>'+
   '</div></div>';
 }).join(""):'<div class="emp" style="background:none;padding:18px">'+(qOrderFilter==="active"?"¡Todo al día! No tienes pedidos pendientes de entrega.":"Aún no hay pedidos en este filtro.")+'</div>';
}
function renderQuotes(){
 renderQuoteOrders();
 var ct=$("histCount");if(ct)ct.textContent=db.quotes.length;
 if($("qHistBtnCnt"))$("qHistBtnCnt").textContent=db.quotes.length;
 var tb=$("quoteRows");if(!tb)return;
 tb.innerHTML=db.quotes.length?db.quotes.map(function(q){
  var isOk=q.status==="Confirmada";
  var ost=isOk?quoteOrderState(q):"draft";
  var stLbl=!isOk?(q.status||"Borrador"):(ost==="delivered"?"Entregado ✓":(ost==="deposit"?"Anticipo pagado":"Confirmada"));
  var stCls=!isOk?"wn":(ost==="delivered"?"ok":(ost==="deposit"?"ac":"wn"));
  var quickAct=!isOk
   ?'<button class="p1 sm" onclick="confirmSavedQuote(\''+q.id+'\')">Confirmar</button> '
   :(ost==="pending"?'<button class="p1 sm" onclick="advanceQuoteOrder(\''+q.id+'\',\'deposit\')">Anticipo ✓</button> '
   :(ost==="deposit"?'<button class="p1 sm" onclick="advanceQuoteOrder(\''+q.id+'\',\'delivered\')">Entregado ✓</button> '
   :'<button class="p2 sm" onclick="loadQuote(\''+q.id+'\')">Cargar</button> '));
  return '<tr><td class="mono"><b>'+esc(q.folio||"—")+'</b> <span style="color:var(--m);font-weight:500">· '+esc(q.client)+'</span></td>'+
  '<td data-lbl="Fecha" class="mono">'+esc(q.date||"")+'</td>'+
  '<td data-lbl="Cliente"><b>'+esc(q.client)+'</b></td>'+
  '<td data-lbl="Trabajo">'+esc(q.product)+(q.qty?' ('+q.qty+' pz)':'')+'<div style="color:var(--m);font-size:10px">'+techName(q.tech||'laser')+(q.hours?' · '+q.hours+' h':'')+(q.supply==="provider"?' · Proveedor':'')+'</div></td>'+
  '<td data-lbl="Total" class="mono"><b>'+mx(q.total)+'</b>'+(q.profit!=null?'<div style="color:var(--g);font-size:10px">Utilidad '+mx(q.profit)+'</div>':'')+'</td>'+
  '<td data-lbl="Estado"><span class="bg '+stCls+'">'+esc(stLbl)+'</span></td>'+
  '<td style="text-align:right;white-space:nowrap">'+quickAct+
  '<button class="ctx-btn" type="button" title="Más acciones" onclick="openQuoteMenu(event,\''+q.id+'\')">···</button></td></tr>';
 }).join(""):'<tr><td colspan="7"><div class="emp">Aún no hay cotizaciones guardadas.</div></td></tr>';
}
function loadQuote(id){
 var q=db.quotes.filter(function(x){return x.id===id})[0];if(!q)return;
 if(q.vinylMatMode){vinylMatMode=q.vinylMatMode;cricutUsePrint=!!q.cricutUsePrint}
 else if(q.vinylMode==="epson"){vinylMatMode="sheet";cricutUsePrint=true}
 else if(q.vinylMode==="roll"){vinylMatMode="roll";cricutUsePrint=false}
 if($("qCricutUsePrint"))$("qCricutUsePrint").checked=!!cricutUsePrint;
 if(q.vinylMode)vinylMode=q.vinylMode;
 if(q.epsonCharge)epsonCharge=q.epsonCharge;
 if(q.serviceType)serviceType=q.serviceType;
 if(q.dtfCharge)dtfCharge=q.dtfCharge;
 if(q.tech==="service"&&q.serviceType==="dtf"){q.tech="vinyl";vinylMode="dtf"}
 step1Open=true;activeStationTech=q.tech||"laser";
 setTech(q.tech||"laser",null,true);
 $("vmEpson").classList.toggle("on",vinylMode==="epson");
 $("vmRoll").classList.toggle("on",vinylMode==="roll");
 $("vmDtf").classList.toggle("on",vinylMode==="dtf");
 $("epFull").classList.toggle("on",epsonCharge==="full");
 $("epUnit").classList.toggle("on",epsonCharge==="unit");
 $("dtfFull").classList.toggle("on",dtfCharge==="full");
 $("dtfSticker").classList.toggle("on",dtfCharge==="sticker");
 syncWizardUI();fillInvSelect();fillDtfSelect();
 $("qInv").value=q.invId||"";$("qDeductWrap").style.display=q.invId?"flex":"none";
 $("qProd").value=q.product||"";$("qQty").value=q.qty||1;
 $("qMat").value=q.mat!=null?q.mat:0;$("qCon").value=q.con!=null?q.con:0;
 $("qMin").value=q.min!=null?q.min:8;$("qLab").value=q.lab!=null?q.lab:5;
 $("qWearHr").value=q.wearHr!=null?q.wearHr:techWearHr();
 $("qKwh").value=q.kwhPrice!=null?q.kwhPrice:db.settings.kwh;
 $("qTripMin").value=q.tripMin!=null?q.tripMin:0;
 $("qDistKm").value=q.distKm!=null?q.distKm:0;
 if($("qGas"))$("qGas").value=q.gas!=null?q.gas:0;
 if($("qProvCost"))$("qProvCost").value=q.provCost!=null?q.provCost:(q.tech==="provider"?(+q.mat||0):0);
 if($("qProvKm"))$("qProvKm").value=q.provKm!=null?q.provKm:(q.tech==="provider"?(+q.distKm||0):0);
 if($("qProvGas"))$("qProvGas").value=q.provGas!=null?q.provGas:(q.tech==="provider"?(+q.gas||0):0);
 if($("qSvcBaseCost"))$("qSvcBaseCost").value=q.svcBaseCost!=null?q.svcBaseCost:0;
 svcDynExtras=Array.isArray(q.svcDynExtras)?q.svcDynExtras.map(function(ex){return {id:ex.id||uid(),name:ex.name||"",price:+ex.price||0,checked:!!ex.checked}}):[];
 extraProcs=Array.isArray(q.extraProcs)?q.extraProcs.map(function(ep){return Object.assign({},ep)}):[];
 renderQuoteSvcExtras();renderQuoteExtraProcs();
 applyMaestroDefaultsToQuote(true);
 if(q.packCost!=null&&$("qPackCost"))$("qPackCost").value=q.packCost;
 if(q.wastePct!=null&&$("qWastePct"))$("qWastePct").value=q.wastePct;
 if(q.discPct!=null&&$("qDiscPct"))$("qDiscPct").value=q.discPct;
 if(q.useUrg!=null&&$("qUseUrg"))$("qUseUrg").checked=!!q.useUrg;
 if(q.urgPct!=null&&$("qUrgPct"))$("qUrgPct").value=q.urgPct;
 if(q.useTax!=null&&$("qUseTax"))$("qUseTax").checked=!!q.useTax;
 if(q.taxPct!=null&&$("qTaxPct"))$("qTaxPct").value=q.taxPct;
 if(q.useTerm!=null&&$("qUseTerm"))$("qUseTerm").checked=!!q.useTerm;
 if(q.termPct!=null&&$("qTermPct"))$("qTermPct").value=q.termPct;
 if(q.useFixed!=null&&$("qUseFixed"))$("qUseFixed").checked=!!q.useFixed;
 setSupply(q.supply||"stock",true);
 $("qMar").value=q.mar!=null?q.mar:42;$("qDepPct").value=q.depPct!=null?q.depPct:50;
 $("qDue").value=q.due||"";
 if(q.client)$("qCli").value=q.client;
 calc();quoteTab("calc");goStep(3);toast("Cotización cargada en el calculador");
}
function confirmSavedQuote(id){
 var q=db.quotes.filter(function(x){return x.id===id})[0];if(!q||q.status==="Confirmada")return;
 q.status="Confirmada";
 applyConfirmedQuote(q,!!q.wantDeduct);
 save();refreshCounts();renderQuotes();renderProdCobros();renderInv();toast("Venta confirmada · registrada en Cobros");
}
function waSavedQuote(id){
 var q=db.quotes.filter(function(x){return x.id===id})[0];if(!q)return;
 var c=db.clients.filter(function(x){return x.name===q.client})[0];
 var num=c?formatWa(c.phone):"";
 var txt=q.msg||("Hola "+q.client+", te comparto tu cotización "+q.folio+": "+q.product+" — Total "+mx(q.total));
 window.open("https://wa.me/"+(num||"")+"?text="+encodeURIComponent(txt),"_blank");
}
function delQuote(id){
 var q=db.quotes.filter(function(x){return x.id===id})[0];
 confirmAction("Eliminar registro","¿Seguro que deseas eliminar "+(q?(q.folio||"esta cotización"):"este registro")+" del historial?","Eliminar",function(){
  db.quotes=db.quotes.filter(function(x){return x.id!==id});save();renderQuotes();toast("Registro eliminado");
 });
}
/* QR OFFLINE ISO/IEC 18004 (V1-V6, ECC L, Byte) */
function makeQrMatrix(text){
 var bytes=[];
 for(var i=0;i<text.length;i++){
  var c=text.charCodeAt(i);
  if(c<128)bytes.push(c);
  else if(c<2048){bytes.push(192|(c>>6),128|(c&63))}
  else{bytes.push(224|(c>>12),128|((c>>6)&63),128|(c&63))}
 }
 var specs=[null,
  {sz:21,data:19,ec:7,blocks:1,align:[]},
  {sz:25,data:34,ec:10,blocks:1,align:[6,18]},
  {sz:29,data:55,ec:15,blocks:1,align:[6,22]},
  {sz:33,data:80,ec:20,blocks:1,align:[6,26]},
  {sz:37,data:108,ec:26,blocks:1,align:[6,30]},
  {sz:41,data:136,ec:18,blocks:2,align:[6,34]}
 ];
 var ver=0;
 for(var v=1;v<=6;v++)if(bytes.length+2<=specs[v].data){ver=v;break}
 if(!ver)return null;
 var sp=specs[ver],sz=sp.sz,bits=[];
 function pushB(val,len){for(var k=len-1;k>=0;k--)bits.push((val>>k)&1)}
 pushB(4,4);pushB(bytes.length,8);
 for(var i=0;i<bytes.length;i++)pushB(bytes[i],8);
 var cap=sp.data*8;
 for(var t=0;t<4&&bits.length<cap;t++)bits.push(0);
 while(bits.length%8)bits.push(0);
 var cw=[];
 for(var i=0;i<bits.length;i+=8){var b=0;for(var k=0;k<8;k++)b=(b<<1)|bits[i+k];cw.push(b)}
 var pad=[0xec,0x11],pi=0;
 while(cw.length<sp.data){cw.push(pad[pi]);pi^=1}
 var exp=new Array(512),log=new Array(256),x=1;
 for(var i=0;i<255;i++){exp[i]=x;log[x]=i;x<<=1;if(x&256)x^=0x11d}
 for(var i=255;i<512;i++)exp[i]=exp[i-255];
 function gMul(a,b){return (a&&b)?exp[log[a]+log[b]]:0}
 function rsGen(deg){
  var p=[1];
  for(var i=0;i<deg;i++){
   var nx=[];for(var z=0;z<=p.length;z++)nx.push(0);
   for(var j=0;j<p.length;j++){nx[j]^=p[j];nx[j+1]^=gMul(p[j],exp[i])}
   p=nx;
  }
  return p;
 }
 function rsEnc(data,ecLen){
  var gen=rsGen(ecLen),res=data.slice();
  for(var z=0;z<ecLen;z++)res.push(0);
  for(var i=0;i<data.length;i++){var co=res[i];if(co)for(var j=0;j<gen.length;j++)res[i+j]^=gMul(gen[j],co)}
  return res.slice(data.length);
 }
 var blkD=sp.data/sp.blocks,dB=[],eB=[];
 for(var b=0;b<sp.blocks;b++){var sl=cw.slice(b*blkD,(b+1)*blkD);dB.push(sl);eB.push(rsEnc(sl,sp.ec))}
 var stream=[];
 for(var i=0;i<blkD;i++)for(var b=0;b<sp.blocks;b++)stream.push(dB[b][i]);
 for(var i=0;i<sp.ec;i++)for(var b=0;b<sp.blocks;b++)stream.push(eB[b][i]);
 var m=[],fn=[];
 for(var r=0;r<sz;r++){var mr=[],fr=[];for(var c=0;c<sz;c++){mr.push(0);fr.push(false)}m.push(mr);fn.push(fr)}
 function setF(r,c,v){if(r>=0&&r<sz&&c>=0&&c<sz){m[r][c]=v?1:0;fn[r][c]=true}}
 function finder(r0,c0){
  for(var dr=-1;dr<=7;dr++)for(var dc=-1;dc<=7;dc++){
   var r=r0+dr,c=c0+dc;if(r<0||r>=sz||c<0||c>=sz)continue;
   var in7=dr>=0&&dr<=6&&dc>=0&&dc<=6,ring=dr===0||dr===6||dc===0||dc===6,core=dr>=2&&dr<=4&&dc>=2&&dc<=4;
   setF(r,c,in7&&(ring||core));
  }
 }
 finder(0,0);finder(0,sz-7);finder(sz-7,0);
 for(var i=8;i<sz-8;i++){setF(6,i,i%2===0);setF(i,6,i%2===0)}
 if(sp.align.length){
  var ac=sp.align[1];
  for(var dr=-2;dr<=2;dr++)for(var dc=-2;dc<=2;dc++)setF(ac+dr,ac+dc,Math.abs(dr)===2||Math.abs(dc)===2||(dr===0&&dc===0));
 }
 for(var i=0;i<=8;i++){if(!fn[8][i])setF(8,i,0);if(!fn[i][8])setF(i,8,0)}
 for(var i=sz-8;i<sz;i++){setF(8,i,0);setF(i,8,0)}
 setF(sz-8,8,1);
 var bIdx=0,totB=stream.length*8,up=true;
 for(var col=sz-1;col>=1;col-=2){
  if(col===6)col--;
  for(var step=0;step<sz;step++){
   var row=up?(sz-1-step):step;
   for(var dx=0;dx<2;dx++){
    var c=col-dx;
    if(!fn[row][c]){
     var bit=bIdx<totB?((stream[bIdx>>3]>>(7-(bIdx&7)))&1):0;bIdx++;
     m[row][c]=((row+c)%2===0)?(bit^1):bit;
    }
   }
  }
  up=!up;
 }
 var fData=(1<<3)|0,rem=fData<<10;
 for(var i=14;i>=10;i--)if((rem>>i)&1)rem^=(0x537<<(i-10));
 var fmt=((fData<<10)|rem)^0x5412,fb=[];
 for(var i=0;i<15;i++)fb.push((fmt>>i)&1);
 var c1=[[8,0],[8,1],[8,2],[8,3],[8,4],[8,5],[8,7],[8,8],[7,8],[5,8],[4,8],[3,8],[2,8],[1,8],[0,8]];
 for(var i=0;i<15;i++)m[c1[i][0]][c1[i][1]]=fb[14-i];
 for(var i=0;i<7;i++)m[sz-1-i][8]=fb[14-i];
 for(var i=0;i<8;i++)m[8][sz-8+i]=fb[7-i];
 return m;
}
function getCatalogQrUrl(){
 var custom=(db.settings&&db.settings.catalogUrl||"").trim();
 if(custom)return custom;
 if(isHostedWeb())return location.origin;
 if(location.protocol.indexOf("http")===0)return location.origin+location.pathname.replace(/admin\.html$/i,"index.html");
 return "https://nothink.cc";
}
function drawQrOnCtx(ctx,text,x,y,size,fg){
 var mat=makeQrMatrix(text);if(!mat)return false;
 var n=mat.length,q=2,cell=size/(n+q*2);
 ctx.fillStyle="#ffffff";ctx.fillRect(x,y,size,size);
 ctx.fillStyle=fg||"#18191d";
 for(var r=0;r<n;r++)for(var c=0;c<n;c++){
  if(mat[r][c])ctx.fillRect(x+(c+q)*cell,y+(r+q)*cell,Math.ceil(cell),Math.ceil(cell));
 }
 return true;
}
function qrDataUrl(text,size){
 var cv=document.createElement("canvas");cv.width=size||180;cv.height=size||180;
 if(!drawQrOnCtx(cv.getContext("2d"),text,0,0,cv.width,"#18191d"))return "";
 return cv.toDataURL("image/png");
}
function hasTicketBankInfo(){
 return !!(db.settings.ticketBank!==false&&(db.settings.bank||db.settings.clabe||db.settings.holder));
}
function publicTechniqueName(q){
 var t=(q&&q.tech)||"laser";
 if(t==="service"||(q&&q.serviceType==="mirror"))return "Renta de espejo personalizado";
 var ct=machineCalcType(t);
 if(ct==="vinyl"){
  var vm=(q&&q.vinylMode)||"epson";
  if(vm==="dtf")return "Impresión DTF";
  if(vm==="roll")return "Corte en vinil (plotter)";
  return "Impresión y corte de stickers";
 }
 if(ct==="3d")return "Impresión 3D";
 var m=getMachine(t),ic=m?m.icon:"laser";
 if(ic==="laser"||t==="laser")return "Grabado láser";
 if(ic==="press")return "Sublimación";
 if(ic==="cnc")return "Corte CNC";
 if(ic==="sewing")return "Bordado personalizado";
 if(ic==="printer")return "Impresión personalizada";
 return "Personalización";
}
function publicSummaryNote(q){
 var parts=[];
 if(q&&q.color)parts.push("Color: "+q.color);
 var raw=String((q&&q.summaryNote)||"").trim();
 if(raw){
  if(/quedan .*g|bobina/i.test(raw)){
   raw="";
  }else{
   var macs=db.machines||[];
   for(var i=0;i<macs.length;i++){
    if(macs[i].name)raw=raw.split(macs[i].name).join("");
   }
   raw=raw.replace(/\b(atomstack(\s*a10\s*pro)?|cricut(\s*explore\s*air\s*2)?|bambu\s*lab(\s*a1)?|epson|grabado\s*l[aá]ser|impresi[oó]n\s*3d|impresi[oó]n\s*dtf|corte\s*en\s*vinil|vinil\s*de\s*corte|t[eé]cnica)\b/ig,"").replace(/\s{2,}/g," ").replace(/^\s*[·\-–]\s*/,"").trim();
  }
  if(raw)parts.push(raw);
 }
 return parts.join(" · ");
}
function buildPrintHtml(q){
 var today=q.dateIso?parseLocalDate(q.dateIso):new Date();
 var validUntil=new Date(today.getTime()+(+db.settings.days||7)*86400000);
 var validDateLong=validUntil.toLocaleDateString("es-MX",{day:"2-digit",month:"long",year:"numeric"});
 var qty=Math.max(1,+q.qty||1),tot=+q.total||0,unit=tot/qty;
 var depPct=q.depPct!=null?+q.depPct:50,dep=tot*(depPct/100),bal=tot-dep;
 var c=db.clients.filter(function(x){return x.name===q.client})[0];
 var docType=q.status==="Confirmada"?"NOTA DE PEDIDO":"COTIZACIÓN FORMAL";
 var curCode=getAdminCurrency();
 var pubNote=publicSummaryNote(q);
 var accRaw=cssVar("--a")||"#16130F";
 var pAcc=hexLum(accRaw)>0.55?"#16130F":accRaw;
 var logoHtml=db.settings.avatar?'<img class="pslogo" src="'+db.settings.avatar+'" alt="Logo">':"";
 var socialHtml=db.settings.social?' · '+esc(db.settings.social):"";
 var showBank=hasTicketBankInfo(),showQr=db.settings.ticketQr!==false;
 var qrSrc=showQr?qrDataUrl(getCatalogQrUrl(),180):"";
 var proBlock="";
 if(showBank||qrSrc){
  proBlock='<div class="pspro">'+
  (showBank?'<div class="psbank"><div style="font-size:10px;text-transform:uppercase;color:#555;font-weight:800;letter-spacing:.06em;margin-bottom:3px">Datos para transferencia (anticipo)</div>'+
   (db.settings.bank?'<div><b>Banco:</b> '+esc(db.settings.bank)+'</div>':'')+
   (db.settings.holder?'<div><b>Titular:</b> '+esc(db.settings.holder)+'</div>':'')+
   (db.settings.clabe?'<div><b>CLABE / Tarjeta:</b> <span style="font-family:monospace;font-weight:700">'+esc(db.settings.clabe)+'</span></div>':'')+
  '</div>':'<div></div>')+
  (qrSrc?'<div class="psqr"><div style="font-size:10.5px;color:#4b5563"><b style="color:#16130F;display:block;font-size:11.5px">Explora nuestro catálogo</b>Escanea el código QR<br>para ver productos y precios</div><img src="'+qrSrc+'" alt="QR Catálogo"></div>':'')+
  '</div>';
 }
 return '<div class="ps-doc" style="--p-acc:'+pAcc+'">'+
 '<div class="psh"><div class="psh-l">'+logoHtml+'<div><div class="psb">'+esc(db.settings.name)+'</div>'+
 '<span class="psbadge">'+docType+'</span>'+
 '<div class="psm">Emprendimiento creativo · Personalización y fabricación</div>'+
 '<div class="psm">WhatsApp: '+esc(db.settings.wa||"—")+socialHtml+'</div></div></div>'+
 '<div class="psbox"><div style="font-size:10px;text-transform:uppercase;color:#555;font-weight:800;letter-spacing:.08em">Folio de referencia</div>'+
 '<div style="font-size:20px;font-weight:800;margin-top:2px;color:#16130F">'+esc(q.folio||"NT-0000")+'</div>'+
 '<div class="psm">Emisión: '+today.toLocaleDateString("es-MX",{day:"2-digit",month:"long",year:"numeric"})+'</div>'+
 '<div class="psm">Vigencia: '+validDateLong+'</div></div></div>'+
 '<div class="psg"><div><div class="psm" style="text-transform:uppercase;font-weight:800;letter-spacing:.06em">Datos del cliente</div>'+
 '<div style="font-weight:800;font-size:14.5px;margin-top:4px;color:#16130F">'+esc(q.client||"Cliente")+'</div>'+
 (c&&c.phone?'<div class="psm">Teléfono / WhatsApp: '+esc(c.phone)+'</div>':'')+
 (c&&c.tier?'<div class="psm">Segmento: '+esc(c.tier)+'</div>':'')+
 '</div><div><div class="psm" style="text-transform:uppercase;font-weight:800;letter-spacing:.06em">Detalles de entrega</div>'+
 '<div style="font-weight:700;margin-top:4px;color:#16130F">'+(q.due?parseLocalDate(q.due).toLocaleDateString("es-MX",{day:"2-digit",month:"long",year:"numeric"}):"Por confirmar al recibir anticipo")+'</div>'+
 '<div class="psm">Estado: '+esc(q.status||"Cotización")+'</div></div></div>'+
 '<table class="pst"><thead><tr><th style="width:70px;text-align:center">Cant.</th><th>Descripción del concepto</th><th style="text-align:right">Precio Unit.</th><th style="text-align:right">Importe</th></tr></thead>'+
 '<tbody><tr><td style="text-align:center;font-weight:700">'+qty+'</td>'+
 '<td><b>'+esc(q.product||"Servicio personalizado")+'</b>'+(pubNote?'<div style="color:#4b5563;font-size:11px;margin-top:3px">'+esc(pubNote)+'</div>':'')+'</td>'+
 '<td style="text-align:right">'+mx(unit)+'</td>'+
 '<td style="text-align:right"><b>'+mx(tot)+'</b></td></tr></tbody></table>'+
 '<div class="pss">'+
 '<div class="psr"><span>Subtotal</span><b>'+mx(tot)+'</b></div>'+
 '<div class="psr tot"><span>Total '+curCode+'</span><span>'+mx(tot)+'</span></div>'+
 (depPct>0?'<div class="psr" style="margin-top:6px"><span>Anticipo requerido ('+depPct+'%)</span><b>'+mx(dep)+'</b></div>':'')+
 (depPct>0&&depPct<100?'<div class="psr" style="border:0"><span>Saldo contra entrega</span><b>'+mx(bal)+'</b></div>':'')+
 '</div>'+proBlock+
 '<div class="pscond"><b>Vigencia de la cotización:</b><br>'+
 'Esta es una cotización informativa en '+curCode+' con vigencia al <b>'+validDateLong+'</b>.<br>'+
 'El tiempo de entrega comienza al confirmar diseño y anticipo. Documento de presupuesto sin valor fiscal.</div>'+
 '<div class="psf"><span>Documento digital generado por '+esc(db.settings.name)+'</span><span>Folio '+esc(q.folio||"")+' · '+APP_VERSION+'</span></div>'+
 '</div>';
}
function printQuoteObj(q){
 var prevTitle=document.title;
 document.title="Cotizacion-Formal-"+(q.folio||"Nothink");
 var sheet=$("printSheet");
 sheet.innerHTML=buildPrintHtml(q);
 var fired=false;
 function doPrint(){
  if(fired)return;fired=true;
  window.print();
  setTimeout(function(){document.title=prevTitle},1000);
 }
 window.addEventListener("afterprint",function onAp(){
  window.removeEventListener("afterprint",onAp);
  document.title=prevTitle;
 });
 var imgs=sheet.querySelectorAll("img");
 if(!imgs.length){requestAnimationFrame(doPrint);return}
 var left=imgs.length;
 function oneDone(){left--;if(left<=0)doPrint()}
 for(var i=0;i<imgs.length;i++){
  if(imgs[i].complete)oneDone();
  else{imgs[i].addEventListener("load",oneDone,{once:true});imgs[i].addEventListener("error",oneDone,{once:true})}
 }
 setTimeout(doPrint,350);
}
function printCurrentQuote(){printQuoteObj(currentQuoteSnapshot())}
function printSavedQuote(id){
 var q=db.quotes.filter(function(x){return x.id===id})[0];if(!q)return;
 printQuoteObj(q);
}
function rrect(ctx,x,y,w,h,r){
 if(typeof ctx.roundRect==="function"){ctx.beginPath();ctx.roundRect(x,y,w,h,r);return}
 var rad=Array.isArray(r)?r[0]:r;
 ctx.beginPath();ctx.moveTo(x+rad,y);ctx.lineTo(x+w-rad,y);ctx.quadraticCurveTo(x+w,y,x+w,y+rad);
 ctx.lineTo(x+w,y+h-rad);ctx.quadraticCurveTo(x+w,y+h,x+w-rad,y+h);
 ctx.lineTo(x+rad,y+h);ctx.quadraticCurveTo(x,y+h,x,y+h-rad);
 ctx.lineTo(x,y+rad);ctx.quadraticCurveTo(x,y,x+rad,y);ctx.closePath();
}
function downloadQuoteJpeg(q){
 if(db.settings.avatar){
  var done=false;
  var finish=function(imgEl){if(done)return;done=true;renderQuoteJpegCanvas(q,imgEl,false)};
  var img=new Image();
  if(/^https?:/i.test(db.settings.avatar))img.crossOrigin="anonymous";
  img.onload=function(){finish(img)};
  img.onerror=function(){finish(null)};
  img.src=db.settings.avatar;
  setTimeout(function(){finish(null)},2500);
 }else renderQuoteJpegCanvas(q,null,false);
}
function renderQuoteJpegCanvas(q,logoImg,_noLogoRetry){
 var showBank=hasTicketBankInfo(),showQr=db.settings.ticketQr!==false;
 var hasProBlock=showBank||showQr;
 var cv=document.createElement("canvas"),W=900,H=hasProBlock?1260:1080;
 cv.width=W;cv.height=H;
 var ctx=cv.getContext("2d");
 var accRaw=cssVar("--a")||"#16130F";
 var acc=accRaw;
 var fgHead=hexLum(acc)>0.45?"#16130F":"#ffffff";
 var fgSub=hexLum(acc)>0.45?"rgba(22,19,15,0.78)":"rgba(255,255,255,0.86)";
 var accText=hexLum(acc)>0.55?"#16130F":acc;
 var curCode=getAdminCurrency();
 var today=q.dateIso?parseLocalDate(q.dateIso):new Date();
 var validUntil=new Date(today.getTime()+(+db.settings.days||7)*86400000);
 var qty=Math.max(1,+q.qty||1),tot=+q.total||0,unit=tot/qty;
 var depPct=q.depPct!=null?+q.depPct:50,dep=tot*(depPct/100),bal=tot-dep;
 var c=db.clients.filter(function(x){return x.name===q.client})[0];
 var docType=q.status==="Confirmada"?"TICKET DIGITAL · NOTA DE PEDIDO":"TICKET DIGITAL · NOTA DE COTIZACIÓN";

 // Background card
 ctx.fillStyle="#f4f5f7";ctx.fillRect(0,0,W,H);
 ctx.fillStyle="#ffffff";
 rrect(ctx,36,36,W-72,H-72,26);ctx.fill();
 ctx.strokeStyle="#e2e5ea";ctx.lineWidth=2;ctx.stroke();

 // Top accent band
 ctx.fillStyle=acc;
 rrect(ctx,36,36,W-72,158,[26,26,0,0]);ctx.fill();

 // Real Logo / Monogram on top left
 var textX=76;
 if(logoImg){
  try{
   ctx.save();
   rrect(ctx,74,66,94,94,22);ctx.clip();
   ctx.drawImage(logoImg,74,66,94,94);
   ctx.restore();
   ctx.strokeStyle=hexLum(acc)>0.45?"rgba(22,19,15,0.28)":"rgba(255,255,255,0.4)";ctx.lineWidth=2;rrect(ctx,74,66,94,94,22);ctx.stroke();
   textX=188;
  }catch(e){}
 }
 ctx.fillStyle=fgHead;ctx.font="800 36px Archivo, Arial, sans-serif";ctx.textAlign="left";
 ctx.fillText((db.settings.name||"Nothink").slice(0,20),textX,106);
 ctx.fillStyle=fgSub;ctx.font="700 14.5px Archivo, Arial, sans-serif";
 ctx.fillText(docType,textX,136);
 ctx.fillStyle=fgSub;ctx.font="600 14px Archivo, Arial, sans-serif";
 var contactLine="WhatsApp: "+(db.settings.wa||"—")+(db.settings.social?"  ·  "+db.settings.social:"");
 ctx.fillText(contactLine.slice(0,48),textX,164);

 // Folio badge on top right
 ctx.textAlign="right";
 ctx.fillStyle=fgSub;ctx.font="700 13px Archivo, Arial, sans-serif";
 ctx.fillText("FOLIO",W-76,94);
 ctx.fillStyle=fgHead;ctx.font="800 30px Archivo, Arial, sans-serif";
 ctx.fillText(q.folio||"NT-0000",W-76,130);
 ctx.fillStyle=fgSub;ctx.font="500 14px Archivo, Arial, sans-serif";
 ctx.fillText(today.toLocaleDateString("es-MX",{day:"2-digit",month:"short",year:"numeric"}),W-76,160);

 // Client & Delivery info box
 var y=224;
 ctx.fillStyle="#f8f9fb";
 rrect(ctx,76,y,W-152,138,16);ctx.fill();
 ctx.strokeStyle="#e7eaef";ctx.lineWidth=1.5;ctx.stroke();
 ctx.textAlign="left";
 ctx.fillStyle="#707580";ctx.font="800 12px Archivo, Arial, sans-serif";
 ctx.fillText("CLIENTE",102,y+34);
 ctx.fillText("ENTREGA TENTATIVA",W/2+20,y+34);
 ctx.fillStyle="#18191d";ctx.font="800 22px Archivo, Arial, sans-serif";
 ctx.fillText((q.client||"Cliente").slice(0,26),102,y+66);
 ctx.font="700 18px Archivo, Arial, sans-serif";
 var dueStr=q.due?parseLocalDate(q.due).toLocaleDateString("es-MX",{day:"2-digit",month:"short",year:"numeric"}):"Por confirmar";
 ctx.fillText(dueStr,W/2+20,y+66);
 var pubNote=publicSummaryNote(q);
 ctx.fillStyle="#5f6470";ctx.font="500 15px Archivo, Arial, sans-serif";
 ctx.fillText(c&&c.phone?"Tel: "+c.phone:"Pedido personalizado",102,y+100);
 ctx.fillText("Vigencia: "+validUntil.toLocaleDateString("es-MX",{day:"2-digit",month:"short",year:"numeric"}),W/2+20,y+100);

 // Table header
 y=406;
 ctx.fillStyle="#707580";ctx.font="800 13px Archivo, Arial, sans-serif";
 ctx.textAlign="left";ctx.fillText("CONCEPTO",76,y);
 ctx.textAlign="center";ctx.fillText("CANT.",540,y);
 ctx.textAlign="right";ctx.fillText("UNITARIO",690,y);ctx.fillText("IMPORTE",W-76,y);
 ctx.strokeStyle="#18191d";ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(76,y+14);ctx.lineTo(W-76,y+14);ctx.stroke();

 // Item row
 y+=52;
 ctx.textAlign="left";ctx.fillStyle="#18191d";ctx.font="700 20px Archivo, Arial, sans-serif";
 var prodTxt=String(q.product||"Servicio personalizado");
 var line1=prodTxt.slice(0,32),line2=prodTxt.length>32?prodTxt.slice(32,64):"";
 ctx.fillText(line1,76,y);
 if(line2)ctx.fillText(line2,76,y+26);
 if(pubNote){
  ctx.fillStyle="#6c717d";ctx.font="500 15px Archivo, Arial, sans-serif";
  ctx.fillText(pubNote.slice(0,48),76,y+(line2?54:30));
 }
 ctx.fillStyle="#18191d";ctx.font="700 20px Archivo, Arial, sans-serif";
 ctx.textAlign="center";ctx.fillText(String(qty),540,y);
 ctx.textAlign="right";ctx.fillText(mx(unit),690,y);
 ctx.font="800 21px Archivo, Arial, sans-serif";ctx.fillText(mx(tot),W-76,y);

 // Divider dashed line
 y+=95;
 ctx.save();ctx.setLineDash([7,6]);ctx.strokeStyle="#cfd5de";ctx.lineWidth=2;
 ctx.beginPath();ctx.moveTo(76,y);ctx.lineTo(W-76,y);ctx.stroke();ctx.restore();

 // Totals block
 y+=48;
 function tRow(label,val,big,color){
  ctx.textAlign="left";ctx.fillStyle=big?"#18191d":"#5f6470";
  ctx.font=(big?"800 24px":"600 18px")+" Archivo, Arial, sans-serif";ctx.fillText(label,76,y);
  ctx.textAlign="right";ctx.fillStyle=color||"#18191d";
  ctx.font=(big?"800 32px":"700 20px")+" Archivo, Arial, sans-serif";ctx.fillText(val,W-76,y);
  y+=big?52:38;
 }
 tRow("Subtotal",mx(tot),false);
 tRow("TOTAL "+curCode,mx(tot),true,accText);
 if(depPct>0){
  tRow("Anticipo para iniciar ("+depPct+"%)",mx(dep),false,"#14805b");
  if(depPct<100)tRow("Saldo contra entrega",mx(bal),false,"#18191d");
 }

 // Bank Transfer & Scannable Catalog QR block
 if(hasProBlock){
  var py=H-385;
  ctx.fillStyle="#f8f9fb";
  rrect(ctx,76,py,W-152,164,18);ctx.fill();
  ctx.strokeStyle="#e5e9f0";ctx.lineWidth=1.5;ctx.stroke();
  if(showBank){
   ctx.textAlign="left";
   ctx.fillStyle=accText;ctx.font="800 12.5px Archivo, Arial, sans-serif";
   ctx.fillText("DATOS PARA TRANSFERENCIA (ANTICIPO)",102,py+34);
   var by=py+64;
   ctx.fillStyle="#18191d";ctx.font="700 17px Archivo, Arial, sans-serif";
   if(db.settings.bank){ctx.fillText("Banco: "+db.settings.bank,102,by);by+=28}
   if(db.settings.holder){ctx.fillStyle="#4b505c";ctx.font="600 15.5px Archivo, Arial, sans-serif";ctx.fillText("Titular: "+db.settings.holder,102,by);by+=28}
   if(db.settings.clabe){ctx.fillStyle="#18191d";ctx.font="800 16.5px monospace";ctx.fillText("CLABE: "+db.settings.clabe,102,by)}
  }else if(showQr){
   ctx.textAlign="left";
   ctx.fillStyle=accText;ctx.font="800 13px Archivo, Arial, sans-serif";
   ctx.fillText("CATÁLOGO EN LÍNEA",102,py+48);
   ctx.fillStyle="#18191d";ctx.font="800 21px Archivo, Arial, sans-serif";
   ctx.fillText("Escanea para ver más productos",102,py+82);
   ctx.fillStyle="#5f6470";ctx.font="500 14.5px Archivo, Arial, sans-serif";
   ctx.fillText("Precios actualizados y pedidos por WhatsApp.",102,py+112);
  }
  if(showQr){
   var qrSize=128,qx=W-76-qrSize-20,qy=py+18;
   drawQrOnCtx(ctx,getCatalogQrUrl(),qx,qy,qrSize,"#18191d");
   ctx.strokeStyle="#dfe4ec";ctx.lineWidth=1.5;ctx.strokeRect(qx,qy,qrSize,qrSize);
  }
 }

 // Bottom note box
 y=H-196;
 ctx.fillStyle="#f8f9fb";
 rrect(ctx,76,y,W-152,112,14);ctx.fill();
 ctx.textAlign="center";
 ctx.fillStyle="#18191d";ctx.font="700 16px Archivo, Arial, sans-serif";
 ctx.fillText("¡Gracias por tu preferencia!",W/2,y+36);
 ctx.fillStyle="#6c717d";ctx.font="500 13.5px Archivo, Arial, sans-serif";
 ctx.fillText("Nota digital de cotización / pedido · Vigencia "+(db.settings.days||7)+" días · Documento sin valor fiscal",W/2,y+64);
 ctx.fillText((db.settings.name||"Nothink")+" · WhatsApp: "+(db.settings.wa||"—")+(db.settings.social?" · "+db.settings.social:""),W/2,y+90);

 var fileName="Ticket-Digital-"+(q.folio||"Cotizacion")+".jpg";
 function triggerHref(url,revoke){
  var a=document.createElement("a");
  a.href=url;a.download=fileName;a.style.display="none";
  document.body.appendChild(a);a.click();
  setTimeout(function(){if(a.parentNode)a.parentNode.removeChild(a);if(revoke)URL.revokeObjectURL(url)},400);
  toast("Ticket Digital descargado ✓");
 }
 try{
  if(typeof cv.toBlob==="function"){
   cv.toBlob(function(blob){
    if(blob){triggerHref(URL.createObjectURL(blob),true);return}
    try{triggerHref(cv.toDataURL("image/jpeg",0.94),false)}catch(e2){
     if(logoImg&&!_noLogoRetry)renderQuoteJpegCanvas(q,null,true);
     else toast("No se pudo generar el Ticket Digital");
    }
   },"image/jpeg",0.94);
  }else{
   triggerHref(cv.toDataURL("image/jpeg",0.94),false);
  }
 }catch(err){
  if(logoImg&&!_noLogoRetry){renderQuoteJpegCanvas(q,null,true);return}
  toast("No se pudo descargar el Ticket Digital");
 }
}
function downloadCurrentJpeg(){downloadQuoteJpeg(currentQuoteSnapshot())}
function downloadSavedJpeg(id){
 var q=db.quotes.filter(function(x){return x.id===id})[0];if(!q)return;
 downloadQuoteJpeg(q);
}

/* GASTOS EDITORIAL COMPLETO */
var editRec=null;
function expTab(k,btn){
 var bs=document.querySelectorAll("#expStrip [data-exp]");
 for(var i=0;i<bs.length;i++)bs[i].classList.toggle("on",bs[i].getAttribute("data-exp")===k);
 var ps=document.querySelectorAll("#v-expenses .exp-panel");
 for(var j=0;j<ps.length;j++){
  var on=ps[j].id==="e-"+k;
  ps[j].classList.remove("on");
  if(on){void ps[j].offsetWidth;ps[j].classList.add("on")}
 }
 var hideExpTools=(k==="cobros");
 if($("expPeriodBtn"))$("expPeriodBtn").style.display=hideExpTools?"none":"inline-grid";
 if($("expAddBtn"))$("expAddBtn").style.display=hideExpTools?"none":"inline-grid";
 if(hideExpTools&&$("expPeriodTray"))$("expPeriodTray").classList.remove("on");
 if(k==="cobros")renderProdCobros();
 if(k==="charts"){renderExpenseCharts();setTimeout(animBars,60)}
 if(k==="fixed")renderRecurringExpenses();
}
function expPeriodBounds(){
 var mode=$("expPeriod")?$("expPeriod").value:"all";
 var now=new Date(),y=now.getFullYear(),m=now.getMonth();
 var curYm=now.toISOString().slice(0,7);
 var prevD=new Date(y,m-1,1),prevYm=prevD.toISOString().slice(0,7);
 var m3D=new Date(y,m-2,1),m3Ym=m3D.toISOString().slice(0,7);
 return {mode:mode,curYm:curYm,prevYm:prevYm,m3Ym:m3Ym};
}
function matchesExpPeriod(dateIso,pb){
 var ym=String(dateIso||"").slice(0,7);
 if(pb.mode==="month")return ym===pb.curYm;
 if(pb.mode==="prev")return ym===pb.prevYm;
 if(pb.mode==="3m")return ym>=pb.m3Ym&&ym<=pb.curYm;
 return true;
}
function getFilteredExpenses(){
 var q=($("expSearch")?$("expSearch").value:"").toLowerCase().trim();
 var fl=$("expFilter")?$("expFilter").value:"all";
 var tf=$("expTechFilter")?$("expTechFilter").value:"all";
 var pf=$("expPayFilter")?$("expPayFilter").value:"all";
 var pb=expPeriodBounds();
 return (db.expenses||[]).filter(function(e){
  if(!matchesExpPeriod(e.dateIso,pb))return false;
  if(fl!=="all"&&e.category!==fl)return false;
  if(tf!=="all"&&(e.tech||"general")!==tf)return false;
  if(pf!=="all"&&(e.payMethod||"Transferencia")!==pf)return false;
  if(q&&(e.concept+" "+e.category+" "+techName(e.tech)+" "+(e.provider||"")+" "+(e.payMethod||"")+" "+(e.notes||"")).toLowerCase().indexOf(q)<0)return false;
  return true;
 }).slice().sort(function(a,b){return String(b.dateIso||"").localeCompare(String(a.dateIso||""))});
}
function renderExpMacPills(){
 var bar=$("expMacPills");if(!bar)return;
 var cur=$("expTechFilter")?$("expTechFilter").value:"all";
 var macs=db.machines||[];
 var html='<button class="mac-fpill'+(cur==="all"?" on":"")+'" type="button" onclick="setExpTechFilter(\'all\')">Todas</button>';
 html+=macs.map(function(m){
  var pCls=stationPastelClass(m);
  return '<button class="mac-fpill '+pCls+(cur===m.tech?" on":"")+'" type="button" onclick="setExpTechFilter(\''+esc(m.tech)+'\')">'+machineIconSvg(m.icon)+'<span>'+esc(m.name)+'</span></button>';
 }).join("");
 html+='<button class="mac-fpill st-pastel-peach'+(cur==="provider"?" on":"")+'" type="button" onclick="setExpTechFilter(\'provider\')">'+machineIconSvg("bag")+'<span>Proveedor</span></button>';
 html+='<button class="mac-fpill st-pastel-yellow'+(cur==="service"?" on":"")+'" type="button" onclick="setExpTechFilter(\'service\')">'+machineIconSvg("spark")+'<span>Servicios</span></button>';
 bar.innerHTML=html;
}
function setExpTechFilter(t){
 if($("expTechFilter"))$("expTechFilter").value=t||"all";
 renderExpenses();
}
function renderExpRowHtml(e){
 var dt=e.dateIso?parseLocalDate(e.dateIso).toLocaleDateString("es-MX",{day:"2-digit",month:"short",year:"numeric"}):"—";
 var lead=e.receipt?'<img class="prow-img" src="'+e.receipt+'" title="Ver comprobante" onclick="event.stopPropagation();viewReceipt(\''+e.id+'\')">':'<span class="prow-mark"><i class="prow-dot" style="background:var(--b)"></i></span>';
 var parts=[dt,e.category||"Otros"];
 if(e.provider)parts.push(e.provider);
 if(e.payMethod)parts.push(e.payMethod);
 if(e.invId&&e.invQty>0)parts.push("+"+e.invQty+" inv.");
 return '<div class="prow" style="cursor:pointer" onclick="openExpense(\''+e.id+'\')">'+
 '<div class="prow-l">'+lead+'<div class="prow-info"><div class="prow-name">'+esc(e.concept)+'</div>'+
 '<div class="prow-sub">'+esc(parts.join(" · "))+(e.notes?' — '+esc(e.notes):'')+'</div></div></div>'+
 '<div class="prow-r">'+(e.receipt?'<button class="gh sm" type="button" onclick="event.stopPropagation();viewReceipt(\''+e.id+'\')">Ticket</button>':'')+
 '<span class="prow-price" style="color:var(--b)">−'+mx(e.amount)+'</span>'+
 '<div class="prow-act"><button class="gh sm" type="button" onclick="event.stopPropagation();openExpense(\''+e.id+'\')">Editar</button>'+
 '<button class="gh sm" type="button" style="color:var(--b)" onclick="event.stopPropagation();delExpense(\''+e.id+'\')">×</button></div></div></div>';
}
function toggleExpPeriodTray(){
 var t=$("expPeriodTray");if(!t)return;
 t.classList.toggle("on");
 syncExpPeriodUI();
}
function setExpPeriodVal(val){
 if($("expPeriod"))$("expPeriod").value=val;
 if($("expPeriodTray"))$("expPeriodTray").classList.remove("on");
 renderExpenses();
}
function syncExpPeriodUI(){
 var val=$("expPeriod")?$("expPeriod").value:"all";
 var open=$("expPeriodTray")&&$("expPeriodTray").classList.contains("on");
 if($("expPeriodBtn"))$("expPeriodBtn").classList.toggle("on",open||val!=="all");
 var dot=$("expPeriodDot");
 if(dot)dot.className="inv-st-dot"+(val!=="all"?" ac":"");
 var ps=document.querySelectorAll("#expPeriodPills [data-ep]");
 for(var i=0;i<ps.length;i++)ps[i].classList.toggle("on",ps[i].getAttribute("data-ep")===val);
}
function renderExpenses(){
 renderExpMacPills();
 syncExpPeriodUI();
 var all=db.expenses||[];
 var pb=expPeriodBounds();
 var periodItems=all.filter(function(e){return matchesExpPeriod(e.dateIso,pb)});
 var periodSum=periodItems.reduce(function(a,e){return a+(+e.amount||0)},0);
 var curMonthSum=all.filter(function(e){return String(e.dateIso||"").slice(0,7)===pb.curYm}).reduce(function(a,e){return a+(+e.amount||0)},0);
 var totalSum=all.reduce(function(a,e){return a+(+e.amount||0)},0);
 var periodSales=confirmedQuotes().filter(function(q){return matchesExpPeriod(q.dateIso,pb)}).reduce(function(a,q){return a+(+q.total||0)},0);
 var ratio=periodSales>0?Math.round((periodSum/periodSales)*100):0;

 var byCat={};
 for(var i=0;i<periodItems.length;i++){var c=periodItems[i].category||"Otros";byCat[c]=(byCat[c]||0)+(+periodItems[i].amount||0)}
 var topCat="—",topVal=0;
 for(var k in byCat)if(byCat[k]>topVal){topVal=byCat[k];topCat=k}

 var lblMap={month:"Gastos este mes",prev:"Gastos mes pasado","3m":"Gastos (3 meses)",all:"Gastos (todo)"};
 if($("expPeriodLbl"))$("expPeriodLbl").textContent=lblMap[pb.mode]||"Gastos del periodo";
 if($("expMonth"))$("expMonth").textContent=mx(periodSum);
 if($("expSalesPct"))$("expSalesPct").innerHTML=periodSales>0?('<b>'+ratio+'%</b> de tus ventas ('+mx(periodSales)+')'):'Sin ventas en este periodo';
 if($("expTotal"))$("expTotal").textContent=mx(totalSum);
 if($("expCountNote"))$("expCountNote").textContent=all.length+" registro"+(all.length===1?"":"s")+" totales";
 if($("expTopCat"))$("expTopCat").textContent=topCat;
 if($("expTopAmt"))$("expTopAmt").textContent=topVal>0?mx(topVal)+" en el periodo":"Sin datos en periodo";

 var budget=Math.max(100,+db.settings.expBudget||4000);
 var bPct=Math.round((curMonthSum/budget)*100);
 var rem=budget-curMonthSum;
 if($("expBudgetVal"))$("expBudgetVal").textContent=mx(budget);
 if($("budDetail"))$("budDetail").textContent=mx(curMonthSum)+" gastados de "+mx(budget)+(rem>=0?" · te quedan "+mx(rem):" · excedido por "+mx(Math.abs(rem)));
 if($("budState")){
  $("budState").textContent=bPct+"%";
  $("budState").style.color=bPct>=100?"var(--b)":(bPct>=75?"var(--w)":"var(--g)");
 }
 if($("budBarFill")){
  $("budBarFill").style.width=Math.min(100,bPct)+"%";
  $("budBarFill").classList.toggle("wn",bPct>=75&&bPct<100);
  $("budBarFill").classList.toggle("bd",bPct>=100);
 }
 if($("expBudWrap"))$("expBudWrap").classList.toggle("is-over",bPct>=100);

 var list=getFilteredExpenses();
 var tf=$("expTechFilter")?$("expTechFilter").value:"all";
 if(!list.length){
  $("expRows").innerHTML='<div class="emp" style="background:none">'+(all.length?"Sin gastos que coincidan con el filtro o periodo.":"Aún no hay gastos registrados.")+'</div>';
 }else if(tf==="all"){
  var order=(db.machines||[]).map(function(m){return {k:m.tech,n:m.name,ico:m.icon}}).concat([{k:"service",n:"Servicios",ico:"spark"},{k:"general",n:"General / Emprendimiento",ico:"spark"}]);
  var out=[],usedKeys={};
  order.forEach(function(g){
   var items=list.filter(function(e){return (e.tech||"general")===g.k});
   if(!items.length)return;
   usedKeys[g.k]=true;
   var sub=items.reduce(function(s,e){return s+(+e.amount||0)},0);
   var mRef=(db.machines||[]).filter(function(x){return x.tech===g.k})[0];
   var pCls=g.k==="general"?"":stationPastelClass(g.k==="service"?"service":mRef);
   out.push('<div class="mac-grp-h"><div class="mac-grp-l"><span class="mac-grp-ico '+pCls+'">'+machineIconSvg(g.ico)+'</span><span class="mac-grp-t">'+esc(g.n)+'</span><span class="mac-grp-c">('+items.length+')</span></div><b class="mono" style="color:var(--b);font-size:12px">−'+mx(sub)+'</b></div><div class="oui-grp">'+items.map(renderExpRowHtml).join("")+'</div>');
  });
  var rest=list.filter(function(e){return !usedKeys[e.tech||"general"]});
  if(rest.length)out.push('<div class="oui-grp">'+rest.map(renderExpRowHtml).join("")+'</div>');
  $("expRows").innerHTML=out.join("");
 }else{
  $("expRows").innerHTML='<div class="oui-grp">'+list.map(renderExpRowHtml).join("")+'</div>';
 }

 renderRecurringExpenses();
 renderExpenseCharts();
}
function editBudgetPrompt(){
 $("budInput").value=+db.settings.expBudget||4000;
 $("budgetModal").classList.add("on");
}
function closeBudgetModal(){$("budgetModal").classList.remove("on")}
function saveBudgetModal(){
 var v=Math.max(100,+$("budInput").value||4000);
 db.settings.expBudget=v;save();closeBudgetModal();renderExpenses();toast("Presupuesto actualizado a "+mx(v));
}
function viewReceipt(id){
 var e=(db.expenses||[]).filter(function(x){return x.id===id})[0];
 if(!e||!e.receipt)return;
 $("receiptFullImg").src="";
 $("receiptModal").classList.add("on");
 sbResolvePrivateMediaUrl(e.receipt).then(function(src){
  if($("receiptFullImg"))$("receiptFullImg").src=src||"";
 });
}
function closeReceiptModal(){$("receiptModal").classList.remove("on")}

function fillExpInvOptions(selId){
 var s=$("eInvItem");if(!s)return;
 var t=$("eTech")?$("eTech").value:"general";
 var cur=selId!=null?selId:s.value;
 var sorted=(db.inv||[]).slice().sort(function(a,b){
  var am=(a.tech===t)?0:1,bm=(b.tech===t)?0:1;return am-bm;
 });
 s.innerHTML='<option value="">— Selecciona un artículo —</option>'+sorted.map(function(i){
  return '<option value="'+i.id+'">'+esc(i.name)+' ('+techName(i.tech||"general")+' · stock '+i.stock+' '+esc(i.unit)+')</option>';
 }).join("");
 if(cur&&sorted.some(function(i){return i.id===cur}))s.value=cur;
 previewExpInv();
}
function toggleExpInvHint(){
 if($("eCat").value==="Materiales"&&!editExp){
  fillExpInvOptions();
 }
}
function toggleExpInvBox(){
 var on=$("eAddInv").checked;
 $("eInvBox").style.display=on?"grid":"none";
 if(on){fillExpInvOptions();previewExpInv()}
}
function previewExpInv(){
 var el=$("eInvPrev");if(!el)return;
 var id=$("eInvItem").value;
 if(!id){el.textContent="Selecciona un artículo para ver el ajuste de stock.";return}
 var item=db.inv.filter(function(i){return i.id===id})[0];
 if(!item)return;
 var qty=Math.max(0,+$("eInvQty").value||0);
 var amt=Math.max(0,+$("eAmount").value||0);
 var newStock=+(item.stock+qty).toFixed(2);
 var unitC=(qty>0&&amt>0)?(amt/qty):item.cost;
 el.innerHTML='<span>Stock: <b>'+item.stock+' → '+newStock+' '+esc(item.unit)+'</b></span>'+
  '<span>'+($("eInvUpdCost").checked&&qty>0&&amt>0?'Nuevo costo: <b>$'+unitC.toFixed(2)+'/'+esc(item.unit)+'</b>':'Costo sin cambio')+'</span>';
}
function uploadExpReceipt(ev){
 var f=ev.target.files[0];if(!f)return;
 var r=new FileReader();
 r.onload=function(e){
  var img=new Image();
  img.onload=function(){
   var cv=document.createElement("canvas"),max=900,sc=Math.min(1,max/Math.max(img.width,img.height));
   cv.width=Math.max(1,Math.round(img.width*sc));cv.height=Math.max(1,Math.round(img.height*sc));
   cv.getContext("2d").drawImage(img,0,0,cv.width,cv.height);
   var data=(typeof sbEncodeCanvasDataUrl==="function")?sbEncodeCanvasDataUrl(cv,0.82):cv.toDataURL("image/jpeg",.82);
   $("expDrawer").setAttribute("data-rcpt",data);
   $("expImgPrev").innerHTML='<img src="'+data+'">';
   if(typeof sbHasActiveSession==="function"&&sbHasActiveSession()&&typeof sbUploadPrivateDataUrl==="function"){
    sbUploadPrivateDataUrl(data,"receipts").then(function(privRef){
     if(privRef&&$("expDrawer").getAttribute("data-rcpt")===data){
      $("expDrawer").setAttribute("data-rcpt",privRef);
      _sbPrivUrlCache[privRef]=data;
      toast("Ticket guardado en Storage privado 🔒");
     }
    });
   }
  };
  img.src=e.target.result;
 };
 r.readAsDataURL(f);
 ev.target.value="";
}
function removeExpReceipt(){
 $("expDrawer").setAttribute("data-rcpt","");
 $("expImgPrev").textContent="Subir foto del ticket";
}
function openExpense(id){
 editExp=id||null;
 syncMachineSelects();
 var e=id?(db.expenses||[]).filter(function(x){return x.id===id})[0]:null;
 $("expTitle").textContent=e?"Editar gasto":"Registrar gasto";
 $("eDate").value=e&&e.dateIso?e.dateIso:new Date().toISOString().slice(0,10);
 $("eAmount").value=e?e.amount:"";
 $("eConcept").value=e?e.concept:"";
 $("eCat").value=e?e.category:"Materiales";
 $("eTech").value=e?(e.tech||"general"):(db.machines[0]?db.machines[0].tech:"general");
 $("ePay").value=e?(e.payMethod||"Transferencia"):"Transferencia";
 $("eProv").value=e?(e.provider||""):"";
 $("eNotes").value=e?(e.notes||""):"";
 $("eAddInv").checked=false;
 $("eInvBox").style.display="none";
 $("eInvQty").value=e&&e.invQty?e.invQty:1;
 fillExpInvOptions(e?e.invId:"");
 var rc=e&&e.receipt?e.receipt:"";
 $("expDrawer").setAttribute("data-rcpt",rc);
 if(!rc){
  $("expImgPrev").textContent="Subir foto del ticket";
 }else if(rc.indexOf("sbpriv://")===0){
  $("expImgPrev").textContent="Cargando ticket privado...";
  sbResolvePrivateMediaUrl(rc).then(function(url){
   if($("expDrawer").getAttribute("data-rcpt")===rc&&url)$("expImgPrev").innerHTML='<img src="'+url+'">';
  });
 }else{
  $("expImgPrev").innerHTML='<img src="'+rc+'">';
 }
 openDrawer("expDrawer");
}
function saveExpense(){
 var concept=$("eConcept").value.trim(),amt=+$("eAmount").value||0;
 if(!concept)return toast("Escribe el concepto del gasto");
 if(amt<=0)return toast("Ingresa un monto mayor a 0");
 var prevExp=editExp?(db.expenses||[]).filter(function(x){return x.id===editExp})[0]:null;
 var addInv=$("eAddInv").checked;
 var invId=addInv?$("eInvItem").value:(prevExp?prevExp.invId:"");
 var invQty=addInv?Math.max(0,+$("eInvQty").value||0):(prevExp?prevExp.invQty:0);
 var obj={
  dateIso:$("eDate").value||new Date().toISOString().slice(0,10),
  concept:concept,category:$("eCat").value||"Otros",tech:$("eTech").value||"general",
  amount:amt,payMethod:$("ePay").value||"Transferencia",provider:$("eProv").value.trim(),
  receipt:$("expDrawer").getAttribute("data-rcpt")||"",
  invId:invId,invQty:invQty,recId:prevExp?(prevExp.recId||""):"",
  notes:$("eNotes").value.trim()
 };
 if(addInv&&invId&&invQty>0){
  var item=db.inv.filter(function(i){return i.id===invId})[0];
  if(item){
   item.stock=+(item.stock+invQty).toFixed(2);
   if($("eInvUpdCost").checked&&amt>0)item.cost=+(amt/invQty).toFixed(2);
  }
 }
 if(editExp){
  for(var i=0;i<db.expenses.length;i++)if(db.expenses[i].id===editExp){obj.id=editExp;db.expenses[i]=obj}
 }else{
  obj.id=uid();db.expenses.unshift(obj);
 }
 editExp=null;save();closeDrawers();renderExpenses();renderInv();fillInvSelect();
 toast(addInv&&invId&&invQty>0?"Gasto guardado y stock sumado al inventario":"Gasto guardado");
}
function delExpense(id){
 var e=(db.expenses||[]).filter(function(x){return x.id===id})[0];
 confirmAction("Eliminar gasto","¿Seguro que deseas eliminar "+(e?'"'+e.concept+'"':"este gasto")+"?","Eliminar gasto",function(){
  db.expenses=db.expenses.filter(function(x){return x.id!==id});save();renderExpenses();toast("Gasto eliminado");
 });
}

/* GASTOS FIJOS / RECURRENTES */
function isRecPaidThisMonth(recId){
 var curYm=new Date().toISOString().slice(0,7);
 return (db.expenses||[]).some(function(e){return e.recId===recId&&String(e.dateIso||"").slice(0,7)===curYm});
}
function renderRecurringExpenses(){
 var list=db.recurringExpenses||[];
 var pend=list.filter(function(r){return !isRecPaidThisMonth(r.id)}).length;
 if($("recPendCount")){$("recPendCount").textContent=pend;$("recPendCount").style.display=pend>0?"grid":"none"}
 if($("btnRegAllRec"))$("btnRegAllRec").style.display=pend>0?"inline-flex":"none";
 var el=$("recRows");if(!el)return;
 el.innerHTML=list.length?list.map(function(r){
  var paid=isRecPaidThisMonth(r.id);
  var sub="Día "+(r.day||15)+" de cada mes · "+techName(r.tech||"general")+" · "+(r.category||"Otros")+(r.provider?" · "+r.provider:"")+" · "+(r.payMethod||"Transferencia");
  return '<div class="prow">'+
  '<div class="prow-l"><span class="prow-mark"><i class="prow-dot" style="background:'+(paid?'var(--g)':'var(--w)')+'"></i></span>'+
  '<div class="prow-info"><div class="prow-name">'+esc(r.concept)+'</div><div class="prow-sub">'+esc(sub)+'</div></div></div>'+
  '<div class="prow-r"><span class="prow-meta" style="color:'+(paid?'var(--g)':'var(--w)')+';font-weight:700">'+(paid?'Pagado este mes ✓':'Pendiente')+'</span>'+
  '<span class="prow-price">'+mx(r.amount)+'</span>'+
  '<div class="prow-act">'+(paid?'':'<button class="p2 sm" type="button" onclick="registerRecExpense(\''+r.id+'\')">Registrar</button>')+
  '<button class="gh sm" type="button" onclick="openRecDrawer(\''+r.id+'\')">Editar</button>'+
  '<button class="gh sm" type="button" style="color:var(--b)" onclick="delRecExpense(\''+r.id+'\')">×</button></div></div></div>';
 }).join(""):'<div class="emp" style="background:none">Sin gastos fijos guardados. Agrega luz, internet, renta o suscripciones.</div>';
}
function openRecDrawer(id){
 editRec=id||null;
 syncMachineSelects();
 var r=id?(db.recurringExpenses||[]).filter(function(x){return x.id===id})[0]:null;
 $("recTitle").textContent=r?"Editar gasto fijo":"Nuevo gasto fijo";
 $("rcConcept").value=r?r.concept:"";
 $("rcAmount").value=r?r.amount:"";
 $("rcDay").value=r?(r.day||15):15;
 $("rcCat").value=r?(r.category||"Servicios / Luz"):"Servicios / Luz";
 $("rcTech").value=r?(r.tech||"general"):"general";
 $("rcPay").value=r?(r.payMethod||"Transferencia"):"Transferencia";
 $("rcProv").value=r?(r.provider||""):"";
 openDrawer("recDrawer");
}
function saveRecExpense(){
 var c=$("rcConcept").value.trim(),amt=+$("rcAmount").value||0;
 if(!c)return toast("Escribe el concepto");
 if(amt<=0)return toast("Ingresa un monto mayor a 0");
 var obj={concept:c,amount:amt,day:Math.max(1,Math.min(31,+$("rcDay").value||15)),category:$("rcCat").value||"Servicios / Luz",tech:$("rcTech").value||"general",payMethod:$("rcPay").value||"Transferencia",provider:$("rcProv").value.trim()};
 if(editRec){
  for(var i=0;i<db.recurringExpenses.length;i++)if(db.recurringExpenses[i].id===editRec){obj.id=editRec;db.recurringExpenses[i]=obj}
 }else{
  obj.id=uid();db.recurringExpenses.push(obj);
 }
 editRec=null;save();closeDrawers();renderRecurringExpenses();toast("Gasto fijo guardado");
}
function delRecExpense(id){
 var r=(db.recurringExpenses||[]).filter(function(x){return x.id===id})[0];
 confirmAction("Eliminar gasto fijo","¿Quitar \""+(r?r.concept:"este gasto fijo")+"\" de tus recurrentes?","Eliminar",function(){
  db.recurringExpenses=db.recurringExpenses.filter(function(x){return x.id!==id});
  save();renderRecurringExpenses();toast("Gasto fijo eliminado");
 });
}
function registerRecExpense(id){
 var r=(db.recurringExpenses||[]).filter(function(x){return x.id===id})[0];if(!r)return;
 db.expenses.unshift({
  id:uid(),dateIso:new Date().toISOString().slice(0,10),concept:r.concept,category:r.category||"Servicios / Luz",
  tech:r.tech||"general",amount:+r.amount||0,payMethod:r.payMethod||"Transferencia",provider:r.provider||"",
  receipt:"",invId:"",invQty:0,recId:r.id,notes:"Registrado desde gastos fijos"
 });
 save();renderExpenses();toast("Gasto fijo registrado en el mes");
}
function registerAllPendingRec(){
 var pend=(db.recurringExpenses||[]).filter(function(r){return !isRecPaidThisMonth(r.id)});
 if(!pend.length)return toast("Todos tus gastos fijos ya están pagados este mes");
 var today=new Date().toISOString().slice(0,10);
 for(var i=0;i<pend.length;i++){
  var r=pend[i];
  db.expenses.unshift({
   id:uid(),dateIso:today,concept:r.concept,category:r.category||"Servicios / Luz",
   tech:r.tech||"general",amount:+r.amount||0,payMethod:r.payMethod||"Transferencia",provider:r.provider||"",
   receipt:"",invId:"",invQty:0,recId:r.id,notes:"Registrado desde gastos fijos"
  });
 }
 save();renderExpenses();toast(pend.length+" gasto"+(pend.length>1?"s":"")+" fijo"+(pend.length>1?"s":"")+" registrado"+(pend.length>1?"s":""));
}

/* ANÁLISIS Y EXPORTACIÓN DE GASTOS */
function renderExpenseCharts(){
 var pb=expPeriodBounds();
 var items=(db.expenses||[]).filter(function(e){return matchesExpPeriod(e.dateIso,pb)});
 var tot=items.reduce(function(a,e){return a+(+e.amount||0)},0);

 var renderGroupBars=function(elId,mapObj){
  var el=$(elId);if(!el)return;
  var arr=Object.keys(mapObj).map(function(k){return {n:k,v:mapObj[k]}}).sort(function(a,b){return b.v-a.v});
  if(!arr.length){el.innerHTML='<div class="emp" style="background:none;padding:18px 0">Sin gastos en este periodo.</div>';return}
  el.innerHTML=arr.map(function(it){
   var pct=tot>0?Math.round((it.v/tot)*100):0;
   return '<div class="mc"><div class="mt"><b>'+esc(it.n)+'</b><span class="mono">'+mx(it.v)+' · '+pct+'%</span></div>'+
    '<div class="bar"><i data-w="'+pct+'" style="width:'+pct+'%"></i></div></div>';
  }).join("");
 };

 var byMac={},byCat={},byPay={},byProv={};
 for(var i=0;i<items.length;i++){
  var e=items[i],v=+e.amount||0;
  var mn=techName(e.tech||"general");byMac[mn]=(byMac[mn]||0)+v;
  var cn=e.category||"Otros";byCat[cn]=(byCat[cn]||0)+v;
  var pn=e.payMethod||"Transferencia";byPay[pn]=(byPay[pn]||0)+v;
  if(e.provider){var pr=e.provider.trim();byProv[pr]=(byProv[pr]||0)+v}
 }
 renderGroupBars("expByMac",byMac);
 renderGroupBars("expByCat",byCat);

 var vsEl=$("expVsSales");
 if(vsEl){
  var curSales=confirmedQuotes().filter(function(q){return String(q.dateIso||"").slice(0,7)===pb.curYm}).reduce(function(a,q){return a+(+q.total||0)},0);
  var curProf=confirmedQuotes().filter(function(q){return String(q.dateIso||"").slice(0,7)===pb.curYm}).reduce(function(a,q){return a+(+q.profit||0)},0);
  var curExp=(db.expenses||[]).filter(function(e){return String(e.dateIso||"").slice(0,7)===pb.curYm}).reduce(function(a,e){return a+(+e.amount||0)},0);
  var netReal=curProf-curExp;
  var expPct=curSales>0?Math.min(100,Math.round((curExp/curSales)*100)):(curExp>0?100:0);
  vsEl.innerHTML='<div class="sr"><span>Ventas confirmadas este mes</span><b class="mono">'+mx(curSales)+'</b></div>'+
   '<div class="sr"><span>Gastos operativos del mes</span><b class="mono" style="color:var(--b)">−'+mx(curExp)+' ('+expPct+'%)</b></div>'+
   '<div class="vs-track"><div class="vs-exp" style="width:'+expPct+'%"></div><div class="vs-net" style="width:'+(100-expPct)+'%"></div></div>'+
   '<div class="sr"><span>Utilidad neta real del mes</span><b class="mono" style="color:'+(netReal>=0?'var(--g)':'var(--b)')+'">'+mx(netReal)+'</b></div>';
 }

 var ppEl=$("expPayProv");
 if(ppEl){
  var payRows=Object.keys(byPay).sort(function(a,b){return byPay[b]-byPay[a]}).map(function(k){
   return '<div class="sr"><span>'+esc(k)+'</span><b class="mono">'+mx(byPay[k])+'</b></div>';
  }).join("");
  var provTop=Object.keys(byProv).sort(function(a,b){return byProv[b]-byProv[a]}).slice(0,4);
  var provRows=provTop.length?('<div style="margin-top:16px"><div class="lb" style="margin-bottom:6px">Principales proveedores</div>'+provTop.map(function(k){
   return '<div class="sr"><span>'+esc(k)+'</span><b class="mono">'+mx(byProv[k])+'</b></div>';
  }).join("")+'</div>'):'<div class="ss" style="margin-top:14px">Agrega el proveedor al registrar gastos para ver tu ranking aquí.</div>';
  ppEl.innerHTML=(payRows||'<div class="ss">Sin pagos en este periodo.</div>')+provRows;
 }
}
function exportExpensesCsv(){
 var list=getFilteredExpenses();
 if(!list.length)return toast("No hay gastos en la vista actual para exportar");
 var escCsv=function(s){return '"'+String(s==null?"":s).replace(/"/g,'""')+'"'};
 var rows=[["Fecha","Concepto","Proveedor","Máquina","Categoría","Método de pago","Monto MXN","Notas"].map(escCsv).join(",")];
 for(var i=0;i<list.length;i++){
  var e=list[i];
  rows.push([e.dateIso||"",e.concept||"",e.provider||"",techName(e.tech||"general"),e.category||"Otros",e.payMethod||"Transferencia",Number(e.amount||0).toFixed(2),e.notes||""].map(escCsv).join(","));
 }
 var blob=new Blob(["\uFEFF"+rows.join("\r\n")],{type:"text/csv;charset=utf-8;"});
 var a=document.createElement("a");a.href=URL.createObjectURL(blob);
 a.download="Gastos-"+(db.settings.name||"Nothink")+"-"+new Date().toISOString().slice(0,10)+".csv";
 a.click();toast("Reporte CSV (Excel) descargado");
}
function printExpensesReport(){
 var list=getFilteredExpenses();
 var tot=list.reduce(function(a,e){return a+(+e.amount||0)},0);
 var pb=expPeriodBounds();
 var pLbl={month:"Este mes",prev:"Mes pasado","3m":"Últimos 3 meses",all:"Historial completo"}[pb.mode]||"Periodo seleccionado";
 $("printSheet").innerHTML=
  '<div class="psh"><div><div class="psb">'+esc(db.settings.name||"Nothink")+'</div>'+
  '<div class="psbadge">Reporte interno de gastos</div>'+
  '<div class="psm">Periodo: '+pLbl+' · Generado el '+new Date().toLocaleDateString("es-MX")+'</div></div>'+
  '<div class="psbox"><div style="font-size:10px;color:#666;text-transform:uppercase;font-weight:700">Total del periodo</div>'+
  '<div style="font-size:20px;font-weight:800;color:#bd3e4d">−'+mx(tot)+'</div>'+
  '<div style="font-size:10.5px;color:#555">'+list.length+' movimiento'+(list.length===1?'':'s')+'</div></div></div>'+
  '<table class="pst"><thead><tr><th>Fecha</th><th>Concepto y proveedor</th><th>Máquina</th><th>Categoría</th><th>Pago</th><th style="text-align:right">Monto</th></tr></thead><tbody>'+
  (list.length?list.map(function(e){
   return '<tr><td>'+esc(e.dateIso||"—")+'</td><td><b>'+esc(e.concept)+'</b>'+(e.provider?'<div style="color:#666;font-size:10.5px">'+esc(e.provider)+'</div>':'')+'</td>'+
   '<td>'+esc(techName(e.tech||"general"))+'</td><td>'+esc(e.category||"Otros")+'</td><td>'+esc(e.payMethod||"Transferencia")+'</td>'+
   '<td style="text-align:right"><b>'+mx(e.amount)+'</b></td></tr>';
  }).join(""):'<tr><td colspan="6" style="text-align:center;color:#666">Sin gastos en este periodo</td></tr>')+
  '</tbody></table>'+
  '<div class="pss"><div class="psr"><span>Presupuesto mensual</span><b>'+mx(+db.settings.expBudget||4000)+'</b></div>'+
  '<div class="psr tot"><span>TOTAL GASTOS</span><span>'+mx(tot)+'</span></div></div>'+
  '<div class="psf"><span>'+esc(db.settings.name||"Nothink")+' · Control financiero interno</span><span>Documento administrativo</span></div>';
 setTimeout(function(){window.print()},80);
}
function fillClients(){
 var s=$("qCli");
 if(s){
  var cur=s.value;
  s.innerHTML='<option value="">Cliente (sin registrar / cotización rápida)</option>'+db.clients.map(function(c){return '<option value="'+esc(c.name)+'">'+esc(c.name)+'</option>'}).join("");
  if(cur&&db.clients.some(function(c){return c.name===cur}))s.value=cur;
  else s.value="";
  onQuoteClientChange(true);
 }
 var dl=$("cliDatalist");if(dl)dl.innerHTML=db.clients.map(function(c){return '<option value="'+esc(c.name)+'">'}).join("");
}

/* PRODUCCIÓN EDITORIAL COMPLETA */
var stages=[{k:"queue",n:"En cola"},{k:"production",n:"Producción"},{k:"review",n:"Revisión"},{k:"ready",n:"Listo"}];
var stageNames={queue:"En cola",production:"Producción",review:"Revisión",ready:"Listo",delivered:"Entregado"};
var jobDraftChk=[],prodTickInt=null;
function defaultChecklistFor(t){
 if(t==="service")return [{txt:"Diseño / frase en vinil listo",done:false},{txt:"Limpieza de espejo y prueba LED",done:false},{txt:"Entrega e instalación",done:false}];
 var ct=machineCalcType(t);
 if(ct==="vinyl")return [{txt:"Diseño aprobado por cliente",done:false},{txt:"Impresión / corte listo",done:false},{txt:"Depilado / laminado",done:false},{txt:"Empaque y entrega",done:false}];
 if(ct==="3d")return [{txt:"Archivo laminado (STL/3MF)",done:false},{txt:"Impresión completada",done:false},{txt:"Retiro de soportes y acabado",done:false},{txt:"Empaque y entrega",done:false}];
 return [{txt:"Diseño aprobado por cliente",done:false},{txt:"Preparación y centrado en equipo",done:false},{txt:"Grabado / producción",done:false},{txt:"Limpieza y empaque",done:false}];
}
function prodTab(k,btn){
 var bs=document.querySelectorAll("#prodStrip [data-prod]");
 for(var i=0;i<bs.length;i++)bs[i].classList.toggle("on",bs[i].getAttribute("data-prod")===k);
 var ps=document.querySelectorAll("#v-production .prod-panel");
 for(var j=0;j<ps.length;j++){
  var on=ps[j].id==="p-"+k;
  ps[j].classList.remove("on");
  if(on){void ps[j].offsetWidth;ps[j].classList.add("on")}
 }
 if(k==="load"){renderProdLoad();setTimeout(animBars,60)}
 if(k==="agenda")renderProdAgenda();
 if(k==="cobros")renderProdCobros();
 if(k==="delivered")renderProdDelivered();
}
function jobTotalSec(j){
 var base=+j.elapsedSec||0;
 if(j.timerRunning&&j.timerStart)return base+Math.max(0,Math.floor((Date.now()-j.timerStart)/1000));
 return base;
}
function fmtClock(sec){
 sec=Math.max(0,Math.floor(sec||0));
 var h=Math.floor(sec/3600),m=Math.floor((sec%3600)/60),s=sec%60;
 var pad=function(n){return n<10?"0"+n:""+n};
 return h>0?(h+":"+pad(m)+":"+pad(s)):(pad(m)+":"+pad(s));
}
function syncProdTicker(){
 var anyRun=(db.jobs||[]).some(function(j){return j.timerRunning});
 if(anyRun&&!prodTickInt){
  prodTickInt=setInterval(function(){
   var els=document.querySelectorAll("[data-jtmr]");
   for(var i=0;i<els.length;i++){
    var id=els[i].getAttribute("data-jtmr");
    var j=db.jobs.filter(function(x){return x.id===id})[0];
    if(j)els[i].textContent=(j.timerRunning?"⏸ ":"▶ ")+fmtClock(jobTotalSec(j));
   }
  },1000);
 }else if(!anyRun&&prodTickInt){
  clearInterval(prodTickInt);prodTickInt=null;
 }
}
function toggleJobTimer(id){
 var j=db.jobs.filter(function(x){return x.id===id})[0];if(!j)return;
 if(j.timerRunning){
  j.elapsedSec=jobTotalSec(j);
  j.timerRunning=false;j.timerStart=0;
  var realH=+(j.elapsedSec/3600).toFixed(2);
  if(realH>(+j.hours||0))j.hours=+realH.toFixed(1);
  toast("Cronómetro pausado ("+fmtClock(j.elapsedSec)+")");
 }else{
  j.timerRunning=true;j.timerStart=Date.now();
  if(j.stage==="queue")j.stage="production";
  toast("Cronómetro iniciado en "+j.folio);
 }
 save();renderBoard();refreshCounts();
}
function jobPassesFilters(j){
 var q=($("jobSearch")?$("jobSearch").value:"").toLowerCase().trim();
 var tf=$("jobTechFilter")?$("jobTechFilter").value:"all";
 var pf=$("jobPrioFilter")?$("jobPrioFilter").value:"all";
 if(tf!=="all"&&(j.tech||"laser")!==tf)return false;
 if(pf==="urgent"&&j.prio!=="urgent")return false;
 if(pf==="late"){
  var today=new Date().toISOString().slice(0,10);
  if(!j.due||j.due>today)return false;
 }
 if(q&&(j.folio+" "+j.client+" "+j.product+" "+(j.notes||"")).toLowerCase().indexOf(q)<0)return false;
 return true;
}
function techName(t){
 if(t==="general")return "General";
 if(t==="provider")return "Proveedor / Sin máquina";
 if(t==="service")return "Servicios";
 if(t==="free")return "Cotización libre";
 var m=getMachine(t);
 if(m)return m.name;
 return t==="vinyl"?"Vinil / Stickers":(t==="3d"?"3D":"Láser");
}
function nextFolio(){
 var max=1045;
 var all=db.jobs.concat(db.quotes||[]);
 for(var i=0;i<all.length;i++){
  var m=String(all[i].folio||"").match(/(\d+)/);
  if(m){var n=+m[1];if(n>max)max=n}
 }
 return "NT-"+(max+1);
}
function dueBadge(due,stage){
 if(!due)return "";
 var today=new Date().toISOString().slice(0,10);
 var done=(stage==="ready"||stage==="delivered");
 var late=!done&&due<today;
 var isToday=!done&&due===today;
 var lbl=isToday?"Hoy":due.slice(5).split("-").reverse().join("/");
 return '<span class="tag '+(late?"late":"due")+'">'+(late?"Atrasado · ":"Entrega ")+lbl+'</span>';
}
function jobPayBadge(j){
 if(j.paidStatus==="Liquidado")return '<span class="tag" style="background:rgba(20,128,91,.13);color:var(--g)">Liquidado</span>';
 if((+j.balance||0)>0)return '<span class="tag" style="background:rgba(169,99,16,.13);color:var(--w)">Saldo '+mx(j.balance)+'</span>';
 if(j.paidStatus==="Pendiente")return '<span class="tag urg">Pago pendiente</span>';
 return '<span class="tag due">Anticipo</span>';
}
function renderBoard(){
 var today=new Date().toISOString().slice(0,10);
 var nonDeliv=db.jobs.filter(function(j){return j.stage!=="delivered"});
 var deliv=db.jobs.filter(function(j){return j.stage==="delivered"});
 var actCount=nonDeliv.filter(function(j){return j.stage!=="ready"}).length;
 var readyCount=nonDeliv.filter(function(j){return j.stage==="ready"}).length;
 var urgCount=nonDeliv.filter(function(j){return j.prio==="urgent"}).length;
 var lateCount=nonDeliv.filter(function(j){return j.stage!=="ready"&&j.due&&j.due<=today}).length;
 var hrsPending=nonDeliv.filter(function(j){return j.stage!=="ready"}).reduce(function(a,j){return a+(+j.hours||0)},0);
 var runningJobs=db.jobs.filter(function(j){return j.timerRunning});

 if($("pKpiAct"))$("pKpiAct").textContent=actCount;
 if($("pKpiReady"))$("pKpiReady").textContent=readyCount+" listo"+(readyCount===1?"":"s")+" para entrega";
 if($("pKpiUrg"))$("pKpiUrg").textContent=urgCount;
 if($("pKpiLate"))$("pKpiLate").textContent=lateCount;
 if($("pKpiHrs"))$("pKpiHrs").textContent=hrsPending.toFixed(1)+" h";
 if($("pKpiTmr"))$("pKpiTmr").textContent=runningJobs.length?(runningJobs.length+" cronómetro"+(runningJobs.length>1?"s":"")+" activo"+(runningJobs.length>1?"s":"")):"Sin cronómetro activo";
 if($("delivCount")){$("delivCount").textContent=deliv.length;$("delivCount").style.display=deliv.length>0?"grid":"none"}

 $("board").innerHTML=stages.map(function(st){
  var jobs=nonDeliv.filter(function(j){return j.stage===st.k&&jobPassesFilters(j)});
  return '<div class="col" data-stage="'+st.k+'" ondragover="colDragOver(event,this)" ondragleave="colDragLeave(this)" ondrop="colDrop(event,\''+st.k+'\',this)">'+
  '<div class="colh"><span>'+st.n+'</span><span class="ct">'+jobs.length+'</span></div>'+
  (jobs.length?jobs.map(function(j){
   var i=stages.map(function(s){return s.k}).indexOf(j.stage);
   var chk=Array.isArray(j.checklist)?j.checklist:[];
   var cDone=chk.filter(function(c){return c.done}).length;
   var cPct=chk.length?Math.round((cDone/chk.length)*100):0;
   var sec=jobTotalSec(j);
   return '<div class="jb" draggable="true" ondragstart="jobDragStart(event,\''+j.id+'\',this)" ondragend="jobDragEnd(this)">'+
   '<div class="jbt"><strong>'+esc(j.folio)+'</strong><div style="display:flex;gap:3px;align-items:center">'+
   '<button class="jb-tmr'+(j.timerRunning?' run':'')+'" type="button" data-jtmr="'+j.id+'" title="Cronómetro real" onclick="event.stopPropagation();toggleJobTimer(\''+j.id+'\')">'+(j.timerRunning?'⏸ ':'▶ ')+fmtClock(sec)+'</button>'+
   '<button class="gh sm" style="min-height:24px;padding:0 5px" title="Editar pedido" onclick="openJob(\''+j.id+'\')">✎</button></div></div>'+
   (j.refImg?'<img class="jb-ref" src="'+j.refImg+'" title="Ver diseño de referencia" onclick="event.stopPropagation();viewJobRef(\''+j.id+'\')">':'')+
   '<p><b>'+esc(j.client)+'</b><br>'+esc(j.product)+(j.notes?'<br><span style="opacity:.82">'+esc(j.notes)+'</span>':'')+'</p>'+
   (chk.length?'<div class="jb-prog" style="cursor:pointer" onclick="openJob(\''+j.id+'\')"><div class="jb-pbar"><i style="width:'+cPct+'%"></i></div><span>'+cDone+'/'+chk.length+'</span></div>':'')+
   '<div class="jtags"><span class="tag">'+esc(techName(j.tech))+'</span>'+
   (j.prio==="urgent"?'<span class="tag urg">Urgente</span>':'')+dueBadge(j.due,j.stage)+jobPayBadge(j)+'</div>'+
   '<div class="jf"><span style="color:var(--m)">'+(+j.hours||0)+' h</span><span style="display:flex;align-items:center;gap:2px">'+
   (i<3?'<button class="p2 sm" style="min-height:26px;padding:0 9px;font-size:10.5px" onclick="moveJob(\''+j.id+'\',1)">Avanzar →</button>':'<button class="p1 sm" style="min-height:26px;padding:0 10px;font-size:10.5px" onclick="deliverJob(\''+j.id+'\')">Entregar ✓</button>')+
   '<button class="ctx-btn" style="height:26px;min-width:26px" type="button" title="Más opciones" onclick="openJobMenu(event,\''+j.id+'\')">···</button></span></div></div>';
  }).join(""):'<div style="color:var(--f);font-size:11px;padding:10px 4px">Sin pedidos</div>')+'</div>';
 }).join("");

 renderProdAgenda();
 renderProdLoad();
 renderProdCobros();
 renderProdDelivered();
 syncProdTicker();
}
function renderProdAgenda(){
 var el=$("agendaList");if(!el)return;
 var list=db.jobs.filter(function(j){return j.stage!=="delivered"&&jobPassesFilters(j)}).slice().sort(function(a,b){
  if((a.prio==="urgent")!==(b.prio==="urgent"))return a.prio==="urgent"?-1:1;
  var da=a.due||"9999-99-99",db2=b.due||"9999-99-99";
  return da.localeCompare(db2);
 });
 el.innerHTML=list.length?list.map(function(j){
  var lead=j.refImg?'<img class="prow-img" src="'+j.refImg+'" onclick="event.stopPropagation();viewJobRef(\''+j.id+'\')">':'<span class="prow-mark"><i class="prow-dot" style="background:'+(j.prio==="urgent"?'var(--b)':'var(--a)')+'"></i></span>';
  var sub=j.client+' · '+techName(j.tech)+' · '+(stageNames[j.stage]||j.stage)+' · '+(+j.hours||0)+' h'+(j.due?' · Entrega '+j.due:'');
  return '<div class="prow" style="cursor:pointer" onclick="openJob(\''+j.id+'\')">'+
   '<div class="prow-l">'+lead+'<div class="prow-info"><div class="prow-name">'+esc(j.folio)+' · '+esc(j.product)+'</div><div class="prow-sub">'+esc(sub)+'</div></div></div>'+
   '<div class="prow-r">'+dueBadge(j.due,j.stage)+jobPayBadge(j)+
   '<div class="prow-act"><button class="jb-tmr'+(j.timerRunning?' run':'')+'" type="button" data-jtmr="'+j.id+'" onclick="event.stopPropagation();toggleJobTimer(\''+j.id+'\')">'+(j.timerRunning?'⏸ ':'▶ ')+fmtClock(jobTotalSec(j))+'</button>'+
   '<button class="gh sm" type="button" style="color:#1fa855" onclick="event.stopPropagation();waJob(\''+j.id+'\')">WA</button>'+
   (j.stage==="ready"?'<button class="p2 sm" type="button" style="color:var(--g)" onclick="event.stopPropagation();deliverJob(\''+j.id+'\')">Entregar</button>':'<button class="gh sm" type="button" onclick="event.stopPropagation();moveJob(\''+j.id+'\',1)">Avanzar →</button>')+
   '</div></div></div>';
 }).join(""):'<div class="emp" style="background:none">No hay pedidos activos en la agenda.</div>';
}
function renderProdLoad(){
 var macEl=$("loadByMac"),stEl=$("loadByStage");
 if(!macEl||!stEl)return;
 var active=db.jobs.filter(function(j){return j.stage!=="delivered"&&j.stage!=="ready"});
 var byMac={},maxH=1;
 var macs=db.machines||[];
 for(var m=0;m<macs.length;m++)byMac[macs[m].tech]={n:macs[m].name,cnt:0,hrs:0,urg:0};
 for(var i=0;i<active.length;i++){
  var j=active[i],k=j.tech||"laser";
  if(!byMac[k])byMac[k]={n:techName(k),cnt:0,hrs:0,urg:0};
  byMac[k].cnt++;byMac[k].hrs+=(+j.hours||0);
  if(j.prio==="urgent")byMac[k].urg++;
  if(byMac[k].hrs>maxH)maxH=byMac[k].hrs;
 }
 var arr=Object.keys(byMac).map(function(k){return byMac[k]}).sort(function(a,b){return b.hrs-a.hrs});
 macEl.innerHTML=arr.length?arr.map(function(it){
  var pct=maxH>0?Math.round((it.hrs/maxH)*100):0;
  return '<div class="mc"><div class="mt"><b>'+esc(it.n)+'</b><span class="mono">'+it.cnt+' pedido'+(it.cnt===1?'':'s')+' · '+it.hrs.toFixed(1)+' h'+(it.urg?' · '+it.urg+' urg.':'')+'</span></div>'+
   '<div class="bar"><i data-w="'+pct+'" style="width:'+pct+'%"></i></div></div>';
 }).join(""):'<div class="emp" style="background:none">Sin carga pendiente.</div>';

 var nonDeliv=db.jobs.filter(function(j){return j.stage!=="delivered"});
 var totJ=Math.max(1,nonDeliv.length);
 stEl.innerHTML=stages.map(function(st){
  var cnt=nonDeliv.filter(function(j){return j.stage===st.k}).length;
  var hrs=nonDeliv.filter(function(j){return j.stage===st.k}).reduce(function(a,j){return a+(+j.hours||0)},0);
  var pct=Math.round((cnt/totJ)*100);
  return '<div class="mc"><div class="mt"><b>'+st.n+'</b><span class="mono">'+cnt+' ('+hrs.toFixed(1)+' h)</span></div>'+
   '<div class="bar"><i data-w="'+pct+'" style="width:'+pct+'%"></i></div></div>';
 }).join("");
}
function renderProdDelivered(){
 var el=$("delivList");if(!el)return;
 var list=db.jobs.filter(function(j){return j.stage==="delivered"&&jobPassesFilters(j)});
 el.innerHTML=list.length?list.map(function(j){
  var sub=j.client+' · '+techName(j.tech)+' · '+(+j.hours||0)+' h'+(j.due?' · '+j.due:'');
  return '<div class="prow"><div class="prow-l"><span class="prow-mark" style="color:var(--g)">✓</span>'+
   '<div class="prow-info"><div class="prow-name">'+esc(j.folio)+' · '+esc(j.product)+'</div><div class="prow-sub">'+esc(sub)+'</div></div></div>'+
   '<div class="prow-r">'+jobPayBadge(j)+'<div class="prow-act">'+
   '<button class="gh sm" type="button" onclick="printJobOrder(\''+j.id+'\')">Orden PDF</button>'+
   '<button class="gh sm" type="button" onclick="openLabelModal(\''+j.id+'\')">Etiqueta QR</button>'+
   '<button class="gh sm" type="button" style="color:#1fa855" onclick="waJob(\''+j.id+'\')">WA</button>'+
   '<button class="p2 sm" type="button" onclick="reopenJob(\''+j.id+'\')">Reabrir</button>'+
   '<button class="gh sm" type="button" style="color:var(--b)" onclick="delJob(\''+j.id+'\')">×</button></div></div></div>';
 }).join(""):'<div class="emp" style="background:none">Aún no hay pedidos archivados como entregados.</div>';
}
function deliverJob(id){
 var j=db.jobs.filter(function(x){return x.id===id})[0];if(!j)return;
 if(j.timerRunning){j.elapsedSec=jobTotalSec(j);j.timerRunning=false;j.timerStart=0}
 j.stage="delivered";j.paidStatus="Liquidado";j.balance=0;
 logMachineHours(j);
 save();renderBoard();refreshCounts();toast(j.folio+" marcado como entregado");
}
function reopenJob(id){
 var j=db.jobs.filter(function(x){return x.id===id})[0];if(!j)return;
 j.stage="ready";save();renderBoard();refreshCounts();toast(j.folio+" devuelto a Listo");
}
function waJob(id){
 var j=db.jobs.filter(function(x){return x.id===id})[0];if(!j)return;
 var c=db.clients.filter(function(x){return x.name===j.client})[0];
 var num=c?formatWa(c.phone):"";
 var balTxt=((+j.balance||0)>0&&j.paidStatus!=="Liquidado")?(" Saldo pendiente contra entrega: "+mx(j.balance)+"."):"";
 var msgs={
  queue:"Hola "+j.client+", te confirmamos que tu pedido "+j.folio+" ("+j.product+") ya está programado en nuestra cola de producción.",
  production:"Hola "+j.client+", te avisamos que tu pedido "+j.folio+" ("+j.product+") ya está en producción en nuestro emprendimiento.",
  review:"Hola "+j.client+", tu pedido "+j.folio+" ("+j.product+") ya está en revisión final de calidad. ¡Muy pronto queda listo!",
  ready:"Hola "+j.client+", ¡tu pedido "+j.folio+" ("+j.product+") ya está listo para entrega!"+balTxt+" ¿Cuándo te queda bien coordinar la entrega?",
  delivered:"Hola "+j.client+", muchas gracias por tu pedido "+j.folio+" ("+j.product+"). ¡Esperamos que te haya encantado!"
 };
 var txt=(msgs[j.stage]||msgs.production)+"\n— "+(db.settings.name||"Nothink");
 window.open("https://wa.me/"+(num||"")+"?text="+encodeURIComponent(txt),"_blank");
}
function viewJobRef(id){
 var j=db.jobs.filter(function(x){return x.id===id})[0];
 if(!j||!j.refImg)return;
 $("receiptFullImg").src=j.refImg;
 $("receiptModal").classList.add("on");
}
function uploadJobRef(ev){
 var f=ev.target.files[0];if(!f)return;
 var r=new FileReader();
 r.onload=function(e){
  var img=new Image();
  img.onload=function(){
   var cv=document.createElement("canvas"),max=720,sc=Math.min(1,max/Math.max(img.width,img.height));
   cv.width=img.width*sc;cv.height=img.height*sc;
   cv.getContext("2d").drawImage(img,0,0,cv.width,cv.height);
   var data=cv.toDataURL("image/jpeg",.8);
   $("jobDrawer").setAttribute("data-ref",data);
   $("jobRefPrev").innerHTML='<img src="'+data+'">';
  };
  img.src=e.target.result;
 };
 r.readAsDataURL(f);ev.target.value="";
}
function removeJobRef(){
 $("jobDrawer").setAttribute("data-ref","");
 $("jobRefPrev").textContent="Subir mockup o referencia";
}
function renderJobChkEditor(){
 var el=$("jChkList");if(!el)return;
 el.innerHTML=jobDraftChk.length?jobDraftChk.map(function(c,idx){
  return '<div class="chk-item'+(c.done?' done':'')+'"><input type="checkbox"'+(c.done?' checked':'')+' onchange="toggleDraftChk('+idx+')"><span>'+esc(c.txt)+'</span><button class="gh sm" type="button" style="color:var(--b);padding:0 6px" onclick="delDraftChk('+idx+')">×</button></div>';
 }).join(""):'<div class="ss" style="padding:4px 0">Sin pasos todavía. Usa "Cargar pasos sugeridos" o agrega uno.</div>';
}
function toggleDraftChk(idx){if(jobDraftChk[idx]){jobDraftChk[idx].done=!jobDraftChk[idx].done;renderJobChkEditor()}}
function delDraftChk(idx){jobDraftChk.splice(idx,1);renderJobChkEditor()}
function addJobChkItem(){
 var inp=$("jChkNew"),v=inp.value.trim();if(!v)return;
 jobDraftChk.push({txt:v,done:false});inp.value="";renderJobChkEditor();
}
function presetJobChecklist(){
 jobDraftChk=defaultChecklistFor($("jTech").value||"laser");
 renderJobChkEditor();toast("Checklist sugerido cargado");
}
function printJobOrder(id){
 var j=db.jobs.filter(function(x){return x.id===id})[0];if(!j)return;
 var chk=Array.isArray(j.checklist)?j.checklist:[];
 var sec=jobTotalSec(j);
 $("printSheet").innerHTML=
  '<div class="psh"><div><div class="psb">'+esc(db.settings.name||"Nothink")+'</div>'+
  '<div class="psbadge">Orden de trabajo · Taller</div>'+
  '<div class="psm">Emitida el '+new Date().toLocaleDateString("es-MX")+'</div></div>'+
  '<div class="psbox"><div style="font-size:10px;color:#666;text-transform:uppercase;font-weight:700">Folio de pedido</div>'+
  '<div style="font-size:20px;font-weight:800;color:#0f6f66">'+esc(j.folio)+'</div>'+
  '<div style="font-size:11px;color:#444">'+(j.prio==="urgent"?"PRIORIDAD URGENTE":"Prioridad normal")+' · '+(stageNames[j.stage]||j.stage)+'</div></div></div>'+
  '<div class="psg"><div><div style="font-size:10px;color:#666;text-transform:uppercase;font-weight:700;margin-bottom:4px">Cliente y entrega</div>'+
  '<div style="font-size:15px;font-weight:800">'+esc(j.client)+'</div>'+
  '<div style="margin-top:4px">Entrega: <b>'+(j.due?parseLocalDate(j.due).toLocaleDateString("es-MX",{day:"2-digit",month:"long",year:"numeric"}):"Por confirmar")+'</b></div>'+
  '<div>Estado de pago: <b>'+esc(j.paidStatus||"Anticipo")+'</b>'+((+j.balance||0)>0?' · Saldo: <b>'+mx(j.balance)+'</b>':'')+'</div></div>'+
  '<div><div style="font-size:10px;color:#666;text-transform:uppercase;font-weight:700;margin-bottom:4px">Producción</div>'+
  '<div style="font-size:14px;font-weight:800">'+esc(techName(j.tech))+'</div>'+
  '<div style="margin-top:4px">Tiempo estimado: <b>'+(+j.hours||0)+' h</b>'+(sec>0?' · Cronómetro: <b>'+fmtClock(sec)+'</b>':'')+'</div></div></div>'+
  '<div style="margin:14px 0;padding:14px 16px;border:1px solid #dce1e6;border-radius:10px"><div style="font-size:10px;color:#666;text-transform:uppercase;font-weight:700;margin-bottom:6px">Descripción del trabajo</div>'+
  '<div style="font-size:16px;font-weight:800">'+esc(j.product)+'</div>'+
  (j.notes?'<div style="margin-top:8px;color:#444;line-height:1.5"><b>Notas de taller:</b> '+esc(j.notes)+'</div>':'')+'</div>'+
  (chk.length?'<div style="margin:14px 0;padding:14px 16px;border:1px solid #dce1e6;border-radius:10px"><div style="font-size:10px;color:#666;text-transform:uppercase;font-weight:700;margin-bottom:8px">Checklist de control de calidad</div>'+
  chk.map(function(c){return '<div style="padding:4px 0;font-size:13px">'+(c.done?'☑ ':'☐ ')+esc(c.txt)+'</div>'}).join("")+'</div>':'')+
  (j.refImg?'<div style="margin:14px 0;text-align:center"><div style="font-size:10px;color:#666;text-transform:uppercase;font-weight:700;margin-bottom:8px">Diseño / Referencia aprobada</div><img src="'+j.refImg+'" style="max-width:340px;max-height:240px;border-radius:10px;border:1px solid #ddd"></div>':'')+
  '<div class="pssign"><div class="psline">Responsable de producción</div><div class="psline">Control de calidad / Entrega</div></div>'+
  '<div class="psf"><span>'+esc(db.settings.name||"Nothink")+' · Orden interna de taller</span><span>Folio '+esc(j.folio)+'</span></div>';
 setTimeout(function(){window.print()},80);
}
function jobDragStart(ev,id,el){
 dragJobId=id;el.classList.add("dragging");
 try{ev.dataTransfer.setData("text/plain",id);ev.dataTransfer.effectAllowed="move"}catch(e){}
}
function jobDragEnd(el){dragJobId=null;el.classList.remove("dragging");var cols=document.querySelectorAll(".col.over");for(var i=0;i<cols.length;i++)cols[i].classList.remove("over")}
function colDragOver(ev,col){ev.preventDefault();col.classList.add("over")}
function colDragLeave(col){col.classList.remove("over")}
function logMachineHours(job){
 if(!job||(job.stage!=="ready"&&job.stage!=="delivered")||job.hoursLogged)return;
 var m=(db.machines||[]).filter(function(x){return x.tech===(job.tech||"laser")})[0];
 var realH=job.elapsedSec>60?+(job.elapsedSec/3600).toFixed(2):(+job.hours||0);
 if(m){m.used=+(Number(m.used||0)+Math.max(+job.hours||0,realH)).toFixed(1)}
 job.hoursLogged=true;
}
function colDrop(ev,stageKey,col){
 ev.preventDefault();col.classList.remove("over");
 var id=dragJobId;
 if(!id){try{id=ev.dataTransfer.getData("text/plain")}catch(e){}}
 if(!id)return;
 for(var i=0;i<db.jobs.length;i++)if(db.jobs[i].id===id){
  db.jobs[i].stage=stageKey;
  if(stageKey==="ready"&&db.jobs[i].timerRunning){db.jobs[i].elapsedSec=jobTotalSec(db.jobs[i]);db.jobs[i].timerRunning=false;db.jobs[i].timerStart=0}
  logMachineHours(db.jobs[i]);
  break;
 }
 save();renderBoard();refreshCounts();toast("Pedido movido");
}
/* CUENTAS POR COBRAR, ABONOS PARCIALES Y ETIQUETAS QR v3.9 */
var cobrosFilter="pending",payTargetJobId=null,labelTargetJobId=null,labelStyle="thanks";
function setCobrosFilter(f){
 cobrosFilter=f||"pending";
 var ps=document.querySelectorAll("#cobrosFilterPills [data-cbf]");
 for(var i=0;i<ps.length;i++)ps[i].classList.toggle("on",ps[i].getAttribute("data-cbf")===cobrosFilter);
 renderProdCobros();
}
function jobPaidSum(j){
 return (Array.isArray(j.payments)?j.payments:[]).reduce(function(a,p){return a+(+p.amount||0)},0);
}
function renderProdCobros(){
 var box=$("cobrosList");if(!box)return;
 var all=db.jobs||[];
 var withBal=all.filter(function(j){return (+j.balance||0)>0});
 var totalPend=withBal.reduce(function(a,j){return a+(+j.balance||0)},0);
 var totalPaid=all.reduce(function(a,j){return a+jobPaidSum(j)},0);
 if($("cbKpiPend"))$("cbKpiPend").textContent=mx(totalPend);
 if($("cbKpiCount"))$("cbKpiCount").textContent=withBal.length;
 if($("cbKpiPaid"))$("cbKpiPaid").textContent=mx(totalPaid);
 if($("cobrosCount")){$("cobrosCount").textContent=withBal.length;$("cobrosCount").style.display=withBal.length?"grid":"none"}
 var list=all.filter(function(j){
  var b=+j.balance||0;
  if(cobrosFilter==="pending")return b>0;
  if(cobrosFilter==="paid")return b<=0&&(j.paidStatus==="Liquidado"||jobPaidSum(j)>0);
  return true;
 }).sort(function(a,b){return (+b.balance||0)-(+a.balance||0)});
 box.innerHTML=list.length?list.map(function(j){
  var bal=+j.balance||0,paid=jobPaidSum(j),tot=Math.max(+j.totalPrice||0,paid+bal);
  var pct=tot>0?Math.min(100,Math.round((paid/tot)*100)):(bal<=0?100:0);
  var paysHtml=(Array.isArray(j.payments)&&j.payments.length)?('<div class="pay-chips">'+j.payments.map(function(p){
   return '<span class="pay-chip">'+mx(p.amount)+' · '+esc(p.method||"Pago")+' ('+esc(p.date||"")+')</span>';
  }).join("")+'</div>'):"";
  return '<div class="prow"><div class="prow-l"><span class="prow-mark"><i class="prow-dot" style="'+(bal>0?'background:var(--w)':'background:var(--g)')+'"></i></span>'+
  '<div class="prow-info"><div class="prow-name">'+esc(j.client)+' <span class="tag">'+esc(j.folio)+'</span> <span class="tag">'+(stageNames[j.stage]||j.stage)+'</span></div>'+
  '<div class="prow-sub">'+esc(j.product)+(tot>0?' · Total '+mx(tot)+' · Abonado '+mx(paid)+' ('+pct+'%)':'')+'</div>'+paysHtml+'</div></div>'+
  '<div class="prow-r">'+(bal>0?'<span class="prow-price" style="color:var(--w)">Saldo '+mx(bal)+'</span>':'<span class="bg ok">Liquidado ✓</span>')+
  '<div class="prow-act">'+
  (bal>0?'<button class="p1 sm" type="button" onclick="openPayModal(\''+j.id+'\')">+ Abono</button>':'')+
  (bal>0?'<button class="gh sm" type="button" style="color:#1fa855" onclick="waCobro(\''+j.id+'\')">WA Cobro</button>':'')+
  (bal>0?'<button class="p2 sm" type="button" onclick="liquidateJob(\''+j.id+'\')">Liquidar ✓</button>':'')+
  '<button class="gh sm" type="button" onclick="openLabelModal(\''+j.id+'\')">Etiqueta QR</button></div></div></div>';
 }).join(""):'<div class="emp" style="background:none">'+(cobrosFilter==="pending"?"¡Excelente! No tienes saldos pendientes por cobrar.":"Sin registros en este filtro.")+'</div>';
}
function openPayModal(jobId){
 var j=db.jobs.filter(function(x){return x.id===jobId})[0];if(!j)return;
 payTargetJobId=jobId;
 $("payModalSub").textContent=j.folio+" · "+j.client+" · Saldo actual: "+mx(+j.balance||0);
 $("payAmt").value=Math.max(1,Math.round(+j.balance||0));
 $("payMethod").value="Transferencia";
 $("payNote").value="";
 $("payModal").classList.add("on");
}
function closePayModal(){payTargetJobId=null;if($("payModal"))$("payModal").classList.remove("on")}
function saveJobPayment(){
 var j=db.jobs.filter(function(x){return x.id===payTargetJobId})[0];if(!j)return;
 var amt=Math.max(0,+$("payAmt").value||0);if(!amt)return toast("Ingresa un monto válido");
 if(!Array.isArray(j.payments))j.payments=[];
 j.payments.push({id:uid(),date:new Date().toLocaleDateString("es-MX"),amount:amt,method:$("payMethod").value||"Transferencia",note:$("payNote").value.trim()});
 j.balance=Math.max(0,Math.round((+j.balance||0)-amt));
 j.paidStatus=j.balance<=0?"Liquidado":"Anticipo";
 save();closePayModal();renderBoard();renderDashRadar();
 toast(j.balance<=0?"¡Pedido liquidado por completo!":"Abono de "+mx(amt)+" registrado");
}
function liquidateJob(jobId){
 var j=db.jobs.filter(function(x){return x.id===jobId})[0];if(!j)return;
 var bal=+j.balance||0;if(bal<=0)return;
 if(!Array.isArray(j.payments))j.payments=[];
 j.payments.push({id:uid(),date:new Date().toLocaleDateString("es-MX"),amount:bal,method:"Liquidación",note:"Saldo liquidado"});
 j.balance=0;j.paidStatus="Liquidado";
 save();renderBoard();renderDashRadar();toast(j.folio+" liquidado ✓");
}
function waCobro(jobId){
 var j=db.jobs.filter(function(x){return x.id===jobId})[0];if(!j)return;
 var c=db.clients.filter(function(x){return x.name===j.client})[0];
 var num=c?formatWa(c.phone):"";
 var bal=+j.balance||0,paid=jobPaidSum(j);
 var bankTxt="";
 if(db.settings.bank||db.settings.clabe||db.settings.holder){
  bankTxt="\n\nDatos para transferencia:"+
  (db.settings.bank?"\nBanco: "+db.settings.bank:"")+
  (db.settings.holder?"\nTitular: "+db.settings.holder:"")+
  (db.settings.clabe?"\nCLABE: "+db.settings.clabe:"");
 }
 var msg="Hola "+j.client+" 😊 Te comparto el resumen de tu pedido "+j.folio+" ("+j.product+"):"+
 (paid>0?"\n• Abonado: "+mx(paid):"")+
 "\n• Saldo pendiente: "+mx(bal)+bankTxt+
 "\n\nQuedamos al pendiente, ¡muchas gracias!\n— "+db.settings.name;
 window.open("https://wa.me/"+(num||"")+"?text="+encodeURIComponent(msg),"_blank");
}
function openLabelModal(jobId){
 var j=db.jobs.filter(function(x){return x.id===jobId})[0];if(!j)return;
 labelTargetJobId=jobId;
 $("labelModalSub").textContent=j.folio+" · Para "+j.client+" ("+j.product+")";
 $("lblMsgInput").value=db.settings.labelMsg||"Hecho especialmente para ti en nuestro emprendimiento. ¡Gracias por tu preferencia!";
 $("labelModal").classList.add("on");
}
function closeLabelModal(){labelTargetJobId=null;if($("labelModal"))$("labelModal").classList.remove("on")}
function setLabelStyle(s){
 labelStyle=s==="compact"?"compact":"thanks";
 var ps=document.querySelectorAll("#lblStylePills [data-ls]");
 for(var i=0;i<ps.length;i++)ps[i].classList.toggle("on",ps[i].getAttribute("data-ls")===labelStyle);
}
function printPackageLabelNow(){
 var j=db.jobs.filter(function(x){return x.id===labelTargetJobId})[0];if(!j)return;
 var msg=($("lblMsgInput").value||"").trim()||"¡Gracias por tu preferencia!";
 db.settings.labelMsg=msg;save();
 var showBal=$("lblShowBal")&&$("lblShowBal").checked;
 var qrSrc=qrDataUrl(getCatalogQrUrl(),180);
 var logoHtml=db.settings.avatar?'<img class="lbl-logo" src="'+db.settings.avatar+'" alt="Logo">':'<div style="width:40px;height:40px;border-radius:10px;background:#0f6f66;color:#fff;font-weight:800;font-size:18px;display:grid;place-items:center">'+esc((db.settings.name||"N").slice(0,1))+'</div>';
 var balLine=showBal?((+j.balance||0)>0?('<span style="color:#a96310;font-weight:800">Saldo contra entrega: '+mx(j.balance)+'</span>'):'<span style="color:#14805b;font-weight:800">PAGADO ✓</span>'):"";
 var socialLine=(db.settings.wa?"WA: "+esc(db.settings.wa):"")+(db.settings.social?" · "+esc(db.settings.social):"");
 var html="";
 if(labelStyle==="compact"){
  html='<div class="lbl-sheet"><div class="lbl-compact">'+
  '<div class="lbl-head"><div style="display:flex;align-items:center;gap:10px">'+logoHtml+'<div><div style="font-weight:800;font-size:15px">'+esc(db.settings.name)+'</div><div style="font-size:9.5px;color:#666">'+socialLine+'</div></div></div><div style="text-align:right"><div style="font-size:9px;color:#666;font-weight:700">FOLIO</div><div style="font-weight:800;font-size:14px">'+esc(j.folio)+'</div></div></div>'+
  '<div class="lbl-mid"><div style="font-size:9.5px;color:#666;font-weight:800;text-transform:uppercase">Para</div><div style="font-size:17px;font-weight:800;margin:2px 0 4px">'+esc(j.client)+'</div><div style="font-size:11.5px;color:#333">'+esc(j.product)+'</div>'+(balLine?'<div style="margin-top:6px;font-size:11px">'+balLine+'</div>':'')+'</div>'+
  '<div class="lbl-foot"><div style="font-size:10px;color:#555;line-height:1.4"><b>¡Gracias por tu compra!</b><br>Escanea para ver más productos</div>'+(qrSrc?'<img class="lbl-qr" style="width:62px;height:62px" src="'+qrSrc+'" alt="QR">':'')+'</div>'+
  '</div></div>';
 }else{
  html='<div class="lbl-sheet"><div class="lbl-thanks">'+
  '<div class="lbl-head"><div style="display:flex;align-items:center;gap:12px">'+logoHtml+'<div><div style="font-weight:800;font-size:18px">'+esc(db.settings.name)+'</div><div style="font-size:10.5px;color:#666">Emprendimiento creativo · Personalizado a tu medida</div></div></div><div style="text-align:right"><div style="font-size:9.5px;color:#666;font-weight:700;text-transform:uppercase">Pedido</div><div style="font-weight:800;font-size:16px">'+esc(j.folio)+'</div></div></div>'+
  '<div class="lbl-mid" style="text-align:center;padding:18px 8px"><div style="font-size:11px;text-transform:uppercase;letter-spacing:.12em;color:#0f6f66;font-weight:800;margin-bottom:6px">¡Gracias por tu compra!</div><div style="font-size:22px;font-weight:800;margin-bottom:8px">'+esc(j.client)+'</div><div style="font-size:13px;color:#444;max-width:340px;margin:0 auto 10px;line-height:1.55">'+esc(msg)+'</div><div style="font-size:11px;color:#666">Artículo: <b>'+esc(j.product)+'</b>'+(balLine?' · '+balLine:'')+'</div></div>'+
  '<div class="lbl-foot"><div style="font-size:10.5px;color:#555;line-height:1.5"><b>¿Te gustó tu pedido?</b><br>Escanea el QR para ver nuestro catálogo o dejarnos tu calificación ★<br><span style="color:#18191d;font-weight:700">'+socialLine+'</span></div>'+(qrSrc?'<img class="lbl-qr" src="'+qrSrc+'" alt="QR Catálogo">':'')+'</div>'+
  '</div></div>';
 }
 closeLabelModal();
 $("printSheet").innerHTML=html;
 var prev=document.title;document.title="Etiqueta-"+(j.folio||"Paquete");
 window.print();
 setTimeout(function(){document.title=prev},600);
}
function openJob(id){
 editJob=id||null;
 syncMachineSelects();
 var j=id?db.jobs.filter(function(x){return x.id===id})[0]:null;
 $("jobTitle").textContent=j?"Editar pedido":"Nuevo pedido";
 $("jFolio").value=j?j.folio:nextFolio();
 $("jStage").value=j?j.stage:"queue";
 $("jClient").value=j?j.client:(db.clients[0]?db.clients[0].name:"");
 $("jProd").value=j?j.product:"";
 $("jTech").value=j?(j.tech||"laser"):(db.machines[0]?db.machines[0].tech:"laser");
 $("jHours").value=j?j.hours:1.5;
 $("jDue").value=j?(j.due||""):"";
 $("jPrio").value=j?(j.prio||"normal"):"normal";
 $("jPaid").value=j?(j.paidStatus||"Anticipo"):"Anticipo";
 $("jBal").value=j&&j.balance!=null?j.balance:0;
 $("jNotes").value=j?(j.notes||""):"";
 jobDraftChk=j&&Array.isArray(j.checklist)?JSON.parse(JSON.stringify(j.checklist)):[];
 renderJobChkEditor();
 var rf=j&&j.refImg?j.refImg:"";
 $("jobDrawer").setAttribute("data-ref",rf);
 $("jobRefPrev").innerHTML=rf?'<img src="'+rf+'">':"Subir mockup o referencia";
 $("btnPrintJobDr").style.display=j?"inline-flex":"none";
 if($("btnLabelJobDr"))$("btnLabelJobDr").style.display=j?"inline-flex":"none";
 $("btnSaveJobDr").style.gridColumn="span 2";
 openDrawer("jobDrawer");
}
function saveJob(){
 var prod=$("jProd").value.trim();if(!prod)return toast("Escribe la descripción del pedido");
 var obj={
  folio:$("jFolio").value.trim()||nextFolio(),
  stage:$("jStage").value||"queue",
  client:$("jClient").value.trim()||"Cliente",
  product:prod,
  tech:$("jTech").value||"laser",
  hours:Math.max(0,+$("jHours").value||0),
  due:$("jDue").value||"",
  prio:$("jPrio").value||"normal",
  paidStatus:$("jPaid").value||"Anticipo",
  balance:Math.max(0,+$("jBal").value||0),
  checklist:JSON.parse(JSON.stringify(jobDraftChk)),
  refImg:$("jobDrawer").getAttribute("data-ref")||"",
  notes:$("jNotes").value.trim()
 };
 if(editJob){
  for(var i=0;i<db.jobs.length;i++)if(db.jobs[i].id===editJob){obj.id=editJob;db.jobs[i]=Object.assign({},db.jobs[i],obj);logMachineHours(db.jobs[i])}
 }else{
  obj.id=uid();obj.elapsedSec=0;obj.timerRunning=false;obj.timerStart=0;
  db.jobs.push(obj);logMachineHours(obj);
 }
 editJob=null;save();closeDrawers();renderBoard();refreshCounts();toast("Pedido guardado");
}
function moveJob(id,d){
 for(var i=0;i<db.jobs.length;i++)if(db.jobs[i].id===id){
  var keys=stages.map(function(s){return s.k}),idx=keys.indexOf(db.jobs[i].stage)+d;
  if(idx>=0&&idx<keys.length){
   db.jobs[i].stage=keys[idx];
   if(keys[idx]==="ready"&&db.jobs[i].timerRunning){db.jobs[i].elapsedSec=jobTotalSec(db.jobs[i]);db.jobs[i].timerRunning=false;db.jobs[i].timerStart=0}
   logMachineHours(db.jobs[i]);
  }
 }
 save();renderBoard();refreshCounts();
}
function delJob(id){
 var job=db.jobs.filter(function(j){return j.id===id})[0];
 confirmAction("Eliminar pedido","¿Seguro que deseas eliminar "+(job?job.folio+" ("+job.product+")":"este pedido")+"?","Eliminar pedido",function(){
  db.jobs=db.jobs.filter(function(j){return j.id!==id});save();renderBoard();refreshCounts();toast("Pedido eliminado");
 });
}

/* INVENTARIO */
function invState(i){
 if(i.stock<=i.min*.4)return {c:"bd",t:"Crítico"};
 if(i.stock<i.min)return {c:"wn",t:"Bajo"};
 return {c:"ok",t:"Sano"};
}
function invCapacity(i){
 if(!i)return 100;
 var cap=+i.capacity||0;
 if(cap>=Math.max(1,+i.stock||0))return cap;
 if(i.matType==="filament"){
  var sp=i.spoolType==="500"?500:(i.spoolType==="250"?250:1000);
  return Math.max(sp,+i.stock||0,100);
 }
 if(i.matType==="vinyl"){
  return Math.max(300,+i.stock||0,(+i.min||100)*3);
 }
 if(i.matType==="sheets"){
  return Math.max(+i.packQty||20,+i.stock||0,(+i.min||5)*3);
 }
 return Math.max((+i.min||5)*3,+i.stock||0,10);
}
function invHealthInfo(i){
 var st=Math.max(0,+i.stock||0);
 var cap=Math.max(1,invCapacity(i));
 var pct=Math.max(0,Math.min(100,Math.round((st/cap)*100)));
 var s=invState(i);
 var cls=s.c==="bd"?"bd":(s.c==="wn"||pct<=30?"wn":"ok");
 return {pct:pct,cap:cap,cls:cls,label:s.t};
}
var invMatType="standard",invCustomMatLabel="",invFilUnit="g",invSpoolType="1000",invVinUnit="cm",invDraftScraps=[],invKindTab="stock",invDraftKind="stock",invDraftOrigin="own",invDraftImg="",invDraftColors=[];
var PRESET_STOCK_COLORS=[
 {name:"Negro",hex:"#18181b"},
 {name:"Blanco",hex:"#f8fafc"},
 {name:"Gris",hex:"#6b7280"},
 {name:"Plata",hex:"#cbd5e1"},
 {name:"Dorado",hex:"#d4af37"},
 {name:"Rose Gold",hex:"#e2a79d"},
 {name:"Rojo",hex:"#dc2626"},
 {name:"Vino",hex:"#7f1d1d"},
 {name:"Coral",hex:"#fb7185"},
 {name:"Rosa",hex:"#ec4899"},
 {name:"Rosa pastel",hex:"#f9a8d4"},
 {name:"Naranja",hex:"#f97316"},
 {name:"Amarillo",hex:"#eab308"},
 {name:"Crema",hex:"#f5f0e1"},
 {name:"Beige",hex:"#d6b892"},
 {name:"Café",hex:"#78350f"},
 {name:"Verde",hex:"#16a34a"},
 {name:"Menta",hex:"#6ee7b7"},
 {name:"Turquesa",hex:"#14b8a6"},
 {name:"Celeste",hex:"#38bdf8"},
 {name:"Azul",hex:"#2563eb"},
 {name:"Azul marino",hex:"#1e3a8a"},
 {name:"Lila",hex:"#c084fc"},
 {name:"Morado",hex:"#7c3aed"}
];
var DEFAULT_INV_UNITS=["pz","juego","paquete","caja","rollo","metro","par","set"];
var DEFAULT_SH_SIZES=["Carta (21.5 × 28 cm)","A4 (21 × 29.7 cm)","Tabloide (28 × 43 cm)","A3 (29.7 × 42 cm)","Personalizado"];
var DEFAULT_SH_TYPES=["Vinil imprimible brillante","Vinil imprimible mate","Papel fotográfico adhesivo","Vinil transparente","Holográfico adhesivo","Kraft adhesivo","Laminado protector"];
var DEFAULT_FIL_MATS=["PLA","PLA+","PLA Silk","PETG","TPU","ABS","ASA","Otro"];
var DEFAULT_STICKER_MATS=["Vinil brillante","Vinil mate","Vinil transparente","Holográfico","Papel fotográfico","Kraft adhesivo","Vinil de corte","DTF"];
var DEFAULT_LAM_TYPES=["Brillante","Mate","Holográfico","Glitter"];
var DEFAULT_VR_LAYERS=["1 color","2 colores / capas","3 colores / capas","4 colores / capas"];
var DEFAULT_EXP_CATS=["Materiales","Mantenimiento","Servicios / Luz","Envíos","Marketing","Otros"];
var DEFAULT_PAY_METHODS=["Transferencia","Efectivo","Tarjeta","Depósito"];
var DEFAULT_PLAN_CATS=["Máquina / Equipo","Insumos / Stock","Herramienta","Software / Mejora","Otro"];
var DEFAULT_PLAN_PRIOS=["Alta","Media","Baja"];
function ensureCustomLists(){
 if(!db.customLists||typeof db.customLists!=="object")db.customLists={};
 var cl=db.customLists;
 ["stockCats","sizes","units","matTypes","filMats","sheetSizes","sheetTypes","stickerMats","spools","calcTypes","lamTypes","vrLayers","expCats","payMethods","planCats","planPrios","laserModes","cutModes","weedingLevels","tdRisks","tdExtras"].forEach(function(k){
  if(!Array.isArray(cl[k]))cl[k]=[];
 });
 if(!cl.edited||typeof cl.edited!=="object")cl.edited={};
 if(!Array.isArray(cl.colors))cl.colors=[];
 return cl;
}
function allAvailableColors(){
 var cl=ensureCustomLists();
 var out=[],seen={};
 PRESET_STOCK_COLORS.concat(cl.colors).forEach(function(c){
  if(!c||!c.name)return;
  var k=String(c.name).trim().toLowerCase();
  if(!k||seen[k])return;
  seen[k]=true;
  out.push({name:String(c.name).trim(),hex:c.hex||colorNameToHex(c.name)});
 });
 return out;
}
function itemColorList(it){
 if(!it)return [];
 var out=[],seen={};
 var pushC=function(nm,hx){
  var n=String(nm||"").trim();if(!n)return;
  var k=n.toLowerCase();if(seen[k])return;
  seen[k]=true;out.push({name:n,hex:hx||colorNameToHex(n)});
 };
 if(Array.isArray(it.colors)&&it.colors.length)it.colors.forEach(function(c){if(c)pushC(c.name,c.hex)});
 if(!out.length&&it.color)pushC(it.color,it.colorHex);
 return out;
}
function renderInvColorPalette(){
 var grid=$("invColorPalette"),bar=$("invColorSelBar");
 var all=allAvailableColors();
 var selKeys={};
 invDraftColors.forEach(function(c){selKeys[String(c.name||"").toLowerCase()]=true});
 if(grid){
  grid.innerHTML=all.map(function(c,idx){
   var on=!!selKeys[c.name.toLowerCase()];
   return '<button type="button" class="inv-clr-dot'+(on?' on':'')+'" title="'+esc(c.name)+'" aria-label="'+esc(c.name)+'" style="background:'+esc(c.hex)+'" onclick="toggleInvDraftColor('+idx+')"></button>';
  }).join("");
 }
 if(bar){
  bar.innerHTML=invDraftColors.length?invDraftColors.map(function(c,idx){
   return '<span class="inv-clr-chip"><i style="background:'+esc(c.hex)+'"></i><span>'+esc(c.name)+'</span><button type="button" onclick="removeInvDraftColor('+idx+')" aria-label="Quitar">×</button></span>';
  }).join(""):'<span style="font-size:11.5px;color:var(--m)">Toca uno o varios círculos para marcar los colores disponibles.</span>';
 }
 var first=invDraftColors[0]||null;
 if($("iStdColor"))$("iStdColor").value=first?first.name:"";
 if($("iStdColorHex"))$("iStdColorHex").value=(first&&first.hex&&first.hex.charAt(0)==="#")?first.hex:"#18181b";
}
function toggleInvDraftColor(idx){
 var all=allAvailableColors(),c=all[idx];if(!c)return;
 var key=c.name.toLowerCase(),found=-1;
 for(var i=0;i<invDraftColors.length;i++)if(String(invDraftColors[i].name||"").toLowerCase()===key){found=i;break}
 if(found>=0)invDraftColors.splice(found,1);
 else invDraftColors.push({name:c.name,hex:c.hex});
 renderInvColorPalette();
}
function removeInvDraftColor(idx){
 invDraftColors.splice(idx,1);
 renderInvColorPalette();
}
function openQuickColorModal(){
 if($("qcHex"))$("qcHex").value="#3b82f6";
 if($("qcName"))$("qcName").value="";
 syncQuickColorPrev();
 if($("quickColorModal"))$("quickColorModal").classList.add("on");
 setTimeout(function(){if($("qcName"))$("qcName").focus()},60);
}
function closeQuickColorModal(){
 if($("quickColorModal"))$("quickColorModal").classList.remove("on");
}
function syncQuickColorPrev(){
 var hx=$("qcHex")?$("qcHex").value:"#3b82f6";
 if($("qcPrev"))$("qcPrev").style.background=hx;
}
function saveQuickColor(){
 var nm=($("qcName")?$("qcName").value:"").trim();
 if(!nm)return toast("Escribe el nombre del color");
 var hx=$("qcHex")?$("qcHex").value:"#3b82f6";
 var cl=ensureCustomLists();
 var key=nm.toLowerCase();
 var ex=cl.colors.filter(function(c){return String(c.name||"").toLowerCase()===key})[0];
 if(ex)ex.hex=hx;
 else cl.colors.push({name:nm,hex:hx});
 var inDraft=invDraftColors.some(function(c){return String(c.name||"").toLowerCase()===key});
 if(!inDraft)invDraftColors.push({name:nm,hex:hx});
 else invDraftColors.forEach(function(c){if(String(c.name||"").toLowerCase()===key)c.hex=hx});
 save();
 closeQuickColorModal();
 renderInvColorPalette();
 toast("Color agregado ✓");
}
function fillSelectWithCustom(elId,baseList,customList,emptyLabel,preferVal){
 var el=$(elId);if(!el)return;
 var cur=preferVal!==undefined?preferVal:el.value;
 var seen={},vals=[];
 (baseList||[]).concat(customList||[]).forEach(function(v){
  var s=String(v||"").trim();if(!s)return;
  var k=s.toLowerCase();if(seen[k])return;
  seen[k]=true;vals.push(s);
 });
 if(cur&&!seen[String(cur).toLowerCase()]){vals.push(cur);seen[String(cur).toLowerCase()]=true}
 var html=emptyLabel!==null?('<option value="">'+esc(emptyLabel)+'</option>'):"";
 html+=vals.map(function(v){return '<option value="'+esc(v)+'">'+esc(v)+'</option>'}).join("");
 el.innerHTML=html;
 el.value=cur||((emptyLabel===null&&vals[0])?vals[0]:"");
}
function onInvUnitSelChange(){
 if($("iUnit")&&$("iUnitSel"))$("iUnit").value=$("iUnitSel").value||"pz";
}
function renderInvSizePills(){
 var box=$("invSizePills");if(!box)return;
 var cl=ensureCustomLists();
 if(!cl.sizes.length){box.innerHTML="";box.style.display="none";return}
 box.style.display="flex";
 box.innerHTML=cl.sizes.map(function(sz){
  return '<button class="pill-opt sm" type="button" data-isz="'+esc(sz)+'" onclick="toggleInvSizePill(\''+esc(sz).replace(/'/g,"\\'")+'\')">'+esc(sz)+'</button>';
 }).join("");
 syncInvSizePillsActive();
}
function syncInvSizePillsActive(){
 var raw=($("iStdSize")?$("iStdSize").value:"").split(",").map(function(x){return x.trim().toLowerCase()}).filter(Boolean);
 var bs=document.querySelectorAll("#invSizePills [data-isz]");
 for(var i=0;i<bs.length;i++){
  var v=(bs[i].getAttribute("data-isz")||"").toLowerCase();
  bs[i].classList.toggle("on",raw.indexOf(v)>=0);
 }
}
function toggleInvSizePill(sz){
 var cur=($("iStdSize")?$("iStdSize").value:"").split(",").map(function(x){return x.trim()}).filter(Boolean);
 var key=String(sz||"").trim().toLowerCase(),idx=-1;
 for(var i=0;i<cur.length;i++)if(cur[i].toLowerCase()===key){idx=i;break}
 if(idx>=0)cur.splice(idx,1);
 else cur.push(sz);
 if($("iStdSize"))$("iStdSize").value=cur.join(", ");
 syncInvSizePillsActive();
}
function renderCustomMatPills(){
 var box=$("invMatPills");if(!box)return;
 var old=box.querySelectorAll('[data-mt-custom="1"]');
 for(var i=0;i<old.length;i++)old[i].remove();
 var cl=ensureCustomLists();
 cl.matTypes.forEach(function(mt){
  var b=document.createElement("button");
  b.type="button";b.className="pill-opt sm";
  b.setAttribute("data-mt","custom:"+mt);
  b.setAttribute("data-mt-custom","1");
  b.textContent=mt;
  b.onclick=function(){setInvMatType("custom:"+mt)};
  box.appendChild(b);
 });
}
function renderCustomSpoolPills(){
 var box=$("invSpoolPills");if(!box)return;
 var old=box.querySelectorAll('[data-sp-custom="1"]');
 for(var i=0;i<old.length;i++)old[i].remove();
 var cl=ensureCustomLists();
 cl.spools.forEach(function(sp){
  var num=parseInt(String(sp).replace(/[^0-9]/g,""),10)||0;
  var val=num>0?String(num):"custom";
  var b=document.createElement("button");
  b.type="button";b.className="pill-opt sm";
  b.setAttribute("data-sp",val);
  b.setAttribute("data-sp-custom","1");
  b.textContent=sp;
  b.onclick=function(){setInvSpoolType(val)};
  box.appendChild(b);
 });
}
function renderCustomStickerMatPills(){
 var box=$("pStickerMatPills");if(!box)return;
 var old=box.querySelectorAll('[data-sm-custom="1"]');
 for(var i=0;i<old.length;i++)old[i].remove();
 var cl=ensureCustomLists();
 cl.stickerMats.forEach(function(sm){
  var b=document.createElement("button");
  b.type="button";b.className="pill-opt sm";
  b.setAttribute("data-sm",sm);
  b.setAttribute("data-sm-custom","1");
  b.textContent=sm;
  b.onclick=function(){pickProdStickerMat(sm)};
  box.appendChild(b);
 });
 syncProdStickerMatPills();
}
function fillCalcTypeSelect(preferVal){
 var el=$("mCalcType");if(!el)return;
 var cur=preferVal!==undefined?preferVal:el.value;
 var cl=ensureCustomLists();
 var opts=[
  {v:"piece",t:"Por pieza / artículo (Láser, Sublimación, CNC, Bordado)"},
  {v:"vinyl",t:"Corte y plotter (vinil, papel, cartulina, stickers)"},
  {v:"print",t:"Impresora (hojas, fotos, tinta y laminado)"},
  {v:"3d",t:"Impresión 3D (bobina en gramos y $/kg)"}
 ];
 cl.calcTypes.forEach(function(ct){
  var s=String(ct||"").trim();if(!s)return;
  opts.push({v:"custom:"+s,t:s});
 });
 if(cur&&!opts.some(function(o){return o.v===cur})){
  opts.push({v:cur,t:calcTypeLabel(cur)});
 }
 el.innerHTML=opts.map(function(o){return '<option value="'+esc(o.v)+'">'+esc(o.t)+'</option>'}).join("");
 el.value=cur||"piece";
}
function getEffectiveOptList(kind){
 var m=QUICK_ADD_META[kind];if(!m)return [];
 var cl=ensureCustomLists();
 if(cl.edited&&Array.isArray(cl.edited[m.list]))return cl.edited[m.list].slice();
 var out=[],seen={};
 (m.defaults||[]).concat(cl[m.list]||[]).forEach(function(v){
  var s=String(v||"").trim();if(!s)return;
  var k=s.toLowerCase();if(seen[k])return;
  seen[k]=true;out.push(s);
 });
 return out;
}
function fillVrLayersSelect(){
 var el=$("qVrLayers");if(!el)return;
 var cur=el.value||"1";
 var list=getEffectiveOptList("vrLayers");
 el.innerHTML=list.map(function(lbl,idx){
  var num=parseInt(String(lbl).replace(/[^0-9]/g,""),10)||(idx+1);
  return '<option value="'+num+'">'+esc(lbl)+'</option>';
 }).join("");
 if(el.querySelector('option[value="'+cur+'"]'))el.value=cur;
}
function syncCustomOptionControls(pref){
 pref=pref||{};
 var cl=ensureCustomLists();
 var stCats=getEffectiveOptList("stockCat");
 var units=getEffectiveOptList("unit");
 var shSizes=getEffectiveOptList("sheetSize");
 var shTypes=getEffectiveOptList("sheetType");
 var filMats=getEffectiveOptList("filMat");
 var lamTypes=getEffectiveOptList("lamType");
 var expCats=getEffectiveOptList("expCat");
 var payMeths=getEffectiveOptList("payMethod");
 var planCats=getEffectiveOptList("planCat");
 var planPrios=getEffectiveOptList("planPrio");
 fillSelectWithCustom("iStockCat",[],stCats,"Sin categoría",pref.iStockCat);
 fillSelectWithCustom("pStockCat",[],stCats,"Sin categoría",pref.pStockCat);
 fillSelectWithCustom("iUnitSel",[],units,null,pref.unit);
 if($("iUnit")&&$("iUnitSel"))$("iUnit").value=$("iUnitSel").value||"pz";
 fillSelectWithCustom("iShSize",[],shSizes,null,pref.sheetSize);
 fillSelectWithCustom("qEpSize",[],shSizes,null,undefined);
 fillSelectWithCustom("iShType",[],shTypes,null,pref.sheetType);
 fillSelectWithCustom("qEpType",[],shTypes,null,undefined);
 fillSelectWithCustom("qEpLamType",[],lamTypes,null,undefined);
 fillSelectWithCustom("iFilMat",[],filMats,null,pref.filMat);
 fillSelectWithCustom("eCat",[],expCats,null,undefined);
 fillSelectWithCustom("rcCat",[],expCats,null,undefined);
 fillSelectWithCustom("expFilter",[],expCats,"Todas las categorías",undefined);
 fillSelectWithCustom("ePay",[],payMeths,null,undefined);
 fillSelectWithCustom("rcPay",[],payMeths,null,undefined);
 fillSelectWithCustom("payMethod",[],payMeths,null,undefined);
 fillSelectWithCustom("expPayFilter",[],payMeths,"Todos los pagos",undefined);
 fillSelectWithCustom("plCat",[],planCats,null,undefined);
 fillSelectWithCustom("plPrio",[],planPrios,null,undefined);
 fillVrLayersSelect();
 fillCalcTypeSelect(pref.calcType);
 renderInvSizePills();
 renderCustomMatPills();
 renderCustomSpoolPills();
 renderCustomStickerMatPills();
 if(typeof renderQuoteCustomPills==="function")renderQuoteCustomPills();
}
var DEFAULT_LASER_MODES=["1 cara (×1)","2 caras (×2)","Grabado profundo (×1.5)"];
var DEFAULT_CUT_MODES=["Kiss-cut","Die-cut","Corte a pulso (0 min)"];
var DEFAULT_WEEDING_LEVELS=["Fácil (5 min)","Medio (12 min)","Detallado (25 min)"];
var DEFAULT_TD_RISKS=["0%","5%","10%","15%"];
var DEFAULT_TD_EXTRAS=["Argolla ($6)","Imán ($8)","Lijado / pintado ($25)"];
var quickAddKind="";
var QUICK_ADD_META={
 laserModes:{title:"Modos / caras de grabado",sub:"Usa ×N para multiplicar el tiempo (como ×2)",lbl:"Agregar modo o caras",list:"laserModes",defaults:DEFAULT_LASER_MODES},
 cutModes:{title:"Tipos de corte",sub:"Incluye 'pulso' o '0 min' si no usa plotter",lbl:"Agregar tipo de corte",list:"cutModes",defaults:DEFAULT_CUT_MODES},
 weedingLevels:{title:"Niveles de depilado",sub:"Incluye los minutos entre paréntesis",lbl:"Agregar nivel de depilado",list:"weedingLevels",defaults:DEFAULT_WEEDING_LEVELS},
 tdRisks:{title:"Márgenes de riesgo 3D",sub:"Respaldo ante fallos de impresión (%)",lbl:"Agregar porcentaje (%)",list:"tdRisks",defaults:DEFAULT_TD_RISKS},
 tdExtras:{title:"Extras rápidos por pieza",sub:"Incluye el monto con signo $ (como $12)",lbl:"Agregar extra rápido",list:"tdExtras",defaults:DEFAULT_TD_EXTRAS},
 stockCat:{title:"Categorías de productos",sub:"Agrega, renombra o elimina tus categorías de Stock y Catálogo",lbl:"Agregar categoría",list:"stockCats",defaults:[]},
 matType:{title:"Formatos de medición",sub:"Agrega, edita o elimina formatos personalizados",lbl:"Agregar formato",list:"matTypes",defaults:[]},
 size:{title:"Medidas / tamaños",sub:"Agrega o edita tamaños disponibles para Stock",lbl:"Agregar medida o tamaño",list:"sizes",defaults:[]},
 unit:{title:"Unidades de medida",sub:"Agrega, edita o elimina unidades disponibles",lbl:"Agregar unidad",list:"units",defaults:DEFAULT_INV_UNITS},
 sheetSize:{title:"Tamaños de hoja",sub:"Agrega, edita o elimina medidas de hoja",lbl:"Agregar tamaño de hoja",list:"sheetSizes",defaults:DEFAULT_SH_SIZES},
 sheetType:{title:"Tipos / acabados de hoja",sub:"Agrega, edita o elimina papeles y viniles de hoja",lbl:"Agregar tipo de hoja",list:"sheetTypes",defaults:DEFAULT_SH_TYPES},
 lamType:{title:"Acabados de laminado",sub:"Agrega, edita o elimina tipos de laminado protector",lbl:"Agregar acabado",list:"lamTypes",defaults:DEFAULT_LAM_TYPES},
 vrLayers:{title:"Colores / capas de vinil",sub:"Agrega o edita opciones de capas de color",lbl:"Agregar opción de capas",list:"vrLayers",defaults:DEFAULT_VR_LAYERS},
 filMat:{title:"Materiales de filamento",sub:"Agrega, edita o elimina materiales 3D",lbl:"Agregar material",list:"filMats",defaults:DEFAULT_FIL_MATS},
 stickerMat:{title:"Papeles y viniles (Stickers)",sub:"Agrega o elimina materiales rápidos para Stickers",lbl:"Agregar papel o vinil",list:"stickerMats",defaults:[]},
 spool:{title:"Tipos de carrete",sub:"Agrega o edita presentaciones de carrete",lbl:"Agregar carrete",list:"spools",defaults:[]},
 calcType:{title:"Tipos de cotización",sub:"Agrega, edita o elimina modelos de cotización propios",lbl:"Agregar tipo de cotización",list:"calcTypes",defaults:[]},
 expCat:{title:"Categorías de gastos",sub:"Agrega, edita o elimina categorías de tus Finanzas",lbl:"Agregar categoría de gasto",list:"expCats",defaults:DEFAULT_EXP_CATS},
 payMethod:{title:"Métodos de pago",sub:"Agrega, edita o elimina formas de pago y cobro",lbl:"Agregar método de pago",list:"payMethods",defaults:DEFAULT_PAY_METHODS},
 planCat:{title:"Categorías de inversión",sub:"Agrega o edita categorías para compras futuras",lbl:"Agregar categoría",list:"planCats",defaults:DEFAULT_PLAN_CATS},
 planPrio:{title:"Niveles de prioridad",sub:"Agrega o edita niveles de prioridad",lbl:"Agregar prioridad",list:"planPrios",defaults:DEFAULT_PLAN_PRIOS}
};
function renderQuickOptList(){
 var wrap=$("qaListWrap"),box=$("qaList"),rst=$("qaResetBtn");
 var m=QUICK_ADD_META[quickAddKind];if(!wrap||!box||!m)return;
 var list=getEffectiveOptList(quickAddKind);
 var cl=ensureCustomLists();
 var hasDef=Array.isArray(m.defaults)&&m.defaults.length>0;
 if(rst)rst.style.display=(hasDef&&cl.edited&&Array.isArray(cl.edited[m.list]))?"inline-flex":"none";
 wrap.style.display=list.length?"block":"none";
 box.innerHTML=list.map(function(val,idx){
  return '<div class="qa-row">'+
   '<input class="fd" value="'+esc(val)+'" onchange="renameQuickOpt('+idx+',this.value)">'+
   '<button class="ic" type="button" title="Eliminar" style="width:32px;height:32px;color:var(--b)" onclick="delQuickOpt('+idx+')">×</button>'+
  '</div>';
 }).join("");
}
function ensureEditableOptList(kind){
 var m=QUICK_ADD_META[kind];if(!m)return [];
 var cl=ensureCustomLists();
 if(m.defaults&&m.defaults.length){
  if(!Array.isArray(cl.edited[m.list]))cl.edited[m.list]=getEffectiveOptList(kind);
  return cl.edited[m.list];
 }
 return cl[m.list];
}
function renameQuickOpt(idx,newVal){
 var v=String(newVal||"").trim();
 if(!v){renderQuickOptList();return toast("El nombre no puede quedar vacío")}
 var arr=ensureEditableOptList(quickAddKind);
 if(idx<0||idx>=arr.length)return;
 arr[idx]=v;
 save();syncCustomOptionControls();renderQuickOptList();
 toast("Opción actualizada ✓");
}
function delQuickOpt(idx){
 var arr=ensureEditableOptList(quickAddKind);
 if(idx<0||idx>=arr.length)return;
 arr.splice(idx,1);
 save();syncCustomOptionControls();renderQuickOptList();
 toast("Opción eliminada");
}
function resetQuickOptDefaults(){
 var m=QUICK_ADD_META[quickAddKind];if(!m)return;
 var cl=ensureCustomLists();
 if(cl.edited)delete cl.edited[m.list];
 save();syncCustomOptionControls();renderQuickOptList();
 toast("Opciones originales restauradas ✓");
}
function openQuickAddOpt(kind){
 var m=QUICK_ADD_META[kind];if(!m)return;
 quickAddKind=kind;
 if($("qaTitle"))$("qaTitle").textContent=m.title;
 if($("qaSub"))$("qaSub").textContent=m.sub;
 if($("qaLbl"))$("qaLbl").textContent=m.lbl;
 if($("qaInput"))$("qaInput").value="";
 renderQuickOptList();
 if($("quickAddOptModal"))$("quickAddOptModal").classList.add("on");
 setTimeout(function(){if($("qaInput"))$("qaInput").focus()},60);
}
function closeQuickAddOpt(){
 if($("quickAddOptModal"))$("quickAddOptModal").classList.remove("on");
}
function saveQuickAddOpt(){
 var m=QUICK_ADD_META[quickAddKind];if(!m)return closeQuickAddOpt();
 var val=($("qaInput")?$("qaInput").value:"").trim();
 if(!val)return toast("Escribe un nombre para agregarlo");
 var arr=ensureEditableOptList(quickAddKind);
 var exists=arr.some(function(x){return String(x).toLowerCase()===val.toLowerCase()});
 if(!exists)arr.push(val);
 save();
 if($("qaInput"))$("qaInput").value="";
 syncCustomOptionControls();
 renderQuickOptList();
 if(quickAddKind==="stockCat"){
  if($("iStockCat"))$("iStockCat").value=val;
  if($("pStockCat"))$("pStockCat").value=val;
 }else if(quickAddKind==="unit"){
  if($("iUnitSel"))$("iUnitSel").value=val;
  if($("iUnit"))$("iUnit").value=val;
 }else if(quickAddKind==="size"){
  toggleInvSizePill(val);
 }else if(quickAddKind==="matType"){
  syncInvMatPillsForTech();
  setInvMatType("custom:"+val);
 }else if(quickAddKind==="sheetSize"){
  if($("iShSize"))$("iShSize").value=val;
  if($("qEpSize"))$("qEpSize").value=val;
  syncInvSheetsCalc();
 }else if(quickAddKind==="sheetType"){
  if($("iShType"))$("iShType").value=val;
  if($("qEpType"))$("qEpType").value=val;
  syncInvSheetsCalc();
 }else if(quickAddKind==="lamType"){
  if($("qEpLamType"))$("qEpLamType").value=val;
 }else if(quickAddKind==="filMat"){
  if($("iFilMat"))$("iFilMat").value=val;
  syncInvFilCalc();
 }else if(quickAddKind==="stickerMat"){
  pickProdStickerMat(val);
 }else if(quickAddKind==="spool"){
  var num=parseInt(val.replace(/[^0-9]/g,""),10)||0;
  setInvSpoolType(num>0?String(num):"custom");
 }else if(quickAddKind==="calcType"){
  if($("mCalcType"))$("mCalcType").value="custom:"+val;
 }else if(quickAddKind==="expCat"){
  if($("eCat"))$("eCat").value=val;
  if($("rcCat"))$("rcCat").value=val;
 }else if(quickAddKind==="payMethod"){
  if($("ePay"))$("ePay").value=val;
  if($("rcPay"))$("rcPay").value=val;
  if($("payMethod"))$("payMethod").value=val;
 }else if(quickAddKind==="planCat"){
  if($("plCat"))$("plCat").value=val;
 }else if(quickAddKind==="planPrio"){
  if($("plPrio"))$("plPrio").value=val;
 }
 toast("Opción agregada ✓");
}
function invItemKind(i){
 if(!i)return "stock";
 if(i.kind==="supply"||i.kind==="stock")return i.kind;
 if(i.matType==="filament"||i.matType==="vinyl"||i.matType==="sheets")return "supply";
 return "stock";
}
function setInvKindTab(k){
 invKindTab=(k==="supply")?"supply":"stock";
 var bs=document.querySelectorAll("#invKindTabs [data-ik]");
 for(var i=0;i<bs.length;i++)bs[i].classList.toggle("on",bs[i].getAttribute("data-ik")===invKindTab);
 renderInv();
}
function setInvOrigin(o){
 invDraftOrigin=(o==="bought")?"bought":"own";
 var bs=document.querySelectorAll("#invOriginPills [data-orig]");
 for(var i=0;i<bs.length;i++)bs[i].classList.toggle("on",bs[i].getAttribute("data-orig")===invDraftOrigin);
}
function setInvKind(k){
 invDraftKind=(k==="supply")?"supply":"stock";
 var bs=document.querySelectorAll("#invKindPills [data-ikd]");
 for(var i=0;i<bs.length;i++)bs[i].classList.toggle("on",bs[i].getAttribute("data-ikd")===invDraftKind);
 if($("iStockCatWrap"))$("iStockCatWrap").style.display=(invDraftKind==="stock")?"block":"none";
 if($("invOriginWrap"))$("invOriginWrap").style.display=(invDraftKind==="stock")?"block":"none";
 if($("invStockCatBox"))$("invStockCatBox").style.display=(invDraftKind==="stock")?"block":"none";
 if($("invStdSizeWrap"))$("invStdSizeWrap").style.display=(invDraftKind==="stock")?"block":"none";
 if($("iNameLbl"))$("iNameLbl").textContent=(invDraftKind==="stock")?"Nombre del producto en stock":"Nombre del insumo interno";
 syncInvMatPillsForTech();
}
function uploadInvStockImg(ev){
 var f=ev.target.files&&ev.target.files[0];if(!f)return;
 ev.target.value="";
 openImgCropper(f,{aspect:"4:5",storageFolder:"products",title:"Acomodar foto del artículo"},function(data){
  invDraftImg=data;
  if($("iStockImgPrev"))$("iStockImgPrev").innerHTML='<img src="'+data+'" style="max-height:92px;border-radius:10px;object-fit:cover">';
  if($("iStockImgDelBtn"))$("iStockImgDelBtn").style.display="inline-flex";
 });
}
function removeInvStockImg(){
 invDraftImg="";
 if($("iStockImgPrev"))$("iStockImgPrev").textContent="+ Agregar foto del artículo (opcional)";
 if($("iStockImgDelBtn"))$("iStockImgDelBtn").style.display="none";
}
function syncInvMatPillsForTech(){
 var tk=$("iTech")?$("iTech").value:"laser";
 var ct=machineCalcType(tk);
 var allowed;
 if(invDraftKind==="stock"){
  allowed=["standard"];
 }else{
  allowed=ct==="3d"?["filament","standard"]:(ct==="vinyl"?["vinyl","sheets","standard"]:["standard"]);
 }
 var wrap=$("invMatPillsWrap");
 if(wrap)wrap.style.display="block";
 var bs=document.querySelectorAll("#invMatPills [data-mt]");
 for(var i=0;i<bs.length;i++){
  var mt=bs[i].getAttribute("data-mt");
  var isCust=mt&&mt.indexOf("custom:")===0;
  bs[i].style.display=(isCust||allowed.indexOf(mt)>=0)?"inline-flex":"none";
 }
 if(!invCustomMatLabel&&allowed.indexOf(invMatType)<0)setInvMatType(allowed[0]);
}
function onInvTechChange(){
 syncInvMatPillsForTech();
 var tk=$("iTech")?$("iTech").value:"laser";
 if(tk==="provider")setInvOrigin("bought");
 if(editInv)return;
 if(invDraftKind==="stock"){setInvMatType("standard");return}
 var ct=machineCalcType(tk);
 if(ct==="3d")setInvMatType("filament");
 else if(ct==="vinyl")setInvMatType("vinyl");
 else setInvMatType("standard");
}
function setInvMatType(t){
 var activeKey=t;
 if(t&&String(t).indexOf("custom:")===0){
  invMatType="standard";
  invCustomMatLabel=String(t).slice(7);
 }else{
  invMatType=(t==="filament"||t==="vinyl"||t==="sheets")?t:"standard";
  invCustomMatLabel="";
  activeKey=invMatType;
 }
 var bs=document.querySelectorAll("#invMatPills [data-mt]");
 for(var i=0;i<bs.length;i++)bs[i].classList.toggle("on",bs[i].getAttribute("data-mt")===activeKey);
 if($("invStdBox"))$("invStdBox").style.display=invMatType==="standard"?"grid":"none";
 if($("invFilBox"))$("invFilBox").style.display=invMatType==="filament"?"grid":"none";
 if($("invVinBox"))$("invVinBox").style.display=invMatType==="vinyl"?"grid":"none";
 if($("invSheetsBox"))$("invSheetsBox").style.display=invMatType==="sheets"?"grid":"none";
 if(invMatType==="filament")syncInvFilCalc();
 if(invMatType==="vinyl"){syncInvVinCalc();renderInvScrapList()}
 if(invMatType==="sheets")syncInvSheetsCalc();
}
function syncInvSheetsCalc(syncStock){
 var pp=Math.max(0,$("iShPackPrice")?+$("iShPackPrice").value:0);
 var pq=Math.max(1,$("iShPackQty")?+$("iShPackQty").value:1);
 if(syncStock&&!editInv&&$("iShStock"))$("iShStock").value=pq;
 var st=Math.max(0,$("iShStock")?+$("iShStock").value:0);
 var sz=$("iShSize")?$("iShSize").value:"Carta";
 var perSh=pp/pq;
 if($("iShCalcInfo"))$("iShCalcInfo").innerHTML='<span>Costo por hoja: <b>$'+perSh.toFixed(2)+'</b> · Paquete de '+pq+' hojas</span><span>'+esc(sz.split(" ")[0])+' · <b>'+st+' disponibles</b></span>';
}
function setInvFilUnit(u){
 var next=u==="kg"?"kg":"g";
 if(next!==invFilUnit){
  var st=Math.max(0,+$("iFilStock").value||0),mn=Math.max(0,+$("iFilMin").value||0);
  $("iFilStock").value=next==="kg"?+(st/1000).toFixed(3):Math.round(st*1000);
  $("iFilMin").value=next==="kg"?+(mn/1000).toFixed(3):Math.round(mn*1000);
  invFilUnit=next;
 }
 var bs=document.querySelectorAll("#invFilBox [data-fu]");
 for(var i=0;i<bs.length;i++)bs[i].classList.toggle("on",bs[i].getAttribute("data-fu")===invFilUnit);
 if($("iFilStockLbl"))$("iFilStockLbl").textContent=invFilUnit==="kg"?"Disponible actual (kg)":"Disponible actual (g)";
 if($("iFilMinLbl"))$("iFilMinLbl").textContent=invFilUnit==="kg"?"Mínimo alerta (kg)":"Mínimo alerta (g)";
 syncInvFilCalc();
}
function setInvSpoolType(sp){
 invSpoolType=sp||"1000";
 var bs=document.querySelectorAll("#invSpoolPills [data-sp]");
 for(var i=0;i<bs.length;i++)bs[i].classList.toggle("on",bs[i].getAttribute("data-sp")===invSpoolType);
 if(invSpoolType!=="custom"){
  var g=+invSpoolType||1000;
  $("iFilStock").value=invFilUnit==="kg"?+(g/1000).toFixed(3):g;
 }
 syncInvFilCalc("kg");
}
function syncInvFilCalc(src){
 var stRaw=Math.max(0,+$("iFilStock").value||0);
 var stG=invFilUnit==="kg"?Math.round(stRaw*1000):stRaw;
 var spG=invSpoolType==="custom"?Math.max(1,stG):(+invSpoolType||1000);
 var kgP=Math.max(0,+$("iFilKgPrice").value||0);
 var spP=Math.max(0,+$("iFilSpoolPrice").value||0);
 if(src==="kg"){
  spP=+(kgP*(spG/1000)).toFixed(2);
  $("iFilSpoolPrice").value=spP;
 }else if(src==="spool"){
  kgP=spG>0?+(spP/(spG/1000)).toFixed(2):0;
  $("iFilKgPrice").value=kgP;
 }
 var perG=kgP/1000;
 var spLbl=invSpoolType==="1000"?"Carrete 1 kg":(invSpoolType==="500"?"Carrete ½ kg":(invSpoolType==="250"?"Carrete ¼ kg":"Carrete parcial"));
 if($("iFilCalcInfo"))$("iFilCalcInfo").innerHTML='<span>Costo uso: <b>$'+perG.toFixed(3)+'/g</b> ($'+kgP.toFixed(0)+'/kg)</span><span>'+spLbl+' · <b>'+stG+' g ('+(stG/1000).toFixed(2)+' kg)</b></span>';
}
function setInvVinUnit(u){
 var next=u==="m"?"m":"cm";
 if(next!==invVinUnit){
  var st=Math.max(0,+$("iVinStock").value||0),mn=Math.max(0,+$("iVinMin").value||0);
  $("iVinStock").value=next==="m"?+(st/100).toFixed(2):Math.round(st*100);
  $("iVinMin").value=next==="m"?+(mn/100).toFixed(2):Math.round(mn*100);
  invVinUnit=next;
 }
 var bs=document.querySelectorAll("#invVinBox [data-vu]");
 for(var i=0;i<bs.length;i++)bs[i].classList.toggle("on",bs[i].getAttribute("data-vu")===invVinUnit);
 if($("iVinStockLbl"))$("iVinStockLbl").textContent=invVinUnit==="m"?"Largo disponible (m)":"Largo disponible (cm)";
 if($("iVinMinLbl"))$("iVinMinLbl").textContent=invVinUnit==="m"?"Mínimo alerta (m)":"Mínimo alerta (cm)";
 syncInvVinCalc();
}
function syncInvVinCalc(src){
 var stRaw=Math.max(0,+$("iVinStock").value||0);
 var lenCm=invVinUnit==="m"?Math.round(stRaw*100):stRaw;
 var wCm=Math.max(1,+$("iVinWidth").value||30);
 var pM=Math.max(0,+$("iVinPriceM").value||0);
 var totC=Math.max(0,+$("iVinTotalCost").value||0);
 if(src==="m"){
  totC=+(pM*(lenCm/100)).toFixed(2);
  $("iVinTotalCost").value=totC;
 }else if(src==="total"){
  pM=lenCm>0?+(totC/(lenCm/100)).toFixed(2):0;
  $("iVinPriceM").value=pM;
 }
 var perCm=pM/100,perCm2=perCm/wCm;
 if($("iVinCalcInfo"))$("iVinCalcInfo").innerHTML='<span>Costo uso: <b>$'+perCm.toFixed(2)+'/cm</b> ($'+pM.toFixed(2)+'/m · $'+perCm2.toFixed(3)+'/cm²)</span><span><b>'+lenCm+' cm ('+(lenCm/100).toFixed(2)+' m)</b></span>';
}
function addInvScrap(){
 var w=Math.max(0,+$("iScrapW").value||0),h=Math.max(0,+$("iScrapH").value||0);
 if(!w||!h)return toast("Indica ancho y alto del retazo en cm");
 var note=($("iScrapNote")?$("iScrapNote").value:"").trim();
 invDraftScraps.push({id:uid(),w:w,h:h,note:note});
 $("iScrapW").value="";$("iScrapH").value="";if($("iScrapNote"))$("iScrapNote").value="";
 renderInvScrapList();
}
function remInvScrap(idx){invDraftScraps.splice(idx,1);renderInvScrapList()}
function renderInvScrapList(){
 var box=$("iScrapList");if(!box)return;
 if(!invDraftScraps.length){box.innerHTML='<span style="font-size:11.5px;color:var(--f)">Sin retazos guardados todavía.</span>';return}
 box.innerHTML=invDraftScraps.map(function(s,idx){
  return '<span class="scrap-chip">♻️ '+s.w+' × '+s.h+' cm'+(s.note?' · '+esc(s.note):'')+'<button class="sx" type="button" onclick="remInvScrap('+idx+')">×</button></span>';
 }).join("");
}
function renderInvMacPills(){
 var bar=$("invMacPills");if(!bar)return;
 var cur=$("invTechFilter")?$("invTechFilter").value:"all";
 var macs=db.machines||[];
 var html='<button class="mac-fpill'+(cur==="all"?" on":"")+'" type="button" onclick="setInvTechFilter(\'all\')">Todas</button>';
 html+=macs.map(function(m){
  var pCls=stationPastelClass(m);
  return '<button class="mac-fpill '+pCls+(cur===m.tech?" on":"")+'" type="button" onclick="setInvTechFilter(\''+esc(m.tech)+'\')">'+machineIconSvg(m.icon)+'<span>'+esc(m.name)+'</span></button>';
 }).join("");
 html+='<button class="mac-fpill st-pastel-peach'+(cur==="provider"?" on":"")+'" type="button" onclick="setInvTechFilter(\'provider\')">'+machineIconSvg("bag")+'<span>Proveedor</span></button>';
 html+='<button class="mac-fpill st-pastel-yellow'+(cur==="service"?" on":"")+'" type="button" onclick="setInvTechFilter(\'service\')">'+machineIconSvg("spark")+'<span>Servicios</span></button>';
 bar.innerHTML=html;
}
function setInvTechFilter(t){
 if($("invTechFilter"))$("invTechFilter").value=t||"all";
 renderInv();
}
function toggleInvTool(which){
 var sTray=$("invSearchTray"),fTray=$("invStateTray");
 if(which==="search"){
  var open=sTray&&!sTray.classList.contains("on");
  if(sTray)sTray.classList.toggle("on",open);
  if(fTray)fTray.classList.remove("on");
  if(open&&$("invSearch"))setTimeout(function(){$("invSearch").focus()},40);
 }else{
  var openF=fTray&&!fTray.classList.contains("on");
  if(fTray)fTray.classList.toggle("on",openF);
  if(sTray)sTray.classList.remove("on");
 }
 syncInvToolIcons();
}
function clearInvSearch(){
 if($("invSearch"))$("invSearch").value="";
 if($("invSearchTray"))$("invSearchTray").classList.remove("on");
 renderInv();
}
function setInvStateFilter(val){
 if($("invFilter"))$("invFilter").value=val;
 if($("invStateTray"))$("invStateTray").classList.remove("on");
 renderInv();
}
function syncInvToolIcons(){
 var q=($("invSearch")?$("invSearch").value:"").trim();
 var fl=$("invFilter")?$("invFilter").value:"all";
 if($("invSearchBtn"))$("invSearchBtn").classList.toggle("on",!!q||($("invSearchTray")&&$("invSearchTray").classList.contains("on")));
 if($("invStateBtn"))$("invStateBtn").classList.toggle("on",fl!=="all"||($("invStateTray")&&$("invStateTray").classList.contains("on")));
 var dot=$("invStateDot");
 if(dot){dot.className="inv-st-dot"+(fl!=="all"?(" "+fl):"");}
 var ps=document.querySelectorAll("#invStatePills [data-isf]");
 for(var i=0;i<ps.length;i++)ps[i].classList.toggle("on",ps[i].getAttribute("data-isf")===fl);
}
function invProfitInfo(i){
 var cost=Math.max(0,+(i&&i.cost)||0);
 var sale=Math.max(0,+(i&&i.salePrice)||0);
 var qty=Math.max(0,+(i&&i.stock)||0);
 if(sale<=0)return {hasPrice:false,unit:0,pct:0,total:0,cls:"is-empty"};
 var unit=+(sale-cost).toFixed(2);
 var pct=Math.round((unit/sale)*100);
 var total=+(unit*qty).toFixed(2);
 var cls=unit>0?"is-pos":(unit===0?"is-warn":"is-neg");
 return {hasPrice:true,unit:unit,pct:pct,total:total,cls:cls};
}
function fmtSignedMoney(val){
 var abs=Math.abs(+val||0);
 var s=(+val<0)?"-":"+";
 return s+((abs>0&&abs<10)?("$"+abs.toFixed(2)):mx(abs));
}
function updateInvProfitPreview(){
 var el=$("invProfitPrev");if(!el)return;
 var cost=Math.max(0,+($("iCost")?$("iCost").value:0)||0);
 var sale=Math.max(0,+($("iSalePrice")?$("iSalePrice").value:0)||0);
 var qty=Math.max(0,+($("iStock")?$("iStock").value:0)||0);
 var uShort=esc(($("iUnit")?$("iUnit").value:"pz")||"pz");
 var p=invProfitInfo({cost:cost,salePrice:sale,stock:qty});
 if(!p.hasPrice){
  el.className="stk-profit-bar stk-profit-prev is-empty";
  el.innerHTML='<span>💡 Pon tu precio de venta para ver cuánto le ganas por '+uShort+'.</span>';
  return;
 }
 var right=qty>0?('<span class="stk-pf-tot">Stock: <b class="mono">'+fmtSignedMoney(p.total)+'</b></span>'):"";
 el.className="stk-profit-bar stk-profit-prev "+p.cls;
 el.innerHTML='<span class="stk-pf-l">💰 Ganancia <b class="mono">'+fmtSignedMoney(p.unit)+'/'+uShort+'</b> <span class="stk-pf-badge mono">'+p.pct+'%</span></span>'+right;
}
function renderInvRowHtml(i){
 var s=invState(i);
 var step=i.matType==="filament"?50:(i.matType==="vinyl"?10:1);
 var costStr=i.matType==="filament"?("$"+Number(i.cost).toFixed(3)+"/g · "+mx(i.pricePerKg||Math.round(i.cost*1000))+"/kg"):(i.matType==="vinyl"?("$"+Number(i.cost).toFixed(2)+"/cm · "+mx(i.pricePerM||Math.round(i.cost*100))+"/m"):(i.matType==="sheets"?("$"+Number(i.cost).toFixed(2)+"/hoja · "+(i.sheetSize?esc(i.sheetSize.split(" ")[0]):"Hoja")):(i.cost<10?"$"+Number(i.cost).toFixed(2):mx(i.cost))+"/"+i.unit));
 var stockDisp=i.matType==="filament"?(i.stock+' g'):(i.matType==="vinyl"?(i.stock+' cm'):(i.matType==="sheets"?(i.stock+' hojas'):(i.stock+' '+esc(i.unit))));
 var subParts=[costStr];
 if(i.matType==="filament"&&i.filMat)subParts.unshift(esc(i.filMat)+(i.color?" "+esc(i.color):""));
 if(i.matType==="sheets"&&i.sheetType)subParts.unshift(esc(i.sheetType));
 if(i.matType==="standard"){
  if(i.size)subParts.unshift(esc(i.size));
  if(i.color)subParts.unshift(esc(i.color));
  if(invItemKind(i)==="stock"&&+i.salePrice>0){
   subParts.push("Catálogo: "+mx(i.salePrice));
   var rp=invProfitInfo(i);
   if(rp.hasPrice)subParts.push("Ganancia: "+fmtSignedMoney(rp.unit)+" ("+rp.pct+"%)");
  }
 }
 if(i.matType==="vinyl"&&Array.isArray(i.scraps)&&i.scraps.length)subParts.push('<span style="color:var(--a-ink);font-weight:700">♻️ '+i.scraps.length+'</span>');
 var h=invHealthInfo(i);
 var uShort=i.matType==="filament"?"g":(i.matType==="vinyl"?"cm":esc(i.unit));
 var dotStyle=i.colorHex?('background:'+esc(i.colorHex)+';box-shadow:0 0 0 2px color-mix(in srgb,var(--t) 15%,transparent)'):(h.cls==="bd"?'background:var(--b)':(h.cls==="wn"?'background:var(--w)':'background:var(--a-ink)'));
 return '<div class="prow inv-col-row" style="cursor:pointer" onclick="openInv(\''+i.id+'\')">'+
 '<div class="inv-c-name"><span class="prow-mark"><i class="prow-dot" style="'+dotStyle+'"></i></span>'+
 '<div class="prow-info"><div class="prow-name">'+esc(i.name)+'</div>'+
 '<div class="prow-sub">'+subParts.join(" · ")+'</div>'+
 '<div class="oui-stk-meta"><span>Salud: '+h.pct+'%</span><span class="mono">'+i.stock+' / '+h.cap+' '+uShort+'</span></div>'+
 '<div class="oui-stk-bar"><i class="'+h.cls+'" style="width:'+Math.max(4,h.pct)+'%"></i></div></div></div>'+
 '<div class="inv-c-stat"><span class="bg '+s.c+'">'+s.t+'</span></div>'+
 '<div class="inv-c-stk" onclick="event.stopPropagation()">'+
 '<button class="gh sm" type="button" onclick="adj(\''+i.id+'\',-'+step+')">−</button><b class="mono">'+stockDisp+'</b><button class="gh sm" type="button" onclick="adj(\''+i.id+'\','+step+')">+</button>'+
 '<button class="ctx-btn" type="button" title="Más acciones" onclick="openInvMenu(event,\''+i.id+'\')">···</button></div></div>';
}
function renderStockCardHtml(i){
 var s=invState(i);
 var h=invHealthInfo(i);
 var clrs=itemColorList(i);
 var sizes=i.size?String(i.size).split(",").map(function(x){return x.trim()}).filter(Boolean):[];
 var uShort=esc(i.unit||"pz");
 var thumb=i.img?('<img src="'+i.img+'" alt="'+esc(i.name)+'" loading="lazy">'):('<span>'+esc((i.name||"S").slice(0,1).toUpperCase())+'</span>');
 var tags=[];
 if(i.stockCat)tags.push('<span class="stk-tag cat">'+esc(i.stockCat)+'</span>');
 if(i.origin==="bought"||i.tech==="provider")tags.push('<span class="stk-tag prov">🛍️ Proveedor</span>');
 if(i.customMatLabel)tags.push('<span class="stk-tag">'+esc(i.customMatLabel)+'</span>');
 sizes.slice(0,3).forEach(function(sz){tags.push('<span class="stk-tag">'+esc(sz)+'</span>')});
 if(sizes.length>3)tags.push('<span class="stk-tag">+'+(sizes.length-3)+'</span>');
 var clrHtml=clrs.length?('<div class="stk-clrs">'+clrs.slice(0,9).map(function(c){
  return '<span class="stk-clr-dot" title="'+esc(c.name)+'" style="background:'+esc(c.hex)+'"></span>';
 }).join("")+(clrs.length>9?'<span class="stk-clr-more">+'+(clrs.length-9)+'</span>':'')+'</div>'):"";
 var costFmt=(+i.cost<10&&+i.cost>0)?("$"+Number(i.cost).toFixed(2)):mx(+i.cost||0);
 var pubPrHtml=+i.salePrice>0?('<div class="stk-pub-pr">Catálogo <b>'+mx(i.salePrice)+'</b></div>'):('<div style="color:var(--f)">Catálogo: Cotizar</div>');
 var pf=invProfitInfo(i);
 var pfHtml=pf.hasPrice?('<div class="stk-profit-bar '+pf.cls+'"><span class="stk-pf-l">💰 Ganancia <b class="mono">'+fmtSignedMoney(pf.unit)+'/'+uShort+'</b> <span class="stk-pf-badge mono">'+pf.pct+'%</span></span>'+((+i.stock>0)?'<span class="stk-pf-tot">Stock: <b class="mono">'+fmtSignedMoney(pf.total)+'</b></span>':'')+'</div>'):'<div class="stk-profit-bar is-empty"><span>💡 Sin precio de venta · toca para fijar y ver tu ganancia</span></div>';
 return '<article class="stk-card" onclick="openInv(\''+i.id+'\')">'+
 '<div class="stk-card-top"><div class="stk-thumb">'+thumb+'</div>'+
 '<div class="stk-info"><div class="stk-head"><div class="stk-name">'+esc(i.name)+'</div><span class="bg '+s.c+'">'+s.t+'</span></div>'+
 (tags.length?'<div class="stk-tags">'+tags.join("")+'</div>':'')+'</div></div>'+
 clrHtml+
 '<div><div class="oui-stk-meta" style="margin-top:0"><span>Salud: '+h.pct+'%</span><span class="mono">'+i.stock+' / '+h.cap+' '+uShort+'</span></div>'+
 '<div class="oui-stk-bar"><i class="'+h.cls+'" style="width:'+Math.max(4,h.pct)+'%"></i></div></div>'+
 '<div class="stk-prices"><div>Costo <b class="mono">'+costFmt+'/'+uShort+'</b></div>'+pubPrHtml+'</div>'+
 pfHtml+
 '<div class="stk-foot" onclick="event.stopPropagation()">'+
 '<div class="stk-step"><button type="button" onclick="adj(\''+i.id+'\',-1)">−</button><b class="mono">'+i.stock+' '+uShort+'</b><button type="button" onclick="adj(\''+i.id+'\',1)">+</button></div>'+
 '<div class="stk-acts"><button class="gh sm" type="button" onclick="openInv(\''+i.id+'\')">✎ Editar</button><button class="ctx-btn" type="button" title="Más acciones" onclick="openInvMenu(event,\''+i.id+'\')">···</button></div>'+
 '</div></article>';
}
function renderSupplyCardHtml(i){
 var s=invState(i);
 var h=invHealthInfo(i);
 var step=i.matType==="filament"?50:(i.matType==="vinyl"?10:1);
 var uShort=i.matType==="filament"?"g":(i.matType==="vinyl"?"cm":(i.matType==="sheets"?"hojas":esc(i.unit||"pz")));
 var stockDisp=i.stock+' '+uShort;
 var costStr=i.matType==="filament"?("$"+Number(i.cost).toFixed(3)+"/g · "+mx(i.pricePerKg||Math.round(i.cost*1000))+"/kg"):(i.matType==="vinyl"?("$"+Number(i.cost).toFixed(2)+"/cm · "+mx(i.pricePerM||Math.round(i.cost*100))+"/m"):(i.matType==="sheets"?("$"+Number(i.cost).toFixed(2)+"/hoja"):(i.cost<10?"$"+Number(i.cost).toFixed(2):mx(i.cost))+"/"+uShort));
 var iconFallback=i.matType==="filament"?"🧵":(i.matType==="vinyl"?"🎞️":(i.matType==="sheets"?"📄":"📦"));
 var thumb=i.img?('<img src="'+i.img+'" alt="'+esc(i.name)+'" loading="lazy">'):('<span style="font-size:24px">'+iconFallback+'</span>');
 var tags=[];
 if(i.matType==="filament"&&i.filMat)tags.push('<span class="stk-tag cat">'+esc(i.filMat)+'</span>');
 if(i.matType==="sheets"&&i.sheetSize)tags.push('<span class="stk-tag cat">'+esc(i.sheetSize.split(" ")[0])+'</span>');
 if(i.matType==="sheets"&&i.sheetType)tags.push('<span class="stk-tag">'+esc(i.sheetType)+'</span>');
 if(i.matType==="vinyl"&&i.vinWidth)tags.push('<span class="stk-tag">'+i.vinWidth+' cm ancho</span>');
 if(i.matType==="vinyl"&&Array.isArray(i.scraps)&&i.scraps.length)tags.push('<span class="stk-tag cat">♻️ '+i.scraps.length+'</span>');
 if(i.color){
  tags.push('<span class="stk-tag"><i style="width:10px;height:10px;border-radius:50%;display:inline-block;background:'+esc(i.colorHex||colorNameToHex(i.color))+';border:1px solid rgba(128,128,140,.4)"></i>'+esc(i.color)+'</span>');
 }
 var circ=144.51;
 var dashOff=(circ*(1-(h.pct/100))).toFixed(2);
 var wornPct=Math.max(0,100-h.pct);
 return '<article class="stk-card" onclick="openInv(\''+i.id+'\')">'+
 '<div class="sup-card-top">'+
 '<div class="stk-thumb">'+thumb+'</div>'+
 '<div class="stk-info">'+
 '<div class="stk-head"><div class="stk-name">'+esc(i.name)+'</div><span class="bg '+s.c+'">'+s.t+'</span></div>'+
 (tags.length?'<div class="stk-tags">'+tags.join("")+'</div>':'')+
 '<div class="sup-meta-line">'+costStr+'</div>'+
 '</div>'+
 '<div class="sup-ring-wrap" title="Restante: '+h.pct+'% · Desgaste: '+wornPct+'%">'+
 '<svg class="sup-ring-svg" viewBox="0 0 58 58"><circle class="sup-ring-tr" cx="29" cy="29" r="23"/><circle class="sup-ring-pg '+h.cls+'" cx="29" cy="29" r="23" stroke-dasharray="'+circ+'" stroke-dashoffset="'+dashOff+'"/></svg>'+
 '<div class="sup-ring-lbl"><b>'+h.pct+'%</b><span>rest.</span></div>'+
 '</div></div>'+
 '<div class="sup-wear-row"><span>Restante <b class="mono">'+i.stock+' / '+h.cap+' '+uShort+'</b></span><span>Desgaste <b class="mono">'+wornPct+'%</b></span></div>'+
 '<div class="stk-foot" onclick="event.stopPropagation()">'+
 '<div class="stk-step"><button type="button" onclick="adj(\''+i.id+'\',-'+step+')">−</button><b class="mono">'+stockDisp+'</b><button type="button" onclick="adj(\''+i.id+'\','+step+')">+</button></div>'+
 '<div class="stk-acts"><button class="gh sm" type="button" onclick="openInv(\''+i.id+'\')">✎ Editar</button><button class="ctx-btn" type="button" title="Más acciones" onclick="openInvMenu(event,\''+i.id+'\')">···</button></div>'+
 '</div></article>';
}
function renderInv(){
 renderInvMacPills();
 syncInvToolIcons();
 var q=($("invSearch")?$("invSearch").value:"").toLowerCase().trim();
 var fl=$("invFilter")?$("invFilter").value:"all";
 var tf=$("invTechFilter")?$("invTechFilter").value:"all";
 var allRaw=db.inv||[];
 var stockAll=allRaw.filter(function(i){return invItemKind(i)==="stock"});
 var supplyAll=allRaw.filter(function(i){return invItemKind(i)==="supply"});
 if($("invStockTabCnt"))$("invStockTabCnt").textContent=stockAll.length;
 if($("invSupplyTabCnt"))$("invSupplyTabCnt").textContent=supplyAll.length;
 var kbs=document.querySelectorAll("#invKindTabs [data-ik]");
 for(var kb=0;kb<kbs.length;kb++)kbs[kb].classList.toggle("on",kbs[kb].getAttribute("data-ik")===invKindTab);
 var all=(invKindTab==="supply")?supplyAll:stockAll;
 var lowN=all.filter(function(i){return i.stock<i.min}).length;
 var capSum=all.reduce(function(a,i){return a+(+i.stock||0)*(+i.cost||0)},0);
 if($("invKpiTotLbl"))$("invKpiTotLbl").textContent=(invKindTab==="supply")?"Insumos internos":"Stock en catálogo";
 if($("invKpiTotSub"))$("invKpiTotSub").textContent=(invKindTab==="supply")?"Solo uso interno":"Conectados al catálogo";
 if($("invKpiTot"))$("invKpiTot").textContent=all.length;
 if($("invKpiLow"))$("invKpiLow").textContent=lowN;
 if($("invKpiCap"))$("invKpiCap").textContent=mx(capSum);
 if($("invKpiCapSub")){
  if(invKindTab==="stock"){
   var priced=all.filter(function(i){return +i.salePrice>0});
   if(priced.length){
    var profitSum=priced.reduce(function(a,i){return a+((+i.salePrice||0)-(+i.cost||0))*(+i.stock||0)},0);
    $("invKpiCapSub").textContent="Ganancia est. "+fmtSignedMoney(profitSum);
   }else{
    $("invKpiCapSub").textContent="Valor actual";
   }
  }else{
   $("invKpiCapSub").textContent="Valor actual";
  }
 }
 var list=all.filter(function(i){
  var s=invState(i);
  if(fl!=="all"&&s.c!==fl)return false;
  if(tf!=="all"&&(i.tech||"general")!==tf)return false;
  var clrNames=itemColorList(i).map(function(c){return c.name}).join(" ");
  if(q&&(i.name+" "+i.unit+" "+(i.stockCat||"")+" "+clrNames+" "+(i.size||"")+" "+(i.filMat||"")+" "+techName(i.tech)).toLowerCase().indexOf(q)<0)return false;
  return true;
 });
 if(!list.length){
  var emptyMsg=all.length?"No hay artículos que coincidan con la búsqueda.":(invKindTab==="supply"?"Sin insumos internos todavía. Aquí van filamentos, viniles, hojas y consumibles que NO salen en el catálogo.":"Sin artículos en Stock todavía. Todo lo que registres aquí aparecerá con sus colores, categorías y tamaños en tu Catálogo Público.");
  $("invRows").innerHTML='<div class="emp" style="background:none">'+emptyMsg+'</div>';
  return;
 }
 if(invKindTab==="stock"){
  var catMap={},catOrder=[];
  var cl=ensureCustomLists();
  cl.stockCats.forEach(function(c){if(c){catOrder.push(c);catMap[c]=[]}});
  var uncat=[];
  list.forEach(function(it){
   var c=(it.stockCat||"").trim();
   if(c){
    if(!catMap[c]){catMap[c]=[];catOrder.push(c)}
    catMap[c].push(it);
   }else uncat.push(it);
  });
  var activeCats=catOrder.filter(function(c){return catMap[c]&&catMap[c].length});
  if(!activeCats.length){
   $("invRows").innerHTML='<div class="stk-grid">'+list.map(renderStockCardHtml).join("")+'</div>';
   return;
  }
  var out=[];
  activeCats.forEach(function(c){
   var arr=catMap[c];
   out.push('<div class="mac-grp-h"><div class="mac-grp-l"><span class="mac-grp-t">'+esc(c)+'</span><span class="mac-grp-c">('+arr.length+')</span></div><button class="gh sm" style="color:var(--a-ink)" type="button" onclick="openInv(null,null,\''+esc(c).replace(/'/g,"\\'")+'\')">+ Agregar</button></div><div class="stk-grid">'+arr.map(renderStockCardHtml).join("")+'</div>');
  });
  if(uncat.length){
   out.push('<div class="mac-grp-h"><div class="mac-grp-l"><span class="mac-grp-t">Sin categoría</span><span class="mac-grp-c">('+uncat.length+')</span></div><button class="gh sm" style="color:var(--a-ink)" type="button" onclick="openInv()">+ Agregar</button></div><div class="stk-grid">'+uncat.map(renderStockCardHtml).join("")+'</div>');
  }
  $("invRows").innerHTML=out.join("");
  return;
 }
 if(tf==="all"){
  var order=(db.machines||[]).map(function(m){return {k:m.tech,n:m.name,ico:m.icon}}).concat([{k:"provider",n:"Proveedor / Sin máquina",ico:"bag"},{k:"service",n:"Servicios",ico:"spark"}]);
  var out2=[],usedKeys={};
  order.forEach(function(g){
   var items=list.filter(function(i){return (i.tech||"general")===g.k});
   if(!items.length)return;
   usedKeys[g.k]=true;
   var mRef=(db.machines||[]).filter(function(x){return x.tech===g.k})[0];
   var pCls=stationPastelClass(g.k==="service"?"service":(g.k==="provider"?"provider":mRef));
   out2.push('<div class="mac-grp-h"><div class="mac-grp-l"><span class="mac-grp-ico '+pCls+'">'+machineIconSvg(g.ico)+'</span><span class="mac-grp-t">'+esc(g.n)+'</span><span class="mac-grp-c">('+items.length+')</span></div><button class="gh sm" style="color:var(--a-ink)" type="button" onclick="openInv(null,\''+esc(g.k)+'\')">+ Agregar</button></div><div class="stk-grid">'+items.map(renderSupplyCardHtml).join("")+'</div>');
  });
  var rest=list.filter(function(i){return !usedKeys[i.tech||"general"]});
  if(rest.length)out2.push('<div class="stk-grid">'+rest.map(renderSupplyCardHtml).join("")+'</div>');
  $("invRows").innerHTML=out2.join("");
 }else{
  $("invRows").innerHTML='<div class="stk-grid">'+list.map(renderSupplyCardHtml).join("")+'</div>';
 }
}
function openInv(id,preTech,preCat){
 editInv=id||null;
 var item=id?db.inv.filter(function(i){return i.id===id})[0]:null;
 var curFilterTech=$("invTechFilter")&&$("invTechFilter").value!=="all"?$("invTechFilter").value:"laser";
 var kind=item?invItemKind(item):invKindTab;
 syncCustomOptionControls({
  iStockCat:item?(item.stockCat||""):(preCat||""),
  unit:item?(item.unit||"pz"):"pz",
  sheetSize:(item&&item.sheetSize)||"Carta (21.5 × 28 cm)",
  sheetType:(item&&item.sheetType)||"Vinil imprimible brillante",
  filMat:(item&&item.filMat)||"PLA"
 });
 $("invTitle").textContent=item?(kind==="supply"?"Editar insumo":"Editar artículo en stock"):(kind==="supply"?"Nuevo insumo interno":"Nuevo artículo en stock");
 $("iName").value=item?item.name:"";
 $("iTech").value=item?((item.tech&&item.tech!=="general")?item.tech:"laser"):(preTech&&preTech!=="general"?preTech:curFilterTech);
 $("iStock").value=item?item.stock:"";
 $("iMin").value=item?item.min:"";
 $("iUnit").value=item?(item.unit||"pz"):"pz";
 if($("iUnitSel"))$("iUnitSel").value=$("iUnit").value;
 $("iCost").value=item?item.cost:"";
 invDraftColors=item?itemColorList(item):[];
 renderInvColorPalette();
 if($("iStdSize"))$("iStdSize").value=(item&&item.size)||"";
 syncInvSizePillsActive();
 if($("iSalePrice"))$("iSalePrice").value=(item&&+item.salePrice>0)?item.salePrice:"";
 if($("iSaleDays"))$("iSaleDays").value=(item&&item.saleDays)?item.saleDays:3;
 invDraftImg=(item&&item.img)||"";
 if($("iStockImgPrev"))$("iStockImgPrev").innerHTML=invDraftImg?('<img src="'+invDraftImg+'" style="max-height:92px;border-radius:10px;object-fit:cover">'):"+ Agregar foto del artículo (opcional)";
 if($("iStockImgDelBtn"))$("iStockImgDelBtn").style.display=invDraftImg?"inline-flex":"none";
 // Sheets defaults
 if($("iShSize"))$("iShSize").value=(item&&item.sheetSize)||"Carta (21.5 × 28 cm)";
 if($("iShType"))$("iShType").value=(item&&item.sheetType)||"Vinil imprimible brillante";
 if($("iShColor"))$("iShColor").value=(item&&item.color)||"";
 if($("iShColorHex"))$("iShColorHex").value=(item&&item.colorHex)||"#f8fafc";
 var shPackQ=(item&&item.packQty)?+item.packQty:(item?Math.max(1,+item.stock||20):20);
 var shPackP=(item&&item.packPrice!=null)?+item.packPrice:(item?Math.round((+item.cost||9)*shPackQ):180);
 if($("iShPackQty"))$("iShPackQty").value=shPackQ;
 if($("iShPackPrice"))$("iShPackPrice").value=shPackP;
 if($("iShStock"))$("iShStock").value=item?+item.stock||0:20;
 if($("iShMin"))$("iShMin").value=item?+item.min||0:5;
 var isSheetItem=item&&(item.matType==="sheets"||(item.tech==="vinyl"&&(item.unit==="hojas"||/hoja|papel/i.test(item.name||""))));
 var detectedMt=item?(isSheetItem?"sheets":(item.matType||((item.tech==="3d"&&item.unit==="g")?"filament":((item.tech==="vinyl"&&(item.unit==="m"||item.unit==="cm"))?"vinyl":"standard")))):(kind==="stock"?"standard":(machineCalcType($("iTech").value)==="3d"?"filament":(machineCalcType($("iTech").value)==="vinyl"?"vinyl":"standard")));
 // Filament defaults
 invFilUnit=(item&&item.filUnit==="kg")?"kg":"g";
 invSpoolType=(item&&item.spoolType)?item.spoolType:"1000";
 $("iFilMat").value=(item&&item.filMat)||"PLA";
 $("iFilColor").value=(item&&item.color)||"";
 $("iFilColorHex").value=(item&&item.colorHex)||"#18181b";
 var kgP=item?(item.pricePerKg!=null?+item.pricePerKg:Math.round((+item.cost||0)*1000)):420;
 var stG=item?+item.stock||0:1000;
 var mnG=item?+item.min||0:250;
 $("iFilKgPrice").value=kgP;
 $("iFilStock").value=invFilUnit==="kg"?+(stG/1000).toFixed(3):stG;
 $("iFilMin").value=invFilUnit==="kg"?+(mnG/1000).toFixed(3):mnG;
 var spG=invSpoolType==="custom"?Math.max(1,stG):(+invSpoolType||1000);
 $("iFilSpoolPrice").value=+(kgP*(spG/1000)).toFixed(2);
 var fbs=document.querySelectorAll("#invFilBox [data-fu]");for(var f=0;f<fbs.length;f++)fbs[f].classList.toggle("on",fbs[f].getAttribute("data-fu")===invFilUnit);
 var sbs=document.querySelectorAll("#invSpoolPills [data-sp]");for(var s=0;s<sbs.length;s++)sbs[s].classList.toggle("on",sbs[s].getAttribute("data-sp")===invSpoolType);
 $("iFilStockLbl").textContent=invFilUnit==="kg"?"Disponible actual (kg)":"Disponible actual (g)";
 $("iFilMinLbl").textContent=invFilUnit==="kg"?"Mínimo alerta (kg)":"Mínimo alerta (g)";
 // Vinyl defaults
 invVinUnit=(item&&item.vinUnit==="m")?"m":"cm";
 $("iVinColor").value=(item&&item.color)||"";
 $("iVinColorHex").value=(item&&item.colorHex)||"#18181b";
 $("iVinWidth").value=(item&&item.vinWidth)||30;
 var isLegM=item&&item.unit==="m"&&item.matType!=="vinyl";
 var lenCm=item?(isLegM?Math.round((+item.stock||0)*100):(+item.stock||0)):300;
 var minCm=item?(isLegM?Math.round((+item.min||0)*100):(+item.min||0)):100;
 var pM=item?(item.pricePerM!=null?+item.pricePerM:(isLegM?(+item.cost||0):+(+item.cost*100).toFixed(2))):95;
 $("iVinPriceM").value=pM;
 $("iVinStock").value=invVinUnit==="m"?+(lenCm/100).toFixed(2):lenCm;
 $("iVinMin").value=invVinUnit==="m"?+(minCm/100).toFixed(2):minCm;
 $("iVinTotalCost").value=+(pM*(lenCm/100)).toFixed(2);
 invDraftScraps=(item&&Array.isArray(item.scraps))?JSON.parse(JSON.stringify(item.scraps)):[];
 var vbs=document.querySelectorAll("#invVinBox [data-vu]");for(var v=0;v<vbs.length;v++)vbs[v].classList.toggle("on",vbs[v].getAttribute("data-vu")===invVinUnit);
 $("iVinStockLbl").textContent=invVinUnit==="m"?"Largo disponible (m)":"Largo disponible (cm)";
 $("iVinMinLbl").textContent=invVinUnit==="m"?"Mínimo alerta (m)":"Mínimo alerta (cm)";
 invCustomMatLabel=(item&&item.customMatLabel)||"";
 setInvOrigin((item&&(item.origin==="bought"||item.tech==="provider"))||($("iTech")&&$("iTech").value==="provider")?"bought":"own");
 setInvKind(kind);
 setInvMatType(invCustomMatLabel?("custom:"+invCustomMatLabel):detectedMt);
 syncInvMatPillsForTech();
 updateInvProfitPreview();
 openDrawer("invDrawer");
}
function adj(id,d){
 for(var i=0;i<db.inv.length;i++)if(db.inv[i].id===id){
  db.inv[i].stock=Math.max(0,+(db.inv[i].stock+d).toFixed(2));
  if(db.inv[i].stock>(+db.inv[i].capacity||0))db.inv[i].capacity=db.inv[i].stock;
 }
 save();renderInv();
}
function delInv(id){
 var item=db.inv.filter(function(i){return i.id===id})[0];
 confirmAction("Eliminar artículo","¿Seguro que deseas eliminar "+(item?'"'+item.name+'"':"este artículo")+" del inventario?","Eliminar artículo",function(){
  db.inv=db.inv.filter(function(i){return i.id!==id});save();renderInv();fillInvSelect();toast("Artículo eliminado");
 });
}
function saveInv(){
 var n=$("iName").value.trim();if(!n)return toast("Escribe un nombre");
 var effKind=(invMatType==="filament"||invMatType==="vinyl"||invMatType==="sheets")?"supply":invDraftKind;
 var obj={name:n,tech:$("iTech").value||"laser",kind:effKind,matType:invMatType,supplyType:""};
 if(invMatType==="filament"){
  var stRaw=Math.max(0,+$("iFilStock").value||0),mnRaw=Math.max(0,+$("iFilMin").value||0);
  var kgP=Math.max(0,+$("iFilKgPrice").value||0);
  obj.stock=invFilUnit==="kg"?Math.round(stRaw*1000):+stRaw.toFixed(1);
  obj.min=invFilUnit==="kg"?Math.round(mnRaw*1000):+mnRaw.toFixed(1);
  obj.unit="g";
  obj.cost=+(kgP/1000).toFixed(4);
  obj.pricePerKg=kgP;
  obj.filUnit=invFilUnit;
  obj.spoolType=invSpoolType;
  obj.filMat=$("iFilMat").value||"PLA";
  obj.color=$("iFilColor").value.trim();
  obj.colorHex=$("iFilColorHex").value||"#18181b";
 }else if(invMatType==="vinyl"){
  var vstRaw=Math.max(0,+$("iVinStock").value||0),vmnRaw=Math.max(0,+$("iVinMin").value||0);
  var pM=Math.max(0,+$("iVinPriceM").value||0);
  obj.stock=invVinUnit==="m"?Math.round(vstRaw*100):+vstRaw.toFixed(1);
  obj.min=invVinUnit==="m"?Math.round(vmnRaw*100):+vmnRaw.toFixed(1);
  obj.unit="cm";
  obj.cost=+(pM/100).toFixed(4);
  obj.pricePerM=pM;
  obj.vinUnit=invVinUnit;
  obj.vinWidth=Math.max(1,+$("iVinWidth").value||30);
  obj.color=$("iVinColor").value.trim();
  obj.colorHex=$("iVinColorHex").value||"#18181b";
  obj.scraps=invDraftScraps.slice();
 }else if(invMatType==="sheets"){
  var shPq=Math.max(1,+$("iShPackQty").value||1);
  var shPp=Math.max(0,+$("iShPackPrice").value||0);
  obj.stock=Math.max(0,+$("iShStock").value||0);
  obj.min=Math.max(0,+$("iShMin").value||0);
  obj.unit="hojas";
  obj.packQty=shPq;
  obj.packPrice=shPp;
  obj.cost=+(shPp/shPq).toFixed(4);
  obj.sheetSize=$("iShSize").value||"Carta (21.5 × 28 cm)";
  obj.sheetType=$("iShType").value||"Vinil imprimible brillante";
  obj.color=$("iShColor").value.trim();
  obj.colorHex=$("iShColorHex").value||"#f8fafc";
 }else{
  obj.stock=Math.max(0,+$("iStock").value||0);
  obj.min=Math.max(0,+$("iMin").value||0);
  obj.unit=($("iUnitSel")?$("iUnitSel").value:$("iUnit").value).trim()||"pz";
  obj.cost=Math.max(0,+$("iCost").value||0);
  obj.colors=invDraftColors.slice();
  obj.color=invDraftColors[0]?invDraftColors[0].name:"";
  obj.colorHex=invDraftColors[0]?invDraftColors[0].hex:"";
  obj.size=$("iStdSize")?$("iStdSize").value.trim():"";
  obj.stockCat=effKind==="stock"?($("iStockCat")?$("iStockCat").value.trim():""):"";
  obj.origin=effKind==="stock"?(obj.tech==="provider"?"bought":invDraftOrigin):"own";
  obj.customMatLabel=invCustomMatLabel||"";
  obj.salePrice=effKind==="stock"?Math.max(0,+($("iSalePrice")?$("iSalePrice").value:0)||0):0;
  obj.saleDays=effKind==="stock"?Math.max(1,+($("iSaleDays")?$("iSaleDays").value:3)||3):3;
 }
 obj.img=invDraftImg||"";
 if(editInv){
  for(var i=0;i<db.inv.length;i++)if(db.inv[i].id===editInv){
   obj.id=editInv;
   obj.capacity=Math.max(+db.inv[i].capacity||0,obj.stock,invCapacity(obj));
   db.inv[i]=obj;
  }
 }else{
  obj.id=uid();obj.capacity=Math.max(obj.stock,invCapacity(obj));db.inv.push(obj);
 }
 invKindTab=effKind;
 editInv=null;save();closeDrawers();renderInv();fillInvSelect();renderStep1Machines();
 if(document.body.classList.contains("pub"))renderPublicAll();
 toast(effKind==="stock"?"Stock guardado y conectado al catálogo ✓":"Insumo interno guardado ✓");
}

/* CLIENTES Y SEGMENTOS */
function fillSegmentsUI(){
 var segs=db.segments||defaultSegments();
 var fl=$("cliFilter");
 if(fl){
  var cur=fl.value;
  fl.innerHTML='<option value="all">Todos los segmentos</option>'+segs.map(function(s){return '<option value="'+esc(s.name)+'">'+esc(s.name)+'</option>'}).join("");
  if(cur&&(cur==="all"||segs.some(function(s){return s.name===cur})))fl.value=cur;
 }
 var sel=$("clTier");
 if(sel){
  var c2=sel.value;
  sel.innerHTML=segs.map(function(s){return '<option value="'+esc(s.name)+'">'+esc(s.name)+'</option>'}).join("");
  if(c2&&segs.some(function(s){return s.name===c2}))sel.value=c2;
 }
}
function segmentBenefit(name){
 var s=(db.segments||[]).filter(function(x){return x.name===name})[0];
 return s&&s.benefit?s.benefit:"";
}
function openSegments(){renderSegList();openDrawer("segDrawer")}
function renderSegList(){
 var segs=db.segments||[];
 $("segList").innerHTML=segs.map(function(s,idx){
  return '<div class="pn" style="padding:14px"><div class="qrow" style="margin-bottom:8px">'+
  '<input class="fd" value="'+esc(s.name)+'" oninput="updateSegment('+idx+',\'name\',this.value)">'+
  '<button class="gh sm" style="color:var(--b)" onclick="delSegment('+idx+')">×</button></div>'+
  '<input class="fd" value="'+esc(s.benefit||"")+'" oninput="updateSegment('+idx+',\'benefit\',this.value)"></div>';
 }).join("");
}
function addSegment(){
 db.segments.push({id:uid(),name:"Nuevo segmento",benefit:"Promoción especial"});
 save();renderSegList();fillSegmentsUI();renderClients();toast("Segmento agregado");
}
function updateSegment(idx,key,val){
 var seg=db.segments[idx];if(!seg)return;
 var oldName=seg.name;
 seg[key]=val;
 if(key==="name"&&oldName&&val&&oldName!==val){
  for(var i=0;i<db.clients.length;i++)if(db.clients[i].tier===oldName)db.clients[i].tier=val;
 }
 save();fillSegmentsUI();renderClients();
}
function delSegment(idx){
 if(db.segments.length<=1)return toast("Debe existir al menos un segmento");
 var seg=db.segments[idx];
 confirmAction("Eliminar segmento","¿Eliminar el segmento \""+seg.name+"\"? Los clientes asignados pasarán al primer segmento disponible.","Eliminar",function(){
  var fallback=db.segments.filter(function(_,i){return i!==idx})[0];
  for(var i=0;i<db.clients.length;i++)if(db.clients[i].tier===seg.name)db.clients[i].tier=fallback.name;
  db.segments.splice(idx,1);
  save();renderSegList();fillSegmentsUI();renderClients();toast("Segmento eliminado");
 });
}
function toggleCliTool(which){
 var sTray=$("cliSearchTray"),fTray=$("cliFilterTray");
 if(which==="search"){
  var open=sTray&&!sTray.classList.contains("on");
  if(sTray)sTray.classList.toggle("on",open);
  if(fTray)fTray.classList.remove("on");
  if(open&&$("cliSearch"))setTimeout(function(){$("cliSearch").focus()},40);
 }else{
  var openF=fTray&&!fTray.classList.contains("on");
  if(fTray)fTray.classList.toggle("on",openF);
  if(sTray)sTray.classList.remove("on");
 }
 syncCliToolIcons();
}
function clearCliSearch(){
 if($("cliSearch"))$("cliSearch").value="";
 if($("cliSearchTray"))$("cliSearchTray").classList.remove("on");
 renderClients();
}
function setCliSegFilter(val){
 if($("cliFilter"))$("cliFilter").value=val;
 if($("cliFilterTray"))$("cliFilterTray").classList.remove("on");
 renderClients();
}
function syncCliToolIcons(){
 var q=($("cliSearch")?$("cliSearch").value:"").trim();
 var fl=$("cliFilter")?$("cliFilter").value:"all";
 if($("cliSearchBtn"))$("cliSearchBtn").classList.toggle("on",!!q||($("cliSearchTray")&&$("cliSearchTray").classList.contains("on")));
 if($("cliFilterBtn"))$("cliFilterBtn").classList.toggle("on",fl!=="all"||($("cliFilterTray")&&$("cliFilterTray").classList.contains("on")));
 var dot=$("cliFilterDot");
 if(dot)dot.className="inv-st-dot"+(fl!=="all"?" ac":"");
 var box=$("cliSegPills");
 if(box){
  var segs=db.segments||[];
  box.innerHTML='<button class="inv-st-pill'+(fl==="all"?" on":"")+'" type="button" onclick="setCliSegFilter(\'all\')">Todos</button>'+
   segs.map(function(s){
    return '<button class="inv-st-pill'+(fl===s.name?" on":"")+'" type="button" onclick="setCliSegFilter(\''+esc(s.name)+'\')">'+esc(s.name)+'</button>';
   }).join("");
 }
}
function renderClients(){
 fillSegmentsUI();
 syncCliToolIcons();
 var all=db.clients||[];
 var totSp=all.reduce(function(a,c){return a+(+c.spent||0)},0);
 var topList=podiumQualifiedClients();
 var top1=topList[0];
 if($("cliKpiTot"))$("cliKpiTot").textContent=all.length;
 if($("cliKpiSpent"))$("cliKpiSpent").textContent=mx(totSp);
 if($("cliKpiTop"))$("cliKpiTop").textContent=top1?top1.name:"—";
 if($("cliTopSub")){
  var minO=podiumMinOrderVal();
  $("cliTopSub").textContent=(db.look.podiumSeason||"Temporada actual")+(minO>0?" · Mínimo "+mx(minO)+"/pedido":"");
 }
 if($("cliTopList")){
  var showTop=topList.length?topList:all.slice().sort(function(a,b){return (+b.spent||0)-(+a.spent||0)}).slice(0,3);
  $("cliTopList").innerHTML=showTop.length?showTop.map(function(c,idx){
   return '<div class="cli-top-it" onclick="openClient(\''+c.id+'\')">'+
    '<span class="cli-top-rk">'+(idx+1)+'</span>'+
    '<div style="min-width:0;flex:1"><div style="font-size:12.5px;font-weight:800;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">'+esc(c.name)+'</div>'+
    '<div style="font-size:10.5px;color:var(--m);margin-top:2px" class="mono">'+mx(c.spent)+' · '+c.orders+' ped.</div></div></div>';
  }).join(""):'<div class="ss">Aún no hay clientes con pedidos registrados.</div>';
 }
 var q=($("cliSearch")?$("cliSearch").value:"").toLowerCase().trim();
 var fl=$("cliFilter")?$("cliFilter").value:"all";
 var list=all.filter(function(c){
  if(fl!=="all"&&c.tier!==fl)return false;
  if(q&&(c.name+" "+(c.phone||"")+" "+(c.notes||"")+" "+(c.tier||"")).toLowerCase().indexOf(q)<0)return false;
  return true;
 });
 var colHd='<div class="cli-col-hd"><span>Nombre</span><span>Estatus</span><span>Compras</span></div>';
 $("cliRows").innerHTML=list.length?('<div class="oui-grp">'+colHd+list.map(function(c){
  var ben=segmentBenefit(c.tier);
  var sub=[c.phone?c.phone:"Sin teléfono",ben?ben:"",c.notes?c.notes:""].filter(Boolean).join(" · ");
  return '<div class="prow cli-col-row" style="cursor:pointer" onclick="openClient(\''+c.id+'\')">'+
  '<div class="cli-c-name"><div class="av" style="flex-shrink:0">'+esc(c.name.slice(0,1))+'</div>'+
  '<div class="prow-info"><div class="prow-name">'+esc(c.name)+'</div>'+
  '<div class="prow-sub">'+esc(sub||"Sin notas adicionales")+'</div></div></div>'+
  '<div class="cli-c-stat"><span class="bg ac">'+esc(c.tier)+'</span></div>'+
  '<div class="cli-c-buy" onclick="event.stopPropagation()">'+
  '<div class="cli-c-tot"><b class="mono">'+mx(c.spent)+'</b><small>'+c.orders+' ped.</small></div>'+
  '<button class="gh sm" type="button" style="color:#1fa855" onclick="waClient(\''+c.id+'\')">WA</button>'+
  '<button class="ctx-btn" type="button" title="Más acciones" onclick="openCliMenu(event,\''+c.id+'\')">···</button></div></div>';
 }).join("")+'</div>'):'<div class="emp" style="background:none">'+(all.length?"No hay clientes que coincidan con el filtro.":"Sin clientes todavía.")+'</div>';
}
var clientFromQuote=false;
function openClient(id,fromQuote){
 clientFromQuote=!!fromQuote;
 fillSegmentsUI();
 editCli=id||null;
 var c=id?db.clients.filter(function(x){return x.id===id})[0]:null;
 $("cliTitle").textContent=c?"Editar cliente":"Nuevo cliente";
 $("clName").value=c?c.name:"";
 $("clPhone").value=c?(c.phone||""):"";
 $("clTier").value=c?c.tier:(db.segments[0]?db.segments[0].name:"Frecuente");
 $("clNotes").value=c?(c.notes||""):"";
 openDrawer("cliDrawer");
}
function waClient(id){
 var c=db.clients.filter(function(x){return x.id===id})[0];
 if(!c)return;
 var num=formatWa(c.phone);
 if(!num)return toast("Este cliente no tiene teléfono registrado");
 window.open("https://wa.me/"+num,"_blank");
}
function delClient(id){
 var cli=db.clients.filter(function(c){return c.id===id})[0];
 confirmAction("Eliminar cliente","¿Seguro que deseas eliminar a "+(cli?'"'+cli.name+'"':"este cliente")+" del directorio?","Eliminar cliente",function(){
  db.clients=db.clients.filter(function(c){return c.id!==id});save();renderClients();fillClients();toast("Cliente eliminado");
 });
}
function saveClient(){
 var n=$("clName").value.trim();if(!n)return toast("Escribe un nombre");
 var phone=$("clPhone").value.trim(),tier=$("clTier").value,notes=$("clNotes").value.trim();
 if(editCli){
  for(var i=0;i<db.clients.length;i++)if(db.clients[i].id===editCli){
   var oldName=db.clients[i].name;
   db.clients[i].name=n;db.clients[i].phone=phone;db.clients[i].tier=tier;db.clients[i].notes=notes;
   if(oldName!==n){
    for(var j=0;j<db.jobs.length;j++)if(db.jobs[j].client===oldName)db.jobs[j].client=n;
    for(var q=0;q<db.quotes.length;q++)if(db.quotes[q].client===oldName)db.quotes[q].client=n;
   }
  }
 }else{
  db.clients.push({id:uid(),name:n,phone:phone,tier:tier,notes:notes,spent:0,orders:0});
 }
 editCli=null;save();closeDrawers();renderClients();fillClients();
 if(clientFromQuote&&$("qCli")){$("qCli").value=n;onQuoteClientChange()}
 clientFromQuote=false;
 toast("Cliente guardado");
}

/* CATÁLOGO ADMIN */
function tab(t,btn){
 var b=document.querySelectorAll("#catStrip [data-tab]");for(var i=0;i<b.length;i++)b[i].classList.toggle("on",b[i].getAttribute("data-tab")===t);
 var s=document.querySelectorAll("#v-catalog .cat-panel");
 for(var j=0;j<s.length;j++){
  var on=s[j].id==="c-"+t;
  s[j].classList.remove("on");
  if(on){void s[j].offsetWidth;s[j].classList.add("on")}
 }
 if(t==="combos")renderCombosAdmin();
 if(t==="requests")renderRequests();
 if(t==="reviews")renderReviewsAdmin();
 if(t==="prices")renderPrices();
}
function renderCatalog(){renderProducts();renderCombosAdmin();renderRequests();renderReviewsAdmin();renderPrices()}
function catName(){return ""}
function productBadges(p){
 if(Array.isArray(p.badges))return p.badges;
 return p.feat?["mas_pedido"]:[];
}
function badgeDef(k){
 var list=activeProdBadges();
 for(var i=0;i<list.length;i++)if(list[i].k===k)return list[i];
 for(var j=0;j<PROD_BADGES.length;j++)if(PROD_BADGES[j].k===k)return PROD_BADGES[j];
 if(k==="limitado")return {k:"limitado",lbl:"⏳ Limitado",cls:"lim"};
 return null;
}
function prodDiscountPct(p){
 var oldP=+p.oldPrice||0,pr=+p.price||0;
 if(oldP>pr&&pr>0)return Math.round((1-pr/oldP)*100);
 return 0;
}
function renderProdBadgeTags(p,maxCount){
 var list=productBadges(p);
 if(maxCount)list=list.slice(0,maxCount);
 var pct=prodDiscountPct(p);
 return list.map(function(k){
  var b=badgeDef(k);if(!b)return "";
  var txt=(k==="descuento"&&pct>0)?("−"+pct+"% Descuento"):b.lbl;
  return '<span class="fb'+(b.cls?' '+b.cls:'')+'">'+txt+'</span>';
 }).join("");
}
function priceLabel(p){
 if(p.mode==="quote")return "Cotizar";
 var cur=document.body.classList.contains("pub")?getPubCurrency():getAdminCurrency();
 var codeTag=cur!=="MXN"?(" "+cur):"";
 return (p.mode==="from"?"Desde ":"")+mx(p.price)+codeTag;
}
function priceHtml(p){
 if(p.mode==="quote")return "Cotizar";
 var oldP=+p.oldPrice||0;
 var oldHtml=(oldP>+p.price&&+p.price>0)?('<span class="old-pr">'+mx(oldP)+'</span>'):"";
 return oldHtml+priceLabel(p);
}
function renderProducts(){
 $("admProducts").innerHTML=db.products.length?db.products.map(function(p){
  var lead=p.img?'<img class="prow-img" src="'+p.img+'">':'<span class="prow-mark"><i class="prow-dot"></i></span>';
  var visTxt=p.vis?'<span class="prow-status" style="color:var(--g)">Visible</span>':'<span class="prow-status" style="color:var(--b)">Oculto</span>';
  var bdgs=productBadges(p).map(function(k){
   var b=badgeDef(k);if(!b)return "";
   return '<span class="adm-bdg'+(b.cls?' '+b.cls:'')+'">'+b.lbl+'</span>';
  }).join("");
  return '<div class="prow" style="cursor:pointer" onclick="openProduct(\''+p.id+'\')">'+
  '<div class="prow-l">'+lead+'<div class="prow-info"><div class="prow-name">'+esc(p.name)+(bdgs?'<span class="adm-bdgs">'+bdgs+'</span>':'')+'</div>'+
  '<div class="prow-sub">'+esc(machineDisplayName(p.tech||"laser"))+' · '+p.days+' días · Anticipo '+p.dep+'%</div></div></div>'+
  '<div class="prow-r">'+visTxt+'<span class="prow-price">'+priceHtml(p)+'</span>'+
  '<div class="prow-act"><button class="gh sm" type="button" onclick="event.stopPropagation();openProduct(\''+p.id+'\')">Editar</button>'+
  '<button class="gh sm" type="button" style="color:var(--b)" onclick="event.stopPropagation();delProduct(\''+p.id+'\')">×</button></div></div></div>';
 }).join(""):'<div class="emp" style="background:none">Sin productos todavía. Crea el primero arriba.</div>';
 refreshCounts();
 renderStep1Products();
}
function fillProdInvOptions(selInv){
 var s=$("pInv");if(!s)return;
 var t=$("pTech")?$("pTech").value:"laser";
 var items=db.inv.filter(function(i){return (i.tech||"general")===t||(i.tech||"general")==="general"});
 var cur=selInv!=null?selInv:s.value;
 s.innerHTML='<option value="">— Automático / ninguno —</option>'+items.map(function(i){
  return '<option value="'+i.id+'">'+esc(i.name)+' ('+i.stock+' '+esc(i.unit)+' · $'+Number(i.cost).toFixed(2)+')</option>';
 }).join("");
 s.value=items.some(function(i){return i.id===cur})?cur:"";
}
var prodDraftBadges=[],prodDraftImgs=[];
function renderProdImgsStrip(){
 var box=$("prodImgsStrip");if(!box)return;
 $("prodImgPrev").innerHTML=prodDraftImgs.length?("Fotos cargadas: "+prodDraftImgs.length+"/4 · Toca para agregar más"):"+ Agregar fotos (hasta 4)";
 box.innerHTML=prodDraftImgs.map(function(src,idx){
  return '<div class="pimg-th'+(idx===0?' main':'')+'"><img src="'+src+'">'+
  '<button class="pt-del" type="button" title="Quitar" onclick="remProdImg('+idx+')">×</button>'+
  (idx===0?'<span class="pt-main">★ Portada</span>':'<button class="pt-main" type="button" onclick="setMainProdImg('+idx+')">Portada</button>')+
  '</div>';
 }).join("");
}
function setMainProdImg(idx){
 if(idx<=0||idx>=prodDraftImgs.length)return;
 var picked=prodDraftImgs.splice(idx,1)[0];
 prodDraftImgs.unshift(picked);
 renderProdImgsStrip();
}
function remProdImg(idx){prodDraftImgs.splice(idx,1);renderProdImgsStrip()}
var badgeDraftEdit=[];
function renderProdBadgesPicker(){
 var box=$("pBadgesGrid");if(!box)return;
 var list=activeProdBadges();
 box.innerHTML=list.map(function(b){
  var on=prodDraftBadges.indexOf(b.k)>=0;
  return '<button type="button" class="perk-pill'+(on?' on':'')+'" onclick="toggleProdBadge(\''+esc(b.k)+'\')">'+(on?'✓ ':'')+esc(b.lbl)+'</button>';
 }).join("")+'<button type="button" class="perk-pill is-edit" onclick="openBadgeEditModal()">✎ Editar</button>';
 var showOld=prodDraftBadges.indexOf("promocion")>=0||prodDraftBadges.indexOf("descuento")>=0||($("pOldPrice")&&+$("pOldPrice").value>0);
 if($("pOldPriceWrap"))$("pOldPriceWrap").style.display=showOld?"block":"none";
}
function openBadgeEditModal(){
 badgeDraftEdit=JSON.parse(JSON.stringify(activeProdBadges()));
 renderBadgeEditList();
 if($("badgeEditModal"))$("badgeEditModal").classList.add("on");
}
function closeBadgeEditModal(){
 if($("badgeEditModal"))$("badgeEditModal").classList.remove("on");
}
function renderBadgeEditList(){
 var box=$("badgeEditList");if(!box)return;
 box.innerHTML=badgeDraftEdit.map(function(b,idx){
  return '<div class="bdg-ed-row">'+
   '<input class="fd" value="'+esc(b.lbl||"")+'" oninput="badgeDraftEdit['+idx+'].lbl=this.value">'+
   '<button class="svc-ex-del" type="button" title="Quitar" onclick="delBadgeEditRow('+idx+')">×</button>'+
  '</div>';
 }).join("");
}
function addCustomBadgeRow(){
 badgeDraftEdit.push({k:"custom_"+uid(),lbl:"",cls:"new"});
 renderBadgeEditList();
}
function delBadgeEditRow(idx){
 if(badgeDraftEdit.length<=1)return toast("Deja al menos 1 distintivo");
 badgeDraftEdit.splice(idx,1);
 renderBadgeEditList();
}
function resetBadgesDefaults(){
 badgeDraftEdit=JSON.parse(JSON.stringify(PROD_BADGES));
 renderBadgeEditList();
 toast("Distintivos originales restaurados");
}
function saveBadgesEditor(){
 var clean=badgeDraftEdit.filter(function(b){return String(b.lbl||"").trim()}).map(function(b){
  return {k:b.k||("custom_"+uid()),lbl:String(b.lbl).trim(),cls:b.cls||""};
 });
 if(!clean.length)return toast("Escribe al menos un distintivo");
 db.look.customBadges=clean;
 save();closeBadgeEditModal();renderProdBadgesPicker();renderProducts();
 if(document.body.classList.contains("pub"))renderPublicAll();
 toast("Distintivos actualizados ✓");
}
function toggleProdBadge(k){
 var i=prodDraftBadges.indexOf(k);
 if(i>=0)prodDraftBadges.splice(i,1);
 else prodDraftBadges.push(k);
 renderProdBadgesPicker();
}
var prod3dColorMode="1";
function label3dColorMode(m){
 if(m==="multi")return "Pieza Multicolor";
 if(m==="2")return "2 Colores";
 if(m==="3")return "3 Colores";
 if(m==="4")return "4 Colores";
 return "1 Color";
}
function syncProd3dBox(){
 var tk=$("pTech")?$("pTech").value:"laser";
 var ct=machineCalcType(tk);
 var is3d=(ct==="3d"),isVin=(ct==="vinyl");
 if($("p3dColorBox"))$("p3dColorBox").style.display=is3d?"block":"none";
 if($("pStickerMatBox"))$("pStickerMatBox").style.display=isVin?"block":"none";
 if($("pVarWrap"))$("pVarWrap").style.display=(is3d||isVin)?"none":"block";
}
function pickProdStickerMat(val){
 if($("pStickerMat"))$("pStickerMat").value=val||"";
 syncProdStickerMatPills();
}
function syncProdStickerMatPills(){
 var cur=($("pStickerMat")?$("pStickerMat").value:"").trim().toLowerCase();
 var bs=document.querySelectorAll("#pStickerMatPills [data-sm]");
 for(var i=0;i<bs.length;i++)bs[i].classList.toggle("on",(bs[i].getAttribute("data-sm")||"").toLowerCase()===cur);
}
function setProd3dColorMode(m){
 var norm=(m==="single")?"1":((m==="1"||m==="2"||m==="3"||m==="4"||m==="multi")?m:"1");
 prod3dColorMode=norm;
 var bs=document.querySelectorAll("#p3dColorPills [data-c3]");
 for(var i=0;i<bs.length;i++)bs[i].classList.toggle("on",bs[i].getAttribute("data-c3")===prod3dColorMode);
}
function openProduct(id,defTech){
 editProduct=id||null;
 syncMachineSelects();
 var p=null;if(id)for(var i=0;i<db.products.length;i++)if(db.products[i].id===id)p=db.products[i];
 syncCustomOptionControls({pStockCat:(p&&p.stockCat)||""});
 var fallbackTech=(db.machines&&db.machines[0]?db.machines[0].tech:"service");
 $("prodTitle").textContent=p?"Editar producto":"Nuevo producto";
 $("pName").value=p?p.name:"";
 var targetTech=p?(p.tech||fallbackTech):(defTech||fallbackTech);
 if(targetTech&&!Array.prototype.some.call($("pTech").options,function(o){return o.value===targetTech}))targetTech=fallbackTech;
 $("pTech").value=targetTech;
 if($("pStockCat"))$("pStockCat").value=(p&&p.stockCat)||"";
 fillProdInvOptions(p?(p.invId||""):"");
 syncProd3dBox();
 setProd3dColorMode(p&&p.colorMode3d?p.colorMode3d:"1");
 if($("pStickerMat"))$("pStickerMat").value=(p&&p.stickerMat)?p.stickerMat:"Vinil brillante";
 if($("pStickerLam"))$("pStickerLam").checked=!!(p&&p.stickerLam);
 syncProdStickerMatPills();
 $("pDesc").value=p?p.desc:"";$("pMode").value=p?p.mode:"exact";
 $("pPrice").value=p?p.price:"";$("pDays").value=p?p.days:3;$("pDep").value=p?p.dep:50;
 $("pVar").value=p?p.var:"";
 $("pMacMin").value=(p&&p.macMin!=null&&p.macMin!=="")?p.macMin:"";
 $("pLabMin").value=(p&&p.labMin!=null&&p.labMin!=="")?p.labMin:"";
 $("pBaseCost").value=(p&&p.baseCost!=null&&p.baseCost!=="")?p.baseCost:"";
 $("pConCost").value=(p&&p.conCost!=null&&p.conCost!=="")?p.conCost:"";
 prodDraftBadges=p?productBadges(p).slice():[];
 if($("pOldPrice"))$("pOldPrice").value=(p&&+p.oldPrice>0)?p.oldPrice:"";
 renderProdBadgesPicker();
 $("pVis").checked=p?!!p.vis:true;
 prodDraftImgs=p?(Array.isArray(p.imgs)&&p.imgs.length?p.imgs.slice(0,4):(p.img?[p.img]:[])):[];
 renderProdImgsStrip();
 openDrawer("prodDrawer");
}
/* =========================================================================
   v5.34 ENCUADRE Y RECORTE INTERACTIVO DE FOTOS (1:1 / 4:5 / 16:9)
   ========================================================================= */
var cropSt={img:null,aspect:"1:1",zoom:1,ox:0,oy:0,rot:0,cb:null,maxOut:800,quality:0.84,storageFolder:"",busy:false,drag:false,sx:0,sy:0,sox:0,soy:0,bound:false};
var CROP_RATIOS={"1:1":{w:320,h:320,ow:800,oh:800},"4:5":{w:288,h:360,ow:800,oh:1000},"16:9":{w:336,h:189,ow:960,oh:540}};
function openImgCropper(file,opts,cb){
 opts=opts||{};
 var r=new FileReader();
 r.onload=function(e){
  var img=new Image();
  img.onload=function(){
   cropSt.img=img;
   cropSt.aspect=CROP_RATIOS[opts.aspect]?opts.aspect:"1:1";
   cropSt.zoom=1;cropSt.ox=0;cropSt.oy=0;cropSt.rot=0;
   cropSt.cb=cb||null;
   cropSt.maxOut=opts.maxOut||800;
   cropSt.quality=opts.quality||0.84;
   cropSt.storageFolder=opts.storageFolder||"";
   cropSt.busy=false;
   if($("cropConfirmBtn")){$("cropConfirmBtn").disabled=false;$("cropConfirmBtn").textContent="Usar foto ✓"}
   if($("cropModalTitle"))$("cropModalTitle").textContent=opts.title||"Acomodar foto";
   if($("cropModalSub"))$("cropModalSub").textContent=opts.sub||"Arrastra la imagen para encuadrarla y ajusta el zoom";
   if($("cropAspectPills"))$("cropAspectPills").style.display=opts.lockAspect?"none":"grid";
   bindCropStageEvents();
   setCropAspect(cropSt.aspect);
   if($("imgCropModal"))$("imgCropModal").classList.add("on");
  };
  img.src=e.target.result;
 };
 r.readAsDataURL(file);
}
function openImgCropQueue(files,opts,onEach){
 var list=Array.prototype.slice.call(files||[]),idx=0;
 function next(){
  if(idx>=list.length)return;
  var cur=list[idx],curNum=idx+1,total=list.length;
  idx++;
  var o=Object.assign({},opts,{title:(opts&&opts.title?opts.title:"Acomodar foto")+(total>1?" ("+curNum+" de "+total+")":"")});
  openImgCropper(cur,o,function(dataUrl){
   if(onEach)onEach(dataUrl);
   setTimeout(next,80);
  });
 }
 next();
}
function bindCropStageEvents(){
 if(cropSt.bound)return;
 var st=$("cropStage");if(!st)return;
 cropSt.bound=true;
 st.addEventListener("pointerdown",function(e){
  if(!cropSt.img)return;
  cropSt.drag=true;cropSt.sx=e.clientX;cropSt.sy=e.clientY;cropSt.sox=cropSt.ox;cropSt.soy=cropSt.oy;
  try{st.setPointerCapture(e.pointerId)}catch(err){}
 });
 st.addEventListener("pointermove",function(e){
  if(!cropSt.drag||!cropSt.img)return;
  var cv=$("cropCanvas");
  var scaleF=cv?(cv.width/Math.max(1,cv.getBoundingClientRect().width)):1;
  cropSt.ox=cropSt.sox+(e.clientX-cropSt.sx)*scaleF;
  cropSt.oy=cropSt.soy+(e.clientY-cropSt.sy)*scaleF;
  clampCropOffset();drawCropPreview();
 });
 var stopDrag=function(){cropSt.drag=false};
 st.addEventListener("pointerup",stopDrag);
 st.addEventListener("pointercancel",stopDrag);
 st.addEventListener("wheel",function(e){
  if(!cropSt.img)return;
  e.preventDefault();
  var nz=Math.max(1,Math.min(3,cropSt.zoom+(e.deltaY<0?0.1:-0.1)));
  onCropZoomInput(nz);
 },{passive:false});
}
function setCropAspect(a){
 cropSt.aspect=CROP_RATIOS[a]?a:"1:1";
 var ps=document.querySelectorAll("#cropAspectPills [data-ca]");
 for(var i=0;i<ps.length;i++)ps[i].classList.toggle("on",ps[i].getAttribute("data-ca")===cropSt.aspect);
 var spec=CROP_RATIOS[cropSt.aspect];
 var cv=$("cropCanvas");
 if(cv){cv.width=spec.w;cv.height=spec.h}
 cropSt.ox=0;cropSt.oy=0;
 if($("cropZoom"))$("cropZoom").value=cropSt.zoom;
 if($("cropZoomLbl"))$("cropZoomLbl").textContent=Math.round(cropSt.zoom*100)+"%";
 clampCropOffset();drawCropPreview();
}
function onCropZoomInput(v){
 cropSt.zoom=Math.max(1,Math.min(3,+v||1));
 if($("cropZoom"))$("cropZoom").value=cropSt.zoom;
 if($("cropZoomLbl"))$("cropZoomLbl").textContent=Math.round(cropSt.zoom*100)+"%";
 clampCropOffset();drawCropPreview();
}
function resetCropTransform(){
 cropSt.zoom=1;cropSt.ox=0;cropSt.oy=0;cropSt.rot=0;
 onCropZoomInput(1);
}
function rotateCrop90(){
 cropSt.rot=(cropSt.rot+90)%360;
 cropSt.ox=0;cropSt.oy=0;
 clampCropOffset();drawCropPreview();
}
function cropImgDims(){
 if(!cropSt.img)return {w:1,h:1};
 var swapped=(cropSt.rot%180!==0);
 return {w:swapped?cropSt.img.height:cropSt.img.width,h:swapped?cropSt.img.width:cropSt.img.height};
}
function clampCropOffset(){
 var cv=$("cropCanvas");if(!cv||!cropSt.img)return;
 var d=cropImgDims();
 var baseScale=Math.max(cv.width/d.w,cv.height/d.h);
 var dw=d.w*baseScale*cropSt.zoom,dh=d.h*baseScale*cropSt.zoom;
 var maxX=Math.max(0,(dw-cv.width)/2),maxY=Math.max(0,(dh-cv.height)/2);
 cropSt.ox=Math.max(-maxX,Math.min(maxX,cropSt.ox));
 cropSt.oy=Math.max(-maxY,Math.min(maxY,cropSt.oy));
}
function drawCropToCanvas(cv,scaleMul){
 if(!cv||!cropSt.img)return;
 var ctx=cv.getContext("2d");
 ctx.fillStyle="#0b0d10";
 ctx.fillRect(0,0,cv.width,cv.height);
 var d=cropImgDims();
 var baseScale=Math.max(cv.width/d.w,cv.height/d.h);
 var sc=baseScale*cropSt.zoom;
 ctx.save();
 ctx.translate(cv.width/2+cropSt.ox*(scaleMul||1),cv.height/2+cropSt.oy*(scaleMul||1));
 ctx.rotate(cropSt.rot*Math.PI/180);
 ctx.scale(sc,sc);
 ctx.drawImage(cropSt.img,-cropSt.img.width/2,-cropSt.img.height/2);
 ctx.restore();
}
function drawCropPreview(){
 drawCropToCanvas($("cropCanvas"),1);
}
function cancelImgCrop(){
 cropSt.img=null;cropSt.cb=null;cropSt.storageFolder="";cropSt.busy=false;
 if($("cropConfirmBtn")){$("cropConfirmBtn").disabled=false;$("cropConfirmBtn").textContent="Usar foto ✓"}
 if($("imgCropModal"))$("imgCropModal").classList.remove("on");
}
function confirmImgCrop(){
 if(cropSt.busy)return;
 if(!cropSt.img)return cancelImgCrop();
 var spec=CROP_RATIOS[cropSt.aspect]||CROP_RATIOS["1:1"];
 var prevCv=$("cropCanvas");
 var outW=Math.min(spec.ow,cropSt.maxOut||spec.ow);
 var outH=Math.round(outW*(spec.oh/spec.ow));
 var outCv=document.createElement("canvas");
 outCv.width=outW;outCv.height=outH;
 var ratio=prevCv?(outW/prevCv.width):1;
 drawCropToCanvas(outCv,ratio);
 var data=(typeof sbEncodeCanvasDataUrl==="function")?sbEncodeCanvasDataUrl(outCv,cropSt.quality||0.84):outCv.toDataURL("image/jpeg",cropSt.quality||0.84);
 var cb=cropSt.cb,folder=cropSt.storageFolder||"";
 if(folder&&typeof sbHasActiveSession==="function"&&sbHasActiveSession()&&typeof sbUploadDataUrlToStorage==="function"){
  cropSt.busy=true;
  if($("cropConfirmBtn")){$("cropConfirmBtn").disabled=true;$("cropConfirmBtn").textContent="Subiendo..."}
  sbUploadDataUrlToStorage(data,folder).then(function(url){
   cancelImgCrop();
   if(cb)cb(url||data);
  }).catch(function(){
   cancelImgCrop();
   if(cb)cb(data);
  });
  return;
 }
 cancelImgCrop();
 if(cb)cb(data);
}
function uploadImg(ev){
 var files=Array.prototype.slice.call(ev.target.files||[]);
 if(!files.length)return;
 var left=4-prodDraftImgs.length;
 ev.target.value="";
 if(left<=0)return toast("Máximo 4 fotos por producto");
 openImgCropQueue(files.slice(0,left),{aspect:"4:5",storageFolder:"products",title:"Acomodar foto del producto"},function(data){
  prodDraftImgs.push(data);
  renderProdImgsStrip();
 });
}
function saveProduct(){
 var n=$("pName").value.trim();if(!n)return toast("Escribe un nombre");
 var numOrNull=function(id){var v=$(id).value.trim();return v===""?null:Math.max(0,+v||0)};
 var selTech=$("pTech").value||activeStationTech||"laser";
 var mObj=(selTech!=="provider"&&selTech!=="service")?getMachine(selTech):null;
 var is3dP=machineCalcType(selTech)==="3d";
 var isVinP=machineCalcType(selTech)==="vinyl";
 var obj={name:n,cat:"",stockCat:$("pStockCat")?$("pStockCat").value.trim():"",tech:selTech,machineId:mObj?mObj.id:"",machineName:mObj?mObj.name:"",invId:$("pInv").value||"",desc:$("pDesc").value,mode:$("pMode").value,
 price:+$("pPrice").value||0,oldPrice:Math.max(0,$("pOldPrice")?(+$("pOldPrice").value||0):0),days:+$("pDays").value||1,dep:+$("pDep").value||50,
 var:(is3dP||isVinP)?"":$("pVar").value,macMin:numOrNull("pMacMin"),labMin:numOrNull("pLabMin"),baseCost:numOrNull("pBaseCost"),conCost:numOrNull("pConCost"),
 colorMode3d:is3dP?prod3dColorMode:"1",
 stickerMat:isVinP?(($("pStickerMat")?$("pStickerMat").value.trim():"")||"Vinil brillante"):"",
 stickerLam:isVinP&&$("pStickerLam")?$("pStickerLam").checked:false,
 badges:prodDraftBadges.slice(),feat:prodDraftBadges.indexOf("mas_pedido")>=0||prodDraftBadges.indexOf("promocion")>=0||prodDraftBadges.indexOf("descuento")>=0,
 vis:$("pVis").checked,imgs:prodDraftImgs.slice(),img:prodDraftImgs[0]||""};
 if(editProduct){for(var i=0;i<db.products.length;i++)if(db.products[i].id===editProduct){obj.id=editProduct;db.products[i]=obj}}
 else{obj.id=uid();db.products.push(obj)}
 save();closeDrawers();syncAllCatalogConsumers();toast("Producto guardado");
}
/* COMBOS / PAQUETES ADMIN v3.9 */
var editComboId=null,comboDraftProds=[];
function comboRegularPrice(prodIds){
 return (prodIds||[]).reduce(function(a,pid){
  var p=db.products.filter(function(x){return x.id===pid})[0];
  return a+(p?(+p.price||0):0);
 },0);
}
function renderCombosAdmin(){
 var box=$("admCombos");if(!box)return;
 var list=db.combos||[];
 box.innerHTML=list.length?list.map(function(cb){
  var reg=comboRegularPrice(cb.prodIds),saveAmt=Math.max(0,reg-(+cb.price||0));
  var names=(cb.prodIds||[]).map(function(pid){var p=db.products.filter(function(x){return x.id===pid})[0];return p?p.name:""}).filter(Boolean);
  var lead=cb.img?'<img class="prow-img" src="'+cb.img+'">':'<span class="prow-mark"><i class="prow-dot"></i></span>';
  var visTxt=cb.vis?'<span class="prow-status" style="color:var(--g)">Visible</span>':'<span class="prow-status" style="color:var(--b)">Oculto</span>';
  return '<div class="prow" style="cursor:pointer" onclick="openCombo(\''+cb.id+'\')">'+
  '<div class="prow-l">'+lead+'<div class="prow-info"><div class="prow-name">'+esc(cb.name)+(saveAmt>0?' <span class="adm-bdg disc">Ahorra '+mx(saveAmt)+'</span>':'')+'</div>'+
  '<div class="prow-sub">Incluye: '+esc(names.join(" + ")||"Sin productos")+' · '+cb.days+' días</div></div></div>'+
  '<div class="prow-r">'+visTxt+'<span class="prow-price">'+(reg>+cb.price?'<span class="old-pr">'+mx(reg)+'</span>':'')+mx(cb.price)+'</span>'+
  '<div class="prow-act"><button class="gh sm" type="button" onclick="event.stopPropagation();openCombo(\''+cb.id+'\')">Editar</button>'+
  '<button class="gh sm" type="button" style="color:var(--b)" onclick="event.stopPropagation();delCombo(\''+cb.id+'\')">×</button></div></div></div>';
 }).join(""):'<div class="emp" style="background:none">Aún no tienes combos armados. Crea tu primer paquete especial arriba.</div>';
}
function openCombo(id){
 editComboId=id||null;
 var cb=id?(db.combos||[]).filter(function(x){return x.id===id})[0]:null;
 $("comboTitle").textContent=cb?"Editar combo":"Nuevo combo";
 $("cbName").value=cb?cb.name:"";
 $("cbDesc").value=cb?(cb.desc||""):"";
 $("cbPrice").value=cb?cb.price:"";
 $("cbDays").value=cb?(cb.days||3):3;
 $("cbDep").value=cb?(cb.dep!=null?cb.dep:50):50;
 $("cbVis").checked=cb?!!cb.vis:true;
 comboDraftProds=cb&&Array.isArray(cb.prodIds)?cb.prodIds.slice():[];
 $("comboDrawer").setAttribute("data-img",cb?(cb.img||""):"");
 $("comboImgPrev").innerHTML=cb&&cb.img?'<img src="'+cb.img+'">':"Seleccionar imagen del combo (opcional)";
 renderComboProdPicker();
 updateComboCalc();
 openDrawer("comboDrawer");
}
function uploadComboImg(ev){
 var f=ev.target.files&&ev.target.files[0];if(!f)return;
 ev.target.value="";
 openImgCropper(f,{aspect:"1:1",storageFolder:"combos",title:"Acomodar foto del combo"},function(data){
  $("comboDrawer").setAttribute("data-img",data);
  $("comboImgPrev").innerHTML='<img src="'+data+'">';
 });
}
function renderComboProdPicker(){
 var box=$("cbProdPicker");if(!box)return;
 box.innerHTML=db.products.map(function(p){
  var on=comboDraftProds.indexOf(p.id)>=0;
  return '<button type="button" class="perk-pill'+(on?' on':'')+'" onclick="toggleComboProd(\''+p.id+'\')">'+(on?'✓ ':'+ ')+esc(p.name)+(p.price?' ('+mx(p.price)+')':'')+'</button>';
 }).join("");
}
function toggleComboProd(pid){
 var i=comboDraftProds.indexOf(pid);
 if(i>=0)comboDraftProds.splice(i,1);
 else comboDraftProds.push(pid);
 renderComboProdPicker();
 var reg=comboRegularPrice(comboDraftProds);
 if(reg>0&&(!+$("cbPrice").value||!editComboId))$("cbPrice").value=Math.round(reg*0.88);
 updateComboCalc();
}
function updateComboCalc(){
 var el=$("cbSaveInfo");if(!el)return;
 var reg=comboRegularPrice(comboDraftProds),pr=Math.max(0,+$("cbPrice").value||0);
 if(!comboDraftProds.length){el.innerHTML="<span>Elige al menos 2 productos para armar el paquete</span>";return}
 var saveAmt=Math.max(0,reg-pr),pct=reg>0?Math.round((saveAmt/reg)*100):0;
 el.innerHTML='<span>Suma regular: <b>'+mx(reg)+'</b></span><span>'+(saveAmt>0?'<b style="color:var(--g)">Cliente ahorra '+mx(saveAmt)+' (−'+pct+'%)</b>':'Ajusta el precio especial del combo')+'</span>';
}
function saveCombo(){
 var n=$("cbName").value.trim();if(!n)return toast("Escribe un nombre para el combo");
 if(comboDraftProds.length<1)return toast("Selecciona al menos 1 producto");
 var obj={name:n,desc:$("cbDesc").value.trim(),prodIds:comboDraftProds.slice(),price:Math.max(0,+$("cbPrice").value||0),days:Math.max(1,+$("cbDays").value||3),dep:Math.min(100,Math.max(0,+$("cbDep").value||50)),vis:$("cbVis").checked,img:$("comboDrawer").getAttribute("data-img")||""};
 if(!Array.isArray(db.combos))db.combos=[];
 if(editComboId){
  for(var i=0;i<db.combos.length;i++)if(db.combos[i].id===editComboId){obj.id=editComboId;db.combos[i]=obj}
 }else{obj.id=uid();db.combos.push(obj)}
 editComboId=null;save();closeDrawers();syncAllCatalogConsumers();toast("Combo guardado");
}
function delCombo(id){
 var cb=(db.combos||[]).filter(function(x){return x.id===id})[0];
 confirmAction("Eliminar combo","¿Seguro que deseas eliminar "+(cb?'"'+cb.name+'"':"este combo")+"?","Eliminar",function(){
  db.combos=(db.combos||[]).filter(function(x){return x.id!==id});save();syncAllCatalogConsumers();toast("Combo eliminado");
 });
}
function delProduct(id){
 var p=db.products.filter(function(x){return x.id===id})[0];
 confirmAction("Eliminar producto","¿Seguro que deseas eliminar "+(p?'"'+p.name+'"':"este producto")+" del catálogo?","Eliminar producto",function(){
  db.products=db.products.filter(function(x){return x.id!==id});save();syncAllCatalogConsumers();toast("Producto eliminado");
 });
}
function renderCats(){}
function renderRequests(){
 $("reqRows").innerHTML=db.requests.length?db.requests.map(function(r){
  var cls=r.status==="Atendida"?"ok":(r.status==="Cancelada"?"bd":"wn");
  var num=formatWa(r.phone);
  return '<tr><td class="mono">'+esc(r.date)+'</td><td><b>'+esc(r.client)+'</b></td>'+
  '<td>'+esc(r.product)+(r.notes?'<div style="color:var(--m);font-size:10px;margin-top:3px">Nota: '+esc(r.notes)+'</div>':'')+'</td>'+
  '<td class="mono">'+esc(r.phone||"Por WhatsApp")+'</td>'+
  '<td><span class="bg '+cls+'">'+esc(r.status)+'</span></td>'+
  '<td style="text-align:right;white-space:nowrap">'+(num?'<button class="gh sm" onclick="window.open(\'https://wa.me/'+num+'\',\'_blank\')">WhatsApp</button>':'')+
  '<button class="gh sm" onclick="setReq(\''+r.id+'\',\'Atendida\')">Atender</button>'+
  '<button class="gh sm" style="color:var(--w)" onclick="setReq(\''+r.id+'\',\'Cancelada\')">Cancelar</button>'+
  '<button class="gh sm" style="color:var(--b)" onclick="delReq(\''+r.id+'\')">×</button></td></tr>';
 }).join(""):'<tr><td colspan="6"><div class="emp">Sin solicitudes. Las peticiones del catálogo público aparecen aquí.</div></td></tr>';
}
function setReq(id,st){
 for(var i=0;i<db.requests.length;i++)if(db.requests[i].id===id)db.requests[i].status=st;
 save();renderRequests();syncPubAdminAfterMutation();toast("Solicitud "+st.toLowerCase());
}
function delReq(id){
 confirmAction("Eliminar solicitud","¿Seguro que deseas eliminar esta solicitud del historial?","Eliminar",function(){
  db.requests=db.requests.filter(function(r){return r.id!==id});save();renderRequests();syncPubAdminAfterMutation();toast("Solicitud eliminada");
 });
}
function priceInfo(){
 var d=parseLocalDate(db.look.date),today=new Date();
 today.setHours(0,0,0,0);
 var valid=db.look.months*30.44;
 var days=Math.max(0,Math.floor((today.getTime()-d.getTime())/86400000));
 var left=Math.round(valid-days);
 if(days>valid)return {c:"bd",t:"Los precios pueden variar por actualización pendiente",days:days,left:left};
 if(left<=30)return {c:"wn",t:"Próximos a revisión",days:days,left:left};
 return {c:"ok",t:"Precios vigentes",days:days,left:left};
}
function renderPrices(){
 if($("prDate"))$("prDate").value=db.look.date;
 if($("prMonths"))$("prMonths").value=db.look.months;
 var p=priceInfo();
 if($("prState"))$("prState").innerHTML='<span class="bg '+p.c+'">'+p.t+'</span>'+
 '<div class="drw" style="margin-top:14px"><span>Días desde la actualización</span><b class="mono">'+p.days+'</b></div>'+
 '<div class="drw"><span>Días restantes de vigencia</span><b class="mono">'+(p.left>0?p.left:0)+'</b></div>'+
 '<div class="drw" style="border:0"><span>Vigencia configurada</span><b>'+db.look.months+' meses</b></div>';
}
function savePrices(){
 db.look.date=$("prDate").value||db.look.date;
 db.look.months=Math.min(24,Math.max(1,+$("prMonths").value||6));
 save();renderPrices();toast("Vigencia actualizada");
}
function pricesToday(){
 db.look.date=new Date().toISOString().slice(0,10);save();renderPrices();toast("Precios marcados como actualizados hoy");
}
var themes=[
 {k:"popcraft",n:"Pop Craft",c:["#F2C230","#F26A4B"],cd:["#F2C230","#F26A4B"]},
 {k:"midnight",n:"Midnight Studio",c:["#2563eb","#60a5fa"],cd:["#3b82f6","#60a5fa"]},
 {k:"aurora",n:"Esmeralda",c:["#0f6f66","#77c8ba"],cd:["#19b89c","#6ef0d2"]},
 {k:"graphite",n:"Grafito",c:["#24262b","#8a909c"],cd:["#d8dde8","#8a93a6"]},
 {k:"indigo",n:"Índigo",c:["#4b55d9","#9ba4ff"],cd:["#8d96ff","#5cd6c8"]},
 {k:"ocean",n:"Océano",c:["#0e7490","#5ecae8"],cd:["#22b8e6","#7ee8ff"]},
 {k:"sunset",n:"Atardecer",c:["#c1562e","#e8a173"],cd:["#f08a54","#f6c58b"]},
 {k:"velvet",n:"Amatista",c:["#7c3aed","#c09cff"],cd:["#b388ff","#f0a6ca"]},
 {k:"rose",n:"Frambuesa",c:["#be185d","#f29cb9"],cd:["#f06299","#f5b88a"]},
 {k:"amber",n:"Ámbar",c:["#b45309","#eab354"],cd:["#eba034","#f7d488"]},
 {k:"custom",n:"Personalizado",c:["#0f6f66","#77c8ba"],cd:["#0f6f66","#77c8ba"]}
];
var STUDIO_STYLES=[
 {k:"popcraft",n:"Pop Craft",a:"#F2C230",a2:"#F26A4B",dot:"linear-gradient(135deg,#F2C230,#F26A4B)"},
 {k:"midnight",n:"Midnight Studio",a:"#3b82f6",a2:"#60a5fa",dot:"linear-gradient(135deg,#0b0d10,#3b82f6)"},
 {k:"obsidian",n:"Obsidiana",a:"#64748b",a2:"#e2e8f0",dot:"linear-gradient(135deg,#111318,#e2e8f0)"},
 {k:"champagne",n:"Champaña",a:"#b8935a",a2:"#e5cfa3",dot:"linear-gradient(135deg,#292524,#d6b888)"},
 {k:"emerald",n:"Esmeralda",a:"#0f766e",a2:"#5eead4",dot:"linear-gradient(135deg,#0f766e,#5eead4)"},
 {k:"cobalt",n:"Cobalto",a:"#1d4ed8",a2:"#93c5fd",dot:"linear-gradient(135deg,#1e3a8a,#93c5fd)"},
 {k:"wine",n:"Vino",a:"#9f1239",a2:"#fda4af",dot:"linear-gradient(135deg,#881337,#fda4af)"},
 {k:"slate",n:"Pizarra",a:"#475569",a2:"#cbd5e1",dot:"linear-gradient(135deg,#334155,#cbd5e1)"},
 {k:"coral",n:"Coral",a:"#e11d48",a2:"#fb923c",dot:"linear-gradient(135deg,#e11d48,#fb923c)"}
];
var VALID_SURFACES=["glass","solid","crystal","outline","soft"];
var SURFACE_LABELS={glass:"Glass Blur",solid:"Sólido Mate",crystal:"Cristal Ultra",outline:"Contorno Fino",soft:"Elevado Suave"};
var VALID_SHADOWS=["none","soft","medium","deep"];
var SHADOW_LABELS={none:"Sin sombra",soft:"Sombra sutil",medium:"Sombra media",deep:"Sombra profunda"};
var bgs=[
 {k:"dots",n:"Puntitos Pop-Craft",d:"Trama de puntitos táctil"},
 {k:"meshglow",n:"Mesh Glow",d:"Degradado suave moderno"},
 {k:"blur",n:"Blur Orbs",d:"Esferas desenfocadas"},
 {k:"aurora",n:"Aurora",d:"Ondas de luz boreal"},
 {k:"nebula",n:"Nebula",d:"Resplandor cósmico"},
 {k:"spotlight",n:"Spotlight",d:"Foco superior limpio"},
 {k:"prism",n:"Prisma",d:"Reflejos en diagonal"},
 {k:"horizon",n:"Horizonte",d:"Luz cálida inferior"},
 {k:"grid",n:"Grid sutil",d:"Cuadrícula de estudio"},
 {k:"clean",n:"Minimal",d:"Fondo puro sin brillo"}
];
function ensurePubVisual(){
 if(!db.look.pubVisual||typeof db.look.pubVisual!=="object"){
  db.look.pubVisual=JSON.parse(JSON.stringify(seed.look.pubVisual));
 }
 if(!db.look.pubVisual.custom)db.look.pubVisual.custom={a:"#3b82f6",a2:"#60a5fa"};
 if(!db.look.pubVisual.parCfg)db.look.pubVisual.parCfg=JSON.parse(JSON.stringify(seed.look.pubVisual.parCfg));
 return db.look.pubVisual;
}
function activeVisualSource(){
 var isPub=document.body&&document.body.classList.contains("pub");
 if(isPub&&db&&db.look&&db.look.pubVisual&&db.look.pubVisual.useOwn)return db.look.pubVisual;
 return (db&&db.look)||seed.look;
}
var FEST_CARDS=[
 {k:"auto",n:"Automático MX",sub:"Detecta la temporada",a:"#3b82f6",a2:"#34d399"},
 {k:"christmas",n:"Navidad / Posadas",sub:"Diciembre · Reyes",a:"#b91c1c",a2:"#15803d"},
 {k:"valentine",n:"San Valentín",sub:"Febrero · Amor",a:"#db2777",a2:"#fb7185"},
 {k:"spring",n:"Primavera / Madres",sub:"Marzo – Mayo",a:"#059669",a2:"#f472b6"},
 {k:"patrias",n:"Fiestas Patrias",sub:"Septiembre MX",a:"#15803d",a2:"#dc2626"},
 {k:"muertos",n:"Día de Muertos",sub:"Noviembre",a:"#9333ea",a2:"#f59e0b"},
 {k:"halloween",n:"Halloween",sub:"Octubre",a:"#ea580c",a2:"#7c3aed"}
];
function isDarkMode(){return (db&&db.look&&db.look.mode)==="dark"}
function effectiveColorMode(){
 var isPub=document.body&&document.body.classList.contains("pub");
 var pm=(db&&db.look&&db.look.pubMode)||"same";
 if(isPub&&(pm==="light"||pm==="dark"))return pm;
 return isDarkMode()?"dark":"light";
}
function effectiveFestState(){
 var isPub=document.body&&document.body.classList.contains("pub");
 var scope=(db&&db.look&&db.look.festScope)||"both";
 if(scope==="pub"&&!isPub)return {fest:"none",label:"Solo en Catálogo",a:null,a2:null};
 var k=db.look.autoFestMx?"auto":(db.look.fest||"none");
 var fk=k,lbl="";
 if(k==="auto"){
  var h=detectMexicoHoliday();
  fk=h.fest||"none";lbl=h.label||"";
 }
 var card=FEST_CARDS.filter(function(f){return f.k===fk})[0];
 return {fest:fk,label:lbl||(card?card.n:""),a:(card&&fk!=="none")?card.a:null,a2:(card&&fk!=="none")?card.a2:null};
}
function isDarkThemeKey(){return effectiveColorMode()==="dark"}
function hexToRgbObj(hex){
 var h=String(hex||"#0f6f66").replace("#","").trim();
 if(h.length===3)h=h[0]+h[0]+h[1]+h[1]+h[2]+h[2];
 var n=parseInt(h,16);if(isNaN(n))n=0x0f6f66;
 return {r:(n>>16)&255,g:(n>>8)&255,b:n&255};
}
function hexToRgbStr(hex){
 var c=hexToRgbObj(hex);
 return c.r+","+c.g+","+c.b;
}
function hexLum(hex){
 var c=hexToRgbObj(hex);
 var ch=[c.r,c.g,c.b].map(function(v){v/=255;return v<=0.03928?v/12.92:Math.pow((v+0.055)/1.055,2.4)});
 return 0.2126*ch[0]+0.7152*ch[1]+0.0722*ch[2];
}
function resolveThemeContrast(colA,colA2,mode){
 var lumA=hexLum(colA),lumA2=hexLum(colA2);
 var fg=lumA>0.42?"#111318":"#ffffff";
 var ink=colA;
 var btnBd="transparent";
 if(mode==="dark"){
  if(lumA<0.16){
   ink=(lumA2>=0.25)?colA2:"#e5e9f2";
   btnBd="rgba(255,255,255,.26)";
  }
 }else{
  if(lumA>0.62){
   ink=(lumA2<=0.40)?colA2:"#18191d";
   btnBd="rgba(18,20,28,.22)";
  }
 }
 return {fg:fg,ink:ink,inkRgb:hexToRgbStr(ink),btnBd:btnBd};
}
function detectMexicoHoliday(){
 var now=new Date(),m=now.getMonth()+1,d=now.getDate();
 if(m===1&&d<=7)return {fest:"christmas",label:"Año Nuevo y Reyes",theme:null};
 if(m===2&&d<=15)return {fest:"valentine",label:"San Valentín",theme:null};
 if((m===3&&d>=18)||(m===4&&d<=5))return {fest:"spring",label:"Primavera MX",theme:null};
 if(m===5&&d<=12)return {fest:"valentine",label:"Día de las Madres",theme:null};
 if(m===9&&d<=20)return {fest:"patrias",label:"Fiestas Patrias",theme:null};
 if(m===10&&d>=24)return {fest:"halloween",label:"Halloween",theme:null};
 if(m===11&&d<=4)return {fest:"muertos",label:"Día de Muertos",theme:null};
 if(m===12)return {fest:"christmas",label:"Temporada Navideña",theme:"rose"};
 return {fest:"none",label:"Sin festividad activa hoy",theme:null};
}
function clearCustomCssVars(){
 var props=["--a","--ar","--a2","--as","--a-ink","--a-ink-rgb","--a-fg","--a-btn-bd","--bg","--s","--soft","--t","--m","--f","--l","--sh"];
 for(var i=0;i<props.length;i++){
  document.documentElement.style.removeProperty(props[i]);
  document.body.style.removeProperty(props[i]);
 }
}
function applyMidnightStudio(){
 db.look.theme="midnight";db.look.styleName="Midnight Studio";db.look.surface="glass";db.look.bg="meshglow";
 db.look.custom={a:"#3b82f6",a2:"#60a5fa"};
 save();applyThemeVisuals();renderAppearance();toast("Estilo Midnight Studio aplicado");
}
function applyStudioStyle(idx){
 var st=STUDIO_STYLES[idx];if(!st)return;
 db.look.autoFestMx=false;db.look.fest="none";
 db.look.styleName=st.n;
 db.look.custom={a:st.a,a2:st.a2};
 db.look.theme=(st.k==="popcraft")?"popcraft":((st.k==="midnight")?"midnight":"custom");
 save();applyThemeVisuals();renderAppearance();
 toast("Estilo "+st.n+" aplicado");
}
function setApThemeSource(src){
 if(src==="fest"){
  if(!db.look.autoFestMx&&(!db.look.fest||db.look.fest==="none")){
   db.look.autoFestMx=true;
   db.look.festColors=true;
  }
 }else{
  db.look.autoFestMx=false;
  db.look.fest="none";
 }
 save();applyThemeVisuals();renderAppearance();
}
function extractColorsFromAvatar(){
 var src=db.settings&&db.settings.avatar;
 if(!src)return toast("Primero sube tu foto de perfil en Emprendimiento → Perfil y contacto");
 var img=new Image();
 img.onload=function(){
  var cv=document.createElement("canvas");cv.width=48;cv.height=48;
  var ctx=cv.getContext("2d");ctx.drawImage(img,0,0,48,48);
  var d=ctx.getImageData(0,0,48,48).data,buckets={};
  for(var i=0;i<d.length;i+=4){
   if(d[i+3]<140)continue;
   var r=d[i],g=d[i+1],b=d[i+2];
   var max=Math.max(r,g,b),min=Math.min(r,g,b),sat=max?((max-min)/max):0;
   if(max<35||min>230)continue;
   var kr=Math.round(r/32)*32,kg=Math.round(g/32)*32,kb=Math.round(b/32)*32;
   var key=kr+","+kg+","+kb;
   if(!buckets[key])buckets[key]={r:0,g:0,b:0,w:0};
   var w=1+(sat*3);
   buckets[key].r+=r*w;buckets[key].g+=g*w;buckets[key].b+=b*w;buckets[key].w+=w;
  }
  var list=Object.keys(buckets).map(function(k){
   var o=buckets[k];
   return {r:Math.round(o.r/o.w),g:Math.round(o.g/o.w),b:Math.round(o.b/o.w),w:o.w};
  }).sort(function(x,y){return y.w-x.w});
  var toHex=function(c){return "#"+[c.r,c.g,c.b].map(function(v){var s=Math.max(0,Math.min(255,v)).toString(16);return s.length<2?"0"+s:s}).join("")};
  if(!list.length)return toast("No se detectaron colores vivos en tu foto");
  var c1=list[0],c2=list[1]||c1;
  for(var j=1;j<list.length;j++){
   var dist=Math.abs(list[j].r-c1.r)+Math.abs(list[j].g-c1.g)+Math.abs(list[j].b-c1.b);
   if(dist>110){c2=list[j];break}
  }
  var h1=toHex(c1),h2=toHex(c2);
  db.look.custom={a:h1,a2:h2};db.look.theme="custom";db.look.styleName="De tu logo";
  save();applyThemeVisuals();renderAppearance();
  toast("Colores extraídos de tu foto de perfil 🎨");
 };
 img.src=src;
}
function runSmoothThemeSwap(fn){
 document.documentElement.classList.add("theme-snap");
 fn();
 try{
  var bgCol=getComputedStyle(document.body).backgroundColor;
  if(bgCol)document.documentElement.style.backgroundColor=bgCol;
 }catch(e){}
 void document.documentElement.offsetHeight;
 requestAnimationFrame(function(){document.documentElement.classList.remove("theme-snap")});
}
function applyThemeVisuals(skipParticles){
 var src=activeVisualSource();
 var isOwnPub=(src===db.look.pubVisual);
 var k=src.theme||"midnight";
 var mode=effectiveColorMode();
 var surf=(VALID_SURFACES.indexOf(db.look.surface)>=0)?db.look.surface:"glass";
 var shd=(VALID_SHADOWS.indexOf(db.look.shadow)>=0)?db.look.shadow:"soft";
 var bgInt=(src.bgIntensity==="subtle"||src.bgIntensity==="vivid")?src.bgIntensity:"normal";
 var fSt=effectiveFestState();
 var useFestCols=!!(!isOwnPub&&db.look.festColors&&fSt.fest!=="none"&&fSt.a);
 document.body.setAttribute("data-mode",mode);
 document.body.setAttribute("data-surface",surf);
 document.body.setAttribute("data-shadow",shd);
 document.body.setAttribute("data-bg",src.bg||"meshglow");
 document.body.setAttribute("data-bg-int",bgInt);
 document.body.setAttribute("data-theme",(k==="custom"||useFestCols)?"custom":k);
 var colA="",colA2="";
 if(useFestCols){
  colA=fSt.a;colA2=fSt.a2||fSt.a;
 }else if(k==="custom"){
  var cu=src.custom||{a:"#3b82f6",a2:"#60a5fa"};
  colA=cu.a||"#3b82f6";colA2=cu.a2||"#60a5fa";
 }else{
  var tDef=themes.filter(function(t){return t.k===k})[0]||themes[0];
  var pair=mode==="dark"?tDef.cd:tDef.c;
  colA=pair[0];colA2=pair[1];
 }
 if(k==="custom"||useFestCols){
  var rgbA=hexToRgbStr(colA);
  [document.documentElement.style,document.body.style].forEach(function(st){
   st.setProperty("--a",colA);
   st.setProperty("--ar",rgbA);
   st.setProperty("--a2",colA2);
   st.setProperty("--as","rgba("+rgbA+",.14)");
   st.removeProperty("--bg");
   st.removeProperty("--s");
  });
 }else{
  clearCustomCssVars();
  var rgbP=hexToRgbStr(colA);
  [document.documentElement.style,document.body.style].forEach(function(st){
   st.setProperty("--a",colA);
   st.setProperty("--ar",rgbP);
   st.setProperty("--a2",colA2);
   st.setProperty("--as","rgba("+rgbP+",.14)");
  });
 }
 var ct=resolveThemeContrast(colA,colA2,mode);
 [document.documentElement.style,document.body.style].forEach(function(st){
  st.setProperty("--a-ink",ct.ink);
  st.setProperty("--a-ink-rgb",ct.inkRgb);
  st.setProperty("--a-fg",ct.fg);
  st.setProperty("--a-btn-bd",ct.btnBd);
 });
 var styleLbl=src.styleName||(k==="midnight"?"Midnight Studio":"Personalizado");
 var label=(!isOwnPub&&fSt.fest!=="none"&&fSt.label)?fSt.label:("Edición "+styleLbl);
 if($("dashEd"))$("dashEd").textContent=label;
 if($("edSub"))$("edSub").textContent=label+" · Resumen financiero, cobros y catálogo en vivo.";
 syncDarkBtn();
 if(!skipParticles)particles();
 updateApLivePreview();
 var mt=$("metaThemeColor");
 if(mt)mt.setAttribute("content",mode==="dark"?"#0A0A0C":"#FFFFFF");
 try{
  var bgCol=mode==="dark"?"#0A0A0C":"#FFFFFF";
  document.documentElement.style.backgroundColor=bgCol;
  if(document.body.classList.contains("pub")&&!document.body.classList.contains("pub-booting")&&(!isGuestPublicVisit()||pubBootRevealed)){
   localStorage.setItem("nothink_pub_boot_v1",JSON.stringify({
    v:600,m:mode,t:(k==="custom"||useFestCols)?"custom":k,bg:src.bg||"dots",bgInt:bgInt,
    sf:surf,sh:shd,a:(k==="custom"||useFestCols)?colA:"",a2:(k==="custom"||useFestCols)?colA2:"",bgHex:bgCol
   }));
  }
 }catch(e){}
}
var pubBootRevealed=false;
function revealPublicFromBoot(){
 if(pubBootRevealed)return;
 pubBootRevealed=true;
 if(!document.body.classList.contains("pub-booting"))return;
 requestAnimationFrame(function(){
  document.body.classList.add("pub-boot-out");
  document.body.classList.remove("pub-booting");
  setTimeout(function(){document.body.classList.remove("pub-boot-out")},270);
 });
}
var AP_META={
 mode:{t:"Modo visual",s:"Claro / Oscuro, 5 estilos de cuadros y modo independiente del catálogo"},
 theme:{t:"Tema personalizado",s:"Estilos estudio, colores propios o festividad de México para tu app"},
 bg:{t:"Efecto de fondo",s:"9 atmósferas visuales e intensidad ajustable para tu app"},
 par:{t:"Partículas",s:"5 modos de 1 toque + ajuste fino de velocidad, tamaño y color"}
};
function openApModal(key){
 var meta=AP_META[key]||AP_META.mode;
 var secs=document.querySelectorAll("#apModal .ap-sec");
 for(var i=0;i<secs.length;i++)secs[i].style.display="none";
 var target=$("apSec-"+key);
 if(target)target.style.display="block";
 if($("apModalTitle"))$("apModalTitle").textContent=meta.t;
 if($("apModalSub"))$("apModalSub").textContent=meta.s;
 renderAppearance();
 var m=$("apModal");
 if(m){
  m.classList.add("on");
  var box=m.querySelector(".emp-modal-box");
  if(box)box.scrollTop=0;
 }
}
function closeApModal(){
 var m=$("apModal");
 if(m)m.classList.remove("on");
 try{if(!document.querySelector(".modal.on,.sh-sheet-bg.on"))document.body.style.overflow="";}catch(e){}
}
function updateApLivePreview(){
 var styleLbl=db.look.styleName||(db.look.theme==="midnight"?"Midnight Studio":"Personalizado");
 var bgObj=bgs.filter(function(x){return x.k===(db.look.bg||"meshglow")})[0]||bgs[0];
 var curSurf=(VALID_SURFACES.indexOf(db.look.surface)>=0)?db.look.surface:"glass";
 var surfLbl=SURFACE_LABELS[curSurf]||"Glass Blur";
 var modeLbl=isDarkMode()?"Oscuro":"Claro";
 var pmLbl=db.look.pubMode==="light"?"Catálogo Claro":(db.look.pubMode==="dark"?"Catálogo Oscuro":"Catálogo igual");
 var biLbl=db.look.bgIntensity==="subtle"?"Sutil":(db.look.bgIntensity==="vivid"?"Intenso":"Normal");
 var parLbl=!db.look.par?"Apagadas":({bokeh:"Bokeh sutil",stars:"Estrellas zen",bubbles:"Burbujas",fest:"Según festividad",custom:"Personalizadas"}[db.look.parPreset||"fest"]||"Activas");
 var fSt=effectiveFestState();
 if($("apPrevTag"))$("apPrevTag").textContent=(fSt.fest!=="none"&&fSt.label)?("Festividad: "+fSt.label):("Vista previa · "+modeLbl);
 if($("apPrevTitle"))$("apPrevTitle").textContent=(db.settings.name||"Nothink")+" AI · "+styleLbl;
 if($("apPrevSub"))$("apPrevSub").textContent=surfLbl+" · "+bgObj.n+" · "+(db.look.par?"Partículas activas":"Sin partículas");
 if($("apModeRowSub"))$("apModeRowSub").textContent=modeLbl+" · "+surfLbl+" · "+pmLbl;
 if($("apBgRowSub"))$("apBgRowSub").textContent=bgObj.n+" · Intensidad "+biLbl;
 if($("apParRowSub"))$("apParRowSub").textContent="Modo: "+parLbl;
}
function renderAppearance(){
 var cu=db.look.custom||{a:"#3b82f6",a2:"#60a5fa"};
 var dark=isDarkMode();
 themes[themes.length-1].c=[cu.a,cu.a2];
 themes[themes.length-1].cd=[cu.a,cu.a2];
 var mps=document.querySelectorAll("#modePills [data-mode]");
 for(var i=0;i<mps.length;i++)mps[i].classList.toggle("on",mps[i].getAttribute("data-mode")===(dark?"dark":"light"));
 var curSurf=(VALID_SURFACES.indexOf(db.look.surface)>=0)?db.look.surface:"glass";
 var sps=document.querySelectorAll("#surfacePills [data-surf]");
 for(var si=0;si<sps.length;si++)sps[si].classList.toggle("on",sps[si].getAttribute("data-surf")===curSurf);
 var curShd=(VALID_SHADOWS.indexOf(db.look.shadow)>=0)?db.look.shadow:"soft";
 var shps=document.querySelectorAll("#shadowPills [data-shd]");
 for(var shi=0;shi<shps.length;shi++)shps[shi].classList.toggle("on",shps[shi].getAttribute("data-shd")===curShd);
 var curPm=db.look.pubMode||"same";
 var pmps=document.querySelectorAll("#pubModePills [data-pm]");
 for(var pmi=0;pmi<pmps.length;pmi++)pmps[pmi].classList.toggle("on",pmps[pmi].getAttribute("data-pm")===curPm);
 if($("apStyleGrid")){
  $("apStyleGrid").innerHTML=STUDIO_STYLES.map(function(st,idx){
   var on=(db.look.styleName===st.n)||(st.k==="popcraft"&&db.look.theme==="popcraft")||(st.k==="midnight"&&db.look.theme==="midnight"&&!db.look.styleName);
   return '<button class="ap-style-btn'+(on?' on':'')+'" type="button" onclick="applyStudioStyle('+idx+')"><i style="background:'+st.dot+'"></i><span>'+esc(st.n)+'</span></button>';
  }).join("");
 }
 var curBg=db.look.bg||"meshglow";
 if($("bgOpts")){
  $("bgOpts").innerHTML=bgs.map(function(b){
   return '<button class="bg-vcard'+(curBg===b.k?' on':'')+'" type="button" onclick="setBg(\''+b.k+'\')">'+
    '<div class="bg-vthumb t-'+b.k+'"></div><b>'+esc(b.n)+'</b><span>'+esc(b.d)+'</span></button>';
  }).join("");
 }
 var curBi=db.look.bgIntensity||"normal";
 var bips=document.querySelectorAll("#bgIntPills [data-bi]");
 for(var bi=0;bi<bips.length;bi++)bips[bi].classList.toggle("on",bips[bi].getAttribute("data-bi")===curBi);
 var curPp=!db.look.par?"off":(db.look.parPreset||"fest");
 var ppps=document.querySelectorAll("#parPresetPills [data-pp]");
 for(var pi=0;pi<ppps.length;pi++)ppps[pi].classList.toggle("on",ppps[pi].getAttribute("data-pp")===curPp);
 var pc=Object.assign({style:"auto",customChars:"✦,★,•",dir:"down",count:18,size:15,speed:4,opacity:20,blur:0,colorMode:"dual",color:"#60a5fa"},db.look.parCfg||{});
 if($("parStyle"))$("parStyle").value=pc.style;
 if($("parDir"))$("parDir").value=pc.dir;
 if($("parChars"))$("parChars").value=pc.customChars||"✦,★,•";
 if($("parCustomWrap"))$("parCustomWrap").style.display=pc.style==="custom"?"block":"none";
 if($("parColorMode"))$("parColorMode").value=pc.colorMode||"dual";
 if($("parColorWrap"))$("parColorWrap").style.display=pc.colorMode==="custom"?"block":"none";
 if($("parColor"))$("parColor").value=pc.color||"#60a5fa";
 if($("parColorLbl"))$("parColorLbl").textContent=pc.color||"#60a5fa";
 if($("parCount"))$("parCount").value=pc.count;
 if($("parCountVal"))$("parCountVal").textContent=pc.count;
 if($("parSize"))$("parSize").value=pc.size;
 if($("parSizeVal"))$("parSizeVal").textContent=pc.size+" px";
 if($("parSpeed"))$("parSpeed").value=pc.speed;
 if($("parSpeedVal"))$("parSpeedVal").textContent=pc.speed<=3?"Lenta":(pc.speed<=7?"Media":"Rápida");
 if($("parOp"))$("parOp").value=pc.opacity;
 if($("parOpVal"))$("parOpVal").textContent=pc.opacity+"%";
 if($("parBlur"))$("parBlur").value=pc.blur;
 if($("parBlurVal"))$("parBlurVal").textContent=pc.blur+" px";
 var isFestActive=!!(db.look.autoFestMx||(db.look.fest&&db.look.fest!=="none"));
 var tmps=document.querySelectorAll("#apThemeModePills [data-tm]");
 for(var ti=0;ti<tmps.length;ti++)tmps[ti].classList.toggle("on",tmps[ti].getAttribute("data-tm")===(isFestActive?"fest":"brand"));
 if($("apBrandPane"))$("apBrandPane").style.display=isFestActive?"none":"block";
 if($("apFestPane"))$("apFestPane").style.display=isFestActive?"block":"none";
 var curFestKey=db.look.autoFestMx?"auto":(db.look.fest||"auto");
 if($("festCardsGrid")){
  var mxNow=detectMexicoHoliday();
  $("festCardsGrid").innerHTML=FEST_CARDS.map(function(fc){
   var on=(curFestKey===fc.k);
   var sub=fc.k==="auto"?("Hoy: "+mxNow.label):fc.sub;
   return '<button class="fest-vcard'+(on?' on':'')+'" type="button" onclick="pickFestCard(\''+fc.k+'\')">'+
    '<div class="fest-vtop"><b>'+esc(fc.n)+'</b><i class="fest-vdot" style="background:linear-gradient(135deg,'+fc.a+','+fc.a2+')"></i></div>'+
    '<small>'+esc(sub)+'</small></button>';
  }).join("");
 }
 if($("swFestColors"))$("swFestColors").classList.toggle("on",!!db.look.festColors);
 var curFs=db.look.festScope||"both";
 var fsps=document.querySelectorAll("#festScopePills [data-fs]");
 for(var fi=0;fi<fsps.length;fi++)fsps[fi].classList.toggle("on",fsps[fi].getAttribute("data-fs")===curFs);
 if($("mxFestInfo")){
  var h=detectMexicoHoliday();
  var stLbl=db.look.styleName||(db.look.theme==="midnight"?"Midnight Studio":"Personalizado");
  $("mxFestInfo").textContent=isFestActive?("Festividad activa: "+(curFestKey==="auto"?("Automático MX · "+h.label):(FEST_CARDS.filter(function(x){return x.k===curFestKey})[0]||{n:""}).n)):("Mi marca: "+stLbl);
 }
 syncWholesaleUI();
 if($("cPickA"))$("cPickA").value=cu.a||"#3b82f6";
 if($("cPickA2"))$("cPickA2").value=cu.a2||"#60a5fa";
 if($("cPickALbl"))$("cPickALbl").textContent=cu.a||"#3b82f6";
 if($("cPickA2Lbl"))$("cPickA2Lbl").textContent=cu.a2||"#60a5fa";
 updateApLivePreview();
}
function setPubColorMode(pm){
 db.look.pubMode=(pm==="light"||pm==="dark")?pm:"same";
 save();renderAppearance();
 toast(db.look.pubMode==="same"?"Catálogo igual que tu app":("Catálogo siempre en modo "+(db.look.pubMode==="light"?"Claro":"Oscuro")));
}
function setBgIntensity(bi){
 db.look.bgIntensity=(bi==="subtle"||bi==="vivid")?bi:"normal";
 save();applyThemeVisuals();renderAppearance();
}
function applyParPreset(p){
 db.look.parPreset=p;
 if(p==="off"){
  db.look.par=false;
 }else{
  db.look.par=true;
  var map={
   bokeh:{style:"dots",dir:"float",count:16,size:14,speed:3,opacity:18,blur:3,colorMode:"dual"},
   stars:{style:"stars",dir:"float",count:18,size:13,speed:3,opacity:22,blur:0,colorMode:"dual"},
   bubbles:{style:"bubbles",dir:"up",count:16,size:18,speed:4,opacity:20,blur:0.5,colorMode:"dual"},
   fest:{style:"auto",dir:"down",count:18,size:15,speed:4,opacity:22,blur:0,colorMode:"dual"}
  };
  db.look.parCfg=Object.assign({customChars:"✦,★,•",color:"#60a5fa"},db.look.parCfg||{},map[p]||map.fest);
 }
 save();renderAppearance();particles();updateApLivePreview();
}
function pickFestCard(k){
 if(k==="auto"){
  db.look.autoFestMx=true;
  db.look.fest="none";
 }else{
  db.look.autoFestMx=false;
  db.look.fest=k||"none";
 }
 save();applyThemeVisuals();renderAppearance();
 toast(k==="none"?"Festividad desactivada":(k==="auto"?"Festividades automáticas de México activadas":"Festividad aplicada"));
}
function toggleFestColors(){
 db.look.festColors=!db.look.festColors;
 save();applyThemeVisuals();renderAppearance();
 toast(db.look.festColors?"Colores festivos activados":"Tus colores de marca se conservan");
}
function setFestScope(sc){
 db.look.festScope=(sc==="pub")?"pub":"both";
 save();applyThemeVisuals();renderAppearance();
 toast(db.look.festScope==="pub"?"Ambiente festivo solo en el Catálogo Público":"Ambiente festivo en App y Catálogo");
}
function previewCustomTheme(){
 var a=$("cPickA").value,a2=$("cPickA2").value;
 $("cPickALbl").textContent=a;$("cPickA2Lbl").textContent=a2;
 db.look.custom={a:a,a2:a2};
 db.look.theme="custom";
 db.look.styleName="Personalizado";
 applyThemeVisuals();save();renderAppearance();
}
function setColorMode(m){
 var next=(m==="dark")?"dark":"light";
 if(db.look.mode===next)return;
 db.look.mode=next;
 save();
 runSmoothThemeSwap(function(){
  applyThemeVisuals(true);
  renderAppearance();
 });
 toast(db.look.mode==="dark"?"Modo oscuro activado":"Modo claro activado");
}
function setSurfaceMode(s){
 db.look.surface=(VALID_SURFACES.indexOf(s)>=0)?s:"glass";
 save();applyThemeVisuals();renderAppearance();
 toast("Cuadros "+(SURFACE_LABELS[db.look.surface]||"Glass Blur")+" activados");
}
function setShadowMode(sh){
 db.look.shadow=(VALID_SHADOWS.indexOf(sh)>=0)?sh:"soft";
 save();applyThemeVisuals();renderAppearance();
 toast(SHADOW_LABELS[db.look.shadow]||"Sombra actualizada");
}
var PODIUM_PERK_OPTIONS=["10% de descuento","15% de descuento","Envío local gratis","Regalo sorpresa","Grabado extra gratis","Prioridad entrega rápida","Diseño personalizado gratis","Stickers de cortesía"];
function goPodiumSettings(){
 openPubPodiumModal();
}
function setSaleMode(mode){
 db.look.saleMode=(mode==="wholesale")?"wholesale":"retail";
 save();syncWholesaleUI();if(document.body.classList.contains("pub"))renderPublicAll();
}
function syncWholesaleUI(){
 var mode=(db.look.saleMode==="wholesale")?"wholesale":"retail";
 if(db.look.saleMode==="both"){mode="wholesale";db.look.saleMode="wholesale";}
 var tiers=(Array.isArray(db.look.bulkTiers)&&db.look.bulkTiers.length>=3)?db.look.bulkTiers:[{qty:5,pct:5},{qty:10,pct:10},{qty:25,pct:15}];
 var ps=document.querySelectorAll("#saleModePills [data-sm]");
 for(var i=0;i<ps.length;i++)ps[i].classList.toggle("on",ps[i].getAttribute("data-sm")===mode);
 if($("saleModeDesc"))$("saleModeDesc").textContent=mode==="retail"?"Menudeo puro: no se muestra ni activa ninguna promoción de mayoreo en el catálogo.":("Mayoreo activo: mínimo "+(db.look.whMinQty||6)+" piezas y descuentos por nivel.");
 if($("whMinQty"))$("whMinQty").value=db.look.whMinQty||6;
 if($("whMinWrap"))$("whMinWrap").style.display=mode==="wholesale"?"block":"none";
 if($("bulkTiersWrap"))$("bulkTiersWrap").style.display=mode==="wholesale"?"block":"none";
 if($("bk1Qty"))$("bk1Qty").value=tiers[0].qty;if($("bk1Pct"))$("bk1Pct").value=tiers[0].pct;
 if($("bk2Qty"))$("bk2Qty").value=tiers[1].qty;if($("bk2Pct"))$("bk2Pct").value=tiers[1].pct;
 if($("bk3Qty"))$("bk3Qty").value=tiers[2].qty;if($("bk3Pct"))$("bk3Pct").value=tiers[2].pct;
}
function saveWholesaleCfg(){
 db.look.whMinQty=Math.max(2,+$("whMinQty").value||6);
 db.look.bulkTiers=[
  {qty:Math.max(2,+$("bk1Qty").value||5),pct:Math.max(0,Math.min(60,+$("bk1Pct").value||0))},
  {qty:Math.max(2,+$("bk2Qty").value||10),pct:Math.max(0,Math.min(60,+$("bk2Pct").value||0))},
  {qty:Math.max(2,+$("bk3Qty").value||25),pct:Math.max(0,Math.min(60,+$("bk3Pct").value||0))}
 ];
 save();syncWholesaleUI();
}
function syncDarkBtn(){
 var isDark=effectiveColorMode()==="dark";
 var icoSun='<span class="nt-em" aria-hidden="true">☀️</span>';
 var icoMoon='<span class="nt-em" aria-hidden="true">🌙</span>';
 var dbBtn=$("darkBtn");
 if(dbBtn)dbBtn.innerHTML=(isDark?icoSun:icoMoon)+'<span>'+(isDark?"Claro":"Oscuro")+'</span>';
 if($("pubDarkBtn"))$("pubDarkBtn").innerHTML=isDark?icoSun:icoMoon;
}
function toggleDark(){
 if(document.body.classList.contains("pub")&&db.look.pubMode!=="same"){
  var nextPm=effectiveColorMode()==="dark"?"light":"dark";
  db.look.pubMode=nextPm;
  save();
  runSmoothThemeSwap(function(){
   applyThemeVisuals(true);
   renderAppearance();
  });
  return;
 }
 setColorMode(isDarkMode()?"light":"dark");
}
function setTheme(k){
 db.look.theme=k;save();
 runSmoothThemeSwap(function(){applyThemeVisuals();renderAppearance()});
 toast("Paleta aplicada");
}
function setBg(k){
 db.look.bg=k;save();
 runSmoothThemeSwap(function(){applyThemeVisuals(true);renderAppearance();updateApLivePreview()});
}
function setFest(k){pickFestCard(k)}
function togglePar(){applyParPreset(db.look.par?"off":"fest")}
function saveParCfg(){
 db.look.par=true;
 db.look.parPreset="custom";
 var pc={
  style:$("parStyle").value||"auto",
  customChars:$("parChars").value||"✦,★,•",
  dir:$("parDir").value||"down",
  count:Math.max(4,Math.min(60,+$("parCount").value||20)),
  size:Math.max(6,Math.min(36,+$("parSize").value||16)),
  speed:Math.max(1,Math.min(10,+$("parSpeed").value||5)),
  opacity:Math.max(5,Math.min(75,+$("parOp").value||22)),
  blur:Math.max(0,Math.min(8,+$("parBlur").value||0)),
  colorMode:$("parColorMode").value||"dual",
  color:$("parColor").value||"#77c8ba"
 };
 db.look.parCfg=pc;
 $("parCustomWrap").style.display=pc.style==="custom"?"block":"none";
 $("parColorWrap").style.display=pc.colorMode==="custom"?"block":"none";
 $("parColorLbl").textContent=pc.color;
 $("parCountVal").textContent=pc.count;
 $("parSizeVal").textContent=pc.size+" px";
 $("parSpeedVal").textContent=pc.speed<=3?"Lenta":(pc.speed<=7?"Media":"Rápida");
 $("parOpVal").textContent=pc.opacity+"%";
 $("parBlurVal").textContent=pc.blur+" px";
 save();particles();
}
function resetParCfg(){
 db.look.parCfg={style:"auto",customChars:"✦,★,•",dir:"down",count:20,size:16,speed:5,opacity:22,blur:0,colorMode:"dual",color:"#77c8ba"};
 save();renderAppearance();particles();toast("Partículas restauradas");
}
function toggleDep(){db.look.dep=!db.look.dep;save();renderAppearance();renderPublic()}
function particles(){
 var box=$("par");if(!box)return;
 box.innerHTML="";
 var src=activeVisualSource();
 if(!src.par)return;
 var pc=Object.assign({style:"auto",customChars:"✦,★,•",dir:"down",count:20,size:16,speed:5,opacity:22,blur:0,colorMode:"dual",color:"#77c8ba"},src.parCfg||{});
 var fSt=effectiveFestState();
 var fest=fSt.fest;
 var festMap={christmas:["❄","★","❅"],muertos:["✦","✺","✸"],halloween:["✦","✧","●"],
 valentine:["♥","✦","❥"],patrias:["★","✦","◆"],spring:["✿","❀","✾"]};
 var styleMap={
  stars:["✦","★","✧","·"],
  snow:["❄","❅","✻"],
  hearts:["♥","❥","♡"],
  petals:["✿","❀","✾"]
 };
 var chars=["✦","✧","·"];
 if(pc.style==="auto")chars=(fest&&fest!=="none"&&festMap[fest])?festMap[fest]:["✦","✧","·"];
 else if(pc.style==="custom"){
  var raw=String(pc.customChars||"✦").split(",").map(function(x){return x.trim()}).filter(Boolean);
  chars=raw.length?raw:["✦"];
 }else if(styleMap[pc.style])chars=styleMap[pc.style];

 var rainbow=["#6ee7b7","#93c5fd","#c4b5fd","#f9a8d4","#fcd34d","#fca5a5"];
 var baseDur=Math.max(4,24-(pc.speed*1.85));
 var op=Math.max(0.05,Math.min(0.85,pc.opacity/100));
 var isMobPar=(window.innerWidth<=768);
 var maxCnt=isMobPar?Math.min(10,pc.count):Math.min(28,pc.count);
 for(var i=0;i<maxCnt;i++){
  var s=document.createElement("span");
  s.className="pt"+(pc.dir==="up"?" pt-up":(pc.dir==="float"?" pt-float":""));
  if(pc.style==="dots")s.innerHTML='<i class="pt-dot"></i>';
  else if(pc.style==="bubbles")s.innerHTML='<i class="pt-bub"></i>';
  else s.textContent=chars[i%chars.length];
  s.style.left=(Math.random()*100)+"%";
  var sz=Math.max(5,pc.size*(0.6+Math.random()*0.8));
  s.style.fontSize=sz.toFixed(1)+"px";
  s.style.opacity=(op*(0.55+Math.random()*0.65)).toFixed(2);
  if(pc.blur>0&&!isMobPar)s.style.filter="blur("+(pc.blur*(0.5+Math.random()*0.8)).toFixed(1)+"px)";
  if(pc.colorMode==="dual")s.style.color=(i%2===0?"var(--a)":"var(--a2)");
  else if(pc.colorMode==="rainbow")s.style.color=rainbow[i%rainbow.length];
  else if(pc.colorMode==="custom")s.style.color=pc.color;
  else s.style.color="var(--a)";
  s.style.setProperty("--d",(Math.random()*160-80).toFixed(0)+"px");
  if(pc.dir==="float"){
   var y0=Math.round(Math.random()*92);
   var y1=Math.max(4,Math.min(96,y0+Math.round(Math.random()*36-18)));
   s.style.setProperty("--y0",y0+"vh");
   s.style.setProperty("--y1",y1+"vh");
  }
  var dur=baseDur*(0.72+Math.random()*0.65);
  s.style.animationDuration=dur.toFixed(2)+"s";
  s.style.animationDelay=(-Math.random()*dur).toFixed(2)+"s";
  box.appendChild(s);
 }
}

/* PERFIL Y RESEÑAS */
function approvedReviews(){return (db.reviews||[]).filter(function(r){return r.status==="Aprobada"})}
function reviewStats(){
 var app=approvedReviews();
 var avg=app.length?(app.reduce(function(a,r){return a+(+r.stars||5)},0)/app.length):5;
 var pend=(db.reviews||[]).filter(function(r){return r.status==="Pendiente"}).length;
 return {avg:avg.toFixed(1),count:app.length,pend:pend};
}
var _lastIconSrc="",_manifestBlobUrl="";
function buildRoundedLogoIcon(src,size,cb){
 var img=new Image();
 if(/^https?:\/\//i.test(src||""))img.crossOrigin="anonymous";
 img.onload=function(){
  try{
   var cv=document.createElement("canvas");cv.width=size;cv.height=size;
   var ctx=cv.getContext("2d"),r=Math.round(size*0.22);
   ctx.beginPath();
   ctx.moveTo(r,0);ctx.lineTo(size-r,0);ctx.quadraticCurveTo(size,0,size,r);
   ctx.lineTo(size,size-r);ctx.quadraticCurveTo(size,size,size-r,size);
   ctx.lineTo(r,size);ctx.quadraticCurveTo(0,size,0,size-r);
   ctx.lineTo(0,r);ctx.quadraticCurveTo(0,0,r,0);ctx.closePath();ctx.clip();
   var sc=Math.max(size/img.width,size/img.height);
   var w=img.width*sc,h=img.height*sc;
   ctx.drawImage(img,(size-w)/2,(size-h)/2,w,h);
   cb(cv.toDataURL("image/png"));
  }catch(e){cb(src)}
 };
 img.onerror=function(){cb(src)};
 img.src=src;
}
function syncAppIconWithLogo(){
 var av=(db&&db.settings&&db.settings.avatar)||"";
 if(!av){
  _lastIconSrc="";
  if($("appFavicon"))$("appFavicon").href="./icon-192.png?v=3";
  if($("appTouchIcon"))$("appTouchIcon").href="./icon-192.png?v=3";
  return;
 }
 if(av===_lastIconSrc)return;
 _lastIconSrc=av;
 buildRoundedLogoIcon(av,192,function(pngUrl){
  if($("appFavicon"))$("appFavicon").href=pngUrl;
  if($("appFaviconSvg"))$("appFaviconSvg").href=pngUrl;
  if($("appTouchIcon"))$("appTouchIcon").href=pngUrl;
 });
}
function downloadAppIconPng(){
 var av=(db&&db.settings&&db.settings.avatar)||"";
 if(!av)return toast("Primero sube tu logotipo / foto de perfil arriba");
 buildRoundedLogoIcon(av,192,function(pngUrl){
  var a=document.createElement("a");a.href=pngUrl;a.download="icon-192.png";a.click();
  toast("icon-192.png descargado · puedes reemplazarlo en tu carpeta si deseas ✓");
 });
}
function renderProfileAndRating(){
 var av=db.settings.avatar||"";
 var init=esc((db.settings.name||"N").slice(0,1).toUpperCase());
 var html=av?'<img src="'+av+'" alt="Perfil">':init;
 var ring='<svg class="pbr-av-ring" viewBox="0 0 54 54" aria-hidden="true"><circle cx="27" cy="27" r="24"/></svg>';
 if($("shAvatar"))$("shAvatar").innerHTML=html;
 if($("pubAvatar"))$("pubAvatar").innerHTML=html+ring;
 if($("setAvatarPrev"))$("setAvatarPrev").innerHTML=html;
 syncAppIconWithLogo();
 var st=reviewStats();
 var rHtml="★ "+st.avg+" <span>("+st.count+(st.count===1?" opinión":" opiniones")+")</span>";
 if($("pubRating")){
  $("pubRating").innerHTML=rHtml;
  $("pubRating").style.display=st.count>0?"":"none";
 }
 if($("revPendCount")){$("revPendCount").textContent=st.pend;$("revPendCount").style.display=st.pend>0?"grid":"none"}
 if($("revAvgBadge"))$("revAvgBadge").textContent="★ "+st.avg+" ("+st.count+")";
}
function uploadProfileImg(ev){
 var f=ev.target.files&&ev.target.files[0];if(!f)return;
 ev.target.value="";
 openImgCropper(f,{aspect:"1:1",lockAspect:true,maxOut:320,storageFolder:"brand",title:"Acomodar logotipo / foto"},function(data){
  db.settings.avatar=data;
  save();renderProfileAndRating();toast("Foto de perfil actualizada ✓");
 });
}
function removeProfileImg(){
 db.settings.avatar="";save();renderProfileAndRating();toast("Foto de perfil quitada");
}
function renderReviewsAdmin(){
 renderProfileAndRating();
 var tb=$("revRows");if(!tb)return;
 var list=db.reviews||[];
 tb.innerHTML=list.length?list.map(function(r){
  var cls=r.status==="Aprobada"?"ok":(r.status==="Oculta"?"bd":"wn");
  var st="★".repeat(Math.max(1,Math.min(5,+r.stars||5)));
  return '<tr><td class="mono">'+esc(r.date||"")+'</td><td><b>'+esc(r.name)+'</b></td>'+
  '<td style="color:#e0a21c;font-weight:800">'+st+'</td>'+
  '<td>'+esc(r.comment)+'</td>'+
  '<td><span class="bg '+cls+'">'+esc(r.status)+'</span></td>'+
  '<td style="text-align:right;white-space:nowrap">'+
  (r.status!=="Aprobada"?'<button class="p1 sm" onclick="setRevStatus(\''+r.id+'\',\'Aprobada\')">Aprobar</button> ':'')+
  (r.status!=="Oculta"?'<button class="gh sm" onclick="setRevStatus(\''+r.id+'\',\'Oculta\')">Ocultar</button>':'')+
  '<button class="gh sm" style="color:var(--b)" onclick="delReview(\''+r.id+'\')">×</button></td></tr>';
 }).join(""):'<tr><td colspan="6"><div class="emp">Aún no hay reseñas de clientes.</div></td></tr>';
}
function setRevStatus(id,st){
 for(var i=0;i<db.reviews.length;i++)if(db.reviews[i].id===id)db.reviews[i].status=st;
 save();renderReviewsAdmin();syncPubAdminAfterMutation();toast("Reseña "+st.toLowerCase());
}
function delReview(id){
 confirmAction("Eliminar reseña","¿Seguro que deseas eliminar esta reseña?","Eliminar",function(){
  db.reviews=db.reviews.filter(function(r){return r.id!==id});save();renderReviewsAdmin();syncPubAdminAfterMutation();toast("Reseña eliminada");
 });
}
function pickStar(n){
 rvStars=n;
 var bs=document.querySelectorAll("#starPicker .stbtn");
 for(var i=0;i<bs.length;i++)bs[i].classList.toggle("on",i<n);
}
function submitReview(){
 var name=($("rvName")?$("rvName").value:"").trim();
 var txt=($("rvText")?$("rvText").value:"").trim();
 if(!name)return toast("Escribe tu nombre");
 if(!txt)return toast("Escribe un comentario");
 var rvObj={id:uid(),date:new Date().toLocaleDateString("es-MX"),name:name,stars:rvStars,comment:txt,status:"Pendiente"};
 db.reviews.unshift(rvObj);
 save();renderProfileAndRating();
 if(typeof cloudSubmitInbox==="function")cloudSubmitInbox("review",rvObj);
 $("rvName").value="";$("rvText").value="";pickStar(5);
 toast("¡Gracias! Tu opinión aparecerá cuando sea aprobada");
}
function renderPublicPodium(){
 var wrap=$("pubPodiumWrap");if(!wrap)return;
 var top=podiumQualifiedClients();
 var show=db.look.showPodium!==false&&top.length>0;
 wrap.style.display=show?"block":"none";
 if(!show)return;
 var minO=podiumMinOrderVal();
 var perks=Array.isArray(db.look.podiumPerks)?db.look.podiumPerks:[];
 $("pubPodSeason").textContent=db.look.podiumSeason||"Temporada actual";
 if($("pubPodPerks"))$("pubPodPerks").innerHTML=perks.map(function(pk){return '<span>✦ '+esc(pk)+'</span>'}).join("");
 $("pubPodiumBenefit").textContent=db.look.podiumBenefit||(perks.length?"Beneficios exclusivos activos esta temporada para nuestro Top 3.":"Los clientes en nuestro Top 3 disfrutan de beneficios especiales cada temporada.");
 if($("pubPodRule"))$("pubPodRule").textContent=minO>0?("★ Para entrar al Top cuentan pedidos a partir de "+mx(minO)+" MXN (cada pedido válido suma 1)."): "";
 var order=[top[1],top[0],top[2]].filter(Boolean),max=top[0]?Math.max(1,top[0].spent):1;
 $("pubPodium").innerHTML=order.map(function(c){
  var rank=c===top[0]?1:(c===top[1]?2:3);
  var h=Math.round(44+(c.spent/max)*86);
  return '<div class="pi ready"><div class="md" style="transform:scale(1)">'+rank+'</div><div class="pnm">'+esc(c.name)+'</div>'+
  '<div class="pvl">'+c.orders+' pedido'+(c.orders===1?'':'s')+'</div><div class="pbk" style="height:'+h+'px"></div></div>';
 }).join("");
}
function renderPublicReviews(){
 var st=reviewStats(),app=approvedReviews();
 $("pubRevAvg").textContent="★ "+st.avg+" ("+st.count+")";
 $("pubRevSub").textContent=app.length?(app.length+" opiniones aprobadas de nuestros clientes"):"Sé el primero en compartir tu experiencia";
 $("pubRevList").innerHTML=app.length?app.map(function(r){
  return '<div class="rev-card"><div class="mt"><b>'+esc(r.name)+'</b><span style="color:#e0a21c;font-weight:800">'+"★".repeat(Math.max(1,Math.min(5,+r.stars||5)))+'</span></div>'+
  '<p style="margin:8px 0 6px;color:var(--m);font-size:12px;line-height:1.55">'+esc(r.comment)+'</p>'+
  '<div style="color:var(--f);font-size:10px">'+esc(r.date||"")+'</div></div>';
 }).join(""):'<div class="emp" style="grid-column:1/-1">Aún no hay comentarios publicados. ¡Déjanos el tuyo abajo!</div>';
}

/* CONFIGURACIÓN */
function updateWorkshopSummaries(){
 var s=db.settings,qd=getQuoteDefaults(),sv=db.services||seed.services,ma=getMaestro();
 var gp=(s.gasPrice!=null?s.gasPrice:24.5),kl=Math.max(1,s.kmPerL!=null?s.kmPerL:12);
 var fixHr=maestroFixedRateHr();
 if($("sGasKmLbl"))$("sGasKmLbl").textContent="$"+(gp/kl).toFixed(2)+"/km";
 if($("maFixedRatePill"))$("maFixedRatePill").textContent="Gastos fijos: $"+fixHr.toFixed(2)+"/hora ("+mx(ma.fixedMonthly||0)+" ÷ "+Math.max(1,+ma.prodHoursMonth||160)+" h)";
 if($("qFixedHint"))$("qFixedHint").textContent="$"+fixHr.toFixed(2)+"/hora × tiempo del trabajo";
 if($("wsGenSummary"))$("wsGenSummary").textContent="Máquinas, costos, SAT y terminal";
 if($("wsSvcSummary"))$("wsSvcSummary").textContent="Servicios, extras y contratos";
 renderServicesOverview();
}
function fillMaestroUI(){
 var ma=getMaestro();
 var setV=function(id,val){if($(id))$(id).value=val};
 setV("maWastePct",ma.wastePct!=null?ma.wastePct:5);
 setV("maPackCost",ma.packCost!=null?ma.packCost:0);
 setV("maUrgPct",ma.urgencyPct!=null?ma.urgencyPct:25);
 setV("maFixedMo",ma.fixedMonthly!=null?ma.fixedMonthly:0);
 setV("maProdHrs",ma.prodHoursMonth!=null?ma.prodHoursMonth:160);
 setV("maTaxRegime",ma.taxRegime||"none");
 setV("maTaxPct",ma.taxPct!=null?ma.taxPct:0);
 setV("maTermPct",ma.termPct!=null?ma.termPct:4.06);
 if($("swMaTaxDef"))$("swMaTaxDef").classList.toggle("on",!!ma.taxDefaultOn);
 if($("swMaTermDef"))$("swMaTermDef").classList.toggle("on",!!ma.termDefaultOn);
 updateWorkshopSummaries();
}
function saveMaestro(){
 var ma=getMaestro();
 if($("maWastePct"))ma.wastePct=Math.max(0,Math.min(100,+$("maWastePct").value||0));
 if($("maPackCost"))ma.packCost=Math.max(0,+$("maPackCost").value||0);
 if($("maUrgPct"))ma.urgencyPct=Math.max(0,Math.min(200,+$("maUrgPct").value||0));
 if($("maFixedMo"))ma.fixedMonthly=Math.max(0,+$("maFixedMo").value||0);
 if($("maProdHrs"))ma.prodHoursMonth=Math.max(1,+$("maProdHrs").value||160);
 if($("maTaxRegime"))ma.taxRegime=$("maTaxRegime").value||"none";
 if($("maTaxPct"))ma.taxPct=Math.max(0,Math.min(50,+$("maTaxPct").value||0));
 if($("maTermPct"))ma.termPct=Math.max(0,Math.min(30,+$("maTermPct").value||0));
 ma.laborHr=+$("sLabor").value||ma.laborHr||0;
 ma.kwh=+$("sKwh").value||ma.kwh||0;
 if($("scDefMar"))ma.defaultMargin=Math.min(89,Math.max(1,+$("scDefMar").value||42));
 db.maestro=ma;
 save();updateWorkshopSummaries();applyMaestroDefaultsToQuote(false);calc();
}
function onMaestroTaxRegimeChange(){
 var rg=$("maTaxRegime")?$("maTaxRegime").value:"none";
 var map={none:0,resico:2,iva:16,resico_iva:18};
 if(rg!=="custom"&&$("maTaxPct"))$("maTaxPct").value=map[rg]!=null?map[rg]:0;
 saveMaestro();
}
function toggleMaestroFlag(k){
 var ma=getMaestro();
 ma[k]=!ma[k];
 db.maestro=ma;
 if(k==="taxDefaultOn"&&$("swMaTaxDef"))$("swMaTaxDef").classList.toggle("on",!!ma[k]);
 if(k==="termDefaultOn"&&$("swMaTermDef"))$("swMaTermDef").classList.toggle("on",!!ma[k]);
 save();applyMaestroDefaultsToQuote(true);calc();
}
function pullFixedSumIntoMaestro(){
 var sum=(db.recurringExpenses||[]).reduce(function(a,r){return a+(+r.amount||0)},0);
 if($("maFixedMo"))$("maFixedMo").value=Math.round(sum*100)/100;
 saveMaestro();
 toast("Gastos fijos sumados: "+mx(sum)+"/mes ✓");
}
function applyMaestroDefaultsToQuote(forceFlags){
 var ma=getMaestro();
 if($("qPackCost")&&(forceFlags||!$("qPackCost").dataset.edited))$("qPackCost").value=ma.packCost||0;
 if($("qWastePct")&&(forceFlags||!$("qWastePct").dataset.edited))$("qWastePct").value=ma.wastePct||0;
 if($("qUrgPct")&&(forceFlags||!$("qUrgPct").dataset.edited))$("qUrgPct").value=ma.urgencyPct!=null?ma.urgencyPct:25;
 if($("qTaxPct")&&(forceFlags||!$("qTaxPct").dataset.edited))$("qTaxPct").value=ma.taxPct||0;
 if($("qTermPct")&&(forceFlags||!$("qTermPct").dataset.edited))$("qTermPct").value=ma.termPct!=null?ma.termPct:4.06;
 if(forceFlags){
  if($("qUseTax"))$("qUseTax").checked=!!ma.taxDefaultOn;
  if($("qUseTerm"))$("qUseTerm").checked=!!ma.termDefaultOn;
  if($("qUseUrg"))$("qUseUrg").checked=false;
  if($("qUseFixed"))$("qUseFixed").checked=true;
  if($("qDiscPct"))$("qDiscPct").value=0;
 }
}
function fillSettings(){
 var s=db.settings;
 $("sLabor").value=s.labor;$("sKwh").value=s.kwh;$("sDays").value=s.days;
 $("sGasPrice").value=s.gasPrice!=null?s.gasPrice:24.5;
 $("sKmPerL").value=s.kmPerL!=null?s.kmPerL:12;
 $("sName").value=s.name;$("sWa").value=s.wa;
 if($("sSocial"))$("sSocial").value=s.social||"";
 if($("sBank"))$("sBank").value=s.bank||"";
 if($("sClabe"))$("sClabe").value=s.clabe||"";
 if($("sHolder"))$("sHolder").value=s.holder||"";
 if($("sCatalogUrl"))$("sCatalogUrl").value=s.catalogUrl||"";
 syncSecurityUI();
 renderProfileAndRating();
 renderAppearance();
 syncWholesaleUI();
 fillQuoteDefaultsSettings();
 fillMaestroUI();
 renderMachineSettings();
 renderStorageMeter();
}
function fillQuoteDefaultsSettings(){
 var qd=getQuoteDefaults(),sv=db.services||seed.services;
 var setV=function(id,val){if($(id))$(id).value=val};
 setV("scDefMar",qd.mar);setV("scDefDep",qd.dep);
 setV("scMirBase",sv.mirrorBase!=null?sv.mirrorBase:450);
 setV("scMirVinyl",sv.mirrorVinyl!=null?sv.mirrorVinyl:140);
 setV("scMirLed",sv.mirrorLed!=null?sv.mirrorLed:160);
 updateWorkshopSummaries();
}
function saveQuoteDefaults(){
 var qd=getQuoteDefaults();
 if($("scDefMar"))qd.mar=Math.min(89,Math.max(1,+$("scDefMar").value||42));
 if($("scDefDep"))qd.dep=Math.min(100,Math.max(0,+$("scDefDep").value||0));
 db.settings.quoteDefaults=qd;
 if(!db.services)db.services=JSON.parse(JSON.stringify(seed.services));
 if($("scMirBase"))db.services.mirrorBase=Math.max(0,+$("scMirBase").value||0);
 if($("scMirVinyl"))db.services.mirrorVinyl=Math.max(0,+$("scMirVinyl").value||0);
 if($("scMirLed"))db.services.mirrorLed=Math.max(0,+$("scMirLed").value||0);
 save();updateWorkshopSummaries();applyQuoteCostDefaults(true);renderStep1Machines();renderStep1Products();calc();
}
function updateQuoteDefault(key,val){
 var qd=getQuoteDefaults();
 qd[key]=val;
 db.settings.quoteDefaults=qd;
 save();applyQuoteCostDefaults(true);updateWorkshopSummaries();calc();
 var epBadge=document.querySelector('[data-mac-ep-cost]');
 if(epBadge){
  var epC=((+qd.epPackPrice||0)/Math.max(1,+qd.epPackQty||1))+(+qd.epInk||0);
  epBadge.textContent="Costo real: $"+epC.toFixed(2)+"/hoja";
 }
 var vrBadge=document.querySelector('[data-mac-vr-cost]');
 if(vrBadge){
  var vrC=(+qd.vrCost||0)/Math.max(1,+qd.vrTotalCm||1);
  vrBadge.textContent="Costo real: $"+vrC.toFixed(2)+"/cm";
 }
 var tdBadge=document.querySelector('[data-mac-3d-cost]');
 if(tdBadge){
  tdBadge.textContent="Costo real: $"+((+qd.tdKgCost||0)/1000).toFixed(2)+"/g";
 }
}
function updateServiceDefault(key,val){
 if(!db.services)db.services=JSON.parse(JSON.stringify(seed.services));
 db.services[key]=Math.max(0,+val||0);
 if($("svDtfKm"))$("svDtfKm").value=db.services.dtfKm;
 if($("svDtfMin"))$("svDtfMin").value=db.services.dtfMin;
 save();fillDtfSelect();updateWorkshopSummaries();calc();
}
var openSetMacId=null;
/* CONTRATOS EDITABLES POR SERVICIO (v5.15) */
var editContractKey=null;
function defaultServiceContract(key,svcName){
 var isMir=(key==="mirror");
 return {
  title:isMir?"Contrato de Responsabilidad y Renta de Espejo":("Contrato de Servicio · "+(svcName||"Servicio")),
  replacementVal:isMir?2800:1000,
  guaranteeDep:isMir?500:0,
  cancelHours:72,
  clauses:isMir
   ? "1. RECEPCIÓN Y ESTADO DEL EQUIPO: El cliente declara recibir el espejo (1.85 m × 85 cm), marco y accesorios acordados completos, limpios y en óptimas condiciones físicas y de funcionamiento, comprometiéndose a devolverlos en el mismo estado.\n\n2. USO CORRECTO Y CUIDADOS OBLIGATORIOS: Queda estrictamente prohibido trasladar el equipo a un domicilio distinto sin autorización previa, exponerlo a lluvia, humedad excesiva o calor directo, apoyar peso sobre el marco, raspar el cristal o manipular el sistema de iluminación LED.\n\n3. RESPONSABILIDAD POR DAÑOS O PÉRDIDA: En caso de fractura del espejo, golpe estructural, daño al sistema LED, manchas permanentes o extravío parcial o total, el cliente se obliga a cubrir el costo de reparación o reposición equivalente a {{REPOSICION}} en un plazo máximo de 3 días hábiles.\n\n4. ANTICIPO, CANCELACIONES Y GARANTÍA: El anticipo aparta la fecha del evento y no es reembolsable en cancelaciones realizadas con menos de {{HORAS_CANCEL}} horas de anticipación. En caso de aplicar depósito en garantía ({{GARANTIA}}), este se devolverá íntegro al confirmar que el equipo regresó sin daños.\n\n5. ENTREGA Y RECOLECCIÓN: El cliente se compromete a respetar los horarios acordados de entrega y recolección. Retrasos imputables al cliente o falta de acceso podrán generar cargo adicional por día extra."
   : "1. OBJETO DEL SERVICIO: El emprendimiento se compromete a brindar el servicio acordado en la fecha y condiciones establecidas, entregando el material o equipo en óptimas condiciones.\n\n2. CUIDADO DEL MATERIAL: El cliente se responsabiliza del resguardo y buen uso de cualquier material o equipo entregado durante el servicio, evitando exposición a humedad, golpes o manipulación indebida.\n\n3. DAÑOS O REPOSICIÓN: En caso de daño, deterioro grave o extravío imputable al cliente o asistentes del evento, el cliente cubrirá la reparación o reposición hasta por {{REPOSICION}} en un plazo máximo de 3 días hábiles.\n\n4. ANTICIPO Y CANCELACIONES: El anticipo aparta la fecha acordada y no es reembolsable si se cancela con menos de {{HORAS_CANCEL}} horas de anticipación. Si aplica depósito en garantía ({{GARANTIA}}), será devuelto al finalizar sin daños."
 };
}
function getServiceContract(key,svcName){
 if(!db.services)db.services=JSON.parse(JSON.stringify(seed.services));
 if(!db.services.contracts||typeof db.services.contracts!=="object")db.services.contracts={};
 var def=defaultServiceContract(key,svcName);
 return Object.assign({},def,db.services.contracts[key]||{});
}
function openContractEditor(key,svcName){
 editContractKey=key||"mirror";
 var c=getServiceContract(editContractKey,svcName);
 if($("ctModalHdr"))$("ctModalHdr").textContent="Contrato · "+(svcName||(editContractKey==="mirror"?"Renta de Espejo":"Servicio"));
 if($("ctTitle"))$("ctTitle").value=c.title||"";
 if($("ctRepVal"))$("ctRepVal").value=c.replacementVal!=null?c.replacementVal:0;
 if($("ctGuarVal"))$("ctGuarVal").value=c.guaranteeDep!=null?c.guaranteeDep:0;
 if($("ctCancelHrs"))$("ctCancelHrs").value=c.cancelHours!=null?c.cancelHours:72;
 if($("ctClauses"))$("ctClauses").value=c.clauses||"";
 if($("contractModal"))$("contractModal").classList.add("on");
}
function closeContractModal(){editContractKey=null;if($("contractModal"))$("contractModal").classList.remove("on")}
function resetContractDraft(){
 var p=(editContractKey&&editContractKey!=="mirror")?(db.products||[]).filter(function(x){return x.id===editContractKey})[0]:null;
 var def=defaultServiceContract(editContractKey||"mirror",p?p.name:"");
 if($("ctTitle"))$("ctTitle").value=def.title;
 if($("ctRepVal"))$("ctRepVal").value=def.replacementVal;
 if($("ctGuarVal"))$("ctGuarVal").value=def.guaranteeDep;
 if($("ctCancelHrs"))$("ctCancelHrs").value=def.cancelHours;
 if($("ctClauses"))$("ctClauses").value=def.clauses;
 toast("Plantilla restaurada");
}
function saveContractEditor(){
 if(!editContractKey)return;
 if(!db.services)db.services=JSON.parse(JSON.stringify(seed.services));
 if(!db.services.contracts)db.services.contracts={};
 db.services.contracts[editContractKey]={
  title:($("ctTitle")?$("ctTitle").value:"").trim()||"Contrato de Servicio",
  replacementVal:Math.max(0,+($("ctRepVal")?$("ctRepVal").value:0)||0),
  guaranteeDep:Math.max(0,+($("ctGuarVal")?$("ctGuarVal").value:0)||0),
  cancelHours:Math.max(0,+($("ctCancelHrs")?$("ctCancelHrs").value:72)||0),
  clauses:($("ctClauses")?$("ctClauses").value:"").trim()
 };
 save();closeContractModal();renderServicesOverview();toast("Contrato guardado");
}
function printCurrentServiceContract(){
 var q=currentQuoteSnapshot();
 var key=(isMirrorMode()||selectedProdId==="mirror"||!selectedProdId||selectedProdId==="custom")?"mirror":selectedProdId;
 var c=getServiceContract(key,q.product);
 var repTxt=c.replacementVal>0?(mx(c.replacementVal)+" MXN"):"el valor comercial del material dañado";
 var guarTxt=c.guaranteeDep>0?(mx(c.guaranteeDep)+" MXN"):"$0 (sin depósito en garantía)";
 var hrsTxt=String(c.cancelHours!=null?c.cancelHours:72);
 var bodyTxt=String(c.clauses||"").replace(/\{\{REPOSICION\}\}/g,repTxt).replace(/\{\{GARANTIA\}\}/g,guarTxt).replace(/\{\{HORAS_CANCEL\}\}/g,hrsTxt);
 var extras=[];
 if(isMirrorMode()){
  if($("qMirVinyl")&&$("qMirVinyl").checked)extras.push("Personalizado con vinil");
  if($("qMirLed")&&$("qMirLed").checked)extras.push("Accesorio luz LED");
  extras.push(supplyMode==="provider"?"Entrega y recolección a domicilio":"Recogen y devuelven en domicilio");
 }else if(isSvcDynMode()){
  svcDynExtras.forEach(function(ex){if(ex.checked&&String(ex.name||"").trim())extras.push(ex.name.trim())});
 }
 var cliObj=(db.clients||[]).filter(function(x){return x.name===q.client})[0];
 var cliPhone=cliObj&&cliObj.phone?cliObj.phone:"______________________";
 var logoHtml=db.settings.avatar?'<img src="'+db.settings.avatar+'" style="width:48px;height:48px;border-radius:12px;object-fit:cover">':'<div style="width:44px;height:44px;border-radius:12px;background:#18191d;color:#fff;font-weight:800;font-size:18px;display:grid;place-items:center">'+esc((db.settings.name||"N").slice(0,1))+'</div>';
 var html='<div class="ct-doc">'+
  '<div class="ct-doc-hd">'+
   '<div style="display:flex;align-items:center;gap:12px">'+logoHtml+'<div><div style="font-size:17px;font-weight:800">'+esc(db.settings.name)+'</div><div style="font-size:11px;color:#555">'+(db.settings.wa?('WhatsApp: '+esc(db.settings.wa)):'')+(db.settings.social?(' · '+esc(db.settings.social)):'')+'</div></div></div>'+
   '<div style="text-align:right"><div style="font-size:10px;text-transform:uppercase;letter-spacing:.08em;color:#666;font-weight:700">Contrato de servicio</div><div style="font-size:13px;font-weight:800">Folio '+esc(q.folio)+'</div><div style="font-size:10.5px;color:#555">'+esc(q.date)+'</div></div>'+
  '</div>'+
  '<h2 style="margin:0 0 12px;font-size:15px;text-align:center;letter-spacing:-.01em">'+esc(c.title)+'</h2>'+
  '<div class="ct-doc-grid">'+
   '<div><b>Cliente:</b> '+esc(q.client||"________________________")+'</div>'+
   '<div><b>Teléfono:</b> '+esc(cliPhone)+'</div>'+
   '<div><b>Servicio:</b> '+esc(q.product)+(extras.length?(' ('+esc(extras.join(" · "))+')'):'')+'</div>'+
   '<div><b>Fecha evento / entrega:</b> '+esc(q.due||"Por confirmar")+'</div>'+
   '<div><b>Total del servicio:</b> '+mx(q.total)+'</div>'+
   '<div><b>Anticipo ('+q.depPct+'%):</b> '+mx(q.dep)+' · <b>Saldo:</b> '+mx(q.bal)+'</div>'+
   (c.guaranteeDep>0?'<div><b>Depósito en garantía (reembolsable):</b> '+mx(c.guaranteeDep)+'</div>':'<div><b>Depósito en garantía:</b> No aplica</div>')+
   (c.replacementVal>0?'<div><b>Valor de reposición por daño total:</b> '+mx(c.replacementVal)+'</div>':'<div><b>Reposición:</b> Según avalúo de daño</div>')+
  '</div>'+
  '<div class="ct-doc-cl">'+esc(bodyTxt)+'</div>'+
  '<div style="font-size:11px;color:#444;margin-bottom:8px">Leído el presente acuerdo y enteradas ambas partes de su alcance y responsabilidad sobre el cuidado del material, firman de conformidad:</div>'+
  '<div class="ct-doc-sigs">'+
   '<div class="ct-doc-sig"><b>Firma del Cliente</b><br>'+esc(q.client||"Nombre y firma")+'</div>'+
   '<div class="ct-doc-sig"><b>'+esc(db.settings.name)+'</b><br>Responsable de entrega</div>'+
  '</div></div>';
 $("printSheet").innerHTML=html;
 window.print();
}
function renderServicesOverview(){
 var box=$("svcOverviewList");if(!box)return;
 var list=(db.products||[]).filter(function(p){return (p.tech||"")==="service"});
 if(!list.length){
  box.innerHTML='<div class="emp" style="background:none;padding:18px 8px">Aún no tienes servicios dados de alta.<br>Usa el <b>✨ Asistente</b> arriba para crear tu Renta de Espejo, Renta de Letrero Neón o cualquier otro servicio con sus extras y contrato.</div>';
  return;
 }
 box.innerHTML=list.map(function(p){
  var ct=getServiceContract(p.id,p.name);
  var exN=Array.isArray(p.serviceExtras)?p.serviceExtras.length:0;
  var parts=[];
  if(+p.price>0)parts.push((p.mode==="from"?"Desde ":"")+mx(p.price));
  else parts.push("A cotizar");
  if(exN)parts.push(exN+" extra"+(exN===1?"":"s"));
  parts.push("Reposición "+mx(ct.replacementVal));
  if(ct.guaranteeDep>0)parts.push("Garantía "+mx(ct.guaranteeDep));
  return '<div class="svc-ov-row" style="cursor:pointer" onclick="closeEmpModal();openServiceWizard(\''+p.id+'\')">'+
   '<div><b>'+esc(p.name)+'</b><small>'+esc(parts.join(" · "))+'</small></div>'+
   '<div class="svc-ov-acts" onclick="event.stopPropagation()">'+
    '<button class="p2 sm" type="button" onclick="openContractEditor(\''+p.id+'\',\''+esc(p.name).replace(/'/g,"\\'")+'\')">Contrato</button>'+
    '<button class="gh sm" type="button" onclick="closeEmpModal();openServiceWizard(\''+p.id+'\')">Editar</button>'+
    '<button class="gh sm" type="button" style="color:var(--b)" onclick="delProduct(\''+p.id+'\')">×</button>'+
   '</div></div>';
 }).join("");
}
/* =========================================================================
   v5.51 ASISTENTE DE SERVICIOS + EXTRAS CONFIGURABLES + VISOR CONTRATO PÚBLICO
   ========================================================================= */
var svcWizEditId=null,svcWizImg="",svcWizExtras=[],pubContractSvcId=null;
var DEFAULT_SVC_EX_PRESETS=[
 {name:"Marco de luz LED",price:160},
 {name:"Frase en vinil",price:140},
 {name:"Letrero Neón",price:350},
 {name:"Letrero MDF forrado en vinil",price:280}
];
function getSvcExPresets(){
 var cl=ensureCustomLists();
 if(Array.isArray(cl.svcExPresets))return cl.svcExPresets;
 return DEFAULT_SVC_EX_PRESETS.slice();
}
function renderSvcExQuickPills(){
 var box=$("svcExQuickPills");if(!box)return;
 var list=getSvcExPresets();
 box.innerHTML=list.map(function(it){
  return '<button class="perk-pill" type="button" onclick="addSvcWizExtra(\''+esc(it.name).replace(/'/g,"\\'")+'\','+(+it.price||0)+')">+ '+esc(it.name)+'</button>';
 }).join("");
}
function openSvcExPresetModal(){
 if($("sepNewName"))$("sepNewName").value="";
 if($("sepNewPrice"))$("sepNewPrice").value="";
 renderSvcExPresetList();
 if($("svcExPresetModal"))$("svcExPresetModal").classList.add("on");
}
function closeSvcExPresetModal(){if($("svcExPresetModal"))$("svcExPresetModal").classList.remove("on")}
function ensureSvcExPresetsEditable(){
 var cl=ensureCustomLists();
 if(!Array.isArray(cl.svcExPresets))cl.svcExPresets=JSON.parse(JSON.stringify(DEFAULT_SVC_EX_PRESETS));
 return cl.svcExPresets;
}
function renderSvcExPresetList(){
 var box=$("svcExPresetList");if(!box)return;
 var list=getSvcExPresets();
 box.innerHTML=list.map(function(it,idx){
  return '<div class="sep-ed-row">'+
   '<input class="fd" value="'+esc(it.name)+'" onchange="updateSvcExPreset('+idx+',\'name\',this.value)">'+
   '<input class="fd mono" type="number" min="0" step="10" value="'+(+it.price||0)+'" onchange="updateSvcExPreset('+idx+',\'price\',+this.value||0)">'+
   '<button class="ic" type="button" style="width:32px;height:32px;color:var(--b)" onclick="delSvcExPreset('+idx+')">×</button>'+
  '</div>';
 }).join("")||'<div class="ss" style="text-align:center;padding:8px">Sin adicionales rápidos guardados.</div>';
}
function addSvcExPreset(){
 var nm=($("sepNewName")?$("sepNewName").value:"").trim();
 if(!nm)return toast("Escribe el nombre del adicional");
 var pr=Math.max(0,+($("sepNewPrice")?$("sepNewPrice").value:0)||0);
 var arr=ensureSvcExPresetsEditable();
 arr.push({name:nm,price:pr});
 if($("sepNewName"))$("sepNewName").value="";
 if($("sepNewPrice"))$("sepNewPrice").value="";
 save();renderSvcExPresetList();renderSvcExQuickPills();toast("Adicional rápido guardado ✓");
}
function updateSvcExPreset(idx,k,val){
 var arr=ensureSvcExPresetsEditable();
 if(!arr[idx])return;
 if(k==="name"&&!String(val||"").trim()){renderSvcExPresetList();return toast("El nombre no puede quedar vacío")}
 arr[idx][k]=k==="price"?Math.max(0,+val||0):String(val).trim();
 save();renderSvcExQuickPills();
}
function delSvcExPreset(idx){
 var arr=ensureSvcExPresetsEditable();
 arr.splice(idx,1);
 save();renderSvcExPresetList();renderSvcExQuickPills();toast("Adicional eliminado");
}
function resetSvcExPresets(){
 var cl=ensureCustomLists();
 delete cl.svcExPresets;
 save();renderSvcExPresetList();renderSvcExQuickPills();toast("Adicionales originales restaurados ✓");
}
function openServiceWizard(id){
 svcWizEditId=id||null;
 renderSvcExQuickPills();
 var p=id?(db.products||[]).filter(function(x){return x.id===id})[0]:null;
 if($("svcWizTitle"))$("svcWizTitle").textContent=p?"Editar servicio":"✨ Asistente de Servicio";
 if($("svcWizSub"))$("svcWizSub").textContent=p?"Modifica precios, frases, extras adicionales y contrato":"Crea y guarda tu servicio con extras editables y contrato";
 if($("svcWizContractBtn"))$("svcWizContractBtn").style.display=p?"inline-flex":"none";
 svcWizImg=p?(p.img||""):"";
 if($("svcWizImgPrev"))$("svcWizImgPrev").innerHTML=svcWizImg?('<img src="'+svcWizImg+'" style="max-height:92px;border-radius:10px;object-fit:cover">'):"+ Agregar foto del servicio (opcional)";
 if($("svcWizImgDel"))$("svcWizImgDel").style.display=svcWizImg?"inline-flex":"none";
 if($("swName"))$("swName").value=p?(p.name||""):"";
 if($("swDesc"))$("swDesc").value=p?(p.desc||""):"";
 if($("swMode"))$("swMode").value=p?(p.mode||"from"):"from";
 if($("swPrice"))$("swPrice").value=p?(p.price!=null?p.price:""):"";
 if($("swDep"))$("swDep").value=p?(p.dep!=null?p.dep:50):50;
 if($("swUnit"))$("swUnit").value=p?(p.serviceUnit||"Por evento"):"Por evento";
 if($("swVars"))$("swVars").value=p?(p.var||""):"";
 if($("swShowContract"))$("swShowContract").classList.toggle("on",p?(p.showContract!==false):true);
 if($("swVis"))$("swVis").classList.toggle("on",p?(p.vis!==false):true);
 svcWizExtras=p&&Array.isArray(p.serviceExtras)?JSON.parse(JSON.stringify(p.serviceExtras)):[];
 renderSvcWizExtras();
 if($("svcWizModal"))$("svcWizModal").classList.add("on");
}
function closeServiceWizard(){
 svcWizEditId=null;
 if($("svcWizModal"))$("svcWizModal").classList.remove("on");
}
function applySvcWizardTemplate(tpl){
 if(tpl==="mirror"){
  if($("swName"))$("swName").value="Renta de Espejo";
  if($("swDesc"))$("swDesc").value="Espejo decorativo de 1.85 m × 85 cm ideal para bodas, XV años, graduaciones y eventos especiales.";
  if($("swMode"))$("swMode").value="from";
  if($("swPrice"))$("swPrice").value=450;
  if($("swDep"))$("swDep").value=50;
  if($("swUnit"))$("swUnit").value="Por evento";
  if($("swVars"))$("swVars").value="";
  svcWizExtras=[
   {id:uid(),name:"Marco de luz LED",price:160},
   {id:uid(),name:"Frase personalizada en vinil",price:140},
   {id:uid(),name:"Letrero Neón",price:350},
   {id:uid(),name:"Letrero MDF forrado en vinil",price:280}
  ];
  if($("swShowContract"))$("swShowContract").classList.add("on");
  renderSvcWizExtras();
  toast("Plantilla Renta de Espejo cargada · ajusta tus precios y guarda ✓");
 }else if(tpl==="neon"){
  if($("swName"))$("swName").value="Renta de Letrero Neón";
  if($("swDesc"))$("swDesc").value="Letreros LED neón luminosos con diferentes frases para darle un toque único a tu evento.";
  if($("swMode"))$("swMode").value="from";
  if($("swPrice"))$("swPrice").value=350;
  if($("swDep"))$("swDep").value=50;
  if($("swUnit"))$("swUnit").value="Por evento";
  if($("swVars"))$("swVars").value="Better Together, Mis XV, Feliz Cumpleaños, Recién Casados, Oh Baby";
  svcWizExtras=[
   {id:uid(),name:"Base / atril para letrero",price:100},
   {id:uid(),name:"Marco de luz LED",price:160},
   {id:uid(),name:"Letrero MDF forrado en vinil",price:280},
   {id:uid(),name:"Entrega y recolección a domicilio",price:150}
  ];
  if($("swShowContract"))$("swShowContract").classList.add("on");
  renderSvcWizExtras();
  toast("Plantilla Letrero Neón cargada · edita las frases y precios ✓");
 }else{
  if($("swName"))$("swName").value="";
  if($("swDesc"))$("swDesc").value="";
  if($("swMode"))$("swMode").value="from";
  if($("swPrice"))$("swPrice").value="";
  if($("swDep"))$("swDep").value=50;
  if($("swUnit"))$("swUnit").value="Por evento";
  if($("swVars"))$("swVars").value="";
  svcWizExtras=[];
  renderSvcWizExtras();
 }
}
function renderSvcWizExtras(){
 var box=$("svcWizExtrasList");if(!box)return;
 if(!svcWizExtras.length){
  box.innerHTML='<div class="ss" style="text-align:center;padding:8px 4px">Sin adicionales todavía · toca una sugerencia arriba o agrega uno personalizado.</div>';
  return;
 }
 box.innerHTML=svcWizExtras.map(function(ex,idx){
  return '<div class="svc-ex-row">'+
   '<input class="fd" value="'+esc(ex.name||"")+'" oninput="updateSvcWizExtra('+idx+',\'name\',this.value)">'+
   '<input class="fd mono" type="number" min="0" step="10" value="'+(ex.price!=null?ex.price:0)+'" oninput="updateSvcWizExtra('+idx+',\'price\',+this.value||0)">'+
   '<button class="svc-ex-del" type="button" title="Quitar adicional" onclick="delSvcWizExtra('+idx+')">×</button>'+
  '</div>';
 }).join("");
}
function addSvcWizExtra(name,price){
 if(name&&svcWizExtras.some(function(x){return String(x.name||"").toLowerCase()===String(name).toLowerCase()})){
  return toast("Ese adicional ya está en la lista");
 }
 svcWizExtras.push({id:uid(),name:name||"",price:Math.max(0,+price||0)});
 renderSvcWizExtras();
}
function updateSvcWizExtra(idx,field,val){
 if(!svcWizExtras[idx])return;
 svcWizExtras[idx][field]=field==="price"?Math.max(0,+val||0):val;
}
function delSvcWizExtra(idx){
 svcWizExtras.splice(idx,1);
 renderSvcWizExtras();
}
function uploadSvcWizImg(ev){
 var f=ev.target.files&&ev.target.files[0];if(!f)return;
 ev.target.value="";
 openImgCropper(f,{aspect:"4:5",storageFolder:"services",title:"Acomodar foto del servicio"},function(data){
  svcWizImg=data;
  if($("svcWizImgPrev"))$("svcWizImgPrev").innerHTML='<img src="'+data+'" style="max-height:92px;border-radius:10px;object-fit:cover">';
  if($("svcWizImgDel"))$("svcWizImgDel").style.display="inline-flex";
 });
}
function removeSvcWizImg(){
 svcWizImg="";
 if($("svcWizImgPrev"))$("svcWizImgPrev").textContent="+ Agregar foto del servicio (opcional)";
 if($("svcWizImgDel"))$("svcWizImgDel").style.display="none";
}
function openSvcWizContract(){
 if(!svcWizEditId)return toast("Guarda primero el servicio para editar su contrato");
 var nm=($("swName")?$("swName").value.trim():"")||"Servicio";
 openContractEditor(svcWizEditId,nm);
}
function saveServiceWizard(){
 var name=($("swName")?$("swName").value.trim():"");
 if(!name)return toast("Escribe el nombre del servicio");
 var cleanExtras=svcWizExtras.filter(function(ex){return String(ex.name||"").trim()}).map(function(ex){
  return {id:ex.id||uid(),name:String(ex.name).trim(),price:Math.max(0,+ex.price||0)};
 });
 var existing=svcWizEditId?(db.products||[]).filter(function(x){return x.id===svcWizEditId})[0]:null;
 var imgs=svcWizImg?[svcWizImg]:(existing&&Array.isArray(existing.imgs)?existing.imgs:[]);
 var obj={
  id:svcWizEditId||uid(),
  name:name,cat:"",tech:"service",invId:"",isService:true,
  desc:$("swDesc")?$("swDesc").value.trim():"",
  mode:$("swMode")?$("swMode").value:"from",
  price:Math.max(0,+($("swPrice")?$("swPrice").value:0)||0),
  oldPrice:existing?(+existing.oldPrice||0):0,
  days:existing?(+existing.days||1):1,
  dep:Math.max(0,Math.min(100,+($("swDep")?$("swDep").value:50)||50)),
  serviceUnit:($("swUnit")?$("swUnit").value.trim():"")||"Por evento",
  var:$("swVars")?$("swVars").value.trim():"",
  serviceExtras:cleanExtras,
  showContract:$("swShowContract")?$("swShowContract").classList.contains("on"):true,
  badges:existing&&Array.isArray(existing.badges)?existing.badges.slice():[],
  feat:existing?!!existing.feat:false,
  vis:$("swVis")?$("swVis").classList.contains("on"):true,
  imgs:imgs,img:imgs[0]||""
 };
 if(svcWizEditId){
  for(var i=0;i<db.products.length;i++)if(db.products[i].id===svcWizEditId)db.products[i]=obj;
 }else{
  db.products.push(obj);
 }
 save();closeServiceWizard();syncAllCatalogConsumers();
 toast("Servicio guardado ✓");
}
function formatServiceContractData(svc){
 var c=getServiceContract(svc.id,svc.name);
 var repTxt=c.replacementVal>0?(mx(c.replacementVal)+" MXN"):"el valor comercial del material dañado";
 var guarTxt=c.guaranteeDep>0?(mx(c.guaranteeDep)+" MXN"):"$0 (sin depósito en garantía)";
 var hrsTxt=String(c.cancelHours!=null?c.cancelHours:72);
 var bodyTxt=String(c.clauses||"").replace(/\{\{REPOSICION\}\}/g,repTxt).replace(/\{\{GARANTIA\}\}/g,guarTxt).replace(/\{\{HORAS_CANCEL\}\}/g,hrsTxt);
 return {c:c,repTxt:repTxt,guarTxt:guarTxt,hrsTxt:hrsTxt,bodyTxt:bodyTxt};
}
function openPubContractView(id){
 var p=findCatalogProductById(id);if(!p)return;
 pubContractSvcId=p.id;
 var f=formatServiceContractData(p);
 if($("pcvTitle"))$("pcvTitle").textContent=f.c.title||("Contrato · "+p.name);
 if($("pcvSub"))$("pcvSub").textContent=p.name+" · "+(db.settings.name||"Nothink");
 if($("pcvMeta"))$("pcvMeta").innerHTML=
  '<div><span>Valor de reposición</span><b>'+esc(f.repTxt)+'</b></div>'+
  '<div><span>Depósito en garantía</span><b>'+esc(f.guarTxt)+'</b></div>'+
  '<div><span>Cancelación / cambio</span><b>'+esc(f.hrsTxt)+' h de anticipación</b></div>'+
  '<div><span>Anticipo requerido</span><b>'+(p.dep!=null?p.dep:50)+'% del total</b></div>';
 if($("pcvBody"))$("pcvBody").textContent=f.bodyTxt;
 if($("pubContractViewModal"))$("pubContractViewModal").classList.add("on");
}
function closePubContractView(){
 if($("pubContractViewModal"))$("pubContractViewModal").classList.remove("on");
}
function downloadPubServiceContract(){
 var p=findCatalogProductById(pubContractSvcId);if(!p)return;
 var f=formatServiceContractData(p);
 var cliName=($("dName")?$("dName").value.trim():"")||"________________________";
 var cliPhone=($("dPhone")?$("dPhone").value.trim():"")||"______________________";
 var opt=($("dVar")?$("dVar").value.trim():"");
 var selEx=getSelectedDetailExtras(p);
 var exNames=selEx.map(function(e){return e.name+" (+"+mx(e.price)+")"});
 var tot=detailServiceFinalTotal(p);
 var depAmt=Math.round(tot*((p.dep!=null?p.dep:50)/100));
 var logoHtml=db.settings.avatar?'<img src="'+db.settings.avatar+'" style="width:48px;height:48px;border-radius:12px;object-fit:cover">':'<div style="width:44px;height:44px;border-radius:12px;background:#18191d;color:#fff;font-weight:800;font-size:18px;display:grid;place-items:center">'+esc((db.settings.name||"N").slice(0,1))+'</div>';
 var html='<div class="ct-doc">'+
  '<div class="ct-doc-hd">'+
   '<div style="display:flex;align-items:center;gap:12px">'+logoHtml+'<div><div style="font-size:17px;font-weight:800">'+esc(db.settings.name||"Nothink")+'</div><div style="font-size:11px;color:#555">'+(db.settings.wa?('WhatsApp: '+esc(db.settings.wa)):'')+(db.settings.social?(' · '+esc(db.settings.social)):'')+'</div></div></div>'+
   '<div style="text-align:right"><div style="font-size:10px;text-transform:uppercase;letter-spacing:.08em;color:#666;font-weight:700">Contrato de servicio</div><div style="font-size:11px;color:#555">'+new Date().toLocaleDateString("es-MX")+'</div></div>'+
  '</div>'+
  '<h2 style="margin:0 0 12px;font-size:15px;text-align:center">'+esc(f.c.title||("Contrato · "+p.name))+'</h2>'+
  '<div class="ct-doc-grid">'+
   '<div><b>Cliente:</b> '+esc(cliName)+'</div>'+
   '<div><b>Teléfono:</b> '+esc(cliPhone)+'</div>'+
   '<div><b>Servicio:</b> '+esc(p.name)+(opt?(' · '+esc(opt)):'')+'</div>'+
   (exNames.length?'<div><b>Adicionales:</b> '+esc(exNames.join(", "))+'</div>':'<div><b>Modalidad:</b> '+esc(p.serviceUnit||"Por evento")+'</div>')+
   (tot>0?'<div><b>Total estimado:</b> '+mx(tot)+'</div><div><b>Anticipo ('+(p.dep!=null?p.dep:50)+'%):</b> '+mx(depAmt)+'</div>':'<div><b>Precio:</b> A cotizar</div><div><b>Anticipo:</b> '+(p.dep!=null?p.dep:50)+'%</div>')+
   '<div><b>Depósito en garantía:</b> '+esc(f.guarTxt)+'</div>'+
   '<div><b>Valor de reposición:</b> '+esc(f.repTxt)+'</div>'+
  '</div>'+
  '<div class="ct-doc-cl">'+esc(f.bodyTxt)+'</div>'+
  '<div style="font-size:11px;color:#444;margin-bottom:8px">Leído el presente acuerdo y enteradas ambas partes de su alcance y responsabilidad sobre el cuidado del material, firman de conformidad:</div>'+
  '<div class="ct-doc-sigs">'+
   '<div class="ct-doc-sig"><b>Firma del Cliente</b><br>'+esc(cliName)+'</div>'+
   '<div class="ct-doc-sig"><b>'+esc(db.settings.name||"Nothink")+'</b><br>Responsable de entrega</div>'+
  '</div></div>';
 $("printSheet").innerHTML=html;
 window.print();
}
function setTab(k,btn){
 if(k==="machines"||k==="rates"||k==="costs"||k==="brand")k="workshop";
 var btns=document.querySelectorAll("#setStrip [data-set]");
 for(var i=0;i<btns.length;i++)btns[i].classList.toggle("on",btns[i].getAttribute("data-set")===k);
 var panels=document.querySelectorAll("#v-settings .set-panel");
 for(var j=0;j<panels.length;j++){
  var on=panels[j].id==="set-"+k;
  panels[j].classList.remove("on");
  if(on){void panels[j].offsetWidth;panels[j].classList.add("on")}
 }
 if(k==="theme")renderAppearance();
 if(k==="workshop"){
  fillQuoteDefaultsSettings();renderMachineSettings();renderServicesOverview();
  var lastTs=(db.settings&&db.settings.fxLastTs)||0;
  if(Date.now()-lastTs>12*3600*1000)fetchAutoFxRates(true);
 }
}
function toggleSetMac(id){
 openSetMacId=(openSetMacId===id)?null:id;
 renderMachineSettings();
}
function renderStationCostsHtml(ct){
 var qd=getQuoteDefaults(),sv=db.services||seed.services;
 if(ct==="vinyl"){
  var epC=((+qd.epPackPrice||0)/Math.max(1,+qd.epPackQty||1))+(+qd.epInk||0);
  var vrC=(+qd.vrCost||0)/Math.max(1,+qd.vrTotalCm||1);
  var epTypes=["Vinil imprimible brillante","Vinil imprimible mate","Papel fotográfico adhesivo","Vinil transparente","Holográfico adhesivo","Kraft adhesivo"];
  var epSizes=["Carta (21.5 × 28 cm)","Tabloide (28 × 43 cm)","A4 (21 × 29.7 cm)","A3 (29.7 × 42 cm)","Personalizada"];
  return '<div class="mac-sub-blk">'+
   '<div class="mac-sub-t"><span>Impresora EPSON (combinada con Cricut o corte a pulso)</span><span class="mono" data-mac-ep-cost>Costo hoja: $'+epC.toFixed(2)+'</span></div>'+
   '<div class="fg two" style="gap:14px 22px">'+
   '<div><label class="lb">Tipo de hoja habitual</label><select class="fd" onchange="updateQuoteDefault(\'epType\',this.value)">'+epTypes.map(function(o){return '<option'+(qd.epType===o?' selected':'')+'>'+o+'</option>'}).join("")+'</select></div>'+
   '<div><label class="lb">Medida habitual</label><select class="fd" onchange="updateQuoteDefault(\'epSize\',this.value)">'+epSizes.map(function(o){return '<option'+(qd.epSize===o?' selected':'')+'>'+o+'</option>'}).join("")+'</select></div>'+
   '<div><label class="lb">Precio paquete ($)</label><input class="fd" type="number" step="0.5" min="0" value="'+qd.epPackPrice+'" oninput="updateQuoteDefault(\'epPackPrice\',+this.value||0)"></div>'+
   '<div><label class="lb">Hojas por paquete</label><input class="fd" type="number" min="1" value="'+qd.epPackQty+'" oninput="updateQuoteDefault(\'epPackQty\',Math.max(1,+this.value||1))"></div>'+
   '<div style="grid-column:1/-1"><label class="lb">Tinta y laminado por hoja ($)</label><div class="qrow"><input class="fd" type="number" step="0.5" min="0" value="'+qd.epInk+'" oninput="updateQuoteDefault(\'epInk\',+this.value||0)"><button class="alnk" type="button" onclick="openConsAssist(\'qd:epInk\')">Asistente</button></div></div>'+
   '<div><label class="lb">Tiempo impresión EPSON (min/hoja)</label><input class="fd mono" type="number" step="0.5" min="0" value="'+(qd.epPrintMin!=null?qd.epPrintMin:2.5)+'" oninput="updateQuoteDefault(\'epPrintMin\',+this.value||0)"></div>'+
   '<div><label class="lb">Tarifa impresora EPSON ($/min)</label><input class="fd mono" type="number" step="0.1" min="0" value="'+(qd.epRateMin!=null?qd.epRateMin:0.8)+'" oninput="updateQuoteDefault(\'epRateMin\',+this.value||0)"></div>'+
   '<div><label class="lb">Desgaste EPSON ($/h)</label><input class="fd mono" type="number" step="0.5" min="0" value="'+(qd.epWearHr!=null?qd.epWearHr:6)+'" oninput="updateQuoteDefault(\'epWearHr\',+this.value||0)"></div>'+
   '<div><label class="lb">Consumo EPSON (kW)</label><input class="fd mono" type="number" step="0.01" min="0" value="'+(qd.epKw!=null?qd.epKw:0.02)+'" oninput="updateQuoteDefault(\'epKw\',+this.value||0)"></div>'+
   '</div></div>'+
   '<div class="mac-sub-blk">'+
   '<div class="mac-sub-t"><span>Vinil de corte (valores base)</span><span class="mono" data-mac-vr-cost>Costo real: $'+vrC.toFixed(2)+'/cm</span></div>'+
   '<div class="fg two" style="gap:14px 22px">'+
   '<div><label class="lb">Costo del rollo ($)</label><input class="fd" type="number" step="1" min="0" value="'+qd.vrCost+'" oninput="updateQuoteDefault(\'vrCost\',+this.value||0)"></div>'+
   '<div><label class="lb">Largo del rollo (cm · 300 = 3m)</label><input class="fd" type="number" min="1" value="'+qd.vrTotalCm+'" oninput="updateQuoteDefault(\'vrTotalCm\',Math.max(1,+this.value||1))"></div>'+
   '<div style="grid-column:1/-1"><label class="lb">Transfer / extras ($)</label><div class="qrow"><input class="fd" type="number" step="0.5" min="0" value="'+qd.vrExtra+'" oninput="updateQuoteDefault(\'vrExtra\',+this.value||0)"><button class="alnk" type="button" onclick="openConsAssist(\'qd:vrExtra\')">Asistente</button></div></div>'+
   '</div></div>'+
   '<div class="mac-sub-blk">'+
   '<div class="mac-sub-t"><span>Impresión DTF (proveedor)</span><button class="alnk" type="button" onclick="openDtfDrawer()">Editar formatos DTF</button></div>'+
   '<div class="fg two" style="gap:14px 22px">'+
   '<div><label class="lb">Distancia proveedor (km)</label><input class="fd" type="number" step="1" min="0" value="'+(sv.dtfKm!=null?sv.dtfKm:16)+'" oninput="updateServiceDefault(\'dtfKm\',+this.value||0)"></div>'+
   '<div><label class="lb">Tiempo compra / traslado (min)</label><input class="fd" type="number" step="5" min="0" value="'+(sv.dtfMin!=null?sv.dtfMin:40)+'" oninput="updateServiceDefault(\'dtfMin\',+this.value||0)"></div>'+
   '</div></div>';
 }
 if(ct==="3d"){
  return '<div class="mac-sub-blk">'+
   '<div class="mac-sub-t"><span>Filamento y merma (valores base)</span><span class="mono" data-mac-3d-cost>Costo real: $'+((+qd.tdKgCost||0)/1000).toFixed(2)+'/g</span></div>'+
   '<div class="fg two" style="gap:14px 22px">'+
   '<div><label class="lb">Costo estándar por kilo ($/kg)</label><input class="fd" type="number" step="1" min="0" value="'+qd.tdKgCost+'" oninput="updateQuoteDefault(\'tdKgCost\',+this.value||0)"></div>'+
   '<div><label class="lb">Purga / merma habitual (g)</label><input class="fd" type="number" step="0.5" min="0" value="'+qd.tdWaste+'" oninput="updateQuoteDefault(\'tdWaste\',+this.value||0)"></div>'+
   '<div style="grid-column:1/-1"><label class="lb">Consumibles extra por pieza ($)</label><div class="qrow"><input class="fd" type="number" step="0.5" min="0" value="'+qd.tdExtra+'" oninput="updateQuoteDefault(\'tdExtra\',+this.value||0)"><button class="alnk" type="button" onclick="openConsAssist(\'qd:tdExtra\')">Asistente</button></div></div>'+
   '</div></div>';
 }
 return '<div class="mac-sub-blk">'+
  '<div class="mac-sub-t"><span>Valores base por pieza</span></div>'+
  '<div class="fg two" style="gap:14px 22px">'+
  '<div><label class="lb">Tiempo máquina base (min c/u)</label><input class="fd" type="number" step="0.5" min="0" value="'+qd.min+'" oninput="updateQuoteDefault(\'min\',+this.value||0)"></div>'+
  '<div><label class="lb">Mano de obra base (min c/u)</label><input class="fd" type="number" step="0.5" min="0" value="'+qd.lab+'" oninput="updateQuoteDefault(\'lab\',+this.value||0)"></div>'+
  '<div style="grid-column:1/-1"><label class="lb">Consumibles extra ($ c/u)</label><div class="qrow"><input class="fd" type="number" step="0.5" min="0" value="'+qd.con+'" oninput="updateQuoteDefault(\'con\',+this.value||0)"><button class="alnk" type="button" onclick="openConsAssist(\'qd:con\')">Asistente</button></div></div>'+
  '</div></div>';
}
var EMP_META={
 machines:{t:"Máquinas y costos",s:"Costos compartidos, tarifas por máquina, consumo eléctrico e insumos"},
 services:{t:"Servicios",s:"Servicios disponibles, tarifas base y contratos de responsabilidad"},
 rules:{t:"Reglas de venta",s:"Modalidad Menudeo o Mayoreo y descuentos por volumen"},
 profile:{t:"Perfil y contacto",s:"Logotipo, nombre público, WhatsApp, redes y enlace del catálogo"},
 ticket:{t:"Envío cotización",s:"Datos de transferencia (CLABE) para anticipo y código QR"},
 currency:{t:"Divisa",s:"Moneda independiente de tu app y catálogo con tipo de cambio automático"},
 security:{t:"Seguridad / Acceso",s:"Contraseña fuerte o PIN largo para proteger tu panel y el Modo Admin"}
};
function openEmpModal(key){
 var meta=EMP_META[key]||EMP_META.machines;
 var secs=document.querySelectorAll("#empModal .emp-sec");
 for(var i=0;i<secs.length;i++)secs[i].style.display="none";
 var target=$("empSec-"+key);
 if(target)target.style.display="block";
 if($("empModalTitle"))$("empModalTitle").textContent=meta.t;
 if($("empModalSub"))$("empModalSub").textContent=meta.s;
 if(key==="machines"){fillQuoteDefaultsSettings();renderMachineSettings()}
 else if(key==="services"){fillQuoteDefaultsSettings();renderServicesOverview()}
 else if(key==="rules"){syncWholesaleUI()}
 else if(key==="profile"){renderProfileAndRating()}
 else if(key==="ticket"){syncSecurityUI()}
 else if(key==="currency"){syncCurrencyUI()}
 else if(key==="security"){syncSecurityUI();syncCloudUI()}
 var m=$("empModal");
 if(m){
  m.classList.add("on");
  var box=m.querySelector(".emp-modal-box");
  if(box)box.scrollTop=0;
 }
}
function closeEmpModal(){
 if($("empModal"))$("empModal").classList.remove("on");
 if(typeof renderTelemetryMeta==="function")renderTelemetryMeta(false);
}
function renderMachineSettings(){
 var el=$("machineSettings");if(!el)return;
 var list=db.machines||[];
 if($("empMacCountBadge"))$("empMacCountBadge").textContent=list.length;
 if(!list.length){
  el.innerHTML='<div class="emp" style="background:none">No tienes máquinas configuradas. Toca "+ Agregar".</div>';
  syncTechCards();return;
 }
 el.innerHTML=list.map(function(m,idx){
  var isOpen=openSetMacId===m.id;
  var isActive=m.active!==false;
  var rate=(m.rateMin!=null?m.rateMin:1.5),dep=machineDepHr(m);
  var pCls=stationPastelClass(m);
  var head='<div class="mac-card-wrap'+(isOpen?' on':'')+(isActive?'':' is-off')+'">'+
   '<div class="mac-card-head-row">'+
    '<button class="mac-card-btn" type="button" onclick="toggleSetMac(\''+m.id+'\')">'+
     '<div class="mac-card-top">'+
      '<div class="mac-card-id">'+
       '<span class="mac-card-ico '+pCls+'" style="background:var(--p-bg);color:var(--p-acc);border:1px solid var(--p-bd)">'+machineIconSvg(m.icon)+'</span>'+
       '<div class="mac-card-nm"><b data-smn="'+m.id+'">'+esc(m.name)+'</b><small>'+(isActive?'Activa':'Inactiva')+' · '+stationTagLabel(m)+'</small></div>'+
      '</div>'+
      '<div class="mac-card-r">'+
       '<span class="mac-card-hrs mono" data-smh="'+m.id+'">'+Number(m.used||0).toFixed(1)+' / '+m.service+' h</span>'+
      '</div>'+
     '</div>'+
    '</button>'+
    '<button class="sw sm'+(isActive?' on':'')+'" type="button" title="'+(isActive?'Desactivar máquina':'Activar máquina')+'" aria-label="'+(isActive?'Desactivar máquina':'Activar máquina')+'" onclick="event.stopPropagation();toggleMachineActive('+idx+')"></button>'+
   '</div>'+
   '<div class="mac-card-stats-wrap">'+
    '<div class="mac-card-stats">'+
     '<div class="mac-stat"><span>Tarifa</span><b class="mono" data-smr="'+m.id+'">$'+rate+'/min</b></div>'+
     '<div class="mac-stat"><span>Luz</span><b class="mono" data-smk="'+m.id+'">'+m.kw+' kW</b></div>'+
     '<div class="mac-stat"><span>Deprec.</span><b class="mono" data-smw="'+m.id+'">$'+dep.toFixed(2)+'/h</b></div>'+
    '</div>'+
   '</div>'+
   '<div class="mac-card-actions">'+
    '<button class="mac-act-btn" type="button" onclick="openMachineDrawer(\''+m.id+'\')">✏️ Editar</button>'+
    '<button class="mac-act-btn" type="button" onclick="toggleSetMac(\''+m.id+'\')">'+(isOpen?'▲ Cerrar':'⚙️ Ajustes')+'</button>'+
    '<button class="mac-act-btn" type="button" onclick="duplicateMachine(\''+m.id+'\')">📋 Duplicar</button>'+
    '<button class="mac-act-btn danger" type="button" onclick="deleteMachine(\''+m.id+'\')">🗑️ Eliminar</button>'+
   '</div>';
  if(!isOpen)return head+'</div>';
  return head+'<div class="mac-ed">'+
   '<div class="mac-active-row">'+
    '<div><b style="font-size:12.5px">Máquina activa en el Cotizador</b><div class="ss">Apágala para ocultarla temporalmente sin borrar sus datos</div></div>'+
    '<button class="sw'+(isActive?' on':'')+'" type="button" onclick="toggleMachineActive('+idx+')"></button>'+
   '</div>'+
   '<div class="fg two" style="gap:14px 20px">'+
   '<div><label class="lb">Nombre del equipo</label><input class="fd" value="'+esc(m.name)+'" oninput="updateMachine('+idx+',\'name\',this.value)"></div>'+
   '<div><label class="lb">Tarifa uso ($/min)</label><input class="fd" type="number" step="0.1" min="0" value="'+rate+'" oninput="updateMachine('+idx+',\'rateMin\',+this.value||0)"></div>'+
   '<div><label class="lb">Costo de compra ($ MXN)</label><input class="fd mono" type="number" step="100" min="0" value="'+(+m.purchaseCost||0)+'" oninput="updateMachine('+idx+',\'purchaseCost\',+this.value||0)"></div>'+
   '<div><label class="lb">Vida útil (horas)</label><input class="fd mono" type="number" step="50" min="1" value="'+(+m.lifeHours||m.service||2000)+'" oninput="updateMachine('+idx+',\'lifeHours\',Math.max(1,+this.value||2000))"></div>'+
   '<div><label class="lb">Consumo eléctrico (kW)</label><input class="fd" type="number" step="0.01" min="0" value="'+m.kw+'" oninput="updateMachine('+idx+',\'kw\',+this.value||0)"></div>'+
   '<div><label class="lb">Desgaste manual ($/h)</label><div class="qrow"><input class="fd" type="number" step="0.5" min="0" value="'+(+m.wearHr||0)+'" oninput="updateMachine('+idx+',\'wearHr\',+this.value||0)"><button class="alnk" type="button" onclick="openWearAssist(\''+esc(m.tech)+'\')">Asistente</button></div></div>'+
   '<div><label class="lb">Horas usadas</label><input class="fd" type="number" step="0.1" min="0" value="'+m.used+'" oninput="updateMachine('+idx+',\'used\',+this.value||0)"></div>'+
   '<div><label class="lb">Intervalo servicio (h)</label><input class="fd" type="number" min="1" value="'+m.service+'" oninput="updateMachine('+idx+',\'service\',+this.value||100)"></div>'+
   '</div>'+
   '<div class="info-pill" style="margin-top:10px" data-smdep="'+m.id+'">Depreciación automática: <b>$'+dep.toFixed(2)+'/h</b>'+((+m.purchaseCost>0)?(' ('+mx(+m.purchaseCost)+' ÷ '+Math.max(1,+m.lifeHours||2000)+' h)'):' (usando desgaste manual)')+'</div>'+
   renderMachineSupplyTypesHtml(m,idx)+
   renderStationCostsHtml(m.calcType||"piece")+
   '<div class="mac-ed-act">'+
   '<div style="display:flex;gap:8px;flex-wrap:wrap"><button class="p2 sm" type="button" onclick="openMachineDrawer(\''+m.id+'\')">✏️ Editar ícono / tipo</button><button class="gh sm" type="button" onclick="resetMachineService('+idx+')">Reiniciar horas</button></div>'+
   '<button class="gh sm" type="button" style="color:var(--b)" onclick="deleteMachine(\''+m.id+'\')">🗑️ Eliminar máquina</button>'+
   '</div></div></div>';
 }).join("");
 syncTechCards();
}
function scrollToEmpMachines(){
 var anc=$("empMachinesAnchor");
 if(anc)anc.scrollIntoView({behavior:"smooth",block:"start"});
}
function duplicateMachine(id){
 var m=(db.machines||[]).filter(function(x){return x.id===id})[0];if(!m)return;
 var nk="m_"+uid();
 var copy=JSON.parse(JSON.stringify(m));
 copy.id=uid();
 copy.tech=nk;
 copy.name=(m.name||"Máquina")+" (copia)";
 copy.used=0;
 copy.active=true;
 if(!Array.isArray(copy.supplyTypes))copy.supplyTypes=defaultSupplyTypesFor(copy.calcType||"piece",nk).slice();
 db.machines.push(copy);
 save();
 syncMachineSelects();renderMachineSettings();renderInv();renderExpenses();renderBoard();syncAllCatalogConsumers();
 toast("Máquina duplicada ✓");
}
function deleteEditingMachine(){
 if(!editMachineId)return;
 var id=editMachineId;
 closeDrawers();
 deleteMachine(id);
}
function toggleMachineActive(idx){
 var m=db.machines&&db.machines[idx];if(!m)return;
 m.active=(m.active===false);
 save();renderMachineSettings();
 toast(m.active?(m.name+" activada ✓"):(m.name+" desactivada"));
}
function syncMachineDrDep(){
 var pc=Math.max(0,+($("mPurchase")?$("mPurchase").value:0)||0);
 var lh=Math.max(1,+($("mLifeHrs")?$("mLifeHrs").value:2000)||2000);
 var w=Math.max(0,+($("mWearHr")?$("mWearHr").value:0)||0);
 var val=(pc>0)?(pc/lh):w;
 if($("mDepPreview"))$("mDepPreview").textContent="Depreciación automática: $"+val.toFixed(2)+"/h"+(pc>0?" (compra ÷ vida útil)":" (desgaste manual)");
}
function renderIconPicker(){
 var g=$("mIconGrid");if(!g)return;
 g.innerHTML=Object.keys(MACHINE_ICONS).map(function(k){
  var ic=MACHINE_ICONS[k];
  return '<button type="button" class="ico-opt'+(mIconPick===k?' on':'')+'" onclick="pickMachineIcon(\''+k+'\')">'+ic.svg+'<span>'+ic.lbl+'</span></button>';
 }).join("");
}
function pickMachineIcon(k){mIconPick=k;renderIconPicker()}
function openMachineDrawer(id){
 editMachineId=id||null;
 var m=id?(db.machines||[]).filter(function(x){return x.id===id})[0]:null;
 $("macDrTitle").textContent=m?"Editar máquina":"Nueva máquina";
 $("mName").value=m?m.name:"";
 fillCalcTypeSelect(m?(m.calcType||"piece"):"piece");
 mIconPick=m?(m.icon||"spark"):"press";
 if($("mPurchase"))$("mPurchase").value=m&&m.purchaseCost!=null?m.purchaseCost:0;
 if($("mLifeHrs"))$("mLifeHrs").value=m&&m.lifeHours?m.lifeHours:(m&&m.service?m.service:2000);
 $("mRateMin").value=m&&m.rateMin!=null?m.rateMin:1.5;
 $("mKw").value=m&&m.kw!=null?m.kw:0.5;
 $("mWearHr").value=m&&m.wearHr!=null?m.wearHr:10;
 $("mService").value=m&&m.service?m.service:1500;
 if($("mActive"))$("mActive").checked=m?(m.active!==false):true;
 if($("btnDelMachineDr"))$("btnDelMachineDr").style.display=m?"":"none";
 syncMachineDrDep();
 renderIconPicker();
 openDrawer("machineDrawer");
}
function renderMachineSupplyTypesHtml(m,idx){
 var sups=Array.isArray(m.supplyTypes)&&m.supplyTypes.length?m.supplyTypes:defaultSupplyTypesFor(m.calcType||"piece",m.tech);
 var chips=sups.map(function(st,si){
  return '<span class="sup-chip">'+esc(st)+'<button type="button" onclick="delMachineSupplyType('+idx+','+si+')">×</button></span>';
 }).join("");
 return '<div class="mac-sub-blk">'+
  '<div class="mac-sub-t"><span>Insumos de esta máquina</span><span style="font-size:10px;color:var(--m)">Se enlazan al agregar en Inventario</span></div>'+
  '<div class="sup-chips">'+chips+'</div>'+
  '<div class="qrow"><input class="fd" data-sup-in="'+idx+'" onkeydown="if(event.key===\'Enter\'){event.preventDefault();addMachineSupplyType('+idx+')}"><button class="p2 sm" type="button" onclick="addMachineSupplyType('+idx+')">+ Agregar</button></div>'+
  '</div>';
}
function addMachineSupplyType(idx){
 var m=db.machines&&db.machines[idx];if(!m)return;
 var inp=document.querySelector('[data-sup-in="'+idx+'"]');
 var val=(inp?inp.value:"").trim();if(!val)return toast("Escribe el nombre del insumo");
 if(!Array.isArray(m.supplyTypes))m.supplyTypes=defaultSupplyTypesFor(m.calcType||"piece",m.tech).slice();
 if(m.supplyTypes.some(function(x){return x.toLowerCase()===val.toLowerCase()}))return toast("Ese insumo ya existe en esta máquina");
 m.supplyTypes.push(val);
 save();renderMachineSettings();toast("Insumo agregado a "+m.name);
}
function delMachineSupplyType(idx,si){
 var m=db.machines&&db.machines[idx];if(!m||!Array.isArray(m.supplyTypes))return;
 m.supplyTypes.splice(si,1);
 save();renderMachineSettings();toast("Insumo eliminado");
}
function saveMachine(){
 var name=$("mName").value.trim();if(!name)return toast("Escribe el nombre de la máquina");
 var calcType=$("mCalcType").value||"piece";
 var purchaseCost=Math.max(0,+($("mPurchase")?$("mPurchase").value:0)||0);
 var lifeHours=Math.max(1,+($("mLifeHrs")?$("mLifeHrs").value:2000)||2000);
 var rateMin=Math.max(0,+$("mRateMin").value||0);
 var kw=Math.max(0,+$("mKw").value||0);
 var wearHr=Math.max(0,+$("mWearHr").value||0);
 var service=Math.max(1,+$("mService").value||1500);
 var active=$("mActive")?$("mActive").checked:true;
 if(editMachineId){
  var m=(db.machines||[]).filter(function(x){return x.id===editMachineId})[0];
  if(m){
   m.name=name;m.calcType=calcType;m.icon=mIconPick;m.purchaseCost=purchaseCost;m.lifeHours=lifeHours;m.rateMin=rateMin;m.kw=kw;m.wearHr=wearHr;m.service=service;m.active=active;
   if(m.tech==="laser")db.settings.laser=rateMin;
   if(m.tech==="vinyl")db.settings.vinyl=rateMin;
   if(m.tech==="3d")db.settings.td=rateMin;
  }
 }else{
  var tk="m_"+uid();
  db.machines.push({id:uid(),tech:tk,calcType:calcType,icon:mIconPick,name:name,purchaseCost:purchaseCost,lifeHours:lifeHours,active:active,rateMin:rateMin,used:0,service:service,kw:kw,wearHr:wearHr,supplyTypes:defaultSupplyTypesFor(calcType,tk)});
 }
 save();closeDrawers();
 syncMachineSelects();renderMachineSettings();renderInv();renderExpenses();renderBoard();syncAllCatalogConsumers();
 if($("v-dashboard").classList.contains("on"))startDash();
 syncQuoteDefaults();calc();
 toast(editMachineId?"Máquina actualizada":"Máquina agregada al sistema");
}
function deleteMachine(id){
 var m=(db.machines||[]).filter(function(x){return x.id===id})[0];if(!m)return;
 var pCnt=db.products.filter(function(p){return matchProductToMachine(p,m)}).length;
 var note=pCnt?(" Tiene "+pCnt+" producto"+(pCnt>1?"s":"")+" asignado"+(pCnt>1?"s":"")+" (seguirán en tu Catálogo y podrás reasignarlos)."):"";
 confirmAction("Eliminar máquina","¿Seguro que deseas quitar \""+m.name+"\" del Cotizador y Configuración?"+note,"Sí, eliminar",function(){
  db.machines=db.machines.filter(function(x){return x.id!==id});
  if(tech===m.tech){
   step1Open=false;selectedProdId="";
   tech=(db.machines[0]?db.machines[0].tech:"service");
  }
  save();syncMachineSelects();renderMachineSettings();renderInv();renderExpenses();renderBoard();syncAllCatalogConsumers();
  syncWizardUI();syncQuoteDefaults();calc();
  toast("Máquina eliminada");
 });
}
function syncTechCards(){
 renderStep1Machines();
 syncMachineSelects();
 renderStep1Products();
}
function updateMachine(idx,key,val){
 if(!db.machines||!db.machines[idx])return;
 var m=db.machines[idx];
 m[key]=val;
 if(key==="rateMin"){
  if(m.tech==="laser")db.settings.laser=val;
  if(m.tech==="vinyl")db.settings.vinyl=val;
  if(m.tech==="3d")db.settings.td=val;
 }
 var nEl=document.querySelector('[data-smn="'+m.id+'"]');if(nEl)nEl.textContent=m.name||"Sin nombre";
 var rEl=document.querySelector('[data-smr="'+m.id+'"]');if(rEl)rEl.textContent="$"+(m.rateMin!=null?m.rateMin:1.5)+"/min";
 var kEl=document.querySelector('[data-smk="'+m.id+'"]');if(kEl)kEl.textContent=(m.kw!=null?m.kw:0)+" kW";
 var wEl=document.querySelector('[data-smw="'+m.id+'"]');if(wEl)wEl.textContent="$"+machineDepHr(m).toFixed(2)+"/h";
 var dEl=document.querySelector('[data-smdep="'+m.id+'"]');if(dEl)dEl.innerHTML='Depreciación automática: <b>$'+machineDepHr(m).toFixed(2)+'/h</b>'+((+m.purchaseCost>0)?(' ('+mx(+m.purchaseCost)+' ÷ '+Math.max(1,+m.lifeHours||2000)+' h)'):' (usando desgaste manual)');
 var hEl=document.querySelector('[data-smh="'+m.id+'"]');if(hEl)hEl.textContent=Number(m.used||0).toFixed(1)+" / "+(m.service||100)+" h";
 save();syncTechCards();syncQuoteDefaults();calc();
}
function resetMachineService(idx){
 var m=db.machines&&db.machines[idx];if(!m)return;
 confirmAction("Registrar mantenimiento","¿Reiniciar las horas acumuladas de \""+m.name+"\" a 0 h?","Sí, reiniciar",function(){
  m.used=0;save();renderMachineSettings();renderTelemetryMeta(false);toast("Mantenimiento registrado");
 });
}
function saveSet(){
 db.settings=Object.assign({},db.settings,{labor:+$("sLabor").value||0,kwh:+$("sKwh").value||0,days:+$("sDays").value||7,
 gasPrice:+$("sGasPrice").value||24.5,kmPerL:Math.max(1,+$("sKmPerL").value||12),
 name:$("sName").value||"Nothink",wa:$("sWa").value||"",
 social:$("sSocial")?$("sSocial").value.trim():(db.settings.social||""),
 bank:$("sBank")?$("sBank").value.trim():(db.settings.bank||""),
 clabe:$("sClabe")?$("sClabe").value.trim():(db.settings.clabe||""),
 holder:$("sHolder")?$("sHolder").value.trim():(db.settings.holder||""),
 catalogUrl:$("sCatalogUrl")?$("sCatalogUrl").value.trim():(db.settings.catalogUrl||"")});
 if($("qKwh"))delete $("qKwh").dataset.edited;
 save();updateWorkshopSummaries();renderProfileAndRating();syncQuoteDefaults();calc();
}
function exportData(){
 if(!db.meta)db.meta={lastBackupIso:"",salesSinceBackup:0};
 db.meta.lastBackupIso=new Date().toISOString().slice(0,10);
 db.meta.salesSinceBackup=0;
 save();
 var url=URL.createObjectURL(new Blob([JSON.stringify(db,null,2)],{type:"application/json"}));
 var a=document.createElement("a");a.href=url;
 a.download="nothink-ai-respaldo-"+db.meta.lastBackupIso+".json";a.click();
 setTimeout(function(){try{URL.revokeObjectURL(url)}catch(e){}},4000);
 renderBackupReminder();
 toast("Respaldo completo descargado ✓");
}
function importData(ev){
 var f=ev.target.files[0];if(!f)return;
 var r=new FileReader();
 r.onload=function(e){
  try{db=migrateDb(JSON.parse(e.target.result));save();boot();toast("Respaldo importado")}
  catch(err){toast("Archivo inválido")}
 };
 r.readAsText(f);
 ev.target.value="";
}
function clearRecordsKeepConfig(){
 confirmAction("Limpiar registros","Esta acción pondrá en 0 tus clientes, cotizaciones, gastos, inventario, productos, combos, reseñas y horas de máquinas. Tu configuración, máquinas, tarifas y cuenta se conservan.","Continuar",function(){
  setTimeout(function(){
   confirmAction("Confirmación final","¿Seguro que deseas limpiar todos los registros? Esta acción no se puede deshacer.","Sí, limpiar definitivamente",function(){
    db.clients=[];db.inv=[];db.jobs=[];db.products=[];db.combos=[];
    db.quotes=[];db.expenses=[];db.recurringExpenses=[];db.reviews=[];
    db.requests=[];db.futurePlans=[];db.portfolio=[];
    (db.machines||[]).forEach(function(m){m.used=0});
    save();refreshAllViewsInPlace();toast("Registros limpiados · Todo en cero");
   });
  },120);
 });
}
function resetAll(){
 confirmAction("Empezar de cero","¡Atención! Se borrará absolutamente todo: clientes, ventas, gastos, inventario, productos, catálogo, logotipo, colores, máquinas y tarifas. Exporta un respaldo JSON primero si deseas conservar algo.","Continuar",function(){
  setTimeout(function(){
   confirmAction("Confirmación final","Último aviso: esta acción es irreversible y reiniciará la app de fábrica. ¿Confirmas borrar todo?","Sí, borrar todo definitivamente",function(){
    db=JSON.parse(JSON.stringify(seed));save();refreshAllViewsInPlace();toast("App reiniciada completamente de cero");
   });
  },120);
 });
}

/* CATÁLOGO PÚBLICO */
var pubCompare=[],pubFavs=[];
try{pubFavs=JSON.parse(localStorage.getItem("nothink_pub_favs")||"[]")||[]}catch(e){pubFavs=[]}
function savePubFavs(){try{localStorage.setItem("nothink_pub_favs",JSON.stringify(pubFavs))}catch(e){}}
function togglePubFav(id){
 var i=pubFavs.indexOf(id);
 if(i>=0){pubFavs.splice(i,1);toast("Quitado de favoritos")}
 else{pubFavs.push(id);toast("Guardado en tus favoritos ♥")}
 savePubFavs();renderPublicAll();
}
function togglePubCompare(id){
 var i=pubCompare.indexOf(id);
 if(i>=0){pubCompare.splice(i,1)}
 else{
  if(pubCompare.length>=3)return toast("Puedes comparar hasta 3 productos a la vez");
  pubCompare.push(id);
 }
 updateCompareBar();renderPublic();
}
function updateCompareBar(){
 var bar=$("cmpBar");if(!bar)return;
 var n=pubCompare.length;
 bar.classList.toggle("on",n>0);
 if($("cmpBarTxt"))$("cmpBarTxt").textContent=n===1?"1 producto · elige 1 más para comparar":(n+" productos seleccionados");
 syncPubWaFab();
}
function clearCompare(){pubCompare=[];updateCompareBar();renderPublic()}
function openCompareModal(){
 if(pubCompare.length<2)return toast("Elige al menos 2 productos con ⇄ para comparar");
 var items=pubCompare.map(function(id){return findCatalogProductById(id)}).filter(Boolean);
 if(items.length<2)return;
 $("cmpGrid").innerHTML=items.map(function(p){
  var dep=p.mode==="quote"?p.dep+"%":mx(p.price*p.dep/100);
  return '<div class="cmp-col">'+
   (p.img?'<img src="'+p.img+'" alt="'+esc(p.name)+'">':'<div style="aspect-ratio:4/3;border-radius:12px;display:grid;place-items:center;background:rgba(var(--ar),.1);color:var(--a);font-size:28px;font-weight:800;margin-bottom:10px">'+esc(p.name.slice(0,1))+'</div>')+
   '<div style="font-weight:800;font-size:15px;margin-bottom:10px">'+esc(p.name)+'</div>'+
   '<div class="drw"><span>Precio</span><b>'+priceLabel(p)+'</b></div>'+
   '<div class="drw"><span>Entrega</span><b>'+p.days+' días hábiles</b></div>'+
   (db.look.dep?'<div class="drw"><span>Anticipo</span><b>'+dep+'</b></div>':'')+
   '<div class="drw" style="border:0"><span>Colores</span><b>'+(function(){var cs=productColorOptions(p);return cs.length?cs.slice(0,6).map(function(c){return '<span class="pub-clr-mini" title="'+esc(c.name)+'" style="background:'+esc(c.hex)+'"></span>'}).join(""):"Personalizable"})()+'</b></div>'+
   '<button class="p1 sm" style="width:100%;margin-top:12px" onclick="closeCompareModal();openDetail(\''+p.id+'\')">Elegir este →</button></div>';
 }).join("");
 $("cmpModal").classList.add("on");
}
function closeCompareModal(){$("cmpModal").classList.remove("on")}
var pubPhraseTimer=null,pubPhraseIdx=0;
function getPublicPhrases(){
 var fSt=effectiveFestState();
 var fest=fSt.fest;
 var festPhrases={
  christmas:["Regalos navideños hechos a tu medida","Detalles únicos para esta Navidad","Sorprende con algo creado solo para ellos","Grabados y recuerdos que duran para siempre"],
  valentine:["Detalles únicos para tu persona favorita","Regalos personalizados llenos de cariño","Haz inolvidable este San Valentín","Piezas hechas a tu medida"],
  muertos:["Tradición y diseño hechos a tu medida","Piezas únicas para honrar y recordar","Personalizamos cada detalle con alma"],
  patrias:["Orgullo mexicano hecho a tu medida","Personalizados con estilo para celebrar","Detalles únicos hechos en nuestro emprendimiento"],
  halloween:["Diseños únicos para tu Halloween","Personaliza tu temporada con estilo","Stickers, termos y piezas a tu medida"],
  spring:["Renueva tu estilo con piezas a tu medida","Detalles frescos personalizados para ti","Tu idea, fabricada con precisión"],
  none:["Piezas hechas a tu medida","Tu idea, fabricada con precisión","Detalles personalizados que enamoran","Grabado láser, vinil, 3D y más"]
 };
 var autoList=festPhrases[fest]||festPhrases.none;
 var customList=String(db.look.pubPhrases||"").split(/\r?\n/).map(function(s){return s.trim()}).filter(Boolean);
 var mode=db.look.pubPhraseMode||"auto";
 if(mode==="custom")return customList.length?customList:autoList;
 if(mode==="mix")return autoList.concat(customList);
 return autoList;
}
function renderStickerPhrase(el,text){
 if(!el)return;
 var raw=String(text||"Piezas hechas a tu medida").trim();
 var words=raw.split(/\s+/).filter(Boolean);
 if(words.length<3){el.textContent=raw;return}
 var cut=Math.ceil(words.length/2);
 el.innerHTML=esc(words.slice(0,cut).join(" "))+'<span class="pc-sticker-line">'+esc(words.slice(cut).join(" "))+'</span>';
}
function scrollToPubCatalog(){
 var el=$("pubCatalogAnchor")||$("pubProducts");
 if(el)el.scrollIntoView({behavior:"smooth",block:"start"});
}
function stopPubPhraseCycle(){if(pubPhraseTimer){clearInterval(pubPhraseTimer);pubPhraseTimer=null}}
function startPubPhraseCycle(){
 stopPubPhraseCycle();
 var el=$("pubHeroPhrase");if(!el)return;
 var list=getPublicPhrases();
 pubPhraseIdx=0;
 el.classList.remove("swap");
 renderStickerPhrase(el,list[0]||"Piezas hechas a tu medida");
 if(list.length<=1)return;
 pubPhraseTimer=setInterval(function(){
  if(!$("pubView")||!$("pubView").classList.contains("on")){stopPubPhraseCycle();return}
  var arr=getPublicPhrases();if(arr.length<=1)return;
  pubPhraseIdx=(pubPhraseIdx+1)%arr.length;
  el.classList.add("swap");
  setTimeout(function(){
   renderStickerPhrase(el,arr[pubPhraseIdx]);
   el.classList.remove("swap");
  },420);
 },4500);
}
function sortedBulkTiers(){
 var t=(Array.isArray(db.look.bulkTiers)&&db.look.bulkTiers.length)?db.look.bulkTiers:[{qty:5,pct:5},{qty:10,pct:10},{qty:25,pct:15}];
 return t.filter(function(x){return x.qty>0&&x.pct>0}).slice().sort(function(a,b){return a.qty-b.qty});
}
function bulkDiscountFor(qty){
 if((db.look.saleMode||"retail")!=="wholesale")return 0;
 var tiers=sortedBulkTiers(),disc=0;
 for(var i=0;i<tiers.length;i++)if(qty>=tiers[i].qty)disc=tiers[i].pct;
 return disc;
}
function updateDetailBulk(id){
 var box=$("dBulkBox");if(!box)return;
 var p=db.products.filter(function(x){return x.id===id})[0];
 var mode=(db.look.saleMode==="wholesale")?"wholesale":"retail";
 if(!p||p.mode==="quote"||!p.price||mode!=="wholesale"){box.style.display="none";return}
 var minQ=mode==="wholesale"?Math.max(2,+db.look.whMinQty||6):1;
 var qty=Math.max(minQ,+$("dQty").value||minQ);
 var disc=bulkDiscountFor(qty);
 var raw=p.price*qty;
 var fin=Math.round(raw*(1-disc/100));
 var saveAmt=Math.round(raw-fin);
 var tiers=sortedBulkTiers(),next=null;
 for(var i=0;i<tiers.length;i++)if(qty<tiers[i].qty){next=tiers[i];break}
 var nextHint=next?("Agrega "+(next.qty-qty)+" pz"+(next.qty-qty===1?"":"s")+" más para "+next.pct+"% desc."):"¡Descuento máximo aplicado!";
 box.style.display="flex";
 box.innerHTML='<span>'+(disc>0?('<b style="color:var(--g)">'+disc+'% mayoreo (−'+mx(saveAmt)+')</b> · Total est.: <b>'+mx(fin)+'</b>'):('Total est.: <b>'+mx(raw)+'</b>'))+'</span><span style="color:var(--m)">'+nextHint+'</span>';
}
function buildProductShareUrl(id){
 var custom=(db.settings&&db.settings.catalogUrl||"").trim().replace(/\/+$/,"");
 var base=custom||(isHostedWeb()?location.origin:(location.href.split("?")[0].split("#")[0]));
 var sep=base.indexOf("?")>=0?"&":"?";
 return base+sep+(isHostedWeb()||custom?"":"catalogo=1&")+"p="+encodeURIComponent(id);
}
function sharePubProduct(id){
 var p=findCatalogProductById(id);if(!p)return;
 var url=buildProductShareUrl(p.id);
 var title=p.name+" · "+(db.settings.name||"Nothink");
 var txt="Mira "+p.name+" ("+priceLabel(p)+") en "+(db.settings.name||"Nothink");
 if(typeof trackCatalogEvent==="function")trackCatalogEvent("share_product",p);
 if(navigator.share){
  navigator.share({title:title,text:txt,url:url}).then(function(){
   toast("Producto compartido ✓");
  }).catch(function(err){
   if(err&&err.name==="AbortError")return;
   copyTextSafe(txt+"\n"+url,"Enlace directo copiado ✓");
  });
  return;
 }
 copyTextSafe(txt+"\n"+url,"Enlace directo copiado ✓");
}
function copyTextSafe(str,okMsg){
 if(navigator.clipboard&&navigator.clipboard.writeText){
  navigator.clipboard.writeText(str).then(function(){toast(okMsg||"Copiado ✓")},function(){toast(str)});
  return;
 }
 var ta=document.createElement("textarea");ta.value=str;document.body.appendChild(ta);ta.select();
 try{document.execCommand("copy");toast(okMsg||"Copiado ✓")}catch(e){toast("Copia el enlace manualmente")}
 document.body.removeChild(ta);
}
function toggleFaq(btn){
 var item=btn.closest(".faq-item");if(!item)return;
 item.classList.toggle("open");
}
var PUB_SECTIONS=[
 {k:"laser",name:"Grabado Láser",sub:"Termos, tablas, llaveros y piezas personalizadas con grabado",addLbl:"Agregar en Grabado Láser",defTech:"laser",pCls:"st-pastel-sky"},
 {k:"3d",name:"Impresión 3D",sub:"Figuras, soportes y accesorios creados a medida",addLbl:"Agregar en Impresión 3D",defTech:"3d",pCls:"st-pastel-bone"},
 {k:"vinyl",name:"Stickers",sub:"Stickers personalizados, vinil adhesivo y DTF",addLbl:"Agregar en Stickers",defTech:"vinyl",pCls:"st-pastel-mint"},
 {k:"service",name:"Servicios",sub:"Renta de espejo y servicios especiales para eventos",addLbl:"Agregar servicio",defTech:"service",pCls:"st-pastel-yellow"}
];
function pubSectionKeyFor(p){
 var tk=String((p&&p.tech)||"laser").toLowerCase();
 if(tk==="service")return "service";
 if(tk==="provider")return "provider";
 var m=getMachine(tk);
 var ct=m?(m.calcType||"piece"):(tk==="3d"?"3d":(tk==="vinyl"?"vinyl":"piece"));
 if(ct==="3d"||tk==="3d")return "3d";
 if(ct==="vinyl"||tk==="vinyl")return "vinyl";
 if(ct==="service")return "service";
 return "laser";
}
function pubSectionNameFor(p){
 var k=pubSectionKeyFor(p);
 var s=PUB_SECTIONS.filter(function(x){return x.k===k})[0];
 return s?s.name:"Catálogo";
}
function onPubSearchInput(){
 var v=($("pubSearch")?$("pubSearch").value:"").trim();
 if($("pubSearchClr"))$("pubSearchClr").style.display=v?"grid":"none";
 renderPublic();
}
function setPubSortVal(v){
 if($("pubSort"))$("pubSort").value=v||"featured";
 var ps=document.querySelectorAll("#pubSortPills [data-ps]");
 for(var i=0;i<ps.length;i++)ps[i].classList.toggle("on",ps[i].getAttribute("data-ps")===(v||"featured"));
 if($("pubSearchBtn"))$("pubSearchBtn").classList.toggle("on",(v&&v!=="featured")||($("pubSearchTray")&&$("pubSearchTray").classList.contains("on")));
 renderPublic();
}
function togglePubSearchTray(){
 var tr=$("pubSearchTray");if(!tr)return;
 var on=!tr.classList.contains("on");
 tr.classList.toggle("on",on);
 var curSort=$("pubSort")?$("pubSort").value:"featured";
 if($("pubSearchBtn"))$("pubSearchBtn").classList.toggle("on",on||curSort!=="featured");
}
function clearPubSearch(){
 if($("pubSearch"))$("pubSearch").value="";
 if($("pubSearchClr"))$("pubSearchClr").style.display="none";
 renderPublic();
}
function togglePubFavView(){
 pubCat=(pubCat==="favs")?"all":"favs";
 renderPublicAll();
}
function waPubMirror(){
 var sv=db.services||seed.services;
 var base=sv.mirrorBase!=null?sv.mirrorBase:450;
 var txt="Hola "+db.settings.name+", me interesa la Renta de Espejo (1.85 m × 85 cm) desde "+mx(base)+". ¿Tienes disponibilidad para mi fecha?";
 db.requests.unshift({id:uid(),date:new Date().toLocaleDateString("es-MX"),client:"Cliente catálogo",product:"Renta de Espejo (1.85 m × 85 cm)",phone:"Por WhatsApp",notes:"Consulta desde catálogo público",status:"Nueva"});
 save();
 if(typeof trackCatalogEvent==="function")trackCatalogEvent("whatsapp_click",{id:"svc_mirror",name:"Renta de Espejo"});
 window.open("https://wa.me/"+formatWa(db.settings.wa)+"?text="+encodeURIComponent(txt),"_blank");
 toast("Abriendo WhatsApp");
}
function addMirrorToCart(){
 var sv=db.services||seed.services;
 var base=sv.mirrorBase!=null?sv.mirrorBase:450;
 var existing=cart.filter(function(it){return it.prodId==="svc_mirror"})[0];
 if(existing)existing.qty+=1;
 else cart.push({id:uid(),prodId:"svc_mirror",name:"Renta de Espejo (1.85 m × 85 cm)",vr:"Personalizable con vinil y luz LED",qty:1,price:+base||450,mode:"from",dep:50,days:1,notes:""});
 updateCartBadges();toast("Renta de Espejo agregada a tu pedido");
}
function pubCurrentMonthKicker(){
 var m=new Date().toLocaleDateString("es-MX",{month:"long"});
 return "Catálogo · "+m.charAt(0).toUpperCase()+m.slice(1);
}
function defaultPublicTerms(){
 return "1. ANTICIPOS Y APARTADO\nTodo trabajo personalizado requiere un anticipo del {{ANTICIPO}} para agendar fecha e iniciar producción. El saldo restante se liquida contra entrega o previo al envío.\n\n2. DISEÑO PREVIO Y APROBACIÓN\nAntes de producir compartimos una muestra digital. Una vez aprobada por el cliente, no nos hacemos responsables por errores de ortografía, fechas o detalles ya autorizados.\n\n3. TIEMPOS DE ELABORACIÓN Y VIGENCIA\nLas cotizaciones tienen una vigencia de {{VIGENCIA}} y los precios del catálogo se revisan cada {{MESES_PRECIOS}}, pudiendo variar según disponibilidad de insumos. Los tiempos de entrega corren a partir de la confirmación del anticipo y aprobación del diseño.\n\n4. CAMBIOS Y CANCELACIONES\nAl tratarse de piezas personalizadas hechas a la medida, no hay devoluciones ni cancelaciones una vez iniciada la producción.\n\n5. ENTREGAS Y ENVÍOS\nEntregas locales en punto acordado o domicilio. En envíos foráneos, el costo de paquetería corre por cuenta del cliente y proporcionamos número de guía.\n\n6. CUIDADOS Y GARANTÍA\nSi alguna pieza presenta defecto de fabricación atribuible a {{NEGOCIO}}, se repone sin costo reportándolo dentro de las primeras 48 horas tras recibir tu pedido.";
}
function resolvePublicTermsText(raw){
 var nm=(db&&db.settings&&db.settings.name)||"Nothink";
 var days=(db&&db.settings&&db.settings.days)||7;
 var qd=(typeof getQuoteDefaults==="function")?getQuoteDefaults():{dep:50};
 var dep=(qd&&qd.dep!=null)?qd.dep:50;
 var months=(db&&db.look&&db.look.months)||6;
 return String(raw||defaultPublicTerms())
  .replace(/\{\{ANTICIPO\}\}/g,dep+"%")
  .replace(/\{\{VIGENCIA\}\}/g,days+(+days===1?" día":" días"))
  .replace(/\{\{MESES_PRECIOS\}\}/g,months+(+months===1?" mes":" meses"))
  .replace(/\{\{NEGOCIO\}\}/g,nm);
}
function openPubPricesToSettings(){
 if(canUsePubAdmin())openPubPricesModal();
}
function openPubPricesModal(){
 if($("ppDate"))$("ppDate").value=db.look.date||new Date().toISOString().slice(0,10);
 if($("ppMonths"))$("ppMonths").value=db.look.months||6;
 previewPubPricesModal();
 if($("pubPricesModal"))$("pubPricesModal").classList.add("on");
}
function previewPubPricesModal(){
 var dt=($("ppDate")&&$("ppDate").value)||db.look.date||new Date().toISOString().slice(0,10);
 var ms=Math.min(24,Math.max(1,+($("ppMonths")&&$("ppMonths").value)||6));
 var days=Math.max(0,Math.floor((Date.now()-new Date(dt+"T00:00:00").getTime())/864e5));
 var left=ms*30-days;
 var txt=left<=0?"Precios por actualizar · vencidos hace "+Math.abs(left)+" días":(left<=30?"Próximo a actualizar · quedan "+left+" días":"Precios vigentes · quedan "+left+" días ("+ms+" meses)");
 if($("ppStatePrev"))$("ppStatePrev").textContent=txt;
}
function setPubPriceDateToday(){
 if($("ppDate"))$("ppDate").value=new Date().toISOString().slice(0,10);
 previewPubPricesModal();
}
function savePubPricesModal(){
 db.look.date=($("ppDate")&&$("ppDate").value)||db.look.date;
 db.look.months=Math.min(24,Math.max(1,+($("ppMonths")&&$("ppMonths").value)||6));
 save();renderPrices();renderPublicAll();closePubPricesModal();
 toast("Precios vigentes actualizados");
}
function closePubPricesModal(){
 if($("pubPricesModal"))$("pubPricesModal").classList.remove("on");
}
var curPubVisTab="theme";
function openPubVisualModal(tab){
 ensurePubVisual();
 curPubVisTab=(tab==="bg"||tab==="par")?tab:"theme";
 setPubVisTab(curPubVisTab);
 renderPubVisualModal();
 if($("pubVisualModal"))$("pubVisualModal").classList.add("on");
}
function closePubVisualModal(){
 if($("pubVisualModal"))$("pubVisualModal").classList.remove("on");
}
function setPubVisTab(t){
 curPubVisTab=t||"theme";
 var tabs=document.querySelectorAll("#pubVisTabs [data-pvt]");
 for(var i=0;i<tabs.length;i++)tabs[i].classList.toggle("on",tabs[i].getAttribute("data-pvt")===curPubVisTab);
 ["theme","bg","par"].forEach(function(k){
  var el=$("pvTab-"+k);
  if(el)el.style.display=(k===curPubVisTab)?"block":"none";
 });
}
function togglePubOwnVisual(){
 var pv=ensurePubVisual();
 pv.useOwn=!pv.useOwn;
 save();applyThemeVisuals();renderPubVisualModal();
 toast(pv.useOwn?"Diseño independiente del catálogo activado":"El catálogo ahora copia el diseño de tu app");
}
function renderPubVisualModal(){
 var pv=ensurePubVisual();
 if($("swPubOwnVis"))$("swPubOwnVis").classList.toggle("on",!!pv.useOwn);
 if($("pubStyleGrid")){
  $("pubStyleGrid").innerHTML=STUDIO_STYLES.map(function(st,idx){
   var on=(pv.styleName===st.n)||(st.k==="midnight"&&pv.theme==="midnight"&&!pv.styleName);
   return '<button class="ap-style-btn'+(on?' on':'')+'" type="button" onclick="applyPubStyle('+idx+')"><i style="background:'+st.dot+'"></i><span>'+esc(st.n)+'</span></button>';
  }).join("");
 }
 var cu=pv.custom||{a:"#3b82f6",a2:"#60a5fa"};
 if($("pubPickA"))$("pubPickA").value=cu.a||"#3b82f6";
 if($("pubPickA2"))$("pubPickA2").value=cu.a2||"#60a5fa";
 if($("pubPickALbl"))$("pubPickALbl").textContent=cu.a||"#3b82f6";
 if($("pubPickA2Lbl"))$("pubPickA2Lbl").textContent=cu.a2||"#60a5fa";
 var curBg=pv.bg||"meshglow";
 if($("pubBgOpts")){
  $("pubBgOpts").innerHTML=bgs.map(function(b){
   return '<button class="bg-vcard'+(curBg===b.k?' on':'')+'" type="button" onclick="setPubBg(\''+b.k+'\')">'+
    '<div class="bg-vthumb t-'+b.k+'"></div><b>'+esc(b.n)+'</b><span>'+esc(b.d)+'</span></button>';
  }).join("");
 }
 var curBi=pv.bgIntensity||"normal";
 var bips=document.querySelectorAll("#pubBgIntPills [data-pbi]");
 for(var i=0;i<bips.length;i++)bips[i].classList.toggle("on",bips[i].getAttribute("data-pbi")===curBi);
 var curPp=!pv.par?"off":(pv.parPreset||"fest");
 var ppps=document.querySelectorAll("#pubParPresetPills [data-ppp]");
 for(var j=0;j<ppps.length;j++)ppps[j].classList.toggle("on",ppps[j].getAttribute("data-ppp")===curPp);
}
function applyPubStyle(idx){
 var st=STUDIO_STYLES[idx];if(!st)return;
 var pv=ensurePubVisual();
 pv.useOwn=true;
 pv.styleName=st.n;
 pv.custom={a:st.a,a2:st.a2};
 pv.theme=(st.k==="popcraft")?"popcraft":((st.k==="midnight")?"midnight":"custom");
 save();applyThemeVisuals();renderPubVisualModal();
 toast("Tema "+st.n+" aplicado solo al catálogo");
}
function savePubCustomColors(){
 var pv=ensurePubVisual();
 var a=$("pubPickA")?$("pubPickA").value:"#3b82f6";
 var a2=$("pubPickA2")?$("pubPickA2").value:"#60a5fa";
 pv.useOwn=true;
 pv.custom={a:a,a2:a2};
 pv.theme="custom";
 pv.styleName="Personalizado";
 if($("pubPickALbl"))$("pubPickALbl").textContent=a;
 if($("pubPickA2Lbl"))$("pubPickA2Lbl").textContent=a2;
 save();applyThemeVisuals();renderPubVisualModal();
}
function setPubBg(k){
 var pv=ensurePubVisual();
 pv.useOwn=true;
 pv.bg=k||"meshglow";
 save();
 runSmoothThemeSwap(function(){applyThemeVisuals(true);renderPubVisualModal()});
}
function setPubBgIntensity(bi){
 var pv=ensurePubVisual();
 pv.useOwn=true;
 pv.bgIntensity=(bi==="subtle"||bi==="vivid")?bi:"normal";
 save();
 runSmoothThemeSwap(function(){applyThemeVisuals(true);renderPubVisualModal()});
}
function applyPubParPreset(p){
 var pv=ensurePubVisual();
 pv.useOwn=true;
 pv.parPreset=p;
 if(p==="off"){
  pv.par=false;
 }else{
  pv.par=true;
  var map={
   bokeh:{style:"dots",dir:"float",count:16,size:14,speed:3,opacity:18,blur:3,colorMode:"dual"},
   stars:{style:"stars",dir:"float",count:18,size:13,speed:3,opacity:22,blur:0,colorMode:"dual"},
   bubbles:{style:"bubbles",dir:"up",count:16,size:18,speed:4,opacity:20,blur:0.5,colorMode:"dual"},
   fest:{style:"auto",dir:"down",count:18,size:15,speed:4,opacity:22,blur:0,colorMode:"dual"}
  };
  pv.parCfg=Object.assign({customChars:"✦,★,•",color:"#60a5fa"},pv.parCfg||{},map[p]||map.fest);
 }
 save();particles();renderPubVisualModal();
}
var pubTermsEditing=false;
function openPubTermsModal(startEdit){
 var isEd=canUsePubAdmin();
 pubTermsEditing=!!(startEdit&&isEd);
 var rawTxt=(db.look&&db.look.terms&&String(db.look.terms).trim())?db.look.terms:defaultPublicTerms();
 if($("pubTermsSub"))$("pubTermsSub").textContent="Condiciones de compra y personalización de "+(db.settings.name||"Nothink")+".";
 if($("pubTermsView"))$("pubTermsView").textContent=resolvePublicTermsText(rawTxt);
 if($("ptTextarea"))$("ptTextarea").value=rawTxt;
 if($("pubTermsEditToggleBtn"))$("pubTermsEditToggleBtn").style.display=isEd?"inline-flex":"none";
 syncPubTermsModalMode();
 if($("pubTermsModal"))$("pubTermsModal").classList.add("on");
}
function syncPubTermsModalMode(){
 if($("pubTermsView"))$("pubTermsView").style.display=pubTermsEditing?"none":"block";
 if($("pubTermsEditBox"))$("pubTermsEditBox").style.display=pubTermsEditing?"block":"none";
 if($("pubTermsSaveBtn"))$("pubTermsSaveBtn").style.display=pubTermsEditing?"inline-flex":"none";
 if($("pubTermsEditToggleBtn"))$("pubTermsEditToggleBtn").textContent=pubTermsEditing?"Ver vista previa":"✎ Editar";
 if(!pubTermsEditing&&$("pubTermsView")&&$("ptTextarea"))$("pubTermsView").textContent=resolvePublicTermsText($("ptTextarea").value.trim()||defaultPublicTerms());
}
function togglePubTermsEdit(){
 pubTermsEditing=!pubTermsEditing;
 if(pubTermsEditing&&$("ptTextarea")&&!$("ptTextarea").value.trim())$("ptTextarea").value=defaultPublicTerms();
 syncPubTermsModalMode();
}
function resetPubTermsDraft(){
 if($("ptTextarea"))$("ptTextarea").value=defaultPublicTerms();
 toast("Plantilla restaurada con variables automáticas");
}
function savePubTerms(){
 db.look.terms=$("ptTextarea")?$("ptTextarea").value.trim():"";
 save();
 pubTermsEditing=false;
 if($("pubTermsView"))$("pubTermsView").textContent=resolvePublicTermsText(db.look.terms||defaultPublicTerms());
 syncPubTermsModalMode();
 toast("Términos y condiciones guardados ✓");
}
function closePubTermsModal(){
 pubTermsEditing=false;
 if($("pubTermsModal"))$("pubTermsModal").classList.remove("on");
}
function renderPublicAll(){
 var p=priceInfo();
 var isEd=pubAdminEditMode&&canUsePubAdmin();
 if($("pubBrand"))$("pubBrand").innerHTML=esc(db.settings.name)+' <span>|</span> Catálogo';
 var rawK=String(db.look.pubKicker||"").trim();
 var effK=(!rawK||rawK==="Catálogo personalizado")?pubCurrentMonthKicker():rawK;
 if($("pubHeroKicker"))$("pubHeroKicker").textContent="[ "+effK.toUpperCase()+" ]";
 if($("pubHeroSub")){
  var defSub="Explora nuestros productos, marca tus favoritos con ♡ o compara opciones lado a lado con ⇄.";
  var rawSub=String(db.look.pubSub||"").trim();
  var customSub=(rawSub&&rawSub!==defSub)?rawSub:"";
  $("pubHeroSub").textContent=customSub;
  $("pubHeroSub").style.display=customSub?"":"none";
 }
 if($("pubHeroPhrase"))renderStickerPhrase($("pubHeroPhrase"),$("pubHeroPhrase").textContent||"Piezas hechas a tu medida");
 var visAll=allCatalogProducts(false);
 var depPct=50;
 if(db.settings&&db.settings.quoteDefaults&&+db.settings.quoteDefaults.dep>0)depPct=Math.round(+db.settings.quoteDefaults.dep);
 else if(visAll.length){
  var depCounts={};
  visAll.forEach(function(it){var dv=Math.round(+it.dep||0);if(dv>0)depCounts[dv]=(depCounts[dv]||0)+1});
  var bestK="",bestC=0;
  Object.keys(depCounts).forEach(function(k){if(depCounts[k]>bestC){bestC=depCounts[k];bestK=k}});
  if(bestK)depPct=+bestK;
 }
 if($("pcSpecDep"))$("pcSpecDep").textContent=(db.look.dep!==false)?(depPct+"%"):"Al entregar";
 var dayNums=visAll.filter(function(it){return !(it.tech==="service"||it.isService)&&+it.days>0}).map(function(it){return Math.round(+it.days)});
 if($("pcSpecDays")){
  if(dayNums.length){
   var minD=Math.min.apply(null,dayNums),maxD=Math.max.apply(null,dayNums);
   $("pcSpecDays").textContent=(minD===maxD)?(minD+(minD===1?" día":" días")):(minD+" a "+maxD+" días");
  }else $("pcSpecDays").textContent="Según pieza";
 }
 if($("pcSpecPrices"))$("pcSpecPrices").textContent=p.t||"Vigentes";
 if($("pcSpecOrder"))$("pcSpecOrder").textContent="A tu medida · WhatsApp";
 if($("pubEditHeroBtn"))$("pubEditHeroBtn").style.display=isEd?"inline-flex":"none";
 if($("pubEditComboBtn"))$("pubEditComboBtn").style.display=isEd?"inline-flex":"none";
 if($("pubEditFaqBtn"))$("pubEditFaqBtn").style.display=isEd?"inline-flex":"none";
 if($("pubEditPodBtn"))$("pubEditPodBtn").style.display=isEd?"inline-flex":"none";
 var dateStr=parseLocalDate(db.look.date).toLocaleDateString("es-MX",{day:"2-digit",month:"long",year:"numeric"});
 var isRetailOnly=(db.look.saleMode!=="wholesale");
 var promo=String(db.look.pubPromo||"").trim();
 if(isRetailOnly&&/mayoreo|volumen/i.test(promo))promo="";
 if($("pubPromoWrap"))$("pubPromoWrap").style.display=promo?"block":"none";
 if($("pubPromoTxt"))$("pubPromoTxt").textContent=promo;
 var ban=$("pubBanner");
 if(p.c==="ok"){ban.classList.remove("on");ban.textContent=""}
 else{ban.classList.add("on");ban.textContent=p.c==="wn"?"Los precios están próximos a revisión. Confirma el precio final por WhatsApp.":"Los precios pueden variar por actualización pendiente. Confirma el precio final por WhatsApp."}
 var validFavs=pubFavs.filter(function(fid){var pr=findCatalogProductById(fid);return !!(pr&&pr.vis!==false)});
 if(pubCat==="favs"&&!validFavs.length)pubCat="all";
 if($("pubFavBtn"))$("pubFavBtn").classList.toggle("fav-act",pubCat==="favs");
 if($("pubFavCnt")){$("pubFavCnt").textContent=validFavs.length;$("pubFavCnt").classList.toggle("on",validFavs.length>0)}
 if(pubCat!=="favs")pubCat="all";
 if($("pubFooterMain"))$("pubFooterMain").innerHTML=
  '<div class="pc-foot-hero">'+
   '<div class="pc-foot-h1">No solo personalizamos objetos.</div>'+
   '<div class="pc-foot-h1 pc-foot-grad">Hacemos tus ideas realidad.</div>'+
   '<div class="pc-foot-tag mono">DISEÑO · PRECISIÓN · DETALLE</div>'+
  '</div>'+
  '<p class="pc-foot-sub"><b>'+esc(db.settings.name)+'</b> · Pedidos y atención personalizada por WhatsApp.</p>';
 if($("pubFooterBottom"))$("pubFooterBottom").textContent=(db.settings.name||"Nothink")+" · Catálogo oficial";
 if($("pubFooterMeta"))$("pubFooterMeta").innerHTML=
  '<button class="pub-price-lnk" type="button" '+(isEd?'title="Editar vigencia de precios" ':'')+'style="'+(isEd?'cursor:pointer':'cursor:default')+'" onclick="openPubPricesToSettings()"><span>Actualizado el <b class="mono" id="pubDate">'+esc(dateStr)+'</b></span><span class="bg '+p.c+'" id="pubStatus">'+esc(p.t)+'</span>'+(isEd?'<span class="pub-foot-ed-badge">✎</span>':'')+'</button>'+
  '<span>·</span><button type="button" onclick="openPubTermsModal('+(isEd?'true':'false')+')">Términos y condiciones'+(isEd?' <span class="pub-foot-ed-badge">✎</span>':'')+'</button>';
 updateCartBadges();
 updateCompareBar();
 syncPubAdminBar();
 renderPublicMaintState();
 syncPubWaFab();
 renderProfileAndRating();
 renderPublicAnnBanner();
 renderPublic();
 renderPublicFeatureBands();
 renderPublicCombos();
 renderPublicPortfolio();
 renderPublicMsgMarquee();
 renderPublicFaqs();
 renderPublicPodium();
 renderPublicReviews();
}
function syncPubWaFab(){
 var fab=$("pubWaFab"),dock=$("pubFabDock");
 var inPub=document.body.classList.contains("pub");
 var maintBlock=isMaintScreenVisible();
 var showWa=(db.look.showWaFab!==false)&&inPub&&!maintBlock;
 if(fab)fab.classList.toggle("on",showWa);
 if(dock){
  dock.style.display=maintBlock?"none":"";
  dock.classList.toggle("cmp-up",pubCompare.length>0);
 }
 syncPubAdminBar();
}
/* =========================================================================
   v5.52 BURBUJA FLOTANTE COMPARTIR CATÁLOGO + QR + DESCARGA TARJETA QR
   ========================================================================= */
function openPubShareModal(){
 var url=getCatalogQrUrl();
 var brand=(db&&db.settings&&db.settings.name)||"Nothink";
 if($("pubShareTitle"))$("pubShareTitle").textContent="Catálogo "+brand;
 if($("pubShareSub"))$("pubShareSub").textContent="Escanea el código QR o comparte el enlace directo";
 if($("pubShareUrlTxt"))$("pubShareUrlTxt").textContent=url;
 if($("pubShareCopyBtn"))$("pubShareCopyBtn").textContent="📋 Copiar link";
 if($("pubShareQrImg"))$("pubShareQrImg").src=qrDataUrl(url,260);
 syncPwaInstallButtons();
 if($("pubShareModal"))$("pubShareModal").classList.add("on");
}
function closePubShareModal(){
 if($("pubShareModal"))$("pubShareModal").classList.remove("on");
}
function nativeShareCatalog(){
 var url=getCatalogQrUrl();
 var brand=(db&&db.settings&&db.settings.name)||"Nothink";
 var title="Catálogo "+brand;
 var text="Mira el catálogo de "+brand+" — piezas hechas a tu medida:";
 if(typeof trackCatalogEvent==="function")trackCatalogEvent("share_product",{id:"catalog",name:"Catálogo completo"});
 if(navigator.share){
  navigator.share({title:title,text:text,url:url}).then(function(){
   toast("Catálogo compartido ✓");
  }).catch(function(err){
   if(err&&err.name==="AbortError")return;
   copyTextSafe(text+" "+url,"Enlace copiado ✓");
  });
  return;
 }
 copyTextSafe(text+" "+url,"Enlace copiado ✓");
}
function copyCatalogFromModal(){
 var url=getCatalogQrUrl();
 copyTextSafe(url,"Enlace del catálogo copiado ✓");
 if($("pubShareCopyBtn")){
  $("pubShareCopyBtn").textContent="✓ ¡Copiado!";
  setTimeout(function(){if($("pubShareCopyBtn"))$("pubShareCopyBtn").textContent="📋 Copiar link"},1800);
 }
}
function downloadCatalogQrCard(){
 var url=getCatalogQrUrl();
 var brand=(db&&db.settings&&db.settings.name)||"Nothink";
 var cv=document.createElement("canvas");
 cv.width=720;cv.height=920;
 var ctx=cv.getContext("2d");
 var bg=ctx.createLinearGradient(0,0,720,920);
 bg.addColorStop(0,"#0a0c10");bg.addColorStop(1,"#141720");
 ctx.fillStyle=bg;ctx.fillRect(0,0,720,920);
 // Marco sutil obsidiana
 ctx.strokeStyle="rgba(255,255,255,0.14)";ctx.lineWidth=2;
 ctx.beginPath();ctx.roundRect(36,36,648,848,44);ctx.stroke();
 // Título
 ctx.fillStyle="#f8fafc";ctx.textAlign="center";
 ctx.font="800 42px Inter,Segoe UI,sans-serif";
 ctx.fillText("Catálogo "+brand,360,128);
 ctx.fillStyle="rgba(203,213,225,0.75)";
 ctx.font="500 22px Inter,Segoe UI,sans-serif";
 ctx.fillText("Escanea para ver productos y cotizar",360,168);
 // Cuadro blanco para QR
 ctx.fillStyle="#ffffff";
 ctx.beginPath();ctx.roundRect(120,215,480,480,36);ctx.fill();
 drawQrOnCtx(ctx,url,156,251,408,"#0b0d10");
 // Dominio inferior
 ctx.fillStyle="#f1f5f9";
 ctx.font="700 28px Inter,Segoe UI,sans-serif";
 ctx.fillText(url.replace(/^https?:\/\//i,""),360,770);
 ctx.fillStyle="rgba(148,163,184,0.72)";
 ctx.font="500 18px Inter,Segoe UI,sans-serif";
 ctx.fillText("Grabado Láser · Impresión 3D · Stickers · Servicios",360,818);
 var a=document.createElement("a");
 a.href=cv.toDataURL("image/png");
 a.download="QR-Catalogo-"+brand.replace(/[^a-z0-9]/gi,"")+".png";
 a.click();
 toast("Tarjeta QR descargada ✓");
}
function waPubCustomIdea(){
 var txt="Hola "+db.settings.name+", tengo una idea personalizada que me gustaría cotizar contigo. ¿Me puedes orientar?";
 db.requests.unshift({id:uid(),date:new Date().toLocaleDateString("es-MX"),client:"Cliente catálogo",product:"Idea personalizada",phone:"Por WhatsApp",notes:"Botón flotante del catálogo",status:"Nueva"});
 save();
 window.open("https://wa.me/"+formatWa(db.settings.wa)+"?text="+encodeURIComponent(txt),"_blank");
 toast("Abriendo WhatsApp");
}
function toggleSwEl(id){
 var el=$(id);if(el)el.classList.toggle("on");
}
/* EDICIÓN EN VIVO EN MODO ADMIN (SIN SALIR DEL CATÁLOGO) */
function openPubLookModal(){
 var rawK=String(db.look.pubKicker||"").trim();
 if($("plKicker"))$("plKicker").value=(rawK==="Catálogo personalizado")?"":rawK;
 if($("plSub"))$("plSub").value=db.look.pubSub||"";
 if($("plPhraseMode"))$("plPhraseMode").value=db.look.pubPhraseMode||"auto";
 if($("plPhrases"))$("plPhrases").value=db.look.pubPhrases||"";
 if($("plTickerMsgs"))$("plTickerMsgs").value=db.look.pubTickerMsgs||"";
 if($("plMarqueeSpeed"))$("plMarqueeSpeed").value=String(getPubMarqueeDur());
 if($("plPromo"))$("plPromo").value=db.look.pubPromo||"";
 if($("swPlDep"))$("swPlDep").classList.toggle("on",db.look.dep!==false);
 if($("swPlPod"))$("swPlPod").classList.toggle("on",db.look.showPodium!==false);
 if($("swPlPort"))$("swPlPort").classList.toggle("on",db.look.showPortfolio!==false);
 if($("swPlWaFab"))$("swPlWaFab").classList.toggle("on",db.look.showWaFab!==false);
 var dateStr=parseLocalDate(db.look.date).toLocaleDateString("es-MX",{day:"2-digit",month:"long",year:"numeric"});
 if($("plPriceDateLbl"))$("plPriceDateLbl").textContent="Actualizado el "+dateStr;
 if($("pubLookModal"))$("pubLookModal").classList.add("on");
}
function closePubLookModal(){if($("pubLookModal"))$("pubLookModal").classList.remove("on")}
function touchPricesTodayFromPub(){
 db.look.date=new Date().toISOString().slice(0,10);
 save();
 var dateStr=parseLocalDate(db.look.date).toLocaleDateString("es-MX",{day:"2-digit",month:"long",year:"numeric"});
 if($("plPriceDateLbl"))$("plPriceDateLbl").textContent="Actualizado el "+dateStr;
 renderPublicAll();
 toast("Fecha de precios actualizada a hoy");
}
function savePubLookModal(){
 db.look.pubKicker=$("plKicker")?$("plKicker").value.trim():"";
 db.look.pubSub=($("plSub")?$("plSub").value.trim():"")||"Explora nuestros productos, marca tus favoritos con ♡ o compara opciones lado a lado con ⇄.";
 db.look.pubPhraseMode=$("plPhraseMode")?$("plPhraseMode").value:"auto";
 db.look.pubPhrases=$("plPhrases")?$("plPhrases").value:"";
 if($("plTickerMsgs"))db.look.pubTickerMsgs=$("plTickerMsgs").value;
 if($("plMarqueeSpeed"))db.look.pubMarqueeSpeed=+$("plMarqueeSpeed").value||26;
 db.look.pubPromo=$("plPromo")?$("plPromo").value.trim():"";
 db.look.dep=$("swPlDep")?$("swPlDep").classList.contains("on"):true;
 db.look.showPodium=$("swPlPod")?$("swPlPod").classList.contains("on"):true;
 db.look.showPortfolio=$("swPlPort")?$("swPlPort").classList.contains("on"):true;
 db.look.showWaFab=$("swPlWaFab")?$("swPlWaFab").classList.contains("on"):true;
 save();closePubLookModal();renderPublicAll();startPubPhraseCycle();
 if(typeof renderAppearance==="function")renderAppearance();
 toast("Portada del catálogo actualizada");
}
var faqDraft=[];
function renderPublicFaqs(){
 var listEl=$("pubFaqList"),wrap=$("pubFaqWrap");if(!listEl)return;
 var isEd=pubAdminEditMode&&canUsePubAdmin();
 var isRetailOnly=(db.look.saleMode!=="wholesale");
 var list=(Array.isArray(db.look.faqs)&&db.look.faqs.length)?db.look.faqs:defaultPublicFaqs();
 var vis=list.filter(function(f){
  if(isRetailOnly&&(f.wholesale||/mayoreo|volumen/i.test((f.q||"")+" "+(f.a||""))))return false;
  return true;
 });
 if(wrap)wrap.style.display=(vis.length||isEd)?"block":"none";
 listEl.innerHTML=vis.length?vis.map(function(f){
  return '<div class="faq-item"><button class="faq-q" type="button" onclick="toggleFaq(this)"><span>'+esc(f.q)+'</span><i>+</i></button><div class="faq-a">'+esc(f.a)+'</div></div>';
 }).join(""):'<div class="emp" style="background:none">No hay preguntas frecuentes publicadas.</div>';
}
function openPubFaqModal(){
 var src=(Array.isArray(db.look.faqs)&&db.look.faqs.length)?db.look.faqs:defaultPublicFaqs();
 faqDraft=src.map(function(f){return {id:f.id||uid(),q:f.q||"",a:f.a||"",wholesale:!!f.wholesale}});
 renderPubFaqEdList();
 if($("pubFaqModal"))$("pubFaqModal").classList.add("on");
}
function closePubFaqModal(){if($("pubFaqModal"))$("pubFaqModal").classList.remove("on")}
function renderPubFaqEdList(){
 var box=$("pubFaqEdList");if(!box)return;
 box.innerHTML=faqDraft.map(function(f,idx){
  return '<div class="faq-ed-row">'+
   '<div class="faq-ed-top"><span>Pregunta '+(idx+1)+'</span><button class="alnk" style="color:#f87171" type="button" onclick="delPubFaqDraft('+idx+')">Eliminar</button></div>'+
   '<input class="fd" value="'+esc(f.q)+'" oninput="faqDraft['+idx+'].q=this.value">'+
   '<textarea class="fd" style="min-height:60px" oninput="faqDraft['+idx+'].a=this.value">'+esc(f.a)+'</textarea>'+
  '</div>';
 }).join("")||'<div class="ss">Aún no hay preguntas. Toca "+ Agregar pregunta".</div>';
}
function addPubFaqDraft(){
 faqDraft.push({id:uid(),q:"",a:"",wholesale:false});
 renderPubFaqEdList();
}
function delPubFaqDraft(idx){
 faqDraft.splice(idx,1);
 renderPubFaqEdList();
}
function savePubFaqModal(){
 var cleaned=faqDraft.map(function(f){return {id:f.id||uid(),q:String(f.q||"").trim(),a:String(f.a||"").trim(),wholesale:!!f.wholesale}}).filter(function(f){return f.q&&f.a});
 db.look.faqs=cleaned;
 save();closePubFaqModal();renderPublicFaqs();
 toast("Preguntas frecuentes guardadas");
}
var pmPerksDraft=[];
function openPubPodiumModal(){
 if($("pmSeason"))$("pmSeason").value=db.look.podiumSeason||"Temporada actual";
 if($("pmMinOrder"))$("pmMinOrder").value=db.look.podiumMinOrder!=null?db.look.podiumMinOrder:200;
 if($("pmBenefit"))$("pmBenefit").value=db.look.podiumBenefit||"";
 pmPerksDraft=Array.isArray(db.look.podiumPerks)?db.look.podiumPerks.slice():[];
 renderPmPerks();
 if($("pubPodiumModal"))$("pubPodiumModal").classList.add("on");
}
function closePubPodiumModal(){if($("pubPodiumModal"))$("pubPodiumModal").classList.remove("on")}
function renderPmPerks(){
 var box=$("pmPerkGrid");if(!box)return;
 box.innerHTML=PODIUM_PERK_OPTIONS.map(function(pk,idx){
  var on=pmPerksDraft.indexOf(pk)>=0;
  return '<button type="button" class="perk-pill'+(on?' on':'')+'" onclick="togglePmPerk('+idx+')">'+(on?'✓ ':'+ ')+esc(pk)+'</button>';
 }).join("");
}
function togglePmPerk(idx){
 var pk=PODIUM_PERK_OPTIONS[idx];if(!pk)return;
 var pos=pmPerksDraft.indexOf(pk);
 if(pos>=0)pmPerksDraft.splice(pos,1);else pmPerksDraft.push(pk);
 renderPmPerks();
}
function savePubPodiumModal(){
 db.look.podiumSeason=($("pmSeason")?$("pmSeason").value.trim():"")||"Temporada actual";
 db.look.podiumMinOrder=Math.max(0,+$("pmMinOrder").value||0);
 db.look.podiumPerks=pmPerksDraft.slice();
 db.look.podiumBenefit=$("pmBenefit")?$("pmBenefit").value.trim():"";
 save();closePubPodiumModal();renderPublicPodium();
 if(typeof renderAppearance==="function")renderAppearance();
 toast("Beneficios Top 3 guardados");
}
function openPubMirrorModal(){
 var sv=db.services||seed.services;
 if($("pmirBase"))$("pmirBase").value=sv.mirrorBase!=null?sv.mirrorBase:450;
 if($("pmirVinyl"))$("pmirVinyl").value=sv.mirrorVinyl!=null?sv.mirrorVinyl:140;
 if($("pmirLed"))$("pmirLed").value=sv.mirrorLed!=null?sv.mirrorLed:160;
 if($("pubMirrorModal"))$("pubMirrorModal").classList.add("on");
}
function closePubMirrorModal(){if($("pubMirrorModal"))$("pubMirrorModal").classList.remove("on")}
function savePubMirrorModal(){
 if(!db.services)db.services=JSON.parse(JSON.stringify(seed.services));
 db.services.mirrorBase=Math.max(0,+$("pmirBase").value||0);
 db.services.mirrorVinyl=Math.max(0,+$("pmirVinyl").value||0);
 db.services.mirrorLed=Math.max(0,+$("pmirLed").value||0);
 save();closePubMirrorModal();renderPublic();
 if(typeof fillSettings==="function")fillSettings();
 toast("Tarifas de Renta de Espejo actualizadas");
}
/* PORTAFOLIO / BANNER FULL-BLEED DE FOTOS DE LADO A LADO + CINTA DE MENSAJES SINCRONIZADA (v5.88) */
var portDraftImg="",activePortItem=null,portProdChoices=[],pubHeroSlideTimer=null;
function stopPubHeroSlide(){
 if(pubHeroSlideTimer){clearInterval(pubHeroSlideTimer);pubHeroSlideTimer=null}
}
function getPubMarqueeDur(){
 var v=+(db&&db.look&&db.look.pubMarqueeSpeed)||26;
 return (v===38||v===17)?v:26;
}
function syncPubMarqueeSpeed(){
 var dur=getPubMarqueeDur()+"s";
 if($("pubHeroStage"))$("pubHeroStage").style.setProperty("--pub-marquee-dur",dur);
 if($("pubMsgMarquee"))$("pubMsgMarquee").style.setProperty("--pub-marquee-dur",dur);
}
function renderHeroBannerMarquee(strip,srcList){
 if(!strip||!srcList.length){if(strip)strip.innerHTML="";return}
 var base=[];
 var minPanels=6;
 while(base.length<minPanels){
  for(var i=0;i<srcList.length&&base.length<Math.max(minPanels,srcList.length);i++){
   base.push(srcList[i]);
  }
  if(base.length>=srcList.length&&base.length>=minPanels)break;
 }
 var loop=base.concat(base);
 strip.innerHTML='<div class="pc-hero-bg-track">'+loop.map(function(it){
  var cap=String(it.title||"Trabajo personalizado").trim();
  return '<div class="pc-hero-bg-slide"><img src="'+it.img+'" alt="'+esc(cap)+'" decoding="async"></div>';
 }).join("")+'</div><div class="pc-hero-scrim" aria-hidden="true"></div>';
}
function renderPublicMsgMarquee(){
 var bar=$("pubMsgMarquee"),track=$("pubMsgTrack");
 if(!bar||!track)return;
 syncPubMarqueeSpeed();
 var customRaw=String((db.look&&db.look.pubTickerMsgs)||"").trim();
 var msgs=[];
 if(customRaw){
  msgs=customRaw.split(/\r?\n/).map(function(x){return x.trim()}).filter(Boolean);
 }
 if(!msgs.length){
  var depTxt=($("pcSpecDep")&&$("pcSpecDep").textContent)||"50%";
  var daysTxt=($("pcSpecDays")&&$("pcSpecDays").textContent)||"Según pieza";
  var prTxt=($("pcSpecPrices")&&$("pcSpecPrices").textContent)||"Precios vigentes";
  msgs=[
   (db.look&&db.look.dep!==false)?("💳 Anticipo "+depTxt+" al confirmar"):"💳 Pago al entregar",
   "🚀 Entrega estimada: "+daysTxt,
   "🏷️ "+prTxt,
   "✨ Piezas 100% personalizadas a tu medida",
   "🎨 Vista previa digital antes de fabricar",
   "💬 Cotiza directo por WhatsApp"
  ];
 }
 var base=[];
 while(base.length<6){
  for(var i=0;i<msgs.length;i++)base.push(msgs[i]);
  if(msgs.length>=6)break;
 }
 var loop=base.concat(base);
 track.innerHTML=loop.map(function(m){
  return '<span class="pc-msg-item">'+esc(m)+'</span><span class="pc-msg-sep" aria-hidden="true"></span>';
 }).join("");
}
function onPubMsgMarqueeClick(){
 if(pubAdminEditMode&&canUsePubAdmin())openPubLookModal();
}
function renderPublicPortfolio(){
 var wrap=$("pubPortfolioWrap"),strip=$("pubPortfolioStrip"),stage=$("pubHeroStage"),mgr=$("pubHeroPortMgr");
 if(!wrap||!strip)return;
 stopPubHeroSlide();
 syncPubMarqueeSpeed();
 var isEd=pubAdminEditMode&&canUsePubAdmin();
 var list=Array.isArray(db.portfolio)?db.portfolio.filter(function(it){return it&&it.img}):[];
 var enabled=db.look.showPortfolio!==false;
 var srcList=(enabled&&list.length)?list:[];
 if(!srcList.length&&enabled){
  var fallbackProds=allCatalogProducts(false).filter(function(p){
   return (p.img||(Array.isArray(p.imgs)&&p.imgs[0]));
  }).slice(0,8);
  srcList=fallbackProds.map(function(p){
   return {id:p.id,title:p.name||"Destacado",img:p.img||p.imgs[0]};
  });
 }
 var hasBg=srcList.length>0;
 wrap.style.display=hasBg?"block":"none";
 if(stage){
  stage.classList.toggle("has-bg",hasBg);
 }
 if($("pubAddPortBtn"))$("pubAddPortBtn").style.display=isEd?"inline-flex":"none";
 if(mgr){
  if(isEd&&list.length){
   mgr.style.display="inline-flex";
   mgr.innerHTML='<span style="font-size:10.5px;font-weight:800;padding:0 4px">Banner ('+list.length+'):</span>'+list.map(function(it){
    return '<span class="pub-hero-port-chip" title="'+esc(it.title||"Foto")+'">'+
     '<img src="'+it.img+'" alt="">'+
     '<button type="button" title="Quitar del banner" onclick="event.stopPropagation();delPortItem(\''+it.id+'\')">×</button></span>';
   }).join("");
  }else{
   mgr.style.display="none";mgr.innerHTML="";
  }
 }
 if(!hasBg){
  strip.innerHTML="";
  return;
 }
 renderHeroBannerMarquee(strip,srcList);
}
function renderPortProdPicker(){
 var wrap=$("portProdPickWrap"),grid=$("portProdPickGrid");
 if(!wrap||!grid)return;
 var seen={};portProdChoices=[];
 allCatalogProducts(true).forEach(function(p){
  var arr=(Array.isArray(p.imgs)&&p.imgs.length)?p.imgs:(p.img?[p.img]:[]);
  arr.forEach(function(im){
   if(!im||seen[im])return;
   seen[im]=true;
   portProdChoices.push({img:im,title:p.name||"Producto"});
  });
 });
 if(!portProdChoices.length){wrap.style.display="none";grid.innerHTML="";return}
 wrap.style.display="block";
 var activeImgs={};
 (db.portfolio||[]).forEach(function(it){if(it&&it.img)activeImgs[it.img]=true});
 grid.innerHTML=portProdChoices.map(function(c,idx){
  var isOn=!!activeImgs[c.img];
  return '<button class="port-prod-pick'+(isOn?' on':'')+'" type="button" title="'+esc(c.title)+'" onclick="togglePortFromProd('+idx+')">'+
   '<img src="'+c.img+'" alt="'+esc(c.title)+'" loading="lazy">'+
   (isOn?'<span class="port-prod-chk" aria-hidden="true">✓</span>':'')+
  '</button>';
 }).join("");
}
function togglePortFromProd(idx){
 var c=portProdChoices[idx];if(!c||!c.img)return;
 if(!Array.isArray(db.portfolio))db.portfolio=[];
 var existing=-1;
 for(var i=0;i<db.portfolio.length;i++){
  if(db.portfolio[i]&&db.portfolio[i].img===c.img){existing=i;break}
 }
 if(existing>=0){
  db.portfolio.splice(existing,1);
  toast("Foto quitada del banner");
 }else{
  db.portfolio.unshift({id:uid(),title:c.title||"Producto",sec:"laser",img:c.img});
  db.look.showPortfolio=true;
  toast("Foto agregada al banner ✓");
 }
 save();renderPublicPortfolio();renderPortModalList();renderPortProdPicker();
}
function renderPortModalList(){
 var mgr=$("portModalMgr"),box=$("portModalList");if(!mgr||!box)return;
 var list=Array.isArray(db.portfolio)?db.portfolio:[];
 mgr.style.display=list.length?"block":"none";
 box.innerHTML=list.map(function(it){
  return '<div class="port-mgr-item"><img src="'+it.img+'" alt="'+esc(it.title||"Foto")+'">'+
   '<button class="port-mgr-del" type="button" title="Quitar del banner" onclick="event.stopPropagation();delPortItem(\''+it.id+'\')">×</button></div>';
 }).join("");
}
function openPortAddModal(){
 portDraftImg="";
 if($("paTitle"))$("paTitle").value="";
 if($("paSec"))$("paSec").value="laser";
 if($("portFileIn"))$("portFileIn").value="";
 if($("portPreviewBox"))$("portPreviewBox").innerHTML='<span style="font-size:12.5px;font-weight:700;color:var(--m)">+ Toca para elegir foto nueva</span>';
 renderPortModalList();
 renderPortProdPicker();
 if($("portAddModal"))$("portAddModal").classList.add("on");
}
function closePortAddModal(){if($("portAddModal"))$("portAddModal").classList.remove("on")}
function handlePortImgUpload(e){
 var f=e&&e.target&&e.target.files&&e.target.files[0];if(!f)return;
 e.target.value="";
 openImgCropper(f,{aspect:"16:9",storageFolder:"portfolio",title:"Acomodar foto del banner"},function(data){
  portDraftImg=data;
  if($("portPreviewBox"))$("portPreviewBox").innerHTML='<img src="'+portDraftImg+'" alt="Vista previa">';
 });
}
function savePortItem(){
 if(!portDraftImg)return toast("Elige primero una foto");
 var title=($("paTitle")?$("paTitle").value.trim():"")||"Trabajo personalizado";
 var sec=$("paSec")?$("paSec").value:"laser";
 if(!Array.isArray(db.portfolio))db.portfolio=[];
 db.portfolio.unshift({id:uid(),title:title,sec:sec,img:portDraftImg});
 db.look.showPortfolio=true;
 portDraftImg="";
 if($("paTitle"))$("paTitle").value="";
 if($("portPreviewBox"))$("portPreviewBox").innerHTML='<span style="font-size:12.5px;font-weight:700;color:var(--m)">+ Toca para elegir foto nueva</span>';
 save();renderPublicPortfolio();renderPortModalList();renderPortProdPicker();
 toast("Foto agregada al banner ✓");
}
function delPortItem(id){
 confirmAction("Eliminar foto","¿Quitar esta foto del banner de portada?","Eliminar foto",function(){
  db.portfolio=(db.portfolio||[]).filter(function(x){return x.id!==id});
  save();renderPublicPortfolio();renderPortModalList();renderPortProdPicker();toast("Foto eliminada del banner");
 });
}
function openPortView(id){
 var it=(db.portfolio||[]).filter(function(x){return x.id===id})[0];if(!it)return;
 activePortItem=it;
 var s=PUB_SECTIONS.filter(function(x){return x.k===it.sec})[0];
 if($("pvImg"))$("pvImg").src=it.img;
 if($("pvSec"))$("pvSec").textContent=s?s.name:"Personalizado";
 if($("pvTitle"))$("pvTitle").textContent=it.title||"Trabajo realizado";
 if($("portViewModal"))$("portViewModal").classList.add("on");
}
function closePortViewModal(){activePortItem=null;if($("portViewModal"))$("portViewModal").classList.remove("on")}
function waPortSimilar(){
 var it=activePortItem;if(!it)return;
 var txt="Hola "+db.settings.name+", vi en tu portafolio \""+(it.title||"un trabajo realizado")+"\" y me gustaría cotizar algo similar personalizado.";
 db.requests.unshift({id:uid(),date:new Date().toLocaleDateString("es-MX"),client:"Cliente catálogo",product:"Similar a: "+(it.title||"Portafolio"),phone:"Por WhatsApp",notes:"Desde galería de trabajos realizados",status:"Nueva"});
 save();closePortViewModal();
 window.open("https://wa.me/"+formatWa(db.settings.wa)+"?text="+encodeURIComponent(txt),"_blank");
 toast("Abriendo WhatsApp");
}
function scrollToCombos(){var el=$("pubCombosWrap");if(el)el.scrollIntoView({behavior:"smooth",block:"start"})}
function renderPublicCombos(){
 var wrap=$("pubCombosWrap"),grid=$("pubCombosGrid");if(!wrap||!grid)return;
 var isEd=pubAdminEditMode&&canUsePubAdmin();
 var list=(db.combos||[]).filter(function(cb){return isEd||cb.vis});
 wrap.style.display=(list.length||isEd)?"block":"none";
 if(!list.length){grid.innerHTML='<div class="emp" style="grid-column:1/-1;background:none">Aún no hay combos publicados. Toca "✎ + Agregar combo" arriba.</div>';return}
 var cur=getPubCurrency(),codeTag=cur!=="MXN"?(" "+cur):"";
 grid.innerHTML=list.map(function(cb){
  var reg=comboRegularPrice(cb.prodIds),saveAmt=Math.max(0,reg-(+cb.price||0)),pct=reg>0?Math.round((saveAmt/reg)*100):0;
  var prods=(cb.prodIds||[]).map(function(pid){return db.products.filter(function(x){return x.id===pid})[0]}).filter(Boolean);
  var cover=cb.img||(prods[0]&&prods[0].img)||"";
  var admRow=isEd?('<div class="pp-adm-row"><button type="button" onclick="event.stopPropagation();openCombo(\''+cb.id+'\')">✎ Editar</button><button type="button" onclick="event.stopPropagation();togglePubComboVis(\''+cb.id+'\')">'+(cb.vis?'Ocultar':'Mostrar')+'</button><button class="del" type="button" onclick="event.stopPropagation();delCombo(\''+cb.id+'\')">×</button></div>'):"";
  return '<article class="combo-card'+(isEd&&!cb.vis?' adm-hidden':'')+'">'+
  '<div class="combo-im">'+(saveAmt>0?'<span class="combo-save">Ahorras '+mx(saveAmt)+(pct?' (−'+pct+'%)':'')+'</span>':'')+
  (isEd&&!cb.vis?'<span class="pp-hid-tag">Oculto</span>':'')+
  (cover?'<img src="'+cover+'" alt="'+esc(cb.name)+'" loading="lazy" decoding="async">':'<span style="font-size:32px">🎁</span>')+'</div>'+
  '<div><h3 style="margin:0 0 5px;font-size:16px">'+esc(cb.name)+'</h3>'+
  (cb.desc?'<p style="margin:0 0 10px;color:var(--m);font-size:12.5px;line-height:1.5">'+esc(cb.desc)+'</p>':'')+
  '<div class="combo-items">'+prods.map(function(p){return '<span>✓ '+esc(p.name)+'</span>'}).join("")+'</div></div>'+
  '<div style="display:flex;align-items:flex-end;justify-content:space-between;gap:10px;margin-top:auto;padding-top:6px">'+
  '<div><div class="ppr">'+(reg>+cb.price?'<span class="old-pr">'+mx(reg)+'</span>':'')+mx(cb.price)+codeTag+'</div>'+
  '<div style="color:var(--m);font-size:10.5px">Entrega '+cb.days+' días'+(db.look.dep?' · Anticipo '+mx(cb.price*cb.dep/100):'')+'</div></div>'+
  '<div style="display:flex;gap:6px"><button class="p2 sm" type="button" onclick="addComboToCart(\''+cb.id+'\')">+ Pedido</button><button class="p1 sm" type="button" onclick="waCombo(\''+cb.id+'\')">Pedir</button></div></div>'+admRow+'</article>';
 }).join("");
}
function addComboToCart(id){
 var cb=(db.combos||[]).filter(function(x){return x.id===id})[0];if(!cb)return;
 var existing=cart.filter(function(it){return it.prodId==="combo_"+cb.id})[0];
 if(existing)existing.qty+=1;
 else cart.push({id:uid(),prodId:"combo_"+cb.id,name:"Combo: "+cb.name,vr:"Paquete especial",qty:1,price:+cb.price||0,mode:"exact",dep:+cb.dep||50,days:+cb.days||3,notes:""});
 updateCartBadges();toast("Combo agregado a tu pedido 🎁");
}
function waCombo(id){
 var cb=(db.combos||[]).filter(function(x){return x.id===id})[0];if(!cb)return;
 var prods=(cb.prodIds||[]).map(function(pid){var p=db.products.filter(function(x){return x.id===pid})[0];return p?p.name:""}).filter(Boolean);
 var txt="Hola "+db.settings.name+", me interesa el paquete:\n\n🎁 "+cb.name+
 "\nIncluye: "+prods.join(" + ")+
 "\nPrecio combo: "+mx(cb.price)+(getPubCurrency()!=="MXN"?" "+getPubCurrency():"")+
 "\nEntrega estimada: "+cb.days+" días.";
 db.requests.unshift({id:uid(),date:new Date().toLocaleDateString("es-MX"),client:"Cliente catálogo",product:"Combo: "+cb.name,phone:"Por WhatsApp",notes:prods.join(" + "),status:"Nueva"});
 save();
 if(typeof trackCatalogEvent==="function")trackCatalogEvent("whatsapp_click",{id:"combo_"+cb.id,name:"Combo: "+cb.name});
 window.open("https://wa.me/"+formatWa(db.settings.wa)+"?text="+encodeURIComponent(txt),"_blank");
 toast("Solicitud de combo registrada");
}
function setPubCat(id){pubCat=id;renderPublicAll()}
function priceCardHtml(p){
 if(p.mode==="quote")return '<div class="ppr-blk"><span class="ppr-from">Precio</span><span class="ppr-num is-q">A cotizar</span></div>';
 var oldP=+p.oldPrice||0;
 var hasOld=(oldP>+p.price&&+p.price>0);
 if(p.mode==="from"){
  return '<div class="ppr-blk"><span class="ppr-from">Desde</span><span class="ppr-num">'+mx(p.price)+'</span></div>';
 }
 return '<div class="ppr-blk">'+(hasOld?'<span class="ppr-from old-pr">'+mx(oldP)+'</span>':'')+'<span class="ppr-num">'+mx(p.price)+'</span></div>';
}
var pubCardSlideTimer=null;
function startPubCardSlideshow(){
 if(pubCardSlideTimer){clearInterval(pubCardSlideTimer);pubCardSlideTimer=null}
 var decks=document.querySelectorAll("#pubProducts .pim.has-slides");
 if(!decks||!decks.length)return;
 pubCardSlideTimer=setInterval(function(){
  if(document.hidden||!document.body.classList.contains("pub"))return;
  var curDecks=document.querySelectorAll("#pubProducts .pim.has-slides");
  for(var d=0;d<curDecks.length;d++){
   (function(pim,stagger){
    setTimeout(function(){
     if(document.hidden||!document.body.classList.contains("pub")||!pim.isConnected)return;
     var slides=pim.querySelectorAll(".pim-slide");
     if(slides.length<2)return;
     var cur=+(pim.getAttribute("data-sidx")||0)%slides.length;
     var nxt=(cur+1)%slides.length;
     pim.setAttribute("data-sidx",String(nxt));
     for(var k=0;k<slides.length;k++)slides[k].classList.remove("is-prev");
     var prevEl=slides[cur],nextEl=slides[nxt];
     prevEl.classList.add("is-prev");
     prevEl.classList.remove("is-on");
     nextEl.classList.remove("is-on");
     void nextEl.offsetWidth;
     nextEl.classList.add("is-on");
     setTimeout(function(){if(prevEl&&prevEl.isConnected)prevEl.classList.remove("is-prev")},1150);
    },stagger);
   })(curDecks[d],(d%6)*220);
  }
 },5000);
}
/* =========================================================================
   v5.63 BANNER BORDE A BORDE + ANIMACIONES + CLIC CONFIGURABLE + COMBINACIONES EDITABLES
   ========================================================================= */
var banDraftCfg=null;
var DEFAULT_BAN_PRESETS=[
 {name:"Obsidiana",bg:"#14171f",txt:"#f8fafc",style:"gradient"},
 {name:"Esmeralda",bg:"#0f5132",txt:"#ecfdf5",style:"gradient"},
 {name:"Ámbar",bg:"#78350f",txt:"#fef3c7",style:"gradient"},
 {name:"Cobalto",bg:"#1e3a8a",txt:"#eff6ff",style:"gradient"},
 {name:"Vino",bg:"#7f1d1d",txt:"#fef2f2",style:"gradient"},
 {name:"Hueso claro",bg:"#f5f3ee",txt:"#18191d",style:"solid"}
];
function getBanPresets(){
 var cl=ensureCustomLists();
 if(Array.isArray(cl.banPresets))return cl.banPresets;
 return DEFAULT_BAN_PRESETS.slice();
}
function ensureBanPresetsEditable(){
 var cl=ensureCustomLists();
 if(!Array.isArray(cl.banPresets))cl.banPresets=JSON.parse(JSON.stringify(DEFAULT_BAN_PRESETS));
 return cl.banPresets;
}
function renderBanPresetPills(){
 var box=$("banPresetPills");if(!box)return;
 var list=getBanPresets();
 box.innerHTML=list.map(function(pr){
  return '<button class="perk-pill" type="button" onclick="applyBanPreset(\''+esc(pr.bg)+'\',\''+esc(pr.txt)+'\',\''+esc(pr.style||"gradient")+'\')">'+
   '<i style="width:10px;height:10px;border-radius:50%;display:inline-block;margin-right:5px;background:'+esc(pr.bg)+';border:1px solid rgba(128,128,140,.45)"></i>'+esc(pr.name)+'</button>';
 }).join("");
}
function openBanPresetModal(){
 if($("bpNewName"))$("bpNewName").value="";
 if($("bpNewBg"))$("bpNewBg").value=$("banBgColor")?$("banBgColor").value:"#14171f";
 if($("bpNewTxt"))$("bpNewTxt").value=$("banTxtColor")?$("banTxtColor").value:"#f8fafc";
 if($("bpNewStyle"))$("bpNewStyle").value=$("banStyle")?$("banStyle").value:"gradient";
 renderBanPresetList();
 if($("banPresetModal"))$("banPresetModal").classList.add("on");
}
function closeBanPresetModal(){if($("banPresetModal"))$("banPresetModal").classList.remove("on")}
function renderBanPresetList(){
 var box=$("banPresetList");if(!box)return;
 var list=getBanPresets();
 box.innerHTML=list.map(function(pr,idx){
  return '<div class="bp-ed-row">'+
   '<input type="color" title="Color de fondo" value="'+esc(pr.bg||"#14171f")+'" onchange="updateBanPreset('+idx+',\'bg\',this.value)">'+
   '<input type="color" title="Color de texto" value="'+esc(pr.txt||"#f8fafc")+'" onchange="updateBanPreset('+idx+',\'txt\',this.value)">'+
   '<input class="fd" value="'+esc(pr.name)+'" onchange="updateBanPreset('+idx+',\'name\',this.value)">'+
   '<button class="ic" type="button" style="width:32px;height:32px;color:var(--b)" onclick="delBanPreset('+idx+')">×</button>'+
  '</div>';
 }).join("")||'<div class="ss" style="text-align:center;padding:8px">Sin combinaciones guardadas.</div>';
}
function addBanPreset(){
 var nm=($("bpNewName")?$("bpNewName").value:"").trim();
 if(!nm)return toast("Escribe un nombre para la combinación");
 var arr=ensureBanPresetsEditable();
 arr.push({
  name:nm,
  bg:$("bpNewBg")?$("bpNewBg").value:"#14171f",
  txt:$("bpNewTxt")?$("bpNewTxt").value:"#f8fafc",
  style:$("bpNewStyle")?$("bpNewStyle").value:"gradient"
 });
 if($("bpNewName"))$("bpNewName").value="";
 save();renderBanPresetList();renderBanPresetPills();toast("Combinación guardada ✓");
}
function updateBanPreset(idx,k,val){
 var arr=ensureBanPresetsEditable();
 if(!arr[idx])return;
 if(k==="name"&&!String(val||"").trim()){renderBanPresetList();return toast("El nombre no puede quedar vacío")}
 arr[idx][k]=String(val).trim();
 save();renderBanPresetPills();
}
function delBanPreset(idx){
 var arr=ensureBanPresetsEditable();
 arr.splice(idx,1);
 save();renderBanPresetList();renderBanPresetPills();toast("Combinación eliminada");
}
function resetBanPresets(){
 var cl=ensureCustomLists();
 delete cl.banPresets;
 save();renderBanPresetList();renderBanPresetPills();toast("Combinaciones originales restauradas ✓");
}
function defaultBanCtaLabel(act){
 if(act==="wa")return "WhatsApp →";
 if(act==="url")return "Ver enlace →";
 if(act==="product")return "Ver producto →";
 if(act==="combos")return "Ver combos →";
 if(act==="contact")return "Ver contacto →";
 return "";
}
function getAnnBannerCfg(){
 var b=(db&&db.look&&db.look.annBanner)||{};
 var an=["shimmer","marquee","aurora","pulse","none"].indexOf(b.anim)>=0?b.anim:"shimmer";
 var act=["none","wa","url","product","combos","contact"].indexOf(b.clickAction)>=0?b.clickAction:(b.waCta?"wa":"none");
 return {
  enabled:!!b.enabled,
  badge:b.badge!=null?String(b.badge):"Aviso",
  text:b.text!=null?String(b.text):"",
  bgColor:/^#[0-9a-f]{6}$/i.test(b.bgColor||"")?b.bgColor:"#14171f",
  textColor:/^#[0-9a-f]{6}$/i.test(b.textColor||"")?b.textColor:"#f8fafc",
  style:(b.style==="gradient"||b.style==="glass")?b.style:"solid",
  anim:an,
  clickAction:act,
  ctaLabel:b.ctaLabel!=null?String(b.ctaLabel):"",
  waMsg:b.waMsg!=null?String(b.waMsg):"",
  clickUrl:b.clickUrl!=null?String(b.clickUrl):"",
  clickProdId:b.clickProdId!=null?String(b.clickProdId):"",
  waCta:act==="wa"
 };
}
function styleAnnBannerEl(bar,cfg){
 if(!bar)return;
 var bg=cfg.bgColor||"#14171f",tx=cfg.textColor||"#f8fafc";
 bar.style.color=tx;
 if(cfg.style==="gradient"){
  bar.style.background="linear-gradient(135deg, "+bg+" 0%, color-mix(in srgb, "+bg+" 72%, #ffffff) 100%)";
  bar.style.borderColor="rgba(255,255,255,.16)";
 }else if(cfg.style==="glass"){
  bar.style.background="color-mix(in srgb, "+bg+" 62%, transparent)";
  bar.style.borderColor="color-mix(in srgb, "+tx+" 22%, transparent)";
 }else{
  bar.style.background=bg;
  bar.style.borderColor="color-mix(in srgb, "+tx+" 16%, transparent)";
 }
 bar.classList.remove("anim-shimmer","anim-marquee","anim-aurora","anim-pulse","anim-none");
 bar.classList.add("anim-"+(cfg.anim||"shimmer"));
}
function applyAnnBarContent(bar,cfg,ids,fallbackTxt){
 if(!bar)return;
 var oldMq=bar.querySelector(".pub-ann-mq-track");
 if(oldMq)oldMq.remove();
 var badgeEl=$(ids.badge),txtEl=$(ids.txt),ctaEl=$(ids.cta);
 var bTxt=(cfg.badge||"").trim(),mTxt=(cfg.text||"").trim()||fallbackTxt||"";
 var hasAct=cfg.clickAction&&cfg.clickAction!=="none";
 var ctaTxt=hasAct?((cfg.ctaLabel||"").trim()||defaultBanCtaLabel(cfg.clickAction)):"";
 if(cfg.anim==="marquee"){
  if(badgeEl)badgeEl.style.display="none";
  if(txtEl)txtEl.style.display="none";
  if(ctaEl)ctaEl.style.display="none";
  var unit='<span class="pub-ann-mq-item">'+(bTxt?'<span class="pub-ann-badge">'+esc(bTxt)+'</span>':'')+'<span>'+esc(mTxt)+'</span>'+(ctaTxt?'<span class="pub-ann-cta">'+esc(ctaTxt)+'</span>':'')+'</span>';
  var tr=document.createElement("div");
  tr.className="pub-ann-mq-track";
  tr.innerHTML=unit+unit+unit+unit+unit+unit;
  bar.appendChild(tr);
 }else{
  if(badgeEl){badgeEl.textContent=bTxt;badgeEl.style.display=bTxt?"inline-flex":"none"}
  if(txtEl){txtEl.textContent=mTxt;txtEl.style.display="inline"}
  if(ctaEl){ctaEl.textContent=ctaTxt;ctaEl.style.display=ctaTxt?"inline-flex":"none"}
 }
}
function renderPublicAnnBanner(){
 var cfg=getAnnBannerCfg();
 var isEd=pubAdminEditMode&&canUsePubAdmin();
 var wrap=$("pubAnnWrap"),bar=$("pubAnnBar"),addWrap=$("pubAnnAddWrap");
 var show=cfg.enabled&&!!cfg.text.trim();
 if(wrap)wrap.style.display=show?"flex":"none";
 if(addWrap)addWrap.style.display=(!show&&isEd)?"flex":"none";
 if($("pubEditAnnBtn"))$("pubEditAnnBtn").style.display=(show&&isEd)?"inline-flex":"none";
 if(!show||!bar)return;
 styleAnnBannerEl(bar,cfg);
 bar.classList.toggle("is-click",cfg.clickAction!=="none");
 applyAnnBarContent(bar,cfg,{badge:"pubAnnBadge",txt:"pubAnnTxt",cta:"pubAnnCta"},"");
}
function onPubAnnClick(){
 var cfg=getAnnBannerCfg();
 if(pubAdminEditMode&&canUsePubAdmin()){openPubBannerModal();return}
 var act=cfg.clickAction||"none";
 if(act==="none")return;
 if(act==="wa"){
  var txt=(cfg.waMsg||"").trim()||("Hola "+(db.settings.name||"Nothink")+", vi el anuncio en tu catálogo: \""+cfg.text.trim()+"\". Me gustaría más información.");
  window.open("https://wa.me/"+formatWa(db.settings.wa)+"?text="+encodeURIComponent(txt),"_blank");
 }else if(act==="url"){
  var u=(cfg.clickUrl||"").trim();
  if(!u)return;
  if(!/^https?:\/\//i.test(u))u="https://"+u;
  window.open(u,"_blank","noopener,noreferrer");
 }else if(act==="product"){
  if(cfg.clickProdId&&findCatalogProductById(cfg.clickProdId))openDetail(cfg.clickProdId);
  else toast("Este producto ya no está visible");
 }else if(act==="combos"){
  scrollToCombos();
 }else if(act==="contact"){
  var ft=document.querySelector("#pubView .pft")||$("pubReviewsWrap");
  if(ft)ft.scrollIntoView({behavior:"smooth",block:"start"});
 }
}
function fillBanClickProdSelect(selectedId){
 var sel=$("banClickProd");if(!sel)return;
 var list=allCatalogProducts(false);
 sel.innerHTML='<option value="">Elige un producto o servicio...</option>'+list.map(function(p){
  return '<option value="'+esc(p.id)+'">'+esc(p.name)+'</option>';
 }).join("");
 sel.value=selectedId||"";
}
function onBanClickActionChange(){
 var act=$("banClickAction")?$("banClickAction").value:"none";
 var hasAct=act!=="none";
 if($("banClickExtraWrap"))$("banClickExtraWrap").style.display=hasAct?"grid":"none";
 if($("banWaMsgWrap"))$("banWaMsgWrap").style.display=(act==="wa")?"block":"none";
 if($("banUrlWrap"))$("banUrlWrap").style.display=(act==="url")?"block":"none";
 if($("banProdWrap"))$("banProdWrap").style.display=(act==="product")?"block":"none";
 updatePubBannerPreview();
}
function openPubBannerModal(){
 banDraftCfg=getAnnBannerCfg();
 renderBanPresetPills();
 fillBanClickProdSelect(banDraftCfg.clickProdId);
 if($("swBanEnabled"))$("swBanEnabled").classList.toggle("on",!!banDraftCfg.enabled);
 if($("banBadge"))$("banBadge").value=banDraftCfg.badge;
 if($("banText"))$("banText").value=banDraftCfg.text;
 if($("banStyle"))$("banStyle").value=banDraftCfg.style;
 if($("banAnim"))$("banAnim").value=banDraftCfg.anim||"shimmer";
 if($("banBgColor"))$("banBgColor").value=banDraftCfg.bgColor;
 if($("banBgHex"))$("banBgHex").value=banDraftCfg.bgColor;
 if($("banTxtColor"))$("banTxtColor").value=banDraftCfg.textColor;
 if($("banTxtHex"))$("banTxtHex").value=banDraftCfg.textColor;
 if($("banClickAction"))$("banClickAction").value=banDraftCfg.clickAction||"none";
 if($("banCtaLbl"))$("banCtaLbl").value=banDraftCfg.ctaLabel||"";
 if($("banWaMsg"))$("banWaMsg").value=banDraftCfg.waMsg||"";
 if($("banClickUrl"))$("banClickUrl").value=banDraftCfg.clickUrl||"";
 onBanClickActionChange();
 if($("pubBannerModal"))$("pubBannerModal").classList.add("on");
}
function closePubBannerModal(){
 if($("pubBannerModal"))$("pubBannerModal").classList.remove("on");
}
function toggleBanField(k){
 if(!banDraftCfg)banDraftCfg=getAnnBannerCfg();
 banDraftCfg[k]=!banDraftCfg[k];
 if(k==="enabled"&&$("swBanEnabled"))$("swBanEnabled").classList.toggle("on",banDraftCfg.enabled);
 updatePubBannerPreview();
}
function syncBanHex(which,val){
 var v=String(val||"").trim();
 if(/^#[0-9a-f]{6}$/i.test(v)){
  if(which==="bg"&&$("banBgColor"))$("banBgColor").value=v;
  if(which==="txt"&&$("banTxtColor"))$("banTxtColor").value=v;
  updatePubBannerPreview();
 }
}
function applyBanPreset(bg,txt,style){
 if($("banBgColor"))$("banBgColor").value=bg;
 if($("banBgHex"))$("banBgHex").value=bg;
 if($("banTxtColor"))$("banTxtColor").value=txt;
 if($("banTxtHex"))$("banTxtHex").value=txt;
 if($("banStyle")&&style)$("banStyle").value=style;
 updatePubBannerPreview();
}
function updatePubBannerPreview(){
 if(!banDraftCfg)banDraftCfg=getAnnBannerCfg();
 var act=$("banClickAction")?$("banClickAction").value:"none";
 var cfg={
  enabled:banDraftCfg.enabled,
  badge:$("banBadge")?$("banBadge").value:"",
  text:$("banText")?$("banText").value:"",
  style:$("banStyle")?$("banStyle").value:"solid",
  anim:$("banAnim")?$("banAnim").value:"shimmer",
  bgColor:$("banBgColor")?$("banBgColor").value:"#14171f",
  textColor:$("banTxtColor")?$("banTxtColor").value:"#f8fafc",
  clickAction:act,
  ctaLabel:$("banCtaLbl")?$("banCtaLbl").value:"",
  waCta:act==="wa"
 };
 if($("banBgHex"))$("banBgHex").value=cfg.bgColor;
 if($("banTxtHex"))$("banTxtHex").value=cfg.textColor;
 var bar=$("banPreviewBar");
 styleAnnBannerEl(bar,cfg);
 if(bar)bar.style.opacity=cfg.enabled?"1":".45";
 applyAnnBarContent(bar,cfg,{badge:"banPrevBadge",txt:"banPrevTxt",cta:"banPrevCta"},"Escribe aquí la frase de tu anuncio...");
}
function savePubBanner(){
 if(!banDraftCfg)banDraftCfg=getAnnBannerCfg();
 var txt=($("banText")?$("banText").value:"").trim();
 if(banDraftCfg.enabled&&!txt)return toast("Escribe la frase del anuncio antes de activarlo");
 var act=$("banClickAction")?$("banClickAction").value:"none";
 var urlVal=($("banClickUrl")?$("banClickUrl").value:"").trim();
 var prodVal=$("banClickProd")?$("banClickProd").value:"";
 if(banDraftCfg.enabled&&act==="url"&&!urlVal)return toast("Escribe el enlace de destino para el clic");
 if(banDraftCfg.enabled&&act==="product"&&!prodVal)return toast("Elige qué producto o servicio abrir al tocar el banner");
 db.look.annBanner={
  enabled:!!banDraftCfg.enabled,
  badge:($("banBadge")?$("banBadge").value:"").trim(),
  text:txt,
  style:$("banStyle")?$("banStyle").value:"solid",
  anim:$("banAnim")?$("banAnim").value:"shimmer",
  bgColor:$("banBgColor")?$("banBgColor").value:"#14171f",
  textColor:$("banTxtColor")?$("banTxtColor").value:"#f8fafc",
  clickAction:act,
  ctaLabel:($("banCtaLbl")?$("banCtaLbl").value:"").trim(),
  waMsg:($("banWaMsg")?$("banWaMsg").value:"").trim(),
  clickUrl:urlVal,
  clickProdId:prodVal,
  waCta:act==="wa"
 };
 save();closePubFeatureBandsModal();closePubBannerModal();renderPublicAnnBanner();
 toast(db.look.annBanner.enabled?"Banner de anuncios publicado ✓":"Banner desactivado");
}
/* MODO MANTENIMIENTO DEL CATÁLOGO */
var maintDraft=null,maintClientPreview=false;
function getMaintCfg(){
 var m=(db&&db.look&&db.look.maint)||{};
 return {
  enabled:!!m.enabled,
  title:m.title!=null&&String(m.title).trim()?String(m.title):"Catálogo en mantenimiento",
  message:m.message!=null&&String(m.message).trim()?String(m.message):"Estamos actualizando nuestros productos y precios para atenderte mejor.",
  eta:m.eta!=null?String(m.eta):"",
  showWa:m.showWa!==false
 };
}
function isMaintScreenVisible(){
 var cfg=getMaintCfg();
 if(!cfg.enabled)return false;
 var isAdm=canUsePubAdmin()&&(pubAdminUnlockedSession||pubAdminEditMode);
 return !isAdm||maintClientPreview;
}
function renderPublicMaintState(){
 var cfg=getMaintCfg();
 var isAdm=canUsePubAdmin()&&(pubAdminUnlockedSession||pubAdminEditMode);
 var showClientScreen=cfg.enabled&&(!isAdm||maintClientPreview);
 if(!cfg.enabled)maintClientPreview=false;
 if($("pubMaintMenuBdg")){
  $("pubMaintMenuBdg").textContent=cfg.enabled?"Apagado":"Activo";
  $("pubMaintMenuBdg").className="bg "+(cfg.enabled?"wn":"ok");
 }
 if($("pubMaintMenuSub"))$("pubMaintMenuSub").textContent=cfg.enabled?(cfg.eta?("Regresa aprox.: "+cfg.eta):"Catálogo apagado para clientes"):"Pausar o activar catálogo público";
 if($("pubMaintAdmBar"))$("pubMaintAdmBar").style.display=(cfg.enabled&&isAdm&&!maintClientPreview)?"flex":"none";
 if($("pubMaintAdmSub"))$("pubMaintAdmSub").textContent=cfg.eta?("Disponible aprox.: "+cfg.eta):"Tus clientes ven el aviso de mantenimiento.";
 if($("pubMaintScreen"))$("pubMaintScreen").style.display=showClientScreen?"flex":"none";
 if($("pubMainStage"))$("pubMainStage").style.display=showClientScreen?"none":"block";
 if($("pubMaintPrevBar"))$("pubMaintPrevBar").style.display=(showClientScreen&&isAdm)?"inline-flex":"none";
 if(showClientScreen){
  if($("pubMaintMedia"))$("pubMaintMedia").innerHTML='<div class="pub-maint-ico-fallback">🛠️</div>';
  if($("pubMaintTitle"))$("pubMaintTitle").textContent=cfg.title;
  if($("pubMaintMsg"))$("pubMaintMsg").textContent=cfg.message;
  var hasEta=!!cfg.eta.trim();
  if($("pubMaintEtaWrap"))$("pubMaintEtaWrap").style.display=hasEta?"inline-flex":"none";
  if($("pubMaintEtaVal"))$("pubMaintEtaVal").textContent=cfg.eta.trim();
  if($("pubMaintWaBtn"))$("pubMaintWaBtn").style.display=(cfg.showWa&&db.settings&&db.settings.wa)?"inline-flex":"none";
  if($("cartFab"))$("cartFab").classList.remove("has");
  if($("cmpBar"))$("cmpBar").classList.remove("on");
 }
}
function openPubMaintModal(){
 maintDraft=getMaintCfg();
 if($("swMaintEnabled"))$("swMaintEnabled").classList.toggle("on",!!maintDraft.enabled);
 if($("swMtWa"))$("swMtWa").classList.toggle("on",!!maintDraft.showWa);
 if($("mtTitle"))$("mtTitle").value=maintDraft.title;
 if($("mtMsg"))$("mtMsg").value=maintDraft.message;
 if($("mtEta"))$("mtEta").value=maintDraft.eta;
 if($("pubMaintModal"))$("pubMaintModal").classList.add("on");
}
function closePubMaintModal(){
 if($("pubMaintModal"))$("pubMaintModal").classList.remove("on");
}
function toggleMaintDraft(k){
 if(!maintDraft)maintDraft=getMaintCfg();
 maintDraft[k]=!maintDraft[k];
 if(k==="enabled"&&$("swMaintEnabled"))$("swMaintEnabled").classList.toggle("on",!!maintDraft.enabled);
 if(k==="showWa"&&$("swMtWa"))$("swMtWa").classList.toggle("on",!!maintDraft.showWa);
}
function savePubMaint(){
 if(!maintDraft)maintDraft=getMaintCfg();
 db.look.maint={
  enabled:!!maintDraft.enabled,
  title:($("mtTitle")?$("mtTitle").value.trim():"")||"Catálogo en mantenimiento",
  message:($("mtMsg")?$("mtMsg").value.trim():"")||"Estamos actualizando nuestros productos y precios para atenderte mejor.",
  eta:($("mtEta")?$("mtEta").value.trim():""),
  showWa:!!maintDraft.showWa
 };
 maintClientPreview=false;
 save();closePubMaintModal();
 if(document.body.classList.contains("pub"))renderPublicAll();
 toast(db.look.maint.enabled?"Catálogo apagado (Modo mantenimiento activo) 🛠️":"Catálogo encendido y visible ✓");
}
function quickToggleCatalogMaint(on){
 var cur=getMaintCfg();
 cur.enabled=!!on;
 db.look.maint=cur;
 maintClientPreview=false;
 save();
 if(document.body.classList.contains("pub"))renderPublicAll();
 toast(on?"Catálogo apagado (Modo mantenimiento)":"Catálogo encendido ✓");
}
function toggleMaintClientPreview(){
 maintClientPreview=!maintClientPreview;
 renderPublicMaintState();
 syncPubWaFab();
 window.scrollTo({top:0,behavior:"smooth"});
}
function openMaintWhatsApp(){
 var txt="Hola "+(db.settings.name||"Nothink")+", vi que el catálogo está en mantenimiento y me gustaría pedir información.";
 window.open("https://wa.me/"+formatWa(db.settings.wa)+"?text="+encodeURIComponent(txt),"_blank");
}
function cleanPublicCopyText(txt){
 return String(txt||"")
  .replace(/atomstack\s*a10\s*pro|atomstack|cricut\s*explore\s*air\s*2|cricut|bambu\s*lab\s*a1|bambu\s*lab|impresora\s*epson|epson/gi,"")
  .replace(/\bt[ée]cnica\b\s*:?/gi,"")
  .replace(/\s{2,}/g," ")
  .replace(/^\s*[·\-–,.:]+\s*|\s*[·\-–,]+\s*$/g,"")
  .trim();
}
function productEditorialBullets(p,isSvc){
 var out=[];
 var d=cleanPublicCopyText(p.desc||"");
 if(d){
  var parts=d.split(/\r?\n|(?<=[.!?])\s+/).map(function(x){return x.trim()}).filter(Boolean);
  parts.slice(0,2).forEach(function(line){
   if(line.length>90)line=line.slice(0,87).trim()+"...";
   out.push(line);
  });
 }
 if(Array.isArray(p.pubSizes)&&p.pubSizes.length){
  out.push("Tamaños: "+p.pubSizes.slice(0,4).join(", "));
 }
 if(Array.isArray(p.pubColors)&&p.pubColors.length){
  out.push("Colores disponibles: "+p.pubColors.length+(p.pubColors.length===1?" tono":" tonos"));
 }
 var depTxt=(db.look.dep!==false)?("Anticipo "+(+p.dep||50)+"% · "):"";
 var timeTxt=isSvc?(cleanPublicCopyText(p.serviceUnit)||"Por evento"):("Entrega estimada "+(+p.days||3)+(+p.days===1?" día":" días"));
 out.push(depTxt+timeTxt);
 return out.slice(0,4);
}
function productRatingSummaryHtml(p){
 var revs=approvedReviews();
 var pName=String(p.name||"").toLowerCase().trim();
 var matched=revs.filter(function(r){
  if(r.productId&&r.productId===p.id)return true;
  if(r.product&&pName&&String(r.product).toLowerCase().indexOf(pName)>=0)return true;
  return false;
 });
 var src=matched.length?matched:revs;
 if(!src.length){
  return '<div class="pp-rating-row is-soft"><span class="pp-stars" aria-hidden="true">★★★★★</span><span class="pp-rat-lbl">Disponible bajo pedido</span></div>';
 }
 var avg=src.reduce(function(a,r){return a+(+r.rating||5)},0)/src.length;
 var full=Math.round(avg);
 var stars="★★★★★".slice(0,full)+"☆☆☆☆☆".slice(0,5-full);
 var nLbl=matched.length?(matched.length+(matched.length===1?" reseña":" reseñas")):(src.length+(src.length===1?" reseña del catálogo":" reseñas del catálogo"));
 return '<div class="pp-rating-row"><span class="pp-stars" aria-hidden="true">'+stars+'</span><b class="mono">'+avg.toFixed(1).replace(".",",")+'</b><span class="pp-rat-lbl">('+nLbl+')</span></div>';
}
function waQuickProduct(id){
 var p=findCatalogProductById(id);if(!p)return;
 var wa=formatWa((db.settings&&db.settings.wa)||"");
 if(!wa)return toast("Aún no hay WhatsApp configurado");
 var prTxt=(+p.price>0)?" ("+mx(p.price)+")":"";
 var txt="Hola "+(db.settings.name||"Nothink")+", me interesa pedir \""+cleanPublicCopyText(p.name||"Producto")+"\""+prTxt+". ¿Me compartes disponibilidad?";
 if(typeof trackCatalogEvent==="function")trackCatalogEvent("wa_click",p);
 window.open("https://wa.me/"+wa+"?text="+encodeURIComponent(txt),"_blank");
}
/* BLOQUES DESTACADOS 100% EDITABLES ESTILO BANDAS (v5.83) */
var fbEditId=null,fbDraftCards=[],fbDraftBg="sky";
function ensureFeatureBandsArr(){
 if(!db.look)db.look={};
 if(!Array.isArray(db.look.pubFeatureBands))db.look.pubFeatureBands=[];
 return db.look.pubFeatureBands;
}
function waFeatureBandAction(bandId,cardTitle){
 var list=ensureFeatureBandsArr();
 var b=list.filter(function(x){return x.id===bandId})[0];
 var wa=formatWa((db.settings&&db.settings.wa)||"");
 if(!wa)return toast("Aún no hay WhatsApp configurado");
 var baseMsg=(b&&b.ctaWa)?String(b.ctaWa).trim():("Hola "+(db.settings.name||"Nothink")+", quiero cotizar "+((b&&b.title)?("\""+b.title+"\""):"una opción del catálogo")+".");
 if(cardTitle)baseMsg+=" — Me interesa: "+String(cardTitle).trim()+".";
 if(typeof trackCatalogEvent==="function")trackCatalogEvent("wa_click",{name:(b&&b.title)||"Bloque destacado"});
 window.open("https://wa.me/"+wa+"?text="+encodeURIComponent(baseMsg),"_blank");
}
function renderPublicFeatureBands(){
 var wrap=$("pubFeatureBandsWrap");if(!wrap)return;
 var list=ensureFeatureBandsArr();
 var isEd=pubAdminEditMode&&canUsePubAdmin();
 if($("pubBandsCntBdg"))$("pubBandsCntBdg").textContent=list.filter(function(b){return b&&b.active!==false}).length;
 var shown=isEd?list:list.filter(function(b){return b&&b.active!==false});
 var html=shown.map(function(b){
  var tint=["sky","cream","mint","rose","lav","yellow"].indexOf(b.bg)>=0?b.bg:"sky";
  var cards=(Array.isArray(b.cards)?b.cards:[]).map(function(c){
   var cTitle=esc(c.title||"");
   var cTitleJs=esc(String(c.title||"").replace(/\\/g,"\\\\").replace(/'/g,"\\'"));
   var clickAct=isEd?("openPubFeatureBandsModal('"+b.id+"')"):("waFeatureBandAction('"+b.id+"','"+cTitleJs+"')");
   return '<button class="pc-fband-card" type="button" onclick="'+clickAct+'">'+
    (c.emoji?'<span class="pc-fband-ico" aria-hidden="true">'+esc(c.emoji)+'</span>':'')+
    '<strong class="pc-fband-ctitle">'+cTitle+'</strong>'+
    (c.desc?'<span class="pc-fband-cdesc">'+esc(c.desc)+'</span>':'')+
    (c.priceLabel?'<span class="pc-fband-cprice mono">'+esc(c.priceLabel)+'</span>':'')+
   '</button>';
  }).join("");
  var admBar=isEd?('<div class="pc-fband-adm">'+
   '<button type="button" onclick="openPubFeatureBandsModal(\''+b.id+'\')">✏️ Editar bloque</button>'+
   '<button type="button" onclick="toggleFeatureBandActive(\''+b.id+'\')">'+(b.active===false?'Activar':'Ocultar')+'</button>'+
   '<button type="button" class="del" onclick="deleteFeatureBand(\''+b.id+'\')">🗑️ Eliminar</button>'+
  '</div>'):"";
  return '<section class="pc-fband pc-fband--'+tint+(b.active===false?' is-hidden':'')+'">'+
   admBar+
   '<div class="pc-fband-in">'+
    '<div class="pc-fband-copy">'+
     (b.eyebrow?'<div class="pc-eyebrow">[ '+esc(String(b.eyebrow).toUpperCase())+' ]</div>':'')+
     '<h2>'+esc(b.title||"Opciones destacadas")+'</h2>'+
     (b.desc?'<p>'+esc(b.desc)+'</p>':'')+
     (b.ctaText?'<button class="pc-btn-yellow pc-fband-cta" type="button" onclick="'+(isEd?("openPubFeatureBandsModal('"+b.id+"')"):("waFeatureBandAction('"+b.id+"','')"))+'">'+esc(b.ctaText)+'</button>':'')+
    '</div>'+
    '<div class="pc-fband-cards">'+(cards||(isEd?'<button class="pc-fband-card is-empty" type="button" onclick="openPubFeatureBandsModal(\''+b.id+'\')"><strong>+ Agregar tarjetas</strong><span>Agrega tamaños, materiales o extras.</span></button>':''))+'</div>'+
   '</div>'+
  '</section>';
 }).join("");
 if(isEd){
  html+='<div class="pc-fband-add-wrap"><button class="pub-inline-edit" type="button" onclick="openPubFeatureBandsModal()">+ Agregar bloque destacado (stickers, materiales, extras...)</button></div>';
 }
 wrap.innerHTML=html;
}
function openPubFeatureBandsModal(editBandId){
 if(!$("pubFeatureBandsModal"))return;
 if(editBandId){
  editFeatureBand(editBandId);
 }else{
  renderFeatureBandsList();
 }
 $("pubFeatureBandsModal").classList.add("on");
}
function closePubFeatureBandsModal(){
 if($("pubFeatureBandsModal"))$("pubFeatureBandsModal").classList.remove("on");
}
function renderFeatureBandsList(){
 fbEditId=null;
 if($("fbListView"))$("fbListView").style.display="block";
 if($("fbEditView"))$("fbEditView").style.display="none";
 if($("fbModalTitle"))$("fbModalTitle").textContent="Bloques destacados";
 if($("fbModalSub"))$("fbModalSub").textContent="Crea bandas con tarjetas editables para stickers, tamaños, materiales o extras.";
 var body=$("fbListBody");if(!body)return;
 var list=ensureFeatureBandsArr();
 if(!list.length){
  body.innerHTML='<div class="emp" style="background:none;margin-top:8px">Aún no tienes bloques destacados. Crea uno nuevo o usa la plantilla editable de stickers.</div>';
  return;
 }
 body.innerHTML=list.map(function(b,idx){
  var cCnt=Array.isArray(b.cards)?b.cards.length:0;
  var on=b.active!==false;
  return '<div class="fb-list-row'+(on?'':' is-off')+'">'+
   '<div class="fb-list-info" onclick="editFeatureBand(\''+b.id+'\')">'+
    '<b>'+esc(b.title||"Sin título")+'</b>'+
    '<small>'+(on?'Visible':'Oculto')+' · '+cCnt+(cCnt===1?' tarjeta':' tarjetas')+'</small>'+
   '</div>'+
   '<div class="fb-list-acts">'+
    '<button class="mac-act-btn" type="button" title="Subir" onclick="moveFeatureBand(\''+b.id+'\',-1)"'+(idx===0?' disabled':'')+'>↑</button>'+
    '<button class="mac-act-btn" type="button" title="Bajar" onclick="moveFeatureBand(\''+b.id+'\',1)"'+(idx===list.length-1?' disabled':'')+'>↓</button>'+
    '<button class="sw sm'+(on?' on':'')+'" type="button" title="'+(on?'Ocultar':'Activar')+'" onclick="toggleFeatureBandActive(\''+b.id+'\')"></button>'+
    '<button class="mac-act-btn" type="button" onclick="editFeatureBand(\''+b.id+'\')">✏️</button>'+
    '<button class="mac-act-btn danger" type="button" onclick="deleteFeatureBand(\''+b.id+'\')">🗑️</button>'+
   '</div>'+
  '</div>';
 }).join("");
}
function startNewFeatureBand(preset){
 fbEditId=null;
 if($("fbListView"))$("fbListView").style.display="none";
 if($("fbEditView"))$("fbEditView").style.display="block";
 if($("fbModalTitle"))$("fbModalTitle").textContent="Nuevo bloque destacado";
 if($("fbModalSub"))$("fbModalSub").textContent="Todo el texto, color y tarjetas son 100% editables.";
 if($("btnDelFeatureBand"))$("btnDelFeatureBand").style.display="none";
 if(preset==="stickers"){
  if($("fbActive"))$("fbActive").checked=true;
  if($("fbEyebrow"))$("fbEyebrow").value="STICKERS";
  if($("fbTitle"))$("fbTitle").value="Tamaños y acabados.";
  if($("fbDesc"))$("fbDesc").value="Elige el tamaño y acabado ideal para tus diseños. Los hacemos con corte exacto y colores nítidos.";
  if($("fbCtaText"))$("fbCtaText").value="Cotizar mis stickers";
  if($("fbCtaWa"))$("fbCtaWa").value="Hola, quiero cotizar stickers personalizados.";
  fbDraftBg="sky";
  fbDraftCards=[
   {id:uid(),emoji:"📏",title:"Chico 5 cm",desc:"Ideal para termos, laptops y libretas.",priceLabel:"desde $15"},
   {id:uid(),emoji:"📐",title:"Mediano 10 cm",desc:"Resalta en cajas, vidrio y autos.",priceLabel:"desde $28"},
   {id:uid(),emoji:"✨",title:"Holográfico",desc:"Brillo tornasol que destaca con la luz.",priceLabel:"+$10"},
   {id:uid(),emoji:"💧",title:"Impermeable",desc:"Acabado laminado resistente al agua.",priceLabel:"+$12"}
  ];
 }else{
  if($("fbActive"))$("fbActive").checked=true;
  if($("fbEyebrow"))$("fbEyebrow").value="";
  if($("fbTitle"))$("fbTitle").value="";
  if($("fbDesc"))$("fbDesc").value="";
  if($("fbCtaText"))$("fbCtaText").value="Cotizar por WhatsApp";
  if($("fbCtaWa"))$("fbCtaWa").value="Hola, quiero más información sobre esta opción.";
  fbDraftBg="sky";
  fbDraftCards=[{id:uid(),emoji:"✨",title:"",desc:"",priceLabel:""}];
 }
 setFeatureBandBg(fbDraftBg);
 renderFeatureBandCardsEditor();
}
function editFeatureBand(id){
 var list=ensureFeatureBandsArr();
 var b=list.filter(function(x){return x.id===id})[0];
 if(!b){renderFeatureBandsList();return}
 fbEditId=b.id;
 if($("fbListView"))$("fbListView").style.display="none";
 if($("fbEditView"))$("fbEditView").style.display="block";
 if($("fbModalTitle"))$("fbModalTitle").textContent="Editar bloque";
 if($("fbModalSub"))$("fbModalSub").textContent="Los cambios se publican en tu catálogo al guardar.";
 if($("btnDelFeatureBand"))$("btnDelFeatureBand").style.display="";
 if($("fbActive"))$("fbActive").checked=(b.active!==false);
 if($("fbEyebrow"))$("fbEyebrow").value=b.eyebrow||"";
 if($("fbTitle"))$("fbTitle").value=b.title||"";
 if($("fbDesc"))$("fbDesc").value=b.desc||"";
 if($("fbCtaText"))$("fbCtaText").value=b.ctaText||"";
 if($("fbCtaWa"))$("fbCtaWa").value=b.ctaWa||"";
 fbDraftBg=b.bg||"sky";
 fbDraftCards=JSON.parse(JSON.stringify(Array.isArray(b.cards)?b.cards:[]));
 setFeatureBandBg(fbDraftBg);
 renderFeatureBandCardsEditor();
}
function setFeatureBandBg(tint){
 fbDraftBg=["sky","cream","mint","rose","lav","yellow"].indexOf(tint)>=0?tint:"sky";
 var ps=document.querySelectorAll("#fbBgPills [data-fbg]");
 for(var i=0;i<ps.length;i++)ps[i].classList.toggle("on",ps[i].getAttribute("data-fbg")===fbDraftBg);
}
function renderFeatureBandCardsEditor(){
 var box=$("fbCardsEditor");if(!box)return;
 if(!fbDraftCards.length){
  box.innerHTML='<div class="emp" style="background:none;padding:12px">Sin tarjetas aún. Toca "+ Agregar tarjeta".</div>';
  return;
 }
 box.innerHTML=fbDraftCards.map(function(c,idx){
  return '<div class="fb-card-ed">'+
   '<div class="fb-card-ed-hd"><span>Tarjeta '+(idx+1)+'</span><div style="display:flex;gap:4px">'+
    '<button class="mac-act-btn" type="button" onclick="moveFeatureBandCard('+idx+',-1)"'+(idx===0?' disabled':'')+'>◀</button>'+
    '<button class="mac-act-btn" type="button" onclick="moveFeatureBandCard('+idx+',1)"'+(idx===fbDraftCards.length-1?' disabled':'')+'>▶</button>'+
    '<button class="mac-act-btn danger" type="button" onclick="removeFeatureBandCard('+idx+')">🗑️</button>'+
   '</div></div>'+
   '<div class="fb-card-ed-row">'+
    '<div><label class="lb">Emoji</label><input class="fd" maxlength="4" style="text-align:center" value="'+esc(c.emoji||"")+'" oninput="updateFeatureBandCardField('+idx+',\'emoji\',this.value)"></div>'+
    '<div><label class="lb">Título</label><input class="fd" value="'+esc(c.title||"")+'" oninput="updateFeatureBandCardField('+idx+',\'title\',this.value)"></div>'+
   '</div>'+
   '<div class="fg two" style="gap:8px;margin-top:6px">'+
    '<div><label class="lb">Descripción corta</label><input class="fd" value="'+esc(c.desc||"")+'" oninput="updateFeatureBandCardField('+idx+',\'desc\',this.value)"></div>'+
    '<div><label class="lb">Precio / etiqueta</label><input class="fd mono" value="'+esc(c.priceLabel||"")+'" oninput="updateFeatureBandCardField('+idx+',\'priceLabel\',this.value)"></div>'+
   '</div>'+
  '</div>';
 }).join("");
}
function addFeatureBandCard(){
 fbDraftCards.push({id:uid(),emoji:"✨",title:"",desc:"",priceLabel:""});
 renderFeatureBandCardsEditor();
}
function removeFeatureBandCard(idx){
 fbDraftCards.splice(idx,1);
 renderFeatureBandCardsEditor();
}
function moveFeatureBandCard(idx,dir){
 var t=idx+dir;if(t<0||t>=fbDraftCards.length)return;
 var tmp=fbDraftCards[idx];fbDraftCards[idx]=fbDraftCards[t];fbDraftCards[t]=tmp;
 renderFeatureBandCardsEditor();
}
function updateFeatureBandCardField(idx,field,val){
 if(!fbDraftCards[idx])return;
 fbDraftCards[idx][field]=val;
}
function savePubFeatureBand(){
 var title=($("fbTitle")?$("fbTitle").value:"").trim();
 if(!title)return toast("Escribe un título para el bloque");
 var cleanCards=fbDraftCards.filter(function(c){return (c.title||"").trim()||(c.desc||"").trim()||(c.priceLabel||"").trim()}).map(function(c){
  return {id:c.id||uid(),emoji:(c.emoji||"").trim(),title:(c.title||"").trim(),desc:(c.desc||"").trim(),priceLabel:(c.priceLabel||"").trim()};
 });
 var obj={
  id:fbEditId||uid(),
  active:$("fbActive")?$("fbActive").checked:true,
  eyebrow:($("fbEyebrow")?$("fbEyebrow").value:"").trim(),
  title:title,
  desc:($("fbDesc")?$("fbDesc").value:"").trim(),
  bg:fbDraftBg||"sky",
  ctaText:($("fbCtaText")?$("fbCtaText").value:"").trim(),
  ctaWa:($("fbCtaWa")?$("fbCtaWa").value:"").trim(),
  cards:cleanCards
 };
 var list=ensureFeatureBandsArr();
 if(fbEditId){
  for(var i=0;i<list.length;i++)if(list[i].id===fbEditId){list[i]=obj;break}
 }else{
  list.push(obj);
 }
 save();
 renderPublicFeatureBands();
 syncPubAdminAfterMutation();
 renderFeatureBandsList();
 toast(fbEditId?"Bloque actualizado ✓":"Bloque agregado al catálogo ✓");
}
function toggleFeatureBandActive(id){
 var list=ensureFeatureBandsArr();
 var b=list.filter(function(x){return x.id===id})[0];if(!b)return;
 b.active=(b.active===false);
 save();renderPublicFeatureBands();syncPubAdminAfterMutation();
 if($("fbListView")&&$("fbListView").style.display!=="none")renderFeatureBandsList();
 toast(b.active?"Bloque activado ✓":"Bloque ocultado");
}
function moveFeatureBand(id,dir){
 var list=ensureFeatureBandsArr();
 var idx=-1;for(var i=0;i<list.length;i++)if(list[i].id===id){idx=i;break}
 var t=idx+dir;if(idx<0||t<0||t>=list.length)return;
 var tmp=list[idx];list[idx]=list[t];list[t]=tmp;
 save();renderPublicFeatureBands();syncPubAdminAfterMutation();renderFeatureBandsList();
}
function deleteFeatureBand(id){
 var list=ensureFeatureBandsArr();
 var b=list.filter(function(x){return x.id===id})[0];if(!b)return;
 confirmAction("Eliminar bloque","¿Seguro que deseas eliminar \""+(b.title||"este bloque")+"\" del catálogo?","Sí, eliminar",function(){
  db.look.pubFeatureBands=ensureFeatureBandsArr().filter(function(x){return x.id!==id});
  save();renderPublicFeatureBands();syncPubAdminAfterMutation();
  if($("pubFeatureBandsModal")&&$("pubFeatureBandsModal").classList.contains("on"))renderFeatureBandsList();
  toast("Bloque eliminado");
 });
}
function deleteEditingFeatureBand(){
 if(!fbEditId)return;
 deleteFeatureBand(fbEditId);
}
function renderPublicCardHtml(p,i,isEd){
 var isSvc=(p.tech==="service"||p.isService);
 var isFav=pubFavs.indexOf(p.id)>=0,isCmp=pubCompare.indexOf(p.id)>=0;
 var badgesHtml=renderProdBadgeTags(p,2);
 var imgsList=(Array.isArray(p.imgs)&&p.imgs.length)?p.imgs.filter(Boolean):(p.img?[p.img]:[]);
 var hasSlides=imgsList.length>1;
 var mediaHtml=hasSlides
  ?imgsList.map(function(src,si){return '<img class="pim-slide'+(si===0?' is-on':'')+'" src="'+src+'" alt="'+esc(p.name)+'" loading="lazy" decoding="async">'}).join("")
  :(imgsList[0]?'<img src="'+imgsList[0]+'" alt="'+esc(p.name)+'" loading="lazy" decoding="async">':'<span style="font-size:38px;font-weight:800;opacity:.75">'+esc(p.name.slice(0,1))+'</span>');
 var editAction=p.fromStock?("openInv('"+p.stockSourceId+"')"):(isSvc?("openServiceWizard('"+p.id+"')"):("openProduct('"+p.id+"')"));
 var trashSvg='🗑️';
 var admRow=isEd?(p.fromStock
  ?('<div class="pp-adm-row"><button type="button" onclick="event.stopPropagation();'+editAction+'">✎ Stock</button><button class="del" type="button" title="Eliminar artículo" aria-label="Eliminar" onclick="event.stopPropagation();delInv(\''+p.stockSourceId+'\')">'+trashSvg+'</button></div>')
  :('<div class="pp-adm-row">'+
     '<button class="mv" type="button" title="Mover antes" aria-label="Mover antes" onclick="event.stopPropagation();movePubProduct(\''+p.id+'\',-1)">◀</button>'+
     '<button class="mv" type="button" title="Mover después" aria-label="Mover después" onclick="event.stopPropagation();movePubProduct(\''+p.id+'\',1)">▶</button>'+
     '<button type="button" onclick="event.stopPropagation();'+editAction+'">✎ Editar</button>'+
     (isSvc?('<button type="button" title="Editar contrato" onclick="event.stopPropagation();openContractEditor(\''+p.id+'\',\''+esc(p.name).replace(/'/g,"\\'")+'\')">Contrato</button>'):('<button type="button" onclick="event.stopPropagation();togglePubProdVis(\''+p.id+'\')">'+(p.vis?'Ocultar':'Mostrar')+'</button>'))+
     '<button class="del" type="button" title="Eliminar" aria-label="Eliminar" onclick="event.stopPropagation();delProduct(\''+p.id+'\')">'+trashSvg+'</button>'+
    '</div>')
 ):"";
 var bulletsHtml=productEditorialBullets(p,isSvc).map(function(b){
  return '<li><i class="pp-bdot" aria-hidden="true"></i><span>'+esc(b)+'</span></li>';
 }).join("");
 return '<article class="pp pp-editorial'+(isEd&&!p.vis?' adm-hidden':'')+'" style="animation-delay:'+(i*35)+'ms" onclick="'+(isEd?editAction:('openDetail(\''+p.id+'\')'))+'">'+
 '<div class="pim'+(imgsList.length?'':' no-img')+(hasSlides?' has-slides':'')+'"'+(hasSlides?' data-sidx="0"':'')+'>'+(badgesHtml?'<div class="fb-stack">'+badgesHtml+'</div>':'')+
 (isEd&&!p.vis?'<span class="pp-hid-tag">Oculto</span>':'')+
 '<div class="pacts">'+
 '<button class="pact" type="button" title="Compartir enlace del producto" onclick="event.stopPropagation();sharePubProduct(\''+p.id+'\')">🔗</button>'+
 '<button class="pact'+(isFav?' fav-on':'')+'" type="button" title="Guardar en favoritos" onclick="event.stopPropagation();togglePubFav(\''+p.id+'\')">'+(isFav?'♥':'♡')+'</button>'+
 '<button class="pact'+(isCmp?' cmp-on':'')+'" type="button" title="Comparar lado a lado" onclick="event.stopPropagation();togglePubCompare(\''+p.id+'\')">⇄</button>'+
 '</div>'+
 mediaHtml+'</div>'+
 '<div class="pbd"><h3>'+esc(p.name)+'</h3>'+
 productRatingSummaryHtml(p)+
 '<ul class="pp-bullets">'+bulletsHtml+'</ul>'+
 '<div class="pp-ed-price">'+priceCardHtml(p)+'</div>'+
 (isEd?'':('<div class="pp-ed-acts">'+
  '<button class="pp-ed-btn-pri" type="button" onclick="event.stopPropagation();openDetail(\''+p.id+'\')">'+(isSvc?'Ver servicio':'Ver detalles')+'</button>'+
  '<button class="pp-ed-lnk" type="button" onclick="event.stopPropagation();waQuickProduct(\''+p.id+'\')">Pedir por WhatsApp</button>'+
 '</div>'))+
 admRow+'</div></article>';
}
function normalizeStockBaseName(name,color){
 var s=String(name||"").trim();
 if(color){
  var cEsc=String(color).trim().replace(/[.*+?^${}()|[\]\\]/g,"\\$&");
  if(cEsc)s=s.replace(new RegExp("\\s*[-–·/]?\\s*"+cEsc+"\\s*$","i"),"").trim();
 }
 return s||String(name||"").trim();
}
function getActiveStockList(){
 var local=(db.inv||[]).filter(function(i){return invItemKind(i)==="stock"&&(+i.stock||0)>0});
 if(local.length)return local;
 return Array.isArray(db.publicStock)?db.publicStock.filter(function(i){return i.inStock!==false}):[];
}
function getVirtualStockCatalogProducts(){
 var stock=getActiveStockList();
 if(!stock.length)return [];
 var manual=db.products||[];
 var groups={},order=[];
 stock.forEach(function(it){
  var base=normalizeStockBaseName(it.name,it.color);
  var sec=it.sec||pubSectionKeyFor({tech:it.tech||"laser"});
  var alreadyInManual=manual.some(function(p){
   if(p.invId&&p.invId===it.id)return true;
   if(pubSectionKeyFor(p)!==sec)return false;
   var pn=String(p.name||"").toLowerCase().trim(),bn=base.toLowerCase().trim();
   return pn===bn;
  });
  if(alreadyInManual)return;
  var gk=(it.stockCat||"").trim().toLowerCase()+"::"+sec+"::"+base.toLowerCase().trim();
  if(!groups[gk]){
   groups[gk]={
    id:"stk_"+it.id,stockSourceId:it.id,fromStock:true,
    name:base,stockCat:(it.stockCat||"").trim(),tech:it.tech||(sec==="3d"?"3d":(sec==="vinyl"?"vinyl":(sec==="service"?"service":"laser"))),
    desc:"Disponible en stock listo para personalizar a tu gusto.",
    price:Math.max(0,+it.salePrice||0),
    mode:(+it.salePrice>0)?"from":"quote",
    days:Math.max(1,+it.saleDays||3),dep:50,vis:true,
    img:it.img||"",imgs:it.img?[it.img]:[],
    pubColors:[],pubSizes:[],_cSeen:{},_sSeen:{}
   };
   order.push(gk);
  }
  var g=groups[gk];
  if(!g.stockCat&&it.stockCat)g.stockCat=String(it.stockCat).trim();
  if(+it.salePrice>0&&(g.price===0||+it.salePrice<g.price)){g.price=+it.salePrice;g.mode="from"}
  if(it.img&&g.imgs.indexOf(it.img)<0){g.imgs.push(it.img);if(!g.img)g.img=it.img}
  itemColorList(it).forEach(function(c){
   var ck=c.name.toLowerCase().trim();
   if(!g._cSeen[ck]){g._cSeen[ck]=true;g.pubColors.push({name:c.name.trim(),hex:c.hex||colorNameToHex(c.name)})}
  });
  if(it.size){
   String(it.size).split(",").map(function(x){return x.trim()}).filter(Boolean).forEach(function(sz){
    var sk=sz.toLowerCase();
    if(!g._sSeen[sk]){g._sSeen[sk]=true;g.pubSizes.push(sz)}
   });
  }
 });
 return order.map(function(k){var g=groups[k];delete g._cSeen;delete g._sSeen;return g});
}
function allCatalogProducts(includeHidden){
 var base=(db.products||[]).filter(function(p){return includeHidden||p.vis!==false});
 return base.concat(getVirtualStockCatalogProducts());
}
function findCatalogProductById(id){
 if(!id)return null;
 var list=allCatalogProducts(true);
 for(var i=0;i<list.length;i++)if(list[i].id===id)return list[i];
 return null;
}
/* v5.84 CARRUSEL EDITORIAL AUTOMÁTICO POR CATEGORÍA (SWIPE + FLECHAS + PUNTITOS) */
var pubCatCarTimer=null,pubCatCarState={};
function stopPubCatCarousels(){
 if(pubCatCarTimer){clearInterval(pubCatCarTimer);pubCatCarTimer=null}
}
function renderPubCarouselBlock(items,carId,isEd){
 if(!items||!items.length)return "";
 if(items.length===1){
  return '<div class="pg2">'+renderPublicCardHtml(items[0],0,isEd)+'</div>';
 }
 var total=items.length;
 var curIdx=Math.min(total-1,Math.max(0,+pubCatCarState[carId]||0));
 pubCatCarState[carId]=curIdx;
 var isLast=(curIdx===total-1)?1:0;
 var safeCarId=esc(String(carId));
 var slidesHtml=items.map(function(p,i){
  return '<div class="pc-cat-slide'+(i===curIdx?' is-cur':'')+'" data-sidx="'+i+'">'+renderPublicCardHtml(p,i,isEd)+'</div>';
 }).join("");
 var dotsHtml=items.map(function(_,i){
  return '<button class="pc-cat-dot'+(i===curIdx?' on':'')+'" type="button" aria-label="Ver producto '+(i+1)+'" onclick="goPubCatCar(this,'+i+')"></button>';
 }).join("");
 return '<div class="pc-cat-car" style="--car-idx:'+curIdx+';--car-last:'+isLast+'" data-car-id="'+safeCarId+'" data-idx="'+curIdx+'" data-total="'+total+'" data-paused="0" data-hold-until="0" onmouseenter="setPubCatCarHover(this,true)" onmouseleave="setPubCatCarHover(this,false)">'+
  '<div class="pc-cat-viewport">'+
   '<div class="pc-cat-track">'+slidesHtml+'</div>'+
  '</div>'+
  '<div class="pc-cat-ctrl">'+
   '<button class="pc-cat-arrow" type="button" aria-label="Anterior" onclick="stepPubCatCar(this,-1)">‹</button>'+
   '<div class="pc-cat-dots">'+dotsHtml+'</div>'+
   '<span class="pc-cat-cnt mono">'+(curIdx+1)+' / '+total+'</span>'+
   '<button class="pc-cat-arrow" type="button" aria-label="Siguiente" onclick="stepPubCatCar(this,1)">›</button>'+
  '</div>'+
 '</div>';
}
function applyPubCatCarIndex(carEl,newIdx,isManual){
 if(!carEl)return;
 var total=+carEl.getAttribute("data-total")||0;
 if(total<2)return;
 var idx=((+newIdx%total)+total)%total;
 var carId=carEl.getAttribute("data-car-id")||"";
 if(carId)pubCatCarState[carId]=idx;
 carEl.setAttribute("data-idx",String(idx));
 carEl.style.setProperty("--car-idx",String(idx));
 carEl.style.setProperty("--car-last",(idx===total-1)?"1":"0");
 var slides=carEl.querySelectorAll(".pc-cat-slide");
 for(var s=0;s<slides.length;s++)slides[s].classList.toggle("is-cur",s===idx);
 var dots=carEl.querySelectorAll(".pc-cat-dot");
 for(var i=0;i<dots.length;i++)dots[i].classList.toggle("on",i===idx);
 var cnt=carEl.querySelector(".pc-cat-cnt");
 if(cnt)cnt.textContent=(idx+1)+" / "+total;
 if(isManual)carEl.setAttribute("data-hold-until",String(Date.now()+8000));
}
function stepPubCatCar(btn,dir){
 var car=btn&&btn.closest?btn.closest(".pc-cat-car"):null;
 if(!car)return;
 var cur=+car.getAttribute("data-idx")||0;
 applyPubCatCarIndex(car,cur+dir,true);
}
function goPubCatCar(btn,idx){
 var car=btn&&btn.closest?btn.closest(".pc-cat-car"):null;
 if(!car)return;
 applyPubCatCarIndex(car,idx,true);
}
function setPubCatCarHover(car,on){
 if(!car)return;
 car.setAttribute("data-paused",on?"1":"0");
}
function bindPubCatCarSwipe(car){
 if(!car||car.getAttribute("data-swipe-bound")==="1")return;
 var vp=car.querySelector(".pc-cat-viewport");
 if(!vp)return;
 car.setAttribute("data-swipe-bound","1");
 var sx=0,sy=0,tracking=false;
 vp.addEventListener("touchstart",function(e){
  if(!e.touches||e.touches.length!==1)return;
  sx=e.touches[0].clientX;sy=e.touches[0].clientY;tracking=true;
  car.setAttribute("data-hold-until",String(Date.now()+8000));
 },{passive:true});
 vp.addEventListener("touchend",function(e){
  if(!tracking||!e.changedTouches||!e.changedTouches.length)return;
  tracking=false;
  var dx=e.changedTouches[0].clientX-sx;
  var dy=e.changedTouches[0].clientY-sy;
  if(Math.abs(dx)>42&&Math.abs(dx)>Math.abs(dy)*1.2){
   var cur=+car.getAttribute("data-idx")||0;
   applyPubCatCarIndex(car,cur+(dx<0?1:-1),true);
  }
 },{passive:true});
}
function startPubCatCarousels(){
 stopPubCatCarousels();
 var cars=document.querySelectorAll(".pc-cat-car");
 if(!cars.length)return;
 for(var i=0;i<cars.length;i++)bindPubCatCarSwipe(cars[i]);
 if(window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;
 pubCatCarTimer=setInterval(function(){
  if(document.hidden||!document.body.classList.contains("pub"))return;
  if(pubAdminEditMode&&canUsePubAdmin())return;
  var list=document.querySelectorAll(".pc-cat-car");
  if(!list.length){stopPubCatCarousels();return}
  var now=Date.now();
  for(var j=0;j<list.length;j++){
   var car=list[j];
   if(!car.isConnected)continue;
   if(car.getAttribute("data-paused")==="1")continue;
   if(now<+(car.getAttribute("data-hold-until")||0))continue;
   var cur=+car.getAttribute("data-idx")||0;
   applyPubCatCarIndex(car,cur+1,false);
  }
 },5000);
}
function renderPublic(){
 var q=($("pubSearch")?$("pubSearch").value:"").toLowerCase().trim();
 var sort=$("pubSort")?$("pubSort").value:"featured";
 var isEd=pubAdminEditMode&&canUsePubAdmin();
 if($("pubSearchBtn"))$("pubSearchBtn").classList.toggle("on",(sort!=="featured")||($("pubSearchTray")&&$("pubSearchTray").classList.contains("on")));
 var sortFn=function(a,b){
  if(sort==="low")return (a.price||99999)-(b.price||99999);
  if(sort==="high")return (b.price||0)-(a.price||0);
  if(sort==="fast")return a.days-b.days;
  var hasOA=(typeof a.sortOrder==="number"),hasOB=(typeof b.sortOrder==="number");
  if(hasOA||hasOB){
   var oa=hasOA?a.sortOrder:99999,ob=hasOB?b.sortOrder:99999;
   if(oa!==ob)return oa-ob;
  }
  var ba=productBadges(a).length?1:0,bb=productBadges(b).length?1:0;
  return (bb+(b.feat?1:0))-(ba+(a.feat?1:0));
 };
 var catalogAll=allCatalogProducts(isEd);
 var svcBand=$("pubServicesBand"),svcGrid=$("pubServicesGrid"),svcCnt=$("pubServicesCnt");
 if(pubCat==="favs"){
  if(svcBand)svcBand.style.display="none";
  var favList=catalogAll.filter(function(p){
   if(!p.vis&&!isEd)return false;
   if(pubFavs.indexOf(p.id)<0)return false;
   if(q&&(p.name+" "+(p.desc||"")).toLowerCase().indexOf(q)<0)return false;
   return true;
  }).sort(sortFn);
  $("pubProducts").innerHTML='<div class="pub-sec-grp"><div class="pub-sec-hd"><div><h2>Tus favoritos</h2><p>Productos que guardaste con ♡</p></div><span class="pub-sec-cnt">'+favList.length+'</span></div>'+(favList.length?renderPubCarouselBlock(favList,"favs",isEd):'<div class="emp" style="background:none">Aún no tienes favoritos guardados.</div>')+'</div>';
  startPubCardSlideshow();
  startPubCatCarousels();
  return;
 }
 var items=catalogAll.filter(function(p){
  if(!p.vis&&!isEd)return false;
  if(q&&(p.name+" "+(p.desc||"")+" "+(p.stockCat||"")).toLowerCase().indexOf(q)<0)return false;
  return true;
 }).sort(sortFn);
 var svcItems=items.filter(function(p){return p.tech==="service"||p.isService});
 var prodItems=items.filter(function(p){return !(p.tech==="service"||p.isService)});
 var out=[];
 if(isEd){
  out.push('<div class="pub-ed-add-row">'+
   '<button class="pub-ed-add-btn" type="button" onclick="openProduct()"><span class="pub-ed-add-ico">+</span><div><b>Agregar producto</b><small>Publica un artículo personalizado en el catálogo</small></div></button>'+
   '<button class="pub-ed-add-btn" type="button" onclick="openServiceWizard()"><span class="pub-ed-add-ico">✨</span><div><b>Agregar servicio</b><small>Asistente para renta de espejo, neón o eventos</small></div></button>'+
  '</div>');
 }
 if(!prodItems.length){
  if(!isEd&&!svcItems.length)out.push('<div class="emp" style="background:none">Aún no hay productos o servicios publicados aquí.</div>');
  $("pubProducts").innerHTML=out.join("");
 }else{
  var catMap={},catOrder=[],cl=ensureCustomLists();
  cl.stockCats.forEach(function(c){if(c){catOrder.push(c);catMap[c]=[]}});
  var uncat=[];
  prodItems.forEach(function(p){
   var c=(p.stockCat||"").trim();
   if(c){
    if(!catMap[c]){catMap[c]=[];catOrder.push(c)}
    catMap[c].push(p);
   }else uncat.push(p);
  });
  var activeCats=catOrder.filter(function(c){return catMap[c]&&catMap[c].length});
  if(!activeCats.length){
   out.push(renderPubCarouselBlock(prodItems,"all",isEd));
  }else{
   activeCats.forEach(function(c){
    var arr=catMap[c];
    out.push('<div class="pub-sec-grp"><div class="pub-sec-hd"><div><div class="pub-sec-hd-t"><span class="pub-sec-dot"></span><h2>'+esc(c)+'</h2></div></div><span class="pub-sec-cnt">'+arr.length+(arr.length===1?' opción':' opciones')+'</span></div>'+renderPubCarouselBlock(arr,"cat_"+c.toLowerCase(),isEd)+'</div>');
   });
   if(uncat.length){
    out.push('<div class="pub-sec-grp">'+renderPubCarouselBlock(uncat,"uncat",isEd)+'</div>');
   }
  }
  $("pubProducts").innerHTML=out.join("");
 }
 if(svcBand&&svcGrid){
  if(svcItems.length){
   svcBand.style.display="block";
   if(svcCnt)svcCnt.textContent=svcItems.length+(svcItems.length===1?" opción":" opciones");
   svcGrid.innerHTML=renderPubCarouselBlock(svcItems,"services",isEd);
  }else{
   svcBand.style.display="none";
   svcGrid.innerHTML="";
  }
 }
 startPubCardSlideshow();
 startPubCatCarousels();
}
function galStep(dir){
 var tr=$("detGalTrack");if(!tr)return;
 var w=tr.clientWidth||1,idx=Math.round(tr.scrollLeft/w)+dir;
 var total=tr.children.length;
 idx=Math.max(0,Math.min(total-1,idx));
 tr.scrollTo({left:idx*w,behavior:"smooth"});
}
function galGo(idx){
 var tr=$("detGalTrack");if(!tr)return;
 tr.scrollTo({left:idx*(tr.clientWidth||1),behavior:"smooth"});
}
function onGalScroll(){
 var tr=$("detGalTrack");if(!tr)return;
 var idx=Math.round(tr.scrollLeft/(tr.clientWidth||1));
 var ds=document.querySelectorAll("#detGalDots .gal-dot");
 for(var i=0;i<ds.length;i++)ds[i].classList.toggle("on",i===idx);
}
function colorNameToHex(name){
 var s=String(name||"").toLowerCase().trim();
 if(/hologr|iridis|arco/.test(s))return "linear-gradient(135deg,#f472b6,#60a5fa,#34d399,#facc15)";
 if(/transp|cristal|clear/.test(s))return "repeating-conic-gradient(#cbd5e1 0% 25%,#f8fafc 0% 50%) 50%/10px 10px";
 if(/negro|black|mate/.test(s)&&!/blanco|azul|rojo|verde|rosa|dorado|plata/.test(s))return "#18181b";
 if(/blanco|white|hueso|marfil|perla/.test(s))return "#f8fafc";
 if(/acero|plata|silver|inox|gris|cromo/.test(s))return "linear-gradient(135deg,#e2e8f0,#94a3b8)";
 if(/oro|dorado|gold/.test(s))return "linear-gradient(135deg,#fde047,#ca8a04)";
 if(/cobre|bronce|rose\s*gold/.test(s))return "linear-gradient(135deg,#f9a8d4,#d97706)";
 if(/vino|guinda|borgo|tinto/.test(s))return "#7f1d1d";
 if(/rojo|red|carm/.test(s))return "#dc2626";
 if(/coral|salm/.test(s))return "#fb7185";
 if(/rosa|pink|fucsia|magenta/.test(s))return "#ec4899";
 if(/marino|navy/.test(s))return "#1e3a8a";
 if(/celeste|cielo|sky/.test(s))return "#38bdf8";
 if(/turquesa|aqua|cian|teal/.test(s))return "#14b8a6";
 if(/azul|blue/.test(s))return "#2563eb";
 if(/menta|mint/.test(s))return "#6ee7b7";
 if(/verde|green|oliva|esmeralda/.test(s))return "#16a34a";
 if(/amarillo|yellow|lim/.test(s))return "#eab308";
 if(/naranja|orange/.test(s))return "#f97316";
 if(/lila|lavanda/.test(s))return "#c084fc";
 if(/morado|violeta|p[uú]rpura|purple/.test(s))return "#7c3aed";
 if(/caf[eé]|marr[oó]n|madera|parota|chocolate/.test(s))return "#78350f";
 if(/beige|arena|kraft|crema/.test(s))return "#d6b892";
 return "#64748b";
}
function productSizeOptions(p){
 var out=[],seen={};
 var add=function(s){
  var t=String(s||"").trim();if(!t)return;
  var k=t.toLowerCase();if(seen[k])return;
  seen[k]=true;out.push(t);
 };
 if(Array.isArray(p.pubSizes))p.pubSizes.forEach(add);
 var stock=getActiveStockList();
 var pSec=pubSectionKeyFor(p);
 var pLow=String(p.name||"").toLowerCase();
 stock.forEach(function(it){
  if(!it.size)return;
  var iSec=it.sec||pubSectionKeyFor({tech:it.tech});
  if(iSec!==pSec)return;
  var base=normalizeStockBaseName(it.name,it.color).toLowerCase();
  var kw=pLow.split(/\s+/)[0]||"";
  var match=(p.invId&&it.id===p.invId)||(base===pLow)||(base.length>=3&&pLow.indexOf(base)>=0)||(kw.length>=3&&base.indexOf(kw)>=0);
  if(match)String(it.size).split(",").forEach(add);
 });
 return out;
}
function productColorOptions(p){
 if(p.tech==="service"||p.isService)return [];
 if(Array.isArray(p.pubColors)&&p.pubColors.length&&!(db.inv&&db.inv.length))return p.pubColors;
 var out=[],seen={};
 var add=function(name,hex){
  var nm=String(name||"").trim();if(!nm)return;
  var k=nm.toLowerCase();if(seen[k])return;
  seen[k]=true;
  out.push({name:nm,hex:hex||colorNameToHex(nm)});
 };
 if(Array.isArray(p.pubColors))p.pubColors.forEach(function(c){add(c.name,c.hex)});
 var pSec=pubSectionKeyFor(p);
 var stockList=getActiveStockList().filter(function(i){return itemColorList(i).length>0});
 if(p.invId){
  var linked=stockList.filter(function(i){return i.id===p.invId})[0];
  if(linked)itemColorList(linked).forEach(function(c){add(c.name,c.hex)});
 }
 var pLow=String(p.name||"").toLowerCase(),kw=pLow.split(/\s+/)[0]||"";
 stockList.forEach(function(i){
  var iSec=i.sec||pubSectionKeyFor({tech:i.tech});
  if(iSec!==pSec)return;
  var base=normalizeStockBaseName(i.name,i.color).toLowerCase();
  var ok=(base===pLow)||(base.length>=3&&pLow.indexOf(base)>=0)||(kw.length>=3&&String(i.name||"").toLowerCase().indexOf(kw)>=0);
  if(ok)itemColorList(i).forEach(function(c){add(c.name,c.hex)});
 });
 var vars=(p.var||"").split(",").map(function(v){return v.trim()}).filter(Boolean);
 vars.forEach(function(v){
  if(/^(chica|mediana|grande|pla|petg|tpu|abs|est[aá]ndar|brillante|mate)$/i.test(v)&&out.length>0)return;
  add(v,colorNameToHex(v));
 });
 return out;
}
function pickDetailColor(idx,name){
 var dots=document.querySelectorAll("#dColorDots .pub-clr-dot");
 for(var i=0;i<dots.length;i++)dots[i].classList.toggle("on",i===idx);
 if($("dVar"))$("dVar").value=name||"";
 if($("dColorLbl"))$("dColorLbl").textContent=name||"";
}
function pickDetailSize(idx,size){
 var ps=document.querySelectorAll("#dSizePills .det-size-pill");
 for(var i=0;i<ps.length;i++)ps[i].classList.toggle("on",i===idx);
 if($("dSize"))$("dSize").value=size||"";
}
function pickDetailSvcOpt(idx,val){
 var ps=document.querySelectorAll("#dSvcOptRow .det-size-pill");
 for(var i=0;i<ps.length;i++)ps[i].classList.toggle("on",i===idx);
 if($("dVar"))$("dVar").value=val||"";
}
var detSelectedExtras={};
function toggleDetailSvcExtra(pid,idx){
 detSelectedExtras[idx]=!detSelectedExtras[idx];
 var row=document.querySelector('#dSvcExtrasList [data-sex="'+idx+'"]');
 if(row){
  row.classList.toggle("on",!!detSelectedExtras[idx]);
  var chk=row.querySelector(".det-ex-chk");
  if(chk)chk.textContent=detSelectedExtras[idx]?"✓":"";
 }
 updateDetailServiceTotal(pid);
}
function getSelectedDetailExtras(p){
 var list=(p&&Array.isArray(p.serviceExtras))?p.serviceExtras:[];
 var out=[];
 for(var i=0;i<list.length;i++)if(detSelectedExtras[i])out.push(list[i]);
 return out;
}
function detailServiceFinalTotal(p){
 var qty=Math.max(1,+($("dQty")?$("dQty").value:1)||1);
 var base=(p.mode==="quote")?0:(+p.price||0);
 var exSum=getSelectedDetailExtras(p).reduce(function(a,e){return a+(+e.price||0)},0);
 return (base+exSum)*qty;
}
function updateDetailServiceTotal(pid){
 var p=findCatalogProductById(pid);if(!p)return;
 var tot=detailServiceFinalTotal(p);
 var depPct=(p.dep!=null?p.dep:50);
 var depAmt=Math.round(tot*(depPct/100));
 if($("dSvcPriceVal"))$("dSvcPriceVal").innerHTML=(p.mode==="quote"&&tot===0)?"A cotizar":mx(tot);
 if($("dSvcDepVal"))$("dSvcDepVal").textContent=(p.mode==="quote"&&tot===0)?(depPct+"% del total"):mx(depAmt);
}
function openDetail(id){
 var p=findCatalogProductById(id);
 if(!p)return;
 detSelectedExtras={};
 var isSvc=(p.tech==="service"||p.isService);
 var pubSec=pubSectionKeyFor(p);
 var is3dPub=(pubSec==="3d");
 var isVinPub=(pubSec==="vinyl");
 var cm3d=is3dPub?(p.colorMode3d||"1"):"";
 var cm3dLbl=is3dPub?label3dColorMode(cm3d):"";
 var vinMatLbl=isVinPub?((p.stickerMat||"Vinil brillante")+(p.stickerLam?" · Con laminado protector":"")):"";
 var dep=p.mode==="quote"?p.dep+"% del total":mx(p.price*p.dep/100);
 var colors=(isSvc||is3dPub||isVinPub)?[]:productColorOptions(p);
 var sizes=isSvc?[]:productSizeOptions(p);
 var svcOpts=isSvc?(p.var||"").split(",").map(function(v){return v.trim()}).filter(Boolean):[];
 var svcExtras=isSvc&&Array.isArray(p.serviceExtras)?p.serviceExtras:[];
 var detBdgs=renderProdBadgeTags(p);
 var imgs=Array.isArray(p.imgs)&&p.imgs.length?p.imgs:(p.img?[p.img]:[]);
 var mediaHtml=imgs.length>1?('<div class="gal-wrap"><div class="gal-track" id="detGalTrack" onscroll="onGalScroll()">'+
  imgs.map(function(src){return '<div class="gal-slide"><img src="'+src+'" alt="'+esc(p.name)+'"></div>'}).join("")+
  '</div><button class="gal-nav prev" type="button" onclick="galStep(-1)">‹</button><button class="gal-nav next" type="button" onclick="galStep(1)">›</button>'+
  '<div class="gal-dots" id="detGalDots">'+imgs.map(function(_,ix){return '<button class="gal-dot'+(ix===0?' on':'')+'" type="button" onclick="galGo('+ix+')"></button>'}).join("")+'</div></div>'):
  ('<div class="dim">'+(imgs[0]?'<img src="'+imgs[0]+'" alt="'+esc(p.name)+'">':'<span style="font-size:40px;font-weight:800">'+esc(p.name.slice(0,1))+'</span>')+'</div>');
 var colorPickerHtml=is3dPub?(
  '<div class="ds"><div class="drw" style="border:0;padding:0"><span>Acabado de color</span><b>'+(cm3d==="multi"?'🎨 ':'')+esc(cm3dLbl)+'</b></div><input type="hidden" id="dVar" value="'+esc(cm3dLbl)+'"></div>'
 ):(isVinPub?(
  '<div class="ds"><div class="drw" style="border:0;padding:0"><span>Material / acabado</span><b>'+esc(vinMatLbl)+'</b></div><input type="hidden" id="dVar" value="'+esc(vinMatLbl)+'"></div>'
 ):(colors.length?(
  '<div class="ds"><div class="pub-clr-hd"><label class="lb" style="margin:0">Colores disponibles</label><span class="pub-clr-sel" id="dColorLbl">'+esc(colors[0].name)+'</span></div>'+
  '<div class="pub-clr-row" id="dColorDots">'+colors.map(function(c,ix){
   return '<button type="button" class="pub-clr-dot'+(ix===0?' on':'')+'" title="'+esc(c.name)+'" aria-label="'+esc(c.name)+'" style="background:'+esc(c.hex)+'" onclick="pickDetailColor('+ix+',\''+esc(c.name).replace(/'/g,"\\'")+'\')"></button>';
  }).join("")+'</div><input type="hidden" id="dVar" value="'+esc(colors[0].name)+'"></div>'
 ):''));
 var sizePickerHtml=sizes.length?(
  '<div class="ds"><label class="lb">Tamaños disponibles</label><div class="det-size-row" id="dSizePills">'+sizes.map(function(sz,ix){
   return '<button type="button" class="det-size-pill'+(ix===0?' on':'')+'" onclick="pickDetailSize('+ix+',\''+esc(sz).replace(/'/g,"\\'")+'\')">'+esc(sz)+'</button>';
  }).join("")+'</div><input type="hidden" id="dSize" value="'+esc(sizes[0])+'"></div>'
 ):'';
 var svcOptHtml=svcOpts.length?(
  '<div class="ds"><label class="lb">Elige opción / frase disponible</label><div class="det-size-row" id="dSvcOptRow">'+svcOpts.map(function(op,ix){
   return '<button type="button" class="det-size-pill'+(ix===0?' on':'')+'" onclick="pickDetailSvcOpt('+ix+',\''+esc(op).replace(/'/g,"\\'")+'\')">'+esc(op)+'</button>';
  }).join("")+'</div><input type="hidden" id="dVar" value="'+esc(svcOpts[0])+'"></div>'
 ):'';
 var svcExtrasHtml=svcExtras.length?(
  '<div class="ds"><label class="lb">Servicios adicionales (opcionales)</label><div class="det-ex-list" id="dSvcExtrasList">'+svcExtras.map(function(ex,ix){
   return '<button type="button" class="det-ex-item" data-sex="'+ix+'" onclick="toggleDetailSvcExtra(\''+p.id+'\','+ix+')">'+
    '<span class="det-ex-l"><span class="det-ex-chk"></span><span>'+esc(ex.name)+'</span></span>'+
    '<span class="det-ex-pr mono">'+(+ex.price>0?('+'+mx(ex.price)):'Cotizar')+'</span>'+
   '</button>';
  }).join("")+'</div></div>'
 ):'';
 var contractBtnHtml=(isSvc&&p.showContract!==false)?('<button class="p2" style="width:100%" type="button" onclick="openPubContractView(\''+p.id+'\')">📄 Ver y descargar contrato</button>'):'';
 $("detBody").innerHTML='<h2>'+esc(p.name)+'</h2>'+(p.stockCat?('<p class="dd">'+esc(p.stockCat)+'</p>'):'')+
 (detBdgs?'<div style="display:flex;flex-wrap:wrap;gap:6px;margin:-4px 0 12px">'+detBdgs+'</div>':'')+
 mediaHtml+
 '<div class="ds">'+(p.desc?'<p style="margin:0 0 14px;color:var(--m);line-height:1.6">'+esc(p.desc)+'</p>':'')+
 '<div class="drw"><span>'+(isSvc?'Total estimado':'Precio')+'</span><b id="dSvcPriceVal">'+priceHtml(p)+'</b></div>'+
 '<div class="drw"><span>'+(isSvc?'Modalidad':'Tiempo de entrega')+'</span><b>'+(isSvc?esc(p.serviceUnit||"Por evento"):(p.days+' días hábiles'))+'</b></div>'+
 (db.look.dep?'<div class="drw" style="border:0"><span>Anticipo obligatorio</span><b id="dSvcDepVal">'+dep+'</b></div>':'')+
 '</div>'+
 colorPickerHtml+sizePickerHtml+svcOptHtml+svcExtrasHtml+
 '<div class="ds fg"><div class="fg two"><div><label class="lb">'+(isSvc?'Cantidad / días':('Cantidad'+((db.look.saleMode==="wholesale")?' (mín. '+(db.look.whMinQty||6)+')':'')))+'</label>'+
 '<input id="dQty" class="fd" type="number" min="'+((!isSvc&&db.look.saleMode==="wholesale")?(db.look.whMinQty||6):1)+'" value="'+((!isSvc&&db.look.saleMode==="wholesale")?(db.look.whMinQty||6):1)+'" oninput="'+(isSvc?('updateDetailServiceTotal(\''+p.id+'\')'):('updateDetailBulk(\''+p.id+'\')'))+'"></div>'+
 '<div><label class="lb">Tu nombre</label><input id="dName" class="fd"></div></div>'+
 '<div class="info-pill" id="dBulkBox" style="display:none;margin-top:0"></div>'+
 '<div><label class="lb">Tu WhatsApp / teléfono'+(isSvc?'':' (opcional)')+'</label><input id="dPhone" class="fd"></div>'+
 '<div><label class="lb">'+(isSvc?'Fecha del evento, ubicación o notas':'Notas de personalización')+'</label><textarea id="dNotes" class="fd" style="min-height:70px"></textarea></div></div>'+
 '<div class="fg" style="gap:9px">'+
 contractBtnHtml+
 '<button class="p1" style="width:100%" onclick="addToCart(\''+p.id+'\')">+ Agregar a tu pedido</button>'+
 '<button class="wa" onclick="sendWhats(\''+p.id+'\')">Solicitar directo por WhatsApp</button>'+
 '<button class="p2" style="width:100%" type="button" onclick="sharePubProduct(\''+p.id+'\')">↗ Compartir enlace del producto</button></div>';
 if(!isSvc)updateDetailBulk(p.id);
 openDrawer("detDrawer");
 if(typeof trackCatalogEvent==="function")trackCatalogEvent("view_product",p);
}
function updateCartBadges(){
 var totalQty=cart.reduce(function(a,it){return a+it.qty},0);
 if($("cartCount"))$("cartCount").textContent=totalQty;
 if($("cartFabCount"))$("cartFabCount").textContent=totalQty;
 if($("cartFab"))$("cartFab").classList.toggle("has",totalQty>0);
}
function addToCart(id){
 var p=findCatalogProductById(id);if(!p)return;
 var isSvc=(p.tech==="service"||p.isService);
 var minQ=(!isSvc&&db.look.saleMode==="wholesale")?Math.max(2,+db.look.whMinQty||6):1;
 var rawQ=$("dQty")?(+$("dQty").value||0):minQ;
 if(rawQ<minQ){if($("dQty"))$("dQty").value=minQ;updateDetailBulk(id);toast("Pedido mínimo de mayoreo: "+minQ+" piezas");return}
 var qty=Math.max(minQ,rawQ);
 var vrParts=[];
 if($("dVar")&&$("dVar").value)vrParts.push($("dVar").value);
 if($("dSize")&&$("dSize").value)vrParts.push($("dSize").value);
 var selEx=isSvc?getSelectedDetailExtras(p):[];
 if(selEx.length)vrParts.push("+ "+selEx.map(function(e){return e.name}).join(", "));
 var vr=vrParts.join(" · ");
 var notes=$("dNotes")?$("dNotes").value.trim():"";
 var unitPrice=(+p.price||0)+selEx.reduce(function(a,e){return a+(+e.price||0)},0);
 var existing=cart.filter(function(it){return it.prodId===p.id&&it.vr===vr&&it.notes===notes})[0];
 if(existing)existing.qty+=qty;
 else cart.push({id:uid(),prodId:p.id,name:p.name,vr:vr,qty:qty,price:unitPrice,mode:(unitPrice>0&&p.mode==="quote")?"from":p.mode,dep:+p.dep||50,days:+p.days||1,notes:notes});
 updateCartBadges();closeDrawers();toast("Agregado a tu pedido ("+qty+")");
 if(typeof trackCatalogEvent==="function")trackCatalogEvent("add_cart",p);
}
function openCart(){renderCart();openDrawer("cartDrawer")}
function renderCart(){
 var box=$("cartBody");if(!box)return;
 if(!cart.length){
  box.innerHTML='<div class="emp">Tu pedido está vacío.<br>Selecciona cualquier producto del catálogo para agregarlo.</div>';
  return;
 }
 var estTotal=0,estDep=0,hasQuote=false,maxDays=0;
 for(var i=0;i<cart.length;i++){
  var it=cart[i];
  if(it.days>maxDays)maxDays=it.days;
  if(it.mode==="quote")hasQuote=true;
  else{var disc=bulkDiscountFor(it.qty);var sub=Math.round(it.price*it.qty*(1-disc/100));estTotal+=sub;estDep+=sub*(it.dep/100)}
 }
 box.innerHTML='<div class="ds">'+cart.map(function(it){
  var disc=bulkDiscountFor(it.qty);
  var subVal=Math.round(it.price*it.qty*(1-disc/100));
  var subLbl=it.mode==="quote"?"Por cotizar":((it.mode==="from"?"Desde ":"")+mx(subVal)+(disc>0?' <span style="color:var(--g);font-size:10.5px">(−'+disc+'%)</span>':""));
  return '<div class="ci"><div class="cih"><div><b>'+esc(it.name)+'</b>'+(it.vr?' <span style="color:var(--m);font-size:11px">('+esc(it.vr)+')</span>':'')+
  (it.notes?'<div style="color:var(--m);font-size:10.5px;margin-top:3px">Nota: '+esc(it.notes)+'</div>':'')+'</div>'+
  '<button class="gh sm" style="color:var(--b);min-height:24px;padding:0 6px" onclick="remCart(\''+it.id+'\')">×</button></div>'+
  '<div class="mt"><span><button class="gh sm" onclick="adjCart(\''+it.id+'\',-1)">−</button> <b class="mono">'+it.qty+'</b> <button class="gh sm" onclick="adjCart(\''+it.id+'\',1)">+</button></span><b class="mono">'+subLbl+'</b></div></div>';
 }).join("")+'</div>'+
 '<div class="ds">'+
 '<div class="drw"><span>Total estimado</span><b class="mono">'+(estTotal>0?mx(estTotal):"Por cotizar")+(hasQuote&&estTotal>0?" + por cotizar":"")+'</b></div>'+
 (db.look.dep&&estDep>0?'<div class="drw"><span>Anticipo estimado</span><b class="mono">'+mx(estDep)+'</b></div>':'')+
 '<div class="drw" style="border:0"><span>Entrega estimada</span><b>Hasta '+maxDays+' días hábiles</b></div></div>'+
 '<div class="ds fg">'+
 '<div class="fg two"><div><label class="lb">Tu nombre</label><input id="cCustName" class="fd"></div>'+
 '<div><label class="lb">Tu WhatsApp / teléfono</label><input id="cCustPhone" class="fd"></div></div>'+
 '<div><label class="lb">Notas generales</label><textarea id="cCustNotes" class="fd" style="min-height:68px"></textarea></div>'+
 '<button class="wa" onclick="sendCartWhats()">Enviar pedido completo por WhatsApp</button>'+
 '<button class="gh" style="width:100%;color:var(--b)" onclick="clearCart()">Vaciar pedido</button></div>';
}
function adjCart(id,d){
 var minQ=(db.look.saleMode==="wholesale")?Math.max(2,+db.look.whMinQty||6):1;
 for(var i=0;i<cart.length;i++)if(cart[i].id===id){
  var next=cart[i].qty+d;
  if(next<minQ){
   if(d<0&&minQ>1&&cart[i].qty===minQ){toast("Mínimo de mayoreo: "+minQ+" pzs (usa × para quitar)");return}
   if(next<=0)cart.splice(i,1);else cart[i].qty=minQ;
  }else cart[i].qty=next;
  break;
 }
 updateCartBadges();renderCart();
}
function remCart(id){cart=cart.filter(function(it){return it.id!==id});updateCartBadges();renderCart()}
function clearCart(){cart=[];updateCartBadges();renderCart();toast("Pedido vaciado")}
function sendCartWhats(){
 if(!cart.length)return;
 var name=($("cCustName")?$("cCustName").value:"").trim()||"Cliente";
 var phone=($("cCustPhone")?$("cCustPhone").value:"").trim();
 var gNotes=($("cCustNotes")?$("cCustNotes").value:"").trim();
 var estTotal=0,hasQuote=false,lines=[],summary=[];
 for(var i=0;i<cart.length;i++){
  var it=cart[i];
  var disc=bulkDiscountFor(it.qty);
  var subVal=Math.round(it.price*it.qty*(1-disc/100));
  var sub=it.mode==="quote"?"Cotizar":((it.mode==="from"?"Desde ":"")+mx(subVal)+(disc>0?" (-"+disc+"% mayoreo)":""));
  if(it.mode==="quote")hasQuote=true;else estTotal+=subVal;
  lines.push("• "+it.qty+"× "+it.name+(it.vr?" ("+it.vr+")":"")+" — "+sub+(it.notes?" ["+it.notes+"]":""));
  summary.push(it.name+(it.vr?" ("+it.vr+")":"")+" x"+it.qty);
 }
 var txt="Hola "+db.settings.name+", me gustaría solicitar este pedido:\n\n"+lines.join("\n")+
 "\n\nTotal estimado: "+(estTotal>0?mx(estTotal):"Por cotizar")+(hasQuote&&estTotal>0?" + artículos por cotizar":"")+
 (gNotes?"\nNotas: "+gNotes:"")+
 "\n\nNombre: "+name+(phone?"\nTel: "+phone:"");
 db.requests.unshift({id:uid(),date:new Date().toLocaleDateString("es-MX"),client:name,
 product:summary.join(", "),phone:phone||"Por WhatsApp",notes:gNotes,status:"Nueva"});
 save();
 var waNum=formatWa(db.settings.wa);
 window.open("https://wa.me/"+waNum+"?text="+encodeURIComponent(txt),"_blank");
 if(typeof trackCatalogEvent==="function")trackCatalogEvent("whatsapp_click",{id:"cart",name:"Pedido completo ("+cart.length+")"});
 cart=[];updateCartBadges();closeDrawers();toast("Pedido enviado y registrado");
}
function sendWhats(id){
 var p=findCatalogProductById(id);if(!p)return;
 var isSvc=(p.tech==="service"||p.isService);
 var minQ=(!isSvc&&db.look.saleMode==="wholesale")?Math.max(2,+db.look.whMinQty||6):1;
 var rawQ=$("dQty")?(+$("dQty").value||0):minQ;
 if(rawQ<minQ){if($("dQty"))$("dQty").value=minQ;updateDetailBulk(id);toast("Pedido mínimo de mayoreo: "+minQ+" piezas");return}
 var qty=Math.max(minQ,rawQ);
 var name=($("dName")?$("dName").value:"").trim()||"Cliente";
 var phone=($("dPhone")?$("dPhone").value:"").trim();
 var notes=($("dNotes")?$("dNotes").value:"").trim();
 var vr=$("dVar")?$("dVar").value:"";
 var sz=$("dSize")?$("dSize").value:"";
 var selEx=isSvc?getSelectedDetailExtras(p):[];
 var extraTxt=selEx.length?("\nAdicionales: "+selEx.map(function(e){return e.name+(+e.price>0?" (+"+mx(e.price)+")":"")}).join(", ")):"";
 var svcTot=isSvc?detailServiceFinalTotal(p):0;
 var disc=isSvc?0:bulkDiscountFor(qty);
 var discTxt=(disc>0&&p.mode!=="quote"&&p.price>0)?("\nDescuento mayoreo estimado: "+disc+"% (Total est. "+mx(Math.round(p.price*qty*(1-disc/100)))+")"):"";
 var vrAll=[vr,sz].filter(Boolean).join(" · ");
 var txt="Hola "+db.settings.name+", me interesa:\n\n"+p.name+(vrAll?" ("+vrAll+")":"")+
 "\nCantidad: "+qty+
 extraTxt+
 (isSvc&&svcTot>0?("\nTotal estimado: "+mx(svcTot)):("\nPrecio publicado: "+priceLabel(p)+discTxt))+
 (isSvc?("\nModalidad: "+(p.serviceUnit||"Por evento")):("\nEntrega estimada: "+p.days+" días"))+
 (notes?"\n"+(isSvc?"Fecha / notas: ":"Personalización: ")+notes:"")+
 "\n\nMi nombre es "+name+(phone?" ("+phone+")":"")+".";
 db.requests.unshift({id:uid(),date:new Date().toLocaleDateString("es-MX"),client:name,
 product:p.name+(vrAll?" ("+vrAll+")":"")+(selEx.length?(" + "+selEx.map(function(e){return e.name}).join(", ")):"")+" x"+qty,phone:phone||"Por WhatsApp",notes:notes,status:"Nueva"});
 save();
 if(typeof trackCatalogEvent==="function")trackCatalogEvent("whatsapp_click",p);
 window.open("https://wa.me/"+formatWa(db.settings.wa)+"?text="+encodeURIComponent(txt),"_blank");
 closeDrawers();toast("Solicitud registrada");
}

/* DRAWERS */
function openDrawer(id){
 closeDrawers();
 var d=$(id);if(!d)return;
 d.classList.add("on");document.body.classList.add("dro");
}
function closeDrawers(){
 var d=document.querySelectorAll(".dr");for(var i=0;i<d.length;i++)d[i].classList.remove("on");
 document.body.classList.remove("dro");
}
function refreshCounts(){
 var cobN=(db.jobs||[]).filter(function(j){return (+j.balance||0)>0}).length;
 if($("shCobDot"))$("shCobDot").classList.toggle("on",cobN>0);
 if($("cobrosCount")){$("cobrosCount").textContent=cobN;$("cobrosCount").style.display=cobN>0?"inline-grid":"none"}
 var visN=db.products.filter(function(p){return p.vis}).length;
 if($("catCount")){$("catCount").textContent=visN;$("catCount").classList.toggle("on",visN>0)}
}

/* SEGURIDAD CONTRASEÑA / PIN LARGO, CATÁLOGO PROTEGIDO Y PWA */
var deferredPwaPrompt=null,pinCallback=null,pubTapCount=0,pubTapTimer=null;
var isPublicUrlMode=(location.search.indexOf("catalogo=1")>=0)||(/[?&]p=[^&]+/.test(location.search));
var isAdminUrlMode=location.search.indexOf("admin=1")>=0;
var pendingDeepProdId=(function(){try{return (new URLSearchParams(location.search).get("p")||"").trim()}catch(e){return ""}})();
function tryOpenPendingDeepProduct(){
 if(!pendingDeepProdId)return false;
 var found=findCatalogProductById(pendingDeepProdId);
 if(!found)return false;
 var targetId=pendingDeepProdId;
 pendingDeepProdId="";
 openDetail(targetId);
 return true;
}
function isHostedWeb(){
 return location.protocol.indexOf("http")===0&&!/^(localhost|127\.0\.0\.1|192\.168\.|10\.)/.test(location.hostname);
}
function isGuestPublicVisit(){
 if(IS_ADMIN_PAGE&&!isPublicUrlMode)return false;
 return isPublicUrlMode||(isHostedWeb()&&!sbHasActiveSession());
}
function hasAdminPin(){return false}
function isAdminUnlocked(){return true}
function togglePwdVis(id){
 var inp=$(id);if(!inp)return;
 inp.type=(inp.type==="password")?"text":"password";
}
function syncSecurityUI(){
 if($("swTicketBank"))$("swTicketBank").classList.toggle("on",db.settings.ticketBank!==false);
 if($("swTicketQr"))$("swTicketQr").classList.toggle("on",db.settings.ticketQr!==false);
 if($("sbLockBtn"))$("sbLockBtn").style.display="none";
 syncPublicAdminBtn();
}
function syncPublicAdminBtn(){
 var btn=$("pubAdminBtn");if(!btn)return;
 var hide=isPublicUrlMode&&!pubAdminUnlockedSession&&db.settings.hideAdminInPublic!==false;
 btn.style.display=hide?"none":"inline-flex";
 syncPubAdminBar();
}
function toggleTicketBank(){db.settings.ticketBank=!(db.settings.ticketBank!==false);save();syncSecurityUI()}
function toggleTicketQr(){db.settings.ticketQr=!(db.settings.ticketQr!==false);save();syncSecurityUI()}
function toggleHidePubAdmin(){db.settings.hideAdminInPublic=!(db.settings.hideAdminInPublic!==false);save();syncSecurityUI()}
function saveAdminPin(val){
 var clean=String(val||"").trim().slice(0,32);
 db.settings.adminPin=clean;
 if(clean.length>=4){
  try{sessionStorage.setItem("nothink_pin_ok",clean)}catch(e){}
 }else{
  try{sessionStorage.removeItem("nothink_pin_ok")}catch(e){}
 }
 save();syncSecurityUI();
}
var pubLogoHoldTimer=null;
function triggerSecretPubAdmin(){
 if(!document.body.classList.contains("pub")){
  openPublic(true);
  return;
 }
 if(canUsePubAdmin()){
  openPubAdminToolsModal();
  return;
 }
 openPubAdminWithPin();
}
function startPubLogoHold(e){
 if(e&&e.button&&e.button!==0)return;
 cancelPubLogoHold();
 var av=$("pubAvatar");
 if(av){
  av.classList.remove("holding");
  void av.offsetWidth;
  av.classList.add("holding");
 }
 pubLogoHoldTimer=setTimeout(function(){
  cancelPubLogoHold();
  try{if(navigator.vibrate)navigator.vibrate(45)}catch(err){}
  triggerSecretPubAdmin();
 },5000);
}
function cancelPubLogoHold(){
 if(pubLogoHoldTimer){clearTimeout(pubLogoHoldTimer);pubLogoHoldTimer=null}
 var av=$("pubAvatar");
 if(av)av.classList.remove("holding");
}
function initPubLogoHold(){
 var av=$("pubAvatar");
 if(!av||av.dataset.holdBound)return;
 av.dataset.holdBound="1";
 av.addEventListener("pointerdown",startPubLogoHold);
 av.addEventListener("pointerup",cancelPubLogoHold);
 av.addEventListener("pointercancel",cancelPubLogoHold);
 av.addEventListener("pointerleave",cancelPubLogoHold);
 av.addEventListener("contextmenu",function(e){e.preventDefault()});
}
function requestClosePublic(){
 if(isAdminUnlocked()){closePublic();return}
 openPinModal(function(){closePublic()});
}
function openPinModal(onOk){
 pinCallback=onOk||null;
 var inp=$("pinPassIn");
 if(inp){inp.value="";inp.type="password"}
 if($("pinErr"))$("pinErr").textContent="";
 if($("pinModal"))$("pinModal").classList.add("on");
 setTimeout(function(){if($("pinPassIn"))$("pinPassIn").focus()},80);
}
function closePinModal(){
 pinCallback=null;
 if($("pinPassIn"))$("pinPassIn").value="";
 if($("pinModal"))$("pinModal").classList.remove("on");
}
function submitAdminPass(){
 var inp=$("pinPassIn");
 var val=inp?String(inp.value||"").trim():"";
 var saved=String((db.settings&&db.settings.adminPin)||"").trim();
 if(!val){
  if($("pinErr"))$("pinErr").textContent="Escribe tu contraseña o PIN";
  if(inp)inp.focus();
  return;
 }
 if(val===saved){
  try{sessionStorage.setItem("nothink_pin_ok",saved)}catch(e){}
  var cb=pinCallback;closePinModal();
  if(cb)cb();
  toast("Acceso concedido");
 }else{
  if($("pinErr"))$("pinErr").textContent="Contraseña o PIN incorrecto";
  if(inp){inp.focus();inp.select()}
 }
}
function lockAdminNow(){
 if(!hasAdminPin())return toast("Primero configura una contraseña o PIN (mín. 4 caracteres)");
 try{sessionStorage.removeItem("nothink_pin_ok")}catch(e){}
 pubAdminUnlockedSession=false;pubAdminEditMode=false;
 openPublic(false);
 toast("Panel bloqueado con contraseña");
}
function isPwaStandalone(){
 try{return window.matchMedia("(display-mode: standalone)").matches||window.navigator.standalone===true}catch(e){return false}
}
function syncPwaInstallButtons(){
 var installed=isPwaStandalone();
 if($("pwaInstallBtn"))$("pwaInstallBtn").style.display=installed?"none":"inline-flex";
 if($("pubShareInstallBtn"))$("pubShareInstallBtn").style.display=installed?"none":"inline-flex";
}
function openPwaGuideModal(){
 var ua=navigator.userAgent||"";
 var isIos=/iPad|iPhone|iPod/i.test(ua)&&!window.MSStream;
 var isAndroid=/Android/i.test(ua);
 var steps=[];
 if(isIos){
  if($("pwaGuideSub"))$("pwaGuideSub").textContent="Instalación en iPhone / iPad (Safari)";
  steps=[
   "Abre <b>nothink.cc</b> en <b>Safari</b> (si estás en Instagram o WhatsApp, elige primero <i>Abrir en Safari</i>).",
   "Toca el botón de <b>Compartir</b> (cuadro con flecha hacia arriba) en la barra inferior.",
   "Desliza y toca <b>Agregar a pantalla de inicio</b> → <b>Agregar</b>. Quedará instalada con tu logo."
  ];
 }else if(isAndroid){
  if($("pwaGuideSub"))$("pwaGuideSub").textContent="Instalación en Android (Chrome / Samsung Internet)";
  steps=[
   "Abre <b>nothink.cc</b> en <b>Chrome</b> o <b>Samsung Internet</b>.",
   "Toca el menú <b>⋮</b> (arriba a la derecha).",
   "Selecciona <b>Instalar aplicación</b> o <b>Agregar a pantalla principal</b> → <b>Instalar</b>."
  ];
 }else{
  if($("pwaGuideSub"))$("pwaGuideSub").textContent="Instalación en computadora (Chrome / Edge)";
  steps=[
   "Abre <b>nothink.cc</b> en <b>Chrome</b> o <b>Edge</b>.",
   "Haz clic en el ícono de <b>Instalar</b> (pantalla con flecha) al final de la barra de direcciones, o en el menú <b>⋮ → Guardar y compartir → Instalar página como app</b>."
  ];
 }
 if($("pwaGuideSteps"))$("pwaGuideSteps").innerHTML=steps.map(function(s,idx){
  return '<div class="cloud-step"><span class="cloud-num">'+(idx+1)+'</span><div>'+s+'</div></div>';
 }).join("");
 if($("pwaGuideModal"))$("pwaGuideModal").classList.add("on");
}
function closePwaGuideModal(){
 if($("pwaGuideModal"))$("pwaGuideModal").classList.remove("on");
}
function triggerPwaInstall(){
 if(isPwaStandalone())return toast("La app ya está instalada ✓");
 if(!deferredPwaPrompt){
  openPwaGuideModal();
  return;
 }
 deferredPwaPrompt.prompt();
 deferredPwaPrompt.userChoice.then(function(choice){
  deferredPwaPrompt=null;
  if(choice&&choice.outcome==="accepted")toast("¡App instalada con éxito! ✓");
  syncPwaInstallButtons();
 }).catch(function(){openPwaGuideModal()});
}
window.addEventListener("beforeinstallprompt",function(e){
 e.preventDefault();deferredPwaPrompt=e;
 syncPwaInstallButtons();
});
window.addEventListener("appinstalled",function(){
 deferredPwaPrompt=null;
 syncPwaInstallButtons();
 toast("App instalada en tu dispositivo ✓");
});
function forceRefreshApp(){
 toast("Buscando versión más reciente...");
 var reloadClean=function(){
  var sep=location.search?(location.search.indexOf("_v=")>=0?location.search.replace(/([?&])_v=\d+/,"$1_v="+Date.now()):location.search+"&_v="+Date.now()):("?_v="+Date.now());
  location.replace(location.pathname+sep+location.hash);
 };
 var tasks=[];
 if("caches" in window){
  tasks.push(caches.keys().then(function(ks){return Promise.all(ks.map(function(k){return caches.delete(k)}))}).catch(function(){}));
 }
 if("serviceWorker" in navigator){
  tasks.push(navigator.serviceWorker.getRegistrations().then(function(rs){return Promise.all(rs.map(function(r){return r.unregister()}))}).catch(function(){}));
 }
 Promise.all(tasks).then(reloadClean,reloadClean);
}
if("serviceWorker" in navigator&&location.protocol.indexOf("http")===0){
 var swReloaded=false;
 navigator.serviceWorker.addEventListener("controllerchange",function(){
  if(swReloaded)return;
  try{if(sessionStorage.getItem("nt_sw_reloaded")===APP_VERSION)return;sessionStorage.setItem("nt_sw_reloaded",APP_VERSION)}catch(e){}
  swReloaded=true;
  location.reload();
 });
 window.addEventListener("load",function(){
  navigator.serviceWorker.register("./sw.js",{updateViaCache:"none"}).then(function(reg){
   try{reg.update()}catch(e){}
  }).catch(function(){});
 });
}

/* =========================================================================
   v5.33 SUPABASE AUTH REAL (JWT + RLS + RUTAS PROTEGIDAS) + GITHUB catalogo.json
   ========================================================================= */
var DEFAULT_SB_URL="https://algktlkhcmgwffjfmqwb.supabase.co";
var DEFAULT_SB_KEY="sb_publishable_EqoN7A44IO0ma3BVCRKqog_0zWmUPwA";
var CLOUD_CFG_KEY="nothink_cloud_cfg_v1",SB_SESS_KEY="nothink_sb_session_v1";
var cloudPublicCfg={url:DEFAULT_SB_URL,publishableKey:DEFAULT_SB_KEY};
var cloudAutoTimer=null,cloudSyncBusy=false,cloudBootDone=false,sbGateCallback=null;

function loadCloudCfg(){
 try{
  var raw=localStorage.getItem(CLOUD_CFG_KEY);
  var o=raw?JSON.parse(raw):{};
  var url=String(o.url||DEFAULT_SB_URL).trim().replace(/\/+$/,"");
  var key=String(o.publishableKey||o.anonKey||DEFAULT_SB_KEY).trim();
  return {url:url,publishableKey:key,autoSync:o.autoSync!==false,protectAdmin:!!o.protectAdmin,lastSyncIso:o.lastSyncIso||""};
 }catch(e){return {url:DEFAULT_SB_URL,publishableKey:DEFAULT_SB_KEY,autoSync:true,protectAdmin:false,lastSyncIso:""}}
}
function saveCloudCfgObj(o){
 try{localStorage.setItem(CLOUD_CFG_KEY,JSON.stringify(o))}catch(e){}
 syncCloudUI();
}
function saveCloudCfg(){
 var cur=loadCloudCfg();
 cur.url=(($("clUrl")?$("clUrl").value:"")||DEFAULT_SB_URL).trim().replace(/\/+$/,"");
 cur.publishableKey=(($("clAnon")?$("clAnon").value:"")||DEFAULT_SB_KEY).trim();
 saveCloudCfgObj(cur);
}
function loadSbSession(){
 try{
  var raw=localStorage.getItem(SB_SESS_KEY);
  var s=raw?JSON.parse(raw):null;
  if(!s||!s.access_token||!s.user||!s.user.id)return null;
  return s;
 }catch(e){return null}
}
function saveSbSession(data){
 if(!data||!data.access_token||!data.user){
  try{localStorage.removeItem(SB_SESS_KEY)}catch(e){}
  syncCloudUI();
  return null;
 }
 var exp=data.expires_at?+data.expires_at:(Math.floor(Date.now()/1000)+(+data.expires_in||3600));
 var s={
  access_token:data.access_token,
  refresh_token:data.refresh_token||"",
  expires_at:exp,
  user:{id:data.user.id,email:data.user.email||""}
 };
 try{localStorage.setItem(SB_SESS_KEY,JSON.stringify(s))}catch(e){}
 syncCloudUI();
 return s;
}
function sbHasActiveSession(){
 var s=loadSbSession();
 return !!(s&&s.access_token&&s.user&&s.user.id);
}
function sbRequiresAdminAuth(){
 if(sbHasActiveSession())return false;
 var c=loadCloudCfg();
 return !!(isHostedWeb()||c.protectAdmin);
}
function toggleCloudAutoSync(){
 var cur=loadCloudCfg();
 cur.autoSync=!cur.autoSync;
 saveCloudCfgObj(cur);
 toast(cur.autoSync?"Sincronización automática activada":"Sincronización manual");
}
function toggleSbProtectAdmin(){
 var cur=loadCloudCfg();
 cur.protectAdmin=!cur.protectAdmin;
 saveCloudCfgObj(cur);
 toast(cur.protectAdmin?"Rutas Admin protegidas con tu cuenta Supabase 🔒":"Protección por cuenta Supabase desactivada");
}
function effectivePublicCloud(){
 var c=loadCloudCfg();
 if(c.url&&c.publishableKey)return {url:c.url,publishableKey:c.publishableKey};
 return cloudPublicCfg;
}
function sbHeaders(key,jwt){
 var h={"Content-Type":"application/json","apikey":key};
 if(jwt)h["Authorization"]="Bearer "+jwt;
 return h;
}
function sbEnsureFreshSession(){
 var s=loadSbSession();
 if(!s)return Promise.resolve(null);
 var now=Math.floor(Date.now()/1000);
 if(s.expires_at&&s.expires_at-now>90)return Promise.resolve(s);
 if(!s.refresh_token)return Promise.resolve(s);
 var c=loadCloudCfg();
 return fetch(c.url+"/auth/v1/token?grant_type=refresh_token",{
  method:"POST",headers:sbHeaders(c.publishableKey),body:JSON.stringify({refresh_token:s.refresh_token})
 }).then(function(r){
  if(!r.ok)throw new Error("refresh_failed");
  return r.json();
 }).then(function(data){
  return saveSbSession(data);
 }).catch(function(){
  saveSbSession(null);
  return null;
 });
}
function sbSignInWith(email,pass){
 var c=loadCloudCfg();
 return fetch(c.url+"/auth/v1/token?grant_type=password",{
  method:"POST",headers:sbHeaders(c.publishableKey),body:JSON.stringify({email:email,password:pass})
 }).then(function(r){
  return r.json().then(function(j){
   if(!r.ok)throw new Error(j.error_description||j.msg||j.message||("HTTP "+r.status));
   return j;
  });
 }).then(function(data){
  return saveSbSession(data);
 });
}
function sbSignIn(){
 var em=($("sbEmail")?$("sbEmail").value:"").trim();
 var pw=($("sbPass")?$("sbPass").value:"");
 if(!em||!pw)return toast("Escribe tu correo y contraseña");
 if($("clTestMsg"))$("clTestMsg").textContent="Iniciando sesión en Supabase...";
 sbSignInWith(em,pw).then(function(){
  if($("sbPass"))$("sbPass").value="";
  toast("Sesión iniciada en Supabase ✓");
  cloudPullPrivate(true).then(function(pulled){
   if(!pulled)cloudPushAll(true);
  });
 }).catch(function(err){
  var m=String(err&&err.message||err);
  if(/Invalid login/i.test(m))m="Correo o contraseña incorrectos";
  else if(/Email not confirmed/i.test(m))m="Confirma primero tu correo electrónico desde el mensaje que envió Supabase";
  if($("clTestMsg"))$("clTestMsg").textContent="Error: "+m;
  toast(m);
 });
}
function sbSignUp(){
 var em=($("sbEmail")?$("sbEmail").value:"").trim();
 var pw=($("sbPass")?$("sbPass").value:"");
 if(!em||em.indexOf("@")<1)return toast("Escribe un correo electrónico válido");
 if(pw.length<6)return toast("La contraseña debe tener al menos 6 caracteres");
 var c=loadCloudCfg();
 if($("clTestMsg"))$("clTestMsg").textContent="Creando tu cuenta segura en Supabase...";
 fetch(c.url+"/auth/v1/signup",{
  method:"POST",
  headers:sbHeaders(c.publishableKey),
  body:JSON.stringify({email:em,password:pw,options:{emailRedirectTo:location.origin+location.pathname}})
 }).then(function(r){
  return r.json().then(function(j){
   if(!r.ok)throw new Error(j.error_description||j.msg||j.message||("HTTP "+r.status));
   return j;
  });
 }).then(function(data){
  if(data&&data.access_token&&data.user){
   saveSbSession(data);
   if($("sbPass"))$("sbPass").value="";
   toast("¡Cuenta creada y conectada! Subiendo tu catálogo...");
   cloudPushAll(false);
  }else{
   if($("clTestMsg"))$("clTestMsg").textContent="✓ Cuenta creada. Revisa tu correo ("+em+"), abre el enlace de confirmación de Supabase y luego toca 'Iniciar sesión'.";
   toast("Cuenta creada · revisa tu correo para confirmar ✓");
  }
 }).catch(function(err){
  var m=String(err&&err.message||err);
  if(/already registered/i.test(m))m="Ese correo ya está registrado · toca 'Iniciar sesión'";
  if($("clTestMsg"))$("clTestMsg").textContent="Error: "+m;
  toast(m);
 });
}
function sbSignOut(){
 var c=loadCloudCfg(),s=loadSbSession();
 if(s&&s.access_token){
  fetch(c.url+"/auth/v1/logout",{method:"POST",headers:sbHeaders(c.publishableKey,s.access_token)}).catch(function(){});
 }
 saveSbSession(null);
 toast("Sesión de Supabase cerrada");
 if(c.protectAdmin){
  pubAdminUnlockedSession=false;pubAdminEditMode=false;
  openPublic(false);
 }
}
function openSbLoginModal(onOk){
 sbGateCallback=onOk||null;
 if($("sbGatePass"))$("sbGatePass").value="";
 if($("sbGateErr"))$("sbGateErr").textContent="";
 if($("sbLoginModal"))$("sbLoginModal").classList.add("on");
 setTimeout(function(){if($("sbGateEmail"))$("sbGateEmail").focus()},80);
}
function closeSbLoginModal(){
 sbGateCallback=null;
 if($("sbLoginModal"))$("sbLoginModal").classList.remove("on");
}
function submitSbGateLogin(){
 var em=($("sbGateEmail")?$("sbGateEmail").value:"").trim();
 var pw=($("sbGatePass")?$("sbGatePass").value:"");
 if(!em||!pw){if($("sbGateErr"))$("sbGateErr").textContent="Escribe tu correo y contraseña";return}
 if($("sbGateErr"))$("sbGateErr").textContent="Verificando...";
 sbSignInWith(em,pw).then(function(){
  var cb=sbGateCallback;closeSbLoginModal();
  toast("Bienvenido · Sesión verificada ✓");
  cloudPullPrivate(true);
  if(cb)cb();
 }).catch(function(err){
  var m=String(err&&err.message||err);
  if(/Invalid login/i.test(m))m="Correo o contraseña incorrectos";
  else if(/Email not confirmed/i.test(m))m="Confirma primero tu correo de Supabase";
  if($("sbGateErr"))$("sbGateErr").textContent=m;
 });
}
function syncCloudUI(){
 var c=loadCloudCfg(),s=loadSbSession(),on=!!(s&&s.user);
 if($("swCloudAuto"))$("swCloudAuto").classList.toggle("on",c.autoSync!==false);
 if($("swSbProtectAdmin"))$("swSbProtectAdmin").classList.toggle("on",!!c.protectAdmin);
 if($("swEmpSbProtect"))$("swEmpSbProtect").classList.toggle("on",!!c.protectAdmin);
 if($("empSecSbStatus"))$("empSecSbStatus").textContent=on?("Sesión verificada: "+(s.user.email||s.user.id)+" · Solo tú puedes entrar al Panel Admin."):"Inicia sesión con tu cuenta de Supabase para activar la protección y sincronización.";
 if($("empSecSbBadge")){$("empSecSbBadge").className="bg "+(on?"ok":"wn");$("empSecSbBadge").textContent=on?"Conectado ✓":"Sin sesión"}
 if($("sbAuthLoggedOut"))$("sbAuthLoggedOut").style.display=on?"none":"block";
 if($("sbAuthLoggedIn"))$("sbAuthLoggedIn").style.display=on?"block":"none";
 if($("sbUserEmail"))$("sbUserEmail").textContent=on?(s.user.email||s.user.id):"-";
 if($("sbSessionPill")){
  $("sbSessionPill").className="bg "+(on?"ok":"ac");
  $("sbSessionPill").textContent=on?"Conectado ✓":"Sin sesión";
 }
 if($("btnQuickCloudSync")){
  $("btnQuickCloudSync").style.display="inline-flex";
  $("btnQuickCloudSync").disabled=false;
 }
 if($("cloudStatusBadge")){
  $("cloudStatusBadge").className="bg "+(on?"ok":"ac");
  $("cloudStatusBadge").textContent=on?"Nube activa ✓":"Inicia sesión";
 }
 if($("cloudStatusSub")){
  if(on){
   var ts=c.lastSyncIso?(" · Sync: "+new Date(c.lastSyncIso).toLocaleString("es-MX",{day:"2-digit",month:"short",hour:"2-digit",minute:"2-digit"})):"";
   $("cloudStatusSub").textContent="Supabase ("+(s.user.email||"cuenta activa")+") · "+(c.autoSync?"auto-sync activo":"manual")+ts;
  }else{
   $("cloudStatusSub").textContent="Proyecto Supabase nothink-ai listo · inicia sesión con tu correo para sincronizar celular, tablet y catálogo en vivo.";
  }
 }
 var visProds=(db.products||[]).filter(function(p){return p.vis!==false}).length;
 var visCombos=(db.combos||[]).filter(function(x){return x.vis!==false}).length;
 var portN=(db.portfolio||[]).length;
 var revN=approvedReviews().length;
 if($("clPubStats"))$("clPubStats").textContent="Se publicarán: "+visProds+" productos visibles · "+visCombos+" combos · "+portN+" trabajos en carrusel · "+revN+" reseñas aprobadas.";
 if(typeof syncSbMediaCardUI==="function")syncSbMediaCardUI();
}
function setCloudTab(t){
 var tab=(t==="github")?"github":"supabase";
 var bs=document.querySelectorAll("#cloudTabs [data-ct]");
 for(var i=0;i<bs.length;i++)bs[i].classList.toggle("on",bs[i].getAttribute("data-ct")===tab);
 if($("clPane-supabase"))$("clPane-supabase").style.display=(tab==="supabase")?"block":"none";
 if($("clPane-github"))$("clPane-github").style.display=(tab==="github")?"block":"none";
 syncCloudUI();
}
function openCloudModal(tab){
 var c=loadCloudCfg();
 if($("clUrl"))$("clUrl").value=c.url||DEFAULT_SB_URL;
 if($("clAnon"))$("clAnon").value=c.publishableKey||DEFAULT_SB_KEY;
 setCloudTab(tab||"supabase");
 if($("cloudModal"))$("cloudModal").classList.add("on");
}
function closeCloudModal(){
 if($("cloudModal"))$("cloudModal").classList.remove("on");
}
function buildPublicCatalogPayload(){
 var s=db.settings||{};
 var lk=db.look||{};
 var sv=db.services||{};
 var top=[];
 if(lk.showPodium!==false&&typeof podiumQualifiedClients==="function"){
  top=podiumQualifiedClients().slice(0,3).map(function(c){return {id:c.id,name:c.name,orders:c.orders,spent:c.spent}});
 }
 var visProds=(db.products||[]).filter(function(p){return p.vis!==false}).map(function(p){
  var cp=JSON.parse(JSON.stringify(p));
  cp.pubColors=productColorOptions(p);
  cp.pubSizes=productSizeOptions(p);
  delete cp.invId;
  return cp;
 });
 var pubStock=(db.inv||[]).filter(function(i){return invItemKind(i)==="stock"&&(+i.stock||0)>0}).map(function(i){
  return {
   id:i.id,name:i.name||"",stockCat:i.stockCat||"",sec:pubSectionKeyFor({tech:i.tech||"laser"}),
   color:i.color||"",colorHex:i.colorHex||"",colors:itemColorList(i),size:i.size||"",
   salePrice:Math.max(0,+i.salePrice||0),saleDays:Math.max(1,+i.saleDays||3),
   img:i.img||"",inStock:true
  };
 });
 var pubContracts={};
 visProds.forEach(function(p){
  if(p.tech==="service"||p.isService)pubContracts[p.id]=getServiceContract(p.id,p.name);
 });
 var visCombos=(db.combos||[]).filter(function(cb){return cb.vis!==false});
 return {
  schema:"nothink_public_v1",
  publishedAt:new Date().toISOString(),
  appVersion:APP_VERSION,
  publicSettings:{
   name:s.name||"Nothink",wa:s.wa||"",social:s.social||"",avatar:s.avatar||"",
   days:s.days||7,depPct:((typeof getQuoteDefaults==="function"?getQuoteDefaults().dep:50)),
   currency:s.currency||"MXN",
   enabledCurrencies:s.enabledCurrencies||["MXN"],fxRates:s.fxRates||{MXN:1}
  },
  publicLook:JSON.parse(JSON.stringify(lk)),
  cats:ensureCustomLists().stockCats.slice(),
  products:visProds,
  publicStock:pubStock,
  combos:JSON.parse(JSON.stringify(visCombos)),
  portfolio:JSON.parse(JSON.stringify(db.portfolio||[])),
  reviews:approvedReviews(),
  topClients:top,
  services:{contracts:pubContracts}
 };
}
function parseAppVerNum(v){
 var m=String(v||"").match(/(\d+)\.(\d+)/);
 return m?(+m[1]*1000+(+m[2])):0;
}
function applyPublicCatalogPayload(data){
 if(!data||data.schema!=="nothink_public_v1")return false;
 if(isGuestPublicVisit()&&data.appVersion&&parseAppVerNum(data.appVersion)>parseAppVerNum(APP_VERSION)){
  try{
   if(sessionStorage.getItem("nt_ver_reloaded")!==data.appVersion){
    sessionStorage.setItem("nt_ver_reloaded",data.appVersion);
    if("serviceWorker" in navigator){
     navigator.serviceWorker.getRegistration().then(function(reg){if(reg)reg.update()}).catch(function(){});
    }
    setTimeout(function(){location.reload()},120);
    return true;
   }
  }catch(e){}
 }
 var hasAnything=(Array.isArray(data.products)&&data.products.length)||(Array.isArray(data.publicStock)&&data.publicStock.length)||(Array.isArray(data.combos)&&data.combos.length)||(Array.isArray(data.portfolio)&&data.portfolio.length)||(data.publicSettings&&data.publicSettings.wa);
 if(!hasAnything&&!data.publishedAt)return false;
 if(cloudSyncBusy||cloudPendingPush)return false;
 if(data.publicSettings){
  var ps=data.publicSettings;
  db.settings.name=ps.name||db.settings.name;
  db.settings.wa=ps.wa||"";
  db.settings.social=ps.social||"";
  if(ps.avatar)db.settings.avatar=ps.avatar;
  if(ps.days)db.settings.days=ps.days;
  if(ps.depPct!=null){if(!db.settings.quoteDefaults)db.settings.quoteDefaults=defaultQuoteDefaults();db.settings.quoteDefaults.dep=ps.depPct}
  if(ps.currency)db.settings.currency=ps.currency;
  if(Array.isArray(ps.enabledCurrencies))db.settings.enabledCurrencies=ps.enabledCurrencies;
  if(ps.fxRates)db.settings.fxRates=Object.assign({},db.settings.fxRates,ps.fxRates);
 }
 if(data.publicLook)db.look=Object.assign({},db.look,data.publicLook);
 if(Array.isArray(data.cats)&&data.cats.length){ensureCustomLists().stockCats=data.cats.slice()}
 if(Array.isArray(data.products))db.products=data.products;
 if(Array.isArray(data.publicStock))db.publicStock=data.publicStock;
 if(Array.isArray(data.combos))db.combos=data.combos;
 if(Array.isArray(data.portfolio))db.portfolio=data.portfolio;
 if(Array.isArray(data.reviews))db.reviews=data.reviews;
 if(Array.isArray(data.topClients)&&data.topClients.length&&!(db.clients&&db.clients.length))db.clients=data.topClients;
 if(data.services){
  if(!db.services)db.services={};
  if(data.services.contracts)db.services.contracts=Object.assign({},db.services.contracts,data.services.contracts);
 }
 runSmoothThemeSwap(function(){applyThemeVisuals();syncCurrencyUI();renderPublicAll()});
 requestAnimationFrame(function(){
  requestAnimationFrame(function(){
   revealPublicFromBoot();
   applyThemeVisuals(true);
  });
 });
 if(typeof tryOpenPendingDeepProduct==="function")setTimeout(tryOpenPendingDeepProduct,90);
 return true;
}
function exportPublicCatalogJson(){
 var payload=buildPublicCatalogPayload();
 var b=new Blob([JSON.stringify(payload,null,2)],{type:"application/json"});
 var a=document.createElement("a");
 a.href=URL.createObjectURL(b);
 a.download="catalogo.json";
 a.click();
 toast("catalogo.json descargado · súbelo en GitHub Desktop ✓");
}
function sbFetchPublicCatalog(cfg){
 var hdrs=sbHeaders(cfg.publishableKey);
 hdrs["Cache-Control"]="no-cache, no-store, max-age=0";
 hdrs["Pragma"]="no-cache";
 return fetch(cfg.url+"/rest/v1/nothink_public_catalog?id=eq.main&select=payload,updated_at&_t="+Date.now(),{headers:hdrs,cache:"no-store"}).then(function(r){
  if(!r.ok)throw new Error("HTTP "+r.status);
  return r.json();
 }).then(function(rows){
  return (Array.isArray(rows)&&rows[0]&&rows[0].payload)?rows[0].payload:null;
 });
}
/* =========================================================================
   v5.45 SUPABASE STORAGE MEDIA CDN (WEBP + AUTO-MIGRACIÓN DE FOTOS)
   ========================================================================= */
var SB_MEDIA_BUCKET="nothink-media",SB_PRIVATE_BUCKET="nothink-private",_sbWebpOk=null,sbMediaMigrating=false,_sbPrivUrlCache={};
function sbUploadPrivateDataUrl(dataUrl,folder){
 if(!dataUrl||String(dataUrl).indexOf("data:image/")!==0)return Promise.resolve(null);
 return sbEnsureFreshSession().then(function(sess){
  if(!sess||!sess.access_token||!sess.user||!sess.user.id)return null;
  var c=loadCloudCfg();
  return sbOptimizeDataUrlForStorage(dataUrl,900).then(function(optData){
   var blob=sbDataUrlToBlob(optData);
   var ext=(blob.type==="image/webp")?"webp":(blob.type==="image/png"?"png":"jpg");
   var cleanFolder=String(folder||"receipts").replace(/[^a-z0-9_-]/gi,"")||"receipts";
   var hash=ntHashStr(optData)+"_"+optData.length.toString(36);
   var objPath=sess.user.id+"/"+cleanFolder+"/"+hash+"."+ext;
   var endpoint=c.url+"/storage/v1/object/"+SB_PRIVATE_BUCKET+"/"+objPath;
   return fetch(endpoint,{
    method:"POST",
    headers:{
     "apikey":c.publishableKey,
     "Authorization":"Bearer "+sess.access_token,
     "Content-Type":blob.type,
     "x-upsert":"true"
    },
    body:blob
   }).then(function(r){
    if(!r.ok)throw new Error("Private Storage HTTP "+r.status);
    return "sbpriv://"+objPath;
   });
  });
 }).catch(function(err){
  logAppError("sbPrivUpload",err&&err.message?err.message:String(err));
  return null;
 });
}
function sbResolvePrivateMediaUrl(val){
 if(!val)return Promise.resolve("");
 if(String(val).indexOf("sbpriv://")!==0)return Promise.resolve(val);
 if(_sbPrivUrlCache[val])return Promise.resolve(_sbPrivUrlCache[val]);
 var objPath=String(val).slice("sbpriv://".length);
 return sbEnsureFreshSession().then(function(sess){
  if(!sess||!sess.access_token)return "";
  var c=loadCloudCfg();
  return fetch(c.url+"/storage/v1/object/authenticated/"+SB_PRIVATE_BUCKET+"/"+objPath,{
   headers:{"apikey":c.publishableKey,"Authorization":"Bearer "+sess.access_token}
  }).then(function(r){
   if(!r.ok)throw new Error("HTTP "+r.status);
   return r.blob();
  }).then(function(blob){
   var u=URL.createObjectURL(blob);
   _sbPrivUrlCache[val]=u;
   return u;
  });
 }).catch(function(){return ""});
}
function sbMigratePrivateReceiptsToStorage(){
 var exps=(db.expenses||[]).filter(function(ex){
  if(!ex||!ex.receipt)return false;
  var raw=(ex.receipt.indexOf("idb://")===0&&ntMediaCache[ex.receipt])?ntMediaCache[ex.receipt]:ex.receipt;
  return raw.indexOf("data:image/")===0;
 });
 if(!exps.length)return Promise.resolve(0);
 var idx=0,migrated=0;
 function step(){
  if(idx>=exps.length)return Promise.resolve(migrated);
  var ex=exps[idx++];
  var raw=(ex.receipt.indexOf("idb://")===0&&ntMediaCache[ex.receipt])?ntMediaCache[ex.receipt]:ex.receipt;
  return sbUploadPrivateDataUrl(raw,"receipts").then(function(ref){
   if(ref){ex.receipt=ref;_sbPrivUrlCache[ref]=raw;migrated++}
   return step();
  });
 }
 return step();
}
function sbSupportsWebp(){
 if(_sbWebpOk!==null)return _sbWebpOk;
 try{
  var c=document.createElement("canvas");c.width=2;c.height=2;
  _sbWebpOk=(c.toDataURL("image/webp").indexOf("data:image/webp")===0);
 }catch(e){_sbWebpOk=false}
 return _sbWebpOk;
}
function sbEncodeCanvasDataUrl(cv,quality){
 var q=quality||0.84;
 if(sbSupportsWebp()){
  try{
   var w=cv.toDataURL("image/webp",q);
   if(w&&w.indexOf("data:image/webp")===0)return w;
  }catch(e){}
 }
 return cv.toDataURL("image/jpeg",Math.min(0.92,q+0.02));
}
function sbDataUrlToBlob(dataUrl){
 var parts=String(dataUrl||"").split(",");
 var mimeMatch=(parts[0]||"").match(/:(.*?);/);
 var mime=mimeMatch?mimeMatch[1]:"image/jpeg";
 var bin=atob(parts[1]||""),len=bin.length,u8=new Uint8Array(len);
 for(var i=0;i<len;i++)u8[i]=bin.charCodeAt(i);
 return new Blob([u8],{type:mime});
}
function sbOptimizeDataUrlForStorage(dataUrl,maxDim){
 return new Promise(function(resolve){
  var s=String(dataUrl||"");
  if(s.indexOf("data:image/webp")===0&&s.length<260000)return resolve(s);
  var img=new Image();
  img.onload=function(){
   try{
    var lim=maxDim||1000;
    var sc=Math.min(1,lim/Math.max(img.width||1,img.height||1));
    var cv=document.createElement("canvas");
    cv.width=Math.max(1,Math.round((img.width||1)*sc));
    cv.height=Math.max(1,Math.round((img.height||1)*sc));
    cv.getContext("2d").drawImage(img,0,0,cv.width,cv.height);
    var out=sbEncodeCanvasDataUrl(cv,0.82);
    resolve((out&&out.length<s.length)?out:s);
   }catch(e){resolve(s)}
  };
  img.onerror=function(){resolve(s)};
  img.src=s;
 });
}
function walkPublicMediaFields(obj,fn){
 if(!obj||typeof obj!=="object")return;
 if(obj.settings&&typeof obj.settings.avatar==="string")obj.settings.avatar=fn(obj.settings.avatar,"brand");
 (obj.products||[]).forEach(function(p){
  if(typeof p.img==="string")p.img=fn(p.img,"products");
  if(Array.isArray(p.imgs))p.imgs=p.imgs.map(function(im){return typeof im==="string"?fn(im,"products"):im});
 });
 (obj.combos||[]).forEach(function(c){if(typeof c.img==="string")c.img=fn(c.img,"combos")});
 (obj.portfolio||[]).forEach(function(it){if(typeof it.img==="string")it.img=fn(it.img,"portfolio")});
 (obj.inv||[]).forEach(function(it){if(invItemKind(it)==="stock"&&typeof it.img==="string")it.img=fn(it.img,"products")});
}
function sbGetPublicMediaStats(){
 var cdn={},loc={};
 walkPublicMediaFields(db,function(val){
  if(!val)return val;
  var resolved=(val.indexOf("idb://")===0&&ntMediaCache[val])?ntMediaCache[val]:val;
  if(resolved.indexOf("/storage/v1/object/public/"+SB_MEDIA_BUCKET+"/")>=0||/^https?:\/\//i.test(resolved)){
   cdn[resolved]=true;
  }else if(resolved.indexOf("data:image/")===0||resolved.indexOf("idb://")===0){
   loc[ntHashStr(resolved)]=true;
  }
  return val;
 });
 var cdnN=Object.keys(cdn).length,locN=Object.keys(loc).length;
 return {cdn:cdnN,local:locN,total:cdnN+locN};
}
function syncSbMediaCardUI(){
 var st=sbGetPublicMediaStats();
 var el=$("sbMediaStatus"),btn=$("sbMigrateMediaBtn");
 if(el){
  if(st.total===0)el.textContent="Listo · tus próximas fotos se subirán automáticamente en WebP al CDN.";
  else if(st.local===0)el.textContent="✓ "+st.cdn+" foto"+(st.cdn===1?"":"s")+" optimizada"+(st.cdn===1?"":"s")+" en CDN Storage (carga ultra rápida).";
  else el.textContent=st.cdn+" en CDN · "+st.local+" foto"+(st.local===1?"":"s")+" local"+(st.local===1?"":"es")+" pendiente"+(st.local===1?"":"s")+" de migrar a Storage.";
 }
 if(btn){
  btn.style.display=(st.local>0&&sbHasActiveSession())?"inline-flex":"none";
  btn.disabled=sbMediaMigrating;
  btn.textContent=sbMediaMigrating?"Migrando...":"⚡ Migrar ("+st.local+")";
 }
}
function sbUploadDataUrlToStorage(dataUrl,folder){
 if(!dataUrl||String(dataUrl).indexOf("data:image/")!==0)return Promise.resolve(null);
 return sbEnsureFreshSession().then(function(sess){
  if(!sess||!sess.access_token||!sess.user||!sess.user.id)return null;
  var c=loadCloudCfg();
  var maxD=(folder==="brand")?360:1000;
  return sbOptimizeDataUrlForStorage(dataUrl,maxD).then(function(optData){
   var blob=sbDataUrlToBlob(optData);
   var ext=(blob.type==="image/webp")?"webp":(blob.type==="image/png"?"png":"jpg");
   var cleanFolder=String(folder||"media").replace(/[^a-z0-9_-]/gi,"")||"media";
   var hash=ntHashStr(optData)+"_"+optData.length.toString(36);
   var objPath=sess.user.id+"/"+cleanFolder+"/"+hash+"."+ext;
   var endpoint=c.url+"/storage/v1/object/"+SB_MEDIA_BUCKET+"/"+objPath;
   return fetch(endpoint,{
    method:"POST",
    headers:{
     "apikey":c.publishableKey,
     "Authorization":"Bearer "+sess.access_token,
     "Content-Type":blob.type,
     "x-upsert":"true",
     "cache-control":"31536000"
    },
    body:blob
   }).then(function(r){
    if(!r.ok)throw new Error("Storage HTTP "+r.status);
    return c.url+"/storage/v1/object/public/"+SB_MEDIA_BUCKET+"/"+objPath;
   });
  });
 }).catch(function(err){
  logAppError("sbStorageUpload",err&&err.message?err.message:String(err));
  return null;
 });
}
function sbMigratePublicMediaToStorage(opts){
 opts=opts||{};
 if(sbMediaMigrating)return Promise.resolve({uploaded:0,failed:0,remaining:0});
 var queue=[],seen={};
 walkPublicMediaFields(db,function(val,folder){
  if(!val)return val;
  var raw=(val.indexOf("idb://")===0&&ntMediaCache[val])?ntMediaCache[val]:val;
  if(raw.indexOf("data:image/")===0){
   var key=ntHashStr(raw)+"_"+raw.length;
   if(!seen[key]){seen[key]=true;queue.push({key:key,data:raw,folder:folder})}
  }
  return val;
 });
 if(!queue.length)return Promise.resolve({uploaded:0,failed:0,remaining:0});
 return sbEnsureFreshSession().then(function(sess){
  if(!sess)return {uploaded:0,failed:0,remaining:queue.length};
  sbMediaMigrating=true;
  syncSbMediaCardUI();
  var urlMap={},uploaded=0,failed=0,idx=0;
  function step(){
   if(idx>=queue.length){
    if(uploaded>0){
     walkPublicMediaFields(db,function(val){
      if(!val)return val;
      var raw=(val.indexOf("idb://")===0&&ntMediaCache[val])?ntMediaCache[val]:val;
      if(raw.indexOf("data:image/")===0){
       var key=ntHashStr(raw)+"_"+raw.length;
       if(urlMap[key])return urlMap[key];
      }
      return val;
     });
     try{
      if(!db.meta)db.meta={};
      db.meta.localUpdatedAt=new Date().toISOString();
      var pack=extractMediaForStorage(db);
      var json=JSON.stringify(pack.slim);
      localStorage.setItem(KEY,json);
      try{localStorage.setItem(KEY+"_bak",json)}catch(eBak){}
      renderStorageMeter();
     }catch(e){}
     renderProfileAndRating();renderProducts();renderStep1Products();renderCombosAdmin();
     if(document.body.classList.contains("pub"))renderPublicAll();
    }
    sbMediaMigrating=false;
    syncSbMediaCardUI();
    return Promise.resolve({uploaded:uploaded,failed:failed,remaining:failed});
   }
   var item=queue[idx++];
   if($("clSyncMsg")&&!opts.silent)$("clSyncMsg").textContent="Optimizando y subiendo foto "+idx+" de "+queue.length+" a CDN Storage...";
   return sbUploadDataUrlToStorage(item.data,item.folder).then(function(url){
    if(url){urlMap[item.key]=url;uploaded++}
    else failed++;
    return step();
   });
  }
  return step();
 });
}
function sbRunManualMediaMigration(){
 if(!sbHasActiveSession())return toast("Inicia sesión en Supabase primero");
 sbMigratePublicMediaToStorage({silent:false}).then(function(res){
  if(res.uploaded>0){
   toast("✓ "+res.uploaded+" foto"+(res.uploaded===1?"":"s")+" migrada"+(res.uploaded===1?"":"s")+" a CDN Storage");
   cloudPushAll(false);
  }else if(res.failed>0){
   toast("Algunas fotos no pudieron subir · revisa tu conexión");
  }else{
   toast("Todas tus fotos ya están en CDN Storage ✓");
  }
 });
}
var cloudPendingPush=false,cloudOfflinePending=false,cloudLastPullTs=0,cloudRevalBusy=false,cloudInitialPullDone=false;
function isLocalDbEmpty(d){
 d=d||db||{};
 return !(
  (d.products&&d.products.length)||
  (d.inv&&d.inv.length)||
  (d.quotes&&d.quotes.length)||
  (d.clients&&d.clients.length)||
  (d.expenses&&d.expenses.length)||
  (d.jobs&&d.jobs.length)||
  (d.combos&&d.combos.length)||
  (d.portfolio&&d.portfolio.length)
 );
}
function formatSyncSummaryText(res){
 if(!res||!res.ok)return "";
 return res.products+" prod. · "+res.inv+" stock · "+res.quotes+" cotiz. · "+res.clients+" clientes";
}
function showCloudSyncSummary(txt,isErr){
 var el=$("cloudSyncSummary");
 if(!el)return;
 if(!txt){el.style.display="none";return}
 el.style.display="block";
 el.className="cloud-sync-summary"+(isErr?" is-err":"");
 el.textContent=txt;
}
function setSyncSpinning(on){
 var s=$("sfSyncBtn");
 if(s)s.classList.toggle("spinning",!!on);
}
function setSyncDirtyDot(on){
 var s=$("sfSyncBtn");
 if(s)s.classList.toggle("is-dirty",!!on);
}
function refreshAllViewsInPlace(){
 try{
  applyThemeVisuals(true);
  syncCustomOptionControls();
  syncMachineSelects();
  renderStep1Machines();
  renderStep1Products();
  fillClients();fillSegmentsUI();fillInvSelect();fillDtfSelect();
  refreshCounts();renderProducts();renderCats();renderInv();
  renderExpenses();renderProdCobros();renderServices();renderServicesOverview();
  renderClients();renderBoard();renderRequests();renderReviewsAdmin();
  renderPrices();renderAppearance();renderProfileAndRating();
  fillSettings();syncCurrencyUI();syncQuoteDefaults();renderQuotes();calc();
  if(document.body.classList.contains("pub")){
   syncPubAdminBar();renderPublicAll();
  }else if($("v-dashboard")&&$("v-dashboard").classList.contains("on")){
   startDash();
  }
  syncCloudUI();
 }catch(e){logAppError("refreshViews",e&&e.message?e.message:String(e))}
}
function revalidateFromCloud(force){
 if(location.protocol.indexOf("http")!==0)return Promise.resolve(false);
 if(cloudRevalBusy||cloudSyncBusy||cloudPendingPush)return Promise.resolve(false);
 var now=Date.now();
 if(!force&&now-cloudLastPullTs<3000)return Promise.resolve(false);
 cloudRevalBusy=true;
 cloudLastPullTs=now;
 if(isGuestPublicVisit()){
  var pub=effectivePublicCloud();
  if(!pub){cloudRevalBusy=false;return Promise.resolve(false)}
  return sbFetchPublicCatalog(pub).then(function(pl){
   cloudRevalBusy=false;
   if(pl)applyPublicCatalogPayload(pl);
   return !!pl;
  }).catch(function(){cloudRevalBusy=false;return false});
 }
 if(!sbHasActiveSession()){cloudRevalBusy=false;return Promise.resolve(false)}
 return cloudPullPrivate(true).then(function(ok){
  cloudRevalBusy=false;
  return ok;
 }).catch(function(){cloudRevalBusy=false;return false});
}
function manualCloudSync(){
 if(!sbHasActiveSession()){
  openCloudModal("supabase");
  return toast("Inicia sesión en Supabase para sincronizar");
 }
 setSyncSpinning(true);
 showCloudSyncSummary("Sincronizando con Supabase...");
 var shouldPushFirst=(cloudPendingPush||cloudOfflinePending)&&!isLocalDbEmpty(db)&&cloudInitialPullDone;
 var step=shouldPushFirst?cloudPushAll(true):Promise.resolve(true);
 return step.then(function(){
  return cloudPullPrivate(false);
 }).then(function(res){
  setSyncSpinning(false);
  if($("v-dashboard")&&$("v-dashboard").classList.contains("on")&&typeof loadCatalogAnalytics==="function"){
   loadCatalogAnalytics(true);
  }
  if(res&&res.ok){
   var sum=formatSyncSummaryText(res);
   var ts=new Date().toLocaleTimeString("es-MX",{hour:"2-digit",minute:"2-digit"});
   showCloudSyncSummary("Descargado de Supabase ("+ts+"): "+sum+(res.fromPublic?" · hidratado desde catálogo público":""));
   if($("sfText"))$("sfText").textContent=APP_VERSION+" · Supabase · "+ts;
   toast("Sincronizado · "+sum);
  }else{
   showCloudSyncSummary("Nube vacía o sin cambios remotos.");
  }
 }).catch(function(err){
  setSyncSpinning(false);
  showCloudSyncSummary("No se pudo sincronizar · revisa tu conexión",true);
  toast("No se pudo sincronizar · revisa tu conexión");
 });
}
function cloudPushAll(silent){
 if(navigator.onLine===false){
  cloudOfflinePending=true;
  setSyncDirtyDot(true);
  if(!silent)toast("Sin conexión · se guardará en cuanto regrese el internet");
  return Promise.resolve(false);
 }
 if(!cloudInitialPullDone&&isLocalDbEmpty(db)){
  return cloudPullPrivate(true).then(function(){return false});
 }
 if(cloudSyncBusy){
  cloudPendingPush=true;
  return Promise.resolve(false);
 }
 return sbEnsureFreshSession().then(function(sess){
  if(!sess){if(!silent)toast("Inicia sesión en Supabase primero");return false}
  var c=loadCloudCfg();
  cloudSyncBusy=true;
  setSyncSpinning(true);
  if($("cloudStatusBadge"))$("cloudStatusBadge").textContent="Subiendo...";
  if(typeof setPubEditSyncState==="function")setPubEditSyncState("saving");
  return sbMigratePublicMediaToStorage({silent:silent}).then(function(mig){
   return sbMigratePrivateReceiptsToStorage().then(function(){return mig});
  }).then(function(mig){
   var nowIso=new Date().toISOString();
   if(!db.meta)db.meta={};
   db.meta.localUpdatedAt=nowIso;
   var pubPayload=buildPublicCatalogPayload();
   var h=Object.assign({"Prefer":"resolution=merge-duplicates,return=minimal"},sbHeaders(c.publishableKey,sess.access_token));
   return Promise.all([
    fetch(c.url+"/rest/v1/nothink_workspaces?on_conflict=user_id",{method:"POST",headers:h,body:JSON.stringify({user_id:sess.user.id,payload:db,updated_at:nowIso})}),
    fetch(c.url+"/rest/v1/nothink_public_catalog?on_conflict=id",{method:"POST",headers:h,body:JSON.stringify({id:"main",owner_id:sess.user.id,payload:pubPayload,updated_at:nowIso})})
   ]).then(function(res){
    if(!res[0].ok||!res[1].ok)throw new Error("HTTP "+res[0].status+"/"+res[1].status);
    try{var pk=extractMediaForStorage(db);localStorage.setItem(KEY,JSON.stringify(pk.slim))}catch(eL){}
    cloudOfflinePending=false;
    setSyncDirtyDot(false);
    c.lastSyncIso=nowIso;
    saveCloudCfgObj(c);
    var extra=(mig&&mig.uploaded>0)?(" ("+mig.uploaded+" foto"+(mig.uploaded===1?"":"s")+" migrada"+(mig.uploaded===1?"":"s")+" a CDN)"):"";
    if($("clSyncMsg"))$("clSyncMsg").textContent="✓ Datos privados y Catálogo Público actualizados en vivo"+extra+".";
    if(typeof setPubEditSyncState==="function")setPubEditSyncState("saved");
    if(!silent)toast("Nube y Catálogo actualizados"+extra+" ✓");
    return true;
   });
  }).catch(function(err){
   cloudOfflinePending=true;
   setSyncDirtyDot(true);
   syncCloudUI();
   logAppError("cloudPush",err&&err.message?err.message:String(err));
   if($("clSyncMsg"))$("clSyncMsg").textContent="Error al sincronizar: "+(err&&err.message||"revisa tu conexión");
   if(typeof setPubEditSyncState==="function")setPubEditSyncState("local");
   if(!silent)toast("Error al subir a la nube");
   return false;
  }).finally(function(){
   cloudSyncBusy=false;
   setSyncSpinning(false);
   if(cloudPendingPush){
    cloudPendingPush=false;
    cloudPushAll(true);
   }
  });
 });
}
function cloudPullInbox(silent){
 return sbEnsureFreshSession().then(function(sess){
  if(!sess)return 0;
  var c=loadCloudCfg(),h=sbHeaders(c.publishableKey,sess.access_token);
  return fetch(c.url+"/rest/v1/nothink_public_inbox?select=id,kind,payload&order=created_at.desc",{headers:h,cache:"no-store"}).then(function(r){
   if(!r.ok)return [];
   return r.json();
  }).then(function(items){
   if(!Array.isArray(items)||!items.length)return 0;
   var ids=[],added=0;
   items.forEach(function(it){
    ids.push(it.id);
    var p=it.payload||{};
    if(it.kind==="review"&&p.name){
     if(!db.reviews.some(function(r){return r.id===p.id})){db.reviews.unshift(p);added++}
    }else if(it.kind==="request"&&p.product){
     if(!db.requests.some(function(r){return r.id===p.id})){db.requests.unshift(p);added++}
    }
   });
   if(added){save();renderProfileAndRating();renderRequests();renderReviewsAdmin();refreshCounts();if(!silent)toast(added+" nuevo(s) mensaje(s) de clientes recibidos")}
   return fetch(c.url+"/rest/v1/nothink_public_inbox?id=in.("+ids.join(",")+")",{method:"DELETE",headers:h}).then(function(){return added});
  }).catch(function(){return 0});
 });
}
function cloudPullPrivate(silent){
 return sbEnsureFreshSession().then(function(sess){
  if(!sess){if(!silent)toast("Inicia sesión en Supabase primero");return false}
  if(cloudSyncBusy||cloudPendingPush)return false;
  var c=loadCloudCfg(),h=sbHeaders(c.publishableKey,sess.access_token);
  return fetch(c.url+"/rest/v1/nothink_workspaces?user_id=eq."+encodeURIComponent(sess.user.id)+"&select=payload,updated_at",{headers:h,cache:"no-store"}).then(function(r){
   if(!r.ok)throw new Error("HTTP "+r.status);
   return r.json();
  }).then(function(rows){
   var row=Array.isArray(rows)&&rows[0]?rows[0]:null;
   var wsPayload=(row&&row.payload&&Object.keys(row.payload).length)?row.payload:null;
   var wsEmpty=!wsPayload||!((wsPayload.products&&wsPayload.products.length)||(wsPayload.inv&&wsPayload.inv.length)||(wsPayload.quotes&&wsPayload.quotes.length));
   var pubCheck=wsEmpty?sbFetchPublicCatalog({url:c.url,publishableKey:c.publishableKey}).catch(function(){return null}):Promise.resolve(null);
   return pubCheck.then(function(pubPl){
    var fromPublic=false;
    var nextPayload=wsPayload;
    if(pubPl&&((pubPl.products&&pubPl.products.length)||(pubPl.combos&&pubPl.combos.length)||(pubPl.portfolio&&pubPl.portfolio.length))){
     if(!nextPayload)nextPayload=JSON.parse(JSON.stringify(db||seed));
     if(!nextPayload.products||!nextPayload.products.length)nextPayload.products=pubPl.products||[];
     if(!nextPayload.combos||!nextPayload.combos.length)nextPayload.combos=pubPl.combos||[];
     if(!nextPayload.portfolio||!nextPayload.portfolio.length)nextPayload.portfolio=pubPl.portfolio||[];
     if(pubPl.look&&!wsPayload)nextPayload.look=Object.assign({},nextPayload.look||{},pubPl.look);
     if(pubPl.profile&&!wsPayload)nextPayload.settings=Object.assign({},nextPayload.settings||{},pubPl.profile);
     fromPublic=true;
    }
    if(!nextPayload){
     cloudInitialPullDone=true;
     if(!silent)toast("Tu nube aún está vacía");
     return false;
    }
    if(cloudSyncBusy||cloudPendingPush)return false;
    db=migrateDb(nextPayload);
    if(!db.meta)db.meta={};
    db.meta.localUpdatedAt=(row&&row.updated_at)||new Date().toISOString();
    var pack=extractMediaForStorage(db);
    try{localStorage.setItem(KEY,JSON.stringify(pack.slim))}catch(e){}
    if(pack.toStore.length)ntMediaPutBatch(pack.toStore);
    c.lastSyncIso=new Date().toISOString();
    saveCloudCfgObj(c);
    cloudLastPullTs=Date.now();
    cloudInitialPullDone=true;
    refreshAllViewsInPlace();
    if(typeof renderStorageMeter==="function")renderStorageMeter();
    cloudPullInbox(true);
    var res={ok:true,fromPublic:fromPublic,products:(db.products||[]).length,inv:(db.inv||[]).length,quotes:(db.quotes||[]).length,clients:(db.clients||[]).length,expenses:(db.expenses||[]).length};
    var ts=new Date().toLocaleTimeString("es-MX",{hour:"2-digit",minute:"2-digit"});
    if($("sfText"))$("sfText").textContent=APP_VERSION+" · Supabase · "+ts;
    if(!silent)toast("Datos traídos desde Supabase · "+formatSyncSummaryText(res));
    return res;
   });
  }).catch(function(err){
   logAppError("cloudPull",err&&err.message?err.message:String(err));
   if(!silent)toast("Error al traer datos de la nube");
   return false;
  });
 });
}
/* =========================================================================
   v5.47 ANALÍTICA LIGERA DEL CATÁLOGO EN SUPABASE (PRIVADA PARA EL DUEÑO)
   ========================================================================= */
var anRangeDays=7,anLastFetchTs=0,anCachedRows=[],anFetchBusy=false;
function getPubSessionKey(){
 try{
  var k=sessionStorage.getItem("nothink_pub_sid");
  if(!k){k="s_"+Date.now().toString(36)+"_"+Math.random().toString(36).slice(2,8);sessionStorage.setItem("nothink_pub_sid",k)}
  return k;
 }catch(e){return "s_anon"}
}
function trackCatalogEvent(eventType,prod){
 try{
  if(!isHostedWeb())return;
  if(!isGuestPublicVisit())return;
  if(pubAdminEditMode||pubAdminUnlockedSession)return;
  var pub=effectivePublicCloud();
  if(!pub||!pub.url||!pub.publishableKey)return;
  var body={
   event_type:String(eventType||"visit"),
   product_id:prod&&prod.id?String(prod.id).slice(0,80):"",
   product_name:prod&&prod.name?String(prod.name).slice(0,160):"",
   session_key:getPubSessionKey().slice(0,64)
  };
  fetch(pub.url+"/rest/v1/nothink_catalog_events",{
   method:"POST",
   headers:Object.assign({"Prefer":"return=minimal"},sbHeaders(pub.publishableKey)),
   body:JSON.stringify(body),
   keepalive:true
  }).catch(function(){});
 }catch(e){}
}
function trackCatalogVisitOnce(){
 try{
  if(!isGuestPublicVisit())return;
  if(sessionStorage.getItem("nothink_pub_visit_sent")==="1")return;
  sessionStorage.setItem("nothink_pub_visit_sent","1");
  trackCatalogEvent("visit",null);
 }catch(e){}
}
function setAnalyticsRange(days){
 anRangeDays=(days===30)?30:7;
 var bs=document.querySelectorAll("#dbAnRangePills [data-an-d]");
 for(var i=0;i<bs.length;i++)bs[i].classList.toggle("on",+bs[i].getAttribute("data-an-d")===anRangeDays);
 if($("dbAnRangeBadge"))$("dbAnRangeBadge").textContent=anRangeDays+"d";
 loadCatalogAnalytics(true);
}
function toggleAnalyticsRange(){
 setAnalyticsRange(anRangeDays===30?7:30);
}
function renderCatalogAnalytics(rows,errMsg){
 var list=Array.isArray(rows)?rows:[];
 var visitSessions={},visitRaw=0,views=0,wa=0,shares=0,byProd={};
 for(var i=0;i<list.length;i++){
  var ev=list[i]||{};
  var t=ev.event_type;
  if(t==="visit"){
   visitRaw++;
   if(ev.session_key)visitSessions[ev.session_key]=true;
  }else if(t==="view_product"){
   views++;
  }else if(t==="whatsapp_click"){
   wa++;
  }else if(t==="share_product"){
   shares++;
  }
  if((t==="view_product"||t==="whatsapp_click"||t==="share_product"||t==="add_cart")&&ev.product_name){
   var pk=ev.product_id||ev.product_name;
   if(!byProd[pk])byProd[pk]={name:ev.product_name,views:0,wa:0,shares:0,cart:0};
   if(t==="view_product")byProd[pk].views++;
   else if(t==="whatsapp_click")byProd[pk].wa++;
   else if(t==="share_product")byProd[pk].shares++;
   else if(t==="add_cart")byProd[pk].cart++;
  }
 }
 var visits=Math.max(Object.keys(visitSessions).length,visitRaw);
 var conv=visits>0?Math.min(100,Math.round((wa/visits)*100)):0;
 if($("dbAnVisits"))$("dbAnVisits").textContent=visits;
 if($("dbAnVisitsSub"))$("dbAnVisitsSub").textContent="Últimos "+anRangeDays+" días";
 if($("dbAnViews"))$("dbAnViews").textContent=views;
 if($("dbAnSharesSub"))$("dbAnSharesSub").textContent=shares+(shares===1?" compartido":" compartidos");
 if($("dbAnWa"))$("dbAnWa").textContent=wa;
 if($("dbAnConvSub"))$("dbAnConvSub").textContent=conv+"% intención";
 var topEl=$("dbAnTop");if(!topEl)return;
 if(errMsg){
  topEl.innerHTML='<div class="db-an-empty"><span>'+esc(errMsg)+'</span></div>';
  return;
 }
 var ranked=Object.keys(byProd).map(function(k){
  var x=byProd[k];x.score=x.views+(x.wa*3)+(x.shares*2)+x.cart;return x;
 }).sort(function(a,b){return b.score-a.score}).slice(0,3);
 if(!ranked.length){
  topEl.innerHTML='<div class="db-an-empty"><span>Aún sin actividad en los últimos '+anRangeDays+' días · comparte tu catálogo para ver aquí tus productos más vistos.</span><button class="p2 sm" type="button" onclick="copyPublicLink()">Copiar enlace</button></div>';
  return;
 }
 var maxScore=Math.max(1,ranked[0].score);
 topEl.innerHTML=ranked.map(function(it,idx){
  var pct=Math.max(12,Math.round((it.score/maxScore)*100));
  var meta=[it.views+" vista"+(it.views===1?"":"s")];
  if(it.wa)meta.push(it.wa+" WA");
  if(it.shares)meta.push(it.shares+" comp.");
  return '<div class="db-an-row"><div class="db-an-row-t"><b>#'+(idx+1)+' · '+esc(it.name)+'</b><span>'+meta.join(" · ")+'</span></div><div class="db-an-bar"><i style="width:'+pct+'%"></i></div></div>';
 }).join("");
}
function loadCatalogAnalytics(force){
 if(!$("dbAnalyticsCard"))return;
 if(!sbHasActiveSession()){
  renderCatalogAnalytics([],"Inicia sesión en Supabase para ver las visitas de tu catálogo en vivo.");
  return;
 }
 if(!force&&anLastFetchTs&&(Date.now()-anLastFetchTs)<60000){
  renderCatalogAnalytics(anCachedRows);
  return;
 }
 if(anFetchBusy)return;
 anFetchBusy=true;
 if($("dbAnSub"))$("dbAnSub").textContent="Actualizando métricas...";
 sbEnsureFreshSession().then(function(sess){
  if(!sess){anFetchBusy=false;renderCatalogAnalytics([],"Inicia sesión en Supabase para ver la analítica.");return}
  var c=loadCloudCfg();
  var sinceIso=new Date(Date.now()-anRangeDays*86400000).toISOString();
  var url=c.url+"/rest/v1/nothink_catalog_events?select=event_type,product_id,product_name,session_key,created_at&created_at=gte."+encodeURIComponent(sinceIso)+"&order=created_at.desc&limit=1000";
  return fetch(url,{headers:sbHeaders(c.publishableKey,sess.access_token),cache:"no-store"}).then(function(r){
   if(!r.ok)throw new Error("HTTP "+r.status);
   return r.json();
  }).then(function(rows){
   anFetchBusy=false;
   anLastFetchTs=Date.now();
   anCachedRows=Array.isArray(rows)?rows:[];
   if($("dbAnSub"))$("dbAnSub").textContent="Visitas reales e interés en nothink.cc";
   renderCatalogAnalytics(anCachedRows);
  });
 }).catch(function(err){
  anFetchBusy=false;
  if($("dbAnSub"))$("dbAnSub").textContent="Visitas reales e interés en nothink.cc";
  renderCatalogAnalytics(anCachedRows,"Sin conexión para actualizar la analítica.");
 });
}
function cloudSubmitInbox(kind,payload){
 var pub=effectivePublicCloud();
 if(!pub||!document.body.classList.contains("pub"))return;
 fetch(pub.url+"/rest/v1/nothink_public_inbox",{
  method:"POST",
  headers:Object.assign({"Prefer":"return=minimal"},sbHeaders(pub.publishableKey)),
  body:JSON.stringify({kind:kind,payload:payload})
 }).catch(function(){});
}
function scheduleCloudAutoPush(){
 var c=loadCloudCfg();
 if(c.autoSync===false||!sbHasActiveSession())return;
 if(navigator.onLine===false){cloudOfflinePending=true;setSyncDirtyDot(true);return}
 setSyncDirtyDot(true);
 clearTimeout(cloudAutoTimer);
 cloudAutoTimer=setTimeout(function(){cloudPushAll(true)},350);
}
window.addEventListener("online",function(){
 if(cloudOfflinePending&&sbHasActiveSession()){
  cloudOfflinePending=false;
  cloudPushAll(true);
 }
});
document.addEventListener("visibilitychange",function(){
 if(!document.hidden){
  if(typeof revalidateFromCloud==="function")revalidateFromCloud(false);
  if("serviceWorker" in navigator){navigator.serviceWorker.getRegistration().then(function(reg){if(reg)reg.update()}).catch(function(){})}
 }
});
window.addEventListener("pageshow",function(e){
 if(e.persisted&&typeof revalidateFromCloud==="function")revalidateFromCloud(true);
});
window.addEventListener("focus",function(){
 if(isGuestPublicVisit()&&typeof revalidateFromCloud==="function")revalidateFromCloud(false);
});
function consumeAuthHashIfPresent(){
 try{
  if(!location.hash||location.hash.indexOf("access_token=")<0)return Promise.resolve(false);
  var params=new URLSearchParams(location.hash.slice(1));
  var at=params.get("access_token"),rt=params.get("refresh_token");
  if(!at)return Promise.resolve(false);
  var c=loadCloudCfg();
  history.replaceState(null,"",location.pathname+location.search);
  return fetch(c.url+"/auth/v1/user",{headers:sbHeaders(c.publishableKey,at)}).then(function(r){return r.ok?r.json():null}).then(function(u){
   if(u&&u.id){
    saveSbSession({access_token:at,refresh_token:rt||"",expires_in:+(params.get("expires_in")||3600),user:u});
    toast("Correo confirmado y sesión iniciada ✓");
    return true;
   }
   return false;
  }).catch(function(){return false});
 }catch(e){return Promise.resolve(false)}
}
function initRemoteCatalogOrCloud(){
 if(cloudBootDone)return;
 cloudBootDone=true;
 syncCloudUI();
 if(location.protocol.indexOf("http")!==0){revealPublicFromBoot();return}
 if(isGuestPublicVisit()){
  var fastPub=effectivePublicCloud();
  if(fastPub){
   sbFetchPublicCatalog(fastPub).then(function(pl){
    if(pl)applyPublicCatalogPayload(pl);
    else throw new Error("empty");
   }).catch(function(){
    return fetch("./catalogo.json?t="+Date.now(),{cache:"no-store"}).then(function(r){return r.ok?r.json():null}).then(function(d){if(d)applyPublicCatalogPayload(d)}).catch(function(){});
   }).finally(function(){revealPublicFromBoot()});
  }else{
   fetch("./catalogo.json?t="+Date.now(),{cache:"no-store"}).then(function(r){return r.ok?r.json():null}).then(function(d){if(d)applyPublicCatalogPayload(d)}).catch(function(){}).finally(function(){revealPublicFromBoot()});
  }
  setTimeout(revealPublicFromBoot,3500);
 }
 var loadPubCfg=fetch("./cloud-config.json?t="+Date.now(),{cache:"no-store"}).then(function(r){
  return r.ok?r.json():null;
 }).then(function(cfg){
  if(cfg&&cfg.url&&(cfg.publishableKey||cfg.anonKey)){
   cloudPublicCfg={url:String(cfg.url).replace(/\/+$/,""),publishableKey:String(cfg.publishableKey||cfg.anonKey)};
  }
 }).catch(function(){});
 Promise.all([loadPubCfg,consumeAuthHashIfPresent()]).then(function(){
  if(!isGuestPublicVisit()&&sbHasActiveSession()){
   cloudPullPrivate(true);
  }
 });
}

/* =========================================================================
   v5.73 ASISTENTES DE "EXTRAS Y COBRO" (EMPAQUE, MERMA, DESC, URG, SAT, TERM, FIJOS)
   ========================================================================= */
var faKind="",faCalcVal=0;
function openFinAssist(kind){
 faKind=kind;
 var ma=getMaestro();
 var body=$("faBody"),t=$("faTitle"),s=$("faSub"),saveBtn=$("faSaveMaestroBtn"),apBtn=$("faApplyBtn");
 if(!body)return;
 saveBtn.style.display="inline-flex";
 apBtn.textContent="Aplicar";
 if(kind==="pack"){
  t.textContent="Asistente · Empaque y entrega";
  s.textContent="Suma lo que gastas para proteger y entregar el pedido.";
  var cur=Math.max(0,+($("qPackCost")?$("qPackCost").value:0)||0);
  body.innerHTML='<div class="fg two">'+
   '<div><label class="lb">Caja / bolsa / sobre ($)</label><input id="faP1" class="fd mono" type="number" min="0" step="1" value="'+cur+'" oninput="calcFinAssist()"></div>'+
   '<div><label class="lb">Protección / relleno / cinta ($)</label><input id="faP2" class="fd mono" type="number" min="0" step="1" value="0" oninput="calcFinAssist()"></div>'+
   '<div><label class="lb">Etiqueta / tarjeta / sticker ($)</label><input id="faP3" class="fd mono" type="number" min="0" step="1" value="0" oninput="calcFinAssist()"></div>'+
   '<div><label class="lb">Envío o entrega local ($)</label><input id="faP4" class="fd mono" type="number" min="0" step="1" value="0" oninput="calcFinAssist()"></div>'+
  '</div>';
 }else if(kind==="waste"){
  t.textContent="Asistente · Merma / desperdicio";
  s.textContent="Cubre pruebas, calibración o material echado a perder.";
  var wCur=Math.max(0,+($("qWastePct")?$("qWastePct").value:0)||0);
  body.innerHTML='<div class="fa-presets">'+
   '<button type="button" onclick="setFaVal(\'faWasteIn\',0)">0% Sin riesgo</button>'+
   '<button type="button" onclick="setFaVal(\'faWasteIn\',3)">3% Dominado</button>'+
   '<button type="button" onclick="setFaVal(\'faWasteIn\',5)">5% Estándar</button>'+
   '<button type="button" onclick="setFaVal(\'faWasteIn\',10)">10% Delicado</button>'+
   '<button type="button" onclick="setFaVal(\'faWasteIn\',15)">15% Prueba nueva</button>'+
  '</div>'+
  '<div class="fg two" style="margin-top:8px">'+
   '<div><label class="lb">Piezas de prueba o fallo</label><input id="faWTry" class="fd mono" type="number" min="0" step="1" value="0" oninput="calcFinAssist()"></div>'+
   '<div><label class="lb">Porcentaje final (%)</label><input id="faWasteIn" class="fd mono" type="number" min="0" max="100" step="0.5" value="'+wCur+'" oninput="calcFinAssist()"></div>'+
  '</div>';
 }else if(kind==="disc"){
  t.textContent="Asistente · Descuento seguro";
  s.textContent="Calcula cuánto puedes descontar sin perder tu utilidad.";
  saveBtn.style.display="none";
  var dCur=Math.max(0,+($("qDiscPct")?$("qDiscPct").value:0)||0);
  body.innerHTML='<div class="fa-presets">'+
   '<button type="button" onclick="setFaVal(\'faDiscIn\',0)">0% Normal</button>'+
   '<button type="button" onclick="setFaVal(\'faDiscIn\',5)">5% Frecuente</button>'+
   '<button type="button" onclick="setFaVal(\'faDiscIn\',10)">10% Volumen</button>'+
   '<button type="button" onclick="setFaVal(\'faDiscIn\',15)">15% Promo</button>'+
   '<button type="button" onclick="setFaVal(\'faDiscIn\',20)">20% Mayoreo</button>'+
  '</div>'+
  '<div style="margin-top:8px"><label class="lb">Descuento a simular (%)</label><input id="faDiscIn" class="fd mono" type="number" min="0" max="90" step="0.5" value="'+dCur+'" oninput="calcFinAssist()"></div>'+
  '<div class="info-pill" id="faDiscNote" style="margin-top:8px">Calculando margen libre...</div>';
 }else if(kind==="urg"){
  t.textContent="Asistente · Recargo por urgencia";
  s.textContent="Cobra tu prioridad sin frenar otros pedidos.";
  var uCur=Math.max(0,+($("qUrgPct")?$("qUrgPct").value:25)||0);
  body.innerHTML='<div class="fa-presets">'+
   '<button type="button" onclick="setFaVal(\'faUrgIn\',15)">+15% Prioridad</button>'+
   '<button type="button" onclick="setFaVal(\'faUrgIn\',25)">+25% 24 horas</button>'+
   '<button type="button" onclick="setFaVal(\'faUrgIn\',35)">+35% Mismo día</button>'+
   '<button type="button" onclick="setFaVal(\'faUrgIn\',50)">+50% Fin de semana</button>'+
  '</div>'+
  '<div style="margin-top:8px"><label class="lb">Porcentaje de urgencia (%)</label><input id="faUrgIn" class="fd mono" type="number" min="0" max="200" step="1" value="'+uCur+'" oninput="calcFinAssist()"></div>';
 }else if(kind==="tax"){
  t.textContent="Asistente · Impuestos SAT";
  s.textContent="Elige un régimen o captura tu porcentaje fiscal.";
  var tCur=Math.max(0,+($("qTaxPct")?$("qTaxPct").value:0)||0);
  var regs=Array.isArray(ma.taxRegimes)?ma.taxRegimes:[];
  var regBtns=regs.map(function(r){
   return '<button type="button" onclick="setFaVal(\'faTaxIn\','+(+r.pct||0)+')">'+esc(r.name)+' ('+(+r.pct||0)+'%)</button>';
  }).join("");
  body.innerHTML='<div class="fa-presets">'+
   regBtns+
   '<button type="button" onclick="setFaVal(\'faTaxIn\',0)">0% Sin desglosar</button>'+
   '<button type="button" onclick="setFaVal(\'faTaxIn\',1.25)">1.25% RESICO</button>'+
   '<button type="button" onclick="setFaVal(\'faTaxIn\',16)">16% IVA</button>'+
   '<button type="button" onclick="setFaVal(\'faTaxIn\',17.25)">17.25% IVA + RESICO</button>'+
  '</div>'+
  '<div style="margin-top:8px"><label class="lb">Porcentaje de impuesto (%)</label><input id="faTaxIn" class="fd mono" type="number" min="0" max="50" step="0.01" value="'+tCur+'" oninput="calcFinAssist()"></div>';
 }else if(kind==="term"){
  t.textContent="Asistente · Comisión terminal";
  s.textContent="Ajuste automático para recibir tu total íntegro (gross-up).";
  var tmCur=Math.max(0,+($("qTermPct")?$("qTermPct").value:4.06)||0);
  body.innerHTML='<div class="fa-presets">'+
   '<button type="button" onclick="setFaTerm(2.5,true)">TPV banco (2.90%)</button>'+
   '<button type="button" onclick="setFaTerm(3.5,true)">MP / Clip / Zettle (4.06%)</button>'+
   '<button type="button" onclick="setFaTerm(3.6,true)">Link de pago (4.18%)</button>'+
   '<button type="button" onclick="setFaTerm(7.0,true)">3 MSI (8.12%)</button>'+
   '<button type="button" onclick="setFaTerm(10.0,true)">6 MSI (11.60%)</button>'+
  '</div>'+
  '<div class="fg two" style="margin-top:8px">'+
   '<div><label class="lb">Comisión base (%)</label><input id="faTermBase" class="fd mono" type="number" min="0" max="25" step="0.01" value="'+(+(tmCur/1.16).toFixed(2))+'" oninput="calcFinAssist()"></div>'+
   '<label class="set-row nt-sw-card" style="padding:8px 12px"><div><b style="font-size:12px">Sumar 16% IVA</b><div class="ss">Sobre la comisión</div></div><input class="nt-sw sm" id="faTermIva" type="checkbox" checked onchange="calcFinAssist()"></label>'+
  '</div>';
 }else if(kind==="fixed"){
  t.textContent="Asistente · Gastos fijos / hora";
  s.textContent="Divide tus gastos mensuales entre tus horas productivas.";
  saveBtn.style.display="none";
  apBtn.textContent="Guardar y aplicar";
  body.innerHTML='<div class="fg two">'+
   '<div><label class="lb">Renta / espacio ($/mes)</label><input id="faF1" class="fd mono" type="number" min="0" step="50" value="'+(+ma.fixedMonthly||0)+'" oninput="calcFinAssist()"></div>'+
   '<div><label class="lb">Internet / luz base ($/mes)</label><input id="faF2" class="fd mono" type="number" min="0" step="50" value="0" oninput="calcFinAssist()"></div>'+
   '<div><label class="lb">Software / apps ($/mes)</label><input id="faF3" class="fd mono" type="number" min="0" step="20" value="0" oninput="calcFinAssist()"></div>'+
   '<div><label class="lb">Otros fijos ($/mes)</label><input id="faF4" class="fd mono" type="number" min="0" step="20" value="0" oninput="calcFinAssist()"></div>'+
  '</div>'+
  '<div style="margin-top:4px"><label class="lb">Horas productivas al mes</label><input id="faFHrs" class="fd mono" type="number" min="1" step="5" value="'+Math.max(1,+ma.prodHoursMonth||160)+'" oninput="calcFinAssist()"></div>';
 }
 calcFinAssist();
 if($("finAssistModal"))$("finAssistModal").classList.add("on");
}
function closeFinAssist(){
 if($("finAssistModal"))$("finAssistModal").classList.remove("on");
}
function setFaVal(id,v){
 if($(id))$(id).value=v;
 calcFinAssist();
}
function setFaTerm(base,withIva){
 if($("faTermBase"))$("faTermBase").value=base;
 if($("faTermIva"))$("faTermIva").checked=!!withIva;
 calcFinAssist();
}
function calcFinAssist(){
 var lbl=$("faResLbl"),val=$("faResVal");
 var lc=lastCalc||{cost:0,total:0,qty:1};
 if(faKind==="pack"){
  var sum=(+($("faP1")?$("faP1").value:0)||0)+(+($("faP2")?$("faP2").value:0)||0)+(+($("faP3")?$("faP3").value:0)||0)+(+($("faP4")?$("faP4").value:0)||0);
  faCalcVal=+sum.toFixed(2);
  if(lbl)lbl.textContent="Empaque y entrega total";
  if(val)val.textContent=mx(faCalcVal);
 }else if(faKind==="waste"){
  var tries=Math.max(0,+($("faWTry")?$("faWTry").value:0)||0);
  var qty=Math.max(1,+($("qQty")?$("qQty").value:0)||1);
  if(tries>0&&$("faWasteIn")){
   $("faWasteIn").value=+Math.min(100,(tries/qty)*100).toFixed(1);
  }
  faCalcVal=Math.max(0,Math.min(100,+($("faWasteIn")?$("faWasteIn").value:0)||0));
  if(lbl)lbl.textContent="Merma sugerida";
  if(val)val.textContent=faCalcVal+"%";
 }else if(faKind==="disc"){
  var d=Math.max(0,Math.min(90,+($("faDiscIn")?$("faDiscIn").value:0)||0));
  faCalcVal=d;
  var mar=Math.min(89,Math.max(0,+($("qMar")?$("qMar").value:42)||42));
  var baseTot=lc.cost>0?(lc.cost/Math.max(0.05,(1-mar/100))):0;
  var newTot=baseTot*(1-d/100);
  var newProf=newTot-lc.cost;
  var maxSafe=baseTot>0?Math.max(0,((baseTot-lc.cost)/baseTot)*100):0;
  if(lbl)lbl.textContent="Ganancia tras "+d+"% desc.";
  if(val)val.textContent=baseTot>0?(mx(newProf)+" (Total "+mx(newTot)+")"):(d+"%");
  if($("faDiscNote"))$("faDiscNote").textContent=baseTot>0?("Descuento máximo antes de $0 ganancia: "+maxSafe.toFixed(1)+"%"):"Ingresa una cantidad > 0 para simular el descuento real.";
 }else if(faKind==="urg"){
  faCalcVal=Math.max(0,Math.min(200,+($("faUrgIn")?$("faUrgIn").value:0)||0));
  var uMar=Math.min(89,Math.max(0,+($("qMar")?$("qMar").value:42)||42));
  var uBase=lc.cost>0?(lc.cost/Math.max(0.05,(1-uMar/100))):0;
  var uExtra=uBase*(faCalcVal/100);
  if(lbl)lbl.textContent="Recargo de urgencia";
  if(val)val.textContent="+"+faCalcVal+"%"+(uBase>0?(" (+"+mx(uExtra)+")"):"");
 }else if(faKind==="tax"){
  faCalcVal=Math.max(0,Math.min(50,+($("faTaxIn")?$("faTaxIn").value:0)||0));
  var txExtra=(lc.total||0)*(faCalcVal/100);
  if(lbl)lbl.textContent="Impuesto SAT";
  if(val)val.textContent=faCalcVal+"%"+(lc.total>0?(" (≈ "+mx(txExtra)+")"):"");
 }else if(faKind==="term"){
  var b=Math.max(0,Math.min(25,+($("faTermBase")?$("faTermBase").value:0)||0));
  var iv=!!($("faTermIva")&&$("faTermIva").checked);
  faCalcVal=+(b*(iv?1.16:1)).toFixed(2);
  if(lbl)lbl.textContent="Comisión total efectiva";
  if(val)val.textContent=faCalcVal.toFixed(2)+"%";
 }else if(faKind==="fixed"){
  var fTot=(+($("faF1")?$("faF1").value:0)||0)+(+($("faF2")?$("faF2").value:0)||0)+(+($("faF3")?$("faF3").value:0)||0)+(+($("faF4")?$("faF4").value:0)||0);
  var fHrs=Math.max(1,+($("faFHrs")?$("faFHrs").value:160)||160);
  faCalcVal={total:Math.round(fTot),hrs:Math.round(fHrs),rate:+(fTot/fHrs).toFixed(2)};
  if(lbl)lbl.textContent=mx(faCalcVal.total)+" ÷ "+faCalcVal.hrs+" h";
  if(val)val.textContent="$"+faCalcVal.rate.toFixed(2)+"/hora";
 }
}
function applyFinAssist(saveToMaestro){
 var ma=getMaestro();
 if(faKind==="pack"){
  if($("qPackCost"))$("qPackCost").value=faCalcVal;
  if(saveToMaestro){ma.packCost=faCalcVal;save();}
 }else if(faKind==="waste"){
  if($("qWastePct"))$("qWastePct").value=faCalcVal;
  if(saveToMaestro){ma.wastePct=faCalcVal;save();}
 }else if(faKind==="disc"){
  if($("qDiscPct"))$("qDiscPct").value=faCalcVal;
 }else if(faKind==="urg"){
  if($("qUrgPct"))$("qUrgPct").value=faCalcVal;
  if($("qUseUrg"))$("qUseUrg").checked=faCalcVal>0;
  if(saveToMaestro){ma.urgencyPct=faCalcVal;save();}
 }else if(faKind==="tax"){
  if($("qTaxPct"))$("qTaxPct").value=faCalcVal;
  if($("qUseTax"))$("qUseTax").checked=faCalcVal>0;
  if(saveToMaestro){ma.taxPct=faCalcVal;save();}
 }else if(faKind==="term"){
  if($("qTermPct"))$("qTermPct").value=faCalcVal;
  if($("qUseTerm"))$("qUseTerm").checked=faCalcVal>0;
  if(saveToMaestro){ma.terminalPct=faCalcVal;save();}
 }else if(faKind==="fixed"&&faCalcVal&&typeof faCalcVal==="object"){
  ma.fixedMonthly=faCalcVal.total;
  ma.prodHoursMonth=faCalcVal.hrs;
  if($("qUseFixed"))$("qUseFixed").checked=true;
  save();updateWorkshopSummaries();
 }
 closeFinAssist();
 calc();
 toast("Aplicado al cotizador");
}

/* BOOT */
function boot(){
 var willOpenPub=isPublicUrlMode||(isAdminUrlMode&&!sbHasActiveSession())||(isHostedWeb()&&!sbHasActiveSession())||sbRequiresAdminAuth()||(hasAdminPin()&&!isAdminUnlocked());
 if(willOpenPub)document.body.classList.add("pub");
 document.body.setAttribute("data-bg",db.look.bg);
 applyThemeVisuals();
 syncCustomOptionControls();
 syncMachineSelects();renderStep1Machines();renderStep1Products();
 fillClients();fillSegmentsUI();fillInvSelect();fillDtfSelect();refreshCounts();renderProducts();renderCats();renderInv();renderExpenses();renderServices();
 renderClients();renderBoard();renderRequests();renderReviewsAdmin();renderPrices();renderAppearance();renderProfileAndRating();
 fillSettings();syncCurrencyUI();renderServicesOverview();
 if(Date.now()-((db.settings&&db.settings.fxLastTs)||0)>12*3600*1000)fetchAutoFxRates(true);applyQuoteCostDefaults(true);syncQuoteDefaults();syncWizardUI();initQuoteAccFocus();goStep(1);calc();renderQuotes();
 if($("sfText"))$("sfText").textContent=APP_VERSION+" · Datos locales · Auto-guardado";
 if($("appVerBadge"))$("appVerBadge").textContent=APP_VERSION;
 renderSysHealth();renderBackupReminder();hydrateMediaFromIdb();initRemoteCatalogOrCloud();syncPwaInstallButtons();
 if(!booted){
  booted=true;
  initPubLogoHold();
  var wrap=$("lWrap");
  if(wrap){
   wrap.addEventListener("mousemove",lineHover);
   wrap.addEventListener("mouseleave",lineOut);
   wrap.addEventListener("touchmove",function(e){if(e.touches[0])lineHover(e.touches[0])},{passive:true});
  }
  var shAcc=$("shAnalyticsAcc");
  if(shAcc)shAcc.addEventListener("toggle",function(){
   if(shAcc.open){requestAnimationFrame(function(){drawLine(1,dashClock);drawDonut(dashClock);animBars();animPodium()})}
  });
 }
 if(isPublicUrlMode){
  openPublic(false);
 }else if(isAdminUrlMode&&!sbHasActiveSession()){
  openPublic(false);
  openSbLoginModal(function(){route("dashboard")});
 }else if(isHostedWeb()&&!sbHasActiveSession()){
  openPublic(false);
 }else if(sbRequiresAdminAuth()){
  openPublic(false);
  openSbLoginModal(function(){route("dashboard")});
 }else if(hasAdminPin()&&!isAdminUnlocked()){
  openPublic(false);
  openPinModal(function(){route("dashboard")});
 }else{
  route("dashboard");
 }
 setTimeout(moveNavPill,60);
}
window.addEventListener("resize",function(){
 moveNavPill();
 if($("v-dashboard")&&$("v-dashboard").classList.contains("on")){try{drawLine(1,dashClock);drawDonut(dashClock)}catch(e){}}
});
document.addEventListener("keydown",function(e){
 if($("pinModal")&&$("pinModal").classList.contains("on")){
  if(e.key==="Escape"){closePinModal();return}
  return;
 }
 if((e.ctrlKey||e.metaKey)&&e.shiftKey&&(e.key==="E"||e.key==="e")){e.preventDefault();triggerSecretPubAdmin();return}
 if(e.key==="Escape"){closeFinAssist();closeBanPresetModal();closeSvcExPresetModal();closePubMaintModal();closeQuickAddOpt();closeQuickColorModal();closeBadgeEditModal();closePwaGuideModal();closePubShareModal();closeServiceWizard();closePubContractView();closePubFeatureBandsModal();closePubBannerModal();cancelImgCrop();closeSbLoginModal();closeApModal();closeCloudModal();closeEmpModal();closePubPricesModal();closePubVisualModal();closePubTermsModal();closePubAdminToolsModal();closePubLookModal();closePubFaqModal();closePubPodiumModal();closePubMirrorModal();closePortAddModal();closePortViewModal();closeContractModal();closePlanModal();closeMobQuickMenu();closeQuoteSummaryModal();closeCtxMenu();closeConfirm();closeBudgetModal();closeGoalModal();closeReceiptModal();closeCompareModal();closePinModal();closePayModal();closeLabelModal();closeDrawers()}
});
boot();
