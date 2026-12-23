// Menú de Imperio de los Dulces, leído de su catálogo de WhatsApp el 23/12/2026.
// Lo usan la página y el panel. "duda:1" = precio por confirmar con ellos.
const CATS = {cuch: "Cuchareables", vit: "Tortas por porción y postres", vaso: "Vasos y conos", brow: "Brownies", chup: "Chupchup gourmet", emp: "Empanadas fritas", ent: "Tortas enteras"};
const MENU = [
 {id:"c-choc",cat:"cuch",n:"Chocolate, Nido y brigadeiro",p:30,k:["#4a2216","#f8e6b4","#4a2216","#6d3622"]},
 {id:"c-bom",cat:"cuch",n:"Bombón de frutilla",p:28,k:["#f8e6b4","#e0314b","#f8e6b4","#6d3622"]},
 {id:"c-pave",cat:"cuch",n:"Pavé de Nido",p:30,k:["#e2b97a","#fbefcf","#e2b97a","#fff"]},
 {id:"c-mar",cat:"cuch",n:"Chocolate y maracuyá",p:30,k:["#4a2216","#f5c02e","#4a2216","#f5c02e"]},
 {id:"c-pre",cat:"cuch",n:"Prestigio",p:30,k:["#5a2c1c","#fff","#5a2c1c","#fff"]},
 {id:"c-pin",cat:"cuch",n:"Mousse de Nido con piña",p:30,k:["#fbefcf","#f3cf5b","#fbefcf","#f3cf5b"]},
 {id:"c-bri",cat:"cuch",n:"Brigadeiro",p:30,k:["#4a2216","#6d3622","#4a2216","#8a4a2f"]},
 {id:"c-nut",cat:"cuch",n:"Nutella cremoso",p:28,k:["#3a1a10","#8a4a2f","#3a1a10","#fff"]},
 {id:"fla",cat:"vit",n:"Flan felicidad",d:"Frutilla, brigadeiro de Nido, brigadeiro de chocolate y un flan entero arriba.",v:"flan",u:"el vaso",p:35,c:"g xl",tag:"Postre estrella"},
 {id:"que",cat:"vit",n:"Quesillo venezolano",d:"“El postre más polémico”: flan, pudim o quesillo.",v:"quesillo",u:"la porción",p:20},
 {id:"nid",cat:"vit",n:"Brownie, Nido y Nutella",d:"Torta por porción.",v:"nido",u:"la porción",p:45},
 {id:"ore",cat:"vit",n:"Brownie Oreo gelada",d:"Brownie, mousse de brigadeiro de Nido con Oreo y ganache.",v:"oreo",u:"la porción",p:45},
 {id:"lim",cat:"vit",n:"Torta de limón",d:"Cremosa y crocante. Rinde para dos.",v:"limon",u:"la porción",p:40},
 {id:"mer",cat:"vit",n:"Merengue",d:"Suave y blandito, con la fruta del día.",v:"merengue",u:"la porción",p:30,c:"g"},
 {id:"v-oreo",cat:"vaso",n:"Mousse de Oreo",d:"Con brownie y brigadeiro de Nido y de chocolate",p:45},
 {id:"v-brow",cat:"vaso",n:"Copo mousse brownie",d:"Brigadeiro de Nido y de chocolate, brownie y mousse de Nido",p:45},
 {id:"v-mar",cat:"vaso",n:"Mousse de maracuyá con brownie",d:"Con brigadeiro de chocolate",p:45},
 {id:"v-esc",cat:"vaso",n:"Escondidinho de brownie",d:"Mini brownie, frutilla y brigadeiro de Nido y de chocolate",p:50},
 {id:"v-cono",cat:"vaso",n:"Cono brownie",d:"Relleno de brigadeiro de Nido con mini brownie",p:25},
 {id:"v-cap",cat:"vaso",n:"Capuchino con chocolate",d:"Mousse de capuchino con brigadeiro de chocolate",p:25},
 {id:"b-per",cat:"brow",n:"Brownie personal premium",d:"6 × 6 cm, con topping a elección",p:15,duda:1},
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
// ponytail: en la muestra el stock vive en este navegador; para la versión final cambiar solo estas dos funciones por la base de datos.
const leerStock = () => { try { const s = JSON.parse(localStorage.imperioStock || "{}"), r = {}; for (const k in s) if (PROD(k) && Number.isInteger(s[k]) && s[k] >= 0) r[k] = s[k]; return r; } catch { return {}; } };
const guardarStock = s => { localStorage.imperioStock = JSON.stringify(s); };
