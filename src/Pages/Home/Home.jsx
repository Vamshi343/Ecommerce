import React, { useEffect, useState } from "react";
import './Home.css';
import axios from 'axios';
import ProductCard from '../../Components/ProductCard';

const categoryMap = {
  smartphones: 'Electronics',
  laptops: 'Electronics',
  fragrances: 'Beauty',
  skincare: 'Beauty',
  groceries: 'Food',
  'home-decoration': 'Home',
  furniture: 'Home',
  tops: 'Fashion',
  'womens-dresses': 'Fashion',
  'womens-shoes': 'Fashion',
  'mens-shirts': 'Fashion',
  'mens-shoes': 'Fashion',
  'mens-watches': 'Accessories',
  'womens-watches': 'Accessories',
  'womens-bags': 'Accessories',
  'womens-jewellery': 'Accessories',
  sunglasses: 'Accessories',
  automotive: 'Others',
  motorcycle: 'Others',
  lighting: 'Home'
};

function Home() {
  const [storeProducts, setStoreProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [searchText, setSearchText] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = [
    { name: 'Fashion', image: 'fashion.jpg' },
    { name: 'Electronics', image: 'electronics.jpg' },
    { name: 'Accessories', image: 'accessories.jpg' },
    { name: 'Home', image: 'home.jpg' },
    { name: 'Food', image: 'food.jpg' },
    { name: 'Others', image: 'others.jpg' }
  ];

  useEffect(() => {
    async function getProducts() {
      try {
        const res = await axios.get('https://dummyjson.com/products?limit=100&skip=15');
        const mappedProducts = res.data.products.map(p => ({
          ...p,
          customCategory: categoryMap[p.category] || 'Others'
        }));
        setStoreProducts(mappedProducts);
        setFilteredProducts(mappedProducts);
      } catch (error) {
        console.error("❌ Failed to fetch products", error);
      }
    }
    getProducts();
  }, []);

  useEffect(() => {
    let result = storeProducts;

    if (selectedCategory !== 'All') {
      result = result.filter(
        product => product.customCategory === selectedCategory
      );
    }

    if (searchText) {
      result = result.filter(product =>
        product.title.toLowerCase().includes(searchText.toLowerCase())
      );
    }

    setFilteredProducts(result);
  }, [searchText, selectedCategory, storeProducts]);

  return (
    <div className="home-page container py-4">

      {/* 🔍 Search Input */}
      <div className="search-bar mb-4">
        <input
          type="text"
          className="form-control shadow-sm"
          placeholder="🔍 Search for products..."
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
        />
      </div>

      {/* 🧭 Categories Strip */}
      <div className="category-strip d-flex overflow-auto gap-3 py-2 px-1 mb-4">
        {categories.map(cat => (
          <div
            key={cat.name}
            className="text-center"
            onClick={() => setSelectedCategory(cat.name)}
            style={{ minWidth: '180px', cursor: 'pointer' }}
          >
            <img
              src={`/assets/categories/${cat.image}`}
              alt={cat.name}
              className="category-icon mb-1"
            />
            <div className="small">{cat.name}</div>
          </div>
        ))}
      </div>

      {/* 🛍️ Product Grid */}
      <div className="product-grid">
        <h4 className="mb-3 text-muted">
          {selectedCategory === 'All'
            ? 'Showing All Products'
            : `Category: ${selectedCategory}`}
        </h4>

        <div className='d-flex flex-wrap gap-4 justify-content-between'>
          {filteredProducts.length > 0 ? (
            filteredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))
          ) : (
            <p>No products found.</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default Home;
