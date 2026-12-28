<template>
  <Teleport to="body">
    <Transition name="drawer">
      <div
        v-if="open"
        class="fixed inset-0 z-50 flex justify-end bg-[#1C1C1C]/30 backdrop-blur-[2px]"
        role="dialog"
        aria-modal="true"
        aria-label="Selección de obra"
        @click.self="emit('close')"
      >
        <aside
          class="flex h-full w-full max-w-[440px] flex-col justify-between border-l border-[#E4E4E2] bg-[#F8F8F7] text-[#1C1C1C]"
        >
          <!-- Encabezado -->
          <div class="border-b border-[#E4E4E2] px-7 py-6">
            <div class="flex items-start justify-between gap-4">
              <div>
                <p class="text-[10px] tracking-[0.2em] uppercase text-[#8A8A88]">
                  Archivo · Selección
                </p>
                <h2 class="mt-1.5 text-[20px] font-normal tracking-[0.01em] text-[#1C1C1C]">
                  Selección de obra
                </h2>
              </div>

              <button
                type="button"
                @click="emit('close')"
                class="text-[10px] tracking-[0.18em] uppercase text-[#6E6E6C] transition-colors hover:text-[#1C1C1C]"
                aria-label="Cerrar selección"
              >
                Cerrar
              </button>
            </div>
          </div>

          <!-- Contenido -->
          <div class="flex-1 overflow-y-auto px-7">
            <div
              v-if="items.length === 0"
              class="flex h-full flex-col items-center justify-center py-16 text-center"
            >
              <p class="text-[13px] leading-[1.7] text-[#6E6E6C]">
                Tu Selección está vacía.
              </p>
              <RouterLink
                to="/"
                @click="emit('close')"
                class="mt-4 inline-block border-b border-[#1C1C1C] pb-0.5 text-[10px] tracking-[0.18em] uppercase text-[#1C1C1C] transition-opacity hover:opacity-70"
              >
                Explorar galería
              </RouterLink>
            </div>

            <ul v-else class="divide-y divide-[#E4E4E2]">
              <li
                v-for="item in items"
                :key="itemKey(item)"
                class="flex gap-5 py-6"
              >
                <div class="h-24 w-20 shrink-0 overflow-hidden bg-[#EDEDEB]">
                  <img
                    :src="item.image || item.imagen || ''"
                    :alt="item.title || item.titulo || 'Obra'"
                    class="h-full w-full object-cover"
                  />
                </div>

                <div class="flex min-w-0 flex-1 flex-col justify-between">
                  <div>
                    <div class="flex items-start justify-between gap-3">
                      <p class="truncate text-[14px] font-normal text-[#1C1C1C]">
                        {{ item.title || item.titulo }}
                      </p>
                      <button
                        type="button"
                        @click="emit('remove', itemKey(item))"
                        class="shrink-0 text-[10px] tracking-[0.14em] uppercase text-[#8A8A88] transition-colors hover:text-[#1C1C1C]"
                      >
                        Quitar
                      </button>
                    </div>

                    <p
                      v-if="item.variantLabel || item.medium"
                      class="mt-1 text-[10px] tracking-[0.14em] uppercase text-[#6E6E6C]"
                    >
                      {{ item.variantLabel || item.medium }}
                    </p>
                  </div>

                  <div class="mt-4 flex items-center justify-between">
                    <div class="inline-flex items-center border-b border-[#D6D6D3] pb-1">
                      <button
                        type="button"
                        @click="emit('update-qty', { key: itemKey(item), delta: -1 })"
                        class="px-2 text-[12px] text-[#6E6E6C] transition-colors hover:text-[#1C1C1C]"
                        aria-label="Disminuir cantidad"
                      >
                        −
                      </button>
                      <span class="min-w-[24px] text-center text-[11px] text-[#1C1C1C]">
                        {{ itemQty(item) }}
                      </span>
                      <button
                        type="button"
                        @click="emit('update-qty', { key: itemKey(item), delta: 1 })"
                        class="px-2 text-[12px] text-[#6E6E6C] transition-colors hover:text-[#1C1C1C]"
                        aria-label="Aumentar cantidad"
                      >
                        +
                      </button>
                    </div>

                    <span class="text-[12px] text-[#1C1C1C]">
                      {{ formatPrice(parsePrice(item) * itemQty(item)) }}
                    </span>
                  </div>
                </div>
              </li>
            </ul>
          </div>

          <!-- Pie / Cierre de reserva -->
          <div
            v-if="items.length > 0"
            class="space-y-5 border-t border-[#E4E4E2] bg-[#F8F8F7] px-7 py-6"
          >
            <div class="flex items-baseline justify-between text-[12px]">
              <span class="text-[10px] tracking-[0.18em] uppercase text-[#6E6E6C]">
                Subtotal estimado
              </span>
              <span class="text-[16px] font-normal text-[#1C1C1C]">
                {{ formatPrice(subtotal) }}
              </span>
            </div>

            <p class="text-[11px] leading-[1.6] text-[#6E6E6C]">
              El despacho y embalaje a medida se confirman directamente con el estudio.
            </p>

            <button
              type="button"
              @click="handleCheckout"
              class="w-full bg-[#1C1C1C] px-6 py-3.5 text-[10px] tracking-[0.2em] uppercase text-[#F8F8F7] transition-opacity hover:opacity-80"
            >
              Solicitar adquisición
            </button>

            <p
              v-if="showNotice"
              class="border-l border-[#1C1C1C] pl-3 text-[11px] leading-[1.6] text-[#4A4A48]"
            >
              Flujo de exhibición de portafolio: el cobro en línea aún no está habilitado.
              Para coordinar disponibilidad,
              <RouterLink
                to="/contacto"
                @click="emit('close')"
                class="text-[#1C1C1C] underline underline-offset-4 transition-opacity hover:opacity-70"
              >
                escribe al estudio
              </RouterLink>.
            </p>
          </div>
        </aside>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup>
import { computed, onBeforeUnmount, ref, watch } from 'vue'

const props = defineProps({
  open: {
    type: Boolean,
    default: false
  },
  items: {
    type: Array,
    default: () => []
  }
})

const emit = defineEmits(['close', 'update-qty', 'remove', 'checkout'])

const showNotice = ref(false)

function itemQty(item) {
  return Number(item.quantity ?? item.cantidad ?? 1)
}

function parsePrice(item) {
  const raw = item.price ?? item.precio ?? item.valor ?? item.priceCLP ?? 0
  if (typeof raw === 'number') return Number.isFinite(raw) ? raw : 0

  const cleaned = String(raw).replace(/[^\d]/g, '')
  return cleaned ? Number(cleaned) : 0
}

const subtotal = computed(() => {
  return props.items.reduce((acc, item) => {
    return acc + parsePrice(item) * itemQty(item)
  }, 0)
})

function itemKey(item) {
  return item.key ?? item.id ?? item.title ?? item.titulo
}

function formatPrice(value) {
  return new Intl.NumberFormat('es-CL', {
    style: 'currency',
    currency: 'CLP',
    maximumFractionDigits: 0
  }).format(Number(value) || 0)
}

function handleCheckout() {
  showNotice.value = true
  emit('checkout', props.items)
}

function handleKeydown(event) {
  if (event.key === 'Escape' && props.open) {
    emit('close')
  }
}

watch(
  () => props.open,
  (isOpen) => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
      window.addEventListener('keydown', handleKeydown)
    } else {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleKeydown)
      showNotice.value = false
    }
  },
  { immediate: true }
)

onBeforeUnmount(() => {
  document.body.style.overflow = ''
  window.removeEventListener('keydown', handleKeydown)
})
</script>
<style scoped>
.drawer-enter-active,
.drawer-leave-active {
  transition: opacity 0.25s ease;
}
.drawer-enter-active aside,
.drawer-leave-active aside {
  transition: transform 0.3s cubic-bezier(0.22, 1, 0.36, 1);
}
.drawer-enter-from,
.drawer-leave-to {
  opacity: 0;
}
.drawer-enter-from aside,
.drawer-leave-to aside {
  transform: translateX(100%);
}
</style>