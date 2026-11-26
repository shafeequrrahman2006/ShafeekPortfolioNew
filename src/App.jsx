import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import ScrollToTop from './components/ScrollToTop';
import HomePage from './pages/HomePage';
import DopamineDetoxPage from './pages/DopamineDetoxPage';
import WorkshopOverviewPage from './pages/WorkshopOverviewPage';
import ProjectDetailPage from './pages/ProjectDetailPage';

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/dopamine-detox" element={<DopamineDetoxPage />} />
        <Route path="/workshop" element={<WorkshopOverviewPage />} />
        <Route path="/gemini-session" element={<WorkshopOverviewPage />} />
        <Route path="/project/:id" element={<ProjectDetailPage />} />
        <Route path="*" element={<HomePage />} />
      </Routes>
    </Router>
  );
}
