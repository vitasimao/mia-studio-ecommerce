<template>
  <div class="min-h-screen flex flex-col justify-between bg-[#F8F8F7] text-[#1C1C1C] font-sans antialiased">
    <div>
      <Navbar :cart-count="totalCount" @open-cart="cartOpen = true" />
      <RouterView @add-to-cart="handleAddToCart" />
    </div>

    <Footer />

    <CartDrawer
      :open="cartOpen"
      :items="cart"
      @close="cartOpen = false"
      @update-qty="handleUpdateQty"
      @remove="handleRemoveItem"
    />
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import Navbar from './components/Navbar.vue'
import Footer from './components/Footer.vue'
import CartDrawer from './components/CartDrawer.vue'

const cart = ref([])
const cartOpen = ref(false)

const totalCount = computed(() =>
  cart.value.reduce((sum, item) => sum + (item.quantity ?? 1), 0)
)

function handleAddToCart(artwork) {
  const key = artwork.key ?? artwork.id
  const existing = cart.value.find((item) => (item.key ?? item.id) === key)

  if (existing) {
    existing.quantity = (existing.quantity ?? 1) + 1
  } else {
    cart.value.push({ ...artwork, quantity: 1 })
  }
  cartOpen.value = true
}

function handleUpdateQty({ key, delta }) {
  const index = cart.value.findIndex((item) => (item.key ?? item.id) === key)
  if (index === -1) return

  const nextQty = (cart.value[index].quantity ?? 1) + delta
  if (nextQty <= 0) {
    cart.value.splice(index, 1)
  } else {
    cart.value[index].quantity = nextQty
  }
}

function handleRemoveItem(key) {
  cart.value = cart.value.filter((item) => (item.key ?? item.id) !== key)
}
</script>