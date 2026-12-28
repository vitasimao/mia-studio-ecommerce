<template>
  <main class="mx-auto max-w-[1280px] px-6 sm:px-12">
    <section aria-label="Sobre Mía Studio" class="pt-4 pb-12">
      <!-- Encabezado discreto -->
      <p class="text-[10px] tracking-[0.18em] uppercase text-[#8A8A88]">
        El estudio · Mía Simao
      </p>

      <h1 class="mt-3 max-w-[640px] text-[22px] font-normal leading-[1.35] tracking-[0.01em] text-[#1C1C1C] sm:text-[26px]">
        Neoclasicismo matérico, silencio formal y oficio lento en tonos minerales.
      </h1>

      <!-- Grilla editorial de 12 columnas -->
      <div class="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16 items-start">
        <!-- Columna izquierda: Imagen de atmósfera / taller / detalle matérico (5 cols) -->
        <div class="lg:col-span-5">
          <div class="overflow-hidden bg-[#EDEDEB]">
            <!-- Puedes usar una foto de detalle de tus manos/proceso o una de tus piezas verticales -->
            <img
              :src="studioImage"
              alt="Detalle de proceso y textura mineral en Mía Studio"
              class="aspect-[3/4] w-full object-cover"
            />
          </div>
          <p class="mt-3 text-[10px] tracking-[0.12em] uppercase text-[#8A8A88]">
            Taller en Chile · Yeso, gres, cal y piedra natural
          </p>
        </div>

        <!-- Columna derecha: Narrativa curatorial y principios del taller (7 cols) -->
        <div class="lg:col-span-7 lg:pl-6">
          <div class="max-w-[540px] space-y-6 text-[13px] leading-[1.85] text-[#3A3A38]">
            <p>
              <strong>Mía Studio</strong> es el espacio de creación plástica de Mía Simao, dedicado a la escultura figurativa, el relieve y el mosaico artesanal. La obra parte de la serenidad de las formas clásicas —rostros, torsos, manos y vasijas— despojadas de ornamento para dejar que hablen la textura, la sombra y la materia cruda.
            </p>

            <p>
              Cada pieza se construye desde una paleta contenida de blancos rotos, pizarra, azul humo, tierra y borgoña seco. Lejos de la producción en serie, el taller respeta los tiempos propios de cada oficio: desde el corte paciente y manual de cada tesela de piedra o gres en los mosaicos únicos, hasta el vaciado cuidadoso de moldes de estudio para piezas cerámicas y escultóricas.
            </p>

            <p>
              Las obras están concebidas para dialogar con espacios arquitectónicos silenciosos y cálidos, aportando presencia táctil y permanencia.
            </p>
          </div>

          <!-- Pilares técnicos / Disciplinas en formato de ficha limpia -->
          <div class="mt-12 max-w-[540px] border-t border-[#E4E4E2] pt-8">
            <h2 class="text-[10px] font-normal tracking-[0.16em] uppercase text-[#8A8A88]">
              Disciplinas &amp; Procesos
            </h2>

            <dl class="mt-5 grid grid-cols-1 gap-6 sm:grid-cols-2 text-[12px]">
              <div>
                <dt class="font-normal text-[#1C1C1C]">Mosaico &amp; Relieve</dt>
                <dd class="mt-1.5 leading-[1.65] text-[#6E6E6C]">
                  Piezas únicas compuestas fragmento a fragmento en gres, piedra natural, yeso y cargas minerales.
                </dd>
              </div>

              <div>
                <dt class="font-normal text-[#1C1C1C]">Cerámica &amp; Escultura</dt>
                <dd class="mt-1.5 leading-[1.65] text-[#6E6E6C]">
                  Volúmenes orgánicos, bustos y platos trabajados mediante modelado y moldes artesanales de edición acotada.
                </dd>
              </div>
            </dl>
          </div>

          <!-- Cierre con acciones sutiles -->
          <div class="mt-12 flex flex-wrap items-center gap-8 border-t border-[#E4E4E2] pt-8 max-w-[540px]">
            <RouterLink
              to="/#obras"
              class="text-[11px] tracking-[0.16em] uppercase text-[#1C1C1C] underline underline-offset-4 transition-opacity hover:opacity-60"
            >
              Explorar obras
            </RouterLink>

            <RouterLink
              to="/encargos"
              class="text-[11px] tracking-[0.16em] uppercase text-[#6E6E6C] transition-colors hover:text-[#1C1C1C]"
            >
              Solicitar un encargo →
            </RouterLink>
          </div>
        </div>
      </div>
    </section>
  </main>
</template>

<script setup>
// Puedes reemplazar este archivo por una foto de tu mesa de trabajo, manos o detalle de mosaico
const studioImage = new URL('../assets/images/manos-cal-1.jpg', import.meta.url).href
</script>