import { useState } from "react";
import ProductForm from "./components/ProductForm";
import ProductList from "./components/ProductList";
import SearchFilter from "./components/SearchFilter";
import "./styles.css";

function App() {
  const [products, setProducts] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [selected, setSelected] = useState(null);

  // Add
  const addProduct = (product) => {
    const newProduct = { ...product, id: Date.now() };
    const updated = [...products, newProduct];
    setProducts(updated);
    setFiltered(updated);
  };

  // Update
  const updateProduct = (updatedProduct) => {
    const updatedList = products.map((p) =>
      p.id === updatedProduct.id ? updatedProduct : p
    );
    setProducts(updatedList);
    setFiltered(updatedList);
    setSelected(null);
  };

  // Delete
  const deleteProduct = (id) => {
    const updated = products.filter((p) => p.id !== id);
    setProducts(updated);
    setFiltered(updated);
  };

  return (
    <div className="container">
      <h1>📦 Product Inventory Dashboard</h1>

      <ProductForm
        addProduct={addProduct}
        updateProduct={updateProduct}
        selected={selected}
      />

      <SearchFilter
        products={products}
        setFiltered={setFiltered}
      />

      <ProductList
        products={filtered}
        onEdit={setSelected}
        onDelete={deleteProduct}
      />
    </div>
  );
}

export default App;