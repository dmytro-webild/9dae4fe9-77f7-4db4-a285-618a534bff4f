import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LandingPage from '@/pages/HomePage';
import UploadWorkPage from '@/pages/UploadWorkPage';

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/upload" element={<UploadWorkPage />} />
      </Routes>
    </Router>
  );
}