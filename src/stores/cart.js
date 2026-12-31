// 购物车 store（组合式写法）
import { ref, computed, watch } from 'vue'
import { defineStore } from 'pinia'

export const useCartStore = defineStore('cart', () => {
  // ===== state =====
  // 购物车列表，元素结构：{ id, title, price, image, quantity, checked }
  // 初始值从 localStorage 恢复
  const items = ref(JSON.parse(localStorage.getItem('cart') || '[]'))

  // 持久化：items 任意深层变化（增删、数量、勾选）都写回 localStorage
  watch(
    items,
    (val) => {
      localStorage.setItem('cart', JSON.stringify(val))
    },
    { deep: true }
  )

  // ===== computed =====
  // 这里需要做：统计所有商品的 quantity 之和（不区分是否勾选）
  const totalCount = computed(() => {
    return items.value.reduce((sum, i) => sum + i.quantity, 0)
  })

  // 这里需要做：只统计 checked 为 true 的商品，价格 = price * quantity 累加
  const totalPrice = computed(() => {
    return items.value
      .filter(i => i.checked)
      .reduce((sum, i) => sum + i.price * i.quantity, 0)
  })

  // ===== actions =====
  // 这里需要做：加入购物车
  // 1) 按 id 在 items 中查找是否已存在
  // 2) 已存在则该商品 quantity + 1
  // 3) 不存在则 push 一个 { id, title, price, image, quantity: 1, checked: true } 的对象
  // 注意：product 的字段名按实际商品数据结构取值（如 name / description）后再映射成 title
  const addItem = (product) => {
    // TODO: 实现加入购物车逻辑
    const exist = items.value.find(i => i.id === product.id)
    if (exist) {
      exist.quantity++
    } else {
      items.value.push({
        id: product.id,
        title: product.name,
        price: product.price,
        image: product.image,
        quantity: 1,
        checked: true
      })
    }
    console.log('addItem', product)
  }

  // 这里需要做：按 id 从 items 中移除对应商品
  const removeItem = (id) => {
    // TODO: 过滤掉 id 相同的项，或按索引 splice
    items.value = items.value.filter(i => i.id !== id)
    console.log('removeItem', id)
  }

  // 这里需要做：把指定 id 的商品数量改为 quantity
  // 边界建议：quantity < 1 时的处理（删除该商品或限制为 1），由你决定
  const updateQuantity = (id, quantity) => {
    // TODO: 找到该项并赋值 quantity
    const item = items.value.find(i => i.id === id)
    if (item) {
      quantity = quantity < 1 ? 1 : quantity
      item.quantity = quantity
    }
    console.log('updateQuantity', id, quantity)
  }

  // 这里需要做：切换指定 id 商品的 checked 状态（取反）
  const toggleCheck = (id) => {
    // TODO: 找到该项并把 checked 取反
    const item = items.value.find(i => i.id === id)
    if (item) {
      item.checked = !item.checked
    }
    console.log('toggleCheck', id)
  }

  return {
    items,
    totalCount,
    totalPrice,
    addItem,
    removeItem,
    updateQuantity,
    toggleCheck
  }
})
