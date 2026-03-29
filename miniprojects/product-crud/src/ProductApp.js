import { useState, useEffect } from "react";
import axios from "axios";

function ProductApp() {
  const [products, setProducts] = useState([]);
  const [title, setTitle] = useState("");
  const [editingId, setEditingId] = useState(null);

  const API = "https://fakestoreapi.com/products";

  // 📖 READ
  useEffect(() => {
    axios.get(API)
      .then(res => setProducts(res.data))
      .catch(err => console.log(err));
  }, []);

  // ➕ CREATE
  const addProduct = () => {
    if (!title) return;

    axios.post(API, { title })
      .then(res => {
        setProducts([...products, res.data]);
        setTitle("");
      });
  };

  // ❌ DELETE
  const deleteProduct = (id) => {
    axios.delete(`${API}/${id}`)
      .then(() => {
        setProducts(products.filter(p => p.id !== id));
      });
  };

  // ✏️ UPDATE
  const updateProduct = () => {
    axios.put(`${API}/${editingId}`, { title })
      .then(res => {
        const updated = products.map(p =>
          p.id === editingId ? res.data : p
        );
        setProducts(updated);
        setEditingId(null);
        setTitle("");
      });
  };

  // 🟡 Edit button
  const editProduct = (product) => {
    setTitle(product.title);
    setEditingId(product.id);
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Product CRUD App 🛒</h2>

      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Enter product"
      />

      {editingId ? (
        <button onClick={updateProduct}>Update</button>
      ) : (
        <button onClick={addProduct}>Add</button>
      )}

      <hr />

      {products.map(p => (
        <div key={p.id}>
          <h4>{p.title}</h4>
          <button onClick={() => editProduct(p)}>Edit</button>
          <button onClick={() => deleteProduct(p.id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}

export default ProductApp;