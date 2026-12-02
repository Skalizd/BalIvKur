import { Link } from 'react-router-dom'

export default function CatalogPage() {
  return (
    <section className="intro">
      <h1>Каталог</h1>
      <p>Здесь будут собраны все товары с фильтрами и сортировкой.</p>
      <p><Link to="/">Посмотреть товары на главной</Link></p>
    </section>
  )
}
