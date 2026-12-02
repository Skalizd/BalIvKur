import { Link } from 'react-router-dom'

export default function FavoritesPage() {
  return (
    <section className="intro">
      <h1>Избранное</h1>
      <p>Здесь будут товары, которые покупатель сохранил.</p>
      <p><Link to="/catalog">Перейти в каталог</Link></p>
    </section>
  )
}
