<template>
  <main class="mx-auto max-w-[1280px] px-6 sm:px-12">
    <section aria-label="Términos y condiciones" class="pt-6 pb-20">
      <div class="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-20 items-start">
        <!-- Columna izquierda: Imagen editorial + resumen en líneas mínimas -->
        <div class="lg:col-span-5 space-y-6">
          <div class="overflow-hidden bg-[#EDEDEB]">
            <img
              :src="termsImage"
              alt="Condiciones de adquisición y uso en Mía Studio"
              class="aspect-[4/5] w-full object-cover"
              loading="lazy"
            />
          </div>

          <div class="flex items-baseline justify-between border-t border-[#E4E4E2] pt-4 text-[11px] text-[#6E6E6C]">
            <span class="tracking-[0.14em] uppercase">Titular</span>
            <span class="text-[#1C1C1C]">Mía Studio · Chile</span>
          </div>

          <div class="flex items-baseline justify-between border-t border-[#E4E4E2] pt-4 text-[11px] text-[#6E6E6C]">
            <span class="tracking-[0.14em] uppercase">Actualización</span>
            <span class="text-[#1C1C1C]">2026</span>
          </div>

          <div class="flex items-baseline justify-between border-t border-[#E4E4E2] pt-4 text-[11px] text-[#6E6E6C]">
            <span class="tracking-[0.14em] uppercase">Moneda</span>
            <span class="text-[#1C1C1C]">CLP / según cotización</span>
          </div>
        </div>

        <!-- Columna derecha: Título breve + Acordeones limpios -->
        <div class="lg:col-span-7 lg:pt-2">
          <p class="text-[10px] tracking-[0.2em] uppercase text-[#8A8A88]">
            Información legal · Términos
          </p>

          <h1 class="mt-3 max-w-[520px] text-[24px] font-normal leading-[1.3] text-[#1C1C1C] sm:text-[28px]">
            Condiciones de adquisición, autoría y uso del sitio.
          </h1>

          <p class="mt-4 max-w-[480px] text-[13px] leading-[1.75] text-[#6E6E6C]">
            Al explorar el catálogo, solicitar un encargo o adquirir una pieza de Mía Studio, aceptas estas condiciones básicas de trabajo y resguardo.
          </p>

          <!-- Acordeones minimalistas -->
          <div class="mt-12 max-w-[540px] divide-y divide-[#E4E4E2] border-t border-b border-[#E4E4E2]">
            <div v-for="(item, index) in terms" :key="item.id" class="py-5">
              <button
                type="button"
                @click="toggle(index)"
                class="flex w-full items-center justify-between gap-4 text-left text-[11px] tracking-[0.16em] uppercase text-[#1C1C1C] transition-opacity hover:opacity-65"
              >
                <span>{{ item.title }}</span>
                <span class="text-[15px] font-light text-[#6E6E6C]">
                  {{ openIndex === index ? '−' : '+' }}
                </span>
              </button>

              <p
                v-if="openIndex === index"
                class="mt-4 pr-6 text-[13px] leading-[1.8] text-[#6E6E6C]"
              >
                {{ item.body }}
              </p>
            </div>
          </div>

          <!-- Cierre y enlaces -->
          <div class="mt-12 flex flex-wrap items-center gap-8">
            <RouterLink
              to="/contacto"
              class="bg-[#1C1C1C] px-8 py-3.5 text-[10px] tracking-[0.2em] uppercase text-[#F8F8F7] transition-opacity hover:opacity-80"
            >
              Consultar al estudio
            </RouterLink>

            <RouterLink
              to="/#obras"
              class="text-[10px] tracking-[0.18em] uppercase text-[#6E6E6C] transition-colors hover:text-[#1C1C1C]"
            >
              Volver a obras →
            </RouterLink>
          </div>
        </div>
      </div>
    </section>
  </main>
</template>

<script setup>
import { computed, ref } from 'vue'
import { artworks } from '../data/artworks'

// Usa temporalmente una obra del catálogo hasta sumar una foto propia
const termsImage = computed(() => artworks[4]?.image || artworks[0]?.image || '')

const openIndex = ref(0)

const terms = [
  {
    id: 'obras-precios',
    title: '01 · Disponibilidad, precios y encargos',
    body: 'Las piezas del catálogo están sujetas a disponibilidad real al momento de confirmar el pedido. Los valores publicados no incluyen necesariamente costos de despacho o embalaje especial, los cuales se confirman antes del envío.'
  },
  {
    id: 'autoria',
    title: '02 · Propiedad intelectual y derechos de autor',
    body: 'La adquisición de una obra física otorga su propiedad material, pero los derechos de autor, reproducción, uso comercial e imagen permanecen en Mía Studio. Las fotografías y textos del sitio no pueden reproducirse sin autorización previa.'
  },
  {
    id: 'proceso',
    title: '03 · Representación visual y oficio manual',
    body: 'Procuramos fidelidad en cada registro fotográfico; sin embargo, el tono, la textura y la absorción de luz pueden variar levemente según la pantalla y la naturaleza orgánica de cada pieza elaborada a mano.'
  },
  {
    id: 'legislacion',
    title: '04 · Modificaciones y jurisdicción',
    body: 'Mía Studio puede actualizar estos términos cuando lo requiera la operación del sitio. Cualquier consulta o acuerdo comercial se rige por la normativa vigente en Chile. Contacto: hola@miastudio.com.'
  }
]

function toggle(index) {
  openIndex.value = openIndex.value === index ? null : index
}
</script>