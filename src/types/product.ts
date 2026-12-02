export type Product = {
  id: string
  title: string
  description: string
  price: number
  oldPrice: number | null
  category: string
  sellerId: string
  stock: number
  rating: number
  isFeatured: boolean
}
