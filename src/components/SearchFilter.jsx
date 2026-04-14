import { useState, useEffect } from "react";

const SearchFilter = ({ products, setFiltered }) => {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [sort, setSort] = useState("");

  useEffect(() => {
    let result = [...products];

    // 🔍 Search
    if (search) {
      result = result.filter((p) =>
        p.name.toLowerCase().includes(search.toLowerCase())
      );
    }

    // 📂 Category Filter
    if (category) {
      result = result.filter((p) => p.category === category);
    }

    // 💰 Sort
    if (sort === "low") {
      result.sort((a, b) => a.price - b.price);
    } else if (sort === "high") {
      result.sort((a, b) => b.price - a.price);
    }

    setFiltered(result);
  }, [search, category, sort, products]);

  return (
  <div className="filter-bar">
    <input
      placeholder="🔍 Search..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
    />

    <select onChange={(e) => setCategory(e.target.value)}>
      <option value="">All</option>
      <option>Electronics</option>
      <option>Clothing</option>
      <option>Food</option>
    </select>

    <select onChange={(e) => setSort(e.target.value)}>
      <option value="">Sort</option>
      <option value="low">Low → High</option>
      <option value="high">High → Low</option>
    </select>
  </div>
);
};

export default SearchFilter;