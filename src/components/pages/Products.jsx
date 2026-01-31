import { useState, useEffect } from "react";
import servicesData from "../../data/servicesData";

function Products() {
  
  const [products, setProducts] = useState(() => {
    const saved = localStorage.getItem("services");
    return saved ? JSON.parse(saved) : servicesData;
  });

  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");
  const [status, setStatus] = useState("نشط");

  
  useEffect(() => {
    localStorage.setItem("services", JSON.stringify(products));
  }, [products]);

  const addProduct = () => {
    if (!name  ||!category || !price) return;

    const newProduct = {
      id: Date.now(),
      name,
      category,
      price: Number(price),
      status,
    };

    setProducts([...products, newProduct]);

    setName("");
    setCategory("");
    setPrice("");
    setStatus("نشط");
    setShowForm(false);
  };

  const deleteProduct = (id) => {
    setProducts(products.filter((p) => p.id !== id));
  };

  const toggleStatus = (id) => {
    setProducts(
      products.map((product) =>
        product.id === id
          ? {
              ...product,
              status: product.status === "نشط" ? "غير نشط" : "نشط",
            }
          : product
      )
    );
  };

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <h2>خدماتنا</h2>
        <button onClick={() => setShowForm(true)}>إضافة خدمة</button>
      </div>

      {showForm && (
        <div className="modal-overlay">
          <div className="modal-box">
            <h3>إضافة خدمة</h3>

            <input
              placeholder="اسم الخدمة"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />

            <input
              placeholder="الفئة"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            />

            <input
              type="number"
              placeholder="السعر"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
            />

            <select value={status} onChange={(e) => setStatus(e.target.value)}>
              <option value="نشط">نشط</option>
              <option value="غير نشط">غير نشط</option>
            </select>

            <div className="modal-actions">
              <button onClick={addProduct}>حفظ</button>
              <button onClick={() => setShowForm(false)}>إلغاء</button>
            </div>
          </div>
        </div>
      )}

      <table>
        <thead>
          <tr>
            <th>الخدمة</th>
            <th>الفئة</th>
            <th>السعر</th>
            <th>الحالة</th>
            <th>الإجراءات</th>
          </tr>
        </thead>

        <tbody>
          {products.map((product) => (
            <tr key={product.id}>
              <td>{product.name}</td>
              <td>{product.category}</td>
              <td>{product.price} ر.س</td>
              <td>
                <span
                  className={
                    product.status === "نشط"
                      ? "status-active"
                      : "status-inactive"
                  }
                >
                  {product.status}
                </span>
              </td>
              <td>
                <button onClick={() => toggleStatus(product.id)}>
                  تغيير الحالة
                </button>
                <button onClick={() => deleteProduct(product.id)}>
                  حذف
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Products;