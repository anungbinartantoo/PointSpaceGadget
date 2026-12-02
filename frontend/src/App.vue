<script setup>
import { ref } from 'vue'

const apiStatus = ref('Belum diperiksa')

async function checkApi() {
  apiStatus.value = 'Memeriksa...'

  try {
    const response = await fetch('/api/health')
    if (!response.ok) throw new Error('API tidak merespons')
    const data = await response.json()
    apiStatus.value = `${data.app}: API ${data.status}, database ${data.database}`
  } catch {
    apiStatus.value = 'Belum terhubung. Pastikan API dan PostgreSQL berjalan.'
  }
}
</script>

<template>
  <main class="min-h-screen bg-[#101522] text-[#f5f7fb]">
    <div class="mx-auto flex min-h-screen w-[min(1120px,calc(100%-40px))] flex-col md:w-[min(1120px,calc(100%-64px))]">
    <nav class="flex h-[82px] items-center justify-between border-b border-white/10" aria-label="Navigasi utama">
      <a class="flex items-center gap-3 font-bold tracking-tight" href="/" aria-label="PointSpaceGadget beranda">
        <span class="grid size-[34px] place-items-center rounded-[11px] bg-[#91f0c2] text-lg text-[#101522]">P</span>
        <span>PointSpace<span class="font-medium text-[#9ba6ba]">Gadget</span></span>
      </a>
      <a class="text-sm text-[#c2cad7]" href="#tentang">Tentang kami <span class="text-[#91f0c2]" aria-hidden="true">↗</span></a>
    </nav>

    <section class="grid flex-1 items-center gap-8 py-16 md:grid-cols-2 md:gap-9 md:py-20" id="tentang">
      <div class="max-w-[510px]">
        <p class="flex items-center gap-2 text-[10px] font-bold tracking-[2px] text-[#91f0c2]"><span class="size-[7px] rounded-full bg-[#91f0c2]"></span> COMPANY PROFILE</p>
        <h1 class="my-7 font-[Manrope,sans-serif] text-[clamp(42px,5vw,66px)] leading-[1.12] font-bold tracking-[-3px]">Teknologi tepat,<br /><span class="text-[#91f0c2]">untuk setiap titik.</span></h1>
        <p class="max-w-[440px] text-[15px] leading-[1.8] text-[#9ba6ba]">
          Selamat datang di PointSpaceGadget. Kami sedang menyiapkan ruang digital
          untuk mengenal lebih dekat solusi gadget dan teknologi kami.
        </p>
        <button class="mt-6 rounded-md bg-[#91f0c2] px-[18px] py-[14px] text-[13px] font-bold text-[#101522] transition hover:-translate-y-0.5 hover:bg-[#a7f5d0]" type="button" @click="checkApi">
          Cek koneksi backend <span class="ml-4 text-lg" aria-hidden="true">→</span>
        </button>
        <p class="min-h-5 text-[11px] text-[#7f8ba1]" role="status">{{ apiStatus }}</p>
      </div>

      <div class="relative grid min-h-[350px] place-items-center overflow-hidden" aria-hidden="true">
        <div class="absolute size-[320px] rounded-full bg-[#91f0c2]/[0.05] blur-sm"></div>
        <div class="absolute h-[180px] w-[430px] rotate-[-30deg] rounded-[50%] border border-[#91f0c2]/[0.13]"></div>
        <div class="absolute h-[130px] w-[360px] rotate-[42deg] rounded-[50%] border border-[#91f0c2]/[0.09]"></div>
        <div class="relative z-10 h-[290px] w-[220px] rotate-[-7deg] rounded-[22px] border border-white/20 bg-gradient-to-br from-[#252d3c] to-[#151b28] p-3 shadow-[0_32px_80px_#0008]">
          <div class="flex h-[14px] items-center gap-[5px] px-1"><i class="size-1 rounded-full bg-slate-500"></i><i class="size-1 rounded-full bg-slate-500"></i><i class="size-1 rounded-full bg-slate-500"></i></div>
          <div class="flex h-[245px] flex-col items-center justify-center rounded-[13px] border border-white/5 bg-[#101522]">
            <div class="font-[Manrope,sans-serif] text-[73px] font-extrabold tracking-[-8px]">P<span class="text-[#91f0c2]">.</span></div>
            <div class="mt-5 h-1 w-[75px] rounded bg-[#91f0c2]/70"></div>
            <div class="mt-2 h-1 w-[45px] rounded bg-white/20"></div>
          </div>
        </div>
        <div class="absolute top-[40px] right-2 z-20 rounded-lg border border-white/10 bg-[#1c2432] px-4 py-3 font-bold shadow-xl">01 <span class="ml-1 text-[9px] tracking-widest text-[#9ba6ba]">POINT</span></div>
        <div class="absolute bottom-[38px] left-2 z-20 flex items-center gap-2 rounded-lg border border-white/10 bg-[#1c2432] px-4 py-3 text-[9px] tracking-widest text-[#c2cad7] shadow-xl"><span class="size-1.5 rounded-full bg-[#91f0c2]"></span> SPACE FOR IDEAS</div>
      </div>
    </section>

    <footer class="flex min-h-[74px] flex-col justify-center gap-2 border-t border-white/10 text-[11px] text-[#778398] sm:flex-row sm:items-center sm:justify-between">
      <span>© {{ new Date().getFullYear() }} PointSpaceGadget</span>
      <span>Ruang untuk teknologi yang lebih dekat.</span>
    </footer>
    </div>
  </main>
</template>
