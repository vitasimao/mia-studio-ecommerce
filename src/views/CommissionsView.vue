<template>
  <main class="mx-auto max-w-[1280px] px-6 sm:px-12">
    <section aria-label="Encargos" class="pt-6 pb-20">
      <div
        class="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-20 items-start"
      >
        <!-- Columna izquierda: Imagen editorial grande y datos mínimos -->
        <div class="lg:col-span-5 space-y-6">
          <div class="overflow-hidden bg-[#EDEDEB]">
            <img
              :src="commissionImage"
              alt="Proceso y materia en Mía Studio"
              class="aspect-[4/5] w-full object-cover"
              loading="lazy"
            />
          </div>

          <div
            class="flex items-baseline justify-between border-t border-[#E4E4E2] pt-4 text-[11px] text-[#6E6E6C]"
          >
            <span class="tracking-[0.14em] uppercase"
              >Pieza única · Mosaico / Relieve</span
            >
            <span class="text-[#1C1C1C]">3 a 6 semanas</span>
          </div>

          <div
            class="flex items-baseline justify-between border-t border-[#E4E4E2] pt-4 text-[11px] text-[#6E6E6C]"
          >
            <span class="tracking-[0.14em] uppercase"
              >Edición por molde · Cerámica</span
            >
            <span class="text-[#1C1C1C]">2 a 3 semanas</span>
          </div>
        </div>

        <!-- Columna derecha: Título breve + formulario abierto (sin cajas) -->
        <div class="lg:col-span-7 lg:pt-2">
          <p class="text-[10px] tracking-[0.2em] uppercase text-[#8A8A88]">
            Encargos
          </p>

          <h1
            class="mt-3 max-w-[520px] text-[24px] font-normal leading-[1.3] text-[#1C1C1C] sm:text-[28px]"
          >
            Obras pensadas para un espacio específico.
          </h1>

          <p
            class="mt-4 max-w-[480px] text-[13px] leading-[1.75] text-[#6E6E6C]"
          >
            Trabajamos bajo cupos limitados según el tiempo de secado, corte o
            cocción de cada materia. Escríbeme para evaluar medidas, paleta y
            plazos.
          </p>

          <!-- Formulario minimalista con línea inferior -->
          <form
            @submit.prevent="submitInquiry"
            class="mt-12 max-w-[540px] space-y-8"
          >
            <div class="grid grid-cols-1 gap-8 sm:grid-cols-2">
              <div>
                <label
                  for="name"
                  class="block text-[10px] tracking-[0.16em] uppercase text-[#8A8A88]"
                >
                  Nombre
                </label>
                <input
                  id="name"
                  v-model="form.name"
                  type="text"
                  required
                  placeholder="Tu nombre"
                  class="mt-2 w-full border-0 border-b border-[#D6D6D3] bg-transparent pb-2.5 text-[13px] text-[#1C1C1C] placeholder-[#B0B0AD] focus:border-[#1C1C1C] focus:outline-none"
                />
              </div>

              <div>
                <label
                  for="email"
                  class="block text-[10px] tracking-[0.16em] uppercase text-[#8A8A88]"
                >
                  Correo
                </label>
                <input
                  id="email"
                  v-model="form.email"
                  type="email"
                  required
                  placeholder="correo@ejemplo.com"
                  class="mt-2 w-full border-0 border-b border-[#D6D6D3] bg-transparent pb-2.5 text-[13px] text-[#1C1C1C] placeholder-[#B0B0AD] focus:border-[#1C1C1C] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label
                for="category"
                class="block text-[10px] tracking-[0.16em] uppercase text-[#8A8A88]"
              >
                Interés
              </label>
              <select
                id="category"
                v-model="form.category"
                class="mt-2 w-full border-0 border-b border-[#D6D6D3] bg-transparent pb-2.5 text-[13px] text-[#1C1C1C] focus:border-[#1C1C1C] focus:outline-none"
              >
                <option value="mosaico-relieve">
                  Obra única — Mosaico o relieve
                </option>
                <option value="ceramica-escultura">
                  Edición por molde — Cerámica o escultura
                </option>
                <option value="variante-catalogo">
                  Adaptación de una obra del catálogo
                </option>
              </select>
            </div>

            <div>
              <label
                for="message"
                class="block text-[10px] tracking-[0.16em] uppercase text-[#8A8A88]"
              >
                Idea, medidas o espacio
              </label>
              <textarea
                id="message"
                v-model="form.message"
                rows="3"
                required
                placeholder="Cuéntame brevemente qué tienes en mente..."
                class="mt-2 w-full resize-none border-0 border-b border-[#D6D6D3] bg-transparent pb-2.5 text-[13px] text-[#1C1C1C] placeholder-[#B0B0AD] focus:border-[#1C1C1C] focus:outline-none"
              />
            </div>

            <div class="pt-2 flex flex-wrap items-center gap-5">
              <button
                type="submit"
                class="bg-[#1C1C1C] px-8 py-3.5 text-[10px] tracking-[0.2em] uppercase text-[#F8F8F7] transition-opacity hover:opacity-80"
              >
                Enviar consulta
              </button>

              <p v-if="sent" class="text-[12px] text-[#4A4A48]">
                Consulta lista. También puedes escribir a
                <a
                  href="mailto:hola@miastudio.com"
                  class="underline underline-offset-4"
                  >hola@miastudio.com</a
                >.
              </p>
            </div>
          </form>

          <!-- Detalle desplegable opcional para no recargar la vista -->
          <!-- Detalle desplegable opcional para no recargar la vista -->
          <div class="mt-14 max-w-[540px] border-t border-[#E4E4E2] pt-5">
            <button
              type="button"
              @click="showProcess = !showProcess"
              :aria-expanded="showProcess"
              class="flex w-full items-center justify-between text-[10px] tracking-[0.18em] uppercase text-[#6E6E6C] hover:text-[#1C1C1C] focus:outline-none focus-visible:underline"
            >
              <span>¿Cómo funciona el proceso?</span>
              <span class="text-[14px] font-light">{{
                showProcess ? "−" : "+"
              }}</span>
            </button>

            <ol
              v-if="showProcess"
              class="mt-4 space-y-2.5 text-[12px] leading-[1.6] text-[#6E6E6C]"
            >
              <li class="flex gap-2.5">
                <span class="text-[#8A8A88] tabular-nums">1.</span>
                <span>Conversamos sobre la idea y las medidas.</span>
              </li>
              <li class="flex gap-2.5">
                <span class="text-[#8A8A88] tabular-nums">2.</span>
                <span>Definimos materia, paleta y presupuesto.</span>
              </li>
              <li class="flex gap-2.5">
                <span class="text-[#8A8A88] tabular-nums">3.</span>
                <span>Ejecución pausada en taller.</span>
              </li>
              <li class="flex gap-2.5">
                <span class="text-[#8A8A88] tabular-nums">4.</span>
                <span>Embalaje de resguardo y entrega.</span>
              </li>
            </ol>
          </div>
        </div>
      </div>
    </section>
  </main>
</template>

<script setup>
import { computed, reactive, ref } from "vue";
import { artworks } from "../data/artworks";

// Usa temporalmente una obra real del catálogo para evitar imagen rota
const commissionImage = computed(() => artworks[0]?.image || "");

const showProcess = ref(false);
const sent = ref(false);

const form = reactive({
  name: "",
  email: "",
  category: "mosaico-relieve",
  message: "",
});

function submitInquiry() {
  sent.value = true;
}
</script>
