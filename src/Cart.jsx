import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './Cart.css';

function Cart() {
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState([]);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    loadCart();
  }, []);

  const loadCart = () => {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    setCartItems(cart);
    calculateTotal(cart);
  };

  const calculateTotal = (items) => {
    const totalAmount = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    setTotal(totalAmount);
  };

  const updateQuantity = (id, change) => {
    const updatedCart = cartItems.map(item => {
      if (item.id === id) {
        const newQuantity = item.quantity + change;
        return { ...item, quantity: Math.max(1, newQuantity) };
      }
      return item;
    });
    
    setCartItems(updatedCart);
    localStorage.setItem('cart', JSON.stringify(updatedCart));
    calculateTotal(updatedCart);
  };

  const removeItem = (id) => {
    if (window.confirm('Remove this item from cart?')) {
      const updatedCart = cartItems.filter(item => item.id !== id);
      setCartItems(updatedCart);
      localStorage.setItem('cart', JSON.stringify(updatedCart));
      calculateTotal(updatedCart);
    }
  };

  const clearCart = () => {
    if (window.confirm('Clear all items from cart?')) {
      setCartItems([]);
      localStorage.setItem('cart', JSON.stringify([]));
      setTotal(0);
    }
  };

  const proceedToCheckout = () => {
    if (cartItems.length === 0) {
      alert('Your cart is empty!');
      return;
    }
    navigate('/checkout');
  };

  return (
    <div className="cart-container">
      {/* Header */}
      <div className="cart-header">
        <button className="back-btn" onClick={() => navigate('/home')}>
          ← Back to Shop
        </button>
        <h1>🛒 Shopping Cart</h1>
        {cartItems.length > 0 && (
          <button className="clear-btn" onClick={clearCart}>
            Clear Cart
          </button>
        )}
      </div>

      {/* Cart Content */}
      {cartItems.length === 0 ? (
        <div className="empty-cart">
          <div className="empty-icon">🛒</div>
          <h2>Your cart is empty</h2>
          <p>Add some products to get started!</p>
          <button className="shop-now-btn" onClick={() => navigate('/home')}>
            Shop Now
          </button>
        </div>
      ) : (
        <div className="cart-content">
          {/* Cart Items */}
          <div className="cart-items">
            {cartItems.map((item) => (
              <div key={item.id} className="cart-item">
                <img src={item.image} alt={item.name} className="item-image" />
                
                <div className="item-details">
                  <h3>{item.name}</h3>
                  <p className="item-category">{item.category}</p>
                  <p className="item-price">₹{item.price}</p>
                </div>

                <div className="item-actions">
                  <div className="quantity-control">
                    <button onClick={() => updateQuantity(item.id, -1)}>−</button>
                    <span>{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.id, 1)}>+</button>
                  </div>
                  
                  <div className="item-total">
                    ₹{item.price * item.quantity}
                  </div>

                  <button 
                    className="remove-btn" 
                    onClick={() => removeItem(item.id)}
                  >
                    🗑️
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Cart Summary */}
          <div className="cart-summary">
            <h2>Order Summary</h2>
            
            <div className="summary-row">
              <span>Subtotal ({cartItems.length} items)</span>
              <span>₹{total}</span>
            </div>
            
            <div className="summary-row">
              <span>Shipping</span>
              <span className="free">FREE</span>
            </div>
            
            <div className="summary-row">
              <span>Tax (18%)</span>
              <span>₹{Math.round(total * 0.18)}</span>
            </div>
            
            <hr />
            
            <div className="summary-row total">
              <span>Total</span>
              <span>₹{Math.round(total * 1.18)}</span>
            </div>

            <button className="checkout-btn" onClick={proceedToCheckout}>
              Proceed to Checkout
            </button>

            <button className="continue-shopping" onClick={() => navigate('/home')}>
              Continue Shopping
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Cart;