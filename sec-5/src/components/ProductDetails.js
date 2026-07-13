import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { GetProductById } from "../services/GetProductById";
import { useCart } from "../context/CartContext";

export function ProductDetails() {
  const [product, setProduct] = useState(null);
  const params = useParams();
  const productId = params.productId;
  const { addToCart } = useCart();
  console.log(productId)
  useEffect(() => {
    if (!productId) return;

    async function fetchProduct() {
      try {
        const data = await GetProductById(productId);
        setProduct(data);
      } catch (error) {
        console.error("Error loading product details:", error);
      }
    }
    fetchProduct();
  }, [productId]);

  if (!product) {
    return <div>Loading product details...</div>;
  }

  const handleAddToCart = () => {
    addToCart(product);
  };

  return (
    <div className="product-details-container">
      <Link to="/" className="back-btn">
        ← Back to Products
      </Link>

      <div className="product-details-card">
        <div className="product-image-section">
          <img src={product.image} alt={product.title} />
        </div>
        <div className="product-info-section">
          <h1>{product.title}</h1>
          <p className="category">{product.category}</p>
          <h2 className="price">${product.price}</h2>
          <p className="rating">
            ⭐ {product.rating?.rate ?? 0} ({product.rating?.count ?? 0} reviews)
          </p>
          <p className="description">{product.description}</p>
          <button className="add-cart-btn" onClick={handleAddToCart}>Add to Cart</button>
        </div>
      </div>
    </div>
  );
}
