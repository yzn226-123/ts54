<template>
  <HomeView v-if="cart.pageName === 'home'" />
  <CartView v-if="cart.pageName === 'cart'" />
</template>

<script setup>
import { useCartStore } from '@/stores/cart.js'
import HomeView from '@/views/HomeView.vue'
import CartView from '@/views/CartView.vue'

const cart = useCartStore()
</script>