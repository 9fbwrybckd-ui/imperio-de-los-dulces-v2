// Menú de Imperio de los Dulces: catálogo de WhatsApp del 23/12/2026 y cambios que pidió el 29 y el 30/12/2026.
// Lo usan la página y el panel.
const CATS = {cuch: "Cuchareables", vit: "Tortas por porción y postres", vaso: "Mousse de brownies", brow: "Brownies", chup: "Chupchup gourmet", emp: "Empanadas fritas", ent: "Tortas enteras"};
const TRIO = 80; // promo: 3 cuchareables por este precio. Los que dicen solo:1 no entran (cuestan más de Bs 30). La usan la página y el servidor.
const MENU = [
 {id:"c-choc",cat:"cuch",n:"Chocolate, Nido y brigadeiro",d:"Torta húmeda de chocolate con Nido cremoso y brigadeiro de chocolate",p:30,k:["#4a2216","#f8e6b4","#4a2216","#6d3622"]},
 {id:"c-bom",cat:"cuch",n:"Bombón de frutilla",d:"Brigadeiro de Nido y frutilla fresca, con brigadeiro arriba",p:30,k:["#f8e6b4","#e0314b","#f8e6b4","#6d3622"]},
 {id:"c-pave",cat:"cuch",n:"Pavé de Nido",d:"Con galletas saladas",p:30,k:["#e2b97a","#fbefcf","#e2b97a","#fff"]},
 {id:"c-mar",cat:"cuch",n:"Chocolate y maracuyá",d:"Mousse y jalea casera de maracuyá con torta de chocolate",p:30,k:["#4a2216","#f5c02e","#4a2216","#f5c02e"]},
 {id:"c-pre",cat:"cuch",n:"Prestigio",d:"Torta de chocolate con brigadeiro de coco y de chocolate",p:30,k:["#5a2c1c","#fff","#5a2c1c","#fff"]},
 {id:"c-pin",cat:"cuch",n:"Mousse de Nido con piña",d:"Torta blanca con piña caramelizada",p:30,k:["#fbefcf","#f3cf5b","#fbefcf","#f3cf5b"]},
 {id:"c-bri",cat:"cuch",n:"Brigadeiro",d:"Torta húmeda de chocolate con brigadeiro de chocolate y manjar",p:30,k:["#4a2216","#6d3622","#4a2216","#8a4a2f"]},
 {id:"c-nut",cat:"cuch",n:"Nutella cremoso",d:"Torta de chocolate con Nutella cremosa y brigadeiro de chocolate",p:30,k:["#3a1a10","#8a4a2f","#3a1a10","#fff"]},
 {id:"c-duo",cat:"cuch",n:"Nido duplo con frutilla",p:30,k:["#fbefcf","#e0314b","#fbefcf","#e0314b"]},
 {id:"c-bfr",cat:"cuch",n:"Brigadeiro con frutilla",p:30,k:["#4a2216","#e0314b","#6d3622","#e0314b"]},
 {id:"v-cap",cat:"cuch",n:"Moca y Brigadeiro",d:"Mousse de capuchino con brigadeiro de chocolate",p:30,k:["#4a2216","#c9a27a","#4a2216","#ead6b8"]},
 {id:"c-coc",cat:"cuch",n:"Manjar de coco",d:"Torta blanca con relleno de brigadeiro de coco",p:30,k:["#fbefcf","#fff","#fbefcf","#fff"]},
 {id:"c-cru",cat:"cuch",n:"Crunky de oblea",d:"Torta de chocolate con crunky de oblea y brigadeiro de chocolate",p:30,k:["#4a2216","#e2b97a","#4a2216","#6d3622"]},
 {id:"c-zan",cat:"cuch",solo:1,n:"Torta de zanahoria",d:"Con almendras y canela",p:35,k:["#c9783a","#fff","#c9783a","#fff"]},
 {id:"fla",cat:"cuch",solo:1,n:"Flan felicidad",d:"Frutilla, brigadeiro de Nido, brigadeiro de chocolate y un flan entero arriba.",v:"flan",u:"el vaso",p:35,c:"g xl",tag:"Postre estrella"},
 {id:"que",cat:"vit",n:"Quesillo venezolano",d:"“El postre más polémico”: flan, pudim o quesillo.",v:"quesillo",u:"la porción",p:20},
 {id:"nid",cat:"vit",n:"Brownie, Nido y Nutella",d:"Torta por porción.",v:"nido",u:"la porción",p:45},
 {id:"ore",cat:"vit",n:"Brownie Oreo gelada",d:"Brownie, mousse de brigadeiro de Nido con Oreo y ganache.",v:"oreo",u:"la porción",p:45},
 {id:"lim",cat:"vit",n:"Torta de limón",d:"Cremosa y crocante. Rinde para dos.",v:"limon",u:"la porción",p:40},
 {id:"mer",cat:"vit",n:"Merengue",d:"Suave y blandito, con la fruta del día.",v:"merengue",u:"la porción",p:30,c:"g"},
 {id:"v-oreo",cat:"vaso",n:"Mousse de Oreo",d:"Con brownie y brigadeiro de Nido y de chocolate",p:45},
 {id:"v-brow",cat:"vaso",n:"Copo mousse brownie",d:"Brigadeiro de Nido y de chocolate, brownie y mousse de Nido",p:45},
 {id:"v-mar",cat:"vaso",n:"Mousse de maracuyá con brownie",d:"Con brigadeiro de chocolate",p:45},
 {id:"v-esc",cat:"vaso",n:"Escondidinho de brownie",d:"Mini brownie, frutilla y brigadeiro de Nido y de chocolate",p:50},
 {id:"b-per",cat:"brow",n:"Brownie personal premium",d:"6 × 6 cm, con topping a elección",p:15},
 {id:"b-pack",cat:"brow",n:"Pack brownie",d:"Topping a elección",p:45},
 {id:"b-sup",cat:"brow",n:"Brownie supremo",d:"Dos discos de brownie",p:60},
 {id:"b-36",cat:"brow",n:"Pack de 36 mini brownies",d:"Toppings a elección",p:135},
 {id:"h-fru",cat:"chup",n:"Chupchup de frutilla",d:"Nido con mermelada casera",p:11},
 {id:"h-nut",cat:"chup",n:"Chupchup de Nutella",p:11},
 {id:"h-nn",cat:"chup",n:"Chupchup de Nido con Nutella",p:11},
 {id:"h-ore",cat:"chup",n:"Chupchup de Oreo",p:11},
 {id:"h-dul",cat:"chup",n:"Chupchup de dulce de leche",p:11},
 {id:"h-mar",cat:"chup",n:"Chupchup de maracuyá",d:"Nido con jalea de maracuyá",p:13},
 {id:"h-nm",cat:"chup",n:"Chupchup de Nido con maracuyá",p:13},
 {id:"h-bud",cat:"chup",n:"Chupchup de budín",p:18},
 {id:"m-piz",cat:"emp",n:"Empanada pizza",d:"Choclo, queso, orégano y jamón",p:8},
 {id:"m-pol",cat:"emp",n:"Empanada de pollo",p:8},
 {id:"m-cha",cat:"emp",n:"Empanada de charque",p:8},
 {id:"e-mf",cat:"ent",n:"Torta merengue de frutilla",d:"Rinde 25 porciones",p:250},
 {id:"e-md",cat:"ent",n:"Torta merengue de durazno",d:"Rinde 25 porciones",p:250},
 {id:"e-lim",cat:"ent",n:"Pie de limón premium",d:"Rinde 10 porciones",p:150},
 {id:"e-que",cat:"ent",n:"Quesillo venezolano entero",d:"Molde de 18 cm, rinde 15 porciones",p:120}
];
const PROD = id => MENU.find(p => p.id === id);
// Productos que la dueña agrega desde el panel. Sin < > ni comillas dobles: así el texto se puede poner en la página tal cual.
const okNom = (t, a, b) => typeof t === "string" && t.trim().length >= a && t.length <= b && !/[<>"\u0000-\u001f]/.test(t);
const okNuevo = x => !!x && /^x-[0-9a-f]{8}$/.test(x.id) && Object.hasOwn(CATS, x.cat) && okNom(x.n, 2, 60) && okNom(x.d, 0, 120) && Number.isInteger(x.p) && x.p > 0 && x.p < 10000;
// Envío. tramos: [hasta cuántos km, Bs], de menor a mayor. Ej: [[3, 10], [6, 15]]. Vacío = la página muestra la distancia y el costo se confirma por WhatsApp.
const ENVIO = {punto: [-17.7269658, -63.1597922], tramos: []}; // punto: el local en Google Maps
// ponytail: línea recta × 1,3 para acercarse al camino por calles; si hace falta exacto, usar un servicio de rutas.
const kmEnvio = ([a, b]) => { const r = Math.PI / 180, [c, d] = ENVIO.punto, h = Math.sin((a - c) * r / 2) ** 2 + Math.cos(a * r) * Math.cos(c * r) * Math.sin((b - d) * r / 2) ** 2; return Math.round(12742 * Math.asin(Math.sqrt(h)) * 13) / 10; };
const okUbic = u => Array.isArray(u) && u.length === 2 && u.every((n, i) => Number.isFinite(n) && Math.abs(n - ENVIO.punto[i]) < .6);
const bsEnvio = u => okUbic(u) ? ENVIO.tramos.find(([km]) => kmEnvio(u) <= km)?.[1] ?? null : null; // null = a confirmar
const textoEnvio = u => (bsEnvio(u) === null ? "a confirmar" : "Bs " + bsEnvio(u)) + (okUbic(u) ? ` (unos ${String(kmEnvio(u)).replace(".", ",")} km)` : "");
const mapaEnvio = u => "https://www.google.com/maps?q=" + u.map(n => n.toFixed(6)).join();
const zonaEnvio = (zona, u) => `${zona}. Envío: ${textoEnvio(u)}${okUbic(u) ? ". Mapa: " + mapaEnvio(u) : ""}`; // lo que ve la dueña en el panel
Object.assign(globalThis, {ENVIO, okUbic, bsEnvio, zonaEnvio});
globalThis.okNuevo = okNuevo; globalThis.MENU = MENU; globalThis.TRIO = TRIO; // el servidor usa esta misma lista para calcular los totales
