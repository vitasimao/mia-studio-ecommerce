<template>
  <main class="mx-auto max-w-[1280px] px-6 sm:px-12">
    <section aria-label="Política de privacidad" class="pt-6 pb-20">
      <div class="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-20 items-start">
        <!-- Columna izquierda: Imagen editorial + resumen en líneas mínimas -->
        <div class="lg:col-span-5 space-y-6">
          <div class="overflow-hidden bg-[#EDEDEB]">
            <img
              :src="privacyImage"
              alt="Atmósfera de archivo y discreción en Mía Studio"
              class="aspect-[4/5] w-full object-cover"
              loading="lazy"
            />
          </div>

          <div class="flex items-baseline justify-between border-t border-[#E4E4E2] pt-4 text-[11px] text-[#6E6E6C]">
            <span class="tracking-[0.14em] uppercase">Estudio</span>
            <span class="text-[#1C1C1C]">Mía Studio · Chile</span>
          </div>

          <div class="flex items-baseline justify-between border-t border-[#E4E4E2] pt-4 text-[11px] text-[#6E6E6C]">
            <span class="tracking-[0.14em] uppercase">Finalidad</span>
            <span class="text-[#1C1C1C]">Consultas y reservas</span>
          </div>

          <div class="flex items-baseline justify-between border-t border-[#E4E4E2] pt-4 text-[11px] text-[#6E6E6C]">
            <span class="tracking-[0.14em] uppercase">Contacto</span>
            <span class="text-[#1C1C1C]">hola@miastudio.com</span>
          </div>
        </div>

        <!-- Columna derecha: Título breve + Acordeones limpios -->
        <div class="lg:col-span-7 lg:pt-2">
          <p class="text-[10px] tracking-[0.2em] uppercase text-[#8A8A88]">
            Información legal · Privacidad
          </p>

          <h1 class="mt-3 max-w-[520px] text-[24px] font-normal leading-[1.3] text-[#1C1C1C] sm:text-[28px]">
            Discreción en cada consulta y registro de obra.
          </h1>

          <p class="mt-4 max-w-[480px] text-[13px] leading-[1.75] text-[#6E6E6C]">
            Solicitamos únicamente los datos necesarios para responder encargos, coordinar despachos y mantener el archivo de tus adquisiciones.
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
              Escribir al estudio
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

// Usa temporalmente una obra del catálogo hasta sumar una foto propia de archivo
const privacyImage = computed(() => artworks[2]?.image || artworks[0]?.image || '')

const openIndex = ref(0)

const policies = [
  {
    id: 'datos',
    title: '01 · Datos que recopilamos',
    body: 'Nombre, correo electrónico, dirección de entrega cuando corresponda y notas de tu consulta o encargo. No pedimos información sensible ni almacenamos datos de tarjetas en el sitio.'
  },
  {
    id: 'uso',
    title: '02 · Uso y conservación',
    body: 'Empleamos tu información exclusivamente para responder mensajes, presupuestar piezas, gestionar envíos y conservar el historial de procedencia de la obra. No vendemos ni cedemos bases a terceros.'
  },
  {
    id: 'terceros',
    title: '03 · Servicios de soporte y despacho',
    body: 'Solo compartimos los datos estrictamente indispensables con operadores logísticos o plataformas de correo/cobro cuando es necesario para completar una entrega o atención solicitada.'
  },
  {
    id: 'derechos',
    title: '04 · Acceso, rectificación y baja',
    body: 'Puedes solicitar la actualización o eliminación de tus datos de contacto en cualquier momento escribiendo a hola@miastudio.com.'
  }
]

function toggle(index) {
  openIndex.value = openIndex.value === index ? null : index
}
</script>