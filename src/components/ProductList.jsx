import { useState } from 'react';

export default function ProductList({ items }) {
  // State imutabel berupa array ID produk yang difavoritkan
  const [favoriteIds, setFavoriteIds] = useState([]);

  const toggleFavorite = (id) => {
    setFavoriteIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  if (items.length === 0) {
    return <p>Tidak ada produk yang sesuai dengan pencarian.</p>;
  }

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '16px' }}>
      {items.map((product) => {
        const isFav = favoriteIds.includes(product.id);
        return (
          <div key={product.id} style={{ border: '1px solid #ddd', borderRadius: '8px', padding: '16px' }}>
            <h3>{product.name}</h3>
            <p>Kategori: {product.category}</p>
            <p>Harga: Rp {product.price.toLocaleString('id-ID')}</p>
            <button onClick={() => toggleFavorite(product.id)} style={{ marginTop: '8px', padding: '6px 12px' }}>
              {isFav ? '★ Favorit' : '☆ Tambah Favorit'}
            </button>
          </div>
        );
      })}
    </div>
  );
}