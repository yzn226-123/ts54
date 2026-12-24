<template>
  <div class="cart">
    <h2>🛒 购物车</h2>
    <div v-for="item in cart.list" :key="item.id" class="item">
      <span>{{ item.name }}</span>
      <span>单价：{{ item.price }}</span>
      <button @click="cart.sub(item.id)">-</button>
      <span>{{ item.count }}</span>
      <button @click="cart.add(item.id)">+</button>
      <span>小计：{{ item.price * item.count }}</span>
    </div>
    <div class="sum">合计：{{ cart.totalPrice }}</div>
    <button @click="cart.goPage('home')">返回首页</button>
  </div>
</template>

<script setup>
import { useCartStore } from '@/stores/cart.js'
const cart = useCartStore()
</script>

<style scoped>
.cart {
  padding: 20px;
}
.item {
  margin: 8px 0;
  display: flex;
  gap: 12px;
  align-items: center;
}
.sum {
  margin-top: 12px;
  font-weight: bold;
}
</style>