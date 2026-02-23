import { X, Star, Minus, Plus, ShoppingCart } from 'lucide-react';
import { useState } from 'react';
import { useCart } from '../context/CartContext';

const ProductModal = ({ product, onClose }) => {
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();

  if (!product) return null;

  const discount = product.originalPrice 
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  const renderStars = (rating) => {
    const stars = [];
    for (let i = 0; i < 5; i++) {
      if (i < Math.floor(rating)) {
        stars.push(<Star key={i} size={18} fill="#ffa41c" color="#ffa41c" />);
      } else {
        stars.push(<Star key={i} size={18} color="#ffa41c" />);
      }
    }
    return stars;
  };

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }
    onClose();
  };

  // Prevent click propagation
  const handleContentClick = (e) => {
    e.stopPropagation();
  };

  return (
    <div className="product-modal-overlay" onClick={onClose}>
      <div className="product-modal" onClick={handleContentClick}>
        <button className="modal-close" onClick={onClose}>
          <X size={24} />
        </button>
        
        <div className="modal-content">
          <div className="modal-image-section">
            <img 
              src={product.image} 
              alt={product.name}
              className="modal-image"
              onError={(e) => {
                e.target.src = 'https://via.placeholder.com/500x500?text=Product+Image';
              }}
            />
          </div>
          
          <div className="modal-details">
            {product.badge && (
              <span className={`modal-badge ${product.badge.toLowerCase()}`}>
                {product.badge}
              </span>
            )}
            
            <h2 className="modal-title">{product.name}</h2>
            
            <div className="modal-rating">
              <div className="stars">{renderStars(product.rating)}</div>
              <span className="rating-count">({product.reviewCount.toLocaleString()} ratings)</span>
            </div>
            
            <div className="modal-price">
              <span className="price-current">${product.price.toFixed(2)}</span>
              {product.originalPrice && (
                <>
                  <span className="price-original">${product.originalPrice.toFixed(2)}</span>
                  <span className="price-discount">-{discount}%</span>
                </>
              )}
            </div>
            
            <p className="modal-description">{product.description}</p>
            
            <div className="modal-stock">
              <span className="stock-indicator in-stock"></span>
              In Stock
            </div>
            
            <div className="modal-quantity">
              <span>Quantity:</span>
              <div className="quantity-selector">
                <button 
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="quantity-btn"
                >
                  <Minus size={16} />
                </button>
                <span className="quantity-value">{quantity}</span>
                <button 
                  onClick={() => setQuantity(quantity + 1)}
                  className="quantity-btn"
                >
                  <Plus size={16} />
                </button>
              </div>
            </div>
            
            <button className="modal-add-to-cart" onClick={handleAddToCart}>
              <ShoppingCart size={20} />
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductModal;
