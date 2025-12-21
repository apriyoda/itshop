import React, { useState, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { Filter, ChevronDown, ChevronUp } from "lucide-react";
import ProductCard from "../components/ui/ProductCard";
import { products } from "../data/products";
import { useLanguage } from "../context/LanguageContext";

const ProductList = () => {
  const { t, language } = useLanguage();
  const [searchParams, setSearchParams] = useSearchParams();
  const filterCategory = searchParams.get("category") || "All";
  const [sortBy, setSortBy] = useState("newest"); // 'newest', 'price-asc', 'price-desc'
  const [searchQuery, setSearchQuery] = useState("");

  // Handle category change
  const handleCategoryChange = (category) => {
    if (category === "All") {
      searchParams.delete("category");
    } else {
      searchParams.set("category", category);
    }
    setSearchParams(searchParams);
  };

  // Categories derived from products
  const categories = ["All", ...new Set(products.map((p) => p.category))];

  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Filter by Category
    if (filterCategory !== "All") {
      result = result.filter((p) => p.category === filterCategory);
    }

    // Filter by Search (Mock)
    if (searchQuery) {
      result = result.filter((p) => {
        const name = p.name[language] || p.name["en"];
        return name.toLowerCase().includes(searchQuery.toLowerCase());
      });
    }

    // Sort
    if (sortBy === "price-asc") {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-desc") {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === "newest") {
      // Mock newness logic (assuming IDs or isNew flag)
      result.sort((a, b) => (b.isNew === a.isNew ? 0 : b.isNew ? 1 : -1));
    }

    return result;
  }, [filterCategory, sortBy, searchQuery, language]);

  return (
    <div className="product-list-page container">
      {/* Page Header */}
      <div className="page-header">
        <div className="header-left">
          <h1 className="page-title">{filterCategory} Fashion</h1>
          <span className="product-count">
            {filteredProducts.length} items found
          </span>
        </div>

        {/* Mobile Filter Toggle (hidden on desktop generally, but useful) */}
        {/* <button className="mobile-filter-btn"><Filter size={18} /> Filter</button> */}
      </div>

      <div className="shop-layout">
        {/* Sidebar Filters */}
        <aside className="shop-sidebar">
          <div className="sidebar-section">
            <h3 className="sidebar-title">{t("common.categories")}</h3>
            <ul className="category-list">
              {categories.map((cat) => (
                <li key={cat}>
                  <button
                    className={filterCategory === cat ? "active" : ""}
                    onClick={() => handleCategoryChange(cat)}
                  >
                    {cat}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="sidebar-section">
            <h3 className="sidebar-title">Sort By</h3>
            <div className="select-wrapper">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="newest">Newest Arrivals</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>
        </aside>

        {/* Product Grid */}
        <div className="shop-main">
          {filteredProducts.length > 0 ? (
            <div className="product-grid">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <p>No products found.</p>
              <button
                className="btn btn-secondary"
                onClick={() => {
                  setSearchQuery("");
                  searchParams.delete("category");
                  setSearchParams(searchParams);
                }}
              >
                Reset Filters
              </button>
            </div>
          )}
        </div>
      </div>

      <style>{`
        .product-list-page {
            padding-top: 40px;
            padding-bottom: 80px;
        }
        .page-header {
            display: flex;
            align-items: center;
            justify-content: space-between;
            margin-bottom: 40px;
        }
        .page-title {
            font-size: 28px;
            text-transform: capitalize;
            color: var(--darker);
            margin-bottom: 5px;
        }
        .product-count {
            color: #888;
            font-size: 14px;
        }
        
        .shop-layout {
            display: grid;
            grid-template-columns: 240px 1fr; /* Sidebar + Main */
            gap: 40px;
        }
        
        .sidebar-title {
            font-size: 16px;
            text-transform: uppercase;
            letter-spacing: 1px;
            margin-bottom: 15px;
            padding-bottom: 10px;
            border-bottom: 1px solid #eee;
        }
        .sidebar-section {
            margin-bottom: 30px;
        }
        .category-list button {
            display: block;
            width: 100%;
            text-align: left;
            background: none;
            padding: 8px 0;
            color: #666;
            font-size: 14px;
            transition: var(--transition);
        }
        .category-list button:hover {
            color: var(--dark);
            padding-left: 5px;
        }
        .category-list button.active {
            color: var(--darker);
            font-weight: 600;
            padding-left: 5px;
            border-left: 2px solid var(--gold);
        }
        
        .select-wrapper select {
            width: 100%;
            padding: 10px;
            border: 1px solid #ddd;
            border-radius: 4px;
            background: #fff;
            outline: none;
            cursor: pointer;
        }
        
        .product-grid {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
            gap: 30px;
        }
        .empty-state {
            text-align: center;
            padding: 60px;
            background: #fafafa;
            border-radius: 8px;
        }
        
        @media (max-width: 768px) {
            .shop-layout {
                display: block;
            }
            .shop-sidebar {
                margin-bottom: 30px;
                display: flex;
                gap: 20px;
                overflow-x: auto;
                padding-bottom: 10px;
            }
            .sidebar-section {
                min-width: 150px;
                margin-bottom: 0;
            }
        }
      `}</style>
    </div>
  );
};

export default ProductList;
