<script setup>
import { computed, ref } from 'vue'

const activeCategory = ref('Semua')
const searchQuery = ref('')
const modal = ref(null)
const selectedProduct = ref(null)
const selectedImage = ref('')
const contactSent = ref(false)
const contactForm = ref({ name: '', phone: '', message: '' })
const adminEmail = ref(localStorage.getItem('pointspace_admin_email') || '')
const adminToken = ref(localStorage.getItem('pointspace_admin_token') || '')
const adminError = ref('')
const adminLoading = ref(false)
const adminTab = ref('ringkasan')
const loginForm = ref({ email: '', password: '' })
const isAdmin = computed(() => Boolean(adminToken.value))
const categories = ['Semua', 'iPhone', 'MacBook', 'iPad', 'Aksesori']
const products = [
  { name: 'MacBook Air M1 Gold', detail: '2020 · 8 GB · Battery Health 78%', category: 'MacBook', price: 'Hubungi untuk harga', image: '/products/IMG_3064.jpeg', gallery: ['/products/IMG_3062.jpeg', '/products/IMG_3065.jpeg', '/products/IMG_3064.jpeg', '/products/IMG_3056.jpeg', '/products/IMG_3054.jpeg', '/products/IMG_3050.jpeg', '/products/IMG_3057.jpeg', '/products/IMG_3059.jpeg', '/products/IMG_3061.jpeg'] },
  { name: 'MacBook Air M1 Silver', detail: '2020 · 8 GB · Battery Health 71%', category: 'MacBook', price: 'Hubungi untuk harga', image: '/products/IMG_3030.jpeg', gallery: ['/products/IMG_3030.jpeg', '/products/IMG_3031.jpeg', '/products/IMG_3034.jpeg', '/products/IMG_3036.jpeg', '/products/IMG_3037.jpeg', '/products/IMG_3047.jpeg', '/products/IMG_3049.jpeg'] },
  { name: 'iPhone Midnight', detail: '128 GB · Box tersedia · Kondisi teruji', category: 'iPhone', price: 'Hubungi untuk harga', image: '/products/IMG_0607.jpeg', gallery: ['/products/IMG_0607.jpeg', '/products/IMG_2660.jpeg', '/products/IMG_2661.jpeg', '/products/IMG_2662.jpeg', '/products/IMG_2663.jpeg'] },
  { name: 'iPad mini', detail: 'Wi-Fi · Warna abu-abu · Dengan box', category: 'iPad', price: 'Hubungi untuk harga', image: '/products/IMG_2875.jpeg', gallery: ['/products/IMG_2874.jpeg', '/products/IMG_2875.jpeg', '/products/IMG_2876.jpeg', '/products/IMG_2877.jpeg', '/products/IMG_2878.jpeg', '/products/IMG_2879.jpeg'] },
  { name: 'iPad', detail: 'Wi-Fi · Dengan box · Kondisi teruji', category: 'iPad', price: 'Hubungi untuk harga', image: '/products/IMG_2612.jpeg', gallery: ['/products/IMG_2612.jpeg', '/products/IMG_2613.jpeg'] },
  { name: 'Keyboard Case iPad', detail: 'Keyboard case hitam · Kondisi baik', category: 'Aksesori', price: 'Hubungi untuk harga', image: '/products/IMG_2682.jpeg', gallery: ['/products/IMG_2682.jpeg', '/products/IMG_2683.jpeg', '/products/IMG_2689.jpeg'] },
]
const filteredProducts = computed(() => products.filter((product) => {
  const categoryMatch = activeCategory.value === 'Semua' || product.category === activeCategory.value
  const queryMatch = `${product.name} ${product.detail}`.toLowerCase().includes(searchQuery.value.toLowerCase().trim())
  return categoryMatch && queryMatch
}))

function selectCategory(category) {
  activeCategory.value = category
  document.querySelector('#katalog')?.scrollIntoView({ behavior: 'smooth' })
}

function openProduct(product) {
  selectedProduct.value = product
  selectedImage.value = product.image
  modal.value = 'product'
}

function openContact(product = null) {
  selectedProduct.value = product
  contactSent.value = false
  modal.value = 'contact'
}

function openWhatsApp(product) {
  const message = `Halo PointSpaceGadget, saya tertarik dengan produk ini:\n\nProduk: ${product.name}\nKategori: ${product.category}\nDetail: ${product.detail}\nHarga: ${product.price}\n\nApakah unit ini masih tersedia? Mohon info kondisi lengkap dan cara pembeliannya.`
  window.open(`https://wa.me/628213929385?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer')
}

function submitContact() {
  contactSent.value = true
  const message = `Halo PointSpaceGadget, saya ${contactForm.value.name}. ${contactForm.value.message} Nomor saya: ${contactForm.value.phone}`
  window.open(`https://wa.me/628213929385?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer')
}

function closeModal() {
  modal.value = null
  selectedProduct.value = null
  selectedImage.value = ''
}

function openAdmin() {
  adminError.value = ''
  modal.value = isAdmin.value ? 'dashboard' : 'adminLogin'
}

async function loginAdmin() {
  adminError.value = ''
  adminLoading.value = true
  try {
    const response = await fetch('/api/admin/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(loginForm.value),
    })
    const data = await response.json()
    if (!response.ok) throw new Error(data.message || 'Login admin gagal.')
    adminToken.value = data.token
    adminEmail.value = data.admin.email
    localStorage.setItem('pointspace_admin_token', data.token)
    localStorage.setItem('pointspace_admin_email', data.admin.email)
    loginForm.value = { email: '', password: '' }
    modal.value = 'dashboard'
  } catch (error) {
    adminError.value = error.message
  } finally {
    adminLoading.value = false
  }
}

function logoutAdmin() {
  adminToken.value = ''
  adminEmail.value = ''
  localStorage.removeItem('pointspace_admin_token')
  localStorage.removeItem('pointspace_admin_email')
  modal.value = null
}
</script>

<template>
  <main>
    <div class="top-strip"><strong>Bisa COD area Jogja dan sekitarnya</strong></div>
    <header class="site-header">
      <nav class="nav-shell">
        <a class="brand" href="#beranda" aria-label="Point Space Gadget"><img class="logo-image" src="/point-space-gadget-logo.jpg" alt="Point Space Gadget" /></a>
        <label class="search-bar"><span>⌕</span><input v-model="searchQuery" type="search" placeholder="Cari MacBook, iPhone, iPad..." /></label>
        <div class="nav-actions"><button type="button" @click="modal = 'cart'">🛒</button><button type="button" class="avatar" @click="openAdmin">A</button><button type="button" class="desktop-only" @click="openAdmin">{{ isAdmin ? 'ADMIN' : 'ARYA' }}</button></div>
      </nav>
      <div class="nav-links"><a class="active" href="#beranda">⌂ Beranda</a><a href="#katalog">ϟ Pilihan Terbaru</a><a href="#katalog">▧ Katalog</a><a href="#layanan">⇄ Tukar Tambah</a><a href="#katalog">▣ Semua Barang</a><a href="#katalog">▣ Barang Baru</a><a href="#katalog">◌ Second</a><a href="#layanan">♧ Aksesori</a></div>
    </header>

    <section id="beranda" class="hero section-shell">
      <div class="hero-copy"><span class="eyebrow-pill">● MacBook Air M1 · Siap Dipinang</span><h1>Jual Beli<br /><em>dan Tukar</em><br /><strong>Tambah Dengan<br />Harga Terbaik.</strong></h1><p>Nyari iPhone, MacBook, atau iPad tanpa harus menebak-nebak kondisinya? Kami bantu pilihkan unit yang jujur, teruji, dan cocok dipakai untuk kerja maupun kuliah.</p><div class="hero-buttons"><a class="button primary" href="#katalog">Lihat Unit yang Ada <span>→</span></a><a class="button secondary" href="#layanan">↻ Tanya Tukar Tambah</a></div><div class="trust-row"><span>♢ Kondisi Dijelaskan</span><span>◉ Bisa Cek Unit</span><span>▥ Siap untuk Kantor</span></div></div>
      <div class="hero-visual"><div class="glow"></div><img src="/gadget-hero.png" alt="Koleksi laptop, tablet, dan smartphone" /><span class="floating-note">UNIT PILIHAN<br /><b>Siap dipakai hari ini</b></span></div>
    </section>

    <div class="ticker"><div class="ticker-track"><div>HARGA TERBAIK</div><div>• LEGALITAS B2B</div><div>• PASTI ORIGINAL 100%</div><div>• RATING 4,8 DARI 70+ ULASAN GOOGLE MAPS</div><div>• UNIT BARU GARANSI RESMI DISTRIBUTOR</div><div aria-hidden="true">HARGA TERBAIK</div><div aria-hidden="true">• LEGALITAS B2B</div><div aria-hidden="true">• PASTI ORIGINAL 100%</div><div aria-hidden="true">• RATING 4,8 DARI 70+ ULASAN GOOGLE MAPS</div><div aria-hidden="true">• UNIT BARU GARANSI RESMI DISTRIBUTOR</div></div></div>

    <section id="katalog" class="catalog section-shell"><div class="section-heading"><div><span class="eyebrow">UNIT SECOND PILIHAN · SUDAH KAMI CEK</span><h2>Barangnya ada. Kondisinya kami jelaskan.</h2></div><button class="text-link" type="button" @click="selectCategory('Semua')">Lihat semua unit →</button></div><div class="filters"><button v-for="category in categories" :key="category" :class="{ selected: activeCategory === category }" @click="activeCategory = category">{{ category }}</button></div><div class="product-grid"><article v-for="product in filteredProducts" :key="product.name" class="product-card"><button class="product-open" type="button" @click="openProduct(product)"><div class="product-image"><span>SECOND · GRADE A</span><img :src="product.image" :alt="product.name" loading="lazy" /></div><div class="product-info"><div><small>{{ product.category }}</small><h3>{{ product.name }}</h3><p>{{ product.detail }}</p></div><strong>{{ product.price }}</strong></div></button><button class="product-link" type="button" @click="openWhatsApp(product)">Chat WhatsApp tentang unit ini →</button></article></div><p v-if="!filteredProducts.length" class="empty-state">Unit dengan kata kunci itu belum tersedia. Coba cari model lain.</p></section>

    <section id="layanan" class="why section-shell"><div class="section-heading centered"><div><span class="eyebrow">KENAPA BELI DI POINTSPACE?</span><h2>Belanja gadget tanpa<br /><em>feeling-feeling-an.</em></h2></div></div><div class="benefit-grid"><article><span>♢</span><h3>Harga langsung dari kami</h3><p>Tidak ada harga yang sengaja dinaikkan untuk menutup biaya marketplace. Kami kasih angka yang wajar sejak awal.</p></article><article><span>✓</span><h3>Kondisi bukan rahasia</h3><p>Unit second kami cek, kami foto, dan kami jelaskan. Kalau ada minus, kamu tahu sebelum datang atau transfer.</p></article><article><span>↻</span><h3>Bisa tukar tambah</h3><p>Gadget lama masih bagus? Bawa atau kirim detailnya. Kami bantu hitungkan supaya upgrade terasa lebih ringan.</p></article></div></section>
    <section id="promo" class="categories-section"><div class="section-shell"><span class="eyebrow centered-label">CARI SESUAI KEBUTUHAN</span><h2 class="center-title">Mulai dari cara kamu memakai gadget.</h2><div class="category-cards"><button class="category-card mac" type="button" @click="selectCategory('MacBook')"><span>BUAT KERJA &amp; KULIAH</span><h3>MacBook</h3><p>Untuk ngetik, desain, sampai dibawa meeting.</p><b>Lihat MacBook →</b></button><button class="category-card phone" type="button" @click="selectCategory('iPhone')"><span>SELALU DIBAWA</span><h3>iPhone</h3><p>Kamera, komunikasi, dan kerja harian.</p><b>Lihat iPhone →</b></button><button class="category-card tablet" type="button" @click="selectCategory('iPad')"><span>LAYAR LEBIH LUAS</span><h3>iPad</h3><p>Enak buat catatan, belajar, dan hiburan.</p><b>Lihat iPad →</b></button></div></div></section>
    <section id="kontak" class="cta section-shell"><div><span class="eyebrow">MASIH BINGUNG PILIH YANG MANA?</span><h2>Ceritakan kebutuhanmu.<br /><em>Kami bantu carikan.</em></h2><p>Sebutkan budget dan pemakaianmu. Nanti kami rekomendasikan unit yang masuk akal, bukan yang paling mahal.</p></div><div class="hero-buttons"><button class="button primary" type="button" @click="selectCategory('Semua')">Lihat Unit yang Ada →</button><button class="button secondary" type="button" @click="openContact()">Ngobrol dengan Kami</button></div></section>
    <footer><div class="section-shell footer-grid"><div><a class="brand" href="#beranda" aria-label="Point Space Gadget"><img class="logo-image" src="/point-space-gadget-logo.jpg" alt="Point Space Gadget" /></a><p>Tempat cari gadget yang enak diajak ngobrol: unitnya jelas, harganya masuk, dan bisa ditanya sampai paham.</p></div><div><b>LIHAT-LIHAT</b><a href="#katalog">Semua Produk</a><a href="#katalog">MacBook</a><a href="#katalog">iPhone</a></div><div><b>BANTUAN</b><a href="#layanan">Cara Kami Bekerja</a><a href="#layanan">Tukar Tambah</a><a href="#kontak">Tanya Unit</a></div><div><b>DATANG &amp; NGOBROL</b><a href="https://wa.me/628213929385" target="_blank" rel="noreferrer">WhatsApp</a><a href="mailto:gadgetstorevenus@gmail.com">Email</a><a href="#kontak">Jogja</a></div></div><div class="copyright section-shell">© {{ new Date().getFullYear() }} PointSpaceGadget. Gadget yang pas, tanpa cerita yang dibuat-buat.</div></footer>
    <a class="whatsapp" href="https://wa.me/628213929385" target="_blank" rel="noreferrer" aria-label="Hubungi via WhatsApp">⌕</a>
    <div v-if="modal" class="modal-backdrop" role="presentation" @click.self="closeModal">
      <section class="modal-card" role="dialog" aria-modal="true">
        <button class="modal-close" type="button" aria-label="Tutup" @click="closeModal">×</button>
        <template v-if="modal === 'product' && selectedProduct">
          <img class="modal-product-image" :src="selectedImage" :alt="selectedProduct.name" /><div class="product-gallery"><button v-for="image in selectedProduct.gallery" :key="image" type="button" :class="{ selected: selectedImage === image }" @click="selectedImage = image"><img :src="image" :alt="`${selectedProduct.name} foto detail`" /></button></div>
          <span class="eyebrow">{{ selectedProduct.category }} · SECOND GRADE A</span>
          <h2>{{ selectedProduct.name }}</h2><p class="modal-muted">{{ selectedProduct.detail }}</p><strong class="modal-price">{{ selectedProduct.price }}</strong>
          <p class="modal-copy">Unit ini bisa dicek langsung. Klik tombol di bawah untuk menanyakan stok, kondisi terakhir, dan pilihan pengiriman.</p><button class="modal-action" type="button" @click="openWhatsApp(selectedProduct)">Chat WhatsApp tentang unit ini</button>
        </template>
        <template v-else-if="modal === 'contact'">
          <span class="eyebrow">HUBUNGI POINTSPACEGADGET</span><h2>{{ selectedProduct ? `Tanyakan ${selectedProduct.name}` : 'Mari ngobrol soal gadget.' }}</h2>
          <p v-if="contactSent" class="success-message">Pesanmu sudah dicatat. Hubungi kami lewat WhatsApp untuk balasan lebih cepat.</p>
          <form v-else class="contact-form" @submit.prevent="submitContact"><label>Nama<input v-model="contactForm.name" required placeholder="Nama kamu" /></label><label>Nomor WhatsApp<input v-model="contactForm.phone" required type="tel" placeholder="08xxxxxxxxxx" /></label><label>Pesan<textarea v-model="contactForm.message" required rows="3" :placeholder="selectedProduct ? `Saya tertarik dengan ${selectedProduct.name}...` : 'Saya sedang mencari gadget untuk...'" /></label><button class="modal-action" type="submit">Kirim permintaan</button></form>
        </template>
        <template v-else-if="modal === 'cart'"><span class="eyebrow">KERANJANG</span><h2>Belum ada unit di sini.</h2><p class="modal-copy">PointSpaceGadget masih menggunakan sistem konsultasi langsung supaya pilihan unit dan kondisinya bisa dikonfirmasi lebih dulu.</p><button class="modal-action" type="button" @click="openContact()">Mulai konsultasi</button></template>
        <template v-else-if="modal === 'adminLogin'"><span class="eyebrow">AREA ADMIN</span><h2>Masuk ke dashboard.</h2><p class="modal-copy">Kelola katalog dan pantau permintaan pelanggan dari satu tempat.</p><form class="contact-form" @submit.prevent="loginAdmin"><label>Email admin<input v-model="loginForm.email" required type="email" placeholder="admin@pointspacegadget.id" /></label><label>Password<input v-model="loginForm.password" required type="password" placeholder="Masukkan password" /></label><p v-if="adminError" class="error-message">{{ adminError }}</p><button class="modal-action" type="submit">{{ adminLoading ? 'Memeriksa...' : 'Masuk dashboard' }}</button></form></template>
        <template v-else-if="modal === 'dashboard'"><div class="dashboard-head"><div><span class="eyebrow">DASHBOARD ADMIN</span><h2>Halo, {{ adminEmail.split('@')[0] }}.</h2></div><button class="logout-button" type="button" @click="logoutAdmin">Keluar</button></div><div class="dashboard-tabs"><button :class="{ active: adminTab === 'ringkasan' }" type="button" @click="adminTab = 'ringkasan'">Ringkasan</button><button :class="{ active: adminTab === 'katalog' }" type="button" @click="adminTab = 'katalog'">Katalog</button><button :class="{ active: adminTab === 'pesan' }" type="button" @click="adminTab = 'pesan'">Pesan Masuk</button></div><div v-if="adminTab === 'ringkasan'" class="dashboard-stats"><article><strong>{{ products.length }}</strong><span>Produk aktif</span></article><article><strong>0</strong><span>Pesan baru</span></article><article><strong>Online</strong><span>Status toko</span></article></div><div v-else-if="adminTab === 'katalog'" class="dashboard-list"><div v-for="product in products" :key="product.name"><span>{{ product.name }}<small>{{ product.category }} · {{ product.detail }}</small></span><b>{{ product.price }}</b></div></div><div v-else class="dashboard-empty">Belum ada pesan baru. Pesan dari pelanggan akan tampil di sini.</div></template>
        <template v-else><span class="eyebrow">AKUN POINTSPACE</span><h2>Halo, Arya.</h2><p class="modal-copy">Masuk ke dashboard untuk mengelola katalog dan melihat pesan pelanggan.</p><button class="modal-action" type="button" @click="openAdmin">Buka area admin</button></template>
      </section>
    </div>
  </main>
</template>

<style scoped>
.nav-actions button,.text-link,.product-open,.product-link,.category-card{font:inherit;border:0;cursor:pointer}.nav-actions button{background:transparent;color:#fff;padding:0}.nav-actions .avatar{border-radius:50%;background:#7edfea;padding:7px 9px}.text-link{background:transparent;color:#4e5964;font-size:10px;font-weight:700}.product-open{display:block;width:100%;padding:0;text-align:left;background:#fff}.product-link{display:block;width:calc(100% - 26px);margin:0 13px;padding:10px 0;text-align:left;border-top:1px solid #edf1f5;background:#fff;color:#2186db;font-size:9px;font-weight:700}.category-card{text-align:left}.modal-backdrop{position:fixed;inset:0;z-index:30;display:grid;place-items:center;padding:20px;background:#0b111acc;backdrop-filter:blur(6px)}.modal-card{position:relative;width:min(460px,100%);max-height:90vh;overflow:auto;border-radius:18px;background:#fff;padding:30px;color:#132840;box-shadow:0 20px 70px #0008}.modal-close{position:absolute;right:16px;top:12px;border:0;background:transparent;color:#6b7d8d;font-size:28px;cursor:pointer}.modal-card h2{font:800 26px/1.15 'Manrope',sans-serif;letter-spacing:-.05em;margin:10px 0}.modal-product-image{width:100%;height:180px;object-fit:cover;border-radius:12px;margin-bottom:18px}.modal-muted{margin:0;color:#8397a8;font-size:12px}.modal-price{display:block;color:#273f58;font-size:18px;margin-top:14px}.modal-copy{color:#71859a;font-size:12px;line-height:1.7}.modal-action{width:100%;margin-top:18px;border:0;border-radius:24px;padding:13px 18px;background:linear-gradient(100deg,#17191c,#777d84);color:#fff;font-size:11px;font-weight:700;cursor:pointer}.contact-form{display:grid;gap:13px;margin-top:20px}.contact-form label{display:grid;gap:6px;color:#52687b;font-size:10px;font-weight:700}.contact-form input,.contact-form textarea{width:100%;resize:vertical;border:1px solid #dce6ee;border-radius:9px;padding:10px 12px;outline:0;color:#1c334b;font-size:12px}.contact-form input:focus,.contact-form textarea:focus{border-color:#747c84;box-shadow:0 0 0 3px #747c8418}.success-message{border-radius:10px;background:#eef8f1;color:#287b49;padding:14px;font-size:12px;line-height:1.6}.category-card{color:#172a3e!important;transition:transform .25s ease,box-shadow .25s ease,border-color .25s ease;border:1px solid #e3eaf0;box-shadow:0 8px 20px #19324b0d}.category-card:after{background:#fff!important}.category-card span{color:#687888!important}.category-card p{color:#718396!important}.category-card b{color:#344b61}.category-card:hover{transform:translateY(-8px);border-color:#aebbc7;box-shadow:0 18px 35px #19324b1c}.category-card:active{transform:translateY(-2px) scale(.985);box-shadow:0 5px 12px #19324b18}.cta{background:#fff!important;color:#172a3e!important;border:1px solid #e3eaf0;box-shadow:0 14px 35px #19324b12}.cta .eyebrow{color:#5b6875}.cta p{color:#718396}.cta .button.primary{background:linear-gradient(100deg,#17191c,#777d84);color:#fff}.cta .button.secondary{background:#fff;color:#344b61}.button,.filters button,.modal-action,.nav-actions button{transition:transform .18s ease,box-shadow .18s ease}.button:hover,.filters button:hover,.modal-action:hover{transform:translateY(-2px);box-shadow:0 8px 16px #19324b1c}.button:active,.filters button:active,.modal-action:active,.nav-actions button:active{transform:translateY(1px) scale(.97);box-shadow:none}.product-card{transition:transform .25s ease,box-shadow .25s ease}.product-card:hover{transform:translateY(-5px);box-shadow:0 16px 30px #19324b18}.benefit-grid article{transition:transform .25s ease,box-shadow .25s ease}.benefit-grid article:hover{transform:translateY(-5px);box-shadow:0 14px 28px #19324b12}
.nav-actions button{position:relative;top:0;transition:transform .2s ease,box-shadow .2s ease,background .2s ease}.nav-actions button:hover{transform:translateY(-3px);text-shadow:0 4px 10px #0006}.nav-actions button:active{transform:translateY(2px) scale(.95);text-shadow:none}.nav-links a{display:inline-block;transition:transform .2s ease,background .2s ease,box-shadow .2s ease}.nav-links a:hover{transform:translateY(-3px);background:#ffffff22;border-radius:18px;box-shadow:0 5px 12px #0002}.nav-links a:active{transform:translateY(2px) scale(.94);box-shadow:none}.dashboard-head{display:flex;align-items:flex-start;justify-content:space-between;gap:16px}.logout-button{border:1px solid #dce5ec;border-radius:18px;background:#fff;color:#65798a;padding:8px 12px;font-size:10px;cursor:pointer}.dashboard-tabs{display:flex;gap:7px;border-bottom:1px solid #e8eef3;margin:22px 0 18px}.dashboard-tabs button{border:0;background:transparent;color:#7890a2;font-size:10px;padding:9px 10px;cursor:pointer}.dashboard-tabs button.active{color:#1e3349;border-bottom:2px solid #58616a;font-weight:700}.dashboard-stats{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}.dashboard-stats article{display:grid;gap:6px;border-radius:11px;background:#f5f8fa;padding:14px}.dashboard-stats strong{font:800 20px 'Manrope';color:#263d53}.dashboard-stats span{font-size:9px;color:#8295a5}.dashboard-list{display:grid;gap:8px}.dashboard-list>div{display:flex;align-items:center;justify-content:space-between;gap:12px;border:1px solid #e5edf2;border-radius:9px;padding:11px 12px;font-size:11px}.dashboard-list small{display:block;color:#8497a7;font-size:9px;margin-top:4px}.dashboard-list b{font-size:10px;white-space:nowrap}.dashboard-empty{border-radius:10px;background:#f5f8fa;color:#8295a5;font-size:11px;line-height:1.7;padding:18px}.error-message{margin:0;border-radius:8px;background:#fff0f0;color:#bb4d4d;padding:9px;font-size:10px}
.ticker{display:block;overflow:hidden}.ticker-track{display:flex;gap:38px;width:max-content;padding-right:38px;animation:pointspace-marquee 28s linear infinite}.ticker-track>div{flex-shrink:0;white-space:nowrap}.ticker:hover .ticker-track{animation-play-state:paused}@keyframes pointspace-marquee{from{transform:translateX(0)}to{transform:translateX(-50%)}}
.product-gallery{display:flex;gap:7px;overflow:auto;padding:2px 0 13px}.product-gallery button{flex:0 0 52px;height:52px;border:2px solid transparent;border-radius:7px;background:#f3f6f8;padding:0;overflow:hidden;cursor:pointer}.product-gallery button.selected{border-color:#68727b}.product-gallery img{width:100%;height:100%;object-fit:cover}
</style>
