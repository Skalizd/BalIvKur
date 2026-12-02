import { Link } from 'react-router-dom'
import type { Product } from '../types/product'

const formatPrice = new Intl.NumberFormat('ru-RU', {
  style: 'currency',
  currency: 'RUB',
  maximumFractionDigits: 0,
})

export default function ProductCard({ product }: { product: Product }) {
  const hasDiscount = product.oldPrice !== null && product.oldPrice > product.price
  let status = 'В наличии'

  if (product.stock === 0) {
    status = 'Нет в наличии'
  } else if (hasDiscount) {
    status = 'Скидка'
  }

  return (
    <article className="card">
      <p className="category">{product.category}</p>
      <h3><Link to={`/product/${product.id}`}>{product.title}</Link></h3>
      <p className="description">{product.description}</p>
      <p className="price">
        <strong>{formatPrice.format(product.price)}</strong>
        {product.stock > 0 && hasDiscount && product.oldPrice !== null && (
          <del>{formatPrice.format(product.oldPrice)}</del>
        )}
      </p>
      <div className="card-footer">
        <span className={product.stock === 0 ? 'unavailable' : 'available'}>{status}</span>
        <span aria-label={`Рейтинг ${product.rating} из 5`}>★ {product.rating.toLocaleString('ru-RU')}</span>
      </div>
    </article>
  )
}
