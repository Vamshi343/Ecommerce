import './Cart.css';
import { useCart } from '../../Context/CartContext';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';

function CartPage() {
  const {
    cartItems,
    getTotal,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    clearCart,
  } = useCart();

  const navigate = useNavigate();

  


  if (cartItems.length === 0) {
    return <h3 className="text-center mt-5">🛒 Your cart is empty</h3>;
  }

  return (
    <div className="container mt-4 d-flex flex-wrap gap-4 justify-content-between">
      <div className="w-100 w-md-65">
        <h2 className="mb-3">🛍️ Cart Items</h2>

        {/* 🧹 Clear All Button */}
        <div className="d-flex justify-content-end mb-3">
         <button className="btn btn-danger mt-3" onClick={clearCart}>
  Clear All
</button>

        </div>

        {cartItems.map((item) => (
          <div
            key={item.id}
            className="d-flex flex-wrap align-items-center border rounded mb-3 p-3"
          >
            <img src={item.thumbnail} alt={item.title} width={150} />
            <div className="ms-4 flex-grow-1">
              <h5>{item.title}</h5>
              <p>{item.description}</p>
              <p>Price: ${item.price}</p>

              <div className="d-flex align-items-center gap-2">
                <button
                  className="btn btn-outline-secondary"
                  onClick={() => decreaseQuantity(item.id)}
                >
                  −
                </button>
                <span>{item.quantity}</span>
                <button
                  className="btn btn-outline-secondary"
                  onClick={() => increaseQuantity(item.id)}
                >
                  +
                </button>
                <button
                  className="btn btn-outline-danger ms-3"
                  onClick={() => {
                    removeFromCart(item.id);
                    toast.error(`${item.title} removed from cart ❌`);
                  }}
                >
                  Remove
                </button>
              </div>

              <p className="mt-2">Total: ${item.price * item.quantity}</p>
            </div>
          </div>
        ))}
      </div>

     <div className="w-100 w-md-30 p-4 rounded bg-light order-summary-box">
  <h3>🧾 Order Summary</h3>
  <p className="mt-3">Items in Cart: {cartItems.length}</p>
  <p>Total Price: <strong>${getTotal().toFixed(2)}</strong></p>



        {/* ✅ Proceed to Checkout */}
        <button
          className="btn btn-success w-100 mt-3"
          onClick={() => navigate('/checkout')}
        >
          Proceed to Checkout
        </button>
      </div>
    </div>
  );
}

export default CartPage;
