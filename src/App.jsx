import { useState, useEffect, useMemo } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import CategoryCard from './components/CategoryCard';
import ProductSection from './components/ProductSection';
import Footer from './components/Footer';
import Cart from './components/Cart';
import Toast from './components/Toast';
import ProductModal from './components/ProductModal';
import { products, categories, heroBanners } from './data/products';

function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [filteredProducts, setFilteredProducts] = useState(products);
  const [sortBy, setSortBy] = useState('recommended');
  const [selectedProduct, setSelectedProduct] = useState(null);

  // Memoize expensive computations
  const dealProducts = useMemo(() => 
    products.filter(p => 
      p.originalPrice && ((p.originalPrice - p.price) / p.originalPrice) > 0.15
    ).slice(0, 8), []);

  const bestSellers = useMemo(() => 
    [...products]
      .sort((a, b) => (b.rating * b.reviewCount) - (a.rating * a.reviewCount))
      .slice(0, 8), []);

  const categoryProductsMap = useMemo(() => {
    const map = {};
    categories.forEach(cat => {
      map[cat.id] = products.filter(p => p.category === cat.id).slice(0, 4);
    });
    return map;
  }, []);

  useEffect(() => {
    let filtered = [...products];

    if (selectedCategory !== 'all') {
      filtered = filtered.filter(p => p.category === selectedCategory);
    }

    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      filtered = filtered.filter(p => 
        p.name.toLowerCase().includes(term) ||
        p.description.toLowerCase().includes(term) ||
        p.category.toLowerCase().includes(term)
      );
    }

    switch (sortBy) {
      case 'price-low':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      case 'newest':
        filtered.sort((a, b) => b.id - a.id);
        break;
      default:
        break;
    }

    setFilteredProducts(filtered);
  }, [searchTerm, selectedCategory, sortBy]);

  const getCategoryProducts = (categoryId) => {
    return categoryProductsMap[categoryId] || [];
  };

  return (
    <div className="app">
      <Header 
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        categories={categories}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
      />
      
      <Hero banners={heroBanners} />
      
      <main className="main-content">
        <div className="category-section">
          {categories.map(category => (
            <CategoryCard
              key={category.id}
              category={category}
              products={getCategoryProducts(category.id)}
              onCategoryClick={() => setSelectedCategory(category.id)}
            />
          ))}
        </div>

        <div className="deal-section">
          <ProductSection
            title="Deal of the Day"
            products={dealProducts}
            showDealTimer={true}
            sectionLink="See all deals"
            onProductClick={setSelectedProduct}
          />
        </div>

        <ProductSection
          title="Best Sellers"
          products={bestSellers}
          sectionLink="See more"
          onProductClick={setSelectedProduct}
        />

        <ProductSection
          title="Recommended for You"
          products={filteredProducts.slice(0, 8)}
          sectionLink="See more"
          onProductClick={setSelectedProduct}
        />

        {(searchTerm || selectedCategory !== 'all') && (
          <ProductSection
            title={searchTerm ? `Results for "${searchTerm}"` : `${categories.find(c => c.id === selectedCategory)?.name || 'Products'}`}
            products={filteredProducts}
            showSort={true}
            sortBy={sortBy}
            setSortBy={setSortBy}
            onProductClick={setSelectedProduct}
          />
        )}
      </main>

      <Footer />
      <Cart />
      <Toast />
      {selectedProduct && (
        <ProductModal 
          product={selectedProduct} 
          onClose={() => setSelectedProduct(null)} 
        />
      )}
    </div>
  );
}

export default App;
