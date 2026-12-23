// LuminaLab Anuncios — Interactividad (menú móvil, filtros neón y cotizador)

const CONTACT = {
  whatsapp: '523313861659',
  phoneDisplay: '33 1386 1659',
  email: 'christian.nanotec@gmail.com',
};

const SHORT_LABELS = {
  letras3d: 'Letras 3D',
  caja: 'Caja de Luz',
  neon: 'Neón Flex',
  toldo: 'Toldo / Estructura',
};

document.addEventListener('DOMContentLoaded', () => {
  // Año dinámico en footer
  const yearEl = document.getElementById('currentYear');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // --- Toast ---
  const toastEl = document.getElementById('toast');
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.add('hidden'), 2800);
  }

  // --- 1. Menú móvil ---
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileMenu = document.getElementById('mobileMenu');

  function closeMenu() {
    if (!mobileMenu || !mobileMenuBtn) return;
    mobileMenu.classList.add('hidden');
    mobileMenuBtn.classList.remove('is-open');
    mobileMenuBtn.setAttribute('aria-expanded', 'false');
    mobileMenuBtn.setAttribute('aria-label', 'Abrir menú');
  }

  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
      const opening = mobileMenu.classList.contains('hidden');
      mobileMenu.classList.toggle('hidden', !opening);
      mobileMenuBtn.classList.toggle('is-open', opening);
      mobileMenuBtn.setAttribute('aria-expanded', String(opening));
      mobileMenuBtn.setAttribute('aria-label', opening ? 'Cerrar menú' : 'Abrir menú');
    });

    mobileMenu.querySelectorAll('.mobile-link').forEach((link) => {
      link.addEventListener('click', closeMenu);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeMenu();
    });
  }

  // --- 2. Filtros interactivos de la galería ---
  const filterBtns = document.querySelectorAll('#galleryFilters .filter-btn');
  const galleryItems = document.querySelectorAll('#galleryGrid .gallery-item');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-filter');

      filterBtns.forEach((b) => {
        b.classList.remove('is-active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('is-active');
      btn.setAttribute('aria-selected', 'true');

      galleryItems.forEach((item) => {
        const category = item.getAttribute('data-category');
        item.classList.toggle('hidden', filter !== 'all' && category !== filter);
      });
    });
  });

  // --- 3. Calculadora de cotización en tiempo real ---
  const calcType = document.getElementById('calcType');
  const calcWidth = document.getElementById('calcWidth');
  const calcHeight = document.getElementById('calcHeight');
  const widthVal = document.getElementById('widthVal');
  const heightVal = document.getElementById('heightVal');
  const lightYes = document.getElementById('lightYes');
  const lightNo = document.getElementById('lightNo');
  const calcZone = document.getElementById('calcZone');
  const clientNotes = document.getElementById('clientNotes');
  const calcResult = document.getElementById('calcResult');
  const sendWaBtn = document.getElementById('sendWaBtn');
  const sendEmailBtn = document.getElementById('sendEmailBtn');

  let hasLighting = true;

  function formatMXN(num) {
    return '$' + Math.round(num).toLocaleString('es-MX');
  }

  function updateCalculation() {
    if (!calcType || !calcWidth || !calcHeight) return '';

    const selected = calcType.options[calcType.selectedIndex];
    const minRate = parseFloat(selected.getAttribute('data-min')) || 0;
    const maxRate = parseFloat(selected.getAttribute('data-max')) || 0;

    const w = parseFloat(calcWidth.value);
    const h = parseFloat(calcHeight.value);

    widthVal.textContent = `${w.toFixed(1)} m`;
    heightVal.textContent = `${h.toFixed(1)} m`;

    const area = Math.max(1, w * h);
    const lightFactor = hasLighting ? 1 : 0.7;
    const zoneExtra = calcZone.value === 'Otro municipio de Jalisco' ? 800 : 0;

    const totalMin = minRate * area * lightFactor + zoneExtra;
    const totalMax = maxRate * area * lightFactor + zoneExtra;
    const rangeText = `${formatMXN(totalMin)} – ${formatMXN(totalMax)}`;

    calcResult.textContent = rangeText;

    const luz = hasLighting ? 'Sí, con iluminación LED' : 'No (sin iluminación)';
    const notes = clientNotes ? clientNotes.value.trim() : '';

    const lines = [
      'Hola LuminaLab, me gustaría solicitar una cotización formal:',
      '',
      `• Tipo de anuncio: ${selected.text}`,
      `• Medidas aproximadas: ${w.toFixed(1)}m x ${h.toFixed(1)}m`,
      `• Iluminación: ${luz}`,
      `• Zona de instalación: ${calcZone.value}`,
    ];
    if (notes) lines.push(`• Detalles: ${notes}`);
    lines.push(`• Rango estimado en web: ${rangeText} MXN`);

    const message = lines.join('\n');

    if (sendEmailBtn) {
      const subject = `Cotización ${SHORT_LABELS[calcType.value] || 'Anuncio'} — ${calcZone.value}`;
      sendEmailBtn.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
    }

    return message;
  }

  function setLighting(enabled) {
    hasLighting = enabled;
    if (lightYes) {
      lightYes.classList.toggle('is-active', enabled);
      lightYes.setAttribute('aria-pressed', String(enabled));
    }
    if (lightNo) {
      lightNo.classList.toggle('is-active', !enabled);
      lightNo.setAttribute('aria-pressed', String(!enabled));
    }
    updateCalculation();
  }

  if (lightYes) lightYes.addEventListener('click', () => setLighting(true));
  if (lightNo) lightNo.addEventListener('click', () => setLighting(false));

  // Clic en tarjetas de servicio -> precargar en la calculadora
  document.querySelectorAll('.select-service-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const serviceKey = btn.getAttribute('data-service');
      if (calcType && serviceKey) {
        calcType.value = serviceKey;
        updateCalculation();
        const quoteSection = document.getElementById('cotizar');
        if (quoteSection) quoteSection.scrollIntoView({ behavior: 'smooth' });
        showToast(`${SHORT_LABELS[serviceKey] || 'Servicio'} seleccionado en el cotizador`);
      }
    });
  });

  if (calcType) calcType.addEventListener('change', updateCalculation);
  if (calcWidth) calcWidth.addEventListener('input', updateCalculation);
  if (calcHeight) calcHeight.addEventListener('input', updateCalculation);
  if (calcZone) calcZone.addEventListener('change', updateCalculation);
  if (clientNotes) clientNotes.addEventListener('input', updateCalculation);

  if (sendWaBtn) {
    sendWaBtn.addEventListener('click', () => {
      const message = updateCalculation();
      const waUrl = `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(message)}`;
      window.open(waUrl, '_blank', 'noopener,noreferrer');
    });
  }

  updateCalculation();
});
