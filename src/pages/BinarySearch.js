import { Link } from 'react-router-dom';

function BinarySearch() {
  return (
    <div style={{ padding: 50 }}>
      <h1>BinarySearch</h1>
      <h2>Select A Real World Problem</h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
        <Link to="/dictionary">Search a Word in Dictionary</Link>
        <Link to="/real-dictionary">Real Dictionary Search</Link>
      </div>
    </div>
  );
}

export default BinarySearch;
