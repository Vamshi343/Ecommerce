import React, { useState } from 'react';
import './Checkout.css';
import { useCart } from '../../Context/CartContext';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';

function Checkout() {
  const { cartItems, getTotal, clearCart } = useCart();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: '',
    address: '',
    phone: '',
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleOrder = () => {
    if (!form.name || !form.address || !form.phone) {
      toast.error("Please fill in all fields ❗");
      return;
    }

    toast.success("🎉 Order placed successfully!");
    clearCart();
    navigate('/');
  };

  return (
    <div className="container my-4 d-flex flex-wrap gap-4 justify-content-between">
      {/* Form Section */}
      <div className="w-100 w-md-50 border rounded p-4 bg-light">
        <h3>📝 Delivery Details</h3>
        <div className="mb-3">
          <label>Name</label>
          <input
            type="text"
            name="name"
            className="form-control"
            value={form.name}
            onChange={handleChange}
          />
        </div>
        <div className="mb-3">
          <label>Address</label>
          <textarea
            name="address"
            className="form-control"
            rows="3"
            value={form.address}
            onChange={handleChange}
          ></textarea>
        </div>
        <div className="mb-3">
          <label>Phone Number</label>
          <input
            type="tel"
            name="phone"
            className="form-control"
            value={form.phone}
            onChange={handleChange}
          />
        </div>
        <button className="btn btn-success" onClick={handleOrder}>
          ✅ Place Order
        </button>
      </div>

      {/* Order Summary */}
      <div className="w-100 w-md-45 border rounded p-4 bg-white">
        <h3>🛒 Order Summary</h3>
        {cartItems.map((item) => (
          <div key={item.id} className="mb-2 border-bottom pb-2">
            <strong>{item.title}</strong> <br />
            Quantity: {item.quantity} <br />
            Subtotal: ${item.quantity * item.price}
          </div>
        ))}
        <h4 className="mt-3">Total: ${getTotal().toFixed(2)}</h4>
      </div>
    </div>
  );
}

export default Checkout;
