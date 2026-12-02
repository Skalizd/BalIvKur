import { useEffect, useState } from 'react'
import ProductCard from '../components/ProductCard'
import { getProductsMock } from '../data/mockProducts'
import type { Product } from '../types/product'

export default function HomePage() {
  const [products, setProducts] = useState<Product[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('')
  const [featured, setFeatured] = useState(false)

  useEffect(() => {
    getProductsMock().then((data) => {
      setProducts(data)
      setIsLoading(false)
    })
  }, [])

  const categories = [...new Set(products.map((product) => product.category))]
  const availableCount = products.filter((product) => product.stock > 0).length
  const visibleProducts = products.filter((product) =>
    product.title.toLowerCase().includes(query.trim().toLowerCase()) &&
    (!category || product.category === category) &&
    (!featured || product.isFeatured)
  )

  return (
    <>
      <section className="intro">
        <h1>Учебный маркетплейс</h1>
        <p>Товары разных продавцов в одном каталоге. Сравните цены и проверьте наличие.</p>
      </section>

      <section aria-labelledby="products-heading">
        <div className="section-title">
          <h2 id="products-heading">Товары</h2>
          {!isLoading && <span>В наличии {availableCount} из {products.length}</span>}
        </div>

        {isLoading ? <p role="status">Загрузка...</p> : (
          <>
            <div className="filters">
              <label>
                Поиск
                <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} />
              </label>
              <label>
                Категория
                <select value={category} onChange={(event) => setCategory(event.target.value)}>
                  <option value="">Все категории</option>
                  {categories.map((name) => <option key={name}>{name}</option>)}
                </select>
              </label>
              <label className="checkbox">
                <input type="checkbox" checked={featured} onChange={(event) => setFeatured(event.target.checked)} />
                Только подборка
              </label>
            </div>

            {visibleProducts.length === 0 ? <p>Товары не найдены.</p> : (
              <div className="products">
                {visibleProducts.map((product) => <ProductCard key={product.id} product={product} />)}
              </div>
            )}
          </>
        )}
      </section>
    </>
  )
}
