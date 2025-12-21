import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  Heart,
  ShoppingBag,
  ArrowLeft,
  Truck,
  ShieldCheck,
  Facebook,
  Instagram,
  MessageCircle, // Using for Whatsapp
} from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { products } from "../data/products";
import ProductCard from "../components/ui/ProductCard";

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { t, language, formatPrice } = useLanguage();
  // Derive product synchronously
  const product = products.find((p) => p.id === parseInt(id));

  // State to track current product and selections
  const [currentId, setCurrentId] = useState(id);
  const [selectedImage, setSelectedImage] = useState(
    product
      ? product.images && product.images.length > 0
        ? product.images[0]
        : product.image
      : ""
  );
  const [selectedSize, setSelectedSize] = useState(
    product && product.sizes ? product.sizes[0] : ""
  );
  const [selectedColor, setSelectedColor] = useState(
    product && product.colors ? product.colors[0] : ""
  );

  // Review System State
  const [reviewVariant, setReviewVariant] = useState("");
  const [reviewText, setReviewText] = useState("");
  const [reviewFile, setReviewFile] = useState(null);
  console.log(reviewFile); // Suppress unused var lint

  // Derive related products
  const relatedProducts = product
    ? products
        .filter((p) => p.category === product.category && p.id !== product.id)
        .slice(0, 4)
    : [];

  // Adjust state during render if product ID changes
  // This pattern prevents cascading renders from useEffect and fixes the linter error
  if (id !== currentId) {
    setCurrentId(id);
    if (product) {
      setSelectedImage(
        product.images && product.images.length > 0
          ? product.images[0]
          : product.image
      );
      setSelectedSize(product.sizes ? product.sizes[0] : "");
      setSelectedColor(product.colors ? product.colors[0] : "");
    }
  }

  if (!product)
    return (
      <div
        className="container"
        style={{ padding: "40px", textAlign: "center" }}
      >
        <h2>Product not found</h2>
        <button
          className="btn btn-secondary"
          onClick={() => navigate("/products")}
        >
          {t("product.back")}
        </button>
      </div>
    );

  return (
    <div className="product-detail-page container">
      <button className="back-btn" onClick={() => navigate(-1)}>
        <ArrowLeft size={18} /> {t("product.back")}
      </button>

      <div className="product-layout">
        {/* Images */}
        <div className="product-gallery">
          <div className="main-image">
            <img
              src={selectedImage}
              alt={product.name[language] || product.name["en"]}
            />
          </div>
          <div className="image-thumbnails">
            {(product.images || [product.image]).map((img, idx) => (
              <div
                key={idx}
                className={`thumbnail ${selectedImage === img ? "active" : ""}`}
                onClick={() => setSelectedImage(img)}
              >
                <img
                  src={img}
                  alt={`${product.name[language] || product.name["en"]} ${idx}`}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Details */}
        <div className="product-info-panel">
          <div className="info-header">
            <span className="product-cat">{product.category}</span>
            <h1 className="product-name">
              {product.name[language] || product.name["en"]}
            </h1>
            <p className="product-price">{formatPrice(product.price)}</p>
          </div>

          <div className="product-description">
            <h3>{t("product.description")}</h3>
            <p>{product.description[language] || product.description["en"]}</p>
          </div>

          {/* Variants */}
          <div className="variants-section">
            {product.sizes && (
              <div className="variant-group">
                <label>{t("product.size")}:</label>
                <div className="variant-options">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      className={`variant-btn ${
                        selectedSize === size ? "active" : ""
                      }`}
                      onClick={() => setSelectedSize(size)}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {product.colors && (
              <div className="variant-group">
                <label>{t("product.color")}:</label>
                <div className="variant-options">
                  {product.colors.map((color) => (
                    <button
                      key={color}
                      className={`variant-btn ${
                        selectedColor === color ? "active" : ""
                      }`}
                      onClick={() => setSelectedColor(color)}
                    >
                      {color}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="action-buttons">
            <button className="btn btn-primary btn-lg btn-add-cart">
              <ShoppingBag size={20} /> {t("product.addToCart")}
            </button>
            <button className="btn btn-secondary btn-lg btn-wishlist-large">
              <Heart size={20} />
            </button>
          </div>

          {/* Features */}
          <div className="product-features">
            <div className="feature-item">
              <Truck size={20} /> <span>Free Shipping over $100</span>
            </div>
            <div className="feature-item">
              <ShieldCheck size={20} /> <span>Authenticity Guaranteed</span>
            </div>
          </div>

          {/* Share Section */}
          <div className="share-section">
            <span className="share-label">{t("product.share")}:</span>
            <div className="share-icons">
              <button
                className="share-btn facebook"
                onClick={() =>
                  window.open(
                    `https://www.facebook.com/sharer/sharer.php?u=${window.location.href}`,
                    "_blank"
                  )
                }
              >
                <Facebook size={18} />
              </button>
              <button
                className="share-btn instagram"
                onClick={() =>
                  window.open("https://www.instagram.com/", "_blank")
                }
              >
                <Instagram size={18} />
              </button>
              <button
                className="share-btn whatsapp"
                onClick={() =>
                  window.open(
                    `https://wa.me/?text=${encodeURIComponent(
                      window.location.href
                    )}`,
                    "_blank"
                  )
                }
              >
                <MessageCircle size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Product Reviews Section */}
      <div className="product-reviews-section">
        <h2 className="section-title">{t("product.reviews")}</h2>

        <div className="review-form">
          <h3>{t("product.writeReview")}</h3>

          {/* Variant Selection (if applicable) */}
          {(product.sizes || product.colors) && (
            <div className="form-group">
              <label>{t("product.variant")}</label>
              <select
                value={reviewVariant}
                onChange={(e) => setReviewVariant(e.target.value)}
                className="form-input"
              >
                <option value="">Select Variant</option>
                {product.sizes &&
                  product.sizes.map((s) => (
                    <option key={s} value={`Size: ${s}`}>
                      Size: {s}
                    </option>
                  ))}
                {product.colors &&
                  product.colors.map((c) => (
                    <option key={c} value={`Color: ${c}`}>
                      Color: {c}
                    </option>
                  ))}
              </select>
            </div>
          )}

          <div className="form-group">
            <label>{t("product.comment")}</label>
            <textarea
              value={reviewText}
              onChange={(e) => setReviewText(e.target.value)}
              rows="4"
              className="form-input"
              placeholder="Write your review here..."
            ></textarea>
          </div>

          <div className="form-group">
            <label>{t("product.uploadMedia")}</label>
            <input
              type="file"
              accept="image/*,video/*"
              onChange={(e) => setReviewFile(e.target.files[0])}
              className="form-input-file"
            />
          </div>

          <button className="btn btn-primary">
            {t("product.submitReview")}
          </button>
        </div>
      </div>

      {/* Related Products Section */}
      {relatedProducts.length > 0 && (
        <div className="related-products-section">
          <h2 className="section-title">{t("product.relatedProducts")}</h2>
          <div className="product-grid">
            {relatedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      )}

      <style>{`
                .product-detail-page {
                    padding-top: 20px;
                    padding-bottom: 80px;
                }
                .back-btn {
                    background: none;
                    display: flex;
                    align-items: center;
                    gap: 8px;
                    margin-bottom: 20px;
                    font-size: 14px;
                    color: #666;
                }
                .back-btn:hover {
                    color: var(--dark);
                }
                
                .product-layout {
                    display: grid;
                    grid-template-columns: 1.2fr 1fr;
                    gap: 50px;
                }
                
                .product-gallery {
                    /* Sticky gallery if desirable */
                }
                .main-image {
                    background: #f5f5f5;
                    border-radius: 4px;
                    overflow: hidden;
                    margin-bottom: 20px;
                }
                .main-image img {
                    width: 100%;
                    height: auto;
                    display: block;
                }
                .image-thumbnails {
                    display: flex;
                    gap: 15px;
                }
                .thumbnail {
                    width: 80px;
                    height: 100px;
                    background: #f5f5f5;
                    cursor: pointer;
                    border: 2px solid transparent;
                    border-radius: 4px;
                    overflow: hidden;
                }
                .thumbnail.active {
                    border-color: var(--gold);
                }
                .thumbnail img {
                    width: 100%;
                    height: 100%;
                    object-fit: cover;
                }
                
                .info-header {
                    border-bottom: 1px solid #eee;
                    padding-bottom: 20px;
                    margin-bottom: 20px;
                }
                .product-cat {
                    text-transform: uppercase;
                    color: #999;
                    font-size: 12px;
                    letter-spacing: 1px;
                }
                .product-name {
                    font-size: 32px;
                    margin: 5px 0 10px;
                }
                .product-price {
                    font-size: 24px;
                    font-weight: 600;
                    color: var(--darker);
                }
                
                .product-description {
                    line-height: 1.7;
                    color: #555;
                    margin-bottom: 30px;
                }
                
                .variants-section {
                    margin-bottom: 30px;
                }
                .variant-group {
                    margin-bottom: 20px;
                }
                .variant-group label {
                    display: block;
                    font-weight: 600;
                    margin-bottom: 10px;
                    font-size: 14px;
                }
                .variant-options {
                    display: flex;
                    gap: 10px;
                    flex-wrap: wrap;
                }
                .variant-btn {
                    padding: 8px 16px;
                    border: 1px solid #ddd;
                    background: #fff;
                    min-width: 40px;
                    text-align: center;
                    border-radius: 4px;
                }
                .variant-btn:hover {
                    border-color: var(--dark);
                }
                .variant-btn.active {
                    background: var(--dark);
                    color: #fff;
                    border-color: var(--dark);
                }
                
                .action-buttons {
                    display: flex;
                    gap: 15px;
                    margin-bottom: 30px;
                }
                .btn-add-cart {
                    flex: 1;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    gap: 10px;
                }
                .btn-wishlist-large {
                    width: 50px;
                    height: 50px; /* Updated to ensure square */
                    padding: 0;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                }
                
                .share-section {
                    margin-top: 25px;
                    display: flex;
                    align-items: center;
                    gap: 15px;
                    border-top: 1px solid #eee;
                    padding-top: 20px;
                }
                .share-label {
                    font-weight: 600;
                    font-size: 14px;
                    color: var(--dark);
                }
                .share-icons {
                    display: flex;
                    gap: 10px;
                }
                .share-btn {
                    width: 36px;
                    height: 36px;
                    border-radius: 50%;
                    border: 1px solid #eee;
                    background: #fff;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    color: #555;
                    transition: all 0.2s;
                }
                .share-btn:hover {
                    color: #fff;
                    border-color: transparent;
                }
                .share-btn.facebook:hover {
                    background: #1877f2;
                }
                .share-btn.instagram:hover {
                    background: #e4405f;
                }
                .share-btn.whatsapp:hover {
                    background: #25d366;
                }
                
                .product-features {
                    background: #fafafa;
                    padding: 20px;
                    border-radius: 4px;
                }
                .feature-item {
                    display: flex;
                    align-items: center;
                    gap: 10px;
                    margin-bottom: 10px;
                    font-size: 14px;
                    color: #555;
                }
                .feature-item:last-child {
                    margin-bottom: 0;
                }
                
                .product-reviews-section, .related-products-section {
                    margin-top: 60px;
                    border-top: 1px solid #eee;
                    padding-top: 40px;
                }
                .section-title {
                    font-size: 24px;
                    margin-bottom: 30px;
                    color: var(--darker);
                }
                
                .review-form {
                    background: #fafafa;
                    padding: 30px;
                    border-radius: 8px;
                    max-width: 600px;
                }
                .review-form h3 {
                    margin-bottom: 20px;
                    font-size: 18px;
                }
                .form-group {
                    margin-bottom: 20px;
                }
                .form-group label {
                    display: block;
                    margin-bottom: 8px;
                    font-weight: 500;
                    font-size: 14px;
                }
                .form-input {
                    width: 100%;
                    padding: 10px;
                    border: 1px solid #ddd;
                    border-radius: 4px;
                    font-family: inherit;
                }
                .form-input-file {
                    display: block;
                    padding: 10px 0;
                }
                
                .product-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
                    gap: 30px;
                }

                @media (max-width: 768px) {
                    .product-layout {
                        grid-template-columns: 1fr;
                    }
                }
            `}</style>
    </div>
  );
};

export default ProductDetail;
