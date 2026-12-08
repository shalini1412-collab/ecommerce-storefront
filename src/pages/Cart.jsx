
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import CartItem from "../components/CartItem";
import "../styles/Cart.css";

function Cart() {
  const { cartItems, cartCount, cartTotal, clearCart } = useCart();

  return (
    <div className="cart-container">
      <h1>Shopping Cart</h1>

      {cartItems.length === 0 ? (
        <div className="empty-cart">
          <h2>Your cart is empty!</h2>
          <p>Looks like you haven't added anything yet.</p>
          <Link to="/" className="continue-shopping">
            Continue Shopping
          </Link>
        </div>
      ) : (
        <div className="cart-content">
          <div className="cart-items">
            {cartItems.map((item) => (
              <CartItem key={item.id} item={item} />
            ))}
          </div>

          <div className="cart-summary">
            <h2>Order Summary</h2>

            <p>Total Items: {cartCount}</p>

            <h3>
              Grand Total: ${cartTotal.toFixed(2)}
            </h3>

            <button onClick={clearCart}>
              Clear Cart
            </button>

            <button onClick={() => alert("Checkout feature coming soon!")}>
              Proceed to Checkout
            </button>

            <Link to="/">Continue Shopping</Link>
          </div>
        </div>
      )}
    </div>
  );
}

export default Cart;
