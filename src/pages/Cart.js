import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Trash2, Plus, Minus, ArrowRight } from "lucide-react";

const Cart = () => {
  // Mock initial cart state
  const [cartItems, setCartItems] = useState([
    {
      id: 1,
      name: "Classic Beige Trench",
      price: 129.99,
      image:
        "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&q=80&w=1000",
      size: "M",
      color: "Beige",
      quantity: 1,
    },
    {
      id: 3,
      name: "Leather Crossbody Bag",
      price: 89.5,
      image:
        "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&q=80&w=1000",
      size: "One Size",
      color: "Brown",
      quantity: 2,
    },
  ]);

  const updateQuantity = (id, delta) => {
    setCartItems((prev) =>
      prev.map((item) => {
        if (item.id === id) {
          const newQty = Math.max(1, item.quantity + delta);
          return { ...item, quantity: newQty };
        }
        return item;
      })
    );
  };

  const removeItem = (id) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const shipping = subtotal > 100 ? 0 : 15;
  const total = subtotal + shipping;

  if (cartItems.length === 0) {
    return (
      <div className="cart-page container empty-cart">
        <h2>Your Cart is Empty</h2>
        <p>Looks like you haven't added anything yet.</p>
        <Link to="/products" className="btn btn-primary mt-4">
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="cart-page container">
      <h1 className="page-title">Shopping Cart ({cartItems.length} items)</h1>

      <div className="cart-layout">
        <div className="cart-items">
          {cartItems.map((item) => (
            <div key={item.id} className="cart-item fade-in">
              <div className="item-image">
                <img src={item.image} alt={item.name} />
              </div>
              <div className="item-details">
                <div className="item-header">
                  <Link to={`/products/${item.id}`} className="item-name">
                    {item.name}
                  </Link>
                  <button
                    className="btn-remove"
                    onClick={() => removeItem(item.id)}
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
                <div className="item-variants">
                  <span>Size: {item.size}</span>
                  <span>Color: {item.color}</span>
                </div>
                <div className="item-footer">
                  <div className="quantity-controls">
                    <button onClick={() => updateQuantity(item.id, -1)}>
                      <Minus size={14} />
                    </button>
                    <span>{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.id, 1)}>
                      <Plus size={14} />
                    </button>
                  </div>
                  <span className="item-price">
                    ${(item.price * item.quantity).toFixed(2)}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="cart-summary">
          <h3>Order Summary</h3>
          <div className="summary-row">
            <span>Subtotal</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>
          <div className="summary-row">
            <span>Shipping</span>
            <span>{shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}</span>
          </div>
          <div className="summary-total">
            <span>Total</span>
            <span>${total.toFixed(2)}</span>
          </div>
          <button className="btn btn-primary btn-block checkout-btn">
            Proceed to Checkout <ArrowRight size={18} />
          </button>
          <div className="secure-checkout">
            <span>Secure Checkout</span>
          </div>
        </div>
      </div>

      <style>{`
        .cart-page {
            padding-top: 40px;
            padding-bottom: 80px;
        }
        .empty-cart {
            text-align: center;
            padding: 100px 20px;
        }
        .page-title {
            margin-bottom: 40px;
            font-size: 28px;
        }
        .cart-layout {
            display: grid;
            grid-template-columns: 1.5fr 1fr;
            gap: 50px;
        }
        
        .cart-item {
            display: flex;
            gap: 20px;
            padding: 20px 0;
            border-bottom: 1px solid #eee;
        }
        .item-image {
            width: 100px;
            height: 120px;
            background: #f5f5f5;
            border-radius: 4px;
            overflow: hidden;
        }
        .item-image img {
            width: 100%;
            height: 100%;
            object-fit: cover;
        }
        .item-details {
            flex: 1;
            display: flex;
            flex-direction: column;
        }
        .item-header {
            display: flex;
            justify-content: space-between;
            margin-bottom: 5px;
        }
        .item-name {
            font-weight: 600;
            font-size: 16px;
        }
        .btn-remove {
            color: #999;
            background: none;
        }
        .btn-remove:hover {
            color: var(--dark); // red?
        }
        .item-variants {
            font-size: 13px;
            color: #888;
            margin-bottom: auto;
            display: flex;
            gap: 15px;
        }
        .item-footer {
            display: flex;
            justify-content: space-between;
            align-items: center;
        }
        .quantity-controls {
            display: flex;
            align-items: center;
            border: 1px solid #ddd;
            border-radius: 4px;
        }
        .quantity-controls button {
            background: none;
            padding: 5px 10px;
            display: flex;
            align-items: center;
        }
        .quantity-controls span {
            padding: 0 10px;
            font-size: 14px;
            font-weight: 500;
        }
        .item-price {
            font-weight: 600;
            font-size: 16px;
        }
        
        .cart-summary {
            background: #fafafa;
            padding: 30px;
            border-radius: 8px;
            align-self: start;
        }
        .cart-summary h3 {
            margin-bottom: 25px;
            font-size: 20px;
        }
        .summary-row {
            display: flex;
            justify-content: space-between;
            margin-bottom: 15px;
            font-size: 15px;
            color: #555;
        }
        .summary-total {
            display: flex;
            justify-content: space-between;
            margin-top: 20px;
            padding-top: 20px;
            border-top: 1px solid #ddd;
            font-size: 18px;
            font-weight: 700;
            color: var(--darker);
            margin-bottom: 25px;
        }
        .checkout-btn {
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 10px;
        }
        .secure-checkout {
            text-align: center;
            margin-top: 15px;
            font-size: 12px;
            color: #888;
        }
        
        @media (max-width: 768px) {
            .cart-layout {
                grid-template-columns: 1fr;
            }
        }
      `}</style>
    </div>
  );
};

export default Cart;
