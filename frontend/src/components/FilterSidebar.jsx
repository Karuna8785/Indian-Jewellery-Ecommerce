const MATERIALS = ["Gold", "Silver", "Diamond", "Kundan", "Polki"];

export default function FilterSidebar({
  categories = [],
  filters,
  onChange,
  onReset,
}) {
  return (
    <aside className="filter-sidebar card">
      <div className="filter-header">
        <h3>Refine Jewellery</h3>
        <button type="button" className="btn-link" onClick={onReset}>
          Reset All
        </button>
      </div>

      <div className="filter-group">
        <label>Search</label>
        <input
          type="text"
          className="input"
          placeholder="Name, motif, stone..."
          value={filters.search}
          onChange={(e) => onChange("search", e.target.value)}
        />
      </div>

      <div className="filter-group">
        <label>Category</label>
        <select
          className="select"
          value={filters.category}
          onChange={(e) => onChange("category", e.target.value)}
        >
          <option value="">All Categories</option>
          {categories.map((c) => (
            <option key={c.id} value={c.slug}>
              {c.name}
            </option>
          ))}
        </select>
      </div>

      <div className="filter-group">
        <label>Material</label>
        <select
          className="select"
          value={filters.material}
          onChange={(e) => onChange("material", e.target.value)}
        >
          <option value="">All Materials</option>
          {MATERIALS.map((m) => (
            <option key={m} value={m}>
              {m}
            </option>
          ))}
        </select>
      </div>

      <div className="filter-group">
        <label>Price Range (₹)</label>
        <div className="price-inputs">
          <input
            type="number"
            className="input"
            placeholder="Min ₹"
            value={filters.min_price}
            onChange={(e) => onChange("min_price", e.target.value)}
          />
          <input
            type="number"
            className="input"
            placeholder="Max ₹"
            value={filters.max_price}
            onChange={(e) => onChange("max_price", e.target.value)}
          />
        </div>
      </div>

      <div className="filter-group">
        <label>Sort By</label>
        <select
          className="select"
          value={filters.sort}
          onChange={(e) => onChange("sort", e.target.value)}
        >
          <option value="featured">Featured Heritage</option>
          <option value="price_asc">Price: Low to High</option>
          <option value="price_desc">Price: High to Low</option>
          <option value="newest">Newest Arrivals</option>
        </select>
      </div>
    </aside>
  );
}
