import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import BinarySearch from './pages/BinarySearch';
import DictionarySimulation from './pages/DictionarySimulation';
import RealDictionarySearch from './pages/RealDictionarySearch';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/binary-search" element={<BinarySearch />} />
        <Route path="/dictionary" element={<DictionarySimulation />} />
        <Route path="/real-dictionary" element={<RealDictionarySearch />} />
      </Routes>
    </Router>
  );
}
export default App;
