import { useState } from 'react';
import Navbar from './components/Navbar';
import SearchBar from './components/SearchBar';
import ProductList from './components/ProductList';

const INITIAL_PRODUCTS = [
  { id: 'prd-01', name: 'Mechanical Keyboard', category: 'Elektronik', price: 750000 },
  { id: 'prd-02', name: 'Wireless Mouse', category: 'Elektronik', price: 320000 },
  { id: 'prd-03', name: 'Laptop Stand Aluminium', category: 'Aksesoris', price: 185000 },
  { id: 'prd-04', name: 'USB-C Hub 7-in-1', category: 'Aksesoris', price: 290000 },
];

export default function App() {
  const [keyword, setKeyword] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Semua');

  const filteredProducts = INITIAL_PRODUCTS.filter((item) => {
    const matchName = item.name.toLowerCase().includes(keyword.toLowerCase());
    const matchCategory = selectedCategory === 'Semua' || item.category === selectedCategory;
    return matchName && matchCategory;
  });

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto', fontFamily: 'sans-serif', padding: '1rem' }}>
      <Navbar title="Katalog Produk" totalItems={filteredProducts.length} />
      <SearchBar
        keyword={keyword}
        onKeywordChange={setKeyword}
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
      />
      <ProductList items={filteredProducts} />
    </div>
  );
}