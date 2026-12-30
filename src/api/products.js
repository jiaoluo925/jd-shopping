import { products } from '@/mock/products'

const delay = (ms = 300) => new Promise((resolve) => setTimeout(resolve, ms))

export async function getProducts () {
  await delay()
  return products
}

export async function getProductById (id) {
  await delay()
  const item = products.find((p) => p.id === Number(id))
  if (!item) {
    throw new Error('商品不存在')
  }
  return item
}
