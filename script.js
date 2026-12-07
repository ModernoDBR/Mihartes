/**
 * MIH ARTES • ATELIÊ POR MILENA RIBEIRO
 * Interatividades, Catálogo, Simulador de Encomenda, Sacola & Checkout Direto
 */

// =================== BANCO DE DADOS DE OBRAS REAIS ===================
const DEFAULT_PRODUCTS = [
  {
    id: 'cerejeira-oriental',
    title: 'Jardim das Cerejeiras • Coleção Oriental',
    category: 'japao',
    categoryName: 'Coleção Oriental & Japão',
    price: 420.00,
    dimensions: '30 x 40 cm',
    technique: 'Aquarela botânica e pigmentos finos sobre papel Arches 100% algodão 300g',
    images: [
      'assets/art/arte_japonesa.jpg',
      'assets/art/arte_japonesa1.jpg',
      'assets/art/arte_japonesa2.jpg'
    ],
    image: 'assets/art/arte_japonesa.jpg',
    video: 'assets/videos/review_arte_japonesa.mp4',
    badge: 'Obra Original Única',
    status: 'Disponível',
    description: 'Inspirada na contemplação das flores de cerejeira (sakura) e arquitetura tradicional asiática. Cada pincelada foi construída em camadas translúcidas que criam uma atmosfera de calmaria, serenidade e acolhimento para o seu lar.'
  },
  {
    id: 'janelas-portugal',
    title: 'Janelas de Lisboa • Memórias de Portugal',
    category: 'portugal',
    categoryName: 'Cenas Europeias & Portugal',
    price: 450.00,
    dimensions: '30 x 40 cm',
    technique: 'Aquarela arquitetônica nostálgica sobre papel algodão prensado a frio 300g',
    images: [
      'assets/art/arte_portugal.jpg',
      'assets/art/arte_portugal1.jpg',
      'assets/art/arte_portugal2.jpg'
    ],
    image: 'assets/art/arte_portugal.jpg',
    video: 'assets/videos/review_arte_portugal.mp4',
    badge: 'Destaque Coleção',
    status: 'Disponível',
    description: 'Uma ode às fachadas coloniais, ruelas de paralelepípedo e sacadas floridas de Portugal. A azulejaria tradicional ganha vida em tons suaves de azul e terracota, evocando nostalgia e poesia.'
  },
  {
    id: 'guardiao-floresta',
    title: 'Guardião da Floresta • Alce Místico',
    category: 'fauna',
    categoryName: 'Fauna & Natureza Silvestre',
    price: 380.00,
    dimensions: '24 x 32 cm',
    technique: 'Aquarela expressiva e nanquim sépia sobre papel algodão nobre 300g',
    images: [
      'assets/art/arte_alce.jpg',
      'assets/art/arte_auce_1.jpg'
    ],
    image: 'assets/art/arte_alce.jpg',
    video: 'assets/videos/review_arte_auce.mp4',
    badge: 'Obra Única',
    status: 'Disponível',
    description: 'A serenidade imponente da vida selvagem. O alce com seus galhos nobres simboliza proteção, constância e conexão com o pulsar da natureza viva. Uma peça impactante para salas de estar ou escritórios.'
  },
  {
    id: 'olhar-afetuoso-pet',
    title: 'Olhar Afetuoso • Retrato Felino',
    category: 'fauna',
    categoryName: 'Retratos Pet & Afeto',
    price: 320.00,
    dimensions: '21 x 30 cm (A4)',
    technique: 'Aquarela realista de alto detalhe sobre papel Arches 300g',
    images: [
      'assets/art/arte_gato.jpg',
      'assets/art/arte_gato2.jpg'
    ],
    image: 'assets/art/arte_gato.jpg',
    video: 'assets/videos/demonstracao.mp4',
    badge: 'Pronta Entrega ou Sob Medida',
    status: 'Disponível',
    description: 'A pureza e o carinho do olhar felino. Pintado com máxima precisão em cada fio de pelo e luz na íris. Você também pode encomendar um retrato exclusivo como este do seu próprio bichinho de estimação!'
  },
  {
    id: 'tartaruga-marinha',
    title: 'Tartaruga Marinha • Vida Oceânica',
    category: 'fauna',
    categoryName: 'Fauna & Natureza Oceânica',
    price: 490.00,
    dimensions: '30 x 40 cm',
    technique: 'Aquarela de vida marinha com pigmentos ultramar e esmeralda sobre papel algodão 300g',
    images: [
      'assets/art/tartaruga01.webp',
      'assets/art/tartaruga02.webp',
      'assets/art/tartaruga03.webp'
    ],
    image: 'assets/art/tartaruga01.webp',
    video: null,
    badge: 'Obra Autoral Única',
    status: 'Disponível',
    description: 'A serenidade e a imponência da tartaruga marinha navegando nas profundezas cristalinas do oceano. Uma pintura rica em fluidez, tons de azul e conexão com a vida aquática.'
  },
  {
    id: 'van-gogh-estilo',
    title: 'Estudo em Pinceladas • Estilo Van Gogh',
    category: 'minis',
    categoryName: 'Homenagem aos Mestres & Expressão',
    price: 360.00,
    dimensions: '21 x 30 cm (A4)',
    technique: 'Aquarela expressiva e texturas dinâmicas em tributo a Vincent van Gogh',
    images: [
      'assets/art/vangogh estilo01.webp',
      'assets/art/vangogh estilo 02.webp'
    ],
    image: 'assets/art/vangogh estilo01.webp',
    video: null,
    badge: 'Obra Exclusiva',
    status: 'Disponível',
    description: 'Tributo expressivo ao mestre pós-impressionista com redemoinhos de cor, intensidade e emoção pura transformada em pintura vibrante.'
  },
  {
    id: 'harmonia-botanica-3',
    title: 'Harmonia Botânica III • Mini Tela',
    category: 'minis',
    categoryName: 'Mini Telas & Pequenos Formatos',
    price: 290.00,
    dimensions: '15 x 21 cm (A5)',
    technique: 'Aquarela botânica em camadas suaves com passe-partout artístico',
    images: [
      'assets/art/quadro3.jpg',
      'assets/art/quadro 3 1.jpg',
      'assets/art/quadro 3 2.jpg'
    ],
    image: 'assets/art/quadro3.jpg',
    video: null,
    badge: 'Mini Obra Exclusiva',
    status: 'Disponível',
    description: 'Perfeito para mesas de cabeceira, aparadores ou composições com múltiplos quadros. Uma miniatura que concentra toda a expressividade e riqueza de textura do trabalho da Milena.'
  }
];

function normalizeSiteProduct(item) {
  let images = [];
  if (item.images && Array.isArray(item.images) && item.images.length > 0) {
    images = item.images.map(img => img.startsWith('../') ? img.substring(3) : img);
  } else if (item.image) {
    images = [(item.image.startsWith('../') ? item.image.substring(3) : item.image)];
  } else {
    images = ['assets/art/arte_japonesa.jpg'];
  }

  let cat = item.category || 'japao';
  let catName = item.categoryName || item.collection || 'Coleção Autoral';
  if (!item.category && item.collection) {
    const col = item.collection.toLowerCase();
    if (col.includes('portugal') || col.includes('fachada')) { cat = 'portugal'; catName = 'Cenas Europeias & Portugal'; }
    else if (col.includes('fauna') || col.includes('pet')) { cat = 'fauna'; catName = 'Fauna & Natureza Silvestre'; }
    else if (col.includes('estudo') || col.includes('mini')) { cat = 'minis'; catName = 'Mini Telas & Estudos'; }
    else { cat = 'japao'; catName = 'Coleção Oriental & Japão'; }
  }

  return {
    id: String(item.id),
    title: item.title || 'Obra Autoral Sem Título',
    category: cat,
    categoryName: catName,
    collection: item.collection || catName,
    price: parseFloat(item.price) || 0,
    dimensions: item.dimensions || '30 x 40 cm',
    technique: item.technique || 'Aquarela sobre papel nobre 100% algodão 300g',
    images: images,
    video: item.video || null,
    badge: (item.status === 'Indisponível' || item.status === 'Vendida') ? 'Indisponível' : 'Obra Original Disponível',
    status: (item.status === 'Indisponível' || item.status === 'Vendida' || item.status === 'Rascunho') ? 'Indisponível' : 'Disponível',
    description: item.description || 'Pintura autoral exclusiva criada com carinho e pigmentos finos por Milena Soares Ribeiro.'
  };
}

function loadProductsFromStorage() {
  const saved = localStorage.getItem('mih_artes_artworks');
  if (saved) {
    try {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length > 0) {
        // Filtrar apenas obras cujo status seja "Disponível". Quando estiver "Indisponível", ela some do site completamente!
        return parsed
          .filter(item => {
            const st = (item.status || '').toLowerCase().trim();
            return st === 'disponível' || st === 'disponivel' || (st !== 'indisponível' && st !== 'indisponivel' && st !== 'vendida' && st !== 'rascunho' && st !== '');
          })
          .map(normalizeSiteProduct);
      }
    } catch(e) {
      console.error('Erro ao ler produtos do localStorage:', e);
    }
  }
  localStorage.setItem('mih_artes_artworks', JSON.stringify(DEFAULT_PRODUCTS));
  return DEFAULT_PRODUCTS
    .filter(item => {
      const st = (item.status || '').toLowerCase().trim();
      return st === 'disponível' || st === 'disponivel';
    })
    .map(normalizeSiteProduct);
}

let PRODUCTS = loadProductsFromStorage();
let lastArtworksStorageTimestamp = localStorage.getItem('mih_artes_artworks');

// =================== COLEÇÕES DINÂMICAS ===================
const DEFAULT_COLLECTIONS = [
  { id: 'col-japao', name: 'Japão & Florais', slug: 'japao' },
  { id: 'col-portugal', name: 'Portugal & Fachadas', slug: 'portugal' },
  { id: 'col-fauna', name: 'Pets & Fauna', slug: 'fauna' },
  { id: 'col-estudos', name: 'Estudos em Pinceladas', slug: 'estudos' }
];

function loadCollectionsFromStorage() {
  const saved = localStorage.getItem('mih_artes_collections');
  if (saved) {
    try {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    } catch(e) {
      console.error('Erro ao ler coleções do localStorage:', e);
    }
  }
  return DEFAULT_COLLECTIONS;
}

let COLLECTIONS = loadCollectionsFromStorage();
let lastColsStorageTimestamp = localStorage.getItem('mih_artes_collections');
let currentCatalogFilter = 'todas';

function matchProductToCollection(p, col) {
  if (!p || !col) return false;
  const colName = (col.name || '').toLowerCase().trim();
  const pCol = (p.collection || '').toLowerCase().trim();
  const pCatName = (p.categoryName || '').toLowerCase().trim();
  const pCat = (p.category || '').toLowerCase().trim();
  const slug = (col.slug || '').toLowerCase().trim();
  const id = (col.id || '').toLowerCase().trim();

  return (
    pCol === colName ||
    pCatName === colName ||
    (pCol && pCol.includes(colName)) ||
    (colName && colName.includes(pCol)) ||
    pCat === slug ||
    pCat === id
  );
}

function renderCatalogFilterBar() {
  const bar = document.getElementById('catalogFiltersBar');
  if (!bar) return;
  COLLECTIONS = loadCollectionsFromStorage();

  const totalCount = PRODUCTS.length;
  let html = `
    <button class="filter-btn ${currentCatalogFilter === 'todas' ? 'active' : ''}" data-filter="todas" onclick="filterCatalog('todas')">
      Todas as Obras (<span id="countTodas">${totalCount}</span>)
    </button>
  `;

  COLLECTIONS.forEach(col => {
    const count = PRODUCTS.filter(p => matchProductToCollection(p, col)).length;
    const isActive = currentCatalogFilter === col.id || currentCatalogFilter === col.slug || currentCatalogFilter === col.name;
    html += `
      <button class="filter-btn ${isActive ? 'active' : ''}" data-filter="${col.id}" onclick="filterCatalog('${col.id}')">
        ${col.name} (<span>${count}</span>)
      </button>
    `;
  });

  bar.innerHTML = html;
}

function renderDynamicCollectionsMenu() {
  COLLECTIONS = loadCollectionsFromStorage();

  const headerMenu = document.getElementById('headerCollectionsMenu');
  if (headerMenu) {
    let html = `<li><a href="#obras" onclick="filterCatalog('todas')">Ver Todas as Obras</a></li>`;
    COLLECTIONS.forEach(col => {
      html += `<li><a href="#obras" onclick="filterCatalog('${col.id}')">Coleção ${col.name}</a></li>`;
    });
    headerMenu.innerHTML = html;
  }

  const footerList = document.getElementById('footerCollectionsList');
  if (footerList) {
    let html = `<li><a href="#obras" onclick="filterCatalog('todas')">Ver Todas as Obras</a></li>`;
    COLLECTIONS.forEach(col => {
      html += `<li><a href="#obras" onclick="filterCatalog('${col.id}')">${col.name}</a></li>`;
    });
    footerList.innerHTML = html;
  }
}

let lastFeaturedArtStorageTimestamp = localStorage.getItem('mih_artes_featured_art_id');

function getFeaturedArtworkFromStorage() {
  const featuredId = localStorage.getItem('mih_artes_featured_art_id');
  let allArtworks = [];
  try {
    const saved = localStorage.getItem('mih_artes_artworks');
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length > 0) {
        allArtworks = parsed;
      }
    }
  } catch(e) {}

  if (allArtworks.length === 0) {
    allArtworks = DEFAULT_PRODUCTS;
  }

  // 1. Procurar por ID de destaque explícito
  if (featuredId) {
    const match = allArtworks.find(a => String(a.id) === String(featuredId));
    if (match) return normalizeSiteProduct(match);
  }

  // 2. Procurar por flag featured: true
  const featured = allArtworks.find(a => a.featured === true);
  if (featured) return normalizeSiteProduct(featured);

  // 3. Fallback para obra oriental ou primeira da lista
  const cerejeira = allArtworks.find(a => String(a.id) === 'cerejeira-oriental' || String(a.id) === '1' || (a.title && a.title.toLowerCase().includes('cerejeira')));
  if (cerejeira) return normalizeSiteProduct(cerejeira);

  return normalizeSiteProduct(allArtworks[0]);
}

function renderHeroFeaturedArtwork() {
  const card = document.getElementById('heroFeaturedCard');
  const imgEl = document.getElementById('heroFeaturedImg');
  const titleEl = document.getElementById('heroFeaturedTitle');
  const descEl = document.getElementById('heroFeaturedDesc');

  if (!card || !imgEl || !titleEl || !descEl) return;

  const art = getFeaturedArtworkFromStorage();
  if (!art) return;

  let imgSrc = art.image || (art.images && art.images[0]) || 'assets/art/arte_japonesa.jpg';
  if (imgSrc.startsWith('../')) {
    imgSrc = imgSrc.substring(3);
  }

  imgEl.src = imgSrc;
  imgEl.alt = art.title || 'Obra de Destaque';
  titleEl.textContent = art.title || 'Obra de Destaque';

  let descText = art.description;
  if (!descText || descText.trim() === '') {
    descText = (art.collection || art.categoryName || 'Aquarela Original') + ' • ' + (art.dimensions || 'Obra Autoral Exclusiva');
  }
  descEl.textContent = descText;
  descEl.title = descText;

  card.onclick = () => openProductModal(art.id);
}

function refreshCatalogFromStorage() {
  const currentSaved = localStorage.getItem('mih_artes_artworks');
  const currentCols = localStorage.getItem('mih_artes_collections');
  const currentFeatured = localStorage.getItem('mih_artes_featured_art_id');

  if (currentSaved !== lastArtworksStorageTimestamp || currentCols !== lastColsStorageTimestamp || currentFeatured !== lastFeaturedArtStorageTimestamp) {
    lastArtworksStorageTimestamp = currentSaved;
    lastColsStorageTimestamp = currentCols;
    lastFeaturedArtStorageTimestamp = currentFeatured;
    PRODUCTS = loadProductsFromStorage();
    COLLECTIONS = loadCollectionsFromStorage();
    renderCatalogFilterBar();
    renderDynamicCollectionsMenu();
    filterCatalog(currentCatalogFilter);
    renderHeroFeaturedArtwork();
  }
}

// Sincronização em tempo real entre Supabase <-> App da Artista <-> Site Público
async function syncAtelierFromSupabase() {
  if (!window.MihSupabaseSite) return;
  try {
    const data = await window.MihSupabaseSite.fetchAtelierState();
    if (!data) return;

    if (data.settings) {
      if (data.settings.pix_key) {
        localStorage.setItem('mih_artes_pix_key', data.settings.pix_key);
      }
      if (data.settings.featured_artwork_id) {
        localStorage.setItem('mih_artes_featured_art_id', String(data.settings.featured_artwork_id));
      }
    }

    if (Array.isArray(data.collections) && data.collections.length > 0) {
      localStorage.setItem('mih_artes_collections', JSON.stringify(data.collections));
    }

    if (Array.isArray(data.artworks)) {
      localStorage.setItem('mih_artes_artworks', JSON.stringify(data.artworks));
    }

    lastArtworksStorageTimestamp = localStorage.getItem('mih_artes_artworks');
    lastColsStorageTimestamp = localStorage.getItem('mih_artes_collections');
    lastFeaturedArtStorageTimestamp = localStorage.getItem('mih_artes_featured_art_id');

    PRODUCTS = loadProductsFromStorage();
    COLLECTIONS = loadCollectionsFromStorage();
    renderCatalogFilterBar();
    renderDynamicCollectionsMenu();
    filterCatalog(currentCatalogFilter);
    renderHeroFeaturedArtwork();
    updateCategoryCounters();
  } catch (err) {
    console.warn('Supabase catalog sync:', err && err.message ? err.message : err);
  }
}

function getClientOrderTokens() {
  try {
    const raw = localStorage.getItem('mih_artes_client_order_tokens');
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch (e) {
    return [];
  }
}

function saveClientOrderToken(orderId, clientToken) {
  if (!orderId || !clientToken) return;
  try {
    const tokens = getClientOrderTokens().filter(t => String(t.id) !== String(orderId));
    tokens.unshift({ id: Number(orderId), client_token: clientToken });
    localStorage.setItem('mih_artes_client_order_tokens', JSON.stringify(tokens));
  } catch (e) {}
}

function getClientTokenForOrder(orderId) {
  const match = getClientOrderTokens().find(t => String(t.id) === String(orderId));
  return match ? match.client_token : null;
}

function mapDbOrderToSiteOrder(dbOrd) {
  if (!dbOrd) return null;
  return {
    id: Number(dbOrd.id),
    type: dbOrd.type || 'obra',
    title: dbOrd.title || 'Pedido Mih Artes',
    customer: {
      name: dbOrd.customer_name || 'Cliente Mih Artes',
      phone: dbOrd.customer_phone || '',
      email: dbOrd.customer_email || '',
      city: dbOrd.customer_city || '',
      state: dbOrd.customer_state || 'BR',
      country: dbOrd.customer_country || 'Brasil',
      address: dbOrd.customer_address || ''
    },
    date: dbOrd.date_label || 'Hoje',
    createdAt: dbOrd.created_at ? new Date(dbOrd.created_at).getTime() : Date.now(),
    status: dbOrd.status || 'aguardando_pix',
    statusLabel: dbOrd.status_label || 'Aguardando PIX',
    statusClass: dbOrd.status_class || 'st-pix',
    dimensions: dbOrd.dimensions || '',
    description: dbOrd.description || '',
    references: Array.isArray(dbOrd.ref_images) ? dbOrd.ref_images : [],
    items: Array.isArray(dbOrd.items) ? dbOrd.items : [],
    priceArt: Number(dbOrd.price_art) || 0,
    priceShipping: Number(dbOrd.price_shipping) || 0,
    priceExport: Number(dbOrd.price_export) || 0,
    total: Number(dbOrd.total) || 0,
    paymentMethod: dbOrd.payment_method || 'PIX',
    notes: dbOrd.notes || '',
    trackingCode: (dbOrd.tracking_code || '').trim() || ''
  };
}

let isSyncingClientOrders = false;
async function syncClientOrdersFromSupabase() {
  if (!window.MihSupabaseSite || isSyncingClientOrders) return;
  const tokens = getClientOrderTokens();
  if (tokens.length === 0) return;

  isSyncingClientOrders = true;
  try {
    const res = await window.MihSupabaseSite.fetchClientOrders(tokens);
    if (!res) return;

    if (Array.isArray(res.orders)) {
      let existing = [];
      try {
        existing = JSON.parse(localStorage.getItem('mih_artes_orders') || '[]') || [];
      } catch (e) {}

      const byId = new Map(existing.map(o => [String(o.id), o]));
      res.orders.forEach(dbOrd => {
        const mapped = mapDbOrderToSiteOrder(dbOrd);
        if (mapped) byId.set(String(mapped.id), mapped);
      });
      localStorage.setItem('mih_artes_orders', JSON.stringify(Array.from(byId.values())));
    }

    if (res.messages_by_order && typeof res.messages_by_order === 'object') {
      let allMsgs = {};
      try {
        allMsgs = JSON.parse(localStorage.getItem('mih_artes_messages') || '{}') || {};
      } catch (e) {}

      Object.keys(res.messages_by_order).forEach(oid => {
        allMsgs[oid] = res.messages_by_order[oid];
      });
      localStorage.setItem('mih_artes_messages', JSON.stringify(allMsgs));
      lastSiteMessagesTimestamp = JSON.stringify(allMsgs);
    }

    updateOrdersVisibility();
    const trackOverlay = document.getElementById('trackOrderOverlay');
    if (trackOverlay && trackOverlay.classList.contains('open')) {
      if (currentSiteTrackingOrderId) {
        renderSiteChatMessages(currentSiteTrackingOrderId);
      } else {
        renderMyOrdersView();
      }
    }
  } catch (err) {
    console.warn('Supabase order sync:', err && err.message ? err.message : err);
  } finally {
    isSyncingClientOrders = false;
  }
}

window.addEventListener('storage', (e) => {
  if (e.key === 'mih_artes_artworks' || e.key === 'mih_artes_collections' || e.key === 'mih_artes_featured_art_id') {
    refreshCatalogFromStorage();
    renderHeroFeaturedArtwork();
  }
});
setInterval(refreshCatalogFromStorage, 1000);
setInterval(syncClientOrdersFromSupabase, 4000);

// =================== ESTADO DA SACOLA (CART STATE) ===================
let cart = JSON.parse(localStorage.getItem('mih_artes_cart')) || [];

// =================== INICIALIZAÇÃO ===================
document.addEventListener('DOMContentLoaded', () => {
  if (new URLSearchParams(window.location.search).get('clear_orders') === '1') {
    localStorage.removeItem('mih_artes_client_confirmed_orders');
    localStorage.removeItem('mih_artes_client_order_tokens');
  }
  renderCatalogFilterBar();
  renderDynamicCollectionsMenu();
  renderCatalog(PRODUCTS);
  renderHeroFeaturedArtwork();
  updateCartUI();
  updateOrdersVisibility();
  setupEventListeners();
  setupHeaderScroll();
  updateCategoryCounters();
  updateCalcPrice();

  // Conectar com Supabase em tempo real
  syncAtelierFromSupabase();
  syncClientOrdersFromSupabase();
  if (window.MihSupabaseSite) {
    window.MihSupabaseSite.subscribePublicCatalog(() => {
      syncAtelierFromSupabase();
    });
  }
});

// =================== RENDERIZAÇÃO DO CATÁLOGO ===================
function renderCatalog(items) {
  const grid = document.getElementById('productsGrid');
  if (!grid) return;

  if (items.length === 0) {
    grid.innerHTML = `
      <div style="grid-column: 1/-1; text-align: center; padding: 50px 20px; color: var(--text-muted);">
        <i class="fa-solid fa-paintbrush" style="font-size: 2.5rem; color: var(--rose-soft); margin-bottom: 12px; display: block;"></i>
        <h4 style="font-size: 1.2rem; margin-bottom: 6px;">Nenhuma obra encontrada nesta categoria</h4>
        <p style="font-size: 0.9rem;">Deseja encomendar um quadro personalizado com o tema que você sonha?</p>
        <a href="#encomendas" class="btn btn-secondary" style="margin-top: 16px;">Solicitar Encomenda Exclusiva</a>
      </div>
    `;
    return;
  }

  grid.innerHTML = items.map(product => {
    const hasHover = product.images.length > 1;
    const hoverImg = hasHover ? product.images[1] : '';
    const pixPrice = (product.price * 0.95).toFixed(2).replace('.', ',');
    const installmentPrice = (product.price / 12).toFixed(2).replace('.', ',');
    const formattedPrice = product.price.toFixed(2).replace('.', ',');

    return `
      <article class="product-card" data-category="${product.category}">
        <div class="product-thumb-wrapper" onclick="openProductModal('${product.id}')">
          <img src="${product.images[0]}" alt="${product.title}" class="product-thumb ${hasHover ? 'has-hover' : ''}" loading="lazy">
          ${hasHover ? `<img src="${hoverImg}" alt="${product.title} - ângulo 2" class="product-thumb-hover" loading="lazy">` : ''}
          
          <div class="product-badges">
            <span class="badge-status">${product.badge}</span>
            ${product.video ? `<span class="badge-video"><i class="fa-solid fa-play"></i> Vídeo</span>` : ''}
          </div>

          <button class="product-quick-view-btn" onclick="event.stopPropagation(); openProductModal('${product.id}')">
            <i class="fa-solid fa-eye"></i> Ver Detalhes
          </button>
        </div>

        <div class="product-info">
          <div class="product-meta">
            <span class="product-category">${product.categoryName}</span>
            <span class="product-dimensions">${product.dimensions}</span>
          </div>

          <h3 class="product-title font-serif">${product.title}</h3>
          <p class="product-technique">${product.technique}</p>

          <div class="product-price-row">
            <div class="product-pricing">
              <span class="price-main">R$ ${formattedPrice}</span>
              <span class="price-pix"><i class="fa-brands fa-pix"></i> Pagamento Seguro via Pix</span>
            </div>

            <div class="product-actions-btn-group">
              <button class="btn-add-cart" onclick="addToCart('${product.id}')" title="Adicionar à Sacola" aria-label="Adicionar à Sacola">
                <i class="fa-solid fa-bag-shopping"></i>
              </button>
              <button class="btn-buy-now" onclick="addToCart('${product.id}')" title="Comprar Obra">
                Comprar
              </button>
            </div>
          </div>
        </div>
      </article>
    `;
  }).join('');
}

// =================== FILTROS DO CATÁLOGO ===================
function filterCatalog(category) {
  currentCatalogFilter = category;
  const filterBtns = document.querySelectorAll('.filter-btn');
  filterBtns.forEach(btn => {
    const bFilter = btn.getAttribute('data-filter');
    btn.classList.toggle('active', bFilter === category);
  });

  if (category === 'todas') {
    renderCatalog(PRODUCTS);
  } else {
    const targetCol = COLLECTIONS.find(c => c.id === category || c.slug === category || c.name.toLowerCase().trim() === category.toLowerCase().trim());
    if (targetCol) {
      const filtered = PRODUCTS.filter(p => matchProductToCollection(p, targetCol));
      renderCatalog(filtered);
    } else {
      const filtered = PRODUCTS.filter(p => p.category === category || (p.collection && p.collection.toLowerCase().includes(category.toLowerCase())));
      renderCatalog(filtered);
    }
  }
}

function updateCategoryCounters() {
  renderCatalogFilterBar();
}

// =================== QUICK VIEW MODAL (DETALHES DA OBRA) ===================
let activeModalFrameOption = 'Sem Moldura (Papel 300g)';
let activeModalProduct = null;

function openProductModal(productId) {
  let product = PRODUCTS.find(p => String(p.id) === String(productId));
  if (!product) {
    try {
      const allSaved = JSON.parse(localStorage.getItem('mih_artes_artworks') || '[]');
      const found = allSaved.find(p => String(p.id) === String(productId));
      if (found) product = normalizeSiteProduct(found);
    } catch(e) {}
    if (!product) {
      const defFound = DEFAULT_PRODUCTS.find(p => String(p.id) === String(productId));
      if (defFound) product = normalizeSiteProduct(defFound);
    }
  }
  if (!product) return;

  activeModalProduct = product;
  activeModalFrameOption = 'Sem Moldura (Papel 300g)';

  const modalOverlay = document.getElementById('productModalOverlay');
  const modalContent = document.getElementById('productModalContent');

  const basePrice = product.price;
  const pixPrice = (basePrice * 0.95).toFixed(2).replace('.', ',');
  const installmentPrice = (basePrice / 12).toFixed(2).replace('.', ',');
  const formattedPrice = basePrice.toFixed(2).replace('.', ',');
  const isAvailable = product.status !== 'Indisponível' && product.status !== 'Vendida';

  modalContent.innerHTML = `
    <div class="modal-media-col">
      <div class="modal-main-view" id="modalMainView">
        <img src="${product.images[0]}" alt="${product.title}" class="modal-main-img" id="modalActiveImage">
      </div>

      <div class="modal-thumbs-row">
        ${product.images.map((img, idx) => `
          <button class="modal-thumb-btn ${idx === 0 ? 'active' : ''}" onclick="switchModalMedia('img', '${img}', this)">
            <img src="${img}" alt="Thumbnail ${idx + 1}">
          </button>
        `).join('')}
        ${product.video ? `
          <button class="modal-thumb-btn" onclick="switchModalMedia('video', '${product.video}', this)" title="Assistir ao vídeo da obra">
            <i class="fa-solid fa-play"></i>
          </button>
        ` : ''}
      </div>
    </div>

    <div class="modal-info-col">
      <span class="modal-category">${product.categoryName}</span>
      <h2 class="modal-title font-serif">${product.title}</h2>

      <div class="modal-specs-box">
        <div class="spec-item">
          <small>Dimensões</small>
          <span>${product.dimensions}</span>
        </div>
        <div class="spec-item">
          <small>Disponibilidade</small>
          <span style="color: ${isAvailable ? 'var(--sage-main)' : 'var(--rose-deep)'};">
            <i class="fa-solid ${isAvailable ? 'fa-check' : 'fa-lock'}"></i> ${isAvailable ? 'Pronta Entrega' : 'Sob Encomenda'}
          </span>
        </div>
        <div class="spec-item">
          <small>Autoria</small>
          <span>Milena Ribeiro</span>
        </div>
      </div>

      <p class="modal-desc">${product.description}</p>
      <p style="font-size: 0.82rem; color: var(--text-light); margin-bottom: 16px;">
        <i class="fa-solid fa-paintbrush"></i> <strong>Técnica:</strong> ${product.technique}
      </p>

      <div class="modal-frame-selector">
        <h5>Escolha o Acabamento:</h5>
        <div class="frame-options-pills">
          <button class="frame-pill active" onclick="selectModalFrame('sem', 0, this)">
            Sem Moldura (Apenas a Tela)
          </button>
          <button class="frame-pill" onclick="selectModalFrame('com', 95, this)">
            Com Moldura & Vidro (+ R$ 95,00)
          </button>
        </div>
      </div>

      <div class="modal-price-box">
        <div style="display: flex; align-items: baseline; justify-content: space-between;">
          <span style="font-family: var(--font-serif); font-size: 2rem; font-weight: 700; color: var(--rose-deep);" id="modalPriceVal">
            R$ ${formattedPrice}
          </span>
          <span style="color: var(--sage-main); font-weight: 600; font-size: 0.88rem;" id="modalPixVal">
            <i class="fa-brands fa-pix"></i> Pagamento via Pix
          </span>
        </div>
      </div>

      <div class="modal-actions">
        ${isAvailable ? `
          <button class="btn btn-primary btn-block" onclick="buyModalProduct('${product.id}')">
            <i class="fa-solid fa-bag-shopping"></i>
            <span>Comprar Esta Obra</span>
          </button>
          <button class="btn btn-secondary" onclick="addToCart('${product.id}', activeModalFrameOption)" title="Adicionar à Sacola">
            <i class="fa-solid fa-plus"></i> Adicionar à Sacola
          </button>
        ` : `
          <div style="width: 100%; text-align: center;">
            <p style="font-size: 0.85rem; color: var(--rose-deep); margin-bottom: 10px; font-weight: 600;">
              <i class="fa-solid fa-heart"></i> Esta obra original já faz parte de um acervo ou está indisponível para pronta entrega.
            </p>
            <button class="btn btn-primary btn-block" onclick="closeProductModal(); location.hash='encomendas';">
              <i class="fa-solid fa-paintbrush"></i>
              <span>Solicitar Encomenda Semelhante</span>
            </button>
          </div>
        `}
      </div>
    </div>
  `;

  modalOverlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function buyModalProduct(productId) {
  addToCart(productId, activeModalFrameOption);
  closeProductModal();
}

function switchModalMedia(type, src, btn) {
  const container = document.getElementById('modalMainView');
  document.querySelectorAll('.modal-thumb-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');

  if (type === 'img') {
    container.innerHTML = `<img src="${src}" alt="Visualização da obra" class="modal-main-img">`;
  } else if (type === 'video') {
    container.innerHTML = `
      <video src="${src}" controls autoplay class="modal-video-player"></video>
    `;
  }
}

function selectModalFrame(type, extraPrice, btn) {
  document.querySelectorAll('.frame-pill').forEach(p => p.classList.remove('active'));
  btn.classList.add('active');

  if (!activeModalProduct) return;

  const finalPrice = activeModalProduct.price + extraPrice;
  activeModalFrameOption = type === 'com' ? 'Com Moldura de Madeira e Vidro' : 'Sem Moldura (Papel 300g)';

  const formatted = finalPrice.toFixed(2).replace('.', ',');

  document.getElementById('modalPriceVal').textContent = `R$ ${formatted}`;
  document.getElementById('modalPixVal').innerHTML = `<i class="fa-brands fa-pix"></i> Pagamento via Pix`;
}

function closeProductModal() {
  const modalOverlay = document.getElementById('productModalOverlay');
  if (modalOverlay) {
    modalOverlay.classList.remove('open');
    document.body.style.overflow = '';
  }
}

function updateCalcPrice() {
  const sizeSelect = document.getElementById('sizeSelect');
  const frameRadios = document.getElementsByName('frameOption');
  if (!sizeSelect) return;

  const selectedOption = sizeSelect.options[sizeSelect.selectedIndex];
  let basePrice = parseFloat(selectedOption.getAttribute('data-price')) || 350;

  for (const radio of frameRadios) {
    if (radio.checked && radio.value.includes('Com Moldura')) {
      basePrice += 95.00;
    }
  }

  const formatted = basePrice.toFixed(2).replace('.', ',');
  const priceDisplay = document.getElementById('calcPriceDisplay');
  const installmentsDisplay = document.getElementById('calcInstallmentsDisplay');

  if (priceDisplay) priceDisplay.textContent = `R$ ${formatted}`;
  if (installmentsDisplay) installmentsDisplay.innerHTML = `<i class="fa-brands fa-pix"></i> Pagamento via Pix`;
}

function previewCommissionFiles(event) {
  const container = document.getElementById('commissionFilesPreview');
  if (!container) return;
  container.innerHTML = '';
  const files = event.target.files;
  if (!files || files.length === 0) return;

  Array.from(files).slice(0, 3).forEach(file => {
    const reader = new FileReader();
    reader.onload = e => {
      const img = document.createElement('img');
      img.src = e.target.result;
      img.style.width = '60px';
      img.style.height = '60px';
      img.style.objectFit = 'cover';
      img.style.borderRadius = '6px';
      img.style.border = '1px solid #D96F7B';
      container.appendChild(img);
    };
    reader.readAsDataURL(file);
  });
}

async function submitCommission() {
  const nameInput = document.getElementById('clientName');
  const emailInput = document.getElementById('clientEmail');
  const phoneInput = document.getElementById('clientPhone');
  const cityInput = document.getElementById('clientCity');

  const name = nameInput ? nameInput.value.trim() : 'Cliente';
  const email = emailInput ? emailInput.value.trim() : '';
  const phone = phoneInput ? phoneInput.value.trim() : '';
  const city = cityInput ? cityInput.value.trim() : '';

  const theme = document.getElementById('themeSelect').value;
  const sizeSelect = document.getElementById('sizeSelect');
  const size = sizeSelect.options[sizeSelect.selectedIndex].text;
  const frameRadios = document.getElementsByName('frameOption');
  let frame = 'Sem Moldura';
  for (const r of frameRadios) {
    if (r.checked) frame = r.value;
  }
  const notes = document.getElementById('clientNotes').value.trim();
  const price = document.getElementById('calcPriceDisplay').textContent;

  let orderId = Math.floor(1000 + Math.random() * 9000);
  const numericPrice = parseFloat(price.replace('R$', '').replace('.', '').replace(',', '.').trim()) || 450;
  const dateLabel = 'Hoje, ' + new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });

  const initialMsgs = [
    { sender: 'cliente', text: `Olá Milena! Enviei o formulário de encomenda para "${theme}". Seguem as preferências!`, time: 'Agora' },
    { sender: 'artista', text: `Olá ${name}! Que projeto lindo! Já recebi seus dados e logo te envio a sugestão de paleta e orçamento. 🌸`, time: 'Agora' }
  ];

  const dbPayload = {
    id: orderId,
    type: 'encomenda',
    title: `Encomenda • ${theme} (${size})`,
    customer_name: name,
    customer_phone: phone || '(11) 99999-9999',
    customer_email: email || 'cliente@exemplo.com',
    customer_city: city || 'A combinar',
    customer_state: 'BR',
    customer_country: 'Brasil',
    customer_address: `Cidade: ${city || 'A combinar'} • Especificações: ${size}, ${frame}`,
    date_label: dateLabel,
    status: 'aguardando_orcamento',
    status_label: 'Aguardando Orçamento',
    status_class: 'st-orcamento',
    dimensions: size,
    description: `Tema: ${theme}. Formato: ${size}. Moldura: ${frame}. Observações: "${notes || 'Nenhuma'}".`,
    ref_images: ['assets/art/arte_alce.jpg'],
    items: [],
    price_art: numericPrice,
    price_shipping: 0,
    price_export: 0,
    total: numericPrice,
    payment_method: 'PIX',
    notes: 'Solicitação de encomenda personalizada enviada pelo formulário do site.'
  };

  if (window.MihSupabaseSite) {
    try {
      const sbRes = await window.MihSupabaseSite.createOrder(dbPayload, initialMsgs);
      if (sbRes && sbRes.id) {
        orderId = Number(sbRes.id);
        saveClientOrderToken(orderId, sbRes.client_token);
      }
    } catch (err) {
      console.warn('Erro ao enviar encomenda ao Supabase:', err);
    }
  }

  const newOrder = {
    id: orderId,
    type: 'encomenda',
    typeLabel: 'Encomenda Personalizada',
    title: dbPayload.title,
    customer: {
      name: dbPayload.customer_name,
      phone: dbPayload.customer_phone,
      email: dbPayload.customer_email,
      city: dbPayload.customer_city,
      state: 'BR',
      country: 'Brasil',
      address: dbPayload.customer_address
    },
    date: dateLabel,
    createdAt: Date.now(),
    status: 'aguardando_orcamento',
    statusLabel: 'Aguardando Orçamento',
    statusClass: 'st-orcamento',
    dimensions: size,
    description: dbPayload.description,
    references: ['assets/art/arte_alce.jpg'],
    items: [],
    priceArt: numericPrice,
    priceShipping: 0,
    priceExport: 0,
    total: numericPrice,
    notes: dbPayload.notes
  };

  let orders = [];
  try {
    const raw = localStorage.getItem('mih_artes_orders');
    if (raw) orders = JSON.parse(raw);
  } catch(e) {}
  orders.unshift(newOrder);
  localStorage.setItem('mih_artes_orders', JSON.stringify(orders));

  saveStoredMessages(orderId, initialMsgs);

  showToast('🌸 Solicitação enviada! Milena recebeu seu pedido no aplicativo.');

  // Exibe modal elegante em vez de alert() intrusivo
  const modalHTML = `
    <div class="quick-view-overlay active" id="commissionSuccessOverlay" onclick="closeCommissionSuccessModal(event)" style="z-index: 9999;">
      <div class="quick-view-modal" style="max-width: 520px; text-align: center; padding: 32px 24px;">
        <div style="width: 60px; height: 60px; border-radius: 50%; background: #FDEEF0; color: #D96F7B; font-size: 1.8rem; display: flex; align-items: center; justify-content: center; margin: 0 auto 16px;">
          <i class="fa-solid fa-heart"></i>
        </div>
        <h3 style="font-family: var(--font-serif); font-size: 1.5rem; color: #49302F; margin-bottom: 8px;">Solicitação Enviada com Carinho!</h3>
        <p style="font-size: 0.92rem; color: #76806B; line-height: 1.6; margin-bottom: 18px;">
          Obrigada, <strong>${name}</strong>! Recebemos seus detalhes para a pintura de <em>${theme}</em> (${size}).
        </p>
        <div style="background: #FDF2E5; border-radius: 12px; padding: 14px; text-align: left; font-size: 0.85rem; color: #49302F; margin-bottom: 20px;">
          <div style="margin-bottom: 6px;"><strong>Investimento Estimado:</strong> ${price}</div>
          <div style="margin-bottom: 6px;"><strong>Local de Entrega:</strong> ${city || 'A combinar'}</div>
          <div><strong>Próximo Passo:</strong> Milena analisará os detalhes e enviará a proposta com frete e paleta de cores diretamente no sistema interno do ateliê e por e-mail (${email || 'cadastrado'}).</div>
        </div>
        <button class="btn btn-primary btn-block" onclick="document.getElementById('commissionSuccessOverlay').remove()">
          <span>Compreendido, muito obrigado! ✨</span>
        </button>
      </div>
    </div>
  `;

  document.body.insertAdjacentHTML('beforeend', modalHTML);

  // Limpa formulário
  if (nameInput) nameInput.value = '';
  if (emailInput) emailInput.value = '';
  if (phoneInput) phoneInput.value = '';
  if (cityInput) cityInput.value = '';
  document.getElementById('clientNotes').value = '';
  const previewBox = document.getElementById('commissionFilesPreview');
  if (previewBox) previewBox.innerHTML = '';
}

function closeCommissionSuccessModal(e) {
  if (e.target.id === 'commissionSuccessOverlay') {
    e.target.remove();
  }
}

// =================== SACOLA DE COMPRAS (CART SYSTEM) ===================
function addToCart(productId, frame = 'Sem Moldura (Original)') {
  const product = PRODUCTS.find(p => String(p.id) === String(productId));
  if (!product) return;

  const isFramed = frame.includes('Com Moldura');
  const finalPrice = product.price + (isFramed ? 95 : 0);

  const existingItem = cart.find(item => item.id === productId && item.frame === frame);
  if (existingItem) {
    existingItem.qty += 1;
  } else {
    cart.push({
      id: product.id,
      title: product.title,
      price: finalPrice,
      dimensions: product.dimensions,
      image: product.images[0],
      frame: frame,
      qty: 1
    });
  }

  saveCart();
  updateCartUI();
  showToast(`"${product.title}" adicionado à sacola!`);
  openCart();
}

function removeFromCart(index) {
  cart.splice(index, 1);
  saveCart();
  updateCartUI();
  showToast('Item removido da sacola.');
}

function updateCartItemQty(index, delta) {
  if (!cart[index]) return;
  cart[index].qty += delta;
  if (cart[index].qty <= 0) {
    removeFromCart(index);
    return;
  }
  saveCart();
  updateCartUI();
}

function clearCart() {
  cart = [];
  saveCart();
  updateCartUI();
  showToast('Sua sacola foi esvaziada.');
}

function saveCart() {
  localStorage.setItem('mih_artes_cart', JSON.stringify(cart));
}

function updateCartUI() {
  const badge = document.getElementById('cartBadge');
  const cartBody = document.getElementById('cartBody');
  const cartFooter = document.getElementById('cartFooter');
  const cartSubtotal = document.getElementById('cartSubtotal');
  const cartPixTotal = document.getElementById('cartPixTotal');
  const cartInstallments = document.getElementById('cartInstallments');

  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  if (badge) badge.textContent = totalItems;
  const drawerCartBadge = document.getElementById('drawerCartBadge');
  if (drawerCartBadge) drawerCartBadge.textContent = totalItems;

  if (!cartBody) return;

  if (cart.length === 0) {
    cartBody.innerHTML = `
      <div class="empty-cart-msg">
        <i class="fa-solid fa-bag-shopping"></i>
        <h4 style="font-size: 1.1rem; margin-bottom: 6px;">Sua sacola está vazia</h4>
        <p style="font-size: 0.88rem;">Encante-se com nossas pinturas disponíveis ou solicite uma encomenda exclusiva!</p>
        <button class="btn btn-secondary" onclick="closeCart()" style="margin-top: 16px;">Explorar Obras</button>
      </div>
    `;
    if (cartFooter) cartFooter.style.display = 'none';
    return;
  }

  if (cartFooter) cartFooter.style.display = 'block';

  let subtotal = 0;
  cartBody.innerHTML = cart.map((item, idx) => {
    const itemTotal = item.price * item.qty;
    subtotal += itemTotal;
    const formattedItemTotal = itemTotal.toFixed(2).replace('.', ',');

    return `
      <div class="cart-item">
        <img src="${item.image}" alt="${item.title}" class="cart-item-thumb">
        <div class="cart-item-info">
          <h4 class="cart-item-title">${item.title}</h4>
          <p class="cart-item-variant">${item.dimensions} • ${item.frame}</p>
          <div class="cart-item-price-row">
            <span class="cart-item-price">R$ ${formattedItemTotal}</span>
            <div class="cart-qty-control">
              <button class="cart-qty-btn" onclick="updateCartItemQty(${idx}, -1)" title="Diminuir unidade" aria-label="Diminuir unidade">−</button>
              <span class="cart-qty-val">${item.qty}</span>
              <button class="cart-qty-btn" onclick="updateCartItemQty(${idx}, 1)" title="Aumentar unidade" aria-label="Aumentar unidade">+</button>
            </div>
            <button class="cart-item-remove" onclick="removeFromCart(${idx})" title="Remover item">
              <i class="fa-regular fa-trash-can"></i>
            </button>
          </div>
        </div>
      </div>
    `;
  }).join('');

  if (cartSubtotal) cartSubtotal.textContent = `R$ ${subtotal.toFixed(2).replace('.', ',')}`;
  if (cartPixTotal) cartPixTotal.textContent = `R$ ${subtotal.toFixed(2).replace('.', ',')}`;
}

function openCart() {
  const overlay = document.getElementById('cartOverlay');
  if (overlay) overlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeCart() {
  const overlay = document.getElementById('cartOverlay');
  if (overlay) overlay.classList.remove('open');
  document.body.style.overflow = '';
}

function openOrderModal() {
  if (cart.length === 0) return;
  closeCart();
  const orderOverlay = document.getElementById('orderModalOverlay');
  const summaryBox = document.getElementById('orderSummaryBox');
  
  let subtotal = 0;
  let itemsList = cart.map(item => {
    const total = item.price * item.qty;
    subtotal += total;
    return `
      <div style="display:flex; justify-content:space-between; margin-bottom:6px; font-size:0.86rem;">
        <span>${item.qty}x ${item.title} (${item.frame})</span>
        <strong>R$ ${total.toFixed(2).replace('.', ',')}</strong>
      </div>
    `;
  }).join('');

  const pixTotal = subtotal * 0.95;
  summaryBox.innerHTML = `
    <div style="background: #FDF8F6; border: 1px solid #F5E5DC; padding: 14px 16px; border-radius: 14px; margin-bottom: 18px;">
      <div style="font-weight: 700; margin-bottom: 10px; font-size: 0.88rem; color: #3B2726; display: flex; align-items: center; gap: 8px;">
        <i class="fa-solid fa-palette" style="color: var(--rose-primary);"></i> Resumo dos Itens na Sacola:
      </div>
      ${itemsList}
      <div style="border-top: 1px dashed #E5D5C9; margin-top: 10px; padding-top: 10px; display: flex; justify-content: space-between; align-items: center;">
        <span style="font-weight: 600; color: #3B2726; font-size: 0.92rem;">Total do Pedido:</span>
        <span style="font-size: 1.25rem; font-weight: 800; color: var(--rose-deep);">R$ ${subtotal.toFixed(2).replace('.', ',')}</span>
      </div>
      <small style="color: #2F855A; font-weight: 600; display: flex; align-items: center; gap: 6px; margin-top: 6px; font-size: 0.78rem;">
        <i class="fa-brands fa-pix" style="color: #32BCAD; font-size: 0.95rem;"></i> Pagamento instantâneo via Pix com confirmação direta no ateliê
      </small>
    </div>
  `;

  if (orderOverlay) orderOverlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeOrderModal() {
  const orderOverlay = document.getElementById('orderModalOverlay');
  if (orderOverlay) orderOverlay.classList.remove('open');
  document.body.style.overflow = '';
}

// Chave Pix dinâmica da pintora (sincronizada via App da Milena; padrão '11111111')
const DEFAULT_ATELIER_PIX_KEY = '11111111';

function getAtelierPixKey() {
  try {
    const saved = localStorage.getItem('mih_artes_pix_key');
    if (saved && saved.trim()) return saved.trim();
  } catch(e) {}
  return DEFAULT_ATELIER_PIX_KEY;
}

function copyPixKeyFromBtn(btn) {
  const key = btn ? btn.getAttribute('data-pix-key') : '';
  if (key) copyPixKeyToClipboard(key);
}

function copyPixKeyToClipboard(key) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(key).then(() => {
      showToast('🔑 Chave Pix copiada com sucesso! ✨');
    }).catch(() => {
      prompt('Copie a chave Pix abaixo:', key);
    });
  } else {
    prompt('Copie a chave Pix abaixo:', key);
  }
}

function escapeSiteHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function formatChatMessageDisplay(text) {
  if (!text) return '';
  const safe = escapeSiteHtml(text);
  if (safe.includes('Chave Pix:')) {
    return safe.replace(/(Chave Pix:\s*)([^\n]+)/g, (match, prefix, rawKey) => {
      const key = rawKey.trim();
      return `${prefix}<strong style="color: #2D3748; background: #E8DFD8; padding: 2px 7px; border-radius: 6px; font-family: monospace; letter-spacing: 0.5px; user-select: all; font-size: 0.85rem;">${key}</strong> <button type="button" data-pix-key="${key}" onclick="copyPixKeyFromBtn(this)" style="display: inline-flex; align-items: center; gap: 4px; background: #32BCAD; color: #FFFFFF; border: none; border-radius: 12px; padding: 2px 8px; font-size: 0.72rem; font-weight: 600; cursor: pointer; vertical-align: middle; margin-left: 6px; box-shadow: 0 1px 3px rgba(0,0,0,0.12);" title="Copiar Chave Pix"><i class="fa-regular fa-copy"></i> Copiar</button>`;
    });
  }
  return safe;
}

async function submitOrder() {
  if (cart.length === 0) return;

  const submitBtn = document.querySelector('#orderForm .checkout-submit-btn');
  if (submitBtn) {
    submitBtn.disabled = true;
  }

  try {
    const name = document.getElementById('orderName').value.trim();
    const email = document.getElementById('orderEmail').value.trim();
    const phone = document.getElementById('orderPhone') ? document.getElementById('orderPhone').value.trim() : '';
    const address = document.getElementById('orderAddress') ? document.getElementById('orderAddress').value.trim() : '';
    const payment = document.getElementById('orderPayment').value;

    let orderId = Math.floor(1000 + Math.random() * 9000);
    const totalItemsCount = cart.reduce((sum, item) => sum + item.qty, 0);
    const titles = cart.map(i => `${i.qty > 1 ? i.qty + 'x ' : ''}${i.title}`).join(' + ');

    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
    const itemsCopy = cart.map(i => ({ ...i }));

    let city = 'São Paulo';
    let state = 'SP';
    if (address.includes('-')) {
      const parts = address.split('-');
      state = parts[parts.length - 1].trim().substring(0, 2).toUpperCase();
    }
    if (address.includes(',')) {
      const commaParts = address.split(',');
      city = commaParts[commaParts.length - 2]?.trim() || 'São Paulo';
    }

    const dateLabel = 'Hoje, ' + new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
    const refImages = cart.map(i => (i.image && i.image.startsWith('../')) ? i.image.substring(3) : (i.image || 'assets/art/arte_japonesa.jpg'));
    const description = `Pedido realizado na sacola do site (${totalItemsCount} unidade${totalItemsCount > 1 ? 's' : ''}): ${cart.map(i => `${i.qty}x "${i.title}" [${i.frame}]`).join(', ')}.`;
    const dimensions = cart.map(i => `${i.qty}x ${i.dimensions || '30x40cm'}`).join(', ');
    const notes = `Forma de pagamento escolhida: ${payment}. Endereço de entrega: ${address}`;

    const activePixKey = getAtelierPixKey();
    const formattedSubtotal = Number(subtotal).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

    const rpcMsgsTemplate = [
      { sender: 'cliente', text: `Olá Milena! Acabei de realizar o pedido #{{ORDER_ID}} de ${titles} pelo site.`, time_label: 'Agora' },
      {
        sender: 'artista',
        text: `Olá ${name || 'Cliente'}! Recebi seu pedido #{{ORDER_ID}} com muito carinho aqui no ateliê! 🌸\n\n💰 Valor do Pedido: ${formattedSubtotal}\n🔑 Chave Pix: {{PIX_KEY}}\n\nAssim que realizar a transferência, você pode nos avisar ou enviar o comprovante por aqui. Em breve confirmaremos o envio! ✨`,
        time_label: 'Agora'
      }
    ];

    let createdMessages = null;
    if (window.MihSupabaseSite) {
      try {
        const sbRes = await window.MihSupabaseSite.createOrder({
          id: orderId,
          type: 'colecao',
          title: titles,
          customer_name: name || 'Cliente Mih Artes',
          customer_phone: phone || '(11) 99999-9999',
          customer_email: email || 'cliente@exemplo.com',
          customer_city: city,
          customer_state: state,
          customer_country: 'Brasil',
          customer_address: address || 'Endereço fornecido no checkout',
          date_label: dateLabel,
          status: 'aguardando_pix',
          status_label: 'Aguardando PIX',
          status_class: 'st-pix',
          dimensions,
          description,
          ref_images: refImages,
          items: itemsCopy,
          price_art: subtotal,
          price_shipping: 0,
          price_export: 0,
          total: subtotal,
          payment_method: payment,
          notes
        }, rpcMsgsTemplate);

        if (sbRes && sbRes.id) {
          orderId = Number(sbRes.id);
          saveClientOrderToken(orderId, sbRes.client_token);
          if (Array.isArray(sbRes.messages)) {
            createdMessages = sbRes.messages;
          }
        }
      } catch (err) {
        console.warn('Erro ao enviar pedido ao Supabase:', err);
      }
    }

    const newOrder = {
      id: orderId,
      type: 'colecao',
      typeLabel: 'Obra do Catálogo (Site)',
      title: titles,
      customer: {
        name: name || 'Cliente Mih Artes',
        phone: phone || '(11) 99999-9999',
        email: email || 'cliente@exemplo.com',
        city: city,
        state: state,
        country: 'Brasil',
        address: address || 'Endereço fornecido no checkout'
      },
      date: dateLabel,
      createdAt: Date.now(),
      status: 'aguardando_pix',
      statusLabel: 'Aguardando PIX',
      statusClass: 'st-pix',
      dimensions,
      description,
      references: refImages,
      items: itemsCopy,
      priceArt: subtotal,
      priceShipping: 0,
      priceExport: 0,
      total: subtotal,
      paymentMethod: payment,
      notes
    };

    let orders = [];
    try {
      const raw = localStorage.getItem('mih_artes_orders');
      if (raw) orders = JSON.parse(raw);
    } catch(e) {}
    orders.unshift(newOrder);
    localStorage.setItem('mih_artes_orders', JSON.stringify(orders));

    const finalMsgs = createdMessages || [
      { sender: 'cliente', text: `Olá Milena! Acabei de realizar o pedido #${orderId} de ${titles} pelo site.`, time: 'Agora' },
      {
        sender: 'artista',
        text: `Olá ${name || 'Cliente'}! Recebi seu pedido #${orderId} com muito carinho aqui no ateliê! 🌸\n\n💰 Valor do Pedido: ${formattedSubtotal}\n🔑 Chave Pix: ${activePixKey}\n\nAssim que realizar a transferência, você pode nos avisar ou enviar o comprovante por aqui. Em breve confirmaremos o envio! ✨`,
        time: 'Agora'
      }
    ];
    saveStoredMessages(orderId, finalMsgs);
    broadcastChatUpdate(orderId);

    closeOrderModal();
    clearCart();
    recordClientConfirmedOrder(orderId);

    showToast(`🎉 Pedido #${orderId} realizado com sucesso! Abrindo seu pedido... ✨`);

    setTimeout(() => {
      openTrackOrderModal(orderId);
    }, 100);
  } finally {
    if (submitBtn) {
      submitBtn.disabled = false;
    }
  }
}

// =================== BUSCA GLOBAL / SEARCH ===================
function setupSearch() {
  const searchInput = document.getElementById('searchInput');
  const searchResults = document.getElementById('searchResults');
  if (!searchInput || !searchResults) return;

  searchInput.addEventListener('input', (e) => {
    const query = e.target.value.toLowerCase().trim();
    if (!query) {
      searchResults.innerHTML = '';
      return;
    }

    const matches = PRODUCTS.filter(p => 
      p.title.toLowerCase().includes(query) ||
      p.categoryName.toLowerCase().includes(query) ||
      p.technique.toLowerCase().includes(query) ||
      p.description.toLowerCase().includes(query)
    );

    if (matches.length === 0) {
      searchResults.innerHTML = `<p style="text-align: center; color: var(--text-muted); padding: 20px;">Nenhuma obra encontrada para "${query}".</p>`;
      return;
    }

    searchResults.innerHTML = matches.map(p => `
      <div class="search-result-item" onclick="openProductModal('${p.id}'); closeSearch();">
        <img src="${p.images[0]}" alt="${p.title}" class="search-result-thumb">
        <div>
          <h5 style="font-size: 0.92rem; margin-bottom: 2px;">${p.title}</h5>
          <small style="color: var(--rose-deep); font-weight: 600;">R$ ${p.price.toFixed(2).replace('.', ',')} • ${p.dimensions}</small>
        </div>
      </div>
    `).join('');
  });
}

function quickSearch(tag) {
  const searchInput = document.getElementById('searchInput');
  if (searchInput) {
    searchInput.value = tag;
    searchInput.dispatchEvent(new Event('input'));
  }
}

function openSearch() {
  const overlay = document.getElementById('searchOverlay');
  if (overlay) overlay.classList.add('open');
  const input = document.getElementById('searchInput');
  if (input) setTimeout(() => input.focus(), 150);
}

function closeSearch() {
  const overlay = document.getElementById('searchOverlay');
  if (overlay) overlay.classList.remove('open');
}

// =================== FORMULÁRIO DE CONTATO ===================
function submitContactForm() {
  const name = document.getElementById('contactName').value.trim();
  showToast(`Mensagem enviada com sucesso, ${name}!`);
  alert(`Olá, ${name}!\n\nSua mensagem foi enviada diretamente para a artista Milena. Responderemos o mais breve possível no telefone/e-mail informado.\n\nMuito obrigado pelo contato com a Mih Artes!`);
  document.getElementById('contactForm').reset();
}

// =================== ACCORDION FAQ ===================
function setupAccordion() {
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    const answer = item.querySelector('.faq-answer');

    question.addEventListener('click', () => {
      const isActive = item.classList.contains('active');
      faqItems.forEach(other => {
        other.classList.remove('active');
        const otherAnswer = other.querySelector('.faq-answer');
        if (otherAnswer) otherAnswer.style.maxHeight = null;
      });

      if (!isActive) {
        item.classList.add('active');
        answer.style.maxHeight = answer.scrollHeight + 'px';
      }
    });
  });
}

// =================== TOAST NOTIFICATIONS ===================
function showToast(message) {
  const container = document.getElementById('toastContainer');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `<i class="fa-solid fa-sparkles"></i> <span>${message}</span>`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(10px)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 3200);
}

// =================== HEADER & EVENT LISTENERS ===================
function setupHeaderScroll() {
  const header = document.getElementById('header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });
}

function syncNavMenuPlacement() {
  const navMenu = document.getElementById('navMenu');
  const navBackdrop = document.getElementById('navBackdrop');
  const headerInner = document.querySelector('.header-inner');
  const headerActions = document.querySelector('.header-actions');
  if (!navMenu) return;

  if (window.innerWidth <= 1120) {
    // Move o drawer para fora do <header> para evitar que backdrop-filter/sticky do header prenda o z-index e cause blur no próprio menu
    if (navMenu.parentElement !== document.body) {
      if (navBackdrop && navBackdrop.parentElement === document.body) {
        navBackdrop.insertAdjacentElement('afterend', navMenu);
      } else {
        document.body.appendChild(navMenu);
      }
    }
  } else {
    if (headerInner && navMenu.parentElement !== headerInner) {
      if (headerActions && headerActions.parentElement === headerInner) {
        headerInner.insertBefore(navMenu, headerActions);
      } else {
        headerInner.appendChild(navMenu);
      }
    }
    if (navMenu.classList.contains('active')) {
      closeNavDrawer();
    }
  }
}

function openNavDrawer() {
  syncNavMenuPlacement();
  const navMenu = document.getElementById('navMenu');
  const mobileToggle = document.getElementById('mobileToggle');
  const navBackdrop = document.getElementById('navBackdrop');
  if (navMenu) navMenu.classList.add('active');
  if (mobileToggle) mobileToggle.classList.add('active');
  if (navBackdrop) navBackdrop.classList.add('active');
  document.documentElement.style.overflow = 'hidden';
  document.body.style.overflow = 'hidden';
}

function closeNavDrawer() {
  const navMenu = document.getElementById('navMenu');
  const mobileToggle = document.getElementById('mobileToggle');
  const navBackdrop = document.getElementById('navBackdrop');
  if (navMenu) navMenu.classList.remove('active');
  if (mobileToggle) mobileToggle.classList.remove('active');
  if (navBackdrop) navBackdrop.classList.remove('active');
  document.documentElement.style.overflow = '';
  document.body.style.overflow = '';
}

function setupEventListeners() {
  // Mobile / Tablet Menu Drawer Lateral Clássico
  syncNavMenuPlacement();
  window.addEventListener('resize', syncNavMenuPlacement);

  const mobileToggle = document.getElementById('mobileToggle');
  const navCloseBtn = document.getElementById('navCloseBtn');
  const navBackdrop = document.getElementById('navBackdrop');
  const navMenu = document.getElementById('navMenu');

  if (mobileToggle) {
    mobileToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      if (navMenu && navMenu.classList.contains('active')) {
        closeNavDrawer();
      } else {
        openNavDrawer();
      }
    });
  }

  if (navCloseBtn) {
    navCloseBtn.addEventListener('click', closeNavDrawer);
  }

  if (navBackdrop) {
    navBackdrop.addEventListener('click', closeNavDrawer);
  }

  if (navMenu) {
    navMenu.addEventListener('click', (e) => {
      if (e.target.closest('.nav-link, .dropdown-menu a')) {
        closeNavDrawer();
      }
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeNavDrawer();
    }
  });

  // Cart open / close
  const cartTrigger = document.getElementById('cartTrigger');
  const closeCartBtn = document.getElementById('closeCart');
  const cartOverlay = document.getElementById('cartOverlay');

  if (cartTrigger) cartTrigger.addEventListener('click', openCart);
  if (closeCartBtn) closeCartBtn.addEventListener('click', closeCart);
  if (cartOverlay) {
    cartOverlay.addEventListener('click', (e) => {
      if (e.target === cartOverlay) closeCart();
    });
  }

  // Product modal close
  const closeProductBtn = document.getElementById('closeProductModal');
  const productModalOverlay = document.getElementById('productModalOverlay');
  if (closeProductBtn) closeProductBtn.addEventListener('click', closeProductModal);
  if (productModalOverlay) {
    productModalOverlay.addEventListener('click', (e) => {
      if (e.target === productModalOverlay) closeProductModal();
    });
  }

  // Search open / close
  const searchTrigger = document.getElementById('searchTrigger');
  const closeSearchBtn = document.getElementById('closeSearch');
  const searchOverlay = document.getElementById('searchOverlay');
  if (searchTrigger) searchTrigger.addEventListener('click', openSearch);
  if (closeSearchBtn) closeSearchBtn.addEventListener('click', closeSearch);
  if (searchOverlay) {
    searchOverlay.addEventListener('click', (e) => {
      if (e.target === searchOverlay) closeSearch();
    });
  }

  // Accordion & Search
  setupAccordion();
  setupSearch();

  // Order modal close
  const closeOrderBtn = document.getElementById('closeOrderModal');
  const orderModalOverlay = document.getElementById('orderModalOverlay');
  if (closeOrderBtn) closeOrderBtn.addEventListener('click', closeOrderModal);
  if (orderModalOverlay) {
    orderModalOverlay.addEventListener('click', (e) => {
      if (e.target === orderModalOverlay) closeOrderModal();
    });
  }

  // Hover play videos (TikTok style)
  setupVideoHoverPlay();

  // Escape key closes modals
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeProductModal();
      closeCart();
      closeSearch();
      closeOrderModal();
    }
  });
}

// =================== REELS / FEED AUTOPLAY MOBILE & HOVER DESKTOP ===================
function isMobileFeedMode() {
  return window.innerWidth <= 1024 || window.matchMedia('(hover: none), (pointer: coarse)').matches;
}

function playFeedVideo(video) {
  if (!video) return;
  video.muted = true;
  video.playsInline = true;
  video.setAttribute('muted', '');
  video.setAttribute('playsinline', '');
  const playPromise = video.play();
  if (playPromise !== undefined) {
    playPromise.catch(() => {});
  }
}

function setupVideoHoverPlay() {
  const videoCards = document.querySelectorAll('.video-card');
  const feedObserver = ('IntersectionObserver' in window) ? new IntersectionObserver((entries) => {
    if (!isMobileFeedMode()) return;

    entries.forEach(entry => {
      const video = entry.target.querySelector('video');
      if (!video) return;

      if (entry.isIntersecting && entry.intersectionRatio >= 0.35) {
        if (!video.dataset.userPaused) {
          playFeedVideo(video);
        }
      } else {
        video.pause();
        delete video.dataset.userPaused;
      }
    });
  }, { threshold: [0, 0.35, 0.6] }) : null;

  videoCards.forEach(card => {
    const video = card.querySelector('video');
    if (!video) return;

    if (feedObserver) {
      feedObserver.observe(card);
    }

    card.addEventListener('mouseenter', () => {
      if (isMobileFeedMode()) return;
      playFeedVideo(video);
    });

    card.addEventListener('mouseleave', () => {
      if (isMobileFeedMode()) return;
      video.pause();
    });

    card.addEventListener('click', () => {
      if (video.paused) {
        delete video.dataset.userPaused;
        playFeedVideo(video);
      } else {
        video.dataset.userPaused = 'true';
        video.pause();
      }
    });
  });

  // Se redimensionar para mobile com algum vídeo já visível na tela, inicia como feed
  window.addEventListener('resize', () => {
    if (!isMobileFeedMode()) return;
    videoCards.forEach(card => {
      const video = card.querySelector('video');
      if (!video || video.dataset.userPaused) return;
      const rect = card.getBoundingClientRect();
      const vh = window.innerHeight || document.documentElement.clientHeight;
      const visibleHeight = Math.min(rect.bottom, vh) - Math.max(rect.top, 0);
      if (rect.height > 0 && visibleHeight / rect.height >= 0.35) {
        playFeedVideo(video);
      }
    });
  });
}

// =================== ACOMPANHAMENTO DE PEDIDOS & CHAT INTERNO ===================
const DEFAULT_CLIENT_ORDERS = {
  1084: {
    id: 1084,
    customer: 'Juliana Mendonça',
    artTitle: 'Retrato Personalizado • Golden Retriever "Simba"',
    dimensions: '30 x 42 cm (A3)',
    status: 'Em Produção (Pintura)',
    statusCode: 'em_producao',
    statusBadgeColor: '#D97706',
    step: 3,
    trackingCode: null,
    total: 'R$ 515,00',
    notes: 'Quadro em aquarela sobre papel Arches 300g com tons quentes.'
  },
  1080: {
    id: 1080,
    customer: 'Mariana Costa',
    artTitle: 'Olhar Afetuoso • Retrato Felino',
    dimensions: '21 x 30 cm (A4)',
    status: 'Enviado • Em Trânsito',
    statusCode: 'enviado',
    statusBadgeColor: '#2563EB',
    step: 4,
    trackingCode: 'BR948271038AA',
    total: 'R$ 410,00',
    notes: 'Embalagem rígida protetora internacional.'
  },
  9675: {
    id: 9675,
    customer: 'Antonio',
    artTitle: 'Jardim das Cerejeiras • Coleção Oriental + Janelas de Lisboa • Memórias de Portugal',
    dimensions: '1x 30 x 40 cm, 1x 30 x 40 cm',
    status: 'Aguardando PIX',
    statusCode: 'aguardando_pix',
    statusBadgeColor: '#7C3AED',
    step: 2,
    trackingCode: null,
    total: 'R$ 420,00',
    notes: 'Pedido realizado na sacola do site.'
  }
};

const DEFAULT_MESSAGES_BY_ORDER = {
  1084: [
    { sender: 'cliente', text: 'Olá Milena! Acabei de enviar as fotos do Simba no formulário. Queria muito uma pintura dele.', time: '09:15' },
    { sender: 'artista', text: 'Bom dia, Juliana! Que lindeza de Golden Retriever 🌸 Vi as fotos e a manchinha na orelha é um charme. Vou montar uma sugestão de paleta!', time: '09:20' },
    { sender: 'cliente', text: 'Muito obrigada pelo carinho! Aguardo sua proposta!', time: '09:22' }
  ],
  1080: [
    { sender: 'artista', text: 'Mariana, seu quadro Olhar Afetuoso foi embalado e postado nos Correios! Segue o rastreio: BR948271038AA.', time: '08 Nov 16:50' },
    { sender: 'cliente', text: 'Recebi o código de rastreio! Muito obrigada pelo carinho e rapidez!', time: '08 Nov 17:10' }
  ],
  9675: [
    { 
      sender: 'artista', 
      text: `Olá Antonio! Recebi seu pedido #9675 com muito carinho aqui no ateliê! 🌸\n\n💰 Valor do Pedido: R$ 420,00\n🔑 Chave Pix: ${DEFAULT_ATELIER_PIX_KEY}\n\nAssim que realizar a transferência, você pode nos avisar ou enviar o comprovante por aqui. Em breve confirmaremos o envio! ✨`, 
      time: 'Agora' 
    },
    { sender: 'artista', text: 'oii', time: 'Agora' },
    { sender: 'cliente', text: 'oii', time: 'Agora' }
  ]
};

// CANAL DE SINCRONIZAÇÃO EM TEMPO REAL ENTRE SITE E APP (LATÊNCIA ZERO)
const chatSyncChannel = (typeof BroadcastChannel !== 'undefined') ? new BroadcastChannel('mih_artes_chat_sync') : null;

function broadcastChatUpdate(orderId) {
  if (chatSyncChannel) {
    try {
      chatSyncChannel.postMessage({ type: 'CHAT_UPDATED', orderId: orderId, timestamp: Date.now() });
    } catch(e) {}
  }
}

let currentSiteTrackingOrderId = null;
let lastSiteMessagesTimestamp = localStorage.getItem('mih_artes_messages');
let lastSitePixKeyValue = getAtelierPixKey();

function getStoredMessages(orderId) {
  let msgs = null;
  try {
    const raw = localStorage.getItem('mih_artes_messages');
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed[orderId]) msgs = parsed[orderId];
    }
  } catch(e) {}

  if (!msgs) {
    msgs = DEFAULT_MESSAGES_BY_ORDER[orderId] || [
      { sender: 'artista', text: `Olá! Seu pedido #${orderId} está registrado com sucesso no ateliê. Como posso te ajudar hoje? 🌸`, time: 'Hoje' }
    ];
  }

  // Enriquecer mensagem automática da artista caso ela ainda não contenha o valor ou a chave Pix
  let orderTotalStr = null;
  try {
    const rawOrders = localStorage.getItem('mih_artes_orders');
    if (rawOrders) {
      const orders = JSON.parse(rawOrders);
      const ord = orders.find(o => String(o.id) === String(orderId));
      if (ord) {
        if (typeof ord.total === 'number') {
          orderTotalStr = ord.total.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
        } else if (ord.total) {
          orderTotalStr = String(ord.total).startsWith('R$') ? ord.total : `R$ ${ord.total}`;
        }
      }
    }
    if (!orderTotalStr && DEFAULT_CLIENT_ORDERS[orderId] && DEFAULT_CLIENT_ORDERS[orderId].total) {
      orderTotalStr = DEFAULT_CLIENT_ORDERS[orderId].total;
    }
  } catch(e) {}

  let modified = false;
  const activePixKey = getAtelierPixKey();
  msgs = msgs.map(m => {
    if (m.sender === 'artista' && m.text && m.text.includes('Recebi seu pedido')) {
      if (!m.text.includes('Chave Pix')) {
        const valorDisplay = orderTotalStr || 'R$ 199,99';
        const firstLineMatch = m.text.match(/^(Olá\s+[^!]+!\s+Recebi seu pedido\s+#[0-9]+\s+com muito carinho aqui no ateliê!\s*🌸?)/);
        const greeting = firstLineMatch ? firstLineMatch[1].trim() : m.text.split('\n')[0].replace(/Em breve.*/, '').trim();
        modified = true;
        return {
          ...m,
          text: `${greeting}\n\n💰 Valor do Pedido: ${valorDisplay}\n🔑 Chave Pix: ${activePixKey}\n\nAssim que realizar a transferência, você pode nos avisar ou enviar o comprovante por aqui. Em breve confirmaremos o envio! ✨`
        };
      } else {
        const syncedText = m.text.replace(/(🔑?\s*Chave Pix:\s*)([^\n]+)/g, `$1${activePixKey}`);
        if (syncedText !== m.text) {
          modified = true;
          return { ...m, text: syncedText };
        }
      }
    }
    return m;
  });

  if (modified) {
    saveStoredMessages(orderId, msgs);
  }

  return msgs;
}

function saveStoredMessages(orderId, msgs) {
  try {
    let allMsgs = {};
    const raw = localStorage.getItem('mih_artes_messages');
    if (raw) allMsgs = JSON.parse(raw);
    allMsgs[orderId] = msgs;
    localStorage.setItem('mih_artes_messages', JSON.stringify(allMsgs));
    lastSiteMessagesTimestamp = JSON.stringify(allMsgs);
  } catch(e) {}
}

function buildSiteChatMessageHTML(m) {
  const isClient = m.sender === 'cliente';
  const textFormatted = formatChatMessageDisplay(m.text ? m.text.trim() : '');
  return `
    <div style="display: flex; width: 100%; justify-content: ${isClient ? 'flex-end' : 'flex-start'}; min-width: 0;">
      <div style="display: flex; flex-direction: column; align-items: ${isClient ? 'flex-end' : 'flex-start'}; max-width: 82%; min-width: 0;">
        <div style="display: inline-block; width: fit-content; max-width: 100%; min-width: 0; padding: 7px 13px; font-size: 0.83rem; line-height: 1.42; white-space: pre-wrap; overflow-wrap: anywhere; word-break: break-word; box-sizing: border-box; box-shadow: 0 1px 2px rgba(0,0,0,0.05); ${isClient ? 'background: #3B2726; color: #FFFFFF; border-radius: 14px 14px 3px 14px;' : 'background: #FDF5EC; color: #3B2726; border: 1px solid #EFE2D5; border-radius: 14px 14px 14px 3px;'}">${textFormatted}</div>
        <span style="font-size: 0.65rem; color: #A4938F; margin-top: 2px; padding: 0 4px;">${isClient ? 'Você' : 'Milena (Artista)'} • ${m.time}</span>
      </div>
    </div>
  `;
}

function renderSiteChatMessages(orderId) {
  const container = document.getElementById('siteChatMessages');
  if (!container) return;

  const msgs = getStoredMessages(orderId);
  container.innerHTML = msgs.map(buildSiteChatMessageHTML).join('');
  container.scrollTop = container.scrollHeight;
}

function syncSiteChatLive(forcedOrderId) {
  const currentMsgs = localStorage.getItem('mih_artes_messages');
  const currentPix = getAtelierPixKey();
  if (currentMsgs !== lastSiteMessagesTimestamp || currentPix !== lastSitePixKeyValue || forcedOrderId) {
    lastSiteMessagesTimestamp = currentMsgs;
    lastSitePixKeyValue = currentPix;
    const trackOverlay = document.getElementById('trackOrderOverlay');
    if (trackOverlay && trackOverlay.classList.contains('open') && currentSiteTrackingOrderId) {
      renderSiteChatMessages(currentSiteTrackingOrderId);
    }
  }
}

if (chatSyncChannel) {
  chatSyncChannel.addEventListener('message', (e) => {
    if (e.data && e.data.type === 'CHAT_UPDATED') {
      syncSiteChatLive(e.data.orderId);
    }
  });
}

// GESTÃO DA VISIBILIDADE DA ÁREA DE PEDIDOS (APENAS APÓS CONFIRMAÇÃO DE PEDIDO PELO CLIENTE)
function getClientConfirmedOrders() {
  try {
    const raw = localStorage.getItem('mih_artes_client_confirmed_orders');
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch(e) {}
  return [];
}

function recordClientConfirmedOrder(orderId) {
  try {
    let list = getClientConfirmedOrders();
    const numId = Number(orderId);
    if (!list.includes(numId)) {
      list.unshift(numId);
      localStorage.setItem('mih_artes_client_confirmed_orders', JSON.stringify(list));
    }
  } catch(e) {}
  updateOrdersVisibility();
}

function updateOrdersVisibility() {
  const confirmedList = getClientConfirmedOrders();
  const hasOrders = confirmedList.length > 0;

  // Botão no cabeçalho (ícone da caixa + badge de notificação)
  const headerBtn = document.getElementById('trackOrderTrigger');
  if (headerBtn) {
    if (hasOrders) {
      headerBtn.style.setProperty('display', 'flex', 'important');
    } else {
      headerBtn.style.setProperty('display', 'none', 'important');
    }
  }

  // Item no menu de navegação (se existir)
  const navItem = document.getElementById('navTrackOrderItem');
  if (navItem) {
    navItem.style.display = 'none';
  }

  // Seção de pedidos na landing page
  const sectionPedidos = document.getElementById('pedidos');
  if (sectionPedidos) {
    if (hasOrders) {
      sectionPedidos.style.setProperty('display', 'block', 'important');
    } else {
      sectionPedidos.style.setProperty('display', 'none', 'important');
    }
  }

  // Aviso na sacola de compras
  const cartCallout = document.getElementById('cartMyOrdersCallout');
  if (cartCallout) {
    if (hasOrders) {
      cartCallout.style.setProperty('display', 'flex', 'important');
    } else {
      cartCallout.style.setProperty('display', 'none', 'important');
    }
  }

  // Item no rodapé
  const footerItem = document.getElementById('footerTrackOrderItem');
  if (footerItem) {
    if (hasOrders) {
      footerItem.style.setProperty('display', 'block', 'important');
    } else {
      footerItem.style.setProperty('display', 'none', 'important');
    }
  }

  // Badges com o número de pedidos confirmados
  const badges = document.querySelectorAll('#myOrdersCountBadge, #clientOrdersBadge, .orders-badge-pill, .orders-badge');
  badges.forEach(b => {
    if (hasOrders) {
      b.textContent = confirmedList.length;
      b.style.display = 'flex';
    } else {
      b.style.display = 'none';
    }
  });

  const drawerOrdersText = document.getElementById('drawerOrdersText');
  if (drawerOrdersText) {
    drawerOrdersText.textContent = hasOrders 
      ? `${confirmedList.length} pedido(s) em andamento` 
      : 'Acompanhar etapas de pintura e envio';
  }
}

function updateClientOrdersBadge() {
  updateOrdersVisibility();
}

window.addEventListener('storage', (e) => {
  if (e.key === 'mih_artes_messages' || e.key === 'mih_artes_pix_key') {
    syncSiteChatLive();
  }
  if (e.key === 'mih_artes_orders' || e.key === 'mih_artes_client_confirmed_orders') {
    updateOrdersVisibility();
    const overlay = document.getElementById('trackOrderOverlay');
    if (overlay && overlay.classList.contains('open') && !currentSiteTrackingOrderId) {
      renderMyOrdersView();
    }
  }
});

// Polling de alta velocidade (300ms) para atualização instantânea sem precisar recarregar a página
setInterval(syncSiteChatLive, 300);

function renderMyOrdersView() {
  currentSiteTrackingOrderId = null;
  const resultBox = document.getElementById('trackOrderResult');
  if (!resultBox) return;

  const confirmedIds = getClientConfirmedOrders();
  let ordersList = [];
  try {
    const raw = localStorage.getItem('mih_artes_orders');
    if (raw) {
      const all = JSON.parse(raw);
      ordersList = all.filter(o => confirmedIds.includes(Number(o.id)) || confirmedIds.includes(String(o.id)));
    }
  } catch(e) {}

  if (!ordersList || ordersList.length === 0) {
    resultBox.innerHTML = `
      <div style="text-align: center; padding: 26px 16px; background: #FAF5F0; border-radius: 14px; border: 1px dashed #E2D3C4;">
        <div style="width: 52px; height: 52px; border-radius: 50%; background: #FDEEF0; color: #D96F7B; display: flex; align-items: center; justify-content: center; font-size: 1.5rem; margin: 0 auto 12px;">
          <i class="fa-solid fa-box-open"></i>
        </div>
        <h4 style="font-family: var(--font-serif); font-size: 1.15rem; color: #3B2726; margin: 0 0 6px;">Nenhum pedido confirmado no momento</h4>
        <p style="font-size: 0.85rem; color: #76806B; max-width: 380px; margin: 0 auto 16px;">
          Assim que você confirmar um pedido no site, ele aparecerá aqui com status de produção e chat direto com a Milena.
        </p>
        <button class="btn btn-primary btn-sm" onclick="closeTrackOrderModal(); filterCatalog('todas'); location.href='#obras';" style="border-radius: 20px; padding: 8px 18px;">
          <i class="fa-solid fa-palette"></i> Ver Obras Disponíveis
        </button>
      </div>
    `;
    return;
  }

  resultBox.innerHTML = `
    <div style="margin-bottom: 14px;">
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px;">
        <h4 style="font-size: 0.92rem; font-weight: 700; color: #3B2726; margin: 0; display: flex; align-items: center; gap: 6px;">
          <i class="fa-solid fa-clock-rotate-left" style="color: #D96F7B;"></i> Seus Pedidos Realizados (${ordersList.length})
        </h4>
        <span style="font-size: 0.72rem; color: #76806B;">Clique para abrir etapas e chat</span>
      </div>
      <div style="display: flex; flex-direction: column; gap: 10px; max-height: 380px; overflow-y: auto; padding-right: 4px;">
        ${ordersList.map(o => {
          let badgeColor = '#7C3AED';
          if (o.status === 'novo') badgeColor = '#4F46E5';
          else if (o.status === 'aguardando_orcamento' || o.status === 'em_producao') badgeColor = '#D97706';
          else if (o.status === 'aguardando_pix') badgeColor = '#7C3AED';
          else if (o.status === 'enviado') badgeColor = '#2563EB';
          else if (o.status === 'concluido') badgeColor = '#16A34A';

          const formattedTotal = typeof o.total === 'number' ? `R$ ${o.total.toFixed(2).replace('.', ',')}` : (o.total || 'Sob consulta');

          return `
            <div onclick="lookupClientOrder(${o.id})" style="background: #FFFFFF; border: 1px solid #EAE0D5; border-radius: 12px; padding: 14px; cursor: pointer; transition: all 0.2s ease; display: flex; flex-direction: column; gap: 8px; box-shadow: 0 2px 6px rgba(59,39,38,0.04);" onmouseover="this.style.borderColor='#D96F7B'; this.style.transform='translateY(-1px)';" onmouseout="this.style.borderColor='#EAE0D5'; this.style.transform='none';">
              <div style="display: flex; justify-content: space-between; align-items: center;">
                <span style="font-size: 0.82rem; font-weight: 700; color: #D96F7B;">PEDIDO #${o.id}</span>
                <span style="background: ${badgeColor}; color: #FFFFFF; font-size: 0.68rem; font-weight: 700; padding: 3px 9px; border-radius: 12px;">
                  ${o.statusLabel || o.status}
                </span>
              </div>
              <h5 style="font-family: var(--font-serif); font-size: 1.05rem; color: #3B2726; margin: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">
                ${o.title}
              </h5>
              <div style="display: flex; justify-content: space-between; align-items: center; font-size: 0.78rem; color: #76806B; border-top: 1px dashed #F0E6DC; padding-top: 6px; margin-top: 2px;">
                <span><i class="fa-regular fa-calendar"></i> ${o.date || 'Recente'}</span>
                <strong style="color: #3B2726; font-size: 0.85rem;">${formattedTotal}</strong>
              </div>
              <button class="btn btn-primary btn-sm" style="margin-top: 4px; padding: 6px 12px; font-size: 0.78rem; border-radius: 16px; display: flex; align-items: center; justify-content: center; gap: 6px;">
                <i class="fa-solid fa-comment-dots"></i> Acompanhar Produção & Chat
              </button>
            </div>
          `;
        }).join('')}
      </div>
    </div>
  `;
}

function openTrackOrderModal(forcedOrderId) {
  const overlay = document.getElementById('trackOrderOverlay');
  if (overlay) overlay.classList.add('open');
  document.body.style.overflow = 'hidden';

  if (forcedOrderId) {
    lookupClientOrder(forcedOrderId);
  } else {
    const confirmedIds = getClientConfirmedOrders();
    let ordersList = [];
    try {
      const raw = localStorage.getItem('mih_artes_orders');
      if (raw) {
        const all = JSON.parse(raw);
        ordersList = all.filter(o => confirmedIds.includes(Number(o.id)) || confirmedIds.includes(String(o.id)));
      }
    } catch(e) {}

    if (ordersList.length === 1) {
      lookupClientOrder(ordersList[0].id);
    } else {
      renderMyOrdersView();
    }
  }

  syncClientOrdersFromSupabase();
  setTimeout(() => {
    if (currentSiteTrackingOrderId) renderSiteChatMessages(currentSiteTrackingOrderId);
  }, 100);
}

function closeTrackOrderModal(e) {
  if (e && e.target && e.target.id !== 'trackOrderOverlay' && !e.target.classList.contains('order-close-btn')) return;
  const overlay = document.getElementById('trackOrderOverlay');
  if (overlay) overlay.classList.remove('open');
  document.body.style.overflow = '';
  currentSiteTrackingOrderId = null;
}

function lookupClientOrder(forcedOrderId) {
  const resultBox = document.getElementById('trackOrderResult');
  if (!resultBox) return;

  if (!forcedOrderId) {
    renderMyOrdersView();
    return;
  }

  const orderId = forcedOrderId;
  const confirmedIds = getClientConfirmedOrders();
  let ordersList = [];
  try {
    const raw = localStorage.getItem('mih_artes_orders');
    if (raw) {
      const all = JSON.parse(raw);
      ordersList = all.filter(o => confirmedIds.includes(Number(o.id)) || confirmedIds.includes(String(o.id)));
    }
  } catch(e) {}

  const foundReal = ordersList.find(o => String(o.id) === String(orderId));
  if (!foundReal) {
    renderMyOrdersView();
    return;
  }

  let step = 1;
  let badgeColor = '#4F46E5';
  if (foundReal.status === 'novo') { step = 1; badgeColor = '#4F46E5'; }
  else if (foundReal.status === 'aguardando_orcamento') { step = 2; badgeColor = '#D97706'; }
  else if (foundReal.status === 'aguardando_pix') { step = 2; badgeColor = '#7C3AED'; }
  else if (foundReal.status === 'em_producao') { step = 3; badgeColor = '#D97706'; }
  else if (foundReal.status === 'enviado') { step = 4; badgeColor = '#2563EB'; }
  else if (foundReal.status === 'concluido') { step = 5; badgeColor = '#16A34A'; }

  const formattedTotal = typeof foundReal.total === 'number' ? `R$ ${foundReal.total.toFixed(2).replace('.', ',')}` : (foundReal.total || 'A definir');

  const order = {
    id: foundReal.id,
    customer: foundReal.customer ? foundReal.customer.name : 'Cliente',
    artTitle: foundReal.title,
    dimensions: foundReal.dimensions || 'Dimensões sob encomenda',
    status: foundReal.statusLabel || foundReal.status,
    statusCode: foundReal.status,
    statusBadgeColor: badgeColor,
    step: step,
    trackingCode: foundReal.trackingCode || null,
    total: formattedTotal,
    notes: foundReal.notes || foundReal.description
  };

  currentSiteTrackingOrderId = order.id;
  const msgs = getStoredMessages(order.id);

  const navBarHTML = `
    <div style="display: flex; flex-wrap: wrap; justify-content: flex-start; align-items: center; gap: 8px; margin-bottom: 12px;">
      <button onclick="renderMyOrdersView()" class="btn btn-sm btn-secondary" style="font-size: 0.78rem; padding: 6px 12px; border-radius: 20px; display: inline-flex; align-items: center; gap: 6px; cursor: pointer; border: 1px solid #D9C8B8; background: #FFFFFF; color: #3B2726;">
        <i class="fa-solid fa-arrow-left"></i> Voltar para Meus Pedidos
      </button>
    </div>
  `;

  resultBox.innerHTML = `
    ${ordersList.length > 1 ? navBarHTML : ''}

    <div style="background: #FDF2E5; border-radius: 12px; padding: 14px; margin-bottom: 16px; border: 1px solid #EFE6DC;">
      <div style="display: flex; justify-content: space-between; align-items: flex-start; gap: 10px; flex-wrap: wrap; margin-bottom: 10px;">
        <div style="flex: 1; min-width: 180px;">
          <span style="font-size: 0.75rem; text-transform: uppercase; font-weight: 700; color: #8A7773; letter-spacing: 0.5px;">PEDIDO #${order.id}</span>
          <h4 style="font-family: var(--font-serif); font-size: 1.12rem; color: #3B2726; margin: 2px 0; line-height: 1.3;">${order.artTitle}</h4>
          <span style="font-size: 0.8rem; color: #64748B; display: block;">Cliente: <strong>${order.customer}</strong> • ${order.dimensions}</span>
        </div>
        <span style="background: ${order.statusBadgeColor}; color: #FFFFFF; font-size: 0.72rem; font-weight: 700; padding: 4px 11px; border-radius: 20px; white-space: nowrap; flex-shrink: 0;">
          ${order.status}
        </span>
      </div>

      <!-- Barra de Etapas de Produção -->
      <div style="margin: 14px 0 10px;">
        <div class="track-steps-labels" style="display: flex; justify-content: space-between; gap: 4px; font-size: 0.68rem; font-weight: 600; color: #8A7773; margin-bottom: 6px; text-align: center;">
          <span style="${order.step >= 1 ? 'color: #D96F7B; font-weight:700;' : ''}">1. Solicitado</span>
          <span style="${order.step >= 2 ? 'color: #D96F7B; font-weight:700;' : ''}">2. Orçamento</span>
          <span style="${order.step >= 3 ? 'color: #D96F7B; font-weight:700;' : ''}">3. Pintura</span>
          <span style="${order.step >= 4 ? 'color: #D96F7B; font-weight:700;' : ''}">4. Enviado</span>
          <span style="${order.step >= 5 ? 'color: #D96F7B; font-weight:700;' : ''}">5. Entregue</span>
        </div>
        <div style="width: 100%; height: 6px; background: #EFE6DC; border-radius: 4px; overflow: hidden;">
          <div style="width: ${(order.step / 5) * 100}%; height: 100%; background: #D96F7B; border-radius: 4px; transition: width 0.4s ease;"></div>
        </div>
      </div>

      ${order.trackingCode ? `
        <div style="background: #FFFFFF; padding: 10px 14px; border-radius: 8px; margin-top: 10px; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 6px; border: 1px solid #E2D3C4;">
          <div style="font-size: 0.8rem; color: #3B2726;">
            <i class="fa-solid fa-truck-fast" style="color: #2563EB; margin-right: 6px;"></i>
            Rastreio: <strong style="color: #2563EB;">${order.trackingCode}</strong>
          </div>
          <span style="font-size: 0.75rem; color: #16A34A; font-weight: 600;">Em Trânsito Seguro</span>
        </div>
      ` : ''}
    </div>

    <!-- CHAT INTERNO COM A ARTISTA MILENA -->
    <div style="border: 1px solid #E2D3C4; border-radius: 12px; overflow: hidden; background: #FFFFFF;">
      <div style="background: #3B2726; color: #FFFFFF; padding: 10px 14px; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 6px;">
        <div style="display: flex; align-items: center; gap: 8px; min-width: 0;">
          <div style="width: 9px; height: 9px; border-radius: 50%; background: #48BB78; box-shadow: 0 0 6px rgba(72, 187, 120, 0.6); flex-shrink: 0;"></div>
          <strong style="font-size: 0.84rem;">Milena Soares • Chat</strong>
        </div>
        <span style="font-size: 0.7rem; color: #E8DCCF; opacity: 0.9;">Canal Oficial do Ateliê</span>
      </div>

      <div id="siteChatMessages" style="padding: 12px; max-height: 240px; overflow-y: auto; display: flex; flex-direction: column; gap: 8px; background: #FCFAF7;">
        ${msgs.map(buildSiteChatMessageHTML).join('')}
      </div>

      <form onsubmit="sendClientChatMessage(event, ${order.id})" style="display: flex; gap: 8px; padding: 10px; border-top: 1px solid #EFE6DC; background: #FFFFFF; align-items: center;">
        <input type="text" id="siteChatInput" placeholder="Mensagem para a Milena..." autocomplete="off" required style="flex: 1; min-width: 0; width: 100%; padding: 9px 12px; border-radius: 20px; border: 1px solid #D9C8B8; font-size: 0.84rem; outline: none;">
        <button type="submit" id="siteChatSendBtn" class="btn btn-primary" style="flex-shrink: 0; border-radius: 20px; padding: 9px 14px; font-size: 0.82rem; display: flex; align-items: center; gap: 6px;">
          <i class="fa-solid fa-paper-plane"></i> <span>Enviar</span>
        </button>
      </form>
    </div>
  `;

  setTimeout(() => {
    const chatContainer = document.getElementById('siteChatMessages');
    if (chatContainer) chatContainer.scrollTop = chatContainer.scrollHeight;
  }, 50);
}

async function sendClientChatMessage(event, orderId) {
  event.preventDefault();
  const input = document.getElementById('siteChatInput');
  const sendBtn = document.getElementById('siteChatSendBtn');
  const text = input ? input.value.trim() : '';
  if (!text) return;

  const now = new Date();
  const timeStr = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

  if (sendBtn) sendBtn.disabled = true;
  input.value = '';

  const msgs = getStoredMessages(orderId);
  msgs.push({
    sender: 'cliente',
    text: text,
    time: timeStr,
    timestamp: Date.now()
  });

  saveStoredMessages(orderId, msgs);
  broadcastChatUpdate(orderId);
  renderSiteChatMessages(orderId);

  const token = getClientTokenForOrder(orderId);
  if (window.MihSupabaseSite && token) {
    try {
      await window.MihSupabaseSite.sendOrderMessage(orderId, token, text, timeStr);
    } catch (err) {
      console.warn('Erro ao enviar mensagem ao Supabase:', err);
    }
  }

  if (sendBtn) sendBtn.disabled = false;
  showToast('Mensagem enviada com sucesso! 🌸');
}
