import { Link } from "react-router-dom";

export default function CategoryGrid({ categories = [] }) {
  return (
    <section className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-kicker">Curated Traditions</span>
          <h2 className="section-title">Shop by Category</h2>
          <p className="section-subtitle">
            Explore eight iconic collections spanning bridal grandeur, daily gold elegance, and artisanal silver.
          </p>
          <div className="ornament-divider">✦</div>
        </div>

        <div className="grid-4">
          {categories.map((cat) => (
            <Link key={cat.id} to={`/catalog?category=${cat.slug}`} className="category-card card">
              <div className="category-thumb">
                <img src={cat.image_url || "/assets/cat-gold.svg"} alt={cat.name} />
              </div>
              <div className="category-body">
                <h3>{cat.name}</h3>
                <p>{cat.product_count} {cat.product_count === 1 ? "Piece" : "Pieces"}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
