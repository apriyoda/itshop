import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Trash2, ShoppingBag } from "lucide-react";

const Wishlist = () => {
  // Mock wishlist items
  const [wishlistItems, setWishlistItems] = useState([
    {
      id: 2,
      name: "Slim Fit Navy Suit",
      price: 299.99,
      image:
        "https://images.unsplash.com/photo-1594938298603-c8148c47e356?auto=format&fit=crop&q=80&w=1000",
      category: "Men",
    },
    {
      id: 5,
      name: "Summer Floral Dress",
      price: 59.99,
      image:
        "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&q=80&w=1000",
      category: "Women",
    },
  ]);

  const removeFromWishlist = (id) => {
    setWishlistItems((prev) => prev.filter((item) => item.id !== id));
  };

  if (wishlistItems.length === 0) {
    return (
      <div className="wishlist-page container empty-wishlist">
        <h2>Your Wishlist is Empty</h2>
        <p>Save items you love for later.</p>
        <Link to="/products" className="btn btn-primary mt-4">
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="wishlist-page container">
      <h1 className="page-title">My Wishlist ({wishlistItems.length})</h1>

      <div className="wishlist-grid">
        {wishlistItems.map((item) => (
          <div key={item.id} className="wishlist-item fade-in">
            <div className="item-image">
              <img src={item.image} alt={item.name} />
            </div>
            <div className="item-info">
              <span className="item-cat">{item.category}</span>
              <Link to={`/products/${item.id}`} className="item-name">
                {item.name}
              </Link>
              <span className="item-price">${item.price.toFixed(2)}</span>

              <div className="item-actions">
                <button className="btn btn-primary btn-sm btn-move">
                  <ShoppingBag size={16} /> Move to Cart
                </button>
                <button
                  className="btn btn-secondary btn-sm btn-remove"
                  onClick={() => removeFromWishlist(item.id)}
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <style>{`
                .wishlist-page {
                    padding-top: 40px;
                    padding-bottom: 80px;
                }
                .empty-wishlist {
                    text-align: center;
                    padding: 100px 20px;
                }
                .page-title {
                    margin-bottom: 40px;
                    font-size: 28px;
                }
                .wishlist-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
                    gap: 30px;
                }
                .wishlist-item {
                    border: 1px solid #eee;
                    border-radius: 4px;
                    overflow: hidden;
                    display: flex;
                    flex-direction: column;
                }
                .item-image {
                    height: 300px;
                    background: #f5f5f5;
                }
                .item-image img {
                    width: 100%;
                    height: 100%;
                    object-fit: cover;
                }
                .item-info {
                    padding: 20px;
                    display: flex;
                    flex-direction: column;
                    flex: 1;
                }
                .item-cat {
                    font-size: 11px;
                    color: #999;
                    text-transform: uppercase;
                    margin-bottom: 5px;
                }
                .item-name {
                    font-weight: 600;
                    margin-bottom: 5px;
                    font-size: 16px;
                }
                .item-price {
                    font-weight: 600;
                    color: var(--darker);
                    margin-bottom: 15px;
                }
                .item-actions {
                    margin-top: auto;
                    display: flex;
                    gap: 10px;
                }
                .btn-move {
                    flex: 1;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    gap: 5px;
                }
                .btn-remove {
                    padding: 8px 12px;
                }
            `}</style>
    </div>
  );
};

export default Wishlist;
