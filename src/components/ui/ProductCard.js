import React from "react";
import { Link } from "react-router-dom";
import { Heart, ShoppingBag } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";

const ProductCard = ({ product }) => {
  const { language, formatPrice } = useLanguage();
  return (
    <div className="product-card fade-in">
      <div className="product-image-wrapper">
        <Link to={`/products/${product.id}`}>
          <img src={product.image} alt={product.name} loading="lazy" />
        </Link>
        {product.isNew && <span className="badge-new">New</span>}
        <button className="btn-wishlist" title="Add to Wishlist">
          <Heart size={18} />
        </button>
      </div>

      <div className="product-details">
        <span className="product-category">{product.category}</span>
        <h3 className="product-title">
          <Link to={`/products/${product.id}`}>
            {product.name[language] || product.name["en"]}
          </Link>
        </h3>
        <div className="product-footer">
          <span className="product-price">{formatPrice(product.price)}</span>
          <button className="btn-add-cart" title="Add to Cart">
            <ShoppingBag size={18} />
          </button>
        </div>
      </div>

      <style>{`
        .product-card {
            background-color: #fff;
            border-radius: 4px; /* Zalora is often clean/sharp */
            transition: var(--transition);
        }
        .product-card:hover .product-image-wrapper img {
            transform: scale(1.05);
        }
        .product-image-wrapper {
            position: relative;
            overflow: hidden;
            padding-bottom: 133%; /* 3:4 aspect ratio standard for fashion */
            background-color: #f5f5f5;
            border-radius: 4px;
        }
        .product-image-wrapper img {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            object-fit: cover;
            transition: transform 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94);
        }
        .badge-new {
            position: absolute;
            top: 10px;
            left: 10px;
            background-color: var(--darker);
            color: #fff;
            font-size: 10px;
            font-weight: 700;
            padding: 4px 8px;
            text-transform: uppercase;
            letter-spacing: 1px;
            z-index: 2;
        }
        .btn-wishlist {
            position: absolute;
            top: 10px;
            right: 10px;
            background: #fff;
            border-radius: 50%;
            width: 32px;
            height: 32px;
            display: flex;
            align-items: center;
            justify-content: center;
            color: var(--dark);
            opacity: 0;
            transform: translateX(10px);
            transition: all 0.3s ease;
            box-shadow: 0 2px 8px rgba(0,0,0,0.1);
        }
        .product-card:hover .btn-wishlist {
            opacity: 1;
            transform: translateX(0);
        }
        .btn-wishlist:hover {
            color: red; /* Or var(--rose) */
            background: var(--cream);
        }
        
        .product-details {
            padding: 12px 0;
        }
        .product-category {
            display: block;
            font-size: 11px;
            color: #999;
            text-transform: uppercase;
            letter-spacing: 1px;
            margin-bottom: 4px;
        }
        .product-title {
            font-size: 14px;
            font-weight: 400;
            margin: 0 0 8px;
            line-height: 1.4;
            height: 40px; /* Limit to 2 lines approx */
            overflow: hidden;
        }
        .product-title a:hover {
            color: var(--gold);
        }
        .product-footer {
            display: flex;
            align-items: center;
            justify-content: space-between;
        }
        .product-price {
            font-weight: 600;
            color: var(--darker);
        }
        .btn-add-cart {
            background: transparent;
            color: var(--dark);
            width: 32px;
            height: 32px;
            display: flex;
            align-items: center;
            justify-content: center;
            border: 1px solid #eee;
            border-radius: 4px;
            transition: var(--transition);
        }
        .btn-add-cart:hover {
            background: var(--dark);
            color: #fff;
            border-color: var(--dark);
        }
      `}</style>
    </div>
  );
};

export default ProductCard;
