import { Star } from 'lucide-react';
import { useCart } from '../context/CartContext';

const ProductCard = ({ product, onProductClick }) => {
  const { addToCart } = useCart();
  
  const discount = product.originalPrice 
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    
    for (let i = 0; i < 5; i++) {
      if (i < fullStars) {
        stars.push(<Star key={i} size={14} fill="#ffa41c" color="#ffa41c" />);
      } else if (i === fullStars && hasHalfStar) {
        stars.push(<Star key={i} size={14} fill="#ffa41c" color="#ffa41c" style={{ clipPath: 'inset(0 50% 0 0)' }} />);
      } else {
        stars.push(<Star key={i} size={14} color="#ffa41c" />);
      }
    }
    return stars;
  };

  const handleAddToCart = (e) => {
    e.stopPropagation();
    addToCart(product);
  };

  const handleCardClick = () => {
    if (onProductClick) {
      onProductClick(product);
    }
  };

  return (
    <div className="product-card" onClick={handleCardClick}>
      {product.badge && (
        <span className={`product-badge ${product.badge.toLowerCase()}`}>
          {product.badge === 'Deal' ? 'Deal' : product.badge}
        </span>
      )}
      
      <img 
        className="product-image"
        src={product.image}
        alt={product.name}
        loading="lazy"
        onError={(e) => {
          e.target.src = 'https://via.placeholder.com/400x300?text=Product+Image';
        }}
      />
      
      <h4 className="product-title">{product.name}</h4>
      
      <div className="product-rating">
        <div className="stars">{renderStars(product.rating)}</div>
        <span className="rating-count">({product.reviewCount.toLocaleString()})</span>
      </div>
      
      <div className="product-price">
        <span className="price-current">${product.price.toFixed(2)}</span>
        {product.originalPrice && (
          <>
            <span className="price-original">${product.originalPrice.toFixed(2)}</span>
            <span className="price-discount">-{discount}%</span>
          </>
        )}
      </div>
      
      <button className="add-to-cart-btn" onClick={handleAddToCart}>
        Add to Cart
      </button>
    </div>
  );
};

export default ProductCard;
