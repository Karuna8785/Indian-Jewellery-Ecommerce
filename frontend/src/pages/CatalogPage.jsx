import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { productsApi } from "../api/products";
import FilterSidebar from "../components/FilterSidebar";
import ProductCard from "../components/ProductCard";
import LoadingState from "../components/LoadingState";

export default function CatalogPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);

  const [filters, setFilters] = useState({
    search: searchParams.get("search") || "",
    category: searchParams.get("category") || "",
    material: searchParams.get("material") || "",
    min_price: searchParams.get("min_price") || "",
    max_price: searchParams.get("max_price") || "",
    sort: searchParams.get("sort") || "featured",
  });

  useEffect(() => {
    setFilters((prev) => ({
      ...prev,
      search: searchParams.get("search") || "",
      category: searchParams.get("category") || "",
    }));
  }, [searchParams]);

  useEffect(() => {
    productsApi.listCategories().then(setCategories).catch(() => {});
  }, []);

  useEffect(() => {
    setLoading(true);
    productsApi
      .listProducts(filters)
      .then((res) => {
        setProducts(res.items || []);
        setTotal(res.total || 0);
      })
      .finally(() => setLoading(false));
  }, [filters]);

  const handleChange = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const handleReset = () => {
    setSearchParams({});
    setFilters({
      search: "",
      category: "",
      material: "",
      min_price: "",
      max_price: "",
      sort: "featured",
    });
  };

  return (
    <div className="container section" style={{ paddingTop: 36 }}>
      <div className="catalog-header">
        <div>
          <span className="section-kicker">JewelKart Treasury</span>
          <h1>Explore All Jewellery</h1>
        </div>
        <p style={{ color: "var(--ink-muted)" }}>{total} handcrafted pieces found</p>
      </div>

      <div className="catalog-layout">
        <FilterSidebar
          categories={categories}
          filters={filters}
          onChange={handleChange}
          onReset={handleReset}
        />

        <div>
          {loading ? (
            <LoadingState />
          ) : products.length === 0 ? (
            <div className="card" style={{ padding: 48, textAlign: "center" }}>
              <h3>No matching jewellery found</h3>
              <p style={{ color: "var(--ink-muted)", margin: "10px 0 18px" }}>
                Try clearing your price or material filters to discover more pieces.
              </p>
              <button type="button" className="btn btn-primary" onClick={handleReset}>
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid-3">
              {products.map((prod) => (
                <ProductCard key={prod.id} product={prod} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
