// =========================================================
// 1. CONFIGURACIÓN E INVENTARIO INICIAL DE LULUCECITAS
// =========================================================
const DEFAULT_CONFIG = {
  whatsapp: "56900000000", // Cambiar por el número real de la tienda
  gmail: "lulucecitas.talca@gmail.com",
  pin: "1234",
  sheetUrl: ""
};

// Cada variante tiene su propio ID, precio, stock e imagen para control real
const DEFAULT_PRODUCTS = [
  // --- SECCIÓN 1: ALFOMBRAS / LIMPIAPIÉS ---
  {
    id: "alf-1",
    section: "alfombras",
    sectionTitle: "1. Alfombras / Limpiapiés Navideños",
    groupName: "Limpiapie Navideño",
    variantName: "Modelo 1: Rojo Esferas Doradas",
    specs: "Diseño Merry Christmas & Happy New Year",
    price: 1000,
    stock: 5,
    emoji: "🎄",
    img: "img/alfombra-1.png"
  },
  {
    id: "alf-2",
    section: "alfombras",
    sectionTitle: "1. Alfombras / Limpiapiés Navideños",
    groupName: "Limpiapie Navideño",
    variantName: "Modelo 2: Azul Viejito Pascuero y Nieve",
    specs: "Diseño corona navideña y muñeco de nieve",
    price: 1000,
    stock: 4,
    emoji: "⛄",
    img: "img/alfombra-2.png"
  },
  {
    id: "alf-3",
    section: "alfombras",
    sectionTitle: "1. Alfombras / Limpiapiés Navideños",
    groupName: "Limpiapie Navideño",
    variantName: "Modelo 3: Rojo Árbol y Brindis",
    specs: "Diseño árbol con regalos y copas",
    price: 1000,
    stock: 6,
    emoji: "🥂",
    img: "img/alfombra-3.png"
  },
  {
    id: "alf-4",
    section: "alfombras",
    sectionTitle: "1. Alfombras / Limpiapiés Navideños",
    groupName: "Limpiapie Navideño",
    variantName: "Modelo 4: Rojo Duende Gorro Verde",
    specs: "Diseño gnomo navideño con regalo",
    price: 1000,
    stock: 3,
    emoji: "🎅",
    img: "img/alfombra-4.png"
  },
  {
    id: "alf-5",
    section: "alfombras",
    sectionTitle: "1. Alfombras / Limpiapiés Navideños",
    groupName: "Limpiapie Navideño",
    variantName: "Modelo 5: Rojo Pascuero con Farol",
    specs: "Diseño Merry Christmas con farol",
    price: 1000,
    stock: 5,
    emoji: "🏮",
    img: "img/alfombra-5.png"
  },
  {
    id: "alf-6",
    section: "alfombras",
    sectionTitle: "1. Alfombras / Limpiapiés Navideños",
    groupName: "Limpiapie Navideño",
    variantName: "Modelo 6: Rojo Esferas Colgantes",
    specs: "Diseño artístico de esferas navideñas",
    price: 1000,
    stock: 4,
    emoji: "🔮",
    img: "img/alfombra-6.png"
  },

  // --- SECCIÓN 2: LUCES DE AMPOLLETAS (PRENDIDAS Y APAGADAS) ---
  {
    id: "amp-10m",
    section: "ampolletas",
    sectionTitle: "2. Luces de Ampolletas (Vista Prendida / Apagada)",
    groupName: "Guirnalda Solar de Ampolletas",
    variantName: "10 metros · 10 ampolletas · Luz cálida",
    specs: "Panel solar incluido · Ideal exterior/terraza",
    price: 7000,
    stock: 4,
    emoji: "💡",
    img: "img/ampolletas-prendida.png",
    imgOff: "img/ampolletas-apagada.png" // Segunda imagen (apagada)
  },

  // --- SECCIÓN 3: GUIRNALDAS SOLARES (FLORES Y DISEÑOS) ---
  {
    id: "guir-flores-cal",
    section: "guirnaldas",
    sectionTitle: "3. Guirnaldas Solares (Flores y Figuras)",
    groupName: "Guirnalda Solar de Flores",
    variantName: "5 metros · Luz cálida",
    specs: "Con panel solar",
    price: 3000,
    stock: 6,
    emoji: "🌸",
    img: "img/flores-calida.png"
  },
  {
    id: "guir-flores-multi",
    section: "guirnaldas",
    sectionTitle: "3. Guirnaldas Solares (Flores y Figuras)",
    groupName: "Guirnalda Solar de Flores",
    variantName: "5 metros · Luz multicolor",
    specs: "Con panel solar",
    price: 3000,
    stock: 5,
    emoji: "🌺",
    img: "img/flores-multicolor.png"
  },
  {
    id: "guir-colibri-cal",
    section: "guirnaldas",
    sectionTitle: "3. Guirnaldas Solares (Flores y Figuras)",
    groupName: "Guirnalda Solar de Colibrí",
    variantName: "5 metros · Luz cálida",
    specs: "Con panel solar",
    price: 3000,
    stock: 4,
    emoji: "🐦",
    img: "img/colibri-calida.png"
  },
  {
    id: "guir-colibri-multi",
    section: "guirnaldas",
    sectionTitle: "3. Guirnaldas Solares (Flores y Figuras)",
    groupName: "Guirnalda Solar de Colibrí",
    variantName: "5 metros · Luz multicolor",
    specs: "Con panel solar",
    price: 3000,
    stock: 5,
    emoji: "🌈",
    img: "img/colibri-multicolor.png"
  },
  {
    id: "guir-abejas-cal",
    section: "guirnaldas",
    sectionTitle: "3. Guirnaldas Solares (Flores y Figuras)",
    groupName: "Guirnalda Solar de Abejitas",
    variantName: "5 metros · Luz cálida",
    specs: "Con panel solar",
    price: 3000,
    stock: 4,
    emoji: "🐝",
    img: "img/abejas-calida.png"
  },
  {
    id: "guir-abejas-multi",
    section: "guirnaldas",
    sectionTitle: "3. Guirnaldas Solares (Flores y Figuras)",
    groupName: "Guirnalda Solar de Abejitas",
    variantName: "5 metros · Luz multicolor",
    specs: "Con panel solar",
    price: 3000,
    stock: 4,
    emoji: "✨",
    img: "img/abejas-multicolor.png"
  },
  {
    id: "guir-mariposas-5cal",
    section: "guirnaldas",
    sectionTitle: "3. Guirnaldas Solares (Flores y Figuras)",
    groupName: "Guirnalda Solar de Mariposas",
    variantName: "5 metros · Luz cálida",
    specs: "Con panel solar",
    price: 3000,
    stock: 5,
    emoji: "🦋",
    img: "img/mariposas-calida.png"
  },
  {
    id: "guir-mariposas-6multi",
    section: "guirnaldas",
    sectionTitle: "3. Guirnaldas Solares (Flores y Figuras)",
    groupName: "Guirnalda Solar de Mariposas",
    variantName: "6 metros · Luz multicolor",
    specs: "Con panel solar",
    price: 3000,
    stock: 5,
    emoji: "🦋",
    img: "img/mariposas-multicolor.png"
  },
  {
    id: "guir-libelulas-65cal",
    section: "guirnaldas",
    sectionTitle: "3. Guirnaldas Solares (Flores y Figuras)",
    groupName: "Guirnalda Solar de Libélulas",
    variantName: "6,5 metros · Luz cálida",
    specs: "Con panel solar",
    price: 3000,
    stock: 3,
    emoji: "🌿",
    img: "img/libelulas-calida.png"
  },
  {
    id: "guir-libelulas-5multi",
    section: "guirnaldas",
    sectionTitle: "3. Guirnaldas Solares (Flores y Figuras)",
    groupName: "Guirnalda Solar de Libélulas",
    variantName: "5 metros · Luz multicolor",
    specs: "Con panel solar",
    price: 3000,
    stock: 4,
    emoji: "💫",
    img: "img/libelulas-multicolor.png"
  },
  {
    id: "guir-rosas-cal",
    section: "guirnaldas",
    sectionTitle: "3. Guirnaldas Solares (Flores y Figuras)",
    groupName: "Guirnalda Solar de Rosas",
    variantName: "6 metros · Luz cálida",
    specs: "Con panel solar",
    price: 3000,
    stock: 5,
    emoji: "🌹",
    img: "img/rosas-calida.png"
  },
  {
    id: "guir-rosas-multi",
    section: "guirnaldas",
    sectionTitle: "3. Guirnaldas Solares (Flores y Figuras)",
    groupName: "Guirnalda Solar de Rosas",
    variantName: "6 metros · Luz multicolor",
    specs: "Con panel solar",
    price: 3000,
    stock: 5,
    emoji: "💐",
    img: "img/rosas-multicolor.png"
  },
  {
    id: "guir-estrellas-5cal",
    section: "guirnaldas",
    sectionTitle: "3. Guirnaldas Solares (Flores y Figuras)",
    groupName: "Guirnalda Solar de Estrellas",
    variantName: "5 metros · Luz cálida",
    specs: "Con panel solar",
    price: 3000,
    stock: 6,
    emoji: "⭐",
    img: "img/estrellas-5cal.png"
  },
  {
    id: "guir-estrellas-5multi",
    section: "guirnaldas",
    sectionTitle: "3. Guirnaldas Solares (Flores y Figuras)",
    groupName: "Guirnalda Solar de Estrellas",
    variantName: "5 metros · Luz multicolor",
    specs: "Con panel solar",
    price: 3000,
    stock: 6,
    emoji: "🌟",
    img: "img/estrellas-5multi.png"
  },
  {
    id: "guir-estrellas-6cal",
    section: "guirnaldas",
    sectionTitle: "3. Guirnaldas Solares (Flores y Figuras)",
    groupName: "Guirnalda Solar de Estrellas",
    variantName: "6 metros · Luz cálida",
    specs: "Con panel solar",
    price: 3000,
    stock: 4,
    emoji: "⭐",
    img: "img/estrellas-6cal.png"
  },
  {
    id: "guir-estrellas-6multi",
    section: "guirnaldas",
    sectionTitle: "3. Guirnaldas Solares (Flores y Figuras)",
    groupName: "Guirnalda Solar de Estrellas",
    variantName: "6 metros · Luz multicolor",
    specs: "Con panel solar",
    price: 3000,
    stock: 4,
    emoji: "🌟",
    img: "img/estrellas-6multi.png"
  },
  {
    id: "guir-pelotitas-cal",
    section: "guirnaldas",
    sectionTitle: "3. Guirnaldas Solares (Flores y Figuras)",
    groupName: "Guirnalda Solar de Pelotitas",
    variantName: "5 metros · Luz cálida",
    specs: "Con panel solar",
    price: 3000,
    stock: 5,
    emoji: "🌕",
    img: "img/pelotitas-calida.png"
  },
  {
    id: "guir-pelotitas-multi",
    section: "guirnaldas",
    sectionTitle: "3. Guirnaldas Solares (Flores y Figuras)",
    groupName: "Guirnalda Solar de Pelotitas",
    variantName: "5 metros · Luz multicolor",
    specs: "Con panel solar",
    price: 3000,
    stock: 5,
    emoji: "🔮",
    img: "img/pelotitas-multicolor.png"
  },
  {
    id: "guir-gotitas-5m",
    section: "guirnaldas",
    sectionTitle: "3. Guirnaldas Solares (Flores y Figuras)",
    groupName: "Guirnalda Solar de Gotitas",
    variantName: "5 metros · Luz cálida",
    specs: "Con panel solar",
    price: 3000,
    stock: 4,
    emoji: "💧",
    img: "img/gotitas.png"
  },
  {
    id: "guir-gotitas-6m",
    section: "guirnaldas",
    sectionTitle: "3. Guirnaldas Solares (Flores y Figuras)",
    groupName: "Guirnalda Solar de Gotitas",
    variantName: "6 metros · Luz cálida",
    specs: "Con panel solar",
    price: 3000,
    stock: 4,
    emoji: "💧",
    img: "img/gotitas.png"
  },
  {
    id: "guir-renos",
    section: "guirnaldas",
    sectionTitle: "3. Guirnaldas Solares (Flores y Figuras)",
    groupName: "Guirnalda Solar de Renos",
    variantName: "5 metros · Luz cálida",
    specs: "Con panel solar",
    price: 3000,
    stock: 4,
    emoji: "🦌",
    img: "img/guirnalda-renos.png"
  },
  {
    id: "guir-copitos",
    section: "guirnaldas",
    sectionTitle: "3. Guirnaldas Solares (Flores y Figuras)",
    groupName: "Guirnalda Solar de Copitos",
    variantName: "5 metros · Luz multicolor",
    specs: "Con panel solar",
    price: 3000,
    stock: 5,
    emoji: "❄️",
    img: "img/guirnalda-copitos.png"
  },

  // --- SECCIÓN 4: CASCADAS Y CORTINAS SOLARES ---
  {
    id: "casc-calida",
    section: "cascadas",
    sectionTitle: "4. Cascadas y Cortinas Solares",
    groupName: "Cascada Solar",
    variantName: "3 metros · Luz cálida",
    specs: "Ideal ventanas, balcones y techos",
    price: 5000,
    stock: 5,
    emoji: "✨",
    img: "img/cascada-calida.png"
  },
  {
    id: "casc-multi",
    section: "cascadas",
    sectionTitle: "4. Cascadas y Cortinas Solares",
    groupName: "Cascada Solar",
    variantName: "3 metros · Luz multicolor",
    specs: "Ideal ventanas, balcones y techos",
    price: 5000,
    stock: 5,
    emoji: "🌈",
    img: "img/cascada-multicolor.png"
  },
  {
    id: "cort-calida",
    section: "cascadas",
    sectionTitle: "4. Cascadas y Cortinas Solares",
    groupName: "Cortina Solar Cálida",
    variantName: "3x2 metros · Luz cálida",
    specs: "Cobertura amplia para muros o terrazas",
    price: 8000,
    stock: 3,
    emoji: "🪟",
    img: "img/cortina-calida.png"
  },

  // --- SECCIÓN 5: COLGANTES SOLARES Y ACCESORIOS NAVIDEÑOS ---
  {
    id: "colg-reno-cal",
    section: "colgantes",
    sectionTitle: "5. Colgantes Solares y Accesorios Navideños",
    groupName: "Colgante Solar de Reno",
    variantName: "Alto 45 cm aprox. · Luz cálida",
    specs: "Para puerta o ventana",
    price: 5500,
    stock: 3,
    emoji: "🦌",
    img: "img/colgante-reno-calido.png"
  },
  {
    id: "colg-reno-multi",
    section: "colgantes",
    sectionTitle: "5. Colgantes Solares y Accesorios Navideños",
    groupName: "Colgante Solar de Reno",
    variantName: "Alto 45 cm aprox. · Luz multicolor",
    specs: "Para puerta o ventana",
    price: 5500,
    stock: 3,
    emoji: "🦌",
    img: "img/colgante-reno-multi.png"
  },
  {
    id: "colg-estrella-45",
    section: "colgantes",
    sectionTitle: "5. Colgantes Solares y Accesorios Navideños",
    groupName: "Colgante Solar de Estrella",
    variantName: "Alto 45 cm aprox. · Luz cálida",
    specs: "Estrella doble iluminada",
    price: 5500,
    stock: 4,
    emoji: "⭐",
    img: "img/colgante-estrella-45.png"
  },
  {
    id: "colg-pinitos-1m",
    section: "colgantes",
    sectionTitle: "5. Colgantes Solares y Accesorios Navideños",
    groupName: "Colgante Solar de Pinitos",
    variantName: "Alto 1 metro aprox. · Luz cálida",
    specs: "Pino grande con cascada de pinitos",
    price: 7000,
    stock: 3,
    emoji: "🎄",
    img: "img/colgante-pinitos.png"
  },
  {
    id: "colg-estrellas-1m-cal",
    section: "colgantes",
    sectionTitle: "5. Colgantes Solares y Accesorios Navideños",
    groupName: "Colgante Solar de Estrellas (1m)",
    variantName: "Alto 1 metro aprox. · Luz cálida",
    specs: "Estrella grande con tiras colgantes",
    price: 7000,
    stock: 3,
    emoji: "🌟",
    img: "img/colgante-estrellas-calida.png"
  },
  {
    id: "colg-estrellas-1m-multi",
    section: "colgantes",
    sectionTitle: "5. Colgantes Solares y Accesorios Navideños",
    groupName: "Colgante Solar de Estrellas (1m)",
    variantName: "Alto 1 metro aprox. · Luz multicolor",
    specs: "Estrella grande con tiras colgantes",
    price: 7000,
    stock: 3,
    emoji: "🌈",
    img: "img/colgante-estrellas-multi.png"
  },
  {
    id: "colg-libelulas",
    section: "colgantes",
    sectionTitle: "5. Colgantes Solares y Accesorios Navideños",
    groupName: "Colgante Solar Móvil de Libélulas",
    variantName: "Luz multicolor",
    specs: "Móvil colgante con panel solar superior",
    price: 6000,
    stock: 4,
    emoji: "🌿",
    img: "img/movil-libelulas.png"
  },
  {
    id: "colg-colibri",
    section: "colgantes",
    sectionTitle: "5. Colgantes Solares y Accesorios Navideños",
    groupName: "Colgante Solar Móvil de Colibrí",
    variantName: "Luz multicolor",
    specs: "Móvil colgante con panel solar superior",
    price: 6000,
    stock: 4,
    emoji: "🐦",
    img: "img/movil-colibri.png"
  },
  {
    id: "colg-mariposas",
    section: "colgantes",
    sectionTitle: "5. Colgantes Solares y Accesorios Navideños",
    groupName: "Colgante Solar Móvil de Mariposas",
    variantName: "Luz multicolor",
    specs: "Móvil colgante con panel solar superior",
    price: 6000,
    stock: 4,
    emoji: "🦋",
    img: "img/movil-mariposas.png"
  },
  {
    id: "acc-gorritos",
    section: "colgantes",
    sectionTitle: "5. Colgantes Solares y Accesorios Navideños",
    groupName: "Gorritos Navideños para Sillas",
    variantName: "Pack 6 unidades",
    specs: "Funda navideña para respaldo de comedor",
    price: 6000,
    stock: 5,
    emoji: "🎅",
    img: "img/gorritos-sillas.png"
  }
];

// =========================================================
// 2. ESTADO DE LA APLICACIÓN (PERSISTENCIA EN LOCALSTORAGE)
// =========================================================
let config = JSON.parse(localStorage.getItem("lulu_config")) || { ...DEFAULT_CONFIG };
let products = JSON.parse(localStorage.getItem("lulu_products")) || JSON.parse(JSON.stringify(DEFAULT_PRODUCTS));
let cart = JSON.parse(localStorage.getItem("lulu_cart")) || [];
let activeCategory = "todas";
let selectedVariants = {}; // Guarda qué variante tiene seleccionada cada grupo de tarjeta
let bulbState = "on"; // "on" (prendida) | "off" (apagada)

const formatCLP = (num) => "$" + Number(num).toLocaleString("es-CL");

function saveState() {
  localStorage.setItem("lulu_config", JSON.stringify(config));
  localStorage.setItem("lulu_products", JSON.stringify(products));
  localStorage.setItem("lulu_cart", JSON.stringify(cart));
}

function showToast(msg) {
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.classList.remove("hidden");
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => toast.classList.add("hidden"), 2600);
}

// =========================================================
// 3. RENDERIZADO DEL CATÁLOGO AGRUPADO POR SECCIÓN Y MODELO
// =========================================================
function renderCatalog() {
  const container = document.getElementById("catalog-container");
  container.innerHTML = "";

  // Agrupar productos por sección
  const sectionsMap = new Map();
  products.forEach((p) => {
    if (activeCategory !== "todas" && p.section !== activeCategory) return;
    if (!sectionsMap.has(p.section)) {
      sectionsMap.set(p.section, { title: p.sectionTitle, items: [] });
    }
    sectionsMap.get(p.section).items.push(p);
  });

  sectionsMap.forEach((secData, secKey) => {
    const sectionEl = document.createElement("section");
    sectionEl.className = "catalog-section";

    // Dentro de la sección, agrupamos variantes del mismo producto (ej: 6 modelos de alfombras en 1 tarjeta con selector, o tarjetas individuales)
    const groupsMap = new Map();
    secData.items.forEach((item) => {
      if (!groupsMap.has(item.groupName)) {
        groupsMap.set(item.groupName, []);
      }
      groupsMap.get(item.groupName).push(item);
    });

    sectionEl.innerHTML = `
      <div class="section-header">
        <h2>${secData.title}</h2>
        <span>${groupsMap.size} producto(s)</span>
      </div>
      <div class="products-grid"></div>
    `;

    const grid = sectionEl.querySelector(".products-grid");

    groupsMap.forEach((variants, groupName) => {
      // Determinar variante activa
      if (!selectedVariants[groupName] || !variants.some((v) => v.id === selectedVariants[groupName])) {
        selectedVariants[groupName] = variants[0].id;
      }
      const activeItem = variants.find((v) => v.id === selectedVariants[groupName]);

      // Manejo de imagen prendida/apagada para sección ampolletas
      const currentImg =
        activeItem.section === "ampolletas" && bulbState === "off" && activeItem.imgOff
          ? activeItem.imgOff
          : activeItem.img;

      const card = document.createElement("article");
      card.className = "product-card";

      const variantChipsHTML =
        variants.length > 1
          ? `<div class="variants-box">
              ${variants
                .map(
                  (v) => `
                <button class="variant-chip ${v.id === activeItem.id ? "active" : ""}" 
                        data-group="${groupName}" data-id="${v.id}">
                  ${v.variantName}
                </button>`
                )
                .join("")}
            </div>`
          : `<div class="card-meta">${activeItem.variantName}</div>`;

      const toggleLightHTML =
        activeItem.section === "ampolletas"
          ? `<div class="toggle-light-bar">
              <button class="toggle-light-btn ${bulbState === "on" ? "active" : ""}" data-bulb="on">💡 Prendida</button>
              <button class="toggle-light-btn ${bulbState === "off" ? "active" : ""}" data-bulb="off">🌑 Apagada</button>
            </div>`
          : "";

      card.innerHTML = `
        <div class="card-img-box">
          <img src="${currentImg}" alt="${activeItem.groupName}"
               onerror="this.style.display='none'; this.nextElementSibling.style.display='block';" />
          <div class="img-placeholder" style="display:none;">
            <span class="emoji">${activeItem.emoji}</span>
            <strong>${activeItem.groupName}</strong><br/>
            <small>${activeItem.variantName}</small>
          </div>
          <span class="stock-tag ${activeItem.stock > 0 ? "stock-ok" : "stock-out"}">
            ${activeItem.stock > 0 ? `Stock: ${activeItem.stock}` : "Agotado"}
          </span>
          ${toggleLightHTML}
        </div>

        <div class="card-body">
          <div>
            <h3 class="card-title">${activeItem.groupName}</h3>
            <p class="card-meta">${activeItem.specs}</p>
          </div>

          ${variantChipsHTML}

          <div class="card-footer">
            <span class="price">${formatCLP(activeItem.price)}</span>
            <button class="btn btn-primary btn-add" data-id="${activeItem.id}" ${
        activeItem.stock <= 0 ? "disabled" : ""
      }>
              ${activeItem.stock > 0 ? "+ Agregar" : "Sin stock"}
            </button>
          </div>
        </div>
      `;

      grid.appendChild(card);
    });

    container.appendChild(sectionEl);
  });

  bindCatalogEvents();
}

function bindCatalogEvents() {
  // Cambiar variante dentro de tarjeta
  document.querySelectorAll(".variant-chip").forEach((btn) => {
    btn.addEventListener("click", () => {
      selectedVariants[btn.dataset.group] = btn.dataset.id;
      renderCatalog();
    });
  });

  // Interruptor prendida / apagada
  document.querySelectorAll(".toggle-light-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      bulbState = btn.dataset.bulb;
      renderCatalog();
    });
  });

  // Agregar al carrito
  document.querySelectorAll(".btn-add").forEach((btn) => {
    btn.addEventListener("click", () => addToCart(btn.dataset.id));
  });
}

// =========================================================
// 4. LÓGICA DEL CARRITO DE COMPRAS
// =========================================================
function addToCart(productId) {
  const prod = products.find((p) => p.id === productId);
  if (!prod || prod.stock <= 0) return;

  const existing = cart.find((c) => c.id === productId);
  if (existing) {
    if (existing.qty >= prod.stock) {
      showToast(`Solo quedan ${prod.stock} unidades disponibles`);
      return;
    }
    existing.qty += 1;
  } else {
    cart.push({ id: productId, qty: 1 });
  }

  saveState();
  updateCartUI();
  showToast(`Agregado: ${prod.groupName}`);
}

function updateCartUI() {
  const badge = document.getElementById("cart-badge");
  const itemsBox = document.getElementById("cart-items");
  const totalEl = document.getElementById("cart-total");

  const totalUnits = cart.reduce((acc, item) => acc + item.qty, 0);
  badge.textContent = totalUnits;

  if (cart.length === 0) {
    itemsBox.innerHTML = `<p style="color:var(--text-muted); text-align:center; margin-top:2rem;">Tu carrito está vacío ✨</p>`;
    totalEl.textContent = "$0";
    return;
  }

  let totalAmount = 0;
  itemsBox.innerHTML = "";

  cart.forEach((item) => {
    const prod = products.find((p) => p.id === item.id);
    if (!prod) return;
    const subtotal = prod.price * item.qty;
    totalAmount += subtotal;

    const row = document.createElement("div");
    row.className = "cart-item";
    row.innerHTML = `
      <div class="cart-item-info">
        <h4>${prod.groupName}</h4>
        <span>${prod.variantName} · ${formatCLP(prod.price)} c/u</span>
      </div>
      <div class="qty-controls">
        <button class="qty-btn" data-action="dec" data-id="${prod.id}">-</button>
        <strong>${item.qty}</strong>
        <button class="qty-btn" data-action="inc" data-id="${prod.id}">+</button>
      </div>
    `;
    itemsBox.appendChild(row);
  });

  totalEl.textContent = formatCLP(totalAmount);

  itemsBox.querySelectorAll(".qty-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.id;
      const action = btn.dataset.action;
      const entry = cart.find((c) => c.id === id);
      const prod = products.find((p) => p.id === id);
      if (!entry || !prod) return;

      if (action === "inc") {
        if (entry.qty < prod.stock) entry.qty += 1;
        else showToast("Stock máximo alcanzado");
      } else {
        entry.qty -= 1;
        if (entry.qty <= 0) cart = cart.filter((c) => c.id !== id);
      }
      saveState();
      updateCartUI();
    });
  });
}

// =========================================================
// 5. ENVÍO DEL PEDIDO POR WHATSAPP Y GMAIL
// =========================================================
function buildOrderText() {
  if (cart.length === 0) {
    showToast("Agrega al menos un producto al carrito");
    return null;
  }

  const clientName = document.getElementById("client-name").value.trim() || "Cliente";
  const delivery = document.getElementById("delivery-method").value;
  const note = document.getElementById("client-note").value.trim();

  let total = 0;
  let lines = [
    `Hola Lulucecitas ✨! Quiero realizar el siguiente pedido:`,
    ``,
    `👤 *Nombre:* ${clientName}`,
    `📍 *Entrega:* ${delivery}`
  ];

  if (note) lines.push(`📝 *Nota:* ${note}`);
  lines.push(``, `🛒 *Detalle del pedido:*`);

  cart.forEach((item) => {
    const prod = products.find((p) => p.id === item.id);
    if (!prod) return;
    const sub = prod.price * item.qty;
    total += sub;
    lines.push(`• ${item.qty}x ${prod.groupName} (${prod.variantName}) — ${formatCLP(sub)}`);
  });

  lines.push(``, `💰 *Total estimado: ${formatCLP(total)}*`);
  lines.push(`Quedo atento/a para coordinar el pago y la entrega.`);

  return lines.join("\n");
}

document.getElementById("btn-send-wa").addEventListener("click", () => {
  const msg = buildOrderText();
  if (!msg) return;
  const phone = config.whatsapp.replace(/\D/g, "");
  const url = `https://wa.me/${phone}?text=${encodeURIComponent(msg)}`;
  window.open(url, "_blank");
});

document.getElementById("btn-send-gmail").addEventListener("click", () => {
  const msg = buildOrderText();
  if (!msg) return;
  const subject = encodeURIComponent("Nuevo pedido web - Lulucecitas ✨");
  const body = encodeURIComponent(msg.replace(/\*/g, ""));
  const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(config.gmail)}&su=${subject}&body=${body}`;
  window.open(gmailUrl, "_blank");
});

// =========================================================
// 6. PANEL ADMIN (MODO DUEÑAS + GOOGLE SHEETS CSV)
// =========================================================
function renderAdminTable() {
  document.getElementById("cfg-whatsapp").value = config.whatsapp;
  document.getElementById("cfg-gmail").value = config.gmail;
  document.getElementById("cfg-pin").value = config.pin;
  document.getElementById("cfg-sheet-url").value = config.sheetUrl || "";

  const tbody = document.getElementById("admin-stock-tbody");
  tbody.innerHTML = "";

  products.forEach((p, idx) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${p.section}</td>
      <td><strong>${p.groupName}</strong><br/><small>${p.variantName}</small></td>
      <td><input type="number" data-idx="${idx}" data-field="price" value="${p.price}" min="0" /></td>
      <td><input type="number" data-idx="${idx}" data-field="stock" value="${p.stock}" min="0" /></td>
      <td><input type="text" data-idx="${idx}" data-field="img" value="${p.img}" /></td>
    `;
    tbody.appendChild(tr);
  });
}

document.getElementById("btn-admin-login").addEventListener("click", () => {
  const entered = document.getElementById("admin-pin-input").value;
  if (entered === config.pin) {
    document.getElementById("admin-login-box").classList.add("hidden");
    document.getElementById("admin-panel-box").classList.remove("hidden");
    document.getElementById("admin-pin-error").classList.add("hidden");
    renderAdminTable();
  } else {
    document.getElementById("admin-pin-error").classList.remove("hidden");
  }
});

document.getElementById("btn-save-admin").addEventListener("click", () => {
  config.whatsapp = document.getElementById("cfg-whatsapp").value.trim();
  config.gmail = document.getElementById("cfg-gmail").value.trim();
  config.pin = document.getElementById("cfg-pin").value.trim() || "1234";
  config.sheetUrl = document.getElementById("cfg-sheet-url").value.trim();

  document.querySelectorAll("#admin-stock-tbody input").forEach((inp) => {
    const idx = Number(inp.dataset.idx);
    const field = inp.dataset.field;
    products[idx][field] = field === "img" ? inp.value.trim() : Number(inp.value);
  });

  saveState();
  renderCatalog();
  updateCartUI();
  document.getElementById("admin-modal").classList.add("hidden");
  showToast("Cambios guardados correctamente 💾");
});

// Descargar plantilla CSV para que las dueñas la suban a Google Sheets
document.getElementById("btn-download-csv").addEventListener("click", () => {
  const headers = ["id", "section", "sectionTitle", "groupName", "variantName", "specs", "price", "stock", "emoji", "img", "imgOff"];
  const rows = products.map((p) =>
    headers.map((h) => `"${String(p[h] || "").replace(/"/g, '""')}"`).join(",")
  );
  const csvContent = "data:text/csv;charset=utf-8," + [headers.join(","), ...rows].join("\n");
  const link = document.createElement("a");
  link.setAttribute("href", encodeURI(csvContent));
  link.setAttribute("download", "inventario_lulucecitas.csv");
  document.body.appendChild(link);
  link.click();
  link.remove();
});

// Sincronizar desde Google Sheets publicado como CSV
async function syncFromGoogleSheet(silent = false) {
  const url = document.getElementById("cfg-sheet-url")?.value.trim() || config.sheetUrl;
  if (!url) {
    if (!silent) showToast("Pega primero la URL CSV de Google Sheets");
    return;
  }
  try {
    const res = await fetch(url);
    const text = await res.text();
    const lines = text.split(/\r?\n/).filter((l) => l.trim());
    const headers = lines[0].split(",").map((h) => h.replace(/^"|"$/g, "").trim());

    const parsed = lines.slice(1).map((line) => {
      const cols = line.match(/(".*?"|[^",\s]+)(?=\s*,|\s*$)/g) || [];
      const obj = {};
      headers.forEach((h, i) => {
        const val = (cols[i] || "").replace(/^"|"$/g, "").trim();
        obj[h] = h === "price" || h === "stock" ? Number(val) : val;
      });
      return obj;
    });

    if (parsed.length > 0 && parsed[0].id) {
      products = parsed;
      saveState();
      renderCatalog();
      if (!silent) renderAdminTable();
      showToast("Stock actualizado desde Google Sheets 🔄");
    }
  } catch (err) {
    if (!silent) showToast("Error al leer el enlace CSV");
  }
}

document.getElementById("btn-sync-sheet").addEventListener("click", () => syncFromGoogleSheet(false));

document.getElementById("btn-reset-demo").addEventListener("click", () => {
  products = JSON.parse(JSON.stringify(DEFAULT_PRODUCTS));
  saveState();
  renderAdminTable();
  renderCatalog();
  showToast("Inventario restaurado");
});

// =========================================================
// 7. EVENTOS DE NAVEGACIÓN, DRAWER Y MODALES
// =========================================================
document.querySelectorAll(".tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".tab").forEach((t) => t.classList.remove("active"));
    tab.classList.add("active");
    activeCategory = tab.dataset.cat;
    renderCatalog();
  });
});

const cartDrawer = document.getElementById("cart-drawer");
const cartOverlay = document.getElementById("cart-overlay");

document.getElementById("btn-cart-open").addEventListener("click", () => {
  cartDrawer.classList.remove("hidden");
  cartOverlay.classList.remove("hidden");
});

const closeCart = () => {
  cartDrawer.classList.add("hidden");
  cartOverlay.classList.add("hidden");
};
document.getElementById("btn-cart-close").addEventListener("click", closeCart);
cartOverlay.addEventListener("click", closeCart);

document.getElementById("btn-admin-open").addEventListener("click", () => {
  document.getElementById("admin-modal").classList.remove("hidden");
});

document.getElementById("btn-admin-close").addEventListener("click", () => {
  document.getElementById("admin-modal").classList.add("hidden");
});

// Inicializar aplicación
renderCatalog();
updateCartUI();
if (config.sheetUrl) syncFromGoogleSheet(true);