<template>
  <header class="w-full bg-[#F8F8F7] text-[#1C1C1C]">
  <div class="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-y-6 px-6 pt-8 pb-12 sm:px-12 md:flex-nowrap md:items-start md:pt-12 md:pb-24">
    <!-- Logo / Home -->
    <RouterLink
      to="/"
      class="order-1 whitespace-nowrap text-[12px] font-normal tracking-[0.22em] uppercase transition-opacity hover:opacity-60"
    >
      MIA STUDIO
    </RouterLink>

    <!-- Menú central: fila inferior en móvil, centro en md+ -->
    <nav
      aria-label="Navegación principal"
      class="order-3 grid w-full grid-cols-2 gap-x-8 gap-y-2.5 border-t border-[#E4E4E2] pt-5 text-[10px] tracking-[0.18em] uppercase md:order-2 md:w-auto md:border-0 md:pt-0 md:gap-x-10"
    >
      <RouterLink to="/" class="whitespace-nowrap transition-opacity hover:opacity-60">Obras</RouterLink>
      <RouterLink to="/encargos" class="whitespace-nowrap transition-opacity hover:opacity-60">Encargos</RouterLink>
      <RouterLink to="/sobre-mi" class="whitespace-nowrap transition-opacity hover:opacity-60">Sobre mí</RouterLink>
      <RouterLink to="/contacto" class="whitespace-nowrap transition-opacity hover:opacity-60">Contacto</RouterLink>
    </nav>

    <!-- Botón de selección / carrito -->
    <button
      type="button"
      @click="$emit('open-cart')"
      class="order-2 whitespace-nowrap text-[10px] tracking-[0.18em] uppercase transition-opacity hover:opacity-60 md:order-3"
    >
      Selección ({{ cartCount }})
    </button>
  </div>
</header>
</template>

<script setup>
defineProps({
  cartCount: {
    type: Number,
    default: 0
  }
})

const emit = defineEmits(['open-cart'])
</script>