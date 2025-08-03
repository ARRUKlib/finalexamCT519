import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import ProfilePage from './ProfilePage';
import ReferencePage from './ReferencePage';
import MyResearchPage from './MyResearchPage';

function App() {
  return (
    <Router>
      <nav style={{ padding: '10px', borderBottom: '1px solid #ccc' }}>
        <Link to="/" style={{ marginRight: '10px' }}>🏠 About</Link>
        <Link to="/reference">📚 References</Link>
        <Link to="/myresearch">📚 MyResearchPage</Link>
      </nav>

      <Routes>
        <Route path="/" element={<ProfilePage />} />
        <Route path="/about" element={<ProfilePage />} />
        <Route path="/reference" element={<ReferencePage />} />
        <Route path="/myresearch" element={<MyResearchPage />} />
      </Routes>
    </Router>
  );
}

export default App;
