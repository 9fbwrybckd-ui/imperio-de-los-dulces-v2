// PRUEBA = true: el panel guarda en este navegador, sin clave ni base (para mostrar la página en otro lado, como GitHub).
const PRUEBA = true;
// Dos pedidos de ejemplo la primera vez, para que el panel no se vea vacío.
const EJEMPLO = () => { const f = new Date(Date.now() + 864e5).toLocaleDateString("sv"), x = (num, nombre, lineas, total) => ({num, nombre, lineas, total, entrega: "Recojo en el local", fecha: f, hora: "", zona: "", nota: "", clave: "ejemplo-" + num, estado: "espera"});
  return {s: {fla: 5, que: 8}, p: {}, ped: [x("50002", "Luis (ejemplo)", [{id: "que", q: 1}], 20), x("50001", "Ana (ejemplo)", [{id: "fla", q: 2}], 70)]}; };
// La base está en el mismo sitio (/api/, ver servidor.js). La sesión del dueño es una cookie que la página no puede leer.
let sesion = false;
async function pedir(ruta, cuerpo) {
  const r = await fetch("/api/" + ruta, {method: cuerpo ? "POST" : "GET", headers: cuerpo ? {"Content-Type": "application/json"} : {}, body: cuerpo && JSON.stringify(cuerpo), signal: AbortSignal.timeout(12000), cache: "no-store"});
  if (r.status === 401) sesion = false;
  if (!r.ok) throw new Error(String(r.status));
  return r.json();
}
// La clave nunca sale del teléfono: se transforma acá (lento a propósito) y viaja solo el resultado.
async function transformar(correo, clave) { const e = new TextEncoder(), k = await crypto.subtle.importKey("raw", e.encode(clave.normalize("NFC")), "PBKDF2", false, ["deriveBits"]);
  return [...new Uint8Array(await crypto.subtle.deriveBits({name: "PBKDF2", hash: "SHA-256", iterations: 600000, salt: e.encode("imperio-de-los-dulces:" + correo.trim().toLowerCase())}, k, 256))].map(b => b.toString(16).padStart(2, "0")).join(""); }
const entrar = async (correo, clave, codigo) => { await pedir(codigo ? "alta" : "entrar", {correo, clave: await transformar(correo, clave), ...(codigo && {codigo})}); sesion = true; };
const okPrecio = n => Number.isInteger(n) && n > 0 && n < 10000, okCant = n => Number.isInteger(n) && n >= 0 && n < 1000;
const filtrar = (o, ok) => Object.fromEntries(Object.entries(o || {}).filter(([id, v]) => PROD(id) && ok(v)));
const local = () => { try { return JSON.parse(localStorage.imperioPrueba || "null") || EJEMPLO(); } catch { return {}; } };
const ponerLocal = cambio => { const o = local(); cambio(o.s ??= {}, o.p ??= {}, o); localStorage.imperioPrueba = JSON.stringify(o); };
// Dos lecturas juntas salen en un solo pedido
const juntar = ruta => { let p; return () => p ??= pedir(ruta).finally(() => p = null); }, base = juntar("base"), cobro = juntar("cobro");
// Suma a MENU los productos agregados y marca los quitados ("fuera"). Los quitados siguen en la lista para poder leer pedidos viejos. "o" es el precio original.
MENU.forEach(p => p.o = p.p);
function ponerProductos(lista) { for (let i = MENU.length; i--;) if (MENU[i].id.startsWith("x-")) MENU.splice(i, 1);
  MENU.forEach(p => p.fuera = false);
  for (const x of Array.isArray(lista) ? lista : []) { const p = PROD(x?.id); if (p) p.fuera = !!x.fuera;
    else if (okNuevo(x)) MENU.push({id: x.id, cat: x.cat, n: x.n, d: x.d, p: x.p, o: x.p, fuera: !!x.fuera, k: ["#6d3622", "#f8e6b4", "#b3155f", "#fbefcf"]}); } }
const traerBase = async () => { const b = PRUEBA ? local() : await base(); ponerProductos(b.m); return {s: filtrar(b.s, okCant), p: filtrar(b.p, okPrecio)}; };
const agregarProducto = async x => { if (PRUEBA) return ponerLocal((s, p, o) => { const i = (o.m ??= []).findIndex(y => y.id === x.id); if (i < 0) o.m.push(x); else o.m[i] = {...o.m[i], ...x}; }); await pedir("agregar", x); };
const quitarProducto = async (id, fuera) => { if (PRUEBA) return ponerLocal((s, p, o) => { const x = (o.m ??= []).find(x => x.id === id); if (x) x.fuera = fuera; else o.m.push({id, fuera}); }); await pedir("quitar", {id, fuera}); };
const traerQR = async () => { const q = (PRUEBA ? local() : await cobro()).qr || ""; return q.startsWith("data:image/png;base64,") ? q : ""; };
// Link de cobro de Yolo Pago (opcional): solo https
const okLink = t => { try { const u = new URL(t); return u.protocol === "https:" && u.hostname.includes(".") && !u.username && t.length < 400; } catch { return false; } };
const traerLink = async () => { const t = (PRUEBA ? local() : await cobro()).link || ""; return okLink(t) ? t : ""; };
// Guardar: v sin definir = vuelve a lo original (sin límite, o el precio de menu.js)
const guardarFila = async (tabla, id, v) => { if (PRUEBA) return ponerLocal((s, p) => { const t = tabla === "stock" ? s : p; if (v === undefined) delete t[id]; else t[id] = v; });
  return pedir("guardar", {tabla, id, v: v ?? null}); };
const guardarStock = (id, v) => guardarFila("stock", id, v), guardarPrecio = (id, v) => guardarFila("precios", id, v);
const volverTodo = async () => { if (PRUEBA) return ponerLocal((s, p, o) => { o.s = {}; o.p = {}; }); await pedir("volver", {}); };
const guardarCobro = async (campo, v) => { if (PRUEBA) return ponerLocal((s, p, o) => { o[campo] = v; }); await pedir("cobro", {campo, v}); };

// Pedidos. En PRUEBA quedan en este navegador; si no, en la base, que calcula el total y descuenta ella misma.
const traerPedidos = async () => { const t = PRUEBA ? local().ped : await pedir("pedidos");
  if (Array.isArray(t) && t.some(x => x?.lineas?.some?.(l => !PROD(l.id)))) await traerBase(); // producto agregado desde otro teléfono
  return (Array.isArray(t) ? t : []).filter(x => x && Array.isArray(x.lineas) && x.lineas.every(l => PROD(l.id))); };
// Anota el pedido y devuelve {num, error}. Con la misma clave no se duplica aunque se reintente.
async function crearPedido(clave, datos, num) {
  for (let i = 0; i < 5; i++) { num ||= String(crypto.getRandomValues(new Uint32Array(1))[0] % 90000 + 10000); let r = {ok: true};
    if (PRUEBA) try { ponerLocal((s, p, o) => { o.ped ??= []; if (o.ped.some(x => x.clave === clave)) return; if (o.ped.some(x => x.num === num)) { r = {error: "repetido"}; return; } o.ped = [{...datos, zona: datos.zona && zonaEnvio(datos.zona, datos.ubic), clave, num, estado: "espera"}, ...o.ped].slice(0, 200); }); } catch { r = {error: "red"}; }
    else try { r = await Promise.race([pedir("pedido", {clave, num, ...datos}), new Promise((_, mal) => setTimeout(mal, 5000))]) || {}; } catch { r = {error: "red"}; }
    if (r.error !== "repetido") return {num, error: r.error}; num = ""; }
  return {num: String(Date.now()).slice(-5), error: "repetido"}; }
// Confirma una sola vez y baja el stock. Si no alcanza, avisa y no toca nada, salvo que el dueño diga "igual".
const confirmarPedido = async (num, igual = false) => { if (!PRUEBA) return await pedir("confirmar", {num, igual}); let r = {}; ponerLocal((s, p, o) => { const x = o.ped?.find(x => x.num === num); if (x?.estado !== "espera") return;
  const faltan = x.lineas.filter(l => s[l.id] !== undefined && s[l.id] < l.q).map(l => ({...l, quedan: s[l.id]})); if (faltan.length && !igual) { r = {faltan}; return; }
  x.baja = {}; for (const {id, q} of x.lineas) if (s[id] !== undefined) { const d = Math.min(s[id], q); s[id] -= d; x.baja[id] = d; }
  x.estado = "pagado"; r = {ok: true}; }); return r; };
const deshacerPago = async num => PRUEBA ? ponerLocal((s, p, o) => { const x = o.ped?.find(x => x.num === num); if (x?.estado !== "pagado") return;
  for (const id in x.baja) if (s[id] !== undefined) s[id] = Math.min(999, s[id] + x.baja[id]); delete x.baja; x.estado = "espera"; }) : pedir("deshacer", {num});
const descartarPedido = async num => PRUEBA ? ponerLocal((s, p, o) => { o.ped = (o.ped || []).filter(x => !(x.num === num && x.estado === "espera")); }) : pedir("descartar", {num});
