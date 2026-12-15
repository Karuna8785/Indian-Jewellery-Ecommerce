import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { productsApi } from "../api/products";
import HeroBanner from "../components/HeroBanner";
import TrustStrip from "../components/TrustStrip";
import CategoryGrid from "../components/CategoryGrid";
import ProductCard from "../components/ProductCard";
import OffersBanner from "../components/OffersBanner";
import Testimonials from "../components/Testimonials";
import LoadingState from "../components/LoadingState";

export default function HomePage() {
  const [categories, setCategories] = useState([]);
  const [featured, setFeatured] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      productsApi.listCategories(),
      productsApi.listProducts({ featured: true, page_size: 8 }),
    ])
      .then(([cats, prods]) => {
        setCategories(cats);
        setFeatured(prods.items || []);
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      <HeroBanner />
      <TrustStrip />
      {loading ? (
        <LoadingState />
      ) : (
        <>
          <CategoryGrid categories={categories} />

          <section className="section" style={{ paddingTop: 12 }}>
            <div className="container">
              <div className="section-header">
                <span className="section-kicker">Signature Pieces</span>
                <h2 className="section-title">Featured Collections</h2>
                <p className="section-subtitle">
                  Handpicked bridal sets, 22K gold heirlooms, and artisanal silver favourites.
                </p>
                <div className="ornament-divider">✦</div>
              </div>

              <div className="grid-4">
                {featured.map((prod) => (
                  <ProductCard key={prod.id} product={prod} />
                ))}
              </div>

              <div style={{ textAlign: "center", marginTop: 36 }}>
                <Link to="/catalog" className="btn btn-primary">
                  View All Jewellery <ArrowRight size={17} />
                </Link>
              </div>
            </div>
          </section>
        </>
      )}
      <OffersBanner />
      <Testimonials />
    </div>
  );
}
