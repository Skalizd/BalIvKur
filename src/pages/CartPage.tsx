import { Link } from 'react-router-dom'

export default function CartPage() {
  return (
    <section className="intro">
      <h1>Корзина</h1>
      <p>Здесь будут выбранные товары и общая стоимость заказа.</p>
      <p><Link to="/checkout">Оформить заказ</Link></p>
    </section>
  )
}
