import { Link, NavLink } from 'react-router-dom'

export default function Header() {
  return (
    <header>
      <div className="container header">
        <Link className="brand" to="/">БалИвКур</Link>
        <nav className="menu" aria-label="Основное меню">
          <NavLink to="/" end>Главная</NavLink>
          <NavLink to="/catalog">Каталог</NavLink>
          <NavLink to="/favorites">Избранное</NavLink>
          <NavLink to="/cart">Корзина</NavLink>
          <NavLink to="/seller/products/new">Добавление товара</NavLink>
        </nav>
      </div>
    </header>
  )
}
