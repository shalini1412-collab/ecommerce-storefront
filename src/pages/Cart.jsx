
import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import CartItem from "../components/CartItem";
import "../styles/Cart.css";

function Cart() {
  const { cartItems, cartCount, cartTotal, clearCart } = useCart();

  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);

  const handleCheckout = (e) => {
    e.preventDefault();
    clearCart();
    setOrderPlaced(true);
  };

  if (orderPlaced) {
    return (
      <div className="cart-container">
        <div className="order-success">
          <div className="success-icon">✓</div>
          <h1>Order Placed Successfully!</h1>
          <p>Thank you for shopping with ShopEase.</p>
          <p>Your demo order has been confirmed.</p>
          <Link to="/" className="continue-shopping">
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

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

            <h3>Grand Total: ${cartTotal.toFixed(2)}</h3>

            <button onClick={clearCart}>
              Clear Cart
            </button>

            <button onClick={() => setCheckoutOpen(!checkoutOpen)}>
              {checkoutOpen ? "Close Checkout" : "Proceed to Checkout"}
            </button>

            {checkoutOpen && (
              <form className="checkout-form" onSubmit={handleCheckout}>
                <h2>Delivery Details</h2>

                <label>Full Name</label>
                <input
                  type="text"
                  placeholder="Enter your full name"
                  required
                />

                <label>Email Address</label>
                <input
                  type="email"
                  placeholder="Enter your email"
                  required
                />

                <label>Phone Number</label>
                <input
                  type="tel"
                  placeholder="Enter your phone number"
                  pattern="[0-9]{10}"
                  title="Enter a valid 10-digit phone number"
                  required
                />

                <label>Delivery Address</label>
                <textarea
                  placeholder="Enter your complete address"
                  rows="3"
                  required
                />

                <label>City</label>
                <input
                  type="text"
                  placeholder="Enter your city"
                  required
                />

                <label>PIN Code</label>
                <input
                  type="text"
                  placeholder="Enter 6-digit PIN code"
                  pattern="[0-9]{6}"
                  title="Enter a valid 6-digit PIN code"
                  required
                />

                <button type="submit">
                  Place Order
                </button>
              </form>
            )}

            <Link to="/">Continue Shopping</Link>
          </div>
        </div>
      )}
    </div>
  );
}

export default Cart;
