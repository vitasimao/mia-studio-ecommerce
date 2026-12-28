import { ref, computed, watch } from 'vue';

const STORAGE_KEY = 'mia_simao_cart_v1';

const savedItems = (() => {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
})();

const items = ref(savedItems);
const isOpen = ref(false);

watch(
  items,
  (val) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(val));
    } catch {
      // Ignorar errores de almacenamiento privado
    }
  },
  { deep: true }
);

export function useCart() {
  const totalItems = computed(() =>
    items.value.reduce((acc, item) => acc + item.cantidad, 0)
  );

  const subtotal = computed(() =>
    items.value.reduce((acc, item) => acc + item.precio * item.cantidad, 0)
  );

  function addItem(payload) {
    const existing = items.value.find((i) => i.key === payload.key);
    if (existing) {
      existing.cantidad += 1;
    } else {
      items.value.push({ ...payload, cantidad: 1 });
    }
    isOpen.value = true;
  }

  function updateQty(key, delta) {
    const target = items.value.find((i) => i.key === key);
    if (!target) return;
    const nextQty = target.cantidad + delta;
    if (nextQty <= 0) {
      removeItem(key);
    } else {
      target.cantidad = nextQty;
    }
  }

  function removeItem(key) {
    items.value = items.value.filter((i) => i.key !== key);
  }

  function openCart() {
    isOpen.value = true;
  }

  function closeCart() {
    isOpen.value = false;
  }

  return {
    items,
    isOpen,
    totalItems,
    subtotal,
    addItem,
    updateQty,
    removeItem,
    openCart,
    closeCart,
  };
}