import { useState, useEffect } from "react";

const API_URL = "https://codevector-task-pdqd.onrender.com";

export default function App() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [cursor, setCursor] = useState(null);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);

  const fetchProducts = async (reset = false) => {
    setLoading(true);
    try {
      let url = `${API_URL}/products?limit=20`;
      if (selectedCategory) url += `&category=${selectedCategory}`;
      if (!reset && cursor) url += `&cursor=${cursor}`;

      const res = await fetch(url);
      const data = await res.json();

      if (reset) {
        setProducts(data.data);
      } else {
        setProducts((prev) => [...prev, ...data.data]);
      }

      setCursor(data.nextCursor);
      setHasMore(data.nextCursor !== null);
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchProducts(true);
  }, [selectedCategory]);

  useEffect(() => {
    fetch(`${API_URL}/categories`)
      .then((res) => res.json())
      .then((data) => setCategories(data.data));
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold text-center mb-6">Product Browser</h1>

      {/* Category Dropdown */}
      <div className="flex justify-center mb-6">
        <select
          className="border p-2 rounded-lg bg-white shadow"
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
        >
          <option value="">All Categories</option>
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {products.map((product) => (
          <div key={product.id} className="bg-white rounded-lg shadow p-4">
            <h2 className="font-semibold text-lg">{product.name}</h2>
            <p className="text-gray-500 text-sm">{product.category}</p>
            <p className="text-green-600 font-bold mt-2">₹{product.price}</p>
          </div>
        ))}
      </div>

      {/* Load More Button */}
      <div className="flex justify-center mt-6">
        {hasMore && (
          <button
            onClick={() => fetchProducts(false)}
            disabled={loading}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50"
          >
            {loading ? "Loading..." : "Load More"}
          </button>
        )}
        {!hasMore && <p className="text-gray-500">No more products!</p>}
      </div>
    </div>
  );
}
