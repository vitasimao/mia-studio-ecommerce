<template>
  <main class="mx-auto max-w-[1280px] px-6 sm:px-12">
    <section aria-label="Contacto Mía Studio" class="pt-4 pb-12">
      <!-- Encabezado -->
      <p class="text-[10px] tracking-[0.18em] uppercase text-[#8A8A88]">
        Contacto · Estudio &amp; Consultas
      </p>

      <h1 class="mt-3 max-w-[640px] text-[22px] font-normal leading-[1.35] tracking-[0.01em] text-[#1C1C1C] sm:text-[26px]">
        Consultas sobre obras disponibles, envíos o proyectos de espacio.
      </h1>

      <!-- Grilla editorial de 12 columnas -->
      <div class="mt-14 grid grid-cols-1 gap-12 border-t border-[#E4E4E2] pt-12 lg:grid-cols-12 lg:gap-16">
        <!-- Columna izquierda: Obra destacada, datos del estudio y canales directos (5 cols) -->
        <div class="lg:col-span-5 space-y-10">
          <!-- Obra en sección de Contacto -->
          <div>
            <RouterLink :to="`/obra/${featuredArtwork.id}`" class="group block">
              <div class="overflow-hidden bg-[#EDEDEB]">
                <img
                  :src="featuredArtwork.image"
                  :alt="featuredArtwork.title"
                  class="aspect-[4/4.2] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                  loading="lazy"
                />
              </div>

              <div class="mt-3.5 flex items-baseline justify-between gap-4">
                <div>
                  <h2 class="text-[13px] font-normal text-[#1C1C1C] transition-opacity group-hover:opacity-65">
                    {{ featuredArtwork.title }}
                  </h2>
                  <p class="mt-0.5 text-[11px] text-[#8A8A88]">
                    {{ featuredArtwork.technique }}
                  </p>
                </div>
                <span class="shrink-0 text-[12px] text-[#2A2A2A]">
                  {{ featuredArtwork.price }}
                </span>
              </div>
            </RouterLink>
          </div>

          <div class="border-t border-[#E4E4E2] pt-8">
            <h2 class="text-[10px] font-normal tracking-[0.16em] uppercase text-[#8A8A88]">
              Correo del estudio
            </h2>
            <p class="mt-3 text-[14px] text-[#1C1C1C]">
              <a
                href="mailto:hola@miastudio.com"
                class="underline underline-offset-4 transition-opacity hover:opacity-60"
              >
                hola@miastudio.com
              </a>
            </p>
            <p class="mt-2 text-[12px] leading-[1.65] text-[#6E6E6C]">
              Respondemos habitualmente dentro de 24 a 48 horas hábiles.
            </p>
          </div>

          <div class="border-t border-[#E4E4E2] pt-8">
            <h2 class="text-[10px] font-normal tracking-[0.16em] uppercase text-[#8A8A88]">
              Taller &amp; Entregas
            </h2>
            <p class="mt-3 text-[13px] leading-[1.7] text-[#2A2A2A]">
              Santiago, Chile
            </p>
            <p class="mt-1.5 text-[12px] leading-[1.65] text-[#6E6E6C]">
              Visitas de taller con cita previa. Envíos nacionales e internacionales con embalaje de conservación a medida.
            </p>
          </div>

          <div class="border-t border-[#E4E4E2] pt-8">
            <h2 class="text-[10px] font-normal tracking-[0.16em] uppercase text-[#8A8A88]">
              Archivo &amp; Redes
            </h2>
            <ul class="mt-3 space-y-2 text-[12px] text-[#2A2A2A]">
              <li>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="transition-opacity hover:opacity-50"
                >
                  Instagram — @miastudio
                </a>
              </li>
              <li>
                <a
                  href="https://pinterest.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="transition-opacity hover:opacity-50"
                >
                  Pinterest — @miasimao
                </a>
              </li>
            </ul>
          </div>
        </div>

        <!-- Columna derecha: Formulario de contacto silencioso (7 cols) -->
        <div class="lg:col-span-7">
          <form @submit.prevent="handleSubmit" class="space-y-5">
            <div class="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label for="contact-name" class="block text-[10px] tracking-[0.14em] uppercase text-[#6E6E6C]">
                  Nombre
                </label>
                <input
                  id="contact-name"
                  v-model="form.name"
                  type="text"
                  required
                  placeholder="Tu nombre"
                  class="mt-2 w-full border border-[#D8D8D5] bg-transparent px-3.5 py-2.5 text-[12px] text-[#1C1C1C] placeholder-[#A3A3A0] focus:border-[#1C1C1C] focus:outline-none"
                />
              </div>

              <div>
                <label for="contact-email" class="block text-[10px] tracking-[0.14em] uppercase text-[#6E6E6C]">
                  Correo electrónico
                </label>
                <input
                  id="contact-email"
                  v-model="form.email"
                  type="email"
                  required
                  placeholder="correo@ejemplo.com"
                  class="mt-2 w-full border border-[#D8D8D5] bg-transparent px-3.5 py-2.5 text-[12px] text-[#1C1C1C] placeholder-[#A3A3A0] focus:border-[#1C1C1C] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label for="contact-subject" class="block text-[10px] tracking-[0.14em] uppercase text-[#6E6E6C]">
                Motivo de consulta
              </label>
              <select
                id="contact-subject"
                v-model="form.subject"
                class="mt-2 w-full border border-[#D8D8D5] bg-[#F8F8F7] px-3.5 py-2.5 text-[12px] text-[#1C1C1C] focus:border-[#1C1C1C] focus:outline-none"
              >
                <option value="obra-disponible">Consulta sobre una obra del catálogo</option>
                <option value="envio-embalaje">Cotización de envío o embalaje especial</option>
                <option value="arquitectura-interiorismo">Proyecto de interiorismo / galería</option>
                <option value="otro">Otra consulta</option>
              </select>
            </div>

            <div>
              <label for="contact-message" class="block text-[10px] tracking-[0.14em] uppercase text-[#6E6E6C]">
                Mensaje
              </label>
              <textarea
                id="contact-message"
                v-model="form.message"
                rows="5"
                required
                placeholder="Escribe aquí tu mensaje..."
                class="mt-2 w-full border border-[#D8D8D5] bg-transparent px-3.5 py-2.5 text-[12px] text-[#1C1C1C] placeholder-[#A3A3A0] focus:border-[#1C1C1C] focus:outline-none"
              />
            </div>

            <div class="pt-1 flex flex-wrap items-center gap-4">
              <button
                type="submit"
                class="bg-[#1C1C1C] px-7 py-3.5 text-[11px] tracking-[0.18em] uppercase text-[#F8F8F7] transition-opacity hover:opacity-85"
              >
                Enviar mensaje
              </button>

              <p v-if="sent" class="text-[12px] text-[#4A4A48]">
                Mensaje listo. Si lo prefieres, puedes escribir directo a
                <a href="mailto:hola@miastudio.com" class="underline">hola@miastudio.com</a>.
              </p>
            </div>
          </form>
        </div>
      </div>
    </section>
  </main>
</template>

<script setup>
import { computed, reactive, ref } from 'vue'
import { artworks } from '../data/artworks'

// Selecciona una obra serena y equilibrada del catálogo (puedes cambiar el id cuando gustes)
const featuredArtwork = computed(() => {
  return artworks.find((item) => item.id === 'velo-en-pizarra-i') || artworks[0]
})

const form = reactive({
  name: '',
  email: '',
  subject: 'obra-disponible',
  message: ''
})

const sent = ref(false)

function handleSubmit() {
  sent.value = true
}
</script>