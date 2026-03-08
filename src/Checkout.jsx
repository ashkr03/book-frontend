import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './Cart.css';

function Checkout() {
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState([]);
  const [total, setTotal] = useState(0);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    pincode: '',
    paymentMethod: 'cod'
  });

  useEffect(() => {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    if (cart.length === 0) {
      alert('Your cart is empty!');
      navigate('/home');
      return;
    }
    setCartItems(cart);
    const totalAmount = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    setTotal(totalAmount);
  }, [navigate]);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validation
    if (!formData.fullName || !formData.email || !formData.phone || 
        !formData.address || !formData.city || !formData.pincode) {
      alert('Please fill all required fields!');
      return;
    }

    // Phone validation
    if (!/^[0-9]{10}$/.test(formData.phone)) {
      alert('Please enter a valid 10-digit phone number!');
      return;
    }

    // Pincode validation
    if (!/^[0-9]{6}$/.test(formData.pincode)) {
      alert('Please enter a valid 6-digit pincode!');
      return;
    }

    // Get logged in user
    const user = JSON.parse(localStorage.getItem('user'));
    
    // Create order
    const orderId = Date.now();
    const subtotal = total;
    const tax = Math.round(total * 0.18);
    const totalAmount = Math.round(total * 1.18);

    try {
      // Send to backend
      const response = await fetch('https://book-php.onrender.com/checkout.php', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          order_id: orderId,
          user_email: user?.email || formData.email,
          full_name: formData.fullName,
          email: formData.email,
          phone: formData.phone,
          address: formData.address,
          city: formData.city,
          pincode: formData.pincode,
          payment_method: formData.paymentMethod,
          subtotal: subtotal,
          tax: tax,
          total_amount: totalAmount,
          order_items: cartItems
        })
      });

      const data = await response.json();

      if (data.success) {
        // Clear cart
        localStorage.setItem('cart', JSON.stringify([]));

        // Success message
        alert(`🎉 Order Placed Successfully!\n\nOrder ID: ${orderId}\nTotal: ₹${totalAmount}\n\nThank you for shopping with us!`);
        
        navigate('/home');
      } else {
        alert('❌ ' + data.error);
      }
    } catch (error) {
      console.error('Checkout error:', error);
      alert('❌ Failed to place order. Please try again.');
    }
  };

  return (
    <div className="checkout-container">
      <div className="checkout-header">
        <button className="back-btn" onClick={() => navigate('/cart')}>
          ← Back to Cart
        </button>
        <h1>🛍️ Checkout</h1>
      </div>

      <div className="checkout-content">
        {/* Billing Form */}
        <div className="billing-section">
          <h2>Billing Details</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Full Name *</label>
              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleInputChange}
                placeholder="Enter your full name"
                required
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Email *</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="Enter your email address"
                  required
                />
              </div>

              <div className="form-group">
                <label>Phone *</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder="Enter your phone number"
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label>Address *</label>
              <textarea
                name="address"
                value={formData.address}
                onChange={handleInputChange}
                placeholder="Street, Building, Landmark"
                rows="3"
                required
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>City *</label>
                <input
                  type="text"
                  name="city"
                  value={formData.city}
                  onChange={handleInputChange}
                  placeholder="Enter your city"
                  required
                />
              </div>

              <div className="form-group">
                <label>Pincode *</label>
                <input
                  type="text"
                  name="pincode"
                  value={formData.pincode}
                  onChange={handleInputChange}
                  placeholder="Enter your pincode"
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label>Payment Method</label>
              <select
                name="paymentMethod"
                value={formData.paymentMethod}
                onChange={handleInputChange}
              >
                <option value="cod">Cash on Delivery</option>
                <option value="upi">UPI</option>
                <option value="card">Credit/Debit Card</option>
              </select>
            </div>

            <button type="submit" className="place-order-btn">
              Place Order
            </button>
          </form>
        </div>

        {/* Order Summary */}
        <div className="order-summary">
          <h2>Order Summary</h2>
          
          <div className="summary-items">
            {cartItems.map((item) => (
              <div key={item.id} className="summary-item">
                <img src={item.image} alt={item.name} />
                <div className="summary-item-info">
                  <h4>{item.name}</h4>
                  <p>Qty: {item.quantity}</p>
                </div>
                <span className="summary-item-price">₹{item.price * item.quantity}</span>
              </div>
            ))}
          </div>

          <div className="summary-calculations">
            <div className="calc-row">
              <span>Subtotal:</span>
              <span>₹{total}</span>
            </div>
            <div className="calc-row">
              <span>Shipping:</span>
              <span className="free">FREE</span>
            </div>
            <div className="calc-row">
              <span>Tax (18%):</span>
              <span>₹{Math.round(total * 0.18)}</span>
            </div>
            <hr />
            <div className="calc-row total">
              <span>Total:</span>
              <span>₹{Math.round(total * 1.18)}</span>
            </div>
          </div>

          <div className="payment-security">
            🔒 Secure Payment
          </div>
        </div>
      </div>
    </div>
  );
}

export default Checkout;