// Todo el contenido de la web vive acá. Para otro comercio, cambiá este archivo.
// Lo marcado "PENDIENTE CLIENTE" son datos de ejemplo a confirmar.
const CONFIG = {
  negocio: {
    nombre: "G.G. Aberturas",
    rubro: "Aberturas de aluminio y vidrio",
    localidad: "Canning",
    eslogan: "Aberturas, mamparas y espejos a medida",
  },
  contacto: {
    whatsapp: "5491178866044",
    mensajeWhatsapp: "¡Hola! Vi su web y quería consultar por un presupuesto.",
    telefono: "+54 11 7886-6044",
    instagram: "https://www.instagram.com/g.g._canning",
    zona: "Canning y alrededores, Buenos Aires",
    mapsEmbed: "https://www.google.com/maps?q=Canning,+Buenos+Aires&output=embed",
    mapsLink: "https://www.google.com/maps/search/?api=1&query=Canning,+Buenos+Aires", // PENDIENTE CLIENTE: dirección exacta
  },
  // 0 = domingo ... 6 = sábado. PENDIENTE CLIENTE
  horarios: {
    0: [], 1: [["08:00", "18:00"]], 2: [["08:00", "18:00"]], 3: [["08:00", "18:00"]],
    4: [["08:00", "18:00"]], 5: [["08:00", "18:00"]], 6: [["08:00", "13:00"]],
  },
  promo: {
    activa: true,
    destacado: "15% OFF",
    detalle: "Contratando 3 o más mosquiteros",
    zona: "Promoción especial · Canning y alrededores",
    puntos: ["Fabricación a medida", "Colocación profesional", "Reparación y recambio de telas"],
  },
  // precio = "desde" en pesos, editable desde /admin.html. PENDIENTE CLIENTE (valores de ejemplo)
  servicios: [
    { id: "aberturas", nombre: "Aberturas de aluminio", corto: "Puertas y ventanas", precio: 185000, foto: "img/cerramiento-vidriado.webp", icono: "ventana",
      texto: "Puertas, ventanas y paños fijos en aluminio, con vidrio simple o DVH. Medimos en tu obra, fabricamos a medida y las colocamos." },
    { id: "mamparas", nombre: "Mamparas de baño", corto: "Corredizas y fijas", precio: 210000, foto: "img/mampara-corrediza.webp", icono: "ducha",
      texto: "Mamparas corredizas y fijas en vidrio templado de seguridad. Diseño, funcionalidad y calidad a medida, con terminaciones prolijas." },
    { id: "espejos", nombre: "Espejos con luz LED", corto: "Personalizados", precio: 95000, foto: "img/espejo-oval-led.webp", icono: "espejo",
      texto: "Espejos personalizados, con o sin luz LED. Ovalados, rectangulares o a medida de tu baño, vestidor o living." },
    { id: "mosquiteros", nombre: "Mosquiteros", corto: "Fabricación y colocación", precio: 48000, foto: "img/mosquitero-corredizo.webp", icono: "mosquitero",
      texto: "Mosquiteros fijos y corredizos, fabricados a medida y colocados. Reparamos y cambiamos telas. Hoy con 15% OFF contratando 3 o más." },
    { id: "cerramientos", nombre: "Cerramientos y techos", corto: "Vidrio y DVH", precio: 0, foto: "img/cerramientos-ilustracion.webp", icono: "techo", // ilustración. PENDIENTE CLIENTE: reemplazar por foto real
      texto: "Cerramientos vidriados, galerías y techos vidriados en aluminio con DVH. Más luz, menos ruido y mejor aislación térmica." },
    { id: "barandas", nombre: "Barandas", corto: "Vidrio y aluminio", precio: 0, foto: "img/barandas-ilustracion.webp", icono: "baranda", // ilustración. PENDIENTE CLIENTE: reemplazar por foto real
      texto: "Barandas de vidrio y aluminio para escaleras, balcones y terrazas. Seguras, modernas y sin mantenimiento." },
  ],
  obras: [
    { foto: "img/cerramiento-vidriado.webp", titulo: "Cerramiento vidriado", detalle: "Puerta + paño fijo en aluminio negro" },
    { foto: "img/mampara-corrediza.webp", titulo: "Mampara corrediza", detalle: "Vidrio templado de seguridad" },
    { foto: "img/espejo-oval-led.webp", titulo: "Espejo oval con LED", detalle: "Luz cálida perimetral" },
    { foto: "img/bano-vidrio-fijo.webp", titulo: "Mampara fija", detalle: "Perfil negro, terminación minimalista" },
    { foto: "img/mampara-negra.webp", titulo: "Frente de ducha", detalle: "Paños corredizos con perfil negro" },
    { foto: "img/bano-ducha-dorada.webp", titulo: "Baño completo", detalle: "Vidrio fijo hasta el piso" },
    { foto: "img/espejo-largo-led.webp", titulo: "Espejo horizontal LED", detalle: "A medida de la mesada" },
    { foto: "img/mosquitero-corredizo.webp", titulo: "Mosquitero corredizo", detalle: "Para puertas ventana" },
  ],
  pasos: [
    { t: "Escribinos", d: "Contanos qué necesitás por WhatsApp. Mandanos una foto si podés." },
    { t: "Medimos y presupuestamos", d: "Vamos a tu casa u obra, tomamos medidas y te pasamos el presupuesto sin cargo." },
    { t: "Fabricamos y colocamos", d: "Fabricación a medida, terminaciones de calidad e instalación profesional." },
  ],
  seo: {
    titulo: "Aberturas de aluminio y mamparas en Canning | G.G. Aberturas",
    descripcion: "Aberturas de aluminio, cerramientos vidriados, mamparas, espejos LED y mosquiteros a medida en Canning. Pedí tu presupuesto sin cargo por WhatsApp.",
  },
};
