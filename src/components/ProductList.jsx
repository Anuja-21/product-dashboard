import ProductCard from "./ProductCard";

const ProductList = ({ products, onEdit, onDelete }) => {
  if (products.length === 0) {
    return <p className="empty">No products found</p>;
  }

  return (
    <div className="product-grid">
      {products.map((p) => (
        <ProductCard
          key={p.id}
          product={p}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
};

export default ProductList;