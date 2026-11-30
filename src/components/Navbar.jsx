export default function Navbar({ title, totalItems }) {
  return (
    <header style={{ display: 'flex', justifyContent: 'space-between', padding: '1rem', borderBottom: '1px solid #ccc' }}>
      <h2>{title}</h2>
      <span>Total Item Ditampilkan: <strong>{totalItems}</strong></span>
    </header>
  );
}