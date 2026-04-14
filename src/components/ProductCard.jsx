const ProductCard = ({ product, onEdit, onDelete }) => {
  const total = product.price * product.quantity;

  return (
    <div className="card">
      <h3>{product.name}</h3>
      <p>Category: {product.category}</p>
      <p>Qty: {product.quantity}</p>

      <p className="price">₹{product.price}</p>
      <p>Total: ₹{total}</p>

      <div className="actions">
        <button className="edit" onClick={() => onEdit(product)}>
          Edit
        </button>
        <button className="delete" onClick={() => onDelete(product.id)}>
          Delete
        </button>
      </div>
    </div>
  );
};

export default ProductCard;