import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { products } from "../data/products";
import { useLanguage } from "../context/LanguageContext";

const GuestHome = () => {
  const { t, language, formatPrice } = useLanguage();
  const featuredProducts = products.slice(0, 4);

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="container hero-container">
          <div className="hero-content fade-in">
            <span className="hero-subtitle">{t("common.newCollection")}</span>
            <h1 className="hero-title">{t("common.elevateStyle")}</h1>
            <p className="hero-text">{t("common.heroText")}</p>
            <div className="hero-buttons">
              <Link to="/products" className="btn btn-primary">
                {t("common.shopNow")}
              </Link>
              <Link to="/register" className="btn btn-secondary">
                {t("common.joinItshop")}
              </Link>
            </div>
          </div>
          <div className="hero-image-wrapper fade-in">
            <img
              src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&q=80&w=1000"
              alt="Fashion Model"
              className="hero-image"
            />
          </div>
        </div>
      </section>

      {/* Featured Section */}
      <section className="featured-section">
        <div className="container">
          <div className="section-header">
            <h2>{t("common.featuredProducts")}</h2>
            <Link to="/products" className="view-all-link">
              {t("common.viewAll")} <ArrowRight size={16} />
            </Link>
          </div>

          <div className="product-grid">
            {featuredProducts.map((product) => (
              <div key={product.id} className="product-card-preview">
                <div className="product-image-container">
                  <img src={product.image} alt={product.name} />
                  {product.isNew && <span className="badge-new">New</span>}
                </div>
                <div className="product-info">
                  <span className="product-category">{product.category}</span>
                  <h3 className="product-name">
                    {product.name[language] || product.name["en"]}
                  </h3>
                  <p className="product-price">{formatPrice(product.price)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <style>{`
        .hero-section {
            padding: 80px 0;
            background: linear-gradient(to right, #fbf3d5 50%, #fff 50%);
            overflow: hidden;
        }
        .hero-container {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 40px;
        }
        .hero-content {
            flex: 1;
            max-width: 500px;
        }
        .hero-subtitle {
            color: var(--gold);
            font-weight: 600;
            text-transform: uppercase;
            letter-spacing: 2px;
            font-size: 14px;
            display: block;
            margin-bottom: 15px;
        }
        .hero-title {
            font-size: 56px;
            line-height: 1.1;
            color: var(--darker);
            margin-bottom: 25px;
            font-family: 'Playfair Display', serif; /* Optional: Use a serif font for headings if available */
        }
        .hero-text {
            color: #666;
            margin-bottom: 35px;
            font-size: 18px;
        }
        .hero-buttons {
            display: flex;
            gap: 15px;
        }
        .hero-image-wrapper {
            flex: 1;
            position: relative;
        }
        .hero-image {
            width: 100%;
            height: 500px;
            object-fit: cover;
            border-radius: 4px;
            box-shadow: 20px 20px 0 var(--sage);
        }

        .featured-section {
            padding: 80px 0;
        }
        .section-header {
            display: flex;
            justify-content: space-between;
            align-items: flex-end;
            margin-bottom: 40px;
        }
        .section-header h2 {
            font-size: 32px;
            color: var(--darker);
        }
        .view-all-link {
            display: flex;
            align-items: center;
            gap: 5px;
            color: var(--gold);
            font-weight: 500;
        }
        
        .product-grid {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
            gap: 30px;
        }
        .product-card-preview {
            group: hover;
            transition: var(--transition);
        }
        .product-image-container {
            position: relative;
            margin-bottom: 15px;
            overflow: hidden;
            border-radius: 4px;
        }
        .product-image-container img {
            width: 100%;
            height: 350px;
            object-fit: cover;
            transition: transform 0.5s ease;
        }
        .product-card-preview:hover .product-image-container img {
            transform: scale(1.05);
        }
        .badge-new {
            position: absolute;
            top: 10px;
            left: 10px;
            background-color: var(--dark);
            color: #fff;
            padding: 4px 8px;
            font-size: 12px;
            text-transform: uppercase;
        }
        .product-category {
            color: #999;
            font-size: 12px;
            text-transform: uppercase;
            letter-spacing: 1px;
        }
        .product-name {
            font-size: 16px;
            margin: 5px 0;
            color: var(--dark);
        }
        .product-price {
            font-weight: 600;
            color: var(--darker);
        }
        
        @media (max-width: 768px) {
            .hero-section {
                background: #fbf3d5;
            }
            .hero-container {
                flex-direction: column-reverse;
                text-align: center;
            }
            .hero-image {
                height: 300px;
            }
            .hero-buttons {
                justify-content: center;
            }
        }
      `}</style>
    </div>
  );
};

export default GuestHome;
