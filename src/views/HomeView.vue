<template>
  <div class="home">
    <h2>🏠 首页</h2>
    <p>购物车一共有：{{ cart.totalCount }} 件商品</p>
    <button @click="cart.goPage('cart')">去购物车</button>
  </div>
</template>

<script setup>
import { useCartStore } from '@/stores/cart.js'
const cart = useCartStore()
</script>

<style scoped>
.home {
  padding: 20px;
}
</style>