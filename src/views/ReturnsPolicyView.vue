<template>
  <main class="mx-auto max-w-[1280px] px-6 sm:px-12">
    <section aria-label="Política de devoluciones y cambios" class="pt-6 pb-20">
      <div class="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-20 items-start">
        <!-- Columna izquierda: Imagen editorial + resumen en líneas mínimas -->
        <div class="lg:col-span-5 space-y-6">
          <div class="overflow-hidden bg-[#EDEDEB]">
            <img
              :src="returnsImage"
              alt="Revisión y conservación de obra en Mía Studio"
              class="aspect-[4/5] w-full object-cover"
              loading="lazy"
            />
          </div>

          <div class="flex items-baseline justify-between border-t border-[#E4E4E2] pt-4 text-[11px] text-[#6E6E6C]">
            <span class="tracking-[0.14em] uppercase">Aviso de incidencia</span>
            <span class="text-[#1C1C1C]">Hasta 48 horas</span>
          </div>

          <div class="flex items-baseline justify-between border-t border-[#E4E4E2] pt-4 text-[11px] text-[#6E6E6C]">
            <span class="tracking-[0.14em] uppercase">Piezas a medida</span>
            <span class="text-[#1C1C1C]">Sin devolución</span>
          </div>

          <div class="flex items-baseline justify-between border-t border-[#E4E4E2] pt-4 text-[11px] text-[#6E6E6C]">
            <span class="tracking-[0.14em] uppercase">Estado de retorno</span>
            <span class="text-[#1C1C1C]">Embalaje original</span>
          </div>
        </div>

        <!-- Columna derecha: Título breve + Acordeones limpios -->
        <div class="lg:col-span-7 lg:pt-2">
          <p class="text-[10px] tracking-[0.2em] uppercase text-[#8A8A88]">
            Información legal · Devoluciones y cambios
          </p>

          <h1 class="mt-3 max-w-[520px] text-[24px] font-normal leading-[1.3] text-[#1C1C1C] sm:text-[28px]">
            Criterio de revisión, cambios y resguardo de obra.
          </h1>

          <p class="mt-4 max-w-[480px] text-[13px] leading-[1.75] text-[#6E6E6C]">
            Por la naturaleza artesanal de cada pieza, evaluamos cada caso de forma directa para proteger tanto la obra como tu experiencia de adquisición.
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
              Reportar o consultar
            </RouterLink>

            <RouterLink
              to="/politica-de-envios"
              class="text-[10px] tracking-[0.18em] uppercase text-[#6E6E6C] transition-colors hover:text-[#1C1C1C]"
            >
              Ver política de envíos →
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
const returnsImage = computed(() => artworks[3]?.image || artworks[0]?.image || '')

const openIndex = ref(0)

const policies = [
  {
    id: 'encargos',
    title: '01 · Obras por encargo y piezas únicas',
    body: 'Los mosaicos, relieves o esculturas realizadas a medida, así como las piezas intervenidas según requerimientos específicos, no admiten cambios ni devoluciones por preferencia estética una vez iniciada la producción.'
  },
  {
    id: 'danos',
    title: '02 · Daños durante el transporte',
    body: 'Si la obra llega con fisuras, desprendimientos o daños atribuibles al traslado, escríbenos a hola@miastudio.com dentro de las primeras 48 horas con fotografías del embalaje exterior, protecciones internas y pieza completa.'
  },
  {
    id: 'materia',
    title: '03 · Variaciones naturales de oficio',
    body: 'Pequeñas diferencias de tono, vetas, porosidad o textura en el gres, cal, yeso o pigmentos minerales apagados forman parte del proceso manual y no se consideran defectos.'
  },
  {
    id: 'gestion',
    title: '04 · Condiciones para un retorno',
    body: 'Cuando aplique revisión o cambio aprobado por el estudio, la obra debe devolverse sin uso, sin instalaciones previas y con su embalaje de resguardo original. Los costos logísticos se definen según el motivo del caso.'
  }
]

function toggle(index) {
  openIndex.value = openIndex.value === index ? null : index
}
</script>