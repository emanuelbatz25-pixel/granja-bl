/**
 * Granja B&L — Catálogo Interactivo, Armador Semanal, Steppers en Vivo y Motion 60 FPS GPU
 * Personalización rápida: reemplazá CONFIG.whatsappNumber por el número real de la granja
 * en formato internacional sin signos + ni guiones (ejemplo: '5491112345678').
 */
(() => {
  'use strict';

  const CONFIG = {
    businessName: 'Granja B&L',
    whatsappNumber: '5491100000000',
    freeShippingThreshold: 30000,
    storageKey: 'granja_bl_cart_v1',
    prefsKey: 'granja_bl_prefs_v1'
  };

  const FREEZER_PREP_LABEL = 'Separado en bolsas de 1 kg (freezer)';

  const PROMOS = [
    {
      id: 'promo-patamuslo-3kg',
      name: 'Promo Pata y Muslo x 3 kg',
      unit: 'Pack 3 kg',
      price: 12900,
      badge: 'Te queda a $4.300/kg',
      img: 'img/pata-muslo.jpg',
      desc: '3 kg de pata y muslo fresco del día (ahorrás $900 vs. kilo suelto). Te lo separamos en bolsas si lo pedís para freezer.'
    },
    {
      id: 'promo-semana',
      name: 'Pack Semana Familiar',
      unit: '4 kg + 15 huevos',
      price: 34900,
      oldPrice: 42500,
      badge: 'Más elegido · Envío gratis',
      featured: true,
      img: 'img/promo-semana.jpg',
      desc: '2 kg de suprema limpia + 2 kg de milanesas caseras + 1/2 maple de huevos. Ahorrás $7.600 y ya incluye envío sin cargo.'
    },
    {
      id: 'promo-milas-3kg',
      name: 'Promo Milanesas Caseras x 3 kg',
      unit: 'Pack 3 kg',
      price: 21900,
      badge: 'Te queda a $7.300/kg',
      img: 'img/promo-milas.jpg',
      desc: '3 kg de milanesas de pollo hechas cada mañana (ahorrás $1.800 vs. kilo suelto). Listas para cocinar o freezar.'
    }
  ];

  const CAT_LABELS = {
    fresco: 'Pollo fresco',
    elaborados: 'Elaborado casero',
    huevos: 'Granja y campo'
  };

  const PRODUCTS = [
    { id: 'pollo-entero', cat: 'fresco', img: 'img/pollo-entero.jpg', name: 'Pollo Entero de Granja', unit: 'Por kg', price: 3900, desc: 'Fresco de granja. Pedilo entero o troceado en 8 presas.' },
    { id: 'pata-muslo', cat: 'fresco', img: 'img/pata-muslo.jpg', name: 'Pata y Muslo Fresco', unit: 'Por kg', price: 4600, desc: 'Ideal para horno, parrilla o guisos. Aclará si lo querés sin piel.' },
    { id: 'suprema', cat: 'fresco', img: 'img/suprema.jpg', name: 'Suprema / Pechuga Limpia', unit: 'Por kg', price: 9800, desc: 'Sin hueso ni grasa, lista para plancha, wok o bifecitos.' },
    { id: 'alitas', cat: 'fresco', img: 'img/alitas.jpg', name: 'Alitas de Pollo', unit: 'Por kg', price: 3600, desc: 'Ideales para hacer crocantes al horno, a la parrilla o con barbacoa.' },
    { id: 'mila-pollo', cat: 'elaborados', img: 'img/mila-pollo.jpg', name: 'Milanesas de Pollo Caseras', unit: 'Por kg', price: 7900, desc: 'Rebozadas a mano cada mañana con ajo, perejil y pan rallado.' },
    { id: 'mila-suprema', cat: 'elaborados', img: 'img/mila-suprema.jpg', name: 'Milanesas de Suprema', unit: 'Por kg', price: 10500, desc: '100% pechuga limpia, parejas y tiernas para horno o sartén.' },
    { id: 'arrollado', cat: 'elaborados', img: 'img/arrollado.jpg', name: 'Arrollado de Pollo Relleno', unit: 'Por kg', price: 11200, desc: 'Relleno con jamón, queso, morrón y huevo. Listo para llevar al horno.' },
    { id: 'patitas', cat: 'elaborados', img: 'img/patitas.jpg', name: 'Patitas / Medallones de Pollo', unit: 'Por kg', price: 7400, desc: 'Crocantes por fuera y tiernos por dentro. Resuelven la cena en minutos.' },
    { id: 'maple-30', cat: 'huevos', img: 'img/maple-30.jpg', name: 'Maple de Huevos Frescos (30 u.)', unit: '30 unidades', price: 6500, desc: 'Huevos grandes de campo, revisados uno por uno.' },
    { id: 'huevos-12', cat: 'huevos', img: 'img/huevos-12.jpg', name: 'Docena de Huevos de Campo', unit: '12 unidades', price: 2900, desc: '12 unidades frescas para completar la compra de la semana.' },
    { id: 'hamburguesas', cat: 'elaborados', img: 'img/hamburguesas.jpg', name: 'Hamburguesas de Pollo Caseras', unit: 'Pack x 6 u.', price: 5400, desc: 'Condimento suave, listas para plancha o sartén.' },
    { id: 'pan-rallado', cat: 'huevos', img: 'img/pan-rallado.jpg', name: 'Pan Rallado / Rebozador', unit: 'Bolsa 1 kg', price: 2400, desc: 'El mismo rebozador crocante que usamos en nuestras milanesas.' }
  ];

  const ALL_ITEMS = [...PROMOS, ...PRODUCTS];

  /**
   * MATRIZ REAL 3x3 DEL ARMADOR DE COMPRA SEMANAL
   */
  const ARMADOR_PLANS = {
    '2': {
      label: '2 personas',
      equilibrado: {
        title: 'Semana Equilibrada',
        weightLabel: '3 kg + 12 huevos',
        mealsLabel: '~6 comidas',
        kg: 3,
        items: [
          { id: 'suprema', qty: 1 },
          { id: 'mila-pollo', qty: 1 },
          { id: 'pata-muslo', qty: 1 },
          { id: 'huevos-12', qty: 1 }
        ]
      },
      milanesas: {
        title: 'Semana Full Milanesas',
        weightLabel: '3 kg + 12 huevos',
        mealsLabel: '~7 comidas',
        kg: 3,
        items: [
          { id: 'mila-pollo', qty: 2 },
          { id: 'mila-suprema', qty: 1 },
          { id: 'huevos-12', qty: 1 }
        ]
      },
      ahorro: {
        title: 'Semana Ahorro Máximo',
        weightLabel: '4 kg + 12 huevos',
        mealsLabel: '~8 comidas',
        kg: 4,
        items: [
          { id: 'promo-patamuslo-3kg', qty: 1 },
          { id: 'pollo-entero', qty: 1 },
          { id: 'huevos-12', qty: 1 }
        ]
      }
    },
    '4': {
      label: '4 personas',
      equilibrado: {
        title: 'Semana Equilibrada',
        weightLabel: '5 kg + 15 huevos',
        mealsLabel: '~10 comidas',
        kg: 5,
        items: [
          { id: 'promo-semana', qty: 1 },
          { id: 'pata-muslo', qty: 1 }
        ]
      },
      milanesas: {
        title: 'Semana Full Milanesas',
        weightLabel: '5 kg + 12 huevos',
        mealsLabel: '~11 comidas',
        kg: 5,
        items: [
          { id: 'promo-milas-3kg', qty: 1 },
          { id: 'mila-suprema', qty: 1 },
          { id: 'patitas', qty: 1 },
          { id: 'huevos-12', qty: 1 }
        ]
      },
      ahorro: {
        title: 'Semana Ahorro Máximo',
        weightLabel: '6 kg + 30 huevos',
        mealsLabel: '~12 comidas',
        kg: 6,
        items: [
          { id: 'promo-patamuslo-3kg', qty: 1 },
          { id: 'pollo-entero', qty: 2 },
          { id: 'mila-pollo', qty: 1 },
          { id: 'maple-30', qty: 1 }
        ]
      }
    },
    '6': {
      label: '6+ / Freezer',
      equilibrado: {
        title: 'Stock Familiar Equilibrado',
        weightLabel: '7 kg + 45 huevos',
        mealsLabel: '~15 comidas',
        kg: 7,
        items: [
          { id: 'promo-semana', qty: 1 },
          { id: 'promo-patamuslo-3kg', qty: 1 },
          { id: 'maple-30', qty: 1 }
        ]
      },
      milanesas: {
        title: 'Stock Full Milanesas',
        weightLabel: '7,6 kg + 30 huevos',
        mealsLabel: '~16 comidas',
        kg: 7.6,
        items: [
          { id: 'promo-milas-3kg', qty: 2 },
          { id: 'patitas', qty: 1 },
          { id: 'hamburguesas', qty: 1 },
          { id: 'maple-30', qty: 1 }
        ]
      },
      ahorro: {
        title: 'Stock Ahorro Máximo',
        weightLabel: '9 kg + 30 huevos',
        mealsLabel: '~18 comidas',
        kg: 9,
        items: [
          { id: 'promo-patamuslo-3kg', qty: 2 },
          { id: 'pollo-entero', qty: 2 },
          { id: 'mila-pollo', qty: 1 },
          { id: 'maple-30', qty: 1 }
        ]
      }
    }
  };

  /**
   * ESTADO
   */
  const prefersReducedMotion = () =>
    document.documentElement.dataset.motion === 'reduced';
  let lastArmadorTotal = 0;

  let currentCat = 'todos';
  let armadorState = { size: '4', profile: 'equilibrado', freezer: true };
  let cart = loadCart();
  let prefs = loadPrefs();
  const selectedPreps = new Set(prefs.preps || []);
  let lastDialogTrigger = null;

  function loadCart() {
    try {
      const saved = JSON.parse(localStorage.getItem(CONFIG.storageKey) || '[]');
      if (!Array.isArray(saved)) return [];
      return saved.filter((i) => i && typeof i.id === 'string' && typeof i.qty === 'number' && i.qty > 0);
    } catch {
      return [];
    }
  }

  function saveCart() {
    try { localStorage.setItem(CONFIG.storageKey, JSON.stringify(cart)); } catch { /* ignore */ }
  }

  function loadPrefs() {
    const defaults = {
      delivery: 'retiro',
      deliveryDetail: '',
      payment: 'Efectivo',
      preps: []
    };
    try {
      const saved = JSON.parse(localStorage.getItem(CONFIG.prefsKey) || '{}');
      return {
        ...defaults,
        delivery: saved.delivery === 'envio' ? 'envio' : 'retiro',
        deliveryDetail: typeof saved.deliveryDetail === 'string' ? saved.deliveryDetail : '',
        payment: ['Efectivo', 'Cuenta DNI', 'Mercado Pago', 'Débito', 'Transferencia'].includes(saved.payment)
          ? saved.payment
          : 'Efectivo',
        preps: Array.isArray(saved.preps) ? saved.preps : []
      };
    } catch {
      return defaults;
    }
  }

  function savePrefs() {
    try {
      localStorage.setItem(CONFIG.prefsKey, JSON.stringify({
        ...prefs,
        preps: [...selectedPreps]
      }));
    } catch { /* ignore */ }
  }

  const formatARS = (n) => `$${Math.round(Number(n)).toLocaleString('es-AR')}`;
  const getItemById = (id) => ALL_ITEMS.find((item) => item.id === id);
  const getItemQty = (id) => {
    const found = cart.find((c) => c.id === id);
    return found ? found.qty : 0;
  };
  const hasRealWhatsApp = () =>
    CONFIG.whatsappNumber && CONFIG.whatsappNumber !== '5491100000000' && /^\d{10,15}$/.test(CONFIG.whatsappNumber);

  // =========================================================================
  // 1. Live Farm Status (Argentina Time)
  // =========================================================================
  const statusEl = document.getElementById('live-farm-status');
  const statusPill = document.getElementById('live-farm-pill');
  if (statusEl) {
    try {
      const now = new Date(new Date().toLocaleString('en-US', { timeZone: 'America/Argentina/Buenos_Aires' }));
      const d = now.getDay();
      const mins = now.getHours() * 60 + now.getMinutes();
      const openSun = d === 0 && mins >= 540 && mins <= 810;
      const openWeek = d >= 1 && d <= 6 && ((mins >= 510 && mins <= 810) || (mins >= 990 && mins <= 1230));
      if (openSun || openWeek) {
        statusEl.textContent = 'Abierto ahora · Pollo fresco del día en Lomas';
        statusPill?.classList.remove('is-closed');
      } else {
        statusEl.textContent = 'Pollería y granja en Lomas de Zamora · Ingreso diario';
        statusPill?.classList.add('is-closed');
      }
    } catch { /* fallback */ }
  }

  // =========================================================================
  // 2. Helper: Action Slot (Add Button <-> Live 44x44 Stepper)
  // =========================================================================
  function buildActionControlHTML(item, variant = 'primary') {
    const qty = getItemQty(item.id);
    if (qty > 0) {
      const decIcon = qty === 1 ? '#icon-trash' : '#icon-minus';
      const decLabel = qty === 1 ? `Quitar ${item.name}` : `Restar 1 de ${item.name}`;
      return `
        <div class="card-stepper" role="group" aria-label="Cantidad de ${item.name}">
          <button type="button" class="stepper-btn" data-qty-delta="-1" data-id="${item.id}" aria-label="${decLabel}">
            <svg width="16" height="16" aria-hidden="true"><use href="${decIcon}"></use></svg>
          </button>
          <span class="stepper-val" aria-live="polite">${qty}</span>
          <button type="button" class="stepper-btn stepper-btn--plus" data-qty-delta="1" data-id="${item.id}" aria-label="Sumar 1 de ${item.name}">
            <svg width="16" height="16" aria-hidden="true"><use href="#icon-plus"></use></svg>
          </button>
        </div>
      `;
    }
    const btnClass = variant === 'whatsapp' ? 'btn-whatsapp' : variant === 'charcoal' ? 'btn-charcoal' : 'btn-primary';
    const label = variant === 'whatsapp' ? 'Sumar pack' : 'Sumar';
    return `
      <button type="button" class="btn ${btnClass} btn-sm" data-add-id="${item.id}">
        <svg width="15" height="15" aria-hidden="true"><use href="#icon-plus"></use></svg>
        <span>${label}</span>
      </button>
    `;
  }

  function syncAllCardSteppers() {
    document.querySelectorAll('[data-action-slot]').forEach((slot) => {
      const id = slot.getAttribute('data-action-slot');
      const variant = slot.getAttribute('data-btn-variant') || 'primary';
      const item = getItemById(id);
      if (!item) return;
      slot.innerHTML = buildActionControlHTML(item, variant);
    });

    document.querySelectorAll('[data-sync-card]').forEach((card) => {
      const id = card.getAttribute('data-sync-card');
      card.classList.toggle('is-in-cart', getItemQty(id) > 0);
    });
  }

  // =========================================================================
  // 3. Render Armador Semanal, Promos & Catálogo
  // =========================================================================
  const promosGrid = document.getElementById('promos-grid');
  const catalogGrid = document.getElementById('catalog-grid');

  function updateShippingMeter({ meterEl, textEl, pctEl, wrapEl, fillEl, total, mode }) {
    if (!meterEl || !textEl || !fillEl) return;
    const threshold = CONFIG.freeShippingThreshold;
    const ratio = Math.min(1, total / threshold);
    const pct = Math.round(ratio * 100);
    const remaining = Math.max(0, threshold - total);
    const unlocked = total >= threshold;

    const wasDone = meterEl.classList.contains('is-done');
    meterEl.classList.toggle('is-done', unlocked);
    if (unlocked && !wasDone && !prefersReducedMotion()) {
      meterEl.classList.remove('is-just-unlocked');
      void meterEl.offsetWidth;
      meterEl.classList.add('is-just-unlocked');
    }
    fillEl.style.transform = `scaleX(${ratio.toFixed(4)})`;
    if (pctEl) pctEl.textContent = `${pct}%`;
    if (wrapEl) wrapEl.setAttribute('aria-valuenow', String(Math.min(total, threshold)));

    if (unlocked) {
      textEl.textContent = 'Envío gratis desbloqueado en Lomas, Banfield y Temperley';
    } else if (mode === 'retiro') {
      textEl.textContent = `Retiro sin cargo · Con ${formatARS(remaining)} más también tenés envío gratis`;
    } else {
      textEl.textContent = `Te faltan ${formatARS(remaining)} para envío gratis en Lomas, Banfield y Temperley`;
    }
  }

  function renderArmador() {
    const sizeData = ARMADOR_PLANS[armadorState.size] || ARMADOR_PLANS['4'];
    const plan = sizeData[armadorState.profile] || sizeData.equilibrado;

    const kickerEl = document.getElementById('armador-ticket-kicker');
    const titleEl = document.getElementById('armador-ticket-title');
    const weightEl = document.getElementById('armador-weight-chip');
    const mealsEl = document.getElementById('armador-meals-chip');
    const itemsEl = document.getElementById('armador-items-list');
    const avgEl = document.getElementById('armador-avg-price');
    const totalEl = document.getElementById('armador-total-price');

    let total = 0;
    const rows = plan.items
      .map((entry) => {
        const prod = getItemById(entry.id);
        if (!prod) return '';
        const lineTotal = prod.price * entry.qty;
        total += lineTotal;
        return `
          <li class="ticket-item">
            <img src="${prod.img}" alt="" width="44" height="44" loading="lazy" decoding="async">
            <div>
              <strong>${entry.qty}x ${prod.name}</strong>
              <span>${prod.unit} · ${formatARS(prod.price)} c/u</span>
            </div>
            <span class="ticket-item-price">${formatARS(lineTotal)}</span>
          </li>
        `;
      })
      .join('');

    if (kickerEl) kickerEl.textContent = `Compra sugerida · ${sizeData.label}`;
    if (titleEl) titleEl.textContent = plan.title;
    if (weightEl) weightEl.textContent = plan.weightLabel;
    if (mealsEl) mealsEl.textContent = plan.mealsLabel;
    if (itemsEl) {
      itemsEl.innerHTML = rows;
      if (!prefersReducedMotion()) {
        itemsEl.querySelectorAll('.ticket-item').forEach((li, idx) => {
          li.style.animationDelay = `${idx * 45}ms`;
          li.classList.add('is-entering');
        });
      }
    }
    if (avgEl) avgEl.textContent = `${formatARS(total / plan.kg)}/kg aprox.`;
    if (totalEl) {
      if (!prefersReducedMotion() && lastArmadorTotal > 0 && lastArmadorTotal !== total) {
        const startVal = lastArmadorTotal;
        const diff = total - startVal;
        const startTs = performance.now();
        const dur = 280;
        const stepCount = (now) => {
          const p = Math.min(1, (now - startTs) / dur);
          const eased = 1 - Math.pow(1 - p, 3);
          totalEl.textContent = formatARS(startVal + diff * eased);
          if (p < 1) requestAnimationFrame(stepCount);
        };
        requestAnimationFrame(stepCount);
      } else {
        totalEl.textContent = formatARS(total);
      }
      lastArmadorTotal = total;
      if (!prefersReducedMotion()) {
        totalEl.classList.remove('is-popping');
        void totalEl.offsetWidth;
        totalEl.classList.add('is-popping');
      }
    }

    updateShippingMeter({
      meterEl: document.getElementById('armador-ship-meter'),
      textEl: document.getElementById('armador-ship-text'),
      pctEl: document.getElementById('armador-ship-pct'),
      wrapEl: document.getElementById('armador-ship-bar-wrap'),
      fillEl: document.getElementById('armador-ship-fill'),
      total,
      mode: 'envio'
    });
  }

  function initArmador() {
    document.querySelectorAll('.armador-size-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        armadorState.size = btn.dataset.size || '4';
        document.querySelectorAll('.armador-size-btn').forEach((b) => {
          b.setAttribute('aria-checked', String(b === btn));
        });
        renderArmador();
      });
    });

    document.querySelectorAll('.armador-profile-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        armadorState.profile = btn.dataset.profile || 'equilibrado';
        document.querySelectorAll('.armador-profile-btn').forEach((b) => {
          b.setAttribute('aria-checked', String(b === btn));
        });
        renderArmador();
      });
    });

    const freezerBtn = document.getElementById('armador-freezer-toggle');
    if (freezerBtn) {
      freezerBtn.addEventListener('click', () => {
        armadorState.freezer = !armadorState.freezer;
        freezerBtn.setAttribute('aria-pressed', String(armadorState.freezer));
      });
    }

    const addPackBtn = document.getElementById('armador-add-btn');
    if (addPackBtn) {
      addPackBtn.addEventListener('click', () => {
        const sizeData = ARMADOR_PLANS[armadorState.size] || ARMADOR_PLANS['4'];
        const plan = sizeData[armadorState.profile] || sizeData.equilibrado;
        plan.items.forEach((entry) => addItem(entry.id, entry.qty, true));

        if (armadorState.freezer) {
          selectedPreps.add(FREEZER_PREP_LABEL);
          syncPrepChips();
          savePrefs();
        }

        saveCart();
        syncCartUI(true);
        showToast(`Sumaste ${plan.title} (${plan.weightLabel}) al pedido`);
      });
    }

    renderArmador();
  }

  function renderPromos() {
    if (!promosGrid) return;
    promosGrid.innerHTML = PROMOS.map((p) => `
      <article class="promo-tile spotlight-card ${p.featured ? 'promo-tile--star' : ''} ${getItemQty(p.id) > 0 ? 'is-in-cart' : ''}" data-sync-card="${p.id}">
        <div class="card-photo">
          <img src="${p.img}" alt="${p.name}" width="640" height="400" loading="lazy" decoding="async">
          <div class="card-photo-overlay">
            <span class="tile-badge">
              ${p.featured ? '<svg width="12" height="12" aria-hidden="true"><use href="#icon-star"></use></svg>' : ''}
              <span>${p.badge}</span>
            </span>
            <span class="tile-unit">${p.unit}</span>
          </div>
        </div>
        <div class="card-body">
          <h3>${p.name}</h3>
          <p>${p.desc}</p>
          <div class="tile-foot">
            <div>
              ${p.oldPrice ? `<span class="tile-price-old">${formatARS(p.oldPrice)}</span>` : ''}
              <strong class="tile-price">${formatARS(p.price)}</strong>
            </div>
            <div class="card-action-slot" data-action-slot="${p.id}" data-btn-variant="charcoal">
              ${buildActionControlHTML(p, 'charcoal')}
            </div>
          </div>
        </div>
      </article>
    `).join('');
  }

  function renderCatalog(animate = false) {
    if (!catalogGrid) return;
    const list = currentCat === 'todos' ? PRODUCTS : PRODUCTS.filter((p) => p.cat === currentCat);
    catalogGrid.innerHTML = list.map((p) => `
      <article class="product-card spotlight-card ${getItemQty(p.id) > 0 ? 'is-in-cart' : ''}" data-sync-card="${p.id}">
        <div class="card-photo">
          <img src="${p.img}" alt="${p.name}" width="640" height="400" loading="lazy" decoding="async">
          <div class="card-photo-overlay">
            <span class="prod-cat-tag">${CAT_LABELS[p.cat] || 'Granja'}</span>
            <span class="prod-unit">${p.unit}</span>
          </div>
        </div>
        <div class="card-body">
          <h3>${p.name}</h3>
          <p>${p.desc}</p>
          <div class="prod-foot">
            <strong class="prod-price">${formatARS(p.price)}</strong>
            <div class="card-action-slot" data-action-slot="${p.id}" data-btn-variant="primary">
              ${buildActionControlHTML(p, 'primary')}
            </div>
          </div>
        </div>
      </article>
    `).join('');

    if (animate && !prefersReducedMotion() && typeof window.gsap !== 'undefined') {
      window.gsap.fromTo(
        '#catalog-grid .product-card',
        { y: 14, opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.04, duration: 0.36, ease: 'power2.out', clearProps: 'transform', overwrite: true }
      );
      setTimeout(() => window.ScrollTrigger && window.ScrollTrigger.refresh(), 120);
    }
  }

  document.querySelectorAll('.cat-tab[data-cat]').forEach((tab) => {
    tab.addEventListener('click', () => {
      currentCat = tab.dataset.cat;
      document.querySelectorAll('.cat-tab').forEach((t) => {
        t.setAttribute('aria-selected', String(t === tab));
      });
      renderCatalog(true);
    });
  });

  // =========================================================================
  // 4. Cart State, Cross-Sell, Free Shipping Bar & WhatsApp Builder
  // =========================================================================
  const headerCount = document.getElementById('header-cart-count');
  const barEl = document.getElementById('floating-cart-bar');
  const barCount = document.getElementById('bar-cart-count');
  const barShipSub = document.getElementById('bar-ship-sub');
  const barTotal = document.getElementById('bar-cart-total');
  const dialog = document.getElementById('cart-dialog');
  const cartShipBar = document.getElementById('cart-ship-bar');
  const cartEmpty = document.getElementById('cart-empty');
  const cartList = document.getElementById('cart-list');
  const cartCrossSell = document.getElementById('cart-cross-sell');
  const cartOptions = document.getElementById('cart-options');
  const cartFoot = document.getElementById('cart-foot');
  const cartTotalEl = document.getElementById('cart-total');
  const toastRegion = document.getElementById('toast-region');
  const deliveryDetailLabel = document.getElementById('delivery-detail-label');
  const deliveryDetailInput = document.getElementById('order-delivery-detail');
  const notesInput = document.getElementById('order-notes');
  const waFallbackPanel = document.getElementById('wa-fallback-panel');
  const waFallbackOpen = document.getElementById('wa-fallback-open');

  let toastTimer = null;
  let toastExitTimer = null;
  function showToast(text) {
    if (!toastRegion) return;
    toastRegion.innerHTML = '';
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = text;
    toastRegion.append(el);
    clearTimeout(toastTimer);
    clearTimeout(toastExitTimer);
    toastTimer = setTimeout(() => {
      el.classList.add('is-leaving');
      toastExitTimer = setTimeout(() => el.remove(), 240);
    }, 2500);
  }

  function popBadge(el) {
    if (!el || el.hidden) return;
    el.classList.remove('is-popping');
    void el.offsetWidth;
    el.classList.add('is-popping');
  }

  function syncPrepChips() {
    document.querySelectorAll('.prep-chip').forEach((chip) => {
      const active = selectedPreps.has(chip.dataset.prep);
      chip.setAttribute('aria-pressed', String(active));
    });
  }

  function syncCheckoutControls() {
    const isEnvio = prefs.delivery === 'envio';

    document.querySelectorAll('.deliv-opt').forEach((btn) => {
      btn.setAttribute('aria-checked', String(btn.dataset.delivery === prefs.delivery));
    });

    if (deliveryDetailLabel && deliveryDetailInput) {
      if (isEnvio) {
        deliveryDetailLabel.textContent = 'Dirección y barrio (Lomas, Banfield o Temperley)';
        deliveryDetailInput.placeholder = 'Ej: Meeks 450, Temperley (timbre B)';
        deliveryDetailInput.setAttribute('autocomplete', 'street-address');
      } else {
        deliveryDetailLabel.textContent = '¿A qué hora pasás? (opcional)';
        deliveryDetailInput.placeholder = 'Ej: Hoy 18:30 hs';
        deliveryDetailInput.removeAttribute('autocomplete');
      }
    }

    document.querySelectorAll('.pay-chip').forEach((btn) => {
      btn.setAttribute('aria-checked', String(btn.dataset.payment === prefs.payment));
    });

    syncPrepChips();
  }

  function renderCartCrossSell(totalPrice) {
    if (!cartCrossSell) return;
    if (cart.length === 0) {
      cartCrossSell.hidden = true;
      cartCrossSell.innerHTML = '';
      return;
    }

    const remaining = CONFIG.freeShippingThreshold - totalPrice;
    const candidates = remaining > 3000 && remaining <= 7000
      ? ['maple-30', 'huevos-12', 'pan-rallado']
      : ['huevos-12', 'pan-rallado', 'maple-30'];

    const suggestions = candidates
      .filter((id) => getItemQty(id) === 0)
      .slice(0, 2)
      .map(getItemById)
      .filter(Boolean);

    if (suggestions.length === 0) {
      cartCrossSell.hidden = true;
      cartCrossSell.innerHTML = '';
      return;
    }

    cartCrossSell.hidden = false;
    cartCrossSell.innerHTML = `
      <span class="cross-sell-head">¿Sumás algo más antes de enviar?</span>
      <div class="cross-sell-list">
        ${suggestions.map((prod) => `
          <div class="cross-sell-row">
            <div>
              <strong>${prod.name}</strong>
              <span>${formatARS(prod.price)} · ${prod.unit}</span>
            </div>
            <button type="button" class="btn btn-outline-dark btn-sm" data-add-id="${prod.id}">+ Sumar</button>
          </div>
        `).join('')}
      </div>
    `;
  }

  function syncCartUI(pop = false) {
    const totalQty = cart.reduce((acc, i) => acc + i.qty, 0);
    const totalPrice = cart.reduce((acc, i) => acc + i.price * i.qty, 0);
    const hasItems = totalQty > 0;

    if (headerCount) {
      headerCount.hidden = !hasItems;
      headerCount.textContent = String(totalQty);
      if (pop) popBadge(headerCount);
    }

    if (barEl) {
      barEl.classList.toggle('is-visible', hasItems);
      barEl.setAttribute('aria-hidden', String(!hasItems));
      barEl.inert = !hasItems;
    }
    if (barCount) {
      barCount.textContent = String(totalQty);
      if (pop) popBadge(barCount);
    }
    if (barTotal) barTotal.textContent = formatARS(totalPrice);
    if (barShipSub) {
      const rem = CONFIG.freeShippingThreshold - totalPrice;
      barShipSub.textContent = rem <= 0
        ? 'Envío gratis desbloqueado'
        : `Faltan ${formatARS(rem)} para envío gratis`;
    }

    if (cartTotalEl) cartTotalEl.textContent = formatARS(totalPrice);
    if (cartShipBar) cartShipBar.hidden = !hasItems;
    if (cartEmpty) cartEmpty.hidden = hasItems;
    if (cartList) cartList.hidden = !hasItems;
    if (cartOptions) cartOptions.hidden = !hasItems;
    if (cartFoot) cartFoot.hidden = !hasItems;

    if (hasItems) {
      updateShippingMeter({
        meterEl: cartShipBar,
        textEl: document.getElementById('cart-ship-text'),
        pctEl: document.getElementById('cart-ship-pct'),
        wrapEl: document.getElementById('cart-ship-bar-wrap'),
        fillEl: document.getElementById('cart-ship-fill'),
        total: totalPrice,
        mode: prefs.delivery
      });
    }

    renderCartCrossSell(totalPrice);
    syncCheckoutControls();
    syncAllCardSteppers();

    if (cartList && hasItems) {
      cartList.innerHTML = cart.map((item) => {
        const decIcon = item.qty === 1 ? '#icon-trash' : '#icon-minus';
        return `
          <li class="cart-item">
            <div>
              <strong>${item.name}</strong>
              <span>${formatARS(item.price)} c/u (${item.unit}) · Subtotal ${formatARS(item.price * item.qty)}</span>
            </div>
            <div class="qty-controls">
              <button type="button" class="qty-btn" data-qty-delta="-1" data-id="${item.id}" aria-label="Quitar uno de ${item.name}">
                <svg width="16" height="16" aria-hidden="true"><use href="${decIcon}"></use></svg>
              </button>
              <strong>${item.qty}</strong>
              <button type="button" class="qty-btn" data-qty-delta="1" data-id="${item.id}" aria-label="Sumar uno de ${item.name}">
                <svg width="16" height="16" aria-hidden="true"><use href="#icon-plus"></use></svg>
              </button>
            </div>
          </li>
        `;
      }).join('');
    }
  }

  function addItem(id, qtyToAdd = 1, silent = false) {
    const prod = getItemById(id);
    if (!prod) return;
    const existing = cart.find((c) => c.id === id);
    if (existing) existing.qty += qtyToAdd;
    else cart.push({ id: prod.id, name: prod.name, unit: prod.unit, price: prod.price, qty: qtyToAdd });
    if (waFallbackPanel) waFallbackPanel.hidden = true;
    if (!silent) {
      saveCart();
      syncCartUI(true);
      if (!prefersReducedMotion()) {
        document.querySelectorAll(`[data-sync-card="${id}"]`).forEach((card) => {
          card.classList.remove('is-just-added');
          void card.offsetWidth;
          card.classList.add('is-just-added');
        });
      }
      showToast(`Sumaste ${prod.name}`);
    }
  }

  document.addEventListener('click', (e) => {
    const addBtn = e.target.closest('[data-add-id]');
    if (addBtn) {
      addItem(addBtn.getAttribute('data-add-id'), 1, false);
      return;
    }

    const qtyBtn = e.target.closest('[data-qty-delta]');
    if (qtyBtn) {
      const id = qtyBtn.getAttribute('data-id');
      const delta = Number(qtyBtn.getAttribute('data-qty-delta'));
      const item = cart.find((c) => c.id === id);
      if (item) {
        item.qty += delta;
        if (item.qty <= 0) cart = cart.filter((c) => c.id !== id);
        if (waFallbackPanel) waFallbackPanel.hidden = true;
        saveCart();
        syncCartUI(true);
      }
    }
  });

  document.querySelectorAll('.deliv-opt').forEach((btn) => {
    btn.addEventListener('click', () => {
      prefs.delivery = btn.dataset.delivery === 'envio' ? 'envio' : 'retiro';
      savePrefs();
      syncCartUI(false);
    });
  });

  document.querySelectorAll('.pay-chip').forEach((btn) => {
    btn.addEventListener('click', () => {
      prefs.payment = btn.dataset.payment || 'Efectivo';
      savePrefs();
      syncCheckoutControls();
    });
  });

  document.querySelectorAll('.prep-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      const val = chip.dataset.prep;
      if (selectedPreps.has(val)) selectedPreps.delete(val);
      else selectedPreps.add(val);
      savePrefs();
      syncPrepChips();
    });
  });

  if (deliveryDetailInput) {
    deliveryDetailInput.value = prefs.deliveryDetail;
    deliveryDetailInput.addEventListener('input', () => {
      prefs.deliveryDetail = deliveryDetailInput.value;
      savePrefs();
    });
  }

  function buildOrderMessage() {
    const totalPrice = cart.reduce((a, i) => a + i.price * i.qty, 0);
    const isEnvio = prefs.delivery === 'envio';
    const detail = (deliveryDetailInput?.value || '').trim();
    const notes = (notesInput?.value || '').trim();

    const lines = [
      `Hola ${CONFIG.businessName}, quiero hacer este pedido:`,
      '',
      ...cart.map((i) => `• ${i.qty}x ${i.name} (${formatARS(i.price * i.qty)})`),
      ''
    ];

    if (isEnvio) {
      const shipStatus = totalPrice >= CONFIG.freeShippingThreshold
        ? 'Envío gratis incluido'
        : 'consultar costo de envío';
      lines.push(`Modalidad: Envío a domicilio (${shipStatus})`);
      if (detail) lines.push(`Dirección / Zona: ${detail}`);
    } else {
      lines.push('Modalidad: Retiro en mostrador (sin fila)');
      if (detail) lines.push(`Horario estimado de retiro: ${detail}`);
    }

    lines.push(`Medio de pago: ${prefs.payment}`);
    if (selectedPreps.size > 0) {
      lines.push(`Preparación: ${[...selectedPreps].join(', ')}`);
    }
    if (notes) lines.push(`Aclaraciones: ${notes}`);

    lines.push('');
    lines.push(`Total estimado: ${formatARS(totalPrice)}`);
    lines.push(isEnvio ? '(Confirmamos peso exacto antes de despachar)' : '(Confirmamos peso exacto en mostrador)');
    return lines.join('\n');
  }

  function openCart() {
    if (!dialog || dialog.open) return;
    lastDialogTrigger = document.activeElement;
    if (waFallbackPanel) waFallbackPanel.hidden = true;
    syncCartUI(false);
    dialog.showModal();
  }

  if (dialog) {
    dialog.addEventListener('close', () => {
      dialog.returnValue = '';
      if (lastDialogTrigger && typeof lastDialogTrigger.focus === 'function') {
        lastDialogTrigger.focus();
      }
    });

    // Fallback light dismiss para navegadores sin closedby="any"
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      const isOutside = (e) => {
        const r = dialog.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      let downOutside = false;
      dialog.addEventListener('pointerdown', (e) => { downOutside = isOutside(e); });
      dialog.addEventListener('pointerup', (e) => { if (downOutside && isOutside(e)) dialog.close(); });
    }
  }

  document.getElementById('header-cart-btn')?.addEventListener('click', openCart);
  document.getElementById('open-cart-bar-btn')?.addEventListener('click', openCart);
  document.getElementById('cart-browse-btn')?.addEventListener('click', () => {
    if (dialog?.open) dialog.close();
    document.getElementById('catalogo')?.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
  });

  document.getElementById('send-wa-btn')?.addEventListener('click', async () => {
    if (!cart.length) return;
    const msg = buildOrderMessage();
    if (hasRealWhatsApp()) {
      window.open(`https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
      return;
    }

    try { await navigator.clipboard.writeText(msg); } catch { /* ignore */ }
    if (waFallbackOpen) {
      waFallbackOpen.setAttribute('href', `https://wa.me/?text=${encodeURIComponent(msg)}`);
    }
    if (waFallbackPanel) waFallbackPanel.hidden = false;
    showToast('Pedido copiado. Podés enviarlo por WhatsApp o mostrarlo en mostrador.');
  });

  document.getElementById('direct-wa-btn')?.addEventListener('click', () => {
    const msg = `Hola ${CONFIG.businessName}, quería consultar por cortes frescos del día y promos por kilo.`;
    if (hasRealWhatsApp()) {
      window.open(`https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
      return;
    }
    showToast('Estamos actualizando la línea directa de WhatsApp. Te esperamos en nuestro horario habitual.');
  });

  document.getElementById('copy-order-btn')?.addEventListener('click', async () => {
    if (!cart.length) return;
    try {
      await navigator.clipboard.writeText(buildOrderMessage());
      showToast('Pedido copiado al portapapeles');
    } catch {
      showToast('No se pudo copiar automáticamente');
    }
  });

  document.getElementById('clear-cart-btn')?.addEventListener('click', () => {
    cart = [];
    if (waFallbackPanel) waFallbackPanel.hidden = true;
    saveCart();
    syncCartUI(false);
    showToast('Vaciaste tu pedido');
  });

  // Mobile nav toggle + Escape + click-outside
  const navToggle = document.getElementById('nav-toggle');
  const mobileNav = document.getElementById('mobile-nav');
  if (navToggle && mobileNav) {
    const setNavOpen = (open) => {
      navToggle.setAttribute('aria-expanded', String(open));
      mobileNav.classList.toggle('is-open', open);
      mobileNav.setAttribute('aria-hidden', String(!open));
      mobileNav.inert = !open;
    };
    const closeNav = () => setNavOpen(false);
    navToggle.addEventListener('click', () => {
      const open = navToggle.getAttribute('aria-expanded') === 'true';
      setNavOpen(!open);
    });
    mobileNav.querySelectorAll('a').forEach((a) => a.addEventListener('click', closeNav));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mobileNav.classList.contains('is-open')) {
        closeNav();
        navToggle.focus();
      }
    });
    document.addEventListener('pointerdown', (e) => {
      if (mobileNav.classList.contains('is-open') && header && !header.contains(e.target)) {
        closeNav();
      }
    });
  }

  // Inicialización UI
  initArmador();
  renderPromos();
  renderCatalog(false);
  syncCartUI(false);

  // =========================================================================
  // 5. Scroll Progress + Offscreen Sprite Canvas + rAF Spotlight + GSAP matchMedia
  // =========================================================================
  const header = document.getElementById('site-header');
  const progressBar = document.querySelector('.scroll-progress');
  const scrollTopBtn = document.getElementById('farm-scroll-top');
  const scrollRingFill = document.getElementById('farm-scroll-ring-fill');
  const FARM_RING_CIRC = 2 * Math.PI * 20;
  let scrollTick = false;
  const onScroll = () => {
    scrollTick = false;
    const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const ratio = Math.min(1, Math.max(0, window.scrollY / max));
    if (progressBar) progressBar.style.setProperty('--farm-progress', ratio.toFixed(4));
    if (header) header.classList.toggle('is-scrolled', window.scrollY > 18);
    if (scrollTopBtn) {
      const showBtn = window.scrollY >= 400;
      scrollTopBtn.classList.toggle('is-visible', showBtn);
      scrollTopBtn.setAttribute('aria-hidden', showBtn ? 'false' : 'true');
      scrollTopBtn.tabIndex = showBtn ? 0 : -1;
    }
    if (scrollRingFill) {
      scrollRingFill.style.strokeDashoffset = String((FARM_RING_CIRC * (1 - ratio)).toFixed(2));
    }
  };
  window.addEventListener('scroll', () => {
    if (!scrollTick) {
      scrollTick = true;
      requestAnimationFrame(onScroll);
    }
  }, { passive: true });
  onScroll();

  if (scrollTopBtn) {
    scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
    });
  }

  // Sliding GPU Pill Indicators (.category-tabs, .armador-sizes, .delivery-toggle)
  const attachFarmSlidingPill = (selector, activeAttr) => {
    document.querySelectorAll(selector).forEach((container) => {
      const pill = document.createElement('span');
      pill.className = 'farm-sliding-pill';
      pill.setAttribute('aria-hidden', 'true');
      container.prepend(pill);

      const sync = () => {
        const activeBtn = container.querySelector(`button[${activeAttr}="true"]`);
        if (!activeBtn || activeBtn.offsetWidth === 0) return;
        container.classList.add('has-sliding-pill');
        pill.style.inlineSize = `${activeBtn.offsetWidth}px`;
        pill.style.blockSize = `${activeBtn.offsetHeight}px`;
        pill.style.transform = `translate3d(${activeBtn.offsetLeft}px, ${activeBtn.offsetTop}px, 0)`;
      };

      container.addEventListener('click', () => requestAnimationFrame(sync));
      new MutationObserver(() => requestAnimationFrame(sync)).observe(container, {
        attributes: true,
        subtree: true,
        attributeFilter: [activeAttr]
      });
      if ('ResizeObserver' in window) {
        new ResizeObserver(() => requestAnimationFrame(sync)).observe(container);
      }
      requestAnimationFrame(sync);
    });
  };

  attachFarmSlidingPill('.category-tabs', 'aria-selected');
  attachFarmSlidingPill('.armador-sizes', 'aria-checked');
  attachFarmSlidingPill('.delivery-toggle', 'aria-checked');

  // Desktop ScrollSpy on .main-nav
  const farmNavLinks = [...document.querySelectorAll('.main-nav a[href^="#"]')];
  const farmSpyTargets = farmNavLinks
    .map((link) => {
      const id = link.getAttribute('href')?.slice(1);
      const sec = id ? document.getElementById(id) : null;
      return sec ? { link, sec } : null;
    })
    .filter(Boolean);

  if (farmSpyTargets.length && 'IntersectionObserver' in window) {
    const farmSpy = new IntersectionObserver(
      (entries) => {
        const best = entries
          .filter((en) => en.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (!best) return;
        farmSpyTargets.forEach(({ link, sec }) => {
          link.classList.toggle('is-active', sec.id === best.target.id);
        });
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.4] }
    );
    farmSpyTargets.forEach(({ sec }) => farmSpy.observe(sec));
  }

  // Warm terracotta-ivory dust canvas (offscreen sprites + true cancelAnimationFrame)
  const canvas = document.getElementById('farm-canvas');
  const hero = document.querySelector('.hero');
  const reducedQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

  if (canvas && hero) {
    const ctx = canvas.getContext('2d');
    let w = 0;
    let h = 0;
    let motes = [];
    let isHeroVisible = true;
    let rafId = null;

    const makeSprite = (alpha) => {
      const off = document.createElement('canvas');
      off.width = 14;
      off.height = 14;
      const octx = off.getContext('2d');
      const grad = octx.createRadialGradient(7, 7, 1, 7, 7, 6);
      grad.addColorStop(0, `rgba(251, 208, 192, ${alpha})`);
      grad.addColorStop(1, 'rgba(224, 109, 83, 0)');
      octx.fillStyle = grad;
      octx.fillRect(0, 0, 14, 14);
      return off;
    };
    const sprites = [makeSprite(0.35), makeSprite(0.55), makeSprite(0.72)];

    const resize = () => {
      const r = hero.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = r.width;
      h = r.height;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = w < 640 ? 14 : 24;
      motes = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        size: Math.random() * 6 + 6,
        vx: (Math.random() - 0.5) * 0.28,
        vy: -(Math.random() * 0.3 + 0.1),
        sprite: sprites[Math.floor(Math.random() * sprites.length)]
      }));
    };

    const stopCanvas = () => {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      for (let i = 0; i < motes.length; i++) {
        const m = motes[i];
        m.x += m.vx;
        m.y += m.vy;
        if (m.y < -12) { m.y = h + 10; m.x = Math.random() * w; }
        if (m.x < -12) m.x = w + 10;
        if (m.x > w + 12) m.x = -10;
        ctx.drawImage(m.sprite, m.x, m.y, m.size, m.size);
      }
      rafId = requestAnimationFrame(draw);
    };

    const syncCanvasLoop = () => {
      const shouldRun = isHeroVisible && !document.hidden && !prefersReducedMotion();
      if (shouldRun && rafId === null) {
        rafId = requestAnimationFrame(draw);
      } else if (!shouldRun) {
        stopCanvas();
        if (prefersReducedMotion()) ctx.clearRect(0, 0, w, h);
      }
    };

    resize();
    new ResizeObserver(resize).observe(hero);
    if ('IntersectionObserver' in window) {
      new IntersectionObserver((es) => {
        isHeroVisible = es[0]?.isIntersecting ?? true;
        syncCanvasLoop();
      }).observe(hero);
    }
    document.addEventListener('visibilitychange', syncCanvasLoop);
    if (typeof reducedQuery.addEventListener === 'function') {
      reducedQuery.addEventListener('change', syncCanvasLoop);
    }
    syncCanvasLoop();
  }

  // rAF-throttled subtle tilt & spotlight (desktop fine pointer only)
  if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    const heroCard = document.querySelector('.hero-promo-card');
    if (heroCard) {
      let tiltRaf = null;
      let lastTiltEv = null;
      heroCard.addEventListener('pointermove', (e) => {
        lastTiltEv = e;
        if (tiltRaf !== null) return;
        tiltRaf = requestAnimationFrame(() => {
          tiltRaf = null;
          if (!lastTiltEv || prefersReducedMotion()) return;
          const r = heroCard.getBoundingClientRect();
          const nx = (lastTiltEv.clientX - r.left) / r.width - 0.5;
          const ny = (lastTiltEv.clientY - r.top) / r.height - 0.5;
          heroCard.style.setProperty('--tilt-x', `${(-ny * 4).toFixed(2)}deg`);
          heroCard.style.setProperty('--tilt-y', `${(nx * 4.5).toFixed(2)}deg`);
        });
      }, { passive: true });
      heroCard.addEventListener('pointerleave', () => {
        heroCard.style.setProperty('--tilt-x', '0deg');
        heroCard.style.setProperty('--tilt-y', '0deg');
      });
    }

    let spotRaf = null;
    let lastSpotEv = null;
    document.addEventListener('pointermove', (e) => {
      lastSpotEv = e;
      if (spotRaf !== null) return;
      spotRaf = requestAnimationFrame(() => {
        spotRaf = null;
        if (!lastSpotEv) return;
        const c = lastSpotEv.target.closest?.('.spotlight-card');
        if (!c) return;
        const r = c.getBoundingClientRect();
        c.style.setProperty('--mx', `${lastSpotEv.clientX - r.left}px`);
        c.style.setProperty('--my', `${lastSpotEv.clientY - r.top}px`);
      });
    }, { passive: true });
  }

  // GSAP + ScrollTrigger full-page choreography (runs cleanly on all PCs)
  if (typeof window.gsap !== 'undefined' && !prefersReducedMotion()) {
    const gsap = window.gsap;
    if (window.ScrollTrigger) gsap.registerPlugin(window.ScrollTrigger);

    gsap.timeline({ defaults: { ease: 'power3.out', clearProps: 'transform' } })
      .from('.status-pill', { y: 14, opacity: 0, duration: 0.48 })
      .from('.hero h1', { y: 22, opacity: 0, duration: 0.6 }, '-=0.28')
      .from('.hero-lead', { y: 16, opacity: 0, duration: 0.5 }, '-=0.34')
      .from('.hero-actions .btn', { y: 14, opacity: 0, stagger: 0.08, duration: 0.44 }, '-=0.28')
      .from('.hero-trust li', { y: 10, opacity: 0, stagger: 0.06, duration: 0.38 }, '-=0.24')
      .from('.hero-promo-card', { y: 26, scale: 0.97, opacity: 0, duration: 0.65 }, '-=0.52');

    if (window.ScrollTrigger) {
      gsap.utils.toArray('.section-head').forEach((head) => {
        gsap.from(head.children, {
          y: 18,
          opacity: 0,
          stagger: 0.08,
          duration: 0.52,
          ease: 'power2.out',
          clearProps: 'transform',
          scrollTrigger: { trigger: head, start: 'top 88%', once: true }
        });
      });

      gsap.from('.farm-story-bar', {
        y: 18, opacity: 0, duration: 0.5, ease: 'power2.out', clearProps: 'transform',
        scrollTrigger: { trigger: '.farm-story-bar', start: 'top 88%', once: true }
      });

      gsap.from('.pillar-card', {
        y: 22, opacity: 0, stagger: 0.1, duration: 0.54, ease: 'power3.out', clearProps: 'transform',
        scrollTrigger: { trigger: '.pillars-grid', start: 'top 86%', once: true }
      });

      gsap.from('.armador-board', {
        y: 24, opacity: 0, duration: 0.6, ease: 'power3.out', clearProps: 'transform',
        scrollTrigger: { trigger: '.armador-board', start: 'top 86%', once: true }
      });

      gsap.from('.armador-profile-btn', {
        x: -16, opacity: 0, stagger: 0.08, duration: 0.46, ease: 'power2.out', clearProps: 'transform',
        scrollTrigger: { trigger: '.armador-profiles', start: 'top 88%', once: true }
      });

      gsap.from('.promo-tile', {
        y: 24, opacity: 0, stagger: 0.1, duration: 0.56, ease: 'power3.out', clearProps: 'transform',
        scrollTrigger: { trigger: '.promos-grid', start: 'top 86%', once: true }
      });

      gsap.from('.category-tabs', {
        y: 14, opacity: 0, duration: 0.45, ease: 'power2.out', clearProps: 'transform',
        scrollTrigger: { trigger: '.category-tabs', start: 'top 88%', once: true }
      });

      gsap.from('#catalog-grid .product-card', {
        y: 22, opacity: 0, stagger: 0.045, duration: 0.48, ease: 'power2.out', clearProps: 'transform',
        scrollTrigger: { trigger: '#catalog-grid', start: 'top 86%', once: true }
      });

      const line = document.querySelector('.steps-line-fill');
      if (line) {
        gsap.fromTo(line, { scaleX: 0 }, {
          scaleX: 1, duration: 0.95, ease: 'power2.inOut',
          scrollTrigger: { trigger: '.steps-wrap', start: 'top 84%', once: true }
        });
      }

      gsap.from('.step-card', {
        y: 22, opacity: 0, stagger: 0.1, duration: 0.54, ease: 'power3.out', clearProps: 'transform',
        scrollTrigger: { trigger: '.steps-grid', start: 'top 86%', once: true }
      });

      gsap.from('.location-card, .map-card', {
        y: 22, opacity: 0, stagger: 0.12, duration: 0.58, ease: 'power3.out', clearProps: 'transform',
        scrollTrigger: { trigger: '.location-grid', start: 'top 86%', once: true }
      });
    }
  }
})();
