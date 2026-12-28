<template>
  <main class="mx-auto max-w-[1280px] px-6 sm:px-12">
    <!-- Estado de carga mientras consulta Sanity -->
    <div
      v-if="loading"
      class="py-20 text-center text-[12px] tracking-[0.04em] text-[#8A8A88]"
    >
      Cargando obra...
    </div>

    <div v-else-if="artwork">
      <!-- Volver -->
      <div class="mb-10">
        <RouterLink
          to="/"
          class="inline-flex items-center gap-2 text-[10px] tracking-[0.16em] uppercase text-[#7A7A78] transition-colors hover:text-[#1C1C1C]"
        >
          <span>←</span>
          <span>Volver a obras</span>
        </RouterLink>
      </div>

      <!-- Layout editorial en 2 columnas -->
      <div
        class="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16 items-start"
      >
        <!-- Imagen principal (7 columnas) -->
        <div class="lg:col-span-7 overflow-hidden">
          <img
            :src="artwork.image"
            :alt="artwork.alt || artwork.title"
            class="w-full h-auto object-cover"
          />
        </div>

        <!-- Ficha curatorial y compra (5 columnas) -->
        <div class="lg:col-span-5 lg:sticky lg:top-12">
          <p class="text-[10px] tracking-[0.18em] uppercase text-[#8A8A88]">
            Colección {{ artwork.year }}
          </p>

          <h1
            class="mt-2 text-[22px] font-normal tracking-[0.01em] text-[#1C1C1C]"
          >
            {{ artwork.title }}
          </h1>

          <p class="mt-3 text-[15px] font-normal text-[#4A4A48]">
            {{ artwork.price }}
          </p>

          <!-- Descripción curatorial -->
          <p class="mt-7 text-[13px] leading-[1.75] text-[#4A4A48]">
            {{ artwork.description }}
          </p>

          <!-- Especificaciones técnicas -->
          <dl
            class="mt-8 border-t border-[#E4E4E2] pt-6 space-y-3.5 text-[12px]"
          >
            <div v-if="artwork.technique" class="flex justify-between gap-4">
              <dt class="text-[#8A8A88]">Técnica</dt>
              <dd class="text-right text-[#1C1C1C] max-w-[260px]">
                {{ artwork.technique }}
              </dd>
            </div>
            <div v-if="artwork.dimensions" class="flex justify-between gap-4">
              <dt class="text-[#8A8A88]">Dimensiones</dt>
              <dd class="text-right text-[#1C1C1C]">
                {{ artwork.dimensions }}
              </dd>
            </div>
            <div v-if="artwork.edition" class="flex justify-between gap-4">
              <dt class="text-[#8A8A88]">Edición</dt>
              <dd class="text-right text-[#1C1C1C]">{{ artwork.edition }}</dd>
            </div>
            <div class="flex justify-between gap-4">
              <dt class="text-[#8A8A88]">Envío</dt>
              <dd class="text-right text-[#1C1C1C]">
                Embalaje de conservación incluido
              </dd>
            </div>
          </dl>

          <!-- Acciones -->
          <div class="mt-9 space-y-3">
            <button
              type="button"
              @click="$emit('add-to-cart', artwork)"
              class="w-full bg-[#1C1C1C] py-3.5 text-[11px] tracking-[0.18em] uppercase text-[#F8F8F7] transition-opacity hover:opacity-85"
            >
              Agregar a la selección
            </button>

            <RouterLink
              to="/encargos"
              class="block w-full border border-[#D4D4D2] py-3.5 text-center text-[11px] tracking-[0.18em] uppercase text-[#1C1C1C] transition-colors hover:border-[#1C1C1C]"
            >
              Solicitar obra a medida
            </RouterLink>
          </div>
        </div>
      </div>

      <!-- Navegación entre obras -->
      <nav
        v-if="prevArtwork || nextArtwork"
        class="mt-20 mb-24 sm:mb-28 border-t border-[#E4E4E2] pt-8 flex items-center justify-between gap-6"
        aria-label="Navegación entre obras"
      >
        <div class="flex-1">
          <RouterLink
            v-if="prevArtwork"
            :to="`/obra/${prevArtwork.id}`"
            class="group inline-flex flex-col items-start gap-1 text-left"
          >
            <span
              class="text-[10px] tracking-[0.16em] uppercase text-[#8A8A88] transition-colors group-hover:text-[#1C1C1C]"
            >
              ← Anterior
            </span>
            <span
              class="text-[13px] text-[#4A4A48] transition-colors group-hover:text-[#1C1C1C]"
            >
              {{ prevArtwork.title }}
            </span>
          </RouterLink>
        </div>

        <div class="flex-1 text-right">
          <RouterLink
            v-if="nextArtwork"
            :to="`/obra/${nextArtwork.id}`"
            class="group inline-flex flex-col items-end gap-1 text-right"
          >
            <span
              class="text-[10px] tracking-[0.16em] uppercase text-[#8A8A88] transition-colors group-hover:text-[#1C1C1C]"
            >
              Siguiente →
            </span>
            <span
              class="text-[13px] text-[#4A4A48] transition-colors group-hover:text-[#1C1C1C]"
            >
              {{ nextArtwork.title }}
            </span>
          </RouterLink>
        </div>
      </nav>
    </div>

    <!-- Fallback si no existe el ID -->
    <div v-else class="py-20 text-center">
      <p class="text-[13px] text-[#6E6E6C]">
        La obra solicitada no se encuentra disponible.
      </p>
      <RouterLink
        to="/"
        class="mt-4 inline-block text-[11px] tracking-[0.16em] uppercase underline"
      >
        Volver al catálogo
      </RouterLink>
    </div>
  </main>
</template>

<script setup>
import { ref, computed, watch } from "vue";
import { useRoute } from "vue-router";
import { artworks as localArtworks } from "../data/artworks";
import { getArtworkBySlug, getArtworks } from "../artworksService.js";

defineEmits(["add-to-cart"]);

const route = useRoute();
const artwork = ref(null);
const loading = ref(true);
const allArtworks = ref([...localArtworks]);

function formatPriceCLP(value) {
  if (!value) return "Consultar precio";
  return new Intl.NumberFormat("es-CL", {
    style: "currency",
    currency: "CLP",
    maximumFractionDigits: 0,
  }).format(value);
}

function formatStatus(status) {
  const normalized = String(status || "")
    .toLowerCase()
    .trim();
  const map = {
    available: "Pieza única · Disponible",
    disponible: "Pieza única · Disponible",
    reserved: "Reservada",
    reservada: "Reservada",
    sold: "Vendida",
    vendida: "Vendida",
    commission: "Disponible por encargo",
    encargo: "Disponible por encargo",
  };
  return map[normalized] || "Pieza única";
}

async function loadAllArtworks() {
  try {
    if (typeof getArtworks === "function") {
      const sanityItems = await getArtworks();
      const localIds = new Set(localArtworks.map((item) => item.id));
      const mappedSanity = (sanityItems || [])
        .map((item) => ({
          id: item.slug || item._id,
          title: item.title,
        }))
        .filter((item) => !localIds.has(item.id));

      allArtworks.value = [
        ...localArtworks.map((item) => ({ id: item.id, title: item.title })),
        ...mappedSanity,
      ];
    }
  } catch (err) {
    console.warn(
      "No se pudo cargar la lista completa de Sanity para navegación:",
      err,
    );
  }
}

const currentIndex = computed(() => {
  if (!artwork.value) return -1;
  return allArtworks.value.findIndex((item) => item.id === artwork.value.id);
});

const prevArtwork = computed(() => {
  const total = allArtworks.value.length;
  if (currentIndex.value < 0 || total < 2) return null;
  return allArtworks.value[(currentIndex.value - 1 + total) % total];
});

const nextArtwork = computed(() => {
  const total = allArtworks.value.length;
  if (currentIndex.value < 0 || total < 2) return null;
  return allArtworks.value[(currentIndex.value + 1) % total];
});

async function loadArtwork(id) {
  loading.value = true;
  artwork.value = null;

  // 1. Busca primero en tus obras locales (carga instantánea)
  const localMatch = localArtworks.find((item) => item.id === id);
  if (localMatch) {
    artwork.value = localMatch;
    loading.value = false;
    window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }

  // 2. Si no está en local, la busca en Sanity por su slug
  try {
    const sanityItem = await getArtworkBySlug(id);
    if (sanityItem) {
      artwork.value = {
        id: sanityItem.slug || sanityItem._id,
        key: sanityItem.slug || sanityItem._id,
        title: sanityItem.title,
        year: sanityItem.year,
        price: formatPriceCLP(sanityItem.priceCLP),
        description: sanityItem.description,
        technique: sanityItem.medium,
        dimensions: sanityItem.dimensions,
        edition: sanityItem.edition || formatStatus(sanityItem.status),
        image: sanityItem.imageUrl,
        alt: sanityItem.imageAlt,
      };
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  } catch (err) {
    console.error("Error cargando detalle desde Sanity:", err);
  } finally {
    loading.value = false;
  }
}

loadAllArtworks();

watch(
  () => route.params.id,
  (newId) => {
    if (newId) loadArtwork(newId);
  },
  { immediate: true },
);
</script>
