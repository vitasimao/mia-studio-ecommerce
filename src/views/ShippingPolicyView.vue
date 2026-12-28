<template>
  <main class="mx-auto max-w-[1280px] px-6 sm:px-12">
    <section aria-label="Política de envíos" class="pt-6 pb-20">
      <div class="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-20 items-start">
        <!-- Columna izquierda: Imagen editorial + resumen en líneas mínimas -->
        <div class="lg:col-span-5 space-y-6">
          <div class="overflow-hidden bg-[#EDEDEB]">
            <img
              :src="shippingImage"
              alt="Preparación y embalaje de obra en Mía Studio"
              class="aspect-[4/5] w-full object-cover"
              loading="lazy"
            />
          </div>

          <div class="flex items-baseline justify-between border-t border-[#E4E4E2] pt-4 text-[11px] text-[#6E6E6C]">
            <span class="tracking-[0.14em] uppercase">Piezas en stock</span>
            <span class="text-[#1C1C1C]">3 a 5 días hábiles</span>
          </div>

          <div class="flex items-baseline justify-between border-t border-[#E4E4E2] pt-4 text-[11px] text-[#6E6E6C]">
            <span class="tracking-[0.14em] uppercase">Obras por encargo</span>
            <span class="text-[#1C1C1C]">Según plazo de taller</span>
          </div>

          <div class="flex items-baseline justify-between border-t border-[#E4E4E2] pt-4 text-[11px] text-[#6E6E6C]">
            <span class="tracking-[0.14em] uppercase">Cobertura</span>
            <span class="text-[#1C1C1C]">Chile e internacional</span>
          </div>
        </div>

        <!-- Columna derecha: Título breve + Acordeones limpios -->
        <div class="lg:col-span-7 lg:pt-2">
          <p class="text-[10px] tracking-[0.2em] uppercase text-[#8A8A88]">
            Información legal · Envíos
          </p>

          <h1 class="mt-3 max-w-[520px] text-[24px] font-normal leading-[1.3] text-[#1C1C1C] sm:text-[28px]">
            Embalaje de resguardo y despacho desde Chile.
          </h1>

          <p class="mt-4 max-w-[480px] text-[13px] leading-[1.75] text-[#6E6E6C]">
            Cada mosaico, relieve o escultura se protege por capas según su peso, materialidad y fragilidad antes de salir del estudio.
          </p>

          <!-- Acordeones minimalistas -->
          <div class="mt-12 max-w-[540px] divide-y divide-[#E4E4E2] border-t border-b border-[#E4E4E2]">
            <div v-for="(item, index) in policies" :key="item.id" class="py-5">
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
              Consultar por un envío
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

// Usa temporalmente una obra real del catálogo (puedes cambiarla por una foto de embalaje después)
const shippingImage = computed(() => artworks[1]?.image || artworks[0]?.image || '')

// El primer punto parte abierto para dar contexto sin recargar
const openIndex = ref(0)

const policies = [
  {
    id: 'tiempos',
    title: '01 · Tiempos de preparación y despacho',
    body: 'Las piezas en stock se despachan en 3 a 5 días hábiles tras la confirmación. En obras por encargo o cerámica con tiempos de secado y cocción, la fecha se coordina según los plazos de taller.'
  },
  {
    id: 'embalaje',
    title: '02 · Embalaje y manipulación',
    body: 'Protegemos cada obra con capas amortiguantes y estructuras rígidas a medida. Te recomendamos abrir el paquete sobre una superficie plana y conservar el embalaje hasta revisar la pieza.'
  },
  {
    id: 'cobertura',
    title: '03 · Cobertura y retiro en taller',
    body: 'Realizamos envíos dentro de Chile y despachos internacionales según formato y peso. Para piezas de gran escala o esculturas delicadas, el transporte o retiro con cita previa se coordina de forma directa.'
  },
  {
    id: 'recepcion',
    title: '04 · Recepción y daños en tránsito',
    body: 'Si al recibir tu pedido notas algún daño visible en el embalaje o en la obra, registra fotografías claras dentro de las primeras 48 horas y escríbenos a hola@miastudio.com para revisar el caso.'
  }
]

function toggle(index) {
  openIndex.value = openIndex.value === index ? null : index
}
</script>