<script setup>
import { computed, ref } from 'vue'

const activeCategory = ref('Semua')
const searchQuery = ref('')

const categories = ['Semua', 'iPhone', 'MacBook', 'iPad']

const products = [
  {
    name: 'iPhone 13',
    detail: '128 GB · Midnight',
    category: 'iPhone',
    condition: 'Kondisi pilihan',
    price: 'Rp 6.750.000',
    image: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?auto=format&fit=crop&w=900&q=85',
    alt: 'iPhone dengan tampilan layar penuh',
  },
  {
    name: 'iPhone 14 Pro',
    detail: '256 GB · Space Black',
    category: 'iPhone',
    condition: 'Kondisi pilihan',
    price: 'Rp 11.900.000',
    image: 'https://images.unsplash.com/photo-1678685888221-cda773a3dcdb?auto=format&fit=crop&w=900&q=85',
    alt: 'Smartphone premium berwarna gelap',
  },
  {
    name: 'MacBook Air M1',
    detail: '8 GB · 256 GB SSD',
    category: 'MacBook',
    condition: 'Kondisi pilihan',
    price: 'Rp 9.250.000',
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=900&q=85',
    alt: 'Laptop tipis terbuka di atas meja',
  },
  {
    name: 'MacBook Pro 14”',
    detail: 'M1 Pro · 512 GB SSD',
    category: 'MacBook',
    condition: 'Kondisi pilihan',
    price: 'Rp 18.500.000',
    image: 'https://images.unsplash.com/photo-1516387938699-a93567ec168e?auto=format&fit=crop&w=900&q=85',
    alt: 'Laptop untuk produktivitas dan pekerjaan kreatif',
  },
  {
    name: 'iPad Air 5',
    detail: '64 GB · Wi-Fi',
    category: 'iPad',
    condition: 'Kondisi pilihan',
    price: 'Rp 7.100.000',
    image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=900&q=85',
    alt: 'Tablet dengan layar besar',
  },
  {
    name: 'iPad Pro 11”',
    detail: '128 GB · Wi-Fi',
    category: 'iPad',
    condition: 'Kondisi pilihan',
    price: 'Rp 10.800.000',
    image: 'https://images.unsplash.com/photo-1561154464-82e9adf32764?auto=format&fit=crop&w=900&q=85',
    alt: 'Tablet tipis untuk bekerja dan hiburan',
  },
]

const filteredProducts = computed(() => products.filter((product) => {
  const matchesCategory = activeCategory.value === 'Semua' || product.category === activeCategory.value
  const matchesSearch = `${product.name} ${product.detail}`.toLowerCase().includes(searchQuery.value.toLowerCase().trim())
  return matchesCategory && matchesSearch
}))
</script>

<template>
  <main class="min-h-screen overflow-hidden bg-[#090909] text-[#f2f2f2] selection:bg-white selection:text-black">
    <header class="sticky top-0 z-50 border-b border-white/[0.08] bg-[#090909]/90 backdrop-blur-xl">
      <nav class="mx-auto flex h-[76px] w-[min(1200px,calc(100%-40px))] items-center justify-between" aria-label="Navigasi utama">
        <a class="flex items-center gap-3" href="#beranda" aria-label="PointSpaceGadget, beranda">
          <span class="grid size-9 place-items-center border border-white/25 text-sm font-semibold tracking-[-2px]">PS</span>
          <span class="text-[13px] font-semibold tracking-[0.12em]">POINTSPACE<span class="font-normal text-[#858585]">GADGET</span></span>
        </a>
        <div class="hidden items-center gap-9 text-[12px] tracking-wide text-[#a4a4a4] md:flex">
          <a class="transition hover:text-white" href="#tentang">Tentang</a>
          <a class="transition hover:text-white" href="#katalog">Katalog</a>
          <a class="transition hover:text-white" href="#layanan">Layanan</a>
        </div>
        <a class="border border-white/30 px-4 py-2.5 text-[11px] tracking-wide transition hover:bg-white hover:text-black" href="#katalog">Lihat koleksi <span aria-hidden="true">↗</span></a>
      </nav>
    </header>

    <section id="beranda" class="relative isolate mx-auto grid min-h-[650px] w-[min(1200px,calc(100%-40px))] items-center gap-12 py-20 md:min-h-[690px] md:grid-cols-[0.92fr_1.08fr] md:py-24">
      <div class="relative z-10 max-w-[560px]">
        <p class="mb-7 flex items-center gap-3 text-[10px] font-medium tracking-[0.28em] text-[#9b9b9b]"><span class="h-px w-8 bg-white/60"></span> GADGET PILIHAN, NILAI LEBIH BAIK</p>
        <h1 class="font-[Manrope,sans-serif] text-[clamp(48px,7vw,88px)] leading-[0.99] font-medium tracking-[-0.075em]">Teknologi<br />yang <span class="text-[#777]">menemani.</span></h1>
        <p class="mt-7 max-w-[440px] text-[14px] leading-7 text-[#a3a3a3] md:text-[15px]">Temukan iPhone, MacBook, dan iPad second pilihan yang siap mendukung keseharianmu. Setiap unit punya cerita, dan kesempatan baru untuk digunakan.</p>
        <div class="mt-9 flex flex-wrap items-center gap-5">
          <a class="group inline-flex items-center gap-8 bg-[#f0f0f0] px-5 py-4 text-[11px] font-semibold tracking-wide text-black transition hover:bg-white" href="#katalog">Jelajahi katalog <span class="text-base transition group-hover:translate-x-1">→</span></a>
          <a class="text-[11px] tracking-wide text-[#999] transition hover:text-white" href="#tentang">Kenali PointSpaceGadget <span aria-hidden="true">↗</span></a>
        </div>
        <div class="mt-16 flex gap-12 border-t border-white/10 pt-6">
          <div><p class="text-xl font-light tracking-tight">01<span class="text-[#777]">.</span></p><p class="mt-1 text-[9px] tracking-[0.2em] text-[#777]">PILIHAN GADGET</p></div>
          <div><p class="text-xl font-light tracking-tight">SECOND<span class="text-[#777]">.</span></p><p class="mt-1 text-[9px] tracking-[0.2em] text-[#777]">LEBIH BERNILAI</p></div>
          <div><p class="text-xl font-light tracking-tight">FOR YOU<span class="text-[#777]">.</span></p><p class="mt-1 text-[9px] tracking-[0.2em] text-[#777]">DIPILIH DENGAN CERMAT</p></div>
        </div>
      </div>

      <div class="relative mx-auto h-[420px] w-full max-w-[590px] md:h-[520px]">
        <div class="absolute inset-[8%_6%] border border-white/[0.08]"></div>
        <div class="absolute inset-[15%_13%] border border-white/[0.06]"></div>
        <div class="absolute inset-0 bg-[radial-gradient(ellipse_at_55%_50%,#ffffff12,transparent_58%)]"></div>
        <img class="absolute right-[7%] top-[7%] h-[78%] w-[72%] object-cover object-center grayscale" src="https://images.unsplash.com/photo-1512499617640-c74ae3a79d37?auto=format&fit=crop&w=1200&q=90" alt="Koleksi gadget premium dengan nuansa monokrom" />
        <div class="absolute right-[7%] top-[7%] h-[78%] w-[72%] bg-gradient-to-t from-black/60 via-transparent to-black/10"></div>
        <div class="absolute bottom-[10%] left-0 max-w-[230px] border border-white/15 bg-[#101010]/90 p-4 backdrop-blur">
          <p class="text-[9px] tracking-[0.2em] text-[#929292]">POINTSPACE SELECTION</p>
          <p class="mt-2 text-sm font-medium">Pilihan cerdas, untuk langkah berikutnya.</p>
        </div>
        <p class="absolute right-0 bottom-[13%] [writing-mode:vertical-rl] text-[9px] tracking-[0.25em] text-[#8c8c8c]">EST. FOR EVERYDAY</p>
      </div>
    </section>

    <div class="border-y border-white/[0.08] bg-[#101010]">
      <div class="mx-auto grid w-[min(1200px,calc(100%-40px))] grid-cols-2 divide-x divide-white/10 md:grid-cols-4">
        <div class="px-4 py-6 md:px-8"><p class="text-[9px] tracking-[0.18em] text-[#777]">TEMUKAN</p><p class="mt-2 text-sm">iPhone pilihan</p></div>
        <div class="px-4 py-6 md:px-8"><p class="text-[9px] tracking-[0.18em] text-[#777]">TEMUKAN</p><p class="mt-2 text-sm">MacBook andalan</p></div>
        <div class="border-t border-white/10 px-4 py-6 md:border-t-0 md:px-8"><p class="text-[9px] tracking-[0.18em] text-[#777]">TEMUKAN</p><p class="mt-2 text-sm">iPad serbaguna</p></div>
        <div class="border-t border-white/10 px-4 py-6 md:border-t-0 md:px-8"><p class="text-[9px] tracking-[0.18em] text-[#777]">PILIH DENGAN</p><p class="mt-2 text-sm">Lebih tenang</p></div>
      </div>
    </div>

    <section id="tentang" class="mx-auto grid w-[min(1200px,calc(100%-40px))] gap-10 py-24 md:grid-cols-[0.8fr_1.2fr] md:py-32">
      <div>
        <p class="text-[10px] tracking-[0.25em] text-[#858585]">01 — TENTANG KAMI</p>
        <h2 class="mt-5 max-w-[360px] font-[Manrope,sans-serif] text-4xl leading-tight font-medium tracking-[-0.06em] md:text-5xl">Gadget hebat<br /><span class="text-[#777]">tak harus baru.</span></h2>
      </div>
      <div class="max-w-[620px] self-end md:justify-self-end">
        <p class="text-[15px] leading-8 text-[#b2b2b2]">PointSpaceGadget hadir untuk mempertemukan gadget berkualitas dengan pemilik berikutnya. Kami berfokus pada jual beli iPhone, MacBook, dan iPad second—memberi lebih banyak pilihan untuk mendapatkan teknologi yang kamu butuhkan.</p>
        <p class="mt-5 text-[13px] leading-7 text-[#777]">Kami percaya memilih perangkat bekas bisa menjadi keputusan yang cerdas. Karena itu, kami ingin menghadirkan pengalaman mencari gadget yang terasa jelas, nyaman, dan sesuai kebutuhan.</p>
      </div>
    </section>

    <section id="katalog" class="border-y border-white/[0.08] bg-[#101010] py-20 md:py-28">
      <div class="mx-auto w-[min(1200px,calc(100%-40px))]">
        <div class="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <p class="text-[10px] tracking-[0.25em] text-[#858585]">02 — KATALOG</p>
            <h2 class="mt-4 font-[Manrope,sans-serif] text-4xl font-medium tracking-[-0.06em] md:text-5xl">Temukan <span class="text-[#777]">pilihanmu.</span></h2>
            <p class="mt-4 text-sm text-[#858585]">Lihat beberapa unit pilihan dari PointSpaceGadget.</p>
          </div>
          <label class="flex w-full items-center gap-3 border-b border-white/20 pb-3 text-[#888] md:w-[240px]">
            <span aria-hidden="true">⌕</span>
            <input v-model="searchQuery" class="w-full bg-transparent text-xs text-white outline-none placeholder:text-[#777]" type="search" placeholder="Cari model gadget" aria-label="Cari model gadget" />
          </label>
        </div>

        <div class="mt-9 flex flex-wrap gap-2" aria-label="Filter kategori produk">
          <button v-for="category in categories" :key="category" class="border px-4 py-2.5 text-[10px] tracking-wide transition" :class="activeCategory === category ? 'border-white bg-white text-black' : 'border-white/15 text-[#999] hover:border-white/50 hover:text-white'" type="button" @click="activeCategory = category">{{ category }}</button>
        </div>

        <div v-if="filteredProducts.length" class="mt-8 grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          <article v-for="(product, index) in filteredProducts" :key="product.name" class="group">
            <div class="relative aspect-[4/4.5] overflow-hidden bg-[#1b1b1b]">
              <img class="h-full w-full object-cover grayscale transition duration-700 group-hover:scale-[1.04] group-hover:grayscale-0" :src="product.image" :alt="product.alt" loading="lazy" />
              <span class="absolute top-4 left-4 border border-white/20 bg-black/50 px-3 py-2 text-[9px] tracking-[0.12em] backdrop-blur">{{ product.condition }}</span>
              <span class="absolute right-4 bottom-4 text-[10px] tracking-[0.15em] text-white/75">0{{ index + 1 }}</span>
            </div>
            <div class="flex items-start justify-between gap-4 pt-5">
              <div><p class="text-[9px] tracking-[0.2em] text-[#777]">{{ product.category.toUpperCase() }}</p><h3 class="mt-2 text-base font-medium">{{ product.name }}</h3><p class="mt-1 text-xs text-[#858585]">{{ product.detail }}</p></div>
              <span class="mt-5 shrink-0 text-right text-xs text-[#d1d1d1]">{{ product.price }}</span>
            </div>
            <a class="mt-5 flex items-center justify-between border-t border-white/15 pt-3 text-[10px] tracking-wide text-[#9b9b9b] transition group-hover:text-white" href="#kontak">Tanyakan unit <span class="text-base">↗</span></a>
          </article>
        </div>
        <p v-else class="mt-16 border-t border-white/10 py-12 text-center text-sm text-[#888]">Belum ada produk yang cocok dengan pencarianmu.</p>
        <p class="mt-8 text-[10px] leading-5 text-[#666]">Informasi dan harga produk pada katalog ini merupakan contoh tampilan dan dapat disesuaikan dengan ketersediaan unit.</p>
      </div>
    </section>

    <section id="layanan" class="mx-auto w-[min(1200px,calc(100%-40px))] py-24 md:py-32">
      <div class="grid gap-12 md:grid-cols-[0.8fr_1.2fr]">
        <div><p class="text-[10px] tracking-[0.25em] text-[#858585]">03 — CARA KAMI</p><h2 class="mt-5 max-w-[360px] font-[Manrope,sans-serif] text-4xl leading-tight font-medium tracking-[-0.06em] md:text-5xl">Transaksi yang<br /><span class="text-[#777]">terasa mudah.</span></h2></div>
        <div class="grid gap-0 sm:grid-cols-3">
          <div class="border-t border-white/20 py-5 sm:pr-5"><p class="text-[10px] text-[#777]">01 / PILIH</p><h3 class="mt-7 text-sm font-medium">Kenali kebutuhanmu</h3><p class="mt-3 text-xs leading-6 text-[#818181]">Jelajahi berbagai pilihan perangkat dan temukan yang paling sesuai.</p></div>
          <div class="border-t border-white/20 py-5 sm:px-5"><p class="text-[10px] text-[#777]">02 / TANYAKAN</p><h3 class="mt-7 text-sm font-medium">Dapatkan informasi</h3><p class="mt-3 text-xs leading-6 text-[#818181]">Hubungi kami untuk detail unit, kondisi, dan ketersediaan terbaru.</p></div>
          <div class="border-t border-white/20 py-5 sm:pl-5"><p class="text-[10px] text-[#777]">03 / MILIKI</p><h3 class="mt-7 text-sm font-medium">Lanjutkan dengan yakin</h3><p class="mt-3 text-xs leading-6 text-[#818181]">Pilih perangkat yang tepat dan mulai perjalanan barunya bersamamu.</p></div>
        </div>
      </div>
    </section>

    <section id="kontak" class="border-y border-white/[0.08] bg-[#111]">
      <div class="mx-auto flex w-[min(1200px,calc(100%-40px))] flex-col justify-between gap-8 py-12 md:flex-row md:items-center md:py-16">
        <div><p class="text-[10px] tracking-[0.25em] text-[#858585]">PUNYA PERTANYAAN?</p><h2 class="mt-3 font-[Manrope,sans-serif] text-3xl font-medium tracking-[-0.05em]">Mari cari gadget yang tepat.</h2></div>
        <p class="max-w-[360px] text-sm leading-6 text-[#888]">Hubungi PointSpaceGadget untuk menanyakan pilihan unit dan informasi produk yang tersedia.</p>
      </div>
    </section>

    <footer class="mx-auto flex w-[min(1200px,calc(100%-40px))] flex-col justify-between gap-5 py-8 text-[10px] tracking-wide text-[#777] sm:flex-row sm:items-center">
      <a class="text-[11px] font-semibold tracking-[0.12em] text-[#d7d7d7]" href="#beranda">POINTSPACE<span class="font-normal text-[#777]">GADGET</span></a>
      <span>© {{ new Date().getFullYear() }} PointSpaceGadget. All rights reserved.</span>
      <a class="transition hover:text-white" href="#beranda">Kembali ke atas ↑</a>
    </footer>
  </main>
</template>
