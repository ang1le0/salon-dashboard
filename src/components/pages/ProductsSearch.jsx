import { useEffect, useState } from "react";

function ProductsSearch() {
  const [query, setQuery] = useState("");
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!query.trim()) {
      setProducts([]);
      return;
    }

    setLoading(true);

    fetch("https://makeup-api.herokuapp.com/api/v1/products.json")
      .then((res) => res.json())
      .then((data) => {
        const q = query.toLowerCase();

        const filtered = data.filter(
          (product) =>
            product.name?.toLowerCase().includes(q) ||
            product.brand?.toLowerCase().includes(q)
        );

        setProducts(filtered);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, [query]);

  return (
    <div className="search-page">
      <h2 className="search-title">البحث عن منتجات المكياج 💄</h2>

      <input
        type="text"
        placeholder="ابحث عن منتج أو براند (مثال: maybelline)"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="search-input"
      />

      {loading && <p className="search-status">جاري البحث...</p>}

      {!loading && query && products.length === 0 && (
        <p className="search-status">لا توجد نتائج</p>
      )}

      <div className="products-grid">
        {products.map((p) => (
          <div key={p.id} className="product-card">
            <img
              src={p.image_link}
              alt={p.name}
              onError={(e) =>
                (e.target.src = "https://via.placeholder.com/200")
              }
            />
            <h4>{p.name}</h4>
            <p className="brand">{p.brand}</p>
            <p className="price">
              {p.price ? `$${p.price} `: "—"}
            </p>
            <span className="type">{p.product_type}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductsSearch;