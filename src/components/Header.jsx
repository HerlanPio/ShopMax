import { Search, ShoppingCart, ChevronDown, MapPin } from 'lucide-react';
import { useCart } from '../context/CartContext';

const Header = ({ searchTerm, setSearchTerm, categories, selectedCategory, setSelectedCategory }) => {
  const { getCartCount, openCart } = useCart();
  const cartCount = getCartCount();

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
  };

  const handleCategoryChange = (e) => {
    setSelectedCategory(e.target.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
  };

  return (
    <header className="header">
      <div className="header-main container">
        {/* Logo */}
        <div className="logo">
          <span className="logo-icon">▶</span>
          <span className="logo-text">Shop<span>Max</span></span>
        </div>

        {/* Search Bar */}
        <form className="search-bar" onSubmit={handleSubmit}>
          <select 
            className="search-category" 
            value={selectedCategory}
            onChange={handleCategoryChange}
          >
            <option value="all">All</option>
            {categories && categories.map(cat => (
              <option key={cat.id} value={cat.id}>{cat.name}</option>
            ))}
          </select>
          <div className="search-input-wrapper">
            <input
              type="text"
              className="search-input"
              placeholder="Search ShopMax"
              value={searchTerm}
              onChange={handleSearchChange}
            />
          </div>
          <button type="submit" className="search-btn">
            <Search size={20} color="#0f1111" />
          </button>
        </form>

        {/* Header Actions */}
        <div className="header-actions">
          <div className="header-action">
            <span className="header-action-text">Hello, sign in</span>
            <span className="header-action-main">
              Account <ChevronDown size={14} />
            </span>
          </div>

          <div className="header-action">
            <span className="header-action-text">Returns</span>
            <span className="header-action-main">& Orders</span>
          </div>

          <div className="header-action">
            <span className="header-action-text">Deliver to</span>
            <span className="header-action-main">
              <MapPin size={16} /> United States
            </span>
          </div>

          <div className="header-action" onClick={openCart}>
            <div className="cart-icon">
              <ShoppingCart size={28} />
              <span className="cart-badge">{cartCount}</span>
            </div>
            <span className="header-action-main">Cart</span>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="header-nav container">
        <div className="header-nav-item">
          <MenuIcon /> Today's Deals
        </div>
        <div className="header-nav-item">Customer Service</div>
        <div className="header-nav-item">Registry</div>
        <div className="header-nav-item">Gift Cards</div>
        <div className="header-nav-item">Sell</div>
      </nav>
    </header>
  );
};

const MenuIcon = () => (
  <svg width="20" height="14" viewBox="0 0 20 14" fill="white">
    <rect width="20" height="2" />
    <rect y="6" width="20" height="2" />
    <rect y="12" width="20" height="2" />
  </svg>
);

export default Header;
