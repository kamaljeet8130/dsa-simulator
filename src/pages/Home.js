import { Link } from 'react-router-dom';

function Home() {
  return (
    <div style={{ padding: 40 }}>
      <h1> DSA Real World Simulator</h1>
      <h2>Select An Algorithm</h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
        <Link to="/binary-search">BinarySearch</Link>
      </div>
    </div>
  );
}
export default Home;
