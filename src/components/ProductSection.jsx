import ProductCard from './ProductCard';

const ProductSection = ({ 
  title, 
  products, 
  showDealTimer = false, 
  sectionLink, 
  showSort = false,
  sortBy,
  setSortBy,
  onProductClick
}) => {
  return (
    <section className="product-section">
      <div className="section-header">
        <h2 className="section-title">{title}</h2>
        {sectionLink && <span className="section-link">{sectionLink}</span>}
      </div>
      
      {showSort && (
        <div style={{ marginBottom: '20px' }}>
          <label style={{ marginRight: '10px', fontSize: '14px' }}>Sort by:</label>
          <select 
            value={sortBy} 
            onChange={(e) => setSortBy(e.target.value)}
            style={{ 
              padding: '8px 12px', 
              borderRadius: '4px', 
              border: '1px solid #ddd',
              fontSize: '14px'
            }}
          >
            <option value="recommended">Recommended</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="rating">Customer Rating</option>
            <option value="newest">Newest Arrivals</option>
          </select>
        </div>
      )}

      <div className="product-grid">
        {products.map((product) => (
          <ProductCard 
            key={product.id} 
            product={product} 
            onProductClick={onProductClick}
          />
        ))}
      </div>
      
      {products.length === 0 && (
        <div style={{ textAlign: 'center', padding: '50px', color: '#565959' }}>
          <p>No products found. Try adjusting your search or filters.</p>
        </div>
      )}
    </section>
  );
};

export default ProductSection;
