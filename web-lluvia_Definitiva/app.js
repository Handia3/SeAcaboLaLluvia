const piezas = [
  ["Mochila Haize", "Mochilas", 32, "#c8343f", "#1d6f8a", "rayas"],
  ["Mochila Ekaitz", "Mochilas", 32, "#f2c230", "#222222", "gajos"],
  ["Mochila Laino", "Mochilas", 32, "#2d3a5c", "#ffffff", "lunares"],
  ["Mochila Itzal", "Mochilas", 32, "#3f7d55", "#1f3b2c", "cuadros"],
  ["Bolsa Ane", "Bolsas", 15, "#1d6f8a", "#f2c230"],
  ["Bolsa Gorri", "Bolsas", 15, "#c8343f", "#1d6f8a"],
  ["Bolsa June", "Bolsas", 15, "#e8742c", "#222a44"],
  ["Capa Nube", "Mascotas", 25, "#3f7d55", "#c9dfa0"],
  ["Capa Lur", "Mascotas", 25, "#d1495b", "#edae49"],
  ["Funda Aner", "Fundas", 15, "#2a9d8f", "#e9c46a"],
  ["Funda Iker", "Fundas", 15, "#c8343f", "#2d3a5c"]
];

const i18n = {
  es: {
    franja: "Cada pieza es única: cuando se va, no hay otra igual",
    carrito_label: "Carrito",
    productos_label: "producto(s)",
    nav_inicio: "Inicio",
    nav_mochilas: "Mochilas",
    nav_bolsas: "Bolsas",
    nav_fundas: "Fundas",
    nav_mascotas: "Mascotas",
    nav_nosotros: "Nosotros",
    sec_todas: "Todas las piezas",
    sec_mochilas: "Mochilas",
    sec_bolsas: "Bolsas",
    sec_fundas: "Fundas",
    sec_mascotas: "Mascotas",
    buscar_ph: "Buscar pieza (ej. Haize, Bolsa, Capa)...",
    ord_def: "Ordenar: Destacados",
    ord_asc: "Precio: menor a mayor",
    ord_desc: "Precio: mayor a menor",
    sin_res: "No hemos encontrado piezas que coincidan con tu búsqueda.",
    sin_res_cat: "No hemos encontrado piezas en esta categoría.",
    badge_unica: "Pieza única",
    badge_vendida: "Vendida",
    btn_add: "Añadir al carro",
    btn_en_car: "En tu carrito",
    btn_vendida: "Vendida",
    btn_quitar: "Quitar",
    toast_add: '"{n}" añadido al carrito',
    toast_del: '"{n}" eliminado del carrito',
    toast_vac: "Carrito vaciado",
    nos_t: "Nosotros",
    nos_p: "Donde vivimos, la lluvia y el viento rompen muchos paraguas. Recuperamos su tela, y la de paraguas defectuosos que no se venden, para darle una nueva vida en forma de mochilas, bolsas, fundas y capas impermeables.",
    val1_t: "♻ Economía circular",
    val1_p: "Cada pieza evita residuos textiles y aprovecha materiales resistentes al agua.",
    val2_t: "✨ Diseño único",
    val2_p: "Al trabajar con paraguas recuperados, no existen dos piezas exactamente iguales.",
    val3_t: "📍 Producción local",
    val3_p: "Confeccionadas en Euskadi con especial cuidado en cada costura y detalle.",
    car_t: "Tu carrito",
    car_vacio: 'Tu carrito está vacío. <a href="index.html">Ver piezas</a>',
    car_sub: "Subtotal",
    car_env: "Envío estimado",
    car_gratis: "Gratis",
    car_tot: "Total",
    car_vac: "Vaciar carrito",
    pago_t: "Datos de envío y pago",
    pago_nom: "Nombre",
    pago_cor: "Correo",
    pago_dir: "Dirección",
    pago_met: "Forma de pago",
    pago_tar: "Tarjeta",
    pago_biz: "Bizum",
    pago_btn: "Confirmar pedido",
    ped_t: "Pedido {p} registrado",
    ped_p: "Total: <b>{t},00 €</b>. Hemos recibido tu solicitud y nos pondremos en contacto contigo para confirmar el envío y el pago.",
    ped_volver: "Volver al catálogo",
    pie_info: "Información",
    pie_i1: "Cada pieza es única",
    pie_i2: "Envío en 3-5 días laborables",
    pie_i3: "Devolución en 14 días",
    pie_i4: "Compromiso con el ODS 12",
    pie_tienda: "Tienda",
    pie_mi_car: "Mi carrito",
    pie_contacto: "Contacto",
    pie_horario: "Lunes a viernes, 9:00-17:00",
    pie_empresa: "Empresa",
    pie_sobre: "Sobre nosotros",
    pie_copy: "© 2026 SeAcaboLaLluvia. Todos los derechos reservados.",
    don_btn: "☂ Dona tu paraguas",
    don_t: "Dona tu paraguas",
    don_p: "¿Tienes un paraguas roto o que ya no usas? Dale una segunda vida: con su tela hacemos mochilas, bolsas y fundas.",
    don_h1: "¿Qué paraguas aceptamos?",
    don_u1_1: "Paraguas rotos o con varillas dobladas",
    don_u1_2: "Paraguas que ya no usas",
    don_u1_3: "Paraguas defectuosos que no se pueden vender (comercios)",
    don_h2: "Dónde entregarlo",
    don_u2_1: "Contenedor especial para paraguas",
    don_u2_2: "Comercios colaboradores de la zona",
    don_h3: "Beneficios",
    don_u3_1: "Descuento del 10 % en tu próxima compra",
    don_u3_2: "Menos residuos: tu paraguas no acaba en la basura",
    don_u3_3: "Contribuyes al ODS 12: producción y consumo responsables",
    don_h4: "Avísanos de tu donación",
    don_nom: "Nombre",
    don_num: "Número de paraguas",
    don_tipo: "Tipo",
    don_opt1: "Roto",
    don_opt2: "Usado",
    don_opt3: "Defectuoso sin vender",
    don_submit: "Quiero donar",
    don_ok: "¡Gracias! Tu código de donación es DON-{c}. Preséntalo al entregar el paraguas."
  },
  en: {
    franja: "Every piece is unique: once it's gone, there is no other like it",
    carrito_label: "Cart",
    productos_label: "item(s)",
    nav_inicio: "Home",
    nav_mochilas: "Backpacks",
    nav_bolsas: "Bags",
    nav_fundas: "Cases",
    nav_mascotas: "Pets",
    nav_nosotros: "About us",
    sec_todas: "All pieces",
    sec_mochilas: "Backpacks",
    sec_bolsas: "Bags",
    sec_fundas: "Cases",
    sec_mascotas: "Pets",
    buscar_ph: "Search piece (e.g. Haize, Bolsa, Capa)...",
    ord_def: "Sort: Featured",
    ord_asc: "Price: low to high",
    ord_desc: "Price: high to low",
    sin_res: "No pieces found matching your search.",
    sin_res_cat: "No pieces found in this category.",
    badge_unica: "One of a kind",
    badge_vendida: "Sold out",
    btn_add: "Add to cart",
    btn_en_car: "In your cart",
    btn_vendida: "Sold out",
    btn_quitar: "Remove",
    toast_add: '"{n}" added to cart',
    toast_del: '"{n}" removed from cart',
    toast_vac: "Cart emptied",
    nos_t: "About us",
    nos_p: "Where we live, rain and wind break many umbrellas. We recover their fabric—along with unsold defective umbrellas—to give them a second life as waterproof backpacks, bags, cases, and pet coats.",
    val1_t: "♻ Circular economy",
    val1_p: "Every piece prevents textile waste and reuses water-resistant materials.",
    val2_t: "✨ Unique design",
    val2_p: "By working with recovered umbrellas, no two pieces are ever exactly alike.",
    val3_t: "📍 Local production",
    val3_p: "Handcrafted in the Basque Country with special care in every seam and detail.",
    car_t: "Your cart",
    car_vacio: 'Your cart is empty. <a href="index.html">View pieces</a>',
    car_sub: "Subtotal",
    car_env: "Estimated shipping",
    car_gratis: "Free",
    car_tot: "Total",
    car_vac: "Empty cart",
    pago_t: "Shipping & payment details",
    pago_nom: "Name",
    pago_cor: "Email",
    pago_dir: "Address",
    pago_met: "Payment method",
    pago_tar: "Card",
    pago_biz: "Bizum",
    pago_btn: "Confirm order",
    ped_t: "Order {p} registered",
    ped_p: "Total: <b>{t},00 €</b>. We have received your request and will contact you to confirm shipping and payment.",
    ped_volver: "Back to catalog",
    pie_info: "Information",
    pie_i1: "Every piece is unique",
    pie_i2: "Shipping in 3-5 business days",
    pie_i3: "14-day returns",
    pie_i4: "Committed to SDG 12",
    pie_tienda: "Shop",
    pie_mi_car: "My cart",
    pie_contacto: "Contact",
    pie_horario: "Monday to Friday, 9:00-17:00",
    pie_empresa: "Company",
    pie_sobre: "About us",
    pie_copy: "© 2026 SeAcaboLaLluvia. All rights reserved.",
    don_btn: "☂ Donate your umbrella",
    don_t: "Donate your umbrella",
    don_p: "Have a broken or unused umbrella? Give it a second life: we turn its fabric into backpacks, bags, and cases.",
    don_h1: "Which umbrellas do we accept?",
    don_u1_1: "Broken umbrellas or bent ribs",
    don_u1_2: "Umbrellas you no longer use",
    don_u1_3: "Unsold defective umbrellas (shops)",
    don_h2: "Where to drop it off",
    don_u2_1: "Special umbrella recycling bin",
    don_u2_2: "Local partner shops",
    don_h3: "Benefits",
    don_u3_1: "10% discount on your next purchase",
    don_u3_2: "Less waste: your umbrella stays out of the trash",
    don_u3_3: "Support SDG 12: responsible consumption and production",
    don_h4: "Let us know about your donation",
    don_nom: "Name",
    don_num: "Number of umbrellas",
    don_tipo: "Type",
    don_opt1: "Broken",
    don_opt2: "Used",
    don_opt3: "Unsold defective",
    don_submit: "I want to donate",
    don_ok: "Thank you! Your donation code is DON-{c}. Show it when dropping off the umbrella."
  },
  eu: {
    franja: "Pieza bakoitza bakarra da: joaten denean, ez dago beste berdina",
    carrito_label: "Saskia",
    productos_label: "produktu",
    nav_inicio: "Hasiera",
    nav_mochilas: "Motxilak",
    nav_bolsas: "Poltsak",
    nav_fundas: "Zorroak",
    nav_mascotas: "Maskotak",
    nav_nosotros: "Gu",
    sec_todas: "Pieza guztiak",
    sec_mochilas: "Motxilak",
    sec_bolsas: "Poltsak",
    sec_fundas: "Zorroak",
    sec_mascotas: "Maskotak",
    buscar_ph: "Bilatu pieza (adib. Haize, Bolsa, Capa)...",
    ord_def: "Ordenatu: Nabarmenduak",
    ord_asc: "Prezioa: txikienetik handienera",
    ord_desc: "Prezioa: handienetik txikienera",
    sin_res: "Ez dugu zure bilaketarekin bat datorren piezarik aurkitu.",
    sin_res_cat: "Ez dugu piezarik aurkitu kategoria honetan.",
    badge_unica: "Pieza bakarra",
    badge_vendida: "Salduta",
    btn_add: "Saskira gehitu",
    btn_en_car: "Zure saskian",
    btn_vendida: "Salduta",
    btn_quitar: "Kendu",
    toast_add: '"{n}" saskira gehitu da',
    toast_del: '"{n}" saskitik kendu da',
    toast_vac: "Saskia hustu da",
    nos_t: "Gu",
    nos_p: "Bizi garen lekuan, euriak eta haizeak aterki asko hausten dituzte. Haien oihala berreskuratzen dugu, baita saltzen ez diren aterki akastunena ere, motxila, poltsa, zorro eta maskotentzako kapa iragazgaitz bihurtzeko.",
    val1_t: "♻ Ekonomia zirkularra",
    val1_p: "Pieza bakoitzak ehun-hondakinak saihesten ditu eta urarekiko erresistenteak diren materialak aprobetxatzen ditu.",
    val2_t: "✨ Diseinu bakarra",
    val2_p: "Berreskuratutako aterkiekin lan egitean, ez daude guztiz berdinak diren bi pieza.",
    val3_t: "📍 Tokiko ekoizpena",
    val3_p: "Euskadin eginak, jostura eta xehetasun bakoitzean arreta berezia jarriz.",
    car_t: "Zure saskia",
    car_vacio: 'Zure saskia hutsik dago. <a href="index.html">Ikusi piezak</a>',
    car_sub: "Azpitotala",
    car_env: "Bidalketa estimatua",
    car_gratis: "Doan",
    car_tot: "Guztira",
    car_vac: "Saskia hustu",
    pago_t: "Bidalketa eta ordainketa datuak",
    pago_nom: "Izena",
    pago_cor: "Posta elektronikoa",
    pago_dir: "Helbidea",
    pago_met: "Ordainketa modua",
    pago_tar: "Txartela",
    pago_biz: "Bizum",
    pago_btn: "Eskaera baieztatu",
    ped_t: "{p} eskaera erregistratu da",
    ped_p: "Guztira: <b>{t},00 €</b>. Zure eskaera jaso dugu eta zurekin harremanetan jarriko gara bidalketa eta ordainketa baieztatzeko.",
    ped_volver: "Katalogora itzuli",
    pie_info: "Informazioa",
    pie_i1: "Pieza bakoitza bakarra da",
    pie_i2: "Bidalketa 3-5 lanegunetan",
    pie_i3: "14 eguneko itzulketa",
    pie_i4: "12. GJHarekiko konpromisoa",
    pie_tienda: "Denda",
    pie_mi_car: "Nire saskia",
    pie_contacto: "Kontaktua",
    pie_horario: "Astelehenetik ostiralera, 9:00-17:00",
    pie_empresa: "Enpresa",
    pie_sobre: "Guri buruz",
    pie_copy: "© 2026 SeAcaboLaLluvia. Eskubide guztiak erreserbatuta.",
    don_btn: "☂ Eman zure aterkia",
    don_t: "Eman zure aterkia",
    don_p: "Aterki hautsi bat edo erabiltzen ez duzun bat duzu? Eman bigarren bizitza bat: bere oihalarekin motxilak, poltsak eta zorroak egiten ditugu.",
    don_h1: "Zein aterki onartzen ditugu?",
    don_u1_1: "Aterki hautsiak edo hagaxka okertuak dituztenak",
    don_u1_2: "Jada erabiltzen ez dituzun aterkiak",
    don_u1_3: "Saldu ezin diren aterki akastunak (dendak)",
    don_h2: "Non entregatu",
    don_u2_1: "Aterkientzako edukiontzi berezia",
    don_u2_2: "Inguruko denda laguntzaileak",
    don_h3: "Onurak",
    don_u3_1: "% 10eko deskontua zure hurrengo erosketan",
    don_u3_2: "Hondakin gutxiago: zure aterkia ez da zaborrera joaten",
    don_u3_3: "12. GJHn laguntzen duzu: ekoizpen eta kontsumo arduratsua",
    don_h4: "Jakinarazi zure dohaintza",
    don_nom: "Izena",
    don_num: "Aterki kopurua",
    don_tipo: "Mota",
    don_opt1: "Hautsia",
    don_opt2: "Erabilia",
    don_opt3: "Saldu gabeko akastuna",
    don_submit: "Eman nahi dut",
    don_ok: "Eskerrik asko! Zure dohaintza kodea DON-{c} da. Erakutsi aterkia entregatzean."
  }
};

let lang = "es";
try {
  const saved = localStorage.getItem("lang");
  if (saved && i18n[saved]) lang = saved;
} catch (e) {}

const t = key => (i18n[lang] && i18n[lang][key]) || i18n.es[key] || key;

const slug = n => n.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/ /g, "-");
const $ = id => document.getElementById(id);

let vendidas = [];
try { vendidas = JSON.parse(localStorage.getItem("vendidas")) || []; } catch (e) {}

let carro = [];
try { carro = JSON.parse(localStorage.getItem("carro")) || []; } catch (e) {}

let toastTimer;
function notificar(msg) {
  const el = $("toast");
  if (!el) return;
  el.textContent = msg;
  el.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { el.hidden = true; }, 2400);
}

// Tema claro / oscuro persistente
const temaBtn = $("tema-btn");
const aplicarTema = tema => {
  if (tema === "dark" || tema === "light") {
    document.documentElement.dataset.theme = tema;
  } else {
    delete document.documentElement.dataset.theme;
  }
  if (temaBtn) temaBtn.textContent = tema === "dark" ? "☀️" : "🌙";
};
try { aplicarTema(localStorage.getItem("tema") || ""); } catch (e) {}
if (temaBtn) {
  temaBtn.onclick = () => {
    const actual = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    try { localStorage.setItem("tema", actual); } catch (e) {}
    aplicarTema(actual);
  };
}

function guardar() {
  try { localStorage.setItem("carro", JSON.stringify(carro)); } catch (e) {}
  const mias = piezas.filter(p => carro.includes(p[0]));
  const total = mias.reduce((acc, p) => acc + p[2], 0);
  if ($("num")) $("num").textContent = mias.length;
  if ($("total")) $("total").textContent = total;
  if ($("subtotal")) $("subtotal").textContent = `${total},00 €`;
  if ($("total-resumen")) $("total-resumen").textContent = `${total},00 €`;
}

function pintarProductos() {
  const cat = document.body.dataset.cat;
  const contenedor = $("libres");
  if (!contenedor) return;
  const buscar = $("buscar") ? $("buscar").value.trim().toLowerCase() : "";
  const orden = $("ordenar") ? $("ordenar").value : "defecto";

  let lista = piezas.filter(p => (!cat || p[1] === cat) && p[0].toLowerCase().includes(buscar));
  if (orden === "asc") lista = [...lista].sort((a, b) => a[2] - b[2]);
  if (orden === "desc") lista = [...lista].sort((a, b) => b[2] - a[2]);

  contenedor.innerHTML = "";
  if ($("sin-resultados")) $("sin-resultados").hidden = lista.length > 0;

  lista.forEach(([nombre, , precio]) => {
    const estaVendida = vendidas.includes(nombre);
    const el = document.createElement("article");
    el.innerHTML = `
      <div class="foto">
        <span class="badge ${estaVendida ? "badge-vendida" : ""}">${estaVendida ? t("badge_vendida") : t("badge_unica")}</span>
        <img src="img/${slug(nombre)}.jpg" alt="${nombre}" loading="lazy">
      </div>
      <p>${nombre}<span class="precio">${precio},00 €</span></p>
      <button type="button" class="add">${t("btn_add")}</button>`;
    const btn = el.querySelector("button");
    const marcar = () => {
      btn.textContent = t("btn_en_car");
      btn.disabled = true;
    };
    if (carro.includes(nombre)) marcar();
    if (estaVendida) {
      btn.textContent = t("btn_vendida");
      btn.disabled = true;
    }
    btn.onclick = () => {
      if (!carro.includes(nombre)) {
        carro.push(nombre);
        marcar();
        guardar();
        notificar(t("toast_add").replace("{n}", nombre));
      }
    };
    contenedor.append(el);
  });
}

function pintarCarrito() {
  const caja = $("lista");
  if (!caja) return;
  caja.innerHTML = "";
  const mias = piezas.filter(p => carro.includes(p[0]));
  if ($("pago")) $("pago").hidden = !mias.length;
  if ($("resumen-wrap")) $("resumen-wrap").hidden = !mias.length;
  if (!mias.length) {
    caja.innerHTML = `<p class="centro">${t("car_vacio")}</p>`;
    return;
  }
  mias.forEach(([nombre, , precio]) => {
    const fila = document.createElement("div");
    fila.className = "fila";
    fila.innerHTML = `
      <img src="img/${slug(nombre)}.jpg" alt="${nombre}">
      <span>${nombre}</span>
      <b>${precio},00 €</b>
      <button type="button" class="add">${t("btn_quitar")}</button>`;
    fila.querySelector("button").onclick = () => {
      carro = carro.filter(n => n !== nombre);
      guardar();
      pintarCarrito();
      notificar(t("toast_del").replace("{n}", nombre));
    };
    caja.append(fila);
  });
}

function pintarPie() {
  const pie = document.querySelector("footer");
  if (!pie) return;
  pie.innerHTML = `
    <div class="pie">
      <section>
        <h3>${t("pie_info")}</h3>
        <ul class="iconos">
          <li><i>♻</i>${t("pie_i1")}</li>
          <li><i>🚚</i>${t("pie_i2")}</li>
          <li><i>↩</i>${t("pie_i3")}</li>
          <li><i>🌍</i>${t("pie_i4")}</li>
        </ul>
      </section>
      <section>
        <h3>${t("pie_tienda")}</h3>
        <ul>
          <li><a href="mochilas.html">${t("nav_mochilas")}</a></li>
          <li><a href="bolsas.html">${t("nav_bolsas")}</a></li>
          <li><a href="fundas.html">${t("nav_fundas")}</a></li>
          <li><a href="mascotas.html">${t("nav_mascotas")}</a></li>
          <li><a href="carrito.html">${t("pie_mi_car")}</a></li>
        </ul>
      </section>
      <section>
        <h3>${t("pie_contacto")}</h3>
        <ul class="iconos">
          <li><i>✉</i><a href="mailto:SeAcaboLaLluvia@hotmail.com">SeAcaboLaLluvia@hotmail.com</a></li>
          <li><i>📍</i>Euskadi, España</li>
          <li><i>🕘</i>${t("pie_horario")}</li>
        </ul>
      </section>
      <section>
        <h3>${t("pie_empresa")}</h3>
        <ul>
          <li><a href="nosotros.html">${t("pie_sobre")}</a></li>
          <li><a href="index.html">${t("nav_inicio")}</a></li>
        </ul>
      </section>
    </div>
    <p><small>${t("pie_copy")}</small></p>`;
}

const btnDonar = document.createElement("button");
btnDonar.type = "button";
btnDonar.className = "donar-btn";

const dlg = document.createElement("dialog");
dlg.className = "donar";
dlg.setAttribute("aria-labelledby", "donar-t");
document.body.append(btnDonar, dlg);

function pintarDonar() {
  btnDonar.innerHTML = t("don_btn");
  dlg.innerHTML = `
    <button type="button" class="donar-x" aria-label="Cerrar">✕</button>
    <h2 id="donar-t">${t("don_t")}</h2>
    <p>${t("don_p")}</p>
    <h3>${t("don_h1")}</h3>
    <ul>
      <li>${t("don_u1_1")}</li>
      <li>${t("don_u1_2")}</li>
      <li>${t("don_u1_3")}</li>
    </ul>
    <h3>${t("don_h2")}</h3>
    <ul>
      <li>${t("don_u2_1")}</li>
      <li>${t("don_u2_2")}</li>
    </ul>
    <h3>${t("don_h3")}</h3>
    <ul>
      <li>${t("don_u3_1")}</li>
      <li>${t("don_u3_2")}</li>
      <li>${t("don_u3_3")}</li>
    </ul>
    <h3>${t("don_h4")}</h3>
    <form id="donar-f">
      <label>${t("don_nom")} <input required autocomplete="name"></label>
      <label>${t("don_num")} <input type="number" min="1" max="20" value="1" required></label>
      <label>${t("don_tipo")}
        <select>
          <option>${t("don_opt1")}</option>
          <option>${t("don_opt2")}</option>
          <option>${t("don_opt3")}</option>
        </select>
      </label>
      <button type="submit" class="add btn-primario">${t("don_submit")}</button>
    </form>
    <p id="donar-ok" role="status" hidden></p>`;
  dlg.querySelector(".donar-x").onclick = () => dlg.close();
  dlg.querySelector("#donar-f").onsubmit = e => {
    e.preventDefault();
    const ok = dlg.querySelector("#donar-ok");
    ok.hidden = false;
    ok.textContent = t("don_ok").replace("{c}", Date.now().toString().slice(-5));
    e.target.reset();
  };
}

btnDonar.onclick = () => dlg.showModal();
dlg.onclick = e => { if (e.target === dlg) dlg.close(); };

function aplicarIdioma(nuevo) {
  lang = i18n[nuevo] ? nuevo : "es";
  document.documentElement.lang = lang;
  try { localStorage.setItem("lang", lang); } catch (e) {}
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.dataset.i18n;
    if (key === "car_vacio") return;
    el.textContent = t(key);
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
    el.placeholder = t(el.dataset.i18nPlaceholder);
  });
  const sel = $("lang-sel");
  if (sel) sel.value = lang;
  pintarPie();
  pintarDonar();
  pintarProductos();
  pintarCarrito();
}

const langSel = $("lang-sel");
if (langSel) {
  langSel.value = lang;
  langSel.onchange = () => aplicarIdioma(langSel.value);
}

guardar();
aplicarIdioma(lang);

if ($("libres")) {
  if ($("buscar")) $("buscar").oninput = pintarProductos;
  if ($("ordenar")) $("ordenar").onchange = pintarProductos;
}

if ($("vaciar-btn")) {
  $("vaciar-btn").onclick = () => {
    carro = [];
    guardar();
    pintarCarrito();
    notificar(t("toast_vac"));
  };
}

if ($("pago")) {
  $("pago").onsubmit = e => {
    e.preventDefault();
    const total = $("total").textContent;
    const pedido = "SL-" + Date.now().toString().slice(-6);
    vendidas = [...new Set(vendidas.concat(carro))];
    carro = [];
    try { localStorage.setItem("vendidas", JSON.stringify(vendidas)); } catch (x) {}
    guardar();
    pintarCarrito();
    $("lista").innerHTML = `
      <div class="centro">
        <h2>${t("ped_t").replace("{p}", pedido)}</h2>
        <p>${t("ped_p").replace("{t}", total)}</p>
        <p><a href="index.html">${t("ped_volver")}</a></p>
      </div>`;
  };
}
