import { ChevronUp } from 'lucide-react';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <button 
        onClick={scrollToTop}
        style={{
          width: '100%',
          background: '#37475a',
          border: 'none',
          color: 'white',
          padding: '15px',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '8px',
          fontSize: '13px',
          transition: 'background 0.3s'
        }}
        onMouseOver={(e) => e.target.style.background = '#485769'}
        onMouseOut={(e) => e.target.style.background = '#37475a'}
      >
        <ChevronUp size={16} /> Back to top
      </button>

      <div className="footer-top">
        <div className="footer-column">
          <h4>Get to Know Us</h4>
          <ul>
            <li><a>Careers</a></li>
            <li><a>Blog</a></li>
            <li><a>About ShopMax</a></li>
            <li><a>Investor Relations</a></li>
            <li><a>ShopMax Devices</a></li>
            <li><a>ShopMax Science</a></li>
          </ul>
        </div>

        <div className="footer-column">
          <h4>Make Money with Us</h4>
          <ul>
            <li><a>Sell products on ShopMax</a></li>
            <li><a>Sell on ShopMax Business</a></li>
            <li><a>Sell apps on ShopMax</a></li>
            <li><a>Become an Affiliate</a></li>
            <li><a>Advertise Your Products</a></li>
            <li><a>Self-Publish with Us</a></li>
            <li><a>Host an ShopMax Hub</a></li>
            <li><a>See More Make Money with Us</a></li>
          </ul>
        </div>

        <div className="footer-column">
          <h4>ShopMax Payment Products</h4>
          <ul>
            <li><a>ShopMax Business Card</a></li>
            <li><a>Shop with Points</a></li>
            <li><a>Reload Your Balance</a></li>
            <li><a>ShopMax Currency Converter</a></li>
          </ul>
        </div>

        <div className="footer-column">
          <h4>Let Us Help You</h4>
          <ul>
            <li><a>Your Account</a></li>
            <li><a>Your Orders</a></li>
            <li><a>Shipping Rates & Policies</a></li>
            <li><a>Returns & Replacements</a></li>
            <li><a>Manage Your Content and Devices</a></li>
            <li><a>ShopMax Assistant</a></li>
            <li><a>Help</a></li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="footer-logo">
          <span style={{ color: '#febd69' }}>▶</span> ShopMax
        </div>
        <p className="footer-copyright">
          ShopMax, Inc © 2024. or its affiliates. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
