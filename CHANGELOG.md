# Historial de versiones — Nothink AI

Cada versión estable se guarda como una copia independiente en la carpeta `versiones/` antes o después de cada mejora, mientras que `index.html` siempre contiene la **versión activa actual**.

Si algo se rompe, podemos restaurar cualquier versión anterior copiándola de vuelta a `index.html` (o abrir cualquier versión de `versiones/` directamente en el navegador para comparar).

---

## v1.0 — Base original
- **Archivo de respaldo:** `versiones/v1.0-original.html`
- **Descripción:** Versión inicial intacta proporcionada por el usuario en un solo archivo HTML.
- **Módulos actuales:** Dashboard, Cotizador, Producción (Kanban), Inventario, Clientes, Catálogo (admin + vista pública) y Configuración.

## v1.1 — Seguridad de datos y confirmaciones
- **Archivo de respaldo:** `versiones/v1.1-seguridad-datos.html`
- **Cambios:**
  - Modal de confirmación antes de eliminar pedidos, inventario, clientes, productos, categorías vacías o restaurar datos de ejemplo.
  - Medidor de espacio usado en `localStorage` (en Configuración) y aviso si el almacenamiento se llena.
  - Migración automática segura de datos (`migrateDb`) e inicialización idempotente al importar respaldos.

## v1.2 — Inventario y Clientes mejorados
- **Archivo de respaldo:** `versiones/v1.2-inventario-clientes.html`
- **Cambios:**
  - Edición completa de artículos de inventario (con decimales en costo/stock) y de clientes (incluyendo campo de notas y sincronización al renombrar).
  - Buscadores y filtros por estado en Inventario y por segmento en Clientes.
  - Formato inteligente de WhatsApp (`formatWa`) que evita duplicar la lada `52`.

## v1.3 — Producción (Kanban) editable y Drag & Drop
- **Archivo de respaldo:** `versiones/v1.3-produccion-kanban.html`
- **Cambios:**
  - Drawer completo para crear y editar pedidos: folio automático, cliente con autocompletado, técnica, etapa, horas estimadas, fecha de entrega, prioridad y notas de taller.
  - Arrastrar y soltar tarjetas entre columnas (manteniendo los botones `◀` / `▶`).
  - Etiquetas de técnica, urgencia y alertas de atraso/entrega hoy, además de buscador y filtro por técnica.

## v1.4 — Cotizador completo e historial
- **Archivo de respaldo:** `versiones/v1.4-cotizador-completo.html`
- **Cambios:**
  - Inclusión del costo de electricidad (`kWh`), utilidad neta estimada, horas reales de producción y porcentaje de anticipo configurable.
  - Vínculo opcional con artículos del Inventario (autocompleta costo y descuenta existencias al confirmar venta).
  - Botón directo de envío por WhatsApp, guardado de cotizaciones como borrador o venta confirmada y nueva pestaña de Historial para recargar, confirmar o reenviar operaciones.

## v1.5 — Dashboard conectado a datos reales y equipos
- **Archivo de respaldo:** `versiones/v1.5-dashboard-real.html`
- **Cambios:**
  - KPIs reales de ventas confirmadas, utilidad neta, margen real, horas activas y alertas de inventario.
  - Gráfica mensual (6M / 12M) y dona de mezcla de ingresos alimentadas directamente desde tus ventas confirmadas.
  - Gestión de equipos en Configuración (nombre, horas acumuladas, intervalo de servicio y consumo en kW) con registro automático de horas al marcar pedidos como `Listo`.

## v1.6 — Catálogo público avanzado y carrito WhatsApp
- **Archivo de respaldo:** `versiones/v1.6-catalogo-publico.html`
- **Cambios:**
  - Carrito de pedido múltiple en el catálogo público (botón superior + botón flotante) para solicitar varios productos en un solo mensaje por WhatsApp.
  - Captura de teléfono y notas de personalización en solicitudes del catálogo (visibles y gestionables en la pestaña Solicitudes, con acceso directo a WhatsApp y borrado con confirmación).
  - Botón **Copiar enlace** en el administrador de Catálogo (`?catalogo=1`).
  - Corrección de zona horaria (`parseLocalDate`) para evitar desfase de 1 día en fechas de vigencia de precios.

## v1.7 — Cotización imprimible/PDF, Gastos y Modo oscuro rápido
- **Archivo de respaldo:** `versiones/v1.7-pdf-gastos-oscuro.html`
- **Cambios:**
  - **Modo oscuro rápido** (`☾ / ☀`) en la barra superior (admin y catálogo público) que alterna entre `Midnight` y tu último tema claro.
  - **Cotización imprimible / PDF** desde el Cotizador y desde cada fila del Historial, con hoja limpia de impresión (`@media print`) sin depender de ventanas emergentes.
  - **Módulo de Gastos** con creación, edición, borrado confirmado, filtros por categoría y métricas del mes; conectado al Dashboard para calcular tu **utilidad neta real** y reflejarla en la gráfica mensual.
  - Archivo `.gitignore` listo para conectar el proyecto en **GitHub Desktop**.

## v1.8 — Cotizador de precisión + Tickets JPEG y PDF comercial
- **Archivo de respaldo:** `versiones/v1.8-cotizador-precision.html`
- **Cambios:**
  - **Costeo integral de precisión**: tiempo de uso de máquina, desgaste por hora configurable por equipo (`$/h`), gasto de luz según precio del `kWh` y consumo del equipo, mano de obra, materia prima + consumibles.
  - **Abastecimiento y logística**: selector *Tengo en stock* vs. *Comprar con proveedor* (con alerta automática si el inventario vinculado es insuficiente), sumando tiempo de traslado/compra y costo de gasolina calculado por kilómetros, rendimiento (`km/L`) y precio por litro (`$/L`).
  - **Sección Cliente**: margen de ganancia %, selector de cliente con botón `+` para crear cliente al vuelo, fecha de entrega tentativa y porcentaje de anticipo con cálculo de saldo contra entrega.
  - **Tickets digitales descargables**: descarga directa en **JPEG** de alta resolución (sin exponer costos internos) y **PDF estilo nota comercial** sin la palabra "factura" y con aclaración de documento sin valor fiscal, disponibles tanto en vivo como en el Historial.

## v1.9 — Cotizador Wizard paso a paso, Inventario por máquina, EPSON/Bambu Lab, Asistente de desgaste y Servicios
- **Archivo de respaldo:** `versiones/v1.9-cotizador-wizard-servicios.html`
- **Cambios:**
  - **Cotizador rediseñado en 4 pasos independientes**: *1. Técnica / Servicio → 2. Insumos y Máquina → 3. Logística y Cliente → 4. Resumen y Ticket*, con barra de total/utilidad en vivo.
  - **Inventario asignado por máquina**: cada artículo se clasifica por máquina/área y el Cotizador solo muestra los insumos que corresponden al equipo seleccionado.
  - **Stickers y Vinil de alta precisión**: modo **Impresión EPSON** (tipo y medida de hoja, precio de paquete, cantidad de hojas por paquete, hojas usadas y tinta/laminado) vs. **Vinil compra online** (costo total + envío, largo total comprado en cm y cm usados).
  - **Bambu Lab (3D)**: control de gramos usados por pieza, merma/purga y cálculo en vivo de **cuántos gramos te quedan en la bobina**, descontando los gramos exactos del inventario al confirmar la venta.
  - **Asistente de desgaste de máquina**: calculadora integrada `(Precio equipo + Mantenimiento − Reventa) ÷ Vida útil` aplicable a la cotización o guardable en el perfil de cada equipo.
  - **Nuevo apartado "Servicios"**: configuración y cotización en 1 clic de **Renta de Espejo (1.85 m × 85 cm)** con extras opcionales de personalizado con vinil y luz LED, e **Impresión DTF** con proveedor (formatos/hojas editables, distancia y gasolina, y cobro por **espacio completo** o **solo por sticker**).

## v2.0 — Estética minimalista, 4 asistentes nuevos, gráficas orbitales y sidebar animada
- **Archivo de respaldo:** `versiones/v2.0-minimal-asistentes-orbital.html`
- **Cambios:**
  - **Cotizador minimalista sin bordes pesados** (estilo editorial igual al Dashboard): avance automático en el Paso 1 al elegir máquina o modalidad, sin barra flotante inferior y sin caja editable de texto en el Paso 4 (el mensaje se genera automáticamente al copiar o enviar por WhatsApp).
  - **Servicios integrado solo en el Cotizador**: se retiró de la barra lateral y los formatos DTF se editan directo desde su drawer en el Paso 2.
  - **4 nuevos asistentes de cálculo**: **Consumibles**, **Luz LED (Espejo)**, **Uso de vinil (Espejo)** y **Mano de obra por adornar/pegar frase**.
  - **Dashboard con gráficas animadas**: curva de ventas suave con pulso luminoso viajero, línea de utilidad con flujo continuo y **gráfica orbital animada** con anillos y satélites en Mezcla de ingresos.
  - **Barra lateral interactiva**: píldora activa deslizante con animación elástica y micro-animaciones en íconos al pasar y seleccionar.

## v2.1 — Stickers EPSON por hoja/unidad, DTF dentro de Stickers, Pódium animado y limpieza global sin bordes
- **Archivo de respaldo:** `versiones/v2.1-stickers-dtf-limpio.html`
- **Cambios:**
  - **DTF movido a Stickers y Vinil**: las 3 modalidades viven juntas (*Impresión EPSON*, *Vinil de corte online* e *Impresión DTF con proveedor*), mientras *Servicios · Espejo* avanza directo en 1 clic a Renta de Espejo.
  - **Stickers EPSON exactos**: defines cuántos stickers caben por hoja y cuántos venderás, eligiendo entre cobrar **hoja(s) completa(s)** o **solo los stickers vendidos** (mostrando cuántos stickers sobrantes te quedan para tu **stock personal** y descontando las hojas impresas al confirmar venta).
  - **Dashboard 100% animado**: Pódium con medallas flotantes, brillo ascendente y elevación interactiva; barras de Salud operativa con reflejo continuo; indicadores de estado con pulso suave; y anillos KPI con brillo respiratorio.
  - **Limpieza global sin bordes**: estética minimalista y aireada en toda la aplicación (paneles, tarjetas, inputs, tablas, Kanban, catálogo y drawers sin bordes pesados, usando superficies sutiles y sombras suaves).

## v2.2 — Sidebar auto-ocultable, Perfil + Reseñas moderadas, Pódium público, Segmentos con beneficios y Festividades MX
- **Archivo de respaldo:** `versiones/v2.2-personalizacion-resenas-podium.html`
- **Cambios:**
  - **Barra lateral auto-ocultable**: pantalla completa limpia; aparece suavemente al acercar el cursor al borde izquierdo o pulsar `☰` y se oculta sola al salir.
  - **Mezcla de ingresos rotando cada 5 segundos**: muestra automáticamente cada máquina y su porcentaje en el centro de la gráfica orbital (pausando al pasar el cursor por la leyenda).
  - **Foto de perfil editable + calificación bajo el nombre**: sube tu propia foto/logo en Configuración y muestra el promedio de estrellas debajo del nombre tanto en el panel como en el catálogo público.
  - **Reseñas y comentarios moderados por ti**: zona al final del Catálogo público para que tus clientes califiquen y comenten; llegan en estado *Pendiente* a *Catálogo → Reseñas* para que tú las apruebes, ocultes o elimines.
  - **Pódium Top Clientes en Catálogo público**: muestra el pódium animado y el mensaje de beneficio de temporada que tú eliges y editas cuando quieras.
  - **Gastos categorizados por máquina**: selector de máquina/área en el registro, columna de etiqueta y filtro por máquina (al igual que Inventario).
  - **Segmentos de clientes editables con beneficios**: agrega, edita o elimina segmentos asignando su promoción/beneficio visible en el directorio.
  - **Temas personalizables + Festividades de México**: crea tu tema con color principal/secundario y modo claro/oscuro, y activa/desactiva la adaptación automática a festividades mexicanas actuales.
  - **Paso 1 del Cotizador minimalista**: solo ícono alusivo + nombre de la máquina, y tarjeta **Servicios** mostrando únicamente esa palabra hasta hacer clic y descubrir la renta de espejo.

## v2.2.1 — Corrección de barra lateral y sombra en borde derecho
- **Archivo de respaldo:** `versiones/v2.2.1-fix-sidebar-sombra.html`
- **Cambios:**
  - Corregido el apilamiento (`z-index`) entre `.shell`, `.mo` y `.sb` para que todos los botones de la barra lateral respondan al instante (y el botón `☰` ahora abre/cierra).
  - Ocultada por completo la sombra (`box-shadow` y `visibility: hidden`) en los drawers y la barra lateral cuando están cerrados, eliminando el difuminado que aparecía en el borde derecho.

## v2.3 — Despliegue de productos por máquina en el Cotizador
- **Archivo de respaldo:** `versiones/v2.3-productos-por-maquina.html`
- **Cambios:**
  - **Despliegue dinámico por máquina en Paso 1**: al entrar al Cotizador se muestran limpiamente las máquinas (*Atomstack A10 Pro*, *Cricut / EPSON*, *Bambu Lab A1* y *Servicios*) y, al seleccionar cualquiera, se despliegan suavemente debajo sus productos disponibles (con miniatura, precio de referencia, stock disponible si coincide en inventario y opción *Personalizado / libre*).
  - **Prellenado automático al elegir producto**: al hacer clic en un producto, carga automáticamente su nombre, insumo de inventario vinculado (y costo unitario/bobina), anticipo % y fecha tentativa de entrega, avanzando directo al Paso 2.
  - **Máquina e insumo vinculado en Productos**: al crear o editar un producto en *Catálogo → Productos* (o directo con el botón `+ Agregar producto` en el Cotizador), ahora puedes asignarle su máquina correspondiente y opcionalmente vincularlo a un artículo de inventario. Migración automática (`migrateDb`) para productos ya existentes.

## v2.4 — Cotizador Modo Enfoque (Estilo Typeform)
- **Archivo de respaldo:** `versiones/v2.4-cotizador-enfoque.html`
- **Cambios:**
  - **Lienzo centrado de 1 decisión a la vez**: reemplaza el encabezado pesado de pasos por una línea finísima de progreso superior con brillo suave y puntos de navegación discretos (`Máquina · Insumos · Cliente · Ticket`) que siguen permitiendo saltar o regresar en 1 clic.
  - **Transiciones direccionales suaves**: al avanzar las tarjetas se deslizan suavemente hacia arriba y al retroceder hacia abajo, expandiendo el lienzo al llegar al Ticket final.
  - **Superficies limpias y vista previa discreta**: bloques flotantes sin bordes pesados, ficha rápida de máquina/producto elegido en el Paso 2 y una píldora discreta (`Est. $...`) en los pasos intermedios sin perder ninguno de los asistentes, cálculos ni descargas JPEG/PDF.

## v2.4.1 — Cotizador 100% libre de bordes y cajas
- **Archivo de respaldo:** `versiones/v2.4.1-cotizador-sin-bordes.html`
- **Cambios:**
  - **Cero cajas contenedoras**: eliminados los cuadros `.zblock`, contornos de tarjetas (`.tc`, `.pcard`, `.vmode-btn`), líneas punteadas (`.pcard.custom` y total interno), divisores verticales/horizontales (`.sum-right`, `.stt`, `.qlog`, `.chk-card`) y la línea inferior de la barra superior (`.tb`).
  - **Campos estilo Typeform puro**: inputs y selectores dentro del Cotizador sin recuadros grises, usando únicamente una línea base finísima que se ilumina con el color acento al escribir.
  - **Botones suaves sin bordes**: botones secundarios, tabs y acción de WhatsApp con rellenos traslúcidos suaves en lugar de cajas con sombra o borde.

## v2.5 — Paso 1 Estilo Editorial / Lista Limpia (Cero cajas)
- **Archivo de respaldo:** `versiones/v2.5-paso1-editorial.html`
- **Cambios:**
  - **Tira limpia de máquinas sin cajas**: eliminados los 4 rectángulos y los cuadritos internos; ahora los 4 íconos flotan directo sobre el fondo con brillo suave al pasar/seleccionar y una línea luminosa centrada debajo de la máquina activa (mientras las demás se atenúan suavemente).
  - **Lista editorial de productos**: reemplaza la cuadrícula asimétrica de tarjetas y letras cuadradas (`T`, `L`, `+`) por filas limpias a ancho completo con foto real (si tiene) o un punto luminoso sutil, variantes, stock/días, precio alineado y flecha `→` animada al pasar el cursor.
  - **Modalidad Stickers/Vinil limpia**: pestañas ligeras en línea (*Impresión EPSON · Vinil de corte · Impresión DTF*) sin cajas ni bordes.

## v2.6 — Gestión dinámica de máquinas + parámetros predeterminados por producto
- **Archivo de respaldo:** `versiones/v2.6-maquinas-dinamicas.html`
- **Cambios:**
  - **Agregar, editar y eliminar máquinas**: desde *Configuración → Equipos y mantenimiento* (y con el acceso rápido `+ Máquina` en el Cotizador) ahora puedes agregar nuevas máquinas con su nombre, ícono visual (8 opciones), tipo de cálculo (*Por pieza/artículo*, *Stickers/Vinil/DTF* o *Impresión 3D*), tarifa ($/min), consumo (kW), desgaste ($/h con asistente) e intervalo de servicio, o eliminar cualquiera con confirmación.
  - **Sincronización automática en toda la app**: al agregar, renombrar o quitar una máquina se actualizan automáticamente la tira del Cotizador, los selectores y filtros de *Productos*, *Inventario*, *Gastos*, *Producción*, y la gráfica orbital de *Mezcla de ingresos* y *Salud operativa* en el Dashboard.
  - **Parámetros de cotización por producto**: en *Catálogo → Productos* ahora puedes guardar opcionalmente el tiempo de máquina (min c/u), mano de obra (min c/u), costo base y consumibles extra para que se carguen solos al elegir el producto en el Cotizador.

## v2.7 — Configuración en Modo Enfoque Editorial (Cero cajas)
- **Archivo de respaldo:** `versiones/v2.7-configuracion-editorial.html`
- **Cambios:**
  - **Misma estética limpia del Cotizador**: lienzo centrado sin cajas ni bordes, con tira superior de 5 apartados flotantes (*Máquinas · Tarifas · Negocio · Apariencia · Respaldo*) con ícono luminoso y línea activa.
  - **Lista editorial de Máquinas**: cada equipo aparece en una fila limpia con ícono, tipo, tarifa, kW, desgaste y horas; al hacer clic se despliegan suavemente sus campos estilo Typeform (línea base sin recuadros) para editar sin ruido visual.
  - **Campos y acciones ligeras**: inputs sin cajas en todos los apartados y botones traslúcidos suaves conservando el 100% de las funciones (tarifas, foto de perfil, temas propios, festividades MX, respaldo JSON y medidor de espacio).

## v2.8 — Catálogo en Modo Enfoque Editorial (Cero cajas)
- **Archivo de respaldo:** `versiones/v2.8-catalogo-editorial.html`
- **Cambios:**
  - **Tira superior flotante de 6 apartados**: *Productos · Categorías · Solicitudes · Reseñas (con badge solo cuando hay pendientes) · Precios · Apariencia* con íconos flotantes, brillo y línea luminosa activa.
  - **Lista editorial en Productos y Categorías**: eliminadas las filas con líneas divisorias, los cuadritos con letras y las tarjetas punteadas de categorías; ahora todo se presenta en filas limpias clicables con miniatura real (o punto luminoso), máquina, precio, visibilidad y acciones sutiles.
  - **Precios y Apariencia sin cajas ni bordes**: inputs estilo Typeform, switches limpios sin líneas divisorias y estado de vigencia flotando sobre el fondo limpio. También se aisló el selector de pestañas de Catálogo para no interferir con otros módulos.

## v2.9 — Apariencia unificada en Configuración, Fondos Blur/Mesh Glow, 14 Temas y Estudio de Partículas
- **Archivo de respaldo:** `versiones/v2.9-apariencia-fondos-particulas.html`
- **Cambios:**
  - **Apariencia movida 100% a Configuración**: se retiró la pestaña *Apariencia* de *Catálogo* (que queda más limpio con 5 apartados) y se integraron todos los controles visuales y del catálogo público dentro de *Configuración → Apariencia*.
  - **9 estilos de fondo atmosféricos**: agregados **Mesh Glow**, **Blur Orbs** (orbes desenfocados flotando suavemente detrás de la app), **Aurora**, **Nebula**, **Spotlight**, **Grid** y **Minimal**, junto a **Mesh** y **Glow**.
  - **14 temas visuales (claros, oscuros y personalizado)**: añadidos *Obsidian*, *Deep Ocean*, *Velvet*, *Amber Studio*, *Nord Frost*, *Sage* y *Pearl* con soporte inteligente del botón rápido día/noche (`☾ / ☀`).
  - **Estudio avanzado de partículas**: funciona todo el año (o ligado a festividades) con controles en vivo para **estilo** (automático, puntos bokeh, estrellas, burbujas, nieve, corazones, pétalos o símbolos/emojis propios), **dirección** (caída, flotar hacia arriba o deriva zen), **cantidad**, **tamaño**, **velocidad**, **opacidad**, **desenfoque blur bokeh** y **modo de color** (tema, mezcla dual, multicolor o color propio).

## v3.0 — Gastos Editorial Completo (Presupuesto, Gastos Fijos, Inventario, Tickets y Exportación)
- **Archivo de respaldo:** `versiones/v3.0-gastos-editorial-completo.html`
- **Cambios:**
  - **Diseño editorial limpio sin cajas**: tira superior flotante de 3 apartados (*Movimientos · Gastos fijos [badge pendientes] · Análisis*), KPIs abiertos con proporción **Gastos vs. Ventas**, inputs estilo Typeform y filas clicables limpias.
  - **Presupuesto mensual con barra animada**: define tu límite mensual (botón *Editar límite*) y la barra cambia automáticamente de verde → ámbar (≥75%) → rojo (≥100%).
  - **Gastos fijos / recurrentes (1 clic)**: guarda pagos repetitivos (luz, internet, renta, mantenimiento) con día de pago, indicador de *Pagado este mes ✓ / Pendiente*, y registro individual o masivo en 1 clic.
  - **Conexión directa con Inventario**: al registrar un gasto puedes activar *Sumar compra al inventario automáticamente*, eligiendo el artículo, cantidad comprada y opcionalmente actualizando su costo unitario.
  - **Proveedor, método de pago y foto de ticket**: agrega proveedor, método (*Transferencia / Efectivo / Tarjeta*) y adjunta foto comprimida del comprobante con visor ampliado (`Ticket`).
  - **Análisis visual y exportación**: filtro de periodo (*Este mes · Mes pasado · 3 meses · Todo*), gráficas animadas por máquina, categoría, Gastos vs. Ventas y ranking de proveedores, más descarga directa a **Excel (CSV con acentos UTF-8)** y **Reporte PDF imprimible**.

## v3.1 — Producción Editorial Completo (Centro de Taller)
- **Archivo de respaldo:** `versiones/v3.1-produccion-taller-completo.html`
- **Cambios:**
  - **Diseño editorial limpio con 4 apartados**: *Tablero Kanban · Agenda por entrega · Carga por máquina · Entregados (con contador)* y 4 KPIs abiertos (*Pedidos activos · Urgentes · Hoy/atrasados · Horas pendientes*).
  - **Cronómetro real de taller (`▶ / ⏸`)**: mide el tiempo real en vivo sobre cada tarjeta (persistente en `localStorage`), mueve automáticamente de *En cola → Producción* al iniciar y suma las horas reales al contador de mantenimiento de la máquina al terminar.
  - **Checklist de avance por pedido**: editor de pasos dentro del pedido con botón **Cargar pasos sugeridos** según la máquina y barrita de progreso visible en el Kanban.
  - **Aviso WhatsApp en 1 clic (`WA`)**: mensaje personalizado automáticamente según la etapa del pedido (incluyendo saldo pendiente si ya está listo).
  - **Foto de diseño / referencia y estado de pago**: sube el mockup aprobado (con visor ampliado al tocarlo), controla estado *Anticipo / Liquidado / Pendiente* + saldo, y sincroniza saldo/checklist automáticamente al confirmar ventas desde el Cotizador.
  - **Entregados + Orden de trabajo PDF**: marca pedidos listos como **Entregar ✓** para despejar el tablero diario (conservándolos en *Entregados* con opción de *Reabrir*) e imprime una **Orden de trabajo** limpia con checklist y foto de referencia.

## v3.2 — Alineación en Catálogo Admin + Catálogo Público Editorial
- **Archivo de respaldo:** `versiones/v3.2-catalogo-publico-editorial.html`
- **Cambios:**
  - **Alineación exacta en Catálogo → Productos**: las columnas de estado (`Visible / Oculto`), precio y acciones ahora usan una rejilla fija (`72px · 104px · 86px`) para que todos los renglones queden alineados verticalmente al píxel.
  - **Catálogo Público en estilo editorial limpio**: héroe centrado *Piezas hechas a tu medida*, categorías flotantes sin cajas, buscador/ordenamiento estilo Typeform, galería sin bordes ni cajas pesadas alrededor de los productos, Pódium Top Clientes y formulario de reseñas limpios flotando sobre el fondo.

## v3.3 — Encabezado limpio en barra lateral + Catálogo Público interactivo
- **Archivo de respaldo:** `versiones/v3.3-sidebar-y-catalogo-interactivo.html`
- **Cambios:**
  - **Encabezado de barra lateral rediseñado**: avatar centrado de 54px con resplandor suave, nombre limpio, calificación `★ 5.0` y etiqueta de temporada/edición en 1 sola línea (sin saltos apretados de 4 renglones).
  - **Comparador lado a lado (`⇄`)**: los clientes pueden marcar hasta 3 productos en el catálogo público y compararlos en una vista limpia (precio, entrega, anticipo, técnica y variantes) con botón directo a elegir.
  - **Favoritos (`♡ / ♥`) + Compartir producto**: guarda los favoritos del cliente en su navegador con filtro rápido `♥ Favoritos` y botón para compartir enlace de un producto específico.
  - **Mayoreo automático + Banner promocional editable**: descuento progresivo en vivo (5% desde 5 pzs, 10% desde 10 pzs, 15% desde 25 pzs) con sugerencia de cuántas piezas faltan para el siguiente nivel, banner editable desde *Configuración → Apariencia* y etiquetas `★ Más pedido` / `⚡ Entrega rápida`.
  - **Confianza y claridad**: nuevas secciones editoriales *¿Cómo funciona tu pedido?* (3 pasos) y *Preguntas frecuentes* desplegables.

## v3.4 — Dashboard Meta Mensual + Radar de Hoy, Mayoreo/Menudeo configurable, Frases animadas y Barra lateral en 1 línea
- **Archivo de respaldo:** `versiones/v3.4-dashboard-meta-mayoreo-frases.html`
- **Cambios:**
  - **Barra lateral ultra-compacta en 1 sola línea**: avatar circular de `34px` + `Nothink AI` + `★ 5.0` alineado a la derecha, eliminando la pila vertical y la etiqueta duplicada de temporada.
  - **Dashboard mejorado (Meta Mensual + Radar "Hoy en tu taller")**:
    - Reemplazada la dona redundante de *Mezcla de ingresos* por el **Anillo Orbital de Meta del Mes** (ventas del mes vs. tu meta mensual editable en 1 clic, presupuesto de gastos usado y ganancia neta real del mes).
    - Nueva tira **Hoy en tu taller** en la parte superior del Dashboard con accesos directos en 1 clic a pedidos atrasados/para hoy, gastos fijos pendientes, inventario bajo, solicitudes nuevas y reseñas por aprobar.
  - **Reglas configurables de Mayoreo / Menudeo**: en *Configuración → Tarifas* (con acceso directo desde *Apariencia*) ahora eliges entre **Menudeo y Mayoreo**, **Solo Menudeo** o **Solo Mayoreo** (definiendo cantidad mínima obligatoria) y personalizas los 3 escalones de descuento por volumen (piezas + %), aplicados en vivo tanto en el detalle del producto como en el carrito y los mensajes de WhatsApp.
  - **Frases animadas en el Catálogo Público**: reemplaza el título estático *"Piezas hechas a tu medida"* por un rotador con transición suave cada 4.5 s; desde *Configuración → Apariencia* puedes elegir **Automáticas por festividad**, **Solo tus frases personales** (1 por renglón) o **Mezclar ambas**.

## v3.5 — Beneficios del Top ($200 mín.), Píldoras Menudeo/Mayoreo, Cliente rápido e Inventario avanzado de Filamento y Vinil
- **Archivo de respaldo:** `versiones/v3.5-podium-mayoreo-filamento-vinil.html`
- **Cambios:**
  - **Beneficios del Top 3 elegibles + Pedido mínimo de $200**:
    - En *Configuración → Apariencia → Pódium Top Clientes y beneficios* (y con accesos directos **Beneficios Top** desde *Dashboard* y *Clientes*) ahora eliges con píldoras clicables de qué gozan tus clientes Top (`10% / 15% de descuento`, `Envío local gratis`, `Regalo sorpresa`, `Grabado extra gratis`, `Prioridad entrega rápida`, `Diseño gratis`, `Stickers de cortesía`) más nota opcional.
    - Nuevo parámetro **Pedido mínimo para contar en el Top ($ MXN)** (por defecto `$200`): al confirmar ventas solo suman como 1 pedido válido para el Pódium los pedidos iguales o mayores a ese monto, y la regla se muestra claramente en el Catálogo Público.
  - **Títulos actualizados y píldoras en Configuración**:
    - *Equipos y mantenimiento* → **Máquinas disponibles**.
    - *Tarifas globales del taller* → **Tarifas globales por máquina**.
    - *Reglas de Mayoreo y Menudeo* → **Reglas menudeo / mayoreo** usando píldoras limpias (**Menudeo** · **Mayoreo** · **Ambas**) en lugar de lista desplegable.
  - **Cliente rápido en el Cotizador**: opción predeterminada **Cliente (sin registrar / cotización rápida)** con campo opcional de nombre solo para el ticket (sin saturar tu directorio), junto al botón **+ Dar de alta** que registra un cliente nuevo y lo selecciona automáticamente en la cotización.
  - **Inventario inteligente de Filamento 3D y Vinil con retazos reciclables**:
    - **Filamento 3D**: captura en **gramos (g)** o **kilos (kg)**, selector de tipo de carrete (**1 kg · ½ kg · ¼ kg · Parcial**), material, color con muestra visual y cálculo bidireccional entre **precio por kilo ($/kg)**, costo del carrete y **costo exacto por gramo ($/g)** conectado directo al Cotizador.
    - **Vinil / Rollo**: captura en **centímetros (cm)** o **metros (m)**, color con muestra visual, ancho del rollo, **precio por metro ($/m)** con cálculo automático por cm y cm², y gestor de **♻️ Retazos reciclables (ancho × alto cm)** seleccionables directo en el Cotizador (con opción de cobrar costo proporcional o `$0` por retazo reciclado y descontar el retazo usado al confirmar venta).

## v3.6 — Estándar de moneda + divisas independientes, distintivos elegibles por producto y ajuste responsivo Tablet/Celular
- **Archivo de respaldo:** `versiones/v3.6-monedas-distintivos-responsivo.html`
- **Cambios:**
  - **Estándar de moneda (base MXN) + múltiples divisas independientes**:
    - En **Configuración → Tarifas → Moneda estándar y divisas** defines tu moneda estándar del panel administrativo, la moneda predeterminada del catálogo público (independiente), las divisas activas (`MXN`, `USD`, `EUR`, `CAD`, `GTQ`, `COP`, `PEN`, `ARS`) y sus tipos de cambio editables sin internet.
    - Selector rápido de moneda en la barra superior del panel (`admin`) y otro **100% independiente** en la barra del **Catálogo Público** para que tus clientes cambien a `MXN / USD / EUR / ...` sin afectar la moneda de tu administración.
  - **Distintivos elegibles por producto en Catálogo**:
    - Al crear o editar cualquier producto ahora eliges con píldoras qué distintivos mostrará: **★ Más pedido**, **🔥 Promoción**, **% Descuento**, **⚡ Entrega rápida**, **✨ Nuevo** y **⏳ Limitado**, más un campo opcional de **Precio anterior / tachado** que calcula automáticamente el `% de ahorro` y lo muestra en las tarjetas, detalle y filtro rápido **🔥 Promociones** del Catálogo Público.
  - **Pulido responsivo para Laptop, Tablet y Celular**:
    - Ajustes dedicados para tablet (`≤1024px`) y celular (`≤660px`): barra superior adaptable sin recortes, tablas con desplazamiento táctil horizontal, drawers a ancho completo en celular y barra del comparador acomodada limpiamente.

## v3.7 — Modo App Móvil Completo (Barra inferior táctil, Tablas en tarjetas y Tienda móvil)
- **Archivo de respaldo:** `versiones/v3.7-modo-app-movil.html`
- **Cambios:**
  - **Barra inferior flotante estilo app nativa (`≤720px`)**: dock translúcido al alcance del pulgar con **Inicio · Cotizar · Taller (con badge) · Catálogo · Más**, con soporte de zona segura (`safe-area-inset-bottom`) y ocultado automático en Catálogo Público o al abrir drawers.
  - **Encabezados compactos en 1 sola línea**: tanto en Admin como en Catálogo Público el header móvil se mantiene en una fila limpia de `54px` sin saltos de línea ni botones amontonados.
  - **Corrección de cascada móvil y Dashboard 2×2**: corregida la regla de tablet que sobrescribía celular; KPIs en mosaico limpio `2×2`, tira Radar deslizable horizontalmente y Meta orbital centrada.
  - **Cero scroll horizontal en tablas**: **Inventario**, **Clientes** e **Historial de cotizaciones** se transforman automáticamente en tarjetas apiladas con etiquetas y botones táctiles en celular.
  - **Experiencia táctil en todos los módulos**:
    - Sin zoom accidental en iPhone al tocar inputs (`16px`).
    - **Catálogo Público** en cuadrícula móvil de 2 columnas con chips de categoría deslizables.
    - **Producción (Kanban)** con swipe magnético columna por columna (`scroll-snap`).
    - Pestañas de íconos deslizables en Configuración, Catálogo, Gastos y Producción, y cuadrícula `2×2` de máquinas en Cotizador Paso 1.

## v3.8 — Pack Profesional (PWA Instalable, PIN de Seguridad y Tickets Pro con Logo, CLABE y QR)
- **Archivo de respaldo:** `versiones/v3.8-pack-pro-pwa-pin-tickets.html`
- **Cambios:**
  - **PWA Instalable (App real sin barra del navegador + modo offline)**:
    - Agregados `manifest.json`, `sw.js` (estrategia Network-First con caché offline), `icon.svg`, `icon-192.png` e `icon-512.png`, más color dinámico de barra de estado (`theme-color`) sincronizado con tu tema visual y botón **Instalar app** cuando el navegador lo ofrece.
  - **Seguridad con PIN y Catálogo Público protegido (`?catalogo=1`)**:
    - Al abrir el enlace público `?catalogo=1`, el botón **Admin** se oculta automáticamente a tus clientes (editable en *Configuración → Negocio*).
    - **PIN de 4 dígitos** opcional con teclado táctil estilo iOS para bloquear el panel administrativo (con gesto secreto de **3 toques en tu foto de perfil** o `Ctrl + Shift + A` para entrar desde el catálogo cuando tú lo necesites).
  - **Tickets JPEG y PDF de estudio profesional**:
    - Ahora incluyen tu **foto de perfil / logotipo real**, tu **Instagram/TikTok**, un bloque opcional con tus **datos bancarios (Banco, Titular y CLABE)** para recibir anticipos, y un **código QR 100% offline** que lleva directo a tu Catálogo Público.
    - Todos los importes respetan tu moneda activa y mantienen la aclaración de nota comercial sin valor fiscal (sin la palabra "factura").

## v3.9 — Cuentas por Cobrar + Abonos, Galería Multi-foto + Combos y Etiquetas QR de Paquete
- **Archivo de respaldo:** `versiones/v3.9-cobros-combos-galeria-etiquetas.html`
- **Cambios:**
  - **Cuentas por cobrar y abonos parciales (`Producción → Cobros`)**:
    - Nueva pestaña **Cobros** con KPIs abiertos (*Total por cobrar · Pedidos con saldo · Abonos registrados*), filtros (`Con saldo` · `Liquidados` · `Todos`) y aviso directo en el Radar del Dashboard.
    - Registra **abonos parciales** (monto, método y nota) con historial visual en chips, botón **Liquidar ✓** en 1 clic y botón **WA Cobro** que envía un recordatorio amable por WhatsApp con el saldo exacto y tus datos de transferencia (**Banco / Titular / CLABE**).
  - **Galería de hasta 4 fotos por producto + Combos / Paquetes**:
    - Al editar o crear un producto ahora puedes subir **hasta 4 fotos**, elegir cuál es la **★ Portada** y eliminar cualquiera; en el Catálogo Público los clientes deslizan la galería con el dedo (swipe táctil) o flechas/puntos.
    - Nueva pestaña **Combos** en *Catálogo* para armar paquetes con varios productos, cálculo automático de **precio regular vs. precio combo** y ahorro visible (`Ahorras $... (−XX%)`), publicados en su propia sección del Catálogo Público con botones **+ Pedido** y **Pedir**.
  - **Etiquetas imprimibles de entrega / agradecimiento con QR**:
    - Botón **Etiqueta** en cada pedido de Producción (Tablero, Entregados y Drawer) con 2 formatos listos para imprimir o guardar PDF: **Tarjeta de agradecimiento (10×15 cm)** y **Etiqueta adhesiva compacta (10×7 cm)** con tu logo, nombre del cliente, folio, mensaje editable, estado de pago y **código QR** a tu catálogo.

## v4.0 — Rediseño de Claridad y Flujo Total (Sin perder ninguna función)
- **Archivo de respaldo:** `versiones/v4.0-claridad-y-flujo-total.html`
- **Cambios:**
  - **Barra lateral inteligente (Rail fijo en laptop)**: siempre visible como columna delgada de íconos (`68px`) para nunca desorientarte, y se expande suavemente con nombres y contadores al pasar el cursor (en celular sigue usando el dock inferior limpio).
  - **Menú contextual flotante `···` (adiós botones amontonados)**:
    - Las tarjetas de **Producción (Kanban)** pasaron de 7 botones apretados a solo **Cronómetro + 1 acción principal (`Avanzar →` / `Entregar ✓`) + `···`** (donde viven *Editar, WhatsApp, Registrar abono, Orden PDF, Etiqueta QR, Regresar etapa y Eliminar*).
    - **Historial de cotizaciones**, **Inventario** y **Clientes** también usan 1 acción principal + menú `···`.
  - **Unificación total al estilo Editorial Limpio**: **Inventario** y **Clientes** ahora comparten exactamente el mismo lenguaje visual que el resto de la app (cabecera centrada, 3 KPIs abiertos, filtros limpios y filas editoriales clicables sin tablas pesadas) y se limpió la barra superior global para dejar 1 solo botón principal por pantalla.
  - **Configuración serena en acordeones colapsables**: solo permanece abierto lo esencial (*Temas y Fondos*, *Tarifas y Mayoreo*, *Perfil básico*) y las opciones secundarias (*Partículas, Festividades MX, Escaparate y frases, Pódium, Monedas, CLABE/QR, PIN y PWA*) quedan plegadas en secciones suaves desplegables.
  - **Agrupación visual sutil**: los bloques del Cotizador y los acordeones usan superficies translúcidas suaves sin bordes para distinguir al instante dónde empieza y termina cada sección.

## v4.1 — Sin Producción (Cobros integrados en Cotizador), Temas Duales Claro/Oscuro y Dashboard Móvil Ultra-Claro
- **Archivo de respaldo:** `versiones/v4.1-sin-produccion-temas-duales-dash-movil.html`
- **Cambios:**
  - **Módulo de Producción retirado del menú**: se simplificó la app eliminando el tablero diario de taller; en su lugar, **Cobros (abonos parciales + WA con CLABE)** y **Etiquetas QR de paquete** viven directamente dentro de **Cotizador → Cobros** y el menú `···` de **Cotizador → Historial**. La barra inferior móvil queda en **Inicio · Cotizar · Gastos · Catálogo · Más**, y el 3.er KPI del Dashboard muestra **Por cobrar**.
  - **Sistema de Apariencia limpio en 3 pasos (Modo Claro/Oscuro para TODOS los temas)**:
    - **1. Modo visual** independiente (`☀ Modo Claro` / `☾ Modo Oscuro`, sincronizado con el botón superior `☾ / ☀` sin cambiar tu paleta).
    - **2. Paleta de color**: 8 paletas curadas (*Esmeralda, Grafito, Índigo, Océano, Atardecer, Amatista, Frambuesa, Ámbar*) + *Personalizado*, todas calibradas con alto contraste tanto en modo claro como en modo oscuro.
    - **3. Fondo atmosférico**: simplificado a los 6 estilos más limpios (*Mesh Glow, Blur Orbs, Aurora, Nebula, Spotlight, Limpio*).
  - **Dashboard Móvil rediseñado desde cero (`≤720px`)**: reemplaza las gráficas densas en pantalla chica por una vista instantánea estilo app financiera: tarjeta principal **Ventas de este mes + barra de meta editable + Ganancia neta y Gastos**, 2 botones grandes (**+ Nueva cotización** / **+ Registrar gasto**), tira deslizable de **Pendientes** (solo si existen), 3 mosaicos tocables (**Por cobrar · En stock · Ventas totales**) y acordeón de **Top 3 Clientes**.
  - Corrección menor: al cambiar de moneda desde la barra superior estando en Dashboard, ahora refresca las cifras al instante (`startDash()`).

## v4.2 — Cotizador Fluido en 1 Pantalla + Bloques Técnicos Plegables y Barra de Precio en Vivo
- **Archivo de respaldo:** `versiones/v4.2-cotizador-fluido-1-pantalla.html`
- **Cambios:**
  - **Cotización en 5 segundos en 1 sola pantalla**: al elegir máquina y producto se despliega de inmediato la tarjeta esencial con **solo 3 datos**: *Trabajo/producto*, *Cantidad* (con botones táctiles `− / +`) y *Margen de ganancia %* con **barra deslizable en vivo** mostrando al instante *Precio unitario · Costo real · Tu ganancia*.
  - **Detalles técnicos plegados con costo resumido**: los parámetros de *Material e insumo* (inventario, filamento 3D, vinil/retazos, EPSON, DTF o espejo), *Máquina, desgaste, mano de obra y luz*, y *Cliente, anticipo y proveedor/gasolina* viven en 3 acordeones limpios que ya muestran su costo total en vivo (y se abren solos únicamente cuando eliges 3D, Vinil, Espejo o trabajo personalizado).
  - **Barra flotante de Total en vivo + Ticket directo**: barra fija en la parte inferior con el **Total y Ganancia en vivo** y botones directos a **Ticket ↓** y **WhatsApp**, más el bloque final del Ticket con *Confirmar venta, WhatsApp, JPEG, PDF, Copiar y Borrador* y el desglose interno de costos colapsable.

## v4.3 — Selector Visual Bento del Cotizador + Costos Base Fijos en Configuración
- **Archivo de respaldo:** `versiones/v4.3-selector-bento-costos-base.html`
- **Cambios:**
  - **Rediseño completo del inicio del Cotizador (Selector Visual Bento)**:
    - Se reemplazaron las tarjetas grandes de máquinas + listas desplegables por un lanzador directo con **buscador instantáneo** (`Buscar producto, máquina o servicio...`), **píldoras horizontales por máquina** arrancando en **`Todo`** (para ver todo tu catálogo cotizable en un solo toque) y **tarjetas visuales tipo Bento** (3 columnas en escritorio / 2 columnas en celular) con foto real o ícono limpio de máquina, precio de referencia, stock y acceso directo a **Renta de Espejo** y **`+ Trabajo libre / personalizado`**.
    - Al tocar cualquier producto o servicio entras directo al cotizador con todos los costos precargados y sub-píldoras automáticas de *EPSON / Vinil de corte / DTF* al filtrar por tu máquina de vinil.
  - **Nueva pestaña `Configuración → Costos base`**:
    - Todos los costos fijos y valores habituales del taller ahora se configuran una sola vez aparte: *Margen habitual, Anticipo habitual, Tiempo de máquina y mano de obra base, Consumibles láser, Paquete/hojas/tinta EPSON, Rollo/largo/transfer de Vinil, Precio por kilo/merma/extras de Impresión 3D, y Tarifas fijas de Espejo (base, vinil frase, LED) y traslado a proveedor DTF*.
    - El Cotizador carga estos valores en automático y deja visibles solo los campos variables del pedido (piezas, gramos, cm, hojas o días), plegando cualquier ajuste puntual dentro de bloques discretos *"Ajustar costos fijos solo en esta cotización"* con enlace directo `Costos fijos ⚙`.

## v4.4 — Cotizador estilo Estaciones de Taller (SendCutSend / Xometry) + Split-Screen en vivo
- **Archivo de respaldo:** `versiones/v4.4-estaciones-taller.html`
- **Cambios:**
  - **Portada por Estaciones de Taller**: al abrir el Cotizador ves tus máquinas y Servicios como estaciones independientes en cuadrícula limpia (2 columnas en escritorio / 1 columna en celular), cada una con su especialidad, vista previa de productos asignados (o gramos de filamento en stock), tarifa técnica (`$/min · kW · $/h desgaste`) y botón **`Abrir estación →`**.
  - **Calculadora a la medida dentro de cada estación**:
    - Cabecera de estación con botón **`← Estaciones`**, ícono, datos técnicos, acceso rápido **`Costos fijos ⚙`** y **píldoras horizontales para cambiar entre los productos de esa máquina en 1 clic** (más `+ Trabajo libre` y `+ Nuevo en catálogo`, y sub-modos *EPSON / Vinil de corte / DTF* dentro de tu estación de vinil).
  - **Split-Screen con Ticket fijo en vivo (escritorio) + barra flotante (móvil)**:
    - En laptop/escritorio, los controles van a la izquierda y el **Ticket + Total + Ganancia + Botones de WhatsApp/JPEG/PDF/Confirmar** permanecen fijos a la derecha mientras cotizas, sin necesidad de bajar hasta el fondo.
    - En tablet/celular se apila limpiamente en 1 columna manteniendo la barra flotante de Total en vivo en la parte inferior.

## v4.5 — Configuración Unificada por Estaciones (4 pestañas) + Asistente Guiado de 5 Pasos y Mini-Asistentes
- **Archivo de respaldo:** `versiones/v4.5-configuracion-estaciones-asistentes.html`
- **Cambios:**
  - **Configuración simplificada de 6 a 4 pestañas sin duplicados**: se unificaron *Máquinas*, *Tarifas* y *Costos base* en una sola pestaña **`Taller y Costos`** (junto a **`Negocio`**, **`Apariencia`** y **`Respaldo`**) y se eliminaron los campos repetidos de `$/min` en Tarifas.
  - **Configuración por Estaciones (espejo del Cotizador)**:
    - **Costos generales del taller**: Mano de obra (`$/h`), Luz CFE (`$/kWh`), Gasolina y rendimiento (con indicador automático `$/km`), Margen habitual, Anticipo habitual y Vigencia.
    - **Cada Estación de máquina reúne TODO lo suyo en un solo lugar**: tarifa, consumo, desgaste + sus materiales fijos (consumibles láser en Atomstack; EPSON + Vinil + DTF con costo real por hoja/cm en Cricut; `$/kg` + merma + costo por gramo en Bambu Lab) y **Estación Servicios (Espejo)** abajo con sus asistentes.
    - **Reglas menudeo / mayoreo** y **Moneda estándar / divisas** plegadas limpiamente al final de *Taller y Costos*.
  - **✨ Asistente Guiado de Costos del Taller (5 pasos)**:
    - Recalibra todo tu taller con preguntas claras en 5 pasos: *(1) Meta mensual → Mano de obra `$/h` y margen/anticipo, (2) Recibo CFE y gasolina → `$/kWh` y `$/km`, (3) Costo y vida útil de tus máquinas → Desgaste `$/h` y `$/min`, (4) Materiales base EPSON/Vinil/3D, (5) Servicios Espejo/DTF + Resumen final listo para aplicar*.
  - **Nuevos Mini-Asistentes integrados**: **Asistente de Mano de obra** (meta mensual + presets *Emprendedor / Profesional / Especializado*) y **Asistente de Recibo CFE** (recibo ÷ kWh + tarifas promedio CFE México), más conexión directa de los asistentes de **Desgaste**, **Consumibles**, **Vinil**, **Luz LED** y **Mano de obra frase** desde cada estación.

## v4.6 — Bordes Sutiles con Blur Global, Flujo Estaciones → Productos → Compositor con Color en Stock y Foco Atenuado
- **Archivo de respaldo:** `versiones/v4.6-blur-estaciones-productos-color-foco.html`
- **Cambios:**
  - **Estética Glass Minimalista en toda la app**: todas las tarjetas, acordeones, estaciones, tickets, paneles, cajones y modales ahora lucen **bordes ultrafinos translúcidos (`1px`), desenfoque suave (`backdrop-filter: blur`) y brillo superior sutil**, calibrados tanto para Modo Claro como para Modo Oscuro.
  - **Cotizador — Paso 1 (Estaciones ultra limpias)**: se retiraron la descripción y los chips de productos de la portada; cada estación muestra únicamente **ícono, especialidad (ej. *Grabado láser*), nombre de la máquina, contador de productos disponibles, resumen técnico y `Abrir estación →`**.
  - **Cotizador — Paso 2 (Productos con el mismo estilo visual de Estaciones)**: al entrar a una estación se despliegan sus productos disponibles en tarjetas idénticas al estilo de Estaciones (foto real o ícono, categoría, nombre, stock/días, precio y `Cotizar →`, más `+ Trabajo libre` y sub-modos EPSON/Vinil/DTF en Cricut).
  - **Cotizador — Paso 3 (Compositor con Color del Inventario, Acordeón Plegable y Foco Atenuado)**:
    - El bloque principal (*Producto predeterminado, Cantidad `− / +`, Color disponible según tu inventario con círculo de color y stock real, y Margen %*) ahora es **expandible / minimizable** igual que los demás acordeones y sincroniza el inventario al tocar un color.
    - **Efecto de Foco Activo**: al trabajar dentro de cualquier acordeón del Cotizador, los demás se atenúan suavemente (`opacity` reducida) para destacar exactamente la sección en la que estás trabajando, manteniendo siempre el Ticket en vivo nítido a la derecha.

## v4.7 — Blur Real en Toda la App, Cotizador Ultralimpio, Colores en Círculo, Temas Personalizados Reparados y Tickets Sin Marcas ni Firmas
- **Archivo de respaldo:** `versiones/v4.7-blur-global-cotizador-limpio-tickets-formales.html`
- **Cambios:**
  - **Efecto Blur real y visible en todos los cuadros de la app**: todas las tarjetas, paneles, acordeones, estaciones, tickets, cajones y modales usan ahora fondo translúcido (`46–48%`) con desenfoque fuerte (`backdrop-filter: blur(26px) saturate(165%)`) para que el fondo se vea borroso detrás de cada cuadro.
  - **Cotizador — Paso 1 limpio con icono Reiniciar siempre visible**: se retiraron las pestañas superiores (*Nueva cotización · Historial · Cobros · + Máquina*) y queda únicamente el botón circular **`↻` Reiniciar** siempre visible arriba a la derecha (Historial y Cobros siguen accesibles desde enlaces discretos al pie y desde Dashboard).
  - **Cotizador — Paso 2 con tinte de color por máquina y sin precio**: al entrar a una máquina, su cabecera toma un tinte glass distintivo según la estación (*Ámbar* láser, *Violeta* vinil, *Cian* 3D, *Rosa* servicios) y las tarjetas de producto ya no muestran precio.
  - **Cotizador — Paso 3 minimalista y colores en círculos puros**:
    - Se quitaron el título y el resumen de la primera sección (`#accQEss`), dejando solo el control plegable.
    - Selector **`COLOR DISPONIBLE`** únicamente con círculos de color (sin texto ni cantidad).
    - Acordeones simplificados: **Material e insumo** (sin cambios), **Uso de máquina**, y **Cliente / Anticipo**.
  - **Total al cliente y Tickets profesionales (sin marcas ni firmas)**:
    - Botones renombrados a **`Ticket Digital`** (JPEG) y **`Cotización Formal`** (PDF), eliminando *Copiar mensaje* y *Guardar borrador*.
    - Tanto el Ticket Digital como la Cotización Formal muestran solo la técnica genérica (*Grabado láser, Corte en vinil (plotter), Impresión y corte de stickers, Impresión DTF, Impresión 3D, Renta de espejo personalizado*), nunca nombres ni marcas de tus máquinas.
    - La **Cotización Formal (PDF)** ya no incluye líneas de firma; muestra únicamente la vigencia exacta hasta la fecha correspondiente.
  - **Temas Personalizados reparados**: ahora aplican `--a`, `--ar`, `--a2`, `--as` y fondo oscuro armónico en `<html>` y `<body>` sin ser sobreescritos por Aurora, funcionando en `oninput` y `onchange` (iOS/Android/Desktop) más 6 combinaciones rápidas en 1 clic.

## v4.8 — "Emprendimiento", Configuración 100% en Acordeones con Combinación Festividades, Cotizador Armónico y Tickets Sin Técnica
- **Archivo de respaldo:** `versiones/v4.8-emprendimiento-apariencia-acordeones-tickets-limpios.html`
- **Cambios:**
  - **Tickets y lenguaje limpio (sin "técnica" y con "emprendimiento")**:
    - Se eliminó por completo la mención y columna de **"Técnica"** tanto del **Ticket Digital (JPEG)** como de la **Cotización Formal (PDF)**.
    - Se reemplazó la palabra **"taller"** por **"emprendimiento"** en tickets, etiquetas QR, configuración, asistentes y textos visibles.
  - **Configuración — 100% bloques desplegables con foco atenuado (igual que Cotizador)**:
    - **Apariencia**: se eliminó la cuadrícula de paletas fijas; ahora solo muestra **Color principal**, **Color secundario**, **Combinaciones rápidas** y la nueva sección **`Combinación festividades`** (*Navidad, Día de Muertos, Halloween, San Valentín, Fiestas Patrias, Primavera* — aplica colores y partículas festivas en 1 clic). Renombrados: **`Catálogo público`** y **`Top cliente`**.
    - **Negocio**: se retiró *Instalar como App*, y todos los bloques son acordeones desplegables: **Perfil del emprendimiento y contacto**, **`Envío cotización`** y **`Seguridad / Acceso`**.
    - **Emprendimiento** y **Respaldo**: todas las secciones convertidas en acordeones desplegables con el mismo blur y foco atenuado.
  - **Cotizador — Título `Inventario / Margen` y color de cabecera armónico**:
    - El primer acordeón del Paso 3 ahora se titula **`Inventario / Margen`**.
    - La cabecera superior de la máquina en Paso 2 y Paso 3 ahora se tiñe suavemente con tu propia paleta de colores activa (`--a` y `--a2`) en lugar de colores fijos desconectados.

## v4.9 — Transiciones Sutiles de Pantalla y Ventana Modal de Resumen Completo en Cotizador
- **Archivo de respaldo:** `versiones/v4.9-transiciones-sutiles-ventana-resumen.html`
- **Cambios:**
  - **Animaciones de transición sutiles en toda la app**:
    - Cambio de pantalla principal (`Inicio, Cotizador, Inventario, Gastos, Clientes, Catálogo, Configuración`): deslizamiento vertical suave + ligero desenfoque que se aclara (`pageIn`, `0.36s`).
    - Cambio entre pestañas internas (*Configuración, Gastos, Catálogo, Historial/Cobros*) y apertura de acordeones: transición suave (`panelIn` y `accReveal`).
    - Pasos del Cotizador (*Estaciones ↔ Productos ↔ Cotizar*): **deslizamiento direccional** (avanza de derecha a izquierda y retrocede de izquierda a derecha).
  - **Ventana emergente de Resumen completo (`#qSummaryModal`)**:
    - Al final de **Cliente / Anticipo** se agregó el botón **`Ir a resumen →`** (y en la barra flotante de Total en vivo **`Ver resumen →`**) que abre una ventana flotante con efecto blur glass mostrando el **Resumen completo** (*Total sugerido, Precio unitario, Anticipo, Saldo, Confirmar venta, Enviar por WhatsApp, Ticket Digital, Cotización Formal y desglose interno de costos*) con botón **`← Seguir editando`**.

## v5.0 — Todo en Mayúsculas (Admin), Motor de Autocontraste, Glass Blur Opcional, Bordes Uniformes y Estilos Oscuros Elegantes
- **Archivo de respaldo:** `versiones/v5.0-mayusculas-autocontraste-glass-opcional-oscuros-elegantes.html`
- **Cambios:**
  - **Tipografía unificada 100% en MAYÚSCULAS en la app Admin** (con espaciado editorial limpio y sin alterar lo que escribes en inputs/URLs ni la estructura del **Catálogo Público**, que solo hereda tus colores, modo y animaciones).
  - **Motor de Autocontraste WCAG (`--a-ink`, `--a-fg`, `--a-btn-bd`)**: calcula la luminancia de tu color principal y secundario tanto en Modo Claro como en Modo Oscuro. Incluso si eliges **Negro principal + Blanco secundario** (o viceversa), todos los textos, íconos, botones, bordes y gráficas del Dashboard permanecen 100% legibles.
  - **Efecto Glass Blur opcional**: en `Configuración → Apariencia → Modo visual y Glass` ahora puedes alternar entre **`✨ Glass Blur`** (vidrio translúcido borroso) y **`◻ Sólido Mate`** (limpio y opaco).
  - **6 Estilos Oscuros Elegantes (`Elegante oscuro`)**: *Obsidiana, Champaña, Esmeralda Noche, Cobalto, Vino Oscuro y Pizarra* listos en 1 clic dentro de *Colores de tu marca*.
  - **Bordes sutiles uniformes en toda la app Admin**: Dashboard (KPIs, gráficas, pódium, radar), tablas, pestañas, botones secundarios e inputs comparten el mismo borde ultrafino translúcido (`1px`) para una estética consistente en cada pantalla.

## v5.1 — Insumos por Máquina en Configuración, Inventario/Gastos por Máquina, KPIs en 1 Fila Móvil y Top Clientes Arriba
- **Archivo de respaldo:** `versiones/v5.1-insumos-por-maquina-kpis-1fila-top-clientes.html`
- **Cambios:**
  - **Cotizador más limpio**:
    - Se quitó el acceso de *Cobros* del Cotizador y el botón **`REINICIAR`** ahora aparece abajo en formato de palabra.
    - Los enlaces de navegación (`← ESTACIONES`, `← PRODUCTOS`, `← COTIZADOR`) ahora van **arriba y fuera del cuadro** en todos los pasos, dejando dentro del cuadro teñido únicamente el **nombre de la máquina + resumen `$/min · kW · $/h`**.
  - **Inventario y Gastos organizados por máquina + 3 KPIs en 1 sola fila en celular**:
    - Tira de píldoras por máquina en **Inventario** y **Gastos** (`TODAS` + cada máquina + `SERVICIOS` + `GENERAL`), con agrupación visual automática por máquina (con contador, subtotal en Gastos y botón `+ AGREGAR` directo por máquina en Inventario).
    - Los 3 KPIs de **Inventario**, **Gastos** y **Clientes** ahora se mantienen siempre en **1 sola fila horizontal** incluso en pantalla de celular.
  - **Alta de Insumos por máquina en Configuración + enlace inteligente en Inventario**:
    - En `Configuración → Emprendimiento → Estaciones de máquina` cada máquina tiene ahora su propia sección **`INSUMOS DE ESTA MÁQUINA`** para agregar o quitar insumos específicos.
    - Al dar de alta un artículo en **Inventario** y seleccionar una máquina, aparecen **únicamente los insumos configurados para esa máquina** como selector y píldoras rápidas (con detección automática de filamento 3D / vinil / piezas).
  - **Clientes con Top Clientes hasta arriba**:
    - Se colocó la tarjeta de **TOP CLIENTES** (Top 3 con medallas, monto y pedidos) hasta arriba de la pantalla de **Clientes**, seguida de los 3 KPIs en una sola fila y el directorio.

## v5.2 — Diseño One UI (Estilo Samsung Health) + Catálogo Público con Modo Admin Integrado
- **Archivo de respaldo:** `versiones/v5.2-estilo-samsung-health-catalogo-modo-admin.html`
- **Cambios:**
  - **Escritura normal restaurada** en toda la app (sin mayúsculas forzadas).
  - **Nuevo Dashboard One UI (estilo Samsung Health):**
    - Encabezado limpio con nombre, avatar interactivo y menú `⋮` con punto indicador de pendientes.
    - Cápsula superior traslúcida con iconos directos a los 7 módulos conservados: **Inicio, Cotizar, Inventario, Gastos, Clientes, Catálogo Público y Configuración**.
    - Tarjeta carrusel deslizable (3 vistas: *Radar del día*, *Catálogo Público* y *Meta mensual*) con indicadores de puntos.
    - Tarjeta Hero luminosa con gradiente adaptable y auto-contraste (ventas del mes, utilidad neta, cobros pendientes y avance de meta).
    - Rejilla **Bento 2×2** con **Pulso del negocio** (3 anillos concéntricos animados: Meta, Margen y Stock), **Cotizar** (violeta), **Gastos** (ámbar) y **Operación** (orbes gemelos para Inventario y Clientes).
    - Acordeón desplegable One UI con las gráficas interactivas completas (6M/12M, Meta del mes, Salud operativa y Pódium).
  - **Dock inferior móvil tipo Isla Flotante + botón circular `[+]`:**
    - Isla flotante redondeada para `Inicio`, `Cotizar`, `Stock` y `Gastos`, acompañada del botón circular `[+]` que despliega una hoja rápida One UI con `Clientes`, `Catálogo Público`, `Editar catálogo (Modo Admin)`, `Configuración` y acciones rápidas.
  - **Eliminación del módulo `Catálogo` separado y concentración total en `Catálogo Público` con `Modo Admin`:**
    - Se retiró la pestaña separada `Catálogo` del menú lateral y móvil; ahora todo se gestiona directamente dentro del **Catálogo Público** activando el interruptor **Modo Admin** (invisible para clientes que entren por `?catalogo=1`, desbloqueable por el dueño desde Admin o tocando 3 veces el avatar + PIN).
    - Edición en vivo sobre cada tarjeta de producto y combo (`✎ Editar`, `Ocultar/Mostrar`, `×`), visibilidad de ocultos y drawer integrado para administrar **Categorías**, **Solicitudes** y **Reseñas** sin salir del catálogo.

## v5.3 — Estilo One UI Global en todos los módulos + Solo Barra Superior (Sin barra lateral)
- **Archivo de respaldo:** `versiones/v5.3-one-ui-global-solo-barra-superior.html`
- **Cambios:**
  - **Eliminación completa de la barra lateral (`#sidebar`) y dock inferior móvil:** toda la navegación se concentra ahora exclusivamente en la **Barra Superior One UI** fija/pegajosa arriba, aprovechando el 100% del ancho de pantalla en celular, tablet y laptop.
  - **Barra Superior One UI persistente en todos los módulos:**
    - Encabezado limpio con `Nothink AI`, indicador del módulo activo, selector de moneda, cambio de modo oscuro/claro, foto de perfil circular y menú `⋮` (acciones rápidas, Modo Admin del catálogo, Instalar app y Bloquear PIN).
    - Cápsula traslúcida con acceso directo a los 7 módulos: **Inicio, Cotizar, Inventario, Gastos, Clientes, Catálogo Público y Configuración**.
  - **Estilo One UI unificado en todos los módulos (Inicio, Cotizar, Inventario, Gastos, Clientes y Configuración):**
    - Aura atmosférica superior global adaptable a la paleta del usuario.
    - Encabezados compactos con píldora de categoría, tarjetas KPI/estaciones/listas `.prow`, barras de filtros, acordeones, drawers y modales con esquinas generosas (`22px–28px`), bordes sutiles `1px` y botones cápsula (`999px`).
    - Sub-pestañas internas de **Gastos** y **Configuración** estilizadas como cápsulas One UI.
    - Corrección del atajo `Ajustes escaparate` dentro de Catálogo Público Modo Admin para abrir directo la sección `Negocio`.

## v5.4 — Cabecera limpia, Barra inferior One UI, Dashboard vacío y Admin discreto con PIN en Catálogo
- **Archivo de respaldo:** `versiones/v5.4-barra-inferior-cabecera-limpia-dash-vacio-admin-pie.html`
- **Cambios:**
  - **Cabecera superior despejada sin texto amontonado:** solo `Nothink AI` + nombre de pestaña a la izquierda, y únicamente foto de perfil circular + botón `⋮` a la derecha (moneda y cambio de modo oscuro/claro movidos dentro de la hoja rápida `⋮`).
  - **Barra cápsula One UI movida al borde inferior:** fija y flotante abajo en todos los módulos Admin, dejando todo el encabezado libre y respirable.
  - **Dashboard temporalmente vacío:** lienzo despejado en `Inicio` mientras se define el diseño One UI definitivo para todas las pestañas.
  - **Catálogo Público 100% limpio para clientes:** sin botón `Admin` arriba ni barra de Modo Admin visible al entrar; el acceso queda hasta el mero final del pie en letras pequeñas y discretas (`Admin`), protegido con el modal de **PIN** de 4 dígitos.

## v5.5 — One UI Midnight Studio + Islas Agrupadas (Galaxy) + Dock de 5 Iconos
- **Archivo de respaldo:** `versiones/v5.5-one-ui-midnight-studio-islas-agrupadas-5-iconos.html`
- **Cambios:**
  - **Nuevo tema predeterminado `Midnight Studio` (One UI 7 / Samsung Health):**
    - Modo oscuro en grafito profundo (`#0b0d10`), tarjetas carbón/glass (`#15181e`), acento azul eléctrico/cobalto (`#3b82f6` → `#60a5fa`) y semánticos limpios (menta, ámbar, coral).
    - Modo claro en porcelana gris perla (`#f2f4f8`) + tarjetas blancas puras + cobalto (`#2563eb`).
    - Botón rápido `Midnight Studio` disponible dentro de **Configuración → Apariencia → Elegante oscuro** (respetando todos los temas y colores personalizados).
  - **Barra inferior limpia de 5 iconos + 3 accesos circulares arriba:**
    - Dock inferior flotante con los 5 módulos principales con icono y etiqueta visible sin encimarse: **Inicio, Cotizar, Stock, Gastos y Clientes**.
    - Arriba a la derecha: botón circular de **Catálogo Público** (con contador de productos), foto de perfil circular para **Configuración** (con anillo activo) y botón `⋮` para **Acciones rápidas**.
  - **Islas Agrupadas One UI (estilo Ajustes de Galaxy) en todos los módulos:**
    - **KPIs unificados** en 1 sola tarjeta cápsula dividida en 3 columnas con separadores finos en **Inventario, Gastos y Clientes**.
    - **Inventario:** insumos agrupados por máquina en islas `.oui-grp` con divisores sutiles y **barra medidora de stock tipo batería One UI**.
    - **Gastos:** tarjeta de presupuesto elevada a **Hero Card One UI**, filtros en isla y movimientos agrupados por máquina en islas `.oui-grp`.
    - **Clientes:** Top 3 compacto en 3 columnas horizontales (incluso en celular) + directorio completo en isla agrupada `.oui-grp`.
    - **Cotizar:** estaciones en Bento 2×2 limpias adaptadas a celular y escritorio.
    - **Configuración:** acordeones agrupados en islas continuas con iconos circulares de color suave estilo **Ajustes de Galaxy**.
  - **Inicio (Dashboard)** se mantiene limpio/vacío por el momento, y **Catálogo Público** conserva el acceso `Admin` discreto al final con PIN.

## v5.6 — Cotizador: Barra inferior One UI de avance + Regresar a Inicio + Tarjetas de máquinas uniformes en móvil
- **Archivo de respaldo:** `versiones/v5.6-cotizador-barra-avance-tarjetas-uniformes.html`
- **Cambios:**
  - **Barra inferior dedicada de avance dentro del Cotizador (`#qStepDock`):**
    - Al entrar al **Cotizador**, la barra general de 5 módulos (`#oneuiBottomDock`) y la barra vieja de precio (`#qStickyBar`) desaparecen automáticamente, quedando **una sola barra flotante One UI abajo**.
    - Incluye botón circular **`⌂ Inicio`** a la izquierda para volver al Inicio en cualquier momento.
    - En los pasos **1 (Máquina)** y **2 (Producto)** muestra los 3 pasos interactivos de avance (`1 Máquina`, `2 Producto`, `3 Cotizar`) con marcas `✓` conforme avanzas.
    - En el paso **3 (Cotizar)** se transforma suavemente mostrando los pasos compactos tocables (`✓ ✓ 3`), el **Total en vivo** actualizado al instante y el botón directo **`Resumen →`**.
  - **Corrección completa de tarjetas de máquinas y productos en celular (`.st-grid` / `.st-card`):**
    - Reorganización vertical limpia dentro de cada tarjeta en móvil (icono arriba izquierda, contador fijo en esquina superior derecha, título en 2 líneas uniformes y especificaciones en 1 línea con recorte limpio), eliminando cualquier desborde horizontal e igualando el ancho y altura de todos los cuadros.

## v5.7 — Cotizador One UI Pastel, Productos con Foto, Paso 3 Minimizado y Burbuja de Resumen Centrada
- **Archivo de respaldo:** `versiones/v5.7-cotizador-pastel-fotos-paso3-minimizado-burbuja-centrada.html`
- **Cambios:**
  - **Paso 1 (Máquinas en tonos pastel One UI):**
    - **Atomstack:** azul cielo pastel (`#cde8ff` → `#ebf6ff`).
    - **Cricut:** verde pastel (`#cbf2de` → `#ebfcf3`).
    - **Bambu Lab:** blanco hueso (`#f4efe2` → `#fcfaf4`).
    - **Servicios:** amarillo pastel (`#feeea8` → `#fff9db`).
    - Máquinas extra adicionales en lavanda pastel suave, todas con contraste alto y esquinas suaves One UI.
  - **Paso 2 (Productos con imagen, sin iconos y pregunta superior):**
    - Encabezado con pregunta **`¿Qué producto vas a cotizar?`** + píldora de la máquina seleccionada.
    - Se eliminaron los iconos genéricos de las tarjetas de productos; ahora cada producto muestra su **foto arriba**, **botón rápido `+ Foto` / `Foto`** para subir o cambiar la imagen directo desde el cotizador, título limpio y **descripción sutil**.
  - **Paso 3 (Pregunta superior, sin caja de máquina y todos los bloques minimizados):**
    - Se ocultó la caja superior de máquina (`#qPickedBar`) y se agregó la pregunta **`¿Qué detalles lleva tu cotización?`**.
    - Los 4 bloques (**Inventario / Margen**, **Material e insumo**, **Uso de máquina** y **Cliente / Anticipo**) inician todos **minimizados** dentro de una isla agrupada One UI, cada uno con título claro y descripción corta.
  - **Burbuja de resumen centrada en pantalla:** `#qSummaryModal` ahora se centra vertical y horizontalmente en celular y escritorio, con filas y botones ajustados para que ningún texto se corte ni se salga.
  - **Botones de utilidad hasta abajo:** `Reiniciar`, `Costos fijos`, `Historial`, `Cobros` y `+ Máquina` quedaron reunidos al pie de la página del Cotizador.

## v5.8 — Cotizador: Pie de texto limpio + Inventario con iconos y columnas alineadas
- **Archivo de respaldo:** `versiones/v5.8-cotizador-pie-texto-inventario-iconos-columnas.html`
- **Cambios:**
  - **Cotizador — Acciones al fondo solo en palabra:** `Reiniciar`, `Costos fijos`, `Historial`, `Cobros` y `+ Máquina` regresaron a su formato limpio de solo texto (sin recuadros ni cápsulas), bien separados hasta el final de la página debajo de las tarjetas.
  - **Inventario — Buscador y filtro de estatus solo en iconos junto al título:**
    - Al lado derecho de la palabra **Inventario** quedaron los botones circulares One UI de **Lupa** (despliega/limpia el buscador), **Filtro de estatus** (con punto verde/ámbar/rojo según estado seleccionado y selector rápido `Todos / Sano / Bajo / Crítico`) y **`+`** para nuevo insumo.
  - **Inventario por máquina ordenado en columnas alineadas:** cada isla de máquina ahora muestra encabezado y rejilla fija de 3 columnas (**Nombre | Estatus | Stock**), manteniendo alineados verticalmente el nombre, la píldora de estatus (`Sano`, `Bajo`, `Crítico`) y el stock en celular y escritorio.

## v5.9 — Inventario sin "General", Gastos limpio con iconos y pie + Clientes en columnas alineadas
- **Archivo de respaldo:** `versiones/v5.9-inventario-sin-general-gastos-limpio-clientes-columnas.html`
- **Cambios:**
  - **Inventario:** se quitó la píldora `General` de la barra de filtro por máquinas (dejando `Todas`, tus máquinas y `Servicios`).
  - **Gastos:**
    - Se eliminó la barra superior con el selector de historial y los botones de exportación; ahora **Finanzas / Gastos del emprendimiento** y su descripción aparecen directo arriba.
    - A un lado del título quedaron solo iconos circulares One UI: **Calendario/Periodo** (despliega `Este mes / Mes pasado / 3 meses / Todo`) y **`+`** para registrar gasto.
    - `Exportar CSV` y `Reporte PDF` quedaron reubicados al final de la página como enlaces de texto limpios.
  - **Clientes:**
    - Se colocaron los 3 iconos circulares One UI junto a la palabra **Clientes**: **Lupa** (buscador desplegable), **Filtro** (píldoras de segmentos/estatus + `Administrar segmentos`) y **`+`** (nuevo cliente).
    - El directorio de clientes quedó ordenado en **3 columnas alineadas** dentro de su isla One UI: **Nombre** | **Estatus** | **Compras** (total, pedidos, WA y `···`).

## v5.10 — Menú superior `⋮` simplificado y foto de perfil sin acceso directo
- **Archivo de respaldo:** `versiones/v5.10-menu-tres-puntos-limpio.html`
- **Cambios:**
  - El menú de los **3 puntos (`⋮`)** arriba a la derecha ahora contiene únicamente las 5 acciones solicitadas: **Editar catálogo**, **Copiar enlace**, **Nueva máquina**, **Nuevo insumo** y **Configuración**.
  - Se quitó el acceso directo a Configuración en la foto de perfil superior (`#shAvatar`), quedando solo como distintivo visual de marca.

## v5.11 — Avatar a la izquierda + Emprendimiento unificado (Máquinas, Servicios, Reglas y Divisa automática)
- **Archivo de respaldo:** `versiones/v5.11-avatar-izq-emprendimiento-unificado-reglas-divisa-auto.html`
- **Cambios:**
  - **Avatar `N` (o foto de perfil) a la izquierda de `Nothink AI`:** movido junto al nombre en la cabecera superior.
  - **Configuración fusionada en 3 pestañas (`Emprendimiento`, `Apariencia`, `Respaldo`):** se unificaron `Emprendimiento` y `Negocio` bajo **Emprendimiento**, y se reemplazaron las bolitas de colores por **iconos SVG relacionados** en cada bloque.
  - **Bloque 1 — `Máquinas`:** fusiona en un solo lugar **Costos compartidos** (luz CFE, mano de obra, gasolina, margen, anticipo y vigencia) + **Mis máquinas** ordenadas con botón **`+ Agregar máquina`**.
  - **Bloque 2 — `Servicios`:** muestra primero la lista de **todos los servicios disponibles** + botón **`+ Agregar servicio`**, seguido de la configuración del espejo y sus asistentes.
  - **Bloque 3 — `Reglas`:** se eliminó la opción `Ambas`, dejando solo **`Menudeo`** (bloquea y oculta por completo cualquier descuento, banner o FAQ de mayoreo en toda la app y catálogo) y **`Mayoreo`** (con tabla ordenada por **columnas**: `Nivel | Desde (pzs) | Descuento (%)`).
  - **Bloque 4 — `Divisa`:** selección independiente de moneda para tu app y para el Catálogo Público, con **detección automática en tiempo real de tipos de cambio** (sin ajustes manuales) y botón `Actualizar ahora`.

## v5.12 — Cotizador más limpio, Inputs redondeados One UI, Badge de Gastos corregido y Todas las Burbujas Centradas
- **Archivo de respaldo:** `versiones/v5.12-cotizador-limpio-inputs-oneui-burbujas-centradas.html`
- **Cambios:**
  - **Cotizador Paso 2 y Paso 3:** se quitaron las barras superiores de regreso (`← Estaciones`, `← Productos`, `+ Nuevo producto`) y la barra inferior de enlaces (`Reiniciar`, `Costos fijos`, etc.); **`+ Agregar producto` / `+ Agregar servicio`** ahora aparece como un cuadro más dentro de la rejilla de productos.
  - **Cotizador Paso 3 — `Cliente / Anticipo`:** se quitó el botón `Ir a resumen →` del bloque, se resaltó con estilo One UI + `✓` la opción seleccionada (`Recogen en domicilio` vs `Entrega y recolección`, y `Tengo en stock` vs `Comprar con proveedor`), se despliega/oculta automáticamente el bloque de traslado/km/gasolina según la elección, y el resumen del acordeón refleja el texto exacto.
  - **Inputs redondeados One UI en toda la app:** todos los cuadros editables (`input`, `select`, `textarea`) ahora tienen esquinas suaves (`16px–18px`), fondo sutil y foco luminoso One UI.
  - **Gastos (`#expStrip`):** el contador de gastos fijos pendientes quedó alineado inline a un lado del texto `Gastos fijos` (ya no se encima sobre la palabra).
  - **Todas las burbujas, modales, menús y formularios centrados:** cada ventana emergente (`.modal`, `.sh-sheet`, `.dr`) abre centrada vertical y horizontalmente con esquinas `28px` y efecto blur, igual que el Resumen del ticket.

## v5.13 — Dashboard Bento Pastel One UI + Identidad Pastel por Máquina en toda la App
- **Archivo de respaldo:** `versiones/v5.13-dashboard-bento-pastel-identidad-maquinas.html`
- **Cambios:**
  - **Nuevo Dashboard (`Inicio`) Bento Pastel One UI de 3 zonas limpias:**
    - **Zona 1 (Hero Principal en blanco hueso pastel):** Ventas del mes en grande, avance visual hacia la meta mensual (tocable para editar), utilidad neta del mes y saldo por cobrar.
    - **Zona 2 (Rejilla Bento 2×2 en los 4 tonos pastel One UI):** **Cotizar rápido** (azul cielo pastel), **Por cobrar** (amarillo pastel), **Inventario** (verde pastel) y **Gastos del mes** (blanco hueso), cada uno con acceso directo a su módulo.
    - **Zona 3 (Isla oscura Midnight Studio):** Radar de pendientes del día + acordeón compacto plegado por defecto con **Gráficas 6M/12M, Meta del mes, Salud operativa y Top 3 Clientes**.
  - **Identidad de color pastel replicada en toda la app:**
    - **Inventario y Gastos:** píldoras de filtro por máquina (y se retiró también `General` de las píldoras de Gastos) e iconos de encabezado de grupo pintados con el pastel de cada máquina (**Atomstack** azul cielo, **Cricut** verde pastel, **Bambu Lab** blanco hueso, **Servicios** amarillo pastel).
    - **Cotizador Paso 2:** la píldora superior de máquina y los placeholders sin foto de los productos adoptan suavemente el tono pastel de la estación elegida.
    - **Clientes:** tarjetas del **Top 3** en tonos pastel (amarillo crema `#1`, azul hielo `#2`, durazno `#3`).
    - **Gastos:** tarjeta de **Presupuesto de este mes** en durazno pastel suave (y coral pastel si excede el 100%).

## v5.14 — Pasteles Nocturnos Ahumados (Modo Oscuro) + Compras/Inversiones Futuras + Telemetría Animada de Máquinas
- **Archivo de respaldo:** `versiones/v5.14-pasteles-nocturnos-planes-inversion-telemetria.html`
- **Cambios:**
  - **Opción 1 aplicada — Pasteles Nocturnos Ahumados en Modo Oscuro:**
    - Al activar Modo Oscuro, todas las tarjetas pastel (Dashboard, Paso 1 y 2 del Cotizador, píldoras/grupos de Inventario y Gastos, Top 3 Clientes y Presupuesto) se adaptan automáticamente a fondos oscuros aterciopelados teñidos de cada color con bordes, iconos y acentos pastel luminosos (sin encandilar), manteniendo los pasteles claros originales en Modo Claro.
  - **Dashboard limpio y enfocado (se retiraron Gráficas 6M/12M, Meta Donut y Top Clientes de `Inicio`):**
    - Conserva únicamente la **Tarjeta Hero** y los **4 cuadros pastel Bento 2×2**.
    - **Compras e inversiones a futuro:** nueva sección interactiva (reemplaza a *Pendientes de hoy*) para anotar próximas máquinas, herramientas o compras de stock con categoría, prioridad, costo estimado, ahorro acumulado, barra de progreso y burbuja centrada `#planModal`.
    - **Telemetría animada de salud de máquinas al fondo del Dashboard:** gráfico tipo monitor de pulso animado en tiempo real que muestra **1 máquina cada 10 segundos** con transición suave, barra de progreso y puntos tocables; cambia automáticamente su color y onda según las horas de uso: **Saludable** (onda serena verde menta), **Servicio próximo** (pulso moderado ámbar) o **Crítico** (pulso alerta marcado + halo pulsante coral y botón `Registrar mantenimiento`).

## v5.15 — Contratos de Servicio Editables + Arreglo de Mis Máquinas + Orden One UI en Configuración
- **Archivo de respaldo:** `versiones/v5.15-contratos-servicios-orden-config-flechita-maquinas.html`
- **Cambios:**
  - **Arreglo visual en `Configuración → Máquinas`:** se eliminó la flechita `→` que bajaba de renglón en móvil, reemplazándola por una fila alineada sin desborde con icono pastel de la máquina y chevron `›` fijo a la derecha.
  - **Contratos de servicio editables por servicio (`Configuración → Servicios`):**
    - Cada servicio (*Renta de Espejo* y cualquier servicio extra) incluye su botón **`Contrato`** que abre una burbuja centrada para modificar **Valor de reposición (`$ MXN`)**, **Depósito en garantía (`$ MXN`)**, **Horas límite de cancelación** y las **cláusulas completas** (con variables automáticas `{{REPOSICION}}`, `{{GARANTIA}}`, `{{HORAS_CANCEL}}`).
    - En el **Resumen del Cotizador**, al cotizar cualquier servicio aparece automáticamente el botón **`📄 Contrato de servicio`** que genera el documento PDF formal e imprimible con todos los datos del cliente, servicio, montos y firmas de conformidad.
  - **Orden lógico One UI en `Configuración → Emprendimiento`:**
    1. Máquinas · 2. Servicios · 3. Reglas · 4. Perfil y contacto · 5. Envío cotización · 6. Divisa · 7. Seguridad / Acceso.

## v5.16 — Efecto seda en "AI" + Catálogo Público por 4 Secciones y Modo Admin inline
- **Archivo de respaldo:** `versiones/v5.16-efecto-seda-ai-catalogo-4-secciones-modo-admin.html`
- **Cambios:**
  - **Animación fluida en `AI` de `Nothink AI`:** se reemplazó el cambio brusco de color por un degradado continuo tipo seda (`aiSilkFlow`) sin cortes ni parpadeos.
  - **Catálogo Público limpio y sin rastro de máquinas ni "técnica":**
    - Buscador y Favoritos compactados a **iconos circulares One UI** (lupa desplegable + corazón con contador).
    - Se eliminó cualquier referencia a nombres de máquinas (*Atomstack*, *Cricut*, *Bambu Lab*) o la palabra *técnica* en búsqueda, detalle de producto y comparador.
    - **Actualizado el [fecha]** y estado de precios movidos discretamente **hasta abajo al lado de `Admin`**.
    - Aviso promocional de mayoreo retirado de la parte superior (reubicado debajo del catálogo y oculto si estás en modo `Menudeo`).
  - **Catálogo separado en 4 secciones limpias:** **1. Grabado Láser**, **2. Impresión 3D**, **3. Stickers** (incluye vinil y DTF) y **4. Servicios** (incluye tarjeta de *Renta de Espejo* + servicios extra).
  - **Modo Admin integrado con cuadros `+ Agregar` en cada sección:** al activar Modo Admin aparecen tarjetas directas `+ Agregar en Grabado Láser`, `+ Agregar en Impresión 3D`, `+ Agregar en Stickers` y `+ Agregar servicio` en su sección correspondiente, con edición en vivo invisible para clientes.


## v5.17 — Catálogo Público One UI Pastel + Edición Visual 100% en Modo Admin + Portafolio Real + Botón Flotante WhatsApp
- **Archivo de respaldo:** `versiones/v5.17-catalogo-oneui-pastel-edicion-total-portafolio-whatsapp.html`
- **Cambios:**
  - **Estética One UI + Pasteles adaptativos en Catálogo Público:**
    - Tarjetas de producto, combos, pasos, preguntas frecuentes y reseñas actualizadas a burbujas One UI (`24px` redondeo, botones píldora `999px` y efecto glass/sólido).
    - Las 4 secciones (**Grabado Láser** azul cielo, **Impresión 3D** blanco hueso, **Stickers** verde menta y **Servicios** amarillo) aplican acentos pastel en sus chips, contadores, placeholders sin foto, tarjeta de *Renta de Espejo* y cuadros `+ Agregar`, adaptándose automáticamente a **Pasteles Nocturnos Ahumados** en Modo Oscuro.
  - **Edición visual 100% dentro del Catálogo Público (sin regresar a la App Admin):**
    - Desde la barra de `Modo Admin` y los botones discretos `✎` en cada bloque ahora editas en burbujas centradas One UI: **Portada, frases animadas, subtítulo, aviso promo, visibilidad de módulos y fecha de precios** (`#pubLookModal`), **Preguntas frecuentes** (`#pubFaqModal`), **Beneficios y pedido mínimo del Top 3** (`#pubPodiumModal`) y **Tarifas + Contrato de Renta de Espejo** (`#pubMirrorModal`).
    - Todos los cambios se guardan en tiempo real y permanecen sincronizados con tu panel principal.
  - **Galería de "Trabajos realizados" (Portafolio real):**
    - Tira horizontal One UI con fotos reales de pedidos entregados (oculta para clientes si está vacía; en `Modo Admin` incluye `+ Agregar foto` con compresión automática y `×` para eliminar).
    - Al tocar cualquier foto se abre un visor centrado con el botón directo **`Quiero algo similar por WhatsApp`**.
  - **Botón flotante discreto de WhatsApp (`¿Idea personalizada?`):**
    - Píldora flotante en la esquina inferior derecha del Catálogo Público (se desplaza hacia arriba automáticamente si el comparador está activo y puede activarse/desactivarse desde `Portada y avisos`).


## v5.18 — Cotizador Pro (Atomstack, Cricut, Bambu Lab) + Monitor y Barra de Salud de Insumos + Catálogo Limpio y Carrusel Continuo
- **Archivo de respaldo:** `versiones/v5.18-cotizador-pro-salud-insumos-catalogo-carrusel.html`
- **Cambios:**
  - **Cotizador Pro para las 3 máquinas:**
    - **Atomstack (Grabado Láser):** selector **1 cara / 2 caras (×2 tiempo)** + **Diseño / vectorización (monto único por pedido)**.
    - **Cricut (EPSON, Vinil de corte y DTF):**
      - Corregido el tiempo de máquina (por hoja en EPSON y tiempo total en Vinil de corte, sin multiplicarse de más por pieza).
      - **EPSON:** calculadora automática de stickers por hoja ingresando **ancho × alto (cm)** según área útil *Print Then Cut* de Cricut, selector **Planilla (Kiss-cut) vs. Individual (Die-cut)** y **Laminado protector por hoja** (*Brillante / Mate / Holográfico / Glitter*).
      - **Vinil de corte:** calculadora por **medida del diseño (ancho × alto cm)** + **colores/capas (1–4)** que calcula el largo de rollo automáticamente, píldoras rápidas de **complejidad de depilado** (*Fácil / Medio / Detallado*) y opción de **guardar sobrante como retazo reciclable** directo al inventario al confirmar venta.
      - **DTF:** selector **Con planchado / aplicación** vs. **Solo entrega de transfer**.
    - **Bambu Lab (Impresión 3D):** tiempo estilo **Bambu Studio (`Horas + Minutos`)** eligiendo **Placa completa (total)** o **Por pieza**, modo **1 color vs. Multicolor AMS (2–4 colores)**, píldoras de **Margen de riesgo / fallo (`0% · 5% · 10% · 15%`)**, **extras rápidos de 1 toque** (`+ Argolla $6`, `+ Imán $8`, `+ Lijado/pintado $25`) y **Modelado / diseño 3D único por pedido**.
  - **Coherencia y barra de salud de insumos consumibles:**
    - En **Inventario**, cada artículo muestra su **barra de salud con `%` y capacidad real** (ej. `850 / 1000 g · 85%` en filamento, `200 / 300 cm · 67%` + retazos en vinil).
    - En el **Cotizador**, el selector de insumos filtra estrictamente los materiales de esa máquina (mostrando su `%` de salud) y despliega un **Monitor de salud en vivo (antes → después de la venta)** para dar seguimiento real a filamentos, rollos y retazos de vinil.
  - **Catálogo Público pulido:**
    - Retirada la frase predeterminada de descuentos por mayoreo.
    - Eliminado el cuadro grande de Modo Admin arriba (reemplazado por un **dock flotante discreto abajo a la izquierda** con modal centrado de herramientas).
    - Eliminada la barra de pestañas (`Todo`, `Grabado Láser`, etc.) para subir **Grabado Láser** y alinearlo directamente con los iconos de **Buscador y Favoritos**.
    - **Trabajos realizados** movido justo debajo de la portada y frase animada como un **carrusel continuo sin espacios** entre imágenes.
    - Renombrado *Combos y kits especiales* a **Combo especial**.


## v5.19 — Círculos de Color en Catálogo Público + Alta Coherente (Hojas, Vinil, Filamento) + Bambu Lab Multicolor AMS por Gramos
- **Archivo de respaldo:** `versiones/v5.19-colores-circulo-catalogo-hojas-inventario-ams-multicolor.html`
- **Cambios:**
  - **Catálogo Público con círculos de color en lugar de "Variante":**
    - Al entrar a cualquier producto del catálogo ya no aparece la palabra *Variante*; en su lugar se muestran **Colores disponibles** como círculos de color clicables (`.pub-clr-dot`) conectados automáticamente con los colores que tengas con existencia en tu inventario (además de los colores extra del producto).
    - También se actualizó el **Comparador** para mostrar mini círculos de color en lugar de texto de *Variantes*.
  - **Alta coherente por máquina en Inventario y Productos:**
    - Al dar de alta un artículo en **Inventario** o **Productos**, el orden claro es **1. Máquina → 2. Nombre → 3. Categoría**.
    - **Bambu Lab (`3D`)** fija automáticamente el formato **Filamento 3D** (color + círculo, carrete 1 kg / ½ kg / ¼ kg / parcial, gramos/kg y costo por kg/carrete).
    - **Cricut** muestra únicamente **Vinil (rollo / pliego)** (medidas, color, costo, retazos) y el nuevo formato **Hojas (paquete)** donde eliges **tamaño de hoja** (`Carta`, `A4`, `Tabloide`, `A3`, `Personalizado`), **tipo/acabado**, **color**, **precio del paquete** y **cuántas hojas trae** para calcular el costo exacto por hoja y prellenarlo automáticamente en el Cotizador EPSON.
    - **Atomstack / Servicios** incluye selector de **color + círculo** en artículos estándar para alimentar automáticamente los círculos de color del catálogo y cotizador.
  - **Bambu Lab Multicolor AMS por gramos exactos de cada color:**
    - Al activar **Multicolor AMS (2–4 colores)** en el Cotizador de Bambu Lab, puedes agregar de 2 a 4 filamentos reales de tu inventario e ingresar los **gramos exactos que te marca Bambu Studio por cada color**.
    - Calcula el costo real con el `$/kg` de cada bobina, muestra cuánto quedará en cada carrete y al **Confirmar venta** descuenta los gramos usados de **cada color** automáticamente.


## v5.20 — Proporción Perfecta Texto vs. Tarjetas en Catálogo Público + Claridad Insumo vs. Producto
- **Archivo de respaldo:** `versiones/v5.20-catalogo-texto-tarjetas-perfecto-insumo-vs-producto.html`
- **Cambios:**
  - **Proporción y aire perfecto entre texto y cuadros en Catálogo Público:**
    - Corregido el relleno interno de las tarjetas `.pp` (`16px` en laptop/tablet y `11px` en celular de 2 columnas), imagen sin doble redondeo pegada limpiamente al borde superior, títulos y descripciones nivelados a 2 líneas con separador sutil antes del precio y entrega, y todas las tarjetas de cada fila con altura uniforme.
    - Botones de **Renta de Espejo** (`+ Pedido` / `Pedir`) acomodados en fila completa limpia para no amontonarse en celular.
    - Encabezado de **Grabado Láser** perfectamente alineado con los iconos circulares de **Buscador** y **Favoritos**.
  - **Claridad entre Inventario y Catálogo:** renombrado *Nuevo artículo* a **Nuevo insumo / stock** en Inventario para distinguirlo claramente de **Nuevo producto** (Catálogo de venta).


## v5.21 — Rediseño Completo de Apariencia (One UI Studio)
- **Archivo de respaldo:** `versiones/v5.21-apariencia-oneui-studio-preview-logo-fondos-particulas-festividades.html`
- **Cambios:**
  - **Tarjeta de Vista Previa en vivo arriba de Apariencia:** muestra al instante el modo activo, superficie, fondo, festividad y botones mientras personalizas.
  - **Modo visual independiente para el Catálogo Público:** elige si tus clientes ven el catálogo `Igual que mi app`, `☀ Siempre Claro` o `☾ Siempre Oscuro`.
  - **Colores de tu marca unificados (sin duplicados):**
    - **8 Estilos Estudio** (*Midnight Studio, Obsidiana, Champaña, Esmeralda, Cobalto, Vino, Pizarra, Coral*) compatibles tanto con Modo Claro como con Modo Oscuro.
    - Botón de 1 toque **`🎨 Extraer de mi foto de perfil`** que analiza tu logotipo/avatar y arma automáticamente tu paleta principal y secundaria.
  - **6 Efectos de fondo con miniatura visual + Intensidad:** *Mesh Glow*, *Blur Orbs*, *Aurora*, *Spotlight*, *Grid sutil* y *Minimal*, con selector **Sutil / Normal / Intenso**.
  - **Partículas animadas en 1 toque + Ajuste fino plegable:** 5 modos calibrados (*Apagado, Bokeh sutil, Estrellas zen, Burbujas, Según festividad*) + acordeón **`Ajuste fino (avanzado) ▾`** cerrado por defecto.
  - **Festividades de México unificadas en un solo lugar:** 8 tarjetas visuales con temporada, switch **`Cambiar también colores de marca`** y selector de alcance **`App y Catálogo Público`** vs. **`Solo Catálogo Público`**.
  - **Sin bloques duplicados:** retirados *Catálogo público* y *Top cliente* de *Apariencia* y reemplazados por acceso directo **`Abrir y editar Catálogo →`** (y `Beneficios Top` desde *Clientes* ahora abre la burbuja centrada `#pubPodiumModal` directo).


## v5.22 — Cuadros "¿Cómo funciona tu pedido?" Perfectos + Transición Fluida Claro/Oscuro + Sin Barra Inferior Admin
- **Archivo de respaldo:** `versiones/v5.22-pasos-perfectos-transicion-fluida-sin-barra-admin.html`
- **Cambios:**
  - **Texto perfectamente acomodado en `¿Cómo funciona tu pedido?`, FAQ y Reseñas:** agregado relleno interno generoso (`22px 20px`), `min-width: 0` para cero desbordes, etiqueta píldora limpia en cada paso (`01`, `02`, `03`) y altura uniforme en los 3 cuadros.
  - **Cambio Modo Claro ↔ Modo Oscuro 100% fluido (sin parpadeo):** implementado cross-fade nativo (`View Transitions API` + `theme-snap` atómico de respaldo), eliminado el borrado prematuro de variables CSS y evitado el reinicio brusco de partículas al alternar Claro/Oscuro.
  - **Eliminada la barra inferior de Modo Admin en el Catálogo:** ahora no aparece ninguna barra ni arriba ni abajo; solo un **icono circular discreto `⚙`** en la barra superior del catálogo (visible únicamente al entrar como Admin) que abre la burbuja centrada con todas las herramientas y el switch de edición en vivo.


## v5.23 — Cero Parpadeo al Recargar/Cambiar Modo + FAQ Perfecto + Cero Barra Inferior en Editor Catálogo
- **Archivo de respaldo:** `versiones/v5.23-cero-parpadeo-faq-perfecto-solo-lapices-editor.html`
- **Cambios:**
  - **Cero parpadeo y adiós al "fondo fantasma":**
    - Agregado script instantáneo antes del primer pintado que aplica el modo y el color de fondo en `<html>` desde el milisegundo 0 al recargar la página.
    - Eliminada la transición rota de degradados en `body`, el brillo fantasma duplicado (`body:not(.pub)::before`) y `startViewTransition` sobre capas blur; ahora el cambio Claro ↔ Oscuro es atómico, limpio y con `<html>` siempre sincronizado con `<body>`.
  - **Preguntas frecuentes perfectamente alineadas:** forzados `width: 100%`, `overflow: hidden`, `text-align: left`, `overflow-wrap: break-word` y relleno uniforme (`20px` laptop / `16px` móvil) con botón circular `+` fijo a la derecha.
  - **Cero barra inferior en Modo Editor del Catálogo:** bloqueados con `display: none !important` tanto los docks inferiores como los botones flotantes mientras estás editando; ahora solo aparecen los lápices `✎` y botones `+ Agregar` en cada sección (incluyendo `✎ + Agregar combo` en *Combo especial*).
  - **Service Worker `no-cache`:** `sw.js` ahora solicita siempre la versión más reciente a GitHub Pages sin quedarse atorado en caché vieja.


## v5.24 — Auto-actualización PWA sin Caché Vieja + Versión Visible y Botón "Actualizar app"
- **Archivo de respaldo:** `versiones/v5.24-auto-actualizacion-pwa-version-visible-limpiar-cache.html`
- **Cambios:**
  - **Auto-actualización PWA limpia (`sw.js` + `index.html`):** el Service Worker ahora se registra con `updateViaCache: "none"`, recarga activos con `cache: "reload"` y siempre consulta el servidor con `cache: "no-store"`, recargando automáticamente cuando detecta una versión nueva en GitHub Pages.
  - **Versión visible + botón `↻ Actualizar app` en `Configuración → Respaldo`:** muestra la versión exacta activa (`v5.24`) y permite limpiar caché del navegador en 1 toque sin perder ninguno de tus datos locales.


## v5.25 — Tema y Festividades Unificados (Sin Conflictos) + Apariencia 100% Limpia
- **Archivo de respaldo:** `versiones/v5.25-tema-festividades-unificados-apariencia-limpia.html`
- **Cambios:**
  - **Un solo apartado `Tema y festividades`:** se fusionaron *Colores de tu marca* y *Festividades de México* bajo un selector claro de 2 modos mutuamente excluyentes (**`🎨 Mi marca`** vs. **`✨ Festividad MX`**) para que nunca se peleen ni se empalmen entre sí.
    - En **`Mi marca`**: eliges entre los 8 Estilos Estudio, colores personalizados o extraer colores de tu foto de perfil.
    - En **`Festividad MX`**: eliges Automático MX o cualquier temporada, si deseas usar los colores festivos (o conservar tu marca y cambiar solo partículas/frases) y si aplica en *App y Catálogo* o *Solo Catálogo Público*.
  - **Eliminado el bloque de Escaparate / Frases / Top de Configuración:** todo lo del escaparate ahora vive y se edita exclusivamente dentro del Catálogo Público.


## v5.26 — PWA Siempre en Vivo (Sin Caché Vieja de Página)
- **Archivo de respaldo:** `versiones/v5.26-pwa-siempre-en-vivo-sin-cache-vieja.html`
- **Cambios:**
  - **`sw.js` sin caché de HTML:** conserva la instalación PWA en celular/tablet/laptop, borra automáticamente cualquier caché vieja al activarse y siempre carga directo del servidor con `cache: "no-store"` para que cada versión nueva aparezca de inmediato al recargar.
  - **Encabezados `no-cache` en `index.html`:** refuerzan que el navegador no muestre copias antiguas.


## v5.27 — Nivel 1 de Estabilidad: Motor de Fotos en IndexedDB + Escudo de Errores + Respaldo Automático de Recuperación
- **Archivo de respaldo:** `versiones/v5.27-nivel1-estabilidad-indexeddb-escudo-errores-respaldo.html`
- **Cambios:**
  - **Almacenamiento de fotos en IndexedDB (`nothink_media_v1`):**
    - Todas las fotos pesadas (productos, combos, portafolio, avatar y comprobantes de gastos) se guardan automáticamente en **IndexedDB** (cientos de MB disponibles) dejando `localStorage` ultra-ligero para evitar llenado del límite de 5 MB.
    - Al exportar respaldo JSON (`nothink-ai-respaldo-YYYY-MM-DD.json`), se incluyen todas tus fotos intactas en un solo archivo portable.
    - Medidor de espacio mejorado en `Configuración → Respaldo`: muestra por separado **Datos locales (texto)** y **Fotos en IndexedDB**.
  - **Escudo global de errores y recuperación automática:**
    - `save()` guarda una copia de respaldo automática (`_bak`) y `load()` recupera tus datos si alguna vez ocurre una escritura interrumpida.
    - Captura global de errores (`error` y `unhandledrejection`) con panel **Estabilidad y diagnóstico** en `Configuración → Respaldo` (`Estable ✓` + botón *Copiar diagnóstico*).
  - **Recordatorio inteligente de respaldo:** avisa discretamente en *Respaldo* después de 7 días o 8 ventas nuevas sin exportar copia JSON.
  - **Limpieza de código obsoleto:** eliminados bloques CSS muertos de las barras de Modo Admin retiradas y blindadas las llamadas de `boot()` y `resize`.


## v5.28 — Cabecera Ultra-Limpia del Catálogo + Mes en Curso + Precios a Configuración + Términos y Condiciones
- **Archivo de respaldo:** `versiones/v5.28-catalogo-moneda-pie-mes-actual-precios-config-terminos.html`
- **Cambios:**
  - **Selector de moneda reubicado al pie del Catálogo Público:** se quitó de la barra superior para dejar la cabecera súper limpia; ahora aparece como una píldora discreta **`Moneda [MXN ▾]`** al final de la página (solo cuando hay más de 1 divisa activa).
  - **Etiqueta dinámica con el mes en curso:** reemplaza *"Catálogo personalizado"* automáticamente por **`Catálogo · [Mes actual]`** (ej. *Catálogo · Diciembre*), actualizándose sola cada mes (si prefieres un texto fijo, lo puedes personalizar en *Portada y frases*).
  - **Acceso a Configuración desde *"Actualizado el ... / Precios vigentes"*:** al tocar la fecha/estado de precios en el pie del catálogo te lleva directo a **Configuración** (protegido con tu PIN si tienes PIN activo para que clientes no puedan entrar).
  - **Términos y condiciones en burbuja centrada One UI (`#pubTermsModal`):** enlace discreto en el pie del catálogo con plantilla completa personalizada con tu negocio (anticipos, aprobación de diseño, tiempos, cancelaciones, envíos y garantía), **100% editable en vivo desde Modo Admin** sin salir del catálogo.


## v5.29 — Burbuja de Precios Vigentes + Apariencia Independiente (App vs Catálogo) + Emprendimiento en Burbujas + Mis Máquinas One UI + Contraseña Fuerte
- **Archivo de respaldo:** `versiones/v5.29-precios-burbuja-apariencia-independiente-emprendimiento-burbujas-password.html`
- **Cambios:**
  - **Burbuja centrada para "Precios vigentes" (`#pubPricesModal`):** al tocar *"Actualizado el ... / Precios vigentes"* en el pie del Catálogo Público (o desde `⚙ → Precios vigentes` en Modo Admin) se abre una burbuja One UI para cambiar la fecha, marcar *"actualizados hoy"* y elegir los meses de vigencia con vista previa en vivo.
  - **Configuración → Apariencia en 4 bloques limpios e independientes:**
    - **1. Modo visual:** botones solo con íconos (`☀` / `☾`), **5 estilos de cuadros** (`Glass Blur`, `Sólido Mate`, `Cristal Ultra`, `Contorno Fino`, `Elevado Suave`) y modo independiente del catálogo en una sola fila (`Igual · ☀ Claro · ☾ Oscuro`).
    - **2. Tema personalizado · 3. Efecto de fondo (9 atmósferas: `Mesh Glow`, `Blur Orbs`, `Aurora`, `Nebula`, `Spotlight`, `Prisma`, `Horizonte`, `Grid sutil`, `Minimal`) · 4. Partículas:** configuran tu App desde Configuración, mientras el **Catálogo Público** tiene su propia burbuja independiente **`⚙ → Apariencia catálogo` (`#pubVisualModal`)** para elegir tema, fondo (los mismos 9) y partículas solo para tus clientes.
  - **Configuración → Emprendimiento en burbujas centradas (`#empModal`):** cada apartado (*Máquinas*, *Servicios*, *Reglas*, *Perfil y contacto*, *Envío cotización*, *Divisa*, *Seguridad / Acceso*) abre su propia burbuja One UI limpia y sin scroll amontonado.
  - **Rediseño de "Mis máquinas":** tarjetas One UI estructuradas con encabezado (ícono pastel, nombre, estación, píldora de horas) y 3 columnas alineadas (`Tarifa`, `Luz`, `Desgaste`) que se actualizan en vivo al editar.
  - **Contraseña fuerte o PIN largo (4 a 32 caracteres):** admite letras, números y símbolos con botón ver/ocultar (`👁`) e indicador de fortaleza, reemplazando el teclado numérico de 4 dígitos en `#pinModal` por un campo moderno de contraseña/PIN.


## v5.30 — Inicio 100% en Cero (Sin Datos Ficticios) + Acceso Secreto a Modo Admin (Logo 5s + Ctrl+Shift+E)
- **Archivo de respaldo:** `versiones/v5.30-inicio-en-cero-acceso-secreto-logo-5s-ctrl-shift-e.html`
- **Cambios:**
  - **Inicio limpio en cero (`seed` + depuración automática de datos demo):** toda instalación nueva inicia con 0 cotizaciones, 0 gastos, 0 clientes, 0 inventario, 0 productos, 0 combos, 0 reseñas y 0 h de uso en máquinas (conservando únicamente la estructura base de tus 3 máquinas, categorías y plantillas). Además, la migración `_v530PurgeDemo` limpia automáticamente los registros ficticios de ejemplo sin borrar ningún producto, cliente, foto, tema o contraseña que tú hayas guardado.
  - **Botones de limpieza en `Configuración → Respaldo`:** *"Limpiar registros (conservar perfil)"* y *"Empezar todo en cero"*.
  - **Estrellas ocultas cuando hay 0 reseñas:** en la cabecera del Catálogo Público ya no aparece un falso `★ 5.0 (0 opiniones)` hasta que recibas y apruebes tu primera reseña real.
  - **Acceso 100% invisible al Modo Admin:**
    - Se eliminó por completo la palabra **`Admin`** del pie del Catálogo Público (y tocar *"Precios vigentes"* ya no muestra contraseña a clientes).
    - **En celular/tablet:** mantén presionado tu **logotipo durante 5 segundos** (muestra un aro de progreso sutil solo después del primer segundo para no delatarse ante toques accidentales) y solicita tu contraseña/PIN.
    - **En laptop/PC:** atajo rápido **`Ctrl + Shift + E`** (o `Cmd + Shift + E` en Mac) para entrar o abrir las herramientas de Modo Admin al instante.


## v5.31 — Apariencia en Burbujas One UI + Doble Publicación (GitHub `catalogo.json` + Nube en Tiempo Real con Supabase) + Metadatos WhatsApp (Open Graph)
- **Archivo de respaldo:** `versiones/v5.31-apariencia-burbujas-publicacion-github-nube-supabase.html`
- **Cambios:**
  - **Configuración → Apariencia en burbujas centradas (`#apModal`):** los 4 apartados (*Modo visual*, *Tema personalizado*, *Efecto de fondo* y *Partículas*) ahora siguen el mismo estilo One UI de lista limpia que *Emprendimiento*, abriendo su propia burbuja centrada con subtítulos dinámicos en vivo.
  - **Opción 1 — Publicación rápida y gratis en GitHub (`catalogo.json`):**
    - Botón **`📤 Descargar catalogo.json`** desde `Configuración → Respaldo` y desde `Modo Admin (⚙) → Publicar / Nube`.
    - Exporta **solo datos públicos** (productos visibles con fotos y círculos de color reales ya resueltos, combos, portafolio, reseñas aprobadas, términos, vigencia y apariencia del catálogo), protegiendo al 100% tus costos, gastos, clientes y contraseñas.
    - Al abrir `?catalogo=1`, cualquier cliente carga automáticamente `catalogo.json` si no hay nube configurada.
  - **Opción 2 — Nube en tiempo real con Supabase (`#cloudModal`):**
    - Motor REST + RPC seguro (`nothink_secrets`, `nothink_public_catalog`, `nothink_private_workspace`, `nothink_public_inbox` con RLS y `SECURITY DEFINER`), con generador de **SQL listo en 1 clic**, prueba de conexión, subida/bajada manual, sincronización automática a los 2.5 s y exportación de `cloud-config.json` (solo llave pública, sin tu clave secreta).
    - Las reseñas enviadas por clientes en `?catalogo=1` se guardan en el buzón en la nube y llegan automáticamente a tu panel Admin.
  - **Metadatos Open Graph (`og:title`, `og:description`, `og:type`):** mejor vista previa al compartir tu enlace por WhatsApp y redes sociales.


## v5.32 — Anti-Parpadeo GPU al Deslizar + Sección Respaldo en Cuadrícula 2×2 y Botón Rojo "Empezar de cero"
- **Archivo de respaldo:** `versiones/v5.32-anti-parpadeo-scroll-respaldo-2x2-empezar-de-cero.html`
- **Cambios:**
  - **Corrección de raíz del parpadeo al deslizar (móvil y escritorio):**
    - Se eliminó por completo `background-attachment: fixed` de todos los fondos en `body` (causante principal de repintado y parpadeo en Android/iOS al hacer scroll) y se migraron los degradados a una capa fija aislada en GPU (`#bgFx::before` con `contain: strict` y `translate3d(0,0,0)`).
    - Se aisló `#par` en su propia capa GPU, se cambió `overflow-x: hidden` a `overflow-x: clip` para no romper el compositor táctil y en pantallas móviles se optimizó el blur de fondo y tarjetas para lograr deslizamiento fluido a 60/120 FPS sin destellos.
  - **Sección `Respaldo` pulida:**
    - Renombrado el bloque principal simplemente a **`Respaldo`**.
    - Botones organizados en **2 columnas × 2 filas**: Fila 1 (`Exportar JSON` · `Importar JSON`) y Fila 2 (`Limpiar registros` en estilo normal · **`Empezar de cero`** en botón rojo llamativo).
    - Ambos botones de borrado muestran una **burbuja centrada de alerta** explicando con claridad qué se borra y qué se conserva antes de confirmar.


## v5.33 — Supabase Auth Real + Rutas Protegidas + Base de Datos RLS en Producción (`nothink-ai`)
- **Archivo de respaldo:** `versiones/v5.33-supabase-auth-rls-rutas-protegidas-nube-viva.html`
- **Cambios:**
  - **Proyecto Supabase en vivo creado y conectado (`nothink-ai`):**
    - Tablas desplegadas con migración oficial `init_nothink_auth_and_catalog_rls` y **Row Level Security (RLS) forzado** (0 advertencias en `get_advisors` de seguridad):
      - `public.nothink_workspaces` (privado por dueño con `(select auth.uid()) = user_id`).
      - `public.nothink_public_catalog` (lectura pública `anon` para clientes en `?catalogo=1`, escritura exclusiva del dueño `owner_id`).
      - `public.nothink_public_inbox` (buzón validado para reseñas y solicitudes enviadas por clientes).
  - **Supabase Auth real (Correo + Contraseña + JWT con refresco automático):**
    - Preconfigurado con tu proyecto `https://algktlkhcmgwffjfmqwb.supabase.co` y llave moderna `sb_publishable_...` en `cloud-config.json` (cero llaves privadas ni secretos expuestos).
    - **Rutas protegidas (`#sbLoginModal`):** opción activable *"Proteger rutas Admin con Supabase Auth"* que bloquea `Inicio`, `Cotizador`, `Inventario`, `Gastos`, `Clientes`, `Configuración` y el `Modo Admin` del catálogo si no hay sesión verificada, dejando `?catalogo=1` 100% abierto para clientes.
    - Auto-sincronización a los 2.5 s al editar + importación automática del buzón de reseñas/solicitudes de clientes.


## v5.34 — Tarjeta Open Graph para WhatsApp (`og-preview.png`) + Encuadre Interactivo de Fotos (1:1 / 4:5 / 16:9) + Seguimiento Ligero de Pedidos (1 Toque)
- **Archivo de respaldo:** `versiones/v5.34-og-preview-recorte-fotos-pedidos-1toque.html`
- **Cambios:**
  - **Tarjeta Open Graph / WhatsApp (`og-preview.png`, 1200×630):** banner oficial Midnight Studio One UI con metadatos completos `og:title`, `og:description`, `og:image` y `twitter:card` para que al compartir tu enlace en WhatsApp, Instagram Bio o Facebook aparezca una tarjeta visual llamativa.
  - **Encuadre y recorte interactivo de fotos (`#imgCropModal`):** al subir cualquier foto (**Productos**, **Foto rápida en Cotizador**, **Combos**, **Trabajos realizados / Portafolio** y **Logotipo / Perfil**) se abre una burbuja One UI para elegir formato (**`1:1 Cuadrada`**, **`4:5 Vertical`**, **`16:9 Panorámica`**), arrastrar con el dedo o mouse, hacer zoom (100%–300%), centrar o girar 90°, logrando fotos 100% uniformes y ligeras en todo tu catálogo.
  - **Seguimiento ligero de pedidos en el Cotizador (`#qOrdersDock`):** debajo de tus máquinas del Paso 1 (y en el Historial) aparecen tus cotizaciones confirmadas para avanzarlas en **1 toque** (`Esperando anticipo` → **`✓ Anticipo pagado`** → **`✓ Entregado / Liquidado`**), con filtro *Activos / Entregados / Todos* y botón directo de **WhatsApp** con mensaje automático según el estado del pedido.


## v5.35 — Dominio Personalizado `nothink.cc` (CNAME + Open Graph + QR)
- **Archivo de respaldo:** `versiones/v5.35-dominio-personalizado-nothink-cc.html`
- **Cambios:**
  - Agregado archivo `CNAME` oficial apuntando a `nothink.cc` (Opción 2: `https://nothink.cc` abre tu panel Admin y `https://nothink.cc/?catalogo=1` abre tu Catálogo Público).
  - Regenerado el banner `og-preview.png` (`1200×630`) con tu marca **`nothink.cc`** y actualizadas las etiquetas `og:url`, `og:image`, `twitter:image` y el respaldo de `getCatalogQrUrl()` a `https://nothink.cc/?catalogo=1`.


## v5.36 — Blindaje Inteligente en `nothink.cc` + Motor Fluido 60/120 FPS (Adiós Lag y Parpadeos)
- **Archivo de respaldo:** `versiones/v5.36-acceso-inteligente-nothink-cc-motor-fluido-sin-parpadeo.html`
- **Cambios:**
  - **Protección automática de raíz (`nothink.cc`):**
    - Si entra **cualquier cliente** (sin sesión de Supabase) a `https://nothink.cc` (aunque borre `/?catalogo=1`), se abre **directamente tu Catálogo Público en vivo desde el primer milisegundo** (incluso desde `prePaint`, sin ningún destello del panel Admin ni pantallas vacías).
    - Si entras **tú en tu celular, tablet o laptop** (con tu sesión de Supabase activa), `https://nothink.cc` sigue abriendo **directo tu Panel Admin**.
    - En un dispositivo nuevo sin sesión, entras con **`https://nothink.cc/?admin=1`**, manteniendo **5 segundos el logo** o **`Ctrl + Shift + E`**.
  - **Motor visual ultra-fluido (causa raíz del lag y parpadeo corregida):**
    - Se reemplazó `filter: blur(80px/92px)` de los orbes `#bgFx` por degradados radiales puros en GPU (0 ms de blur en tiempo real).
    - Se eliminó todo **`backdrop-filter` anidado** en overlays (`.modal`, `.ov`, `.sh-sheet-bg`, `.qsum-ov`) y se retiró el `backdrop-filter` pesado de todas las tarjetas desplazables (conservando el aspecto translúcido *Glass* con `color-mix` + borde especular, y dejando blur ligero `10px–12px` únicamente en barras flotantes y burbujas).
    - Se limitó el redibujado de la onda de telemetría a 24 FPS suaves (pausándose en pestañas ocultas), se retiraron animaciones decorativas pesadas en reposo y se aligeraron las partículas en móvil (máx. 10 sin `filter: blur`).


## v5.37 — Vista Previa Completa de Enlace para WhatsApp / Instagram (`https://nothink.cc`)
- **Archivo de respaldo:** `versiones/v5.37-vista-previa-whatsapp-open-graph-nothink-cc.html`
- **Cambios:**
  - Etiquetas completas para WhatsApp, Facebook, Instagram, Telegram e iMessage en `https://nothink.cc/`: `og:url`, `canonical`, `og:image:secure_url`, `og:image:type="image/png"`, `og:image:alt` y `?v=2` para refrescar la caché de vista previa al instante.
  - *"Copiar enlace"* y los **códigos QR** de tus tickets ahora usan tu enlace corto y limpio **`https://nothink.cc`** (sin `?catalogo=1`).


## v5.38 — Lápiz de Edición Superior (`✎`) en Catálogo + Términos Dinámicos (Anticipo/Vigencia) + Edición Inline en Pie + Seguridad 100% Supabase Auth
- **Archivo de respaldo:** `versiones/v5.38-lapiz-superior-terminos-dinamicos-sin-pin-local.html`
- **Cambios:**
  - **Botón lápiz (`✎`, `#pubAdmEditBtn`) en la cabecera del Catálogo Público:** visible únicamente cuando eres tú (sesión Supabase activa / Modo Admin). Un toque prende o apaga todos los lápices `✎` del catálogo sin salir ni abrir menús extra.
  - **Edición directa de *Precios vigentes* y *Términos y condiciones* en el Catálogo:** al activar el lápiz `✎` superior, aparecen los distintivos `✎` en el pie junto a *Actualizado el ... / Precios vigentes* (abre la burbuja de vigencia) y *Términos y condiciones* (abre directo el editor).
  - **Términos y condiciones 100% dinámicos:** soportan variables automáticas `{{ANTICIPO}}`, `{{VIGENCIA}}`, `{{MESES_PRECIOS}}` y `{{NEGOCIO}}` para que al cambiar tu anticipo habitual o vigencia de cotización en Configuración, los Términos del Catálogo se actualicen solos en vivo (también sincronizados al Catálogo Público de Supabase).
  - **Eliminado el PIN local obsoleto:** la seguridad queda unificada 100% con tu cuenta de **Supabase Auth** (se limpia automáticamente cualquier PIN viejo y `Emprendimiento → Seguridad / Acceso` ahora muestra directamente tu estado de Supabase Auth).


## v5.39 — Cero Destello del Panel Admin al Recargar para Clientes
- **Archivo de respaldo:** `versiones/v5.39-cero-destello-admin-al-recargar-clientes.html`
- **Cambios:**
  - Se retiró la clase fija `on` del `#v-dashboard` en el HTML estático y se reforzó la regla CSS `body.pub` para ocultar desde el milisegundo `0` la cabecera Admin (`#oneuiHeader`), la barra inferior (`#shPillBar`), el dock del cotizador (`#qbDock`) y cualquier sección que no sea `#pubView`.
  - Ahora al recargar **`https://nothink.cc`** en cualquier celular de cliente, el panel Admin **nunca aparece ni por una fracción de segundo**.


## v5.40 — Fotos Protagonistas 1:1 en Catálogo y Carrusel 4:5 + Ícono de App Enlazado al Logotipo + Control Uniforme de Sombras
- **Archivo de respaldo:** `versiones/v5.40-fotos-grandes-catalogo-carrusel-icono-logo-sombras.html`
- **Cambios:**
  - **Fotos grandes protagonistas en el Catálogo Público:** las tarjetas de producto pasan a formato cuadrado **`1:1` de borde a borde** (tanto en móvil como en escritorio), quitando la categoría y la descripción de la tarjeta principal para dejar únicamente **Nombre, Precio, Anticipo y Tiempo de entrega** *(la descripción completa sigue visible al abrir el producto)*.
  - **Carrusel de trabajos realizados ampliado:** las fotos del carrusel continuo crecieron a formato vertical **`4:5`** (`260×310 px` en escritorio y `205×252 px` en móvil) para lucir mucho más tus trabajos terminados.
  - **Ícono de la app enlazado automáticamente a tu logotipo (`syncAppIconWithLogo`):** al subir o cambiar tu foto de perfil/logotipo, se actualiza automáticamente el **favicon**, el **Apple Touch Icon** y el **manifest PWA** con tu logo redondeado `192×192`, además de un botón **`Ícono PNG`** en *Perfil y contacto* por si quieres descargar el archivo estático `icon-192.png`.
  - **Control global y uniforme de sombras (`Configuración → Apariencia → Modo visual`):** 4 niveles configurables (**`Sin sombra`**, **`Sutil`**, **`Media`**, **`Profunda`**) aplicados de forma idéntica a todos los cuadros de la app y del catálogo.


## v5.41 — Portada Cinematográfica con Carrusel de Fondo + Tarjetas de Producto a Foto Completa (Poster Style)
- **Archivo de respaldo:** `versiones/v5.41-portada-carrusel-fondo-tarjetas-foto-completa.html`
- **Cambios:**
  - **Carrusel integrado como fondo de la portada (`#pubHeroStage`):** tus fotos de trabajos realizados rotan suavemente detrás de **`Catálogo · [Mes]`**, tus frases animadas y tu descripción, con un filtro atmosférico sutil + velo radial oscuro que hace resaltar al 100% los textos sin distraer. En Modo Edición (`✎`) aparece una mini-barra de miniaturas para quitar o agregar fotos del carrusel en 1 toque.
  - **Tarjetas de productos a foto completa (`4:5` Poster Style):** la foto ocupa ahora el **100% del cuadro de borde a borde**, y el **Nombre, Precio, Anticipo y Entrega** flotan nítidos en blanco sobre un degradado oscuro suave en la parte inferior para lectura perfecta sobre cualquier fotografía (tanto en modo claro como oscuro).


## v5.42 — Carrusel Panorámico de Borde a Borde en Pantalla + Textos Fijos Abajo en Tarjetas de Producto
- **Archivo de respaldo:** `versiones/v5.42-carrusel-borde-a-borde-texto-inferior-productos.html`
- **Cambios:**
  - **Carrusel de portada de lado a lado (`100vw`, formato rectangular panorámico):** se eliminó el marco/cuadro redondeado para que las fotos entren desde un borde de la pantalla y salgan por el otro de forma continua (`218 px` de alto en escritorio / `186 px` en celular).
  - **Textos de productos fijados en la parte inferior:** se corrigió el `flex: 1` heredado en `.pbd` anclándolo al borde inferior (`position: absolute; bottom: 0`) para que el nombre, precio, anticipo y entrega queden siempre abajo y dejen limpia la foto completa arriba.


## v5.43 — Switches Blindados (Cero Desborde) + Botones Fluidos Globales + Cotizador Paso 2 en Formato Póster 4:5
- **Archivo de respaldo:** `versiones/v5.43-switches-botones-fluidos-cotizador-poster-catalogo.html`
- **Cambios:**
  - **Switches deslizables (`.sw`) corregidos en toda la app (incluyendo *Publicar Catálogo y Nube* y *Seguridad*):** tamaño fijo inviolable (`46×26 px`, `flex-shrink: 0`) con texto flexible a la izquierda (`flex: 1; min-width: 0`) para que el botón jamás se aplaste ni desborde en pantallas pequeñas.
  - **Botones fluidos en toda la app:** ajustes de flujo, ajuste de línea y reparto proporcional en `.mact`, `.cloud-tabs`, `.pub-vis-tabs`, `.pill-grp`, `.cloud-card` y `.respaldo-grid2` para que ningún botón se corte o salga de su contenedor en celular.
  - **Cotizador Paso 2 igualado al Catálogo Público:** las tarjetas de productos (`#stProdGrid`) usan ahora el **mismo formato póster `4:5` de foto completa** con degradado oscuro inferior y textos nítidos anclados abajo (Nombre, Anticipo y Entrega, conservando el botón rápido `Foto` arriba y sin mostrar precios en el paso 2).


## v5.44 — Carrusel Desde el Borde Superior + Barra Horizontal de Búsqueda con Filtro en Ícono + Precio "Desde" Apilado Abajo
- **Archivo de respaldo:** `versiones/v5.44-carrusel-superior-barra-buscador-filtro-precio-desde.html`
- **Cambios:**
  - **Carrusel pegado desde la parte superior:** eliminado el espacio vacío superior en el Catálogo Público para que el carrusel panorámico arranque justo desde el borde de arriba debajo de la cabecera.
  - **Barra horizontal divisoria entre el carrusel y los productos (`.pub-div-search`):** buscador amplio siempre accesible + **botón de filtro en ícono** (despliega píldoras de ordenamiento *Destacados · Menor precio · Mayor precio · Entrega rápida*) + botón de favoritos `♡`.
  - **Tarjetas de productos con jerarquía editorial más baja:** título y precio pegados más hacia el borde inferior de la foto; la palabra **`Desde`** en tamaño pequeño justo **arriba** del número de precio, y **Anticipo + Entrega** alineados a la derecha en perfecto equilibrio visual.


## v5.45 — Migración de Fotos a Supabase Storage CDN (WebP + Auto-Migración + Carga Lazy)
- **Archivo de respaldo:** `versiones/v5.45-supabase-storage-cdn-webp-auto-migracion.html`
- **Cambios:**
  - **Bucket público `nothink-media` con RLS estricto por propietario en Supabase Storage:** migración SQL aplicada en vivo (`init_nothink_media_storage_bucket`) con límite de `5 MB`, tipos permitidos (`image/webp`, `image/jpeg`, `image/png`) y políticas por carpeta de usuario `(storage.foldername(name))[1] = (SELECT auth.uid())::text` sin listado anónimo (0 alertas de seguridad).
  - **Subida instantánea en formato WebP al CDN desde el recortador de fotos (`confirmImgCrop`):** cada nueva foto de **Productos**, **Carrusel / Portafolio**, **Combos** y **Logotipo** se comprime automáticamente a **WebP** y se sube a `nothink-media/<uid>/<carpeta>/<hash>.webp` con caché de 1 año (`31536000`), guardando solo la URL ligera en tu base de datos (con respaldo automático local si estás sin internet).
  - **Auto-migración de tus fotos actuales (`sbMigratePublicMediaToStorage`):** al tocar **☁ Subir a la nube** (o el botón **`⚡ Migrar`** dentro de *Publicar Catálogo y Nube*) todas tus fotos anteriores en base64 se optimizan a WebP, se suben al CDN Storage deduplicadas y reducen el peso del JSON público en más de 90%. Tus recibos privados de Gastos nunca salen a Storage público.
  - **Carga optimizada en móvil (`loading="lazy" decoding="async"`) + ícono CORS-safe:** las tarjetas del Catálogo Público, Combos, Carrusel y Cotizador Paso 2 cargan de forma diferida para abrir veloz en datos 4G, y `buildRoundedLogoIcon` soporta logotipos servidos desde CDN con `crossOrigin="anonymous"`.


## v5.46 — Transición Cinematográfica de 5s en Fotos de Productos del Catálogo (Sin Etiqueta "1/2 fotos")
- **Archivo de respaldo:** `versiones/v5.46-transicion-fotos-5s-catalogo-sin-etiqueta.html`
- **Cambios:**
  - **Eliminada la etiqueta `1/2 fotos` (`.pim-cnt`)** de las tarjetas del Catálogo Público para dejar la fotografía completamente limpia de borde a borde.
  - **Transición elegante automática cada 5 segundos (`startPubCardSlideshow`):** cuando un producto tiene 2 a 4 fotos cargadas, alterna suavemente con un fundido cruzado cinematográfico (`1.05s` sin parpadeo ni destello oscuro) acompañado de un leve ajuste de escala (`scale 1.055 → 1`) y un ligero desfase orgánico entre tarjetas. Se pausa automáticamente en segundo plano o fuera del catálogo para no consumir batería.


## v5.47 — Botón Compartir con Enlace Directo por Producto (`?p=ID`) + Analítica Real del Catálogo en Supabase
- **Archivo de respaldo:** `versiones/v5.47-compartir-producto-enlace-directo-y-analitica.html`
- **Cambios:**
  - **Botón Compartir con enlace directo por producto (`https://nothink.cc/?p=<id>`):**
    - Nuevo icono de compartir en la esquina superior derecha de cada tarjeta del Catálogo Público (junto a `♡` y `⇄`) y botón destacado **`↗ Compartir enlace del producto`** dentro del detalle.
    - En celular usa la hoja nativa de compartir (`navigator.share` para WhatsApp, Instagram, Mensajes, etc.) y en PC copia el mensaje + enlace directo al portapapeles.
    - Al abrir cualquier enlace `?p=<id>`, la app entra en modo Catálogo Público desde el milisegundo `0` (sin destello del panel Admin) y abre automáticamente ese producto en cuanto cargan los datos.
  - **Analítica real del catálogo en vivo (`public.nothink_catalog_events` + RLS):**
    - Nueva tabla en Supabase con RLS estricto (los clientes solo registran eventos anónimos válidos; **solo tu cuenta autenticada** puede consultar las métricas; 0 alertas de seguridad).
    - Registra automáticamente visitas reales de clientes (1 por sesión, excluyendo tus propias ediciones en modo Admin), productos vistos, clics a WhatsApp, agregados al pedido y productos compartidos.
    - Nueva tarjeta One UI **`Analítica del catálogo`** en tu **Inicio (Dashboard)** con filtro **`7d / 30d`**, 3 KPIs en 1 fila (**Visitas · Vistas prod. · WhatsApp / % intención**) y ranking **Top 3 productos con mayor interés**.


## v5.48 — Eliminación Total de Categorías de Producto
- **Archivo de respaldo:** `versiones/v5.48-sin-categorias-de-producto.html`
- **Cambios:**
  - **Eliminado el campo `Categoría del producto`** del formulario de alta/edición de productos (`#prodDrawer`), dejando el campo **Nombre del producto** a ancho completo y mucho más rápido de llenar.
  - **Eliminada la gestión de Categorías** de las herramientas del Modo Admin en el Catálogo Público (`#pubAdminToolsModal`), del drawer de administración (`#pubAdminDrawer`) y de los cajones `#catDrawer` / `#reaDrawer` (las categorías de **Gastos** e **Insumos** permanecen intactas).
  - **Limpiado el comparador (`⇄`) y las listas de productos** para no mostrar etiquetas de categoría en ningún lado; los productos se organizan únicamente por la máquina/sección donde se producen (*Grabado Láser, Impresión 3D, Stickers y Servicios*).


## v5.49 — Arquitectura Modular (`index.html` + `styles.css` + `app.js`) con Versionado Inteligente
- **Respaldo:** `versiones/v5.49-arquitectura-modular/` (`index.html`, `styles.css`, `app.js`)
- **Cambios:**
  - **Separación limpia del monolito de `1.01 MB` en 3 archivos independientes:**
    - `index.html` (~`229 KB`): estructura HTML + mini CSS crítico anti-parpadeo (`#critCss`) + script `#prePaint` en línea para garantizar arranque en milisegundo `0` sin destello del panel Admin.
    - `styles.css` (~`272 KB`): todo el sistema visual One UI, Midnight Studio, temas, glass/sombras y estilos del Catálogo Público.
    - `app.js` (~`508 KB`): toda la lógica del Cotizador, Inventario, Gastos, Clientes, Catálogo Público, Supabase Auth/Storage/Analítica y PWA.
  - **Cache-busting automático (`?v=5.49`) + `sw.js` optimizado:** `index.html` siempre se obtiene en vivo (`no-store`), mientras `styles.css?v=5.49` y `app.js?v=5.49` aprovechan caché HTTP del navegador para arranques instantáneos y se renuevan en automático en cada nueva versión.
  - **100% compatible con GitHub Pages (`https://nothink.cc`) y apertura local (`file://`).**


## v5.50 — Portada Compartible Obsidiana con tu Logo Real (`og-preview.png`) + Telemetría Deslizable con Acceso a Burbuja de Máquina
- **Respaldo:** `versiones/v5.50-og-obsidiana-logo-y-telemetria-deslizable/`
- **Cambios:**
  - **Nueva imagen Open Graph Obsidiana (`og-preview.png?v=3`, `1200×630 px`):** integra tu logotipo real circular de **Nothink**, el título **`Catálogo Nothink`**, la frase **`Ideas que toman forma, piezas hechas a tu medida.`**, las 4 píldoras exactas (**`Grabado Láser` · `Impresión 3D` · `Stickers` · `Servicios`** — sin la palabra *Vinil*) y meta etiquetas actualizadas para WhatsApp, Instagram y Facebook.
  - **Telemetría de salud de máquinas deslizable en el Dashboard:** ahora puedes **deslizar izquierda/derecha** con el dedo (o arrastrar / flechas en laptop) entre tus máquinas con transición direccional suave (reiniciando el temporizador de 10 s automáticamente).
  - **Acceso directo a la burbuja de configuración de esa máquina:** al tocar la tarjeta de telemetría (o su botón **`⚙`**) se abre directamente la burbuja centrada One UI de **Máquinas** con **esa máquina ya desplegada** lista para ajustar tarifas, desgaste, mantenimiento o insumos, y al cerrar actualiza la salud al instante.


## v5.51 — Asistente de Servicios + Extras Configurables + Contrato en Catálogo + Stock Conectado vs Insumos (Sin Categorías) + Banner de Anuncios
- **Respaldo:** `versiones/v5.51-servicios-asistente-stock-vs-insumos-banner-anuncios/`
- **Cambios:**
  - **Servicios limpios desde cero + Asistente Guiado (`#svcWizModal`):**
    - Se eliminó la tarjeta fija prellenada de *Renta de Espejo* del Catálogo Público, Cotizador y Configuración para que tu app arranque 100% vacía de servicios.
    - Nuevo **Asistente de Servicios** con plantillas opcionales (**🪞 Renta de Espejo**, **💡 Renta de Letrero Neón** con frases elegibles, o **✨ Desde cero**), foto en WebP CDN, precio, anticipo, modalidad, variantes/frases y **lista 100% editable de Servicios Adicionales / Extras** (*Marco de luz LED, Frase en vinil, Letrero Neón, Letrero MDF forrado en vinil*, o cualquier otro que agregues/modifiques).
    - **Burbuja completa de Servicios en el Catálogo Público:** al tocar cualquier servicio abre la misma burbuja/detalle que los productos con descripción, frases/opciones disponibles, casillas de **extras adicionales que suman al total en vivo**, nombre, WhatsApp, notas y botón **`📄 Ver y descargar contrato`** (con visor limpio `#pubContractViewModal` y descarga PDF imprimible).
  - **Inventario dividido en `Stock (Catálogo)` vs `Insumos (Uso interno)` — Cero Categorías:**
    - Pestaña **`Stock (Catálogo)`**: todo lo registrado aquí con existencia (`> 0`) se conecta automáticamente a tu Catálogo Público mostrando sus **colores disponibles** (círculos) y **tamaños disponibles** (píldoras) — organizado por máquina internamente, pero **sin mencionar ninguna máquina ni costo en el Catálogo**.
    - Pestaña **`Insumos (Uso interno)`**: filamento 3D, rollos de vinil, hojas y consumibles internos que **nunca aparecen en el Catálogo**.
    - Eliminadas las categorías de insumos (`Categoría de insumo` en Inventario y lista de categorías en Máquinas).
  - **Banner de Anuncios editable debajo del Carrusel (`#pubAnnWrap` / `#pubBannerModal`):**
    - Actívalo o desactívalo en 1 toque, edita etiqueta, frase, color de fondo (con 6 presets rápidos), color de texto, estilo (*Sólido / Degradado / Glass*) y opción de abrir WhatsApp al tocarlo, con vista previa en vivo y lápiz directo en Modo Edición.


## v5.52 — Botón Flotante Compartir Catálogo (Junto a WhatsApp) + Burbuja con Código QR y Tarjeta QR Descargable
- **Respaldo:** `versiones/v5.52-boton-flotante-compartir-catalogo-qr/`
- **Cambios:**
  - **Nuevo botón flotante circular de Compartir (`#pubShareFab`) junto al de WhatsApp (`.pub-fab-dock`):** alineado a la par del botón *¿Idea personalizada?*, con estética glass adaptable a modo oscuro/claro y ocultado automático en Modo Edición o al abrir drawers.
  - **Burbuja centrada One UI con Código QR (`#pubShareModal`):**
    - Genera tu **código QR nítido 100% offline** apuntando a `https://nothink.cc` en tarjeta blanca de alto contraste lista para escanear al instante.
    - **`↗ Compartir catálogo`**: abre el menú nativo del celular (WhatsApp, Instagram, Mensajes, AirDrop) y en PC copia el mensaje con enlace.
    - **`📋 Copiar link`**: copia directo `https://nothink.cc` en 1 toque con confirmación visual.
    - **`⬇ Guardar QR`**: descarga una tarjeta PNG elegante estilo Obsidiana (`720×920 px`) con tu código QR y dominio lista para imprimir en mostrador, empaques o historias.


## v5.53 — PWA 100% Instalable con tu Logo Real + Bucket Privado de Tickets de Gastos (`nothink-private`) + WhatsApp con Datos Bancarios en Pedidos
- **Respaldo:** `versiones/v5.53-pwa-instalable-real-y-storage-privado-gastos/`
- **Cambios:**
  - **PWA real 100% instalable (Android, iPhone y PC):**
    - Corregido el bug en `syncAppIconWithLogo()` que sobrescribía `<link rel="manifest">` con una URL `blob:` (lo que impedía el aviso nativo de instalación en Android/Chrome).
    - Generados `icon-192.png` y `icon-512.png` directamente desde tu logotipo real de **Nothink** sobre fondo Obsidiana, con `manifest.json` completo (`id`, `start_url: "/"`, `scope: "/"`, `display: "standalone"`, íconos `any` y `maskable` separados).
    - `sw.js` actualizado con caché de respaldo offline (`Network-First`) para cumplir al 100% con los criterios de instalación PWA sin servir versiones viejas cuando tienes internet.
    - Botón **`📲 Instalar app`** siempre disponible (mientras no esté ya instalada) en el menú **`⋮`** y dentro de la burbuja **Compartir QR**: lanza el instalador nativo en Android/PC o muestra una guía clara de 3 pasos para Safari en iPhone (`#pwaGuideModal`).
  - **Bucket privado `nothink-private` en Supabase Storage para recibos de Gastos:**
    - Migración `init_nothink_private_storage_bucket` aplicada con `public = false` y RLS estricto solo para tu cuenta autenticada (`0` alertas de seguridad).
    - Las fotos de tickets de Gastos se optimizan a WebP y suben directo al bucket privado (`sbpriv://...`), visualizándose con tu token de sesión sin exponerse al público ni inflar tu base de datos Postgres.
  - **Aviso WhatsApp en seguimiento de pedidos mejorado:** `waQuoteOrderUpdate` ahora incluye automáticamente tus datos de transferencia (**Banco / Titular / CLABE**) cuando solicitas anticipo o cobras saldo contra entrega.


## v5.54 — Plantillas Rápidas del Asistente de Servicio Más Limpias (Sin Descripciones)
- **Respaldo:** `versiones/v5.54-plantillas-asistente-servicio-limpias/`
- **Cambios:**
  - Se retiraron las descripciones de los botones de **Plantilla rápida** en `#svcWizModal`, dejando únicamente **`🪞 Renta de Espejo`**, **`💡 Renta de Letrero Neón`** y **`✨ Desde cero`** centrados y compactos.


## v5.55 — Cero Textos de Ejemplo en Formularios + Distintivos en 3 Columnas Editables + Menú del Engrane One UI
- **Respaldo:** `versiones/v5.55-sin-ejemplos-distintivos-3col-menu-engrane-oneui/`
- **Cambios:**
  - **Eliminados todos los textos de ejemplo (`placeholder`) en toda la app:** ningún campo de productos, servicios, stock, insumos, gastos, clientes, cotizador ni catálogo muestra textos de ejemplo (*"Ej. Termo 20 oz..."*, *"Ej. Ana G."*, etc.), conservando únicamente `"Buscar..."` en las barras de búsqueda.
  - **Distintivos del catálogo en filas de 3 columnas + botón `✎ Editar` (`#pBadgesGrid` / `#badgeEditModal`):** se retiró *Limitado* para dejar 5 distintivos + el botón **`✎ Editar`** (2 filas × 3 columnas) desde donde puedes renombrar cualquiera, agregar distintivos propios o restaurar los originales.
  - **Menú del engrane (`#pubAdminToolsModal`) rediseñado en 1 columna One UI con emojis:** reemplazó la cuadrícula de 2 columnas por 4 grupos limpios (*Contenido · Diseño y anuncios · Políticas y clientes · Nube y enlace*) con ícono emoji en cuadro redondeado, título, subtítulo corto y flecha/badge a la derecha.


## v5.56 — Impresión 3D (1 Color / Multicolor / Ambos) en Catálogo + Impresora EPSON Combinada con Cricut o Corte a Pulso
- **Respaldo:** `versiones/v5.56-catalogo-3d-multicolor-y-epson-cricut-corte-pulso/`
- **Cambios:**
  - **Impresión 3D en Catálogo (`1 Color` / `🎨 Multicolor` / `Ambos`):**
    - Al dar de alta o editar un producto de Impresión 3D (`#prodDrawer`) ahora puedes definir si es **1 Color**, **Multicolor** (con máximo de colores elegibles) o **Ambos** (para que el cliente elija y opcionalmente sume cargo extra por multicolor).
    - En el Catálogo Público (`openDetail`), si la pieza es **Multicolor** o el cliente elige **Multicolor**, puede marcar varios círculos de color a la vez (tomando tus colores de stock/filamentos disponibles sin exponer marcas ni máquinas), reflejando los colores y el precio final en el carrito y en WhatsApp.
  - **Impresora EPSON combinada con Cricut o Corte a pulso (Cotizador + Configuración):**
    - En **Configuración → Emprendimiento → Máquinas → Cricut**, la sección **Impresora EPSON** ahora contempla sus propios valores de máquina (*tiempo de impresión min/hoja, tarifa $/min, desgaste $/h y consumo kW*).
    - En el **Cotizador → Stickers EPSON**, el selector de corte ofrece **Cricut · Kiss-cut**, **Cricut · Die-cut** y **✂️ Corte a pulso**:
      - Con **Cricut (troquelado)** suma el costo/desgaste/luz de **ambos equipos** (Impresora EPSON + Cricut).
      - Con **✂️ Corte a pulso** elimina el costo y desgaste de Cricut (solo cobra Impresora EPSON + tu mano de obra) y amplía automáticamente el área útil de la hoja al no requerir marcas de registro Print Then Cut.


## v5.57 — Especificación Fija de Color en Impresión 3D (1 Color · 2 · 3 · 4 · Multicolor, Sin Selector del Cliente)
- **Respaldo:** `versiones/v5.57-especificacion-color-3d-admin/`
- **Cambios:**
  - En el alta/edición de productos de **Impresión 3D** ahora tú especificas exactamente si la pieza es **`1 Color`**, **`2 Colores`**, **`3 Colores`**, **`4 Colores`** o **`🎨 Multicolor`**.
  - En el **Catálogo Público**, los productos de Impresión 3D muestran únicamente tu especificación fija (*Acabado de color: 2 Colores / Pieza Multicolor / etc.*) sin selector de colores para el cliente, enviando esa especificación en el pedido y mensaje de WhatsApp.


## v5.58 — Selector de Papel / Vinil para Stickers al Dar de Alta Producto
- **Respaldo:** `versiones/v5.58-selector-papel-vinil-stickers-admin/`
- **Cambios:**
  - Al agregar o editar un producto de **Stickers (`pTech === "vinyl"`)** ahora tú eliges el **Tipo de papel / vinil** con píldoras rápidas (**`Vinil brillante` · `Vinil mate` · `Transparente` · `Holográfico` · `Papel fotográfico` · `Kraft` · `Vinil de corte` · `DTF`**) o escribes tu material personalizado, más la casilla opcional **`Incluye laminado protector`**.
  - En el **Catálogo Público**, los Stickers muestran únicamente tu material/acabado definido (sin círculos de color para el cliente) y lo incluyen automáticamente en el pedido y mensaje de WhatsApp.


## v5.59 — Emojis en Toda la Configuración de la App (Emprendimiento · Apariencia · Respaldo)
- **Respaldo:** `versiones/v5.59-emojis-en-configuracion/`
- **Cambios:**
  - Agregados emojis limpios y coherentes en las 3 pestañas de **Configuración** (`🏢 Emprendimiento · 🎨 Apariencia · ☁️ Respaldo`) y en cada fila/burbuja: `⚙️ Máquinas`, `✨ Servicios`, `🏷️ Reglas`, `👤 Perfil y contacto`, `🧾 Envío cotización`, `💱 Divisa`, `🔐 Seguridad / Acceso`, `🌗 Modo visual`, `🎨 Tema personalizado`, `🌌 Efecto de fondo`, `✨ Partículas`, `💾 Respaldo` (con `📤 / 📥 / 🧹 / 🗑️`) y `🛡️ Estabilidad y diagnóstico`.

## v5.60 — Catálogo sin secciones fijas, Stock visual con tarjetas, paleta de colores en círculos, categorías personalizadas y botones `+ Agregar`
- **Catálogo Público 100% limpio**: eliminadas por completo las 4 secciones fijas (*Grabado Láser*, *Impresión 3D*, *Stickers*, *Servicios*) tanto del grid como del detalle del producto; en modo editor aparece únicamente un bloque superior con **+ Agregar producto** y **✨ + Agregar servicio**, y los artículos se agrupan solo por las categorías que tú crees (o en un grid limpio si no asignas categoría).
- **Categorías propias en Stock y Productos**: selector `Categoría` con botón `+ Agregar` para que tú elijas libremente el nombre de cada categoría y se sincronice automáticamente con el Catálogo Público.
- **Paleta visual de colores en círculos en Stock**: 24 tonos listos para tocar (selección múltiple en círculos) más botón **+ Agregar color** con rueda cromática y nombre propio; todos los colores elegidos aparecen como círculos en Stock y en el Catálogo Público.
- **Botón `+ Agregar` en cada selector de opciones**: disponible en Categoría, Formato de medición (`Piezas / Artículos`, etc.), Tamaño / medida disponible, Unidad, Tamaño de hoja, Tipo / acabado de hoja, Tipo de carrete, Material de filamento y Tipo de papel / vinil (Stickers), con burbujas One UI centradas y sin textos de ejemplo.
- **Nueva vista visual de Stock**: reemplazó la tabla comprimida por una cuadrícula moderna de tarjetas One UI con miniatura de foto/monograma, estatus, etiquetas de categoría y medidas, fila de círculos de color, barra de salud, precio de costo vs catálogo y controles rápidos `− [qty] +` / `✎ Editar`.

## v5.61 — Tipo de cotización personalizable, Acciones rápidas con emojis, Finanzas unificadas (Gastos + Por cobrar), Banner borde a borde animado, fix carrusel y Modo Mantenimiento
- **Nuevo tipo de cotización personalizable**: agregado botón `+ Agregar` junto a *Tipo de cotización / cálculo* al crear o editar máquinas para dar de alta tus propios modelos.
- **Emojis en Acciones rápidas**: actualizados los accesos rápidos con emojis limpios y directos (`✏️`, `🔗`, `⚡`, `📦`, `🔌`, `⚙️`).
- **Finanzas unificadas (Gastos + Por cobrar)**: la pestaña `Gastos` ahora se llama **Finanzas** e integra de forma limpia y sin choques **💸 Gastos**, **💳 Por cobrar** (con su indicador de saldos pendientes), **🔁 Fijos** y **📊 Análisis** en un solo lugar.
- **Banner de anuncios borde a borde + animaciones**: el banner debajo del carrusel ahora corre de extremo a extremo de la pantalla con efectos seleccionables (*✨ Brillo deslizante*, *➡️ Texto continuo en movimiento*, *🌌 Onda luminosa*, *💫 Pulso sutil* o *Sin animación*).
- **Fix para eliminar fotos del carrusel**: corregido el error (`openConfirm` → `confirmAction`) y `z-index` de confirmación, además de un gestor visual de fotos activas dentro del modal **Fotos del carrusel**.
- **Botón para apagar el catálogo (Modo Mantenimiento)**: 100% configurable (encendido/apagado, imagen propia con recorte CDN, título, mensaje, horario aproximado de regreso y botón opcional de WhatsApp), con vista previa de cliente y barra de aviso para el administrador.

## v5.62 — Botón `+ / ✎` (Agregar y Editar) en todos los selectores, gráfica circular de desgaste + foto en insumos, y cero parpadeo al abrir el catálogo
- **Agregar y Editar (`+ / ✎`) en TODOS los selectores**: el modal de opciones ahora permite tanto agregar opciones nuevas como renombrar, eliminar o restaurar las existentes en cada selector de toda la app (Cotizador, Stock, Insumos, Productos, Máquinas, Gastos, Fijos, Abonos, Clientes y Compras futuras).
- **Insumos (consumibles) con gráfica circular de desgaste y foto de referencia**: ahora puedes subir foto de referencia también para insumos (filamentos, viniles, hojas y consumibles), y cada insumo se muestra en tarjeta One UI con su miniatura, **gráfica circular SVG de desgaste/restante (%)**, consumo exacto y controles rápidos `− / +`.
- **Eliminado el parpadeo de fondo al compartir el link del catálogo**: arranque instantáneo en paralelo con Supabase, cortina de carga neutra para visitantes nuevos hasta aplicar el tema real publicado, y caché de arranque visual (`nothink_pub_boot_v1`) para pintar el fondo exacto desde el frame 0 en recargas y visitas siguientes.

## v5.63 — Burbujas con texto perfectamente acomodado, combinaciones y extras rápidos editables, acción de clic en banner, cambio de tema sin parpadeo y emojis en Dashboard
- **Burbujas y drawers 100% pulidos**: corrección integral de márgenes, `min-width: 0`, `overflow-wrap`, colapso automático a 1 columna en pantallas angostas (`<=460px`), espacio libre para el botón `✕` y alineación limpia en encabezados, switches y botones de acción.
- **Botón `+ / ✎` en Combinaciones rápidas y Adicionales rápidos**: ahora puedes crear, renombrar, cambiar colores/precios, eliminar o restaurar tanto las **Combinaciones rápidas** del banner como los **Adicionales rápidos** del asistente de servicios.
- **Acción configurable al hacer clic en el Banner**: elige exactamente qué ocurre al tocar el banner (*Sin acción*, *💬 Abrir WhatsApp* con mensaje propio, *🌐 Abrir enlace externo*, *📦 Abrir un producto o servicio*, *🎁 Ir a Combo especial* o *📍 Ir a contacto y opiniones*) con texto personalizable del botón.
- **Cambio de tema sin parpadeo**: `setTheme`, `setBg`, `setPubBg`, `setPubBgIntensity` y la actualización remota del catálogo ahora usan cambio atómico en un solo frame (`runSmoothThemeSwap`), evitando parpadeos al cambiar de paleta o fondo.
- **Emojis en Dashboard**: integrados en el hero (`📈`, `💰`, `💳`), los 4 cuadros pastel (`🧮`, `💳`, `📦`, `💸`), Compras e inversiones (`🎯`), Analítica (`📊`, `👀`, `🛍️`, `💬`) y Telemetría (`⚡`, `🕒`).

## v5.64 — Estación y opción `🛍️ Sin máquina / Proveedor` (DTF, reventa y artículos comprados) + Origen en Stock
- **Nueva estación `🛍️ Proveedor / Sin máquina` en el Cotizador**: tarjeta pastel durazno en el Paso 1 con cálculo en **$0 máquina · $0 luz · $0 desgaste**; suma únicamente el costo de compra/stock del artículo, personalización externa/DTF/empaque, tu mano de obra de armado/diseño, logística y margen de ganancia.
- **Acceso directo a Stock y DTF en Paso 2**: muestra tus productos y artículos de Stock asignados a *Proveedor / Sin máquina*, acceso 1-toque a **🎨 DTF con proveedor** y cotización libre de proveedor.
- **Origen del artículo en Stock (`🏠 Producción propia` vs `🛍️ Comprado / Proveedor`)**: etiqueta cualquier artículo comprado (esferas, llaveros, termos, cuadros, etc.) tanto si lo personalizas con una de tus máquinas como si va 100% sin máquina, con badge `🛍️ Proveedor` en las tarjetas de Stock y filtro dedicado en Inventario y Finanzas.

## v5.65 — Supabase única fuente de verdad, Apartado Maestro, Cotizador dinámico escalable y limpieza de Proveedor/Servicios/Mantenimiento
- **Sincronización y persistencia (Supabase manda)**: cola de guardado inmediato (`350 ms` debounce) sin pérdida ni sobreescrituras, reintento automático al recuperar conexión, revalidación fresca (`no-store`) al cambiar de vista/volver a la pestaña/abrir catálogo sin reiniciar la navegación (`refreshAllViewsInPlace`), Service Worker en modo network-only con respaldo offline y botón discreto **`🔄 Sincronizar`** en la cabecera del panel y del catálogo (modo admin).
- **Apartado Maestro (`Configuración → ⚙️ Apartado Maestro`)**: parámetros globales del cotizador (mano de obra, luz CFE, margen base, merma %, empaque y entrega base, recargo urgencia %, gastos fijos prorrateados por hora productiva, regímenes SAT editables y comisión de terminal bancaria %) + gestión completa de máquinas con switch **Activa / Inactiva**, **costo de compra / vida útil** y **depreciación automática por hora**.
- **Cotizador dinámico escalable**: nuevo acordeón **Ajustes financieros y extras** prellenado desde el Maestro y sobrescribible por cotización; fórmula completa con materia prima, merma, empaque/entrega, uso de máquina, depreciación, luz, mano de obra, gastos fijos prorrateados, urgencia, descuento, impuestos SAT y gross-up de comisión terminal (desglose solo interno).
- **Cotizador ↔ Catálogo estricto**: cada máquina muestra únicamente sus propios ítems del catálogo + **+ Agregar producto** (sin trabajos libres). **Proveedor** y **Servicios** quedaron separados en su propia sección **Otros módulos**.
- **Módulo Proveedor limpio**: muestra solo productos de proveedor + **+ Agregar producto**, y al cotizar únicamente **Costo de compra**, **Distancia**, **Gasolina**, **Margen de ganancia** y **Resumen** (sin máquinas ni DTF mezclado).
- **Asistente de servicio limpio**: eliminada la sección **Plantilla rápida** y la tarjeta **Servicio libre**.
- **Contador en 0**: al abrir una máquina o producto en el Cotizador, **Cantidad (pzs)** inicia en `0` (permitiendo bajar a `0` y validando `> 0` al guardar venta).
- **Resumen sin técnica ni máquina**: tanto en Proveedor como en Cotizador (vista previa, WhatsApp, Ticket Digital y Cotización Formal) se ocultan nombres de máquinas y técnicas.
- **Mantenimiento**: botón de WhatsApp rediseñado en píldora verde con ícono SVG y eliminada la opción de subir imagen en el modal.


## v5.66 — Sincronización blindada contra sobreescritura, Dashboard Obsidian móvil, Acciones rápidas y Configuración vectorial
- **Sincronización segura (Supabase única fuente de verdad)**:
  - Corregido `#btnQuickCloudSync` (`Sincronizar ahora` en Respaldo), que antes ejecutaba `cloudPushAll(false)` (empujando datos locales vacíos hacia Supabase) en lugar de `manualCloudSync()`.
  - Agregada guardia `cloudInitialPullDone` + `isLocalDbEmpty()` para impedir que un dispositivo recién abierto o vacío (6 KB) sobrescriba datos reales en Supabase; ahora siempre descarga primero.
  - Si `nothink_workspaces` está vacío o sin productos pero `nothink_public_catalog` sí tiene artículos publicados, hidrata automáticamente desde el catálogo público.
  - `manualCloudSync()` muestra ahora un resumen visible tras sincronizar con la cantidad de registros descargados de Supabase (`productos · stock · cotizaciones · clientes`).
- **Dashboard Obsidian móvil**:
  - Paleta oscura limpia `#090B0E` / `#11151C` con borde sutil `rgba(255,255,255,0.06)`, texto `#F4F6F9` / `#8B95A5` y acentos radiales sutiles (~6% opacidad) en las 4 tarjetas (`#38BDF8`, `#FBBF24`, `#34D399`, `#F87171`).
  - Movidos el selector de periodo (`7d` / `30d`) y la recarga/sincronización a la cabecera superior (`#oneuiHeader`).
  - Eliminada duplicidad de **Por cobrar** (sustituido dentro de la tarjeta principal por **Pedidos activos**) y acción única `+` en **Compras e inversiones**.
  - Aumentado `padding-bottom` con `env(safe-area-inset-bottom)` para evitar que el contenido inferior quede oculto tras la barra fija.
- **Acciones rápidas (`⋮`)**:
  - Iconos vectoriales minimalistas uniformes en los 6 atajos diarios (*Nueva cotización*, *Nuevo producto*, *Copiar enlace*, *Compra / stock*, *Gasto o cobro*, *Sincronizar nube*), etiqueta **Tema** junto al botón de claro/oscuro, enlace rápido **Sincronizar** junto al pie de versión y retiro de *Nueva máquina* (Configuración) y *Mantenimiento* (Configuración con confirmación previa).
- **Burbuja `Modo visual` / Apariencia**:
  - Eliminados emojis en botones de selección, altura uniforme de `42px` sin saltos de línea (`Elevado Suave`, `Contorno Fino`), estética Obsidian compacta y cierre limpio sin capas residuales.
- **Configuración vectorial y Zona de peligro**:
  - Iconos SVG uniformes en las pestañas y filas de *Emprendimiento*, *Apariencia* y *Respaldo*.
  - Subtítulos acortados para evitar cortes en móvil; agregada fila **Modo mantenimiento** con confirmación previa.
  - En *Respaldo*, **Sincronizar ahora** es la acción principal, **Publicar en GitHub** quedó plegado/discreto y **Limpiar registros** / **Empezar de cero** se separaron en una **Zona de peligro** con doble confirmación.


## v5.67 — Cotizador ↔ Catálogo sincronizados por máquina y Configuración del catálogo Obsidian vectorial
- **Alta de productos sincronizada (Catálogo ↔ Cotizador ↔ Supabase)**:
  - `saveProduct()` guarda ahora `machineId` y `machineName` junto con `tech`, validando siempre que la máquina seleccionada exista en `#pTech` para evitar que un producto caiga por error en otra estación.
  - Nuevo helper `matchProductToMachine(p, m)` usado tanto al contar productos por máquina (`renderStep1Machines`) como al filtrar la lista (`renderStep1Products`), manteniendo intacta la separación de **Proveedor** y **Servicios**.
  - Nuevo helper unificado `syncAllCatalogConsumers()` que refresca de inmediato catálogo, cotizador, combos, servicios, conteos y dashboard al crear, editar o eliminar productos, combos, servicios o máquinas.
  - `route('quote')` ahora refresca tarjetas de máquinas y productos; `openStation()` revalida datos frescos desde Supabase en segundo plano sin pisar cambios locales pendientes.
- **Configuración del catálogo (`#pubAdminToolsModal`)**:
  - Estructura en 3 bloques flexibles: cabecera fija, lista con scroll interno y pie fijo (**Cerrar** / **← Ir al Panel Admin**) con `env(safe-area-inset-bottom)` para que el contenido final nunca choque con los botones ni la barra inferior.
  - Reemplazados todos los emojis por iconos vectoriales SVG de trazo uniforme (`stroke-width="1.85"`) en estética Obsidian (`#11151C`, borde `rgba(255,255,255,0.08)`, texto `#F4F6F9` / `#8B95A5`).
  - Subtítulos acortados y con ajuste de línea natural (`white-space: normal`) para evitar cortes con `...` en móvil.
  - **Apagar / encender catálogo** ahora solicita confirmación previa (`confirmOpenMaintenance()`).
  - En el modal de Nube (`#cloudModal`), la acción principal unificada es **Sincronizar ahora** (`manualCloudSync()`) para mantener catálogo, dashboard y cotizador alineados.


## v5.68 — Sincronización Catálogo → Cotizador, refresh único, header unificado, toast sin desborde, toggle 7d/30d y reordenar/borrar en catálogo
- **Catálogo ↔ Cotizador**: al guardar o regresar del catálogo se refrescan máquinas, conteos y tarjetas del cotizador (`renderStep1Machines()` + `renderStep1Products()`), mostrando también la categoría asignada (`.stp-cat`) en las tarjetas del cotizador.
- **Reordenar y borrar productos/servicios en Catálogo**: nuevos botones `◀` y `▶` (`movePubProduct`) dentro de `.pp-adm-row` para cambiar de lugar productos y servicios dentro de su grupo guardando `sortOrder` en Supabase, más botón de papelera (`delProduct` / `delInv`) en tarjetas de productos, servicios y artículos de stock.
- **Refresh único en Acciones rápidas**: eliminados `#shSyncBtn`, `#pubAdmSyncBtn` y `#hdrAnRangeBtn`; el único botón de refresh rápido queda junto a la versión (`#sfSyncBtn`) en el pie de Acciones rápidas con indicador de cambios pendientes y animación de giro.
- **Configuración en Acciones rápidas**: el 6.º acceso de la cuadrícula ahora abre directamente **Configuración**.
- **Toast sin desborde**: `.tst` ahora se adapta al ancho móvil con `max-width`, `white-space: normal`, `overflow-wrap: anywhere` y posición limpia sobre la barra inferior.
- **Cabecera interna igualada al Catálogo**: `#oneuiHeader` comparte `min-height: 64px`, `backdrop-filter: blur(22px)`, borde inferior sutil y fondo translúcido Obsidian (`rgba(9,11,14,0.82)`).
- **Toggle único `7d` ↔ `30d`**: `#dbAnRangeBadge` en **Analítica del catálogo** ahora es un botón interactivo único que alterna entre `7d` y `30d`.


## v5.69 — Sin "Agregar producto" en Cotizador y nueva opción "Cotizar fuera de catálogo"
- **Eliminadas las tarjetas de alta en el Cotizador**: quitados **Agregar producto** (máquinas y Proveedor) y **Agregar servicio** (Servicios) dentro de `renderStep1Products()` para que todos los productos y servicios se den de alta exclusivamente desde el Catálogo al editarlo.
- **Nueva opción `Cotizar fuera de catálogo`**: disponible en máquinas, Proveedor y Servicios (`pickStep1Product('custom')`) con icono SVG vectorial minimalista en estética Obsidian; abre el Paso 3 con **Inventario / Margen** desplegado (`#qProd` limpio sin nombres de máquinas, cantidad en `0` y tarifas del Apartado Maestro aplicadas) sin guardar el trabajo en el catálogo.
- Si **Servicios** aún no tiene servicios dados de alta, se muestra un acceso limpio **Ir a editar catálogo**.


## v5.70 — Acciones rápidas en 1 columna y corrección de cabecera superior en Inicio
- **Acciones rápidas (`#mobQuickSheet`) en 1 sola columna**: cuadrícula cambiada a `1fr` con filas compactas de `54px`, chevron `›` a la derecha y títulos/subtítulos completos sin truncar con `...` (más ajuste limpio de la fila Moneda/Tema en pantallas `<=360px`).
- **Cabecera superior en Inicio sin desborde**: resuelto el conflicto con la regla antigua `body.on-dash .oneui-top.atb { display: block!important }`; ahora `#oneuiHeader` conserva `display: flex`, `box-sizing: border-box`, avatar cuadrado redondeado de `34px` y título de `16px` idénticos a la cabecera del Catálogo (`.tb.ptb`), además de blindar `.sh-dash`, `.db-hero` y `.db-hero-pill` contra desborde horizontal en móvil.


## v5.71 — Rediseño integral del Cotizador Universal Obsidian (Pasos 1, 2, 3 y 4)
- **Paso 1 (Estaciones Obsidian + `Cotización libre` + Historial)**:
  - Nuevos chips vectoriales **Historial** (`#qHistBtnCnt`) y **Apartado Maestro** sin emojis.
  - **Otros módulos** ahora incluye 3 tarjetas: **Proveedor**, **Servicios** y **Cotización libre** (`openFreeUniversalQuote()`, directa al Paso 3 para cotizar cualquier producto, servicio o maquila).
  - Estética Obsidian limpia (`#11151C`, borde `rgba(255,255,255,0.06)`, texto `#F4F6F9` / `#8B95A5`, acentos radiales sutiles) y sin mayúsculas forzadas.
- **Paso 2 (Filas horizontales compactas Obsidian + Buscador + Categorías)**:
  - Botón destacado superior **`Cotizar fuera de catálogo`** (`#qOffCatTopBtn`).
  - Buscador (`#qStep2Search`) y chips dinámicos por categoría (`#qStep2Cats`).
  - Tarjetas rediseñadas como filas horizontales compactas (`.q-s2-row`) con miniatura cuadrada `54×54`, nombre/categoría/stock/entrega y precio base a la derecha.
- **Paso 3 (Motor Universal, Servicios reales con extras y Procesos combinables)**:
  - Bloque principal **Inventario / Margen** siempre abierto al entrar al Paso 3 (y **Material / Costos** abierto automáticamente en *Proveedor*, *Servicios* y *Cotización libre*).
  - Corregido el flujo de **Servicios**: mantiene `tech = "service"` (`$0` máquina/luz/desgaste base), carga la tarifa base y las casillas de **extras reales** (`#blk-service-dyn`) con opción **`+ Agregar extra`**.
  - Nuevo acordeón combinable **`Procesos o máquinas adicionales`** (`#accQExtraProc`): permite sumar otra de tus máquinas (calcula tarifa, depreciación y luz del Maestro) o maquila externa (monto por pieza o fijo).
  - Corregido el enlace roto `setTab('costs')` → **Abrir Apartado Maestro** y eliminados emojis residuales (`♻️`, `✂️`, `📄`).
- **Paso 4 (Resumen Obsidian + `Guardar cotización` y `Confirmar venta`)**:
  - Agregado **`Guardar cotización`** (`saveQuote(false)`) junto a **`Confirmar venta`** (`saveQuote(true)`) en `#qSummaryModal`: guarda cotizaciones pendientes sin descontar stock hasta que se confirmen en 1 toque desde el Historial (`wantDeduct`).
  - Renglón privado **Procesos adicionales** (`#oExtraProc`) únicamente en el desglose interno.
  - Acabado Obsidian limpio en `#qSummaryModal`, `.q-step-pill` y `.q-dock-home`.


## v5.72 — Impresora Epson como máquina propia, Cricut universal con switch "Sumar impresión previa", nombres breves y switches/checks Obsidian
- **Impresora Epson como máquina propia (`calcType: "print"`)**: añadida a `seed.machines` y por migración segura `_v572AddPrinter` (si aún no existía). Reutiliza el cálculo por hoja (`#blk-epson`) con su propia tarifa, depreciación y luz, ocultando las opciones de corte cuando cotizas solo impresión.
- **Cricut universal sin límite de 3 opciones**: eliminadas las 3 pestañas fijas de Paso 2 (`Impresión EPSON | Vinil de corte | Impresión DTF`). Dentro de **Materiales** en Paso 3 ahora eliges con total libertad **Por medida / rollo**, **Por hoja / pliego** o **Por pieza / libre**, más el switch de 1 toque **`Sumar impresión previa`** (`#qCricutUsePrint`) que conecta automáticamente los costos de tu **Impresora Epson** (hojas, tinta, equipo y corte Kiss-cut / Die-cut / a pulso). **DTF** permanece en Proveedor y **Sumar proceso**.
- **Nombres claros y descripciones muy breves** en Paso 2 y Paso 3: **Elige qué cotizar**, **Cotizar trabajo libre** (*Fuera de catálogo*), **Producto y ganancia** (*Cantidad y margen*), **Materiales** (*Insumos y medidas*), **Tiempo y equipo** (*Máquina y mano de obra*), **Sumar proceso** (*Otra máquina o maquila*), **Extras y cobro** (*Empaque, SAT y terminal*) y **Cliente y entrega** (*Anticipo, fecha y envío*).
- **Switches deslizables y checks Obsidian**: reemplazadas las casillas nativas por switches deslizables (`input.nt-sw`, `#38BDF8` activo) para funciones y casillas redondeadas (`#34D399` con palomita SVG) para listas y extras.


## v5.73 — Botones `+ / ✎` en todas las opciones del Cotizador, asistentes en "Extras y cobro" y switches unificados
- **Agregar, editar, quitar y restaurar (`+ / ✎`) en todos los grupos de botones del Cotizador**:
  - **Caras / modo de grabado** (`laserModes`: *1 cara (×1)*, *2 caras (×2)*, *Grabado profundo (×1.5)*).
  - **Corte después de imprimir** (`cutModes`: *Kiss-cut*, *Die-cut*, *Corte a pulso (0 min)*).
  - **Depilado** (`weedingLevels`: *Fácil (5 min)*, *Medio (12 min)*, *Detallado (25 min)*).
  - **Margen de riesgo 3D** (`tdRisks`: *0%*, *5%*, *10%*, *15%*).
  - **Extras rápidos por pieza 3D** (`tdExtras`: *Argolla ($6)*, *Imán ($8)*, *Lijado / pintado ($25)*).
- **Asistentes interactivos en `Extras y cobro` (`#finAssistModal`)**:
  - Botón **`Asistente`** en **Empaque y entrega**, **Merma / desperdicio**, **Descuento seguro** (muestra el descuento máximo antes de `$0` ganancia), **Urgencia**, **Impuestos SAT**, **Comisión terminal** (presets reales México + IVA de la comisión) y **Gastos fijos mensuales / hora**.
  - Incluye opción **`Aplicar y guardar base`** para actualizar también el Apartado Maestro en 1 toque.
- **Corrección global de switches deslizables (`.sw` y `input.nt-sw`)**:
  - Riel y contraste blindados en modo oscuro (`rgba(255,255,255,0.14)` apagado / `#38BDF8` encendido con pulgar `#FFFFFF`) y modo claro, dimensiones fijas (`44×24px` estándar y `36×20px` compacto) para que ningún switch se aplaste, estire o desaparezca.
  - Además, se reforzó `#stProdGrid.q-s2-list { display: flex!important }` para que la lista horizontal del Paso 2 jamás sea pisada por la regla antigua de cuadrícula.

## v5.74 — Rediseño integral Pop-Craft / Neo-Brutalist (inspirado en pinguinoscustom.cl)
- **Identidad visual unificada (Catálogo Público + Panel interno)**:
  - Nuevo sistema de diseño táctil Neo-Brutalist con tipografías **`Archivo`** (display y cuerpo) y **`JetBrains Mono`** (etiquetas `[ EYEBROW ]`, precios, especificaciones y pie).
  - Modo claro por defecto (blanco con trama sutil de puntitos, superficies crema `#F7F5F0`, tinta y bordes `2px` en `#16130F`, amarillo `#F2C230`, coral `#F26A4B`, cian `#15A5C8` y sombras sólidas sin difuminado) + contraparte **Oscuro Neo-Brutalist** (`#111110` / `#171614` con bordes claros y acentos amarillo/coral).
  - Migración única `_v574PopCraft` en `load()` y arranque `#prePaint` actualizado para evitar parpadeos al abrir `https://nothink.cc`.
- **Catálogo Público (`nothink.cc`)**:
  - **Hero coral** full-bleed con patrón geométrico sutil, título tipo *sticker* en 2 líneas, botones píldora (`Ver productos ↓` y `Cotizar por WhatsApp`) y **tarjetas enmarcadas `4:5`** conectadas a tu carrusel de portada (con respaldo automático a productos del catálogo o tarjeta de marca).
  - **Tira de datos clave** sincronizada en vivo con tu configuración (anticipo, entrega estimada, vigencia de precios con clic directo y pedidos).
  - **Tarjetas de producto Pop-Craft**: foto `4:5` limpia sin texto encima, franja blanca inferior con nombre, precio en monospace dorado, anticipo/entrega y botón píldora `Ver y cotizar →`.
  - **Banda celeste (`#DFF4FB`)** dedicada automáticamente a **Servicios y rentas**.
  - **Bloque "¿Cómo funciona tu pedido?"** en 2 columnas (pasos numerados con círculos amarillos + tarjeta CTA de WhatsApp) y **footer editorial** con texto de gradiente animado y barra inferior `#16130F`.
- **Panel interno (Neo-Brutalist funcional)**:
  - Cabecera sólida, barra inferior `#shPillBar` con pestaña activa amarilla, burbujas/modales y switches `.sw` / `.nt-sw` con borde `2px`, Dashboard KPI con tonos pastel suaves en claro y alto contraste en oscuro, y Cotizador/Stock/Configuración con el mismo ADN táctil sin afectar flujos ni datos.

## v5.75 — Paso 1 pastel, 6 bloques separados en cotizador, ventas manuales y arranque público sin flash
- **Paso 1 en color pastel (máquinas y "Otros módulos")**:
  - Todas las tarjetas de **Estaciones** y **Otros módulos** (*Proveedor*, *Servicios* y *Cotización libre*) ahora lucen tonos pastel diferenciados (`sky`, `mint`, `bone`, `lav`, `peach`, `yellow`) con borde `2px #16130F`, sombra dura y variantes pastel oscuras cuando el modo oscuro está activo.
- **Detalles de cotización separados y numerados (`1`–`6`)**:
  - Cada uno de los 6 bloques (**1 · Producto y ganancia**, **2 · Materiales**, **3 · Tiempo y equipo**, **4 · Sumar proceso**, **5 · Extras y cobro** y **6 · Cliente y entrega**) ahora es una tarjeta Neo-Brutalist independiente con mayor separación (`16px`), círculo numerado amarillo, encabezado pastel propio y sin opacidad reducida en los bloques vecinos.
- **Ventas manuales en el Dashboard ("Ventas de este mes")**:
  - Nuevos botones **`+ Registrar venta`** y **`Ver ventas (N)`** en la tarjeta principal del Dashboard (el pill de meta sigue abriendo la meta mensual).
  - Modal centrado `#manualSaleModal` para registrar, editar y eliminar ventas manualmente con autocompletado del catálogo, cálculo de utilidad, opción *Liquidado* o *Con anticipo / Por cobrar* (creando/actualizando automáticamente el saldo en Cobros) y sincronización total con Supabase.
- **Eliminado el micro-flash de datos viejos al cargar el catálogo público**:
  - `#prePaint` activa la cortina `#pubBootCurtain` (`visibility:hidden` en `.shell`) para toda visita pública alojada (`nothink.cc`), invalida cachés previas a `v575`, agrega anti-caché `&_t=` al fetch REST de Supabase y solo levanta la cortina *después* de que `renderPublicAll()` pinta los datos frescos.

## v5.76 — Apariencia 100% en vivo, pulido visual de Resumen/Configuración y Modo edición inconfundible
- **Apariencia completamente funcional en vivo**:
  - Eliminados los `!important` en las variables CSS base de `v5.74` (`--a`, `--a2`, `--bg`, `--s`, etc.) y el fondo de puntitos forzado en `body`, para que todos los controles de **Apariencia** respondan de inmediato: **Modo visual**, **Estilo de cuadros** (*Glass Blur*, *Sólido Mate*, *Cristal Ultra*, *Contorno Fino*, *Elevado Suave*), **Sombra de cuadros** (*Ninguna*, *Sutil*, *Media*, *Profunda*), **Tema personalizado** (incluyendo el nuevo preset **Pop Craft**), **Efecto de fondo** (9 atmósferas + **Puntitos Pop-Craft** + **Minimal** con intensidad), **Partículas** y **Modo independiente del catálogo**.
  - Migración única `_v576AparienciaLive` manteniendo **Pop Craft / Sólido / Media / Puntitos** por defecto.
- **Correcciones visuales de alineación y bordes**:
  - **Resumen de cotización (`#qSummaryModal`)**: eliminado el borde doble y el texto pegado a las orillas de `.q-ticket-card`, con tarjeta crema de total y acordeón interno bien espaciado.
  - **Configuración (`Emprendimiento`, `Apariencia` y `Respaldo`)**: filas limpias dentro de `.oui-grp` sin bordes gruesos duplicados, pestañas `#setStrip` sincronizadas con el color del tema y acordeones ordenados.
  - **Burbuja de Apariencia (`#apModal`)**: iconos de modo claro/oscuro, tarjetas de estilos/fondos/festividades y margen derecho del botón cerrar (`✕`) corregidos para que no se corte la sombra.
- **Modo edición del catálogo inconfundible (`#pubEditModeRibbon`)**:
  - Nueva barra superior fija amarilla **Modo edición activo** con indicador pulsante coral y accesos rápidos (`+ Producto`, `+ Servicio`, `⚙ Opciones` y `Listo ✓`).
  - Lápiz superior activo en coral, bordes punteados corales alrededor de cada tarjeta editable y botones de edición/alta resaltados.

## v5.77 — Sombras del tema unificadas, títulos de Configuración visibles y Modo Oscuro Obsidian
- **Sombras 100% del color del tema (cero negro y cero difuminadas mixtas)**:
  - Redefinidos `--pc-sh-sm`, `--pc-sh-md`, `--pc-sh-lg` y `--pc-sh-acc` usando exclusivamente `rgba(var(--ar), ...)` y `color-mix(in srgb, var(--a2) ...)` en los 4 niveles (*Ninguna*, *Sutil*, *Media*, *Profunda*).
  - Unificado en tarjetas, botones, modales, barra inferior, catálogo y cotizador para que no se mezclen sombras negras ni difuminadas.
- **Títulos e íconos de Configuración (`#setStrip` / `.mac-strip`) corregidos**:
  - Eliminado el contorno exterior grueso que envolvía las 3 pestañas y garantizado el contraste de texto e ícono (`color: var(--a-fg)!important; stroke: var(--a-fg)!important`) en la pestaña activa (**Emprendimiento**, **Apariencia**, **Respaldo**) y en todos los botones/pills activos.
- **Modo Oscuro Obsidian elegante**:
  - Rediseñado con base `#090B0E` / `#11151C` / `#161C26`, bordes finos matizados con tu tema (en lugar de bordes blancos duros), acentos radiales sutiles en Dashboard y Cotizador, switches oscuros nítidos y Hero/Servicios/Footer del catálogo público en oscuro moderno.

## v5.78 — Bordes 100% unificados según Configuración y Asistente por sección en Cotizador
- **Bordes unificados en toda la app (sin bordes negros mezclados)**:
  - Definidos `--pc-bd-w`, `--pc-bd-col` y `--pc-sub-bd` para los 5 estilos de **Estilo de cuadros** (*Suave*, *Glass Blur*, *Cristal*, *Sólido Mate* y *Contorno Fino*) en modo claro y oscuro.
  - Todas las tarjetas principales (Dashboard, **Compras e inversiones**, **Analítica**, máquinas, **Otros módulos**, Configuración, modales y catálogo) y todas las sub-tarjetas/íconos/etiquetas/inputs obedecen exactamente el mismo diseño de borde elegido.
- **Cotizador — Asistente guiado de 1 sección a la vez (`#qSecNav` + `#qSecFooter`)**:
  - Las 6 secciones de **Detalles de cotización** (*Producto*, *Materiales*, *Tiempo / Mano de obra*, *Proceso*, *Extras* y *Cliente*) ahora se muestran **una por una** para llenar cada paso con total claridad.
  - Barra horizontal superior de pestañas numeradas con el resumen en vivo de cada sección, estado completado (`✓`), contador `1 / 6` y botones **`← Anterior`** / **`Siguiente →`** (hasta **`Ver resumen →`**).

## v5.79 — Medidor animado de ventas, cotizador neutro, componentes unificados, Cotización Formal y Ticket Digital
- **Dashboard — Indicador visual animado de ventas del mes**:
  - Agregado punto de pulso activo, **anillo SVG circular animado** (`#shGoalRing` / `#shGoalRingPct`) con el porcentaje de la meta, mensaje dinámico de avance (`#shGoalMsg`) y barra con efecto de barrido luminoso (*shimmer*) y marcas `0% · 25% · 50% · 75% · 100%`.
- **Cotizador — Encabezados neutros (sin colores arcoíris)**:
  - Quitados los tonos pastel distintos de los 6 encabezados (`#accQEss`–`#accQCli`), unificados en superficie neutra limpia acorde al tema con badge numérico del color del tema.
- **Unificación visual de controles rezagados**:
  - Corregidos `.nt-sw-card`, `.chk-card`, switches (`.sw` / `input.nt-sw`, sin halo ni pulgar negro duro), checkboxes, botones **Asistente** (`.alnk`), `.tq2`, `.q-sub-acc`, `.info-pill`, `.q-sticky` y sliders (`.rng`) para que todo obedezca el tema elegido.
- **Cotización Formal y Ticket Digital corregidos**:
  - **`@media print` blindado**: fuerza fondo blanco, oculta todas las capas de la app/modales y aplica colores legibles de alto contraste (`--p-acc`), evitando partes en blanco o desalineadas; espera la carga del logo/QR antes de abrir impresión.
  - **Ticket Digital (`downloadQuoteJpeg` / `renderQuoteJpegCanvas`)**: soporte `crossOrigin="anonymous"`, contraste automático del encabezado según el tema, exportación segura con `toBlob` + `toDataURL`, enlace añadido al DOM antes de `.click()` y reintento automático sin logo si el navegador bloquea el canvas por CORS.

## v5.80 — Barra del cotizador unificada, alineación Paso 2, apartados minimizados y emojis en toda la app
- **Barra inferior del cotizador (`#qStepDock`) unificada con `#shPillBar`**:
  - Ahora `.q-dock-home` y `.q-step-pill` usan exactamente el mismo fondo, borde (`--pc-bd-col`), desenfoque y sombra del tema que la barra principal, con pestaña activa en `var(--a)` y texto de alto contraste.
- **Alineación pulida en Paso 2 / Sección 1 (`Producto y ganancia`)**:
  - Mejorados el espaciado y divisores de `.q-ess-strip` (*Precio unitario*, *Tu costo real*, *Tu ganancia*), la alineación y bordes de `.q-step-qty` (`−` / cantidad / `+`), el campo de margen y la separación superior del deslizador.
- **Apartados llenados minimizados (`número + emoji`)**:
  - En la barra superior `#qSecNav` del cotizador, cada sección que vas completando se minimiza automáticamente mostrando solo **número + emoji** (ej. `1 📦`, `2 🧱`) con tooltip y clic para volver a abrirla.
- **Emojis en toda la app**:
  - Reemplazados los íconos SVG lineales por emojis claros y proporcionados (`.nt-em`) en cabeceras, Dashboard, Cotizador, máquinas (`MACHINE_ICONS`), Configuración, Apariencia, Catálogo Público, **Configuración del catálogo**, barra inferior y **Acciones rápidas**.

## v5.81 — Bordes unificados en toda la app + Gestión completa de Mis máquinas
- **Cero bordes negros sueltos**:
  - Actualizados `--gb`, `--gbh` y `--a-btn-bd` para seguir en vivo el tema y **Estilo de cuadros** (`soft`, `glass`, `crystal`, `solid`, `outline`) en modo claro y oscuro.
  - Unificadas islas y tarjetas de **Inventario**, **Finanzas · Gastos y Cobros**, **Clientes** y **Acciones rápidas** (`.kp.kp-row3`, `.cli-top-card`, `.emp`, `.bud-wrap`, `.flt`, `.inv-kind-tabs`, `.mac-fpill`, `.sh-sheet-ico`, `.prow`, `.mac-card-wrap`, `.set-sub-card`).
  - Eliminada la cápsula exterior residual en `#expStrip` y `#catStrip`; corregido el contraste del texto en pestañas activas (`.inv-ktab.on`, `#shPillBar .sh-pbtn.on`, `.mac-fpill.on`).
  - Reemplazados los SVG restantes de las barras superiores de Inventario, Finanzas, Clientes y `#catStrip` por emojis `.nt-em`.
- **Gestión completa de Mis máquinas (`Apartado Maestro`)**:
  - Barra de salto rápido (`🛠️ Mis máquinas (N) ↓` + `+ Nueva máquina`) en la parte superior del modal.
  - Cada tarjeta de máquina incluye switch rápido de activar/desactivar y barra de acciones directa: **Editar** (drawer completo con ícono, tipo, costos, switch activo y botón eliminar), **Ajustes** (edición en vivo + insumos por máquina ahora visibles), **Duplicar** y **Eliminar** (con confirmación segura).
  - Capas `z-index` blindadas (`#empModal` 55, `#machineDrawer` 80, `#quickAddOptModal` 115, `#confirmModal` 130).

## v5.82 — Ganancia por producto en Inventario + Hero compacto y carrusel tipo barajas
- **Inventario con ganancia visible por producto**:
  - Cada tarjeta de **Stock (Catálogo)** ahora muestra una banda clara de **ganancia por unidad**, **% de margen** y **ganancia total del stock actual** (en verde cuando ganas, ámbar en punto de equilibrio y rojo si está por debajo del costo), o un aviso para fijar precio de venta si aún falta.
  - La vista en fila y el KPI **Capital en stock** también reflejan la ganancia estimada total.
  - Al crear o editar un producto en `#invDrawer`, se muestra una vista previa en vivo (`#invProfitPrev`) que se actualiza al cambiar existencia, costo o precio de venta.
- **Catálogo Público: Hero más compacto + Carrusel tipo barajas rotando constantemente**:
  - Se redujo la altura del encabezado superior (`.pub-hero-stage.pc-hero`) y de la tira de datos clave (`.pc-specs-strip`) tanto en escritorio como en móvil para mostrar antes los productos.
  - El carrusel ahora funciona como un **mazo de barajas en abanico 3D** (`.pc-deck-stage` / `.pc-deck-card`) que rota constantemente cada 3.2 s con animación fluida de carta saliendo hacia el lado y pasando al fondo del mazo, pausa al pasar el cursor, permite tocar la carta frontal para bajar al catálogo o las traseras/puntitos para girar al instante.

## v5.83 — Productos editoriales + Bloques destacados editables + Anti-caché blindado
- **Productos del Catálogo Público en formato editorial horizontal**:
  - Ahora cada producto y servicio se presenta en 2 columnas limpias (foto redondeada a la izquierda; título grande, valoración, viñetas con puntitos, precio grande, botón **Ver detalles** y enlace **Pedir por WhatsApp** a la derecha).
  - En móvil se apila elegantemente manteniendo todos los controles rápidos (`🔗`, `♡`, `⇄`) y el modo edición admin.
- **Bloques destacados 100% editables (`.pc-fband` + `#pubFeatureBandsModal`)**:
  - Nueva sección de bandas a todo lo ancho con tarjetas editables para stickers, tamaños, materiales, acabados o extras.
  - Accesible desde **Configuración del catálogo → Bloques destacados** y el botón rápido **`+ Bloque`** de la cinta de edición.
  - Permite crear (en blanco o con plantilla editable de stickers), editar títulos, textos, color de fondo (6 tonos), tarjetas (emoji, título, descripción, precio/etiqueta, reordenar), activar/ocultar, reordenar y eliminar bloques con sincronización inmediata a Supabase.
- **Anti-caché blindado para clientes**:
  - `sbFetchPublicCatalog` ahora envía `Cache-Control: no-cache, no-store, max-age=0` y `Pragma: no-cache`.
  - Auto-recarga segura si el catálogo remoto reporta una `appVersion` más nueva que la cargada (protegido por `sessionStorage`).
  - Revalidación automática en `pageshow` (bfcache), `focus` y actualización del Service Worker al volver a primer plano; respaldo del boot curtain ampliado a `3500 ms` y `nothink_pub_boot_v1` subido a `v: 583`.

## v5.84 — Fix de productos ocultos en la misma categoría + Carrusel editorial automático por categoría
- **Corrección en deduplicación de Stock (`getVirtualStockCatalogProducts`)**:
  - Eliminado el filtro parcial que ocultaba artículos de Stock cuyo nombre contenía el de un producto manual (ej. *Esfera 3D* vs *Esfera*).
  - Ahora solo se agrupan variantes con el **mismo nombre exacto** dentro de la **misma categoría** (`stockCat + sec + name`), mostrando cada producto distinto como su propio slide.
- **Carrusel editorial automático por categoría (`.pc-cat-car`)**:
  - Cuando una categoría, **Favoritos**, **Sin categoría** o **Servicios y rentas** tiene 2 o más productos, se muestran en un carrusel editorial suave con deslizamiento automático cada **5 segundos**.
  - Incluye **flechas `‹` / `›`**, **puntitos interactivos**, contador `1 / N`, **swipe táctil en celular**, pausa al pasar el cursor y retención de **8 segundos** tras tocar controles manuales.
  - En **Modo edición** el auto-deslizamiento se pausa automáticamente para editar cómodo (manteniendo flechas y puntitos).

## v5.85 — Parte superior del Catálogo compacta en celular (laptop intacto)
- **Cabecera móvil más clara y compacta**:
  - Agregado ícono `🛒` al botón de carrito para que en móvil no muestre solo `(0)`.
  - Reducidos sutilmente paddings, logo y tamaño de iconos en `.tb.ptb` para celular.
- **Hero móvil en 2 columnas equilibradas (sin afectar escritorio)**:
  - Texto limpio a la izquierda (eyebrow compacto, título `21px`, línea destacada sin sombra negra borrosa y subrayada con el color de acento, subtítulo en 2 líneas y botones compactos).
  - Mazo de barajas rotando en tamaño mini (`112 × 142 px`) a la derecha (con ajuste extra para pantallas `<= 360px`).
- **Tira de datos clave en 1 sola fila deslizable en móvil**:
  - `.pc-specs-strip` pasa de bloque `2×2` alto a una cinta horizontal deslizable (`~44px` de alto) con bordes acordes a tu tema (`--pc-bd-col` / `--pc-sub-bd`).
  - Buscador `.pub-div-search` ligeramente más compacto y cercano al Hero para mostrar antes los productos.

## v5.86 — Efecto "peek" del siguiente producto en el carrusel móvil
- **Control responsivo por variables CSS (`--car-idx`, `--car-last`) y clase `.is-cur`**:
  - En escritorio se mantiene el slide al `100%` sin cambios.
  - En celular (`<= 720px`) cada slide ocupa el **`86%`** para dejar asomar el **`14%`** del siguiente producto (con ligera escala y opacidad `0.68`) indicando claramente que se puede deslizar.
  - Al llegar al último producto, se alinea al borde derecho y deja asomar el anterior a la izquierda para evitar huecos vacíos.

## v5.87 — Hero editorial boutique limpio (Opción 1)
- **Fondo limpio sin patrón geométrico**: en modo claro el Hero ahora usa un degradado suave acorde a tu tema (`--a` / `--a2`).
- **Botones alineados en 1 sola fila en celular**: `Ver productos ↓` y `Cotizar por WhatsApp` ahora ocupan el ancho completo en 2 columnas iguales (`1fr 1fr`) debajo del título y las barajas (en escritorio siguen alineados bajo el texto).
- **Barajas solo con fotos reales y sin texto traslapado**:
  - Se oculta el pie de las cartas traseras (`visibility: hidden`) y se elimina la semitransparencia que dejaba ver texto detrás de la carta frontal.
  - Cuando no hay fotos reales cargadas aún, el mazo se oculta automáticamente (`pc-no-deck`) para no repetir el logo que ya está en la barra superior.
- **Subtítulo genérico oculto automáticamente**: solo se muestra `#pubHeroSub` cuando escribes un texto propio.
- **Tira de 3 datos centrada sin cortes**: `Anticipo`, `Entrega` y `Precios` en 3 columnas iguales (`1fr 1fr 1fr`) que caben completas en cualquier celular.

## v5.88 — Banner full-bleed de fotos de lado a lado + Selector de fotos + Carrusel de mensajes sincronizado
- **Banner superior de lado a lado con texto legible encima**:
  - Reemplazado el mazo de barajas por un carrusel horizontal continuo (`pcBannerMarquee`) ocupando todo el ancho y alto del banner detrás de la etiqueta, frase principal y botones.
  - Velo oscuro degradado (`.pc-hero-scrim`) y texto blanco de alto contraste cuando hay fotos activas para que nunca se pierda la legibilidad.
- **Selector de fotos en `Fotos del banner` (`#portAddModal`)**:
  - Ahora puedes **elegir o quitar fotos de tus propios productos en 1 toque** (con indicador `✓`) además de subir fotos nuevas (con recorte `16:9` panorámico).
- **Carrusel de mensajes importantes sincronizado a la misma velocidad**:
  - Eliminada la tira fija de 3 columnas y reemplazada por `#pubMsgMarquee`, una cinta continua con tus mensajes importantes (o generados automáticamente con tu anticipo, entrega y vigencia si lo dejas vacío).
  - Ambos carruseles (fotos y mensajes) comparten `--pub-marquee-dur`, configurable en **Portada y mensajes** (`Suave / lenta`, `Normal`, `Ágil / rápida`).

## v5.89 — Modo oscuro Negro Puro OLED / Grafito Neutro
- **Eliminado todo tinte azulado en modo oscuro**:
  - Fondo general **`#0A0A0C`**, cabeceras/footer **`#0E0E11`**, tarjetas/modales **`#141417`**, superficies secundarias **`#1C1C21`**, inputs **`#18181C`**, texto principal **`#FAFAFA`**, secundario **`#A1A1AA`** y terciario **`#71717A`**.
- **Bordes hairline y sombras suaves OLED**:
  - Reemplazadas las sombras desplazadas pesadas por elevación limpia y sutil (`0 4px 14px` / `0 8px 24px` / `0 14px 36px` en `rgba(0,0,0,...)`) según tu nivel elegido en **Apariencia**.
  - `data-surface` (`soft`, `glass`, `crystal`, `solid`, `outline`) calibrados con bordes neutros finos y coherentes en toda la app y catálogo público.
- **Barras flotantes, bloques destacados y Hero refinados**:
  - `#shPillBar`, `.q-dock-home` y `.q-step-pill` en `rgba(20,20,23,0.92)` con `backdrop-filter: blur(16px)`.
  - Bandas `.pc-fband--*` en tonos grafito neutros elegantes; switches apagados en `#27272C` con pulgar `#D4D4D8`.
  - `#critCss`, `#prePaint` y `metaThemeColor` actualizados a `#0A0A0C`.

## v5.90 — Limpieza técnica segura
- **Código JavaScript (`app.js`)**:
  - Corregido el resto inofensivo `;+pubCurrentMonthKicker()+")` en `openPubLookModal()`.
  - Eliminadas las variables y clases muertas del antiguo mazo de barajas (`pubHeroDeck*`, `pc-no-deck`), manteniendo `stopPubHeroSlide()` para compatibilidad.
- **Limpieza de CSS muerto (`styles.css`)**:
  - Eliminados los bloques de selectores retirados que ya no existían en HTML ni JS (`.pc-hero-card*`, `.pc-deck-*`, `.pc-no-deck`, `.pc-specs-strip`, `.pc-spec-item`), reduciendo líneas y facilitando el mantenimiento.
- **PWA e íconos internos (`manifest.json`, `index.html`)**:
  - Alineados `background_color` y `theme_color` de `manifest.json` a `#0A0A0C` (OLED neutro).
  - Unificados los últimos 8 íconos SVG de interfaz internos (Dashboard `+` / engrane, pestañas de `#v-board` y *Reseñas* / *Precios* de `#catStrip`) a emojis `.nt-em`.

## v6.0 — Separación real (Catálogo ultra-ligero + Taller en `admin.html`) y Modo Edición pulido
- **Catálogo Público dedicado (`index.html`, `catalog.css`, `catalog.js`)**:
  - Ahora tus clientes en `nothink.cc` descargan únicamente el catálogo público limpio (~60 KB totales frente a ~1.5 MB antes) sin cotizador, finanzas ni modales internos.
  - Mantiene **paridad visual y funcional**: banner de fotos full-bleed, cinta de mensajes sincronizada, productos editoriales con carruseles automáticos y *peek* móvil, bloques destacados editables, servicios con extras y contrato, combos, carrito WhatsApp, favoritos, comparador, QR, reseñas, FAQs, términos dinámicos, mantenimiento, modo oscuro OLED neutro, anti-caché blindado y analítica.
  - Mantener el logo **5 s** o presionar **`Ctrl + Shift + E`** te lleva directo a `./admin.html` (y `?admin=1` redirige inmediato).
- **Taller completo en `admin.html` + `manifest-admin.json`**:
  - PWA independiente instalable en `/admin.html` (`Nothink AI · Taller`).
  - `copyPublicLink()`, `getCatalogQrUrl()` y el nuevo botón **`🌐 Ver real` / `Abrir catálogo real`** apuntan siempre al catálogo público limpio (`nothink.cc`).
- **Modo Edición pulido**:
  - Cinta sticky `#pubEditModeRibbon` adaptada al tema claro y OLED oscuro con indicador de sincronización en vivo (`⏳ Publicando...` → `✓ Publicado` / `● Guardado local`).
  - Botones rápidos en 1 fila desplazable en móvil: `➕ Producto`, `✨ Servicio`, `🧩 Bloque`, `🖼️ Banner`, `⚙️ Opciones`, `🌐 Ver real` y `Listo ✓`.
  - Etiqueta flotante `✏️ Editar mensajes` en la cinta de mensajes, botones del banner legibles sobre cualquier foto, contorno punteado limpio y barra de acciones uniforme en cada tarjeta de producto.

## v6.1 — Separación total (0 conexión entre Taller y Catálogo) + Editor independiente (`editor.html`)
- **Taller 100% independiente (`admin.html` / `app.js`)**:
  - `cloudPushAll()` ahora guarda **únicamente** en `nothink_workspaces` (ya nunca escribe ni modifica `nothink_public_catalog`).
  - Eliminado el fallback `pubCheck` en `cloudPullPrivate()` para que el taller nunca lea datos del catálogo.
  - Ocultados accesos de catálogo/analítica/mantenimiento del taller; en **Acciones rápidas** se reemplazaron por **Registrar venta** y **Nuevo cliente**.
  - Inventario ahora dice **Productos / Stock** (*En inventario*) con precio sugerido estrictamente interno.
- **Catálogo Público 100% independiente (`index.html` / `catalog.js`)**:
  - `allCatalogProducts()` lee únicamente los productos publicados propios del catálogo (eliminada la mezcla con `publicStock` del taller).
  - Mantener el logo **5 s**, **`Ctrl + Shift + E`** o `?editar=1` llevan directo al **Editor del Catálogo (`./editor.html`)**.
- **Nuevo Editor Independiente del Catálogo (`editor.html`, `editor.css`, `editor.js`, `manifest-editor.json`)**:
  - PWA independiente con login de Supabase Auth, modo claro y oscuro OLED neutro, subida WebP a `nothink-media` y publicación exclusiva en `nothink_public_catalog`.
  - **6 pestañas completas**: **Productos**, **Servicios**, **Bloques destacados**, **Portada** (fotos banner, selector de fotos de productos, textos, cinta de mensajes y anuncio), **Estilo y Datos** (marca, logo, WhatsApp, paleta, bordes, sombras, fondos, términos, FAQs, combos, reseñas y modo mantenimiento) y **Analítica** (`7d`/`30d` + QR).


## v6.2 — Doble PWA independiente (Taller y Editor instalables lado a lado)
- **Identidad y alcance separados (`manifest-admin.json`, `manifest-editor.json`)**:
  - **Nothink Taller** (`/admin.html`) y **Nothink Editor** (`/editor.html`) ahora tienen `id`, `start_url`, `scope` y `short_name` propios para poder instalar ambas apps lado a lado en el mismo celular o computadora sin colisión.
  - **Catálogo público (`index.html`)** se mantiene intacto y sin avisos de instalación para tus clientes.
- **Íconos distintos en pantalla de inicio**:
  - Generados `icon-editor-192.png` y `icon-editor-512.png` con tu logo Nothink y una insignia **`CAT`** en la zona segura (`#F2C230`) para diferenciar el Editor del Taller al instante.
- **Instalación completa en el Editor (`editor.html`, `editor.css`, `editor.js`)**:
  - Agregados meta tags iOS/Android, registro de `sw.js`, captura de `beforeinstallprompt` / `appinstalled`, botón **`📲 Instalar`** en cabecera y pantalla de login (se oculta automáticamente si ya está instalada), y guía paso a paso `#edPwaModal` para iPhone, Android y PC.
- **Taller refinado (`admin.html`, `app.js`)**:
  - `apple-mobile-web-app-title`, `#pwaInstallBtn` y `#pwaGuideModal` actualizados a **Nothink Taller** con instrucciones apuntando explícitamente a `nothink.cc/admin.html`.
- **Service Worker (`sw.js`)**:
  - Actualizado a `nothink-shell-v620` incluyendo los nuevos íconos del Editor.


## v6.3 — Editor visual en vivo + Configuración estilo Taller (3 pestañas) + aviso de instalación siempre visible
- **Editor visual en vivo (`editor.html`, `editor.css`, `editor.js`)**:
  - Ahora `editor.html` carga `catalog.css` y renderiza el **catálogo real en vivo** (cabecera, banner full-bleed de fotos, cinta de mensajes, banner de anuncios, productos en formato editorial agrupados por categoría, bloques destacados, servicios y footer).
  - Cada producto, servicio y bloque muestra su orden (`#1`, `#2`...) y controles directos: **`↑`**, **`↓`**, **`✏️ Editar`**, **`👁️ Ocultar / Mostrar`** y **`🗑️`**, con resaltado animado al mover o guardar y auto-publicación a Supabase (`nothink_public_catalog`).
  - **Vista dividida en computadora**: lienzo en vivo a la izquierda y panel de Configuración a la derecha; en celular abre como hoja completa.
- **Configuración del catálogo idéntica al Taller (3 pestañas)**:
  - **`🛍️ Catálogo`**: Marca y contacto, Portada y banner, Banner de anuncios, Términos y precios, Combos / reseñas / FAQs y Modo mantenimiento (con confirmación al apagar).
  - **`🎨 Apariencia`**: tarjeta de **Vista previa en vivo** + 4 burbujas One UI (**Modo visual**, **Paleta de color**, **Efecto de fondo**, **Partículas y opciones**) con botones de selección limpios de igual altura y cambios al instante sobre el lienzo.
  - **`📊 Analítica`**: métricas reales (`7d`/`30d`), QR, enlace compartible, **Publicar y sincronizar ahora**, **Exportar respaldo JSON** e **Instalar Editor**.
- **Notificación de instalación siempre visible en web (`admin.html`, `styles.css`, `app.js`, `editor.html`, `editor.css`, `editor.js`)**:
  - Banner flotante superior en **Nothink Taller** y **Nothink Editor** que aparece en cada visita web mientras la app no esté instalada (el catálogo público `index.html` permanece limpio sin avisos para tus clientes).
- **Service Worker (`sw.js`)**:
  - Actualizado a `nothink-shell-v630`.


## v6.4 — Catálogo y Editor unificados en vivo (3 s en logo, sin barra superior) + aviso discreto de 5 s
- **Catálogo y Editor en un solo lugar (`index.html`, `catalog.css`, `catalog.js`, `catalog-editor.css`, `catalog-editor.js`)**:
  - Ahora el editor visual vive **directamente dentro de `nothink.cc`** y solo se descarga bajo demanda (*lazy-load*) al **mantener presionada la foto de perfil / logo durante 3 segundos** (también `Ctrl+Shift+E` o `?editar=1`).
  - **Sin barra superior extra**: la misma cabecera del catálogo muestra solo 3 controles discretos cuando entras a editar (`✓`/`⏳` estado, `⚙️` Configuración, **`Listo ✓`**) y un botón flotante **`+`** abajo a la izquierda para agregar productos, servicios o bloques.
  - Edición en vivo sobre las tarjetas reales del catálogo (`↑`, `↓`, `✏️ Editar`, `👁️`/`🚫`, `🗑️`), banner de fotos, cinta de mensajes, anuncio, combos, reseñas, FAQs y footer — con resaltado visual y auto-publicación a Supabase (`nothink_public_catalog`).
  - Panel de **Configuración estilo Taller con 3 pestañas** (**`🛍️ Catálogo`**, **`🎨 Apariencia`**, **`📊 Analítica`**).
- **Notificación discreta de instalación en el catálogo (5 segundos)**:
  - Píldora inferior compacta en `index.html` (`Instala el catálogo como app`) que dura **5 segundos** y se oculta sola (se pausa si el usuario toca o pasa el cursor encima; no aparece si ya está instalada o en modo edición).
- **Taller 100% independiente (`admin.html`, `styles.css`, `app.js`)**:
  - Retirado el banner superior persistente del Taller (sigue instalable como app independiente desde Acciones rápidas → **`📲 Instalar Taller`**).
  - `editor.html` quedó como redirección limpia hacia `./index.html?editar=1`.
- **Service Worker (`sw.js`)**:
  - Actualizado a `nothink-shell-v640`.
