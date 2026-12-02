import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <section className="intro">
      <h1>Страница не найдена</h1>
      <p>Проверьте адрес или вернитесь к списку товаров.</p>
      <p><Link to="/">Вернуться на главную</Link></p>
    </section>
  )
}
