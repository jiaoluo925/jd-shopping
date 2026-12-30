// mock/products.js
import { defineMock } from 'vite-plugin-mock'

// 写死的固定图片
const FIXED_PRODUCT_IMAGE = '/images/product.png'
const FIXED_AVATAR = '/images/avatar.png'

const categories = [
  { id: 1, name: '手机数码' },
  { id: 2, name: '服装鞋帽' },
  { id: 3, name: '食品生鲜' },
  { id: 4, name: '家居日用' },
  { id: 5, name: '图书文具' },
]

const productNames = [
  '三星手机 SAMSUNG Galaxy S23 8GB+256GB 超视觉夜拍系统 超清夜景 悠雾紫 5G手机',
  '苹果 iPhone 15 128GB 粉色 支持5G 双卡双待',
  '小米 14 Pro 16GB+512GB 黑色 徕卡光学镜头',
  '华为 Mate 60 Pro 12GB+512GB 雅川青',
  '无线蓝牙降噪耳机 长续航 运动入耳式',
  '纯棉短袖T恤 男女同款 宽松百搭',
]

const reviewsPool = [
  {
    username: '谷神不死',
    avatar: FIXED_AVATAR,
    rating: 3,
    content: '质量很不错 挺喜欢的',
    createdAt: '2023-03-21 15:01:35',
  },
  {
    username: '京东小买家',
    avatar: FIXED_AVATAR,
    rating: 5,
    content: '物流很快，包装完好，使用体验很好！',
    createdAt: '2023-05-12 09:30:00',
  },
  {
    username: '手机控',
    avatar: FIXED_AVATAR,
    rating: 4,
    content: '性价比高，拍照清晰，续航也不错。',
    createdAt: '2023-08-08 20:18:22',
  },
]

// 生成 30 条商品数据
const products = Array.from({ length: 30 }, (_, i) => {
  const id = i + 1
  const categoryId = (i % categories.length) + 1
  const price = i === 0 ? 0.01 : Number((99 + i * 88.5).toFixed(2))
  const originalPrice = i === 0 ? 0.04 : Number((price * 1.2).toFixed(2))

  const reviewCount = i === 0 ? 30 : (i * 7) % 80
  const reviews = Array.from({ length: Math.min(reviewCount, 3) }, (_, j) => ({
    id: id * 100 + j + 1,
    ...reviewsPool[j % reviewsPool.length],
  }))

  return {
    id,
    name: i === 0
      ? productNames[0]
      : `${productNames[(i + 1) % productNames.length]} ${id}号`,
    categoryId,
    categoryName: categories.find(c => c.id === categoryId).name,
    price,
    originalPrice,
    sales: i === 0 ? 1000994 : (i * 12345) % 50000,
    stock: (i * 13) % 200 + 10,
    status: i % 7 === 0 ? 0 : 1,
    services: ['七天无理由退货', '48小时发货'],
    reviewCount,
    reviews,
    description: `这是第 ${id} 号商品的描述信息，用于测试。`,
    image: FIXED_PRODUCT_IMAGE,
    images: [FIXED_PRODUCT_IMAGE],
    createdAt: `2023-${String((i % 12) + 1).padStart(2, '0')}-${String((i % 28) + 1).padStart(2, '0')}`,
  }
})

export default defineMock([
  // 分类列表
  {
    url: '/api/categories',
    method: 'get',
    response: () => ({ code: 200, message: 'success', data: categories }),
  },

  // 商品列表
  {
    url: '/api/products',
    method: 'get',
    response: ({ query }) => {
      const page = Number(query.page || 1)
      const pageSize = Number(query.pageSize || 10)
      const keyword = String(query.keyword || '').trim().toLowerCase()
      const categoryId = query.categoryId ? Number(query.categoryId) : null
      const status = query.status !== undefined && query.status !== ''
        ? Number(query.status)
        : null

      const filtered = products.filter((p) => {
        const matchKeyword = !keyword ||
          p.name.toLowerCase().includes(keyword) ||
          p.description.toLowerCase().includes(keyword)
        const matchCategory = categoryId === null || p.categoryId === categoryId
        const matchStatus = status === null || p.status === status
        return matchKeyword && matchCategory && matchStatus
      })

      const start = (page - 1) * pageSize
      return {
        code: 200,
        message: 'success',
        data: {
          list: filtered.slice(start, start + pageSize),
          total: filtered.length,
          page,
          pageSize,
        },
      }
    },
  },

  // 商品详情
  {
    url: '/api/products/:id',
    method: 'get',
    response: ({ url }) => {
      const id = Number(url.split('/').pop())
      const product = products.find((p) => p.id === id)
      if (!product) {
        return { code: 404, message: '商品不存在', data: null }
      }

      return {
        code: 200,
        message: 'success',
        data: {
          id: product.id,
          name: product.name,
          price: product.price,
          originalPrice: product.originalPrice,
          sales: product.sales,
          stock: product.stock,
          image: product.image,
          images: product.images,
          services: product.services,
          reviewCount: product.reviewCount,
          reviews: product.reviews,
          description: product.description,
          categoryId: product.categoryId,
          categoryName: product.categoryName,
          status: product.status,
        },
      }
    },
  },

  // 商品评价分页
  {
    url: '/api/products/:id/reviews',
    method: 'get',
    response: ({ url, query }) => {
      const id = Number(url.split('/')[3])
      const product = products.find((p) => p.id === id)
      if (!product) {
        return { code: 404, message: '商品不存在', data: null }
      }

      const page = Number(query.page || 1)
      const pageSize = Number(query.pageSize || 10)
      const list = product.reviews.slice((page - 1) * pageSize, page * pageSize)

      return {
        code: 200,
        message: 'success',
        data: {
          list,
          total: product.reviewCount,
          page,
          pageSize,
        },
      }
    },
  },

  // 新增商品
  {
    url: '/api/products',
    method: 'post',
    response: ({ body }) => {
      const category = categories.find((c) => c.id === Number(body.categoryId))
      const newProduct = {
        id: Math.max(0, ...products.map((p) => p.id)) + 1,
        name: body.name,
        categoryId: Number(body.categoryId),
        categoryName: category ? category.name : '未知分类',
        price: Number(body.price),
        originalPrice: Number(body.originalPrice || body.price),
        sales: 0,
        stock: Number(body.stock),
        status: body.status ?? 1,
        services: body.services || ['七天无理由退货', '48小时发货'],
        reviewCount: 0,
        reviews: [],
        description: body.description || '',
        image: FIXED_PRODUCT_IMAGE,
        images: [FIXED_PRODUCT_IMAGE],
        createdAt: new Date().toISOString().slice(0, 10),
      }
      products.unshift(newProduct)
      return { code: 200, message: '新增成功', data: newProduct }
    },
  },

  // 编辑商品
  {
    url: '/api/products/:id',
    method: 'put',
    response: ({ url, body }) => {
      const id = Number(url.split('/').pop())
      const index = products.findIndex((p) => p.id === id)
      if (index === -1) return { code: 404, message: '商品不存在', data: null }

      const category = categories.find((c) => c.id === Number(body.categoryId))
      products[index] = {
        ...products[index],
        ...body,
        id,
        price: Number(body.price ?? products[index].price),
        originalPrice: Number(body.originalPrice ?? products[index].originalPrice),
        stock: Number(body.stock ?? products[index].stock),
        categoryId: Number(body.categoryId ?? products[index].categoryId),
        categoryName: category ? category.name : products[index].categoryName,
        image: FIXED_PRODUCT_IMAGE,
        images: [FIXED_PRODUCT_IMAGE],
      }

      return { code: 200, message: '更新成功', data: products[index] }
    },
  },

  // 删除商品
  {
    url: '/api/products/:id',
    method: 'delete',
    response: ({ url }) => {
      const id = Number(url.split('/').pop())
      const index = products.findIndex((p) => p.id === id)
      if (index === -1) return { code: 404, message: '商品不存在', data: null }
      products.splice(index, 1)
      return { code: 200, message: '删除成功', data: null }
    },
  },

  // 上下架
  {
    url: '/api/products/:id/status',
    method: 'patch',
    response: ({ url, body }) => {
      const id = Number(url.split('/').pop())
      const product = products.find((p) => p.id === id)
      if (!product) return { code: 404, message: '商品不存在', data: null }
      product.status = Number(body.status)
      return { code: 200, message: '状态更新成功', data: product }
    },
  },
])