/* =============================================
   BB MOTORS — script.js
   Premium Avtosalon — Vanilla JS
   ============================================= */

'use strict';

/* =============================================
   DATA — AVTOMOBILLAR
   ============================================= */
const DEFAULT_CARS = [
  {
    id: 1, name: 'Cobalt', brand: 'Chevrolet', fullName: 'Chevrolet Cobalt',
    type: 'Sedan', price: 148000000, year: 2024,
    engine: '1.5L', fuel: 'Benzin',
    img: 'https://chevrolet.uz/assets/images/cobalt/colours/1.png',
    colors: ['#FFFFFF','#1a1a1a88','#C0C0C0','#1E40AF','#DC2626'],
    colorNames: ['Oq','Qora','Kumush','Ko\'k','Qizil'],
    badge: 'new', km: '0 km', power: '106 l.k.'
  },
  {
    id: 2, name: 'Gentra', brand: 'Chevrolet', fullName: 'Chevrolet Gentra',
    type: 'Sedan', price: 162000000, year: 2024,
    engine: '1.5L', fuel: 'Benzin',
    img: 'https://www.chevrolet.uz/assets/images/lacetti/colors/1.png',
    colors: ['#FFFFFF','#1a1a1a','#C0C0C0','#D4AF37'],
    colorNames: ['Oq','Qora','Kumush','Oltin'],
    badge: 'hot', km: '0 km', power: '107 l.k.'
  },
  {
    id: 3, name: 'Onix', brand: 'Chevrolet', fullName: 'Chevrolet Onix',
    type: 'Sedan', price: 188000000, year: 2024,
    engine: '1.5L', fuel: 'Benzin',
    img: 'https://www.chevrolet.uz/assets/images/onix/colors/01/1.png',
    colors: ['#FFFFFF','#1a1a1a','#C0C0C0','#1E40AF','#DC2626'],
    colorNames: ['Oq','Qora','Kumush','Ko\'k','Qizil'],
    badge: 'new', km: '0 km', power: '122 l.k.'
  },
  {
    id: 4, name: 'Tracker', brand: 'Chevrolet', fullName: 'Chevrolet Tracker',
    type: 'SUV', price: 248000000, year: 2024,
    engine: '1.5T', fuel: 'Benzin',
    img: 'https://www.chevrolet.uz/assets/images/tracker/colors/07.png',
    colors: ['#FFFFFF','#1a1a1a','#C0C0C0','#1E40AF','#166534'],
    colorNames: ['Oq','Qora','Kumush','Ko\'k','Yashil'],
    badge: 'hot', km: '0 km', power: '150 l.k.'
  },
  {
    id: 5, name: 'Malibu', brand: 'Chevrolet', fullName: 'Chevrolet Malibu',
    type: 'Sedan', price: 295000000, year: 2024,
    engine: '1.5T', fuel: 'Benzin',
    img: 'https://www.chevrolet.uz/assets/images/malibu-xl/colors/new/G59.png',
    colors: ['#FFFFFF','#1a1a1a','#C0C0C0','#374151'],
    colorNames: ['Oq','Qora','Kumush','To\'q kulrang'],
    badge: '', km: '0 km', power: '160 l.k.'
  },
  {
    id: 6, name: 'Captiva', brand: 'Chevrolet', fullName: 'Chevrolet Captiva',
    type: 'SUV', price: 318000000, year: 2024,
    engine: '2.0L', fuel: 'Benzin',
    img: 'https://www.chevrolet.uz/assets/images/captiva/colors/77U.png',
    colors: ['#FFFFFF','#1a1a1a','#C0C0C0','#1E40AF'],
    colorNames: ['Oq','Qora','Kumush','Ko\'k'],
    badge: '', km: '0 km', power: '150 l.k.'
  },
  {
    id: 7, name: 'Spark', brand: 'Chevrolet', fullName: 'Chevrolet Spark',
    type: 'Hatchback', price: 108000000, year: 2024,
    engine: '1.0L', fuel: 'Benzin',
    img: 'https://avtotexxizmat.uz/uploads/car-color/KK/KK/Kc/1635146883.png',
    colors: ['#FFFFFF','#DC2626','#F97316','#1a1a1a'],
    colorNames: ['Oq','Qizil','To\'q sariq','Qora'],
    badge: '', km: '0 km', power: '65 l.k.'
  },
  {
    id: 8, name: 'Damas', brand: 'Chevrolet', fullName: 'Chevrolet Damas',
    type: 'Van', price: 78000000, year: 2024,
    engine: '0.8L', fuel: 'Gaz',
    img: 'https://chevrolet.uz/assets/images/damas/colours/01.png',
    colors: ['#FFFFFF','#C0C0C0'],
    colorNames: ['Oq','Kumush'],
    badge: '', km: '0 km', power: '52 l.k.'
  },
  {
    id: 9, name: 'K5', brand: 'Kia', fullName: 'Kia K5',
    type: 'Sedan', price: 342000000, year: 2024,
    engine: '2.0L', fuel: 'Benzin',
    img: 'https://cdn.kia.uz/media/images/models/50468369-cd2e-47f0-b166-25e99efde10a.webp',
    colors: ['#FFFFFF','#1a1a1a','#C0C0C0','#374151','#1E40AF'],
    colorNames: ['Oq','Qora','Kumush','To\'q kulrang','Ko\'k'],
    badge: 'hot', km: '0 km', power: '150 l.k.'
  },
  {
    id: 10, name: 'Song Plus', brand: 'BYD', fullName: 'BYD Song Plus',
    type: 'SUV', price: 385000000, year: 2024,
    engine: 'Elektr', fuel: 'Elektr',
    img: 'https://dam.alfuttaim.com/dx/api/dam/v1/collections/5e9dbdf1-1a75-46fb-821a-41ef0304451d/items/8a06e9ad-a3dc-46c1-8ac8-5952e36c73fd/renditions/81eb161d-3397-43f6-b0f7-3d4e3091d6a3?binary=true&mformat=true',
    colors: ['#FFFFFF','#1a1a1a','#C0C0C0','#166534'],
    colorNames: ['Oq','Qora','Kumush','Yashil'],
    badge: 'new', km: '0 km', power: '204 l.k.'
  },
  {
    id: 11, name: 'Tiggo 7', brand: 'Chery', fullName: 'Chery Tiggo 7',
    type: 'SUV', price: 268000000, year: 2024,
    engine: '1.5T', fuel: 'Benzin',
    img: 'https://cherymotor.com.au/sites/default/files/styles/rescale_width_1023/public/2025-09/Tiggo_7_MY2026_Grey_1023x419_.png?itok=vECC1vKe',
    colors: ['#FFFFFF','#1a1a1a','#C0C0C0','#DC2626'],
    colorNames: ['Oq','Qora','Kumush','Qizil'],
    badge: '', km: '0 km', power: '147 l.k.'
  }
];

const FAQ_DATA = [
  { q: 'Test drive bepulmi?', a: 'Ha, test drive mutlaqo bepul. Faqat oldindan bron qilish kerak.' },
  { q: 'Kredit shartlari qanday?', a: 'Kredit muddati 12 oydan 84 oygacha. Boshlang\'ich to\'lov 10%dan boshlab. Foiz stavkasi yiliga 14%dan.' },
  { q: 'Keski mashina qabul qilasizlarmi?', a: 'Ha, keski mashinani qabul qilamiz. Ekspert baholash bepul amalga oshiriladi.' },
  { q: 'Kafolat muddati qancha?', a: 'Barcha yangi avtomobillar uchun 3 yil yoki 100,000 km kafolat beriladi.' },
  { q: 'Mashina olib berib yuborasizlarmi?', a: 'Ha, Toshkent bo\'yicha bepul yetkazib beramiz. Boshqa shaharlar uchun alohida kelishiladi.' },
  { q: 'Qo\'shimcha aksessuarlar bormi?', a: 'Ha, keng assortimentdagi original aksessuarlar mavjud. Montaj bepul amalga oshiriladi.' }
];

const CHAT_RESPONSES = [
  'Albatta! Yordam berishga tayyorman. Qaysi mashina haqida ma\'lumot olmoqchisiz?',
  'Bizda barcha mashhur markalar mavjud. Chevrolet, Kia, BYD, Chery — hammasi bor!',
  'Test drive uchun bron qilishingiz mumkin. "Test Drive" tugmasini bosing.',
  'Kredit kalkulyatorda oylik to\'lovingizni hisoblashingiz mumkin.',
  'Qo\'shimcha savollar uchun +998 71 123 45 67 raqamiga qo\'ng\'iroq qiling.',
  'Bizning diler markazimiz dushanba-shanba: 09:00-20:00 gacha ishlaydi.',
  'Keski mashina ham qabul qilamiz. Bepul baholash uchun murojaat qiling.'
];

/* =============================================
   STATE
   ============================================= */
let cars = JSON.parse(localStorage.getItem('bb_cars')) || DEFAULT_CARS;
let currentUser = JSON.parse(localStorage.getItem('bb_user')) || null;
let orders = JSON.parse(localStorage.getItem('bb_orders')) || [];
let compareList = [];
let selectedCar = null;
let isAdminLogged = false;

/* =============================================
   LOADER
   ============================================= */
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('loader').classList.add('done');
    initReveal();
    countStats();
  }, 2200);
});

/* =============================================
   NAVBAR
   ============================================= */
window.addEventListener('scroll', () => {
  const nav = document.getElementById('navbar');
  nav.classList.toggle('scrolled', window.scrollY > 60);
});

function toggleMenu() {
  const links = document.getElementById('navLinks');
  const burger = document.getElementById('burger');
  links.classList.toggle('open');
  burger.classList.toggle('open');
}

function closeMenu() {
  document.getElementById('navLinks').classList.remove('open');
  document.getElementById('burger').classList.remove('open');
}

function scrollToSection(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth' });
}

/* =============================================
   THEME TOGGLE
   ============================================= */
function toggleTheme() {
  const html = document.documentElement;
  const current = html.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';
  html.setAttribute('data-theme', next);
  localStorage.setItem('bb_theme', next);
  notify(next === 'dark' ? '🌙 Qorong\'i rejim yoqildi' : '☀️ Yorug\' rejim yoqildi', 'success');
}

const savedTheme = localStorage.getItem('bb_theme') || 'dark';
document.documentElement.setAttribute('data-theme', savedTheme);

/* =============================================
   NOTIFICATIONS
   ============================================= */
let notifTimeout;
function notify(msg, type = 'success') {
  const el = document.getElementById('notification');
  el.textContent = msg;
  el.className = `notification ${type}`;
  clearTimeout(notifTimeout);
  notifTimeout = setTimeout(() => {
    el.className = 'notification hidden';
  }, 3500);
}

/* =============================================
   SCROLL REVEAL
   ============================================= */
function initReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('visible'), i * 80);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

/* =============================================
   COUNT STATS ANIMATION
   ============================================= */
function countStats() {
  document.querySelectorAll('.stat-num').forEach(el => {
    const target = parseInt(el.dataset.target);
    let count = 0;
    const step = Math.ceil(target / 60);
    const interval = setInterval(() => {
      count += step;
      if (count >= target) { count = target; clearInterval(interval); }
      el.textContent = count.toLocaleString('uz');
    }, 25);
  });
}

/* =============================================
   HELPER — get current display image for a car
   Priority: localStorage saved img > car.img > placeholder
   ============================================= */
function getCarImg(car) {
  const saved = localStorage.getItem(`bb_car_img_${car.id}`);
  if (saved) return saved;
  if (car.img) return car.img;
  return null;
}

function carImgHtml(car) {
  const src = getCarImg(car);
  if (src) {
    return `<img src="${src}" alt="${car.fullName}" class="car-uploaded-img"
              onerror="this.outerHTML='<div class=\\'car-img-placeholder\\'>🚗</div>'" />`;
  }
  return `<div class="car-img-placeholder">🚗</div>`;
}

/* =============================================
   RENDER CARS
   ============================================= */
function renderCars(list) {
  const grid = document.getElementById('carsGrid');
  const noRes = document.getElementById('noResults');
  grid.innerHTML = '';

  if (!list.length) {
    noRes.classList.remove('hidden');
    return;
  }
  noRes.classList.add('hidden');

  list.forEach((car, idx) => {
    const card = document.createElement('div');
    card.className = 'car-card reveal';
    card.style.animationDelay = `${idx * 60}ms`;

    const favorites = currentUser?.favorites || [];
    const isFav = favorites.includes(car.id);
    const inCompare = compareList.includes(car.id);
    const selectedColorIdx = car._selectedColor || 0;

    const hasSavedImg = !!localStorage.getItem(`bb_car_img_${car.id}`);

    card.innerHTML = `
      <div class="car-card-top" id="card-top-${car.id}" style="background: linear-gradient(135deg, rgba(${hexToRgb(car.colors[selectedColorIdx])},0.08), var(--bg-secondary))">
        ${car.badge ? `<span class="car-badge ${car.badge}">${car.badge === 'new' ? 'Yangi' : 'Mashhur'}</span>` : ''}
        <button class="fav-btn ${isFav ? 'active' : ''}" onclick="toggleFav(event,${car.id})">${isFav ? '❤️' : '🤍'}</button>

        <!-- Rasm URL orqali o'zgartirish -->
        <button class="car-img-upload-btn" title="Rasmni o'zgartirish" onclick="openImgModal(event,${car.id})">📷</button>

        <!-- Rasmni o'chirish (faqat custom rasm bo'lsa) -->
        ${hasSavedImg ? `<button class="car-img-remove-btn" title="Rasmni o'chirish" onclick="removeCarImage(event,${car.id})">✕</button>` : ''}

        <!-- Avtomobil rasmi -->
        <div class="car-img-wrap" id="car-img-wrap-${car.id}">
          ${carImgHtml(car)}
        </div>
      </div>
      <div class="color-options">
        ${car.colors.map((c,i) => `
          <div class="color-dot ${i===selectedColorIdx?'selected':''}"
            style="background:${c}"
            title="${car.colorNames[i]}"
            onclick="selectColor(event,${car.id},${i})">
          </div>
        `).join('')}
        <span style="font-size:0.7rem;color:var(--text-muted);margin-left:auto;align-self:center">
          ${car.colorNames[selectedColorIdx]}
        </span>
      </div>
      <div class="car-card-body">
        <div class="car-name">${car.fullName}</div>
        <div class="car-type">${car.type} • ${car.year}</div>
        <div class="car-specs">
          <div class="spec-item">
            <span class="spec-label">Motor</span>
            <span class="spec-value">${car.engine}</span>
          </div>
          <div class="spec-item">
            <span class="spec-label">Yoqilg'i</span>
            <span class="spec-value">${car.fuel}</span>
          </div>
          <div class="spec-item">
            <span class="spec-label">Quvvat</span>
            <span class="spec-value">${car.power}</span>
          </div>
          <div class="spec-item">
            <span class="spec-label">Km</span>
            <span class="spec-value">${car.km}</span>
          </div>
        </div>
        <div class="car-price">
          ${formatPrice(car.price)} <small>so'm</small>
        </div>
        <div class="car-actions">
          <button class="btn-order" onclick="bookCar(${car.id})">Buyurtma</button>
          <button class="btn-compare ${inCompare?'added':''}" onclick="toggleCompare(event,${car.id})">${inCompare?'✓ Qo\'shildi':'Taqqosla'}</button>
          <button class="btn-ghost small" onclick="openCarDetail(${car.id})" style="padding:10px 12px">👁</button>
        </div>
      </div>
    `;
    grid.appendChild(card);
  });

  setTimeout(() => {
    grid.querySelectorAll('.car-card.reveal:not(.visible)').forEach((el, i) => {
      setTimeout(() => el.classList.add('visible'), i * 60);
    });
  }, 50);
}

function hexToRgb(hex) {
  const clean = hex.replace('#', '').slice(0, 6);
  const r = parseInt(clean.slice(0,2), 16) || 0;
  const g = parseInt(clean.slice(2,4), 16) || 0;
  const b = parseInt(clean.slice(4,6), 16) || 0;
  return `${r},${g},${b}`;
}

function formatPrice(n) {
  return n.toLocaleString('uz-UZ');
}

/* =============================================
   COLOR SELECTION
   ============================================= */
function selectColor(e, carId, colorIdx) {
  e.stopPropagation();
  const car = cars.find(c => c.id === carId);
  if (!car) return;
  car._selectedColor = colorIdx;

  const card = e.target.closest('.car-card');
  card.querySelectorAll('.color-dot').forEach((d, i) => {
    d.classList.toggle('selected', i === colorIdx);
  });

  const label = card.querySelector('.color-options span');
  if (label) label.textContent = car.colorNames[colorIdx];

  const top = card.querySelector('.car-card-top');
  top.style.background = `linear-gradient(135deg, rgba(${hexToRgb(car.colors[colorIdx])},0.12), var(--bg-secondary))`;
}

/* =============================================
   CAR IMAGE MODAL — faqat URL orqali
   ============================================= */
let _imgTargetCarId = null;

function openImgModal(event, carId) {
  event.stopPropagation();
  _imgTargetCarId = carId;
  const car = cars.find(c => c.id === carId);

  let modal = document.getElementById('imgPickerModal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'imgPickerModal';
    modal.className = 'img-picker-overlay';
    modal.innerHTML = `
      <div class="img-picker-box glass">
        <div class="img-picker-header">
          <strong id="imgPickerTitle">Rasm o'zgartirish</strong>
          <button onclick="closeImgModal()">✕</button>
        </div>

        <!-- Joriy rasm ko'rinishi -->
        <div class="img-picker-preview" id="imgPickerPreview"></div>

        <!-- URL kiritish -->
        <div class="ip-url-section">
          <label style="font-size:0.8rem;color:var(--text-muted);display:block;margin-bottom:6px">
            Rasm URL manzilini kiriting:
          </label>
          <div class="ip-url-row">
            <input
              type="text"
              id="ipUrlInput"
              placeholder="https://example.com/car.jpg"
              autocomplete="off"
            />
            <button class="btn-ghost" onclick="previewImgUrl()">Ko'rish</button>
          </div>
          <p class="ip-url-hint">To'g'ri rasm havolasini kiriting (.jpg, .png, .webp va h.k.)</p>
        </div>

        <div class="img-picker-actions">
          <button class="btn-primary" onclick="applyCarImage()">✅ Saqlash</button>
          <button class="btn-ghost" onclick="removeCarImageFromModal()">🗑 Asl rasmga qaytish</button>
          <button class="btn-ghost" onclick="closeImgModal()">Bekor qilish</button>
        </div>
      </div>
    `;
    modal.addEventListener('click', e => { if (e.target === modal) closeImgModal(); });
    document.body.appendChild(modal);
  }

  document.getElementById('imgPickerTitle').textContent = `${car?.fullName || ''} — rasm o'zgartirish`;

  // Joriy rasmni ko'rsatish
  const currentSrc = getCarImg(car);
  const preview = document.getElementById('imgPickerPreview');
  if (currentSrc) {
    preview.innerHTML = `<img src="${currentSrc}" alt="preview" />`;
  } else {
    preview.innerHTML = `<div style="display:flex;align-items:center;justify-content:center;height:100%;color:var(--text-muted);font-size:0.85rem">Rasm yo'q</div>`;
  }

  // URL inputni tozalash
  const urlInput = document.getElementById('ipUrlInput');
  urlInput.value = '';
  urlInput.onkeydown = (e) => { if (e.key === 'Enter') previewImgUrl(); };

  modal.classList.add('active');

  // Input ga focus
  setTimeout(() => urlInput.focus(), 100);
}

function closeImgModal() {
  const modal = document.getElementById('imgPickerModal');
  if (modal) modal.classList.remove('active');
  _imgTargetCarId = null;
}

function previewImgUrl() {
  const url = document.getElementById('ipUrlInput').value.trim();
  if (!url) {
    notify('URL manzilini kiriting', 'error');
    return;
  }
  const preview = document.getElementById('imgPickerPreview');
  preview.innerHTML = `<div style="display:flex;align-items:center;justify-content:center;height:100%;color:var(--text-muted);font-size:0.85rem">Yuklanmoqda...</div>`;

  const img = new Image();
  img.onload = () => {
    preview.innerHTML = `<img src="${url}" alt="preview" />`;
  };
  img.onerror = () => {
    preview.innerHTML = `<div style="display:flex;align-items:center;justify-content:center;height:100%;color:var(--danger);font-size:0.85rem">❌ Rasm yuklanmadi. URL ni tekshiring.</div>`;
  };
  img.src = url;
}

function applyCarImage() {
  const carId = _imgTargetCarId;
  if (!carId) return;

  const url = document.getElementById('ipUrlInput').value.trim();
  if (!url) {
    notify('URL manzilini kiriting', 'error');
    return;
  }

  // URL ni tekshirib saqlash
  const img = new Image();
  img.onload = () => {
    _setCarImage(carId, url);
  };
  img.onerror = () => {
    notify('❌ URL dan rasm yuklanmadi. Boshqa havola sinab ko\'ring.', 'error');
  };
  img.src = url;
}

function _setCarImage(carId, src) {
  localStorage.setItem(`bb_car_img_${carId}`, src);

  // Kartochkadagi rasmni yangilash
  const wrap = document.getElementById(`car-img-wrap-${carId}`);
  if (wrap) {
    wrap.innerHTML = `<img src="${src}" alt="car" class="car-uploaded-img"
      onerror="this.outerHTML='<div class=\\'car-img-placeholder\\'>🚗</div>'" />`;
  }

  // O'chirish tugmasini qo'shish
  const top = document.getElementById(`card-top-${carId}`);
  if (top && !top.querySelector('.car-img-remove-btn')) {
    const rmBtn = document.createElement('button');
    rmBtn.className = 'car-img-remove-btn';
    rmBtn.title = 'Rasmni o\'chirish';
    rmBtn.textContent = '✕';
    rmBtn.onclick = (ev) => removeCarImage(ev, carId);
    top.appendChild(rmBtn);
  }

  closeImgModal();
  notify('✅ Rasm saqlandi!', 'success');
}

// Modal ichidan o'chirish — asl (car.img) ga qaytadi
function removeCarImageFromModal() {
  const carId = _imgTargetCarId;
  if (!carId) return;
  _resetCarImage(carId);
  closeImgModal();
  notify('Asl rasmga qaytarildi', 'success');
}

// Kartochkadagi ✕ tugmasi orqali o'chirish
function removeCarImage(event, carId) {
  event.stopPropagation();
  _resetCarImage(carId);
  event.currentTarget?.remove();
  notify('Asl rasmga qaytarildi', 'success');
}

// Umumiy reset funksiya
function _resetCarImage(carId) {
  localStorage.removeItem(`bb_car_img_${carId}`);
  const car = cars.find(c => c.id === carId);
  if (!car) return;

  const wrap = document.getElementById(`car-img-wrap-${carId}`);
  if (wrap) {
    wrap.innerHTML = carImgHtml(car);
  }

  // O'chirish tugmasini olib tashlash
  const top = document.getElementById(`card-top-${carId}`);
  top?.querySelector('.car-img-remove-btn')?.remove();
}

/* =============================================
   FILTER & SEARCH
   ============================================= */
function updatePrice(input) {
  document.getElementById('priceVal').textContent = `${input.value} mln gacha`;
  filterCars();
}

function filterCars() {
  const search = document.getElementById('searchInput').value.toLowerCase();
  const brand = document.getElementById('brandFilter').value;
  const type = document.getElementById('typeFilter').value;
  const fuel = document.getElementById('fuelFilter').value;
  const color = document.getElementById('colorFilter').value;
  const sort = document.getElementById('sortFilter').value;
  const maxPrice = parseInt(document.getElementById('priceFilter').value) * 1000000;

  let filtered = cars.filter(car => {
    const matchSearch = car.fullName.toLowerCase().includes(search) || car.brand.toLowerCase().includes(search);
    const matchBrand = !brand || car.brand === brand;
    const matchType = !type || car.type === type;
    const matchFuel = !fuel || car.fuel === fuel;
    const matchColor = !color || car.colorNames.some(cn => cn.includes(color));
    const matchPrice = car.price <= maxPrice;
    return matchSearch && matchBrand && matchType && matchFuel && matchColor && matchPrice;
  });

  if (sort === 'price-asc') filtered.sort((a,b) => a.price - b.price);
  else if (sort === 'price-desc') filtered.sort((a,b) => b.price - a.price);
  else if (sort === 'year-desc') filtered.sort((a,b) => b.year - a.year);

  renderCars(filtered);
}

/* =============================================
   FAVORITES
   ============================================= */
function toggleFav(e, carId) {
  e.stopPropagation();
  if (!currentUser) {
    notify('Sevimlilar uchun tizimga kiring', 'error');
    openAuth();
    return;
  }
  if (!currentUser.favorites) currentUser.favorites = [];
  const idx = currentUser.favorites.indexOf(carId);
  const btn = e.currentTarget;
  if (idx === -1) {
    currentUser.favorites.push(carId);
    btn.textContent = '❤️';
    btn.classList.add('active');
    notify('❤️ Sevimlilarga qo\'shildi', 'success');
  } else {
    currentUser.favorites.splice(idx, 1);
    btn.textContent = '🤍';
    btn.classList.remove('active');
    notify('Sevimlilardan olib tashlandi', 'success');
  }
  localStorage.setItem('bb_user', JSON.stringify(currentUser));
}

/* =============================================
   COMPARE
   ============================================= */
function toggleCompare(e, carId) {
  e.stopPropagation();
  const idx = compareList.indexOf(carId);
  const btn = e.currentTarget;
  if (idx === -1) {
    if (compareList.length >= 3) { notify('Maksimal 3 ta taqqoslanadi', 'error'); return; }
    compareList.push(carId);
    btn.textContent = '✓ Qo\'shildi';
    btn.classList.add('added');
  } else {
    compareList.splice(idx, 1);
    btn.textContent = 'Taqqosla';
    btn.classList.remove('added');
  }
  const bar = document.getElementById('compareBar');
  bar.style.display = compareList.length ? 'flex' : 'none';
  document.getElementById('compareCount').textContent = compareList.length;
}

function clearCompare() {
  compareList = [];
  document.getElementById('compareBar').style.display = 'none';
  filterCars();
}

function openCompare() {
  const selected = cars.filter(c => compareList.includes(c.id));
  const modal = document.getElementById('compareModal');
  const content = document.getElementById('compareContent');

  const rows = [
    ['Narx', c => `${formatPrice(c.price)} so'm`],
    ['Turi', c => c.type],
    ['Yili', c => c.year],
    ['Motor', c => c.engine],
    ['Yoqilg\'i', c => c.fuel],
    ['Quvvat', c => c.power],
    ['Ranglar', c => c.colorNames.join(', ')]
  ];

  content.innerHTML = `
    <table>
      <thead>
        <tr>
          <th>Xususiyat</th>
          ${selected.map(c => `<th>${c.fullName}</th>`).join('')}
        </tr>
        <tr>
          <td></td>
          ${selected.map(c => {
            const src = getCarImg(c);
            return `<td style="text-align:center;padding:8px">${src
              ? `<img src="${src}" alt="${c.fullName}" style="width:80px;height:50px;object-fit:cover;border-radius:4px">`
              : '<span style="font-size:28px">🚗</span>'
            }</td>`;
          }).join('')}
        </tr>
      </thead>
      <tbody>
        ${rows.map(([label, fn]) => `
          <tr>
            <td><strong>${label}</strong></td>
            ${selected.map(c => `<td>${fn(c)}</td>`).join('')}
          </tr>
        `).join('')}
      </tbody>
    </table>
  `;
  modal.classList.add('active');
}

/* =============================================
   CAR DETAIL MODAL
   ============================================= */
function openCarDetail(carId) {
  const car = cars.find(c => c.id === carId);
  if (!car) return;
  selectedCar = car;

  const src = getCarImg(car);
  const content = document.getElementById('carDetailContent');
  content.innerHTML = `
    <div class="car-detail-hero">
      ${src
        ? `<img src="${src}" alt="${car.fullName}"
              style="max-width:100%;max-height:220px;object-fit:contain;border-radius:8px"
              onerror="this.outerHTML='<div style=\\'font-size:80px;text-align:center\\'>🚗</div>'" />`
        : '<div style="font-size:80px;text-align:center">🚗</div>'
      }
    </div>
    <div class="car-detail-title">${car.fullName}</div>
    <div class="car-detail-price">${formatPrice(car.price)} <small style="font-size:1rem;color:var(--text-muted)">so'm</small></div>
    <div class="car-detail-specs">
      <div class="detail-spec">
        <div class="detail-spec-label">Motor</div>
        <div class="detail-spec-value">${car.engine}</div>
      </div>
      <div class="detail-spec">
        <div class="detail-spec-label">Yoqilg'i</div>
        <div class="detail-spec-value">${car.fuel}</div>
      </div>
      <div class="detail-spec">
        <div class="detail-spec-label">Yili</div>
        <div class="detail-spec-value">${car.year}</div>
      </div>
      <div class="detail-spec">
        <div class="detail-spec-label">Turi</div>
        <div class="detail-spec-value">${car.type}</div>
      </div>
      <div class="detail-spec">
        <div class="detail-spec-label">Quvvat</div>
        <div class="detail-spec-value">${car.power}</div>
      </div>
      <div class="detail-spec">
        <div class="detail-spec-label">Holat</div>
        <div class="detail-spec-value">${car.km}</div>
      </div>
    </div>
    <div style="margin-bottom:16px">
      <div style="font-size:0.8rem;color:var(--text-muted);margin-bottom:8px">Rang tanlash:</div>
      <div style="display:flex;gap:8px;flex-wrap:wrap">
        ${car.colors.map((c,i) => `
          <div onclick="selectDetailColor(${i})"
            style="width:28px;height:28px;border-radius:50%;background:${c};cursor:pointer;border:2px solid var(--border);transition:transform 0.2s"
            title="${car.colorNames[i]}">
          </div>
        `).join('')}
      </div>
    </div>
    <div class="car-detail-actions">
      <button class="btn-primary" style="flex:1" onclick="bookCar(${car.id});closeCarDetail()">Buyurtma berish</button>
      <button class="btn-ghost" onclick="toggleFavDirect(${car.id})">❤️ Sevimli</button>
    </div>
  `;
  document.getElementById('carDetailModal').classList.add('active');
}

function closeCarDetail() {
  document.getElementById('carDetailModal').classList.remove('active');
}

function toggleFavDirect(carId) {
  if (!currentUser) { notify('Tizimga kiring', 'error'); openAuth(); return; }
  if (!currentUser.favorites) currentUser.favorites = [];
  const idx = currentUser.favorites.indexOf(carId);
  if (idx === -1) { currentUser.favorites.push(carId); notify('❤️ Sevimlilarga qo\'shildi', 'success'); }
  else { currentUser.favorites.splice(idx, 1); notify('Sevimlilardan olib tashlandi', 'success'); }
  localStorage.setItem('bb_user', JSON.stringify(currentUser));
}

/* =============================================
   BOOKING / TEST DRIVE
   ============================================= */
function openBooking(carId) {
  const modal = document.getElementById('bookingModal');
  const carNameEl = document.getElementById('bookingCarName');
  if (carId) {
    const car = cars.find(c => c.id === carId);
    carNameEl.textContent = car ? `${car.fullName} uchun` : '';
    selectedCar = car;
  } else {
    carNameEl.textContent = '';
    selectedCar = null;
  }
  const today = new Date().toISOString().split('T')[0];
  document.getElementById('bookDate').min = today;
  document.getElementById('bookDate').value = today;
  modal.classList.add('active');
}

function closeBooking() {
  document.getElementById('bookingModal').classList.remove('active');
}

function bookCar(carId) {
  openBooking(carId);
}

function submitBooking() {
  const name = document.getElementById('bookName').value.trim();
  const phone = document.getElementById('bookPhone').value.trim();
  const date = document.getElementById('bookDate').value;
  const time = document.getElementById('bookTime').value;

  if (!name || !phone || !date) {
    notify('Barcha maydonlarni to\'ldiring', 'error');
    return;
  }

  const order = {
    id: Date.now(),
    name, phone, date, time,
    car: selectedCar?.fullName || 'Belgilanmagan',
    carId: selectedCar?.id,
    status: 'Kutilmoqda',
    createdAt: new Date().toLocaleString('uz')
  };

  orders.push(order);
  localStorage.setItem('bb_orders', JSON.stringify(orders));

  if (currentUser) {
    if (!currentUser.orders) currentUser.orders = [];
    currentUser.orders.push(order);
    localStorage.setItem('bb_user', JSON.stringify(currentUser));
  }

  closeBooking();
  notify(`✅ Bron qilindi! ${date} kuni ${time} da kutamiz.`, 'success');

  document.getElementById('bookName').value = '';
  document.getElementById('bookPhone').value = '';
}

/* =============================================
   CREDIT CALCULATOR
   ============================================= */
function calcCredit() {
  const price = parseFloat(document.getElementById('calcPrice').value) || 150000000;
  const downPct = parseFloat(document.getElementById('calcDown').value);
  const term = parseInt(document.getElementById('calcTerm').value);
  const rate = parseFloat(document.getElementById('calcRate').value);

  document.getElementById('downLabel').textContent = `${downPct}%`;
  document.getElementById('termLabel').textContent = `${term} oy`;
  document.getElementById('rateLabel').textContent = `${rate}%`;

  const downPayment = price * downPct / 100;
  const loan = price - downPayment;
  const monthlyRate = rate / 100 / 12;
  const monthly = loan * monthlyRate / (1 - Math.pow(1 + monthlyRate, -term));
  const total = monthly * term + downPayment;
  const over = total - price;

  const downEl = document.getElementById('calcDown');
  downEl.style.background = `linear-gradient(to right, var(--accent) ${downPct/(60/100)}%, var(--border) ${downPct/(60/100)}%)`;

  document.getElementById('resDown').textContent = formatPrice(Math.round(downPayment)) + ' so\'m';
  document.getElementById('resLoan').textContent = formatPrice(Math.round(loan)) + ' so\'m';
  document.getElementById('resMonthly').textContent = formatPrice(Math.round(monthly)) + ' so\'m';
  document.getElementById('resTotal').textContent = formatPrice(Math.round(total)) + ' so\'m';
  document.getElementById('resOver').textContent = formatPrice(Math.round(over)) + ' so\'m';
}

/* =============================================
   FAQ
   ============================================= */
function renderFAQ() {
  const list = document.getElementById('faqList');
  list.innerHTML = FAQ_DATA.map((item, i) => `
    <div class="faq-item" id="faq-${i}">
      <div class="faq-question" onclick="toggleFAQ(${i})">
        <span>${item.q}</span>
        <span class="faq-arrow">▼</span>
      </div>
      <div class="faq-answer">${item.a}</div>
    </div>
  `).join('');
}

function toggleFAQ(idx) {
  const item = document.getElementById(`faq-${idx}`);
  item.classList.toggle('open');
}

/* =============================================
   CONTACT FORM
   ============================================= */
function sendContact(e) {
  e.preventDefault();
  notify('✅ Xabaringiz yuborildi! Tez orada bog\'lanamiz.', 'success');
  e.target.reset();
}

/* =============================================
   AUTH — LOGIN / REGISTER
   ============================================= */
function openAuth() {
  if (currentUser) { openProfile(); return; }
  document.getElementById('authModal').classList.add('active');
}

function closeAuth() {
  document.getElementById('authModal').classList.remove('active');
}

function switchTab(tab) {
  document.querySelectorAll('.tab-btn').forEach((b, i) => {
    b.classList.toggle('active', (i === 0 && tab === 'login') || (i === 1 && tab === 'register'));
  });
  document.getElementById('loginTab').classList.toggle('hidden', tab !== 'login');
  document.getElementById('registerTab').classList.toggle('hidden', tab !== 'register');
}

function login() {
  const phone = document.getElementById('loginPhone').value.trim();
  const pass = document.getElementById('loginPass').value;

  if (!phone || !pass) { notify('Barcha maydonlarni to\'ldiring', 'error'); return; }

  const users = JSON.parse(localStorage.getItem('bb_users') || '[]');
  const user = users.find(u => u.phone === phone && u.password === pass);

  if (!user) { notify('Telefon yoki parol xato', 'error'); return; }

  currentUser = user;
  localStorage.setItem('bb_user', JSON.stringify(currentUser));
  closeAuth();
  updateProfileBtn();
  notify(`Xush kelibsiz, ${user.name}! 👋`, 'success');
}

function register() {
  const name = document.getElementById('regName').value.trim();
  const surname = document.getElementById('regSurname').value.trim();
  const phone = document.getElementById('regPhone').value.trim();
  const pass = document.getElementById('regPass').value;

  if (!name || !surname || !phone || !pass) { notify('Barcha maydonlarni to\'ldiring', 'error'); return; }
  if (pass.length < 6) { notify('Parol kamida 6 ta belgi bo\'lsin', 'error'); return; }

  const users = JSON.parse(localStorage.getItem('bb_users') || '[]');
  if (users.find(u => u.phone === phone)) { notify('Bu raqam allaqachon ro\'yxatdan o\'tgan', 'error'); return; }

  const user = {
    id: Date.now(), name, surname, phone, password: pass,
    avatar: localStorage.getItem('bb_temp_avatar') || null,
    favorites: [], orders: [],
    createdAt: new Date().toLocaleDateString('uz')
  };

  users.push(user);
  localStorage.setItem('bb_users', JSON.stringify(users));
  currentUser = user;
  localStorage.setItem('bb_user', JSON.stringify(currentUser));
  localStorage.removeItem('bb_temp_avatar');

  closeAuth();
  updateProfileBtn();
  notify(`✅ Ro'yxatdan o'tdingiz! Xush kelibsiz, ${name}!`, 'success');
}

function logout() {
  currentUser = null;
  localStorage.removeItem('bb_user');
  closeProfile();
  updateProfileBtn();
  notify('Tizimdan chiqdingiz', 'success');
  filterCars();
}

function updateProfileBtn() {
  const text = document.getElementById('profileBtnText');
  if (currentUser) {
    text.textContent = currentUser.name;
  } else {
    text.textContent = 'Kirish';
  }
}

function previewAvatar(input) {
  if (!input.files[0]) return;
  const reader = new FileReader();
  reader.onload = (e) => {
    const preview = document.getElementById('avatarPreview');
    preview.innerHTML = `<img src="${e.target.result}" alt="avatar" />`;
    localStorage.setItem('bb_temp_avatar', e.target.result);
  };
  reader.readAsDataURL(input.files[0]);
}

/* =============================================
   PROFILE
   ============================================= */
function openProfile() {
  if (!currentUser) { openAuth(); return; }

  const bigAvatar = document.getElementById('profileAvatarBig');
  bigAvatar.innerHTML = currentUser.avatar
    ? `<img src="${currentUser.avatar}" alt="avatar" />`
    : '👤';
  document.getElementById('profileName').textContent = `${currentUser.name} ${currentUser.surname}`;
  document.getElementById('profilePhone').textContent = currentUser.phone;
  document.getElementById('editName').value = currentUser.name;
  document.getElementById('editSurname').value = currentUser.surname;

  switchProfileTab('favorites');
  document.getElementById('profileModal').classList.add('active');
}

function closeProfile() {
  document.getElementById('profileModal').classList.remove('active');
}

function switchProfileTab(tab) {
  document.querySelectorAll('.p-tab').forEach(b => b.classList.remove('active'));
  document.querySelectorAll('.profile-content').forEach(c => c.classList.add('hidden'));

  const tabs = ['favorites', 'orders', 'edit'];
  const idx = tabs.indexOf(tab);
  document.querySelectorAll('.p-tab')[idx]?.classList.add('active');
  document.getElementById(`profile${capitalize(tab)}`).classList.remove('hidden');

  if (tab === 'favorites') renderProfileFavorites();
  if (tab === 'orders') renderProfileOrders();
}

function capitalize(s) { return s.charAt(0).toUpperCase() + s.slice(1); }

function renderProfileFavorites() {
  const container = document.getElementById('profileFavorites');
  const favIds = currentUser?.favorites || [];
  const favCars = cars.filter(c => favIds.includes(c.id));

  if (!favCars.length) {
    container.innerHTML = '<p style="color:var(--text-muted);text-align:center;padding:24px">Hali sevimli avtomobil yo\'q</p>';
    return;
  }

  container.innerHTML = favCars.map(car => {
    const src = getCarImg(car);
    return `
    <div style="display:flex;align-items:center;gap:12px;padding:12px;border-bottom:1px solid var(--border)">
      <div style="width:48px;height:36px;flex-shrink:0;border-radius:4px;overflow:hidden;background:var(--bg-secondary)">
        ${src
          ? `<img src="${src}" alt="${car.fullName}" style="width:100%;height:100%;object-fit:cover" onerror="this.outerHTML='<div style=\\'text-align:center;line-height:36px\\'>🚗</div>'" />`
          : '<div style="text-align:center;line-height:36px">🚗</div>'
        }
      </div>
      <div style="flex:1">
        <strong style="font-size:0.9rem">${car.fullName}</strong>
        <div style="font-size:0.8rem;color:var(--accent)">${formatPrice(car.price)} so'm</div>
      </div>
      <button class="btn-order" style="padding:8px 14px;font-size:0.8rem" onclick="bookCar(${car.id});closeProfile()">Buyurtma</button>
    </div>
  `}).join('');
}

function renderProfileOrders() {
  const container = document.getElementById('profileOrders');
  const userOrders = currentUser?.orders || [];

  if (!userOrders.length) {
    container.innerHTML = '<p style="color:var(--text-muted);text-align:center;padding:24px">Hali buyurtma yo\'q</p>';
    return;
  }

  container.innerHTML = userOrders.slice().reverse().map(o => `
    <div class="order-row">
      <strong>${o.car}</strong>
      <span>${o.date} • ${o.time} • <span style="color:var(--success)">${o.status}</span></span>
    </div>
  `).join('');
}

function saveProfile() {
  const name = document.getElementById('editName').value.trim();
  const surname = document.getElementById('editSurname').value.trim();
  if (!name || !surname) { notify('Ism va familyani kiriting', 'error'); return; }

  currentUser.name = name;
  currentUser.surname = surname;
  localStorage.setItem('bb_user', JSON.stringify(currentUser));

  const users = JSON.parse(localStorage.getItem('bb_users') || '[]');
  const idx = users.findIndex(u => u.id === currentUser.id);
  if (idx !== -1) { users[idx] = currentUser; localStorage.setItem('bb_users', JSON.stringify(users)); }

  document.getElementById('profileName').textContent = `${name} ${surname}`;
  updateProfileBtn();
  notify('✅ Profil yangilandi', 'success');
}

/* =============================================
   CHATBOT
   ============================================= */
function toggleChat() {
  document.getElementById('chatbotWindow').classList.toggle('open');
}

function sendChat() {
  const input = document.getElementById('chatInput');
  const msg = input.value.trim();
  if (!msg) return;

  const messages = document.getElementById('chatMessages');
  messages.innerHTML += `<div class="chat-msg user">${escapeHtml(msg)}</div>`;
  input.value = '';

  setTimeout(() => {
    const response = CHAT_RESPONSES[Math.floor(Math.random() * CHAT_RESPONSES.length)];
    messages.innerHTML += `<div class="chat-msg bot">${response}</div>`;
    messages.scrollTop = messages.scrollHeight;
  }, 600);

  messages.scrollTop = messages.scrollHeight;
}

function escapeHtml(s) {
  return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
}

/* =============================================
   ADMIN PANEL
   ============================================= */
function openAdmin() {
  const modal = document.getElementById('adminModal');
  if (isAdminLogged) {
    document.getElementById('adminLoginDiv').classList.add('hidden');
    document.getElementById('adminPanelDiv').classList.remove('hidden');
    renderAdminDashboard();
  } else {
    document.getElementById('adminLoginDiv').classList.remove('hidden');
    document.getElementById('adminPanelDiv').classList.add('hidden');
  }
  modal.classList.add('active');
}

function closeAdmin() {
  document.getElementById('adminModal').classList.remove('active');
}

function adminLogin() {
  const login = document.getElementById('adminLogin').value;
  const pass = document.getElementById('adminPass').value;
  if (login === 'admin' && pass === 'bb2024') {
    isAdminLogged = true;
    document.getElementById('adminLoginDiv').classList.add('hidden');
    document.getElementById('adminPanelDiv').classList.remove('hidden');
    switchAdminTab('dashboard');
    notify('✅ Admin panelga xush kelibsiz', 'success');
  } else {
    notify('Login yoki parol xato', 'error');
  }
}

function adminLogout() {
  isAdminLogged = false;
  closeAdmin();
  notify('Admin paneldan chiqdingiz', 'success');
}

function switchAdminTab(tab) {
  document.querySelectorAll('.a-tab').forEach(b => b.classList.remove('active'));
  document.querySelectorAll('.admin-content').forEach(c => c.classList.add('hidden'));

  const tabs = ['dashboard','cars','orders','add'];
  const idx = tabs.indexOf(tab);
  document.querySelectorAll('.a-tab')[idx]?.classList.add('active');
  document.getElementById(`admin${capitalize(tab)}`).classList.remove('hidden');

  if (tab === 'dashboard') renderAdminDashboard();
  if (tab === 'cars') renderAdminCars();
  if (tab === 'orders') renderAdminOrders();
}

function renderAdminDashboard() {
  const el = document.getElementById('adminDashboard');
  el.innerHTML = `
    <div class="stats-grid">
      <div class="stat-card">
        <div class="stat-n">${cars.length}</div>
        <div class="stat-l">Jami avtomobil</div>
      </div>
      <div class="stat-card">
        <div class="stat-n">${orders.length}</div>
        <div class="stat-l">Buyurtmalar</div>
      </div>
      <div class="stat-card">
        <div class="stat-n">${JSON.parse(localStorage.getItem('bb_users')||'[]').length}</div>
        <div class="stat-l">Foydalanuvchilar</div>
      </div>
    </div>
    <div style="margin-top:20px;padding:16px;background:var(--bg-card);border-radius:var(--radius-sm);border:1px solid var(--border)">
      <div style="font-size:0.85rem;color:var(--text-secondary);margin-bottom:4px">So'nggi yangilanish</div>
      <div style="font-size:0.9rem">${new Date().toLocaleString('uz')}</div>
    </div>
  `;
}

function renderAdminCars() {
  const el = document.getElementById('adminCars');
  el.innerHTML = cars.map(car => {
    const src = getCarImg(car);
    return `
    <div class="admin-car-row">
      <div style="width:40px;height:30px;border-radius:4px;overflow:hidden;background:var(--bg-secondary);flex-shrink:0">
        ${src
          ? `<img src="${src}" alt="${car.fullName}" style="width:100%;height:100%;object-fit:cover" onerror="this.outerHTML='<div style=\\'text-align:center;line-height:30px;font-size:14px\\'>🚗</div>'" />`
          : '<div style="text-align:center;line-height:30px;font-size:14px">🚗</div>'
        }
      </div>
      <span>${car.fullName}</span>
      <span class="price">${formatPrice(car.price)} so'm</span>
      <button class="btn-delete" onclick="deleteCar(${car.id})">O'chirish</button>
    </div>
  `}).join('') || '<p style="color:var(--text-muted)">Avtomobil yo\'q</p>';
}

function renderAdminOrders() {
  const el = document.getElementById('adminOrders');
  el.innerHTML = orders.slice().reverse().map(o => `
    <div class="order-row">
      <strong>${o.car} — ${o.name}</strong>
      <span>${o.phone} • ${o.date} ${o.time} • <span style="color:var(--success)">${o.status}</span></span>
    </div>
  `).join('') || '<p style="color:var(--text-muted)">Buyurtma yo\'q</p>';
}

function deleteCar(carId) {
  if (!confirm('Ushbu avtomobilni o\'chirmoqchimisiz?')) return;
  cars = cars.filter(c => c.id !== carId);
  localStorage.setItem('bb_cars', JSON.stringify(cars));
  renderAdminCars();
  filterCars();
  notify('Avtomobil o\'chirildi', 'success');
}

function addCar() {
  const name = document.getElementById('addName').value.trim();
  const brand = document.getElementById('addBrand').value.trim();
  const price = parseInt(document.getElementById('addPrice').value);
  const year = parseInt(document.getElementById('addYear').value);
  const engine = document.getElementById('addEngine').value.trim();
  const fuel = document.getElementById('addFuel').value;
  const type = document.getElementById('addType').value;
  const imgUrl = document.getElementById('addImgUrl') ? document.getElementById('addImgUrl').value.trim() : '';

  if (!name || !brand || !price || !year || !engine) {
    notify('Barcha majburiy maydonlarni to\'ldiring', 'error');
    return;
  }

  const newCar = {
    id: Date.now(), name, brand, fullName: `${brand} ${name}`,
    type, price, year, engine, fuel,
    img: imgUrl || '',
    colors: ['#FFFFFF','#1a1a1a','#C0C0C0'],
    colorNames: ['Oq','Qora','Kumush'],
    badge: 'new', km: '0 km', power: '—'
  };

  cars.push(newCar);
  localStorage.setItem('bb_cars', JSON.stringify(cars));

  ['addName','addBrand','addPrice','addYear','addEngine'].forEach(id => {
    document.getElementById(id).value = '';
  });
  if (document.getElementById('addImgUrl')) document.getElementById('addImgUrl').value = '';

  renderAdminCars();
  filterCars();
  notify(`✅ ${newCar.fullName} qo'shildi!`, 'success');
}

/* =============================================
   CLOSE MODALS ON OVERLAY CLICK
   ============================================= */
document.querySelectorAll('.modal-overlay').forEach(overlay => {
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) overlay.classList.remove('active');
  });
});

/* =============================================
   INIT
   ============================================= */
function init() {
  renderCars(cars);
  renderFAQ();
  calcCredit();
  updateProfileBtn();

  const priceRange = document.getElementById('priceFilter');
  const pct = ((priceRange.value - priceRange.min) / (priceRange.max - priceRange.min)) * 100;
  priceRange.style.background = `linear-gradient(to right, var(--accent) ${pct}%, var(--border) ${pct}%)`;
}

document.addEventListener('DOMContentLoaded', init);