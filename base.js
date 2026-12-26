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
const traerStock = async (o = {conSesion: false}) => Object.fromEntries((await pedir("/rest/v1/stock?select=id,cantidad", o)).filter(f => PROD(f.id)).map(f => [f.id, f.cantidad]));
const traerQR = async (o = {conSesion: false}) => { const q = (await pedir("/rest/v1/ajustes?select=qr", o))[0]?.qr || ""; return q.startsWith("data:image/png;base64,") ? q : ""; };
