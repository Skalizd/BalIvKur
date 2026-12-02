import { Link, useParams } from 'react-router-dom'
import { products } from '../data/mockProducts'

export default function ProductPage() {
  const { productId } = useParams()
  const product = products.find((item) => item.id === productId)

  return (
    <section className="intro">
      <h1>Карточка товара</h1>
      <p>{product ? product.title : 'Товар не найден.'}</p>
      <p>На этой странице будут описание, цена и наличие товара.</p>
      <p><Link to="/catalog">Перейти в каталог</Link></p>
    </section>
  )
}
