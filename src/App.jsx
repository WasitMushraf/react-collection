import { useMemo, useState } from 'react'
import './App.css'
import { categories, menuItems } from './data'

const ratingSteps = [0, 3, 4, 4.5]

function App() {
  const priceBounds = useMemo(() => {
    const prices = menuItems.map((item) => item.price)
    return { min: Math.min(...prices), max: Math.max(...prices) }
  }, [])

  const [selectedCategory, setSelectedCategory] = useState('All')
  const [minRating, setMinRating] = useState(0)
  const [maxPrice, setMaxPrice] = useState(priceBounds.max)

  const filteredItems = useMemo(() => {
    return menuItems.filter((item) => {
      const matchesCategory =
        selectedCategory === 'All' || item.category === selectedCategory
      const matchesRating = item.rating >= minRating
      const matchesPrice = item.price <= maxPrice
      return matchesCategory && matchesRating && matchesPrice
    })
  }, [selectedCategory, minRating, maxPrice])

  const activeFilters = [
    selectedCategory !== 'All' ? selectedCategory : null,
    minRating > 0 ? `≥ ${minRating.toFixed(1)}★` : null,
    maxPrice < priceBounds.max ? `$${maxPrice} max` : null,
  ].filter(Boolean)

  const resetFilters = () => {
    setSelectedCategory('All')
    setMinRating(0)
    setMaxPrice(priceBounds.max)
  }

  return (
    <div className="app-shell">
      <header className="hero">
        <p className="eyebrow">Fast Food Collection</p>
        <h1>Crave-worthy bites, curated for every mood</h1>
        <p className="subtitle">
          Explore burgers, pizzas, fries, and more — filter by category, rating,
          or price to find your next favorite.
        </p>
      </header>

      <section className="filters-panel">
        <div className="filters-header">
          <div>
            <h2>Menu Filters</h2>
            <p>Dial in the perfect combo without reloading the page.</p>
          </div>
          <button className="ghost-btn" onClick={resetFilters}>
            Reset Filters
          </button>
        </div>

        <div className="filters-grid">
          <div className="filter-card">
            <div className="filter-label">Category</div>
            <div className="chip-list">
              {categories.map((category) => (
                <button
                  key={category}
                  className={`chip ${
                    selectedCategory === category ? 'chip--active' : ''
                  }`}
                  onClick={() => setSelectedCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          <div className="filter-card">
            <div className="filter-label">
              Rating · <span>{minRating.toFixed(1)}★ & up</span>
            </div>
            <input
              type="range"
              min="0"
              max="5"
              step="0.5"
              value={minRating}
              onChange={(event) => setMinRating(Number(event.target.value))}
            />
            <div className="step-labels">
              {ratingSteps.map((step) => (
                <span key={step}>{step}★</span>
              ))}
              <span>5★</span>
            </div>
          </div>

          <div className="filter-card">
            <div className="filter-label">
              Price · <span>Up to ${maxPrice}</span>
            </div>
            <input
              type="range"
              min={priceBounds.min}
              max={priceBounds.max}
              value={maxPrice}
              onChange={(event) => setMaxPrice(Number(event.target.value))}
            />
            <div className="step-labels">
              <span>${priceBounds.min}</span>
              <span>${priceBounds.max}</span>
            </div>
          </div>
        </div>

        {activeFilters.length > 0 && (
          <div className="active-filters">
            <span>Active:</span>
            {activeFilters.map((filter) => (
              <span key={filter} className="active-pill">
                {filter}
              </span>
            ))}
          </div>
        )}
      </section>

      <section className="menu-section">
        <header className="menu-header">
          <div>
            <p className="eyebrow">Featured Picks</p>
            <h2>
              {filteredItems.length} {filteredItems.length === 1 ? 'item' : 'items'}{' '}
              match your filters
            </h2>
          </div>
        </header>

        {filteredItems.length === 0 ? (
          <div className="empty-state">
            <p>No items found for the selected filters.</p>
            <button className="ghost-btn" onClick={resetFilters}>
              Clear filters
            </button>
          </div>
        ) : (
          <div className="menu-grid">
            {filteredItems.map((item) => (
              <article key={item.id} className="menu-card">
                <div className="menu-card__image">
                  <img src={item.image} alt={item.name} loading="lazy" />
                  <span className="menu-card__category">{item.category}</span>
                </div>
                <div className="menu-card__body">
                  <div className="menu-card__title">
                    <h3>{item.name}</h3>
                    <span className="price-tag">${item.price}</span>
                  </div>
                  <p className="menu-card__description">{item.description}</p>
                  <div className="menu-card__meta">
                    <span className="rating">{item.rating.toFixed(1)}★</span>
                    <button className="primary-btn">Add to tray</button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  )
}

export default App
