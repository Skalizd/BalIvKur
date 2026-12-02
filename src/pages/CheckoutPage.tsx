import { Link } from 'react-router-dom'

export default function CheckoutPage() {
  return (
    <section className="intro">
      <h1>Оформление заказа</h1>
      <p>Здесь покупатель сможет указать контактные данные и выбрать доставку.</p>
      <p><Link to="/cart">Вернуться в корзину</Link></p>
    </section>
  )
}
