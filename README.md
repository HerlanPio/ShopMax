# Amazon Clone - E-Commerce Website Specification

## 1. Project Overview

- **Project Name**: ShopMax - Amazon Style E-Commerce
- **Project Type**: Full-stack E-Commerce Web Application
- **Core Functionality**: A professional e-commerce platform with product browsing, shopping cart, search, categories, user authentication simulation, and checkout flow
- **Target Users**: Online shoppers looking for a premium shopping experience

## 2. Technology Stack

- **Frontend**: React.js (Vite)
- **Styling**: Custom CSS with CSS Variables
- **Icons**: Lucide React
- **State Management**: React Context API
- **Data**: Static JSON with realistic product data

## 3. UI/UX Specification

### Layout Structure

**Header (Fixed)**
- Logo (left)
- Search bar (center) with category dropdown
- User actions (right): Account, Orders, Cart icon with badge
- Navigation: Today's Deals, Customer Service, Registry, Gift Cards

**Hero Section**
- Full-width carousel with promotional banners
- Auto-rotating slides (5 seconds)
- Navigation dots

**Category Quick Links**
- Grid of 4-6 category cards below hero
- Icons with category names

**Product Sections**
- "Deal of the Day" - Countdown timer + product grid
- "Best Sellers" - Horizontal scrollable products
- "Recommended for You" - 4-column grid
- "Frequently Bought Together" - Bundle display

**Footer**
- Back to top button
- 4-column links: Get to Know Us, Make Money with Us, Payment, Let Us Help You
- Copyright bar with language/currency selector

### Responsive Breakpoints
- Desktop: 1200px+
- Tablet: 768px - 1199px
- Mobile: < 768px

### Color Palette
- **Primary**: #131921 (Amazon Dark Blue - Header)
- **Secondary**: #232f3e (Amazon Light Blue - Footer)
- **Accent**: #febd69 (Amazon Orange - Buttons, highlights)
- **Success**: #007600 (Green - Deals, ratings)
- **Background**: #ffffff
- **Surface**: #f3f3f3, #e3e6e6
- **Text Primary**: #0f1111
- **Text Secondary**: #565959
- **Star Rating**: #ffa41c

### Typography
- **Primary Font**: "Amazon Ember", Arial, sans-serif
- **Headings**: Bold, various sizes (32px, 24px, 20px, 18px)
- **Body**: 14px regular
- **Small**: 12px

### Components

**Product Card**
- Product image (hover zoom effect)
- Rating stars (1-5)
- Product title (2-line clamp)
- Prime badge (optional)
- Price display (current + original if discounted)
- "Add to Cart" button

**Search Bar**
- Category dropdown
- Input field with search icon
- Orange submit button

**Cart Sidebar**
- Slide-in from right
- Product list with quantity controls
- Subtotal calculation
- Proceed to checkout button

**Product Modal/Quick View**
- Large product image
- Full description
- Price and availability
- Quantity selector
- Add to cart

### Visual Effects
- Smooth transitions (0.3s ease)
- Card hover: slight lift with shadow
- Button hover: brightness increase
- Image hover: subtle zoom
- Loading skeleton states

## 4. Functionality Specification

### Core Features

**Product Browsing**
- Display products in grid layout
- Filter by category
- Sort by: Price (Low-High, High-Low), Rating, Newest
- Pagination or infinite scroll

**Search**
- Real-time search suggestions
- Search by product name, description, category
- Search history (localStorage)

**Shopping Cart**
- Add/remove products
- Update quantities
- Calculate totals
- Persist cart in localStorage

**Product Categories**
- Electronics
- Clothing
- Home & Kitchen
- Books
- Sports & Outdoors
- Beauty & Personal Care

**Deal of the Day**
- Countdown timer
- Special discounted pricing
- Limited quantity badge

### User Interactions
- Click product → Product detail view
- Add to cart → Cart badge updates + toast notification
- Search → Filter products in real-time
- Category click → Filter by category
- Cart icon → Open cart sidebar

### Data Handling
- Static JSON product data (50+ products)
- Real product images from external URLs (placeholder services)
- Cart state in React Context
- localStorage for cart persistence

### Edge Cases
- Empty cart state
- No search results
- Product out of stock
- Image load failures (fallback image)

## 5. Product Data Structure

```
json
{
  "id": 1,
  "name": "Product Name",
  "description": "Product description",
  "price": 99.99,
  "originalPrice": 129.99,
  "category": "electronics",
  "rating": 4.5,
  "reviewCount": 1234,
  "image": "url",
  "images": ["url1", "url2"],
  "badge": "Deal" | "Best Seller" | "Prime",
  "inStock": true,
  "dealEnds": "timestamp"
}
```

## 6. Acceptance Criteria

### Visual Checkpoints
- [ ] Header displays correctly with all elements
- [ ] Hero carousel auto-rotates
- [ ] Product cards show all information
- [ ] Cart sidebar opens/closes smoothly
- [ ] Footer has all columns
- [ ] Responsive design works on all breakpoints
- [ ] All images load correctly

### Functional Checkpoints
- [ ] Search filters products
- [ ] Category filter works
- [ ] Add to cart updates badge
- [ ] Cart quantities can be modified
- [ ] Cart persists on page reload
- [ ] Toast notifications appear
- [ ] Deal countdown timer works

### Performance
- [ ] Page loads under 3 seconds
- [ ] Smooth animations (60fps)
- [ ] No console errors

## 7. 🚀 Live Demo

🔗 Live Site: https://shopmax-store.netlify.app/

## 8. File Structure

```
e-commerce-amazon-clone/
├── index.html
├── package.json
├── vite.config.js
├── src/
│   ├── main.jsx
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── Hero.jsx
│   │   ├── ProductCard.jsx
│   │   ├── ProductGrid.jsx
│   │   ├── Cart.jsx
│   │   ├── Footer.jsx
│   │   ├── CategoryCard.jsx
│   │   ├── SearchBar.jsx
│   │   ├── Toast.jsx
│   │   └── DealTimer.jsx
│   ├── context/
│   │   └── CartContext.jsx
│   ├── data/
│   │   └── products.js
│   └── utils/
│       └── helpers.js
└── public/
    └── favicon.ico
