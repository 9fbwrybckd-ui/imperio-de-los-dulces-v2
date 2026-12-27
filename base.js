// PRUEBA = true: el panel guarda en este navegador, sin usuario ni base. Para la versión final: reactivar la base, correr precios.sql, crear el usuario del dueño y poner false.
const PRUEBA = true;
// Conexión con la base de datos (Supabase). Esta clave es pública a propósito: solo permite leer.
// Cambiar el stock o el QR exige entrar con el usuario del dueño; lo controla la base, no esta página.
const BASE = "https://ekiqjajhhwnbbesfonrw.supabase.co", CLAVE_PUBLICA = "sb_publishable_G2mWwlUWXbnADiTO10A-Ow_NiCiIFIW";
let sesion = null; try { sesion = JSON.parse(localStorage.imperioSesion || "null"); } catch {}
const guardarSesion = s => { sesion = s && s.access_token ? {access_token: s.access_token, refresh_token: s.refresh_token} : null; if (sesion) localStorage.imperioSesion = JSON.stringify(sesion); else localStorage.removeItem("imperioSesion"); };
async function pedir(ruta, {metodo = "GET", cuerpo, prefer, conSesion = true, otra} = {}) {
  const h = {apikey: CLAVE_PUBLICA, "Content-Type": "application/json"}; if (prefer) h.Prefer = prefer;
  if (conSesion && sesion) h.Authorization = "Bearer " + sesion.access_token;
  const r = await fetch(BASE + ruta, {method: metodo, headers: h, body: cuerpo === undefined ? undefined : JSON.stringify(cuerpo), signal: AbortSignal.timeout(12000), cache: "no-store"});
  if (r.status === 401 && conSesion && sesion && !otra) { // la sesión dura una hora: se renueva sola una vez
    const n = await fetch(BASE + "/auth/v1/token?grant_type=refresh_token", {method: "POST", headers: {apikey: CLAVE_PUBLICA, "Content-Type": "application/json"}, body: JSON.stringify({refresh_token: sesion.refresh_token}), signal: AbortSignal.timeout(12000)});
    if (!n.ok) { if (n.status < 500 && n.status !== 429) guardarSesion(null); throw new Error("sesion"); }
    guardarSesion(await n.json()); return pedir(ruta, {metodo, cuerpo, prefer, conSesion, otra: true});
  }
  if (!r.ok) throw new Error(String(r.status));
  return r.status === 204 ? null : r.json().catch(() => null);
}
// La página del cliente lee siempre como público (conSesion: false).
const okPrecio = n => Number.isInteger(n) && n > 0 && n < 10000, okCant = n => Number.isInteger(n) && n >= 0 && n < 1000;
const filtrar = (o, ok) => Object.fromEntries(Object.entries(o || {}).filter(([id, v]) => PROD(id) && ok(v)));
const local = () => { try { return JSON.parse(localStorage.imperioPrueba || "{}") || {}; } catch { return {}; } };
const ponerLocal = cambio => { const o = local(); cambio(o.s ??= {}, o.p ??= {}, o); localStorage.imperioPrueba = JSON.stringify(o); };
const traerStock = async (o = {conSesion: false}) => filtrar(PRUEBA ? local().s : Object.fromEntries((await pedir("/rest/v1/stock?select=id,cantidad", o)).map(f => [f.id, f.cantidad])), okCant);
const traerPrecios = async (o = {conSesion: false}) => filtrar(PRUEBA ? local().p : Object.fromEntries((await pedir("/rest/v1/precios?select=id,precio", o)).map(f => [f.id, f.precio])), okPrecio);
const traerQR = async (o = {conSesion: false}) => { const q = (PRUEBA ? local().qr : (await pedir("/rest/v1/ajustes?select=qr", o))[0]?.qr) || ""; return q.startsWith("data:image/png;base64,") ? q : ""; };
// Guardar: v sin definir = vuelve a lo original (sin límite, o el precio de menu.js)
const guardarFila = async (tabla, campo, id, v) => { if (PRUEBA) return ponerLocal((s, p) => { const t = tabla === "stock" ? s : p; if (v === undefined) delete t[id]; else t[id] = v; });
  return v === undefined ? pedir(`/rest/v1/${tabla}?id=eq.${id}`, {metodo: "DELETE"}) : pedir(`/rest/v1/${tabla}?on_conflict=id`, {metodo: "POST", cuerpo: {id, [campo]: v}, prefer: "resolution=merge-duplicates"}); };
const guardarStock = (id, v) => guardarFila("stock", "cantidad", id, v), guardarPrecio = (id, v) => guardarFila("precios", "precio", id, v);
const volverTodo = async () => { if (PRUEBA) return ponerLocal((s, p, o) => { o.s = {}; o.p = {}; }); await pedir("/rest/v1/stock?cantidad=gte.0", {metodo: "DELETE"}); await pedir("/rest/v1/precios?precio=gte.0", {metodo: "DELETE"}); };
const guardarQR = async q => { if (PRUEBA) return ponerLocal((s, p, o) => { o.qr = q; }); const r = await pedir("/rest/v1/ajustes?id=eq.true&select=id", {metodo: "PATCH", cuerpo: {qr: q || null}, prefer: "return=representation"}); if (r?.length !== 1) throw new Error("fila"); };
