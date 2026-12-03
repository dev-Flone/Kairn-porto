import { useEffect } from 'react';
import { Link, Route, Routes, useLocation } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Layout } from './components/layout/SiteLayout';
import { Eyebrow } from './components/ui/Eyebrow';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ProjectsPage from './pages/ProjectsPage';
import ProjectDetailPage from './pages/ProjectDetailPage';
import ResumePage from './pages/ResumePage';
import ContactPage from './features/contact/components/ContactPage';
import { navigationItems } from './config/navigation';

function NotFoundPage() {
  return (
    <div className="container page-shell not-found">
      <Eyebrow>404 / PAGE NOT FOUND</Eyebrow>
      <h1>This page<br /><span>doesn't exist.</span></h1>
      <p>The page may have moved, or the link may be incorrect.</p>
      <Link to="/" className="btn btn-orange">Back to home <ArrowRight size={16} /></Link>
    </div>
  );
}

export default function App() {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    const currentPage = navigationItems.find((item) => item.to === location.pathname);
    document.title = location.pathname.startsWith('/projects/')
      ? 'Project Case Study — KAIRN'
      : `${currentPage?.label ?? 'Page'} — KAIRN | Fullstack Developer`;
  }, [location.pathname]);

  return (
    <Layout>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="/projects/:id" element={<ProjectDetailPage />} />
        <Route path="/resume" element={<ResumePage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Layout>
  );
}
