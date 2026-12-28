
<template>
  <footer class="w-full bg-[#F8F8F7] text-[#1C1C1C] mt-28 md:mt-36">
    <div class="mx-auto max-w-[1280px] px-6 sm:px-12">
      <!-- Línea superior sutil -->
      <div class="border-t border-[#E4E4E2] pt-14 pb-16 md:pt-16 md:pb-20">
        <div class="grid grid-cols-1 gap-12 md:grid-cols-12 md:gap-8">
          <!-- Columna Marca + Sello (5 cols en desktop para dar aire editorial) -->
          <div class="md:col-span-5">
            <RouterLink
              to="/"
              class="inline-block text-[12px] font-normal tracking-[0.22em] uppercase"
            >
              MIA STUDIO
            </RouterLink>
            <p
              class="mt-4 max-w-[240px] text-[12px] leading-[1.65] text-[#6E6E6C]"
            >
              Neoclasicismo matérico &amp; escultura figurativa en paleta
              mineral.
            </p>
          </div>

          <!-- Columna Explorar -->
          <div class="md:col-span-2">
            <h3
              class="text-[10px] font-normal tracking-[0.16em] uppercase text-[#8A8A88]"
            >
              Explorar
            </h3>
            <ul class="mt-4 space-y-2.5 text-[12px] text-[#2A2A2A]">
              <li>
                <RouterLink
                  to="/#obras"
                  class="transition-opacity hover:opacity-50"
                >
                  Obras
                </RouterLink>
              </li>
              <li>
                <RouterLink
                  to="/encargos"
                  class="transition-opacity hover:opacity-50"
                >
                  Encargos
                </RouterLink>
              </li>
              <li>
                <RouterLink
                  to="/sobre-mi"
                  class="transition-opacity hover:opacity-50"
                >
                  Sobre mí
                </RouterLink>
              </li>
              <li>
                <RouterLink
                  to="/contacto"
                  class="transition-opacity hover:opacity-50"
                >
                  Contacto
                </RouterLink>
              </li>
            </ul>
          </div>

          <!-- Columna Legal & Términos -->
          <div class="md:col-span-3">
            <h3
              class="text-[10px] font-normal tracking-[0.16em] uppercase text-[#8A8A88]"
            >
              Legal &amp; Términos
            </h3>
            <ul class="mt-4 space-y-2.5 text-[12px] text-[#2A2A2A]">
              <li>
                <RouterLink
                  to="/politica-de-envios"
                  class="transition-opacity hover:opacity-50"
                >
                  Política de envíos
                </RouterLink>
              </li>
              <li>
                <RouterLink
                  to="/politica-de-privacidad"
                  class="transition-opacity hover:opacity-50"
                >
                  Política de privacidad
                </RouterLink>
              </li>
              <li>
                <RouterLink
                  to="/politica-de-devoluciones"
                  class="transition-opacity hover:opacity-50"
                >
                  Política de devoluciones y cambios
                </RouterLink>
              </li>
              <li>
                <RouterLink
                  to="/terminos-y-condiciones"
                  class="transition-opacity hover:opacity-50"
                >
                  Términos y condiciones
                </RouterLink>
              </li>
            </ul>
          </div>

          <!-- Columna Contacto & Social -->
          <div class="md:col-span-2">
            <h3
              class="text-[10px] font-normal tracking-[0.16em] uppercase text-[#8A8A88]"
            >
              Contacto &amp; Social
            </h3>
            <ul class="mt-4 space-y-2.5 text-[12px] text-[#2A2A2A]">
              <li>
                <a
                  href="mailto:hola@miastudio.com"
                  class="transition-opacity hover:opacity-50"
                >
                  hola@miastudio.com
                </a>
              </li>
              <li>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="transition-opacity hover:opacity-50"
                >
                  Instagram
                </a>
              </li>
              <li>
                <a
                  href="https://pinterest.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="transition-opacity hover:opacity-50"
                >
                  Pinterest
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <!-- Copyright inferior -->
      <div class="pb-10 text-center">
        <p class="text-[10px] tracking-[0.16em] uppercase text-[#8A8A88]">
          © {{ currentYear }} MIA STUDIO. Todos los derechos reservados.
        </p>
      </div>
    </div>
  </footer>
</template>
<script setup>
const currentYear = new Date().getFullYear();
</script>