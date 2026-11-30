export default function SearchBar({ keyword, onKeywordChange, selectedCategory, onCategoryChange }) {
  return (
    <div style={{ display: 'flex', gap: '10px', margin: '1rem 0' }}>
      <input
        type="text"
        placeholder="Cari nama produk..."
        value={keyword}
        onChange={(e) => onKeywordChange(e.target.value)}
        style={{ padding: '8px', flex: 1 }}
      />
      <select
        value={selectedCategory}
        onChange={(e) => onCategoryChange(e.target.value)}
        style={{ padding: '8px' }}
      >
        <option value="Semua">Semua Kategori</option>
        <option value="Elektronik">Elektronik</option>
        <option value="Aksesoris">Aksesoris</option>
      </select>
    </div>
  );
}