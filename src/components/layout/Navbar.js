import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ShoppingBag, Heart, Search, Menu, X, User } from "lucide-react"; // Ensure lucide-react is installed
import { useAuth } from "../../context/AuthContext";
import { useLanguage } from "../../context/LanguageContext";
import LanguageSwitcher from "../common/LanguageSwitcher";

const Navbar = () => {
  const { isAuthenticated, logout } = useAuth();
  const { t } = useLanguage();
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <header className="sticky-header">
      <div className="container">
        <div className="navbar-content">
          {/* Brand */}
          <Link to="/" className="brand-logo">
            ITShop
          </Link>

          {/* Desktop Nav */}
          <nav className="desktop-nav">
            <Link to="/products?category=Women">{t("common.women")}</Link>
            <Link to="/products?category=Men">{t("common.men")}</Link>
            <Link to="/products?category=Kids">{t("common.kids")}</Link>
            <Link to="/products?category=Sports">{t("common.sports")}</Link>
          </nav>

          {/* Actions */}
          <div className="nav-actions">
            <div className="search-bar-wrapper">
              <input
                type="text"
                placeholder={t("common.searchPlaceholder")}
                className="nav-search-input"
              />
              <Search size={18} className="search-icon" />
            </div>

            <LanguageSwitcher />

            {isAuthenticated ? (
              <>
                <Link to="/wishlist" className="action-icon">
                  <Heart size={24} />
                </Link>
                <Link to="/cart" className="action-icon">
                  <ShoppingBag size={24} />
                </Link>
                <button
                  onClick={handleLogout}
                  className="action-icon btn-logout"
                >
                  <User size={24} />
                </button>
              </>
            ) : (
              <div className="auth-buttons">
                <Link to="/login" className="btn btn-secondary btn-sm">
                  {t("common.login")}
                </Link>
                <Link to="/register" className="btn btn-primary btn-sm">
                  {t("common.register")}
                </Link>
              </div>
            )}

            {/* Mobile Toggle */}
            <button
              className="mobile-menu-toggle"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="mobile-menu">
          <nav>
            <Link
              to="/products?category=Women"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {t("common.women")}
            </Link>
            <Link
              to="/products?category=Men"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {t("common.men")}
            </Link>
            <Link
              to="/products?category=Kids"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {t("common.kids")}
            </Link>
            <Link
              to="/products?category=Sports"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {t("common.sports")}
            </Link>
          </nav>
        </div>
      )}

      <style>{`
        .sticky-header {
            position: sticky;
            top: 0;
            z-index: 1000;
            background-color: #fff;
            box-shadow: 0 2px 10px rgba(0,0,0,0.05);
            padding: 15px 0;
        }
        .navbar-content {
            display: flex;
            align-items: center;
            justify-content: space-between;
        }
        .brand-logo {
            font-size: 24px;
            font-weight: 700;
            letter-spacing: 1px;
            text-transform: uppercase;
        }
        .desktop-nav {
            display: none;
        }
        .desktop-nav a {
            margin: 0 15px;
            font-weight: 500;
            text-transform: uppercase;
            font-size: 14px;
        }
        .desktop-nav a:hover {
            color: var(--gold);
        }
        .nav-actions {
            display: flex;
            align-items: center;
            gap: 15px;
        }
        .search-bar-wrapper {
            display: none; /* Hidden on mobile initially for simplicity */
            position: relative;
        }
        .nav-search-input {
            padding: 8px 35px 8px 15px;
            border: 1px solid #ddd;
            border-radius: 20px;
            background: #f5f5f5;
            outline: none;
        }
        .search-icon {
            position: absolute;
            right: 12px;
            top: 50%;
            transform: translateY(-50%);
            color: #888;
        }
        .action-icon {
            color: var(--dark);
            display: flex;
            align-items: center;
        }
        .action-icon:hover {
            color: var(--gold);
        }
        .btn-sm {
            padding: 8px 16px;
            font-size: 13px;
        }
        .auth-buttons {
            display: none;
            gap: 10px;
        }
        .mobile-menu-toggle {
            background: none;
            display: block;
        }
        .mobile-menu {
            border-top: 1px solid #eee;
            padding: 20px;
            background: #fff;
        }
        .mobile-menu nav {
            display: flex;
            flex-direction: column;
            gap: 15px;
        }
        
        @media (min-width: 768px) {
            .desktop-nav {
                display: block;
            }
            .auth-buttons {
                display: flex;
            }
            .mobile-menu-toggle {
                display: none;
            }
            .search-bar-wrapper {
                display: block;
            }
        }
      `}</style>
    </header>
  );
};

export default Navbar;
