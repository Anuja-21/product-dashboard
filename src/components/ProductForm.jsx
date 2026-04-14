import { useState, useEffect } from "react";

const ProductForm = ({ addProduct, updateProduct, selected }) => {
  const [form, setForm] = useState({
    name: "",
    quantity: "",
    category: "",
    price: ""
  });

  useEffect(() => {
    if (selected) setForm(selected);
  }, [selected]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name || !form.quantity || !form.category || !form.price) {
      alert("All fields required");
      return;
    }

    if (selected) {
      updateProduct(form);
    } else {
      addProduct(form);
    }

    setForm({ name: "", quantity: "", category: "", price: "" });
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <input
        name="name"
        placeholder="Product Name"
        value={form.name}
        onChange={handleChange}
      />

      <input
        name="quantity"
        placeholder="Quantity"
        type="number"
        value={form.quantity}
        onChange={handleChange}
      />

      <select
        name="category"
        value={form.category}
        onChange={handleChange}
      >
        <option value="">Select Category</option>
        <option>Electronics</option>
        <option>Clothing</option>
        <option>Food</option>
      </select>

      <input
        name="price"
        placeholder="Price"
        type="number"
        value={form.price}
        onChange={handleChange}
      />

      <button type="submit">
        {selected ? "Update Product" : "Add Product"}
      </button>
    </form>
  );
};

export default ProductForm;