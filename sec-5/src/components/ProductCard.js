
    import { Link } from "react-router-dom";
    import { useCart } from "../context/CartContext";
function ProductCard({ product }) {
  const { addToCart } = useCart();
  
  const handleAddToCart = () => {
    addToCart(product);
  };

  return (
    <div className="product-card">
      <img
        src={product.image}
        alt={product.title}
        className="product-image"
      />

      <div className="product-content">
        <h3 className="product-title">{product.title}</h3>

        <p className="product-category">{product.category}</p>

        <p className="product-price">${product.price}</p>

        <Link to={`/product/${product.id}`} className="details-btn">
          View Details
        </Link>
        <button 
          className="add-to-cart-btn"
          onClick={handleAddToCart}
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}

export default ProductCard;
