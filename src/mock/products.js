// mock/products.js
// 纯数据模块（webpack 版）：已移除 vite-plugin-mock 依赖，供 src/api/products.js 直接引用

// 写死的固定图片
export const FIXED_PRODUCT_IMAGE = '/images/product.png'
export const FIXED_AVATAR = '/images/avatar.png'

export const categories = [
  { id: 1, name: '手机数码' },
  { id: 2, name: '服装鞋帽' },
  { id: 3, name: '食品生鲜' },
  { id: 4, name: '家居日用' },
  { id: 5, name: '图书文具' }
]

const productNames = [
  '三星手机 SAMSUNG Galaxy S23 8GB+256GB 超视觉夜拍系统 超清夜景 悠雾紫 5G手机',
  '苹果 iPhone 15 128GB 粉色 支持5G 双卡双待',
  '小米 14 Pro 16GB+512GB 黑色 徕卡光学镜头',
  '华为 Mate 60 Pro 12GB+512GB 雅川青',
  '无线蓝牙降噪耳机 长续航 运动入耳式',
  '纯棉短袖T恤 男女同款 宽松百搭'
]

const reviewsPool = [
  {
    username: '谷神不死',
    avatar: FIXED_AVATAR,
    rating: 3,
    content: '质量很不错 挺喜欢的',
    createdAt: '2023-03-21 15:01:35'
  },
  {
    username: '京东小买家',
    avatar: FIXED_AVATAR,
    rating: 5,
    content: '物流很快，包装完好，使用体验很好！',
    createdAt: '2023-05-12 09:30:00'
  },
  {
    username: '手机控',
    avatar: FIXED_AVATAR,
    rating: 4,
    content: '性价比高，拍照清晰，续航也不错。',
    createdAt: '2023-08-08 20:18:22'
  }
]

// 生成 30 条商品数据
export const products = Array.from({ length: 30 }, (_, i) => {
  const id = i + 1
  const categoryId = (i % categories.length) + 1
  const price = i === 0 ? 0.01 : Number((99 + i * 88.5).toFixed(2))
  const originalPrice = i === 0 ? 0.04 : Number((price * 1.2).toFixed(2))

  const reviewCount = i === 0 ? 30 : (i * 7) % 80
  const reviews = Array.from({ length: Math.min(reviewCount, 3) }, (_, j) => ({
    id: id * 100 + j + 1,
    ...reviewsPool[j % reviewsPool.length]
  }))

  return {
    id,
    name: i === 0
      ? productNames[0]
      : `${productNames[(i + 1) % productNames.length]} ${id}号`,
    categoryId,
    categoryName: categories.find((c) => c.id === categoryId).name,
    price,
    originalPrice,
    sales: i === 0 ? 1000994 : (i * 12345) % 50000,
    stock: ((i * 13) % 200) + 10,
    status: i % 7 === 0 ? 0 : 1,
    services: ['七天无理由退货', '48小时发货'],
    reviewCount,
    reviews,
    description: `这是第 ${id} 号商品的描述信息，用于测试。`,
    image: FIXED_PRODUCT_IMAGE,
    images: [FIXED_PRODUCT_IMAGE],
    createdAt: `2023-${String((i % 12) + 1).padStart(2, '0')}-${String((i % 28) + 1).padStart(2, '0')}`
  }
})
