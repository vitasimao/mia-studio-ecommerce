<template>
  <main id="obras" class="mx-auto max-w-[1280px] px-6 sm:px-12">
    <section aria-label="Catálogo de obras">
      <!-- Mensaje breve mientras carga desde Sanity -->
      <div v-if="loading" class="py-20 text-center text-[12px] tracking-[0.04em] text-[#8A8A88]">
        Cargando obras...
      </div>

      <div
        v-else
        class="grid grid-cols-1 gap-x-10 gap-y-20 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-14 lg:gap-y-24"
      >
        <article
          v-for="artwork in artworks"
          :key="artwork.id"
          class="group flex flex-col"
        >
          <!-- Cédula superior: Título + Precio -->
          <div class="mb-5">
            <h2 class="text-[12px] font-normal leading-[1.4] text-[#1C1C1C]">
              <RouterLink
                :to="{ name: 'artwork-detail', params: { id: artwork.id } }"
                class="transition-opacity group-hover:opacity-60"
              >
                {{ artwork.title }}
              </RouterLink>
            </h2>
            <p class="mt-1 text-[11px] font-normal tracking-[0.04em] text-[#8A8A88]">
              {{ artwork.price }}
            </p>
          </div>

          <!-- Fotografía clickeable que abre la página de detalle -->
          <RouterLink
            :to="{ name: 'artwork-detail', params: { id: artwork.id } }"
            class="block w-full overflow-hidden bg-[#EDEDEB]"
          >
            <img
              :src="artwork.image"
              :alt="artwork.alt || artwork.title"
              :class="[
                'w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]',
                artwork.aspectClass
              ]"
              loading="lazy"
            />
          </RouterLink>
        </article>
      </div>
    </section>
  </main>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { getArtworks } from '../artworksService.js'
import { artworks as localArtworks } from '../data/artworks'

const artworks = ref(localArtworks)
const loading = ref(true)

function formatPriceCLP(value) {
  if (!value) return 'Consultar precio'
  return new Intl.NumberFormat('es-CL', {
    style: 'currency',
    currency: 'CLP',
    maximumFractionDigits: 0
  }).format(value)
}

onMounted(async () => {
  try {
    const data = await getArtworks()
    const sanityArtworks = data.map((item) => ({
      id: item.slug || item._id,
      title: item.title,
      price: formatPriceCLP(item.priceCLP),
      image: item.imageUrl,
      alt: item.imageAlt,
      aspectClass: item.aspectClass || ''
      //aspectClass: item.aspectClass || 'aspect-[4/5]'
    }))

    // Muestra primero las nuevas obras de Sanity y luego tus obras locales
    artworks.value = [...sanityArtworks, ...localArtworks]
  } catch (err) {
    console.error('Error cargando obras desde Sanity:', err)
    artworks.value = localArtworks
  } finally {
    loading.value = false
  }
})
</script>