import { Laptop, Shirt, Home, Book, Dumbbell, Sparkles, ChevronRight } from 'lucide-react';

const iconMap = {
  laptop: Laptop,
  shirt: Shirt,
  home: Home,
  book: Book,
  dumbbell: Dumbbell,
  sparkle: Sparkles,
};

const CategoryCard = ({ category, products, onCategoryClick }) => {
  const Icon = iconMap[category.icon] || Home;

  return (
    <div className="category-card">
      <h3>{category.name}</h3>
      <div className="category-images">
        {products.slice(0, 4).map((product) => (
          <img
            key={product.id}
            src={product.image}
            alt={product.name}
            loading="lazy"
            onError={(e) => {
              e.target.src = 'https://via.placeholder.com/150?text=Product';
            }}
          />
        ))}
      </div>
      <div className="category-link" onClick={onCategoryClick}>
        Shop now <ChevronRight size={14} />
      </div>
    </div>
  );
};

export default CategoryCard;
