import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useCartStore = defineStore('cart', () => {
  const pageName = ref('home')

  const list = ref([
    { id: 1, name: '小米手机', price: 1999, count: 1 },
    { id: 2, name: '蓝牙耳机', price: 299, count: 2 },
    { id: 3, name: '机械键盘', price: 399, count: 1 }
  ])

  const totalCount = computed(() => {
    return list.value.reduce((sum, item) => sum + item.count, 0)
  })

  const totalPrice = computed(() => {
    return list.value.reduce((sum, item) => sum + item.price * item.count, 0)
  })

  const add = (id) => {
    const item = list.value.find(i => i.id === id)
    if (item) item.count++
  }

  const sub = (id) => {
    const item = list.value.find(i => i.id === id)
    if (item && item.count > 1) item.count--
  }

  const goPage = (name) => {
    pageName.value = name
  }

  return { list, totalCount, totalPrice, add, sub, pageName, goPage }
})