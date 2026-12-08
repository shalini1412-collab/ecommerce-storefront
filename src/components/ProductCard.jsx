
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import "../styles/ProductCard.css";

function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <div className="product-card">
      <Link to={`/product/${product.id}`} className="product-image-link">
        <img src={product.image} alt={product.title} />
      </Link>

      <div className="product-info">
        <h3>{product.title}</h3>

        <p className="product-price">
          ${product.price.toFixed(2)}
        </p>

        <p className="product-rating">
          ⭐ {product.rating?.rate ?? "N/A"} 
          ({product.rating?.count ?? 0} reviews)
        </p>

        <button onClick={() => addToCart(product)}>
          Add to Cart
        </button>

        <Link to={`/product/${product.id}`}>
          View Details
        </Link>
      </div>
    </div>
  );
}

export default ProductCard;
