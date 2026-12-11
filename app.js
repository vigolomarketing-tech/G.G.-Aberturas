(() => {
const C = CONFIG, $ = (s, r = document) => r.querySelector(s);
const ars = n => "$ " + Number(n).toLocaleString("es-AR", { maximumFractionDigits: 0 });
const wa = (txt) => `https://wa.me/${C.contacto.whatsapp}?text=${encodeURIComponent(txt)}`;
let ov = {};
try { ov = JSON.parse(localStorage.getItem("gg_overrides") || "{}"); } catch (e) {}
const S = C.servicios.map(s => ({ ...s, ...(ov[s.id] || {}) }));

// WhatsApp en todos los botones
document.querySelectorAll("[data-wa]").forEach(a => a.href = wa(a.dataset.msg || C.contacto.mensajeWhatsapp));
$("#tel").href = "tel:" + C.contacto.telefono.replace(/[^+\d]/g, "");
$("#ig").href = C.contacto.instagram;
$("#map").src = C.contacto.mapsEmbed;
$("#year").textContent = new Date().getFullYear();

// servicios
const bento = $("#bento");
S.forEach(s => {
  const b = document.createElement("button");
  b.className = "tile" + (s.foto ? "" : " ico");
  b.innerHTML = (s.foto ? `<img src="${s.foto}" alt="${s.nombre}" loading="lazy">` : `<svg><use href="#i-${s.icono}"/></svg>`) +
    `<div class="tx"><h3>${s.nombre}</h3><small>${s.corto}</small>${s.precio ? `<span class="pr">Desde ${ars(s.precio)}</span>` : ""}</div>`;
  b.onclick = () => openQV(s);
  bento.append(b);
});
const qv = $("#qv");
function openQV(s) {
  $("#qvc").innerHTML = (s.foto ? `<img class="qv-img" src="${s.foto}" alt="${s.nombre}">` : `<div class="qv-ico"><svg><use href="#i-${s.icono}"/></svg></div>`) +
    `<div class="qv-body"><h3>${s.nombre}</h3><p>${s.texto}</p>${s.precio ? `<p class="pr">Desde ${ars(s.precio)} (referencia, se confirma con la medición)</p>` : ""}
    <a class="btn btn-wa" href="${wa(`¡Hola! Quiero un presupuesto de: ${s.nombre}.`)}"><svg><use href="#wa"/></svg>Pedir presupuesto</a></div>`;
  qv.showModal();
}
qv.addEventListener("click", e => { if (e.target === qv) qv.close(); });

// select del formulario
$("#serv").innerHTML = S.map(s => `<option>${s.nombre}</option>`).join("") + "<option>Otra consulta</option>";

// obras: coverflow
const flow = $("#flow");
C.obras.forEach(o => {
  const c = document.createElement("figure");
  c.className = "card";
  c.innerHTML = `<img src="${o.foto}" alt="${o.titulo}" loading="lazy"><div><b>${o.titulo}</b><span>${o.detalle}</span></div>`;
  flow.append(c);
});
const cards = [...flow.children];
function cover() {
  const mid = flow.scrollLeft + flow.clientWidth / 2;
  cards.forEach(c => {
    const d = (c.offsetLeft + c.offsetWidth / 2 - mid) / 320;
    const a = Math.max(-1.6, Math.min(1.6, d));
    c.style.transform = `rotateY(${-a * 28}deg) scale(${1 - Math.min(Math.abs(a), 1.6) * .1})`;
    c.style.opacity = 1 - Math.min(Math.abs(a), 1.6) * .22;
  });
}
flow.addEventListener("scroll", () => requestAnimationFrame(cover), { passive: true });
$("#prev").onclick = () => flow.scrollBy({ left: -320, behavior: "smooth" });
$("#next").onclick = () => flow.scrollBy({ left: 320, behavior: "smooth" });
addEventListener("load", () => { flow.scrollLeft = 320 * 1; cover(); });
cover();

// promo
const P = C.promo, pr = $("#promo");
if (P.activa) {
  pr.hidden = false;
  $(".tag", pr).textContent = P.zona;
  $(".big", pr).textContent = P.destacado;
  $(".det", pr).textContent = P.detalle;
  $("ul", pr).innerHTML = P.puntos.map(p => `<li>${p}</li>`).join("");
} else $("#como").style.paddingTop = "110px";

// pasos
$("#steps").innerHTML = C.pasos.map(p => `<li><b>${p.t}</b><p>${p.d}</p></li>`).join("");

// formulario
$("#form").addEventListener("submit", e => {
  e.preventDefault();
  const f = new FormData(e.target), g = k => (f.get(k) || "").toString().trim();
  const L = ["¡Hola! Quiero pedir un presupuesto sin cargo.", `Nombre: ${g("nombre")}`, `Necesito: ${g("serv")}`];
  if (g("zona")) L.push(`Zona: ${g("zona")}`);
  if (g("medidas")) L.push(`Medidas aprox.: ${g("medidas")}`);
  if (g("extra")) L.push(`Detalle: ${g("extra")}`);
  window.open(wa(L.join("\n")), "_blank", "noopener");
});

// horarios + abierto ahora
const DIAS = ["Domingo", "Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"];
$("#horas").innerHTML = [1, 2, 3, 4, 5, 6, 0].map(d => `<li><span>${DIAS[d]}</span><span>${C.horarios[d].length ? C.horarios[d].map(t => t.join(" a ") + " hs").join(" y ") : "Cerrado"}</span></li>`).join("");
const now = new Date(new Date().toLocaleString("en-US", { timeZone: "America/Argentina/Buenos_Aires" }));
const mins = now.getHours() * 60 + now.getMinutes();
const toM = t => { const [h, m] = t.split(":").map(Number); return h * 60 + m; };
const abierto = (C.horarios[now.getDay()] || []).some(([a, b]) => mins >= toM(a) && mins < toM(b));
const op = $("#open"); op.textContent = abierto ? "Abierto ahora" : "Cerrado ahora · escribinos y te respondemos apenas abrimos"; op.classList.toggle("on", abierto);

// menú
const nav = $("#nav"), bg = $("#burger");
bg.onclick = () => { const o = nav.classList.toggle("open"); bg.setAttribute("aria-expanded", o); };
nav.addEventListener("click", e => { if (e.target.tagName === "A") { nav.classList.remove("open"); bg.setAttribute("aria-expanded", false); } });

// ventana 3D del hero
const win = $("#win"), stage = $("#stage");
let open = 0, target = 0, auto = true;
const reduce = matchMedia("(prefers-reduced-motion:reduce)").matches;
function setOpen(v) { open = v; win.style.setProperty("--open", v); }
stage.addEventListener("pointermove", e => {
  const r = stage.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
  win.style.setProperty("--ry", (-14 + x * 26) + "deg"); win.style.setProperty("--rx", (4 - y * 14) + "deg");
});
win.addEventListener("click", () => { auto = false; setOpen(open > .5 ? 0 : 1); });
let sx = null;
win.addEventListener("pointerdown", e => { sx = e.clientX; });
addEventListener("pointerup", e => { if (sx !== null && Math.abs(e.clientX - sx) > 30) { auto = false; setOpen(e.clientX < sx ? 1 : 0); } sx = null; });
addEventListener("deviceorientation", e => { if (e.gamma != null) win.style.setProperty("--ry", (-14 + Math.max(-30, Math.min(30, e.gamma)) * .6) + "deg"); });
if (!reduce) { setTimeout(() => auto && setOpen(1), 1400); setInterval(() => auto && setOpen(open ? 0 : 1), 4200); }

// loader
addEventListener("load", () => setTimeout(() => $("#loader").classList.add("off"), 700));
setTimeout(() => $("#loader").classList.add("off"), 2500);
})();
